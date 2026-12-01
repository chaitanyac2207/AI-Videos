import json

scenes = [
  {
    "id": "c01",
    "title": "Introduction and Recap",
    "lines": [
      "అందరికీ నమస్కారం! మన AI Engineer Course లోని Video 14 కి స్వాగతం!",
      "మన previous video లో Linear Algebra కి సంబంధించిన ప్రాథమిక కాన్సెప్ట్స్ నేర్చుకున్నాం.",
      "Scalars, Vectors, Matrices, Vector Operations, Dot Product, మరియు Matrix Multiplication గురించి తెలుసుకున్నాం.",
      "ఈ రోజు మనం Linear Algebra లోని మరో 4 అత్యంత కీలకమైన అంశాలను నేర్చుకోబోతున్నాం.",
      "ఒకటి Types of Matrices, రెండు Determinants, మూడు Matrix Inverse, మరియు నాలుగు Eigenvalues & Eigenvectors!",
      "Machine Learning, Deep Learning, మరియు కంప్యూటర్ విజన్ లో ఈ కాన్సెప్ట్స్ ఎంతగానో తోడ్పడతాయి.",
      "వీడియో ని ఎక్కడా skip చేయకుండా శ్రద్ధగా చూడండి. Let us begin!"
    ]
  },
  {
    "id": "c02",
    "title": "Types of Matrices",
    "lines": [
      "ముందుగా వివిధ రకాల Matrices గురించి తెలుసుకుందాం.",
      "మాట్రిక్స్ అంటే Rows మరియు Columns గా అమర్చబడిన సంఖ్యల సమూహం అని మనకు తెలుసు. కానీ వాటి ఆకారాన్ని బట్టి కొన్ని రకాలు ఉన్నాయి.",
      "మొదటిది: Row Matrix. ఇందులో కేవలం ఒకే ఒక్క Row ఉంటుంది. ఉదాహరణకు ఒకటి by 3 shape లో [ఒకటి, 2, 3].",
      "రెండవది: Column Matrix. ఇందులో కేవలం ఒకే ఒక్క Column నిలువుగా ఉంటుంది. ఉదాహరణకు 3 by ఒకటి shape లో నిలువుగా [ఒకటి, 2, 3].",
      "మూడవది: Rectangular Matrix. Rows సంఖ్య మరియు Columns సంఖ్య వేర్వేరుగా ఉంటాయి. ఉదాహరణకు 2 by 3 matrix.",
      "నాల్గవది: Square Matrix! ఇది చాలా ముఖ్యం. ఇందులో Rows సంఖ్య మరియు Columns సంఖ్య సరిగ్గా సమానంగా ఉంటాయి. ఉదాహరణకు 2 by 2 లేదా 3 by 3.",
      "Determinants మరియు Matrix Inverse అనేవి కేవలం Square Matrices కి మాత్రమే సాధ్యమవుతాయి!",
      "ఐదవది: Zero Matrix. ఇందులో ఉన్న అన్ని ఎలిమెంట్స్ సున్నాలే ఉంటాయి.",
      "ఆరవది: Identity Matrix! మెయిన్ డయాగోనల్ లో ఉన్న ఎలిమెంట్స్ అన్నీ ఒకటి ఉంటాయి, మిగిలినవన్నీ సున్నాలు ఉంటాయి.",
      "సాధారణ గుణకారంలో నంబర్ ఒకటి ఎలాగో, మాట్రిక్స్ మల్టిప్లికేషన్ లో Identity Matrix అలాగే పనిచేస్తుంది. A into I equals A అవుతుంది!",
      "ఏడవది: Diagonal Matrix. మెయిన్ డయాగోనల్ లో మాత్రమే నంబర్స్ ఉండి, మిగిలిన చోట్ల సున్నాలు ఉంటాయి.",
      "ఎనిమిదవది: Symmetric Matrix. ఒక మాట్రిక్స్ కి Transpose తీసినా, అది మారకుండా యథాతథంగా అలాగే ఉంటే దాన్ని Symmetric Matrix అంటాం. A transpose equals A!"
    ]
  },
  {
    "id": "c03",
    "title": "What is a Determinant?",
    "lines": [
      "ఇప్పుడు Determinants గురించి నేర్చుకుందాం.",
      "Determinant అనేది ఒక Square Matrix నుండి లెక్కించబడే ఒక సింగిల్ సంఖ్యా విలువ. Single scalar number!",
      "దీనిని నిలువు గీతలతో మోడ్ A లేదా det of A అని సూచిస్తారు.",
      "2 by 2 matrix కి ఫార్ములా చాలా సులభం: det of A equals a into d minus b into c!",
      "ఉదాహరణకు Matrix A లో [4, 7] మరియు [2, 6] ఉన్నాయి అనుకుందాం.",
      "ఫార్ములా ప్రకారం: 4 into 6 minus 7 into 2 చేయాలి.",
      "అంటే 24 minus 14 equals 10! Matrix A యొక్క Determinant విలువ 10.",
      "డయాగోనల్ ఎలిమెంట్స్ ని గుణించి, ఆ రెండింటిని తీసివేయడమే Determinant యొక్క కిటుకు!",
      "మరి Determinant మనకు ఏమి చెబుతుంది? అసలు దీని ఉపయోగం ఏమిటి?",
      "ఒక మాట్రిక్స్ కి Inverse ఉందా లేదా అని తెలుసుకోవడానికి Determinant ఉపయోగపడుతుంది!",
      "Determinant సున్నా అయితే ఆ మాట్రిక్స్ కి Inverse ఉండదు. Non-zero అయితేనే Inverse ఉంటుంది!"
    ]
  },
  {
    "id": "c04",
    "title": "Determinant of a 3x3 Matrix",
    "lines": [
      "మరి 3 by 3 Matrix వచ్చినప్పుడు Determinant ని ఎలా లెక్కించాలి?",
      "దీనికి మొదటి row ఆధారంగా విస్తరణ పద్ధతిని ఉపయోగిస్తాం. Expansion along the first row!",
      "ఫార్ములా: a into (ei minus fh) minus b into (di minus fg) plus c into (dh minus eg).",
      "ఉదాహరణకు స్క్రీన్ పై ఉన్న 3 by 3 మాట్రిక్స్ ని గమనించండి.",
      "మొదటి row లోని ఎలిమెంట్స్ ఒకటి, 2, 3 లను తీసుకుని, వాటికి సంబంధించిన చిన్న 2 by 2 సబ్-మాట్రిక్స్ లను లెక్కిస్తాం.",
      "ఒకటి into మైనస్ 24, minus 2 into మైనస్ 20, plus 3 into మైనస్ 5.",
      "మొత్తం కూడితే: మైనస్ 24 plus 40 minus 15 equals ఒకటి వస్తుంది!",
      "ఇటువంటి పెద్ద లెక్కలను మనం పేపర్ పై కష్టపడకుండా, Python లో NumPy ద్వారా క్షణాల్లో సాధించవచ్చు!"
    ]
  },
  {
    "id": "c05",
    "title": "What is a Matrix Inverse?",
    "lines": [
      "ఇప్పుడు మరొక అద్భుతమైన కాన్సెప్ట్: Matrix Inverse!",
      "సాధారణ గణితంలో 5 ని ఒకటి by 5 తో గుణిస్తే ఒకటి వస్తుంది కదా. అలాగే మాట్రిక్స్ కి కూడా Inverse ఉంటుంది.",
      "Matrix A ని దాని Inverse అయిన A power minus one తో గుణిస్తే Identity Matrix I లభిస్తుంది!",
      "అంటే A into A inverse equals Identity Matrix I!",
      "2 by 2 matrix కోసం Inverse ఫార్ములా: ఒకటి by (ad minus bc) into [[d, minus b], [minus c, a]].",
      "ఇక్కడ ad minus bc అనేది మన Determinant! అందుకే Determinant సున్నా కాకూడదు.",
      "ఇందాకటి Matrix [4, 7], [2, 6] కి Determinant 10 వచ్చింది కాబట్టి: ఒకటి by 10 into [6, మైనస్ 7], [మైనస్ 2, 4].",
      "ఫలితం: [[0.6, మైనస్ 0.7], [మైనస్ 0.2, 0.4]] అని ఖచ్చితమైన Inverse లభిస్తుంది!",
      "ఒకవేళ Determinant సున్నా అయితే, ఒకటి by 0 అనేది undefined కాబట్టి Inverse ఉండదు. అలాంటి మాట్రిక్స్ ని Singular Matrix అంటాం.",
      "Determinant non-zero ఉండి Inverse సాధ్యమైతే, దానిని Non-Singular Matrix అంటాం!"
    ]
  },
  {
    "id": "c06",
    "title": "What are Eigenvalues and Eigenvectors?",
    "lines": [
      "ఇప్పుడు లీనియర్ ఆల్జీబ్రా లోని అత్యంత ప్రసిద్ధ కాన్సెప్ట్: Eigenvalues మరియు Eigenvectors!",
      "సాధారణంగా ఒక మాట్రిక్స్ తో వెక్టర్ ని గుణించినప్పుడు, ఆ వెక్టర్ యొక్క దిశ మరియు పొడవు రెండూ మారిపోతాయి.",
      "కానీ కొన్ని ప్రత్యేకమైన వెక్టర్స్ ఉంటాయి: మాట్రిక్స్ తో గుణించిన తర్వాత కూడా వాటి దిశ మారదు! కేవలం పొడవు మాత్రమే పెరుగుతుంది లేదా తగ్గుతుంది.",
      "ఇటువంటి ప్రత్యేకమైన దిశ మారని వెక్టర్లనే మనం Eigenvectors అంటాం!",
      "మరియు ఆ వెక్టర్ ఎంత రెట్లు సాగింది లేదా కుదించబడిందో చెప్పే సంఖ్యనే Eigenvalue అంటాం!",
      "దీని గణిత సూత్రం: A into v equals lambda into v! ఇక్కడ A మాట్రిక్స్, v అనేది eigenvector, lambda అనేది eigenvalue.",
      "స్క్రీన్ పై ఉన్న డయాగ్రమ్ ని గమనించండి: ట్రాన్స్ఫర్మేషన్ తర్వాత కూడా వెక్టర్ తన ఒరిజినల్ లైన్ పైనే ఉంది, రొటేట్ అవ్వలేదు! కేవలం స్కేల్ అయింది.",
      "ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ లో డేటాలోని ప్రధాన దిశలను గుర్తించడానికి ఇవి గుండెకాయ లాంటివి."
    ]
  },
  {
    "id": "c07",
    "title": "How Do We Calculate Eigenvalues?",
    "lines": [
      "మరి ఈ Eigenvalues ని గణితం ప్రకారం ఎలా లెక్కిస్తారు?",
      "మనం A v equals lambda v నుండి ప్రారంభిస్తాం. అన్నింటినీ ఒకవైపుకు తెస్తే (A minus lambda I) into v equals zero అవుతుంది.",
      "ఒక non-zero eigenvector ఉండాలంటే, determinant of (A minus lambda I) equals zero కావాలి!",
      "దీనినే Characteristic Equation అంటాం!",
      "ఉదాహరణకు Diagonal matrix [[2, 0], [0, 3]] తీసుకుంటే: (2 minus lambda) into (3 minus lambda) equals zero.",
      "కాబట్టి lambda equals 2 మరియు lambda equals 3 అని రెండు eigenvalues లభిస్తాయి.",
      "ఈ ఫార్ములా పెద్ద matrices కి చేత్తో చేయడం చాలా కష్టం. అందుకే మనం Python మరియు NumPy ని ఉపయోగిస్తాం!"
    ]
  },
  {
    "id": "c08",
    "title": "Installing NumPy / Verification",
    "lines": [
      "ఇప్పుడు ప్రాక్టికల్ కోడింగ్ వైపు అడుగులు వేద్దాం.",
      "Previous video లో మనం NumPy ని ఇన్స్టాల్ చేసుకున్నాం. ఒకవేళ మీ సిస్టమ్ లో లేకపోతే pip install numpy చేయండి.",
      "VS Code లో matrix_test.py అనే ఫైల్ లో import numpy as np రాసి రన్ చేయండి.",
      "NumPy version సక్సెస్ ఫుల్ గా డిస్ప్లే అయిందంటే, మన ఎన్విరాన్మెంట్ పూర్తిగా రెడీ అయిపోయినట్లే!"
    ]
  },
  {
    "id": "c09",
    "title": "Practical Coding: Matrix Types and Determinants",
    "lines": [
      "ఇప్పుడు NumPy తో Matrix Types మరియు Determinants ని కోడ్ చేద్దాం.",
      "VS Code లో matrix_determinant.py అనే ఫైల్ ఓపెన్ చేద్దాం.",
      "A equals np.array([[4, 7], [2, 6]]) అని 2 by 2 matrix ని క్రియేట్ చేద్దాం.",
      "Determinant కనుక్కోవడానికి NumPy మనకు np.linalg.det అనే సూపర్ ఫంక్షన్ ని అందిస్తుంది.",
      "det equals np.linalg.det of A అని ప్రింట్ చేస్తే: 10.000 something అని వస్తుంది.",
      "కంప్యూటర్ లో ఫ్లోటింగ్ పాయింట్ ప్రెసిషన్ వల్ల అలా వస్తుంది, దాన్ని round of det, 2 తో రౌండ్ చేస్తే 10.0 అని క్లీన్ గా వస్తుంది!",
      "అలాగే np.eye(3) రాస్తే 3 by 3 Identity Matrix వస్తుంది, np.zeros((2, 2)) రాస్తే 2 by 2 Zero Matrix లభిస్తుంది.",
      "కేవలం సింగిల్ లైన్స్ తో ఎన్ని రకాల matrices ని తయారు చేసామో చూశారా!"
    ]
  },
  {
    "id": "c10",
    "title": "Practical Coding: Matrix Inverse",
    "lines": [
      "ఇప్పుడు NumPy తో Matrix Inverse ని లెక్కిద్దాం.",
      "matrix_inverse.py ఫైల్ లో A matrix తీసుకుని, ముందుగా determinant ని లెక్కించాలి.",
      "if not np.isclose of det comma zero అయితేనే Inverse సాధ్యమవుతుంది.",
      "Inverse లెక్కించడానికి np.linalg.inv of A అని రాస్తే చాలు!",
      "Output లో [[0.6, మైనస్ 0.7], [మైనస్ 0.2, 0.4]] అని ఖచ్చితమైన Inverse మాట్రిక్స్ లభించింది!",
      "ఇప్పుడు అసలైన మ్యాజిక్ టెస్ట్: A at the rate inverse చేస్తే, పర్ఫెక్ట్ Identity Matrix [[ఒకటి, 0], [0, ఒకటి]] డిస్ప్లే అయింది!",
      "A into its inverse equals Identity Matrix అని ప్రాక్టికల్ గా నిరూపించబడింది!"
    ]
  },
  {
    "id": "c11",
    "title": "Practical Coding: Eigenvalues and Eigenvectors",
    "lines": [
      "ఇప్పుడు అత్యంత ఆసక్తికరమైన Eigenvalues మరియు Eigenvectors ని కోడ్ చేద్దాం.",
      "eigenvalues.py అనే ఫైల్ లో A equals np.array([[2, 0], [0, 3]]) అని రాద్దాం.",
      "NumPy లో దీనికోసం np.linalg.eig అనే అద్భుతమైన ఫంక్షన్ ఉంది.",
      "values comma vectors equals np.linalg.eig of A అని రాస్తే చాలు!",
      "values ప్రింట్ చేస్తే [2. 3.] అని మన eigenvalues వచ్చేసాయి.",
      "మరియు vectors ప్రింట్ చేస్తే కాలమ్స్ రూపంలో సంబంధిత eigenvectors వచ్చేసాయి!",
      "మనం పేపర్ పై థియరీ గా లెక్కించిన ఫలితాలు, కంప్యూటర్ స్క్రీన్ పై కళ్ళముందే ప్రత్యక్షమయ్యాయి!"
    ]
  },
  {
    "id": "c12",
    "title": "How are These Concepts Useful in AI?",
    "lines": [
      "ఇప్పుడు ఈ నాలుగు కాన్సెప్ట్స్ Artificial Intelligence లో ఎక్కడ ఎలా ఉపయోగపడతాయో తెలుసుకుందాం.",
      "మొదటిది: Matrix Types. విభిన్న AI నెట్వర్క్ ఆర్కిటెక్చర్స్ లో డేటాను ఆర్గనైజ్ చేయడానికి విభిన్న matrix formats అవసరం.",
      "రెండవది: Determinants & Inverse. Linear Regression మరియు రోబోటిక్స్ సమీకరణాలను పరిష్కరించడంలో Inverse కీలకం.",
      "మూడవది: Eigenvalues & Eigenvectors! ఇది AI లో అత్యంత శక్తివంతమైన టెక్నిక్ అయిన PCA అంటే Principal Component Analysis కి ఆధారం!",
      "PCA అంటే లక్షలాది ఫీచర్లు ఉన్న పెద్ద డేటాసెట్ లో, అతి ముఖ్యమైన డైరెక్షన్స్ ని గుర్తించి డేటా సైజ్ ని తగ్గించే Dimensionality Reduction టెక్నిక్!",
      "డేటాలోని Covariance Matrix యొక్క Eigenvectors ని లెక్కించడం ద్వారానే ఈ మ్యాజిక్ సాధ్యమవుతుంది.",
      "మనం Machine Learning మోడల్స్ నేర్చుకునేటప్పుడు ఈ PCA ని ప్రత్యక్షంగా ఉపయోగిస్తాం!"
    ]
  },
  {
    "id": "c13",
    "title": "Summary, Homework & Next Video",
    "lines": [
      "Congratulations! మీరు Linear Algebra లోని అత్యంత కీలకమైన అడ్వాన్స్డ్ కాన్సెప్ట్స్ ని విజయవంతంగా పూర్తి చేశారు.",
      "ఈ రోజు మనం 8 Types of Matrices, 2 by 2 మరియు 3 by 3 Determinants, Singular vs Non-Singular Matrices.",
      "Matrix Inverse, Eigenvalues, Eigenvectors, Characteristic Equation, మరియు NumPy తో వీటి అమలు నేర్చుకున్నాం.",
      "ఇప్పుడు మీ ప్రాక్టీస్ కోసం 5 Homework Tasks ఇస్తున్నాను:",
      "టాస్క్ ఒకటి: ఇచ్చిన మూడు matrices లో ఏది Identity, ఏది Diagonal, మరియు ఏది Rectangular Matrix ఓ గుర్తించండి.",
      "టాస్క్ రెండు: Matrix A equals [[5, 3], [2, 4]] కి Determinant ని చేత్తో లెక్కించి, NumPy తో సరిచూడండి.",
      "టాస్క్ మూడు: Matrix [[2, ఒకటి], [ఒకటి, ఒకటి]] కి Inverse ని కనుక్కోండి.",
      "టాస్క్ నాలుగు: NumPy లో ఒక 3 by 3 matrix ని తయారు చేసి దాని Determinant మరియు Inverse ని ప్రింట్ చేయండి.",
      "టాస్క్ ఐదు: Matrix [[4, 0], [0, 6]] కి Eigenvalues మరియు Eigenvectors ని లెక్కించండి.",
      "ఈ 5 tasks ని మీ VS Code లో తప్పకుండా practice చేయండి.",
      "మన తర్వాతి Video 15 లో: ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ కి మరొక కీలక పునాది అయిన Calculus లోకి అడుగుపెడుతున్నాం: Calculus for AI – Functions, Limits, Derivatives and Gradients!",
      "Neural Networks ఎలా నేర్చుకుంటాయో Gradient Descent ద్వారా వివరంగా తెలుసుకుందాం. Keep practicing, keep learning, and I will see you in Video 15!"
    ]
  }
]

with open("src/AICourseV14/script.te.json", "w", encoding="utf-8") as f:
    json.dump(scenes, f, ensure_ascii=False, indent=2)

print(f"Created script.te.json with {len(scenes)} scenes and {sum(len(s['lines']) for s in scenes)} total lines.")
