import React from "react";
import { SCENES } from "../script";
import { lineStarts } from "../timing";
import { C } from "../theme";
import { Arrow, Pill, Reveal, Sfx, StageHeading } from "../ui";
import { CodeStage } from "../lesson";
import { Diamond, FBox, RunCard, TF } from "../cond";

const CODE = ['username = input("Enter username: ")', 'password = input("Enter password: ")', "", 'if username == "admin":', '    if password == "1234":', '        print("Login successful")', "    else:", '        print("Incorrect password")', "else:", '    print("Incorrect username")'];

export const G06: React.FC<{ dur: number }> = ({ dur }) => {
  const L = lineStarts(SCENES[5].lines, dur);
  const dEnd = L[7] - 4, stageEnd = L[16] - 4;
  return (
    <>
      <StageHeading title="Nested if Statements" te="Nested if Statements" accent={C.cyan} no="nested if" />
      <Reveal at={L[1]} out={dEnd} dir="right" style={{ left: 110, top: 190 }}><Pill text="Nested if = an if statement INSIDE another if statement" size={32} solid color={C.blue} /></Reveal>
      <Reveal at={L[3]} out={dEnd} dir="right" style={{ left: 110, top: 262 }}><Pill text="🔐 Website login system" size={32} solid color={C.violet} /></Reveal>
      {/* login flow */}
      <Diamond cx={460} cy={520} size={230} text='Username correct?' at={L[4]} out={dEnd} />
      <Diamond cx={1000} cy={520} size={230} text='Password correct?' at={L[5]} out={dEnd} color={C.cyan} />
      <Arrow x1={575} y1={520} x2={880} y2={520} at={L[5]} out={dEnd} color={C.green} /><TF x={650} y={450} ok at={L[5]} out={dEnd} />
      <FBox x={1300} y={450} w={480} h={140} text="✅ Login successful" at={L[6]} out={dEnd} color={C.green} fs={36} />
      <Arrow x1={1115} y1={520} x2={1295} y2={520} at={L[6]} out={dEnd} color={C.green} /><TF x={1170} y={450} ok at={L[6]} out={dEnd} />
      <Arrow x1={460} y1={640} x2={460} y2={745} at={L[4] + 18} out={dEnd} color={C.rose} dashed /><TF x={480} y={665} ok={false} at={L[4] + 18} out={dEnd} />
      <FBox x={290} y={755} w={340} h={100} text="Incorrect username" at={L[4] + 28} out={dEnd} color={C.rose} fs={28} />
      <Arrow x1={1000} y1={640} x2={1000} y2={745} at={L[5] + 18} out={dEnd} color={C.rose} dashed /><TF x={1020} y={665} ok={false} at={L[5] + 18} out={dEnd} />
      <FBox x={830} y={755} w={340} h={100} text="Incorrect password" at={L[5] + 28} out={dEnd} color={C.rose} fs={28} />
      <Sfx name="pop" at={L[4]} /><Sfx name="pop" at={L[5]} /><Sfx name="chime" at={L[6]} vol={0.3} />
      {/* code */}
      <Sfx name="whoosh" at={L[7]} vol={0.3} />
      <Reveal at={L[7]} out={stageEnd} dir="scale" style={{ left: 110, top: 200 }}>
        <CodeStage file="nested_if.py" code={CODE} typing={[{ from: L[7] + 8, to: L[9] - 6, upto: 10 }]} fs={32} lh={43}
          hl={[{ line: 3, from: L[9], to: L[10] }, { line: 3, from: L[10], to: L[11], color: C.green }, { line: 4, from: L[11], to: L[12] }, { line: 5, from: L[12], to: L[13], color: C.green }, { line: 6, from: L[13], to: L[14], color: C.amber }, { line: 7, from: L[13], to: L[14], color: C.amber }, { line: 8, from: L[14], to: L[15], color: C.rose }, { line: 9, from: L[14], to: L[15], color: C.rose }]} />
      </Reveal>
      {[[9, "1st: check the username", C.blue], [10, 'username is "admin" → enter the 1st if block', C.green], [11, "inside it → check the password", C.cyan], [12, 'password is "1234" → Login successful', C.green], [13, "otherwise → Incorrect password", C.amber], [14, "wrong username → OUTER else runs", C.rose]].map(([ln, t, c], i, arr) => <Reveal key={ln as number} at={L[ln as number]} out={(arr[i + 1] ? L[(arr[i + 1] as unknown[])[0] as number] : L[15]) - 4} dir="up" style={{ left: 110, top: 800 }}><Pill text={t as string} size={34} solid color={c as string} /></Reveal>)}
      <Reveal at={L[15]} out={stageEnd} dir="up" style={{ left: 110, top: 800 }}><Pill text="Run with correct & wrong credentials" size={34} solid color={C.amber} /></Reveal>
      {/* runs */}
      <RunCard at={L[16]} x={110} y={230} w={850} h={330} title="Example 1" rows={[{ t: "Enter username: ", ans: "admin" }, { t: "Enter password: ", ans: "1234" }, { t: "Login successful", c: "#4ADE80" }]} ring={C.green} fs={32} />
      <RunCard at={L[17]} x={980} y={230} w={830} h={330} title="Example 2" rows={[{ t: "Enter username: ", ans: "admin" }, { t: "Enter password: ", ans: "1111" }, { t: "Incorrect password", c: "#FB7185" }]} ring={C.rose} fs={32} />
      <Reveal at={L[18]} dir="scale" style={{ left: 110, top: 640 }}><div style={{ display: "flex", gap: 20, alignItems: "center" }}><Pill text="one if INSIDE another" size={38} solid color={C.cyan} /><span style={{ fontSize: 44, fontWeight: 900 }}>=</span><Pill text="NESTED IF statement" size={38} solid color={C.blue} /></div></Reveal>
      <Sfx name="pop" at={L[16]} /><Sfx name="pop" at={L[17]} /><Sfx name="chime" at={L[18]} vol={0.35} />
    </>
  );
};
