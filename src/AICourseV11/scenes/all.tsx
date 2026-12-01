import React from "react";
import { SCENES } from "../script";
import { C, MONO } from "../theme";
import { lineStarts } from "../timing";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { Stage, T } from "../kit";
import { KW, STR, FN, ERR } from "../cond";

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
      {H("VIDEO 11", "Python Exception Handling", "ఎక్సెప్షన్ హ్యాండ్లింగ్ పరిచయం", C.blue)}

      <Reveal at={L[0]} out={L[1] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Python Programming Mastery · Video 11 🐍" size={34} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 10 */}
      <Reveal at={L[1]} out={L[4] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video Recap: Modules, Packages & File Handling 📦" size={32} color={C.cyan} />
      </Reveal>
      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 20 }}>
        {[
          { name: "Built-in Modules", desc: "math, random, sys modules", c: C.blue, at: L[2] },
          { name: "Custom Modules", desc: "Creating .py files & importing", c: C.cyan, at: L[2] + 8 },
          { name: "Python Packages", desc: "Directories with __init__.py", c: C.violet, at: L[2] + 16 },
          { name: "File Handling", desc: "read, write, append & with open()", c: C.green, at: L[3] },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[4] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={405} h={180} pad={20} ring={it.c}>
              <div style={{ fontSize: 28, fontWeight: 900, color: it.c }}>{it.name}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[3] + 10} out={L[4] - 4} dir="scale" style={{ left: 110, top: 560 }}>
        <Card w={1700} h={100} ring={C.green} pad={18} style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 44 }}>🎓</div>
          <div style={{ fontSize: 26, fontWeight: 800 }}>
            Mini-project: <span style={{ color: C.green, fontWeight: 900 }}>Student Information Saver</span> built successfully!
          </div>
        </Card>
      </Reveal>

      {/* Today's Topic: Exception Handling */}
      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 220 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          <Card w={545} h={420} ring={C.rose} pad={28}>
            <div style={{ fontSize: 56 }}>⚠️</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.rose, margin: "14px 0" }}>1. THE PROBLEM</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              User enters text instead of number, or divides by zero. Unhandled programs crash instantly!
            </div>
          </Card>
          <Card w={545} h={420} ring={C.blue} pad={28}>
            <div style={{ fontSize: 56 }}>🛡️</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.blue, margin: "14px 0" }}>2. EXCEPTION HANDLING</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Catch unexpected runtime errors gracefully using <span style={{ color: C.blue, fontWeight: 900 }}>try</span>, <span style={{ color: C.cyan, fontWeight: 900 }}>except</span>, <span style={{ color: C.green, fontWeight: 900 }}>else</span>, and <span style={{ color: C.amber, fontWeight: 900 }}>finally</span>.
            </div>
          </Card>
          <Card w={545} h={420} ring={C.green} pad={28}>
            <div style={{ fontSize: 56 }}>🚀</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.green, margin: "14px 0" }}>3. SAFE APPLICATIONS</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Build crash-proof, production-ready AI pipelines, web apps, and data systems!
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[6]} dir="scale" style={{ left: 400, top: 690 }}>
        <Pill text="Never let your programs crash: Handle errors like a Pro! 🛡️" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[4]} vol={0.4} />
      <Sfx name="pop" at={L[6]} />
    </>
  );
};

/* =========================================================================
   SCENE 2: What are Errors and Exceptions? (02)
   ========================================================================= */
const C02_CODE = [
  "# error_example.py",
  "a = 10",
  "b = 0",
  "",
  "result = a / b",
  "",
  "print(result)",
];

