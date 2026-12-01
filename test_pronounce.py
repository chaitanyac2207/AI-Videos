import asyncio, edge_tts

candidates = [
    "print(x)",
    "print(x)",
    "x",
    ":*",
    ":-*",
    "print(:*)",
    "x = 10",
    "print(type(x))",
    "print(id(x))",
]

async def test():
    for i, c in enumerate(candidates):
        out = f"public/audio/course3/_test_pronounce_{i}.mp3"
        await edge_tts.Communicate(c, "te-IN-MohanNeural", rate="+10%").save(out)
        print(f"Generated {out} for {c}")

asyncio.run(test())
