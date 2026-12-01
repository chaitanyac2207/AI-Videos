import json, os

os.makedirs("src/AICourseV11", exist_ok=True)
os.makedirs("src/AICourseV11/scenes", exist_ok=True)
os.makedirs("public/audio/course11/vo", exist_ok=True)

scenes = [
  {
    "id": "c01",
    "title": "Introduction and Recap",
    "lines": [
      "అందరికీ నమస్కారం! మన AI Engineer Course లోని Video 11 కి స్వాగతం.",
      "మన previous video లో Python Modules, Packages, మరియు File Handling గురించి చాలా వివరంగా నేర్చుకున్నాం.",
      "Built-in modules అయిన math మరియు random, custom modules తయారీ, మరియు package folders లో init.py ప్రాముఖ్యత చూశాం.",
      "అలాగే file handling లో read, write, append modes, with open context manager, మరియు Student Info Saver ప్రాజెక్ట్ ని build చేశాం.",
      "ఈ రోజు మనం real-world software development లో అత్యంత కీలకమైన మరొక topic నేర్చుకోబోతున్నాం: అదే Python Exception Handling!",
      "మనం రాసిన program లో ఒక user number కి బదులుగా text ఎంటర్ చేసినప్పుడు, లేదా ఒక సంఖ్యని సున్నాతో divide చేసినప్పుడు ఏమవుతుంది?",
      "సాధారణంగా program మధ్యలోనే crash అయి ఆగిపోతుంది. ఇది real applications లో చాలా పెద్ద సమస్య.",
      "ఒక professional developer గా, unexpected situations వచ్చినప్పుడు కూడా program crash అవ్వకుండా ఎలా handle చేయాలో ఈ వీడియో లో step-by-step practical గా నేర్చుకుందాం.",
      "వీడియో ని ఎక్కడా skip చేయకుండా పూర్తి శ్రద్ధతో చూడండి. Let's begin!"
    ]
  },
  {
    "id": "c02",
    "title": "What are Errors and Exceptions?",
    "lines": [
      "ముందుగా, అసలు Error అంటే ఏమిటో మరియు Exceptions అంటే ఏమిటో practical గా అర్థం చేసుకుందాం.",
      "Error అంటే మన program మనం అనుకున్న విధంగా పనిచేయకుండా అడ్డుకునే ఒక సమస్య.",
      "దీన్ని అర్థం చేసుకోవడానికి ఒక simple live coding example చూద్దాం.",
      "VS Code లో error_example.py అనే file create చేసి a equals 10, b equals 0, result equals a by b, print of result అని రాసి run చేద్దాం.",
      "Terminal లో వెంటనే ZeroDivisionError division by zero అనే error message వచ్చి program crash అయింది!",
      "ఎందుకంటే గణితంలో మరియు Python లో ఒక సంఖ్యని సున్నాతో భాగించడం సాధ్యం కాదు, అందుకే Python ఒక Exception ని raise చేసింది.",
      "ఇప్పుడు మనం తెలుసుకోవాల్సిన అతి ముఖ్యమైన తేడా: Syntax Error మరియు Exception మధ్య తేడా ఏంటి?",
      "మొదటిది: Syntax Error. Python grammar లేదా language rules ని తప్పుగా రాసినప్పుడు ఇది వస్తుంది.",
      "ఉదాహరణకు if 10 greater than 5 పక్కన colon పెట్టడం మర్చిపోతే, Python syntax ని అర్థం చేసుకోలేదు, program run అవ్వకముందే SyntaxError వస్తుంది.",
      "రెండవది: Exception. Code syntax పరంగా సరైనదే అయినప్పటికీ, program run అవుతున్న సమయంలో ఎదురయ్యే సమస్యను Exception అంటారు.",
      "ఉదాహరణకు a by b లో syntax అంతా కరెక్ట్, కానీ run అయ్యే సమయంలో b value zero అవ్వడం వల్ల runtime exception వచ్చింది.",
      "గుర్తుంచుకోండి: Syntax error ఉంటే program అసలు మొదలే కాదు, కానీ exception అనేది program run అవుతున్నప్పుడు వస్తుంది!"
    ]
  },
  {
    "id": "c03",
    "title": "What is Exception Handling?",
    "lines": [
      "మరి Exception Handling అంటే ఏమిటి?",
      "Exception handling అంటే మన program run అవుతున్నప్పుడు ఊహించని సమస్యలు ఎదురైనా, program మధ్యలోనే crash అవ్వకుండా జాగ్రత్తగా కాపాడే పద్ధతి.",
      "ఒక real-world mobile app లేదా web application లో యూజర్ ఏదైనా తప్పు ఇన్పుట్ ఇస్తే app sudden గా close అయిపోకూడదు కదా.",
      "దానికి బదులుగా: యూజర్ కి అర్థమయ్యేలా 'దయచేసి సరైన నంబర్ ఇవ్వండి' లేదా 'సున్నాతో భాగించడం సాధ్యం కాదు' అని ఒక friendly message చూపించాలి.",
      "దీనికోసం Python మనకు రెండు అద్భుతమైన keywords ని అందిస్తుంది: ఒకటి try, రెండవది except!",
      "ఇప్పుడు ఈ try మరియు except keywords ని real code లో ఎలా వాడాలో practical గా చూద్దాం."
    ]
  },
  {
    "id": "c04",
    "title": "The try and except Block",
    "lines": [
      "Python లో try block లోపల మనం exception వచ్చే అవకాశం ఉన్న code ని ఉంచుతాం.",
      "మరియు except block లోపల, ఒకవేళ ఆ exception వస్తే ఏం చేయాలో ఆ ప్రత్యామ్నాయ logic ని రాస్తాం.",
      "దీన్ని live code తో చూద్దాం. try_except.py అనే file open చేద్దాం.",
      "try colon అని పెట్టి, లోపల a equals 10, b equals 0, result equals a by b, print of result అని రాస్తున్నాం.",
      "తర్వాత except colon అని పెట్టి, లోపల print of Something went wrong అని రాస్తున్నాం.",
      "ఇప్పుడు code line by line ఎలా execute అవుతుందో గమనించండి.",
      "Python మొదట try block లోకి ప్రవేశిస్తుంది. a by b చేయగానే division by zero సమస్య వస్తుంది.",
      "వెంటనే Python try block లోని మిగిలిన statements ని skip చేసి, direct గా except block లోకి జంప్ అవుతుంది.",
      "Terminal లో run చేస్తే: crash అవ్వకుండా 'Something went wrong' అని చక్కగా ప్రింట్ అయింది!",
      "కానీ ఇక్కడ ఒక చిన్న లోపం ఉంది: bare except వాడితే అసలు ఏ తప్పు జరిగిందో ఖచ్చితంగా తెలియదు.",
      "అందుకే professional coding లో మనం Specific Exceptions ని handle చేయాలి, అది ఎలాగో ఇప్పుడు చూద్దాం."
    ]
  },
  {
    "id": "c05",
    "title": "Handling Specific Exceptions",
    "lines": [
      "Python మనకు వేర్వేరు సమస్యల కోసం వేర్వేరు Built-in Exception classes ని అందిస్తుంది.",
      "ZeroDivisionError: సంఖ్యను సున్నాతో భాగించినప్పుడు వస్తుంది.",
      "ValueError: డేటా టైప్ కరెక్ట్ అయినా, ఫంక్షన్ కి ఇచ్చిన value తప్పుగా ఉన్నప్పుడు వస్తుంది.",
      "TypeError: ఒక ఆపరేషన్ కి సరిపోని డేటా టైప్ ని వాడినప్పుడు వస్తుంది, like string plus number.",
      "IndexError: list లో లేని index ని access చేయడానికి ప్రయత్నించినప్పుడు వస్తుంది.",
      "KeyError: dictionary లో లేని key ని వెతికినప్పుడు వస్తుంది.",
      "మరియు FileNotFoundError: కంప్యూటర్ లో లేని ఫైల్ ని open చేయడానికి ప్రయత్నించినప్పుడు వస్తుంది.",
      "ఇప్పుడు కొన్ని practical examples చూద్దాం. zero_division.py లో except ZeroDivisionError colon అని రాస్తే కేవలం division error మాత్రమే handle అవుతుంది.",
      "value_error.py లో age equals int of input తీసుకుని, except ValueError రాస్తే, యూజర్ text ఎంటర్ చేసినప్పుడు 'Please enter a valid number' అని వస్తుంది.",
      "అలాగే index_error.py లో మూడు elements ఉన్న list లో numbers of 5 అని రాస్తే, except IndexError 'List position does not exist' అని safe గా చూపిస్తుంది.",
      "ఇలా specific exceptions ని catch చేయడం వల్ల debugging చాలా సులభం అవుతుంది."
    ]
  },
  {
    "id": "c06",
    "title": "Handling Multiple Exceptions",
    "lines": [
      "కొన్నిసార్లు ఒకే block of code లో వేర్వేరు రకాల exceptions వచ్చే అవకాశం ఉంటుంది.",
      "అలాంటప్పుడు మనం ఒకే try block కింద multiple except blocks ని సులభంగా రాసుకోవచ్చు.",
      "multiple_exceptions.py లో ఒక practical calculator input రాద్దాం.",
      "try block లోపల a equals int of input of first number, b equals int of input of second number, result equals a by b అని రాస్తున్నాం.",
      "కింద మొదటిది: except ValueError colon — 'Please enter numbers only' అని ప్రింట్ చేస్తాం.",
      "రెండవది: except ZeroDivisionError colon — 'Cannot divide by zero' అని ప్రింట్ చేస్తాం.",
      "ఇప్పుడు మూడు వేర్వేరు టెస్టులు చేద్దాం!",
      "టెస్ట్ ఒకటి: 20 మరియు 5 ఇస్తే, Result 4.0 అని విజయవంతంగా వచ్చింది.",
      "టెస్ట్ రెండు: మొదటి నంబర్ కి బదులుగా hello అని ఇస్తే, ValueError catch అయి 'Please enter numbers only' అని వచ్చింది.",
      "టెస్ట్ మూడు: రెండవ నంబర్ గా సున్నా ఇస్తే, ZeroDivisionError catch అయి 'Cannot divide by zero' అని వచ్చింది.",
      "గమనించారా! ఏ సమస్య వచ్చినా program crash అవ్వకుండా, సరిగ్గా దానికి సంబంధించిన except block మాత్రమే execute అయింది."
    ]
  },
  {
    "id": "c07",
    "title": "The else Block",
    "lines": [
      "ఇప్పుడు Python exception handling లోని మరొక powerful keyword ని నేర్చుకుందాం: అదే else block!",
      "చాలామందికి ఒక సందేహం వస్తుంది: if-else లో else తెలుసు, మరి try block లో else ఎందుకు అని?",
      "try block లోని code ఎటువంటి exception రాకుండా successfully పూర్తి అయినప్పుడు మాత్రమే else block execute అవుతుంది!",
      "ఒకవేళ try block లో ఏదైనా exception వస్తే, else block అసలు execute అవ్వదు.",
      "try_else.py లో try block లో a, b input తీసుకుని a by b calculation చేస్తున్నాం.",
      "except ValueError మరియు except ZeroDivisionError రాస్తున్నాం.",
      "వాటి కింద else colon అని రాసి, 'Division successful' మరియు print of result అని రాస్తున్నాం.",
      "టెస్ట్ ఒకటి లో 20 మరియు 5 ఇస్తే: ఎటువంటి error రాలేదు కాబట్టి else block run అయి Division successful, Result 4.0 అని వచ్చింది.",
      "టెస్ట్ రెండు లో hello ఇస్తే: exception వచ్చింది కాబట్టి except block run అయింది, else block పూర్తిగా skip అయింది.",
      "Calculation సక్సెస్ అయినప్పుడు మాత్రమే చేయాల్సిన పనులను else block లో రాయడం ఒక professional coding standard!"
    ]
  },
  {
    "id": "c08",
    "title": "The finally Block",
    "lines": [
      "ఇప్పుడు మరొక అత్యంత ముఖ్యమైన keyword: finally block!",
      "finally block యొక్క సూపర్ పవర్ ఏమిటంటే: try block లో exception వచ్చినా, రాకపోయినా ఇది కచ్చితంగా execute అవుతుంది!",
      "Real-world programming లో database connections close చేయడానికి, open చేసిన files ని safely మూసివేయడానికి finally block ని ఉపయోగిస్తారు.",
      "try_finally.py లో try block లో 10 by 0, except ZeroDivisionError, మరియు చివరగా finally colon లో print of Program completed అని రాద్దాం.",
      "run చేస్తే: Cannot divide by zero వచ్చింది, మరియు దాని కింద Program completed అని finally కూడా execute అయింది.",
      "ఇప్పుడు b equals 2 పెట్టి మళ్ళీ run చేద్దాం: 5.0 వచ్చింది, మరియు చివర Program completed అని మళ్ళీ execute అయింది!",
      "స్క్రీన్ పై ఉన్న complete exception handling flow chart ని చూడండి:",
      "START నుండి మొదలై TRY లోకి వెళ్తుంది. Exception వస్తే EXCEPT, error లేకపోతే ELSE run అవుతాయి.",
      "చివరగా ఏది జరిగినా సరే, FINALLY గుండా ప్రయాణించి ప్రోగ్రామ్ END అవుతుంది. ఈ నాలుగు భాగాల ఆర్డర్ ని ఎప్పుడూ గుర్తుంచుకోండి!"
    ]
  },
  {
    "id": "c09",
    "title": "What is the raise Keyword?",
    "lines": [
      "ఇప్పటివరకు Python స్వయంగా raise చేసిన built-in exceptions ని మనం catch చేశాం కదా.",
      "కానీ కొన్నిసార్లు మన బిజినెస్ రూల్స్ లేదా కండిషన్స్ కి వ్యతిరేకంగా డేటా వచ్చినప్పుడు, మనమే స్వయంగా ఒక exception ని సృష్టించాల్సి వస్తుంది.",
      "దీనికోసం Python మనకు raise అనే keyword ని అందిస్తుంది.",
      "ఒక real-world ఉదాహరణ చూద్దాం: ఒక voting application లో యూజర్ వయస్సు 18 కంటే తక్కువ ఉంటే మనం ముందుకు వెళ్లకూడదు.",
      "raise_example.py లో age equals int of input తీసుకుని, if age less than 18 అయితే, raise ValueError of You must be 18 or above అని రాద్దాం.",
      "టెస్ట్ ఒకటి లో age 16 ఇస్తే, Python వెంటనే ValueError raise చేసి ప్రోగ్రామ్ ని ఆపుతుంది.",
      "టెస్ట్ రెండు లో age 20 ఇస్తే, 'You are eligible' అని విజయవంతంగా ముందుకు సాగుతుంది.",
      "ఇప్పుడు ఈ raise చేసిన exception ని try-except తో ఎలా పట్టుకోవాలో చూద్దాం.",
      "try block లో if age less than 18 raise ValueError రాసి, except ValueError as error అని రాస్తున్నాం.",
      "ఇక్కడ as error అంటే, ఆ exception యొక్క message ని error అనే variable లోకి తీసుకుని screen పై ప్రింట్ చేసుకోవచ్చు.",
      "టెస్ట్ చేస్తే: Error: Age must be 18 or above అని ఎటువంటి crash లేకుండా neat గా display అయింది!"
    ]
  },
  {
    "id": "c10",
    "title": "Creating Custom Exceptions",
    "lines": [
      "Python లో built-in exceptions మాత్రమే కాకుండా, మన సొంత అవసరాల కోసం ప్రత్యేకమైన Custom Exception Classes ని కూడా తయారు చేసుకోవచ్చు.",
      "దీన్ని Object-Oriented Programming లోని Inheritance పద్ధతి ద్వారా చేస్తాం.",
      "custom_exception.py లో class InvalidAgeError of Exception colon pass అని ఒక కొత్త class ని define చేద్దాం.",
      "ఇక్కడ InvalidAgeError అనేది మన సొంత exception class, ఇది Python యొక్క built-in Exception class నుండి లక్షణాలను పొందుతుంది.",
      "ఇప్పుడు try block లో if age less than 18 అయితే raise InvalidAgeError of Age must be 18 or above అని మన కొత్త exception ని raise చేస్తున్నాం.",
      "మరియు except InvalidAgeError as error అని రాసి ప్రింట్ చేస్తున్నాం.",
      "పెద్ద పెద్ద software projects మరియు AI applications లో specific business errors ని స్పష్టంగా గుర్తించడానికి custom exceptions ని విరివిగా వాడతారు."
    ]
  },
  {
    "id": "c11",
    "title": "Mini-Project: Safe Calculator",
    "lines": [
      "ఇప్పుడు మనం నేర్చుకున్న try, except, else, మరియు finally concepts అన్నింటినీ కలిపి ఒక Safe Calculator mini-project ని build చేద్దాం!",
      "మన కాలిక్యులేటర్ యూజర్ నుండి రెండు సంఖ్యలను తీసుకుంటుంది, 4 గణిత ఆపరేషన్లను ఆఫర్ చేస్తుంది, మరియు ఎలాంటి తప్పులు జరిగినా crash అవ్వకుండా భద్రంగా పనిచేస్తుంది.",
      "VS Code లో safe_calculator.py అనే ఫైల్ ఓపెన్ చేద్దాం.",
      "స్టెప్ ఒకటి: try block లోపల a equals float of input, b equals float of input అని రెండు సంఖ్యలను తీసుకుంటున్నాం. float వాడటం వల్ల దశాంస సంఖ్యలు కూడా పనిచేస్తాయి.",
      "స్టెప్ రెండు: 4 ఆప్షన్లను చూపిస్తున్నాం: ఆప్షన్ ఒకటి Addition, ఆప్షన్ రెండు Subtraction, ఆప్షన్ మూడు Multiplication, మరియు ఆప్షన్ నాలుగు Division.",
      "స్టెప్ మూడు: if choice equals one a plus b, elif choice equals two a minus b, elif choice equals three a into b, elif choice equals four a by b calculation చేస్తున్నాం.",
      "స్టెప్ నాలుగు: except ValueError రాసి 'Please enter valid numbers' అంటున్నాం, మరియు except ZeroDivisionError రాసి 'Cannot divide by zero' అంటున్నాం.",
      "స్టెప్ ఐదు: else block లో 'Calculation successful, Result' ప్రింట్ చేస్తున్నాం, మరియు finally block లో 'Calculator closed' అని resource cleanup చేస్తున్నాం.",
      "ఇప్పుడు terminal లో లైవ్ గా టెస్ట్ చేద్దాం!",
      "టెస్ట్ ఒకటి: ఫస్ట్ నంబర్ 20, సెకండ్ నంబర్ 10, ఛాయిస్ ఒకటి ఇస్తే: Calculation successful, Result 30.0, Calculator closed అని వచ్చింది.",
      "టెస్ట్ రెండు: ఫస్ట్ నంబర్ 20, సెకండ్ నంబర్ సున్నా, ఛాయిస్ 4 ఇస్తే: Cannot divide by zero, Calculator closed అని వచ్చింది.",
      "టెస్ట్ మూడు: నంబర్ కి బదులుగా hello ఇస్తే: Please enter valid numbers, Calculator closed అని వచ్చింది.",
      "గమనించారా! ఎలాంటి తప్పు ఇన్పుట్ ఇచ్చినా ప్రోగ్రామ్ క్రాష్ అవ్వలేదు, ఇదే ప్రొఫెషనల్ సాఫ్ట్‌వేర్ ఇంజనీరింగ్!"
    ]
  },
  {
    "id": "c12",
    "title": "Common Mistakes",
    "lines": [
      "వీడియో ముగించే ముందు, డెవలపర్లు సాధారణంగా చేసే 5 ముఖ్యమైన తప్పులను చూద్దాం.",
      "మిస్టేక్ ఒకటి: try లేకుండా direct గా except రాయడం. Python లో except ఎప్పుడూ try తో మాత్రమే జతకట్టాలి.",
      "మిస్టేక్ రెండు: తప్పు exception ని handle చేయడం. సున్నాతో భాగించేటప్పుడు ValueError కాకుండా ZeroDivisionError ని మాత్రమే వాడాలి.",
      "మిస్టేక్ మూడు: ప్రతిచోటా bare except వాడటం. ఇది నిజమైన programming bugs ని దాచిపెడుతుంది, కాబట్టి specific exception ని మాత్రమే వాడండి.",
      "మిస్టేక్ నాలుగు: Indentation మర్చిపోవడం. try, except, else, finally లోపల రాసే కోడ్ సరైన 4 spaces ఇండెంటేషన్ తో ఉండాలి.",
      "మిస్టేక్ ఐదు: finally కేవలం error వచ్చినప్పుడే రన్ అవుతుంది అని అనుకోవడం. గుర్తుంచుకోండి, error వచ్చినా రాకపోయినా finally ఎల్లప్పుడూ రన్ అవుతుంది!"
    ]
  },
  {
    "id": "c13",
    "title": "Summary, Homework & Next Video",
    "lines": [
      "Congratulations! మీరు Python Exception Handling ని విజయవంతంగా పూర్తి చేశారు.",
      "ఈ రోజు మనం Syntax errors vs Exceptions, try and except blocks, handling specific and multiple exceptions నేర్చుకున్నాం.",
      "else block, finally block, raise keyword, custom exception classes, మరియు Safe Calculator ప్రాజెక్ట్ ని ప్రాక్టికల్ గా నిర్మించాం.",
      "ఇప్పుడు మీకు 5 Homework Tasks ఇస్తున్నాను:",
      "టాస్క్ ఒకటి: Safe Division. రెండు సంఖ్యలను భాగించే ప్రోగ్రామ్ రాసి invalid inputs మరియు zero division ని handle చేయండి.",
      "టాస్క్ రెండు: Age Validation. యూజర్ వయస్సు 18 కంటే తక్కువ ఉంటే raise ValueError చేసి exception ని catch చేయండి.",
      "టాస్క్ మూడు: List Access. 5 సంఖ్యలు ఉన్న లిస్ట్ లో యూజర్ ఇచ్చిన ఇండెక్స్ ని చూపిస్తూ IndexError ని handle చేయండి.",
      "టాస్క్ నాలుగు: File Handling. data.txt ఫైల్ ని open చేస్తూ FileNotFoundError ని safe గా handle చేయండి.",
      "టాస్క్ ఐదు: Custom Exception. InsufficientBalanceError అనే custom exception ని తయారు చేసి bank withdrawal ప్రోగ్రామ్ రాయండి.",
      "ఈ 5 ప్రోగ్రామ్స్ ని మీ VS Code లో తప్పకుండా code చేసి practice చేయండి.",
      "మన తర్వాతి Video 12 లో: Python Iterators, Generators, మరియు Lambda Functions గురించి లోతుగా నేర్చుకోబోతున్నాం.",
      "Keep practicing, keep learning, and I will see you in the next video!"
    ]
  }
]

with open("src/AICourseV11/script.te.json", "w", encoding="utf-8") as f:
    json.dump(scenes, f, ensure_ascii=False, indent=2)

print("Generated src/AICourseV11/script.te.json successfully!")
print(f"Total scenes: {len(scenes)}")
print(f"Total lines: {sum(len(s['lines']) for s in scenes)}")
