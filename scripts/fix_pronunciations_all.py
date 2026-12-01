# -*- coding: utf-8 -*-
"""
Scan and fix pronunciation issues across all courses (Videos 1 to 16):
- VS Code / VS -> విఎస్ కోడ్
- live / Live -> లైవ్
- -5 -> మైనస్ 5
- big decimals -> 9.000 సంథింగ్
- vonti genta -> ఒకటి
"""
import glob
import json
import re

for c in range(1, 17):
    p = f"src/AICourseV{c}/script.te.json"
    try:
        with open(p, "r", encoding="utf-8") as f:
            data = json.load(f)
    except Exception as e:
        print(f"Skipping {p}: {e}")
        continue

    changed_count = 0
    for s in data:
        for i, line in enumerate(s.get("lines", [])):
            orig = line
            # 1. VS Code / VS
            line = re.sub(r"\bVS Code\b", "విఎస్ కోడ్", line)
            line = re.sub(r"\bVS code\b", "విఎస్ కోడ్", line)
            line = re.sub(r"\bVisual Studio Code \(VS Code\)", "విజువల్ స్టూడియో కోడ్", line)
            line = re.sub(r"\bvs code\b", "విఎస్ కోడ్", line, flags=re.I)
            # Ensure standalone VS referring to editor is replaced
            line = re.sub(r"\bVS\b(?=\s+లో|\s+ద్వారా|\s+editor)", "విఎస్ కోడ్", line)

            # 2. Live pronunciation (lyve)
            line = re.sub(r"\blive coding\b", "లైవ్ కోడింగ్", line, flags=re.I)
            line = re.sub(r"\blive execution\b", "లైవ్ ఎగ్జిక్యూషన్", line, flags=re.I)
            line = re.sub(r"\blive project\b", "లైవ్ ప్రాజెక్ట్", line, flags=re.I)
            line = re.sub(r"\blive mini-project\b", "లైవ్ మినీ ప్రాజెక్ట్", line, flags=re.I)
            line = re.sub(r"\blive గా\b", "లైవ్ గా", line, flags=re.I)
            line = re.sub(r"\bLive గా\b", "లైవ్ గా", line)
            line = re.sub(r"\bLive Hands-on\b", "లైవ్ హాండ్స్-ఆన్", line, flags=re.I)
            line = re.sub(r"\blive demo\b", "లైవ్ డెమో", line, flags=re.I)
            line = re.sub(r"\blive example\b", "లైవ్ ఎగ్జాంపుల్", line, flags=re.I)
            line = re.sub(r"\blive code\b", "లైవ్ కోడ్", line, flags=re.I)

            # 3. Negative numbers pronunciation
            line = re.sub(r"\b-5\b", "మైనస్ 5", line)
            line = re.sub(r"\b-10\b", "మైనస్ 10", line)
            line = re.sub(r"\b-1\b", "మైనస్ 1", line)

            # 4. Long numbers / decimals
            line = re.sub(r"9\.000000000\d+", "9.000 సంథింగ్", line)
            line = re.sub(r"0\.300000000\d+", "0.300 సంథింగ్", line)

            # 5. Vonti genta / standalone 1
            line = re.sub(r"వొంటి గంట", "ఒకటి", line)
            line = re.sub(r"వొంటిగంట", "ఒకటి", line)

            if line != orig:
                s["lines"][i] = line
                changed_count += 1

    if changed_count > 0:
        with open(p, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print(f"Video {c:02d}: Updated {changed_count} lines in {p}")
    else:
        print(f"Video {c:02d}: No changes needed")
