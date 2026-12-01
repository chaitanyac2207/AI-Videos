import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { C, MONO } from "../theme";
import { lineStarts } from "../timing";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { K, KW, NUM, STR, FN, Snippet } from "../cond";
import { Seq, Stage, Strip, T } from "../kit";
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
      {H("VIDEO 8", "Python Functions", "Python Functions పరిచయం", C.blue)}

      {/* Welcome banner */}
      <Reveal at={L[0]} out={L[2] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Complete AI Engineer Course" size={34} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 7: Collections */}
      <Reveal at={L[2]} out={L[5] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video Recap: 4 Python Collections 📦" size={32} color={C.cyan} />
      </Reveal>
      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 20 }}>
        {[
          { name: "List", brk: "[ ]", desc: "Ordered · Changeable · Duplicates", c: C.blue, at: L[3] },
          { name: "Tuple", brk: "( )", desc: "Ordered · Immutable · Safe", c: C.cyan, at: L[3] + 6 },
          { name: "Set", brk: "{ }", desc: "Unordered · Unique values only", c: C.violet, at: L[3] + 12 },
          { name: "Dictionary", brk: "{k:v}", desc: "Key-Value pairs · Structured", c: C.green, at: L[3] + 18 },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[5] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={405} h={180} pad={20} ring={it.c}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span style={{ fontSize: 36, fontWeight: 900, color: it.c }}>{it.name}</span>
                <span style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.ink }}>{it.brk}</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[4]} out={L[5] - 4} dir="scale" style={{ left: 110, top: 560 }}>
        <Card w={1700} h={110} ring={C.green} pad={18} style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 44 }}>📊</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            Mini-project: <span style={{ color: C.green, fontWeight: 900 }}>Student Marks Management System</span> built successfully!
          </div>
        </Card>
      </Reveal>

      {/* Today's Hero: Functions */}
      <Reveal at={L[5]} dir="scale" style={{ left: 260, top: 220 }}>
        <Card w={1400} h={360} ring={C.blue} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, textAlign: "center" }}>
          <div style={{ fontSize: 80 }}>⚡</div>
          <div style={{ fontSize: 58, fontWeight: 900, color: C.blue }}>TODAY: PYTHON FUNCTIONS</div>
          <div style={{ fontSize: 36, fontWeight: 800, color: C.ink }}>Write Code Once ➔ Use It Many Times!</div>
        </Card>
      </Reveal>

      <Reveal at={L[6]} dir="up" style={{ left: 360, top: 620 }}>
        <Pill text="Code Reusability · Modularity · Clean Architecture" size={34} solid color={C.green} />
      </Reveal>

      <Reveal at={L[11]} dir="scale" style={{ left: 480, top: 720 }}>
        <Pill text="Let’s understand with practical examples! 🚀" size={36} solid color={C.cyan} />
      </Reveal>

      <Sfx name="pop" at={L[3]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
      <Sfx name="pop" at={L[6]} />
      <Sfx name="pop" at={L[11]} />
    </>
  );
};

/* =========================================================================
   SCENE 2: What is a Function? & First Function (02)
   ========================================================================= */
