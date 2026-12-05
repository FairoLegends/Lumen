/**
 * LumenLampPicker — three selectable desk lamps and the world-space picker bubble.
 * Owns: the lamp definitions (lumens / cone / source height), the current
 * selection, swapping which shape is visible, and the bubble UI (name + three
 * circles + two arrows), built in code with UI Kit so the mouse and LEAF drive it.
 * Drives lighting only through LumenController.applyLamp(); never does photometry
 * itself. The Taff (index 0) keeps the fitted values so C1-C9 are unchanged.
 *
 * New-lamp lumens are ESTIMATED FROM WATTS at about 70 lm/W, not a manufacturer spec.
 */
import {Button} from "SpectaclesUIKit.lspkg/Scripts/Components/Button/Button"
import {BackPlate} from "SpectaclesUIKit.lspkg/Scripts/BackPlate"
import {LumenController} from "./LumenController"
import {LumenDeskDraggable} from "./LumenDeskDraggable"

export interface LampDef {
  key: string
  name: string
  lumens: number
  coneDeg: number
  heightCm: number
  estimated: boolean
  /** half-size of the whole lamp shape + 1 cm, so drag keeps it on the desk (x = side to side, z = front to back) */
  marginX: number
  marginZ: number
}

@component
export class LumenLampPicker extends BaseScriptComponent {
  @ui.label('<span style="color: #60A5FA;">LumenLampPicker – three lamps + picker bubble</span>')
  @ui.separator
  @ui.group_start("References")
  @input
  @hint("The LumenController that owns lighting; the picker drives it via applyLamp().")
  controller: LumenController

  @input
  @hint("Shade handle draggable (on the lamp head). Tap opens/closes the bubble; drag moves the lamp.")
  shadeDrag: LumenDeskDraggable
  @input
  @hint("Base draggable (on DeskLamp). The shade handle copies its desk bounds.")
  baseDrag: LumenDeskDraggable

  @input
  @hint("Taff shape root (flat-head study lamp). Shown when the Taff is selected.")
  taffShapeRoot: SceneObject
  @input
  @hint("Sakura shape root (paper box). Shown when the Sakura is selected.")
  sakuraShapeRoot: SceneObject
  @input
  @hint("Mushroom shape root (dome on a stem). Shown when the Mushroom is selected.")
  mushroomShapeRoot: SceneObject

  @input
  @hint("Lamp root (DeskLamp). The bubble sits above and a little toward the chair from here.")
  lamp: SceneObject
  @input
  @hint("Camera the bubble turns to face (it does not follow the head).")
  cameraObject: SceneObject
  @ui.group_end

  @ui.separator
  @ui.group_start("Bubble build")
  @input
  @hint("Unit box mesh (standard button). Used for the backing bar and arrow faces.")
  faceMesh: RenderMesh
  @input
  @hint("Cylinder mesh (LumenCylinder.mesh). Its round cap makes the real circles.")
  circleMesh: RenderMesh
  @input
  @hint("Unlit material for faces (cloned, tinted light).")
  faceMaterial: Material
  @input
  @hint("Mini 3D model of the Taff lamp for the stage. If empty, the whole DeskLamp (base+pole+head) is copied.")
  @allowUndefined
  miniTaff: SceneObject
  @input
  @hint("Mini 3D model of the Sakura lamp for the stage.")
  @allowUndefined
  miniSakura: SceneObject
  @input
  @hint("Mini 3D model of the Mushroom lamp for the stage.")
  @allowUndefined
  miniMushroom: SceneObject
  @input
  @hint("Degrees per second the mini model turns on the stage. 0 stops it.")
  @widget(new SliderWidget(0, 60, 1))
  stageSpinDegPerSec: number = 18
  @input
  @hint("Fixed height of the bubble centre ABOVE THE DESK TOP (cm). Does not follow the lamp.")
  @widget(new SliderWidget(30, 80, 1))
  bubbleHeightCm: number = 55
  @input
  @hint("Shift of the bubble toward the chair (+z, cm). Keeps it off the laptop side.")
  @widget(new SliderWidget(0, 20, 1))
  bubbleTowardChairCm: number = 8
  @ui.group_end

