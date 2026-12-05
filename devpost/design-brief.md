---
status: approved
---

# Design brief: Lumen (room mode + lamp picker, revision 3)

<!-- Revision of the approved room-mode brief (4 Dec 2026). The approved desk brief is kept unchanged in devpost/design-brief-v1-desk.md and the approved room-mode brief in devpost/design-brief-v2-room.md. The only new thing is the lamp picker. Values I didn't choose are marked (default). -->

## What changed in revision 3 (lamp picker)
- At the live review, the broad use case was "someone buying a lamp or furniture and wanting to see how it renders in their place". So I'm adding a lamp picker: I switch my desk lamp between three lamps with different shapes and different light, and watch the readings change.
- What I want to show is which lamp actually helps my desk, not just which one looks nice, because the decorative lamps spread their light around the room instead of onto the work surface.
- Everything else in the room-mode brief stays as it is.

## What changed in revision 2 (room mode)
- The live review said one desk and one lamp purchase is too narrow. This round covers my whole room: the desk and the bed.
- The desk lamp is not a lamp I would buy. It is my own study lamp, with values fitted to a phone reading.
- Desk mode stays, with my real measurements, and criterion 1 now states the real result with my lamp.

## The one spatial moment
I'm at my desk playing a game, with an agent running in the background. Without looking away from the screen, I see three numbers on the desk: my laptop, my gamepad, and a small copy of my bed's reading next to the gamepad ("Bed: .."). I move my study lamp. When it comes near the laptop, the laptop number goes up and the gamepad number changes, while the bed number stays where it is. One lamp can't cover the room. My room only has the ceiling light and this one lamp, and that's why my eyes get tired at this desk.

The lamp picker: I'm sitting at my desk. I open the picker and switch between the three lamps. Each lamp has a different shape, and the light on the desk changes with it: the number at the laptop and the amber below-target area change as I switch. It shows which lamp actually helps my desk, not just which one looks nice.

## Why it belongs on glasses
- Uses: draws in the world (the readings sit on the laptop, the gamepad and the bed, and the light map lies on each surface at real size); leaves your body free (I keep playing, both hands on the gamepad).
- Why it's better than the phone or laptop version: a phone lux meter shows one spot at a time, and a simulator on the laptop would cover the game I'm playing. Here three readings sit where they belong, and I see them change together while my eyes stay on the screen.

## Product or overlay
- Type: overlay in intent (my real room, desk, bed and lamps), built as a product in the preview.
- What the real version would sense: no lamp or furniture recognition. On the glasses I would pinch to place my lamps and spots, surfaces come from the glasses' surface detection, and my head position comes from the camera. There is no light sensor; every number is an estimate from the lamp values.
- Stand-in for the preview: a virtual room built from simple shapes, at my measurements. A virtual desk, bed, ceiling fan light and study lamp. The study lamp is dragged with the mouse. My head is a sphere about 20 cm across at the camera position. On a real device the desk, bed, ceiling light and fan disable themselves, because there they are my real furniture.

