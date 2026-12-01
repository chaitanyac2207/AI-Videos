import json

scenes = [
  {
    "id": "c01",
    "title": "Introduction and Recap",
    "lines": [
      "అందరికీ నమస్కారం! మన AI Engineer Course లోని Video 12 కి స్వాగతం!",
      "మన previous video లో Python Exception Handling గురించి నేర్చుకున్నాం.",
      "Errors vs Exceptions తేడాలు, try, except, else, మరియు finally blocks గురించి తెలుసుకున్నాం.",
      "raise keyword, custom exceptions తయారు చేయడం, మరియు Safe Calculator ప్రాజెక్ట్ ని నిర్మించాం.",
      "ఈ రోజు మనం Python లోని అత్యంత శక్తివంతమైన 3 concepts నేర్చుకోబోతున్నాం.",
      "మొదటిది Iterators, రెండవది Generators, మరియు మూడవది Lambda Functions.",
      "Large datasets ప్రాసెస్ చేయడంలో, memory ని ఆదా చేయడంలో, మరియు short functions రాయడంలో ఇవి చాలా ఉపయోగపడతాయి.",
      "వీడియో ని ఎక్కడా skip చేయకుండా శ్రద్ధగా చూడండి. Let us begin!"
    ]
  },
  {
    "id": "c02",
    "title": "What is an Iterable?",
    "lines": [
      "Iterators అర్థం కావాలంటే, ముందుగా మనం Iterable అంటే ఏమిటో స్పష్టంగా తెలుసుకోవాలి.",
      "Iterable అంటే ఒక collection లోని items ని ఒక్కొక్కటిగా loop లేదా access చేయగల ఒక object.",
      "ఉదాహరణకు Lists, Tuples, Strings, Dictionaries, మరియు Sets అన్నీ కూడా iterables.",
      "వీటి గురించి మనం Video 7 లోని Data Structures లో వివరంగా నేర్చుకున్నాం.",
      "దీన్ని ఒక simple live coding తో చూద్దాం. VS Code లో iterable_example.py అనే ఫైల్ create చేద్దాం.",
      "numbers equals 10, 20, 30, 40, 50 అనే list తీసుకుని, for number in numbers తో ప్రింట్ చేద్దాం.",
      "Terminal లో run చేస్తే: 10, 20, 30, 40, 50 అని వరుసగా ఒక్కొక్క element ప్రింట్ అయింది.",
      "for loop లిస్ట్ లోని ప్రతి item ని ఒక్కొక్కటిగా తీసుకుంది. లిస్ట్ ఒక iterable కాబట్టే ఇది సాధ్యమైంది.",
      "ఇదే విషయాన్ని ఒక String తో కూడా పరిశీలిద్దాం. name equals Python అని తీసుకుందాం.",
      "for letter in name print letter అని రాస్తే: P, y, t, h, o, n అని ప్రతి అక్షరం విడివిడిగా వస్తుంది.",
      "అంటే List మరియు String రెండూ కూడా iterable objects.",
      "కానీ Python అంతర్గతంగా ఈ items ని ఒక్కొక్కటిగా ఎలా బయటకు తీస్తుంది? దీని వెనుక ఉన్నదే Iterator!"
    ]
  },
  {
    "id": "c03",
    "title": "What is an Iterator?",
    "lines": [
      "Iterator అంటే ఒక iterable నుండి ఒక్కొక్క item ని వరుసగా అందించే ఒక ప్రత్యేకమైన object.",
      "దీనికోసం Python మనకు రెండు ముఖ్యమైన functions ని అందిస్తుంది: ఒకటి iter(), రెండవది next().",
      "iter() function ఒక iterable ని iterator గా మారుస్తుంది.",
      "మరియు next() function ఆ iterator నుండి తర్వాతి item ని బయటకు తీస్తుంది.",
      "iterator_example.py లో numbers equals 10, 20, 30, 40 రాసి, my_iterator equals iter of numbers అందాం.",
      "ఇప్పుడు print of next of my_iterator ని 4 సార్లు కాల్ చేద్దాం.",
      "Output లో వరుసగా 10, 20, 30, 40 అని వచ్చాయి.",
      "ఇక్కడ గుర్తుంచుకోవాల్సిన ముఖ్య విషయం: Iterator తాను ఎక్కడ ఆగిపోయిందో ఆ స్థానాన్ని గుర్తుపెట్టుకుంటుంది!",
      "ప్రతిసారి మొదటి నుండి మొదలుకాదు, ఎక్కడ ఆగిందో అక్కడి నుండే ముందుకు సాగుతుంది.",
      "మరి లిస్ట్ లోని items అన్నీ అయిపోయాక మళ్ళీ next() కాల్ చేస్తే ఏమవుతుంది?",
      "stop_iteration.py లో రెండు items మాత్రమే ఉన్న లిస్ట్ కి మూడవసారి next() పిలిస్తే, StopIteration exception వస్తుంది!",
      "Iterator లో డేటా పూర్తయిపోయింది అని Python ఈ StopIteration ద్వారా మనకు తెలియజేస్తుంది.",
      "దీన్ని మనం try except StopIteration ద్వారా crash అవ్వకుండా సులభంగా handle చేసుకోవచ్చు.",
      "నిజానికి మనం వాడే సాధారణ for loop కూడా అంతర్గతంగా iter() మరియు next() లనే వాడుతుంది!"
    ]
  },
  {
    "id": "c04",
    "title": "Creating Our Own Iterator",
    "lines": [
      "ఇప్పుడు మరో అడుగు ముందుకు వేసి, మన సొంత Custom Iterator ని ఎలా తయారు చేయాలో చూద్దాం.",
      "Custom iterator తయారు చేయడానికి ఒక Python class లో రెండు special methods ని define చేయాలి.",
      "మొదటిది double underscore iter double underscore, రెండవది double underscore next double underscore.",
      "dunder iter method ఆ iterator object ని రిటర్న్ చేస్తుంది, మరియు dunder next method తర్వాతి item ని ఇస్తుంది.",
      "custom_iterator.py లో class MyNumbers రాసి, ఒకటి నుండి 3 వరకు count చేసే iterator ని తయారు చేద్దాం.",
      "dunder iter లో self.number equals one అని ప్రారంభించి self ని రిటర్న్ చేస్తాం.",
      "dunder next లో self.number less than or equal to 3 ఉన్నంతవరకు value ని return చేసి counter ని పెంచుతాం, లేకపోతే raise StopIteration చేస్తాం.",
      "numbers equals MyNumbers అని రాసి next() తో కాల్ చేస్తే: ఒకటి, 2, 3 అని పర్ఫెక్ట్ గా వస్తాయి!"
    ]
  },
  {
    "id": "c05",
    "title": "What is a Generator?",
    "lines": [
      "Custom iterator రాయడానికి పెద్ద class రాయాల్సి వచ్చింది కదా, మరి దీన్ని ఇంకా సులభంగా చేయవచ్చా? ఖచ్చితంగా, Generators ద్వారా!",
      "Generator అంటే values ని ఒక్కొక్కటిగా ఉత్పత్తి చేసే ఒక ప్రత్యేకమైన Python function.",
      "సాధారణ functions లో మనం రిజల్ట్ ఇవ్వడానికి return వాడుతాం, కానీ generator లో మనం yield keyword ని వాడుతాం!",
      "return కి మరియు yield కి ఉన్న తేడా ఏమిటంటే: return ఫంక్షన్ ని పూర్తిగా ముగించేస్తుంది, కానీ yield వాల్యూ ని ఇచ్చి ఫంక్షన్ ని అక్కడే pause చేస్తుంది!",
      "మళ్ళీ మనం next() పిలిచినప్పుడు, ఫంక్షన్ ఎక్కడ ఆగిపోయిందో సరిగ్గా అక్కడి నుండే resume అవుతుంది.",
      "first_generator.py లో def my_generator రాసి, yield 10, yield 20, yield 30 అని రాద్దాం.",
      "numbers equals my_generator అని రాసి next() తో కాల్ చేస్తే: 10, 20, 30 అని అద్భుతంగా వస్తాయి.",
      "ఇక్కడ గమనించారా, మనం memory లో ముందే పెద్ద లిస్ట్ ని దాచలేదు. అవసరమైనప్పుడు మాత్రమే వాల్యూ generate అయింది.",
      "generator_loop.py లో for number in range one to 6 yield number రాస్తే, 5 సంఖ్యలు loop ద్వారా వరుసగా లభిస్తాయి."
    ]
  },
  {
    "id": "c06",
    "title": "Why Do We Use Generators?",
    "lines": [
      "అసలు generators ని ఎందుకు వాడాలి? దీని వెనుక ఉన్న అసలైన సూపర్ పవర్: Memory Efficiency!",
      "ఉదాహరణకు మనం 10 లక్షల సంఖ్యలను ప్రాసెస్ చేయాలి అనుకుందాం.",
      "సాధారణ లిస్ట్ కాంప్రహెన్షన్ వాడితే: 10 లక్షల సంఖ్యలు ఒకేసారి కంప్యూటర్ RAM లో స్టోర్ అయి మెమరీ నింపేస్తాయి.",
      "కానీ generator వాడితే: ఒక్కొక్క సంఖ్య అవసరమైనప్పుడే పుడుతుంది, RAM ఎప్పుడూ ఖాళీగా మరియు వేగంగా ఉంటుంది!",
      "లిస్ట్ మరియు జనరేటర్ మధ్య తేడాలను స్క్రీన్ పై గమనించండి.",
      "List అన్ని విలువలను ఒకేసారి మెమరీ లో భద్రపరుస్తుంది, Generator అవసరమైనప్పుడు మాత్రమే విలువలను ఉత్పత్తి చేస్తుంది.",
      "List కి ఎక్కువ మెమరీ కావాలి, Generator కి చాలా తక్కువ మెమరీ సరిపోతుంది.",
      "AI లో పెద్ద పెద్ద datasets, gigabytes కొద్దీ డేటా ఫైల్స్ చదివేటప్పుడు generators ఎంతగానో తోడ్పడతాయి."
    ]
  },
  {
    "id": "c07",
    "title": "Generator Expression",
    "lines": [
      "ఇప్పుడు generator expression గురించి తెలుసుకుందాం.",
      "Generator expression అనేది List Comprehension లాగే ఉంటుంది, కానీ square brackets కి బదులుగా round brackets ని వాడుతుంది!",
      "generator_expression.py లో numbers_list equals square brackets లో number into 2 for number in range one to 6 అందాం.",
      "మరియు numbers_generator equals round brackets లో number into 2 for number in range one to 6 అందాం.",
      "numbers_list మొత్తం లిస్ట్ ని [2, 4, 6, 8, 10] వెంటనే తయారు చేస్తుంది.",
      "కానీ numbers_generator కేవలం ఒక generator object ని ఇస్తుంది, loop చేసినప్పుడే వాల్యూస్ బయటకు వస్తాయి.",
      "గుర్తుంచుకోండి: Square brackets ఉంటే List Comprehension, Round brackets ఉంటే Generator Expression!"
    ]
  },
  {
    "id": "c08",
    "title": "What is a Lambda Function?",
    "lines": [
      "ఇప్పుడు మన మూడవ ముఖ్యమైన అంశం: Lambda Functions.",
      "Lambda function అంటే పేరు లేని ఒక చిన్న anonymous, single-line function.",
      "సాధారణంగా ఒక ఫంక్షన్ రాయాలంటే def keyword, పేరు, arguments, మరియు return రాయాలి.",
      "కానీ ఒకే ఒక్క లైన్ లో చిన్న operation చేయాలంటే lambda keyword సరిపోతుంది!",
      "syntax చాలా సులభం: lambda arguments colon expression.",
      "lambda_example.py లో add equals lambda a, b colon a plus b రాస్తే, అది రెండు సంఖ్యలను కూడి రిటర్న్ చేస్తుంది.",
      "add of 10, 20 అని కాల్ చేస్తే 30 వస్తుంది. ఇందులో return అని ప్రత్యేకంగా రాయాల్సిన అవసరం లేదు, ఆటోమేటిక్ గా రిటర్న్ అవుతుంది.",
      "మరికొన్ని ఉదాహరణలు చూద్దాం: square equals lambda number colon number into number. square of 5 ఇస్తే 25 వస్తుంది.",
      "అలాగే largest equals lambda a, b colon a if a greater than b else b. 20, 10 లో 20 ని కనిపెడుతుంది.",
      "check equals lambda number colon Even if number modulo 2 equals zero else Odd.",
      "గుర్తుంచుకోండి: Lambda ని కేవలం చిన్న operations కోసమే వాడాలి. పెద్ద లాజిక్ ఉంటే సాధారణ def ఫంక్షన్స్ వాడటమే మంచిది."
    ]
  },
  {
    "id": "c09",
    "title": "Using Lambda with map(), filter() and sorted()",
    "lines": [
      "మరి ఈ Lambda functions real-world లో ఎక్కువగా ఎక్కడ వాడతారు? map(), filter(), మరియు sorted() లతో!",
      "మొదటిది map() function. ఒక iterable లోని ప్రతి element పై ఒక operation ని అమలు చేస్తుంది.",
      "map_example.py లో numbers equals ఒకటి, 2, 3, 4, 5 తీసుకుని, map of lambda number colon number into 2 రాద్దాం.",
      "list of result ప్రింట్ చేస్తే: ప్రతి సంఖ్య రెట్టింపై [2, 4, 6, 8, 10] అని వస్తుంది.",
      "రెండవది filter() function. ఒక కండిషన్ ని satisfy చేసే elements ని మాత్రమే ఎంపిక చేస్తుంది.",
      "filter_example.py లో ఒకటి నుండి 8 వరకు ఉన్న లిస్ట్ లో, filter of lambda number colon number modulo 2 equals zero రాద్దాం.",
      "list of result ప్రింట్ చేస్తే: కేవలం సరి సంఖ్యలైన [2, 4, 6, 8] మాత్రమే ఫిల్టర్ అయి వస్తాయి.",
      "మూడవది sorted() with lambda. Complex data ని మనకు నచ్చిన విధంగా sort చేయడానికి lambda కీవర్డ్ కీ గా పనిచేస్తుంది.",
      "sorted_example.py లో విద్యార్థుల పేర్లు మరియు మార్కులు ఉన్న tuples లిస్ట్ ని తీసుకుందాం.",
      "key equals lambda student colon student of one అని ఇస్తే, మార్కుల ఆధారంగా ascending order లో sort అవుతుంది.",
      "reverse equals True అని పెడితే, అత్యధిక మార్కుల నుండి తక్కువ మార్కులకు descending order లో చక్కగా sort అవుతుంది!"
    ]
  },
  {
    "id": "c10",
    "title": "Mini-Project: Student Marks Processor",
    "lines": [
      "ఇప్పుడు మనం నేర్చుకున్న Generator, Lambda, map, filter, మరియు sorted concepts అన్నీ కలిపి ఒక ప్రాక్టికల్ ప్రాజెక్ట్ చేద్దాం: Student Marks Processor!",
      "మన ప్రోగ్రామ్ విద్యార్థుల మార్కులను స్టోర్ చేసి, generator ద్వారా ఒక్కొక్కటిగా అందిస్తుంది.",
      "తర్వాత map మరియు lambda ద్వారా ప్రతి విద్యార్థికి 5 బోనస్ మార్కులను కలుపుతుంది.",
      "filter ద్వారా 50 లేదా అంతకంటే ఎక్కువ మార్కులు వచ్చి పాస్ అయిన వారిని ఎంపిక చేస్తుంది.",
      "చివరగా sorted ద్వారా అత్యధిక మార్కుల నుండి తక్కువ మార్కులకు వరుస క్రమంలో అమరుస్తుంది.",
      "VS Code లో student_marks_processor.py అనే ఫైల్ ఓపెన్ చేద్దాం.",
      "marks equals 45, 80, 35, 90, 60 అని తీసుకుని, def get_marks generator ని రాసి print చేద్దాం.",
      "updated_marks equals list of map of lambda mark colon mark plus 5 marks అని రాద్దాం. 50, 85, 40, 95, 65 వస్తాయి.",
      "passed_marks equals list of filter of lambda mark colon mark greater than or equal to 50 updated_marks అని రాద్దాం.",
      "highest_marks equals sorted of updated_marks comma reverse equals True అని రాసి ప్రింట్ చేద్దాం.",
      "Terminal లో run చేస్తే: Original marks, Updated bonus marks, Passed marks, మరియు Highest to Lowest marks అన్నీ పర్ఫెక్ట్ గా డిస్ప్లే అయ్యాయి!",
      "చిన్న కోడ్ తో ఎంత పెద్ద డేటా ప్రాసెసింగ్ చేసామో చూశారా! Real-world AI data pipelines లో ఇలాంటి టెక్నిక్స్ ఎంతో కీలకం."
    ]
  },
  {
    "id": "c11",
    "title": "Common Beginner Mistakes",
    "lines": [
      "వీడియో ముగించే ముందు, బిగినర్స్ చేసే 5 సాధారణ తప్పులు తెలుసుకుందాం.",
      "మిస్టేక్ ఒకటి: Iterator ముగిసిన తర్వాత కూడా next() ని కాల్ చేయడం. డేటా అయిపోతే StopIteration వస్తుంది.",
      "మిస్టేక్ రెండు: yield మరియు return ల మధ్య కన్ఫ్యూజ్ అవ్వడం. return ఫంక్షన్ ని ఆపేస్తుంది, yield కేవలం pause చేస్తుంది.",
      "మిస్టేక్ మూడు: Generator ఆటోమేటిక్ గా restart అవుతుంది అనుకోవడం. Generator ఎప్పుడూ ముందుకు మాత్రమే సాగుతుంది. మళ్ళీ కావాలంటే కొత్త generator ని పిలవాలి.",
      "మిస్టేక్ నాలుగు: Lambda లో పెద్ద పెద్ద complicated లాజిక్ రాయడం. కాంప్లెక్స్ పనులకు def functions వాడాలి.",
      "మిస్టేక్ ఐదు: map మరియు filter ల ఫలితాలను ప్రింట్ చేసేటప్పుడు list() కన్వర్షన్ మర్చిపోవడం. list() రాయకపోతే కేవలం object reference మాత్రమే కనిపిస్తుంది."
    ]
  },
  {
    "id": "c12",
    "title": "Summary, Homework & Next Video",
    "lines": [
      "Congratulations! మీరు Python Iterators, Generators, మరియు Lambda Functions ని విజయవంతంగా నేర్చుకున్నారు.",
      "ఈ రోజు మనం Iterables vs Iterators, iter() మరియు next(), StopIteration, Custom Iterators.",
      "Generators మరియు yield keyword, Generator Expressions, Lambda Functions, map(), filter(), sorted(), మరియు Student Marks Processor ని పూర్తి చేశాం.",
      "ఇప్పుడు మీకు ప్రాక్టీస్ కోసం 6 Homework Tasks ఇస్తున్నాను:",
      "టాస్క్ ఒకటి: 5 పేర్లు ఉన్న లిస్ట్ ని iter() గా మార్చి next() తో ప్రింట్ చేయండి.",
      "టాస్క్ రెండు: ఒకటి నుండి 5 వరకు సంఖ్యలను ఇచ్చే Custom Iterator class ని రాయండి.",
      "టాస్క్ మూడు: 2 నుండి 20 వరకు సరి సంఖ్యలను ఇచ్చే Number Generator ని yield తో రాయండి.",
      "టాస్క్ నాలుగు: ఒక సంఖ్య యొక్క square, cube, మరియు even or odd ని చెప్పే Lambda functions ని రాయండి.",
      "టాస్క్ ఐదు: ఒకటి నుండి 20 సంఖ్యల లిస్ట్ పై map తో squares చేసి, filter తో సరి సంఖ్యలను వేరు చేయండి.",
      "టాస్క్ ఆరు: విద్యార్థుల పేర్లు మరియు మార్కుల లిస్ట్ ని sorted మరియు lambda తో highest to lowest మార్కులతో sort చేయండి.",
      "ఈ 6 tasks ని మీ VS Code లో తప్పకుండా practice చేయండి.",
      "మన తర్వాతి Video 13 చాలా చాలా ప్రత్యేకం! Artificial Intelligence కి పునాది అయిన గణితంలోకి అడుగుపెడుతున్నాం: Linear Algebra for AI – Vectors, Matrices and Basic Operations!",
      "Keep practicing, keep learning, and I will see you in Video 13!"
    ]
  }
]

with open("src/AICourseV12/script.te.json", "w", encoding="utf-8") as f:
    json.dump(scenes, f, ensure_ascii=False, indent=2)

print(f"Created script.te.json with {len(scenes)} scenes and {sum(len(s['lines']) for s in scenes)} total lines.")
