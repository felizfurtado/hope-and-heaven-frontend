import { useState } from "react";
import { CATEGORIES } from "../../services/community";

const PAGE_SIZE = 6;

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
    setLimit(PAGE_SIZE); // a new search starts from the first six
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
        {shown.map((s) => (
          <button key={s.id} className="as-saint" onClick={() => onOpenSaint?.(s)}>
            <span className="as-window">
              {renderPicture ? renderPicture(s) : <img src={s.image} alt="" loading="lazy" />}
            </span>
            <strong>{s.name}</strong>
            <span className="as-theme">{s.theme}</span>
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
.as-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 22px 10px; }
.as .as-saint { display: flex; flex-direction: column; align-items: center; text-align: center; }
.as-window { position: relative; display: block; width: 100%; aspect-ratio: 3 / 4; border: 3px solid #d9a93a; border-radius: 50% 50% 14px 14px / 37.5% 37.5% 14px 14px; overflow: hidden; background: #2c614f; box-shadow: 0 6px 14px rgba(27,53,44,0.16); }
.as-window img { width: 100%; height: 100%; object-fit: cover; }
.as-saint strong { margin-top: 10px; font: 800 15px/1.25 "Red Hat Display", sans-serif; }
.as-theme { margin-top: 2px; font-size: 13px; color: #55645c; }
.as-count { margin: 0; padding-top: 24px; text-align: center; font-size: 14px; color: #55645c; }
.as .as-more { display: block; height: 48px; margin: 12px auto 0; padding: 0 24px; border: 1.5px solid #1b352c; border-radius: 24px; color: #1b352c; font-size: 15px; font-weight: 600; }
`;
