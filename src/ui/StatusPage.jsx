import { Icon } from "./Icon";
import { Btn } from "./ui";
import "./status.css";

// A whole-screen message: "coming soon" and "page not found".
export default function StatusPage({ icon, code, title, text, user }) {
  return (
    <div className="status">
      <span className="status-icon" aria-hidden="true">{code || <Icon name={icon} size={44} />}</span>
      <h1>{title}</h1>
      <p>{text}</p>
      <Btn to={user ? "/home" : "/explore"} icon="home">{user ? "Back to home" : "Back to start"}</Btn>
    </div>
  );
}
