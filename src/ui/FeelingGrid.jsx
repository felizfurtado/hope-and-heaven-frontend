import { feelingPicture } from "../components/comfort/feelingPictures";
import { Failed, Loading } from "./ui";
import { feelingFor } from "./lib";
import useFeelings from "./useFeelings";
import "./FeelingGrid.css";


// Tile colours. Keep them dark, because the name on top is white.
const TILE = { sad: "#23474f", anxious: "#1f5241", angry: "#6f3527", grateful: "#76581a", far: "#4d3b2b", tempted: "#47501f" };

// A coloured tile with a round picture for each feeling (Home and Comfort).
export default function FeelingGrid({ onNavigate }) {
  const { feelings, loading, error, retry } = useFeelings();
  if (loading) return <Loading />;
  if (error) return <Failed text={error} onRetry={retry} />;
  return (
    <nav className="fs-grid" aria-label="Choose a feeling">
      {feelings.map((f) => (
        <button key={f.id} type="button" className="fs-tile" style={{ background: TILE[feelingFor(f.name)?.id] || TILE.sad }} onClick={() => onNavigate("subtopics", f)}>
          <img src={(feelingPicture(f.name) || feelingPicture("Sadness")).src} alt="" />
          <span>{feelingFor(f.name)?.name || f.name}</span>
        </button>
      ))}
    </nav>
  );
}
