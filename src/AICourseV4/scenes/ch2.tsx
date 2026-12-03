import React from "react";
import { C, FONT } from "../theme";
import {
  Card,
  CheckBanner,
  HeroTrioScene,
  Pill,
  Reveal,
  Sfx,
  StageHeading,
  TryItSceneView,
  V4Props,
  sceneMeta,
} from "../ui";

/** S06: Why: watching feels like learning */
const S06: React.FC<V4Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Feeling ≠ Remembering · అర్థమైనట్టు అనిపించడం వేరు, గుర్తుండటం వేరు"
    cards={[
      { icon: "🍿", color: C.cyan, sub: "Video చూస్తున్నప్పుడు తల ఊపుతాం — అంతా అర్థమైనట్టే ఉంటుంది." },
      { icon: "🌫️", color: C.amber, sub: "కానీ 2 రోజుల తర్వాత అడిగితే మెదడులో నిలవదు." },
      { icon: "🧪", color: C.green, sub: "నిజంగా ఎంత గుర్తుందో చిన్న self-tests మాత్రమే చూపిస్తాయి." },
    ]}
  />
);

/** S07: What the research found — Dunlosky et al. (2013) 10 Methods Comparison */
const S07: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  const best = ["Practice testing (Self-quiz)", "Spaced practice (Across days)"];
  const weak = ["Rereading notes again & again", "Highlighting lines passively"];

  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right="Dunlosky et al. (2013)" />

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 158,
          width: 1728,
          height: 565,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        <Reveal at={L[0]} dir="up">
          <Card ring={active === 0 ? C.amber : C.cyan} pad={26} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <span style={{ fontSize: 48 }}>🔬📚</span>
              <div>
                <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.ink }}>{s.steps[0].show}</div>
                <div style={{ fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.sub }}>
                  Dunlosky & colleagues (2013) — evidence across schools & learners
                </div>
              </div>
            </div>
            <Pill text="10 STUDY METHODS TESTED" color={C.cyan} solid size={24} />
          </Card>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30, flex: 1 }}>
          <Reveal at={L[1]} dir="left" style={{ display: "flex" }}>
            <Card
              ring={active === 1 ? C.amber : C.green}
              bg={C.tintOkBg}
              pad={34}
              style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div>
                <Pill text="HIGHEST IMPACT · BEST" color={C.green} solid size={24} icon="🏆" />
                <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.tintOkInk, marginTop: 18 }}>
                  {s.steps[1].show}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 22 }}>
                  {best.map((item) => (
                    <div
                      key={item}
                      style={{
                        background: "#FFFFFF",
                        border: `2px solid ${C.green}`,
                        borderRadius: 16,
                        padding: "14px 20px",
                        fontFamily: FONT,
                        fontSize: 27,
                        fontWeight: 800,
                        color: C.ink,
                      }}
                    >
                      ✅ {item}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.tintOkInk }}>
                అన్నిటికంటే బలంగా గుర్తుండే పద్ధతులు
              </div>
            </Card>
          </Reveal>

          <Reveal at={L[2]} dir="right" style={{ display: "flex" }}>
            <Card
              ring={active === 2 ? C.amber : C.rose}
              bg={C.tintErrBg}
              pad={34}
              style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div>
                <Pill text="LOW IMPACT · WEAKEST" color={C.rose} solid size={24} icon="📉" />
                <div style={{ fontFamily: FONT, fontSize: 34, fontWeight: 900, color: C.tintErrInk, marginTop: 18 }}>
                  {s.steps[2].show}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 22 }}>
                  {weak.map((item) => (
                    <div
                      key={item}
                      style={{
                        background: "#FFFFFF",
                        border: `2px solid ${C.rose}`,
                        borderRadius: 16,
                        padding: "14px 20px",
                        fontFamily: FONT,
                        fontSize: 27,
                        fontWeight: 800,
                        color: C.ink,
                      }}
                    >
                      ❌ {item}
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ fontFamily: FONT, fontSize: 22, fontWeight: 800, color: C.tintErrInk }}>
                చదివినట్టు అనిపిస్తాయి కానీ తక్కువ help చేస్తాయి
              </div>
            </Card>
          </Reveal>
        </div>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S08: Three words — Practice testing, Spaced practice, Rereading */
const S08: React.FC<V4Props> = (p) => (
  <HeroTrioScene
    {...p}
    banner="Three Key Words · ఈ మూడు పదాల అర్థం"
    cards={[
      { icon: "📝", color: C.green, sub: "Notes చూడకుండా మీరే questions కి answer చెప్పడం." },
      { icon: "🗓️", color: C.violet, sub: "ఒకే రోజు కాకుండా చాలా రోజులకు పంచి practice చేయడం." },
      { icon: "🔁", color: C.amber, sub: "చదివిన పేజీనే పదే పదే ఊరికే పైనుంచి చదవడం." },
    ]}
  />
);

/** S09: Why rereading fools us — Illusion of Fluency vs Honest Feedback */
const S09: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, active, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="whoosh" at={L[0]} vol={0.14} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div
        style={{
          position: "absolute",
          left: 96,
          top: 165,
          width: 1728,
          height: 550,
          display: "grid",
          gridTemplateColumns: "1fr 120px 1fr",
          alignItems: "center",
        }}
      >
        {/* Left: Rereading Trap */}
        <Reveal at={L[0]} dir="left" style={{ height: "100%", display: "flex" }}>
          <Card ring={active <= 1 ? C.amber : C.rose} bg={C.tintErrBg} pad={38} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <Pill text="REREADING ILLUSION" color={C.rose} solid size={24} icon="🪞" />
              <div style={{ fontSize: 64, margin: "24px 0 12px" }}>😌📖</div>
              <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 900, color: C.ink }}>
                {s.steps[0].show}
              </div>
              <Reveal at={L[1]} dir="up" style={{ marginTop: 20 }}>
                <div
                  style={{
                    background: "#FFFFFF",
                    border: `2.5px solid ${C.rose}`,
                    borderRadius: 18,
                    padding: "18px 22px",
                    fontFamily: FONT,
                    fontSize: 30,
                    fontWeight: 900,
                    color: C.tintErrInk,
                  }}
                >
                  🙈 {s.steps[1].show}
                </div>
              </Reveal>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.tintErrInk }}>
              కంటికి పరిచయంగా కనిపించి అంతా వచ్చు అనే భ్రమ కలిగిస్తుంది
            </div>
          </Card>
        </Reveal>

        <Reveal at={L[1]} dir="scale" style={{ textAlign: "center" }}>
          <div style={{ fontFamily: FONT, fontSize: 42, fontWeight: 900, color: C.cyan }}>VS</div>
        </Reveal>

        {/* Right: Testing Clarity */}
        <Reveal at={L[2]} dir="right" style={{ height: "100%", display: "flex" }}>
          <Card ring={active === 2 ? C.amber : C.green} bg={C.tintOkBg} pad={38} style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <Pill text="HONEST X-RAY" color={C.green} solid size={24} icon="🔦" />
              <div style={{ fontSize: 64, margin: "24px 0 12px" }}>🧠✅</div>
              <div style={{ fontFamily: FONT, fontSize: 38, fontWeight: 900, color: C.tintOkInk }}>
                {s.steps[2].show}
              </div>
              <div
                style={{
                  marginTop: 20,
                  background: "#FFFFFF",
                  border: `2.5px solid ${C.green}`,
                  borderRadius: 18,
                  padding: "18px 22px",
                  fontFamily: FONT,
                  fontSize: 28,
                  fontWeight: 800,
                  color: C.ink,
                }}
              >
                🔍 ఎక్కడ మర్చిపోయామో వెంటనే తెలిస్తేనే సరిచేసుకోగలం!
              </div>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.tintOkInk }}>
              Testing builds real confidence, not fake comfort
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

