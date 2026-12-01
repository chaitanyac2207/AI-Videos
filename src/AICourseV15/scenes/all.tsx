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
      {H("VIDEO 15", "Calculus for AI: Functions, Limits, Derivatives & Gradients", "AI కోసం కాలిక్యులస్ ఫౌండేషన్స్", C.blue)}

      <Reveal at={L[0]} out={L[1] - 4} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="AI Foundations Series · Video 15 📈" size={34} solid color={C.blue} />
      </Reveal>

      {/* Recap of Video 14 */}
      <Reveal at={L[1]} out={L[3] - 4} dir="left" style={{ left: 110, top: 270 }}>
        <Pill text="Previous Video 14 Recap: Matrix Types, Determinants & Eigenvalues ⚡" size={32} color={C.cyan} />
      </Reveal>
      <div style={{ position: "absolute", left: 110, top: 350, display: "flex", gap: 20 }}>
        {[
          { name: "8 Matrix Types", desc: "Row, Col, Identity, Diagonal, Symmetric", c: C.blue, at: L[1] },
          { name: "Determinants", desc: "det(A) = ad - bc & invertibility check", c: C.cyan, at: L[1] + 8 },
          { name: "Matrix Inverse", desc: "A · A⁻¹ = I & solving linear equations", c: C.green, at: L[1] + 16 },
          { name: "Eigenvalues (λ)", desc: "Av = λv direction preservation & PCA", c: C.purple, at: L[1] + 24 },
        ].map((it) => (
          <Reveal key={it.name} at={it.at} out={L[3] - 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={405} h={180} pad={20} ring={it.c}>
              <div style={{ fontSize: 28, fontWeight: 900, color: it.c }}>{it.name}</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.sub, marginTop: 10 }}>{it.desc}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* 6 Key Takeaways of Video 15 */}
      <Reveal at={L[3]} dir="scale" style={{ left: 110, top: 210 }}>
        <div style={{ display: "flex", gap: 20, width: 1700 }}>
          {[
            { icon: "⚙️", title: "1. Functions", desc: "Input-output rules converting data to predictions", c: C.blue },
            { icon: "🎯", title: "2. Limits", desc: "Value behavior approaching critical points", c: C.cyan },
            { icon: "⚡", title: "3. Derivatives", desc: "Instantaneous rates of change & curve slopes", c: C.green },
            { icon: "🧭", title: "4. Gradients", desc: "Multivariable direction of steepest ascent", c: C.purple },
            { icon: "🤖", title: "5. AI Learning", desc: "Gradient Descent minimizing model loss", c: C.rose },
            { icon: "💻", title: "6. Python Code", desc: "Practical differentiation & optimization in code", c: C.amber },
          ].map((item, idx) => (
            <Card key={item.title} w={266} h={440} ring={item.c} pad={22}>
              <div style={{ fontSize: 48 }}>{item.icon}</div>
              <div style={{ fontSize: 24, fontWeight: 900, color: item.c, margin: "14px 0 10px" }}>{item.title}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>{item.desc}</div>
            </Card>
          ))}
        </div>
      </Reveal>

      <Reveal at={L[6]} dir="scale" style={{ left: 360, top: 710 }}>
        <Pill text="Calculus: The mathematical engine that makes Artificial Intelligence learn! 🚀" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[3]} vol={0.4} />
      <Sfx name="pop" at={L[6]} />
    </>
  );
};

/* =========================================================================
   SCENE 2: What is Calculus? (02)
   ========================================================================= */
