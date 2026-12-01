import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Arrow, Card, Chip, Pill, Reveal, Sfx, StageHeading, easeOut, prog, pulse } from "../ui";

export const S11: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[10].lines, dur);
  const fly = easeOut(prog(f, L[4], L[4] + 36));
  const cloudOn = f >= L[4];
  return (
    <>
      <StageHeading no="STAGE 9" title="Deployment & MLOps" te="డిప్లాయ్‌మెంట్ & MLOps" accent={C.blue} />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      {/* LOCAL */}
      <Reveal at={L[0] + 6} dir="right" style={{ left: 110, top: 210 }}>
        <Card w={480} h={440} ring={f < L[4] ? C.amber : undefined}>
          <div style={{ fontSize: 28, fontWeight: 800, color: C.amber, letterSpacing: 2 }}>LOCAL COMPUTER</div>
          <div style={{ fontSize: 110, textAlign: "center", marginTop: 8 }}>💻</div>
          <div style={{ display: "flex", justifyContent: "center" }}><Pill text="model.pkl 🧠" color={C.violet} size={30} solid /></div>
        </Card>
      </Reveal>
      <Reveal at={L[2]} dir="up" style={{ left: 150, top: 530 }}><div style={{ display: "flex", gap: 14 }}><Chip name="Flask" size={46} /><Chip name="FastAPI" size={46} glow /></div></Reveal>
      {/* DOCKER wrapper */}
      <Reveal at={L[3]} dir="scale" style={{ left: 95, top: 195 }}>
        <div style={{ width: 510, height: 470, borderRadius: 34, border: `6px dashed ${C.blue}`, display: "flex", alignItems: "flex-start", justifyContent: "flex-end", padding: 14, boxSizing: "border-box", opacity: f < L[4] + 40 ? 1 : 0.0 }}><Chip name="Docker" size={44} glow /></div>
      </Reveal>
      <Sfx name="click" at={L[3]} /><Sfx name="whoosh" at={L[4]} />
      {f >= L[4] && f < L[4] + 40 && <div style={{ position: "absolute", left: 340 + fly * 800, top: 360 - fly * 60, fontSize: 90, filter: `drop-shadow(0 0 18px ${C.blue})` }}>📦</div>}
      {/* CLOUD */}
      <Reveal at={L[4]} dir="left" style={{ left: 760, top: 210 }}>
        <Card w={560} h={440} ring={C.cyan}>
          <div style={{ fontSize: 28, fontWeight: 800, color: C.cyan, letterSpacing: 2 }}>☁️ CLOUD</div>
          <div style={{ display: "flex", gap: 12, marginTop: 14 }}><Chip name="AWS" size={44} /><Chip name="Azure" size={44} /><Chip name="Google Cloud" size={44} /></div>
          <div style={{ display: "flex", gap: 20, marginTop: 24 }}>{[0, 1, 2].map((i) => <div key={i} style={{ flex: 1, height: 118, borderRadius: 16, background: C.sky, border: `3px solid ${C.line}`, display: "flex", flexDirection: "column", justifyContent: "space-evenly", padding: 12 }}>{[0, 1, 2].map((k) => <div key={k} style={{ display: "flex", gap: 8, alignItems: "center" }}><div style={{ width: 12, height: 12, borderRadius: 6, background: Math.sin(f / 6 + i + k) > 0 ? C.green : C.cyan }} /><div style={{ flex: 1, height: 8, borderRadius: 4, background: C.line }} /></div>)}</div>)}</div>
          <div style={{ fontFamily: MONO, fontSize: 26, marginTop: 18, color: C.sub }}>POST /predict → 200 OK</div>
        </Card>
      </Reveal>
      <Reveal at={L[6]} dir="up" style={{ left: 790, top: 575 }}><div style={{ display: "flex", gap: 14 }}><Chip name="MLflow" size={42} /><Chip name="Kubernetes" size={42} /></div></Reveal>
      {/* FRONTEND */}
      <Reveal at={L[8]} dir="left" style={{ left: 1400, top: 210 }}>
        <Card w={410} h={440} pad={0} ring={C.green} style={{ overflow: "hidden" }}>
          <div style={{ display: "flex", gap: 8, padding: "12px 16px", background: C.mist }}>{[C.rose, C.amber, C.green].map((c) => <div key={c} style={{ width: 12, height: 12, borderRadius: 6, background: c }} />)}<div style={{ flex: 1, marginLeft: 10, height: 14, borderRadius: 7, background: "#fff" }} /></div>
          <div style={{ padding: 22 }}><div style={{ fontSize: 28, fontWeight: 800 }}>My AI App</div><div style={{ height: 54, borderRadius: 14, border: `3px solid ${C.line}`, marginTop: 14 }} /><div style={{ marginTop: 14, padding: 14, borderRadius: 16, background: C.sky, fontSize: 22, fontWeight: 600, color: C.sub }}>Answer from your model ✓</div></div>
          <div style={{ position: "absolute", right: 18, bottom: 16, display: "flex", alignItems: "center", gap: 8, color: C.green, fontWeight: 800, fontSize: 26 }}><div style={{ width: 16, height: 16, borderRadius: 8, background: C.green, opacity: 0.4 + 0.6 * pulse(f, 30) }} />LIVE</div>
        </Card>
      </Reveal>
      {cloudOn && <><Arrow x1={1325} y1={380} x2={1395} y2={380} at={L[8]} color={C.green} /><Arrow x1={1395} y1={460} x2={1325} y2={460} at={L[8] + 10} color={C.cyan} /></>}
      {/* bottom strip */}
      {["Code", "Test", "Build", "Deploy"].map((k, i) => <Reveal key={k} at={L[5] + i * 9} out={L[6] - 2} dir="up" dist={24} style={{ left: 110 + i * 200, top: 730 }}><Pill text={k} size={30} solid color={[C.blue, C.cyan, C.violet, C.green][i]} /></Reveal>)}
      {["CI/CD", "Versioning v1·v2·v3", "Experiments", "Monitoring"].map((k, i) => <Reveal key={k} at={L[5] + 12 + i * 8} out={L[7] - 2} dir="up" dist={24} style={{ left: 110 + i * 330, top: 810 }}><Pill text={k} size={26} color={C.blue} /></Reveal>)}
      {["Prompt management", "Response evaluation", "Token usage", "Cost monitoring"].map((k, i) => <Reveal key={k} at={L[7] + i * 10} out={L[8] - 2} dir="up" dist={24} style={{ left: 110 + (i % 2) * 520, top: 720 + Math.floor(i / 2) * 80 }}><Pill text={`LLMOps · ${k}`} size={28} color={C.violet} solid={i === 3} /></Reveal>)}
      {["Build", "Connect", "Deploy", "Maintain"].map((k, i) => <Reveal key={k} at={L[8] + i * 10} dir="up" dist={24} style={{ left: 110 + i * 330, top: 730 }}><Pill text={`${i + 1}. ${k}`} size={32} solid color={[C.blue, C.cyan, C.green, C.violet][i]} /></Reveal>)}
      <Reveal at={L[9]} dir="scale" style={{ left: 1300, top: 730 }}><Pill text="Real companies need this" size={32} color={C.rose} /></Reveal>
      <Sfx name="pop" at={L[2]} /><Sfx name="pop" at={L[5]} /><Sfx name="pop" at={L[7]} /><Sfx name="chime" at={L[8] + 20} vol={0.3} />
    </>
  );
};
