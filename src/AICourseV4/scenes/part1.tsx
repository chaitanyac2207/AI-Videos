import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import {
  Callout,
  Card,
  LightCodeBox,
  Pill,
  Pop,
  Reveal,
  Sfx,
  StageHeading,
  TermBox,
  TraceTable,
  easeOut,
  prog,
} from "../ui";
import { ConversionJugsViz, CutMarksSliceViz, InputPipelineViz } from "../viz";

/* ==================== P01: Welcome, Outcomes & Video 3 Warm-Up (15 lines) ==================== */
export const P01: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[0].lines, dur);
  const heroScale = easeOut(prog(f, 0, 32));

  const outcomes = [
    "1. Use input() to read user replies & explain why it ALWAYS returns str text",
    "2. Convert between str, int, float with str(), int(), float() & predict ValueError",
    "3. Index & slice strings ([start:end], negative, step) & explain why end is left out",
    "4. Clean text with upper, lower, title, strip, replace, len (strings are immutable!)",
    "5. Join text with '+' & f-strings ({:.1f}, {:,}) in student_card & shop_bill_input",
  ];

  const warmup = [
    { q: "Q1: Draw name-tag picture for a=5, b=a, b=6. Value of a?", a: "A1: Tag a stays on 5 while b moves to 6 -> a is 5!" },
    { q: "Q2: Name the 4 basic types + 1 example each.", a: "A2: int 42 · float 3.14 · str \"Asha\" · bool True" },
    { q: "Q3: What do 17 // 5 and 17 % 5 give?", a: "A3: 17 // 5 = 3 (quotient) · 17 % 5 = 2 (remainder)" },
    { q: "Q4: Why 0.1 + 0.2 != 0.3, and safe fixes?", a: "A4: Binary approx! Display with round(), compare with math.isclose()." },
    { q: "Q5: Difference between '=' and '=='?", a: "A5: '=' attaches name tag · '==' compares and returns True/False." },
  ];

  return (
    <>
      <Sfx name="rise" at={0} vol={0.35} />
      <Sfx name="impact" at={24} vol={0.45} />

      {/* L0-L4: Hero Slide */}
      <Reveal at={0} out={L[5] - 6} dir="scale" style={{ left: 96, top: 190, width: 1728 }}>
        <div style={{ textAlign: "center", transform: `scale(${0.92 + 0.08 * heroScale})` }}>
          <Pill text="MODULE 1 · PYTHON FOUNDATIONS · VIDEO 4 OF 45" size={26} color={C.blue} solid />
          <div style={{ fontSize: 90, fontWeight: 900, lineHeight: 1.06, marginTop: 24, color: C.ink }}>
            <span style={{ color: C.blue }}>TALK TO YOUR PROGRAM</span>
            <br />
            INPUT, CONVERSION &amp; STRINGS
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 32 }}>
            <Pill text="⏱ 35 Minutes" size={27} color={C.violet} />
            <Pill text="🧪 12 Files + Interactive Terminal" size={27} color={C.green} />
            <Pill text="🐍 Python 3.14.6 / 3.13 / 3.12 Tested" size={27} color={C.cyan} />
          </div>
        </div>
      </Reveal>

      {/* L5-L8: 5 Outcomes */}
      <Reveal at={L[5]} out={L[9] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="OUTCOMES"
          title="By the End of Video 4, You Can..."
          te="ఇన్‌పుట్ చదవడం, టైప్ కన్వర్ట్ చేయడం & స్ట్రింగ్స్‌తో క్లీన్‌గా ఫార్మాట్ చేయడం!"
          accent={C.blue}
          right="Light Modern · .venv Ready"
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gap: 16 }}>
          {outcomes.map((o, i) => (
            <Pop key={o} at={i < 1 ? L[5] : i < 3 ? L[6] : i < 4 ? L[7] : L[8]}>
              <Card pad={20} ring={C.blue}>
                <div style={{ fontSize: 25, fontWeight: 700, color: C.ink }}>{o}</div>
              </Card>
            </Pop>
          ))}
        </div>
      </Reveal>

      {/* L9-L14: Video 3 Retrieval Warm-Up */}
      <Reveal at={L[9]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="WARM-UP"
          title="Video 3 Retrieval Quiz (Answer On Paper First)"
          te="ముందు పేపర్ మీద 5 ప్రశ్నలకు జవాబులు రాయండి · ఆపై 1-బై-1 చెక్ చేద్దాం"
          accent={C.violet}
          right="⏸ PAUSE 20s"
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gap: 14 }}>
          {warmup.map((item, idx) => {
            const ansAt = L[10 + idx];
            const showAns = f >= ansAt;
            return (
              <Card key={item.q} pad={18} ring={showAns ? C.green : C.violet} bg={showAns ? C.white : C.surface}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, alignItems: "center" }}>
                  <div style={{ fontSize: 23, fontWeight: 700, color: C.ink }}>{item.q}</div>
                  {showAns ? (
                    <Pop at={ansAt}>
                      <div style={{ padding: "10px 14px", borderRadius: 10, background: C.tintOkBg, color: C.tintOkInk, fontSize: 21, fontWeight: 700 }}>
                        {item.a}
                      </div>
                    </Pop>
                  ) : (
                    <div style={{ padding: "10px 14px", borderRadius: 10, background: C.tintVioletBg, color: C.tintVioletInk, fontSize: 20, fontWeight: 700, textAlign: "center" }}>
                      Think &amp; write from Video 3 memory...
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </Reveal>

      <Sfx name="whoosh" at={L[5]} />
      <Sfx name="whoosh" at={L[9]} />
      <Sfx name="chime" at={L[10]} />
    </>
  );
};

/* ==================== P02: Plain Words — input(), Conversion, Functions vs Methods & Strings (13 lines) ==================== */
export const P02: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[1].lines, dur);

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L4: Function, Argument, input(), Prompt & Big Text Fact */}
      <Reveal at={0} out={L[5] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="PLAIN WORDS"
          title="Functions, input() Prompt & The Biggest Fact of Video 4"
          te="input() యూజర్ డిజిట్స్ టైప్ చేసినా సరే ఎప్పుడూ TEXT (str) మాత్రమే ఇస్తుంది!"
          accent={C.cyan}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
          <Pop at={L[0]}>
            <TermBox
              w={850}
              term="Function · Argument · input() · Prompt"
              meaning="Function = named tool with brackets print('Hi'); Argument = value inside (); input(prompt) asks, waits for Enter, returns reply as str."
              analogy="Kitchen appliance (Function) + ingredient (Argument) + shop assistant writing your reply (input)."
              limit="Shop assistant NEVER checks if your reply makes sense — checking starts in Video 5!"
              example='name = input("Enter your name: ")'
              again="Functions in Video 9; input() throughout projects"
            />
          </Pop>
          <div style={{ display: "grid", gap: 18 }}>
            <Pop at={L[1]}>
              <Card pad={22} ring={C.blue}>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.blue, marginBottom: 10 }}>💬 Program ↔ User Conversation</div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, fontFamily: MONO, fontSize: 19, fontWeight: 700 }}>
                  <div style={{ padding: "12px 16px", background: C.tintInfoBg, borderRadius: 12 }}>Program: &quot;Name?&quot;</div>
                  <div>──▶</div>
                  <div style={{ padding: "12px 16px", background: C.tintOkBg, borderRadius: 12 }}>User: &quot;Asha&quot;</div>
                  <div>──▶</div>
                  <div style={{ padding: "12px 16px", background: C.tintWarnBg, borderRadius: 12 }}>tag: name</div>
                </div>
              </Card>
            </Pop>
            <Pop at={L[3]}>
              <Callout kind="trap" w={850} title='BIG FACT: input() ALWAYS Returns Text (str)'>
                User types <code style={{ fontFamily: MONO }}>10</code> and <code style={{ fontFamily: MONO }}>20</code> → Python gives <code style={{ fontFamily: MONO }}>&quot;10&quot;</code> and <code style={{ fontFamily: MONO }}>&quot;20&quot;</code>. Adding text joins them: <code style={{ fontFamily: MONO }}>&quot;10&quot; + &quot;20&quot; = &quot;1020&quot;</code> (NOT 30)!
              </Callout>
            </Pop>
          </div>
        </div>
      </Reveal>

      {/* L5-L8: Type Conversion + Function vs Method */}
      <Reveal at={L[5]} out={L[9] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="CONVERSION"
          title="Three Conversion Tools & Function vs Method"
          te="క్యాలిక్యులేట్ చేయాలంటే int(), float() వాడాలి · Method అంటే dot తర్వాత రాసే టూల్!"
          accent={C.blue}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728 }}>
          <ConversionJugsViz t={f} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 22 }}>
            <Pop at={L[6]}>
              <Callout kind="trap" w={852} title="What ValueError Means">
                &quot;Type is OK (text), but content cannot convert!&quot; Asking for sweet inside salt bag: <code style={{ fontFamily: MONO }}>int(&quot;twenty&quot;)</code> → <code style={{ fontFamily: MONO }}>ValueError</code>!
              </Callout>
            </Pop>
            <Pop at={L[7]}>
              <Callout kind="idea" w={852} title="Function vs Method (Videos 7, 8, 11)">
                <strong>Function:</strong> <code style={{ fontFamily: MONO }}>len(word)</code> (standalone name + brackets).<br />
                <strong>Method:</strong> <code style={{ fontFamily: MONO }}>word.upper()</code> (tool button attached after a dot).
              </Callout>
            </Pop>
          </div>
        </div>
      </Reveal>

      {/* L9-L12: String Terms Overview + Shop Assistant Analogy Limit */}
      <Reveal at={L[9]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="STRING TERMS"
          title="Strings, Immutability, Whitespace, Escapes & f-Strings"
          te="ఇండెక్స్ 0 నుండి, స్ట్రింగ్ ఇమ్మ్యూటబుల్ (మారదు), \n న్యూ లైన్, # కామెంట్!"
          accent={C.cyan}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <Card h={470} ring={C.blue} pad={22}>
            <div style={{ fontSize: 24, fontWeight: 900, color: C.blue, marginBottom: 12 }}>📘 Strings &amp; Structure</div>
            <div style={{ display: "grid", gap: 11, fontSize: 19, fontWeight: 600 }}>
              <div style={{ padding: 11, background: C.surface, borderRadius: 10 }}>
                <strong>Index (0-based):</strong> House numbers starting at 0 (<code style={{ fontFamily: MONO }}>&quot;PYTHON&quot;[0] = P</code>).
              </div>
              <div style={{ padding: 11, background: C.surface, borderRadius: 10 }}>
                <strong>Slice [start:end]:</strong> Cuts ribbon between two marks; end mark left out!
              </div>
              <div style={{ padding: 11, background: C.tintErrBg, color: C.tintErrInk, borderRadius: 10 }}>
                <strong>Immutable:</strong> Printed page — cannot edit in place (<code style={{ fontFamily: MONO }}>word[0]=&quot;J&quot;</code> fails); methods return NEW strings!
              </div>
              <div style={{ padding: 11, background: C.surface, borderRadius: 10 }}>
                <strong>Code Point:</strong> Each Unicode character/mark brick counted by <code style={{ fontFamily: MONO }}>len()</code>.
              </div>
            </div>
          </Card>

          <Card h={470} ring={C.violet} pad={22}>
            <div style={{ fontSize: 24, fontWeight: 900, color: C.violet, marginBottom: 12 }}>✨ Formatting &amp; Extras</div>
            <div style={{ display: "grid", gap: 11, fontSize: 19, fontWeight: 600 }}>
              <div style={{ padding: 11, background: C.surface, borderRadius: 10 }}>
                <strong>Whitespace:</strong> Spaces, tabs &amp; newlines (<code style={{ fontFamily: MONO }}>&quot;  hi  &quot;</code>).
              </div>
              <div style={{ padding: 11, background: C.surface, borderRadius: 10 }}>
                <strong>Escape &amp; Comment:</strong> <code style={{ fontFamily: MONO }}>\n</code> = newline shorthand · <code style={{ fontFamily: MONO }}># note</code> = ignored by Python.
              </div>
              <div style={{ padding: 11, background: C.tintOkBg, color: C.tintOkInk, borderRadius: 10 }}>
                <strong>Concat + f-string:</strong> Glue text with <code style={{ fontFamily: MONO }}>+</code>, or fill blanks via <code style={{ fontFamily: MONO }}>f&quot;Hi &#123;name&#125;&quot;</code> &amp; <code style={{ fontFamily: MONO }}>&#123;price:.2f&#125;</code>!
              </div>
            </div>
          </Card>
        </div>
        <Reveal at={L[12]} style={{ position: "absolute", left: 96, top: 675, width: 1728 }}>
          <Callout kind="trap" w={1728} title="Analogy Limit (Shop Assistant for input())">
            The assistant politely writes whatever you type, without checking if it makes sense — validation starts with <code style={{ fontFamily: MONO }}>if</code> in <strong>Video 5</strong>!
          </Callout>
        </Reveal>
      </Reveal>

      <Sfx name="pop" at={L[3]} />
      <Sfx name="whoosh" at={L[5]} />
      <Sfx name="whoosh" at={L[9]} />
    </>
  );
};

