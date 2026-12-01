# -*- coding: utf-8 -*-
"""
Synthesizes calm male Telugu+English voiceover (te-IN-MohanNeural, +0%)
for AICourseV4 — Video 4: Input, Type Conversion and Strings.

Keeps clean code/slices/formats/numbers in src/AICourseV4/script.te.json (subtitles),
while converting VS Code -> విఎస్ కోడ్, live -> లైవ్, slices, format specifiers,
operators, files, and numbers cleanly to spoken English for Edge-TTS.

Outputs:
- public/audio/course4/vo/{sid}_{idx:02d}.mp3
- public/audio/course4/timing.json
- src/AICourseV4/timingData.json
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

SCRIPT = os.path.join(ROOT, "src", "AICourseV4", "script.te.json")
VO = os.path.join(ROOT, "public", "audio", "course4", "vo")
OUT = os.path.join(ROOT, "public", "audio", "course4", "timing.json")
TS_TIMING = os.path.join(ROOT, "src", "AICourseV4", "timingData.json")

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
    # Python versions & dates (match 3-part before 2-part!)
    ("3.14.6", "three point fourteen point six"),
    ("3.13.14", "three point thirteen point fourteen"),
    ("3.13.7", "three point thirteen point seven"),
    ("3.12.3", "three point twelve point three"),
    ("Python 3.14", "Python three point fourteen"),
    ("3.13/3.14", "three point thirteen and three point fourteen"),
    ("3.13", "three point thirteen"),
    ("3.12", "three point twelve"),
    ("28 Nov 2026", "twenty eighth November twenty twenty six"),
    ("input/int/float/str", "input, int, float, and str"),
    ("lists/dicts", "lists and dicts"),
    ("[K]/[S]", ""),
    ("3.13 & 3.14", "three point thirteen and three point fourteen"),

    # Files & commands
    ("user_input.py", "user underscore input dot py"),
    ("add_text_numbers.py", "add underscore text underscore numbers dot py"),
    ("add_numbers.py", "add underscore numbers dot py"),
    ("add_decimals.py", "add underscore decimals dot py"),
    ("type_conversion.py", "type underscore conversion dot py"),
    ("strings_lab.py", "strings underscore lab dot py"),
    ("string_methods.py", "string underscore methods dot py"),
    ("string_extras.py", "string underscore extras dot py"),
    ("immutable_methods.py", "immutable underscore methods dot py"),
    ("concat_fstring.py", "concat underscore f string dot py"),
    ("student_card.py", "student underscore card dot py"),
    ("shop_bill_input.py", "shop underscore bill underscore input dot py"),
    ("advanced_traps.py", "advanced underscore traps dot py"),
    ("err_immutable.py", "err underscore immutable dot py"),
    ("err_concat.py", "err underscore concat dot py"),
    ("video-04-input-strings", "video zero four input strings"),
    ("Ctrl+C", "Control C"),
    ("mkdir", "m k d i r"),
    ("cd ", "c d "),
    ("&&", "and"),
    (".venv", "dot venv"),

    # Variable names / identifiers
    ("age_text", "age underscore text"),
    ("percent_text", "percent underscore text"),
    ("clean_name", "clean underscore name"),
    ("gst_percent", "G S T underscore percent"),
    ("math.isclose", "math dot is close"),

    # Specific comma-grouped numbers & floats
    ("1,234,567", "one million two hundred thirty four thousand five hundred sixty seven"),
    ("12,34,567", "twelve lakh thirty four thousand five hundred sixty seven"),
    ("2,500,000", "two million five hundred thousand"),
    ("101010", "ten ten ten"),
    ("1020", "one zero two zero"),

    # Format specifiers & print args
    ("{price:.2f}", "price colon dot two f in curly brackets"),
    ("{x:.2f}", "x colon dot two f in curly brackets"),
    ("{x:,}", "x colon comma in curly brackets"),
    ("{s:>10}", "s colon greater than ten in curly brackets"),
    ("{number:,}", "number colon comma in curly brackets"),
    ("{1234567:,}", "number colon comma in curly brackets"),
    ("{name:>10}", "name colon greater than ten in curly brackets"),
    ("{name:<10}", "name colon less than ten in curly brackets"),
    ("{age:^7}", "age colon caret seven in curly brackets"),
    ("{clean_name.title()}", "clean underscore name dot title"),
    ("f'Age: {age}'", "f Age colon age in curly brackets"),
    ("{age}", "age in curly brackets"),
    ("Single '='", "Single equals"),
    ("double '=='", "double equals"),
    ("'10'+'20'='1020'", "text ten plus text twenty gives text one zero two zero"),
    ("'10'+'20'", "text ten plus text twenty"),
    ("'10' + '20'", "text ten plus text twenty"),
    ("'Line 1\\nLine 2'", "Line one newline Line two"),
    ("'Rs250'", "Rupees two hundred fifty"),
    ("'Loading...done'", "Loading dot dot dot done"),
    ("sep=''", "sep equals empty quotes"),
    ("end='...'", "end equals dot dot dot"),
    ("sep / end / \\n", "sep, end, and backslash n"),
    ("\\n", "backslash n"),
    ("24 px editor / 22 px terminal", "twenty four pixel editor and twenty two pixel terminal"),
    ("24 px", "twenty four pixels"),
    ("22 px", "twenty two pixels"),

    # Slices & indexing
    ("'PYTHON'[0]", "PYTHON index zero"),
    ("'PYTHON'[1:4]", "PYTHON slice one to four"),
    ("'PYTHON'[2:5]", "PYTHON slice two to five"),
    ("word[0] = 'J'", "word of zero equals J"),
    ("word[0]='J'", "word of zero equals J"),
    ("word[0]", "word of zero"),
    ("word[1]", "word of one"),
    ("word[-1]", "word of minus one"),
    ("word[0:3]", "word slice zero to three"),
    ("word[2:5]", "word slice two to five"),
    ("word[1:4]", "word slice one to four"),
    ("word[3:7]", "word slice three to seven"),
    ("word[:3]", "word slice colon three"),
    ("word[3:]", "word slice three colon"),
    ("(:3 -> PYT)", "(colon three gives P Y T)"),
    ("(3: -> HON)", "(three colon gives H O N)"),
    ("word[::-1]", "word slice colon colon minus one"),
    ("word[::2]", "word slice colon colon two"),
    ("word[-4:]", "word slice minus four colon"),
    ("[::-1][:3]", "reverse then first three"),
    ("[start:end]", "start colon end in brackets"),
    ("[::-1]", "colon colon minus one in brackets"),
    ("[::2]", "colon colon two in brackets"),

    # Unicode & method calls
    ("len('नमस्ते')", "length of Namaste"),
    ("len('తెలుగు')", "length of Telugu"),
    ("superscript '²'.isdigit()", "superscript two dot is digit"),
    ("'²'.isdigit()", "superscript two dot is digit"),
    ("int('²')", "int of superscript two"),
    ("'²'", "superscript two"),
    ("str(), int(), float()", "str, int, float"),
    ("int(), float(), str()", "int, float, and str"),
    ("input()", "input"),
    ("eval()", "eval"),
    ("round()", "round"),
    ("repr()", "repr"),
    ("type()", "type"),
    ("isdigit()", "is digit"),
    ("startswith()", "starts with"),
    ("split()", "split"),
    ("join()", "join"),
    ("strip()", "strip"),
    ("upper()", "upper"),
    ("lower()", "lower"),
    ("title()", "title"),
    ("replace(", "replace of "),
    ("count('l')", "count l"),
    ("find('python')", "find python"),
    ("find('java')", "find java"),
    ("f-strings", "f strings"),
    ("f-string", "f string"),

    # Operators & punctuation
    ("5 * 3 + 2 = 17", "five times three plus two equals seventeen"),
    ("17 // 5", "seventeen floor divided by five"),
    ("17 % 5", "seventeen modulo five"),
    ("dot 1f", "dot one f"),
    (".1f", "dot one f"),
    ("5 + 5", "five plus five"),
    ("int/float/str", "int, float, and str"),
    ("if/try", "if and try"),
    ("checking/catching", "checking and catching"),
    ("try/except", "try except"),
    ("input/int/float/str", "input, int, float, and str"),
    ("input/formatting", "input and formatting"),
    ("sep/end", "sep and end"),
    ("3.13/3.14", "three point thirteen and three point fourteen"),
    ("str + str", "string plus string"),
    ("int + int", "int plus int"),
    ("'10' * 3", "ten string times three"),
    ("'ab' * 3", "a b times three"),
    ("'Age: ' + age", "Age string plus age"),
    ("'Age: '+age", "Age string plus age"),
    ("'Age: '+19", "Age string plus nineteen"),
    ("text+text", "text plus text"),
    ("text + text", "text plus text"),
    ("text+number", "text plus number"),
    ("text + number", "text plus number"),
    ("text+int", "text plus int"),
    ("a + b", "a plus b"),
    ("'//'", "double slash"),
    ("'='", "single equals"),
    ("'=='", "double equals"),
    ("'+'", "plus"),
    ("'#'", "hash"),
    ("..len-1", " to length minus one"),
    ("0..len-1", "zero to length minus one"),
    ("0..9", "zero to nine"),
    ("...", " dot dot dot "),
    ("..", " to "),
    ("20-30s", "twenty to thirty seconds"),
    ("10s", "ten seconds"),
    ("20s", "twenty seconds"),
    ("30s", "thirty seconds"),
    ("8s", "eight seconds"),
    ("3rd", "third"),
    ("2nd", "second"),
    ("18%", "eighteen percent"),
    ("2x", "two x"),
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
    for src, dst in EXACT_PHRASES:
        if src in ("live", "Live"):
            txt = re.sub(r"\blive\b", dst, txt, flags=re.I)
        else:
            txt = txt.replace(src, dst)

    txt = txt.replace("==", " double equals ")
    txt = txt.replace("<class 'str'>", "class string")
    txt = txt.replace("<class 'int'>", "class int")
    txt = txt.replace("<class 'float'>", "class float")
    txt = txt.replace("<", "").replace(">", "")
    txt = txt.replace(" + ", " plus ")
    txt = txt.replace(" * ", " times ")
    txt = txt.replace(" / ", " or ")
    txt = txt.replace(" = ", " equals ")
    txt = txt.replace(" - ", " minus ")
    txt = txt.replace("+", " plus ")
    txt = txt.replace("=", " equals ")
    txt = re.sub(r"(\d+\.\d+|\d+)%", r"\1 percent", txt)

    txt = re.sub(r"\bQ(\d+)\b", lambda m: "Question " + int_to_en(int(m.group(1))), txt)
    txt = re.sub(r"\b(\d+)A\b", lambda m: int_to_en(int(m.group(1))) + " A", txt)
    txt = re.sub(r"\b(\d+)B\b", lambda m: int_to_en(int(m.group(1))) + " B", txt)
    txt = re.sub(r"\b(\d+)C\b", lambda m: int_to_en(int(m.group(1))) + " C", txt)
    txt = re.sub(r"(?<!\w)-(\d+\.\d+|\d+)\b", lambda m: "minus " + m.group(1), txt)
    txt = re.sub(r"\b(\d+)-(\d+)\b", lambda m: f"{int_to_en(int(m.group(1)))} to {int_to_en(int(m.group(2)))}", txt)
    txt = re.sub(r"\b(\d+)\.(\d+)\.(\d+)\b", lambda m: f"{int_to_en(int(m.group(1)))} point {int_to_en(int(m.group(2)))} point {int_to_en(int(m.group(3)))}", txt)
    txt = re.sub(r"\b(\d+)\.(\d+)\b", lambda m: f"{int_to_en(int(m.group(1)))} point {' '.join(ONES[int(d)] for d in m.group(2))}", txt)
    txt = re.sub(r"\b(\d+)\b", lambda m: int_to_en(int(m.group(1))), txt)
    txt = txt.replace("..", " ")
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
    # Remove legacy Video 4 audio clips/tests
    for old_f in glob.glob(os.path.join(VO, "f*.mp3")):
        os.remove(old_f)
    for extra in glob.glob(os.path.join(ROOT, "public", "audio", "course4", "_test_*.mp3")) + [os.path.join(ROOT, "public", "audio", "course4", "durations.json")]:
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
