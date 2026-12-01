import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse, prog } from "../ui";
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
  const f = useCurrentFrame();
  const L = Ls(0, dur);
  return (
    <>
      <Sfx name="rise" at={0} vol={0.3} />
      {H("VIDEO 7", "Python Collections", "Python Collections", C.cyan)}

      {/* Recap pills */}
      {[
        ["Python Loops ✔", C.blue, 1],
        ["for · while · range() ✔", C.cyan, 2],
        ["Multiplication Table Generator ✔", C.violet, 3],
      ].map(([t, c, ln], i) => (
        <Reveal key={t as string} at={L[ln as number]} out={L[4] - 4} dir="up" style={{ left: 110 + i * 590, top: 220 }}>
          <Pill text={t as string} size={32} solid color={c as string} />
        </Reveal>
      ))}

      {/* Today Title */}
      <Reveal at={L[4]} out={L[5] - 4} dir="scale" style={{ left: 0, top: 380, width: 1920 }}>
        <div style={{ textAlign: "center", fontSize: 110, fontWeight: 900, color: C.blue }}>Today: COLLECTIONS 📦</div>
      </Reveal>

      {/* Question & 5 separate variables snippet */}
      <Reveal at={L[6]} out={L[11] - 4} dir="right" style={{ left: 110, top: 210 }}>
        <Snippet
          at={0}
          x={0}
          y={0}
          w={780}
          title="Storing 5 students in separate variables"
          lines={[
            <><K c={FN}>student1</K> = <K c={STR}>"Rahul"</K></>,
            <><K c={FN}>student2</K> = <K c={STR}>"Arun"</K></>,
            <><K c={FN}>student3</K> = <K c={STR}>"Priya"</K></>,
            <><K c={FN}>student4</K> = <K c={STR}>"Kiran"</K></>,
            <><K c={FN}>student5</K> = <K c={STR}>"Ravi"</K></>,
          ]}
          fs={36}
          ring={C.rose}
        />
      </Reveal>

      <Reveal at={L[9]} out={L[11] - 4} dir="scale" style={{ left: 960, top: 260 }}>
        <Card w={840} h={260} ring={C.rose} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 72 }}>😵</div>
          <div style={{ fontSize: 44, fontWeight: 900, color: C.rose }}>What if you have 100 students?</div>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.sub, marginTop: 10 }}>Creating 100 variables is NOT a good approach ✗</div>
        </Card>
      </Reveal>

      {/* Solution: Collections */}
      <Reveal at={L[11]} out={L[13] - 4} dir="scale" style={{ left: 110, top: 220 }}>
        <Card w={1700} h={360} ring={C.green} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20 }}>
          <div style={{ fontSize: 80 }}>📦</div>
          <div style={{ fontSize: 58, fontWeight: 900, color: C.green }}>Python provides COLLECTIONS!</div>
          <div style={{ fontSize: 36, fontWeight: 700, color: C.ink }}>Store multiple values in a SINGLE variable ✓</div>
        </Card>
      </Reveal>

      {/* 4 Collection Cards */}
      <Reveal at={L[13]} dir="down" style={{ left: 110, top: 200 }}>
        <Pill text="4 Important Collection Types" size={36} solid color={C.blue} />
      </Reveal>
      <div style={{ position: "absolute", left: 110, top: 290, display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px 30px", width: 1700 }}>
        {[
          { no: "1", name: "List", brk: "[ ]", desc: "Ordered · Changeable · Duplicates allowed", c: C.blue, ln: 14 },
          { no: "2", name: "Tuple", brk: "( )", desc: "Ordered · Immutable · Duplicates allowed", c: C.cyan, ln: 15 },
          { no: "3", name: "Set", brk: "{ }", desc: "Unordered · Unique values only", c: C.violet, ln: 16 },
          { no: "4", name: "Dictionary", brk: "{key: value}", desc: "Ordered · Key-Value pairs · Unique keys", c: C.green, ln: 17 },
        ].map((item) => (
          <Reveal key={item.name} at={L[item.ln]} dir="left" dist={40} style={{ position: "relative" as const }}>
            <Card w={835} h={190} pad={22} ring={item.c} style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 72, height: 72, borderRadius: 36, background: item.c, color: "#fff", fontSize: 38, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", flex: "none" }}>{item.no}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                  <div style={{ fontSize: 44, fontWeight: 900, color: item.c }}>{item.name}</div>
                  <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.ink }}>{item.brk}</div>
                </div>
                <div style={{ fontSize: 26, fontWeight: 700, color: C.sub, marginTop: 8 }}>{item.desc}</div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[18]} dir="scale" style={{ left: 110, top: 760 }}>
        <Pill text="Let’s understand each one with practical examples! 🚀" size={36} solid color={C.green} />
      </Reveal>
      <Sfx name="pop" at={L[14]} />
      <Sfx name="pop" at={L[15]} />
      <Sfx name="pop" at={L[16]} />
      <Sfx name="pop" at={L[17]} />
      <Sfx name="pop" at={L[4]} />
      <Sfx name="impact" at={L[9]} vol={0.25} />
      <Sfx name="chime" at={L[11]} vol={0.3} />
      <Sfx name="chime" at={L[18]} vol={0.35} />
      <div style={{ display: "none" }}>{f}</div>
    </>
  );
};

