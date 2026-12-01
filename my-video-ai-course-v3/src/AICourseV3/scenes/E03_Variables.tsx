import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, easeOut, prog, pulse } from "../ui";
import { CodeStage, outLines } from "../lesson";

const CODE = ['name = "Chaitanya"', "age = 20", "marks = 92.5", "", "print(name)", "print(age)", "print(marks)"];
const RULES = [
  { t: "Letters, numbers & underscores allowed", ok: true }, { t: "Cannot start with a number", ok: false }, { t: "Cannot contain spaces", ok: false },
  { t: "Cannot use keywords: if, for, class", ok: false }, { t: "Case-sensitive: age ≠ Age", ok: true },
];

export const E03: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[2].lines, dur);
  const drop = easeOut(prog(f, L[5], L[5] + 24));
  const p1End = L[7] - 4, stageEnd = L[20] - 4;
  return (
    <>
      <StageHeading title="What is a Variable?" te="Variable అంటే ఏమిటి?" accent={C.blue} no="VARIABLES" />
      {/* box analogy */}
      <Reveal at={L[2]} out={p1End} dir="scale" style={{ left: 250, top: 300 }}>
        <div style={{ position: "relative", width: 560, height: 420 }}>
          <div style={{ position: "absolute", left: 40, top: 150, width: 480, height: 250, borderRadius: 24, background: "linear-gradient(180deg,#F5D9A8,#E3B66E)", border: "6px solid #B98A3E", boxShadow: "0 20px 40px rgba(120,80,20,0.3)" }} />
          <div style={{ position: "absolute", left: 20, top: 120, width: 520, height: 60, borderRadius: 16, background: "#D9A95A", border: "6px solid #B98A3E" }} />
          {f >= L[3] && <div style={{ position: "absolute", left: 160, top: 235, width: 240, height: 80, borderRadius: 14, background: "#fff", border: `5px solid ${C.blue}`, textAlign: "center", fontSize: 54, fontWeight: 900, fontFamily: MONO, lineHeight: "70px", color: C.blue }}>age</div>}
          <div style={{ position: "absolute", left: 220, top: -70 + 170 * drop, width: 120, height: 110, borderRadius: 55, background: `linear-gradient(135deg, ${C.cyan}, ${C.blue})`, color: "#fff", fontSize: 60, fontWeight: 900, textAlign: "center", lineHeight: "110px", opacity: f >= L[5] ? 1 : 0, boxShadow: `0 0 ${10 + 14 * pulse(f, 30)}px ${C.cyan}` }}>20</div>
        </div>
      </Reveal>
      <Reveal at={L[1]} out={p1End} dir="left" style={{ left: 980, top: 240 }}><Card w={830} h={120} ring={C.blue}><div style={{ fontSize: 36, fontWeight: 800 }}>Variable = a <span style={{ color: C.blue }}>name</span> used to <span style={{ color: C.cyan }}>store a value</span></div></Card></Reveal>
      <Reveal at={L[4]} out={p1End} dir="left" style={{ left: 980, top: 440 }}><Card w={830} h={150} pad={0} style={{ overflow: "hidden", background: "#0F2A5C" }}><div style={{ padding: "34px 40px", fontFamily: MONO, fontSize: 52, color: "#DDEBFF" }}>age <span style={{ color: "#F9A8D4" }}>=</span> <span style={{ color: "#93C5FD" }}>20</span></div></Card></Reveal>
      <Reveal at={L[5]} out={p1End} dir="up" style={{ left: 980, top: 640 }}><Pill text="Box = variable · Label = name · Item = value" size={30} solid color={C.green} /></Reveal>
      <Sfx name="pop" at={L[2]} /><Sfx name="click" at={L[3]} vol={0.4} /><Sfx name="pop" at={L[5]} /><Sfx name="whoosh" at={L[7]} vol={0.3} />
      {/* code lesson */}
      <Reveal at={L[7]} out={stageEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="variables.py" code={CODE} typing={[{ from: L[7] + 30, to: L[8] - 6, upto: 7 }]}
          hl={[{ line: 0, from: L[9], to: L[10] }, { line: 1, from: L[10], to: L[11] }, { line: 2, from: L[11], to: L[12] }, { line: 4, from: L[16], to: L[19] }, { line: 5, from: L[16], to: L[19] }, { line: 6, from: L[16], to: L[19] }]}
          term={[{ at: L[18], lines: [{ t: "python variables.py", at: L[18], kind: "cmd" }, ...outLines(["Chaitanya", "20", "92.5"], L[19], 8)] }]} />
      </Reveal>
      <Reveal at={L[7]} out={L[9] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="New file → variables.py" size={32} solid color={C.cyan} /></Reveal>
      <Reveal at={L[9]} out={L[10] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text='name  →  text  "Chaitanya"' size={32} solid color={C.blue} /></Reveal>
      <Reveal at={L[10]} out={L[11] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="age  →  20" size={32} solid color={C.cyan} /></Reveal>
      <Reveal at={L[11]} out={L[12] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="marks  →  92.5" size={32} solid color={C.violet} /></Reveal>
      <Reveal at={L[13]} out={L[15] - 4} dir="up" style={{ left: 110, top: 800 }}><div style={{ display: "flex", gap: 16, alignItems: "center" }}><Pill text="=  means  ASSIGN" size={34} solid color={C.green} /><Pill text="not a maths comparison" size={30} color={C.rose} /></div></Reveal>
      <Reveal at={L[15]} out={L[16] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="Comparison operators — later in this video ➜" size={30} color={C.sub} /></Reveal>
      <Reveal at={L[17]} out={L[19] - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text="print() shows the stored values" size={32} solid color={C.blue} /></Reveal>
      <Reveal at={L[19]} out={stageEnd} dir="scale" style={{ left: 110, top: 800 }}><Pill text="✔ 3 values displayed" size={34} solid color={C.green} /></Reveal>
      <Sfx name="click" at={L[18]} vol={0.4} /><Sfx name="chime" at={L[19]} vol={0.35} />
      {/* naming rules */}
      <Reveal at={L[20]} dir="right" style={{ left: 110, top: 200 }}>
        <Card w={1000} h={660} ring={C.blue}><div style={{ fontSize: 36, fontWeight: 900, color: C.blue, marginBottom: 14 }}>Variable naming rules</div>
          {RULES.map((r, i) => <Reveal key={r.t} at={L[21 + i]} dir="left" dist={40} style={{ position: "relative" as const, marginBottom: 14 }}><div style={{ display: "flex", alignItems: "center", gap: 18, padding: "16px 20px", borderRadius: 18, background: r.ok ? `${C.green}14` : `${C.rose}12`, border: `3px solid ${r.ok ? C.green : C.rose}`, fontSize: 31, fontWeight: 800 }}><span style={{ fontSize: 38 }}>{r.ok ? "✅" : "🚫"}</span>{r.t}</div></Reveal>)}
        </Card>
      </Reveal>
      {[["student_name", "valid ✅", C.green, 26], ["2name", "starts with a number ❌", C.rose, 27], ["student name", "contains a space ❌", C.rose, 28]].map(([n, d, c, ln], i) => (
        <Reveal key={n as string} at={L[ln as number]} dir="left" style={{ left: 1160, top: 250 + i * 170 }}><Card w={650} h={140} ring={c as string} style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}><div style={{ fontFamily: MONO, fontSize: 44, fontWeight: 900 }}>{n as string}</div><div style={{ fontSize: 28, fontWeight: 800, color: c as string }}>{d as string}</div></Card></Reveal>
      ))}
      <Reveal at={L[29]} dir="scale" style={{ left: 1160, top: 790 }}><Pill text="Use meaningful names ✓" size={34} solid color={C.blue} /></Reveal>
      {[21, 22, 23, 24, 25, 26, 27, 28].map((n) => <Sfx key={n} name="click" at={L[n]} vol={0.25} />)}
    </>
  );
};
