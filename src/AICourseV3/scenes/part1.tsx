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
import { NameTagMemoryViz, TypesGalleryViz } from "../viz";

/* ==================== K01: Welcome, Video Card, Outcomes & Video 2 Warm-Up (15 lines) ==================== */
export const K01: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[0].lines, dur);
  const heroScale = easeOut(prog(f, 0, 32));

  const outcomes = [
    "1. Explain variables as name tags attached to values ('=' means attach, NOT equal)",
    "2. Recognise the 4 basic types (int, float, str, bool) & inspect with type()",
    "3. Pick valid snake_case variable names & explain why invalid ones fail",
    "4. Hand-trace arithmetic precedence, -7 // 2, -7 % 3 & why 0.1 + 0.2 != 0.3",
    "5. Use comparison & logic operators (==, and, or, not) + build 2 calculators",
  ];

  const warmup = [
    { q: "Q1: Name the 3 VS Code pieces + what each does.", a: "A1: VS Code edits · Extension connects · Python interpreter runs code." },
    { q: "Q2: Command to show current folder & step up 1 folder?", a: "A2: 'pwd' prints current folder · 'cd ..' steps up 1 parent folder." },
    { q: "Q3: Why make each project's .venv from Python 3.14?", a: "A3: Locks the project to our chosen 3.14 regardless of other installs." },
    { q: "Q4: What does ModuleNotFoundError usually mean?", a: "A4: Package isn't installed in THIS Python, or another Python ran it." },
    { q: "Q5: Which line of an error traceback do you read first?", a: "A5: The LAST (bottom) line first!" },
  ];

  return (
    <>
      <Sfx name="rise" at={0} vol={0.35} />
      <Sfx name="impact" at={24} vol={0.45} />

      {/* L0-L4: Hero + Video Card Overview */}
      <Reveal at={0} out={L[5] - 6} dir="scale" style={{ left: 96, top: 190, width: 1728 }}>
        <div style={{ textAlign: "center", transform: `scale(${0.92 + 0.08 * heroScale})` }}>
          <Pill text="MODULE 1 · PYTHON FOUNDATIONS · VIDEO 3 OF 45" size={26} color={C.blue} solid />
          <div style={{ fontSize: 92, fontWeight: 900, lineHeight: 1.06, marginTop: 24, color: C.ink }}>
            <span style={{ color: C.blue }}>YOUR FIRST REAL PYTHON</span>
            <br />
            VARIABLES, DATA TYPES &amp; OPERATORS
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 32 }}>
            <Pill text="⏱ 35 Minutes" size={27} color={C.violet} />
            <Pill text="🧪 8 Real Labs + 8 Error Demos" size={27} color={C.green} />
            <Pill text="🐍 Python 3.14.6 / 3.13 / 3.12 Tested" size={27} color={C.cyan} />
          </div>
        </div>
      </Reveal>

      {/* L5-L8: 5 Outcomes */}
      <Reveal at={L[5]} out={L[9] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="OUTCOMES"
          title="By the End of Video 3, You Can..."
          te="వేరియబుల్స్ (స్టోరేజ్), డేటా టైప్స్, మరియు ఆపరేటర్స్‌తో 2 కాలిక్యులేటర్స్!"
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

      {/* L9-L14: Video 2 Retrieval Warm-Up */}
      <Reveal at={L[9]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="WARM-UP"
          title="Video 2 Retrieval Quiz (Answer On Paper First)"
          te="ముందు పేపర్ మీద 5 ప్రశ్నలకు జవాబులు రాయండి · ఆపై 1-బై-1 ఆన్సర్స్ చెక్ చేద్దాం"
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
                      Think &amp; write from Video 2 memory...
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

/* ==================== K02: Plain Words — Variables, 4 Types, Naming Rules & Operators (16 lines) ==================== */
export const K02: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[1].lines, dur);

  const namingRows = [
    ["total_marks", "✓ Valid (snake_case)", "Lowercase + underscore (PEP 8 style)"],
    ["Score", "✓ Valid (Case-sensitive!)", "Score & score are TWO different names"],
    ["_temp", "✓ Valid", "Underscores allowed anywhere"],
    ["2nd_place", "✕ INVALID", "Cannot START with a digit!"],
    ["my name", "✕ INVALID", "No spaces allowed inside variable names"],
    ["my-score", "✕ INVALID", "Hyphen '-' reads as subtraction (my minus score)!"],
    ["class", "✕ INVALID", "Reserved keyword (35 keywords + 4 soft keywords)"],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L3: Variable, Value, Assignment (= vs ==) & Analogy Limit */}
      <Reveal at={0} out={L[4] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="CONCEPT 1"
          title="Variables Are Name Tags Attached to Values"
          te="'=' అంటే equal కాదు, వాల్యూకు నేమ్ ట్యాగ్ అంటించు (Attach) అని అర్థం!"
          accent={C.cyan}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
          <Pop at={L[0]}>
            <TermBox
              w={850}
              term="Variable + Value + Assignment (=)"
              meaning="A variable is a name tag attached to an actual value (250, 'Asha', True) via '='."
              analogy="Sticky name tag 'price' slapped onto item 250 ('=' = attach, NOT equals!)."
              limit="In Video 1 we pictured a box — a Name Tag is better because 2 tags can share 1 value and tags can move!"
              example="price = 250    # Attach tag 'price' -> 250"
              again="Every single video in this course"
            />
          </Pop>
          <div style={{ display: "grid", gap: 20 }}>
            <Pop at={L[1]}>
              <Card pad={26} ring={C.amber} bg={C.white}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 28, padding: "18px 0" }}>
                  <div style={{ padding: "18px 34px", background: C.tintWarnBg, border: `3px solid ${C.amber}`, borderRadius: 14, fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.tintWarnInk }}>
                    🏷️ price
                  </div>
                  <div style={{ fontSize: 42, fontWeight: 900, color: C.blue }}>──▶</div>
                  <div style={{ padding: "18px 40px", background: C.tintInfoBg, border: `3px solid ${C.blue}`, borderRadius: 18, fontFamily: MONO, fontSize: 42, fontWeight: 900, color: C.blue }}>
                    250
                  </div>
                </div>
              </Card>
            </Pop>
            <Pop at={L[2]}>
              <Callout kind="remember" w={850} title="Single '=' vs Double '=='">
                Single <code style={{ fontFamily: MONO }}>=</code> attaches a tag (<code style={{ fontFamily: MONO }}>score = 90</code>). Later we meet <code style={{ fontFamily: MONO }}>==</code> to ask <em>&quot;Are these equal?&quot;</em>
              </Callout>
            </Pop>
            <Pop at={L[3]}>
              <Callout kind="trap" w={850} title="Analogy Limit (Box vs Name Tag)">
                A name tag can move to another value, and two tags can point to the same value — a rigid box picture hides that!
              </Callout>
            </Pop>
          </div>
        </div>
      </Reveal>

      {/* L4-L8: 4 Basic Data Types */}
      <Reveal at={L[4]} out={L[9] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="DATA TYPES"
          title="Four Basic Data Types & type() Inspection Tool"
          te="ప్రతీ వాల్యూకు ఒక టైప్ ఉంటుంది — షుగర్ & సాల్ట్ జార్ లేబుల్ లాగా!"
          accent={C.blue}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728 }}>
          <TypesGalleryViz t={f} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 24 }}>
            <Pop at={L[4]}>
              <Callout kind="idea" w={852} title="Why Types Decide What You Can Do">
                Just like kitchen labels (sugar vs salt): you can multiply two numbers, but multiplying <code style={{ fontFamily: MONO }}>&quot;Asha&quot; * &quot;Ravi&quot;</code> makes no sense!
              </Callout>
            </Pop>
            <Pop at={L[8]}>
              <Callout kind="check" w={852} title="Notice 4 vs 4.0 & type()">
                <code style={{ fontFamily: MONO }}>4</code> is <code style={{ fontFamily: MONO }}>int</code>, while <code style={{ fontFamily: MONO }}>4.0</code> (has a decimal dot!) is <code style={{ fontFamily: MONO }}>float</code>. Built-in <code style={{ fontFamily: MONO }}>type(value)</code> reveals any type!
              </Callout>
            </Pop>
          </div>
        </div>
      </Reveal>

      {/* L9-L13: Variable Naming Rules + Keywords */}
      <Reveal at={L[9]} out={L[14] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="NAMING"
          title="Valid vs Invalid Variable Names & 35 Keywords"
          te="లెటర్స్, డిజిట్స్, అండర్‌స్కోర్ మాత్రమే · snake_case స్టైల్ వాడండి"
          accent={C.cyan}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728 }}>
          <TraceTable
            title="Python Variable Naming Rules Check"
            headers={["Candidate Name", "Verdict", "Exact Reason"]}
            rows={namingRows}
            activeRow={f >= L[12] ? 6 : f >= L[10] ? 3 : 0}
            w={1728}
            fs={19}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginTop: 18 }}>
            <Pop at={L[12]}>
              <Callout kind="trap" w={852} title="Reserved Keywords (35 + 4 Soft)">
                Python keeps <strong>35 reserved keywords</strong> (e.g. <code style={{ fontFamily: MONO }}>class, if, for</code>) plus <strong>4 soft keywords</strong> (<code style={{ fontFamily: MONO }}>_, case, match, type</code>) [E]. Never use reserved words as names!
              </Callout>
            </Pop>
            <Pop at={L[13]}>
              <Callout kind="check" w={852} title="Case-Sensitive + PEP 8 snake_case [K]">
                <code style={{ fontFamily: MONO }}>Score</code> ≠ <code style={{ fontFamily: MONO }}>score</code>. Python convention: lowercase words joined by underscores → <code style={{ fontFamily: MONO }}>total_marks</code>.
              </Callout>
            </Pop>
          </div>
        </div>
      </Reveal>

      {/* L14-L15: 3 Operator Families + Term Boxes */}
      <Reveal at={L[14]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="OPERATORS"
          title="Operator, Operand, Expression & Three Operator Families"
          te="ఆపరేటర్ (క్యాలిక్యులేటర్ బటన్), ఆపరాండ్ (నంబర్స్), ఎక్స్‌ప్రెషన్ (సమ్)"
          accent={C.blue}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
          <Pop at={L[14]}>
            <Card h={330} ring={C.blue} pad={22}>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.blue, marginBottom: 12 }}>🧮 Arithmetic (Calculate)</div>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.ink, padding: 14, background: C.codeBg, borderRadius: 12, textAlign: "center" }}>
                + &nbsp;- &nbsp;* &nbsp;/ &nbsp;// &nbsp;% &nbsp;**
              </div>
              <div style={{ fontSize: 20, marginTop: 14, fontWeight: 600, color: C.sub }}>
                Add, subtract, multiply, float divide, floor divide, remainder, power!
              </div>
            </Card>
          </Pop>
          <Pop at={L[15]}>
            <Card h={330} ring={C.green} pad={22}>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.green, marginBottom: 12 }}>❓ Comparison (True/False)</div>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.ink, padding: 14, background: C.codeBg, borderRadius: 12, textAlign: "center" }}>
                == &nbsp;!= &nbsp;&gt; &nbsp;&lt; &nbsp;&gt;= &nbsp;&lt;=
              </div>
              <div style={{ fontSize: 20, marginTop: 14, fontWeight: 600, color: C.sub }}>
                Asks questions whose answer is strictly <code style={{ fontFamily: MONO }}>True</code> or <code style={{ fontFamily: MONO }}>False</code>.
              </div>
            </Card>
          </Pop>
          <Pop at={L[15]}>
            <Card h={330} ring={C.violet} pad={22}>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.violet, marginBottom: 12 }}>🔗 Logical (Combine)</div>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.ink, padding: 14, background: C.codeBg, borderRadius: 12, textAlign: "center" }}>
                and &nbsp;&nbsp; or &nbsp;&nbsp; not
              </div>
              <div style={{ fontSize: 20, marginTop: 14, fontWeight: 600, color: C.sub }}>
                Combines or flips True/False answers for multi-rule checks.
              </div>
            </Card>
          </Pop>
        </div>
        <div style={{ position: "absolute", left: 96, top: 550, width: 1728 }}>
          <Callout kind="idea" w={1728} title="Term Box Trio: Operator · Operand · Expression">
            In <code style={{ fontFamily: MONO }}>17 + 5</code>: <code style={{ fontFamily: MONO }}>+</code> is the <strong>Operator</strong> (calculator button), <code style={{ fontFamily: MONO }}>17</code> and <code style={{ fontFamily: MONO }}>5</code> are <strong>Operands</strong> (pressed numbers), and <code style={{ fontFamily: MONO }}>2 + 3 * 4</code> is an <strong>Expression</strong> (code producing a value: <code style={{ fontFamily: MONO }}>14</code>!).
          </Callout>
        </div>
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="whoosh" at={L[4]} />
      <Sfx name="whoosh" at={L[9]} />
      <Sfx name="whoosh" at={L[14]} />
    </>
  );
};