export const C02: React.FC<P> = ({ dur }) => {
  const L = Ls(1, dur);
  return (
    <>
      {H("02", "What is Calculus?", "కాలిక్యులస్ అంటే ఏమిటి?", C.cyan)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Calculus is the mathematics of change and motion 📐" size={32} color={C.cyan} />
      </Reveal>

      {/* Everyday Examples */}
      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 20 }}>
        {[
          { icon: "🚗", t: "Car Velocity", d: "How quickly position changes with time", c: C.blue },
          { icon: "🌡️", t: "Temperature", d: "How heat rises and falls during the day", c: C.amber },
          { icon: "📈", t: "Company Profit", d: "How revenue changes with production volume", c: C.green },
          { icon: "🤖", t: "AI Model Loss", d: "How training errors decrease every epoch", c: C.rose, star: true },
        ].map((it, idx) => (
          <Reveal key={it.t} at={L[2] + idx * 4} dir="up" style={{ position: "relative" as const }}>
            <Card w={395} h={200} pad={20} ring={it.c}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontSize: 40 }}>{it.icon}</div>
                {it.star && <Pill text="AI Core ⭐" size={18} solid color={C.rose} />}
              </div>
              <div style={{ fontSize: 24, fontWeight: 900, color: it.c, marginTop: 8 }}>{it.t}</div>
              <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>{it.d}</div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Two Branches of Calculus */}
      <div style={{ position: "absolute", left: 110, top: 490, display: "flex", gap: 30, width: 1700 }}>
        {/* Differential Calculus */}
        <Reveal at={L[4]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={820} h={240} pad={24} ring={C.blue}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.blue }}>1. Differential Calculus ⭐</div>
              <Pill text="Used in AI" size={20} solid color={C.blue} />
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.dark, marginTop: 12 }}>
              Studies: <b>How quickly something changes (Rate of Change)</b>
            </div>
            <div style={{ fontSize: 19, color: C.sub, marginTop: 8, lineHeight: 1.5 }}>
              Measures slopes, velocities, and gradients. Powers backpropagation in Deep Learning!
            </div>
          </Card>
        </Reveal>

        {/* Integral Calculus */}
        <Reveal at={L[4]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={820} h={240} pad={24} ring={C.purple}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.purple }}>2. Integral Calculus</div>
              <Pill text="Accumulation" size={20} color={C.purple} />
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.dark, marginTop: 12 }}>
              Studies: <b>Accumulation & Area under curves</b>
            </div>
            <div style={{ fontSize: 19, color: C.sub, marginTop: 8, lineHeight: 1.5 }}>
              Calculates total distance from velocity, continuous probabilities, and distributions.
            </div>
          </Card>
        </Reveal>
      </div>

      {/* Learning Flow Strip */}
      <Reveal at={L[6]} dir="scale" style={{ left: 110, top: 760 }}>
        <div style={{ width: 1700, padding: "16px 24px", background: "#EFF6FF", borderRadius: 16, border: `2px solid ${C.blue}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 20, fontWeight: 900, color: C.blue }}>Calculus Roadmap:</span>
          {["Calculus", "Functions", "Limits", "Derivatives", "Gradients", "AI Training 🎯"].map((step, idx) => (
            <React.Fragment key={step}>
              <div style={{ padding: "8px 16px", background: "#FFFFFF", borderRadius: 10, border: `2px solid ${idx === 5 ? C.rose : C.cyan}`, fontWeight: 900, color: idx === 5 ? C.rose : C.dark, fontSize: 19 }}>
                {step}
              </div>
              {idx < 5 && <span style={{ color: C.blue, fontSize: 22, fontWeight: 900 }}>➔</span>}
            </React.Fragment>
          ))}
        </div>
      </Reveal>

      <Sfx name="pop" at={L[2]} />
      <Sfx name="pop" at={L[4]} />
      <Sfx name="chime" at={L[6]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 3: Mathematical Functions (03)
   ========================================================================= */
export const C03: React.FC<P> = ({ dur }) => {
  const L = Ls(2, dur);
  return (
    <>
      {H("03", "Mathematical Functions", "మ్యాథమెటికల్ Functions", C.blue)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="A function is a machine that transforms inputs into outputs ⚙️" size={32} color={C.blue} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Left: Input-Rule-Output Machine */}
        <Reveal at={L[1]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={780} h={470} ring={C.blue} pad={30}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.blue }}>INPUT ➔ RULE ➔ OUTPUT</div>

            <div style={{ margin: "20px 0", padding: "18px", background: "#EFF6FF", borderRadius: 14, textAlign: "center" }}>
              <div style={{ fontFamily: MONO, fontSize: 38, fontWeight: 900, color: C.dark }}>
                f(x) = <span style={{ color: C.blue }}>x²</span>
              </div>
              <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>f = function, x = input, x² = square rule</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20 }}>
              <Reveal at={L[3]} dir="left" style={{ position: "relative" as const }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 18px", background: "#F8FAFC", borderRadius: 10 }}>
                  <Pill text="x = 2" size={18} solid color={C.blue} />
                  <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.dark }}>f(2) = 2² = <b style={{ color: C.blue }}>4</b></span>
                </div>
              </Reveal>

              <Reveal at={L[4]} dir="left" style={{ position: "relative" as const }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 18px", background: "#F8FAFC", borderRadius: 10 }}>
                  <Pill text="x = 3" size={18} solid color={C.green} />
                  <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.dark }}>f(3) = 3² = <b style={{ color: C.green }}>9</b></span>
                </div>
              </Reveal>

              <Reveal at={L[4]} dir="left" style={{ position: "relative" as const }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "12px 18px", background: "#F8FAFC", borderRadius: 10 }}>
                  <Pill text="x = 4" size={18} solid color={C.purple} />
                  <span style={{ fontFamily: MONO, fontSize: 24, fontWeight: 800, color: C.dark }}>f(4) = 4² = <b style={{ color: C.purple }}>16</b></span>
                </div>
              </Reveal>
            </div>
          </Card>
        </Reveal>

        {/* Right: 4 Types of Functions */}
        <Reveal at={L[5]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={880} h={470} ring={C.cyan} pad={30}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.cyan }}>COMMON FUNCTION FAMILIES</div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 18 }}>
              {/* 1. Linear */}
              <div style={{ padding: "16px", background: "#F0FDF4", borderRadius: 12, borderLeft: `5px solid ${C.green}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.green }}>1. Linear Function</div>
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.dark, marginTop: 6 }}>f(x) = 2x + 3</div>
                <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>f(2) = 2(2) + 3 = 7</div>
              </div>

              {/* 2. Quadratic */}
              <div style={{ padding: "16px", background: "#EFF6FF", borderRadius: 12, borderLeft: `5px solid ${C.blue}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.blue }}>2. Quadratic Function</div>
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.dark, marginTop: 6 }}>f(x) = x²</div>
                <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>f(3) = 9 (Parabolic curve)</div>
              </div>

              {/* 3. Cubic */}
              <div style={{ padding: "16px", background: "#FAF5FF", borderRadius: 12, borderLeft: `5px solid ${C.purple}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.purple }}>3. Cubic Function</div>
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.dark, marginTop: 6 }}>f(x) = x³</div>
                <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>f(2) = 2³ = 8</div>
              </div>

              {/* 4. Exponential */}
              <div style={{ padding: "16px", background: "#FFF1F2", borderRadius: 12, borderLeft: `5px solid ${C.rose}` }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: C.rose }}>4. Exponential Function</div>
                <div style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.dark, marginTop: 6 }}>f(x) = 2ˣ</div>
                <div style={{ fontSize: 16, color: C.sub, marginTop: 4 }}>f(3) = 2³ = 8 (Rapid growth)</div>
              </div>
            </div>

            <Reveal at={L[8]} dir="scale" style={{ marginTop: 22 }}>
              <div style={{ padding: "14px 20px", background: "#EFF6FF", borderRadius: 12, border: `2px solid ${C.blue}`, fontSize: 19, fontWeight: 800, color: C.blue }}>
                💡 In AI, Neural Networks are deep composite mathematical functions mapping raw features into predictions!
              </div>
            </Reveal>
          </Card>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="pop" at={L[5]} />
      <Sfx name="chime" at={L[8]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 4: What is a Limit? (04)
   ========================================================================= */
export const C04: React.FC<P> = ({ dur }) => {
  const L = Ls(3, dur);
  return (
    <>
      {H("04", "What is a Limit?", "Limit అంటే ఏమిటి?", C.purple)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="A limit describes the value a function approaches near a target 🎯" size={32} color={C.purple} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Left: Continuous approach f(x) = x + 2 as x -> 3 */}
        <Reveal at={L[2]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={820} h={470} ring={C.blue} pad={30}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.blue }}>APPROACHING A VALUE: f(x) = x + 2</div>

            <div style={{ margin: "16px 0", padding: "16px", background: "#EFF6FF", borderRadius: 12, textAlign: "center" }}>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.dark }}>
                lim<sub style={{ fontSize: 22 }}>x ➔ 3</sub> (x + 2) = <span style={{ color: C.blue }}>5</span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
              {[
                { x: "2.9", out: "4.9", dist: "Close" },
                { x: "2.99", out: "4.99", dist: "Closer" },
                { x: "2.999", out: "4.999", dist: "Extremely close ➔ 5" },
              ].map((r, i) => (
                <div key={r.x} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 18px", background: "#F8FAFC", borderRadius: 10 }}>
                  <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 800 }}>x = {r.x}</span>
                  <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.blue }}>f(x) = {r.out}</span>
                  <Pill text={r.dist} size={16} color={C.blue} />
                </div>
              ))}
            </div>

            <div style={{ fontSize: 18, color: C.sub, marginTop: 16 }}>
              As input x gets infinitely close to 3, the output reaches 5!
            </div>
          </Card>
        </Reveal>

        {/* Right: The Undefined Hole case (x^2 - 4)/(x - 2) */}
        <Reveal at={L[5]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={840} h={470} ring={C.rose} pad={30}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.rose }}>THE UNDEFINED CASE (HOLE RESOLUTION)</div>

            <div style={{ margin: "16px 0", padding: "16px", background: "#FFF1F2", borderRadius: 12 }}>
              <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.dark, textAlign: "center" }}>
                f(x) = (x² − 4) / (x − 2)
              </div>
              <div style={{ fontSize: 18, color: C.rose, textAlign: "center", marginTop: 6, fontWeight: 800 }}>
                If x = 2 directly: (4 − 4)/(2 − 2) = 0/0 (Undefined!)
              </div>
            </div>

            <Reveal at={L[7]} dir="up" style={{ marginTop: 16 }}>
              <div style={{ padding: "16px 20px", background: "#F0FDF4", borderRadius: 12, border: `2px solid ${C.green}` }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: C.green }}>Algebraic Simplification:</div>
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.dark, marginTop: 6 }}>
                  (x − 2)(x + 2) / (x − 2) = <span style={{ color: C.green }}>x + 2</span> &nbsp;(for x ≠ 2)
                </div>
                <div style={{ fontFamily: MONO, fontSize: 28, fontWeight: 900, color: C.green, marginTop: 10 }}>
                  lim<sub style={{ fontSize: 20 }}>x ➔ 2</sub> [(x² − 4)/(x − 2)] = <span style={{ textDecoration: "underline" }}>4</span>
                </div>
              </div>
            </Reveal>

            <div style={{ fontSize: 18, color: C.sub, marginTop: 16, fontWeight: 700 }}>
              💡 Limits allow us to inspect behaviors right at the boundary where direct division by zero would otherwise fail!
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
   SCENE 5: What is a Derivative? (05)
   ========================================================================= */
