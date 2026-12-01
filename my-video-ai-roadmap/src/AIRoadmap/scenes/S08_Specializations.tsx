import React from "react";
import { useCurrentFrame } from "remotion";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Card, Chip, Reveal, Sfx, StageHeading } from "../ui";
import { CVMini, NLPMini, RLMini, RecMini, RoboMini, SpeechMini } from "../viz";

const CARDS = [
  { t: "NLP", te: "నేచురల్ లాంగ్వేజ్ ప్రాసెసింగ్", kw: "Chatbots · Translation · Summarization", chip: "NLP", Mini: NLPMini, c: C.violet },
  { t: "Computer Vision", te: "కంప్యూటర్ విజన్", kw: "Face recognition · Object detection", chip: "OpenCV", chip2: "YOLO", Mini: CVMini, c: C.green },
  { t: "Speech & Audio AI", te: "స్పీచ్ & ఆడియో AI", kw: "Speech-to-text · Text-to-speech", chip: "Whisper", Mini: SpeechMini, c: C.cyan },
  { t: "Robotics", te: "రోబోటిక్స్", kw: "AI + Sensors + Machines", chip: "ROS 2", Mini: RoboMini, c: C.blue },
  { t: "Reinforcement Learning", te: "రీఇన్‌ఫోర్స్‌మెంట్ లెర్నింగ్", kw: "Rewards & feedback", chip: "", Mini: RLMini, c: C.amber },
  { t: "Recommendation Systems", te: "రెకమండేషన్ సిస్టమ్స్", kw: "Products · Movies · Music", chip: "Recommendation Systems", Mini: RecMini, c: C.rose },
];

export const S08: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = lineStarts(SCENES[7].lines, dur);
  return (
    <>
      <StageHeading no="STAGE 6" title="AI Specializations" te="AI స్పెషలైజేషన్స్" accent={C.blue} />
      {CARDS.map((c, i) => {
        const at = L[2 + 2 * i];
        const next = L[4 + 2 * i] ?? L[14];
        return (
          <React.Fragment key={c.t}>
            <Sfx name="pop" at={at} />
            <Reveal at={at} dir="up" style={{ left: 110 + (i % 3) * 580, top: 195 + Math.floor(i / 3) * 330 }}>
              <Card w={540} h={305} pad={14} ring={f >= at && f < next ? c.c : undefined}>
                <div style={{ height: 125, background: C.sky, borderRadius: 16 }}><c.Mini t={Math.max(0, f - at)} /></div>
                <div style={{ fontSize: 32, fontWeight: 800, color: c.c, marginTop: 8 }}>{c.t}</div>
                <div style={{ fontSize: 19, color: C.sub, fontWeight: 600 }}>{c.te}</div>
                <div style={{ fontSize: 20, fontWeight: 700, marginTop: 2 }}>{c.kw}</div>
              </Card>
            </Reveal>
            {c.chip && <Reveal at={at + 12} dir="scale" style={{ left: 110 + (i % 3) * 580 + 524, top: 195 + Math.floor(i / 3) * 330 + 24 }}><div style={{ transform: "translateX(-100%) scale(0.6)", transformOrigin: "right top", display: "flex", gap: 10 }}><Chip name={c.chip} label={c.chip === "Recommendation Systems" ? "Rec. Systems" : undefined} />{c.chip2 && <Chip name={c.chip2} />}</div></Reveal>}
          </React.Fragment>
        );
      })}
      <Sfx name="chime" at={L[14]} vol={0.3} />
    </>
  );
};
