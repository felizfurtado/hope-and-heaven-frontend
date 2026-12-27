import { useState } from "react";
import logo from "../assets/logo3.png";
import { feelingPicture } from "../components/comfort/feelingPictures";
import { Icon } from "../ui/Icon";
import { Failed } from "../ui/ui";
import useApiList from "../ui/useApiList";
import useFeelings from "../ui/useFeelings";
import { feelingFor } from "../ui/lib";
import "./SubtopicPage.css";

const label = (name) => feelingFor(name)?.name || name;

// The inside screen of Comfort: pick what sounds most like you.
export default function SubtopicPage(props) {
  // A new feeling starts with an empty, closed search.
  return <Subtopics key={props.feeling.id} {...props} />;
}

function Subtopics({ feeling, onNavigate }) {
  const { feelings } = useFeelings();
  const list = useApiList(`feelings/${feeling.id}/situations/`, "Unable to load situations.");
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");

  const current = feelingPicture(feeling.name) || feelingPicture("Anxiety");
  const words = query.trim().toLowerCase();
  const found = [...list.items]
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .filter((s) => s.title.toLowerCase().includes(words));

  const toggleSearch = () => {
    setQuery("");
    setSearching(!searching);
  };

  return (
    <div className="cq" style={{ "--bg": current.bg }}>
      <section className="cq-scene">
        <img src={current.src} alt="" />
        <header className="cq-header">
          <button type="button" className="cq-round" aria-label="Back to Comfort" onClick={() => onNavigate("comfort")}><Icon name="back" size={22} /></button>
          <div className="cq-brand">
            <span className="cq-logo"><img src={logo} alt="" /></span>
            <div>
              <div className="cq-brand-name">Hope &amp; Heaven</div>
              <div className="cq-brand-by">BY ASHER</div>
            </div>
          </div>
          <button type="button" className="cq-round" aria-label="Home" onClick={() => onNavigate("home")}><Icon name="home" size={20} /></button>
        </header>
        <div className="cq-label">
          <span>{current.line}</span>
          <h1>{label(feeling.name)}</h1>
        </div>
      </section>

      <div className="cq-main">
        <div className="cq-panel">
          <div className="cq-ask">
            <h2>Which one sounds most like you?</h2>
            <button type="button" className="cq-find" aria-label={searching ? "Close search" : "Search"} aria-expanded={searching} onClick={toggleSearch}>
              {searching ? <span aria-hidden="true">✕</span> : <Icon name="find" size={20} />}
            </button>
          </div>

          {searching && (
            <input autoFocus className="cq-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" aria-label="Search" />
          )}

          {list.loading ? (
            [1, 2, 3, 4, 5].map((n) => <div key={n} className="cq-loading"><span /></div>)
          ) : list.error ? (
            <Failed text={list.error} onRetry={list.retry} />
          ) : found.length ? (
            <ul>
              {found.map((s) => (
                <li key={s.id}>
                  <button type="button" onClick={() => onNavigate("questions", { feelingId: feeling.id, feelingName: feeling.name, situationId: s.id, situationTitle: s.title })}>
                    <span>{s.title}</span>
                    <Icon name="chev" size={17} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="cq-none">{list.items.length ? "Nothing matches. Try another word." : "We are still preparing this. Please choose another feeling."}</p>
          )}
        </div>

        <h2 className="cq-else">Feeling something else?</h2>
        <div className="cq-others">
          {feelings.filter((f) => f.id !== feeling.id).map((f) => (
            <button key={f.id} type="button" onClick={() => onNavigate("subtopics", f)}>
              <span><img src={feelingPicture(f.name)?.src || current.src} alt="" loading="lazy" /></span>
              {label(f.name)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
