"""Telugu + English MALE voice-over for Course Video 9 — ONE AUDIO FILE PER LINE.
Job-Focused Python Foundation for AI Engineers:
Measures every line's exact length, creates timing.json, and synchronizes Remotion video.

Usage:
  python scripts/make_voice_course9.py --force
  python scripts/make_voice_course9.py --only c01
  python scripts/make_voice_course9.py --measure-only
"""
import argparse, asyncio, json, os, sys
from mutagen.mp3 import MP3

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SCRIPT = os.path.join(ROOT, "src", "AICourseV9", "script.te.json")
VO = os.path.join(ROOT, "public", "audio", "course9", "vo")
OUT = os.path.join(ROOT, "public", "audio", "course9", "timing.json")

ap = argparse.ArgumentParser()
ap.add_argument("--voice", default="te-IN-MohanNeural")   # male voice
ap.add_argument("--rate", default="+10%")                 # natural, engaging pace
ap.add_argument("--only", default=None)
ap.add_argument("--measure-only", action="store_true")
ap.add_argument("--force", action="store_true", default=True)
a = ap.parse_args()

scenes = json.load(open(SCRIPT, encoding="utf-8"))
os.makedirs(VO, exist_ok=True)

def fname(sid, i):
    return os.path.join(VO, f"{sid}_{i:02d}.mp3")

done_count = 0
total_jobs = 0

async def synth_one(text, path, sem):
    global done_count
    import edge_tts
    if not a.force and os.path.exists(path) and os.path.getsize(path) > 1000:
        done_count += 1
        return
    async with sem:
        for attempt in range(5):
            try:
                await edge_tts.Communicate(text, a.voice, rate=a.rate).save(path)
                if os.path.exists(path) and os.path.getsize(path) > 1000:
                    done_count += 1
                    if done_count % 10 == 0 or done_count == total_jobs:
                        print(f"  [{done_count}/{total_jobs}] Generated {os.path.basename(path)}")
                    return
            except Exception as e:
                print("  retry", os.path.basename(path), e)
            await asyncio.sleep(2.0)
        sys.exit(f"failed: {path}")

async def run(jobs):
    sem = asyncio.Semaphore(4)
    await asyncio.gather(*[synth_one(t, p, sem) for t, p in jobs])

targets = [s for s in scenes if (not a.only or s["id"] == a.only)]
if not a.measure_only:
    jobs = [(ln, fname(s["id"], i)) for s in targets for i, ln in enumerate(s["lines"])]
    total_jobs = len(jobs)
    print(f"Generating {total_jobs} voice files ({a.voice}, {a.rate}) for Video 9 (force={a.force}) …")
    asyncio.run(run(jobs))

if a.only:
    s = targets[0]
    test = os.path.join(ROOT, "public", "audio", "course9", f"_test_{s['id']}.mp3")
    with open(test, "wb") as out:
        for i in range(len(s["lines"])):
            p = fname(s["id"], i)
            if os.path.exists(p):
                out.write(open(p, "rb").read())
    tot = sum(MP3(fname(s["id"], i)).info.length for i in range(len(s["lines"])) if os.path.exists(fname(s["id"], i)))
    print(f"Test file generated: {test} ({tot:.1f}s of speech)")
    sys.exit(0)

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
