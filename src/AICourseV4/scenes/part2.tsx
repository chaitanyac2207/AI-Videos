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
  TraceTable,
} from "../ui";

/* ==================== P07: Live Lab 4 — Concatenation, f-Strings & TypeError (9 lines) ==================== */
export const P07: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[6].lines, dur);

  const fmtRows = [
    ["{percent:.1f}", "Float rounded to 1 decimal place", "72.5"],
    ["{1234567:,}", "Thousands commas (NOT Indian lakhs!)", "1,234,567"],
    ["{name:>10}  |  {name:<10}", "Right / Left align in width 10", "[      Asha] | [Asha      ]"],
    ["{age:^7}", "Centred in width 7", "[  19   ]"],
    ['\\n  |  sep=""  |  end="..."', "New line | no sep | stay on line", "Line 1\\nLine 2 | Rs250 | Loading...done"],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L5: concat_fstring.py & Format Specifier Table */}
      <Reveal at={0} out={L[6] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="LIVE LAB 4"
          title="concat_fstring.py — Joining Text, f-Strings & Format Codes"
          te="f-స్ట్రింగ్స్‌లో నంబర్లూ ఆటోమేటిక్‌గా కన్వర్ట్ అవుతాయి · {:,} వేల కామాలు పెడుతుంది!"
          accent={C.blue}
          right={f >= L[1] && f < L[2] ? "⏸ PAUSE 10s" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 24 }}>
          <LightCodeBox
            file="concat_fstring.py"
            badge="Executed 3.12–3.14"
            w={820}
            fs={15.5}
            lines={[
              'name = "Asha"; age = 19; percent = 72.456',
              'print("Name: " + name)',
              'print("Age: " + str(age))',
              'print(f"{name} is {age} years old and scored {percent:.1f}%")',
              'print(f"Total fees: Rs {1234567:,}")',
              'print(f"[{name:>10}] [{name:<10}] [{age:^7}]")',
              'print("ab" * 3); print("Line 1\\nLine 2")',
              'print("Rs", 250, sep="")',
              'print("Loading", end="..."); print("done")',
            ]}
            activeLine={f >= L[4] ? 8 : 4}
            terminal={
              f >= L[2]
                ? [
                    "Asha is 19 years old and scored 72.5%",
                    "Total fees: Rs 1,234,567   |   ababab",
                    "Rs250   |   Loading...done",
                  ]
                : ["⏸ PAUSE 10s: Spot the f-strings & predict Line 5!"]
            }
          />
          <Pop at={L[2]}>
            <TraceTable
              title="Format Specifiers & print() Options"
              headers={["Code", "Meaning", "Shown Output"]}
              rows={fmtRows}
              activeRow={f >= L[5] ? 1 : 0}
              w={880}
              fs={16}
            />
          </Pop>
        </div>
      </Reveal>

      {/* L6-L8: Break It 3 (err_concat.py) */}
      <Reveal at={L[6]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="BREAK IT 3"
          title='Planned Mistake 3: Text + Number Without str() ("Age: " + 19)'
          te="టెక్స్ట్ ప్లస్ నంబర్ పనిచేయదు (TypeError) · str(age) లేదా f-string వాడండి!"
          accent={C.rose}
        />
        <div style={{ position: "absolute", left: 96, top: 195, width: 1728, display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 28 }}>
          <LightCodeBox
            file="err_concat.py"
            badge="Planned Mistake 3"
            w={880}
            lines={["age = 19", 'print("Age: " + age)   # <-- str + int!']}
            activeLine={2}
            terminal={[
              "Traceback (most recent call last):",
              '  File "err_concat.py", line 2, in <module>',
              '    print("Age: " + age)',
              "          ~~~~~~~~^~~~~",
              'TypeError: can only concatenate str (not "int") to str',
            ]}
          />
          <Callout kind="check" w={820} title="[FIX] Two Clean Solutions">
            <code style={{ fontFamily: MONO }}>+</code> can join two strings OR add two numbers, never string + number!<br /><br />
            • Option 1: <code style={{ fontFamily: MONO }}>print(&quot;Age: &quot; + str(age))</code><br />
            • Option 2 (Best!): <code style={{ fontFamily: MONO }}>print(f&quot;Age: &#123;age&#125;&quot;)</code>
          </Callout>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[2]} />
      <Sfx name="impact" at={L[6]} />
    </>
  );
};

