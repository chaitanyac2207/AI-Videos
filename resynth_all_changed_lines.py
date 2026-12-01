import asyncio, json, os, sys
from mutagen.mp3 import MP3
import edge_tts

ROOT = "."
VOICE = "te-IN-MohanNeural"
RATE = "+10%"

videos = [4, 5, 6, 7, 8, 9, 10]

async def synth(text, path, sem):
    async with sem:
        for attempt in range(5):
            try:
                await edge_tts.Communicate(text, VOICE, rate=RATE).save(path)
                if os.path.exists(path) and os.path.getsize(path) > 1000:
                    return
            except Exception as e:
                print(f"  retry {path}: {e}")
            await asyncio.sleep(1.5)
        print(f"FAILED: {path}")

async def main():
    sem = asyncio.Semaphore(5)
    for v in videos:
        script_file = f"src/AICourseV{v}/script.te.json"
        vo_dir = f"public/audio/course{v}/vo"
        timing_file = f"public/audio/course{v}/timing.json"
        
        if not os.path.exists(script_file) or not os.path.exists(timing_file):
            continue
            
        with open(script_file, "r", encoding="utf-8") as f:
            scenes = json.load(f)
            
        with open(timing_file, "r", encoding="utf-8") as f:
            timing = json.load(f)
            
        print(f"Checking Video {v}...")
        jobs = []
        for sc in scenes:
            sid = sc["id"]
            for idx, line in enumerate(sc["lines"]):
                mp3_path = os.path.join(vo_dir, f"{sid}_{idx:02d}.mp3")
                # Identify if this line was changed or needs re-synthesis
                # Check keywords: 'మైనస్', 'ఒకటి', 'one', 'two', 'three', 'four', 'PEP 8'
                if any(w in line for w in ["మైనస్", "ఒకటి", "one", "వన్", "two", "three", "four", "PascalCase"]):
                    jobs.append((line, mp3_path))
                    
        print(f"  V{v}: Re-synthesizing {len(jobs)} lines...")
        await asyncio.gather(*[synth(t, p, sem) for t, p in jobs])
        
        # Now re-measure all files for this video and update timing.json
        res = []
        for sc in scenes:
            sid = sc["id"]
            secs = []
            for idx in range(len(sc["lines"])):
                p = os.path.join(vo_dir, f"{sid}_{idx:02d}.mp3")
                secs.append(round(MP3(p).info.length, 3))
            res.append({"id": sid, "lines": secs})
            
        timing["scenes"] = res
        with open(timing_file, "w", encoding="utf-8") as f:
            json.dump(timing, f, indent=2)
            
        tot_sec = sum(sum(s["lines"]) for s in res)
        print(f"  V{v} timing.json updated! Total duration: {tot_sec:.1f}s = {tot_sec/60:.2f} mins")

asyncio.run(main())
print("ALL VIDEOS RESYNTHESIZED AND TIMINGS UPDATED!")
