import os, zipfile

zip_path = "Rathinamo_Music_Video_Files.zip"
print(f"Creating {zip_path}...")

with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
    base = r"C:\Rathinamo-Music-Video"
    for root, dirs, files in os.walk(base):
        # skip node_modules
        if "node_modules" in root:
            continue
        for f in files:
            full_path = os.path.join(root, f)
            rel_path = os.path.relpath(full_path, base)
            zf.write(full_path, rel_path)

size_mb = os.path.getsize(zip_path) / (1024 * 1024)
print(f"Successfully created {zip_path} ({size_mb:.2f} MB)")
