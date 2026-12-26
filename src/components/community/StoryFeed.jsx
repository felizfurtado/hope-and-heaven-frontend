import { categoryLabel } from "../../services/community";
import { send, store, useStored } from "../../ui/account";
import { Icon } from "../../ui/Icon";
import Link from "../../ui/Link";
import { toneFor } from "../prayer/feed";
import timeAgo from "../prayer/timeAgo";
import useFeedScreen from "../prayer/useFeedScreen";

const NONE = [];

// Full-screen swipe view of people's stories. The whole story, with report,
// block and delete, is on its own page behind "Read story".
export default function StoryFeed({ list, ids, tones, onClose }) {
  const closeButton = useFeedScreen(onClose);
  const hope = useStored("hh-hope", NONE);
  const items = ids.map((id) => list.items.find((i) => i.id === id)).filter(Boolean);

  const toggleHope = (key) => {
    const gave = hope.includes(key);
    store("hh-hope", gave ? hope.filter((x) => x !== key) : [...hope, key]);
    send(`stories/${key}/hope/`, gave ? "DELETE" : "POST");
  };

  return (
    <div className="pc-feed" role="dialog" aria-modal="true" aria-label="Stories">
      <button ref={closeButton} type="button" className="pc-close" aria-label="Back to all stories" onClick={onClose}>
        <Icon name="back" />
      </button>

      <div className="pc-scroller">
        {items.map((item, i) => {
          const key = String(item.id);
          const gave = hope.includes(key);
          const name = item.name || "Someone";
          return (
            <section key={item.id} className={`pc-slide pc-tone-${tones[item.id] || toneFor(i)}`}>
              <div className="pc-slide-body">
                <div>
                  <h2 className="pc-story-title">{item.title}</h2>
                  <p className="pc-excerpt">{item.excerpt}</p>
                  <Link to={`/story?id=${item.id}`} className="pc-read">Read story · {item.minutes} min</Link>
                </div>
              </div>

              <div className="pc-rail">
                <button type="button" className="pc-pray" aria-label="This encouraged me" aria-pressed={gave} onClick={() => toggleHope(key)}>
                  <Icon name="heart" size={30} fill={gave ? "currentColor" : "none"} />
                </button>
                <span>Gave me hope</span>
              </div>

              <footer className="pc-slide-foot">
                <div className="pc-person">
                  <span className="pc-avatar" aria-hidden="true">{name.trim().charAt(0).toUpperCase()}</span>
                  <div>
                    <strong>{name}</strong>
                    <small>{timeAgo(item.created_at)}, {categoryLabel(item.category)}{item.state ? ", not public" : ""}</small>
                  </div>
                </div>
                <div className="pc-hint">
                  {i === 0 && items.length > 1 ? "Swipe up for the next story" : `${i + 1} of ${items.length}`}
                </div>
              </footer>
            </section>
          );
        })}

        <section className="pc-slide pc-end">
          <h2>{list.hasMore ? "That's all for now." : "That's every story."}</h2>
          <button type="button" onClick={onClose}>Back to stories</button>
        </section>
      </div>
    </div>
  );
}
