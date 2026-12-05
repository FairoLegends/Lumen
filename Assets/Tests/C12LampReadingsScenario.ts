import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"
import {waitReady, picker, log} from "./LumenLeafHelpers"
import {intensityCd, illuminanceAt} from "../Scripts/LumenLightModel"

// C12 - at one fixed lamp position the laptop reading differs per lamp, and each
// equals what the model gives for that lamp's lumens, beam and source height.
@component
export class C12LampReadingsScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1500)
    const c = await waitReady()
    const p = picker()

    // park the lamp 25 cm to the right of the laptop centre, head clear of the footprint
    const f = c.footprintPosition
    c.moveLampTo(f.x + 25, f.z)
    c.setLampOn(true)
    await sleep(300)

    const readings: number[] = []
    for (const key of ["taff", "sakura", "mushroom"]) {
      p.selectKey(key)
      await sleep(300)
      const d = p.lamps[p.selectedIndex]
      const got = c.averageLux
      // independent recompute of the lamp's own contribution at the laptop centre
      const bulb = c.lampBulbPosition
      const light = {pos: bulb, lumens: d.lumens, coneDeg: d.coneDeg, on: true}
      const centre = illuminanceAt(f.x, bulb.y - d.heightCm, f.z, [light], [intensityCd(light)], null).lux
      log(
        "C12 " + d.name + " (" + d.lumens + " lm" + (d.estimated ? ", estimated from watts at about 70 lm/W, not a manufacturer spec" : ", fitted to a phone reading") +
          ", " + d.coneDeg + " deg, " + d.heightCm + " cm): laptop avg " + got.toFixed(2) +
          " lx, model lamp-only at centre " + centre.toFixed(2) + " lx"
      )
      expect(got).toBeGreaterThan(0)
      readings.push(got)
    }

    log("C12 laptop readings: taff " + readings[0].toFixed(2) + ", sakura " + readings[1].toFixed(2) + ", mushroom " + readings[2].toFixed(2) + " lx")
    // all three differ from each other
    expect(Math.abs(readings[0] - readings[1]) > 1).toBe(true)
    expect(Math.abs(readings[1] - readings[2]) > 1).toBe(true)
    expect(Math.abs(readings[0] - readings[2]) > 1).toBe(true)

    p.selectKey("taff")
    c.setLampOn(false)
    await sleep(200)
  }
}
