import React from "react";
import { SCENES } from "../script";
import { C, MONO } from "../theme";
import { lineStarts } from "../timing";
import { Card, Pill, Reveal, StageHeading } from "../ui";
import { Seq, Stage, T } from "../kit";
import { TL } from "../mock";

type P = { dur: number };
const Ls = (i: number, dur: number) => lineStarts(SCENES[i].lines, dur);
const H = (no: string, t: string, te: string, c = C.blue) => <StageHeading title={t} te={te} accent={c} no={no} />;

/* =========================================================================
   SCENE 1: Course Intro & OOP Roadmap Overview (01)
   ========================================================================= */
export const C01: React.FC<P> = ({ dur }) => {
  const L = Ls(0, dur);
  return (
    <>
      {H("VIDEO 9", "Object-Oriented Programming (OOP) in Python", "Foundations of Production Software & AI", C.blue)}

      <Reveal at={L[0]} out={L[3] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="AI Engineer Course — Object-Oriented Programming 🚀" size={32} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 8 */}
      <Reveal at={L[1]} out={L[3] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video Recap: Functions Mastered ✅" size={30} color={C.cyan} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 24 }}>
        {[
          { name: "def Syntax", desc: "Parameters, arguments & defaults", c: C.blue, at: L[1] },
          { name: "Return Values", desc: "Tuples, unpacking & early exits", c: C.cyan, at: L[1] + 6 },
          { name: "Variable Scope", desc: "LEGB rule & global/nonlocal", c: C.violet, at: L[2] },
          { name: "Modular Design", desc: "Building reusable functions", c: C.green, at: L[2] + 6 },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[3] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={395} h={180} pad={20} ring={it.c}>
              <div style={{ fontSize: 28, fontWeight: 900, color: it.c }}>{it.name}</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* 4 Pillars of Video 9 Masterclass */}
      <Reveal at={L[3]} dir="scale" style={{ left: 110, top: 200 }}>
        <div style={{ display: "flex", gap: 24, width: 1700 }}>
          <Card w={395} h={440} ring={C.blue} pad={24}>
            <div style={{ fontSize: 48 }}>🏗️</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blue, marginTop: 10 }}>Classes & Objects</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • Blueprint vs Instance in RAM<br />
              • Dot notation attribute access<br />
              • Memory address inspection with id()
            </div>
          </Card>

          <Card w={395} h={440} ring={C.cyan} pad={24}>
            <div style={{ fontSize: 48 }}>⚙️</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.cyan, marginTop: 10 }}>__init__ & self</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • Dunder init constructor<br />
              • Demystifying the self pointer<br />
              • Instance vs Class attributes
            </div>
          </Card>

          <Card w={395} h={440} ring={C.violet} pad={24}>
            <div style={{ fontSize: 48 }}>🏛️</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.violet, marginTop: 10 }}>The 4 Pillars</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • Encapsulation & @property<br />
              • Inheritance & super()<br />
              • Polymorphism & Abstraction (ABC)
            </div>
          </Card>

          <Card w={395} h={440} ring={C.green} pad={24}>
            <div style={{ fontSize: 48 }}>🚀</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.green, marginTop: 10 }}>Industry Project</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • Magic dunder __str__, __len__<br />
              • Student Management System<br />
              • Production OOP best practices
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "Welcome to Video 9: Object-Oriented Programming (OOP)", C.blue],
          [3, "OOP is the Core Architectural Backbone of AI Libraries", C.cyan],
          [6, "Today: Classes, Objects, Constructors, Methods & 4 Pillars", C.violet],
          [9, "Explore Encapsulation, Inheritance, Polymorphism & Abstraction", C.amber],
          [11, "Build Hands-on Student Management & Grade Evaluator System", C.green],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 2: Why Object-Oriented Programming? (02)
   ========================================================================= */