/* ==================== P03: Two Core Pictures — Pipeline & Slicing Cut Marks (9 lines) ==================== */
export const P03: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[2].lines, dur);

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L1: 5-Box Pipeline */}
      <Reveal at={0} out={L[2] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="PIPELINE"
          title="The 5-Step User-Talking Program Pipeline"
          te="యూజర్ టైప్ చేస్తారు -> input() టెక్స్ట్ -> int/float నంబర్ -> క్యాలిక్యులేట్ -> f-string"
          accent={C.blue}
        />
        <div style={{ position: "absolute", left: 96, top: 220, width: 1728 }}>
          <InputPipelineViz t={f} />
          <div style={{ marginTop: 32 }}>
            <Callout kind="remember" w={1728} title="Keep This Pipeline Picture Forever">
              Almost every real CLI, form, or data-entry workflow follows these exact 5 steps in order!
            </Callout>
          </div>
        </div>
      </Reveal>

      {/* L2-L8: Position Indexes + Cut Marks Picture + 10s Predict */}
      <Reveal at={L[2]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="CUT MARKS"
          title="Why Slicing Leaves Out the End Index (Cut-Mark Trick!)"
          te="అక్షరాల మధ్యలో 0 నుండి 6 కట్ మార్క్స్ — word[2:5] అంటే 2 వద్ద కట్, 5 వద్ద ఆగడం!"
          accent={C.blue}
          right={f >= L[8] ? "⏸ PAUSE 10s · PREDICT" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "1060px 1fr", gap: 24, alignItems: "start" }}>
          <CutMarksSliceViz showCuts={f >= L[4]} />
          <div style={{ display: "grid", gap: 18 }}>
            <Pop at={L[4]}>
              <Callout kind="idea" w={644} title="Two Rules Made Crystal Clear">
                1. <strong>Cut BETWEEN letters</strong> (<code style={{ fontFamily: MONO }}>0..6</code>): cutting at <code style={{ fontFamily: MONO }}>2</code> &amp; <code style={{ fontFamily: MONO }}>5</code> keeps <code style={{ fontFamily: MONO }}>THO</code>.<br />
                2. <strong>Length kept</strong> = <code style={{ fontFamily: MONO }}>end - start</code> (<code style={{ fontFamily: MONO }}>5 - 2 = 3</code>!).
              </Callout>
            </Pop>
            {f >= L[8] && (
              <Pop at={L[8]}>
                <Callout kind="predict" w={644} title="⏸ PAUSE 10s — Predict Using Cut Marks">
                  For <code style={{ fontFamily: MONO }}>word = &quot;PYTHON&quot;</code>, what is <code style={{ fontFamily: MONO }}>word[1:4]</code>?<br />
                  Check: cut <code style={{ fontFamily: MONO }}>1</code> to <code style={{ fontFamily: MONO }}>4</code> → <code style={{ fontFamily: MONO }}>4 - 1 = 3</code> chars → <strong>&quot;YTH&quot;</strong>!
                </Callout>
              </Pop>
            )}
          </div>
        </div>
      </Reveal>

      <Sfx name="whoosh" at={L[2]} />
      <Sfx name="pop" at={L[4]} />
      <Sfx name="chime" at={L[8]} />
    </>
  );
};

