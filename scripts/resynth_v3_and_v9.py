# -*- coding: utf-8 -*-
"""
Re-synthesize audio for Video 3 (scenes c01-c10) and Video 9 (c03_06) with rate="+0%".
Updates timing.json and timingData.json.
"""
import asyncio
import json
import os
import sys
from mutagen.mp3 import MP3

VOICE = "te-IN-MohanNeural"
RATE = "+0%"
CONCURRENCY = 4

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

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

async def process_video3():
    print("\n--- Processing Video 3 ---")
    script_path = "src/AICourseV3/script.te.json"
    vo_dir = "public/audio/course3/vo"
    timing_path = "public/audio/course3/timing.json"
    static_timing_path = "src/AICourseV3/timingData.json"
    
    os.makedirs(vo_dir, exist_ok=True)
    with open(script_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    sem = asyncio.Semaphore(CONCURRENCY)
    tasks = []

    # Re-synthesize all lines for scenes c01 to c10 (since they were all updated for exact code-tracing)
    # For c11 and c12, synthesize if missing
    for s in scenes:
        sid = s["id"]
        for i, line in enumerate(s["lines"]):
            mp3_path = os.path.join(vo_dir, f"{sid}_{i:02d}.mp3")
            # Always re-synth c01 through c10 to get exact calm pace and updated Telugu lines
            if sid in ["c01", "c02", "c03", "c04", "c05", "c06", "c07", "c08", "c09", "c10"]:
                tasks.append(synth_text(line, mp3_path, sem))
            elif not os.path.exists(mp3_path) or os.path.getsize(mp3_path) < 500:
                tasks.append(synth_text(line, mp3_path, sem))

    print(f"Synthesizing {len(tasks)} lines for Video 3 with {VOICE} at rate {RATE}...")
    await asyncio.gather(*tasks)
    print("Voice synthesis complete for Video 3!")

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
    print(f"Updated {timing_path}")

    # Also update static timingData.json if present
    if os.path.exists(os.path.dirname(static_timing_path)):
        with open(static_timing_path, "w", encoding="utf-8") as f:
            json.dump(timing_data, f, indent=2)
        print(f"Updated {static_timing_path}")

async def process_video9():
    print("\n--- Processing Video 9 (c03_06) ---")
    script_path = "src/AICourseV9/script.te.json"
    vo_dir = "public/audio/course9/vo"
    timing_path = "public/audio/course9/timing.json"
    static_timing_path = "src/AICourseV9/timingData.json"

    with open(script_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    sem = asyncio.Semaphore(1)
    # Find c03 line 6
    target_line = scenes[2]["lines"][6]
    mp3_path = os.path.join(vo_dir, "c03_06.mp3")
    print(f"Synthesizing Video 9 c03_06: \"{target_line}\"")
    await synth_text(target_line, mp3_path, sem)

    # Recalculate timing for Video 9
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
    print(f"Updated {timing_path}")

    if os.path.exists(os.path.dirname(static_timing_path)):
        with open(static_timing_path, "w", encoding="utf-8") as f:
            json.dump(timing_data, f, indent=2)
        print(f"Updated {static_timing_path}")

async def main():
    await process_video3()
    await process_video9()
    print("\nALL AUDIO RE-SYNTHESIS AND TIMING CALCULATIONS FINISHED SUCCESSFULLY!")

if __name__ == "__main__":
    asyncio.run(main())
