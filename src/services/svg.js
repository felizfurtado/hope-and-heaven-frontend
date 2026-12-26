// SVG code typed by a notification sender.

// Accepts plain SVG, or SVG copied out of a React file (strokeWidth and so on).
export function cleanSvg(code) {
  let svg = code.trim();
  if (!svg) return "";
  svg = svg
    .replace(/^<\?xml[\s\S]*?\?>\s*/, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/\bclassName=/g, "class=")
    .replace(
      /\b(strokeWidth|strokeLinecap|strokeLinejoin|strokeDasharray|strokeDashoffset|strokeOpacity|strokeMiterlimit|stopColor|stopOpacity|fillOpacity|fillRule|clipPath|clipRule|fontFamily|fontSize|fontWeight|textAnchor)=/g,
      (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
    );
  // A picture needs the namespace; code copied from a page often leaves it out.
  if (/^<svg(?![^>]*\sxmlns=)/.test(svg)) {
    svg = svg.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  return svg;
}

export function isDrawable(svg) {
  if (!svg.startsWith("<svg") || !svg.endsWith("</svg>")) return false;
  const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
  return !doc.querySelector("parsererror");
}

// Shown through <img>, where scripts inside the drawing never run.
export const svgSrc = (svg) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
