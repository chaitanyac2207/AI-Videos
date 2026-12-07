# -*- coding: utf-8 -*-
"""Packages Video 6 (AICourseV6 + public/audio/course6 + build scripts) into AICourseV6_remotion_files.zip."""
import os
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

zip_name = "AICourseV6_remotion_files.zip"
files_to_add = []
for folder in ["src/AICourseV6", "public/audio/course6"]:
    if os.path.exists(folder):
        for root, _, fs in os.walk(folder):
            for f in fs:
                files_to_add.append(os.path.join(root, f))

for extra in ["scripts/build_script_v6.py", "scripts/make_voice_course6.py", "scripts/package_v6.py"]:
    if os.path.exists(extra):
        files_to_add.append(extra)

with zipfile.ZipFile(zip_name, "w", zipfile.ZIP_DEFLATED) as zf:
    for f in sorted(files_to_add):
        zf.write(f, arcname=f.replace("\\", "/"))

size_mb = os.path.getsize(zip_name) / (1024 * 1024)
print(f"Packaged {zip_name} ({len(files_to_add)} files, {size_mb:.2f} MB)")
