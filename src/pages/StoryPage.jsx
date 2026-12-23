import { useEffect, useState } from "react";
import DeleteButton from "../components/community/DeleteButton";
import HeldNotice from "../components/community/HeldNotice";
import timeAgo from "../components/prayer/timeAgo";
import { Btn, Failed, Head, Loading, Tag } from "../ui/ui";
import { send, store, useStored } from "../ui/account";
import {
  categoryLabel,
  deleteSaintStory,
  deleteStory,
  getSaintStory,
  getStory,
  publishStory,
  reportStory,
  saintImage,
} from "../services/community";

const NONE = [];

// The reading page for one story.
export default function StoryPage({ kind, id, onNavigate }) {
  const saint = kind === "saint";
  const back = saint ? "saint-stories" : "stories";
  const [story, setStory] = useState(null);
  const [error, setError] = useState("");
  const [reported, setReported] = useState("");

  useEffect(() => {
    let cancelled = false;
    (saint ? getSaintStory : getStory)(id)
      .then((data) => {
        if (!cancelled) setStory(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      });
    return () => {
      cancelled = true;
    };
  }, [saint, id]);

  const remove = async () => {
    await (saint ? deleteSaintStory : deleteStory)(id);
    onNavigate(back);
  };

  const publish = async () => {
    await publishStory(id);
    setStory((current) => ({ ...current, state: "" }));
  };

  const report = () =>
    reportStory(id, "Reported from the story page")
      .then(() => setReported("Thank you, we'll look at it."))
      .catch((err) => setReported(err.message));

  const hope = useStored("hh-hope", NONE);
  const gave = hope.includes(id);
  const toggleHope = () => {
    const next = gave ? hope.filter((x) => x !== id) : [...hope, id];
    store("hh-hope", next);
    send(`stories/${id}/hope/`, gave ? "DELETE" : "POST");
  };

  return (
    <>
      <Head title={saint ? "Saint story" : "Story of hope"} back={`/${back}`} />
      <article className="body grow">
        {error && <Failed text={error} />}
        {!story && !error && <Loading />}
        {story && (
          <>
            {saint && story.saint_slug && (
              <span className="arch" style={{ width: 200, height: 200, margin: "0 auto" }}><img src={saintImage(story.saint_slug)} alt={story.saint_name} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></span>
            )}
            <header>
              <Tag>{saint ? story.saint_name : categoryLabel(story.category)}</Tag>
              <h2 className="display" style={{ margin: "18px 0 10px", overflowWrap: "anywhere" }}>{story.title}</h2>
              <p className="muted">{!saint && `${story.name} · `}{timeAgo(story.created_at)} · {story.minutes} min read</p>
            </header>
            <p className="text" style={{ fontSize: "1.0625rem", whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{story.text}</p>
            <HeldNotice state={story.state} onPublish={saint ? null : publish} />
            <div className="actions push">
              {!saint && <Btn kind="gold" icon={gave ? "check" : undefined} aria-pressed={gave} onClick={toggleHope}>{gave ? "Encouraged you" : "This encouraged me"}</Btn>}
              {!saint && <Btn to="/story-new" icon="pen">Share your story</Btn>}
              {story.can_delete && <DeleteButton onDelete={remove} />}
              {!saint && !story.is_mine && !reported && <button type="button" className="link muted" onClick={report}>Report this story</button>}
              {reported && <p role="status" className="small muted center">{reported}</p>}
            </div>
          </>
        )}
      </article>
    </>
  );
}
