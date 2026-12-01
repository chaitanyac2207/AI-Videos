# Complete AI Engineer Course — Video 1 (Telugu + English) | 16:9 · 1920×1080 · 30 FPS
Composition ID: **AICourseV1** · 9 scenes · ~13 min · light cinematic theme (no black) · Telugu+English subtitles.
Runs next to your other video (AIRoadmap) — nothing of it is overwritten.

## 1. Copy into your Remotion project root (the folder that has package.json + src + public)
```
cd C:\AI-Videos
xcopy my-video-ai-course-v1\src src /E /I /Y
xcopy my-video-ai-course-v1\public public /E /I /Y
xcopy my-video-ai-course-v1\scripts scripts /E /I /Y
```
Then in `src\Root.tsx` add (keep your existing lines):
```tsx
import { AICourseV1Root } from "./AICourseV1";
...
<AICourseV1Root />
```

## 2. Male Telugu voice-over
```
pip install edge-tts mutagen
python scripts\make_voice_course1.py --only c01     # quick speed test of scene 1
python scripts\make_voice_course1.py                # all scenes
```
Default = male voice `te-IN-MohanNeural`, `+10%` speed, natural pauses.
Too slow → `--rate +20%`   Too fast → `--rate +0%`   (re-run; the video length adjusts by itself)

## 3. Preview + render (from the project root)
```
npm run dev
npx remotion render AICourseV1 out\ai-course-video1.mp4
```
No subtitles: `--props="{\"subtitles\":false}"`

## Notes
- Part 1–9 video counts: your script only says "45 videos in total", so per-part counts are not shown. To show them, fill the
  `PART_VIDEOS` array at the top of `src\AICourseV1\scenes\C06_Roadmap.tsx` (e.g. `[3, 8, 6, ...]`).
- Tech tiles are neutral monogram icons (not trademarked logos). Real logos: put files in `public\logos` and map them in `theme.ts → LOGOS`.
- Text for recording your own voice: `src\AICourseV1\script.te.json` (name files c01.mp3 … c09.mp3, then `--measure-only`).