export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  return (
    <>
      {H("02", "What are Errors and Exceptions?", "Errors vs Exceptions తేడా", C.rose)}

      {/* Code Demo (L[2] to L[6]) */}
      <Reveal at={L[2]} out={L[6] - 4} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[2]}
          file="error_example.py"
          code={C02_CODE}
          typeFrom={L[3]}
          typeTo={L[3] + 25}
          hl={[{ line: 4, from: L[4] - 10, to: L[6], color: C.rose }]}
          term={[
            {
              at: L[4],
              lines: [
                T("python error_example.py", L[4]),
                { t: "Traceback (most recent call last):", at: L[4] + 10, kind: "err" },
                { t: '  File "error_example.py", line 5, in <module>', at: L[4] + 14, kind: "err" },
                { t: "    result = a / b", at: L[4] + 18, kind: "err" },
                { t: "ZeroDivisionError: division by zero", at: L[4] + 22, kind: "err" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      <Reveal at={L[5]} out={L[6] - 4} dir="up" style={{ left: 110, top: 700 }}>
        <Pill text="ZeroDivisionError: Dividing by 0 is undefined in math & Python! 💥" size={30} solid color={C.rose} />
      </Reveal>

      {/* Comparison: Syntax Error vs Exception (L[6] onwards) */}
      <Reveal at={L[6]} dir="scale" style={{ left: 110, top: 180 }}>
        <div style={{ display: "flex", gap: 40, width: 1700 }}>
          {/* Syntax Error */}
          <Card w={820} h={520} ring={C.rose} pad={32}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontSize: 44 }}>🚫</div>
              <div>
                <div style={{ fontSize: 36, fontWeight: 900, color: C.rose }}>Syntax Error</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: C.sub }}>Grammar / Rules Violation</div>
              </div>
            </div>
            <div style={{ marginTop: 24, fontSize: 22, color: C.ink, lineHeight: 1.6 }}>
              • Python grammar లేదా language rules తప్పుగా రాసినప్పుడు వస్తుంది.<br />
              • <strong style={{ color: C.rose }}>Program runs BEFORE execution starts!</strong> (Parsing stage)<br />
              • ప్రోగ్రామ్ అసలు మొదలే కాదు.
            </div>
            <div style={{ marginTop: 20, padding: "16px 20px", borderRadius: 16, background: "#0F2A5C", fontFamily: MONO, fontSize: 24, color: "#DDEBFF" }}>
              <span style={{ color: KW }}>if</span> 10 &gt; 5 <span style={{ color: ERR }}># Missing colon!</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: FN }}>print</span>(<span style={{ color: STR }}>"Yes"</span>)<br />
              <span style={{ color: ERR, fontWeight: 800 }}>SyntaxError: expected ':'</span>
            </div>
          </Card>

          {/* Exception */}
          <Card w={820} h={520} ring={C.amber} pad={32}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontSize: 44 }}>⚠️</div>
              <div>
                <div style={{ fontSize: 36, fontWeight: 900, color: C.amber }}>Exception</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: C.sub }}>Runtime Problem During Execution</div>
              </div>
            </div>
            <div style={{ marginTop: 24, fontSize: 22, color: C.ink, lineHeight: 1.6 }}>
              • Code syntax పూర్తిగా సరైనదే అయినప్పటికీ...<br />
              • <strong style={{ color: C.amber }}>Program starts running, but crashes midway!</strong><br />
              • Unexpected data లేదా invalid operations వల్ల వస్తుంది.
            </div>
            <div style={{ marginTop: 20, padding: "16px 20px", borderRadius: 16, background: "#0F2A5C", fontFamily: MONO, fontSize: 24, color: "#DDEBFF" }}>
              a = 10<br />
              b = 0<br />
              <span style={{ color: FN }}>print</span>(a / b) <span style={{ color: ERR }}># Syntax OK, but math fails!</span><br />
              <span style={{ color: ERR, fontWeight: 800 }}>ZeroDivisionError: division by zero</span>
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[11]} dir="up" style={{ left: 360, top: 730 }}>
        <Pill text="Summary: Syntax Error stops before starting; Exception crashes while running! 💡" size={30} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="error" at={L[4]} vol={0.4} />
      <Sfx name="chime" at={L[6]} vol={0.3} />
    </>
  );
};

/* =========================================================================
   SCENE 3: What is Exception Handling? (03)
   ========================================================================= */
export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  return (
    <>
      {H("03", "What is Exception Handling?", "Exception Handling కాన్సెప్ట్", C.cyan)}

      <Reveal at={L[0]} dir="up" style={{ left: 110, top: 170 }}>
        <Pill text="Exception Handling = Graceful Recovery instead of Crashing 🛡️" size={32} solid color={C.cyan} />
      </Reveal>

      <Reveal at={L[1]} dir="scale" style={{ left: 110, top: 250 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          {/* Without Handling */}
          <Card w={820} h={360} ring={C.rose} pad={28}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 40 }}>❌</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: C.rose }}>Without Exception Handling</div>
            </div>
            <div style={{ fontSize: 22, color: C.ink, marginTop: 18, lineHeight: 1.6 }}>
              • User తప్పు డేటా ఎంటర్ చేయగానే Program ఆగిపోతుంది.<br />
              • స్క్రీన్ పై భయంకరమైన Red Traceback Error కనిపిస్తుంది.<br />
              • Real-world mobile app లేదా website అయితే app crash అవుతుంది!<br />
              • Poor User Experience.
            </div>
          </Card>

          {/* With Handling */}
          <Card w={820} h={360} ring={C.green} pad={28}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 40 }}>✅</div>
              <div style={{ fontSize: 32, fontWeight: 900, color: C.green }}>With Exception Handling</div>
            </div>
            <div style={{ fontSize: 22, color: C.ink, marginTop: 18, lineHeight: 1.6 }}>
              • Problem ని catch చేసి program crash అవ్వకుండా కాపాడుతుంది.<br />
              • యూజర్ కి అర్థమయ్యే విధంగా స్పష్టమైన friendly message ఇస్తుంది.<br />
              • ప్రోగ్రామ్ సజావుగా ముందుకు సాగి మిగిలిన పనులు పూర్తి చేస్తుంది.<br />
              • Professional Software Quality.
            </div>
          </Card>
        </div>
      </Reveal>

      {/* The Two Key Heroes: try & except */}
      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 650 }}>
        <div style={{ display: "flex", gap: 40, width: 1700, alignItems: "center", justifyContent: "center" }}>
          <Card w={560} h={170} ring={C.blue} pad={22} style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ fontSize: 56 }}>🧪</div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 900, color: C.blue, fontFamily: MONO }}>try:</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.sub }}>Test the risky code inside</div>
            </div>
          </Card>

          <div style={{ fontSize: 44, fontWeight: 900, color: C.blue }}>➔</div>

          <Card w={560} h={170} ring={C.rose} pad={22} style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <div style={{ fontSize: 56 }}>🛡️</div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 900, color: C.rose, fontFamily: MONO }}>except:</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.sub }}>Catch & handle if error occurs</div>
            </div>
          </Card>
        </div>
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[4]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 4: The try and except Block (04)
   ========================================================================= */
