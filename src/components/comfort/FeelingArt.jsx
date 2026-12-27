import { feelingPicture } from "./feelingPictures";

/* The picture for a feeling, filling its parent. `name` is the backend's
   feeling name. */
export default function FeelingPicture({ name }) {
  const picture = feelingPicture(name);
  return picture ? <img className="cf-photo" src={picture.src} alt="" /> : null;
}
