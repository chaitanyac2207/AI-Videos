# -*- coding: utf-8 -*-
"""
Synthesizes smooth natural male Telugu+English voiceover (te-IN-MohanNeural, rate=-5%)
for VIDEO 9 (Pack v4): Text in Python: strings, quotes and print.
Phase 1 thorough step-by-step pacing (>30 min unhurried teaching; 52 scenes, 136 steps, zero timers).
"""
import argparse
import asyncio
import glob
import json
import os
import re
import sys
from mutagen.mp3 import MP3

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

SCRIPT = os.path.join(ROOT, "src", "AICourseV9", "script.te.json")
VO = os.path.join(ROOT, "public", "audio", "course9", "vo")
OUT = os.path.join(ROOT, "public", "audio", "course9", "timing.json")
TS_TIMING = os.path.join(ROOT, "src", "AICourseV9", "timingData.json")

ONES = [
    "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"
]
TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"]

def int_to_en(n: int) -> str:
    if n < 0:
        return "minus " + int_to_en(-n)
    if n < 20:
        return ONES[n]
    if n < 100:
        return TENS[n // 10] + ("" if n % 10 == 0 else " " + ONES[n % 10])
    if n < 1000:
        rem = n % 100
        return ONES[n // 100] + " hundred" + ("" if rem == 0 else " " + int_to_en(rem))
    if n < 1000000:
        rem = n % 1000
        return int_to_en(n // 1000) + " thousand" + ("" if rem == 0 else " " + int_to_en(rem))
    return " ".join(ONES[int(d)] for d in str(n))

EXACT_PHRASES = [
    ("C:\\new", "C colon backslash new"),
    ("C:\\Users", "C colon backslash Users"),
    ("A-B-C", "A hyphen B hyphen C"),
    ("Loading...done", "Loading dot dot dot done"),
    ("print('A', 'B')", "print, brackets, A comma B"),
    ("print(\"It's sunny\")", "print, double quotes, It's sunny"),
    ("print(\"A\", \"B\", \"C\", sep=\"-\")", "print, A, B, C, sep equals hyphen"),
]

def tts_prepare(line: str) -> str:
    txt = line
    txt = txt.replace("→", " to ").replace("->", " to ")
    txt = txt.replace("—", ", ").replace("&", " and ")
    for src, dst in EXACT_PHRASES:
        txt = txt.replace(src, dst)

    txt = re.sub(r"\b(\d+)\b", lambda m: int_to_en(int(m.group(1))), txt)
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt

async def synth_one(text, path, voice, rate, sem):
    import edge_tts
    async with sem:
        for attempt in range(5):
            try:
                await edge_tts.Communicate(text, voice, rate=rate).save(path)
                if os.path.exists(path) and os.path.getsize(path) > 1000:
                    return
            except Exception as e:
                print(f"  retry {os.path.basename(path)} ({attempt+1}/5): {e}")
            await asyncio.sleep(2.0)
        sys.exit(f"FAILED after 5 retries: {path}")

async def run_all(jobs, voice, rate):
    sem = asyncio.Semaphore(4)
    await asyncio.gather(*[synth_one(t, p, voice, rate, sem) for t, p in jobs])

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default="te-IN-MohanNeural")
    ap.add_argument("--rate", default="-5%")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--measure-only", action="store_true")
    ap.add_argument("--scenes", nargs="*", default=None)
    a = ap.parse_args()

    with open(SCRIPT, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    expected_files = {
        f"{s['id']}_{i:02d}.mp3"
        for s in scenes
        for i in range(len(s["lines"]))
    }

    if a.dry_run:
        for s in scenes:
            print(f"\n=== {s['id']} ({s['kind']}): {s['title']} ===")
            for i, ln in enumerate(s["lines"]):
                prep = tts_prepare(ln)
                digits_left = re.findall(r"\d", prep)
                assert not digits_left, f"Digits remain in {s['id']}[{i}]: {prep}"
                print(f"  [{i:02d}] {prep}")
        print(f"\nDRY-RUN PASSED: {len(scenes)} scenes, {len(expected_files)} lines, zero digits!")
        return

    os.makedirs(VO, exist_ok=True)
    for existing in glob.glob(os.path.join(VO, "*.mp3")):
        if os.path.basename(existing) not in expected_files:
            os.remove(existing)

    if not a.measure_only:
        targets = [s for s in scenes if (not a.scenes or s["id"] in a.scenes)]
        jobs = [
            (tts_prepare(ln), os.path.join(VO, f"{s['id']}_{i:02d}.mp3"))
            for s in targets
            for i, ln in enumerate(s["lines"])
        ]
        print(f"Generating {len(jobs)} MP3 voice files ({a.voice}, rate={a.rate})...")
        asyncio.run(run_all(jobs, a.voice, a.rate))

    res = []
    for s in scenes:
        step_secs = []
        speech_secs = []
        n_steps = len(s["steps"])
        for i, st in enumerate(s["steps"]):
            p = os.path.join(VO, f"{s['id']}_{i:02d}.mp3")
            if not os.path.exists(p):
                sys.exit(f"Missing MP3: {p}")
            sp = round(MP3(p).info.length, 3)
            speech_secs.append(sp)
            if s["kind"] == "TRY IT" and st["type"] == "QUESTION":
                total = round(sp + 3.2, 3)
            else:
                total = round(sp + (1.4 if (i == n_steps - 1 and s.get("check")) else 0.35), 3)
            step_secs.append(total)
        res.append({"id": s["id"], "lines": step_secs, "speechLines": speech_secs})

    payload = {"voiceReady": True, "voice": a.voice, "rate": a.rate, "scenes": res}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)
    with open(TS_TIMING, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)

    tot_speech = sum(sum(s["speechLines"]) for s in res)
    tot_steps = sum(sum(s["lines"]) for s in res)
    tot_gaps = sum(len(s["lines"]) * (24 / 30.0) for s in res) + len(res) * (48 / 30.0)
    print(f"Saved {OUT} and {TS_TIMING}")
    print(f"Pure spoken speech: {tot_speech:.1f}s ({tot_speech/60:.2f} min)")
    print(f"Full video with unhurried Phase 1 pacing: {tot_steps + tot_gaps:.1f}s ({(tot_steps + tot_gaps)/60:.2f} min)")

if __name__ == "__main__":
    main()
