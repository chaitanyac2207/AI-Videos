// Auto-generated from scripts/build_script_v8.py
// VIDEO 8 (Pack v4): Your first program: print, running a file and reading an error (51 Section 7 scenes / 134 steps + Scene 52 teaser = 52 scenes, 136 steps)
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
        "show": "Video 8: Your first program",
        "say": "నమస్కారం! Video eight కి welcome. ఈ రోజు మీరు మొదటిసారి మీ స్వంత Python program రాసి run చేస్తారు."
      },
      {
        "label": "STEP 01.2",
        "type": "STEP",
        "show": "Four ideas: file, print, run, errors",
        "say": "ఈ రోజు Python file, print, file ని run చేయడం, మరియు error చదవడం అనే four ideas నేర్చుకుందాం."
      },
      {
        "label": "STEP 01.3",
        "type": "STEP",
        "show": "This is a big step. Go slowly.",
        "say": "ఇది చాలా ముఖ్యమైన పెద్ద అడుగు, కాబట్టి ప్రతి step ని నెమ్మదిగా చేద్దాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "నమస్కారం! Video eight కి welcome. ఈ రోజు మీరు మొదటిసారి మీ స్వంత Python program రాసి run చేస్తారు.",
      "ఈ రోజు Python file, print, file ని run చేయడం, మరియు error చదవడం అనే four ideas నేర్చుకుందాం.",
      "ఇది చాలా ముఖ్యమైన పెద్ద అడుగు, కాబట్టి ప్రతి step ని నెమ్మదిగా చేద్దాం."
    ]
  },
  {
    "id": "s02",
    "sceneNo": 2,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "EXPLAIN",
    "title": "Why this video",
    "diagram": null,
    "check": "I know why this video matters.",
    "steps": [
      {
        "label": "STEP 02.1",
        "type": "STEP",
        "show": "Everything in Python starts here",
        "say": "Python లో ప్రతిదీ ఒక చిన్న first program తోనే మొదలవుతుంది."
      },
      {
        "label": "STEP 02.2",
        "type": "STEP",
        "show": "Errors are normal, even for experts",
        "say": "Errors రావడం చాలా సహజం — experts కి కూడా రోజూ వస్తాయి."
      },
      {
        "label": "STEP 02.3",
        "type": "STEP",
        "show": "Today you learn to read them calmly",
        "say": "ఈ రోజు భయపడకుండా ఆ errors ని ప్రశాంతంగా చదవడం నేర్చుకుందాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Python లో ప్రతిదీ ఒక చిన్న first program తోనే మొదలవుతుంది.",
      "Errors రావడం చాలా సహజం — experts కి కూడా రోజూ వస్తాయి.",
      "ఈ రోజు భయపడకుండా ఆ errors ని ప్రశాంతంగా చదవడం నేర్చుకుందాం."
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
        "show": "Which command shows where you are?",
        "say": "Video seven నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. మీరు ఎక్కడ ఉన్నారో ఏ command చూపిస్తుంది?"
      },
      {
        "label": "ANSWER 03.2",
        "type": "ANSWER",
        "show": "pwd",
        "say": "Answer: p w d."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Video seven నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. మీరు ఎక్కడ ఉన్నారో ఏ command చూపిస్తుంది?",
      "Answer: p w d."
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
        "show": "What does cd .. do?",
        "say": "Question two. ఇక్కడ pause చేసి చెప్పండి. C d, space, dot dot ఏం చేస్తుంది?"
      },
      {
        "label": "ANSWER 04.2",
        "type": "ANSWER",
        "show": "It moves you up one folder.",
        "say": "Answer: ఒక folder పైకి తీసుకెళ్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question two. ఇక్కడ pause చేసి చెప్పండి. C d, space, dot dot ఏం చేస్తుంది?",
      "Answer: ఒక folder పైకి తీసుకెళ్తుంది."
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
        "show": "Why use hyphens in folder names?",
        "say": "Question three. ఇక్కడ pause చేసి చెప్పండి. Folder names లో spaces బదులు hyphens ఎందుకు వాడతాం?"
      },
      {
        "label": "ANSWER 05.2",
        "type": "ANSWER",
        "show": "A space can split the name into two names.",
        "say": "Answer: space ఆ పేరుని రెండు వేర్వేరు పేర్లుగా విడగొట్టగలదు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question three. ఇక్కడ pause చేసి చెప్పండి. Folder names లో spaces బదులు hyphens ఎందుకు వాడతాం?",
      "Answer: space ఆ పేరుని రెండు వేర్వేరు పేర్లుగా విడగొట్టగలదు."
    ]
  },
  {
    "id": "s06",
    "sceneNo": 6,
    "chapter": "Chapter 2 - Idea 1: A Python file",
    "kind": "EXPLAIN",
    "title": "Why: code lives in a file",
    "diagram": null,
    "check": "I know code lives in a .py file.",
    "steps": [
      {
        "label": "STEP 06.1",
        "type": "STEP",
        "show": "Code lives in a file",
        "say": "మీరు రాసే Python code ఒక file లో భద్రంగా ఉంటుంది."
      },
      {
        "label": "STEP 06.2",
        "type": "STEP",
        "show": "A Python file ends with .py",
        "say": "ప్రతి Python file పేరు చివర dot pie అని ఉంటుంది."
      },
      {
        "label": "STEP 06.3",
        "type": "STEP",
        "show": "You made files before, in Video 1",
        "say": "Video one లో మనం files మరియు extensions గురించి ఇప్పటికే నేర్చుకున్నాం."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "మీరు రాసే Python code ఒక file లో భద్రంగా ఉంటుంది.",
      "ప్రతి Python file పేరు చివర dot pie అని ఉంటుంది.",
      "Video one లో మనం files మరియు extensions గురించి ఇప్పటికే నేర్చుకున్నాం."
    ]
  },
  {
    "id": "s07",
    "sceneNo": 7,
    "chapter": "Chapter 2 - Idea 1: A Python file",
    "kind": "EXPLAIN",
    "title": "Make your folder",
    "diagram": null,
    "check": "I can make my folder for this video.",
    "steps": [
      {
        "label": "STEP 07.1",
        "type": "STEP",
        "show": "Open the terminal in VS Code",
        "say": "VS Code open చేసి, దాని లోపల terminal ని open చేయండి."
      },
      {
        "label": "STEP 07.2",
        "type": "STEP",
        "show": "Type: mkdir video-08-first-program",
        "say": "M k d i r, space, video zero eight first program అని type చేసి folder చేయండి."
      },
      {
        "label": "STEP 07.3",
        "type": "STEP",
        "show": "Open that folder with File, Open Folder",
        "say": "తర్వాత File, Open Folder ద్వారా ఆ folder ని VS Code లో open చేయండి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "VS Code open చేసి, దాని లోపల terminal ని open చేయండి.",
      "M k d i r, space, video zero eight first program అని type చేసి folder చేయండి.",
      "తర్వాత File, Open Folder ద్వారా ఆ folder ని VS Code లో open చేయండి."
    ]
  },
  {
    "id": "s08",
    "sceneNo": 8,
    "chapter": "Chapter 2 - Idea 1: A Python file",
    "kind": "EXPLAIN",
    "title": "Create the file",
    "diagram": null,
    "check": "I can create hello.py.",
    "steps": [
      {
        "label": "STEP 08.1",
        "type": "STEP",
        "show": "In the Explorer, click New File",
        "say": "Left side లో ఉన్న Explorer లో New File icon ని click చేయండి."
      },
      {
        "label": "STEP 08.2",
        "type": "STEP",
        "show": "Type the name: hello.py",
        "say": "ఆ file పేరు hello dot pie అని type చేసి Enter నొక్కండి."
      },
      {
        "label": "STEP 08.3",
        "type": "STEP",
        "show": "The editor opens an empty file",
        "say": "వెంటనే Editor లో ఒక ఖాళీ file open అవుతుంది."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Left side లో ఉన్న Explorer లో New File icon ని click చేయండి.",
      "ఆ file పేరు hello dot pie అని type చేసి Enter నొక్కండి.",
      "వెంటనే Editor లో ఒక ఖాళీ file open అవుతుంది."
    ]
  },
  {
    "id": "s09",
    "sceneNo": 9,
    "chapter": "Chapter 2 - Idea 1: A Python file",
    "kind": "EXPLAIN",
    "title": "Save your file",
    "diagram": null,
    "check": "I know to save before running.",
    "steps": [
      {
        "label": "STEP 09.1",
        "type": "STEP",
        "show": "Save with Control S",
        "say": "Control S నొక్కి file ని save చేయండి — Mac లో Command S వాడండి."
      },
      {
        "label": "STEP 09.2",
        "type": "STEP",
        "show": "A dot on the tab means not saved",
        "say": "Tab పక్కన చిన్న చుక్క కనిపిస్తే ఆ file ఇంకా save కాలేదని అర్థం."
      },
      {
        "label": "STEP 09.3",
        "type": "STEP",
        "show": "Python runs the saved file",
        "say": "Python ఎప్పుడూ save చేసిన file నే run చేస్తుంది, కాబట్టి run చేసే ముందు save చేయండి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Control S నొక్కి file ని save చేయండి — Mac లో Command S వాడండి.",
      "Tab పక్కన చిన్న చుక్క కనిపిస్తే ఆ file ఇంకా save కాలేదని అర్థం.",
      "Python ఎప్పుడూ save చేసిన file నే run చేస్తుంది, కాబట్టి run చేసే ముందు save చేయండి."
    ]
  },
  {
    "id": "s10",
    "sceneNo": 10,
    "chapter": "Chapter 2 - Idea 1: A Python file",
    "kind": "TRY IT",
    "title": "Try it: the ending",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 10.1",
        "type": "QUESTION",
        "show": "What ending shows a Python file?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Python file చివర ఏ ending ఉంటుంది?"
      },
      {
        "label": "ANSWER 10.2",
        "type": "ANSWER",
        "show": "dot p y",
        "say": "Answer: dot pie."
      }
    ],
    "accent": "#0891B2",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Python file చివర ఏ ending ఉంటుంది?",
      "Answer: dot pie."
    ]
  },
  {
    "id": "s11",
    "sceneNo": 11,
    "chapter": "Chapter 2 - Idea 1: A Python file",
    "kind": "TRY IT",
    "title": "Try it: save first",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 11.1",
        "type": "QUESTION",
        "show": "Why do we save before running?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Run చేసే ముందు మనం file ని ఎందుకు save చేయాలి?"
      },
      {
        "label": "ANSWER 11.2",
        "type": "ANSWER",
        "show": "Python runs the saved file.",
        "say": "Answer: Python ఎప్పుడూ save చేసిన file నే run చేస్తుంది, save చేయని మార్పులను కాదు."
      }
    ],
    "accent": "#0891B2",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Run చేసే ముందు మనం file ని ఎందుకు save చేయాలి?",
      "Answer: Python ఎప్పుడూ save చేసిన file నే run చేస్తుంది, save చేయని మార్పులను కాదు."
    ]
  },
  {
    "id": "s12",
    "sceneNo": 12,
    "chapter": "Chapter 2 - Idea 1: A Python file",
    "kind": "RECAP",
    "title": "Recap: a Python file",
    "diagram": null,
    "check": "I can explain a Python file.",
    "steps": [
      {
        "label": "STEP 12.1",
        "type": "STEP",
        "show": "Code lives in a .py file; save it",
        "say": "Recap: మీ code dot pie file లో ఉంటుంది, మరియు run చేసే ముందు దాన్ని Control S తో save చేయాలి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 13,
    "lines": [
      "Recap: మీ code dot pie file లో ఉంటుంది, మరియు run చేసే ముందు దాన్ని Control S తో save చేయాలి."
    ]
  },
  {
    "id": "s13",
    "sceneNo": 13,
    "chapter": "Chapter 3 - Idea 2: print",
    "kind": "EXPLAIN",
    "title": "What does print do?",
    "diagram": null,
    "check": "I can say what print does.",
    "steps": [
      {
        "label": "STEP 13.1",
        "type": "STEP",
        "show": "print shows text on the screen",
        "say": "Print అంటే screen మీద text ని చూపించడం."
      },
      {
        "label": "STEP 13.2",
        "type": "STEP",
        "show": "Showing text is output",
        "say": "Video one లో నేర్చుకున్నట్టుగా, screen మీద text చూపించడం ఒక output."
      },
      {
        "label": "STEP 13.3",
        "type": "STEP",
        "show": "print is a function: a named tool",
        "say": "Print అనేది ఒక function — అంటే ఒక ప్రత్యేక పని చేసే పేరు ఉన్న tool."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Print అంటే screen మీద text ని చూపించడం.",
      "Video one లో నేర్చుకున్నట్టుగా, screen మీద text చూపించడం ఒక output.",
      "Print అనేది ఒక function — అంటే ఒక ప్రత్యేక పని చేసే పేరు ఉన్న tool."
    ]
  },
  {
    "id": "s14",
    "sceneNo": 14,
    "chapter": "Chapter 3 - Idea 2: print",
    "kind": "EXPLAIN",
    "title": "The shape of a print line",
    "diagram": null,
    "check": "I know the three parts of a print line.",
    "steps": [
      {
        "label": "STEP 14.1",
        "type": "STEP",
        "show": "The word print",
        "say": "మొదట small letters లో print అనే పదం ఉంటుంది."
      },
      {
        "label": "STEP 14.2",
        "type": "STEP",
        "show": "Round brackets after it",
        "say": "దాని తర్వాత రెండు round brackets ఉంటాయి."
      },
      {
        "label": "STEP 14.3",
        "type": "STEP",
        "show": "Text inside quotation marks",
        "say": "Brackets లోపల quotation marks మధ్యలో మీ text ని రాస్తారు."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "మొదట small letters లో print అనే పదం ఉంటుంది.",
      "దాని తర్వాత రెండు round brackets ఉంటాయి.",
      "Brackets లోపల quotation marks మధ్యలో మీ text ని రాస్తారు."
    ]
  },
  {
    "id": "s15",
    "sceneNo": 15,
    "chapter": "Chapter 3 - Idea 2: print",
    "kind": "EXPLAIN",
    "title": "Type your first line",
    "diagram": null,
    "check": "I can type my first line.",
    "steps": [
      {
        "label": "STEP 15.1",
        "type": "STEP",
        "show": "Type: print",
        "say": "Hello dot pie file లో మొదట print అని type చేయండి."
      },
      {
        "label": "STEP 15.2",
        "type": "STEP",
        "show": "Add the brackets: print()",
        "say": "వెంటనే దాని పక్కన రెండు round brackets పెట్టండి."
      },
      {
        "label": "STEP 15.3",
        "type": "STEP",
        "show": "Add the text: print(\"Hello, world!\")",
        "say": "Brackets లోపల quotation marks మధ్యలో Hello, world అని type చేయండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Hello dot pie file లో మొదట print అని type చేయండి.",
      "వెంటనే దాని పక్కన రెండు round brackets పెట్టండి.",
      "Brackets లోపల quotation marks మధ్యలో Hello, world అని type చేయండి."
    ]
  },
  {
    "id": "s16",
    "sceneNo": 16,
    "chapter": "Chapter 3 - Idea 2: print",
    "kind": "EXPLAIN",
    "title": "Python is exact",
    "diagram": null,
    "check": "I know Python is exact.",
    "steps": [
      {
        "label": "STEP 16.1",
        "type": "STEP",
        "show": "Spelling must be exact",
        "say": "Print spelling అక్షరం పొల్లుపోకుండా exact గా ఉండాలి."
      },
      {
        "label": "STEP 16.2",
        "type": "STEP",
        "show": "Capital letters matter",
        "say": "Capital letters చాలా ముఖ్యం — small print కి, capital Print కి తేడా ఉంది."
      },
      {
        "label": "STEP 16.3",
        "type": "STEP",
        "show": "Quotes and brackets come in pairs",
        "say": "Quotation marks మరియు brackets ఎప్పుడూ జంటగా, అంటే open మరియు close రెండూ ఉండాలి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Print spelling అక్షరం పొల్లుపోకుండా exact గా ఉండాలి.",
      "Capital letters చాలా ముఖ్యం — small print కి, capital Print కి తేడా ఉంది.",
      "Quotation marks మరియు brackets ఎప్పుడూ జంటగా, అంటే open మరియు close రెండూ ఉండాలి."
    ]
  },
  {
    "id": "s17",
    "sceneNo": 17,
    "chapter": "Chapter 3 - Idea 2: print",
    "kind": "EXPLAIN",
    "title": "A file with three lines",
    "diagram": null,
    "check": "I can write a three line program.",
    "steps": [
      {
        "label": "STEP 17.1",
        "type": "STEP",
        "show": "Line 1: print(\"Hello, my name is Asha.\")",
        "say": "My first program dot pie అనే కొత్త file లో first line: Hello, my name is Asha అని రాయండి."
      },
      {
        "label": "STEP 17.2",
        "type": "STEP",
        "show": "Line 2: print(\"I am learning Python.\")",
        "say": "Second line లో: I am learning Python అని రాయండి."
      },
      {
        "label": "STEP 17.3",
        "type": "STEP",
        "show": "Line 3: print(\"This is my first program.\")",
        "say": "Third line లో: This is my first program అని రాయండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "My first program dot pie అనే కొత్త file లో first line: Hello, my name is Asha అని రాయండి.",
      "Second line లో: I am learning Python అని రాయండి.",
      "Third line లో: This is my first program అని రాయండి."
    ]
  },
  {
    "id": "s18",
    "sceneNo": 18,
    "chapter": "Chapter 3 - Idea 2: print",
    "kind": "EXPLAIN",
    "title": "Other ways to print",
    "diagram": null,
    "check": "I know single and double quotes.",
    "steps": [
      {
        "label": "STEP 18.1",
        "type": "STEP",
        "show": "Single quotes also work",
        "say": "Python లో double quotes బదులు single quotes కూడా పనిచేస్తాయి."
      },
      {
        "label": "STEP 18.2",
        "type": "STEP",
        "show": "Use the same kind at both ends",
        "say": "కానీ రెండు వైపులా ఒకే రకమైన quote వాడాలి."
      },
      {
        "label": "STEP 18.3",
        "type": "STEP",
        "show": "We use double quotes in this course",
        "say": "ఈ course లో మనం double quotes వాడదాం — ఇది నా సూచన."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Python లో double quotes బదులు single quotes కూడా పనిచేస్తాయి.",
      "కానీ రెండు వైపులా ఒకే రకమైన quote వాడాలి.",
      "ఈ course లో మనం double quotes వాడదాం — ఇది నా సూచన."
    ]
  },
  {
    "id": "s19",
    "sceneNo": 19,
    "chapter": "Chapter 3 - Idea 2: print",
    "kind": "EXPLAIN",
    "title": "An empty print line",
    "diagram": null,
    "check": "I know print() makes a blank line.",
    "steps": [
      {
        "label": "STEP 19.1",
        "type": "STEP",
        "show": "print() with nothing inside",
        "say": "Brackets లోపల ఏమీ పెట్టకుండా print అని రాస్తే ఖాళీ line వస్తుంది."
      },
      {
        "label": "STEP 19.2",
        "type": "STEP",
        "show": "It makes a blank line in the output",
        "say": "అది output లో ఒక ఖాళీ blank line ని చూపిస్తుంది."
      },
      {
        "label": "STEP 19.3",
        "type": "STEP",
        "show": "Handy to separate parts",
        "say": "Output లోని వేర్వేరు భాగాలను విడదీసి చూపించడానికి ఇది బాగా ఉపయోగపడుతుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Brackets లోపల ఏమీ పెట్టకుండా print అని రాస్తే ఖాళీ line వస్తుంది.",
      "అది output లో ఒక ఖాళీ blank line ని చూపిస్తుంది.",
      "Output లోని వేర్వేరు భాగాలను విడదీసి చూపించడానికి ఇది బాగా ఉపయోగపడుతుంది."
    ]
  },
  {
    "id": "s20",
    "sceneNo": 20,
    "chapter": "Chapter 3 - Idea 2: print",
    "kind": "TRY IT",
    "title": "Try it: predict",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 20.1",
        "type": "QUESTION",
        "show": "What does print(\"Hi\") show?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Print brackets లో Hi quotes మధ్యలో ఉంటే ఏం కనిపిస్తుంది?"
      },
      {
        "label": "ANSWER 20.2",
        "type": "ANSWER",
        "show": "Hi",
        "say": "Answer: కేవలం Hi అని కనిపిస్తుంది, quotation marks లేకుండా."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Print brackets లో Hi quotes మధ్యలో ఉంటే ఏం కనిపిస్తుంది?",
      "Answer: కేవలం Hi అని కనిపిస్తుంది, quotation marks లేకుండా."
    ]
  },
  {
    "id": "s21",
    "sceneNo": 21,
    "chapter": "Chapter 3 - Idea 2: print",
    "kind": "TRY IT",
    "title": "Try it: three lines",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 21.1",
        "type": "QUESTION",
        "show": "A file has three print lines. How many lines show?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. ఒక file లో three print lines ఉంటే, output లో ఎన్ని lines కనిపిస్తాయి?"
      },
      {
        "label": "ANSWER 21.2",
        "type": "ANSWER",
        "show": "Three lines, one for each print.",
        "say": "Answer: three lines — ప్రతి print కి ఒక line."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. ఒక file లో three print lines ఉంటే, output లో ఎన్ని lines కనిపిస్తాయి?",
      "Answer: three lines — ప్రతి print కి ఒక line."
    ]
  },
  {
    "id": "s22",
    "sceneNo": 22,
    "chapter": "Chapter 3 - Idea 2: print",
    "kind": "RECAP",
    "title": "Recap: print",
    "diagram": null,
    "check": "I can explain print.",
    "steps": [
      {
        "label": "STEP 22.1",
        "type": "STEP",
        "show": "print(\"text\") shows text",
        "say": "Recap: print, round brackets మరియు quotation marks మధ్యలో text రాస్తే అది screen మీద కనిపిస్తుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 13,
    "lines": [
      "Recap: print, round brackets మరియు quotation marks మధ్యలో text రాస్తే అది screen మీద కనిపిస్తుంది."
    ]
  },
  {
    "id": "s23",
    "sceneNo": 23,
    "chapter": "Chapter 4 - Idea 3: Run your program",
    "kind": "EXPLAIN",
    "title": "Run way 1: the button",
    "diagram": null,
    "check": "I can run a file with the button.",
    "steps": [
      {
        "label": "STEP 23.1",
        "type": "STEP",
        "show": "Click Run Python File, top right",
        "say": "Editor top right లో ఉన్న Run Python File button ని click చేయండి."
      },
      {
        "label": "STEP 23.2",
        "type": "STEP",
        "show": "A terminal opens at the bottom",
        "say": "కింద భాగంలో ఒక terminal open అవుతుంది."
      },
      {
        "label": "STEP 23.3",
        "type": "STEP",
        "show": "Your output appears there",
        "say": "మీ program యొక్క output అక్కడ కనిపిస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Editor top right లో ఉన్న Run Python File button ని click చేయండి.",
      "కింద భాగంలో ఒక terminal open అవుతుంది.",
      "మీ program యొక్క output అక్కడ కనిపిస్తుంది."
    ]
  },
  {
    "id": "s24",
    "sceneNo": 24,
    "chapter": "Chapter 4 - Idea 3: Run your program",
    "kind": "EXPLAIN",
    "title": "Run way 2: the terminal",
    "diagram": null,
    "check": "I can run a file from the terminal.",
    "steps": [
      {
        "label": "STEP 24.1",
        "type": "STEP",
        "show": "Windows: python hello.py",
        "say": "Windows terminal లో python, space, hello dot pie అని type చేయండి."
      },
      {
        "label": "STEP 24.2",
        "type": "STEP",
        "show": "Mac and Linux: python3 hello.py",
        "say": "Mac మరియు Linux లో python three, space, hello dot pie అని type చేయండి."
      },
      {
        "label": "STEP 24.3",
        "type": "STEP",
        "show": "First check your folder with pwd",
        "say": "Video seven లో నేర్చుకున్నట్టు ముందు p w d కొట్టి సరైన folder లో ఉన్నారో చూడండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Windows terminal లో python, space, hello dot pie అని type చేయండి.",
      "Mac మరియు Linux లో python three, space, hello dot pie అని type చేయండి.",
      "Video seven లో నేర్చుకున్నట్టు ముందు p w d కొట్టి సరైన folder లో ఉన్నారో చూడండి."
    ]
  },
  {
    "id": "s25",
    "sceneNo": 25,
    "chapter": "Chapter 4 - Idea 3: Run your program",
    "kind": "EXPLAIN",
    "title": "Two Pythons on Windows?",
    "diagram": null,
    "check": "I know how to choose the Python on Windows.",
    "steps": [
      {
        "label": "STEP 25.1",
        "type": "STEP",
        "show": "You may have more than one Python",
        "say": "మీ computer లో ఒకటి కంటే ఎక్కువ Python versions ఉంటే కావల్సిన దాన్ని ఎంచుకోవచ్చు."
      },
      {
        "label": "STEP 25.2",
        "type": "STEP",
        "show": "Windows: py -V:3.14 hello.py",
        "say": "Windows లో p y, space, dash capital V, colon, three point one four, space, hello dot pie అని type చేయండి."
      },
      {
        "label": "STEP 25.3",
        "type": "STEP",
        "show": "Video five explained why",
        "say": "Video five లో మనం దీన్ని ఎందుకు వాడతామో వివరించాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "మీ computer లో ఒకటి కంటే ఎక్కువ Python versions ఉంటే కావల్సిన దాన్ని ఎంచుకోవచ్చు.",
      "Windows లో p y, space, dash capital V, colon, three point one four, space, hello dot pie అని type చేయండి.",
      "Video five లో మనం దీన్ని ఎందుకు వాడతామో వివరించాం."
    ]
  },
  {
    "id": "s26",
    "sceneNo": 26,
    "chapter": "Chapter 4 - Idea 3: Run your program",
    "kind": "EXPLAIN",
    "title": "Read the output",
    "diagram": null,
    "check": "I can read the output.",
    "steps": [
      {
        "label": "STEP 26.1",
        "type": "STEP",
        "show": "The output is Hello, world!",
        "say": "ఇప్పుడు output లో Hello, world అని కనిపిస్తుంది."
      },
      {
        "label": "STEP 26.2",
        "type": "STEP",
        "show": "The quotation marks are not shown",
        "say": "మీరు పెట్టిన quotation marks output లో కనిపించవు."
      },
      {
        "label": "STEP 26.3",
        "type": "STEP",
        "show": "Output is the result of the program",
        "say": "Output అంటే మీ program ఇచ్చే అసలు ఫలితం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఇప్పుడు output లో Hello, world అని కనిపిస్తుంది.",
      "మీరు పెట్టిన quotation marks output లో కనిపించవు.",
      "Output అంటే మీ program ఇచ్చే అసలు ఫలితం."
    ]
  },
  {
    "id": "s27",
    "sceneNo": 27,
    "chapter": "Chapter 4 - Idea 3: Run your program",
    "kind": "EXPLAIN",
    "title": "Line by line",
    "diagram": null,
    "check": "I can trace a program line by line.",
    "steps": [
      {
        "label": "STEP 27.1",
        "type": "STEP",
        "show": "Step 1: line 1 shows the first text",
        "say": "Python ముందుగా line one చదివి, మొదటి text ని చూపిస్తుంది."
      },
      {
        "label": "STEP 27.2",
        "type": "STEP",
        "show": "Step 2: line 2 shows the second text",
        "say": "ఆ తర్వాత line two చదివి రెండో text ని చూపిస్తుంది."
      },
      {
        "label": "STEP 27.3",
        "type": "STEP",
        "show": "Step 3: line 3 shows the third text",
        "say": "చివరగా line three చదివి మూడో text ని చూపిస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Python ముందుగా line one చదివి, మొదటి text ని చూపిస్తుంది.",
      "ఆ తర్వాత line two చదివి రెండో text ని చూపిస్తుంది.",
      "చివరగా line three చదివి మూడో text ని చూపిస్తుంది."
    ]
  },
  {
    "id": "s28",
    "sceneNo": 28,
    "chapter": "Chapter 4 - Idea 3: Run your program",
    "kind": "EXPLAIN",
    "title": "Order matters",
    "diagram": null,
    "check": "I know the order of lines matters.",
    "steps": [
      {
        "label": "STEP 28.1",
        "type": "STEP",
        "show": "Lines run from the top, in order",
        "say": "Program లోని lines పై నుండి కిందికి, ఒక దాని తర్వాత ఒకటి వరుసగా run అవుతాయి."
      },
      {
        "label": "STEP 28.2",
        "type": "STEP",
        "show": "Example: First, then Second",
        "say": "ఉదాహరణకి First, ఆపై Second అని రాస్తే ముందు First, తర్వాత Second కనిపిస్తాయి."
      },
      {
        "label": "STEP 28.3",
        "type": "STEP",
        "show": "Swap the lines and the output swaps",
        "say": "ఆ రెండు lines ని తారుమారు చేస్తే output కూడా తారుమారు అవుతుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Program లోని lines పై నుండి కిందికి, ఒక దాని తర్వాత ఒకటి వరుసగా run అవుతాయి.",
      "ఉదాహరణకి First, ఆపై Second అని రాస్తే ముందు First, తర్వాత Second కనిపిస్తాయి.",
      "ఆ రెండు lines ని తారుమారు చేస్తే output కూడా తారుమారు అవుతుంది."
    ]
  },
  {
    "id": "s29",
    "sceneNo": 29,
    "chapter": "Chapter 4 - Idea 3: Run your program",
    "kind": "TRY IT",
    "title": "Try it: the button",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 29.1",
        "type": "QUESTION",
        "show": "Which button runs the file in VS Code?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. VS Code లో మీ file ని run చేసే button పేరు ఏంటి?"
      },
      {
        "label": "ANSWER 29.2",
        "type": "ANSWER",
        "show": "Run Python File.",
        "say": "Answer: Run Python File."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. VS Code లో మీ file ని run చేసే button పేరు ఏంటి?",
      "Answer: Run Python File."
    ]
  },
  {
    "id": "s30",
    "sceneNo": 30,
    "chapter": "Chapter 4 - Idea 3: Run your program",
    "kind": "TRY IT",
    "title": "Try it: Mac command",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 30.1",
        "type": "QUESTION",
        "show": "On a Mac, which command runs hello.py?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Mac లో hello dot pie ని run చేసే command ఏది?"
      },
      {
        "label": "ANSWER 30.2",
        "type": "ANSWER",
        "show": "python3 hello.py",
        "say": "Answer: python three, space, hello dot pie."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Mac లో hello dot pie ని run చేసే command ఏది?",
      "Answer: python three, space, hello dot pie."
    ]
  },
  {
    "id": "s31",
    "sceneNo": 31,
    "chapter": "Chapter 4 - Idea 3: Run your program",
    "kind": "RECAP",
    "title": "Recap: run",
    "diagram": null,
    "check": "I can run a program.",
    "steps": [
      {
        "label": "STEP 31.1",
        "type": "STEP",
        "show": "Save, run, read the output",
        "say": "Recap: File ని save చేసి, button లేదా terminal తో run చేసి, వచ్చే output ని చదవండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 13,
    "lines": [
      "Recap: File ని save చేసి, button లేదా terminal తో run చేసి, వచ్చే output ని చదవండి."
    ]
  },
  {
    "id": "s32",
    "sceneNo": 32,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "What is an error?",
    "diagram": null,
    "check": "I know errors are normal.",
    "steps": [
      {
        "label": "STEP 32.1",
        "type": "STEP",
        "show": "An error is Python asking for help",
        "say": "Error అంటే Python ఎక్కడ ఆగిపోయిందో మీకు చెప్పి సహాయం అడగడం."
      },
      {
        "label": "STEP 32.2",
        "type": "STEP",
        "show": "Errors are normal, even for experts",
        "say": "Errors రావడం చాలా సాధారణం — senior experts కి కూడా వస్తాయి."
      },
      {
        "label": "STEP 32.3",
        "type": "STEP",
        "show": "An error is help, not failure",
        "say": "Error అనేది ఒక సహాయం మాత్రమే, ఓటమి అస్సలు కాదు."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "Error అంటే Python ఎక్కడ ఆగిపోయిందో మీకు చెప్పి సహాయం అడగడం.",
      "Errors రావడం చాలా సాధారణం — senior experts కి కూడా వస్తాయి.",
      "Error అనేది ఒక సహాయం మాత్రమే, ఓటమి అస్సలు కాదు."
    ]
  },
  {
    "id": "s33",
    "sceneNo": 33,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "Parts of an error message",
    "diagram": null,
    "check": "I know the parts of an error.",
    "steps": [
      {
        "label": "STEP 33.1",
        "type": "STEP",
        "show": "Traceback: the story of what happened",
        "say": "Traceback అంటే ఏం జరిగిందో వివరించే కథ లాంటిది."
      },
      {
        "label": "STEP 33.2",
        "type": "STEP",
        "show": "File and line number: where",
        "say": "File పేరు మరియు line number ఎక్కడ తప్పు జరిగిందో చూపిస్తాయి."
      },
      {
        "label": "STEP 33.3",
        "type": "STEP",
        "show": "The last line: what went wrong",
        "say": "అన్నిటికంటే చివరి line అసలు ఏం తప్పయిందో చెప్తుంది."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "Traceback అంటే ఏం జరిగిందో వివరించే కథ లాంటిది.",
      "File పేరు మరియు line number ఎక్కడ తప్పు జరిగిందో చూపిస్తాయి.",
      "అన్నిటికంటే చివరి line అసలు ఏం తప్పయిందో చెప్తుంది."
    ]
  },
  {
    "id": "s34",
    "sceneNo": 34,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "Read the last line first",
    "diagram": null,
    "check": "I know the order for reading an error.",
    "steps": [
      {
        "label": "STEP 34.1",
        "type": "STEP",
        "show": "Start with the last line",
        "say": "Error వచ్చినప్పుడు ఎప్పుడూ చివరి line ని మొదట చదవండి."
      },
      {
        "label": "STEP 34.2",
        "type": "STEP",
        "show": "Then find the line number",
        "say": "తర్వాత దానికి పైన ఉన్న line number ని చూడండి."
      },
      {
        "label": "STEP 34.3",
        "type": "STEP",
        "show": "Then look at that line in your file",
        "say": "ఆపై మీ file లో సరిగ్గా ఆ line నంబర్ దగ్గర check చేయండి."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "Error వచ్చినప్పుడు ఎప్పుడూ చివరి line ని మొదట చదవండి.",
      "తర్వాత దానికి పైన ఉన్న line number ని చూడండి.",
      "ఆపై మీ file లో సరిగ్గా ఆ line నంబర్ దగ్గర check చేయండి."
    ]
  },
  {
    "id": "s35",
    "sceneNo": 35,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "Mistake 1: a typing slip",
    "diagram": null,
    "check": "I can fix a typing slip.",
    "steps": [
      {
        "label": "STEP 35.1",
        "type": "STEP",
        "show": "Code: prnt(\"Hello, world!\")",
        "say": "Mistake one: print బదులు పొరపాటున prnt అని రాశారు."
      },
      {
        "label": "STEP 35.2",
        "type": "STEP",
        "show": "Last line: name prnt is not defined",
        "say": "చివరి line లో NameError: name prnt is not defined, Did you mean print అని వస్తుంది."
      },
      {
        "label": "STEP 35.3",
        "type": "STEP",
        "show": "Fix: spell print correctly",
        "say": "Fix: print అని సరిగ్గా రాసి, save చేసి మళ్లీ run చేయండి."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "Mistake one: print బదులు పొరపాటున prnt అని రాశారు.",
      "చివరి line లో NameError: name prnt is not defined, Did you mean print అని వస్తుంది.",
      "Fix: print అని సరిగ్గా రాసి, save చేసి మళ్లీ run చేయండి."
    ]
  },
  {
    "id": "s36",
    "sceneNo": 36,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "Mistake 2: a capital letter",
    "diagram": null,
    "check": "I can fix a capital letter mistake.",
    "steps": [
      {
        "label": "STEP 36.1",
        "type": "STEP",
        "show": "Code: Print with a capital P",
        "say": "Mistake two: small p బదులు capital P తో Print అని రాశారు."
      },
      {
        "label": "STEP 36.2",
        "type": "STEP",
        "show": "Last line: name Print is not defined",
        "say": "చివరి line లో NameError: name Print is not defined, Did you mean print అని వస్తుంది."
      },
      {
        "label": "STEP 36.3",
        "type": "STEP",
        "show": "Fix: use a small p",
        "say": "Fix: small p తో print అని మార్చండి."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "Mistake two: small p బదులు capital P తో Print అని రాశారు.",
      "చివరి line లో NameError: name Print is not defined, Did you mean print అని వస్తుంది.",
      "Fix: small p తో print అని మార్చండి."
    ]
  },
  {
    "id": "s37",
    "sceneNo": 37,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "Mistake 3: a missing quote",
    "diagram": null,
    "check": "I can fix a missing quote.",
    "steps": [
      {
        "label": "STEP 37.1",
        "type": "STEP",
        "show": "Code: print(\"Hello, world!)",
        "say": "Mistake three: text చివర closing quotation mark మర్చిపోయారు."
      },
      {
        "label": "STEP 37.2",
        "type": "STEP",
        "show": "Last line: SyntaxError: unterminated string literal",
        "say": "చివరి line లో SyntaxError: unterminated string literal అని వస్తుంది — అంటే text సరిగ్గా మూయలేదని అర్థం."
      },
      {
        "label": "STEP 37.3",
        "type": "STEP",
        "show": "Fix: add the closing quotation mark",
        "say": "Fix: చివర missing quotation mark ని పెట్టండి."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "Mistake three: text చివర closing quotation mark మర్చిపోయారు.",
      "చివరి line లో SyntaxError: unterminated string literal అని వస్తుంది — అంటే text సరిగ్గా మూయలేదని అర్థం.",
      "Fix: చివర missing quotation mark ని పెట్టండి."
    ]
  },
  {
    "id": "s38",
    "sceneNo": 38,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "Mistake 4: a missing bracket",
    "diagram": null,
    "check": "I can fix a missing bracket.",
    "steps": [
      {
        "label": "STEP 38.1",
        "type": "STEP",
        "show": "Code: print(\"Hello, world!\"",
        "say": "Mistake four: చివర closing round bracket మర్చిపోయారు."
      },
      {
        "label": "STEP 38.2",
        "type": "STEP",
        "show": "Last line: SyntaxError: '(' was never closed",
        "say": "చివరి line లో SyntaxError: open bracket was never closed అని వస్తుంది."
      },
      {
        "label": "STEP 38.3",
        "type": "STEP",
        "show": "Fix: add the closing bracket",
        "say": "Fix: చివర closing bracket ని జత చేయండి."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "Mistake four: చివర closing round bracket మర్చిపోయారు.",
      "చివరి line లో SyntaxError: open bracket was never closed అని వస్తుంది.",
      "Fix: చివర closing bracket ని జత చేయండి."
    ]
  },
  {
    "id": "s39",
    "sceneNo": 39,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "Two kinds of error",
    "diagram": null,
    "check": "I know two kinds of error.",
    "steps": [
      {
        "label": "STEP 39.1",
        "type": "STEP",
        "show": "SyntaxError: Python cannot read the line",
        "say": "SyntaxError అంటే ఆ line లోని వ్యాకరణం తప్పుగా ఉండి Python చదవలేకపోవడం."
      },
      {
        "label": "STEP 39.2",
        "type": "STEP",
        "show": "NameError: Python does not know a name",
        "say": "NameError అంటే మీరు రాసిన పేరు Python కి తెలియదని అర్థం."
      },
      {
        "label": "STEP 39.3",
        "type": "STEP",
        "show": "Both show the line number",
        "say": "రెండూ line number చూపిస్తాయి — syntax errors కొన్నిసార్లు తర్వాతి line ని కూడా చూపించొచ్చు."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "SyntaxError అంటే ఆ line లోని వ్యాకరణం తప్పుగా ఉండి Python చదవలేకపోవడం.",
      "NameError అంటే మీరు రాసిన పేరు Python కి తెలియదని అర్థం.",
      "రెండూ line number చూపిస్తాయి — syntax errors కొన్నిసార్లు తర్వాతి line ని కూడా చూపించొచ్చు."
    ]
  },
  {
    "id": "s40",
    "sceneNo": 40,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "VS Code can help",
    "diagram": null,
    "check": "I know VS Code can help.",
    "steps": [
      {
        "label": "STEP 40.1",
        "type": "STEP",
        "show": "VS Code may underline mistakes",
        "say": "తప్పు ఉన్న చోట VS Code చిన్న wavy line గీసి ముందే హెచ్చరిస్తుంది."
      },
      {
        "label": "STEP 40.2",
        "type": "STEP",
        "show": "Hover to read the message",
        "say": "దాని మీద mouse పెడితే ఆ error message కనిపిస్తుంది."
      },
      {
        "label": "STEP 40.3",
        "type": "STEP",
        "show": "Still read the real error when you run",
        "say": "అయినా సరే, file run చేశాక terminal లో వచ్చే అసలైన error కూడా తప్పక చదవండి."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "తప్పు ఉన్న చోట VS Code చిన్న wavy line గీసి ముందే హెచ్చరిస్తుంది.",
      "దాని మీద mouse పెడితే ఆ error message కనిపిస్తుంది.",
      "అయినా సరే, file run చేశాక terminal లో వచ్చే అసలైన error కూడా తప్పక చదవండి."
    ]
  },
  {
    "id": "s41",
    "sceneNo": 41,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "Fix one error at a time",
    "diagram": null,
    "check": "I know to fix one error at a time.",
    "steps": [
      {
        "label": "STEP 41.1",
        "type": "STEP",
        "show": "Fix one error, save, run again",
        "say": "ఒక్కోసారి ఒక error మాత్రమే సరిచేసి, save చేసి మళ్లీ run చేయండి."
      },
      {
        "label": "STEP 41.2",
        "type": "STEP",
        "show": "A new error may appear",
        "say": "ఒకటి పోయాక కొత్త error కనిపించొచ్చు."
      },
      {
        "label": "STEP 41.3",
        "type": "STEP",
        "show": "That is progress, not failure",
        "say": "అంటే మీరు ముందుకు వెళ్తున్నారని అర్థం — అది progress, failure కాదు."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "ఒక్కోసారి ఒక error మాత్రమే సరిచేసి, save చేసి మళ్లీ run చేయండి.",
      "ఒకటి పోయాక కొత్త error కనిపించొచ్చు.",
      "అంటే మీరు ముందుకు వెళ్తున్నారని అర్థం — అది progress, failure కాదు."
    ]
  },
  {
    "id": "s42",
    "sceneNo": 42,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "EXPLAIN",
    "title": "Use your error log",
    "diagram": null,
    "check": "I know how to log an error.",
    "steps": [
      {
        "label": "STEP 42.1",
        "type": "STEP",
        "show": "Write the error message",
        "say": "మీ error log లో వచ్చిన error message ని రాయండి."
      },
      {
        "label": "STEP 42.2",
        "type": "STEP",
        "show": "Write the cause",
        "say": "ఆ error ఎందుకు వచ్చిందో దాని cause రాయండి."
      },
      {
        "label": "STEP 42.3",
        "type": "STEP",
        "show": "Write the fix",
        "say": "దాన్ని ఎలా సరిచేశారో ఆ fix కూడా రాయండి."
      }
    ],
    "accent": "#DC2626",
    "estSec": 29,
    "lines": [
      "మీ error log లో వచ్చిన error message ని రాయండి.",
      "ఆ error ఎందుకు వచ్చిందో దాని cause రాయండి.",
      "దాన్ని ఎలా సరిచేశారో ఆ fix కూడా రాయండి."
    ]
  },
  {
    "id": "s43",
    "sceneNo": 43,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "TRY IT",
    "title": "Try it: Did you mean",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 43.1",
        "type": "QUESTION",
        "show": "Python says: Did you mean: print. What does it tell you?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Python Did you mean print అంటోంది — అది ఏం చెప్తోంది?"
      },
      {
        "label": "ANSWER 43.2",
        "type": "ANSWER",
        "show": "You probably made a typing slip in the name.",
        "say": "Answer: పేరు టైప్ చేయడంలో చిన్న తప్పు జరిగింది, Python సరైన పేరుని సూచిస్తోంది."
      }
    ],
    "accent": "#DC2626",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Python Did you mean print అంటోంది — అది ఏం చెప్తోంది?",
      "Answer: పేరు టైప్ చేయడంలో చిన్న తప్పు జరిగింది, Python సరైన పేరుని సూచిస్తోంది."
    ]
  },
  {
    "id": "s44",
    "sceneNo": 44,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "TRY IT",
    "title": "Try it: which error",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 44.1",
        "type": "QUESTION",
        "show": "A closing quotation mark is missing. Which error?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Closing quotation mark లేకపోతే ఏ error వస్తుంది?"
      },
      {
        "label": "ANSWER 44.2",
        "type": "ANSWER",
        "show": "SyntaxError (unterminated string literal).",
        "say": "Answer: SyntaxError, unterminated string literal."
      }
    ],
    "accent": "#DC2626",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Closing quotation mark లేకపోతే ఏ error వస్తుంది?",
      "Answer: SyntaxError, unterminated string literal."
    ]
  },
  {
    "id": "s45",
    "sceneNo": 45,
    "chapter": "Chapter 5 - Idea 4: Read an error",
    "kind": "RECAP",
    "title": "Recap: errors",
    "diagram": null,
    "check": "I can read and fix a simple error.",
    "steps": [
      {
        "label": "STEP 45.1",
        "type": "STEP",
        "show": "Read the last line first; fix one at a time",
        "say": "Recap: Error చివరి line ని మొదట చదవండి, line number చూడండి, ఒక్కో తప్పుని సరిచేసి error log లో రాయండి."
      }
    ],
    "accent": "#DC2626",
    "estSec": 13,
    "lines": [
      "Recap: Error చివరి line ని మొదట చదవండి, line number చూడండి, ఒక్కో తప్పుని సరిచేసి error log లో రాయండి."
    ]
  },
  {
    "id": "s46",
    "sceneNo": 46,
    "chapter": "Chapter 6 - Check and finish Phase 0",
    "kind": "EXPLAIN",
    "title": "Your checklist",
    "diagram": null,
    "check": "I can check my own work.",
    "steps": [
      {
        "label": "STEP 46.1",
        "type": "STEP",
        "show": "hello.py runs and shows Hello, world!",
        "say": "మీ hello dot pie file run అయి Hello, world అని చూపిస్తోంది."
      },
      {
        "label": "STEP 46.2",
        "type": "STEP",
        "show": "my_first_program.py shows three lines",
        "say": "మీ three line program మూడు lines ని చక్కగా చూపిస్తోంది."
      },
      {
        "label": "STEP 46.3",
        "type": "STEP",
        "show": "You fixed the four mistakes",
        "say": "మీరు ఆ నాలుగు common mistakes ని కూడా స్వయంగా సరిచేశారు."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "మీ hello dot pie file run అయి Hello, world అని చూపిస్తోంది.",
      "మీ three line program మూడు lines ని చక్కగా చూపిస్తోంది.",
      "మీరు ఆ నాలుగు common mistakes ని కూడా స్వయంగా సరిచేశారు."
    ]
  },
  {
    "id": "s47",
    "sceneNo": 47,
    "chapter": "Chapter 6 - Check and finish Phase 0",
    "kind": "EXPLAIN",
    "title": "Good habits",
    "diagram": null,
    "check": "I know three good habits.",
    "steps": [
      {
        "label": "STEP 47.1",
        "type": "STEP",
        "show": "Save before you run",
        "say": "ఎప్పుడూ run చేసే ముందు save చేయండి."
      },
      {
        "label": "STEP 47.2",
        "type": "STEP",
        "show": "Run from the right folder",
        "say": "P w d చూసి సరైన folder లోనే run చేయండి."
      },
      {
        "label": "STEP 47.3",
        "type": "STEP",
        "show": "Read the last line first",
        "say": "Error వస్తే ఎప్పుడూ చివరి line మొదట చదవండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "ఎప్పుడూ run చేసే ముందు save చేయండి.",
      "P w d చూసి సరైన folder లోనే run చేయండి.",
      "Error వస్తే ఎప్పుడూ చివరి line మొదట చదవండి."
    ]
  },
  {
    "id": "s48",
    "sceneNo": 48,
    "chapter": "Chapter 6 - Check and finish Phase 0",
    "kind": "EXPLAIN",
    "title": "You finished Phase 0",
    "diagram": null,
    "check": "I finished Phase 0.",
    "steps": [
      {
        "label": "STEP 48.1",
        "type": "STEP",
        "show": "Phase 0 is complete",
        "say": "అభినందనలు! Phase zero పూర్తిగా పూర్తయింది."
      },
      {
        "label": "STEP 48.2",
        "type": "STEP",
        "show": "You can run real Python",
        "say": "ఇప్పుడు మీరు నిజమైన Python programs రాసి run చేయగలరు."
      },
      {
        "label": "STEP 48.3",
        "type": "STEP",
        "show": "Phase 1 starts with Video 9",
        "say": "తర్వాత Video nine నుండి మన Phase one మొదలవుతుంది."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "అభినందనలు! Phase zero పూర్తిగా పూర్తయింది.",
      "ఇప్పుడు మీరు నిజమైన Python programs రాసి run చేయగలరు.",
      "తర్వాత Video nine నుండి మన Phase one మొదలవుతుంది."
    ]
  },
  {
    "id": "s49",
    "sceneNo": 49,
    "chapter": "Chapter 6 - Check and finish Phase 0",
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
    "chapter": "Chapter 6 - Check and finish Phase 0",
    "kind": "EXPLAIN",
    "title": "Your next step",
    "diagram": null,
    "check": "I know my next step.",
    "steps": [
      {
        "label": "STEP 50.1",
        "type": "STEP",
        "show": "Next: Video 9: Text in Python",
        "say": "తర్వాత Video nine లో Python లో text, అంటే strings, quotes మరియు print గురించి నేర్చుకుంటారు."
      },
      {
        "label": "STEP 50.2",
        "type": "STEP",
        "show": "You will learn strings step by step",
        "say": "Strings ని ప్రతి చిన్న విషయం వివరంగా step by step నేర్చుకుంటారు."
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
      "తర్వాత Video nine లో Python లో text, అంటే strings, quotes మరియు print గురించి నేర్చుకుంటారు.",
      "Strings ని ప్రతి చిన్న విషయం వివరంగా step by step నేర్చుకుంటారు.",
      "మీ notebook ని ready గా పెట్టుకోండి."
    ]
  },
  {
    "id": "s51",
    "sceneNo": 51,
    "chapter": "Chapter 6 - Check and finish Phase 0",
    "kind": "RECAP",
    "title": "Final recap",
    "diagram": null,
    "check": "I can explain all four ideas.",
    "steps": [
      {
        "label": "STEP 51.1",
        "type": "STEP",
        "show": "File, print, run, errors",
        "say": "Final recap: Python file, print, run చేయడం మరియు errors చదవడం అనే నాలుగు ideas నేర్చుకున్నాం."
      },
      {
        "label": "STEP 51.2",
        "type": "STEP",
        "show": "Read the last line first",
        "say": "Error వస్తే ఎప్పుడూ దాని చివరి line ని మొదట చదవండి."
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
      "Final recap: Python file, print, run చేయడం మరియు errors చదవడం అనే నాలుగు ideas నేర్చుకున్నాం.",
      "Error వస్తే ఎప్పుడూ దాని చివరి line ని మొదట చదవండి.",
      "Learning pace మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
    ]
  },
  {
    "id": "s52",
    "sceneNo": 52,
    "chapter": "Chapter 6 - Check and finish Phase 0",
    "kind": "EXPLAIN",
    "title": "Next: Video 9",
    "diagram": "next_v9",
    "check": "",
    "steps": [
      {
        "label": "STEP 52.1",
        "type": "STEP",
        "show": "Next Video 9 (Phase 1): Text in Python — Strings & Quotes",
        "say": "తర్వాత Video nine తో Phase one లోకి అడుగుపెట్టి, Python లో strings మరియు text ని ఎలా వాడాలో చూద్దాం."
      },
      {
        "label": "STEP 52.2",
        "type": "STEP",
        "show": "See you in Video 9 — మళ్ళీ కలుద్దాం!",
        "say": "Video nine లో మళ్ళీ కలుద్దాం! Phase zero పూర్తి చేసినందుకు అభినందనలు మరియు ధన్యవాదాలు."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "తర్వాత Video nine తో Phase one లోకి అడుగుపెట్టి, Python లో strings మరియు text ని ఎలా వాడాలో చూద్దాం.",
      "Video nine లో మళ్ళీ కలుద్దాం! Phase zero పూర్తి చేసినందుకు అభినందనలు మరియు ధన్యవాదాలు."
    ]
  }
];
