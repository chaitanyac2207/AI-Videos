import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Pop, Reveal, Sfx, StageHeading, pulse, prog } from "../ui";
import { K, KW, NUM, STR, FN, Snippet, RunCard } from "../cond";
import { Seq, Stage, Strip, T, outs } from "../kit";
import { TL } from "../mock";

type P = { dur: number };
const Ls = (i: number, dur: number) => lineStarts(SCENES[i].lines, dur);
const H = (no: string, t: string, te: string, c = C.blue) => <StageHeading title={t} te={te} accent={c} no={no} />;
const FOR = (a: string) => <><K c={KW}>for</K> i <K c={KW}>in</K> <K c={FN}>range</K>({a}):</>;
const PR = (a: string) => <>{"    "}<K c={FN}>print</K>({a})</>;

/* ---------- 1 intro ---------- */
export const H01: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame(); const L = Ls(0, dur);
  const agenda = ["What are loops", "for loop", "range() function", "while loop", "break & continue", "Nested loops", "Multiplication table program"];
  return (<>
    <Sfx name="rise" at={0} vol={0.3} />{H("VIDEO 6", "Python Loops", "Python Loops", C.cyan)}
    {[1, 2, 3, 4, 5].map((n, i) => <Reveal key={n} at={10 + i * 14} out={L[4] - 4} dir="scale" style={{ left: 330 + i * 250, top: 230 }}><div style={{ width: 190, height: 190, borderRadius: 40, background: "#fff", border: `7px solid ${C.blue}`, fontFamily: MONO, fontSize: 110, fontWeight: 900, color: C.blue, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 16px 36px ${C.blue}44` }}>{n}</div></Reveal>)}
    {[["Conditional statements ✔", C.blue, 1], ["if · elif · else ✔", C.cyan, 2], ["Student Result System ✔", C.violet, 3]].map(([t, c, ln], i) => <Reveal key={t as string} at={L[ln as number]} out={L[4] - 4} dir="up" style={{ left: 110 + i * 590, top: 520 }}><Pill text={t as string} size={32} solid color={c as string} /></Reveal>)}
    <Reveal at={L[4]} out={L[5] - 4} dir="scale" style={{ left: 0, top: 380, width: 1920 }}><div style={{ textAlign: "center", fontSize: 110, fontWeight: 900, color: C.blue }}>Today: LOOPS 🔁</div></Reveal>
    <Reveal at={L[6]} out={L[12] - 4} dir="right" style={{ left: 110, top: 220 }}><Snippet at={0} x={0} y={0} w={760} title='Without loops — 10 times "Hello"' lines={Array.from({ length: 5 }, (_, i) => <Reveal key={i} at={L[7] + i * 6} dir="left" dist={20} style={{ position: "relative" as const }}><K c={FN}>print</K>(<K c={STR}>"Hello"</K>)</Reveal>)} fs={42} ring={C.rose} /></Reveal>
    <Reveal at={L[8]} out={L[12] - 4} dir="scale" style={{ left: 110, top: 690 }}><Pill text="100 times? 1,000 times? 😵" size={40} solid color={C.rose} /></Reveal>
    <Reveal at={L[9]} out={L[12] - 4} dir="up" style={{ left: 110, top: 780 }}><Pill text="Repeating the same statement ✗" size={32} color={C.rose} /></Reveal>
    <Reveal at={L[10]} out={L[12] - 4} dir="left" style={{ left: 1000, top: 220 }}><Snippet at={0} x={0} y={0} w={810} title="With a loop ✓" lines={[FOR("1000"), PR('"Hello"')]} fs={48} ring={C.green} /></Reveal>
    <Reveal at={L[11]} out={L[12] - 4} dir="up" style={{ left: 1000, top: 520 }}><Pill text="Same block executes many times — automatically" size={30} solid color={C.green} /></Reveal>
    <Reveal at={L[12]} dir="down" style={{ left: 110, top: 200 }}><Pill text="In this video" size={36} solid color={C.blue} /></Reveal>
    {agenda.map((a, i) => <Reveal key={a} at={L[13 + i]} dir="left" dist={40} style={{ left: 110 + (i % 2) * 870, top: 300 + Math.floor(i / 2) * 120 }}><Card w={820} h={96} pad={12} ring={[C.blue, C.cyan, C.violet, C.green, C.amber, C.rose, C.blue][i]} style={{ display: "flex", alignItems: "center", gap: 18 }}><div style={{ width: 56, height: 56, borderRadius: 28, background: C.blue, color: "#fff", fontSize: 32, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div><div style={{ fontSize: 34, fontWeight: 800 }}>{a}</div></Card></Reveal>)}
    <Reveal at={L[20]} dir="scale" style={{ left: 110, top: 790 }}><Pill text="Let’s get started! 🚀" size={38} solid color={C.green} /></Reveal>
    <Sfx name="pop" at={L[4]} /><Sfx name="impact" at={L[8]} vol={0.25} /><Sfx name="chime" at={L[10]} vol={0.3} /><Sfx name="chime" at={L[20]} vol={0.35} />
    <div style={{ display: "none" }}>{f}</div>
  </>);
};

/* ---------- 2 what are loops ---------- */
export const H02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  return (<>
    {H("LOOPS", "What are Loops?", "Loops అంటే ఏమిటి?", C.cyan)}
    <Reveal at={L[0]} dir="right" style={{ left: 110, top: 200 }}><Pill text="Loop = executes a block of code REPEATEDLY 🔁" size={34} solid color={C.blue} /></Reveal>
    <Snippet at={L[2]} x={110} y={290} w={760} title="Without a loop ✗" lines={[1, 2, 3, 4, 5].map((n) => <><K c={FN}>print</K>({n})</>)} fs={46} ring={C.rose} />
    <Reveal at={L[3]} dir="scale" style={{ left: 110, top: 700 }}><Card w={760} h={120} ring={C.rose} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 36, fontWeight: 900 }}><span style={{ fontSize: 58 }}>😵</span>1,000 numbers = 1,000 prints?</Card></Reveal>
    <Reveal at={L[4]} dir="left" style={{ left: 940, top: 290 }}><div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 800, color: C.rose, lineHeight: 1.35, opacity: 0.8 }}>print(1)<br />print(2)<br />print(3)<br />⋮<br />print(1000)</div></Reveal>
    <Reveal at={L[5]} dir="scale" style={{ left: 1300, top: 290 }}><Pill text="So we use LOOPS ✓" size={36} solid color={C.green} /></Reveal>
    {[["for loop", C.blue, 7, "known sequence / number of times"], ["while loop", C.cyan, 7, "repeat while a condition is true"]].map(([t, c, ln, d], i) => <Reveal key={t as string} at={L[ln as number] + i * 14} dir="up" style={{ left: 940 + i * 0, top: 430 + i * 190 }}><Card w={870} h={160} ring={c as string} style={{ display: "flex", alignItems: "center", gap: 24 }}><div style={{ fontFamily: MONO, fontSize: 56, fontWeight: 900, color: c as string }}>{t as string}</div><div style={{ fontSize: 28, fontWeight: 700, color: C.sub }}>{d as string}</div></Card></Reveal>)}
    <Reveal at={L[6]} dir="down" style={{ left: 940, top: 360 }}><Pill text="Python has 2 types of loops" size={30} color={C.sub} /></Reveal>
    <Sfx name="pop" at={L[2]} /><Sfx name="impact" at={L[3]} vol={0.3} /><Sfx name="chime" at={L[5]} vol={0.3} /><Sfx name="pop" at={L[7]} />
  </>);
};

/* ---------- 3 for loop ---------- */
export const H03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  const r1 = L[13], r2 = L[18] + 4;
  const t1: TL[] = [T("python for_loop.py", r1), ...outs(["0", "1", "2", "3", "4"], (k) => r1 + 40 + k * 12)];
  const t2: TL[] = [T("python for_loop.py", r2), ...outs(["1", "2", "3", "4", "5"], (k) => Math.max(L[19], r2 + 40) + k * 12)];
  return (<>
    {H("for", "The for Loop", "for Loop", C.blue)}
    <Reveal at={L[1]} out={L[5] - 4} dir="right" style={{ left: 110, top: 200 }}><Pill text="Repeat for a known sequence / known number of iterations" size={30} solid color={C.blue} /></Reveal>
    <Snippet at={L[3]} out={L[5] - 4} x={110} y={300} w={900} title="Syntax" lines={[<><K c={KW}>for</K> variable <K c={KW}>in</K> sequence:</>, <>{"    "}<K c={FN}>statement</K></>]} fs={58} ring={C.blue} />
    <Reveal at={L[4]} out={L[5] - 4} dir="up" style={{ left: 110, top: 560 }}><Pill text="Don’t worry about “sequence” — examples will explain" size={30} color={C.sub} /></Reveal>
    <Sfx name="whoosh" at={L[5]} vol={0.3} />
    <Stage at={L[5]} out={L[17] - 4} file="for_loop.py" code={["for i in range(5):", "    print(i)"]} typeFrom={L[5] + 8} typeTo={L[6] - 4} h={470}
      hl={[7, 8, 9, 10, 11].map((n, k) => ({ line: 0, from: L[n], to: L[n + 1] })).concat([{ line: 1, from: L[12], to: L[13] }])} term={[{ at: r1, lines: t1 }]} />
    <Seq L={L} end={L[13]} items={[[7, "for  keyword", C.blue], [8, "i  = loop variable", C.cyan], [9, "range(5)", C.violet], [10, "generates 0, 1, 2, 3, 4", C.green], [11, "takes ONE number at a time → i", C.amber], [12, "print(i) displays it", C.blue]]} />
    <Strip y={690} out={L[17] - 4} items={[0, 1, 2, 3, 4].map((n) => ({ t: String(n), at: r1 + 40 + n * 12, c: C.cyan, sub: `i = ${n}` }))} />
    <Seq L={L} end={L[17]} items={[[14, "⚠️ Important point", C.amber], [15, "range(5) → output stops at 4", C.rose], [16, "range() starts at 0 and EXCLUDES the end number", C.violet]]} />
    <Sfx name="click" at={r1} vol={0.4} />
    <Stage at={L[17]} file="for_loop.py" code={["for i in range(1, 6):", "    print(i)"]} typeFrom={L[17] + 8} typeTo={L[18] - 4} h={470} hl={[{ line: 0, from: L[18], to: L[21] }]} term={[{ at: r2, lines: t2 }]} />
    <Strip y={690} items={[1, 2, 3, 4, 5].map((n) => ({ t: String(n), at: Math.max(L[19], r2 + 40) + (n - 1) * 12, c: C.green }))} />
    <Seq L={L} end={L[21] + 150} items={[[18, "1 = start  ·  6 = end", C.blue], [19, "end number is NOT included", C.rose], [20, "prints 1 2 3 4 5 ✔", C.green]]} />
    <Sfx name="click" at={r2} vol={0.4} /><Sfx name="chime" at={L[20]} vol={0.3} />
  </>);
};

/* ---------- 4 range ---------- */
export const H04: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame(); const L = Ls(3, dur);
  const cards = [
    { t: "range(stop)", code: "range(5)", v: [0, 1, 2, 3, 4], at: 2, ex: 3, note: 4, nt: "starts at 0 · stops BEFORE 5", c: C.blue },
    { t: "range(start, stop)", code: "range(2, 7)", v: [2, 3, 4, 5, 6], at: 5, ex: 6, note: 7, nt: "starts at 2 · stops BEFORE 7", c: C.cyan },
    { t: "range(start, stop, step)", code: "range(2, 11, 2)", v: [2, 4, 6, 8, 10], at: 8, ex: 11, note: 13, nt: "step = 2 → +2 each time", c: C.violet },
    { t: "negative step", code: "range(5, 0, -1)", v: [5, 4, 3, 2, 1], at: 14, ex: 15, note: 16, nt: "step = -1 → counts BACKWARDS", c: C.rose },
  ];
  return (<>
    {H("range()", "Understanding range()", "range() Function", C.cyan)}
    {cards.map((c, i) => (
      <React.Fragment key={c.t}>
        <Sfx name="pop" at={L[c.at]} vol={0.4} />
        <Reveal at={L[c.at]} dir="up" style={{ left: 110 + (i % 2) * 870, top: 200 + Math.floor(i / 2) * 330 }}>
          <Card w={840} h={300} ring={f >= L[c.at] && f < L[c.at] + 120 ? c.c : undefined}>
            <div style={{ fontSize: 24, fontWeight: 900, color: c.c, letterSpacing: 2 }}>FORM {i + 1}</div>
            <div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 900, color: c.c }}>{c.t}</div>
            <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 800, margin: "6px 0 10px" }}><span style={{ color: KW }}>for</span> i <span style={{ color: KW }}>in</span> {c.code}:</div>
            <div style={{ display: "flex", gap: 12, minHeight: 66 }}>{c.v.map((n, k) => <Pop key={k} at={L[c.ex] + k * 8}><div style={{ width: 72, height: 62, borderRadius: 16, background: `${c.c}22`, border: `4px solid ${c.c}`, color: c.c, fontFamily: MONO, fontSize: 36, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div></Pop>)}</div>
            <Reveal at={L[c.note]} dir="up" dist={16} style={{ position: "relative" as const, marginTop: 12 }}><Pill text={c.nt} size={26} solid color={c.c} /></Reveal>
          </Card>
        </Reveal>
      </React.Fragment>
    ))}
    <Reveal at={L[9]} out={L[10]} dir="scale" style={{ left: 970, top: 880 }}><Pill text="3rd value = STEP" size={28} solid color={C.violet} /></Reveal>
    <Reveal at={L[17]} dir="scale" style={{ left: 110, top: 850 }}><Pill text="Remember these 3 forms of range() ★" size={36} solid color={C.green} /></Reveal>
    <Sfx name="chime" at={L[17]} vol={0.3} />
  </>);
};

/* ---------- 5 practical ---------- */
export const H05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  const rA = L[6];
  const tA: TL[] = [T("python even_numbers.py", rA), ...outs(["2", "4", "6", "8", "10"], (k) => Math.max(L[7], rA + 40) + k * 10)];
  const rows = [[1, 1, 1], [2, 2, 3], [3, 3, 6], [4, 4, 10], [5, 5, 15]];
  return (<>
    {H("PRACTICE", "Practical for Loop Examples", "Practical Examples", C.blue)}
    <Reveal at={L[1]} out={L[8] - 4} dir="right" style={{ left: 110, top: 800 }}><Pill text="Example 1: print EVEN numbers from 1 to 10" size={32} solid color={C.blue} /></Reveal>
    <Stage at={L[2]} out={L[8] - 4} file="even_numbers.py" code={["for i in range(1, 11):", "    if i % 2 == 0:", "        print(i)"]} typeFrom={L[2] + 8} typeTo={L[3] - 4} h={470}
      hl={[{ line: 0, from: L[4], to: L[5] }, { line: 1, from: L[5], to: L[6] }, { line: 1, from: L[6], to: L[7], color: C.green }, { line: 2, from: L[7], to: L[8], color: C.green }]} term={[{ at: rA, lines: tA }]} />
    <Strip y={690} out={L[8] - 4} items={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({ t: String(n), at: L[4] + n * 3, c: n % 2 === 0 ? C.green : C.line, faded: n % 2 === 1 }))} />
    <Reveal at={L[8]} out={L[14] - 4} dir="right" style={{ left: 110, top: 800 }}><Pill text="Example 2: SUM of numbers 1 to 5" size={32} solid color={C.violet} /></Reveal>
    <Stage at={L[9]} out={L[14] - 4} file="sum_numbers.py" code={["total = 0", "", "for i in range(1, 6):", "    total = total + i", "", 'print("Total:", total)']} typeFrom={L[9] + 8} typeTo={L[10] - 4} h={470}
      hl={[{ line: 0, from: L[11], to: L[12] }, { line: 2, from: L[12], to: L[13] }, { line: 3, from: L[13], to: L[14] }]} />
    <Seq L={L} end={L[14]} items={[[11, "total = 0  (starting value)", C.blue], [12, "loop gives 1, 2, 3, 4, 5", C.cyan], [13, "each i is ADDED to total", C.green]]} y={800} x={1000} size={30} />
    <Reveal at={L[14]} dir="right" style={{ left: 110, top: 200 }}>
      <Card w={900} h={600} ring={C.blue} pad={0} style={{ overflow: "hidden" }}>
        <div style={{ display: "flex", background: C.mist, fontSize: 30, fontWeight: 900, color: C.sub, padding: "16px 0" }}>{["Iteration", "i", "total"].map((h) => <div key={h} style={{ flex: 1, textAlign: "center" }}>{h}</div>)}</div>
        {rows.map((r, i) => <Reveal key={i} at={L[14] + 10 + i * 14} dir="left" dist={30} style={{ position: "relative" as const }}><div style={{ display: "flex", fontFamily: MONO, fontSize: 52, fontWeight: 900, padding: "14px 0", borderBottom: `2px solid ${C.mist}` }}>{r.map((v, k) => <div key={k} style={{ flex: 1, textAlign: "center", color: k === 2 ? C.green : C.ink }}>{v}</div>)}</div></Reveal>)}
      </Card>
    </Reveal>
    <RunCard at={L[15]} x={1060} y={260} w={750} h={200} title="Output" rows={[{ t: "Total: 15", c: "#4ADE80" }]} ring={C.green} fs={52} />
    <Reveal at={L[16]} dir="up" style={{ left: 1060, top: 520 }}><Card w={750} h={160} ring={C.amber} style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.25 }}>Updating a variable again and again — very common in programming 🔁</Card></Reveal>
    <Sfx name="click" at={rA} vol={0.4} /><Sfx name="chime" at={L[15]} vol={0.4} />
  </>);
};

/* ---------- 6 while ---------- */
export const H06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  const rA = L[11];
  const tA: TL[] = [T("python while_loop.py", rA), ...outs(["1", "2", "3", "4", "5"], (k) => Math.max(L[12 + k], rA + 40))];
  const rB = L[24];
  const tB: TL[] = [T("python infinite.py", rB), ...Array.from({ length: 16 }, (_, k) => ({ t: "1", at: L[26] + k * 5, kind: "ok" as const })), { t: "^C  KeyboardInterrupt", at: L[28], kind: "ok" as const }];
  return (<>
    {H("while", "The while Loop", "while Loop", C.cyan)}
    <Reveal at={L[1]} out={L[4] - 4} dir="right" style={{ left: 110, top: 200 }}><Pill text="Repeats WHILE the condition is true" size={34} solid color={C.cyan} /></Reveal>
    <Snippet at={L[2]} out={L[4] - 4} x={110} y={300} w={900} title="Syntax" lines={[<><K c={KW}>while</K> condition:</>, <>{"    "}<K c={FN}>statement</K></>]} fs={58} ring={C.cyan} />
    <Reveal at={L[3]} out={L[4] - 4} dir="up" style={{ left: 110, top: 560 }}><Pill text="Let’s understand it with a simple example" size={30} color={C.sub} /></Reveal>
    <Stage at={L[4]} out={L[18] - 4} file="while_loop.py" code={["i = 1", "", "while i <= 5:", "    print(i)", "    i = i + 1"]} typeFrom={L[4] + 8} typeTo={L[5] - 2} h={470}
      hl={[{ line: 0, from: L[6], to: L[7] }, { line: 2, from: L[7], to: L[8] }, { line: 3, from: L[8], to: L[9], color: C.green }, { line: 4, from: L[9], to: L[10], color: C.amber }, { line: 2, from: L[10], to: L[11] }, ...[12, 13, 14, 15, 16].map((n) => ({ line: 3, from: L[n], to: L[n + 1], color: C.green })), { line: 2, from: L[17], to: L[18], color: C.rose }]} term={[{ at: rA, lines: tA }]} />
    <Seq L={L} end={L[18]} items={[[6, "i = 1", C.blue], [7, "Python checks:  i <= 5 ?", C.cyan], [8, "TRUE → print(i)", C.green], [9, "then  i = i + 1", C.amber], [10, "repeats until the condition is FALSE", C.violet], [11, "Trace it ➜", C.blue], [12, "i = 1 → True → prints 1", C.green], [13, "i = 2 → prints 2", C.green], [14, "i = 3 → prints 3", C.green], [15, "i = 4 → prints 4", C.green], [16, "i = 5 → prints 5", C.green], [17, "i = 6 → condition FALSE → loop STOPS", C.rose]]} />
    <Reveal at={L[18]} out={L[22] - 4} dir="scale" style={{ left: 110, top: 220 }}>
      <Card w={1700} h={520} ring={C.rose} style={{ textAlign: "center" }}><div style={{ fontSize: 100 }}>⚠️</div><div style={{ fontSize: 56, fontWeight: 900, color: C.rose }}>Update the variable properly!</div>
        <Reveal at={L[20]} dir="up" style={{ position: "relative" as const, marginTop: 20 }}><div style={{ fontSize: 36, fontWeight: 800 }}>Condition may NEVER become false…</div></Reveal>
        <Reveal at={L[21]} dir="scale" style={{ position: "relative" as const, marginTop: 24 }}><Pill text="♾️  INFINITE LOOP" size={52} solid color={C.rose} /></Reveal></Card>
    </Reveal>
    <Stage at={L[22]} file="infinite.py" code={["i = 1", "", "while i <= 5:", "    print(i)"]} typeFrom={L[22] + 6} typeTo={L[23] - 2} h={470}
      hl={[{ line: 3, from: L[23], to: L[24], color: C.amber }, { line: 2, from: L[25], to: L[28], color: C.rose }]} term={[{ at: rB, lines: tB }]} />
    <Seq L={L} end={L[29]} items={[[23, "We forgot  i = i + 1  ✗", C.rose], [24, "i is ALWAYS 1", C.amber], [25, "i <= 5  is ALWAYS true", C.rose], [26, "the loop never stops…", C.rose], [27, "= INFINITE LOOP", C.rose], [28, "Stop it: terminal ■ stop button  or  Ctrl + C", C.blue]]} />
    <Reveal at={L[29]} dir="scale" style={{ left: 110, top: 800 }}><Pill text="Always give a while loop a proper STOPPING condition ✓" size={34} solid color={C.green} /></Reveal>
    <Sfx name="click" at={rA} vol={0.4} /><Sfx name="impact" at={L[21]} vol={0.35} /><Sfx name="click" at={rB} vol={0.4} /><Sfx name="chime" at={L[29]} vol={0.3} />
  </>);
};

/* ---------- 7 for vs while ---------- */
export const H07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  const col = (k: string, c: string, at: number, rule: string, ex: number, exT: string, code: React.ReactNode[], x: number) => (
    <Reveal at={L[at]} dir="up" style={{ left: x, top: 210 }}>
      <Card w={840} h={600} ring={c}><div style={{ fontFamily: MONO, fontSize: 80, fontWeight: 900, color: c }}>{k}</div><div style={{ fontSize: 34, fontWeight: 800, lineHeight: 1.25, margin: "8px 0 20px" }}>{rule}</div>
        <Reveal at={L[ex]} dir="up" style={{ position: "relative" as const }}><Pill text={exT} size={28} solid color={c} /><div style={{ marginTop: 18, borderRadius: 18, background: "#0F2A5C", padding: "18px 28px", fontFamily: MONO, fontSize: 40, lineHeight: 1.5, color: "#DDEBFF", whiteSpace: "pre" }}>{code.map((l, i) => <div key={i}>{l}</div>)}</div></Reveal></Card>
    </Reveal>
  );
  return (<>
    {H("COMPARE", "for vs while", "for vs while తేడా", C.violet)}
    {col("for", C.blue, 1, "Known sequence of items or known number of iterations", 4, "print numbers 1 to 10", [FOR("1, 11"), PR("i")], 110)}
    {col("while", C.cyan, 2, "Repetition depends on a CONDITION", 5, "ask until the password is correct", [<><K c={KW}>while</K> password != correct:</>, <>{"    "}password = <K c={FN}>input</K>()</>], 970)}
    <Reveal at={L[6]} dir="scale" style={{ left: 0, top: 840, width: 1920 }}><div style={{ textAlign: "center" }}><Pill text="Choose the loop that makes your code CLEARER ✓" size={34} solid color={C.green} /></div></Reveal>
    <Sfx name="pop" at={L[1]} /><Sfx name="pop" at={L[2]} /><Sfx name="chime" at={L[6]} vol={0.3} />
  </>);
};

/* ---------- 8 break / 9 continue ---------- */
export const H08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  const r = L[5];
  const t: TL[] = [T("python break_example.py", r), ...outs(["1", "2", "3", "4"], (k) => Math.max(L[6], r + 40) + k * 10)];
  return (<>
    {H("break", "The break Statement", "break Statement", C.blue)}
    <Reveal at={L[1]} out={L[2] - 4} dir="right" style={{ left: 110, top: 190 }}><Pill text="break = STOP the loop immediately 🛑" size={32} solid color={C.rose} /></Reveal>
    <Stage at={L[2]} file="break_example.py" code={["for i in range(1, 11):", "    if i == 5:", "        break", "", "    print(i)"]} typeFrom={L[2] + 8} typeTo={L[3] + 40} h={470}
      hl={[{ line: 0, from: L[5], to: L[6] }, { line: 4, from: L[6], to: L[7], color: C.green }, { line: 1, from: L[7], to: L[8], color: C.amber }, { line: 2, from: L[8], to: L[11], color: C.rose }]} term={[{ at: r, lines: t }]} />
    <Strip y={690} items={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({ t: String(n), at: n <= 4 ? Math.max(L[6], r + 40) + (n - 1) * 10 : n === 5 ? L[8] : L[9], c: n <= 4 ? C.green : n === 5 ? C.rose : C.line, sub: n === 5 ? "break!" : undefined, faded: n > 5 }))} />
    <Seq L={L} end={L[11]} items={[[5, "loop starts from 1", C.blue], [6, "prints 1, 2, 3, 4", C.green], [7, "i == 5  →  TRUE", C.amber], [8, "Python executes  break", C.rose], [9, "loop stops IMMEDIATELY", C.rose], [10, "Remember:", C.blue]]} />
    <Reveal at={L[11]} dir="scale" style={{ left: 110, top: 800 }}><Pill text="break completely ends the NEAREST loop it is in" size={34} solid color={C.rose} /></Reveal>
    <Sfx name="click" at={r} vol={0.4} /><Sfx name="impact" at={L[8]} vol={0.35} />
  </>);
};
export const H09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  const r = L[4];
  const t: TL[] = [T("python continue_example.py", r), ...outs(["1", "2", "4", "5"], (k) => Math.max(L[8], r + 44) + k * 10)];
  return (<>
    {H("continue", "The continue Statement", "continue Statement", C.cyan)}
    <Reveal at={L[1]} out={L[2] - 4} dir="right" style={{ left: 110, top: 190 }}><Pill text="continue = SKIP this iteration, go to the next ⏭️" size={32} solid color={C.amber} /></Reveal>
    <Stage at={L[2]} out={L[10] - 4} file="continue_example.py" code={["for i in range(1, 6):", "    if i == 3:", "        continue", "", "    print(i)"]} typeFrom={L[2] + 8} typeTo={L[3] + 30} h={470}
      hl={[{ line: 0, from: L[4], to: L[5] }, { line: 1, from: L[5], to: L[6], color: C.amber }, { line: 2, from: L[6], to: L[7], color: C.amber }, { line: 4, from: L[7], to: L[8], color: C.rose }]} term={[{ at: r, lines: t }]} />
    <Strip y={690} out={L[10] - 4} items={[1, 2, 3, 4, 5].map((n) => ({ t: String(n), at: n === 3 ? L[6] : Math.max(L[8], r + 44) + (n < 3 ? n - 1 : n - 2) * 10, c: n === 3 ? C.amber : C.green, sub: n === 3 ? "skipped" : undefined }))} />
    <Seq L={L} end={L[10]} items={[[4, "loop gives 1 to 5", C.blue], [5, "i == 3  →  TRUE", C.amber], [6, "Python executes  continue", C.amber], [7, "print() skipped → next number", C.rose], [8, "Output ➜", C.blue], [9, "3 is missing — that iteration was skipped", C.amber]]} />
    <Reveal at={L[10]} dir="down" style={{ left: 110, top: 200 }}><Pill text="Remember the difference" size={36} solid color={C.blue} /></Reveal>
    <Reveal at={L[11]} dir="right" style={{ left: 110, top: 300 }}><Card w={820} h={400} ring={C.rose} style={{ textAlign: "center" }}><div style={{ fontFamily: MONO, fontSize: 90, fontWeight: 900, color: C.rose }}>break</div><div style={{ fontSize: 46, fontWeight: 900 }}>stops the WHOLE loop</div><div style={{ fontSize: 90 }}>🛑</div></Card></Reveal>
    <Reveal at={L[12]} dir="left" style={{ left: 990, top: 300 }}><Card w={820} h={400} ring={C.amber} style={{ textAlign: "center" }}><div style={{ fontFamily: MONO, fontSize: 90, fontWeight: 900, color: C.amber }}>continue</div><div style={{ fontSize: 46, fontWeight: 900 }}>skips ONLY this iteration</div><div style={{ fontSize: 90 }}>⏭️</div></Card></Reveal>
    <Sfx name="click" at={r} vol={0.4} /><Sfx name="pop" at={L[11]} /><Sfx name="pop" at={L[12]} />
  </>);
};

/* ---------- 10 nested ---------- */
export const H10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  const r = L[8];
  const grp = [L[9], L[10], L[11]];
  const lines = [1, 2, 3].flatMap((i) => [1, 2, 3].map((j) => ({ t: `${i} ${j}`, at: grp[i - 1] + (j - 1) * 8 })));
  const t: TL[] = [T("python nested_loops.py", r), ...lines.map((l) => ({ t: l.t, at: Math.max(l.at, r + 40), kind: "ok" as const }))];
  return (<>
    {H("nested", "Nested Loops", "Nested Loops", C.violet)}
    <Reveal at={L[1]} out={L[2] - 4} dir="right" style={{ left: 110, top: 190 }}><Pill text="Nested loops = a loop INSIDE another loop" size={32} solid color={C.violet} /></Reveal>
    <Stage at={L[2]} file="nested_loops.py" code={["for i in range(1, 4):", "    for j in range(1, 4):", "        print(i, j)"]} typeFrom={L[3] + 8} typeTo={L[4] - 4} h={470}
      hl={[{ line: 0, from: L[5], to: L[6], color: C.blue }, { line: 1, from: L[6], to: L[7], color: C.violet }, { line: 2, from: L[7], to: L[8], color: C.green }]} term={[{ at: r, lines: t }]} />
    <Strip y={690} items={lines.map((l, k) => ({ t: l.t.replace(" ", ","), at: Math.max(l.at, r + 40), c: [C.blue, C.cyan, C.violet][Math.floor(k / 3)] }))} />
    <Seq L={L} end={L[13]} items={[[4, "a for loop inside another for loop", C.violet], [5, "OUTER loop → controls i", C.blue], [6, "INNER loop → controls j", C.violet], [7, "each i → the inner loop runs FULLY", C.green], [8, "Output ➜", C.blue], [9, "i = 1  →  (1 1) (1 2) (1 3)", C.blue], [10, "i = 2  →  (2 1) (2 2) (2 3)", C.cyan], [11, "i = 3  →  (3 1) (3 2) (3 3)", C.violet], [12, "complete output — 9 lines", C.green]]} y={790} />
    <Reveal at={L[13]} dir="scale" style={{ left: 110, top: 790 }}><Pill text="Used for patterns · tables · grids · 2-D data" size={34} solid color={C.green} /></Reveal>
    <Sfx name="click" at={r} vol={0.4} /><Sfx name="chime" at={L[12]} vol={0.3} />
  </>);
};

/* ---------- 11 multiplication table ---------- */
export const H11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  const r = L[11];
  const t: TL[] = [T("python multiplication_table.py", r), { t: "Enter a number: ", at: r + 36, kind: "ask", ans: "5", ansAt: r + 44 }, { t: "Multiplication Table", at: r + 66, kind: "ok" }];
  return (<>
    {H("PROJECT", "Mini Project: Multiplication Table", "Multiplication Table", C.blue)}
    <Reveal at={L[1]} out={L[3] - 4} dir="scale" style={{ left: 260, top: 300 }}><Card w={1400} h={300} ring={C.blue} style={{ textAlign: "center" }}><div style={{ fontSize: 100 }}>✖️</div><div style={{ fontSize: 62, fontWeight: 900 }}>MULTIPLICATION TABLE <span style={{ color: C.blue }}>GENERATOR</span></div></Card></Reveal>
    <Reveal at={L[2]} out={L[3] - 4} dir="up" style={{ left: 260, top: 650 }}><div style={{ display: "flex", gap: 16, alignItems: "center" }}><Pill text="user enters a number" size={32} solid color={C.cyan} /><span style={{ fontSize: 40, fontWeight: 900 }}>➜</span><Pill text="table from 1 to 10" size={32} solid color={C.green} /></div></Reveal>
    <Stage at={L[3]} out={L[12] - 4} file="multiplication_table.py" code={['num = int(input("Enter a number: "))', "", 'print("Multiplication Table")', "", "for i in range(1, 11):", "    result = num * i", '    print(num, "x", i, "=", result)']} typeFrom={L[3] + 8} typeTo={L[5] - 4}
      hl={[{ line: 0, from: L[5], to: L[7] }, { line: 4, from: L[7], to: L[9] }, { line: 5, from: L[9], to: L[10], color: C.green }, { line: 6, from: L[10], to: L[11], color: C.green }]} term={[{ at: r, lines: t }]} />
    <Seq L={L} end={L[12]} items={[[5, "take a number from the user", C.blue], [6, "int()  →  convert to integer", C.cyan], [7, "for loop with  range(1, 11)", C.violet], [8, "generates 1 to 10", C.violet], [9, "num × i  →  result", C.green], [10, "display each multiplication", C.green], [11, "Run it ➜", C.amber]]} />
    <Reveal at={L[12]} dir="up" style={{ left: 560, top: 200 }}>
      <Card w={800} h={620} ring={C.green} pad={20}><div style={{ textAlign: "center", fontSize: 34, fontWeight: 900, color: C.green, marginBottom: 6 }}>Multiplication Table (5)</div>
        {Array.from({ length: 10 }, (_, k) => <Reveal key={k} at={L[12] + 6 + k * 9} dir="left" dist={30} style={{ position: "relative" as const }}><div style={{ fontFamily: MONO, fontSize: 40, fontWeight: 900, textAlign: "center", padding: "3px 0", color: k % 2 ? C.blue : C.cyan }}>5 x {k + 1} = {5 * (k + 1)}</div></Reveal>)}</Card>
    </Reveal>
    <Seq L={L} end={L[16] + 200} items={[[13, "✔ Table generator created with a loop", C.green], [14, "a few lines instead of 10 statements", C.blue], [15, "THAT is the power of loops! ⚡", C.rose]]} y={850} x={560} />
    <Sfx name="click" at={r} vol={0.4} /><Sfx name="chime" at={L[12]} vol={0.4} /><Sfx name="impact" at={L[15]} vol={0.3} />
  </>);
};

/* ---------- 12 mistakes ---------- */
export const H12: React.FC<P> = ({ dur }) => {
  const L = Ls(11, dur);
  const M = [
    { t: "Mistake 1", d: "Forgetting to update the while-loop variable", sub: "condition never false → runs forever", at: 1, sa: 2, c: C.rose, code: [<><K c={KW}>while</K> i {"<="} <K c={NUM}>5</K>:</>, <>{"    "}<K c={FN}>print</K>(i)  <K c={C.rose}># i never changes!</K></>] },
    { t: "Mistake 2", d: "Wrong indentation", sub: "statements inside loops must be indented", at: 3, sa: 4, c: C.amber, code: [<>{FOR("3")}</>, <><K c={FN}>print</K>(i)  <K c={C.rose}># not indented ✗</K></>] },
    { t: "Mistake 3", d: "Confusing break and continue", sub: "break = stop loop · continue = skip iteration", at: 5, sa: 7, c: C.violet, code: [<><K c={KW}>break</K>     → <K c={C.rose}>STOPS the loop</K></>, <><K c={KW}>continue</K>  → <K c={C.amber}>skips one iteration</K></>] },
    { t: "Mistake 4", d: "Forgetting range() excludes the stop value", sub: "range(1, 5) → 1, 2, 3, 4  (not 5)", at: 9, sa: 10, c: C.cyan, code: [<>{FOR("1, 5")}</>, <>{PR("i")}  <K c={C.cyan}># 1 2 3 4</K></>] },
  ];
  return (<>
    {H("AVOID", "Common Mistakes", "Common Mistakes & Important Points", C.cyan)}
    {M.map((m, i) => (
      <React.Fragment key={m.t}>
        <Sfx name="impact" at={L[m.at]} vol={0.25} />
        <Reveal at={L[m.at]} dir="up" style={{ left: 110 + (i % 2) * 870, top: 200 + Math.floor(i / 2) * 330 }}>
          <Card w={840} h={300} ring={m.c}><div style={{ fontSize: 26, fontWeight: 900, color: m.c, letterSpacing: 2 }}>⚠️ {m.t.toUpperCase()}</div><div style={{ fontSize: 33, fontWeight: 900, margin: "4px 0 10px", lineHeight: 1.15 }}>{m.d}</div>
            <div style={{ borderRadius: 16, background: "#0F2A5C", padding: "12px 22px", fontFamily: MONO, fontSize: 34, lineHeight: 1.45, color: "#DDEBFF", whiteSpace: "pre" }}>{m.code.map((l, k) => <div key={k}>{l}</div>)}</div>
            <Reveal at={L[m.sa]} dir="up" dist={16} style={{ position: "relative" as const, marginTop: 10 }}><Pill text={m.sub} size={24} solid color={m.c} /></Reveal></Card>
        </Reveal>
      </React.Fragment>
    ))}
  </>);
};

/* ---------- 13 summary ---------- */
export const H13: React.FC<P> = ({ dur }) => {
  const L = Ls(12, dur);
  const R = ["loops repeat code", "for → sequences", "range() → numbers", "while → while true", "break → stop", "continue → skip", "nested → loop in loop"];
  const tasks = [
    { t: "Task 1", d: "Print numbers 1 to 100", h: "Use a for loop", a: 10, b: 11, hh: 11, c: C.blue },
    { t: "Task 2", d: "Factorial of a number", h: "Hint: 5! = 5×4×3×2×1", a: 12, b: 13, hh: 14, c: C.cyan },
    { t: "Task 3", d: "Reverse counting", h: "N down to 1", a: 15, b: 16, hh: 16, c: C.violet },
    { t: "Task 4", d: "Star pattern (nested loops)", h: "", a: 17, b: 18, hh: 18, c: C.amber },
  ];
  return (<>
    {H("REVISION", "Summary & Homework", "Summary & Homework", C.blue)}
    {R.map((r, i) => <Reveal key={r} at={L[2 + i]} dir="up" dist={26} style={{ left: 110 + i * 245, top: 200 }}><Card w={230} h={130} pad={10} ring={[C.blue, C.cyan, C.violet, C.green, C.rose, C.amber, C.blue][i]} style={{ textAlign: "center", fontSize: 23, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1.2 }}>{i + 1}. {r}</Card></Reveal>)}
    <Reveal at={L[9]} dir="down" style={{ left: 110, top: 360 }}><Pill text="✍️ HOMEWORK — try these 4 programs" size={34} solid color={C.amber} /></Reveal>
    {tasks.map((t, i) => (
      <React.Fragment key={t.t}>
        <Sfx name="pop" at={L[t.a]} vol={0.4} />
        <Reveal at={L[t.a]} dir="up" style={{ left: 110 + i * 440, top: 440 }}>
          <Card w={410} h={400} ring={t.c}><div style={{ fontSize: 30, fontWeight: 900, color: t.c }}>{t.t}</div>
            <Reveal at={L[t.b]} dir="up" dist={16} style={{ position: "relative" as const, marginTop: 8 }}><div style={{ fontSize: 31, fontWeight: 800, lineHeight: 1.2 }}>{t.d}</div></Reveal>
            {i === 3 ? <Reveal at={L[18]} dir="scale" style={{ position: "relative" as const, marginTop: 14 }}><div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.amber, lineHeight: 1.15 }}>*<br />**<br />***<br />****<br />*****</div></Reveal> : <Reveal at={L[t.hh]} dir="scale" style={{ position: "relative" as const, marginTop: 20 }}><Pill text={`💡 ${t.h}`} size={24} solid color={t.c} /></Reveal>}</Card>
        </Reveal>
      </React.Fragment>
    ))}
    <Reveal at={L[19]} dir="scale" style={{ left: 0, top: 860, width: 1920 }}><div style={{ textAlign: "center" }}><Pill text="Solve them yourself! 💪" size={32} solid color={C.green} /></div></Reveal>
  </>);
};

/* ---------- 14 outro ---------- */
export const H14: React.FC<P> = ({ dur }) => {
  const f = useCurrentFrame(); const L = Ls(13, dur);
  const fade = 1 - prog(f, L[4] - 6, L[4] + 8);
  return (<>
    <div style={{ position: "absolute", inset: 0, opacity: fade }}>
      <Reveal at={L[0]} dir="scale" style={{ left: 110, top: 220 }}><Card w={780} h={260} ring={C.green} style={{ textAlign: "center" }}><div style={{ fontSize: 90 }}>👏</div><div style={{ fontSize: 56, fontWeight: 900, color: C.green }}>Great job!</div></Card></Reveal>
      <Reveal at={L[1]} dir="right" style={{ left: 110, top: 520 }}><Card w={780} h={200} ring={C.blue} style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32, fontWeight: 800, lineHeight: 1.25 }}><span style={{ fontSize: 60 }}>🔁</span>We can now repeat tasks with Python loops</Card></Reveal>
      <Reveal at={L[2]} dir="left" style={{ left: 980, top: 220 }}>
        <Card w={830} h={560} ring={C.cyan} style={{ boxShadow: `0 0 ${16 + 20 * pulse(f, 50)}px ${C.cyan}66` }}><div style={{ fontSize: 24, fontWeight: 900, color: C.cyan, letterSpacing: 3 }}>NEXT · VIDEO 7</div><div style={{ fontSize: 56, fontWeight: 900, margin: "10px 0 26px" }}>Python Collections 📦</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>{["Lists", "Tuples", "Sets", "Dictionaries"].map((t, i) => <Reveal key={t} at={L[3] + i * 10} dir="scale" style={{ position: "relative" as const }}><Pill text={t} size={36} solid color={[C.blue, C.cyan, C.violet, C.green][i]} /></Reveal>)}</div>
          <Reveal at={L[3] + 40} dir="up" style={{ position: "relative" as const, marginTop: 30 }}><Pill text="+ practical examples" size={28} color={C.sub} /></Reveal></Card>
      </Reveal>
      <Sfx name="pop" at={L[0]} /><Sfx name="chime" at={L[2]} vol={0.35} />
    </div>
    <Sfx name="impact" at={L[4]} vol={0.45} /><Sfx name="chime" at={L[4] + 6} vol={0.4} />
    <Reveal at={L[4]} dir="scale" style={{ left: 0, top: 330, width: 1920 }}><div style={{ textAlign: "center" }}><div style={{ fontSize: 112, fontWeight: 900, color: C.blue, textShadow: `0 0 ${30 + 24 * pulse(f, 60)}px ${C.cyan}` }}>See you in the next video! 👋</div>
      <Reveal at={L[5]} dir="up" style={{ position: "relative" as const, marginTop: 30 }}><div style={{ fontSize: 56, fontWeight: 800, color: C.sub }}>Keep practising, keep learning! 💪</div></Reveal></div></Reveal>
  </>);
};