export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  const r1 = L[13];
  const t1: TL[] = [
    T("python first_function.py", r1),
    { t: "Hello everyone!", at: r1 + 30, kind: "ok" },
    { t: "Welcome to Python Functions!", at: r1 + 45, kind: "ok" },
  ];

  return (
    <>
      {H("CONCEPT", "What is a Function?", "Function అంటే ఏంటి?", C.cyan)}

      {/* Definition & Diagram */}
      <Reveal at={L[0]} out={L[7] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="A block of code that performs a specific task" size={32} solid color={C.blue} />
      </Reveal>

      <Reveal at={L[3]} out={L[7] - 4} dir="scale" style={{ left: 110, top: 280 }}>
        <Card w={820} h={360} ring={C.rose}>
          <div style={{ fontSize: 30, fontWeight: 900, color: C.rose }}>WITHOUT FUNCTIONS ✗</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, marginTop: 10 }}>Repeating the same calculation again and again</div>
          <div style={{ marginTop: 16, fontFamily: MONO, fontSize: 22, background: "#0F2A5C", color: "#FCA5A5", padding: "16px 20px", borderRadius: 16, lineHeight: 1.6 }}>
            {`# repeated calculation\ntotal1 = m1 + m2 + m3\n...\ntotal2 = m4 + m5 + m6`}
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.rose, marginTop: 12 }}>Hard to maintain & error-prone!</div>
        </Card>
      </Reveal>

      <Reveal at={L[6]} out={L[7] - 4} dir="scale" style={{ left: 970, top: 280 }}>
        <Card w={840} h={360} ring={C.green}>
          <div style={{ fontSize: 30, fontWeight: 900, color: C.green }}>WITH FUNCTIONS ✓</div>
          <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, marginTop: 10 }}>Write once ➔ call whenever needed</div>
          <div style={{ display: "flex", gap: 16, marginTop: 30, alignItems: "center" }}>
            <div style={{ padding: "16px 24px", borderRadius: 18, background: "#E8F0FE", border: `2px solid ${C.blue}`, fontWeight: 900, fontSize: 26, color: C.blue }}>INPUT</div>
            <div style={{ fontSize: 34, color: C.sub }}>➔</div>
            <div style={{ padding: "20px 28px", borderRadius: 20, background: C.green, color: "#fff", fontWeight: 900, fontSize: 30 }}>FUNCTION</div>
            <div style={{ fontSize: 34, color: C.sub }}>➔</div>
            <div style={{ padding: "16px 24px", borderRadius: 18, background: "#E6F4EA", border: `2px solid ${C.green}`, fontWeight: 900, fontSize: 26, color: C.green }}>OUTPUT</div>
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, marginTop: 24 }}>Addition · Greeting · Calculation · AI Models</div>
        </Card>
      </Reveal>

      {/* Live Coding Stage 1: first_function.py */}
      <Stage
        at={L[7]}
        out={L[17] - 4}
        file="first_function.py"
        code={['def greet():', '    print("Hello everyone!")', '    print("Welcome to Python Functions!")', "", "greet()"]}
        typeFrom={L[7] + 8}
        typeTo={L[12] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />
      <Seq
        L={L}
        end={L[17]}
        items={[
          [9, "def keyword: creates a function", C.blue],
          [10, "greet(): function name + parentheses + colon", C.cyan],
          [11, "indented lines: function body", C.violet],
          [12, "greet(): executes the function call", C.green],
        ]}
      />

      {/* Multiple calls & Code Reusability */}
      <Reveal at={L[17]} dir="left" style={{ left: 110, top: 200 }}>
        <Snippet
          at={0}
          x={0}
          y={0}
          w={840}
          title="Calling Multiple Times"
          lines={[
            <><K c={KW}>def</K> <K c={FN}>greet</K>():</>,
            <>&nbsp;&nbsp;&nbsp;&nbsp;<K c={FN}>print</K>(<K c={STR}>"Hello everyone!"</K>)</>,
            <>&nbsp;&nbsp;&nbsp;&nbsp;<K c={FN}>print</K>(<K c={STR}>"Welcome to Python Functions!"</K>)</>,
            <br key="b" />,
            <><K c={FN}>greet</K>()  <K c={C.blue}># 1st call</K></>,
            <><K c={FN}>greet</K>()  <K c={C.cyan}># 2nd call</K></>,
            <><K c={FN}>greet</K>()  <K c={C.green}># 3rd call</K></>,
          ]}
          fs={28}
          ring={C.blue}
        />
      </Reveal>
      <Reveal at={L[19]} dir="scale" style={{ left: 990, top: 240 }}>
        <Card w={820} h={340} ring={C.green} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <div style={{ fontSize: 64 }}>♻️</div>
          <div style={{ fontSize: 44, fontWeight: 900, color: C.green }}>CODE REUSABILITY</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: C.ink, textAlign: "center", padding: "0 20px" }}>
            The same instructions execute 3 times without duplicating code!
          </div>
        </Card>
      </Reveal>

      <Sfx name="pop" at={L[3]} />
      <Sfx name="pop" at={L[6]} />
      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="chime" at={L[19]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 3: Functions with Parameters (03)
   ========================================================================= */
export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  const r1 = L[6];
  const t1: TL[] = [
    T("python function_parameters.py", r1),
    { t: "Hello Chaitanya", at: r1 + 30, kind: "ok" },
    { t: "Hello Rahul", at: r1 + 45, kind: "ok" },
    { t: "Hello Priya", at: r1 + 60, kind: "ok" },
  ];

  const r2 = L[13];
  const t2: TL[] = [
    T("python student.py", r2),
    { t: "Student Name: Chaitanya", at: r2 + 25, kind: "ok" },
    { t: "Student Age: 20", at: r2 + 40, kind: "ok" },
    { t: "Student Name: Rahul", at: r2 + 55, kind: "ok" },
    { t: "Student Age: 21", at: r2 + 70, kind: "ok" },
  ];

  return (
    <>
      {H("PARAMETERS", "Functions with Parameters", "Parameters & Arguments", C.blue)}

      {/* Why parameters? */}
      <Reveal at={L[0]} out={L[4] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="How to greet different people using one single function?" size={32} solid color={C.blue} />
      </Reveal>

      {/* Parameter vs Argument Comparison Banner */}
      <Reveal at={L[7]} out={L[10] - 4} dir="scale" style={{ left: 110, top: 280 }}>
        <div style={{ display: "flex", gap: 30 }}>
          <Card w={835} h={260} ring={C.cyan} pad={24}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.cyan }}>PARAMETER 📋</div>
            <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, margin: "14px 0", color: C.ink }}>
              def greet(<span style={{ color: C.cyan }}>name</span>):
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub }}>The variable in the function definition that receives data.</div>
          </Card>
          <Card w={835} h={260} ring={C.green} pad={24}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.green }}>ARGUMENT 🎁</div>
            <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, margin: "14px 0", color: C.ink }}>
              greet(<span style={{ color: C.green }}>"Chaitanya"</span>)
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub }}>The actual real value passed into the function call.</div>
          </Card>
        </div>
      </Reveal>

      {/* Stage 1: Single Parameter */}
      <Stage
        at={L[4]}
        out={L[10] - 4}
        file="function_parameters.py"
        code={[
          'def greet(name):',
          '    print("Hello", name)',
          '',
          'greet("Chaitanya")',
          'greet("Rahul")',
          'greet("Priya")',
        ]}
        typeFrom={L[4] + 8}
        typeTo={L[6] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />
      <Seq
        L={L}
        end={L[10]}
        items={[
          [7, "name = Parameter · 'Chaitanya' = Argument", C.blue],
          [8, "Parameter receives real values dynamically", C.cyan],
        ]}
      />

      {/* Stage 2: Two Parameters */}
      <Stage
        at={L[10]}
        out={dur}
        file="student.py"
        code={[
          'def student(name, age):',
          '    print("Student Name:", name)',
          '    print("Student Age:", age)',
          '',
          'student("Chaitanya", 20)',
          'student("Rahul", 21)',
        ]}
        typeFrom={L[10] + 8}
        typeTo={L[12] - 4}
        h={470}
        term={[{ at: r2, lines: t2 }]}
      />
      <Seq
        L={L}
        end={dur}
        items={[
          [11, "Accepts two values: name and age", C.blue],
          [12, "First arg ➔ name · Second arg ➔ age", C.green],
          [15, "Passing arguments to functions!", C.cyan],
        ]}
      />

      <Sfx name="pop" at={L[7]} />
      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="click" at={r2} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 4: Functions with Return Statements (04)
   ========================================================================= */
export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  const r1 = L[4];
  const t1: TL[] = [T("python function_return.py", r1), { t: "Addition: 30", at: r1 + 35, kind: "ok" }];

  return (
    <>
      {H("RETURN", "Functions with Return Statements", "return statement & scope", C.cyan)}

      {/* Return statement live code */}
      <Stage
        at={L[2]}
        out={L[9] - 4}
        file="function_return.py"
        code={[
          'def add(a, b):',
          '    result = a + b',
          '    return result',
          '',
          'answer = add(10, 20)',
          'print("Addition:", answer)',
        ]}
        typeFrom={L[2] + 8}
        typeTo={L[3] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />

      {/* Step by step execution steps */}
      <Seq
        L={L}
        end={L[9]}
        items={[
          [5, "Step 1 & 2: call add(10, 20) ➔ a=10, b=20", C.blue],
          [6, "Step 3: calculate result = 10 + 20 = 30", C.cyan],
          [7, "Step 4: return result sends 30 back to caller", C.green],
          [8, "Step 5: answer receives 30 ➔ print()", C.violet],
        ]}
      />

      {/* print() vs return Comparison */}
      <Reveal at={L[9]} out={L[15] - 4} dir="scale" style={{ left: 110, top: 200 }}>
        <div style={{ display: "flex", gap: 30 }}>
          <Card w={835} h={440} ring={C.rose} pad={28}>
            <div style={{ fontSize: 36, fontWeight: 900, color: C.rose }}>print( ) 📺</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: C.sub, margin: "14px 0" }}>Only displays on screen</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 24, fontWeight: 800, color: C.ink }}>
              <div>✗ Does NOT return any value to program</div>
              <div>✗ Cannot store output in a variable for later</div>
              <div>✗ Evaluation result is lost after printing</div>
            </div>
          </Card>
          <Card w={835} h={440} ring={C.green} pad={28}>
            <div style={{ fontSize: 36, fontWeight: 900, color: C.green }}>return 🔄</div>
            <div style={{ fontSize: 26, fontWeight: 700, color: C.sub, margin: "14px 0" }}>Sends result back to caller</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 24, fontWeight: 800, color: C.ink }}>
              <div>✓ Store and reuse the value anywhere in program</div>
              <div>✓ Enables powerful mathematical chains</div>
              <div>✓ Immediately exits the current function</div>
            </div>
          </Card>
        </div>
      </Reveal>

      {/* Square example: reusing returned value */}
      <Reveal at={L[15]} dir="right" style={{ left: 110, top: 200 }}>
        <Snippet
          at={0}
          x={0}
          y={0}
          w={880}
          title="Reusing Returned Values in Calculations"
          lines={[
            <><K c={KW}>def</K> <K c={FN}>square</K>(number):</>,
            <>&nbsp;&nbsp;&nbsp;&nbsp;<K c={KW}>return</K> number * number</>,
            <br key="b" />,
            <><K c={FN}>x</K> = <K c={FN}>square</K>(<K c={NUM}>5</K>)   <K c={C.cyan}># x = 25</K></>,
            <><K c={FN}>y</K> = <K c={FN}>square</K>(<K c={NUM}>10</K>)  <K c={C.blue}># y = 100</K></>,
            <><K c={FN}>print</K>(<K c={FN}>x</K> + <K c={FN}>y</K>)      <K c={C.green}># 125 ✓</K></>,
          ]}
          fs={28}
          ring={C.blue}
        />
      </Reveal>

      <Reveal at={L[16]} dir="scale" style={{ left: 1030, top: 240 }}>
        <Card w={780} h={280} ring={C.green} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
          <div style={{ fontSize: 56 }}>🎯</div>
          <div style={{ fontSize: 34, fontWeight: 900, color: C.green }}>Reusable Values!</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: C.sub, textAlign: "center" }}>
            square(5) ➔ 25<br />
            square(10) ➔ 100<br />
            25 + 100 = 125
          </div>
        </Card>
      </Reveal>

      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="chime" at={L[9]} vol={0.35} />
      <Sfx name="pop" at={L[15]} />
    </>
  );
};

