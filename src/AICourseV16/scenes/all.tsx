import React from "react";
import { SCENES } from "../script";
import { C, MONO } from "../theme";
import { lineStarts } from "../timing";
import { Card, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { Stage, T } from "../kit";

type P = { dur: number };
const Ls = (i: number, dur: number) => lineStarts(SCENES[i].lines, dur);
const H = (no: string, t: string, te: string, c = C.blue) => <StageHeading title={t} te={te} accent={c} no={no} />;

/* =========================================================================
   SCENE 1: Introduction and Recap (01)
   ========================================================================= */
export const C01: React.FC<P> = ({ dur }) => {
  const L = Ls(0, dur);
  return (
    <>
      {H("VIDEO 16", "Probability and Statistics for AI", "AI కోసం ప్రాబబిలిటీ & స్టాటిస్టిక్స్", C.blue)}

      <Reveal at={L[0]} out={L[1] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="AI Foundations Series · Video 16 🎲" size={34} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 15 */}
      <Reveal at={L[1]} out={L[3] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video 15 Recap: Calculus, Derivatives & Gradient Descent ⚡" size={32} color={C.cyan} />
      </Reveal>
      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 20 }}>
        {[
          { name: "Functions & Limits", desc: "Input-output mappings & behavior near points", c: C.blue, at: L[1] },
          { name: "Derivatives (f')", desc: "Instantaneous rates of change & curve slope", c: C.cyan, at: L[1] + 8 },
          { name: "Gradients (∇f)", desc: "Multivariable direction of steepest ascent", c: C.purple, at: L[1] + 16 },
          { name: "Gradient Descent", desc: "θ_new = θ_old - α∇J minimizing AI loss", c: C.green, at: L[1] + 24 },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[3] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={405} h={180} pad={20} ring={it.c}>
              <div style={{ fontSize: 28, fontWeight: 900, color: it.c }}>{it.name}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Core Question & 4 Pillars of Video 16 */}
      <Reveal at={L[3]} dir="scale" style={{ left: 110, top: 210 }}>
        <div style={{ display: "flex", gap: 20, width: 1700 }}>
          {[
            { icon: "🎲", title: "1. Probability", desc: "Quantifying uncertainty and chances of future events (0 to 1)", c: C.blue },
            { icon: "📊", title: "2. Statistics", desc: "Collecting, summarizing, and discovering patterns in data", c: C.cyan },
            { icon: "🔔", title: "3. Distributions", desc: "Normal Bell Curve, 68-95-99.7 empirical rule & Bernoulli", c: C.purple },
            { icon: "🤖", title: "4. AI Learning", desc: "Spam filtering, recommendation systems & decision making", c: C.green },
          ].map((item) => (
            <Card key={item.title} w={405} h={440} ring={item.c} pad={26}>
              <div style={{ fontSize: 56 }}>{item.icon}</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: item.c, margin: "16px 0 12px" }}>{item.title}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>{item.desc}</div>
            </Card>
          ))}
        </div>
      </Reveal>

      <Reveal at={L[7]} dir="scale" style={{ left: 340, top: 710 }}>
        <Pill text="Probability reasons about uncertainty; Statistics understands data! 🚀" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[3]} vol={0.4} />
      <Sfx name="pop" at={L[7]} />
    </>
  );
};

/* =========================================================================
   SCENE 2: What are Probability and Statistics? (02)
   ========================================================================= */
