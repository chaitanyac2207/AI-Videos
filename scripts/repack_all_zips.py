# -*- coding: utf-8 -*-
"""
Repack all 16 ZIP packages after removing background music.
"""
import glob
import os
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

def repack_zip(c_num):
    zip_name = f"AICourseV{c_num}_remotion_files.zip"
    files_to_add = []
    src_dir = f"src/AICourseV{c_num}"
    if os.path.exists(src_dir):
        for root, _, fs in os.walk(src_dir):
            for f in fs:
                files_to_add.append(os.path.join(root, f))

    pub_dir = f"public/audio/course{c_num}"
    if os.path.exists(pub_dir):
        for root, _, fs in os.walk(pub_dir):
            for f in fs:
                files_to_add.append(os.path.join(root, f))

    for sc in [f"scripts/build_script_v{c_num}.py", f"scripts/make_voice_course{c_num}.py", f"scripts/package_v{c_num}.py"]:
        if os.path.exists(sc):
            files_to_add.append(sc)

    with zipfile.ZipFile(zip_name, "w", zipfile.ZIP_DEFLATED) as zipf:
        for f in sorted(files_to_add):
            arcname = f.replace("\\", "/")
            zipf.write(f, arcname=arcname)
    print(f"  [ZIP] Packaged {zip_name} ({len(files_to_add)} files, {os.path.getsize(zip_name)/(1024*1024):.2f} MB)")

print("Repacking all 16 ZIP archives...")
for c in range(1, 17):
    repack_zip(c)

print("\nDone repacking all 16 ZIPs!")