/* =========================================================================
   SCENE 5: Different Types of Arguments (05)
   ========================================================================= */
export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  return (
    <>
      {H("ARGUMENTS", "3 Types of Arguments", "Argument Types", C.blue)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="3 Ways to Pass Arguments in Python Functions" size={32} solid color={C.blue} />
      </Reveal>

      {/* 3 Argument Type Cards */}
      <div style={{ position: "absolute", left: 110, top: 270, display: "flex", gap: 20 }}>
        {/* A. Positional */}
        <Reveal at={L[1]} dir="up" style={{ position: "relative" as const }}>
          <Card w={545} h={460} ring={C.blue} pad={24}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blue }}>1. POSITIONAL</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, margin: "8px 0" }}>Values matched by position</div>
            <div style={{ fontFamily: MONO, fontSize: 22, background: "#0F2A5C", color: "#DDEBFF", padding: "16px 18px", borderRadius: 16, lineHeight: 1.5, margin: "14px 0" }}>
              {`def student(name, age):\n    ...\nstudent("Chaitanya", 20)`}
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.rose }}>Order matters! ⚠️</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 6 }}>1st arg ➔ name, 2nd arg ➔ age</div>
          </Card>
        </Reveal>

        {/* B. Keyword */}
        <Reveal at={L[5]} dir="up" style={{ position: "relative" as const }}>
          <Card w={545} h={460} ring={C.cyan} pad={24}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.cyan }}>2. KEYWORD</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, margin: "8px 0" }}>Passed using parameter names</div>
            <div style={{ fontFamily: MONO, fontSize: 22, background: "#0F2A5C", color: "#DDEBFF", padding: "16px 18px", borderRadius: 16, lineHeight: 1.5, margin: "14px 0" }}>
              {`# order does NOT matter!\nstudent(age=20, name="Chaitanya")`}
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.green }}>Order independent ✓</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 6 }}>Explicit parameter matching</div>
          </Card>
        </Reveal>

        {/* C. Default */}
        <Reveal at={L[8]} dir="up" style={{ position: "relative" as const }}>
          <Card w={545} h={460} ring={C.violet} pad={24}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.violet }}>3. DEFAULT</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, margin: "8px 0" }}>Fallback value if omitted</div>
            <div style={{ fontFamily: MONO, fontSize: 22, background: "#0F2A5C", color: "#DDEBFF", padding: "16px 18px", borderRadius: 16, lineHeight: 1.5, margin: "14px 0" }}>
              {`def greet(name="Student"):\n    ...\ngreet()  # Hello Student`}
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.violet }}>Safe & flexible 🌟</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 6 }}>Uses default if argument is missing</div>
          </Card>
        </Reveal>
      </div>

      {/* Real world AI applications banner */}
      <Reveal at={L[12]} dir="scale" style={{ left: 110, top: 760 }}>
        <Card w={1700} h={120} ring={C.green} pad={20} style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 44 }}>🤖</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            In <span style={{ color: C.green, fontWeight: 900 }}>AI Applications</span>: Keyword & default arguments configure model parameters, temperature, prompts, and tokens!
          </div>
        </Card>
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="pop" at={L[5]} />
      <Sfx name="pop" at={L[8]} />
      <Sfx name="chime" at={L[12]} vol={0.35} />
    </>
  );
};

