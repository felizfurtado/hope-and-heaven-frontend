import Link from "../ui/Link";
import { Icon } from "../ui/Icon";
import { Btn, Head, Tag } from "../ui/ui";
import { JOURNEYS } from "../ui/data";
import { useStored } from "../ui/account";

const NONE = [];

export default function JourneyPage({ id }) {
  const j = JOURNEYS.find((x) => x.id === id) || JOURNEYS[0];
  const done = useStored("hh-days-done", NONE);
  const next = j.days.findIndex((_, i) => !done.includes(i + 1)) + 1;

  return (
    <>
      <Head title="Journey" back="/journeys" />
      <div className="body grow">
        <header><h2 className="display">{j.title}</h2><p className="text muted" style={{ marginTop: 12 }}>{j.about}</p></header>
        {j.days.length ? (
          <div className="rows">
            {j.days.map((d, i) => {
              const n = i + 1;
              return (
                <Link key={d.title} to={`/journey-day?id=${j.id}&day=${n}`} className="row">
                  <span className="row-icon" style={{ font: "700 1rem/1 var(--serif)", background: n === next ? "var(--gold-soft)" : undefined }}>{n}</span>
                  <span className="label">{d.title}</span>
                  {done.includes(n) ? <Icon name="check" size={20} /> : n === next ? <Tag kind="gold">Today</Tag> : <Icon name="chev" size={18} />}
                </Link>
              );
            })}
          </div>
        ) : <p className="card gold text">{j.note}.</p>}
        <p className="small muted">This is spiritual support. It doesn’t replace a doctor or therapist.</p>
        {j.days.length > 0 && (
          <div className="actions push">
            <Btn to={`/journey-day?id=${j.id}&day=${next || 1}`}>{!next ? "Restart journey" : next === 1 ? "Start Day 1" : `Continue Day ${next}`}</Btn>
          </div>
        )}
      </div>
    </>
  );
}
