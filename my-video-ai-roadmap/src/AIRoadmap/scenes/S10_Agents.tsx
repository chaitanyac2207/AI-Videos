import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Arrow, Card, Chip, Pill, Reveal, Sfx, StageHeading, prog, pulse } from "../ui";

const TOOLS = [{ t: "Search", e: "🔎", y: 215 }, { t: "Code / Analyze", e: "🧮", y: 395 }, { t: "Database", e: "🗄️", y: 575 }];
const Packet: React.FC<{ x1: number; y1: number; x2: number; y2: number; at: number }> = ({ x1, y1, x2, y2, at }) => {
  const f = useCurrentFrame();
  const p = prog(f, at, at + 24);
  if (p <= 0 || p >= 1) return null;
  return <div style={{ position: "absolute", left: x1 + (x2 - x1) * p - 14, top: y1 + (y2 - y1) * p - 14, width: 28, height: 28, borderRadius: 14, background: C.cyan, boxShadow: `0 0 18px ${C.cyan}` }} />;
};

export const S10: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[9].lines, dur);
  const span = L[2] - L[1];
  const tAt = [L[1] + span * 0.25, L[1] + span * 0.5, L[1] + span * 0.72];
  const reportAt = L[1] + span * 0.88;
  const mcp = f >= L[4];
  return (
    <>
      <StageHeading no="STAGE 8" title="AI Agents & Advanced AI" te="AI ఏజెంట్స్ & అడ్వాన్స్‌డ్ AI" accent={C.blue} />
      <Reveal at={L[1]} dir="right" style={{ left: 110, top: 360 }}><Card w={290} h={190} ring={C.amber}><div style={{ fontSize: 24, fontWeight: 800, color: C.amber }}>🎯 TASK</div><div style={{ fontSize: 28, fontWeight: 700, marginTop: 8 }}>“Research AI jobs and write a report”</div></Card></Reveal>
      <Arrow x1={410} y1={455} x2={560} y2={455} at={L[1] + 8} />
      <Reveal at={L[1] + 4} dir="scale" style={{ left: 570, top: 330 }}>
        <div style={{ width: 250, height: 250, borderRadius: 125, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: `0 0 ${24 + 30 * pulse(f, 45)}px ${C.cyan}` }}>
          <div style={{ fontSize: 80 }}>🧠</div><div style={{ fontSize: 34, fontWeight: 800 }}>AI Agent</div>
        </div>
      </Reveal>
      {TOOLS.map((tl, i) => (
        <React.Fragment key={tl.t}>
          <Reveal at={tAt[i] - 6} dir="left" style={{ left: 1010, top: tl.y }}>
            <Card w={330} h={130} pad={14} ring={f >= tAt[i] && f < tAt[i] + 30 ? C.cyan : undefined} style={{ display: "flex", alignItems: "center", gap: 16 }}><div style={{ fontSize: 56 }}>{tl.e}</div><div style={{ fontSize: 32, fontWeight: 800 }}>{tl.t}</div></Card>
          </Reveal>
          <Arrow x1={825} y1={455} x2={1005} y2={tl.y + 65} at={tAt[i] - 6} color={mcp ? C.violet : C.blue} />
          <Packet x1={825} y1={455} x2={1005} y2={tl.y + 65} at={tAt[i]} />
          <Sfx name="click" at={tAt[i]} vol={0.35} />
          {mcp && <Reveal at={L[4] + i * 8} dir="scale" style={{ left: 880, top: (455 + tl.y + 65) / 2 - 22 }}><Pill text="MCP" size={22} solid color={C.violet} /></Reveal>}
        </React.Fragment>
      ))}
      <Reveal at={reportAt} dir="left" style={{ left: 1400, top: 300 }}><Card w={410} h={380} ring={C.green}><div style={{ fontSize: 26, fontWeight: 800, color: C.green }}>📄 FINAL REPORT</div>{[330, 280, 340, 220, 300].map((w, i) => <div key={i} style={{ height: 16, width: w * prog(f, reportAt + i * 5, reportAt + 14 + i * 5), background: i === 0 ? C.blue : C.line, borderRadius: 8, marginTop: 24 }} />)}</Card></Reveal>
      <Arrow x1={1345} y1={470} x2={1395} y2={470} at={reportAt - 4} color={C.green} />
      <Sfx name="chime" at={reportAt} vol={0.3} /><Sfx name="pop" at={L[1] + 4} />
      {/* L2: concepts */}
      {["Tool Calling", "Function Calling", "Agent Workflows", "Memory", "Multi-Agent"].map((k, i) => <Reveal key={k} at={L[2] + i * 9} out={L[3] - 4} dir="up" dist={26} style={{ left: 110 + i * 345, top: 790 }}><Pill text={k} size={28} color={[C.blue, C.cyan, C.violet, C.amber, C.rose][i]} solid /></Reveal>)}
      {/* L3: frameworks */}
      {["LangGraph", "AutoGen", "CrewAI"].map((k, i) => <Reveal key={k} at={L[3] + i * 10} out={L[5] - 4} dir="up" style={{ left: 110 + i * 420, top: 780 }}><Chip name={k} size={56} glow /></Reveal>)}
      <Sfx name="pop" at={L[3]} /><Sfx name="rise" at={L[4]} vol={0.22} />
      {/* L4: MCP caption */}
      <Reveal at={L[4]} out={L[5] - 4} dir="up" style={{ left: 1390, top: 790 }}><Chip name="MCP" label="Model Context Protocol" size={52} /></Reveal>
      {/* L5–L6: reliability checks */}
      {["Evaluation", "Hallucination checking", "Reliability", "Privacy", "Responsible AI"].map((k, i) => <Reveal key={k} at={L[5] + i * 9} dir="up" dist={26} style={{ left: 110 + (i % 3) * 400, top: 780 + Math.floor(i / 3) * 70 }}><Pill text={`✓ ${k}`} size={26} color={C.green} /></Reveal>)}
      <Reveal at={L[6]} dir="scale" style={{ left: 1290, top: 770 }}><Pill text="USEFUL + RELIABLE" size={40} solid color={C.blue} /></Reveal>
      <Sfx name="chime" at={L[6]} vol={0.3} />
    </>
  );
};
