# -*- coding: utf-8 -*-
"""
Perfect alignment for Video 3:
1. Explain '#' comments clearly.
2. Exact 1-to-1 matching line numbers between voiceover and VS Code editor gutter.
3. Replace any '25 ని' with '25 అనే వాల్యూ ని' to prevent Edge-TTS saying '25 nimishalu'.
4. Sync Git card appearance in Scene 1 to appear exactly as Git is mentioned.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

with open("src/AICourseV3/script.te.json", "r", encoding="utf-8") as f:
    scenes = json.load(f)

# Scene 1: Course Intro & Overview (c01)
scenes[0]["lines"] = [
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
scenes[1]["lines"] = [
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
scenes[2]["lines"] = [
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
scenes[3]["lines"] = [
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
    "కానీ ఎనిమిదవ మరియు తొమ్మిదవ లైన్ చూడండి: x = 1000, y = 1000 అని పెద్ద సంఖ్యలు తీసుకుంటే అవి cache రేంజ్ కంటే బయట ఉంటాయి.",
    "కాబట్టి పన్నెండవ లైన్ లో x is y కి False వచ్చింది, అంటే వేర్వేరు మెమరీ స్థానాలు కేటాయించబడ్డాయి.",
    "పైథాన్ బ్యాక్‌గ్రౌండ్ లో అనవసరమైన ఆబ్జెక్ట్స్ ని గార్బేజ్ కలెక్షన్ ద్వారా ఆటోమేటిక్ గా క్లీన్ చేస్తుంది.",
    "ఈ మెమరీ బిహేవియర్ ప్రొఫెషనల్ కోడింగ్ కి ఎంతో ముఖ్యం!"
]

# Scene 5: Mutability vs Immutability (Core AI Concept) (c05)
scenes[4]["lines"] = [
    "ఇప్పుడు మరొక అత్యంత కీలకమైన concept నేర్చుకుందాం: Mutability vs Immutability.",
    "Mutable అంటే మార్చగలిగేది. Immutable అంటే ఒకసారి క్రియేట్ చేసిన తర్వాత మార్చలేనిది.",
    "Python లో int, float, str, tuple, మరియు bool అన్నీ Immutable objects.",
    "అంటే మీరు ఒక నంబర్ ని మార్చడానికి ప్రయత్నిస్తే, పాత నంబర్ మారదు, కొత్త నంబర్ క్రియేట్ అవుతుంది.",
    "దీన్ని విఎస్ కోడ్ లో immutability.py ఫైల్ లో లైవ్ గా చూద్దాం. మొదటి లైన్ లో # తో కామెంట్ రాశాం.",
    "రెండవ లైన్: score = 50 అని రాశాం. మూడవ లైన్ లో దాని initial memory id ని ప్రింట్ చేశాం.",
    "ఐదవ లైన్: score = score + 10 అని రాశాం. ఇప్పుడు స్కోర్ 60 అయింది.",
    "ఆరవ లైన్ లో id of score ప్రింట్ చేస్తే, మెమరీ address పూర్తిగా మారిపోయింది!",
    "అంటే పాత 50 అలాగే ఉంది, 60 కోసం కొత్త మెమరీ స్థానం క్రియేట్ అయింది. This is Immutability.",
    "ఇప్పుడు పదవ లైన్ చూడండి: tokens = [101, 2054] అనే List తీసుకున్నాం. Lists mutable objects.",
    "పన్నెండవ లైన్ లో tokens.append(3000) అని కొత్త ఎలిమెంట్ యాడ్ చేశాం.",
    "పదమూడవ లైన్ లో id ప్రింట్ చేస్తే, మెమరీ address ఏమాత్రం మారలేదు, అదే లిస్ట్ లోపల మార్పు జరిగింది!",
    "మనం రాసే ప్రోగ్రామ్ లో డేటా పొరపాటున ఎవరూ మార్చకుండా సురక్షితంగా ఉండటానికి Immutable డేటా టైప్స్ ఎంతో ఉపయోగపడతాయి.",
    "దీనివల్ల మన ప్రోగ్రామ్ లో ఎటువంటి గందరగోళం లేకుండా ఖచ్చితమైన సమాధానాలు వస్తాయి.",
    "Lists మరియు Dictionaries గురించి మనం రాబోయే వీడియోలలో మరింత లోతుగా నేర్చుకుంటాం.",
    "ఈ కాన్సెప్ట్ క్లియర్ అయితే, ఇప్పుడు Data Type Casting ఎలా చేయాలో చూద్దాం."
]

# Scene 6: Type Casting (c06)
scenes[5]["lines"] = [
    "Type Casting అంటే ఒక data type లో ఉన్న value ని మరొక data type లోకి మార్చడం.",
    "Python లో రెండు రకాల casting ఉన్నాయి: Implicit Type Casting మరియు Explicit Type Casting.",
    "Implicit casting అంటే Python స్వయంగా చేసే మార్పు. ఉదాహరణకు integer 10 కి float 2.5 ని కలిపితే, ఆన్సర్ 12.5 float గా వస్తుంది.",
    "Explicit casting అంటే ప్రోగ్రామర్ స్వయంగా int(), float(), str(), bool() functions వాడి మార్చడం.",
    "విఎస్ కోడ్ లో type_casting.py ఫైల్ ని గమనించండి. మొదటి లైన్ లో # కామెంట్ రాశాం.",
    "రెండవ లైన్: raw_input = '100' అనే స్ట్రింగ్ తీసుకున్నాం. స్ట్రింగ్స్ తో మ్యాథ్స్ చేయలేం.",
    "మూడవ లైన్: converted_int = int(raw_input) అని రాసి, స్ట్రింగ్ ని ఇంటిజర్ గా మార్చాం. టెర్మినల్ లో 100 class int అని వచ్చింది.",
    "ఏడవ మరియు ఎనిమిదవ లైన్ లో: lr_str = '0.0005' అనే స్ట్రింగ్ ని float(lr_str) తో దశాంశ సంఖ్యగా మార్చాం.",
    "ఇప్పుడు చాలా ఆసక్తికరమైన కాన్సెప్ట్: Truthy మరియు Falsy values.",
    "Python లో ప్రతి విలువని boolean True లేదా False గా మార్చవచ్చు.",
    "ఏడు విలువలను పైథాన్ Falsy గా పరిగణిస్తుంది: 0, 0.0, empty string, None, empty list, empty tuple, మరియు empty dict.",
    "పన్నెండవ లైన్: bool(0) కి False వచ్చింది. పదమూడవ లైన్: bool(42) కి True వచ్చింది, ఎందుకంటే అది నాన్-జీరో నంబర్.",
    "పద్నాలుగవ లైన్: bool of empty string కి False వచ్చింది. పదిహేనవ లైన్: bool of 'AI' కి True వచ్చింది, ఎందుకంటే అందులో టెక్స్ట్ ఉంది.",
    "కండిషనల్ స్టేట్‌మెంట్స్ రాసేటప్పుడు ఈ Truthy మరియు Falsy బిహేవియర్ చాలా ఉపయోగపడుతుంది.",
    "ఇప్పుడు Python లో ఉన్న వివిధ ఆపరేటర్స్ గురించి తెలుసుకుందాం.",
    "ఆపరేటర్స్ అంటే వేరియబుల్స్ పై లెక్కలు చేయడానికి వాడే సింబల్స్."
]

# Scene 7: Arithmetic Operators (c07)
scenes[6]["lines"] = [
    "Python Operators ని ప్రధానంగా 7 కేటగిరీలుగా విభజించవచ్చు.",
    "మొదటిది Arithmetic Operators: Addition, Subtraction, Multiplication, Division, Floor Division, Modulo, మరియు Exponentiation.",
    "ఇక్కడ Division లో రెండు రకాలు ఉన్నాయి, చాలామంది వీటిని కన్ఫ్యూజ్ అవుతారు.",
    "సింగిల్ స్లాష్ division ఎప్పుడూ float రిజల్ట్ ఇస్తుంది. లైక్ 10 / 2 చేస్తే 5.0 వస్తుంది.",
    "డబుల్ స్లాష్ floor division కేవలం పూర్ణాంకం లేదా integer మాత్రమే ఇస్తుంది. లైక్ 17 // 5 చేస్తే 3 వస్తుంది.",
    "పర్సంటేజ్ సింబల్ ని Modulo అంటాం, ఇది రిమైండర్ లేదా శేషాన్ని ఇస్తుంది. లైక్ 17 % 5 చేస్తే 2 వస్తుంది.",
    "డబుల్ స్టార్ సింబల్ Exponentiation, అంటే పవర్. లైక్ 17 ** 2 చేస్తే 289 వస్తుంది.",
    "ఇప్పుడు విఎస్ కోడ్ లో arithmetic.py ఫైల్ లో కోడ్ ని చూడండి. మొదటి లైన్ లో # కామెంట్ రాశాం.",
    "రెండవ మరియు మూడవ లైన్ లో: a = 17, b = 5 అని తీసుకున్నాం.",
    "ఐదవ లైన్ నుండి ఎనిమిదవ లైన్ వరకు ఈ అన్ని ఆపరేషన్స్ ని ప్రింట్ చేశాం. టెర్మినల్ లో 22, 3, 2, మరియు 289 అవుట్‌పుట్స్ వచ్చాయి.",
    "పదకొండవ లైన్: loss = 1.5. పన్నెండవ లైన్ లో loss -= 0.1 అని రాశాం. దీన్ని Augmented Assignment అంటారు.",
    "మనం ఒక కౌంటర్ లేదా స్కోర్ ని పదే పదే అప్‌డేట్ చేయాలనుకున్నప్పుడు, score = score + 1 బదులు score += 1 అని రాయడం చాలా ఈజీ మరియు క్లీన్ గా ఉంటుంది.",
    "టెర్మినల్ లో Updated loss: 1.4 అని పర్ఫెక్ట్ గా వచ్చింది.",
    "ప్లస్ ఈక్వల్స్, మైనస్ ఈక్వల్స్, ఇంటూ ఈక్వల్స్ లాంటి షార్ట్‌హ్యాండ్స్ కోడ్ ని చాలా వేగవంతం చేస్తాయి.",
    "ఇప్పుడు Comparison మరియు Identity ఆపరేటర్స్ గురించి చూద్దాం."
]

# Scene 8: Comparison & Identity (c08)
scenes[7]["lines"] = [
    "Comparison Operators రెండు values ని పోల్చి True లేదా False ని ఇస్తాయి.",
    "ఇందులో double equals, not equals, greater than, less than, greater than or equal to, less than or equal to ఉంటాయి.",
    "కానీ ఇక్కడ పైథాన్ లో అత్యంత ముఖ్యమైన ఇంటర్వ్యూ క్వశ్చన్: double equals మరియు is మధ్య తేడా ఏంటి?",
    "double equals operator రెండు variables లోని data values సమానమా కాదా అని చెక్ చేస్తుంది.",
    "కానీ is operator ఆ రెండు variables మెమరీ లో ఒకే address ని point చేస్తున్నాయా లేదా అని identity చెక్ చేస్తుంది.",
    "విఎస్ కోడ్ లో identity_check.py ఫైల్ లో ఈ తేడాని స్పష్టంగా చూద్దాం. మొదటి లైన్ లో # కామెంట్ రాశాం.",
    "రెండవ మరియు మూడవ లైన్: list_a = [1, 2, 3], list_b = [1, 2, 3] అని రెండు వేర్వేరు లిస్టులు క్రియేట్ చేశాం.",
    "ఐదవ లైన్: print('Value Equality:', list_a == list_b). టెర్మినల్ లో True వచ్చింది! ఎందుకంటే రెండింటి లోపల ఉన్న నంబర్స్ సేమ్.",
    "ఆరవ లైన్: print('Identity Match:', list_a is list_b). టెర్మినల్ లో False వచ్చింది!",
    "ఎందుకంటే అవి మెమరీ లో రెండు వేర్వేరు స్థానాల్లో ఉన్నాయి.",
    "తొమ్మిదవ లైన్ చూడండి: list_c = list_a అని రాశాం.",
    "పదవ లైన్: list_c is list_a కి True వచ్చింది, ఎందుకంటే list_c నేరుగా list_a ఉన్న మెమరీ స్థానానికే పాయింట్ చేస్తుంది.",
    "పదమూడవ లైన్: model_weights = None అని ఉన్నప్పుడు, ఎప్పుడూ model_weights is None అని is తోనే చెక్ చేయాలి.",
    "None ని చెక్ చేయడానికి double equals కాకుండా is వాడటమే పైథాన్ బెస్ట్ ప్రాక్టీస్.",
    "ఈ distinction మీకు క్లియర్ గా అర్థమైతే కోడింగ్ లో ఎప్పటికీ బగ్స్ రావు.",
    "ఇప్పుడు Logical మరియు Bitwise ఆపరేటర్స్ గురించి చూద్దాం."
]

# Scene 9: Logical & Bitwise (c09)
scenes[8]["lines"] = [
    "Logical Operators కండిషన్స్ ని కలపడానికి ఉపయోగపడతాయి. అవి: and, or, మరియు not.",
    "and operator: రెండు కండిషన్స్ True అయితేనే ఫైనల్ రిజల్ట్ True అవుతుంది.",
    "or operator: ఏదైనా ఒక్క కండిషన్ True అయినా రిజల్ట్ True అవుతుంది.",
    "not operator: True ని False గా, False ని True గా రివర్స్ చేస్తుంది.",
    "విఎస్ కోడ్ లో logical_bitwise.py ఫైల్ లో కోడ్ చూడండి. మొదటి లైన్ లో # కామెంట్ రాశాం.",
    "రెండవ మరియు మూడవ లైన్: has_gpu = True, is_quantized = False అని రాశాం.",
    "ఆరవ లైన్: can_run_fp16 = has_gpu and not is_quantized. ఏడవ లైన్ లో ప్రింట్ చేస్తే టెర్మినల్ లో True వచ్చింది.",
    "ఇప్పుడు Bitwise Operators అంటే ఏమిటి?",
    "బిట్‌వైజ్ అంటే కంప్యూటర్ యొక్క ప్రాథమిక భాష అయిన 0 మరియు 1 బైనరీ బిట్స్ పై నేరుగా చేసే కాలిక్యులేషన్స్.",
    "ఇందులో & (AND), | (OR), ^ (XOR), మరియు ~ (NOT) ఉంటాయి.",
    "పదవ మరియు పదకొండవ లైన్: mask_a = 5, mask_b = 3 అని తీసుకున్నాం. 5 అంటే బైనరీ లో 0101, 3 అంటే 0011.",
    "పదమూడవ లైన్: Bitwise AND 5 & 3 చేస్తే ఒకటి వచ్చింది. పద్నాలుగవ లైన్: Bitwise OR చేస్తే 7 వచ్చింది. పదిహేనవ లైన్: Bitwise XOR చేస్తే 6 వచ్చింది.",
    "కంప్యూటర్ అత్యంత వేగంగా డేటాని ఫిల్టర్ చేయాలన్నా, ఇమేజెస్ లో కొన్ని భాగాలను ప్రాసెస్ చేయాలన్నా బిట్‌వైజ్ లాజిక్ ఎంతో ఉపయోగపడుతుంది.",
    "ఇవి చాలా లో-లెవెల్ ఆపరేషన్స్ కాబట్టి కంప్యూటర్ లో మెరుపు వేగంతో రన్ అవుతాయి.",
    "ఈ కాన్సెప్ట్స్ అన్నీ అర్థమైతే, ఇప్పుడు ఒక సూపర్ ప్రాక్టికల్ ప్రాజెక్ట్ చేద్దాం!",
    "మనం నేర్చుకున్న Variables, Data Types, మరియు Operators తో ఒక లైవ్ మినీ ప్రాజెక్ట్ ని నిర్మిద్దాం!"
]

# Scene 10: Mini-Project (c10)
scenes[9]["lines"] = [
    "ఇప్పుడు మనం ఒక AI Prompt Token & Billing Calculator ని లైవ్ గా కోడ్ చేద్దాం.",
    "ఇక్కడ Tokens అంటే ఏమిటి? AI కంప్యూటర్ మనం ఇచ్చే ప్రశ్నలలోని పదాలను చిన్న చిన్న ముక్కలుగా కట్ చేసుకుంటుంది, ఆ ఒక్కో ముక్కనే టోకెన్ అంటారు.",
    "OpenAI లేదా Gemini లాంటి AI మోడల్స్ ని ఉపయోగించినప్పుడు ఈ టోకెన్స్ ఆధారంగానే బిల్లింగ్ జరుగుతుంది.",
    "విఎస్ కోడ్ లో token_calc.py ఫైల్ ఓపెన్ చేద్దాం. మొదటి లైన్ లో # కామెంట్ రాశాం.",
    "రెండవ లైన్: model_name = 'GPT-4o'. మూడవ లైన్: prompt_tokens = 1500. నాల్గవ లైన్: completion_tokens = 800.",
    "ఆరవ లైన్: total_tokens = prompt_tokens + completion_tokens. మొత్తం 2300 టోకెన్స్ అయ్యాయి.",
    "తొమ్మిదవ మరియు పదవ లైన్ లో పది లక్షల టోకెన్స్ కి రేట్స్ తీసుకుంటున్నాం: input_rate = 2.50 dollars, output_rate = 10.00 dollars.",
    "పన్నెండవ లైన్: input_cost = (prompt_tokens / 1_000_000) * input_rate.",
    "పదమూడవ లైన్: output_cost = (completion_tokens / 1_000_000) * output_rate.",
    "పద్నాలుగవ లైన్: total_cost = input_cost + output_cost.",
    "పదిహేడవ లైన్: has_discount = total_tokens > 2000. 2300 టోకెన్స్ 2000 కంటే ఎక్కువ కాబట్టి ఇది True అవుతుంది.",
    "పంతొమ్మిదవ లైన్: total_cost *= 0.90 అని Augmented assignment తో పది శాతం డిస్కౌంట్ తగ్గించాం.",
    "ఇరవై ఒకటవ లైన్ నుండి f-strings తో రిజల్ట్ ని ప్రింట్ చేశాం.",
    "కోడ్ రన్ చేయగానే టెర్మినల్ లో చూడండి:",
    "Model: GPT-4o, Total Tokens: 2300, Total Bill: 0.010575 dollars అని క్లియర్ గా బిల్లింగ్ బ్రేక్‌డౌన్ వచ్చింది!",
    "గమనించారా! Variables, Floats, Arithmetic, Augmented assignments, Booleans, Casting — అన్నీ single project లో perfectly integrate అయ్యాయి.",
    "ఇలా ప్రాక్టీస్ చేస్తే కోడింగ్ ఎంత సులభమో మీకే అర్థమవుతుంది!",
    "దిస్ ఈజ్ హౌ ప్రొఫెషనల్స్ కోడ్!"
]

with open("src/AICourseV3/script.te.json", "w", encoding="utf-8") as f:
    json.dump(scenes, f, ensure_ascii=False, indent=2)

print("Saved updated script.te.json for Video 3!")
