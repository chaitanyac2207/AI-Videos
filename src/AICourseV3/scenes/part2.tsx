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

/* ==================== K07: Live Lab 3 — Comparisons, Truth Tables & '=' Trap (10 lines) ==================== */
export const K07: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[6].lines, dur);

  const cmpTrace = [
    ["4", "age >= 18", "True"],
    ["5", "marks > 90", "False"],
    ["6", "marks == 82", "True"],
    ["7", "marks != 82", "False"],
    ["8", "age >= 18 and marks >= 75", "True and True -> True"],
    ["9", "age < 18 or marks >= 75", "False or True -> True"],
    ["10", "not (marks >= 75)", "not True -> False"],
    ["11", "18 <= age < 25", "18 <= 20 and 20 < 25 -> True [S]/[E]"],
    ["12–13", "type(age >= 18)  |  True + True", "<class 'bool'>  |  1 + 1 = 2"],
  ];

  const truthRows = [
    ["True", "True", "True", "True"],
    ["True", "False", "False", "True"],
    ["False", "True", "False", "True"],
    ["False", "False", "False", "False"],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L5: comparisons_logic.py + 10-line Trace */}
      <Reveal at={0} out={L[6] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="LIVE LAB 3"
          title="comparisons_logic.py — True/False Questions & Chaining"
          te="ఏ క్వశ్చన్ అయినా True లేదా False ఇస్తుంది · True + True = 2 (1 + 1)!"
          accent={C.green}
          right={f >= L[1] && f < L[2] ? "⏸ PAUSE 20s" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "0.78fr 1.22fr", gap: 24 }}>
          <LightCodeBox
            file="comparisons_logic.py"
            badge="age = 20, marks = 82"
            w={650}
            fs={16}
            lines={[
              "age = 20",
              "marks = 82",
              "",
              "print(age >= 18)",
              "print(marks > 90)",
              "print(marks == 82)",
              "print(marks != 82)",
              "print(age >= 18 and marks >= 75)",
              "print(age < 18 or marks >= 75)",
              "print(not (marks >= 75))",
              "print(18 <= age < 25)",
              "print(type(age >= 18))",
              "print(True + True)",
            ]}
            activeLine={f >= L[5] ? 13 : f >= L[4] ? 11 : 8}
          />
          {f < L[2] ? (
            <Callout kind="predict" w={1040} title="⏸ PAUSE 20s — Predict All 10 Outputs">
              Given <code style={{ fontFamily: MONO }}>age = 20</code> and <code style={{ fontFamily: MONO }}>marks = 82</code>, write down True or False for each print line! Notice lines 9 and 10 (<code style={{ fontFamily: MONO }}>18 &lt;= age &lt; 25</code> and <code style={{ fontFamily: MONO }}>True + True</code>)!
            </Callout>
          ) : (
            <TraceTable
              title="Executed Comparison & Logic Trace (Verified Across 3.12–3.14)"
              headers={["Line", "Question Python Asks", "Output / Explanation"]}
              rows={cmpTrace}
              activeRow={f >= L[5] ? 8 : f >= L[4] ? 7 : 4}
              w={1040}
              fs={16}
            />
          )}
        </div>
      </Reveal>

      {/* L6-L7: Truth Tables + '=' vs '==' */}
      <Reveal at={L[6]} out={L[8] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="TRUTH TABLE"
          title="Boolean Logic Rules: not → and → or & '=' vs '=='"
          te="'not' తిప్పేస్తుంది, 'and' రెండూ True కోరుతుంది, 'or' కనీసం ఒక True కోరుతుంది"
          accent={C.green}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          <TraceTable
            title="Truth Table (A and B · A or B)"
            headers={["A", "B", "A and B (Both True)", "A or B (At Least One)"]}
            rows={truthRows}
            w={850}
            fs={20}
          />
          <div style={{ display: "grid", gap: 18 }}>
            <Pop at={L[6]}>
              <Card pad={22} ring={C.violet}>
                <div style={{ fontSize: 25, fontWeight: 900, color: C.violet, marginBottom: 10 }}>🔄 'not' &amp; Mixed Order Rule</div>
                <div style={{ fontSize: 21, fontWeight: 600, lineHeight: 1.45 }}>
                  • <code style={{ fontFamily: MONO }}>not True → False</code> &nbsp;|&nbsp; <code style={{ fontFamily: MONO }}>not False → True</code><br />
                  • Order when mixed: <strong>1. not</strong> → <strong>2. and</strong> → <strong>3. or</strong>!
                </div>
              </Card>
            </Pop>
            <Pop at={L[7]}>
              <Callout kind="remember" w={850} title="Single '=' vs Double '=='">
                <code style={{ fontFamily: MONO }}>marks = 82</code> → attaches tag &quot;marks&quot;.<br />
                <code style={{ fontFamily: MONO }}>marks == 82</code> → asks question &quot;is marks equal to 82?&quot; (True/False).
              </Callout>
            </Pop>
          </div>
        </div>
      </Reveal>

      {/* L8-L9: Break It 3 — err_assign_literal.py */}
      <Reveal at={L[8]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="BREAK IT 3"
          title="Planned Mistake 3: Swapped Assignment Sides (18 = age)"
          te="నంబర్‌కు ట్యాగ్ అంటించలేం · పేరు ఎప్పుడూ లెఫ్ట్ సైడ్ ఉండాలి (కంపారిజన్‌కి == వాడాలి)!"
          accent={C.rose}
        />
        <div style={{ position: "absolute", left: 96, top: 195, width: 1728, display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 28 }}>
          <LightCodeBox
            file="err_assign_literal.py"
            badge="Planned Mistake 3"
            w={880}
            lines={["age = 20", "18 = age   # <-- swapped sides!"]}
            activeLine={2}
            terminal={[
              '  File "err_assign_literal.py", line 2',
              "    18 = age",
              "    ^^",
              "SyntaxError: cannot assign to literal here.",
              "Maybe you meant '==' instead of '='?",
            ]}
          />
          <Callout kind="check" w={820} title="[FIX] Two Valid Intentions">
            You cannot stick a tag onto literal number <code style={{ fontFamily: MONO }}>18</code>!<br /><br />
            • Want to assign? Put name on LEFT: <code style={{ fontFamily: MONO }}>age = 18</code><br />
            • Want to compare? Use double equals: <code style={{ fontFamily: MONO }}>18 == age</code> (or <code style={{ fontFamily: MONO }}>age == 18</code>)!
          </Callout>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[2]} />
      <Sfx name="whoosh" at={L[6]} />
      <Sfx name="impact" at={L[8]} />
    </>
  );
};