/* =========================================================================
   SCENE 2: Overview Comparison Table (02)
   ========================================================================= */
export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  const rows = [
    { name: "List", brk: "[ ]", ord: "Yes", chg: "Yes", dup: "Allowed", c: C.blue, ln: 3 },
    { name: "Tuple", brk: "( )", ord: "Yes", chg: "No 🔒", dup: "Allowed", c: C.cyan, ln: 4 },
    { name: "Set", brk: "{ }", ord: "No", chg: "Yes", dup: "Not allowed ✗", c: C.violet, ln: 5 },
    { name: "Dictionary", brk: "{k: v}", ord: "Yes", chg: "Yes", dup: "Keys unique ★", c: C.green, ln: 6 },
  ];
  return (
    <>
      {H("OVERVIEW", "Introduction to Python Collections", "Python Collections పరిచయం", C.cyan)}
      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Different collection types to store multiple values" size={34} solid color={C.blue} />
      </Reveal>

      {/* Comparison Matrix Table */}
      <Reveal at={L[2]} dir="up" style={{ left: 110, top: 280 }}>
        <Card w={1700} h={460} ring={C.blue} pad={0} style={{ overflow: "hidden" }}>
          <div style={{ display: "flex", background: "#0F2A5C", color: "#DDEBFF", fontFamily: MONO, fontSize: 32, fontWeight: 900, padding: "18px 24px" }}>
            <div style={{ flex: 1.2 }}>Collection</div>
            <div style={{ flex: 0.9 }}>Syntax</div>
            <div style={{ flex: 1 }}>Ordered</div>
            <div style={{ flex: 1 }}>Changeable</div>
            <div style={{ flex: 1.4 }}>Duplicates</div>
          </div>
          {rows.map((r, i) => (
            <Reveal key={r.name} at={L[r.ln]} dir="left" dist={30} style={{ position: "relative" as const }}>
              <div style={{ display: "flex", alignItems: "center", padding: "18px 24px", borderBottom: `2px solid ${C.mist}`, fontFamily: MONO, fontSize: 34, fontWeight: 800 }}>
                <div style={{ flex: 1.2, color: r.c, fontWeight: 900 }}>{r.name}</div>
                <div style={{ flex: 0.9, color: C.ink }}>{r.brk}</div>
                <div style={{ flex: 1, color: r.ord === "Yes" ? C.green : C.rose }}>{r.ord}</div>
                <div style={{ flex: 1, color: r.chg.startsWith("Yes") ? C.green : C.rose }}>{r.chg}</div>
                <div style={{ flex: 1.4, color: r.dup.includes("Not") ? C.rose : C.green }}>{r.dup}</div>
              </div>
            </Reveal>
          ))}
        </Card>
      </Reveal>

      <Reveal at={L[7]} dir="scale" style={{ left: 110, top: 780 }}>
        <Pill text="💡 Remember these differences to choose the right collection!" size={32} solid color={C.amber} />
      </Reveal>
      <Reveal at={L[9]} dir="right" style={{ left: 110, top: 860 }}>
        <Pill text="Let’s start with Lists ➜" size={34} solid color={C.blue} />
      </Reveal>
      <Sfx name="pop" at={L[3]} />
      <Sfx name="pop" at={L[4]} />
      <Sfx name="pop" at={L[5]} />
      <Sfx name="pop" at={L[6]} />
      <Sfx name="chime" at={L[9]} vol={0.3} />
    </>
  );
};

/* =========================================================================
   SCENE 3: Python Lists (03)
   ========================================================================= */