/* ==================== K03: Memory Picture (a = 5; b = a; b = 6) + Table A Preview (7 lines) ==================== */
export const K03: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[2].lines, dur);

  const memStep = f >= L[3] ? 3 : f >= L[2] ? 2 : 1;

  const tableARows = [
    [1, "a = 5", "a -> 5", "-"],
    [2, "b = a", "a -> 5, b -> 5 (same value!)", "-"],
    [3, "b = 6", "a -> 5, b -> 6", "-"],
    [4, 'print("a is", a)', "unchanged", "a is 5"],
    [5, 'print("b is", b)', "unchanged", "b is 6"],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L4: Interactive Memory Picture */}
      <Reveal at={0} out={L[5] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="MEMORY"
          title="The Name-Tag Memory Picture (Used All Course!)"
          te="b = a అంటే వాల్యూ కాపీ కాదు — రెండో ట్యాగ్ కూడా అదే 5 కి అంటుకుంటుంది!"
          accent={C.blue}
          right={f >= L[4] ? "⏸ PAUSE 10s · PREDICT" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 28 }}>
          <div style={{ display: "grid", gap: 18 }}>
            <LightCodeBox
              file="variables_reassign.py"
              badge="Step-by-step"
              w={740}
              lines={["a = 5", "b = a", "b = 6"]}
              activeLine={memStep}
              fs={24}
            />
            {f >= L[4] ? (
              <Pop at={L[4]}>
                <Callout kind="predict" w={740} title="⏸ PAUSE 10s — Guess Before Lab 1">
                  After these 3 lines execute, what is the value of <code style={{ fontFamily: MONO }}>a</code>? Is <code style={{ fontFamily: MONO }}>a</code> <strong>5</strong> or <strong>6</strong>?
                </Callout>
              </Pop>
            ) : (
              <Callout kind="idea" w={740} title="Watch the Tags Move">
                <code style={{ fontFamily: MONO }}>b = a</code> means &quot;stick tag b on the SAME value tag a points to&quot; — moving b to 6 leaves a untouched!
              </Callout>
            )}
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start" }}>
            <NameTagMemoryViz step={memStep} />
          </div>
        </div>
      </Reveal>

      {/* L5-L6: Table A + Video 7 Teaser */}
      <Reveal at={L[5]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="TABLE A"
          title="Trace Table A: Name Tags in variables_reassign.py"
          te="లైన్ 3 తర్వాత కూడా 'a' 5 మీదే ఉంటుంది — Video 7 లిస్ట్స్‌లో ఇది చాలా కీలకం!"
          accent={C.blue}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728 }}>
          <TraceTable
            title="Table A — Name Tags in variables_reassign.py (Real Verified Run)"
            headers={["Line", "Code", "Name Tags Afterwards", "Output"]}
            rows={tableARows}
            activeRow={2}
            w={1728}
            fs={20}
          />
          <Reveal at={L[6]} style={{ position: "relative", marginTop: 22 }}>
            <Callout kind="remember" w={1728} title="Why This Picture Saves You in Video 7 (Lists)">
              For simple numbers, moving tag <code style={{ fontFamily: MONO }}>b</code> doesn&apos;t alter <code style={{ fontFamily: MONO }}>a</code>. Later in <strong>Video 7</strong>, two tags sharing a mutable list will surprise anyone who forgets this name-tag rule!
            </Callout>
          </Reveal>
        </div>
      </Reveal>

      <Sfx name="click" at={L[1]} />
      <Sfx name="click" at={L[2]} />
      <Sfx name="click" at={L[3]} />
      <Sfx name="chime" at={L[4]} />
      <Sfx name="whoosh" at={L[5]} />
    </>
  );
};

