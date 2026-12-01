import React from "react";
import { SCENES } from "../script";
import { C } from "../theme";
import { lineStarts } from "../timing";
import { Card, Pill, Reveal, StageHeading } from "../ui";
import { Seq, Stage, T } from "../kit";
import { TL } from "../mock";

type P = { dur: number };
const Ls = (i: number, dur: number) => lineStarts(SCENES[i].lines, dur);
const H = (no: string, t: string, te: string, c = C.blue) => <StageHeading title={t} te={te} accent={c} no={no} />;

/* =========================================================================
   SCENE 1: Course Intro & Recap (01)
   ========================================================================= */
export const G01: React.FC<P> = ({ dur }) => {
  const L = Ls(0, dur);
  return (
    <>
      {H("VIDEO 5", "Python Conditional Statements", "Decision Making with if, elif & else", C.blue)}

      <Reveal at={L[0]} out={L[3] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Complete AI Engineer Course 🚀" size={32} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 4 */}
      <Reveal at={L[1]} out={L[3] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video Recap: User Input & Strings ✅" size={30} color={C.cyan} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 24 }}>
        {[
          { name: "input() Function", desc: "Interactive keyboard inputs", c: C.blue, at: L[1] },
          { name: "Type Casting", desc: "int() and float() numeric conversion", c: C.cyan, at: L[1] + 6 },
          { name: "Indexing & Slicing", desc: "text[start:stop:step] & text[::-1]", c: C.violet, at: L[2] },
          { name: "Modern f-Strings", desc: "Clean variable formatting", c: C.green, at: L[2] + 6 },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[3] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={395} h={180} pad={20} ring={it.c}>
              <div style={{ fontSize: 28, fontWeight: 900, color: it.c }}>{it.name}</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Pillars of Video 5 */}
      <Reveal at={L[3]} dir="scale" style={{ left: 110, top: 200 }}>
        <div style={{ display: "flex", gap: 24, width: 1700 }}>
          <Card w={395} h={440} ring={C.blue} pad={24}>
            <div style={{ fontSize: 48 }}>🚦</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blue, marginTop: 10 }}>if Statement</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • True or False decisions<br />
              • Colon (:) importance<br />
              • 4-space Indentation
            </div>
          </Card>

          <Card w={395} h={440} ring={C.green} pad={24}>
            <div style={{ fontSize: 48 }}>🔀</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.green, marginTop: 10 }}>if-else & elif</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • Two-way road decisions<br />
              • Multiple choices with elif<br />
              • Traffic lights & Grading
            </div>
          </Card>

          <Card w={395} h={440} ring={C.violet} pad={24}>
            <div style={{ fontSize: 48 }}>🧩</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.violet, marginTop: 10 }}>Nested Decisions</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • Condition inside condition<br />
              • and, or, not operators<br />
              • pass placeholder keyword
            </div>
          </Card>

          <Card w={395} h={440} ring={C.cyan} pad={24}>
            <div style={{ fontSize: 48 }}>🏧</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.cyan, marginTop: 10 }}>Smart ATM Project</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • Real PIN verification<br />
              • Balance sufficiency check<br />
              • Practical interactive app
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "Welcome to Video 5 of our AI Engineer Course", C.blue],
          [3, "Today: Learn Decision Making with Conditional Statements", C.cyan],
          [7, "Understand if, elif, else in a simple, natural way", C.green],
          [10, "Build a Live Hands-On Smart ATM Withdrawal System", C.amber],
        ]}
        end={dur}
        y={800}
      />
    </>
  );
};

/* =========================================================================
   SCENE 2: What are Conditional Statements? (02)
   ========================================================================= */