  // --- the three lamps (Taff first = default; new values estimated from watts) ---
  // Sakura and Mushroom: ESTIMATED, and deliberately lower than 70 lm/W on the watt label
  // would suggest, because both are decorative bedside lamps: the Sakura's paper shade
  // absorbs light and spreads the rest around the room, and the Mushroom's dome throws a
  // lot sideways. Not manufacturer specs. Faiq chose 200 lm and 300 lm on 4 Dec 2026.
  readonly lamps: LampDef[] = [
    {key: "taff", name: "Taff T302", lumens: 125.7, coneDeg: 120, heightCm: 36, estimated: false, marginX: 16, marginZ: 6.6},
    {key: "sakura", name: "Sakura Craf21", lumens: 200, coneDeg: 360, heightCm: 10, estimated: true, marginX: 8.5, marginZ: 8.5},
    {key: "mushroom", name: "Mushroom lamp", lumens: 300, coneDeg: 180, heightCm: 25, estimated: true, marginX: 11.3, marginZ: 11.3},
  ]

  private _index = 0
  private _bubbleOpen = false
  private bubbleRoot: SceneObject
  private nameText: Text
  private centerSubText: Text
  private stageCentre: SceneObject
  private stageLeft: SceneObject
  private stageRight: SceneObject
  private _spin = 0
  private sideX = 8.7
  private sideLeftText: Text
  private sideRightText: Text
  /** button objects whose rectangular UI Kit visual must stay hidden (hit area only) */
  private hitObjects: SceneObject[] = []
  /** lit parts of the new lamp shapes, driven from the controller's on/off state */
  private paperMats: Material[] = []
  private glowMats: Material[] = []
  private glowObjects: SceneObject[] = []
  private litApplied: boolean | null = null

  // ---------- getters for LEAF ----------
  get selectedIndex(): number {
    return this._index
  }
  get selectedKey(): string {
    return this.lamps[this._index].key
  }
  get selectedName(): string {
    return this.lamps[this._index].name
  }
  get bubbleOpen(): boolean {
    return this._bubbleOpen
  }
  /** is the given lamp key's shape currently visible? */
  shapeVisible(key: string): boolean {
    if (key === "taff") return !!this.taffShapeRoot && this.taffShapeRoot.enabled
    if (key === "sakura") return !!this.sakuraShapeRoot && this.sakuraShapeRoot.enabled
    if (key === "mushroom") return !!this.mushroomShapeRoot && this.mushroomShapeRoot.enabled
    return false
  }

  onAwake() {
    this.createEvent("OnStartEvent").bind(() => this.start())
  }

  private start() {
    this.collectLitParts()
    this.buildBubble()
    this.buildStage()
    this.select(0, false) // Taff, default; lamp stays off at open (brief)
    this.setBubbleOpen(false)
    // the shade handle sits lower in the hierarchy, so it is not awake yet at this
    // point; wire it on the first frame instead.
    let wired = false
    this.createEvent("UpdateEvent").bind(() => {
      if (!wired) {
        wired = true
        this.wireShade()
      }
      this.faceCamera()
      this.spinStage()
      this.applyLitParts()
      if (this._bubbleOpen) this.hideButtonVisuals()
    })
  }

  /**
   * The paper panels (Sakura) and the glow disc (Mushroom) react to the lamp being on.
   * Their materials are cloned once so the shared assets on disk are never retinted, and
   * the on/off state is read from the controller — no lighting value is changed here.
   */
  private collectLitParts() {
    this.paperMats = this.cloneMatsUnder(this.sakuraShapeRoot, "SakuraPaper")
    this.glowMats = this.cloneMatsUnder(this.mushroomShapeRoot, "MushroomGlow")
    this.glowObjects = this.findUnder(this.mushroomShapeRoot, "MushroomGlow")
  }

