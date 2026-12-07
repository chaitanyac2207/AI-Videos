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
  V8Props,
  sceneMeta,
} from "../ui";

/** S32: What is an error? */
const S32: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="WHAT IS AN ERROR? · ఇది సహాయం, ఓటమి కాదు"
    cards={[
      { icon: "🙋", color: C.rose, sub: "Python ఎక్కడ ఆగిపోయిందో చెప్పి మిమ్మల్ని సహాయం అడుగుతోంది." },
      { icon: "👩‍💻", color: C.amber, sub: "Seniors మరియు experts కి కూడా రోజూ errors వస్తాయి." },
      { icon: "💡", color: C.green, sub: "Error అంటే నేర్చుకోవడానికి ఒక clue మాత్రమే — failure కాదు!" },
    ]}
  />
);

/** S33: Parts of an error message */
const S33: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.9, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.amber, C.blue, C.rose][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={24} style={{ flex: 1 }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                  <div style={{ fontFamily: FONT, fontSize: 29, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[0]} dir="right" style={{ flex: 1.2, display: "flex" }}>
          <Card ring={C.rose} bg="#0F172A" pad={28} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text="ANATOMY OF AN ERROR MESSAGE" color={C.rose} solid size={22} />
            <div style={{ background: "#0B1220", border: "2px solid #334155", borderRadius: 16, padding: 24, fontFamily: MONO, fontSize: 22, lineHeight: 1.75 }}>
              <div style={{ color: "#FBBF24" }}>Traceback (most recent call last):</div>
              <div style={{ color: "#38BDF8" }}>  File ".../err_typo.py", line 1, in &lt;module&gt;</div>
              <div style={{ color: "#E2E8F0" }}>    prnt("Hello, world!")</div>
              <div style={{ color: "#F87171", fontWeight: 900, marginTop: 8 }}>
                NameError: name 'prnt' is not defined. Did you mean: 'print'?
              </div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 700, color: "#CBD5E1" }}>
              Yellow = Traceback story | Blue = File &amp; Line | Red = Last Line (What went wrong!)
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S34: Read the last line first */
const S34: React.FC<V8Props> = (p) => (
  <StepChainScene
    {...p}
    banner="HOW TO READ AN ERROR · చివరి Line నుండి పైకి చదవండి"
    nodes={[
      { icon: "👇", color: C.rose, sub: "అన్నిటికంటే చివరి line ని మొదట చదవండి." },
      { icon: "🔢", color: C.amber, sub: "దానికి పైన ఉన్న line number ని చూడండి." },
      { icon: "🔍", color: C.green, sub: "మీ file లో సరిగ్గా ఆ line దగ్గర తప్పుని సరిచేయండి." },
    ]}
  />
);

/** Helper for 4 Planned Mistake Scenes (S35..S38) */
const MistakeView: React.FC<V8Props & { mistakeNo: string; file: string; errOutput: string[]; fixCode: string }> = ({
  idx,
  dur,
  speechFrames,
  mistakeNo,
  file,
  errOutput,
  fixCode,
}) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={`${mistakeNo} · ${file}`} />

      <div style={{ position: "absolute", left: 96, top: 162, width: 1728, height: 558, display: "flex", gap: 32 }}>
        <div style={{ flex: 0.9, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 18 }}>
          {[0, 1, 2].map((k) => {
            const cur = active === k;
            const col = [C.amber, C.rose, C.green][k];
            return (
              <Reveal key={k} at={L[k]} dir="left" style={{ flex: 1, display: "flex" }}>
                <Card ring={cur ? C.amber : col} bg={cur ? "rgba(255, 251, 235, 0.98)" : undefined} pad={22} style={{ flex: 1 }}>
                  <Pill text={s.steps[k].label} color={cur ? C.amber : col} size={20} solid={cur} />
                  <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 900, color: C.ink, marginTop: 10 }}>
                    {s.steps[k].show}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>

        <Reveal at={L[1]} dir="right" style={{ flex: 1.2, display: "flex" }}>
          <Card ring={C.rose} bg="#0F172A" pad={28} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <Pill text={`REAL PYTHON OUTPUT (${file})`} color={C.rose} solid size={21} />
            <div style={{ background: "#0B1220", border: "1.5px solid #EF4444", borderRadius: 14, padding: 20, fontFamily: MONO, fontSize: 22, color: "#FCA5A5", lineHeight: 1.65 }}>
              {errOutput.map((ln, i) => (
                <div key={i} style={{ color: i === errOutput.length - 1 ? "#F87171" : "#E2E8F0", fontWeight: i === errOutput.length - 1 ? 900 : 500 }}>
                  {ln}
                </div>
              ))}
            </div>
            <Reveal at={L[2]} dir="up">
              <div style={{ background: "#064E3B", border: "2px solid #34D399", borderRadius: 14, padding: "14px 20px", fontFamily: MONO, fontSize: 25, fontWeight: 900, color: "#ECFDF5" }}>
                ✓ Fixed: {fixCode}
              </div>
            </Reveal>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

const S35: React.FC<V8Props> = (p) => (
  <MistakeView
    {...p}
    mistakeNo="MISTAKE 1 OF 4"
    file="err_typo.py"
    errOutput={['File "err_typo.py", line 1', '  prnt("Hello, world!")', "NameError: name 'prnt' is not defined. Did you mean: 'print'?"]}
    fixCode='print("Hello, world!")'
  />
);
const S36: React.FC<V8Props> = (p) => (
  <MistakeView
    {...p}
    mistakeNo="MISTAKE 2 OF 4"
    file="err_capital.py"
    errOutput={['File "err_capital.py", line 1', '  Print("Hello, world!")', "NameError: name 'Print' is not defined. Did you mean: 'print'?"]}
    fixCode='print("Hello, world!")'
  />
);
const S37: React.FC<V8Props> = (p) => (
  <MistakeView
    {...p}
    mistakeNo="MISTAKE 3 OF 4"
    file="err_quote.py"
    errOutput={['File "err_quote.py", line 1', '  print("Hello, world!)', "SyntaxError: unterminated string literal (detected at line 1)"]}
    fixCode='print("Hello, world!")'
  />
);
const S38: React.FC<V8Props> = (p) => (
  <MistakeView
    {...p}
    mistakeNo="MISTAKE 4 OF 4"
    file="err_bracket.py"
    errOutput={['File "err_bracket.py", line 1', '  print("Hello, world!"', "SyntaxError: '(' was never closed"]}
    fixCode='print("Hello, world!")'
  />
);

/** S39: Two kinds of error */
const S39: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="TWO COMMON ERROR TYPES"
    cards={[
      { icon: "🧩", color: C.rose, sub: "వ్యాకరణం తప్పుగా ఉండి Python ఆ line ని చదవలేకపోతే SyntaxError." },
      { icon: "🏷️", color: C.amber, sub: "మీరు రాసిన పేరు Python కి తెలియకపోతే NameError." },
      { icon: "📍", color: C.blue, sub: "రెండూ line number చూపిస్తాయి (syntax error తర్వాతి line కావచ్చు)." },
    ]}
  />
);

/** S40: VS Code can help */
const S40: React.FC<V8Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="VS CODE WAVY UNDERLINES · ముందే హెచ్చరిస్తుంది"
    cards={[
      { icon: "〰️", color: C.rose, sub: "తప్పు ఉన్న చోట VS Code చిన్న wavy గీత చూపించొచ్చు." },
      { icon: "🖱️", color: C.blue, sub: "దాని మీద mouse పెట్టి error message చదవండి." },
      { icon: "💻", color: C.green, sub: "అయినా సరే, run చేసి వచ్చే real error తప్పక చదవండి." },
    ]}
  />
);

/** S41: Fix one error at a time */
const S41: React.FC<V8Props> = (p) => (
  <StepChainScene
    {...p}
    banner="DEBUGGING RHYTHM · ఒక్కోసారి ఒక్కో తప్పు"
    nodes={[
      { icon: "🔧", color: C.blue, sub: "ఒకే ఒక error సరిచేసి Ctrl+S నొక్కి run చేయండి." },
      { icon: "🆕", color: C.amber, sub: "పాత error పోయి కొత్త error రావచ్చు — కంగారు పడకండి!" },
      { icon: "📈", color: C.green, sub: "అది మీరు ముందుకు వెళ్తున్నారనడానికి నిదర్శనం (progress!)." },
    ]}
  />
);

/** S42: Use your error log */
const S42: React.FC<V8Props> = (p) => (
  <StepChainScene
    {...p}
    banner="ERROR LOG · Video 4 లో నేర్చుకున్న అలవాటు"
    nodes={[
      { icon: "🐞", color: C.rose, sub: "వచ్చిన error message ని notebook లో రాయండి." },
      { icon: "🔍", color: C.amber, sub: "అది ఎందుకు వచ్చిందో cause రాయండి." },
      { icon: "✅", color: C.green, sub: "దాన్ని ఎలా fix చేశారో రాయండి — తర్వాత చాలా టైం ఆదా అవుతుంది!" },
    ]}
  />
);

/** S45: Recap: errors */
const S45: React.FC<V8Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.rose} bg={C.tintErrBg} pad={52}>
            <Pill text="KEY TAKEAWAY · READING ERRORS" color={C.rose} solid size={26} icon="🔍" />
            <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 900, color: C.ink, marginTop: 22 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
              <Pill text="1. Last line first" color={C.rose} solid size={23} />
              <Pill text="2. Check line number" color={C.amber} solid size={23} />
              <Pill text="3. Fix ➔ Save ➔ Run ➔ Log" color={C.green} solid size={23} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH5_SCENES: Record<number, React.FC<V8Props>> = {
  32: S32,
  33: S33,
  34: S34,
  35: S35,
  36: S36,
  37: S37,
  38: S38,
  39: S39,
  40: S40,
  41: S41,
  42: S42,
  43: TryItSceneView,
  44: TryItSceneView,
  45: S45,
};