/* ==================== P08: Live Lab 5 — Student Card (20.5 Run & Break It 4) (8 lines) ==================== */
export const P08: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[7].lines, dur);

  const cardTrace = [
    ["2–4", "3 input() calls", 'name="  ravi kumar  ", age="19", pct="72.456"'],
    ["6–8", "int(float()), float(), strip()", 'age=19, percent=72.456, clean="ravi kumar"'],
    ["12", "{clean_name.title()}", "Ravi Kumar"],
    ["14–16", "{percent:.1f}%, [0].upper(), len()", "72.5%  |  R  |  10 characters"],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L5: student_card.py (Normal & 20.5 Runs + Trace) */}
      <Reveal at={0} out={L[6] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="STUDENT CARD"
          title="student_card.py — Tidy Format & Safe 20.5 Age Handling"
          te="ఎక్స్‌ట్రా స్పేస్ క్లీన్ చేసి, 20.5 ఇస్తే క్రాష్ అవ్వకుండా 20 ప్రింట్ చేస్తుంది!"
          accent={C.blue}
          right={f >= L[2] && f < L[3] ? "⏸ PAUSE 10s" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 24 }}>
          <LightCodeBox
            file="student_card.py"
            badge="# Comment + f-strings"
            w={820}
            fs={15}
            lines={[
              "# Student card: asks 3 questions and prints tidy card.",
              'name = input("Enter your name: ")',
              'age_text = input("Enter your age: ")',
              'percent_text = input("Enter your percentage: ")',
              "",
              "age = int(float(age_text))",
              "percent = float(percent_text)",
              "clean_name = name.strip()",
              "",
              'print("--- STUDENT CARD ---")',
              'print(f"Name       : {clean_name.title()}")',
              'print(f"Age        : {age}")',
              'print(f"Percentage : {percent:.1f}%")',
              'print(f"Initial    : {clean_name[0].upper()} ({len(clean_name)} chars)")',
            ]}
            activeLine={f >= L[4] ? 6 : 11}
          />
          <div style={{ display: "grid", gap: 16 }}>
            <Pop at={L[3]}>
              <LightCodeBox
                file={f >= L[4] ? '20.5 Run ("asha rao", 20.5, 88)' : 'Normal Run ("  ravi kumar  ", 19, 72.456)'}
                badge="Interactive Output"
                w={880}
                fs={16}
                lines={[]}
                terminal={
                  f >= L[4]
                    ? [
                        "--- STUDENT CARD ---",
                        "Name       : Asha Rao",
                        "Age        : 20   <-- int(float('20.5')) worked!",
                        "Percentage : 88.0%  |  Initial: A (8 chars)",
                      ]
                    : [
                        "--- STUDENT CARD ---",
                        "Name       : Ravi Kumar",
                        "Age        : 19  |  Percentage: 72.5%",
                        "Initial    : R  |  Name length: 10 characters",
                      ]
                }
              />
            </Pop>
            {f >= L[5] && (
              <Pop at={L[5]}>
                <TraceTable
                  title="First Run Step-by-Step Trace"
                  headers={["Line", "Code", "Output / Tags"]}
                  rows={cardTrace}
                  w={880}
                  fs={15.5}
                />
              </Pop>
            )}
          </div>
        </div>
      </Reveal>

      {/* L6-L7: Break It 4 (typing "nineteen" for age) */}
      <Reveal at={L[6]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="BREAK IT 4"
          title='Planned Mistake 4: Typing "nineteen" For Age (ValueError)'
          te="సంఖ్య బదులు వర్డ్ ఇస్తే ప్రోగ్రామ్ ఆగిపోతుంది — Video 5 & 10 లలో కాపాడటం నేర్చుకుంటాం!"
          accent={C.rose}
        />
        <div style={{ position: "absolute", left: 96, top: 195, width: 1728, display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 28 }}>
          <LightCodeBox
            file="student_card.py (Age = nineteen)"
            badge="ValueError"
            w={880}
            lines={["age = int(float(age_text))"]}
            activeLine={1}
            terminal={[
              "Enter your name: ravi",
              "Enter your age: nineteen",
              "Enter your percentage: 70",
              '  File "student_card.py", line 6, in <module>',
              "    age = int(float(age_text))",
              "ValueError: could not convert string to float: 'nineteen'",
            ]}
          />
          <Callout kind="remember" w={820} title="Promise for Videos 5 & 10">
            Beginner scripts trust users to type numbers! Next in <strong>Video 5</strong> we validate with <code style={{ fontFamily: MONO }}>if</code>, and in <strong>Video 10</strong> we catch <code style={{ fontFamily: MONO }}>ValueError</code> safely so programs never crash!
          </Callout>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[3]} />
      <Sfx name="pop" at={L[4]} />
      <Sfx name="impact" at={L[6]} />
    </>
  );
};

