# -*- coding: utf-8 -*-
import asyncio
import edge_tts

VOICE = "te-IN-MohanNeural"

async def main():
    comm = edge_tts.Communicate("Line 1 లో 25 ని", VOICE)
    async for chunk in comm.stream():
        if chunk["type"] != "audio":
            print(chunk)

if __name__ == "__main__":
    asyncio.run(main())
