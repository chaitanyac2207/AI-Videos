import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { C, MONO } from "../theme";
import { lineStarts } from "../timing";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { Seq, Stage, T } from "../kit";
import { TL } from "../mock";

type P = { dur: number };
const Ls = (i: number, dur: number) => lineStarts(SCENES[i].lines, dur);
const H = (no: string, t: string, te: string, c = C.blue) => <StageHeading title={t} te={te} accent={c} no={no} />;

/* =========================================================================
   SCENE 1: Introduction and Recap (01)
   ========================================================================= */
export const C01: React.FC<P> = ({ dur }) => {
  const L = Ls(0, dur);
  return (
    <>
      {H("VIDEO 10", "Modules, Packages & File Handling", "Modules, Packages & Files", C.blue)}

      <Reveal at={L[0]} out={L[2] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Complete Beginner to Advanced AI Engineer Course" size={34} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 9: OOP */}
      <Reveal at={L[1]} out={L[4] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video Recap: Python OOP 🏛️" size={32} color={C.cyan} />
      </Reveal>
      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 20 }}>
        {[
          { name: "Classes & Objects", desc: "Blueprints and real instances", c: C.blue, at: L[2] },
          { name: "__init__() & self", desc: "Constructors & instance binding", c: C.cyan, at: L[2] + 6 },
          { name: "Methods & Actions", desc: "Functions defined inside a class", c: C.violet, at: L[2] + 12 },
          { name: "4 Pillars of OOP", desc: "Encapsulation, Inheritance, Poly, Abstraction", c: C.green, at: L[2] + 18 },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[4] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={405} h={180} pad={20} ring={it.c}>
              <div style={{ fontSize: 30, fontWeight: 900, color: it.c }}>{it.name}</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[3]} out={L[4] - 4} dir="scale" style={{ left: 110, top: 560 }}>
        <Card w={1700} h={110} ring={C.green} pad={18} style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 44 }}>🎓</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            Mini-project: <span style={{ color: C.green, fontWeight: 900 }}>Student Management System</span> built successfully!
          </div>
        </Card>
      </Reveal>

      {/* Today's 3 Pillars: Modules, Packages, File Handling */}
      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 220 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          <Card w={545} h={420} ring={C.blue} pad={28}>
            <div style={{ fontSize: 56 }}>📦</div>
            <div style={{ fontSize: 34, fontWeight: 900, color: C.blue, margin: "14px 0" }}>1. MODULES</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Reusable Python files (.py) containing variables, functions, and classes.
            </div>
          </Card>
          <Card w={545} h={420} ring={C.cyan} pad={28}>
            <div style={{ fontSize: 56 }}>📁</div>
            <div style={{ fontSize: 34, fontWeight: 900, color: C.cyan, margin: "14px 0" }}>2. PACKAGES</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Directories organizing related modules with __init__.py files.
            </div>
          </Card>
          <Card w={545} h={420} ring={C.green} pad={28}>
            <div style={{ fontSize: 56 }}>💾</div>
            <div style={{ fontSize: 34, fontWeight: 900, color: C.green, margin: "14px 0" }}>3. FILE HANDLING</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Creating, reading, writing, and permanently storing information on disk.
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[6]} dir="scale" style={{ left: 400, top: 700 }}>
        <Pill text="Organize code, reuse logic & store data permanently! 🚀" size={34} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[4]} vol={0.4} />
      <Sfx name="pop" at={L[6]} />
    </>
  );
};

/* =========================================================================
   SCENE 2: What is a Module? (02)
   ========================================================================= */
