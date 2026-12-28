import { Fragment, useEffect, useState } from "react";
import { paragraphs, sentences, splitVerses, thought } from "../components/comfort/answerText";
import { feelingPicture } from "../components/comfort/feelingPictures";
import Link from "../ui/Link";
import { Icon } from "../ui/Icon";
import { saintPicture } from "../components/comfort/saintPicture";
import { Failed } from "../ui/ui";
import { feelingFor, share, toast } from "../ui/lib";
import { apiFetch } from "../services/api";
import logo from "../assets/logo3.png";
import "../ui/answer.css";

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

const NAV = [
  ["/home", "Home", "home"],
  ["/saint-stories", "Stories", "book"],
  ["/comfort", "Comfort", "heart"],
  ["/prayers", "Prayer", "pray"],
];

// The answer to a question, on one scrolling page.
export default function BibleVersePage({ feeling, topic, questionId, user, onNavigate }) {
  const [state, setState] = useState({ data: null, passage: null, error: "" });
  const [attempt, setAttempt] = useState(0);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const { data, passage, error } = state;
  const passageId = passage?.id;

  // A new answer starts from the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [questionId]);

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
  const current = feelingFor(feeling?.name);
  const message = !passage && (error || (data && "We’re still preparing Scripture for this question."));

  const saintName = data?.question?.saint;
  const saintSlug = data?.question?.saint_slug;

  const shareVerse = () =>
    share(passage.bible_reference, `“${passage.verse_text}” ${passage.bible_reference}`);

  const content = () => {
    const steps = sentences(passage.takeaway);
    const { lead, body } = thought(passage.reflection);

    return (
      <>
        <main className="ca-main">
          <p className="ca-question">{data.question?.text}</p>

          <section className="ca-panel">
            <blockquote>
              {splitVerses(passage.verse_text).map((v, i) => (
                <Fragment key={i}>{v.number && <sup>{v.number}</sup>}{v.text} </Fragment>
              ))}
            </blockquote>
            <cite>{passage.bible_reference}{passage.translation ? `, ${passage.translation}` : ""}</cite>
            <div className="ca-actions">
              <button type="button" className="ca-save" aria-pressed={saved} onClick={toggleSave}>
                <Icon name="save" size={20} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved" : "Save"}
              </button>
              <button type="button" className="ca-share" onClick={shareVerse}>
                <Icon name="share" size={20} /> Share
              </button>
            </div>
          </section>

          <section className="ca-thought">
            <h2>A thought for you</h2>
            {[lead, ...body].filter(Boolean).map((text, i) => <p key={i}>{text}</p>)}
          </section>

          {steps.length > 0 && (
            <section className="ca-panel">
              <h2>Your step for today</h2>
              <ol className="ca-steps">
                {steps.map((text, i) => (
                  <li key={i}>
                    {steps.length > 1 && <b>{i + 1}</b>}
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </main>

        <section className="ca-prayer">
          {saintSlug && (
            <img key={saintSlug} className="ca-saint" {...saintPicture(saintSlug)} alt={saintName} onError={(e) => { e.currentTarget.style.visibility = "hidden"; }} />
          )}
          <h2>Pray with me</h2>
          {paragraphs(passage.prayer).map((text, i) => <p key={i}>{text}</p>)}
        </section>

        <section className="ca-next">
          <h2>You don&rsquo;t have to pray alone</h2>
          <Link to="/prayer-new" className="ca-ask"><Icon name="pray" size={20} /> Request prayer</Link>
          <Link to="/home" className="ca-home"><Icon name="home" size={20} /> Home</Link>
        </section>
      </>
    );
  };

  return (
    <div className="ca" style={{ "--bg": picture.bg }}>
      <section className="ca-scene">
        <img src={picture.src} alt="" />
        <header className="ca-header">
          <button type="button" className="ca-round" aria-label="Back" onClick={() => onNavigate("questions")}>
            <Icon name="back" size={22} />
          </button>
          <div className="ca-brand">
            <span className="ca-logo"><img src={logo} alt="" /></span>
            <div>
              <div className="ca-brand-name">Hope &amp; Heaven</div>
              <div className="ca-brand-by">BY ASHER</div>
            </div>
          </div>
          <Link to="/home" className="ca-round" aria-label="Home"><Icon name="home" size={20} /></Link>
        </header>
        <div className="ca-label">
          {topic && <span>{current?.name || feeling?.name}</span>}
          <h1>{topic || current?.name || feeling?.name}</h1>
        </div>
      </section>

      {passage ? content() : (
        <main className="ca-main">
          {message
            ? <Failed text={message} onRetry={error ? () => setAttempt((n) => n + 1) : undefined} />
            : <div className="ca-panel ca-loading" role="status" aria-label="Loading"><span /><span /><span /><span /></div>}
        </main>
      )}

      <nav className="ca-nav" aria-label="Main">
        {NAV.map(([to, label, icon]) => (
          <Link key={to} to={to} aria-current={to === "/comfort" ? "page" : undefined}>
            <Icon name={icon} size={20} />
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
