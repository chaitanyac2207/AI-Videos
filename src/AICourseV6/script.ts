// Auto-generated from scripts/build_script_v6.py
// VIDEO 6 (Pack v4): Install VS Code, the Python extension and the light theme (51 Section 7 scenes / 132 steps + Scene 52 teaser = 52 scenes, 134 steps)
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

export const SCENES: SceneSpec[] = [
  {
    "id": "s01",
    "sceneNo": 1,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "EXPLAIN",
    "title": "Welcome",
    "diagram": null,
    "check": "I know what today's video is about.",
    "steps": [
      {
        "label": "STEP 01.1",
        "type": "STEP",
        "show": "Video 6: Install VS Code",
        "say": "నమస్కారం! Video six కి welcome. ఈ రోజు మనం code రాసే program అయిన VS Code ని install చేద్దాం."
      },
      {
        "label": "STEP 01.2",
        "type": "STEP",
        "show": "Four ideas: editor, install, look, extension",
        "say": "ఈ రోజు editor అంటే ఏమిటి, దాన్ని ఎలా install చేయాలి, కళ్ళకు సులువుగా ఎలా set చేయాలి, మరియు Python extension అనే four ideas నేర్చుకుందాం."
      },
      {
        "label": "STEP 01.3",
        "type": "STEP",
        "show": "No code today. One careful install.",
        "say": "ఈ రోజు కూడా Python code రాయడం లేదు, కేవలం ఒక జాగ్రత్త install మాత్రమే."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "నమస్కారం! Video six కి welcome. ఈ రోజు మనం code రాసే program అయిన VS Code ని install చేద్దాం.",
      "ఈ రోజు editor అంటే ఏమిటి, దాన్ని ఎలా install చేయాలి, కళ్ళకు సులువుగా ఎలా set చేయాలి, మరియు Python extension అనే four ideas నేర్చుకుందాం.",
      "ఈ రోజు కూడా Python code రాయడం లేదు, కేవలం ఒక జాగ్రత్త install మాత్రమే."
    ]
  },
  {
    "id": "s02",
    "sceneNo": 2,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "EXPLAIN",
    "title": "Why this video",
    "diagram": null,
    "check": "I know why VS Code comes now.",
    "steps": [
      {
        "label": "STEP 02.1",
        "type": "STEP",
        "show": "Code needs a good place to live",
        "say": "మనం రాసే code కి ఒక మంచి, క్రమమైన చోటు కావాలి."
      },
      {
        "label": "STEP 02.2",
        "type": "STEP",
        "show": "VS Code is where you will write every program",
        "say": "ఈ course లో మీరు ప్రతి program ని VS Code లోనే రాస్తారు."
      },
      {
        "label": "STEP 02.3",
        "type": "STEP",
        "show": "We set it up once, carefully",
        "say": "అందుకే ఒక్కసారి, జాగ్రత్తగా దాన్ని set up చేసుకుందాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "మనం రాసే code కి ఒక మంచి, క్రమమైన చోటు కావాలి.",
      "ఈ course లో మీరు ప్రతి program ని VS Code లోనే రాస్తారు.",
      "అందుకే ఒక్కసారి, జాగ్రత్తగా దాన్ని set up చేసుకుందాం."
    ]
  },
  {
    "id": "s03",
    "sceneNo": 3,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "TRY IT",
    "title": "Warm-up 1",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 03.1",
        "type": "QUESTION",
        "show": "What does the Python interpreter do?",
        "say": "Video five నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Python interpreter ఏం చేస్తుంది?"
      },
      {
        "label": "ANSWER 03.2",
        "type": "ANSWER",
        "show": "It reads your Python instructions and runs them.",
        "say": "Answer: అది మీ Python instructions ని చదివి, వాటిని run చేస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Video five నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Python interpreter ఏం చేస్తుంది?",
      "Answer: అది మీ Python instructions ని చదివి, వాటిని run చేస్తుంది."
    ]
  },
  {
    "id": "s04",
    "sceneNo": 4,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "TRY IT",
    "title": "Warm-up 2",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 04.1",
        "type": "QUESTION",
        "show": "Which Python versions do we use and avoid?",
        "say": "Question two. ఇక్కడ pause చేసి చెప్పండి. మనం ఏ Python versions వాడతాం, ఏది వద్దు?"
      },
      {
        "label": "ANSWER 04.2",
        "type": "ANSWER",
        "show": "Use 3.14.2 or newer (3.13 also works). Avoid exactly 3.14.1.",
        "say": "Answer: three point one four point two లేదా కొత్తది వాడతాం, three point one three కూడా పనిచేస్తుంది; కానీ సరిగ్గా three point one four point one వద్దు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question two. ఇక్కడ pause చేసి చెప్పండి. మనం ఏ Python versions వాడతాం, ఏది వద్దు?",
      "Answer: three point one four point two లేదా కొత్తది వాడతాం, three point one three కూడా పనిచేస్తుంది; కానీ సరిగ్గా three point one four point one వద్దు."
    ]
  },
  {
    "id": "s05",
    "sceneNo": 5,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "TRY IT",
    "title": "Warm-up 3",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 05.1",
        "type": "QUESTION",
        "show": "On Windows, why type py install 3.14 first?",
        "say": "Question three. ఇక్కడ pause చేసి చెప్పండి. Windows లో py install three point one four ని ముందు ఎందుకు type చేస్తాం?"
      },
      {
        "label": "ANSWER 05.2",
        "type": "ANSWER",
        "show": "So Windows does not install the newest, 3.15, by itself.",
        "say": "Answer: Windows తనంతట తానుగా newest version అయిన three point fifteen ని install చేయకుండా ఉండటానికి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question three. ఇక్కడ pause చేసి చెప్పండి. Windows లో py install three point one four ని ముందు ఎందుకు type చేస్తాం?",
      "Answer: Windows తనంతట తానుగా newest version అయిన three point fifteen ని install చేయకుండా ఉండటానికి."
    ]
  },
  {
    "id": "s06",
    "sceneNo": 6,
    "chapter": "Chapter 2 - Idea 1: The editor and its three pieces",
    "kind": "EXPLAIN",
    "title": "Why an editor?",
    "diagram": null,
    "check": "I know why a code editor helps.",
    "steps": [
      {
        "label": "STEP 06.1",
        "type": "STEP",
        "show": "Code is just text",
        "say": "Code అంటే సాధారణ text మాత్రమే."
      },
      {
        "label": "STEP 06.2",
        "type": "STEP",
        "show": "You can write it in any text editor",
        "say": "మీరు దాన్ని Notepad లాంటి ఏ text editor లో అయినా రాయొచ్చు."
      },
      {
        "label": "STEP 06.3",
        "type": "STEP",
        "show": "A code editor adds colours, hints and a run button",
        "say": "కానీ ఒక code editor మీకు colours, smart hints, మరియు run button ఇచ్చి పనిని చాలా సులభం చేస్తుంది."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Code అంటే సాధారణ text మాత్రమే.",
      "మీరు దాన్ని Notepad లాంటి ఏ text editor లో అయినా రాయొచ్చు.",
      "కానీ ఒక code editor మీకు colours, smart hints, మరియు run button ఇచ్చి పనిని చాలా సులభం చేస్తుంది."
    ]
  },
  {
    "id": "s07",
    "sceneNo": 7,
    "chapter": "Chapter 2 - Idea 1: The editor and its three pieces",
    "kind": "EXPLAIN",
    "title": "What is VS Code?",
    "diagram": null,
    "check": "I can say what VS Code is.",
    "steps": [
      {
        "label": "STEP 07.1",
        "type": "STEP",
        "show": "VS Code is a free code editor",
        "say": "VS Code అనేది Microsoft తయారు చేసిన ఒక free code editor."
      },
      {
        "label": "STEP 07.2",
        "type": "STEP",
        "show": "It runs on Windows, macOS and Linux",
        "say": "ఇది Windows, macOS మరియు Linux అన్నింటిలోనూ చక్కగా పనిచేస్తుంది."
      },
      {
        "label": "STEP 07.3",
        "type": "STEP",
        "show": "Many developers use it",
        "say": "ప్రపంచవ్యాప్తంగా చాలా మంది developers దీన్నే వాడతారు."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "VS Code అనేది Microsoft తయారు చేసిన ఒక free code editor.",
      "ఇది Windows, macOS మరియు Linux అన్నింటిలోనూ చక్కగా పనిచేస్తుంది.",
      "ప్రపంచవ్యాప్తంగా చాలా మంది developers దీన్నే వాడతారు."
    ]
  },
  {
    "id": "s08",
    "sceneNo": 8,
    "chapter": "Chapter 2 - Idea 1: The editor and its three pieces",
    "kind": "EXPLAIN",
    "title": "The three pieces",
    "diagram": null,
    "check": "I can name the three pieces.",
    "steps": [
      {
        "label": "STEP 08.1",
        "type": "STEP",
        "show": "VS Code: the editor where you write",
        "say": "మొదటిది VS Code: మీరు code రాసి organize చేసే editor."
      },
      {
        "label": "STEP 08.2",
        "type": "STEP",
        "show": "Python extension: connects VS Code to Python",
        "say": "రెండోది Python extension: ఇది VS Code ని Python తో కలుపుతుంది."
      },
      {
        "label": "STEP 08.3",
        "type": "STEP",
        "show": "Python interpreter: runs your code",
        "say": "మూడోది Python interpreter: ఇది మీ code ని నిజంగా run చేసే program."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "మొదటిది VS Code: మీరు code రాసి organize చేసే editor.",
      "రెండోది Python extension: ఇది VS Code ని Python తో కలుపుతుంది.",
      "మూడోది Python interpreter: ఇది మీ code ని నిజంగా run చేసే program."
    ]
  },
  {
    "id": "s09",
    "sceneNo": 9,
    "chapter": "Chapter 2 - Idea 1: The editor and its three pieces",
    "kind": "EXPLAIN",
    "title": "What is an extension?",
    "diagram": null,
    "check": "I know the extension does not include Python.",
    "steps": [
      {
        "label": "STEP 09.1",
        "type": "STEP",
        "show": "An extension adds a new power to VS Code",
        "say": "Extension అంటే VS Code కి ఒక కొత్త శక్తిని ఇచ్చే add-on."
      },
      {
        "label": "STEP 09.2",
        "type": "STEP",
        "show": "The Python extension adds Python help",
        "say": "Python extension ద్వారా hints, running, మరియు తప్పులు step by step వెతికే debugging వస్తాయి."
      },
      {
        "label": "STEP 09.3",
        "type": "STEP",
        "show": "It does not include Python itself",
        "say": "కానీ ఇందులో Python స్వయంగా ఉండదు, మనం Video five లాగా interpreter ని వేరుగా install చేయాలి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Extension అంటే VS Code కి ఒక కొత్త శక్తిని ఇచ్చే add-on.",
      "Python extension ద్వారా hints, running, మరియు తప్పులు step by step వెతికే debugging వస్తాయి.",
      "కానీ ఇందులో Python స్వయంగా ఉండదు, మనం Video five లాగా interpreter ని వేరుగా install చేయాలి."
    ]
  },
  {
    "id": "s10",
    "sceneNo": 10,
    "chapter": "Chapter 2 - Idea 1: The editor and its three pieces",
    "kind": "EXPLAIN",
    "title": "A picture: the workshop",
    "diagram": null,
    "check": "I can use the workshop picture.",
    "steps": [
      {
        "label": "STEP 10.1",
        "type": "STEP",
        "show": "VS Code is the workbench",
        "say": "VS Code ని మీరు పనిచేసే ఒక workbench లా ఊహించుకోండి."
      },
      {
        "label": "STEP 10.2",
        "type": "STEP",
        "show": "The extension is the connector",
        "say": "Extension అనేది workbench ని Python తో కలిపే ఒక connector."
      },
      {
        "label": "STEP 10.3",
        "type": "STEP",
        "show": "The interpreter is the cook",
        "say": "Interpreter మీ recipe ని అక్షరం పొల్లుపోకుండా వండే cook లాంటిది — కానీ అది సొంతంగా guess చేయదు."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "VS Code ని మీరు పనిచేసే ఒక workbench లా ఊహించుకోండి.",
      "Extension అనేది workbench ని Python తో కలిపే ఒక connector.",
      "Interpreter మీ recipe ని అక్షరం పొల్లుపోకుండా వండే cook లాంటిది — కానీ అది సొంతంగా guess చేయదు."
    ]
  },
  {
    "id": "s11",
    "sceneNo": 11,
    "chapter": "Chapter 2 - Idea 1: The editor and its three pieces",
    "kind": "TRY IT",
    "title": "Try it: who runs the code?",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 11.1",
        "type": "QUESTION",
        "show": "Which piece actually runs your code?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. మీ code ని నిజంగా run చేసేది ఏ piece?"
      },
      {
        "label": "ANSWER 11.2",
        "type": "ANSWER",
        "show": "The Python interpreter.",
        "say": "Answer: Python interpreter."
      }
    ],
    "accent": "#0891B2",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. మీ code ని నిజంగా run చేసేది ఏ piece?",
      "Answer: Python interpreter."
    ]
  },
  {
    "id": "s12",
    "sceneNo": 12,
    "chapter": "Chapter 2 - Idea 1: The editor and its three pieces",
    "kind": "TRY IT",
    "title": "Try it: Python included?",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 12.1",
        "type": "QUESTION",
        "show": "Does the Python extension include Python?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Python extension లో Python ఉంటుందా?"
      },
      {
        "label": "ANSWER 12.2",
        "type": "ANSWER",
        "show": "No. You install the interpreter separately.",
        "say": "Answer: లేదు, Python interpreter ని వేరుగా install చేయాలి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Python extension లో Python ఉంటుందా?",
      "Answer: లేదు, Python interpreter ని వేరుగా install చేయాలి."
    ]
  },
  {
    "id": "s13",
    "sceneNo": 13,
    "chapter": "Chapter 2 - Idea 1: The editor and its three pieces",
    "kind": "RECAP",
    "title": "Recap: the three pieces",
    "diagram": null,
    "check": "I can explain the three pieces.",
    "steps": [
      {
        "label": "STEP 13.1",
        "type": "STEP",
        "show": "Editor, extension, interpreter",
        "say": "Recap: VS Code అనేది editor, Python extension connector లా పనిచేస్తుంది, మరియు interpreter code ని run చేస్తుంది."
      }
    ],
    "accent": "#0891B2",
    "estSec": 13,
    "lines": [
      "Recap: VS Code అనేది editor, Python extension connector లా పనిచేస్తుంది, మరియు interpreter code ని run చేస్తుంది."
    ]
  },
  {
    "id": "s14",
    "sceneNo": 14,
    "chapter": "Chapter 3 - Idea 2: Install VS Code",
    "kind": "EXPLAIN",
    "title": "Where to download",
    "diagram": null,
    "check": "I know the official download site.",
    "steps": [
      {
        "label": "STEP 14.1",
        "type": "STEP",
        "show": "Use the official site: code.visualstudio.com",
        "say": "కేవలం official site అయిన code dot visualstudio dot com నుండి మాత్రమే download చేయండి."
      },
      {
        "label": "STEP 14.2",
        "type": "STEP",
        "show": "Download the version for your system",
        "say": "మీ computer system కి సరిపోయే version ని ఎంచుకోండి."
      },
      {
        "label": "STEP 14.3",
        "type": "STEP",
        "show": "Do not use other download sites",
        "say": "వేరే ఇతర download websites ని అస్సలు వాడకండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "కేవలం official site అయిన code dot visualstudio dot com నుండి మాత్రమే download చేయండి.",
      "మీ computer system కి సరిపోయే version ని ఎంచుకోండి.",
      "వేరే ఇతర download websites ని అస్సలు వాడకండి."
    ]
  },
  {
    "id": "s15",
    "sceneNo": 15,
    "chapter": "Chapter 3 - Idea 2: Install VS Code",
    "kind": "EXPLAIN",
    "title": "Install on Windows",
    "diagram": null,
    "check": "I know the Windows steps.",
    "steps": [
      {
        "label": "STEP 15.1",
        "type": "STEP",
        "show": "Open the downloaded installer",
        "say": "Windows లో download చేసిన installer file ని open చేయండి."
      },
      {
        "label": "STEP 15.2",
        "type": "STEP",
        "show": "Accept the licence and click Next",
        "say": "Licence ని accept చేసి Next నొక్కండి."
      },
      {
        "label": "STEP 15.3",
        "type": "STEP",
        "show": "Keep the default options and finish",
        "say": "Default options అలాగే ఉంచి install పూర్తి చేయండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Windows లో download చేసిన installer file ని open చేయండి.",
      "Licence ని accept చేసి Next నొక్కండి.",
      "Default options అలాగే ఉంచి install పూర్తి చేయండి."
    ]
  },
  {
    "id": "s16",
    "sceneNo": 16,
    "chapter": "Chapter 3 - Idea 2: Install VS Code",
    "kind": "EXPLAIN",
    "title": "Install on macOS",
    "diagram": null,
    "check": "I know the macOS steps.",
    "steps": [
      {
        "label": "STEP 16.1",
        "type": "STEP",
        "show": "Open the downloaded file",
        "say": "Mac లో download చేసిన file ని open చేయండి."
      },
      {
        "label": "STEP 16.2",
        "type": "STEP",
        "show": "Drag VS Code into Applications",
        "say": "VS Code icon ని Applications folder లోకి drag చేయండి."
      },
      {
        "label": "STEP 16.3",
        "type": "STEP",
        "show": "Open it from Applications",
        "say": "తర్వాత Applications folder నుండి దాన్ని open చేయండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Mac లో download చేసిన file ని open చేయండి.",
      "VS Code icon ని Applications folder లోకి drag చేయండి.",
      "తర్వాత Applications folder నుండి దాన్ని open చేయండి."
    ]
  },
  {
    "id": "s17",
    "sceneNo": 17,
    "chapter": "Chapter 3 - Idea 2: Install VS Code",
    "kind": "EXPLAIN",
    "title": "Install on Linux",
    "diagram": null,
    "check": "I know where to start on Linux.",
    "steps": [
      {
        "label": "STEP 17.1",
        "type": "STEP",
        "show": "Use the official instructions for your Linux",
        "say": "Linux లో మీ distribution కి ఇచ్చిన official instructions follow అవ్వండి."
      },
      {
        "label": "STEP 17.2",
        "type": "STEP",
        "show": "Many systems use a package or a software store",
        "say": "చాలా Linux systems లో downloaded package లేదా software store వాడతారు."
      },
      {
        "label": "STEP 17.3",
        "type": "STEP",
        "show": "Then open VS Code from your apps menu",
        "say": "Install అయ్యాక apps menu నుండి VS Code ని open చేయండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Linux లో మీ distribution కి ఇచ్చిన official instructions follow అవ్వండి.",
      "చాలా Linux systems లో downloaded package లేదా software store వాడతారు.",
      "Install అయ్యాక apps menu నుండి VS Code ని open చేయండి."
    ]
  },
  {
    "id": "s18",
    "sceneNo": 18,
    "chapter": "Chapter 3 - Idea 2: Install VS Code",
    "kind": "EXPLAIN",
    "title": "The first launch",
    "diagram": null,
    "check": "I know what the first launch looks like.",
    "steps": [
      {
        "label": "STEP 18.1",
        "type": "STEP",
        "show": "VS Code opens with a Welcome page",
        "say": "మొదటిసారి VS Code open చేసినప్పుడు ఒక Welcome page కనిపిస్తుంది."
      },
      {
        "label": "STEP 18.2",
        "type": "STEP",
        "show": "It usually starts with a dark theme",
        "say": "సాధారణంగా ఇది dark theme తో మొదలవుతుంది."
      },
      {
        "label": "STEP 18.3",
        "type": "STEP",
        "show": "You can close the Welcome page",
        "say": "మీరు ఆ Welcome page ని సులభంగా close చేయొచ్చు."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "మొదటిసారి VS Code open చేసినప్పుడు ఒక Welcome page కనిపిస్తుంది.",
      "సాధారణంగా ఇది dark theme తో మొదలవుతుంది.",
      "మీరు ఆ Welcome page ని సులభంగా close చేయొచ్చు."
    ]
  },
  {
    "id": "s19",
    "sceneNo": 19,
    "chapter": "Chapter 3 - Idea 2: Install VS Code",
    "kind": "EXPLAIN",
    "title": "Parts of the window (1)",
    "diagram": null,
    "check": "I know three parts of the window.",
    "steps": [
      {
        "label": "STEP 19.1",
        "type": "STEP",
        "show": "Explorer: shows your folders and files",
        "say": "Left side లో ఉండే Explorer మీ folders మరియు files ని చూపిస్తుంది."
      },
      {
        "label": "STEP 19.2",
        "type": "STEP",
        "show": "Editor: the big middle area where you write",
        "say": "మధ్యలో ఉండే పెద్ద Editor భాగంలో మనం code రాస్తాం."
      },
      {
        "label": "STEP 19.3",
        "type": "STEP",
        "show": "Panel: the terminal appears at the bottom",
        "say": "కింద ఉండే Panel లో మనకు terminal కనిపిస్తుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Left side లో ఉండే Explorer మీ folders మరియు files ని చూపిస్తుంది.",
      "మధ్యలో ఉండే పెద్ద Editor భాగంలో మనం code రాస్తాం.",
      "కింద ఉండే Panel లో మనకు terminal కనిపిస్తుంది."
    ]
  },
  {
    "id": "s20",
    "sceneNo": 20,
    "chapter": "Chapter 3 - Idea 2: Install VS Code",
    "kind": "EXPLAIN",
    "title": "Parts of the window (2)",
    "diagram": null,
    "check": "I know three more parts of the window.",
    "steps": [
      {
        "label": "STEP 20.1",
        "type": "STEP",
        "show": "Activity bar: icons on the far left",
        "say": "అన్నిటికంటే ఎడమ వైపు చివర ఉండే icons column ని Activity bar అంటారు."
      },
      {
        "label": "STEP 20.2",
        "type": "STEP",
        "show": "Status bar: the strip at the bottom",
        "say": "అన్నిటికంటే కింద ఉండే సన్నని గీతను Status bar అంటారు."
      },
      {
        "label": "STEP 20.3",
        "type": "STEP",
        "show": "Command Palette: search for any command",
        "say": "Command Palette లో ఏ command అయినా వెతకొచ్చు — Windows లో Control Shift P, Mac లో Shift Command P."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "అన్నిటికంటే ఎడమ వైపు చివర ఉండే icons column ని Activity bar అంటారు.",
      "అన్నిటికంటే కింద ఉండే సన్నని గీతను Status bar అంటారు.",
      "Command Palette లో ఏ command అయినా వెతకొచ్చు — Windows లో Control Shift P, Mac లో Shift Command P."
    ]
  },
  {
    "id": "s21",
    "sceneNo": 21,
    "chapter": "Chapter 3 - Idea 2: Install VS Code",
    "kind": "TRY IT",
    "title": "Try it: which part?",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 21.1",
        "type": "QUESTION",
        "show": "Which part shows your folders and files?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. మీ folders మరియు files ని ఏ part చూపిస్తుంది?"
      },
      {
        "label": "ANSWER 21.2",
        "type": "ANSWER",
        "show": "The Explorer.",
        "say": "Answer: Explorer."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. మీ folders మరియు files ని ఏ part చూపిస్తుంది?",
      "Answer: Explorer."
    ]
  },
  {
    "id": "s22",
    "sceneNo": 22,
    "chapter": "Chapter 3 - Idea 2: Install VS Code",
    "kind": "TRY IT",
    "title": "Try it: Command Palette",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 22.1",
        "type": "QUESTION",
        "show": "Which keys open the Command Palette?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Command Palette ని ఏ keys open చేస్తాయి?"
      },
      {
        "label": "ANSWER 22.2",
        "type": "ANSWER",
        "show": "Ctrl+Shift+P. On a Mac: Shift+Command+P.",
        "say": "Answer: Control Shift P, Mac లో Shift Command P."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Command Palette ని ఏ keys open చేస్తాయి?",
      "Answer: Control Shift P, Mac లో Shift Command P."
    ]
  },
  {
    "id": "s23",
    "sceneNo": 23,
    "chapter": "Chapter 3 - Idea 2: Install VS Code",
    "kind": "RECAP",
    "title": "Recap: install and window",
    "diagram": null,
    "check": "I can install and name the parts of the window.",
    "steps": [
      {
        "label": "STEP 23.1",
        "type": "STEP",
        "show": "Install from the official site; know the window",
        "say": "Recap: Official site నుండి VS Code install చేసి, Explorer, editor, panel, activity bar, status bar భాగాలను గుర్తుంచుకోండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 13,
    "lines": [
      "Recap: Official site నుండి VS Code install చేసి, Explorer, editor, panel, activity bar, status bar భాగాలను గుర్తుంచుకోండి."
    ]
  },
  {
    "id": "s24",
    "sceneNo": 24,
    "chapter": "Chapter 4 - Idea 3: Make it comfortable",
    "kind": "EXPLAIN",
    "title": "Choose the Light Modern theme",
    "diagram": null,
    "check": "I can choose a theme.",
    "steps": [
      {
        "label": "STEP 24.1",
        "type": "STEP",
        "show": "Press Control K, then Control T",
        "say": "Control K నొక్కి, ఆ తర్వాత Control T నొక్కండి — Mac లో Control బదులు Command వాడండి."
      },
      {
        "label": "STEP 24.2",
        "type": "STEP",
        "show": "A list of colour themes opens",
        "say": "వెంటనే colour themes list open అవుతుంది."
      },
      {
        "label": "STEP 24.3",
        "type": "STEP",
        "show": "Choose Light Modern",
        "say": "అందులో Light Modern ని ఎంచుకోండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Control K నొక్కి, ఆ తర్వాత Control T నొక్కండి — Mac లో Control బదులు Command వాడండి.",
      "వెంటనే colour themes list open అవుతుంది.",
      "అందులో Light Modern ని ఎంచుకోండి."
    ]
  },
  {
    "id": "s25",
    "sceneNo": 25,
    "chapter": "Chapter 4 - Idea 3: Make it comfortable",
    "kind": "EXPLAIN",
    "title": "Why Light Modern?",
    "diagram": null,
    "check": "I know the theme is my choice.",
    "steps": [
      {
        "label": "STEP 25.1",
        "type": "STEP",
        "show": "We use Light Modern in this course",
        "say": "ఈ course videos లో మనం Light Modern theme వాడతాం."
      },
      {
        "label": "STEP 25.2",
        "type": "STEP",
        "show": "Dark themes are fine too",
        "say": "మీకు dark themes నచ్చితే అవి కూడా పర్వాలేదు."
      },
      {
        "label": "STEP 25.3",
        "type": "STEP",
        "show": "Pick what is easy on your eyes",
        "say": "మీ కళ్ళకు ఏది సౌకర్యంగా ఉంటుందో దాన్నే ఎంచుకోండి — ఇది నా సూచన మాత్రమే."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "ఈ course videos లో మనం Light Modern theme వాడతాం.",
      "మీకు dark themes నచ్చితే అవి కూడా పర్వాలేదు.",
      "మీ కళ్ళకు ఏది సౌకర్యంగా ఉంటుందో దాన్నే ఎంచుకోండి — ఇది నా సూచన మాత్రమే."
    ]
  },
  {
    "id": "s26",
    "sceneNo": 26,
    "chapter": "Chapter 4 - Idea 3: Make it comfortable",
    "kind": "EXPLAIN",
    "title": "Make the text bigger",
    "diagram": null,
    "check": "I can change the font size.",
    "steps": [
      {
        "label": "STEP 26.1",
        "type": "STEP",
        "show": "Open Settings: Control and comma",
        "say": "Control మరియు comma నొక్కి Settings open చేయండి."
      },
      {
        "label": "STEP 26.2",
        "type": "STEP",
        "show": "Search for font size",
        "say": "అక్కడ font size అని search చేయండి."
      },
      {
        "label": "STEP 26.3",
        "type": "STEP",
        "show": "Set a size you can read easily",
        "say": "చదవడానికి సులువుగా ఉండే size పెట్టుకోండి — చాలామందికి sixteen నుండి twenty మధ్య బాగుంటుంది."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Control మరియు comma నొక్కి Settings open చేయండి.",
      "అక్కడ font size అని search చేయండి.",
      "చదవడానికి సులువుగా ఉండే size పెట్టుకోండి — చాలామందికి sixteen నుండి twenty మధ్య బాగుంటుంది."
    ]
  },
  {
    "id": "s27",
    "sceneNo": 27,
    "chapter": "Chapter 4 - Idea 3: Make it comfortable",
    "kind": "EXPLAIN",
    "title": "Zoom the whole window",
    "diagram": null,
    "check": "I can zoom the window.",
    "steps": [
      {
        "label": "STEP 27.1",
        "type": "STEP",
        "show": "Zoom if the whole window is too small",
        "say": "మొత్తం window చాలా చిన్నగా అనిపిస్తే zoom చేసుకోవచ్చు."
      },
      {
        "label": "STEP 27.2",
        "type": "STEP",
        "show": "Use View, Appearance, Zoom In",
        "say": "దాని కోసం View menu లో Appearance, ఆపై Zoom In వాడండి."
      },
      {
        "label": "STEP 27.3",
        "type": "STEP",
        "show": "Change it back from the same menu",
        "say": "కావాలంటే అదే menu నుండి మళ్లీ మామూలు స్థితికి మార్చొచ్చు."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "మొత్తం window చాలా చిన్నగా అనిపిస్తే zoom చేసుకోవచ్చు.",
      "దాని కోసం View menu లో Appearance, ఆపై Zoom In వాడండి.",
      "కావాలంటే అదే menu నుండి మళ్లీ మామూలు స్థితికి మార్చొచ్చు."
    ]
  },
  {
    "id": "s28",
    "sceneNo": 28,
    "chapter": "Chapter 4 - Idea 3: Make it comfortable",
    "kind": "TRY IT",
    "title": "Try it: the theme keys",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 28.1",
        "type": "QUESTION",
        "show": "Which keys open the colour theme list?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Colour theme list ని ఏ keys open చేస్తాయి?"
      },
      {
        "label": "ANSWER 28.2",
        "type": "ANSWER",
        "show": "Control K, then Control T.",
        "say": "Answer: Control K, ఆ తర్వాత Control T."
      }
    ],
    "accent": "#D97706",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Colour theme list ని ఏ keys open చేస్తాయి?",
      "Answer: Control K, ఆ తర్వాత Control T."
    ]
  },
  {
    "id": "s29",
    "sceneNo": 29,
    "chapter": "Chapter 4 - Idea 3: Make it comfortable",
    "kind": "TRY IT",
    "title": "Try it: bigger text",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 29.1",
        "type": "QUESTION",
        "show": "Where do you change the editor font size?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Editor font size ని ఎక్కడ మారుస్తారు?"
      },
      {
        "label": "ANSWER 29.2",
        "type": "ANSWER",
        "show": "In Settings: search for font size.",
        "say": "Answer: Settings లోకి వెళ్లి font size అని search చేయాలి."
      }
    ],
    "accent": "#D97706",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Editor font size ని ఎక్కడ మారుస్తారు?",
      "Answer: Settings లోకి వెళ్లి font size అని search చేయాలి."
    ]
  },
  {
    "id": "s30",
    "sceneNo": 30,
    "chapter": "Chapter 4 - Idea 3: Make it comfortable",
    "kind": "RECAP",
    "title": "Recap: make it comfortable",
    "diagram": null,
    "check": "I can set up the look of VS Code.",
    "steps": [
      {
        "label": "STEP 30.1",
        "type": "STEP",
        "show": "Light Modern theme and readable text",
        "say": "Recap: Control K Control T తో Light Modern ఎంచుకోండి, మరియు Settings లో font size, zoom తో సులువుగా కనిపించేలా చేయండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 13,
    "lines": [
      "Recap: Control K Control T తో Light Modern ఎంచుకోండి, మరియు Settings లో font size, zoom తో సులువుగా కనిపించేలా చేయండి."
    ]
  },
  {
    "id": "s31",
    "sceneNo": 31,
    "chapter": "Chapter 5 - Idea 4: The Python extension",
    "kind": "EXPLAIN",
    "title": "Open the Extensions view",
    "diagram": null,
    "check": "I can open the Extensions view.",
    "steps": [
      {
        "label": "STEP 31.1",
        "type": "STEP",
        "show": "Press Control Shift X",
        "say": "Control, Shift మరియు X నొక్కండి — Mac లో Shift Command X."
      },
      {
        "label": "STEP 31.2",
        "type": "STEP",
        "show": "The Extensions view opens",
        "say": "Left side లో Extensions view open అవుతుంది."
      },
      {
        "label": "STEP 31.3",
        "type": "STEP",
        "show": "Type Python in the search box",
        "say": "అక్కడ ఉన్న search box లో Python అని type చేయండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Control, Shift మరియు X నొక్కండి — Mac లో Shift Command X.",
      "Left side లో Extensions view open అవుతుంది.",
      "అక్కడ ఉన్న search box లో Python అని type చేయండి."
    ]
  },
  {
    "id": "s32",
    "sceneNo": 32,
    "chapter": "Chapter 5 - Idea 4: The Python extension",
    "kind": "EXPLAIN",
    "title": "Choose the right extension",
    "diagram": null,
    "check": "I can install the Python extension.",
    "steps": [
      {
        "label": "STEP 32.1",
        "type": "STEP",
        "show": "Pick the one called Python",
        "say": "ఆ list లో సరిగ్గా Python అని ఉన్నదాన్ని ఎంచుకోండి."
      },
      {
        "label": "STEP 32.2",
        "type": "STEP",
        "show": "Check: the publisher is Microsoft",
        "say": "దాని publisher పేరు Microsoft అని తప్పకుండా check చేయండి."
      },
      {
        "label": "STEP 32.3",
        "type": "STEP",
        "show": "Click Install and wait",
        "say": "ఆపై Install నొక్కి పూర్తయ్యే వరకు ఆగండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఆ list లో సరిగ్గా Python అని ఉన్నదాన్ని ఎంచుకోండి.",
      "దాని publisher పేరు Microsoft అని తప్పకుండా check చేయండి.",
      "ఆపై Install నొక్కి పూర్తయ్యే వరకు ఆగండి."
    ]
  },
  {
    "id": "s33",
    "sceneNo": 33,
    "chapter": "Chapter 5 - Idea 4: The Python extension",
    "kind": "EXPLAIN",
    "title": "Be careful with extensions",
    "diagram": null,
    "check": "I know how to be careful with extensions.",
    "steps": [
      {
        "label": "STEP 33.1",
        "type": "STEP",
        "show": "Extensions can run code on your computer",
        "say": "Extensions మీ computer లో code ని run చేయగలవు కాబట్టి జాగ్రత్త అవసరం."
      },
      {
        "label": "STEP 33.2",
        "type": "STEP",
        "show": "Install only well-known ones",
        "say": "కేవలం బాగా పేరున్న, నమ్మకమైన extensions మాత్రమే install చేయండి."
      },
      {
        "label": "STEP 33.3",
        "type": "STEP",
        "show": "Check the publisher and install count",
        "say": "Install చేసే ముందు publisher పేరు మరియు ఎంతమంది install చేశారో చూడండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Extensions మీ computer లో code ని run చేయగలవు కాబట్టి జాగ్రత్త అవసరం.",
      "కేవలం బాగా పేరున్న, నమ్మకమైన extensions మాత్రమే install చేయండి.",
      "Install చేసే ముందు publisher పేరు మరియు ఎంతమంది install చేశారో చూడండి."
    ]
  },
  {
    "id": "s34",
    "sceneNo": 34,
    "chapter": "Chapter 5 - Idea 4: The Python extension",
    "kind": "EXPLAIN",
    "title": "What you get",
    "diagram": null,
    "check": "I know what the extension adds.",
    "steps": [
      {
        "label": "STEP 34.1",
        "type": "STEP",
        "show": "Hints and colours for Python code",
        "say": "ఈ extension వల్ల Python code కి smart hints మరియు colours వస్తాయి."
      },
      {
        "label": "STEP 34.2",
        "type": "STEP",
        "show": "A Run Python File button",
        "say": "ఒక్క click తో run చేసే Run Python File button వస్తుంది."
      },
      {
        "label": "STEP 34.3",
        "type": "STEP",
        "show": "The Python Debugger comes with it",
        "say": "దీనితో పాటు Python Debugger extension కూడా automatic గా install అవుతుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఈ extension వల్ల Python code కి smart hints మరియు colours వస్తాయి.",
      "ఒక్క click తో run చేసే Run Python File button వస్తుంది.",
      "దీనితో పాటు Python Debugger extension కూడా automatic గా install అవుతుంది."
    ]
  },
  {
    "id": "s35",
    "sceneNo": 35,
    "chapter": "Chapter 5 - Idea 4: The Python extension",
    "kind": "EXPLAIN",
    "title": "Choose your Python",
    "diagram": null,
    "check": "I can choose my interpreter.",
    "steps": [
      {
        "label": "STEP 35.1",
        "type": "STEP",
        "show": "Open the Command Palette",
        "say": "Control Shift P తో Command Palette open చేయండి."
      },
      {
        "label": "STEP 35.2",
        "type": "STEP",
        "show": "Type: Python: Select Interpreter",
        "say": "అందులో Python, colon, Select Interpreter అని type చేయండి."
      },
      {
        "label": "STEP 35.3",
        "type": "STEP",
        "show": "Choose Python 3.14.2 or newer, or 3.13",
        "say": "Python three point fourteen point two లేదా కొత్తది, లేదా three point thirteen ఎంచుకోండి — list ఖాళీగా ఉంటే ఆ fix తర్వాత చూద్దాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Control Shift P తో Command Palette open చేయండి.",
      "అందులో Python, colon, Select Interpreter అని type చేయండి.",
      "Python three point fourteen point two లేదా కొత్తది, లేదా three point thirteen ఎంచుకోండి — list ఖాళీగా ఉంటే ఆ fix తర్వాత చూద్దాం."
    ]
  },
  {
    "id": "s36",
    "sceneNo": 36,
    "chapter": "Chapter 5 - Idea 4: The Python extension",
    "kind": "EXPLAIN",
    "title": "The status bar shows your choice",
    "diagram": null,
    "check": "I know where my choice is shown.",
    "steps": [
      {
        "label": "STEP 36.1",
        "type": "STEP",
        "show": "The Status Bar shows your choice",
        "say": "మీరు ఎంచుకున్న interpreter పేరు కింద Status Bar లో కనిపిస్తుంది."
      },
      {
        "label": "STEP 36.2",
        "type": "STEP",
        "show": "Later we make a project environment",
        "say": "తర్వాత course లో ప్రతి project కోసం ప్రత్యేక environment తయారు చేస్తాం."
      },
      {
        "label": "STEP 36.3",
        "type": "STEP",
        "show": "Then you will select that one instead",
        "say": "అప్పుడు దాన్ని ఎంచుకుంటే సరిపోతుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "మీరు ఎంచుకున్న interpreter పేరు కింద Status Bar లో కనిపిస్తుంది.",
      "తర్వాత course లో ప్రతి project కోసం ప్రత్యేక environment తయారు చేస్తాం.",
      "అప్పుడు దాన్ని ఎంచుకుంటే సరిపోతుంది."
    ]
  },
  {
    "id": "s37",
    "sceneNo": 37,
    "chapter": "Chapter 5 - Idea 4: The Python extension",
    "kind": "TRY IT",
    "title": "Try it: the publisher",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 37.1",
        "type": "QUESTION",
        "show": "Who publishes the Python extension you install?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. మీరు install చేసే Python extension ని ఎవరు publish చేస్తారు?"
      },
      {
        "label": "ANSWER 37.2",
        "type": "ANSWER",
        "show": "Microsoft.",
        "say": "Answer: Microsoft."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. మీరు install చేసే Python extension ని ఎవరు publish చేస్తారు?",
      "Answer: Microsoft."
    ]
  },
  {
    "id": "s38",
    "sceneNo": 38,
    "chapter": "Chapter 5 - Idea 4: The Python extension",
    "kind": "TRY IT",
    "title": "Try it: choose the version",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 38.1",
        "type": "QUESTION",
        "show": "Which command chooses the Python version?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Python version ని ఏ command ఎంచుకుంటుంది?"
      },
      {
        "label": "ANSWER 38.2",
        "type": "ANSWER",
        "show": "Python: Select Interpreter.",
        "say": "Answer: Python, colon, Select Interpreter."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Python version ని ఏ command ఎంచుకుంటుంది?",
      "Answer: Python, colon, Select Interpreter."
    ]
  },
  {
    "id": "s39",
    "sceneNo": 39,
    "chapter": "Chapter 5 - Idea 4: The Python extension",
    "kind": "RECAP",
    "title": "Recap: the extension",
    "diagram": null,
    "check": "I can set up the Python extension.",
    "steps": [
      {
        "label": "STEP 39.1",
        "type": "STEP",
        "show": "Install the extension, choose the interpreter",
        "say": "Recap: Microsoft నుండి Python extension install చేసి, Command Palette ద్వారా మీ interpreter ని ఎంచుకోండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 13,
    "lines": [
      "Recap: Microsoft నుండి Python extension install చేసి, Command Palette ద్వారా మీ interpreter ని ఎంచుకోండి."
    ]
  },
  {
    "id": "s40",
    "sceneNo": 40,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Open your course folder",
    "diagram": null,
    "check": "I can open my course folder.",
    "steps": [
      {
        "label": "STEP 40.1",
        "type": "STEP",
        "show": "Create a folder AI-Engineer-Course in Documents",
        "say": "ముందుగా మీ Documents folder లో AI-Engineer-Course అనే పేరుతో ఒక folder తయారు చేయండి."
      },
      {
        "label": "STEP 40.2",
        "type": "STEP",
        "show": "In VS Code: File, then Open Folder",
        "say": "VS Code లో File menu లోకి వెళ్లి Open Folder నొక్కండి."
      },
      {
        "label": "STEP 40.3",
        "type": "STEP",
        "show": "Choose that folder and open it",
        "say": "ఆ AI-Engineer-Course folder ని ఎంచుకొని open చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "ముందుగా మీ Documents folder లో AI-Engineer-Course అనే పేరుతో ఒక folder తయారు చేయండి.",
      "VS Code లో File menu లోకి వెళ్లి Open Folder నొక్కండి.",
      "ఆ AI-Engineer-Course folder ని ఎంచుకొని open చేయండి."
    ]
  },
  {
    "id": "s41",
    "sceneNo": 41,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Do you trust this folder?",
    "diagram": null,
    "check": "I know when to trust a folder.",
    "steps": [
      {
        "label": "STEP 41.1",
        "type": "STEP",
        "show": "VS Code may ask: do you trust this folder?",
        "say": "VS Code మిమ్మల్ని ఈ folder ని trust చేస్తారా అని అడగొచ్చు."
      },
      {
        "label": "STEP 41.2",
        "type": "STEP",
        "show": "For your own folder, choose Yes",
        "say": "మీరు సొంతంగా తయారు చేసిన folder కాబట్టి Yes అని ఎంచుకోండి."
      },
      {
        "label": "STEP 41.3",
        "type": "STEP",
        "show": "Never trust a folder from a stranger",
        "say": "తెలియని వాళ్ల నుండి వచ్చిన folder ని మాత్రం ఎప్పుడూ trust చేయకండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "VS Code మిమ్మల్ని ఈ folder ని trust చేస్తారా అని అడగొచ్చు.",
      "మీరు సొంతంగా తయారు చేసిన folder కాబట్టి Yes అని ఎంచుకోండి.",
      "తెలియని వాళ్ల నుండి వచ్చిన folder ని మాత్రం ఎప్పుడూ trust చేయకండి."
    ]
  },
  {
    "id": "s42",
    "sceneNo": 42,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Problem 1: no extension found",
    "diagram": null,
    "check": "I know the first fix.",
    "steps": [
      {
        "label": "STEP 42.1",
        "type": "STEP",
        "show": "The Python extension does not appear",
        "say": "Search చేసినప్పుడు Python extension కనిపించకపోతే కంగారు పడకండి."
      },
      {
        "label": "STEP 42.2",
        "type": "STEP",
        "show": "Check the spelling and the publisher",
        "say": "Python spelling మరియు Microsoft publisher సరిగ్గా చూసుకోండి."
      },
      {
        "label": "STEP 42.3",
        "type": "STEP",
        "show": "Check your internet and restart VS Code",
        "say": "మీ internet connection check చేసి VS Code ని restart చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Search చేసినప్పుడు Python extension కనిపించకపోతే కంగారు పడకండి.",
      "Python spelling మరియు Microsoft publisher సరిగ్గా చూసుకోండి.",
      "మీ internet connection check చేసి VS Code ని restart చేయండి."
    ]
  },
  {
    "id": "s43",
    "sceneNo": 43,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Problem 2: empty interpreter list",
    "diagram": null,
    "check": "I know the second fix.",
    "steps": [
      {
        "label": "STEP 43.1",
        "type": "STEP",
        "show": "The interpreter list is empty",
        "say": "కొన్నిసార్లు interpreter list పూర్తిగా ఖాళీగా కనిపించొచ్చు."
      },
      {
        "label": "STEP 43.2",
        "type": "STEP",
        "show": "VS Code may not have noticed Python",
        "say": "మీరు కొత్తగా వేసిన Python ని VS Code ఇంకా గుర్తించి ఉండకపోవచ్చు."
      },
      {
        "label": "STEP 43.3",
        "type": "STEP",
        "show": "Fix: close and reopen VS Code",
        "say": "Fix: VS Code ని పూర్తిగా close చేసి మళ్లీ open చేయండి, మరియు Video five లాగా Python install అయిందో check చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "కొన్నిసార్లు interpreter list పూర్తిగా ఖాళీగా కనిపించొచ్చు.",
      "మీరు కొత్తగా వేసిన Python ని VS Code ఇంకా గుర్తించి ఉండకపోవచ్చు.",
      "Fix: VS Code ని పూర్తిగా close చేసి మళ్లీ open చేయండి, మరియు Video five లాగా Python install అయిందో check చేయండి."
    ]
  },
  {
    "id": "s44",
    "sceneNo": 44,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Problem 3: the wrong version",
    "diagram": null,
    "check": "I know the third fix.",
    "steps": [
      {
        "label": "STEP 44.1",
        "type": "STEP",
        "show": "The wrong version is selected",
        "say": "ఒకవేళ పొరపాటున తప్పు Python version select అయి ఉంటే దాన్ని మార్చొచ్చు."
      },
      {
        "label": "STEP 44.2",
        "type": "STEP",
        "show": "Open Select Interpreter again",
        "say": "మళ్లీ Python: Select Interpreter command ని open చేయండి."
      },
      {
        "label": "STEP 44.3",
        "type": "STEP",
        "show": "Choose 3.14.2 or newer; avoid exactly 3.14.1",
        "say": "Three point fourteen point two లేదా కొత్తది ఎంచుకోండి — సరిగ్గా three point fourteen point one ని మాత్రం వదిలేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "ఒకవేళ పొరపాటున తప్పు Python version select అయి ఉంటే దాన్ని మార్చొచ్చు.",
      "మళ్లీ Python: Select Interpreter command ని open చేయండి.",
      "Three point fourteen point two లేదా కొత్తది ఎంచుకోండి — సరిగ్గా three point fourteen point one ని మాత్రం వదిలేయండి."
    ]
  },
  {
    "id": "s45",
    "sceneNo": 45,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Install safely",
    "diagram": null,
    "check": "I know how to stay safe.",
    "steps": [
      {
        "label": "STEP 45.1",
        "type": "STEP",
        "show": "Download only from the official site",
        "say": "VS Code ని ఎప్పుడూ official site నుండి మాత్రమే download చేయండి."
      },
      {
        "label": "STEP 45.2",
        "type": "STEP",
        "show": "Install only well-known extensions",
        "say": "నమ్మకమైన publishers తయారు చేసిన, బాగా తెలిసిన extensions మాత్రమే install చేయండి."
      },
      {
        "label": "STEP 45.3",
        "type": "STEP",
        "show": "Never share passwords to get help",
        "say": "Help అడిగేటప్పుడు మీ passwords లేదా private details అస్సలు share చేయకండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "VS Code ని ఎప్పుడూ official site నుండి మాత్రమే download చేయండి.",
      "నమ్మకమైన publishers తయారు చేసిన, బాగా తెలిసిన extensions మాత్రమే install చేయండి.",
      "Help అడిగేటప్పుడు మీ passwords లేదా private details అస్సలు share చేయకండి."
    ]
  },
  {
    "id": "s46",
    "sceneNo": 46,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "TRY IT",
    "title": "Try it: empty list",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 46.1",
        "type": "QUESTION",
        "show": "The interpreter list is empty. What do you try first?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Interpreter list ఖాళీగా ఉంటే మొదట ఏం చేయాలి?"
      },
      {
        "label": "ANSWER 46.2",
        "type": "ANSWER",
        "show": "Close and reopen VS Code; check Python is installed.",
        "say": "Answer: VS Code ని close చేసి మళ్లీ open చేయండి, మరియు Python install అయిందో check చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Interpreter list ఖాళీగా ఉంటే మొదట ఏం చేయాలి?",
      "Answer: VS Code ని close చేసి మళ్లీ open చేయండి, మరియు Python install అయిందో check చేయండి."
    ]
  },
  {
    "id": "s47",
    "sceneNo": 47,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "TRY IT",
    "title": "Try it: wrong version",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 47.1",
        "type": "QUESTION",
        "show": "The wrong version is selected. How do you change it?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. తప్పు version select అయి ఉంటే ఎలా మారుస్తారు?"
      },
      {
        "label": "ANSWER 47.2",
        "type": "ANSWER",
        "show": "Command Palette, then Python: Select Interpreter.",
        "say": "Answer: Command Palette open చేసి Python, colon, Select Interpreter ఎంచుకోవాలి."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. తప్పు version select అయి ఉంటే ఎలా మారుస్తారు?",
      "Answer: Command Palette open చేసి Python, colon, Select Interpreter ఎంచుకోవాలి."
    ]
  },
  {
    "id": "s48",
    "sceneNo": 48,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Your checklist",
    "diagram": null,
    "check": "I can check my own setup.",
    "steps": [
      {
        "label": "STEP 48.1",
        "type": "STEP",
        "show": "VS Code opens on your computer",
        "say": "మీ computer లో VS Code సరిగ్గా open అవుతోంది."
      },
      {
        "label": "STEP 48.2",
        "type": "STEP",
        "show": "Light Modern theme and readable text",
        "say": "Light Modern theme మరియు కళ్ళకు సులువుగా చదివే font size సిద్ధంగా ఉన్నాయి."
      },
      {
        "label": "STEP 48.3",
        "type": "STEP",
        "show": "The extension is installed and an interpreter chosen",
        "say": "Python extension install అయింది, మరియు interpreter ని ఎంచుకున్నారు — Video eight లో Python file open చేసినప్పుడు ఇది స్పష్టంగా కనిపిస్తుంది."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "మీ computer లో VS Code సరిగ్గా open అవుతోంది.",
      "Light Modern theme మరియు కళ్ళకు సులువుగా చదివే font size సిద్ధంగా ఉన్నాయి.",
      "Python extension install అయింది, మరియు interpreter ని ఎంచుకున్నారు — Video eight లో Python file open చేసినప్పుడు ఇది స్పష్టంగా కనిపిస్తుంది."
    ]
  },
  {
    "id": "s49",
    "sceneNo": 49,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "How to review this video",
    "diagram": null,
    "check": "I know when to review.",
    "steps": [
      {
        "label": "STEP 49.1",
        "type": "STEP",
        "show": "Review after 1 day",
        "say": "ఈ video ని one day తర్వాత ఒకసారి review చేయండి."
      },
      {
        "label": "STEP 49.2",
        "type": "STEP",
        "show": "Review again after 1 week",
        "say": "తర్వాత one week కి మళ్లీ review చేయండి."
      },
      {
        "label": "STEP 49.3",
        "type": "STEP",
        "show": "And once more after 1 month",
        "say": "చివరగా one month తర్వాత ఇంకోసారి గుర్తు తెచ్చుకోండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "ఈ video ని one day తర్వాత ఒకసారి review చేయండి.",
      "తర్వాత one week కి మళ్లీ review చేయండి.",
      "చివరగా one month తర్వాత ఇంకోసారి గుర్తు తెచ్చుకోండి."
    ]
  },
  {
    "id": "s50",
    "sceneNo": 50,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Your next step",
    "diagram": null,
    "check": "I know my next step.",
    "steps": [
      {
        "label": "STEP 50.1",
        "type": "STEP",
        "show": "Next: Video 7: The terminal",
        "say": "తర్వాత Video seven లో terminal గురించి నేర్చుకుంటాం."
      },
      {
        "label": "STEP 50.2",
        "type": "STEP",
        "show": "You will learn five commands",
        "say": "అందులో five ముఖ్యమైన commands నేర్చుకొని, మీ project folder ని తయారు చేస్తారు."
      },
      {
        "label": "STEP 50.3",
        "type": "STEP",
        "show": "Keep your notebook ready",
        "say": "మీ notebook ని ready గా పెట్టుకోండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "తర్వాత Video seven లో terminal గురించి నేర్చుకుంటాం.",
      "అందులో five ముఖ్యమైన commands నేర్చుకొని, మీ project folder ని తయారు చేస్తారు.",
      "మీ notebook ని ready గా పెట్టుకోండి."
    ]
  },
  {
    "id": "s51",
    "sceneNo": 51,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "RECAP",
    "title": "Final recap",
    "diagram": null,
    "check": "I can explain all four ideas.",
    "steps": [
      {
        "label": "STEP 51.1",
        "type": "STEP",
        "show": "Editor, install, look, extension",
        "say": "Final recap: Editor అంటే ఏమిటో, VS Code install చేయడం, look set చేయడం, మరియు Python extension గురించి నేర్చుకున్నాం."
      },
      {
        "label": "STEP 51.2",
        "type": "STEP",
        "show": "Three pieces: editor, extension, interpreter",
        "say": "Editor, extension మరియు interpreter అనే three pieces కలిసి పనిచేస్తాయి."
      },
      {
        "label": "STEP 51.3",
        "type": "STEP",
        "show": "You control the pace",
        "say": "Learning pace మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Final recap: Editor అంటే ఏమిటో, VS Code install చేయడం, look set చేయడం, మరియు Python extension గురించి నేర్చుకున్నాం.",
      "Editor, extension మరియు interpreter అనే three pieces కలిసి పనిచేస్తాయి.",
      "Learning pace మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
    ]
  },
  {
    "id": "s52",
    "sceneNo": 52,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Next: Video 7",
    "diagram": "next_v7",
    "check": "",
    "steps": [
      {
        "label": "STEP 52.1",
        "type": "STEP",
        "show": "Next Video 7: The Terminal & Five Essential Commands",
        "say": "తర్వాత Video seven లో terminal లో five ముఖ్యమైన commands వాడి, మన project workspace ని ఎలా నడపాలో చూద్దాం."
      },
      {
        "label": "STEP 52.2",
        "type": "STEP",
        "show": "See you in Video 7 — మళ్ళీ కలుద్దాం!",
        "say": "Video seven లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "తర్వాత Video seven లో terminal లో five ముఖ్యమైన commands వాడి, మన project workspace ని ఎలా నడపాలో చూద్దాం.",
      "Video seven లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
    ]
  }
];
