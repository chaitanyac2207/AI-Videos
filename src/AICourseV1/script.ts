// Auto-generated from scripts/build_script_v1.py
// VIDEO 1 (Pack v4): What is a computer program? Input, process, output, files and folders (58 Section 7 scenes / 153 steps + Scene 59 teaser = 59 scenes, 155 steps)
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
        "show": "Video 1: What is a computer program?",
        "say": "నమస్కారం! Video one కి welcome. ఈ రోజు computer program అంటే ఏంటో నెమ్మదిగా నేర్చుకుందాం."
      },
      {
        "label": "STEP 01.2",
        "type": "STEP",
        "show": "Four ideas today",
        "say": "ఈ రోజు four ideas నేర్చుకుంటాం: program, input and output, file, మరియు folder."
      },
      {
        "label": "STEP 01.3",
        "type": "STEP",
        "show": "No code and no install today",
        "say": "ఈ రోజు code లేదు, ఏమీ install చేయక్కర్లేదు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "నమస్కారం! Video one కి welcome. ఈ రోజు computer program అంటే ఏంటో నెమ్మదిగా నేర్చుకుందాం.",
      "ఈ రోజు four ideas నేర్చుకుంటాం: program, input and output, file, మరియు folder.",
      "ఈ రోజు code లేదు, ఏమీ install చేయక్కర్లేదు."
    ]
  },
  {
    "id": "s02",
    "sceneNo": 2,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "EXPLAIN",
    "title": "Why start here?",
    "diagram": null,
    "check": "I know why programs come first.",
    "steps": [
      {
        "label": "STEP 02.1",
        "type": "STEP",
        "show": "Every app is a program",
        "say": "ఫోన్ లో ప్రతి app ఒక program."
      },
      {
        "label": "STEP 02.2",
        "type": "STEP",
        "show": "AI is made of programs too",
        "say": "AI కూడా programs తోనే తయారవుతుంది."
      },
      {
        "label": "STEP 02.3",
        "type": "STEP",
        "show": "So we understand programs first",
        "say": "అందుకే ముందు programs ని బాగా అర్థం చేసుకుందాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఫోన్ లో ప్రతి app ఒక program.",
      "AI కూడా programs తోనే తయారవుతుంది.",
      "అందుకే ముందు programs ని బాగా అర్థం చేసుకుందాం."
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
        "show": "How many phases does the course have?",
        "say": "Roadmap లో నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Course లో ఎన్ని phases ఉన్నాయి?"
      },
      {
        "label": "ANSWER 03.2",
        "type": "ANSWER",
        "show": "Ten phases.",
        "say": "Answer: phase zero నుండి phase nine వరకు, మొత్తం ten phases ఉన్నాయి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Roadmap లో నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Course లో ఎన్ని phases ఉన్నాయి?",
      "Answer: phase zero నుండి phase nine వరకు, మొత్తం ten phases ఉన్నాయి."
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
        "show": "Is a job guaranteed after the course?",
        "say": "Question two. ఇక్కడ pause చేసి చెప్పండి. Course తర్వాత job guarantee ఉంటుందా?"
      },
      {
        "label": "ANSWER 04.2",
        "type": "ANSWER",
        "show": "Yes — based on your regular practice, skills and mindset.",
        "say": "Answer: Yes — మీ regular practice, skills మరియు సరైన mindset ఉంటే, మీరు compulsory గా job path లో ఉంటారు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question two. ఇక్కడ pause చేసి చెప్పండి. Course తర్వాత job guarantee ఉంటుందా?",
      "Answer: Yes — మీ regular practice, skills మరియు సరైన mindset ఉంటే, మీరు compulsory గా job path లో ఉంటారు."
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
        "show": "Which phase teaches Python?",
        "say": "Question three. ఇక్కడ pause చేసి చెప్పండి. Python ఏ phase లో నేర్చుకుంటాం?"
      },
      {
        "label": "ANSWER 05.2",
        "type": "ANSWER",
        "show": "Phase 1: Python from zero.",
        "say": "Answer: Phase one, Python from zero."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question three. ఇక్కడ pause చేసి చెప్పండి. Python ఏ phase లో నేర్చుకుంటాం?",
      "Answer: Phase one, Python from zero."
    ]
  },
  {
    "id": "s06",
    "sceneNo": 6,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "EXPLAIN",
    "title": "How to use this video",
    "diagram": null,
    "check": "I know how to use this video.",
    "steps": [
      {
        "label": "STEP 06.1",
        "type": "STEP",
        "show": "Press Next only when you understand",
        "say": "Step పూర్తిగా understand అయ్యాక మాత్రమే Next నొక్కండి."
      },
      {
        "label": "STEP 06.2",
        "type": "STEP",
        "show": "Try-it cards have no timer",
        "say": "Try it cards కి timer లేదు, మీ time మీరు తీసుకోండి."
      },
      {
        "label": "STEP 06.3",
        "type": "STEP",
        "show": "Replay any scene",
        "say": "ఏ scene అయినా మీకు కావాలంటే మళ్లీ మళ్లీ చూడొచ్చు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Step పూర్తిగా understand అయ్యాక మాత్రమే Next నొక్కండి.",
      "Try it cards కి timer లేదు, మీ time మీరు తీసుకోండి.",
      "ఏ scene అయినా మీకు కావాలంటే మళ్లీ మళ్లీ చూడొచ్చు."
    ]
  },
  {
    "id": "s07",
    "sceneNo": 7,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "EXPLAIN",
    "title": "Why: think of making tea",
    "diagram": null,
    "check": "I know that steps have an order.",
    "steps": [
      {
        "label": "STEP 07.1",
        "type": "STEP",
        "show": "Think about making tea",
        "say": "ఇంట్లో tea ఎలా చేస్తారో ఒక్కసారి ఆలోచించండి."
      },
      {
        "label": "STEP 07.2",
        "type": "STEP",
        "show": "You follow small steps",
        "say": "ఒక్కో చిన్న step ని ఒకదాని తర్వాత ఒకటి వరుసగా follow అవుతారు."
      },
      {
        "label": "STEP 07.3",
        "type": "STEP",
        "show": "The steps have an order",
        "say": "ఆ steps కి ఒక ఖచ్చితమైన order ఉంటుంది."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "ఇంట్లో tea ఎలా చేస్తారో ఒక్కసారి ఆలోచించండి.",
      "ఒక్కో చిన్న step ని ఒకదాని తర్వాత ఒకటి వరుసగా follow అవుతారు.",
      "ఆ steps కి ఒక ఖచ్చితమైన order ఉంటుంది."
    ]
  },
  {
    "id": "s08",
    "sceneNo": 8,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "EXPLAIN",
    "title": "The steps of making tea",
    "diagram": null,
    "check": "I can list the steps of tea in order.",
    "steps": [
      {
        "label": "STEP 08.1",
        "type": "STEP",
        "show": "Step 1: boil the water",
        "say": "Step one: మొదట water మరిగించాలి."
      },
      {
        "label": "STEP 08.2",
        "type": "STEP",
        "show": "Step 2: add the tea leaves",
        "say": "Step two: తర్వాత tea ఆకులు వేయాలి."
      },
      {
        "label": "STEP 08.3",
        "type": "STEP",
        "show": "Step 3: add milk and sugar",
        "say": "Step three: చివరగా milk, sugar వేయాలి."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "Step one: మొదట water మరిగించాలి.",
      "Step two: తర్వాత tea ఆకులు వేయాలి.",
      "Step three: చివరగా milk, sugar వేయాలి."
    ]
  },
  {
    "id": "s09",
    "sceneNo": 9,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "EXPLAIN",
    "title": "What if the order is wrong?",
    "diagram": null,
    "check": "I know a wrong order gives a wrong result.",
    "steps": [
      {
        "label": "STEP 09.1",
        "type": "STEP",
        "show": "What if the order is wrong?",
        "say": "ఒకవేళ water వేడెక్కకముందే milk పోస్తే, అంటే order తప్పైతే ఏమవుతుంది?"
      },
      {
        "label": "STEP 09.2",
        "type": "STEP",
        "show": "The result is not the tea you wanted",
        "say": "మనకు కావాల్సిన tea అస్సలు రాదు."
      },
      {
        "label": "STEP 09.3",
        "type": "STEP",
        "show": "So the order of steps matters",
        "say": "కాబట్టి steps యొక్క order చాలా important."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "ఒకవేళ water వేడెక్కకముందే milk పోస్తే, అంటే order తప్పైతే ఏమవుతుంది?",
      "మనకు కావాల్సిన tea అస్సలు రాదు.",
      "కాబట్టి steps యొక్క order చాలా important."
    ]
  },
  {
    "id": "s10",
    "sceneNo": 10,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "EXPLAIN",
    "title": "What is a program?",
    "diagram": null,
    "check": "I can say what a program is.",
    "steps": [
      {
        "label": "STEP 10.1",
        "type": "STEP",
        "show": "A program is a list of instructions",
        "say": "Program అంటే computer కి మనం ఇచ్చే instructions list."
      },
      {
        "label": "STEP 10.2",
        "type": "STEP",
        "show": "The computer follows them in order",
        "say": "Computer వాటిని ఒక్కొక్కటిగా, అదే order లో follow చేస్తుంది."
      },
      {
        "label": "STEP 10.3",
        "type": "STEP",
        "show": "A program is like a recipe",
        "say": "అంటే program అనేది computer కి ఒక వంట recipe లాంటిది."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "Program అంటే computer కి మనం ఇచ్చే instructions list.",
      "Computer వాటిని ఒక్కొక్కటిగా, అదే order లో follow చేస్తుంది.",
      "అంటే program అనేది computer కి ఒక వంట recipe లాంటిది."
    ]
  },
  {
    "id": "s11",
    "sceneNo": 11,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "EXPLAIN",
    "title": "Where the recipe picture stops",
    "diagram": null,
    "check": "I know a computer needs exact steps.",
    "steps": [
      {
        "label": "STEP 11.1",
        "type": "STEP",
        "show": "A cook can guess what you meant",
        "say": "మనం సరిగ్గా చెప్పకపోయినా, ఒక వంట cook మనం ఏమనుకున్నామో guess చేయగలరు."
      },
      {
        "label": "STEP 11.2",
        "type": "STEP",
        "show": "A computer cannot guess",
        "say": "కానీ computer మనలాగా అస్సలు guess చేయలేదు."
      },
      {
        "label": "STEP 11.3",
        "type": "STEP",
        "show": "So the steps must be exact",
        "say": "అందుకే computer కి ఇచ్చే ప్రతి step exact గా ఉండాలి."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "మనం సరిగ్గా చెప్పకపోయినా, ఒక వంట cook మనం ఏమనుకున్నామో guess చేయగలరు.",
      "కానీ computer మనలాగా అస్సలు guess చేయలేదు.",
      "అందుకే computer కి ఇచ్చే ప్రతి step exact గా ఉండాలి."
    ]
  },
  {
    "id": "s12",
    "sceneNo": 12,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "EXPLAIN",
    "title": "Example 1: a calculator app",
    "diagram": null,
    "check": "I can see a program in a calculator.",
    "steps": [
      {
        "label": "STEP 12.1",
        "type": "STEP",
        "show": "Example 1: a calculator app",
        "say": "మొదటి example: calculator app."
      },
      {
        "label": "STEP 12.2",
        "type": "STEP",
        "show": "You press 5, plus, 3",
        "say": "మీరు five, plus, three నొక్కుతారు."
      },
      {
        "label": "STEP 12.3",
        "type": "STEP",
        "show": "The program adds and shows 8",
        "say": "Program వాటిని కలిపి screen మీద eight అని చూపిస్తుంది."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "మొదటి example: calculator app.",
      "మీరు five, plus, three నొక్కుతారు.",
      "Program వాటిని కలిపి screen మీద eight అని చూపిస్తుంది."
    ]
  },
  {
    "id": "s13",
    "sceneNo": 13,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "EXPLAIN",
    "title": "Example 2: an alarm app",
    "diagram": null,
    "check": "I can see a program in an alarm.",
    "steps": [
      {
        "label": "STEP 13.1",
        "type": "STEP",
        "show": "Example 2: an alarm app",
        "say": "రెండో example: alarm app."
      },
      {
        "label": "STEP 13.2",
        "type": "STEP",
        "show": "You set the time to 6:00",
        "say": "మీరు alarm లో time ని six o'clock కి set చేస్తారు."
      },
      {
        "label": "STEP 13.3",
        "type": "STEP",
        "show": "At 6:00 the program rings",
        "say": "సరిగ్గా six o'clock కాగానే program sound మోగిస్తుంది."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "రెండో example: alarm app.",
      "మీరు alarm లో time ని six o'clock కి set చేస్తారు.",
      "సరిగ్గా six o'clock కాగానే program sound మోగిస్తుంది."
    ]
  },
  {
    "id": "s14",
    "sceneNo": 14,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "EXPLAIN",
    "title": "Example 3: the phone dialer",
    "diagram": null,
    "check": "I can see a program in a dialer.",
    "steps": [
      {
        "label": "STEP 14.1",
        "type": "STEP",
        "show": "Example 3: the phone dialer",
        "say": "మూడో example: phone dialer."
      },
      {
        "label": "STEP 14.2",
        "type": "STEP",
        "show": "You type a number and press call",
        "say": "మీరు phone number type చేసి, call button నొక్కుతారు."
      },
      {
        "label": "STEP 14.3",
        "type": "STEP",
        "show": "The program starts the call",
        "say": "వెంటనే ఆ program call ని మొదలుపెడుతుంది."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "మూడో example: phone dialer.",
      "మీరు phone number type చేసి, call button నొక్కుతారు.",
      "వెంటనే ఆ program call ని మొదలుపెడుతుంది."
    ]
  },
  {
    "id": "s15",
    "sceneNo": 15,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "EXPLAIN",
    "title": "Programs are not only on phones",
    "diagram": null,
    "check": "I know programs are everywhere.",
    "steps": [
      {
        "label": "STEP 15.1",
        "type": "STEP",
        "show": "Programs are not only on phones",
        "say": "Programs కేవలం phone లో మాత్రమే ఉండవు."
      },
      {
        "label": "STEP 15.2",
        "type": "STEP",
        "show": "ATMs and many traffic signals use programs",
        "say": "ATM లు మరియు చాలా traffic signals కూడా programs నే వాడతాయి."
      },
      {
        "label": "STEP 15.3",
        "type": "STEP",
        "show": "Many washing machines have one too",
        "say": "చాలా washing machines లో కూడా లోపల ఒక చిన్న program ఉంటుంది."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "Programs కేవలం phone లో మాత్రమే ఉండవు.",
      "ATM లు మరియు చాలా traffic signals కూడా programs నే వాడతాయి.",
      "చాలా washing machines లో కూడా లోపల ఒక చిన్న program ఉంటుంది."
    ]
  },
  {
    "id": "s16",
    "sceneNo": 16,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "TRY IT",
    "title": "Try it: your programs",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 16.1",
        "type": "QUESTION",
        "show": "Name two programs you used today",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, ఈ రోజు మీరు వాడిన two programs పేర్లు చెప్పండి."
      },
      {
        "label": "ANSWER 16.2",
        "type": "ANSWER",
        "show": "For example: phone dialer, camera, calculator, music app.",
        "say": "ఉదాహరణకి phone dialer, camera, calculator, లేదా music app."
      }
    ],
    "accent": "#0F766E",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, ఈ రోజు మీరు వాడిన two programs పేర్లు చెప్పండి.",
      "ఉదాహరణకి phone dialer, camera, calculator, లేదా music app."
    ]
  },
  {
    "id": "s17",
    "sceneNo": 17,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "TRY IT",
    "title": "Try it: why order matters",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 17.1",
        "type": "QUESTION",
        "show": "Why must the steps of a program be in order?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Program లో steps order లో ఎందుకు ఉండాలి?"
      },
      {
        "label": "ANSWER 17.2",
        "type": "ANSWER",
        "show": "The computer does exactly what it is told, in order.",
        "say": "Answer: computer కి మనం ఏం చెప్తే అది, సరిగ్గా ఆ order లోనే చేస్తుంది."
      }
    ],
    "accent": "#0F766E",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Program లో steps order లో ఎందుకు ఉండాలి?",
      "Answer: computer కి మనం ఏం చెప్తే అది, సరిగ్గా ఆ order లోనే చేస్తుంది."
    ]
  },
  {
    "id": "s18",
    "sceneNo": 18,
    "chapter": "Chapter 2 - Idea 1: A program is a list of instructions",
    "kind": "RECAP",
    "title": "Recap: program",
    "diagram": null,
    "check": "I can explain a program in one sentence.",
    "steps": [
      {
        "label": "STEP 18.1",
        "type": "STEP",
        "show": "A program is a list of exact instructions",
        "say": "Recap: program అంటే exact instructions list, మరియు computer వాటిని order లో follow చేస్తుంది."
      }
    ],
    "accent": "#0F766E",
    "estSec": 13,
    "lines": [
      "Recap: program అంటే exact instructions list, మరియు computer వాటిని order లో follow చేస్తుంది."
    ]
  },
  {
    "id": "s19",
    "sceneNo": 19,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "EXPLAIN",
    "title": "Why: three jobs",
    "diagram": "ipo_def",
    "check": "I know a program has three jobs.",
    "steps": [
      {
        "label": "STEP 19.1",
        "type": "STEP",
        "show": "Every program does three jobs",
        "say": "ప్రతి program ప్రధానంగా మూడు పనులు చేస్తుంది."
      },
      {
        "label": "STEP 19.2",
        "type": "STEP",
        "show": "First: take something in",
        "say": "మొదట బయట నుండి ఏదో ఒకటి లోపలికి తీసుకుంటుంది."
      },
      {
        "label": "STEP 19.3",
        "type": "STEP",
        "show": "Then: work on it and give a result",
        "say": "తర్వాత దాని మీద పని చేసి, మనకు result ఇస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ప్రతి program ప్రధానంగా మూడు పనులు చేస్తుంది.",
      "మొదట బయట నుండి ఏదో ఒకటి లోపలికి తీసుకుంటుంది.",
      "తర్వాత దాని మీద పని చేసి, మనకు result ఇస్తుంది."
    ]
  },
  {
    "id": "s20",
    "sceneNo": 20,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "EXPLAIN",
    "title": "Input",
    "diagram": null,
    "check": "I can define input.",
    "steps": [
      {
        "label": "STEP 20.1",
        "type": "STEP",
        "show": "Input: what goes into a program",
        "say": "Input అంటే program లోపలికి వెళ్లే సమాచారం."
      },
      {
        "label": "STEP 20.2",
        "type": "STEP",
        "show": "Typing is input",
        "say": "మీరు keyboard లో type చేస్తే, అది input."
      },
      {
        "label": "STEP 20.3",
        "type": "STEP",
        "show": "Touching and speaking are input too",
        "say": "Screen touch చేయడం లేదా mic లో మాట్లాడటం కూడా input ఏ."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Input అంటే program లోపలికి వెళ్లే సమాచారం.",
      "మీరు keyboard లో type చేస్తే, అది input.",
      "Screen touch చేయడం లేదా mic లో మాట్లాడటం కూడా input ఏ."
    ]
  },
  {
    "id": "s21",
    "sceneNo": 21,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "EXPLAIN",
    "title": "Process",
    "diagram": null,
    "check": "I can define process.",
    "steps": [
      {
        "label": "STEP 21.1",
        "type": "STEP",
        "show": "Process: the work the program does",
        "say": "Process అంటే input తీసుకున్నాక program లోపల చేసే పని."
      },
      {
        "label": "STEP 21.2",
        "type": "STEP",
        "show": "You usually cannot see the process",
        "say": "సాధారణంగా ఆ process మన కంటికి కనిపించదు."
      },
      {
        "label": "STEP 21.3",
        "type": "STEP",
        "show": "It happens inside the computer",
        "say": "ఎందుకంటే అది అంతా computer లోపల జరుగుతుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Process అంటే input తీసుకున్నాక program లోపల చేసే పని.",
      "సాధారణంగా ఆ process మన కంటికి కనిపించదు.",
      "ఎందుకంటే అది అంతా computer లోపల జరుగుతుంది."
    ]
  },
  {
    "id": "s22",
    "sceneNo": 22,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "EXPLAIN",
    "title": "Output",
    "diagram": null,
    "check": "I can define output.",
    "steps": [
      {
        "label": "STEP 22.1",
        "type": "STEP",
        "show": "Output: what comes out of a program",
        "say": "Output అంటే పని పూర్తయ్యాక program నుండి బయటకు వచ్చే result."
      },
      {
        "label": "STEP 22.2",
        "type": "STEP",
        "show": "Text and pictures on screen are output",
        "say": "Screen మీద కనిపించే text లేదా picture కూడా output ఏ."
      },
      {
        "label": "STEP 22.3",
        "type": "STEP",
        "show": "Sound and saved files are output too",
        "say": "వినబడే sound మరియు save అయిన files కూడా output ఏ."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Output అంటే పని పూర్తయ్యాక program నుండి బయటకు వచ్చే result.",
      "Screen మీద కనిపించే text లేదా picture కూడా output ఏ.",
      "వినబడే sound మరియు save అయిన files కూడా output ఏ."
    ]
  },
  {
    "id": "s23",
    "sceneNo": 23,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "EXPLAIN",
    "title": "Example 1: calculator",
    "diagram": "ipo_calc",
    "check": "I can split a calculator into three jobs.",
    "steps": [
      {
        "label": "STEP 23.1",
        "type": "STEP",
        "show": "Input: 5 and 3",
        "say": "Example one, calculator. ఇందులో input: five మరియు three."
      },
      {
        "label": "STEP 23.2",
        "type": "STEP",
        "show": "Process: add the numbers",
        "say": "Process: ఆ numbers రెండింటినీ కలపడం."
      },
      {
        "label": "STEP 23.3",
        "type": "STEP",
        "show": "Output: 8 on the screen",
        "say": "Output: screen మీద కనిపించే eight."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Example one, calculator. ఇందులో input: five మరియు three.",
      "Process: ఆ numbers రెండింటినీ కలపడం.",
      "Output: screen మీద కనిపించే eight."
    ]
  },
  {
    "id": "s24",
    "sceneNo": 24,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "EXPLAIN",
    "title": "Example 2: ATM",
    "diagram": "ipo_atm",
    "check": "I can split an ATM into three jobs.",
    "steps": [
      {
        "label": "STEP 24.1",
        "type": "STEP",
        "show": "Input: card, PIN and amount",
        "say": "Example two, ATM. ఇందులో input: మీ card, PIN, మరియు amount."
      },
      {
        "label": "STEP 24.2",
        "type": "STEP",
        "show": "Process: check the balance",
        "say": "Process: account లో balance check చేయడం."
      },
      {
        "label": "STEP 24.3",
        "type": "STEP",
        "show": "Output: cash and a slip",
        "say": "Output: బయటకు వచ్చే cash మరియు slip."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Example two, ATM. ఇందులో input: మీ card, PIN, మరియు amount.",
      "Process: account లో balance check చేయడం.",
      "Output: బయటకు వచ్చే cash మరియు slip."
    ]
  },
  {
    "id": "s25",
    "sceneNo": 25,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "EXPLAIN",
    "title": "Example 3: phone camera",
    "diagram": "ipo_cam",
    "check": "I can split a camera into three jobs.",
    "steps": [
      {
        "label": "STEP 25.1",
        "type": "STEP",
        "show": "Input: light through the lens",
        "say": "Example three, phone camera. ఇందులో input: lens లోకి వచ్చే light."
      },
      {
        "label": "STEP 25.2",
        "type": "STEP",
        "show": "Process: turn light into a picture",
        "say": "Process: ఆ light ని ఒక picture లా మార్చడం."
      },
      {
        "label": "STEP 25.3",
        "type": "STEP",
        "show": "Output: a photo on the screen",
        "say": "Output: screen మీద కనిపించే photo."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Example three, phone camera. ఇందులో input: lens లోకి వచ్చే light.",
      "Process: ఆ light ని ఒక picture లా మార్చడం.",
      "Output: screen మీద కనిపించే photo."
    ]
  },
  {
    "id": "s26",
    "sceneNo": 26,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "EXPLAIN",
    "title": "Example 4: a payment app",
    "diagram": "ipo_pay",
    "check": "I can split a payment app into three jobs.",
    "steps": [
      {
        "label": "STEP 26.1",
        "type": "STEP",
        "show": "Input: receiver, amount and PIN",
        "say": "Example four, payment app. ఇందులో input: receiver, amount, మరియు మీ PIN."
      },
      {
        "label": "STEP 26.2",
        "type": "STEP",
        "show": "Process: check balance, send money",
        "say": "Process: balance check చేసి, money పంపడం."
      },
      {
        "label": "STEP 26.3",
        "type": "STEP",
        "show": "Output: a confirmation message",
        "say": "Output: payment successful అనే confirmation message."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Example four, payment app. ఇందులో input: receiver, amount, మరియు మీ PIN.",
      "Process: balance check చేసి, money పంపడం.",
      "Output: payment successful అనే confirmation message."
    ]
  },
  {
    "id": "s27",
    "sceneNo": 27,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "EXPLAIN",
    "title": "Output is not only text",
    "diagram": null,
    "check": "I know output can be many things.",
    "steps": [
      {
        "label": "STEP 27.1",
        "type": "STEP",
        "show": "Output is not only text",
        "say": "Output అంటే కేవలం text మాత్రమే కాదు."
      },
      {
        "label": "STEP 27.2",
        "type": "STEP",
        "show": "Output can be a sound",
        "say": "Alarm లాగా output ఒక sound కూడా కావచ్చు."
      },
      {
        "label": "STEP 27.3",
        "type": "STEP",
        "show": "Output can be a saved file",
        "say": "Photo లాగా output ఒక saved file కూడా కావచ్చు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Output అంటే కేవలం text మాత్రమే కాదు.",
      "Alarm లాగా output ఒక sound కూడా కావచ్చు.",
      "Photo లాగా output ఒక saved file కూడా కావచ్చు."
    ]
  },
  {
    "id": "s28",
    "sceneNo": 28,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "EXPLAIN",
    "title": "One output can be the next input",
    "diagram": "ipo_chain",
    "check": "I know one program's output can be another's input.",
    "steps": [
      {
        "label": "STEP 28.1",
        "type": "STEP",
        "show": "A camera saves a photo file",
        "say": "Camera తీసిన photo ని ఒక file గా save చేస్తుంది."
      },
      {
        "label": "STEP 28.2",
        "type": "STEP",
        "show": "A photo editor opens that file",
        "say": "తర్వాత ఒక photo editor ఆ file ని open చేస్తుంది."
      },
      {
        "label": "STEP 28.3",
        "type": "STEP",
        "show": "The camera's output is the editor's input",
        "say": "అంటే camera యొక్క output, photo editor కి input అవుతుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Camera తీసిన photo ని ఒక file గా save చేస్తుంది.",
      "తర్వాత ఒక photo editor ఆ file ని open చేస్తుంది.",
      "అంటే camera యొక్క output, photo editor కి input అవుతుంది."
    ]
  },
  {
    "id": "s29",
    "sceneNo": 29,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "TRY IT",
    "title": "Try it: alarm clock",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 29.1",
        "type": "QUESTION",
        "show": "Alarm clock: say input, process, output",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, alarm clock కి input, process, output చెప్పండి."
      },
      {
        "label": "ANSWER 29.2",
        "type": "ANSWER",
        "show": "Input: set time. Process: compare. Output: sound.",
        "say": "Input: మీరు set చేసిన time. Process: దానిని ఇప్పటి time తో compare చేయడం. Output: ring అయ్యే sound."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, alarm clock కి input, process, output చెప్పండి.",
      "Input: మీరు set చేసిన time. Process: దానిని ఇప్పటి time తో compare చేయడం. Output: ring అయ్యే sound."
    ]
  },
  {
    "id": "s30",
    "sceneNo": 30,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "TRY IT",
    "title": "Try it: music player",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 30.1",
        "type": "QUESTION",
        "show": "Music player: input, process, output?",
        "say": "ఇంకో question. ఇక్కడ pause చేసి, music player కి input, process, output చెప్పండి."
      },
      {
        "label": "ANSWER 30.2",
        "type": "ANSWER",
        "show": "Input: song file. Process: read it. Output: sound.",
        "say": "Input: song file. Process: ఆ file ని చదవడం. Output: వినబడే sound."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "ఇంకో question. ఇక్కడ pause చేసి, music player కి input, process, output చెప్పండి.",
      "Input: song file. Process: ఆ file ని చదవడం. Output: వినబడే sound."
    ]
  },
  {
    "id": "s31",
    "sceneNo": 31,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "TRY IT",
    "title": "Try it: typing a name",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 31.1",
        "type": "QUESTION",
        "show": "Typing your name in a form: input or output?",
        "say": "Last question. ఇక్కడ pause చేసి చెప్పండి. Form లో మీ పేరు type చేయడం input ఆ, output ఆ?"
      },
      {
        "label": "ANSWER 31.2",
        "type": "ANSWER",
        "show": "Input. It goes into the program.",
        "say": "Answer: Input, ఎందుకంటే ఆ పేరు program లోపలికి వెళ్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Last question. ఇక్కడ pause చేసి చెప్పండి. Form లో మీ పేరు type చేయడం input ఆ, output ఆ?",
      "Answer: Input, ఎందుకంటే ఆ పేరు program లోపలికి వెళ్తుంది."
    ]
  },
  {
    "id": "s32",
    "sceneNo": 32,
    "chapter": "Chapter 3 - Idea 2: Input, process, output",
    "kind": "RECAP",
    "title": "Recap: input, process, output",
    "diagram": null,
    "check": "I can name the three jobs.",
    "steps": [
      {
        "label": "STEP 32.1",
        "type": "STEP",
        "show": "Input, process, output",
        "say": "Recap: ప్రతి program లో input, process, output అనే మూడు భాగాలు ఉంటాయి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 13,
    "lines": [
      "Recap: ప్రతి program లో input, process, output అనే మూడు భాగాలు ఉంటాయి."
    ]
  },
  {
    "id": "s33",
    "sceneNo": 33,
    "chapter": "Chapter 4 - Idea 3: Files",
    "kind": "EXPLAIN",
    "title": "Why: where things are kept",
    "diagram": null,
    "check": "I know things are saved as files.",
    "steps": [
      {
        "label": "STEP 33.1",
        "type": "STEP",
        "show": "Where do photos and notes live?",
        "say": "మీ photos మరియు notes ఎక్కడ ఉంటాయి?"
      },
      {
        "label": "STEP 33.2",
        "type": "STEP",
        "show": "They are saved on the computer",
        "say": "అవి computer లో లేదా phone లో save అవుతాయి."
      },
      {
        "label": "STEP 33.3",
        "type": "STEP",
        "show": "Each one is saved as a file",
        "say": "ప్రతి ఒక్కటీ ఒక file లాగా save అవుతుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "మీ photos మరియు notes ఎక్కడ ఉంటాయి?",
      "అవి computer లో లేదా phone లో save అవుతాయి.",
      "ప్రతి ఒక్కటీ ఒక file లాగా save అవుతుంది."
    ]
  },
  {
    "id": "s34",
    "sceneNo": 34,
    "chapter": "Chapter 4 - Idea 3: Files",
    "kind": "EXPLAIN",
    "title": "What is a file?",
    "diagram": null,
    "check": "I can say what a file is.",
    "steps": [
      {
        "label": "STEP 34.1",
        "type": "STEP",
        "show": "A file stores information with a name",
        "say": "File అంటే information ని ఒక పేరుతో store చేసి ఉంచేది."
      },
      {
        "label": "STEP 34.2",
        "type": "STEP",
        "show": "A photo is a file",
        "say": "ఒక photo ఒక file."
      },
      {
        "label": "STEP 34.3",
        "type": "STEP",
        "show": "A song is a file too",
        "say": "ఒక song కూడా file ఏ."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "File అంటే information ని ఒక పేరుతో store చేసి ఉంచేది.",
      "ఒక photo ఒక file.",
      "ఒక song కూడా file ఏ."
    ]
  },
  {
    "id": "s35",
    "sceneNo": 35,
    "chapter": "Chapter 4 - Idea 3: Files",
    "kind": "EXPLAIN",
    "title": "File name and extension",
    "diagram": "file_parts",
    "check": "I can find the name and extension of a file.",
    "steps": [
      {
        "label": "STEP 35.1",
        "type": "STEP",
        "show": "A file name has two parts",
        "say": "ప్రతి file name కి two parts ఉంటాయి."
      },
      {
        "label": "STEP 35.2",
        "type": "STEP",
        "show": "Example: notes.txt",
        "say": "ఉదాహరణకి, notes dot tee-eks-tee."
      },
      {
        "label": "STEP 35.3",
        "type": "STEP",
        "show": "Name: notes. Extension: .txt",
        "say": "ఇందులో name అనేది notes, extension అనేది dot tee-eks-tee."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "ప్రతి file name కి two parts ఉంటాయి.",
      "ఉదాహరణకి, notes dot tee-eks-tee.",
      "ఇందులో name అనేది notes, extension అనేది dot tee-eks-tee."
    ]
  },
  {
    "id": "s36",
    "sceneNo": 36,
    "chapter": "Chapter 4 - Idea 3: Files",
    "kind": "EXPLAIN",
    "title": "Common extensions (1)",
    "diagram": "ext_1",
    "check": "I know three extensions.",
    "steps": [
      {
        "label": "STEP 36.1",
        "type": "STEP",
        "show": ".txt: plain text",
        "say": "Dot tee-eks-tee అంటే సాధారణ plain text file."
      },
      {
        "label": "STEP 36.2",
        "type": "STEP",
        "show": ".jpg: a photo",
        "say": "Dot jay-peg అంటే photo file."
      },
      {
        "label": "STEP 36.3",
        "type": "STEP",
        "show": ".py: Python code (used later)",
        "say": "Dot pie అంటే Python code file, దీనిని మనం తర్వాత వీడియోల్లో వాడతాం."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Dot tee-eks-tee అంటే సాధారణ plain text file.",
      "Dot jay-peg అంటే photo file.",
      "Dot pie అంటే Python code file, దీనిని మనం తర్వాత వీడియోల్లో వాడతాం."
    ]
  },
  {
    "id": "s37",
    "sceneNo": 37,
    "chapter": "Chapter 4 - Idea 3: Files",
    "kind": "EXPLAIN",
    "title": "Common extensions (2)",
    "diagram": "ext_2",
    "check": "I know three more extensions.",
    "steps": [
      {
        "label": "STEP 37.1",
        "type": "STEP",
        "show": ".pdf: a document",
        "say": "Dot pee-dee-eff అంటే ఒక document file."
      },
      {
        "label": "STEP 37.2",
        "type": "STEP",
        "show": ".mp3: music or sound",
        "say": "Dot em-pee-three అంటే music లేదా sound file."
      },
      {
        "label": "STEP 37.3",
        "type": "STEP",
        "show": ".mp4: a video",
        "say": "Dot em-pee-four అంటే ఒక video file."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Dot pee-dee-eff అంటే ఒక document file.",
      "Dot em-pee-three అంటే music లేదా sound file.",
      "Dot em-pee-four అంటే ఒక video file."
    ]
  },
  {
    "id": "s38",
    "sceneNo": 38,
    "chapter": "Chapter 4 - Idea 3: Files",
    "kind": "EXPLAIN",
    "title": "Why the extension matters",
    "diagram": null,
    "check": "I know why extensions matter.",
    "steps": [
      {
        "label": "STEP 38.1",
        "type": "STEP",
        "show": "It helps the computer choose a program",
        "say": "ఆ file ని ఏ program తో open చేయాలో తెలుసుకోవడానికి extension computer కి help చేస్తుంది."
      },
      {
        "label": "STEP 38.2",
        "type": "STEP",
        "show": "A photo opens in a picture viewer",
        "say": "Jay-peg లాంటి photo file picture viewer లో open అవుతుంది."
      },
      {
        "label": "STEP 38.3",
        "type": "STEP",
        "show": "A song opens in a music player",
        "say": "Em-pee-three లాంటి song file music player లో open అవుతుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "ఆ file ని ఏ program తో open చేయాలో తెలుసుకోవడానికి extension computer కి help చేస్తుంది.",
      "Jay-peg లాంటి photo file picture viewer లో open అవుతుంది.",
      "Em-pee-three లాంటి song file music player లో open అవుతుంది."
    ]
  },
  {
    "id": "s39",
    "sceneNo": 39,
    "chapter": "Chapter 4 - Idea 3: Files",
    "kind": "EXPLAIN",
    "title": "File names are exact",
    "diagram": null,
    "check": "I know file names are exact.",
    "steps": [
      {
        "label": "STEP 39.1",
        "type": "STEP",
        "show": "Different names are different files",
        "say": "notes dot tee-eks-tee మరియు notes-two dot tee-eks-tee అనేవి రెండు వేర్వేరు files — పేరు వేరైతే file వేరు."
      },
      {
        "label": "STEP 39.2",
        "type": "STEP",
        "show": "Same name, other extension, other file",
        "say": "notes dot tee-eks-tee మరియు notes dot pee-dee-eff కూడా వేర్వేరు files — extension వేరైనా file మారుతుంది."
      },
      {
        "label": "STEP 39.3",
        "type": "STEP",
        "show": "Choose clear names",
        "say": "తర్వాత సులభంగా దొరకడానికి ఎప్పుడూ clear గా ఉండే file names పెట్టండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "notes dot tee-eks-tee మరియు notes-two dot tee-eks-tee అనేవి రెండు వేర్వేరు files — పేరు వేరైతే file వేరు.",
      "notes dot tee-eks-tee మరియు notes dot pee-dee-eff కూడా వేర్వేరు files — extension వేరైనా file మారుతుంది.",
      "తర్వాత సులభంగా దొరకడానికి ఎప్పుడూ clear గా ఉండే file names పెట్టండి."
    ]
  },
  {
    "id": "s40",
    "sceneNo": 40,
    "chapter": "Chapter 4 - Idea 3: Files",
    "kind": "TRY IT",
    "title": "Try it: song.mp3",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 40.1",
        "type": "QUESTION",
        "show": "What kind of file is song.mp3?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. song dot em-pee-three ఏ రకమైన file?"
      },
      {
        "label": "ANSWER 40.2",
        "type": "ANSWER",
        "show": "A music (audio) file.",
        "say": "Answer: అది ఒక music, అంటే audio file."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. song dot em-pee-three ఏ రకమైన file?",
      "Answer: అది ఒక music, అంటే audio file."
    ]
  },
  {
    "id": "s41",
    "sceneNo": 41,
    "chapter": "Chapter 4 - Idea 3: Files",
    "kind": "TRY IT",
    "title": "Try it: report.pdf",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 41.1",
        "type": "QUESTION",
        "show": "Which opens report.pdf: a music player or a document viewer?",
        "say": "ఇంకో question. ఇక్కడ pause చేసి చెప్పండి. report dot pee-dee-eff ని music player తో open చేయాలా, document viewer తో open చేయాలా?"
      },
      {
        "label": "ANSWER 41.2",
        "type": "ANSWER",
        "show": "A document viewer.",
        "say": "Answer: document viewer, ఎందుకంటే pee-dee-eff అనేది ఒక document."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "ఇంకో question. ఇక్కడ pause చేసి చెప్పండి. report dot pee-dee-eff ని music player తో open చేయాలా, document viewer తో open చేయాలా?",
      "Answer: document viewer, ఎందుకంటే pee-dee-eff అనేది ఒక document."
    ]
  },
  {
    "id": "s42",
    "sceneNo": 42,
    "chapter": "Chapter 4 - Idea 3: Files",
    "kind": "RECAP",
    "title": "Recap: file",
    "diagram": null,
    "check": "I can explain a file in one sentence.",
    "steps": [
      {
        "label": "STEP 42.1",
        "type": "STEP",
        "show": "A file is a named container of data",
        "say": "Recap: file అంటే పేరు ఉన్న information container, మరియు దాని extension ఆ file type చెప్తుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 13,
    "lines": [
      "Recap: file అంటే పేరు ఉన్న information container, మరియు దాని extension ఆ file type చెప్తుంది."
    ]
  },
  {
    "id": "s43",
    "sceneNo": 43,
    "chapter": "Chapter 5 - Idea 4: Folders and paths",
    "kind": "EXPLAIN",
    "title": "Why: files get messy",
    "diagram": null,
    "check": "I know why folders exist.",
    "steps": [
      {
        "label": "STEP 43.1",
        "type": "STEP",
        "show": "Many files get messy",
        "say": "Files మరీ ఎక్కువైతే అంతా messy గా గందరగోళంగా అవుతుంది."
      },
      {
        "label": "STEP 43.2",
        "type": "STEP",
        "show": "A folder keeps related files together",
        "say": "ఒకే రకమైన related files అన్నింటినీ కలిపి ఉంచడానికి folder వాడతాం."
      },
      {
        "label": "STEP 43.3",
        "type": "STEP",
        "show": "Think of a drawer",
        "say": "Folder ని వస్తువులు పెట్టుకునే ఒక drawer లాగా అనుకోండి."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "Files మరీ ఎక్కువైతే అంతా messy గా గందరగోళంగా అవుతుంది.",
      "ఒకే రకమైన related files అన్నింటినీ కలిపి ఉంచడానికి folder వాడతాం.",
      "Folder ని వస్తువులు పెట్టుకునే ఒక drawer లాగా అనుకోండి."
    ]
  },
  {
    "id": "s44",
    "sceneNo": 44,
    "chapter": "Chapter 5 - Idea 4: Folders and paths",
    "kind": "PICTURE",
    "title": "A folder example",
    "diagram": "folder_tree",
    "check": "I can read a small folder picture.",
    "steps": [
      {
        "label": "STEP 44.1",
        "type": "STEP",
        "show": "Documents is a folder",
        "say": "Documents అనేది ఒక folder."
      },
      {
        "label": "STEP 44.2",
        "type": "STEP",
        "show": "Inside it: the AI-Course folder",
        "say": "దాని లోపల AI-Course అనే మరో folder ఉంది."
      },
      {
        "label": "STEP 44.3",
        "type": "STEP",
        "show": "Inside that: the file notes.txt",
        "say": "ఆ AI-Course లోపల notes dot tee-eks-tee అనే file ఉంది."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "Documents అనేది ఒక folder.",
      "దాని లోపల AI-Course అనే మరో folder ఉంది.",
      "ఆ AI-Course లోపల notes dot tee-eks-tee అనే file ఉంది."
    ]
  },
  {
    "id": "s45",
    "sceneNo": 45,
    "chapter": "Chapter 5 - Idea 4: Folders and paths",
    "kind": "EXPLAIN",
    "title": "Folders inside folders",
    "diagram": null,
    "check": "I know folders can be inside folders.",
    "steps": [
      {
        "label": "STEP 45.1",
        "type": "STEP",
        "show": "A folder can hold other folders",
        "say": "ఒక folder లోపల files మాత్రమే కాదు, ఇంకో folders కూడా ఉండొచ్చు."
      },
      {
        "label": "STEP 45.2",
        "type": "STEP",
        "show": "Folders inside folders make a tree",
        "say": "ఇలా folders లోపల folders ఉండటం ఒక tree shape లా కనిపిస్తుంది."
      },
      {
        "label": "STEP 45.3",
        "type": "STEP",
        "show": "Like drawers inside a cupboard",
        "say": "ఇది పెద్ద cupboard లోపల చిన్న drawers లాంటిది."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "ఒక folder లోపల files మాత్రమే కాదు, ఇంకో folders కూడా ఉండొచ్చు.",
      "ఇలా folders లోపల folders ఉండటం ఒక tree shape లా కనిపిస్తుంది.",
      "ఇది పెద్ద cupboard లోపల చిన్న drawers లాంటిది."
    ]
  },
  {
    "id": "s46",
    "sceneNo": 46,
    "chapter": "Chapter 5 - Idea 4: Folders and paths",
    "kind": "EXPLAIN",
    "title": "What is a path?",
    "diagram": "path_bar",
    "check": "I can write a path.",
    "steps": [
      {
        "label": "STEP 46.1",
        "type": "STEP",
        "show": "A path is the address of a file",
        "say": "Path అంటే ఆ file ఎక్కడ ఉందో చెప్పే address."
      },
      {
        "label": "STEP 46.2",
        "type": "STEP",
        "show": "List the folders in order",
        "say": "దాని కోసం folders అన్నింటినీ ఒక order లో రాస్తాం."
      },
      {
        "label": "STEP 46.3",
        "type": "STEP",
        "show": "Documents > AI-Course > notes.txt",
        "say": "ఉదాహరణకి: Documents, AI-Course, notes dot tee-eks-tee."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "Path అంటే ఆ file ఎక్కడ ఉందో చెప్పే address.",
      "దాని కోసం folders అన్నింటినీ ఒక order లో రాస్తాం.",
      "ఉదాహరణకి: Documents, AI-Course, notes dot tee-eks-tee."
    ]
  },
  {
    "id": "s47",
    "sceneNo": 47,
    "chapter": "Chapter 5 - Idea 4: Folders and paths",
    "kind": "EXPLAIN",
    "title": "How to read a path",
    "diagram": "path_bar",
    "check": "I can read a path from left to right.",
    "steps": [
      {
        "label": "STEP 47.1",
        "type": "STEP",
        "show": "Start with the outer folder",
        "say": "Path చదవడానికి ముందుగా బయట ఉన్న outer folder, Documents తో మొదలుపెట్టండి."
      },
      {
        "label": "STEP 47.2",
        "type": "STEP",
        "show": "Go inside one folder at a time",
        "say": "తర్వాత ఒక్కో folder లోపలికి వరుసగా వెళ్లండి."
      },
      {
        "label": "STEP 47.3",
        "type": "STEP",
        "show": "End with the file name",
        "say": "చివరిలో అసలైన file name వస్తుంది."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "Path చదవడానికి ముందుగా బయట ఉన్న outer folder, Documents తో మొదలుపెట్టండి.",
      "తర్వాత ఒక్కో folder లోపలికి వరుసగా వెళ్లండి.",
      "చివరిలో అసలైన file name వస్తుంది."
    ]
  },
  {
    "id": "s48",
    "sceneNo": 48,
    "chapter": "Chapter 5 - Idea 4: Folders and paths",
    "kind": "EXPLAIN",
    "title": "Real paths use slashes",
    "diagram": "path_slashes",
    "check": "I know paths use slashes.",
    "steps": [
      {
        "label": "STEP 48.1",
        "type": "STEP",
        "show": "Real paths use slashes between names",
        "say": "నిజమైన paths లో పేర్ల మధ్య slash వాడతాం."
      },
      {
        "label": "STEP 48.2",
        "type": "STEP",
        "show": "Windows writes a backslash",
        "say": "Windows computer లో అయితే backslash వాడతారు."
      },
      {
        "label": "STEP 48.3",
        "type": "STEP",
        "show": "Mac and Linux write a forward slash",
        "say": "Mac మరియు Linux computer లో అయితే forward slash వాడతారు."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "నిజమైన paths లో పేర్ల మధ్య slash వాడతాం.",
      "Windows computer లో అయితే backslash వాడతారు.",
      "Mac మరియు Linux computer లో అయితే forward slash వాడతారు."
    ]
  },
  {
    "id": "s49",
    "sceneNo": 49,
    "chapter": "Chapter 5 - Idea 4: Folders and paths",
    "kind": "TRY IT",
    "title": "Try it: write a path",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 49.1",
        "type": "QUESTION",
        "show": "Folder School has Maths, which has marks.txt. Path?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. School folder లో Maths folder, అందులో marks dot tee-eks-tee ఉంటే, దాని path ఏంటి?"
      },
      {
        "label": "ANSWER 49.2",
        "type": "ANSWER",
        "show": "School > Maths > marks.txt",
        "say": "Answer: School, Maths, marks dot tee-eks-tee."
      }
    ],
    "accent": "#B45309",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. School folder లో Maths folder, అందులో marks dot tee-eks-tee ఉంటే, దాని path ఏంటి?",
      "Answer: School, Maths, marks dot tee-eks-tee."
    ]
  },
  {
    "id": "s50",
    "sceneNo": 50,
    "chapter": "Chapter 5 - Idea 4: Folders and paths",
    "kind": "TRY IT",
    "title": "Try it: another path",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 50.1",
        "type": "QUESTION",
        "show": "Folder Pictures has Holiday, which has photo.jpg. Path?",
        "say": "ఇంకో question. ఇక్కడ pause చేసి చెప్పండి. Pictures folder లో Holiday folder, అందులో photo dot jay-peg ఉంటే, దాని path ఏంటి?"
      },
      {
        "label": "ANSWER 50.2",
        "type": "ANSWER",
        "show": "Pictures > Holiday > photo.jpg",
        "say": "Answer: Pictures, Holiday, photo dot jay-peg."
      }
    ],
    "accent": "#B45309",
    "estSec": 18,
    "lines": [
      "ఇంకో question. ఇక్కడ pause చేసి చెప్పండి. Pictures folder లో Holiday folder, అందులో photo dot jay-peg ఉంటే, దాని path ఏంటి?",
      "Answer: Pictures, Holiday, photo dot jay-peg."
    ]
  },
  {
    "id": "s51",
    "sceneNo": 51,
    "chapter": "Chapter 5 - Idea 4: Folders and paths",
    "kind": "RECAP",
    "title": "Recap: folders and paths",
    "diagram": null,
    "check": "I can explain a folder and a path.",
    "steps": [
      {
        "label": "STEP 51.1",
        "type": "STEP",
        "show": "A folder holds files. A path is the address.",
        "say": "Recap: folder అంటే files ని పెట్టుకునేది, మరియు path అంటే ఆ file యొక్క address."
      }
    ],
    "accent": "#B45309",
    "estSec": 13,
    "lines": [
      "Recap: folder అంటే files ని పెట్టుకునేది, మరియు path అంటే ఆ file యొక్క address."
    ]
  },
  {
    "id": "s52",
    "sceneNo": 52,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Programs and files together",
    "diagram": "ipo_files",
    "check": "I can connect programs and files.",
    "steps": [
      {
        "label": "STEP 52.1",
        "type": "STEP",
        "show": "A program reads a file: input",
        "say": "ఒక program file ని చదవగలదు — ఆ చదివే file ఏ input."
      },
      {
        "label": "STEP 52.2",
        "type": "STEP",
        "show": "It works on the data: process",
        "say": "తర్వాత ఆ file లోని data మీద పని చేస్తుంది — అదే process."
      },
      {
        "label": "STEP 52.3",
        "type": "STEP",
        "show": "It saves a new file: output",
        "say": "చివరికి ఒక కొత్త file గా save చేస్తుంది — అదే output."
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "ఒక program file ని చదవగలదు — ఆ చదివే file ఏ input.",
      "తర్వాత ఆ file లోని data మీద పని చేస్తుంది — అదే process.",
      "చివరికి ఒక కొత్త file గా save చేస్తుంది — అదే output."
    ]
  },
  {
    "id": "s53",
    "sceneNo": 53,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Example: a photo editor",
    "diagram": "ipo_photo",
    "check": "I can follow a photo editor step by step.",
    "steps": [
      {
        "label": "STEP 53.1",
        "type": "STEP",
        "show": "Reads photo.jpg",
        "say": "Photo editor అనే program, photo dot jay-peg file ని చదువుతుంది."
      },
      {
        "label": "STEP 53.2",
        "type": "STEP",
        "show": "Makes the picture brighter",
        "say": "తర్వాత ఆ picture ని ఇంకా brighter గా మారుస్తుంది."
      },
      {
        "label": "STEP 53.3",
        "type": "STEP",
        "show": "Saves photo-new.jpg",
        "say": "చివరికి ఆ కొత్త picture ని photo-new dot jay-peg అని save చేస్తుంది."
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "Photo editor అనే program, photo dot jay-peg file ని చదువుతుంది.",
      "తర్వాత ఆ picture ని ఇంకా brighter గా మారుస్తుంది.",
      "చివరికి ఆ కొత్త picture ని photo-new dot jay-peg అని save చేస్తుంది."
    ]
  },
  {
    "id": "s54",
    "sceneNo": 54,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "TRY IT",
    "title": "Try it: describe a program",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 54.1",
        "type": "QUESTION",
        "show": "A notes app: what is its file, input, process, output?",
        "say": "ఇప్పుడు కొంచెం పెద్ద try it question. ఇక్కడ pause చేసి చెప్పండి. Notes app కి file, input, process, output ఏంటి?"
      },
      {
        "label": "ANSWER 54.2",
        "type": "ANSWER",
        "show": "Input: the text you type. Output: a saved notes.txt file.",
        "say": "Input: మీరు type చేసిన text. Process: ఆ text ని చక్కగా order లో పెట్టడం. Output: notes dot tee-eks-tee లాగా save అయిన file."
      }
    ],
    "accent": "#15803D",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు కొంచెం పెద్ద try it question. ఇక్కడ pause చేసి చెప్పండి. Notes app కి file, input, process, output ఏంటి?",
      "Input: మీరు type చేసిన text. Process: ఆ text ని చక్కగా order లో పెట్టడం. Output: notes dot tee-eks-tee లాగా save అయిన file."
    ]
  },
  {
    "id": "s55",
    "sceneNo": 55,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Where Python fits",
    "diagram": null,
    "check": "I know what Python will be used for.",
    "steps": [
      {
        "label": "STEP 55.1",
        "type": "STEP",
        "show": "Python is a way to write instructions",
        "say": "Python అనేది computer కి instructions రాయడానికి వాడే ఒక language."
      },
      {
        "label": "STEP 55.2",
        "type": "STEP",
        "show": "You will write your own programs",
        "say": "తర్వాత మీరే మీ సొంత programs రాస్తారు."
      },
      {
        "label": "STEP 55.3",
        "type": "STEP",
        "show": "We go step by step, slowly",
        "say": "మనం ప్రతిదీ step by step, చాలా నెమ్మదిగా వెళ్దాం."
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "Python అనేది computer కి instructions రాయడానికి వాడే ఒక language.",
      "తర్వాత మీరే మీ సొంత programs రాస్తారు.",
      "మనం ప్రతిదీ step by step, చాలా నెమ్మదిగా వెళ్దాం."
    ]
  },
  {
    "id": "s56",
    "sceneNo": 56,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "How to review this video",
    "diagram": null,
    "check": "I know when to review.",
    "steps": [
      {
        "label": "STEP 56.1",
        "type": "STEP",
        "show": "Review after 1 day",
        "say": "ఈ video ని one day తర్వాత ఒకసారి review చేయండి."
      },
      {
        "label": "STEP 56.2",
        "type": "STEP",
        "show": "Review again after 1 week",
        "say": "మళ్లీ one week తర్వాత ఇంకోసారి review చేయండి."
      },
      {
        "label": "STEP 56.3",
        "type": "STEP",
        "show": "And once more after 1 month",
        "say": "చివరిగా one month తర్వాత మరొక్కసారి చూస్తే పూర్తిగా గుర్తుండిపోతుంది."
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "ఈ video ని one day తర్వాత ఒకసారి review చేయండి.",
      "మళ్లీ one week తర్వాత ఇంకోసారి review చేయండి.",
      "చివరిగా one month తర్వాత మరొక్కసారి చూస్తే పూర్తిగా గుర్తుండిపోతుంది."
    ]
  },
  {
    "id": "s57",
    "sceneNo": 57,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Your next step",
    "diagram": null,
    "check": "I know my next step.",
    "steps": [
      {
        "label": "STEP 57.1",
        "type": "STEP",
        "show": "Next: Video 2: What is AI?",
        "say": "తర్వాత Video two: What is AI?"
      },
      {
        "label": "STEP 57.2",
        "type": "STEP",
        "show": "Do not install anything yet",
        "say": "ఇప్పుడే ఏమీ install చేయకండి."
      },
      {
        "label": "STEP 57.3",
        "type": "STEP",
        "show": "Keep your notebook ready",
        "say": "మీ notebook మాత్రమే ready గా పెట్టుకోండి."
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "తర్వాత Video two: What is AI?",
      "ఇప్పుడే ఏమీ install చేయకండి.",
      "మీ notebook మాత్రమే ready గా పెట్టుకోండి."
    ]
  },
  {
    "id": "s58",
    "sceneNo": 58,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "RECAP",
    "title": "Final recap",
    "diagram": null,
    "check": "I can explain all four ideas.",
    "steps": [
      {
        "label": "STEP 58.1",
        "type": "STEP",
        "show": "Program, input, process, output",
        "say": "Final recap: program అంటే exact instructions list, మరియు అందులో input, process, output ఉంటాయి."
      },
      {
        "label": "STEP 58.2",
        "type": "STEP",
        "show": "File, folder and path",
        "say": "File లో information ఉంటుంది, folder files ని దాచి ఉంచుతుంది, మరియు path ఆ file address చెప్తుంది."
      },
      {
        "label": "STEP 58.3",
        "type": "STEP",
        "show": "You control the pace",
        "say": "Learning pace పూర్తిగా మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "Final recap: program అంటే exact instructions list, మరియు అందులో input, process, output ఉంటాయి.",
      "File లో information ఉంటుంది, folder files ని దాచి ఉంచుతుంది, మరియు path ఆ file address చెప్తుంది.",
      "Learning pace పూర్తిగా మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
    ]
  },
  {
    "id": "s59",
    "sceneNo": 59,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Next: Video 2",
    "diagram": "next_v2",
    "check": "",
    "steps": [
      {
        "label": "STEP 59.1",
        "type": "STEP",
        "show": "Next Video 2: What is AI? AI, ML, deep learning and generative AI",
        "say": "తర్వాత Video two లో What is AI? AI, Machine Learning, Deep Learning, మరియు Generative AI గురించి simple words లో నేర్చుకుందాం."
      },
      {
        "label": "STEP 59.2",
        "type": "STEP",
        "show": "See you in Video 2 — మళ్ళీ కలుద్దాం!",
        "say": "Video two లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
      }
    ],
    "accent": "#15803D",
    "estSec": 18,
    "lines": [
      "తర్వాత Video two లో What is AI? AI, Machine Learning, Deep Learning, మరియు Generative AI గురించి simple words లో నేర్చుకుందాం.",
      "Video two లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
    ]
  }
];
