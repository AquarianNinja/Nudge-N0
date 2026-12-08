import type { IconKey } from "./resolver.js";
import { ICON_THEME } from "./theme.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const DEFAULT_STROKE_WIDTH = 1.3;

/** Renders a glyph as a 16x16 SVG built with createElementNS (D7). Decorative. */
export function createIconElement(key: IconKey, expanded = false): SVGSVGElement {
  const effectiveKey: IconKey = expanded && key === "folder" ? "folder-open" : key;
  const glyph = ICON_THEME[effectiveKey] ?? ICON_THEME.file;
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("width", "14");
  svg.setAttribute("height", "14");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");

  for (const d of glyph.fills ?? []) {
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", glyph.color);
    svg.append(path);
  }
  const strokeWidth = glyph.strokeWidth ?? DEFAULT_STROKE_WIDTH;
  for (const d of glyph.strokes ?? []) {
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", glyph.color);
    path.setAttribute("stroke-width", String(strokeWidth));
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.append(path);
  }
  for (const [cx, cy, r] of glyph.dots ?? []) {
    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("cx", String(cx));
    circle.setAttribute("cy", String(cy));
    circle.setAttribute("r", String(r));
    circle.setAttribute("fill", glyph.color);
    svg.append(circle);
  }
  return svg;
}