## Where things live
- My room has one room: the desk and the bed. Nothing else.
- Desk: 101 x 86 cm, top 75 cm above the floor, in the darker right corner of the room, about 230 cm sideways from the point under the ceiling light.
- Ceiling light: an LED module in the middle of a 21-inch ceiling fan, 1000 lm (default), downward hemisphere of about 180°, 200 cm above the desk top (275 cm above the floor), directly above the bed. Fixed.
- Study lamp: my own study lamp, 8 W, flat LED head facing down, fitted to a phone reading at full brightness (310 lx at 36 cm), not a spec. That is 40 cd downward (125.7 lm over the beam). Head 36 cm above the desk. Downward beam about 120° wide (default; the real width is not known). It sits at the far right end of the desk. Draggable across the desk. The only light I can move.
- Bed: the edge facing the desk is about 120 to 140 cm from the desk (counted in steps, not measured; use 130 cm). Mattress top 35 cm above the floor. Directly under the ceiling light. Size about 90 x 200 cm (default, single bed).
- Bed reading spot: where I sit leaning against the wall with the book flat on my lap. Exact place on the bed not decided: at the wall end of the bed, about 30 x 25 cm (default, an open book), flat and facing up, centred about 85 cm from the point under the ceiling light (default, light over the bed centre). Model reading there: about 23 lx.
- Lamp picker, three lamps. The selected lamp drives the light model's lumens, beam and source height. The light model itself is unchanged; it already handles a downward cone and all directions.

  | Lamp | Shape | Lumens | Beam | Light source height above desk |
  |---|---|---|---|---|
  | Taff T302 (my study lamp, the default) | flat LED head facing down | 125.7, fitted to my phone reading | 120° down (default) | 36 cm |
  | Sakura Craf21 | Japanese paper box lamp, a tall rounded box | 700, estimated from watts | all directions | about 10 cm (box centre) |
  | Mushroom lamp | a dome on a stem | 560, estimated from watts | down and sideways, about 180° | about 25 cm (dome underside) |

  - Sakura 10 W and Mushroom 8 W, from their Shopee listings. Neither listing gives lumens. Lumens = watts x about 70 lm/W, a mid-range guess for LEDs, not measured and not from the seller. Everywhere these appear (the picker, this brief, the LEAF results) they are labelled "estimated from watts at about 70 lm/W, not a manufacturer spec".
  - Shapes are simple primitives in light colours, no brands or logos. The lamp's base and drag behaviour stay the same for all three.
- Picker bubble: above the lamp, about 15 to 20 cm above the lamp head and a little toward my chair, so it covers the wall behind the lamp, not the desk. Never on the left of the lamp, where the laptop and its reading are. About 22 cm wide in total: the selected lamp in a centre circle about 10 cm across with its name above it, about 3 cm tall (the same as the lux readings); the other two lamps in small circles about 6 cm across, left and right; left and right arrows about 5 cm, easy to pinch. Light coloured. It stays in place above the desk and turns to face me; it does not follow my head.
- Laptop footprint: 36 x 25.6 cm (ASUS TUF A15), on the left side of the desk, draggable.
- Gamepad marker: by the study lamp on the right of the desk, about 15 x 10 cm (default). No target.
- Bed copy: a small reading on the desk next to the gamepad, "Bed: .. lx" style, lying on the desk like the laptop number, text about 3 cm tall (default). It stays on the desk, never stuck to my view.
- Standard button: as in the desk brief, the front-right corner of the desk, about 8 x 8 cm.

### Stand-in shapes
Visual only, added after the build because I asked: "the lamp should look like the photo I sent, and add walls".
- Study lamp: white base about 12 x 12 x 3 cm, one upright pole at the back, a flat head bar about 30 x 4 x 1.5 cm held out level, LED face pointing down (sizes estimated from my photo). The head's underside is the 36 cm above the desk; the light model's source did not move.
- Laptop: a thin base slab on the laptop footprint and a screen opened back about 105°. The footprint outline and the reading stay in front of the screen.
- Walls: a back wall, one side wall at the desk end and a floor, faint, at the room edges (room about 350 x 215 cm, walls 282 cm high, default). The side toward me is left open. Editor only. Walls do not reflect or block light in the model; the readings are the same with or without them.
- The window, curtain and chair are visual stand-ins; the curtain does not affect any reading.

## Hands and input
- Drag the study lamp: pinch and drag across the desk. All readings update live: the laptop, the gamepad, the bed copy and the bed itself.
- Toggle the lamp: short pinch on the lamp's base, as in the desk brief.
- Open the picker: short pinch on the lamp's shade or head. Opening it turns the lamp on if it was off, because the picker is there to compare light.
- Drag the lamp: pinch and drag from either the base or the shade. Dragging never toggles and never opens the picker.
- In the picker: pinch the left or right arrow, or a small circle, to select that lamp. The selected lamp's shape replaces the old one, it comes on at full brightness, and every reading updates live.
- Close the picker: pinch outside it, or tap the shade again.
- Drag the laptop footprint: as in the desk brief.
- Standard button: one pinch switches the target between 300 lx (SNI 6197:2011) and 500 lx (EN 12464-1:2021, row 34.2). The same target applies to the laptop and the bed.
- Walking: I move between the desk and the bed by walking (WASD, Q/E in the preview). There is no mode switch and no second view.
- Targets are big and highlight when aimed at.
- Voice: none.