export const G02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  return (
    <>
      {H("02", "What are Conditional Statements?", "How Programs Make Decisions in Real Life", C.cyan)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 200 }}>
        <div style={{ display: "flex", gap: 32, width: 1700 }}>
          {/* Real Life Analogy Card */}
          <Card w={830} h={480} ring={C.blue} pad={32}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontSize: 44 }}>🌧️</div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 900, color: C.blue }}>Real Life Decisions</div>
                <div style={{ fontSize: 20, color: C.sub, marginTop: 4 }}>Every decision starts with a condition</div>
              </div>
            </div>
            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ background: "rgba(31,107,255,0.06)", padding: "16px 20px", borderRadius: 16, borderLeft: `6px solid ${C.blue}` }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.ink }}>Rain Decision</div>
                <div style={{ fontSize: 19, color: C.sub, marginTop: 4 }}>If it rains --&gt; Take an umbrella. Else --&gt; Go normally.</div>
              </div>
              <div style={{ background: "rgba(16,185,129,0.06)", padding: "16px 20px", borderRadius: 16, borderLeft: `6px solid ${C.green}` }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.ink }}>Voting Eligibility</div>
                <div style={{ fontSize: 19, color: C.sub, marginTop: 4 }}>If age &gt;= 18 --&gt; Eligible to vote. Else --&gt; Not eligible.</div>
              </div>
              <div style={{ background: "rgba(245,158,11,0.06)", padding: "16px 20px", borderRadius: 16, borderLeft: `6px solid ${C.amber}` }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: C.ink }}>Shopping App Delivery</div>
                <div style={{ fontSize: 19, color: C.sub, marginTop: 4 }}>If cart &gt; 500 --&gt; Free Delivery! Else --&gt; Add Rs. 50 fee.</div>
              </div>
            </div>
          </Card>

          {/* Python 3 Keywords Card */}
          <Card w={830} h={480} ring={C.green} pad={32}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ fontSize: 44 }}>⚡</div>
              <div>
                <div style={{ fontSize: 32, fontWeight: 900, color: C.green }}>Python Decision Keywords</div>
                <div style={{ fontSize: 20, color: C.sub, marginTop: 4 }}>3 core keywords that control program flow</div>
              </div>
            </div>
            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ background: "rgba(31,107,255,0.08)", padding: "18px 20px", borderRadius: 16 }}>
                <div style={{ fontSize: 26, fontWeight: 900, color: C.blue }}>1. if statement</div>
                <div style={{ fontSize: 19, color: C.sub, marginTop: 4 }}>Executes a block of code ONLY if the condition is True.</div>
              </div>
              <div style={{ background: "rgba(245,158,11,0.08)", padding: "18px 20px", borderRadius: 16 }}>
                <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>2. elif (else if)</div>
                <div style={{ fontSize: 19, color: C.sub, marginTop: 4 }}>Checks alternate conditions if previous conditions were False.</div>
              </div>
              <div style={{ background: "rgba(16,185,129,0.08)", padding: "18px 20px", borderRadius: 16 }}>
                <div style={{ fontSize: 26, fontWeight: 900, color: C.green }}>3. else statement</div>
                <div style={{ fontSize: 19, color: C.sub, marginTop: 4 }}>Catch-all fallback if NONE of the above conditions were True.</div>
              </div>
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "Condition: A question whose answer is either True or False", C.cyan],
          [4, "Real-world apps constantly make decisions based on user conditions", C.blue],
          [7, "Python gives us 3 clean keywords: if, elif, and else", C.green],
        ]}
        end={dur}
        y={800}
      />
    </>
  );
};

/* =========================================================================
   SCENE 3: The if Statement & Indentation (03)
   ========================================================================= */
export const G03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  const code = [
    "# The if Statement in Python",
    "age = 20",
    "",
    "if age >= 18:                          # Note the colon (:) at the end!",
    "    print('You are eligible to vote!') # 4 spaces indentation",
    "",
    "print('Program completed.')           # Outside if (runs always)",
    "",
    "# What if age = 15?",
    "# Condition 15 >= 18 is False --> if block is SKIPPED!",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[11],
      lines: [
        T("python if_condition.py", L[11]),
        { t: "You are eligible to vote!", at: L[12], kind: "ok" },
        { t: "Program completed.", at: L[13], kind: "ok" },
        { t: "--> (When age = 15: only 'Program completed' prints!)", at: L[14], kind: "dim" },
      ],
    },
  ];

  return (
    <>
      {H("03", "The if Statement & Indentation", "Syntax, Colon (:) and the 4-Space Indentation Rule", C.blue)}

      <Stage
        at={L[0]}
        file="if_condition.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 3, from: L[3], to: L[6], color: C.amber },
          { line: 4, from: L[6], to: L[10], color: C.green },
          { line: 6, from: L[10], to: L[14], color: C.blue },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "Syntax: if condition: (Never forget the colon :)", C.blue],
          [5, "Indentation: 4 spaces inside tells Python this line belongs to if", C.green],
          [11, "If condition is True --> Runs the indented code block", C.cyan],
          [14, "If condition is False --> Skips the block and moves forward", C.amber],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 4: The if-else Statement (04)
   ========================================================================= */
