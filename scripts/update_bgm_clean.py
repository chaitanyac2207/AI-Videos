# -*- coding: utf-8 -*-
"""
Update Bgm to call useVideoConfig() and return null so no unused variable errors occur.
"""
import glob
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

files = sorted(glob.glob("src/AICourse*/*.tsx"))

target = (
    "/* Background music disabled */\n"
    "const Bgm: React.FC = () => {\n"
    "  useVideoConfig();\n"
    "  return null;\n"
    "};"
)

for f in files:
    with open(f, "r", encoding="utf-8") as fp:
        c = fp.read()

    if "const Bgm: React.FC = () => null;" in c:
        c = c.replace("const Bgm: React.FC = () => null;", target)
        with open(f, "w", encoding="utf-8") as fp:
            fp.write(c)
        print(f"Updated Bgm in {f}")

print("\nDone!")
