import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"
import {waitReady, log} from "./LumenLeafHelpers"

// C6 - observation only: on open, three readings sit on the desk (laptop, gamepad, bed copy),
// the real bed reading sits at the bed, and the copy shows the same number.
@component
export class C6ThreeReadingsScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1500)
    const c = await waitReady()
    const r = c.roomModule
    const desk = c.desk.getTransform().getWorldPosition()
    const g = r.gamepadPosition
    const b = r.bedSpotPosition
    log("C6 laptop=[" + c.readoutText + "] gamepad=[" + r.gamepadText + "] bedCopy=[" + r.bedCopyText +
      "] bedSpot=[" + r.bedSpotText + "] bedAvg=" + r.bedLuxAverage.toFixed(2) +
      " gamepadLux=" + r.gamepadLux.toFixed(2) + " bedSpotPos=" + b)

    // all three readings carry a number
    expect(c.readoutText.length).toBeGreaterThan(0)
    expect(r.gamepadText.length).toBeGreaterThan(0)
    expect(r.bedCopyText.length).toBeGreaterThan(0)
    // the bed copy is labelled and shows the same number as the reading at the bed
    expect(r.bedCopyText.indexOf("Bed:") === 0).toBe(true)
    expect(r.bedCopyText.indexOf(r.bedSpotText) > 0).toBe(true)
    // the three desk readings are on the desk top; the bed reading is not
    const onDesk = (p: vec3) =>
      Math.abs(p.x - desk.x) <= c.deskWidthCm / 2 && Math.abs(p.z - desk.z) <= c.deskDepthCm / 2
    expect(onDesk(c.footprintPosition)).toBe(true)
    expect(onDesk(g)).toBe(true)
    expect(onDesk(b)).toBe(false)
    // the bed spot really is away from the desk (the brief: about 130 cm)
    expect(b.distance(desk)).toBeGreaterThan(100)
    // the gamepad shows a reading only - no pass/fail, no light map
    expect(r.gamepadLux).toBeGreaterThan(0)
  }
}