export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  const r1 = L[8];
  const t1: TL[] = [T("python lists.py", r1), { t: "['Rahul', 'Arun', 'Priya', 'Kiran']", at: r1 + 35, kind: "ok" }];

  const r2 = L[13];
  const t2: TL[] = [T("python access.py", r2), { t: "Rahul", at: r2 + 35, kind: "ok" }, { t: "Arun", at: r2 + 50, kind: "ok" }, { t: "Priya", at: r2 + 65, kind: "ok" }];

  return (
    <>
      {H("LIST", "Python Lists", "Python Lists", C.blue)}

      {/* Features checklist */}
      <Reveal at={L[0]} out={L[5] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Store multiple values in a single variable" size={32} solid color={C.blue} />
      </Reveal>
      <Reveal at={L[2]} out={L[5] - 4} dir="scale" style={{ left: 110, top: 280 }}>
        <div style={{ display: "flex", gap: 16 }}>
          {["Ordered ✔", "Changeable ✔", "Duplicates Allowed ✔", "Mixed Types ✔"].map((f, i) => (
            <Pill key={f} text={f} size={28} solid color={[C.blue, C.cyan, C.green, C.violet][i]} />
          ))}
        </div>
      </Reveal>
      <Reveal at={L[4]} out={L[5] - 4} dir="up" style={{ left: 110, top: 380 }}>
        <Card w={700} h={140} ring={C.cyan} style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: C.blue }}>square brackets: [ ]</div>
        </Card>
      </Reveal>

      {/* Stage 1: Creating & Printing a List */}
      <Stage
        at={L[5]}
        out={L[10] - 4}
        file="lists.py"
        code={['students = ["Rahul", "Arun", "Priya", "Kiran"]', "", "print(students)"]}
        typeFrom={L[5] + 8}
        typeTo={L[7] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }]}
      />
      <Seq L={L} end={L[10]} items={[[6, "create a list called students", C.blue], [7, "stores 4 student names", C.cyan], [8, "prints the entire list", C.green]]} />

      {/* Stage 2: Indexing [0], [1], [-1] */}
      <Stage
        at={L[10]}
        out={L[17] - 4}
        file="access.py"
        code={['students = ["Rahul", "Arun", "Priya", "Kiran"]', "", "print(students[0])", "print(students[1])", "print(students[2])", "print(students[-1])"]}
        typeFrom={L[10] + 8}
        typeTo={L[12] - 4}
        h={470}
        hl={[
          { line: 2, from: L[13], to: L[14], color: C.blue },
          { line: 3, from: L[14], to: L[15], color: C.cyan },
          { line: 5, from: L[15], to: L[17], color: C.violet },
        ]}
        term={[{ at: r2, lines: t2 }]}
      />
      <Strip y={690} out={L[17] - 4} items={["Rahul", "Arun", "Priya", "Kiran"].map((nm, k) => ({ t: nm, at: L[11] + k * 8, c: C.blue, sub: `index: ${k}` }))} />
      <Seq L={L} end={L[17]} items={[[11, "indexing starts from 0", C.blue], [13, "students[0] → Rahul", C.blue], [15, "negative indexing: [-1] = last element", C.violet]]} />

      {/* Stage 3: Updating and Methods */}
      <Reveal at={L[17]} out={L[28] - 4} dir="right" style={{ left: 110, top: 200 }}>
        <Snippet
          at={0}
          x={0}
          y={0}
          w={880}
          title="Updating & Adding Elements"
          lines={[
            <><K c={FN}>students</K>[<K c={NUM}>1</K>] = <K c={STR}>"Chaitanya"</K>  <K c={C.green}># update</K></>,
            <><K c={FN}>students</K>.<K c={KW}>append</K>(<K c={STR}>"Priya"</K>)        <K c={C.blue}># adds at end</K></>,
            <><K c={FN}>students</K>.<K c={KW}>insert</K>(<K c={NUM}>1</K>, <K c={STR}>"Priya"</K>)     <K c={C.cyan}># adds at index</K></>,
            <><K c={FN}>students</K>.<K c={KW}>extend</K>([<K c={STR}>"Priya"</K>, <K c={STR}>"Kiran"</K>]) <K c={C.violet}># multiple</K></>,
          ]}
          fs={29}
          ring={C.blue}
        />
      </Reveal>
      <Seq
        L={L}
        end={L[28]}
        items={[
          [17, "Lists are changeable: update by index", C.green],
          [21, "append(): adds at the end", C.blue],
          [23, "insert(1, val): adds at specific index", C.cyan],
          [25, "extend(): adds multiple elements", C.violet],
        ]}
        x={1030}
        y={240}
      />

      {/* Stage 4: Removing & Operations */}
      <Reveal at={L[28]} dir="up" style={{ left: 110, top: 200 }}>
        <Snippet
          at={0}
          x={0}
          y={0}
          w={880}
          title="Removing & Useful Operations"
          lines={[
            <><K c={FN}>students</K>.<K c={KW}>remove</K>(<K c={STR}>"Arun"</K>)   <K c={C.rose}># removes value</K></>,
            <><K c={FN}>students</K>.<K c={KW}>pop</K>()         <K c={C.amber}># removes last</K></>,
            <><K c={FN}>students</K>.<K c={KW}>pop</K>(<K c={NUM}>0</K>)        <K c={C.rose}># removes index 0</K></>,
            <><K c={KW}>len</K>(<K c={FN}>numbers</K>)        <K c={C.blue}># length</K></>,
            <><K c={FN}>numbers</K>.<K c={KW}>sort</K>()         <K c={C.green}># ascending sort</K></>,
            <><K c={FN}>numbers</K>.<K c={KW}>reverse</K>()      <K c={C.violet}># reverse order</K></>,
          ]}
          fs={29}
          ring={C.rose}
        />
      </Reveal>
      <Seq
        L={L}
        end={dur}
        items={[
          [28, "remove('Arun'): remove by name", C.rose],
          [30, "pop(): removes last element", C.amber],
          [33, "len(), sort(), reverse()", C.blue],
          [36, "Lists: the most used collection in Python! ★", C.green],
        ]}
        x={1030}
        y={240}
      />
      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="chime" at={L[36]} vol={0.3} />
    </>
  );
};

/* =========================================================================
   SCENE 4: Python Tuples (04)
   ========================================================================= */
