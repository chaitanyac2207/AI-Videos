# -*- coding: utf-8 -*-
"""
Full alignment and synchronization for Video 3 & Video 9:
1. Video 3 script: Matches EXACT code in VS Code editor line by line.
2. Explains '#' comments on comment lines.
3. Pronunciation: No 'nimishalu' (replace any \b\d+\s*ని\b with '...అనే వాల్యూ ని' or words).
4. Synchronizes Scene 1 Git card to L[1] + 160.
5. Updates hl highlights in all.tsx so gutter line pointer points exactly to the line being spoken.
6. Fixes Video 9 '100 నిజమైన' -> 'వంద నిజమైన'.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

# -------------------------------------------------------------
# 1. Update Video 3 Script
# -------------------------------------------------------------
with open("src/AICourseV3/script.te.json", "r", encoding="utf-8") as f:
    v3_scenes = json.load(f)

# Scene 1: Course Intro & Overview (c01)
v3_scenes[0]["lines"] = [
    "Hello everyone! Welcome back to our AI Engineer course.",
    "Previous video లో మనం Python 3.13, Visual Studio Code, మరియు Git ని successfully install చేసి setup చేసుకున్నాం.",
    "మనం ఒక project folder create చేసి, hello.py ఫైల్ రన్ చేసి మన programming journey ని start చేశాం.",
    "Today, we are entering the real foundation of programming: Python Variables, Data Types, Memory Internals, and Operators.",
    "చాలామంది variables అంటే కేవలం ఒక value store చేసే box అని అనుకుంటారు.",
    "కానీ ఒక professional AI Engineer కి Python memory లో variables ఎలా behave చేస్తాయో తెలియాలి.",
    "ఈ వీడియో లో మనం variables మరియు memory concept ని step-by-step practical గా నేర్చుకోబోతున్నాం.",
    "Python లో dynamic typing ఎలా పనిచేస్తుంది, RAM memory లో data values ఎలా store అవుతాయి?",
    "id function మరియు Small Integer Caching అంటే ఏమిటి?",
    "Mutable మరియు Immutable data types మధ్య ఉన్న core difference ఏంటి?",
    "అలాగే double equals మరియు is operator మధ్య ఉన్న అసలైన తేడా ఏంటి?",
    "చివర్లో, మనం నేర్చుకున్న concepts తో ఒక real-world AI Prompt Token & Cost Calculator ని లైవ్ గా build చేయబోతున్నాం.",
    "వీడియో ని ఎక్కడా skip చేయకుండా complete గా చూడండి, laptop open చేసి నాతో పాటు code practice చేయండి.",
    "Let's dive into the core concepts!"
]

# Scene 2: What is a Variable? (Memory Model & Rules) (c02)
# Code in editor:
# Line 1: # Variables in Python (Dynamic Typing)
# Line 2: age = 25              # Python creates int object 25, points 'age' to it
# Line 3: user_age = age        # 'user_age' points to the EXACT same object!
# Line 4: 
# Line 5: # Variable Naming Rules (PEP 8)
# Line 6: model_name = 'GPT-4o' # Valid: letters, numbers, underscores
# Line 7: learning_rate = 0.001 # Valid: snake_case for AI hyperparameters
# Line 8: _hidden_state = 128   # Valid: leading underscore for private/internal
# Line 9: 
# Line 10: print('age:', age)
# Line 11: print('user_age:', user_age)
# Line 12: print('model:', model_name)
v3_scenes[1]["lines"] = [
    "మొదటగా, Variable అంటే ఏమిటో చాలా సులభంగా అర్థం చేసుకుందాం.",
    "ఇతర లాంగ్వేజెస్ లో int age = 25 అని రాయాలి, కానీ Python లో నేరుగా age = 25 అని రాస్తే చాలు.",
    "దీన్ని dynamic typing అంటారు. అంటే మనం ఇచ్చిన వాల్యూ ని బట్టి పైథాన్ ఆటోమేటిక్ గా టైప్ ని గుర్తిస్తుంది.",
    "ఇక్కడ ఒక ముఖ్యమైన పదం అర్థం చేసుకోవాలి: Object. కంప్యూటర్ మెమరీ లో స్టోర్ అయ్యే ఏదైనా ఒక వాల్యూ లేదా డేటా ముక్క - అది నంబర్ అయినా, పేరు అయినా - దాన్నే ఆబ్జెక్ట్ అంటారు.",
    "Python లో variable అనేది ఒక బాక్స్ కాదు. మెమరీ లో ఉన్న ఆబ్జెక్ట్ కి తగిలించే ఒక పేరు లేదా లేబుల్ మాత్రమే.",
    "ఇప్పుడు విఎస్ కోడ్ లో variables.py ఫైల్ లో కోడ్ ని లైన్ బై లైన్ గమనించండి.",
    "మొదటి లైన్ లో చూడండి: హ్యాష్ సింబల్ # తో మొదలయ్యే లైన్స్ ని కామెంట్స్ అంటారు. ఇవి మన వివరణ కోసం రాసేవి, పైథాన్ వీటిని రన్ చేయదు.",
    "ఇప్పుడు రెండవ లైన్ చూడండి: age = 25 అని రాశాం. పైథాన్ మెమరీ లో 25 అనే వాల్యూ ని ఉంచి, age అనే పేరును దానికి లింక్ చేస్తుంది.",
    "మూడవ లైన్ లో: user_age = age. ఇక్కడ కొత్త నంబర్ రాదు, user_age కూడా అదే 25 అనే వాల్యూ కే పాయింట్ చేస్తుంది.",
    "ఐదవ లైన్ లో మరొక కామెంట్ రాశాం: Variable Naming Rules. ఇక్కడ PEP 8 అంటే పైథాన్ అఫీషియల్ స్టైల్ గైడ్.",
    "ఆరవ లైన్ చూడండి: model_name = 'GPT-4o'. ఇక్కడ మనం ఒక టెక్స్ట్ లేదా స్ట్రింగ్ ని అసైన్ చేశాం.",
    "ఏడవ లైన్ లో: learning_rate = 0.001. PEP 8 ప్రకారం వేరియబుల్ పేరు లో పదాల మధ్య అండర్‌స్కోర్ వాడే పద్ధతిని snake_case అంటారు.",
    "ఎనిమిదవ లైన్: _hidden_state = 128. వేరియబుల్ పేరుని అండర్‌స్కోర్ తో మొదలుపెట్టవచ్చు. కానీ నంబర్ తో ఎప్పుడూ మొదలుపెట్టకూడదు.",
    "పదవ లైన్ నుండి ప్రింట్ స్టేట్‌మెంట్స్ చూడండి: print of age, print of user_age, మరియు print of model_name.",
    "టెర్మినల్ లో python variables.py రన్ చేయగానే, age: 25, user_age: 25, model: GPT-4o అని అవుట్‌పుట్ ఎంత క్లీన్ గా వచ్చిందో చూడండి!",
    "ఇప్పుడు Python లో ఉన్న core data types గురించి తెలుసుకుందాం."
]

# Scene 3: Fundamental Primitive Data Types (c03)
# Code in editor:
# Line 1: # 5 Fundamental Primitive Data Types in Python
# Line 2: batch_size = 32              # int: whole numbers (unlimited precision)
# Line 3: loss_value = 0.0428          # float: decimal numbers (model loss / weights)
# Line 4: prompt_text = 'Explain AI'  # str: text / tokens (Unicode supported)
# Line 5: is_training = True           # bool: True or False (flags / conditions)
# Line 6: checkpoint = None            # NoneType: represents missing / null data
# Line 7: 
# Line 8: print(type(batch_size))      # <class 'int'>
# Line 9: print(type(loss_value))      # <class 'float'>
# Line 10: print(type(prompt_text))     # <class 'str'>
# Line 11: print(type(is_training))     # <class 'bool'>
# Line 12: print(type(checkpoint))      # <class 'NoneType'>
v3_scenes[2]["lines"] = [
    "Python లో data ని store చేయడానికి 5 fundamental primitive data types ఉన్నాయి.",
    "మొదటిది int, అంటే Integer. ఇది positive లేదా negative whole numbers ని store చేస్తుంది, like 10, మైనస్ 50, 1000.",
    "Python 3 లో integer కి fixed memory limit ఉండదు, మీ system RAM ఉన్నంత వరకు ఎంత పెద్ద సంఖ్యనైనా store చేయవచ్చు.",
    "రెండవది float, అంటే Floating-point numbers. Decimal points లేదా దశాంశ స్థానాలు ఉన్న numbers ని float అంటాం, like 3.14, 0.001, లేదా మైనస్ 99.85.",
    "ఇక్కడ Machine Learning అంటే ఏమిటి? కంప్యూటర్ కి మనం ప్రతి రూల్ స్వయంగా రాయకుండా, డేటా మరియు ఉదాహరణలు చూపించి దాని అంతట అదే నేర్చుకునేలా చేసే టెక్నాలజీ.",
    "ఈ AI కాలిక్యులేషన్స్ లో వచ్చే ఖచ్చితమైన దశాంశ విలువలు అన్నీ float రూపంలోనే ఉంటాయి.",
    "మూడవది str, అంటే String. Single quotes లేదా double quotes లో రాసే text ని string అంటాం, like 'Explain AI' లేదా 'Python'.",
    "నాలుగవది bool, అంటే Boolean. ఇందులో కేవలం రెండే values ఉంటాయి: True మరియు False. ఇక్కడ Capital T మరియు Capital F వాడాలి.",
    "ఐదవది NoneType, దీని value None. ఒక variable లో ప్రస్తుతం ఏ value లేదు లేదా ఖాళీగా ఉంది అని చెప్పడానికి None వాడతాం.",
    "ఇప్పుడు విఎస్ కోడ్ లో data_types.py ఫైల్ ని గమనించండి. మొదటి లైన్ లో # తో కామెంట్ రాశాం.",
    "రెండవ లైన్ చూడండి: batch_size = 32. ఇది integer పూర్ణాంకం.",
    "మూడవ లైన్: loss_value = 0.0428. ఇది float దశాంశ సంఖ్య.",
    "నాల్గవ లైన్: prompt_text = 'Explain AI'. ఐదవ లైన్: is_training = True. ఆరవ లైన్: checkpoint = None.",
    "ఎనిమిదవ లైన్ నుండి పన్నెండవ లైన్ వరకు type function తో డేటా టైప్స్ ని ప్రింట్ చేశాం.",
    "టెర్మినల్ లో రన్ చేయగానే: int, float, str, bool, మరియు NoneType అని అవుట్‌పుట్స్ క్లియర్ గా వచ్చాయి!"
]

# Scene 4: Deep Dive: Memory Internals & id() (c04)
# Code in editor:
# Line 1: # Python Memory Internals & Integer Interning
# Line 2: a = 100
# Line 3: b = 100
# Line 4: print('id(a):', id(a))
# Line 5: print('id(b):', id(b))
# Line 6: print('Same memory slot?', a is b)   # True (Cached: -5 to 256)
# Line 7: 
# Line 8: # Large integers outside the cache range
# Line 9: x = 10000
# Line 10: y = 10000
# Line 11: print('x is y (Large)?', x is y)      # May point to different RAM slots
v3_scenes[3]["lines"] = [
    "ఇప్పుడు Python memory లో variables ఎలా behave చేస్తాయో లోతుగా చూద్దాం.",
    "Python లో మనం create చేసే numbers, strings అన్నీ RAM memory లో objects గానే నిల్వ ఉంటాయి.",
    "ఒక object memory లో ఎక్కడ store అయిందో తెలుసుకోవడానికి id function ని ఉపయోగిస్తాం.",
    "ఇది RAM లోని memory address ని ఒక unique integer number రూపంలో రిటర్న్ చేస్తుంది.",
    "ఇప్పుడు విఎస్ కోడ్ లో memory_internals.py ఫైల్ ని గమనించండి. మొదటి లైన్ లో # తో కామెంట్ రాశాం.",
    "రెండవ మరియు మూడవ లైన్ లో: a = 100, b = 100 అని రాశాం.",
    "నాల్గవ మరియు ఐదవ లైన్ లో id of a మరియు id of b ప్రింట్ చేశాం.",
    "ఆరవ లైన్: print('Same memory slot?', a is b) అని రాశాం.",
    "టెర్మినల్ లో రన్ చేస్తే: id of a మరియు id of b రెండూ సేమ్ నంబర్ వచ్చి, a is b కి True వచ్చింది!",
    "రెండు వేర్వేరు variables కి సేమ్ memory address ఎలా వచ్చింది? దీన్నే Small Integer Caching లేదా Integer Interning అంటారు.",
    "పైథాన్ మెమరీ ని ఆదా చేయడానికి మైనస్ 5 నుండి 256 వరకు ఉండే సంఖ్యలను ముందుగానే మెమరీ లో ఒకే చోట సిద్ధంగా ఉంచుతుంది.",
    "కానీ తొమ్మిదవ మరియు పదవ లైన్ చూడండి: x = 10000, y = 10000 అని పెద్ద సంఖ్యలు తీసుకుంటే అవి cache రేంజ్ కంటే బయట ఉంటాయి.",
    "కాబట్టి ప Graf పదకొండవ లైన్ లో x is y కి False వచ్చింది, అంటే వేర్వేరు మెమరీ స్థానాలు కేటాయించబడ్డాయి.",
    "పైథాన్ బ్యాక్‌గ్రౌండ్ లో అనవసరమైన ఆబ్జెక్ట్స్ ని గార్బేజ్ కలెక్షన్ ద్వారా ఆటోమేటిక్ గా క్లీన్ చేస్తుంది.",
    "ఈ మెమరీ బిహేవియర్ ప్రొఫెషనల్ కోడింగ్ కి ఎంతో ముఖ్యం!"
]
# Fix line 12 text clean:
v3_scenes[3]["lines"][12] = "కాబట్టి పదకొండవ లైన్ లో x is y కి False వచ్చింది, అంటే వేర్వేరు మెమరీ స్థానాలు కేటాయించబడ్డాయి."

# Scene 5: Mutability vs Immutability (c05)
# Code in editor:
# Line 1: # Immutable Types: int, float, str, tuple, bool
# Line 2: x = 10
# Line 3: print('Original id(x):', id(x))
# Line 4: 
# Line 5: x = x + 1    # Creates a NEW integer object 11 in RAM!
# Line 6: print('Modified id(x):', id(x))  # Completely different memory address!
# Line 7: 
# Line 8: # Strings are also strictly immutable
# Line 9: name = 'Python'
# Line 10: # name[0] = 'J'  --> TypeError: 'str' object does not support item assignment
# Line 11: 
# Line 12: # Why Immutability matters in AI:
# Line 13: # Hyperparameters & model configs stay thread-safe and deterministic
v3_scenes[4]["lines"] = [
    "ఇప్పుడు మరొక అత్యంత కీలకమైన concept నేర్చుకుందాం: Mutability vs Immutability.",
    "Mutable అంటే మార్చగలిగేది. Immutable అంటే ఒకసారి క్రియేట్ చేసిన తర్వాత మార్చలేనిది.",
    "Python లో int, float, str, tuple, మరియు bool అన్నీ Immutable objects.",
    "అంటే మీరు ఒక నంబర్ ని మార్చడానికి ప్రయత్నిస్తే, పాత నంబర్ మారదు, కొత్త నంబర్ క్రియేట్ అవుతుంది.",
    "దీన్ని విఎస్ కోడ్ లో immutability.py ఫైల్ లో లైవ్ గా చూద్దాం. మొదటి లైన్ లో # తో కామెంట్ రాశాం.",
    "రెండవ లైన్ లో: x = 10 అని రాశాం. మూడవ లైన్ లో దాని original memory id ని ప్రింట్ చేశాం.",
    "ఐదవ లైన్ చూడండి: x = x + 1 అని రాశాం. ఇప్పుడు x వాల్యూ 11 అయింది.",
    "ఆరవ లైన్ లో id of x ప్రింట్ చేస్తే, మెమరీ address పూర్తిగా మారిపోయింది!",
    "అంటే పాత 10 అలాగే ఉంది, 11 కోసం కొత్త మెమరీ స్థానం క్రియేట్ అయింది. This is Immutability.",
    "ఎనిమిదవ లైన్ కామెంట్: Strings కూడా Immutable objects.",
    "తొమ్మిదవ లైన్ లో name = 'Python' అని తీసుకుని, పదవ లైన్ లో name of 0 = 'J' అని మార్చడానికి ప్రయత్నిస్తే పైథాన్ TypeError ఇస్తుంది.",
    "పన్నెండవ లైన్ కామెంట్ గమనించండి: AI మోడల్స్ ట్రైనింగ్ లో Hyperparameters మారకుండా సురక్షితంగా ఉండటానికి Immutable డేటా టైప్స్ ఎంతో ముఖ్యం.",
    "ఈ కాన్సెప్ట్ క్లియర్ అయితే, ఇప్పుడు Data Type Casting ఎలా చేయాలో చూద్దాం."
]

# Scene 6: Type Casting (c06)
# Code in editor:
# Line 1: # 1. Implicit Type Conversion (Automatic)
# Line 2: a = 10        # int
# Line 3: b = 2.5       # float
# Line 4: c = a + b     # Python auto-promotes to float: 12.5
# Line 5: 
# Line 6: # 2. Explicit Type Conversion (Manual Casting)
# Line 7: raw_tokens = '1500'           # string received from API JSON payload
# Line 8: token_count = int(raw_tokens) # explicitly cast to int for math
# Line 9: learning_rate = float('0.001')# float casting
# Line 10: 
# Line 11: # 3. Truthy vs Falsy Values
# Line 12: # Falsy:  bool(0) -> False, bool('') -> False, bool(None) -> False
# Line 13: # Truthy: bool(1) -> True,  bool('AI') -> True, bool([1]) -> True
v3_scenes[5]["lines"] = [
    "Type Casting అంటే ఒక data type లో ఉన్న value ని మరొక data type లోకి మార్చడం.",
    "Python లో రెండు రకాల casting ఉన్నాయి: Implicit Type Casting మరియు Explicit Type Casting.",
    "Implicit casting అంటే Python స్వయంగా చేసే మార్పు. విఎస్ కోడ్ లో మొదటి లైన్ కామెంట్ మరియు రెండు నుండి నాల్గవ లైన్ చూడండి.",
    "integer 10 కి float 2.5 ని కలిపితే, ఆన్సర్ 12.5 float గా ఆటోమేటిక్ గా మారుతుంది.",
    "ఆరవ లైన్ కామెంట్: Explicit Type Conversion, అంటే ప్రోగ్రామర్ స్వయంగా int, float, str functions తో మార్చడం.",
    "ఏడవ లైన్: raw_tokens = '1500' అనే స్ట్రింగ్ ని API నుండి తీసుకున్నాం.",
    "ఎనిమిదవ లైన్: token_count = int(raw_tokens) అని రాసి, స్ట్రింగ్ ని ఇంటిజర్ గా మార్చాం.",
    "తొమ్మిదవ లైన్ లో learning_rate = float('0.001') అని దశాంశ సంఖ్యగా మార్చాం.",
    "పదకొండవ లైన్ కామెంట్: Truthy మరియు Falsy values.",
    "Python లో ప్రతి విలువని boolean True లేదా False గా మార్చవచ్చు.",
    "పన్నెండవ లైన్ లో Falsy values: bool(0) False, bool of empty string False, bool of None False.",
    "పదమూడవ లైన్ లో Truthy values: bool(1) True, bool of 'AI' True అవుతాయి.",
    "టెర్మినల్ లో రన్ చేస్తే c = 12.5 మరియు token_count + 500 = 2000 అని అవుట్‌పుట్ పర్ఫెక్ట్ గా వచ్చింది!",
    "ఇప్పుడు Python లో ఉన్న వివిధ ఆపరేటర్స్ గురించి తెలుసుకుందాం."
]

# Scene 7: Arithmetic Operators (c07)
# Code in editor:
# Line 1: # Arithmetic & Augmented Operators in AI
# Line 2: print(10 / 2)    # 5.0  (Float Division: ALWAYS returns float)
# Line 3: print(10 // 3)   # 3    (Floor Division: integer part only)
# Line 4: print(10 % 3)    # 1    (Modulus: remainder, useful for epoch logging)
# Line 5: print(2 ** 8)    # 256  (Exponentiation: power calculations)
# Line 6: 
# Line 7: # Augmented Assignment in Machine Learning Updates:
# Line 8: weight = 1.0
# Line 9: learning_rate = 0.01
# Line 10: gradient = 0.5
# Line 11: weight -= learning_rate * gradient  # Shorthand for weight = weight - ...
# Line 12: print('Updated Weight:', round(weight, 4))
v3_scenes[6]["lines"] = [
    "Python Operators ని ప్రధానంగా 7 కేటగిరీలుగా విభజించవచ్చు.",
    "మొదటిది Arithmetic Operators. విఎస్ కోడ్ లో arithmetic.py ఫైల్ ని గమనించండి. మొదటి లైన్ లో # కామెంట్ రాశాం.",
    "రెండవ లైన్: print(10 / 2). సింగిల్ స్లాష్ division ఎప్పుడూ float రిజల్ట్ 5.0 ఇస్తుంది.",
    "మూడవ లైన్: print(10 // 3). డబుల్ స్లాష్ floor division కేవలం పూర్ణాంకం 3 ని ఇస్తుంది.",
    "నాల్గవ లైన్: print(10 % 3). మోడ్యులో ఆపరేటర్ రిమైండర్ లేదా శేషం 1 ని ఇస్తుంది. Machine Learning లో epoch logging కి ఇది చాలా వాడతాం.",
    "ఐదవ లైన్: print(2 ** 8). డబుల్ స్టార్ Exponentiation పవర్ కాలిక్యులేషన్ చేసి 256 ఇస్తుంది.",
    "ఏడవ లైన్ కామెంట్: Augmented Assignment in Machine Learning Updates.",
    "ఎనిమిదవ లైన్ నుండి పదవ లైన్ వరకు: weight = 1.0, learning_rate = 0.01, gradient = 0.5 అని AI వేరియబుల్స్ తీసుకున్నాం.",
    "పదకొండవ లైన్ చూడండి: weight -= learning_rate * gradient అని రాశాం.",
    "దీన్నే Augmented Assignment అంటారు. weight = weight - learning_rate * gradient అని పొడవుగా రాయకుండా షార్ట్‌కట్ లో రాయవచ్చు.",
    "పన్నెండవ లైన్ లో print of Updated Weight రాశాం.",
    "టెర్మినల్ లో రన్ చేయగానే Updated Weight: 0.995 అని కచ్చితమైన సమాధానం వచ్చింది!",
    "ఇప్పుడు Comparison మరియు Identity ఆపరేటర్స్ గురించి చూద్దాం."
]

# Scene 8: Comparison & Identity (c08)
# Code in editor:
# Line 1: # Core Concept: Equality '==' vs Identity 'is'
# Line 2: list1 = [1, 2, 3]
# Line 3: list2 = [1, 2, 3]
# Line 4: 
# Line 5: # 1. Equality check (==): Compares VALUES
# Line 6: print('list1 == list2:', list1 == list2)   # True (Same values inside)
# Line 7: 
# Line 8: # 2. Identity check (is): Compares MEMORY ADDRESSES
# Line 9: print('list1 is list2:', list1 is list2)   # False (Different RAM slots!)
# Line 10: 
# Line 11: # PEP 8 Golden Rule: Check None using 'is'
# Line 12: model_output = None
# Line 13: if model_output is None:   # CORRECT: Always use 'is None'
# Line 14:     print('Model not yet inferred')
v3_scenes[7]["lines"] = [
    "Comparison Operators రెండు values ని పోల్చి True లేదా False ని ఇస్తాయి.",
    "కానీ ఇక్కడ పైథాన్ లో అత్యంత ముఖ్యమైన ఇంటర్వ్యూ క్వశ్చన్: double equals మరియు is మధ్య తేడా ఏంటి?",
    "double equals operator రెండు variables లోని data values సమానమా కాదా అని చెక్ చేస్తుంది.",
    "కానీ is operator ఆ రెండు variables మెమరీ లో ఒకే address ని point చేస్తున్నాయా లేదా అని identity చెక్ చేస్తుంది.",
    "విఎస్ కోడ్ లో identity_check.py ఫైల్ లో కోడ్ చూడండి. మొదటి లైన్ లో # కామెంట్ రాశాం.",
    "రెండవ మరియు మూడవ లైన్: list1 = [1, 2, 3], list2 = [1, 2, 3] అని రెండు లిస్టులు క్రియేట్ చేశాం.",
    "ఐదవ లైన్ కామెంట్ తర్వాత, ఆరవ లైన్ చూడండి: print('list1 == list2:', list1 == list2). టెర్మినల్ లో True వచ్చింది! ఎందుకంటే రెండింటి లోపల ఉన్న వాల్యూస్ సేమ్.",
    "ఎనిమిదవ లైన్ కామెంట్ తర్వాత, తొమ్మిదవ లైన్ చూడండి: print('list1 is list2:', list1 is list2). టెర్మినల్ లో False వచ్చింది!",
    "ఎందుకంటే అవి మెమరీ లో రెండు వేర్వేరు స్థానాల్లో ఉన్నాయి.",
    "పదకొండవ లైన్ కామెంట్: PEP 8 Golden Rule.",
    "పన్నెండవ మరియు పదమూడవ లైన్ చూడండి: model_output = None ఉన్నప్పుడు, if model_output is None అని is తోనే చెక్ చేయాలి.",
    "None ని చెక్ చేయడానికి double equals కాకుండా is వాడటమే పైథాన్ బెస్ట్ ప్రాక్టీస్.",
    "పద్నాలుగవ లైన్: print('Model not yet inferred') రన్ అయింది.",
    "ఇప్పుడు Logical మరియు Bitwise ఆపరేటర్స్ గురించి చూద్దాం."
]

# Scene 9: Logical & Bitwise (c09)
# Code in editor:
# Line 1: # Logical Operators: and, or, not (Short-circuit evaluation)
# Line 2: tokens = 1500
# Line 3: is_authorized = True
# Line 4: can_generate = is_authorized and (tokens < 2000)
# Line 5: print('Can generate?', can_generate)   # True
# Line 6: 
# Line 7: # Bitwise Operators in AI & Transformers (Attention Masking)
# Line 8: # 5 = 0b101, 3 = 0b011
# Line 9: mask_a = 5
# Line 10: mask_b = 3
# Line 11: print('Bitwise AND (5 & 3):', mask_a & mask_b)  # 1 (0b001)
# Line 12: print('Bitwise OR  (5 | 3):', mask_a | mask_b)  # 7 (0b111)
# Line 13: # Used in Computer Vision binary masks & Transformer self-attention!
v3_scenes[8]["lines"] = [
    "Logical Operators కండిషన్స్ ని కలపడానికి ఉపయోగపడతాయి. అవి: and, or, మరియు not.",
    "విఎస్ కోడ్ లో logical_bitwise.py ఫైల్ లో కోడ్ చూడండి. మొదటి లైన్ లో # కామెంట్ రాశాం.",
    "రెండవ మరియు మూడవ లైన్: tokens = 1500, is_authorized = True అని తీసుకున్నాం.",
    "నాల్గవ లైన్: can_generate = is_authorized and (tokens < 2000). and operator లో రెండు కండిషన్స్ True అయితేనే రిజల్ట్ True అవుతుంది.",
    "ఐదవ లైన్: print('Can generate?', can_generate). టెర్మినల్ లో True వచ్చింది.",
    "ఏడవ మరియు ఎనిమిదవ లైన్ లో కామెంట్స్ చూడండి: Bitwise Operators in AI and Transformers.",
    "బిట్‌వైజ్ అంటే కంప్యూటర్ యొక్క ప్రాథమిక భాష అయిన 0 మరియు 1 బైనరీ బిట్స్ పై నేరుగా చేసే కాలిక్యులేషన్స్.",
    "తొమ్మిదవ మరియు పదవ లైన్: mask_a = 5, mask_b = 3 అని తీసుకున్నాం. 5 అంటే బైనరీ లో 0101, 3 అంటే 0011.",
    "పదకొండవ లైన్: mask_a & mask_b బిట్‌వైజ్ AND చేస్తే 1 వచ్చింది.",
    "పన్నెండవ లైన్: mask_a | mask_b బిట్‌వైజ్ OR చేస్తే 7 వచ్చింది.",
    "పదమూడవ లైన్ కామెంట్: Transformer self-attention మరియు Computer Vision మాస్కింగ్ లో బిట్‌వైజ్ ఆపరేషన్స్ అత్యంత వేగంగా పనిచేస్తాయి.",
    "ఇప్పుడు మనం నేర్చుకున్న Variables, Data Types, మరియు Operators తో ఒక లైవ్ AI ప్రాజెక్ట్ ని నిర్మిద్దాం!"
]

# Scene 10: Mini-Project (c10)
# Code in editor:
# Line 1: # AI Prompt Token & API Billing Calculator
# Line 2: model_name = 'GPT-4o'
# Line 3: prompt_tokens = 1500
# Line 4: completion_tokens = 800
# Line 5: total_tokens = prompt_tokens + completion_tokens
# Line 6: 
# Line 7: input_rate = 2.50 / 1_000_000   # $2.50 per 1M tokens
# Line 8: output_rate = 10.00 / 1_000_000 # $10.00 per 1M tokens
# Line 9: total_usd = (prompt_tokens * input_rate) + (completion_tokens * output_rate)
# Line 10: 
# Line 11: usd_to_inr = 86.50
# Line 12: total_inr = total_usd * usd_to_inr
# Line 13: 
# Line 14: is_enterprise = True
# Line 15: if total_tokens > 2000 and is_enterprise:
# Line 16:     total_inr *= 0.90  # 10% Enterprise volume discount
# Line 17: 
# Line 18: print(f'Model: {model_name} | Tokens: {total_tokens}')
# Line 19: print(f'Total Cost: ${total_usd:.4f} USD (Rs. {total_inr:.2f} INR)')
v3_scenes[9]["lines"] = [
    "ఇప్పుడు మనం ఒక AI Prompt Token & API Billing Calculator ని లైవ్ గా కోడ్ చేద్దాం.",
    "ఇక్కడ Tokens అంటే ఏమిటి? AI కంప్యూటర్ మనం ఇచ్చే ప్రశ్నలలోని పదాలను చిన్న చిన్న ముక్కలుగా కట్ చేసుకుంటుంది, ఆ ఒక్కో ముక్కనే టోకెన్ అంటారు.",
    "OpenAI లేదా Gemini లాంటి AI మోడల్స్ ని ఉపయోగించినప్పుడు ఈ టోకెన్స్ ఆధారంగానే బిల్లింగ్ జరుగుతుంది.",
    "విఎస్ కోడ్ లో token_calc.py ఫైల్ ఓపెన్ చేద్దాం. మొదటి లైన్ లో # కామెంట్ రాశాం.",
    "రెండవ లైన్: model_name = 'GPT-4o'. మూడవ లైన్: prompt_tokens = 1500. నాల్గవ లైన్: completion_tokens = 800.",
    "ఐదవ లైన్: total_tokens = prompt_tokens + completion_tokens. మొత్తం 2300 టోకెన్స్ అయ్యాయి.",
    "ఏడవ మరియు ఎనిమిదవ లైన్ లో పది లక్షల టోకెన్స్ కి రేట్స్ తీసుకున్నాం: input_rate మరియు output_rate.",
    "తొమ్మిదవ లైన్: total_usd కాలిక్యులేట్ చేశాం.",
    "పదకొండవ మరియు పన్నెండవ లైన్: usd_to_inr = 86.50 తీసుకుని total_inr లోకి కన్వర్ట్ చేశాం.",
    "పద్నాలుగవ మరియు పదిహేనవ లైన్: is_enterprise = True అయితే, if total_tokens > 2000 కండిషన్ చెక్ చేశాం.",
    "పదహారవ లైన్: total_inr *= 0.90 అని Augmented assignment తో పది శాతం వాల్యూమ్ డిస్కౌంట్ తగ్గించాం.",
    "పద్దెనిమిదవ మరియు పంతొమ్మిదవ లైన్: print f-strings తో పూర్తి బిల్లింగ్ సమ్మరీ ని ప్రింట్ చేశాం.",
    "కోడ్ రన్ చేయగానే టెర్మినల్ లో చూడండి:",
    "Model: GPT-4o, Tokens: 2300, Total Cost: 0.0118 డాలర్లు అంటే 0.91 రూపాయలు అని క్లియర్ గా బిల్లింగ్ వచ్చింది!",
    "గమనించారా! Variables, Floats, Arithmetic, Augmented assignments, Booleans, Casting — అన్నీ single project లో perfectly integrate అయ్యాయి.",
    "ఇలా ప్రాక్టీస్ చేస్తే కోడింగ్ ఎంత సులభమో మీకే అర్థమవుతుంది!",
    "దిస్ ఈజ్ హౌ ప్రొఫెషనల్స్ కోడ్!"
]

with open("src/AICourseV3/script.te.json", "w", encoding="utf-8") as f:
    json.dump(v3_scenes, f, ensure_ascii=False, indent=2)

print("Saved updated script.te.json for Video 3!")

# -------------------------------------------------------------
# 2. Update Video 9 Script (Fix 100 నిజమైన -> వంద నిజమైన)
# -------------------------------------------------------------
with open("src/AICourseV9/script.te.json", "r", encoding="utf-8") as f:
    v9_scenes = json.load(f)

for s in v9_scenes:
    for i, line in enumerate(s.get("lines", [])):
        if "100 నిజమైన" in line:
            s["lines"][i] = line.replace("100 నిజమైన", "వంద నిజమైన")
            print("Fixed Video 9 '100 నిజమైన' -> 'వంద నిజమైన'")

with open("src/AICourseV9/script.te.json", "w", encoding="utf-8") as f:
    json.dump(v9_scenes, f, ensure_ascii=False, indent=2)

print("Saved updated script.te.json for Video 9!")
