import logo from "../../assets/logo3.png";
import { Round } from "../../ui/ui";
import FeelingPicture from "./FeelingArt";
import { feelingPicture } from "./feelingPictures";
import "../../ui/comfort.css";

// An inner page of Comfort: the feeling's picture behind the header, with the
// page itself on a rounded sheet that slides up over it.
export default function InnerScreen({ name, title, line, label, back, backLabel = "Back", children }) {
  const picture = feelingPicture(name);
  const bg = picture?.bg || "#14392c";

  return (
    <>
      <section className="cf-scene" style={{ background: bg }}>
        <div className="cf-scene-art">
          <FeelingPicture name={name} part="scene" />
        </div>
        <div
          className="cf-scene-fade"
          style={{ background: `linear-gradient(${bg}, ${bg}00 40%), linear-gradient(90deg, ${bg} 20%, ${bg}00 52%)` }}
        />
        <header className="cf-scene-header">
          <Round onClick={back} icon="back" label={backLabel} />
          <div className="cf-center">
            <span className="cf-logo-badge"><img src={logo} alt="" /></span>
            <span>
              <span className="brand-name">Hope &amp; Heaven</span>
              <span className="brand-by">BY ASHER</span>
            </span>
          </div>
          <Round to="/home" icon="home" label="Home" />
        </header>
        <div className={label ? "cf-scene-text cf-topic" : "cf-scene-text"}>
          {label && <span>{label}</span>}
          <h1>{title}</h1>
          {line && <p>{line}</p>}
        </div>
      </section>

      <div className="cf-sheet">{children}</div>
    </>
  );
}