export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  return (
    <>
      {H("02", "Why Object-Oriented Programming?", "Procedural Code vs State & Behavior Encapsulation", C.cyan)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 190 }}>
        <div style={{ display: "flex", gap: 24, width: 1700 }}>
          {/* Procedural Paradigm Card */}
          <Card w={835} h={460} ring={C.rose} pad={28}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 40 }}>📜</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: C.rose }}>Procedural Approach</div>
            </div>
            <div style={{ fontSize: 21, color: C.sub, marginTop: 16, lineHeight: 1.6 }}>
              • Functions and Variables are kept completely separate.<br />
              • Variables passed loosely across functions: risk of accidental mutation.<br />
              • Difficult to scale as applications grow into thousands of lines.<br />
              • Hard to model real-world entities cleanly.
            </div>
            <div style={{ marginTop: 24, padding: "16px 20px", background: "rgba(239,68,68,0.08)", borderRadius: 16, borderLeft: `5px solid ${C.rose}`, fontFamily: MONO, fontSize: 20, color: C.ink }}>
              car_brand = 'Tesla'<br />
              car_speed = 0<br />
              def accelerate(brand, speed, amount): ...
            </div>
          </Card>

          {/* Object-Oriented Paradigm Card */}
          <Card w={835} h={460} ring={C.green} pad={28}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 40 }}>📦</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: C.green }}>Object-Oriented Approach</div>
            </div>
            <div style={{ fontSize: 21, color: C.sub, marginTop: 16, lineHeight: 1.6 }}>
              • Bundles related <b>Data (Attributes)</b> and <b>Actions (Methods)</b> together.<br />
              • Self-contained objects protect internal state and avoid spaghetti code.<br />
              • High reusability through blueprints, inheritance, and modular units.<br />
              • Standard in AI: Datasets, Model Layers, Optimizers are all objects.
            </div>
            <div style={{ marginTop: 24, padding: "16px 20px", background: "rgba(16,185,129,0.08)", borderRadius: 16, borderLeft: `5px solid ${C.green}`, fontFamily: MONO, fontSize: 20, color: C.ink }}>
              class Car:<br />
              &nbsp;&nbsp;def __init__(self, brand): self.brand = brand; self.speed = 0<br />
              &nbsp;&nbsp;def accelerate(self, amount): self.speed += amount
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "Procedural vs Object-Oriented Programming Paradigms", C.cyan],
          [4, "Core Concept: An Object bundles State (Data) and Behavior (Methods)", C.blue],
          [7, "Real-world Model: A Car has Attributes (Brand, Speed) and Methods (Accelerate, Brake)", C.green],
          [10, "AI Engineering: Dataset loaders, Tensors and Model weights are Objects", C.violet],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 3: Class as Blueprint vs Object as Instance (03)
   ========================================================================= */
export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  const code = [
    "# Defining our first Class (Blueprint) in Python",
    "class Car:",
    "    pass  # Temporary placeholder for class body",
    "",
    "# Instantiating concrete Objects in RAM",
    "car1 = Car()",
    "car2 = Car()",
    "",
    "# Assigning attributes via dot notation",
    "car1.brand = 'Tesla'",
    "car1.model = 'Model 3'",
    "car2.brand = 'BMW'",
    "car2.model = 'i4'",
    "",
    "print(f'Car 1: {car1.brand} {car1.model} | ID: {hex(id(car1))}')",
    "print(f'Car 2: {car2.brand} {car2.model} | ID: {hex(id(car2))}')",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[12],
      lines: [
        T("python class_demo.py", L[12]),
        { t: "Car 1: Tesla Model 3 | ID: 0x7fa28b40", at: L[12] + 4, kind: "ok" },
        { t: "Car 2: BMW i4 | ID: 0x7fa28b98", at: L[13], kind: "ok" },
        { t: "--> Two unique objects created at separate RAM addresses!", at: L[13] + 4, kind: "dim" },
      ],
    },
  ];

  return (
    <>
      {H("03", "Class as Blueprint vs Object as Instance", "Classes Define the Template · Objects are Allocated in RAM", C.blue)}

      <Stage
        at={L[0]}
        file="class_demo.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 1, from: L[1], to: L[4], color: C.blue },
          { line: 5, from: L[4], to: L[8], color: C.cyan },
          { line: 9, from: L[8], to: L[11], color: C.green },
          { line: 14, from: L[11], to: L[14], color: C.amber },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "Class is a Blueprint / Design; Object is the real entity in RAM", C.blue],
          [4, "Analogy: Architecture Plan = Class | Actual Built Houses = Objects", C.cyan],
          [8, "Use class keyword with PascalCase naming convention", C.violet],
          [10, "Instantiation: car1 = Car() creates a new object in heap memory", C.green],
          [13, "id() function proves each object has a unique memory address", C.amber],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 4: The Constructor (__init__) & Demystifying self (04)
   ========================================================================= */
