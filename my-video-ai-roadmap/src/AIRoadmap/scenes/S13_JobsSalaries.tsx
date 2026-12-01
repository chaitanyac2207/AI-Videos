import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Pill, Reveal, Sfx, StageHeading, easeOut, prog } from "../ui";

const JOBS = [
  { t: "AI Engineer", d: "Builds intelligent applications", e: "🤖", c: C.blue },
  { t: "ML Engineer", d: "Trains & improves ML models", e: "⚙️", c: C.cyan },
  { t: "Generative AI Engineer", d: "Builds apps with LLMs", e: "✨", c: C.violet },
  { t: "Data Scientist", d: "Analyzes data, predictive models", e: "📈", c: C.green },
  { t: "NLP Engineer", d: "Language-processing systems", e: "💬", c: C.rose },
  { t: "Computer Vision Engineer", d: "Image & video understanding", e: "👁️", c: C.amber },
  { t: "MLOps Engineer", d: "Deployment & monitoring", e: "🚀", c: C.blue },
  { t: "Robotics Engineer", d: "Works with intelligent machines", e: "🦾", c: C.cyan },
];
const SAL = [
  { t: "AI Engineer", lo: 4, hi: 12, line: 12 }, { t: "ML Engineer", lo: 4, hi: 12, line: 12 }, { t: "Generative AI Engineer", lo: 5, hi: 12, line: 14 },
  { t: "Data Scientist", lo: 4, hi: 12, line: 13 }, { t: "MLOps Engineer", lo: 5, hi: 15, line: 15 }, { t: "NLP Engineer", lo: 4, hi: 10, line: 16 }, { t: "Computer Vision Engineer", lo: 4, hi: 10, line: 16 },
];

export const S13: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[12].lines, dur);
  return (
    <>
      {/* Phase 1 — roles */}
      <Reveal at={0} out={L[11] - 4} dir="none" style={{ left: 0, top: 0 }}><div style={{ position: "relative", width: 1920 }}><StageHeading title="Career Opportunities" te="AI కెరీర్ అవకాశాలు" accent={C.blue} no="JOBS" /></div></Reveal>
      {JOBS.map((j, i) => (
        <React.Fragment key={j.t}>
          <Sfx name="pop" at={L[2 + i]} vol={0.35} />
          <Reveal at={L[2 + i]} out={L[11] - 4} dir="up" style={{ left: 110 + (i % 4) * 430, top: 210 + Math.floor(i / 4) * 290 }}>
            <Card w={400} h={260} ring={f >= L[2 + i] && f < L[3 + i] ? j.c : undefined}>
              <div style={{ width: 84, height: 84, borderRadius: 24, background: `${j.c}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50 }}>{j.e}</div>
              <div style={{ fontSize: 33, fontWeight: 800, marginTop: 14, lineHeight: 1.1 }}>{j.t}</div>
              <div style={{ fontSize: 22, fontWeight: 600, color: C.sub, marginTop: 8 }}>{j.d}</div>
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      {["AI Research Engineer", "Data Engineer", "AI Product Engineer"].map((k, i) => <Reveal key={k} at={L[10] + i * 8} out={L[11] - 4} dir="up" dist={24} style={{ left: 110 + i * 460, top: 805 }}><Pill text={`+ ${k}`} size={30} color={C.violet} /></Reveal>)}
      {/* Phase 2 — salaries */}
      <Reveal at={L[11]} dir="none" style={{ left: 0, top: 0 }}><div style={{ position: "relative", width: 1920 }}><StageHeading title="Fresher Salaries — India" te="ఇండియాలో fresher జీతాలు (approx.)" accent={C.green} no="₹ LPA" /></div></Reveal>
      <Sfx name="whoosh" at={L[11]} vol={0.3} />
      <Reveal at={L[11] + 4} dir="up" style={{ left: 110, top: 200 }}>
        <Card w={1700} h={640} pad={0}>
          <div style={{ display: "flex", height: 64, alignItems: "center", background: C.mist, borderRadius: "28px 28px 0 0", fontSize: 26, fontWeight: 800, color: C.sub }}>
            <div style={{ width: 520, paddingLeft: 36 }}>Job role</div><div style={{ width: 760, position: "relative", height: 30 }}>{[0, 5, 10, 15].map((v) => <span key={v} style={{ position: "absolute", left: (v / 15) * 700 - 8, top: 0, whiteSpace: "nowrap" }}>{v}{v === 15 ? " LPA" : ""}</span>)}</div><div style={{ paddingLeft: 10 }}>Approx. fresher salary</div>
          </div>
          {SAL.map((r, i) => {
            const at = L[r.line];
            const p = easeOut(prog(f, at, at + 36));
            const hot = f >= at && f < at + 70;
            return (
              <div key={r.t} style={{ display: "flex", height: 76, alignItems: "center", opacity: p > 0 ? 1 : 0.18, background: hot ? `${C.blue}0F` : "transparent" }}>
                <div style={{ width: 520, paddingLeft: 36, fontSize: 32, fontWeight: 800 }}>{r.t}</div>
                <div style={{ width: 760, position: "relative", height: 34 }}>
                  <div style={{ position: "absolute", left: (r.lo / 15) * 700 * p, width: ((r.hi - r.lo) / 15) * 700 * p, height: 34, borderRadius: 17, background: `linear-gradient(90deg, ${C.cyan}, ${C.blue})`, boxShadow: hot ? `0 0 18px ${C.cyan}` : "none" }} />
                </div>
                <div style={{ fontSize: 34, fontWeight: 900, color: C.blue }}>₹{Math.round(r.lo * p)}–{Math.round(r.hi * p)} LPA</div>
              </div>
            );
          })}
        </Card>
      </Reveal>
      {[12, 13, 14, 15, 16].map((n) => <Sfx key={n} name="click" at={L[n] + 4} vol={0.3} />)}
      <Reveal at={L[17]} dir="up" style={{ left: 1250, top: 78 }}><Pill text="Experience + projects ↗ higher" size={28} solid color={C.green} /></Reveal>
      <Reveal at={L[11] + 10} dir="none" style={{ left: 110, top: 862 }}><div style={{ fontSize: 22, fontWeight: 600, color: C.sub, maxWidth: 1100, lineHeight: 1.3 }}>Illustrative Indian entry-level ranges, not verified salary guarantees. Actual offers vary considerably.</div></Reveal>
    </>
  );
};
