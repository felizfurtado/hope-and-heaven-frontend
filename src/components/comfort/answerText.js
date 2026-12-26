// Turns the sheet's plain text into the pieces the answer screens show.

// "15. For we do not... 16. Therefore..." -> [{ number: 15, text }, ...]
export const splitVerses = (verseText) => {
  const parts = (verseText || "").trim().split(/(?:^|\s)(\d{1,3})\.\s+/);
  const verses = parts[0] ? [{ number: "", text: parts[0] }] : [];
  for (let i = 1; i < parts.length; i += 2) verses.push({ number: parts[i], text: parts[i + 1] });
  return verses;
};

// Sentences, without breaking after "St.".
export const sentences = (text) =>
  (text || "").split(/(?<=[.!?][”"]?)(?<!\bSt\.)\s+(?=[A-Z“"])/).filter(Boolean);

export const paragraphs = (text) =>
  (text || "").split(/\n+/).map((part) => part.trim()).filter(Boolean);

// The first sentence stands out; the rest keeps its paragraphs.
export const thought = (reflection) => {
  const [first = "", ...others] = paragraphs(reflection);
  const [lead, ...rest] = sentences(first);
  return { lead: lead || "", body: [rest.join(" "), ...others].filter(Boolean) };
};