/* ==================== K08: Live Lab 4 — Two Real Calculators (7 lines) ==================== */
export const K08: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[7].lines, dur);

  const billTrace = [
    ["1–3", "price=250.0, quantity=3, gst_percent=18", "3 tags attached"],
    ["5", "subtotal = 250.0 * 3", "750.0"],
    ["6", "gst_amount = 750.0 * 18 / 100 (L-to-R)", "135.0"],
    ["7", "total = 750.0 + 135.0", "885.0"],
    ["12", "total > 1000", "False"],
  ];

  const reportTrace = [
    ["4", "percent = 450 / 500 * 100 (0.9 * 100)", "90.0 (float)"],
    ["5", "passed = percent >= 35", "True"],
    ["6", "distinction = percent >= 75", "True"],
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L4: bill_calculator.py */}
      <Reveal at={0} out={L[5] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="CALCULATOR 1"
          title="bill_calculator.py — Shop Bill & GST Calculator"
          te="250.0 × 3 + 18% GST — వీడియో 4 లో ఇదే నంబర్స్ యూజర్ ఇన్‌పుట్‌తో తీసుకుంటాం!"
          accent={C.blue}
          right={f >= L[2] && f < L[3] ? "⏸ PAUSE 10s" : undefined}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 26 }}>
          <LightCodeBox
            file="bill_calculator.py"
            badge="Clear Names"
            w={820}
            fs={16}
            lines={[
              "price = 250.0",
              "quantity = 3",
              "gst_percent = 18",
              "",
              "subtotal = price * quantity",
              "gst_amount = subtotal * gst_percent / 100",
              "total = subtotal + gst_amount",
              "",
              'print("Subtotal :", subtotal)',
              'print("GST      :", gst_amount)',
              'print("Total    :", total)',
              'print("Total above 1000?", total > 1000)',
            ]}
            activeLine={f >= L[3] ? 7 : 6}
            terminal={
              f >= L[3]
                ? ["Subtotal : 750.0", "GST      : 135.0", "Total    : 885.0", "Total above 1000? False"]
                : ["⏸ PAUSE 10s: Calculate Subtotal, GST (18%), Total on paper!"]
            }
          />
          <Pop at={L[4]}>
            <TraceTable
              title="5-Step Shop Bill Execution Trace"
              headers={["Line", "What Python Does", "Value"]}
              rows={billTrace}
              activeRow={3}
              w={880}
              fs={18}
            />
          </Pop>
        </div>
      </Reveal>

      {/* L5-L6: report_card.py */}
      <Reveal at={L[5]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="CALCULATOR 2"
          title="report_card.py — Percentage, Pass & Distinction Check"
          te="మంచి వేరియబుల్ పేర్లు కోడ్‌ను సెల్ఫ్-డాక్యుమెంటింగ్‌గా మార్చుతాయి · నెక్స్ట్ Video 4 లో input()"
          accent={C.blue}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 26 }}>
          <LightCodeBox
            file="report_card.py"
            badge="Self-Documenting Code"
            w={820}
            fs={18}
            lines={[
              "obtained = 450",
              "total_marks = 500",
              "",
              "percent = obtained / total_marks * 100",
              "passed = percent >= 35",
              "distinction = percent >= 75",
              "",
              'print("Percent    :", percent)',
              'print("Passed     :", passed)',
              'print("Distinction:", distinction)',
            ]}
            activeLine={4}
            terminal={["Percent    : 90.0", "Passed     : True", "Distinction: True"]}
          />
          <div style={{ display: "grid", gap: 20 }}>
            <TraceTable
              title="Report Card Trace"
              headers={["Line", "Calculation", "Result"]}
              rows={reportTrace}
              activeRow={0}
              w={880}
              fs={18}
            />
            <Pop at={L[6]}>
              <Callout kind="idea" w={880} title="Why Clear Names Win + Video 4 Preview">
                Good names (<code style={{ fontFamily: MONO }}>price, quantity, gst_percent</code>) are the cheapest way to make code readable. In <strong>Video 4</strong>, users will type these numbers live!
              </Callout>
            </Pop>
          </div>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[3]} />
      <Sfx name="whoosh" at={L[5]} />
      <Sfx name="chime" at={L[6]} />
    </>
  );
};

