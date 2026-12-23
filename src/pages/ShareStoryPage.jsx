import { useEffect, useState } from "react";
import CategoryPick from "../ui/CategoryPick";
import { Btn, Head } from "../ui/ui";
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
      <Head title={saint ? "Add a saint story" : "Share your story"} back={`/${back}`} />
      <form className="body" onSubmit={submit} noValidate style={{ gap: 24 }}>
        <h2 className="title">{saint ? "Tell their story" : "How did God bring you through?"}</h2>
        {saint && (
          <>
            <div className="field">
              <label htmlFor="portrait">Portrait (optional)</label>
              <select id="portrait" className="input" value={form.saint_slug} onChange={(e) => pickSaint(e.target.value)}>
                <option value="">No picture</option>
                {SAINTS.map((slug) => <option key={slug} value={slug}>{nameFrom(slug)}</option>)}
              </select>
              {form.saint_slug && <img src={saintImage(form.saint_slug)} alt="" style={{ width: 64, height: 84, objectFit: "cover", borderRadius: 12 }} />}
            </div>
            <div className="field"><label htmlFor="saint">Saint’s name</label><input id="saint" className="input" maxLength={80} value={form.saint_name} onChange={(e) => set("saint_name", e.target.value)} /></div>
          </>
        )}
        <div className="field"><label htmlFor="title">Title</label><input id="title" className="input" maxLength={120} value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Give it a short title" /></div>
        {!saint && (
          <div className="field"><span className="label">What is it about?</span><CategoryPick label="Story category" value={form.category} onChange={(v) => set("category", v)} /></div>
        )}
        <div className="field">
          <label htmlFor="story">{saint ? "Story" : "Your story"}</label>
          <textarea id="story" className="input" style={{ minHeight: 210 }} maxLength={max} value={form.text} onChange={(e) => set("text", e.target.value)} placeholder={saint ? "Write the story here" : "What were you going through? What changed?"} />
          <p className="tiny muted" style={{ textAlign: "right" }}>{form.text.length.toLocaleString()} / {max.toLocaleString()}</p>
        </div>
        {!saint && (
          <label className="line" style={{ minHeight: 44, fontWeight: 500 }}><input type="checkbox" checked={form.is_anonymous} onChange={(e) => set("is_anonymous", e.target.checked)} style={{ width: 24, height: 24, accentColor: "var(--green)" }} />Hide my name</label>
        )}
        <div className="stack">
          {error && <p className="error" role="alert">{error}</p>}
          <Btn type="submit" disabled={!ready || sending}>{sending ? "Posting…" : "Publish story"}</Btn>
          {!saint && <p className="small muted center">Your story appears as soon as you post it. Please leave out other people’s private details.</p>}
        </div>
      </form>
    </>
  );
}
