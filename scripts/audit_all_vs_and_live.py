# -*- coding: utf-8 -*-
import json
import glob
import re

print("=" * 60)
print("AUDITING 'VS/VERSUS' AND 'LIVE/LEAVE' IN ALL 16 COURSES")
print("=" * 60)

for c in range(1, 17):
    p = f"src/AICourseV{c}/script.te.json"
    try:
        with open(p, "r", encoding="utf-8") as f:
            scenes = json.load(f)
    except Exception as e:
        continue
    
    vs_items = []
    live_items = []
    
    for s_idx, s in enumerate(scenes):
        sid = s.get("id", f"s{s_idx}")
        for l_idx, line in enumerate(s.get("lines", [])):
            # Check VS / versus
            if re.search(r"\b(?:VS Code|VS code|vs code|VS|vs|versus)\b", line, re.I):
                vs_items.append((sid, l_idx, line))
            # Check live
            if re.search(r"\blive\b", line, re.I):
                live_items.append((sid, l_idx, line))

    if vs_items or live_items:
        print(f"\nVIDEO {c}:")
        if vs_items:
            print(f"  [VS/VERSUS: {len(vs_items)} occurrences]")
            for sid, l_idx, line in vs_items:
                print(f"    {sid}[{l_idx}]: {line}")
        if live_items:
            print(f"  [LIVE: {len(live_items)} occurrences]")
            for sid, l_idx, line in live_items:
                print(f"    {sid}[{l_idx}]: {line}")