/* ==================== K09: 3 Advanced Ideas, 9 Traps & Tier 1/2 Practice (9 lines) ==================== */
export const K09: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[8].lines, dur);

  const traps = [
    "1. '=' attaches tag vs '==' asks equality question",
    "2. Single '/' ALWAYS returns float: 10 / 2 -> 5.0",
    "3. Negative '//' rounds DOWN: -7 // 2 = -4; -7 % 3 = 2",
    "4. -2 ** 2 = -4 (power ** done BEFORE unary '-')",
    "5. 2 ** 3 ** 2 = 512 (** groups Right to Left!)",
    "6. 0.1 + 0.2 != 0.3 — never compare floats with '=='",
    "7. True + True = 2 (bool behaves like 1 and 0)",
    "8. Score ≠ score; class is reserved; my-score subtracts",
    '9. "42" (text str) and 42 (number int) are different types',
  ];

  const tier2Checks = [
    "Example: 2 + 3 ** 2 * 2 - 10 // 3 = 2 + 18 - 3 = 17",
    "1) 17 % 5 + 17 // 5 = 2 + 3 = 5",
    "2) -9 // 4 = -3 (rounds down from -2.25)",
    "3) -9 % 4 = 3 (-9 = 4 * (-3) + 3)",
    "4) 0.1 + 0.2 == 0.3 -> False",
    "5) not True or True -> True",
    "6) 10 > 5 and 3 > 8 or 2 == 2 -> True",
    "7) 5 > 3 > 1 -> True   |   8) 7 // 2 * 2 + 7 % 2 -> 7",
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L5: Violet Advanced Ideas + 9 Traps */}
      <Reveal at={0} out={L[6] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="ADVANCED"
          title="Three Ideas Experts Rely On & Nine Video 3 Traps"
          te="ఎక్స్‌పర్ట్ ఆలోచనలు (Video 7 లిస్ట్స్ సేవర్) & 9 కామన్ పరీక్షా ట్రాప్స్"
          accent={C.violet}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 24 }}>
          <Card h={660} ring={C.violet} pad={22}>
            <div style={{ fontSize: 25, fontWeight: 900, color: C.violet, marginBottom: 14 }}>🚀 3 Senior Insights</div>
            <div style={{ display: "grid", gap: 14, fontSize: 19, fontWeight: 600 }}>
              <Pop at={L[0]}>
                <div style={{ padding: 14, background: C.tintVioletBg, color: C.tintVioletInk, borderRadius: 12 }}>
                  <strong>1. Names Are Tags, Not Boxes:</strong> Critical in <strong>Video 7 (Lists)</strong> when 2 names point to the same list!
                </div>
              </Pop>
              <Pop at={L[1]}>
                <div style={{ padding: 14, background: C.surface, borderRadius: 12 }}>
                  <strong>2. Decimals Are Approximations:</strong> Display with <code style={{ fontFamily: MONO }}>round()</code>, compare with <code style={{ fontFamily: MONO }}>math.isclose()</code>.
                </div>
              </Pop>
              <Pop at={L[2]}>
                <div style={{ padding: 14, background: C.tintOkBg, color: C.tintOkInk, borderRadius: 12 }}>
                  <strong>3. Readability Beats Cleverness:</strong> Descriptive snake_case names + clear brackets <code style={{ fontFamily: MONO }}>()</code>!
                </div>
              </Pop>
            </div>
          </Card>

          <Pop at={L[3]}>
            <Card h={660} ring={C.amber} pad={22}>
              <div style={{ fontSize: 25, fontWeight: 900, color: C.tintWarnInk, marginBottom: 12 }}>⚠ 9 Video 3 Traps to Watch For</div>
              <div style={{ display: "grid", gap: 9, fontSize: 18, fontWeight: 600 }}>
                {traps.map((t) => (
                  <div key={t} style={{ padding: "10px 14px", borderRadius: 10, background: C.tintWarnBg, color: C.tintWarnInk }}>
                    {t}
                  </div>
                ))}
              </div>
            </Card>
          </Pop>
        </div>
      </Reveal>

      {/* L6-L8: Tier 1 + Tier 2 Guided Trace */}
      <Reveal at={L[6]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="PRACTICE 1–2"
          title="Tier 1 Quick Check & Tier 2 Hand-Trace Fading Practice"
          te="ముందు పేపర్ మీద ట్రేస్ చేయండి — ఆ తర్వాత పైథాన్‌లో రన్ చేసి వెరిఫై చేయండి!"
          accent={C.blue}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 26 }}>
          <Pop at={L[6]}>
            <Card h={645} ring={C.cyan} pad={22}>
              <div style={{ fontSize: 25, fontWeight: 900, color: C.cyan, marginBottom: 12 }}>✅ Tier 1 Warm-Up Answers</div>
              <div style={{ display: "grid", gap: 12, fontSize: 18, fontWeight: 600, lineHeight: 1.4 }}>
                <div style={{ padding: 12, background: C.surface, borderRadius: 10 }}>
                  <strong>Part A Types:</strong><br />
                  42 (int) · 3.14 (float) · &quot;42&quot; (str) · True (bool) · 4.0 (float) · &quot;True&quot; (str) · 7//2 (int 3) · 7/2 (float 3.5)
                </div>
                <div style={{ padding: 12, background: C.tintOkBg, borderRadius: 10 }}>
                  <strong>Part B Valid:</strong> <code style={{ fontFamily: MONO }}>total_marks, Score, _temp</code><br />
                  <strong>Invalid:</strong> <code style={{ fontFamily: MONO }}>2nd_place, my name, class, price$</code>
                </div>
                <div style={{ padding: 12, background: C.codeBg, borderRadius: 10, fontFamily: MONO, fontSize: 17 }}>
                  name = &quot;Ravi&quot;; age = 19; pct = 72.5
                </div>
              </div>
            </Card>
          </Pop>

          <Pop at={L[7]}>
            <Card h={645} ring={C.blue} pad={22}>
              <div style={{ fontSize: 25, fontWeight: 900, color: C.blue, marginBottom: 12 }}>✏️ Tier 2 Hand-Trace Check</div>
              <div style={{ display: "grid", gap: 10, fontFamily: MONO, fontSize: 17.5, fontWeight: 700 }}>
                {tier2Checks.map((ln, idx) => (
                  <div
                    key={ln}
                    style={{
                      padding: "10px 14px",
                      borderRadius: 10,
                      background: idx === 0 ? C.tintInfoBg : C.surface,
                      color: idx === 0 ? C.tintInfoInk : C.ink,
                      borderLeft: `5px solid ${idx === 0 ? C.blue : C.green}`,
                    }}
                  >
                    {ln}
                  </div>
                ))}
              </div>
            </Card>
          </Pop>
        </div>
      </Reveal>

      <Sfx name="pop" at={L[3]} />
      <Sfx name="whoosh" at={L[6]} />
      <Sfx name="chime" at={L[8]} />
    </>
  );
};

