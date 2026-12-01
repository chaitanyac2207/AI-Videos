import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Arrow, Card, Chip, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";

const ORBIT = [
  { t: "Python code", e: "🐍" }, { t: "Data", e: "📊" }, { t: "ML models", e: "🧠" }, { t: "AI chatbot", e: "💬" }, { t: "Deployed app", e: "🚀" },
];
const FLOW = [{ t: "Resume", e: "📄" }, { t: "Skills extracted", e: "🧩" }, { t: "Compare with job requirements", e: "⚖️" }, { t: "Useful result · 87% match", e: "✅" }];
const TASKS = ["Write Python code", "Process resume information", "Use AI / ML models", "Connect models to backend", "Build APIs", "Test the application", "Deploy it for people to use"];

export const C04: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[3].lines, dur);
  return (
    <>
      <StageHeading title="Who is an AI Engineer?" te="AI Engineer అంటే ఎవరు?" accent={C.cyan} no="CAREER" />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      {/* orbit */}
      <Reveal at={L[1]} out={L[4] - 4} dir="scale" style={{ left: 780, top: 360 }}>
        <div style={{ width: 360, height: 360, borderRadius: 180, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: `0 0 ${30 + 30 * pulse(f, 50)}px ${C.cyan}` }}><div style={{ fontSize: 110 }}>👨‍💻</div><div style={{ fontSize: 46, fontWeight: 900 }}>AI Engineer</div></div>
      </Reveal>
      {ORBIT.map((o, i) => {
        const a = -Math.PI / 2 + (i / 5) * Math.PI * 2 + Math.sin(f / 70) * 0.08;
        const x = 960 + Math.cos(a) * 560 - 130, y = 540 + Math.sin(a) * 270 - 55;
        return <Reveal key={o.t} at={L[2] + i * 8} out={L[4] - 4} dir="scale" style={{ left: x, top: y }}><Card w={260} h={110} pad={10} style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ fontSize: 50 }}>{o.e}</div><div style={{ fontSize: 28, fontWeight: 800 }}>{o.t}</div></Card></Reveal>;
      })}
      {/* resume analyzer flow */}
      <Reveal at={L[4]} out={L[15] - 4} dir="right" style={{ left: 110, top: 190 }}><Pill text="Example · AI Resume Analyzer" size={30} solid color={C.blue} /></Reveal>
      {FLOW.map((n, i) => (
        <React.Fragment key={n.t}>
          <Reveal at={L[4] + 12 + i * 14} out={L[15] - 4} dir="right" style={{ left: 110, top: 260 + i * 150 }}><Card w={560} h={115} pad={14} ring={i === 3 ? C.green : undefined} style={{ display: "flex", alignItems: "center", gap: 18 }}><div style={{ fontSize: 56 }}>{n.e}</div><div style={{ fontSize: 30, fontWeight: 800, lineHeight: 1.15 }}>{n.t}</div></Card></Reveal>
          {i < 3 && <Arrow x1={390} y1={377 + i * 150} x2={390} y2={405 + i * 150} at={L[4] + 20 + i * 14} out={L[15] - 4} />}
        </React.Fragment>
      ))}
      <Sfx name="pop" at={L[4]} /><Sfx name="click" at={L[5]} vol={0.3} />
      {/* checklist */}
      <Reveal at={L[7]} out={L[15] - 4} dir="left" style={{ left: 760, top: 200 }}><Pill text="AI Engineer may…" size={34} solid color={C.cyan} /></Reveal>
      {TASKS.map((t, i) => (
        <React.Fragment key={t}>
          <Sfx name="click" at={L[8 + i]} vol={0.3} />
          <Reveal at={L[8 + i]} out={L[15] - 4} dir="left" dist={50} style={{ left: 760, top: 275 + i * 86 }}><Card w={1050} h={72} pad={0} style={{ display: "flex", alignItems: "center", gap: 18, padding: "0 24px", boxSizing: "border-box" }}><div style={{ width: 40, height: 40, borderRadius: 20, background: C.green, color: "#fff", fontSize: 26, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div><div style={{ fontSize: 32, fontWeight: 700 }}>{t}</div>{i === 0 && <div style={{ marginLeft: "auto" }}><Chip name="Python" size={34} /></div>}</Card></Reveal>
        </React.Fragment>
      ))}
      {/* conclusion */}
      <Sfx name="rise" at={L[15]} vol={0.25} /><Sfx name="chime" at={L[16]} vol={0.35} />
      <Reveal at={L[15]} dir="scale" style={{ left: 0, top: 330, width: 1920 }}><div style={{ textAlign: "center", fontSize: 76, fontWeight: 900 }}>Not just <span style={{ color: C.rose }}>using</span> AI tools…</div></Reveal>
      <Reveal at={L[16]} dir="scale" style={{ left: 0, top: 500, width: 1920 }}><div style={{ textAlign: "center" }}><span style={{ display: "inline-block", padding: "24px 70px", borderRadius: 60, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontSize: 70, fontWeight: 900, boxShadow: `0 0 ${24 + 24 * pulse(f, 45)}px ${C.cyan}` }}>UNDERSTAND + BUILD 🛠️</span></div></Reveal>
    </>
  );
};
