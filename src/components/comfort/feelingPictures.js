import { AngryArt, AnxiousArt, FarFromGodArt, GratefulArt, SadArt, TemptedArt } from "../../ui/art/HomeArt";
import { feelingFor } from "../../ui/lib";

// `scene` is the part of the picture shown at the top of an inner page, `face`
// the part in its round tab. `tint` and `accent` colour the rows.
const PICTURES = {
  Sad: { Art: SadArt, bg: "#102e2f", tint: "#e1ecea", accent: "#1f5152", scene: "0 0 400 372", face: "112 98 176 176", line: "You are not alone in this." },
  Anxious: { Art: AnxiousArt, bg: "#1a4f39", tint: "#dfeee4", accent: "#24664a", scene: "0 0 400 372", face: "112 98 176 176", line: "Take a breath. One thing at a time." },
  Angry: { Art: AngryArt, bg: "#4a1508", tint: "#f8e3d6", accent: "#8a2c14", scene: "0 0 400 372", face: "112 98 176 176", line: "You can bring this to God too." },
  Grateful: { Art: GratefulArt, bg: "#7a4a0c", tint: "#fbeec9", accent: "#7a4a0c", scene: "0 0 400 372", face: "112 98 176 176", line: "Let us give thanks together." },
  Far: { Art: FarFromGodArt, bg: "#0b2a2c", tint: "#dfece9", accent: "#14463c", scene: "0 0 400 372", face: "112 98 176 176", line: "He is closer than it feels." },
  Tempted: { Art: TemptedArt, bg: "#2b3611", tint: "#eaecd2", accent: "#4a5518", scene: "0 0 400 372", face: "112 98 176 176", line: "You can begin again today." },
};

export const feelingPicture = (name) => PICTURES[feelingFor(name)?.art];
