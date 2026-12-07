# Disclosures

## How this was built

Lumen was planned with the [Learn AR with SPECS skill pack](https://github.com/challengepost/learn-specs).
The `plan-lens` interview produced [`design-brief.md`](design-brief.md) (and the earlier
[`design-brief-v1-desk.md`](design-brief-v1-desk.md) and [`design-brief-v2-room.md`](design-brief-v2-room.md)),
each approved before the code for that step existed. The Lens itself was built by an AI coding agent (CLAD)
driving Lens Studio through the Lens Studio MCP, from those briefs. I answered the interview questions
myself; where an answer was written in Indonesian, an assistant translated it into English.

Every number in the README and in the demo video comes from the scene or from the LEAF scenarios, or is
marked as a phone check or an estimate. Where a claim is not backed by a test, it is marked as unproven below.

## How the demo video was made

- The screen recording is the Lens Studio **preview** running on my laptop. Nothing was filmed on glasses.
- The lamp was **dragged and switched with the mouse in the preview**, not with hand pinches. The preview camera was
  also moved with the mouse and the keyboard.
- The recording was driven by an AI assistant that controlled the mouse and ffmpeg. I chose the scenes and the
  words; I did not edit the video by hand.
- The bed scene is a **still image** of the bed. The walk to the bed is not shown moving, because I could not set the
  preview camera there reliably.
- The narration is in my own words: I wrote it in Indonesian, it was translated into English, and
  **I recorded it myself**. No generated voice is used in the submitted video. The recording was
  cleaned with ffmpeg and a spectral noise gate (the Python package `noisereduce`, with a noise profile taken from the
  quietest 1.5 s of my own recording), then high-pass at 80 Hz, de-esser, two small EQ moves, gentle compression and
  loudness to -14 LUFS. No words were added, removed or re-ordered, and the pitch is untouched. Earlier cuts used lighter
  noise removal and were audibly noisier; they were deleted and this one replaces them. Noise removal does not generate or
  change speech.
- The picture around the recording was added in editing by the AI assistant, at my request and to my feedback, using ffmpeg
  and Python (Pillow): a night-room backdrop drawn in code, a rounded glass card, subtitles set from my own script, and
  fades. The Lens Studio recording inside the card is unchanged apart from a crop and a contrast boost that hide the
  preview window's grey frame, and apart from one thing: the small in-scene readouts ("Laptop N lx", "Bed N lx") are
  covered by clean labels, because the lamp pole crossed the digits and two small labels overlapped. The numbers on the
  labels were read off the recording itself (OCR on each half second) and were not changed. In the bed still the raw
  label was removed with an image-inpainting step and a clean label added.
- The title and information cards were produced for this project. No music is used. The room backdrop was drawn
  in code by the AI assistant; it is a stylised picture, not a scan of my room, and it has no link to the light model.

## What is a stand-in

In the Lens Studio preview, the desk, drawer and shelf, the ceiling fan module, the lamps, the laptop, the
gamepad, the bed, the chair, the walls and the window are generated in code or built from simple shapes at real
size, from my own room. They exist so the Lens can be demonstrated without Spectacles hardware, which I do not
have. `Assets/Scripts/LumenEditorOnly.ts` hides all of them on a real device via `deviceInfoSystem.isEditor()`;
on glasses these are your real furniture and your real lamps, and the Lens draws only the heatmaps, the
footprints, the readings and the picker.

The room is placed to match my room: the desk and chair are in the corner. It is not a scan. The window, curtain
and the chair are for looks and have no link to the light model (`LumenCurtain.ts` only moves two panels).

## What the light numbers are

Calculated, not measured. There is no light sensor in the loop. Illuminance comes from a lamp's lumens, its cone
angle and its distance to each point, using the inverse-square law with a cosine term. Light bouncing off walls,
ceiling and floor is ignored, and **daylight is not counted** (the window says so).

### Where each lamp number comes from

- **Taff LED T302 (my lamp), 125.7 lm, 120 degrees, 36 cm.** The box says 8 W and no lumens. I measured with a
  lux meter app on my phone lying flat under the lamp: **310 lx at full brightness**, **157 lx dimmed**, with the
  curtains about 70 % closed and the room light off. The lamp head is a flat LED panel facing down, about 36 cm
  above the desk (a hand-span estimate checked against a photo). The intensity (40 cd) and the lumens were
  **fitted** so the model gives 310 lx at that spot (I = E x d^2 = 310 x 0.36^2). This is a fit to a phone reading,
  not a datasheet value.
- **Sakura Craf21, 200 lm, and Mushroom lamp, 300 lm. Both are estimates.** The listings give 10 W and 8 W and no
  lumens. 200 and 300 lm are my choices for decorative lamps whose shades absorb and spread light; they are lower
  than a watts-to-lumens guess (about 70 lm/W gave 700 and 560 lm, which made decorative lamps look brighter than a
  work lamp, which I judged wrong). Their source heights (about 10 cm and 25 cm) are estimated from the lamp sizes
  (14 x 20 cm and 28 cm). The picker marks them with an asterisk. Compare them with the Taff only as a rough guide.
- **Ceiling light, 1000 lm.** An LED module inside a 21-inch ceiling fan. The output is not printed on the unit and
  the box is lost, so 1000 lm is an estimate from comparable 12 W LED modules (780 to 1360 lm across Loox, Signify
  EcoHome and Philips data sheets).

### Checks against my phone (done by hand, not by the Lens)

| Spot | Conditions | Model | My phone |
|---|---|---|---|
| Under the Taff, full brightness | room light off, curtains about 70 % closed | 310 lx (fitted) | 310 lx |
| Desk, ceiling light only | before the desk was moved to the corner | about 9 lx | about 34 lx |
| Bed, reading position | lamp off, ceiling light on, curtains closed, daytime | 23.1 lx | 65 lx |
| Bed, same position | desk lamp on at full brightness | 23.1 lx | 65 lx (unchanged) |
| Bed, closer to the ceiling light | same conditions | not modelled at that spot | 119 lx |

The model reads lower than the phone by a factor of about 2 to 4 where only the ceiling light is on, because it
leaves out bounced light. It was **not** adjusted to match the phone, because that would make the number look
accurate without being so. A phone's ambient light sensor is also uncalibrated, so each phone figure is itself an
estimate. The phone showed that the desk lamp adds nothing at the bed (65 lx with the lamp off and on), which agrees
with the model's 0 lx added.

## Measurements

I own no tape measure. Sizes were calibrated against my laptop's known width (ASUS TUF A15, 359.8 x 256 mm)
appearing in a photograph of the desk. An earlier estimate based on hand spans was 43 % out and was discarded. The
ceiling light's height and its horizontal distance are estimates to the nearest 10 cm. When I moved the desk into
the corner to match my room, the desk became 244.6 cm from the ceiling light (it was 230 cm), and the readings
dropped slightly: laptop 9.03 -> 8.28 lx, gamepad 11.64 -> 10.21 lx; the bed did not change.

## Standards

- SNI 6197:2011, 300 lx for a work room in a home.
- EN 12464-1:2021, Table 34, row 34.2: writing, typing, reading and data processing, 500 lx required and up to
  1000 lx modified. That row is marked as DSE work; screen reflection is named in the standard but is not modelled.

Neither document is redistributed in this repository. They are standards, not laws; the video says each region
keeps to its own rule.

## Not proven

- The head-shadow interaction (criterion 4) passes as a LEAF scenario but could not be reliably reproduced by moving
  the preview camera by hand. It is not shown in the demo video.
- Whether the picker's lamp comparison is right for the Sakura and Mushroom lamps (their lumens are estimates).
- The bed reading is a model value (23.1 lx); my phone read 65 lx there.
- How reliably a tap is told apart from a drag with real hand tracking.
- Nothing has run on Spectacles hardware. Comfort over time, real hand tracking and real surface detection are
  untested by definition.

## What changed after the live review (3 Dec 2026)

The judges called the first version too narrow (one desk). I then added room mode (laptop, gamepad and bed) and the
lamp picker. A short list of the changes is in the README. The version I submitted on 25 Nov is tagged
`submitted-2026-11-25` in this repository. The old numbers from that version (a 600 lm lamp at 50 cm, 657 and
706 lx over the laptop) no longer apply: the lamp was refitted to my real lamp (125.7 lm at 36 cm) and the desk
moved.

## Third-party assets

No imported images, models, fonts or audio were authored for the scene: the room, lamps, heatmaps and text are
generated in code or built from simple shapes, and the picker's mini lamps are copies of those shapes made at
runtime. Product photos from shop listings were not used. The repository still holds three flat lamp icons
(`Assets/LumenIcon*.png`, drawn by me with a script) from an earlier picker design; nothing in the Lens uses them now.

What does come from elsewhere:

- `Assets/Render/Echopark.hdr`, the environment map that ships with a new Lens Studio project.
- Snap's own packages: Spectacles Interaction Kit, Spectacles UI Kit (the glass panel is its `BackPlate`), LEAF,
  Bitmoji 3D and the AI preview agent helper. Each keeps its own licence.
