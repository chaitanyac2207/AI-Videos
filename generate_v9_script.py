import json

scenes = [
  {
    "id": "c01",
    "title": "Course Intro & OOP Roadmap Overview",
    "lines": [
      "అందరికీ నమస్కారం! మన AI Engineer course లోని Video 9 కి స్వాగతం.",
      "Previous video లో మనం Python Functions, parameters, return values, మరియు variable scopes గురించి చాలా లోతుగా నేర్చుకున్నాం.",
      "మనం code ని modular గా రాయడం మరియు reusable logic build చేయడం ఎలాగో చూశాం.",
      "Today, we are taking a massive leap into the heart of modern software engineering: Object-Oriented Programming, దీన్నే మనం OOP అంటాం!",
      "Python లో మనం వాడే PyTorch, Scikit-learn, Hugging Face transformers, మరియు LangChain — ఇవన్నీ పూర్తిగా OOP పైనే ఆధారపడి ఉన్నాయి.",
      "ఒక professional AI Engineer గా enterprise systems మరియు machine learning pipelines build చేయాలంటే OOP concepts పై తిరుగులేని పట్టు ఉండాలి.",
      "ఈ comprehensive masterclass లో మనం Classes, Objects, constructor, మరియు self memory binding గురించి practical గా నేర్చుకుంటాం.",
      "Instance attributes మరియు Class attributes మధ్య ఉన్న అసలైన తేడా ఏంటి?",
      "Instance methods, Class methods, మరియు Static methods ని ఎప్పుడు ఎలా వాడాలి?",
      "OOP లోని 4 pillars అయిన Encapsulation, Inheritance, Polymorphism, మరియు Abstraction ని real-world code తో explore చేస్తాం.",
      "అలాగే magic dunder methods అయిన double underscore str, repr, మరియు len గురించి practical గా చూస్తాం.",
      "చివరగా, ఇవన్నీ కలిపి ఒక complete Student Management and Grade Evaluation System ని live గా build చేయబోతున్నాం.",
      "వీడియో ని ఎక్కడా skip చేయకుండా complete గా చూడండి, laptop open చేసి నాతో పాటు code practice చేయండి.",
      "Let's get started!"
    ]
  },
  {
    "id": "c02",
    "title": "Why Object-Oriented Programming?",
    "lines": [
      "మొదటగా, అసలు Object-Oriented Programming ఎందుకు కావాలి, procedural programming తో పోలిస్తే ఇందులో ఉన్న advantage ఏంటో అర్థం చేసుకుందాం.",
      "ఇప్పటివరకు మనం Procedural Programming రాశాం. అంటే loose variables ఒకవైపు, loose functions మరొకవైపు రాసుకుంటూ వచ్చాం.",
      "చిన్న programs కి ఇది బానే ఉంటుంది, కానీ ప్రాజెక్ట్ పెద్దదవుతున్న కొద్దీ data మరియు functions మధ్య relation మిస్ అయి spaghetti code తయారవుతుంది.",
      "ఈ సమస్యను పరిష్కరించడానికే Object-Oriented Programming వచ్చింది.",
      "OOP యొక్క core idea చాలా simple: సంబంధం ఉన్న Data మరియు ఆ data పై పనిచేసే Actions ని కలిపి ఒకే unit లో బంధించడం!",
      "దీనినే మనం Object అంటాం. ఒక Object లో రెండు ముఖ్యమైన భాగాలు ఉంటాయి: ఒకటి Attributes, రెండు Methods.",
      "Attributes అంటే ఆ object యొక్క State లేదా Data. Methods అంటే ఆ object చేయగలిగే Actions లేదా Behaviours.",
      "ఒక real-world practical example తీసుకుందాం: ఒక Car!",
      "Car కి information ఉంటుంది: దాని Brand, Model, Color, మరియు Current Speed. ఇవన్నీ Attributes.",
      "అలాగే Car కొన్ని actions చేయగలదు: Start అవ్వడం, Accelerate చేయడం, మరియు Brake వేయడం. ఇవన్నీ Methods.",
      "ఇదే విధంగా AI Engineering లో కూడా ఒక Dataset loader లేదా Model ని మనం ఒక Object లాగా represent చేస్తాం.",
      "Model parameters అనేవి data, forward pass మరియు predict అనేవి methods.",
      "ఈ విధంగా Data మరియు Functions ని ఒకే చోట organize చేయడం వల్ల code reuse పెరిగి bugs చాలా వరకు తగ్గిపోతాయి.",
      "ఇప్పుడు OOP లోని two core foundations అయిన Class మరియు Object గురించి తెలుసుకుందాం."
    ]
  },
  {
    "id": "c03",
    "title": "Class as Blueprint vs Object as Instance",
    "lines": [
      "Class మరియు Object కి మధ్య ఉన్న తేడా ని చాలామంది కన్ఫ్యూజ్ అవుతుంటారు. దీన్ని crystal clear గా అర్థం చేసుకుందాం.",
      "Class అంటే objects ని create చేయడానికి ఉపయోగించే ఒక Blueprint, Design, లేదా Template.",
      "మరి Object అంటే, ఆ Class Blueprint ని ఉపయోగించి memory లో create చేసిన ఒక real, concrete entity!",
      "ఒక building construction ఉదాహరణ తీసుకుందాం.",
      "ఒక Architect ఇల్లు ఎలా ఉండాలో ఒక Blue Print లేదా Architecture Plan design చేస్తారు.",
      "ఆ plan లో rooms ఎన్ని ఉండాలి, doors ఎక్కడ ఉండాలి అనే design మాత్రమే ఉంటుంది, కానీ ఆ plan లో ఎవరూ నివసించలేరు.",
      "కానీ ఆ ఒక్క Blueprint ని చూసి మనం 100 నిజమైన ఇళ్ళను నిర్మించవచ్చు. ఆ నిర్మించిన ప్రతి ఇల్లు ఒక real physical house.",
      "ఇక్కడ Architecture Plan అనేది Class, నిజంగా నిర్మించిన Houses అనేవి Objects!",
      "Python లో class ని define చేయడానికి class అనే keyword ని ఉపయోగిస్తాం. PEP 8 standard ప్రకారం class names ఎప్పుడూ PascalCase లో ఉండాలి.",
      "VS Code లో class_demo.py అనే file create చేసి class Car: అని రాద్దాం.",
      "Car class నుండి car1 = Car() అని రాయగానే, Python heap memory లో ఒక కొత్త object create అవుతుంది.",
      "car1.brand = 'Tesla' అని dot notation వాడి ఆ object కి attributes assign చేయవచ్చు.",
      "print of car1.brand అని run చేస్తే Tesla అని neat గా output వస్తుంది.",
      "మనం id of car1 ని print చేసి చూస్తే, memory లో దానికి ఒక unique address allot అయినట్లు గమనించవచ్చు."
    ]
  },
  {
    "id": "c04",
    "title": "The Constructor (__init__) & Demystifying self",
    "lines": [
      "మునుపటి scene లో మనం car1.brand = 'Tesla' అని manual గా attributes assign చేశాం.",
      "కానీ real-world లో 100 objects ఉంటే, ప్రతిదానికీ ఇలా manual గా రాయడం చాలా tedious మరియు error-prone.",
      "అందుకే Python మనకు ఒక special built-in mechanism ని ఇచ్చింది, దాన్నే Constructor అంటారు.",
      "Python లో constructor ని define చేయడానికి double underscore init double underscore, అంటే dunder init method ని ఉపయోగిస్తాం.",
      "ఒక class నుండి object create అయిన వెంటనే ఈ init method automatically execute అవుతుంది.",
      "ఇప్పుడు ప్రతి Python developer తప్పకుండా అర్థం చేసుకోవాల్సిన మోస్ట్ ఇంపార్టెంట్ పదం: self!",
      "అసలు self అంటే ఏంటి? self అనేది ప్రస్తుతం create అవుతున్న Current Object యొక్క explicit memory reference!",
      "మీరు car1 = Car('Tesla', 2024) అని create చేసినప్పుడు, background లో Python Car dot init of car1, Tesla, 2024 గా మార్చుకుంటుంది.",
      "అంటే మొదటి argument గా car1 object memory reference self రూపంలో పాస్ అవుతుంది.",
      "init లోపల self.brand = brand అని రాస్తే, వచ్చిన brand ని ఆ particular object memory లో store చేయమని అర్థం.",
      "మరొక object car2 = Car('BMW', 2023) create చేసినప్పుడు, self ఇప్పుడు car2 ని point చేస్తుంది.",
      "దీనివల్ల car1 data car1 లోనే ఉంటుంది, car2 data car2 లోనే ఉంటుంది, ఒకదానితో ఒకటి కలవకుండా isolated గా ఉంటాయి.",
      "గుర్తుంచుకోండి: self అనేది magic కాదు, it is simply the instance itself being passed automatically by Python runtime.",
      "init లో మనం default arguments కూడా ఇవ్వవచ్చు, like speed equals zero.",
      "ఇప్పుడు మనం Instance Attributes మరియు Class Attributes మధ్య ఉన్న critical difference ని చూద్దాం."
    ]
  },
  {
    "id": "c05",
    "title": "Instance Attributes vs Class Attributes",
    "lines": [
      "Python OOP లో variables ని రెండు రకాలుగా classify చేస్తాం: Instance Attributes మరియు Class Attributes.",
      "ఇది చాలా subtle concept, కానీ real-world projects లో bugs రాకుండా ఉండటానికి ఇది అత్యంత ముఖ్యం.",
      "మొదటిది: Instance Attributes. ఇవి init method లోపల self dot తో attach అయ్యే variables.",
      "ప్రతి object కి ఈ instance variables యొక్క స్వంత separate copy memory లో ఉంటుంది.",
      "ఉదాహరణకు student1.name = 'Chaitanya' మరియు student2.name = 'Rahul' వేర్వేరు memory locations లో ఉంటాయి.",
      "రెండవది: Class Attributes. ఇవి class body లోపల, ఏ method కి చెందకుండా direct గా define అయ్యే variables.",
      "Class variables ఆ class నుండి create అయ్యే అన్ని objects కి common గా share అవుతాయి.",
      "ఉదాహరణకు class Student లో school_name = 'AI Academy' అని రాస్తే, ప్రతి student కి అదే school name share అవుతుంది.",
      "అలాగే total_students = 0 అని class variable పెట్టి, ప్రతిసారి init run అయినప్పుడు Student dot total_students plus equals 1 చేయవచ్చు.",
      "దీనివల్ల మొత్తం ఎన్ని student objects create అయ్యాయో class level లో track చేయడం చాలా సులభం.",
      "ఇక్కడ ఒక dangerous pitfall గుర్తుంచుకోండి: Class attribute ని modify చేయాలంటే ఎప్పుడూ Class name తోనే modify చేయాలి.",
      "ఒకవేళ student1.school_name = 'New School' అని రాస్తే, అది class variable ని మార్చదు, student1 కి కొత్త instance variable create చేస్తుంది!",
      "దీన్నే Variable Shadowing అంటారు. దీనివల్ల unexpected bugs రావచ్చు.",
      "ఎప్పుడూ shared data కోసం Class name dot attribute ని మాత్రమే ఉపయోగించండి."
    ]
  },
  {
    "id": "c06",
    "title": "Methods: Instance, Class & Static",
    "lines": [
      "ఇప్పుడు మనం Python లోని 3 రకాల Methods గురించి నేర్చుకుందాం: Instance Methods, Class Methods, మరియు Static Methods.",
      "మొదటిది: Instance Methods. ఇవి regular methods, వీటి మొదటి parameter ఎప్పుడూ self గా ఉంటుంది.",
      "ఇవి current object యొక్క state ని access చేయడానికి మరియు modify చేయడానికి ఉపయోగపడతాయి. ఉదాహరణకు def accelerate of self.",
      "రెండవది: Class Methods. వీటి పైన ఎట్ క్లాస్ మెథడ్ అనే decorator ని రాస్తాం.",
      "Class Method మొదటి parameter గా self కి బదులు cls, అంటే Class reference ని తీసుకుంటుంది.",
      "వీటిని ఎక్కువగా Alternative Constructors గా ఉపయోగిస్తారు.",
      "ఉదాహరణకు data ఒక comma-separated string 'Chaitanya,22' రూపంలో వచ్చినప్పుడు, Student dot from_string method ఆ string ని parse చేసి object ని create చేస్తుంది.",
      "Hugging Face transformers లో Model dot from_pretrained method కూడా సరిగ్గా ఇదే class method pattern ని ఉపయోగిస్తుంది!",
      "మూడవది: Static Methods. వీటి పైన ఎట్ స్టాటిక్ మెథడ్ అనే decorator ని రాస్తాం.",
      "Static method కి self తో గాని, cls తో గాని ఎటువంటి సంబంధం ఉండదు. ఇది కేవలం ఒక regular utility function లా పనిచేస్తుంది.",
      "కానీ ఆ utility function logically ఆ class కి సంబంధించినది కాబట్టి, class namespace లోపల ఉంచుతాం.",
      "ఉదాహరణకు Student dot is_valid_age of age అనేది ఒక static method గా define చేయవచ్చు.",
      "summary గా చూస్తే: self వాడితే Instance Method, cls వాడితే Class Method, రెండూ కాకపోతే Static Method.",
      "ఈ మూడు methods code ని industry standard ప్రకారం clean గా organize చేయడంలో సహాయపడతాయి.",
      "Next, OOP లోని first major pillar: Encapsulation లోకి వెళ్దాం!"
    ]
  },
  {
    "id": "c07",
    "title": "Encapsulation & @property Decorators",
    "lines": [
      "ఇప్పుడు మనం Object-Oriented Programming లోని మొదటి స్తంభం అయిన Encapsulation గురించి తెలుసుకుందాం.",
      "Encapsulation అంటే data ని మరియు methods ని ఒక protective boundary లో ఉంచి, direct unauthorized access నుండి కాపాడటం.",
      "Python లో data protection కోసం access conventions ఉన్నాయి: Public, Protected, మరియు Private.",
      "Public: direct గా self.speed అని రాస్తే, outside world నుండి ఎవరైనా access చేయవచ్చు, modify చేయవచ్చు.",
      "Protected: variable ముందు single underscore పెట్టి self._speed అని రాస్తే, internal use కోసం మాత్రమే అని convention.",
      "Private: variable ముందు double underscore పెట్టి self.__balance అని రాస్తే, Python Name Mangling చేస్తుంది.",
      "అంటే outside నుండి object dot balance అని access చేస్తే direct గా దొరకదు, error వస్తుంది.",
      "కానీ professional Python code లో private variables ని access చేయడానికి java లాగా get_speed, set_speed రాయరు.",
      "దానికి బదులుగా modern Pythonic feature అయిన ఎట్ ప్రాపర్టీ decorator ని ఉపయోగిస్తారు!",
      "def speed of self పైన ఎట్ ప్రాపర్టీ అని పెడితే, అది getter లా పనిచేస్తుంది. మనం car1.speed అని attribute లాగే read చేయవచ్చు.",
      "అలాగే ఎట్ speed dot setter decorator తో validation logic రాయవచ్చు.",
      "ఒకవేళ user car1.speed = -50 అని నెగటివ్ value ఇస్తే, ValueError raise చేసి data corruption ని అడ్డుకోవచ్చు.",
      "చూసారా! User కి normal attribute లాగే కనిపిస్తుంది, కానీ background లో strict validation run అవుతుంది.",
      "ఇదే production-grade Encapsulation! Data safety మరియు clean syntax రెండూ ఒకేసారి లభిస్తాయి.",
      "ఇప్పుడు రెండవ pillar: Inheritance గురించి నేర్చుకుందాం."
    ]
  },
  {
    "id": "c08",
    "title": "Inheritance & the super() Function",
    "lines": [
      "Programming లో Don't Repeat Yourself, అంటే DRY principle అత్యంత కీలకం. ఒకే code ని పదే పదే రాయకూడదు.",
      "ఒక existing class నుండి క్రొత్త class ని create చేసి, code ని reuse చేసుకోవడమే Inheritance!",
      "ఇక్కడ original class ని Parent Class లేదా Base Class అంటాం, కొత్త class ని Child Class లేదా Derived Class అంటాం.",
      "ఉదాహరణకు Person అనే Base Class తీసుకుందాం. అందులో name, age, మరియు introduce of self ఉన్నాయి.",
      "ఇప్పుడు మనం Student class మరియు Teacher class ని create చేయాలి. రెండింటికీ name మరియు age అవసరం.",
      "మళ్ళీ duplicate code రాయకుండా, class Student of Person అని parent class ని bracket లో pass చేస్తాం.",
      "దీనివల్ల Person లో ఉన్న methods అన్నీ Student కి automatically లభిస్తాయి.",
      "ఇప్పుడు చాలా ముఖ్యమైన super function ని అర్థం చేసుకుందాం.",
      "Child class constructor లో super dot init of name, age అని call చేస్తే, parent class constructor run అయ్యి ఆ attributes ని set చేస్తుంది.",
      "Student కి అదనంగా roll_number ఉంటే, self.roll_number = roll_number అని Student లో add చేస్తాం.",
      "అలాగే Method Overriding: Parent class లో ఉన్న introduce method ని Child class తన స్వంత style లో customize చేసుకోవచ్చు.",
      "Student introduce అయినప్పుడు 'I am a student' అని, Teacher introduce అయినప్పుడు 'I am a teacher' అని override చేయవచ్చు.",
      "PyTorch లో మనం custom neural network రాసేటప్పుడు class MyModel of torch dot nn dot Module అని inherit చేసుకుని, super dot init ని తప్పకుండా call చేస్తాం.",
      "అలాగే Python Multiple Inheritance ని కూడా support చేస్తుంది, దాని execution order ని dunder mro, అంటే Method Resolution Order ద్వారా చూసుకోవచ్చు.",
      "Inheritance code scalability ని exponential గా పెంచుతుంది!"
    ]
  },
  {
    "id": "c09",
    "title": "Polymorphism & Abstract Base Classes",
    "lines": [
      "ఇప్పుడు మనం OOP లోని మిగిలిన రెండు pillars అయిన Polymorphism మరియు Abstraction గురించి తెలుసుకుందాం.",
      "Polymorphism అంటే Poly అంటే many, Morph అంటే forms — అంటే 'Many Forms' అని అర్థం.",
      "ఒకే method name వేర్వేరు objects లో వాటి స్వంత రూపంలో execute అవ్వడమే Polymorphism.",
      "ఉదాహరణకు AudioFile, VideoFile, మరియు TextFile అనే మూడు classes ఉన్నాయి. మూడింటిలోనూ play of self అనే method ఉంది.",
      "మనం ఒక list లో ఈ objects అన్నింటినీ పెట్టి for file in files: file.play() అని ఒక్క call చేస్తే చాలు.",
      "Audio file audio ని play చేస్తుంది, video file video ని stream చేస్తుంది. Python automatically correct method ని dispatch చేస్తుంది.",
      "Python లో దీన్ని Duck Typing అంటారు: 'If it walks like a duck and quacks like a duck, it is a duck!'",
      "ఇప్పుడు నాల్గవ pillar: Abstraction!",
      "Abstraction అంటే complex internal implementation details ని దాచిపెట్టి, కేవలం అవసరమైన interface ని మాత్రమే బయటకు చూపించడం.",
      "దీనికోసం Python built-in abc module నుండి ABC మరియు ఎట్ abstractmethod ని ఉపయోగిస్తాం.",
      "class PaymentProcessor of ABC అని define చేసి, def pay of self, amount పైన ఎట్ abstractmethod పెడితే, అది ఒక blueprint contract గా మారుతుంది.",
      "CreditCardPayment లేదా UPIPayment classes ఆ class నుండి inherit చేసుకున్నప్పుడు, pay method ని తప్పనిసరిగా implement చేయాలి.",
      "ఒకవేళ implement చేయకపోతే, Python TypeError crash ఇస్తుంది, object create అవ్వనివ్వదు.",
      "AI systems లో BaseClassifier or BaseModel ని abstract class గా define చేసి, ప్రతి model fit మరియు predict methods ని implement చేసేలా enforce చేయడానికి Abstraction ని ఉపయోగిస్తారు.",
      "ఇప్పుడు classes కి superpowers ఇచ్చే Magic Dunder Methods ని చూద్దాం!"
    ]
  },
  {
    "id": "c10",
    "title": "Magic Dunder Methods",
    "lines": [
      "Python classes ని normal data structures లాగా కాకుండా, deeply powerful గా మార్చేవే Magic Dunder Methods!",
      "Dunder అంటే Double Underscore. ఉదాహరణకు dunder init, dunder str, dunder len లాంటివి.",
      "ఇప్పటికే మనం dunder init ని constructor గా చూశాం. ఇప్పుడు మరికొన్ని essential dunder methods ని పరిశీలిద్దాం.",
      "మొదటిది: dunder str method. సాధారణంగా మనం print of student1 అని రాస్తే, memory address print అవుతుంది, అది human-readable కాదు.",
      "కానీ class లో def double underscore str of self రాసి, f-string తో student details రిటర్న్ చేస్తే, print of student1 అనగానే చక్కటి formatted string వస్తుంది.",
      "రెండవది: dunder repr method. ఇది developers మరియు debugging కోసం ఉపయోగపడే unambiguous representation.",
      "ఇది interactive shell లో లేదా logging లో object state ని inspect చేయడానికి చాలా ముఖ్యం.",
      "మూడవది: dunder len method. ఒక class లో def double underscore len of self రాస్తే, len of my_object అని direct గా Python built-in len function ని వాడవచ్చు.",
      "PyTorch Custom Datasets లో len of dataset అని రాయగలగడానికి కారణం ఈ dunder len method నే!",
      "నాల్గవది: dunder eq method. రెండు objects ని double equals తో compare చేసినప్పుడు వాటి attributes సమానంగా ఉన్నాయా లేదా అని check చేస్తుంది.",
      "ఈ dunder methods రాయడం వల్ల మన custom classes Python built-in types లాగే natural గా interact అవుతాయి.",
      "These methods turn ordinary classes into professional, first-class Python citizens.",
      "ఇప్పుడు మనం నేర్చుకున్న concepts అన్నీ కలిపి ఒక complete Live Mini-Project ని build చేద్దాం!"
    ]
  },
  {
    "id": "c11",
    "title": "Mini-Project: Student Management System",
    "lines": [
      "ఇప్పుడు మనం Classes, Objects, Constructor, Encapsulation, Inheritance, Methods, మరియు Dunder Methods ని ఉపయోగించి ఒక practical project ని build చేద్దాం.",
      "Project పేరు: Production Student Management & Grade Evaluator System!",
      "ఈ project లో మనం Person base class design చేస్తాం, దాని నుండి Student class ని inherit చేస్తాం.",
      "Student కి private marks list ఉంటుంది, methods ద్వారా marks add చేయడం, average calculate చేయడం, మరియు GPA grade evaluate చేయడం జరుగుతుంది.",
      "VS Code లో student_system.py file open చేద్దాం.",
      "మొదట Person class: def double underscore init of self, name, age తీసుకుని self.name మరియు self.age ని store చేస్తున్నాం.",
      "ఇప్పుడు Student class of Person: constructor లో super dot init of name, age ని call చేసి, self.student_id మరియు self.__marks empty list ని initialize చేస్తున్నాం.",
      "ఒక method def add_mark of self, mark రాద్దాం. ఇక్కడ validation పెట్టి, mark 0 నుండి 100 మధ్య ఉంటేనే list లో append చేస్తాం.",
      "def calculate_average of self method లో total marks ని count తో divide చేసి average కనుగొంటాం.",
      "ఎట్ property decorator తో grade property ని define చేద్దాం. Average 90 దాటితే Grade A, 75 దాటితే Grade B, 50 దాటితే Grade C, లేదంటే Fail అని return చేస్తుంది.",
      "చివరగా dunder str method రాసి: Student ID, Name, Total Subjects, Average, మరియు Final Grade ని neat గా format చేద్దాం.",
      "ఇప్పుడు live execution చూద్దాం! student1 = Student('Chaitanya', 20, 'AI-101') create చేసి marks add చేద్దాం: 88, 92, 79, 95.",
      "అలాగే student2 = Student('Kavya', 21, 'AI-102') create చేసి marks add చేద్దాం: 65, 70, 58, 62.",
      "print of student1 మరియు print of student2 రన్ చేయగానే:",
      "Terminal లో clean summary card display అవుతుంది: Chaitanya Average 88.5, Grade A. Kavya Average 63.75, Grade C!",
      "Data protection, code reuse, automated calculations, clean formatting — అన్నీ single system లో perfectly integrate అయ్యాయి.",
      "దిస్ ఈజ్ హౌ ప్రొఫెషనల్ సాఫ్ట్‌వేర్ ఈజ్ బిల్ట్!"
    ]
  },
  {
    "id": "c12",
    "title": "Common Pitfalls & Best Practices",
    "lines": [
      "వీడియో ముగించే ముందు, developers OOP రాసేటప్పుడు చేసే 4 frequent mistakes మరియు industry best practices చూద్దాం.",
      "Mistake 1: Mutable Default Argument in init. def init of self, marks equals empty list అని ఎప్పుడూ రాయకూడదు!",
      "ఎందుకంటే Python లో default list ఒకేసారి memory లో create అవుతుంది. అన్ని objects అదే shared list ని modify చేస్తాయి, leading to disaster!",
      "Best Practice: ఎప్పుడూ default value గా None పెట్టి, లోపల if marks is None: self.marks = empty list అని రాయాలి.",
      "Mistake 2: Forgetting self in Method definitions. Class లోపల instance method రాసేటప్పుడు మొదటి argument గా self రాయడం మర్చిపోతే TypeError వస్తుంది.",
      "Mistake 3: Class Attribute ని Instance ద్వారా modify చేయడానికి try చేయడం. దీనివల్ల instance shadowing జరిగి class variable update అవ్వదు.",
      "Class attributes ని ఎప్పుడూ Class name dot attribute ద్వారా మాత్రమే modify చేయాలి.",
      "Mistake 4: Overusing Inheritance when Composition is better. ప్రతిదానికీ inheritance వాడకూడదు.",
      "Car is a Vehicle కాబట్టి inheritance correct, కానీ Car has an Engine కాబట్టి Car లోపల Engine object ని compose చేయాలి.",
      "Remember the golden software rule: 'Favor Object Composition over Class Inheritance!'",
      "ఈ best practices మీ code architecture ని enterprise level కి తీసుకెళ్తాయి.",
      "ఈ rules ని మీ coding habits లో భాగం చేసుకోండి!"
    ]
  },
  {
    "id": "c13",
    "title": "Summary, Homework & Next Video",
    "lines": [
      "Congratulations! మీరు Python Object-Oriented Programming ని successfully master చేశారు.",
      "ఈ రోజు మనం Procedural vs OOP distinction, Classes as blueprints, మరియు Objects as memory instances నేర్చుకున్నాం.",
      "dunder init Constructor మరియు self explicit memory reference mechanics ని డీప్ గా అర్థం చేసుకున్నాం.",
      "Instance attributes vs Class attributes, మరియు 3 రకాల methods: Instance, Class, మరియు Static methods చూశాం.",
      "OOP లోని 4 pillars: Encapsulation with property decorators, Inheritance with super, Polymorphism, మరియు Abstraction with ABC mastered.",
      "Magic dunder methods మరియు complete Student Management System project ని successfully పూర్తి చేశాం.",
      "ఇప్పుడు మీ Homework Tasks:",
      "Task 1: BankAccount class create చేయండి. balance ని private గా ఉంచి, deposit, withdraw, మరియు get_balance methods రాయండి.",
      "Task 2: Library Management System — Book class మరియు Library class create చేసి, books add చేయడం మరియు search చేయడం చేయండి.",
      "Task 3: Vehicle base class నుండి ElectricCar child class ని inherit చేసి, battery_capacity attribute మరియు charging method ని super తో implement చేయండి.",
      "Task 4: Shape abstract class design చేసి, Rectangle మరియు Circle classes లో area మరియు perimeter methods ని implement చేయండి.",
      "ఈ నాలుగు practical tasks ని మీ VS Code లో తప్పకుండా code చేసి practice చేయండి.",
      "మన తర్వాతి Video 10 లో: Python Modules, Packages, File I/O, మరియు Context Managers గురించి deep గా నేర్చుకోబోతున్నాం.",
      "Keep practicing, keep coding, and see you in Video 10!"
    ]
  }
]

with open("src/AICourseV9/script.te.json", "w", encoding="utf-8") as f:
    json.dump(scenes, f, ensure_ascii=False, indent=2)

print("Saved updated script.te.json for Video 9 successfully!")