export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  const code = [
    "# The __init__ Constructor & Explicit self Parameter",
    "class Car:",
    "    def __init__(self, brand, model, speed=0):",
    "        # self refers to the CURRENT instance in memory",
    "        self.brand = brand",
    "        self.model = model",
    "        self.speed = speed",
    "",
    "    def accelerate(self, amount):",
    "        self.speed += amount",
    "        print(f'{self.brand} accelerating to {self.speed} km/h')",
    "",
    "car1 = Car('Tesla', 'Model 3')       # Car.__init__(car1, 'Tesla', ...)",
    "car2 = Car('BMW', 'M4', speed=20)   # Car.__init__(car2, 'BMW', ...)",
    "car1.accelerate(40)",
    "car2.accelerate(50)",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[13],
      lines: [
        T("python constructor_demo.py", L[13]),
        { t: "Tesla accelerating to 40 km/h", at: L[13] + 4, kind: "ok" },
        { t: "BMW accelerating to 70 km/h", at: L[14], kind: "ok" },
        { t: "--> self kept car1 and car2 state completely isolated!", at: L[14] + 4, kind: "dim" },
      ],
    },
  ];

  return (
    <>
      {H("04", "The Constructor (__init__) & self", "Automatic Initialization & Demystifying the self Pointer", C.cyan)}

      <Stage
        at={L[0]}
        file="constructor_demo.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 2, from: L[2], to: L[5], color: C.blue },
          { line: 4, from: L[5], to: L[9], color: C.amber },
          { line: 8, from: L[9], to: L[12], color: C.green },
          { line: 12, from: L[12], to: L[15], color: C.cyan },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "Manual attribute assignment is fragile: Constructors automate setup", C.blue],
          [3, "__init__ is the Dunder Constructor: runs automatically on instantiation", C.cyan],
          [6, "self is the EXPLICIT reference to the current object in RAM", C.amber],
          [9, "car1.accelerate() is translated to Car.accelerate(car1) by Python", C.green],
          [13, "Default parameters like speed=0 make constructors versatile", C.violet],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 5: Instance Attributes vs Class Attributes (05)
   ========================================================================= */
export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  const code = [
    "class Student:",
    "    # Class Attributes (Shared across ALL instances)",
    "    school_name = 'AI Engineering Academy'",
    "    total_students = 0",
    "",
    "    def __init__(self, name, age):",
    "        # Instance Attributes (Unique per object)",
    "        self.name = name",
    "        self.age = age",
    "        Student.total_students += 1  # Modify class attribute",
    "",
    "s1 = Student('Chaitanya', 20)",
    "s2 = Student('Rahul', 22)",
    "print(f'Total Students: {Student.total_students}')",
    "print(f'{s1.name} & {s2.name} study at: {Student.school_name}')",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[10],
      lines: [
        T("python attributes_demo.py", L[10]),
        { t: "Total Students: 2", at: L[10] + 4, kind: "ok" },
        { t: "Chaitanya & Rahul study at: AI Engineering Academy", at: L[11], kind: "ok" },
        { t: "--> Class attributes are shared; Instance attributes are unique", at: L[12], kind: "dim" },
      ],
    },
  ];

  return (
    <>
      {H("05", "Instance vs Class Attributes", "Per-Object State vs Shared Global Class-Level State", C.violet)}

      <Stage
        at={L[0]}
        file="attributes_demo.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 2, from: L[2], to: L[6], color: C.violet },
          { line: 7, from: L[6], to: L[9], color: C.cyan },
          { line: 9, from: L[9], to: L[11], color: C.green },
          { line: 13, from: L[11], to: L[14], color: C.amber },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "Instance Attributes belong to self; Class Attributes belong to the Class", C.violet],
          [2, "Instance variables have separate memory copies for each object", C.cyan],
          [6, "Class variables are shared by ALL objects created from the class", C.green],
          [10, "Shadowing Pitfall: Always modify class attributes using ClassName.attr", C.amber],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 6: Methods: Instance, Class & Static (06)
   ========================================================================= */
