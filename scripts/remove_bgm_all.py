# -*- coding: utf-8 -*-
"""
Remove background music across all AI Course videos (Videos 1 to 16).
Keeps all sound effects (SFX: whoosh, pop, chime, click) 100% intact.
"""
import glob
import os
import re
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

files = sorted(glob.glob("src/AICourse*/*.tsx"))
bgm_regex = re.compile(r"const Bgm: React\.FC = \(\) => \{.*?\};", re.DOTALL)

for f in files:
    with open(f, "r", encoding="utf-8") as fp:
        content = fp.read()

    changed = False

    # Replace Bgm implementation to return null
    if bgm_regex.search(content):
        content = bgm_regex.sub("const Bgm: React.FC = () => null;", content)
        changed = True

    # In AICourseV1, remove <Bgm />
    if "<Bgm />" in content:
        content = content.replace("<Bgm />", "{/* BGM removed */}")
        changed = True

    # Set music: false in defaultProps
    if "music: true" in content:
        content = content.replace("music: true", "music: false")
        changed = True

    if changed:
        with open(f, "w", encoding="utf-8") as fp:
            fp.write(content)
        print(f"Removed BGM from {f}")

# Repack all zip archives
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

print("\nRepacking all 16 ZIP packages...")
for c in range(1, 17):
    repack_zip(c)

print("\nALL BACKGROUND MUSIC REMOVED ACROSS ALL 16 VIDEOS!")
print("ALL SOUND EFFECTS (SFX) REMAIN ACTIVE AND UNTOUCHED.")
