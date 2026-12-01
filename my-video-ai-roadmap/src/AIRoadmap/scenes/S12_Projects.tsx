import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Arrow, Card, Pill, Reveal, Sfx, StageHeading, pulse } from "../ui";

const COLS = [
  { t: "Beginner", c: C.green, at: 2, items: ["House price prediction", "Spam detection", "Data analysis"] },
  { t: "Intermediate", c: C.amber, at: 3, items: ["Image classification", "Sentiment analysis", "Recommendation systems"] },
  { t: "Advanced", c: C.rose, at: 4, items: ["AI resume analyzer", "RAG chatbot", "AI voice assistant", "Multi-agent research assistant"] },
];
const STEPS = ["Problem", "Build", "Evaluate", "Interface", "Deploy"];
const PREP = ["Python", "SQL", "DSA", "ML concepts", "Deep Learning", "LLMs", "Explain projects"];

export const S12: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[11].lines, dur);
  return (
    <>
      <StageHeading title="Projects & Job Preparation" te="ప్రాజెక్ట్స్ & జాబ్ ప్రిపరేషన్" accent={C.cyan} no="BUILD" />
      <Sfx name="whoosh" at={L[1]} vol={0.3} />
      {COLS.map((c, ci) => (
        <React.Fragment key={c.t}>
          <Sfx name="pop" at={L[c.at]} />
          <Reveal at={L[c.at]} out={L[5] - 4} dir="up" style={{ left: 110 + ci * 580, top: 220 }}>
            <Card w={540} h={620} ring={c.c}>
              <Pill text={c.t} solid color={c.c} size={34} />
              {c.items.map((it, i) => <Reveal key={it} at={L[c.at] + 10 + i * 8} dir="left" dist={30} style={{ position: "relative" as const, marginTop: 24 }}><div style={{ padding: "20px 22px", borderRadius: 20, background: `${c.c}14`, border: `2px solid ${c.c}55`, fontSize: 31, fontWeight: 700 }}>▸ {it}</div></Reveal>)}
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      {/* steps */}
      {STEPS.map((s, i) => (
        <React.Fragment key={s}>
          <Reveal at={L[5] + i * 10} out={L[6] - 4} dir="up" style={{ left: 120 + i * 350, top: 380 }}><Card w={290} h={190} style={{ textAlign: "center" }} ring={C.blue}><div style={{ fontSize: 60 }}>{["🧩", "🛠️", "📊", "🖥️", "🚀"][i]}</div><div style={{ fontSize: 36, fontWeight: 800, marginTop: 6 }}>{i + 1}. {s}</div></Card></Reveal>
          {i < 4 && <Arrow x1={415 + i * 350} y1={475} x2={465 + i * 350} y2={475} at={L[5] + i * 10 + 8} out={L[6] - 4} />}
        </React.Fragment>
      ))}
      {/* GitHub */}
      <Reveal at={L[6]} out={L[9] - 4} dir="right" style={{ left: 110, top: 220 }}>
        <Card w={760} h={620} ring={C.ink}>
          <div style={{ fontSize: 40, fontWeight: 800 }}>🐙 my-ai-project</div>
          {["README.md — documentation", "app.py", "model/", "requirements.txt", "Dockerfile"].map((r, i) => <Reveal key={r} at={L[6] + 10 + i * 8} dir="left" dist={30} style={{ position: "relative" as const, marginTop: 18 }}><div style={{ padding: "16px 20px", borderRadius: 14, background: C.sky, fontSize: 30, fontWeight: 700 }}>📄 {r}</div></Reveal>)}
          <div style={{ position: "absolute", right: 28, bottom: 24 }}><Pill text="⭐ 128 stars" color={C.amber} size={28} /></div>
        </Card>
      </Reveal>
      {PREP.map((p, i) => <Reveal key={p} at={L[7] + i * 8} out={L[8] - 4} dir="up" dist={26} style={{ left: 940 + (i % 2) * 450, top: 240 + Math.floor(i / 2) * 120 }}><Pill text={p} size={34} color={[C.blue, C.cyan, C.violet, C.green, C.rose, C.amber, C.blue][i]} solid={i === 6} /></Reveal>)}
      {/* resume + interview */}
      <Reveal at={L[8]} out={L[9] - 4} dir="left" style={{ left: 960, top: 220 }}>
        <Card w={420} h={560} ring={C.blue}><div style={{ fontSize: 34, fontWeight: 800 }}>📃 Resume</div>{[300, 230, 330, 260, 310, 200].map((w, i) => <div key={i} style={{ height: 16, width: w, background: i === 0 ? C.blue : C.line, borderRadius: 8, marginTop: 26 }} />)}</Card>
      </Reveal>
      <Reveal at={L[8] + 12} out={L[9] - 4} dir="left" style={{ left: 1420, top: 260 }}><Card w={390} h={150}><div style={{ fontSize: 28, fontWeight: 800 }}>💬 “Explain your project.”</div></Card></Reveal>
      <Reveal at={L[8] + 24} out={L[9] - 4} dir="left" style={{ left: 1420, top: 440 }}><Card w={390} h={150} ring={C.green}><div style={{ fontSize: 28, fontWeight: 800 }}>🗣️ Communication skills</div></Card></Reveal>
      {/* apply */}
      <Reveal at={L[9]} dir="scale" style={{ left: 560, top: 360 }}>
        <div style={{ padding: "34px 80px", borderRadius: 70, background: `linear-gradient(135deg, ${C.blue}, ${C.cyan})`, color: "#fff", fontSize: 84, fontWeight: 900, boxShadow: `0 0 ${20 + 40 * pulse(f, 40)}px ${C.cyan}` }}>APPLY NOW 🚀</div>
      </Reveal>
      <Reveal at={L[9] + 14} dir="up" style={{ left: 480, top: 580 }}><div style={{ display: "flex", gap: 24 }}><Pill text="Internships" size={38} color={C.blue} /><Pill text="Fresher roles" size={38} color={C.cyan} /></div></Reveal>
      <Sfx name="chime" at={L[9]} vol={0.4} /><Sfx name="pop" at={L[5]} /><Sfx name="pop" at={L[6]} /><Sfx name="pop" at={L[7]} /><Sfx name="pop" at={L[8]} />
    </>
  );
};
