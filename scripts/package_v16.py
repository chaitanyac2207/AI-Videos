import os
import zipfile

output_zip = "AICourseV16_remotion_files.zip"

files_to_add = []

# 1. src/AICourseV16
for root, _, files in os.walk("src/AICourseV16"):
    for f in files:
        full_path = os.path.join(root, f)
        files_to_add.append(full_path)

# 2. scripts
files_to_add.append("scripts/build_script_v16.py")
files_to_add.append("scripts/make_voice_course16.py")

# 3. public/audio/course16
for root, _, files in os.walk("public/audio/course16"):
    for f in files:
        full_path = os.path.join(root, f)
        files_to_add.append(full_path)

with zipfile.ZipFile(output_zip, "w", zipfile.ZIP_DEFLATED) as zipf:
    for file_path in sorted(files_to_add):
        arcname = file_path.replace("\\", "/")
        zipf.write(file_path, arcname=arcname)
        print(f"Added: {arcname}")

print(f"\nSuccessfully created {output_zip} with {len(files_to_add)} files.")
