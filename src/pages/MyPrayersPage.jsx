import { useState } from "react";
import PrayerHeader from "../ui/PrayerHeader";
import { Btn, Card, Paged, Tag } from "../ui/ui";
import timeAgo from "../components/prayer/timeAgo";
import usePagedPrayers from "../components/prayer/usePagedPrayers";
import { deletePrayer, listMyPrayers, saveUpdate } from "../services/prayers";

const MAX_UPDATE = 300;

const STATUS = {
  pending: "Not public yet",
  hidden: "Hidden after reports",
  approved: "Live",
  rejected: "Not approved",
  flagged: "Not published",
};

const UPDATE_NOTE = {
  pending: "Your update is not public yet.",
  rejected: "Your update was not approved.",
  flagged: "Your update was not published.",
};

function MyPrayerCard({ item, onChange, onRemove, onHelp }) {
  const [mode, setMode] = useState("view"); // view | editing | deleting
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const label = STATUS[item.status] || STATUS.pending;
  const needsHelpLink =
    item.status === "flagged" || item.update_status === "flagged";
  const canUpdate =
    item.status === "approved" && item.update_status !== "flagged";

  const open = (nextMode) => {
    setError("");
    setDraft(item.update_text || "");
    setMode(nextMode);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!draft.trim() || busy) return;

    setBusy(true);
    setError("");

    try {
      const result = await saveUpdate(item.id, draft.trim());

      if (result.show_crisis_help) {
        onHelp();
        return;
      }
      onChange(item.id, {
        update_text: result.update_text,
        update_status: result.update_status,
      });
      setMode("view");
    } catch (err) {
      if (err.data?.show_crisis_help) {
        onHelp();
        return;
      }
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    setBusy(true);
    setError("");

    try {
      await deletePrayer(item.id);
      onRemove(item.id);
    } catch (err) {
      if (err.status === 404) {
        onRemove(item.id); // already gone
        return;
      }
      setError(err.message);
      setBusy(false);
    }
  };

  const count = item.prayer_count;

  return (
    <Card>
      <div className="line"><span className="grow"><Tag>{label}</Tag></span><span className="tiny muted">{timeAgo(item.created_at)}</span></div>
      {item.status === "approved" && (
        <h2 className="heading" style={{ marginTop: 14 }}>{count ? `${count} ${count === 1 ? "person" : "people"} prayed for you` : "Your request is in the circle"}</h2>
      )}
      <p className="text" style={{ margin: "10px 0 8px", whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{item.text}</p>

      {item.update_text && mode !== "editing" && (
        <div className="card gold" style={{ padding: 14, marginTop: 10 }}>
          <p className="small strong gold-text">Update</p>
          <p className="text" style={{ marginTop: 4, whiteSpace: "pre-line" }}>{item.update_text}</p>
          {UPDATE_NOTE[item.update_status] && <p className="tiny muted">{UPDATE_NOTE[item.update_status]}</p>}
        </div>
      )}

      {needsHelpLink && <button type="button" className="link red" onClick={onHelp}>Need help now?</button>}

      {mode === "editing" && (
        <form onSubmit={handleSave} className="stack" style={{ marginTop: 14 }}>
          <textarea className="input" aria-label="Your update" style={{ minHeight: 100 }} value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={MAX_UPDATE} placeholder="e.g. Thank you, the surgery went well" />
          <p className="tiny muted">Others see your update right away. {draft.length} / {MAX_UPDATE}</p>
          <div className="two">
            <Btn mid kind="soft" disabled={busy} onClick={() => open("view")}>Cancel</Btn>
            <Btn mid type="submit" disabled={!draft.trim() || busy}>{busy ? "Saving…" : "Save update"}</Btn>
          </div>
        </form>
      )}

      {mode === "view" && (
        <div className={canUpdate ? "two" : "stack"} style={{ marginTop: 14 }}>
          {canUpdate && <Btn mid onClick={() => open("editing")}>{item.update_text ? "Edit update" : "Add update"}</Btn>}
          <Btn mid kind="red" icon="trash" onClick={() => open("deleting")}>Delete</Btn>
        </div>
      )}

      {mode === "deleting" && (
        <div className="stack tight center" style={{ marginTop: 14 }}>
          <p className="small">Delete this request? This can’t be undone.</p>
          <div className="two">
            <Btn mid kind="soft" disabled={busy} onClick={() => open("view")}>Cancel</Btn>
            <Btn mid kind="red" disabled={busy} onClick={handleDelete}>{busy ? "Deleting…" : "Delete"}</Btn>
          </div>
        </div>
      )}

      {error && <p role="alert" className="error small">{error}</p>}
    </Card>
  );
}

export default function MyPrayersPage({ onNavigate }) {
  const list = usePagedPrayers(listMyPrayers);

  return (
    <>
      <PrayerHeader mine />
      <div className="body">
        <Btn to="/prayer-new" kind="gold" icon="pen">Request prayer</Btn>
        <div style={{ marginTop: -12 }}>
          <Paged
            list={list}
            empty="You haven’t asked for prayer yet. Whatever it is, you don’t have to carry it alone."
            render={(item) => (
              <MyPrayerCard key={item.id} item={item} onChange={list.updateItem} onRemove={list.removeItem} onHelp={() => onNavigate("prayer-help")} />
            )}
          />
        </div>
      </div>
    </>
  );
}
