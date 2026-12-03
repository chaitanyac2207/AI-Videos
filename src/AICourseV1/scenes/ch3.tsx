import React from "react";
import { C, MONO } from "../theme";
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
  V1Props,
  sceneMeta,
} from "../ui";

/* Helper for Clean 3-Job IPO Scenes */
const IpoExampleScene: React.FC<
  V1Props & {
    banner: string;
    icons: [string, string, string];
    subs: [string, string, string];
  }
> = ({ idx, dur, speechFrames, banner, icons, subs }) => (
  <StepChainScene
    idx={idx}
    dur={dur}
    speechFrames={speechFrames}
    banner={banner}
    nodes={[
      { icon: icons[0], sub: subs[0], color: C.blue, pill: "1. INPUT" },
      { icon: icons[1], sub: subs[1], color: C.violet, pill: "2. PROCESS" },
      { icon: icons[2], sub: subs[2], color: C.green, pill: "3. OUTPUT" },
    ]}
  />
);

export const S19: React.FC<V1Props> = (p) => (
  <IpoExampleScene
    {...p}
    banner="Idea 2: Every program has three jobs"
    icons={["📥", "⚙️", "📤"]}
    subs={["Data goes in", "Work happens inside", "Result comes out"]}
  />
);

export const S20: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="INPUT = Everything going INTO the program"
    cards={[
      { icon: "📥", sub: "Any data or action fed into the app.", color: C.blue },
      { icon: "⌨️", sub: "Pressing letters, numbers, or keys.", color: C.cyan },
      { icon: "🎤", sub: "Tapping the screen or speaking into a mic.", color: C.green },
    ]}
  />
);

export const S21: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="PROCESS = The hidden work done inside"
    cards={[
      { icon: "⚙️", sub: "Adding, checking, converting, or sorting.", color: C.violet },
      { icon: "🙈", sub: "Happens silently in milliseconds.", color: C.amber },
      { icon: "💻", sub: "Executed step-by-step by the processor.", color: C.blue },
    ]}
  />
);

export const S22: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="OUTPUT = What comes OUT of the program"
    cards={[
      { icon: "📤", sub: "The final result delivered to you.", color: C.green },
      { icon: "🖼️", sub: "Numbers, messages, photos shown on screen.", color: C.blue },
      { icon: "🔊", sub: "Music, alarm rings, or new saved files.", color: C.amber },
    ]}
  />
);

export const S23: React.FC<V1Props> = (p) => (
  <IpoExampleScene
    {...p}
    banner="Calculator Example: 5 + 3 = 8"
    icons={["5️⃣➕3️⃣", "🧮", "8️⃣"]}
    subs={["Numbers pressed in", "Math addition inside", "Answer shown on screen"]}
  />
);

export const S24: React.FC<V1Props> = (p) => (
  <IpoExampleScene
    {...p}
    banner="ATM Example: Withdrawing Money"
    icons={["💳", "🏦", "💵"]}
    subs={["Your card, PIN & money requested", "Verifies balance safely", "Cash & printed receipt come out"]}
  />
);

export const S25: React.FC<V1Props> = (p) => (
  <IpoExampleScene
    {...p}
    banner="Phone Camera Example: Taking a Photo"
    icons={["☀️", "📷", "🖼️"]}
    subs={["Light enters lens", "Sensor turns light into pixels", "Sharp photo appears on screen"]}
  />
);

export const S26: React.FC<V1Props> = (p) => (
  <IpoExampleScene
    {...p}
    banner="Payment App Example: UPI Transfer"
    icons={["📲", "🔐", "✅"]}
    subs={["Receiver, rupees & PIN", "Checks balance & sends money", "Payment confirmation badge"]}
  />
);

export const S27: React.FC<V1Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Output takes many forms — not just words!"
    cards={[
      { icon: "📝", sub: "Words and numbers are only one kind.", color: C.blue },
      { icon: "🔔", sub: "An alarm ringing or song playing is output.", color: C.amber },
      { icon: "💾", sub: "Saving photo.jpg or notes.txt is output.", color: C.green },
    ]}
  />
);

