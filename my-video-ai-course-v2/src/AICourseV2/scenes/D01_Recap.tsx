import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";

const CHAIN = [["Artificial Intelligence", C.blue], ["Machine Learning", C.cyan], ["Deep Learning", C.violet], ["Generative AI", C.rose]] as const;
const STAGES = ["💻", "🐍", "📊", "🤖", "🧠", "✨", "🕹️", "☁️", "💼"];

export const D01: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[0].lines, dur);
  return (
    <>
      <Sfx name="rise" at={0} vol={0.3} />
      <StageHeading title="Welcome Back!" te="ముందు video recap" accent={C.blue} no="VIDEO 2" />
      <Reveal at={8} out={L[2] - 4} dir="scale" style={{ left: 210, top: 370 }}>
        <Card w={1500} h={260} ring={C.blue} style={{ textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: 30, fontWeight: 900, letterSpacing: 4, color: C.cyan }}>PREVIOUS VIDEO</div>
          <div style={{ fontSize: 70, fontWeight: 900, lineHeight: 1.1 }}>INTRODUCTION TO <span style={{ color: C.blue }}>AI ENGINEERING</span></div>
        </Card>
      </Reveal>
      <Sfx name="impact" at={10} vol={0.4} />
      {/* L2 */}
      <Reveal at={L[2]} out={L[3] - 4} dir="right" style={{ left: 160, top: 300 }}><Card w={740} h={340} ring={C.cyan} style={{ textAlign: "center" }}><div style={{ fontSize: 120 }}>🤖</div><div style={{ fontSize: 48, fontWeight: 800 }}>What is AI?</div></Card></Reveal>
      <Reveal at={L[2] + 14} out={L[3] - 4} dir="left" style={{ left: 1020, top: 300 }}><Card w={740} h={340} ring={C.violet} style={{ textAlign: "center" }}><div style={{ fontSize: 120 }}>👨‍💻</div><div style={{ fontSize: 48, fontWeight: 800 }}>What does an AI Engineer do?</div></Card></Reveal>
      <Sfx name="pop" at={L[2]} /><Sfx name="pop" at={L[2] + 14} />
      {/* L3 chain + roadmap */}
      {CHAIN.map(([t, c], i) => <Reveal key={t} at={L[3] + i * 12} dir="up" dist={30} style={{ left: 110 + i * 435, top: 215 }}><div style={{ padding: "18px 26px", borderRadius: 24, background: "#fff", border: `4px solid ${c}`, fontSize: 32, fontWeight: 800, color: c, boxShadow: `0 10px 26px ${c}33`, textAlign: "center", width: 360 }}>{t}</div></Reveal>)}
      {[0, 1, 2].map((i) => <Reveal key={i} at={L[3] + 10 + i * 12} dir="none" style={{ left: 478 + i * 435, top: 232 }}><div style={{ fontSize: 44, fontWeight: 900, color: C.cyan }}>›</div></Reveal>)}
      {STAGES.map((e, i) => {
        const hot = i === 1 && f >= L[4] && f < L[5];
        return (
          <Reveal key={i} at={L[3] + 40 + i * 6} dir="up" dist={30} style={{ left: 150 + i * 186, top: 420 }}>
            <div style={{ width: 120, height: 120, borderRadius: 60, background: "#fff", border: `5px solid ${hot ? C.amber : C.blue}`, boxShadow: hot ? `0 0 ${24 + 24 * pulse(f, 30)}px ${C.amber}` : "0 10px 24px rgba(20,70,160,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 56, transform: `scale(${hot ? 1.15 : 1})` }}>{e}</div>
            <div style={{ textAlign: "center", fontSize: 26, fontWeight: 900, color: C.blue, marginTop: 6 }}>{i + 1}</div>
          </Reveal>
        );
      })}
      <Reveal at={L[3] + 50} dir="scale" style={{ left: 780, top: 610 }}><Pill text="9 stages · 45 videos" size={32} solid color={C.blue} /></Reveal>
      <Sfx name="swipe" at={L[3]} vol={0.3} />
      {/* L4 python */}
      <Reveal at={L[4]} out={L[5] - 4} dir="scale" style={{ left: 740, top: 690 }}><Chip name="Python" size={84} glow /></Reveal>
      <Sfx name="pop" at={L[4]} />
      {/* L5 prepare computer */}
      <Reveal at={L[5]} out={L[6] - 4} dir="scale" style={{ left: 560, top: 690 }}><Card w={800} h={140} ring={C.amber} style={{ display: "flex", alignItems: "center", gap: 24 }}><div style={{ fontSize: 80 }}>💻</div><div style={{ fontSize: 40, fontWeight: 800 }}>First — prepare our computer</div></Card></Reveal>
      <Reveal at={L[6]} out={L[7] - 4} dir="up" style={{ left: 330, top: 700 }}><div style={{ display: "flex", gap: 30 }}><Pill text="① Install required software" size={36} solid color={C.cyan} /><Pill text="② Create first Python program" size={36} solid color={C.violet} /></div></Reveal>
      <Reveal at={L[7]} dir="scale" style={{ left: 640, top: 780 }}><Pill text="Let’s get started! 🚀" size={44} solid color={C.blue} /></Reveal>
      <Sfx name="chime" at={L[7]} vol={0.35} />
    </>
  );
};
