# -*- coding: utf-8 -*-
import asyncio
import edge_tts

VOICE = "te-IN-MohanNeural"

phrases = [
    "Line 1",
    "Line 2",
    "Line one",
    "Line two",
    "age = 25",
    "25 ని",
    "25 అనే వాల్యూ ని",
    "25 value ni",
    "twenty five ni",
    "10 // 3 లో floor division",
    "10 % 3 లో remainder 1",
]

async def check(text):
    comm = edge_tts.Communicate(text, VOICE, rate="+0%")
    words = []
    async for chunk in comm.stream():
        if chunk["type"] == "WordBoundary":
            words.append(chunk["text"])
    print(f"INPUT: '{text}'  ==>  SPOKEN WORDS: {words}")

async def main():
    for p in phrases:
        await check(p)

if __name__ == "__main__":
    asyncio.run(main())
