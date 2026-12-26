import { createElement, useEffect, useState } from "react";
import CandlesPicture from "../components/comfort/CandlesPicture";
import FeelingPicture from "../components/comfort/FeelingArt";
import { paragraphs, sentences, splitVerses, thought } from "../components/comfort/answerText";
import { feelingPicture } from "../components/comfort/feelingPictures";
import Link from "../ui/Link";
import { Icon } from "../ui/Icon";
import { Failed, Round, SaintArt } from "../ui/ui";
import { drawnSaint, share, toast } from "../ui/lib";
import { apiFetch } from "../services/api";
import { AngryArt, AnxiousArt, FarFromGodArt, GratefulArt, SadArt, TemptedArt } from "../ui/art/HomeArt";
import "../ui/answer.css";

// Saints who appear in the Home drawings are shown with that same drawing.
const DRAWINGS = {
  "st. monica": SadArt,
  "st. dymphna": AnxiousArt,
  "st. jerome": AngryArt,
  "st. francis of assisi": GratefulArt,
  "st. augustine": FarFromGodArt,
  "st. augustine of hippo": FarFromGodArt,
  "st. michael": TemptedArt,
  "st. michael the archangel": TemptedArt,
};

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

const NIGHT = "#142a22";

// The answer to a question, on one scrolling page.
export default function BibleVersePage({ feeling, questionId, user, onNavigate }) {
  const [state, setState] = useState({ data: null, passage: null, error: "" });
  const [attempt, setAttempt] = useState(0);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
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

  const toggleSave = async () => {
    if (!user) return onNavigate("login");
    if (saving) return;
    const next = !saved;
    setSaved(next);
    setSaving(true);
    try {
      const response = next
        ? await apiFetch("saved-passages/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ passage_id: passageId }),
          })
        : await apiFetch(`saved-passages/${passageId}/`, { method: "DELETE" });
      if (!response.ok) throw new Error();
    } catch {
      setSaved(!next);
      toast("Couldn’t save just now. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const picture = feelingPicture(feeling?.name) || feelingPicture("Anxiety");
  const { bg, tint, accent } = picture;
  const back = () => onNavigate("questions");

  if (!passage) {
    const message = error || (data && "We’re still preparing Scripture for this question.");
    return (
      <div className="ca" style={{ background: bg }}>
        <div className="ca-wait">
          <Round onClick={back} icon="back" label="Back" kind="light" />
          {message
            ? <Failed text={message} onRetry={error ? () => setAttempt((n) => n + 1) : undefined} />
            : <p role="status">One moment…</p>}
        </div>
      </div>
    );
  }

  const steps = sentences(passage.takeaway);
  const { lead, body } = thought(passage.reflection);
  const saintName = data.question?.saint;
  const saintSlug = data.question?.saint_slug;
  const drawn = drawnSaint(saintSlug);
  const drawing = DRAWINGS[saintName?.toLowerCase()];
  const verseText = `“${passage.verse_text}” ${passage.bible_reference}`;

  return (
    <div className="ca" style={{ background: bg }}>
      <div className="ca-scene">
        <FeelingPicture name={feeling?.name || "Anxiety"} part="scene" />
        <div className="ca-fade" style={{ background: `linear-gradient(${bg}66, ${bg}00 34%, ${bg}00 62%, ${bg})` }} />
      </div>

      <header className="ca-header">
        <button type="button" className="ca-round" aria-label="Back" onClick={back}><Icon name="back" size={22} /></button>
        <button type="button" className="ca-round ca-save" style={saved ? { background: "#f0dca7" } : undefined} aria-label="Save" aria-pressed={saved} onClick={toggleSave}>
          <Icon name="save" size={20} fill={saved ? "currentColor" : "none"} />
        </button>
        <button type="button" className="ca-round" aria-label="Share the verse" onClick={() => share(passage.bible_reference, verseText)}>
          <Icon name="share" size={20} />
        </button>
      </header>

      <section className="ca-verse">
        <h1>{data.question?.text}</h1>
        <blockquote>
          {splitVerses(passage.verse_text).map((v, i) => (
            <span key={i}>{v.number && <sup>{v.number}</sup>}{v.text} </span>
          ))}
        </blockquote>
        <cite>{passage.bible_reference}{passage.translation ? `, ${passage.translation}` : ""}</cite>
      </section>

      <section className="ca-sheet ca-light">
        <h2>A thought for you</h2>
        {lead && <p className="ca-lead" style={{ color: accent }}>{lead}</p>}
        {body.map((text, i) => <p key={i} className="ca-body">{text}</p>)}

        {steps.length > 0 && (
          <div className="ca-step">
            <h2>Your step for today</h2>
            <ol className="ca-steps">
              {steps.map((text, i) => (
                <li key={i}>
                  {steps.length > 1 && <span className="ca-number" style={{ background: tint, color: accent }}>{i + 1}</span>}
                  <span>{text}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </section>

      <section className="ca-sheet ca-prayer">
        <div className="ca-candles">
          <CandlesPicture />
          <div className="ca-fade" style={{ background: `linear-gradient(${NIGHT}00 45%, ${NIGHT} 96%)` }} />
        </div>
        <h2>Pray with me</h2>
        {paragraphs(passage.prayer).map((text, i) => <p key={i}>{text}</p>)}
      </section>

      <section className="ca-sheet ca-end">
        {saintName && (
          <>
            {(drawing || drawn || saintSlug) && (
              <span className="ca-portrait">
                {drawing ? createElement(drawing, { viewBox: "60 40 280 280" }) : drawn ? <SaintArt saint={drawn} /> : <img src={`${import.meta.env.BASE_URL}saints/${saintSlug}.webp`} alt="" />}
              </span>
            )}
            <h2>{saintName} understands this</h2>
            {drawn && <Link to={`/saint?id=${drawn.id}`} className="ca-story">Read the story</Link>}
          </>
        )}
        <div className="ca-next">
          <Link to="/prayer-new" className="ca-dark"><Icon name="pray" size={20} />Request prayer</Link>
          <Link to="/journeys" className="ca-line">Journeys (coming soon)</Link>
        </div>
      </section>
    </div>
  );
}
