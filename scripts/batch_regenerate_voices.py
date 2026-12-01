"""
Batch regenerate voiceover audio for AI Course Videos 1 to 15 at calm, normal speed (rate="+0%").
Uses te-IN-MohanNeural male voice.
Updates timing.json (or durations.json), timingData.json, and re-packs ZIP files.
"""
import asyncio
import json
import os
import shutil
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
    if not os.path.exists(zip_name) and c_num < 3:
        return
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

async def process_course_1_or_2(c_num, sem):
    script_path = f"src/AICourseV{c_num}/script.te.json"
    vo_dir = f"public/audio/course{c_num}/vo"
    out_json = f"public/audio/course{c_num}/durations.json"
    os.makedirs(vo_dir, exist_ok=True)
    with open(script_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    print(f"\n==========================================")
    print(f"Processing Video {c_num} ({len(scenes)} scenes) at {RATE}...")
    print(f"==========================================")

    tasks = []
    paths = []
    for s in scenes:
        path = os.path.join(vo_dir, f"{s['id']}.mp3")
        paths.append((s, path))
        full_text = " ".join(s["lines"])
        tasks.append(synth_text(full_text, path, sem))

    await asyncio.gather(*tasks)

    durations = []
    for s, path in paths:
        if not os.path.exists(path):
            sys.exit(f"Missing audio: {path}")
        durations.append(round(MP3(path).info.length, 2))

    with open(out_json, "w", encoding="utf-8") as f:
        json.dump({"voiceReady": True, "scenes": durations}, f, indent=1)

    total_s = sum(durations)
    print(f"  [DONE] Video {c_num}: {total_s:.1f}s ({total_s/60:.1f} min)")
    repack_zip(c_num)

async def process_course_line_by_line(c_num, sem):
    script_path = f"src/AICourseV{c_num}/script.te.json"
    vo_dir = f"public/audio/course{c_num}/vo"
    out_json = f"public/audio/course{c_num}/timing.json"
    timing_data_path = f"src/AICourseV{c_num}/timingData.json"
    os.makedirs(vo_dir, exist_ok=True)
    with open(script_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    total_lines = sum(len(s["lines"]) for s in scenes)
    print(f"\n==========================================")
    print(f"Processing Video {c_num} ({len(scenes)} scenes, {total_lines} lines) at {RATE}...")
    print(f"==========================================")

    tasks = []
    for s in scenes:
        for i, line in enumerate(s["lines"]):
            path = os.path.join(vo_dir, f"{s['id']}_{i:02d}.mp3")
            tasks.append(synth_text(line, path, sem))

    await asyncio.gather(*tasks)

    res = []
    for s in scenes:
        secs = []
        for i in range(len(s["lines"])):
            path = os.path.join(vo_dir, f"{s['id']}_{i:02d}.mp3")
            if not os.path.exists(path):
                sys.exit(f"Missing audio: {path}")
            secs.append(round(MP3(path).info.length, 3))
        res.append({"id": s["id"], "lines": secs})

    timing_payload = {
        "voiceReady": True,
        "voice": VOICE,
        "rate": RATE,
        "scenes": res,
    }
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump(timing_payload, f, indent=2)

    # Update timingData.json if present
    if os.path.exists(timing_data_path) or c_num >= 11:
        with open(timing_data_path, "w", encoding="utf-8") as f:
            json.dump(timing_payload, f, indent=2)
        print(f"  [SYNC] Updated {timing_data_path}")

    total_s = sum(sum(s["lines"]) for s in res)
    print(f"  [DONE] Video {c_num}: {len(tasks)} files, {total_s:.1f}s ({total_s/60:.1f} min)")
    repack_zip(c_num)

async def main():
    sem = asyncio.Semaphore(CONCURRENCY)
    print(f"Starting batch voice regeneration for Videos 1 to 15 (Voice={VOICE}, Rate={RATE})...")

    # Video 1 and 2 (per-scene audio)
    await process_course_1_or_2(1, sem)
    await process_course_1_or_2(2, sem)

    # Videos 3 to 15 (per-line audio)
    for c_num in range(3, 16):
        await process_course_line_by_line(c_num, sem)

    print("\n==========================================")
    print("ALL VIDEOS (1 to 15) SUCCESSFULLY REGENERATED AT NORMAL SPEED (+0%)!")
    print("==========================================")

if __name__ == "__main__":
    asyncio.run(main())
