import json
import re

with open("src/AICourseV15/script.te.json", "r", encoding="utf-8") as f:
    scenes = json.load(f)

forbidden = ["complete beginner", "beginner to advanced", "interview", "vonti genta", "వొంటి గంట"]
errors = []

for s in scenes:
    for i, line in enumerate(s["lines"]):
        for fb in forbidden:
            if fb in line.lower():
                errors.append(f"Forbidden word '{fb}' in {s['id']}_{i:02d}: {line}")
        # Check standalone '1'
        if re.search(r'(?<![0-9a-zA-Z])1(?![0-9a-zA-Z])', line):
            errors.append(f"Standalone '1' in {s['id']}_{i:02d}: {line}")

if errors:
    print(f"FOUND {len(errors)} ERRORS:")
    for e in errors:
        print(" -", e)
else:
    print("AUDIT PASSED! 0 forbidden words, 0 standalone '1's found.")
