import Link from "./Link";
import { Icon } from "./Icon";

export default function HelpButton() {
  return (
    <Link to="/prayer-help" className="home-help">
      <span className="mark"><Icon name="phone" size={22} /></span>
      <span className="grow">
        <span className="strong">I need help right now</span><br />
        <span className="small">Helplines you can call today</span>
      </span>
      <Icon name="chev" size={20} />
    </Link>
  );
}
