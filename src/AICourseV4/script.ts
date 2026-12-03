// Auto-generated from scripts/build_script_v4.py
// VIDEO 4 (Pack v4): How to learn well: study method, notes and a weekly plan (44 Section 7 scenes / 113 steps + Scene 45 teaser = 45 scenes, 115 steps)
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
        "show": "Video 4: How to learn well",
        "say": "నమస్కారం! Video four కి welcome. ఈ రోజు ఎలా నేర్చుకుంటే బాగా గుర్తుంటుందో నెమ్మదిగా చూద్దాం."
      },
      {
        "label": "STEP 01.2",
        "type": "STEP",
        "show": "Four ideas: tests, spacing, notes, weekly plan",
        "say": "ఈ రోజు self-tests, spacing, notes, మరియు weekly plan అనే four ideas నేర్చుకుందాం."
      },
      {
        "label": "STEP 01.3",
        "type": "STEP",
        "show": "No code and no install today",
        "say": "ఈ రోజు కూడా code లేదు, ఏమీ install చేయక్కర్లేదు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "నమస్కారం! Video four కి welcome. ఈ రోజు ఎలా నేర్చుకుంటే బాగా గుర్తుంటుందో నెమ్మదిగా చూద్దాం.",
      "ఈ రోజు self-tests, spacing, notes, మరియు weekly plan అనే four ideas నేర్చుకుందాం.",
      "ఈ రోజు కూడా code లేదు, ఏమీ install చేయక్కర్లేదు."
    ]
  },
  {
    "id": "s02",
    "sceneNo": 2,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "EXPLAIN",
    "title": "Why this video",
    "diagram": null,
    "check": "I know why a method matters.",
    "steps": [
      {
        "label": "STEP 02.1",
        "type": "STEP",
        "show": "Good habits can save months",
        "say": "మంచి learning habits మీకు నెలల సమయాన్ని ఆదా చేస్తాయి."
      },
      {
        "label": "STEP 02.2",
        "type": "STEP",
        "show": "Many people watch and then forget",
        "say": "చాలా మంది కేవలం videos చూసి వదిలేసి, తర్వాత మర్చిపోతుంటారు."
      },
      {
        "label": "STEP 02.3",
        "type": "STEP",
        "show": "Today we build a method that works",
        "say": "అందుకే ఈ రోజు నిజంగా పనిచేసే ఒక study method తయారు చేసుకుందాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "మంచి learning habits మీకు నెలల సమయాన్ని ఆదా చేస్తాయి.",
      "చాలా మంది కేవలం videos చూసి వదిలేసి, తర్వాత మర్చిపోతుంటారు.",
      "అందుకే ఈ రోజు నిజంగా పనిచేసే ఒక study method తయారు చేసుకుందాం."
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
        "show": "Name two roles from Video 3",
        "say": "Video three లో నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Video three లో విన్న two roles పేర్లు చెప్పండి."
      },
      {
        "label": "ANSWER 03.2",
        "type": "ANSWER",
        "show": "For example: data analyst and AI engineer.",
        "say": "ఉదాహరణకి, data analyst మరియు AI engineer."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Video three లో నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Video three లో విన్న two roles పేర్లు చెప్పండి.",
      "ఉదాహరణకి, data analyst మరియు AI engineer."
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
        "show": "Are the Lightcast numbers about India?",
        "say": "Question two. ఇక్కడ pause చేసి చెప్పండి. Lightcast numbers India గురించా?"
      },
      {
        "label": "ANSWER 04.2",
        "type": "ANSWER",
        "show": "No. They are about US job postings.",
        "say": "Answer: కాదు, అవి US job postings కి సంబంధించిన numbers."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question two. ఇక్కడ pause చేసి చెప్పండి. Lightcast numbers India గురించా?",
      "Answer: కాదు, అవి US job postings కి సంబంధించిన numbers."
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
        "show": "Why do we check the source and date of a number?",
        "say": "Question three. ఇక్కడ pause చేసి చెప్పండి. ఒక number యొక్క source మరియు date ఎందుకు check చేస్తాం?"
      },
      {
        "label": "ANSWER 05.2",
        "type": "ANSWER",
        "show": "To check it ourselves and see how old it is.",
        "say": "Answer: మనమే స్వయంగా check చేయడానికి, మరియు ఆ data ఎంత పాతదో తెలియడానికి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question three. ఇక్కడ pause చేసి చెప్పండి. ఒక number యొక్క source మరియు date ఎందుకు check చేస్తాం?",
      "Answer: మనమే స్వయంగా check చేయడానికి, మరియు ఆ data ఎంత పాతదో తెలియడానికి."
    ]
  },
  {
    "id": "s06",
    "sceneNo": 6,
    "chapter": "Chapter 2 - Idea 1: Why watching is not enough",
    "kind": "EXPLAIN",
    "title": "Why: watching feels like learning",
    "diagram": null,
    "check": "I know feeling is not remembering.",
    "steps": [
      {
        "label": "STEP 06.1",
        "type": "STEP",
        "show": "Watching feels like learning",
        "say": "Video చూస్తున్నప్పుడు మనకు బాగా నేర్చుకున్నట్టు అనిపిస్తుంది."
      },
      {
        "label": "STEP 06.2",
        "type": "STEP",
        "show": "But feeling is not remembering",
        "say": "కానీ అలా అనిపించడం, నిజంగా గుర్తుండటం రెండూ ఒకటి కాదు."
      },
      {
        "label": "STEP 06.3",
        "type": "STEP",
        "show": "Tests show what you really remember",
        "say": "మనకు నిజంగా ఏం గుర్తుందో కేవలం small tests మాత్రమే చూపిస్తాయి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Video చూస్తున్నప్పుడు మనకు బాగా నేర్చుకున్నట్టు అనిపిస్తుంది.",
      "కానీ అలా అనిపించడం, నిజంగా గుర్తుండటం రెండూ ఒకటి కాదు.",
      "మనకు నిజంగా ఏం గుర్తుందో కేవలం small tests మాత్రమే చూపిస్తాయి."
    ]
  },
  {
    "id": "s07",
    "sceneNo": 7,
    "chapter": "Chapter 2 - Idea 1: Why watching is not enough",
    "kind": "EXPLAIN",
    "title": "What the research found",
    "diagram": null,
    "check": "I know the two best and two weakest methods.",
    "steps": [
      {
        "label": "STEP 07.1",
        "type": "STEP",
        "show": "Researchers compared ten study methods",
        "say": "Twenty thirteen లో Dunlosky మరియు ఇతర researchers కలిసి ten study methods ని compare చేశారు."
      },
      {
        "label": "STEP 07.2",
        "type": "STEP",
        "show": "Best: practice testing and spaced practice",
        "say": "అందులో అన్నిటికంటే ఎక్కువ ఉపయోగపడినవి practice testing మరియు spaced practice."
      },
      {
        "label": "STEP 07.3",
        "type": "STEP",
        "show": "Weakest: rereading and highlighting",
        "say": "అదే సమయంలో rereading మరియు highlighting చాలా తక్కువ help చేశాయి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Twenty thirteen లో Dunlosky మరియు ఇతర researchers కలిసి ten study methods ని compare చేశారు.",
      "అందులో అన్నిటికంటే ఎక్కువ ఉపయోగపడినవి practice testing మరియు spaced practice.",
      "అదే సమయంలో rereading మరియు highlighting చాలా తక్కువ help చేశాయి."
    ]
  },
  {
    "id": "s08",
    "sceneNo": 8,
    "chapter": "Chapter 2 - Idea 1: Why watching is not enough",
    "kind": "EXPLAIN",
    "title": "Three words",
    "diagram": null,
    "check": "I can define the three words.",
    "steps": [
      {
        "label": "STEP 08.1",
        "type": "STEP",
        "show": "Practice testing: quiz yourself",
        "say": "Practice testing అంటే notes చూడకుండా మిమ్మల్ని మీరు quiz చేసుకోవడం."
      },
      {
        "label": "STEP 08.2",
        "type": "STEP",
        "show": "Spaced practice: spread it over days",
        "say": "Spaced practice అంటే ఒకేసారి కాకుండా practice ని చాలా రోజులకు పంచడం."
      },
      {
        "label": "STEP 08.3",
        "type": "STEP",
        "show": "Rereading: reading the same thing again",
        "say": "Rereading అంటే చదివిన విషయాన్నే ఊరికే మళ్లీ మళ్లీ చదవడం."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Practice testing అంటే notes చూడకుండా మిమ్మల్ని మీరు quiz చేసుకోవడం.",
      "Spaced practice అంటే ఒకేసారి కాకుండా practice ని చాలా రోజులకు పంచడం.",
      "Rereading అంటే చదివిన విషయాన్నే ఊరికే మళ్లీ మళ్లీ చదవడం."
    ]
  },
  {
    "id": "s09",
    "sceneNo": 9,
    "chapter": "Chapter 2 - Idea 1: Why watching is not enough",
    "kind": "EXPLAIN",
    "title": "Why rereading fools us",
    "diagram": null,
    "check": "I know why rereading fools us.",
    "steps": [
      {
        "label": "STEP 09.1",
        "type": "STEP",
        "show": "Rereading feels easy",
        "say": "Rereading చాలా easy గా, smooth గా సాగిపోతున్నట్టు అనిపిస్తుంది."
      },
      {
        "label": "STEP 09.2",
        "type": "STEP",
        "show": "The easy feeling hides gaps",
        "say": "ఆ easy feeling మీ memory లో ఉన్న gaps ని కనిపించకుండా దాచేస్తుంది."
      },
      {
        "label": "STEP 09.3",
        "type": "STEP",
        "show": "Testing shows the real gaps",
        "say": "కానీ testing అసలైన gaps ని బయటపెడుతుంది, అప్పుడే మనం వాటిని సరిచేసుకోగలం."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Rereading చాలా easy గా, smooth గా సాగిపోతున్నట్టు అనిపిస్తుంది.",
      "ఆ easy feeling మీ memory లో ఉన్న gaps ని కనిపించకుండా దాచేస్తుంది.",
      "కానీ testing అసలైన gaps ని బయటపెడుతుంది, అప్పుడే మనం వాటిని సరిచేసుకోగలం."
    ]
  },
  {
    "id": "s10",
    "sceneNo": 10,
    "chapter": "Chapter 2 - Idea 1: Why watching is not enough",
    "kind": "TRY IT",
    "title": "Try it: which is better?",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 10.1",
        "type": "QUESTION",
        "show": "Which helps more: rereading or testing yourself?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Rereading ఎక్కువ help చేస్తుందా, లేక మిమ్మల్ని మీరు test చేసుకోవడమా?"
      },
      {
        "label": "ANSWER 10.2",
        "type": "ANSWER",
        "show": "Testing yourself.",
        "say": "Answer: మిమ్మల్ని మీరు test చేసుకోవడం."
      }
    ],
    "accent": "#0891B2",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Rereading ఎక్కువ help చేస్తుందా, లేక మిమ్మల్ని మీరు test చేసుకోవడమా?",
      "Answer: మిమ్మల్ని మీరు test చేసుకోవడం."
    ]
  },
  {
    "id": "s11",
    "sceneNo": 11,
    "chapter": "Chapter 2 - Idea 1: Why watching is not enough",
    "kind": "TRY IT",
    "title": "Try it: why rereading feels good",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 11.1",
        "type": "QUESTION",
        "show": "Why does rereading feel good but help less?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Rereading బాగా అనిపిస్తుంది, కానీ ఎందుకు తక్కువ help చేస్తుంది?"
      },
      {
        "label": "ANSWER 11.2",
        "type": "ANSWER",
        "show": "It feels easy but hides what you forgot.",
        "say": "Answer: అది easy గా అనిపిస్తుంది, కానీ మీరు మర్చిపోయిన విషయాన్ని దాచేస్తుంది."
      }
    ],
    "accent": "#0891B2",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Rereading బాగా అనిపిస్తుంది, కానీ ఎందుకు తక్కువ help చేస్తుంది?",
      "Answer: అది easy గా అనిపిస్తుంది, కానీ మీరు మర్చిపోయిన విషయాన్ని దాచేస్తుంది."
    ]
  },
  {
    "id": "s12",
    "sceneNo": 12,
    "chapter": "Chapter 2 - Idea 1: Why watching is not enough",
    "kind": "RECAP",
    "title": "Recap: watching is not enough",
    "diagram": null,
    "check": "I can explain why watching alone is not enough.",
    "steps": [
      {
        "label": "STEP 12.1",
        "type": "STEP",
        "show": "Test yourself; do not only reread",
        "say": "Recap: కేవలం చూడటం సరిపోదు, మిమ్మల్ని మీరు test చేసుకోండి మరియు practice ని రోజులకు పంచండి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 13,
    "lines": [
      "Recap: కేవలం చూడటం సరిపోదు, మిమ్మల్ని మీరు test చేసుకోండి మరియు practice ని రోజులకు పంచండి."
    ]
  },
  {
    "id": "s13",
    "sceneNo": 13,
    "chapter": "Chapter 3 - Idea 2: Test yourself",
    "kind": "EXPLAIN",
    "title": "Test 1: close and answer",
    "diagram": null,
    "check": "I can run my first test.",
    "steps": [
      {
        "label": "STEP 13.1",
        "type": "STEP",
        "show": "Finish the video, then close it",
        "say": "మొదటి పద్ధతి: video పూర్తయ్యాక దాన్ని close చేయండి."
      },
      {
        "label": "STEP 13.2",
        "type": "STEP",
        "show": "Write what you remember on paper",
        "say": "మీకు గుర్తున్న విషయాలను చూడకుండా paper మీద రాయండి."
      },
      {
        "label": "STEP 13.3",
        "type": "STEP",
        "show": "Then check against the video",
        "say": "ఆ తర్వాత video చూసి మీరు రాసింది సరైనదేనా అని check చేసుకోండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "మొదటి పద్ధతి: video పూర్తయ్యాక దాన్ని close చేయండి.",
      "మీకు గుర్తున్న విషయాలను చూడకుండా paper మీద రాయండి.",
      "ఆ తర్వాత video చూసి మీరు రాసింది సరైనదేనా అని check చేసుకోండి."
    ]
  },
  {
    "id": "s14",
    "sceneNo": 14,
    "chapter": "Chapter 3 - Idea 2: Test yourself",
    "kind": "EXPLAIN",
    "title": "Test 2: the try-it cards",
    "diagram": null,
    "check": "I know try-it cards are tests.",
    "steps": [
      {
        "label": "STEP 14.1",
        "type": "STEP",
        "show": "Try-it cards are small tests",
        "say": "రెండో పద్ధతి: ఈ videos లో వచ్చే Try-it cards ఒక చిన్న test లాంటివి."
      },
      {
        "label": "STEP 14.2",
        "type": "STEP",
        "show": "Answer before pressing Show Answer",
        "say": "Show Answer నొక్కే ముందే తప్పకుండా మీ answer ఆలోచించి చెప్పండి."
      },
      {
        "label": "STEP 14.3",
        "type": "STEP",
        "show": "A wrong answer is useful",
        "say": "తప్పు answer వచ్చినా పర్వాలేదు, ఎక్కడ gap ఉందో అదే చూపిస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "రెండో పద్ధతి: ఈ videos లో వచ్చే Try-it cards ఒక చిన్న test లాంటివి.",
      "Show Answer నొక్కే ముందే తప్పకుండా మీ answer ఆలోచించి చెప్పండి.",
      "తప్పు answer వచ్చినా పర్వాలేదు, ఎక్కడ gap ఉందో అదే చూపిస్తుంది."
    ]
  },
  {
    "id": "s15",
    "sceneNo": 15,
    "chapter": "Chapter 3 - Idea 2: Test yourself",
    "kind": "EXPLAIN",
    "title": "Test 3: retype from memory",
    "diagram": null,
    "check": "I know how to retype from memory.",
    "steps": [
      {
        "label": "STEP 15.1",
        "type": "STEP",
        "show": "Later, you will type code yourself",
        "say": "తర్వాతి videos లో మీరే స్వయంగా code type చేస్తారు."
      },
      {
        "label": "STEP 15.2",
        "type": "STEP",
        "show": "Retype it from a blank file",
        "say": "అప్పుడు చూడకుండా ఒక blank file లో మళ్లీ మొదటి నుండి type చేసి చూడండి."
      },
      {
        "label": "STEP 15.3",
        "type": "STEP",
        "show": "Then compare with the original",
        "say": "చివరగా మీరు రాసినదాన్ని original code తో పోల్చి చూడండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "తర్వాతి videos లో మీరే స్వయంగా code type చేస్తారు.",
      "అప్పుడు చూడకుండా ఒక blank file లో మళ్లీ మొదటి నుండి type చేసి చూడండి.",
      "చివరగా మీరు రాసినదాన్ని original code తో పోల్చి చూడండి."
    ]
  },
  {
    "id": "s16",
    "sceneNo": 16,
    "chapter": "Chapter 3 - Idea 2: Test yourself",
    "kind": "EXPLAIN",
    "title": "Test 4: trace by hand",
    "diagram": null,
    "check": "I know what tracing means.",
    "steps": [
      {
        "label": "STEP 16.1",
        "type": "STEP",
        "show": "Trace: what a program does, step by step",
        "say": "Trace అంటే ఒక program step by step ఏం చేస్తుందో మీరే రాయడం."
      },
      {
        "label": "STEP 16.2",
        "type": "STEP",
        "show": "Use a table, one row per step",
        "say": "ప్రతి step కి ఒక row ఉండేలా చిన్న table వేసి రాయండి."
      },
      {
        "label": "STEP 16.3",
        "type": "STEP",
        "show": "Compare with the table in the video",
        "say": "తర్వాత video లో చూపించిన table తో మీ table ని compare చేయండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Trace అంటే ఒక program step by step ఏం చేస్తుందో మీరే రాయడం.",
      "ప్రతి step కి ఒక row ఉండేలా చిన్న table వేసి రాయండి.",
      "తర్వాత video లో చూపించిన table తో మీ table ని compare చేయండి."
    ]
  },
  {
    "id": "s17",
    "sceneNo": 17,
    "chapter": "Chapter 3 - Idea 2: Test yourself",
    "kind": "EXPLAIN",
    "title": "Test 5: teach it back",
    "diagram": null,
    "check": "I know how to teach it back.",
    "steps": [
      {
        "label": "STEP 17.1",
        "type": "STEP",
        "show": "Explain the video to a friend",
        "say": "ఐదో పద్ధతి: నేర్చుకున్న video ని మీ friend కి, లేదా మీకు మీరే explain చేయండి."
      },
      {
        "label": "STEP 17.2",
        "type": "STEP",
        "show": "Use your own words",
        "say": "Video లో ఉన్న మాటల్లా కాకుండా, మీ సొంత మాటల్లో చెప్పండి."
      },
      {
        "label": "STEP 17.3",
        "type": "STEP",
        "show": "Where you get stuck is what to review",
        "say": "చెప్పేటప్పుడు ఎక్కడ ఆగిపోతారో, సరిగ్గా ఆ భాగాన్నే మళ్లీ review చేయాలి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఐదో పద్ధతి: నేర్చుకున్న video ని మీ friend కి, లేదా మీకు మీరే explain చేయండి.",
      "Video లో ఉన్న మాటల్లా కాకుండా, మీ సొంత మాటల్లో చెప్పండి.",
      "చెప్పేటప్పుడు ఎక్కడ ఆగిపోతారో, సరిగ్గా ఆ భాగాన్నే మళ్లీ review చేయాలి."
    ]
  },
  {
    "id": "s18",
    "sceneNo": 18,
    "chapter": "Chapter 3 - Idea 2: Test yourself",
    "kind": "TRY IT",
    "title": "Try it: remember Video 3",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 18.1",
        "type": "QUESTION",
        "show": "Close the video. Write three things from Video 3.",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, Video three నుండి మీకు గుర్తున్న three things paper మీద రాయండి."
      },
      {
        "label": "ANSWER 18.2",
        "type": "ANSWER",
        "show": "For example: four roles, check the source, projects as proof.",
        "say": "ఉదాహరణకి: four roles, ఎప్పుడూ source మరియు date check చేయడం, మరియు projects ఏ మన proof."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, Video three నుండి మీకు గుర్తున్న three things paper మీద రాయండి.",
      "ఉదాహరణకి: four roles, ఎప్పుడూ source మరియు date check చేయడం, మరియు projects ఏ మన proof."
    ]
  },
  {
    "id": "s19",
    "sceneNo": 19,
    "chapter": "Chapter 3 - Idea 2: Test yourself",
    "kind": "TRY IT",
    "title": "Try it: make a question",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 19.1",
        "type": "QUESTION",
        "show": "Make one question from today's video",
        "say": "Next question. ఇక్కడ pause చేసి, ఈ రోజు video నుండి మీరే ఒక question తయారు చేయండి."
      },
      {
        "label": "ANSWER 19.2",
        "type": "ANSWER",
        "show": "For example: Which two methods help most?",
        "say": "ఉదాహరణకి: ఏ two study methods ఎక్కువ help చేస్తాయి?"
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి, ఈ రోజు video నుండి మీరే ఒక question తయారు చేయండి.",
      "ఉదాహరణకి: ఏ two study methods ఎక్కువ help చేస్తాయి?"
    ]
  },
  {
    "id": "s20",
    "sceneNo": 20,
    "chapter": "Chapter 3 - Idea 2: Test yourself",
    "kind": "RECAP",
    "title": "Recap: test yourself",
    "diagram": null,
    "check": "I can name five ways to test myself.",
    "steps": [
      {
        "label": "STEP 20.1",
        "type": "STEP",
        "show": "Five ways to test yourself",
        "say": "Recap: Close చేసి answer రాయడం, Try-it cards, retyping, hand-tracing, మరియు teach-back — ఈ five ways తో మిమ్మల్ని మీరు test చేసుకోండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 13,
    "lines": [
      "Recap: Close చేసి answer రాయడం, Try-it cards, retyping, hand-tracing, మరియు teach-back — ఈ five ways తో మిమ్మల్ని మీరు test చేసుకోండి."
    ]
  },
  {
    "id": "s21",
    "sceneNo": 21,
    "chapter": "Chapter 4 - Idea 3: Spaced review",
    "kind": "EXPLAIN",
    "title": "Why spacing works",
    "diagram": null,
    "check": "I know why spacing works.",
    "steps": [
      {
        "label": "STEP 21.1",
        "type": "STEP",
        "show": "Forgetting is normal",
        "say": "మనం చదివినది కొంత మర్చిపోవడం అనేది సహజం."
      },
      {
        "label": "STEP 21.2",
        "type": "STEP",
        "show": "Review just before you forget",
        "say": "పూర్తిగా మర్చిపోకముందే ఒకసారి review చేస్తే ఆ memory ఇంకా బలపడుతుంది."
      },
      {
        "label": "STEP 21.3",
        "type": "STEP",
        "show": "Spread practice over many days",
        "say": "అందుకే practice ని ఒకే రోజులో కాకుండా చాలా రోజులకు పంచాలి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "మనం చదివినది కొంత మర్చిపోవడం అనేది సహజం.",
      "పూర్తిగా మర్చిపోకముందే ఒకసారి review చేస్తే ఆ memory ఇంకా బలపడుతుంది.",
      "అందుకే practice ని ఒకే రోజులో కాకుండా చాలా రోజులకు పంచాలి."
    ]
  },
  {
    "id": "s22",
    "sceneNo": 22,
    "chapter": "Chapter 4 - Idea 3: Spaced review",
    "kind": "EXPLAIN",
    "title": "The review dates",
    "diagram": null,
    "check": "I know the three review dates.",
    "steps": [
      {
        "label": "STEP 22.1",
        "type": "STEP",
        "show": "Review after 1 day",
        "say": "మొదటి review one day తర్వాత చేయండి."
      },
      {
        "label": "STEP 22.2",
        "type": "STEP",
        "show": "Review again after 1 week",
        "say": "రెండో review one week తర్వాత చేయండి."
      },
      {
        "label": "STEP 22.3",
        "type": "STEP",
        "show": "And once more after 1 month",
        "say": "మూడో review one month తర్వాత చేయండి — ఈ dates నా సూచన మాత్రమే."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "మొదటి review one day తర్వాత చేయండి.",
      "రెండో review one week తర్వాత చేయండి.",
      "మూడో review one month తర్వాత చేయండి — ఈ dates నా సూచన మాత్రమే."
    ]
  },
  {
    "id": "s23",
    "sceneNo": 23,
    "chapter": "Chapter 4 - Idea 3: Spaced review",
    "kind": "EXPLAIN",
    "title": "A 10-minute review",
    "diagram": null,
    "check": "I can do a ten minute review.",
    "steps": [
      {
        "label": "STEP 23.1",
        "type": "STEP",
        "show": "Read your questions, not your notes",
        "say": "Review సమయంలో మొదట notes కాదు, మీరు రాసుకున్న questions మాత్రమే చదవండి."
      },
      {
        "label": "STEP 23.2",
        "type": "STEP",
        "show": "Answer from memory",
        "say": "చూడకుండా మీ memory నుండే paper మీద లేదా పైకి answer చెప్పండి."
      },
      {
        "label": "STEP 23.3",
        "type": "STEP",
        "show": "Mark the ones you missed",
        "say": "మర్చిపోయిన వాటిని mark చేసి, త్వరలోనే మళ్లీ ఒకసారి చూడండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Review సమయంలో మొదట notes కాదు, మీరు రాసుకున్న questions మాత్రమే చదవండి.",
      "చూడకుండా మీ memory నుండే paper మీద లేదా పైకి answer చెప్పండి.",
      "మర్చిపోయిన వాటిని mark చేసి, త్వరలోనే మళ్లీ ఒకసారి చూడండి."
    ]
  },
  {
    "id": "s24",
    "sceneNo": 24,
    "chapter": "Chapter 4 - Idea 3: Spaced review",
    "kind": "EXPLAIN",
    "title": "A review calendar",
    "diagram": null,
    "check": "I can make a review calendar.",
    "steps": [
      {
        "label": "STEP 24.1",
        "type": "STEP",
        "show": "Write the three dates in your notebook",
        "say": "మీ notebook లో ఆ three review dates ని వెంటనే రాసి పెట్టుకోండి."
      },
      {
        "label": "STEP 24.2",
        "type": "STEP",
        "show": "Set a reminder on your phone",
        "say": "మర్చిపోకుండా phone లో చిన్న reminder పెట్టుకోండి."
      },
      {
        "label": "STEP 24.3",
        "type": "STEP",
        "show": "Tick each review when done",
        "say": "ప్రతి review పూర్తయ్యాక దాని పక్కన tick పెట్టండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "మీ notebook లో ఆ three review dates ని వెంటనే రాసి పెట్టుకోండి.",
      "మర్చిపోకుండా phone లో చిన్న reminder పెట్టుకోండి.",
      "ప్రతి review పూర్తయ్యాక దాని పక్కన tick పెట్టండి."
    ]
  },
  {
    "id": "s25",
    "sceneNo": 25,
    "chapter": "Chapter 4 - Idea 3: Spaced review",
    "kind": "TRY IT",
    "title": "Try it: the dates",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 25.1",
        "type": "QUESTION",
        "show": "Watched on Wednesday. When are Day 1 and Day 7?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Wednesday రోజు video చూశారు. Day one మరియు Day seven ఎప్పుడు?"
      },
      {
        "label": "ANSWER 25.2",
        "type": "ANSWER",
        "show": "Day 1: Thursday. Day 7: the next Wednesday.",
        "say": "Answer: Day one Thursday, మరియు day seven వచ్చే Wednesday."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Wednesday రోజు video చూశారు. Day one మరియు Day seven ఎప్పుడు?",
      "Answer: Day one Thursday, మరియు day seven వచ్చే Wednesday."
    ]
  },
  {
    "id": "s26",
    "sceneNo": 26,
    "chapter": "Chapter 4 - Idea 3: Spaced review",
    "kind": "TRY IT",
    "title": "Try it: why spread",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 26.1",
        "type": "QUESTION",
        "show": "Why spread practice over many days?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Practice ని చాలా రోజులకు ఎందుకు పంచాలి?"
      },
      {
        "label": "ANSWER 26.2",
        "type": "ANSWER",
        "show": "Reviewing after some forgetting makes memory stronger.",
        "say": "Answer: కొంచెం మర్చిపోయాక మళ్లీ review చేయడం వల్ల memory చాలా బలపడుతుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Practice ని చాలా రోజులకు ఎందుకు పంచాలి?",
      "Answer: కొంచెం మర్చిపోయాక మళ్లీ review చేయడం వల్ల memory చాలా బలపడుతుంది."
    ]
  },
  {
    "id": "s27",
    "sceneNo": 27,
    "chapter": "Chapter 4 - Idea 3: Spaced review",
    "kind": "RECAP",
    "title": "Recap: spacing",
    "diagram": null,
    "check": "I can name the review dates.",
    "steps": [
      {
        "label": "STEP 27.1",
        "type": "STEP",
        "show": "Review on Day 1, 7 and 30",
        "say": "Recap: ప్రతి video ని one day, one week, మరియు one month తర్వాత తప్పకుండా review చేయండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 13,
    "lines": [
      "Recap: ప్రతి video ని one day, one week, మరియు one month తర్వాత తప్పకుండా review చేయండి."
    ]
  },
  {
    "id": "s28",
    "sceneNo": 28,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "EXPLAIN",
    "title": "Notes: the basics",
    "diagram": null,
    "check": "I know how to write useful notes.",
    "steps": [
      {
        "label": "STEP 28.1",
        "type": "STEP",
        "show": "Notes are for you, not for show",
        "say": "Notes అనేవి వేరే వాళ్ళకు చూపించడానికి కాదు, కేవలం మీ కోసమే."
      },
      {
        "label": "STEP 28.2",
        "type": "STEP",
        "show": "Write in your own words",
        "say": "అందుకే ఎప్పుడూ మీ సొంత మాటల్లోనే రాయండి."
      },
      {
        "label": "STEP 28.3",
        "type": "STEP",
        "show": "Short notes beat long notes",
        "say": "పొడవైన notes కంటే చిన్నగా, సూటిగా ఉండే notes చాలా మంచివి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Notes అనేవి వేరే వాళ్ళకు చూపించడానికి కాదు, కేవలం మీ కోసమే.",
      "అందుకే ఎప్పుడూ మీ సొంత మాటల్లోనే రాయండి.",
      "పొడవైన notes కంటే చిన్నగా, సూటిగా ఉండే notes చాలా మంచివి."
    ]
  },
  {
    "id": "s29",
    "sceneNo": 29,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "EXPLAIN",
    "title": "One page per video",
    "diagram": null,
    "check": "I know the one page layout.",
    "steps": [
      {
        "label": "STEP 29.1",
        "type": "STEP",
        "show": "Use one page for each video",
        "say": "ప్రతి video కి ఒక్క page మాత్రమే కేటాయించండి."
      },
      {
        "label": "STEP 29.2",
        "type": "STEP",
        "show": "Part 1: key ideas, one line each",
        "say": "Part one లో ముఖ్యమైన key ideas ని ఒక్కో line లో రాయండి."
      },
      {
        "label": "STEP 29.3",
        "type": "STEP",
        "show": "Part 2: examples and questions",
        "say": "Part two లో examples మరియు తర్వాత మిమ్మల్ని మీరు test చేసుకునే questions రాయండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "ప్రతి video కి ఒక్క page మాత్రమే కేటాయించండి.",
      "Part one లో ముఖ్యమైన key ideas ని ఒక్కో line లో రాయండి.",
      "Part two లో examples మరియు తర్వాత మిమ్మల్ని మీరు test చేసుకునే questions రాయండి."
    ]
  },
  {
    "id": "s30",
    "sceneNo": 30,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "EXPLAIN",
    "title": "The error log",
    "diagram": null,
    "check": "I know what an error log is.",
    "steps": [
      {
        "label": "STEP 30.1",
        "type": "STEP",
        "show": "Keep an error log",
        "say": "Notebook లో ఒక ప్రత్యేక error log పెట్టుకోండి."
      },
      {
        "label": "STEP 30.2",
        "type": "STEP",
        "show": "Write the message, the cause, the fix",
        "say": "అందులో error message, అది రావడానికి cause, మరియు దాన్ని fix చేసిన విధానం రాయండి."
      },
      {
        "label": "STEP 30.3",
        "type": "STEP",
        "show": "Errors repeat, so the log will help",
        "say": "చాలా errors మళ్లీ మళ్లీ వస్తాయి, అప్పుడు ఈ error log మీకు చాలా time ఆదా చేస్తుంది."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Notebook లో ఒక ప్రత్యేక error log పెట్టుకోండి.",
      "అందులో error message, అది రావడానికి cause, మరియు దాన్ని fix చేసిన విధానం రాయండి.",
      "చాలా errors మళ్లీ మళ్లీ వస్తాయి, అప్పుడు ఈ error log మీకు చాలా time ఆదా చేస్తుంది."
    ]
  },
  {
    "id": "s31",
    "sceneNo": 31,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "EXPLAIN",
    "title": "How many videos a week?",
    "diagram": null,
    "check": "I know my videos per week are an estimate.",
    "steps": [
      {
        "label": "STEP 31.1",
        "type": "STEP",
        "show": "Each video needs watching plus practice",
        "say": "ప్రతి video కి చూడటంతో పాటు సొంతంగా practice చేయడం కూడా కావాలి."
      },
      {
        "label": "STEP 31.2",
        "type": "STEP",
        "show": "Plan 2 to 3 hours of practice per video hour",
        "say": "ప్రతి one hour video కి two నుండి three hours practice ఉండేలా plan చేసుకోండి."
      },
      {
        "label": "STEP 31.3",
        "type": "STEP",
        "show": "At 10 hours a week: about 3 to 4 videos",
        "say": "వారానికి ten hours కేటాయిస్తే, సుమారు three నుండి four videos చేయొచ్చు — ఇది ఒక estimate మాత్రమే."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "ప్రతి video కి చూడటంతో పాటు సొంతంగా practice చేయడం కూడా కావాలి.",
      "ప్రతి one hour video కి two నుండి three hours practice ఉండేలా plan చేసుకోండి.",
      "వారానికి ten hours కేటాయిస్తే, సుమారు three నుండి four videos చేయొచ్చు — ఇది ఒక estimate మాత్రమే."
    ]
  },
  {
    "id": "s32",
    "sceneNo": 32,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "EXPLAIN",
    "title": "A sample week (1)",
    "diagram": null,
    "check": "I can read the first half of a sample week.",
    "steps": [
      {
        "label": "STEP 32.1",
        "type": "STEP",
        "show": "Mon: new video, then redo the examples",
        "say": "Monday: కొత్త video చూసి, అందులో examples మీరే మళ్లీ చేయండి."
      },
      {
        "label": "STEP 32.2",
        "type": "STEP",
        "show": "Tue: practice tiers and notes",
        "say": "Tuesday: practice tiers పూర్తి చేసి, మీ notes రాయండి."
      },
      {
        "label": "STEP 32.3",
        "type": "STEP",
        "show": "Wed: another new video and its examples",
        "say": "Wednesday: ఇంకో కొత్త video చూసి, దాని examples చేయండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Monday: కొత్త video చూసి, అందులో examples మీరే మళ్లీ చేయండి.",
      "Tuesday: practice tiers పూర్తి చేసి, మీ notes రాయండి.",
      "Wednesday: ఇంకో కొత్త video చూసి, దాని examples చేయండి."
    ]
  },
  {
    "id": "s33",
    "sceneNo": 33,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "EXPLAIN",
    "title": "A sample week (2)",
    "diagram": null,
    "check": "I can read the second half of a sample week.",
    "steps": [
      {
        "label": "STEP 33.1",
        "type": "STEP",
        "show": "Thu: practice, plus a Day 1 review",
        "say": "Thursday: practice చేస్తూనే Wednesday video కి day one review చేయండి."
      },
      {
        "label": "STEP 33.2",
        "type": "STEP",
        "show": "Sat: Day 7 review, quiz and error log",
        "say": "Saturday: day seven review, quiz, మరియు error log update చేయండి."
      },
      {
        "label": "STEP 33.3",
        "type": "STEP",
        "show": "Five days, two hours each: 10 hours",
        "say": "ఐదు రోజులు రోజుకు two hours చొప్పున, వారానికి మొత్తం ten hours."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Thursday: practice చేస్తూనే Wednesday video కి day one review చేయండి.",
      "Saturday: day seven review, quiz, మరియు error log update చేయండి.",
      "ఐదు రోజులు రోజుకు two hours చొప్పున, వారానికి మొత్తం ten hours."
    ]
  },
  {
    "id": "s34",
    "sceneNo": 34,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "EXPLAIN",
    "title": "Short blocks beat long ones",
    "diagram": null,
    "check": "I know how to use short blocks.",
    "steps": [
      {
        "label": "STEP 34.1",
        "type": "STEP",
        "show": "Study in short, focused blocks",
        "say": "ఒకేసారి గంటల తరబడి కాకుండా, twenty five minutes లాంటి చిన్న focused blocks లో చదవండి."
      },
      {
        "label": "STEP 34.2",
        "type": "STEP",
        "show": "Then take a 5 minute break",
        "say": "ఆ తర్వాత five minutes break తీసుకోండి."
      },
      {
        "label": "STEP 34.3",
        "type": "STEP",
        "show": "Study at the same time each day",
        "say": "వీలైతే ప్రతి రోజు ఒకే time కి చదవడానికి అలవాటు చేసుకోండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "ఒకేసారి గంటల తరబడి కాకుండా, twenty five minutes లాంటి చిన్న focused blocks లో చదవండి.",
      "ఆ తర్వాత five minutes break తీసుకోండి.",
      "వీలైతే ప్రతి రోజు ఒకే time కి చదవడానికి అలవాటు చేసుకోండి."
    ]
  },
  {
    "id": "s35",
    "sceneNo": 35,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "EXPLAIN",
    "title": "When you feel stuck",
    "diagram": null,
    "check": "I know what to do when stuck.",
    "steps": [
      {
        "label": "STEP 35.1",
        "type": "STEP",
        "show": "Read the last line of the error",
        "say": "ఎప్పుడైనా error వచ్చి ఆగిపోతే, ముందుగా ఆ error లోని last line ని జాగ్రత్తగా చదవండి."
      },
      {
        "label": "STEP 35.2",
        "type": "STEP",
        "show": "Write what you tried and what happened",
        "say": "మీరు ఏం try చేశారు, దాని వల్ల ఏమైందో పక్కన రాయండి."
      },
      {
        "label": "STEP 35.3",
        "type": "STEP",
        "show": "Then ask a clear question",
        "say": "ఆ తర్వాతే స్పష్టంగా question అడగండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "ఎప్పుడైనా error వచ్చి ఆగిపోతే, ముందుగా ఆ error లోని last line ని జాగ్రత్తగా చదవండి.",
      "మీరు ఏం try చేశారు, దాని వల్ల ఏమైందో పక్కన రాయండి.",
      "ఆ తర్వాతే స్పష్టంగా question అడగండి."
    ]
  },
  {
    "id": "s36",
    "sceneNo": 36,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "EXPLAIN",
    "title": "Using AI helpers wisely",
    "diagram": null,
    "check": "I know the rules for AI helpers.",
    "steps": [
      {
        "label": "STEP 36.1",
        "type": "STEP",
        "show": "Try first, then ask an AI helper",
        "say": "ముందు మీరే స్వయంగా try చేయండి, ఆ తర్వాతే AI helper ని అడగండి."
      },
      {
        "label": "STEP 36.2",
        "type": "STEP",
        "show": "Understand every line you keep",
        "say": "మీ code లో ఉంచుకునే ప్రతి ఒక్క line ని పూర్తిగా అర్థం చేసుకోండి."
      },
      {
        "label": "STEP 36.3",
        "type": "STEP",
        "show": "Never paste passwords or private data",
        "say": "Passwords లేదా మీ private data ని ఎప్పుడూ AI helpers లో paste చేయకండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "ముందు మీరే స్వయంగా try చేయండి, ఆ తర్వాతే AI helper ని అడగండి.",
      "మీ code లో ఉంచుకునే ప్రతి ఒక్క line ని పూర్తిగా అర్థం చేసుకోండి.",
      "Passwords లేదా మీ private data ని ఎప్పుడూ AI helpers లో paste చేయకండి."
    ]
  },
  {
    "id": "s37",
    "sceneNo": 37,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "TRY IT",
    "title": "Try it: plan your week",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 37.1",
        "type": "QUESTION",
        "show": "Pick five study slots for your week",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, మీ వారంలో చదవడానికి five study slots ఎంచుకోండి."
      },
      {
        "label": "ANSWER 37.2",
        "type": "ANSWER",
        "show": "For example: Mon, Tue, Wed, Thu, Sat, two hours each.",
        "say": "ఉదాహరణకి: Monday, Tuesday, Wednesday, Thursday మరియు Saturday, రోజుకు two hours."
      }
    ],
    "accent": "#D97706",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, మీ వారంలో చదవడానికి five study slots ఎంచుకోండి.",
      "ఉదాహరణకి: Monday, Tuesday, Wednesday, Thursday మరియు Saturday, రోజుకు two hours."
    ]
  },
  {
    "id": "s38",
    "sceneNo": 38,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "TRY IT",
    "title": "Try it: error log",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 38.1",
        "type": "QUESTION",
        "show": "What goes into an error log?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Error log లో ఏమేం రాయాలి?"
      },
      {
        "label": "ANSWER 38.2",
        "type": "ANSWER",
        "show": "The error message, the cause and the fix.",
        "say": "Answer: error message, అది రావడానికి cause, మరియు దాని fix."
      }
    ],
    "accent": "#D97706",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Error log లో ఏమేం రాయాలి?",
      "Answer: error message, అది రావడానికి cause, మరియు దాని fix."
    ]
  },
  {
    "id": "s39",
    "sceneNo": 39,
    "chapter": "Chapter 5 - Idea 4: Notes and a weekly plan",
    "kind": "RECAP",
    "title": "Recap: notes and weekly plan",
    "diagram": null,
    "check": "I know my four habits.",
    "steps": [
      {
        "label": "STEP 39.1",
        "type": "STEP",
        "show": "Short notes, error log, weekly plan",
        "say": "Recap: చిన్న notes, error log పెట్టుకోండి, వారాన్ని plan చేయండి, చిన్న blocks లో చదవండి, మరియు AI helpers ని తెలివిగా వాడండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 13,
    "lines": [
      "Recap: చిన్న notes, error log పెట్టుకోండి, వారాన్ని plan చేయండి, చిన్న blocks లో చదవండి, మరియు AI helpers ని తెలివిగా వాడండి."
    ]
  },
  {
    "id": "s40",
    "sceneNo": 40,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Your routine in one picture",
    "diagram": null,
    "check": "I can describe my study routine.",
    "steps": [
      {
        "label": "STEP 40.1",
        "type": "STEP",
        "show": "Watch once, with full attention",
        "say": "ప్రతి video ని ఒకసారి పూర్తి ఏకాగ్రతతో చూడండి."
      },
      {
        "label": "STEP 40.2",
        "type": "STEP",
        "show": "Test yourself right after the video",
        "say": "Video పూర్తయిన వెంటనే మిమ్మల్ని మీరు test చేసుకోండి."
      },
      {
        "label": "STEP 40.3",
        "type": "STEP",
        "show": "Review on Day 1, 7 and 30",
        "say": "ఆ తర్వాత day one, day seven, మరియు day thirty లో మళ్లీ review చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "ప్రతి video ని ఒకసారి పూర్తి ఏకాగ్రతతో చూడండి.",
      "Video పూర్తయిన వెంటనే మిమ్మల్ని మీరు test చేసుకోండి.",
      "ఆ తర్వాత day one, day seven, మరియు day thirty లో మళ్లీ review చేయండి."
    ]
  },
  {
    "id": "s41",
    "sceneNo": 41,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Three things to do today",
    "diagram": null,
    "check": "I know my three tasks for today.",
    "steps": [
      {
        "label": "STEP 41.1",
        "type": "STEP",
        "show": "Write your role goal and weekly hours",
        "say": "ఈ రోజే మీ role goal మరియు వారానికి కేటాయించే hours రాయండి."
      },
      {
        "label": "STEP 41.2",
        "type": "STEP",
        "show": "Set up notes and an error log",
        "say": "మీ notebook లో notes మరియు error log కోసం sections సిద్ధం చేయండి."
      },
      {
        "label": "STEP 41.3",
        "type": "STEP",
        "show": "Write today's three review dates",
        "say": "ఈ video కోసం three review dates ని వెంటనే నోట్ చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "ఈ రోజే మీ role goal మరియు వారానికి కేటాయించే hours రాయండి.",
      "మీ notebook లో notes మరియు error log కోసం sections సిద్ధం చేయండి.",
      "ఈ video కోసం three review dates ని వెంటనే నోట్ చేయండి."
    ]
  },
  {
    "id": "s42",
    "sceneNo": 42,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "A 12-week view",
    "diagram": null,
    "check": "I have a first view of my weeks.",
    "steps": [
      {
        "label": "STEP 42.1",
        "type": "STEP",
        "show": "Phase 0 may take 2 to 3 weeks",
        "say": "Eight videos ఉన్న Phase zero పూర్తి చేయడానికి two నుండి three weeks పట్టొచ్చు."
      },
      {
        "label": "STEP 42.2",
        "type": "STEP",
        "show": "Phase 1 may take about 12 weeks",
        "say": "Forty three videos ఉన్న Phase one కి సుమారు twelve weeks పట్టొచ్చు."
      },
      {
        "label": "STEP 42.3",
        "type": "STEP",
        "show": "These are estimates for 10 hours a week",
        "say": "ఇవన్నీ వారానికి ten hours చదివే వాళ్ళ కోసం చేసిన అంచనాలు మాత్రమే."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Eight videos ఉన్న Phase zero పూర్తి చేయడానికి two నుండి three weeks పట్టొచ్చు.",
      "Forty three videos ఉన్న Phase one కి సుమారు twelve weeks పట్టొచ్చు.",
      "ఇవన్నీ వారానికి ten hours చదివే వాళ్ళ కోసం చేసిన అంచనాలు మాత్రమే."
    ]
  },
  {
    "id": "s43",
    "sceneNo": 43,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Your next step",
    "diagram": null,
    "check": "I know my next step.",
    "steps": [
      {
        "label": "STEP 43.1",
        "type": "STEP",
        "show": "Next: Video 5: Install Python",
        "say": "తర్వాత Video five లో Python ఎలా install చేసి version check చేయాలో చూస్తాం."
      },
      {
        "label": "STEP 43.2",
        "type": "STEP",
        "show": "You need a computer with internet",
        "say": "ఆ video కి internet ఉన్న computer మరియు programs install చేసుకునే permission కావాలి."
      },
      {
        "label": "STEP 43.3",
        "type": "STEP",
        "show": "Keep your notebook ready",
        "say": "మీ notebook ని ready గా పెట్టుకోండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "తర్వాత Video five లో Python ఎలా install చేసి version check చేయాలో చూస్తాం.",
      "ఆ video కి internet ఉన్న computer మరియు programs install చేసుకునే permission కావాలి.",
      "మీ notebook ని ready గా పెట్టుకోండి."
    ]
  },
  {
    "id": "s44",
    "sceneNo": 44,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "RECAP",
    "title": "Final recap",
    "diagram": null,
    "check": "I can explain all four ideas.",
    "steps": [
      {
        "label": "STEP 44.1",
        "type": "STEP",
        "show": "Test yourself, space your review",
        "say": "Final recap: మిమ్మల్ని మీరు test చేసుకోండి, మరియు review ని రోజులకు పంచండి."
      },
      {
        "label": "STEP 44.2",
        "type": "STEP",
        "show": "Keep short notes and an error log",
        "say": "చిన్న notes మరియు error log ని ఎప్పుడూ క్రమంగా రాస్తూ ఉండండి."
      },
      {
        "label": "STEP 44.3",
        "type": "STEP",
        "show": "You control the pace",
        "say": "Learning pace పూర్తిగా మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Final recap: మిమ్మల్ని మీరు test చేసుకోండి, మరియు review ని రోజులకు పంచండి.",
      "చిన్న notes మరియు error log ని ఎప్పుడూ క్రమంగా రాస్తూ ఉండండి.",
      "Learning pace పూర్తిగా మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
    ]
  },
  {
    "id": "s45",
    "sceneNo": 45,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Next: Video 5",
    "diagram": "next_v5",
    "check": "",
    "steps": [
      {
        "label": "STEP 45.1",
        "type": "STEP",
        "show": "Next Video 5: Install Python & Check the Version",
        "say": "తర్వాత Video five లో Python ని step by step ఎలా install చేసి, terminal లో check చేయాలో చూద్దాం."
      },
      {
        "label": "STEP 45.2",
        "type": "STEP",
        "show": "See you in Video 5 — మళ్ళీ కలుద్దాం!",
        "say": "Video five లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "తర్వాత Video five లో Python ని step by step ఎలా install చేసి, terminal లో check చేయాలో చూద్దాం.",
      "Video five లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
    ]
  }
];
