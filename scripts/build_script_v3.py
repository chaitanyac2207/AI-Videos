# -*- coding: utf-8 -*-
"""
Generates src/AICourseV3/script.te.json and src/AICourseV3/script.ts
for VIDEO 3 - AI JOBS: ROLES, SKILLS AND AN HONEST JOB PICTURE
(Master Prompt Pack v4, 2 Dec 2026: 48 Section 7 scenes / 125 steps + Scene 49 Next Video 4 intro = 49 scenes, 127 steps).
Each step speaks once in clean, natural Telugu+English without repeating the same sentence twice in English then Telugu.
Zero code, zero timers.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JSON_OUT = os.path.join(ROOT, "src", "AICourseV3", "script.te.json")
TS_OUT = os.path.join(ROOT, "src", "AICourseV3", "script.ts")

ACCENT_BY_CHAPTER = {
    "Chapter 1 - Welcome and warm-up": "#1D4ED8",
    "Chapter 2 - Idea 1: The roles": "#0F766E",
    "Chapter 3 - Idea 2: The skills employers ask for": "#1D4ED8",
    "Chapter 4 - Idea 3: The honest job picture": "#6D28D9",
    "Chapter 5 - Idea 4: What you can do": "#B45309",
    "Chapter 6 - Putting it together": "#15803D",
}

SCENES = [
    # Chapter 1 - Welcome and warm-up
    {
        "id": "s01",
        "sceneNo": 1,
        "chapter": "Chapter 1 - Welcome and warm-up",
        "kind": "EXPLAIN",
        "title": "Welcome",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 01.1",
                "type": "STEP",
                "show": "Video 3: AI jobs and an honest picture",
                "say": "నమస్కారం! Video three కి welcome. ఈ రోజు AI jobs గురించి నిజాయితీగా చూద్దాం.",
            },
            {
                "label": "STEP 01.2",
                "type": "STEP",
                "show": "Four ideas: roles, skills, numbers, actions",
                "say": "ఈ రోజు roles, skills, real numbers, మరియు మనం ఏం చేయాలో: ఈ four విషయాలు నేర్చుకుందాం.",
            },
            {
                "label": "STEP 01.3",
                "type": "STEP",
                "show": "No code and no install today",
                "say": "ఈ రోజు కూడా code లేదు, ఏమీ install చేయక్కర్లేదు.",
            },
        ],
        "check": "I know what today's video is about.",
    },
    {
        "id": "s02",
        "sceneNo": 2,
        "chapter": "Chapter 1 - Welcome and warm-up",
        "kind": "EXPLAIN",
        "title": "Why this video",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 02.1",
                "type": "STEP",
                "show": "Many people worry about AI and jobs",
                "say": "చాలా మంది AI వల్ల jobs గురించి చాలా worry అవుతుంటారు.",
            },
            {
                "label": "STEP 02.2",
                "type": "STEP",
                "show": "We use real numbers with sources",
                "say": "కానీ మనం real numbers తో మాట్లాడదాం, ప్రతి number కి source మరియు date చెప్తాను.",
            },
            {
                "label": "STEP 02.3",
                "type": "STEP",
                "show": "No hype and no promises",
                "say": "ఇక్కడ ఎలాంటి hype లేదు, తప్పుడు promises లేవు.",
            },
        ],
        "check": "I know this video is honest, not hype.",
    },
    {
        "id": "s03",
        "sceneNo": 3,
        "chapter": "Chapter 1 - Welcome and warm-up",
        "kind": "TRY IT",
        "title": "Warm-up 1",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 03.1",
                "type": "QUESTION",
                "show": "What is machine learning?",
                "say": "Video two లో నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Machine learning అంటే ఏంటి?",
            },
            {
                "label": "ANSWER 03.2",
                "type": "ANSWER",
                "show": "Learning patterns from examples.",
                "say": "Answer: పాత examples నుండి patterns నేర్చుకోవడం.",
            },
        ],
        "check": "",
    },
    {
        "id": "s04",
        "sceneNo": 4,
        "chapter": "Chapter 1 - Welcome and warm-up",
        "kind": "TRY IT",
        "title": "Warm-up 2",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 04.1",
                "type": "QUESTION",
                "show": "Rules or learning? Check a PIN has four digits.",
                "say": "Question two. ఇక్కడ pause చేసి చెప్పండి. PIN లో four digits ఉన్నాయా check చేయడానికి rules వాడాలా, learning వాడాలా?",
            },
            {
                "label": "ANSWER 04.2",
                "type": "ANSWER",
                "show": "Rules: the task is clear and exact.",
                "say": "Answer: Rules, ఎందుకంటే ఈ task చాలా clear గా, exact గా ఉంది.",
            },
        ],
        "check": "",
    },
    {
        "id": "s05",
        "sceneNo": 5,
        "chapter": "Chapter 1 - Welcome and warm-up",
        "kind": "TRY IT",
        "title": "Warm-up 3",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 05.1",
                "type": "QUESTION",
                "show": "Name the three circles from Video 2",
                "say": "Question three. ఇక్కడ pause చేసి చెప్పండి. Video two లో మూడు circles ఏంటి?",
            },
            {
                "label": "ANSWER 05.2",
                "type": "ANSWER",
                "show": "AI, machine learning, deep learning.",
                "say": "Answer: పెద్ద circle AI, దాని లోపల machine learning, ఆ లోపల deep learning.",
            },
        ],
        "check": "",
    },

    # Chapter 2 - Idea 1: The roles
    {
        "id": "s06",
        "sceneNo": 6,
        "chapter": "Chapter 2 - Idea 1: The roles",
        "kind": "EXPLAIN",
        "title": "Why: many job titles",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 06.1",
                "type": "STEP",
                "show": "There are many job titles",
                "say": "ఈ AI field లో చాలా రకాల job titles ఉన్నాయి.",
            },
            {
                "label": "STEP 06.2",
                "type": "STEP",
                "show": "The same title can mean different work",
                "say": "ఒకే title ఉన్నా, company ని బట్టి చేసే పని మారొచ్చు.",
            },
            {
                "label": "STEP 06.3",
                "type": "STEP",
                "show": "So we learn the common roles first",
                "say": "అందుకే ముందుగా అందరికీ ఉండే common roles ఏంటో నేర్చుకుందాం.",
            },
        ],
        "check": "I know titles can differ.",
    },
    {
        "id": "s07",
        "sceneNo": 7,
        "chapter": "Chapter 2 - Idea 1: The roles",
        "kind": "EXPLAIN",
        "title": "Role 1: data analyst",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 07.1",
                "type": "STEP",
                "show": "Data analyst: answers what happened and why",
                "say": "Data analyst అంటే గతంలో ఏం జరిగింది, ఎందుకు జరిగింది అనే ప్రశ్నలకు సమాధానం చెప్పేవారు.",
            },
            {
                "label": "STEP 07.2",
                "type": "STEP",
                "show": "Uses SQL, spreadsheets and charts",
                "say": "వీళ్ళు database నుండి data అడిగే SQL language, spreadsheets, మరియు charts వాడతారు.",
            },
            {
                "label": "STEP 07.3",
                "type": "STEP",
                "show": "Example: a weekly sales report",
                "say": "ఉదాహరణకి, ఒక shop కోసం weekly sales report తయారు చేయడం.",
            },
        ],
        "check": "I can describe a data analyst.",
    },
    {
        "id": "s08",
        "sceneNo": 8,
        "chapter": "Chapter 2 - Idea 1: The roles",
        "kind": "EXPLAIN",
        "title": "Role 2: data scientist",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 08.1",
                "type": "STEP",
                "show": "Data scientist: finds patterns and tests ideas",
                "say": "Data scientist data లోని కొత్త patterns కనుక్కొని, వాటిపై experiments మరియు ideas ని test చేస్తారు.",
            },
            {
                "label": "STEP 08.2",
                "type": "STEP",
                "show": "Uses statistics and machine learning",
                "say": "వీళ్ళు statistics మరియు machine learning వాడతారు.",
            },
            {
                "label": "STEP 08.3",
                "type": "STEP",
                "show": "Example: predicting which customers may leave",
                "say": "ఉదాహరణకి, ఏ customers ఈ service వదిలి వెళ్ళవచ్చో ముందుగానే predict చేయడం.",
            },
        ],
        "check": "I can describe a data scientist.",
    },
    {
        "id": "s09",
        "sceneNo": 9,
        "chapter": "Chapter 2 - Idea 1: The roles",
        "kind": "EXPLAIN",
        "title": "Role 3: machine learning engineer",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 09.1",
                "type": "STEP",
                "show": "ML engineer: builds and runs ML systems",
                "say": "Machine learning engineer ML systems ని build చేసి, అవి రోజూ సరిగ్గా నడిచేలా చూస్తారు.",
            },
            {
                "label": "STEP 09.2",
                "type": "STEP",
                "show": "Needs strong programming skills",
                "say": "ఈ role కి strong programming skills చాలా అవసరం.",
            },
            {
                "label": "STEP 09.3",
                "type": "STEP",
                "show": "Example: a model that serves a website",
                "say": "ఉదాహరణకి, ఒక website లో రోజంతా live గా పనిచేసే ML model.",
            },
        ],
        "check": "I can describe an ML engineer.",
    },
    {
        "id": "s10",
        "sceneNo": 10,
        "chapter": "Chapter 2 - Idea 1: The roles",
        "kind": "EXPLAIN",
        "title": "Role 4: AI engineer",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 10.1",
                "type": "STEP",
                "show": "AI engineer: builds AI products",
                "say": "AI engineer ఎక్కువగా language models సహాయంతో AI వాడే products ని build చేస్తారు.",
            },
            {
                "label": "STEP 10.2",
                "type": "STEP",
                "show": "Connects models to data and tools",
                "say": "వీళ్ళు ఆ model ని company data తో, ఇతర tools తో connect చేసి జాగ్రత్తగా test చేస్తారు.",
            },
            {
                "label": "STEP 10.3",
                "type": "STEP",
                "show": "Example: a document question-answering assistant",
                "say": "ఉదాహరణకి, మీ documents చదివి questions కి answer చెప్పే AI assistant.",
            },
        ],
        "check": "I can describe an AI engineer.",
    },
    {
        "id": "s11",
        "sceneNo": 11,
        "chapter": "Chapter 2 - Idea 1: The roles",
        "kind": "EXPLAIN",
        "title": "Other titles you may see",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 11.1",
                "type": "STEP",
                "show": "Prompt engineer, AI operations, AI testing",
                "say": "Fresher postings లో prompt engineer, AI operations, AI testing లాంటి titles కూడా కనిపిస్తాయి.",
            },
            {
                "label": "STEP 11.2",
                "type": "STEP",
                "show": "Fresher: a new candidate with no job experience",
                "say": "Fresher అంటే ఇంతకుముందు job experience లేని కొత్త candidate.",
            },
            {
                "label": "STEP 11.3",
                "type": "STEP",
                "show": "Posting: the job advertisement",
                "say": "Posting అంటే company ఇచ్చే job advertisement.",
            },
        ],
        "check": "I know three more titles and two new words.",
    },
    {
        "id": "s12",
        "sceneNo": 12,
        "chapter": "Chapter 2 - Idea 1: The roles",
        "kind": "EXPLAIN",
        "title": "Titles differ by company",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 12.1",
                "type": "STEP",
                "show": "Read the tasks, not only the title",
                "say": "Job కోసం ఎప్పుడూ title మాత్రమే చూడకుండా, లోపల రాసిన tasks చదవండి.",
            },
            {
                "label": "STEP 12.2",
                "type": "STEP",
                "show": "Two companies may use the same title",
                "say": "రెండు వేర్వేరు companies ఒకే title ని వేర్వేరు పనులకు వాడొచ్చు.",
            },
            {
                "label": "STEP 12.3",
                "type": "STEP",
                "show": "Different titles may mean similar work",
                "say": "అలాగే వేర్వేరు titles ఉన్నా, లోపల ఒకే రకమైన పని ఉండొచ్చు.",
            },
        ],
        "check": "I know to read the tasks.",
    },
    {
        "id": "s13",
        "sceneNo": 13,
        "chapter": "Chapter 2 - Idea 1: The roles",
        "kind": "TRY IT",
        "title": "Try it: which role?",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 13.1",
                "type": "QUESTION",
                "show": "Who answers what happened and why, using SQL and charts?",
                "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. SQL, charts వాడి, ఏం జరిగింది, ఎందుకు జరిగింది అని చెప్పే role ఏది?",
            },
            {
                "label": "ANSWER 13.2",
                "type": "ANSWER",
                "show": "The data analyst.",
                "say": "Answer: data analyst.",
            },
        ],
        "check": "",
    },
    {
        "id": "s14",
        "sceneNo": 14,
        "chapter": "Chapter 2 - Idea 1: The roles",
        "kind": "TRY IT",
        "title": "Try it: document assistant",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 14.1",
                "type": "QUESTION",
                "show": "Which role builds a document question-answering assistant?",
                "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Documents నుండి answers చెప్పే assistant ని ఏ role build చేస్తుంది?",
            },
            {
                "label": "ANSWER 14.2",
                "type": "ANSWER",
                "show": "The AI engineer.",
                "say": "Answer: AI engineer.",
            },
        ],
        "check": "",
    },
    {
        "id": "s15",
        "sceneNo": 15,
        "chapter": "Chapter 2 - Idea 1: The roles",
        "kind": "RECAP",
        "title": "Recap: roles",
        "diagram": "roles_map",
        "steps": [
            {
                "label": "STEP 15.1",
                "type": "STEP",
                "show": "Four roles: analyst, scientist, ML engineer, AI engineer",
                "say": "Recap: Data analyst ఏం జరిగిందో చెప్తారు, data scientist patterns కనుక్కుంటారు, ML engineer systems నడుపుతారు, AI engineer products build చేస్తారు.",
            },
        ],
        "check": "I can name the four roles.",
    },

    # Chapter 3 - Idea 2: The skills employers ask for
    {
        "id": "s16",
        "sceneNo": 16,
        "chapter": "Chapter 3 - Idea 2: The skills employers ask for",
        "kind": "EXPLAIN",
        "title": "Skills (1): Python and SQL",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 16.1",
                "type": "STEP",
                "show": "Python: a language for writing programs",
                "say": "Python అంటే programs రాయడానికి వాడే language.",
            },
            {
                "label": "STEP 16.2",
                "type": "STEP",
                "show": "SQL: a language to ask a database",
                "say": "SQL అంటే database నుండి కావాల్సిన data ని అడిగే language.",
            },
            {
                "label": "STEP 16.3",
                "type": "STEP",
                "show": "Both are asked in many postings",
                "say": "చాలా job postings లో ఈ రెండూ తప్పనిసరిగా అడుగుతారు.",
            },
        ],
        "check": "I know Python and SQL are often asked.",
    },
    {
        "id": "s17",
        "sceneNo": 17,
        "chapter": "Chapter 3 - Idea 2: The skills employers ask for",
        "kind": "EXPLAIN",
        "title": "Skills (2): ML and LLM apps",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 17.1",
                "type": "STEP",
                "show": "Machine learning basics",
                "say": "Machine learning basics: model examples నుండి ఎలా నేర్చుకుంటుందో తెలియాలి.",
            },
            {
                "label": "STEP 17.2",
                "type": "STEP",
                "show": "LLM apps: software that uses language models",
                "say": "LLM applications అంటే chatbots లాంటి language models వాడే software.",
            },
            {
                "label": "STEP 17.3",
                "type": "STEP",
                "show": "Testing and checking AI",
                "say": "అలాగే తయారు చేసిన AI ని జాగ్రత్తగా test చేయడం మరియు check చేయడం.",
            },
        ],
        "check": "I can name four skills.",
    },
    {
        "id": "s18",
        "sceneNo": 18,
        "chapter": "Chapter 3 - Idea 2: The skills employers ask for",
        "kind": "EXPLAIN",
        "title": "Fact 1: Python in US postings",
        "diagram": "us_stats",
        "steps": [
            {
                "label": "STEP 18.1",
                "type": "STEP",
                "show": "US AI job posts, 2025: Python was top skill",
                "say": "America లో twenty twenty five సంవత్సరపు AI job postings లో Python అత్యధికంగా అడిగిన specialised skill.",
            },
            {
                "label": "STEP 18.2",
                "type": "STEP",
                "show": "258,674 postings asked for Python",
                "say": "మొత్తం two hundred fifty eight thousand, six hundred seventy four postings Python ని అడిగాయి.",
            },
            {
                "label": "STEP 18.3",
                "type": "STEP",
                "show": "Source: Lightcast data, Stanford AI Index 2026 (April 2026)",
                "say": "Source: April twenty twenty six లో ప్రచురించిన Stanford AI Index లోని Lightcast data.",
            },
        ],
        "check": "I know this fact, its source and its date.",
    },
    {
        "id": "s19",
        "sceneNo": 19,
        "chapter": "Chapter 3 - Idea 2: The skills employers ask for",
        "kind": "EXPLAIN",
        "title": "Fact 2: AI skills in all postings",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 19.1",
                "type": "STEP",
                "show": "AI skills: about 2.5% of all US postings",
                "say": "అన్ని US job postings లో సుమారు two point five percent postings లో AI skills అడిగారు.",
            },
            {
                "label": "STEP 19.2",
                "type": "STEP",
                "show": "That share rose 55% in one year",
                "say": "ఒక్క సంవత్సరంలోనే ఆ వాటా fifty five percent పెరిగింది.",
            },
            {
                "label": "STEP 19.3",
                "type": "STEP",
                "show": "This is US data, not India",
                "say": "గుర్తుంచుకోండి, ఇది US data మాత్రమే, India ది కాదు.",
            },
        ],
        "check": "I know this is US data.",
    },
    {
        "id": "s20",
        "sceneNo": 20,
        "chapter": "Chapter 3 - Idea 2: The skills employers ask for",
        "kind": "EXPLAIN",
        "title": "How to read numbers",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 20.1",
                "type": "STEP",
                "show": "Different reports use different methods",
                "say": "వేర్వేరు reports వేర్వేరు పద్ధతులను వాడి లెక్కిస్తాయి.",
            },
            {
                "label": "STEP 20.2",
                "type": "STEP",
                "show": "A report is not a promise",
                "say": "ఏ report కూడా మీకు ఉద్యోగం వస్తుందని promise కాదు.",
            },
            {
                "label": "STEP 20.3",
                "type": "STEP",
                "show": "Always check the source and the date",
                "say": "ఏ number చూసినా ఎప్పుడూ దాని source మరియు date ని check చేయండి.",
            },
        ],
        "check": "I know how to read a number carefully.",
    },
    {
        "id": "s21",
        "sceneNo": 21,
        "chapter": "Chapter 3 - Idea 2: The skills employers ask for",
        "kind": "TRY IT",
        "title": "Try it: why the source?",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 21.1",
                "type": "QUESTION",
                "show": "Why do we say the source and date of a number?",
                "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Number కి source, date ఎందుకు చెప్తాం?",
            },
            {
                "label": "ANSWER 21.2",
                "type": "ANSWER",
                "show": "So you can check it, and see how old it is.",
                "say": "Answer: మీరే స్వయంగా check చేయడానికి, మరియు ఆ data ఎంత పాతదో తెలియడానికి.",
            },
        ],
        "check": "",
    },
    {
        "id": "s22",
        "sceneNo": 22,
        "chapter": "Chapter 3 - Idea 2: The skills employers ask for",
        "kind": "TRY IT",
        "title": "Try it: US or India",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 22.1",
                "type": "QUESTION",
                "show": "The Lightcast numbers: US or India?",
                "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Lightcast numbers US వా, India వా?",
            },
            {
                "label": "ANSWER 22.2",
                "type": "ANSWER",
                "show": "US job postings.",
                "say": "Answer: అవి US job postings కి సంబంధించిన numbers.",
            },
        ],
        "check": "",
    },
    {
        "id": "s23",
        "sceneNo": 23,
        "chapter": "Chapter 3 - Idea 2: The skills employers ask for",
        "kind": "RECAP",
        "title": "Recap: skills",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 23.1",
                "type": "STEP",
                "show": "Python, SQL, ML basics, LLM apps",
                "say": "Recap: Employers ఎక్కువగా Python, SQL, machine learning basics, మరియు language model applications అడుగుతారు.",
            },
        ],
        "check": "I can name four skills.",
    },

    # Chapter 4 - Idea 3: The honest job picture
    {
        "id": "s24",
        "sceneNo": 24,
        "chapter": "Chapter 4 - Idea 3: The honest job picture",
        "kind": "EXPLAIN",
        "title": "Fact 3: fresher hiring in India",
        "diagram": "india_fresher",
        "steps": [
            {
                "label": "STEP 24.1",
                "type": "STEP",
                "show": "Fresher hiring fell about 10% in a year",
                "say": "India లో July twenty twenty six వరకు ఉన్న ఏడాదిలో మొత్తం fresher hiring సుమారు ten percent తగ్గింది.",
            },
            {
                "label": "STEP 24.2",
                "type": "STEP",
                "show": "AI-led roles rose from about 1% to about 4%",
                "say": "కానీ అదే సమయంలో fresher postings లో AI-led roles వాటా one percent నుండి four percent కి పెరిగింది.",
            },
            {
                "label": "STEP 24.3",
                "type": "STEP",
                "show": "Source: foundit tracker, via Masai School",
                "say": "Source: Masai School ప్రస్తావించిన foundit tracker data.",
            },
        ],
        "check": "I know the fresher hiring numbers and their source.",
    },
    {
        "id": "s25",
        "sceneNo": 25,
        "chapter": "Chapter 4 - Idea 3: The honest job picture",
        "kind": "EXPLAIN",
        "title": "Which AI-led fresher roles?",
        "diagram": "ai_led_split",
        "steps": [
            {
                "label": "STEP 25.1",
                "type": "STEP",
                "show": "AI/ML Engineer: about 28% of AI-led posts",
                "say": "AI-led fresher postings లో AI, ML engineer roles సుమారు twenty eight percent ఉన్నాయి.",
            },
            {
                "label": "STEP 25.2",
                "type": "STEP",
                "show": "Data Analyst: about 24%",
                "say": "Data analyst roles సుమారు twenty four percent ఉన్నాయి.",
            },
            {
                "label": "STEP 25.3",
                "type": "STEP",
                "show": "Prompt Engineer: about 12%",
                "say": "Prompt engineer roles సుమారు twelve percent ఉన్నాయి.",
            },
        ],
        "check": "I know the three biggest groups.",
    },
    {
        "id": "s26",
        "sceneNo": 26,
        "chapter": "Chapter 4 - Idea 3: The honest job picture",
        "kind": "EXPLAIN",
        "title": "Contracts and pay",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 26.1",
                "type": "STEP",
                "show": "Almost one third were internships, contracts or projects",
                "say": "Entry level openings లో దాదాపు one third internships, contracts లేదా project work గా ఉన్నాయి.",
            },
            {
                "label": "STEP 26.2",
                "type": "STEP",
                "show": "About two thirds paid under 5 lakh rupees a year",
                "say": "సుమారు two thirds roles లో జీతం ఏడాదికి five lakh rupees కంటే తక్కువగా ఉంది.",
            },
            {
                "label": "STEP 26.3",
                "type": "STEP",
                "show": "These two numbers cover all fresher roles",
                "say": "ఈ రెండు numbers కేవలం AI కి మాత్రమే కాదు, మొత్తం అన్ని fresher roles కి సంబంధించినవి.",
            },
        ],
        "check": "I know these two numbers cover all fresher roles.",
    },
    {
        "id": "s27",
        "sceneNo": 27,
        "chapter": "Chapter 4 - Idea 3: The honest job picture",
        "kind": "EXPLAIN",
        "title": "A warning about the source",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 27.1",
                "type": "STEP",
                "show": "The source is a course seller",
                "say": "ఈ numbers ఇచ్చిన Masai School అనేది courses అమ్మే సంస్థ.",
            },
            {
                "label": "STEP 27.2",
                "type": "STEP",
                "show": "So check the original foundit report",
                "say": "కాబట్టి మీకు వీలైనప్పుడు అసలైన foundit report ని కూడా స్వయంగా చూడండి.",
            },
            {
                "label": "STEP 27.3",
                "type": "STEP",
                "show": "Numbers were read on 27 Nov 2026",
                "say": "ఈ numbers ని twenty seventh November, twenty twenty six న చదవడం జరిగింది.",
            },
        ],
        "check": "I know why to check the original.",
    },
    {
        "id": "s28",
        "sceneNo": 28,
        "chapter": "Chapter 4 - Idea 3: The honest job picture",
        "kind": "EXPLAIN",
        "title": "Fact 4: AI and entry-level tasks",
        "diagram": "cognizant_est",
        "steps": [
            {
                "label": "STEP 28.1",
                "type": "STEP",
                "show": "Companies estimate 37% of entry-level tasks are done by AI",
                "say": "Indian సంస్థల అంచనా ప్రకారం entry level tasks లో thirty seven percent ఇప్పటికే AI చేస్తోంది.",
            },
            {
                "label": "STEP 28.2",
                "type": "STEP",
                "show": "94% of HR leaders expect new entry-level roles",
                "say": "అయితే ninety four percent HR leaders AI వల్ల కొత్త entry level roles వస్తాయని భావిస్తున్నారు.",
            },
            {
                "label": "STEP 28.3",
                "type": "STEP",
                "show": "Source: Cognizant and Pearson, June 2026. Estimates.",
                "say": "Source: June twenty twenty six లో Cognizant మరియు Pearson చేసిన study. ఇవి కేవలం అంచనాలు మాత్రమే, ఖచ్చితమైన facts కాదు.",
            },
        ],
        "check": "I know these are estimates.",
    },
    {
        "id": "s29",
        "sceneNo": 29,
        "chapter": "Chapter 4 - Idea 3: The honest job picture",
        "kind": "EXPLAIN",
        "title": "How the work is changing",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 29.1",
                "type": "STEP",
                "show": "Less simple, routine work for freshers",
                "say": "సులభమైన routine పనులను ఎక్కువగా AI చేసే అవకాశం ఉంది.",
            },
            {
                "label": "STEP 29.2",
                "type": "STEP",
                "show": "More checking of AI's work",
                "say": "అందుకే మనుషుల పని ఇప్పుడు AI చేసిన పనిని check చేయడం, results చదవడం, exceptions handle చేయడం వైపు మారుతోంది.",
            },
            {
                "label": "STEP 29.3",
                "type": "STEP",
                "show": "Cognizant India's chairman described this shift",
                "say": "అదే article లో Cognizant India chairman ఈ మార్పు గురించి స్పష్టంగా చెప్పారు.",
            },
        ],
        "check": "I know how entry-level work is changing.",
    },
    {
        "id": "s30",
        "sceneNo": 30,
        "chapter": "Chapter 4 - Idea 3: The honest job picture",
        "kind": "EXPLAIN",
        "title": "The honest picture",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 30.1",
                "type": "STEP",
                "show": "The fresher market is tight and changing",
                "say": "నిజాయితీగా చెప్పాలంటే, ప్రస్తుతం fresher market tight గా ఉంది, వేగంగా మారుతోంది.",
            },
            {
                "label": "STEP 30.2",
                "type": "STEP",
                "show": "Projects with results help most",
                "say": "అందులో మీరు measure చేసిన results చూపించే projects అన్నిటికంటే ఎక్కువగా help అవుతాయి.",
            },
            {
                "label": "STEP 30.3",
                "type": "STEP",
                "show": "No guarantee, but a real chance",
                "say": "ఎవరికీ job guarantee లేదు, కానీ సరైన skills, projects ఉంటే ఖచ్చితంగా మంచి chance ఉంటుంది.",
            },
        ],
        "check": "I understand the honest picture.",
    },
    {
        "id": "s31",
        "sceneNo": 31,
        "chapter": "Chapter 4 - Idea 3: The honest job picture",
        "kind": "TRY IT",
        "title": "Try it: stand out",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 31.1",
                "type": "QUESTION",
                "show": "Name two things that help a fresher stand out",
                "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, ఒక fresher stand out అవ్వడానికి సహాయపడే two things చెప్పండి.",
            },
            {
                "label": "ANSWER 31.2",
                "type": "ANSWER",
                "show": "Projects with measured results, and strong Python and SQL.",
                "say": "Answer: measure చేసిన results ఉన్న projects, మరియు strong Python, SQL skills.",
            },
        ],
        "check": "",
    },
    {
        "id": "s32",
        "sceneNo": 32,
        "chapter": "Chapter 4 - Idea 3: The honest job picture",
        "kind": "TRY IT",
        "title": "Try it: check a number",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 32.1",
                "type": "QUESTION",
                "show": "A website says: 100 percent get jobs. What do you do?",
                "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. ఒక website: one hundred percent మందికి jobs వస్తాయి అంటోంది. అప్పుడు మీరు ఏం చేయాలి?",
            },
            {
                "label": "ANSWER 32.2",
                "type": "ANSWER",
                "show": "Be careful: no one can promise this. Ask for the source.",
                "say": "Answer: జాగ్రత్తగా ఉండండి, ఎవరూ ఇలా job promise చేయలేరు. దాని source, method ఏంటో అడగండి.",
            },
        ],
        "check": "",
    },
    {
        "id": "s33",
        "sceneNo": 33,
        "chapter": "Chapter 4 - Idea 3: The honest job picture",
        "kind": "RECAP",
        "title": "Recap: the honest picture",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 33.1",
                "type": "STEP",
                "show": "Tight market, rising AI roles, projects help",
                "say": "Recap: Fresher hiring తగ్గింది, AI roles చిన్న స్థాయి నుండి పెరుగుతున్నాయి, entry level పని మారుతోంది. Results ఉన్న projects help చేస్తాయి.",
            },
        ],
        "check": "I can state the honest picture.",
    },

    # Chapter 5 - Idea 4: What you can do
    {
        "id": "s34",
        "sceneNo": 34,
        "chapter": "Chapter 5 - Idea 4: What you can do",
        "kind": "EXPLAIN",
        "title": "Proof beats promises",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 34.1",
                "type": "STEP",
                "show": "Employers want to see proof",
                "say": "మీరు ఏం చేయగలరో employers కేవలం మాటలు కాదు, proof చూడాలనుకుంటారు.",
            },
            {
                "label": "STEP 34.2",
                "type": "STEP",
                "show": "Projects are your proof",
                "say": "మీరు చేసిన projects ఏ మీ అసలైన proof.",
            },
            {
                "label": "STEP 34.3",
                "type": "STEP",
                "show": "Keep them on GitHub with a README",
                "say": "వాటిని code ని online లో దాచే GitHub లో పెట్టి, project గురించి చిన్న వివరణతో README రాయండి.",
            },
        ],
        "check": "I know projects are my proof.",
    },
    {
        "id": "s35",
        "sceneNo": 35,
        "chapter": "Chapter 5 - Idea 4: What you can do",
        "kind": "EXPLAIN",
        "title": "A good project",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 35.1",
                "type": "STEP",
                "show": "It solves a clear problem",
                "say": "మంచి project ఎప్పుడూ ఒక స్పష్టమైన clear problem ని solve చేస్తుంది.",
            },
            {
                "label": "STEP 35.2",
                "type": "STEP",
                "show": "It uses real data",
                "say": "అది సొంతంగా కల్పించిన data కాకుండా నిజమైన real data వాడుతుంది.",
            },
            {
                "label": "STEP 35.3",
                "type": "STEP",
                "show": "It shows a result you measured",
                "say": "మీరు measure చేసిన result ని ఖచ్చితమైన number తో చూపిస్తుంది.",
            },
        ],
        "check": "I know what a good project looks like.",
    },
    {
        "id": "s36",
        "sceneNo": 36,
        "chapter": "Chapter 5 - Idea 4: What you can do",
        "kind": "EXPLAIN",
        "title": "Habits that help",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 36.1",
                "type": "STEP",
                "show": "Code a little every week",
                "say": "ప్రతి వారం కనీసం కొంచెమైనా code రాయండి.",
            },
            {
                "label": "STEP 36.2",
                "type": "STEP",
                "show": "Solve small problems often",
                "say": "చిన్న చిన్న problems ని తరచూ solve చేస్తూ ఉండండి.",
            },
            {
                "label": "STEP 36.3",
                "type": "STEP",
                "show": "Keep a notebook of what you learned",
                "say": "మీరు నేర్చుకున్న ప్రతి విషయాన్ని ఒక notebook లో రాసి పెట్టుకోండి.",
            },
        ],
        "check": "I know three helpful habits.",
    },
    {
        "id": "s37",
        "sceneNo": 37,
        "chapter": "Chapter 5 - Idea 4: What you can do",
        "kind": "EXPLAIN",
        "title": "How to read a job posting",
        "diagram": "posting_parts",
        "steps": [
            {
                "label": "STEP 37.1",
                "type": "STEP",
                "show": "Read the tasks first",
                "say": "Job posting చూసినప్పుడు ముందుగా అందులో ఉన్న tasks చదవండి.",
            },
            {
                "label": "STEP 37.2",
                "type": "STEP",
                "show": "Separate must-have from nice-to-have",
                "say": "అందులో ఖచ్చితంగా ఉండాల్సిన must-haves ని, అదనపు nice-to-haves నుండి వేరు చేయండి.",
            },
            {
                "label": "STEP 37.3",
                "type": "STEP",
                "show": "Do not fear a long list",
                "say": "చాలా పెద్ద list ఉందని భయపడకండి, ఎవరూ అందులో ఉన్న అన్నీ చేయరు.",
            },
        ],
        "check": "I can read a posting calmly.",
    },
    {
        "id": "s38",
        "sceneNo": 38,
        "chapter": "Chapter 5 - Idea 4: What you can do",
        "kind": "EXPLAIN",
        "title": "Which role fits you?",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 38.1",
                "type": "STEP",
                "show": "Like charts and questions? Think data analyst",
                "say": "మీకు charts, questions ఇష్టమైతే data analyst గురించి ఆలోచించండి.",
            },
            {
                "label": "STEP 38.2",
                "type": "STEP",
                "show": "Like maths and experiments? Think data scientist",
                "say": "Maths మరియు experiments ఇష్టమైతే data scientist గురించి ఆలోచించండి.",
            },
            {
                "label": "STEP 38.3",
                "type": "STEP",
                "show": "Like building systems and apps? Think engineer",
                "say": "Systems, apps build చేయడం ఇష్టమైతే ML engineer లేదా AI engineer గురించి ఆలోచించండి.",
            },
        ],
        "check": "I have a first idea of my role.",
    },
    {
        "id": "s39",
        "sceneNo": 39,
        "chapter": "Chapter 5 - Idea 4: What you can do",
        "kind": "EXPLAIN",
        "title": "Phases for roles (1)",
        "diagram": "phases_roles_1",
        "steps": [
            {
                "label": "STEP 39.1",
                "type": "STEP",
                "show": "Data analyst: phases 0, 1 and 4",
                "say": "Data analyst కోసం నా సూచన phases zero, one మరియు four.",
            },
            {
                "label": "STEP 39.2",
                "type": "STEP",
                "show": "Add phase 3 for statistics",
                "say": "Statistics కోసం phase three కూడా కలుపుకోండి.",
            },
            {
                "label": "STEP 39.3",
                "type": "STEP",
                "show": "Data scientist: phases 1, 3, 4 and 5",
                "say": "Data scientist కోసం phases one, three, four మరియు five సరిపోతాయి.",
            },
        ],
        "check": "I know my suggested phases for two roles.",
    },
    {
        "id": "s40",
        "sceneNo": 40,
        "chapter": "Chapter 5 - Idea 4: What you can do",
        "kind": "EXPLAIN",
        "title": "Phases for roles (2)",
        "diagram": "phases_roles_2",
        "steps": [
            {
                "label": "STEP 40.1",
                "type": "STEP",
                "show": "ML engineer: phases 1, 2, 5, 6 and 8",
                "say": "ML engineer కోసం phases one, two, five, six మరియు eight.",
            },
            {
                "label": "STEP 40.2",
                "type": "STEP",
                "show": "AI engineer: phases 1, 2, 4, 7 and 8",
                "say": "AI engineer కోసం phases one, two, four, seven మరియు eight.",
            },
            {
                "label": "STEP 40.3",
                "type": "STEP",
                "show": "This is my suggestion, not a rule",
                "say": "ఇది కేవలం నా సూచన మాత్రమే, ఖచ్చితమైన rule కాదు.",
            },
        ],
        "check": "I know my suggested phases for two more roles.",
    },
    {
        "id": "s41",
        "sceneNo": 41,
        "chapter": "Chapter 5 - Idea 4: What you can do",
        "kind": "TRY IT",
        "title": "Try it: your role",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 41.1",
                "type": "QUESTION",
                "show": "Pick a role you may like. Name two phases for it.",
                "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, మీకు నచ్చే ఒక role ఎంచుకొని, దానికి సంబంధించిన two phases చెప్పండి.",
            },
            {
                "label": "ANSWER 41.2",
                "type": "ANSWER",
                "show": "For example: data analyst, phases 1 and 4.",
                "say": "ఉదాహరణకి, data analyst అయితే Python కోసం phase one మరియు SQL కోసం phase four.",
            },
        ],
        "check": "",
    },
    {
        "id": "s42",
        "sceneNo": 42,
        "chapter": "Chapter 5 - Idea 4: What you can do",
        "kind": "TRY IT",
        "title": "Try it: read a posting",
        "diagram": None,
        "steps": [
            {
                "label": "QUESTION 42.1",
                "type": "QUESTION",
                "show": "Posting: write SQL queries, build charts. Which role?",
                "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Posting లో tasks: SQL queries రాయడం, charts చేయడం. ఇది ఏ role?",
            },
            {
                "label": "ANSWER 42.2",
                "type": "ANSWER",
                "show": "A data analyst.",
                "say": "Answer: SQL queries రాయడం మరియు charts తయారు చేయడం కాబట్టి అది data analyst.",
            },
        ],
        "check": "",
    },
    {
        "id": "s43",
        "sceneNo": 43,
        "chapter": "Chapter 5 - Idea 4: What you can do",
        "kind": "RECAP",
        "title": "Recap: what you can do",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 43.1",
                "type": "STEP",
                "show": "Projects, habits, reading postings",
                "say": "Recap: Proof గా projects చేయండి, మంచి habits పాటించండి, postings ప్రశాంతంగా చదవండి, మీకు నచ్చిన role ఎంచుకోండి.",
            },
        ],
        "check": "I know my four actions.",
    },

    # Chapter 6 - Putting it together
    {
        "id": "s44",
        "sceneNo": 44,
        "chapter": "Chapter 6 - Putting it together",
        "kind": "EXPLAIN",
        "title": "Three honest sentences",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 44.1",
                "type": "STEP",
                "show": "Roles differ, so read the tasks",
                "say": "Roles వేర్వేరుగా ఉంటాయి, కాబట్టి tasks చదవండి.",
            },
            {
                "label": "STEP 44.2",
                "type": "STEP",
                "show": "The market is tight, so build proof",
                "say": "Market tight గా ఉంది, కాబట్టి projects తో proof build చేయండి.",
            },
            {
                "label": "STEP 44.3",
                "type": "STEP",
                "show": "No one can promise a job",
                "say": "ఎవరూ మీకు job వస్తుందని promise చేయలేరు.",
            },
        ],
        "check": "I can say the three honest sentences.",
    },
    {
        "id": "s45",
        "sceneNo": 45,
        "chapter": "Chapter 6 - Putting it together",
        "kind": "EXPLAIN",
        "title": "Your plan this week",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 45.1",
                "type": "STEP",
                "show": "Write the role you like today",
                "say": "ఈ రోజు మీకు నచ్చిన role ని పుస్తకంలో రాయండి.",
            },
            {
                "label": "STEP 45.2",
                "type": "STEP",
                "show": "Choose your weekly study hours",
                "say": "ప్రతి వారం ఎన్ని hours చదవగలరో నిర్ణయించుకోండి.",
            },
            {
                "label": "STEP 45.3",
                "type": "STEP",
                "show": "Keep your notebook ready",
                "say": "మీ notebook ఎప్పుడూ ready గా పెట్టుకోండి.",
            },
        ],
        "check": "I have a first plan.",
    },
    {
        "id": "s46",
        "sceneNo": 46,
        "chapter": "Chapter 6 - Putting it together",
        "kind": "EXPLAIN",
        "title": "How to review this video",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 46.1",
                "type": "STEP",
                "show": "Review after 1 day",
                "say": "ఈ video ని one day తర్వాత ఒకసారి review చేయండి.",
            },
            {
                "label": "STEP 46.2",
                "type": "STEP",
                "show": "Review again after 1 week",
                "say": "మళ్లీ one week తర్వాత ఇంకోసారి review చేయండి.",
            },
            {
                "label": "STEP 46.3",
                "type": "STEP",
                "show": "And once more after 1 month",
                "say": "చివరిగా one month తర్వాత మరొక్కసారి చూస్తే పూర్తిగా గుర్తుండిపోతుంది.",
            },
        ],
        "check": "I know when to review.",
    },
    {
        "id": "s47",
        "sceneNo": 47,
        "chapter": "Chapter 6 - Putting it together",
        "kind": "EXPLAIN",
        "title": "Your next step",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 47.1",
                "type": "STEP",
                "show": "Next: Video 4: How to learn well",
                "say": "తర్వాత Video four: How to learn well.",
            },
            {
                "label": "STEP 47.2",
                "type": "STEP",
                "show": "Do not install anything yet",
                "say": "ఇప్పుడే ఏమీ install చేయకండి.",
            },
            {
                "label": "STEP 47.3",
                "type": "STEP",
                "show": "Keep your notebook ready",
                "say": "మీ notebook మాత్రమే ready గా పెట్టుకోండి.",
            },
        ],
        "check": "I know my next step.",
    },
    {
        "id": "s48",
        "sceneNo": 48,
        "chapter": "Chapter 6 - Putting it together",
        "kind": "RECAP",
        "title": "Final recap",
        "diagram": None,
        "steps": [
            {
                "label": "STEP 48.1",
                "type": "STEP",
                "show": "Roles, skills, numbers, actions",
                "say": "Final recap: ఈ రోజు roles, skills, real numbers మరియు మన actions అనే నాలుగూ నేర్చుకున్నాం.",
            },
            {
                "label": "STEP 48.2",
                "type": "STEP",
                "show": "Read sources and dates",
                "say": "ఏ number చూసినా ఎప్పుడూ దాని source మరియు date check చేయండి.",
            },
            {
                "label": "STEP 48.3",
                "type": "STEP",
                "show": "You control the pace",
                "say": "Learning pace పూర్తిగా మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు.",
            },
        ],
        "check": "I can explain all four ideas.",
    },
    {
        "id": "s49",
        "sceneNo": 49,
        "chapter": "Chapter 6 - Putting it together",
        "kind": "EXPLAIN",
        "title": "Next: Video 4",
        "diagram": "next_v4",
        "steps": [
            {
                "label": "STEP 49.1",
                "type": "STEP",
                "show": "Next Video 4: How to Learn Well",
                "say": "తర్వాత Video four లో సులభంగా మరియు ప్రభావవంతంగా ఎలా నేర్చుకోవాలో simple tips తో చూద్దాం.",
            },
            {
                "label": "STEP 49.2",
                "type": "STEP",
                "show": "See you in Video 4 — మళ్ళీ కలుద్దాం!",
                "say": "Video four లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు.",
            },
        ],
        "check": "",
    },
]

assert len(SCENES) == 49, f"Expected 49 scenes, got {len(SCENES)}"
total_steps = sum(len(s["steps"]) for s in SCENES)
assert total_steps == 127, f"Expected 127 steps, got {total_steps}"

for s in SCENES:
    s["accent"] = ACCENT_BY_CHAPTER[s["chapter"]]
    s["lines"] = [st["say"] for st in s["steps"]]
    s["estSec"] = len(s["steps"]) * 8 + (3 if s["check"] else 0) + 2

json_payload = [
    {
        "id": s["id"],
        "sceneNo": s["sceneNo"],
        "chapter": s["chapter"],
        "kind": s["kind"],
        "title": s["title"],
        "diagram": s["diagram"],
        "check": s["check"],
        "steps": s["steps"],
        "lines": s["lines"],
    }
    for s in SCENES
]
os.makedirs(os.path.dirname(JSON_OUT), exist_ok=True)
with open(JSON_OUT, "w", encoding="utf-8") as f:
    json.dump(json_payload, f, ensure_ascii=False, indent=2)

ts_scenes = [
    {
        "id": s["id"],
        "sceneNo": s["sceneNo"],
        "chapter": s["chapter"],
        "kind": s["kind"],
        "title": s["title"],
        "diagram": s["diagram"],
        "check": s["check"],
        "steps": s["steps"],
        "accent": s["accent"],
        "estSec": s["estSec"],
        "lines": s["lines"],
    }
    for s in SCENES
]

ts_code = """// Auto-generated from scripts/build_script_v3.py
// VIDEO 3 (Pack v4): AI jobs: roles, skills and an honest job picture (48 Section 7 scenes / 125 steps + Scene 49 teaser = 49 scenes, 127 steps)
export type StepType = "STEP" | "QUESTION" | "ANSWER";
export type SceneKind = "EXPLAIN" | "PICTURE" | "TRY IT" | "RECAP";

export type StepSpec = {
  label: string;
  type: StepType;
  show: string;
  say: string;
};

export type SceneSpec = {
  id: string;
  sceneNo: number;
  chapter: string;
  kind: SceneKind;
  title: string;
  diagram: string | null;
  check: string;
  steps: StepSpec[];
  accent: string;
  estSec: number;
  lines: string[];
};

export const SCENES: SceneSpec[] = """ + json.dumps(ts_scenes, ensure_ascii=False, indent=2) + ";\n"

with open(TS_OUT, "w", encoding="utf-8") as f:
    f.write(ts_code)

print(f"Generated Video 3 (Pack v4, non-repetitive): {len(SCENES)} scenes, {total_steps} steps!")
