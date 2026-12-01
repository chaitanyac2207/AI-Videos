import json, re, os

videos = [3, 4, 5, 6, 7, 8, 9, 10]

print("=== SCANNING FOR VOCABULARY & PRONUNCIATION ISSUES ===")

for v in videos:
    script_path = f"src/AICourseV{v}/script.te.json"
    if not os.path.exists(script_path):
        print(f"File not found: {script_path}")
        continue
    
    with open(script_path, "r", encoding="utf-8") as f:
        scenes = json.load(f)
        
    for sc in scenes:
        sid = sc["id"]
        for idx, line in enumerate(sc["lines"]):
            # Check 1: Jargon - object, PEP
            # Note: For V7 (OOP), 'object' is taught, but PEP or unintroduced jargon is still relevant.
            # In V3, V4, V5, V6: 'object' should definitely not be used without explanation!
            if v < 7 and re.search(r'\bobject\b', line, re.I):
                print(f"[V{v} {sid}:{idx}] JARGON 'object': {line}")
            if re.search(r'\bpep\b', line, re.I):
                print(f"[V{v} {sid}:{idx}] JARGON 'PEP': {line}")
                
            # Check 2: Negative numbers (e.g. -5, -1)
            # Match negative numbers like -5, -1, -10 not surrounded by letters
            if re.search(r'(?<!\w)-\d+', line):
                print(f"[V{v} {sid}:{idx}] NEGATIVE NUMBER: {line}")
                
            # Check 3: Standalone '1' that triggers 'vonti ganta'
            # Look for 1 standing alone, e.g. " 1 ", " 1,", " 1.", or at start/end
            if re.search(r'(?<!\w)1(?!\w|\.\d)', line):
                print(f"[V{v} {sid}:{idx}] NUMBER '1' (vonti ganta risk): {line}")
                
            # Check 4: Big decimals / floating point numbers like 9.00000000016
            if re.search(r'\d+\.\d{4,}', line):
                print(f"[V{v} {sid}:{idx}] BIG DECIMAL: {line}")
