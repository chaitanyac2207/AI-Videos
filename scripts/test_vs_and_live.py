# -*- coding: utf-8 -*-
import asyncio
import edge_tts
from mutagen.mp3 import MP3

VOICE = "te-IN-MohanNeural"

tests = [
    ("test_vs_te.mp3", "ఇప్పుడు విఎస్ కోడ్ లో variables.py ఫైల్ లో కోడ్ చూడండి."),
    ("test_vs_dots.mp3", "ఇప్పుడు V.S. Code లో variables.py file లో code చూడండి."),
    ("test_vs_spaced.mp3", "ఇప్పుడు V S Code లో variables.py file లో code చూడండి."),
    ("test_vs_vee_ess.mp3", "ఇప్పుడు vee ess code లో variables.py file లో code చూడండి."),
    ("test_live_te.mp3", "మనం లైవ్ గా ఒక AI ప్రాజెక్ట్ ని బిల్డ్ చేద్దాం."),
    ("test_live_lyve.mp3", "మనం lyve గా ఒక AI project ని build చేద్దాం."),
    ("test_live_laive.mp3", "మనం laive గా ఒక AI project ని build చేద్దాం."),
]

async def main():
    for fname, text in tests:
        p = f"public/audio/{fname}"
        await edge_tts.Communicate(text, VOICE, rate="+0%").save(p)
        m = MP3(p)
        print(f"{fname:20s} ({m.info.length:.2f}s): {text}")

if __name__ == "__main__":
    asyncio.run(main())
