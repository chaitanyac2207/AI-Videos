# -*- coding: utf-8 -*-
import json
import re

num_map = [
    # decimals and floats first
    (r"\b0\.0428\b", "zero point zero four two eight"),
    (r"\b0\.001\b", "zero point zero zero one"),
    (r"\b0\.995\b", "zero point nine nine five"),
    (r"\b0\.0118\b", "zero point zero one one eight"),
    (r"\b0\.91\b", "zero point nine one"),
    (r"\b86\.50\b", "eighty six point five zero"),
    (r"\b3\.14\b", "three point one four"),
    (r"\b2\.50\b", "two point five zero"),
    (r"\b10\.00\b", "ten point zero zero"),
    (r"\b2\.5\b", "two point five"),
    (r"\b12\.5\b", "twelve point five"),
    (r"\b0\.90\b", "zero point nine zero"),
    (r"\b0\.1\b", "zero point one"),
    (r"\b0\.2\b", "zero point two"),
    (r"\b0\.3\b", "zero point three"),
    (r"\b1\.4\b", "one point four"),
    (r"\b1\.5\b", "one point five"),
    (r"\b1\.0\b", "one point zero"),
    (r"\b0\.01\b", "zero point zero one"),
    (r"\b0\.5\b", "zero point five"),
    (r"\b-99\.85\b", "minus ninety nine point eight five"),
    (r"\b-50\b", "minus fifty"),
    (r"\b-5\b", "minus five"),
    
    # Line numbers
    (r"\bLine 1\b", "Line one"),
    (r"\bLine 2\b", "Line two"),
    (r"\bLine 3\b", "Line three"),
    (r"\bLine 4\b", "Line four"),
    (r"\bLine 5\b", "Line five"),
    (r"\bLine 6\b", "Line six"),
    (r"\bLine 7\b", "Line seven"),
    (r"\bLine 8\b", "Line eight"),
    (r"\bLine 9\b", "Line nine"),
    (r"\bLine 10\b", "Line ten"),
    (r"\bLine 11\b", "Line eleven"),
    (r"\bLine 12\b", "Line twelve"),
    (r"\bLine 13\b", "Line thirteen"),
    (r"\bLine 14\b", "Line fourteen"),
    (r"\bLine 15\b", "Line fifteen"),
    (r"\bLine 16\b", "Line sixteen"),
    (r"\bLine 18\b", "Line eighteen"),
    (r"\bLine 19\b", "Line nineteen"),

    # Numbers with 'ni' or case markers
    (r"\b25\s*ని\b", "twenty five ni"),
    (r"\b25\s*కి\b", "twenty five ki"),
    (r"\b25\s*అనే\b", "twenty five ane"),
    (r"\b25\b", "twenty five"),
    (r"\b10000\b", "ten thousand"),
    (r"\b2300\b", "twenty three hundred"),
    (r"\b2000\b", "two thousand"),
    (r"\b1500\b", "fifteen hundred"),
    (r"\b1000\b", "thousand"),
    (r"\b800\b", "eight hundred"),
    (r"\b500\b", "five hundred"),
    (r"\b289\b", "two eighty nine"),
    (r"\b256\b", "two fifty six"),
    (r"\b128\b", "one twenty eight"),
    (r"\b100\b", "hundred"),
    (r"\b60\b", "sixty"),
    (r"\b50\b", "fifty"),
    (r"\b42\b", "forty two"),
    (r"\b32\b", "thirty two"),
    (r"\b22\b", "twenty two"),
    (r"\b20\b", "twenty"),
    (r"\b17\b", "seventeen"),
    (r"\b10\b", "ten"),
    (r"\b7\b", "seven"),
    (r"\b6\b", "six"),
    (r"\b5\b", "five"),
    (r"\b4\b", "four"),
    (r"\b3\b", "three"),
    (r"\b2\b", "two"),
    (r"\b1\b", "one"),
    (r"\b0\b", "zero"),
]

def to_english_voice(text):
    t = text
    for pat, rep in num_map:
        t = re.sub(pat, rep, t)
    return t

with open("src/AICourseV3/script.te.json", "r", encoding="utf-8") as f:
    scenes = json.load(f)

for s in scenes:
    sid = s["id"]
    for i, line in enumerate(s["lines"]):
        v_line = to_english_voice(line)
        if v_line != line:
            print(f"[{sid}_{i:02d}] SUBTITLE: {line}")
            print(f"       VOICE:    {v_line}")
            print()
