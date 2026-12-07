import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Reveal,
  Sfx,
  StageHeading,
  StepChainScene,
  TryItSceneView,
  V7Props,
  sceneMeta,
} from "../ui";

/** Helper for single-command dark terminal scenes (S17, S19, S20) */
const CmdSplitView: React.FC<
  V7Props & { tag: string; termTitle: string; lines: Array<{ text: string; color: string }>; note: string }
> = ({ idx, dur, speechFrames, tag, termTitle, lines, note }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={tag} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.blue, C.cyan, C.green][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1 }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                  <div style={{ fontFamily: FONT, fontSize: 30, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[0]} dir="right" style={{ flex: 1.1, display: "flex" }}>
          <Card ring={C.blue} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text={termTitle} color={C.blue} solid size={22} />
            <div style={{ background: "#0B1220", border: "2px solid #334155", borderRadius: 18, padding: 28, fontFamily: MONO, fontSize: 27, lineHeight: 1.75 }}>
              {lines.map((ln, i) => (
                <div key={i} style={{ color: ln.color }}>{ln.text}</div>
              ))}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: "#CBD5E1" }}>{note}</div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

const S17: React.FC<V7Props> = (p) => (
  <CmdSplitView
    {...p}
    tag="COMMAND 3 OF 5"
    termTitle="mkdir = Make Directory"
    lines={[
      { text: "$ mkdir AI-Engineer-Course", color: "#34D399" },
      { text: "$ ls", color: "#F8FAFC" },
      { text: "AI-Engineer-Course", color: "#38BDF8" },
    ]}
    note="కొత్త folder తయారు చేయడానికి mkdir + space + folder పేరు!"
  />
);

/** S18: Good folder names */
const S18: React.FC<V7Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="FOLDER NAMING RULES · చక్కటి పేర్లు పెట్టండి"
    cards={[
      { icon: "✨", color: C.blue, sub: "చూడగానే అర్థమయ్యే clear పేర్లు పెట్టండి." },
      { icon: "➖", color: C.amber, sub: "Spaces బదులు hyphens వాడండి (video-07-terminal)." },
      { icon: "🎯", color: C.green, sub: "పేర్లు చిన్నగా ఉంచి, exact spelling తో type చేయండి." },
    ]}
  />
);

const S19: React.FC<V7Props> = (p) => (
  <CmdSplitView
    {...p}
    tag="COMMAND 4 OF 5"
    termTitle="cd = Change Directory"
    lines={[
      { text: "$ cd AI-Engineer-Course", color: "#34D399" },
      { text: "$ pwd", color: "#F8FAFC" },
      { text: "/home/you/AI-Engineer-Course", color: "#38BDF8" },
    ]}
    note="Folder లోపలికి వెళ్లడానికి cd; వెళ్లిన తర్వాత pwd తో check!"
  />
);

const S20: React.FC<V7Props> = (p) => (
  <CmdSplitView
    {...p}
    tag="COMMAND 5 OF 5"
    termTitle="cd .. = Move Up One Folder"
    lines={[
      { text: "$ pwd", color: "#F8FAFC" },
      { text: "/home/you/AI-Engineer-Course/video-07-terminal", color: "#94A3B8" },
      { text: "$ cd ..", color: "#34D399" },
      { text: "$ pwd", color: "#F8FAFC" },
      { text: "/home/you/AI-Engineer-Course", color: "#38BDF8" },
    ]}
    note="cd తర్వాత space ఉంచి .. (రెండు చుక్కలు) కొడితే ఒక folder పైకి వస్తారు."
  />
);

/** S21: The Tab key helps */
const S21: React.FC<V7Props> = (p) => (
  <StepChainScene
    {...p}
    banner="PRO SHORTCUT · Tab Key తో Fast Typing"
    nodes={[
      { icon: "🔤", color: C.blue, sub: "Folder పేరులో మొదటి 2-3 letters మాత్రమే type చేయండి." },
      { icon: "⇥", color: C.amber, sub: "Tab key నొక్కండి — పేరు తనంతట తానుగా complete అవుతుంది!" },
      { icon: "⚡", color: C.green, sub: "Spelling mistakes రావు, సమయం ఆదా అవుతుంది." },
    ]}
  />
);

