import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, prog, pulse } from "../ui";

const NODES = [{ t: "Python", e: "🐍", line: 1 }, { t: "Variables", e: "📦", line: 2 }, { t: "Data Types", e: "🔤", line: 3 }, { t: "Arithmetic", e: "➕", line: 5 }, { t: "Comparison", e: "⚖️", line: 6 }, { t: "Logical", e: "🔀", line: 7 }, { t: "Calculator", e: "🧮", line: 8 }];
const HW = ["Create the file  student.py", "Store: name, age, marks, passed (True / False)", "Print all four values", "Print the data type of each — type()", "Two number variables: + − × ÷ and print", "Change the values & observe the results"];

export const E10: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[9].lines, dur);
  const sumEnd = L[9] - 4;
  const fade = 1 - prog(f, L[18] - 6, L[18] + 8);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <StageHeading title="Summary & Homework" te="Summary & Homework" accent={C.blue} no="REVISION" />
        <Sfx name="whoosh" at={L[0]} vol={0.3} />
        <svg width={1920} height={1080} style={{ position: "absolute" }}>{f < sumEnd && <line x1={190} y1={400} x2={190 + 1540 * Math.min(1, prog(f, L[1], L[8])) } y2={400} stroke={C.blue} strokeWidth={10} strokeLinecap="round" opacity={0.35} />}</svg>
        {NODES.map((n, i) => {
          const lit = f >= L[n.line];
          return (
            <React.Fragment key={n.t}>
              <Sfx name="pop" at={L[n.line]} vol={0.4} />
              <Reveal at={L[n.line]} out={sumEnd} dir="up" style={{ left: 110 + i * 250, top: 320 }}>
                <div style={{ width: 190, textAlign: "center" }}>
                  <div style={{ width: 150, height: 150, margin: "0 auto", borderRadius: 75, background: lit ? `linear-gradient(135deg, ${C.blue}, ${C.cyan})` : "#fff", border: "6px solid #fff", boxShadow: `0 0 ${16 + 16 * pulse(f - L[n.line], 40)}px ${C.cyan}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70 }}>{n.e}</div>
                  <div style={{ fontSize: 28, fontWeight: 900, marginTop: 14 }}>{n.t}</div>
                </div>
              </Reveal>
            </React.Fragment>
          );
        })}
        <Reveal at={L[4]} out={sumEnd} dir="up" style={{ left: 600, top: 570 }}><Pill text="type()  — identify data types" size={30} color={C.amber} /></Reveal>
        <Reveal at={L[8] + 20} out={sumEnd} dir="scale" style={{ left: 0, top: 690, width: 1920 }}><div style={{ textAlign: "center" }}><span style={{ display: "inline-block", padding: "22px 60px", borderRadius: 50, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontSize: 52, fontWeight: 900, boxShadow: `0 0 ${20 + 20 * pulse(f, 45)}px ${C.cyan}` }}>YOUR FIRST PYTHON FUNDAMENTALS COMPLETED! 🎉</span></div></Reveal>
        <Sfx name="chime" at={L[8] + 20} vol={0.45} />
        {/* homework */}
        <Reveal at={L[9]} dir="right" style={{ left: 110, top: 200 }}>
          <Card w={1080} h={660} ring={C.amber}><div style={{ fontSize: 24, fontWeight: 900, color: C.amber, letterSpacing: 3 }}>HOMEWORK</div><div style={{ fontSize: 44, fontWeight: 900, margin: "4px 0 16px" }}>student.py ✍️</div>
            {HW.map((h, i) => <Reveal key={h} at={L[10 + i]} dir="left" dist={40} style={{ position: "relative" as const, marginBottom: 12 }}><div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 18px", borderRadius: 16, background: `${C.amber}14`, border: `3px solid ${C.amber}`, fontSize: 29, fontWeight: 800 }}><span style={{ width: 42, height: 42, borderRadius: 21, background: C.amber, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flex: "none" }}>{i + 1}</span>{h}</div></Reveal>)}
          </Card>
        </Reveal>
        {[10, 11, 12, 13, 14, 15].map((n) => <Sfx key={n} name="click" at={L[n]} vol={0.25} />)}
        <Reveal at={L[16]} dir="left" style={{ left: 1240, top: 230 }}><Card w={570} h={250} ring={C.green} style={{ textAlign: "center" }}><div style={{ fontSize: 80 }}>💪</div><div style={{ fontSize: 36, fontWeight: 900 }}>Practise it yourself before the next lesson</div></Card></Reveal>
        <Reveal at={L[17]} dir="left" style={{ left: 1240, top: 520 }}>
          <Card w={570} h={340} ring={C.blue}><div style={{ fontSize: 22, fontWeight: 900, color: C.blue, letterSpacing: 3 }}>NEXT · VIDEO 4</div><div style={{ fontSize: 34, fontWeight: 900, lineHeight: 1.15, margin: "6px 0 14px" }}>Python Input, Type Conversion and Strings</div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{["User input", "Type conversion", "Strings"].map((t, i) => <Reveal key={t} at={L[17] + 14 + i * 8} dir="scale" style={{ position: "relative" as const }}><Pill text={t} size={26} solid color={[C.blue, C.cyan, C.violet][i]} /></Reveal>)}</div></Card>
        </Reveal>
        <Sfx name="pop" at={L[16]} /><Sfx name="chime" at={L[17]} vol={0.35} />
      </div>
      <Sfx name="impact" at={L[18]} vol={0.45} /><Sfx name="chime" at={L[18] + 6} vol={0.4} />
      <Reveal at={L[18]} dir="scale" style={{ left: 0, top: 330, width: 1920 }}>
        <div style={{ textAlign: "center" }}><div style={{ fontSize: 120, fontWeight: 900, color: C.blue, textShadow: `0 0 ${30 + 24 * pulse(f, 60)}px ${C.cyan}` }}>Thank you for watching! 🙏</div>
          <Reveal at={L[19]} dir="up" style={{ position: "relative" as const, marginTop: 30 }}><div style={{ fontSize: 52, fontWeight: 800, color: C.sub }}>See you in the next video 👋</div></Reveal></div>
      </Reveal>
    </>
  );
};
