import json

clean_script = [
  {
    "id": "c01",
    "title": "Introduction and Recap",
    "lines": [
      "అందరికీ నమస్కారం! మన AI Engineer Course లోని Video 10 కి స్వాగతం.",
      "మన previous video లో Python Object-Oriented Programming (OOP) గురించి వివరంగా నేర్చుకున్నాం.",
      "Classes, Objects, ఇనిట్ కన్‌స్ట్రక్టర్, self, Methods, మరియు 4 Pillars of OOP అర్థం చేసుకున్నాం.",
      "అలాగే OOP తో కలిపి ఒక modular Student Management System mini-project కూడా build చేశాం.",
      "ఈ రోజు మనం Python లో మరో మూడు అత్యంత ముఖ్యమైన topics నేర్చుకోబోతున్నాం:",
      "ఒకటి, Python Modules. రెండు, Python Packages. మరియు మూడు, Python File Handling!",
      "ఈ concepts మన programs ని neat గా organize చేయడానికి, code ని reuse చేయడానికి, మరియు data ని permanently store చేయడానికి చాలా అవసరం!"
    ]
  },
  {
    "id": "c02",
    "title": "What is a Module?",
    "lines": [
      "ముందుగా, అసలు Module అంటే ఏంటో అర్థం చేసుకుందాం.",
      "Module అంటే ఇంకేమీ కాదు, variables, functions, మరియు classes ని కలిగి ఉండి, వేరే files లో reuse చేసుకోగల ఒక సాధారణ Python file!",
      "ఒక పెద్ద real-world application build చేసేటప్పుడు, మొత్తం code ని ఒకే file లో రాయడం చాలా కష్టమవుతుంది.",
      "అలా కాకుండా, code ని చిన్న చిన్న modules గా divide చేస్తాం.",
      "ఉదాహరణకు calculator.py లో calculation functions, student.py లో student logic, మరియు main.py లో main execution ఉంచుతాం.",
      "ఇలా ప్రతి Python file కూడా ఒక reusable Module గా పనిచేస్తుంది!"
    ]
  },
  {
    "id": "c03",
    "title": "Importing Built-in Modules",
    "lines": [
      "Python మనకు ముందుగానే చాలా built-in ready-made modules ని provide చేస్తుంది.",
      "మనం ప్రతిదాన్ని మొదటి నుండి రాయాల్సిన అవసరం లేకుండా, import చేసుకుని వాడుకోవచ్చు.",
      "ముందుగా math module ని చూద్దాం. math_example.py file లో import math అని రాస్తున్నాం.",
      "ప్రింట్ ఆఫ్ math dot sqrt 25, print of math dot factorial 5, print of math dot pi అని call చేస్తే 5.0, 120, మరియు pi value print అవుతాయి.",
      "ఇక్కడ math dot sqrt లాగా module name తర్వాత dot పెట్టి function ని access చేస్తాం.",
      "ఇప్పుడు ఇంకొక useful module చూద్దాం: random module!",
      "random_example.py లో import random అని రాసి, random dot randint 1 comma 10 అని రాస్తే 1 నుండి 10 మధ్య ఒక random integer వస్తుంది.",
      "అలాగే random dot choice function ద్వారా list లోని ఒక item ని randomly select చేయవచ్చు.",
      "Calculations కోసం math module, simulations మరియు random selection కోసం random module చాలా ఉపయోగపడతాయి!"
    ]
  },
  {
    "id": "c04",
    "title": "Different Ways to Import Modules",
    "lines": [
      "Python లో modules ని import చేయడానికి మూడు ముఖ్యమైన పద్ధతులు ఉన్నాయి.",
      "మొదటి పద్ధతి: import math — ఇది complete module ని import చేస్తుంది, మనం math dot sqrt 36 అని module name తో call చేస్తాం.",
      "రెండో పద్ధతి: from math import sqrt — ఇది కేవలం అవసరమైన specific function ని మాత్రమే import చేస్తుంది. నేరుగా sqrt of 36 అని రాస్తే సరిపోతుంది.",
      "మూడో పద్ధతి: import math as m — ఇందులో m అనేది alias లేదా short nickname. m dot sqrt 36 అని సులభంగా రాసుకోవచ్చు.",
      "ఈ మూడు పద్ధతులను గుర్తుంచుకోండి, program design ని బట్టి సరైన import style ని ఎంచుకోవచ్చు!"
    ]
  },
  {
    "id": "c05",
    "title": "Creating Our Own Module",
    "lines": [
      "ఇప్పటివరకు Python ఇచ్చిన built-in modules చూశాం కదా. ఇప్పుడు మన స్వంత Custom Module ని create చేద్దాం!",
      "ఒక folder లో calculator.py మరియు main.py అని రెండు files తీసుకుందాం.",
      "calculator.py లో add, subtract, multiply, మరియు divide అని నాలుగు functions రాసి save చేద్దాం.",
      "ఇప్పుడు main.py లో import calculator అని రాసి, calculator dot add 10 20, calculator dot multiply 5 4 అని call చేద్దాం.",
      "terminal లో python main.py run చేస్తే 30, 10, 20, 4.0 అని చక్కగా execute అయ్యాయి!",
      "గమనించారా! main.py లో మనం ఆ functions ని మళ్ళీ రాయలేదు, calculator module నుండి నేరుగా reuse చేసుకున్నాం. ఇదే Code Reusability!"
    ]
  },
  {
    "id": "c06",
    "title": "What is a Python Package?",
    "lines": [
      "ఇప్పుడు Packages గురించి తెలుసుకుందాం.",
      "Package అంటే related Python modules ని ఒక directory లేదా folder లో organize చేసే ఒక పద్ధతి.",
      "ఒక పెద్ద project లో student details, marks, attendance లాంటి multiple modules ని ఒక package folder లో పెడతాం.",
      "ఆ folder లో init.py అనే special file పెడితే, Python దాన్ని ఒక Package గా గుర్తిస్తుంది.",
      "VS Code లో mypackage అనే folder create చేసి, అందులో init.py, message.py, calculation.py రాద్దాం.",
      "main.py లో from mypackage dot message import greet, from mypackage dot calculation import add అని import చేసుకోవచ్చు.",
      "run చేస్తే Welcome to Python Packages, Addition: 30 అని print అయింది.",
      "తేడా గుర్తుంచుకోండి: Module అంటే ఒక single .py file, Package అంటే related modules ఉన్న ఒక directory!"
    ]
  },
  {
    "id": "c07",
    "title": "What is File Handling?",
    "lines": [
      "ఇప్పుడు మన మూడో ముఖ్యమైన topic: File Handling!",
      "ఇప్పటివరకు మనం data ని variables లో store చేశాం. కానీ program run అవ్వడం అయిపోగానే ఆ data memory నుండి delete అయిపోతుంది.",
      "ఉదాహరణకు user enter చేసిన name మరియు marks రేపు కూడా కావాలంటే, వాటిని permanent గా save చేయాలి.",
      "అందుకే File Handling అవసరం! File handling అంటే Python ద్వారా files ని create చేయడం, read చేయడం, write చేయడం, మరియు update చేయడం.",
      "Python లో files తో పనిచేయడానికి open function ని ఉపయోగిస్తాం."
    ]
  },
  {
    "id": "c08",
    "title": "Opening and Writing Files",
    "lines": [
      "ముందుగా ఒక text file ని create చేసి, అందులో data ఎలా రాయాలో చూద్దాం.",
      "write_file.py file లో file equals open of student.txt in write mode అని రాస్తున్నాం.",
      "ఇక్కడ w అంటే write mode. File లేకపోతే Python కొత్తగా create చేస్తుంది, ఒకవేళ file ఉంటే పాత data ని replace చేస్తుంది.",
      "file dot write of Name, file dot write of Course అని data రాసి, చివరగా file dot close చేస్తున్నాం.",
      "run చేస్తే File created successfully అని వచ్చింది, మరియు student.txt లో data successfully save అయింది!",
      "file తో పని పూర్తయ్యాక close చేయడం చాలా ముఖ్యం."
    ]
  },
  {
    "id": "c09",
    "title": "Reading Files & File Modes",
    "lines": [
      "ఇప్పుడు student.txt లో save చేసిన data ని ఎలా చదవాలో చూద్దాం.",
      "read_file.py లో file equals open of student.txt in read mode అని రాసి, data equals file dot read, print of data, file dot close అని రాద్దాం.",
      "ఇక్కడ r అంటే read mode. ఇది file లోని data ని చదివి screen పై చూపిస్తుంది.",
      "అలాగే for line in file అని రాసి ఒక్కొక్క line ని కూడా loop ద్వారా చదువుకోవచ్చు.",
      "ఇప్పుడు ముఖ్యమైన File Modes అర్థం చేసుకుందాం: r అంటే Read, w అంటే Write, a అంటే Append, మరియు x అంటే Create new file.",
      "append_file.py లో a mode తో file dot write of Year రాస్తే, పాత data పోకుండా చివర కొత్త line add అవుతుంది!"
    ]
  },
  {
    "id": "c10",
    "title": "The Better Way: Using with open()",
    "lines": [
      "ఇప్పటివరకు మనం file dot close ని manually రాశాం. ఒకవేళ మధ్యలో error వస్తే file close అవ్వకుండా ఉండిపోయే ప్రమాదం ఉంది.",
      "అందుకే Python మనకు ఒక professional and safe method అందిస్తుంది: with open context manager!",
      "with open of student.txt as file అని రాసి, data equals file dot read, print of data అని రాస్తే సరిపోతుంది.",
      "ఇందులో మనం file dot close రాయాల్సిన పనే లేదు! Block పూర్తి కాగానే Python automatically file ని safely close చేస్తుంది.",
      "real-world projects లో ఎప్పుడూ with open వాడడమే best practice!"
    ]
  },
  {
    "id": "c11",
    "title": "Mini-Project: Student Info Saver",
    "lines": [
      "ఇప్పుడు మనం నేర్చుకున్న File Handling concepts తో ఒక complete Student Information Saver mini-project ని build చేద్దాం!",
      "మన program: user నుండి name, course, year input తీసుకుంటుంది, student_info.txt file లో save చేస్తుంది, మరియు తిరిగి చదివి display చేస్తుంది.",
      "student_saver.py లో input తీసుకుని, with open of student_info.txt లో lines ని write చేస్తున్నాం.",
      "తర్వాత with open of student_info.txt read mode తో data read చేసి screen పై చక్కగా print చేస్తున్నాం.",
      "terminal లో Chaitanya, CSE, Third Year enter చేస్తే: Information saved successfully, మరియు Student Details display అయ్యాయి!",
      "program close చేసినా కూడా data student_info.txt లో శాశ్వతంగా భద్రంగా ఉంటుంది. ఇదే real-world data storage!"
    ]
  },
  {
    "id": "c12",
    "title": "Common Mistakes",
    "lines": [
      "వీడియో ముగించే ముందు, మనం code రాసేటప్పుడు సాధారణంగా చేసే 4 common mistakes చూద్దాం.",
      "Mistake 1: Incorrect file location — file సరైన project folder లో ఉందో లేదో check చేసుకోకపోవడం.",
      "Mistake 2: Manually open చేసిన file ని close చేయడం మర్చిపోవడం. ఎప్పుడూ with open వాడండి!",
      "Mistake 3: w mode మరియు a mode మధ్య confuse అవ్వడం. పాత data ఉంచాలంటే a append mode వాడాలి.",
      "Mistake 4: Module ని wrong path నుండి import చేయడం. Project directory structure సరిగ్గా ఉండేలా చూసుకోండి."
    ]
  },
  {
    "id": "c13",
    "title": "Summary and Homework",
    "lines": [
      "ఈ రోజు మనం Modules, Packages, మరియు File Handling గురించి చాలా practical concepts నేర్చుకున్నాం.",
      "Built-in modules, custom modules, packages, file modes, with open, మరియు Student Saver project!",
      "ఇప్పుడు మీకు 5 Homework Tasks ఇస్తున్నాను:",
      "Task 1: Calculator module — calculator.py create చేసి main.py లో import చేయండి.",
      "Task 2: Random numbers — 1 నుండి 100 మధ్య 5 random numbers generate చేయండి.",
      "Task 3: Notes Application — user note ని notes.txt లో save చేసే program.",
      "Task 4: Read Notes — notes.txt లోని data ని చదివి display చేసే program.",
      "Task 5: Student Records — append mode తో students.txt లో multiple records add చేసే program.",
      "స్వంతంగా code రాసి practice చేయండి!"
    ]
  },
  {
    "id": "c14",
    "title": "Outro and Next Video",
    "lines": [
      "Great job everyone! మీరు Modules, Packages, మరియు File Handling ని successfully master చేశారు!",
      "మన తర్వాతి Video 11 లో: Python Exception Handling నేర్చుకోబోతున్నాం.",
      "try, except, else, finally, మరియు raise ద్వారా programs crash అవ్వకుండా errors ని ఎలా handle చేయాలో చూద్దాం.",
      "Keep practicing, keep learning! Next video లో మళ్ళీ కలుద్దాం!"
    ]
  }
]

with open("src/AICourseV10/script.te.json", "w", encoding="utf-8") as f:
    json.dump(clean_script, f, ensure_ascii=False, indent=2)

print("Saved clean script to src/AICourseV10/script.te.json successfully!")
