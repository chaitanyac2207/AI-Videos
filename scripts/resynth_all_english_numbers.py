# -*- coding: utf-8 -*-
"""
Re-synthesize Video 3 and other updated videos:
1. Subtitles: Pure numerical digits (Line 1:, Line 2:, age = 25, 25, 100, etc.)
2. Edge-TTS Voiceover: English numerical words (Line one, Line two, twenty five ni, etc.)
3. Zero complex Telugu words (no పూర్ణాంకం, శేషం, దశాంశ, etc.)
4. Zero 'nimisham' or 'nimishalu' bugs.
"""
import asyncio
import json
import os
import re
import sys
from mutagen.mp3 import MP3

VOICE = "te-IN-MohanNeural"
RATE = "+0%"
CONCURRENCY = 4

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

# Map for converting subtitles with digits to English spoken words for Edge-TTS
num_replacements = [
    # decimals and floats first
    (r"\b0\.0428\b", "zero point zero four two eight"),
    (r"\b0\.001\b", "zero point zero zero one"),
    (r"\b0\.995\b", "zero point nine nine five"),
    (r"\b0\.0118\b", "zero point zero one one eight"),
    (r"\b0\.91\b", "zero point nine one"),
    (r"\b86\.50\b", "eighty six point five zero"),
    (r"\b3\.14\b", "three point one four"),
    (r"\b2\.50\b", "two point five zero"),
    (r"\b10\.00\b", "ten point zero zero"),
    (r"\b2\.5\b", "two point five"),
    (r"\b12\.5\b", "twelve point five"),
    (r"\b0\.90\b", "zero point nine zero"),
    (r"\b0\.1\b", "zero point one"),
    (r"\b0\.2\b", "zero point two"),
    (r"\b0\.3\b", "zero point three"),
    (r"\b0\.300\b", "zero point three zero zero"),
    (r"\b1\.4\b", "one point four"),
    (r"\b1\.5\b", "one point five"),
    (r"\b1\.0\b", "one point zero"),
    (r"\b0\.01\b", "zero point zero one"),
    (r"\b0\.5\b", "zero point five"),
    (r"\b-99\.85\b", "minus ninety nine point eight five"),
    (r"\b-50\b", "minus fifty"),
    (r"\b-5\b", "minus five"),
    (r"\b3\.13\b", "three point one three"),
    (r"\b3\.5\b", "three point five"),
    
    # Line numbers
    (r"\bLine 1\b", "Line one"),
    (r"\bLine 2\b", "Line two"),
    (r"\bLine 3\b", "Line three"),
    (r"\bLine 4\b", "Line four"),
    (r"\bLine 5\b", "Line five"),
    (r"\bLine 6\b", "Line six"),
    (r"\bLine 7\b", "Line seven"),
    (r"\bLine 8\b", "Line eight"),
    (r"\bLine 9\b", "Line nine"),
    (r"\bLine 10\b", "Line ten"),
    (r"\bLine 11\b", "Line eleven"),
    (r"\bLine 12\b", "Line twelve"),
    (r"\bLine 13\b", "Line thirteen"),
    (r"\bLine 14\b", "Line fourteen"),
    (r"\bLine 15\b", "Line fifteen"),
    (r"\bLine 16\b", "Line sixteen"),
    (r"\bLine 18\b", "Line eighteen"),
    (r"\bLine 19\b", "Line nineteen"),

    # Mistakes and Tasks
    (r"\bMistake 1\b", "Mistake one"),
    (r"\bMistake 2\b", "Mistake two"),
    (r"\bMistake 3\b", "Mistake three"),
    (r"\bMistake 4\b", "Mistake four"),
    (r"\bTask 1\b", "Task one"),
    (r"\bTask 2\b", "Task two"),
    (r"\bTask 3\b", "Task three"),
    (r"\bVideo 4\b", "Video four"),
    (r"\bVideo 2\b", "Video two"),
    (r"\bPython 3\b", "Python three"),

    # Numbers with 'ni' or case markers
    (r"\b25\s*ని\b", "twenty five ni"),
    (r"\b25\s*కి\b", "twenty five ki"),
    (r"\b25\s*అనే\b", "twenty five ane"),
    (r"\b25\b", "twenty five"),
    (r"\b10000\b", "ten thousand"),
    (r"\b2300\b", "twenty three hundred"),
    (r"\b2000\b", "two thousand"),
    (r"\b1500\b", "fifteen hundred"),
    (r"\b1000\b", "thousand"),
    (r"\b800\b", "eight hundred"),
    (r"\b500\b", "five hundred"),
    (r"\b289\b", "two eighty nine"),
    (r"\b256\b", "two fifty six"),
    (r"\b128\b", "one twenty eight"),
    (r"\b100\b", "hundred"),
    (r"\b60\b", "sixty"),
    (r"\b50\b", "fifty"),
    (r"\b42\b", "forty two"),
    (r"\b32\b", "thirty two"),
    (r"\b22\b", "twenty two"),
    (r"\b20\b", "twenty"),
    (r"\b17\b", "seventeen"),
    (r"\b10\b", "ten"),
    (r"\b7\b", "seven"),
    (r"\b6\b", "six"),
    (r"\b5\b", "five"),
    (r"\b4\b", "four"),
    (r"\b3\b", "three"),
    (r"\b2\b", "two"),
    (r"\b1\b", "one"),
    (r"\b0\b", "zero"),
]

