import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "../services/api";
import Link from "../ui/Link";
import { Icon } from "../ui/Icon";
import { Btn, Card, Failed, Head, Heart, Loading, Round, SaintArt } from "../ui/ui";
import { SAINTS } from "../ui/data";
import { toast } from "../ui/lib";
import { useStored } from "../ui/account";

const NONE = [];

export default function SavedPage() {
  const savedSaints = useStored("hh-saved-saints", NONE);
  const [savedVerses, setSavedVerses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);
  const fetchSavedVerses = useCallback(async () => {
    try {
      const [response, passageResponse] = await Promise.all([
        apiFetch("saved-verses/"),
        apiFetch("saved-passages/"),
      ]);

      if (!response.ok || !passageResponse.ok) {
        throw new Error("Unable to load saved verses.");
      }

      const passages = (await passageResponse.json()).map((item) => ({
        ...item,
        id: `passage-${item.passage_id}`,
      }));
      setSavedVerses([...passages, ...(await response.json())]);
      setError("");
    } catch (err) {
      console.error("Saved verses error:", err);
      setError(err.message || "Couldn't load your saved verses.");
    } finally {
      setLoading(false);
    }
  }, []);

  const retry = () => {
    setLoading(true);
    setError("");
    fetchSavedVerses();
  };

  useEffect(() => {
    // State is only set after the requests finish.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchSavedVerses();
  }, [fetchSavedVerses]);

  const handleRemove = async (item) => {
    try {
      setRemovingId(item.id);

      const response = await apiFetch(
        item.passage_id
          ? `saved-passages/${item.passage_id}/`
          : `saved-verses/${item.verse_id}/`,
        { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Unable to remove this verse.");
      }

      setSavedVerses((previous) =>
        previous.filter((other) => other.id !== item.id)
      );

      toast("Verse removed from saved.");
    } catch (err) {
      console.error("Remove saved verse error:", err);
      toast(err.message || "Couldn't remove verse.");
    } finally {
      setRemovingId(null);
    }
  };

  const handleShare = async (verse) => {
    const text = `"${verse.text}"\n\n${verse.reference}\n\n— Hope & Heaven`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: verse.reference,
          text,
        });
      } else {
        await navigator.clipboard.writeText(text);
        toast("Verse copied to clipboard.");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error("Share error:", err);
        toast("Unable to share verse.");
      }
    }
  };

  const stories = SAINTS.filter((s) => savedSaints.includes(s.id));

  return (
    <>
      <Head title="Saved" back="/home" card="Words to come back to" />
      <div className="body">
        {loading && <Loading />}
        {!loading && error && <Failed text={error} onRetry={retry} />}
        {!loading && !error && (
          <div className="stack">
            {savedVerses.map((item) => (
              <Card key={item.id}>
                <p className="verse" style={{ whiteSpace: "pre-line" }}>{item.text}</p>
                <div className="line" style={{ marginTop: 14, gap: 4 }}>
                  <span className="grow small muted">{item.reference} · {item.translation || "WEB"}</span>
                  <Round icon="share" label="Share verse" kind="clear" onClick={() => handleShare(item)} />
                  <Heart on label="Remove saved verse" disabled={removingId === item.id} onClick={() => handleRemove(item)} />
                </div>
              </Card>
            ))}
            {!savedVerses.length && <><p className="text muted">No saved verses yet. Tap the heart on any verse to keep it here.</p><Btn to="/home">Find a verse</Btn></>}
          </div>
        )}
        {stories.length > 0 && (
          <section className="group">
            <h2 className="heading">Saved stories</h2>
            <div className="stack">
              {stories.map((s) => (
                <Link key={s.id} to={`/saint?id=${s.id}`} className="card line" style={{ padding: 14 }}>
                  <span className="arch s"><SaintArt saint={s} /></span>
                  <span className="grow"><span className="card-title">{s.short}</span><br /><span className="small muted">{s.helps}</span></span>
                  <Icon name="chev" size={20} />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
