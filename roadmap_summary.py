import json
import os
import glob

def calculate_stats():
    configs = [
        ("AIRoadmap", "src/AIRoadmap", "public/audio/durations.json"),
        ("AICourseV1", "src/AICourseV1", "public/audio/course1/durations.json"),
        ("AICourseV2", "src/AICourseV2", "public/audio/course2/durations.json"),
        ("AICourseV3", "src/AICourseV3", "public/audio/course3/durations.json"),
        ("AICourseV4", "src/AICourseV4", "public/audio/course4/timing.json"),
        ("AICourseV5", "src/AICourseV5", "public/audio/course5/timing.json"),
        ("AICourseV6", "src/AICourseV6", "public/audio/course6/timing.json"),
        ("AICourseV7", "src/AICourseV7", "public/audio/course7/timing.json"),
        ("AICourseV8", "src/AICourseV8", "public/audio/course8/timing.json"),
        ("AICourseV9", "src/AICourseV9", "public/audio/course9/timing.json"),
        ("AICourseV10", "src/AICourseV10", "public/audio/course10/timing.json"),
    ]

    results = []

    for name, src_dir, timing_file in configs:
        script_file = os.path.join(src_dir, "script.te.json")
        scenes = []
        total_lines = 0
        total_words = 0
        if os.path.exists(script_file):
            with open(script_file, "r", encoding="utf-8") as f:
                sdata = json.load(f)
                for sc in sdata:
                    lines = sc.get("lines", [])
                    total_lines += len(lines)
                    words = sum(len(l.split()) for l in lines)
                    total_words += words
                    scenes.append({
                        "id": sc.get("id"),
                        "title": sc.get("title"),
                        "line_count": len(lines),
                        "word_count": words,
                        "lines": lines
                    })
        
        # Timing
        total_sec = 0.0
        scene_times = []
        if os.path.exists(timing_file):
            with open(timing_file, "r", encoding="utf-8") as f:
                tdata = json.load(f)
                raw_scenes = tdata.get("scenes", [])
                for item in raw_scenes:
                    if isinstance(item, (int, float)):
                        scene_times.append(float(item))
                    elif isinstance(item, dict) and "lines" in item:
                        scene_times.append(float(sum(item["lines"])))
                    elif isinstance(item, list):
                        scene_times.append(float(sum(item)))
                total_sec = sum(scene_times)

        results.append({
            "name": name,
            "scene_count": len(scenes),
            "line_count": total_lines,
            "word_count": total_words,
            "total_sec": total_sec,
            "total_min": total_sec / 60.0,
            "scenes": scenes,
            "scene_times": scene_times
        })

    return results

if __name__ == "__main__":
    res = calculate_stats()
    print("=" * 80)
    print(f"{'Video':<12} | {'Scenes':<7} | {'Lines':<6} | {'Words':<6} | {'Duration (s)':<12} | {'Duration (m)':<12}")
    print("-" * 80)
    for r in res:
        print(f"{r['name']:<12} | {r['scene_count']:<7} | {r['line_count']:<6} | {r['word_count']:<6} | {r['total_sec']:<12.1f} | {r['total_min']:<12.2f}")
    print("=" * 80)
