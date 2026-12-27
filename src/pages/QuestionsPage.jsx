import logo from "../assets/logo3.png";
import { feelingPicture } from "../components/comfort/feelingPictures";
import { Icon } from "../ui/Icon";
import { Failed } from "../ui/ui";
import useApiList from "../ui/useApiList";
import { feelingFor } from "../ui/lib";
import "./SubtopicPage.css";

// Opens after a topic is tapped: pick the question that sounds like you.
export default function QuestionsPage({ feeling, situation, onNavigate }) {
  const list = useApiList(`situations/${situation.id}/questions/`, "Unable to load questions.");
  const current = feelingPicture(feeling.name) || feelingPicture("Anxiety");
  const pick = (q) => onNavigate("reflection", { feelingId: feeling.id, feelingName: feeling.name, situationId: situation.id, situationTitle: situation.title, questionId: q.id });

  return (
    <div className="cq cq-questions" style={{ "--bg": current.bg }}>
      <section className="cq-scene">
        <img src={current.src} alt="" />
        <header className="cq-header">
          <button type="button" className="cq-round" aria-label="Back" onClick={() => onNavigate("subtopics")}><Icon name="back" size={22} /></button>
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
          <span>{feelingFor(feeling.name)?.name || feeling.name}</span>
          <h1>{situation.title || "Your situation"}</h1>
        </div>
      </section>

      <div className="cq-main">
        <div className="cq-panel">
          <div className="cq-ask">
            <h2>Which one sounds most like you?</h2>
          </div>

          {list.loading ? (
            [1, 2, 3, 4].map((n) => <div key={n} className="cq-loading"><span /></div>)
          ) : list.error ? (
            <Failed text={list.error} onRetry={list.retry} />
          ) : list.items.length ? (
            <ul>
              {list.items.map((q) => (
                <li key={q.id}>
                  <button type="button" onClick={() => pick(q)}>
                    <span>{q.text}</span>
                    <Icon name="chev" size={17} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="cq-none">We’re still preparing questions for this situation.</p>
          )}
        </div>
      </div>
    </div>
  );
}
