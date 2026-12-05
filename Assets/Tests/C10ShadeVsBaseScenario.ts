import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {waitReady, grabZone, picker, log} from "./LumenLeafHelpers"

// C10 - a shade tap opens the bubble and never turns the lamp off; a base tap toggles and never opens it.
@component
export class C10ShadeVsBaseScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1500)
    const c = await waitReady()
    const p = picker()
    const ia = new DefaultLeafInteractor()

    // start closed, lamp off
    p.closeBubble()
    c.setLampOn(false)
    await sleep(200)
    expect(p.bubbleOpen).toBe(false)

    // shade tap -> bubble opens, lamp comes ON (not off)
    await ia.trigger(grabZone("ShadeHandle"))
    await sleep(400)
    log("C10 shade tap: bubble " + p.bubbleOpen + ", lamp " + c.lampOn)
    expect(p.bubbleOpen).toBe(true)
    expect(c.lampOn).toBe(true)

    // shade tap again -> closes
    await ia.trigger(grabZone("ShadeHandle"))
    await sleep(400)
    log("C10 second shade tap: bubble " + p.bubbleOpen)
    expect(p.bubbleOpen).toBe(false)

    // base tap -> toggles, bubble stays shut
    const on0 = c.lampOn
    const n0 = c.lampToggleCount
    await ia.trigger(grabZone("DeskLamp"))
    await sleep(400)
    log("C10 base tap: on " + on0 + " -> " + c.lampOn + ", count " + n0 + " -> " + c.lampToggleCount + ", bubble " + p.bubbleOpen)
    expect(c.lampOn).toBe(!on0)
    expect(c.lampToggleCount).toBe(n0 + 1)
    expect(p.bubbleOpen).toBe(false)
  }
}
