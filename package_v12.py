import os
import zipfile

def package_v12():
    zip_path = "AICourseV12_remotion_files.zip"
    print(f"Creating {zip_path}...")
    
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as zf:
        # Add src/AICourseV12
        for root, _, files in os.walk("src/AICourseV12"):
            for f in files:
                full_path = os.path.join(root, f)
                rel_path = os.path.relpath(full_path, ".")
                zf.write(full_path, rel_path)
                
        # Add scripts/make_voice_course12.py
        if os.path.exists("scripts/make_voice_course12.py"):
            zf.write("scripts/make_voice_course12.py", "scripts/make_voice_course12.py")
            
        # Add public/audio/course12/timing.json
        if os.path.exists("public/audio/course12/timing.json"):
            zf.write("public/audio/course12/timing.json", "public/audio/course12/timing.json")
            
        # Add audio files
        for root, _, files in os.walk("public/audio/course12/vo"):
            for f in files:
                if f.endswith(".mp3"):
                    full_path = os.path.join(root, f)
                    rel_path = os.path.relpath(full_path, ".")
                    zf.write(full_path, rel_path)

    size_mb = os.path.getsize(zip_path) / (1024 * 1024)
    print(f"Successfully created {zip_path} ({size_mb:.2f} MB)")

if __name__ == "__main__":
    package_v12()