const C04_CODE = [
  "# try_except.py",
  "try:",
  "    a = 10",
  "    b = 0",
  "    result = a / b",
  "    print(result)",
  "except:",
  '    print("Something went wrong")',
  "",
  'print("Program continues smoothly!")',
];

export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  return (
    <>
      {H("04", "The try and except Block", "try మరియు except బ్లాక్స్", C.blue)}

      <Reveal at={L[0]} out={L[2] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="try contains risky code · except handles the failure 🛡️" size={32} solid color={C.blue} />
      </Reveal>

      {/* Code Editor */}
      <Reveal at={L[2]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[2]}
          file="try_except.py"
          code={C04_CODE}
          typeFrom={L[2]}
          typeTo={L[2] + 25}
          hl={[
            { line: 1, from: L[3], to: L[4], color: C.cyan },
            { line: 4, from: L[6], to: L[7], color: C.rose },
            { line: 6, from: L[7], to: L[8], color: C.green },
            { line: 9, from: L[8], to: L[10], color: C.blue },
          ]}
          term={[
            {
              at: L[8],
              lines: [
                T("python try_except.py", L[8]),
                { t: "Something went wrong", at: L[8] + 8, kind: "out" },
                { t: "Program continues smoothly!", at: L[8] + 16, kind: "ok" },
              ],
            },
          ]}
          h={500}
        />
      </Reveal>

      {/* Execution Flow Steps below */}
      <Reveal at={L[5]} dir="up" style={{ left: 110, top: 710 }}>
        <div style={{ display: "flex", gap: 20, width: 1700 }}>
          <Card w={405} h={130} pad={16} ring={C.cyan}>
            <div style={{ fontSize: 20, fontWeight: 900, color: C.cyan }}>STEP 1: Enter try</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 4 }}>Python enters try block and executes lines sequentially.</div>
          </Card>
          <Card w={405} h={130} pad={16} ring={C.rose}>
            <div style={{ fontSize: 20, fontWeight: 900, color: C.rose }}>STEP 2: Exception Raised</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 4 }}>Line 5: 10 / 0 raises ZeroDivisionError!</div>
          </Card>
          <Card w={405} h={130} pad={16} ring={C.green}>
            <div style={{ fontSize: 20, fontWeight: 900, color: C.green }}>STEP 3: Jump to except</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 4 }}>Skips line 6! Immediately jumps to except block.</div>
          </Card>
          <Card w={405} h={130} pad={16} ring={C.blue}>
            <div style={{ fontSize: 20, fontWeight: 900, color: C.blue }}>STEP 4: Program Survives</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 4 }}>Except block handles it; program continues running!</div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[9]} dir="scale" style={{ left: 320, top: 860 }}>
        <Pill text="Pro-Tip: Bare 'except:' catches everything. Prefer Specific Exceptions! 🎯" size={28} solid color={C.violet} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="ting" at={L[6]} />
      <Sfx name="chime" at={L[8]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 5: Handling Specific Exceptions (05)
   ========================================================================= */
const C05_CODE = [
  "# specific_exception.py",
  "try:",
  "    a = 10",
  "    b = 0",
  "    result = a / b",
  "    print(result)",
  "except ZeroDivisionError:",
  '    print("Error: Division by zero is not allowed.")',
];

export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  return (
    <>
      {H("05", "Handling Specific Exceptions", "Specific Exceptions హ్యాండ్లింగ్", C.violet)}

      {/* Grid of Common Built-in Exceptions (L[0] to L[6]) */}
      <Reveal at={L[0]} out={L[6] - 4} dir="scale" style={{ left: 110, top: 170 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, width: 1700 }}>
          {[
            { name: "ZeroDivisionError", desc: "Dividing any number by 0 (e.g. 10 / 0)", icon: "➗", c: C.rose },
            { name: "ValueError", desc: "Invalid value type conversion (e.g. int('abc'))", icon: "🔢", c: C.amber },
            { name: "IndexError", desc: "Accessing index outside list bounds (e.g. arr[10])", icon: "📑", c: C.blue },
            { name: "TypeError", desc: "Incompatible types in operation (e.g. '10' + 5)", icon: "🔤", c: C.violet },
            { name: "FileNotFoundError", desc: "Trying to open file that doesn't exist", icon: "📁", c: C.cyan },
            { name: "KeyError", desc: "Accessing non-existent key in dictionary", icon: "🔑", c: C.green },
          ].map((it, idx) => (
            <Card key={it.name} w={545} h={180} pad={20} ring={it.c}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ fontSize: 32 }}>{it.icon}</div>
                <div style={{ fontSize: 26, fontWeight: 900, color: it.c, fontFamily: MONO }}>{it.name}</div>
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: C.sub, marginTop: 12, lineHeight: 1.4 }}>
                {it.desc}
              </div>
            </Card>
          ))}
        </div>
      </Reveal>

      {/* Live Code Stage (L[6] onwards) */}
      <Reveal at={L[6]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[6]}
          file="specific_exception.py"
          code={C05_CODE}
          typeFrom={L[6]}
          typeTo={L[6] + 25}
          hl={[
            { line: 6, from: L[8], to: L[10], color: C.violet },
            { line: 7, from: L[8], to: L[10], color: C.green },
          ]}
          term={[
            {
              at: L[9],
              lines: [
                T("python specific_exception.py", L[9]),
                { t: "Error: Division by zero is not allowed.", at: L[9] + 10, kind: "ok" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      <Reveal at={L[9]} dir="up" style={{ left: 320, top: 700 }}>
        <Pill text="Specific exceptions make code predictable, robust, and easy to debug! 🎯" size={30} solid color={C.violet} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[6]} vol={0.4} />
      <Sfx name="ting" at={L[9]} />
    </>
  );
};

/* =========================================================================
   SCENE 6: Handling Multiple Exceptions (06)
   ========================================================================= */
const C06_CODE = [
  "# multiple_exceptions.py",
  "try:",
  '    num1 = int(input("Enter first number: "))',
  '    num2 = int(input("Enter second number: "))',
  "    result = num1 / num2",
  '    print("Result:", result)',
  "except ZeroDivisionError:",
  '    print("Error: Cannot divide by zero")',
  "except ValueError:",
  '    print("Error: Please enter a valid integer")',
];

export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  return (
    <>
      {H("06", "Handling Multiple Exceptions", "ఒకే try లో Multiple excepts", C.cyan)}

      <Reveal at={L[0]} out={L[1] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="One try block can have multiple except clauses for different errors! 🛡️" size={32} solid color={C.cyan} />
      </Reveal>

      <Reveal at={L[1]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[1]}
          file="multiple_exceptions.py"
          code={C06_CODE}
          typeFrom={L[1]}
          typeTo={L[1] + 25}
          hl={[
            { line: 6, from: L[7], to: L[8], color: C.rose },
            { line: 8, from: L[8], to: L[9], color: C.amber },
          ]}
          term={[
            {
              at: L[5],
              lines: [
                T("python multiple_exceptions.py", L[5]),
                { t: "Enter first number: ", at: L[6], kind: "ask", ans: "10", ansAt: L[6] + 8 },
                { t: "Enter second number: ", at: L[6] + 16, kind: "ask", ans: "2", ansAt: L[6] + 22 },
                { t: "Result: 5.0", at: L[6] + 30, kind: "ok" },
              ],
            },
            {
              at: L[7],
              lines: [
                T("python multiple_exceptions.py", L[7]),
                { t: "Enter first number: ", at: L[7] + 6, kind: "ask", ans: "10", ansAt: L[7] + 12 },
                { t: "Enter second number: ", at: L[7] + 18, kind: "ask", ans: "0", ansAt: L[7] + 24 },
                { t: "Error: Cannot divide by zero", at: L[7] + 32, kind: "err" },
              ],
            },
            {
              at: L[8],
              lines: [
                T("python multiple_exceptions.py", L[8]),
                { t: "Enter first number: ", at: L[8] + 6, kind: "ask", ans: "hello", ansAt: L[8] + 14 },
                { t: "Error: Please enter a valid integer", at: L[8] + 22, kind: "err" },
              ],
            },
          ]}
          h={500}
        />
      </Reveal>

      {/* 3 Live Tests Cards */}
      <Reveal at={L[5]} dir="up" style={{ left: 110, top: 710 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          <Card w={545} h={130} pad={16} ring={C.green}>
            <div style={{ fontSize: 20, fontWeight: 900, color: C.green }}>TEST 1: Normal Inputs (10, 2)</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 4 }}>No errors occur. Calculates and outputs: 5.0.</div>
          </Card>
          <Card w={545} h={130} pad={16} ring={C.rose}>
            <div style={{ fontSize: 20, fontWeight: 900, color: C.rose }}>TEST 2: Zero Divisor (10, 0)</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 4 }}>ZeroDivisionError caught: "Cannot divide by zero".</div>
          </Card>
          <Card w={545} h={130} pad={16} ring={C.amber}>
            <div style={{ fontSize: 20, fontWeight: 900, color: C.amber }}>TEST 3: Non-Numeric ("hello")</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 4 }}>ValueError caught: "Please enter a valid integer".</div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[10]} dir="scale" style={{ left: 420, top: 860 }}>
        <Pill text="Python executes only the ONE matching except block! 🎯" size={28} solid color={C.cyan} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="ting" at={L[6]} />
      <Sfx name="ting" at={L[7]} />
      <Sfx name="ting" at={L[8]} />
    </>
  );
};

