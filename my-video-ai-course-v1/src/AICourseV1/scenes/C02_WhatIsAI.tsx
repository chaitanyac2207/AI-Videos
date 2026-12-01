import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { ClipCar, ClipChat, FaceScan, RecMini, SpeechMini } from "../viz";

type VizC = React.FC<{ t: number }>;
const ExCard: React.FC<{ at: number; next: number; x: number; y: number; t: string; te: string; Viz: VizC; c: string }> = ({ at, next, x, y, t, te, Viz, c }) => {
  const f = useCurrentFrame();
  return (
    <Reveal at={at} dir="up" style={{ left: x, top: y }}>
      <Card w={540} h={255} pad={12} ring={f >= at && f < next ? c : undefined}>
        <div style={{ height: 150, background: C.sky, borderRadius: 16, overflow: "hidden" }}><Viz t={Math.max(0, f - at)} /></div>
        <div style={{ fontSize: 30, fontWeight: 800, color: c, marginTop: 8 }}>{t}</div>
        <div style={{ fontSize: 20, fontWeight: 600, color: C.sub }}>{te}</div>
      </Card>
    </Reveal>
  );
};

export const C02: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[1].lines, dur);
  return (
    <>
      <StageHeading title="What is Artificial Intelligence?" te="Artificial Intelligence అంటే ఏమిటి?" accent={C.blue} no="AI" />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      {/* definition */}
      <Reveal at={L[1]} out={L[7] - 4} dir="down" style={{ left: 110, top: 190 }}>
        <Card w={1700} h={118} pad={20} ring={C.blue}><div style={{ fontSize: 40, fontWeight: 800 }}>🤖 <span style={{ color: C.blue }}>AI</span> = Computers doing tasks that normally need <span style={{ color: C.cyan }}>human intelligence</span></div></Card>
      </Reveal>
      <Reveal at={L[7]} dir="down" style={{ left: 110, top: 190 }}>
        <Card w={1700} h={118} pad={20} ring={C.green}><div style={{ display: "flex", gap: 22, alignItems: "center", fontSize: 36, fontWeight: 800 }}>AI helps computers →{["Learn from information", "Identify patterns", "Make predictions", "Perform tasks"].map((k, i) => <Pill key={k} text={k} size={30} solid color={[C.blue, C.cyan, C.violet, C.green][i]} />)}</div></Card>
      </Reveal>
      <Reveal at={L[2]} out={L[3] - 4} dir="up" style={{ left: 700, top: 500 }}><div style={{ fontSize: 190 }}>📱</div></Reveal>
      <ExCard at={L[3]} next={L[4]} x={110} y={335} t="Face Unlock" te="ఫోన్ ని ముఖంతో unlock" Viz={FaceScan} c={C.blue} />
      <ExCard at={L[4]} next={L[5]} x={690} y={335} t="AI Chatbot" te="Question అడిగితే answer" Viz={ClipChat} c={C.cyan} />
      <ExCard at={L[5]} next={L[6]} x={1270} y={335} t="Video Recommendations" te="మీ interests ని బట్టి videos" Viz={RecMini} c={C.violet} />
      <ExCard at={L[6]} next={L[7]} x={110} y={610} t="Self-Driving Car" te="సెల్ఫ్-డ్రైవింగ్ కార్" Viz={ClipCar} c={C.green} />
      <ExCard at={L[6] + 12} next={L[7]} x={690} y={610} t="Voice Assistant" te="వాయిస్ అసిస్టెంట్" Viz={SpeechMini} c={C.amber} />
      <Reveal at={L[6] + 24} dir="scale" style={{ left: 1270, top: 610 }}><Card w={540} h={255} ring={C.rose} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}><div style={{ fontSize: 80 }}>🌍</div><div style={{ fontSize: 34, fontWeight: 800, color: C.rose }}>AI is in our daily life</div></Card></Reveal>
      {[3, 4, 5, 6].map((n) => <Sfx key={n} name="pop" at={L[n]} />)}
      {f > L[7] && <Sfx name="chime" at={L[7]} vol={0.3} />}
    </>
  );
};
