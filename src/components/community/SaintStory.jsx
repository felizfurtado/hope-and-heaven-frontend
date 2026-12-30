import { useEffect } from "react";
import logo from "../../assets/logo3.png";
import { Icon } from "../../ui/Icon";
import { Failed } from "../../ui/ui";
import { saintImage } from "../../services/community";
import timeAgo from "../prayer/timeAgo";
import DeleteButton from "./DeleteButton";
import "../../ui/saint-story.css";

// The reading page for one saint story. `story` is null while it is loading.
export default function SaintStory({ story, error, onBack, onHome, onMore, onDelete }) {
  // A new story starts from the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [story?.id]);

  return (
    <div className="ss">
      <header className="ss-header">
        <button type="button" className="ss-round" aria-label="Back" onClick={onBack}><Icon name="back" size={22} /></button>
        <div className="ss-brand">
          <span className="ss-logo"><img src={logo} alt="" /></span>
          <div>
            <div className="ss-brand-name">Hope &amp; Heaven</div>
            <div className="ss-brand-by">BY ASHER</div>
          </div>
        </div>
        <button type="button" className="ss-round" aria-label="Home" onClick={onHome}><Icon name="home" size={20} /></button>
      </header>

      <div className="ss-banner">Saint story</div>

      {error && <div className="ss-card ss-body"><Failed text={error} /></div>}
      {!story && !error && (
        <div className="ss-card ss-loading" role="status" aria-label="Loading">
          <div className="ss-photo" />
          <div className="ss-body"><span /><span /><span /><span /></div>
        </div>
      )}
      {story && (
        <article className="ss-card">
          {story.saint_slug && <img className="ss-photo" src={saintImage(story.saint_slug)} alt={story.saint_name} />}
          <div className="ss-body">
            <p className="ss-saint">{story.saint_name}</p>
            <h1>{story.title}</h1>
            <p className="ss-meta">{timeAgo(story.created_at)} · {story.minutes} min read</p>
            <div className="ss-text">
              {story.text.split(/\n+/).filter(Boolean).map((text, i) => <p key={i}>{text}</p>)}
            </div>
            <div className="ss-end">
              <button type="button" className="ss-more" onClick={onMore}>More saint stories</button>
              {story.can_delete && <DeleteButton onDelete={onDelete} />}
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
