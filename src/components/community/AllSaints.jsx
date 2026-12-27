import { useState } from "react";
import { CATEGORIES } from "../../services/community";
import { tileShape } from "../prayer/PrayerGrid";

const PAGE_SIZE = 11; // fills five full rows of the mosaic

export default function AllSaints({ saints, onOpenSaint, renderPicture }) {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [query, setQuery] = useState("");

  const [category, setCategory] = useState("");
  // Only the categories that have at least one saint get a button.
  const options = [["", "All"], ...CATEGORIES.filter(([key]) => saints.some((s) => s.tags?.includes(key)))];

  // "st", "saint" and dots are ignored, so "Saint Rita" finds "St. Rita".
  const plain = (text) => text.toLowerCase().replace(/\b(st|saint)\b\.?/g, "").trim();
  const words = plain(query);
  const found = saints
    .filter((s) => !category || s.tags?.includes(category))
    .filter((s) => !words || plain(`${s.name} ${s.theme}`).includes(words));
  const shown = found.slice(0, limit);

  const search = (value) => {
    setQuery(value);
    setLimit(PAGE_SIZE); // a new search starts from the first page
  };

  const pick = (key) => {
    setCategory(key);
    setLimit(PAGE_SIZE);
  };

  return (
    <section className="as">
      <style>{CSS}</style>
      <h2>All saints</h2>

      <label className="as-search">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M16.5 16.5 21 21" />
        </svg>
        <input type="search" value={query} onChange={(e) => search(e.target.value)} placeholder="Search saints" aria-label="Search saints" enterKeyHint="search" />
      </label>

      <div className="chips scroll as-chips" role="group" aria-label="Saint categories">
        {options.map(([key, name]) => (
          <button key={key} type="button" className="chip" aria-pressed={category === key} onClick={() => pick(key)}>{name}</button>
        ))}
      </div>

      <div className="as-grid">
        {shown.map((s, i) => (
          <button key={s.id} type="button" className={`as-saint as-${tileShape(i, shown.length)}`} onClick={() => onOpenSaint?.(s)}>
            <span className="as-window">
              {renderPicture ? renderPicture(s) : <img src={s.image} alt="" loading="lazy" />}
            </span>
            <span className="as-caption">
              <strong>{s.name}</strong>
              <span className="as-theme">{s.theme}</span>
            </span>
          </button>
        ))}
      </div>

      {!found.length && (
        <p className="as-count" role="status">No saint found for “{query.trim()}”.</p>
      )}

      {found.length > PAGE_SIZE && (
        <p className="as-count" role="status">
          Showing {shown.length} of {found.length}
        </p>
      )}

      {found.length > limit && (
        <button className="as-more" onClick={() => setLimit(limit + PAGE_SIZE)}>
          Show more saints
        </button>
      )}
    </section>
  );
}

const CSS = `
.as { color: #1b2a24; font-family: "Red Hat Text", system-ui, sans-serif; }
.as * { box-sizing: border-box; }
.as button:where(:not(.chip)) { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; }
.as h2 { margin: 28px 0 14px; font: 800 22px/1.3 "Red Hat Display", sans-serif; letter-spacing: -0.02em; color: #1b352c; }
.as-search { display: flex; align-items: center; gap: 10px; height: 50px; margin-bottom: 12px; padding: 0 16px; border: 1px solid #a39c84; border-radius: 25px; background: #fffefa; color: #55645c; }
.as-search:focus-within { outline: 2px solid #2c614f; outline-offset: 1px; }
.as-search input { flex: 1; min-width: 0; height: 44px; padding: 0; border: 0; outline: 0; background: none; color: #1b2a24; font: 400 16px "Red Hat Text", system-ui, sans-serif; }
.as .as-chips { margin: 0 -16px 18px; padding-left: 16px; padding-right: 16px; }
/* An explore-style mosaic, edge to edge: one large tile, one tall, the rest small. */
.as-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: 160px; grid-auto-flow: dense; gap: 2px; margin: 0 -16px; }
.as .as-saint { position: relative; min-width: 0; overflow: hidden; background: #2c614f; color: #fff; text-align: left; }
.as .as-saint:focus-visible { outline: 3px solid #d9a93a; outline-offset: -3px; }
.as-big { grid-column: span 2; grid-row: span 2; }
.as-tall { grid-row: span 2; }
.as-window, .as-window > img, .as-window > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.as-window > img { object-fit: cover; }
.as-caption { position: absolute; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column; padding: 22px 8px 8px; background: linear-gradient(rgba(8, 24, 20, 0), rgba(8, 24, 20, 0.85)); }
.as-caption strong { font: 800 13px/1.25 "Red Hat Display", sans-serif; }
.as-big .as-caption strong { font-size: 19px; }
.as-theme { font-size: 11px; color: #f0dca7; }
.as-count { margin: 0; padding-top: 24px; text-align: center; font-size: 14px; color: #55645c; }
.as .as-more { display: block; height: 48px; margin: 12px auto 0; padding: 0 24px; border: 1.5px solid #1b352c; border-radius: 24px; color: #1b352c; font-size: 15px; font-weight: 600; }
`;
