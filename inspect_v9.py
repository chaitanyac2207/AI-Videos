import json

with open("src/AICourseV9/script.te.json", encoding="utf-8") as f:
    scenes = json.load(f)

tot_lines = sum(len(s['lines']) for s in scenes)
tot_words = sum(sum(len(l.split()) for l in s['lines']) for s in scenes)
print(f"Current AICourseV9 has {len(scenes)} scenes, {tot_lines} lines, {tot_words} words.")

for s in scenes:
    words = sum(len(l.split()) for l in s['lines'])
    print(f"=== {s['id']}: {s.get('title')} ({len(s['lines'])} lines, {words} words) ===")
    for i, l in enumerate(s['lines']):
        print(f"  [{i:02d}] {l}")
    print()