/* SCENE 28: One output can be the next input — Visual Connected Chain */
export const S28: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <div style={{ position: "absolute", left: 96, top: 180, width: 1728, display: "grid", gridTemplateColumns: "1fr 60px 1fr", alignItems: "center", gap: 16 }}>
        <Reveal at={L[0]} dir="left" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={32} ring={active === 0 ? C.amber : C.blue} bg={active === 0 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="📷 STEP 1 · CAMERA OUTPUT" color={C.blue} size={22} solid />
              <Pill text={s.steps[0].label} color={C.blue} size={20} />
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
            <div style={{ padding: "14px 20px", borderRadius: 16, background: C.tintOkBg, fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.tintOkInk }}>
              Saves ➔ photo.jpg
            </div>
          </Card>
        </Reveal>

        <Reveal at={L[1]} dir="scale">
          <div style={{ textAlign: "center", fontSize: 54, fontWeight: 900, color: C.amber }}>➔</div>
        </Reveal>

        <Reveal at={L[1]} dir="right" style={{ width: "100%" }}>
          <Card w="100%" h={330} pad={32} ring={active === 1 ? C.amber : C.violet} bg={active === 1 ? C.hlBg : "rgba(255,255,255,0.96)"} style={{ display: "grid", alignContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill text="🎨 STEP 2 · EDITOR INPUT" color={C.violet} size={22} solid />
              <Pill text={s.steps[1].label} color={C.violet} size={20} />
            </div>
            <div style={{ fontSize: 36, fontWeight: 900, color: C.ink }}>{s.steps[1].show}</div>
            <div style={{ padding: "14px 20px", borderRadius: 16, background: C.tintVioletBg, fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.tintVioletInk }}>
              Opens ➔ photo.jpg
            </div>
          </Card>
        </Reveal>
      </div>

      <Reveal at={L[2]} dir="up" style={{ left: 96, top: 545, width: 1728 }}>
        <Card w={1728} h={160} pad={28} ring={active >= 2 ? C.amber : C.green} bg={active >= 2 ? C.hlBg : C.tintOkBg}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <Pill text={s.steps[2].label} color={C.green} size={24} solid />
              <span style={{ fontSize: 38, fontWeight: 900, color: C.ink }}>🔗 {s.steps[2].show}</span>
            </div>
            <span style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.green }}>Out(1) == In(2)</span>
          </div>
        </Card>
      </Reveal>
      {L.map((at, k) => (k > 0 ? <Sfx key={k} name="pop" at={at} vol={0.3} /> : null))}
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const S29: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;
export const S30: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;
export const S31: React.FC<V1Props> = (p) => <TryItSceneView {...p} />;

/* SCENE 32: Recap IPO */
export const S32: React.FC<V1Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />
      <Reveal at={L[0]} dir="scale" style={{ left: 96, top: 205, width: 1728 }}>
        <Card w={1728} h={470} pad={46} ring={C.blue} style={{ display: "grid", alignContent: "space-between", textAlign: "center" }}>
          <div><Pill text="🔁 IDEA 2 RECAP · EVERY PROGRAM" color={C.blue} size={28} solid /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 1fr 80px 1fr", alignItems: "center", gap: 16 }}>
            <Card ring={C.blue} bg={C.tintInfoBg} pad={28}><div style={{ fontSize: 54 }}>📥</div><div style={{ fontSize: 36, fontWeight: 900, color: C.tintInfoInk, marginTop: 8 }}>INPUT</div><div style={{ fontSize: 24, color: C.sub }}>Goes in</div></Card>
            <div style={{ fontSize: 54, fontWeight: 900, color: C.blue }}>➔</div>
            <Card ring={C.violet} bg={C.tintVioletBg} pad={28}><div style={{ fontSize: 54 }}>⚙️</div><div style={{ fontSize: 36, fontWeight: 900, color: C.tintVioletInk, marginTop: 8 }}>PROCESS</div><div style={{ fontSize: 24, color: C.sub }}>Does work</div></Card>
            <div style={{ fontSize: 54, fontWeight: 900, color: C.green }}>➔</div>
            <Card ring={C.green} bg={C.tintOkBg} pad={28}><div style={{ fontSize: 54 }}>📤</div><div style={{ fontSize: 36, fontWeight: 900, color: C.tintOkInk, marginTop: 8 }}>OUTPUT</div><div style={{ fontSize: 24, color: C.sub }}>Comes out</div></Card>
          </div>
        </Card>
      </Reveal>
      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH3_SCENES = [S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32];
