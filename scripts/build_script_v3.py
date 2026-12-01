# -*- coding: utf-8 -*-
"""
Generates src/AICourseV3/script.te.json and src/AICourseV3/script.ts
for Video 3 — Variables, Data Types and Operators (Video Pack v1.0).

Target: ~34-36 minutes (matching 35m target, safely >= 30m) in natural spoken
conversational Telugu + English (Tenglish) at te-IN-MohanNeural +0%.
Zero complex/bookish Telugu words; complete Section 5 Term Boxes (17),
Section 6 Labs 1-4 + 8 Error Demos, Section 8 Tables A/B + Precedence/Comparison
Traces, Section 9 9 Traps + Exam Tips + 8 Interview Q&As, Section 10 Tier 1-3,
Section 11 8-Q Quiz, Section 12 Cheat Sheet & Day 1/7/30 Review.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

SCENES = [
    {
        "id": "k01",
        "no": 1,
        "title": "Welcome, Course Goals & Video 2 Warm-Up",
        "te": "స్వాగతం, లక్ష్యాలు & వీడియో 2 నుండి 5 రీక్యాప్ ప్రశ్నలు",
        "accent": "#1D4ED8",
        "estSec": 150,
        "lines": [
            "Welcome back! Complete AI Engineer Course లోని Video 3 కి స్వాగతం — ఇక్కడి నుంచి Module 1: Python Foundations నిజంగా మొదలవుతుంది!",
            "Video 2 లో setup అంతా పూర్తి చేసి check_setup.py ద్వారా 'OK' అని చూశాం కాబట్టి, ఈ రోజు నుంచి మీరు మీ సొంత hands తో అసలైన Python code రాయబోతున్నారు.",
            "ఈరోజు మన పని చాలా simple కానీ super important: (1) Computer లో information ని store చేయడం, (2) ఆ information ఏ type లో ఉందో గుర్తించడం, మరియు (3) దానితో calculations చేయడం!",
            "ఈ 35-minute video మొత్తం కేవలం మూడు main words చుట్టూ తిరుగుతుంది: Variable, Data Type, మరియు Operator — వీటితోనే చివర్లో మీరు 2 real calculators (shop bill మరియు report card) స్వయంగా తయారు చేస్తారు!",
            "మొదట ఒక నిజాయితీ reminder: ఇంతకుముందు మీకు coding experience అస్సలు లేకపోయినా ఫర్వాలేదు, school level math చాలు! ఈ video లోని అన్ని labs ని Linux Python 3.14.6, 3.13.14, 3.12.3 మీద run చేసి, మన Windows Python 3.13.7 లోనూ verify చేశాము.",
            "ఈ video పూర్తయ్యేసరికి మీరు సాధించే 5 outcomes ఇవే: ఒకటి — variable అంటే value కి అంటించిన name tag అని అర్థం చేసుకొని, '=' symbol ని (equal కాదు, attach అని) సరిగ్గా వాడటం.",
            "రెండు — value చూడగానే నాలుగు basic types (int, float, str, bool) గుర్తించి type() తో check చేయడం · మూడు — సరైన variable names ఎంచుకోవడం, తప్పు names ఎందుకు fail అవుతాయో చెప్పడం.",
            "నాలుగు — brackets మరియు precedence ప్రకారం math expressions hand తో calculate చేయడం (negative numbers తో // మరియు % తో సహా!), అలాగే 0.1 + 0.2 ఎందుకు exact 0.3 కాదో explain చేయడం.",
            "ఐదు — comparison మరియు logical operators తో True లేదా False outputs తెచ్చి, మన 2 calculators నిర్మించడం! ముందు Video 2 నుంచి 5 warm-up questions చూద్దాం.",
            "Screen మీద Video 2 నుంచి 5 retrieval questions ఉన్నాయి — 20 seconds pause చేసి నోట్స్ చూడకుండా మీ paper మీద answers రాయండి!",
            "ఇవిగో answers check చేసుకోండి: (1) VS Code లో కలిసి పనిచేసే 3 pieces: VS Code code రాసే editor, Python extension దాన్ని connect చేస్తుంది, Python interpreter code run చేస్తుంది.",
            "(2) మనం ఇప్పుడు ఏ folder లో ఉన్నామో pwd చూపిస్తుంది; ఒక్క step పైకి వెళ్ళడానికి cd .. వాడతాం.",
            "(3) ప్రతి project కి Python 3.14 తో virtual environment ఎందుకు? PC లో వేరే versions ఉన్నా మన project ఎప్పుడూ మనం ఎంచుకున్న Python 3.14 నే వాడాలంటే!",
            "(4) ModuleNotFoundError వస్తే సాధారణంగా ఆ package ప్రస్తుత Python లో install అవ్వలేదు, లేదా మీరు వేరే Python లో run చేస్తున్నారు.",
            "(5) ఏ error message వచ్చినా చివరి line (last line) ని ముందు చదవాలి! సరే, ఇప్పుడు అసలైన Python concepts లోకి వెళ్దాం."
        ]
    },
    {
        "id": "k02",
        "no": 2,
        "title": "Variables, Assignment, Data Types & Naming Rules",
        "te": "వేరియబుల్స్ (నేమ్ ట్యాగ్స్), 4 డేటా టైప్స్ & నేమింగ్ రూల్స్",
        "accent": "#0F766E",
        "estSec": 270,
        "lines": [
            "మొదటి ముఖ్యమైన Term Boxes — Variable, Value, మరియు Assignment: Video 1 లో మనం variable ని ఒక named box అనుకున్నాం కదా, initial గా అది బానే ఉంటుంది కానీ ఇప్పుడు ఇంకా accurate picture తీసుకుందాం: Variable అంటే ఒక Name Tag!",
            "Value (ఉదాహరణకు 250, 3.5, 'Asha', True) అనేది అసలైన item అయితే, Variable అనేది దానిమీద అంటించిన name tag. మనం price = 250 అని రాసినప్పుడు, '250 అనే value కి price అనే tag అంటించు' అని అర్థం.",
            "ఇక్కడే అందరూ చేసే పెద్ద పొరపాటు జాగ్రత్త: Assignment లో ఉండే ఒక్క '=' symbol కి అర్థం 'equals' కాదు! దాని అర్థం 'attach' (అంటించు) — తర్వాత మనం 'సమానమా?' అని అడగడానికి వేరే double equals '==' symbol నేర్చుకుంటాం.",
            "Analogy Limit ఎందుకు? Box picture లో ఒకే value కి రెండు names ఉండటం మరియు tag ని వేరే value కి మార్చడం సరిగ్గా కనిపించవు; Name Tag picture లో అయితే ఒక tag ని ఇంకో item కి అంటించొచ్చు, రెండు tags ఒకే item ని point చేయొచ్చు!",
            "ఇప్పుడు Data Type చూద్దాం: వంటింట్లో sugar jar కి ఒక label, salt jar కి ఒక label ఉన్నట్టు — ప్రతి value కి ఒక type ఉంటుంది, మనం ఆ value తో ఏ పనులు చేయవచ్చో అదే నిర్ణయిస్తుంది (రెండు numbers ని multiply చేయగలం కానీ పేరును multiply చేయలేం).",
            "Python లో 4 basic data types ఉన్నాయి: మొదటిది Integer (int) — decimal point లేని whole numbers (ఉదాహరణకు 42, -7, 0 — వస్తువులు count చేసినట్టు).",
            "రెండోది Float — decimal point ఉన్న numbers (3.14, 249.5, 4.0 — తూకం మీద కొలిచినట్టు; గుర్తుంచుకోండి 4 అనేది int కానీ 4.0 అనేది float!).",
            "మూడోది String (str) — quotation marks లోపల రాసే text ('Asha' లేదా \"42\" — కాగితం మీద రాసిన note లాగా; ఇవి Video 4 లో detail గా వస్తాయి).",
            "నాలుగోది Boolean (bool) — కేవలం రెండే possible values ఉంటాయి: True లేదా False (ఒక light switch ON/OFF లాగా; ఇవి Video 5 లో main hero అవుతాయి). ఏ value యొక్క type తెలుసుకోవడానికైనా type() వాడతాం!",
            "ఇప్పుడు Variable Naming Rules చూద్దాం: పేరు లోపల letters, digits, మరియు underscore (_) మాత్రమే వాడాలి — అస్సలు digit తో start చేయకూడదు (2nd_place తప్పు).",
            "పేరులో spaces ఉండకూడదు (my name తప్పు), మరియు hyphen (-) వాడకూడదు (my-score లో '-' ని Python minus గా చదువుతుంది!).",
            "Python Case-sensitive: అంటే capital మరియు small letters పూర్తిగా వేర్వేరు! Score మరియు score అనేవి రెండు వేరే name tags అవుతాయి.",
            "అలాగే Python తనకోసం దాచుకున్న Keyword (reserved word) లను variable name గా వాడకూడదు (traffic signal colour లాగా!) — class, if, for లాంటి 35 keywords మరియు 4 soft keywords (_, case, match, type) Python 3.12, 3.13, 3.14 లో ఉన్నాయి.",
            "Style Rule (PEP 8 ప్రకారం): Python programmers variable names ని small letters లో underscore తో కలిపి రాస్తారు — ఉదాహరణకు total_marks — దీన్నే snake_case అంటారు.",
            "చివరగా 3 Operator term boxes & families: Operator అంటే calculator buttons (+, -, *, /, //, %, **, ==, and) లాగా పనిచేసే symbol; దానికి ఇచ్చే values ని Operand అంటాం (17 + 5 లో 17 మరియు 5 operands); value ఇచ్చే code ని Expression (2 + 3 * 4) అంటాం.",
            "మన మూడు operator families: Arithmetic (+ - * / // % **), Comparison (== != > < >= <=), మరియు Logical (and, or, not) — వీటన్నింటినీ ఇప్పుడు live గా టెస్ట్ చేద్దాం!"
        ]
    },
    {
        "id": "k03",
        "no": 3,
        "title": "The Memory Picture: Name Tags in Action (a = 5; b = a; b = 6)",
        "te": "మెమరీ చిత్రం: ఒకే వాల్యూకి రెండు ట్యాగ్స్ & ట్యాగ్ మూవ్ అవ్వడం",
        "accent": "#2563EB",
        "estSec": 150,
        "lines": [
            "కోర్సు మొత్తం Video 45 దాకా మనం వాడబోయే అతి ముఖ్యమైన Memory Diagram ఇప్పుడు చూద్దాం — screen మీద కేవలం మూడు lines code ఉంది: Line 1: a = 5 · Line 2: b = a · Line 3: b = 6.",
            "Step 1: a = 5 run అవ్వగానే, memory లో ఉన్న 5 అనే value కి 'a' అనే name tag అంటుకుంటుంది.",
            "Step 2: b = a అంటే 'a ఏ value ని point చేస్తోందో అదే value కి b అనే tag ని కూడా అంటించు' అని అర్థం! ఇప్పుడు 'a' మరియు 'b' రెండూ ఒకే 5 ని point చేస్తున్నాయి — values ని copy చేసి కొత్త box లు చెయ్యదు.",
            "Step 3: ఆ తర్వాత b = 6 రాస్తే, కేవలం 'b' tag మాత్రమే ఆ పాత 5 నుంచి ఊడిపోయి కొత్తగా 6 మీద అంటుకుంటుంది! 'a' tag అస్సలు కదలదు, అది 5 మీదే ఉంటుంది.",
            "ఇప్పుడు 10 seconds video pause చేసి predict చేయండి! ఈ మూడు lines తర్వాత a value ఏమవుతుంది — 5 ఆ లేక 6 ఆ?",
            "ఇదే diagram table format లో Table A లో చూడండి: Line 1 తర్వాత a -> 5, Line 2 తర్వాత a -> 5 & b -> 5, Line 3 తర్వాత a -> 5 & b -> 6!",
            "దీని exact live proof ను ఇప్పుడు మనం Lab 1 లో run చేసి చూద్దాం — తర్వాత Video 7 లో Lists నేర్చుకునేటప్పుడు ఇదే picture మిమ్మల్ని ఒక పెద్ద confusion నుంచి కాపాడుతుంది!"
        ]
    },
    {
        "id": "k04",
        "no": 4,
        "title": "Live Lab 1: Variables, Types, Reassignment & Name Errors",
        "te": "లైవ్ ల్యాబ్ 1: వేరియబుల్స్, డైనమిక్ టైపింగ్ & 6 రియల్ నేమ్ ఎర్రర్స్",
        "accent": "#1D4ED8",
        "estSec": 390,
        "lines": [
            "ఇప్పుడు Lab 1 కి సిద్ధమవుదాం: terminal లో 'mkdir video-03-variables' చేసి 'cd video-03-variables' లోకి వెళ్లి, Video 2 లో లాగే Python 3.14 తో .venv క్రియేట్ చేసి VS Code లో Open Folder + Select Interpreter చేయండి.",
            "మొదటి file 'variables_basics.py' తయారు చేద్దాం — ఎప్పుడూ code ని paste చేయకుండా చిన్న blocks గా టైప్ చేయాలి (స్పీడ్ గా చూపించినా 2x badge కనిపిస్తుంది, ప్రతి character నిజంగా టైప్ అవుతుంది).",
            "Block 1 (Lines 1-3): price = 250, print(price), print(type(price)). ఇప్పుడు 8 seconds pause చేసి predict చేయండి — type(price) output ఎలా కనిపిస్తుంది?",
            "ఇప్పుడు మిగిలిన 3 blocks కూడా type చేద్దాం: price = 249.5 (print price and type), name = 'Asha' (print name and type), మరియు is_student = True (print is_student and type).",
            "Run (.venv python variables_basics.py) నొక్కగానే real output వచ్చింది: 250, <class 'int'>, 249.5, <class 'float'>, Asha, <class 'str'>, True, <class 'bool'>!",
            "గమనించండి: angle brackets లో <class 'int'> అని Python data type ని రాస్తుంది. మొదట price tag 250 (int) మీద ఉండేది, తర్వాత అదే price ని 249.5 కి మార్చగానే దాని type కూడా float గా మారింది!",
            "దీన్నే Dynamic Typing అంటారు — Python లో ఒకే name తర్వాత వేరే type value కి అంటుకోగలదు, కాబట్టి ప్రస్తుతానికి ఆ name దేన్ని point చేస్తోందో మీరు ఎప్పుడూ గుర్తుంచుకోవాలి.",
            "9-Step Trace Table చూడండి: Steps 1-3 లో price -> 250 (int) · Steps 4-6 లో tag price 249.5 కి కదిలింది (<class 'float'>) · Step 7-8 లో name -> 'Asha' (<class 'str'>) · Step 9 లో is_student -> True (<class 'bool'>).",
            "ఇప్పుడు earlier prediction answer కోసం 'variables_reassign.py' టైప్ చేసి run చేద్దాం: a = 5, b = a, b = 6, print('a is', a), print('b is', b).",
            "Real output: 'a is 5' మరియు 'b is 6'! అంటే b ని 6 కి మార్చడం వల్ల కేవలం b tag మాత్రమే కదిలింది, a ఇంకా 5 నే point చేస్తోంది (Video 7 lists కి ఇది critical foundation).",
            "ఇప్పుడు Planned Mistake 1 (Break It): 'err_name_typo.py' లో Line 1 price = 250, Line 2 లో typo తో print(pirce) రాసి run చేద్దాం.",
            "Traceback చివరి line చదవండి: NameError: name 'pirce' is not defined. Did you mean: 'price'? NameError అంటే దాదాపు ఎప్పుడూ spelling mistake లేదా create చేయకముందే name ని వాడటం! [Fix]: spelling సరిచేసి మళ్ళీ run చేస్తే clean output వస్తుంది.",
            "ఇప్పుడు Naming Rules లో వచ్చే 5 real errors ఒక్కొక్కటి live గా run చేసి last line చదువుదాం — err_invalid_1.py: '2fast = 1' -> SyntaxError: invalid decimal literal (digit తో start చేశాం!).",
            "err_invalid_2.py: 'my-score = 5' -> SyntaxError: cannot assign to expression here. Maybe you meant '==' instead of '='? ఎందుకంటే Python దీన్ని 'my minus score' లా చదివింది!",
            "err_invalid_3.py: 'class = 3' (reserved keyword) మరియు err_invalid_4.py: 'my score = 5' (space వాడాం) — రెండింటికీ 'SyntaxError: invalid syntax' వచ్చింది!",
            "err_case.py: Line 1 'Score = 90', Line 2 'print(score)' -> NameError: name 'score' is not defined. Did you mean: 'Score'? ఎందుకంటే Capital S మరియు small s వేర్వేరు! (గమనిక: older/newer Python versions లో syntax messages wording కొద్దిగా మారినా అవి exact line ని చూపిస్తాయి.)"
        ]
    },
    {
        "id": "k05",
        "no": 5,
        "title": "Live Lab 2A: All 7 Arithmetic Operators (/ vs // & %)",
        "te": "లైవ్ ల్యాబ్ 2A: 7 అరిథ్‌మెటిక్ ఆపరేటర్స్, ఫ్లోర్ డివిజన్ & రిమైండర్",
        "accent": "#0284C7",
        "estSec": 210,
        "lines": [
            "ఇప్పుడు Lab 2 కోసం 'arithmetic.py' తయారు చేద్దాం: a = 17, b = 5 తీసుకుని మొత్తం 7 arithmetic operators (+, -, *, /, //, %, **) మరియు చివరలో 10 / 2 అలాగే 10 // 2 types ని print చేద్దాం.",
            "Run చేయకముందే 10 seconds pause చేసి predict చేయండి! 17 / 5 ఎంత వస్తుంది (3 ఆ లేక 3.4 ఆ?), మరియు 17 // 5 ఎంత వస్తుంది?",
            "Real output చూడండి: a + b = 22, a - b = 12, a * b = 85, a / b = 3.4, a // b = 3, a % b = 2, మరియు a ** b (17 power 5) = 1419857!",
            "చివరి 2 lines super interesting: type(10 / 2) = <class 'float'> 5.0 వచ్చింది, కానీ type(10 // 2) = <class 'int'> 5 వచ్చింది!",
            "గుర్తుంచుకోండి: Single slash '/' division ఎప్పుడూ float ఇస్తుంది — 10 divided by 2 exact గా cancel అయినా సరే 5.0 గానే వస్తుంది! Double slash '//' (Floor Division) మాత్రం answer ని కిందికి round చేసి whole boxes లా int ఇస్తుంది.",
            "ఇక '%' (Modulo) అంటే division తర్వాత మిగిలిన remainder (స్వీట్లు పంచాక మిగిలినవి): ఇక్కడ 17 // 5 = 3 మరియు 17 % 5 = 2.",
            "ఈ రెండింటినీ చెక్ చేయడానికి ఒక సూపర్ ఫార్ములా: 5 * 3 + 2 = 17! (divisor * quotient + remainder = original number).",
            "Trace Table లో మొత్తం 7 rows చూసుకోండి — '+', '-', '*', '/', '//', '%', మరియు power '**' అన్నీ clear గా ఉన్నాయి; ఇప్పుడు operator precedence లోకి వెళ్దాం."
        ]
    },
    {
        "id": "k06",
        "no": 6,
        "title": "Live Lab 2B: Precedence, Negative // & %, 0.1+0.2 Trap & Division by Zero",
        "te": "లైవ్ ల్యాబ్ 2B: ఆర్డర్ రూల్స్, -7//2, 0.1+0.2 రహస్యం & ZeroDivisionError",
        "accent": "#B45309",
        "estSec": 290,
        "lines": [
            "కొత్త file 'precedence.py' లో 9 expressions రాద్దాం: 2 + 3 * 4, (2 + 3) * 4, 10 - 4 - 3, 2 ** 3 ** 2, -2 ** 2, (-2) ** 2, -7 // 2, -7 % 3, మరియు 2 ** 100!",
            "20 seconds pause చేసి మొదటి 5 expressions ని hand తో work out చేయండి — ముఖ్యంగా line 4 (2 ** 3 ** 2) మరియు line 5 (-2 ** 2) చాలా జాగ్రత్త!",
            "Real outputs ఇవే: 14, 20, 3, 512, -4, 4, -4, 2, మరియు 2 ** 100 కి 31-digit exact answer వచ్చింది (Python integers ఎప్పుడూ digits అయిపోయి overflow అవ్వవు!).",
            "Order of work (Precedence) పై నుంచి కిందికి: (1) Brackets, (2) Power (**), (3) Number ముందు ఉండే Minus sign (unary), (4) * / // % left-to-right, (5) + - left-to-right!",
            "ఇక్కడి 2 పెద్ద surprises చూద్దాం: Surprise 1 — Power '**' right-to-left గ్రూప్ అవుతుంది! కాబట్టి 2 ** 3 ** 2 లో ముందు 3 ** 2 = 9 అయ్యి, తర్వాత 2 ** 9 = 512 అవుతుంది (64 కాదు!).",
            "Surprise 2 — -2 ** 2 value 4 కాదు, -4! ఎందుకంటే left లో ఉండే minus కంటే power '**' కి tightness ఎక్కువ కాబట్టి Python ముందు 2 ** 2 = 4 చేసి తర్వాత minus పెడుతుంది (మీకు +4 కావాలంటే (-2) ** 2 అని brackets పెట్టాలి).",
            "ఇంకో trap: Floor division ఎప్పుడూ DOWN (చిన్న నంబర్ వైపు) round అవుతుంది! కాబట్టి -7 / 2 = -3.5 ని కిందికి round చేస్తే -3 కాదు, -4 వస్తుంది! అలాగే -7 = 3 * (-3) + 2 కాబట్టి -7 % 3 = 2 అవుతుంది. Real coding advice: doubt వస్తే వెంటనే brackets వాడండి!",
            "ఇప్పుడు 'float_trap.py' టైప్ చేసి 10 seconds pause చేయండి: 0.1 + 0.2 == 0.3 answer True ఆ లేక False ఆ?",
            "Real output చూడగానే shock అవ్వకండి: 0.1 + 0.2 = 0.30000000000000004, కాబట్టి 0.1 + 0.2 == 0.3 False వచ్చింది! అలాగే 1 / 3 = 0.3333333333333333, మరియు Celsius 36.6 * 9 / 5 + 32 = 97.88000000000001!",
            "docs.python.org tutorial (27 Nov 2026) ప్రకారం ఇది Python bug కాదు! పేపర్ మీద 1/3 ని 0.333 లా exact గా రాయలేనట్లే, hardware binary fractions లో 0.1, 0.2 సరిగ్గా పట్టవు — hardware floats వాడే అన్ని languages లోనూ ఇలాగే ఉంటుంది.",
            "Fix ఏంటి? (1) చూపించడానికి round(x, 2) వాడండి (97.88 లాగా), (2) రెండు floats ని compare చేయడానికి ఎప్పుడూ '==' వాడకండి — math.isclose(0.1 + 0.2, 0.3) వాడండి (True ఇస్తుంది!), (3) భవిష్యత్తులో exact money math కోసం Python లో decimal module వస్తుంది!",
            "Planned Mistake 2 (Break It): 'err_divzero.py' లో print(5 / 0) run చేయండి — Last line: ZeroDivisionError: division by zero! [Fix]: zero రాగల value తో ఎప్పుడూ divide చేయకండి (Video 5 లో if తో ముందు check చేయడం నేర్చుకుంటాం)."
        ]
    },
    {
        "id": "k07",
        "no": 7,
        "title": "Live Lab 3: Comparisons, Chaining, Logic & Swapped '=' Trap",
        "te": "లైవ్ ల్యాబ్ 3: కంపారిజన్స్, ట్రూత్ టేబుల్ & '=' vs '==' ట్రాప్",
        "accent": "#15803D",
        "estSec": 240,
        "lines": [
            "ఇప్పుడు Lab 3 — 'comparisons_logic.py' క్రియేట్ చేసి age = 20, marks = 82 పెట్టుకుని 10 True/False lines రాద్దాం.",
            "20 seconds pause చేసి ఆ 10 lines outputs ని paper మీద predict చేయండి — ఏవి True అవుతాయో గెస్ చేయండి!",
            "Real outputs చూడండి: age >= 18 (True), marks > 90 (False), marks == 82 (True), marks != 82 (False).",
            "ఇక logic combinations: age >= 18 and marks >= 75 -> True and True = True · age < 18 or marks >= 75 -> False or True = True · not (marks >= 75) -> not True = False!",
            "Python లో ఒక సూపర్ shortcut ఉంది (Line 11): 18 <= age < 25! Python comparisons ని left-to-right chain చేస్తుంది (18 <= 20 and 20 < 25) కాబట్టి True ఇచ్చింది · మరియు type(age >= 18) = <class 'bool'>!",
            "ఆఖరి line 13 ఒక వింత surprise: True + True = 2! ఎందుకంటే Python లో bool inside లో numbers 1 మరియు 0 లా బిహేవ్ చేస్తుంది (తర్వాత counting చేసేటప్పుడు చాలా ఉపయోగపడుతుంది!).",
            "Truth Table rule గుర్తుంచుకోండి: 'and' లో రెండూ True అయితేనే True · 'or' లో ఏ ఒక్కటి True అయినా True · 'not' flip చేస్తుంది. మూడూ కలిస్తే order: ముందు not, ఆపై and, ఆపై or!",
            "రెండు symbols difference మళ్ళీ గుర్తుచేసుకోండి: single '=' tag అంటిస్తుంది, double '==' సమానమా అని అడుగుతుంది!",
            "Planned Mistake 3 (Break It): 'err_assign_literal.py' లో Line 1 age = 20, Line 2 లో తప్పుగా తిరగేసి '18 = age' అని రాసి run చేద్దాం.",
            "Last line: SyntaxError: cannot assign to literal here. Maybe you meant '==' instead of '='? మనం 18 అనే number కి tag అంటించలేం! Name ఎప్పుడూ left side, value right side ఉండాలి (లేదా compare చేయాలంటే 18 == age వాడాలి) — [Fix]!"
        ]
    },
    {
        "id": "k08",
        "no": 8,
        "title": "Live Lab 4: Two Mini Calculators (Shop Bill & Report Card)",
        "te": "లైవ్ ల్యాబ్ 4: షాప్ బిల్ & రిపోర్ట్ కార్డ్ కాలిక్యులేటర్స్",
        "accent": "#1D4ED8",
        "estSec": 180,
        "lines": [
            "ఇప్పుడు మనం నేర్చుకున్న variables, arithmetic, మరియు comparisons మూడింటినీ కలిపి రెండు real programs తయారు చేద్దాం — ప్రస్తుతానికి numbers code లోనే రాస్తాం, Video 4 లో user స్వయంగా type చేస్తారు!",
            "Program 1 — 'bill_calculator.py': price = 250.0, quantity = 3, gst_percent = 18. ఆపై subtotal = price * quantity, gst_amount = subtotal * gst_percent / 100, total = subtotal + gst_amount.",
            "10 seconds pause చేసి total ఎంత వస్తుందో paper మీద calculate చేయండి!",
            "Run చేయగానే real output: Subtotal 750.0, GST 135.0, Total 885.0, మరియు 'Total above 1000?' False!",
            "Trace చూడండి: Line 6 లో 750.0 * 18 / 100 left-to-right నడుస్తుంది — ముందు 13500.0 అయ్యి తర్వాత / 100 తో 135.0 వచ్చింది, Line 7 లో total 885.0, Line 12 లో 885.0 > 1000 False ఇచ్చింది.",
            "Program 2 — 'report_card.py': obtained = 450, total_marks = 500. percent = obtained / total_marks * 100, passed = percent >= 35, distinction = percent >= 75.",
            "Run చేయగానే output: Percent 90.0 (float ఎందుకంటే '/' వాడాం!), Passed True, Distinction True! Notice our variable names read like clear English (cheap way to make code clean). Next Video 4 లో వీటికే user input ఇస్తాం!"
        ]
    },
    {
        "id": "k09",
        "no": 9,
        "title": "3 Advanced Insights, 9 Traps & Tier 2 Guided Trace",
        "te": "3 అడ్వాన్స్‌డ్ ఐడియాస్, 9 కామన్ ట్రాప్స్ & టైర్ 2 హ్యాండ్-ట్రేస్",
        "accent": "#6D28D9",
        "estSec": 180,
        "lines": [
            "ఇప్పుడు senior engineers పాటించే 3 Advanced Ideas చూడండి: మొదటిది — Names are tags, NOT boxes! Video 7 లో Lists వచ్చినప్పుడు రెండు tags ఒకే list ని point చేస్తే unexpected changes రాకుండా ఈ picture కాపాడుతుంది.",
            "రెండోది — Hardware decimals కేవలం approximations మాత్రమే: floats ని ఎప్పుడూ '==' తో compare చేయకండి — చూపించడానికి round() మరియు compare చేయడానికి math.isclose() వాడండి.",
            "మూడోది — Cleverness కంటే Readability గొప్పది! స్పష్టమైన variable names వాడండి మరియు operator order లో ఏ మాత్రం doubt ఉన్నా brackets పెట్టండి.",
            "ఇవే మీ 9 Video 3 Traps (ఒక screenshot లేదా note లో రాసుకోండి): (1) Single '=' attach చేస్తుంది, '==' compare చేస్తుంది · (2) '/' ఎప్పుడూ float ఇస్తుంది (10 / 2 -> 5.0).",
            "(3) Negative '//' కిందికి round అవుతుంది (-7 // 2 = -4) మరియు -7 % 3 = 2 · (4) -2 ** 2 = -4 (power first!) · (5) 2 ** 3 ** 2 = 512 (right-to-left!).",
            "(6) 0.1 + 0.2 సరిగ్గా 0.3 కాదు · (7) True + True = 2 · (8) Score vs score వేర్వేరు, class keyword, my-score subtraction · (9) Text '42' (str) వేరు, number 42 (int) వేరు!",
            "ఇప్పుడు Tier 1 & Tier 2 Practice walkthrough చేద్దాం: ముందు Tier 1 — 42 (int), 3.14 (float), '42' (str), True (bool), 4.0 (float), 'True' (str), 7 // 2 (int 3), 7 / 2 (float 3.5); valid names: total_marks, Score, _temp (price$ లో '$' వాడకూడదు).",
            "Tier 2 Guided Example: 2 + 3 ** 2 * 2 - 10 // 3. ముందు power: 3 ** 2 = 9 · ఆపై * మరియు // left-to-right: 9 * 2 = 18 మరియు 10 // 3 = 3 · చివర + మరియు -: 2 + 18 = 20, 20 - 3 = 17!",
            "మిగిలిన 8 Tier 2 problems మీరు ముందు hand తో చేసి code లో check చేయండి: (1) 17 % 5 + 17 // 5 -> 5, (2) -9 // 4 -> -3, (3) -9 % 4 -> 3, (4) 0.1 + 0.2 == 0.3 -> False, (5) not True or True -> True, (6) 10 > 5 and 3 > 8 or 2 == 2 -> True, (7) 5 > 3 > 1 -> True, (8) 7 // 2 * 2 + 7 % 2 -> 7!"
        ]
    },
    {
        "id": "k10",
        "no": 10,
        "title": "Tier 3 Challenge, Exam Timing Tips, Interview Q&A & 8-Q Quiz",
        "te": "టైర్ 3 ప్రాక్టీస్, ఎగ్జామ్ ట్రిక్స్, 8 ఇంటర్వ్యూ ప్రశ్నలు & 8-క్విజ్",
        "accent": "#6D28D9",
        "estSec": 190,
        "lines": [
            "ఇప్పుడు Video 2 (.venv + sys.executable) మరియు Video 3 ని కలిపే Tier 3 Interleaving Challenge: కొత్త folder 'video-03-practice' లో Python 3.14 .venv క్రియేట్ చేసి 'trip_cost.py' రాయండి.",
            "Inputs: distance_km = 120, fuel_price = 105.5, mileage_km_per_litre = 16, toll = 150. Run చేసి verify చేసిన output: Fuel needed = 7.5 litres, Fuel cost = Rs 791.25, Total = Rs 941.25, Total above 1500? = False — మరియు చివరలో print(sys.executable) ద్వారా exact .venv Python proof చూపించాం!",
            "Exam & Interview Timing Tips (నా coaching suggestion): 'Predict the output' questions దగ్గర 60 నుంచి 90 seconds తీసుకోండి — పక్కనే evaluation order రాసి, high precedence operators ని underline చేసి, answer int 5 ఆ లేక float 5.0 ఆ అని type తప్పకుండా check చేయండి!",
            "ఇవే 8 Model Interview Q&As (30-second format): (1) Variable = value కి అంటించిన name tag (వేరే type కి move అవ్వగలదు) · (2) '=' attach, '==' compare -> bool.",
            "(3) 17 // 5 = 3, 17 % 5 = 2 (5 * 3 + 2 = 17) · (4) -7 // 2 = -4 (rounds down toward negative infinity) · (5) 0.1 + 0.2 కాదు ఎందుకంటే binary fractions లో approx store అవుతాయి — display కి round(), compare కి math.isclose().",
            "(6) 2 ** 3 ** 2 = 512 (right-to-left) · (7) 4 basic types: int, float, str, bool · (8) True + True = 2 (bool acts as 1 and 0).",
            "ఇక 8-Question Quiz చెక్ చేసుకోండి: Q1 (a=5, b=a, b=6 తర్వాత a?) -> Option A: 5 · Q2 (type of 10 / 2?) -> Option B: float (5.0) · Q3 (-7 // 2?) -> Option B: -4 · Q4 (Invalid name?) -> Option C: 2nd_place.",
            "Q5 (-2 ** 2?) -> -4 (power before minus) · Q6 (0.1 + 0.2 == 0.3 False ఎందుకు?) -> binary approx sum 0.30000000000000004 కాబట్టి · Q7 ('=' vs '=='?) -> '=' attaches, '==' compares · Q8 (True + True?) -> 2!"
        ]
    },
    {
        "id": "k11",
        "no": 11,
        "title": "One-Page Cheat Sheet, Self-Audit, Spaced Review & Video 4 Teaser",
        "te": "వన్-పేజ్ చీట్ షీట్, హోంవర్క్, స్పేస్డ్ రివ్యూ & వీడియో 4 టీజర్",
        "accent": "#15803D",
        "estSec": 150,
        "lines": [
            "సరే, Video 3 లో నేర్చుకున్నదంతా ఒక One-Page Cheat Sheet లో final గా చూసుకుందాం!",
            "Variable = value కి అంటించిన name tag (price = 250) · 4 Types: int, float, str, bool · check చేయడానికి type(x).",
            "Names: letters, digits, underscore; digit తో start చేయొద్దు, spaces/hyphens వద్దు, case-sensitive, no keywords (35 + 4 soft), snake_case style.",
            "Arithmetic order: Brackets → ** (Right-to-Left!) → Minus sign → * / // % → + - → Comparisons (== != > < >= <=, chained 18 <= age < 25) → not → and → or.",
            "గుర్తుంచుకోండి: '/' ఎప్పుడూ float ఇస్తుంది; '//' కిందికి round చేస్తుంది; decimals approx కాబట్టి round() / math.isclose() వాడండి; NameError, SyntaxError, ZeroDivisionError వస్తే last line ముందు చదవండి.",
            "ఈ రోజు మీ Homework: Tier 1, Tier 2, Tier 3 పూర్తి చేసి, మీరే ఒక కొత్త mini-calculator file చేయండి (Light Modern theme లో 24 px editor / 22 px terminal తో స్వయంగా type చేయండి).",
            "Self-Audit Note: Video 3 లోని మొత్తం 16 lab & error files ని Linux Python 3.14.6, 3.13.14, 3.12.3 మీద (trip_cost.py ని 3.14.6 మీద), అలాగే local Windows Python 3.13.7 మీద live గా execute చేసి verify చేశాం; float & precedence docs 27 Nov 2026 న docs.python.org లో check చేశాం.",
            "Day 1, Day 7, మరియు Day 30 న నోట్స్ చూడకుండా ఈ 5 questions review చేయండి: (1) a=5, b=a, b=6 name-tag diagram గీయండి, (2) 4 basic types examples తో చెప్పండి.",
            "(3) Operators order పై నుంచి కిందికి రాయండి, (4) 0.1 + 0.2 ఎందుకు 0.3 కాదో మరియు solution చెప్పండి, (5) '=' మరియు '==' difference చెప్పండి.",
            "Next — Video 4 లో user స్వయంగా keyboard తో values type చేస్తారు, అలాగే text type అయిన Strings గురించి పూర్తిగా నేర్చుకుంటాం: 'Input, type conversion and strings' — అక్కడ కలుద్దాం, ధన్యవాదాలు!"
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
            assert cp < 128 or (0x0C00 <= cp <= 0x0C7F) or ch in "—–’‘“”₹λ·→×÷|▶≠", f"Unexpected char {ch} in {s['id']}[{i}]: {ln}"

with open("src/AICourseV3/script.te.json", "w", encoding="utf-8") as f:
    json.dump(SCENES, f, ensure_ascii=False, indent=2)

ts_lines = [
    "// Natural spoken Telugu + English (Tenglish) script for Video 3 (Video Pack v1.0).",
    "export type SceneMeta = { id: string; no: number; title: string; te: string; accent: string; estSec: number; lines: string[] };",
    "export const SCENES: SceneMeta[] = " + json.dumps(SCENES, ensure_ascii=False, indent=2) + ";"
]
with open("src/AICourseV3/script.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

total_lines = sum(len(s["lines"]) for s in SCENES)
total_words = sum(len(ln.split()) for s in SCENES for ln in s["lines"])
print(f"Generated V3: {len(SCENES)} scenes, {total_lines} lines, {total_words} words!")
for i, s in enumerate(SCENES):
    print(f"  idx={i} id={s['id']} ({len(s['lines'])} lines): {s['title']}")
