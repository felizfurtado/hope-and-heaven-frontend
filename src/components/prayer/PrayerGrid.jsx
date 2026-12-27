import { Icon } from "../../ui/Icon";
import { toneFor } from "./feed";

// Every 11 prayers fill 5 full rows: one 2x2 tile, one tall tile, nine small ones.
export function tileShape(index, total) {
  const place = index % 11;
  const left = total - (index - place);
  if (place === 0 && left >= 3) return "big";
  if (place === 5 && left >= 8) return "tall";
  return "small";
}

/* Also used by Stories. `note(item)` is the small line at the bottom of a
   tile, next to an icon that fills when `active(item)`. */
export default function PrayerGrid({ items, mosaic = false, note, onOpen, icon = "pray", label = (item) => item.text, active = (item) => item.has_prayed }) {
  return (
    <div className="pc-grid">
      {items.map((item, i) => (
        <button
          key={item.id}
          type="button"
          className={`pc-tile pc-tone-${toneFor(i)} pc-${mosaic ? tileShape(i, items.length) : "small"}`}
          onClick={() => onOpen(i)}
        >
          <span className="pc-tile-text">{label(item)}</span>
          <span className="pc-tile-note">
            <Icon name={icon} size={15} fill={active(item) ? "currentColor" : "none"} />
            {note(item)}
          </span>
        </button>
      ))}
    </div>
  );
}
