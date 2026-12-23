import { useState } from "react";
import ChooseList from "../ui/ChooseList";
import useApiList from "../ui/useApiList";
import useFeelings from "../ui/useFeelings";
import { feelingFor } from "../ui/lib";

export default function SubtopicPage({ feeling, onNavigate }) {
  const { feelings } = useFeelings();
  const [search, setSearch] = useState("");
  const list = useApiList(`feelings/${feeling.id}/situations/`, "Unable to load situations.");
  const items = [...list.items]
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .filter((s) => s.title.toLowerCase().includes(search.trim().toLowerCase()))
    .map((s) => ({ ...s, label: s.title }));

  return (
    <ChooseList
      back="How you feel"
      onBack={() => onNavigate("home")}
      chips={
        <nav className="chips scroll" aria-label="Feeling">
          {feelings.map((f) => (
            <button key={f.id} type="button" className="chip" aria-pressed={f.id === feeling.id} onClick={() => onNavigate("subtopics", f)}>
              {feelingFor(f.name)?.name || f.name}
            </button>
          ))}
        </nav>
      }
      title="Which one sounds most like you?"
      items={items}
      loading={list.loading}
      error={list.error}
      onRetry={list.retry}
      empty={list.items.length ? "No situation matches that search." : "We are still preparing this. Please choose another feeling."}
      onPick={(s) => onNavigate("questions", { feelingId: feeling.id, feelingName: feeling.name, situationId: s.id, situationTitle: s.title })}
    >
      {list.items.length > 6 && <input type="search" className="input" aria-label="Search situations" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} />}
    </ChooseList>
  );
}
