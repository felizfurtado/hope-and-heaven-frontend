import { useEffect, useState } from "react";
import * as Feelings from "../ui/art/Feelings";
import Link from "../ui/Link";
import { Icon } from "../ui/Icon";
import { Btn, Card, Failed, Head, Heart, Loading, Round, SaintArt } from "../ui/ui";
import { drawnSaint, feelingFor, share } from "../ui/lib";
import { apiFetch } from "../services/api";

// Split a block of text into paragraphs on blank lines.
// Pick one passage at random, avoiding the one shown last time for this
// question (remembered in localStorage) when there are 2 or more.
const pickPassage = (questionId, passages) => {
  if (passages.length === 0) return null;

  const key = `hh-last-passage-${questionId}`;
  let last = null;

  try {
    last = localStorage.getItem(key);
  } catch {
    last = null;
  }

  const choices =
    passages.length > 1
      ? passages.filter((item) => String(item.order) !== last)
      : passages;
  const pool = choices.length > 0 ? choices : passages;
  const chosen = pool[Math.floor(Math.random() * pool.length)];

  try {
    localStorage.setItem(key, String(chosen.order));
  } catch {
    // Storage unavailable: ignore, the choice just won't be remembered.
  }

  return chosen;
};

const toParagraphs = (text) =>
  (text || "")
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);

export default function BibleVersePage({ feeling, questionId, user, onNavigate }) {
  const [state, setState] = useState({ data: null, passage: null, error: "" });
  const [attempt, setAttempt] = useState(0);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const { data, passage, error } = state;
  const passageId = passage?.id;

  useEffect(() => {
    let cancelled = false;
    apiFetch(`questions/${questionId}/passages/`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((result) => {
        if (!cancelled) setState({ data: result, passage: pickPassage(questionId, result.passages || []), error: "" });
      })
      .catch(() => !cancelled && setState({ data: null, passage: null, error: "Unable to load this reflection." }));
    return () => {
      cancelled = true;
    };
  }, [questionId, attempt]);

  useEffect(() => {
    if (!user || !passageId) return undefined;
    let cancelled = false;
    apiFetch("saved-passages/")
      .then((r) => (r.ok ? r.json() : []))
      .then((items) => !cancelled && setSaved(items.some((i) => i.passage_id === passageId)))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user, passageId]);

  const toggle = async () => {
    if (!user) return onNavigate("login");
    setSaving(true);
    setNotice("");
    try {
      const response = saved
        ? await apiFetch(`saved-passages/${passageId}/`, { method: "DELETE" })
        : await apiFetch("saved-passages/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ passage_id: passageId }),
          });
      if (!response.ok) throw new Error();
      setSaved(!saved);
    } catch {
      setNotice("Couldn’t save just now. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const back = () => onNavigate("questions");

  if (!data) {
    return (
      <>
        <Head title="Reflection" onBack={back} />
        <div className="body">
          {error ? <Failed text={error} onRetry={() => setAttempt((n) => n + 1)} /> : <Loading />}
        </div>
      </>
    );
  }

  const look = feelingFor(feeling?.name) || feelingFor("Anxiety");
  const Art = Feelings[look.art + "Wide"];
  const saintName = data.question?.saint;
  const saintSlug = data.question?.saint_slug;
  const drawn = drawnSaint(saintSlug);
  const thoughts = toParagraphs(passage?.reflection);
  const longVerse = (passage?.verse_text || "").length > 160;

  return (
    <>
      <div className="hero" style={{ minHeight: 312, display: "flex", alignItems: "flex-end", padding: "120px 20px 24px" }}>
        <Art className="fill" />
        <div className="hero-top">
          <Round onClick={back} icon="back" label="Back" kind="light" />
          {passage && <Heart on={saved} kind="light" label={saved ? "Remove from saved verses" : "Save verse"} disabled={saving} onClick={toggle} />}
          {passage && <Round icon="share" label="Share verse" kind="light" onClick={() => share(passage.bible_reference, `“${passage.verse_text}” ${passage.bible_reference}`)} />}
        </div>
        <div style={{ position: "relative", textShadow: "0 1px 10px rgba(0,0,0,0.45)" }}>
          <h1 className="title" style={{ fontSize: longVerse ? "1.1875rem" : "1.5rem", lineHeight: 1.35, whiteSpace: "pre-line" }}>
            {passage ? passage.verse_text : "We’re still preparing Scripture for this question."}
          </h1>
          {passage && <p className="strong" style={{ marginTop: 12, color: "var(--gold-soft)" }}>{passage.bible_reference}{passage.translation ? ` · ${passage.translation}` : ""}</p>}
        </div>
      </div>
      <div className="body">
        {notice && <p className="error" role="alert">{notice}</p>}
        <p className="muted">{data.question?.text}</p>
        {(thoughts.length > 0 || passage?.takeaway) && (
          <section className="stack tight">
            <h2 className="heading">A thought for you</h2>
            {thoughts.map((t, i) => <p key={i} className="text">{t}</p>)}
            {passage.takeaway && <p className="text strong">{passage.takeaway}</p>}
          </section>
        )}
        {passage?.prayer && (
          <Card kind="gold" className="stack tight">
            <h2 className="heading">Pray with me</h2>
            <p className="text" style={{ color: "#40330f", whiteSpace: "pre-line" }}>{passage.prayer}</p>
          </Card>
        )}
        {saintName && (drawn ? (
          <Link to={`/saint?id=${drawn.id}`} className="card line" style={{ padding: 14 }}>
            <span className="arch s"><SaintArt saint={drawn} /></span>
            <span className="grow"><span className="small muted">{saintName} understands this</span><br /><span className="card-title">Read the story</span></span>
            <Icon name="chev" size={20} />
          </Link>
        ) : (
          <Card className="line" style={{ padding: 14 }}>
            {saintSlug && <span className="arch s"><img src={`${import.meta.env.BASE_URL}saints/${saintSlug}.webp`} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></span>}
            <span className="grow"><span className="small muted">A saint to walk with you</span><br /><span className="card-title">{saintName}</span></span>
          </Card>
        ))}
        <div className="actions">
          <Btn to="/prayer-new" icon="pray">Request prayer</Btn>
          <Btn to="/journeys" kind="soft">Start a journey</Btn>
          <Link to="/prayer-help" className="link red">I need help right now</Link>
        </div>
      </div>
    </>
  );
}