/* ==================== K04: Live Lab 1 — Basics, Reassign, Break It & Naming Errors (16 lines) ==================== */
export const K04: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[3].lines, dur);

  const traceRows = [
    ["1–3", "price = 250; print; type", "price -> 250", "250  |  <class 'int'>"],
    ["5–7", "price = 249.5; print; type", "price -> 249.5 (moved!)", "249.5  |  <class 'float'>"],
    ["9–11", 'name = "Asha"; print; type', 'name -> "Asha"', "Asha  |  <class 'str'>"],
    ["13–15", "is_student = True; print; type", "is_student -> True", "True  |  <class 'bool'>"],
  ];

  const invalidErrors = [
    { file: "err_invalid_1.py", code: "2fast = 1", err: "SyntaxError: invalid decimal literal (digit first!)" },
    { file: "err_invalid_2.py", code: "my-score = 5", err: "SyntaxError: cannot assign to expression ('my minus score')" },
    { file: "err_invalid_3.py", code: "class = 3", err: "SyntaxError: invalid syntax (reserved keyword!)" },
    { file: "err_invalid_4.py", code: "my score = 5", err: "SyntaxError: invalid syntax (space inside name!)" },
    { file: "err_case.py", code: "Score = 90; print(score)", err: "NameError: name 'score' is not defined. Did you mean: 'Score'?" },
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L7: variables_basics.py + Predict + Trace */}
      <Reveal at={0} out={L[8] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="LIVE LAB 1"
          title="variables_basics.py — Dynamic Typing & type()"
          te="2x స్పీడ్‌తో టైప్ చేయండి (పేస్ట్ వద్దు!) · ఒకే పేరు వేరే టైప్ వాల్యూకి మూవ్ అవుతుంది"
          accent={C.blue}
          right="⌨️ 2x Typing · Never Paste"
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "0.98fr 1.02fr", gap: 26 }}>
          <LightCodeBox
            file="video-03-variables/variables_basics.py"
            badge="2x Typed Live"
            w={830}
            fs={17}
            lines={[
              "price = 250",
              "print(price)",
              "print(type(price))",
              "",
              "price = 249.5",
              "print(price)",
              "print(type(price))",
              "",
              'name = "Asha"',
              "print(name); print(type(name))",
              "is_student = True",
              "print(is_student); print(type(is_student))",
            ]}
            activeLine={f >= L[4] ? 5 : 3}
            terminal={
              f >= L[4]
                ? [
                    "$ .venv/bin/python variables_basics.py",
                    "250   -> <class 'int'>",
                    "249.5 -> <class 'float'>",
                    "Asha  -> <class 'str'>",
                    "True  -> <class 'bool'>",
                  ]
                : ["⏸ PAUSE 8s (after typing lines 1–3): What will type(price) print?"]
            }
          />
          <div style={{ display: "grid", gap: 16 }}>
            <Pop at={L[6]}>
              <Callout kind="idea" w={860} title="Dynamic Typing [K] + [E]">
                In Python the same tag <code style={{ fontFamily: MONO }}>price</code> moved from <code style={{ fontFamily: MONO }}>250</code> (<code style={{ fontFamily: MONO }}>int</code>) to <code style={{ fontFamily: MONO }}>249.5</code> (<code style={{ fontFamily: MONO }}>float</code>). Always track what type a name points to right now!
              </Callout>
            </Pop>
            {f >= L[7] && (
              <Pop at={L[7]}>
                <TraceTable
                  title="9-Step Condensed Trace (variables_basics.py)"
                  headers={["Lines", "What Python Does", "Tags Now", "Real Output"]}
                  rows={traceRows}
                  w={860}
                  fs={16}
                />
              </Pop>
            )}
          </div>
        </div>
      </Reveal>

      {/* L8-L11: variables_reassign.py + Break It 1 (err_name_typo.py) */}
      <Reveal at={L[8]} out={L[12] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="BREAK IT 1"
          title="Live Reassignment Proof & NameError Spelling Typo"
          te="b = 6 మార్చినా 'a' 5 గానే ఉంది · టైపో వస్తే చివరి లైన్‌లో Python క్లూ చూస్తుంది!"
          accent={C.rose}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          <Pop at={L[8]}>
            <LightCodeBox
              file="variables_reassign.py"
              badge="Prediction Verified ✓"
              w={850}
              lines={["a = 5", "b = a", "b = 6", 'print("a is", a)', 'print("b is", b)']}
              activeLine={4}
              terminal={["$ .venv/bin/python variables_reassign.py", "a is 5", "b is 6"]}
            />
          </Pop>
          <Pop at={L[10]}>
            <LightCodeBox
              file="err_name_typo.py"
              badge="Planned Mistake 1"
              w={850}
              lines={["price = 250", "print(pirce)   # <-- typo!"]}
              activeLine={2}
              terminal={[
                "Traceback (most recent call last):",
                '  File "err_name_typo.py", line 2, in <module>',
                "    print(pirce)",
                "          ^^^^^",
                "NameError: name 'pirce' is not defined. Did you mean: 'price'?",
              ]}
            />
          </Pop>
        </div>
        <Reveal at={L[11]} style={{ position: "absolute", left: 96, top: 690, width: 1728 }}>
          <Callout kind="check" w={1728} title="Read Bottom Line First + [FIX]">
            <code style={{ fontFamily: MONO }}>NameError</code> nearly always means a typo or using a variable before creating it. Fix spelling to <code style={{ fontFamily: MONO }}>price</code> and re-run cleanly!
          </Callout>
        </Reveal>
      </Reveal>

      {/* L12-L15: 5 Live Naming & Case Error Demos */}
      <Reveal at={L[12]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="5 NAME ERRORS"
          title="Live Runs: Five Invalid Name & Case Errors (Last Line First!)"
          te="డిజిట్ ఫస్ట్, హైఫన్, కీవర్డ్, స్పేస్, మరియు క్యాపిటల్ లెటర్ తప్పుల రియల్ ఎర్రర్స్"
          accent={C.rose}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gap: 12 }}>
          {invalidErrors.map((item, idx) => (
            <Pop key={item.file} at={idx < 1 ? L[12] : idx < 2 ? L[13] : idx < 4 ? L[14] : L[15]}>
              <Card pad={16} ring={C.rose}>
                <div style={{ display: "grid", gridTemplateColumns: "210px 300px 1fr", gap: 18, alignItems: "center" }}>
                  <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 800, color: C.blue }}>{item.file}</div>
                  <div style={{ fontFamily: MONO, fontSize: 19, fontWeight: 700, padding: "6px 12px", background: C.codeBg, borderRadius: 8 }}>{item.code}</div>
                  <div style={{ fontFamily: MONO, fontSize: 18, fontWeight: 700, color: C.rose }}>{item.err}</div>
                </div>
              </Card>
            </Pop>
          ))}
        </div>
        <Reveal at={L[15]} style={{ position: "absolute", left: 96, top: 575, width: 1728 }}>
          <Callout kind="remember" w={1728} title="Version Note [E]">
            Tested identical across Python <code style={{ fontFamily: MONO }}>3.12, 3.13, 3.14</code> — exact SyntaxError wording can differ slightly on older/newer Python releases, yet it always points to the exact line &amp; spot!
          </Callout>
        </Reveal>
      </Reveal>

      <Sfx name="chime" at={L[4]} />
      <Sfx name="whoosh" at={L[8]} />
      <Sfx name="impact" at={L[10]} />
      <Sfx name="whoosh" at={L[12]} />
    </>
  );
};

