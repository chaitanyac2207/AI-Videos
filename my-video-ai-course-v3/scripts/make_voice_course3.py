"""Telugu + English MALE voice-over for Course Video 3  ->  public/audio/course3/vo/e01.mp3 ... e10.mp3
and public/audio/course3/durations.json (the video length follows the real audio).

  pip install edge-tts mutagen
  python scripts/make_voice_course3.py --only e01      # 20-second SPEED TEST of scene 1 only (does not touch durations.json)
  python scripts/make_voice_course3.py                 # all 10 scenes, male voice, +10% speed
  python scripts/make_voice_course3.py --rate +20%     # faster
  python scripts/make_voice_course3.py --rate +0%      # calmer
  python scripts/make_voice_course3.py --voice te-IN-ShrutiNeural   # female voice instead
  python scripts/make_voice_course3.py --measure-only  # you supplied your own e01.mp3 ... e10.mp3
"""
import argparse, asyncio, json, os, sys
from mutagen.mp3 import MP3

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SCRIPT = os.path.join(ROOT, "src", "AICourseV3", "script.te.json")
VO = os.path.join(ROOT, "public", "audio", "course3", "vo")
OUT = os.path.join(ROOT, "public", "audio", "course3", "durations.json")

ap = argparse.ArgumentParser()
ap.add_argument("--voice", default="te-IN-MohanNeural")   # male
ap.add_argument("--rate", default="+10%")                 # natural pace: not rushed, not slow
ap.add_argument("--only", default=None)
ap.add_argument("--measure-only", action="store_true")
a = ap.parse_args()
scenes = json.load(open(SCRIPT, encoding="utf-8"))
os.makedirs(VO, exist_ok=True)

async def synth(text, path):
    import edge_tts
    await edge_tts.Communicate(text, a.voice, rate=a.rate).save(path)

if a.only:
    s = next(x for x in scenes if x["id"] == a.only)
    path = os.path.join(VO, f"{s['id']}.mp3")
    asyncio.run(synth(" ".join(s["lines"]), path))
    print(f"{path}  ({MP3(path).info.length:.1f}s) — play it, then adjust --rate and run again.")
    sys.exit(0)

secs = []
for s in scenes:
    path = os.path.join(VO, f"{s['id']}.mp3")
    if not a.measure_only:
        print("voice:", s["id"], s["title"])
        asyncio.run(synth(" ".join(s["lines"]), path))   # lines joined by a space: only normal sentence pauses
    if not os.path.exists(path):
        sys.exit(f"missing {path}")
    secs.append(round(MP3(path).info.length, 2))

json.dump({"voiceReady": True, "scenes": secs}, open(OUT, "w"), indent=1)
print("durations.json written:", secs, "=> total %.1f min" % (sum(secs) / 60))