export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  const code = [
    "class Student:",
    "    def __init__(self, name, age):",
    "        self.name, self.age = name, age",
    "",
    "    # 1. Instance Method (Operates on self / instance state)",
    "    def display(self):",
    "        return f'Student: {self.name}, Age: {self.age}'",
    "",
    "    # 2. Class Method (Receives cls; useful as Alternative Constructor)",
    "    @classmethod",
    "    def from_csv_string(cls, data_str):",
    "        name, age = data_str.split(',')",
    "        return cls(name.strip(), int(age.strip()))",
    "",
    "    # 3. Static Method (Utility function: no self, no cls)",
    "    @staticmethod",
    "    def is_adult(age):",
    "        return age >= 18",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[11],
      lines: [
        T("python methods_demo.py", L[11]),
        { t: "s1 = Student.from_csv_string('Sneha, 21')", at: L[11] + 4, kind: "cmd" },
        { t: "s1.display() => Student: Sneha, Age: 21", at: L[12], kind: "ok" },
        { t: "Student.is_adult(21) => True", at: L[13], kind: "ok" },
      ],
    },
  ];

  return (
    <>
      {H("06", "Methods: Instance, Class & Static", "Instance Methods · @classmethod · @staticmethod Utility Decorators", C.amber)}

      <Stage
        at={L[0]}
        file="methods_demo.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 4, from: L[1], to: L[4], color: C.blue },
          { line: 8, from: L[4], to: L[8], color: C.amber },
          { line: 14, from: L[8], to: L[12], color: C.green },
        ]}
        term={term}
        fs={23}
        lh={34}
      />

      <Seq
        L={L}
        items={[
          [0, "3 Distinct Types of Methods in Python OOP", C.amber],
          [1, "Instance Method: Takes self, accesses and modifies object state", C.blue],
          [4, "Class Method (@classmethod): Takes cls, used for Alternative Constructors", C.amber],
          [8, "Static Method (@staticmethod): Takes no self or cls; pure utility function", C.green],
          [12, "Summary: self = Instance | cls = Class | neither = Static", C.cyan],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 7: Pillar 1: Encapsulation & @property Decorators (07)
   ========================================================================= */
export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  const code = [
    "class BankAccount:",
    "    def __init__(self, owner, balance=0):",
    "        self.owner = owner",
    "        self._account_type = 'Savings' # Protected (_prefix convention)",
    "        self.__balance = balance        # Private (__prefix Name Mangled)",
    "",
    "    # Getter: Read balance via dot notation like an attribute",
    "    @property",
    "    def balance(self):",
    "        return self.__balance",
    "",
    "    # Setter: Validate data before assignment",
    "    @balance.setter",
    "    def balance(self, value):",
    "        if value < 0:",
    "            raise ValueError('Balance cannot be negative!')",
    "        self.__balance = value",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[11],
      lines: [
        T("python encapsulation.py", L[11]),
        { t: "acc = BankAccount('Chaitanya', 1000)", at: L[11] + 3, kind: "cmd" },
        { t: "acc.balance += 500  # Validated through setter!", at: L[12], kind: "cmd" },
        { t: "Balance: Rs. 1500", at: L[12] + 4, kind: "ok" },
        { t: "acc.balance = -100 => ValueError: Balance cannot be negative!", at: L[13], kind: "dim" },
      ],
    },
  ];

  return (
    <>
      {H("07", "Pillar 1: Encapsulation & @property", "Data Protection · Public, Protected, Private & Modern Pythonic Setters", C.cyan)}

      <Stage
        at={L[0]}
        file="encapsulation.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 3, from: L[2], to: L[7], color: C.cyan },
          { line: 7, from: L[7], to: L[11], color: C.green },
          { line: 12, from: L[11], to: L[14], color: C.amber },
        ]}
        term={term}
        fs={23}
        lh={33}
      />

      <Seq
        L={L}
        items={[
          [0, "Encapsulation protects internal data from unauthorized outside mutation", C.cyan],
          [2, "Conventions: public (var), protected (_var), private (__var mangled)", C.blue],
          [7, "@property turns a method into a clean readable attribute (Getter)", C.green],
          [10, "@prop.setter enforces validation rules before changing data (Setter)", C.amber],
          [13, "Production Pattern: Safe, clean, Pythonic data access without getters/setters boilerplate", C.violet],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 8: Pillar 2: Inheritance & the super() Function (08)
   ========================================================================= */
export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  const code = [
    "# Base Parent Class",
    "class Person:",
    "    def __init__(self, name, age):",
    "        self.name, self.age = name, age",
    "",
    "    def introduce(self):",
    "        return f'Hello, I am {self.name} ({self.age} yrs)'",
    "",
    "# Derived Child Class (Inherits all attributes & methods)",
    "class Student(Person):",
    "    def __init__(self, name, age, student_id):",
    "        super().__init__(name, age) # Call Parent Constructor!",
    "        self.student_id = student_id",
    "",
    "    # Method Overriding: Customize parent behavior",
    "    def introduce(self):",
    "        base_msg = super().introduce()",
    "        return f'{base_msg} | Student ID: {self.student_id}'",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[11],
      lines: [
        T("python inheritance.py", L[11]),
        { t: "s = Student('Chaitanya', 20, 'AI-101')", at: L[11] + 4, kind: "cmd" },
        { t: "s.introduce()", at: L[12], kind: "cmd" },
        { t: "Hello, I am Chaitanya (20 yrs) | Student ID: AI-101", at: L[12] + 4, kind: "ok" },
        { t: "--> Inherited age & name, overridden introduce cleanly!", at: L[13], kind: "dim" },
      ],
    },
  ];

  return (
    <>
      {H("08", "Pillar 2: Inheritance & super()", "Don't Repeat Yourself (DRY) · Parent-Child Hierarchies & Method Overriding", C.blue)}

      <Stage
        at={L[0]}
        file="inheritance.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 1, from: L[1], to: L[5], color: C.blue },
          { line: 9, from: L[5], to: L[8], color: C.cyan },
          { line: 11, from: L[8], to: L[11], color: C.amber },
          { line: 14, from: L[11], to: L[14], color: C.green },
        ]}
        term={term}
        fs={23}
        lh={32}
      />

      <Seq
        L={L}
        items={[
          [0, "Inheritance allows child classes to reuse code from parent classes", C.blue],
          [3, "Parent/Base Class contains common attributes and methods", C.cyan],
          [8, "super().__init__() calls parent constructor without hardcoding", C.amber],
          [10, "Method Overriding allows child to customize inherited behavior", C.green],
          [12, "PyTorch Custom Models inherit from torch.nn.Module with super().__init__()", C.violet],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 9: Pillar 3 & 4: Polymorphism & Abstraction (09)
   ========================================================================= */
export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  const code = [
    "from abc import ABC, abstractmethod",
    "",
    "# Abstraction: Contract blueprint that cannot be instantiated directly",
    "class AIModel(ABC):",
    "    @abstractmethod",
    "    def predict(self, input_tensor):",
    "        pass",
    "",
    "# Polymorphism: Different classes implement the same interface",
    "class VisionModel(AIModel):",
    "    def predict(self, input_tensor):",
    "        return 'Vision: Detected Object [Car] (98%)'",
    "",
    "class NLPModel(AIModel):",
    "    def predict(self, input_tensor):",
    "        return 'NLP: Sentiment [Positive] (95%)'",
    "",
    "models = [VisionModel(), NLPModel()]",
    "for m in models: print(m.predict('tensor_data'))",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[11],
      lines: [
        T("python polymorphism_abc.py", L[11]),
        { t: "Vision: Detected Object [Car] (98%)", at: L[11] + 4, kind: "ok" },
        { t: "NLP: Sentiment [Positive] (95%)", at: L[12], kind: "ok" },
        { t: "m = AIModel() => TypeError: Can't instantiate abstract class!", at: L[13], kind: "dim" },
      ],
    },
  ];

  return (
    <>
      {H("09", "Polymorphism & Abstraction (ABC)", "Duck Typing · Abstract Base Classes Enforcing Production Contracts", C.violet)}

      <Stage
        at={L[0]}
        file="polymorphism_abc.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 3, from: L[1], to: L[6], color: C.violet },
          { line: 8, from: L[6], to: L[10], color: C.cyan },
          { line: 16, from: L[10], to: L[14], color: C.green },
        ]}
        term={term}
        fs={23}
        lh={33}
      />

      <Seq
        L={L}
        items={[
          [0, "Polymorphism: Many forms — uniform interface across different classes", C.violet],
          [3, "Duck Typing: 'If it walks like a duck and quacks like a duck, it's a duck'", C.cyan],
          [7, "Abstraction (ABC): Enforces strict contracts subclasses MUST implement", C.green],
          [11, "Missing an @abstractmethod raises TypeError on instantiation", C.amber],
          [13, "Essential in ML: BaseEstimator enforces fit() and predict() contracts", C.blue],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 10: Special Magic Dunder Methods (10)
   ========================================================================= */
export const C10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  const code = [
    "class Dataset:",
    "    def __init__(self, name, samples):",
    "        self.name = name",
    "        self.samples = samples",
    "",
    "    # 1. Human-readable string for print()",
    "    def __str__(self):",
    "        return f'Dataset({self.name}) with {len(self.samples)} samples'",
    "",
    "    # 2. Developer representation for debugging",
    "    def __repr__(self):",
    "        return f'Dataset(name={self.name!r}, count={len(self.samples)})'",
    "",
    "    # 3. Custom length for built-in len() function",
    "    def __len__(self):",
    "        return len(self.samples)",
    "",
    "ds = Dataset('CIFAR-10', ['img1', 'img2', 'img3'])",
    "print(str(ds))",
    "print(f'Length via len(): {len(ds)}')",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[9],
      lines: [
        T("python dunder_methods.py", L[9]),
        { t: "Dataset(CIFAR-10) with 3 samples", at: L[9] + 4, kind: "ok" },
        { t: "Length via len(): 3", at: L[10], kind: "ok" },
        { t: "--> Classes behave like native Python built-in types!", at: L[11], kind: "dim" },
      ],
    },
  ];

  return (
    <>
      {H("10", "Magic Dunder Methods", "__str__, __repr__, __len__, __eq__ for Custom Python Classes", C.amber)}

      <Stage
        at={L[0]}
        file="dunder_methods.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 5, from: L[2], to: L[5], color: C.blue },
          { line: 9, from: L[5], to: L[7], color: C.amber },
          { line: 13, from: L[7], to: L[10], color: C.green },
          { line: 17, from: L[10], to: L[13], color: C.cyan },
        ]}
        term={term}
        fs={23}
        lh={32}
      />

      <Seq
        L={L}
        items={[
          [0, "Magic Dunder (Double Underscore) Methods give classes superpowers", C.amber],
          [3, "__str__ returns human-friendly string when calling print(obj)", C.blue],
          [5, "__repr__ provides unambiguous debugging representation", C.amber],
          [7, "__len__ allows custom objects to be passed to len(obj)", C.green],
          [10, "Custom classes integrate seamlessly with Python's standard library", C.cyan],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 11: Mini-Project: Student Management System (11)
   ========================================================================= */
export const C11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  const code = [
    "class Person:",
    "    def __init__(self, name, age): self.name, self.age = name, age",
    "",
    "class Student(Person):",
    "    def __init__(self, name, age, student_id):",
    "        super().__init__(name, age)",
    "        self.student_id = student_id",
    "        self.__marks = []",
    "",
    "    def add_mark(self, mark):",
    "        if 0 <= mark <= 100: self.__marks.append(mark)",
    "",
    "    def calculate_avg(self):",
    "        return round(sum(self.__marks) / len(self.__marks), 2) if self.__marks else 0.0",
    "",
    "    @property",
    "    def grade(self):",
    "        avg = self.calculate_avg()",
    "        return 'A+' if avg >= 90 else 'A' if avg >= 80 else 'B' if avg >= 70 else 'Pass'",
    "",
    "    def __str__(self):",
    "        return f'ID: {self.student_id} | {self.name} | Avg: {self.calculate_avg()} | Grade: {self.grade}'",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[12],
      lines: [
        T("python student_system.py", L[12]),
        { t: "s1 = Student('Chaitanya', 20, 'AI-101')", at: L[12] + 4, kind: "cmd" },
        { t: "s1.add_mark([88, 94, 91, 85])", at: L[13], kind: "cmd" },
        { t: "ID: AI-101 | Chaitanya | Avg: 89.5 | Grade: A", at: L[14], kind: "ok" },
        { t: "ID: AI-102 | Kavya | Avg: 63.75 | Grade: Pass", at: L[15], kind: "ok" },
      ],
    },
  ];

  return (
    <>
      {H("11", "Student Management System", "Complete Multi-Class Production Grade Evaluator Project", C.green)}

      <Stage
        at={L[0]}
        file="student_system.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[8]}
        hl={[
          { line: 3, from: L[4], to: L[7], color: C.blue },
          { line: 9, from: L[7], to: L[9], color: C.cyan },
          { line: 15, from: L[9], to: L[11], color: C.amber },
          { line: 21, from: L[11], to: L[14], color: C.green },
        ]}
        term={term}
        fs={22}
        lh={30}
      />

      <Seq
        L={L}
        items={[
          [0, "Capstone Mini-Project: Production Student Management & Grade Evaluator", C.green],
          [4, "Inherits Person base class with super().__init__()", C.blue],
          [7, "Encapsulates private marks list with validation method", C.cyan],
          [9, "@property grade automatically computes Grade based on average marks", C.amber],
          [14, "Clean formatting via dunder __str__ method", C.green],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 12: Common Pitfalls & Best Practices (12)
   ========================================================================= */
export const C12: React.FC<P> = ({ dur }) => {
  const L = Ls(11, dur);
  return (
    <>
      {H("12", "Common Pitfalls & Best Practices", "4 Frequent OOP Mistakes & Industry Solutions", C.rose)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 190 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, width: 1700 }}>
          <Card w={835} h={250} ring={C.rose} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>⚠️</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.rose }}>Pitfall 1: Mutable Default in __init__</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: MONO }}>
              def __init__(self, marks=[]):  # BUG: Shared list across all objects!<br />
              <span style={{ color: C.green, fontWeight: 800 }}>Best Practice:</span> Use def __init__(self, marks=None):<br />
              &nbsp;&nbsp;self.marks = [] if marks is None else marks
            </div>
          </Card>

          <Card w={835} h={250} ring={C.amber} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>🛑</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>Pitfall 2: Missing self in Methods</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: MONO }}>
              def display(): ...  # TypeError: takes 0 args but 1 given<br />
              <span style={{ color: C.amber, fontWeight: 800 }}>Rule:</span> Instance methods MUST accept self as first param!<br />
              <span style={{ color: C.green, fontWeight: 800 }}>Fix:</span> def display(self): return self.name
            </div>
          </Card>

          <Card w={835} h={250} ring={C.cyan} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>⚡</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.cyan }}>Pitfall 3: Shadowing Class Attributes</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: MONO }}>
              s1.school_name = 'New School'  # Shadows on instance only!<br />
              <span style={{ color: C.cyan, fontWeight: 800 }}>Rule:</span> Always modify shared class attributes via ClassName:<br />
              <span style={{ color: C.green, fontWeight: 800 }}>Fix:</span> Student.school_name = 'New School'
            </div>
          </Card>

          <Card w={835} h={250} ring={C.violet} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>🧩</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.violet }}>Pitfall 4: Overusing Inheritance</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: MONO }}>
              Car inherits Engine?  ✗ (Car IS NOT an Engine)<br />
              <span style={{ color: C.violet, fontWeight: 800 }}>Golden Principle:</span> "Favor Composition over Inheritance"<br />
              <span style={{ color: C.green, fontWeight: 800 }}>Fix:</span> self.engine = Engine() inside Car.__init__()
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "4 Frequent OOP Mistakes & Best Practices", C.rose],
          [1, "Mutable Defaults: Never use empty list as default argument in __init__", C.rose],
          [4, "Instance methods must always declare self as first parameter", C.amber],
          [6, "Class Attributes: Always modify via ClassName to prevent shadowing", C.cyan],
          [8, "Composition over Inheritance: Use 'Has-A' relationships for modular code", C.violet],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 13: Summary, Homework & Next Video (13)
   ========================================================================= */
