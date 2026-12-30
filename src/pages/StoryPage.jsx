import { useEffect, useState } from "react";
import DeleteButton from "../components/community/DeleteButton";
import HeldNotice from "../components/community/HeldNotice";
import ReportBlock from "../components/community/ReportBlock";
import SaintStory from "../components/community/SaintStory";
import timeAgo from "../components/prayer/timeAgo";
import { Btn, Failed, Head, Loading, Tag } from "../ui/ui";
import { send, store, useStored } from "../ui/account";
import {
  blockStoryAuthor,
  categoryLabel,
  deleteSaintStory,
  deleteStory,
  getSaintStory,
  getStory,
  publishStory,
  reportStory,
} from "../services/community";

const NONE = [];

// The reading page for one story.
export default function StoryPage({ kind, id, onNavigate }) {
  const saint = kind === "saint";
  const back = saint ? "saint-stories" : "stories";
  const [story, setStory] = useState(null);
  const [error, setError] = useState("");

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

  const hope = useStored("hh-hope", NONE);
  const gave = hope.includes(id);
  const toggleHope = () => {
    const next = gave ? hope.filter((x) => x !== id) : [...hope, id];
    store("hh-hope", next);
    send(`stories/${id}/hope/`, gave ? "DELETE" : "POST");
  };

  if (saint) {
    return (
      <SaintStory
        story={story}
        error={error}
        onBack={() => onNavigate(back)}
        onHome={() => onNavigate("home")}
        onMore={() => onNavigate(back)}
        onDelete={remove}
      />
    );
  }

  return (
    <>
      <Head title="Story of hope" back={`/${back}`} />
      <article className="body grow">
        {error && <Failed text={error} />}
        {!story && !error && <Loading />}
        {story && (
          <>
            <header>
              <Tag>{categoryLabel(story.category)}</Tag>
              <h2 className="display" style={{ margin: "18px 0 10px", overflowWrap: "anywhere" }}>{story.title}</h2>
              <p className="muted">{story.name} · {timeAgo(story.created_at)} · {story.minutes} min read</p>
            </header>
            <p className="text" style={{ fontSize: "1.0625rem", whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{story.text}</p>
            <HeldNotice state={story.state} onPublish={publish} />
            <div className="actions push">
              <Btn kind="gold" icon={gave ? "check" : undefined} aria-pressed={gave} onClick={toggleHope}>{gave ? "Encouraged you" : "This encouraged me"}</Btn>
              <Btn to="/story-new" icon="pen">Share your story</Btn>
              {story.can_delete && <DeleteButton onDelete={remove} />}
              {!story.is_mine && !story.state && (
                <ReportBlock
                  onReport={() => reportStory(id, "Reported from the story page")}
                  onBlock={async () => {
                    await blockStoryAuthor(id);
                    onNavigate(back);
                  }}
                />
              )}
            </div>
          </>
        )}
      </article>
    </>
  );
}
