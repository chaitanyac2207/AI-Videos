# -*- coding: utf-8 -*-
import re

with open("src/AICourseV3/scenes/all.tsx", "r", encoding="utf-8") as f:
    text = f.read()

for i in range(1, 11):
    sn = f"C{i:02d}"
    pat = rf"export const {sn}: React\.FC<P> = \({{ dur \}}\) => \{{(.*?)(?=export const|\Z)"
    m = re.search(pat, text, re.DOTALL)
    if not m:
        continue
    body = m.group(1)
    
    code_m = re.search(r"const code = \[(.*?)\];", body, re.DOTALL)
    if not code_m:
        print(f"{sn}: No code array (Scene 1 is intro cards)")
        continue
        
    code_raw = code_m.group(1)
    # Match double quoted strings or single quoted strings
    lines = re.findall(r'"([^"\\]*(?:\\.[^"\\]*)*)"', code_raw)
    print(f"\n==================== {sn} CODE ({len(lines)} lines) ====================")
    for idx, l in enumerate(lines):
        print(f"Line {idx+1:2d}: {l}")

    term_m = re.search(r"term=\[\s*(.*?)\s*\]", body, re.DOTALL)
    if not term_m:
        term_m = re.search(r"const term.*?=\s*\[\s*(.*?)\s*\];", body, re.DOTALL)
    if term_m:
        print("  TERMINAL:")
        for t_line in re.findall(r't:\s*"([^"]*)"', term_m.group(1)):
            print(f"    {t_line}")