/* ==================== K10: Tier 3, Exam Tips, 8 Interview Q&As & 8-Q Quiz (8 lines) ==================== */
export const K10: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[9].lines, dur);

  const interviewQAs = [
    ["1. Variable in Python?", "Name tag attached to value; movable across types."],
    ["2. '=' vs '=='?", "'=' attaches name; '==' compares -> True/False."],
    ["3. 17 // 5 & 17 % 5?", "3 and 2, because 17 = 5 * 3 + 2."],
    ["4. -7 // 2?", "-4 — floor division rounds DOWN toward -∞."],
    ["5. Why 0.1 + 0.2 != 0.3?", "Binary fraction approx; use round() / math.isclose()."],
    ["6. Value of 2 ** 3 ** 2?", "512 — power evaluates right-to-left (3**2 = 9)."],
    ["7. 4 basic data types?", "int, float, str, bool."],
    ["8. True + True?", "2 — bool behaves as 1 and 0."],
  ];

  const quizKey = [
    "Q1: After a=5, b=a, b=6, a is? -> A) 5",
    "Q2: Type of 10 / 2? -> B) float (5.0)",
    "Q3: -7 // 2 gives? -> B) -4 (rounds down)",
    "Q4: Invalid name? -> C) 2nd_place (digit first)",
    "Q5: -2 ** 2? -> -4 (power binds before '-')",
    "Q6: Why 0.1+0.2==0.3 False? -> Binary float approx",
    "Q7: '=' vs '=='? -> '=' attaches, '==' compares",
    "Q8: True + True? -> 2",
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L2: Tier 3 Challenge (trip_cost.py + Exam Time Tips) */}
      <Reveal at={0} out={L[3] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="TIER 3"
          title="Tier 3 Challenge (trip_cost.py + Video 2 .venv) & Exam Tips"
          te="వీడియో 2 .venv + వీడియో 3 లాజిక్ మిక్స్ చేసి trip_cost.py రన్ & వెరిఫై చేశాము!"
          accent={C.green}
        />
        <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 26 }}>
          <LightCodeBox
            file="video-03-practice/trip_cost.py"
            badge="Executed on 3.14.6 + 3.13.7"
            w={880}
            fs={16.5}
            lines={[
              "import sys",
              "distance_km = 120; fuel_price = 105.5",
              "mileage_km_per_litre = 16; toll = 150",
              "fuel_needed = distance_km / mileage_km_per_litre",
              "fuel_cost = fuel_needed * fuel_price",
              "total = fuel_cost + toll",
              'print("Total > 1500?", total > 1500); print(sys.executable)',
            ]}
            activeLine={6}
            terminal={[
              "Fuel needed (litres): 7.5   |   Fuel cost (Rs): 791.25",
              "Total (Rs)          : 941.25  |  Total above 1500? : False",
              "Python used         : <path to your .venv python>",
            ]}
          />
          <Pop at={L[2]}>
            <Callout kind="idea" w={820} title="Exam & Interview Timing Tips [O]">
              For <em>&quot;predict the output&quot;</em> questions, take <strong>60–90 seconds</strong>:<br /><br />
              1. Underline operators from highest precedence to lowest.<br />
              2. Compute step-by-step intermediate values on paper.<br />
              3. Double-check RESULT TYPE (<code style={{ fontFamily: MONO }}>5</code> vs <code style={{ fontFamily: MONO }}>5.0</code> prints differently!).<br />
              4. Use clear brackets in your own code!
            </Callout>
          </Pop>
        </div>
      </Reveal>

      {/* L3-L5: 8 Model Interview Q&As */}
      <Reveal at={L[3]} out={L[6] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="INTERVIEW"
          title="8 Model Interview Q&As (Crisp 30-Second Answers)"
          te="ప్రతీ ప్రశ్నకు డెఫినిషన్ + చిన్న ఉదాహరణ + లిమిట్‌తో 30 సెకన్ల సమాధానం"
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

      {/* L6-L7: 8-Question Quiz Answer Key */}
      <Reveal at={L[6]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="8-Q QUIZ"
          title="Video 3 Retrieval Quiz Answer Key (Q1–Q8)"
          te="మొత్తం 8 క్విజ్ ప్రశ్నల ఆన్సర్స్ ఇవే — మీ తప్పులను రివైజ్ చేయండి"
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

      <Sfx name="whoosh" at={L[3]} />
      <Sfx name="whoosh" at={L[6]} />
      <Sfx name="chime" at={L[7]} />
    </>
  );
};