export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  return (
    <>
      {H("MODULES", "What is a Python Module?", "Module అంటే ఏంటి?", C.cyan)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="A Python file (.py) containing reusable code" size={32} solid color={C.blue} />
      </Reveal>

      {/* Problem vs Solution & Directory Diagram */}
      <Reveal at={L[2]} dir="scale" style={{ left: 110, top: 270 }}>
        <div style={{ display: "flex", gap: 30 }}>
          <Card w={780} h={440} ring={C.rose} pad={26}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.rose }}>SINGLE HUGE FILE ✗</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, margin: "14px 0" }}>
              Writing all functions, classes, and logic in one gigantic file:
            </div>
            <div style={{ background: "#0F2A5C", padding: "18px 22px", borderRadius: 16, fontFamily: MONO, fontSize: 22, color: "#FCA5A5", lineHeight: 1.6 }}>
              {`# all_code.py (5000 lines)\ndef add(): ...\ndef student(): ...\ndef database(): ...\n# very hard to maintain & debug!`}
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.rose, marginTop: 14 }}>
              Messy, cluttered, and impossible to scale!
            </div>
          </Card>

          <Card w={890} h={440} ring={C.green} pad={26}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.green }}>MODULAR ARCHITECTURE ✓</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, margin: "14px 0" }}>
              Dividing code into clean, specialized module files:
            </div>
            <div style={{ background: "#0F2A5C", padding: "18px 22px", borderRadius: 16, fontFamily: MONO, fontSize: 22, color: "#86EFAC", lineHeight: 1.6 }}>
              {`MyProject/\n├── main.py          # Runs the main program\n├── calculator.py    # Math & calculation logic\n├── student.py       # Student class & attributes\n└── marks.py         # Marks grading algorithms`}
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.green, marginTop: 14 }}>
              Clean, modular, and infinitely reusable!
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[5]} dir="scale" style={{ left: 110, top: 760 }}>
        <Pill text="Every single .py file can act as a reusable Module in Python! 🌟" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[5]} vol={0.35} />
    </>
  );
};

/* =========================================================================
   SCENE 3: Importing Built-in Modules (03)
   ========================================================================= */
