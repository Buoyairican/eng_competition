# The Perfect Candidate · stage screen

The screen behind the actors for *The Perfect Candidate* (ENSA Kénitra, English class, CI2 GRST, project 6). This is
the **competition version**: it looks like a streaming service. A « Who’s watching? » screen, a title page with
tonight’s cast, an animated prologue (Ayoub and Aya get ready the same morning), then the stage: the photos, names and
roles of the candidate, the Narrator and the five jurors stay on screen while you act, with a real timer. When the
Narrator says **“Freeze!”**, the screen turns to ice with a sound, a professional answers in a video or voice note with
subtitles, the lesson goes on the board, and the room thaws. At the end, the psychologist’s verdict comes as a
« wrapped » story in loud flat colours: one card per juror with the numbers counting up, the two candidates as a top
list, and a summary card. The duo at the end closes on one last freeze, then the cast & crew.

![The key screens](preview.jpg)

The seven professionals, one per freeze (details in `app/content/experts.ts`):

| Scene | Professional | Clip |
|---|---|---|
| 1 · Being late | Abir Sakhi, Cybersecurity Analyst at Teleperformance | video, English |
| 2 · Interruptions | Malak Hajjaj, Consultant at Deloitte | video, English |
| 3 · Weak answers | Ilyas Ezzahrioui, Data Engineer at VIC DeepTech | phone video (in a phone frame, with the STAR method drawn beside him), English |
| 4 · Managing anger | Youssef Ennaciri, Head of Information Systems at Hôpital Universitaire International Cheikh Zaid | voice note, French |
| 5 · First impressions | Taha Jaid, SOC Manager at AMANDIGITAL | video, French |
| 6 · Asking questions | Salma El Mrharraz, Data Engineer at Ciril Group | voice note, English |
| 7 · Quick decisions | Youssef Med, Aeronautical Engineer (workplace kept private) | voice note, French |

