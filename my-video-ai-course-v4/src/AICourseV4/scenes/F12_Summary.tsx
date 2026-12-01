import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, prog, pulse } from "../ui";

const NODES = [{ t: "Input", e: "⌨️", line: 1 }, { t: "Type Conversion", e: "🔄", line: 3 }, { t: "Strings", e: "🔤", line: 4 }, { t: "Indexing & Slicing", e: "✂️", line: 4 }, { t: "String Methods", e: "🛠️", line: 5 }, { t: "f-Strings", e: "🧵", line: 6 }, { t: "Student Program", e: "🎓", line: 7 }];
const HW = ["Ask for: name, age, favourite programming language", "Display the information using an f-string", "Ask for two numbers", "Display their sum"];

export const F12: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[11].lines, dur);
  const sumEnd = L[8] - 4;
  const fade = 1 - prog(f, L[14] - 6, L[14] + 8);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: fade }}>
        <StageHeading title="Summary & Homework" te="Summary & Homework" accent={C.blue} no="REVISION" />
        <Sfx name="whoosh" at={L[0]} vol={0.3} />
        {NODES.map((n, i) => {
          const lit = f >= L[n.line] + (i === 3 ? 10 : 0);
          return (
            <React.Fragment key={n.t}>
              <Sfx name="pop" at={L[n.line] + (i === 3 ? 10 : 0)} vol={0.35} />
              <Reveal at={L[n.line] + (i === 3 ? 10 : 0)} out={sumEnd} dir="up" style={{ left: 110 + i * 250, top: 290 }}>
                <div style={{ width: 200, textAlign: "center" }}>
                  <div style={{ width: 140, height: 140, margin: "0 auto", borderRadius: 70, background: lit ? `linear-gradient(135deg, ${C.blue}, ${C.cyan})` : "#fff", border: "6px solid #fff", boxShadow: `0 0 ${16 + 14 * pulse(f, 40)}px ${C.cyan}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64 }}>{n.e}</div>
                  <div style={{ fontSize: 26, fontWeight: 900, marginTop: 12, lineHeight: 1.1 }}>{n.t}</div>
                </div>
              </Reveal>
            </React.Fragment>
          );
        })}
        <Reveal at={L[2]} out={sumEnd} dir="up" style={{ left: 110, top: 540 }}><Pill text='input() always returns a STRING' size={30} solid color={C.rose} /></Reveal>
        <Reveal at={L[3]} out={sumEnd} dir="up" style={{ left: 700, top: 540 }}><Pill text="int()  ·  float()  ·  str()" size={30} solid color={C.cyan} /></Reveal>
        <Reveal at={L[5]} out={sumEnd} dir="up" style={{ left: 110, top: 610 }}><Pill text="upper · lower · title · strip · replace · len" size={28} color={C.violet} /></Reveal>
        <Reveal at={L[6]} out={sumEnd} dir="up" style={{ left: 1000, top: 610 }}><Pill text='"a" + "b"   ·   f"{name}"' size={28} color={C.blue} /></Reveal>
        <Reveal at={L[7] + 20} out={sumEnd} dir="scale" style={{ left: 0, top: 710, width: 1920 }}><div style={{ textAlign: "center" }}><span style={{ display: "inline-block", padding: "20px 56px", borderRadius: 50, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontSize: 46, fontWeight: 900, boxShadow: `0 0 ${18 + 18 * pulse(f, 45)}px ${C.cyan}` }}>PRACTISE BEFORE THE NEXT VIDEO 💪</span></div></Reveal>
        <Sfx name="chime" at={L[7] + 20} vol={0.4} />
        {/* homework */}
        <Reveal at={L[8]} dir="right" style={{ left: 110, top: 200 }}>
          <Card w={1080} h={600} ring={C.amber}><div style={{ fontSize: 24, fontWeight: 900, color: C.amber, letterSpacing: 3 }}>HOMEWORK</div><div style={{ fontSize: 44, fontWeight: 900, margin: "4px 0 18px" }}>Practise it yourself ✍️</div>
            {HW.map((h, i) => <Reveal key={h} at={[L[9], L[10], L[11], L[11] + 30][i]} dir="left" dist={40} style={{ position: "relative" as const, marginBottom: 14 }}><div style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 18px", borderRadius: 16, background: `${C.amber}14`, border: `3px solid ${C.amber}`, fontSize: 30, fontWeight: 800 }}><span style={{ width: 44, height: 44, borderRadius: 22, background: C.amber, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flex: "none" }}>{i + 1}</span>{h}</div></Reveal>)}
          </Card>
        </Reveal>
        {[9, 10, 11].map((n) => <Sfx key={n} name="click" at={L[n]} vol={0.25} />)}
        <Reveal at={L[12]} dir="left" style={{ left: 1240, top: 230 }}><Card w={570} h={230} ring={C.green} style={{ textAlign: "center" }}><div style={{ fontSize: 76 }}>💪</div><div style={{ fontSize: 36, fontWeight: 900 }}>Try the program yourself</div></Card></Reveal>
        <Reveal at={L[13]} dir="left" style={{ left: 1240, top: 500 }}>
          <Card w={570} h={300} ring={C.blue}><div style={{ fontSize: 22, fontWeight: 900, color: C.blue, letterSpacing: 3 }}>NEXT · VIDEO 5</div><div style={{ fontSize: 34, fontWeight: 900, lineHeight: 1.15, margin: "6px 0 14px" }}>Python Conditional Statements</div>
            <div style={{ display: "flex", gap: 10 }}>{["if", "elif", "else"].map((t, i) => <Reveal key={t} at={L[13] + 14 + i * 8} dir="scale" style={{ position: "relative" as const }}><Pill text={t} size={32} solid color={[C.blue, C.cyan, C.violet][i]} /></Reveal>)}</div></Card>
        </Reveal>
        <Sfx name="pop" at={L[12]} /><Sfx name="chime" at={L[13]} vol={0.35} />
      </div>
      <Sfx name="impact" at={L[14]} vol={0.45} /><Sfx name="chime" at={L[14] + 6} vol={0.4} />
      <Reveal at={L[14]} dir="scale" style={{ left: 0, top: 330, width: 1920 }}>
        <div style={{ textAlign: "center" }}><div style={{ fontSize: 120, fontWeight: 900, color: C.blue, textShadow: `0 0 ${30 + 24 * pulse(f, 60)}px ${C.cyan}` }}>Thank you for watching! 🙏</div>
          <Reveal at={L[15]} dir="up" style={{ position: "relative" as const, marginTop: 30 }}><div style={{ fontSize: 52, fontWeight: 800, color: C.sub }}>See you in the next video 👋</div></Reveal></div>
      </Reveal>
    </>
  );
};