export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  const r = L[6];
  const t: TL[] = [T("python tuples.py", r), { t: "('Red', 'Green', 'Blue')", at: r + 35, kind: "ok" }];

  return (
    <>
      {H("TUPLE", "Python Tuples", "Python Tuples", C.cyan)}

      <Reveal at={L[1]} out={L[5] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Similar to a list, but CANNOT be changed after creation" size={32} solid color={C.cyan} />
      </Reveal>
      <Reveal at={L[2]} out={L[5] - 4} dir="scale" style={{ left: 110, top: 280 }}>
        <div style={{ display: "flex", gap: 16 }}>
          {["Ordered ✔", "Immutable (Unchangeable) 🔒", "Duplicates Allowed ✔", "Round brackets ( )"].map((f, i) => (
            <Pill key={f} text={f} size={28} solid color={[C.cyan, C.rose, C.blue, C.violet][i]} />
          ))}
        </div>
      </Reveal>

      {/* Code stage */}
      <Stage
        at={L[4]}
        out={L[9] - 4}
        file="tuples.py"
        code={['colors = ("Red", "Green", "Blue")', "", "print(colors)", "print(colors[0])", "print(colors[-1])"]}
        typeFrom={L[4] + 8}
        typeTo={L[6] - 4}
        h={470}
        term={[{ at: r, lines: t }]}
      />
      <Seq L={L} end={L[9]} items={[[5, "round brackets: ( )", C.cyan], [7, "access elements using index: [0], [-1]", C.blue]]} />

      {/* Immutable Error Highlight */}
      <Reveal at={L[9]} out={L[16] - 4} dir="scale" style={{ left: 110, top: 210 }}>
        <Card w={840} h={400} ring={C.rose}>
          <div style={{ fontSize: 32, fontWeight: 900, color: C.rose, letterSpacing: 2 }}>⚠️ IMMUTABLE</div>
          <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.ink, margin: "14px 0" }}>
            colors[0] = <span style={{ color: C.rose }}>"Yellow"</span>
          </div>
          <div style={{ borderRadius: 16, background: "#0F2A5C", padding: "16px 20px", fontFamily: MONO, fontSize: 22, lineHeight: 1.4, color: "#F87171" }}>
            TypeError: 'tuple' object does not support item assignment
          </div>
          <div style={{ marginTop: 14, fontSize: 26, fontWeight: 700, color: C.sub }}>Once created, elements CANNOT be changed!</div>
        </Card>
      </Reveal>
      <Seq
        L={L}
        end={L[16]}
        items={[
          [10, "trying to update causes TypeError", C.rose],
          [12, "Immutable = unchangeable", C.amber],
          [13, "methods: count() & index()", C.blue],
        ]}
        x={1000}
        y={240}
      />

      {/* Single element tuple rule */}
      <Reveal at={L[16]} dir="scale" style={{ left: 110, top: 220 }}>
        <Card w={840} h={440} ring={C.amber}>
          <div style={{ fontSize: 32, fontWeight: 900, color: C.amber, letterSpacing: 2 }}>⚠️ SINGLE-ELEMENT TUPLE</div>
          <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
            <div style={{ flex: 1, padding: 16, borderRadius: 18, background: "#E8F8F5", border: `3px solid ${C.green}` }}>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.green }}>CORRECT ✓</div>
              <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, margin: "8px 0" }}>a = (10,)</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.sub }}>has comma → Tuple</div>
            </div>
            <div style={{ flex: 1, padding: 16, borderRadius: 18, background: "#FEE2E2", border: `3px solid ${C.rose}` }}>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.rose }}>WRONG ✗</div>
              <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, margin: "8px 0" }}>a = (10)</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.sub }}>no comma → integer!</div>
            </div>
          </div>
          <div style={{ marginTop: 24, fontSize: 28, fontWeight: 800, color: C.ink }}>Always include a trailing comma for a 1-item tuple!</div>
        </Card>
      </Reveal>
      <Seq
        L={L}
        end={dur}
        items={[
          [17, "Single element tuple MUST have a comma", C.amber],
          [20, "List: when data changes · Tuple: when data is constant", C.green],
        ]}
        x={1000}
        y={240}
      />
      <Sfx name="click" at={r} vol={0.4} />
      <Sfx name="impact" at={L[9]} vol={0.3} />
      <Sfx name="chime" at={L[20]} vol={0.3} />
    </>
  );
};

/* =========================================================================
   SCENE 5: Python Sets (05)
   ========================================================================= */