/* ==================== P04: Live Lab 1 — user_input.py, '1020' Text Trap & EOFError (12 lines) ==================== */
export const P04: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[3].lines, dur);

  const tableBRows = [
    ['"10" + "20"', "str and str", '"1020" (joined!)'],
    ["10 + 20", "int and int", "30"],
    ['int("10") + int("20")', "int and int (after conversion)", "30"],
    ['"10" * 3', "str times int", '"101010"'],
    ['"ab" * 3', "str times int", '"ababab"'],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L6: user_input.py + Ctrl+C + Trace */}
      <Reveal at={0} out={L[7] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="LIVE LAB 1A"
          title="user_input.py — Waiting for Input, Ctrl+C & <class 'str'>"
          te="టైప్ చేసేటప్పుడు టెర్మినల్ జూమ్ చేయండి · ఏమీ టైప్ చేయకుంటే ప్రోగ్రామ్ వెయిట్ చేస్తుంది!"
          accent={C.blue}
          right={f >= L[2] && f < L[3] ? "⏸ PAUSE 8s" : "🔍 Zoom Terminal"}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "0.98fr 1.02fr", gap: 26 }}>
          <LightCodeBox
            file="video-04-input-strings/user_input.py"
            badge="2x Typed · Interactive"
            w={830}
            fs={18}
            lines={[
              'name = input("Enter your name: ")',
              'city = input("Enter your city: ")',
              "",
              'print("Name:", name)',
              'print("City:", city)',
              "print(type(name))",
            ]}
            activeLine={f >= L[3] ? 6 : 1}
            terminal={
              f >= L[3]
                ? [
                    "Enter your name: Asha",
                    "Enter your city: Vijayawada",
                    "Name: Asha",
                    "City: Vijayawada",
                    "<class 'str'>",
                  ]
                : ["⏸ PAUSE 8s: Program waits for typing — what will type(name) print?"]
            }
          />
          <div style={{ display: "grid", gap: 16 }}>
            <Pop at={L[4]}>
              <Callout kind="idea" w={860} title="Looks Frozen? Press Ctrl+C Any Time">
                When Python hits <code style={{ fontFamily: MONO }}>input()</code>, it stops and waits for your Enter! Press <code style={{ fontFamily: MONO }}>Ctrl+C</code> in terminal to stop anytime.
              </Callout>
            </Pop>
            {f >= L[5] && (
              <Pop at={L[5]}>
                <TraceTable
                  title="6-Step Trace (Prompts & Tags)"
                  headers={["Line", "What Python Does", "Tag Created", "Screen"]}
                  rows={[
                    [1, "Shows prompt & waits for Enter", 'name -> "Asha"', "Enter your name: Asha"],
                    [2, "Shows city prompt & reads reply", 'city -> "Vijayawada"', "Enter your city: Vijayawada"],
                    ["4–5", "Prints name and city", "unchanged", "Name: Asha | City: Vijayawada"],
                    [6, "Inspects type of name", "unchanged", "<class 'str'>"],
                  ]}
                  w={860}
                  fs={16}
                />
              </Pop>
            )}
          </div>
        </div>
      </Reveal>

      {/* L7-L11: add_text_numbers.py ('1020') + Table B + EOFError */}
      <Reveal at={L[7]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="LIVE LAB 1B"
          title='The Famous Text Trap ("10" + "20" = "1020") & EOFError'
          te="రెండూ టెక్స్ట్ కాబట్టి '+' వాటిని కూడదు, గ్లూ లా అతికిస్తుంది!"
          accent={C.amber}
          right={f >= L[8] && f < L[9] ? "⏸ PAUSE 10s" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 26 }}>
          <LightCodeBox
            file="add_text_numbers.py"
            badge="Famous Trap"
            w={770}
            fs={17.5}
            lines={[
              'a = input("Enter first number: ")',
              'b = input("Enter second number: ")',
              "",
              "print(a + b)",
              "print(type(a))",
            ]}
            activeLine={4}
            terminal={
              f >= L[11]
                ? [
                    "Enter your name: Traceback (most recent call last):",
                    '  File "user_input.py", line 1, in <module>',
                    "EOFError: EOF when reading a line",
                  ]
                : f >= L[9]
                  ? ["Enter first number: 10", "Enter second number: 20", "1020", "<class 'str'>"]
                  : ["⏸ PAUSE 10s: If I type 10 and 20, what prints? 30 or else?"]
            }
            termHeader={f >= L[11] ? "EOFError (When No Input Arrives)" : "TERMINAL — REAL OUTPUT"}
          />
          <Pop at={L[10]}>
            <TraceTable
              title="Table B — The Text Trap Comparison"
              headers={["Code", "Types", "Result"]}
              rows={tableBRows}
              activeRow={0}
              w={930}
              fs={18}
            />
          </Pop>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[3]} />
      <Sfx name="whoosh" at={L[7]} />
      <Sfx name="impact" at={L[9]} />
    </>
  );
};

