---
status: approved
---

# Design brief: Lumen (room mode, revision 2)

<!-- Revision of the approved desk brief after the live review (3 Dec 2026). The approved desk brief is kept unchanged in devpost/design-brief-v1-desk.md. Values I didn't choose are marked (default). -->

## What changed since the desk brief
- The live review said one desk and one lamp purchase is too narrow. This round covers my whole room: the desk and the bed.
- The desk lamp is not a lamp I would buy. It is my own study lamp, with values fitted to a phone reading.
- Desk mode stays, with my real measurements, and criterion 1 now states the real result with my lamp.

## The one spatial moment
I'm at my desk playing a game, with an agent running in the background. Without looking away from the screen, I see three numbers on the desk: my laptop, my gamepad, and a small copy of my bed's reading next to the gamepad ("Bed: .."). I move my study lamp. When it comes near the laptop, the laptop number goes up and the gamepad number changes, while the bed number stays where it is. One lamp can't cover the room. My room only has the ceiling light and this one lamp, and that's why my eyes get tired at this desk.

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
- Toggle the study lamp: short pinch on the lamp, as in the desk brief.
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
- Opening state: the study lamp is off, as in desk mode. Target 300 lx.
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
- A second lamp or a brighter lamp to buy, to see whether the desk and the bed could reach 300 lx.
- Daylight through the window and a day/night change that would change the readings, needs phone measurements first, out of scope now.

## Risks and open questions
- C3 at 36 cm has not been run in LEAF. My estimate says it passes only on a small patch under the lamp, about 2.5% of the desk above 300 lx. This is the first job in the build chat, before any room-mode work, so new work does not sit on top of a flaky test. The build must set the scene lamp values (125.7 lm, head 36 cm, pole and shade lowered to match) and run C3 and report how far the lamp can move before C3 stops passing. If the margin is small, C3's wording comes back to me before it is changed.
- The study lamp's 40 cd is fitted to one phone reading; its beam width (120°) is a default. A phone lux app is uncalibrated.
- The bed distance was counted in steps; the bed size and the reading spot's exact place are defaults.
- At about 60° off the lamp's axis, the bed is at the edge of the default 120° beam. With a wider real beam the model could give the bed a little lamp light; my phone check says it gets none.
- The head shadow is a sphere.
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
