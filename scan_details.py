import json, re

print("--- SCANNING V4 TO V10 FOR JARGON ---")
for v in [4, 5, 6, 7, 8, 9, 10]:
    path = f"src/AICourseV{v}/script.te.json"
    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)
    for sc in data:
        sid = sc["id"]
        for idx, line in enumerate(sc["lines"]):
            if v < 7 and re.search(r'\bobject\b', line, re.I):
                print(f"V{v} {sid}:{idx} - object -> {line}")
            if re.search(r'\bpep\b', line, re.I):
                print(f"V{v} {sid}:{idx} - PEP -> {line}")
