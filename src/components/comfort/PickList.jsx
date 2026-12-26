import { useState } from "react";
import { Icon } from "../../ui/Icon";
import { Failed, Loading } from "../../ui/ui";
import InnerScreen from "./InnerScreen";
import { feelingPicture } from "./feelingPictures";

// The "Which one sounds most like you?" screen: picture, tabs, search, rows.
export default function PickList({ scene, tabs, items, loading, error, onRetry, onPick, empty }) {
  const [search, setSearch] = useState("");
  const words = search.trim().toLowerCase();
  const found = items.filter((i) => i.label.toLowerCase().includes(words));
  const picture = feelingPicture(scene.name);

  return (
    <InnerScreen {...scene}>
      {tabs}
      <h2 className="cf-question">Which one sounds most like you?</h2>

      <label className="cf-search">
        <Icon name="find" size={20} />
        <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" aria-label="Search" />
      </label>

      {loading && <Loading />}
      {!loading && error && <Failed text={error} onRetry={onRetry} />}
      {!loading && !error && (
        <div className="cf-list">
          {found.map((item) => (
            <button key={item.id} type="button" style={{ background: picture?.tint }} onClick={() => onPick(item)}>
              <span>{item.label}</span>
              <span className="cf-arrow" style={{ background: picture?.accent }}><Icon name="chev" size={17} /></span>
            </button>
          ))}
          {!found.length && <p>{items.length ? "Nothing matches. Try another word." : empty}</p>}
        </div>
      )}

    </InnerScreen>
  );
}