  private findUnder(root: SceneObject, prefix: string): SceneObject[] {
    const out: SceneObject[] = []
    if (!root) return out
    const walk = (so: SceneObject) => {
      if (so.name.indexOf(prefix) === 0) out.push(so)
      for (let i = 0; i < so.getChildrenCount(); i++) walk(so.getChild(i))
    }
    walk(root)
    return out
  }

  private cloneMatsUnder(root: SceneObject, prefix: string): Material[] {
    const mats: Material[] = []
    for (const so of this.findUnder(root, prefix)) {
      const rmv = so.getComponent("Component.RenderMeshVisual") as RenderMeshVisual
      if (!rmv || !rmv.mainMaterial) continue
      const m = rmv.mainMaterial.clone()
      rmv.mainMaterial = m
      mats.push(m)
    }
    return mats
  }

  private applyLitParts() {
    if (!this.controller) return
    const on = this.controller.lampOn
    if (on === this.litApplied) return
    this.litApplied = on
    // paper: warm cream when lit, a cooler dim cream when off (never black — additive display)
    const paper = on ? new vec4(1.0, 0.92, 0.72, 1) : new vec4(0.46, 0.44, 0.4, 1)
    for (const m of this.paperMats) m.mainPass.baseColor = paper
    const glow = on ? new vec4(1.0, 0.9, 0.7, 1) : new vec4(0.3, 0.29, 0.28, 1)
    for (const m of this.glowMats) m.mainPass.baseColor = glow
    for (const so of this.glowObjects) so.enabled = on
  }

  private wireShade() {
    if (!this.shadeDrag) return
    if (this.baseDrag) this.shadeDrag.copyBoundsFrom(this.baseDrag)
    this.shadeDrag.onTap.add(() => this.onShadeTap())
    this.shadeDrag.onMoved.add(() => this.controller && this.controller.refresh())
  }

  /** select a lamp: swap shape, push values to the controller, turn on, refresh bubble */
  /** shade tap: open the bubble and turn the lamp on (never off); a second tap closes it */
  onShadeTap() {
    if (this._bubbleOpen) {
      this.closeBubble()
      return
    }
    if (this.controller) this.controller.setLampOn(true)
    this.openBubble()
  }

  select(index: number, turnOn = true) {
    this._index = ((index % this.lamps.length) + this.lamps.length) % this.lamps.length
    const d = this.lamps[this._index]
    this.applyShapes()
    if (this.controller) {
      this.controller.applyLamp(d.lumens, d.coneDeg, d.heightCm)
      this.controller.setLampMargins(d.marginX, d.marginZ)
      if (turnOn) this.controller.setLampOn(true)
    }
    this.refreshBubbleLabels()
  }

  selectKey(key: string) {
    const i = this.lamps.findIndex((l) => l.key === key)
    if (i >= 0) this.select(i)
  }

  next() {
    this.select(this._index + 1)
  }
  prev() {
    this.select(this._index - 1)
  }

  openBubble() {
    this.setBubbleOpen(true)
  }
  closeBubble() {
    this.setBubbleOpen(false)
  }
  toggleBubble() {
    this.setBubbleOpen(!this._bubbleOpen)
  }

  private applyShapes() {
    const key = this.lamps[this._index].key
    if (this.taffShapeRoot) this.taffShapeRoot.enabled = key === "taff"
    if (this.sakuraShapeRoot) this.sakuraShapeRoot.enabled = key === "sakura"
    if (this.mushroomShapeRoot) this.mushroomShapeRoot.enabled = key === "mushroom"
  }

  private setBubbleOpen(open: boolean) {
    this._bubbleOpen = open
    if (this.bubbleRoot) this.bubbleRoot.enabled = open
    if (open) {
      this.refreshBubbleLabels()
      this.hideButtonVisuals()
    }
  }

