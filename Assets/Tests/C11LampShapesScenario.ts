import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"
import {waitReady, picker, log} from "./LumenLeafHelpers"

// C11 - each selection shows its own shape and hides the other two.
@component
export class C11LampShapesScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1500)
    await waitReady()
    const p = picker()
    const keys = ["taff", "sakura", "mushroom"]
    for (const key of keys) {
      p.selectKey(key)
      await sleep(250)
      const shown = keys.filter((k) => p.shapeVisible(k))
      log("C11 " + key + " selected -> visible shapes: [" + shown.join(", ") + "], name " + p.selectedName)
      expect(p.selectedKey).toBe(key)
      expect(shown.length).toBe(1)
      expect(shown[0]).toBe(key)
    }
    p.selectKey("taff")
    await sleep(250)
    expect(p.selectedKey).toBe("taff")
  }
}
