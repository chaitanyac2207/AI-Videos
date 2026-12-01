import json
import os
import glob
import re

def get_comp_info(src_dir):
    info = {"name": src_dir, "scenes": 0, "total_lines": 0, "duration_sec": 0, "duration_frames": 0, "topics": []}
    
    # Check script.te.json
    script_path = os.path.join(src_dir, "script.te.json")
    if os.path.exists(script_path):
        with open(script_path, "r", encoding="utf-8") as f:
            data = json.load(f)
            info["scenes"] = len(data)
            total_lines = 0
            for item in data:
                info["topics"].append(item.get("title", ""))
                lines = item.get("lines", [])
                total_lines += len(lines)
            info["total_lines"] = total_lines

    # Check index.ts or Composition file
    index_files = [os.path.join(src_dir, f) for f in os.listdir(src_dir) if f.endswith(".tsx") or f.endswith(".ts")]
    for fpath in index_files:
        with open(fpath, "r", encoding="utf-8") as f:
            content = f.read()
            # look for durationInFrames
            match = re.search(r'durationInFrames=\{([^}]+)\}', content)
            if match:
                info["duration_in_frames_raw"] = match.group(1)
            # look for Composition declaration
            match_comp = re.search(r'<Composition\s+id="([^"]+)"', content)
            if match_comp:
                info["comp_id"] = match_comp.group(1)

    return info

def inspect_all():
    dirs = [
        "src/AIRoadmap",
        "src/AICourseV1",
        "src/AICourseV2",
        "src/AICourseV3",
        "src/AICourseV4",
        "src/AICourseV5",
        "src/AICourseV6",
        "src/AICourseV7",
        "src/AICourseV8",
        "src/AICourseV9",
        "src/AICourseV10"
    ]
    
    for d in dirs:
        info = get_comp_info(d)
        print(f"=== {d} ===")
        print(f"  Comp ID: {info.get('comp_id')}")
        print(f"  DurationInFrames Expression: {info.get('duration_in_frames_raw')}")
        print(f"  Scenes Count: {info['scenes']}")
        print(f"  Total Narration Lines: {info['total_lines']}")
        print(f"  Scene Topics: {info['topics'][:4]}... ({len(info['topics'])} total)")
        
        # Audio check
        # determine course num
        m = re.search(r'V(\d+)', d)
        course_num = m.group(1) if m else None
        if course_num:
            timing_json_path = f"public/audio/course{course_num}/timing.json"
            if os.path.exists(timing_json_path):
                with open(timing_json_path, "r", encoding="utf-8") as f:
                    tj = json.load(f)
                    total_audio_sec = sum(tj.values()) if isinstance(tj, dict) else 0
                    print(f"  Audio Timing: {len(tj)} files, {total_audio_sec:.1f}s = {total_audio_sec/60:.2f} minutes")
            else:
                # check individual mp3 files in public/audio/course{num}
                c_dir = f"public/audio/course{course_num}"
                if os.path.exists(c_dir):
                    mp3s = glob.glob(f"{c_dir}/*.mp3")
                    print(f"  Audio files: {len(mp3s)} mp3s in {c_dir} (no timing.json)")
        elif "Roadmap" in d:
            timing_json = "public/audio/durations.json"
            if os.path.exists(timing_json):
                with open(timing_json, "r", encoding="utf-8") as f:
                    tj = json.load(f)
                    print(f"  Roadmap durations.json: {tj}")
            vo_dir = "public/audio/vo"
            if os.path.exists(vo_dir):
                mp3s = glob.glob(f"{vo_dir}/*.mp3")
                print(f"  Roadmap VO mp3s: {len(mp3s)}")

if __name__ == "__main__":
    inspect_all()
