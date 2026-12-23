import { useRef, useState } from "react";
import { categoryLabel } from "../../services/community";
import {
  blockPrayerAuthor,
  deletePrayer,
  reportPrayer,
  publishPrayer,
  togglePrayed,
} from "../../services/prayers";
import DeleteButton from "../community/DeleteButton";
import HeldNotice from "../community/HeldNotice";
import ReportBlock from "../community/ReportBlock";
import timeAgo from "./timeAgo";
import { Badge, Card, Tag } from "../../ui/ui";
import { Icon } from "../../ui/Icon";

// One prayer in the Prayer Circle feed, styled like a notification card.
export default function PrayerCard({ item, onChange, onRemove, onBlocked }) {
  const [prayError, setPrayError] = useState("");
  const praying = useRef(false); // ignores taps while one is being saved

  const count = item.prayer_count;
  const initial = (item.name || "S").trim().charAt(0).toUpperCase();

  const handlePray = async () => {
    if (praying.current) return;
    praying.current = true;
    setPrayError("");

    const before = { has_prayed: item.has_prayed, prayer_count: count };

    // Show the result straight away, then confirm with the server.
    onChange(item.id, {
      has_prayed: !before.has_prayed,
      prayer_count: count + (before.has_prayed ? -1 : 1),
    });

    try {
      const result = await togglePrayed(item.id);
      onChange(item.id, {
        has_prayed: result.has_prayed,
        prayer_count: result.prayer_count,
      });
    } catch (err) {
      onChange(item.id, before);
      setPrayError(err.message);
    } finally {
      praying.current = false;
    }
  };


  const handleDelete = async () => {
    await deletePrayer(item.id);
    onRemove(item.id);
  };

  const handlePublish = async () => {
    await publishPrayer(item.id);
    onChange(item.id, { state: "" });
  };

  return (
    <Card>
      <div className="line" style={{ gap: 12 }}>
        <Badge letter={initial} kind="pale" />
        <span className="grow"><span className="strong">{item.name}</span><br /><span className="tiny muted">{timeAgo(item.created_at)}</span></span>
        <Tag>{categoryLabel(item.category)}</Tag>
      </div>

      <p className="text" style={{ margin: "14px 0 18px", whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{item.text}</p>

      {item.update_text && (
        <div className="card gold" style={{ padding: 14, marginBottom: 14 }}>
          <p className="small strong gold-text">Update</p>
          <p className="text" style={{ marginTop: 4, whiteSpace: "pre-line" }}>{item.update_text}</p>
        </div>
      )}

      <HeldNotice state={item.state} onPublish={item.state === "flagged" ? null : handlePublish} />

      {!item.is_mine && !item.state ? (
        <button type="button" className={`btn mid ${item.has_prayed ? "soft" : ""}`} aria-pressed={item.has_prayed} onClick={handlePray}>
          <Icon name={item.has_prayed ? "check" : "pray"} size={20} />
          {item.has_prayed ? `Praying · ${count}` : `Pray for this · ${count}`}
        </button>
      ) : (
        <p className="small muted">{count} {count === 1 ? "person" : "people"} prayed</p>
      )}

      {item.can_delete && !item.is_mine && <div style={{ marginTop: 12 }}><DeleteButton onDelete={handleDelete} /></div>}

      {prayError && <p role="alert" className="error small">{prayError}</p>}

      {!item.is_mine && !item.state && (
        <ReportBlock
          onReport={() => reportPrayer(item.id, "Reported from the Prayer Circle")}
          onBlock={async () => {
            await blockPrayerAuthor(item.id);
            onBlocked(item.id);
          }}
        />
      )}

    </Card>
  );
}
