import React from "react";
import { SCENES } from "../script";
import { C, MONO } from "../theme";
import { lineStarts } from "../timing";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { Stage, T } from "../kit";
import { KW, FN } from "../cond";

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
      {H("VIDEO 12", "Iterators, Generators & Lambda", "పైథాన్ ఇటరేటర్స్ & లాంబ్డా", C.blue)}

      <Reveal at={L[0]} out={L[1] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Python Programming Mastery · Video 12 🐍" size={34} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 11: Exception Handling */}
      <Reveal at={L[1]} out={L[4] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video Recap: Python Exception Handling 🛡️" size={32} color={C.cyan} />
      </Reveal>
      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 20 }}>
        {[
          { name: "try & except", desc: "Graceful crash prevention", c: C.blue, at: L[2] },
          { name: "else & finally", desc: "Success branch & guaranteed cleanup", c: C.cyan, at: L[2] + 8 },
          { name: "raise Keyword", desc: "Triggering custom validation errors", c: C.rose, at: L[3] },
          { name: "Safe Calculator", desc: "Built full zero-crash mini-project", c: C.green, at: L[3] + 8 },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[4] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={405} h={180} pad={20} ring={it.c}>
              <div style={{ fontSize: 28, fontWeight: 900, color: it.c }}>{it.name}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Today's 3 Superpowers */}
      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 220 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          <Card w={545} h={420} ring={C.blue} pad={28}>
            <div style={{ fontSize: 56 }}>🔄</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.blue, margin: "14px 0" }}>1. ITERATORS</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Access collection elements one by one with precision using <span style={{ color: C.blue, fontWeight: 900 }}>iter()</span> and <span style={{ color: C.cyan, fontWeight: 900 }}>next()</span>.
            </div>
          </Card>
          <Card w={545} h={420} ring={C.green} pad={28}>
            <div style={{ fontSize: 56 }}>⚡</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.green, margin: "14px 0" }}>2. GENERATORS</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Produce values on-the-fly with the <span style={{ color: C.green, fontWeight: 900 }}>yield</span> keyword — extreme memory efficiency for big datasets!
            </div>
          </Card>
          <Card w={545} h={420} ring={C.rose} pad={28}>
            <div style={{ fontSize: 56 }}>λ</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: C.rose, margin: "14px 0" }}>3. LAMBDA FUNCTIONS</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>
              Write concise, single-line anonymous functions with <span style={{ color: C.violet, fontWeight: 900 }}>map()</span>, <span style={{ color: C.cyan, fontWeight: 900 }}>filter()</span>, and <span style={{ color: C.amber, fontWeight: 900 }}>sorted()</span>.
            </div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[6]} dir="scale" style={{ left: 420, top: 690 }}>
        <Pill text="Process massive data efficiently & write clean, pythonic code! 🚀" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[4]} vol={0.4} />
      <Sfx name="pop" at={L[6]} />
    </>
  );
};

/* =========================================================================
   SCENE 2: What is an Iterable? (02)
   ========================================================================= */
const C02_CODE_LIST = [
  "# iterable_example.py",
  "numbers = [10, 20, 30, 40, 50]",
  "",
  "for number in numbers:",
  "    print(number)",
];

const C02_CODE_STR = [
  "# iterable_string.py",
  'name = "Python"',
  "",
  "for letter in name:",
  "    print(letter)",
];

