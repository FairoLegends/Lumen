# Lumen

**Where does the light really land in my room?**

Lumen is a Lens for Spectacles that draws the light in a room in lux and compares it with a
published lighting standard. You move a lamp around, the numbers change, and the Lens tells you
whether the places you actually sit and work would reach the target.

I code, game and read in this room, and my eyes get tired. A lux meter app gives one number for
wherever the phone happens to lie. What I wanted to know is different: **which lamp suits my desk,
where do I put it, and what does it do to the rest of the room**, before I buy one.

Built for [Learn AR with SPECS](https://learn-specs.devpost.com/), Round 2.

**Demo video:** https://youtu.be/l_5CesPzCBs (2:30, room mode and the lamp picker, narrated in my own voice, with a cleaner voice track and a night-room backdrop).
Earlier cuts stay up for the record: the 25 November version at https://youtu.be/l6JuAQY9_hU (desk-only numbers, out of date) and a 7 December cut with the same words and a noisier voice track at https://youtu.be/s_ZxpxASC5k.

## What changed after the live review

The judges said the first version was too narrow: one desk, one purchase. Two things were added.

- **Room mode.** Three spots in one room instead of one desk: the **laptop**, the **gamepad** and the
  **bed**, each with its own number. Walking close to a spot switches it from a short label to its heatmap and reading.
- **A lamp picker.** Tap the lamp shade and a glass bubble opens with three lamps as small 3D models
  (Taff T302, Sakura Craf21, Mushroom lamp). Switching lamps changes the lamp on the desk and every number.

## The spatial moments

**Moving the lamp.** With only the ceiling light on, the laptop gets about **8.3 lux**, the gamepad
**10.2 lux**, and the whole desk is amber, meaning below target. I turn on the lamp and drag it over the
laptop: the laptop number climbs to about **269 lux** (still under 300, because my real lamp is not bright),
the gamepad number changes as the lamp leaves it, and the bed does not move at all.

**The bed stays dark.** With the Taff selected, the bed reads **23.1 lux** wherever the lamp is moved, because
that lamp points straight down. A "Bed:" copy of that number sits on the desk so it is visible from the chair.
The wider-beam lamps in the picker do spill a little onto the bed (about 26 lx with the mushroom lamp), which is
still far too dark to read by.

**Choosing a lamp.** At the same spot beside the laptop, the three lamps give different laptop readings
(see the table below), so the picker shows which lamp actually helps this desk, not which one looks nicest.

## The two targets

| Standard | Target | Where it applies |
|---|---|---|
| SNI 6197:2011 | **300 lx** | Work room in a home (Indonesia) |
| EN 12464-1:2021, Table 34, row 34.2 | **500 lx** | Writing, typing, reading, data processing (up to 1000 lx modified) |

Both are the *average* illuminance over the task area, which is why Lumen averages the light inside
the whole laptop footprint rather than reading a single point. One flat button switches between them;
the desk and the bed share the same target.

## The three lamps

| Lamp | Shape | Lumens | Cone | Source height | Where the number comes from |
|---|---|---|---|---|---|
| **Taff LED T302** (mine) | flat LED head facing down | **125.7 lm** | 120 degrees | 36 cm | **fitted** to a phone reading: 310 lx under the lamp at full brightness |
| Sakura Craf21 | paper box lamp | 200 lm | all directions | about 10 cm | **estimated**, not a manufacturer spec |
| Mushroom lamp | dome on a stem | 300 lm | about 180 degrees down | about 25 cm | **estimated**, not a manufacturer spec |

The Sakura and Mushroom boxes give a wattage (10 W and 8 W) and no lumens. 200 and 300 lm are my
estimates for decorative lamps whose shades absorb and spread light; they are well below what the
wattage alone would suggest. Treat the picker's comparison between these two lamps as indicative.

At one fixed spot, 25 cm to the right of the laptop centre, the laptop reading is
**Taff 178.3 lx, Sakura 148.3 lx, Mushroom 300.3 lx** (scenario C12).

## The honest limits

- **The light is calculated, not measured.** There is no light sensor. Lumen computes illuminance from a
  lamp's lumens, its cone angle and its distance, using the inverse-square law with a cosine term. The
  phone figures below are checks I made by hand; the Lens does not read them.
- **No bounced light, and no daylight.** Walls, ceiling and floor reflect light that Lumen ignores, and
  the window is for show (a label next to it says "Daylight not counted"). Phone checks in my room, with
  the lamps off: about **34 lx** at the desk against the model's **9 lx** (taken before I moved the desk
  into the corner), and **65 lx** at the bed against the model's **23.1 lx**. The model was deliberately *not*
  tuned to match the phone. The real room is brighter than the model; my desk is still far under 300 lx.
- **The desk lamp number is fitted, not specified.** The Taff box says 8 W and no lumens. 125.7 lm at 120
  degrees is what reproduces 310 lx on my phone under the lamp at 36 cm. It is not a datasheet value.
