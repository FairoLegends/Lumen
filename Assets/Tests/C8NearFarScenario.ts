import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep, nextFrame} from "Leaf.lspkg/Utils/common/Utils"
import {waitReady, log} from "./LumenLeafHelpers"

// C8 - walking between the desk and the bed. LEAF moves the camera in code (it does not press
// WASD): near the bed the spot shows its light map and the flat reading; back at the desk only
// the short "Bed .. lx" label stays, and the laptop detail returns.
@component
export class C8NearFarScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1500)
    const c = await waitReady()
    const r = c.roomModule
    const cam0 = c.cameraObject.getTransform().getWorldPosition()
    for (let i = 0; i < 5; i++) await nextFrame()

    // at the desk: laptop detail on, bed detail off, bed short label on
    log("C8 at desk: laptopNear=" + r.laptopNear + " laptopDetail=" + r.laptopDetailVisible +
      " bedNear=" + r.bedNear + " bedDetail=" + r.bedDetailVisible + " bedFar=" + r.bedFarVisible +
      " bedFarText=[" + r.bedFarText + "]")
    expect(r.laptopNear).toBe(true)
    expect(r.laptopDetailVisible).toBe(true)
    expect(r.bedNear).toBe(false)
    expect(r.bedDetailVisible).toBe(false)
    expect(r.bedFarVisible).toBe(true)
    expect(r.bedFarText.indexOf("Bed") === 0).toBe(true)

    // walk to the bed (in code): stand 60 cm from the reading spot, eye height above it
    const bed = r.bedSpotPosition
    const atBed = new vec3(bed.x, bed.y + 40, bed.z + 60)
    const origParent = c.cameraObject.getParent()
    const rig = global.scene.createSceneObject("LeafWalkRig")
    rig.getTransform().setWorldPosition(atBed.sub(cam0))
    c.cameraObject.setParent(rig)
    for (let i = 0; i < 15; i++) await nextFrame()
    const bedNear = r.bedNear
    const bedDetail = r.bedDetailVisible
    const bedFarVis = r.bedFarVisible
    const laptopNear = r.laptopNear
    const laptopDetail = r.laptopDetailVisible
    const laptopFarVis = r.laptopFarVisible
    const laptopFarText = r.laptopFarText
    const bedBelow = r.bedBelowTargetFraction
    log("C8 at bed: camera " + c.cameraObject.getTransform().getWorldPosition() + " dist " +
      c.cameraObject.getTransform().getWorldPosition().distance(bed).toFixed(1) +
      " | bedNear=" + bedNear + " bedDetail=" + bedDetail + " bedFar=" + bedFarVis +
      " | laptopNear=" + laptopNear + " laptopDetail=" + laptopDetail + " laptopFar=" + laptopFarVis +
      " laptopFarText=[" + laptopFarText + "] | bed below target " + (bedBelow * 100).toFixed(0) + "%")

    // walk back to the desk
    c.cameraObject.setParent(origParent)
    rig.destroy()
    for (let i = 0; i < 15; i++) await nextFrame()
    log("C8 back at desk: laptopDetail=" + r.laptopDetailVisible + " bedDetail=" + r.bedDetailVisible +
      " bedFar=" + r.bedFarVisible)

    // near the bed: the bed shows its detail, the laptop drops to its short label
    expect(bedNear).toBe(true)
    expect(bedDetail).toBe(true)
    expect(bedFarVis).toBe(false)
    expect(laptopNear).toBe(false)
    expect(laptopDetail).toBe(false)
    expect(laptopFarVis).toBe(true)
    expect(laptopFarText.indexOf("Laptop") === 0).toBe(true)
    // back at the desk: the detail swaps back
    expect(r.laptopDetailVisible).toBe(true)
    expect(r.bedDetailVisible).toBe(false)
    expect(r.bedFarVisible).toBe(true)
  }
}