  private refreshBubbleLabels() {
    const n = this.lamps.length
    const left = this.lamps[(this._index - 1 + n) % n]
    const right = this.lamps[(this._index + 1) % n]
    if (this.nameText) this.nameText.text = this.lamps[this._index].name
    // the centre shows what this lamp does ON THE DESK (lux at the laptop), because that is
    // the question the picker answers. The lumen figure is a small second line, with a "*"
    // when it is an estimate rather than a measurement or a spec.
    if (this.centerSubText) this.centerSubText.text = this.shortLabel(this.lamps[this._index])
    if (this.sideLeftText) this.sideLeftText.text = this.tinyName(left)
    if (this.sideRightText) this.sideRightText.text = this.tinyName(right)
    // SkyHangar-style stage: selected lamp big in the middle, neighbours small at the sides
    this.setStage(this.stageCentre, this.lamps[this._index], 5.4)
    this.setStage(this.stageLeft, left, 3.4)
    this.setStage(this.stageRight, right, 3.4)
    this._spin = 0
  }

  private tinyName(d: LampDef): string {
    return d.key === "taff" ? "Taff" : d.key === "sakura" ? "Sakura" : "Mushroom"
  }

  private shortLabel(d: LampDef): string {
    return d.lumens.toFixed(0) + " lm" + (d.estimated ? "*" : "")
  }

  // ---- build the bubble: a rounded pill with the name on top, one big round lamp
  // medallion in the centre, two smaller round ones left and right, and two round arrows.
  // All faces are real circles (cylinder mesh turned to face the user), so it reads as
  // a tidy bubble row, not a stack of squares. ~22 cm wide, light colours only (additive).
  private buildBubble() {
    const root = global.scene.createSceneObject("PickerBubble")
    root.setParent(this.sceneObject)
    this.bubbleRoot = root
    const ink = new vec4(0.1, 0.14, 0.3, 1)
    const inkSoft = new vec4(0.22, 0.28, 0.45, 1)
    const label = new vec4(1, 0.97, 0.9, 1)

    // ---- layout (cm, bubble-local; x right, y up). Every gap is stated so nothing overlaps:
    //   centre medallion  d 9.6  at x 0
    //   side medallions   d 5.4 at x +-8.7  (edge-to-edge gap to centre 1.2 cm)
    //   arrows            d 3.8 at x +-14.5  (edge-to-edge gap to the side medallion 1.2 cm)
    //   glass plate spans 36.0 cm so it holds the whole row with a margin
    const Y = 0
    const CX = 0, SX = 8.7, AX = 14.5

    // glassmorph plate: the UI Kit BackPlate (the same frosted-glass component SkyHangar uses),
    // not hand-made discs. "dark" style gives the translucent dark-glass look from the reference.
    const glass = global.scene.createSceneObject("PickerGlass")
    glass.setParent(root)
    glass.getTransform().setLocalPosition(new vec3(0, Y, -0.9))
    const bp = glass.createComponent(BackPlate.getTypeName()) as BackPlate
    bp.style = "dark"
    bp.size = new vec2(36.0, 13.0)

    // name on top (~3 cm tall)
    const nso = global.scene.createSceneObject("PickerName")
    nso.setParent(root)
    nso.getTransform().setLocalPosition(new vec3(0, 8.4, 0.3))
    this.nameText = nso.createComponent("Component.Text") as Text
    this.nameText.size = 34
    this.nameText.horizontalAlignment = HorizontalAlignment.Center
    this.nameText.verticalAlignment = VerticalAlignment.Center
    this.nameText.textFill.color = label
    this.nameText.depthTest = true

    // centre medallion: lamp icon on a warm-ringed disc, lux on it, lumens UNDER it
    this.makeDisc("PickerCenterRing", new vec3(CX, Y, 0), new vec2(9.6, 9.6), new vec4(1.0, 0.8, 0.45, 1), 1)
    this.makeDisc("PickerCenter", new vec3(CX, Y, 0.15), new vec2(8.6, 8.6), new vec4(1.0, 0.97, 0.88, 1), 1)
    // the selected lamp is shown as a MINI 3D MODEL on the centre stage (SkyHangar style).
    // No lux text in the bubble: the lux numbers live on the desk, where the light lands.

    // lumens sit BELOW the centre medallion, on the glass, as a small line (not in the middle)
    const sso = global.scene.createSceneObject("PickerCenterSub")
    sso.setParent(root)
    sso.getTransform().setLocalPosition(new vec3(CX, Y - 7.4, 0.6))
    this.centerSubText = sso.createComponent("Component.Text") as Text
    this.centerSubText.size = 26
    this.centerSubText.horizontalAlignment = HorizontalAlignment.Center
    this.centerSubText.verticalAlignment = VerticalAlignment.Center
    this.centerSubText.textFill.color = label
    this.centerSubText.depthTest = true

    // side medallions: the other two lamps (icon + short name), pinch to pick
    this.makeDisc("PickerLeftCircle", new vec3(-SX, Y, 0), new vec2(5.4, 5.4), new vec4(1.0, 0.97, 0.88, 1), 1)
    this.makeDisc("PickerRightCircle", new vec3(SX, Y, 0), new vec2(5.4, 5.4), new vec4(1.0, 0.97, 0.88, 1), 1)
    this.makeHit("PickerLeftHit", new vec3(-SX, Y, 0), 5.4, () => this.prev())
    this.makeHit("PickerRightHit", new vec3(SX, Y, 0), 5.4, () => this.next())
    this.sideLeftText = this.makeSideLabel("PickerLeftLabel", new vec3(-SX, Y - 4.0, 0.5), label)
    this.sideRightText = this.makeSideLabel("PickerRightLabel", new vec3(SX, Y - 4.0, 0.5), label)

    // arrows, well clear of the side medallions
    this.makeDisc("PickerArrowLeftDisc", new vec3(-AX, Y, 0), new vec2(3.8, 3.8), new vec4(1.0, 0.8, 0.45, 1), 1)
    this.makeDisc("PickerArrowRightDisc", new vec3(AX, Y, 0), new vec2(3.8, 3.8), new vec4(1.0, 0.8, 0.45, 1), 1)
    this.makeArrow("PickerArrowLeft", new vec3(-AX, Y, 0), "<", () => this.prev())
    this.makeArrow("PickerArrowRight", new vec3(AX, Y, 0), ">", () => this.next())
  }

