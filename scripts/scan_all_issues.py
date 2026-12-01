# -*- coding: utf-8 -*-
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

pattern = r"(?:లైన్\s*(?:\d+|ఒకటి|రెండు|మూడు|నాలుగు|నాల్గవ|ఐదు|ఆరు|ఏడు|ఎనిమిది|తొమ్మిది|పది|1|2|3|4|5|6|7|8|9|10)|(?:మొదటి|రెండవ|మూడవ|నాల్గవ|ఐదవ|ఆరవ|ఏడవ|ఎనిమిదవ|తొమ్మిదవ|పదవ|పదకొండవ|పన్నెండవ|పదమూడవ|పద్నాలుగవ|పదిహేనవ|పదహారవ|పదిహేడవ|పద్దెనిమిదవ|పంతొమ్మిదవ|ఇరవై|ఇరవై ఒకటవ)\s*లైన్|line\s*\d+)"

for c in range(1, 17):
    p = f"src/AICourseV{c}/script.te.json"
    if not os.path.exists(p):
        continue

    with open(p, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    line_mentions = []
    for s_idx, s in enumerate(scenes):
        sid = s.get("id", f"s{s_idx}")
        for l_idx, line in enumerate(s.get("lines", [])):
            matches = re.findall(pattern, line, flags=re.I)
            if matches:
                line_mentions.append((sid, l_idx, matches, line))

    if line_mentions:
        print(f"\nVIDEO {c} has {len(line_mentions)} lines mentioning line numbers:")
        for sid, l_idx, matches, line in line_mentions:
            print(f"  {sid}[{l_idx}]: {matches} -> {line}")
