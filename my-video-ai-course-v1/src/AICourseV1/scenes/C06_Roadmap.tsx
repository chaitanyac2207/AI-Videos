import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Pill, Pop, Reveal, Sfx, StageHeading, pulse } from "../ui";

/** Line index (in the voice script) where each Part begins. */
const PS = [2, 5, 9, 12, 16, 18, 21, 24, 27];
const LAST = 31;
/** The script does not give video counts per part (only 45 total). Fill these in if you want them shown, e.g. [3, 8, 6, ...]. */
const PART_VIDEOS: (number | null)[] = [null, null, null, null, null, null, null, null, null];

const PARTS = [
  { t: "Introduction & Software Installation", te: "పరిచయం & Software Installation", e: "💻", kw: ["Course overview", "Install software", "Prepare your computer"] },
  { t: "Python Programming", te: "Python ప్రోగ్రామింగ్", e: "🐍", kw: ["Python", "Conditions", "Loops", "Functions", "Data structures", "OOP", "Practice by coding"] },
  { t: "Mathematics & Data Science", te: "Maths & Data Science", e: "📊", kw: ["Math for AI", "NumPy", "Pandas", "Data cleaning", "Visualization", "SQL"] },
  { t: "Machine Learning", te: "మెషిన్ లెర్నింగ్", e: "🤖", kw: ["Regression", "Classification", "Clustering", "Model training", "Evaluation", "ML projects"] },
  { t: "Deep Learning", te: "డీప్ లెర్నింగ్", e: "🧠", kw: ["Neural networks", "Forward propagation", "Backpropagation", "CNNs", "RNNs", "Transformers", "PyTorch"] },
  { t: "Generative AI & LLMs", te: "జనరేటివ్ AI & LLMs", e: "✨", kw: ["Prompt engineering", "AI APIs", "Embeddings", "Vector databases", "RAG", "Fine-tuning basics"] },
  { t: "AI Agents", te: "AI ఏజెంట్స్", e: "🕹️", kw: ["AI agents", "Tool calling", "Agent workflows", "LangChain", "LangGraph", "MCP"] },
  { t: "Backend, Deployment & MLOps", te: "Backend, Deployment, MLOps", e: "☁️", kw: ["Flask", "FastAPI", "Connect models to apps", "Docker", "Deployment", "MLOps"] },
  { t: "Projects & Job Preparation", te: "Projects & Job Preparation", e: "💼", kw: ["AI Resume Analyzer", "RAG chatbot", "AI Agent project", "GitHub portfolio", "Resume", "Interview skills"] },
];
const CHIPS = new Set(["Python", "NumPy", "Pandas", "SQL", "PyTorch", "LangChain", "LangGraph", "MCP", "RAG", "Flask", "FastAPI", "Docker"]);

export const C06: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[5].lines, dur);
  const x = (i: number) => 215 + i * 186;
  const litUpTo = PS.reduce((m, p, i) => (f >= L[p] ? i : m), -1);
  return (
    <>
      <StageHeading title="Complete 45-Video Roadmap" te="మొత్తం 45 videos roadmap" accent={C.cyan} no="9 PARTS" />
      <Reveal at={L[1]} dir="scale" style={{ left: 1330, top: 76 }}><div style={{ display: "flex", gap: 14 }}><Pill text="🎬 45 VIDEOS" size={32} solid color={C.blue} /><Pill text="9 PARTS" size={32} solid color={C.cyan} /></div></Reveal>
      {/* road */}
      <Reveal at={L[1]} dir="none" style={{ left: 0, top: 0 }}>
        <svg width={1920} height={560}><line x1={x(0)} y1={300} x2={x(8)} y2={300} stroke={C.line} strokeWidth={12} strokeLinecap="round" /><line x1={x(0)} y1={300} x2={litUpTo < 0 ? x(0) : x(litUpTo)} y2={300} stroke={C.blue} strokeWidth={12} strokeLinecap="round" /></svg>
      </Reveal>
      {PARTS.map((p, i) => {
        const at = L[PS[i]], next = i < 8 ? L[PS[i + 1]] : L[LAST];
        const lit = f >= at, cur = f >= at && f < next;
        return (
          <React.Fragment key={p.t}>
            <Sfx name="pop" at={at} vol={0.4} />
            <div style={{ position: "absolute", left: x(i) - 55, top: 245 }}>
              <div style={{ width: 110, height: 110, borderRadius: 55, background: lit ? `linear-gradient(135deg, ${C.blue}, ${C.cyan})` : "#fff", border: `6px solid ${lit ? "#fff" : C.line}`, boxShadow: cur ? `0 0 ${24 + 24 * pulse(f, 36)}px ${C.cyan}` : "0 8px 20px rgba(20,70,160,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, transform: `scale(${cur ? 1.12 : lit ? 1 : 0.88})` }}>{p.e}</div>
              <div style={{ textAlign: "center", marginTop: 8, fontSize: 28, fontWeight: 900, color: lit ? C.blue : C.sub }}>{i + 1}</div>
            </div>
            {/* detail card */}
            <Reveal at={at} out={next - 4} dir="up" style={{ left: 110, top: 450 }}>
              <Card w={1700} h={400} ring={C.blue} pad={32}>
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <Pill text={`PART ${i + 1}`} size={30} solid color={C.blue} />
                  <div><div style={{ fontSize: 50, fontWeight: 900, lineHeight: 1.05 }}>{p.t}</div><div style={{ fontSize: 26, fontWeight: 600, color: C.sub }}>{p.te}</div></div>
                  {PART_VIDEOS[i] !== null && <div style={{ marginLeft: "auto" }}><Pill text={`🎬 ${PART_VIDEOS[i]} videos`} size={30} color={C.green} /></div>}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 40 }}>
                  {p.kw.map((k, j) => <Pop key={k} at={L[PS[i] + 1] + j * 9}>{CHIPS.has(k) ? <Chip name={k} size={64} /> : <Pill text={k} size={38} color={[C.blue, C.cyan, C.violet, C.green, C.rose, C.amber, C.blue][j % 7]} />}</Pop>)}
                </div>
              </Card>
            </Reveal>
          </React.Fragment>
        );
      })}
      <Sfx name="chime" at={L[LAST]} vol={0.4} /><Sfx name="rise" at={L[LAST] - 10} vol={0.2} />
      <Reveal at={L[LAST]} dir="scale" style={{ left: 0, top: 540, width: 1920 }}><div style={{ textAlign: "center" }}><span style={{ display: "inline-block", padding: "26px 70px", borderRadius: 60, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontSize: 62, fontWeight: 900, boxShadow: `0 0 ${24 + 24 * pulse(f, 45)}px ${C.cyan}` }}>BEGINNER ➜ ADVANCED AI DEVELOPER</span></div></Reveal>
    </>
  );
};
