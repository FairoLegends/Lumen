import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {waitReady, grabZone, standardButton, log} from "./LumenLeafHelpers"

// C9 - one pinch on the corner button changes the target for the laptop and the bed together.
// At the bed the whole reading spot stays below either target, so its light map stays fully
// light amber (below-target) at 300 and at 500.
@component
export class C9SharedTargetScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1500)
    const c = await waitReady()
    const r = c.roomModule
    const ia = new DefaultLeafInteractor()
    if (!c.lampOn) {
      await ia.trigger(grabZone("DeskLamp"))
      await sleep(400)
    }
    const t0 = c.targetLux
    const deskBelow0 = c.deskBelowTargetFraction
    const bedBelow0 = r.bedBelowTargetFraction
    const bedMax = r.bedMaxLux
    await ia.trigger(standardButton())
    await sleep(500)
    const t1 = c.targetLux
    const deskBelow1 = c.deskBelowTargetFraction
    const bedBelow1 = r.bedBelowTargetFraction
    log("C9 target " + t0 + " -> " + t1 + " | desk below " + deskBelow0.toFixed(3) + " -> " + deskBelow1.toFixed(3) +
      " | bed below " + bedBelow0.toFixed(3) + " -> " + bedBelow1.toFixed(3) +
      " | bed max " + bedMax.toFixed(2) + " lx, bed avg " + r.bedLuxAverage.toFixed(2))

    // one pinch moves the shared target
    expect(t0).toBe(300)
    expect(t1).toBe(500)
    // the laptop/desk side reacts to the new target
    expect(deskBelow1).toBeGreaterThan(deskBelow0)
    // the bed uses the same target, and stays fully below it either way
    expect(bedBelow0).toBe(1)
    expect(bedBelow1).toBe(1)
    expect(bedMax).toBeLessThan(300)
    // back to 300 and the bed is still fully below
    await ia.trigger(standardButton())
    await sleep(500)
    expect(c.targetLux).toBe(300)
    expect(r.bedBelowTargetFraction).toBe(1)
  }
}