export const G04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  const code = [
    "# The if-else Statement (Two-Way Decision)",
    "marks = int(input('Enter your marks: '))",
    "",
    "if marks >= 35:",
    "    print('Congratulations! You passed the exam.')",
    "else:",
    "    print('Sorry, you failed. Better luck next time.')",
    "",
    "# else never takes a condition! It runs automatically if 'if' is False.",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[8],
      lines: [
        T("python exam_result.py", L[8]),
        { t: "Enter your marks: ", at: L[9], kind: "ask", ans: "50", ansAt: L[9] + 3 },
        { t: "Congratulations! You passed the exam.", at: L[9] + 6, kind: "ok" },
        T("python exam_result.py", L[10]),
        { t: "Enter your marks: ", at: L[10] + 3, kind: "ask", ans: "28", ansAt: L[10] + 6 },
        { t: "Sorry, you failed. Better luck next time.", at: L[10] + 9, kind: "cmd" },
      ],
    },
  ];

  return (
    <>
      {H("04", "The if-else Statement", "Two-Way Decision: True Path vs False Path", C.green)}

      <Stage
        at={L[0]}
        file="exam_result.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 3, from: L[4], to: L[6], color: C.green },
          { line: 5, from: L[6], to: L[9], color: C.rose },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "if-else is like a two-way road: One path is guaranteed to execute", C.green],
          [4, "if marks >= 35 --> Pass message executes", C.cyan],
          [7, "else: has NO condition, automatically executes if condition is False", C.amber],
          [11, "Guarantees clean handling for both success and failure cases", C.blue],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 5: Multiple Choices with if-elif-else (05)
   ========================================================================= */
