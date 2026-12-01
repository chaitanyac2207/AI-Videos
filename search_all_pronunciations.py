import json, re

print("=== CHECKING STANDALONE 1 ACROSS ALL VIDEOS ===")
for v in range(3, 11):
    path = f"src/AICourseV{v}/script.te.json"
    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)
    matches = []
    for sc in data:
        sid = sc["id"]
        for idx, line in enumerate(sc["lines"]):
            # Find 1 where it's isolated (not 10, 11, 21, 100, etc.)
            # Match 1 preceded by non-digit and followed by non-digit
            if re.search(r'(?<!\d)1(?!\d|\.\d)', line):
                matches.append((sid, idx, line))
    print(f"Video {v}: {len(matches)} occurrences of standalone '1'")
    for sid, idx, line in matches:
        print(f"  V{v} {sid}:{idx}: {line}")
