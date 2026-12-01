# Complete AI Engineer Course — Video 3: Python Basics (Variables, Data Types & Operators)
Simple Telugu + English · 16:9 · 1920×1080 · 30 FPS · ~14.75 min · light cinematic theme (no black)
Composition ID: **AICourseV3** · 10 scenes · live-coding stage (code typed on screen, line highlighted with the narration, output in terminal).
Runs next to your other videos — nothing is overwritten.

## 1. Copy into your Remotion project root (folder with package.json + src + public)
```
cd C:\AI-Videos
xcopy my-video-ai-course-v3\src src /E /I /Y
xcopy my-video-ai-course-v3\public public /E /I /Y
xcopy my-video-ai-course-v3\scripts scripts /E /I /Y
```
In `src\Root.tsx` add (keep existing lines):
```tsx
import { AICourseV3Root } from "./AICourseV3";
...
<AICourseV3Root />
```

## 2. Male Telugu voice-over
```
pip install edge-tts mutagen
python scripts\make_voice_course3.py --only e01     # quick speed test of scene 1
python scripts\make_voice_course3.py                # all 10 scenes
```
Male voice `te-IN-MohanNeural`, `+10%` speed. Too slow → `--rate +20%`; too fast → `--rate +0%`.

## 3. Preview + render (from the project root)
```
npm run dev
npx remotion render AICourseV3 out\ai-course-video3.mp4
```
- No subtitles:  `--props="{\"subtitles\":false}"`
- Background music is OFF by default (it distracted in Video 2). To turn on soft music: `--props="{\"music\":true}"` (or toggle `music` in the Studio props panel).

## Notes
- All code, outputs (e.g. 3.3333333333333335, <class 'int'>) match your script exactly.
- Voice, subtitles and on-screen highlights are timed in proportion to each voice line (close, not frame-perfect).
- Text for recording your own voice: `src\AICourseV3\script.te.json` (name files e01.mp3 … e10.mp3, then `--measure-only`).
