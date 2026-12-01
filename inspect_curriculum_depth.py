import json
import os

courses = [
    ("AIRoadmap", "src/AIRoadmap"),
    ("AICourseV1", "src/AICourseV1"),
    ("AICourseV2", "src/AICourseV2"),
    ("AICourseV3", "src/AICourseV3"),
    ("AICourseV4", "src/AICourseV4"),
    ("AICourseV5", "src/AICourseV5"),
    ("AICourseV6", "src/AICourseV6"),
    ("AICourseV7", "src/AICourseV7"),
    ("AICourseV8", "src/AICourseV8"),
    ("AICourseV9", "src/AICourseV9"),
    ("AICourseV10", "src/AICourseV10"),
]

for name, sdir in courses:
    sfile = os.path.join(sdir, "script.te.json")
    print(f"\n==================================================")
    print(f"COURSE: {name}")
    if os.path.exists(sfile):
        with open(sfile, "r", encoding="utf-8") as f:
            data = json.load(f)
            for sc in data:
                title = sc.get("title", "")
                lines = sc.get("lines", [])
                print(f"  [{sc.get('id')}] {title}")
                # print first 2 lines and last line as sample
                if lines:
                    print(f"      Start: {lines[0][:90]}")
                    if len(lines) > 2:
                        print(f"      Mid  : {lines[len(lines)//2][:90]}")
                    print(f"      End  : {lines[-1][:90]}")