/* ==================== P09: Advanced Habits, Traps & Tier 1-2 Practice (9 lines) ==================== */
export const P09: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[8].lines, dur);

  const traps = [
    "1. input() ALWAYS returns str text",
    '2. "10" + "20" = "1020" (+ joins text)',
    '3. int("20.5") fails; use int(float("20.5"))',
    "4. int() cuts (20.9->20), round() halves to EVEN!",
    "5. Index starts at 0; last index = len - 1",
    "6. Slice [start:end] leaves END out!",
    "7. Immutable: text.upper() alone changes NOTHING",
    '8. "Age: " + 19 -> TypeError (use f-string!)',
    '9. bool("False") is True (non-empty text = True)',
    "10. SECURITY: NEVER pass typed input to eval()!",
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L5: Violet Advanced Habits + eval Security */}
      <Reveal at={0} out={L[6] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="ADVANCED"
          title="Habits That Stop Bugs (round, isdigit, Code Points & eval)"
          te="round() సగం వద్ద ఈవెన్ నంబర్‌కు వెళ్తుంది · యూజర్ ఇన్‌పుట్ అస్సలు eval() కి ఇవ్వొద్దు!"
          accent={C.violet}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 24 }}>
          <LightCodeBox
            file="advanced_traps.py (try = Video 10 preview)"
            badge="All Executed ✓"
            w={820}
            fs={15.5}
            lines={[
              "print(int(20.9), int(-20.9))",
              "print(round(20.5), round(21.5), round(22.5))",
              'print(bool("False"), bool(""))',
              'print(int(" 20 "))',
              'print("²".isdigit())   # True, yet int("²") FAILS!',
              'print(len("नमस्ते"), len("తెలుగు"))',
            ]}
            terminal={[
              "20 -20",
              "20 22 22   <-- halves round to EVEN neighbour!",
              "True False  |  20  |  ² isdigit=True -> ValueError!",
              "6  and  6 code points",
            ]}
          />
          <div style={{ display: "grid", gap: 14 }}>
            <Pop at={L[1]}>
              <Callout kind="idea" w={880} title="5 Smart Habits">
                1. Separate <code style={{ fontFamily: MONO }}>age_text</code> vs <code style={{ fontFamily: MONO }}>age</code> · 2. <code style={{ fontFamily: MONO }}>strip()</code> first, convert second · 3. Remember <code style={{ fontFamily: MONO }}>round()</code> sends halves to even · 4. Don&apos;t trust <code style={{ fontFamily: MONO }}>isdigit()</code> alone (<code style={{ fontFamily: MONO }}>if + try</code> in V5 &amp; V10) · 5. <code style={{ fontFamily: MONO }}>len()</code> counts Unicode code points!
              </Callout>
            </Pop>
            <Pop at={L[5]}>
              <Callout kind="trap" w={880} title="SECURITY RULE [K]/[S]: Never Use eval()">
                NEVER pass typed user text to <code style={{ fontFamily: MONO }}>eval()</code> — it executes whatever code the user types!
              </Callout>
            </Pop>
          </div>
        </div>
      </Reveal>

      {/* L6-L8: 10 Traps + Tier 1 & Tier 2 Answers */}
      <Reveal at={L[6]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="TRAPS + TIERS"
          title="10 Video 4 Traps & Tier 1–2 Practice Walkthrough"
          te="ARTIFICIAL[3:7] -> IFIC · ముందు హ్యాండ్ ట్రేస్ చేసి కోడ్‌తో కన్ఫర్మ్ చేయండి!"
          accent={C.amber}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <Card h={660} ring={C.amber} pad={20}>
            <div style={{ fontSize: 24, fontWeight: 900, color: C.tintWarnInk, marginBottom: 10 }}>⚠ All 10 Traps Checklist</div>
            <div style={{ display: "grid", gap: 7, fontSize: 17.5, fontWeight: 600 }}>
              {traps.map((t) => (
                <div key={t} style={{ padding: "8px 12px", background: C.tintWarnBg, color: C.tintWarnInk, borderRadius: 8 }}>
                  {t}
                </div>
              ))}
            </div>
          </Card>

          <Pop at={L[7]}>
            <Card h={660} ring={C.blue} pad={22}>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.blue, marginBottom: 12 }}>✏️ Tier 1 &amp; Tier 2 Solutions</div>
              <div style={{ display: "grid", gap: 12, fontSize: 18, fontWeight: 600 }}>
                <div style={{ padding: 12, background: C.tintInfoBg, borderRadius: 10 }}>
                  <strong>Tier 1B (&quot;ARTIFICIAL&quot;):</strong> <code style={{ fontFamily: MONO }}>[3:7]</code> = <strong>&quot;IFIC&quot;</strong> | All: <code style={{ fontFamily: MONO }}>A, L, ART, IFIC, CIAL, ATFCA, LAI</code>.<br />
                  <strong>Tier 1C:</strong> <code style={{ fontFamily: MONO }}>litres = float(input(&quot;Litres: &quot;))</code>
                </div>
                <div style={{ padding: 14, background: C.surface, borderRadius: 10, fontFamily: MONO, fontSize: 17, lineHeight: 1.5 }}>
                  Example: &quot;  data science  &quot;.strip().title() -&gt; &quot;Data Science&quot;<br />
                  1) Python &nbsp;|&nbsp; 2) 2 &nbsp;|&nbsp; 3) AIAIAI! &nbsp;|&nbsp; 4) gin<br />
                  5) eer &nbsp;|&nbsp; 6) 3.14 &nbsp;|&nbsp; 7) 2,500,000<br />
                  8) abc &nbsp;|&nbsp; 9) 105 &nbsp;|&nbsp; 10) 15
                </div>
              </div>
            </Card>
          </Pop>
        </div>
      </Reveal>

      <Sfx name="pop" at={L[5]} />
      <Sfx name="whoosh" at={L[6]} />
      <Sfx name="chime" at={L[8]} />
    </>
  );
};

