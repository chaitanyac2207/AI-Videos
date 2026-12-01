import json, os, re

def fix_v4():
    path = "src/AICourseV4/script.te.json"
    if not os.path.exists(path): return
    with open(path, "r", encoding="utf-8") as f: data = json.load(f)
    for sc in data:
        for i, line in enumerate(sc["lines"]):
            # Fix negative numbers
            line = line.replace("-1", "మైనస్ ఒకటి")
            line = line.replace("-2", "మైనస్ రెండు")
            # Fix standalone 1
            line = line.replace("age + 1", "age plus one")
            line = line.replace("Y is at 1", "Y is at index one")
            line = line.replace("0, 1, 2, 3 indexes", "0, 1, 2, 3 indexes")
            line = line.replace("1. input() function", "మొదటిది: input function")
            line = line.replace("Task 1:", "టాస్క్ ఒకటి:")
            sc["lines"][i] = line
    with open(path, "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False, indent=2)
    print("Fixed V4")

def fix_v5():
    path = "src/AICourseV5/script.te.json"
    if not os.path.exists(path): return
    with open(path, "r", encoding="utf-8") as f: data = json.load(f)
    for sc in data:
        for i, line in enumerate(sc["lines"]):
            line = line.replace("Task 1:", "టాస్క్ ఒకటి:")
            sc["lines"][i] = line
    with open(path, "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False, indent=2)
    print("Fixed V5")

def fix_v6():
    path = "src/AICourseV6/script.te.json"
    if not os.path.exists(path): return
    with open(path, "r", encoding="utf-8") as f: data = json.load(f)
    for sc in data:
        for i, line in enumerate(sc["lines"]):
            line = line.replace("range(5, 0, -1)", "range of 5, 0, మైనస్ 1")
            line = line.replace("step -1", "step మైనస్ ఒకటి")
            line = line.replace("Rule 1:", "రూల్ ఒకటి:")
            line = line.replace("Mistake 1:", "మిస్టేక్ ఒకటి:")
            line = line.replace("Task 1:", "టాస్క్ ఒకటి:")
            sc["lines"][i] = line
    with open(path, "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False, indent=2)
    print("Fixed V6")

def fix_v7():
    path = "src/AICourseV7/script.te.json"
    if not os.path.exists(path): return
    with open(path, "r", encoding="utf-8") as f: data = json.load(f)
    for sc in data:
        for i, line in enumerate(sc["lines"]):
            line = line.replace("students[-1]", "students of minus one")
            line = line.replace("students[1]", "students of one")
            line = line.replace("students.insert(1, 'Vikas')", "students dot insert of one, Vikas")
            line = line.replace("students[1:3]", "students of 1 to 3")
            line = line.replace("Task 1:", "టాస్క్ ఒకటి:")
            sc["lines"][i] = line
    with open(path, "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False, indent=2)
    print("Fixed V7")

def fix_v8():
    path = "src/AICourseV8/script.te.json"
    if not os.path.exists(path): return
    with open(path, "r", encoding="utf-8") as f: data = json.load(f)
    for sc in data:
        for i, line in enumerate(sc["lines"]):
            line = line.replace("Step 1:", "స్టెప్ ఒకటి:")
            line = line.replace("1 నుండి 4 వరకు", "ఒకటి నుండి నాలుగు వరకు")
            line = line.replace("ఛాయిస్ 1", "ఛాయిస్ ఒకటి")
            line = line.replace("Task 1:", "టాస్క్ ఒకటి:")
            sc["lines"][i] = line
    with open(path, "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False, indent=2)
    print("Fixed V8")

def fix_v9():
    path = "src/AICourseV9/script.te.json"
    if not os.path.exists(path): return
    with open(path, "r", encoding="utf-8") as f: data = json.load(f)
    for sc in data:
        for i, line in enumerate(sc["lines"]):
            line = line.replace("PEP 8 standard ప్రకారం", "Python official coding style guide అయిన PEP 8 ప్రకారం")
            line = line.replace("car1.speed = -50", "car1.speed equals minus 50")
            line = line.replace("plus equals 1", "plus equals one")
            line = line.replace("Mistake 1:", "మిస్టేక్ ఒకటి:")
            line = line.replace("Task 1:", "టాస్క్ ఒకటి:")
            sc["lines"][i] = line
    with open(path, "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False, indent=2)
    print("Fixed V9")

def fix_v10():
    path = "src/AICourseV10/script.te.json"
    if not os.path.exists(path): return
    with open(path, "r", encoding="utf-8") as f: data = json.load(f)
    for sc in data:
        for i, line in enumerate(sc["lines"]):
            line = line.replace("randint 1 comma 10", "randint one comma ten")
            line = line.replace("Mistake 1:", "మిస్టేక్ ఒకటి:")
            line = line.replace("Task 1:", "టాస్క్ ఒకటి:")
            line = line.replace("Task 2:", "టాస్క్ రెండు:")
            sc["lines"][i] = line
    with open(path, "w", encoding="utf-8") as f: json.dump(data, f, ensure_ascii=False, indent=2)
    print("Fixed V10")

fix_v4()
fix_v5()
fix_v6()
fix_v7()
fix_v8()
fix_v9()
fix_v10()
print("All videos 4-10 script updates applied!")
