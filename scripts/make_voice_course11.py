"""Telugu + English MALE voice-over for Course Video 11 — ONE AUDIO FILE PER LINE.
Every line's real length is measured, and the video (subtitles, highlights, reveals) is timed from those
measurements => subtitles and voice stay in exact sync.

  python scripts/make_voice_course11.py
"""
import argparse, asyncio, json, os, sys
from mutagen.mp3 import MP3

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SCRIPT = os.path.join(ROOT, "src", "AICourseV11", "script.te.json")
VO = os.path.join(ROOT, "public", "audio", "course11", "vo")
OUT = os.path.join(ROOT, "public", "audio", "course11", "timing.json")

ap = argparse.ArgumentParser()
ap.add_argument("--voice", default="te-IN-MohanNeural")   # male voice
ap.add_argument("--rate", default="+10%")                 # natural pace
ap.add_argument("--force", action="store_true", default=True)
a = ap.parse_args()

scenes = json.load(open(SCRIPT, encoding="utf-8"))
os.makedirs(VO, exist_ok=True)

def fname(sid, i): return os.path.join(VO, f"{sid}_{i:02d}.mp3")

async def synth_one(text, path, sem):
    import edge_tts
    if not a.force and os.path.exists(path) and os.path.getsize(path) > 1000:
        return
    async with sem:
        for attempt in range(5):
            try:
                await edge_tts.Communicate(text, a.voice, rate=a.rate).save(path)
                if os.path.exists(path) and os.path.getsize(path) > 1000:
                    return
            except Exception as e:
                print("  retry", os.path.basename(path), e)
            await asyncio.sleep(1.5)
        sys.exit(f"failed: {path}")

async def run(jobs):
    sem = asyncio.Semaphore(5)
    await asyncio.gather(*[synth_one(t, p, sem) for t, p in jobs])

jobs = [(ln, fname(s["id"], i)) for s in scenes for i, ln in enumerate(s["lines"])]
print(f"Generating {len(jobs)} voice files ({a.voice}, {a.rate}) for Video 11...")
asyncio.run(run(jobs))

res = []
for s in scenes:
    secs = []
    for i in range(len(s["lines"])):
        p = fname(s["id"], i)
        if not os.path.exists(p):
            sys.exit(f"missing {p}")
        secs.append(round(MP3(p).info.length, 3))
    res.append({"id": s["id"], "lines": secs})

with open(OUT, "w", encoding="utf-8") as f:
    json.dump({"voiceReady": True, "voice": a.voice, "rate": a.rate, "scenes": res}, f, indent=2)

total_sec = sum(sum(s["lines"]) for s in res)
total_files = sum(len(s["lines"]) for s in res)
print(f"Saved {OUT} ({total_files} files, {total_sec:.1f}s = {total_sec/60:.2f} mins of pure voiceover)")
