import json, re

with open('src/AICourseV3/script.te.json', 'r', encoding='utf-8') as f:
    scenes = json.load(f)

for s in scenes:
    for l_idx, line in enumerate(s['lines']):
        if 'print(x)' in line or 'print' in line.lower() and 'x' in line.lower():
            print(f"Scene {s['id']} Line {l_idx:02d}: {line}")
