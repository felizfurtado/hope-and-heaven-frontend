import { Head } from "../ui/ui";
import FeelingCards from "../components/comfort/FeelingCards";

export default function ExplorePage({ user, onNavigate }) {
  return (
    <>
      <Head title="Choose a question" back={user ? "/comfort" : "/login"} />
      <div className="body grow" style={{ gap: 24 }}>
        <h2 className="title">How is your heart today?</h2>
        <FeelingCards onNavigate={onNavigate} />
      </div>
    </>
  );
}