  /**
   * SkyHangar-style stage: the SELECTED lamp is shown as a small 3D model parked in the
   * middle of the glass bubble, slowly turning, with the two neighbours as smaller models
   * left and right. The models are separate mini copies: the desk lamp itself is never moved
   * or rescaled, so no lighting value can change.
   */
  private buildStage() {
    const mk = (name: string, local: vec3, scale: number) => {
      const so = global.scene.createSceneObject(name)
      so.setParent(this.bubbleRoot)
      so.getTransform().setLocalPosition(local)
      so.getTransform().setLocalScale(new vec3(scale, scale, scale))
      return so
    }
    // stage slots sit well IN FRONT of the glass so a turning model never passes through it
    // (a centre model ~4 cm across needs > 2 cm of clearance when side-on). setStage() fits
    // each model's height, so the slots themselves stay at scale 1.
    this.stageCentre = mk("PickerStageCentre", new vec3(0, -0.6, 3.2), 1)
    this.stageLeft = mk("PickerStageLeft", new vec3(-this.sideX, -0.6, 2.4), 1)
    this.stageRight = mk("PickerStageRight", new vec3(this.sideX, -0.6, 2.4), 1)
  }

  /** put a mini copy of the given lamp on a stage slot, clearing whatever was there */
  private setStage(slot: SceneObject, d: LampDef, heightCm: number) {
    if (!slot) return
    for (let i = slot.getChildrenCount() - 1; i >= 0; i--) slot.getChild(i).destroy()
    const src = this.miniFor(d.key)
    if (!src) return
    // copyWholeHierarchy() deep-copies src AND parents the copy to the object it is called on,
    // so call it on the stage slot: the copy lands in the bubble, never on the desk lamp.
    const copy = slot.copyWholeHierarchy(src)
    copy.enabled = true
    // fit the model into the slot: scale so its own height becomes heightCm
    const own = this.miniHeightCm(d.key)
    const k = own > 0 ? heightCm / own : 1
    copy.getTransform().setLocalScale(new vec3(k, k, k))
    copy.getTransform().setLocalPosition(new vec3(0, -heightCm * 0.5, 0))
    // the Taff copy has no base: the real white base lives under DeskLamp (not copied, to
    // avoid dragging in the other lamps and the drag/tap colliders). Add a small white base
    // box to the Taff copy only, so the mini reads as a desk lamp, not a floating pole.
    if (d.key === "taff") this.addStageBase(copy)
  }

