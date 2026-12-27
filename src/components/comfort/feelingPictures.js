import sad from "../../assets/home/feeling-sad.jpg";
import anxious from "../../assets/home/feeling-anxious.jpg";
import angry from "../../assets/home/feeling-anger.jpg";
import grateful from "../../assets/home/feeling-grateful.jpg";
import far from "../../assets/home/feeling-far.jpg";
import tempted from "../../assets/home/feeling-tempted.jpg";
import { feelingFor } from "../../ui/lib";

// `src` is the picture. `tint` and `accent` colour the rows.
const PICTURES = {
  Sad: { src: sad, bg: "#102e2f", tint: "#e1ecea", accent: "#1f5152", line: "You are not alone in this." },
  Anxious: { src: anxious, bg: "#1a4f39", tint: "#dfeee4", accent: "#24664a", line: "Take a breath. One thing at a time." },
  Angry: { src: angry, bg: "#4a1508", tint: "#f8e3d6", accent: "#8a2c14", line: "You can bring this to God too." },
  Grateful: { src: grateful, bg: "#7a4a0c", tint: "#fbeec9", accent: "#7a4a0c", line: "Let us give thanks together." },
  Far: { src: far, bg: "#0b2a2c", tint: "#dfece9", accent: "#14463c", line: "He is closer than it feels." },
  Tempted: { src: tempted, bg: "#2b3611", tint: "#eaecd2", accent: "#4a5518", line: "You can begin again today." },
};

export const feelingPicture = (name) => PICTURES[feelingFor(name)?.art];
