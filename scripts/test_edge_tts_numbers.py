# -*- coding: utf-8 -*-
import asyncio
import edge_tts
import os

VOICE = "te-IN-MohanNeural"

tests = [
    ("test_line_digits.mp3", "ఇప్పుడు Line 1 చూడండి. Line 2 లో age = 25 అని రాశాం."),
    ("test_line_words.mp3", "ఇప్పుడు Line one చూడండి. Line two లో age = twenty five అని రాశాం."),
    ("test_25_ni.mp3", "పైథాన్ మెమరీ లో 25 ని ఉంచి"),
    ("test_25_word_ni.mp3", "పైథాన్ మెమరీ లో twenty five ni ఉంచి"),
    ("test_25_value_ni.mp3", "పైథాన్ మెమరీ లో 25 value ni ఉంచి"),
]

async def main():
    for f, text in tests:
        p = os.path.join("public", "audio", f)
        await edge_tts.Communicate(text, VOICE, rate="+0%").save(p)
        print(f"Generated {f} for: {text}")

if __name__ == "__main__":
    asyncio.run(main())
