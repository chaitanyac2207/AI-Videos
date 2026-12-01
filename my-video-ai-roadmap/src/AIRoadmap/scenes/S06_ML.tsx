import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { RLViz, SupViz, UnsupViz } from "../viz";

const PANELS = [
  { t: "Supervised", te: "సూపర్వైజ్డ్ లెర్నింగ్", sub: "Learns from labeled answers", Viz: SupViz, c: C.blue },
  { t: "Unsupervised", te: "అన్‌సూపర్వైజ్డ్ లెర్నింగ్", sub: "Finds hidden groups", Viz: UnsupViz, c: C.violet },
  { t: "Reinforcement", te: "రీఇన్‌ఫోర్స్‌మెంట్ లెర్నింగ్", sub: "Learns by reward & penalty", Viz: RLViz, c: C.green },
];
const SUP = ["Linear Regression", "Logistic Regression", "Decision Trees", "Random Forest", "SVM", "K-Nearest Neighbors"];
const UNS = ["K-Means", "Hierarchical Clustering", "DBSCAN", "PCA"];
const MET = ["Accuracy", "Precision", "Recall", "F1-score", "Overfitting", "Underfitting", "Cross-validation"];

export const S06: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[5].lines, dur);
  const at = [L[2], L[5], L[8]];
  const end = [L[5], L[8], L[10]];
  return (
    <>
      <StageHeading no="STAGE 4" title="Machine Learning" te="మెషిన్ లెర్నింగ్" accent={C.cyan} />
      {PANELS.map((p, i) => (
        <React.Fragment key={p.t}>
          <Sfx name="pop" at={at[i]} />
          <Reveal at={at[i]} dir="up" style={{ left: 110 + i * 580, top: 195 }}>
            <Card w={540} h={430} pad={16} ring={f >= at[i] && f < end[i] ? p.c : undefined}>
              <div style={{ fontSize: 38, fontWeight: 800, color: p.c }}>{i + 1}. {p.t}</div>
              <div style={{ fontSize: 22, fontWeight: 600, color: C.sub, marginBottom: 6 }}>{p.te}</div>
              <div style={{ height: 270, background: C.sky, borderRadius: 18 }}><p.Viz t={Math.max(0, f - at[i])} /></div>
              <div style={{ fontSize: 24, fontWeight: 700, marginTop: 10, color: C.ink }}>{p.sub}</div>
            </Card>
          </Reveal>
        </React.Fragment>
      ))}
      {/* bottom strip – changes with the narration */}
      {SUP.map((k, i) => <Reveal key={k} at={L[4] + i * 8} out={L[5] - 4} dir="up" dist={26} style={{ left: 110 + (i % 3) * 330, top: 690 + Math.floor(i / 3) * 78 }}><Pill text={k} size={28} color={C.blue} /></Reveal>)}
      {UNS.map((k, i) => <Reveal key={k} at={L[7] + i * 8} out={L[8] - 4} dir="up" dist={26} style={{ left: 110 + (i % 2) * 520, top: 690 + Math.floor(i / 2) * 78 }}><Pill text={k} size={28} color={C.violet} /></Reveal>)}
      <Reveal at={L[9]} out={L[10] - 4} dir="up" style={{ left: 110, top: 700 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 26, fontSize: 40, fontWeight: 800 }}><Pill text="Agent" solid color={C.green} size={34} />→<Pill text="Action" solid color={C.blue} size={34} />→<Pill text="Reward / Penalty" solid color={C.amber} size={34} /><span style={{ color: C.sub }}>↺</span></div>
      </Reveal>
      {MET.map((k, i) => <Reveal key={k} at={L[11] + i * 7} out={L[12] - 4} dir="up" dist={26} style={{ left: 110 + (i % 4) * 400, top: 690 + Math.floor(i / 4) * 78 }}><Pill text={k} size={28} color={[C.blue, C.cyan, C.violet, C.green, C.rose, C.amber, C.blue][i]} /></Reveal>)}
      <Reveal at={L[10]} out={L[12] - 4} dir="scale" style={{ left: 1500, top: 690 }}>
        <svg width={300} height={150}>{[[0, 0, "TP", C.green], [1, 0, "FP", C.rose], [0, 1, "FN", C.rose], [1, 1, "TN", C.green]].map(([x, y, t, c]) => <g key={`${x}${y}`}><rect x={(x as number) * 140 + 10} y={(y as number) * 70 + 5} width={130} height={64} rx={12} fill={`${c}22`} stroke={c as string} strokeWidth={4} /><text x={(x as number) * 140 + 75} y={(y as number) * 70 + 47} textAnchor="middle" fontSize={30} fontWeight={800} fill={c as string}>{t as string}</text></g>)}</svg>
      </Reveal>
      <Reveal at={L[12]} out={L[14] - 4} dir="right" style={{ left: 110, top: 690 }}><Chip name="Scikit-learn" size={74} glow /></Reveal>
      <Reveal at={L[13]} out={L[14] - 4} dir="right" style={{ left: 640, top: 705 }}><div style={{ display: "flex", gap: 22 }}><Chip name="XGBoost" size={60} /><Chip name="LightGBM" size={60} /></div></Reveal>
      {["House Price Prediction", "Spam Detection", "Customer Churn Prediction"].map((k, i) => (
        <Reveal key={k} at={L[14] + i * 10} dir="up" style={{ left: 110 + i * 580, top: 700 }}><Card w={540} h={120} style={{ display: "flex", alignItems: "center", gap: 18 }}><div style={{ fontSize: 46 }}>{["🏠", "✉️", "📉"][i]}</div><div style={{ fontSize: 32, fontWeight: 800, boxShadow: "none" }}>{k}</div></Card></Reveal>
      ))}
      <Sfx name="chime" at={L[12]} vol={0.3} /><Sfx name="pop" at={L[4]} vol={0.3} /><Sfx name="pop" at={L[7]} vol={0.3} /><Sfx name="pop" at={L[11]} vol={0.3} /><Sfx name="click" at={L[14]} />
    </>
  );
};
