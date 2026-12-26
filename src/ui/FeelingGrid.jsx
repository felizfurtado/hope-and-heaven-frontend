import { createElement } from "react";
import { AngryArt, AnxiousArt, FarFromGodArt, GratefulArt, SadArt, TemptedArt } from "./art/HomeArt";
import { Failed, Loading } from "./ui";
import { feelingFor } from "./lib";
import useFeelings from "./useFeelings";

// The saint for each feeling, shown in a circle.
const ART = { Sad: SadArt, Anxious: AnxiousArt, Angry: AngryArt, Grateful: GratefulArt, Far: FarFromGodArt, Tempted: TemptedArt };
const FACE = "112 98 176 176";

// A round picture for each feeling (Home).
export default function FeelingGrid({ onNavigate }) {
  const { feelings, loading, error, retry } = useFeelings();
  if (loading) return <Loading />;
  if (error) return <Failed text={error} onRetry={retry} />;
  return (
    <nav className="hm-faces" aria-label="Choose a feeling">
      {feelings.map((f) => (
        <button key={f.id} type="button" onClick={() => onNavigate("subtopics", f)}>
          <span className="hm-face">{createElement(ART[feelingFor(f.name)?.art] || SadArt, { viewBox: FACE })}</span>
          {feelingFor(f.name)?.name || f.name}
        </button>
      ))}
    </nav>
  );
}