/** S22, S23, S24: Live Walk-throughs (1), (2), (3) */
const S22: React.FC<V7Props> = (p) => (
  <CmdSplitView
    {...p}
    tag="WALK-THROUGH (1/3)"
    termTitle="Step 1: Check home & make AI-Engineer-Course"
    lines={[
      { text: "$ pwd", color: "#F8FAFC" },
      { text: "/home/you", color: "#38BDF8" },
      { text: "$ mkdir AI-Engineer-Course", color: "#34D399" },
      { text: "$ ls", color: "#F8FAFC" },
      { text: "AI-Engineer-Course", color: "#FBBF24" },
    ]}
    note="Real Linux output (Windows లో C:\\Users\\you\\... కనిపిస్తుంది)."
  />
);

const S23: React.FC<V7Props> = (p) => (
  <CmdSplitView
    {...p}
    tag="WALK-THROUGH (2/3)"
    termTitle="Step 2: Enter course folder & make video-07-terminal"
    lines={[
      { text: "$ cd AI-Engineer-Course", color: "#34D399" },
      { text: "$ pwd", color: "#F8FAFC" },
      { text: "/home/you/AI-Engineer-Course", color: "#38BDF8" },
      { text: "$ mkdir video-07-terminal", color: "#34D399" },
    ]}
    note="ఇప్పుడు మనం AI-Engineer-Course లోపల ఉన్నాం — path పెరిగింది!"
  />
);

const S24: React.FC<V7Props> = (p) => (
  <CmdSplitView
    {...p}
    tag="WALK-THROUGH (3/3)"
    termTitle="Step 3: Go deeper & come back up with cd .."
    lines={[
      { text: "$ cd video-07-terminal", color: "#34D399" },
      { text: "$ pwd", color: "#F8FAFC" },
      { text: "/home/you/AI-Engineer-Course/video-07-terminal", color: "#38BDF8" },
      { text: "$ cd ..", color: "#FBBF24" },
      { text: "$ pwd", color: "#F8FAFC" },
      { text: "/home/you/AI-Engineer-Course", color: "#34D399" },
    ]}
    note="ఎప్పుడైనా pwd కొట్టి మీరు ఎక్కడ ఉన్నారో చూడొచ్చు!"
  />
);

/** S25: Where are we after each command? */
const S25: React.FC<V7Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="MENTAL CHECK · ప్రతి Command తర్వాత మీరు ఎక్కడ ఉంటారు?"
    cards={[
      { icon: "🛠️", color: C.amber, sub: "mkdir తర్వాత కూడా అదే పాత folder లో ఉంటారు." },
      { icon: "➡️", color: C.green, sub: "cd name తర్వాత ఆ కొత్త folder లోపలికి వెళ్తారు." },
      { icon: "⬆️", color: C.blue, sub: "cd .. తర్వాత ఒక folder పైకి తిరిగి వస్తారు." },
    ]}
  />
);

/** S29: Recap: mkdir and cd */
const S29: React.FC<V7Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.blue} bg={C.tintInfoBg} pad={52}>
            <Pill text="KEY TAKEAWAY · MAKE & MOVE" color={C.blue} solid size={26} icon="📂" />
            <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 22, marginTop: 30 }}>
              <Pill text="mkdir name ➔ Make" color={C.blue} solid size={24} />
              <Pill text="cd name ➔ Enter" color={C.green} solid size={24} />
              <Pill text="cd .. ➔ Go Up" color={C.amber} solid size={24} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH4_SCENES: Record<number, React.FC<V7Props>> = {
  17: S17,
  18: S18,
  19: S19,
  20: S20,
  21: S21,
  22: S22,
  23: S23,
  24: S24,
  25: S25,
  26: TryItSceneView,
  27: TryItSceneView,
  28: TryItSceneView,
  29: S29,
};
