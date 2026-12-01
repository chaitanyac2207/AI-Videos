# -*- coding: utf-8 -*-
"""
Fix JSX in all AICourseV*.tsx:
Change '{music && {/* BGM removed */}}' -> '{music && <Bgm />}'
Change '{/* BGM removed */}' in AICourseV1 -> '<Bgm />'
Ensure Bgm returns null and music: false in defaultProps.
"""
import glob
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

files = sorted(glob.glob("src/AICourse*/*.tsx"))

for f in files:
    with open(f, "r", encoding="utf-8") as fp:
        c = fp.read()

    changed = False

    # Fix broken JSX
    if "{music && {/* BGM removed */}}" in c:
        c = c.replace("{music && {/* BGM removed */}}", "{music && <Bgm />}")
        changed = True

    if "{/* BGM removed */}" in c:
        c = c.replace("{/* BGM removed */}", "<Bgm />")
        changed = True

    # Ensure Bgm returns null
    # If Bgm uses useVideoConfig, avoid unused variable
    bgm_def = "/* Background music disabled */\nconst Bgm: React.FC = () => null;"
    if "const Bgm: React.FC = () =>" in c:
        c = re.sub(r"const Bgm: React\.FC = \(\) => \{.*?\};", bgm_def, c, flags=re.DOTALL)
        c = re.sub(r"const Bgm: React\.FC = \(\) => null;", bgm_def, c)
        changed = True

    # Ensure music is false in defaultProps
    if "music: true" in c:
        c = c.replace("music: true", "music: false")
        changed = True

    if changed:
        with open(f, "w", encoding="utf-8") as fp:
            fp.write(c)
        print(f"Fixed {f}")

print("\nDone fixing JSX!")