  /**
   * A small white round base for the Taff stage copy (the real base is under DeskLamp and is
   * not copied). Uses the same cylinder mesh and the real base's footprint (12 x 3 x 12 cm,
   * centred 1.5 cm up, matching LampBase under DeskLamp), parented to the copy so it inherits
   * the fit scale. Plain RenderMeshVisual — NO collider, so the mini stays non-interactable.
   */
  private addStageBase(copy: SceneObject) {
    const mesh = this.circleMesh || this.faceMesh
    if (!mesh || !this.faceMaterial) return
    const base = global.scene.createSceneObject("StageBase")
    base.setParent(copy)
    const tr = base.getTransform()
    tr.setLocalPosition(new vec3(0, 1.5, 0))
    tr.setLocalScale(new vec3(12, 3, 12))
    const rmv = base.createComponent("Component.RenderMeshVisual") as RenderMeshVisual
    rmv.mesh = mesh
    const mat = this.faceMaterial.clone()
    mat.mainPass.baseColor = new vec4(0.93, 0.94, 0.96, 1)
    rmv.mainMaterial = mat
  }

  private miniFor(key: string): SceneObject {
    // Prefer a dedicated mini model if one is wired; otherwise fall back to the live desk
    // shape root, which copyWholeHierarchy() duplicates (the original is never reparented).
    // Taff: copy only TaffShape (pole + head). Its white base lives under DeskLamp next to the
    // other lamps, so we do NOT copy DeskLamp (that would drag in all three lamps and the drag/tap
    // colliders). The mini reads as a desk lamp from pole + flat head; if the missing base matters,
    // Claude Code adds a small base box to the Taff stage copy (see the task), never a collider.
    if (key === "taff") return this.miniTaff || this.taffShapeRoot
    if (key === "sakura") return this.miniSakura || this.sakuraShapeRoot
    if (key === "mushroom") return this.miniMushroom || this.mushroomShapeRoot
    return null
  }

  /** rough real heights of the three lamp stand-ins (cm), used only to fit the stage models */
  private miniHeightCm(key: string): number {
    if (key === "taff") return 38
    if (key === "sakura") return 20
    if (key === "mushroom") return 28
    return 20
  }

  /** the centre model turns slowly, like the hangar's model on its pad */
  private spinStage() {
    if (!this._bubbleOpen || !this.stageCentre || this.stageSpinDegPerSec <= 0) return
    this._spin += this.stageSpinDegPerSec * getDeltaTime()
    const q = quat.angleAxis((this._spin * Math.PI) / 180, vec3.up())
    this.stageCentre.getTransform().setLocalRotation(q)
  }

  /**
   * A real circle (or ellipse): the cylinder mesh stood on its end so its round cap faces
   * the user. sizeCm is the diameter in x/y; thickness stays thin so it reads as a flat disc.
   */
  private makeDisc(name: string, local: vec3, sizeCm: vec2, color: vec4, alpha = 1) {
    const mesh = this.circleMesh || this.faceMesh
    if (!mesh || !this.faceMaterial) return
    const so = global.scene.createSceneObject(name)
    so.setParent(this.bubbleRoot)
    const tr = so.getTransform()
    tr.setLocalPosition(local)
    // the cylinder's axis is local Y; turn it 90 deg about X so the round cap faces +Z.
    tr.setLocalRotation(quat.angleAxis(Math.PI / 2, vec3.right()))
    // after that turn: local X stays width, local Z becomes height, local Y is thickness
    tr.setLocalScale(new vec3(sizeCm.x, 0.25, sizeCm.y))
    const rmv = so.createComponent("Component.RenderMeshVisual") as RenderMeshVisual
    rmv.mesh = mesh
    const mat = this.faceMaterial.clone()
    mat.mainPass.baseColor = new vec4(color.x, color.y, color.z, alpha)
    rmv.mainMaterial = mat
  }