def to_voice_text(sub_text):
    t = sub_text
    for pat, rep in num_replacements:
        t = re.sub(pat, rep, t)
    # Ensure no double ni or stray ni after English word
    t = re.sub(r"twenty five\s+ni\s+ని", "twenty five ni", t)
    t = re.sub(r"twenty five\s+ని", "twenty five ni", t)
    return t

# 1. Update c11 and c12 in script.te.json
with open("src/AICourseV3/script.te.json", "r", encoding="utf-8") as f:
    v3_scenes = json.load(f)

v3_scenes[10]["lines"] = [
    "వీడియో ముగించే ముందు, developers చేసే 4 common mistakes మరియు వాటి best practices చూద్దాం.",
    "Mistake 1: Floating Point Precision Trap. Python లో 0.1 plus 0.2 double equals 0.3 అని print చేస్తే False వస్తుంది!",
    "ఎందుకంటే కంప్యూటర్ binary లో 0.300 సంథింగ్ వస్తుంది. Float comparisons కి math.isclose function వాడాలి.",
    "Mistake 2: Overwriting Python Built-ins. ఎప్పుడూ variable names గా str = 'hello' లేదా list = [1, 2] అని పెట్టకండి.",
    "అలా చేస్తే Python యొక్క original str function overwrite అయిపోయి, తర్వాత type casting పనిచేయదు.",
    "Mistake 3: Single slash division మరియు Double slash floor division confuse అవ్వడం. 7 / 2 చేస్తే 3.5 float వస్తుంది, 7 // 2 చేస్తే 3 integer వస్తుంది.",
    "Mistake 4: double equals మరియు is ని confuse అయ్యి వాడటం. Small integer caching వల్ల numbers కి is పనిచేసినా, dynamic objects కి ఎప్పుడూ is వాడకూడదు.",
    "ముఖ్యమైన Best Practice: Python dynamically typed language అయినా, strongly typed language అని గుర్తుంచుకోండి.",
    "అంటే string 10 plus number 5 అని రాస్తే Python automatically convert చేయదు, TypeError ఇస్తుంది. You must explicitly cast types.",
    "ఈ core concepts మీకు clear గా తెలిస్తే, production code రాసేటప్పుడు ఎలాంటి bugs లేకుండా confident గా రాయగలరు.",
    "ఈ rules ని ఎప్పుడూ గుర్తుంచుకోండి!"
]