/* ==================== P10: Tier 3, Table A Errors, Interview Q&A & 8-Q Quiz (8 lines) ==================== */
export const P10: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[9].lines, dur);

  const errorTableRows = [
    ["ValueError: invalid literal ... 'twenty'", "Text is words, not a number", "Use digits or float()"],
    ["ValueError: invalid literal ... '20.5'", "int() rejects decimal string", 'int(float("20.5")) or float()'],
    ["ValueError: could not convert ... 'nineteen'", "Not a number at all", "Check (V5) / try (V10)"],
    ["TypeError: 'str' does not support item assign", "Strings are immutable", "Create a NEW string"],
    ['TypeError: can only concatenate str (not "int")', "text + number mixed", "str(num) or f-string"],
    ["EOFError: EOF when reading a line", "input() received zero input", "Run in interactive terminal"],
  ];

  const interviewQAs = [
    ["1. input() return type?", "Always str text — even if digits typed! Convert via int()/float()."],
    ['2. "10" + "20" = "1020"?', "Both are strings; '+' concatenates text."],
    ['3. int("20.5") vs int(float())?', 'First throws ValueError; second becomes 20.5 -> cuts to 20.'],
    ["4. word[::-1]?", "Walks step -1 -> reverses the entire string."],
    ['5. "PYTHON"[2:5]?', '"THO" — indexes 2, 3, 4 (end 5 left out).'],
    ["6. Strings mutable?", "NO — word[0]='J' throws TypeError; methods return new strings."],
    ["7. f-string vs '+'?", "f-string auto-converts variables; '+' needs manual str()."],
    ["8. strip()?", "Removes outer whitespace and returns a new string."],
  ];

  const quizKey = [
    "Q1: input() returns? -> C) str",
    'Q2: "10" + "20"? -> B) "1020"',
    'Q3: int("20.5")? -> C) raises ValueError',
    "Q4: int(-20.9)? -> B) -20 (cuts decimals)",
    'Q5: "PYTHON"[2:5]? -> THO',
    "Q6: word[::-1]? -> reversed word",
    'Q7: word[0] = "J"? -> TypeError (immutable)',
    'Q8: Safest age print? -> B) f"Age: {age}"',
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L3: Tier 3 Challenge + Table A Errors + Exam Tips */}
      <Reveal at={0} out={L[4] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="TIER 3 + ERRORS"
          title="shop_bill_input.py & Appendix Table A (6 Errors + Fixes)"
          te="3.0 ఇచ్చినా క్రాష్ కాకుండా int(float()) · ప్రతీ ఎర్రర్ లాస్ట్ లైన్ చదివి ఫిక్స్ చేయండి!"
          accent={C.green}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 22 }}>
          <LightCodeBox
            file="shop_bill_input.py (Tier 3 Verified)"
            badge='Typed: "  sunita devi ", 249.5, 3, 18'
            w={820}
            fs={15.5}
            lines={[
              'customer = input("Customer name: ")',
              'price = float(input("Price of one item (Rs): "))',
              'quantity = int(float(input("Quantity: ")))  # extra safe!',
              'gst_percent = float(input("GST percent: "))',
              "subtotal = price * quantity",
              "total = subtotal + subtotal * gst_percent / 100",
              'print(f"Total : Rs {total:,.2f}")',
            ]}
            activeLine={3}
            terminal={[
              "Customer : Sunita Devi   |   Subtotal : Rs 748.50",
              "GST      : Rs 134.73     |   Total    : Rs 883.23",
            ]}
          />
          <Pop at={L[2]}>
            <TraceTable
              title="Table A — All 6 Video 4 Errors"
              headers={["Last Error Line", "Cause", "Fix"]}
              rows={errorTableRows}
              w={880}
              fs={14.5}
            />
          </Pop>
        </div>
        <Reveal at={L[3]} style={{ position: "absolute", left: 96, top: 685, width: 1728 }}>
          <Callout kind="idea" w={1728} title="Exam Tip [O] (20–30s Slicing Check)">
            Write character indexes below letters + mark cuts + count <code style={{ fontFamily: MONO }}>end - start</code>. Always ask: <strong>&quot;Is this value text or a number?&quot;</strong>
          </Callout>
        </Reveal>
      </Reveal>

      {/* L4-L5: 8 Model Interview Q&As */}
      <Reveal at={L[4]} out={L[6] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="INTERVIEW"
          title="8 Model Interview Q&As (Crisp 30-Second Answers)"
          te="డెఫినిషన్ + చిన్న ఉదాహరణ + లిమిట్‌తో 30 సెకన్లలో సూటిగా జవాబు చెప్పండి"
          accent={C.cyan}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {interviewQAs.map(([q, a]) => (
            <Card key={q} pad={18} ring={C.cyan}>
              <div style={{ fontSize: 21, fontWeight: 900, color: C.blue, marginBottom: 6 }}>{q}</div>
              <div style={{ fontSize: 19, fontWeight: 600, color: C.ink }}>{a}</div>
            </Card>
          ))}
        </div>
      </Reveal>

      {/* L6-L7: 8-Q Quiz */}
      <Reveal at={L[6]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="8-Q QUIZ"
          title="Video 4 Retrieval Quiz Answer Key (Q1–Q8)"
          te="మొత్తం 8 క్విజ్ ప్రశ్నల ఆన్సర్స్ ఇవే — మీ తప్పులను రివైజ్ చేసుకోండి"
          accent={C.green}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          {quizKey.map((item, idx) => (
            <Pop key={item} at={idx < 4 ? L[6] : L[7]}>
              <div style={{ padding: "16px 18px", borderRadius: 12, background: C.white, border: `2px solid ${C.green}`, fontSize: 21, fontWeight: 700, color: C.ink }}>
                {item}
              </div>
            </Pop>
          ))}
        </div>
      </Reveal>

      <Sfx name="whoosh" at={L[4]} />
      <Sfx name="whoosh" at={L[6]} />
      <Sfx name="chime" at={L[7]} />
    </>
  );
};

