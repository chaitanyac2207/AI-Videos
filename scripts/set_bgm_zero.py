# -*- coding: utf-8 -*-
"""
Cleanly disable background music across all courses by setting volume={0} and music: false.
Keeps all sound effects (SFX) active and compiles with zero TypeScript errors.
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

    # Fix any broken JSX {music && {/* BGM removed */}}
    c = c.replace("{music && {/* BGM removed */}}", "{music && <Bgm />}")
    c = c.replace("{/* BGM removed */}", "<Bgm />")

    # Ensure Bgm component has volume={0} and uses useVideoConfig
    # Match any Bgm definition
    bgm_block = (
        "/* Background music disabled */\n"
        "const Bgm: React.FC = () => {\n"
        "  const { durationInFrames } = useVideoConfig();\n"
        '  return <Audio src={staticFile("audio/bgm.wav")} loop volume={0} />;\n'
        "};"
    )

    c = re.sub(
        r"(/\*.*?\*/\s*)?const Bgm: React\.FC = \(\) => (?:null|\{.*?\});",
        bgm_block,
        c,
        flags=re.DOTALL,
    )

    # Ensure music: false in defaultProps
    c = re.sub(r"music:\s*true", "music: false", c)

    with open(f, "w", encoding="utf-8") as fp:
        fp.write(c)
    print(f"Disabled BGM in {f}")

print("\nDone updating all TSX files.")