export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  const r1 = L[3];
  const t1: TL[] = [
    T("python math_example.py", r1),
    { t: "5.0", at: r1 + 30, kind: "ok" },
    { t: "120", at: r1 + 45, kind: "ok" },
    { t: "3.141592653589793", at: r1 + 60, kind: "ok" },
  ];

  const r2 = L[7];
  const t2: TL[] = [
    T("python random_example.py", r2),
    { t: "Random Number: 7", at: r2 + 25, kind: "ok" },
    { t: "Random Choice: Chaitanya", at: r2 + 45, kind: "ok" },
  ];

  return (
    <>
      {H("BUILT-IN", "Built-in Modules: math & random", "Built-in Modules", C.blue)}

      {/* Stage 1: Math module */}
      <Stage
        at={L[2]}
        out={L[5] - 4}
        file="math_example.py"
        code={[
          'import math',
          '',
          'print(math.sqrt(25))',
          'print(math.factorial(5))',
          'print(math.pi)',
        ]}
        typeFrom={L[2] + 8}
        typeTo={L[3] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />
      <Seq
        L={L}
        end={L[5]}
        items={[
          [2, "import math: imports Python's math library", C.blue],
          [3, "math.sqrt(25) ➔ 5.0 · math.factorial(5) ➔ 120", C.cyan],
          [4, "math.pi ➔ 3.141592653589793", C.green],
        ]}
      />

      {/* Stage 2: Random module */}
      <Stage
        at={L[5]}
        out={dur}
        file="random_example.py"
        code={[
          'import random',
          '',
          'number = random.randint(1, 10)',
          'print("Random Number:", number)',
          '',
          'names = ["Chaitanya", "Rahul", "Priya"]',
          'print("Random Choice:", random.choice(names))',
        ]}
        typeFrom={L[5] + 8}
        typeTo={L[7] - 4}
        h={470}
        term={[{ at: r2, lines: t2 }]}
      />
      <Seq
        L={L}
        end={dur}
        items={[
          [6, "random.randint(1, 10): random integer 1 to 10", C.violet],
          [7, "random.choice(names): picks a random element", C.green],
          [8, "Built-in modules give you instant superpower functions!", C.blue],
        ]}
      />

      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="click" at={r2} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 4: Different Ways to Import Modules (04)
   ========================================================================= */
export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  return (
    <>
      {H("SYNTAX", "3 Import Styles in Python", "Import పద్ధతులు", C.cyan)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="3 Common Ways to Import Modules and Functions" size={32} solid color={C.blue} />
      </Reveal>

      {/* 3 Import Styles Cards */}
      <div style={{ position: "absolute", left: 110, top: 270, display: "flex", gap: 20 }}>
        {/* Style 1: import module */}
        <Reveal at={L[1]} dir="up" style={{ position: "relative" as const }}>
          <Card w={545} h={460} ring={C.blue} pad={24}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blue }}>1. FULL MODULE</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, margin: "8px 0" }}>Imports the entire module</div>
            <div style={{ fontFamily: MONO, fontSize: 22, background: "#0F2A5C", color: "#DDEBFF", padding: "16px 18px", borderRadius: 16, lineHeight: 1.5, margin: "14px 0" }}>
              {`import math\n\nprint(math.sqrt(36))\n# requires module name dot`}
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 10 }}>Keeps namespaces clean & prevents naming collisions!</div>
          </Card>
        </Reveal>

        {/* Style 2: from module import func */}
        <Reveal at={L[2]} dir="up" style={{ position: "relative" as const }}>
          <Card w={545} h={460} ring={C.cyan} pad={24}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.cyan }}>2. SPECIFIC FUNCTION</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, margin: "8px 0" }}>Imports only needed items</div>
            <div style={{ fontFamily: MONO, fontSize: 22, background: "#0F2A5C", color: "#DDEBFF", padding: "16px 18px", borderRadius: 16, lineHeight: 1.5, margin: "14px 0" }}>
              {`from math import sqrt\n\nprint(sqrt(36))\n# direct call without prefix`}
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 10 }}>Clean syntax when using one function repeatedly!</div>
          </Card>
        </Reveal>

        {/* Style 3: import module as alias */}
        <Reveal at={L[3]} dir="up" style={{ position: "relative" as const }}>
          <Card w={545} h={460} ring={C.green} pad={24}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.green }}>3. ALIAS (Nickname)</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, margin: "8px 0" }}>Shorthand module name</div>
            <div style={{ fontFamily: MONO, fontSize: 22, background: "#0F2A5C", color: "#DDEBFF", padding: "16px 18px", borderRadius: 16, lineHeight: 1.5, margin: "14px 0" }}>
              {`import math as m\n\nprint(m.sqrt(36))\n# m is shorter nickname`}
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 10 }}>Standard in AI: np for numpy, pd for pandas!</div>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 780 }}>
        <Pill text="Choose the style that makes your code clear, readable and maintainable! ⭐" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="pop" at={L[2]} />
      <Sfx name="pop" at={L[3]} />
    </>
  );
};

/* =========================================================================
   SCENE 5: Creating Our Own Module (05)
   ========================================================================= */
export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  const r1 = L[4];
  const t1: TL[] = [
    T("python main.py", r1),
    { t: "30", at: r1 + 30, kind: "ok" },
    { t: "10", at: r1 + 45, kind: "ok" },
    { t: "20", at: r1 + 60, kind: "ok" },
    { t: "4.0", at: r1 + 75, kind: "ok" },
  ];

  return (
    <>
      {H("CUSTOM", "Creating Our Own Module", "Custom Module", C.blue)}

      {/* Step 1: calculator.py module */}
      <Stage
        at={L[1]}
        out={L[3] - 4}
        file="calculator.py"
        code={[
          'def add(a, b): return a + b',
          'def subtract(a, b): return a - b',
          'def multiply(a, b): return a * b',
          'def divide(a, b): return a / b',
        ]}
        typeFrom={L[1] + 8}
        typeTo={L[2] - 4}
        h={470}
      />
      <Seq
        L={L}
        end={L[3]}
        items={[
          [1, "Create calculator.py in your project folder", C.blue],
          [2, "Define add, subtract, multiply, divide functions", C.cyan],
        ]}
      />

      {/* Step 2: main.py importing calculator */}
      <Stage
        at={L[3]}
        out={dur}
        file="main.py"
        code={[
          'import calculator',
          '',
          'print(calculator.add(10, 20))',
          'print(calculator.subtract(20, 10))',
          'print(calculator.multiply(5, 4))',
          'print(calculator.divide(20, 5))',
        ]}
        typeFrom={L[3] + 8}
        typeTo={L[4] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />
      <Seq
        L={L}
        end={dur}
        items={[
          [3, "import calculator in main.py", C.blue],
          [4, "Outputs: 30, 10, 20, 4.0 ✓", C.green],
          [5, "Functions reused without rewriting code! That's Code Reusability!", C.cyan],
        ]}
      />

      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="chime" at={L[5]} vol={0.35} />
    </>
  );
};