export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  return (
    <>
      {H("02", "What is an Iterable?", "Iterable అంటే ఏమిటి?", C.cyan)}

      <Reveal at={L[0]} out={L[4] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="An Iterable is any object that can be looped over one item at a time! 🔁" size={32} solid color={C.cyan} />
      </Reveal>

      {/* Built-in Collections Grid (L[1] to L[4]) */}
      <Reveal at={L[1]} out={L[4] - 4} dir="scale" style={{ left: 110, top: 260 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20, width: 1700 }}>
          {[
            { name: "Lists", eg: "[10, 20, 30]", c: C.blue, icon: "📋" },
            { name: "Tuples", eg: "(1, 2, 3)", c: C.cyan, icon: "📦" },
            { name: "Strings", eg: '"Python"', c: C.green, icon: "🔤" },
            { name: "Dictionaries", eg: '{"a": 1}', c: C.amber, icon: "📖" },
            { name: "Sets", eg: "{1, 2, 3}", c: C.rose, icon: "🔢" },
          ].map((it) => (
            <Card key={it.name} w={324} h={200} pad={20} ring={it.c}>
              <div style={{ fontSize: 36 }}>{it.icon}</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: it.c, marginTop: 8 }}>{it.name}</div>
              <div style={{ fontSize: 18, fontFamily: MONO, color: C.ink, marginTop: 8, background: `${it.c}14`, padding: "4px 8px", borderRadius: 8 }}>{it.eg}</div>
              <div style={{ fontSize: 16, color: C.sub, marginTop: 6 }}>Iterable Collection</div>
            </Card>
          ))}
        </div>
      </Reveal>

      {/* Live Coding: List & String Iterables (L[4] onwards) */}
      <Reveal at={L[4]} out={L[8] - 4} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[4]}
          file="iterable_example.py"
          code={C02_CODE_LIST}
          typeFrom={L[5]}
          typeTo={L[5] + 20}
          hl={[{ line: 3, from: L[6], to: L[8], color: C.cyan }]}
          term={[
            {
              at: L[6],
              lines: [
                T("python iterable_example.py", L[6]),
                { t: "10", at: L[6] + 4, kind: "ok" },
                { t: "20", at: L[6] + 8, kind: "ok" },
                { t: "30", at: L[6] + 12, kind: "ok" },
                { t: "40", at: L[6] + 16, kind: "ok" },
                { t: "50", at: L[6] + 20, kind: "ok" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      {/* String Iterable Demo (L[8] onwards) */}
      <Reveal at={L[8]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[8]}
          file="iterable_string.py"
          code={C02_CODE_STR}
          typeFrom={L[8]}
          typeTo={L[8] + 20}
          hl={[{ line: 3, from: L[9], to: L[11], color: C.green }]}
          term={[
            {
              at: L[9],
              lines: [
                T("python iterable_string.py", L[9]),
                { t: "P", at: L[9] + 4, kind: "ok" },
                { t: "y", at: L[9] + 8, kind: "ok" },
                { t: "t", at: L[9] + 12, kind: "ok" },
                { t: "h", at: L[9] + 16, kind: "ok" },
                { t: "o", at: L[9] + 20, kind: "ok" },
                { t: "n", at: L[9] + 24, kind: "ok" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      <Reveal at={L[11]} dir="up" style={{ left: 320, top: 700 }}>
        <Pill text="How does Python pull elements one by one? Behind the scenes: Iterators! ⚙️" size={30} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="ting" at={L[6]} />
      <Sfx name="ting" at={L[9]} />
      <Sfx name="chime" at={L[11]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 3: What is an Iterator? (03)
   ========================================================================= */
const C03_CODE = [
  "# iterator_example.py",
  "numbers = [10, 20, 30, 40]",
  "",
  "my_iterator = iter(numbers)",
  "",
  "print(next(my_iterator))  # 10",
  "print(next(my_iterator))  # 20",
  "print(next(my_iterator))  # 30",
  "print(next(my_iterator))  # 40",
];

const C03_STOP_CODE = [
  "# stop_iteration.py",
  "numbers = [10, 20]",
  "my_iterator = iter(numbers)",
  "",
  "try:",
  "    print(next(my_iterator))  # 10",
  "    print(next(my_iterator))  # 20",
  "    print(next(my_iterator))  # Raises StopIteration!",
  "except StopIteration:",
  '    print("Iterator finished: No more items!")',
];

export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  return (
    <>
      {H("03", "What is an Iterator?", "Iterator అంటే ఏమిటి?", C.blue)}

      <Reveal at={L[0]} out={L[4] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <div style={{ display: "flex", gap: 30 }}>
          <Card w={780} h={180} pad={20} ring={C.blue} style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ fontSize: 50 }}>🔄</div>
            <div>
              <div style={{ fontSize: 32, fontWeight: 900, color: C.blue, fontFamily: MONO }}>iter(iterable)</div>
              <div style={{ fontSize: 20, color: C.sub, marginTop: 6 }}>Converts an iterable collection into an active iterator object.</div>
            </div>
          </Card>
          <Card w={780} h={180} pad={20} ring={C.cyan} style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ fontSize: 50 }}>⏩</div>
            <div>
              <div style={{ fontSize: 32, fontWeight: 900, color: C.cyan, fontFamily: MONO }}>next(iterator)</div>
              <div style={{ fontSize: 20, color: C.sub, marginTop: 6 }}>Fetches the next value and advances the internal cursor!</div>
            </div>
          </Card>
        </div>
      </Reveal>

      {/* Live Coding 2: iter() and next() (L[4] to L[9]) */}
      <Reveal at={L[4]} out={L[10] - 4} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[4]}
          file="iterator_example.py"
          code={C03_CODE}
          typeFrom={L[4]}
          typeTo={L[4] + 25}
          hl={[
            { line: 3, from: L[4], to: L[5], color: C.cyan },
            { line: 5, from: L[5], to: L[7], color: C.green },
            { line: 6, from: L[5], to: L[7], color: C.green },
            { line: 7, from: L[5], to: L[7], color: C.green },
            { line: 8, from: L[5], to: L[7], color: C.green },
          ]}
          term={[
            {
              at: L[6],
              lines: [
                T("python iterator_example.py", L[6]),
                { t: "10", at: L[6] + 4, kind: "ok" },
                { t: "20", at: L[6] + 8, kind: "ok" },
                { t: "30", at: L[6] + 12, kind: "ok" },
                { t: "40", at: L[6] + 16, kind: "ok" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      <Reveal at={L[7]} out={L[10] - 4} dir="up" style={{ left: 280, top: 700 }}>
        <Pill text="State Persistence: The iterator remembers where it paused! 🧠" size={30} solid color={C.blue} />
      </Reveal>

      {/* StopIteration Handling (L[10] onwards) */}
      <Reveal at={L[10]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[10]}
          file="stop_iteration.py"
          code={C03_STOP_CODE}
          typeFrom={L[10]}
          typeTo={L[10] + 25}
          hl={[
            { line: 7, from: L[10], to: L[12], color: C.rose },
            { line: 8, from: L[12], to: L[13], color: C.green },
          ]}
          term={[
            {
              at: L[11],
              lines: [
                T("python stop_iteration.py", L[11]),
                { t: "10", at: L[11] + 4, kind: "out" },
                { t: "20", at: L[11] + 8, kind: "out" },
                { t: "Iterator finished: No more items!", at: L[12] + 4, kind: "ok" },
              ],
            },
          ]}
          h={500}
        />
      </Reveal>

      <Reveal at={L[13]} dir="scale" style={{ left: 310, top: 720 }}>
        <Pill text="A 'for' loop internally creates an iterator and catches StopIteration! ⚙️" size={28} solid color={C.cyan} />
      </Reveal>

      <Sfx name="pop" at={L[4]} />
      <Sfx name="ting" at={L[6]} />
      <Sfx name="error" at={L[10]} vol={0.3} />
      <Sfx name="chime" at={L[12]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 4: Creating Our Own Iterator (04)
   ========================================================================= */
const C04_CODE = [
  "# custom_iterator.py",
  "class MyNumbers:",
  "    def __iter__(self):",
  "        self.number = 1",
  "        return self",
  "",
  "    def __next__(self):",
  "        if self.number <= 3:",
  "            value = self.number",
  "            self.number += 1",
  "            return value",
  "        else:",
  "            raise StopIteration",
  "",
  "numbers = MyNumbers()",
  "my_iter = iter(numbers)",
  "print(next(my_iter))  # 1",
  "print(next(my_iter))  # 2",
  "print(next(my_iter))  # 3",
];

export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  return (
    <>
      {H("04", "Creating Our Own Iterator", "Custom Iterator తయారీ", C.violet)}

      <Reveal at={L[0]} out={L[4] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <div style={{ display: "flex", gap: 30 }}>
          <Card w={780} h={160} pad={20} ring={C.violet}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.violet, fontFamily: MONO }}>__iter__(self)</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 8 }}>Initializes counter and returns the iterator instance (`self`).</div>
          </Card>
          <Card w={780} h={160} pad={20} ring={C.cyan}>
            <div style={{ fontSize: 28, fontWeight: 900, color: C.cyan, fontFamily: MONO }}>__next__(self)</div>
            <div style={{ fontSize: 20, color: C.sub, marginTop: 8 }}>Computes & returns next element, or raises `StopIteration`.</div>
          </Card>
        </div>
      </Reveal>

      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[4]}
          file="custom_iterator.py"
          code={C04_CODE}
          typeFrom={L[4]}
          typeTo={L[4] + 25}
          hl={[
            { line: 2, from: L[5], to: L[6], color: C.violet },
            { line: 6, from: L[6], to: L[7], color: C.cyan },
            { line: 12, from: L[6], to: L[7], color: C.rose },
          ]}
          term={[
            {
              at: L[7],
              lines: [
                T("python custom_iterator.py", L[7]),
                { t: "1", at: L[7] + 4, kind: "ok" },
                { t: "2", at: L[7] + 8, kind: "ok" },
                { t: "3", at: L[7] + 12, kind: "ok" },
              ],
            },
          ]}
          h={520}
          fs={24}
          lh={36}
        />
      </Reveal>

      <Reveal at={L[7]} dir="up" style={{ left: 340, top: 730 }}>
        <Pill text="Can we create iterators without writing big classes? Yes, with Generators! ⚡" size={30} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[4]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 5: What is a Generator? (05)
   ========================================================================= */
const C05_CODE = [
  "# first_generator.py",
  "def my_generator():",
  "    yield 10",
  "    yield 20",
  "    yield 30",
  "",
  "numbers = my_generator()",
  "",
  "print(next(numbers))  # 10",
  "print(next(numbers))  # 20",
  "print(next(numbers))  # 30",
];

const C05_LOOP_CODE = [
  "# generator_loop.py",
  "def count_numbers():",
  "    for number in range(1, 6):",
  "        yield number",
  "",
  "for value in count_numbers():",
  "    print(value)",
];

export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  return (
    <>
      {H("05", "What is a Generator?", "Generators & yield", C.green)}

      {/* Return vs Yield Comparison (L[0] to L[5]) */}
      <Reveal at={L[0]} out={L[5] - 4} dir="scale" style={{ left: 110, top: 180 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          <Card w={820} h={260} pad={24} ring={C.rose}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>🛑</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: C.rose, fontFamily: MONO }}>return value</div>
            </div>
            <div style={{ fontSize: 22, color: C.ink, marginTop: 16, lineHeight: 1.6 }}>
              • ఫంక్షన్ నుండి ఒకేసారి రిజల్ట్ ఇచ్చి ఫంక్షన్ ని <strong style={{ color: C.rose }}>శాశ్వతంగా ముగించేస్తుంది</strong>.<br />
              • Function state మరియు variables అన్నీ మెమరీ నుండి తుడిచిపెట్టుకుపోతాయి.<br />
              • Re-entry is not possible without a full fresh call.
            </div>
          </Card>

          <Card w={820} h={260} pad={24} ring={C.green}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 36 }}>⏸️</div>
              <div style={{ fontSize: 30, fontWeight: 900, color: C.green, fontFamily: MONO }}>yield value</div>
            </div>
            <div style={{ fontSize: 22, color: C.ink, marginTop: 16, lineHeight: 1.6 }}>
              • విలువను ఉత్పత్తి చేసి ఫంక్షన్ ని <strong style={{ color: C.green }}>అక్కడే pause చేస్తుంది</strong>!<br />
              • Local variables మరియు execution point భద్రంగా నిల్వ ఉంటాయి.<br />
              • తర్వాతి next() కాల్ వచ్చినప్పుడు అక్కడి నుంచే resume అవుతుంది!
            </div>
          </Card>
        </div>
      </Reveal>

      {/* Live Coding: first_generator.py (L[5] to L[8]) */}
      <Reveal at={L[5]} out={L[8] - 4} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[5]}
          file="first_generator.py"
          code={C05_CODE}
          typeFrom={L[5]}
          typeTo={L[5] + 20}
          hl={[
            { line: 2, from: L[6], to: L[7], color: C.green },
            { line: 3, from: L[6], to: L[7], color: C.green },
            { line: 4, from: L[6], to: L[7], color: C.green },
          ]}
          term={[
            {
              at: L[6],
              lines: [
                T("python first_generator.py", L[6]),
                { t: "10", at: L[6] + 4, kind: "ok" },
                { t: "20", at: L[6] + 8, kind: "ok" },
                { t: "30", at: L[6] + 12, kind: "ok" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      {/* Generator Loop (L[8] onwards) */}
      <Reveal at={L[8]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[8]}
          file="generator_loop.py"
          code={C05_LOOP_CODE}
          typeFrom={L[8]}
          typeTo={L[8] + 20}
          hl={[{ line: 3, from: L[8], to: L[8] + 40, color: C.green }]}
          term={[
            {
              at: L[8] + 10,
              lines: [
                T("python generator_loop.py", L[8] + 10),
                { t: "1", at: L[8] + 14, kind: "ok" },
                { t: "2", at: L[8] + 18, kind: "ok" },
                { t: "3", at: L[8] + 22, kind: "ok" },
                { t: "4", at: L[8] + 26, kind: "ok" },
                { t: "5", at: L[8] + 30, kind: "ok" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      <Reveal at={L[7]} out={L[8] - 4} dir="up" style={{ left: 320, top: 700 }}>
        <Pill text="Values are produced one-by-one on demand — Zero memory waste! 💡" size={30} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="ting" at={L[6]} />
      <Sfx name="chime" at={L[8]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 6: Why Do We Use Generators? (06)
   ========================================================================= */
export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  return (
    <>
      {H("06", "Why Do We Use Generators?", "Generators ఎందుకు వాడాలి?", C.cyan)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="The Superpower of Generators: Ultra Memory Efficiency! ⚡" size={32} solid color={C.cyan} />
      </Reveal>

      {/* 1 Million Numbers comparison */}
      <Reveal at={L[1]} dir="scale" style={{ left: 110, top: 260 }}>
        <div style={{ display: "flex", gap: 30, width: 1700 }}>
          <Card w={820} h={180} pad={20} ring={C.rose}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.rose }}>Normal List (1,000,000 items)</div>
              <div style={{ padding: "6px 14px", borderRadius: 8, background: "#FEE2E2", color: C.rose, fontWeight: 900, fontSize: 18 }}>~40 MB RAM</div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 22, color: C.ink, marginTop: 12, background: "#F1F5F9", padding: "10px 14px", borderRadius: 10 }}>
              numbers = [x <span style={{ color: KW }}>for</span> x <span style={{ color: KW }}>in</span> <span style={{ color: FN }}>range</span>(1000000)]
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 8 }}>Creates and stores all 1 million integers in RAM simultaneously!</div>
          </Card>

          <Card w={820} h={180} pad={20} ring={C.green}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.green }}>Generator (1,000,000 items)</div>
              <div style={{ padding: "6px 14px", borderRadius: 8, background: "#DCFCE7", color: C.green, fontWeight: 900, fontSize: 18 }}>~100 Bytes RAM!</div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: 22, color: C.ink, marginTop: 12, background: "#F1F5F9", padding: "10px 14px", borderRadius: 10 }}>
              numbers = (x <span style={{ color: KW }}>for</span> x <span style={{ color: KW }}>in</span> <span style={{ color: FN }}>range</span>(1000000))
            </div>
            <div style={{ fontSize: 18, color: C.sub, marginTop: 8 }}>Generates each number on-the-fly only when requested by loop!</div>
          </Card>
        </div>
      </Reveal>

      {/* Comparison Table (L[4] onwards) */}
      <Reveal at={L[4]} dir="scale" style={{ left: 110, top: 480 }}>
        <Card w={1700} h={240} pad={20} ring={C.blue}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 20, textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: `2px solid ${C.line}` }}>
                <th style={{ padding: "10px 16px", color: C.sub, fontWeight: 900, width: "25%" }}>Feature</th>
                <th style={{ padding: "10px 16px", color: C.rose, fontWeight: 900, width: "37%" }}>List</th>
                <th style={{ padding: "10px 16px", color: C.green, fontWeight: 900, width: "38%" }}>Generator</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: `1px solid ${C.line}` }}>
                <td style={{ padding: "10px 16px", fontWeight: 800 }}>Memory Usage</td>
                <td style={{ padding: "10px 16px", color: C.rose }}>High (stores entire collection at once)</td>
                <td style={{ padding: "10px 16px", color: C.green, fontWeight: 800 }}>Ultra Low (computes 1 item at a time)</td>
              </tr>
              <tr style={{ borderBottom: `1px solid ${C.line}` }}>
                <td style={{ padding: "10px 16px", fontWeight: 800 }}>Indexing & Reuse</td>
                <td style={{ padding: "10px 16px" }}>Random access `list[i]`, reusable repeatedly</td>
                <td style={{ padding: "10px 16px" }}>One-way forward iteration; exhausted once looped</td>
              </tr>
              <tr>
                <td style={{ padding: "10px 16px", fontWeight: 800 }}>Creation Syntax</td>
                <td style={{ padding: "10px 16px", fontFamily: MONO }}>Square brackets `[]`</td>
                <td style={{ padding: "10px 16px", fontFamily: MONO, color: C.green }}>`yield` or Round brackets `()`</td>
              </tr>
            </tbody>
          </table>
        </Card>
      </Reveal>

      <Reveal at={L[7]} dir="up" style={{ left: 350, top: 760 }}>
        <Pill text="Essential for AI: Streaming gigabyte datasets without crashing RAM! 🤖" size={28} solid color={C.blue} />
      </Reveal>

      <Sfx name="chime" at={L[0]} vol={0.4} />
      <Sfx name="pop" at={L[4]} />
    </>
  );
};

/* =========================================================================
   SCENE 7: Generator Expression (07)
   ========================================================================= */
const C07_CODE = [
  "# generator_expression.py",
  "numbers_list = [number * 2 for number in range(1, 6)]",
  "",
  "numbers_generator = (number * 2 for number in range(1, 6))",
  "",
  "print(numbers_list)",
  "",
  "for number in numbers_generator:",
  "    print(number)",
];

export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  return (
    <>
      {H("07", "Generator Expression", "Generator Expressions", C.amber)}

      <Reveal at={L[0]} out={L[2] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="List Comprehension uses [ ] · Generator Expression uses ( ) ⚡" size={32} solid color={C.amber} />
      </Reveal>

      <Reveal at={L[2]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[2]}
          file="generator_expression.py"
          code={C07_CODE}
          typeFrom={L[2]}
          typeTo={L[2] + 25}
          hl={[
            { line: 1, from: L[4], to: L[5], color: C.blue },
            { line: 3, from: L[5], to: L[6], color: C.green },
            { line: 7, from: L[5], to: L[6], color: C.green },
          ]}
          term={[
            {
              at: L[4],
              lines: [
                T("python generator_expression.py", L[4]),
                { t: "[2, 4, 6, 8, 10]", at: L[4] + 6, kind: "ok" },
                { t: "2", at: L[5] + 4, kind: "out" },
                { t: "4", at: L[5] + 8, kind: "out" },
                { t: "6", at: L[5] + 12, kind: "out" },
                { t: "8", at: L[5] + 16, kind: "out" },
                { t: "10", at: L[5] + 20, kind: "out" },
              ],
            },
          ]}
          h={480}
        />
      </Reveal>

      {/* Visual Rule */}
      <Reveal at={L[6]} dir="scale" style={{ left: 240, top: 700 }}>
        <div style={{ display: "flex", gap: 40 }}>
          <Card w={680} h={120} pad={16} ring={C.blue} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ fontSize: 36 }}>[ ]</div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.blue }}>List Comprehension</div>
              <div style={{ fontSize: 18, color: C.sub }}>Eager evaluation: Creates full list immediately in memory.</div>
            </div>
          </Card>
          <Card w={680} h={120} pad={16} ring={C.amber} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ fontSize: 36 }}>( )</div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 900, color: C.amber }}>Generator Expression</div>
              <div style={{ fontSize: 18, color: C.sub }}>Lazy evaluation: Generates next item only when looped!</div>
            </div>
          </Card>
        </div>
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="ting" at={L[4]} />
      <Sfx name="chime" at={L[6]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 8: What is a Lambda Function? (08)
   ========================================================================= */
const C08_CODE = [
  "# lambda_example.py",
  "# Normal function:",
  "def add_normal(a, b):",
  "    return a + b",
  "",
  "# Lambda function (anonymous single-line):",
  "add = lambda a, b: a + b",
  "square = lambda n: n * n",
  "largest = lambda a, b: a if a > b else b",
  'check = lambda n: "Even" if n % 2 == 0 else "Odd"',
  "",
  "print(add(10, 20))        # 30",
  "print(square(5))          # 25",
  "print(largest(20, 10))     # 20",
  'print(check(8))           # "Even"',
];

export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  return (
    <>
      {H("08", "What is a Lambda Function?", "Lambda Functions", C.rose)}

      <Reveal at={L[0]} out={L[5] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="Lambda = Small anonymous single-line function without 'def' or 'return'! λ" size={32} solid color={C.rose} />
      </Reveal>

      {/* Syntax Breakdown Card (L[1] to L[5]) */}
      <Reveal at={L[1]} out={L[5] - 4} dir="scale" style={{ left: 110, top: 260 }}>
        <Card w={1700} h={200} pad={24} ring={C.rose} style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.sub }}>Lambda Syntax Formula:</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 14, fontFamily: MONO, fontSize: 32 }}>
            <span style={{ padding: "8px 18px", borderRadius: 12, background: "#FEE2E2", color: C.rose, fontWeight: 900 }}>lambda</span>
            <span style={{ padding: "8px 18px", borderRadius: 12, background: "#E0F2FE", color: C.blue, fontWeight: 900 }}>arguments</span>
            <span style={{ fontSize: 36, fontWeight: 900, color: C.ink }}>:</span>
            <span style={{ padding: "8px 18px", borderRadius: 12, background: "#DCFCE7", color: C.green, fontWeight: 900 }}>expression</span>
            <span style={{ fontSize: 24, color: C.sub, marginLeft: 20, fontFamily: "system-ui" }}>➔ Result returned automatically!</span>
          </div>
        </Card>
      </Reveal>

      {/* Live Coding (L[5] onwards) */}
      <Reveal at={L[5]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[5]}
          file="lambda_example.py"
          code={C08_CODE}
          typeFrom={L[5]}
          typeTo={L[5] + 25}
          hl={[
            { line: 6, from: L[6], to: L[7], color: C.rose },
            { line: 7, from: L[7], to: L[8], color: C.cyan },
            { line: 8, from: L[8], to: L[9], color: C.amber },
            { line: 9, from: L[9], to: L[10], color: C.green },
          ]}
          term={[
            {
              at: L[6],
              lines: [
                T("python lambda_example.py", L[6]),
                { t: "30", at: L[6] + 4, kind: "ok" },
                { t: "25", at: L[7] + 4, kind: "ok" },
                { t: "20", at: L[8] + 4, kind: "ok" },
                { t: "Even", at: L[9] + 4, kind: "ok" },
              ],
            },
          ]}
          h={520}
          fs={24}
          lh={34}
        />
      </Reveal>

      <Reveal at={L[10]} dir="up" style={{ left: 340, top: 730 }}>
        <Pill text="Best Practice: Use lambda for short operations; use 'def' for complex logic! 🧼" size={28} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="ting" at={L[6]} />
      <Sfx name="ting" at={L[7]} />
      <Sfx name="ting" at={L[8]} />
      <Sfx name="chime" at={L[10]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 9: Using Lambda with map(), filter() and sorted() (09)
   ========================================================================= */
const C09_CODE = [
  "# functional_tools.py",
  "numbers = [1, 2, 3, 4, 5]",
  "# 1. map(): double each number",
  "doubled = list(map(lambda x: x * 2, numbers))",
  "print(doubled)  # [2, 4, 6, 8, 10]",
  "",
  "# 2. filter(): keep only evens",
  "all_nums = [1, 2, 3, 4, 5, 6, 7, 8]",
  "evens = list(filter(lambda x: x % 2 == 0, all_nums))",
  "print(evens)    # [2, 4, 6, 8]",
  "",
  "# 3. sorted() with custom key:",
  'students = [("Ravi", 85), ("Anu", 95), ("Kiran", 75), ("Priya", 90)]',
  "rankings = sorted(students, key=lambda s: s[1], reverse=True)",
  "print(rankings)",
];

export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  return (
    <>
      {H("09", "Using Lambda with map(), filter() & sorted()", "map(), filter(), sorted()", C.violet)}

      <Reveal at={L[0]} out={L[1] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="Where Lambdas shine: map() transforms, filter() selects, sorted() orders! ✨" size={32} solid color={C.violet} />
      </Reveal>

      <Reveal at={L[1]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[1]}
          file="functional_tools.py"
          code={C09_CODE}
          typeFrom={L[1]}
          typeTo={L[1] + 25}
          hl={[
            { line: 3, from: L[2], to: L[4], color: C.blue },
            { line: 8, from: L[5], to: L[7], color: C.green },
            { line: 13, from: L[8], to: L[10], color: C.amber },
          ]}
          term={[
            {
              at: L[3],
              lines: [
                T("python functional_tools.py", L[3]),
                { t: "[2, 4, 6, 8, 10]", at: L[3] + 4, kind: "ok" },
                { t: "[2, 4, 6, 8]", at: L[6] + 4, kind: "ok" },
                { t: "[('Anu', 95), ('Priya', 90), ('Ravi', 85), ('Kiran', 75)]", at: L[10] + 4, kind: "ok" },
              ],
            },
          ]}
          h={520}
          fs={23}
          lh={33}
        />
      </Reveal>

      {/* 3 Tools Badges */}
      <Reveal at={L[4]} dir="up" style={{ left: 110, top: 730 }}>
        <div style={{ display: "flex", gap: 20, width: 1700 }}>
          <Card w={545} h={110} pad={16} ring={C.blue}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.blue }}>map(function, iterable)</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 4 }}>Transforms every item via operation.</div>
          </Card>
          <Card w={545} h={110} pad={16} ring={C.green}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.green }}>filter(condition, iterable)</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 4 }}>Selects only elements where condition is True.</div>
          </Card>
          <Card w={545} h={110} pad={16} ring={C.amber}>
            <div style={{ fontSize: 22, fontWeight: 900, color: C.amber }}>sorted(data, key=lambda...)</div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 4 }}>Sorts complex objects by specified attributes.</div>
          </Card>
        </div>
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="ting" at={L[3]} />
      <Sfx name="ting" at={L[6]} />
      <Sfx name="chime" at={L[10]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 10: Practical Mini-Project: Student Marks Processor (10)
   ========================================================================= */
const C10_CODE = [
  "# student_marks_processor.py",
  "marks = [45, 80, 35, 90, 60]",
  "",
  "# 1. Generator for marks streaming",
  "def get_marks():",
  "    for mark in marks:",
  "        yield mark",
  "",
  'print("Original Marks:", list(get_marks()))',
  "",
  "# 2. map() + lambda: Add 5 bonus marks",
  "updated_marks = list(map(lambda m: m + 5, marks))",
  'print("Updated (+5 Bonus):", updated_marks)',
  "",
  "# 3. filter() + lambda: Passing marks (>= 50)",
  "passed_marks = list(filter(lambda m: m >= 50, updated_marks))",
  'print("Passed (>= 50):", passed_marks)',
  "",
  "# 4. sorted(): Highest to lowest rank",
  "ranked = sorted(updated_marks, reverse=True)",
  'print("Ranked:", ranked)',
];

export const C10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  return (
    <>
      {H("10", "Mini-Project: Student Marks Processor", "మినీ-ప్రాజెక్ట్: Marks Processor", C.green)}

      <Reveal at={L[0]} out={L[5] - 4} dir="right" style={{ left: 110, top: 180 }}>
        <Pill text="Combining Generators, Lambda, map, filter, and sorted in a Data Pipeline! 🎓" size={32} solid color={C.green} />
      </Reveal>

      <Reveal at={L[5]} dir="scale" style={{ left: 110, top: 180 }}>
        <Stage
          at={L[5]}
          file="student_marks_processor.py"
          code={C10_CODE}
          typeFrom={L[5]}
          typeTo={L[5] + 25}
          hl={[
            { line: 4, from: L[6], to: L[7], color: C.green },
            { line: 11, from: L[7], to: L[8], color: C.blue },
            { line: 15, from: L[8], to: L[9], color: C.cyan },
            { line: 19, from: L[9], to: L[10], color: C.amber },
          ]}
          term={[
            {
              at: L[10],
              lines: [
                T("python student_marks_processor.py", L[10]),
                { t: "Original Marks: [45, 80, 35, 90, 60]", at: L[10] + 4, kind: "out" },
                { t: "Updated (+5 Bonus): [50, 85, 40, 95, 65]", at: L[10] + 8, kind: "ok" },
                { t: "Passed (>= 50): [50, 85, 95, 65]", at: L[10] + 12, kind: "ok" },
                { t: "Ranked: [95, 85, 65, 50, 40]", at: L[10] + 16, kind: "ok" },
              ],
            },
          ]}
          h={540}
          fs={23}
          lh={32}
        />
      </Reveal>

      <Reveal at={L[11]} dir="scale" style={{ left: 340, top: 750 }}>
        <Pill text="Clean functional pipeline: processed, filtered & ranked in seconds! 🚀" size={30} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[5]} />
      <Sfx name="ting" at={L[7]} />
      <Sfx name="ting" at={L[8]} />
      <Sfx name="chime" at={L[10]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 11: Common Beginner Mistakes (11)
   ========================================================================= */
export const C11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  return (
    <>
      {H("11", "Common Mistakes to Avoid", "సాధారణంగా చేసే 5 తప్పులు", C.rose)}

      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 170 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, width: 1700 }}>
          {[
            {
              title: "1. next() after exhaustion",
              wrong: "next(it) # when empty\n# raises StopIteration!",
              right: "for item in it:\n    # handles stop automatically",
              desc: "Calling next() on an exhausted iterator raises StopIteration exception.",
              at: L[1],
            },
            {
              title: "2. yield vs return",
              wrong: "def gen():\n    return 10 # terminates!",
              right: "def gen():\n    yield 10 # pauses & resumes",
              desc: "return ends the function; yield freezes execution state and pauses.",
              at: L[2],
            },
            {
              title: "3. Expecting auto-restart",
              wrong: "# Looping same generator\n# second time does nothing!",
              right: "# Create a new generator\nnew_gen = my_func()",
              desc: "Generators are single-use streams. Recreate the generator to loop again.",
              at: L[3],
            },
            {
              title: "4. Complicated Lambdas",
              wrong: "lambda x: ... 10 lines ...",
              right: "def process(x):\n    # write clean def function",
              desc: "Lambda is strictly for single-expression operations. Avoid nested logic.",
              at: L[4],
            },
            {
              title: "5. Forgetting list()",
              wrong: "print(map(fn, data))\n# <map object at 0x...>",
              right: "print(list(map(fn, data)))\n# [values...]",
              desc: "map() and filter() return lazy iterators. Wrap with list() to view elements.",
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
   SCENE 12: Summary, Homework & Next Video (12)
   ========================================================================= */
export const C12: React.FC<P> = ({ dur }) => {
  const L = Ls(11, dur);
  return (
    <>
      {H("12", "Summary, Homework & Next Video", "సారాంశం & హోమ్‌వర్క్", C.blue)}

      {/* Summary Recap (L[0] to L[3]) */}
      <Reveal at={L[0]} out={L[3] - 4} dir="scale" style={{ left: 110, top: 170 }}>
        <div style={{ width: 1700 }}>
          <Pill text="🎉 What We Mastered in Video 12:" size={32} solid color={C.blue} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, marginTop: 24 }}>
            {[
              { t: "Iterables", sub: "Collections that can be looped", c: C.cyan },
              { t: "Iterators", sub: "iter() and next() mechanics", c: C.blue },
              { t: "StopIteration", sub: "Clean exhaustion signal", c: C.rose },
              { t: "Custom Iterators", sub: "__iter__ & __next__ methods", c: C.violet },
              { t: "Generators", sub: "yield keyword & lazy eval", c: C.green },
              { t: "Generator Expr", sub: "Round brackets ( ) syntax", c: C.amber },
              { t: "Lambda Functions", sub: "Anonymous single-line functions", c: C.rose },
              { t: "map, filter, sorted", sub: "Functional data pipelines", c: C.blue },
            ].map((it) => (
              <Card key={it.t} w={405} h={140} pad={18} ring={it.c}>
                <div style={{ fontSize: 22, fontWeight: 900, color: it.c }}>{it.t}</div>
                <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>{it.sub}</div>
              </Card>
            ))}
          </div>
        </div>
      </Reveal>

      {/* 6 Homework Tasks (L[3] to L[11]) */}
      <Reveal at={L[3]} out={L[11] - 4} dir="scale" style={{ left: 110, top: 170 }}>
        <div style={{ width: 1700 }}>
          <Pill text="📝 6 Homework Tasks to Practice in VS Code:" size={32} solid color={C.amber} />
          <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 18 }}>
            {[
              { no: "Task 1", title: "Manual Iterator", desc: "Convert a 5-name list to an iterator and print each using next().", c: C.blue, at: L[4] },
              { no: "Task 2", title: "Custom Iterator Class", desc: "Build a class that yields numbers from 1 to 5 using __iter__ and __next__.", c: C.cyan, at: L[5] },
              { no: "Task 3", title: "Even Number Generator", desc: "Write a generator yielding even numbers from 2 to 20 using yield.", c: C.green, at: L[6] },
              { no: "Task 4", title: "Lambda Suite", desc: "Write lambdas for square, cube, largest of two, and even/odd check.", c: C.rose, at: L[7] },
              { no: "Task 5", title: "map() and filter()", desc: "List 1-20: calculate squares with map(), select evens with filter().", c: C.violet, at: L[8] },
              { no: "Task 6", title: "Student Ranker", desc: "Sort a list of student (name, mark) tuples by marks descending.", c: C.amber, at: L[9] },
            ].map((t) => (
              <Reveal key={t.no} at={t.at} dir="left" style={{ position: "relative" as const }}>
                <Card w={1700} h={76} pad={14} ring={t.c} style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <div style={{ padding: "6px 14px", borderRadius: 10, background: t.c, color: "#fff", fontWeight: 900, fontSize: 18 }}>{t.no}</div>
                  <div style={{ fontSize: 22, fontWeight: 900, color: t.c }}>{t.title}:</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: C.ink }}>{t.desc}</div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Next Video Teaser (L[11] onwards) */}
      <Reveal at={L[11]} dir="scale" style={{ left: 110, top: 220 }}>
        <div style={{ width: 1700 }}>
          <Card w={1700} h={460} ring={C.blue} pad={36} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64 }}>📐</div>
            <div style={{ fontSize: 44, fontWeight: 900, color: C.blue, marginTop: 12 }}>
              UP NEXT: VIDEO 13
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: C.ink, marginTop: 10 }}>
              Linear Algebra for AI – Vectors, Matrices & Basic Operations
            </div>
            <div style={{ fontSize: 26, fontWeight: 600, color: C.sub, marginTop: 18, maxWidth: 1200, margin: "18px auto" }}>
              Stepping into the mathematical foundations of Artificial Intelligence! Learn how <span style={{ color: C.blue, fontWeight: 800 }}>Vectors</span>, <span style={{ color: C.cyan, fontWeight: 800 }}>Matrices</span>, and <span style={{ color: C.green, fontWeight: 800 }}>Dot Products</span> power Machine Learning and Deep Learning models!
            </div>
            <div style={{ marginTop: 24 }}>
              <Pill text="Subscribe & Keep Coding! See you in Video 13! 🚀" size={32} solid color={C.blue} />
            </div>
          </Card>
        </div>
      </Reveal>

      <Sfx name="chime" at={L[0]} vol={0.4} />
      <Sfx name="ting" at={L[4]} />
      <Sfx name="ting" at={L[8]} />
      <Sfx name="chime" at={L[11]} vol={0.5} />
    </>
  );
};
