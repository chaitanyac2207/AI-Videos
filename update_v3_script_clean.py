import json, os

v3_path = "src/AICourseV3/script.te.json"
with open(v3_path, "r", encoding="utf-8") as f:
    scenes = json.load(f)

# Let's inspect and systematically replace in Video 3
# 1. c01:
# line 7: "Python లో dynamic typing ఎలా పనిచేస్తుంది, RAM memory లో object references ఎలా create అవుతాయి?"
# -> "Python లో dynamic typing ఎలా పనిచేస్తుంది, RAM memory లో data values ఎలా store అవుతాయి?"
scenes[0]["lines"][7] = "Python లో dynamic typing ఎలా పనిచేస్తుంది, RAM memory లో data values ఎలా store అవుతాయి?"

# 2. c02:
# line 5: "Python లో variable అనేది value ని store చేసే box కాదు. It is just a label or tag pointing to an object in memory."
# -> Explain clearly for non-IT students
scenes[1]["lines"][5] = "Python లో variable అనేది value ని store చేసే box కాదు. It is just a label, అంటే memory లో ఉన్న data value ని point చేసే ఒక పేరు మాత్రమే. ఇక్కడ data value ని Python లో ఒక item లేదా object అంటారు."

# line 6: "మీరు age = 25 అని రాసినప్పుడు, Python memory లో 25 అనే integer object ని create చేసి, age అనే label ని ఆ object కి point చేస్తుంది."
scenes[1]["lines"][6] = "మీరు age = 25 అని రాసినప్పుడు, Python memory లో 25 అనే integer value ని ఉంచి, age అనే పేరుని ఆ value కి link చేస్తుంది."

# line 7: "ఒకవేళ మీరు user_age = age అని రాస్తే, కొత్త object create అవ్వదు. user_age కూడా అదే 25 object కి point చేస్తుంది."
scenes[1]["lines"][7] = "ఒకవేళ మీరు user_age = age అని రాస్తే, కొత్త value create అవ్వదు. user_age కూడా అదే 25 అనే value కే point చేస్తుంది."

# line 9: "Rule 1: Variable name ఎప్పుడూ letter లేదా underscore తోనే start అవ్వాలి. ఎప్పుడూ number తో start అవ్వకూడదు."
scenes[1]["lines"][9] = "రూల్ ఒకటి: Variable name ఎప్పుడూ letter లేదా underscore తోనే start అవ్వాలి. ఎప్పుడూ number తో start అవ్వకూడదు."

# line 10: "ఉదాహరణకు model_1 అనేది valid, కానీ 1_model అనేది invalid syntax error."
scenes[1]["lines"][10] = "ఉదాహరణకు model_1 అనేది valid, కానీ వన్ అండర్‌స్కోర్ model అనేది invalid syntax error."

# line 11: "Rule 2:"
scenes[1]["lines"][11] = "రూల్ రెండు: Variable names లో letters, numbers, మరియు underscores మాత్రమే ఉండాలి. Spaces లేదా special characters ఉండకూడదు."

# line 12: "Rule 3:"
scenes[1]["lines"][12] = "రూల్ మూడు: Python is case-sensitive. అంటే small age, capital Age, మరియు ALL CAPS AGE మూడు వేర్వేరు variables."

# line 13: "Rule 4:"
scenes[1]["lines"][13] = "రూల్ నాలుగు: Python keywords అయిన if, for, while, def లాంటి పేర్లను variable names గా వాడకూడదు."

# line 14: PEP 8 explanation for non-IT students
# "PEP 8 standard ప్రకారం variables కి ఎప్పుడూ descriptive snake_case పేర్లు వాడాలి, like student_score లేదా learning_rate."
scenes[1]["lines"][14] = "Python లో code అందరూ neat గా ఒకే standard లో రాయడానికి కొన్ని official coding style rules ఉన్నాయి. వీటిని PEP 8 standard అంటారు. ఈ rules ప్రకారం variables కి ఎప్పుడూ అర్థమయ్యే snake_case పేర్లు వాడాలి, like student_score లేదా learning_rate."

# 3. c03:
# line 1: "-50"
scenes[2]["lines"][1] = "మొదటిది int, అంటే Integer. ఇది positive లేదా negative whole numbers ని store చేస్తుంది, like 10, మైనస్ 50, 1000."

# line 3: "-99.85"
scenes[2]["lines"][3] = "రెండవది float, అంటే Floating-point numbers. Decimal points ఉన్న numbers ని float అంటాం, like 3.14, 0.001, లేదా మైనస్ 99.85."

# 4. c04:
# line 0: Everything is an Object
scenes[3]["lines"][0] = "Python లో 'Everything is an Object' అనే ఒక ప్రసిద్ధ గోల్డెన్ రూల్ ఉంది. అంటే Python లో నంబర్స్, టెక్స్ట్, ఫంక్షన్స్ — అన్నీ memory లో ఒక స్వతంత్ర data unit లాగా భద్రంగా ఉంటాయి."

# line 2:
scenes[3]["lines"][2] = "ఆ data value memory లో ఏ address వద్ద ఉందో తెలుసుకోవడానికి Python మనకు id built-in function ని అందిస్తుంది."

# line 3:
scenes[3]["lines"][3] = "id of variable అనేది ఆ data యొక్క unique memory address ని integer రూపంలో రిటర్న్ చేస్తుంది."

# line 6:
scenes[3]["lines"][6] = "దీని అర్థం ఏంటో తెలుసా? Python రెండు వేర్వేరు memory slots waste చేయకుండా, ఒకే 100 value కి a మరియు b రెండింటినీ link చేసింది."

