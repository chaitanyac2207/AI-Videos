# -*- coding: utf-8 -*-
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)

tsx_path = "src/AICourseV3/scenes/all.tsx"

content = '''import React from "react";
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
   SCENE 1: Course Intro & Recap (01)
   ========================================================================= */
export const C01: React.FC<P> = ({ dur }) => {
  const L = Ls(0, dur);
  return (
    <>
      {H("VIDEO 3", "Python Variables, Data Types & Memory Internals", "Foundations of AI Programming", C.blue)}

      <Reveal at={L[0]} out={L[3] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="AI Engineer Course — Python Foundation 🚀" size={32} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 2 */}
      <Reveal at={L[1]} out={L[3] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video Recap: Setup Complete ✅" size={30} color={C.cyan} />
      </Reveal>

      {/* Synchronized with voiceover line 1 & line 2 */}
      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 24 }}>
        {[
          { name: "Python 3.13", desc: "Installed & PATH configured", c: C.blue, at: L[1] + 10 },
          { name: "Visual Studio Code", desc: "Python Extension enabled", c: C.cyan, at: L[1] + 80 },
          { name: "Git & GitHub Setup", desc: "Version control & GitHub configured", c: C.violet, at: L[1] + 160 },
          { name: "hello.py Executed", desc: "First program verified", c: C.green, at: L[2] + 45 },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[3] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={395} h={180} pad={20} ring={it.c}>
              <div style={{ fontSize: 28, fontWeight: 900, color: it.c }}>{it.name}</div>
              <div style={{ fontSize: 21, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Masterclass Pillars for Video 3 */}
      <Reveal at={L[3]} dir="scale" style={{ left: 110, top: 200 }}>
        <div style={{ display: "flex", gap: 24, width: 1700 }}>
          <Card w={395} h={440} ring={C.blue} pad={24}>
            <div style={{ fontSize: 48 }}>🏷️</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.blue, marginTop: 10 }}>Variables & Memory</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • Dynamic typing in RAM<br />
              • Variable as pointer label<br />
              • PEP 8 snake_case rules
            </div>
          </Card>

          <Card w={395} h={440} ring={C.cyan} pad={24}>
            <div style={{ fontSize: 48 }}>📊</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.cyan, marginTop: 10 }}>5 Core Data Types</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • int, float, str, bool, None<br />
              • Memory limit differences<br />
              • type() runtime inspection
            </div>
          </Card>

          <Card w={395} h={440} ring={C.violet} pad={24}>
            <div style={{ fontSize: 48 }}>🧠</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.violet, marginTop: 10 }}>RAM & Mutability</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • id() address inspection<br />
              • Small Integer Caching<br />
              • Mutable vs Immutable
            </div>
          </Card>

          <Card w={395} h={440} ring={C.green} pad={24}>
            <div style={{ fontSize: 48 }}>🤖</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.green, marginTop: 10 }}>AI Job Portfolio</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5 }}>
              • Value vs Identity comparison<br />
              • Attention binary masks<br />
              • AI Token Cost Calculator
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "Welcome to the AI Engineer Masterclass", C.blue],
          [3, "Today: Master Variables, Data Types & RAM Internals", C.cyan],
          [7, "Explore Object References & Dynamic Typing", C.violet],
          [10, "Deep Dive: '==' Value vs 'is' Identity Distinction", C.amber],
          [11, "Build Hands-on AI Token & Billing Calculator", C.green],
        ]}
        end={dur}
        y={800}
      />
    </>
  );
};

/* =========================================================================
   SCENE 2: What is a Variable? (Memory Model & Rules) (02)
   ========================================================================= */
export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  const code = [
    "# Variables in Python (Dynamic Typing)",
    "age = 25              # Python creates int object 25, points 'age' to it",
    "user_age = age        # 'user_age' points to the EXACT same object!",
    "",
    "# Variable Naming Rules (PEP 8)",
    "model_name = 'GPT-4o' # Valid: letters, numbers, underscores",
    "learning_rate = 0.001 # Valid: snake_case for AI hyperparameters",
    "_hidden_state = 128   # Valid: leading underscore for private/internal",
    "",
    "print('age:', age)",
    "print('user_age:', user_age)",
    "print('model:', model_name)",
  ];

  return (
    <>
      {H("02", "What is a Variable? (Memory Model)", "Variables as Labels pointing to Objects in RAM", C.cyan)}

      <Stage
        at={L[1]}
        file="variables.py"
        code={code}
        typeFrom={L[1]}
        typeTo={L[5]}
        hl={[
          { line: 0, from: L[6], to: L[7], color: C.sub, trace: "Comment: Explains variables in Python" },
          { line: 1, from: L[7], to: L[8], color: C.cyan, trace: "RAM: 'age' points to integer 25" },
          { line: 2, from: L[8], to: L[9], color: C.blue, trace: "RAM: 'user_age' points to same 25" },
          { line: 4, from: L[9], to: L[10], color: C.sub, trace: "PEP 8: Python style guide rules" },
          { line: 5, from: L[10], to: L[11], color: C.green, trace: "String text assigned to model_name" },
          { line: 6, from: L[11], to: L[12], color: C.amber, trace: "PEP 8 snake_case: learning_rate" },
          { line: 7, from: L[12], to: L[13], color: C.violet, trace: "Valid leading underscore variable name" },
          { line: 9, from: L[13], to: L[14], color: C.cyan, trace: "print('age:', age)" },
          { line: 10, from: L[13], to: L[14], color: C.blue, trace: "print('user_age:', user_age)" },
          { line: 11, from: L[13], to: L[14], color: C.green, trace: "print('model:', model_name)" },
        ]}
        term={[
          {
            at: L[14],
            lines: [
              T("python variables.py", L[14]),
              { t: "age: 25", at: L[14] + 4, kind: "ok" },
              { t: "user_age: 25", at: L[14] + 8, kind: "ok" },
              { t: "model: GPT-4o", at: L[14] + 12, kind: "ok" },
            ],
          },
        ]}
      />

      <Seq
        L={L}
        items={[
          [0, "Variables are NOT boxes: They are Labels pointing to RAM objects", C.cyan],
          [3, "Python is Dynamically Typed: No datatype declaration required", C.blue],
          [7, "user_age = age points to the same object in RAM", C.violet],
          [9, "Rule: Variable names must start with a letter or underscore", C.amber],
          [14, "PEP 8 Standard: Always use snake_case for AI engineering code", C.green],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 3: Fundamental Primitive Data Types (03)
   ========================================================================= */
export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  const code = [
    "# 5 Fundamental Primitive Data Types in Python",
    "batch_size = 32              # int: whole numbers (unlimited precision)",
    "loss_value = 0.0428          # float: decimal numbers (model loss / weights)",
    "prompt_text = 'Explain AI'  # str: text / tokens (Unicode supported)",
    "is_training = True           # bool: True or False (flags / conditions)",
    "checkpoint = None            # NoneType: represents missing / null data",
    "",
    "print(type(batch_size))      # <class 'int'>",
    "print(type(loss_value))      # <class 'float'>",
    "print(type(prompt_text))     # <class 'str'>",
    "print(type(is_training))     # <class 'bool'>",
    "print(type(checkpoint))      # <class 'NoneType'>",
  ];

  return (
    <>
      {H("03", "Fundamental Primitive Data Types", "int, float, str, bool, NoneType & type()", C.blue)}

      <Stage
        at={L[0]}
        file="data_types.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[8]}
        hl={[
          { line: 0, from: L[9], to: L[10], color: C.sub, trace: "Comment: 5 fundamental primitive data types" },
          { line: 1, from: L[10], to: L[11], color: C.blue, trace: "int: whole number (batch_size = 32)" },
          { line: 2, from: L[11], to: L[12], color: C.cyan, trace: "float: decimal number (loss_value = 0.0428)" },
          { line: 3, from: L[12], to: L[13], color: C.green, trace: "str: prompt text ('Explain AI')" },
          { line: 4, from: L[12], to: L[13], color: C.amber, trace: "bool: True or False flag" },
          { line: 5, from: L[12], to: L[13], color: C.violet, trace: "NoneType: missing or uninitialized data" },
          { line: 7, from: L[13], to: L[14], color: C.blue, trace: "type(batch_size) ➔ <class 'int'>" },
          { line: 8, from: L[13], to: L[14], color: C.cyan, trace: "type(loss_value) ➔ <class 'float'>" },
          { line: 9, from: L[13], to: L[14], color: C.green, trace: "type(prompt_text) ➔ <class 'str'>" },
          { line: 10, from: L[13], to: L[14], color: C.amber, trace: "type(is_training) ➔ <class 'bool'>" },
          { line: 11, from: L[13], to: L[14], color: C.violet, trace: "type(checkpoint) ➔ <class 'NoneType'>" },
        ]}
        term={[
          {
            at: L[14],
            lines: [
              T("python data_types.py", L[14]),
              { t: "<class 'int'>", at: L[14] + 3, kind: "ok" },
              { t: "<class 'float'>", at: L[14] + 6, kind: "ok" },
              { t: "<class 'str'>", at: L[14] + 9, kind: "ok" },
              { t: "<class 'bool'>", at: L[14] + 12, kind: "ok" },
              { t: "<class 'NoneType'>", at: L[14] + 15, kind: "ok" },
            ],
          },
        ]}
      />

      <Seq
        L={L}
        items={[
          [0, "5 Core Primitive Data Types for AI Engineering", C.blue],
          [1, "int: Arbitrary precision in Python 3 (No integer overflow)", C.blue],
          [3, "float: Model weights, gradients & loss values", C.cyan],
          [5, "str: Unicode tokens & prompt texts in NLP", C.green],
          [7, "bool: Capitalized True / False for conditional logic", C.amber],
          [10, "NoneType: Missing values and uninitialized weights in ML", C.violet],
          [12, "type() function inspects runtime datatype in terminal", C.blue],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 4: Deep Dive: Memory Internals & id() (04)
   ========================================================================= */
export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  const code = [
    "# Python Memory Internals & Integer Interning",
    "a = 100",
    "b = 100",
    "print('id(a):', id(a))",
    "print('id(b):', id(b))",
    "print('Same memory slot?', a is b)   # True (Cached: -5 to 256)",
    "",
    "# Large integers outside the cache range",
    "x = 10000",
    "y = 10000",
    "print('x is y (Large)?', x is y)      # May point to different RAM slots",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[7],
      lines: [
        T("python memory_internals.py", L[7]),
        { t: "id(a): 140726189254320", at: L[7] + 5, kind: "ok" },
        { t: "id(b): 140726189254320", at: L[7] + 8, kind: "ok" },
        { t: "Same memory slot? True", at: L[8], kind: "ok" },
        { t: "x is y (Large)? False (Separate RAM objects)", at: L[12], kind: "dim" },
      ],
    },
  ];

  return (
    <>
      {H("04", "Deep Dive: Memory Internals & id()", "Everything is an Object in RAM · Integer Interning", C.violet)}

      <Stage
        at={L[0]}
        file="memory_internals.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 0, from: L[4], to: L[5], color: C.sub, trace: "Comment: Python Memory Internals" },
          { line: 1, from: L[5], to: L[6], color: C.cyan, trace: "a = 100 (Allocates memory slot)" },
          { line: 2, from: L[5], to: L[6], color: C.blue, trace: "b = 100 (Reuses cached -5 to 256 slot)" },
          { line: 3, from: L[6], to: L[7], color: C.violet, trace: "id(a) ➔ Memory address in RAM" },
          { line: 4, from: L[6], to: L[7], color: C.violet, trace: "id(b) ➔ Same exact address in RAM!" },
          { line: 5, from: L[7], to: L[9], color: C.green, trace: "a is b ➔ True (Small Integer Caching)" },
          { line: 8, from: L[11], to: L[12], color: C.amber, trace: "x = 10000 (Outside -5 to 256 cache)" },
          { line: 9, from: L[11], to: L[12], color: C.amber, trace: "y = 10000 (Allocates separate slot)" },
          { line: 10, from: L[12], to: L[14], color: C.rose, trace: "x is y ➔ False (Separate RAM objects)" },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "Rule: 'Everything is an Object' in Python's Heap Memory", C.violet],
          [2, "id(var) returns the unique RAM address of the object", C.cyan],
          [7, "Small Integer Caching: Numbers -5 to 256 are pre-allocated in RAM", C.green],
          [11, "Reference Counting & Garbage Collector automatically frees unused RAM", C.amber],
          [13, "Crucial foundation for memory-efficient AI pipeline engineering", C.blue],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 5: Mutability vs Immutability (Core AI Concept) (05)
   ========================================================================= */
export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  const code = [
    "# Immutable Types: int, float, str, tuple, bool",
    "x = 10",
    "print('Original id(x):', id(x))",
    "",
    "x = x + 1    # Creates a NEW integer object 11 in RAM!",
    "print('Modified id(x):', id(x))  # Completely different memory address!",
    "",
    "# Strings are also strictly immutable",
    "name = 'Python'",
    "# name[0] = 'J'  --> TypeError: 'str' object does not support item assignment",
    "",
    "# Why Immutability matters in AI:",
    "# Hyperparameters & model configs stay thread-safe and deterministic",
  ];

  const term: { at: number; lines: TL[] }[] = [
    {
      at: L[7],
      lines: [
        T("python immutability.py", L[7]),
        { t: "Original id(x): 140726189251440", at: L[7] + 6, kind: "dim" },
        { t: "Modified id(x): 140726189251472", at: L[8], kind: "ok" },
        { t: "--> Address changed: New object created in RAM!", at: L[8] + 6, kind: "ok" },
      ],
    },
  ];

  return (
    <>
      {H("05", "Mutability vs Immutability", "Why Immutable Objects guarantee AI Thread-Safety", C.rose)}

      <Stage
        at={L[0]}
        file="immutability.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 0, from: L[4], to: L[5], color: C.sub, trace: "Comment: Immutable data types" },
          { line: 1, from: L[5], to: L[6], color: C.blue, trace: "Initial x = 10 in RAM" },
          { line: 2, from: L[5], to: L[6], color: C.cyan, trace: "print('Original id(x):', id(x))" },
          { line: 4, from: L[6], to: L[7], color: C.rose, trace: "x = x + 1 ➔ Creates NEW object 11 in RAM!" },
          { line: 5, from: L[7], to: L[9], color: C.rose, trace: "id(x) address changed completely (Immutable!)" },
          { line: 7, from: L[9], to: L[10], color: C.sub, trace: "Comment: Strings are strictly immutable" },
          { line: 8, from: L[10], to: L[11], color: C.amber, trace: "name = 'Python'" },
          { line: 9, from: L[10], to: L[11], color: C.rose, trace: "TypeError: 'str' does not support assignment" },
          { line: 11, from: L[11], to: L[12], color: C.green, trace: "Comment: Immutability ensures thread-safety" },
        ]}
        term={term}
      />

      <Seq
        L={L}
        items={[
          [0, "Mutable: Modifiable in-place | Immutable: Cannot be modified", C.rose],
          [2, "int, float, str, tuple, bool are 100% Immutable in Python", C.cyan],
          [6, "x += 1 creates a new memory object, never changes the original", C.blue],
          [9, "Strings are immutable: Protects token sequences in NLP pipelines", C.amber],
          [11, "Immutable configs prevent race conditions in parallel AI workers", C.green],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 6: Type Casting (Implicit vs Explicit) (06)
   ========================================================================= */
export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  const code = [
    "# 1. Implicit Type Conversion (Automatic)",
    "a = 10        # int",
    "b = 2.5       # float",
    "c = a + b     # Python auto-promotes to float: 12.5",
    "",
    "# 2. Explicit Type Conversion (Manual Casting)",
    "raw_tokens = '1500'           # string received from API JSON payload",
    "token_count = int(raw_tokens) # explicitly cast to int for math",
    "learning_rate = float('0.001')# float casting",
    "",
    "# 3. Truthy vs Falsy Values",
    "# Falsy:  bool(0) -> False, bool('') -> False, bool(None) -> False",
    "# Truthy: bool(1) -> True,  bool('AI') -> True, bool([1]) -> True",
  ];

  return (
    <>
      {H("06", "Type Casting & Conversions", "Implicit promotion, Explicit casting & Truthy/Falsy rules", C.amber)}

      <Stage
        at={L[0]}
        file="type_casting.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[5]}
        hl={[
          { line: 0, from: L[2], to: L[4], color: C.sub, trace: "Comment: Implicit Type Conversion" },
          { line: 1, from: L[2], to: L[4], color: C.cyan, trace: "a = 10 (int)" },
          { line: 2, from: L[2], to: L[4], color: C.blue, trace: "b = 2.5 (float)" },
          { line: 3, from: L[2], to: L[4], color: C.green, trace: "c = a + b ➔ 12.5 (auto float)" },
          { line: 5, from: L[4], to: L[5], color: C.sub, trace: "Comment: Explicit Type Conversion" },
          { line: 6, from: L[5], to: L[6], color: C.amber, trace: "raw_tokens = '1500' (string)" },
          { line: 7, from: L[6], to: L[7], color: C.cyan, trace: "int('1500') ➔ 1500 (integer)" },
          { line: 8, from: L[7], to: L[8], color: C.green, trace: "float('0.001') ➔ 0.001 (float)" },
          { line: 10, from: L[8], to: L[10], color: C.sub, trace: "Comment: Truthy vs Falsy Values" },
          { line: 11, from: L[10], to: L[11], color: C.rose, trace: "Falsy: 0, '', None ➔ False" },
          { line: 12, from: L[11], to: L[12], color: C.green, trace: "Truthy: 1, 'AI', [1] ➔ True" },
        ]}
        term={[
          {
            at: L[12],
            lines: [
              T("python type_casting.py", L[12]),
              { t: "c = 12.5 (Type: <class 'float'>)", at: L[12] + 4, kind: "ok" },
              { t: "token_count + 500 = 2000", at: L[12] + 8, kind: "ok" },
              { t: "bool('') => False | bool('AI') => True", at: L[12] + 12, kind: "ok" },
            ],
          },
        ]}
      />

      <Seq
        L={L}
        items={[
          [0, "Implicit Casting: Python promotes int to float automatically", C.blue],
          [4, "Explicit Casting: Always convert raw API JSON strings with int(), float()", C.cyan],
          [8, "Truthy vs Falsy: 7 Falsy values (0, 0.0, '', None, [], (), {})", C.amber],
          [10, "Truthy values: Any non-zero number or non-empty string", C.green],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 7: Arithmetic & Augmented Assignment Operators (07)
   ========================================================================= */
export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  const code = [
    "# Arithmetic & Augmented Operators in AI",
    "print(10 / 2)    # 5.0  (Float Division: ALWAYS returns float)",
    "print(10 // 3)   # 3    (Floor Division: integer part only)",
    "print(10 % 3)    # 1    (Modulus: remainder, useful for epoch logging)",
    "print(2 ** 8)    # 256  (Exponentiation: power calculations)",
    "",
    "# Augmented Assignment in Machine Learning Updates:",
    "weight = 1.0",
    "learning_rate = 0.01",
    "gradient = 0.5",
    "weight -= learning_rate * gradient  # Shorthand for weight = weight - ...",
    "print('Updated Weight:', round(weight, 4))",
  ];

  return (
    <>
      {H("07", "Arithmetic & Augmented Operators", "/ (float), // (floor), % (modulo), ** (power), and -=", C.green)}

      <Stage
        at={L[0]}
        file="arithmetic.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[5]}
        hl={[
          { line: 0, from: L[1], to: L[2], color: C.sub, trace: "Comment: Arithmetic & Augmented Operators" },
          { line: 1, from: L[2], to: L[3], color: C.cyan, trace: "10 / 2 ➔ 5.0 (Float Division)" },
          { line: 2, from: L[3], to: L[4], color: C.blue, trace: "10 // 3 ➔ 3 (Floor Division)" },
          { line: 3, from: L[4], to: L[5], color: C.amber, trace: "10 % 3 ➔ 1 (Modulus / Remainder)" },
          { line: 4, from: L[5], to: L[6], color: C.violet, trace: "2 ** 8 ➔ 256 (Exponentiation)" },
          { line: 6, from: L[6], to: L[7], color: C.sub, trace: "Comment: Augmented Assignment" },
          { line: 7, from: L[7], to: L[8], color: C.blue, trace: "weight = 1.0" },
          { line: 8, from: L[7], to: L[8], color: C.cyan, trace: "learning_rate = 0.01" },
          { line: 9, from: L[7], to: L[8], color: C.amber, trace: "gradient = 0.5" },
          { line: 10, from: L[8], to: L[10], color: C.green, trace: "weight -= lr * grad (Augmented Update)" },
          { line: 11, from: L[10], to: L[11], color: C.green, trace: "print('Updated Weight:', 0.995)" },
        ]}
        term={[
          {
            at: L[11],
            lines: [
              T("python arithmetic.py", L[11]),
              { t: "10 / 2  => 5.0", at: L[11] + 3, kind: "ok" },
              { t: "10 // 3 => 3", at: L[11] + 6, kind: "ok" },
              { t: "2 ** 8  => 256", at: L[11] + 9, kind: "ok" },
              { t: "Updated Weight: 0.995", at: L[11] + 12, kind: "ok" },
            ],
          },
        ]}
      />

      <Seq
        L={L}
        items={[
          [0, "7 Core Operator Categories in Python", C.blue],
          [2, "/ ALWAYS returns a float in Python 3 (e.g., 10 / 2 = 5.0)", C.cyan],
          [3, "// Floor division discards decimals, % Modulo returns remainder", C.amber],
          [7, "Augmented Assignment (w -= lr * grad) optimizes AI gradient descent steps", C.green],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 8: Comparison & Identity Operators (08)
   ========================================================================= */
export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  const code = [
    "# Core Concept: Equality '==' vs Identity 'is'",
    "list1 = [1, 2, 3]",
    "list2 = [1, 2, 3]",
    "",
    "# 1. Equality check (==): Compares VALUES",
    "print('list1 == list2:', list1 == list2)   # True (Same values inside)",
    "",
    "# 2. Identity check (is): Compares MEMORY ADDRESSES",
    "print('list1 is list2:', list1 is list2)   # False (Different RAM slots!)",
    "",
    "# PEP 8 Golden Rule: Check None using 'is'",
    "model_output = None",
    "if model_output is None:   # CORRECT: Always use 'is None'",
    "    print('Model not yet inferred')",
  ];

  return (
    <>
      {H("08", "Equality (==) vs Identity (is)", "Compares Values vs Compares RAM Memory Addresses", C.violet)}

      <Stage
        at={L[0]}
        file="identity_check.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[5]}
        hl={[
          { line: 0, from: L[4], to: L[5], color: C.sub, trace: "Comment: Equality '==' vs Identity 'is'" },
          { line: 1, from: L[5], to: L[6], color: C.blue, trace: "list1 = [1, 2, 3] in RAM" },
          { line: 2, from: L[5], to: L[6], color: C.cyan, trace: "list2 = [1, 2, 3] in RAM" },
          { line: 4, from: L[6], to: L[7], color: C.sub, trace: "Comment: Compares VALUES" },
          { line: 5, from: L[6], to: L[7], color: C.green, trace: "list1 == list2 ➔ True (Same values)" },
          { line: 7, from: L[7], to: L[9], color: C.sub, trace: "Comment: Compares MEMORY ADDRESSES" },
          { line: 8, from: L[7], to: L[9], color: C.rose, trace: "list1 is list2 ➔ False (Different RAM slots!)" },
          { line: 10, from: L[9], to: L[10], color: C.sub, trace: "Comment: PEP 8 Golden Rule: Check None with 'is'" },
          { line: 11, from: L[10], to: L[12], color: C.amber, trace: "model_output = None" },
          { line: 12, from: L[10], to: L[12], color: C.green, trace: "if model_output is None (PEP 8 standard)" },
          { line: 13, from: L[12], to: L[13], color: C.cyan, trace: "Outputs: Model not yet inferred" },
        ]}
        term={[
          {
            at: L[12],
            lines: [
              T("python identity_check.py", L[12]),
              { t: "list1 == list2: True  (Values are identical)", at: L[12] + 4, kind: "ok" },
              { t: "list1 is list2: False (Different memory addresses!)", at: L[12] + 8, kind: "dim" },
              { t: "Model not yet inferred", at: L[12] + 12, kind: "ok" },
            ],
          },
        ]}
      />

      <Seq
        L={L}
        items={[
          [0, "Critical AI Interview Question: '==' vs 'is' difference", C.violet],
          [2, "'==' compares VALUES inside objects (Calls __eq__)", C.green],
          [3, "'is' compares MEMORY ADDRESSES (Checks id(a) == id(b))", C.rose],
          [9, "PEP 8 Rule: Always use 'var is None', never 'var == None'", C.cyan],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 9: Logical & Bitwise Operators (09)
   ========================================================================= */
export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  const code = [
    "# Logical Operators: and, or, not (Short-circuit evaluation)",
    "tokens = 1500",
    "is_authorized = True",
    "can_generate = is_authorized and (tokens < 2000)",
    "print('Can generate?', can_generate)   # True",
    "",
    "# Bitwise Operators in AI & Transformers (Attention Masking)",
    "# 5 = 0b101, 3 = 0b011",
    "mask_a = 5",
    "mask_b = 3",
    "print('Bitwise AND (5 & 3):', mask_a & mask_b)  # 1 (0b001)",
    "print('Bitwise OR  (5 | 3):', mask_a | mask_b)  # 7 (0b111)",
    "# Used in Computer Vision binary masks & Transformer self-attention!",
  ];

  return (
    <>
      {H("09", "Logical & Bitwise Operators", "and, or, not & Bitwise Masking in Attention Mechanisms", C.blue)}

      <Stage
        at={L[0]}
        file="logical_bitwise.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        hl={[
          { line: 0, from: L[1], to: L[2], color: C.sub, trace: "Comment: Logical Operators (and, or, not)" },
          { line: 1, from: L[2], to: L[3], color: C.cyan, trace: "tokens = 1500" },
          { line: 2, from: L[2], to: L[3], color: C.blue, trace: "is_authorized = True" },
          { line: 3, from: L[3], to: L[4], color: C.green, trace: "and operator: Both must be True" },
          { line: 4, from: L[4], to: L[5], color: C.green, trace: "Outputs: Can generate? True" },
          { line: 6, from: L[5], to: L[7], color: C.sub, trace: "Comment: Bitwise Operators in Transformers" },
          { line: 7, from: L[5], to: L[7], color: C.sub, trace: "Comment: 5 = 0b101, 3 = 0b011" },
          { line: 8, from: L[7], to: L[8], color: C.amber, trace: "mask_a = 5 (0b101)" },
          { line: 9, from: L[7], to: L[8], color: C.violet, trace: "mask_b = 3 (0b011)" },
          { line: 10, from: L[8], to: L[9], color: C.cyan, trace: "Bitwise AND (5 & 3) ➔ 1" },
          { line: 11, from: L[9], to: L[10], color: C.green, trace: "Bitwise OR (5 | 3) ➔ 7" },
          { line: 12, from: L[10], to: L[11], color: C.amber, trace: "Comment: Binary masks in Self-Attention" },
        ]}
        term={[
          {
            at: L[4],
            lines: [
              T("python logical_bitwise.py", L[4]),
              { t: "Can generate? True", at: L[4] + 3, kind: "ok" },
            ],
          },
          {
            at: L[9],
            lines: [
              { t: "Bitwise AND (5 & 3): 1", at: L[9] + 3, kind: "ok" },
              { t: "Bitwise OR  (5 | 3): 7", at: L[9] + 6, kind: "ok" },
            ],
          },
        ]}
      />

      <Seq
        L={L}
        items={[
          [0, "Logical: and, or, not use short-circuit evaluation", C.blue],
          [3, "Short-circuit: 'and' stops on first False, 'or' stops on first True", C.cyan],
          [5, "Bitwise: Direct binary CPU operations for lightning-fast masks", C.amber],
          [10, "Transformer self-attention uses bitwise masks to prevent looking ahead", C.green],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 10: Live Mini-Project: AI Prompt Token & API Billing Calculator (10)
   ========================================================================= */
export const C10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  const code = [
    "# AI Prompt Token & API Billing Calculator",
    "model_name = 'GPT-4o'",
    "prompt_tokens = 1500",
    "completion_tokens = 800",
    "total_tokens = prompt_tokens + completion_tokens",
    "",
    "input_rate = 2.50 / 1_000_000   # $2.50 per 1M tokens",
    "output_rate = 10.00 / 1_000_000 # $10.00 per 1M tokens",
    "total_usd = (prompt_tokens * input_rate) + (completion_tokens * output_rate)",
    "",
    "usd_to_inr = 86.50",
    "total_inr = total_usd * usd_to_inr",
    "",
    "is_enterprise = True",
    "if total_tokens > 2000 and is_enterprise:",
    "    total_inr *= 0.90  # 10% Enterprise volume discount",
    "",
    "print(f'Model: {model_name} | Tokens: {total_tokens}')",
    "print(f'Total Cost: ${total_usd:.4f} USD (Rs. {total_inr:.2f} INR)')",
  ];

  return (
    <>
      {H("10", "Live AI Mini-Project", "Building an AI Prompt Token & API Cost Calculator", C.green)}

      <Stage
        at={L[0]}
        file="token_calc.py"
        code={code}
        typeFrom={L[0]}
        typeTo={L[6]}
        h={600}
        fs={22}
        lh={34}
        hl={[
          { line: 0, from: L[3], to: L[4], color: C.sub, trace: "Comment: AI Prompt Token Calculator" },
          { line: 1, from: L[4], to: L[5], color: C.cyan, trace: "model_name = 'GPT-4o'" },
          { line: 2, from: L[4], to: L[5], color: C.blue, trace: "prompt_tokens = 1500" },
          { line: 3, from: L[4], to: L[5], color: C.green, trace: "completion_tokens = 800" },
          { line: 4, from: L[5], to: L[6], color: C.amber, trace: "total_tokens = 2300" },
          { line: 6, from: L[6], to: L[7], color: C.violet, trace: "input_rate = $2.50 per 1M" },
          { line: 7, from: L[6], to: L[7], color: C.violet, trace: "output_rate = $10.00 per 1M" },
          { line: 8, from: L[7], to: L[8], color: C.green, trace: "total_usd calculated" },
          { line: 10, from: L[8], to: L[9], color: C.amber, trace: "usd_to_inr = 86.50" },
          { line: 11, from: L[8], to: L[9], color: C.amber, trace: "total_inr calculated" },
          { line: 13, from: L[9], to: L[10], color: C.blue, trace: "is_enterprise = True" },
          { line: 14, from: L[9], to: L[10], color: C.green, trace: "if total_tokens > 2000 and is_enterprise" },
          { line: 15, from: L[10], to: L[11], color: C.green, trace: "10% Enterprise volume discount" },
          { line: 17, from: L[11], to: L[12], color: C.cyan, trace: "Print summary" },
          { line: 18, from: L[11], to: L[12], color: C.green, trace: "Print cost" },
        ]}
        term={[
          {
            at: L[12],
            lines: [
              T("python token_calc.py", L[12]),
              { t: "Model: GPT-4o | Tokens: 2300", at: L[12] + 4, kind: "ok" },
              { t: "Total Cost: $0.0118 USD (Rs. 0.91 INR)", at: L[12] + 8, kind: "ok" },
              { t: "--> 10% Enterprise Discount Applied Successfully!", at: L[12] + 12, kind: "ok" },
            ],
          },
        ]}
      />

      <Seq
        L={L}
        items={[
          [0, "Live AI Mini-Project: Token Cost & Billing Calculator", C.green],
          [2, "Real-world OpenAI & Gemini API billing is calculated per token", C.blue],
          [4, "Combines Variables, Data Types, Floats & Arithmetic Operators", C.cyan],
          [9, "Augmented assignment (*= 0.90) calculates volume discount", C.amber],
          [13, "This is how AI Engineers build production utility scripts!", C.green],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 11: Common Pitfalls & Best Practices (11)
   ========================================================================= */
export const C11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  return (
    <>
      {H("11", "Common Pitfalls & Best Practices", "4 Frequent Mistakes & How to Avoid Them", C.rose)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 190 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, width: 1700 }}>
          <Card w={835} h={250} ring={C.rose} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>⚠️</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.rose }}>Pitfall 1: Float Precision Trap</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: MONO }}>
              0.1 + 0.2 == 0.3 --&gt; <span style={{ color: C.rose, fontWeight: 800 }}>False!</span> (0.30000000000000004)<br />
              <span style={{ color: C.green, fontWeight: 800 }}>Solution:</span> Use math.isclose(a, b) for model weights & loss!
            </div>
          </Card>

          <Card w={835} h={250} ring={C.amber} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>🛑</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.amber }}>Pitfall 2: Overwriting Built-ins</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: MONO }}>
              str = 'hello' or list = [1, 2]<br />
              <span style={{ color: C.amber, fontWeight: 800 }}>Impact:</span> Overwrites Python built-in functions, breaking casting!<br />
              <span style={{ color: C.green, fontWeight: 800 }}>Best Practice:</span> Use descriptive names like text_str.
            </div>
          </Card>

          <Card w={835} h={250} ring={C.cyan} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>➗</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.cyan }}>Pitfall 3: Division Confusion (/ vs //)</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: MONO }}>
              7 / 2 = 3.5 (Float Division) vs 7 // 2 = 3 (Floor Division)<br />
              <span style={{ color: C.cyan, fontWeight: 800 }}>AI Note:</span> Tensor batch sizing requires exact integer dimensions!
            </div>
          </Card>

          <Card w={835} h={250} ring={C.violet} pad={24}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>🔒</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.violet }}>Pitfall 4: Python is Strongly Typed</div>
            </div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 12, lineHeight: 1.5, fontFamily: MONO }}>
              '10' + 5 --&gt; <span style={{ color: C.rose, fontWeight: 800 }}>TypeError!</span> (Python never coerces strings into ints)<br />
              <span style={{ color: C.green, fontWeight: 800 }}>Takeaway:</span> Explicit casting is mandatory in production code.
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "4 Critical Pitfalls Every AI Engineer Must Avoid", C.rose],
          [1, "Float Trap: Binary representation errors require math.isclose()", C.rose],
          [3, "Never shadow Python built-in names like str, list, type", C.amber],
          [5, "Division: Remember / returns float, // returns integer", C.cyan],
          [8, "Python is Strongly Typed: Always cast explicitly", C.violet],
        ]}
        end={dur}
        y={820}
      />
    </>
  );
};

/* =========================================================================
   SCENE 12: Summary & Homework (12)
   ========================================================================= */
export const C12: React.FC<P> = ({ dur }) => {
  const L = Ls(11, dur);
  return (
    <>
      {H("12", "Summary, Homework & Next Steps", "Mastery Check · Video 4 Teaser", C.blue)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 190 }}>
        <div style={{ display: "flex", gap: 24, width: 1700 }}>
          {/* Homework Challenge Card */}
          <Card w={1050} h={520} ring={C.blue} pad={28}>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.blue }}>📚 3 Practical Homework Tasks</div>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ background: "rgba(31,107,255,0.06)", padding: "16px 20px", borderRadius: 16, borderLeft: `6px solid ${C.blue}` }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.ink }}>Task 1: AI Profile Inspector</div>
                <div style={{ fontSize: 20, color: C.sub, marginTop: 4 }}>
                  Create variables for age, height, favorite_ai_tool, and is_student. Print their datatypes using type().
                </div>
              </div>
              <div style={{ background: "rgba(139,92,246,0.06)", padding: "16px 20px", borderRadius: 16, borderLeft: `6px solid ${C.violet}` }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.ink }}>Task 2: Integer Interning Verification</div>
                <div style={{ fontSize: 20, color: C.sub, marginTop: 4 }}>
                  Set a = 250, b = 250 and c = 500, d = 500. Compare id(a) vs id(b) and id(c) vs id(d) to verify RAM caching.
                </div>
              </div>
              <div style={{ background: "rgba(16,185,129,0.06)", padding: "16px 20px", borderRadius: 16, borderLeft: `6px solid ${C.green}` }}>
                <div style={{ fontSize: 24, fontWeight: 800, color: C.ink }}>Task 3: Automated GST & Billing Script</div>
                <div style={{ fontSize: 20, color: C.sub, marginTop: 4 }}>
                  Take base product price and GST percentage, calculate final bill using augmented assignment, format with f-strings.
                </div>
              </div>
            </div>
          </Card>

          {/* Next Video Preview */}
          <Card w={625} h={520} ring={C.cyan} pad={28} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <Pill text="NEXT VIDEO TEASER 🎬" color={C.cyan} size={24} solid />
              <div style={{ fontSize: 34, fontWeight: 900, color: C.ink, marginTop: 24, lineHeight: 1.3 }}>
                Video 4: User Input & Advanced String Slicing
              </div>
              <div style={{ fontSize: 21, color: C.sub, marginTop: 16, lineHeight: 1.6 }}>
                • Interactive input() handling<br />
                • Tokenization & String Slicing<br />
                • f-string formatting superpowers<br />
                • Real AI Prompt engineering scripts
              </div>
            </div>
            <div style={{ padding: "14px 20px", borderRadius: 16, background: `${C.cyan}18`, color: C.blue, fontWeight: 800, fontSize: 22, textAlign: "center" }}>
              Keep Practicing · Build Real AI Skills!
            </div>
          </Card>
        </div>
      </Reveal>

      <Seq
        L={L}
        items={[
          [0, "Congratulations! You have mastered Python Variables & Memory Internals", C.blue],
          [6, "Complete the 3 Homework Tasks in your VS Code editor", C.violet],
          [11, "Next Video: User Input & Advanced String Manipulation for AI", C.cyan],
        ]}
        end={dur}
        y={770}
      />
    </>
  );
};
'''

with open(tsx_path, "w", encoding="utf-8") as f:
    f.write(content)

print(f"Updated {tsx_path} with all 12 scenes successfully!")
