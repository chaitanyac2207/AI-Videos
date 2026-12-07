// Auto-generated from scripts/build_script_v5.py
// VIDEO 5 (Pack v4): Install Python and check the version (54 Section 7 scenes / 142 steps + Scene 55 teaser = 55 scenes, 144 steps)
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
        "show": "Video 5: Install Python",
        "say": "నమస్కారం! Video five కి welcome. ఈ రోజు మీ computer లో Python ని ఎలా install చేయాలో చూద్దాం."
      },
      {
        "label": "STEP 01.2",
        "type": "STEP",
        "show": "Four ideas: Python, version, terminal, install",
        "say": "ఈ రోజు Python అంటే ఏమిటి, ఏ version వాడాలి, terminal ఎలా open చేయాలి, మరియు install చేయడం అనే four ideas నేర్చుకుందాం."
      },
      {
        "label": "STEP 01.3",
        "type": "STEP",
        "show": "Take your time. Nothing is rushed.",
        "say": "తొందర ఏమీ లేదు, ప్రతి step ని నెమ్మదిగా, జాగ్రత్తగా చేద్దాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "నమస్కారం! Video five కి welcome. ఈ రోజు మీ computer లో Python ని ఎలా install చేయాలో చూద్దాం.",
      "ఈ రోజు Python అంటే ఏమిటి, ఏ version వాడాలి, terminal ఎలా open చేయాలి, మరియు install చేయడం అనే four ideas నేర్చుకుందాం.",
      "తొందర ఏమీ లేదు, ప్రతి step ని నెమ్మదిగా, జాగ్రత్తగా చేద్దాం."
    ]
  },
  {
    "id": "s02",
    "sceneNo": 2,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "EXPLAIN",
    "title": "Why this video",
    "diagram": null,
    "check": "I know why a careful setup matters.",
    "steps": [
      {
        "label": "STEP 02.1",
        "type": "STEP",
        "show": "Python is the main tool of this course",
        "say": "ఈ మొత్తం course లో Python అనేదే మన ముఖ్యమైన tool."
      },
      {
        "label": "STEP 02.2",
        "type": "STEP",
        "show": "We install it carefully, once",
        "say": "అందుకే ఒక్కసారి జాగ్రత్తగా దాన్ని install చేసుకుందాం."
      },
      {
        "label": "STEP 02.3",
        "type": "STEP",
        "show": "A correct setup saves hours later",
        "say": "Setup సరిగ్గా ఉంటే తర్వాత చాలా గంటల సమయం ఆదా అవుతుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఈ మొత్తం course లో Python అనేదే మన ముఖ్యమైన tool.",
      "అందుకే ఒక్కసారి జాగ్రత్తగా దాన్ని install చేసుకుందాం.",
      "Setup సరిగ్గా ఉంటే తర్వాత చాలా గంటల సమయం ఆదా అవుతుంది."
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
        "show": "Which two study methods help most?",
        "say": "Video four నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. ఏ two study methods ఎక్కువ help చేస్తాయి?"
      },
      {
        "label": "ANSWER 03.2",
        "type": "ANSWER",
        "show": "Practice testing and spaced practice.",
        "say": "Answer: practice testing మరియు spaced practice."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Video four నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. ఏ two study methods ఎక్కువ help చేస్తాయి?",
      "Answer: practice testing మరియు spaced practice."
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
        "show": "When do we review a video?",
        "say": "Question two. ఇక్కడ pause చేసి చెప్పండి. ఒక video ని ఎప్పుడు review చేస్తాం?"
      },
      {
        "label": "ANSWER 04.2",
        "type": "ANSWER",
        "show": "After 1 day, 1 week and 1 month.",
        "say": "Answer: One day, one week, మరియు one month తర్వాత."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question two. ఇక్కడ pause చేసి చెప్పండి. ఒక video ని ఎప్పుడు review చేస్తాం?",
      "Answer: One day, one week, మరియు one month తర్వాత."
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
        "show": "What goes into an error log?",
        "say": "Question three. ఇక్కడ pause చేసి చెప్పండి. Error log లో ఏమేం రాస్తాం?"
      },
      {
        "label": "ANSWER 05.2",
        "type": "ANSWER",
        "show": "The error message, the cause and the fix.",
        "say": "Answer: error message, దాని cause, మరియు దాని fix."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question three. ఇక్కడ pause చేసి చెప్పండి. Error log లో ఏమేం రాస్తాం?",
      "Answer: error message, దాని cause, మరియు దాని fix."
    ]
  },
  {
    "id": "s06",
    "sceneNo": 6,
    "chapter": "Chapter 2 - Idea 1: What Python is, and which version",
    "kind": "EXPLAIN",
    "title": "Why install Python?",
    "diagram": null,
    "check": "I know why Python must be installed.",
    "steps": [
      {
        "label": "STEP 06.1",
        "type": "STEP",
        "show": "Your computer does not know Python",
        "say": "మీ computer కి తనంతట తానుగా Python అర్థం కాదు."
      },
      {
        "label": "STEP 06.2",
        "type": "STEP",
        "show": "It needs a helper program",
        "say": "దాన్ని అర్థం చేసుకోవడానికి ఒక helper program కావాలి."
      },
      {
        "label": "STEP 06.3",
        "type": "STEP",
        "show": "That helper is the Python interpreter",
        "say": "ఆ helper program నే Python interpreter అంటారు."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "మీ computer కి తనంతట తానుగా Python అర్థం కాదు.",
      "దాన్ని అర్థం చేసుకోవడానికి ఒక helper program కావాలి.",
      "ఆ helper program నే Python interpreter అంటారు."
    ]
  },
  {
    "id": "s07",
    "sceneNo": 7,
    "chapter": "Chapter 2 - Idea 1: What Python is, and which version",
    "kind": "EXPLAIN",
    "title": "What is the interpreter?",
    "diagram": null,
    "check": "I can say what the interpreter is.",
    "steps": [
      {
        "label": "STEP 07.1",
        "type": "STEP",
        "show": "Interpreter: reads and runs your instructions",
        "say": "Interpreter అంటే మీ Python instructions ని చదివి, వాటిని అమలు చేసే program."
      },
      {
        "label": "STEP 07.2",
        "type": "STEP",
        "show": "Installing Python installs the interpreter",
        "say": "Python install చేస్తే ఆ interpreter మీ computer లోకి వస్తుంది."
      },
      {
        "label": "STEP 07.3",
        "type": "STEP",
        "show": "Python is free to download",
        "say": "Python పూర్తిగా free, ఎటువంటి డబ్బులు లేకుండా download చేసుకోవచ్చు."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Interpreter అంటే మీ Python instructions ని చదివి, వాటిని అమలు చేసే program.",
      "Python install చేస్తే ఆ interpreter మీ computer లోకి వస్తుంది.",
      "Python పూర్తిగా free, ఎటువంటి డబ్బులు లేకుండా download చేసుకోవచ్చు."
    ]
  },
  {
    "id": "s08",
    "sceneNo": 8,
    "chapter": "Chapter 2 - Idea 1: What Python is, and which version",
    "kind": "EXPLAIN",
    "title": "Version numbers",
    "diagram": null,
    "check": "I can read a version number.",
    "steps": [
      {
        "label": "STEP 08.1",
        "type": "STEP",
        "show": "A version number has three parts",
        "say": "ప్రతి Python version number లో three parts ఉంటాయి."
      },
      {
        "label": "STEP 08.2",
        "type": "STEP",
        "show": "Example: 3.14.6",
        "say": "ఉదాహరణకి, three point one four point six."
      },
      {
        "label": "STEP 08.3",
        "type": "STEP",
        "show": "3 is major, 14 is minor, 6 is micro",
        "say": "ఇందులో three అనేది major, fourteen అనేది minor, మరియు six అనేది చిన్న fixes ఉండే micro part."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "ప్రతి Python version number లో three parts ఉంటాయి.",
      "ఉదాహరణకి, three point one four point six.",
      "ఇందులో three అనేది major, fourteen అనేది minor, మరియు six అనేది చిన్న fixes ఉండే micro part."
    ]
  },
  {
    "id": "s09",
    "sceneNo": 9,
    "chapter": "Chapter 2 - Idea 1: What Python is, and which version",
    "kind": "EXPLAIN",
    "title": "Why the version matters",
    "diagram": null,
    "check": "I know why one version is chosen.",
    "steps": [
      {
        "label": "STEP 09.1",
        "type": "STEP",
        "show": "Versions behave slightly differently",
        "say": "వేర్వేరు Python versions కొంచెం వేర్వేరుగా పనిచేస్తాయి."
      },
      {
        "label": "STEP 09.2",
        "type": "STEP",
        "show": "Libraries support certain versions",
        "say": "NumPy లాంటి ready-made libraries కొన్ని ప్రత్యేక versions కి మాత్రమే support చేస్తాయి."
      },
      {
        "label": "STEP 09.3",
        "type": "STEP",
        "show": "So we choose one version for the course",
        "say": "అందుకే course మొత్తానికి అందరం ఒకే version ని ఎంచుకుంటాం."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "వేర్వేరు Python versions కొంచెం వేర్వేరుగా పనిచేస్తాయి.",
      "NumPy లాంటి ready-made libraries కొన్ని ప్రత్యేక versions కి మాత్రమే support చేస్తాయి.",
      "అందుకే course మొత్తానికి అందరం ఒకే version ని ఎంచుకుంటాం."
    ]
  },
  {
    "id": "s10",
    "sceneNo": 10,
    "chapter": "Chapter 2 - Idea 1: What Python is, and which version",
    "kind": "EXPLAIN",
    "title": "Which version to use",
    "diagram": null,
    "check": "I know which version to use and which to avoid.",
    "steps": [
      {
        "label": "STEP 10.1",
        "type": "STEP",
        "show": "Use Python 3.14, version 3.14.2 or newer",
        "say": "మీరు Python three point fourteen, అందులో three point fourteen point two లేదా అంతకంటే కొత్తది వాడండి."
      },
      {
        "label": "STEP 10.2",
        "type": "STEP",
        "show": "Python 3.13 also works",
        "say": "Python three point thirteen ఉన్నా కూడా పనిచేస్తుంది."
      },
      {
        "label": "STEP 10.3",
        "type": "STEP",
        "show": "Avoid exactly 3.14.1",
        "say": "కానీ సరిగ్గా three point fourteen point one ని మాత్రం వద్దు; తర్వాత వాడే torchvision library దాన్ని accept చేయదు."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "మీరు Python three point fourteen, అందులో three point fourteen point two లేదా అంతకంటే కొత్తది వాడండి.",
      "Python three point thirteen ఉన్నా కూడా పనిచేస్తుంది.",
      "కానీ సరిగ్గా three point fourteen point one ని మాత్రం వద్దు; తర్వాత వాడే torchvision library దాన్ని accept చేయదు."
    ]
  },
  {
    "id": "s11",
    "sceneNo": 11,
    "chapter": "Chapter 2 - Idea 1: What Python is, and which version",
    "kind": "EXPLAIN",
    "title": "The front page trap",
    "diagram": null,
    "check": "I know to choose 3.14 even if 3.15 is offered.",
    "steps": [
      {
        "label": "STEP 11.1",
        "type": "STEP",
        "show": "python.org may offer Python 3.15",
        "say": "Python dot org front page లో మీకు Python three point fifteen కనిపించొచ్చు."
      },
      {
        "label": "STEP 11.2",
        "type": "STEP",
        "show": "3.15 is new: first released October 2026",
        "say": "Python three point fifteen అక్టోబర్ twenty twenty six లో వచ్చిన చాలా కొత్త version."
      },
      {
        "label": "STEP 11.3",
        "type": "STEP",
        "show": "We tested with 3.14, so choose 3.14",
        "say": "మనం course అంతా three point fourteen తో test చేశాం, కాబట్టి three point fourteen మాత్రమే ఎంచుకోండి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Python dot org front page లో మీకు Python three point fifteen కనిపించొచ్చు.",
      "Python three point fifteen అక్టోబర్ twenty twenty six లో వచ్చిన చాలా కొత్త version.",
      "మనం course అంతా three point fourteen తో test చేశాం, కాబట్టి three point fourteen మాత్రమే ఎంచుకోండి."
    ]
  },
  {
    "id": "s12",
    "sceneNo": 12,
    "chapter": "Chapter 2 - Idea 1: What Python is, and which version",
    "kind": "EXPLAIN",
    "title": "How long is 3.14 supported?",
    "diagram": null,
    "check": "I know the support status.",
    "steps": [
      {
        "label": "STEP 12.1",
        "type": "STEP",
        "show": "Python 3.14 is supported until October 2030",
        "say": "Python three point fourteen కి అక్టోబర్ twenty thirty వరకు official support ఉంది."
      },
      {
        "label": "STEP 12.2",
        "type": "STEP",
        "show": "3.13 now gets security fixes only",
        "say": "Python three point thirteen కి ఇప్పుడు twenty twenty nine వరకు security fixes మాత్రమే వస్తాయి."
      },
      {
        "label": "STEP 12.3",
        "type": "STEP",
        "show": "Both are fine for learning",
        "say": "నేర్చుకోవడానికి రెండూ సరిపోతాయి — three point fourteen వాడటం నా సూచన."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Python three point fourteen కి అక్టోబర్ twenty thirty వరకు official support ఉంది.",
      "Python three point thirteen కి ఇప్పుడు twenty twenty nine వరకు security fixes మాత్రమే వస్తాయి.",
      "నేర్చుకోవడానికి రెండూ సరిపోతాయి — three point fourteen వాడటం నా సూచన."
    ]
  },
  {
    "id": "s13",
    "sceneNo": 13,
    "chapter": "Chapter 2 - Idea 1: What Python is, and which version",
    "kind": "TRY IT",
    "title": "Try it: version 3.14.1",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 13.1",
        "type": "QUESTION",
        "show": "Is Python 3.14.1 fine for this course?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Python three point fourteen point one ఈ course కి సరిపోతుందా?"
      },
      {
        "label": "ANSWER 13.2",
        "type": "ANSWER",
        "show": "No. Use 3.14.2 or newer.",
        "say": "Answer: లేదు, three point fourteen point two లేదా అంతకంటే కొత్తది వాడండి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Python three point fourteen point one ఈ course కి సరిపోతుందా?",
      "Answer: లేదు, three point fourteen point two లేదా అంతకంటే కొత్తది వాడండి."
    ]
  },
  {
    "id": "s14",
    "sceneNo": 14,
    "chapter": "Chapter 2 - Idea 1: What Python is, and which version",
    "kind": "TRY IT",
    "title": "Try it: 3.14 or 3.15",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 14.1",
        "type": "QUESTION",
        "show": "Why choose 3.14 and not 3.15?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Three point fifteen కాకుండా three point fourteen ఎందుకు ఎంచుకుంటాం?"
      },
      {
        "label": "ANSWER 14.2",
        "type": "ANSWER",
        "show": "The course is tested on 3.14, and 3.15 is very new.",
        "say": "Answer: Course మొత్తం three point fourteen తో test చేశాం, three point fifteen ఇంకా చాలా కొత్తది."
      }
    ],
    "accent": "#0891B2",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Three point fifteen కాకుండా three point fourteen ఎందుకు ఎంచుకుంటాం?",
      "Answer: Course మొత్తం three point fourteen తో test చేశాం, three point fifteen ఇంకా చాలా కొత్తది."
    ]
  },
  {
    "id": "s15",
    "sceneNo": 15,
    "chapter": "Chapter 2 - Idea 1: What Python is, and which version",
    "kind": "RECAP",
    "title": "Recap: Python and versions",
    "diagram": null,
    "check": "I can explain the interpreter and the version rule.",
    "steps": [
      {
        "label": "STEP 15.1",
        "type": "STEP",
        "show": "Interpreter, version, which to use",
        "say": "Recap: Interpreter మన Python instructions ని run చేస్తుంది, version లో three parts ఉంటాయి, మరియు three point fourteen point two లేదా కొత్తది వాడి three point fourteen point one ని వదిలేయండి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 13,
    "lines": [
      "Recap: Interpreter మన Python instructions ని run చేస్తుంది, version లో three parts ఉంటాయి, మరియు three point fourteen point two లేదా కొత్తది వాడి three point fourteen point one ని వదిలేయండి."
    ]
  },
  {
    "id": "s16",
    "sceneNo": 16,
    "chapter": "Chapter 3 - Idea 2: The terminal, just enough for today",
    "kind": "EXPLAIN",
    "title": "What is the terminal?",
    "diagram": null,
    "check": "I know what the terminal is.",
    "steps": [
      {
        "label": "STEP 16.1",
        "type": "STEP",
        "show": "The terminal is a text window",
        "say": "Terminal అంటే computer లో ఉండే ఒక సాధారణ text window."
      },
      {
        "label": "STEP 16.2",
        "type": "STEP",
        "show": "You type commands and press Enter",
        "say": "అందులో మీరు commands type చేసి Enter నొక్కుతారు."
      },
      {
        "label": "STEP 16.3",
        "type": "STEP",
        "show": "A command is a written instruction",
        "say": "Command అంటే computer కి రాసి ఇచ్చే ఒక సూచన."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Terminal అంటే computer లో ఉండే ఒక సాధారణ text window.",
      "అందులో మీరు commands type చేసి Enter నొక్కుతారు.",
      "Command అంటే computer కి రాసి ఇచ్చే ఒక సూచన."
    ]
  },
  {
    "id": "s17",
    "sceneNo": 17,
    "chapter": "Chapter 3 - Idea 2: The terminal, just enough for today",
    "kind": "EXPLAIN",
    "title": "How to open it",
    "diagram": null,
    "check": "I know how to open the terminal.",
    "steps": [
      {
        "label": "STEP 17.1",
        "type": "STEP",
        "show": "Windows: Start menu, type PowerShell",
        "say": "Windows లో Start menu open చేసి PowerShell అని type చేయండి."
      },
      {
        "label": "STEP 17.2",
        "type": "STEP",
        "show": "Mac: Command and Space, type Terminal",
        "say": "Mac లో Command మరియు Space నొక్కి, Terminal అని type చేయండి."
      },
      {
        "label": "STEP 17.3",
        "type": "STEP",
        "show": "Linux: open Terminal from your apps",
        "say": "Linux లో apps menu నుండి Terminal open చేయండి, లేదా చాలా systems లో Control Alt T కూడా పనిచేస్తుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Windows లో Start menu open చేసి PowerShell అని type చేయండి.",
      "Mac లో Command మరియు Space నొక్కి, Terminal అని type చేయండి.",
      "Linux లో apps menu నుండి Terminal open చేయండి, లేదా చాలా systems లో Control Alt T కూడా పనిచేస్తుంది."
    ]
  },
  {
    "id": "s18",
    "sceneNo": 18,
    "chapter": "Chapter 3 - Idea 2: The terminal, just enough for today",
    "kind": "EXPLAIN",
    "title": "Type exactly",
    "diagram": null,
    "check": "I know how to type a command.",
    "steps": [
      {
        "label": "STEP 18.1",
        "type": "STEP",
        "show": "Type exactly what you see",
        "say": "Screen మీద కనిపించిన command ని అక్షరం పొల్లుపోకుండా అలాగే type చేయండి."
      },
      {
        "label": "STEP 18.2",
        "type": "STEP",
        "show": "Spaces and dashes matter",
        "say": "అందులో ఉండే ప్రతి space మరియు dash చాలా ముఖ్యం."
      },
      {
        "label": "STEP 18.3",
        "type": "STEP",
        "show": "Press Enter to run it",
        "say": "Type చేశాక command run కావడానికి Enter నొక్కండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Screen మీద కనిపించిన command ని అక్షరం పొల్లుపోకుండా అలాగే type చేయండి.",
      "అందులో ఉండే ప్రతి space మరియు dash చాలా ముఖ్యం.",
      "Type చేశాక command run కావడానికి Enter నొక్కండి."
    ]
  },
  {
    "id": "s19",
    "sceneNo": 19,
    "chapter": "Chapter 3 - Idea 2: The terminal, just enough for today",
    "kind": "EXPLAIN",
    "title": "Only a little today",
    "diagram": null,
    "check": "I know I only need a little terminal today.",
    "steps": [
      {
        "label": "STEP 19.1",
        "type": "STEP",
        "show": "Today we only check versions",
        "say": "ఈ రోజు మనం terminal ని కేవలం Python install చేసి version check చేయడానికి మాత్రమే వాడతాం."
      },
      {
        "label": "STEP 19.2",
        "type": "STEP",
        "show": "Video 7 teaches the terminal properly",
        "say": "Video seven లో terminal గురించి పూర్తిగా నేర్చుకుందాం."
      },
      {
        "label": "STEP 19.3",
        "type": "STEP",
        "show": "It is fine if it looks strange",
        "say": "మొదట్లో ఇది కొంచెం కొత్తగా, వింతగా అనిపించినా అస్సలు పర్వాలేదు."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "ఈ రోజు మనం terminal ని కేవలం Python install చేసి version check చేయడానికి మాత్రమే వాడతాం.",
      "Video seven లో terminal గురించి పూర్తిగా నేర్చుకుందాం.",
      "మొదట్లో ఇది కొంచెం కొత్తగా, వింతగా అనిపించినా అస్సలు పర్వాలేదు."
    ]
  },
  {
    "id": "s20",
    "sceneNo": 20,
    "chapter": "Chapter 3 - Idea 2: The terminal, just enough for today",
    "kind": "TRY IT",
    "title": "Try it: open the terminal",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 20.1",
        "type": "QUESTION",
        "show": "How do you open the terminal on your computer?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, మీ computer లో terminal ఎలా open చేస్తారో చెప్పండి లేదా open చేయండి."
      },
      {
        "label": "ANSWER 20.2",
        "type": "ANSWER",
        "show": "Windows: PowerShell. Mac: Terminal. Linux: Terminal.",
        "say": "Answer: Windows లో PowerShell, Mac లో Terminal, Linux లో Terminal."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, మీ computer లో terminal ఎలా open చేస్తారో చెప్పండి లేదా open చేయండి.",
      "Answer: Windows లో PowerShell, Mac లో Terminal, Linux లో Terminal."
    ]
  },
  {
    "id": "s21",
    "sceneNo": 21,
    "chapter": "Chapter 3 - Idea 2: The terminal, just enough for today",
    "kind": "RECAP",
    "title": "Recap: the terminal",
    "diagram": null,
    "check": "I can open the terminal and type a command.",
    "steps": [
      {
        "label": "STEP 21.1",
        "type": "STEP",
        "show": "Terminal: type a command, press Enter",
        "say": "Recap: Terminal అనేది ఒక text window, అందులో command type చేసి Enter నొక్కుతాం."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 13,
    "lines": [
      "Recap: Terminal అనేది ఒక text window, అందులో command type చేసి Enter నొక్కుతాం."
    ]
  },
  {
    "id": "s22",
    "sceneNo": 22,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "EXPLAIN",
    "title": "Windows: the official source",
    "diagram": null,
    "check": "I know the official sources.",
    "steps": [
      {
        "label": "STEP 22.1",
        "type": "STEP",
        "show": "Use only the official source",
        "say": "ఎప్పుడూ official source నుండి మాత్రమే Python download చేయండి."
      },
      {
        "label": "STEP 22.2",
        "type": "STEP",
        "show": "Go to python.org/downloads",
        "say": "మీ browser లో python dot org, slash downloads కి వెళ్లండి."
      },
      {
        "label": "STEP 22.3",
        "type": "STEP",
        "show": "Or use the Microsoft Store",
        "say": "లేదా Microsoft Store నుండి కూడా తీసుకోవచ్చు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఎప్పుడూ official source నుండి మాత్రమే Python download చేయండి.",
      "మీ browser లో python dot org, slash downloads కి వెళ్లండి.",
      "లేదా Microsoft Store నుండి కూడా తీసుకోవచ్చు."
    ]
  },
  {
    "id": "s23",
    "sceneNo": 23,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "EXPLAIN",
    "title": "Windows: what to download",
    "diagram": null,
    "check": "I know what to download on Windows.",
    "steps": [
      {
        "label": "STEP 23.1",
        "type": "STEP",
        "show": "Windows: get the Python install manager",
        "say": "Windows లో Python install manager ని download చేయండి — ఇది Python versions ని సులభంగా install చేసి manage చేస్తుంది."
      },
      {
        "label": "STEP 23.2",
        "type": "STEP",
        "show": "The Python team recommends it for Windows",
        "say": "Windows users కోసం Python team కూడా దీన్నే recommend చేస్తోంది."
      },
      {
        "label": "STEP 23.3",
        "type": "STEP",
        "show": "Do not download from other websites",
        "say": "వేరే ఏ ఇతర websites నుండి మాత్రం download చేయకండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Windows లో Python install manager ని download చేయండి — ఇది Python versions ని సులభంగా install చేసి manage చేస్తుంది.",
      "Windows users కోసం Python team కూడా దీన్నే recommend చేస్తోంది.",
      "వేరే ఏ ఇతర websites నుండి మాత్రం download చేయకండి."
    ]
  },
  {
    "id": "s24",
    "sceneNo": 24,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "EXPLAIN",
    "title": "Windows: install the manager",
    "diagram": null,
    "check": "I can install the manager.",
    "steps": [
      {
        "label": "STEP 24.1",
        "type": "STEP",
        "show": "Open the downloaded file",
        "say": "మీరు download చేసిన file ని double click చేసి open చేయండి."
      },
      {
        "label": "STEP 24.2",
        "type": "STEP",
        "show": "Click Install",
        "say": "అక్కడ కనిపించే Install button నొక్కండి."
      },
      {
        "label": "STEP 24.3",
        "type": "STEP",
        "show": "Wait until it finishes",
        "say": "అది పూర్తి అయ్యే వరకు కాసేపు ఆగండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "మీరు download చేసిన file ని double click చేసి open చేయండి.",
      "అక్కడ కనిపించే Install button నొక్కండి.",
      "అది పూర్తి అయ్యే వరకు కాసేపు ఆగండి."
    ]
  },
  {
    "id": "s25",
    "sceneNo": 25,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "EXPLAIN",
    "title": "Windows: open PowerShell",
    "diagram": null,
    "check": "I can open PowerShell.",
    "steps": [
      {
        "label": "STEP 25.1",
        "type": "STEP",
        "show": "Open the Start menu",
        "say": "ఇప్పుడు Windows లో Start menu open చేయండి."
      },
      {
        "label": "STEP 25.2",
        "type": "STEP",
        "show": "Type PowerShell and press Enter",
        "say": "PowerShell అని type చేసి Enter నొక్కండి."
      },
      {
        "label": "STEP 25.3",
        "type": "STEP",
        "show": "A window with a prompt opens",
        "say": "Blinking cursor లేదా prompt ఉన్న ఒక terminal window open అవుతుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఇప్పుడు Windows లో Start menu open చేయండి.",
      "PowerShell అని type చేసి Enter నొక్కండి.",
      "Blinking cursor లేదా prompt ఉన్న ఒక terminal window open అవుతుంది."
    ]
  },
  {
    "id": "s26",
    "sceneNo": 26,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "EXPLAIN",
    "title": "Windows: install 3.14 first",
    "diagram": null,
    "check": "I know the first command to type.",
    "steps": [
      {
        "label": "STEP 26.1",
        "type": "STEP",
        "show": "Type: py install 3.14",
        "say": "అందులో p y, space, install, space, three point one four అని type చేయండి."
      },
      {
        "label": "STEP 26.2",
        "type": "STEP",
        "show": "Press Enter and wait",
        "say": "Enter నొక్కి install అయ్యే వరకు ఆగండి."
      },
      {
        "label": "STEP 26.3",
        "type": "STEP",
        "show": "Do this before typing python",
        "say": "Python అని command type చేసే ముందే తప్పకుండా ఇది చేయండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "అందులో p y, space, install, space, three point one four అని type చేయండి.",
      "Enter నొక్కి install అయ్యే వరకు ఆగండి.",
      "Python అని command type చేసే ముందే తప్పకుండా ఇది చేయండి."
    ]
  },
  {
    "id": "s27",
    "sceneNo": 27,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "EXPLAIN",
    "title": "Windows: why first?",
    "diagram": null,
    "check": "I know why we type py install 3.14 first.",
    "steps": [
      {
        "label": "STEP 27.1",
        "type": "STEP",
        "show": "No Python? Typing python installs the newest",
        "say": "కంప్యూటర్ లో Python లేకపోతే, మీరు python అని type చేసిన వెంటనే newest release తనంతట తానుగా install అయిపోతుంది."
      },
      {
        "label": "STEP 27.2",
        "type": "STEP",
        "show": "The newest is 3.15, which we do not want",
        "say": "ప్రస్తుతం newest three point fifteen, కానీ మనకు అది వద్దు."
      },
      {
        "label": "STEP 27.3",
        "type": "STEP",
        "show": "So we install 3.14 first, on purpose",
        "say": "అందుకే మనం కావాలని ముందే three point fourteen ని install చేసుకుంటున్నాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "కంప్యూటర్ లో Python లేకపోతే, మీరు python అని type చేసిన వెంటనే newest release తనంతట తానుగా install అయిపోతుంది.",
      "ప్రస్తుతం newest three point fifteen, కానీ మనకు అది వద్దు.",
      "అందుకే మనం కావాలని ముందే three point fourteen ని install చేసుకుంటున్నాం."
    ]
  },
  {
    "id": "s28",
    "sceneNo": 28,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "EXPLAIN",
    "title": "Windows: check what is installed",
    "diagram": null,
    "check": "I can check the installed version on Windows.",
    "steps": [
      {
        "label": "STEP 28.1",
        "type": "STEP",
        "show": "Type: py list",
        "say": "తర్వాత p y, space, list అని type చేయండి."
      },
      {
        "label": "STEP 28.2",
        "type": "STEP",
        "show": "Look for 3.14 in the list",
        "say": "ఆ list లో three point fourteen ఉందో లేదో చూడండి."
      },
      {
        "label": "STEP 28.3",
        "type": "STEP",
        "show": "Type: py -V:3.14 --version",
        "say": "ఆపై p y, space, dash capital V, colon, three point one four, space, dash dash version అని type చేయండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "తర్వాత p y, space, list అని type చేయండి.",
      "ఆ list లో three point fourteen ఉందో లేదో చూడండి.",
      "ఆపై p y, space, dash capital V, colon, three point one four, space, dash dash version అని type చేయండి."
    ]
  },
  {
    "id": "s29",
    "sceneNo": 29,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "EXPLAIN",
    "title": "Windows: read the result",
    "diagram": null,
    "check": "I can read the Windows result.",
    "steps": [
      {
        "label": "STEP 29.1",
        "type": "STEP",
        "show": "You should see Python 3.14 and a number",
        "say": "మీకు Python three point fourteen, పక్కన ఇంకో micro number కనిపించాలి."
      },
      {
        "label": "STEP 29.2",
        "type": "STEP",
        "show": "The last number must be 2 or more",
        "say": "ఆ చివరి number two లేదా అంతకంటే ఎక్కువ ఉండాలి."
      },
      {
        "label": "STEP 29.3",
        "type": "STEP",
        "show": "Write the result in your notebook",
        "say": "వచ్చిన result ని మీ notebook లో రాసుకోండి — మీ screen కొంచెం వేరుగా కనిపించొచ్చు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "మీకు Python three point fourteen, పక్కన ఇంకో micro number కనిపించాలి.",
      "ఆ చివరి number two లేదా అంతకంటే ఎక్కువ ఉండాలి.",
      "వచ్చిన result ని మీ notebook లో రాసుకోండి — మీ screen కొంచెం వేరుగా కనిపించొచ్చు."
    ]
  },
  {
    "id": "s30",
    "sceneNo": 30,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "TRY IT",
    "title": "Try it: why first?",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 30.1",
        "type": "QUESTION",
        "show": "Why do we type py install 3.14 before python?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Python కంటే ముందు p y install three point one four ఎందుకు type చేస్తాం?"
      },
      {
        "label": "ANSWER 30.2",
        "type": "ANSWER",
        "show": "So Windows does not install the newest, 3.15, by itself.",
        "say": "Answer: Windows తనంతట తానుగా newest version అయిన three point fifteen ని install చేయకుండా ఉండటానికి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Python కంటే ముందు p y install three point one four ఎందుకు type చేస్తాం?",
      "Answer: Windows తనంతట తానుగా newest version అయిన three point fifteen ని install చేయకుండా ఉండటానికి."
    ]
  },
  {
    "id": "s31",
    "sceneNo": 31,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "TRY IT",
    "title": "Try it: list the Pythons",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 31.1",
        "type": "QUESTION",
        "show": "Which command lists the Pythons on Windows?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Windows లో installed Pythons ని ఏ command చూపిస్తుంది?"
      },
      {
        "label": "ANSWER 31.2",
        "type": "ANSWER",
        "show": "py list",
        "say": "Answer: p y, space, list."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Windows లో installed Pythons ని ఏ command చూపిస్తుంది?",
      "Answer: p y, space, list."
    ]
  },
  {
    "id": "s32",
    "sceneNo": 32,
    "chapter": "Chapter 4 - Idea 3: Install on Windows",
    "kind": "RECAP",
    "title": "Recap: Windows",
    "diagram": null,
    "check": "I can list the Windows steps in order.",
    "steps": [
      {
        "label": "STEP 32.1",
        "type": "STEP",
        "show": "Manager, PowerShell, py install 3.14, check",
        "say": "Windows recap: Install manager వేయండి, PowerShell open చేయండి, p y install three point one four నొక్కండి, తర్వాత p y list తో check చేయండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 13,
    "lines": [
      "Windows recap: Install manager వేయండి, PowerShell open చేయండి, p y install three point one four నొక్కండి, తర్వాత p y list తో check చేయండి."
    ]
  },
  {
    "id": "s33",
    "sceneNo": 33,
    "chapter": "Chapter 5 - Idea 4: Install on macOS and Linux",
    "kind": "EXPLAIN",
    "title": "macOS: download",
    "diagram": null,
    "check": "I know which macOS installer to get.",
    "steps": [
      {
        "label": "STEP 33.1",
        "type": "STEP",
        "show": "Go to python.org/downloads",
        "say": "Mac లో python dot org, slash downloads కి వెళ్లండి."
      },
      {
        "label": "STEP 33.2",
        "type": "STEP",
        "show": "Find Python 3.14 for macOS",
        "say": "macOS కోసం Python three point fourteen release page ని open చేయండి — front page లో three point fifteen ఉండొచ్చు."
      },
      {
        "label": "STEP 33.3",
        "type": "STEP",
        "show": "Do not pick 3.15 for this course",
        "say": "ఈ course కోసం three point fifteen ని ఎంచుకోకండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Mac లో python dot org, slash downloads కి వెళ్లండి.",
      "macOS కోసం Python three point fourteen release page ని open చేయండి — front page లో three point fifteen ఉండొచ్చు.",
      "ఈ course కోసం three point fifteen ని ఎంచుకోకండి."
    ]
  },
  {
    "id": "s34",
    "sceneNo": 34,
    "chapter": "Chapter 5 - Idea 4: Install on macOS and Linux",
    "kind": "EXPLAIN",
    "title": "macOS: install",
    "diagram": null,
    "check": "I can run the macOS installer.",
    "steps": [
      {
        "label": "STEP 34.1",
        "type": "STEP",
        "show": "Open the downloaded file",
        "say": "Download చేసిన installer file ని open చేయండి."
      },
      {
        "label": "STEP 34.2",
        "type": "STEP",
        "show": "Follow the steps on screen",
        "say": "Screen మీద కనిపించే steps అన్నీ follow అవ్వండి."
      },
      {
        "label": "STEP 34.3",
        "type": "STEP",
        "show": "Wait until it finishes",
        "say": "Install పూర్తి అయ్యే వరకు ఆగండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Download చేసిన installer file ని open చేయండి.",
      "Screen మీద కనిపించే steps అన్నీ follow అవ్వండి.",
      "Install పూర్తి అయ్యే వరకు ఆగండి."
    ]
  },
  {
    "id": "s35",
    "sceneNo": 35,
    "chapter": "Chapter 5 - Idea 4: Install on macOS and Linux",
    "kind": "EXPLAIN",
    "title": "macOS: check the version",
    "diagram": null,
    "check": "I can check the version on a Mac.",
    "steps": [
      {
        "label": "STEP 35.1",
        "type": "STEP",
        "show": "Open Terminal: Command and Space",
        "say": "Command మరియు Space నొక్కి Terminal open చేయండి."
      },
      {
        "label": "STEP 35.2",
        "type": "STEP",
        "show": "Type: python3 --version",
        "say": "అందులో python three, space, dash dash version అని type చేయండి."
      },
      {
        "label": "STEP 35.3",
        "type": "STEP",
        "show": "On a Mac, use python3, not python",
        "say": "Mac లో ఎప్పుడూ python three వాడాలి, కేవలం python కాదు."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Command మరియు Space నొక్కి Terminal open చేయండి.",
      "అందులో python three, space, dash dash version అని type చేయండి.",
      "Mac లో ఎప్పుడూ python three వాడాలి, కేవలం python కాదు."
    ]
  },
  {
    "id": "s36",
    "sceneNo": 36,
    "chapter": "Chapter 5 - Idea 4: Install on macOS and Linux",
    "kind": "EXPLAIN",
    "title": "macOS: read the result",
    "diagram": null,
    "check": "I can read the macOS result.",
    "steps": [
      {
        "label": "STEP 36.1",
        "type": "STEP",
        "show": "You should see Python 3.14 and a number",
        "say": "Screen మీద Python three point fourteen, పక్కన ఇంకో number కనిపించాలి."
      },
      {
        "label": "STEP 36.2",
        "type": "STEP",
        "show": "Another version? You may have two Pythons",
        "say": "ఒకవేళ వేరే version వస్తే, మీ Mac లో two Pythons ఉండొచ్చు."
      },
      {
        "label": "STEP 36.3",
        "type": "STEP",
        "show": "Fixes come later in this video",
        "say": "వాటి fixes ఇదే video లో తర్వాత చూద్దాం."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Screen మీద Python three point fourteen, పక్కన ఇంకో number కనిపించాలి.",
      "ఒకవేళ వేరే version వస్తే, మీ Mac లో two Pythons ఉండొచ్చు.",
      "వాటి fixes ఇదే video లో తర్వాత చూద్దాం."
    ]
  },
  {
    "id": "s37",
    "sceneNo": 37,
    "chapter": "Chapter 5 - Idea 4: Install on macOS and Linux",
    "kind": "EXPLAIN",
    "title": "Linux: check first",
    "diagram": null,
    "check": "I can check Python on Linux.",
    "steps": [
      {
        "label": "STEP 37.1",
        "type": "STEP",
        "show": "Many Linux systems already have Python 3",
        "say": "చాలా Linux systems లో Python three ముందే install అయి ఉంటుంది."
      },
      {
        "label": "STEP 37.2",
        "type": "STEP",
        "show": "Open Terminal and type: python3 --version",
        "say": "Terminal open చేసి python three, space, dash dash version అని type చేయండి."
      },
      {
        "label": "STEP 37.3",
        "type": "STEP",
        "show": "Read the version number",
        "say": "వచ్చిన version number ని జాగ్రత్తగా చదవండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "చాలా Linux systems లో Python three ముందే install అయి ఉంటుంది.",
      "Terminal open చేసి python three, space, dash dash version అని type చేయండి.",
      "వచ్చిన version number ని జాగ్రత్తగా చదవండి."
    ]
  },
  {
    "id": "s38",
    "sceneNo": 38,
    "chapter": "Chapter 5 - Idea 4: Install on macOS and Linux",
    "kind": "EXPLAIN",
    "title": "Linux: if it is not 3.14",
    "diagram": null,
    "check": "I know my options on Linux.",
    "steps": [
      {
        "label": "STEP 38.1",
        "type": "STEP",
        "show": "Option 1: your system's package manager",
        "say": "Option one: మీ system యొక్క package manager లో three point fourteen ఉంటే దాన్ని వాడండి."
      },
      {
        "label": "STEP 38.2",
        "type": "STEP",
        "show": "Option 2: a tool called uv",
        "say": "Option two: u v అనే tool ద్వారా Python versions ని install చేయొచ్చు."
      },
      {
        "label": "STEP 38.3",
        "type": "STEP",
        "show": "Option 3: ask Claude for your Linux",
        "say": "Option three: మీ Linux distribution కి తగిన steps కోసం Claude ని అడగండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Option one: మీ system యొక్క package manager లో three point fourteen ఉంటే దాన్ని వాడండి.",
      "Option two: u v అనే tool ద్వారా Python versions ని install చేయొచ్చు.",
      "Option three: మీ Linux distribution కి తగిన steps కోసం Claude ని అడగండి."
    ]
  },
  {
    "id": "s39",
    "sceneNo": 39,
    "chapter": "Chapter 5 - Idea 4: Install on macOS and Linux",
    "kind": "EXPLAIN",
    "title": "What I tested, and what I did not",
    "diagram": null,
    "check": "I know what was tested and what was not.",
    "steps": [
      {
        "label": "STEP 39.1",
        "type": "STEP",
        "show": "I tested the uv route on Linux",
        "say": "నేను Linux మీద u v route ని స్వయంగా test చేశాను, అది three point fourteen ని install చేసింది."
      },
      {
        "label": "STEP 39.2",
        "type": "STEP",
        "show": "I could not test Windows or Mac",
        "say": "Windows మరియు Mac steps నేను ఇక్కడ test చేయలేకపోయాను."
      },
      {
        "label": "STEP 39.3",
        "type": "STEP",
        "show": "Those steps come from official guides",
        "say": "ఆ steps అన్నీ official guides నుండి తీసుకున్నవి — మీ machine లో try చేసి చూడండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "నేను Linux మీద u v route ని స్వయంగా test చేశాను, అది three point fourteen ని install చేసింది.",
      "Windows మరియు Mac steps నేను ఇక్కడ test చేయలేకపోయాను.",
      "ఆ steps అన్నీ official guides నుండి తీసుకున్నవి — మీ machine లో try చేసి చూడండి."
    ]
  },
  {
    "id": "s40",
    "sceneNo": 40,
    "chapter": "Chapter 5 - Idea 4: Install on macOS and Linux",
    "kind": "TRY IT",
    "title": "Try it: Mac command",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 40.1",
        "type": "QUESTION",
        "show": "On a Mac, python or python3?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Mac లో python వాడాలా, python three వాడాలా?"
      },
      {
        "label": "ANSWER 40.2",
        "type": "ANSWER",
        "show": "python3",
        "say": "Answer: python three."
      }
    ],
    "accent": "#D97706",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Mac లో python వాడాలా, python three వాడాలా?",
      "Answer: python three."
    ]
  },
  {
    "id": "s41",
    "sceneNo": 41,
    "chapter": "Chapter 5 - Idea 4: Install on macOS and Linux",
    "kind": "TRY IT",
    "title": "Try it: Linux version",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 41.1",
        "type": "QUESTION",
        "show": "How do you see your Python version on Linux?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Linux లో Python version ఎలా చూస్తారు?"
      },
      {
        "label": "ANSWER 41.2",
        "type": "ANSWER",
        "show": "Open Terminal and type python3 --version.",
        "say": "Answer: Terminal open చేసి python three, space, dash dash version అని type చేయాలి."
      }
    ],
    "accent": "#D97706",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Linux లో Python version ఎలా చూస్తారు?",
      "Answer: Terminal open చేసి python three, space, dash dash version అని type చేయాలి."
    ]
  },
  {
    "id": "s42",
    "sceneNo": 42,
    "chapter": "Chapter 5 - Idea 4: Install on macOS and Linux",
    "kind": "RECAP",
    "title": "Recap: macOS and Linux",
    "diagram": null,
    "check": "I can list the macOS or Linux steps.",
    "steps": [
      {
        "label": "STEP 42.1",
        "type": "STEP",
        "show": "Mac: 3.14 installer, python3 --version",
        "say": "Recap: Mac లో three point fourteen install చేసి python three తో check చేయండి; Linux లో python three తో check చేసి అవసరమైతే ఒక option ఎంచుకోండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 13,
    "lines": [
      "Recap: Mac లో three point fourteen install చేసి python three తో check చేయండి; Linux లో python three తో check చేసి అవసరమైతే ఒక option ఎంచుకోండి."
    ]
  },
  {
    "id": "s43",
    "sceneNo": 43,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Problem 1: command not found",
    "diagram": null,
    "check": "I know the first fix.",
    "steps": [
      {
        "label": "STEP 43.1",
        "type": "STEP",
        "show": "Windows: python is not recognized",
        "say": "Windows లో కొన్నిసార్లు python is not recognized అనే error రావచ్చు."
      },
      {
        "label": "STEP 43.2",
        "type": "STEP",
        "show": "Cause: Python missing, or a shortcut in the way",
        "say": "దానికి కారణం Python లేకపోవడం, లేదా ఒక shortcut అడ్డు రావడం కావచ్చు."
      },
      {
        "label": "STEP 43.3",
        "type": "STEP",
        "show": "Fix: install the manager, open a new window",
        "say": "Fix: install manager వేసి, ఆ తర్వాత కొత్త PowerShell window open చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Windows లో కొన్నిసార్లు python is not recognized అనే error రావచ్చు.",
      "దానికి కారణం Python లేకపోవడం, లేదా ఒక shortcut అడ్డు రావడం కావచ్చు.",
      "Fix: install manager వేసి, ఆ తర్వాత కొత్త PowerShell window open చేయండి."
    ]
  },
  {
    "id": "s44",
    "sceneNo": 44,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Problem 2: a Store shortcut",
    "diagram": null,
    "check": "I know about the Store shortcut.",
    "steps": [
      {
        "label": "STEP 44.1",
        "type": "STEP",
        "show": "Windows may have a Store shortcut for python",
        "say": "Windows లో python కోసం ఒక Microsoft Store shortcut ముందే ఉండొచ్చు."
      },
      {
        "label": "STEP 44.2",
        "type": "STEP",
        "show": "Open Settings, search app execution aliases",
        "say": "Settings open చేసి app execution aliases అని search చేయండి."
      },
      {
        "label": "STEP 44.3",
        "type": "STEP",
        "show": "Turn off the python shortcut if it blocks you",
        "say": "అది మిమ్మల్ని అడ్డుకుంటే python shortcut ని off చేయండి — సందేహం ఉంటే ముందు Claude ని అడగండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Windows లో python కోసం ఒక Microsoft Store shortcut ముందే ఉండొచ్చు.",
      "Settings open చేసి app execution aliases అని search చేయండి.",
      "అది మిమ్మల్ని అడ్డుకుంటే python shortcut ని off చేయండి — సందేహం ఉంటే ముందు Claude ని అడగండి."
    ]
  },
  {
    "id": "s45",
    "sceneNo": 45,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Problem 3: new window needed",
    "diagram": null,
    "check": "I know the new window fix.",
    "steps": [
      {
        "label": "STEP 45.1",
        "type": "STEP",
        "show": "Terminal cannot find Python after install",
        "say": "Python install అయిన వెంటనే పాత terminal కి అది కనిపించకపోవచ్చు."
      },
      {
        "label": "STEP 45.2",
        "type": "STEP",
        "show": "Cause: the window was opened before",
        "say": "దానికి కారణం మీరు ఆ window ని install కంటే ముందే open చేసి ఉండటం."
      },
      {
        "label": "STEP 45.3",
        "type": "STEP",
        "show": "Fix: close it and open a new window",
        "say": "Fix: ఆ window close చేసి, కొత్త terminal window open చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Python install అయిన వెంటనే పాత terminal కి అది కనిపించకపోవచ్చు.",
      "దానికి కారణం మీరు ఆ window ని install కంటే ముందే open చేసి ఉండటం.",
      "Fix: ఆ window close చేసి, కొత్త terminal window open చేయండి."
    ]
  },
  {
    "id": "s46",
    "sceneNo": 46,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Problem 4: the wrong version",
    "diagram": null,
    "check": "I know how to pick 3.14 on Windows.",
    "steps": [
      {
        "label": "STEP 46.1",
        "type": "STEP",
        "show": "The version shows 3.15, not 3.14",
        "say": "కొన్నిసార్లు version three point fourteen కి బదులు three point fifteen చూపించొచ్చు."
      },
      {
        "label": "STEP 46.2",
        "type": "STEP",
        "show": "Cause: the newest installed version is the default",
        "say": "కారణం: install అయిన newest version automatic గా default అవుతుంది."
      },
      {
        "label": "STEP 46.3",
        "type": "STEP",
        "show": "Fix on Windows: use py -V:3.14",
        "say": "Windows లో fix: p y, space, dash capital V, colon, three point one four వాడండి — తర్వాత project folders version ని lock చేస్తాయి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "కొన్నిసార్లు version three point fourteen కి బదులు three point fifteen చూపించొచ్చు.",
      "కారణం: install అయిన newest version automatic గా default అవుతుంది.",
      "Windows లో fix: p y, space, dash capital V, colon, three point one four వాడండి — తర్వాత project folders version ని lock చేస్తాయి."
    ]
  },
  {
    "id": "s47",
    "sceneNo": 47,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Problem 5: version 3.14.1",
    "diagram": null,
    "check": "I know how to fix version 3.14.1.",
    "steps": [
      {
        "label": "STEP 47.1",
        "type": "STEP",
        "show": "The version shows exactly 3.14.1",
        "say": "ఒకవేళ మీకు version సరిగ్గా three point fourteen point one అని వస్తే జాగ్రత్త."
      },
      {
        "label": "STEP 47.2",
        "type": "STEP",
        "show": "A library we use later refuses it",
        "say": "మనం తర్వాత వాడే ఒక library ఆ version లో పనిచేయదు."
      },
      {
        "label": "STEP 47.3",
        "type": "STEP",
        "show": "Install 3.14.2 or newer",
        "say": "అందుకే three point fourteen point two లేదా అంతకంటే కొత్తది install చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "ఒకవేళ మీకు version సరిగ్గా three point fourteen point one అని వస్తే జాగ్రత్త.",
      "మనం తర్వాత వాడే ఒక library ఆ version లో పనిచేయదు.",
      "అందుకే three point fourteen point two లేదా అంతకంటే కొత్తది install చేయండి."
    ]
  },
  {
    "id": "s48",
    "sceneNo": 48,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Install safely",
    "diagram": null,
    "check": "I know how to install safely.",
    "steps": [
      {
        "label": "STEP 48.1",
        "type": "STEP",
        "show": "Download only from python.org or the Store",
        "say": "కేవలం python dot org లేదా Microsoft Store నుండి మాత్రమే download చేయండి."
      },
      {
        "label": "STEP 48.2",
        "type": "STEP",
        "show": "Do not use cracked or unknown installers",
        "say": "Cracked లేదా తెలియని installers ఎప్పుడూ వాడకండి."
      },
      {
        "label": "STEP 48.3",
        "type": "STEP",
        "show": "Never share private details to get help",
        "say": "Help అడిగేటప్పుడు మీ passwords లేదా private details అస్సలు share చేయకండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "కేవలం python dot org లేదా Microsoft Store నుండి మాత్రమే download చేయండి.",
      "Cracked లేదా తెలియని installers ఎప్పుడూ వాడకండి.",
      "Help అడిగేటప్పుడు మీ passwords లేదా private details అస్సలు share చేయకండి."
    ]
  },
  {
    "id": "s49",
    "sceneNo": 49,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "TRY IT",
    "title": "Try it: not recognized",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 49.1",
        "type": "QUESTION",
        "show": "The terminal says python is not recognized. First step?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Terminal లో python is not recognized వస్తే మొదటి step ఏంటి?"
      },
      {
        "label": "ANSWER 49.2",
        "type": "ANSWER",
        "show": "Close it and open a new window; check Python is installed.",
        "say": "Answer: window close చేసి కొత్తది open చేయండి, మరియు Python install అయిందో check చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Terminal లో python is not recognized వస్తే మొదటి step ఏంటి?",
      "Answer: window close చేసి కొత్తది open చేయండి, మరియు Python install అయిందో check చేయండి."
    ]
  },
  {
    "id": "s50",
    "sceneNo": 50,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "TRY IT",
    "title": "Try it: version 3.14.1",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 50.1",
        "type": "QUESTION",
        "show": "Your version shows 3.14.1. What do you do?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. మీ version three point fourteen point one అని వస్తే ఏం చేస్తారు?"
      },
      {
        "label": "ANSWER 50.2",
        "type": "ANSWER",
        "show": "Install 3.14.2 or newer.",
        "say": "Answer: three point fourteen point two లేదా కొత్తది install చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. మీ version three point fourteen point one అని వస్తే ఏం చేస్తారు?",
      "Answer: three point fourteen point two లేదా కొత్తది install చేయండి."
    ]
  },
  {
    "id": "s51",
    "sceneNo": 51,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Your checklist",
    "diagram": null,
    "check": "I can check my own setup.",
    "steps": [
      {
        "label": "STEP 51.1",
        "type": "STEP",
        "show": "The version shows 3.14.2 or newer",
        "say": "మీ version three point fourteen point two లేదా కొత్తది, లేదా three point thirteen చూపించాలి."
      },
      {
        "label": "STEP 51.2",
        "type": "STEP",
        "show": "It is not exactly 3.14.1",
        "say": "అది సరిగ్గా three point fourteen point one కాకూడదు."
      },
      {
        "label": "STEP 51.3",
        "type": "STEP",
        "show": "You wrote it in your notebook",
        "say": "ఆ version ని మీ notebook లో తప్పకుండా రాసుకోండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "మీ version three point fourteen point two లేదా కొత్తది, లేదా three point thirteen చూపించాలి.",
      "అది సరిగ్గా three point fourteen point one కాకూడదు.",
      "ఆ version ని మీ notebook లో తప్పకుండా రాసుకోండి."
    ]
  },
  {
    "id": "s52",
    "sceneNo": 52,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "How to review this video",
    "diagram": null,
    "check": "I know when to review.",
    "steps": [
      {
        "label": "STEP 52.1",
        "type": "STEP",
        "show": "Review after 1 day",
        "say": "ఈ video ని one day తర్వాత ఒకసారి review చేయండి."
      },
      {
        "label": "STEP 52.2",
        "type": "STEP",
        "show": "Review again after 1 week",
        "say": "తర్వాత one week కి మళ్లీ review చేయండి."
      },
      {
        "label": "STEP 52.3",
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
    "id": "s53",
    "sceneNo": 53,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Your next step",
    "diagram": null,
    "check": "I know my next step.",
    "steps": [
      {
        "label": "STEP 53.1",
        "type": "STEP",
        "show": "Next: Video 6: Install VS Code",
        "say": "తర్వాత Video six లో VS Code ఎలా install చేయాలో నేర్చుకుంటాం."
      },
      {
        "label": "STEP 53.2",
        "type": "STEP",
        "show": "VS Code is where you will write code",
        "say": "VS Code అనేది మీరు Python code రాసే ముఖ్యమైన editor."
      },
      {
        "label": "STEP 53.3",
        "type": "STEP",
        "show": "Keep your notebook ready",
        "say": "మీ notebook ని పక్కన ready గా పెట్టుకోండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "తర్వాత Video six లో VS Code ఎలా install చేయాలో నేర్చుకుంటాం.",
      "VS Code అనేది మీరు Python code రాసే ముఖ్యమైన editor.",
      "మీ notebook ని పక్కన ready గా పెట్టుకోండి."
    ]
  },
  {
    "id": "s54",
    "sceneNo": 54,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "RECAP",
    "title": "Final recap",
    "diagram": null,
    "check": "I can explain all four ideas.",
    "steps": [
      {
        "label": "STEP 54.1",
        "type": "STEP",
        "show": "Interpreter, version, terminal, install",
        "say": "Final recap: Python interpreter, version నియమం, terminal మరియు install steps ఈ రోజు నేర్చుకున్నాం."
      },
      {
        "label": "STEP 54.2",
        "type": "STEP",
        "show": "Use 3.14.2 or newer; avoid 3.14.1",
        "say": "Three point fourteen point two లేదా కొత్తది వాడండి, three point fourteen point one ని వదిలేయండి."
      },
      {
        "label": "STEP 54.3",
        "type": "STEP",
        "show": "You control the pace",
        "say": "Learning pace మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Final recap: Python interpreter, version నియమం, terminal మరియు install steps ఈ రోజు నేర్చుకున్నాం.",
      "Three point fourteen point two లేదా కొత్తది వాడండి, three point fourteen point one ని వదిలేయండి.",
      "Learning pace మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
    ]
  },
  {
    "id": "s55",
    "sceneNo": 55,
    "chapter": "Chapter 6 - Check, fix and finish",
    "kind": "EXPLAIN",
    "title": "Next: Video 6",
    "diagram": "next_v6",
    "check": "",
    "steps": [
      {
        "label": "STEP 55.1",
        "type": "STEP",
        "show": "Next Video 6: Install VS Code",
        "say": "తర్వాత Video six లో VS Code ని download చేసి, Python కోసం step by step ఎలా setup చేయాలో చూద్దాం."
      },
      {
        "label": "STEP 55.2",
        "type": "STEP",
        "show": "See you in Video 6 — మళ్ళీ కలుద్దాం!",
        "say": "Video six లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "తర్వాత Video six లో VS Code ని download చేసి, Python కోసం step by step ఎలా setup చేయాలో చూద్దాం.",
      "Video six లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
    ]
  }
];
