import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { CNNViz, DigitViz, NeuralNet, RNNViz, TransViz } from "../viz";

const CONCEPTS = ["Artificial neurons", "Layers", "Activation functions", "Loss functions", "Forward propagation", "Backpropagation", "Gradient descent"];

export const S07: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[6].lines, dur);
  const span = L[3] - L[2];
  const back = f > L[2] + span * 0.55;
  const side = (at: number, out: number | undefined, title: string, te: string, use: string, c: string) => (
    <Reveal at={at} out={out} dir="left" style={{ left: 1180, top: 330 }}>
      <Card w={630} h={300} ring={c}><div style={{ fontSize: 56, fontWeight: 900, color: c }}>{title}</div><div style={{ fontSize: 24, color: C.sub, fontWeight: 600 }}>{te}</div><div style={{ marginTop: 20 }}><Pill text={use} size={32} solid color={c} /></div></Card>
    </Reveal>
  );
  return (
    <>
      <StageHeading no="STAGE 5" title="Deep Learning" te="డీప్ లెర్నింగ్" accent={C.violet} />
      {/* neural net */}
      <Reveal at={L[0] + 6} out={L[4] - 4} dir="scale" style={{ left: 110, top: 200 }}>
        <Card w={1020} h={630} pad={10}>
          <div style={{ marginTop: 20 }}><NeuralNet w={1000} h={500} layers={[4, 6, 6, 3]} t={f} dir={back ? -1 : 1} color={back ? C.violet : C.blue} r={20} /></div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "0 40px", fontSize: 28, fontWeight: 800, color: C.sub }}><span>Input</span><span>Hidden layers</span><span>Output</span></div>
        </Card>
      </Reveal>
      {CONCEPTS.map((k, i) => <Reveal key={k} at={L[2] + (span * i) / 8} out={L[4] - 4} dir="left" dist={30} style={{ left: 1190, top: 215 + i * 84 }}><Pill text={k} size={30} color={i === 5 ? C.violet : C.blue} solid={i === 5 && back} /></Reveal>)}
      <Reveal at={L[2] + span * 0.55} out={L[4] - 4} dir="up" style={{ left: 1190, top: 815 }}><div style={{ fontSize: 28, fontWeight: 800, color: C.violet }}>◀ backprop: errors flow backwards</div></Reveal>
      {/* architectures */}
      <Reveal at={L[4]} out={L[5] - 4} dir="right" style={{ left: 110, top: 230 }}><Card w={1020} h={600}><CNNViz t={Math.max(0, f - L[4])} /></Card></Reveal>
      <Reveal at={L[5]} out={L[6] - 4} dir="right" style={{ left: 110, top: 230 }}><Card w={1020} h={600}><RNNViz t={Math.max(0, f - L[5])} /></Card></Reveal>
      <Reveal at={L[6]} out={L[7] - 4} dir="right" style={{ left: 110, top: 230 }}><Card w={1020} h={600}><TransViz t={Math.max(0, f - L[6])} /></Card></Reveal>
      {side(L[4], L[5] - 4, "CNN", "కన్వల్యూషనల్ నెట్‌వర్క్స్", "Images", C.cyan)}
      {side(L[5], L[6] - 4, "RNN · LSTM", "సీక్వెన్షియల్ డేటా", "Sequences", C.green)}
      {side(L[6], L[7] - 4, "Transformers", "ఆధునిక AI కి గుండె", "Language Models", C.violet)}
      {/* frameworks */}
      <Reveal at={L[7]} out={L[9] - 4} dir="up" style={{ left: 330, top: 350 }}><Chip name="PyTorch" size={110} glow /></Reveal>
      <Reveal at={L[8]} out={L[9] - 4} dir="up" style={{ left: 330, top: 560 }}><div style={{ display: "flex", gap: 40 }}><Chip name="TensorFlow" size={90} /><Chip name="Keras" size={90} /></div></Reveal>
      {/* projects */}
      <Reveal at={L[9]} dir="up" style={{ left: 130, top: 240 }}><Card w={820} h={560}><div style={{ fontSize: 34, fontWeight: 800, marginBottom: 10 }}>Handwritten Digit Recognition</div><div style={{ height: 430 }}><DigitViz t={Math.max(0, f - L[9])} /></div></Card></Reveal>
      <Reveal at={L[9] + 14} dir="up" style={{ left: 1010, top: 240 }}><Card w={800} h={560}><div style={{ fontSize: 34, fontWeight: 800, marginBottom: 14 }}>Image Classification</div>
        <div style={{ display: "flex", gap: 20 }}>{[["🐱", "cat 96%", C.green], ["🚗", "car 91%", C.blue], ["🌸", "flower 88%", C.violet]].map(([e, t, c]) => <div key={t as string} style={{ flex: 1, textAlign: "center" }}><div style={{ fontSize: 120, background: C.sky, borderRadius: 24, padding: "30px 0" }}>{e}</div><div style={{ marginTop: 14 }}><Pill text={t as string} color={c as string} size={26} solid /></div></div>)}</div></Card></Reveal>
      <Sfx name="whoosh" at={L[4]} vol={0.3} /><Sfx name="whoosh" at={L[5]} vol={0.3} /><Sfx name="whoosh" at={L[6]} vol={0.3} /><Sfx name="pop" at={L[7]} /><Sfx name="pop" at={L[8]} /><Sfx name="click" at={L[9]} /><Sfx name="pop" at={L[2] + span * 0.55} vol={0.3} />
    </>
  );
};
