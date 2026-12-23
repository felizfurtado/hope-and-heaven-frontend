import { useState } from "react";
import { Btn, Card, Head } from "../ui/ui";
import { ELSEWHERE, orderedHelplines } from "../config/helplines";

// Numbers come from config/helplines.js, the one place to edit them.
export default function PrayerHelpPage({ user, onNavigate }) {
  const [{ groups }] = useState(orderedHelplines);
  const [code, setCode] = useState(groups[0].code);
  const group = groups.find((g) => g.code === code);

  return (
    <>
      <Head title="Help right now" onBack={() => onNavigate(user ? "home" : "explore")} />
      <div className="body" style={{ gap: 20 }}>
        <header><h2 className="title">You matter. Please talk to someone now.</h2><p className="text" style={{ marginTop: 12 }}>If you might hurt yourself or you’re not safe, call now.</p></header>
        <div className="field"><label htmlFor="country">Country</label><select id="country" className="input" value={code} onChange={(e) => setCode(e.target.value)}>{groups.map((g) => <option key={g.code} value={g.code}>{g.country}</option>)}</select></div>
        {group.lines.map((line) => (
          <Card key={line.number} className="stack">
            <div><h3 className="strong text">{line.name}</h3><p className="muted">{line.hours}</p></div>
            <Btn href={`tel:${line.number}`} kind={/emergency|police|ambulance/i.test(line.name) ? "red" : ""} icon="phone">Call {line.display}</Btn>
            {line.canText && <Btn href={`sms:${line.number}`} kind="soft" icon="chat">Text {line.display}</Btn>}
          </Card>
        ))}
        <p className="muted">{ELSEWHERE}</p>
        <Card kind="gold"><h3 className="strong text">Can’t call?</h3><p className="text" style={{ marginTop: 4 }}>Tell someone near you: “I’m not okay. Can you stay with me?” A priest, a family member or a close friend can help.</p></Card>
        <Card kind="green"><p className="text">Lord Jesus, you are close to the broken-hearted. Stay with me now. Give me courage to reach out, and send someone to walk beside me. Amen.</p></Card>
      </div>
    </>
  );
}
