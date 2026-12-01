import asyncio, edge_tts

async def check(text):
    print(f"\n--- Checking: {text} ---")
    comm = edge_tts.Communicate(text, 'te-IN-MohanNeural')
    words = []
    async for chunk in comm.stream():
        if chunk['type'] == 'WordBoundary':
            words.append(chunk['text'])
    print("Words:", " ".join(words))

async def main():
    tests = [
        "print(x)",
        "print(id(x))",
        "print(type(x))",
        "print(0.1 + 0.2 == 0.3)",
        ":*",
        ":-*",
        "x = 10 పెట్టి print(id(x)) చూడండి",
        "print(id(a)) మరియు print(id(b)) రన్ చేసి చూడండి.",
        "x -= 2, x *= 3, x /= 2",
        "ప్రింట్ ఆఫ్ ఎక్స్",
    ]
    for t in tests:
        try:
            await check(t)
        except Exception as e:
            print("Error:", e)

if __name__ == "__main__":
    asyncio.run(main())
