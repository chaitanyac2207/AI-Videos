# -*- coding: utf-8 -*-
"""
Synthesizes calm natural male Telugu+English voiceover (te-IN-MohanNeural, rate=-5% ~ 95% speed)
for Master Prompt Pack v3 — Lesson L001 ("Course roadmap: what you will learn and how").

Removes legacy r*.mp3 files, writes s01..s20 MP3s to public/audio/roadmap/vo/,
and writes measured frame timing to public/audio/roadmap/timing.json & src/AIRoadmap/timingData.json.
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

SCRIPT = os.path.join(ROOT, "src", "AIRoadmap", "script.te.json")
VO = os.path.join(ROOT, "public", "audio", "roadmap", "vo")
OUT = os.path.join(ROOT, "public", "audio", "roadmap", "timing.json")
TS_TIMING = os.path.join(ROOT, "src", "AIRoadmap", "timingData.json")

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
    ("Master Prompt Pack v4", "Master Prompt Pack version four"),
    ("Master Prompt Pack v3", "Master Prompt Pack version three"),
    ("258,674", "two hundred fifty eight thousand six hundred seventy four"),
    ("16 Nov 2026", "sixteenth November twenty twenty six"),
    ("27 Nov 2026", "twenty seventh November twenty twenty six"),
    ("April 2026", "April twenty twenty six"),
    ("June 2026", "June twenty twenty six"),
    ("July 2026", "July twenty twenty six"),
    ("2026 Stanford", "twenty twenty six Stanford"),
    ("2025 US", "twenty twenty five U S"),
    ("(a course seller, 2026)", "(a course seller, twenty twenty six)"),
    ("(2013)", "(twenty thirteen)"),
    ("3.14.2", "three point fourteen point two"),
    ("3.14.1", "three point fourteen point one"),
    ("3.13", "three point thirteen"),
    ("#1", "number one"),
    ("100%", "one hundred percent"),
    ("60%", "sixty percent"),
    ("Day 1 / Day 7 / Day 30", "Day one, Day seven, Day thirty"),
    ("Day 1, 7, 30", "Day one, seven, thirty"),
    ("Day 1", "Day one"),
    ("Day 7", "Day seven"),
    ("Day 30", "Day thirty"),
    ("2–3", "two to three"),
    ("2-3", "two to three"),
    ("12-week", "twelve week"),
    ("try/except", "try except"),
    ("text & CSV", "text and C S V"),
    ("CSV", "C S V"),
    ("SQL", "S Q L"),
    ("Git / GitHub", "Git and GitHub"),
    ("trees & graphs", "trees and graphs"),
    ("if-elif-else", "if, elif, else"),
    ("train/test", "train and test"),
    ("linear/logistic", "linear and logistic"),
    ("linear & logistic", "linear and logistic"),
    ("Precision/Recall/F1/ROC", "Precision, Recall, F one, R O C"),
    ("bias/fairness", "bias and fairness"),
    ("Python, SQL, ML, DL & LLM", "Python, S Q L, M L, D L, and L L M"),
    ("if, elif and else", "if, elif, and else"),
    ("Bayes'", "Bayes"),
    ("NumPy", "num pie"),
    ("Pandas", "pan das"),
    ("et al.", "and others"),
    ("python.org", "python dot org"),
    ("PyPI", "pie P I"),
    ("VS Code", "విఎస్ కోడ్"),
    ("vs code", "విఎస్ కోడ్"),
    ("live", "లైవ్"),
    ("Live", "లైవ్"),
    ("step by step", "step by step"),
    ("3x", "three times"),
    ("entry-level", "entry level"),
    ("end-to-end", "end to end"),
    ("one-line", "one line"),
    ("ఒక-వాక్యం", "ఒక వాక్యం"),
    ("1-by-1", "one by one"),
    ("2-minute", "two minute"),
    ("10-milestone", "ten milestone"),
    ("step-by-step", "step by step"),
    ("line-by-line", "line by line"),
    ("AI-drafted", "A I drafted"),
    ("AI-led", "A I led"),
    ("ATS-friendly", "A T S friendly"),
    ("Question-Answering", "Question Answering"),
    ("Problem-Solving", "Problem Solving"),
    ("real-world", "real world"),
    ("Big-O", "Big O"),
    ("నడుము-పొడవు", "నడుము పొడవు"),
]

def tts_prepare(line: str) -> str:
    txt = line
    txt = txt.replace("→", " to ").replace("->", " to ")
    txt = txt.replace("—", ", ")
    txt = txt.replace("&", " and ")
    for src, dst in EXACT_PHRASES:
        if src in ("live", "Live"):
            txt = re.sub(r"\blive\b", dst, txt, flags=re.I)
        else:
            txt = txt.replace(src, dst)

    # Convert Video IDs like V001, V062, V161 and Lesson IDs like L001, L063
    txt = re.sub(r"\bV(\d{3})\b", lambda m: "Video " + int_to_en(int(m.group(1))), txt)
    txt = re.sub(r"\bL(\d{3})\b", lambda m: "Lesson " + int_to_en(int(m.group(1))), txt)
    txt = re.sub(r"\b(\d+)-(\d+)\b", lambda m: f"{int_to_en(int(m.group(1)))} to {int_to_en(int(m.group(2)))}", txt)
    txt = re.sub(r"\b(\d+)\.(\d+)\b", lambda m: f"{int_to_en(int(m.group(1)))} point {' '.join(ONES[int(d)] for d in m.group(2))}", txt)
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
    ap.add_argument("--rate", default="-5%")  # 95% natural clear pace
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--measure-only", action="store_true")
    ap.add_argument("--scenes", nargs="*", default=None)
    a = ap.parse_args()

    with open(SCRIPT, "r", encoding="utf-8") as f:
        scenes = json.load(f)

    if a.dry_run:
        for s in scenes:
            print(f"\n=== {s['id']}: {s['title']} ===")
            for i, ln in enumerate(s["lines"]):
                prep = tts_prepare(ln)
                digits_left = re.findall(r"\d", prep)
                assert not digits_left, f"Digits remain in {s['id']}[{i}]: {prep}"
                assert "vs code" not in prep.lower(), f"vs code remain in {s['id']}[{i}]"
                assert not re.search(r"\blive\b", prep, re.I), f"live remain in {s['id']}[{i}]"
                print(f"  [{i:02d}] {prep}")
        print("\nDRY-RUN PASSED: Zero digits, zero 'vs code', zero 'live' in all TTS lines!")
        return

    os.makedirs(VO, exist_ok=True)
    # Remove old r*.mp3 from previous 45-video version
    for old_f in glob.glob(os.path.join(VO, "r*.mp3")):
        os.remove(old_f)

    if not a.measure_only:
        targets = [s for s in scenes if (not a.scenes or s["id"] in a.scenes)]
        jobs = [
            (tts_prepare(ln), os.path.join(VO, f"{s['id']}_{i:02d}.mp3"))
            for s in targets
            for i, ln in enumerate(s["lines"])
        ]
        print(f"Generating {len(jobs)} slow MP3 voice files ({a.voice}, rate={a.rate})...")
        asyncio.run(run_all(jobs, a.voice, a.rate))

    PAUSE_EXTRA_SEC = {}  # v4: NO timers and NO countdowns anywhere
    res = []
    for s in scenes:
        secs = []
        for i in range(len(s["lines"])):
            p = os.path.join(VO, f"{s['id']}_{i:02d}.mp3")
            if not os.path.exists(p):
                sys.exit(f"Missing MP3: {p}")
            secs.append(round(MP3(p).info.length + PAUSE_EXTRA_SEC.get((s["id"], i), 0.0), 3))
        res.append({"id": s["id"], "lines": secs})

    payload = {"voiceReady": True, "voice": a.voice, "rate": a.rate, "scenes": res}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)
    with open(TS_TIMING, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)

    tot_sec = sum(sum(s["lines"]) for s in res)
    tot_gaps = sum(len(s["lines"]) * 0.9 for s in res) + len(res) * 1.6
    print(f"Saved {OUT} and {TS_TIMING}")
    print(f"Pure slow speech: {tot_sec:.1f}s ({tot_sec/60:.2f} min)")
    print(f"Full video with 0.9s line gaps: {tot_sec + tot_gaps:.1f}s ({(tot_sec + tot_gaps)/60:.2f} min)")

if __name__ == "__main__":
    main()