/* =========================================================================
   SCENE 6: What is a Python Package? (06)
   ========================================================================= */
export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  const r1 = L[6];
  const t1: TL[] = [
    T("python main.py", r1),
    { t: "Welcome to Python Packages", at: r1 + 30, kind: "ok" },
    { t: "Addition: 30", at: r1 + 45, kind: "ok" },
  ];

  return (
    <>
      {H("PACKAGES", "What is a Python Package?", "Python Package", C.violet)}

      {/* Directory structure card */}
      <Reveal at={L[0]} out={L[4] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="A Package is a directory organizing related modules with __init__.py" size={32} solid color={C.violet} />
      </Reveal>

      <Reveal at={L[2]} out={L[4] - 4} dir="scale" style={{ left: 260, top: 280 }}>
        <Card w={1400} h={380} ring={C.violet} pad={28}>
          <div style={{ textAlign: "center", fontSize: 36, fontWeight: 900, color: C.violet }}>PACKAGE DIRECTORY STRUCTURE</div>
          <div style={{ display: "flex", gap: 30, marginTop: 24, justifyContent: "center" }}>
            <div style={{ width: 620, background: "#0F2A5C", padding: "20px 26px", borderRadius: 18, fontFamily: MONO, fontSize: 22, color: "#93C5FD", lineHeight: 1.7 }}>
              {`PackageDemo/\n├── main.py\n└── mypackage/           # Package folder\n    ├── __init__.py      # Marks directory as package\n    ├── message.py       # Module 1 (greet())\n    └── calculation.py   # Module 2 (add())`}
            </div>
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14, justifyContent: "center", fontSize: 24, fontWeight: 700, color: C.ink }}>
              <div>📁 <span style={{ color: C.violet, fontWeight: 900 }}>mypackage/</span>: Organizes files</div>
              <div>📄 <span style={{ color: C.blue, fontWeight: 900 }}>__init__.py</span>: Initializes package</div>
              <div>⚡ <span style={{ color: C.green, fontWeight: 900 }}>Modules</span>: message & calculation</div>
            </div>
          </div>
        </Card>
      </Reveal>

      {/* Live coding: main.py importing package modules */}
      <Stage
        at={L[4]}
        out={dur}
        file="main.py"
        code={[
          'from mypackage.message import greet',
          'from mypackage.calculation import add',
          '',
          'greet()',
          'print("Addition:", add(10, 20))',
        ]}
        typeFrom={L[4] + 8}
        typeTo={L[5] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />
      <Seq
        L={L}
        end={dur}
        items={[
          [5, "Importing from package: from mypackage.message import greet", C.blue],
          [6, "Runs greet() & add(10, 20) seamlessly!", C.green],
          [7, "Module = .py file · Package = directory of modules!", C.violet],
        ]}
      />

      <Sfx name="pop" at={L[2]} />
      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="chime" at={L[7]} vol={0.35} />
    </>
  );
};

/* =========================================================================
   SCENE 7: What is File Handling? (07)
   ========================================================================= */
