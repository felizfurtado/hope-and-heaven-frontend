import Link from "../ui/Link";
import { GriefThumb, JourneyScene, LentThumb } from "../ui/art/Scenes";
import { Icon } from "../ui/Icon";
import { Band, Bars } from "../ui/ui";
import { JOURNEYS } from "../ui/data";
import { useStored } from "../ui/account";

const NONE = [];

const THUMBS = { grief: GriefThumb, lent: LentThumb };

export default function JourneysPage() {
  const done = useStored("hh-days-done", NONE);
  const [now, ...others] = JOURNEYS;
  const total = now.days.length;
  const next = Array.from({ length: total }, (_, i) => i + 1).find((d) => !done.includes(d));

  return (
    <>
      <Band title="Journeys" text="A few quiet minutes, one day at a time." />
      <div className="body">
        <Link to={next ? `/journey-day?id=${now.id}&day=${next}` : `/journey?id=${now.id}`} className="feature" style={{ aspectRatio: "400 / 220" }}>
          <JourneyScene />
          <div><p className="small strong" style={{ color: "var(--gold-soft)" }}>{next ? `Day ${next} of ${total}` : "Finished"}</p><h2 className="title" style={{ margin: "4px 0 14px" }}>{now.title}</h2><Bars total={total} done={next || total} dark /></div>
        </Link>
        <section className="group">
          <h2 className="heading">More journeys</h2>
          <div className="stack">
            {[now, ...others].slice(1).map((j) => {
              const Thumb = THUMBS[j.id];
              return (
                <Link key={j.id} to={`/journey?id=${j.id}`} className="card line" style={{ padding: 14 }}>
                  <span className="arch s"><Thumb /></span>
                  <span className="grow"><span className="card-title">{j.title}</span><br /><span className="small muted">{j.note}</span></span>
                  <Icon name="chev" size={20} />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
