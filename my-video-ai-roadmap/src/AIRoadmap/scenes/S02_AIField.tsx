import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { NeuralNet } from "../viz";

const Layer: React.FC<{ at: number; x: number; y: number; w: number; h: number; label: string; te: string; color: string; children?: React.ReactNode }> = ({ at, x, y, w, h, label, te, color, children }) => (
  <Reveal at={at} dir="scale" style={{ left: x, top: y }}>
    <div style={{ width: w, height: h, borderRadius: 40, background: `${color}12`, border: `4px solid ${color}`, boxSizing: "border-box", padding: "16px 28px", position: "relative" }}>
      <span style={{ fontSize: 34, fontWeight: 800, color }}>{label}</span> <span style={{ fontSize: 22, fontWeight: 600, color: C.sub }}>{te}</span>
      {children}
    </div>
  </Reveal>
);

export const S02: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[1].lines, dur);
  const glow = f > L[6] ? pulse(f, 50) : 0;
  return (
    <>
      <StageHeading title="Understand the AI Field" te="AI రంగాన్ని అర్థం చేసుకుందాం" accent={C.blue} no="OVERVIEW" />
      <Sfx name="pop" at={L[1]} /><Sfx name="pop" at={L[2]} /><Sfx name="pop" at={L[3]} /><Sfx name="pop" at={L[4]} />
      <Layer at={L[1]} x={110} y={200} w={1100} h={660} label="Artificial Intelligence" te="కృత్రిమ మేధస్సు" color={C.blue} />
      <Layer at={L[2]} x={170} y={290} w={980} h={530} label="Machine Learning" te="డేటా నుంచి నేర్చుకోవడం" color={C.cyan} />
      <Layer at={L[3]} x={230} y={380} w={860} h={400} label="Deep Learning" te="మల్టీ-లేయర్ నెట్‌వర్క్స్" color={C.violet} />
      <Reveal at={L[3] + 24} dir="scale" style={{ left: 290, top: 470 }}>
        <Card w={740} h={270} pad={0}><div style={{ position: "absolute", left: 24, top: 14, fontSize: 28, fontWeight: 800, color: C.sub }}>Neural Networks</div><div style={{ marginTop: 20 }}><NeuralNet w={740} h={250} layers={[3, 4, 4, 2]} t={f} r={13} /></div></Card>
      </Reveal>
      {/* Generative AI branch */}
      <Reveal at={L[4]} dir="left" style={{ left: 1300, top: 300 }}>
        <Card w={510} h={360} ring={C.rose} style={{ boxShadow: `0 0 ${20 + glow * 40}px ${C.rose}55` }}>
          <div style={{ fontSize: 40, fontWeight: 800, color: C.rose }}>Generative AI</div>
          <div style={{ fontSize: 22, color: C.sub, fontWeight: 600, marginBottom: 18 }}>కొత్త content create చేయడం</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>{["Text", "Images", "Audio", "Video", "Code"].map((t, i) => <Reveal key={t} at={L[4] + 14 + i * 7} dir="scale" style={{ position: "relative" }}><Pill text={t} color={[C.blue, C.cyan, C.violet, C.amber, C.green][i]} size={26} solid /></Reveal>)}</div>
        </Card>
      </Reveal>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {f > L[4] && <path d={`M1090 580 C1200 580 1210 480 1300 480`} stroke={C.rose} strokeWidth={6} fill="none" strokeDasharray="14 10" strokeDashoffset={-f * 1.5} />}
      </svg>
      <Reveal at={L[5]} dir="up" style={{ left: 1300, top: 700 }}><div style={{ display: "flex", gap: 20 }}><Chip name="ChatGPT" /><Chip name="Gemini" /></div></Reveal>
    </>
  );
};