/* ==================== K05: Live Lab 2A — Arithmetic Operators & 10/2 vs 10//2 (8 lines) ==================== */
export const K05: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[4].lines, dur);

  const traceRows = [
    ["+", "Add", "17 + 5", "22"],
    ["-", "Subtract", "17 - 5", "12"],
    ["*", "Multiply", "17 * 5", "85"],
    ["/", "Divide (ALWAYS returns float!)", "17 / 5", "3.4  (10 / 2 -> 5.0 float)"],
    ["//", "Floor divide (round DOWN)", "17 // 5", "3    (10 // 2 -> 5 int)"],
    ["%", "Modulo (remainder after division)", "17 - 5 * 3", "2    (check: 5*3 + 2 = 17)"],
    ["**", "Power (exponent)", "17 to power 5", "1419857"],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L3: arithmetic.py + Predict + Real Output */}
      <Reveal at={0} out={L[4] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="LIVE LAB 2A"
          title="arithmetic.py — All Seven Arithmetic Operators"
          te="'/' ఎప్పుడూ ఫ్లోట్ (5.0) ఇస్తుంది · '//' ఫ్లోర్ డివిజన్ పూర్ణ సంఖ్య (5) ఇస్తుంది!"
          accent={C.blue}
          right={f >= L[1] && f < L[2] ? "⏸ PAUSE 10s" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
          <LightCodeBox
            file="video-03-variables/arithmetic.py"
            badge="Executed on 3.12 / 3.13 / 3.14"
            w={850}
            fs={17}
            lines={[
              "a = 17; b = 5",
              'print("a + b  =", a + b)',
              'print("a - b  =", a - b)',
              'print("a * b  =", a * b)',
              'print("a / b  =", a / b)',
              'print("a // b =", a // b)',
              'print("a % b  =", a % b)',
              'print("a ** b =", a ** b)',
              "print(type(10 / 2), 10 / 2)",
              "print(type(10 // 2), 10 // 2)",
            ]}
            activeLine={f >= L[3] ? 9 : 5}
          />
          <div style={{ display: "grid", gap: 16 }}>
            {f < L[2] ? (
              <Callout kind="predict" w={850} title="⏸ PAUSE 10s — Predict First">
                Before running <code style={{ fontFamily: MONO }}>a = 17, b = 5</code>:<br />
                1) Will <code style={{ fontFamily: MONO }}>a / b</code> print <strong>3</strong> or <strong>3.4</strong>?<br />
                2) What will <code style={{ fontFamily: MONO }}>a // b</code> print?
              </Callout>
            ) : (
              <LightCodeBox
                file="TERMINAL OUTPUT"
                badge="Exact Results"
                w={850}
                fs={17}
                lines={[]}
                terminal={[
                  "a + b  = 22",
                  "a - b  = 12",
                  "a * b  = 85",
                  "a / b  = 3.4",
                  "a // b = 3",
                  "a % b  = 2",
                  "a ** b = 1419857",
                  "<class 'float'> 5.0",
                  "<class 'int'>   5",
                ]}
              />
            )}
          </div>
        </div>
      </Reveal>

      {/* L4-L7: 7-Row Trace Table + 5*3+2 Check */}
      <Reveal at={L[4]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="TRACE 2A"
          title="Arithmetic Operator Trace Table & Remainder Check"
          te="17 // 5 = 3 మరియు 17 % 5 = 2 — చెక్: 5 * 3 + 2 = 17!"
          accent={C.cyan}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728 }}>
          <TraceTable
            title="All 7 Arithmetic Operators (Verified Output)"
            headers={["Operator", "Plain Meaning", "Python Works Out", "Result & Note"]}
            rows={traceRows}
            activeRow={f >= L[5] ? 5 : 3}
            w={1728}
            fs={18}
          />
          <Reveal at={L[6]} style={{ position: "relative", marginTop: 18 }}>
            <Callout kind="check" w={1728} title="Handy Check for // (Full Boxes) & % (Leftover Sweets)">
              <code style={{ fontFamily: MONO }}>divisor * quotient + remainder = dividend</code> → <code style={{ fontFamily: MONO }}>5 * 3 + 2 = 17</code>! And single slash <code style={{ fontFamily: MONO }}>/</code> ALWAYS gives a <code style={{ fontFamily: MONO }}>float</code> (<code style={{ fontFamily: MONO }}>10 / 2 → 5.0</code>).
            </Callout>
          </Reveal>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[2]} />
      <Sfx name="whoosh" at={L[4]} />
    </>
  );
};