export const C05: React.FC<P> = ({ dur }) => {
  const L = Ls(4, dur);
  return (
    <>
      {H("05", "What is a Derivative?", "Derivative & Rate of Change", C.green)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="A derivative measures the instantaneous rate of change (curve slope) ⚡" size={32} color={C.green} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Left: Intuition + Example f(x) = x^2 */}
        <Reveal at={L[1]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={780} h={470} ring={C.green} pad={28}>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.green }}>INSTANTANEOUS SLOPE: f(x) = x²</div>

            <div style={{ margin: "16px 0", padding: "16px", background: "#F0FDF4", borderRadius: 14, textAlign: "center" }}>
              <div style={{ fontFamily: MONO, fontSize: 32, fontWeight: 900, color: C.dark }}>
                f'(x) = <span style={{ color: C.green }}>2x</span> &nbsp; (Derivative of x²)
              </div>
            </div>

            <div style={{ display: "flex", gap: 14, marginTop: 14 }}>
              {[
                { x: "2", slope: "4", c: C.blue },
                { x: "3", slope: "6", c: C.green },
                { x: "4", slope: "8", c: C.purple },
              ].map((pt) => (
                <div key={pt.x} style={{ flex: 1, padding: "14px", background: "#F8FAFC", borderRadius: 12, borderTop: `4px solid ${pt.c}`, textAlign: "center" }}>
                  <div style={{ fontSize: 18, color: C.sub }}>At x = {pt.x}</div>
                  <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 900, color: pt.c, marginTop: 4 }}>Slope = {pt.slope}</div>
                </div>
              ))}
            </div>

            {/* Geometric tangent visualization */}
            <Reveal at={L[6]} dir="scale" style={{ marginTop: 18 }}>
              <div style={{ height: 130, background: "#0F2A5C", borderRadius: 12, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", left: 40, top: 20, color: "#9CC1FF", fontFamily: MONO, fontSize: 18 }}>Parabolic Curve y = x² with Tangent Lines</div>
                {/* Tangent slope lines */}
                <div style={{ position: "absolute", left: 180, top: 70, width: 200, height: 3, background: C.blue, transform: "rotate(-25deg)" }} />
                <div style={{ position: "absolute", left: 380, top: 60, width: 200, height: 3, background: C.green, transform: "rotate(-45deg)" }} />
                <div style={{ position: "absolute", left: 560, top: 50, width: 200, height: 3, background: C.purple, transform: "rotate(-65deg)" }} />
                <div style={{ position: "absolute", right: 20, bottom: 10, color: "#4ADE80", fontSize: 16, fontWeight: 800 }}>Steeper curve = Higher derivative!</div>
              </div>
            </Reveal>
          </Card>
        </Reveal>

        {/* Right: 4 Fundamental Derivative Rules */}
        <Reveal at={L[7]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={880} h={470} ring={C.blue} pad={28}>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.blue }}>4 FUNDAMENTAL DIFFERENTIATION RULES</div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 14 }}>
              {/* Rule 1 */}
              <Reveal at={L[8]} dir="up" style={{ position: "relative" as const }}>
                <div style={{ padding: "14px", background: "#F1F5F9", borderRadius: 10, borderLeft: `4px solid ${C.slate}` }}>
                  <div style={{ fontSize: 18, fontWeight: 900, color: C.slate }}>Rule 1: Constant Rule</div>
                  <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.dark, marginTop: 4 }}>f(x) = 5 ➔ f'(x) = 0</div>
                  <div style={{ fontSize: 14, color: C.sub }}>Constants do not change</div>
                </div>
              </Reveal>

              {/* Rule 2 */}
              <Reveal at={L[9]} dir="up" style={{ position: "relative" as const }}>
                <div style={{ padding: "14px", background: "#EFF6FF", borderRadius: 10, borderLeft: `4px solid ${C.blue}` }}>
                  <div style={{ fontSize: 18, fontWeight: 900, color: C.blue }}>Rule 2: Power Rule ⭐</div>
                  <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.dark, marginTop: 4 }}>d/dx(xⁿ) = n·xⁿ⁻¹</div>
                  <div style={{ fontSize: 14, color: C.sub }}>x³ ➔ 3x² | x⁴ ➔ 4x³</div>
                </div>
              </Reveal>

              {/* Rule 3 */}
              <Reveal at={L[10]} dir="up" style={{ position: "relative" as const }}>
                <div style={{ padding: "14px", background: "#F0FDF4", borderRadius: 10, borderLeft: `4px solid ${C.green}` }}>
                  <div style={{ fontSize: 18, fontWeight: 900, color: C.green }}>Rule 3: Constant Multiple</div>
                  <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.dark, marginTop: 4 }}>d/dx(5x²) = 5·(2x) = 10x</div>
                  <div style={{ fontSize: 14, color: C.sub }}>Scale by coefficient</div>
                </div>
              </Reveal>

              {/* Rule 4 */}
              <Reveal at={L[10]} dir="up" style={{ position: "relative" as const }}>
                <div style={{ padding: "14px", background: "#FAF5FF", borderRadius: 10, borderLeft: `4px solid ${C.purple}` }}>
                  <div style={{ fontSize: 18, fontWeight: 900, color: C.purple }}>Rule 4: Sum Rule</div>
                  <div style={{ fontFamily: MONO, fontSize: 20, fontWeight: 800, color: C.dark, marginTop: 4 }}>d/dx(x² + 3x + 5) = 2x + 3</div>
                  <div style={{ fontSize: 14, color: C.sub }}>Differentiate each term</div>
                </div>
              </Reveal>
            </div>

            <div style={{ marginTop: 18, padding: "12px 18px", background: "#EFF6FF", borderRadius: 10, fontSize: 18, fontWeight: 800, color: C.blue }}>
              ⚡ Every gradient in Deep Learning is calculated using these exact derivative rules!
            </div>
          </Card>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="pop" at={L[7]} />
      <Sfx name="chime" at={L[9]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 6: Understanding Derivatives with Python (06)
   ========================================================================= */
export const C06: React.FC<P> = ({ dur }) => {
  const L = Ls(5, dur);
  const code = [
    "def function(x):",
    "    return x * x",
    "",
    "def derivative(x):",
    "    return 2 * x",
    "",
    "x = 5",
    "result = function(x)",
    "slope = derivative(x)",
    "",
    "print('Function value:', result)",
    "print('Derivative:    ', slope)",
  ];
  return (
    <>
      {H("06", "Understanding Derivatives with Python", "Python లో Derivatives కోడింగ్", C.amber)}

      <Stage
        at={L[1]}
        file="derivative.py"
        code={code}
        typeFrom={L[1] + 10}
        typeTo={L[4] - 10}
        hl={[
          { line: 0, from: L[3], to: L[4], color: C.blue },
          { line: 3, from: L[3], to: L[4], color: C.green },
          { line: 6, from: L[4], to: L[6], color: C.amber },
          { line: 10, from: L[5], to: dur - 10, color: C.purple },
        ]}
        term={[
          {
            at: L[5],
            lines: [
              T("python derivative.py", L[5]),
              { t: "Function value: 25", at: L[5] + 15, kind: "ok" },
              { t: "Derivative:     10", at: L[5] + 28, kind: "ok" },
            ],
          },
        ]}
      />

      <Reveal at={L[6]} out={L[7] - 4} dir="scale" style={{ left: 340, top: 810 }}>
        <Pill text="At x = 5: Function value is 25, and instantaneous curve slope is 10! 🎯" size={30} solid color={C.green} />
      </Reveal>

      <Reveal at={L[7]} dir="scale" style={{ left: 340, top: 810 }}>
        <Pill text="Modern AI libraries (PyTorch Autograd) compute these derivatives automatically! 💡" size={30} solid color={C.purple} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 7: What is a Gradient? (07)
   ========================================================================= */
export const C07: React.FC<P> = ({ dur }) => {
  const L = Ls(6, dur);
  return (
    <>
      {H("07", "What is a Gradient?", "Gradient & Partial Derivatives", C.purple)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Gradient (∇f): Multivariable vector pointing in the direction of steepest ascent 🧭" size={32} color={C.purple} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Left: Mathematical Definition & Vector */}
        <Reveal at={L[2]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={780} h={470} ring={C.purple} pad={28}>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.purple }}>MULTIVARIABLE FUNCTION: f(x, y) = x² + y²</div>

            <div style={{ margin: "16px 0", padding: "18px", background: "#FAF5FF", borderRadius: 14, textAlign: "center" }}>
              <div style={{ fontFamily: MONO, fontSize: 36, fontWeight: 900, color: C.dark }}>
                ∇f = <span style={{ color: C.purple }}>[ ∂f/∂x, &nbsp;∂f/∂y ]</span>
              </div>
              <div style={{ fontSize: 18, color: C.sub, marginTop: 6 }}>Read as: "del f" or "gradient of f"</div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
              <div style={{ padding: "12px 18px", background: "#F8FAFC", borderRadius: 10, display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 20, color: C.sub }}>Partial derivative w.r.t x:</span>
                <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.blue }}>∂f/∂x = 2x</span>
              </div>
              <div style={{ padding: "12px 18px", background: "#F8FAFC", borderRadius: 10, display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: 20, color: C.sub }}>Partial derivative w.r.t y:</span>
                <span style={{ fontFamily: MONO, fontSize: 22, fontWeight: 900, color: C.green }}>∂f/∂y = 2y</span>
              </div>
              <div style={{ padding: "14px 18px", background: "#EFF6FF", borderRadius: 12, border: `2px solid ${C.blue}` }}>
                <div style={{ fontFamily: MONO, fontSize: 24, fontWeight: 900, color: C.dark }}>
                  ∇f = [ 2x, &nbsp;2y ]
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Right: Numerical Evaluation & 3D Intuition */}
        <Reveal at={L[7]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={880} h={470} ring={C.blue} pad={28}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: C.blue }}>NUMERICAL EVALUATION AT (3, 4)</div>
              <Pill text="∇f = [6, 8]" size={20} solid color={C.blue} />
            </div>

            <div style={{ margin: "16px 0", padding: "16px", background: "#F1F5F9", borderRadius: 12 }}>
              <div style={{ fontFamily: MONO, fontSize: 26, fontWeight: 800, color: C.dark }}>
                At point (x=3, y=4):<br />
                ∇f = [ 2(3), &nbsp;2(4) ] = <b style={{ color: C.blue }}>[ 6, &nbsp;8 ]</b>
              </div>
            </div>

            {/* 3D bowl visualization graphic */}
            <Reveal at={L[8]} dir="scale" style={{ marginTop: 14 }}>
              <div style={{ height: 180, background: "#0F2A5C", borderRadius: 14, position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* Concentric rings representing 3D contour bowl */}
                <div style={{ width: 140, height: 70, borderRadius: "50%", border: "2px solid #38BDF8", position: "absolute" }} />
                <div style={{ width: 260, height: 120, borderRadius: "50%", border: "2px solid #1E40AF", position: "absolute" }} />
                <div style={{ width: 380, height: 160, borderRadius: "50%", border: "2px solid #1E293B", position: "absolute" }} />
                {/* Gradient Arrow */}
                <div style={{ position: "absolute", left: "50%", top: "50%", width: 120, height: 4, background: C.rose, transformOrigin: "0 50%", transform: "rotate(-35deg)" }}>
                  <div style={{ position: "absolute", right: -4, top: -8, fontSize: 20 }}>➔</div>
                </div>
                <div style={{ position: "absolute", right: 40, top: 20, fontFamily: MONO, fontSize: 20, fontWeight: 900, color: C.rose }}>
                  ∇f = Steepest Increase Direction! ↗
                </div>
              </div>
            </Reveal>

            <div style={{ fontSize: 18, color: C.sub, marginTop: 14, fontWeight: 700 }}>
              To minimize loss in AI, we step in the <b>opposite direction (−∇f)</b>!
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
   SCENE 8: How Calculus Helps AI Learn (08)
   ========================================================================= */
export const C08: React.FC<P> = ({ dur }) => {
  const L = Ls(7, dur);
  return (
    <>
      {H("08", "How Calculus Helps AI Learn", "AI లెర్నింగ్ లో Calculus పాత్ర", C.rose)}

      <Reveal at={L[0]} dir="right" style={{ left: 110, top: 190 }}>
        <Pill text="Gradient Descent: The optimization algorithm that trains AI models 🤖" size={32} color={C.rose} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", gap: 30, width: 1700 }}>
        {/* Left: House Price Error & 5 Steps */}
        <Reveal at={L[1]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={780} h={470} ring={C.rose} pad={26}>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.rose }}>LOSS REDUCTION: HOUSE PRICE EXAMPLE</div>

            <div style={{ display: "flex", gap: 14, margin: "14px 0" }}>
              <div style={{ flex: 1, padding: "12px", background: "#F1F5F9", borderRadius: 10, textAlign: "center" }}>
                <div style={{ fontSize: 16, color: C.sub }}>Actual Price</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.dark }}>₹50 Lakh</div>
              </div>
              <div style={{ flex: 1, padding: "12px", background: "#F1F5F9", borderRadius: 10, textAlign: "center" }}>
                <div style={{ fontSize: 16, color: C.sub }}>Predicted Price</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.blue }}>₹40 Lakh</div>
              </div>
              <div style={{ flex: 1, padding: "12px", background: "#FFF1F2", borderRadius: 10, textAlign: "center", border: `2px solid ${C.rose}` }}>
                <div style={{ fontSize: 16, color: C.rose, fontWeight: 800 }}>Error / Loss</div>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.rose }}>₹10 Lakh!</div>
              </div>
            </div>

            <div style={{ fontSize: 20, fontWeight: 800, color: C.dark, margin: "14px 0 8px" }}>The 5 Steps of Gradient Descent:</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                "1. Make a prediction using current model parameters",
                "2. Calculate the loss (error) compared to ground truth",
                "3. Compute the gradient of loss (how error changes)",
                "4. Update parameters opposite to gradient: θ - α∇J",
                "5. Repeat until loss is minimized!",
              ].map((step, idx) => (
                <div key={idx} style={{ padding: "8px 14px", background: "#F8FAFC", borderRadius: 8, fontSize: 17, fontWeight: 700, color: C.dark }}>
                  {step}
                </div>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* Right: Master Equation & Learning Rate */}
        <Reveal at={L[7]} dir="scale" style={{ position: "relative" as const }}>
          <Card w={880} h={470} ring={C.blue} pad={26}>
            <div style={{ fontSize: 22, fontWeight: 800, color: C.blue }}>THE GRADIENT DESCENT UPDATE RULE</div>

            <div style={{ margin: "14px 0", padding: "18px", background: "#EFF6FF", borderRadius: 14, textAlign: "center", border: `2px solid ${C.blue}` }}>
              <div style={{ fontFamily: MONO, fontSize: 34, fontWeight: 900, color: C.dark }}>
                θ<sub style={{ fontSize: 22 }}>new</sub> = θ<sub style={{ fontSize: 22 }}>old</sub> − <span style={{ color: C.amber }}>α</span> · <span style={{ color: C.rose }}>∇J(θ)</span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Pill text="θ" size={20} solid color={C.blue} />
                <span style={{ fontSize: 19, fontWeight: 700 }}>Model Weights / Parameters</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Pill text="α" size={20} solid color={C.amber} />
                <span style={{ fontSize: 19, fontWeight: 700 }}>Learning Rate (Step size controller)</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Pill text="∇J(θ)" size={20} solid color={C.rose} />
                <span style={{ fontSize: 19, fontWeight: 700 }}>Gradient of Loss Function</span>
              </div>
            </div>

            {/* Learning Rate Comparison */}
            <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
              <div style={{ flex: 1, padding: "10px", background: "#FEF2F2", borderRadius: 8, borderLeft: `4px solid ${C.rose}` }}>
                <div style={{ fontSize: 16, fontWeight: 900, color: C.rose }}>Too Large α</div>
                <div style={{ fontSize: 14, color: C.sub }}>Overshoots & diverges</div>
              </div>
              <div style={{ flex: 1, padding: "10px", background: "#FEF9C3", borderRadius: 8, borderLeft: `4px solid ${C.amber}` }}>
                <div style={{ fontSize: 16, fontWeight: 900, color: C.amber }}>Too Small α</div>
                <div style={{ fontSize: 14, color: C.sub }}>Takes forever to learn</div>
              </div>
              <div style={{ flex: 1, padding: "10px", background: "#F0FDF4", borderRadius: 8, borderLeft: `4px solid ${C.green}` }}>
                <div style={{ fontSize: 16, fontWeight: 900, color: C.green }}>Optimal α ⭐</div>
                <div style={{ fontSize: 14, color: C.sub }}>Fast & stable minimum</div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 9: Practical Python: Gradient Descent (09)
   ========================================================================= */
export const C09: React.FC<P> = ({ dur }) => {
  const L = Ls(8, dur);
  const code = [
    "def function(x):",
    "    return x * x",
    "",
    "def gradient(x):",
    "    return 2 * x",
    "",
    "x = 10",
    "learning_rate = 0.1",
    "",
    "for step in range(10):",
    "    slope = gradient(x)",
    "    x = x - learning_rate * slope",
    "    print(f'Step {step+1:02d} | X: {x:.3f} | Loss: {function(x):.4f}')",
  ];
  return (
    <>
      {H("09", "Python: Gradient Descent Implementation", "Python లో Gradient Descent కోడింగ్", C.green)}

      <Stage
        at={L[0]}
        file="gradient_descent.py"
        code={code}
        typeFrom={L[0] + 10}
        typeTo={L[4] - 10}
        hl={[
          { line: 0, from: L[1], to: L[2], color: C.blue },
          { line: 3, from: L[2], to: L[3], color: C.green },
          { line: 6, from: L[3], to: L[4], color: C.amber },
          { line: 9, from: L[4], to: dur - 10, color: C.rose },
        ]}
        term={[
          {
            at: L[5],
            lines: [
              T("python gradient_descent.py", L[5]),
              { t: "Step 01 | X: 8.000 | Loss: 64.0000", at: L[6] + 5, kind: "ok" },
              { t: "Step 02 | X: 6.400 | Loss: 40.9600", at: L[7] + 5, kind: "ok" },
              { t: "Step 03 | X: 5.120 | Loss: 26.2144", at: L[7] + 18, kind: "ok" },
              { t: "Step 04 | X: 4.096 | Loss: 16.7772", at: L[7] + 30, kind: "out" },
              { t: "Step 05 | X: 3.277 | Loss: 10.7374", at: L[8] + 5, kind: "out" },
              { t: "Step 10 | X: 1.074 | Loss: 1.1529 ➔ Minimum Approached!", at: L[8] + 25, kind: "ok" },
            ],
          },
        ]}
      />

      <Reveal at={L[6]} out={L[8] - 4} dir="scale" style={{ left: 340, top: 810 }}>
        <Pill text="Step 1: Loss drops from 100 ➔ 64! Step 2: Drops to 40.96! 📉" size={30} solid color={C.green} />
      </Reveal>

      <Reveal at={L[8]} dir="scale" style={{ left: 340, top: 810 }}>
        <Pill text="Every neural network and deep learning model learns using this exact principle! 🌟" size={30} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[6]} vol={0.4} />
      <Sfx name="pop" at={L[8]} />
    </>
  );
};

