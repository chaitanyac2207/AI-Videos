import json
import os
import glob
import re

def inspect_all():
    print("================ COURSE ANALYSIS ================")
    courses = [
        ("AIRoadmap", "src/AIRoadmap", "public/audio/durations.json", "public/audio/vo"),
        ("AICourseV1", "src/AICourseV1", "public/audio/course1/timing.json", "public/audio/course1"),
        ("AICourseV2", "src/AICourseV2", "public/audio/course2/timing.json", "public/audio/course2"),
        ("AICourseV3", "src/AICourseV3", "public/audio/course3/timing.json", "public/audio/course3"),
        ("AICourseV4", "src/AICourseV4", "public/audio/course4/timing.json", "public/audio/course4"),
        ("AICourseV5", "src/AICourseV5", "public/audio/course5/timing.json", "public/audio/course5"),
        ("AICourseV6", "src/AICourseV6", "public/audio/course6/timing.json", "public/audio/course6"),
        ("AICourseV7", "src/AICourseV7", "public/audio/course7/timing.json", "public/audio/course7"),
        ("AICourseV8", "src/AICourseV8", "public/audio/course8/timing.json", "public/audio/course8"),
        ("AICourseV9", "src/AICourseV9", "public/audio/course9/timing.json", "public/audio/course9"),
        ("AICourseV10", "src/AICourseV10", "public/audio/course10/timing.json", "public/audio/course10"),
    ]

    for name, src_dir, timing_path, audio_dir in courses:
        print(f"\n==========================================")
        print(f"VIDEO: {name} (folder: {src_dir})")
        
        # 1. Script & scenes analysis
        script_file = os.path.join(src_dir, "script.te.json")
        scenes_info = []
        total_narration_lines = 0
        total_words = 0
        if os.path.exists(script_file):
            with open(script_file, "r", encoding="utf-8") as f:
                sdata = json.load(f)
                for sc in sdata:
                    title = sc.get("title", "")
                    lines = sc.get("lines", [])
                    total_narration_lines += len(lines)
                    words = sum(len(line.split()) for line in lines)
                    total_words += words
                    scenes_info.append((title, len(lines), words))
        
        print(f"  Total Scenes: {len(scenes_info)}")
        print(f"  Total Narration Lines: {total_narration_lines}")
        print(f"  Total Words: {total_words}")

        # 2. Timing file analysis
        total_duration_sec = 0
        scene_durations = []
        if os.path.exists(timing_path):
            with open(timing_path, "r", encoding="utf-8") as f:
                tdata = json.load(f)
                if isinstance(tdata, dict):
                    if "scenes" in tdata and isinstance(tdata["scenes"], list):
                        # could be list of floats or list of dicts/lists
                        first = tdata["scenes"][0] if tdata["scenes"] else None
                        if isinstance(first, (int, float)):
                            scene_durations = tdata["scenes"]
                            total_duration_sec = sum(scene_durations)
                        elif isinstance(first, list):
                            # list of line durations per scene
                            scene_durations = [sum(sc) for sc in tdata["scenes"]]
                            total_duration_sec = sum(scene_durations)
                        elif isinstance(first, dict):
                            # list of dicts
                            scene_durations = [sc.get("duration", 0) for sc in tdata["scenes"]]
                            total_duration_sec = sum(scene_durations)
                    else:
                        # dict of line keys?
                        vals = [v for v in tdata.values() if isinstance(v, (int, float))]
                        total_duration_sec = sum(vals)
                elif isinstance(tdata, list):
                    total_duration_sec = sum(tdata)
            print(f"  Timing Path: {timing_path} -> Total: {total_duration_sec:.1f}s ({total_duration_sec/60:.2f} mins)")
        else:
            print(f"  Timing Path: {timing_path} NOT FOUND")

        # 3. Audio folder check
        all_mp3s = []
        if os.path.exists(audio_dir):
            for root, _, files in os.walk(audio_dir):
                for f in files:
                    if f.endswith(".mp3"):
                        all_mp3s.append(os.path.join(root, f))
        print(f"  Audio files on disk: {len(all_mp3s)} files in {audio_dir}")

        # 4. In src_dir, check timing.ts or remotion composition code
        timing_ts = os.path.join(src_dir, "timing.ts")
        if os.path.exists(timing_ts):
            with open(timing_ts, "r", encoding="utf-8") as f:
                content = f.read()
                # find totalFrames or similar
                m = re.findall(r'(\w+Frames|\w+Duration|\w+Sec)\s*[:=]\s*([0-9\.]+)', content)
                print(f"  timing.ts key constants: {m[:6]}")
        
        # 5. Scene topics overview
        print("  Scene Breakdown:")
        for idx, (title, line_count, word_count) in enumerate(scenes_info):
            sc_dur = f"{scene_durations[idx]:.1f}s" if idx < len(scene_durations) else "N/A"
            print(f"    Scene {idx+1}: {title} | Lines: {line_count} | Words: {word_count} | Duration: {sc_dur}")

if __name__ == "__main__":
    inspect_all()
