import { useState } from "react";
import { DayScene } from "../ui/art/Scenes";
import { Icon } from "../ui/Icon";
import { Bars, Btn, Card, Head } from "../ui/ui";
import { JOURNEYS } from "../ui/data";
import { readLocal } from "../ui/lib";
import { send, store } from "../ui/account";
import JourneyPage from "./JourneyPage";

export default function JourneyDayPage({ id, day, onNavigate }) {
  const [checked, setChecked] = useState(false);
  const j = JOURNEYS.find((x) => x.id === id);
  const n = Number(day);
  const d = j?.days[n - 1];
  if (!d) return <JourneyPage id={id} />;

  const finish = () => {
    store("hh-days-done", [...new Set([...readLocal("hh-days-done", []), n])]);
    send(`journeys/${id}/days/${n}/`);
    onNavigate("journey", { storyId: id });
  };

  return (
    <>
      <Head title={`Day ${n} of ${j.days.length}`} back={`/journey?id=${id}`} />
      <div className="body grow" style={{ gap: 16 }}>
        <Bars total={j.days.length} done={n} />
        <div className="feature" style={{ aspectRatio: "400 / 180" }}><DayScene /><div><h2 className="display">{d.title}</h2></div></div>
        <Card><h3 className="small strong gold-text">Read</h3><p className="verse" style={{ margin: "8px 0 12px" }}>{d.verse}</p><p className="small muted">{d.ref}</p></Card>
        <Card><h3 className="small strong gold-text">Think</h3><p className="text" style={{ marginTop: 8 }}>{d.think}</p></Card>
        <button type="button" className="card gold line" aria-pressed={checked} onClick={() => setChecked(!checked)} style={{ width: "100%", textAlign: "left" }}>
          <span style={{ flex: "none", width: 32, height: 32, display: "grid", placeItems: "center", border: "2px solid var(--green)", borderRadius: 16, background: checked ? "var(--green)" : "none", color: "var(--gold-pale)" }}>{checked && <Icon name="check" size={18} width={3} />}</span>
          <span className="text">{d.act}</span>
        </button>
        <div className="actions push" style={{ paddingTop: 12 }}>
          <Btn onClick={finish}>Complete day</Btn>
          <Btn to="/prayer-new" kind="soft" icon="pray">Request prayer</Btn>
        </div>
      </div>
    </>
  );
}
