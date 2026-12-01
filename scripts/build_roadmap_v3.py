# -*- coding: utf-8 -*-
"""
Generates src/AIRoadmap/script.te.json and src/AIRoadmap/script.ts
for Master Prompt Pack v4 — Course Roadmap Explanation: "What you will learn and how".

Zero code! Follows Part C (S1..S20, NO timers and NO countdowns anywhere),
Part A4 WHY story + plain-words examples + RECAP + quick check questions,
Part B (161 videos / ~133 hours / 10 phases), Part E honest limits + Fast Job Path.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

SCENES = [
    {
        "id": "s01",
        "no": 1,
        "title": "Welcome and Honest Promises",
        "te": "నమస్కారం · నిజాయితీగా 3 మాటలు (జాబ్ గ్యారంటీ లేదు · స్లోగా & క్లియర్‌గా)",
        "accent": "#1D4ED8",
        "estSec": 95,
        "lines": [
            "నమస్కారం! ఈ course కి welcome. ఇది మన కొత్త AI Engineer course.",
            "Zero నుండి job ready వరకు, step by step, చాలా నెమ్మదిగా నేర్చుకుందాం.",
            "ఈ కొత్త Master Prompt Pack v4 లో మనం మొత్తం 161 videos పూర్తి చేయబోతున్నాం.",
            "ప్రతీ video లో ఒకేసారి అన్నీ కాకుండా, ఒక్కో చిన్న idea నే నెమ్మదిగా చూస్తాం.",
            "ప్రారంభించే ముందు నా 3 నిజాయితీ మాటలు గుర్తుంచుకోండి.",
            "మొదటి మాట: No job guarantee — కానీ నేను మీకు 100% నేర్పిస్తాను. దాన్ని follow అయితే, మీ regular practice మరియు mindset తో మీరు compulsory గా job path లో ఉంటారు. అలా కాకుండా just time pass కి videos చూస్తే ఏం use లేదు.",
            "రెండో మాట: ప్రతీ job number తో దాని exact source మరియు date స్పష్టంగా చూపిస్తాను.",
            "మూడో మాట: ఏ మాత్రమూ హడావిడి లేదు — మీకు అర్థమయ్యే వరకు నెమ్మదిగా, మామూలు మాటల్లో చెప్తాను!",
            "మీరు తొందరపడకుండా రోజుకు ఒక చిన్న అడుగు వేస్తే చాలు, అదే ఈ course మొత్తం మంత్రం."
        ]
    },
    {
        "id": "s02",
        "no": 2,
        "title": "Who This Course Is For",
        "te": "మీరు ఏ బ్యాక్‌గ్రౌండ్ నుండి వచ్చినా సరే — కంప్యూటర్ సైన్స్ అవసరం లేదు",
        "accent": "#0F766E",
        "estSec": 105,
        "lines": [
            "ఈ course అసలు ఎవరికోసం? మీరు commerce, arts, science, లేదా engineering ఏ background అయినా సరే!",
            "ఇప్పటివరకు మీకు computer science లేదా coding అస్సలు తెలియాల్సిన అవసరం లేదు — మనం మొదటి మెట్టు నుండే మొదలుపెడతాం.",
            "కేవలం school స్థాయి English మరియు మామూలు లెక్కలు తెలిస్తే చాలు.",
            "ఈ ప్రయాణానికి మీ దగ్గర కేవలం మూడు సింపుల్ విషయాలు ఉంటే సరిపోతుంది.",
            "ఒకటి: పనిచేసే ఒక computer లేదా laptop.",
            "రెండు: regular internet connection.",
            "మూడు: ప్రతీ వారం క్రమంగా కూర్చుని ప్రాక్టీస్ చేసే సమయం — ఈ మూడూ ఉంటే మీరు 100% రెడీ!",
            "ఇప్పుడు చిన్న Pause — మీరు ఎందుకు AI నేర్చుకోవాలనుకుంటున్నారో మీ notebook లో ఒక్క వాక్యంలో రాసుకోండి."
        ]
    },
    {
        "id": "s03",
        "no": 3,
        "title": "What Job-Ready Means",
        "te": "నిజమైన ప్రాజెక్ట్స్ & కంపెనీలు అడిగే స్కిల్స్ (డేటెడ్ సోర్సెస్ మాత్రమే)",
        "accent": "#1D4ED8",
        "estSec": 160,
        "lines": [
            "Job ready అంటే వందల గంటల videos చూడటం కాదు — నిజంగా పనిచేసే projects మీరే నిర్మించి చూపించడం!",
            "ఉదాహరణకు ఒక company manager మిమ్మల్ని 'మీరు ఏం బిల్డ్ చేశారు?' అని అడిగినప్పుడు మీ సొంత GitHub work చూపించగలగాలి.",
            "Employers ముఖ్యంగా 4 skills అడుగుతారు: Python, SQL, Machine Learning basics, మరియు LLM applications.",
            "ఇవిగో confirmed numbers — ప్రతీ ఒక్కటీ దాని exact source & date తో ఇక్కడ చూపిస్తున్నాం.",
            "ఈ పూర్తి roadmap లో 161 videos, సుమారు 133 hours of video learning ఉంది (ఇది ఈ pack లోని plan).",
            "2026 Stanford AI Index (April 2026 Lightcast data) ప్రకారం, 2025 US AI job postings లో Python #1 specialised skill — మొత్తం 258,674 postings లో అడిగారు.",
            "అదే Lightcast & Stanford AI Index (April 2026) ప్రకారం, మొత్తం US job postings లో సుమారు 2.5 percent పోస్టులలో AI skills అడిగారు.",
            "మరియు అది ఒకే ఏడాదిలో 55 percent పెరిగింది!",
            "గుర్తుంచుకోండి: ఇవి market trends చూపుతాయి, job guarantee కాదు — అందుకే మనం ప్రతీ దశలో real projects కడతాం."
        ]
    },
    {
        "id": "s04",
        "no": 4,
        "title": "The Honest Job Picture",
        "te": "ఇండియా ఫ్రెషర్ మార్కెట్ వాస్తవాలు — కొలవగల ఫలితాలున్న ప్రాజెక్ట్స్ బలం",
        "accent": "#B45309",
        "estSec": 135,
        "lines": [
            "ఇప్పుడు India fresher job market పరిస్థితి ఎలా ఉందో నిజాయితీగా చూద్దాం.",
            "foundit tracker ద్వారా Masai School (a course seller, 2026) ఇచ్చిన report ప్రకారం July 2026 నాటికి India fresher hiring సుమారు 10 percent తగ్గింది.",
            "అదే సమయంలో AI-led fresher roles సుమారు 1 percent నుండి సుమారు 4 percent కి పెరిగాయి.",
            "గమనిక: ఇది course seller report కాబట్టి వీలైతే మీరు ఎప్పుడూ original source ని స్వయంగా check చేయండి.",
            "అలాగే June 2026 Cognizant మరియు Pearson study (BusinessToday, 16 Nov 2026 report) ఒక అంచనా చెప్పింది:",
            "Indian organisations ఇప్పటికే 37 percent entry-level tasks AI ద్వారా అవుతున్నాయని estimate చేశాయి.",
            "మరియు 94 percent HR leaders రాబోయే రోజుల్లో AI కొత్త entry-level roles సృష్టిస్తుందని expect చేస్తున్నారు (ఇవి estimates మాత్రమే).",
            "అంటే competition చాలా గట్టిగా ఉంది! కేవలం certificate కాకుండా measured results చూపించే projects ఉన్నవారికే real advantage ఉంటుంది."
        ]
    },
    {
        "id": "s05",
        "no": 5,
        "title": "How Every Lesson Works",
        "te": "ఒక్కో ఐడియా 6 స్టెప్పుల్లో — టైమర్ లేని Try-It పాజ్ & రీక్యాప్ తర్వాతే ముందుకు!",
        "accent": "#6D28D9",
        "estSec": 225,
        "lines": [
            "పాత videos చాలా fast గా ఉన్నాయని మీరు చెప్పారు — కాబట్టి ఇక్కడి నుండి ప్రతీ video ని నెమ్మదిగా, ఒక్కో idea గా మారుస్తున్నాం.",
            "ప్రతీ video లో ఒక్కో idea నే నెమ్మదిగా నేర్పిస్తాను — screen మీద అన్నీ ఒకేసారి రావు!",
            "ముందు మామూలు మాటల్లో చెప్తాను. తర్వాత picture చూపిస్తాను. తర్వాత code రాస్తాను.",
            "ఇవే ప్రతీ video లో ఉండే 6 clear steps — Step 1: Hear it (మామూలు మాటల్లో ఎందుకో, అర్థమేంటో వింటారు).",
            "Step 2: See it (step-by-step picture చూస్తారు, analogy ఎక్కడ ఆగిపోతుందో కూడా తెలుసుకుంటారు).",
            "Step 3: Type it (code line by line కనిపిస్తుంది, ఏ word కొత్తగా వచ్చినా ముందే explain చేస్తాం).",
            "Step 4: Run it (real output దాని సొంత step లో మరియు line-by-line trace లో చూస్తారు).",
            "Step 5: Try it — ప్రతీ idea తర్వాత ఎటువంటి timer లేదా countdown లేని Try-It Card వస్తుంది.",
            "ఆ సమయంలో video pause చేసి, మీరు తొందర లేకుండా స్వయంగా try చేయండి — ఎటువంటి టైమ్ పరిమితి లేదు!",
            "Step 6: Check it — step-by-step answer మరియు ఒక-వాక్యం recap పూర్తయిన తర్వాతే కొత్త idea మొదలవుతుంది!",
            "మరో reminder: Telugu lines AI-drafted కాబట్టి మీకు ఏదైనా కష్టంగా ఉంటే ఆ భాగాన్ని మళ్లీ చూడండి — తొందర అస్సలు లేదు."
        ]
    },
    {
        "id": "s06",
        "no": 6,
        "title": "Phase 0: Start Here",
        "te": "ఫేజ్ 0: AI అర్థం చేసుకోవడం, స్టడీ ప్లాన్ & సేఫ్ కంప్యూటర్ సెటప్",
        "accent": "#1D4ED8",
        "estSec": 135,
        "lines": [
            "ఇప్పుడు మొత్తం 10 Phases లో మొదటిది — Phase 0: Start Here (Videos V001 నుండి V008 దాకా).",
            "చాలా మంది beginners మొదటి రోజే complex setup చూసి భయపడతారు — అందుకే మనం వేగంగా వెళ్ళకుండా 8 videos ఇక్కడ కేటాయించాం (సుమారు 4 hours 50 minutes).",
            "మొదటి item: Video 1 లో Computer program అంటే ఏంటి? Input, process, output, files మరియు folders అంటే ఏంటో రోజువారీ ఉదాహరణలతో చూస్తారు.",
            "ఉదాహరణకు ఇంట్లో mixer లో పండ్లు వేసి juice తీసినట్లే computer input తీసుకుని output ఎలా ఇస్తుందో చూస్తాం.",
            "రెండో item: AI, Machine Learning, Deep Learning, మరియు Generative AI తేడాలు, real jobs, మరియు Dunlosky study plan.",
            "మూడో item: మీ laptop లో Python (3.14.2 లేదా కొత్తది, లేదా 3.13 — ఎప్పుడూ 3.14.1 కాదు!), VS Code Light theme, 5 terminal commands, మరియు మొదటి program!",
            "ఈ Phase చివర మీరు working computer setup మరియు మీ సొంత 12-week plan తయారు చేసుకుంటారు.",
            "Recap: Phase 0 లో coding కంటే ముందు మీ workshop మరియు mindset ని 8 videos లో బలంగా సిద్ధం చేస్తాము.",
            "Quick check: Python setup లో ఎప్పుడూ వాడకూడని version ఏది? మీ మనసులో గుర్తుతెచ్చుకోండి — yes, exact 3.14.1!"
        ]
    },
    {
        "id": "s07",
        "no": 7,
        "title": "Phase 1: Python From Zero",
        "te": "ఫేజ్ 1: సున్నా నుండి పైథాన్ · 4 ప్రాజెక్ట్స్ & GitHub ప్రొఫైల్",
        "accent": "#1D4ED8",
        "estSec": 155,
        "lines": [
            "తర్వాత Phase 1: Python From Zero — Videos V009 నుండి V051 దాకా.",
            "ఇందులో 43 videos, మొత్తం 33 hours 25 minutes వీడియోలు ఉంటాయి — ప్రతీ చిన్న topic ని విడివిడిగా నెమ్మదిగా నేర్పిస్తాం.",
            "పాత Videos 2 నుండి 5 వరకు ఉన్న Python topics అన్నింటినీ ఇక్కడ V001 నుండి V051 లో చాలా వివరంగా కవర్ చేస్తాం.",
            "మొదటి item: text strings, numbers, variables (name tags లాగా!), user input, మరియు if-elif-else decisions.",
            "ఉదాహరణకు ఒక shop bill లో GST లెక్కించడం లేదా marks బట్టి student grade చెప్పడం లాంటివి చిన్న చిన్న steps లో రాస్తాం.",
            "రెండో item: loops (for & while), lists, dictionaries, reusable functions, errors (try/except), మరియు VS Code debugger.",
            "మూడో item: text & CSV files చదవడం, JSON, OOP classes, pytest తో code testing, మరియు Git / GitHub వాడటం!",
            "ఈ Phase చివర మీరు 4 complete Python projects (Marks Calculator, Guessing Game, Contact Book, Expense Tracker) మరియు GitHub profile నిర్మిస్తారు.",
            "Recap: Phase 1 మిమ్మల్ని zero coding నుండి clean, tested Python రాసి GitHub లో సేవ్ చేయగల స్థాయికి తీసుకెళ్తుంది.",
            "Quick check: Phase 1 లో మనం మొత్తం ఎన్ని projects నిర్మిస్తాము? నాలుగు — అన్నీ GitHub లో live ఉంటాయి!"
        ]
    },
    {
        "id": "s08",
        "no": 8,
        "title": "Phase 2: Problem Solving",
        "te": "ఫేజ్ 2: ఇంటర్వ్యూల కోసం ప్రాబ్లమ్ సాల్వింగ్ (ఫేజ్ 3 నుండి కలిపి చేయండి)",
        "accent": "#0F766E",
        "estSec": 135,
        "lines": [
            "ఇప్పుడు Phase 2: Problem Solving for Jobs — Videos V052 నుండి V061 దాకా.",
            "ఎందుకు ఇది అవసరం? Companies coding test లో మీరు syntax గుర్తుపెట్టుకున్నారా లేదా problem solve చేయగలరా అని చూస్తాయి! Total: 10 videos, 8 hours.",
            "మొదటి item: code రాయకముందే ఒక problem ని చిన్న steps గా ఎలా విడగొట్టాలో, అలాగే Big-O speed అంటే ఏంటో సింపుల్ మాటల్లో చూస్తాం.",
            "రెండో item: arrays, strings problems, fast lookup కోసం hash maps, two pointers, sliding window, మరియు recursion.",
            "మూడో item: sorting, binary search (పెద్ద phone book లో పేరు మధ్యలో తెరిచి వెతికినట్టు!), stacks, queues, మరియు trees & graphs basic idea!",
            "ముఖ్య గమనిక: Phase 2 ని ముందే ఒంటరిగా కాకుండా, Phase 3 తో కలిపి వారానికి సుమారు 2 videos చొప్పున చేయండి.",
            "ఈ Phase చివర మీ దగ్గర మీరే solve చేసిన logic problems తో ఒక Problem-Solving Notebook సిద్ధమవుతుంది.",
            "Recap: ఇంటర్వ్యూలలో coding rounds చూసి భయపడకుండా step-by-step ఆలోచించే అలవాటు Phase 2 లో వస్తుంది."
        ]
    },
    {
        "id": "s09",
        "no": 9,
        "title": "Phase 3: Maths Gently",
        "te": "ఫేజ్ 3: AI కోసం మ్యాథ్స్ — సున్నా నుండి నెమ్మదిగా (బిల్డ్ ఫ్రమ్ స్క్రాచ్)",
        "accent": "#0F766E",
        "estSec": 145,
        "lines": [
            "తర్వాత Phase 3: Maths for AI, Gently — Videos V062 నుండి V081 దాకా.",
            "ఇందులో 20 videos, సుమారు 17 hours 25 minutes వీడియోలు ఉంటాయి — college maths మర్చిపోయినా అస్సలు భయపడకండి.",
            "ఎందుకంటే మనం formulas కంఠస్థం చేయం, ప్రతీ concept ని రోజువారీ pictures మరియు Python NumPy కోడ్ తో ఫీల్ అవుతాం!",
            "మొదటి item: basics refresh చేసుకుని NumPy arrays, vectors (నడుము-పొడవు లాగా numbers list!), మరియు dot product similarity నేర్చుకుంటారు.",
            "రెండో item: matrices multiplication, inverse, eigenvalues, మరియు Calculus — అంటే slope, chain rule, gradients.",
            "ఉదాహరణకు కొండపై నుండి కళ్ళు మూసుకుని చిన్న చిన్న అడుగులతో కిందికి దిగడమే Gradient Descent — దీన్ని scratch నుండి చూస్తాం!",
            "మూడో item: Probability, Bayes' theorem, normal curve distributions, correlation, p-values, మరియు entropy!",
            "ఈ Phase చివర మీరు కేవలం theory చదవకుండా Python లో స్వయంగా Gradient Descent మరియు Bayes Calculator కట్టి చూస్తారు.",
            "Recap: AI వెనుక ఉన్న maths ని భయం లేకుండా, visuals & code తో అర్థం చేసుకునే Phase ఇది."
        ]
    },
    {
        "id": "s10",
        "no": 10,
        "title": "Phase 4: Data Skills",
        "te": "ఫేజ్ 4: Pandas, చార్ట్స్, EDA & SQL డేటాబేస్ స్కిల్స్",
        "accent": "#15803D",
        "estSec": 130,
        "lines": [
            "ఇప్పుడు Phase 4: Data Skills — Videos V082 నుండి V095 దాకా.",
            "ఇందులో 14 videos, సుమారు 11 hours 40 minutes వీడియోలు ఉంటాయి.",
            "చెత్త డేటాతో ఏ AI model కూడా సరిగ్గా పనిచేయదు — అందుకే raw data ని clean చేయడం AI engineer మొదటి నిజమైన సూపర్ పవర్!",
            "మొదటి item: Pandas తో Excel / CSV tables load చేసి filter, sort చేయడం, missing values & duplicates clean చేయడం, groupby తో summary తీయడం.",
            "రెండో item: Matplotlib & Seaborn తో సరైన charts ఎంచుకొని, Exploratory Data Analysis (EDA) ద్వారా data లోని కథలు కనిపెట్టడం.",
            "మూడో item: SQL database language — SELECT, WHERE, GROUP BY, table joins, subqueries, CTEs, మరియు window functions!",
            "ఈ Phase చివర మీరు CSV మరియు SQL కలిపి ఒక పూర్తి Data Analysis Report (Project 5) బిల్డ్ చేస్తారు.",
            "Recap: messy raw data ని clean, insightful report గా మార్చే data skills అన్నీ Phase 4 లో వస్తాయి."
        ]
    },
    {
        "id": "s11",
        "no": 11,
        "title": "Phase 5: Machine Learning",
        "te": "ఫేజ్ 5: మెషిన్ లెర్నింగ్ — డేటా నుండి నేర్చుకోవడం & ట్యాబులర్ ప్రాజెక్ట్",
        "accent": "#15803D",
        "estSec": 150,
        "lines": [
            "తర్వాత Phase 5: Machine Learning — Videos V096 నుండి V113 దాకా.",
            "ఇందులో 18 videos, సుమారు 15 hours 10 minutes వీడియోలు ఉంటాయి.",
            "మొదటి item: పాత examples నుండి patterns నేర్చుకోవడం, unfair cheating ఆపే train/test split, మరియు linear & logistic regression.",
            "రెండో item: overfitting vs underfitting, Precision/Recall/F1/ROC metrics, decision trees, random forests, XGBoost, KNN, మరియు SVM!",
            "మూడో item: cross-validation tuning, feature engineering, K-means clustering, PCA, మరియు model bias/fairness & responsible ML.",
            "ఉదాహరణకు bank loan లేదా customer churn data లో ఏ features ఎక్కువ ప్రభావం చూపుతున్నాయో explain చేయడం నేర్చుకుంటారు.",
            "ఈ Phase చివర మీరు end-to-end Tabular Machine Learning Project (Project 6) పూర్తిగా build చేస్తారు.",
            "Recap: real-world tables data పై accurate, fair ML models తయారు చేసి evaluate చేయడం Phase 5 లో నేర్చుకుంటారు.",
            "Quick check: Model ని తప్పుదోవ పట్టించే overfitting అంటే ఏమిటో Phase 5 లో మనం visuals తో పూర్తిగా చూస్తాం."
        ]
    },
    {
        "id": "s12",
        "no": 12,
        "title": "Phase 6: Deep Learning",
        "te": "ఫేజ్ 6: న్యూరల్ నెట్‌వర్క్స్, PyTorch & CNN ఇమేజ్ క్లాసిఫైయర్",
        "accent": "#6D28D9",
        "estSec": 145,
        "lines": [
            "ఇప్పుడు Phase 6: Deep Learning — Videos V114 నుండి V125 దాకా.",
            "ఇందులో 12 videos, సుమారు 10 hours 50 minutes వీడియోలు ఉంటాయి.",
            "మొదటి item: neurons, layers, forward pass, activation functions, మరియు errors ని వెనక్కి పంపి weights దిద్దే backpropagation.",
            "రెండో item: ఏ magic library వాడకుండా ముందు NumPy లో scratch నుండి ఒక Neural Network రాసి, ఆపై PyTorch tensors & autograd లోకి వెళ్తారు!",
            "మూడో item: Optimisers, learning rates, CNNs (ఒక photo కంప్యూటర్‌కు numbers grid లా ఎలా కనిపిస్తుందో!), transfer learning, మరియు attention idea.",
            "ఈ Phase చివర మీరు PyTorch తో ఒక Image Classifier (Project 7) మరియు NumPy Neural Network బిల్డ్ చేస్తారు.",
            "Recap: Neural Networks లోపల అసలు లెక్కలు ఎలా నడుస్తాయో magic లేకుండా అర్థం చేసుకునే Phase ఇది.",
            "ఒక ముఖ్య note: Fast job path లో దీన్ని తర్వాత చేయొచ్చు, కానీ deep math ఇష్టం ఉన్నవాళ్లకు ఇది gold!"
        ]
    },
    {
        "id": "s13",
        "no": 13,
        "title": "Phase 7: LLMs and Apps",
        "te": "ఫేజ్ 7: ట్రాన్స్‌ఫార్మర్స్, LLM APIs, RAG, Evals, ఏజెంట్స్ & సేఫ్టీ",
        "accent": "#6D28D9",
        "estSec": 165,
        "lines": [
            "తర్వాత చాలా exciting అయిన Phase 7: Language Models & AI Applications — Videos V126 నుండి V143 దాకా.",
            "ఇందులో 18 videos, సుమారు 16 hours 15 minutes వీడియోలు ఉంటాయి — ఇవాళ companies అడిగే modern GenAI skills అన్నీ ఇక్కడే ఉన్నాయి!",
            "మొదటి item: text ఎలా tokens మరియు embeddings (meaning numbers) అవుతుంది, Transformers attention, web APIs, async retries, మరియు secrets safety.",
            "రెండో item: LLM APIs, structured prompting, tool calling (model మన Python functions వాడటం), మరియు RAG (మీ సొంత PDFs నుండి వెతికి జవాబు చెప్పడం!).",
            "మూడో item: Evals — AI app సరిగ్గా పనిచేస్తోందో కొలిచే test sets, regression tests, workflows vs safe Agents, prompt injection security, మరియు fine-tuning vs cost!",
            "ఈ Phase చివర మీరు automated Evals తో టెస్ట్ చేసిన Document Question-Answering Assistant (Project 8) పూర్తి చేస్తారు.",
            "Recap: కేవలం ChatGPT prompt రాయడం కాదు — tested, reliable, safe AI applications build చేయడం Phase 7 లో నేర్చుకుంటారు.",
            "ఈ skills మీ portfolio లో ఉంటే, ఇవాల్టి real AI engineer interviews లో మిమ్మల్ని ప్రత్యేకంగా నిలబెడతాయి!"
        ]
    },
    {
        "id": "s14",
        "no": 14,
        "title": "Phase 8: Ship It",
        "te": "ఫేజ్ 8: FastAPI, Docker, క్లౌడ్ డిప్లాయ్‌మెంట్ & MLOps బేసిక్స్",
        "accent": "#B45309",
        "estSec": 140,
        "lines": [
            "ఇప్పుడు Phase 8: Ship It — Videos V144 నుండి V151 దాకా.",
            "మీ laptop లో మాత్రమే నడిచే AI project ని ప్రపంచంలో ఎవరైనా వాడుకునే live service గా మార్చే దశ! Total: 8 videos, 7 hours 15 minutes.",
            "మొదటి item: FastAPI తో మీ web API తయారు చేసి inputs ని validate చేయడం మరియు API tests రాయడం.",
            "రెండో item: Docker containers ని సింపుల్ మాటల్లో అర్థం చేసుకొని, 'నా laptop లో పనిచేస్తోంది కానీ మీ దగ్గర లేదు' అనే సమస్య లేకుండా package చేయడం.",
            "మూడో item: Cloud basics, app deploy చేయడం, logs, monitoring, AI API cost tracking, మరియు MLOps CI basics!",
            "ఈ Phase చివర మీరు మీ Document Assistant ని README తో సహా cloud లో deploy (Project 9) చేస్తారు.",
            "Recap: Project ని coding folder లో వదిలేయకుండా production server పైకి ఎక్కించే engineering నైపుణ్యం Phase 8 లో వస్తుంది.",
            "ఎవరైనా మీ project link నొక్కి live గా టెస్ట్ చేయగలిగితే, అదే మీకు అసలైన నమ్మకాన్ని ఇస్తుంది!"
        ]
    },
    {
        "id": "s15",
        "no": 15,
        "title": "Phase 9: Career Ready",
        "te": "ఫేజ్ 9: క్యాప్‌స్టోన్, పోర్ట్‌ఫోలియో, రెజ్యూమ్, ఇంటర్వ్యూలు & సిస్టమ్ డిజైన్",
        "accent": "#B91C1C",
        "estSec": 135,
        "lines": [
            "చివరిదైన Phase 9: Career — Videos V152 నుండి V161 దాకా.",
            "ఇందులో 10 videos, సుమారు 8 hours 35 minutes వీడియోలు ఉంటాయి.",
            "మొదటి item: Capstone design & 2 full build sessions — మీ సొంత signature AI project ని plan చేసి పూర్తి చేయడం.",
            "రెండో item: clean GitHub Portfolio, clear READMEs, ATS-friendly Resume & LinkedIn, మరియు Python, SQL, ML, DL & LLM interview prep.",
            "మూడో item: AI System Design, mock interviews, realistic job search plan, మరియు కొత్త AI docs safe గా ఎలా follow అవ్వాలో నేర్చుకుంటారు!",
            "ఇక్కడ Try-It Card దగ్గర pause చేసి ఆలోచించండి: ఈ 10 Phases లో మీరు ఏ project కట్టాలని అన్నింటికంటే ఎక్కువగా ఎదురుచూస్తున్నారు?"
        ]
    },
    {
        "id": "s16",
        "no": 16,
        "title": "All Ten Milestones",
        "te": "మొత్తం 10 ఫేజులు ఒకే రోడ్డుపై — 161 వీడియోలు & 133 గంటల ప్రయాణం",
        "accent": "#1D4ED8",
        "estSec": 155,
        "lines": [
            "ఇప్పుడు మనం చూసిన 10 Phases ని ఒకే 10-milestone road మీద step by step చూద్దాం!",
            "Milestone 0: Start Here (8 videos) మరియు Milestone 1: Python From Zero (43 videos) — solid foundation.",
            "Milestone 2: Problem Solving (10 videos — Phase 3 నుండి కలిపి!) మరియు Milestone 3: Maths Gently (20 videos).",
            "Milestone 4: Data & SQL (14 videos) మరియు Milestone 5: Machine Learning (18 videos).",
            "Milestone 6: Deep Learning (12 videos) మరియు Milestone 7: LLMs & AI Apps (18 videos).",
            "Milestone 8: Ship It (8 videos) మరియు Milestone 9: Career Ready (10 videos).",
            "మొత్తం 161 videos, సుమారు 133 hours of video learning — ప్రతీ milestone తర్వాతి మెట్టుకు బలమైన ఆధారం ఇస్తుంది!",
            "ఇది పొడవైన ప్రయాణం కావచ్చని భయపడకండి — ప్రతీ వారం ఒక చిన్న milestone పూర్తి చేసుకుంటూ ముందుకు వెళ్తాం."
        ]
    },
    {
        "id": "s17",
        "no": 17,
        "title": "Time Needed & Fast Path",
        "te": "నిజాయితీ టైమ్ అంచనా (400–534 గంటలు) & త్వరగా జాబ్‌కు ఫాస్ట్ పాత్",
        "accent": "#6D28D9",
        "estSec": 185,
        "lines": [
            "ఇప్పుడు ఒక నిజాయితీ time estimate చూద్దాం — ఇది నా Coaching Estimate [O] మాత్రమే, మీ schedule బట్టి మారుతుంది.",
            "Video watching సమయం సుమారు 133 hours. కానీ నిజమైన skill రావాలంటే ప్రతీ 1 hour video కి 2 నుండి 3 hours extra practice తప్పనిసరి.",
            "అంటే total learning + practice సమయం సుమారు 400 నుండి 534 hours అవుతుంది!",
            "వారానికి 10 hours కేటాయిస్తే సుమారు 9 నుండి 12 months; వారానికి 15 hours కేటాయిస్తే సుమారు 6 నుండి 8 months పడుతుంది.",
            "అయితే jobs కి apply చేయడానికి మొత్తం 161 videos అయ్యేదాకా ఆగాల్సిన అవసరం లేదు — ఇదిగో Fast Job Path [O]:",
            "ముందు Phase 0, Phase 1, Phase 2 (alongside) పూర్తి చేయండి · Phase 3 లో V062 నుండి V069 మరియు V071 నుండి V078 చేయండి.",
            "ఆపై Phases 4, 5, 7, 8, మరియు Phase 9 పూర్తి చేసి వెంటనే job applications మొదలుపెట్టండి!",
            "ML research roles కావాలంటే తప్ప, Phase 6 Deep Learning ని మీ మొదటి job applications నడుస్తుండగానే పూర్తి చేసుకోవచ్చు!"
        ]
    },
    {
        "id": "s18",
        "no": 18,
        "title": "How to Study Each Video",
        "te": "వినడం, ఖాళీ ఫైల్‌లో రాయడం, హ్యాండ్-ట్రేస్ & Day 1 / 7 / 30 రివ్యూ",
        "accent": "#15803D",
        "estSec": 170,
        "lines": [
            "ఈ 161 videos నిజంగా మీ తలలోకి వెళ్ళాలంటే Dunlosky et al. (2013) research లో నిరూపితమైన 4 study habits పాటించండి.",
            "Habit 1: Rereading లేదా highlighting ఆపేసి, ప్రతీ Try-It Card దగ్గర ఆగి మీరే testing లా answer ప్రయత్నించండి!",
            "Habit 2: Code ని అస్సలు copy చేయకండి — ఖాళీ file తీసి మీ చేతులతో మళ్ళీ type చేస్తేనే muscle memory వస్తుంది.",
            "Habit 3: ప్రతీ line ని notebook లో hand తో trace చేసి ఏ value ఎలా మారుతుందో గీసి చూడండి.",
            "Habit 4: Spaced Review — చదివిన తర్వాత Day 1, Day 7, మరియు Day 30 న నోట్స్ చూడకుండా key ideas మళ్ళీ గుర్తుతెచ్చుకోండి (నా suggestion)!",
            "Recap: వినడం + ఆగి try చేయడం + తిరిగి టైప్ చేయడం + Day 1, 7, 30 రివ్యూ — ఈ నాలుగు అలవాట్లే మిమ్మల్ని strong engineer ని చేస్తాయి.",
            "తక్కువ సమయంలో ఎక్కువ గుర్తుండటానికి ఇదే అత్యంత science-backed మార్గం!"
        ]
    },
    {
        "id": "s19",
        "no": 19,
        "title": "Tools and Honest Costs",
        "te": "Python, VS Code ఫ్రీ! భవిష్యత్తులో క్లౌడ్/API ఖర్చులు ముందే చెప్తాము",
        "accent": "#0F766E",
        "estSec": 100,
        "lines": [
            "దీనికోసం మీకు ఏం కావాలి మరియు ఎంత ఖర్చవుతుంది?",
            "కేవలం పనిచేసే computer, internet connection, మరియు ఒక paper notebook ఉంటే చాలు.",
            "మనం వాడే Python (3.14.2 లేదా కొత్తది, లేదా 3.13 fine — 27 Nov 2026 నాటి python.org & PyPI check ప్రకారం ఎప్పుడూ 3.14.1 వద్దు!) మరియు VS Code పూర్తిగా FREE!",
            "తర్వాత Phases 7 & 8 లో online LLM APIs లేదా cloud servers వాడేటప్పుడు వాటి costs ని వాడకముందే స్పష్టంగా వివరిస్తాను.",
            "అందువల్ల డబ్బు గురించి ఆందోళన పడకుండా Phase 0 నుండి Phase 6 దాకా 100% free tools తోనే మీరు నేర్చుకోవచ్చు."
        ]
    },
    {
        "id": "s20",
        "no": 20,
        "title": "Your First Step Today",
        "te": "ఇప్పుడు ఏమీ ఇన్‌స్టాల్ చేయొద్దు! నోట్‌బుక్ సిద్ధం చేయండి · నెక్స్ట్: Video 1 (V001)",
        "accent": "#15803D",
        "estSec": 115,
        "lines": [
            "ఈ రోజు మీరు ఒక్క software కూడా install చేయాల్సిన అవసరం లేదు!",
            "కేవలం ఒక clean notebook సిద్ధం చేసుకొని, వారానికి ఎన్ని hours ఈ కోర్సుకు ఇస్తారో మొదటి page మీద రాసుకోండి.",
            "ఇక్కడే video pause చేసి ఎటువంటి timer లేకుండా ఆ time commitment రాసిపెట్టుకోండి!",
            "తదుపరి Video 1 లో 'What is a computer program? Input, process, output, files and folders' గురించి ఇదేలా స్లోగా, ఒక ఐడియా తర్వాత ఒకటి నేర్చుకుందాం.",
            "ఈరోజు మనం నేర్చుకున్న 3 main points: 161 videos, నెమ్మదైన 6-step విధానం, మరియు నిజాయితీ time plan.",
            "Video 1 లో కలుద్దాం — ఓపికగా చూసినందుకు చాలా ధన్యవాదాలు!"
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
            assert cp < 128 or (0x0C00 <= cp <= 0x0C7F) or cp in (0x200C, 0x200D) or ch in "—–’‘“”₹λ·→×÷|▶≠", f"Unexpected char {ch} (U+{cp:04X}) in {s['id']}[{i}]: {ln}"

with open("src/AIRoadmap/script.te.json", "w", encoding="utf-8") as f:
    json.dump(SCENES, f, ensure_ascii=False, indent=2)

ts_lines = [
    "// Natural spoken Telugu + English (Tenglish) script for Course Roadmap (Master Prompt Pack v4).",
    "export type SceneMeta = { id: string; no: number; title: string; te: string; accent: string; estSec: number; lines: string[] };",
    "export const SCENES: SceneMeta[] = " + json.dumps(SCENES, ensure_ascii=False, indent=2) + ";"
]
with open("src/AIRoadmap/script.ts", "w", encoding="utf-8") as f:
    f.write("\n".join(ts_lines))

total_lines = sum(len(s["lines"]) for s in SCENES)
total_words = sum(len(ln.split()) for s in SCENES for ln in s["lines"])
print(f"Generated Roadmap (v4): {len(SCENES)} scenes, {total_lines} lines, {total_words} words!")
for i, s in enumerate(SCENES):
    print(f"  idx={i:02d} id={s['id']} ({len(s['lines'])} lines): {s['title']}")
