"""Creates the Telugu+English AI voice-over (one mp3 per scene) and writes public/audio/durations.json.
The Remotion timeline then follows the REAL length of every voice file.

  pip install edge-tts mutagen
  python scripts/make_voice.py                 # female voice (te-IN-ShrutiNeural), 0.90x speed
  python scripts/make_voice.py --voice te-IN-MohanNeural      # male voice
  python scripts/make_voice.py --rate -15%     # even slower
  python scripts/make_voice.py --measure-only  # you recorded/exported your own public/audio/vo/s01.mp3 ... s14.mp3
"""
import argparse, asyncio, json, os, sys
from mutagen.mp3 import MP3

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
SCRIPT = os.path.join(ROOT, "src", "AIRoadmap", "script.te.json")
VO = os.path.join(ROOT, "public", "audio", "vo")
OUT = os.path.join(ROOT, "public", "audio", "durations.json")

ap = argparse.ArgumentParser()
ap.add_argument("--voice", default="te-IN-ShrutiNeural")
ap.add_argument("--rate", default="-10%")          # 0.90x speed
ap.add_argument("--measure-only", action="store_true")
a = ap.parse_args()
scenes = json.load(open(SCRIPT, encoding="utf-8"))
os.makedirs(VO, exist_ok=True)

async def synth(text, path):
    import edge_tts
    await edge_tts.Communicate(text, a.voice, rate=a.rate).save(path)

secs = []
for s in scenes:
    path = os.path.join(VO, f"{s['id']}.mp3")
    if not a.measure_only:
        print("voice:", s["id"], s["title"])
        asyncio.run(synth("\n".join(s["lines"]), path))
    if not os.path.exists(path):
        sys.exit(f"missing {path}")
    secs.append(round(MP3(path).info.length, 2))

json.dump({"voiceReady": True, "scenes": secs}, open(OUT, "w"), indent=1)
print("durations.json written:", secs, "=> total %.1f min" % (sum(secs) / 60))
