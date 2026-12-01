# -*- coding: utf-8 -*-
"""
Generates src/AICourseV4/script.te.json and src/AICourseV4/script.ts
for Video 4 — Input, Type Conversion and Strings (Video Pack v1.0).

Target: ~34-36 minutes (matching 35m target, safely >= 30m) in natural spoken
conversational Telugu + English (Tenglish) at te-IN-MohanNeural +0%.
Zero complex/bookish Telugu words; complete Section 5 Term Boxes (17),
Section 6 Labs 1-5 + 4 Break-It Steps (5 Errors), Section 8 Tables A & B,
Section 9 10 Traps + Habits + Exam Tips + 8 Interview Q&As, Section 10 Tier 1-3,
Section 11 8-Q Quiz, Section 12 Cheat Sheet & Day 1/7/30 Review.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

SCENES = [
    {
        "id": "p01",
        "no": 1,
        "title": "Welcome, Course Goals & Video 3 Warm-Up",
        "te": "యూజర్‌తో మాట్లాడే ప్రోగ్రామ్స్ · వీడియో 3 నుండి 5 రీక్యాప్ ప్రశ్నలు",
        "accent": "#1D4ED8",
        "estSec": 150,
        "lines": [
            "Welcome back! Complete AI Engineer Course లోని Video 4 కి స్వాగతం — Video 3 దాకా మనం ప్రతీ value ని code లోపలే ముందుగా రాసేవాళ్ళం.",
            "కానీ real programs అలా పనిచేయవు! అవి user ని ప్రశ్నలు అడిగి, answers చదివి, వాటిని numbers గా మార్చి calculate చేసి, నీట్ గా formatted output చూపిస్తాయి.",
            "అందుకే ఈ రోజు మీ programs అసలైన conversation మొదలుపెడతాయి: Input, Type Conversion, మరియు Strings — అంటే text తో smart గా పనిచేయడం!",
            "ఈ 35-minute video పూర్తయ్యేసరికి మీరు 3 questions అడిగి, 20.5 లాంటి decimal age ఇచ్చినా crash అవ్వకుండా నీట్ గా ప్రింట్ చేసే Student Card program మరియు interactive Shop Bill నిర్మిస్తారు.",
            "ఈ labs అన్నీ Linux Python 3.14.6, 3.13.14, 3.12.3 మీద interactive pseudo-terminal లోనూ, అలాగే మన Windows Python 3.13.7 లోనూ run చేసి verify చేశాము.",
            "ఇవిగో Video 4 చివర మీరు సాధించే 5 outcomes: ఒకటి — input() తో user నుంచి text చదివి, user digits టైప్ చేసినా సరే input() ఎప్పుడూ string (str) ఎందుకు ఇస్తుందో explain చేయడం.",
            "రెండు — str(), int(), float() తో types మార్చి, ఎప్పుడు ValueError తో fail అవుతుందో ముందే predict చేయడం · మూడు — positions (indexes) & slices (negative indexes & steps తో సహా) వాడి ఎందుకు end position వదిలేస్తారో చెప్పడం.",
            "నాలుగు — upper, lower, title, strip, replace, len లాంటి common string methods వాడి, strings ఎందుకు in-place లో మారవో (immutable) explain చేయడం.",
            "ఐదు — '+' joining మరియు f-strings (number formats తో!) వాడి student_card.py మరియు shop_bill_input.py పూర్తి చేయడం! ముందు Video 3 నుంచి 5 warm-up questions చూద్దాం.",
            "Screen మీద Video 3 నుంచి 5 retrieval questions ఉన్నాయి — 20 seconds pause చేసి నోట్స్ చూడకుండా మీ paper మీద answers రాయండి! తప్పులు రాసినా పరవాలేదు, గుర్తుతెచ్చుకోవడం వల్ల concept బలంగా గుర్తుంటుంది.",
            "ఇవిగో answers చెక్ చేసుకోండి: (1) a = 5, b = a, b = 6 తర్వాత tag 'b' మాత్రమే 6 కి వెళ్తుంది, tag 'a' 5 మీదే ఉంటుంది కాబట్టి a value 5!",
            "(2) నాలుగు basic types: int (42), float (3.14), str ('Asha'), bool (True).",
            "(3) 17 // 5 whole quotient 3 ఇస్తుంది; 17 % 5 division తర్వాత మిగిలిన remainder 2 ఇస్తుంది (5 * 3 + 2 = 17).",
            "(4) 0.1 + 0.2 సరిగ్గా 0.3 కాదు ఎందుకంటే decimals binary fractions లో approx store అవుతాయి; చూపించడానికి round(), compare చేయడానికి math.isclose() వాడాలి.",
            "(5) Single '=' name tag attach చేస్తుంది; double '==' రెండు values సమానమా అని compare చేసి True లేదా False ఇస్తుంది! ఇప్పుడు Video 4 concepts లోకి వెళ్దాం."
        ]
    },
    {
        "id": "p02",
        "no": 2,
        "title": "Plain Words: input(), Conversion, Functions vs Methods & Strings",
        "te": "input() ఎప్పుడూ టెక్స్ట్ ఇస్తుంది! కన్వర్షన్, ఫంక్షన్స్ vs మెథడ్స్ & స్ట్రింగ్స్",
        "accent": "#0F766E",
        "estSec": 265,
        "lines": [
            "ముందుగా Function మరియు Argument అర్థం చూద్దాం: Function అంటే ఒక name ఉన్న kitchen appliance లాంటి tool (ఉదాహరణకు print('Hi'), len('AI')); దాని brackets లోపల మనం ఇచ్చే ingredient లాంటి value ని Argument అంటాం (దీన్ని Video 9 లో మనం సొంతంగా create చేస్తాం!).",
            "User ని అడగడానికి వాడే built-in function 'input()' — ఇదొక shop assistant లాగా screen మీద question చూపించి, user టైప్ చేసి Enter కొట్టేదాకా wait చేసి, ఆ reply ని తిరిగి ఇస్తుంది.",
            "Brackets లో మనం రాసే question message (ఉదాహరణకు 'Enter your name: ') ను Prompt అంటారు — Python ఆ prompt ని new line వేయకుండా screen మీద చూపించి user typing కోసం ఎదురుచూస్తుంది.",
            "ఇక ఈ video లో అత్యంత ముఖ్యమైన big fact ఇదే: input() ALWAYS gives you text (str) — user keyboard మీద digits type చేసినా సరే! User 20 అని type చేస్తే Python '20' అనే 2-character text ఇస్తుంది, number twenty కాదు.",
            "Text తో math చేయలేం! Text '10' కి '+' తో text '20' కలిపితే 30 రాదు — రెండూ glue లా అతుక్కుపోయి '1020' వస్తుంది!",
            "అందుకే Type Conversion వాడాలి: నీళ్ళను వేరే jug లోకి పోసినట్టు str(100), int('20'), లేదా float('92.5') తో value type మార్చాలి — అప్పుడే calculate చేయగలం.",
            "కానీ ఆ text లో సరిగ్గా number లేకపోతే Python ValueError చూపిస్తుంది — అంటే bag మీద label OK కానీ ఉప్పు bag లో స్వీట్ అడిగినట్టు: int('twenty') fail అవుతుంది!",
            "ఇప్పుడు Function vs Method మధ్య difference గుర్తుంచుకోండి: Function అంటే పేరు + brackets ('len(word)'); Method అంటే ఒక value కే చెందిన button — dot తర్వాత రాస్తాం ('word.upper()', Video 7, 8, 11 లో lists/dicts తో మళ్ళీ వస్తాయి).",
            "ఇక String & Terms: String అంటే characters row — ప్రతీ character కి 0 నుంచి మొదలయ్యే position (Index) ఉంటుంది ('PYTHON'[0] = P). Slice అంటే [start:end] తో ribbon లా మధ్యలో piece cut చేయడం.",
            "Strings అనేవి Immutable — ఒకసారి print చేసిన paper లాగా, చేసిన తర్వాత అక్కడే edit చేస్తే error వస్తుంది, కాబట్టి ప్రతీ string method ఎప్పుడూ ఒక కొత్త string ని return చేస్తుంది!",
            "మరో 4 చిన్న Terms గుర్తుంచుకోండి: Whitespace అంటే spaces, tabs, new lines ('  hi  ') · Escape sequence అంటే backslash shorthand (\\n అంటే new line) · Comment అంటే '#' తర్వాత రాసుకునే human note (Python ignore చేస్తుంది) · Code point అంటే Unicode text లోని ఒక్కో brick (len('AI') = 2)!",
            "చివరగా Concatenation & f-strings: '+' తో texts అతకవచ్చు (రెండు ribbons glue చేసినట్టు), లేదా quote ముందు 'f' పెట్టి curly brackets లో variables & format specifiers ({price:.2f}) రాస్తే Python automatic గా numbers ని కూడా format చేసి print చేస్తుంది!",
            "Analogy Limit: Shop assistant ఎప్పుడూ మీరు చెప్పింది రాసుకుంటారు కానీ మీరు తప్పు answer (ఉదాహరణకు age కి word) ఇచ్చారా అని check చెయ్యరు — ఆ checking Video 5 నుంచి మీరే చేయాలి!"
        ]
    },
    {
        "id": "p03",
        "no": 3,
        "title": "Two Core Pictures: Input Pipeline & Slicing Cut Marks",
        "te": "5-స్టెప్ ప్రోగ్రామ్ పైప్‌లైన్ & స్ట్రింగ్ స్లైసింగ్ కట్ మార్క్స్ చిత్రం",
        "accent": "#2563EB",
        "estSec": 180,
        "lines": [
            "User తో మాట్లాడే ప్రతీ real program లో కనిపించే 5-step Pipeline picture ఇదే — దీన్ని ఎప్పుడూ మర్చిపోకండి:",
            "Step 1 లో User keyboard మీద type చేస్తారు · Step 2 లో input() ఆ answer ని TEXT గా ఇస్తుంది · Step 3 లో int() లేదా float() దానిని Number గా మారుస్తుంది · Step 4 లో Calculate చేస్తాం · Step 5 లో f-string నీట్ గా sentence లో print చేస్తుంది!",
            "ఇప్పుడు String Positions (Indexes) చూద్దాం: 'PYTHON' అనే 6-letter word లో ఎడమ నుంచి కుడికి 0, 1, 2, 3, 4, 5 indexes ఉంటాయి.",
            "అలాగే కుడివైపు చివరి నుంచి వెనక్కి లెక్కపెట్టడానికి negative indexes ఉంటాయి: చివరి letter 'N' index -1, 'O' -2, 'H' -3, 'T' -4, 'Y' -5, మరియు మొదటి 'P' -6!",
            "ఇక Slicing లో ఎందుకు ఎప్పుడూ END index వదిలేస్తారో పూర్తిగా అర్థమయ్యే ఒక super simple trick చూద్దాం: Cut Marks picture!",
            "Characters కి పైన లేదా కింద కాదు, characters మధ్యలో 0, 1, 2, 3, 4, 5, 6 అని scissors cut marks ఉన్నాయని ఊహించుకోండి!",
            "ఉదాహరణకు word[2:5] అంటే: cut mark 2 దగ్గర కట్ చేసి, cut mark 5 దగ్గర stop చేయండి — మధ్యలో మిగిలి ఉన్న characters T, H, O = 'THO'!",
            "అందుకే end number 5 బయట ఉండిపోతుంది (cut ఆగిపోయే mark కాబట్టి!), మరియు slice లో ఎన్ని letters వస్తాయో ముందే చెప్పాలంటే simple గా 5 - 2 = 3 (end minus start)!",
            "ఇప్పుడు 10 seconds pause చేసి predict చేయండి! ఇదే cut marks వాడి 'PYTHON' లో word[1:4] ఏమవుతుంది? Cut mark 1 నుంచి 4 మధ్యలో Y, T, H (4 - 1 = 3 letters) కాబట్టి answer 'YTH'!"
        ]
    },
    {
        "id": "p04",
        "no": 4,
        "title": "Live Lab 1: user_input.py, the '1020' Text Trap & EOFError",
        "te": "లైవ్ ల్యాబ్ 1: input() టెక్స్ట్ ట్రాప్ ('10' + '20' = '1020') & EOFError",
        "accent": "#1D4ED8",
        "estSec": 310,
        "lines": [
            "Lab 1 కోసం terminal లో 'mkdir video-04-input-strings' మరియు 'cd video-04-input-strings' లోకి వెళ్లి Video 2 లా Python 3.14 .venv క్రియేట్ చేసి Open Folder + Select Interpreter చేయండి; file: 'user_input.py'.",
            "Lines 1-6 టైప్ చేద్దాం: name = input('Enter your name: '), city = input('Enter your city: '), ఆపై Name, City, మరియు type(name) print చేస్తాం (typing 2x speed badge తో ఉంటుంది — run చేశాక terminal లోకి zoom చేసి click చేసి answers type చేయండి!).",
            "Run చేయకముందే 8 seconds pause చేసి predict చేయండి: program wait చేస్తుంది కదా — ఆపై last line 'type(name)' screen మీద ఏం చూపిస్తుంది?",
            "Real terminal output (presenter Asha మరియు Vijayawada టైప్ చేసి Enter నొక్కారు): Enter your name: Asha, Enter your city: Vijayawada, Name: Asha, City: Vijayawada, మరియు last line <class 'str'>!",
            "గమనించండి: prompts screen మీదే ఉన్నాయి, మీరు type చేసిన answers పక్కనే కనిపిస్తున్నాయి! ఎప్పుడైనా program freeze అయినట్టు కనిపిస్తే అది మీ input కోసం wait చేస్తోంది అని అర్థం — మధ్యలో ఆపాలంటే Ctrl+C నొక్కండి.",
            "6-Step Trace Table చూడండి: Step 1 లో Line 1 prompt చూపించి wait చేస్తుంది · Step 2 లో Asha టైప్ చేయగానే 'name -> \"Asha\"' tag అంటుకుంటుంది.",
            "Steps 3-4 లో 'Enter your city: ' అడిగి Vijayawada చదివి 'city -> \"Vijayawada\"' tag అంటుకుంటుంది · Steps 5-6 లో values మరియు <class 'str'> print అవుతాయి!",
            "ఇప్పుడు ప్రతీ Python beginner కనీసం ఒక్కసారైనా పడే famous trap చూద్దాం — కొత్త file 'add_text_numbers.py': a = input('Enter first number: '), b = input('Enter second number: '), print(a + b), print(type(a)).",
            "10 seconds pause చేసి predict చేయండి! User 10 మరియు 20 అని type చేస్తే Python 30 ప్రింట్ చేస్తుందా లేక ఇంకేమైనా ప్రింట్ చేస్తుందా?",
            "Real output చూడండి: 1020 మరియు <class 'str'>! 30 అస్సలు రాలేదు! ఎందుకంటే input() ఇచ్చిన '10' మరియు '20' రెండూ TEXT — text కి '+' పెడితే రెండూ glue లా అతుక్కుపోయి '1020' వస్తుంది (Python మీరు అడిగిందే చేసింది, మీరు అనుకున్నది కాదు!).",
            "4-Step Trace & Table B చూడండి: '10' + '20' (str + str -> '1020'), 10 + 20 (int + int -> 30), int('10') + int('20') (30), '10' * 3 ('101010'), 'ab' * 3 ('ababab')!",
            "చివరగా ఒక real error case: automated testing లో లాగా అసలు ఏ input ఇవ్వకుండానే input() run అయితే, input() final newline remove చేస్తుంది కానీ input లేనప్పుడు last line లో 'EOFError: EOF when reading a line' అని ఆగిపోతుంది."
        ]
    },
    {
        "id": "p05",
        "no": 5,
        "title": "Live Lab 2: Type Conversion, Cutting Decimals & ValueError",
        "te": "లైవ్ ల్యాబ్ 2: int(), float(), str() కన్వర్షన్ & ValueError ట్రాప్స్",
        "accent": "#0284C7",
        "estSec": 320,
        "lines": [
            "ఇప్పుడు Lab 2 — 'type_conversion.py': ముందు మూడు values తీసుకుని a = '20' ని x = int(a), b = '92.5' ని y = float(b), c = 100 ని z = str(c) గా మార్చి వాటి values & types print చేస్తున్నాం.",
            "కింద మరో 4 special lines రాశాం: int(20.9), int(-20.9), float(7), మరియు int(float('20.5'))!",
            "20 seconds pause చేసి ఆ చివరి 4 lines outputs ని predict చేయండి! ముఖ్యంగా int(20.9) మరియు int(-20.9) ఎంత ఇస్తాయో చాలా జాగ్రత్త!",
            "Real outputs ఇవే: 20 <class 'int'>, 92.5 <class 'float'>, 100 <class 'str'>, మరియు ఆ చివరి 4 lines: 20, -20, 7.0, మరియు 20!",
            "Trace చూడండి: int(20.9) 21 కి round చేయదు — decimal తర్వాత ఉన్నది మొత్తం కత్తిరించి 20 ఇస్తుంది! అలాగే int(-20.9) zero వైపుగా -20 ఇస్తుంది (Video 3 లో నేర్చుకున్న '//' కి భిన్నం!).",
            "Line 15 లో float(7) 7.0 గా మారింది · మరియు Line 16 'int(float(\"20.5\"))' చూడండి: '20.5' ని ముందు float(20.5) గా మార్చి, ఆపై int(20.5) తో 20 తీసుకోవడం — మన main project లో ఈ pattern వాడతాం!",
            "ఇప్పుడు 'add_numbers.py' లో a = int(input(...)), b = int(input(...)) రాసి 10 మరియు 20 ఇస్తే Total: 30 వచ్చింది! Line 1 ని inside-out చదవండి: ముందు input() text ఇస్తుంది, int() దానిని number చేస్తుంది, tag 'a' దానికి అంటుకుంటుంది.",
            "అలాగే decimals కూడాలంటే 'add_decimals.py' లో float(input(...)) వాడి 10.5 మరియు 20.5 ఇస్తే real output Total: 31.0 వచ్చింది!",
            "Planned Mistake 1A (Break It): add_numbers.py మళ్ళీ run చేసి second number దగ్గర 'twenty' అనే word టైప్ చేద్దాం.",
            "Traceback last line చదవండి: ValueError: invalid literal for int() with base 10: 'twenty'! Quotes లో మనం టైప్ చేసిన 'twenty' చూపించి Python దాన్ని whole number చేయలేనని చెప్పింది.",
            "Planned Mistake 1B (Sneakier one): మళ్ళీ run చేసి second number దగ్గర '20.5' type చేద్దాం — 20.5 నంబర్ లానే కనిపించినా మళ్ళీ ValueError: invalid literal for int() with base 10: '20.5' వచ్చింది!",
            "int() decimal dot ఉన్న text ని తిరస్కరిస్తుంది! కాబట్టి user decimal ఇవ్వొచ్చనిపిస్తే float() లేదా int(float()) వాడండి — ముందుగా check చేయడం Video 5 లో, error ని catch చేసి friendly గా handle చేయడం Video 10 లో నేర్చుకుంటారు. [Fix]!"
        ]
    },
    {
        "id": "p06",
        "no": 6,
        "title": "Live Lab 3: Indexing, Slicing, String Methods & Immutability",
        "te": "లైవ్ ల్యాబ్ 3: స్లైసింగ్, స్ట్రింగ్ మెథడ్స్ & స్ట్రింగ్స్ ఎందుకు మారవు (Immutable)",
        "accent": "#0F766E",
        "estSec": 330,
        "lines": [
            "ఇప్పుడు Lab 3 — 'strings_lab.py' (word = 'PYTHON'): మొదట single indexes word[0], word[1], word[-1], ఆపై slices word[0:3], word[2:5], word[:3], word[3:], word[::-1], word[::2], మరియు len(word) run చేద్దాం.",
            "20 seconds pause చేసి lines 7 నుంచి 13 దాకా output మన cut marks picture ఉపయోగించి paper మీద predict చేయండి!",
            "Real output చూడండి: P, Y, N, PYT, THO, PYT, HON, NOHTYP (మొత్తం word reverse అయింది!), PTO (0, 2, 4 indexes మాత్రమే!), మరియు len = 6!",
            "3 rules గుర్తుంచుకోండి: start వదిలేస్తే beginning నుంచి (:3 -> PYT) · end వదిలేస్తే చివరి వరకు (3: -> HON) · 3rd number step ('-1' వెనక్కి తిప్పి reverse చేస్తుంది, '2' ప్రతీ second character తీసుకుంటుంది); last index ఎప్పుడూ len - 1 (ఇక్కడ 5).",
            "ఇప్పుడు 'string_methods.py': text = '  hello python  ' (రెండు చివరలా 2 spaces ఉన్నాయి; quotes స్పష్టంగా చూడటానికి మనం repr() వాడాం).",
            "Real outputs చూడండి: repr(text) = '  hello python  ' · upper() -> '  HELLO PYTHON  ' · lower() -> '  hello python  ' · title() -> '  Hello Python  ' (ప్రతీ word first letter capital!).",
            "strip() -> 'hello python' (రెండు చివరల extra spaces తీసేస్తుంది — user inputs కి ఇది gold!) · replace('python','AI') -> '  hello AI  ' · మరియు len(text) 16 (spaces ని కూడా కౌంట్ చేస్తుంది!), కానీ len(text.strip()) = 12!",
            "Optional bonus 'string_extras.py' లో split(), join(), 'python' in clean, startswith(), count('l') -> 2, find('python') -> 6, మరియు కనిపించకపోతే find('java') -> -1 కూడా టెస్ట్ చేశాము.",
            "Planned Mistake 2 (Break It - err_immutable.py): word = 'PYTHON' రాసి, Line 2 లో word[0] = 'J' అని direct గా మార్చడానికి try చేద్దాం.",
            "Last line: TypeError: 'str' object does not support item assignment! ఎందుకంటే Strings Immutable — ఒక printed page మీద directly అక్షరం చెరిపి మార్చలేం, మార్చాలంటే కొత్త string తయారు చేసుకోవాలి!",
            "దీని వల్లే జరిగే సాధారణ తప్పు 'immutable_methods.py' లో చూడండి: text = 'hello' రాసి Line 2 లో 'text.upper()' అని call చేసి Line 3 లో print(text) చేస్తే — ఇంకా 'hello' నే print అవుతుంది!",
            "ఎందుకంటే upper() కొత్త 'HELLO' చేసింది కానీ మనం దానికి tag పెట్టక గాలిలో పారేశాం! Line 5 లో 'text = text.upper()' అని tag తిరిగి పెడితేనే [FIX] అయి 'HELLO' print అవుతుంది — ఎప్పుడూ method result ని save చేయండి!"
        ]
    },
    {
        "id": "p07",
        "no": 7,
        "title": "Live Lab 4: Concatenation, f-Strings, Formatting & TypeError",
        "te": "లైవ్ ల్యాబ్ 4: '+' జాయినింగ్ vs f-స్ట్రింగ్స్ ({:.1f}, {:,}) & TypeError",
        "accent": "#2563EB",
        "estSec": 230,
        "lines": [
            "ఇప్పుడు Lab 4 — 'concat_fstring.py': name = 'Asha', age = 19, percent = 72.456 తీసుకుని '+' concatenation, f-strings, format specifiers, అలాగే sep/end printing చూద్దాం.",
            "10 seconds pause చేసి predict చేయండి! వీటిలో ఏ print lines f-strings వాడాయి మరియు Line 8 ('Total fees: Rs {1234567:,}') output ఎలా వస్తుంది?",
            "Real outputs ఇవే: 'Name: Asha', 'Age: 19', 'Asha is 19 years old and scored 72.5%' (dot 1f తో 72.456 72.5 కి round అయ్యింది!), 'Total fees: Rs 1,234,567'!",
            "Alignment కూడా చూడండి: {name:>10} 10 width లో right-align ('      Asha'), {name:<10} left-align ('Asha      '), {age:^7} center ('  19   ') · 'ab' * 3 = 'ababab'!",
            "కింది 3 lines printing tricks: 'Line 1\\nLine 2' లో backslash n new line ఇస్తుంది · sep='' అంటే items మధ్య space తీసేసి 'Rs250' · end='...' next print ని అదే line లో 'Loading...done' అని కలిపేస్తుంది!",
            "Format Specifier warning (Indian readers కోసం [E]): {1234567:,} international thousands grouping (1,234,567) ఇస్తుంది, Indian lakhs grouping (12,34,567) ఇవ్వదు!",
            "Plus '+' తో number కలపాలంటే 'Age: ' + str(age) అని మనమే మార్చాలి; కానీ f-string లో curly brackets {age} పెడితే Python automatic గా convert చేస్తుంది కాబట్టే course అంతా f-strings వాడతాం!",
            "Planned Mistake 3 (Break It - err_concat.py): age = 19 రాసి Line 2 లో print('Age: ' + age) run చేద్దాం.",
            "Last line: TypeError: can only concatenate str (not 'int') to str! '+' రెండు texts కలపగలదు లేదా రెండు numbers కూడగలదు, కానీ text + number చేయలేదు. [Fix]: str(age) లేదా f'Age: {age}' వాడండి!"
        ]
    },
    {
        "id": "p08",
        "no": 8,
        "title": "Live Lab 5: Student Card Program (20.5 -> 20 & 'nineteen' Error)",
        "te": "లైవ్ ల్యాబ్ 5: స్టూడెంట్ కార్డ్ ప్రాజెక్ట్ (.title, .strip, 20.5 రన్ & Break It 4)",
        "accent": "#1D4ED8",
        "estSec": 240,
        "lines": [
            "ఇప్పుడు Lab 5 — Video 4 యొక్క main project 'student_card.py': పైన '#' తో human note comment రాసి, 3 blocks లో టైప్ చేద్దాం — ముందు 3 questions (name, age_text, percent_text), ఆపై conversions, చివర card print.",
            "Lines 6-8: age = int(float(age_text)), percent = float(percent_text), clean_name = name.strip().",
            "10 seconds pause చేసి predict చేయండి: user name ని ముందు వెనుక spaces మరియు small letters లో ('  ravi kumar  ') టైప్ చేస్తే Line 12 ({clean_name.title()}) ఏం print చేస్తుంది?",
            "Normal run real output ('  ravi kumar  ', 19, 72.456): --- STUDENT CARD --- Name: Ravi Kumar, Age: 19, Percentage: 72.5%, Initial: R, మరియు Name length: 10 characters!",
            "ఇప్పుడు '20.5' Run (asha rao, 20.5, 88): గమనించండి program అస్సలు crash అవ్వలేదు! int(float('20.5')) ముందు 20.5 float చేసి తర్వాత 20 గా cut చేసింది -> Name: Asha Rao, Age: 20, Percentage: 88.0%, Initial: A, Name length: 8!",
            "Trace Table (first run): Lines 2-4 అన్నీ TEXT లా చదివి 3 tags ఇస్తాయి · Line 6 int(float('19')) -> 19 · Line 7 72.456 · Line 8 clean_name -> 'ravi kumar' (10 chars) · Line 12 .title() 'Ravi Kumar' చేస్తుంది · Line 14 .1f 72.5% చేస్తుంది · Line 15 clean_name[0].upper() 'R' ఇస్తుంది!",
            "Planned Mistake 4 (Break It): student_card.py మళ్ళీ run చేసి 'ravi', age దగ్గర word 'nineteen', ఆపై '70' type చేద్దాం.",
            "Traceback last line (Line 6 దగ్గర): ValueError: could not convert string to float: 'nineteen' — మన code user మంచిగా numbers ఇస్తారనే నమ్మకం మీదే నడుస్తుంది కాబట్టి percentage దగ్గరకు వెళ్ళకముందే stop అయింది! Video 5 (if) & Video 10 (try/except) లో దీన్ని friendly గా fix చేయడం నేర్చుకుంటారు!"
        ]
    },
    {
        "id": "p09",
        "no": 9,
        "title": "Advanced Habits (eval Security, round, isdigit) & Tier 1–2 Practice",
        "te": "అడ్వాన్స్‌డ్ అలవాట్లు (eval జాగ్రత్త, round/isdigit ట్రాప్స్) & టైర్ 1–2 ప్రాక్టీస్",
        "accent": "#6D28D9",
        "estSec": 230,
        "lines": [
            "ఇప్పుడు Violet [ADVANCED] Slide — 'Habits that stop bugs before they start' మరియు advanced_traps.py యొక్క real output (అందులోని try block Video 10 లో వస్తుంది, ప్రస్తుతానికి results చదవండి):",
            "Habit 1: raw text కి age_text అని, converted number కి age అని వేర్వేరు names పెట్టండి — ఎప్పటికీ confuse అవ్వరు · Habit 2: ఎప్పుడూ ముందు strip(), ఆపై convert!",
            "Habit 3: int(20.9) = 20, int(-20.9) = -20 (cut మాత్రమే); కానీ round() halves మీద EVEN neighbour కి వెళుతుంది! Real output: round(20.5) = 20, round(21.5) = 22, మరియు round(22.5) = 22! (Money rounding కి తర్వాత better tool నేర్చుకుంటాం.)",
            "Habit 4: digits check చేయడానికి isdigit() మీద ఆధారపడకండి — '20.5'.isdigit() & '-5'.isdigit() False ఇస్తాయి, కానీ superscript '²'.isdigit() True ఇచ్చి int('²') దగ్గర ValueError తో crash చేస్తుంది! Real fix: Videos 5 (if) + 10 (try).",
            "Habit 5 & Code points: bool('False') output True! ఎందుకంటే empty కాని ఏ string అయినా True · అలాగే len('नमस्ते') = 6 మరియు len('తెలుగు') = 6 (characters combined గా కనిపించినా len Unicode code points లెక్కపెడుతుంది!).",
            "IMPORTANT SECURITY RULE [K]/[S]: user type చేసిన text ని ఎట్టి పరిస్థితుల్లోనూ 'eval()' అనే function కి ఇవ్వకండి — ఎందుకంటే user type చేసిన ఏ harmful code నైనా అది run చేసేస్తుంది!",
            "ఇవే Video 4 లోని 10 Main Traps recap: input() always str · '10'+'20'='1020' · int('20.5') fails · int() cuts vs round() even · index 0..len-1 · slice end left out · immutable strings (text.upper() alone lost!) · 'Age: '+19 error · bool('False') True · never eval()!",
            "Practice Tier 1 Walkthrough: 'ARTIFICIAL' (indexes 0..9) లో word[3:7] cut marks 3 నుంచి 7 వరకు I, F, I, C = 'IFIC'! Tier 1A answers: str, int, float, str, '55' (str), 10 (int), '555' (str), 6 (int); Tier 1B: A, L, ART, IFIC, CIAL, ATFCA, LAI (word[::-1] 'LAICIFITRA' లో మొదటి 3!); Tier 1C: litres = float(input('Litres: ')).",
            "Tier 2 Fading Example: '  data science  '.strip().title() -> ముందు strip 'data science', ఆపై title 'Data Science' · Q1 'Python', Q2 2, Q3 'AIAIAI!', Q4 'gin', Q5 'eer', Q6 '3.14', Q7 '2,500,000', Q8 'abc', Q9 '105', Q10 15!"
        ]
    },
    {
        "id": "p10",
        "no": 10,
        "title": "Tier 3 Shop Bill, Error Table A, Interview Q&A & 8-Q Quiz",
        "te": "టైర్ 3 బిల్లు ప్రాజెక్ట్, ఎర్రర్ టేబుల్ A, ఇంటర్వ్యూ ప్రశ్నలు & 8-క్విజ్",
        "accent": "#6D28D9",
        "estSec": 230,
        "lines": [
            "Tier 3 Challenge — 'shop_bill_input.py' (Videos 3 arithmetic + Video 4 input/formatting కలిపి): customer, price, quantity, gst_percent అడిగి neat bill ప్రింట్ చేయడం.",
            "Typed test ('  sunita devi ', 249.5, 3, 18) real output: Customer: Sunita Devi, Subtotal: Rs 748.50, GST: Rs 134.73, Total: Rs 883.23 (2 decimals & thousands commas తో)! Extra challenge (3.0 crash కాకుండా): quantity = int(float(input('Quantity: ')))!",
            "Table A — Real Errors Appendix (మొత్తం 6 error lines recap): ValueError 3 రకాలు ('twenty' non-int, '20.5' decimal text for int, 'nineteen' non-number float) · TypeError 2 రకాలు (word[0]='J' immutable & 'Age: '+age text+int) · EOFError (no input line).",
            "Exam & Interview Timing Tips (coaching suggestion): Slicing దగ్గర ప్రతీ letter కింద index & మధ్యలో cut marks రాసి end - start = length లెక్కించండి (20-30s); Method chain లో ఒక్కో step result రాయండి; ముఖ్యంగా ప్రతీ value ని 'ఇది text ఆ లేక number ఆ?' అని అడిగితే 90% traps పోతాయి!",
            "8 Model Interview Q&As (30-second format): (1) input() ఎప్పుడూ string ఇస్తుంది · (2) '10'+'20' రెండు strings కాబట్టి '+' వాటిని join చేసి '1020' ఇస్తుంది · (3) int('20.5') ValueError ఇస్తుంది, int(float('20.5')) 20 ఇస్తుంది.",
            "(4) word[::-1] string reverse చేస్తుంది · (5) 'PYTHON'[2:5] -> 'THO' (end index 5 left out) · (6) Strings immutable కావు (TypeError, methods కొత్త string ఇస్తాయి) · (7) f-strings auto-convert, '+' కి str() కావాలి · (8) strip() రెండు వైపుల whitespace తీసి కొత్త string ఇస్తుంది.",
            "ఇక 8-Question Quiz చెక్ చేసుకోండి: Q1 input() return type? Option C str · Q2 '10'+'20'? Option B '1020' · Q3 int('20.5')? Option C raises ValueError · Q4 int(-20.9)? Option B -20 (decimals cut!).",
            "Q5 'PYTHON'[2:5]? THO · Q6 word[::-1]? word reversed · Q7 word[0]='J'? TypeError (strings can't change in place) · Q8 safest sentence format? Option B f'Age: {age}'!"
        ]
    },
    {
        "id": "p11",
        "no": 11,
        "title": "One-Page Cheat Sheet, Self-Audit, Spaced Review & Video 5 Teaser",
        "te": "వన్-పేజ్ చీట్ షీట్, హోంవర్క్, స్పేస్డ్ రివ్యూ & వీడియో 5 టీజర్",
        "accent": "#15803D",
        "estSec": 160,
        "lines": [
            "సరే, Video 4 లో నేర్చుకున్నదంతా ఒక One-Page Cheat Sheet లో final గా చూసుకుందాం!",
            "Pipeline: input('prompt') ఎప్పుడూ text ఇస్తుంది -> convert: int(text), float(text), str(value) -> safe whole number from '20.5': int(float(text)) (int cuts decimals) -> calculate -> f-string!",
            "Indexing & Slicing: index 0 నుంచి (-1 చివరిది), [start:end] లో end వదిలేస్తుంది, [::-1] reverse, [::2] ప్రతీ second char; methods (upper, lower, title, strip, replace) కొత్త strings return చేస్తాయి, len() characters count చేస్తుంది!",
            "Formatting & Errors: '+' తో text+text మాత్రమే, better f'{x:.2f}' / '{x:,}' / '{s:>10}' / sep / end / \\n; ValueError, TypeError, EOFError వస్తే last line ముందు చదవండి — మరియు user text ని అస్సలు eval() కి ఇవ్వకండి!",
            "ఈ రోజు మీ Homework: Tier 1, Tier 2, Tier 3 (shop_bill_input.py) పూర్తి చేసి, student_card.py ని 20.5 decimal age తో సహా రకరకాల answers ఇచ్చి run చేయండి (Light Modern, 24 px editor / 22 px terminal, typing దగ్గర terminal zoom చేయండి!).",
            "Self-Audit Note: Video 4 files అన్నీ Linux Python 3.14.6, 3.13.14, 3.12.3 మీద interactive pseudo-terminal లోనూ (3.13/3.14 లో terminal error text colour లో ఉండొచ్చు; 3.12 లో 5 error messages లో extra ^ line ఉంటుంది), మన Windows Python 3.13.7 లోనూ run చేసి verify చేశాము; input/int/float/str docs 28 Nov 2026 న check చేశాము.",
            "Day 1, Day 7, మరియు Day 30 న నోట్స్ చూడకుండా ఈ 5 questions review చేయండి: (1) input() ఎప్పుడూ ఏం return చేస్తుంది? (2) '20.5' ని safe గా int 20 చేసే line రాయండి.",
            "(3) Cut marks వాడి 'PYTHON'[1:4] slice చేయండి, (4) text.upper() ఒక్కటే ఎందుకు ఏం మార్చదు? (5) print('Age: ' + str(age)) ని f-string గా తిరిగి రాయండి.",
            "Next — Video 5 లో మీ programs సొంతంగా decisions తీసుకోవడం నేర్చుకుంటాయి: 'Conditions: if, elif and else' — అక్కడ కలుద్దాం, చూసినందుకు చాలా ధన్యవాదాలు!"
        ]
    }
]

BANNED = [
    "పూర్ణాంకం", "శేషం", "దశాంశ", "కూడిక", "తీసివేత", "గుణకారం",
    "సమీకరణం", "సంభావ్యత", "ఘట్టం", "సారాంశం", "భాషా", "చరరాశి",
    "దత్తాంశం", "స్థిరాంకం", "భాగహారం"
]
for s in SCENES:
    for ln in [s["te"]] + s["lines"]:
        for b in BANNED:
            assert b not in ln, f"Found banned word {b} in {s['id']}: {ln}"

for s in SCENES:
    for i, ln in enumerate(s["lines"]):
        for ch in ln:
            cp = ord(ch)
            assert cp < 128 or (0x0C00 <= cp <= 0x0C7F) or (0x0900 <= cp <= 0x097F) or ch in "—–’‘“”₹λ·→×÷|▶≠²", f"Unexpected char {ch} in {s['id']}[{i}]: {ln}"

with open("src/AICourseV4/script.te.json", "w", encoding="utf-8") as f:
    json.dump(SCENES, f, ensure_ascii=False, indent=2)

ts_lines = [
    "// Natural spoken Telugu + English (Tenglish) script for Video 4 (Video Pack v1.0).",
    "export type SceneMeta = { id: string; no: number; title: string; te: string; accent: string; estSec: number; lines: string[] };",
    "export const SCENES: SceneMeta[] = " + json.dumps(SCENES, ensure_ascii=False, indent=2) + ";"
]
with open("src/AICourseV4/script.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

total_lines = sum(len(s["lines"]) for s in SCENES)
total_words = sum(len(ln.split()) for s in SCENES for ln in s["lines"])
print(f"Generated V4: {len(SCENES)} scenes, {total_lines} lines, {total_words} words!")
for i, s in enumerate(SCENES):
    print(f"  idx={i} id={s['id']} ({len(s['lines'])} lines): {s['title']}")