/* ==================== K11: Cheat Sheet, Self-Audit, Spaced Review & Video 4 Teaser (10 lines) ==================== */
export const K11: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[10].lines, dur);

  const reviewPrompts = [
    "1. Draw name-tag diagram for: a = 5, b = a, b = 6",
    "2. List all 4 basic types (int, float, str, bool) with examples",
    "3. Write full operator precedence order from first to last",
    "4. Explain why 0.1 + 0.2 != 0.3 and the 2 safe fixes",
    "5. Explain single '=' (attach) vs double '==' (compare)",
  ];

  return (
    <>
      <Sfx name="whoosh" at={0} />

      {/* L0-L4: One-Page Cheat Sheet */}
      <Reveal at={0} out={L[5] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="CHEAT SHEET"
          title="Video 3 One-Page Cheat Sheet (Save & Revise)"
          te="వేరియబుల్స్, టైప్స్, ప్రిసిడెన్స్, ఫ్లోట్ ట్రాప్ & ఎర్రర్ రూల్స్ అన్నీ ఒకే పేజీలో"
          accent={C.green}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <Card h={645} ring={C.blue} pad={22}>
            <div style={{ display: "grid", gap: 14, fontSize: 20, fontWeight: 600 }}>
              <Pop at={L[1]}>
                <div style={{ padding: 14, background: C.surface, borderRadius: 12 }}>
                  <strong style={{ color: C.blue }}>Variables &amp; Types:</strong> Tag attached to value (<code style={{ fontFamily: MONO }}>price = 250</code>). Types: <code style={{ fontFamily: MONO }}>int, float, str, bool</code>. Check with <code style={{ fontFamily: MONO }}>type(x)</code>.
                </div>
              </Pop>
              <Pop at={L[2]}>
                <div style={{ padding: 14, background: C.tintInfoBg, borderRadius: 12 }}>
                  <strong style={{ color: C.blue }}>Names:</strong> Letters, digits, <code style={{ fontFamily: MONO }}>_</code>; no digit first; no spaces/hyphens; case-sensitive; no keywords (35+4); use <code style={{ fontFamily: MONO }}>snake_case</code>.
                </div>
              </Pop>
              <Pop at={L[4]}>
                <div style={{ padding: 14, background: C.tintErrBg, color: C.tintErrInk, borderRadius: 12 }}>
                  <strong>Errors:</strong> <code style={{ fontFamily: MONO }}>NameError</code> (typo), <code style={{ fontFamily: MONO }}>SyntaxError</code> (bad form), <code style={{ fontFamily: MONO }}>ZeroDivisionError</code> — read LAST line first!
                </div>
              </Pop>
            </div>
          </Card>

          <Card h={645} ring={C.green} pad={22}>
            <div style={{ display: "grid", gap: 14, fontSize: 20, fontWeight: 600 }}>
              <Pop at={L[3]}>
                <div style={{ padding: 16, background: C.tintOkBg, color: C.tintOkInk, borderRadius: 12 }}>
                  <strong>Precedence Order:</strong><br />
                  1. Brackets <code style={{ fontFamily: MONO }}>()</code> → 2. <code style={{ fontFamily: MONO }}>**</code> (<strong>Right-to-Left!</strong>)<br />
                  3. Unary <code style={{ fontFamily: MONO }}>-</code> → 4. <code style={{ fontFamily: MONO }}>* / // %</code> → 5. <code style={{ fontFamily: MONO }}>+ -</code><br />
                  6. Comparisons (<code style={{ fontFamily: MONO }}>== != &gt; &lt; &gt;= &lt;=</code>) → 7. <code style={{ fontFamily: MONO }}>not → and → or</code>
                </div>
              </Pop>
              <Pop at={L[4]}>
                <Callout kind="remember" w={805} title="Three Golden Precision Rules">
                  • <code style={{ fontFamily: MONO }}>/</code> always gives <code style={{ fontFamily: MONO }}>float</code> · <code style={{ fontFamily: MONO }}>//</code> rounds DOWN<br />
                  • Display floats with <code style={{ fontFamily: MONO }}>round()</code>, compare with <code style={{ fontFamily: MONO }}>math.isclose()</code>!
                </Callout>
              </Pop>
            </div>
          </Card>
        </div>
      </Reveal>

      {/* L5-L6: Homework + Self-Audit & Verification Log */}
      <Reveal at={L[5]} out={L[7] - 6} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="HOMEWORK"
          title="Homework Checklist & Transparent Verification Audit"
          te="3 టైర్స్ పూర్తి చేసి మీ సొంత కాలిక్యులేటర్ రాయండి · లైవ్ వెరిఫికేషన్ వివరాలు"
          accent={C.blue}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}>
          <Card h={640} ring={C.green} pad={24}>
            <div style={{ fontSize: 27, fontWeight: 900, color: C.green, marginBottom: 14 }}>📝 Homework Checklist</div>
            <div style={{ display: "grid", gap: 16, fontSize: 21, fontWeight: 600 }}>
              <div style={{ padding: 16, background: C.tintOkBg, color: C.tintOkInk, borderRadius: 12 }}>
                ✅ Complete Tier 1 (warm-up), Tier 2 (hand trace first, then verify), &amp; Tier 3 (<code style={{ fontFamily: MONO }}>trip_cost.py</code> inside <code style={{ fontFamily: MONO }}>video-03-practice/.venv</code>).
              </div>
              <div style={{ padding: 16, background: C.surface, borderRadius: 12 }}>
                ⌨️ Build one new mini-calculator of your own in <strong>Light Modern</strong> theme (editor ≥ 24 px, terminal ≥ 22 px — never paste code!).
              </div>
            </div>
          </Card>

          <Pop at={L[6]}>
            <Card h={640} ring={C.amber} pad={24}>
              <div style={{ fontSize: 27, fontWeight: 900, color: C.tintWarnInk, marginBottom: 14 }}>🛡️ Self-Audit &amp; Sources (27 Nov 2026)</div>
              <div style={{ display: "grid", gap: 14, fontSize: 19.5, fontWeight: 600, lineHeight: 1.44 }}>
                <div style={{ padding: 14, background: C.tintInfoBg, borderRadius: 12 }}>
                  <strong>[E] Executed Code:</strong> All 16 lab &amp; error files ran with identical outputs on Linux Python <code style={{ fontFamily: MONO }}>3.14.6, 3.13.14, 3.12.3</code> (<code style={{ fontFamily: MONO }}>trip_cost.py</code> on <code style={{ fontFamily: MONO }}>3.14.6</code>) + verified on local Windows Python <code style={{ fontFamily: MONO }}>3.13.7</code> (<code style={{ fontFamily: MONO }}>35</code> keywords + <code style={{ fontFamily: MONO }}>4</code> soft keywords).
                </div>
                <div style={{ padding: 14, background: C.tintWarnBg, color: C.tintWarnInk, borderRadius: 12 }}>
                  <strong>[S] Docs Checked:</strong> Python Tutorial (<em>Floating-Point Arithmetic</em>) &amp; Language Reference (<em>Expressions / Power Operator</em>), <code style={{ fontFamily: MONO }}>docs.python.org</code>.
                </div>
              </div>
            </Card>
          </Pop>
        </div>
      </Reveal>

      {/* L7-L9: Day 1 / Day 7 / Day 30 Spaced Review & Video 4 Teaser */}
      <Reveal at={L[7]} dir="up" style={{ left: 0, top: 0, width: 1920, height: 1080 }}>
        <StageHeading
          no="NEXT UP"
          title="Day 1 / Day 7 / Day 30 Review & Video 4 Teaser"
          te="నోట్స్ చూడకుండా 5 ప్రశ్నలు ప్రాక్టీస్ చేయండి · వీడియో 4 లో user input & strings!"
          accent={C.green}
        />
        <div style={{ position: "absolute", left: 96, top: 185, width: 1728, display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 28 }}>
          <Card h={640} ring={C.violet} pad={24}>
            <div style={{ fontSize: 26, fontWeight: 900, color: C.violet, marginBottom: 14 }}>📅 Spaced Review From Memory (Day 1 / 7 / 30)</div>
            <div style={{ display: "grid", gap: 12, fontSize: 20, fontWeight: 600 }}>
              {reviewPrompts.map((p, idx) => (
                <Pop key={p} at={idx < 2 ? L[7] : L[8]}>
                  <div style={{ padding: "12px 14px", background: C.surface, borderRadius: 10, borderLeft: `5px solid ${C.violet}` }}>
                    {p}
                  </div>
                </Pop>
              ))}
            </div>
          </Card>

          <Pop at={L[9]}>
            <Card h={640} ring={C.green} bg={C.tintOkBg} pad={28}>
              <div style={{ display: "grid", alignContent: "center", height: "100%", gap: 20, textAlign: "center" }}>
                <div>
                  <Pill text="COMING IN VIDEO 4 OF 45" size={24} color={C.green} solid />
                </div>
                <div style={{ fontSize: 44, fontWeight: 900, color: C.ink, lineHeight: 1.15 }}>
                  Input, Type Conversion &amp; Strings
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: C.tintOkInk }}>
                  Next: Let the user type numbers &amp; master text handling!
                </div>
                <div style={{ fontSize: 22, fontWeight: 600, color: C.sub }}>
                  ధన్యవాదాలు! Don&apos;t forget Tiers 1, 2 &amp; 3 practice!
                </div>
              </div>
            </Card>
          </Pop>
        </div>
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="whoosh" at={L[5]} />
      <Sfx name="whoosh" at={L[7]} />
      <Sfx name="chime" at={L[9]} />
    </>
  );
};
