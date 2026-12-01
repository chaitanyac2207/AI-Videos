# Complete AI Engineer Course — Video 5: Python Conditional Statements
Simple Telugu + English · 16:9 · 1920×1080 · 30 FPS · ~20 min · light cinematic theme (no black)
Composition ID: **AICourseV5** · 11 scenes · live-coding stage with colour-coded execution trace (green = true path, red = false/skipped).
Runs next to your other videos — nothing is overwritten.

## EXACT voice ↔ subtitle sync
The voice is generated **one audio file per line** (`g03_07.mp3` = scene 3, line 7). The real length of each file is measured and
written to `timing.json`, and the whole video is timed from those real lengths: subtitles, voice, code highlights, callouts and reveals
all fire on the exact line they belong to. Change `--rate` and everything re-aligns by itself.

## 1. Copy into your Remotion project root (folder with package.json + src + public)
```
cd C:\AI-Videos
xcopy my-video-ai-course-v5\src src /E /I /Y
xcopy my-video-ai-course-v5\public public /E /I /Y
xcopy my-video-ai-course-v5\scripts scripts /E /I /Y
```
In `src\Root.tsx` add (keep existing lines):
```tsx
import { AICourseV5Root } from "./AICourseV5";
...
<AICourseV5Root />
```

## 2. Male Telugu voice-over (one time, a few minutes: ~195 short files)
```
pip install edge-tts mutagen
python scripts\make_voice_course5.py --only g01     # quick test: writes public\audio\course5\_test_g01.mp3 — play it
python scripts\make_voice_course5.py                # all scenes + timing.json
```
Male voice `te-IN-MohanNeural`, `+10%` speed. Too slow → `--rate +20%`; too fast → `--rate +0%`. After changing the rate, run the full command again.
Own recordings? Name them `g01_00.mp3 … g11_xx.mp3` (one per line, order in `src\AICourseV5\script.te.json`) and run with `--measure-only`.

## 3. Preview + render (from the project root)
```
npm run dev
npx remotion render AICourseV5 out\ai-course-video5.mp4
```
- No subtitles: `--props="{\"subtitles\":false}"`
- Background music is OFF by default. Soft music: `--props="{\"music\":true}"`
- Before step 2 the video previews silently with estimated timing (20:00).

## Notes
- All code and outputs match your script (Grade A/B/C/F/D, Login successful, Incorrect password, Invalid marks …).
- Example runs in the project/grading scenes are shown as result cards (typed prompt + answer), exactly one per spoken “example” line.