/* ==================== P05: Live Lab 2 — Type Conversion, Cutting Decimals & ValueError (12 lines) ==================== */
export const P05: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[4].lines, dur);

  const convRows = [
    [5, "x = int(a)", 'Text "20" -> whole 20', "20  (int)"],
    [6, "y = float(b)", 'Text "92.5" -> decimal 92.5', "92.5  (float)"],
    [7, "z = str(c)", 'Number 100 -> text "100"', '"100"  (str)'],
    [13, "int(20.9)", "Cuts off decimals (NO rounding!)", "20"],
    [14, "int(-20.9)", "Cuts decimals toward zero", "-20"],
    [15, "float(7)", "Whole int 7 becomes float 7.0", "7.0"],
    [16, 'int(float("20.5"))', "Text -> float 20.5 -> int 20 (SAFE!)", "20"],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L5: type_conversion.py */}
      <Reveal at={0} out={L[6] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="LIVE LAB 2A"
          title="type_conversion.py — int() Cuts Decimals (No Rounding!)"
          te="int(20.9) = 20 · int(-20.9) = -20 · సేఫ్ పద్ధతి: int(float('20.5'))"
          accent={C.cyan}
          right={f >= L[2] && f < L[3] ? "⏸ PAUSE 20s" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "0.78fr 1.22fr", gap: 24 }}>
          <LightCodeBox
            file="type_conversion.py"
            badge="Executed 3.12–3.14"
            w={650}
            fs={16}
            lines={[
              'a = "20"; b = "92.5"; c = 100',
              "x = int(a); y = float(b); z = str(c)",
              "print(x, type(x))",
              "print(y, type(y)); print(z, type(z))",
              "print(int(20.9))",
              "print(int(-20.9))",
              "print(float(7))",
              'print(int(float("20.5")))',
            ]}
            activeLine={f >= L[5] ? 8 : 5}
            terminal={
              f >= L[3]
                ? ["20 <class 'int'>  |  92.5 <class 'float'>  |  100 <class 'str'>", "20", "-20", "7.0", "20"]
                : ["⏸ PAUSE 20s: Predict last 4 lines (especially 20.9 & -20.9)!"]
            }
          />
          <Pop at={L[4]}>
            <TraceTable
              title="Conversion Trace (Notice Lines 13, 14 & 16)"
              headers={["Line", "Code", "Plain Words", "Result"]}
              rows={convRows}
              activeRow={f >= L[5] ? 6 : 3}
              w={1040}
              fs={16.5}
            />
          </Pop>
        </div>
      </Reveal>

      {/* L6-L11: add_numbers.py, add_decimals.py & Break It 1A / 1B (ValueError) */}
      <Reveal at={L[6]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="BREAK IT 1"
          title="add_numbers.py, add_decimals.py & ValueError Traps"
          te="int('twenty') మరియు int('20.5') రెండూ ValueError ఇస్తాయి!"
          accent={C.rose}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
          <Pop at={L[6]}>
            <LightCodeBox
              file="add_numbers.py & add_decimals.py"
              badge="Real Runs ✓"
              w={850}
              fs={17}
              lines={[
                'a = int(input("Enter first number: "))',
                'b = int(input("Enter second number: "))',
                'print("Total:", a + b)   # 10 + 20 -> 30',
                "",
                "# For decimals: float(input(...))",
                "# 10.5 + 20.5 -> Total: 31.0",
              ]}
              activeLine={1}
              terminal={["Enter first number: 10", "Enter second number: 20", "Total: 30  (and add_decimals: 31.0)"]}
            />
          </Pop>
          <Pop at={L[8]}>
            <LightCodeBox
              file="Planned Mistake 1A & 1B"
              badge="ValueError"
              w={850}
              fs={16.5}
              lines={[
                "# Typing 'twenty' OR '20.5' into int(input(...)):",
              ]}
              terminal={[
                "Enter first number: 10  |  Enter second number: twenty",
                "ValueError: invalid literal for int() with base 10: 'twenty'",
                "",
                "Enter first number: 10  |  Enter second number: 20.5",
                "ValueError: invalid literal for int() with base 10: '20.5'",
              ]}
            />
          </Pop>
        </div>
        <Reveal at={L[11]} style={{ position: "absolute", left: 96, top: 685, width: 1728 }}>
          <Callout kind="check" w={1728} title="[FIX] Whole vs Decimal Input">
            <code style={{ fontFamily: MONO }}>int()</code> rejects decimal strings like <code style={{ fontFamily: MONO }}>&quot;20.5&quot;</code>! Use <code style={{ fontFamily: MONO }}>float()</code> (or <code style={{ fontFamily: MONO }}>int(float())</code>) when decimals may be typed; validation &amp; friendly handling start in <strong>Video 5</strong> &amp; <strong>Video 10</strong>!
          </Callout>
        </Reveal>
      </Reveal>

      <Sfx name="chime" at={L[3]} />
      <Sfx name="whoosh" at={L[6]} />
      <Sfx name="impact" at={L[8]} />
    </>
  );
};

