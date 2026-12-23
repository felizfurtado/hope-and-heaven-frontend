import * as Art from "./art/Feelings";
import { Failed, Loading } from "./ui";
import { feelingFor } from "./lib";
import useFeelings from "./useFeelings";

export default function FeelingGrid({ onNavigate }) {
  const { feelings, loading, error, retry } = useFeelings();
  if (loading) return <Loading />;
  if (error) return <Failed text={error} onRetry={retry} />;
  return (
    <nav className="feelings drawn" aria-label="Choose a feeling">
      {feelings.map((f) => {
        const look = feelingFor(f.name);
        const Drawing = look && Art[look.art + "Card"];
        return (
          <button key={f.id} type="button" className="feeling" onClick={() => onNavigate("subtopics", f)}>
            {Drawing && <Drawing viewBox="0 12 190 214" preserveAspectRatio="xMidYMid slice" />}
            <span>{look?.name || f.name}</span>
          </button>
        );
      })}
    </nav>
  );
}
