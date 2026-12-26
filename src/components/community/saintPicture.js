import { createElement } from "react";
import { PadrePioArt, SadArt } from "../../ui/art/HomeArt";
import { SaintArt } from "../../ui/ui";
import { saintImage } from "../../services/community";

const DRAWINGS = { "st-monica": SadArt, "st-padre-pio": PadrePioArt };

export default function saintPicture(saint) {
  if (saint.drawn) return createElement(SaintArt, { saint: saint.drawn });
  const Drawing = DRAWINGS[saint.slug];
  if (Drawing) return createElement(Drawing, { viewBox: "50 40 300 400" });
  return saint.slug ? createElement("img", { src: saintImage(saint.slug), alt: "", loading: "lazy" }) : null;
}
