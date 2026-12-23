import { Btn, Card, Heart, Round, SaintArt } from "../ui/ui";
import { SAINTS } from "../ui/data";
import { share, toast } from "../ui/lib";
import { send, store, useStored } from "../ui/account";

const NONE = [];

// The six drawn saints. Their stories are part of the app.
export default function SaintPage({ id }) {
  const saint = SAINTS.find((s) => s.id === id) || SAINTS[0];
  const saved = useStored("hh-saved-saints", NONE);
  const on = saved.includes(saint.id);

  const toggle = () => {
    const next = on ? saved.filter((x) => x !== saint.id) : [...saved, saint.id];
    store("hh-saved-saints", next);
    send(`saved-saints/${saint.id}/`, on ? "DELETE" : "POST");
    toast(on ? "Removed from saved stories" : "Story saved");
  };

  return (
    <>
      <div className="hero" style={{ aspectRatio: "400 / 330" }}>
        <SaintArt saint={saint} size="Hero" />
        <div className="hero-top">
          <Round to="/saint-stories" icon="back" label="Back" kind="light" />
          <Heart on={on} kind="light" label={on ? "Remove from saved stories" : "Save story"} onClick={toggle} />
          <Round icon="share" label="Share story" kind="light" onClick={() => share(saint.name, `The story of ${saint.name}`)} />
        </div>
      </div>
      <article className="body sheet" style={{ paddingTop: 32, gap: 28 }}>
        <header><h1 className="display">{saint.name}</h1><p className="muted" style={{ marginTop: 10 }}>{saint.helps} · Feast day {saint.feast}</p></header>
        <div className="stack" style={{ gap: 18 }}>{saint.text.map((t) => <p key={t} className="text">{t}</p>)}</div>
        <Card kind="gold"><p className="verse">{saint.prayer}</p></Card>
        <div className="actions">
          <Btn to="/home">Find comfort for this</Btn>
          <Btn to="/prayer-new" kind="soft" icon="pray">Request prayer</Btn>
        </div>
      </article>
    </>
  );
}