/* =========================================================================
   SCENE 7: The else Block (07)
   ========================================================================= */
const C07_CODE = [
  "# try_else.py",
  "try:",
  '    a = int(input("Enter a: "))',
  '    b = int(input("Enter b: "))',
  "    result = a / b",
  "except ZeroDivisionError:",
  '    print("Cannot divide by zero")',
  "else:",
  '    print("Division successful!")',
  '    print("Result is:", result)',
];

export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  return (
    <>
      {H("07", "The else Block", "The else బ్లాక్", C.green)}

      <Reveal at={L[0]} out={L[2] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="The else block runs ONLY if NO exceptions occur in try! ✨" size={32} solid color={C.green} />
      </Reveal>

      <Reveal at={L[2]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[2]}
          file="try_else.py"
          code={C07_CODE}
          typeFrom={L[2]}
          typeTo={L[2] + 25}
          hl={[
            { line: 7, from: L[5], to: L[9], color: C.green },
            { line: 8, from: L[5], to: L[9], color: C.green },
            { line: 9, from: L[5], to: L[9], color: C.green },
          ]}
          term={[
            {
              at: L[6],
              lines: [
                T("python try_else.py", L[6]),
                { t: "Enter a: ", at: L[7], kind: "ask", ans: "10", ansAt: L[7] + 6 },
                { t: "Enter b: ", at: L[7] + 12, kind: "ask", ans: "2", ansAt: L[7] + 18 },
                { t: "Division successful!", at: L[7] + 26, kind: "ok" },
                { t: "Result is: 5.0", at: L[7] + 32, kind: "ok" },
              ],
            },
            {
              at: L[8],
              lines: [
                T("python try_else.py", L[8]),
                { t: "Enter a: ", at: L[8] + 4, kind: "ask", ans: "10", ansAt: L[8] + 10 },
                { t: "Enter b: ", at: L[8] + 16, kind: "ask", ans: "0", ansAt: L[8] + 22 },
                { t: "Cannot divide by zero", at: L[8] + 30, kind: "err" },
                { t: "(else block was skipped completely!)", at: L[8] + 36, kind: "dim" },
              ],
            },
          ]}
          h={500}
        />
      </Reveal>

      {/* Logic summary card */}
      <Reveal at={L[6]} dir="up" style={{ left: 110, top: 710 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          <Card w={820} h={130} pad={18} ring={C.green}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.green }}>CASE 1: Success (No Error)</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 6 }}>try block finishes without errors ➔ else block executes smoothly!</div>
          </Card>
          <Card w={820} h={130} pad={18} ring={C.rose}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.rose }}>CASE 2: Exception Raised</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 6 }}>try raises error ➔ except handles it ➔ else block is completely SKIPPED!</div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[9]} dir="scale" style={{ left: 340, top: 860 }}>
        <Pill text="Clean Code Rule: Keep risky code in try; put success-only logic in else! 🧼" size={28} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
      <Sfx name="ting" at={L[8]} />
    </>
  );
};