# line 8: "-5" -> "మైనస్ 5"
scenes[3]["lines"][8] = "Python performance ని optimize చేయడానికి మైనస్ 5 నుండి 256 వరకు ఉన్న numbers ని Python startup లోనే ముందే RAM లో cache చేసి ఉంచుతుంది."

# line 9:
scenes[3]["lines"][9] = "మనం ఆ range లో ఏ variable create చేసినా, Python ముందే ఉన్న అదే memory address ని reuse చేస్తుంది."

# line 13:
scenes[3]["lines"][13] = "ఏ variable కూడా ఆ data ని point చేయకపోతే, Python యొక్క Garbage Collector ఆ memory ని automatically clean చేస్తుంది."

# 5. c05:
# line 6:
scenes[4]["lines"][6] = "మీరు x = 20 అని రాసినప్పుడు, పాత 10 value మారలేదు. Memory లో కొత్త 20 value create అయి, x label పాత 10 ని వదిలేసి కొత్త 20 కి point అయింది."

# line 7: "x = x + 1"
scenes[4]["lines"][7] = "దీన్ని practical గా చూద్దాం. x = 10 పెట్టి id of x ని print చేసి చూడండి. తర్వాత x equals x plus one పెట్టి మళ్ళీ id of x ని print చేసి చూడండి."

# line 10:
scenes[4]["lines"][10] = "మరి Mutable అంటే ఏమిటి? Memory address మారకుండా లోపల ఉన్న data ని మార్చగలిగే data types ని Mutable అంటారు."

# 6. c07:
# line 6: "remainder 1"
scenes[6]["lines"][6] = "Modulus operator remainder ని ఇస్తుంది. 10 modulus 3 చేస్తే remainder ఒకటి వస్తుంది. Even or Odd checks కి ఇది బాగా use అవుతుంది."

# 7. c08:
# line 6:
scenes[7]["lines"][6] = "The is operator checks for Identity of Memory. అంటే రెండు variables memory లో exact గా అదే data address ని point చేస్తున్నాయా లేదా అని చూస్తుంది."

# line 7: "list1 = 1, 2, 3"
scenes[7]["lines"][7] = "ఒక example చూద్దాం. list1 = ఒకటి, రెండు, మూడు మరియు list2 = ఒకటి, రెండు, మూడు అని తీసుకుందాం."

# line 12: PEP 8
scenes[7]["lines"][12] = "Python style guide ప్రకారం None, True, False లాంటి singletons ని ఎప్పుడూ is operator తోనే compare చేయాలి."

# 8. c09:
# line 9: "1 వస్తుంది"
scenes[8]["lines"][9] = "ఉదాహరణకు 5 అంటే binary లో 101, 3 అంటే 011. రెండింటికీ bitwise AND చేస్తే ఒకటి వస్తుంది."

# 9. c10:
# line 7: "per 1 Million"
scenes[9]["lines"][7] = "Pricing rates per one million tokens, input rate 2.50 dollars, output rate 10 dollars అని తీసుకుందాం."

# 10. c11:
# line 1: "Mistake 1:"
scenes[10]["lines"][1] = "మిస్టేక్ ఒకటి: Floating Point Precision Trap. Python లో 0.1 plus 0.2 double equals 0.3 అని print చేస్తే False వస్తుంది!"

# line 2: "0.30000000000000004" -> "0.300 something"
scenes[10]["lines"][2] = "ఎందుకంటే computer binary లో 0.1 మరియు 0.2 ని exact గా represent చేయలేదు, 0.300 something వస్తుంది. Float comparisons కి math.isclose function వాడాలి."

# line 3: "Mistake 2: ... list = [1, 2]"
scenes[10]["lines"][3] = "మిస్టేక్ రెండు: Overwriting Python Built-ins. ఎప్పుడూ variable names గా str = 'hello' లేదా list equals ఒకటి, రెండు అని పెట్టకండి."

# line 5: "Mistake 3:"
scenes[10]["lines"][5] = "మిస్టేక్ మూడు: Single slash division మరియు Double slash floor division confuse అవ్వడం. 7 slash 2 చేస్తే 3.5 float వస్తుంది, 7 double slash 2 చేస్తే 3 integer వస్తుంది."

# line 6: "Mistake 4:"
scenes[10]["lines"][6] = "మిస్టేక్ నాలుగు: double equals మరియు is ని confuse అయ్యి వాడటం. Primitive caching వల్ల numbers కి is పనిచేసినా, dynamic objects కి ఎప్పుడూ is వాడకూడదు."

# 11. c12:
# line 7: "Task 1:"
scenes[11]["lines"][7] = "టాస్క్ ఒకటి: మీ age, height, favorite ai tool, మరియు is student variables create చేసి వాటి types ని print చేయండి."

# line 8: "Task 2:"
scenes[11]["lines"][8] = "టాస్క్ రెండు లో a = 250, b = 250 మరియు c = 500, d = 500 కి memory id check చేసి Small Integer Caching ని మీరే verify చేయండి."

# line 9: "Task 3:"
scenes[11]["lines"][9] = "టాస్క్ మూడు: ఒక product price మరియు GST percentage తీసుకుని, final bill calculate చేసే program రాయండి."

with open(v3_path, "w", encoding="utf-8") as f:
    json.dump(scenes, f, ensure_ascii=False, indent=2)

print("Updated Video 3 script with all fixes!")
