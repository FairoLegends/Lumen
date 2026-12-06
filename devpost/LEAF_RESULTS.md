# LEAF results

Thirteen scenarios, one or more per done criterion in [`design-brief.md`](design-brief.md) and
[`design-brief-v2-room.md`](design-brief-v2-room.md). All thirteen pass. Every number below was printed by the
scene during the run, not typed in by hand. The last full run was on 6 Dec 2026 (Lens Studio 5.23.2, preview
camera at its default position), after the desk and chair were moved into the corner of the room.

Scene values when these were run: desk 101 x 86 cm, laptop footprint 36 x 25.6 cm, ceiling light 1000 lm at
200 cm above the desk and 244.6 cm to the side, desk lamp = the Taff T302 (125.7 lm, 120 degree cone, 36 cm
above the desk, fitted to a phone reading), bed reading spot 30 x 25 cm, gamepad spot 15 x 10 cm.

| # | Criterion | Result |
|---|---|---|
| C1 | Dragging the lamp toward the laptop raises the average lux, and it stays under 300 lx with my real lamp | 36.9 lx -> **269.3 lx** (under 300) -> 31.0 lx when dragged to the far limit. The lamp lands within 3 cm of the footprint centre |
| C2 | With only the ceiling light on, the readings are low and the whole desk is below target | **8.28 lx** average in the footprint (readout "8.3 lx"), 100 % of the desk below 300 lx, desk maximum 15.4 lx |
| C3 | One press on the corner button switches the target and the contour moves with it | 300 -> 500 -> 300; share of the desk below target 0.983 -> 1.000 -> 0.983 |
| C3s | The target can be reached somewhere on the desk (35-point sweep of the lamp positions) | 35 / 35 pass. Worst case 315.9 lx and 1.76 % of the desk at or above 300 lx; best 322.1 lx and 2.34 % |
| C4 | Leaning the head between lamp and laptop makes a shadow and the number drop | shadow false -> true, **269.5 -> 7.2 lx** (unshadowed 269.5) |
| C5 | A short pinch toggles the lamp without moving it; a pinch-and-drag moves it without toggling | Tap: lamp moved 0.000 cm, on -> off. Drag: moved 3.85 cm, no toggle |
| C6 | Three readings are visible from the desk | laptop **8.3 lx**, gamepad **10.2 lx**, "Bed: 23.1 lx" (bed average 23.12) |
| C7 | Moving the lamp changes the laptop and the gamepad but not the bed | laptop 36.9 -> **269.5**, gamepad 175.34 -> **99.91**, bed **23.12 -> 23.12** (the same as with the ceiling light alone) |
| C8 | Walking close to a spot shows its detail; walking away shows a short label | At the desk: laptop detail on, bed label only. At the bed (72.1 cm away): the flags swap. Back at the desk: they swap back |
| C9 | One button changes the target for the desk and the bed together | 300 -> 500: desk below target 0.977 -> 1.000; the bed stays 100 % below (max 24.23 lx, average 23.12) |
| C10 | Tapping the lamp shade opens the picker without turning the lamp off; tapping the base toggles the lamp without opening the picker | Shade tap: bubble open, lamp on. Second shade tap: bubble closed. Base tap: lamp on -> off, and the bubble stays closed |
| C11 | Each lamp shows only its own shape | Taff T302, Sakura Craf21 and Mushroom lamp each show their shape and hide the other two |
| C12 | At one fixed spot the laptop reading is different for each lamp and matches the model | Lamp 25 cm to the right of the laptop centre: **Taff 178.34 lx, Sakura 148.26 lx, Mushroom 300.31 lx** (lamp-only part 171.08 / 81.53 / 270.09) |

## What the tests do not prove

- **C4 and the head shadow are not in the demo video.** C4 passes in code. Walking the preview camera over the
  lamp by hand did not reliably produce the violet patch, so the interaction is unproven in the preview.
- **C5 proves the geometry of tap versus drag**, not how reliable that distinction feels with real hand tracking
  on glasses. In the video the lamp was moved with the mouse in the Lens Studio preview.
- **C8 moves the camera in code.** The walk to the bed is not shown moving in the video; a still image is used.
- **The Sakura and Mushroom lumens (200 and 300 lm) are estimates.** C12 proves the Lens computes a different
  reading for each lamp from the numbers it is given. It does not prove those two lamps give those numbers. Only
  the Taff's 125.7 lm was fitted to a measurement, and that measurement was a phone reading.
- **The bed number is a model value (23.12 lx).** A phone check at the bed read 65 lx. The model leaves out
  light bouncing off the walls and the daylight, so the room is brighter than the model.
- Nothing here has run on Spectacles hardware. No device was available.

## Things worth reporting

- **A layout change moved the numbers.** After the desk was moved to the corner of the room (244.6 cm from the
  ceiling light, was 230 cm), the laptop reading with the lamp off went 9.03 -> 8.28 lx and the gamepad
  11.64 -> 10.21 lx. The bed did not change (23.12 lx), because its distance to the ceiling light did not change.
  The lamp's own share (171.08 / 81.53 / 270.09 lx) did not change either.
- **Per-lamp desk limits changed two tests.** The old 7 cm drag margin fitted a 14 cm lamp base, but the Taff's head
  is 30 cm wide and hung 8 cm past the desk edge. The margin is now set per lamp from the size of the whole shape
  (Taff 16 / 6.6 cm, Sakura 8.5 cm, Mushroom 11.3 cm). The Taff can therefore only reach x = +/-34.5 cm, so the
  "away" reading in C1 is closer to the laptop (31.0 lx, was 17.1) and the drag in C5 is shorter (3.85 cm, was 14.5).
  The 35-point sweep in C3s still asks for x = +/-43.5 cm and is clamped to the real limit for the Taff.
- **C1 failed once because of the test, not the Lens.** The scenario added the whole drag vector on every frame, so
  the lamp always overshot to the far corner of the desk. Rewritten to step in small increments.
- **C8 failed once because the preview camera had been left away from the desk** after a screenshot. A test that
  moves the camera in code needs the camera reset first.
- **The C12 text still says "estimated from watts at about 70 lm/W"** for the two estimated lamps. The runtime
  values are the ones in the table above (200 and 300 lm); the wording in the test's log line is out of date.
- **Six test files once existed twice** (`<name> 2.ts`), declaring every class twice. They were deleted before the
  first run.
