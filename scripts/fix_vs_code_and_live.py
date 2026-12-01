# -*- coding: utf-8 -*-
"""
Fix:
1. "VS Code" / "vs code" -> "విఎస్ కోడ్" (stops Edge-TTS saying "versus code")
2. "live" / "Live" -> "లైవ్" (stops Edge-TTS saying "leave" /lɪv/, speaks "lyve" /laɪv/)
3. "vs" in comparisons -> "మరియు ... మధ్య తేడా"
4. Re-synthesize audio for Video 3 with exact English numbers and verified Telugu pronunciations.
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

# 1. Update Video 3 script.te.json
with open("src/AICourseV3/script.te.json", "r", encoding="utf-8") as f:
    v3_scenes = json.load(f)

for s in v3_scenes:
    for i, line in enumerate(s.get("lines", [])):
        # Replace VS Code with విఎస్ కోడ్
        line = re.sub(r"\bVS Code\b", "విఎస్ కోడ్", line)
        line = re.sub(r"\bVS code\b", "విఎస్ కోడ్", line)
        line = re.sub(r"\bvs code\b", "విఎస్ కోడ్", line, flags=re.I)
        
        # Replace live with లైవ్
        line = re.sub(r"\blive\b", "లైవ్", line, flags=re.I)
        
        # Replace standalone vs in comparisons
        line = re.sub(r"\bMutability vs Immutability\b", "Mutability మరియు Immutability", line)
        line = re.sub(r"\bMutable vs Immutable\b", "Mutable మరియు Immutable", line)
        line = re.sub(r"\bdouble equals vs is\b", "double equals మరియు is", line)
        
        s["lines"][i] = line

with open("src/AICourseV3/script.te.json", "w", encoding="utf-8") as f:
    json.dump(v3_scenes, f, ensure_ascii=False, indent=2)

print("Updated Video 3 script.te.json successfully!")

# Numericals map for Edge-TTS voice synthesis
num_replacements = [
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
    # Ensure VS Code is replaced by విఎస్ కోడ్
    t = re.sub(r"\bVS Code\b", "విఎస్ కోడ్", t)
    t = re.sub(r"\bVS code\b", "విఎస్ కోడ్", t)
    t = re.sub(r"\bvs code\b", "విఎస్ కోడ్", t, flags=re.I)
    t = re.sub(r"\blive\b", "లైవ్", t, flags=re.I)
    
    for pat, rep in num_replacements:
        t = re.sub(pat, rep, t)
    t = re.sub(r"twenty five\s+ni\s+ని", "twenty five ni", t)
    t = re.sub(r"twenty five\s+ని", "twenty five ni", t)
    return t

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

async def resynth_video3():
    print("\n--- Synthesizing Video 3 with 'విఎస్ కోడ్' and 'లైవ్' ---")
    script_path = "src/AICourseV3/script.te.json"
    vo_dir = "public/audio/course3/vo"
    timing_path = "public/audio/course3/timing.json"
    static_timing_path = "src/AICourseV3/timingData.json"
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

    print(f"Synthesizing {len(tasks)} lines for Video 3...")
    await asyncio.gather(*tasks)
    print("Synthesis finished for Video 3!")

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
    await resynth_video3()
    print("\nALL AUDIO RE-SYNTHESIS COMPLETED!")

if __name__ == "__main__":
    asyncio.run(main())
