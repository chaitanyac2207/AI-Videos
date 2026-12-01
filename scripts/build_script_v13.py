import json

scenes = [
  {
    "id": "c01",
    "title": "Introduction and Recap",
    "lines": [
      "అందరికీ నమస్కారం! మన AI Engineer Course లోని Video 13 కి స్వాగతం!",
      "మన previous video లో Python Iterators, Generators, మరియు Lambda Functions గురించి నేర్చుకున్నాం.",
      "yield keyword, memory efficiency, మరియు map, filter, sorted లతో Student Marks Processor ని నిర్మించాం.",
      "ఇప్పుడు మనం Artificial Intelligence కి అత్యంత కీలకమైన పునాదిలోకి అడుగుపెడుతున్నాం.",
      "ఈ రోజు మన టాపిక్: Linear Algebra for AI – Vectors and Matrices!",
      "గణితం అంటే భయపడాల్సిన అవసరం ఏమాత్రం లేదు, సులభమైన ఉదాహరణలతో step by step గా నేర్చుకుందాం.",
      "వీడియో ని ఎక్కడా skip చేయకుండా శ్రద్ధగా చూడండి. Let us begin!"
    ]
  },
  {
    "id": "c02",
    "title": "What is Linear Algebra?",
    "lines": [
      "అసలు Linear Algebra అంటే ఏమిటి? మరియు ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ కి మ్యాథమెటిక్స్ ఎందుకు అవసరం?",
      "Linear Algebra అనేది Vectors, Matrices, మరియు వాటిపై చేసే గణిత ఆపరేషన్లను అధ్యయనం చేసే ఒక గణిత విభాగం.",
      "ఒక సింపుల్ ఉదాహరణ తీసుకుందాం: మనం ఒక ఇంటి ధరను అంచనా వేసే House Price Prediction AI ని నిర్మిస్తున్నాం అనుకుందాం.",
      "ఆ ఇంటి ధరను నిర్ణయించడానికి కంప్యూటర్ కి కొన్ని వివరాలు కావాలి: ఇంటి సైజ్, ఎన్ని బెడ్ రూమ్స్, ఎన్ని బాత్ రూమ్స్, మరియు ఇంటి వయస్సు.",
      "ఉదాహరణకు: House size 1200, Bedrooms 3, Bathrooms 2, మరియు House age 5 అని అనుకుందాం.",
      "ఈ సంఖ్యలన్నింటినీ కలిపి మనం ఒక Vector రూపంలో భద్రపరుస్తాం.",
      "AI మరియు Machine Learning అల్గారిథమ్స్ ఎప్పుడూ డేటాను ఇటువంటి Vectors మరియు Matrices రూపంలోనే అర్థం చేసుకుంటాయి!",
      "అంటే మన రియల్ వరల్డ్ డేటాని కంప్యూటర్ కి అర్థమయ్యే నంబర్స్ గా మార్చే వంతెనే ఈ Linear Algebra!"
    ]
  },
  {
    "id": "c03",
    "title": "What is a Scalar?",
    "lines": [
      "Vectors గురించి తెలుసుకునే ముందు, ఒక చిన్న పదాన్ని అర్థం చేసుకోవాలి: అదే Scalar.",
      "Scalar అంటే కేవలం ఒకే ఒక్క సింగిల్ సంఖ్యా విలువ. Single numerical value!",
      "ఉదాహరణకు: Age equals 20, Temperature equals 30, లేదా Price equals 500.",
      "ఇందులో కేవలం ఒకే ఒక్క నంబర్ ఉంటుంది కాబట్టి దీన్ని Scalar అంటాం.",
      "ఇప్పుడు ఈ మూడింటి తేడాని స్క్రీన్ పై గమనించండి:",
      "Scalar అంటే ఒకే ఒక్క సంఖ్య. ఉదాహరణకు 5.",
      "Vector అంటే ఒక ఆర్డర్ లో అమర్చబడిన సంఖ్యల సమూహం. ఉదాహరణకు [2, 4, 6].",
      "Matrix అంటే Rows మరియు Columns గా దీర్ఘచతురస్రాకారంలో అమర్చిన సంఖ్యల పట్టిక. ఉదాహరణకు 2 by 2 గ్రిడ్.",
      "ఈ మూడు పదాలు మన AI జర్నీ లో ప్రతిరోజూ వినిపిస్తాయి, వీటిని బాగా గుర్తుంచుకోండి."
    ]
  },
  {
    "id": "c04",
    "title": "What is a Vector?",
    "lines": [
      "ఇప్పుడు Vector అంటే ఏమిటో లోతుగా పరిశీలిద్దాం.",
      "Vector అనేది ఒక నిర్దిష్ట క్రమంలో అమర్చబడిన సంఖ్యల వరుస. Ordered collection of numbers!",
      "ఉదాహరణకు square brackets లో [10, 20, 30]. ఇందులో 3 విలువలు ఉన్నాయి. ప్రతి విలువను Element అంటాం.",
      "Vectors ని మనం రెండు రకాలుగా అమర్చవచ్చు: Row Vector మరియు Column Vector.",
      "Row Vector అంటే విలువలు అడ్డంగా, ఒకే వరుసలో ఉంటాయి. ఉదాహరణకు [10, 20, 30].",
      "Column Vector అంటే విలువలు నిలువుగా, ఒక కాలమ్ లో ఉంటాయి. ఉదాహరణకు నిలువుగా 10, 20, 30.",
      "డేటా ఫీచర్స్ ని చూపించడానికి Vectors చాలా అద్భుతంగా పనిచేస్తాయి.",
      "ఉదాహరణకు ఒక విద్యార్థి యొక్క మార్కులు: Maths 90, Science 85, English 80 అయితే, దాన్ని [90, 85, 80] అనే vector గా సూచిస్తాం.",
      "ఒక vector లో ఎన్ని elements ఉంటే, దానిని ఆ vector యొక్క Dimension అంటాం!",
      "ఒకే element ఉంటే 1D vector, రెండు elements ఉంటే 2D vector, మూడు elements ఉంటే 3D vector.",
      "Machine Learning లో ఒక ఫోటో లేదా టెక్స్ట్ కి వేల సంఖ్యలో ఫీచర్స్ ఉంటాయి, అవన్నీ High-Dimensional Vectors గా మారతాయి!"
    ]
  },
  {
    "id": "c05",
    "title": "Basic Vector Operations",
    "lines": [
      "ఇప్పుడు Vectors పై చేసే ముఖ్యమైన 4 గణిత ఆపరేషన్లు చూద్దాం.",
      "ఒకటి Vector Addition, రెండు Vector Subtraction, మూడు Scalar Multiplication, నాలుగు Dot Product.",
      "మొదటిది: Vector Addition. Vector A equals [2, 3], Vector B equals [4, 5] అనుకుందాం.",
      "కూడిక చేయాలంటే ఎదురెదురుగా ఉన్న elements ని కలపాలి: 2 plus 4 equals 6, 3 plus 5 equals 8. ఫలితం [6, 8]!",
      "గుర్తుంచుకోండి: రెండు వెక్టర్స్ ని కూడాలంటే రెండింటిలోనూ సమాన సంఖ్యలో elements ఉండాలి.",
      "రెండవది: Vector Subtraction. Vector A equals [8, 6], Vector B equals [3, 2] అయితే, 8 minus 3 equals 5, 6 minus 2 equals 4. ఫలితం [5, 4]!",
      "మూడవది: Scalar Multiplication. Vector లోని ప్రతి element ని ఒక సింగిల్ నంబర్ తో గుణించడం.",
      "Vector A equals [2, 4, 6] ని 3 తో గుణిస్తే: 3 into 2 equals 6, 3 into 4 equals 12, 3 into 6 equals 18. ఫలితం [6, 12, 18]!",
      "నాలుగవది: Dot Product! ఇది Machine Learning లో అత్యంత కీలకమైన ఆపరేషన్.",
      "ఎదురెదురుగా ఉన్న elements ని గుణించి, ఆ వచ్చిన గుణకారాలను పరస్పరం కూడాలి!",
      "square brackets [2, 3] dot [4, 5] చేస్తే: 2 into 4 plus 3 into 5. అంటే 8 plus 15 equals 23!",
      "గమనించారా: Dot product ఫలితం ఒక vector కాదు, కేవలం ఒక Scalar నంబర్ మాత్రమే!"
    ]
  },
  {
    "id": "c06",
    "title": "What is a Matrix?",
    "lines": [
      "ఇప్పుడు Matrices గురించి తెలుసుకుందాం.",
      "Matrix అంటే Rows మరియు Columns గా దీర్ఘచతురస్రాకారంలో అమర్చబడిన సంఖ్యల పట్టిక.",
      "ఉదాహరణకు Matrix A లో మొదటి row లో ఒకటి, 2, రెండవ row లో 3, 4 ఉన్నాయి అనుకుందాం.",
      "ఇందులో రెండు అడ్డ వరుసలు, మరియు రెండు నిలువు వరుసలు ఉన్నాయి. కాబట్టి దీనిని 2 by 2 matrix అంటాం.",
      "అలాగే Matrix B లో రెండు rows, మూడు columns ఉంటే, దాని షేప్ 2 by 3 matrix అవుతుంది.",
      "Matrix లోని ప్రతి ఎలిమెంట్ కి ఒక నిర్దిష్ట అడ్రస్ లేదా స్థానం ఉంటుంది: Row ఒకటి Column ఒకటి, Row ఒకటి Column 2 మొదలైనవి.",
      "మనం ఎప్పుడూ Matrix Dimensions ని Rows cross Columns గానే చదవాలి.",
      "AI లో ఒకేసారి ఎక్కువ మంది లేదా ఎక్కువ డేటా శాంపిల్స్ ని సూచించడానికి Matrices వాడతాం.",
      "ఉదాహరణకు ముగ్గురు విద్యార్థుల మూడు సబ్జెక్టుల మార్కులను ఒక 3 by 3 Matrix గా ఎంత చక్కగా స్టోర్ చేయవచ్చో స్క్రీన్ పై చూడండి.",
      "ప్రతి Row ఒక విద్యార్థిని, ప్రతి Column ఒక సబ్జెక్ట్ ని సూచిస్తుంది. ఇదే ఒక టేబులర్ డేటాసెట్!"
    ]
  },
  {
    "id": "c07",
    "title": "Basic Matrix Operations",
    "lines": [
      "ఇప్పుడు Matrices పై చేసే ప్రాథమిక ఆపరేషన్లు చూద్దాం.",
      "మొదటిది: Matrix Addition. రెండు మాట్రిక్స్ ల ఎదురెదురు ఎలిమెంట్స్ ని కలపాలి.",
      "Matrix A plus Matrix B చేస్తే: ఒకటి plus 5 equals 6, 2 plus 6 equals 8, 3 plus 7 equals 10, 4 plus 8 equals 12. ఫలితం [[6, 8], [10, 12]]!",
      "రెండవది: Matrix Subtraction. అదే విధంగా తీసివేత చేస్తే: 8 minus 2 equals 6, 7 minus 3 equals 4, 6 minus one equals 5, 5 minus 4 equals one. ఫలితం [[6, 4], [5, ఒకటి]]!",
      "మూడవది: Scalar Multiplication. Matrix లోని ప్రతి ఎలిమెంట్ ని ఒక నంబర్ తో గుణించాలి. 2 into A చేస్తే అన్ని ఎలిమెంట్స్ రెట్టింపు అవుతాయి.",
      "నాల్గవది: అత్యంత ముఖ్యమైన Matrix Multiplication!",
      "దీనికి ఒక కీలక నియమం ఉంది: మొదటి మాట్రిక్స్ లోని Columns సంఖ్య, రెండవ మాట్రిక్స్ లోని Rows సంఖ్యకు ఖచ్చితంగా సమానంగా ఉండాలి!",
      "A యొక్క మొదటి Row ని, B యొక్క మొదటి Column తో Dot Product చేస్తే మొదటి ఎలిమెంట్ 19 వస్తుంది.",
      "ఇదే విధంగా మిగిలిన ఎలిమెంట్స్ 22, 43, 50 లెక్కించబడతాయి.",
      "ఈ Matrix Multiplication ప్రక్రియే Neural Networks మరియు Deep Learning లో వందల కోట్ల సార్లు నిరంతరం జరుగుతూ ఉంటుంది!"
    ]
  },
  {
    "id": "c08",
    "title": "Transpose of a Matrix",
    "lines": [
      "మరో ముఖ్యమైన ఆపరేషన్: Transpose of a Matrix.",
      "Transpose అంటే ఒక మాట్రిక్స్ లోని Rows ని Columns గా, Columns ని Rows గా పరస్పరం తారుమారు చేయడం!",
      "ఉదాహరణకు 2 by 3 matrix అయిన A లో [ఒకటి, 2, 3] మరియు [4, 5, 6] ఉన్నాయి అనుకుందాం.",
      "దీనికి Transpose చేస్తే, అడ్డంగా ఉన్న [ఒకటి, 2, 3] నిలువు వరుసగా మారిపోతుంది, [4, 5, 6] రెండవ నిలువు వరుసగా మారుతుంది.",
      "ఫలితంగా 2 by 3 మాట్రిక్స్ కాస్తా, 3 by 2 మాట్రిక్స్ గా రూపాంతరం చెందుతుంది!",
      "Transpose ని గణితంలో A power T లేదా A Transpose అనే గుర్తుతో సూచిస్తారు.",
      "మెషిన్ లెర్నింగ్ లో మాట్రిక్స్ మల్టిప్లికేషన్ చేసేటప్పుడు dimensions ని మ్యాచ్ చేయడానికి Transpose ని విస్తృతంగా వాడుతుంటాం."
    ]
  },
  {
    "id": "c09",
    "title": "Installing NumPy for Linear Algebra",
    "lines": [
      "ఇప్పటివరకు మనం ఈ లెక్కలన్నీ పేపర్ పై థియరీ గా అర్థం చేసుకున్నాం కదా.",
      "కానీ రియల్ AI ప్రాజెక్ట్స్ లో లక్షల సంఖ్యలను మాన్యువల్ గా గుణించడం అసాధ్యం.",
      "దీనికోసం Python మనకు ప్రపంచ ప్రసిద్ధ లైబ్రరీని అందిస్తుంది: అదే NumPy! Numerical Python!",
      "NumPy అనేది Arrays, Vectors, Matrices, మరియు Fast Scientific Computing కోసం రూపొందించబడిన అత్యంత వేగవంతమైన C-ఆధారిత లైబ్రరీ.",
      "VS Code terminal లో: python minus m pip install numpy అని టైప్ చేసి ఎంటర్ ఇవ్వండి.",
      "ఇన్‌స్టాలేషన్ పూర్తయ్యాక, numpy_test.py అనే ఫైల్ లో import numpy as np అని రాసి, np dunder version dunder ని ప్రింట్ చేయండి.",
      "Terminal లో run చేస్తే installed version చక్కగా డిస్ప్లే అవుతుంది. Excellent! NumPy సిద్ధమైంది."
    ]
  },
  {
    "id": "c10",
    "title": "Practical Coding: Vector Operations using NumPy",
    "lines": [
      "ఇప్పుడు NumPy తో live గా Vector Operations ని కోడ్ చేద్దాం.",
      "VS Code లో vector_operations.py అనే ఫైల్ ఓపెన్ చేద్దాం.",
      "import numpy as np అని రాసి, A equals np.array([2, 3]), B equals np.array([4, 5]) అని రెండు వెక్టర్స్ ని క్రియేట్ చేద్దాం.",
      "print A plus B అని రాస్తే: [6 8] అని ఒక్క సెకనులో కూడిక వచ్చేసింది!",
      "print A minus B అని రాస్తే: [మైనస్ 2 మైనస్ 2] అని తీసివేత వచ్చేసింది.",
      "print A into 3 అని రాస్తే: [6 9] అని scalar multiplication వచ్చేసింది.",
      "మరియు print of np.dot of A comma B అని రాస్తే: 23 అని Dot Product పర్ఫెక్ట్ గా వచ్చేసింది!",
      "చూసారా! కేవలం ఒక్కొక్క లైన్ కోడ్ తో మనం పెద్ద పెద్ద వెక్టర్ ఆపరేషన్లను ఎంత సులభంగా పూర్తి చేసామో!"
    ]
  },
  {
    "id": "c11",
    "title": "Practical Coding: Matrix Operations using NumPy",
    "lines": [
      "ఇప్పుడు NumPy తో Matrix Operations ని చేద్దాం.",
      "matrix_operations.py అనే ఫైల్ లో A మరియు B అనే రెండు 2 by 2 matrices ని np.array తో క్రియేట్ చేద్దాం.",
      "print A plus B అని రాస్తే ఎలిమెంట్ బై ఎలిమెంట్ కూడిక జరుగుతుంది.",
      "print A minus B అని రాస్తే తీసివేత జరుగుతుంది.",
      "ఇప్పుడు ఒక అత్యంత ముఖ్యమైన విషయం: NumPy లో star గుర్తు కేవలం element-by-element multiplication మాత్రమే చేస్తుంది!",
      "అసలైన Matrix Multiplication చేయాలంటే మనం @ symbol లేదా np.matmul వాడాలి!",
      "print A at the rate B అని రాస్తే: [[19, 22], [43, 50]] అని పక్కా Matrix Multiplication ఫలితం వస్తుంది.",
      "మరియు print of A.T అని రాస్తే: క్షణాల్లో మాట్రిక్స్ Transpose అయి కనిపిస్తుంది!",
      "గుర్తుంచుకోండి: A star B అంటే element-wise, A at the rate B అంటే నిజమైన Matrix Multiplication!"
    ]
  },
  {
    "id": "c12",
    "title": "How are Vectors and Matrices Used in AI?",
    "lines": [
      "ఇప్పుడు ఈ కాన్సెప్ట్స్ ని Artificial Intelligence తో కనెక్ట్ చేద్దాం.",
      "ఇందాక మనం చెప్పుకున్న House Price Prediction AI లో, ఇంటి ఫీచర్స్ ని ఒక వెక్టర్ X గా తీసుకుందాం: [1200, 3, 2, 5].",
      "మన మెషిన్ లెర్నింగ్ మోడల్ నేర్చుకున్న బరువులు లేదా Weights ని మరొక వెక్టర్ W గా తీసుకుందాం: [100, 50000, 30000, మైనస్ 2000].",
      "ఇప్పుడు హౌస్ ప్రైస్ ని ప్రెడిక్ట్ చేయడానికి మోడల్ చేసే పని ఏమిటో తెలుసా? కేవలం Dot Product!",
      "X dot W చేయగానే: ప్రతి ఫీచర్ దాని వెయిట్ తో గుణించబడి, అన్నీ కూడబడి ఫైనల్ ప్రైస్ కాలిక్యులేట్ అవుతుంది!",
      "అలాగే వేలాది ఇళ్ల డేటాను ఒకేసారి ప్రాసెస్ చేయడానికి Matrices ని వాడతాం.",
      "అందుకే Linear Algebra అనేది ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ కి గుండెకాయ లాంటిది!"
    ]
  },
  {
    "id": "c13",
    "title": "Summary, Homework & Next Video",
    "lines": [
      "Congratulations! మీరు Linear Algebra for AI లోని ప్రాథమిక కాన్సెప్ట్స్ ని విజయవంతంగా పూర్తి చేశారు.",
      "ఈ రోజు మనం Scalars vs Vectors vs Matrices, Row & Column Vectors, Vector Operations, Dot Product.",
      "Matrices & Dimensions, Matrix Multiplication, Transpose, NumPy Installation, మరియు AI లో వాటి పాత్ర నేర్చుకున్నాం.",
      "ఇప్పుడు ప్రాక్టీస్ కోసం మీకు 5 Homework Tasks ఇస్తున్నాను:",
      "టాస్క్ ఒకటి: A equals [5, 10, 15], B equals [2, 4, 6] వెక్టర్స్ ని క్రియేట్ చేసి addition, subtraction, 3 తో scalar multiplication, మరియు dot product చేయండి.",
      "టాస్క్ రెండు: 2 by 2 matrix ని తయారు చేసి దాని shape మరియు Transpose ని ప్రింట్ చేయండి.",
      "టాస్క్ మూడు: రెండు 2 by 2 matrices ని సృష్టించి addition మరియు subtraction చేయండి.",
      "టాస్క్ నాలుగు: @ symbol ని ఉపయోగించి రెండు matrices కి Matrix Multiplication చేయండి.",
      "టాస్క్ ఐదు: ముగ్గురు విద్యార్థుల మార్కులతో 3 by 3 matrix ని తయారు చేసి, ప్రతి విద్యార్థి యొక్క total మరియు average మార్కులను లెక్కించండి.",
      "ఈ 5 tasks ని మీ VS Code లో తప్పకుండా code చేసి practice చేయండి.",
      "మన తర్వాతి Video 14 లో: Linear Algebra Part 2 – Matrix Types, Identity Matrix, Determinants, Inverse, మరియు Eigenvalues గురించి లోతుగా నేర్చుకుందాం!",
      "Keep practicing, keep learning, and I will see you in Video 14!"
    ]
  }
]

with open("src/AICourseV13/script.te.json", "w", encoding="utf-8") as f:
    json.dump(scenes, f, ensure_ascii=False, indent=2)

print(f"Created script.te.json with {len(scenes)} scenes and {sum(len(s['lines']) for s in scenes)} total lines.")
