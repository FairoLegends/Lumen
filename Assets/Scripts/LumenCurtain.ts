/**
 * LumenCurtain — visual only. A pinch on the curtain opens or closes it by
 * sliding and squeezing two panels sideways.
 * Owns: a SIK Interactable + box collider on a child object, and the local
 * transforms of the two panel objects.
 * Does NOT touch the light model: no controller reference, no lux, no light.
 * Opening or closing the curtain changes no reading.
 */
import {Interactable} from "SpectaclesInteractionKit.lspkg/Components/Interaction/Interactable/Interactable"

@component
export class LumenCurtain extends BaseScriptComponent {
  @ui.label('<span style="color: #60A5FA;">LumenCurtain – pinch to open/close. Visual only, changes no reading.</span>')
  @ui.separator
  @input
  @hint("Left curtain panel.")
  leftPanel: SceneObject

  @input
  @hint("Right curtain panel.")
  rightPanel: SceneObject

  @input
  @hint("Half-width of the window opening (cm). Closed panels meet in the middle.")
  halfWidthCm: number = 35

  @input
  @hint("Collider box size (cm) — the pinch target.")
  colliderSize: vec3 = new vec3(80, 110, 10)

  private open = false

  /** true when the curtain is pulled aside. Read by nothing in the light model. */
  get isOpen(): boolean {
    return this.open
  }

  onAwake() {
    const zone = global.scene.createSceneObject("CurtainToggle")
    zone.setParent(this.sceneObject)
    const col = zone.createComponent("Physics.ColliderComponent") as ColliderComponent
    const box = Shape.createBoxShape()
    box.size = this.colliderSize
    col.shape = box
    col.fitVisual = false
    const inter = zone.createComponent(Interactable.getTypeName()) as Interactable
    inter.onTriggerEnd.add(() => this.toggle())
    this.apply()
  }

  toggle() {
    this.open = !this.open
    this.apply()
  }

  /** Closed: each panel covers half the window. Open: narrow and pushed to the sides. */
  private apply() {
    const half = this.halfWidthCm
    const closedW = half
    const openW = half * 0.3
    const w = this.open ? openW : closedW
    const centre = this.open ? half - openW / 2 : half / 2
    this.place(this.leftPanel, -centre, w)
    this.place(this.rightPanel, centre, w)
  }

  private place(so: SceneObject, x: number, width: number) {
    if (!so) {
      return
    }
    const t = so.getTransform()
    const p = t.getLocalPosition()
    t.setLocalPosition(new vec3(x, p.y, p.z))
    const s = t.getLocalScale()
    t.setLocalScale(new vec3(width, s.y, s.z))
  }
}
