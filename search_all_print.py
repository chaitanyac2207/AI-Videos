import json

with open('src/AICourseV3/script.te.json', 'r', encoding='utf-8') as f:
    scenes = json.load(f)

for s in scenes:
    for i, l in enumerate(s['lines']):
        if 'print' in l or 'x' in l:
            print(f"{s['id']}_{i:02d}: {l}")
