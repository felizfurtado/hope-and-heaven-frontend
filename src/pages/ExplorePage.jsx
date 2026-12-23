import Link from "../ui/Link";
import { Icon } from "../ui/Icon";
import { Head } from "../ui/ui";
import FeelingGrid from "../ui/FeelingGrid";

export default function ExplorePage({ user, onNavigate }) {
  return (
    <>
      <Head title="Choose a question" back={user ? "/comfort" : "/login"} />
      <div className="body grow" style={{ gap: 24 }}>
        <h2 className="title">How is your heart today?</h2>
        <FeelingGrid onNavigate={onNavigate} />
        <Link to="/prayer-help" className="link red push"><Icon name="phone" size={18} />I need help right now</Link>
      </div>
    </>
  );
}