/* =========================================================================
   SCENE 6: Local and Global Variables (06)
   ========================================================================= */
export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  return (
    <>
      {H("SCOPE", "Local vs Global Variables", "Variable Scope", C.violet)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Where can your variables be accessed? Variable Scope!" size={32} solid color={C.violet} />
      </Reveal>

      {/* Local vs Global side by side */}
      <div style={{ position: "absolute", left: 110, top: 270, display: "flex", gap: 30 }}>
        <Reveal at={L[2]} dir="left" style={{ position: "relative" as const }}>
          <Card w={835} h={340} ring={C.cyan} pad={24}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.cyan }}>LOCAL VARIABLE 🔒</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, margin: "8px 0" }}>Created INSIDE a function</div>
            <div style={{ fontFamily: MONO, fontSize: 24, background: "#0F2A5C", color: "#DDEBFF", padding: "16px 20px", borderRadius: 16, lineHeight: 1.6 }}>
              {`def show():\n    message = "Hello Python"  # local\n    print(message)`}
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.rose, marginTop: 10 }}>Cannot be accessed outside show() ✗</div>
          </Card>
        </Reveal>

        <Reveal at={L[6]} dir="right" style={{ position: "relative" as const }}>
          <Card w={835} h={340} ring={C.green} pad={24}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.green }}>GLOBAL VARIABLE 🌍</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, margin: "8px 0" }}>Created OUTSIDE functions</div>
            <div style={{ fontFamily: MONO, fontSize: 24, background: "#0F2A5C", color: "#DDEBFF", padding: "16px 20px", borderRadius: 16, lineHeight: 1.6 }}>
              {`name = "Chaitanya"  # global\n\ndef show():\n    print(name)  # accessible everywhere`}
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.green, marginTop: 10 }}>Readable anywhere in the file ✓</div>
          </Card>
        </Reveal>
      </div>

      {/* Global Keyword Alert */}
      <Reveal at={L[9]} dir="up" style={{ left: 110, top: 640 }}>
        <Card w={1700} h={190} ring={C.amber} pad={20} style={{ display: "flex", alignItems: "center", gap: 30 }}>
          <div style={{ width: 68, height: 68, borderRadius: 34, background: C.amber, color: "#fff", fontSize: 36, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>★</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 30, fontWeight: 900, color: C.amber }}>Modifying a Global Variable: The global keyword</div>
            <div style={{ fontFamily: MONO, fontSize: 24, color: C.ink, marginTop: 6 }}>
              def change(): <span style={{ color: C.amber, fontWeight: 900 }}>global count</span>; count = 20
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, marginTop: 6 }}>
              Tells Python to modify the global variable rather than create a local one.
            </div>
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[11]} dir="scale" style={{ left: 110, top: 860 }}>
        <Pill text="💡 Best Practice: Prefer parameters & return over heavy global variables!" size={30} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="pop" at={L[6]} />
      <Sfx name="chime" at={L[9]} vol={0.35} />
    </>
  );
};

