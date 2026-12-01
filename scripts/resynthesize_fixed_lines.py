# -*- coding: utf-8 -*-
"""
Resynthesize audio for:
1. All lines of Video 3 (completely refined for non-IT beginners, jargon eliminated, code editor aligned).
2. Changed scenes of Video 2 (VS Code pronunciation).
3. Specific changed lines of Videos 4 to 16 (VS Code, live, minus 5, etc.).
4. Update timing.json, durations.json, timingData.json, and repack ZIPs.
Voice: te-IN-MohanNeural, Rate: +0% (calm, natural speed)
"""
import asyncio
import json
import os
import sys
import zipfile
from mutagen.mp3 import MP3

VOICE = "te-IN-MohanNeural"
RATE = "+0%"
CONCURRENCY = 8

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

def repack_zip(c_num):
    zip_name = f"AICourseV{c_num}_remotion_files.zip"
    files_to_add = []
    src_dir = f"src/AICourseV{c_num}"
    if os.path.exists(src_dir):
        for root, _, files in os.walk(src_dir):
            for f in files:
                files_to_add.append(os.path.join(root, f))

    pub_dir = f"public/audio/course{c_num}"
    if os.path.exists(pub_dir):
        for root, _, files in os.walk(pub_dir):
            for f in files:
                files_to_add.append(os.path.join(root, f))

    for sc in [f"scripts/build_script_v{c_num}.py", f"scripts/make_voice_course{c_num}.py", f"scripts/package_v{c_num}.py"]:
        if os.path.exists(sc):
            files_to_add.append(sc)

    with zipfile.ZipFile(zip_name, "w", zipfile.ZIP_DEFLATED) as zipf:
        for f in sorted(files_to_add):
            arcname = f.replace("\\", "/")
            zipf.write(f, arcname=arcname)
    print(f"  [ZIP] Packaged {zip_name} ({len(files_to_add)} files, {os.path.getsize(zip_name)/(1024*1024):.2f} MB)")

async def process_course_2(sem):
    script_path = "src/AICourseV2/script.te.json"
    vo_dir = "public/audio/course2/vo"
    out_json = "public/audio/course2/durations.json"
    with open(script_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    tasks = []
    paths = []
    for s in scenes:
        path = os.path.join(vo_dir, f"{s['id']}.mp3")
        paths.append((s, path))
        full_text = " ".join(s["lines"])
        # Check if text mentions విఎస్ కోడ్ or లైవ్
        if "విఎస్ కోడ్" in full_text or "లైవ్" in full_text:
            tasks.append(synth_text(full_text, path, sem))

    if tasks:
        print(f"Synthesizing {len(tasks)} scenes for Course 2...")
        await asyncio.gather(*tasks)

    durations = []
    for s, path in paths:
        durations.append(round(MP3(path).info.length, 2))

    with open(out_json, "w", encoding="utf-8") as f:
        json.dump({"voiceReady": True, "scenes": durations}, f, indent=1)
    repack_zip(2)
    print("Course 2 updated!")

async def process_course_3(sem):
    script_path = "src/AICourseV3/script.te.json"
    vo_dir = "public/audio/course3/vo"
    out_json = "public/audio/course3/timing.json"
    os.makedirs(vo_dir, exist_ok=True)
    with open(script_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    tasks = []
    for s in scenes:
        for i, line in enumerate(s["lines"]):
            path = os.path.join(vo_dir, f"{s['id']}_{i:02d}.mp3")
            tasks.append(synth_text(line, path, sem))

    print(f"Synthesizing ALL {len(tasks)} lines for Course 3 at {RATE}...")
    await asyncio.gather(*tasks)

    res = []
    for s in scenes:
        secs = []
        for i in range(len(s["lines"])):
            path = os.path.join(vo_dir, f"{s['id']}_{i:02d}.mp3")
            secs.append(round(MP3(path).info.length, 3))
        res.append({"id": s["id"], "lines": secs})

    with open(out_json, "w", encoding="utf-8") as f:
        json.dump({"voiceReady": True, "voice": VOICE, "rate": RATE, "scenes": res}, f, indent=2)

    total_s = sum(sum(s["lines"]) for s in res)
    print(f"Course 3 updated! Total audio: {total_s:.1f}s ({total_s/60:.1f} min)")
    repack_zip(3)

async def process_course_lines(c_num, sem):
    script_path = f"src/AICourseV{c_num}/script.te.json"
    vo_dir = f"public/audio/course{c_num}/vo"
    out_json = f"public/audio/course{c_num}/timing.json"
    timing_data_path = f"src/AICourseV{c_num}/timingData.json"
    with open(script_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    tasks = []
    for s in scenes:
        for i, line in enumerate(s["lines"]):
            path = os.path.join(vo_dir, f"{s['id']}_{i:02d}.mp3")
            if "విఎస్ కోడ్" in line or "లైవ్" in line or "మైనస్ 5" in line or "9.000 సంథింగ్" in line:
                tasks.append(synth_text(line, path, sem))

    if tasks:
        print(f"Synthesizing {len(tasks)} lines for Course {c_num}...")
        await asyncio.gather(*tasks)

    res = []
    for s in scenes:
        secs = []
        for i in range(len(s["lines"])):
            path = os.path.join(vo_dir, f"{s['id']}_{i:02d}.mp3")
            secs.append(round(MP3(path).info.length, 3))
        res.append({"id": s["id"], "lines": secs})

    payload = {"voiceReady": True, "voice": VOICE, "rate": RATE, "scenes": res}
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)

    if os.path.exists(timing_data_path) or c_num >= 11:
        with open(timing_data_path, "w", encoding="utf-8") as f:
            json.dump(payload, f, indent=2)

    repack_zip(c_num)
    print(f"Course {c_num} updated!")

async def main():
    sem = asyncio.Semaphore(CONCURRENCY)
    print("Starting resynthesis of fixed lines across all courses...")
    await process_course_2(sem)
    await process_course_3(sem)
    for c in range(4, 17):
        await process_course_lines(c, sem)
    print("\nALL COURSES RE-SYNTHESIZED AND TIMINGS UPDATED SUCCESSFULLY!")

if __name__ == "__main__":
    asyncio.run(main())
