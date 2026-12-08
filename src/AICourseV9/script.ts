// Auto-generated from scripts/build_script_v9.py
// VIDEO 9 (Pack v4): Text in Python: strings, quotes and print (51 Section 7 scenes / 134 steps + Scene 52 teaser = 52 scenes, 136 steps)
export type StepType = "STEP" | "QUESTION" | "ANSWER";
export type SceneKind = "EXPLAIN" | "PICTURE" | "TRY IT" | "RECAP" | "MISTAKE";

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
        "show": "Video 9: Text in Python",
        "say": "నమస్కారం! Video nine కి హృదయపూర్వక స్వాగతం. ఈ రోజు నుండి మన అసలైన Python మరియు AI Engineer ప్రయాణం, అంటే Phase one మొదలవుతోంది. మొదటి నుండి ప్రతి విషయాన్ని చాలా స్పష్టంగా నేర్చుకుందాం."
      },
      {
        "label": "STEP 01.2",
        "type": "STEP",
        "show": "Three ideas and one extra",
        "say": "ఈ రోజు మనం ప్రధానంగా three ముఖ్యమైన ideas నేర్చుకుంటాం: strings మరియు quotes, special characters, అలాగే చాలా lines మరియు items ని print చేయడం. చివర్లో sep మరియు end అనే ఒక అదనపు idea కూడా చూద్దాం."
      },
      {
        "label": "STEP 01.3",
        "type": "STEP",
        "show": "Go slowly. Type every example.",
        "say": "ఎటువంటి తొందర లేదు, చాలా నెమ్మదిగా వెళ్దాం. Screen మీద కనిపించే ప్రతి code example ని మీరే స్వయంగా VS Code లో type చేసి run చేయండి, అప్పుడే ఆత్మవిశ్వాసం పెరుగుతుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 43,
    "lines": [
      "నమస్కారం! Video nine కి హృదయపూర్వక స్వాగతం. ఈ రోజు నుండి మన అసలైన Python మరియు AI Engineer ప్రయాణం, అంటే Phase one మొదలవుతోంది. మొదటి నుండి ప్రతి విషయాన్ని చాలా స్పష్టంగా నేర్చుకుందాం.",
      "ఈ రోజు మనం ప్రధానంగా three ముఖ్యమైన ideas నేర్చుకుంటాం: strings మరియు quotes, special characters, అలాగే చాలా lines మరియు items ని print చేయడం. చివర్లో sep మరియు end అనే ఒక అదనపు idea కూడా చూద్దాం.",
      "ఎటువంటి తొందర లేదు, చాలా నెమ్మదిగా వెళ్దాం. Screen మీద కనిపించే ప్రతి code example ని మీరే స్వయంగా VS Code లో type చేసి run చేయండి, అప్పుడే ఆత్మవిశ్వాసం పెరుగుతుంది."
    ]
  },
  {
    "id": "s02",
    "sceneNo": 2,
    "chapter": "Chapter 1 - Welcome and warm-up",
    "kind": "EXPLAIN",
    "title": "Why this video",
    "diagram": null,
    "check": "I know why text matters.",
    "steps": [
      {
        "label": "STEP 02.1",
        "type": "STEP",
        "show": "Programs work with text all the time",
        "say": "మనం వాడే ప్రతి software లేదా AI program లోనూ text తోనే ఎక్కువ పని ఉంటుంది. User పేర్లు, chat messages, screen మీద కనిపించే labels, error alerts — ఇవన్నీ text రూపంలోనే ఉంటాయి."
      },
      {
        "label": "STEP 02.2",
        "type": "STEP",
        "show": "You already used text in print",
        "say": "గత Video eight లో మీరు ఇప్పటికే print లోపల Hello world అనే text ని వాడి output చూశారు. అప్పుడు మనం కేవలం మొదటి అడుగు మాత్రమే వేశాం."
      },
      {
        "label": "STEP 02.3",
        "type": "STEP",
        "show": "Today we learn the rules properly",
        "say": "ఈ రోజు ఆ text వెనుక ఉన్న నియమాలను పూర్తిగా, పునాది స్థాయి నుండి step by step నేర్చుకుందాం. ఈ rules గట్టిగా వస్తే ముందు ముందు AI prompts, data processing అన్నీ సులభం అవుతాయి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 43,
    "lines": [
      "మనం వాడే ప్రతి software లేదా AI program లోనూ text తోనే ఎక్కువ పని ఉంటుంది. User పేర్లు, chat messages, screen మీద కనిపించే labels, error alerts — ఇవన్నీ text రూపంలోనే ఉంటాయి.",
      "గత Video eight లో మీరు ఇప్పటికే print లోపల Hello world అనే text ని వాడి output చూశారు. అప్పుడు మనం కేవలం మొదటి అడుగు మాత్రమే వేశాం.",
      "ఈ రోజు ఆ text వెనుక ఉన్న నియమాలను పూర్తిగా, పునాది స్థాయి నుండి step by step నేర్చుకుందాం. ఈ rules గట్టిగా వస్తే ముందు ముందు AI prompts, data processing అన్నీ సులభం అవుతాయి."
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
        "show": "Which line of an error do you read first?",
        "say": "Video eight లో నేర్చుకున్న విషయాలను గుర్తు తెచ్చుకోవడానికి మూడు చిన్న questions చూద్దాం. Question one. ఇక్కడ pause చేసి మీ జవాబు ఆలోచించి చెప్పండి. Python error వచ్చినప్పుడు ఏ line ని మొదట చదువుతారు?"
      },
      {
        "label": "ANSWER 03.2",
        "type": "ANSWER",
        "show": "The last line.",
        "say": "సరైన సమాధానం: అన్నిటికంటే చివరి line. ఎందుకంటే అసలు ఏ తప్పు జరిగిందో, అది SyntaxError ఆ లేక NameError ఆ అనేది ఆ చివరి line లోనే స్పష్టంగా ఉంటుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 27,
    "lines": [
      "Video eight లో నేర్చుకున్న విషయాలను గుర్తు తెచ్చుకోవడానికి మూడు చిన్న questions చూద్దాం. Question one. ఇక్కడ pause చేసి మీ జవాబు ఆలోచించి చెప్పండి. Python error వచ్చినప్పుడు ఏ line ని మొదట చదువుతారు?",
      "సరైన సమాధానం: అన్నిటికంటే చివరి line. ఎందుకంటే అసలు ఏ తప్పు జరిగిందో, అది SyntaxError ఆ లేక NameError ఆ అనేది ఆ చివరి line లోనే స్పష్టంగా ఉంటుంది."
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
        "show": "Name two ways to run a Python file.",
        "say": "Question two. ఇక్కడ pause చేసి చెప్పండి. VS Code లో ఒక Python file ని run చేయడానికి మనం నేర్చుకున్న two ways ఏంటి?"
      },
      {
        "label": "ANSWER 04.2",
        "type": "ANSWER",
        "show": "The Run Python File button, and a terminal command.",
        "say": "సమాధానం: మొదటిది editor top right లో ఉండే Run Python File button నొక్కడం, రెండోది terminal లో python లేదా python three space file పేరు అని type చేయడం."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 27,
    "lines": [
      "Question two. ఇక్కడ pause చేసి చెప్పండి. VS Code లో ఒక Python file ని run చేయడానికి మనం నేర్చుకున్న two ways ఏంటి?",
      "సమాధానం: మొదటిది editor top right లో ఉండే Run Python File button నొక్కడం, రెండోది terminal లో python లేదా python three space file పేరు అని type చేయడం."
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
        "show": "Why do we save before running?",
        "say": "Question three. ఇక్కడ pause చేసి చెప్పండి. Code లో మార్పులు చేశాక run చేసే ముందే తప్పకుండా file ని save ఎందుకు చేయాలి?"
      },
      {
        "label": "ANSWER 05.2",
        "type": "ANSWER",
        "show": "Python runs the saved file.",
        "say": "సమాధానం: Python ఎప్పుడూ disk మీద save అయిన file ని మాత్రమే run చేస్తుంది, మీరు save చేయని మార్పులను అది చూడదు. కాబట్టి Control S చేయడం ఎప్పుడూ మర్చిపోకండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 27,
    "lines": [
      "Question three. ఇక్కడ pause చేసి చెప్పండి. Code లో మార్పులు చేశాక run చేసే ముందే తప్పకుండా file ని save ఎందుకు చేయాలి?",
      "సమాధానం: Python ఎప్పుడూ disk మీద save అయిన file ని మాత్రమే run చేస్తుంది, మీరు save చేయని మార్పులను అది చూడదు. కాబట్టి Control S చేయడం ఎప్పుడూ మర్చిపోకండి."
    ]
  },
  {
    "id": "s06",
    "sceneNo": 6,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "EXPLAIN",
    "title": "Why: text is everywhere",
    "diagram": null,
    "check": "I know what a string is.",
    "steps": [
      {
        "label": "STEP 06.1",
        "type": "STEP",
        "show": "Names and messages are text",
        "say": "మనం రోజూ ఉపయోగించే పేర్లు, ఊర్లు, messages, చిరునామాలు ఇవన్నీ కంప్యూటర్ దృష్టిలో text data కిందకు వస్తాయి."
      },
      {
        "label": "STEP 06.2",
        "type": "STEP",
        "show": "Python calls text a string",
        "say": "Programming లో, ముఖ్యంగా Python లో, ఈ text ని string అని పిలుస్తారు. ఈ పదాన్ని మీరు కోడింగ్ చేసేటప్పుడు రోజూ వింటారు."
      },
      {
        "label": "STEP 06.3",
        "type": "STEP",
        "show": "A string is text inside quotation marks",
        "say": "చాలా సింపుల్ గా చెప్పాలంటే, quotation marks మధ్యలో రాసిన ఏ text నైనా Python ఒక string గా గుర్తిస్తుంది."
      }
    ],
    "accent": "#0891B2",
    "estSec": 43,
    "lines": [
      "మనం రోజూ ఉపయోగించే పేర్లు, ఊర్లు, messages, చిరునామాలు ఇవన్నీ కంప్యూటర్ దృష్టిలో text data కిందకు వస్తాయి.",
      "Programming లో, ముఖ్యంగా Python లో, ఈ text ని string అని పిలుస్తారు. ఈ పదాన్ని మీరు కోడింగ్ చేసేటప్పుడు రోజూ వింటారు.",
      "చాలా సింపుల్ గా చెప్పాలంటే, quotation marks మధ్యలో రాసిన ఏ text నైనా Python ఒక string గా గుర్తిస్తుంది."
    ]
  },
  {
    "id": "s07",
    "sceneNo": 7,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "EXPLAIN",
    "title": "What is a string?",
    "diagram": null,
    "check": "I can explain a string and a character.",
    "steps": [
      {
        "label": "STEP 07.1",
        "type": "STEP",
        "show": "A string is a row of characters",
        "say": "దారంలో పూసలు వరుసగా కూర్చినట్టు, ఒక string అనేది characters యొక్క వరుస. ప్రతి అక్షరం ఒకదాని తర్వాత ఒకటి వరుసలో ఉంటుంది."
      },
      {
        "label": "STEP 07.2",
        "type": "STEP",
        "show": "A character: a letter, digit, space or symbol",
        "say": "ఇక్కడ character అంటే కేవలం A B C letters మాత్రమే కాదు — digits, మాటల మధ్య ఉండే spaces, comma, question mark లాంటి symbols అన్నీ ఒక్కో character గానే లెక్కించబడతాయి."
      },
      {
        "label": "STEP 07.3",
        "type": "STEP",
        "show": "Quotes show where the text starts and ends",
        "say": "మనం పెట్టే quotation marks అనేవి Python కి ఈ text ఎక్కడ మొదలవుతుందో మరియు ఎక్కడ ముగుస్తుందో సరిహద్దుల్లా చూపిస్తాయి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 43,
    "lines": [
      "దారంలో పూసలు వరుసగా కూర్చినట్టు, ఒక string అనేది characters యొక్క వరుస. ప్రతి అక్షరం ఒకదాని తర్వాత ఒకటి వరుసలో ఉంటుంది.",
      "ఇక్కడ character అంటే కేవలం A B C letters మాత్రమే కాదు — digits, మాటల మధ్య ఉండే spaces, comma, question mark లాంటి symbols అన్నీ ఒక్కో character గానే లెక్కించబడతాయి.",
      "మనం పెట్టే quotation marks అనేవి Python కి ఈ text ఎక్కడ మొదలవుతుందో మరియు ఎక్కడ ముగుస్తుందో సరిహద్దుల్లా చూపిస్తాయి."
    ]
  },
  {
    "id": "s08",
    "sceneNo": 8,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "EXPLAIN",
    "title": "Two kinds of quotes",
    "diagram": null,
    "check": "I know two kinds of quotes.",
    "steps": [
      {
        "label": "STEP 08.1",
        "type": "STEP",
        "show": "Double quotes: \"Hello\"",
        "say": "మొదటిది double quotation marks. Shift పట్టుకుని quote key నొక్కితే వచ్చే రెండు గీతల quotes మధ్యలో Hello అని రాయవచ్చు."
      },
      {
        "label": "STEP 08.2",
        "type": "STEP",
        "show": "Single quotes: 'Hello'",
        "say": "రెండోది single quotation marks. Shift లేకుండా నొక్కితే వచ్చే ఒక్క గీత quote లోపల కూడా Hello అని రాయవచ్చు."
      },
      {
        "label": "STEP 08.3",
        "type": "STEP",
        "show": "Both mean the same. Use a matching pair.",
        "say": "Python కి ఈ రెండూ పూర్తిగా ఒకటే, ఫలితంలో ఎటువంటి తేడా ఉండదు. కానీ ఒక్క నియమం: మొదట ఏ quote వాడితే చివర కూడా ఖచ్చితంగా అదే రకమైన matching quote వాడాలి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 43,
    "lines": [
      "మొదటిది double quotation marks. Shift పట్టుకుని quote key నొక్కితే వచ్చే రెండు గీతల quotes మధ్యలో Hello అని రాయవచ్చు.",
      "రెండోది single quotation marks. Shift లేకుండా నొక్కితే వచ్చే ఒక్క గీత quote లోపల కూడా Hello అని రాయవచ్చు.",
      "Python కి ఈ రెండూ పూర్తిగా ఒకటే, ఫలితంలో ఎటువంటి తేడా ఉండదు. కానీ ఒక్క నియమం: మొదట ఏ quote వాడితే చివర కూడా ఖచ్చితంగా అదే రకమైన matching quote వాడాలి."
    ]
  },
  {
    "id": "s09",
    "sceneNo": 9,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "EXPLAIN",
    "title": "Try it: strings_intro.py",
    "diagram": null,
    "check": "I wrote my first strings file.",
    "steps": [
      {
        "label": "STEP 09.1",
        "type": "STEP",
        "show": "Line 1: print(\"Hello\")",
        "say": "ఇప్పుడు VS Code లో strings underscore intro dot pie అనే కొత్త file తయారు చేయండి. First line లో double quotes తో print Hello అని type చేయండి."
      },
      {
        "label": "STEP 09.2",
        "type": "STEP",
        "show": "Line 2: print('Hello')",
        "say": "Second line లో సరిగ్గా అదే Hello మాటను, కానీ ఈసారి single quotes లోపల పెట్టి print చేయండి."
      },
      {
        "label": "STEP 09.3",
        "type": "STEP",
        "show": "Lines 3 and 4: print(\"\") and print(\"Python\")",
        "say": "Third line లో లోపల ఏమీ లేకుండా రెండు double quotes పెట్టి print చేయండి. Fourth line లో Python అని రాయండి. ఇప్పుడు Control S తో save చేసి run చేయండి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 43,
    "lines": [
      "ఇప్పుడు VS Code లో strings underscore intro dot pie అనే కొత్త file తయారు చేయండి. First line లో double quotes తో print Hello అని type చేయండి.",
      "Second line లో సరిగ్గా అదే Hello మాటను, కానీ ఈసారి single quotes లోపల పెట్టి print చేయండి.",
      "Third line లో లోపల ఏమీ లేకుండా రెండు double quotes పెట్టి print చేయండి. Fourth line లో Python అని రాయండి. ఇప్పుడు Control S తో save చేసి run చేయండి."
    ]
  },
  {
    "id": "s10",
    "sceneNo": 10,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "EXPLAIN",
    "title": "Read the output",
    "diagram": null,
    "check": "I can read the output of strings_intro.py.",
    "steps": [
      {
        "label": "STEP 10.1",
        "type": "STEP",
        "show": "Output: Hello",
        "say": "Terminal లో output చూస్తే, మొదటి line లో Hello అని కనిపిస్తుంది. మీరు చుట్టూ పెట్టిన quotation marks output లో అస్సలు కనిపించవు."
      },
      {
        "label": "STEP 10.2",
        "type": "STEP",
        "show": "Single and double quotes give the same",
        "say": "రెండో line లో కూడా అచ్చం అలాగే Hello అని మాత్రమే వస్తుంది. అంటే single quotes అయినా double quotes అయినా Python లో ఒకేలా పనిచేస్తాయని మీరే చూశారు."
      },
      {
        "label": "STEP 10.3",
        "type": "STEP",
        "show": "The empty string prints an empty line",
        "say": "మూడో line లో మనకు ఒక ఖాళీ blank line కనిపిస్తుంది, ఆ తర్వాత నాలుగో line లో Python అని print అవుతుంది."
      }
    ],
    "accent": "#0891B2",
    "estSec": 43,
    "lines": [
      "Terminal లో output చూస్తే, మొదటి line లో Hello అని కనిపిస్తుంది. మీరు చుట్టూ పెట్టిన quotation marks output లో అస్సలు కనిపించవు.",
      "రెండో line లో కూడా అచ్చం అలాగే Hello అని మాత్రమే వస్తుంది. అంటే single quotes అయినా double quotes అయినా Python లో ఒకేలా పనిచేస్తాయని మీరే చూశారు.",
      "మూడో line లో మనకు ఒక ఖాళీ blank line కనిపిస్తుంది, ఆ తర్వాత నాలుగో line లో Python అని print అవుతుంది."
    ]
  },
  {
    "id": "s11",
    "sceneNo": 11,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "EXPLAIN",
    "title": "The empty string",
    "diagram": null,
    "check": "I know the empty string.",
    "steps": [
      {
        "label": "STEP 11.1",
        "type": "STEP",
        "show": "Two quotes with nothing inside",
        "say": "రెండు quotation marks మధ్యలో ఒక్క అక్షరం గానీ, ఒక్క space గానీ లేకుండా ఖాళీగా ఉంచితే దాన్ని empty string అంటారు."
      },
      {
        "label": "STEP 11.2",
        "type": "STEP",
        "show": "An empty string has zero characters",
        "say": "ఈ empty string పొడవు లేదా characters సంఖ్య సరిగ్గా zero ఉంటుంది. అయినప్పటికీ Python దీన్ని ఒక valid string గానే పరిగణిస్తుంది."
      },
      {
        "label": "STEP 11.3",
        "type": "STEP",
        "show": "print of it shows an empty line",
        "say": "దీన్ని print చేసినప్పుడు screen మీద ఏ అక్షరం కనిపించకుండా ఒక ఖాళీ line వస్తుంది — ఇది ఖాళీ print లాగానే పనిచేస్తుంది."
      }
    ],
    "accent": "#0891B2",
    "estSec": 43,
    "lines": [
      "రెండు quotation marks మధ్యలో ఒక్క అక్షరం గానీ, ఒక్క space గానీ లేకుండా ఖాళీగా ఉంచితే దాన్ని empty string అంటారు.",
      "ఈ empty string పొడవు లేదా characters సంఖ్య సరిగ్గా zero ఉంటుంది. అయినప్పటికీ Python దీన్ని ఒక valid string గానే పరిగణిస్తుంది.",
      "దీన్ని print చేసినప్పుడు screen మీద ఏ అక్షరం కనిపించకుండా ఒక ఖాళీ line వస్తుంది — ఇది ఖాళీ print లాగానే పనిచేస్తుంది."
    ]
  },
  {
    "id": "s12",
    "sceneNo": 12,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "EXPLAIN",
    "title": "Quotes inside text",
    "diagram": null,
    "check": "I know how to put a quote inside text.",
    "steps": [
      {
        "label": "STEP 12.1",
        "type": "STEP",
        "show": "An apostrophe inside double quotes works",
        "say": "ఒక్కోసారి మన వాక్యంలోనే It's లాంటి apostrophe, అంటే single quote వస్తుంది. దాన్ని మీరు బయట double quotes మధ్యలో రాస్తే ఎటువంటి ఇబ్బంది లేకుండా పనిచేస్తుంది."
      },
      {
        "label": "STEP 12.2",
        "type": "STEP",
        "show": "Double quotes inside single quotes work",
        "say": "అదే విధంగా, ఎవరైనా అన్న మాటను double quotes లో చూపించాలంటే, బయట మొత్తాన్ని single quotes తో చుట్టేస్తే సరిపోతుంది."
      },
      {
        "label": "STEP 12.3",
        "type": "STEP",
        "show": "Rule: wrap with the other kind",
        "say": "ఇది గుర్తుంచుకోవడానికి చాలా సులువైన rule: లోపల ఒక రకం quote వస్తే, బయట వేరే రకం quote తో wrap చేయండి. అప్పుడు Python ఎక్కడా confuse కాదు."
      }
    ],
    "accent": "#0891B2",
    "estSec": 43,
    "lines": [
      "ఒక్కోసారి మన వాక్యంలోనే It's లాంటి apostrophe, అంటే single quote వస్తుంది. దాన్ని మీరు బయట double quotes మధ్యలో రాస్తే ఎటువంటి ఇబ్బంది లేకుండా పనిచేస్తుంది.",
      "అదే విధంగా, ఎవరైనా అన్న మాటను double quotes లో చూపించాలంటే, బయట మొత్తాన్ని single quotes తో చుట్టేస్తే సరిపోతుంది.",
      "ఇది గుర్తుంచుకోవడానికి చాలా సులువైన rule: లోపల ఒక రకం quote వస్తే, బయట వేరే రకం quote తో wrap చేయండి. అప్పుడు Python ఎక్కడా confuse కాదు."
    ]
  },
  {
    "id": "s13",
    "sceneNo": 13,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "EXPLAIN",
    "title": "Try it: quotes_inside.py",
    "diagram": null,
    "check": "I wrote quotes inside text.",
    "steps": [
      {
        "label": "STEP 13.1",
        "type": "STEP",
        "show": "print(\"It's a sunny day\")",
        "say": "ఇప్పుడు quotes underscore inside dot pie అనే file చేయండి. Line one లో బయట double quotes పెట్టి లోపల It's a sunny day అని రాయండి."
      },
      {
        "label": "STEP 13.2",
        "type": "STEP",
        "show": "print('She said \"hello\"')",
        "say": "Line two లో బయట single quotes పెట్టి లోపల She said hello, అందులో hello కి double quotes ఉంచి రాయండి."
      },
      {
        "label": "STEP 13.3",
        "type": "STEP",
        "show": "print(\"She said \\\"hello\\\"\")",
        "say": "Line three లో రెండు వైపులా double quotes ఉంచి, లోపలి quotes ముందు ఒక backslash పెట్టండి. ఈ backslash ఉపాయం గురించి మనం తర్వాతి chapter లో వివరంగా నేర్చుకుంటాం."
      }
    ],
    "accent": "#0891B2",
    "estSec": 43,
    "lines": [
      "ఇప్పుడు quotes underscore inside dot pie అనే file చేయండి. Line one లో బయట double quotes పెట్టి లోపల It's a sunny day అని రాయండి.",
      "Line two లో బయట single quotes పెట్టి లోపల She said hello, అందులో hello కి double quotes ఉంచి రాయండి.",
      "Line three లో రెండు వైపులా double quotes ఉంచి, లోపలి quotes ముందు ఒక backslash పెట్టండి. ఈ backslash ఉపాయం గురించి మనం తర్వాతి chapter లో వివరంగా నేర్చుకుంటాం."
    ]
  },
  {
    "id": "s14",
    "sceneNo": 14,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "TRY IT",
    "title": "Try it: what shows?",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 14.1",
        "type": "QUESTION",
        "show": "What does print('Hi there') show?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. print brackets లో single quotes మధ్యలో Hi there అని రాస్తే terminal లో ఏం కనిపిస్తుంది?"
      },
      {
        "label": "ANSWER 14.2",
        "type": "ANSWER",
        "show": "Hi there",
        "say": "సమాధానం: కేవలం Hi there అని మాత్రమే కనిపిస్తుంది. Single quotes చుట్టూ ఉన్నా అవి బయట output లో రావు."
      }
    ],
    "accent": "#0891B2",
    "estSec": 27,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. print brackets లో single quotes మధ్యలో Hi there అని రాస్తే terminal లో ఏం కనిపిస్తుంది?",
      "సమాధానం: కేవలం Hi there అని మాత్రమే కనిపిస్తుంది. Single quotes చుట్టూ ఉన్నా అవి బయట output లో రావు."
    ]
  },
  {
    "id": "s15",
    "sceneNo": 15,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "TRY IT",
    "title": "Try it: an apostrophe",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 15.1",
        "type": "QUESTION",
        "show": "How do you print: It's sunny?",
        "say": "Next question. ఇక్కడ pause చేసి ఆలోచించండి. It's sunny అనే వాక్యాన్ని Python లో ఎలా రాసి print చేస్తారు?"
      },
      {
        "label": "ANSWER 15.2",
        "type": "ANSWER",
        "show": "print(\"It's sunny\")",
        "say": "సమాధానం: లోపల apostrophe అంటే single quote ఉంది కాబట్టి, బయట double quotes తో wrap చేసి print లో It's sunny అని రాయాలి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 27,
    "lines": [
      "Next question. ఇక్కడ pause చేసి ఆలోచించండి. It's sunny అనే వాక్యాన్ని Python లో ఎలా రాసి print చేస్తారు?",
      "సమాధానం: లోపల apostrophe అంటే single quote ఉంది కాబట్టి, బయట double quotes తో wrap చేసి print లో It's sunny అని రాయాలి."
    ]
  },
  {
    "id": "s16",
    "sceneNo": 16,
    "chapter": "Chapter 2 - Idea 1: Strings and quotes",
    "kind": "RECAP",
    "title": "Recap: strings and quotes",
    "diagram": null,
    "check": "I can explain strings and quotes.",
    "steps": [
      {
        "label": "STEP 16.1",
        "type": "STEP",
        "show": "A string is text in matching quotes",
        "say": "Recap: String అంటే matching quotation marks మధ్యలో ఉండే characters వరుస. Single లేదా double quotes రెండూ ఒకటే, లోపల quote కావాలంటే బయట వేరే రకం quote వాడండి."
      }
    ],
    "accent": "#0891B2",
    "estSec": 19,
    "lines": [
      "Recap: String అంటే matching quotation marks మధ్యలో ఉండే characters వరుస. Single లేదా double quotes రెండూ ఒకటే, లోపల quote కావాలంటే బయట వేరే రకం quote వాడండి."
    ]
  },
  {
    "id": "s17",
    "sceneNo": 17,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "EXPLAIN",
    "title": "Why: special characters",
    "diagram": null,
    "check": "I know why special characters exist.",
    "steps": [
      {
        "label": "STEP 17.1",
        "type": "STEP",
        "show": "Sometimes you need a new line in text",
        "say": "కొన్నిసార్లు ఒకే print లోపల ఒక మాట తర్వాత ఇంకో మాటని కొత్త line లోకి తీసుకురావాల్సి వస్తుంది."
      },
      {
        "label": "STEP 17.2",
        "type": "STEP",
        "show": "Or a gap, or a quote of the same kind",
        "say": "లేదా పట్టికల్లా సమాచారం కనిపించడానికి మధ్యలో వెడల్పైన gap కావాలి, లేదా బయట వాడిన అదే రకం quote ని లోపల చూపించాల్సి రావచ్చు."
      },
      {
        "label": "STEP 17.3",
        "type": "STEP",
        "show": "A backslash starts a special code",
        "say": "అలాంటి ప్రత్యేక పనుల కోసం Python లో backslash అనే symbol ని ఉపయోగిస్తారు. Backslash కనిపించగానే Python దాన్ని ఒక special code గా చదువుతుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "కొన్నిసార్లు ఒకే print లోపల ఒక మాట తర్వాత ఇంకో మాటని కొత్త line లోకి తీసుకురావాల్సి వస్తుంది.",
      "లేదా పట్టికల్లా సమాచారం కనిపించడానికి మధ్యలో వెడల్పైన gap కావాలి, లేదా బయట వాడిన అదే రకం quote ని లోపల చూపించాల్సి రావచ్చు.",
      "అలాంటి ప్రత్యేక పనుల కోసం Python లో backslash అనే symbol ని ఉపయోగిస్తారు. Backslash కనిపించగానే Python దాన్ని ఒక special code గా చదువుతుంది."
    ]
  },
  {
    "id": "s18",
    "sceneNo": 18,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "EXPLAIN",
    "title": "Backslash n: a new line",
    "diagram": null,
    "check": "I know backslash n.",
    "steps": [
      {
        "label": "STEP 18.1",
        "type": "STEP",
        "show": "\\n means a new line",
        "say": "మొదటి special code backslash n. ఇక్కడ n అంటే new line అని గుర్తుంచుకోండి."
      },
      {
        "label": "STEP 18.2",
        "type": "STEP",
        "show": "Example: \"Line one\\nLine two\"",
        "say": "ఉదాహరణకి, quotes లోపల Line one రాసి, వెంటనే backslash n పెట్టి Line two అని రాస్తే, మధ్యలో ఎటువంటి Enter నొక్కకుండానే code రాస్తాం."
      },
      {
        "label": "STEP 18.3",
        "type": "STEP",
        "show": "It prints on two lines",
        "say": "దీన్ని run చేసినప్పుడు backslash n అనేది కనిపించదు, కానీ దాని బదులు Line one ఒక line లో మరియు Line two కొత్త line లో print అవుతాయి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "మొదటి special code backslash n. ఇక్కడ n అంటే new line అని గుర్తుంచుకోండి.",
      "ఉదాహరణకి, quotes లోపల Line one రాసి, వెంటనే backslash n పెట్టి Line two అని రాస్తే, మధ్యలో ఎటువంటి Enter నొక్కకుండానే code రాస్తాం.",
      "దీన్ని run చేసినప్పుడు backslash n అనేది కనిపించదు, కానీ దాని బదులు Line one ఒక line లో మరియు Line two కొత్త line లో print అవుతాయి."
    ]
  },
  {
    "id": "s19",
    "sceneNo": 19,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "EXPLAIN",
    "title": "Backslash t: a tab gap",
    "diagram": null,
    "check": "I know backslash t.",
    "steps": [
      {
        "label": "STEP 19.1",
        "type": "STEP",
        "show": "\\t means a tab: a wide gap",
        "say": "రెండో special code backslash t. ఇక్కడ t అంటే tab — అంటే keyboard లో Tab నొక్కినప్పుడు వచ్చే వెడల్పైన ఖాళీ చోటు."
      },
      {
        "label": "STEP 19.2",
        "type": "STEP",
        "show": "Example: \"Name:\\tAsha\"",
        "say": "ఉదాహరణకి, Name colon రాసి తర్వాత backslash t పెట్టి Asha అని రాస్తే, Name మరియు Asha మధ్యలో ఒక స్పష్టమైన gap వస్తుంది."
      },
      {
        "label": "STEP 19.3",
        "type": "STEP",
        "show": "The gap size depends on your screen",
        "say": "ఈ tab gap ఎంత వెడల్పుగా కనిపిస్తుందనేది మీ terminal లేదా screen setting ని బట్టి కొంచెం మారవచ్చు, సాధారణంగా నాలుగు లేదా ఎనిమిది spaces అంత ఉంటుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "రెండో special code backslash t. ఇక్కడ t అంటే tab — అంటే keyboard లో Tab నొక్కినప్పుడు వచ్చే వెడల్పైన ఖాళీ చోటు.",
      "ఉదాహరణకి, Name colon రాసి తర్వాత backslash t పెట్టి Asha అని రాస్తే, Name మరియు Asha మధ్యలో ఒక స్పష్టమైన gap వస్తుంది.",
      "ఈ tab gap ఎంత వెడల్పుగా కనిపిస్తుందనేది మీ terminal లేదా screen setting ని బట్టి కొంచెం మారవచ్చు, సాధారణంగా నాలుగు లేదా ఎనిమిది spaces అంత ఉంటుంది."
    ]
  },
  {
    "id": "s20",
    "sceneNo": 20,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "EXPLAIN",
    "title": "Backslash quote",
    "diagram": null,
    "check": "I know how to escape a quote.",
    "steps": [
      {
        "label": "STEP 20.1",
        "type": "STEP",
        "show": "\\\" shows a double quote inside double quotes",
        "say": "బయట double quotes ఉన్నప్పుడు లోపల కూడా double quote చూపించాలంటే, ఆ లోపలి quote కి సరిగ్గా ముందు ఒక backslash పెట్టండి."
      },
      {
        "label": "STEP 20.2",
        "type": "STEP",
        "show": "\\' works for a single quote",
        "say": "అలాగే బయట single quotes ఉండి లోపల కూడా single quote చూపించాలంటే, backslash తర్వాత single quote పెట్టొచ్చు."
      },
      {
        "label": "STEP 20.3",
        "type": "STEP",
        "show": "The backslash is not printed",
        "say": "దీన్ని escape చేయడం అంటారు — Python కి ఆ లోపలి quote text ముగింపు కాదని చెప్పడానికే ఈ backslash, కాబట్టి output లో backslash కనిపించదు."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "బయట double quotes ఉన్నప్పుడు లోపల కూడా double quote చూపించాలంటే, ఆ లోపలి quote కి సరిగ్గా ముందు ఒక backslash పెట్టండి.",
      "అలాగే బయట single quotes ఉండి లోపల కూడా single quote చూపించాలంటే, backslash తర్వాత single quote పెట్టొచ్చు.",
      "దీన్ని escape చేయడం అంటారు — Python కి ఆ లోపలి quote text ముగింపు కాదని చెప్పడానికే ఈ backslash, కాబట్టి output లో backslash కనిపించదు."
    ]
  },
  {
    "id": "s21",
    "sceneNo": 21,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "EXPLAIN",
    "title": "Showing one backslash",
    "diagram": null,
    "check": "I know how to show a backslash.",
    "steps": [
      {
        "label": "STEP 21.1",
        "type": "STEP",
        "show": "Two backslashes show one",
        "say": "మరి అసలు output లోనే ఒక backslash symbol ని print చేయాలంటే ఏం చేయాలి? దాని కోసం మీరు రెండు backslashes వరుసగా రాయాలి."
      },
      {
        "label": "STEP 21.2",
        "type": "STEP",
        "show": "Example: \"One backslash: \\\\\"",
        "say": "ఉదాహరణకి, One backslash colon space రాసి ఆపై రెండు backslashes పెడితే output లో ఒకే ఒక backslash వస్తుంది."
      },
      {
        "label": "STEP 21.3",
        "type": "STEP",
        "show": "The first starts a code, the second is the code",
        "say": "ఎందుకంటే మొదటి backslash special code ని మొదలుపెడుతుంది, మరియు రెండో backslash అసలైన backslash character ని చూపించమని చెప్తుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "మరి అసలు output లోనే ఒక backslash symbol ని print చేయాలంటే ఏం చేయాలి? దాని కోసం మీరు రెండు backslashes వరుసగా రాయాలి.",
      "ఉదాహరణకి, One backslash colon space రాసి ఆపై రెండు backslashes పెడితే output లో ఒకే ఒక backslash వస్తుంది.",
      "ఎందుకంటే మొదటి backslash special code ని మొదలుపెడుతుంది, మరియు రెండో backslash అసలైన backslash character ని చూపించమని చెప్తుంది."
    ]
  },
  {
    "id": "s22",
    "sceneNo": 22,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "EXPLAIN",
    "title": "Try it: escapes.py",
    "diagram": null,
    "check": "I wrote escapes.py.",
    "steps": [
      {
        "label": "STEP 22.1",
        "type": "STEP",
        "show": "print(\"Line one\\nLine two\")",
        "say": "ఇప్పుడు escapes dot pie అనే file తయారు చేయండి. Line one లో quotes లోపల Line one, backslash n, Line two అని రాయండి."
      },
      {
        "label": "STEP 22.2",
        "type": "STEP",
        "show": "print(\"Name:\\tAsha\")",
        "say": "Line two లో Name colon, backslash t, Asha అని రాయండి."
      },
      {
        "label": "STEP 22.3",
        "type": "STEP",
        "show": "print(\"One backslash: \\\\\")",
        "say": "Line three లో One backslash colon తర్వాత రెండు backslashes పెట్టి, save చేసి file ని run చేయండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "ఇప్పుడు escapes dot pie అనే file తయారు చేయండి. Line one లో quotes లోపల Line one, backslash n, Line two అని రాయండి.",
      "Line two లో Name colon, backslash t, Asha అని రాయండి.",
      "Line three లో One backslash colon తర్వాత రెండు backslashes పెట్టి, save చేసి file ని run చేయండి."
    ]
  },
  {
    "id": "s23",
    "sceneNo": 23,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "EXPLAIN",
    "title": "Trace: Line one, new line, Line two",
    "diagram": null,
    "check": "I can trace backslash n.",
    "steps": [
      {
        "label": "STEP 23.1",
        "type": "STEP",
        "show": "Python reads: Line one",
        "say": "మొదటి line ఎలా నడుస్తుందో step by step trace చేద్దాం. Python left నుండి చదువుతూ మొదట Line one అనే text ని చూసి దాన్ని print చేస్తుంది."
      },
      {
        "label": "STEP 23.2",
        "type": "STEP",
        "show": "At backslash n it starts a new line",
        "say": "తర్వాత దానికి backslash n కనిపిస్తుంది. వెంటనే Python అక్కడే ఆగి, cursor ని కింద ఉన్న కొత్త line లోకి దించుతుంది."
      },
      {
        "label": "STEP 23.3",
        "type": "STEP",
        "show": "Then it prints: Line two",
        "say": "చివరగా మిగిలిన Line two అనే text ని చదివి, ఆ కొత్త line లో print చేస్తుంది. ఇలా ఒకే print రెండు lines ఇచ్చింది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "మొదటి line ఎలా నడుస్తుందో step by step trace చేద్దాం. Python left నుండి చదువుతూ మొదట Line one అనే text ని చూసి దాన్ని print చేస్తుంది.",
      "తర్వాత దానికి backslash n కనిపిస్తుంది. వెంటనే Python అక్కడే ఆగి, cursor ని కింద ఉన్న కొత్త line లోకి దించుతుంది.",
      "చివరగా మిగిలిన Line two అనే text ని చదివి, ఆ కొత్త line లో print చేస్తుంది. ఇలా ఒకే print రెండు lines ఇచ్చింది."
    ]
  },
  {
    "id": "s24",
    "sceneNo": 24,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "EXPLAIN",
    "title": "Read the output of escapes.py",
    "diagram": null,
    "check": "I can read the output of escapes.py.",
    "steps": [
      {
        "label": "STEP 24.1",
        "type": "STEP",
        "show": "Line one and Line two on two lines",
        "say": "మొదటి print statement మనకు Line one మరియు Line two ని రెండు వేర్వేరు lines లో చూపించింది."
      },
      {
        "label": "STEP 24.2",
        "type": "STEP",
        "show": "Name, a gap, then Asha",
        "say": "రెండో print statement Name colon తర్వాత ఒక వెడల్పైన tab gap ఇచ్చి Asha అని చూపిస్తుంది."
      },
      {
        "label": "STEP 24.3",
        "type": "STEP",
        "show": "One backslash: \\",
        "say": "మూడో print statement లో మనం రెండు backslashes రాసినా, output లో మాత్రం ఒకే ఒక backslash చక్కగా కనిపిస్తుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "మొదటి print statement మనకు Line one మరియు Line two ని రెండు వేర్వేరు lines లో చూపించింది.",
      "రెండో print statement Name colon తర్వాత ఒక వెడల్పైన tab gap ఇచ్చి Asha అని చూపిస్తుంది.",
      "మూడో print statement లో మనం రెండు backslashes రాసినా, output లో మాత్రం ఒకే ఒక backslash చక్కగా కనిపిస్తుంది."
    ]
  },
  {
    "id": "s25",
    "sceneNo": 25,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "MISTAKE",
    "title": "Trap 1: a Windows path",
    "diagram": null,
    "check": "I know the Windows path trap.",
    "steps": [
      {
        "label": "STEP 25.1",
        "type": "STEP",
        "show": "A Windows path has backslashes",
        "say": "ఇక్కడ Windows వాడే వాళ్లందరూ ఎదుర్కొనే ఒక పెద్ద trap గురించి తెలుసుకుందాం. Windows లో folder paths మధ్యలో backslashes ఉంటాయి, ఉదాహరణకి C colon backslash new."
      },
      {
        "label": "STEP 25.2",
        "type": "STEP",
        "show": "print(\"C:\\new\") prints C: then ew",
        "say": "మీరు దాన్ని అలాగే quotes లో పెట్టి print చేస్తే, Python ఆ backslash n ని new line code గా అనుకుంటుంది. అందుకే C colon తర్వాత కొత్త line లో e w అని print అవుతుంది."
      },
      {
        "label": "STEP 25.3",
        "type": "STEP",
        "show": "No error, but the output is wrong",
        "say": "ఇక్కడ ఎటువంటి red error రాదు కాబట్టి తొందరలో కనిపెట్టడం కష్టం, కానీ వచ్చే output మాత్రం పూర్తిగా తప్పుగా ఉంటుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "ఇక్కడ Windows వాడే వాళ్లందరూ ఎదుర్కొనే ఒక పెద్ద trap గురించి తెలుసుకుందాం. Windows లో folder paths మధ్యలో backslashes ఉంటాయి, ఉదాహరణకి C colon backslash new.",
      "మీరు దాన్ని అలాగే quotes లో పెట్టి print చేస్తే, Python ఆ backslash n ని new line code గా అనుకుంటుంది. అందుకే C colon తర్వాత కొత్త line లో e w అని print అవుతుంది.",
      "ఇక్కడ ఎటువంటి red error రాదు కాబట్టి తొందరలో కనిపెట్టడం కష్టం, కానీ వచ్చే output మాత్రం పూర్తిగా తప్పుగా ఉంటుంది."
    ]
  },
  {
    "id": "s26",
    "sceneNo": 26,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "EXPLAIN",
    "title": "Fix 1: two backslashes or r",
    "diagram": null,
    "check": "I know two fixes for backslashes.",
    "steps": [
      {
        "label": "STEP 26.1",
        "type": "STEP",
        "show": "Two backslashes: \"C:\\\\new\"",
        "say": "ఈ trap నుండి తప్పించుకోవడానికి మొదటి దారి: path లో ఉన్న ప్రతి backslash స్థానంలో రెండు backslashes వాడండి."
      },
      {
        "label": "STEP 26.2",
        "type": "STEP",
        "show": "Or put r before the quotes: r\"C:\\new\"",
        "say": "రెండో సులువైన దారి: quotes కి సరిగ్గా ముందు small r అనే letter పెట్టండి. ఇక్కడ r అంటే raw string — లోపల ఉన్న backslashes ని special codes లా చూడవద్దు అని Python కి చెప్తుంది."
      },
      {
        "label": "STEP 26.3",
        "type": "STEP",
        "show": "Both show C:\\new",
        "say": "ఈ రెండు పద్ధతులలో ఏది వాడినా output లో సరిగ్గా C colon backslash new అని వస్తుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "ఈ trap నుండి తప్పించుకోవడానికి మొదటి దారి: path లో ఉన్న ప్రతి backslash స్థానంలో రెండు backslashes వాడండి.",
      "రెండో సులువైన దారి: quotes కి సరిగ్గా ముందు small r అనే letter పెట్టండి. ఇక్కడ r అంటే raw string — లోపల ఉన్న backslashes ని special codes లా చూడవద్దు అని Python కి చెప్తుంది.",
      "ఈ రెండు పద్ధతులలో ఏది వాడినా output లో సరిగ్గా C colon backslash new అని వస్తుంది."
    ]
  },
  {
    "id": "s27",
    "sceneNo": 27,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "MISTAKE",
    "title": "Trap 2: a path with Users",
    "diagram": null,
    "check": "I can fix the Users path error.",
    "steps": [
      {
        "label": "STEP 27.1",
        "type": "STEP",
        "show": "print(\"C:\\Users\") gives an error",
        "say": "ఇంకో ముఖ్యమైన trap చూడండి. మీరు C colon backslash Users అని print చేయడానికి ప్రయత్నిస్తే వెంటనే ఒక error వస్తుంది."
      },
      {
        "label": "STEP 27.2",
        "type": "STEP",
        "show": "Last line: SyntaxError about a unicode escape",
        "say": "ఎందుకంటే backslash తర్వాత capital U కనిపించగానే Python దాన్ని unicode escape code అనుకుంటుంది. చివరి line లో SyntaxError: unicodeescape codec can't decode bytes అని వస్తుంది."
      },
      {
        "label": "STEP 27.3",
        "type": "STEP",
        "show": "Fix: r\"C:\\Users\" or \"C:\\\\Users\"",
        "say": "దీనికి fix చాలా సులువు: quotes ముందు r పెట్టి raw string గా రాయండి, లేదా రెండు backslashes వాడండి. ఈ రెండూ ఈ error ని పూర్తిగా తొలగిస్తాయి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 43,
    "lines": [
      "ఇంకో ముఖ్యమైన trap చూడండి. మీరు C colon backslash Users అని print చేయడానికి ప్రయత్నిస్తే వెంటనే ఒక error వస్తుంది.",
      "ఎందుకంటే backslash తర్వాత capital U కనిపించగానే Python దాన్ని unicode escape code అనుకుంటుంది. చివరి line లో SyntaxError: unicodeescape codec can't decode bytes అని వస్తుంది.",
      "దీనికి fix చాలా సులువు: quotes ముందు r పెట్టి raw string గా రాయండి, లేదా రెండు backslashes వాడండి. ఈ రెండూ ఈ error ని పూర్తిగా తొలగిస్తాయి."
    ]
  },
  {
    "id": "s28",
    "sceneNo": 28,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "TRY IT",
    "title": "Try it: backslash n",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 28.1",
        "type": "QUESTION",
        "show": "What does backslash n do?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. ఒక string లోపల backslash n పెడితే అది ఏం చేస్తుంది?"
      },
      {
        "label": "ANSWER 28.2",
        "type": "ANSWER",
        "show": "It starts a new line.",
        "say": "సమాధానం: అది అక్కడ నుండి ఒక కొత్త line ని మొదలుపెడుతుంది, తర్వాత వచ్చే text కింద line లో print అవుతుంది."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 27,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. ఒక string లోపల backslash n పెడితే అది ఏం చేస్తుంది?",
      "సమాధానం: అది అక్కడ నుండి ఒక కొత్త line ని మొదలుపెడుతుంది, తర్వాత వచ్చే text కింద line లో print అవుతుంది."
    ]
  },
  {
    "id": "s29",
    "sceneNo": 29,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "TRY IT",
    "title": "Try it: one backslash",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 29.1",
        "type": "QUESTION",
        "show": "How do you show one backslash?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. Output లో ఒకే ఒక backslash symbol ని చూపించాలంటే string లో ఏం type చేయాలి?"
      },
      {
        "label": "ANSWER 29.2",
        "type": "ANSWER",
        "show": "Type two backslashes.",
        "say": "సమాధానం: రెండు backslashes వరుసగా type చేయాలి, లేదా Windows path అయితే quotes ముందు r పెట్టాలి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 27,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. Output లో ఒకే ఒక backslash symbol ని చూపించాలంటే string లో ఏం type చేయాలి?",
      "సమాధానం: రెండు backslashes వరుసగా type చేయాలి, లేదా Windows path అయితే quotes ముందు r పెట్టాలి."
    ]
  },
  {
    "id": "s30",
    "sceneNo": 30,
    "chapter": "Chapter 3 - Idea 2: Special characters",
    "kind": "RECAP",
    "title": "Recap: special characters",
    "diagram": null,
    "check": "I can explain backslash codes.",
    "steps": [
      {
        "label": "STEP 30.1",
        "type": "STEP",
        "show": "Backslash codes: \\n, \\t, \\\\",
        "say": "Recap: Backslash n కొత్త line ఇస్తుంది, backslash t ఒక tab gap ఇస్తుంది, మరియు రెండు backslashes ఒక backslash చూపిస్తాయి. Windows paths కోసం r prefix లేదా రెండు backslashes వాడండి."
      }
    ],
    "accent": "#6D28D9",
    "estSec": 19,
    "lines": [
      "Recap: Backslash n కొత్త line ఇస్తుంది, backslash t ఒక tab gap ఇస్తుంది, మరియు రెండు backslashes ఒక backslash చూపిస్తాయి. Windows paths కోసం r prefix లేదా రెండు backslashes వాడండి."
    ]
  },
  {
    "id": "s31",
    "sceneNo": 31,
    "chapter": "Chapter 4 - Idea 3: Many lines and many items",
    "kind": "EXPLAIN",
    "title": "Many lines with triple quotes",
    "diagram": null,
    "check": "I know triple quotes.",
    "steps": [
      {
        "label": "STEP 31.1",
        "type": "STEP",
        "show": "Three quotes at both ends",
        "say": "ప్రతిసారి backslash n రాయకుండా చాలా lines ని ఒకేసారి రాయాలంటే triple quotes వాడొచ్చు — అంటే మొదట మరియు చివర వరుసగా మూడు quotation marks పెట్టడం."
      },
      {
        "label": "STEP 31.2",
        "type": "STEP",
        "show": "Lines inside are kept as typed",
        "say": "ఈ triple quotes మధ్యలో మీరు Enter నొక్కి ఎన్ని lines లో రాస్తే, Python ఆ line breaks అన్నిటినీ అచ్చం అలాగే భద్రంగా ఉంచుతుంది."
      },
      {
        "label": "STEP 31.3",
        "type": "STEP",
        "show": "Close with three quotes",
        "say": "చివరగా మళ్లీ మూడు quotation marks తో దాన్ని close చేయాలి, అప్పుడే string ముగిసినట్టు Python కి తెలుస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 43,
    "lines": [
      "ప్రతిసారి backslash n రాయకుండా చాలా lines ని ఒకేసారి రాయాలంటే triple quotes వాడొచ్చు — అంటే మొదట మరియు చివర వరుసగా మూడు quotation marks పెట్టడం.",
      "ఈ triple quotes మధ్యలో మీరు Enter నొక్కి ఎన్ని lines లో రాస్తే, Python ఆ line breaks అన్నిటినీ అచ్చం అలాగే భద్రంగా ఉంచుతుంది.",
      "చివరగా మళ్లీ మూడు quotation marks తో దాన్ని close చేయాలి, అప్పుడే string ముగిసినట్టు Python కి తెలుస్తుంది."
    ]
  },
  {
    "id": "s32",
    "sceneNo": 32,
    "chapter": "Chapter 4 - Idea 3: Many lines and many items",
    "kind": "EXPLAIN",
    "title": "Try it: triple_quotes.py",
    "diagram": null,
    "check": "I wrote triple_quotes.py.",
    "steps": [
      {
        "label": "STEP 32.1",
        "type": "STEP",
        "show": "print(\"\"\"Line one",
        "say": "ఇప్పుడు triple underscore quotes dot pie అనే file చేయండి. Line one లో print, round bracket, మూడు double quotes పెట్టి Line one అని రాసి Enter నొక్కండి."
      },
      {
        "label": "STEP 32.2",
        "type": "STEP",
        "show": "Line two",
        "say": "రెండో line లో నేరుగా Line two అని type చేసి మళ్లీ Enter నొక్కండి."
      },
      {
        "label": "STEP 32.3",
        "type": "STEP",
        "show": "Line three\"\"\")",
        "say": "మూడో line లో Line three అని రాసి, వెంటనే మూడు double quotes మరియు closing round bracket పెట్టండి. Save చేసి run చేస్తే మూడు lines అలాగే వస్తాయి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 43,
    "lines": [
      "ఇప్పుడు triple underscore quotes dot pie అనే file చేయండి. Line one లో print, round bracket, మూడు double quotes పెట్టి Line one అని రాసి Enter నొక్కండి.",
      "రెండో line లో నేరుగా Line two అని type చేసి మళ్లీ Enter నొక్కండి.",
      "మూడో line లో Line three అని రాసి, వెంటనే మూడు double quotes మరియు closing round bracket పెట్టండి. Save చేసి run చేస్తే మూడు lines అలాగే వస్తాయి."
    ]
  },
  {
    "id": "s33",
    "sceneNo": 33,
    "chapter": "Chapter 4 - Idea 3: Many lines and many items",
    "kind": "EXPLAIN",
    "title": "Print with commas",
    "diagram": null,
    "check": "I know print with commas.",
    "steps": [
      {
        "label": "STEP 33.1",
        "type": "STEP",
        "show": "print can show several texts",
        "say": "ఒక్క print function లోపల కేవలం ఒకే string కాకుండా, ఒకేసారి అనేక వేర్వేరు strings లేదా items ని కూడా ఇవ్వవచ్చు."
      },
      {
        "label": "STEP 33.2",
        "type": "STEP",
        "show": "Separate them with commas",
        "say": "ఆ వేర్వేరు strings మధ్యలో మనం commas పెట్టి Python కి అవి వేర్వేరు items అని చెప్తాం."
      },
      {
        "label": "STEP 33.3",
        "type": "STEP",
        "show": "Python puts a space between them",
        "say": "మీరు comma పెట్టిన ప్రతి చోటా, output చూపించేటప్పుడు Python తనంతట తానుగా వాటి మధ్య ఒక space జత చేస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 43,
    "lines": [
      "ఒక్క print function లోపల కేవలం ఒకే string కాకుండా, ఒకేసారి అనేక వేర్వేరు strings లేదా items ని కూడా ఇవ్వవచ్చు.",
      "ఆ వేర్వేరు strings మధ్యలో మనం commas పెట్టి Python కి అవి వేర్వేరు items అని చెప్తాం.",
      "మీరు comma పెట్టిన ప్రతి చోటా, output చూపించేటప్పుడు Python తనంతట తానుగా వాటి మధ్య ఒక space జత చేస్తుంది."
    ]
  },
  {
    "id": "s34",
    "sceneNo": 34,
    "chapter": "Chapter 4 - Idea 3: Many lines and many items",
    "kind": "EXPLAIN",
    "title": "Try it: commas.py",
    "diagram": null,
    "check": "I wrote commas.py.",
    "steps": [
      {
        "label": "STEP 34.1",
        "type": "STEP",
        "show": "print(\"Hello\", \"world\")",
        "say": "ఇప్పుడు commas dot pie అనే కొత్త file తయారు చేయండి. Line one లో Hello ఒక string గా, తర్వాత comma ఇచ్చి world ఇంకో string గా రాయండి."
      },
      {
        "label": "STEP 34.2",
        "type": "STEP",
        "show": "print(\"Hello, world\")",
        "say": "Line two లో మొత్తాన్ని ఒకే string లోపల పెట్టి, quotes లోపలే comma ఉంచి Hello comma world అని రాయండి."
      },
      {
        "label": "STEP 34.3",
        "type": "STEP",
        "show": "print(\"Python\", \"is\", \"fun\")",
        "say": "Line three లో Python, is, fun అనే three వేర్వేరు strings ని commas తో వేరు చేసి రాసి, save చేసి run చేయండి."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 43,
    "lines": [
      "ఇప్పుడు commas dot pie అనే కొత్త file తయారు చేయండి. Line one లో Hello ఒక string గా, తర్వాత comma ఇచ్చి world ఇంకో string గా రాయండి.",
      "Line two లో మొత్తాన్ని ఒకే string లోపల పెట్టి, quotes లోపలే comma ఉంచి Hello comma world అని రాయండి.",
      "Line three లో Python, is, fun అనే three వేర్వేరు strings ని commas తో వేరు చేసి రాసి, save చేసి run చేయండి."
    ]
  },
  {
    "id": "s35",
    "sceneNo": 35,
    "chapter": "Chapter 4 - Idea 3: Many lines and many items",
    "kind": "EXPLAIN",
    "title": "Comma inside or outside?",
    "diagram": null,
    "check": "I can tell the two commas apart.",
    "steps": [
      {
        "label": "STEP 35.1",
        "type": "STEP",
        "show": "Inside the quotes, a comma is just text",
        "say": "రెండు commas మధ్య తేడాను జాగ్రత్తగా గమనించండి. Quotation marks లోపల రాసిన comma ఒక సాధారణ text అక్షరం మాత్రమే, అది output లో అలాగే కనిపిస్తుంది."
      },
      {
        "label": "STEP 35.2",
        "type": "STEP",
        "show": "Outside, a comma separates items",
        "say": "కానీ quotation marks బయట పెట్టిన comma items ని విడదీసే separator లా పనిచేస్తుంది — ఆ comma output లో కనిపించదు."
      },
      {
        "label": "STEP 35.3",
        "type": "STEP",
        "show": "Output: Hello world, then Hello, world",
        "say": "అందుకే మొదటి line లో comma లేకుండా Hello world అని వస్తుంది, రెండో line లో మాత్రం comma తో సహా Hello comma world అని print అవుతుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 43,
    "lines": [
      "రెండు commas మధ్య తేడాను జాగ్రత్తగా గమనించండి. Quotation marks లోపల రాసిన comma ఒక సాధారణ text అక్షరం మాత్రమే, అది output లో అలాగే కనిపిస్తుంది.",
      "కానీ quotation marks బయట పెట్టిన comma items ని విడదీసే separator లా పనిచేస్తుంది — ఆ comma output లో కనిపించదు.",
      "అందుకే మొదటి line లో comma లేకుండా Hello world అని వస్తుంది, రెండో line లో మాత్రం comma తో సహా Hello comma world అని print అవుతుంది."
    ]
  },
  {
    "id": "s36",
    "sceneNo": 36,
    "chapter": "Chapter 4 - Idea 3: Many lines and many items",
    "kind": "TRY IT",
    "title": "Try it: predict commas",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 36.1",
        "type": "QUESTION",
        "show": "What does print('A', 'B') show?",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. print brackets లో single quotes లో A, comma, single quotes లో B అని రాస్తే output ఏం వస్తుంది?"
      },
      {
        "label": "ANSWER 36.2",
        "type": "ANSWER",
        "show": "A B",
        "say": "సమాధానం: A, మధ్యలో ఒక space, తర్వాత B అని వస్తుంది. Quotes బయట ఉన్న comma print కాదు, దాని బదులు ఒక space వస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 27,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. print brackets లో single quotes లో A, comma, single quotes లో B అని రాస్తే output ఏం వస్తుంది?",
      "సమాధానం: A, మధ్యలో ఒక space, తర్వాత B అని వస్తుంది. Quotes బయట ఉన్న comma print కాదు, దాని బదులు ఒక space వస్తుంది."
    ]
  },
  {
    "id": "s37",
    "sceneNo": 37,
    "chapter": "Chapter 4 - Idea 3: Many lines and many items",
    "kind": "TRY IT",
    "title": "Try it: three lines",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 37.1",
        "type": "QUESTION",
        "show": "How can one print show three lines?",
        "say": "Next question. ఇక్కడ pause చేసి చెప్పండి. కేవలం ఒకే ఒక్క print statement వాడి three lines ని ఎలా print చేయవచ్చు?"
      },
      {
        "label": "ANSWER 37.2",
        "type": "ANSWER",
        "show": "Use backslash n, or triple quotes.",
        "say": "సమాధానం: రెండు పద్ధతులు ఉన్నాయి — lines మధ్యలో backslash n వాడొచ్చు, లేదా మొదట చివర triple quotes పెట్టి మూడు lines లో రాయొచ్చు."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 27,
    "lines": [
      "Next question. ఇక్కడ pause చేసి చెప్పండి. కేవలం ఒకే ఒక్క print statement వాడి three lines ని ఎలా print చేయవచ్చు?",
      "సమాధానం: రెండు పద్ధతులు ఉన్నాయి — lines మధ్యలో backslash n వాడొచ్చు, లేదా మొదట చివర triple quotes పెట్టి మూడు lines లో రాయొచ్చు."
    ]
  },
  {
    "id": "s38",
    "sceneNo": 38,
    "chapter": "Chapter 4 - Idea 3: Many lines and many items",
    "kind": "RECAP",
    "title": "Recap: many lines, many items",
    "diagram": null,
    "check": "I can explain triple quotes and commas.",
    "steps": [
      {
        "label": "STEP 38.1",
        "type": "STEP",
        "show": "Triple quotes; commas",
        "say": "Recap: చాలా lines కోసం triple quotes వాడతాం, మరియు ఒకే print లో చాలా items చూపించడానికి బయట commas పెడితే Python వాటి మధ్య space ఇస్తుంది."
      }
    ],
    "accent": "#1D4ED8",
    "estSec": 19,
    "lines": [
      "Recap: చాలా lines కోసం triple quotes వాడతాం, మరియు ఒకే print లో చాలా items చూపించడానికి బయట commas పెడితే Python వాటి మధ్య space ఇస్తుంది."
    ]
  },
  {
    "id": "s39",
    "sceneNo": 39,
    "chapter": "Chapter 5 - Go deeper: sep and end",
    "kind": "EXPLAIN",
    "title": "Go deeper: sep",
    "diagram": null,
    "check": "I know sep.",
    "steps": [
      {
        "label": "STEP 39.1",
        "type": "STEP",
        "show": "sep changes what goes between items",
        "say": "ఇప్పుడు print లో ఇంకో రెండు ఉపయోగకరమైన extras చూద్దాం. మొదటిది sep — అంటే separator. Comma పెట్టినప్పుడు వచ్చే default space బదులు items మధ్య వేరే ఏదైనా పెట్టడానికి sep వాడతాం."
      },
      {
        "label": "STEP 39.2",
        "type": "STEP",
        "show": "print(\"A\", \"B\", \"C\", sep=\"-\")",
        "say": "ఉదాహరణకి, print లో A, B, C అని ఇచ్చి, చివర comma తర్వాత sep equals double quotes లో hyphen ఇస్తే, items మధ్య hyphen పెట్టమని Python కి చెప్తున్నాం."
      },
      {
        "label": "STEP 39.3",
        "type": "STEP",
        "show": "Output: A-B-C",
        "say": "దీన్ని run చేసినప్పుడు output లో A hyphen B hyphen C అని వస్తుంది. Dates లేదా phone numbers format చేయడానికి ఇది చాలా బాగా ఉపయోగపడుతుంది."
      }
    ],
    "accent": "#D97706",
    "estSec": 43,
    "lines": [
      "ఇప్పుడు print లో ఇంకో రెండు ఉపయోగకరమైన extras చూద్దాం. మొదటిది sep — అంటే separator. Comma పెట్టినప్పుడు వచ్చే default space బదులు items మధ్య వేరే ఏదైనా పెట్టడానికి sep వాడతాం.",
      "ఉదాహరణకి, print లో A, B, C అని ఇచ్చి, చివర comma తర్వాత sep equals double quotes లో hyphen ఇస్తే, items మధ్య hyphen పెట్టమని Python కి చెప్తున్నాం.",
      "దీన్ని run చేసినప్పుడు output లో A hyphen B hyphen C అని వస్తుంది. Dates లేదా phone numbers format చేయడానికి ఇది చాలా బాగా ఉపయోగపడుతుంది."
    ]
  },
  {
    "id": "s40",
    "sceneNo": 40,
    "chapter": "Chapter 5 - Go deeper: sep and end",
    "kind": "EXPLAIN",
    "title": "Go deeper: end",
    "diagram": null,
    "check": "I know end.",
    "steps": [
      {
        "label": "STEP 40.1",
        "type": "STEP",
        "show": "end changes what print writes at the end",
        "say": "రెండో extra పేరు end. సాధారణంగా ప్రతి print పూర్తయిన తర్వాత Python కొత్త line లోకి వెళ్తుంది. ఆ చివరిలో ఏం రాయాలో మార్చడానికి end వాడతాం."
      },
      {
        "label": "STEP 40.2",
        "type": "STEP",
        "show": "print(\"Loading\", end=\"...\")",
        "say": "ఉదాహరణకి, print లో Loading అని రాసి comma తర్వాత end equals quotes లో మూడు చుక్కలు ఇస్తే, Python కొత్త line లోకి వెళ్లకుండా ఆ మూడు చుక్కలు పెట్టి అక్కడే ఆగుతుంది."
      },
      {
        "label": "STEP 40.3",
        "type": "STEP",
        "show": "The next print continues on the same line",
        "say": "దాని వల్ల తర్వాతి print లో done అని రాస్తే, అది కొత్త line లో కాకుండా అదే line లో కొనసాగి Loading dot dot dot done అని కలిసి వస్తుంది."
      }
    ],
    "accent": "#D97706",
    "estSec": 43,
    "lines": [
      "రెండో extra పేరు end. సాధారణంగా ప్రతి print పూర్తయిన తర్వాత Python కొత్త line లోకి వెళ్తుంది. ఆ చివరిలో ఏం రాయాలో మార్చడానికి end వాడతాం.",
      "ఉదాహరణకి, print లో Loading అని రాసి comma తర్వాత end equals quotes లో మూడు చుక్కలు ఇస్తే, Python కొత్త line లోకి వెళ్లకుండా ఆ మూడు చుక్కలు పెట్టి అక్కడే ఆగుతుంది.",
      "దాని వల్ల తర్వాతి print లో done అని రాస్తే, అది కొత్త line లో కాకుండా అదే line లో కొనసాగి Loading dot dot dot done అని కలిసి వస్తుంది."
    ]
  },
  {
    "id": "s41",
    "sceneNo": 41,
    "chapter": "Chapter 5 - Go deeper: sep and end",
    "kind": "EXPLAIN",
    "title": "Try it: sep_end.py",
    "diagram": null,
    "check": "I wrote sep_end.py.",
    "steps": [
      {
        "label": "STEP 41.1",
        "type": "STEP",
        "show": "Line 1: print(\"A\", \"B\", \"C\", sep=\"-\")",
        "say": "ఇప్పుడు sep underscore end dot pie అనే file చేయండి. Line one లో A, B, C మరియు sep equals hyphen రాయండి."
      },
      {
        "label": "STEP 41.2",
        "type": "STEP",
        "show": "Line 2: print(\"Loading\", end=\"...\")",
        "say": "Line two లో Loading మరియు end equals three dots రాయండి."
      },
      {
        "label": "STEP 41.3",
        "type": "STEP",
        "show": "Line 3: print(\"done\")",
        "say": "Line three లో కేవలం print done అని రాసి save చేసి run చేయండి. Output లో మొదటి line A-B-C, రెండో line Loading...done అని వస్తుంది."
      }
    ],
    "accent": "#D97706",
    "estSec": 43,
    "lines": [
      "ఇప్పుడు sep underscore end dot pie అనే file చేయండి. Line one లో A, B, C మరియు sep equals hyphen రాయండి.",
      "Line two లో Loading మరియు end equals three dots రాయండి.",
      "Line three లో కేవలం print done అని రాసి save చేసి run చేయండి. Output లో మొదటి line A-B-C, రెండో line Loading...done అని వస్తుంది."
    ]
  },
  {
    "id": "s42",
    "sceneNo": 42,
    "chapter": "Chapter 5 - Go deeper: sep and end",
    "kind": "TRY IT",
    "title": "Try it: sep",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 42.1",
        "type": "QUESTION",
        "show": "Show A-B-C with one print and sep.",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. కేవలం ఒకే print మరియు sep ఉపయోగించి A hyphen B hyphen C ని print చేసే code ఏంటి?"
      },
      {
        "label": "ANSWER 42.2",
        "type": "ANSWER",
        "show": "print(\"A\", \"B\", \"C\", sep=\"-\")",
        "say": "సమాధానం: print brackets లో A, B, C ని strings గా ఇచ్చి, చివర comma తర్వాత sep equals hyphen అని quotes లో ఇవ్వాలి."
      }
    ],
    "accent": "#D97706",
    "estSec": 27,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి చెప్పండి. కేవలం ఒకే print మరియు sep ఉపయోగించి A hyphen B hyphen C ని print చేసే code ఏంటి?",
      "సమాధానం: print brackets లో A, B, C ని strings గా ఇచ్చి, చివర comma తర్వాత sep equals hyphen అని quotes లో ఇవ్వాలి."
    ]
  },
  {
    "id": "s43",
    "sceneNo": 43,
    "chapter": "Chapter 5 - Go deeper: sep and end",
    "kind": "RECAP",
    "title": "Recap: sep and end",
    "diagram": null,
    "check": "I can explain sep and end.",
    "steps": [
      {
        "label": "STEP 43.1",
        "type": "STEP",
        "show": "sep: between items. end: at the end.",
        "say": "Recap: sep అనేది items మధ్య ఏ symbol రావాలో నిర్ణయిస్తుంది, మరియు end అనేది ఆ print పూర్తయ్యాక చివరిలో ఏం రావాలో మారుస్తుంది."
      }
    ],
    "accent": "#D97706",
    "estSec": 19,
    "lines": [
      "Recap: sep అనేది items మధ్య ఏ symbol రావాలో నిర్ణయిస్తుంది, మరియు end అనేది ఆ print పూర్తయ్యాక చివరిలో ఏం రావాలో మారుస్తుంది."
    ]
  },
  {
    "id": "s44",
    "sceneNo": 44,
    "chapter": "Chapter 6 - Mistakes and finish",
    "kind": "MISTAKE",
    "title": "Mistake 1: different quotes",
    "diagram": null,
    "check": "I can fix mismatched quotes.",
    "steps": [
      {
        "label": "STEP 44.1",
        "type": "STEP",
        "show": "Code: print(\"Hello')",
        "say": "Mistake one చూడండి: ఒక string ని double quote తో మొదలుపెట్టి, చివర పొరపాటున single quote తో close చేశారు."
      },
      {
        "label": "STEP 44.2",
        "type": "STEP",
        "show": "Last line: SyntaxError: unterminated string literal",
        "say": "దీన్ని run చేస్తే చివరి line లో SyntaxError: unterminated string literal అని వస్తుంది. Double quote కి జత దొరకలేదని దాని అర్థం."
      },
      {
        "label": "STEP 44.3",
        "type": "STEP",
        "show": "Fix: use a matching pair",
        "say": "Fix: ఎప్పుడూ రెండు వైపులా ఒకే రకమైన matching pair వాడండి — రెండు double quotes లేదా రెండు single quotes."
      }
    ],
    "accent": "#059669",
    "estSec": 43,
    "lines": [
      "Mistake one చూడండి: ఒక string ని double quote తో మొదలుపెట్టి, చివర పొరపాటున single quote తో close చేశారు.",
      "దీన్ని run చేస్తే చివరి line లో SyntaxError: unterminated string literal అని వస్తుంది. Double quote కి జత దొరకలేదని దాని అర్థం.",
      "Fix: ఎప్పుడూ రెండు వైపులా ఒకే రకమైన matching pair వాడండి — రెండు double quotes లేదా రెండు single quotes."
    ]
  },
  {
    "id": "s45",
    "sceneNo": 45,
    "chapter": "Chapter 6 - Mistakes and finish",
    "kind": "MISTAKE",
    "title": "Mistake 2: same quotes inside",
    "diagram": null,
    "check": "I can fix quotes inside text.",
    "steps": [
      {
        "label": "STEP 45.1",
        "type": "STEP",
        "show": "Code: print(\"She said \"hello\"\")",
        "say": "Mistake two చూడండి: బయట double quotes పెట్టి, లోపల కూడా hello చుట్టూ మామూలు double quotes పెట్టారు."
      },
      {
        "label": "STEP 45.2",
        "type": "STEP",
        "show": "Last line: SyntaxError: invalid syntax. Is this intended to be part of",
        "say": "Python దాన్ని చదువుతూ hello ముందున్న quote దగ్గరే string అయిపోయిందని అనుకుని SyntaxError చూపిస్తుంది. Python three point fourteen లో ఇది string భాగమేనా అని hint కూడా ఇస్తుంది."
      },
      {
        "label": "STEP 45.3",
        "type": "STEP",
        "show": "Fix: wrap with single quotes or use a backslash",
        "say": "Fix: బయట single quotes పెట్టి లోపల double quotes వాడండి, లేదా లోపలి double quotes ముందు backslash పెట్టండి."
      }
    ],
    "accent": "#059669",
    "estSec": 43,
    "lines": [
      "Mistake two చూడండి: బయట double quotes పెట్టి, లోపల కూడా hello చుట్టూ మామూలు double quotes పెట్టారు.",
      "Python దాన్ని చదువుతూ hello ముందున్న quote దగ్గరే string అయిపోయిందని అనుకుని SyntaxError చూపిస్తుంది. Python three point fourteen లో ఇది string భాగమేనా అని hint కూడా ఇస్తుంది.",
      "Fix: బయట single quotes పెట్టి లోపల double quotes వాడండి, లేదా లోపలి double quotes ముందు backslash పెట్టండి."
    ]
  },
  {
    "id": "s46",
    "sceneNo": 46,
    "chapter": "Chapter 6 - Mistakes and finish",
    "kind": "EXPLAIN",
    "title": "Safe habits",
    "diagram": null,
    "check": "I know safe habits for text.",
    "steps": [
      {
        "label": "STEP 46.1",
        "type": "STEP",
        "show": "Count your quotes: they come in pairs",
        "say": "Strings రాసేటప్పుడు ఈ మూడు మంచి అలవాట్లు పాటించండి. మొదటిది: quotes ఎప్పుడూ జంటగా ఉన్నాయో లేదో లెక్కించండి."
      },
      {
        "label": "STEP 46.2",
        "type": "STEP",
        "show": "VS Code colours a string in one colour",
        "say": "రెండోది: VS Code ఒక string మొత్తాన్ని ఒకే colour లో చూపిస్తుంది. Colour ఎక్కడైనా మారిపోయిందంటే అక్కడ quote తప్పు ఉందని వెంటనే గుర్తించవచ్చు."
      },
      {
        "label": "STEP 46.3",
        "type": "STEP",
        "show": "Run often: test small steps",
        "say": "మూడోది: వంద lines రాశాక కాకుండా, ప్రతి రెండు మూడు lines రాసిన వెంటనే save చేసి run చేస్తూ test చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 43,
    "lines": [
      "Strings రాసేటప్పుడు ఈ మూడు మంచి అలవాట్లు పాటించండి. మొదటిది: quotes ఎప్పుడూ జంటగా ఉన్నాయో లేదో లెక్కించండి.",
      "రెండోది: VS Code ఒక string మొత్తాన్ని ఒకే colour లో చూపిస్తుంది. Colour ఎక్కడైనా మారిపోయిందంటే అక్కడ quote తప్పు ఉందని వెంటనే గుర్తించవచ్చు.",
      "మూడోది: వంద lines రాశాక కాకుండా, ప్రతి రెండు మూడు lines రాసిన వెంటనే save చేసి run చేస్తూ test చేయండి."
    ]
  },
  {
    "id": "s47",
    "sceneNo": 47,
    "chapter": "Chapter 6 - Mistakes and finish",
    "kind": "TRY IT",
    "title": "Try it: fix the line",
    "diagram": null,
    "check": "",
    "steps": [
      {
        "label": "QUESTION 47.1",
        "type": "QUESTION",
        "show": "Fix this line: print('Hello\")",
        "say": "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, ఒక వైపు single quote మరియు ఇంకో వైపు double quote ఉన్న ఈ line ని ఎలా సరిచేస్తారో చెప్పండి."
      },
      {
        "label": "ANSWER 47.2",
        "type": "ANSWER",
        "show": "print(\"Hello\") or print('Hello')",
        "say": "సమాధానం: రెండు వైపులా matching quotes పెట్టాలి — అంటే రెండూ double quotes గానీ లేదా రెండూ single quotes గానీ ఉండాలి."
      }
    ],
    "accent": "#059669",
    "estSec": 27,
    "lines": [
      "ఇప్పుడు మీరు try చేయండి. ఇక్కడ pause చేసి, ఒక వైపు single quote మరియు ఇంకో వైపు double quote ఉన్న ఈ line ని ఎలా సరిచేస్తారో చెప్పండి.",
      "సమాధానం: రెండు వైపులా matching quotes పెట్టాలి — అంటే రెండూ double quotes గానీ లేదా రెండూ single quotes గానీ ఉండాలి."
    ]
  },
  {
    "id": "s48",
    "sceneNo": 48,
    "chapter": "Chapter 6 - Mistakes and finish",
    "kind": "EXPLAIN",
    "title": "Your checklist",
    "diagram": null,
    "check": "I can check my own work.",
    "steps": [
      {
        "label": "STEP 48.1",
        "type": "STEP",
        "show": "You can print text with both kinds of quotes",
        "say": "ఈ రోజు మీరు single మరియు double quotes రెండింటితోనూ text ని సరిగ్గా print చేయడం నేర్చుకున్నారు."
      },
      {
        "label": "STEP 48.2",
        "type": "STEP",
        "show": "You know backslash n, t and two backslashes",
        "say": "Backslash n తో కొత్త line, backslash t తో tab gap, మరియు రెండు backslashes తో ఒక backslash చూపించడం అలాగే Windows path traps ని సరిచేయడం తెలుసుకున్నారు."
      },
      {
        "label": "STEP 48.3",
        "type": "STEP",
        "show": "You can print many lines and many items",
        "say": "Triple quotes తో చాలా lines, commas తో అనేక items, మరియు sep, end లతో అందంగా print చేయడం కూడా మీరు చేయగలరు."
      }
    ],
    "accent": "#059669",
    "estSec": 43,
    "lines": [
      "ఈ రోజు మీరు single మరియు double quotes రెండింటితోనూ text ని సరిగ్గా print చేయడం నేర్చుకున్నారు.",
      "Backslash n తో కొత్త line, backslash t తో tab gap, మరియు రెండు backslashes తో ఒక backslash చూపించడం అలాగే Windows path traps ని సరిచేయడం తెలుసుకున్నారు.",
      "Triple quotes తో చాలా lines, commas తో అనేక items, మరియు sep, end లతో అందంగా print చేయడం కూడా మీరు చేయగలరు."
    ]
  },
  {
    "id": "s49",
    "sceneNo": 49,
    "chapter": "Chapter 6 - Mistakes and finish",
    "kind": "EXPLAIN",
    "title": "How to review this video",
    "diagram": null,
    "check": "I know when to review.",
    "steps": [
      {
        "label": "STEP 49.1",
        "type": "STEP",
        "show": "Review after 1 day",
        "say": "ఈ video లోని concepts శాశ్వతంగా గుర్తుండాలంటే, రేపు అంటే one day తర్వాత ఒక పది నిమిషాలు notes చూడకుండా గుర్తు తెచ్చుకోండి."
      },
      {
        "label": "STEP 49.2",
        "type": "STEP",
        "show": "Review again after 1 week",
        "say": "తర్వాత one week తర్వాత మళ్లీ quiz మరియు examples ని ఒకసారి practice చేయండి."
      },
      {
        "label": "STEP 49.3",
        "type": "STEP",
        "show": "And once more after 1 month",
        "say": "చివరగా one month తర్వాత ఇంకోసారి review చేస్తే ఇక ఇవి ఎప్పటికీ మర్చిపోరు."
      }
    ],
    "accent": "#059669",
    "estSec": 43,
    "lines": [
      "ఈ video లోని concepts శాశ్వతంగా గుర్తుండాలంటే, రేపు అంటే one day తర్వాత ఒక పది నిమిషాలు notes చూడకుండా గుర్తు తెచ్చుకోండి.",
      "తర్వాత one week తర్వాత మళ్లీ quiz మరియు examples ని ఒకసారి practice చేయండి.",
      "చివరగా one month తర్వాత ఇంకోసారి review చేస్తే ఇక ఇవి ఎప్పటికీ మర్చిపోరు."
    ]
  },
  {
    "id": "s50",
    "sceneNo": 50,
    "chapter": "Chapter 6 - Mistakes and finish",
    "kind": "EXPLAIN",
    "title": "Your next step",
    "diagram": null,
    "check": "I know my next step.",
    "steps": [
      {
        "label": "STEP 50.1",
        "type": "STEP",
        "show": "Next: Video 10: Comments and habits",
        "say": "తర్వాతి Video ten లో మనం comments మరియు clean code రాసే మంచి అలవాట్ల గురించి నేర్చుకుంటాం."
      },
      {
        "label": "STEP 50.2",
        "type": "STEP",
        "show": "You will learn to leave notes in code",
        "say": "Python run చేయని విధంగా మన కోసం code లోపలే notes ఎలా రాసుకోవాలో అక్కడ చూద్దాం."
      },
      {
        "label": "STEP 50.3",
        "type": "STEP",
        "show": "Keep your notebook ready",
        "say": "మీ notebook మరియు error log ని ఎప్పటిలాగే పక్కన సిద్ధంగా ఉంచుకోండి."
      }
    ],
    "accent": "#059669",
    "estSec": 43,
    "lines": [
      "తర్వాతి Video ten లో మనం comments మరియు clean code రాసే మంచి అలవాట్ల గురించి నేర్చుకుంటాం.",
      "Python run చేయని విధంగా మన కోసం code లోపలే notes ఎలా రాసుకోవాలో అక్కడ చూద్దాం.",
      "మీ notebook మరియు error log ని ఎప్పటిలాగే పక్కన సిద్ధంగా ఉంచుకోండి."
    ]
  },
  {
    "id": "s51",
    "sceneNo": 51,
    "chapter": "Chapter 6 - Mistakes and finish",
    "kind": "RECAP",
    "title": "Final recap",
    "diagram": null,
    "check": "I can explain all the ideas.",
    "steps": [
      {
        "label": "STEP 51.1",
        "type": "STEP",
        "show": "Strings, special characters, many lines",
        "say": "Final recap: Strings మరియు quotes, backslash special characters, triple quotes, commas, sep, end — ఈ రోజు మనం పూర్తిగా నేర్చుకున్నాం."
      },
      {
        "label": "STEP 51.2",
        "type": "STEP",
        "show": "Quotes come in matching pairs",
        "say": "ఎప్పుడూ quotes జంటగా ఉండాలని, మరియు Windows paths లో r prefix లేదా రెండు backslashes వాడాలని గుర్తుంచుకోండి."
      },
      {
        "label": "STEP 51.3",
        "type": "STEP",
        "show": "You control the pace",
        "say": "నేర్చుకునే వేగం పూర్తిగా మీ చేతిలోనే ఉంది, అస్సలు తొందర పడకుండా ప్రతి example ని సొంతంగా try చేయండి."
      }
    ],
    "accent": "#059669",
    "estSec": 43,
    "lines": [
      "Final recap: Strings మరియు quotes, backslash special characters, triple quotes, commas, sep, end — ఈ రోజు మనం పూర్తిగా నేర్చుకున్నాం.",
      "ఎప్పుడూ quotes జంటగా ఉండాలని, మరియు Windows paths లో r prefix లేదా రెండు backslashes వాడాలని గుర్తుంచుకోండి.",
      "నేర్చుకునే వేగం పూర్తిగా మీ చేతిలోనే ఉంది, అస్సలు తొందర పడకుండా ప్రతి example ని సొంతంగా try చేయండి."
    ]
  },
  {
    "id": "s52",
    "sceneNo": 52,
    "chapter": "Chapter 6 - Mistakes and finish",
    "kind": "EXPLAIN",
    "title": "Next: Video 10",
    "diagram": "next_v10",
    "check": "",
    "steps": [
      {
        "label": "STEP 52.1",
        "type": "STEP",
        "show": "Next Video 10: Comments & Habits for Readable Code",
        "say": "తర్వాత Video ten లో మనం code లో comments ఎలా రాయాలి, మరియు ఇతరులకు సులభంగా అర్థమయ్యేలా clean code ఎలా ఉంచాలో చూద్దాం."
      },
      {
        "label": "STEP 52.2",
        "type": "STEP",
        "show": "See you in Video 10 — మళ్ళీ కలుద్దాం!",
        "say": "Video ten లో మళ్ళీ కలుద్దాం! Phase one మొదటి పాఠం పూర్తి చేసినందుకు అభినందనలు మరియు ధన్యవాదాలు."
      }
    ],
    "accent": "#059669",
    "estSec": 27,
    "lines": [
      "తర్వాత Video ten లో మనం code లో comments ఎలా రాయాలి, మరియు ఇతరులకు సులభంగా అర్థమయ్యేలా clean code ఎలా ఉంచాలో చూద్దాం.",
      "Video ten లో మళ్ళీ కలుద్దాం! Phase one మొదటి పాఠం పూర్తి చేసినందుకు అభినందనలు మరియు ధన్యవాదాలు."
    ]
  }
];