/* ==================== K06: Live Lab 2B — Precedence, Negative // & %, Float Trap & DivZero (12 lines) ==================== */
export const K06: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[5].lines, dur);

  const precRows = [
    ["2 + 3 * 4", "Multiply first: 3 * 4 = 12, then 2 + 12", "14"],
    ["(2 + 3) * 4", "Brackets first: 5, then 5 * 4", "20"],
    ["10 - 4 - 3", "Same level, L-to-R: 6 - 3", "3"],
    ["2 ** 3 ** 2", "Power groups RIGHT to LEFT: 3**2 = 9, 2**9", "512 (NOT 64!)"],
    ["-2 ** 2", "Power binds tighter than '-': -(2**2)", "-4  (vs (-2)**2 = 4)"],
    ["-7 // 2 & -7 % 3", "Round DOWN (-3.5 -> -4); -7 = 3*(-3) + 2", "-4  and  2"],
    ["2 ** 100", "Python ints have NO overflow size limit [K]/[E]", "1267650600228229401496703205376"],
  ];

  const floatRows = [
    ["0.1 + 0.2", "0.30000000000000004", "Stored as approximate binary fractions"],
    ["0.1 + 0.2 == 0.3", "False", "Stored values differ slightly — NEVER ==!"],
    ["round(0.1 + 0.2, 2) == 0.3", "True", "Rounded to 2 places for display/match"],
    ["math.isclose(0.1 + 0.2, 0.3)", "True", "Recommended safe comparison tool"],
    ["36.6 * 9 / 5 + 32 -> round", "97.88000000000001 -> 97.88", "Same binary float effect in formula"],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L6: precedence.py + Order + Surprises */}
      <Reveal at={0} out={L[7] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="PRECEDENCE"
          title="Operator Order, Power R-to-L, Unary Minus & Negative //"
          te="ముందు బ్రాకెట్స్ → పవర్ (** కుడి నుండి ఎడమకు!) → మైనస్ → * / // % → + -"
          accent={C.amber}
          right={f >= L[1] && f < L[2] ? "⏸ PAUSE 20s" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728 }}>
          <TraceTable
            title="precedence.py — Step-by-Step Evaluation Order"
            headers={["Expression", "How Python Evaluates It (Verified)", "Exact Output"]}
            rows={precRows}
            activeRow={f >= L[6] ? 5 : f >= L[5] ? 4 : f >= L[4] ? 3 : -1}
            w={1728}
            fs={17}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 16 }}>
            <Pop at={L[3]}>
              <Callout kind="remember" w={853} title="Order Ladder [S] + [E]">
                <strong>1.</strong> Brackets <code style={{ fontFamily: MONO }}>()</code> → <strong>2.</strong> <code style={{ fontFamily: MONO }}>**</code> (R-to-L!) → <strong>3.</strong> Unary <code style={{ fontFamily: MONO }}>-x</code> → <strong>4.</strong> <code style={{ fontFamily: MONO }}>* / // %</code> → <strong>5.</strong> <code style={{ fontFamily: MONO }}>+ -</code>.
              </Callout>
            </Pop>
            <Pop at={L[6]}>
              <Callout kind="idea" w={853} title="Real Code Habit: Use Brackets!">
                Brackets cost zero runtime overhead and make your intention crystal clear to humans and computers!
              </Callout>
            </Pop>
          </div>
        </div>
      </Reveal>

      {/* L7-L10: float_trap.py + Table B */}
      <Reveal at={L[7]} out={L[11] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="FLOAT TRAP"
          title="Why 0.1 + 0.2 Is Not Exactly 0.3 (Table B)"
          te="ఇది Python బగ్ కాదు — 1/3 లాగే బైనరీ ఫ్రాక్షన్స్‌లో 0.1 సరిగ్గా పట్టదు!"
          accent={C.amber}
          right={f >= L[7] && f < L[8] ? "⏸ PAUSE 10s" : "docs.python.org [S]"}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728 }}>
          <TraceTable
            title="Table B — The Decimal Trap in float_trap.py (27 Nov 2026)"
            headers={["Expression", "Real Output", "Why & What To Do"]}
            rows={floatRows}
            activeRow={f >= L[10] ? 3 : 0}
            w={1728}
            fs={18}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, marginTop: 16 }}>
            <Pop at={L[9]}>
              <Callout kind="trap" w={853} title="Binary Fractions (Hardware Rule) [S]">
                Every language using hardware floats sees <code style={{ fontFamily: MONO }}>0.30000000000000004</code> (just like <code style={{ fontFamily: MONO }}>1/3 = 0.333...</code> never terminates).
              </Callout>
            </Pop>
            <Pop at={L[10]}>
              <Callout kind="check" w={853} title="3 Safe Fixes">
                Use <code style={{ fontFamily: MONO }}>round(x, 2)</code> to display, <code style={{ fontFamily: MONO }}>math.isclose()</code> to compare, and Python&apos;s <code style={{ fontFamily: MONO }}>decimal</code> module later for exact money!
              </Callout>
            </Pop>
          </div>
        </div>
      </Reveal>

      {/* L11: Break It 2 — err_divzero.py */}
      <Reveal at={L[11]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="BREAK IT 2"
          title="Planned Mistake 2: Dividing by Zero (ZeroDivisionError)"
          te="సున్నాతో భాగించడం సాధ్యం కాదు — Video 5 లో 'if' చెక్‌తో ఆపడం నేర్చుకుంటాం!"
          accent={C.rose}
        />
        <div style={{ position: "absolute", left: 96, top: 195, width: 1728, display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 28 }}>
          <LightCodeBox
            file="err_divzero.py"
            badge="Planned Mistake 2"
            w={880}
            lines={["print(5 / 0)"]}
            activeLine={1}
            terminal={[
              "Traceback (most recent call last):",
              '  File "err_divzero.py", line 1, in <module>',
              "    print(5 / 0)",
              "          ~~^~~",
              "ZeroDivisionError: division by zero",
            ]}
          />
          <Callout kind="check" w={820} title="Fix & Next Step">
            Read the bottom line first: <code style={{ fontFamily: MONO }}>ZeroDivisionError</code>! The carets (<code style={{ fontFamily: MONO }}>~~^~~</code>) point straight at <code style={{ fontFamily: MONO }}>5 / 0</code>. Never divide by an unchecked variable — in <strong>Video 5</strong> we guard with <code style={{ fontFamily: MONO }}>if</code>!
          </Callout>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[2]} />
      <Sfx name="whoosh" at={L[7]} />
      <Sfx name="impact" at={L[11]} />
    </>
  );
};
