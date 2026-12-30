import { useEffect, useState } from "react";
import { AnonymousSwitch, NoteBox, Topics } from "../ui/compose";
import { Head } from "../ui/ui";
import { SAINTS, createSaintStory, createStory, saintImage } from "../services/community";

const EMPTY = {
  title: "",
  text: "",
  category: "other",
  is_anonymous: true,
  saint_name: "",
  saint_slug: "",
};

const nameFrom = (slug) =>
  `St. ${slug
    .slice(3)
    .split("-")
    .map((word) =>
      ["of", "the"].includes(word) ? word : word[0].toUpperCase() + word.slice(1)
    )
    .join(" ")}`;

// kind: "hope" or "saint". The draft is kept on the phone until it is posted,
// so a long story isn't lost if the page is closed.
export default function ShareStoryPage({ kind, onNavigate }) {
  const saint = kind === "saint";
  const back = saint ? "saint-stories" : "stories";
  const draftKey = `hh-draft-${kind}`;
  const max = saint ? 20000 : 10000;

  const [form, setForm] = useState(() => {
    try {
      return { ...EMPTY, ...JSON.parse(localStorage.getItem(draftKey)) };
    } catch {
      return EMPTY;
    }
  });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    localStorage.setItem(draftKey, JSON.stringify(form));
  }, [draftKey, form]);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));
  const ready =
    form.title.trim() && form.text.trim() && (!saint || form.saint_name.trim());

  const submit = async (event) => {
    event.preventDefault();
    if (!ready || sending) return;
    setSending(true);
    setError("");

    const common = { title: form.title.trim(), text: form.text.trim() };
    try {
      const result = saint
        ? await createSaintStory({
            ...common,
            saint_name: form.saint_name.trim(),
            saint_slug: form.saint_slug,
          })
        : await createStory({
            ...common,
            category: form.category,
            is_anonymous: form.is_anonymous,
          });
      localStorage.removeItem(draftKey);
      onNavigate(result.show_crisis_help ? "prayer-help" : back);
    } catch (err) {
      if (err.data?.show_crisis_help) {
        onNavigate("prayer-help");
        return;
      }
      setError(err.message);
      setSending(false);
    }
  };

  // Picking a portrait also fills in the name.
  const pickSaint = (slug) =>
    setForm((f) => ({
      ...f,
      saint_slug: slug,
      saint_name: slug ? nameFrom(slug) : f.saint_name,
    }));

  return (
    <>
      <Head title={saint ? "Add a saint story" : "Share your story"} back={`/${back}`} card={saint ? "Share a saint who can help someone today." : "Your story may be the hope someone needs."} />
      <form className="rp" onSubmit={submit} noValidate>
        <h2 className="rp-title">{saint ? "Tell their story" : "How did God bring you through?"}</h2>
        <div className="rp-card">
          {saint && (
            <>
              <label className="rp-label" htmlFor="portrait">Portrait (optional)</label>
              <select id="portrait" className="rp-input" value={form.saint_slug} onChange={(e) => pickSaint(e.target.value)}>
                <option value="">No picture</option>
                {SAINTS.map((slug) => <option key={slug} value={slug}>{nameFrom(slug)}</option>)}
              </select>
              {form.saint_slug && <img className="rp-portrait" src={saintImage(form.saint_slug)} alt="" />}
              <label className="rp-label" htmlFor="saint">Saint’s name</label>
              <input id="saint" className="rp-input" maxLength={80} value={form.saint_name} onChange={(e) => set("saint_name", e.target.value)} />
            </>
          )}
          <label className="rp-label" htmlFor="title">Title</label>
          <input id="title" className="rp-input" maxLength={120} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Give it a short title" />
          <span className="rp-label">{saint ? "Story" : "Your story"}</span>
          <NoteBox value={form.text} max={max} onChange={(v) => set("text", v)} readOnly={sending} placeholder={saint ? "Write the story here" : "What were you going through? What changed?"} aria-label={saint ? "Story" : "Your story"} />
          {!saint && (
            <>
              <Topics legend="What is it about?" value={form.category} onChange={(v) => set("category", v)} />
              <AnonymousSwitch on={form.is_anonymous} onChange={(v) => set("is_anonymous", v)} />
            </>
          )}
          {error && <p className="rp-error" role="alert">{error}</p>}
          <button type="submit" className="rp-send" disabled={!ready || sending}>{sending ? "Posting…" : "Publish story"}</button>
          {!saint && <p className="rp-small">Your story appears as soon as you post it. Please leave out other people’s private details.</p>}
        </div>
      </form>
    </>
  );
}
