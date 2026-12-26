import { createElement, useCallback, useEffect, useState } from "react";
import Link from "../ui/Link";
import { drawnSaint } from "../ui/lib";
import BrandBar from "../ui/BrandBar";
import { Icon } from "../ui/Icon";
import { TodayMaximilianArt } from "../ui/art/StoriesArt";
import { PadrePioArt, SadArt } from "../ui/art/HomeArt";
import { Btn, Failed, Loading, SaintArt } from "../ui/ui";
import CategoryPick from "../ui/CategoryPick";
import AllSaints from "../components/community/AllSaints";
import StoryFeed from "../components/community/StoryFeed";
import PrayerGrid from "../components/prayer/PrayerGrid";
import { openAt } from "../components/prayer/feed";
import { useStored } from "../ui/account";
import "../ui/prayer-circle.css";
import { SAINTS } from "../ui/data";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import { getCommunityMe, listSaintStories, listStories, saintImage } from "../services/community";
import "../ui/stories.css";

const NONE = [];

function People({ category }) {
  const fetchPage = useCallback((cursor) => listStories(cursor, category), [category]);
  const list = usePagedPrayers(fetchPage);
  const hope = useStored("hh-hope", NONE);
  const [open, setOpen] = useState(null); // the full-screen view

  if (list.loading) return <Loading />;
  if (list.error) return <Failed text={list.error} onRetry={list.retry} />;
  return (
    <>
      {list.items.length > 0 ? (
        <PrayerGrid
          items={list.items}
          mosaic={!category}
          icon="heart"
          label={(item) => item.title}
          active={(item) => hope.includes(String(item.id))}
          note={(item) => (item.state ? "Not public" : item.name)}
          onOpen={(i) => setOpen(openAt(list.items, i))}
        />
      ) : (
        !list.hasMore && (
          <div className="pc-note">
            <h2>{category ? "No stories in this category yet." : "Be the first to share your story."}</h2>
          </div>
        )
      )}
      {(list.hasMore || list.moreError) && (
        <div className="pc-note">
          {list.moreError && <p className="error" role="alert">{list.moreError}</p>}
          {list.hasMore && <button type="button" className="pc-outline" disabled={list.loadingMore} onClick={list.loadMore}>{list.loadingMore ? "Loading…" : "Show more stories"}</button>}
        </div>
      )}
      {open && <StoryFeed {...open} list={list} onClose={() => setOpen(null)} />}
    </>
  );
}

// Left out of the grid for now; their stories are still saved.
const HIDDEN = ["st-josephine-bakhita", "st-therese-of-lisieux"];

// The categories each saint is listed under (keys from CATEGORIES). A saint who
// is not here shows under "All" only.
const TAGS = {
  dymphna: ["health", "anxiety"],
  rita: ["family", "grief", "relationships"],
  francis: ["relationships", "faith"],
  joan: ["anxiety", "faith"],
  clare: ["faith"],
  kolbe: ["faith"],
  "st-padre-pio": ["health", "faith"],
  "st-monica": ["family", "relationships"],
};

// Every saint for the grid: the drawn ones first, then the other saints who
// have a story posted in the app.
function useSaints(enabled) {
  const [posted, setPosted] = useState(NONE);

  useEffect(() => {
    if (!enabled) return undefined;
    let cancelled = false;
    (async () => {
      const all = [];
      let cursor = null;
      do {
        const page = await listSaintStories(cursor);
        all.push(...page.results);
        cursor = page.cursor;
      } while (cursor && !cancelled);
      if (!cancelled) setPosted(all);
    })().catch(() => {}); // the drawn saints still show
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  const saints = SAINTS.map((x) => ({ id: x.id, name: x.short, theme: x.helps, tags: TAGS[x.id], drawn: x, to: `/saint?id=${x.id}` }));
  const seen = new Set(SAINTS.map((x) => x.id));
  for (const story of posted) {
    const key = drawnSaint(story.saint_slug)?.id || story.saint_slug || story.saint_name;
    if (seen.has(key) || HIDDEN.includes(story.saint_slug)) continue;
    seen.add(key);
    saints.push({
      id: key,
      tags: TAGS[key],
      name: story.saint_name.replace(/^Saint /, "St. "),
      theme: `${story.minutes} min read`,
      slug: story.saint_slug,
      to: `/saint-story?id=${story.id}`,
    });
  }
  return saints;
}

const DRAWINGS = { "st-monica": SadArt, "st-padre-pio": PadrePioArt };

function saintPicture(saint) {
  if (saint.drawn) return <SaintArt saint={saint.drawn} />;
  const Drawing = DRAWINGS[saint.slug];
  if (Drawing) return createElement(Drawing, { viewBox: "50 40 300 400" });
  return saint.slug ? <img src={saintImage(saint.slug)} alt="" loading="lazy" /> : null;
}

// kind: "hope" (the People tab) or "saint" (the Saints tab).
export default function StoriesPage({ kind }) {
  const saints = kind === "saint";
  const [category, setCategory] = useState("");
  const [canModerate, setCanModerate] = useState(false);
  const allSaints = useSaints(saints);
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

  const wide = today.id === "kolbe";

  return (
    <div className="st">
      <BrandBar plain />

      <section className="st-hero">
        <h1>Stories of Hope</h1>
        <p>They went through it too.</p>
        <nav className="st-switch" aria-label="Stories">
          <Link to="/saint-stories" className={saints ? "st-tab st-tab-on" : "st-tab"} aria-current={saints ? "page" : undefined}>Saints</Link>
          <Link to="/stories" className={saints ? "st-tab" : "st-tab st-tab-on"} aria-current={saints ? undefined : "page"}>People</Link>
        </nav>
      </section>

      {saints ? (
        <>
          <Link to={`/saint?id=${today.id}`} className="st-today">
            <span className={wide ? "st-today-wide" : "st-today-art"}>
              {wide ? <TodayMaximilianArt /> : <SaintArt saint={today} />}
            </span>
            <span className={wide ? "st-today-fade" : "st-today-fade st-today-blend"} />
            <span className="st-today-text">
              <span className="st-today-label">Today’s saint</span>
              <strong>{today.short}</strong>
              <span>{today.helps}, 1 min read</span>
              <span className="st-pill">Read</span>
            </span>
          </Link>

          <AllSaints
            saints={allSaints}
            renderPicture={saintPicture}
            onOpenSaint={(x) => window.location.assign(`#${x.to}`)}
          />

          {canModerate && <Link to="/saint-story-new" className="st-main"><Icon name="pen" size={18} /> Add a saint story</Link>}
        </>
      ) : (
        <div className="st-people-tab">
          <div className="pc-actions">
            <Btn to="/story-new" kind="gold" icon="pen">Share your story</Btn>
            <CategoryPick all label="Filter stories by category" value={category} onChange={setCategory} />
          </div>
          <div className="pc-content">
            <People key={category} category={category} />
          </div>
        </div>
      )}
    </div>
  );
}