export const G05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  const code = [
    "# Multiple Choices with if-elif-else (Traffic Light)",
    "light = input('Enter traffic light color: ').lower()",
    "",
    "if light == 'red':",
    "    print('STOP! The signal is Red.')",
    "elif light == 'yellow':",
    "    print('GET READY! The signal is Yellow.')",
    "elif light == 'green':",
    "    print('GO! The signal is Green.')",
    "else:",
    "    print('Invalid signal color entered!')",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[8],
      lines: [
        T("python traffic.py", L[8]),
        { t: "Enter traffic light color: ", at: L[9], kind: "ask", ans: "green", ansAt: L[9] + 3 },
        { t: "GO! The signal is Green.", at: L[9] + 6, kind: "ok" },
      ],
    },
  ];

  return (
    <>
      {H("05", "Multiple Choices with if-elif-else", "Checking Sequential Conditions · Traffic Signals & Grades", C.amber)}

      <Stage
        at={L[0]}
        file="traffic.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[9]}
        hl={[
          { line: 3, from: L[4], to: L[6], color: C.rose },
          { line: 5, from: L[6], to: L[7], color: C.amber },
          { line: 7, from: L[7], to: L[9], color: C.green },
          { line: 9, from: L[9], to: L[12], color: C.cyan },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "elif stands for 'else if' — used when there are 3 or more options", C.amber],
          [4, "Python evaluates from top to bottom sequentially", C.blue],
          [9, "As soon as ONE condition matches, it executes and skips the rest!", C.green],
          [12, "Final else catches any unexpected or invalid inputs", C.cyan],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 6: Nested if Statements (06)
   ========================================================================= */
export const G06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  const code = [
    "# Nested if: A condition inside another condition",
    "is_pin_correct = True",
    "account_balance = 5000",
    "withdraw_amount = 2000",
    "",
    "if is_pin_correct:",
    "    print('PIN Verified successfully!')",
    "    if withdraw_amount <= account_balance:   # Nested check inside!",
    "        print('Please collect your cash.')",
    "    else:",
    "        print('Insufficient balance!')",
    "else:",
    "    print('Incorrect PIN. Card blocked!')",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[7],
      lines: [
        T("python nested_check.py", L[7]),
        { t: "PIN Verified successfully!", at: L[8], kind: "ok" },
        { t: "Please collect your cash.", at: L[10], kind: "ok" },
      ],
    },
  ];

  return (
    <>
      {H("06", "Nested if Statements", "Multi-Stage Verification: PIN Check First, Then Balance", C.violet)}

      <Stage
        at={L[0]}
        file="nested_check.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[8]}
        hl={[
          { line: 5, from: L[5], to: L[8], color: C.blue },
          { line: 7, from: L[8], to: L[11], color: C.green },
          { line: 11, from: L[11], to: L[14], color: C.rose },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "Nested if: Placing a condition inside an existing if block", C.violet],
          [4, "Real analogy: Movie ticket check first, then seat allocation", C.blue],
          [8, "ATM flow: PIN verified first, then funds availability is checked", C.green],
          [12, "Python uses indentation depth to identify which else matches which if", C.cyan],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 7: Logical Operators in Conditions (07)
   ========================================================================= */
export const G07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  const code = [
    "# Combining Conditions with Logical Operators",
    "age = 22",
    "has_license = True",
    "",
    "# 1. and operator (Both must be True)",
    "if age >= 18 and has_license:",
    "    print('Eligible to drive a car.')",
    "",
    "# 2. or operator (Any one True is enough)",
    "is_weekend = True",
    "is_holiday = False",
    "if is_weekend or is_holiday:",
    "    print('No alarm today, enjoy your holiday!')",
    "",
    "# 3. not operator (Reverses boolean)",
    "is_logged_in = False",
    "if not is_logged_in:",
    "    print('Please login first.')",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[5],
      lines: [
        T("python logical_conditions.py", L[5]),
        { t: "Eligible to drive a car.", at: L[6], kind: "ok" },
        { t: "No alarm today, enjoy your holiday!", at: L[8], kind: "ok" },
        { t: "Please login first.", at: L[10], kind: "ok" },
      ],
    },
  ];

  return (
    <>
      {H("07", "Logical Operators in Conditions", "Combining Rules with and, or, not", C.cyan)}

      <Stage
        at={L[0]}
        file="logical_conditions.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[8]}
        hl={[
          { line: 5, from: L[2], to: L[5], color: C.blue },
          { line: 11, from: L[5], to: L[8], color: C.green },
          { line: 16, from: L[8], to: L[11], color: C.amber },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "and: Both conditions must be True simultaneously", C.blue],
          [5, "or: Any single condition being True makes the entire check True", C.green],
          [8, "not: Reverses True to False, and False to True", C.amber],
          [10, "Eliminates messy nested ifs and makes code clean and readable", C.cyan],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 8: The pass Statement & Truthy Checks (08)
   ========================================================================= */
export const G08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  const code = [
    "# The pass Statement (Placeholder)",
    "score = 95",
    "if score > 90:",
    "    pass   # TODO: Implement special bonus logic later without syntax error!",
    "else:",
    "    print('Standard score.')",
    "",
    "# Python Truthy and Falsy in Conditions",
    "username = input('Enter username: ')",
    "if username:             # Clean! Automatically True if string is non-empty",
    "    print('Welcome,', username)",
    "else:                    # Empty string '' is naturally Falsy (False)",
    "    print('Username cannot be empty!')",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[7],
      lines: [
        T("python pass_truthy.py", L[7]),
        { t: "Enter username: ", at: L[8], kind: "ask", ans: "anand", ansAt: L[8] + 3 },
        { t: "Welcome, anand", at: L[9], kind: "ok" },
      ],
    },
  ];

  return (
    <>
      {H("08", "pass Statement & Truthy Checks", "Safe Placeholders · Clean Pythonic Style", C.rose)}

      <Stage
        at={L[0]}
        file="pass_truthy.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[7]}
        hl={[
          { line: 3, from: L[2], to: L[6], color: C.rose },
          { line: 9, from: L[7], to: L[11], color: C.green },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "pass statement acts as an empty placeholder so code does not crash", C.rose],
          [4, "Leaves room to implement future logic safely", C.amber],
          [7, "Truthy check: if username: checks non-empty text naturally", C.green],
          [10, "No need to write username != '': Clean Pythonic programming style", C.cyan],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 9: Mini-Project: Smart ATM System (09)
   ========================================================================= */
export const G09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  const code = [
    "# Smart ATM Cash Withdrawal System",
    "correct_pin = '4321'",
    "account_balance = 10000.0",
    "",
    "entered_pin = input('Enter your 4-digit PIN: ').strip()",
    "",
    "if entered_pin == correct_pin:",
    "    amount = float(input('Enter amount to withdraw (INR): '))",
    "    if amount <= 0:",
    "        print('Error: Amount must be greater than zero!')",
    "    elif amount > account_balance:",
    "        print(f'Insufficient funds! Balance: Rs. {account_balance:,.2f}')",
    "    else:",
    "        account_balance -= amount",
    "        print(f'Collect Cash: Rs. {amount:,.2f}')",
    "        print(f'Remaining Balance: Rs. {account_balance:,.2f}')",
    "else:",
    "    print('Security Alert: Incorrect PIN! Card temporarily locked.')",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[5],
      lines: [
        T("python atm_system.py", L[5]),
        { t: "Enter your 4-digit PIN: ", at: L[6], kind: "ask", ans: "4321", ansAt: L[6] + 3 },
        { t: "Enter amount to withdraw (INR): ", at: L[7], kind: "ask", ans: "3500", ansAt: L[7] + 3 },
        { t: "Collect Cash: Rs. 3,500.00", at: L[11], kind: "ok" },
        { t: "Remaining Balance: Rs. 6,500.00", at: L[12], kind: "ok" },
      ],
    },
  ];

  return (
    <>
      {H("09", "Mini-Project: Smart ATM System", "Real-World Interactive PIN & Cash Dispenser", C.cyan)}

      <Stage
        at={L[0]}
        file="atm_system.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[7]}
        hl={[
          { line: 6, from: L[6], to: L[8], color: C.blue },
          { line: 8, from: L[8], to: L[10], color: C.rose },
          { line: 10, from: L[9], to: L[11], color: C.amber },
          { line: 12, from: L[11], to: L[14], color: C.green },
          { line: 16, from: L[12], to: L[15], color: C.rose },
        ]}
        term={term}
        fs={23}
        lh={33}
      />

      <Seq
        L={L}
        items={[
          [0, "Hands-on Project: Smart ATM Cash Dispenser & Security Verification", C.cyan],
          [6, "Stage 1: Verify 4-digit security PIN match", C.blue],
          [8, "Stage 2: Check amount > 0 and balance sufficiency", C.amber],
          [11, "Stage 3: Deduct funds and dispense cash cleanly", C.green],
          [16, "All conditional concepts seamlessly combined in one practical script!", C.cyan],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 10: Common Mistakes & Best Practices (10)
   ========================================================================= */
export const G10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  return (
    <>
      {H("10", "Common Mistakes & Best Practices", "3 Common Traps Beginners Face with Conditionals", C.rose)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 190 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, width: 1700 }}>
          <Card w={835} h={250} ring={C.rose} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>⚠️</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.rose }}>Mistake 1: Missing Colon (:)</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: "monospace" }}>
              if age &gt;= 18 <span style={{ color: C.rose, fontWeight: 800 }}>--&gt; SyntaxError: expected ':'</span><br />
              <span style={{ color: C.green, fontWeight: 800 }}>Fix:</span> Always place a colon at the end of if, elif, and else lines!
            </div>
          </Card>

          <Card w={835} h={250} ring={C.amber} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>📏</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>Mistake 2: Inconsistent Indentation</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: "monospace" }}>
              Mixing 2 spaces and 4 spaces causes <span style={{ color: C.rose, fontWeight: 800 }}>IndentationError</span>.<br />
              <span style={{ color: C.green, fontWeight: 800 }}>Best Practice:</span> Use standard 4 spaces indentation for all lines inside a block.
            </div>
          </Card>

          <Card w={835} h={250} ring={C.cyan} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>⚖️</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.cyan }}>Mistake 3: Single '=' vs Double '=='</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: "monospace" }}>
              if age = 18: <span style={{ color: C.rose, fontWeight: 800 }}>--&gt; SyntaxError: cannot assign to comparison</span><br />
              <span style={{ color: C.green, fontWeight: 800 }}>Fix:</span> '=' is for assignment. '==' is for comparison!
            </div>
          </Card>

          <Card w={835} h={250} ring={C.violet} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>✨</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.violet }}>Best Practice: Natural Boolean Style</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: "monospace" }}>
              Avoid: if is_logged_in == True:<br />
              <span style={{ color: C.green, fontWeight: 800 }}>Prefer:</span> if is_logged_in: (clean, readable, and Pythonic!)
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "3 Common Beginner Traps & How to Write Clean Code", C.rose],
          [1, "Always remember the colon (:) at the end of conditional lines", C.rose],
          [2, "Keep 4 spaces indentation consistent across all lines in a block", C.amber],
          [4, "Use '==' for comparison; '=' is only for variable assignment", C.cyan],
          [6, "Write clean conditions: if is_valid: instead of == True", C.violet],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 11: Summary & Homework (11)
   ========================================================================= */
