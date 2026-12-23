import ChooseList from "../ui/ChooseList";
import useApiList from "../ui/useApiList";

export default function QuestionsPage({ feeling, situation, onNavigate }) {
  const list = useApiList(`situations/${situation.id}/questions/`, "Unable to load questions.");
  return (
    <ChooseList
      back={situation.title || "Your situation"}
      onBack={() => onNavigate("subtopics")}
      title="Which one sounds most like you?"
      items={list.items.map((q) => ({ ...q, label: q.text }))}
      loading={list.loading}
      error={list.error}
      onRetry={list.retry}
      empty="We’re still preparing questions for this situation."
      onPick={(q) => onNavigate("reflection", { feelingId: feeling.id, feelingName: feeling.name, situationId: situation.id, situationTitle: situation.title, questionId: q.id })}
    />
  );
}