export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  return (
    <>
      {H("02", "What are Probability and Statistics?", "Probability & Statistics పరిచయం", C.cyan)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Two sides of the same coin: Prediction vs Understanding ⚖️" size={32} color={C.cyan} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Probability Card */}
        <Reveal at={L[1]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={820} h={480} pad={30} ring={C.blue}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: C.blue }}>PROBABILITY 🎲</div>
              <Pill text="Future Chance" size={20} solid color={C.blue} />
            </div>

            <div style={{ fontSize: 22, fontWeight: 700, color: C.dark, marginTop: 16 }}>
              Measures: <b>How likely an event is to happen (0 to 1)</b>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
              <div style={{ padding: "12px 18px", background: "#EFF6FF", borderRadius: 10, fontSize: 19, fontWeight: 700 }}>
                • Coin Toss: What is the chance of getting Heads? (50%)
              </div>
              <div style={{ padding: "12px 18px", background: "#EFF6FF", borderRadius: 10, fontSize: 19, fontWeight: 700 }}>
                • Dice Roll: What is the chance of rolling a 6? (16.6%)
              </div>
              <div style={{ padding: "12px 18px", background: "#EFF6FF", borderRadius: 10, fontSize: 19, fontWeight: 700 }}>
                • AI Classifier: Probability an email is spam (0.94 ➔ 94%)
              </div>
            </div>

            {/* Probability Scale */}
            <div style={{ marginTop: 24, padding: "14px", background: "#F8FAFC", borderRadius: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 20, fontWeight: 900 }}>
                <span style={{ color: C.rose }}>0.0 (Impossible)</span>
                <span style={{ color: C.amber }}>0.5 (50% Chance)</span>
                <span style={{ color: C.green }}>1.0 (Certain)</span>
              </div>
              <div style={{ height: 8, background: `linear-gradient(to right, ${C.rose}, ${C.amber}, ${C.green})`, borderRadius: 4, marginTop: 8 }} />
            </div>
          </Card>
        </Reveal>

        {/* Statistics Card */}
        <Reveal at={L[4]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={840} h={480} pad={30} ring={C.purple}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 900, color: C.purple }}>STATISTICS 📊</div>
              <Pill text="Past Data" size={20} solid color={C.purple} />
            </div>

            <div style={{ fontSize: 22, fontWeight: 700, color: C.dark, marginTop: 16 }}>
              Studies: <b>Collecting, organising, analyzing & understanding data</b>
            </div>

            <div style={{ margin: "20px 0", padding: "16px", background: "#FAF5FF", borderRadius: 12 }}>
              <div style={{ fontSize: 20, color: C.sub }}>Example Dataset (5 Student Marks):</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.purple, marginTop: 6, letterSpacing: 2 }}>
                [ 60, &nbsp;70, &nbsp;80, &nbsp;90, &nbsp;100 ]
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ padding: "10px 14px", background: "#F1F5F9", borderRadius: 8, fontSize: 18, fontWeight: 700 }}>
                • <b>Average (Mean):</b> 80
              </div>
              <div style={{ padding: "10px 14px", background: "#F1F5F9", borderRadius: 8, fontSize: 18, fontWeight: 700 }}>
                • <b>Middle (Median):</b> 80
              </div>
              <div style={{ padding: "10px 14px", background: "#F1F5F9", borderRadius: 8, fontSize: 18, fontWeight: 700 }}>
                • <b>Spread (Variance):</b> 200
              </div>
              <div style={{ padding: "10px 14px", background: "#F1F5F9", borderRadius: 8, fontSize: 18, fontWeight: 700 }}>
                • <b>Std Dev (σ):</b> ~14.14
              </div>
            </div>

            <div style={{ marginTop: 18, fontSize: 18, fontWeight: 800, color: C.purple }}>
              💡 AI learns from data (Statistics) to make decisions in uncertainty (Probability)!
            </div>
          </Card>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="pop" at={L[4]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 3: Basic Probability (03)
   ========================================================================= */
export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  return (
    <>
      {H("03", "Basic Probability", "బేసిక్ Probability సూత్రాలు", C.blue)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="P(A) = Favourable Outcomes / Total Possible Outcomes 🎲" size={32} color={C.blue} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Coin Toss & Dice Examples */}
        <Reveal at={L[1]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={780} h={480} ring={C.blue} pad={28}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.blue }}>SAMPLE SPACE & EVENTS</div>

            {/* Coin */}
            <div style={{ margin: "14px 0", padding: "16px", background: "#EFF6FF", borderRadius: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 22, fontWeight: 900, color: C.dark }}>Coin Toss: S = {"{ Heads, Tails }"}</span>
                <Pill text="P(H) = 1/2 = 0.5" size={18} solid color={C.blue} />
              </div>
              <div style={{ fontSize: 18, color: C.sub, marginTop: 4 }}>Total outcomes = 2. Favourable for Heads = 1.</div>
            </div>

            {/* Dice */}
            <div style={{ margin: "14px 0", padding: "16px", background: "#F0FDF4", borderRadius: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: C.dark }}>Dice Roll: S = {"{ 1, 2, 3, 4, 5, 6 }"}</div>
              <div style={{ display: "flex", gap: 14, marginTop: 10 }}>
                <div style={{ flex: 1, padding: "10px", background: "#FFFFFF", borderRadius: 8, border: `2px solid ${C.green}`, textAlign: "center" }}>
                  <div style={{ fontSize: 16, color: C.sub }}>Getting a 4</div>
                  <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.green }}>P(4) = 1/6</div>
                </div>
                <div style={{ flex: 1, padding: "10px", background: "#FFFFFF", borderRadius: 8, border: `2px solid ${C.green}`, textAlign: "center" }}>
                  <div style={{ fontSize: 16, color: C.sub }}>Even {"{2, 4, 6}"}</div>
                  <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.green }}>P(Even) = 3/6 = 1/2</div>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Fundamental Probability Rules */}
        <Reveal at={L[8]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={880} h={480} ring={C.purple} pad={28}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.purple }}>3 CORE PROBABILITY RULES</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16 }}>
              <div style={{ padding: "14px 18px", background: "#FAF5FF", borderRadius: 12, borderLeft: `5px solid ${C.purple}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.purple }}>1. Range Bound: 0 ≤ P(A) ≤ 1</div>
                <div style={{ fontSize: 16, color: C.sub, marginTop: 2 }}>Probability can never be negative or greater than 1.</div>
              </div>

              <div style={{ padding: "14px 18px", background: "#FAF5FF", borderRadius: 12, borderLeft: `5px solid ${C.blue}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.blue }}>2. Total Probability Sum: ∑ P = 1</div>
                <div style={{ fontSize: 16, color: C.sub, marginTop: 2 }}>The sum of all possible outcomes in sample space is strictly 1.</div>
              </div>

              <div style={{ padding: "14px 18px", background: "#FAF5FF", borderRadius: 12, borderLeft: `5px solid ${C.rose}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.rose }}>3. Complement Rule: P(Not A) = 1 − P(A) ⭐</div>
                <div style={{ fontSize: 16, color: C.sub, marginTop: 2 }}>
                  If chance of rain is 0.3 (30%) ➔ Chance of no rain = 1 − 0.3 = <b>0.7 (70%)</b>!
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[8]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 4: Addition and Multiplication Rules (04)
   ========================================================================= */
export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  return (
    <>
      {H("04", "Addition and Multiplication Rules", "సంకలన & గుణకార సూత్రాలు", C.purple)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Combining multiple events: OR (Addition) vs AND (Multiplication) ⚡" size={32} color={C.purple} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Addition Rule */}
        <Reveal at={L[1]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={820} h={470} ring={C.blue} pad={28}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.blue }}>1. ADDITION RULE (OR)</div>
              <Pill text="P(A ∪ B)" size={18} color={C.blue} />
            </div>

            <div style={{ margin: "16px 0", padding: "16px", background: "#EFF6FF", borderRadius: 12 }}>
              <div style={{ fontSize: 18, color: C.sub }}>Mutually Exclusive (cannot happen together):</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.blue, marginTop: 4 }}>
                P(A or B) = P(A) + P(B)
              </div>
              <div style={{ fontSize: 17, color: C.dark, marginTop: 8 }}>
                Dice roll 2 or 4: 1/6 + 1/6 = <b>2/6 = 1/3 (33.3%)</b>
              </div>
            </div>

            <div style={{ padding: "16px", background: "#F1F5F9", borderRadius: 12 }}>
              <div style={{ fontSize: 18, color: C.sub }}>General Rule (when events can overlap):</div>
              <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.dark, marginTop: 4 }}>
                P(A or B) = P(A) + P(B) − <span style={{ color: C.rose }}>P(A and B)</span>
              </div>
              <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>Subtract the overlap to prevent double counting!</div>
            </div>
          </Card>
        </Reveal>

        {/* Multiplication Rule */}
        <Reveal at={L[5]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={840} h={470} ring={C.green} pad={28}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.green }}>2. MULTIPLICATION RULE (AND)</div>
              <Pill text="P(A ∩ B)" size={18} solid color={C.green} />
            </div>

            <div style={{ margin: "16px 0", padding: "16px", background: "#F0FDF4", borderRadius: 12 }}>
              <div style={{ fontSize: 18, color: C.sub }}>For Independent Events:</div>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.green, marginTop: 4 }}>
                P(A and B) = P(A) × P(B)
              </div>
              <div style={{ fontSize: 17, color: C.dark, marginTop: 8 }}>
                Tossing coin twice: P(H₁) × P(H₂) = 1/2 × 1/2 = <b>1/4 (25%)</b>
              </div>
            </div>

            {/* Tree Diagram Visual */}
            <div style={{ padding: "14px 20px", background: "#F8FAFC", borderRadius: 12 }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: C.sub }}>Tree Diagram (4 Equally Likely Outcomes):</div>
              <div style={{ display: "flex", gap: 14, marginTop: 10 }}>
                {["HH (25%) ⭐", "HT (25%)", "TH (25%)", "TT (25%)"].map((item, i) => (
                  <div key={item} style={{ flex: 1, padding: "8px", background: i === 0 ? "#DCFCE7" : "#FFFFFF", borderRadius: 8, border: `2px solid ${i === 0 ? C.green : C.line}`, textAlign: "center", fontWeight: 800, fontSize: 17 }}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 5: Conditional Probability (05)
   ========================================================================= */
export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  return (
    <>
      {H("05", "Conditional Probability", "కండిషనల్ ప్రాబబిలిటీ & AI", C.green)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="P(A | B): Probability of A given that B has already happened 🎯" size={32} color={C.green} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Class of 20 Students Breakdown */}
        <Reveal at={L[2]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={780} h={470} ring={C.green} pad={28}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.green }}>CLASS OF 20 STUDENTS EXAMPLE</div>

            <div style={{ display: "flex", gap: 16, margin: "16px 0" }}>
              <div style={{ flex: 1, padding: "14px", background: "#EFF6FF", borderRadius: 10, borderLeft: `5px solid ${C.blue}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.blue }}>12 Girls</div>
                <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>5 wear glasses 👓<br />7 no glasses</div>
              </div>
              <div style={{ flex: 1, padding: "14px", background: "#F1F5F9", borderRadius: 10, borderLeft: `5px solid ${C.slate}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.slate }}>8 Boys</div>
                <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>3 wear glasses 👓<br />5 no glasses</div>
              </div>
            </div>

            <Reveal at={L[5]} dir="left" style={{ marginTop: 16 }}>
              <div style={{ padding: "16px", background: "#F0FDF4", borderRadius: 12, border: `2px solid ${C.green}` }}>
                <div style={{ fontSize: 18, color: C.sub }}>Selected student is known to be a Girl:</div>
                <div style={{ fontSize: 18, color: C.dark, marginTop: 4 }}>Sample space shrinks from 20 ➔ <b>12 Girls</b> only!</div>
                <div style={{ fontFamily: MONO, fontSize: 30, fontWeight: 900, color: C.green, marginTop: 8 }}>
                  P(Glasses | Girl) = 5 / 12 &nbsp;(41.7%)
                </div>
              </div>
            </Reveal>
          </Card>
        </Reveal>

        {/* Master Formula & AI Application */}
        <Reveal at={L[7]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={880} h={470} ring={C.blue} pad={28}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.blue }}>CONDITIONAL PROBABILITY FORMULA</div>

            <div style={{ margin: "20px 0", padding: "20px", background: "#EFF6FF", borderRadius: 14, textAlign: "center" }}>
              <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.dark }}>
                P(A | B) = <span style={{ color: C.blue }}>P(A ∩ B)</span> / <span style={{ color: C.purple }}>P(B)</span>
              </div>
              <div style={{ fontSize: 18, color: C.sub, marginTop: 8 }}>Read: "Probability of A given B"</div>
            </div>

            <div style={{ marginTop: 20, padding: "16px 20px", background: "#F8FAFC", borderRadius: 12, borderLeft: `6px solid ${C.blue}` }}>
              <div style={{ fontSize: 20, fontWeight: 900, color: C.blue }}>Real AI Powerhouse: Naive Bayes Classifiers!</div>
              <div style={{ fontSize: 18, color: C.dark, marginTop: 8, lineHeight: 1.5 }}>
                • <b>Spam Detection:</b> P(Spam | Contains words "Free Prize")<br />
                • <b>Medical AI:</b> P(Disease | Patient has Symptom X)<br />
                • <b>Recommendations:</b> P(Likes Movie B | Watched Movie A)
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 6: Basic Statistics (06)
   ========================================================================= */
export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  return (
    <>
      {H("06", "Basic Statistics: Mean, Median, Mode & Variance", "స్టాటిస్టిక్స్ ప్రాథమిక అంశాలు", C.amber)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="5 Pillars of Descriptive Statistics: Central Tendency & Dispersion 📊" size={32} color={C.amber} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Mean, Median, Mode */}
        <Reveal at={L[2]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={780} h={470} ring={C.blue} pad={26}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.blue }}>CENTRAL TENDENCY (DATA: 60, 70, 80, 90, 100)</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 16 }}>
              {/* Mean */}
              <div style={{ padding: "12px 18px", background: "#EFF6FF", borderRadius: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 20, fontWeight: 900, color: C.blue }}>1. Mean (Average)</span>
                  <Pill text="Mean = 80" size={18} solid color={C.blue} />
                </div>
                <div style={{ fontFamily: MONO, fontSize: 18, color: C.dark, marginTop: 4 }}>
                  (60 + 70 + 80 + 90 + 100) / 5 = 400 / 5 = <b>80</b>
                </div>
              </div>

              {/* Median */}
              <div style={{ padding: "12px 18px", background: "#F0FDF4", borderRadius: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 20, fontWeight: 900, color: C.green }}>2. Median (Middle)</span>
                  <Pill text="Median = 80" size={18} solid color={C.green} />
                </div>
                <div style={{ fontFamily: MONO, fontSize: 18, color: C.dark, marginTop: 4 }}>
                  Sorted middle value = <b>80</b> (resistant to outliers!)
                </div>
              </div>

              {/* Mode */}
              <div style={{ padding: "12px 18px", background: "#FAF5FF", borderRadius: 10 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 20, fontWeight: 900, color: C.purple }}>3. Mode (Most Frequent)</span>
                  <Pill text="Mode = 20" size={18} solid color={C.purple} />
                </div>
                <div style={{ fontFamily: MONO, fontSize: 18, color: C.dark, marginTop: 4 }}>
                  In [10, 20, 20, 30, 40], 20 appears twice = <b>20</b>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Variance & Standard Deviation Table */}
        <Reveal at={L[7]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={880} h={470} ring={C.amber} pad={26}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: C.amber }}>VARIANCE & STANDARD DEVIATION</div>
              <Pill text="Spread of Data" size={18} solid color={C.amber} />
            </div>

            {/* Deviation Table */}
            <div style={{ marginTop: 14, overflow: "hidden", borderRadius: 10, border: `2px solid ${C.line}` }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", background: "#F1F5F9", padding: "8px 14px", fontWeight: 900, fontSize: 18 }}>
                <span>Value (x)</span>
                <span>Diff (x − μ)</span>
                <span>Squared (x − μ)²</span>
              </div>
              {[
                { x: "60", d: "-20", sq: "400" },
                { x: "70", d: "-10", sq: "100" },
                { x: "80", d: "0", sq: "0" },
                { x: "90", d: "+10", sq: "100" },
                { x: "100", d: "+20", sq: "400" },
              ].map((r, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", padding: "6px 14px", fontFamily: MONO, fontSize: 17, background: i % 2 === 0 ? "#FFFFFF" : "#F8FAFC" }}>
                  <span>{r.x}</span>
                  <span style={{ color: C.sub }}>{r.d}</span>
                  <span style={{ fontWeight: 800, color: C.dark }}>{r.sq}</span>
                </div>
              ))}
            </div>

            {/* Variance & Std Dev Results */}
            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              <div style={{ flex: 1, padding: "10px", background: "#FFFBEB", borderRadius: 8, border: `2px solid ${C.amber}`, textAlign: "center" }}>
                <div style={{ fontSize: 16, color: C.sub }}>Population Variance (σ²)</div>
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.amber }}>1000 / 5 = 200</div>
              </div>
              <div style={{ flex: 1, padding: "10px", background: "#F0FDF4", borderRadius: 8, border: `2px solid ${C.green}`, textAlign: "center" }}>
                <div style={{ fontSize: 16, color: C.sub }}>Standard Deviation (σ)</div>
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.green }}>√200 ≈ 14.14</div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 7: Probability Distributions (07)
   ========================================================================= */
export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  return (
    <>
      {H("07", "Probability Distributions & Bell Curve", "ప్రాబబిలిటీ డిస్ట్రిబ్యూషన్స్", C.purple)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="How probability is distributed across possible values of a random variable 🔔" size={32} color={C.purple} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Bernoulli & Binomial Distributions */}
        <Reveal at={L[2]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={740} h={480} ring={C.blue} pad={28}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.blue }}>DISCRETE DISTRIBUTIONS</div>

            <div style={{ margin: "16px 0", padding: "16px", background: "#EFF6FF", borderRadius: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: C.blue }}>1. Bernoulli Distribution</div>
              <div style={{ fontSize: 18, color: C.dark, marginTop: 6 }}>
                Only <b>2 possible outcomes</b>: Success (1) or Failure (0).
              </div>
              <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>
                Used in AI binary classification (Spam / Not Spam).
              </div>
            </div>

            <div style={{ padding: "16px", background: "#FAF5FF", borderRadius: 12 }}>
              <div style={{ fontSize: 22, fontWeight: 900, color: C.purple }}>2. Binomial Distribution</div>
              <div style={{ fontSize: 18, color: C.dark, marginTop: 6 }}>
                Number of successes in <b>n independent trials</b>.
              </div>
              <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>
                Example: Counting the number of Heads in 10 coin tosses.
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Normal / Gaussian Bell Curve */}
        <Reveal at={L[5]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={920} h={480} ring={C.purple} pad={28}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: C.purple }}>3. NORMAL / GAUSSIAN DISTRIBUTION (BELL CURVE) ⭐</div>
              <Pill text="68-95-99.7 Rule" size={18} solid color={C.purple} />
            </div>

            {/* Bell Curve Graphic */}
            <div style={{ margin: "16px 0", height: 180, background: "#0F2A5C", borderRadius: 14, position: "relative", overflow: "hidden", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
              {/* Center Line Mean */}
              <div style={{ position: "absolute", top: 10, bottom: 0, left: "50%", width: 2, background: "#60A5FA", zIndex: 10 }} />
              <div style={{ position: "absolute", top: 12, left: "51%", color: "#93C5FD", fontFamily: MONO, fontSize: 18, fontWeight: 800 }}>Mean (μ)</div>

              {/* 68% Interval */}
              <div style={{ position: "absolute", bottom: 0, width: 260, height: 130, background: "rgba(59, 130, 246, 0.35)", borderLeft: "2px dashed #93C5FD", borderRight: "2px dashed #93C5FD" }} />
              <div style={{ position: "absolute", bottom: 10, color: "#FFFFFF", fontWeight: 900, fontSize: 20 }}>68% (±1σ)</div>

              {/* 95% Interval */}
              <div style={{ position: "absolute", bottom: 0, width: 520, height: 90, background: "rgba(147, 51, 234, 0.2)", borderLeft: "2px dashed #C084FC", borderRight: "2px dashed #C084FC" }} />
              <div style={{ position: "absolute", bottom: 40, left: "14%", color: "#E9D5FF", fontWeight: 800, fontSize: 16 }}>95% (±2σ)</div>
            </div>

            {/* Empirical Rule Summary */}
            <div style={{ display: "flex", gap: 12 }}>
              <div style={{ flex: 1, padding: "10px", background: "#EFF6FF", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 17, color: C.blue }}>
                • 68% within ±1σ
              </div>
              <div style={{ flex: 1, padding: "10px", background: "#FAF5FF", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 17, color: C.purple }}>
                • 95% within ±2σ
              </div>
              <div style={{ flex: 1, padding: "10px", background: "#F0FDF4", borderRadius: 8, textAlign: "center", fontWeight: 800, fontSize: 17, color: C.green }}>
                • 99.7% within ±3σ
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 8: Practical Python: Statistics (08)
   ========================================================================= */
export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  const code = [
    "import statistics",
    "",
    "marks = [60, 70, 80, 90, 100]",
    "",
    "mean_val = statistics.mean(marks)",
    "median_val = statistics.median(marks)",
    "print('Mean:  ', mean_val)",
    "print('Median:', median_val)",
    "",
    "numbers = [10, 20, 20, 30, 40]",
    "print('Mode:  ', statistics.mode(numbers))",
    "",
    "variance = statistics.pvariance(marks)",
    "stdev = statistics.pstdev(marks)",
    "print('Variance: ', variance)",
    "print('Std Dev:  ', round(stdev, 2))",
  ];
  return (
    <>
      {H("08", "Practical Python: Statistics Module", "Python తో Statistics లెక్కింపు", C.green)}

      <Stage
        at={L[0]}
        file="statistics_example.py"
        code={code}
        typeFrom={L[0] + 10}
        typeTo={L[4] - 10}
        hl={[
          { line: 0, from: L[1], to: L[2], color: C.cyan },
          { line: 4, from: L[3], to: L[4], color: C.blue },
          { line: 9, from: L[4], to: L[5], color: C.purple },
          { line: 12, from: L[5], to: dur - 10, color: C.amber },
        ]}
        term={[
          {
            at: L[5],
            lines: [
              T("python statistics_example.py", L[5]),
              { t: "Mean:   80", at: L[5] + 12, kind: "ok" },
              { t: "Median: 80", at: L[5] + 20, kind: "ok" },
              { t: "Mode:   20", at: L[5] + 28, kind: "ok" },
              { t: "Variance:  200", at: L[5] + 36, kind: "out" },
              { t: "Std Dev:   14.14", at: L[5] + 44, kind: "out" },
            ],
          },
        ]}
      />

      <Reveal at={L[6]} dir="scale" style={{ left: 340, top: 810 }}>
        <Pill text="Python's built-in statistics module calculates everything in milliseconds! ⚡" size={30} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 9: Practical Python: Probability Simulation (09)
   ========================================================================= */
export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  const code = [
    "import random",
    "",
    "heads = 0",
    "tails = 0",
    "",
    "for i in range(1000):",
    "    result = random.choice(['Heads', 'Tails'])",
    "    if result == 'Heads':",
    "        heads += 1",
    "    else:",
    "        tails += 1",
    "",
    "print('Total Tosses: ', 1000)",
    "print('Heads Count:  ', heads)",
    "print('Tails Count:  ', tails)",
    "print('Prob(Heads):  ', heads / 1000)",
  ];
  return (
    <>
      {H("09", "Python: Probability Simulation", "Python లో Coin Toss Simulation", C.rose)}

      <Stage
        at={L[0]}
        file="probability_simulation.py"
        code={code}
        typeFrom={L[0] + 10}
        typeTo={L[4] - 10}
        hl={[
          { line: 0, from: L[1], to: L[2], color: C.blue },
          { line: 5, from: L[3], to: L[5], color: C.green },
          { line: 12, from: L[5], to: dur - 10, color: C.rose },
        ]}
        term={[
          {
            at: L[6],
            lines: [
              T("python probability_simulation.py", L[6]),
              { t: "Total Tosses:  1000", at: L[6] + 10, kind: "out" },
              { t: "Heads Count:   508", at: L[6] + 20, kind: "ok" },
              { t: "Tails Count:   492", at: L[6] + 28, kind: "ok" },
              { t: "Prob(Heads):   0.508 ➔ Close to theoretical 0.5!", at: L[7] + 5, kind: "ok" },
            ],
          },
        ]}
      />

      <Reveal at={L[7]} out={L[8] - 4} dir="scale" style={{ left: 340, top: 810 }}>
        <Pill text="Experimental 0.508 matches theoretical 0.5 (50%) almost exactly! 🎯" size={30} solid color={C.green} />
      </Reveal>

      <Reveal at={L[8]} dir="scale" style={{ left: 340, top: 810 }}>
        <Pill text="Law of Large Numbers: More trials ➔ Experimental matches Theory! 💡" size={30} solid color={C.rose} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[6]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 10: How Probability and Statistics Help AI (10)
   ========================================================================= */
export const C10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  return (
    <>
      {H("10", "How Probability & Statistics Help AI", "AI లో Probability & Statistics పాత్ర", C.blue)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Foundations for Machine Learning, Natural Language Processing & Decision Making 🤖" size={32} color={C.blue} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 20, width: 1700 }}>
        {[
          { icon: "📧", t: "1. Spam Filtering", d: "Naive Bayes calculates word probabilities P(Spam | Words)", c: C.blue },
          { icon: "🎬", t: "2. Recommendations", d: "Statistical similarity tracking in Netflix & Amazon", c: C.purple },
          { icon: "🩺", t: "3. Medical Prediction", d: "Estimating disease risks based on patient symptoms", c: C.rose },
          { icon: "📊", t: "4. Data Analysis (EDA)", d: "Mean, variance & outlier removal before model training", c: C.amber },
          { icon: "🧠", t: "5. Machine Learning", d: "Probabilistic loss functions & classification decision thresholds", c: C.green },
        ].map((app, idx) => (
          <Reveal key={app.t} at={L[1] + idx * 4} dir="scale" style={{ position: "relative" as const }}>
            <Card w={324} h={440} ring={app.c} pad={24}>
              <div style={{ fontSize: 48 }}>{app.icon}</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: app.c, margin: "14px 0 10px" }}>{app.t}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>{app.d}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[6]} dir="scale" style={{ left: 340, top: 730 }}>
        <Pill text="Statistics helps us understand data; Probability helps us master uncertainty! 🌟" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[6]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 11: Summary, Homework and Next Video (11)
   ========================================================================= */
export const C11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  return (
    <>
      {H("11", "Summary, Homework & Next Video", "సారాంశం & హోమ్‌వర్క్", C.purple)}

      {/* 6 Practical Tasks */}
      <Reveal at={L[0]} out={L[7] - 4} dir="up" style={{ left: 110, top: 190 }}>
        <div style={{ width: 1700 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <Pill text="Practical Coding & Theory Homework 📝" size={30} color={C.blue} />
            <div style={{ fontSize: 20, fontWeight: 800, color: C.sub }}>Do not skip these 6 tasks!</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { num: "01", t: "Calculate Mean", d: "Write Python code to compute mean of 5 student marks." },
              { num: "02", t: "Find Median & Mode", d: "Use statistics module to find median and mode of list." },
              { num: "03", t: "Population Variance", d: "Compute population variance and standard deviation." },
              { num: "04", t: "1000 Dice Simulation", d: "Simulate 1000 dice rolls and compute P(Getting a 6)." },
              { num: "05", t: "Coin Simulation", d: "Simulate 1000 coin tosses and compare probability with 0.5." },
              { num: "06", t: "Theory Concepts", d: "Explain Addition, Multiplication, and Conditional rules." },
            ].map((hw) => (
              <Card key={hw.num} w={540} h={170} ring={C.blue} pad={18}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 20, fontWeight: 900, color: C.blue }}>TASK {hw.num}</span>
                  <span style={{ fontSize: 20, fontWeight: 900, color: C.dark }}>{hw.t}</span>
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: C.sub, marginTop: 8 }}>{hw.d}</div>
              </Card>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Next Video 17 Teaser */}
      <Reveal at={L[7]} dir="scale" style={{ left: 110, top: 200 }}>
        <Card w={1700} h={490} ring={C.purple} pad={36}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill text="UP NEXT · VIDEO 17 🚀" size={28} solid color={C.purple} />
            <Pill text="The Core AI Journey Begins" size={24} color={C.purple} />
          </div>

          <div style={{ fontSize: 44, fontWeight: 900, color: C.dark, margin: "26px 0 16px" }}>
            Introduction to Machine Learning: Supervised, Unsupervised & Reinforcement!
          </div>

          <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, lineHeight: 1.6, maxWidth: 1400 }}>
            We now enter Machine Learning! We will explore <b>How ML models learn from data</b>, the difference between <b>AI vs ML vs Deep Learning</b>, and start building our very first machine learning model!
          </div>

          <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
            <div style={{ padding: "14px 24px", background: "#FAF5FF", borderRadius: 12, border: `2px solid ${C.purple}`, fontSize: 22, fontWeight: 800, color: C.purple }}>
              🤖 What is Machine Learning?
            </div>
            <div style={{ padding: "14px 24px", background: "#FAF5FF", borderRadius: 12, border: `2px solid ${C.purple}`, fontSize: 22, fontWeight: 800, color: C.purple }}>
              🎯 Supervised vs Unsupervised vs RL
            </div>
            <div style={{ padding: "14px 24px", background: "#FAF5FF", borderRadius: 12, border: `2px solid ${C.purple}`, fontSize: 22, fontWeight: 800, color: C.purple }}>
              💻 Building Our First ML Model!
            </div>
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[8]} dir="scale" style={{ left: 420, top: 760 }}>
        <Pill text="Keep practicing, keep learning, and I will see you in Video 17! 🎓" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};
