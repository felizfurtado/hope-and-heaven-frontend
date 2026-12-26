import { useCallback, useState } from "react";
import PrayerHeader from "../ui/PrayerHeader";
import CategoryPick from "../ui/CategoryPick";
import { Btn, Failed, Loading } from "../ui/ui";
import PrayerCard from "../components/prayer/PrayerCard";
import PrayerFeed from "../components/prayer/PrayerFeed";
import PrayerGrid from "../components/prayer/PrayerGrid";
import { openAt } from "../components/prayer/feed";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import { listPrayers } from "../services/prayers";
import "../ui/prayer-circle.css";

const tileNote = (item) => {
  if (item.state) return "Not public";
  if (item.prayer_count === 0 && !item.is_mine) return "Be the first";
  return item.prayer_count;
};

const waiting = (item) => item.prayer_count === 0 && !item.is_mine && !item.state;

function Circle({ category }) {
  // Requests nobody has prayed for come first. Sorted once, as each page
  // arrives, so tiles don't move while someone is reading.
  const fetchPage = useCallback(async (cursor) => {
    const page = await listPrayers(cursor, category);
    return { ...page, results: [...page.results].sort((a, b) => waiting(b) - waiting(a)) };
  }, [category]);

  const list = usePagedPrayers(fetchPage, 30000);
  const [open, setOpen] = useState(null); // the full-screen view

  const details = (item, close) => (
    <PrayerCard
      key={item.id}
      item={item}
      onChange={list.updateItem}
      onRemove={list.removeItem}
      onBlocked={(id) => { close(); list.removeItem(id); list.retry(); }}
    />
  );

  let content;
  if (list.loading) content = <Loading />;
  else if (list.error) content = <Failed text={list.error} onRetry={list.retry} />;
  else {
    content = (
      <>
        {list.newCount > 0 && <button type="button" className="chip pc-new" onClick={list.showNew}>Show {list.newCount} new</button>}
        {list.items.length > 0 ? (
          <PrayerGrid items={list.items} mosaic={!category} note={tileNote} onOpen={(i) => setOpen(openAt(list.items, i))} />
        ) : (
          !list.hasMore && (
            <div className="pc-note">
              <h2>{category ? "No requests here right now." : "Be the first to ask for prayer."}</h2>
              {category && <p>Try another category.</p>}
            </div>
          )
        )}
        {(list.items.length > 0 || list.hasMore) && (
          <div className="pc-note">
            <h2>That's everyone for now.</h2>
            <p>{list.hasMore ? "Take a quiet moment, or see earlier requests." : "Thank you for praying."}</p>
            {list.moreError && <p className="error" role="alert">{list.moreError}</p>}
            {list.hasMore && <button type="button" className="pc-outline" disabled={list.loadingMore} onClick={list.loadMore}>{list.loadingMore ? "Loading…" : "Show earlier prayers"}</button>}
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <div className="pc-content">{content}</div>
      {open && <PrayerFeed {...open} list={list} details={details} onClose={() => setOpen(null)} />}
    </>
  );
}

export default function PrayerCirclePage() {
  const [category, setCategory] = useState("");
  return (
    <>
      <PrayerHeader />
      <div className="pc-actions">
        <Btn to="/prayer-new" kind="gold" icon="pen">Request prayer</Btn>
        <CategoryPick all label="Filter requests by category" value={category} onChange={setCategory} />
      </div>
      <Circle key={category} category={category} />
    </>
  );
}
