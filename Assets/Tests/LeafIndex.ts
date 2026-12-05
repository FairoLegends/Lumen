import {scenariosIndex} from "Leaf.lspkg/Scenarios/decorator/ScenarioIndexDecorator"
import {ScenarioMetadata} from "Leaf.lspkg/Scenarios/scenario/ScenarioMetadata"
import {C1LampDragScenario} from "./C1LampDragScenario"
import {C2InitialStateScenario} from "./C2InitialStateScenario"
import {C3StandardButtonScenario} from "./C3StandardButtonScenario"
import {C4HeadShadowScenario} from "./C4HeadShadowScenario"
import {C5TapVsDragScenario} from "./C5TapVsDragScenario"
import {C3MarginSweepScenario} from "./C3MarginSweepScenario"
import {C6ThreeReadingsScenario} from "./C6ThreeReadingsScenario"
import {C7BedUnaffectedScenario} from "./C7BedUnaffectedScenario"
import {C8NearFarScenario} from "./C8NearFarScenario"
import {C9SharedTargetScenario} from "./C9SharedTargetScenario"
import {C10ShadeVsBaseScenario} from "./C10ShadeVsBaseScenario"
import {C11LampShapesScenario} from "./C11LampShapesScenario"
import {C12LampReadingsScenario} from "./C12LampReadingsScenario"

@component
export class LeafIndex extends BaseScriptComponent {
  @scenariosIndex
  static scenariosIndex: ScenarioMetadata[] = [
    {id: "c1-lamp-drag", typename: C1LampDragScenario.getTypeName()},
    {id: "c2-initial-state", typename: C2InitialStateScenario.getTypeName()},
    {id: "c3-standard-button", typename: C3StandardButtonScenario.getTypeName()},
    {id: "c4-head-shadow", typename: C4HeadShadowScenario.getTypeName()},
    {id: "c5-tap-vs-drag", typename: C5TapVsDragScenario.getTypeName()},
    {id: "c3-margin-sweep", typename: C3MarginSweepScenario.getTypeName()},
    {id: "c6-three-readings", typename: C6ThreeReadingsScenario.getTypeName()},
    {id: "c7-bed-unaffected", typename: C7BedUnaffectedScenario.getTypeName()},
    {id: "c8-near-far", typename: C8NearFarScenario.getTypeName()},
    {id: "c9-shared-target", typename: C9SharedTargetScenario.getTypeName()},
    {id: "c10-shade-vs-base", typename: C10ShadeVsBaseScenario.getTypeName()},
    {id: "c11-lamp-shapes", typename: C11LampShapesScenario.getTypeName()},
    {id: "c12-lamp-readings", typename: C12LampReadingsScenario.getTypeName()},
  ]
}