  private makeSideLabel(name: string, local: vec3, color: vec4): Text {
    const so = global.scene.createSceneObject(name)
    so.setParent(this.bubbleRoot)
    so.getTransform().setLocalPosition(local)
    const t = so.createComponent("Component.Text") as Text
    t.size = 20
    t.horizontalAlignment = HorizontalAlignment.Center
    t.verticalAlignment = VerticalAlignment.Center
    t.textFill.color = color
    t.depthTest = true
    return t
  }

  private makeHit(name: string, local: vec3, sizeCm: number, onPress: () => void) {
    const so = global.scene.createSceneObject(name)
    so.setParent(this.bubbleRoot)
    so.getTransform().setLocalPosition(local)
    const btn = so.createComponent(Button.getTypeName()) as Button
    btn.size = new vec3(sizeCm, sizeCm, 1.2)
    btn.onTriggerUp.add(() => onPress())
    this.hitObjects.push(so)
  }

  /**
   * UI Kit buttons draw their own rounded-RECTANGLE visual, which showed up as dark
   * squares behind the round medallions. The collider and the Interactable are what we
   * actually want, so the button's RenderMeshVisual is switched off. UI Kit re-enables
   * its managed components whenever the object is enabled (the bubble opens), so this
   * is re-applied while the bubble is open.
   */
  private hideButtonVisuals() {
    for (const so of this.hitObjects) {
      const rmvs = so.getComponents("Component.RenderMeshVisual") as RenderMeshVisual[]
      for (const rmv of rmvs) if (rmv.enabled) rmv.enabled = false
    }
  }

  private makeArrow(name: string, local: vec3, glyph: string, onPress: () => void) {
    const so = global.scene.createSceneObject(name)
    so.setParent(this.bubbleRoot)
    so.getTransform().setLocalPosition(local)
    const btn = so.createComponent(Button.getTypeName()) as Button
    btn.size = new vec3(5, 5, 1.2)
    btn.onTriggerUp.add(() => onPress())
    this.hitObjects.push(so)
    const tso = global.scene.createSceneObject(name + "Glyph")
    tso.setParent(so)
    tso.getTransform().setLocalPosition(new vec3(0, 0, 0.8))
    const t = tso.createComponent("Component.Text") as Text
    t.text = glyph
    t.size = 60
    t.horizontalAlignment = HorizontalAlignment.Center
    t.verticalAlignment = VerticalAlignment.Center
    t.textFill.color = new vec4(0.1, 0.14, 0.3, 1)
    t.depthTest = true
  }

  /** park the bubble at a FIXED height above the desk top, shifted toward the chair,
   * horizontally over the lamp, facing the camera. The height never follows the lamp,
   * so switching between the Taff (36 cm), Sakura (10 cm) and Mushroom (25 cm) does not
   * make the bubble jump up and down. */
  private faceCamera() {
    if (!this.bubbleRoot || !this._bubbleOpen || !this.lamp) return
    const t = this.bubbleRoot.getTransform()
    const lampPos = this.lamp.getTransform().getWorldPosition()
    const deskTopY = this.controller ? this.controller.deskTopY : lampPos.y
    const world = new vec3(
      lampPos.x,
      deskTopY + this.bubbleHeightCm,
      lampPos.z + this.bubbleTowardChairCm
    )
    t.setWorldPosition(world)
    if (this.cameraObject) {
      const cam = this.cameraObject.getTransform().getWorldPosition()
      const dir = cam.sub(world)
      dir.y = 0
      if (dir.length > 1e-3) {
        const yaw = Math.atan2(dir.x, dir.z)
        t.setWorldRotation(quat.angleAxis(yaw, vec3.up()))
      }
    }
  }
}