/* =========================================================================
   SCENE 10: Video Summary (10)
   ========================================================================= */
export const C10: React.FC<P> = ({ dur }) => {
  const L = Ls(9, dur);
  return (
    <>
      {H("10", "Video Summary & Key Takeaways", "వీడియో సారాంశం", C.blue)}

      <Reveal at={L[0]} dir="down" style={{ left: 110, top: 190 }}>
        <Pill text="Video 15 Calculus Milestones Achieved 🏆" size={32} solid color={C.blue} />
      </Reveal>

      <div style={{ position: "absolute", left: 110, top: 260, display: "flex", flexWrap: "wrap", gap: 16, width: 1700 }}>
        {[
          "Calculus: Mathematics of Change",
          "Functions: Machine Mapping Inputs ➔ Outputs",
          "Limits: Approaching Critical Points",
          "Derivatives: Instantaneous Rate of Change",
          "Power Rule: d/dx(xⁿ) = n·xⁿ⁻¹",
          "Gradients: Multivariable Vectors (∇f)",
          "Gradient Descent: θ = θ - α∇J",
          "Python Implementation: Loss Minimization",
        ].map((item, idx) => (
          <Reveal key={item} at={L[1] + idx * 4} dir="scale" style={{ position: "relative" as const }}>
            <div style={{ padding: "16px 24px", background: "#FFFFFF", borderRadius: 14, border: `2px solid ${C.blue}`, fontSize: 22, fontWeight: 800, color: C.dark, boxShadow: "0 4px 12px rgba(20,70,160,0.08)" }}>
              ✅ {item}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal at={L[5]} dir="scale" style={{ left: 340, top: 760 }}>
        <Pill text="These mathematical principles are the bedrock of all Modern Machine Learning! 🚀" size={32} solid color={C.green} />
      </Reveal>

      <Sfx name="pop" at={L[1]} />
      <Sfx name="chime" at={L[5]} vol={0.4} />
    </>
  );
};

/* =========================================================================
   SCENE 11: Homework and Next Video (11)
   ========================================================================= */
export const C11: React.FC<P> = ({ dur }) => {
  const L = Ls(10, dur);
  return (
    <>
      {H("11", "Homework & Next Video", "హోమ్‌వర్క్ & తర్వాతి వీడియో", C.purple)}

      {/* 4 Practical Tasks */}
      <Reveal at={L[0]} out={L[7] - 4} dir="up" style={{ left: 110, top: 190 }}>
        <div style={{ width: 1700 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <Pill text="Practical Coding & Theory Homework 📝" size={30} color={C.blue} />
            <div style={{ fontSize: 20, fontWeight: 800, color: C.sub }}>Do not skip these practice tasks!</div>
          </div>

          <div style={{ display: "flex", gap: 20 }}>
            {[
              { num: "01", t: "Cubic Function", d: "Write Python program to calculate f(x) = x³ for any input." },
              { num: "02", t: "Cubic Derivative", d: "Write program to calculate f'(x) = 3x² and evaluate at x=3." },
              { num: "03", t: "Gradient Descent", d: "Implement Gradient Descent for f(x) = x² completely by yourself." },
              { num: "04", t: "Tuning Learning Rate", d: "Change α to 0.01 and 0.5. Observe the convergence speed!" },
            ].map((hw) => (
              <Card key={hw.num} w={405} h={360} ring={C.blue} pad={24}>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.blue }}>TASK {hw.num}</div>
                <div style={{ fontSize: 24, fontWeight: 900, color: C.dark, margin: "14px 0" }}>{hw.t}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: C.sub, lineHeight: 1.5 }}>{hw.d}</div>
              </Card>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Next Video 16 Teaser */}
      <Reveal at={L[7]} dir="scale" style={{ left: 110, top: 200 }}>
        <Card w={1700} h={490} ring={C.purple} pad={36}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill text="UP NEXT · VIDEO 16 🚀" size={28} solid color={C.purple} />
            <Pill text="Mathematical Foundations for AI" size={24} color={C.purple} />
          </div>

          <div style={{ fontSize: 44, fontWeight: 900, color: C.dark, margin: "26px 0 16px" }}>
            Probability & Statistics for AI: Distributions, Mean, Variance & Bayes' Theorem!
          </div>

          <div style={{ fontSize: 24, fontWeight: 700, color: C.sub, lineHeight: 1.6, maxWidth: 1400 }}>
            Data in real life is filled with uncertainty. We will master <b>Probability, Mean, Median, Mode, Variance, Standard Deviation, Probability Distributions</b>, and how AI handles uncertainty!
          </div>

          <div style={{ display: "flex", gap: 20, marginTop: 30 }}>
            <div style={{ padding: "14px 24px", background: "#FAF5FF", borderRadius: 12, border: `2px solid ${C.purple}`, fontSize: 22, fontWeight: 800, color: C.purple }}>
              🎲 Probability Foundations
            </div>
            <div style={{ padding: "14px 24px", background: "#FAF5FF", borderRadius: 12, border: `2px solid ${C.purple}`, fontSize: 22, fontWeight: 800, color: C.purple }}>
              📊 Mean, Median, Variance & Std Dev
            </div>
            <div style={{ padding: "14px 24px", background: "#FAF5FF", borderRadius: 12, border: `2px solid ${C.purple}`, fontSize: 22, fontWeight: 800, color: C.purple }}>
              🧠 Bayes' Theorem & Machine Learning
            </div>
          </div>
        </Card>
      </Reveal>

      <Reveal at={L[8]} dir="scale" style={{ left: 420, top: 760 }}>
        <Pill text="Keep practicing, keep learning, and I will see you in Video 16! 🎓" size={32} solid color={C.blue} />
      </Reveal>

      <Sfx name="pop" at={L[0]} />
      <Sfx name="chime" at={L[7]} vol={0.4} />
    </>
  );
};
