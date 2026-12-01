"""Telugu + English MALE voice-over for Course Video 5 — ONE AUDIO FILE PER LINE.
Every line's real length is measured, and the video (subtitles, highlights, reveals) is timed from those
measurements => subtitles and voice stay in exact sync.

  pip install edge-tts mutagen
  python scripts/make_voice_course5.py --only g01      # speed/voice test of scene 1 (writes public/audio/course5/_test_g01.mp3)
  python scripts/make_voice_course5.py                 # all 11 scenes (~195 short files) + timing.json
  python scripts/make_voice_course5.py --rate +20%     # faster      |  --rate +0%  calmer
  python scripts/make_voice_course5.py --voice te-IN-ShrutiNeural    # female voice instead
  python scripts/make_voice_course5.py --measure-only  # you supplied your own files  g01_00.mp3 ... (same names)
"""
import argparse, asyncio, json, os, sys
from mutagen.mp3 import MP3

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SCRIPT = os.path.join(ROOT, "src", "AICourseV5", "script.te.json")
VO = os.path.join(ROOT, "public", "audio", "course5", "vo")
OUT = os.path.join(ROOT, "public", "audio", "course5", "timing.json")

ap = argparse.ArgumentParser()
ap.add_argument("--voice", default="te-IN-MohanNeural")   # male
ap.add_argument("--rate", default="+10%")                 # natural pace
ap.add_argument("--only", default=None)
ap.add_argument("--measure-only", action="store_true")
a = ap.parse_args()
scenes = json.load(open(SCRIPT, encoding="utf-8"))
os.makedirs(VO, exist_ok=True)

def fname(sid, i): return os.path.join(VO, f"{sid}_{i:02d}.mp3")

async def synth_one(text, path, sem):
    import edge_tts
    async with sem:
        for attempt in range(4):
            try:
                await edge_tts.Communicate(text, a.voice, rate=a.rate).save(path)
                if os.path.getsize(path) > 1000: return
            except Exception as e:
                print("  retry", os.path.basename(path), e)
            await asyncio.sleep(1.5)
        sys.exit(f"failed: {path}")

async def run(jobs):
    sem = asyncio.Semaphore(4)
    await asyncio.gather(*[synth_one(t, p, sem) for t, p in jobs])

targets = [s for s in scenes if (not a.only or s["id"] == a.only)]
if not a.measure_only:
    jobs = [(ln, fname(s["id"], i)) for s in targets for i, ln in enumerate(s["lines"])]
    print(f"generating {len(jobs)} voice files ({a.voice}, {a.rate}) …")
    asyncio.run(run(jobs))

if a.only:
    s = targets[0]
    test = os.path.join(ROOT, "public", "audio", "course5", f"_test_{s['id']}.mp3")
    with open(test, "wb") as out:
        for i in range(len(s["lines"])): out.write(open(fname(s["id"], i), "rb").read())
    tot = sum(MP3(fname(s["id"], i)).info.length for i in range(len(s["lines"])))
    print(f"{test}  ({tot:.1f}s of speech) — play it, then adjust --rate and run again.")
    sys.exit(0)

res = []
for s in scenes:
    secs = []
    for i in range(len(s["lines"])):
        p = fname(s["id"], i)
        if not os.path.exists(p): sys.exit(f"missing {p}")
        secs.append(round(MP3(p).info.length, 3))
    res.append({"id": s["id"], "lines": secs})
json.dump({"voiceReady": True, "scenes": res}, open(OUT, "w"), indent=1)
print("timing.json written — total speech %.1f min" % (sum(sum(r["lines"]) for r in res) / 60))
