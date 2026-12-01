# -*- coding: utf-8 -*-
"""
Perfect Telugu Subtitles & English Numericals for Video 3:
1. Subtitles: Display numericals (digits) only (e.g. 'Line 1:', 'Line 2:', 'age = 25', '25', '100').
   No whole number spelled out text.
2. Remove complex Telugu words:
   - 'పూర్ణాంకం' -> 'integer' / 'whole number'
   - 'శేషం' -> 'remainder'
   - 'దశాంశ' -> 'decimal' / 'float'
3. Voiceover pronunciation helper:
   Converts numbers to English words ('Line one', 'Line two', 'twenty five ni') for Edge-TTS synthesis
   so that Edge-TTS speaks numericals in English and never says 'nimisham'.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

with open("src/AICourseV3/script.te.json", "r", encoding="utf-8") as f:
    v3_scenes = json.load(f)

# Scene 1: Course Intro & Overview (c01)
v3_scenes[0]["lines"] = [
    "Hello everyone! Welcome back to our AI Engineer course.",
    "Previous video లో మనం Python 3.13, Visual Studio Code, మరియు Git ని successfully install చేసి setup చేసుకున్నాం.",
    "మనం ఒక project folder create చేసి, hello.py file run చేసి మన programming journey ని start చేశాం.",
    "Today, we are entering the real foundation of programming: Python Variables, Data Types, Memory Internals, and Operators.",
    "చాలామంది variables అంటే కేవలం ఒక value store చేసే box అని అనుకుంటారు.",
    "కానీ ఒక professional AI Engineer కి Python memory లో variables ఎలా behave చేస్తాయో తెలియాలి.",
    "ఈ video లో మనం variables మరియు memory concept ని step-by-step practical గా నేర్చుకోబోతున్నాం.",
    "Python లో dynamic typing ఎలా పనిచేస్తుంది, RAM memory లో data values ఎలా store అవుతాయి?",
    "id function మరియు Small Integer Caching అంటే ఏమిటి?",
    "Mutable మరియు Immutable data types మధ్య ఉన్న core difference ఏంటి?",
    "అలాగే double equals మరియు is operator మధ్య ఉన్న అసలైన తేడా ఏంటి?",
    "చివర్లో, మనం నేర్చుకున్న concepts తో ఒక real-world AI Prompt Token & Cost Calculator ని live గా build చేయబోతున్నాం.",
    "Video ని ఎక్కడా skip చేయకుండా complete గా చూడండి, laptop open చేసి నాతో పాటు code practice చేయండి.",
    "Let's dive into the core concepts!"
]

# Scene 2: What is a Variable? (Memory Model & Rules) (c02)
v3_scenes[1]["lines"] = [
    "మొదటగా, Variable అంటే ఏమిటో చాలా సులభంగా అర్థం చేసుకుందాం.",
    "ఇతర languages లో int age = 25 అని రాయాలి, కానీ Python లో నేరుగా age = 25 అని రాస్తే చాలు.",
    "దీన్ని dynamic typing అంటారు. అంటే మనం ఇచ్చిన value ని బట్టి Python automatically type ని గుర్తిస్తుంది.",
    "ఇక్కడ ఒక ముఖ్యమైన పదం అర్థం చేసుకోవాలి: Object. కంప్యూటర్ memory లో store అయ్యే ఏదైనా ఒక value లేదా data ముక్క - అది number అయినా, text అయినా - దాన్నే object అంటారు.",
    "Python లో variable అనేది ఒక box కాదు. Memory లో ఉన్న object కి తగిలించే ఒక పేరు లేదా label మాత్రమే.",
    "ఇప్పుడు VS Code లో variables.py file లో code ని line by line గమనించండి.",
    "Line 1 లో చూడండి: # తో మొదలయ్యే lines ని comments అంటారు. ఇవి మన వివరణ కోసం రాసేవి, Python వీటిని run చేయదు.",
    "ఇప్పుడు Line 2 చూడండి: age = 25 అని రాశాం. Python memory లో 25 ని ఉంచి, age అనే పేరును దానికి link చేస్తుంది.",
    "Line 3 లో: user_age = age. ఇక్కడ కొత్త number రాదు, user_age కూడా అదే 25 కి point చేస్తుంది.",
    "Line 5 లో మరొక comment రాశాం: Variable Naming Rules. ఇక్కడ PEP 8 అంటే Python official style guide.",
    "Line 6 చూడండి: model_name = 'GPT-4o'. ఇక్కడ మనం ఒక text లేదా string ని assign చేశాం.",
    "Line 7 లో: learning_rate = 0.001. PEP 8 ప్రకారం variable పేరు లో పదాల మధ్య underscore వాడే పద్ధతిని snake_case అంటారు.",
    "Line 8: _hidden_state = 128. Variable పేరుని underscore తో మొదలుపెట్టవచ్చు. కానీ number తో ఎప్పుడూ మొదలుపెట్టకూడదు.",
    "Line 10 నుండి print statements చూడండి: print of age, print of user_age, మరియు print of model_name.",
    "Terminal లో python variables.py run చేయగానే, age: 25, user_age: 25, model: GPT-4o అని output ఎంత clean గా వచ్చిందో చూడండి!",
    "ఇప్పుడు Python లో ఉన్న core data types గురించి తెలుసుకుందాం."
]

# Scene 3: Fundamental Primitive Data Types (c03)
v3_scenes[2]["lines"] = [
    "Python లో data ని store చేయడానికి 5 fundamental primitive data types ఉన్నాయి.",
    "మొదటిది int, అంటే Integer. ఇది positive లేదా negative whole numbers ని store చేస్తుంది, like 10, -50, 1000.",
    "Python 3 లో integer కి fixed memory limit ఉండదు, మీ system RAM ఉన్నంత వరకు ఎంత పెద్ద number అయినా store చేయవచ్చు.",
    "రెండవది float, అంటే Floating-point numbers. Decimal points ఉన్న numbers ని float అంటాం, like 3.14, 0.001, లేదా -99.85.",
    "ఇక్కడ Machine Learning అంటే ఏమిటి? కంప్యూటర్ కి మనం ప్రతి rule స్వయంగా రాయకుండా, data మరియు examples చూపించి దాని అంతట అదే నేర్చుకునేలా చేసే technology.",
    "ఈ AI calculations లో వచ్చే ఖచ్చితమైన float values అన్నీ float రూపంలోనే ఉంటాయి.",
    "మూడవది str, అంటే String. Single quotes లేదా double quotes లో రాసే text ని string అంటాం, like 'Explain AI' లేదా 'Python'.",
    "నాలుగవది bool, అంటే Boolean. ఇందులో కేవలం 2 values ఉంటాయి: True మరియు False. ఇక్కడ Capital T మరియు Capital F వాడాలి.",
    "ఐదవది NoneType, దీని value None. ఒక variable లో ప్రస్తుతం ఏ value లేదు లేదా empty గా ఉంది అని చెప్పడానికి None వాడతాం.",
    "ఇప్పుడు VS Code లో data_types.py file ని గమనించండి. Line 1 లో # తో comment రాశాం.",
    "Line 2 చూడండి: batch_size = 32. ఇది integer whole number.",
    "Line 3: loss_value = 0.0428. ఇది float decimal number.",
    "Line 4: prompt_text = 'Explain AI'. Line 5: is_training = True. Line 6: checkpoint = None.",
    "Line 8 నుండి Line 12 వరకు type function తో data types ని print చేశాం.",
    "Terminal లో run చేయగానే: int, float, str, bool, మరియు NoneType అని outputs clear గా వచ్చాయి!"
]

# Scene 4: Deep Dive: Memory Internals & id() (c04)
v3_scenes[3]["lines"] = [
    "ఇప్పుడు Python memory లో variables ఎలా behave చేస్తాయో లోతుగా చూద్దాం.",
    "Python లో మనం create చేసే numbers, strings అన్నీ RAM memory లో objects గానే store ఉంటాయి.",
    "ఒక object memory లో ఎక్కడ store అయిందో తెలుసుకోవడానికి id function ని ఉపయోగిస్తాం.",
    "ఇది RAM లోని memory address ని ఒక unique integer number రూపంలో return చేస్తుంది.",
    "ఇప్పుడు VS Code లో memory_internals.py file ని గమనించండి. Line 1 లో # తో comment రాశాం.",
    "Line 2 మరియు Line 3 లో: a = 100, b = 100 అని రాశాం.",
    "Line 4 మరియు Line 5 లో id of a మరియు id of b print చేశాం.",
    "Line 6: print('Same memory slot?', a is b) అని రాశాం.",
    "Terminal లో run చేస్తే: id of a మరియు id of b రెండూ same number వచ్చి, a is b కి True వచ్చింది!",
    "రెండు వేర్వేరు variables కి same memory address ఎలా వచ్చింది? దీన్నే Small Integer Caching లేదా Integer Interning అంటారు.",
    "Python memory ని save చేయడానికి -5 నుండి 256 వరకు ఉండే numbers ని ముందుగానే memory లో ఒకే చోట ready గా ఉంచుతుంది.",
    "కానీ Line 9 మరియు Line 10 చూడండి: x = 10000, y = 10000 అని పెద్ద numbers తీసుకుంటే అవి cache range కంటే బయట ఉంటాయి.",
    "కాబట్టి Line 11 లో x is y కి False వచ్చింది, అంటే వేర్వేరు memory slots కేటాయించబడ్డాయి.",
    "Python background లో unneeded objects ని garbage collection ద్వారా automatically clean చేస్తుంది.",
    "ఈ memory behavior professional coding కి ఎంతో ముఖ్యం!"
]

# Scene 5: Mutability vs Immutability (c05)
v3_scenes[4]["lines"] = [
    "ఇప్పుడు మరొక అత్యంత కీలకమైన concept నేర్చుకుందాం: Mutability vs Immutability.",
    "Mutable అంటే change చేయగలిగేది. Immutable అంటే ఒకసారి create చేసిన తర్వాత change చేయలేనిది.",
    "Python లో int, float, str, tuple, మరియు bool అన్నీ Immutable objects.",
    "అంటే మీరు ఒక number ని change చేయడానికి try చేస్తే, పాత number మారదు, కొత్త number create అవుతుంది.",
    "దీన్ని VS Code లో immutability.py file లో live గా చూద్దాం. Line 1 లో # తో comment రాశాం.",
    "Line 2 లో: x = 10 అని రాశాం. Line 3 లో దాని original memory id ని print చేశాం.",
    "Line 5 చూడండి: x = x + 1 అని రాశాం. ఇప్పుడు x value 11 అయింది.",
    "Line 6 లో id of x print చేస్తే, memory address పూర్తిగా మారిపోయింది!",
    "అంటే పాత 10 అలాగే ఉంది, 11 కోసం కొత్త memory slot create అయింది. This is Immutability.",
    "Line 8 comment: Strings కూడా immutable objects.",
    "Line 9 లో name = 'Python' అని తీసుకుని, Line 10 లో name of 0 = 'J' అని change చేయడానికి try చేస్తే Python TypeError ఇస్తుంది.",
    "Line 12 comment గమనించండి: AI models training లో hyperparameters మారకుండా safe గా ఉండటానికి immutable data types ఎంతో ముఖ్యం.",
    "ఈ concept clear అయితే, ఇప్పుడు Data Type Casting ఎలా చేయాలో చూద్దాం."
]

# Scene 6: Type Casting (c06)
v3_scenes[5]["lines"] = [
    "Type Casting అంటే ఒక data type లో ఉన్న value ని మరొక data type లోకి మార్చడం.",
    "Python లో 2 రకాల casting ఉన్నాయి: Implicit Type Casting మరియు Explicit Type Casting.",
    "Implicit casting అంటే Python స్వయంగా చేసే మార్పు. VS Code లో Line 1 comment మరియు Line 2 నుండి Line 4 చూడండి.",
    "integer 10 కి float 2.5 ని కలిపితే, answer 12.5 float గా automatically మారుతుంది.",
    "Line 6 comment: Explicit Type Conversion, అంటే programmer స్వయంగా int, float, str functions తో మార్చడం.",
    "Line 7: raw_tokens = '1500' అనే string ని API JSON payload నుండి తీసుకున్నాం.",
    "Line 8: token_count = int(raw_tokens) అని రాసి, string ని integer గా మార్చాం.",
    "Line 9 లో learning_rate = float('0.001') అని float గా మార్చాం.",
    "Line 11 comment: Truthy మరియు Falsy values.",
    "Python లో ప్రతి value ని boolean True లేదా False గా మార్చవచ్చు.",
    "Line 12 లో Falsy values: bool(0) False, bool of empty string False, bool of None False.",
    "Line 13 లో Truthy values: bool(1) True, bool of 'AI' True అవుతాయి.",
    "Terminal లో run చేస్తే c = 12.5 మరియు token_count + 500 = 2000 అని output perfect గా వచ్చింది!",
    "ఇప్పుడు Python లో ఉన్న వివిధ operators గురించి తెలుసుకుందాం."
]

# Scene 7: Arithmetic Operators (c07)
v3_scenes[6]["lines"] = [
    "Python Operators ని ప్రధానంగా 7 categories గా విభజించవచ్చు.",
    "మొదటిది Arithmetic Operators. VS Code లో arithmetic.py file ని గమనించండి. Line 1 లో # comment రాశాం.",
    "Line 2: print(10 / 2). Single slash division ఎప్పుడూ float result 5.0 ఇస్తుంది.",
    "Line 3: print(10 // 3). Double slash floor division కేవలం integer 3 ని ఇస్తుంది.",
    "Line 4: print(10 % 3). Modulo operator remainder 1 ని ఇస్తుంది. Machine Learning లో epoch logging కి ఇది చాలా వాడతాం.",
    "Line 5: print(2 ** 8). Double star exponentiation power calculation చేసి 256 ఇస్తుంది.",
    "Line 7 comment: Augmented Assignment in Machine Learning Updates.",
    "Line 8 నుండి Line 10 వరకు: weight = 1.0, learning_rate = 0.01, gradient = 0.5 అని AI variables తీసుకున్నాం.",
    "Line 11 చూడండి: weight -= learning_rate * gradient అని రాశాం.",
    "దీన్నే Augmented Assignment అంటారు. weight = weight - learning_rate * gradient అని పొడవుగా రాయకుండా shortcut లో రాయవచ్చు.",
    "Line 12 లో print of Updated Weight రాశాం.",
    "Terminal లో run చేయగానే Updated Weight: 0.995 అని output వచ్చింది!",
    "ఇప్పుడు Comparison మరియు Identity operators గురించి చూద్దాం."
]

# Scene 8: Comparison & Identity (c08)
v3_scenes[7]["lines"] = [
    "Comparison Operators 2 values ని compare చేసి True లేదా False ని ఇస్తాయి.",
    "కానీ ఇక్కడ Python లో అత్యంత ముఖ్యమైన interview question: double equals మరియు is మధ్య difference ఏంటి?",
    "double equals operator 2 variables లోని data values సమానమా కాదా అని check చేస్తుంది.",
    "కానీ is operator ఆ 2 variables memory లో ఒకే address ని point చేస్తున్నాయా లేదా అని identity check చేస్తుంది.",
    "VS Code లో identity_check.py file లో code చూడండి. Line 1 లో # comment రాశాం.",
    "Line 2 మరియు Line 3: list1 = [1, 2, 3], list2 = [1, 2, 3] అని 2 lists create చేశాం.",
    "Line 5 comment తర్వాత, Line 6 చూడండి: print('list1 == list2:', list1 == list2). Terminal లో True వచ్చింది! ఎందుకంటే రెండింటి లోపల ఉన్న values same.",
    "Line 8 comment తర్వాత, Line 9 చూడండి: print('list1 is list2:', list1 is list2). Terminal లో False వచ్చింది!",
    "ఎందుకంటే అవి memory లో 2 వేర్వేరు slots లో ఉన్నాయి.",
    "Line 11 comment: PEP 8 Golden Rule.",
    "Line 12 మరియు Line 13 చూడండి: model_output = None ఉన్నప్పుడు, if model_output is None అని is తోనే check చేయాలి.",
    "None ని check చేయడానికి double equals కాకుండా is వాడటమే Python best practice.",
    "Line 14: print('Model not yet inferred') run అయింది.",
    "ఇప్పుడు Logical మరియు Bitwise operators గురించి చూద్దాం."
]

# Scene 9: Logical & Bitwise (c09)
v3_scenes[8]["lines"] = [
    "Logical Operators conditions ని combine చేయడానికి ఉపయోగపడతాయి. అవి: and, or, మరియు not.",
    "VS Code లో logical_bitwise.py file లో code చూడండి. Line 1 లో # comment రాశాం.",
    "Line 2 మరియు Line 3: tokens = 1500, is_authorized = True అని తీసుకున్నాం.",
    "Line 4: can_generate = is_authorized and (tokens < 2000). and operator లో 2 conditions True అయితేనే result True అవుతుంది.",
    "Line 5: print('Can generate?', can_generate). Terminal లో True వచ్చింది.",
    "Line 7 మరియు Line 8 లో comments చూడండి: Bitwise Operators in AI and Transformers.",
    "Bitwise అంటే కంప్యూటర్ యొక్క basic language అయిన 0 మరియు 1 binary bits పై నేరుగా చేసే calculations.",
    "Line 9 మరియు Line 10: mask_a = 5, mask_b = 3 అని తీసుకున్నాం. 5 అంటే binary లో 0101, 3 అంటే 0011.",
    "Line 11: mask_a & mask_b bitwise AND చేస్తే 1 వచ్చింది.",
    "Line 12: mask_a | mask_b bitwise OR చేస్తే 7 వచ్చింది.",
    "Line 13 comment: Transformer self-attention మరియు Computer Vision masking లో bitwise operations అత్యంత వేగంగా పనిచేస్తాయి.",
    "ఇప్పుడు మనం నేర్చుకున్న Variables, Data Types, మరియు Operators తో ఒక live AI project ని build చేద్దాం!"
]

# Scene 10: Mini-Project (c10)
v3_scenes[9]["lines"] = [
    "ఇప్పుడు మనం ఒక AI Prompt Token & API Billing Calculator ని live గా code చేద్దాం.",
    "ఇక్కడ Tokens అంటే ఏమిటి? AI కంప్యూటర్ మనం ఇచ్చే questions లోని words ని చిన్న చిన్న pieces గా cut చేసుకుంటుంది, ఆ ఒక్కో piece నే token అంటారు.",
    "OpenAI లేదా Gemini లాంటి AI models ని ఉపయోగించినప్పుడు ఈ tokens ఆధారంగానే billing జరుగుతుంది.",
    "VS Code లో token_calc.py file open చేద్దాం. Line 1 లో # comment రాశాం.",
    "Line 2: model_name = 'GPT-4o'. Line 3: prompt_tokens = 1500. Line 4: completion_tokens = 800.",
    "Line 5: total_tokens = prompt_tokens + completion_tokens. మొత్తం 2300 tokens అయ్యాయి.",
    "Line 7 మరియు Line 8 లో 10 లక్షల tokens కి rates తీసుకున్నాం: input_rate మరియు output_rate.",
    "Line 9: total_usd calculate చేశాం.",
    "Line 11 మరియు Line 12: usd_to_inr = 86.50 తీసుకుని total_inr లోకి convert చేశాం.",
    "Line 14 మరియు Line 15: is_enterprise = True అయితే, if total_tokens > 2000 condition check చేశాం.",
    "Line 16: total_inr *= 0.90 అని Augmented assignment తో 10 percent volume discount తగ్గించాం.",
    "Line 18 మరియు Line 19: print f-strings తో పూర్తి billing summary ని print చేశాం.",
    "Code run చేయగానే terminal లో చూడండి:",
    "Model: GPT-4o, Tokens: 2300, Total Cost: 0.0118 dollars అంటే 0.91 rupees అని clear గా billing breakdown వచ్చింది!",
    "గమనించారా! Variables, Floats, Arithmetic, Augmented assignments, Booleans, Casting — అన్నీ single project లో perfectly integrate అయ్యాయి.",
    "ఇలా practice చేస్తే coding ఎంత easy నో మీకే అర్థమవుతుంది!",
    "This is how professionals code!"
]

# Save updated script.te.json
with open("src/AICourseV3/script.te.json", "w", encoding="utf-8") as f:
    json.dump(v3_scenes, f, ensure_ascii=False, indent=2)

print("Updated Video 3 script.te.json with numericals in subtitles and no complex Telugu words!")

# -------------------------------------------------------------
# Also update other course scripts for complex words
# -------------------------------------------------------------
replacements = [
    ("పూర్ణాంకం", "integer"),
    ("పూర్ణాంకాలు", "integers"),
    ("శేషం", "remainder"),
    ("శేషాన్ని", "remainder ని"),
    ("కూడిక", "addition"),
    ("కూడికను", "addition ని"),
    ("తీసివేత", "subtraction"),
    ("తీసివేతను", "subtraction ని"),
    ("గుణకారం", "multiplication"),
    ("గుణకారాలు", "multiplications"),
    ("గుణకారాలను", "multiplied values ని"),
]

for c in range(1, 17):
    if c == 3:
        continue
    p = f"src/AICourseV{c}/script.te.json"
    if not os.path.exists(p):
        continue
    with open(p, "r", encoding="utf-8") as f:
        data = json.load(f)
    changed = 0
    for s in data:
        for i, l in enumerate(s.get("lines", [])):
            orig = l
            for src_w, dst_w in replacements:
                if src_w in l:
                    l = l.replace(src_w, dst_w)
            if l != orig:
                s["lines"][i] = l
                changed += 1
    if changed > 0:
        with open(p, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print(f"Video {c}: Replaced {changed} complex words")
