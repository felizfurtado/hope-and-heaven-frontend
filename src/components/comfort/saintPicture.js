// A saint's drawing is public/saints/<slug>.svg (a 3:4 picture shown in a circle).
// The number is how far down the picture the circle looks: low enough to show
// what the saint holds, higher for crowns, mitres, wings and tall hats.
const DEFAULT_TOP = 80;
const TOP = {
  "st-monica": 60,
  ...Object.fromEntries(
    [
      "augustine-of-hippo", "catherine-laboure", "catherine-of-alexandria", "charles-borromeo", "devasahayam-pillai",
      "dymphna", "elizabeth-of-hungary", "homobonus", "john-paul-ii", "jude",
      "michael-the-archangel", "philip-neri", "raphael-the-archangel", "thomas-more",
      "zelie-martin",
    ].map((name) => [`st-${name}`, 45])
  ),
};

export const saintPicture = (slug) => ({
  src: `${import.meta.env.BASE_URL}saints/${slug}.svg`,
  style: { objectPosition: `50% ${TOP[slug] ?? DEFAULT_TOP}%` },
});
