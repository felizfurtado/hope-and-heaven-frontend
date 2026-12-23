import { useEffect, useState } from "react";
import { Card, Failed, Head, Loading } from "../ui/ui";
import timeAgo from "../components/prayer/timeAgo";
import { listBlocks, unblock } from "../services/prayers";

// People whose posts are hidden, with a way to see them again.
export default function BlockedPage() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    listBlocks()
      .then((data) => !cancelled && setItems(data))
      .catch((err) => !cancelled && setError(err.message));
    return () => {
      cancelled = true;
    };
  }, []);

  const remove = async (id) => {
    setError("");
    try {
      await unblock(id);
      setItems((current) => current.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <Head title="Blocked people" back="/profile" card="You won't see their posts" />
      <div className="body grow">
        {error && <Failed text={error} />}
        {!items && !error && <Loading />}
        {items?.length === 0 && <p className="muted center">You haven't blocked anyone.</p>}
        {items?.map((item) => (
          <Card key={item.id}>
            <div className="line" style={{ gap: 12 }}>
              <span className="grow"><span className="strong">{item.name}</span><br /><span className="tiny muted">Blocked {timeAgo(item.created_at)}</span></span>
              <div className="safety"><button type="button" onClick={() => remove(item.id)}>Unblock</button></div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
