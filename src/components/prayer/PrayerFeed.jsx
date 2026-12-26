import { useCallback, useRef, useState } from "react";
import { categoryLabel } from "../../services/community";
import { togglePrayed } from "../../services/prayers";
import { Icon } from "../../ui/Icon";
import { toneFor } from "./feed";
import timeAgo from "./timeAgo";
import useFeedScreen from "./useFeedScreen";

/*
  Full-screen swipe view. `ids` is the order, fixed while it is open; the
  prayers themselves come from `list` so counts stay up to date.
  `details(item, close)` fills the sheet behind the "More" button.
*/
export default function PrayerFeed({ list, ids, tones, mine = false, details, onClose }) {
  const [sheetId, setSheetId] = useState(null);
  const saving = useRef(new Set()); // ignores taps while one is being saved

  const items = ids.map((id) => list.items.find((i) => i.id === id)).filter(Boolean);
  const sheetItem = items.find((i) => i.id === sheetId);
  const sheetOpen = Boolean(sheetItem);

  // Escape closes the sheet first, then the feed.
  const escape = useCallback(() => {
    if (sheetOpen) setSheetId(null);
    else onClose();
  }, [sheetOpen, onClose]);
  const closeButton = useFeedScreen(escape);

  const pray = async (item) => {
    if (saving.current.has(item.id)) return;
    saving.current.add(item.id);

    const before = { has_prayed: item.has_prayed, prayer_count: item.prayer_count };

    // Show the result straight away, then confirm with the server.
    list.updateItem(item.id, {
      has_prayed: !before.has_prayed,
      prayer_count: before.prayer_count + (before.has_prayed ? -1 : 1),
    });

    try {
      const result = await togglePrayed(item.id);
      list.updateItem(item.id, {
        has_prayed: result.has_prayed,
        prayer_count: result.prayer_count,
      });
    } catch (err) {
      list.updateItem(item.id, before);
      window.dispatchEvent(new CustomEvent("hh:toast", { detail: err.message }));
    } finally {
      saving.current.delete(item.id);
    }
  };

  return (
    <div className="pc-feed" role="dialog" aria-modal="true" aria-label="Prayers">
      <button ref={closeButton} type="button" className="pc-close" aria-label="Back to all prayers" onClick={onClose}>
        <Icon name="back" />
      </button>

      <div className="pc-scroller">
        {items.map((item, i) => {
          const name = item.name || "Someone";
          const canPray = !mine && !item.is_mine && !item.state;
          return (
            <section key={item.id} className={`pc-slide pc-tone-${tones[item.id] || toneFor(i)}`}>
              <div className="pc-slide-body">
                <div>
                  <p className={item.text.length > 140 ? "pc-text pc-long" : "pc-text"}>{item.text}</p>
                  {item.update_text && (
                    <p className="pc-update"><strong>Update</strong>{item.update_text}</p>
                  )}
                </div>
              </div>

              <div className="pc-rail">
                {canPray ? (
                  <button type="button" className="pc-pray" aria-label="I prayed" aria-pressed={item.has_prayed} onClick={() => pray(item)}>
                    <Icon name="pray" size={30} fill={item.has_prayed ? "currentColor" : "none"} />
                  </button>
                ) : (
                  <Icon name="pray" size={30} />
                )}
                <strong>{item.prayer_count}</strong>
                <span>{!canPray ? "Prayed" : item.has_prayed ? "You prayed" : "I prayed"}</span>
                <button type="button" className="pc-more" aria-label={mine ? "Manage this request" : "More options"} onClick={() => setSheetId(item.id)}>
                  <Icon name="more" width={3} />
                </button>
                <span>{mine ? "Manage" : "More"}</span>
              </div>

              <footer className="pc-slide-foot">
                <div className="pc-person">
                  <span className="pc-avatar" aria-hidden="true">{name.trim().charAt(0).toUpperCase()}</span>
                  <div>
                    <strong>{name}</strong>
                    <small>{timeAgo(item.created_at)}, {categoryLabel(item.category)}</small>
                  </div>
                </div>
                <div className="pc-hint">
                  {canPray && item.prayer_count === 0
                    ? "Be the first to pray"
                    : i === 0 && items.length > 1
                    ? "Swipe up for the next prayer"
                    : `${i + 1} of ${items.length}`}
                </div>
              </footer>
            </section>
          );
        })}

        <section className="pc-slide pc-end">
          <h2>That's everyone for now.</h2>
          {!mine && <p>Thank you for praying.</p>}
          <button type="button" onClick={onClose}>Back to Prayer Circle</button>
        </section>
      </div>

      {sheetItem && (
        <div className="pc-sheet" onClick={(e) => e.target === e.currentTarget && setSheetId(null)}>
          <div>
            <button type="button" className="chip" onClick={() => setSheetId(null)}>Close</button>
            {details(sheetItem, onClose)}
          </div>
        </div>
      )}
    </div>
  );
}
