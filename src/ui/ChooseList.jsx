import Link from "./Link";
import { Icon } from "./Icon";
import { Failed, Head, Loading } from "./ui";

// The design's "Which one sounds most like you?" screen.
export default function ChooseList({ back, onBack, chips, title, items, loading, error, onRetry, onPick, empty, children }) {
  return (
    <>
      <Head title={back} onBack={onBack} />
      <div className="body grow" style={{ gap: 24 }}>
        {chips}
        <h2 className="title">{title}</h2>
        {children}
        {loading && <Loading />}
        {!loading && error && <Failed text={error} onRetry={onRetry} />}
        {!loading && !error && (
          <div className="stack">
            {!items.length && <p className="text muted">{empty}</p>}
            {items.map((item) => (
              <button key={item.id} type="button" className="card line" style={{ padding: "18px 18px 18px 20px", width: "100%", textAlign: "left" }} onClick={() => onPick(item)}>
                <span className="grow text" style={{ fontWeight: 500, lineHeight: 1.4 }}>{item.label}</span>
                <span className="round" style={{ width: 34, height: 34, background: "var(--gold-pale)", color: "var(--gold-text)" }}><Icon name="chev" size={18} /></span>
              </button>
            ))}
          </div>
        )}
        <Link to="/prayer-help" className="link red push"><Icon name="phone" size={18} />I need help right now</Link>
      </div>
    </>
  );
}
