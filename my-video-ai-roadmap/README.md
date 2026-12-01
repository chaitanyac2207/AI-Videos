# AI Engineer Roadmap — Telugu + English (Tenglish) | 16:9 · 1920×1080 · 30 FPS

Light futuristic theme (sky-white / cyan / electric blue — **no black**). 14 scenes, ~14 min.
All visuals are drawn in code (no stock images needed). BGM + SFX are original, generated from scratch.

## 1. Copy into C:\my-video  (merge folders, don't delete anything)
```
src\AIRoadmap\      -> C:\my-video\src\AIRoadmap\
public\audio\       -> C:\my-video\public\audio\
public\logos\       -> C:\my-video\public\logos\
scripts\            -> C:\my-video\scripts\
```
Then open `src\Root.tsx` and add (see `src\Root.example.tsx`):
```tsx
import { AIRoadmapRoot } from "./AIRoadmap";
...
<AIRoadmapRoot />
```
(`Root.example.tsx` itself is just a reference — you can delete it.)

## 2. Create the Telugu AI voice-over (one time)
```
cd C:\my-video
pip install edge-tts mutagen
python scripts\make_voice.py
```
This makes `public\audio\vo\s01.mp3 … s14.mp3` and `public\audio\durations.json`.
The video length follows the real voice length automatically.
Options: `--voice te-IN-MohanNeural` (male), `--rate -15%` (slower).
Own voice? Export `s01.mp3 … s14.mp3` (one per scene) into `public\audio\vo\` and run `python scripts\make_voice.py --measure-only`.
Script text for recording: `src\AIRoadmap\script.te.json`.

## 3. Preview
```
cd C:\my-video
npm run dev
```
Open http://localhost:3000 → composition **AIRoadmap**.
Before step 2 the video previews silently with estimated timing (14:00).

## 4. Render
```
cd C:\my-video
npx remotion render AIRoadmap out\ai-roadmap.mp4
```
Telugu subtitles OFF:  `npx remotion render AIRoadmap out\ai-roadmap.mp4 --props="{\"subtitles\":false}"`

## Notes
- Fonts: Telugu uses "Noto Sans Telugu" if installed, otherwise Windows' built-in "Nirmala UI".
- Subtitles + on-screen reveals are timed proportionally to each voice line inside its scene. If a reveal feels early/late,
  nudge it in the scene file (all use `L[n]` = start frame of voice line n).
- Tech tiles are neutral monogram icons (not trademarked logos). Add real logos in `public\logos` and map them in `theme.ts → LOGOS`.
- Salary numbers are exactly those from your script, with its disclaimer on screen.