/* ==================== P06: Live Lab 3 — Indexing, Slicing, Methods & Immutability (12 lines) ==================== */
export const P06: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[5].lines, dur);

  const sliceTrace = [
    ["word[0] / [1] / [-1]", "First, second & last char", "P, Y, N"],
    ["word[0:3] / [:3]", "Cut marks 0 to 3 (start defaults 0)", "PYT"],
    ["word[2:5] / [3:]", "Cut 2 to 5 / cut 3 to end", "THO  |  HON"],
    ["word[::-1] / word[::2]", "Step -1 reverses / step 2 skips", "NOHTYP  |  PTO"],
    ["len(word)", "Count chars (last index = len - 1)", "6"],
  ];

  const methodTrace = [
    ["repr(text)", "Shows quotes + 2 spaces each side", "'  hello python  '"],
    ["text.upper() / lower()", "All CAPS / all lowercase", "'  HELLO PYTHON  '"],
    ["text.title()", "Capitalizes 1st letter of each word", "'  Hello Python  '"],
    ["text.strip()", "Removes leading & trailing spaces!", "'hello python'"],
    ['text.replace("python","AI")', "Replaces substring with new text", "'  hello AI  '"],
    ["len(text) / len(text.strip())", "16 chars (includes spaces) -> 12", "16 -> 12"],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L3: strings_lab.py */}
      <Reveal at={0} out={L[4] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="LIVE LAB 3A"
          title='strings_lab.py — Indexing, Slices & Step [::-1]'
          te="స్లైసింగ్ కట్ మార్క్స్‌తో [0:3], [2:5], రివర్స్ [::-1], స్టెప్ [::2]!"
          accent={C.cyan}
          right={f >= L[1] && f < L[2] ? "⏸ PAUSE 20s" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "0.78fr 1.22fr", gap: 24 }}>
          <LightCodeBox
            file="strings_lab.py"
            badge='word = "PYTHON"'
            w={650}
            fs={16.5}
            lines={[
              'word = "PYTHON"',
              "print(word[0], word[1], word[-1])",
              "print(word[0:3], word[2:5])",
              "print(word[:3], word[3:])",
              "print(word[::-1], word[::2])",
              "print(len(word))",
            ]}
            activeLine={5}
            terminal={
              f >= L[2]
                ? ["P Y N", "PYT THO", "PYT HON", "NOHTYP PTO", "6"]
                : ["⏸ PAUSE 20s: Predict slices [:3], [3:], [::-1], [::2]!"]
            }
          />
          <TraceTable
            title='Slicing Trace ("PYTHON")'
            headers={["Expression", "How to Work It Out", "Result"]}
            rows={sliceTrace}
            activeRow={3}
            w={1040}
            fs={18}
          />
        </div>
      </Reveal>

      {/* L4-L7: string_methods.py + string_extras.py */}
      <Reveal at={L[4]} out={L[8] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="LIVE LAB 3B"
          title="string_methods.py — Cleaning User Input with .strip() & .title()"
          te="రియల్ యూజర్ ఇన్‌పుట్‌లోని ఎక్స్‌ట్రా స్పేస్ తీసేయడానికి .strip() బంగారం లాంటిది!"
          accent={C.cyan}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728 }}>
          <TraceTable
            title='string_methods.py (text = "  hello python  ") — repr() Shows Hidden Spaces'
            headers={["Code", "What It Does", "Real Output Shown"]}
            rows={methodTrace}
            activeRow={3}
            w={1728}
            fs={18}
          />
          <Reveal at={L[7]} style={{ position: "relative", marginTop: 16 }}>
            <Callout kind="idea" w={1728} title="Bonus Extra (string_extras.py)">
              <code style={{ fontFamily: MONO }}>clean.split()</code> → <code style={{ fontFamily: MONO }}>[&apos;hello&apos;, &apos;python&apos;]</code> · <code style={{ fontFamily: MONO }}>&quot;-&quot;.join([...])</code> → <code style={{ fontFamily: MONO }}>&apos;AI-Engineer-Course&apos;</code> · <code style={{ fontFamily: MONO }}>count(&apos;l&apos;)=2</code> · <code style={{ fontFamily: MONO }}>find(&apos;python&apos;)=6</code>, <code style={{ fontFamily: MONO }}>find(&apos;java&apos;)=-1</code>!
            </Callout>
          </Reveal>
        </div>
      </Reveal>

      {/* L8-L11: Break It 2 (err_immutable.py) + immutable_methods.py */}
      <Reveal at={L[8]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="BREAK IT 2"
          title="Strings Are Immutable — Save Method Results With a Tag!"
          te="స్ట్రింగ్‌ను నేరుగా మార్చలేం (TypeError) · text.upper() రిజల్ట్ మళ్ళీ సేవ్ చేయాలి!"
          accent={C.rose}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
          <LightCodeBox
            file="err_immutable.py"
            badge="Planned Mistake 2"
            w={850}
            fs={17.5}
            lines={['word = "PYTHON"', 'word[0] = "J"   # <-- fails in place!']}
            activeLine={2}
            terminal={[
              '  File "err_immutable.py", line 2, in <module>',
              '    word[0] = "J"',
              "TypeError: 'str' object does not support item assignment",
            ]}
          />
          <Pop at={L[10]}>
            <LightCodeBox
              file="immutable_methods.py"
              badge="[FIX] Save Result"
              w={850}
              fs={17.5}
              lines={[
                'text = "hello"',
                "text.upper()          # creates HELLO, thrown away!",
                "print(text)           # still prints: hello",
                "",
                "text = text.upper()   # [FIX] attach tag to new string!",
                "print(text)           # prints: HELLO",
              ]}
              activeLine={5}
              terminal={["hello", "HELLO"]}
            />
          </Pop>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[2]} />
      <Sfx name="whoosh" at={L[4]} />
      <Sfx name="impact" at={L[8]} />
      <Sfx name="chime" at={L[11]} />
    </>
  );
};