export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  const r1 = L[6];
  const t1: TL[] = [T("python sets.py", r1), { t: "{10, 20, 30, 40}", at: r1 + 35, kind: "ok" }];

  const r2 = L[9];
  const t2: TL[] = [T("python dup.py", r2), { t: "{10, 20, 30}", at: r2 + 35, kind: "ok" }];

  return (
    <>
      {H("SET", "Python Sets", "Python Sets", C.violet)}

      <Reveal at={L[1]} out={L[7] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Used to store UNIQUE values only" size={32} solid color={C.violet} />
      </Reveal>
      <Reveal at={L[2]} out={L[7] - 4} dir="scale" style={{ left: 110, top: 280 }}>
        <div style={{ display: "flex", gap: 16 }}>
          {["Unordered 🔀", "Changeable ✔", "No Duplicates Allowed ✗", "Curly brackets { }"].map((f, i) => (
            <Pill key={f} text={f} size={28} solid color={[C.violet, C.blue, C.rose, C.cyan][i]} />
          ))}
        </div>
      </Reveal>

      {/* Stage: duplicate removal */}
      <Stage
        at={L[4]}
        out={L[10] - 4}
        file="sets.py"
        code={["# Sets automatically remove duplicates", "numbers = {10, 20, 20, 30, 30}", "", "print(numbers)"]}
        typeFrom={L[4] + 8}
        typeTo={L[8] - 4}
        h={470}
        term={[{ at: r1, lines: t1 }, { at: r2, lines: t2 }]}
      />
      <Strip y={690} out={L[10] - 4} items={[{ t: "10", at: L[8], c: C.green }, { t: "20", at: L[8] + 8, c: C.green }, { t: "20", at: L[8] + 16, c: C.rose, sub: "dropped", faded: true }, { t: "30", at: L[8] + 24, c: C.green }, { t: "30", at: L[8] + 32, c: C.rose, sub: "dropped", faded: true }]} />
      <Seq L={L} end={L[10]} items={[[7, "duplicates are automatically removed", C.violet], [9, "output has only unique values: {10, 20, 30}", C.green]]} />

      {/* Set Methods & Operations */}
      <Reveal at={L[10]} dir="right" style={{ left: 110, top: 200 }}>
        <Snippet
          at={0}
          x={0}
          y={0}
          w={880}
          title="Adding & Removing Elements"
          lines={[
            <><K c={FN}>numbers</K>.<K c={KW}>add</K>(<K c={NUM}>40</K>)            <K c={C.blue}># adds one element</K></>,
            <><K c={FN}>numbers</K>.<K c={KW}>update</K>([<K c={NUM}>50</K>, <K c={NUM}>60</K>])   <K c={C.cyan}># adds multiple</K></>,
            <><K c={FN}>numbers</K>.<K c={KW}>remove</K>(<K c={NUM}>20</K>)         <K c={C.rose}># error if missing</K></>,
            <><K c={FN}>numbers</K>.<K c={KW}>discard</K>(<K c={NUM}>99</K>)        <K c={C.green}># safe: no error</K></>,
          ]}
          fs={28}
          ring={C.violet}
        />
      </Reveal>
      <Seq
        L={L}
        end={L[18]}
        items={[
          [10, "add(): add 1 element · update(): add multiple", C.blue],
          [14, "remove() raises KeyError if missing", C.rose],
          [17, "discard() safely skips if missing", C.green],
        ]}
        x={1030}
        y={240}
      />

      {/* Union vs Intersection */}
      <Reveal at={L[18]} dir="scale" style={{ left: 110, top: 580 }}>
        <div style={{ display: "flex", gap: 24 }}>
          <Card w={840} h={260} ring={C.blue}>
            <div style={{ fontSize: 30, fontWeight: 900, color: C.blue }}>UNION: a.union(b)</div>
            <div style={{ fontFamily: MONO, fontSize: 32, margin: "8px 0" }}>{`{1, 2, 3} ∪ {3, 4, 5} → {1, 2, 3, 4, 5}`}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub }}>Combines all unique values from both sets</div>
          </Card>
          <Card w={840} h={260} ring={C.green}>
            <div style={{ fontSize: 30, fontWeight: 900, color: C.green }}>INTERSECTION: a.intersection(b)</div>
            <div style={{ fontFamily: MONO, fontSize: 32, margin: "8px 0" }}>{`{1, 2, 3} ∩ {3, 4, 5} → {3}`}</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: C.sub }}>Finds only the common elements</div>
          </Card>
        </div>
      </Reveal>
      <Sfx name="click" at={r1} vol={0.4} />
      <Sfx name="impact" at={L[8]} vol={0.25} />
      <Sfx name="chime" at={L[18]} vol={0.3} />
    </>
  );
};

/* =========================================================================
   SCENE 6: Python Dictionaries (06)
   ========================================================================= */