/** S12: Recap: watching is not enough */
const S12: React.FC<V4Props> = ({ idx, dur, speechFrames }) => {
  const { s, L, checkAt, badge } = sceneMeta(idx, dur, speechFrames);
  return (
    <>
      <Sfx name="chime" at={L[0]} vol={0.25} />
      <StageHeading no={badge} title={s.title} accent={s.accent} right={s.chapter} />

      <div style={{ position: "absolute", left: 96, top: 200, width: 1728 }}>
        <Reveal at={L[0]} dir="scale">
          <Card ring={C.cyan} bg={C.tintInfoBg} pad={52}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26 }}>
              <Pill text="KEY TAKEAWAY · IDEA 1" color={C.cyan} solid size={26} icon="💡" />
              <span style={{ fontSize: 54 }}>🧪📅</span>
            </div>
            <div style={{ fontFamily: FONT, fontSize: 54, fontWeight: 900, color: C.ink, lineHeight: 1.25 }}>
              {s.steps[0].show}
            </div>
            <div style={{ display: "flex", gap: 22, marginTop: 32 }}>
              <Pill text="✅ Practice testing = Strongest" color={C.green} solid size={24} />
              <Pill text="✅ Spaced practice = Lasts longer" color={C.violet} solid size={24} />
              <Pill text="❌ Passive rereading = Weakest" color={C.rose} size={24} />
            </div>
          </Card>
        </Reveal>
      </div>

      <CheckBanner at={checkAt} text={s.check} />
    </>
  );
};

export const CH2_SCENES: Record<number, React.FC<V4Props>> = {
  6: S06,
  7: S07,
  8: S08,
  9: S09,
  10: TryItSceneView,
  11: TryItSceneView,
  12: S12,
};