To change or replace a clip, see [Adding a real clip](#adding-a-real-clip). Every subtitle, with what is said
and its time, is listed in [SUBTITLES.md](SUBTITLES.md) for checking while watching.

## Online (Vercel)

To put it online, import this repository in Vercel: `vercel.json` already has the settings, and every push to
`main` then updates the website by itself. The class version stays on its own repository and link
(https://presentationsubject6.vercel.app).

Open the site, click once on the page, then press → to start. For the play itself, present from the offline folder
below (no internet needed, and full screen always works).

## Run the show

1. Open **`presentation/index.html`** in **Google Chrome** (double click; no internet, no install, no server).
2. Press **F** for full screen. Put the window on the projector.
3. Before the audience comes in, press once: the « Audience » profile is picked, you hear a soft whoosh (sound check)
   and the title page appears.
4. Give the Narrator the clicker and **[PRESS-SHEET.pdf](PRESS-SHEET.pdf)** for the clipboard.

Keep the folder together: `index.html` needs the `media/` folder next to it. Copy the whole `presentation/` folder to
the USB key and the second device.

### The 28 clicks

The clicker is a Bluetooth mouse: **left click = forward, right click = back**. The pointer hides by itself. The
Narrator clicks on her own words; during the verdict, whoever holds the mouse clicks on Youssef’s words.

| # | On the words… | The screen |
|---|---|---|
| 1 | before the audience comes in | « Who’s watching? » → the title page with tonight’s cast (stays during the prologue) |
| 2 | Salma: “Perfect. Then let’s be fast. Two candidates, one hour.” | the title’s Play button → **the animated prologue** (52 s, plays by itself). At the end, « Candidate 1 » lands with a **door slam**: Ayoub barges in. The photos fly to their places; the timer starts |
| 3, 5 … 15 | Imane: **“Freeze!”** (scenes 1–7) | flash, cold blue, freeze sound, everything stops (the timer shows PAUSE) |
| 4, 6 … 16 | Imane’s last words before the video (“Let’s hear how a professional sees it.”) | **the question** of the scene (7 s, then it moves on by itself) → who is speaking → clip with subtitles → the lesson → it flies onto the board → **unfreeze sound, the room thaws by itself** |
| 17 | Imane: “Ladies and gentlemen… meet our second candidate, Aya.” | « Candidate 2 »: morning light, Aya’s photo replaces Ayoub’s, the timer starts again from 0, her lessons are checked |
| 18 | Youssef: “Now, I will speak.” | **The panel, wrapped**: the colours change |
| 19–22 | Youssef: “Aya, you cut Ayoub off eleven times.” · “Salah, you looked at your phone…” · “Siham, you judged Ayoub…” · “Salma, you led the jury.” | one card per juror, each in its own colour: photo, the number counting up, what they did, a tip |
| 23 | Youssef: “The candidate Aya did well. Hire her.” | Youssef’s top candidates: 1 Aya, hire her · 2 Ayoub, he deserved a fair chance |
| 24 | Youssef: “Next time, read the CVs first.” | the summary card: the five rules for a fair jury, the panel in numbers, then his last line. Stays up until the duo starts |
| 25 | Imane (the duo begins): “Well… two candidates, one panel, two very different stories.” | “Who is really being interviewed?”, the lessons in two rows; the jury’s light up |
| 26 | Imane: “Instead, we’ve brought you something more useful.” | **Keep practising**: 3 accounts to follow and 3 websites, each with a QR code |
| 27 | Imane: **“FREEZE!”** (right after Youssef’s “We’ll call you.”) | the last freeze: flash, freeze sound, ice, « We’ll call you. » |
| 28 | Imane: “Some things never change. Thank you, everyone!” | unfreeze sound and the cast & crew, for the bow |

The unfreeze sound is the actors’ cue: lower the hand when it starts, act again when it fades. The scene name in the
corner moves to the next scene by itself after the last lines of each scene.

### Keys

| Key | What it does |
|---|---|
| **left click** · → Space Enter PageDown | next |
| → (keyboard right arrow) | during the prologue video, ends it (Part 1 comes at once). During a professional, **one step on** (for whoever runs the laptop): on the card, the video starts now; during the video, it stops and the lesson comes; during the lesson, it goes onto the board and the unfreeze starts; during the unfreeze, the room is back at once. Then → is the normal next |
| **right click** · ← Backspace PageUp | **undo** the last click. Back during a clip stops it; back after a too-early “Freeze!” brings the room back |
| S | skip the clip or the prologue video now (emergency) |
| B or . (clicker blank button) | black screen; any press brings the picture back |
| F | full screen |
| number, then Enter | jump to that screen (1 = pre-show) |
| H | help: where the show is, the next cue, the keys (for rehearsals, not during the show) |

Safety built in: presses are ignored while a clip plays (the keyboard's → moves it on one step); a double press within ¾ s counts once; a held key does not
repeat; F5 (sent by some clickers) does not reload; after a reload the show reopens where it was; a clip that cannot
play is skipped after a few seconds and the show goes on.

## Adding a real clip

You need [ffmpeg](https://ffmpeg.org/download.html) and Python 3 for step 1, and Node 22 with pnpm for step 4. Or send
the files and the person's details and it can be done for you.

1. **Convert and level it** (any phone video or voice note: .mp4, .mov, .ogg, .opus, .m4a…):

   ```bash
   python3 tools/media/prepare.py ~/Downloads/video-from-whatsapp.mp4 scene-1-hr-manager
   ```

   This writes the clip to `app/public/media/` (WebM + MP4 at 720p, about 5-10 MB a minute instead of 100+, phone rotation kept, same loudness as every
   other clip) with its poster picture and the voice waveform. Options: `--audio` keeps only the sound (a call
   recorded with the camera off becomes a voice note), `--crop W:H:X:Y` keeps part of the picture (the video tiles of
   a screen-recorded call), `--end 89.9` cuts the dead air after the last word.
2. **Subtitles**: write `app/subtitles/scene-1-hr-manager.vtt` (or let `tools/subtitles/align.py` time them for you
   from a line-by-line transcript: see the top of that file). If they speak English, write what they say; if they
   speak French, write the English translation. Two lines at most per subtitle:

   ```text
   WEBVTT

   00:00:00.500 --> 00:00:04.000
   When a candidate walks in late, the jury notices.

   00:00:04.100 --> 00:00:07.800
   Call before the interview if you will be late.
   ```

3. **The person**: in `app/content/experts.ts`, edit the entry of that scene: `file`, `kind` (video or audio),
   `orientation` (portrait for a phone held upright), `language`, and the person (name, job title, company, profile,
   photo file, LinkedIn). **Show only what they agreed to**: `name: null` shows the job title only, `company: null`
   hides the workplace, `photo: null` shows an icon, `linkedin: null` hides the LinkedIn line and the QR code.
4. **Rebuild** the folder you present from:

   ```bash
   pnpm install
   pnpm release
   ```

To rehearse with live changes instead: `pnpm dev` and open http://127.0.0.1:5190.

## Tuning for the room

- **Scene timing**: `tailSeconds` in `app/content/scenes.ts` is how long after the thaw the corner moves to the next
  scene. Film a rehearsal and set each one to the time the actors need for the lines left in that scene.
- **Text too low** (the jury table hides the bottom of the screen): the jurors’ photos sit along the bottom on purpose
  (each one above the person). If the table hides them, raise them with `--cast-lift` in `app/src/styles.css`
  (for example `40px`). The final question’s lesson rows can be raised with `--lift`.
- **Timer**: it counts the real time of each interview from the candidate’s entrance, pauses during a freeze and
  its clip, and starts again from 0:00 for Aya.
- **Sound volume**: set the laptop volume during the sound check; clips are levelled to the same loudness as each
  other.
- **Questions**: the question shown after each freeze is `question` in `app/content/scenes.ts`; how long it stays
  before the professional starts is `QUESTION_HOLD` in `app/slides/question.ts` (7 s).
- **Resources**: the accounts and websites of the “Keep practising” screen are in `app/content/resources.ts`; each
  `url` becomes a QR code.
- **Lessons**: the words on the board are the script's “Lesson on screen” sentences; the short labels are `label` in
  `app/content/scenes.ts`.

## How it is made

Built on the motion-deck engine of [samouraifox/school-innovation-project](https://github.com/samouraifox/school-innovation-project)
(`packages/kit`: the 1920 × 1080 stage, one press per screen, transitions, reload resume, black screen, keyboard). Added
to the engine for this show: slide enter hooks (to start media and sounds), a press hold while a clip plays, a
double-press guard and a stage hook for layers that live across slides. Everything else is in `app/`:

| Where | What |
|---|---|
| `app/content/` | the script’s scenes, questions and lessons, the seven professionals, the cast and its photos (`cast.ts`), the verdict cards (`verdict.ts`), the resources, the voice waveforms |
| `app/slides/` | the 37 screens: « Who’s watching? », title page, prologue video, Part 1, (freeze, question, professional) ×7, Part 2, the 7 verdict cards, final question, resources, the last freeze, credits |
| `app/src/world/` | the room (night, ice, morning light, dust, frost) and the HUD (scene, timer, lesson board, the cast’s photos in `cast.ts`) |
| `app/src/media/` | the clip player and the subtitles |
| `app/src/sound.ts` | the freeze, unfreeze, door slam and verdict « pop » sounds, made in code |
| `tools/media/` | prepares a real clip |
| `tools/examples/` | how the rehearsal stand-in clips were made before the real ones arrived (Piper voices, drawn placeholders) |
| `tools/press-sheet/` | makes PRESS-SHEET.pdf from the script |
| `presentation/` | the built show to present from |

Checks: `pnpm check` (types and the engine's unit tests).

Design decisions and why: [DECISIONS.md](DECISIONS.md). The look borrows the *style* of streaming apps and of a
year-in-review story (dark rows of tiles, bold colour cards); it uses no logo, name or sound of any real service.