export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  const r = L[8];
  const t: TL[] = [T("python dictionaries.py", r), { t: "{'name': 'Chaitanya', 'age': 20, 'course': 'CSE'}", at: r + 35, kind: "ok" }];

  return (
    <>
      {H("DICT", "Python Dictionaries", "Python Dictionaries", C.blue)}

      <Reveal at={L[1]} out={L[5] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Stores structured data in KEY-VALUE pairs 🔑: 📦" size={34} solid color={C.blue} />
      </Reveal>

      {/* Code stage */}
      <Stage
        at={L[5]}
        out={L[14] - 4}
        file="dictionaries.py"
        code={['student = {', '    "name": "Chaitanya",', '    "age": 20,', '    "course": "CSE"', "}", "", "print(student)", 'print(student["name"])', 'print(student.get("course"))']}
        typeFrom={L[5] + 8}
        typeTo={L[7] - 4}
        h={470}
        term={[{ at: r, lines: t }]}
      />
      <Seq
        L={L}
        end={L[14]}
        items={[
          [7, "name = key · Chaitanya = value", C.blue],
          [10, "access by key: student['name']", C.cyan],
          [12, "get(): returns None if key is missing (safe!)", C.green],
        ]}
      />

      {/* Updating & Methods */}
      <Reveal at={L[14]} dir="scale" style={{ left: 110, top: 200 }}>
        <Snippet
          at={0}
          x={0}
          y={0}
          w={880}
          title="Updating & Dictionary Methods"
          lines={[
            <><K c={FN}>student</K>[<K c={STR}>"age"</K>] = <K c={NUM}>21</K>         <K c={C.green}># update value</K></>,
            <><K c={FN}>student</K>[<K c={STR}>"grade"</K>] = <K c={STR}>"A"</K>       <K c={C.blue}># add new key</K></>,
            <><K c={FN}>student</K>.<K c={KW}>pop</K>(<K c={STR}>"age"</K>)           <K c={C.rose}># remove key</K></>,
            <><K c={FN}>student</K>.<K c={KW}>keys</K>()              <K c={C.cyan}># all keys</K></>,
            <><K c={FN}>student</K>.<K c={KW}>values</K>()            <K c={C.violet}># all values</K></>,
            <><K c={FN}>student</K>.<K c={KW}>items</K>()             <K c={C.green}># (key, value) pairs</K></>,
          ]}
          fs={28}
          ring={C.blue}
        />
      </Reveal>

      {/* For loop with dictionary */}
      <Reveal at={L[21]} dir="left" style={{ left: 1020, top: 200 }}>
        <Snippet
          at={0}
          x={0}
          y={0}
          w={780}
          title="Looping with .items()"
          lines={[
            <><K c={KW}>for</K> key, val <K c={KW}>in</K> <K c={FN}>student</K>.<K c={KW}>items</K>():</>,
            <>&nbsp;&nbsp;&nbsp;&nbsp;<K c={FN}>print</K>(key, <K c={STR}>":"</K>, val)</>,
          ]}
          fs={28}
          ring={C.green}
        />
      </Reveal>
      <Seq
        L={L}
        end={dur}
        items={[
          [15, "update value or assign a brand new key", C.blue],
          [17, "pop('age') removes a key", C.rose],
          [19, "keys(), values(), items() methods", C.cyan],
          [22, "Dictionaries: ideal for structured real-world data!", C.green],
        ]}
        x={1020}
        y={460}
      />
      <Sfx name="click" at={r} vol={0.4} />
      <Sfx name="chime" at={L[22]} vol={0.3} />
    </>
  );
};

/* =========================================================================
   SCENE 7: Difference Between Collections (07)
   ========================================================================= */
export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  const cards = [
    { name: "List", brk: "[ ]", ord: "Ordered", chg: "Changeable", dup: "Duplicates", when: "When you need an ordered list that changes", c: C.blue, ln: 1 },
    { name: "Tuple", brk: "( )", ord: "Ordered", chg: "Unchangeable", dup: "Duplicates", when: "When data should stay constant and safe", c: C.cyan, ln: 2 },
    { name: "Set", brk: "{ }", ord: "Unordered", chg: "Changeable", dup: "Unique only", when: "When you need unique values and operations", c: C.violet, ln: 3 },
    { name: "Dictionary", brk: "{k:v}", ord: "Ordered", chg: "Changeable", dup: "Unique keys", when: "When data has structured key-value pairs", c: C.green, ln: 4 },
  ];
  return (
    <>
      {H("COMPARE", "Collections Summary", "Collections తేడాలు", C.violet)}
      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Quick reference: Which collection should you use?" size={32} solid color={C.violet} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 270, display: "flex", gap: 20 }}>
        {cards.map((c) => (
          <Reveal key={c.name} at={L[c.ln]} dir="up" style={{ position: "relative" as const }}>
            <Card w={405} h={460} ring={c.c}>
              <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: c.c }}>{c.name}</div>
              <div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900, color: C.ink, margin: "8px 0" }}>{c.brk}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, margin: "14px 0" }}>
                <Pill text={c.ord} size={20} color={c.c} />
                <Pill text={c.chg} size={20} color={c.c} />
                <Pill text={c.dup} size={20} color={c.c} />
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: C.sub, marginTop: 12 }}>{c.when}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[10]} dir="scale" style={{ left: 110, top: 780 }}>
        <Card w={1700} h={130} ring={C.amber} style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ fontSize: 44 }}>💡</div>
          <div style={{ fontSize: 28, fontWeight: 800 }}>
            <span style={{ color: C.rose, fontFamily: MONO }}>{`{ }`}</span> creates an empty <span style={{ color: C.blue }}>Dictionary</span>! To create an empty set, use <span style={{ color: C.green, fontFamily: MONO }}>set()</span>.
          </div>
        </Card>
      </Reveal>
      <Sfx name="pop" at={L[1]} />
      <Sfx name="pop" at={L[2]} />
      <Sfx name="pop" at={L[3]} />
      <Sfx name="pop" at={L[4]} />
      <Sfx name="chime" at={L[10]} vol={0.3} />
    </>
  );
};

/* =========================================================================
   SCENE 8: Mini Project - Student Marks Management (08)
   ========================================================================= */
