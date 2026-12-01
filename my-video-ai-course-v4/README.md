# Complete AI Engineer Course — Video 4: Python Input, Type Conversion & Strings
Simple Telugu + English · 16:9 · 1920×1080 · 30 FPS · ~15 min · light cinematic theme (no black)
Composition ID: **AICourseV4** · 12 scenes · live-coding stage with an interactive terminal (prompts + typed answers).
Runs next to your other videos — nothing is overwritten.

## EXACT voice ↔ subtitle sync (new method)
The voice is generated **one audio file per line** (`f03_07.mp3` = scene 3, line 7). The real length of every file is measured and
written to `timing.json`. The whole video is then timed from those real lengths:
- each subtitle appears exactly while its line is spoken,
- each voice file is placed at exactly that frame,
- code highlights, callouts and reveals fire on the exact line they belong to,
- the video length = real speech length.
So the pace of the voice can never drift away from the subtitles again (change `--rate` and everything re-aligns by itself).

## 1. Copy into your Remotion project root (folder with package.json + src + public)
```
cd C:\AI-Videos
xcopy my-video-ai-course-v4\src src /E /I /Y
xcopy my-video-ai-course-v4\public public /E /I /Y
xcopy my-video-ai-course-v4\scripts scripts /E /I /Y
```
In `src\Root.tsx` add (keep existing lines):
```tsx
import { AICourseV4Root } from "./AICourseV4";
...
<AICourseV4Root />
```

## 2. Male Telugu voice-over (one time, takes a few minutes: ~180 short files)
```
pip install edge-tts mutagen
python scripts\make_voice_course4.py --only f01     # quick test: writes public\audio\course4\_test_f01.mp3 — play it
python scripts\make_voice_course4.py                # all scenes + timing.json
```
Male voice `te-IN-MohanNeural`, `+10%` speed. Too slow → `--rate +20%`; too fast → `--rate +0%`. After changing the rate, just run the full command again.
Own recordings? Name them `f01_00.mp3 … f12_xx.mp3` (one per line, order in `src\AICourseV4\script.te.json`) and run with `--measure-only`.

## 3. Preview + render (from the project root)
```
npm run dev
npx remotion render AICourseV4 out\ai-course-video4.mp4
```
- No subtitles: `--props="{\"subtitles\":false}"`
- Background music is OFF by default. Soft music: `--props="{\"music\":true}"`
- Before step 2 the video previews silently with estimated timing (15:00).

## Notes
- All code and outputs match your script (e.g. `1020`, `31.0`, `PYT`, `THO`, `16`).
- In the string-methods output the spaces around the text are real (just invisible); the cards use “·” to show spaces.
- Long lines are split into two subtitle chunks that share that line's real duration.
