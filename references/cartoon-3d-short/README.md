# Reference: "Cartoon 3D" short (Contelis)

Source: https://contelis.com/styles/cartoon-3d-short/ (demo clip, 1080p rendition). Created by Contelis.
Saved here as a style reference only — not our own footage. Don't publish it or reuse its characters, posters or phone screens.

- `preview.mp4` — original demo clip, 1080×1920, 30 fps, 6.4 s, no audio track
- `contact-sheet.jpg` — 12 key moments at a glance
- `shots/NN_<time>s.jpg` — the same moments as 720×1280 stills

![contact sheet](contact-sheet.jpg)

Observations below come from the demo clip. Items marked *(page)* are stated on the style page and are not visible in the clip.

## The concept

A short true story told deadpan. Flat, ink-outlined paper-doll people stand inside a painted 3D room, and **one camera
travels through that room** from person to person. The narration makes a dry claim, the camera lands on the person who proves it.

## Visual rules

| Element | Rule |
|---|---|
| Format | Vertical 9:16; person's face at roughly 35–55% down the frame |
| Characters | Oversized white egg head, bean body, thin black stick limbs, small white shoes; very thick near-black outline |
| Face | Dot or closed-arc eyes, two short brows, tiny mouth. Emotion comes from brows and eyelids only (smug = half-lids, angry = slanted brows) |
| Identity | One hair shape + one garment each: moustache and teal apron, white bun and purple knit, ginger cap and red jacket |
| World | Real 3D geometry and perspective, painted brush texture on walls, visible wood grain, thinner outlines than the people |
| Light | Low warm sun from the window, long hard blue-violet shadows across the floor; day-to-night change *(page)* |
| Depth | Three layers: blurred prop close to camera, sharp person, slightly soft background |
| Caption | 1–2 words at a time, bold rounded white sans, black outline and shadow, sentence case, centred at ~70% height, never moves |
| Story prop | Each person holds or sits beside the one object the sentence is about, turned to face camera |

## Palette

Teal against orange, with cream as the resting colour (approximate, sampled from the stills):

| Role | Hex |
|---|---|
| Wall teal / its shadow | `#0d937b` / `#115a72` |
| Floor and wood orange, light / mid / dark | `#e48a32` / `#d06917` / `#99470f` |
| Cream (tiles, facade) | `#f0d7ad` |
| Skin and caption white | `#f2eced` |
| Ink outline | `#0e0713` |

Red, purple and yellow appear only as small accents: clothes, jars, posters.

## Edit rhythm

There are **no hard cuts** inside the clip. The camera pushes in while a person is being described, then sweeps sideways to the
next one, starting slightly before their name is spoken. Foreground objects pass the lens during a sweep and hide the change of place.

| t (s) | Caption (in 1–2 word chunks) | Camera | On screen |
|---|---|---|---|
| 0.0–0.9 | so does everyone in this city. | slow push-in from wide | barber, full body, cups in foreground |
| 1.0–2.1 | His barber has an app. | push to medium shot | barber laughing, holding phone screen |
| 2.2–2.4 | Even… | fast sweep | grandma's screen enters first |
| 2.4–4.5 | …his grandma has one, hers is doing better. | near-hold, slow drift | grandma: smug → neutral → smug |
| 4.5–5.0 | He's… | long fast sweep | passes light panel and two bystanders |
| 5.0–6.4 | …lost it, says Greg. | settles, slow push | Greg: shocked → angry |

The pattern is **claim → proof → funnier proof → reaction**, with the joke in the expression change, not in the caption.

## Compared with `beijing-one-eave`

| | One Eave | Cartoon 3D |
|---|---|---|
| Carries the video | One repeated silhouette | Characters and a story |
| Transitions | Fast cuts | Continuous camera move |
| Text | Small serif label per dish | Narration, 1–2 words at a time |
| Best for | Menu montage, mood | Story, joke, promo with a point |

## Reusing it for dinner videos

Set the room as a warung or a dining room, give each family member one dish as their story prop, and let the camera travel along the table.
Keep the painted world for the room, but make the food the most saturated thing in frame.

Example beat plan (Malay narration, ~7 s):

| Beat | Narration | Picture |
|---|---|---|
| Claim | "Semua orang kata rendang dia paling sedap." | Wide of the table, push in on Ayah with rendang |
| Proof | "Ayah kata resipi dia." | Medium, proud closed eyes |
| Funnier proof | "Nenek diam je." | Sweep past a steaming pot to Nenek, half-lidded |
| Reaction | "Sebab itu resipi Nenek." | Sweep back to Ayah, eyes wide |

Prompt skeleton for image generation:

> Vertical 9:16 cartoon still. **[character: one hair shape, one garment]** with an oversized white egg-shaped head, bean body and thin
> black stick limbs, very thick black ink outline, dot eyes, **[expression through brows and eyelids]**, beside **[dish]** on a wooden
> table. Painted 3D **[warung / dining room]** with teal brush-textured walls and an orange-and-cream checkered floor, low warm window
> light, long blue-violet shadows, blurred foreground prop, soft background, plain lower third for a caption.

## How it is made

The page lists HyperFrames and three.js, needing Node.js 22+, Python 3.9+, Chromium, ffmpeg and a GPU *(page)*. The official project
template needs a Contelis plan and is not included here.