export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  const r = L[13];
  const t: TL[] = [
    T("python student_marks.py", r),
    { t: "Enter student name: ", at: r + 30, kind: "ask", ans: "Chaitanya", ansAt: r + 45 },
    { t: "Enter subject mark: ", at: r + 65, kind: "ask", ans: "80", ansAt: r + 75 },
    { t: "Enter subject mark: ", at: r + 90, kind: "ask", ans: "90", ansAt: r + 100 },
    { t: "Enter subject mark: ", at: r + 115, kind: "ask", ans: "70", ansAt: r + 125 },
    { t: "----- STUDENT REPORT -----", at: r + 145, kind: "ok" },
    { t: "Name: Chaitanya", at: r + 155, kind: "out" },
    { t: "Marks: [80, 90, 70]", at: r + 165, kind: "out" },
    { t: "Total: 240", at: r + 175, kind: "ok" },
    { t: "Average: 80.0", at: r + 185, kind: "ok" },
    { t: "Result: Pass", at: r + 195, kind: "ok" },
  ];

  return (
    <>
      {H("PROJECT", "Student Marks Management", "Mini Project: Marks System", C.blue)}

      <Reveal at={L[1]} out={L[5] - 4} dir="scale" style={{ left: 260, top: 300 }}>
        <Card w={1400} h={300} ring={C.blue} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 90 }}>📊</div>
          <div style={{ fontSize: 56, fontWeight: 900 }}>STUDENT MARKS <span style={{ color: C.blue }}>MANAGEMENT SYSTEM</span></div>
          <div style={{ fontSize: 28, fontWeight: 700, color: C.sub, marginTop: 10 }}>Combining Lists + Dictionaries + Loops + Conditions!</div>
        </Card>
      </Reveal>

      {/* Stage: student_marks.py */}
      <Stage
        at={L[5]}
        out={L[14] - 4}
        file="student_marks.py"
        code={[
          'name = input("Enter student name: ")',
          "marks = []",
          "for i in range(3):",
          '    mark = int(input("Enter subject mark: "))',
          "    marks.append(mark)",
          'student = {"name": name, "marks": marks}',
          "total = 0",
          'for mark in student["marks"]:',
          "    total = total + mark",
          "average = total / len(marks)",
          'if average >= 35: print("Result: Pass")',
          'else: print("Result: Fail")',
        ]}
        typeFrom={L[5] + 8}
        typeTo={L[12] - 4}
        h={470}
        term={[{ at: r, lines: t }]}
      />
      <Seq
        L={L}
        end={L[14]}
        items={[
          [6, "input() student name", C.blue],
          [7, "empty list: marks = []", C.cyan],
          [8, "loop 3 times → append each mark", C.violet],
          [9, "dictionary student = {name, marks}", C.green],
          [10, "loop through marks → calculate total", C.amber],
          [11, "average = total / len(marks)", C.blue],
          [12, "if average >= 35 → Pass else Fail", C.green],
        ]}
      />

      {/* Final Report Card Display */}
      <Reveal at={L[14]} dir="scale" style={{ left: 460, top: 220 }}>
        <Card w={1000} h={580} ring={C.green} pad={30}>
          <div style={{ textAlign: "center", fontSize: 40, fontWeight: 900, color: C.green }}>----- STUDENT REPORT -----</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 26, fontFamily: MONO, fontSize: 36, fontWeight: 800 }}>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `2px solid ${C.mist}`, paddingBottom: 10 }}>
              <span style={{ color: C.sub }}>Name:</span> <span style={{ color: C.ink }}>Chaitanya</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `2px solid ${C.mist}`, paddingBottom: 10 }}>
              <span style={{ color: C.sub }}>Marks:</span> <span style={{ color: C.blue }}>[80, 90, 70]</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `2px solid ${C.mist}`, paddingBottom: 10 }}>
              <span style={{ color: C.sub }}>Total:</span> <span style={{ color: C.green }}>240</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: `2px solid ${C.mist}`, paddingBottom: 10 }}>
              <span style={{ color: C.sub }}>Average:</span> <span style={{ color: C.cyan }}>80.0</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 10 }}>
              <span style={{ color: C.sub }}>Result:</span> <Pill text="PASS ✔" size={32} solid color={C.green} />
            </div>
          </div>
        </Card>
      </Reveal>
      <Sfx name="click" at={r} vol={0.4} />
      <Sfx name="chime" at={L[14]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 9: Common Mistakes (09)
   ========================================================================= */
export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  const mistakes = [
    { t: "Mistake 1", d: "Wrong Brackets", sub: "List: [ ] · Tuple: ( ) · Set/Dict: { }", at: 1, c: C.rose },
    { t: "Mistake 2", d: "Modifying a Tuple", sub: "Tuples are immutable 🔒 cannot update", at: 2, c: C.amber },
    { t: "Mistake 3", d: "Expecting Duplicates in Sets", sub: "Sets automatically drop duplicates", at: 3, c: C.violet },
    { t: "Mistake 4", d: "Missing Key in Dict", sub: "dict['x'] causes KeyError · use dict.get('x')", at: 4, c: C.rose },
    { t: "Mistake 5", d: "Confusing append() vs extend()", sub: "append(): 1 item · extend(): multiple items", at: 5, c: C.blue },
  ];
  return (
    <>
      {H("AVOID", "Common Mistakes", "Common Mistakes", C.rose)}
      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="5 common mistakes beginners make with collections" size={32} solid color={C.rose} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 270, display: "flex", flexDirection: "column", gap: 18 }}>
        {mistakes.map((m) => (
          <Reveal key={m.t} at={L[m.at]} dir="left" style={{ position: "relative" as const }}>
            <Card w={1700} h={96} pad={16} ring={m.c} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <Pill text={m.t} size={24} solid color={m.c} />
                <span style={{ fontSize: 32, fontWeight: 900, color: C.ink }}>{m.d}</span>
              </div>
              <div style={{ fontSize: 28, fontWeight: 700, color: C.sub }}>{m.sub}</div>
            </Card>
          </Reveal>
        ))}
      </div>
      <Sfx name="impact" at={L[1]} vol={0.25} />
      <Sfx name="impact" at={L[2]} vol={0.25} />
      <Sfx name="impact" at={L[4]} vol={0.25} />
    </>
  );
};

