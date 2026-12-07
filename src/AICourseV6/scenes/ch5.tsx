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
  V6Props,
  sceneMeta,
} from "../ui";

/** S31: Open the Extensions view */
const S31: React.FC<V6Props> = (p) => (
  <StepChainScene
    {...p}
    banner="EXTENSIONS VIEW · Python Extension వెతకండి"
    nodes={[
      { icon: "⌨️", color: C.blue, sub: "Windows: Ctrl+Shift+X  |  Mac: Shift+Cmd+X" },
      { icon: "🧩", color: C.cyan, sub: "Left side లో Extensions panel open అవుతుంది." },
      { icon: "🔍", color: C.green, sub: "Search box లో Python అని type చేయండి." },
    ]}
  />
);

/** S32: Choose the right extension — Microsoft Publisher Mockup */
const S32: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.95, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.blue, C.green, C.cyan][k];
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

        <Reveal at={L[1]} dir="right" style={{ flex: 1.1, display: "flex" }}>
          <Card ring={C.blue} pad={34} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="VERIFIED MARKETPLACE RESULT" color={C.blue} solid size={22} icon="🧩" />
            <div style={{ background: C.surface, border: `2.5px solid ${C.blue}`, borderRadius: 20, padding: 28, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                <div style={{ width: 76, height: 76, borderRadius: 18, background: C.tintInfoBg, border: `2px solid ${C.blue}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 }}>
                  🐍
                </div>
                <div>
                  <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.ink }}>Python</div>
                  <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 800, color: C.green, marginTop: 4 }}>
                    ✓ Microsoft (Verified Publisher)
                  </div>
                </div>
              </div>
              <Pill text="Install" color={C.blue} solid size={24} />
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.sub }}>
              Publisher పేరు <span style={{ color: C.blue, fontWeight: 900 }}>Microsoft</span> అని నిర్ధారించుకుని Install నొక్కండి!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S33: Be careful with extensions */
const S33: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="EXTENSION SAFETY · నమ్మకమైనవి మాత్రమే వేయండి"
    cards={[
      { icon: "⚡", color: C.rose, sub: "Extensions మీ computer లో code run చేయగలవు." },
      { icon: "🛡️", color: C.blue, sub: "బాగా తెలిసిన, official extensions మాత్రమే వాడండి." },
      { icon: "🔢", color: C.green, sub: "Publisher పేరు మరియు install count తప్పకుండా చూడండి." },
    ]}
  />
);

/** S34: What you get */
const S34: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WHAT THE PYTHON EXTENSION ADDS"
    cards={[
      { icon: "🎨", color: C.blue, sub: "Code కి రంగులు, autocomplete hints ఇస్తుంది." },
      { icon: "▶️", color: C.green, sub: "ఒక్క click తో file నడిపే Run Python File button." },
      { icon: "🐞", color: C.violet, sub: "Python Debugger extension కూడా దీనితోనే వస్తుంది." },
    ]}
  />
);

/** S35: Choose your Python — Command Palette Select Interpreter */
const S35: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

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

        <Reveal at={L[1]} dir="right" style={{ flex: 1.1, display: "flex" }}>
          <Card ring={C.blue} bg="#0F172A" pad={28} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="COMMAND PALETTE (Ctrl+Shift+P)" color={C.cyan} solid size={21} />
            <div style={{ background: "#1E293B", border: `2px solid ${C.cyan}`, borderRadius: 14, padding: "14px 20px", fontFamily: MONO, fontSize: 25, color: "#F8FAFC" }}>
              &gt; Python: Select Interpreter
            </div>
            <div style={{ background: "#0B1220", border: "1.5px solid #334155", borderRadius: 14, padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ background: C.blue, borderRadius: 10, padding: "12px 18px", fontFamily: MONO, fontSize: 24, fontWeight: 900, color: "#FFFFFF" }}>
                ★ Python 3.14.x (Recommended)
              </div>
              <div style={{ padding: "10px 18px", fontFamily: MONO, fontSize: 22, color: "#94A3B8" }}>
                Python 3.13.x (Also works)
              </div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: "#CBD5E1" }}>
              List ఖాళీగా ఉంటే VS Code ని close చేసి మళ్లీ open చేయాలి (తర్వాత చూస్తాం).
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S36: The status bar shows your choice */
const S36: React.FC<V6Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="STATUS BAR · మీరు ఎంచుకున్న Python కింద కనిపిస్తుంది"
    cards={[
      { icon: "📍", color: C.blue, sub: "Status Bar లో మీరు ఎంచుకున్న Python version కనిపిస్తుంది." },
      { icon: "📁", color: C.cyan, sub: "తర్వాత ప్రతి project కి వేరే virtual environment చేస్తాం." },
      { icon: "🔁", color: C.green, sub: "అప్పుడు ఆ project environment ని ఎంచుకుంటే సరిపోతుంది." },
    ]}
  />
);

/** S39: Recap: the extension */
const S39: React.FC<V6Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.blue} bg={C.tintInfoBg} pad={52}>
            <Pill text="KEY TAKEAWAY · PYTHON EXTENSION" color={C.blue} solid size={26} icon="🧩" />
            <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
              <Pill text="Ctrl+Shift+X ➔ Python (Microsoft)" color={C.blue} solid size={23} />
              <Pill text="Ctrl+Shift+P ➔ Select Interpreter" color={C.green} solid size={23} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH5_SCENES: Record<number, React.FC<V6Props>> = {
  31: S31,
  32: S32,
  33: S33,
  34: S34,
  35: S35,
  36: S36,
  37: TryItSceneView,
  38: TryItSceneView,
  39: S39,
};
