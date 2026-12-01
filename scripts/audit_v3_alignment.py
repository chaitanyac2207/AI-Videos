# -*- coding: utf-8 -*-
import json
import re

with open("src/AICourseV3/script.te.json", "r", encoding="utf-8") as f:
    scenes_script = json.load(f)

with open("src/AICourseV3/scenes/all.tsx", "r", encoding="utf-8") as f:
    all_tsx = f.read()

# Let's inspect each scene C02 through C10
scene_names = [f"C{i:02d}" for i in range(2, 11)]

for s_idx, s_name in enumerate(scene_names):
    script_data = scenes_script[s_idx + 1] # C02 is index 1
    sid = script_data["id"]
    lines = script_data["lines"]
    
    # Extract code array for this scene from all.tsx
    # Find export const CXX: React.FC ...
    pat = rf"export const {s_name}: React\.FC<P> = \({{ dur \}}\) => \{{(.*?)(?=export const|\Z)"
    m = re.search(pat, all_tsx, re.DOTALL)
    if not m:
        print(f"Could not find {s_name} in all.tsx")
        continue
    body = m.group(1)
    
    # Extract code = [...]
    code_m = re.search(r"const code = \[(.*?)\];", body, re.DOTALL)
    if not code_m:
        print(f"{s_name}: No code array found")
        continue
    
    # parse code lines
    code_raw = code_m.group(1)
    code_lines = [c.strip().strip('"').strip("'") for c in re.findall(r'"([^"\\]*(?:\\.[^"\\]*)*)"', code_raw)]
    
    print(f"\n=======================================================")
    print(f"SCENE {s_name} ({sid}): {len(code_lines)} code lines, {len(lines)} script lines")
    print(f"=======================================================")
    
    print("CODE IN EDITOR (1-based gutter):")
    for idx, cl in enumerate(code_lines):
        print(f"  Line {idx+1:2d}: {cl}")
        
    print("\nSCRIPT LINES MENTIONING LINE NUMBERS:")
    for l_idx, sl in enumerate(lines):
        if re.search(r"(?:లైన్|line)", sl, flags=re.I):
            print(f"  Voice L[{l_idx:2d}]: {sl}")
            
    # Extract hl = [...]
    hl_m = re.search(r"hl=\[\s*(.*?)\s*\]", body, re.DOTALL)
    if hl_m:
        print("\nCURRENT HL HIGHLIGHTS IN ALL.TSX:")
        for h in re.finditer(r"\{\s*line:\s*(\d+),\s*from:\s*([^,]+),\s*to:\s*([^,]+)(?:,\s*color:[^,]+)?(?:,\s*trace:\s*(\"[^\"]*\"))?", hl_m.group(1)):
            line_idx = int(h.group(1))
            from_t = h.group(2).strip()
            to_t = h.group(3).strip()
            trace = h.group(4) or ""
            print(f"  Highlight array index {line_idx} (Gutter Line {line_idx+1}) from {from_t} to {to_t} -> Trace: {trace}")
