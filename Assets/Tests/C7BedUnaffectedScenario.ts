import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {waitReady, grabZone, log} from "./LumenLeafHelpers"

// C7 - the video moment. Real SIK drag of the study lamp toward the laptop: the laptop number
// rises, the gamepad number changes, and the bed number does not move - it stays at the
// ceiling-light-only value, because the lamp faces down and the bed is outside its beam.
@component
export class C7BedUnaffectedScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1500)
    const c = await waitReady()
    const r = c.roomModule
    const ia = new DefaultLeafInteractor()

    // the bed reading with the lamp off is the ceiling-light-only value
    c.setLampOn(false)
    const bedCeilingOnly = r.bedLuxAverage
    const bedMaxCeilingOnly = r.bedMaxLux

    if (!c.lampOn) {
      await ia.trigger(grabZone("DeskLamp"))
      await sleep(400)
    }
    expect(c.lampOn).toBe(true)
    const fp = c.footprintPosition
    const laptop0 = c.averageLux
    const gamepad0 = r.gamepadLux
    const bed0 = r.bedLuxAverage
    const copy0 = r.bedCopyText

    // step the lamp to the footprint centre, as C1 does
    let frames = 40
    for (let i = 0; i < 6; i++) {
      const cur = c.lampPosition
      const off = new vec3(fp.x - cur.x, 0, fp.z - cur.z)
      if (off.length < 1.5) break
      const step = off.uniformScale(0.8 / frames)
      await ia.drag(grabZone("DeskLamp"), step, 1000)
      await sleep(500)
      const moved = c.lampPosition.sub(cur)
      const ratio = moved.length / step.length
      if (ratio > 1) frames = ratio
    }
    const laptop1 = c.averageLux
    const gamepad1 = r.gamepadLux
    const bed1 = r.bedLuxAverage
    const copy1 = r.bedCopyText
    log("C7 lamp -> " + c.lampPosition + " | laptop " + laptop0.toFixed(1) + " -> " + laptop1.toFixed(1) +
      " | gamepad " + gamepad0.toFixed(2) + " -> " + gamepad1.toFixed(2) +
      " | bed " + bed0.toFixed(2) + " -> " + bed1.toFixed(2) + " (ceiling only " + bedCeilingOnly.toFixed(2) + ")" +
      " | copy [" + copy0 + "] -> [" + copy1 + "]")

    expect(new vec3(c.lampPosition.x - fp.x, 0, c.lampPosition.z - fp.z).length < 3).toBe(true)
    // the laptop rises
    expect(laptop1).toBeGreaterThan(laptop0)
    // the gamepad changes (it loses the lamp's light as the lamp moves away from it)
    expect(Math.abs(gamepad1 - gamepad0)).toBeGreaterThan(0.1)
    // the bed does not move, and never gets lamp light at any point of the drag
    expect(Math.abs(bed1 - bed0) < 1).toBe(true)
    expect(Math.abs(bed1 - bedCeilingOnly) < 1).toBe(true)
    // strict: the lamp adds nothing at all at the bed, not even on the brightest cell
    expect(r.bedMaxLux).toBeCloseTo(bedMaxCeilingOnly, 4)
    // the copy on the desk follows the real reading
    expect(copy1).toBe(r.bedCopyText)
    expect(r.bedCopyText.indexOf(r.bedSpotText) > 0).toBe(true)
  }
}
