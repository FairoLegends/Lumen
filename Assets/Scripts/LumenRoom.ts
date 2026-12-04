/**
 * LumenRoom — room mode: the gamepad reading, the bed reading spot and its copy on the desk,
 * and the near/far switch for each spot.
 * Owns: spot averages for the gamepad and the bed, the bed heatmap, the two far labels
 * ("Laptop .. lx", "Bed .. lx") that stand above a spot and turn to face the camera.
 * Expects: LumenController calls init() once and recompute() with the same lights,
 * intensities and head occluder it uses for the desk. Must not own lamp or target state.
 */
import {LumenHeatmap} from "./LumenHeatmap"
import {LumenReadoutUI, formatLux} from "./LumenReadoutUI"
import {PointLight, Occluder, illuminanceAt} from "./LumenLightModel"

@component
export class LumenRoom extends BaseScriptComponent {
  @ui.label('<span style="color: #60A5FA;">LumenRoom – gamepad, bed spot, bed copy, near/far</span>')
  @ui.separator
  @ui.group_start("References")
  @input
  @hint("Gamepad marker root; its world position is the centre of the marker on the desk.")
  gamepad: SceneObject
  @input
  @hint("Gamepad reading (flat on the desk).")
  gamepadReadout: LumenReadoutUI
  @input
  @hint("Bed reading spot root; its world position is the centre of the spot on the mattress.")
  bedSpot: SceneObject
  @input
  @hint("Heatmap on the bed reading spot.")
  bedHeatmap: LumenHeatmap
  @input
  @hint("Bed reading lying on the spot (shown when near).")
  bedReadout: LumenReadoutUI
  @input
  @hint("Copy of the bed reading lying on the desk next to the gamepad.")
  bedCopy: LumenReadoutUI
  @input
  @hint("Laptop detail shown only when near: the desk heatmap.")
  laptopHeatmapObject: SceneObject
  @input
  @hint("Laptop detail shown only when near: the flat laptop reading.")
  laptopReadoutObject: SceneObject
  @input
  @hint("Camera used for the near/far distance and for turning the far labels.")
  cameraObject: SceneObject
  @ui.group_end

  @ui.separator
  @ui.group_start("Sizes")
  @input
  @hint("Gamepad marker W x D (cm).")
  gamepadSizeCm: vec2 = new vec2(15, 10)
  @input
  @hint("Bed reading spot W x D (cm), an open book.")
  bedSpotSizeCm: vec2 = new vec2(30, 25)
  @input
  @hint("A spot shows its detail when the camera is within this distance of it (cm).")
  nearDistanceCm: number = 120
  @input
  @hint("Font size of the far labels (about 6 cm tall at 440).")
  farLabelSize: number = 440
  @input
  @hint("Height of the far label above its spot (cm).")
  farLabelHeightCm: number = 20
  @ui.group_end

  private _gamepadLux = 0
  private _bedLux = 0
  private _bedBelowFraction = 1
  private _bedMaxLux = 0
  private _laptopLux = 0
  private bedLux: Float32Array
  private bedBlocked: Float32Array
  private laptopFar: Text
  private bedFar: Text
  private laptopSpot: SceneObject
  private _laptopNear = true
  private _bedNear = false
  private ready = false

  // ---------- public getters for LEAF ----------
  get gamepadLux(): number {
    return this._gamepadLux
  }
  get bedLuxAverage(): number {
    return this._bedLux
  }
  /** fraction (0-1) of bed-spot heatmap cells below the target */
  get bedBelowTargetFraction(): number {
    return this._bedBelowFraction
  }
  get bedMaxLux(): number {
    return this._bedMaxLux
  }
  get gamepadText(): string {
    return this.gamepadReadout.displayedText
  }
  get bedCopyText(): string {
    return this.bedCopy.displayedText
  }
  get bedSpotText(): string {
    return this.bedReadout.displayedText
  }
  get bedFarText(): string {
    return this.bedFar.text
  }
  get laptopFarText(): string {
    return this.laptopFar.text
  }
  get bedNear(): boolean {
    return this._bedNear
  }
  get laptopNear(): boolean {
    return this._laptopNear
  }
  get bedDetailVisible(): boolean {
    return this.bedHeatmap.sceneObject.enabled && this.bedReadout.sceneObject.enabled
  }
  get bedFarVisible(): boolean {
    return this.bedFar.sceneObject.enabled
  }
  get laptopDetailVisible(): boolean {
    return this.laptopHeatmapObject.enabled && this.laptopReadoutObject.enabled
  }
  get laptopFarVisible(): boolean {
    return this.laptopFar.sceneObject.enabled
  }
  get bedSpotPosition(): vec3 {
    return this.bedSpot.getTransform().getWorldPosition()
  }
  get gamepadPosition(): vec3 {
    return this.gamepad.getTransform().getWorldPosition()
  }