/* =========================================================================
   SCENE 10: Summary and Homework (10)
   ========================================================================= */
export const C10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  const R = ["Lists: ordered & changeable", "Tuples: ordered & immutable", "Sets: unique values", "Dictionaries: key-value pairs"];
  const tasks = [
    { t: "Task 1", d: "Shopping List", h: "List with 5 items, add & remove", a: 4, c: C.blue },
    { t: "Task 2", d: "Unique Numbers", h: "Convert list with duplicates to set", a: 5, c: C.cyan },
    { t: "Task 3", d: "Student Dictionary", h: "Dict with details, print with loop", a: 6, c: C.violet },
    { t: "Task 4", d: "Find Largest Number", h: "Iterate through numbers to find max", a: 7, c: C.amber },
  ];
  return (
    <>
      {H("REVISION", "Summary & Homework", "Summary & Homework", C.blue)}
      {/* 4 Revision chips */}
      <div style={{ position: "absolute", left: 110, top: 190, display: "flex", gap: 18 }}>
        {R.map((r, i) => (
          <Reveal key={r} at={L[1] + i * 8} dir="up" style={{ position: "relative" as const }}>
            <Card w={410} h={110} pad={14} ring={[C.blue, C.cyan, C.violet, C.green][i]} style={{ textAlign: "center", fontSize: 24, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {i + 1}. {r}
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[3]} dir="down" style={{ left: 110, top: 340 }}>
        <Pill text="✍️ HOMEWORK — Try these 4 programs" size={34} solid color={C.amber} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 430, display: "flex", gap: 20 }}>
        {tasks.map((t) => (
          <Reveal key={t.t} at={L[t.a]} dir="up" style={{ position: "relative" as const }}>
            <Card w={405} h={380} ring={t.c}>
              <div style={{ fontSize: 28, fontWeight: 900, color: t.c }}>{t.t}</div>
              <div style={{ fontSize: 32, fontWeight: 800, margin: "14px 0" }}>{t.d}</div>
              <Pill text={`💡 ${t.h}`} size={22} solid color={t.c} />
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[8]} dir="scale" style={{ left: 0, top: 850, width: 1920 }}>
        <div style={{ textAlign: "center" }}>
          <Pill text="Solve them yourself without copying! 💪" size={32} solid color={C.green} />
        </div>
      </Reveal>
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
  const fade = 1 - prog(f, L[4] - 6, L[4] + 8);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 220 }}>
          <Card w={780} h={260} ring={C.green} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 90 }}>👏</div>
            <div style={{ fontSize: 56, fontWeight: 900, color: C.green }}>Great Job!</div>
          </Card>
        </Reveal>
        <Reveal at={L[1]} dir="right" style={{ left: 110, top: 520 }}>
          <Card w={780} h={200} ring={C.blue} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32, fontWeight: 800, lineHeight: 1.25 }}>
            <span style={{ fontSize: 60 }}>📦</span>You mastered Python Collections!
          </Card>
        </Reveal>
        <Reveal at={L[2]} dir="left" style={{ left: 980, top: 220 }}>
          <Card w={830} h={560} ring={C.cyan} style={{ boxShadow: `0 0 ${16 + 20 * pulse(f, 50)}px ${C.cyan}66` }}>
            <div style={{ fontSize: 24, fontWeight: 900, color: C.cyan, letterSpacing: 3 }}>NEXT · VIDEO 8</div>
            <div style={{ fontSize: 56, fontWeight: 900, margin: "10px 0 26px" }}>Python Functions ⚡</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              {["def function()", "Arguments", "Return values", "Code Reusability"].map((t, i) => (
                <Reveal key={t} at={L[3] + i * 10} dir="scale" style={{ position: "relative" as const }}>
                  <Pill text={t} size={32} solid color={[C.blue, C.cyan, C.violet, C.green][i]} />
                </Reveal>
              ))}
            </div>
            <Reveal at={L[3] + 40} dir="up" style={{ position: "relative" as const, marginTop: 30 }}>
              <Pill text="+ practical applications" size={28} color={C.sub} />
            </Reveal>
          </Card>
        </Reveal>
        <Sfx name="pop" at={L[0]} />
        <Sfx name="chime" at={L[2]} vol={0.35} />
      </div>

      <Sfx name="impact" at={L[4]} vol={0.45} />
      <Sfx name="chime" at={L[4] + 6} vol={0.4} />
      <Reveal at={L[4]} dir="scale" style={{ left: 0, top: 330, width: 1920 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 112, fontWeight: 900, color: C.blue, textShadow: `0 0 ${30 + 24 * pulse(f, 60)}px ${C.cyan}` }}>See you in the next video! 👋</div>
          <Reveal at={L[5]} dir="up" style={{ position: "relative" as const, marginTop: 30 }}>
            <div style={{ fontSize: 56, fontWeight: 800, color: C.sub }}>Keep practicing, keep learning! 💪</div>
          </Reveal>
        </div>
      </Reveal>
    </>
  );
};
