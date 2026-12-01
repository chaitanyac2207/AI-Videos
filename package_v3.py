import os
import zipfile

def package_v3():
    zip_path = "AICourseV3_remotion_files.zip"
    print(f"Creating {zip_path}...")
    
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        # Add src/AICourseV3
        for root, _, files in os.walk("src/AICourseV3"):
            for f in files:
                full_path = os.path.join(root, f)
                rel_path = os.path.relpath(full_path, ".")
                zf.write(full_path, rel_path)
                
        # Add scripts/make_voice_course3.py
        if os.path.exists("scripts/make_voice_course3.py"):
            zf.write("scripts/make_voice_course3.py", "scripts/make_voice_course3.py")
            
        # Add public/audio/course3/timing.json
        if os.path.exists("public/audio/course3/timing.json"):
            zf.write("public/audio/course3/timing.json", "public/audio/course3/timing.json")
            
        # Add audio files (sample or all)
        for root, _, files in os.walk("public/audio/course3/vo"):
            for f in files:
                if f.endswith(".mp3"):
                    full_path = os.path.join(root, f)
                    rel_path = os.path.relpath(full_path, ".")
                    zf.write(full_path, rel_path)

    size_mb = os.path.getsize(zip_path) / (1024 * 1024)
    print(f"Successfully created {zip_path} ({size_mb:.2f} MB)")

if __name__ == "__main__":
    package_v3()
