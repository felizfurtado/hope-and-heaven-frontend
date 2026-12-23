import { useCallback, useEffect, useState } from "react";
import Link from "../ui/Link";
import { Band, Btn, Paged, SaintArt, Tag } from "../ui/ui";
import CategoryPick from "../ui/CategoryPick";
import { SAINTS } from "../ui/data";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import timeAgo from "../components/prayer/timeAgo";
import { categoryLabel, getCommunityMe, listSaintStories, listStories, saintImage } from "../services/community";
import { drawnSaint } from "../ui/lib";

const Excerpt = ({ children }) => (
  <p className="muted" style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{children}</p>
);

function People({ category }) {
  const fetchPage = useCallback((cursor) => listStories(cursor, category), [category]);
  const list = usePagedPrayers(fetchPage);
  return (
    <Paged
      list={list}
      empty={category ? "No stories in this category yet." : "Be the first to share your story."}
      render={(item) => (
        <Link key={item.id} to={`/story?id=${item.id}`} className="card">
          <Tag>{categoryLabel(item.category)}</Tag>
          <h2 className="card-title" style={{ margin: "14px 0 6px", overflowWrap: "anywhere" }}>{item.title}</h2>
          <Excerpt>{item.excerpt}</Excerpt>
          <p className="tiny muted" style={{ marginTop: 10 }}>{item.name} · {timeAgo(item.created_at)}{item.state ? " · Not public" : ""}</p>
        </Link>
      )}
    />
  );
}

// Saint stories posted in the app, shown under the drawn saints.
function MoreSaints() {
  const list = usePagedPrayers(listSaintStories);
  if (list.loading || list.error || !list.items.length) return null;
  return (
    <section className="group">
      <h2 className="heading">More saint stories</h2>
      <Paged
        list={list}
        render={(item) => (
          <Link key={item.id} to={`/saint-story?id=${item.id}`} className="card line" style={{ padding: 14 }}>
            {item.saint_slug && !drawnSaint(item.saint_slug) && <span className="arch s"><img src={saintImage(item.saint_slug)} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></span>}
            <span className="grow"><span className="card-title">{item.title}</span><br /><span className="small muted">{item.saint_name} · {item.minutes} min read</span></span>
          </Link>
        )}
      />
    </section>
  );
}

// kind: "hope" (the People tab) or "saint" (the Saints tab).
export default function StoriesPage({ kind }) {
  const saints = kind === "saint";
  const [category, setCategory] = useState("");
  const [canModerate, setCanModerate] = useState(false);
  const [today] = useState(() => SAINTS[Math.floor(Date.now() / 864e5) % SAINTS.length]);

  useEffect(() => {
    if (!saints) return undefined;
    let cancelled = false;
    getCommunityMe()
      .then((d) => !cancelled && setCanModerate(Boolean(d?.can_add_saint_story)))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [saints]);

  return (
    <>
      <Band title="Stories of Hope" text="They went through it too."
        tabs={[{ to: "/saint-stories", label: "Saints", on: saints }, { to: "/stories", label: "People", on: !saints }]} />
      <div className="body">
        {saints ? (
          <>
            <Link to={`/saint?id=${today.id}`} className="feature today" style={{ aspectRatio: "400 / 230" }}>
              <SaintArt saint={today} size="Wide" />
              <div><p className="tiny strong" style={{ color: "var(--gold-soft)" }}>Today’s saint</p><h2 className="title" style={{ margin: "4px 0 6px" }}>{today.short}</h2><p className="small">1 min read</p></div>
            </Link>
            <section className="group" style={{ gap: 18 }}>
              <h2 className="heading">All saints</h2>
              <div className="saints">
                {SAINTS.map((x) => (
                  <Link key={x.id} to={`/saint?id=${x.id}`}><span className="arch"><SaintArt saint={x} /></span><h3>{x.short}</h3><p className="tiny muted">{x.helps}</p></Link>
                ))}
              </div>
            </section>
            <MoreSaints />
            {canModerate && <Btn to="/saint-story-new" kind="gold" icon="pen">Add a saint story</Btn>}
          </>
        ) : (
          <>
            <CategoryPick all label="Filter stories by category" value={category} onChange={setCategory} />
            <People key={category} category={category} />
            <Btn to="/story-new" kind="gold" icon="pen">Share your story</Btn>
          </>
        )}
      </div>
    </>
  );
}
