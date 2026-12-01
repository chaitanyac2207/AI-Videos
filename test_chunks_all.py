import asyncio, edge_tts

async def main():
    comm = edge_tts.Communicate("print(x)", "te-IN-MohanNeural")
    async for chunk in comm.stream():
        print(chunk["type"])
        if chunk["type"] != "audio":
            print(chunk)

asyncio.run(main())
