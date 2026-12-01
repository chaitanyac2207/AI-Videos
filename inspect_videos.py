import json
import os
import glob

def analyze():
    # Check public/audio
    audio_dirs = sorted(glob.glob("public/audio/*"))
    print("=== Audio Dirs ===")
    for ad in audio_dirs:
        timing_files = glob.glob(f"{ad}/*timing*.json")
        mp3s = glob.glob(f"{ad}/**/*.mp3", recursive=True) + glob.glob(f"{ad}/*.mp3")
        print(f"Directory: {ad} | MP3 count: {len(mp3s)} | Timing files: {timing_files}")

    print("\n=== Video Components Analysis ===")
    src_dirs = [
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

    for sd in src_dirs:
        if not os.path.exists(sd):
            continue
        print(f"\n----------------------------------------")
        print(f"Inspecting {sd}:")
        files = os.listdir(sd)
        
        # Look for index.ts or Root / Comp file
        root_files = [f for f in files if f.endswith(".tsx") or f.endswith(".ts")]
        
        # Look for script files
        script_files = [f for f in files if "script" in f.lower() and f.endswith(".json")]
        for sf in script_files:
            try:
                with open(os.path.join(sd, sf), "r", encoding="utf-8") as f:
                    sdata = json.load(f)
                    if isinstance(sdata, list):
                        print(f"  Script {sf}: {len(sdata)} items/lines")
                        # check sample fields
                        if sdata:
                            print(f"    Sample item keys: {list(sdata[0].keys())}")
                    elif isinstance(sdata, dict):
                        print(f"  Script {sf}: dict with keys: {list(sdata.keys())}")
            except Exception as e:
                print(f"  Script {sf} error reading: {e}")
        
        # Look for timing files
        timing_files = [f for f in files if "timing" in f.lower()]
        for tf in timing_files:
            try:
                full_tf = os.path.join(sd, tf)
                if tf.endswith(".json"):
                    with open(full_tf, "r", encoding="utf-8") as f:
                        tdata = json.load(f)
                        total_sec = sum(tdata.values()) if isinstance(tdata, dict) and all(isinstance(v, (int, float)) for v in tdata.values()) else 0
                        print(f"  Timing {tf}: {len(tdata)} entries, total approx: {total_sec:.1f}s ({total_sec/60:.2f}m)")
                elif tf.endswith(".ts"):
                    with open(full_tf, "r", encoding="utf-8") as f:
                        lines = f.readlines()
                        print(f"  Timing {tf}: {len(lines)} lines of code")
            except Exception as e:
                print(f"  Timing {tf} error: {e}")

if __name__ == "__main__":
    analyze()