export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  return (
    <>
      {H("FILES", "What is File Handling?", "File Handling పరిచయం", C.cyan)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Why variables are NOT enough for permanent data storage" size={32} solid color={C.blue} />
      </Reveal>

      {/* Volatile RAM vs Permanent Storage Comparison */}
      <Reveal at={L[1]} dir="scale" style={{ left: 110, top: 280 }}>
        <div style={{ display: "flex", gap: 30 }}>
          <Card w={835} h={440} ring={C.rose} pad={28}>
            <div style={{ fontSize: 36, fontWeight: 900, color: C.rose }}>RAM (Variables) ⚡</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: C.sub, margin: "14px 0" }}>Temporary / Volatile Memory</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 24, fontWeight: 800, color: C.ink }}>
              <div>• Data lives only while program is running</div>
              <div>• When program ends, all variables vanish!</div>
              <div>• Cannot save data for tomorrow or next run</div>
            </div>
          </Card>

          <Card w={835} h={440} ring={C.green} pad={28}>
            <div style={{ fontSize: 36, fontWeight: 900, color: C.green }}>DISK (File Handling) 💾</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: C.sub, margin: "14px 0" }}>Permanent Storage</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 24, fontWeight: 800, color: C.ink }}>
              <div>• Information is saved into .txt, .json, .csv files</div>
              <div>• Data persists forever even after closing app</div>
              <div>• Python uses open() to read and write files!</div>
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[3]} dir="scale" style={{ left: 110, top: 780 }}>
        <Pill text="File Handling: Create, Read, Write & Update files with Python! 📁" size={32} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[3]} vol={0.35} />
    </>
  );
};

/* =========================================================================
   SCENE 8: Opening and Writing Files (08)
   ========================================================================= */
export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  const r1 = L[4];
  const t1: TL[] = [
    T("python write_file.py", r1),
    { t: "File created successfully", at: r1 + 30, kind: "ok" },
  ];

  return (
    <>
      {H("WRITE", "Writing to Files in Python", "Writing Files", C.green)}

      {/* Stage: write_file.py */}
      <Stage
        at={L[1]}
        out={dur}
        file="write_file.py"
        code={[
          'file = open("student.txt", "w")',
          '',
          'file.write("Name: Chaitanya\\n")',
          'file.write("Course: Computer Science\\n")',
          '',
          'file.close()',
          '',
          'print("File created successfully")',
        ]}
        typeFrom={L[1] + 8}
        typeTo={L[3] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />

      <Seq
        L={L}
        end={dur}
        items={[
          [1, "open('student.txt', 'w'): opens in write mode", C.blue],
          [2, "'w' mode creates file or replaces previous content", C.cyan],
          [3, "file.write(): writes data · \\n adds new line", C.green],
          [5, "file.close(): must close file after use!", C.rose],
        ]}
      />

      <Sfx name="click" at={r1} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 9: Reading Files & File Modes (09)
   ========================================================================= */
export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  const r1 = L[2];
  const t1: TL[] = [
    T("python read_file.py", r1),
    { t: "Name: Chaitanya", at: r1 + 25, kind: "ok" },
    { t: "Course: Computer Science", at: r1 + 40, kind: "ok" },
  ];

  const modes = [
    { mode: '"r"', name: "Read", desc: "Opens existing file for reading (error if missing)", c: C.blue },
    { mode: '"w"', name: "Write", desc: "Creates new file or completely replaces existing data", c: C.rose },
    { mode: '"a"', name: "Append", desc: "Adds new data at the end without erasing old data", c: C.green },
    { mode: '"x"', name: "Exclusive", desc: "Creates file; throws error if file already exists", c: C.amber },
  ];

  return (
    <>
      {H("READ & MODES", "Reading Files & File Modes", "Reading & Modes", C.cyan)}

      {/* Stage: read_file.py */}
      <Stage
        at={L[1]}
        out={L[4] - 4}
        file="read_file.py"
        code={[
          'file = open("student.txt", "r")',
          '',
          'data = file.read()',
          'print(data)',
          '',
          'file.close()',
        ]}
        typeFrom={L[1] + 8}
        typeTo={L[2] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />
      <Seq
        L={L}
        end={L[4]}
        items={[
          [1, "'r' mode: reads existing file", C.blue],
          [2, "file.read(): returns entire file text", C.green],
          [3, "line-by-line reading: for line in file: print(line.strip())", C.cyan],
        ]}
      />

      {/* Modes Table */}
      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 210 }}>
        <Card w={1700} h={460} ring={C.blue} pad={24}>
          <div style={{ textAlign: "center", fontSize: 36, fontWeight: 900, color: C.blue }}>PYTHON FILE MODES CHEAT SHEET 📋</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 24 }}>
            {modes.map((m) => (
              <div key={m.mode} style={{ display: "flex", alignItems: "center", gap: 20, padding: "16px 20px", borderRadius: 16, background: `${m.c}14`, border: `2px solid ${m.c}` }}>
                <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: m.c, width: 80 }}>{m.mode}</div>
                <div>
                  <div style={{ fontSize: 24, fontWeight: 900, color: C.ink }}>{m.name} Mode</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: C.sub }}>{m.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 20, fontSize: 24, fontWeight: 800, color: C.green }}>
            💡 Use 'a' mode when you want to add new logs or records without wiping previous history!
          </div>
        </Card>
      </Reveal>

      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="pop" at={L[4]} />
    </>
  );
};

