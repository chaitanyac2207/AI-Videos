# Complete AI Engineer Course — Video 2: Installing Software & Setting Up Your Computer
Telugu (simple) + English · 16:9 · 1920×1080 · 30 FPS · ~14.5 min · light cinematic theme (no black)
Composition ID: **AICourseV2** · **No background music** (sound effects, transitions, animations are all kept).
Runs next to your other videos — nothing is overwritten.

## 1. Copy into your Remotion project root (the folder with package.json + src + public)
```
cd C:\AI-Videos
xcopy my-video-ai-course-v2\src src /E /I /Y
xcopy my-video-ai-course-v2\public public /E /I /Y
xcopy my-video-ai-course-v2\scripts scripts /E /I /Y
```
In `src\Root.tsx` add (keep existing lines):
```tsx
import { AICourseV2Root } from "./AICourseV2";
...
<AICourseV2Root />
```

## 2. Male Telugu voice-over
```
pip install edge-tts mutagen
python scripts\make_voice_course2.py --only d01     # quick speed test of scene 1
python scripts\make_voice_course2.py                # all 9 scenes
```
Male voice `te-IN-MohanNeural`, `+10%` speed. Too slow → `--rate +20%`; too fast → `--rate +0%`.

## 3. Preview + render (from the project root)
```
npm run dev
npx remotion render AICourseV2 out\ai-course-video2.mp4
```
No subtitles: `--props="{\"subtitles\":false}"`

## Notes
- Version numbers in the terminal mocks are shown as examples (Python 3.13.x, git 2.x.x) — they are not real captured output.
- Text for recording your own voice: `src\AICourseV2\script.te.json` (name files d01.mp3 … d09.mp3, then run with `--measure-only`).
- Voice, subtitles and on-screen steps are timed in proportion to each voice line (close, not frame-perfect).
