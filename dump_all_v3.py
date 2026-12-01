import json

with open("src/AICourseV3/script.te.json", "r", encoding="utf-8") as f:
    scenes = json.load(f)

for s in scenes:
    print(f"=== Scene {s['id']}: {s.get('title', '')} ({len(s['lines'])} lines) ===")
    for i, line in enumerate(s['lines']):
        print(f"[{i:02d}] {line}")
    print()
