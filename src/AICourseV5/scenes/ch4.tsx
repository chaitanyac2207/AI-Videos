import React from "react";
import { C, FONT, MONO } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Pop,
  Reveal,
  Sfx,
  StageHeading,
  StepChainScene,
  TryItSceneView,
  V5Props,
  sceneMeta,
} from "../ui";

/** S22: Windows: the official source */
const S22: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WINDOWS · OFFICIAL DOWNLOAD SOURCES ONLY"
    cards={[
      { icon: "🛡️", color: C.blue, sub: "నమ్మకమైన official source నుండి మాత్రమే download చేయండి." },
      { icon: "🌐", color: C.cyan, sub: "Browser లో python.org/downloads వెబ్‌సైట్‌కి వెళ్లండి." },
      { icon: "🪟", color: C.green, sub: "లేదా Windows లో Microsoft Store నుండి కూడా తీసుకోవచ్చు." },
    ]}
  />
);

/** S23: Windows: what to download */
const S23: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WINDOWS · PYTHON INSTALL MANAGER"
    cards={[
      { icon: "📦", color: C.blue, sub: "Python versions ని install & manage చేసే చిన్న official program." },
      { icon: "👍", color: C.green, sub: "Windows users కి Python team దీన్నే recommend చేస్తోంది." },
      { icon: "🚫", color: C.rose, sub: "వేరే unknown websites నుండి అస్సలు download చేయకండి." },
    ]}
  />
);

/** S24: Windows: install the manager */
const S24: React.FC<V5Props> = (p) => (
  <StepChainScene
    {...p}
    banner="WINDOWS · INSTALL THE MANAGER"
    nodes={[
      { icon: "📂", color: C.blue, sub: "Download చేసిన file ని double click చేసి open చేయండి." },
      { icon: "🖱️", color: C.green, sub: "Screen మీద కనిపించే Install button నొక్కండి." },
      { icon: "⏳", color: C.amber, sub: "Install పూర్తయ్యే వరకు కొంచెం సేపు ఆగండి." },
    ]}
  />
);

/** S25: Windows: open PowerShell */
const S25: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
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
          <Card ring={C.blue} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="WINDOWS POWERSHELL" color={C.blue} solid size={22} />
              <span style={{ fontFamily: MONO, fontSize: 22, color: "#94A3B8" }}>Start ➔ PowerShell</span>
            </div>
            <div style={{ background: "#0B1220", borderRadius: 18, padding: 28, border: "2px solid #334155", fontFamily: MONO, fontSize: 28, color: "#F8FAFC", lineHeight: 1.7 }}>
              <div style={{ color: "#94A3B8" }}>Windows PowerShell</div>
              <div style={{ marginTop: 14 }}>
                <span style={{ color: "#38BDF8" }}>PS C:\Users\you&gt; </span>
                <span style={{ color: "#34D399" }}>_</span>
              </div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: "#CBD5E1" }}>
              ఈ blinking line ఉన్న prompt వద్దే మనం next commands type చేస్తాం!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S26: Windows: install 3.14 first */
const S26: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="CRITICAL STEP" />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 22 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.blue} bg="#0F172A" pad={34} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <Pill text="TYPE THIS COMMAND FIRST" color={C.cyan} solid size={22} />
              <div style={{ fontFamily: MONO, fontSize: 48, fontWeight: 900, color: "#F8FAFC", marginTop: 16 }}>
                <span style={{ color: "#38BDF8" }}>&gt; </span>py install 3.14
              </div>
            </div>
            <Pill text="Press Enter ⏎" color={C.green} solid size={26} />
          </Card>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, flex: 1 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.blue, C.amber, C.rose][k];
            const icon = ["⌨️", "⏳", "⚠️"][k];
            return (
              <Reveal key={k} at={L[k]} dir="up" style={{ display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : k === 2 ? C.tintErrBg : undefined} pad={26} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Pill text={s.steps[k].label} color={cur ? C.amber : col} solid={cur} size={20} />
                    <span style={{ fontSize: 38 }}>{icon}</span>
                  </div>
                  <div style={{ fontFamily: FONT, fontSize: 31, fontWeight: 900, color: C.ink }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S27: Windows: why first? */
const S27: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WHY py install 3.14 FIRST? · 3.15 రాకుండా ఆపడానికి"
    cards={[
      { icon: "🤖", color: C.amber, sub: "Python లేనప్పుడు python కొడితే newest version తనంతట తానుగా వస్తుంది." },
      { icon: "🆕", color: C.rose, sub: "ఇప్పుడు newest 3.15 — కానీ మన course కి అది వద్దు." },
      { icon: "🎯", color: C.green, sub: "అందుకే కావాలని ముందే 3.14 ని install చేసుకుంటున్నాం." },
    ]}
  />
);

/** S28: Windows: check what is installed */
const S28: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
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

        <Reveal at={L[0]} dir="right" style={{ flex: 1.1, display: "flex" }}>
          <Card ring={C.blue} bg="#0F172A" pad={30} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="POWERSHELL VERIFICATION" color={C.cyan} solid size={22} />
            <div style={{ background: "#0B1220", borderRadius: 18, padding: 26, border: "2px solid #334155", fontFamily: MONO, fontSize: 26, color: "#F8FAFC", lineHeight: 1.7 }}>
              <div><span style={{ color: "#38BDF8" }}>&gt; </span>py list</div>
              <div style={{ color: "#34D399" }}>-V:3.14 * Python 3.14.x</div>
              <div style={{ marginTop: 16 }}><span style={{ color: "#38BDF8" }}>&gt; </span>py -V:3.14 --version</div>
              <div style={{ color: "#34D399" }}>Python 3.14.x</div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: "#CBD5E1" }}>
              * (star) మార్క్ ఉంటే 3.14 సరిగ్గా active లో ఉందని అర్థం!
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S29: Windows: read the result */
const S29: React.FC<V5Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="READ YOUR WINDOWS RESULT · చివరి Number Check చేయండి"
    cards={[
      { icon: "🔢", color: C.blue, sub: "Python 3.14 పక్కన మూడో micro number కనిపించాలి." },
      { icon: "✅", color: C.green, sub: "ఆ మూడో number 2 లేదా అంతకంటే ఎక్కువ ఉండాలి (3.14.2+)." },
      { icon: "📓", color: C.amber, sub: "వచ్చిన exact version number ని మీ notebook లో రాసుకోండి." },
    ]}
  />
);

/** S32: Recap: Windows */
const S32: React.FC<V5Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const steps = ["1. Install Manager", "2. Open PowerShell", "3. py install 3.14", "4. py list & check"];
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 195, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.blue} bg={C.tintInfoBg} pad={48}>
            <Pill text="WINDOWS RECAP · EXACT ORDER" color={C.blue} solid size={25} icon="🪟" />
            <div style={{ fontFamily: FONT, fontSize: 50, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18, marginTop: 32 }}>
              {steps.map((st, i) => (
                <Pop key={st} at={L[0] + i * 6}>
                  <div style={{ background: "#FFFFFF", border: `2px solid ${C.blue}`, borderRadius: 16, padding: "18px 20px", fontFamily: FONT, fontSize: 25, fontWeight: 900, color: C.blue, textAlign: "center" }}>
                    {st}
                  </div>
                </Pop>
              ))}
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH4_SCENES: Record<number, React.FC<V5Props>> = {
  22: S22,
  23: S23,
  24: S24,
  25: S25,
  26: S26,
  27: S27,
  28: S28,
  29: S29,
  30: TryItSceneView,
  31: TryItSceneView,
  32: S32,
};
