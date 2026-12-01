# -*- coding: utf-8 -*-
"""
Synthesizes calm male Telugu+English voiceover (te-IN-MohanNeural, +0%)
for AICourseV3 — Video 3: Variables, Data Types and Operators.

Keeps clean code/symbols/numbers in src/AICourseV3/script.te.json (subtitles),
while converting VS Code -> విఎస్ కోడ్, live -> లైవ్, operators, files, floats,
and numbers cleanly to spoken English for Edge-TTS pronunciation.

Outputs:
- public/audio/course3/vo/{sid}_{idx:02d}.mp3
- public/audio/course3/timing.json
- src/AICourseV3/timingData.json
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

SCRIPT = os.path.join(ROOT, "src", "AICourseV3", "script.te.json")
VO = os.path.join(ROOT, "public", "audio", "course3", "vo")
OUT = os.path.join(ROOT, "public", "audio", "course3", "timing.json")
TS_TIMING = os.path.join(ROOT, "src", "AICourseV3", "timingData.json")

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
    # Python versions & dates (match 3-part versions BEFORE 2-part versions!)
    ("3.14.10", "three point fourteen point ten"),
    ("3.14.6", "three point fourteen point six"),
    ("3.14.2+", "three point fourteen point two or newer"),
    ("3.14.2", "three point fourteen point two"),
    ("3.14.1", "three point fourteen point one"),
    ("3.13.14", "three point thirteen point fourteen"),
    ("3.13.7", "three point thirteen point seven"),
    ("3.12.3", "three point twelve point three"),
    ("Python 3.14", "Python three point fourteen"),
    ("Python 3.13", "Python three point thirteen"),
    ("Python 3.12", "Python three point twelve"),
    ("27 Nov 2026", "twenty seventh November twenty twenty six"),
    ("PEP 8", "PEP eight"),

    # Long floats from float_trap
    ("0.30000000000000004", "zero point three followed by fifteen zeros and four"),
    ("97.88000000000001", "ninety seven point eight eight followed by twelve zeros and one"),
    ("0.3333333333333333", "zero point three three three repeating"),
    ("1419857", "fourteen lakh nineteen thousand eight hundred fifty seven"),

    # File names & commands
    ("check_setup.py", "check underscore setup dot py"),
    ("variables_basics.py", "variables underscore basics dot py"),
    ("variables_reassign.py", "variables underscore reassign dot py"),
    ("arithmetic.py", "arithmetic dot py"),
    ("precedence.py", "precedence dot py"),
    ("float_trap.py", "float underscore trap dot py"),
    ("comparisons_logic.py", "comparisons underscore logic dot py"),
    ("bill_calculator.py", "bill underscore calculator dot py"),
    ("report_card.py", "report underscore card dot py"),
    ("trip_cost.py", "trip underscore cost dot py"),
    ("err_name_typo.py", "err underscore name underscore typo dot py"),
    ("err_invalid_1.py", "err underscore invalid underscore one dot py"),
    ("err_invalid_2.py", "err underscore invalid underscore two dot py"),
    ("err_invalid_3.py", "err underscore invalid underscore three dot py"),
    ("err_invalid_4.py", "err underscore invalid underscore four dot py"),
    ("err_case.py", "err underscore case dot py"),
    ("err_divzero.py", "err underscore divzero dot py"),
    ("err_assign_literal.py", "err underscore assign underscore literal dot py"),
    ("video-03-variables", "video zero three variables"),
    ("video-03-practice", "video zero three practice"),
    ("docs.python.org", "docs dot python dot org"),
    (".venv python", "dot venv python"),
    (".venv", "dot venv"),

    # Compound words / identifiers / shortcuts
    ("mkdir", "m k d i r"),
    ("pwd", "p w d"),
    ("cd ..", "c d dot dot"),
    ("Ctrl+Shift+P", "Control Shift P"),
    ("math.isclose", "math dot is close"),
    ("sys.executable", "sys dot executable"),
    ("total_marks", "total underscore marks"),
    ("2nd_place", "second underscore place"),
    ("is_student", "is underscore student"),
    ("gst_percent", "G S T underscore percent"),
    ("gst_amount", "G S T underscore amount"),
    ("total_marks", "total underscore marks"),
    ("distance_km", "distance underscore k m"),
    ("fuel_price", "fuel underscore price"),
    ("mileage_km_per_litre", "mileage underscore k m underscore per underscore litre"),
    ("fuel_cost", "fuel underscore cost"),
    ("fuel_needed", "fuel underscore needed"),
    ("snake_case", "snake case"),
    ("2fast = 1", "two fast equals one"),
    ("my-score = 5", "my hyphen score equals five"),
    ("my-score", "my hyphen score"),
    ("price$", "price dollar"),
    ("35-minute", "thirty five minute"),
    ("school level", "school level"),
    ("Case-sensitive", "Case sensitive"),
    ("9-Step", "nine step"),
    ("31-digit", "thirty one digit"),
    ("8-Question", "eight question"),
    ("30-second", "thirty second"),
    ("One-Page", "One Page"),
    ("mini-calculator", "mini calculator"),
    ("left-to-right", "left to right"),
    ("right-to-left", "right to left"),
    ("(-2) ** 2", "open bracket minus two close bracket power two"),
    ("-2 ** 2", "minus two power two"),
    ("2 ** 3 ** 2", "two power three power two"),
    ("3 ** 2", "three power two"),
    ("2 ** 9", "two power nine"),
    ("2 ** 100", "two power one hundred"),
    ("<class 'int'>", "class int"),
    ("<class 'float'>", "class float"),
    ("<class 'str'>", "class string"),
    ("<class 'bool'>", "class bool"),
    ("type(price)", "type of price"),
    ("type(x)", "type of x"),
    ("type()", "type function"),
    ("round(x, 2)", "round of x comma two"),
    ("round()", "round function"),
    ("print(pirce)", "print p i r c e"),
    ("print(score)", "print score"),
    ("print(5 / 0)", "print five divided by zero"),
    ("print(sys.executable)", "print sys dot executable"),
    ("pirce", "p i r c e"),
    ("(_, case, match, type)", "underscore, case, match, type"),
    ("(_)", "underscore"),

    # Common multi-operator lists & polish phrases
    ("(+ - * / // % **)", "plus, minus, star, slash, double slash, percent, double star"),
    ("(+, -, *, /, //, %, **)", "plus, minus, star, slash, double slash, percent, double star"),
    ("(== != > < >= <=)", "double equals, not equals, greater than, less than, greater or equal, less or equal"),
    ("(==, !=, >, <, >=, <=)", "double equals, not equals, greater than, less than, greater or equal, less or equal"),
    ("(+, -, *, /, //, %, **, ==, and)", "plus, minus, star, slash, double slash, percent, double star, double equals, and"),
    ("Single slash '/'", "Single slash"),
    ("Double slash '//'", "Double slash"),
    ("Power (**)", "Power (double star)"),
    ("Power '**'", "Power double star"),
    ("double equals '=='", "double equals"),
    ("'//'", "double slash"),
    ("'/'", "slash"),
    ("'**'", "double star"),
    ("'=='", "double equals"),
    ("'='", "single equals"),
    ("'%'", "percent"),
    ("'-'", "minus"),
    ("+4", "plus four"),
    ("36.6 * 9 / 5 + 32", "thirty six point six times nine divided by five plus thirty two"),
    ("1/3", "one third"),
    ("a=5, b=a, b=6", "a equals five, b equals a, b equals six"),
    ("18 <= age < 25", "eighteen less than or equal to age less than twenty five"),
    ("* / // %", "star, slash, double slash, percent"),
    ("// & %", "floor division and modulo"),
    ("+ -", "plus and minus"),
    ("a / b", "a divided by b"),
    ("a // b", "a floor divided by b"),
    ("a % b", "a modulo b"),
    ("a ** b", "a power b"),
    ("a + b", "a plus b"),
    ("a - b", "a minus b"),
    ("a * b", "a times b"),

    # Spaced operator sequences
    ("10 / 2", "ten divided by two"),
    ("10 // 2", "ten floor divided by two"),
    ("17 / 5", "seventeen divided by five"),
    ("17 // 5", "seventeen floor divided by five"),
    ("17 % 5", "seventeen modulo five"),
    ("-7 // 2", "minus seven floor divided by two"),
    ("-7 / 2", "minus seven divided by two"),
    ("-7 % 3", "minus seven modulo three"),
    ("-9 // 4", "minus nine floor divided by four"),
    ("-9 % 4", "minus nine modulo four"),
    ("10 // 3", "ten floor divided by three"),
    ("7 // 2", "seven floor divided by two"),
    ("7 / 2", "seven divided by two"),
    ("7 % 2", "seven modulo two"),
    ("1 / 3", "one divided by three"),
    ("/ 100", "divided by one hundred"),
    ("500 * 100", "five hundred times one hundred"),
    ("24 px editor / 22 px terminal", "twenty four pixel editor and twenty two pixel terminal"),
    ("24 px", "twenty four pixels"),
    ("22 px", "twenty two pixels"),
    ("20s", "twenty seconds"),
    ("10s", "ten seconds"),
    ("8s", "eight seconds"),
    ("2nd", "second"),
    ("18%", "eighteen percent"),
    ("2x", "two x"),
    ("2A", "two A"),
    ("2B", "two B"),
    ("VS Code", "విఎస్ కోడ్"),
    ("vs code", "విఎస్ కోడ్"),
    ("live", "లైవ్"),
    ("Live", "లైవ్"),
]

def tts_prepare(line: str) -> str:
    txt = line
    txt = txt.replace("→", " gives ").replace("->", " gives ")
    txt = txt.replace("—", ", ")
    txt = txt.replace("&", " and ")
    txt = txt.replace("double equals '=='", "double equals")
    txt = txt.replace("ON/OFF", "ON or OFF")
    txt = txt.replace("spaces/hyphens", "spaces or hyphens")
    txt = txt.replace("older/newer", "older or newer")
    txt = txt.replace("True/False", "True or False")
    txt = txt.replace("round() / math.isclose()", "round or math dot is close")
    for src, dst in EXACT_PHRASES:
        if src in ("live", "Live"):
            txt = re.sub(r"\blive\b", dst, txt, flags=re.I)
        else:
            txt = txt.replace(src, dst)

    # Convert comparison / arithmetic operators left in spaced expressions
    txt = txt.replace("!=", " not equals ")
    txt = txt.replace("==", " double equals ")
    txt = txt.replace(">=", " greater than or equal to ")
    txt = txt.replace("<=", " less than or equal to ")
    txt = txt.replace("//", " floor division ")
    txt = txt.replace("**", " to the power ")
    txt = txt.replace(" + ", " plus ")
    txt = txt.replace(" * ", " times ")
    txt = txt.replace(" / ", " divided by ")
    txt = txt.replace(" % ", " modulo ")
    txt = txt.replace(" > ", " greater than ")
    txt = txt.replace(" < ", " less than ")
    txt = txt.replace(" = ", " equals ")
    txt = txt.replace(" - ", " minus ")

    # Question/Video/Step labels & compound phrases
    txt = txt.replace("double equals '=='", "double equals")
    txt = txt.replace("ON/OFF", "ON or OFF")
    txt = txt.replace("spaces/hyphens", "spaces or hyphens")
    txt = txt.replace("older/newer", "older or newer")
    txt = txt.replace("True/False", "True or False")
    txt = txt.replace("round() / math.isclose()", "round or math dot is close")
    txt = txt.replace("floor division 'floor division'", "floor division")
    txt = re.sub(r"\bQ(\d+)\b", lambda m: "Question " + int_to_en(int(m.group(1))), txt)
    txt = re.sub(r"\bV(\d+)\b", lambda m: "Video " + int_to_en(int(m.group(1))), txt)
    txt = re.sub(r"(?<!\w)-(\d+\.\d+|\d+)\b", lambda m: "minus " + m.group(1), txt)

    # Ranges like 1-3 -> 1 to 3
    txt = re.sub(r"\b(\d+)-(\d+)\b", lambda m: f"{int_to_en(int(m.group(1)))} to {int_to_en(int(m.group(2)))}", txt)

    # Dotted versions x.y.z
    txt = re.sub(r"\b(\d+)\.(\d+)\.(\d+)\b", lambda m: f"{int_to_en(int(m.group(1)))} point {int_to_en(int(m.group(2)))} point {int_to_en(int(m.group(3)))}", txt)

    # Decimals x.y (say each fractional digit individually for natural math speech)
    def repl_dec(m):
        whole, frac = m.group(1), m.group(2)
        frac_spoken = " ".join(ONES[int(d)] for d in frac)
        return f"{int_to_en(int(whole))} point {frac_spoken}"
    txt = re.sub(r"\b(\d+)\.(\d+)\b", repl_dec, txt)

    # Remaining integers
    txt = re.sub(r"\b(\d+)\b", lambda m: int_to_en(int(m.group(1))), txt)

    # Final cleanup of standalone symbols not safe in TTS
    txt = txt.replace("'+'", "plus").replace("'-'", "minus").replace("'*'", "star").replace("'/'", "slash")
    txt = txt.replace("+four", "plus four")
    txt = txt.replace("and//", "and floor division")
    txt = re.sub(r"([a-zA-Z0-9_\)])\s*==\s*([a-zA-Z0-9_\(])", r"\1 double equals \2", txt)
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
    ap.add_argument("--rate", default="+0%")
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
                assert not re.search(r"[=<>+\*/%]", prep), f"Operator symbols remain in {s['id']}[{i}]: {prep}"
                print(f"  [{i:02d}] {prep}")
        print("\nDRY-RUN PASSED: Zero digits, zero 'vs code', zero 'live', zero raw operators in all TTS lines!")
        return

    os.makedirs(VO, exist_ok=True)
    # Remove legacy Video 3 audio clips/tests
    for old_f in glob.glob(os.path.join(VO, "c*.mp3")):
        os.remove(old_f)
    for extra in glob.glob(os.path.join(ROOT, "public", "audio", "course3", "_test_pronounce*.mp3")) + [os.path.join(ROOT, "public", "audio", "course3", "durations.json")]:
        if os.path.exists(extra):
            os.remove(extra)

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
        secs = []
        for i in range(len(s["lines"])):
            p = os.path.join(VO, f"{s['id']}_{i:02d}.mp3")
            if not os.path.exists(p):
                sys.exit(f"Missing MP3: {p}")
            secs.append(round(MP3(p).info.length, 3))
        res.append({"id": s["id"], "lines": secs})

    payload = {"voiceReady": True, "voice": a.voice, "rate": a.rate, "scenes": res}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)
    with open(TS_TIMING, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)

    tot_sec = sum(sum(s["lines"]) for s in res)
    tot_gaps = sum(len(s["lines"]) * 0.3 for s in res) + len(res) * 0.93
    print(f"Saved {OUT} and {TS_TIMING}")
    print(f"Pure speech: {tot_sec:.1f}s ({tot_sec/60:.2f} min)")
    print(f"Full video with pacing gaps: {tot_sec + tot_gaps:.1f}s ({(tot_sec + tot_gaps)/60:.2f} min)")

if __name__ == "__main__":
    main()
