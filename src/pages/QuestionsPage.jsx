import InnerScreen from "../components/comfort/InnerScreen";
import { feelingPicture } from "../components/comfort/feelingPictures";
import { Icon } from "../ui/Icon";
import { Failed } from "../ui/ui";
import useApiList from "../ui/useApiList";
import { feelingFor } from "../ui/lib";

// Opens after a topic is tapped: pick the question that sounds like you.
export default function QuestionsPage({ feeling, situation, onNavigate }) {
  const list = useApiList(`situations/${situation.id}/questions/`, "Unable to load questions.");
  const picture = feelingPicture(feeling.name);
  const pick = (q) => onNavigate("reflection", { feelingId: feeling.id, feelingName: feeling.name, situationId: situation.id, situationTitle: situation.title, questionId: q.id });

  return (
    <InnerScreen
      name={feeling.name}
      label={feelingFor(feeling.name)?.name || feeling.name}
      title={situation.title || "Your situation"}
      back={() => onNavigate("subtopics")}
    >
      <h2 className="cf-question cf-topic-question">Which one sounds most like you?</h2>

      {!list.loading && list.error ? (
        <Failed text={list.error} onRetry={list.retry} />
      ) : (
        <div className="cf-list cf-topics">
          {list.loading
            ? [1, 2, 3].map((n) => <div key={n} className="cf-placeholder" style={{ background: picture?.tint }} />)
            : list.items.map((q) => (
                <button key={q.id} type="button" style={{ background: picture?.tint }} onClick={() => pick(q)}>
                  <span>{q.text}</span>
                  <span className="cf-arrow" style={{ background: picture?.accent }}><Icon name="chev" size={18} /></span>
                </button>
              ))}
          {!list.loading && !list.items.length && <p>We’re still preparing questions for this situation.</p>}
        </div>
      )}
    </InnerScreen>
  );
}
