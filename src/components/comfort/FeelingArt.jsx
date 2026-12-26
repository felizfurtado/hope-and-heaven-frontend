import { createElement } from "react";
import { feelingPicture } from "./feelingPictures";

/* The picture for a feeling, filling its parent. `name` is the backend's
   feeling name; `part` is "face" for the round tabs. */
export default function FeelingPicture({ name, part }) {
  const picture = feelingPicture(name);
  return picture ? createElement(picture.Art, { viewBox: part && picture[part] }) : null;
}