/* =========================================================================
   SCENE 10: The Better Way: Using with open() (10)
   ========================================================================= */
export const C08_10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  const r1 = L[2];
  const t1: TL[] = [
    T("python with_open.py", r1),
    { t: "Name: Chaitanya", at: r1 + 25, kind: "ok" },
    { t: "Course: Computer Science", at: r1 + 40, kind: "ok" },
    { t: "Year: Third Year", at: r1 + 55, kind: "ok" },
  ];

  return (
    <>
      {H("BEST PRACTICE", "Context Manager: with open()", "with open()", C.blue)}

      {/* Code Stage: with_open.py */}
      <Stage
        at={L[1]}
        out={dur}
        file="with_open.py"
        code={[
          '# The professional, safe way to handle files:',
          'with open("student.txt", "r") as file:',
          '    data = file.read()',
          '    print(data)',
          '',
          '# file is automatically closed here! No file.close() needed!',
        ]}
        typeFrom={L[1] + 8}
        typeTo={L[2] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />

      <Seq
        L={L}
        end={dur}
        items={[
          [1, "with open(): safely manages the file stream", C.blue],
          [2, "as file: provides the file object inside the indented block", C.cyan],
          [3, "Automatically closes the file, even if errors occur!", C.green],
          [4, "Standard practice in professional Python & AI projects!", C.blue],
        ]}
      />

      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="chime" at={L[3]} vol={0.35} />
    </>
  );
};

/* =========================================================================
   SCENE 11: Practical Mini-Project: Student Info Saver (11)
   ========================================================================= */