v3_scenes[11]["lines"] = [
    "Congratulations! మీరు Python Variables, Data Types, Memory Internals, మరియు Operators ని successfully master చేశారు.",
    "ఈ రోజు మనం Variables as memory labels, 5 primitive data types, type function నేర్చుకున్నాం.",
    "id function, Small integer caching, Garbage collection fundamentals అర్థం చేసుకున్నాం.",
    "Mutable vs Immutable objects difference మరియు importance చూశాం.",
    "Implicit and Explicit type casting, Truthy/Falsy values, Arithmetic and Comparison operators mastered.",
    "double equals vs is distinction, Bitwise operators, మరియు real-world Token Billing Calculator project పూర్తి చేశాం.",
    "ఇప్పుడు మీ Homework Tasks:",
    "Task 1: మీ age, height, favorite ai tool, మరియు is student variables create చేసి వాటి types ని print చేయండి.",
    "Task 2 లో a = 250, b = 250 మరియు c = 500, d = 500 కి memory id check చేసి Small Integer Caching ని మీరే verify చేయండి.",
    "Task 3: ఒక product price మరియు GST percentage తీసుకుని, final bill calculate చేసే program రాయండి.",
    "ఈ 3 programs ని మీ VS Code లో తప్పకుండా code చేసి practice చేయండి.",
    "Next video లో మనం User Input, Type Casting, మరియు Interactive Programs గురించి deep గా నేర్చుకోబోతున్నాం.",
    "Like చేయండి, share చేయండి, keep coding, and see you in Video 4!"
]

with open("src/AICourseV3/script.te.json", "w", encoding="utf-8") as f:
    json.dump(v3_scenes, f, ensure_ascii=False, indent=2)

print("Saved updated Video 3 script.te.json (pure numericals in subtitles, no complex Telugu words)!")

async def synth_text(text, path, sem, retries=5):
    import edge_tts
    async with sem:
        for attempt in range(retries):
            try:
                await edge_tts.Communicate(text, VOICE, rate=RATE).save(path)
                if os.path.exists(path) and os.path.getsize(path) > 500:
                    return
            except Exception as e:
                print(f"    [retry {attempt+1}] {os.path.basename(path)}: {e}")
            await asyncio.sleep(1.5)
        sys.exit(f"Failed to synthesize {path}")

async def resynth_video(c_num):
    print(f"\n--- Synthesizing Video {c_num} ---")
    script_path = f"src/AICourseV{c_num}/script.te.json"
    vo_dir = f"public/audio/course{c_num}/vo"
    timing_path = f"public/audio/course{c_num}/timing.json"
    static_timing_path = f"src/AICourseV{c_num}/timingData.json"
    os.makedirs(vo_dir, exist_ok=True)

    with open(script_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    sem = asyncio.Semaphore(CONCURRENCY)
    tasks = []

    for s in scenes:
        sid = s["id"]
        for i, line in enumerate(s["lines"]):
            mp3_path = os.path.join(vo_dir, f"{sid}_{i:02d}.mp3")
            spoken_text = to_voice_text(line)
            tasks.append(synth_text(spoken_text, mp3_path, sem))

    print(f"Synthesizing {len(tasks)} lines for Video {c_num}...")
    await asyncio.gather(*tasks)
    print(f"Synthesis finished for Video {c_num}!")

    # Calculate exact durations
    res = []
    for s in scenes:
        sid = s["id"]
        secs = []
        for i in range(len(s["lines"])):
            p = os.path.join(vo_dir, f"{sid}_{i:02d}.mp3")
            secs.append(round(MP3(p).info.length, 3))
        res.append({"id": sid, "lines": secs})

    timing_data = {
        "voiceReady": True,
        "voice": VOICE,
        "rate": RATE,
        "scenes": res
    }

    with open(timing_path, "w", encoding="utf-8") as f:
        json.dump(timing_data, f, indent=2)
    print(f"Saved {timing_path}")

    if os.path.exists(os.path.dirname(static_timing_path)):
        with open(static_timing_path, "w", encoding="utf-8") as f:
            json.dump(timing_data, f, indent=2)
        print(f"Saved {static_timing_path}")

async def main():
    # Synthesize Video 3 with exact English numbers
    await resynth_video(3)
    # Synthesize modified lines in Videos 8, 13, 14, 15
    for c in [8, 13, 14, 15]:
        await resynth_video(c)
    print("\nALL AUDIO RE-SYNTHESIS COMPLETED SUCCESSFULLY!")

if __name__ == "__main__":
    asyncio.run(main())