## When things show
- All spots exist at the same time, each with its own reading.
- Near a spot (within about 1.2 m of it, default): it shows the detail, the light map on its surface, the contour at the target and the area below target in light amber, never darkened.
- Away from a spot: only a short reading stays, such as "Bed .. lx", readable from across the room: about 6 cm tall (default), standing just above the spot and turning to face me (default).
- From my chair: the laptop and gamepad readings and the bed copy are on the desk, all in view while I look at the screen. The real bed reading is behind me and out of view; the bed copy is how I see it from the chair.
- The gamepad shows only its reading, no light map and no pass or fail.
- Opening state: the study lamp is off, as in desk mode. The Taff is selected and the picker is closed. Target 300 lx.
- Picker: shows when I tap the shade, hides when I pinch outside it or tap the shade again.
- If something needs attention out of view: none. The bed copy covers the bed.

## Done criteria
Each one can be checked in Lens Studio's preview.

Desk mode (kept; C2, C4 and C5 unchanged):
1. Dragging my real study lamp toward my laptop footprint raises the average lux inside it, and dragging it away lowers it. With my lamp (fitted to my phone reading, 36 cm above the desk), the laptop stays below 300 lx even with the lamp directly over it: about 270 lx over the laptop, about 40 lx at the start, under 20 lx dragged away (model estimates).
2. With only the ceiling light on, the laptop number sits around 8 to 13 lx and the whole desk is below the target. The Lens opens in this state, with the study lamp off.
3. One pinch on the corner button switches the target between 300 and 500 lx, and the contour line on the desk moves with it.
4. Leaning my head between the study lamp and the footprint makes a coloured patch appear and the number drop.
5. A short pinch on the study lamp turns it on or off without moving it; a pinch-and-drag moves it without toggling.

Room mode (new):
6. When the Lens opens, three readings sit on the desk: the laptop, the gamepad and the bed copy ("Bed: … lx"). The real bed reading sits at the bed, and the bed copy shows the same number.
7. Dragging the study lamp toward the laptop raises the laptop number and changes the gamepad number, while the bed number (copy and real) stays the same, within 1 lx, and equals the ceiling-light-only value at the bed reading spot (about 23 lx). The test checks this, so it fails if the bed ever gets lamp light. Reason: the lamp faces down and the bed sits about 60° off its axis, outside the 120° beam (default). (The video moment.)
8. Walking up to the bed (within about 1.2 m) shows the light map and the below-target area on the bed reading spot; walking back to the desk hides it and leaves only the short bed reading. The same holds for the laptop at the desk.
9. One pinch on the corner button changes the target for the laptop and the bed together. At the bed the whole reading spot stays below either target, so the bed's light map stays fully light amber (model: about 23 lx at the reading spot).

Lamp picker (new):
10. Tapping the shade once opens the bubble and does not turn the lamp off. Tapping the base once toggles the lamp on or off and does not open the bubble.
11. Selecting each lamp shows its own shape (the flat head, the paper box, the dome) and hides the other two.
12. With the lamp at the same position, the laptop reading is different for each of the three lamps, and each one equals what the model gives for that lamp's lumens, beam and height. The test logs all three readings, so it checks the numbers are right, not only that they changed.

C5 and C10 test the same base tap: in both, the tap lands on the lamp's base, never the shade, and each scenario starts with the picker closed so neither one depends on the other's state.

C1 to C9 run with the Taff selected, so the picker can't change their values by accident, and they must give the same values as in the room-mode build.

LEAF moves the camera in code for criteria 4 and 8; it does not press WASD. I check the real walk myself in the preview.

