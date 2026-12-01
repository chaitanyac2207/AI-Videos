// Auto-generated from scripts/build_script_v2.py
// VIDEO 2 (Pack v4): What is AI? AI, ML, deep learning and generative AI (59 Section 7 scenes / 155 steps + Scene 60 teaser = 60 scenes, 157 steps)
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
        "show": "Video 2: What is AI?",
        "say": "నమస్కారం! Video two కి welcome. ఈ రోజు AI అంటే నిజంగా ఏంటో నెమ్మదిగా నేర్చుకుందాం."
      },
      {
        "label": "STEP 01.2",
        "type": "STEP",
        "show": "Four words: AI, ML, DL, generative AI",
        "say": "ఈ రోజు four words నేర్చుకుంటాం: AI, ML, DL, మరియు generative AI."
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
      "నమస్కారం! Video two కి welcome. ఈ రోజు AI అంటే నిజంగా ఏంటో నెమ్మదిగా నేర్చుకుందాం.",
      "ఈ రోజు four words నేర్చుకుంటాం: AI, ML, DL, మరియు generative AI.",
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
    "check": "I know why this video matters.",
    "steps": [
      {
        "label": "STEP 02.1",
        "type": "STEP",
        "show": "AI is everywhere in the news",
        "say": "ఈ రోజుల్లో news లో ప్రతి చోటా AI అనే మాటే వినిపిస్తుంది."
      },
      {
        "label": "STEP 02.2",
        "type": "STEP",
        "show": "The words are often mixed up",
        "say": "చాలా మంది AI, ML, మరియు deep learning అనే మాటలను కలిపేస్తుంటారు."
      },
      {
        "label": "STEP 02.3",
        "type": "STEP",
        "show": "Today we make them clear",
        "say": "ఈ రోజు ప్రతి word ని step by step చాలా clear గా తెలుసుకుందాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఈ రోజుల్లో news లో ప్రతి చోటా AI అనే మాటే వినిపిస్తుంది.",
      "చాలా మంది AI, ML, మరియు deep learning అనే మాటలను కలిపేస్తుంటారు.",
      "ఈ రోజు ప్రతి word ని step by step చాలా clear గా తెలుసుకుందాం."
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
        "show": "What is a program?",
        "say": "Video one లో నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Program అంటే ఏంటి?"
      },
      {
        "label": "ANSWER 03.2",
        "type": "ANSWER",
        "show": "A list of exact instructions.",
        "say": "Answer: computer వరుసగా follow అయ్యే exact instructions list."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Video one లో నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Program అంటే ఏంటి?",
      "Answer: computer వరుసగా follow అయ్యే exact instructions list."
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
        "show": "Name the three jobs of a program",
        "say": "Question two. ఇక్కడ pause చేసి చెప్పండి. Program చేసే మూడు పనులు ఏంటి?"
      },
      {
        "label": "ANSWER 04.2",
        "type": "ANSWER",
        "show": "Input, process, output.",
        "say": "Answer: input, process, మరియు output."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question two. ఇక్కడ pause చేసి చెప్పండి. Program చేసే మూడు పనులు ఏంటి?",
      "Answer: input, process, మరియు output."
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
        "show": "What is a path?",
        "say": "Question three. ఇక్కడ pause చేసి చెప్పండి. Path అంటే ఏంటి?"
      },
      {
        "label": "ANSWER 05.2",
        "type": "ANSWER",
        "show": "The address of a file.",
        "say": "Answer: folders ని order లో చూపించే ఒక file యొక్క address."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question three. ఇక్కడ pause చేసి చెప్పండి. Path అంటే ఏంటి?",
      "Answer: folders ని order లో చూపించే ఒక file యొక్క address."
    ]
  },
  {
    "id": "s06",
    "sceneNo": 6,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "EXPLAIN",
    "title": "Why: some tasks are hard",
    "diagram": null,
    "check": "I know why some tasks are hard for programs.",
    "steps": [
      {
        "label": "STEP 06.1",
        "type": "STEP",
        "show": "Some tasks are easy for you",
        "say": "కొన్ని పనులు మనుషులైన మనకు చాలా easy గా ఉంటాయి."
      },
      {
        "label": "STEP 06.2",
        "type": "STEP",
        "show": "Like recognising a face",
        "say": "ఉదాహరణకి, ఒక మనిషి face ని చూసి గుర్తుపట్టడం."
      },
      {
        "label": "STEP 06.3",
        "type": "STEP",
        "show": "But hard to write as exact steps",
        "say": "కానీ ఆ పనిని computer కోసం exact steps లో రాయడం చాలా కష్టం."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "కొన్ని పనులు మనుషులైన మనకు చాలా easy గా ఉంటాయి.",
      "ఉదాహరణకి, ఒక మనిషి face ని చూసి గుర్తుపట్టడం.",
      "కానీ ఆ పనిని computer కోసం exact steps లో రాయడం చాలా కష్టం."
    ]
  },
  {
    "id": "s07",
    "sceneNo": 7,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "EXPLAIN",
    "title": "More tasks like this",
    "diagram": null,
    "check": "I can name tasks that are easy for people and hard for steps.",
    "steps": [
      {
        "label": "STEP 07.1",
        "type": "STEP",
        "show": "Recognising a friend's voice",
        "say": "మీ friend voice ని మీరు one second లో గుర్తుపడతారు."
      },
      {
        "label": "STEP 07.2",
        "type": "STEP",
        "show": "Reading messy handwriting",
        "say": "గజిబిజిగా ఉన్న handwriting ని కూడా మీరు చదవగలరు."
      },
      {
        "label": "STEP 07.3",
        "type": "STEP",
        "show": "Spotting a cat in a photo",
        "say": "ఏ photo లో అయినా cat ఉందో లేదో వెంటనే చూడగలరు."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "మీ friend voice ని మీరు one second లో గుర్తుపడతారు.",
      "గజిబిజిగా ఉన్న handwriting ని కూడా మీరు చదవగలరు.",
      "ఏ photo లో అయినా cat ఉందో లేదో వెంటనే చూడగలరు."
    ]
  },
  {
    "id": "s08",
    "sceneNo": 8,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "EXPLAIN",
    "title": "What is AI?",
    "diagram": null,
    "check": "I can say what AI is.",
    "steps": [
      {
        "label": "STEP 08.1",
        "type": "STEP",
        "show": "AI: computers doing tasks that need intelligence",
        "say": "AI అంటే సాధారణంగా human intelligence కావాల్సిన పనులను computer చేయడం."
      },
      {
        "label": "STEP 08.2",
        "type": "STEP",
        "show": "Example: turning speech into text",
        "say": "ఉదాహరణకి, మనం మాట్లాడిన మాటని text గా మార్చడం."
      },
      {
        "label": "STEP 08.3",
        "type": "STEP",
        "show": "Example: suggesting the next video",
        "say": "మరో ఉదాహరణ, తర్వాత ఏ video చూడాలో suggest చేయడం."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "AI అంటే సాధారణంగా human intelligence కావాల్సిన పనులను computer చేయడం.",
      "ఉదాహరణకి, మనం మాట్లాడిన మాటని text గా మార్చడం.",
      "మరో ఉదాహరణ, తర్వాత ఏ video చూడాలో suggest చేయడం."
    ]
  },
  {
    "id": "s09",
    "sceneNo": 9,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "EXPLAIN",
    "title": "AI is not human",
    "diagram": null,
    "check": "I know AI finds patterns and can be wrong.",
    "steps": [
      {
        "label": "STEP 09.1",
        "type": "STEP",
        "show": "AI does not think like a human",
        "say": "AI ఎప్పటికీ మనిషిలా ఆలోచించదు."
      },
      {
        "label": "STEP 09.2",
        "type": "STEP",
        "show": "It finds patterns in data",
        "say": "అది కేవలం data లోని patterns ని మాత్రమే కనుక్కుంటుంది."
      },
      {
        "label": "STEP 09.3",
        "type": "STEP",
        "show": "It can be wrong, even when sure",
        "say": "అది చాలా confident గా వినిపించినా కూడా తప్పు చెప్పొచ్చు."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "AI ఎప్పటికీ మనిషిలా ఆలోచించదు.",
      "అది కేవలం data లోని patterns ని మాత్రమే కనుక్కుంటుంది.",
      "అది చాలా confident గా వినిపించినా కూడా తప్పు చెప్పొచ్చు."
    ]
  },
  {
    "id": "s10",
    "sceneNo": 10,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "EXPLAIN",
    "title": "Data and patterns",
    "diagram": null,
    "check": "I can explain data and a pattern.",
    "steps": [
      {
        "label": "STEP 10.1",
        "type": "STEP",
        "show": "Data: information, like photos or messages",
        "say": "Data అంటే photos లేదా messages లాంటి సమాచారం."
      },
      {
        "label": "STEP 10.2",
        "type": "STEP",
        "show": "A pattern: something that repeats",
        "say": "Pattern అంటే మళ్లీ మళ్లీ కనిపించే ఒక పోలిక."
      },
      {
        "label": "STEP 10.3",
        "type": "STEP",
        "show": "Example: win a prize often appears in spam",
        "say": "ఉదాహరణకి, win a prize అనే మాటలు spam messages లో తరచూ కనిపిస్తాయి."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "Data అంటే photos లేదా messages లాంటి సమాచారం.",
      "Pattern అంటే మళ్లీ మళ్లీ కనిపించే ఒక పోలిక.",
      "ఉదాహరణకి, win a prize అనే మాటలు spam messages లో తరచూ కనిపిస్తాయి."
    ]
  },
  {
    "id": "s11",
    "sceneNo": 11,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "EXPLAIN",
    "title": "Everyday examples (1)",
    "diagram": null,
    "check": "I can name three everyday uses of AI.",
    "steps": [
      {
        "label": "STEP 11.1",
        "type": "STEP",
        "show": "Maps estimate travel time",
        "say": "Maps ప్రయాణానికి ఎంత time పడుతుందో అంచనా వేస్తాయి."
      },
      {
        "label": "STEP 11.2",
        "type": "STEP",
        "show": "Video apps suggest what to watch",
        "say": "Video apps తర్వాత ఏం చూడాలో suggest చేస్తాయి."
      },
      {
        "label": "STEP 11.3",
        "type": "STEP",
        "show": "Phones turn speech into text",
        "say": "Phones మీ మాటని text గా మారుస్తాయి."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "Maps ప్రయాణానికి ఎంత time పడుతుందో అంచనా వేస్తాయి.",
      "Video apps తర్వాత ఏం చూడాలో suggest చేస్తాయి.",
      "Phones మీ మాటని text గా మారుస్తాయి."
    ]
  },
  {
    "id": "s12",
    "sceneNo": 12,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "EXPLAIN",
    "title": "Everyday examples (2)",
    "diagram": null,
    "check": "I can name three more uses of AI.",
    "steps": [
      {
        "label": "STEP 12.1",
        "type": "STEP",
        "show": "Email apps filter spam",
        "say": "Email apps చెత్త spam messages ని పక్కన వేరు చేస్తాయి."
      },
      {
        "label": "STEP 12.2",
        "type": "STEP",
        "show": "Translation apps change languages",
        "say": "Translation apps ఒక language లోని text ని ఇంకో language లోకి మారుస్తాయి."
      },
      {
        "label": "STEP 12.3",
        "type": "STEP",
        "show": "Many phones unlock with your face",
        "say": "చాలా phones మీ face ని చూసి unlock అవుతాయి."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "Email apps చెత్త spam messages ని పక్కన వేరు చేస్తాయి.",
      "Translation apps ఒక language లోని text ని ఇంకో language లోకి మారుస్తాయి.",
      "చాలా phones మీ face ని చూసి unlock అవుతాయి."
    ]
  },
  {
    "id": "s13",
    "sceneNo": 13,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "EXPLAIN",
    "title": "AI is many tools",
    "diagram": null,
    "check": "I know AI means many different tools.",
    "steps": [
      {
        "label": "STEP 13.1",
        "type": "STEP",
        "show": "AI is not one single thing",
        "say": "AI అనేది ఏదో ఒకే ఒక్క tool కాదు."
      },
      {
        "label": "STEP 13.2",
        "type": "STEP",
        "show": "A spam filter and a chatbot are different",
        "say": "Spam filter మరియు chatbot రెండూ పూర్తిగా వేర్వేరు tools."
      },
      {
        "label": "STEP 13.3",
        "type": "STEP",
        "show": "Both are called AI",
        "say": "కానీ రెండింటినీ AI అనే పిలుస్తారు. Companies exact గా లోపల ఎలా చేస్తాయో బయటకు చెప్పవు, కాబట్టి ఇవి typical uses."
      }
    ],
    "accent": "#0F766E",
    "estSec": 29,
    "lines": [
      "AI అనేది ఏదో ఒకే ఒక్క tool కాదు.",
      "Spam filter మరియు chatbot రెండూ పూర్తిగా వేర్వేరు tools.",
      "కానీ రెండింటినీ AI అనే పిలుస్తారు. Companies exact గా లోపల ఎలా చేస్తాయో బయటకు చెప్పవు, కాబట్టి ఇవి typical uses."
    ]
  },
  {
    "id": "s14",
    "sceneNo": 14,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "TRY IT",
    "title": "Try it: another app",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 14.1",
        "type": "QUESTION",
        "show": "Name one more app that may use AI",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, AI వాడే అవకాశం ఉన్న ఇంకో app పేరు చెప్పండి."
      },
      {
        "label": "ANSWER 14.2",
        "type": "ANSWER",
        "show": "For example: a bank app that flags unusual payments.",
        "say": "ఉదాహరణకి, అనుమానాస్పదమైన unusual payments ని గుర్తించి flag చేసే bank app."
      }
    ],
    "accent": "#0F766E",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, AI వాడే అవకాశం ఉన్న ఇంకో app పేరు చెప్పండి.",
      "ఉదాహరణకి, అనుమానాస్పదమైన unusual payments ని గుర్తించి flag చేసే bank app."
    ]
  },
  {
    "id": "s15",
    "sceneNo": 15,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "TRY IT",
    "title": "Try it: calculator",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 15.1",
        "type": "QUESTION",
        "show": "Is a calculator app AI?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Calculator app AI నా?"
      },
      {
        "label": "ANSWER 15.2",
        "type": "ANSWER",
        "show": "No. It follows fixed, exact steps.",
        "say": "Answer: కాదు. ఎందుకంటే calculator కేవలం fixed, exact steps మాత్రమే follow చేస్తుంది."
      }
    ],
    "accent": "#0F766E",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Calculator app AI నా?",
      "Answer: కాదు. ఎందుకంటే calculator కేవలం fixed, exact steps మాత్రమే follow చేస్తుంది."
    ]
  },
  {
    "id": "s16",
    "sceneNo": 16,
    "chapter": "Chapter 2 - Idea 1: What AI means",
    "kind": "RECAP",
    "title": "Recap: AI",
    "diagram": null,
    "check": "I can explain AI in one sentence.",
    "steps": [
      {
        "label": "STEP 16.1",
        "type": "STEP",
        "show": "AI: computers doing human-like tasks",
        "say": "Recap: AI అంటే human intelligence కావాల్సిన పనులను computer చేయడం. అది patterns కనుక్కుంటుంది, కానీ తప్పు కూడా చెప్పొచ్చు."
      }
    ],
    "accent": "#0F766E",
    "estSec": 13,
    "lines": [
      "Recap: AI అంటే human intelligence కావాల్సిన పనులను computer చేయడం. అది patterns కనుక్కుంటుంది, కానీ తప్పు కూడా చెప్పొచ్చు."
    ]
  },
  {
    "id": "s17",
    "sceneNo": 17,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "EXPLAIN",
    "title": "Why: spam",
    "diagram": null,
    "check": "I know why learning can help.",
    "steps": [
      {
        "label": "STEP 17.1",
        "type": "STEP",
        "show": "Spam messages come in many kinds",
        "say": "Spam messages చాలా రకరకాలుగా వస్తాయి."
      },
      {
        "label": "STEP 17.2",
        "type": "STEP",
        "show": "Writing a rule for each is very hard",
        "say": "ప్రతి ఒక్క రకానికీ మనం ఒక rule రాయడం చాలా కష్టం."
      },
      {
        "label": "STEP 17.3",
        "type": "STEP",
        "show": "Can the computer learn the pattern instead?",
        "say": "దానికి బదులుగా computer తనంతట తానుగా ఆ pattern నేర్చుకోగలదా?"
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Spam messages చాలా రకరకాలుగా వస్తాయి.",
      "ప్రతి ఒక్క రకానికీ మనం ఒక rule రాయడం చాలా కష్టం.",
      "దానికి బదులుగా computer తనంతట తానుగా ఆ pattern నేర్చుకోగలదా?"
    ]
  },
  {
    "id": "s18",
    "sceneNo": 18,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "EXPLAIN",
    "title": "Three words",
    "diagram": "three_words",
    "check": "I can define data, example and model.",
    "steps": [
      {
        "label": "STEP 18.1",
        "type": "STEP",
        "show": "Data: the information we give",
        "say": "Data అంటే మనం computer కి ఇచ్చే information."
      },
      {
        "label": "STEP 18.2",
        "type": "STEP",
        "show": "Example: one sample with its answer",
        "say": "Example అంటే ఒక sample, దాంతో పాటు దాని సరైన answer."
      },
      {
        "label": "STEP 18.3",
        "type": "STEP",
        "show": "Model: what the computer learned",
        "say": "Model అంటే ఆ examples నుండి computer నేర్చుకున్న జ్ఞానం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Data అంటే మనం computer కి ఇచ్చే information.",
      "Example అంటే ఒక sample, దాంతో పాటు దాని సరైన answer.",
      "Model అంటే ఆ examples నుండి computer నేర్చుకున్న జ్ఞానం."
    ]
  },
  {
    "id": "s19",
    "sceneNo": 19,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "PICTURE",
    "title": "The rules way",
    "diagram": "rules_way",
    "check": "I can describe the rules way.",
    "steps": [
      {
        "label": "STEP 19.1",
        "type": "STEP",
        "show": "Rules way: data + rules give answers",
        "say": "Rules way లో మనం data మరియు rules ఇస్తే, computer answers ఇస్తుంది."
      },
      {
        "label": "STEP 19.2",
        "type": "STEP",
        "show": "A person writes every rule",
        "say": "ఇక్కడ ప్రతి rule ని ఒక మనిషి రాయాలి."
      },
      {
        "label": "STEP 19.3",
        "type": "STEP",
        "show": "Good when the task is clear and exact",
        "say": "Task clear గా, exact గా ఉన్నప్పుడు ఈ పద్ధతి బాగా పనిచేస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Rules way లో మనం data మరియు rules ఇస్తే, computer answers ఇస్తుంది.",
      "ఇక్కడ ప్రతి rule ని ఒక మనిషి రాయాలి.",
      "Task clear గా, exact గా ఉన్నప్పుడు ఈ పద్ధతి బాగా పనిచేస్తుంది."
    ]
  },
  {
    "id": "s20",
    "sceneNo": 20,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "EXPLAIN",
    "title": "A rules example: PIN check",
    "diagram": null,
    "check": "I can follow a simple rule.",
    "steps": [
      {
        "label": "STEP 20.1",
        "type": "STEP",
        "show": "Rule: a PIN has four digits",
        "say": "ఒక rule తీసుకుందాం: PIN లో ఖచ్చితంగా four digits ఉండాలి."
      },
      {
        "label": "STEP 20.2",
        "type": "STEP",
        "show": "The program counts the digits",
        "say": "Program మీరు type చేసిన digits ని లెక్కిస్తుంది."
      },
      {
        "label": "STEP 20.3",
        "type": "STEP",
        "show": "Four digits: accept. Otherwise: reject",
        "say": "Four digits ఉంటే accept చేస్తుంది, లేకపోతే reject చేస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఒక rule తీసుకుందాం: PIN లో ఖచ్చితంగా four digits ఉండాలి.",
      "Program మీరు type చేసిన digits ని లెక్కిస్తుంది.",
      "Four digits ఉంటే accept చేస్తుంది, లేకపోతే reject చేస్తుంది."
    ]
  },
  {
    "id": "s21",
    "sceneNo": 21,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "PICTURE",
    "title": "The learning way",
    "diagram": "learning_way",
    "check": "I can describe the learning way.",
    "steps": [
      {
        "label": "STEP 21.1",
        "type": "STEP",
        "show": "Learning way: data + answers give rules",
        "say": "Learning way లో మనం data మరియు answers ఇస్తే, computer తన rules ని తానే కనుక్కుంటుంది."
      },
      {
        "label": "STEP 21.2",
        "type": "STEP",
        "show": "The computer finds the rules itself",
        "say": "అంటే rules ని మనుషులు రాయరు, computer ఏ తయారు చేస్తుంది."
      },
      {
        "label": "STEP 21.3",
        "type": "STEP",
        "show": "Those learned rules are the model",
        "say": "Computer అలా నేర్చుకున్న rules నే మనం model అంటాం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Learning way లో మనం data మరియు answers ఇస్తే, computer తన rules ని తానే కనుక్కుంటుంది.",
      "అంటే rules ని మనుషులు రాయరు, computer ఏ తయారు చేస్తుంది.",
      "Computer అలా నేర్చుకున్న rules నే మనం model అంటాం."
    ]
  },
  {
    "id": "s22",
    "sceneNo": 22,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "EXPLAIN",
    "title": "A learning example: the examples",
    "diagram": "spam_examples",
    "check": "I can read labelled examples.",
    "steps": [
      {
        "label": "STEP 22.1",
        "type": "STEP",
        "show": "Example 1: win a free prize: spam",
        "say": "Example one: win a free prize — ఇది spam."
      },
      {
        "label": "STEP 22.2",
        "type": "STEP",
        "show": "Example 2: lunch at one: not spam",
        "say": "Example two: lunch at one — ఇది not spam."
      },
      {
        "label": "STEP 22.3",
        "type": "STEP",
        "show": "Example 3: free offer, click now: spam",
        "say": "Example three: free offer, click now — ఇది కూడా spam."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Example one: win a free prize — ఇది spam.",
      "Example two: lunch at one — ఇది not spam.",
      "Example three: free offer, click now — ఇది కూడా spam."
    ]
  },
  {
    "id": "s23",
    "sceneNo": 23,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "EXPLAIN",
    "title": "What the computer notices",
    "diagram": null,
    "check": "I know what a model contains.",
    "steps": [
      {
        "label": "STEP 23.1",
        "type": "STEP",
        "show": "Words like free and prize appear in spam",
        "say": "Free మరియు prize లాంటి words ఎక్కువగా spam లో కనిపిస్తాయని computer గమనిస్తుంది."
      },
      {
        "label": "STEP 23.2",
        "type": "STEP",
        "show": "Words like lunch appear in normal messages",
        "say": "అలాగే lunch లాంటి words సాధారణ normal messages లో కనిపిస్తాయని చూస్తుంది."
      },
      {
        "label": "STEP 23.3",
        "type": "STEP",
        "show": "These noticed patterns are the model",
        "say": "Computer గమనించిన ఈ patterns అన్నీ కలిసి ఒక model అవుతాయి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Free మరియు prize లాంటి words ఎక్కువగా spam లో కనిపిస్తాయని computer గమనిస్తుంది.",
      "అలాగే lunch లాంటి words సాధారణ normal messages లో కనిపిస్తాయని చూస్తుంది.",
      "Computer గమనించిన ఈ patterns అన్నీ కలిసి ఒక model అవుతాయి."
    ]
  },
  {
    "id": "s24",
    "sceneNo": 24,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "EXPLAIN",
    "title": "Judging a new message",
    "diagram": "spam_predict",
    "check": "I can follow how a model judges a message.",
    "steps": [
      {
        "label": "STEP 24.1",
        "type": "STEP",
        "show": "New message: claim your prize now",
        "say": "ఇప్పుడు ఒక కొత్త message వచ్చింది అనుకోండి: claim your prize now."
      },
      {
        "label": "STEP 24.2",
        "type": "STEP",
        "show": "The model sees the word prize",
        "say": "Model కి అందులో ఇంతకుముందు spam లో చూసిన prize అనే word కనిపిస్తుంది."
      },
      {
        "label": "STEP 24.3",
        "type": "STEP",
        "show": "It predicts: probably spam",
        "say": "అందుకే అది వెంటనే predict చేస్తుంది: ఇది బహుశా spam కావచ్చు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఇప్పుడు ఒక కొత్త message వచ్చింది అనుకోండి: claim your prize now.",
      "Model కి అందులో ఇంతకుముందు spam లో చూసిన prize అనే word కనిపిస్తుంది.",
      "అందుకే అది వెంటనే predict చేస్తుంది: ఇది బహుశా spam కావచ్చు."
    ]
  },
  {
    "id": "s25",
    "sceneNo": 25,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "EXPLAIN",
    "title": "Which way is better?",
    "diagram": null,
    "check": "I know when to use rules and when to use learning.",
    "steps": [
      {
        "label": "STEP 25.1",
        "type": "STEP",
        "show": "Neither is always better",
        "say": "ఈ రెండింటిలో ఏదీ ఎల్లప్పుడూ better కాదు."
      },
      {
        "label": "STEP 25.2",
        "type": "STEP",
        "show": "Rules: clear, exact tasks",
        "say": "Clear గా, exact గా ఉన్న tasks కి ఎప్పుడూ rules వాడటమే best."
      },
      {
        "label": "STEP 25.3",
        "type": "STEP",
        "show": "Learning: fuzzy tasks with many patterns",
        "say": "కానీ spam లాగా చాలా patterns ఉండి, స్పష్టంగా చెప్పలేని tasks కి learning best."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఈ రెండింటిలో ఏదీ ఎల్లప్పుడూ better కాదు.",
      "Clear గా, exact గా ఉన్న tasks కి ఎప్పుడూ rules వాడటమే best.",
      "కానీ spam లాగా చాలా patterns ఉండి, స్పష్టంగా చెప్పలేని tasks కి learning best."
    ]
  },
  {
    "id": "s26",
    "sceneNo": 26,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "EXPLAIN",
    "title": "Learning needs good examples",
    "diagram": null,
    "check": "I know examples decide the quality.",
    "steps": [
      {
        "label": "STEP 26.1",
        "type": "STEP",
        "show": "Learning depends on its examples",
        "say": "Learning ఎంత బాగా పనిచేస్తుందనేది మనం ఇచ్చే examples మీద ఆధారపడి ఉంటుంది."
      },
      {
        "label": "STEP 26.2",
        "type": "STEP",
        "show": "Poor examples give poor answers",
        "say": "Examples బాగాలేకపోతే, వచ్చే answers కూడా సరిగ్గా ఉండవు."
      },
      {
        "label": "STEP 26.3",
        "type": "STEP",
        "show": "Few examples give weak results",
        "say": "Examples మరీ తక్కువగా ఉంటే results చాలా weak గా వస్తాయి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Learning ఎంత బాగా పనిచేస్తుందనేది మనం ఇచ్చే examples మీద ఆధారపడి ఉంటుంది.",
      "Examples బాగాలేకపోతే, వచ్చే answers కూడా సరిగ్గా ఉండవు.",
      "Examples మరీ తక్కువగా ఉంటే results చాలా weak గా వస్తాయి."
    ]
  },
  {
    "id": "s27",
    "sceneNo": 27,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "TRY IT",
    "title": "Try it: PIN check",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 27.1",
        "type": "QUESTION",
        "show": "Rules or learning? Check a PIN has four digits.",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. PIN లో four digits ఉన్నాయా check చేయడానికి rules వాడాలా, learning వాడాలా?"
      },
      {
        "label": "ANSWER 27.2",
        "type": "ANSWER",
        "show": "Rules: the task is clear and exact.",
        "say": "Answer: Rules, ఎందుకంటే ఈ task చాలా clear గా, exact గా ఉంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. PIN లో four digits ఉన్నాయా check చేయడానికి rules వాడాలా, learning వాడాలా?",
      "Answer: Rules, ఎందుకంటే ఈ task చాలా clear గా, exact గా ఉంది."
    ]
  },
  {
    "id": "s28",
    "sceneNo": 28,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "TRY IT",
    "title": "Try it: cat photo",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 28.1",
        "type": "QUESTION",
        "show": "Rules or learning? Recognise a cat in a photo.",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Photo లో cat ని గుర్తుపట్టడానికి rules వాడాలా, learning వాడాలా?"
      },
      {
        "label": "ANSWER 28.2",
        "type": "ANSWER",
        "show": "Learning: too many patterns for exact rules.",
        "say": "Answer: Learning, ఎందుకంటే exact rules రాయడానికి ఇందులో patterns చాలా ఎక్కువ."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Photo లో cat ని గుర్తుపట్టడానికి rules వాడాలా, learning వాడాలా?",
      "Answer: Learning, ఎందుకంటే exact rules రాయడానికి ఇందులో patterns చాలా ఎక్కువ."
    ]
  },
  {
    "id": "s29",
    "sceneNo": 29,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "TRY IT",
    "title": "Try it: temperature",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 29.1",
        "type": "QUESTION",
        "show": "Rules or learning? Convert Celsius to Fahrenheit.",
        "say": "ఇంకో question. ఇక్కడ pause చేసి చెప్పండి. Celsius ని Fahrenheit కి మార్చడానికి rules వాడాలా, learning వాడాలా?"
      },
      {
        "label": "ANSWER 29.2",
        "type": "ANSWER",
        "show": "Rules: it is a fixed formula.",
        "say": "Answer: Rules, ఎందుకంటే అది ఒక fixed formula."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "ఇంకో question. ఇక్కడ pause చేసి చెప్పండి. Celsius ని Fahrenheit కి మార్చడానికి rules వాడాలా, learning వాడాలా?",
      "Answer: Rules, ఎందుకంటే అది ఒక fixed formula."
    ]
  },
  {
    "id": "s30",
    "sceneNo": 30,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "TRY IT",
    "title": "Try it: songs",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 30.1",
        "type": "QUESTION",
        "show": "Rules or learning? Recommend songs you may like.",
        "say": "Last question. ఇక్కడ pause చేసి చెప్పండి. మీకు నచ్చే songs ని recommend చేయడానికి rules వాడాలా, learning వాడాలా?"
      },
      {
        "label": "ANSWER 30.2",
        "type": "ANSWER",
        "show": "Learning: many patterns in what people like.",
        "say": "Answer: Learning, ఎందుకంటే మనుషుల ఇష్టాల్లో చాలా patterns ఉంటాయి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Last question. ఇక్కడ pause చేసి చెప్పండి. మీకు నచ్చే songs ని recommend చేయడానికి rules వాడాలా, learning వాడాలా?",
      "Answer: Learning, ఎందుకంటే మనుషుల ఇష్టాల్లో చాలా patterns ఉంటాయి."
    ]
  },
  {
    "id": "s31",
    "sceneNo": 31,
    "chapter": "Chapter 3 - Idea 2: Rules versus learning",
    "kind": "RECAP",
    "title": "Recap: rules and learning",
    "diagram": null,
    "check": "I can explain rules versus learning.",
    "steps": [
      {
        "label": "STEP 31.1",
        "type": "STEP",
        "show": "Rules: you write. Learning: examples teach.",
        "say": "Recap: Rules పద్ధతిలో మనుషులే rules రాస్తారు, learning పద్ధతిలో examples నుండి computer ఏ rules నేర్చుకుంటుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 13,
    "lines": [
      "Recap: Rules పద్ధతిలో మనుషులే rules రాస్తారు, learning పద్ధతిలో examples నుండి computer ఏ rules నేర్చుకుంటుంది."
    ]
  },
  {
    "id": "s32",
    "sceneNo": 32,
    "chapter": "Chapter 4 - Idea 3: Machine learning",
    "kind": "EXPLAIN",
    "title": "What is machine learning?",
    "diagram": null,
    "check": "I can say what machine learning is.",
    "steps": [
      {
        "label": "STEP 32.1",
        "type": "STEP",
        "show": "Machine learning: learning patterns from examples",
        "say": "Machine learning అంటే examples నుండి patterns నేర్చుకోవడం."
      },
      {
        "label": "STEP 32.2",
        "type": "STEP",
        "show": "No one writes every rule",
        "say": "ఇందులో ప్రతి rule ని ఎవరూ చేత్తో రాయరు."
      },
      {
        "label": "STEP 32.3",
        "type": "STEP",
        "show": "More good examples usually help",
        "say": "ఎక్కువ మంచి examples ఇస్తే సాధారణంగా మరింత బాగా పనిచేస్తుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Machine learning అంటే examples నుండి patterns నేర్చుకోవడం.",
      "ఇందులో ప్రతి rule ని ఎవరూ చేత్తో రాయరు.",
      "ఎక్కువ మంచి examples ఇస్తే సాధారణంగా మరింత బాగా పనిచేస్తుంది."
    ]
  },
  {
    "id": "s33",
    "sceneNo": 33,
    "chapter": "Chapter 4 - Idea 3: Machine learning",
    "kind": "EXPLAIN",
    "title": "Training and prediction",
    "diagram": "train_pred",
    "check": "I know training and prediction.",
    "steps": [
      {
        "label": "STEP 33.1",
        "type": "STEP",
        "show": "Training: learning from examples",
        "say": "Training అంటే పాత examples నుండి model నేర్చుకునే దశ."
      },
      {
        "label": "STEP 33.2",
        "type": "STEP",
        "show": "Prediction: judging new data",
        "say": "Prediction అంటే కొత్త data వచ్చినప్పుడు ఆ model ఇచ్చే answer."
      },
      {
        "label": "STEP 33.3",
        "type": "STEP",
        "show": "A prediction can be wrong",
        "say": "గుర్తుంచుకోండి, prediction ఎప్పుడూ తప్పు కూడా కావచ్చు."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Training అంటే పాత examples నుండి model నేర్చుకునే దశ.",
      "Prediction అంటే కొత్త data వచ్చినప్పుడు ఆ model ఇచ్చే answer.",
      "గుర్తుంచుకోండి, prediction ఎప్పుడూ తప్పు కూడా కావచ్చు."
    ]
  },
  {
    "id": "s34",
    "sceneNo": 34,
    "chapter": "Chapter 4 - Idea 3: Machine learning",
    "kind": "EXPLAIN",
    "title": "A picture: studying for an exam",
    "diagram": null,
    "check": "I can use the exam picture.",
    "steps": [
      {
        "label": "STEP 34.1",
        "type": "STEP",
        "show": "Training is like studying past papers",
        "say": "Training అనేది పాత exam question papers చదవడం లాంటిది."
      },
      {
        "label": "STEP 34.2",
        "type": "STEP",
        "show": "Prediction is like writing the new exam",
        "say": "Prediction అనేది కొత్త exam రాయడం లాంటిది."
      },
      {
        "label": "STEP 34.3",
        "type": "STEP",
        "show": "But a computer does not understand like you",
        "say": "కానీ computer మీలా విషయాన్ని అర్థం చేసుకోదు, కేవలం patterns మాత్రమే కనుక్కుంటుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "Training అనేది పాత exam question papers చదవడం లాంటిది.",
      "Prediction అనేది కొత్త exam రాయడం లాంటిది.",
      "కానీ computer మీలా విషయాన్ని అర్థం చేసుకోదు, కేవలం patterns మాత్రమే కనుక్కుంటుంది."
    ]
  },
  {
    "id": "s35",
    "sceneNo": 35,
    "chapter": "Chapter 4 - Idea 3: Machine learning",
    "kind": "EXPLAIN",
    "title": "Why more examples help",
    "diagram": null,
    "check": "I know why more varied examples help.",
    "steps": [
      {
        "label": "STEP 35.1",
        "type": "STEP",
        "show": "Seeing 10 cat photos teaches little",
        "say": "కేవలం ten cat photos మాత్రమే చూసిన model కి చాలా తక్కువ తెలుస్తుంది."
      },
      {
        "label": "STEP 35.2",
        "type": "STEP",
        "show": "Seeing 10,000 photos teaches more",
        "say": "అదే ten thousand photos చూస్తే చాలా ఎక్కువ నేర్చుకుంటుంది."
      },
      {
        "label": "STEP 35.3",
        "type": "STEP",
        "show": "The photos must be varied",
        "say": "అయితే ఆ photos అన్నీ ఒకేలా కాకుండా రకరకాలుగా ఉండాలి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "కేవలం ten cat photos మాత్రమే చూసిన model కి చాలా తక్కువ తెలుస్తుంది.",
      "అదే ten thousand photos చూస్తే చాలా ఎక్కువ నేర్చుకుంటుంది.",
      "అయితే ఆ photos అన్నీ ఒకేలా కాకుండా రకరకాలుగా ఉండాలి."
    ]
  },
  {
    "id": "s36",
    "sceneNo": 36,
    "chapter": "Chapter 4 - Idea 3: Machine learning",
    "kind": "EXPLAIN",
    "title": "Where learning goes wrong",
    "diagram": null,
    "check": "I know three ways learning goes wrong.",
    "steps": [
      {
        "label": "STEP 36.1",
        "type": "STEP",
        "show": "Too few examples",
        "say": "మొదటిది: examples చాలా తక్కువగా ఉండటం."
      },
      {
        "label": "STEP 36.2",
        "type": "STEP",
        "show": "Wrong or unfair examples",
        "say": "రెండోది: తప్పు లేదా unfair examples ఇవ్వడం."
      },
      {
        "label": "STEP 36.3",
        "type": "STEP",
        "show": "Examples unlike real life",
        "say": "మూడోది: నిజ జీవితానికి భిన్నంగా ఉన్న examples ఇవ్వడం — ఇవన్నీ model ని తప్పు దారిలో నడిపిస్తాయి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "మొదటిది: examples చాలా తక్కువగా ఉండటం.",
      "రెండోది: తప్పు లేదా unfair examples ఇవ్వడం.",
      "మూడోది: నిజ జీవితానికి భిన్నంగా ఉన్న examples ఇవ్వడం — ఇవన్నీ model ని తప్పు దారిలో నడిపిస్తాయి."
    ]
  },
  {
    "id": "s37",
    "sceneNo": 37,
    "chapter": "Chapter 4 - Idea 3: Machine learning",
    "kind": "TRY IT",
    "title": "Try it: training or prediction",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 37.1",
        "type": "QUESTION",
        "show": "Training or prediction? Judging a new message.",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. కొత్త message ని judge చేయడం training ఆ, prediction ఆ?"
      },
      {
        "label": "ANSWER 37.2",
        "type": "ANSWER",
        "show": "Prediction. Training is learning from examples.",
        "say": "Answer: Prediction. Training అంటే examples నుండి నేర్చుకోవడం."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. కొత్త message ని judge చేయడం training ఆ, prediction ఆ?",
      "Answer: Prediction. Training అంటే examples నుండి నేర్చుకోవడం."
    ]
  },
  {
    "id": "s38",
    "sceneNo": 38,
    "chapter": "Chapter 4 - Idea 3: Machine learning",
    "kind": "TRY IT",
    "title": "Try it: wrong examples",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 38.1",
        "type": "QUESTION",
        "show": "What happens if the examples are wrong?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Examples తప్పుగా ఉంటే ఏమవుతుంది?"
      },
      {
        "label": "ANSWER 38.2",
        "type": "ANSWER",
        "show": "The model learns the wrong pattern.",
        "say": "Answer: Model తప్పు pattern నేర్చుకుంటుంది, అందువల్ల దాని answers కూడా తప్పుగా వస్తాయి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Examples తప్పుగా ఉంటే ఏమవుతుంది?",
      "Answer: Model తప్పు pattern నేర్చుకుంటుంది, అందువల్ల దాని answers కూడా తప్పుగా వస్తాయి."
    ]
  },
  {
    "id": "s39",
    "sceneNo": 39,
    "chapter": "Chapter 4 - Idea 3: Machine learning",
    "kind": "RECAP",
    "title": "Recap: machine learning",
    "diagram": null,
    "check": "I can explain machine learning in one sentence.",
    "steps": [
      {
        "label": "STEP 39.1",
        "type": "STEP",
        "show": "Machine learning: patterns from examples",
        "say": "Recap: machine learning అంటే examples నుండి patterns నేర్చుకోవడం. ముందు training, ఆ తర్వాత prediction."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 13,
    "lines": [
      "Recap: machine learning అంటే examples నుండి patterns నేర్చుకోవడం. ముందు training, ఆ తర్వాత prediction."
    ]
  },
  {
    "id": "s40",
    "sceneNo": 40,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "EXPLAIN",
    "title": "What is deep learning?",
    "diagram": null,
    "check": "I can say what deep learning is.",
    "steps": [
      {
        "label": "STEP 40.1",
        "type": "STEP",
        "show": "Deep learning: machine learning with neural networks",
        "say": "Deep learning అంటే neural networks వాడే ఒక రకమైన machine learning."
      },
      {
        "label": "STEP 40.2",
        "type": "STEP",
        "show": "It is a part of machine learning",
        "say": "కాబట్టి ఇది machine learning లోనే ఒక భాగం."
      },
      {
        "label": "STEP 40.3",
        "type": "STEP",
        "show": "We learn neural networks slowly later",
        "say": "Neural networks గురించి మనం course లో తర్వాత చాలా నెమ్మదిగా నేర్చుకుందాం."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "Deep learning అంటే neural networks వాడే ఒక రకమైన machine learning.",
      "కాబట్టి ఇది machine learning లోనే ఒక భాగం.",
      "Neural networks గురించి మనం course లో తర్వాత చాలా నెమ్మదిగా నేర్చుకుందాం."
    ]
  },
  {
    "id": "s41",
    "sceneNo": 41,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "PICTURE",
    "title": "A neural network picture",
    "diagram": "neural_layers",
    "check": "I can describe a neural network simply.",
    "steps": [
      {
        "label": "STEP 41.1",
        "type": "STEP",
        "show": "A neural network has many small units",
        "say": "Neural network లోపల చాలా చిన్న చిన్న units ఉంటాయి."
      },
      {
        "label": "STEP 41.2",
        "type": "STEP",
        "show": "Units are arranged in layers",
        "say": "ఆ units అన్నీ ఒకదాని తర్వాత ఒకటి layers లాగా అమర్చబడి ఉంటాయి."
      },
      {
        "label": "STEP 41.3",
        "type": "STEP",
        "show": "Each layer passes information on",
        "say": "ప్రతి layer తన దగ్గరున్న information ని తర్వాత layer కి పంపుతుంది."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "Neural network లోపల చాలా చిన్న చిన్న units ఉంటాయి.",
      "ఆ units అన్నీ ఒకదాని తర్వాత ఒకటి layers లాగా అమర్చబడి ఉంటాయి.",
      "ప్రతి layer తన దగ్గరున్న information ని తర్వాత layer కి పంపుతుంది."
    ]
  },
  {
    "id": "s42",
    "sceneNo": 42,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "EXPLAIN",
    "title": "Why deep learning is used",
    "diagram": null,
    "check": "I know where deep learning is used.",
    "steps": [
      {
        "label": "STEP 42.1",
        "type": "STEP",
        "show": "It is good with images, sound and language",
        "say": "Images, sound మరియు language లాంటి వాటిలో deep learning చాలా బాగా పనిచేస్తుంది."
      },
      {
        "label": "STEP 42.2",
        "type": "STEP",
        "show": "It needs very many examples",
        "say": "అయితే దీనికి చాలా ఎక్కువ examples కావాలి."
      },
      {
        "label": "STEP 42.3",
        "type": "STEP",
        "show": "It needs a lot of computing power",
        "say": "అంతేకాకుండా దీనికి చాలా ఎక్కువ computing power కూడా అవసరం."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "Images, sound మరియు language లాంటి వాటిలో deep learning చాలా బాగా పనిచేస్తుంది.",
      "అయితే దీనికి చాలా ఎక్కువ examples కావాలి.",
      "అంతేకాకుండా దీనికి చాలా ఎక్కువ computing power కూడా అవసరం."
    ]
  },
  {
    "id": "s43",
    "sceneNo": 43,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "EXPLAIN",
    "title": "What is generative AI?",
    "diagram": null,
    "check": "I can say what generative AI is.",
    "steps": [
      {
        "label": "STEP 43.1",
        "type": "STEP",
        "show": "Generative AI creates new content",
        "say": "Generative AI కొత్త content ని సృష్టిస్తుంది."
      },
      {
        "label": "STEP 43.2",
        "type": "STEP",
        "show": "Text, pictures, audio or code",
        "say": "ఆ కొత్త content అనేది text, pictures, audio, లేదా code కావచ్చు."
      },
      {
        "label": "STEP 43.3",
        "type": "STEP",
        "show": "A chatbot is an example",
        "say": "మీరు వాడే ఒక chatbot దీనికి మంచి ఉదాహరణ."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "Generative AI కొత్త content ని సృష్టిస్తుంది.",
      "ఆ కొత్త content అనేది text, pictures, audio, లేదా code కావచ్చు.",
      "మీరు వాడే ఒక chatbot దీనికి మంచి ఉదాహరణ."
    ]
  },
  {
    "id": "s44",
    "sceneNo": 44,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "EXPLAIN",
    "title": "What is an LLM?",
    "diagram": null,
    "check": "I can say what an LLM is.",
    "steps": [
      {
        "label": "STEP 44.1",
        "type": "STEP",
        "show": "LLM: a large language model",
        "say": "LLM అంటే large language model."
      },
      {
        "label": "STEP 44.2",
        "type": "STEP",
        "show": "It learns from huge amounts of text",
        "say": "ఇది చాలా పెద్ద మొత్తంలో ఉన్న text నుండి నేర్చుకుంటుంది."
      },
      {
        "label": "STEP 44.3",
        "type": "STEP",
        "show": "It is the engine behind many chatbots",
        "say": "చాలా chatbots వెనుక పనిచేసే అసలైన engine ఇదే."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "LLM అంటే large language model.",
      "ఇది చాలా పెద్ద మొత్తంలో ఉన్న text నుండి నేర్చుకుంటుంది.",
      "చాలా chatbots వెనుక పనిచేసే అసలైన engine ఇదే."
    ]
  },
  {
    "id": "s45",
    "sceneNo": 45,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "EXPLAIN",
    "title": "How a chatbot writes",
    "diagram": null,
    "check": "I can describe how a chatbot writes.",
    "steps": [
      {
        "label": "STEP 45.1",
        "type": "STEP",
        "show": "It reads your question",
        "say": "మొదట chatbot మీరు అడిగిన question ని చదువుతుంది."
      },
      {
        "label": "STEP 45.2",
        "type": "STEP",
        "show": "It writes one small piece at a time",
        "say": "తర్వాత answer ని ఒక్కో చిన్న piece గా రాసుకుంటూ వెళ్తుంది."
      },
      {
        "label": "STEP 45.3",
        "type": "STEP",
        "show": "Each piece comes from learned patterns",
        "say": "ప్రతి ఒక్క చిన్న piece, అది నేర్చుకున్న patterns నుండే వస్తుంది."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "మొదట chatbot మీరు అడిగిన question ని చదువుతుంది.",
      "తర్వాత answer ని ఒక్కో చిన్న piece గా రాసుకుంటూ వెళ్తుంది.",
      "ప్రతి ఒక్క చిన్న piece, అది నేర్చుకున్న patterns నుండే వస్తుంది."
    ]
  },
  {
    "id": "s46",
    "sceneNo": 46,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "PICTURE",
    "title": "The big picture",
    "diagram": "ai_circles",
    "check": "I can draw the three circles.",
    "steps": [
      {
        "label": "STEP 46.1",
        "type": "STEP",
        "show": "AI is the biggest circle",
        "say": "ఈ big picture చూడండి: AI అనేది అన్నిటికంటే పెద్ద circle."
      },
      {
        "label": "STEP 46.2",
        "type": "STEP",
        "show": "Machine learning is inside AI",
        "say": "Machine learning అనేది AI లోపల ఉంటుంది."
      },
      {
        "label": "STEP 46.3",
        "type": "STEP",
        "show": "Deep learning is inside machine learning",
        "say": "Deep learning అనేది machine learning లోపల ఉంటుంది."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "ఈ big picture చూడండి: AI అనేది అన్నిటికంటే పెద్ద circle.",
      "Machine learning అనేది AI లోపల ఉంటుంది.",
      "Deep learning అనేది machine learning లోపల ఉంటుంది."
    ]
  },
  {
    "id": "s47",
    "sceneNo": 47,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "EXPLAIN",
    "title": "Where generative AI sits",
    "diagram": "genai_circles",
    "check": "I know where generative AI fits.",
    "steps": [
      {
        "label": "STEP 47.1",
        "type": "STEP",
        "show": "Generative AI is mostly built with deep learning",
        "say": "Generative AI ని ఎక్కువగా deep learning తోనే తయారు చేస్తారు."
      },
      {
        "label": "STEP 47.2",
        "type": "STEP",
        "show": "So it sits inside the same circles",
        "say": "కాబట్టి అది కూడా అదే circles లోపల కూర్చుంటుంది."
      },
      {
        "label": "STEP 47.3",
        "type": "STEP",
        "show": "Not every AI uses learning",
        "say": "అయితే ప్రతి AI learning నే వాడదు, కొన్ని కేవలం rules తోనే పనిచేస్తాయి."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "Generative AI ని ఎక్కువగా deep learning తోనే తయారు చేస్తారు.",
      "కాబట్టి అది కూడా అదే circles లోపల కూర్చుంటుంది.",
      "అయితే ప్రతి AI learning నే వాడదు, కొన్ని కేవలం rules తోనే పనిచేస్తాయి."
    ]
  },
  {
    "id": "s48",
    "sceneNo": 48,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "EXPLAIN",
    "title": "The limits of chatbots",
    "diagram": null,
    "check": "I know chatbots can be wrong.",
    "steps": [
      {
        "label": "STEP 48.1",
        "type": "STEP",
        "show": "Chatbots can be confidently wrong",
        "say": "Chatbots కొన్నిసార్లు చాలా confident గా తప్పు answers చెప్పొచ్చు."
      },
      {
        "label": "STEP 48.2",
        "type": "STEP",
        "show": "They can make up facts",
        "say": "నిజంలా అనిపించే కొత్త facts ని అవి స్వయంగా కల్పించి కూడా చెప్పగలవు."
      },
      {
        "label": "STEP 48.3",
        "type": "STEP",
        "show": "So we must check their answers",
        "say": "కాబట్టి అవి ఇచ్చిన answers ని మనం తప్పకుండా check చేసుకోవాలి."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "Chatbots కొన్నిసార్లు చాలా confident గా తప్పు answers చెప్పొచ్చు.",
      "నిజంలా అనిపించే కొత్త facts ని అవి స్వయంగా కల్పించి కూడా చెప్పగలవు.",
      "కాబట్టి అవి ఇచ్చిన answers ని మనం తప్పకుండా check చేసుకోవాలి."
    ]
  },
  {
    "id": "s49",
    "sceneNo": 49,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "EXPLAIN",
    "title": "A safe habit with chatbots",
    "diagram": null,
    "check": "I have a safe habit for chatbots.",
    "steps": [
      {
        "label": "STEP 49.1",
        "type": "STEP",
        "show": "Ask: does this make sense?",
        "say": "మొదట మిమ్మల్ని మీరే అడగండి: ఈ answer నిజంగా అర్థవంతంగా ఉందా?"
      },
      {
        "label": "STEP 49.2",
        "type": "STEP",
        "show": "Check important facts in a trusted source",
        "say": "ముఖ్యమైన facts ని ఎప్పుడూ ఒక నమ్మకమైన trusted source లో check చేయండి."
      },
      {
        "label": "STEP 49.3",
        "type": "STEP",
        "show": "Never share passwords or private details",
        "say": "Passwords లేదా మీ private details ని ఎప్పుడూ chatbots తో share చేయకండి."
      }
    ],
    "accent": "#B45309",
    "estSec": 29,
    "lines": [
      "మొదట మిమ్మల్ని మీరే అడగండి: ఈ answer నిజంగా అర్థవంతంగా ఉందా?",
      "ముఖ్యమైన facts ని ఎప్పుడూ ఒక నమ్మకమైన trusted source లో check చేయండి.",
      "Passwords లేదా మీ private details ని ఎప్పుడూ chatbots తో share చేయకండి."
    ]
  },
  {
    "id": "s50",
    "sceneNo": 50,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "TRY IT",
    "title": "Try it: a chatbot",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 50.1",
        "type": "QUESTION",
        "show": "Is a chatbot AI, ML, deep learning, generative AI?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Chatbot అనేది AI నా? ML నా? Deep learning నా? Generative AI నా?"
      },
      {
        "label": "ANSWER 50.2",
        "type": "ANSWER",
        "show": "It is AI and generative AI, usually built with deep learning.",
        "say": "Answer: అది AI మరియు generative AI, సాధారణంగా machine learning లో భాగమైన deep learning తో తయారు చేస్తారు."
      }
    ],
    "accent": "#B45309",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Chatbot అనేది AI నా? ML నా? Deep learning నా? Generative AI నా?",
      "Answer: అది AI మరియు generative AI, సాధారణంగా machine learning లో భాగమైన deep learning తో తయారు చేస్తారు."
    ]
  },
  {
    "id": "s51",
    "sceneNo": 51,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "TRY IT",
    "title": "Try it: a chatbot date",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 51.1",
        "type": "QUESTION",
        "show": "A chatbot gives a date for an exam. What do you do?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Chatbot ఒక exam date చెప్పింది. అప్పుడు మీరు ఏం చేయాలి?"
      },
      {
        "label": "ANSWER 51.2",
        "type": "ANSWER",
        "show": "Check the official website or notice.",
        "say": "Answer: Official website లేదా notice లో check చేయాలి, ఎందుకంటే chatbots తప్పు చెప్పొచ్చు."
      }
    ],
    "accent": "#B45309",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Chatbot ఒక exam date చెప్పింది. అప్పుడు మీరు ఏం చేయాలి?",
      "Answer: Official website లేదా notice లో check చేయాలి, ఎందుకంటే chatbots తప్పు చెప్పొచ్చు."
    ]
  },
  {
    "id": "s52",
    "sceneNo": 52,
    "chapter": "Chapter 5 - Idea 4: Deep learning and generative AI",
    "kind": "RECAP",
    "title": "Recap: the four words",
    "diagram": null,
    "check": "I can explain the four words.",
    "steps": [
      {
        "label": "STEP 52.1",
        "type": "STEP",
        "show": "AI, ML, deep learning, generative AI",
        "say": "Recap: AI అన్నిటికంటే పెద్ద circle, దాని లోపల machine learning మరియు deep learning ఉంటాయి. Generative AI కొత్త content create చేస్తుంది."
      }
    ],
    "accent": "#B45309",
    "estSec": 13,
    "lines": [
      "Recap: AI అన్నిటికంటే పెద్ద circle, దాని లోపల machine learning మరియు deep learning ఉంటాయి. Generative AI కొత్త content create చేస్తుంది."
    ]
  },
  {
    "id": "s53",
    "sceneNo": 53,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "AI is not magic",
    "diagram": null,
    "check": "I know AI is not magic.",
    "steps": [
      {
        "label": "STEP 53.1",
        "type": "STEP",
        "show": "AI is not magic and not a brain",
        "say": "AI అనేది ఏదో magic కాదు, మనిషి brain కూడా కాదు."
      },
      {
        "label": "STEP 53.2",
        "type": "STEP",
        "show": "It finds patterns in examples",
        "say": "అది మనం ఇచ్చిన examples లో patterns కనుక్కుంటుంది."
      },
      {
        "label": "STEP 53.3",
        "type": "STEP",
        "show": "Its quality depends on its examples",
        "say": "దాని quality పూర్తిగా ఆ examples మీదే ఆధారపడి ఉంటుంది."
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "AI అనేది ఏదో magic కాదు, మనిషి brain కూడా కాదు.",
      "అది మనం ఇచ్చిన examples లో patterns కనుక్కుంటుంది.",
      "దాని quality పూర్తిగా ఆ examples మీదే ఆధారపడి ఉంటుంది."
    ]
  },
  {
    "id": "s54",
    "sceneNo": 54,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Three questions for any AI",
    "diagram": "three_questions",
    "check": "I can ask three questions about any AI.",
    "steps": [
      {
        "label": "STEP 54.1",
        "type": "STEP",
        "show": "What is the input?",
        "say": "Question one: Video one లో నేర్చుకున్నట్లు, లోపలికి వెళ్లే input ఏంటి?"
      },
      {
        "label": "STEP 54.2",
        "type": "STEP",
        "show": "What did it learn from?",
        "say": "Question two: ఆ AI ఏ examples నుండి నేర్చుకుంది?"
      },
      {
        "label": "STEP 54.3",
        "type": "STEP",
        "show": "How can it be wrong?",
        "say": "Question three: అది ఏ సందర్భాల్లో తప్పు కావచ్చు?"
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "Question one: Video one లో నేర్చుకున్నట్లు, లోపలికి వెళ్లే input ఏంటి?",
      "Question two: ఆ AI ఏ examples నుండి నేర్చుకుంది?",
      "Question three: అది ఏ సందర్భాల్లో తప్పు కావచ్చు?"
    ]
  },
  {
    "id": "s55",
    "sceneNo": 55,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "TRY IT",
    "title": "Try it: the three questions",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 55.1",
        "type": "QUESTION",
        "show": "Use the three questions on a spam filter",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, spam filter మీద ఆ three questions అడిగి చూడండి."
      },
      {
        "label": "ANSWER 55.2",
        "type": "ANSWER",
        "show": "Input: a message. Learned from: labelled messages. Wrong: new tricks.",
        "say": "Input: ఒక message. Learned from: spam, not spam అని mark చేసిన చాలా messages. Wrong: ఇంతకుముందు చూడని కొత్త tricks వస్తే తప్పు చెప్పొచ్చు."
      }
    ],
    "accent": "#15803D",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, spam filter మీద ఆ three questions అడిగి చూడండి.",
      "Input: ఒక message. Learned from: spam, not spam అని mark చేసిన చాలా messages. Wrong: ఇంతకుముందు చూడని కొత్త tricks వస్తే తప్పు చెప్పొచ్చు."
    ]
  },
  {
    "id": "s56",
    "sceneNo": 56,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "What this means for you",
    "diagram": null,
    "check": "I know where the course is going.",
    "steps": [
      {
        "label": "STEP 56.1",
        "type": "STEP",
        "show": "You will learn to build AI, not only use it",
        "say": "మీరు AI ని కేవలం వాడడమే కాదు, స్వయంగా build చేయడం నేర్చుకుంటారు."
      },
      {
        "label": "STEP 56.2",
        "type": "STEP",
        "show": "You will test it carefully",
        "say": "తర్వాత దాన్ని చాలా జాగ్రత్తగా test చేస్తారు."
      },
      {
        "label": "STEP 56.3",
        "type": "STEP",
        "show": "Testing is an important skill",
        "say": "Testing అనేది చాలా important skill."
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "మీరు AI ని కేవలం వాడడమే కాదు, స్వయంగా build చేయడం నేర్చుకుంటారు.",
      "తర్వాత దాన్ని చాలా జాగ్రత్తగా test చేస్తారు.",
      "Testing అనేది చాలా important skill."
    ]
  },
  {
    "id": "s57",
    "sceneNo": 57,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "How to review this video",
    "diagram": null,
    "check": "I know when to review.",
    "steps": [
      {
        "label": "STEP 57.1",
        "type": "STEP",
        "show": "Review after 1 day",
        "say": "ఈ video ని one day తర్వాత ఒకసారి review చేయండి."
      },
      {
        "label": "STEP 57.2",
        "type": "STEP",
        "show": "Review again after 1 week",
        "say": "మళ్లీ one week తర్వాత ఇంకోసారి review చేయండి."
      },
      {
        "label": "STEP 57.3",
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
    "id": "s58",
    "sceneNo": 58,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Your next step",
    "diagram": null,
    "check": "I know my next step.",
    "steps": [
      {
        "label": "STEP 58.1",
        "type": "STEP",
        "show": "Next: Video 3: AI jobs and an honest picture",
        "say": "తర్వాత Video three: AI jobs మరియు నిజమైన పరిస్థితి."
      },
      {
        "label": "STEP 58.2",
        "type": "STEP",
        "show": "Do not install anything yet",
        "say": "ఇప్పుడే ఏమీ install చేయకండి."
      },
      {
        "label": "STEP 58.3",
        "type": "STEP",
        "show": "Keep your notebook ready",
        "say": "మీ notebook మాత్రమే ready గా పెట్టుకోండి."
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "తర్వాత Video three: AI jobs మరియు నిజమైన పరిస్థితి.",
      "ఇప్పుడే ఏమీ install చేయకండి.",
      "మీ notebook మాత్రమే ready గా పెట్టుకోండి."
    ]
  },
  {
    "id": "s59",
    "sceneNo": 59,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "RECAP",
    "title": "Final recap",
    "diagram": null,
    "check": "I can explain all four ideas.",
    "steps": [
      {
        "label": "STEP 59.1",
        "type": "STEP",
        "show": "AI, machine learning, deep learning, generative AI",
        "say": "Final recap: ఈ రోజు AI, machine learning, deep learning, generative AI అనే four words నేర్చుకున్నాం."
      },
      {
        "label": "STEP 59.2",
        "type": "STEP",
        "show": "Rules versus learning",
        "say": "Rules లో మనుషులే rules రాస్తారు, learning లో examples నుండి computer నేర్చుకుంటుంది."
      },
      {
        "label": "STEP 59.3",
        "type": "STEP",
        "show": "You control the pace",
        "say": "Learning pace పూర్తిగా మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
      }
    ],
    "accent": "#15803D",
    "estSec": 29,
    "lines": [
      "Final recap: ఈ రోజు AI, machine learning, deep learning, generative AI అనే four words నేర్చుకున్నాం.",
      "Rules లో మనుషులే rules రాస్తారు, learning లో examples నుండి computer నేర్చుకుంటుంది.",
      "Learning pace పూర్తిగా మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
    ]
  },
  {
    "id": "s60",
    "sceneNo": 60,
    "chapter": "Chapter 6 - Putting it together",
    "kind": "EXPLAIN",
    "title": "Next: Video 3",
    "diagram": "next_v3",
    "check": "",
    "steps": [
      {
        "label": "STEP 60.1",
        "type": "STEP",
        "show": "Next Video 3: AI Jobs — Roles, Skills & Honest Picture",
        "say": "తర్వాత Video three లో AI Jobs, roles, companies అడిగే skills, మరియు real projects ఎలా help అవుతాయో నిజాయితీగా చూద్దాం."
      },
      {
        "label": "STEP 60.2",
        "type": "STEP",
        "show": "See you in Video 3 — మళ్ళీ కలుద్దాం!",
        "say": "Video three లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
      }
    ],
    "accent": "#15803D",
    "estSec": 18,
    "lines": [
      "తర్వాత Video three లో AI Jobs, roles, companies అడిగే skills, మరియు real projects ఎలా help అవుతాయో నిజాయితీగా చూద్దాం.",
      "Video three లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
    ]
  }
];