export const G11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  return (
    <>
      {H("11", "Summary, Homework & Next Steps", "Mastery Check · Video 6 Teaser", C.blue)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 190 }}>
        <div style={{ display: "flex", gap: 24, width: 1700 }}>
          {/* Homework Challenge Card */}
          <Card w={1050} h={520} ring={C.blue} pad={28}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.blue }}>📚 3 Practical Homework Tasks</div>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ background: "rgba(31,107,255,0.06)", padding: "16px 20px", borderRadius: 16, borderLeft: `6px solid ${C.blue}` }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.ink }}>Task 1: Even or Odd Checker</div>
                <div style={{ fontSize: 20, color: C.sub, marginTop: 4 }}>
                  Accept a number from the user. If num % 2 == 0 print 'Even number', else print 'Odd number'.
                </div>
              </div>
              <div style={{ background: "rgba(139,92,246,0.06)", padding: "16px 20px", borderRadius: 16, borderLeft: `6px solid ${C.violet}` }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.ink }}>Task 2: Leap Year Checker</div>
                <div style={{ fontSize: 20, color: C.sub, marginTop: 4 }}>
                  Take a year as input from user and determine if it is a Leap Year using conditional statements.
                </div>
              </div>
              <div style={{ background: "rgba(16,185,129,0.06)", padding: "16px 20px", borderRadius: 16, borderLeft: `6px solid ${C.green}` }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.ink }}>Task 3: Movie Ticket Pricing Engine</div>
                <div style={{ fontSize: 20, color: C.sub, marginTop: 4 }}>
                  Take user age: under 5 is Free, 5 to 18 is Rs. 150, 18+ is Rs. 250. Print the final ticket price.
                </div>
              </div>
            </div>
          </Card>

          {/* Next Video Preview */}
          <Card w={625} h={520} ring={C.cyan} pad={28} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <Pill text="NEXT VIDEO TEASER 🎬" color={C.cyan} size={24} solid />
              <div style={{ fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 24, lineHeight: 1.3 }}>
                Video 6: Python Loops (for & while)
              </div>
              <div style={{ fontSize: 21, color: C.sub, marginTop: 16, lineHeight: 1.6 }}>
                • for loops & range() function<br />
                • while loops & loop conditions<br />
                • break, continue, and pass<br />
                • Multiplication Table Generator
              </div>
            </div>
            <div style={{ padding: "14px 20px", borderRadius: 16, background: `${C.cyan}18`, color: C.blue, fontWeight: 800, fontSize: 22, textAlign: "center" }}>
              Keep Practicing · Build Real Software!
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "Congratulations! You have mastered Decision Making in Python", C.blue],
          [2, "Complete the 3 practical Homework Tasks in your VS Code editor", C.violet],
          [7, "Next Video: Python Loops — for loops, while loops, and range()", C.cyan],
        ]}
        end={dur}
        y={770}
      />
    </>
  );
};
