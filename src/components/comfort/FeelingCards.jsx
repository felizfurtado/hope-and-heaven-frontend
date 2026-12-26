import { Failed, Loading } from "../../ui/ui";
import { feelingFor } from "../../ui/lib";
import useFeelings from "../../ui/useFeelings";
import FeelingPicture from "./FeelingArt";
import "../../ui/comfort.css";

// A tall picture card for each feeling.
export default function FeelingCards({ onNavigate }) {
  const { feelings, loading, error, retry } = useFeelings();
  if (loading) return <Loading />;
  if (error) return <Failed text={error} onRetry={retry} />;
  return (
    <nav className="cf-grid" aria-label="Choose a feeling">
      {feelings.map((f) => (
        <button key={f.id} type="button" className="cf-card" onClick={() => onNavigate("subtopics", f)}>
          <FeelingPicture name={f.name} />
          <span>{feelingFor(f.name)?.name || f.name}</span>
        </button>
      ))}
    </nav>
  );
}
