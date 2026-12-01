# -*- coding: utf-8 -*-
import asyncio
import edge_tts
from mutagen.mp3 import MP3

VOICE = "te-IN-MohanNeural"

text = "ఇప్పుడు Line two చూడండి: age = twenty five అని రాశాం. Python memory లో twenty five ni ఉంచి, age అనే పేరును దానికి link చేస్తుంది."

async def main():
    p = "public/audio/test_c02_07_perfect.mp3"
    await edge_tts.Communicate(text, VOICE, rate="+0%").save(p)
    m = MP3(p)
    print(f"Generated test_c02_07_perfect.mp3: length = {m.info.length:.2f}s")

if __name__ == "__main__":
    asyncio.run(main())
