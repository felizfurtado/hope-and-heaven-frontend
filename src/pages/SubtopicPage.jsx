import { useEffect, useRef } from "react";
import FeelingPicture from "../components/comfort/FeelingArt";
import { feelingPicture } from "../components/comfort/feelingPictures";
import PickList from "../components/comfort/PickList";
import useApiList from "../ui/useApiList";
import useFeelings from "../ui/useFeelings";
import { feelingFor } from "../ui/lib";

// The inside screen of Comfort: "How you feel", then pick what sounds like you.
export default function SubtopicPage({ feeling, onNavigate }) {
  const { feelings } = useFeelings();
  const tabs = useRef(null);
  const list = useApiList(`feelings/${feeling.id}/situations/`, "Unable to load situations.");

  // Keep the selected feeling in view, e.g. "Tempted" at the far right.
  useEffect(() => {
    const row = tabs.current;
    const chip = row?.querySelector('[aria-pressed="true"]');
    if (chip) row.scrollLeft = chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2;
  }, [feeling.id, feelings]);

  return (
    <PickList
      key={feeling.id}
      scene={{
        name: feeling.name,
        title: feelingFor(feeling.name)?.name || feeling.name,
        line: feelingPicture(feeling.name)?.line,
        back: () => onNavigate("comfort"),
        backLabel: "Back to Comfort",
      }}
      tabs={
        <nav ref={tabs} className="cf-faces" aria-label="Feeling">
          {feelings.map((f) => (
            <button key={f.id} type="button" aria-pressed={f.id === feeling.id} onClick={() => onNavigate("subtopics", f)}>
              <span className="cf-face"><span><FeelingPicture name={f.name} part="face" /></span></span>
              {feelingFor(f.name)?.name || f.name}
            </button>
          ))}
        </nav>
      }
      items={[...list.items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)).map((s) => ({ ...s, label: s.title }))}
      loading={list.loading}
      error={list.error}
      onRetry={list.retry}
      empty="We are still preparing this. Please choose another feeling."
      onPick={(s) => onNavigate("questions", { feelingId: feeling.id, feelingName: feeling.name, situationId: s.id, situationTitle: s.title })}
    />
  );
}
