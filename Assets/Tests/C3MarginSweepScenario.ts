import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"
import {waitReady, log} from "./LumenLeafHelpers"

// C3 margin - lamp on, moved in code across its whole drag range; at each spot record the desk
// maximum and the share of the desk at or above 300 lx. C3 needs that share above zero.
@component
export class C3MarginSweepScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1500)
    const c = await waitReady()
    c.setLampOn(true)
    const d = c.desk.getTransform().getWorldPosition()
    const hw = c.deskWidthCm / 2 - 7
    const hd = c.deskDepthCm / 2 - 7
    let worstMax = 1e9
    let worstAbove = 1
    let worstAt = ""
    for (let ix = 0; ix <= 6; ix++) {
      for (let iz = 0; iz <= 4; iz++) {
        const x = d.x - hw + (2 * hw * ix) / 6
        const z = d.z - hd + (2 * hd * iz) / 4
        c.moveLampTo(x, z)
        const above = 1 - c.deskBelowTargetFraction
        if (c.maxDeskLux < worstMax) {
          worstMax = c.maxDeskLux
          worstAbove = above
          worstAt = "(" + x.toFixed(1) + ", " + z.toFixed(1) + ")"
        }
        log("C3 sweep lamp (" + x.toFixed(1) + ", " + z.toFixed(1) + ") max " + c.maxDeskLux.toFixed(1) +
          " lx, desk >= 300: " + (above * 100).toFixed(2) + "%")
      }
    }
    log("C3 sweep worst: max " + worstMax.toFixed(1) + " lx at " + worstAt + ", >= 300 share " + (worstAbove * 100).toFixed(2) + "%")
    expect(worstAbove).toBeGreaterThan(0)
  }
}
