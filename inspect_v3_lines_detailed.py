import json, re

with open("src/AICourseV3/script.te.json", "r", encoding="utf-8") as f:
    scenes = json.load(f)

print("=== CHECKING SCRIPT LINES FOR RAW SYNTAX, FORBIDDEN WORDS, & AUDIO RISKS ===")
for s in scenes:
    for i, line in enumerate(s['lines']):
        flags = []
        if re.search(r'print\(', line):
            flags.append("raw_print")
        if re.search(r':\*|:\s*\*|\*=', line):
            flags.append("asterisk_risk")
        if re.search(r'\b(interview|interviews|interviewers|interviewees)\b', line, re.IGNORECASE):
            flags.append("interview_dialogue")
        if re.search(r'beginner to advanced|basic నుండి deep advanced', line, re.IGNORECASE):
            flags.append("beginner_to_advanced")
        if re.search(r'[=<>!/]{2,}|[/*%^&|]{2,}', line):
            flags.append("raw_operators")
        if re.search(r'\b(type|id|bool|int|float|str)\(\)', line):
            flags.append("raw_func_parens")
        if re.search(r':\s*[a-zA-Z0-9_]+\s*=', line):
            flags.append("colon_code_risk")
        if flags:
            print(f"[{s['id']}_{i:02d}] ({', '.join(flags)}):")
            print(f"   {line}\n")