/* =========================================================================
   SCENE 8: The finally Block (08)
   ========================================================================= */
const C08_CODE = [
  "# try_finally.py",
  "try:",
  '    f = open("data.txt", "r")',
  "    content = f.read()",
  "except FileNotFoundError:",
  '    print("File not found")',
  "finally:",
  '    print("Execution completed. Cleanup done.")',
];

export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  return (
    <>
      {H("08", "The finally Block", "The finally బ్లాక్", C.amber)}

      <Reveal at={L[0]} out={L[3] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="The finally block ALWAYS runs — no matter what happens! 🔒" size={32} solid color={C.amber} />
      </Reveal>

      <Reveal at={L[3]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[3]}
          file="try_finally.py"
          code={C08_CODE}
          typeFrom={L[4]}
          typeTo={L[4] + 25}
          hl={[
            { line: 6, from: L[6], to: L[8], color: C.amber },
            { line: 7, from: L[6], to: L[8], color: C.amber },
          ]}
          term={[
            {
              at: L[6],
              lines: [
                T("python try_finally.py", L[6]),
                { t: "File not found", at: L[6] + 8, kind: "err" },
                { t: "Execution completed. Cleanup done.", at: L[6] + 16, kind: "ok" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      {/* 4-Stage Flow Diagram */}
      <Reveal at={L[7]} dir="scale" style={{ left: 110, top: 690 }}>
        <Card w={1700} h={150} pad={20} ring={C.amber} style={{ display: "flex", alignItems: "center", justifyContent: "space-around" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ padding: "10px 24px", borderRadius: 14, background: `${C.blue}22`, border: `3px solid ${C.blue}`, color: C.blue, fontWeight: 900, fontSize: 24 }}>try</div>
            <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>Risky code</div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: C.sub }}>➔</div>
          <div style={{ textAlign: "center" }}>
            <div style={{ padding: "10px 24px", borderRadius: 14, background: `${C.rose}22`, border: `3px solid ${C.rose}`, color: C.rose, fontWeight: 900, fontSize: 24 }}>except / else</div>
            <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>Error OR Success</div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: C.sub }}>➔</div>
          <div style={{ textAlign: "center" }}>
            <div style={{ padding: "10px 28px", borderRadius: 14, background: `${C.amber}22`, border: `4px solid ${C.amber}`, color: C.amber, fontWeight: 900, fontSize: 26, boxShadow: `0 8px 20px ${C.amber}33` }}>finally 🌟</div>
            <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>Always Executed!</div>
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: C.sub }}>➔</div>
          <div style={{ textAlign: "center" }}>
            <div style={{ padding: "10px 24px", borderRadius: 14, background: `${C.green}22`, border: `3px solid ${C.green}`, color: C.green, fontWeight: 900, fontSize: 24 }}>Program Exit</div>
            <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>Smooth continuation</div>
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[8]} dir="scale" style={{ left: 400, top: 860 }}>
        <Pill text="Used for cleanup: closing files, database connections, and memory! 🧹" size={28} solid color={C.amber} />
      </Reveal>

      <Sfx name="pop" at={L[3]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 9: What is the raise Keyword? (09)
   ========================================================================= */
const C09_CODE = [
  "# raise_example.py",
  'age = int(input("Enter your age: "))',
  "",
  "if age < 18:",
  '    raise ValueError("Age must be 18 or above to vote")',
  "else:",
  '    print("You are eligible to vote!")',
];

const C09_TRY_CODE = [
  "# raise_handled.py",
  "try:",
  '    age = int(input("Enter your age: "))',
  "    if age < 18:",
  '        raise ValueError("Age must be 18 or above to vote")',
  '    print("You are eligible to vote!")',
  "except ValueError as error:",
  '    print("Error:", error)',
];

export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  return (
    <>
      {H("09", "What is the raise Keyword?", "The raise కీవర్డ్", C.rose)}

      <Reveal at={L[0]} out={L[2] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="raise lets developers trigger exceptions manually on custom rules! ⚡" size={32} solid color={C.rose} />
      </Reveal>

      {/* Basic raise snippet (L[2] to L[7]) */}
      <Reveal at={L[2]} out={L[7] - 4} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[2]}
          file="raise_example.py"
          code={C09_CODE}
          typeFrom={L[3]}
          typeTo={L[3] + 25}
          hl={[{ line: 4, from: L[5], to: L[7], color: C.rose }]}
          term={[
            {
              at: L[6],
              lines: [
                T("python raise_example.py", L[6]),
                { t: "Enter your age: ", at: L[6] + 6, kind: "ask", ans: "15", ansAt: L[6] + 12 },
                { t: "Traceback (most recent call last):", at: L[6] + 18, kind: "err" },
                { t: "ValueError: Age must be 18 or above to vote", at: L[6] + 24, kind: "err" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      {/* Handling raise with 'as error' (L[7] onwards) */}
      <Reveal at={L[7]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[7]}
          file="raise_handled.py"
          code={C09_TRY_CODE}
          typeFrom={L[7]}
          typeTo={L[7] + 20}
          hl={[
            { line: 4, from: L[8], to: L[10], color: C.rose },
            { line: 6, from: L[9], to: L[10], color: C.cyan },
          ]}
          term={[
            {
              at: L[10],
              lines: [
                T("python raise_handled.py", L[10]),
                { t: "Enter your age: ", at: L[10] + 6, kind: "ask", ans: "15", ansAt: L[10] + 12 },
                { t: "Error: Age must be 18 or above to vote", at: L[10] + 20, kind: "ok" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      <Reveal at={L[9]} dir="up" style={{ left: 330, top: 700 }}>
        <Pill text="'as error' stores the raised message string into the variable 'error' 💡" size={30} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="error" at={L[6]} vol={0.4} />
      <Sfx name="chime" at={L[7]} vol={0.3} />
      <Sfx name="ting" at={L[10]} />
    </>
  );
};

/* =========================================================================
   SCENE 10: Creating Custom Exceptions (10)
   ========================================================================= */
const C10_CODE = [
  "# custom_exception.py",
  "class InvalidAgeError(Exception):",
  "    pass",
  "",
  "try:",
  "    age = 15",
  "    if age < 18:",
  '        raise InvalidAgeError("Age is below 18!")',
  "except InvalidAgeError as error:",
  '    print("Custom Exception caught:", error)',
];

export const C10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  return (
    <>
      {H("10", "Creating Custom Exceptions", "Custom Exceptions తయారీ", C.violet)}

      <Reveal at={L[0]} out={L[1] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="Inherit from Python's Exception class to build custom domain errors! 🏛️" size={32} solid color={C.violet} />
      </Reveal>

      {/* Code Editor */}
      <Reveal at={L[1]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[1]}
          file="custom_exception.py"
          code={C10_CODE}
          typeFrom={L[1]}
          typeTo={L[1] + 25}
          hl={[
            { line: 1, from: L[2], to: L[4], color: C.violet },
            { line: 7, from: L[4], to: L[5], color: C.rose },
            { line: 8, from: L[5], to: L[6], color: C.green },
          ]}
          term={[
            {
              at: L[5],
              lines: [
                T("python custom_exception.py", L[5]),
                { t: "Custom Exception caught: Age is below 18!", at: L[5] + 12, kind: "ok" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      {/* OOP Inheritance Diagram */}
      <Reveal at={L[3]} dir="up" style={{ left: 110, top: 700 }}>
        <Card w={1700} h={130} pad={18} ring={C.violet} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
          <div style={{ padding: "10px 24px", borderRadius: 14, background: "#0F2A5C", color: "#9CC1FF", fontFamily: MONO, fontSize: 24, fontWeight: 900 }}>
            Base Class: Exception
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: C.violet }}>➔ (Inheritance) ➔</div>
          <div style={{ padding: "10px 24px", borderRadius: 14, background: `${C.violet}22`, border: `3px solid ${C.violet}`, color: C.violet, fontFamily: MONO, fontSize: 24, fontWeight: 900 }}>
            Derived Class: InvalidAgeError(Exception)
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[6]} dir="scale" style={{ left: 350, top: 850 }}>
        <Pill text="Extensively used in AI frameworks, enterprise banking, and APIs! 🚀" size={28} solid color={C.cyan} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 11: Mini-Project: Safe Calculator (11)
   ========================================================================= */
const C11_CODE = [
  "# safe_calculator.py",
  "try:",
  '    a = float(input("Enter first number: "))',
  '    b = float(input("Enter second number: "))',
  '    print("1. Add  2. Sub  3. Mul  4. Div")',
  '    choice = input("Enter choice (1-4): ")',
  '    if choice == "1": result = a + b',
  '    elif choice == "2": result = a - b',
  '    elif choice == "3": result = a * b',
  '    elif choice == "4":',
  "        if b == 0: raise ZeroDivisionError",
  "        result = a / b",
  '    else: raise ValueError("Invalid choice!")',
  "except ValueError as ve:",
  '    print("Error: Please enter valid numbers/choice")',
  "except ZeroDivisionError:",
  '    print("Error: Cannot divide by zero!")',
  "else:",
  '    print("Calculation successful! Result:", result)',
  "finally:",
  '    print("Thank you for using Safe Calculator!")',
];

export const C11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  return (
    <>
      {H("11", "Mini-Project: Safe Calculator", "మినీ-ప్రాజెక్ట్: Safe Calculator", C.green)}

      <Reveal at={L[0]} out={L[2] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="Combining try, except, else, and finally in a production-ready CLI! 🧮" size={32} solid color={C.green} />
      </Reveal>

      <Reveal at={L[2]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[2]}
          file="safe_calculator.py"
          code={C11_CODE}
          typeFrom={L[2]}
          typeTo={L[2] + 25}
          hl={[
            { line: 2, from: L[3], to: L[4], color: C.cyan },
            { line: 4, from: L[4], to: L[5], color: C.blue },
            { line: 6, from: L[5], to: L[6], color: C.green },
            { line: 13, from: L[6], to: L[7], color: C.amber },
            { line: 15, from: L[6], to: L[7], color: C.rose },
            { line: 17, from: L[7], to: L[8], color: C.green },
            { line: 19, from: L[7], to: L[8], color: C.cyan },
          ]}
          term={[
            {
              at: L[8],
              lines: [
                T("python safe_calculator.py", L[8]),
                { t: "Enter first number: ", at: L[9], kind: "ask", ans: "20", ansAt: L[9] + 6 },
                { t: "Enter second number: ", at: L[9] + 12, kind: "ask", ans: "10", ansAt: L[9] + 18 },
                { t: "1. Add  2. Sub  3. Mul  4. Div", at: L[9] + 22, kind: "dim" },
                { t: "Enter choice (1-4): ", at: L[9] + 26, kind: "ask", ans: "1", ansAt: L[9] + 30 },
                { t: "Calculation successful! Result: 30.0", at: L[9] + 36, kind: "ok" },
                { t: "Thank you for using Safe Calculator!", at: L[9] + 42, kind: "dim" },
              ],
            },
            {
              at: L[10],
              lines: [
                T("python safe_calculator.py", L[10]),
                { t: "Enter first number: ", at: L[10] + 4, kind: "ask", ans: "20", ansAt: L[10] + 8 },
                { t: "Enter second number: ", at: L[10] + 12, kind: "ask", ans: "0", ansAt: L[10] + 16 },
                { t: "1. Add  2. Sub  3. Mul  4. Div", at: L[10] + 18, kind: "dim" },
                { t: "Enter choice (1-4): ", at: L[10] + 22, kind: "ask", ans: "4", ansAt: L[10] + 26 },
                { t: "Error: Cannot divide by zero!", at: L[10] + 30, kind: "err" },
                { t: "Thank you for using Safe Calculator!", at: L[10] + 34, kind: "dim" },
              ],
            },
            {
              at: L[11],
              lines: [
                T("python safe_calculator.py", L[11]),
                { t: "Enter first number: ", at: L[11] + 4, kind: "ask", ans: "hello", ansAt: L[11] + 10 },
                { t: "Error: Please enter valid numbers/choice", at: L[11] + 16, kind: "err" },
                { t: "Thank you for using Safe Calculator!", at: L[11] + 22, kind: "dim" },
              ],
            },
          ]}
          h={520}
          fs={24}
          lh={36}
        />
      </Reveal>

      {/* Test cases result banner */}
      <Reveal at={L[12]} dir="scale" style={{ left: 340, top: 730 }}>
        <Pill text="Zero Crashes! Any invalid input is handled with polite feedback! 🛡️" size={32} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="ting" at={L[9]} />
      <Sfx name="ting" at={L[10]} />
      <Sfx name="ting" at={L[11]} />
      <Sfx name="chime" at={L[12]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 12: Common Mistakes (12)
   ========================================================================= */
export const C12: React.FC<P> = ({ dur }) => {
  const L = Ls(11, dur);
  return (
    <>
      {H("12", "Common Mistakes to Avoid", "సాధారణంగా చేసే 5 తప్పులు", C.rose)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 170 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, width: 1700 }}>
          {[
            {
              title: "1. except without try",
              wrong: "except:\n    print('Error')",
              right: "try:\n    code()\nexcept:\n    print('Error')",
              desc: "except requires a try block. Writing it standalone is a SyntaxError!",
              at: L[1],
            },
            {
              title: "2. Catching Wrong Type",
              wrong: "except ValueError:\n    # when dividing by 0",
              right: "except ZeroDivisionError:\n    # correct match!",
              desc: "If exception type doesn't match the error, the program still crashes!",
              at: L[2],
            },
            {
              title: "3. Overusing Bare except",
              wrong: "except:\n    pass",
              right: "except SpecificError as e:\n    handle(e)",
              desc: "Bare except silences real bugs and system interrupts. Avoid it!",
              at: L[3],
            },
            {
              title: "4. Missing Indentation",
              wrong: "try:\na = 10",
              right: "try:\n    a = 10",
              desc: "Code inside try, except, else, and finally MUST be indented 4 spaces.",
              at: L[4],
            },
            {
              title: "5. finally Misconception",
              wrong: "# Thinking finally only\n# runs on errors",
              right: "# finally runs ALWAYS,\n# on success & failure!",
              desc: "finally executes every single time, whether error occurs or not.",
              at: L[5],
            },
          ].map((m) => (
            <Reveal key={m.title} at={m.at} dir="up" style={{ position: "relative" as const }}>
              <Card w={545} h={260} pad={20} ring={C.rose}>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.rose }}>{m.title}</div>
                <div style={{ fontSize: 18, color: C.ink, marginTop: 8, lineHeight: 1.4 }}>{m.desc}</div>
                <div style={{ display: "flex", gap: 12, marginTop: 12, fontFamily: MONO, fontSize: 16 }}>
                  <div style={{ flex: 1, padding: 8, borderRadius: 10, background: "#FEE2E2", color: "#991B1B", whiteSpace: "pre-wrap" }}>
                    ❌ {m.wrong}
                  </div>
                  <div style={{ flex: 1, padding: 8, borderRadius: 10, background: "#DCFCE7", color: "#166534", whiteSpace: "pre-wrap" }}>
                    ✅ {m.right}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="ting" at={L[1]} />
      <Sfx name="ting" at={L[3]} />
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
      {H("13", "Summary, Homework & Next Video", "సారాంశం & హోమ్‌వర్క్", C.blue)}

      {/* Summary Recap (L[0] to L[3]) */}
      <Reveal at={L[0]} out={L[3] - 4} dir="scale" style={{ left: 110, top: 170 }}>
        <div style={{ width: 1700 }}>
          <Pill text="🎉 What We Mastered in Video 11:" size={32} solid color={C.blue} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginTop: 24 }}>
            {[
              { t: "Errors vs Exceptions", sub: "Compile time vs Runtime failure", c: C.rose },
              { t: "try & except", sub: "Catching risky operations", c: C.blue },
              { t: "Specific Exceptions", sub: "Targeting exact error classes", c: C.cyan },
              { t: "Multiple excepts", sub: "Handling diverse failure modes", c: C.violet },
              { t: "The else block", sub: "Success-only execution path", c: C.green },
              { t: "The finally block", sub: "Guaranteed cleanup operations", c: C.amber },
              { t: "The raise keyword", sub: "Triggering custom validation rules", c: C.rose },
              { t: "Custom Exceptions", sub: "Building project-specific error classes", c: C.blue },
            ].map((it) => (
              <Card key={it.t} w={405} h={140} pad={18} ring={it.c}>
                <div style={{ fontSize: 22, fontWeight: 900, color: it.c }}>{it.t}</div>
                <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>{it.sub}</div>
              </Card>
            ))}
          </div>
        </div>
      </Reveal>

      {/* 5 Homework Tasks (L[3] to L[10]) */}
      <Reveal at={L[3]} out={L[10] - 4} dir="scale" style={{ left: 110, top: 170 }}>
        <div style={{ width: 1700 }}>
          <Pill text="📝 5 Homework Tasks to Practice in VS Code:" size={32} solid color={C.amber} />
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 20 }}>
            {[
              { no: "Task 1", title: "Safe Division", desc: "Divide two user numbers; handle ZeroDivisionError and ValueError gracefully.", c: C.blue, at: L[4] },
              { no: "Task 2", title: "Age Validator", desc: "If age < 18, raise ValueError('Age must be 18+'). Catch and print error cleanly.", c: C.cyan, at: L[5] },
              { no: "Task 3", title: "List Safe Access", desc: "Given a 5-item list, prompt user for index and handle IndexError safely.", c: C.violet, at: L[6] },
              { no: "Task 4", title: "File Reader with Cleanup", desc: "Open data.txt in try, handle FileNotFoundError, and print closing message in finally.", c: C.green, at: L[7] },
              { no: "Task 5", title: "Custom ATM Exception", desc: "Create InsufficientBalanceError(Exception). Raise if withdrawal > balance!", c: C.rose, at: L[8] },
            ].map((t) => (
              <Reveal key={t.no} at={t.at} dir="left" style={{ position: "relative" as const }}>
                <Card w={1700} h={82} pad={16} ring={t.c} style={{ display: "flex", alignItems: "center", gap: 24 }}>
                  <div style={{ padding: "6px 16px", borderRadius: 10, background: t.c, color: "#fff", fontWeight: 900, fontSize: 20 }}>{t.no}</div>
                  <div style={{ fontSize: 24, fontWeight: 900, color: t.c }}>{t.title}:</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: C.ink }}>{t.desc}</div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Next Video Teaser (L[10] onwards) */}
      <Reveal at={L[10]} dir="scale" style={{ left: 110, top: 220 }}>
        <div style={{ width: 1700 }}>
          <Card w={1700} h={460} ring={C.blue} pad={36} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64 }}>⚡</div>
            <div style={{ fontSize: 44, fontWeight: 900, color: C.blue, marginTop: 12 }}>
              UP NEXT: VIDEO 12
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: C.ink, marginTop: 10 }}>
              Python Iterators, Generators, and Lambda Functions
            </div>
            <div style={{ fontSize: 26, fontWeight: 600, color: C.sub, marginTop: 18, maxWidth: 1200, margin: "18px auto" }}>
              Learn how to process infinite data streams efficiently using <span style={{ color: C.blue, fontWeight: 800 }}>iter()</span>, <span style={{ color: C.cyan, fontWeight: 800 }}>next()</span>, <span style={{ color: C.violet, fontWeight: 800 }}>yield</span> generators, and one-line <span style={{ color: C.green, fontWeight: 800 }}>lambda</span> functions!
            </div>
            <div style={{ marginTop: 24 }}>
              <Pill text="Subscribe & Keep Coding! See you in Video 12! 🚀" size={32} solid color={C.blue} />
            </div>
          </Card>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[0]} vol={0.4} />
      <Sfx name="ting" at={L[4]} />
      <Sfx name="ting" at={L[8]} />
      <Sfx name="chime" at={L[10]} vol={0.5} />
    </>
  );
};
