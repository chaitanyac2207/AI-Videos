import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";
import { NeuralNet } from "../viz";

const Layer: React.FC<{ at: number; x: number; y: number; w: number; h: number; label: string; te: string; color: string; hot: boolean }> = ({ at, x, y, w, h, label, te, color, hot }) => {
  const f = useCurrentFrame();
  return (
    <Reveal at={at} dir="scale" style={{ left: x, top: y }}>
      <div style={{ width: w, height: h, borderRadius: 40, background: `${color}${hot ? "26" : "12"}`, border: `${hot ? 7 : 4}px solid ${color}`, boxShadow: hot ? `0 0 ${20 + 24 * pulse(f, 40)}px ${color}88` : "none", boxSizing: "border-box", padding: "14px 26px" }}>
        <span style={{ fontSize: 32, fontWeight: 800, color }}>{label}</span> <span style={{ fontSize: 20, fontWeight: 600, color: C.sub }}>{te}</span>
      </div>
    </Reveal>
  );
};
const on = (f: number, a: number, b: number) => f >= a && f < b;

export const C03: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[2].lines, dur);
  return (
    <>
      <StageHeading title="AI · ML · Deep Learning · Generative AI" te="నాలుగు important terms" accent={C.cyan} no="4 TERMS" />
      {[1, 3, 7, 11].map((n) => <Sfx key={n} name="pop" at={L[n]} />)}
      <Layer at={L[1]} x={110} y={200} w={1080} h={650} label="1. Artificial Intelligence" te="విస్తృతమైన field" color={C.blue} hot={on(f, L[15], L[16]) || on(f, L[1], L[3])} />
      <Layer at={L[3]} x={165} y={290} w={970} h={520} label="2. Machine Learning" te="data నుంచి నేర్చుకోవడం" color={C.cyan} hot={on(f, L[16], L[17]) || on(f, L[3], L[7])} />
      <Layer at={L[7]} x={220} y={380} w={860} h={390} label="3. Deep Learning" te="multi-layer neural networks" color={C.violet} hot={on(f, L[17], L[18]) || on(f, L[7], L[11])} />
      <Reveal at={L[9]} dir="scale" style={{ left: 275, top: 465 }}><Card w={750} h={270} pad={0}><div style={{ position: "absolute", left: 22, top: 12, fontSize: 26, fontWeight: 800, color: C.sub }}>Neural Network — many layers</div><div style={{ marginTop: 22 }}><NeuralNet w={750} h={250} layers={[3, 5, 5, 4, 2]} t={f} r={12} /></div></Card></Reveal>
      {/* ML example */}
      <Reveal at={L[6]} out={L[10] - 4} dir="left" style={{ left: 1240, top: 200 }}>
        <Card w={570} h={330} ring={C.cyan}>
          <div style={{ fontSize: 26, fontWeight: 800, color: C.cyan }}>EXAMPLE · House price</div>
          <div style={{ display: "flex", gap: 10, margin: "14px 0", flexWrap: "wrap" }}><Pill text="📐 Size" size={24} /><Pill text="📍 Location" size={24} /><Pill text="🏠 Price data" size={24} /></div>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 800 }}><span>Train</span>→<Pill text="🧠 Model" size={30} solid color={C.cyan} />→<Pill text="Predict ₹" size={30} solid color={C.green} /></div>
        </Card>
      </Reveal>
      <Reveal at={L[10]} out={L[11] - 4} dir="left" style={{ left: 1240, top: 200 }}>
        <Card w={570} h={330} ring={C.violet}><div style={{ fontSize: 26, fontWeight: 800, color: C.violet }}>EXAMPLE · Deep Learning</div><div style={{ display: "flex", gap: 14, marginTop: 20 }}>{[["🖼️", "Images"], ["🎙️", "Speech"], ["💬", "Language"]].map(([e, t]) => <div key={t} style={{ flex: 1, textAlign: "center", background: C.sky, borderRadius: 20, padding: "22px 0" }}><div style={{ fontSize: 66 }}>{e}</div><div style={{ fontSize: 26, fontWeight: 800 }}>{t}</div></div>)}</div></Card>
      </Reveal>
      {/* GenAI */}
      <Reveal at={L[11]} dir="left" style={{ left: 1240, top: 200 }}>
        <Card w={570} h={400} ring={C.rose} style={{ boxShadow: on(f, L[18], L[19]) ? `0 0 ${24 + 30 * pulse(f, 40)}px ${C.rose}88` : undefined }}>
          <div style={{ fontSize: 38, fontWeight: 800, color: C.rose }}>4. Generative AI</div><div style={{ fontSize: 22, fontWeight: 600, color: C.sub, marginBottom: 14 }}>కొత్త content create చేస్తుంది</div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>{["Text", "Images", "Audio", "Code"].map((t, i) => <Reveal key={t} at={L[12] + i * 7} dir="scale" style={{ position: "relative" }}><Pill text={t} size={26} solid color={[C.blue, C.cyan, C.violet, C.green][i]} /></Reveal>)}</div>
          <Reveal at={L[13]} dir="up" style={{ position: "relative", marginTop: 20 }}><div style={{ display: "flex", gap: 10, fontSize: 26, fontWeight: 700 }}><Pill text="ChatGPT → text" size={24} color={C.green} /><Pill text="Image AI → images" size={24} color={C.violet} /></div></Reveal>
          <Reveal at={L[18]} dir="up" style={{ position: "relative", marginTop: 20 }}><Pill text="uses Deep Learning techniques ↺" size={24} solid color={C.rose} /></Reveal>
        </Card>
      </Reveal>
      <Reveal at={L[14]} dir="up" style={{ left: 1240, top: 650 }}><Card w={570} h={160} style={{ fontSize: 34, fontWeight: 900, textAlign: "center" }}>AI <span style={{ color: C.blue }}>⊃</span> ML <span style={{ color: C.cyan }}>⊃</span> DL<div style={{ fontSize: 24, color: C.sub, fontWeight: 700, marginTop: 8 }}>+ Generative AI uses them</div></Card></Reveal>
      <Reveal at={L[19]} dir="up" style={{ left: 1240, top: 830 }}><Pill text="ఒక్కొక్కటిగా నేర్చుకుందాం →" size={28} solid color={C.green} /></Reveal>
      <Sfx name="chime" at={L[14]} vol={0.3} />
    </>
  );
};
