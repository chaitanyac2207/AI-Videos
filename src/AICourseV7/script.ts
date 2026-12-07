// Auto-generated from scripts/build_script_v7.py
// VIDEO 7 (Pack v4): The terminal: five commands and your project folder (49 Section 7 scenes / 127 steps + Scene 50 teaser = 50 scenes, 129 steps)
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
        "show": "Video 7: The terminal",
        "say": "నమస్కారం! Video seven కి welcome. ఈ రోజు మనం terminal ని step by step నెమ్మదిగా నేర్చుకుందాం."
      },
      {
        "label": "STEP 01.2",
        "type": "STEP",
        "show": "Four ideas: current folder, pwd and ls, mkdir and cd, project folder",
        "say": "ఈ రోజు current folder, చుట్టూ చూడటానికి pwd మరియు ls, folder చేసి లోపలికి వెళ్లడానికి mkdir మరియు cd, మరియు మీ project folder అనే four ideas నేర్చుకుందాం."
      },
      {
        "label": "STEP 01.3",
        "type": "STEP",
        "show": "No Python code today",
        "say": "ఈ రోజు Python code ఏమీ లేదు, కేవలం కొన్ని typed commands మాత్రమే."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "నమస్కారం! Video seven కి welcome. ఈ రోజు మనం terminal ని step by step నెమ్మదిగా నేర్చుకుందాం.",
      "ఈ రోజు current folder, చుట్టూ చూడటానికి pwd మరియు ls, folder చేసి లోపలికి వెళ్లడానికి mkdir మరియు cd, మరియు మీ project folder అనే four ideas నేర్చుకుందాం.",
      "ఈ రోజు Python code ఏమీ లేదు, కేవలం కొన్ని typed commands మాత్రమే."
    ]
  },
  {
    "id": "s02",
    "sceneNo": 2,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "EXPLAIN",
    "title": "Why this video",
    "diagram": null,
    "check": "I know why the terminal matters.",
    "steps": [
      {
        "label": "STEP 02.1",
        "type": "STEP",
        "show": "The terminal is a daily tool",
        "say": "Terminal అనేది మీరు రోజూ వాడే ఒక ముఖ్యమైన tool."
      },
      {
        "label": "STEP 02.2",
        "type": "STEP",
        "show": "It looks strange but is simple",
        "say": "మొదట చూడటానికి కొంచెం వింతగా అనిపించినా, వాడటం చాలా సులువు."
      },
      {
        "label": "STEP 02.3",
        "type": "STEP",
        "show": "Five small commands are enough",
        "say": "మొదలుపెట్టడానికి కేవలం five చిన్న commands నేర్చుకుంటే చాలు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Terminal అనేది మీరు రోజూ వాడే ఒక ముఖ్యమైన tool.",
      "మొదట చూడటానికి కొంచెం వింతగా అనిపించినా, వాడటం చాలా సులువు.",
      "మొదలుపెట్టడానికి కేవలం five చిన్న commands నేర్చుకుంటే చాలు."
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
        "show": "Name the three pieces from Video 6",
        "say": "Video six నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Video six లోని three pieces ఏంటి?"
      },
      {
        "label": "ANSWER 03.2",
        "type": "ANSWER",
        "show": "VS Code, the Python extension, the Python interpreter.",
        "say": "Answer: VS Code, Python extension, మరియు Python interpreter."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Video six నుండి మూడు quick questions తో మొదలుపెడదాం. Question one. ఇక్కడ pause చేసి చెప్పండి. Video six లోని three pieces ఏంటి?",
      "Answer: VS Code, Python extension, మరియు Python interpreter."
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
        "show": "Which keys open the Command Palette?",
        "say": "Question two. ఇక్కడ pause చేసి చెప్పండి. Command Palette ని ఏ keys open చేస్తాయి?"
      },
      {
        "label": "ANSWER 04.2",
        "type": "ANSWER",
        "show": "Ctrl+Shift+P. On a Mac: Shift+Command+P.",
        "say": "Answer: Control Shift P, Mac లో Shift Command P."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question two. ఇక్కడ pause చేసి చెప్పండి. Command Palette ని ఏ keys open చేస్తాయి?",
      "Answer: Control Shift P, Mac లో Shift Command P."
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
        "show": "Who publishes the Python extension?",
        "say": "Question three. ఇక్కడ pause చేసి చెప్పండి. Python extension ని ఎవరు publish చేస్తారు?"
      },
      {
        "label": "ANSWER 05.2",
        "type": "ANSWER",
        "show": "Microsoft.",
        "say": "Answer: Microsoft."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Question three. ఇక్కడ pause చేసి చెప్పండి. Python extension ని ఎవరు publish చేస్తారు?",
      "Answer: Microsoft."
    ]
  },
  {
    "id": "s06",
    "sceneNo": 6,
    "chapter": "Chapter 2 - Idea 1: The current folder",
    "kind": "EXPLAIN",
    "title": "Why: one place at a time",
    "diagram": null,
    "check": "I know what the current folder is.",
    "steps": [
      {
        "label": "STEP 06.1",
        "type": "STEP",
        "show": "The terminal stands in one folder",
        "say": "Terminal ఎప్పుడూ మీ computer లో ఒక folder లో నిలబడి ఉంటుంది."
      },
      {
        "label": "STEP 06.2",
        "type": "STEP",
        "show": "That folder is the current folder",
        "say": "అది నిలబడి ఉన్న folder నే current folder అంటారు."
      },
      {
        "label": "STEP 06.3",
        "type": "STEP",
        "show": "Commands work from that folder",
        "say": "మీరు ఇచ్చే commands అన్నీ ఆ current folder నుండే పని చేస్తాయి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Terminal ఎప్పుడూ మీ computer లో ఒక folder లో నిలబడి ఉంటుంది.",
      "అది నిలబడి ఉన్న folder నే current folder అంటారు.",
      "మీరు ఇచ్చే commands అన్నీ ఆ current folder నుండే పని చేస్తాయి."
    ]
  },
  {
    "id": "s07",
    "sceneNo": 7,
    "chapter": "Chapter 2 - Idea 1: The current folder",
    "kind": "EXPLAIN",
    "title": "A picture: rooms in a house",
    "diagram": null,
    "check": "I can use the rooms picture.",
    "steps": [
      {
        "label": "STEP 07.1",
        "type": "STEP",
        "show": "A house has many rooms",
        "say": "ఒక ఇంట్లో చాలా rooms ఉన్నట్టుగా ఊహించుకోండి."
      },
      {
        "label": "STEP 07.2",
        "type": "STEP",
        "show": "You are standing in one room",
        "say": "మీరు ఒకేసారి వాటిలో ఒకే ఒక్క room లో నిలబడి ఉంటారు."
      },
      {
        "label": "STEP 07.3",
        "type": "STEP",
        "show": "You work with what is in that room",
        "say": "ఆ room లో ఉన్న వస్తువులతోనే మీరు వెంటనే పని చేయగలరు."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "ఒక ఇంట్లో చాలా rooms ఉన్నట్టుగా ఊహించుకోండి.",
      "మీరు ఒకేసారి వాటిలో ఒకే ఒక్క room లో నిలబడి ఉంటారు.",
      "ఆ room లో ఉన్న వస్తువులతోనే మీరు వెంటనే పని చేయగలరు."
    ]
  },
  {
    "id": "s08",
    "sceneNo": 8,
    "chapter": "Chapter 2 - Idea 1: The current folder",
    "kind": "EXPLAIN",
    "title": "The prompt shows where you are",
    "diagram": null,
    "check": "I know what the prompt is.",
    "steps": [
      {
        "label": "STEP 08.1",
        "type": "STEP",
        "show": "The prompt is where you type",
        "say": "Terminal లో మీరు commands type చేసే చోటుని prompt అంటారు."
      },
      {
        "label": "STEP 08.2",
        "type": "STEP",
        "show": "It often shows the folder name",
        "say": "ఆ prompt దగ్గర తరచుగా current folder పేరు కనిపిస్తుంది."
      },
      {
        "label": "STEP 08.3",
        "type": "STEP",
        "show": "The look differs on each system",
        "say": "Windows, Mac మరియు Linux లలో అది కనిపించే తీరు కొంచెం వేరుగా ఉంటుంది."
      }
    ],
    "accent": "#0891B2",
    "estSec": 29,
    "lines": [
      "Terminal లో మీరు commands type చేసే చోటుని prompt అంటారు.",
      "ఆ prompt దగ్గర తరచుగా current folder పేరు కనిపిస్తుంది.",
      "Windows, Mac మరియు Linux లలో అది కనిపించే తీరు కొంచెం వేరుగా ఉంటుంది."
    ]
  },
  {
    "id": "s09",
    "sceneNo": 9,
    "chapter": "Chapter 2 - Idea 1: The current folder",
    "kind": "TRY IT",
    "title": "Try it: current folder",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 09.1",
        "type": "QUESTION",
        "show": "What is the current folder?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Current folder అంటే ఏంటి?"
      },
      {
        "label": "ANSWER 09.2",
        "type": "ANSWER",
        "show": "The folder the terminal is standing in.",
        "say": "Answer: terminal ప్రస్తుతం నిలబడి ఉన్న folder."
      }
    ],
    "accent": "#0891B2",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. Current folder అంటే ఏంటి?",
      "Answer: terminal ప్రస్తుతం నిలబడి ఉన్న folder."
    ]
  },
  {
    "id": "s10",
    "sceneNo": 10,
    "chapter": "Chapter 2 - Idea 1: The current folder",
    "kind": "RECAP",
    "title": "Recap: the current folder",
    "diagram": null,
    "check": "I can explain the current folder.",
    "steps": [
      {
        "label": "STEP 10.1",
        "type": "STEP",
        "show": "The terminal stands in one folder",
        "say": "Recap: Terminal ఎప్పుడూ ఒకే current folder లో నిలబడి ఉంటుంది, మరియు commands అక్కడి నుండే పని చేస్తాయి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 13,
    "lines": [
      "Recap: Terminal ఎప్పుడూ ఒకే current folder లో నిలబడి ఉంటుంది, మరియు commands అక్కడి నుండే పని చేస్తాయి."
    ]
  },
  {
    "id": "s11",
    "sceneNo": 11,
    "chapter": "Chapter 3 - Idea 2: pwd and ls",
    "kind": "EXPLAIN",
    "title": "pwd: where am I?",
    "diagram": null,
    "check": "I can use pwd.",
    "steps": [
      {
        "label": "STEP 11.1",
        "type": "STEP",
        "show": "pwd shows the current folder",
        "say": "P w d అంటే print working directory — మీరు ప్రస్తుతం ఏ folder లో ఉన్నారో ఇది చూపిస్తుంది."
      },
      {
        "label": "STEP 11.2",
        "type": "STEP",
        "show": "Directory is another word for folder",
        "say": "Directory అంటే folder కి ఇంకో పేరు మాత్రమే."
      },
      {
        "label": "STEP 11.3",
        "type": "STEP",
        "show": "Type pwd and press Enter",
        "say": "P w d అని type చేసి Enter నొక్కండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "P w d అంటే print working directory — మీరు ప్రస్తుతం ఏ folder లో ఉన్నారో ఇది చూపిస్తుంది.",
      "Directory అంటే folder కి ఇంకో పేరు మాత్రమే.",
      "P w d అని type చేసి Enter నొక్కండి."
    ]
  },
  {
    "id": "s12",
    "sceneNo": 12,
    "chapter": "Chapter 3 - Idea 2: pwd and ls",
    "kind": "EXPLAIN",
    "title": "ls: what is here?",
    "diagram": null,
    "check": "I can use ls.",
    "steps": [
      {
        "label": "STEP 12.1",
        "type": "STEP",
        "show": "ls lists what is in the folder",
        "say": "L s అంటే list — ప్రస్తుత folder లో ఏమున్నాయో ఇది చూపిస్తుంది."
      },
      {
        "label": "STEP 12.2",
        "type": "STEP",
        "show": "It shows files and folders",
        "say": "లోపల ఉన్న files మరియు folders రెండింటినీ చూపిస్తుంది."
      },
      {
        "label": "STEP 12.3",
        "type": "STEP",
        "show": "Type ls and press Enter",
        "say": "L s అని type చేసి Enter నొక్కండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "L s అంటే list — ప్రస్తుత folder లో ఏమున్నాయో ఇది చూపిస్తుంది.",
      "లోపల ఉన్న files మరియు folders రెండింటినీ చూపిస్తుంది.",
      "L s అని type చేసి Enter నొక్కండి."
    ]
  },
  {
    "id": "s13",
    "sceneNo": 13,
    "chapter": "Chapter 3 - Idea 2: pwd and ls",
    "kind": "EXPLAIN",
    "title": "Reading the output",
    "diagram": null,
    "check": "I can read the output of pwd and ls.",
    "steps": [
      {
        "label": "STEP 13.1",
        "type": "STEP",
        "show": "pwd prints one path",
        "say": "P w d మీ current folder యొక్క పూర్తి address లేదా path ని print చేస్తుంది."
      },
      {
        "label": "STEP 13.2",
        "type": "STEP",
        "show": "ls prints the names inside",
        "say": "L s ఆ folder లోపల ఉన్న పేర్లన్నీ వరుసగా చూపిస్తుంది."
      },
      {
        "label": "STEP 13.3",
        "type": "STEP",
        "show": "An empty folder prints nothing",
        "say": "ఖాళీ folder అయితే l s ఏమీ print చేయదు — Windows PowerShell లో output చిన్న table లా కనిపిస్తుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 29,
    "lines": [
      "P w d మీ current folder యొక్క పూర్తి address లేదా path ని print చేస్తుంది.",
      "L s ఆ folder లోపల ఉన్న పేర్లన్నీ వరుసగా చూపిస్తుంది.",
      "ఖాళీ folder అయితే l s ఏమీ print చేయదు — Windows PowerShell లో output చిన్న table లా కనిపిస్తుంది."
    ]
  },
  {
    "id": "s14",
    "sceneNo": 14,
    "chapter": "Chapter 3 - Idea 2: pwd and ls",
    "kind": "TRY IT",
    "title": "Try it: pwd",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 14.1",
        "type": "QUESTION",
        "show": "Which command shows where you are?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. మీరు ఎక్కడ ఉన్నారో ఏ command చూపిస్తుంది?"
      },
      {
        "label": "ANSWER 14.2",
        "type": "ANSWER",
        "show": "pwd",
        "say": "Answer: p w d."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. మీరు ఎక్కడ ఉన్నారో ఏ command చూపిస్తుంది?",
      "Answer: p w d."
    ]
  },
  {
    "id": "s15",
    "sceneNo": 15,
    "chapter": "Chapter 3 - Idea 2: pwd and ls",
    "kind": "TRY IT",
    "title": "Try it: ls",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 15.1",
        "type": "QUESTION",
        "show": "Which command lists what is in the folder?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Folder లో ఏమున్నాయో ఏ command చూపిస్తుంది?"
      },
      {
        "label": "ANSWER 15.2",
        "type": "ANSWER",
        "show": "ls",
        "say": "Answer: l s."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Folder లో ఏమున్నాయో ఏ command చూపిస్తుంది?",
      "Answer: l s."
    ]
  },
  {
    "id": "s16",
    "sceneNo": 16,
    "chapter": "Chapter 3 - Idea 2: pwd and ls",
    "kind": "RECAP",
    "title": "Recap: pwd and ls",
    "diagram": null,
    "check": "I can explain pwd and ls.",
    "steps": [
      {
        "label": "STEP 16.1",
        "type": "STEP",
        "show": "pwd: where am I. ls: what is here",
        "say": "Recap: p w d అంటే నేను ఎక్కడ ఉన్నాను, మరియు l s అంటే ఇక్కడ ఏమేమి ఉన్నాయి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 13,
    "lines": [
      "Recap: p w d అంటే నేను ఎక్కడ ఉన్నాను, మరియు l s అంటే ఇక్కడ ఏమేమి ఉన్నాయి."
    ]
  },
  {
    "id": "s17",
    "sceneNo": 17,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "EXPLAIN",
    "title": "mkdir: make a folder",
    "diagram": null,
    "check": "I can use mkdir.",
    "steps": [
      {
        "label": "STEP 17.1",
        "type": "STEP",
        "show": "mkdir makes a new folder",
        "say": "M k d i r అంటే make directory — ఇది ఒక కొత్త folder ని తయారు చేస్తుంది."
      },
      {
        "label": "STEP 17.2",
        "type": "STEP",
        "show": "Type mkdir and then the name",
        "say": "M k d i r, space ఇచ్చి కొత్త folder పేరు type చేయండి."
      },
      {
        "label": "STEP 17.3",
        "type": "STEP",
        "show": "Example: mkdir AI-Engineer-Course",
        "say": "ఉదాహరణకి, m k d i r, space, AI hyphen Engineer hyphen Course."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "M k d i r అంటే make directory — ఇది ఒక కొత్త folder ని తయారు చేస్తుంది.",
      "M k d i r, space ఇచ్చి కొత్త folder పేరు type చేయండి.",
      "ఉదాహరణకి, m k d i r, space, AI hyphen Engineer hyphen Course."
    ]
  },
  {
    "id": "s18",
    "sceneNo": 18,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "EXPLAIN",
    "title": "Good folder names",
    "diagram": null,
    "check": "I know how to name a folder.",
    "steps": [
      {
        "label": "STEP 18.1",
        "type": "STEP",
        "show": "Use clear names",
        "say": "Folder కి ఎప్పుడూ సులభంగా అర్థమయ్యే clear పేర్లు పెట్టండి."
      },
      {
        "label": "STEP 18.2",
        "type": "STEP",
        "show": "Use hyphens instead of spaces",
        "say": "పేరు మధ్యలో spaces బదులు hyphens వాడండి."
      },
      {
        "label": "STEP 18.3",
        "type": "STEP",
        "show": "Keep names short and exact",
        "say": "పేర్లు చిన్నగా ఉంచి, ఎప్పుడూ exact గా type చేయండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Folder కి ఎప్పుడూ సులభంగా అర్థమయ్యే clear పేర్లు పెట్టండి.",
      "పేరు మధ్యలో spaces బదులు hyphens వాడండి.",
      "పేర్లు చిన్నగా ఉంచి, ఎప్పుడూ exact గా type చేయండి."
    ]
  },
  {
    "id": "s19",
    "sceneNo": 19,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "EXPLAIN",
    "title": "cd: go into a folder",
    "diagram": null,
    "check": "I can use cd.",
    "steps": [
      {
        "label": "STEP 19.1",
        "type": "STEP",
        "show": "cd moves you into a folder",
        "say": "C d అంటే change directory — ఇది మిమ్మల్ని ఒక folder లోపలికి తీసుకెళ్తుంది."
      },
      {
        "label": "STEP 19.2",
        "type": "STEP",
        "show": "Type cd and then the folder name",
        "say": "C d, space ఇచ్చి ఆ folder పేరు type చేయండి."
      },
      {
        "label": "STEP 19.3",
        "type": "STEP",
        "show": "Then pwd shows the new place",
        "say": "ఆ తర్వాత p w d నొక్కితే మీరు వెళ్లిన కొత్త place కనిపిస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "C d అంటే change directory — ఇది మిమ్మల్ని ఒక folder లోపలికి తీసుకెళ్తుంది.",
      "C d, space ఇచ్చి ఆ folder పేరు type చేయండి.",
      "ఆ తర్వాత p w d నొక్కితే మీరు వెళ్లిన కొత్త place కనిపిస్తుంది."
    ]
  },
  {
    "id": "s20",
    "sceneNo": 20,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "EXPLAIN",
    "title": "cd dot dot: go back up",
    "diagram": null,
    "check": "I can use cd dot dot.",
    "steps": [
      {
        "label": "STEP 20.1",
        "type": "STEP",
        "show": "cd .. moves up one folder",
        "say": "C d, space, dot dot అని type చేస్తే ఒక folder పైకి వెళ్తారు."
      },
      {
        "label": "STEP 20.2",
        "type": "STEP",
        "show": "Dot dot means the folder above",
        "say": "Dot dot అంటే మీరు ఉన్న folder కి పైన ఉన్న parent folder అని అర్థం."
      },
      {
        "label": "STEP 20.3",
        "type": "STEP",
        "show": "Keep the space after cd",
        "say": "C d మరియు ఆ రెండు dots మధ్య తప్పకుండా ఒక space ఉంచండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "C d, space, dot dot అని type చేస్తే ఒక folder పైకి వెళ్తారు.",
      "Dot dot అంటే మీరు ఉన్న folder కి పైన ఉన్న parent folder అని అర్థం.",
      "C d మరియు ఆ రెండు dots మధ్య తప్పకుండా ఒక space ఉంచండి."
    ]
  },
  {
    "id": "s21",
    "sceneNo": 21,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "EXPLAIN",
    "title": "The Tab key helps",
    "diagram": null,
    "check": "I know the Tab key.",
    "steps": [
      {
        "label": "STEP 21.1",
        "type": "STEP",
        "show": "Type the first letters of a name",
        "say": "Folder పేరులోని మొదటి కొన్ని letters మాత్రమే type చేయండి."
      },
      {
        "label": "STEP 21.2",
        "type": "STEP",
        "show": "Press Tab to complete the name",
        "say": "ఆపై Tab key నొక్కితే మిగిలిన పేరు తనంతట తానుగా పూర్తవుతుంది."
      },
      {
        "label": "STEP 21.3",
        "type": "STEP",
        "show": "It saves typing and mistakes",
        "say": "దీనివల్ల typing సమయం ఆదా అవుతుంది మరియు spelling mistakes తగ్గుతాయి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "Folder పేరులోని మొదటి కొన్ని letters మాత్రమే type చేయండి.",
      "ఆపై Tab key నొక్కితే మిగిలిన పేరు తనంతట తానుగా పూర్తవుతుంది.",
      "దీనివల్ల typing సమయం ఆదా అవుతుంది మరియు spelling mistakes తగ్గుతాయి."
    ]
  },
  {
    "id": "s22",
    "sceneNo": 22,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "EXPLAIN",
    "title": "Walk-through (1)",
    "diagram": null,
    "check": "I can follow the first walk-through.",
    "steps": [
      {
        "label": "STEP 22.1",
        "type": "STEP",
        "show": "Type: pwd",
        "say": "మొదట p w d అని type చేయండి — ఉదాహరణకి slash home slash you అని చూపిస్తుంది."
      },
      {
        "label": "STEP 22.2",
        "type": "STEP",
        "show": "Type: mkdir AI-Engineer-Course",
        "say": "తర్వాత m k d i r, space, AI-Engineer-Course అని type చేయండి."
      },
      {
        "label": "STEP 22.3",
        "type": "STEP",
        "show": "Type: ls. You see AI-Engineer-Course",
        "say": "ఇప్పుడు l s నొక్కితే అక్కడ కొత్తగా తయారైన AI-Engineer-Course కనిపిస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "మొదట p w d అని type చేయండి — ఉదాహరణకి slash home slash you అని చూపిస్తుంది.",
      "తర్వాత m k d i r, space, AI-Engineer-Course అని type చేయండి.",
      "ఇప్పుడు l s నొక్కితే అక్కడ కొత్తగా తయారైన AI-Engineer-Course కనిపిస్తుంది."
    ]
  },
  {
    "id": "s23",
    "sceneNo": 23,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "EXPLAIN",
    "title": "Walk-through (2)",
    "diagram": null,
    "check": "I can follow the second walk-through.",
    "steps": [
      {
        "label": "STEP 23.1",
        "type": "STEP",
        "show": "Type: cd AI-Engineer-Course",
        "say": "ఇప్పుడు c d, space, AI-Engineer-Course అని type చేసి లోపలికి వెళ్లండి."
      },
      {
        "label": "STEP 23.2",
        "type": "STEP",
        "show": "Type: pwd. The path grows",
        "say": "మళ్లీ p w d నొక్కితే, ఇప్పుడు path ఇంకా పొడవుగా మారినట్టు కనిపిస్తుంది."
      },
      {
        "label": "STEP 23.3",
        "type": "STEP",
        "show": "Type: mkdir video-07-terminal",
        "say": "అక్కడ m k d i r, space, video zero seven terminal అనే folder తయారు చేయండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "ఇప్పుడు c d, space, AI-Engineer-Course అని type చేసి లోపలికి వెళ్లండి.",
      "మళ్లీ p w d నొక్కితే, ఇప్పుడు path ఇంకా పొడవుగా మారినట్టు కనిపిస్తుంది.",
      "అక్కడ m k d i r, space, video zero seven terminal అనే folder తయారు చేయండి."
    ]
  },
  {
    "id": "s24",
    "sceneNo": 24,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "EXPLAIN",
    "title": "Walk-through (3)",
    "diagram": null,
    "check": "I can follow the third walk-through.",
    "steps": [
      {
        "label": "STEP 24.1",
        "type": "STEP",
        "show": "Type: cd video-07-terminal and pwd",
        "say": "C d video zero seven terminal, ఆపై p w d కొడితే మీరు ఇంకో folder లోపలికి వెళ్లినట్టు కనిపిస్తుంది."
      },
      {
        "label": "STEP 24.2",
        "type": "STEP",
        "show": "Type: cd .. and pwd",
        "say": "తర్వాత c d, space, dot dot మరియు p w d కొడితే తిరిగి ఒక folder పైకి వస్తారు."
      },
      {
        "label": "STEP 24.3",
        "type": "STEP",
        "show": "You can always check with pwd",
        "say": "మీరు ఎక్కడ ఉన్నారో ఎప్పుడైనా p w d తో check చేసుకోవచ్చు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "C d video zero seven terminal, ఆపై p w d కొడితే మీరు ఇంకో folder లోపలికి వెళ్లినట్టు కనిపిస్తుంది.",
      "తర్వాత c d, space, dot dot మరియు p w d కొడితే తిరిగి ఒక folder పైకి వస్తారు.",
      "మీరు ఎక్కడ ఉన్నారో ఎప్పుడైనా p w d తో check చేసుకోవచ్చు."
    ]
  },
  {
    "id": "s25",
    "sceneNo": 25,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "EXPLAIN",
    "title": "Where are we after each command?",
    "diagram": null,
    "check": "I know where I am after each command.",
    "steps": [
      {
        "label": "STEP 25.1",
        "type": "STEP",
        "show": "After mkdir you are in the same folder",
        "say": "M k d i r తర్వాత కూడా మీరు అదే పాత folder లో ఉంటారు."
      },
      {
        "label": "STEP 25.2",
        "type": "STEP",
        "show": "After cd name you are inside it",
        "say": "C d మరియు పేరు కొట్టాక మీరు ఆ కొత్త folder లోపలికి వెళ్తారు."
      },
      {
        "label": "STEP 25.3",
        "type": "STEP",
        "show": "After cd .. you are one folder up",
        "say": "C d dot dot తర్వాత ఒక folder పైకి తిరిగి వస్తారు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 29,
    "lines": [
      "M k d i r తర్వాత కూడా మీరు అదే పాత folder లో ఉంటారు.",
      "C d మరియు పేరు కొట్టాక మీరు ఆ కొత్త folder లోపలికి వెళ్తారు.",
      "C d dot dot తర్వాత ఒక folder పైకి తిరిగి వస్తారు."
    ]
  },
  {
    "id": "s26",
    "sceneNo": 26,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "TRY IT",
    "title": "Try it: make and enter",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 26.1",
        "type": "QUESTION",
        "show": "Commands to make a folder test and go inside?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. test అనే folder తయారు చేసి, దాని లోపలికి వెళ్లే commands ఏంటి?"
      },
      {
        "label": "ANSWER 26.2",
        "type": "ANSWER",
        "show": "mkdir test, then cd test",
        "say": "Answer: m k d i r test, ఆ తర్వాత c d test."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. test అనే folder తయారు చేసి, దాని లోపలికి వెళ్లే commands ఏంటి?",
      "Answer: m k d i r test, ఆ తర్వాత c d test."
    ]
  },
  {
    "id": "s27",
    "sceneNo": 27,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "TRY IT",
    "title": "Try it: go back",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 27.1",
        "type": "QUESTION",
        "show": "You are inside test. How do you go back up?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. మీరు test లోపల ఉన్నారు, తిరిగి పైకి ఎలా వస్తారు?"
      },
      {
        "label": "ANSWER 27.2",
        "type": "ANSWER",
        "show": "cd ..",
        "say": "Answer: c d, space, dot dot."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. మీరు test లోపల ఉన్నారు, తిరిగి పైకి ఎలా వస్తారు?",
      "Answer: c d, space, dot dot."
    ]
  },
  {
    "id": "s28",
    "sceneNo": 28,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "TRY IT",
    "title": "Try it: after mkdir",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 28.1",
        "type": "QUESTION",
        "show": "After mkdir test, are you inside test?",
        "say": "One more question. ఇక్కడ pause చేసి చెప్పండి. m k d i r test కొట్టిన తర్వాత మీరు test లోపల ఉన్నారా?"
      },
      {
        "label": "ANSWER 28.2",
        "type": "ANSWER",
        "show": "No. mkdir only makes it. You need cd test.",
        "say": "Answer: లేదు, m k d i r కేవలం folder తయారు చేస్తుంది; లోపలికి వెళ్లడానికి c d test కావాలి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 18,
    "lines": [
      "One more question. ఇక్కడ pause చేసి చెప్పండి. m k d i r test కొట్టిన తర్వాత మీరు test లోపల ఉన్నారా?",
      "Answer: లేదు, m k d i r కేవలం folder తయారు చేస్తుంది; లోపలికి వెళ్లడానికి c d test కావాలి."
    ]
  },
  {
    "id": "s29",
    "sceneNo": 29,
    "chapter": "Chapter 4 - Idea 3: mkdir and cd",
    "kind": "RECAP",
    "title": "Recap: mkdir and cd",
    "diagram": null,
    "check": "I can explain mkdir and cd.",
    "steps": [
      {
        "label": "STEP 29.1",
        "type": "STEP",
        "show": "mkdir makes. cd goes in. cd .. goes up.",
        "say": "Recap: m k d i r కొత్త folder చేస్తుంది, c d లోపలికి వెళ్తుంది, మరియు c d dot dot ఒక folder పైకి వస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 13,
    "lines": [
      "Recap: m k d i r కొత్త folder చేస్తుంది, c d లోపలికి వెళ్తుంది, మరియు c d dot dot ఒక folder పైకి వస్తుంది."
    ]
  },
  {
    "id": "s30",
    "sceneNo": 30,
    "chapter": "Chapter 5 - Idea 4: Your project folder and VS Code",
    "kind": "EXPLAIN",
    "title": "Where to keep your work",
    "diagram": null,
    "check": "I know where to keep my work.",
    "steps": [
      {
        "label": "STEP 30.1",
        "type": "STEP",
        "show": "Keep all work in AI-Engineer-Course",
        "say": "మీ course work అంతా AI-Engineer-Course అనే ఒకే main folder లో ఉంచండి."
      },
      {
        "label": "STEP 30.2",
        "type": "STEP",
        "show": "One new folder for each video",
        "say": "ప్రతి video కోసం అందులో ఒక కొత్త subfolder తయారు చేయండి."
      },
      {
        "label": "STEP 30.3",
        "type": "STEP",
        "show": "Example: video-07-terminal",
        "say": "ఉదాహరణకి, video zero seven terminal."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "మీ course work అంతా AI-Engineer-Course అనే ఒకే main folder లో ఉంచండి.",
      "ప్రతి video కోసం అందులో ఒక కొత్త subfolder తయారు చేయండి.",
      "ఉదాహరణకి, video zero seven terminal."
    ]
  },
  {
    "id": "s31",
    "sceneNo": 31,
    "chapter": "Chapter 5 - Idea 4: Your project folder and VS Code",
    "kind": "EXPLAIN",
    "title": "Open the folder in VS Code",
    "diagram": null,
    "check": "I can open a folder in VS Code.",
    "steps": [
      {
        "label": "STEP 31.1",
        "type": "STEP",
        "show": "In VS Code: File, then Open Folder",
        "say": "VS Code లో File menu నుండి Open Folder నొక్కండి."
      },
      {
        "label": "STEP 31.2",
        "type": "STEP",
        "show": "Choose video-07-terminal",
        "say": "మీరు చేసిన video zero seven terminal folder ని ఎంచుకోండి."
      },
      {
        "label": "STEP 31.3",
        "type": "STEP",
        "show": "The Explorer shows it on the left",
        "say": "Left side లో ఉన్న Explorer లో ఆ folder పేరు కనిపిస్తుంది."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "VS Code లో File menu నుండి Open Folder నొక్కండి.",
      "మీరు చేసిన video zero seven terminal folder ని ఎంచుకోండి.",
      "Left side లో ఉన్న Explorer లో ఆ folder పేరు కనిపిస్తుంది."
    ]
  },
  {
    "id": "s32",
    "sceneNo": 32,
    "chapter": "Chapter 5 - Idea 4: Your project folder and VS Code",
    "kind": "EXPLAIN",
    "title": "The terminal inside VS Code",
    "diagram": null,
    "check": "I can open the terminal inside VS Code.",
    "steps": [
      {
        "label": "STEP 32.1",
        "type": "STEP",
        "show": "Open it with View, Terminal",
        "say": "VS Code లోపలే View menu లో Terminal క్లిక్ చేసి open చేయండి."
      },
      {
        "label": "STEP 32.2",
        "type": "STEP",
        "show": "Or press Control and the backtick key",
        "say": "లేదా Escape key కింద ఉండే backtick key తో Control నొక్కినా open అవుతుంది."
      },
      {
        "label": "STEP 32.3",
        "type": "STEP",
        "show": "It starts in the folder you opened",
        "say": "ఇది నేరుగా మీరు VS Code లో open చేసిన folder లోనే మొదలవుతుంది."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "VS Code లోపలే View menu లో Terminal క్లిక్ చేసి open చేయండి.",
      "లేదా Escape key కింద ఉండే backtick key తో Control నొక్కినా open అవుతుంది.",
      "ఇది నేరుగా మీరు VS Code లో open చేసిన folder లోనే మొదలవుతుంది."
    ]
  },
  {
    "id": "s33",
    "sceneNo": 33,
    "chapter": "Chapter 5 - Idea 4: Your project folder and VS Code",
    "kind": "EXPLAIN",
    "title": "Check where you are",
    "diagram": null,
    "check": "I can check my terminal folder.",
    "steps": [
      {
        "label": "STEP 33.1",
        "type": "STEP",
        "show": "Type pwd in that terminal",
        "say": "ఆ VS Code terminal లో p w d అని type చేయండి."
      },
      {
        "label": "STEP 33.2",
        "type": "STEP",
        "show": "It should show your video folder",
        "say": "అది మీ video zero seven terminal folder ని చూపించాలి."
      },
      {
        "label": "STEP 33.3",
        "type": "STEP",
        "show": "If not, use cd to move there",
        "say": "ఒకవేళ వేరే చోట ఉంటే c d వాడి అక్కడికి వెళ్లండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "ఆ VS Code terminal లో p w d అని type చేయండి.",
      "అది మీ video zero seven terminal folder ని చూపించాలి.",
      "ఒకవేళ వేరే చోట ఉంటే c d వాడి అక్కడికి వెళ్లండి."
    ]
  },
  {
    "id": "s34",
    "sceneNo": 34,
    "chapter": "Chapter 5 - Idea 4: Your project folder and VS Code",
    "kind": "EXPLAIN",
    "title": "code dot: a shortcut",
    "diagram": null,
    "check": "I know the code dot shortcut and the safe way.",
    "steps": [
      {
        "label": "STEP 34.1",
        "type": "STEP",
        "show": "code . opens VS Code in this folder",
        "say": "Code, space, dot అని type చేస్తే మీరు ఉన్న folder లోనే VS Code open అవుతుంది."
      },
      {
        "label": "STEP 34.2",
        "type": "STEP",
        "show": "It may need setup on some systems",
        "say": "ముఖ్యంగా Mac లాంటి కొన్ని systems లో దీనికి చిన్న setup అవసరం కావచ్చు."
      },
      {
        "label": "STEP 34.3",
        "type": "STEP",
        "show": "File, Open Folder always works",
        "say": "కానీ File, Open Folder అనేది అన్ని computers లో ఎప్పుడూ పనిచేస్తుంది."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "Code, space, dot అని type చేస్తే మీరు ఉన్న folder లోనే VS Code open అవుతుంది.",
      "ముఖ్యంగా Mac లాంటి కొన్ని systems లో దీనికి చిన్న setup అవసరం కావచ్చు.",
      "కానీ File, Open Folder అనేది అన్ని computers లో ఎప్పుడూ పనిచేస్తుంది."
    ]
  },
  {
    "id": "s35",
    "sceneNo": 35,
    "chapter": "Chapter 5 - Idea 4: Your project folder and VS Code",
    "kind": "EXPLAIN",
    "title": "Habits for your folders",
    "diagram": null,
    "check": "I know good folder habits.",
    "steps": [
      {
        "label": "STEP 35.1",
        "type": "STEP",
        "show": "Use clear names, with hyphens",
        "say": "ఎప్పుడూ clear పేర్లతో మధ్యలో hyphens వాడండి."
      },
      {
        "label": "STEP 35.2",
        "type": "STEP",
        "show": "Do not make folders in random places",
        "say": "కంప్యూటర్ లో ఎక్కడపడితే అక్కడ random చోట్ల folders తయారు చేయకండి."
      },
      {
        "label": "STEP 35.3",
        "type": "STEP",
        "show": "Keep a tree in your notebook",
        "say": "మీ folders క్రమాన్ని ఒక tree లాగా notebook లో గీసి పెట్టుకోండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 29,
    "lines": [
      "ఎప్పుడూ clear పేర్లతో మధ్యలో hyphens వాడండి.",
      "కంప్యూటర్ లో ఎక్కడపడితే అక్కడ random చోట్ల folders తయారు చేయకండి.",
      "మీ folders క్రమాన్ని ఒక tree లాగా notebook లో గీసి పెట్టుకోండి."
    ]
  },
  {
    "id": "s36",
    "sceneNo": 36,
    "chapter": "Chapter 5 - Idea 4: Your project folder and VS Code",
    "kind": "TRY IT",
    "title": "Try it: the project terminal",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 36.1",
        "type": "QUESTION",
        "show": "You opened the terminal in VS Code. Which folder is it in?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. VS Code లో terminal open చేశారు, అది ఏ folder లో ఉంటుంది?"
      },
      {
        "label": "ANSWER 36.2",
        "type": "ANSWER",
        "show": "The folder you opened in VS Code.",
        "say": "Answer: మీరు VS Code లో open చేసిన folder లోనే ఉంటుంది."
      }
    ],
    "accent": "#D97706",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. VS Code లో terminal open చేశారు, అది ఏ folder లో ఉంటుంది?",
      "Answer: మీరు VS Code లో open చేసిన folder లోనే ఉంటుంది."
    ]
  },
  {
    "id": "s37",
    "sceneNo": 37,
    "chapter": "Chapter 5 - Idea 4: Your project folder and VS Code",
    "kind": "RECAP",
    "title": "Recap: project folder",
    "diagram": null,
    "check": "I can set up a project folder.",
    "steps": [
      {
        "label": "STEP 37.1",
        "type": "STEP",
        "show": "Keep work in AI-Engineer-Course",
        "say": "Recap: మీ work అంతా AI-Engineer-Course లో ఉంచండి, video folder ని VS Code లో open చేసి p w d తో check చేయండి."
      }
    ],
    "accent": "#D97706",
    "estSec": 13,
    "lines": [
      "Recap: మీ work అంతా AI-Engineer-Course లో ఉంచండి, video folder ని VS Code లో open చేసి p w d తో check చేయండి."
    ]
  },
  {
    "id": "s38",
    "sceneNo": 38,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "EXPLAIN",
    "title": "Problem 1: folder not found",
    "diagram": null,
    "check": "I know the first fix.",
    "steps": [
      {
        "label": "STEP 38.1",
        "type": "STEP",
        "show": "cd says: no such file or directory",
        "say": "కొన్నిసార్లు c d కొట్టినప్పుడు folder దొరకలేదని error రావచ్చు — words OS బట్టి మారతాయి."
      },
      {
        "label": "STEP 38.2",
        "type": "STEP",
        "show": "Cause: a spelling mistake, or wrong folder",
        "say": "కారణం spelling తప్పు, capital letters తప్పు, లేదా మీరు వేరే folder లో ఉండటం."
      },
      {
        "label": "STEP 38.3",
        "type": "STEP",
        "show": "Fix: use pwd and ls, then retype",
        "say": "Fix: p w d మరియు l s తో check చేసి, సరిగ్గా పేరు మళ్లీ type చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "కొన్నిసార్లు c d కొట్టినప్పుడు folder దొరకలేదని error రావచ్చు — words OS బట్టి మారతాయి.",
      "కారణం spelling తప్పు, capital letters తప్పు, లేదా మీరు వేరే folder లో ఉండటం.",
      "Fix: p w d మరియు l s తో check చేసి, సరిగ్గా పేరు మళ్లీ type చేయండి."
    ]
  },
  {
    "id": "s39",
    "sceneNo": 39,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "EXPLAIN",
    "title": "Problem 2: it already exists",
    "diagram": null,
    "check": "I know the second fix.",
    "steps": [
      {
        "label": "STEP 39.1",
        "type": "STEP",
        "show": "mkdir says the folder already exists",
        "say": "M k d i r కొట్టినప్పుడు folder ఇప్పటికే ఉందని error రావచ్చు."
      },
      {
        "label": "STEP 39.2",
        "type": "STEP",
        "show": "That is fine. Nothing is lost",
        "say": "దానివల్ల ఏమీ నష్టం లేదు, పాత files అన్నీ భద్రంగా ఉంటాయి."
      },
      {
        "label": "STEP 39.3",
        "type": "STEP",
        "show": "Just cd into it",
        "say": "మీరు నేరుగా c d వాడి ఆ folder లోపలికి వెళ్లండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "M k d i r కొట్టినప్పుడు folder ఇప్పటికే ఉందని error రావచ్చు.",
      "దానివల్ల ఏమీ నష్టం లేదు, పాత files అన్నీ భద్రంగా ఉంటాయి.",
      "మీరు నేరుగా c d వాడి ఆ folder లోపలికి వెళ్లండి."
    ]
  },
  {
    "id": "s40",
    "sceneNo": 40,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "EXPLAIN",
    "title": "Problem 3: a space in the name",
    "diagram": null,
    "check": "I know why we avoid spaces.",
    "steps": [
      {
        "label": "STEP 40.1",
        "type": "STEP",
        "show": "mkdir my folder makes two folders",
        "say": "Linux మరియు Mac లో m k d i r my folder అని space ఇస్తే my, folder అనే రెండు folders తయారవుతాయి."
      },
      {
        "label": "STEP 40.2",
        "type": "STEP",
        "show": "Spaces split the name into two",
        "say": "ఎందుకంటే space పేరుని రెండు వేర్వేరు పేర్లుగా విడగొడుతుంది."
      },
      {
        "label": "STEP 40.3",
        "type": "STEP",
        "show": "Use a hyphen: my-folder",
        "say": "అందుకే ఎప్పుడూ space బదులు my hyphen folder లాగా hyphen వాడండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Linux మరియు Mac లో m k d i r my folder అని space ఇస్తే my, folder అనే రెండు folders తయారవుతాయి.",
      "ఎందుకంటే space పేరుని రెండు వేర్వేరు పేర్లుగా విడగొడుతుంది.",
      "అందుకే ఎప్పుడూ space బదులు my hyphen folder లాగా hyphen వాడండి."
    ]
  },
  {
    "id": "s41",
    "sceneNo": 41,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "EXPLAIN",
    "title": "Problem 4: wrong place",
    "diagram": null,
    "check": "I know to check pwd first.",
    "steps": [
      {
        "label": "STEP 41.1",
        "type": "STEP",
        "show": "Your files are not where you expect",
        "say": "కొన్నిసార్లు మీ files మీరు అనుకున్న folder లో కనిపించవు."
      },
      {
        "label": "STEP 41.2",
        "type": "STEP",
        "show": "Cause: you were in another folder",
        "say": "కారణం, ఆ సమయంలో మీరు వేరే folder లో నిలబడి ఉండటం."
      },
      {
        "label": "STEP 41.3",
        "type": "STEP",
        "show": "Fix: pwd first, before making things",
        "say": "Fix: ఏదైనా చేసే ముందే తప్పకుండా p w d కొట్టి మీరు ఎక్కడ ఉన్నారో చూడండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "కొన్నిసార్లు మీ files మీరు అనుకున్న folder లో కనిపించవు.",
      "కారణం, ఆ సమయంలో మీరు వేరే folder లో నిలబడి ఉండటం.",
      "Fix: ఏదైనా చేసే ముందే తప్పకుండా p w d కొట్టి మీరు ఎక్కడ ఉన్నారో చూడండి."
    ]
  },
  {
    "id": "s42",
    "sceneNo": 42,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "EXPLAIN",
    "title": "Problem 5: the cd space",
    "diagram": null,
    "check": "I know the cd space rule.",
    "steps": [
      {
        "label": "STEP 42.1",
        "type": "STEP",
        "show": "cd.. without a space does not work",
        "say": "Space లేకుండా c d dot dot అని కలిపి రాస్తే పనిచేయకపోవచ్చు."
      },
      {
        "label": "STEP 42.2",
        "type": "STEP",
        "show": "Keep a space after cd",
        "say": "ఎప్పుడూ c d తర్వాత ఒక space ఉంచండి."
      },
      {
        "label": "STEP 42.3",
        "type": "STEP",
        "show": "Type exactly what you see",
        "say": "Screen మీద కనిపించింది సరిగ్గా అలాగే type చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Space లేకుండా c d dot dot అని కలిపి రాస్తే పనిచేయకపోవచ్చు.",
      "ఎప్పుడూ c d తర్వాత ఒక space ఉంచండి.",
      "Screen మీద కనిపించింది సరిగ్గా అలాగే type చేయండి."
    ]
  },
  {
    "id": "s43",
    "sceneNo": 43,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "EXPLAIN",
    "title": "Safety: do not type unknown commands",
    "diagram": null,
    "check": "I know the safety rule.",
    "steps": [
      {
        "label": "STEP 43.1",
        "type": "STEP",
        "show": "Never type a command you do not understand",
        "say": "మీకు అర్థం కాని ఏ command ని కూడా ఎప్పుడూ terminal లో type చేయకండి."
      },
      {
        "label": "STEP 43.2",
        "type": "STEP",
        "show": "Some commands can delete files",
        "say": "కొన్ని commands మీ files ని శాశ్వతంగా మార్చేయగలవు లేదా delete చేయగలవు."
      },
      {
        "label": "STEP 43.3",
        "type": "STEP",
        "show": "Ask first, from a trusted source",
        "say": "సందేహం ఉంటే ముందుగా నమ్మకమైన source నుండి అడిగి తెలుసుకోండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "మీకు అర్థం కాని ఏ command ని కూడా ఎప్పుడూ terminal లో type చేయకండి.",
      "కొన్ని commands మీ files ని శాశ్వతంగా మార్చేయగలవు లేదా delete చేయగలవు.",
      "సందేహం ఉంటే ముందుగా నమ్మకమైన source నుండి అడిగి తెలుసుకోండి."
    ]
  },
  {
    "id": "s44",
    "sceneNo": 44,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "TRY IT",
    "title": "Try it: cd says not found",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 44.1",
        "type": "QUESTION",
        "show": "cd says the folder was not found. What do you check?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. C d folder దొరకలేదంటోంది, ఏమేం check చేస్తారు?"
      },
      {
        "label": "ANSWER 44.2",
        "type": "ANSWER",
        "show": "Spelling, capital letters, and the folder (pwd, ls).",
        "say": "Answer: spelling, capital letters, మరియు మీరు ఏ folder లో ఉన్నారో p w d, l s తో check చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. C d folder దొరకలేదంటోంది, ఏమేం check చేస్తారు?",
      "Answer: spelling, capital letters, మరియు మీరు ఏ folder లో ఉన్నారో p w d, l s తో check చేయండి."
    ]
  },
  {
    "id": "s45",
    "sceneNo": 45,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "TRY IT",
    "title": "Try it: unknown command",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 45.1",
        "type": "QUESTION",
        "show": "A website tells you to type a command you do not understand.",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. ఒక website మీకు అర్థం కాని command type చేయమంటోంది, ఏం చేస్తారు?"
      },
      {
        "label": "ANSWER 45.2",
        "type": "ANSWER",
        "show": "Do not type it. Ask first, from a trusted source.",
        "say": "Answer: దాన్ని type చేయకండి, ముందుగా నమ్మకమైన source ని అడిగి తెలుసుకోండి."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. ఒక website మీకు అర్థం కాని command type చేయమంటోంది, ఏం చేస్తారు?",
      "Answer: దాన్ని type చేయకండి, ముందుగా నమ్మకమైన source ని అడిగి తెలుసుకోండి."
    ]
  },
  {
    "id": "s46",
    "sceneNo": 46,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "EXPLAIN",
    "title": "Your checklist",
    "diagram": null,
    "check": "I can check my own setup.",
    "steps": [
      {
        "label": "STEP 46.1",
        "type": "STEP",
        "show": "You can use the five commands",
        "say": "P w d, l s, m k d i r, c d మరియు c d dot dot అనే five commands మీకు వచ్చాయి."
      },
      {
        "label": "STEP 46.2",
        "type": "STEP",
        "show": "You made AI-Engineer-Course and a video folder",
        "say": "AI-Engineer-Course మరియు ఈ video కోసం folder తయారు చేశారు."
      },
      {
        "label": "STEP 46.3",
        "type": "STEP",
        "show": "VS Code opens your video folder",
        "say": "VS Code మీ video folder ని open చేసి, దాని terminal లో p w d సరిగ్గా చూపిస్తోంది."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "P w d, l s, m k d i r, c d మరియు c d dot dot అనే five commands మీకు వచ్చాయి.",
      "AI-Engineer-Course మరియు ఈ video కోసం folder తయారు చేశారు.",
      "VS Code మీ video folder ని open చేసి, దాని terminal లో p w d సరిగ్గా చూపిస్తోంది."
    ]
  },
  {
    "id": "s47",
    "sceneNo": 47,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "EXPLAIN",
    "title": "How to review this video",
    "diagram": null,
    "check": "I know when to review.",
    "steps": [
      {
        "label": "STEP 47.1",
        "type": "STEP",
        "show": "Review after 1 day",
        "say": "ఈ video ని one day తర్వాత ఒకసారి review చేయండి."
      },
      {
        "label": "STEP 47.2",
        "type": "STEP",
        "show": "Review again after 1 week",
        "say": "తర్వాత one week కి మళ్లీ review చేయండి."
      },
      {
        "label": "STEP 47.3",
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
    "id": "s48",
    "sceneNo": 48,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "EXPLAIN",
    "title": "Your next step",
    "diagram": null,
    "check": "I know my next step.",
    "steps": [
      {
        "label": "STEP 48.1",
        "type": "STEP",
        "show": "Next: Video 8: Your first program",
        "say": "తర్వాత Video eight లో మీ first program, print, file run చేయడం మరియు error చదవడం నేర్చుకుంటారు."
      },
      {
        "label": "STEP 48.2",
        "type": "STEP",
        "show": "You will write and run real Python",
        "say": "మొదటిసారి మీరే స్వయంగా నిజమైన Python రాసి run చేస్తారు."
      },
      {
        "label": "STEP 48.3",
        "type": "STEP",
        "show": "Keep your notebook ready",
        "say": "మీ notebook ని ready గా పెట్టుకోండి."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "తర్వాత Video eight లో మీ first program, print, file run చేయడం మరియు error చదవడం నేర్చుకుంటారు.",
      "మొదటిసారి మీరే స్వయంగా నిజమైన Python రాసి run చేస్తారు.",
      "మీ notebook ని ready గా పెట్టుకోండి."
    ]
  },
  {
    "id": "s49",
    "sceneNo": 49,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "RECAP",
    "title": "Final recap",
    "diagram": null,
    "check": "I can explain all four ideas.",
    "steps": [
      {
        "label": "STEP 49.1",
        "type": "STEP",
        "show": "Current folder, pwd and ls, mkdir and cd",
        "say": "Final recap: current folder, p w d, l s, m k d i r, c d మరియు project folder గురించి నేర్చుకున్నాం."
      },
      {
        "label": "STEP 49.2",
        "type": "STEP",
        "show": "Check with pwd before you act",
        "say": "ఏ పని చేసే ముందైనా p w d తో మీరు ఎక్కడ ఉన్నారో check చేసుకోండి."
      },
      {
        "label": "STEP 49.3",
        "type": "STEP",
        "show": "You control the pace",
        "say": "Learning pace మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
      }
    ],
    "accent": "#059669",
    "estSec": 29,
    "lines": [
      "Final recap: current folder, p w d, l s, m k d i r, c d మరియు project folder గురించి నేర్చుకున్నాం.",
      "ఏ పని చేసే ముందైనా p w d తో మీరు ఎక్కడ ఉన్నారో check చేసుకోండి.",
      "Learning pace మీ చేతిలోనే ఉంది, అస్సలు తొందర లేదు."
    ]
  },
  {
    "id": "s50",
    "sceneNo": 50,
    "chapter": "Chapter 6 - Problems, safety and finish",
    "kind": "EXPLAIN",
    "title": "Next: Video 8",
    "diagram": "next_v8",
    "check": "",
    "steps": [
      {
        "label": "STEP 50.1",
        "type": "STEP",
        "show": "Next Video 8: Your First Python Program (print & errors)",
        "say": "తర్వాత Video eight లో మొదటిసారి నిజమైన Python program రాసి run చేసి, errors ని ఎలా చదవాలో చూద్దాం."
      },
      {
        "label": "STEP 50.2",
        "type": "STEP",
        "show": "See you in Video 8 — మళ్ళీ కలుద్దాం!",
        "say": "Video eight లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
      }
    ],
    "accent": "#059669",
    "estSec": 18,
    "lines": [
      "తర్వాత Video eight లో మొదటిసారి నిజమైన Python program రాసి run చేసి, errors ని ఎలా చదవాలో చూద్దాం.",
      "Video eight లో మళ్ళీ కలుద్దాం! చూసినందుకు చాలా ధన్యవాదాలు."
    ]
  }
];
