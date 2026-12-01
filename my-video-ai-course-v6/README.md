# Complete AI Engineer Course — Video 6: Python Loops
Simple Telugu + English · 16:9 · 1920×1080 · 30 FPS · ~20 min · light cinematic theme (no black)
Composition ID: **AICourseV6** · 14 scenes · live-coding stage, loop-trace visuals (number chips, iteration table, nested-loop outputs).
Runs next to your other videos — nothing is overwritten.

## EXACT voice ↔ subtitle sync
The voice is generated **one audio file per line** (`h03_07.mp3` = scene 3, line 7). The real length of each file is measured and written to
`timing.json`; subtitles, voice, code highlights, terminal outputs and reveals are all timed from those real lengths.
Change `--rate` and everything re-aligns by itself.

## 1. Copy into your Remotion project root (folder with package.json + src + public)
```
cd C:\AI-Videos
xcopy my-video-ai-course-v6\src src /E /I /Y
xcopy my-video-ai-course-v6\public public /E /I /Y
xcopy my-video-ai-course-v6\scripts scripts /E /I /Y
```
In `src\Root.tsx` add (keep existing lines):
```tsx
import { AICourseV6Root } from "./AICourseV6";
...
<AICourseV6Root />
```

## 2. Male Telugu voice-over (one time, a few minutes: ~215 short files)
```
pip install edge-tts mutagen
python scripts\make_voice_course6.py --only h01     # quick test: writes public\audio\course6\_test_h01.mp3 — play it
python scripts\make_voice_course6.py                # all scenes + timing.json
```
Male voice `te-IN-MohanNeural`, `+10%` speed. Too slow → `--rate +20%`; too fast → `--rate +0%`. After changing the rate, run the full command again.
Own recordings? Name them `h01_00.mp3 …` (one per line, order in `src\AICourseV6\script.te.json`) and run with `--measure-only`.

## 3. Preview + render (from the project root)
```
npm run dev
npx remotion render AICourseV6 out\ai-course-video6.mp4
```
- No subtitles: `--props="{\"subtitles\":false}"`
- Background music is OFF by default. Soft music: `--props="{\"music\":true}"`
- Before step 2 the video previews silently with estimated timing (20:00).