  /** called once by LumenController.start(), after the desk heatmap is built */
  init(laptopSpot: SceneObject) {
    this.laptopSpot = laptopSpot
    this.bedHeatmap.build(this.bedSpotSizeCm.x, this.bedSpotSizeCm.y)
    this.bedLux = new Float32Array(this.bedHeatmap.resolutionX * this.bedHeatmap.resolutionZ)
    this.bedBlocked = new Float32Array(this.bedLux.length)
    this.laptopFar = this.makeFarLabel("LaptopFarLabel")
    this.bedFar = this.makeFarLabel("BedFarLabel")
    this.ready = true
    this.applyNearFar(true)
    this.createEvent("UpdateEvent").bind(() => this.applyNearFar(false))
  }

  recompute(lights: PointLight[], I: number[], occ: Occluder, target: number, laptopLux: number) {
    if (!this.ready) return
    this._laptopLux = laptopLux
    const g = this.gamepadPosition
    this._gamepadLux = this.average(g, this.gamepadSizeCm, 10, 7, lights, I, occ)

    const b = this.bedSpotPosition
    const W = this.bedHeatmap.resolutionX
    const H = this.bedHeatmap.resolutionZ
    let sum = 0
    let below = 0
    let mx = 0
    for (let iz = 0; iz < H; iz++) {
      // iz = 0 is the +z edge, matching LumenHeatmap's row order
      const z = b.z + this.bedSpotSizeCm.y / 2 - ((iz + 0.5) / H) * this.bedSpotSizeCm.y
      for (let ix = 0; ix < W; ix++) {
        const x = b.x - this.bedSpotSizeCm.x / 2 + ((ix + 0.5) / W) * this.bedSpotSizeCm.x
        const r = illuminanceAt(x, b.y, z, lights, I, occ)
        const i = iz * W + ix
        this.bedLux[i] = r.lux
        this.bedBlocked[i] = r.blockedLux
        sum += r.lux
        if (r.lux < target) below++
        mx = Math.max(mx, r.lux)
      }
    }
    this._bedLux = sum / (W * H)
    this._bedBelowFraction = below / (W * H)
    this._bedMaxLux = mx
    this.bedHeatmap.paint(this.bedLux, this.bedBlocked, target)

    this.gamepadReadout.setLux(this._gamepadLux)
    this.bedReadout.setLux(this._bedLux)
    this.bedCopy.setLux(this._bedLux)
    this.bedFar.text = "Bed " + formatLux(this._bedLux)
    this.laptopFar.text = "Laptop " + formatLux(laptopLux)
  }

  private average(c: vec3, size: vec2, NX: number, NZ: number, lights: PointLight[], I: number[], occ: Occluder): number {
    let sum = 0
    for (let a = 0; a < NZ; a++) {
      const z = c.z - size.y / 2 + ((a + 0.5) / NZ) * size.y
      for (let k = 0; k < NX; k++) {
        const x = c.x - size.x / 2 + ((k + 0.5) / NX) * size.x
        sum += illuminanceAt(x, c.y, z, lights, I, occ).lux
      }
    }
    return sum / (NX * NZ)
  }

  private makeFarLabel(name: string): Text {
    const so = global.scene.createSceneObject(name)
    so.setParent(this.sceneObject)
    const t = so.createComponent("Component.Text") as Text
    t.size = this.farLabelSize
    t.horizontalAlignment = HorizontalAlignment.Center
    t.verticalAlignment = VerticalAlignment.Center
    t.textFill.color = new vec4(0.95, 1.0, 1.0, 1)
    t.depthTest = true
    return t
  }

  /** near: detail on the surface; far: only the short label above the spot, turned to the camera */
  private applyNearFar(force: boolean) {
    const cam = this.cameraObject.getTransform().getWorldPosition()
    const lp = this.laptopSpot.getTransform().getWorldPosition()
    const bp = this.bedSpotPosition
    const laptopNear = cam.distance(lp) <= this.nearDistanceCm
    const bedNear = cam.distance(bp) <= this.nearDistanceCm
    if (force || laptopNear !== this._laptopNear) {
      this._laptopNear = laptopNear
      this.laptopHeatmapObject.enabled = laptopNear
      this.laptopReadoutObject.enabled = laptopNear
      this.laptopFar.sceneObject.enabled = !laptopNear
      print("[Lumen] laptop " + (laptopNear ? "near: detail" : "far: short reading"))
    }
    if (force || bedNear !== this._bedNear) {
      this._bedNear = bedNear
      this.bedHeatmap.sceneObject.enabled = bedNear
      this.bedReadout.sceneObject.enabled = bedNear
      this.bedFar.sceneObject.enabled = !bedNear
      print("[Lumen] bed " + (bedNear ? "near: detail" : "far: short reading"))
    }
    this.placeFar(this.laptopFar, lp, cam)
    this.placeFar(this.bedFar, bp, cam)
  }

  private placeFar(label: Text, spot: vec3, cam: vec3) {
    if (!label.sceneObject.enabled) return
    const p = spot.add(new vec3(0, this.farLabelHeightCm, 0))
    const t = label.sceneObject.getTransform()
    t.setWorldPosition(p)
    const dir = new vec3(cam.x - p.x, 0, cam.z - p.z)
    if (dir.length > 1e-3) t.setWorldRotation(quat.lookAt(dir.normalize(), vec3.up()))
  }
}