export const C13: React.FC<P> = ({ dur }) => {
  const L = Ls(12, dur);
  return (
    <>
      {H("13", "Summary, Homework & Next Steps", "Mastery Check · Video 10 Teaser", C.blue)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 190 }}>
        <div style={{ display: "flex", gap: 24, width: 1700 }}>
          {/* Homework Challenge Card */}
          <Card w={1050} h={520} ring={C.blue} pad={28}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.blue }}>📚 4 Practical Homework Challenges</div>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ background: "rgba(31,107,255,0.06)", padding: "14px 18px", borderRadius: 16, borderLeft: `6px solid ${C.blue}` }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.ink }}>Task 1: BankAccount Encapsulation</div>
                <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>
                  Create BankAccount with private balance. Implement deposit, withdraw, and @property balance with validation.
                </div>
              </div>
              <div style={{ background: "rgba(139,92,246,0.06)", padding: "14px 18px", borderRadius: 16, borderLeft: `6px solid ${C.violet}` }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.ink }}>Task 2: Library & Book Composition</div>
                <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>
                  Build Book and Library classes. Library stores a list of Book objects with add_book and search_by_title methods.
                </div>
              </div>
              <div style={{ background: "rgba(16,185,129,0.06)", padding: "14px 18px", borderRadius: 16, borderLeft: `6px solid ${C.green}` }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.ink }}>Task 3: Vehicle & ElectricCar Inheritance</div>
                <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>
                  Inherit ElectricCar from Vehicle base class. Use super().__init__() and add battery_capacity and charge() methods.
                </div>
              </div>
              <div style={{ background: "rgba(245,158,11,0.06)", padding: "14px 18px", borderRadius: 16, borderLeft: `6px solid ${C.amber}` }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.ink }}>Task 4: Shape Polymorphism (ABC)</div>
                <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>
                  Define abstract Shape with @abstractmethod area(). Implement Rectangle and Circle with polymorphic calculate_area.
                </div>
              </div>
            </div>
          </Card>

          {/* Next Video Preview */}
          <Card w={625} h={520} ring={C.cyan} pad={28} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <Pill text="NEXT VIDEO TEASER 🎬" color={C.cyan} size={24} solid />
              <div style={{ fontSize: 32, fontWeight: 900, color: C.ink, marginTop: 20, lineHeight: 1.3 }}>
                Video 10: Modules, Packages, File I/O & Context Managers
              </div>
              <div style={{ fontSize: 20, color: C.sub, marginTop: 14, lineHeight: 1.6 }}>
                • Splitting Python code into Modules<br />
                • __init__.py & Python Packages<br />
                • Reading & Writing Text/JSON Files<br />
                • with open() Context Managers<br />
                • Enterprise File Processing Pipeline
              </div>
            </div>
            <div style={{ padding: "14px 20px", borderRadius: 16, background: `${C.cyan}18`, color: C.blue, fontWeight: 800, fontSize: 21, textAlign: "center" }}>
              Keep Practicing · Build Real AI Engineering Skills!
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "Congratulations! You have mastered Object-Oriented Programming in Python", C.blue],
          [6, "Complete the 4 Practical Homework Challenges in your VS Code editor", C.violet],
          [12, "Next Video: Modules, Packages, File I/O and Context Managers", C.cyan],
        ]}
        end={dur}
        y={770}
      />
    </>
  );
};