/* ==================== P11: Cheat Sheet, Self-Audit, Spaced Review & Video 5 Teaser (9 lines) ==================== */
export const P11: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[10].lines, dur);

  const reviewPrompts = [
    "1. What does input() ALWAYS return?",
    '2. Write the safe line turning "20.5" into int 20.',
    '3. Using cut marks, slice "PYTHON" from index 1 up to 4.',
    "4. Why does text.upper() on its own change nothing?",
    '5. Rewrite print("Age: " + str(age)) as an f-string.',
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L3: One-Page Cheat Sheet */}
      <Reveal at={0} out={L[4] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="CHEAT SHEET"
          title="Video 4 One-Page Cheat Sheet (Save & Revise)"
          te="ఇన్‌పుట్ పైప్‌లైన్, కన్వర్షన్, స్లైసింగ్, మెథడ్స్ & f-స్ట్రింగ్స్ అన్నీ ఒకే పేజీలో"
          accent={C.green}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <Card h={645} ring={C.blue} pad={22}>
            <div style={{ display: "grid", gap: 14, fontSize: 19.5, fontWeight: 600 }}>
              <Pop at={L[1]}>
                <div style={{ padding: 14, background: C.surface, borderRadius: 12 }}>
                  <strong style={{ color: C.blue }}>Input &amp; Conversion:</strong> <code style={{ fontFamily: MONO }}>input()</code> → always text! Safe int from <code style={{ fontFamily: MONO }}>&quot;20.5&quot;</code>: <code style={{ fontFamily: MONO }}>int(float(text))</code> (<code style={{ fontFamily: MONO }}>int()</code> cuts decimals). Pipeline: <code style={{ fontFamily: MONO }}>input → convert → calc → f-string</code>.
                </div>
              </Pop>
              <Pop at={L[2]}>
                <div style={{ padding: 14, background: C.tintInfoBg, borderRadius: 12 }}>
                  <strong style={{ color: C.blue }}>Index &amp; Slicing:</strong> Starts at 0 (<code style={{ fontFamily: MONO }}>-1</code> last). <code style={{ fontFamily: MONO }}>[start:end]</code> excludes end; <code style={{ fontFamily: MONO }}>[::-1]</code> reverses; <code style={{ fontFamily: MONO }}>[::2]</code> every 2nd.
                </div>
              </Pop>
            </div>
          </Card>

          <Card h={645} ring={C.green} pad={22}>
            <div style={{ display: "grid", gap: 14, fontSize: 19.5, fontWeight: 600 }}>
              <Pop at={L[2]}>
                <div style={{ padding: 14, background: C.tintOkBg, color: C.tintOkInk, borderRadius: 12 }}>
                  <strong>Methods (Return NEW Strings):</strong> <code style={{ fontFamily: MONO }}>upper(), lower(), title(), strip(), replace(old, new)</code> · <code style={{ fontFamily: MONO }}>len()</code> counts chars.
                </div>
              </Pop>
              <Pop at={L[3]}>
                <div style={{ padding: 14, background: C.surface, borderRadius: 12 }}>
                  <strong style={{ color: C.green }}>Formats &amp; Safety:</strong> <code style={{ fontFamily: MONO }}>f&quot;&#123;x:.2f&#125; &#123;x:,&#125; &#123;s:&gt;10&#125;&quot;</code> · <code style={{ fontFamily: MONO }}>sep, end, \n</code> · Errors: <code style={{ fontFamily: MONO }}>ValueError, TypeError, EOFError</code> (read LAST line first!) · NEVER <code style={{ fontFamily: MONO }}>eval()</code>!
                </div>
              </Pop>
            </div>
          </Card>
        </div>
      </Reveal>

      {/* L4-L5: Homework + Self-Audit */}
      <Reveal at={L[4]} out={L[6] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="HOMEWORK"
          title="Homework Checklist & Verification Self-Audit (28 Nov 2026)"
          te="3 టైర్స్ + student_card.py ను 20.5 తో రన్ చేయండి · లైవ్ వెరిఫికేషన్ వివరాలు"
          accent={C.blue}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
          <Card h={640} ring={C.green} pad={24}>
            <div style={{ fontSize: 27, fontWeight: 900, color: C.green, marginBottom: 14 }}>📝 Homework Checklist</div>
            <div style={{ display: "grid", gap: 16, fontSize: 21, fontWeight: 600 }}>
              <div style={{ padding: 16, background: C.tintOkBg, color: C.tintOkInk, borderRadius: 12 }}>
                ✅ Finish Tier 1, Tier 2, and Tier 3 (<code style={{ fontFamily: MONO }}>shop_bill_input.py</code>).
              </div>
              <div style={{ padding: 16, background: C.surface, borderRadius: 12 }}>
                🎓 Run <code style={{ fontFamily: MONO }}>student_card.py</code> with multiple inputs including a decimal age like <code style={{ fontFamily: MONO }}>20.5</code>! (Light Modern, 24 px editor / 22 px terminal.)
              </div>
            </div>
          </Card>

          <Pop at={L[5]}>
            <Card h={640} ring={C.amber} pad={24}>
              <div style={{ fontSize: 27, fontWeight: 900, color: C.tintWarnInk, marginBottom: 14 }}>🛡️ Self-Audit &amp; Version Notes</div>
              <div style={{ display: "grid", gap: 14, fontSize: 19.5, fontWeight: 600, lineHeight: 1.44 }}>
                <div style={{ padding: 14, background: C.tintInfoBg, borderRadius: 12 }}>
                  <strong>[E] Pseudo-Terminal Executed (28 Nov 2026):</strong> Verified on Linux Python <code style={{ fontFamily: MONO }}>3.14.6, 3.13.14, 3.12.3</code> + local Windows Python <code style={{ fontFamily: MONO }}>3.13.7</code>.
                </div>
                <div style={{ padding: 14, background: C.tintWarnBg, color: C.tintWarnInk, borderRadius: 12 }}>
                  <strong>Terminal Colours &amp; 3.12 Carets:</strong> Python <code style={{ fontFamily: MONO }}>3.13 / 3.14</code> may colour terminal error text; <code style={{ fontFamily: MONO }}>3.12</code> adds an extra <code style={{ fontFamily: MONO }}>^</code> line in 5 error outputs. Docs checked <code style={{ fontFamily: MONO }}>28 Nov 2026</code>.
                </div>
              </div>
            </Card>
          </Pop>
        </div>
      </Reveal>

      {/* L6-L8: Day 1 / Day 7 / Day 30 Review & Video 5 Teaser */}
      <Reveal at={L[6]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="NEXT UP"
          title="Day 1 / Day 7 / Day 30 Review & Video 5 Teaser"
          te="నోట్స్ చూడకుండా 5 ప్రశ్నలు ప్రాక్టీస్ చేయండి · వీడియో 5 లో if, elif and else!"
          accent={C.green}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 28 }}>
          <Card h={640} ring={C.violet} pad={24}>
            <div style={{ fontSize: 26, fontWeight: 900, color: C.violet, marginBottom: 14 }}>📅 Spaced Review From Memory (Day 1 / 7 / 30)</div>
            <div style={{ display: "grid", gap: 12, fontSize: 20, fontWeight: 600 }}>
              {reviewPrompts.map((p, idx) => (
                <Pop key={p} at={idx < 2 ? L[6] : L[7]}>
                  <div style={{ padding: "12px 14px", background: C.surface, borderRadius: 10, borderLeft: `5px solid ${C.violet}` }}>
                    {p}
                  </div>
                </Pop>
              ))}
            </div>
          </Card>

          <Pop at={L[8]}>
            <Card h={640} ring={C.green} bg={C.tintOkBg} pad={28}>
              <div style={{ display: "grid", alignContent: "center", height: "100%", gap: 20, textAlign: "center" }}>
                <div>
                  <Pill text="COMING IN VIDEO 5 OF 45" size={24} color={C.green} solid />
                </div>
                <div style={{ fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.15 }}>
                  Conditions: if, elif and else
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: C.tintOkInk }}>
                  Next: Validate user inputs &amp; make smart program decisions!
                </div>
                <div style={{ fontSize: 22, fontWeight: 600, color: C.sub }}>
                  ధన్యవాదాలు! Don&apos;t skip the 3 practice tiers!
                </div>
              </div>
            </Card>
          </Pop>
        </div>
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="whoosh" at={L[4]} />
      <Sfx name="whoosh" at={L[6]} />
      <Sfx name="chime" at={L[8]} />
    </>
  );
};