## Phone checks (not measurements the Lens makes)
Lux meter app, phone flat and facing up. The Lens never shows these; they are here to compare against the model.
- Desk, ceiling light only: phone 34 lx; model about 9 to 11 lx.
- Study lamp, full brightness, 36 cm directly under the lamp head, room light off, curtain about 70% closed: phone 310 lx (157 lx dimmed). The lamp's value is fitted to this.
- Bed, my reading spot, curtain closed, ceiling light on, around noon: study lamp off 65 lx; study lamp on at full brightness still 65 lx, because the lamp faces the laptop, not the bed.
- Bed, a spot nearer the ceiling light, study lamp off: 119 lx.
- The model gives about 23 lx at my reading spot (about 28 lx directly under the light), so the phone reads about 2.8 times higher at the reading spot (65 vs 23) and about 4 times higher at the spot nearer the light (119 vs about 28; that spot's exact place is not known). At the desk it is about 3 to 4 times. The model ignores light bouncing off walls and ceiling, and a phone lux app is not calibrated. I keep the model as it is and do not tune it to the phone.

## Out of scope
- Recognizing my real lamps, desk or bed.
- Daylight from the window and the glow of my laptop screen (default: left out, because the model only handles small lamps at fixed spots).
- Shadows of my hands.
- A third standard (750 lx) or the 1,000 lx upper value.

## Next steps (not in this round)
- Light on upright or tilted surfaces. The model only handles flat, face-up surfaces, so two spots wait for it:
  - Reading lying down with the page held up in front of my face. This is how I read and scroll most often.
  - The glass book shelf in line with the laptop, higher up. Target 200 lx for the upright face where the spines are: my own choice, not confirmed from the standard (a figure commonly quoted for library bookshelves in EN 12464-1:2021; table and row not checked).
- A second lamp, to see whether the desk and the bed could both reach 300 lx.
- Daylight through the window and a day/night change that would change the readings, needs phone measurements first, out of scope now.

## Risks and open questions
- C3 at 36 cm has not been run in LEAF. My estimate says it passes only on a small patch under the lamp, about 2.5% of the desk above 300 lx. This is the first job in the build chat, before any room-mode work, so new work does not sit on top of a flaky test. The build must set the scene lamp values (125.7 lm, head 36 cm, pole and shade lowered to match) and run C3 and report how far the lamp can move before C3 stops passing. If the margin is small, C3's wording comes back to me before it is changed.
- The study lamp's 40 cd is fitted to one phone reading; its beam width (120°) is a default. A phone lux app is uncalibrated.
- The bed distance was counted in steps; the bed size and the reading spot's exact place are defaults.
- At about 60° off the lamp's axis, the bed is at the edge of the default 120° beam. With a wider real beam the model could give the bed a little lamp light; my phone check says it gets none.
- The head shadow is a sphere.
- The Sakura and Mushroom lumens are estimated from watts at about 70 lm/W, not specs. They are decorative bedside lamps with paper or dome shades, so the real ones are probably dimmer than this estimate. The Sakura's paper shade also absorbs some light, which the model does not account for. Their beams and heights are estimates too.
- The picker must not change C1 to C9: they run with the Taff selected and must give the same values as before.
- No bounce light, so all numbers are lower than in the real room.
- Deadline: build done and tested by 6 Dec evening (WIB); the video is re-recorded after.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
This part is for you, after CLAD finishes.

1. **Does it work?** Ask your agent which LEAF tests passed and which done criteria have no test.
2. **Walk around it.** Open the preview in Interactive Preview. Use WASD to move, Q and E to go down and up, and right-drag (or hold Shift) to look around. Clicking acts as a pinch. Stand where a user would and look at the task.
3. **Ask the three questions.**
   - Does it use what I'm looking at?
   - Does it put something in my space, where it belongs?
   - Does it free my hands or let me keep my eyes up?
   - Would it be just as good on a phone? If so, what would make it need the glasses?
4. **Check comfort.**
   - Everything I need is in view while I do the task. Nothing sits at the edges, behind me, or stuck to my face.
   - Every control is within reach of someone standing there.
   - Text reads easily from where I stand. No dark UI disappearing.
   - Things show when needed and get out of the way.
5. **Label what you know.** Write "logic proven" next to anything the tests and preview show working, and "feel unproven" next to anything only real glasses could tell you (comfort over time, real hand tracking, real recognition).
6. **Fix with design notes, not code.** Tell your agent what to change in design terms, for example: "Move the step card 15 cm lower and next to the pan. Make the Next button twice as big. Re-run the tests." If a fix takes under a minute, like nudging a panel, do it yourself in the scene.
7. **Submit.** Record a video under 3 minutes of your Lens in the preview, public on YouTube. Make your repo public with your Lens Studio project and this `devpost/` folder. Details are on the hackathon site: https://learn-specs.devpost.com/resources
