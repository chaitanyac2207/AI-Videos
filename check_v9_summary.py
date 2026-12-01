import json

with open("public/audio/course9/timing.json", "r", encoding="utf-8") as f:
    data = json.load(f)

print("voiceReady:", data.get("voiceReady"))
total_sec = 0.0
for s in data["scenes"]:
    sec = sum(s["lines"])
    total_sec += sec
    print(f"{s['id']}: {len(s['lines'])} lines, {sec:.1f}s ({sec/60:.2f} mins)")

print(f"\nTotal: {total_sec:.1f}s = {total_sec/60:.2f} mins of pure voiceover")
