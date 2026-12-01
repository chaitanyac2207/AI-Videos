import asyncio, edge_tts

async def check(text):
    print(f"\n--- Checking: {text} ---")
    comm = edge_tts.Communicate(text, 'te-IN-MohanNeural')
    async for chunk in comm.stream():
        if chunk['type'] == 'WordBoundary':
            print("Chunk:", chunk)
            break

async def main():
    await check("print(x)")
    await check(":-*")

if __name__ == "__main__":
    asyncio.run(main())