- **Preview stand-ins.** In the Lens Studio preview the room, desk, lamps, bed, chair and window are
  generated in code or from simple shapes, placed from my own room. On glasses these are your real
  furniture, and `LumenEditorOnly.ts` hides every stand-in on a real device (`deviceInfoSystem.isEditor()`).
- **The room is mine, approximately.** The desk sits in the corner as it does in my room; the ceiling light
  is a standard 1000 lm estimate over the middle of the room.
- **Head shadow is a sphere**, about 20 cm across at the camera position, not a head outline.
- **Hands are out of scope.** Hand shadows are not modelled.
- **Not run on Spectacles hardware.** No device was available.

## My room, measured

Every size was calibrated against my laptop's real width (ASUS TUF A15, 359.8 x 256 mm), because I own
no tape measure and my hand-span estimates were 43 % out before calibration.

| | Value |
|---|---|
| Desk | 101 x 86 cm, in the corner (side wall and back wall each within 1 cm of the desk edge) |
| Laptop footprint | 36 x 25.6 cm; the preview laptop screen is 1:1 with the base (34.5 x 24 cm) |
| Gamepad spot | 15 x 10 cm |
| Bed | 90 x 200 cm, mattress top 35 cm above the floor; reading spot 30 x 25 cm, 85 cm from under the ceiling light |
| Ceiling light | LED module in a 21-inch ceiling fan, 1000 lm (an estimate), over the middle of the room, 244.6 cm from the desk |
| Standard button | 8 x 8 cm, flat, front-right corner of the desk |

Lamp lumens, cone angle and height are script inputs, so you can put your own lamp in.

## Open it

Requires Lens Studio 5.23.2 or newer.

1. Clone this repository and open `Lumen.esproj` in Lens Studio.
2. Wait for TypeScript compilation to finish, then open the Preview panel and widen it.
3. The Lens opens with the lamp **off**: laptop about 8.3 lx, gamepad 10.2 lx, bed 23.1 lx, desk amber.
4. Click the lamp's base disc to turn it on. Click and drag the lamp to move it across the desk; it
   stays on the desk whichever lamp is selected.
5. Drag the lamp over the laptop footprint and watch the laptop reading climb.
6. Click the lamp **shade** to open the picker. Use the arrows or the small lamps to switch; each lamp
   switches on at full brightness. Click the shade again to close it.
7. Click the small flat button at the desk's front-right corner to switch the standard (300 / 500 lx).
8. In Interactive Preview, W/A/S/D walks, Q and E move down and up, and right-drag looks around.
   Walking within 120 cm of the bed switches it from a short "Bed" label to its heatmap and reading; the same happens at the laptop.

## What is in here

| Path | What it is |
|---|---|
| `Assets/Scripts/LumenController.ts` | Scene wiring, standards, drag/pinch handling, per-lamp desk limits, script inputs |
| `Assets/Scripts/LumenLightModel.ts` | The illuminance calculation (inverse-square with cosine) |
| `Assets/Scripts/LumenHeatmap.ts` | Desk and bed heatmap, target contour, below-target and head-shadow colours |
| `Assets/Scripts/LumenRoom.ts` | Room mode: the three readings, near/far detail, the "Bed:" copy |
| `Assets/Scripts/LumenLampPicker.ts` | The lamp picker: three lamps, the glass bubble (UI Kit BackPlate), mini 3D models |
| `Assets/Scripts/LumenCurtain.ts` | The window curtain (display only, no link to the light model) |
| `Assets/Scripts/LumenEditorOnly.ts` | Hides every preview stand-in on a real device |
| `Assets/Tests/C1..C12*.ts` | One LEAF scenario per done criterion (13 scenarios) |
| `devpost/design-brief.md` | The approved design brief for the picker (revision 3) |
| `devpost/design-brief-v2-room.md` | The approved room-mode brief |
| `devpost/design-brief-v1-desk.md` | The original desk-only brief, kept as submitted |
| `devpost/LEAF_RESULTS.md` | The scenarios and the numbers they produced |
| `devpost/DISCLOSURES.md` | How it was built, what is a stand-in, what is not proven |

## Tests

Thirteen LEAF scenarios, all passing in one run. Numbers and the full report are in
[`devpost/LEAF_RESULTS.md`](devpost/LEAF_RESULTS.md).

## The additive display

Spectacles' display is additive, so black renders as transparent and darkening cannot be used to show
"less light". Lumen therefore marks the below-target area in **light amber** and the head shadow in
**light violet**, `LumenHeatmap` never lets the below-target colour fall under 0.55 brightness, and the
preview chair is dark grey (0.35) rather than black so that it still shows.

## Not built, on purpose

Daylight and a day/night switch, a rotatable lamp, a book standing upright at the back of the desk,
recognising real lamps, hand shadows, screen reflection, and the 750 lx technical-drawing target. The
bookshelf was considered as a fourth spot and left for later.

## Licence and credits

Planned with the [Learn AR with SPECS skill pack](https://github.com/challengepost/learn-specs).
Built with CLAD, Lens Studio and the Lens Studio MCP.

Standards referenced by number only; SNI and EN documents are not redistributed here.
