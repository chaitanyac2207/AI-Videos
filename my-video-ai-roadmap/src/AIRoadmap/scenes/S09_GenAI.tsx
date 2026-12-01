import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C, MONO } from "../theme";
import { Arrow, Card, Chip, Pill, Reveal, Sfx, StageHeading, prog } from "../ui";

const Node: React.FC<{ at: number; out?: number; x: number; y: number; w?: number; h?: number; title: string; sub?: string; c?: string; emoji?: string }> = ({ at, out, x, y, w = 200, h = 120, title, sub, c = C.blue, emoji }) => (
  <Reveal at={at} out={out} dir="scale" style={{ left: x, top: y }}>
    <div style={{ width: w, height: h, borderRadius: 24, background: "#fff", border: `4px solid ${c}`, boxShadow: `0 12px 30px ${c}33`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      {emoji && <div style={{ fontSize: 38 }}>{emoji}</div>}
      <div style={{ fontSize: 28, fontWeight: 800, color: c }}>{title}</div>
      {sub && <div style={{ fontSize: 20, fontWeight: 600, color: C.sub }}>{sub}</div>}
    </div>
  </Reveal>
);

export const S09: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[8].lines, dur);
  const toks = ["Large", "Language", "Models", "learn"];
  const prompt = "Explain RAG in simple words";
  return (
    <>
      <StageHeading no="STAGE 7" title="Generative AI & LLMs" te="జనరేటివ్ AI & LLMs" accent={C.cyan} />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      {/* ---------- P1: tokens → embeddings → attention (L1–L4) ---------- */}
      {toks.map((t, i) => <Node key={t} at={L[1] + i * 8} out={L[4] - 4} x={120 + i * 245} y={230} w={215} h={90} title={t} c={C.blue} />)}
      {toks.map((_, i) => <Reveal key={i} at={L[2]} out={L[4] - 4} dir="up" style={{ left: 150 + i * 245, top: 400 }}><div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.cyan, lineHeight: 1.35, background: "#fff", padding: "10px 16px", borderRadius: 14, border: `3px solid ${C.cyan}` }}>[{(0.12 + i * 0.21).toFixed(2)}<br />{(0.8 - i * 0.17).toFixed(2)}<br />{(0.33 + i * 0.1).toFixed(2)}]</div></Reveal>)}
      <Reveal at={L[2] + 12} out={L[4] - 4} dir="none" style={{ left: 0, top: 0 }}>
        <svg width={1200} height={900}>{[[0, 1], [1, 2], [2, 3], [0, 3]].map(([a, b], i) => <path key={i} d={`M${227 + a * 245} 565 Q${(227 + a * 245 + 227 + b * 245) / 2} ${690 + Math.abs(b - a) * 40} ${227 + b * 245} 565`} stroke={C.violet} strokeWidth={5} fill="none" opacity={0.3 + 0.6 * prog(f, L[2] + 20 + i * 8, L[2] + 36 + i * 8)} />)}</svg>
      </Reveal>
      <Reveal at={L[2] + 24} out={L[4] - 4} dir="up" style={{ left: 120, top: 780 }}><div style={{ display: "flex", gap: 14 }}><Pill text="Tokens" color={C.blue} /><Pill text="Embeddings" color={C.cyan} /><Pill text="Attention" color={C.violet} /></div></Reveal>
      <Reveal at={L[3]} out={L[4] - 4} dir="left" style={{ left: 560, top: 780 }}><div style={{ display: "flex", gap: 14, alignItems: "center" }}><Pill text="Train on data" color={C.green} solid /><span style={{ fontSize: 34, fontWeight: 800 }}>→</span><Pill text="Use / Inference" color={C.amber} solid /></div></Reveal>
      {/* ---------- P2: prompt → API → model (L4–L7) ---------- */}
      <Reveal at={L[4]} out={L[7] - 4} dir="right" style={{ left: 120, top: 230 }}><Card w={560} h={130} pad={22} ring={C.blue}><div style={{ fontSize: 22, fontWeight: 800, color: C.sub }}>PROMPT</div><div style={{ fontFamily: MONO, fontSize: 30, marginTop: 8 }}>{prompt.slice(0, Math.floor(prog(f, L[4] + 6, L[4] + 50) * prompt.length))}<span style={{ color: C.cyan }}>▍</span></div></Card></Reveal>
      <Node at={L[5]} out={L[7] - 4} x={120} y={470} w={260} h={120} title="OpenAI API" emoji="☁️" c={C.green} />
      <Node at={L[5] + 8} out={L[7] - 4} x={120} y={640} w={260} h={120} title="Google API" emoji="☁️" c={C.blue} />
      <Node at={L[5]} out={L[7] - 4} x={560} y={560} w={260} h={150} title="LLM" sub="Large Language Model" emoji="🧠" c={C.violet} />
      <Node at={L[6]} out={L[7] - 4} x={900} y={560} w={260} h={150} title="Open-source" sub="via Hugging Face" emoji="🤗" c={C.amber} />
      <Arrow x1={400} y1={530} x2={555} y2={610} at={L[5] + 14} out={L[7] - 4} /><Arrow x1={400} y1={700} x2={555} y2={660} at={L[5] + 20} out={L[7] - 4} />
      {/* ---------- P3: vector DB + RAG (L7–L10) ---------- */}
      {["FAISS", "Chroma", "Pinecone", "Weaviate"].map((n, i) => <Reveal key={n} at={L[7] + i * 8} out={L[10] - 4} dir="up" dist={26} style={{ left: 120 + (i % 2) * 330, top: 230 + Math.floor(i / 2) * 100 }}><Chip name={n} size={50} /></Reveal>)}
      <Node at={L[8]} out={L[10] - 4} x={120} y={470} title="Documents" emoji="📄" c={C.blue} />
      <Node at={L[8] + 8} out={L[10] - 4} x={420} y={470} title="Embeddings" emoji="🔢" c={C.cyan} />
      <Node at={L[8] + 16} out={L[10] - 4} x={720} y={470} title="Vector DB" emoji="🗄️" c={C.violet} />
      <Node at={L[9]} out={L[10] - 4} x={720} y={690} title="Retriever" emoji="🔎" c={C.amber} />
      <Node at={L[9] + 8} out={L[10] - 4} x={420} y={690} title="LLM" emoji="🧠" c={C.rose} />
      <Node at={L[9] + 16} out={L[10] - 4} x={120} y={690} title="Answer" emoji="💬" c={C.green} />
      <Arrow x1={325} y1={530} x2={415} y2={530} at={L[8] + 10} out={L[10] - 4} /><Arrow x1={625} y1={530} x2={715} y2={530} at={L[8] + 18} out={L[10] - 4} />
      <Arrow x1={820} y1={595} x2={820} y2={685} at={L[9] + 4} out={L[10] - 4} /><Arrow x1={715} y1={750} x2={625} y2={750} at={L[9] + 12} out={L[10] - 4} /><Arrow x1={415} y1={750} x2={325} y2={750} at={L[9] + 20} out={L[10] - 4} />
      {/* ---------- P4: fine-tuning, frameworks, multimodal (L10–L13) ---------- */}
      <Node at={L[10]} out={L[13] - 4} x={120} y={260} w={320} h={150} title="Base LLM" emoji="🧠" c={C.violet} />
      <Node at={L[10] + 14} out={L[13] - 4} x={560} y={290} w={260} h={90} title="LoRA adapter" c={C.rose} />
      <Node at={L[10] + 24} out={L[13] - 4} x={560} y={410} w={260} h={80} title="QLoRA (4-bit)" c={C.amber} />
      <Arrow x1={560} y1={335} x2={445} y2={335} at={L[10] + 20} out={L[13] - 4} color={C.rose} />
      <Reveal at={L[11]} out={L[13] - 4} dir="up" style={{ left: 120, top: 560 }}><div style={{ display: "flex", gap: 24 }}><Chip name="LangChain" size={58} glow /><Chip name="LlamaIndex" size={58} glow /></div></Reveal>
      {["Text 📝", "Image 🖼️", "Audio 🎧", "Video 🎬"].map((n, i) => <Node key={n} at={L[12] + i * 7} out={L[13] - 4} x={120 + i * 260} y={690} w={230} h={100} title={n} c={[C.blue, C.cyan, C.violet, C.rose][i]} />)}
      {/* ---------- P5: projects (L13) ---------- */}
      {["PDF Chatbot", "AI Assistant", "Document Q&A"].map((n, i) => <Node key={n} at={L[13] + i * 10} x={120 + i * 360} y={330} w={330} h={200} title={n} emoji={["📄", "🤖", "❓"][i]} c={[C.blue, C.cyan, C.green][i]} />)}
      {/* ---------- right column: tech chips accumulate ---------- */}
      {([["LLMs", L[1]], ["Transformers", L[2]], ["Embeddings", L[2] + 10], ["OpenAI API", L[5]], ["Gemini API", L[5] + 8], ["Hugging Face", L[6]], ["Vector Databases", L[7]], ["RAG", L[8]], ["Fine-Tuning", L[10]], ["LangChain", L[11]], ["LlamaIndex", L[11] + 8]] as [string, number][]).map(([n, at], i) => (
        <Reveal key={n} at={at} dir="left" style={{ left: 1290 + (i % 2) * 300, top: 205 + Math.floor(i / 2) * 105 }}><div style={{ transform: "scale(0.8)", transformOrigin: "left top" }}><Chip name={n} /></div></Reveal>
      ))}
      <Sfx name="pop" at={L[1]} /><Sfx name="pop" at={L[4]} /><Sfx name="pop" at={L[5]} /><Sfx name="pop" at={L[7]} /><Sfx name="rise" at={L[8]} vol={0.25} /><Sfx name="pop" at={L[10]} /><Sfx name="pop" at={L[12]} /><Sfx name="chime" at={L[13]} vol={0.3} />
    </>
  );
};
