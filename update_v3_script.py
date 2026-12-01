import json

scenes = [
  {
    "id": "c01",
    "title": "Course Intro & Overview",
    "lines": [
      "Hello everyone! Welcome back to our AI Engineer course.",
      "Previous video లో మనం Python 3.13, Visual Studio Code, మరియు Git ని successfully install చేసి setup చేసుకున్నాం.",
      "మనం ఒక project folder create చేసి, hello.py ఫైల్ రన్ చేసి మన programming journey ని start చేశాం.",
      "Today, we are entering the real foundation of programming: Python Variables, Data Types, Memory Internals, and Operators.",
      "చాలామంది variables అంటే కేవలం ఒక value store చేసే box అని అనుకుంటారు.",
      "కానీ ఒక professional AI Engineer కి Python memory లో variables ఎలా behave చేస్తాయో తెలియాలి.",
      "ఈ వీడియో లో మనం variables మరియు memory concept ని step-by-step practical గా నేర్చుకోబోతున్నాం.",
      "Python లో dynamic typing ఎలా పనిచేస్తుంది, RAM memory లో object references ఎలా create అవుతాయి?",
      "id function మరియు Small Integer Caching అంటే ఏమిటి?",
      "Mutable మరియు Immutable data types మధ్య ఉన్న core difference ఏంటి?",
      "అలాగే double equals మరియు is operator మధ్య ఉన్న అసలైన తేడా ఏంటి?",
      "చివర్లో, మనం నేర్చుకున్న concepts తో ఒక real-world AI Prompt Token & Cost Calculator ని live గా build చేయబోతున్నాం.",
      "వీడియో ని ఎక్కడా skip చేయకుండా complete గా చూడండి, laptop open చేసి నాతో పాటు code practice చేయండి.",
      "Let's dive into the core concepts!"
    ]
  },
  {
    "id": "c02",
    "title": "What is a Variable? (Memory Model & Rules)",
    "lines": [
      "మొదటగా, Variable అంటే ఏమిటో practical గా అర్థం చేసుకుందాం.",
      "సాధారణంగా C, C++ లేదా Java లాంటి languages లో ఒక variable create చేయాలంటే datatype ని ముందే declare చేయాలి.",
      "ఉదాహరణకు int age = 25 అని రాయాలి. కానీ Python లో అలా రాయాల్సిన అవసరం లేదు.",
      "Python is a dynamically typed language. అంటే మనం age = 25 అని రాస్తే, Python runtime automatically అది integer అని detect చేస్తుంది.",
      "కానీ ఇక్కడ చాలా ముఖ్యమైన విషయం గమనించాలి.",
      "Python లో variable అనేది value ని store చేసే box కాదు. It is just a label or tag pointing to an object in memory.",
      "మీరు age = 25 అని రాసినప్పుడు, Python memory లో 25 అనే integer object ని create చేసి, age అనే label ని ఆ object కి point చేస్తుంది.",
      "ఒకవేళ మీరు user_age = age అని రాస్తే, కొత్త object create అవ్వదు. user_age కూడా అదే 25 object కి point చేస్తుంది.",
      "ఇప్పుడు variable naming rules తెలుసుకుందాం.",
      "Rule 1: Variable name ఎప్పుడూ letter లేదా underscore తోనే start అవ్వాలి. ఎప్పుడూ number తో start అవ్వకూడదు.",
      "ఉదాహరణకు model_1 అనేది valid, కానీ 1_model అనేది invalid syntax error.",
      "Rule 2: Variable names లో letters, numbers, మరియు underscores మాత్రమే ఉండాలి. Spaces లేదా special characters ఉండకూడదు.",
      "Rule 3: Python is case-sensitive. అంటే small age, capital Age, మరియు ALL CAPS AGE మూడు వేర్వేరు variables.",
      "Rule 4: Python keywords అయిన if, for, while, def లాంటి పేర్లను variable names గా వాడకూడదు.",
      "PEP 8 standard ప్రకారం variables కి ఎప్పుడూ descriptive snake_case పేర్లు వాడాలి, like student_score లేదా learning_rate.",
      "ఇప్పుడు Python లో ఉన్న core data types గురించి తెలుసుకుందాం."
    ]
  },
  {
    "id": "c03",
    "title": "Fundamental Primitive Data Types",
    "lines": [
      "Python లో data ని store చేయడానికి 5 fundamental primitive data types ఉన్నాయి.",
      "మొదటిది int, అంటే Integer. ఇది positive లేదా negative whole numbers ని store చేస్తుంది, like 10, -50, 1000.",
      "Python 3 లో integer కి fixed memory limit ఉండదు, మీ system RAM ఉన్నంత వరకు ఎంత పెద్ద సంఖ్యనైనా store చేయవచ్చు.",
      "రెండవది float, అంటే Floating-point numbers. Decimal points ఉన్న numbers ని float అంటాం, like 3.14, 0.001, లేదా -99.85.",
      "AI మరియు Machine Learning లో model weights, gradients, మరియు loss values అన్నీ float రూపంలోనే ఉంటాయి.",
      "మూడవది str, అంటే String. Single quotes లేదా double quotes లో రాసే text ని string అంటాం, like 'AI Engineer' లేదా 'Python'.",
      "Python strings Unicode support చేస్తాయి, అంటే Telugu, Hindi, emojis కూడా string లో store చేయవచ్చు.",
      "నాలుగవది bool, అంటే Boolean. ఇందులో కేవలం రెండే values ఉంటాయి: True మరియు False.",
      "ఇక్కడ Capital T మరియు Capital F వాడాలి, small true రాస్తే error వస్తుంది.",
      "AI decision making మరియు conditional logic లో booleans అత్యంత కీలకం.",
      "ఐదవది NoneType, దీని value None. ఒక variable లో ప్రస్తుతం ఏ value లేదు అని చెప్పడానికి None వాడతాం.",
      "Data Science లో missing values లేదా empty initializations ని represent చేయడానికి None ని విస్తృతంగా ఉపయోగిస్తాం.",
      "మనం ఒక variable యొక్క data type ని తెలుసుకోవడానికి type built-in function ని ఉపయోగిస్తాం.",
      "VS Code లో x = 10, y = 3.14, name = 'Deepak' అని రాసి, type of x, type of y, type of name ని print చేసి రన్ చేయండి.",
      "Terminal లో class int, class float, class str అని స్పష్టంగా output వస్తుంది.",
      "ఈ primitive types ని బాగా గుర్తుంచుకోండి, ఎందుకంటే మొత్తం AI programming వీటికి పునాది.",
      "ఇప్పుడు మనం అత్యంత ఆసక్తికరమైన Python Memory Internals లోకి వెళ్దాం!"
    ]
  },
  {
    "id": "c04",
    "title": "Deep Dive: Memory Internals & id()",
    "lines": [
      "Python లో 'Everything is an Object' అనే ఒక ప్రసిద్ధ గోల్డెన్ రూల్ ఉంది.",
      "Numbers, strings, functions, classes — అన్నీ Python లో heap memory లో objects గానే నిల్వ ఉంటాయి.",
      "ఒక object memory లో ఎక్కడ store అయిందో తెలుసుకోవడానికి Python మనకు id built-in function ని అందిస్తుంది.",
      "id of variable అనేది ఆ object యొక్క unique memory address ని integer రూపంలో రిటర్న్ చేస్తుంది.",
      "ఇప్పుడు ఒక practical experiment చూద్దాం. a = 100 మరియు b = 100 అని రాయండి.",
      "ఇప్పుడు a యొక్క id మరియు b యొక్క id ని print చేసి చూడండి. రెండు id లు exact గా సేమ్ వస్తాయి!",
      "దీని అర్థం ఏంటో తెలుసా? Python రెండు వేర్వేరు memory slots waste చేయకుండా, ఒకే 100 object కి a మరియు b రెండింటినీ link చేసింది.",
      "దీన్నే Python లో 'Small Integer Caching' లేదా 'Integer Interning' అంటారు.",
      "Python performance ని optimize చేయడానికి -5 నుండి 256 వరకు ఉన్న numbers ని Python startup లోనే ముందే RAM లో cache చేసి ఉంచుతుంది.",
      "మనం ఆ range లో ఏ variable create చేసినా, Python అదే pre-existing object memory address ని reuse చేస్తుంది.",
      "కానీ చాలా పెద్ద numbers, like a = 10000 మరియు b = 10000 రాస్తే, separate files లేదా dynamic memory లో వేర్వేరు addresses రావచ్చు.",
      "ఈ memory behavior ని అర్థం చేసుకోవడం వల్ల, memory leak లేకుండా high-performance AI models ని build చేయడం సాధ్యమవుతుంది.",
      "Python background లో Reference Counting మరియు Garbage Collection ద్వారా unnecessary objects ని automatically memory నుండి clean చేస్తుంది.",
      "ఒక object ని ఏ variable point చేయకపోతే, Garbage Collector ఆ memory ని free చేస్తుంది.",
      "ఈ memory architecture తెలిస్తే, next మనం చూడబోయే Mutability concept ని చాలా easily master చేయవచ్చు!"
    ]
  },
  {
    "id": "c05",
    "title": "Mutability vs Immutability (Core AI Concept)",
    "lines": [
      "Python లో data types రెండు categories గా విభజించబడ్డాయి: Mutable మరియు Immutable.",
      "ఇది Python లో మోస్ట్ fundamental concepts లో ఒకటి, జాగ్రత్తగా వినండి.",
      "Immutable అంటే once created, its value cannot be modified in-place.",
      "Python లో int, float, str, tuple, మరియు bool అన్నీ Immutable objects.",
      "చాలామందికి ఒక doubt వస్తుంది. x = 10 రాసి, తర్వాత x = 20 రాస్తే x value మారింది కదా, మరి Immutable ఎలా అవుతుంది?",
      "ఇక్కడే అసలైన visual magic ఉంది!",
      "మీరు x = 20 అని రాసినప్పుడు, పాత 10 object మారలేదు. Memory లో కొత్త 20 object create అయి, x label పాత 10 ని వదిలేసి కొత్త 20 కి point అయింది.",
      "దీన్ని practical గా చూద్దాం. x = 10 పెట్టి id of x ని print చేసి చూడండి. తర్వాత x = x + 1 పెట్టి మళ్ళీ id of x ని print చేసి చూడండి.",
      "రెండు memory addresses పూర్తిగా మారిపోవడం మీరు live గా గమనించవచ్చు!",
      "Strings కూడా immutable. greeting = 'hello' ఉన్నప్పుడు greeting[0] = 'H' అని రాస్తే TypeError crash వస్తుంది.",
      "మరి Mutable అంటే ఏమిటి? An object whose contents can be modified in-place without changing its memory address.",
      "Lists, Dictionaries, మరియు Sets mutable objects. వాటిని మనం upcoming videos లో deep గా చూస్తాం.",
      "AI మరియు Machine Learning లో Immutability ఎందుకు ముఖ్యం?",
      "Deep Learning models లో hyperparameters, model configuration, మరియు dictionary keys ఎప్పుడూ immutable గా ఉండాలి.",
      "అప్పుడే multi-threaded training లో data corruption జరగకుండా model stability ఉంటుంది.",
      "ఈ concept క్లియర్ అయితే, ఇప్పుడు Data Type Casting ఎలా చేయాలో చూద్దాం."
    ]
  },
  {
    "id": "c06",
    "title": "Type Conversion & Casting (Implicit vs Explicit)",
    "lines": [
      "మనం code రాస్తున్నప్పుడు ఒక data type ని మరొక data type గా మార్చాల్సిన అవసరం తరచుగా వస్తుంది.",
      "దీన్నే Type Conversion లేదా Type Casting అంటారు. ఇది రెండు రకాలు.",
      "మొదటిది: Implicit Type Conversion. ఇక్కడ Python automatically డేటాని ఎటువంటి data loss లేకుండా convert చేస్తుంది.",
      "ఉదాహరణకు a = 10 integer మరియు b = 2.5 float తీసుకుంటే, c = a + b చేసినప్పుడు result 12.5 float అవుతుంది.",
      "Python int ని float గా automatically promote చేసింది, దీన్నే implicit conversion అంటారు.",
      "రెండవది: Explicit Type Conversion, అంటే మనం స్వయంగా functions వాడి convert చేయడం.",
      "దీనికోసం int, float, str, bool functions ని ఉపయోగిస్తాం.",
      "ఉదాహరణకు num_str = '50' అనేది string. దీన్ని calculations లో వాడలేము. int of num_str అని రాస్తే అది integer 50 గా మారుతుంది.",
      "అలాగే float of 3.14 రాస్తే float అవుతుంది. str of 100 రాస్తే '100' string అవుతుంది.",
      "ఇప్పుడు చాలా interesting concept: Truthy and Falsy values!",
      "Python లో ప్రతి data type ని boolean గా convert చేయవచ్చు.",
      "0, 0.0, empty string, None — ఇవన్నీ False ని ఇస్తాయి. వీటిని Falsy values అంటారు.",
      "కానీ non-zero numbers మరియు non-empty strings అన్నీ True ని ఇస్తాయి. వీటిని Truthy values అంటారు.",
      "Real-world AI pipeline లో user input ఎప్పుడూ string గానే వస్తుంది.",
      "ఆ string input ని int లేదా float గా cast చేసి neural network కి పంపడం ప్రతి AI Engineer చేసే common task.",
      "ఒకవేళ invalid string ని int of hello లా cast చేస్తే ValueError వస్తుంది, కాబట్టి జాగ్రత్తగా handle చేయాలి.",
      "ఇప్పుడు మనం Python Operators ప్రపంచంలోకి అడుగుపెడదాం!"
    ]
  },
  {
    "id": "c07",
    "title": "Arithmetic & Assignment Operators",
    "lines": [
      "Operators అంటే values మరియు variables పై operations perform చేసే special symbols.",
      "మొదటగా Arithmetic Operators గురించి చూద్దాం.",
      "Addition: a + b, Subtraction: a - b, Multiplication: a * b.",
      "ఇప్పుడు division లో ఉన్న critical difference గమనించండి. Python లో రెండు రకాల division operators ఉన్నాయి.",
      "మొదటిది Single Slash, దీన్ని Float Division అంటాం. 10 / 2 చేస్తే output 5.0 వస్తుంది, result ఎల్లప్పుడూ float.",
      "రెండవది Double Slash floor division. 10 double slash 3 చేస్తే output 3 వస్తుంది, decimal part ని discard చేస్తుంది.",
      "Modulus operator remainder ని ఇస్తుంది. 10 modulus 3 చేస్తే remainder 1 వస్తుంది. Even or Odd checks కి ఇది బాగా use అవుతుంది.",
      "Exponentiation operator power calculate చేయడానికి వాడతాం. 2 power 3 అంటే output 8 వస్తుంది.",
      "Machine learning loss functions మరియు standard deviation calculations లో ఈ arithmetic operators ని continuously వాడుతుంటాం.",
      "తర్వాత Assignment Operators: variable కి value assign చేయడానికి equal sign వాడతాం.",
      "అలాగే Augmented Assignment Operators ఉన్నాయి. x plus equal to 5 అంటే x = x + 5 కి సమానం.",
      "అదేవిధంగా x minus equal to 2, x multiply equal to 3, x divide equal to 2 లాంటి shorthand operators ని ఉపయోగించవచ్చు.",
      "AI model training లో ప్రతి epoch కి weights update చేసేటప్పుడు weight minus equal to learning rate into gradient అనే shorthand assignment నే ఉపయోగిస్తాం.",
      "Operator Precedence కూడా గుర్తుంచుకోండి. మొదట Parentheses, తర్వాత Exponents, తర్వాత Multiplications మరియు Divisions, చివరగా Additions మరియు Subtractions.",
      "BODMAS లేదా PEMDAS rule ఇక్కడ కూడా apply అవుతుంది.",
      "Next, comparisons మరియు identity operators చూద్దాం!"
    ]
  },
  {
    "id": "c08",
    "title": "Comparison & Identity Operators (== vs is)",
    "lines": [
      "ఇప్పుడు చాలా ముఖ్యమైన Comparison Operators గురించి నేర్చుకుందాం. ఇవి రెండు values ని compare చేసి True లేదా False ని రిటర్న్ చేస్తాయి.",
      "Equal to double equals, Not equal to, Greater than, Less than, Greater than or equal, మరియు Less than or equal to.",
      "ఉదాహరణకు 10 greater than 5 అంటే True, 10 double equals 20 అంటే False.",
      "ఇప్పుడు ప్రతి AI Engineer తప్పకుండా క్లియర్ గా తెలుసుకోవాల్సిన అత్యంత కీలకమైన కాన్సెప్ట్:",
      "What is the difference between double equals and the is operator?",
      "Double equals checks for Equality of Values. అంటే రెండు variables లో ఉన్న value సమానమా కాదా అని చూస్తుంది.",
      "The is operator checks for Identity of Memory. అంటే రెండు variables memory లో exact గా అదే object ని point చేస్తున్నాయా లేదా అని చూస్తుంది.",
      "ఒక example చూద్దాం. list1 = 1, 2, 3 మరియు list2 = 1, 2, 3 అని తీసుకుందాం.",
      "ఇప్పుడు list1 double equals list2 అని check చేస్తే True వస్తుంది, ఎందుకంటే రెండింటిలోనూ same values ఉన్నాయి.",
      "కానీ list1 is list2 అని check చేస్తే False వస్తుంది! ఎందుకంటే Python memory లో రెండు వేర్వేరు lists create అయ్యాయి.",
      "అదేవిధంగా is not operator కూడా memory identity different గా ఉందో లేదో check చేస్తుంది.",
      "Best Practice Rule: ఒక variable None అవునో కాదో check చేయాలంటే ఎప్పుడూ if x is None అని రాయాలి, double equals None అని రాయకూడదు.",
      "PEP 8 standard ప్రకారం None, True, False లాంటి singletons ని ఎప్పుడూ is operator తోనే compare చేయాలి.",
      "ఈ ఒక్క point మీ code quality ని professional level కి తీసుకెళ్తుంది.",
      "ఇప్పుడు Logical మరియు Bitwise operators ని పరిశీలిద్దాం."
    ]
  },
  {
    "id": "c09",
    "title": "Logical & Bitwise Operators (AI Relevance)",
    "lines": [
      "Decision making లో multiple conditions ని combine చేయడానికి Logical Operators ని ఉపయోగిస్తాం.",
      "Python లో 3 logical operators ఉన్నాయి: and, or, not.",
      "and operator: రెండు conditions True అయితేనే result True అవుతుంది. True and False is False.",
      "or operator: ఏ ఒక్క condition True అయినా result True అవుతుంది. True or False is True.",
      "not operator: ఇది boolean value ని reverse చేస్తుంది. not True is False, not False is True.",
      "Python logical operators Short-circuit Evaluation ని follow అవుతాయి.",
      "అంటే a and b లో మొదటి expression False అయితే, Python రెండవ expression ని evaluate కూడా చేయదు, direct గా False రిటర్న్ చేస్తుంది.",
      "ఇప్పుడు Bitwise Operators చూద్దాం. ఇవి numbers ని binary bits level లో operate చేస్తాయి.",
      "Bitwise AND, Bitwise OR, Bitwise XOR, Bitwise NOT, మరియు Left Shift, Right Shift operators ఉంటాయి.",
      "ఉదాహరణకు 5 అంటే binary లో 101, 3 అంటే 011. రెండింటికీ bitwise AND చేస్తే 1 వస్తుంది.",
      "మీరు అనుకోవచ్చు, AI లో bitwise operators ఎక్కడ use అవుతాయి అని?",
      "Generative AI మరియు Transformer Models లో Attention Masking చేసేటప్పుడు bitwise operations ని ఉపయోగిస్తారు.",
      "అలాగే Computer Vision లో image segmentation, binary masks, మరియు high-performance tensor manipulations లో bitwise logic చాలా fast గా పనిచేస్తుంది.",
      "low-level optimizations లో bitwise operations 10x faster గా execute అవుతాయి.",
      "ఇప్పటివరకు మనం నేర్చుకున్న concepts అన్నీ మీ mind లో perfectly register అయ్యాయి.",
      "Now, it's time to build our Live Hands-on Mini Project!"
    ]
  },
  {
    "id": "c10",
    "title": "Mini-Project: AI Token & Billing Calculator",
    "lines": [
      "ఇప్పుడు మనం నేర్చుకున్న Variables, Data Types, Type Casting, Arithmetic, మరియు Comparison Operators ని ఉపయోగించి ఒక practical project build చేద్దాం.",
      "Project పేరు: AI Prompt Token & API Billing Calculator!",
      "OpenAI GPT-4 లేదా Google Gemini APIs వాడేటప్పుడు tokens ఆధారంగా billing జరుగుతుంది కదా.",
      "మనం ఒక automated pricing calculator ని Python లో code చేద్దాం.",
      "VS Code లో token_calc.py అనే file open చేయండి.",
      "మొదట variables define చేద్దాం. model name GPT-4o, prompt tokens 1500, completion tokens 800.",
      "Total tokens calculate చేయడానికి prompt tokens plus completion tokens ని add చేద్దాం.",
      "Pricing rates per 1 Million tokens, input rate 2.50 dollars, output rate 10 dollars అని తీసుకుందాం.",
      "ఇప్పుడు cost formula లో prompt tokens ని input rate తో multiply చేసి input cost కనుగొందాం.",
      "అలాగే completion tokens ని output rate తో multiply చేసి output cost కనుగొందాం.",
      "total cost usd equals input cost plus output cost.",
      "ఇప్పుడు USD నుండి INR కి convert చేద్దాం. ఒక డాలర్ 86 రూపాయల 50 పైసలు గా తీసుకుని total cost ని multiply చేద్దాం.",
      "ఒక enterprise discount condition check చేద్దాం. Total tokens 2000 కంటే ఎక్కువ ఉంటే discount apply చేద్దాం.",
      "discount condition True అయితే, total cost ని 10 percent తగ్గించి calculate చేద్దాం.",
      "చివరగా f-strings వాడి Model, Total Tokens, మరియు Total Cost ని screen పై neat గా print చేద్దాం.",
      "code run చేయగానే: 2300 tokens కి clear billing breakdown screen పై display అవుతుంది!",
      "గమనించారా! Variables, Floats, Arithmetic, Augmented assignments, Booleans, Casting — అన్నీ single project లో perfectly integrate అయ్యాయి.",
      "దిస్ ఈజ్ హౌ ప్రొఫెషనల్స్ కోడ్!"
    ]
  },
  {
    "id": "c11",
    "title": "Common Pitfalls & Best Practices",
    "lines": [
      "వీడియో ముగించే ముందు, developers చేసే 4 common mistakes మరియు వాటి best practices చూద్దాం.",
      "Mistake 1: Floating Point Precision Trap. Python లో 0.1 plus 0.2 double equals 0.3 అని print చేస్తే False వస్తుంది!",
      "ఎందుకంటే computer binary లో 0.1 మరియు 0.2 ని exact గా represent చేయలేదు, 0.30000000000000004 వస్తుంది. Float comparisons కి math.isclose() వాడాలి.",
      "Mistake 2: Overwriting Python Built-ins. ఎప్పుడూ variable names గా str = 'hello' లేదా list = [1, 2] అని పెట్టకండి.",
      "అలా చేస్తే Python యొక్క original str function overwrite అయిపోయి, తర్వాత type casting పనిచేయదు.",
      "Mistake 3: Single slash division మరియు Double slash floor division confuse అవ్వడం. 7 slash 2 చేస్తే 3.5 float వస్తుంది, 7 double slash 2 చేస్తే 3 integer వస్తుంది.",
      "Mistake 4: double equals మరియు is ని confuse అయ్యి వాడటం. Primitive caching వల్ల numbers కి is పనిచేసినా, dynamic objects కి ఎప్పుడూ is వాడకూడదు.",
      "ముఖ్యమైన Best Practice: Python dynamically typed language అయినా, strictly strongly typed language అని గుర్తుంచుకోండి.",
      "అంటే string 10 plus number 5 అని రాస్తే Python JavaScript లాగా కన్వర్ట్ చేయదు, TypeError crash ఇస్తుంది. You must explicitly cast types.",
      "ఈ core concepts మీకు క్లియర్ గా తెలిస్తే, production code రాసేటప్పుడు ఎలాంటి bugs లేకుండా confident గా రాయగలరు.",
      "ఈ rules ని ఎప్పుడూ గుర్తుంచుకోండి!"
    ]
  },
  {
    "id": "c12",
    "title": "Summary, Homework & Next Video",
    "lines": [
      "Congratulations! మీరు Python Variables, Data Types, Memory Internals, మరియు Operators ని successfully master చేశారు.",
      "ఈ రోజు మనం Variables as memory labels, 5 primitive data types, type function నేర్చుకున్నాం.",
      "id function, Small integer caching, Garbage collection fundamentals అర్థం చేసుకున్నాం.",
      "Mutable vs Immutable objects తేడా మరియు AI లో వాటి ప్రాముఖ్యత చూశాం.",
      "Implicit and Explicit type casting, Truthy/Falsy values, Arithmetic and Comparison operators mastered.",
      "double equals vs is distinction, Bitwise operators, మరియు real-world Token Billing Calculator project పూర్తి చేశాం.",
      "ఇప్పుడు మీ Homework Tasks:",
      "Task 1: మీ age, height, favorite ai tool, మరియు is student variables create చేసి వాటి types ని print చేయండి.",
      "Task 2 లో a = 250, b = 250 మరియు c = 500, d = 500 కి memory id check చేసి Small Integer Caching ని మీరే verify చేయండి.",
      "Task 3: ఒక product price మరియు GST percentage తీసుకుని, final bill calculate చేసే program రాయండి.",
      "ఈ మూడు programs ని మీ VS Code లో తప్పకుండా code చేసి practice చేయండి.",
      "Next video లో మనం User Input, Advanced String Formatting & Slicing గురించి deep గా నేర్చుకోబోతున్నాం.",
      "Like చేయండి, share చేయండి, keep coding, and see you in Video 4!"
    ]
  }
]

with open("src/AICourseV3/script.te.json", "w", encoding="utf-8") as f:
    json.dump(scenes, f, ensure_ascii=False, indent=2)

print("Saved clean script.te.json successfully!")