/* =========================================================================
   SCENE 7: Returning Multiple Values (07)
   ========================================================================= */
export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  const r1 = L[5];
  const t1: TL[] = [
    T("python multiple_return.py", r1),
    { t: "Total: 30", at: r1 + 30, kind: "ok" },
    { t: "Difference: 10", at: r1 + 45, kind: "ok" },
  ];

  return (
    <>
      {H("MULTIPLE", "Returning Multiple Values", "Multiple Return Values", C.cyan)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Can a single function return more than one value? YES!" size={34} solid color={C.cyan} />
      </Reveal>

      {/* Code Stage: multiple_return.py */}
      <Stage
        at={L[2]}
        out={dur}
        file="multiple_return.py"
        code={[
          'def calculate(a, b):',
          '    total = a + b',
          '    difference = a - b',
          '    return total, difference',
          '',
          'x, y = calculate(20, 10)',
          '',
          'print("Total:", x)',
          'print("Difference:", y)',
        ]}
        typeFrom={L[2] + 8}
        typeTo={L[5] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />

      <Strip
        y={690}
        items={[
          { t: "x: 30", at: L[5] + 30, c: C.blue, sub: "total" },
          { t: "y: 10", at: L[5] + 45, c: C.green, sub: "difference" },
        ]}
      />

      <Seq
        L={L}
        end={dur}
        items={[
          [4, "Unpacking: total ➔ x · difference ➔ y", C.blue],
          [5, "Returns Total: 30 & Difference: 10", C.green],
          [6, "Packed into a Tuple behind the scenes", C.violet],
          [7, "Ideal when a function computes multiple related metrics!", C.cyan],
        ]}
      />

      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="chime" at={L[5]} vol={0.35} />
    </>
  );
};

/* =========================================================================
   SCENE 8: Mini Project: Calculator Using Functions (08)
   ========================================================================= */
export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  const r1 = L[10];
  const t1: TL[] = [
    T("python function_calculator.py", r1),
    { t: "Enter first number: ", at: r1 + 25, kind: "ask", ans: "20", ansAt: r1 + 35 },
    { t: "Enter second number: ", at: r1 + 50, kind: "ask", ans: "10", ansAt: r1 + 60 },
    { t: "1. Addition", at: r1 + 75, kind: "dim" },
    { t: "2. Subtraction", at: r1 + 85, kind: "dim" },
    { t: "3. Multiplication", at: r1 + 95, kind: "dim" },
    { t: "4. Division", at: r1 + 105, kind: "dim" },
    { t: "Enter your choice: ", at: r1 + 115, kind: "ask", ans: "1", ansAt: r1 + 125 },
    { t: "Result: 30.0", at: r1 + 140, kind: "ok" },
    { t: "Enter your choice: 2 ➔ Result: 10.0", at: r1 + 170, kind: "ok" },
    { t: "Enter second number: 0 ➔ Result: Cannot divide by zero", at: r1 + 200, kind: "ok" },
  ];

  return (
    <>
      {H("PROJECT", "Function Calculator", "Mini Project: Calculator", C.green)}

      <Reveal at={L[0]} out={L[2] - 4} dir="scale" style={{ left: 260, top: 260 }}>
        <Card w={1400} h={300} ring={C.green} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 80 }}>🧮</div>
          <div style={{ fontSize: 56, fontWeight: 900 }}>FUNCTION <span style={{ color: C.green }}>CALCULATOR</span></div>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.sub, marginTop: 10 }}>
            Modular Architecture: Separate functions for add, subtract, multiply, and divide!
          </div>
        </Card>
      </Reveal>

      {/* Code stage */}
      <Stage
        at={L[2]}
        out={dur}
        file="function_calculator.py"
        code={[
          'def add(a, b): return a + b',
          'def subtract(a, b): return a - b',
          'def multiply(a, b): return a * b',
          'def divide(a, b):',
          '    if b == 0: return "Cannot divide by zero"',
          '    return a / b',
          '',
          'num1 = float(input("Enter first number: "))',
          'num2 = float(input("Enter second number: "))',
          'choice = input("Enter choice (1-4): ")',
          'if choice == "1": result = add(num1, num2)',
          'elif choice == "2": result = subtract(num1, num2)',
          'elif choice == "3": result = multiply(num1, num2)',
          'elif choice == "4": result = divide(num1, num2)',
          'else: result = "Invalid choice"',
          'print("Result:", result)',
        ]}
        typeFrom={L[2] + 8}
        typeTo={L[9] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />

      <Seq
        L={L}
        end={dur}
        items={[
          [3, "Step 1: def add(a, b)", C.blue],
          [4, "Step 2: def subtract(a, b)", C.cyan],
          [5, "Step 3: def multiply(a, b)", C.violet],
          [6, "Step 4: def divide(a, b) with zero check", C.rose],
          [8, "Step 5: float(input()) for user inputs", C.amber],
          [9, "Step 6: if/elif/else calls correct function", C.green],
          [12, "Zero division safely caught!", C.rose],
          [13, "Modular, clean & reusable architecture! 🚀", C.green],
        ]}
      />

      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="chime" at={L[13]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 9: Common Mistakes (09)
   ========================================================================= */
export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  const mistakes = [
    { t: "Mistake 1", d: "Forgetting Parentheses", sub: "greet ✗ (variable ref) ➔ greet() ✓ (calls function)", at: 1, c: C.rose },
    { t: "Mistake 2", d: "Forgetting the Colon", sub: "def greet() ✗ ➔ def greet(): ✓ (colon required)", at: 3, c: C.amber },
    { t: "Mistake 3", d: "Incorrect Indentation", sub: "All body lines must share consistent 4-space indent", at: 4, c: C.violet },
    { t: "Mistake 4", d: "Forgetting return", sub: "print() only shows output · return passes value back", at: 5, c: C.rose },
    { t: "Mistake 5", d: "Wrong Number of Arguments", sub: "Must pass matching count unless default values exist", at: 6, c: C.blue },
  ];

  return (
    <>
      {H("AVOID", "5 Common Function Mistakes", "Common Mistakes", C.rose)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="5 common traps to avoid when writing functions" size={32} solid color={C.rose} />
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
      <Sfx name="impact" at={L[3]} vol={0.25} />
      <Sfx name="impact" at={L[5]} vol={0.25} />
    </>
  );
};

/* =========================================================================
   SCENE 10: Summary and Homework (10)
   ========================================================================= */
export const C10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  const R = ["def & Calling", "Parameters & Args", "return vs print", "Scope: Local & Global", "Calculator App"];
  const tasks = [
    { t: "Task 1", d: "Greeting Function", h: "Takes name, prints personalized greeting", a: 3, c: C.blue },
    { t: "Task 2", d: "Even or Odd", h: "Takes number, returns 'Even' or 'Odd'", a: 4, c: C.cyan },
    { t: "Task 3", d: "Largest of Three", h: "Takes a, b, c and returns maximum", a: 5, c: C.violet },
    { t: "Task 4", d: "Factorial Function", h: "Takes n and calculates n! product", a: 6, c: C.amber },
    { t: "Task 5", d: "Student Result", h: "Takes marks, returns 'Pass' or 'Fail'", a: 7, c: C.green },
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
        <Pill text="✍️ HOMEWORK — Try these 5 function tasks" size={32} solid color={C.amber} />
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
   SCENE 11: Outro and Next Video (11)
   ========================================================================= */
export const C11: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = Ls(10, dur);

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
          <span style={{ fontSize: 60 }}>⚡</span>You mastered Python Functions!
        </Card>
      </Reveal>

      {/* Next video teaser: Object-Oriented Programming (OOP) */}
      <Reveal at={L[1]} dir="left" style={{ left: 980, top: 220 }}>
        <Card w={830} h={520} ring={C.cyan} style={{ boxShadow: `0 0 ${16 + 20 * pulse(f, 50)}px ${C.cyan}66` }}>
          <div style={{ fontSize: 24, fontWeight: 900, color: C.cyan, letterSpacing: 3 }}>NEXT · VIDEO 9</div>
          <div style={{ fontSize: 52, fontWeight: 900, margin: "10px 0 24px" }}>Python OOP 🏛️</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            {["Classes & Objects", "Constructors (__init__)", "Methods", "Encapsulation"].map((t, i) => (
              <Reveal key={t} at={L[2] + i * 10} dir="scale" style={{ position: "relative" as const }}>
                <Pill text={t} size={30} solid color={[C.blue, C.cyan, C.violet, C.green][i]} />
              </Reveal>
            ))}
          </div>
          <Reveal at={L[2] + 45} dir="up" style={{ position: "relative" as const, marginTop: 24 }}>
            <Pill text="+ Real-world AI project examples" size={26} color={C.sub} />
          </Reveal>
        </Card>
      </Reveal>

      <Reveal at={L[3]} dir="scale" style={{ left: 0, top: 780, width: 1920 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 56, fontWeight: 900, color: C.blue }}>Keep practicing, keep learning! See you in Video 9! 👋</div>
        </div>
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[1]} vol={0.35} />
      <Sfx name="impact" at={L[3]} vol={0.4} />
    </>
  );
};
