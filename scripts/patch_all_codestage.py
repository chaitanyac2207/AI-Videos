# -*- coding: utf-8 -*-
"""
Patch CodeStage in all course lesson.tsx files:
1. Update available height and maxVis calculation
2. Smooth auto-scroll keeping active line 2-3 lines above banner
3. Add paddingBottom: 60 to prevent any code overlapping behind the banner
"""
import glob
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

files = glob.glob("src/AICourseV*/lesson.tsx")
print(f"Found {len(files)} lesson.tsx files to check/patch")

for f in files:
    with open(f, "r", encoding="utf-8") as fp:
        content = fp.read()
    
    # Check if CodeStage exists
    if "export const CodeStage" not in content:
        continue

    # 1. Update defaults: h = 590, fs = 23, lh = 36
    content = re.sub(
        r"w = 1700, h = 580, fs = 24, lh = 38",
        r"w = 1700, h = 590, fs = 23, lh = 36",
        content
    )

    # 2. Update maxVis and scrolling logic
    old_logic = r"const maxVis = Math\.floor\(\(h - 46 - 48 - 24\) / lh\);.*?const off = offLines \* lh;"
    new_logic = """const bannerH = 48;
  const titleBarH = 46;
  const tabH = 44;
  const padH = 20;
  const availH = h - titleBarH - tabH - bannerH - padH;
  const maxVis = Math.max(1, Math.floor(availH / lh));
  const act = hl.filter((x) => f >= x.from && f < x.to);
  const pos = act.length ? rows.findIndex((r) => r.idx === act[0].line) : -1;
  let offLines = 0;
  if (pos >= 0) {
    const targetPos = Math.max(0, maxVis - 3);
    if (pos > targetPos) {
      offLines = pos - targetPos;
    }
  }
  const maxScroll = Math.max(0, rows.length - maxVis + 2);
  offLines = Math.max(0, Math.min(offLines, maxScroll));
  const off = offLines * lh;"""

    content = re.sub(old_logic, new_logic, content, flags=re.DOTALL)

    # 3. Add paddingBottom: 60
    content = re.sub(
        r'<div style=\{\{ transform: `translateY\(\$\{-off\}px\)\` \}\}>',
        r'<div style={{ transform: `translateY(${-off}px)`, paddingBottom: 60, transition: "transform 0.25s ease" }}>',
        content
    )

    with open(f, "w", encoding="utf-8") as fp:
        fp.write(content)
    print(f"Patched {f}")

print("All CodeStage components updated successfully!")