export const C08_11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  const r1 = L[4];
  const t1: TL[] = [
    T("python student_saver.py", r1),
    { t: "Enter student name: ", at: r1 + 25, kind: "ask", ans: "Chaitanya", ansAt: r1 + 35 },
    { t: "Enter course: ", at: r1 + 50, kind: "ask", ans: "CSE", ansAt: r1 + 60 },
    { t: "Enter year: ", at: r1 + 75, kind: "ask", ans: "Third Year", ansAt: r1 + 85 },
    { t: "Information saved successfully!", at: r1 + 105, kind: "ok" },
    { t: "----- Student Details -----", at: r1 + 125, kind: "ok" },
    { t: "Student Name: Chaitanya", at: r1 + 140, kind: "out" },
    { t: "Course: CSE", at: r1 + 155, kind: "out" },
    { t: "Year: Third Year", at: r1 + 170, kind: "out" },
  ];

  return (
    <>
      {H("PROJECT", "Student Information Saver", "Mini Project: Student Saver", C.green)}

      <Reveal at={L[0]} out={L[2] - 4} dir="scale" style={{ left: 260, top: 260 }}>
        <Card w={1400} h={300} ring={C.green} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 80 }}>💾</div>
          <div style={{ fontSize: 56, fontWeight: 900 }}>STUDENT <span style={{ color: C.green }}>INFORMATION SAVER</span></div>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.sub, marginTop: 10 }}>
            Taking inputs ➔ Writing to disk ➔ Reading back permanently!
          </div>
        </Card>
      </Reveal>

      {/* Code Stage: student_saver.py */}
      <Stage
        at={L[2]}
        out={dur}
        file="student_saver.py"
        code={[
          'name = input("Enter student name: ")',
          'course = input("Enter course: ")',
          'year = input("Enter year: ")',
          '',
          'with open("student_info.txt", "w") as file:',
          '    file.write("Student Name: " + name + "\\n")',
          '    file.write("Course: " + course + "\\n")',
          '    file.write("Year: " + year + "\\n")',
          '',
          'print("Information saved successfully!\\n")',
          '',
          'with open("student_info.txt", "r") as file:',
          '    data = file.read()',
          'print("Student Details:\\n" + data)',
        ]}
        typeFrom={L[2] + 8}
        typeTo={L[4] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />

      <Seq
        L={L}
        end={dur}
        items={[
          [2, "Step 1: input() name, course, year from user", C.blue],
          [3, "Step 2: with open('student_info.txt', 'w') writes info", C.cyan],
          [4, "Step 3: with open('student_info.txt', 'r') reads it back", C.violet],
          [5, "Data is permanently preserved on disk even after program exits!", C.green],
        ]}
      />

      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 12: Common Beginner Mistakes (12)
   ========================================================================= */
export const C08_12: React.FC<P> = ({ dur }) => {
  const L = Ls(11, dur);
  const mistakes = [
    { t: "Mistake 1", d: "Incorrect File Path", sub: "FileNotFoundError: verify file is in current directory", at: 1, c: C.rose },
    { t: "Mistake 2", d: "Forgetting to close()", sub: "Always prefer 'with open()' to auto-close safely", at: 2, c: C.amber },
    { t: "Mistake 3", d: "Accidental 'w' Overwrite", sub: "'w' wipes old data! Use 'a' (append) to add at end", at: 3, c: C.violet },
    { t: "Mistake 4", d: "Wrong Module Import Path", sub: "Ensure project folder structure has proper imports", at: 4, c: C.blue },
  ];

  return (
    <>
      {H("AVOID", "4 Common Beginner Mistakes", "Common Mistakes", C.rose)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="4 common traps in Modules, Packages & File Handling" size={32} solid color={C.rose} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 270, display: "flex", flexDirection: "column", gap: 18 }}>
        {mistakes.map((m) => (
          <Reveal key={m.t} at={L[m.at]} dir="left" style={{ position: "relative" as const }}>
            <Card w={1700} h={96} pad={16} ring={m.c} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <Pill text={m.t} size={24} solid color={m.c} />
                <span style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>{m.d}</span>
              </div>
              <div style={{ fontSize: 26, fontWeight: 700, color: C.sub, fontFamily: MONO }}>{m.sub}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Sfx name="impact" at={L[1]} vol={0.25} />
      <Sfx name="impact" at={L[2]} vol={0.25} />
      <Sfx name="impact" at={L[3]} vol={0.25} />
    </>
  );
};

/* =========================================================================
   SCENE 13: Summary and Homework (13)
   ========================================================================= */
export const C08_13: React.FC<P> = ({ dur }) => {
  const L = Ls(12, dur);
  const R = ["Modules (.py)", "Built-in: math/random", "Packages (__init__)", "File Modes (r/w/a)", "with open()"];
  const tasks = [
    { t: "Task 1", d: "Calculator Module", h: "calculator.py with 4 funcs, import into main.py", a: 3, c: C.blue },
    { t: "Task 2", d: "Random Numbers", h: "Generate 5 random numbers between 1 and 100", a: 4, c: C.cyan },
    { t: "Task 3", d: "Notes App", h: "Take user note and save into notes.txt", a: 5, c: C.violet },
    { t: "Task 4", d: "Read Saved Notes", h: "Read & display all notes from notes.txt", a: 6, c: C.amber },
    { t: "Task 5", d: "Student Records", h: "Append multiple student entries to students.txt", a: 7, c: C.green },
  ];

  return (
    <>
      {H("REVISION", "Summary & Homework", "Summary & Homework", C.blue)}

      {/* 5 Revision chips */}
      <div style={{ position: "absolute", left: 110, top: 190, display: "flex", gap: 16 }}>
        {R.map((r, i) => (
          <Reveal key={r} at={L[1] + i * 8} dir="up" style={{ position: "relative" as const }}>
            <Card w={325} h={100} pad={14} ring={[C.blue, C.cyan, C.violet, C.amber, C.green][i]} style={{ textAlign: "center", fontSize: 22, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {i + 1}. {r}
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[2]} dir="down" style={{ left: 110, top: 325 }}>
        <Pill text="✍️ HOMEWORK — Try these 5 practical tasks" size={32} solid color={C.amber} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 405, display: "flex", gap: 16 }}>
        {tasks.map((t) => (
          <Reveal key={t.t} at={L[t.a]} dir="up" style={{ position: "relative" as const }}>
            <Card w={325} h={400} ring={t.c} pad={20}>
              <div style={{ fontSize: 26, fontWeight: 900, color: t.c }}>{t.t}</div>
              <div style={{ fontSize: 28, fontWeight: 800, margin: "14px 0" }}>{t.d}</div>
              <Pill text={`💡 ${t.h}`} size={20} solid color={t.c} />
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[8]} dir="scale" style={{ left: 0, top: 850, width: 1920 }}>
        <div style={{ textAlign: "center" }}>
          <Pill text="Write them yourself without copying! 💪" size={32} solid color={C.green} />
        </div>
      </Reveal>

      <Sfx name="pop" at={L[3]} />
      <Sfx name="pop" at={L[4]} />
      <Sfx name="pop" at={L[5]} />
      <Sfx name="chime" at={L[8]} vol={0.3} />
    </>
  );
};

/* =========================================================================
   SCENE 14: Outro and Next Video (14)
   ========================================================================= */
export const C08_14: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = Ls(13, dur);

  return (
    <>
      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 220 }}>
        <Card w={780} h={260} ring={C.green} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 90 }}>👏</div>
          <div style={{ fontSize: 56, fontWeight: 900, color: C.green }}>Great Job!</div>
        </Card>
      </Reveal>
      <Reveal at={L[0] + 15} dir="right" style={{ left: 110, top: 520 }}>
        <Card w={780} h={220} ring={C.blue} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32, fontWeight: 800, lineHeight: 1.25 }}>
          <span style={{ fontSize: 60 }}>📁</span>You mastered Modules & File Handling!
        </Card>
      </Reveal>

      {/* Next video teaser: Exception Handling */}
      <Reveal at={L[1]} dir="left" style={{ left: 980, top: 220 }}>
        <Card w={830} h={520} ring={C.cyan} style={{ boxShadow: `0 0 ${16 + 20 * pulse(f, 50)}px ${C.cyan}66` }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.cyan, letterSpacing: 3 }}>NEXT · VIDEO 11</div>
          <div style={{ fontSize: 48, fontWeight: 900, margin: "10px 0 24px" }}>Exception Handling 🛡️</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            {["try & except", "else & finally", "raise custom errors", "Crash Prevention"].map((t, i) => (
              <Reveal key={t} at={L[2] + i * 10} dir="scale" style={{ position: "relative" as const }}>
                <Pill text={t} size={30} solid color={[C.blue, C.cyan, C.violet, C.green][i]} />
              </Reveal>
            ))}
          </div>
          <Reveal at={L[2] + 45} dir="up" style={{ position: "relative" as const, marginTop: 24 }}>
            <Pill text="+ Bulletproof real-world error handling" size={26} color={C.sub} />
          </Reveal>
        </Card>
      </Reveal>

      <Reveal at={L[3]} dir="scale" style={{ left: 0, top: 780, width: 1920 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 56, fontWeight: 900, color: C.blue }}>Keep practicing, keep learning! See you in Video 11! 👋</div>
        </div>
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[1]} vol={0.35} />
      <Sfx name="impact" at={L[3]} vol={0.4} />
    </>
  );
};
