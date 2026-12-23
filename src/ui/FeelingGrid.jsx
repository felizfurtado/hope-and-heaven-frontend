import { Anthony, Assisi, Augustine, DeSales, Dymphna, Monica } from "./art/FeelingSaints";
import { Failed, Loading } from "./ui";
import { feelingFor } from "./lib";
import useFeelings from "./useFeelings";

// One saint for each feeling.
const SAINT_FOR = {
  Sad: { name: "St Monica", Art: Monica },
  Anxious: { name: "St Dymphna", Art: Dymphna },
  Angry: { name: "St de Sales", Art: DeSales },
  Grateful: { name: "St Francis", Art: Assisi },
  Far: { name: "St Augustine", Art: Augustine },
  Tempted: { name: "St Anthony", Art: Anthony },
};

export default function FeelingGrid({ onNavigate }) {
  const { feelings, loading, error, retry } = useFeelings();
  if (loading) return <Loading />;
  if (error) return <Failed text={error} onRetry={retry} />;
  return (
    <nav className="feelings drawn saints-row" aria-label="Choose a feeling">
      {feelings.map((f) => {
        const look = feelingFor(f.name);
        const saint = look && SAINT_FOR[look.art];
        return (
          <button key={f.id} type="button" className="feeling" onClick={() => onNavigate("subtopics", f)}>
            {saint && <saint.Art />}
            <span>{look?.name || f.name}{saint && <small>{saint.name}</small>}</span>
          </button>
        );
      })}
    </nav>
  );
}
