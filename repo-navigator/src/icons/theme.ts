import type { IconKey } from "./resolver.js";

/**
 * Original lightweight icon theme drawn for this repository: simple geometric
 * 16x16 glyphs (D7). Mid-tone palette chosen to read on both light and dark
 * backgrounds; icons are decorative and always `aria-hidden`.
 */
export interface Glyph {
  color: string;
  /** Filled subpaths (SVG path data). */
  fills?: string[];
  /** Stroked subpaths rendered with round caps. */
  strokes?: string[];
  /** Filled circles as [cx, cy, r]. */
  dots?: Array<[number, number, number]>;
  strokeWidth?: number;
}

const FILE_BASE = "M5 1.5h4.5L13 5v8.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1z";
const FOLDER_BASE =
  "M1.5 3a1 1 0 0 1 1-1H6l1.5 1.5h5.5a1 1 0 0 1 1 1V12.5a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z";
const FOLDER_BACK =
  "M1.5 3a1 1 0 0 1 1-1H6l1.5 1.5h5.5a1 1 0 0 1 1 1V7h-7a1.2 1.2 0 0 0-1.1.74L3.2 13.4a1 1 0 0 1-.95.68H2.5a1 1 0 0 1-1-1z";
const FOLDER_FLAP =
  "M3.6 12.9l1.9-4.4a.6.6 0 0 1 .55-.36h7.8a.55.55 0 0 1 .5.78l-1.75 4a1 1 0 0 1-.92.58H3.9a.35.35 0 0 1-.3-.6z";

const DETAIL_LINES = "M6 8h5v1.2H6zM6 10.4h4v1.2H6zM6 5.6h3v1.2H6z";
const DETAIL_IMAGE = [
  "M5.5 11.5l2-2.6 1.5 1.9 1.3-1.4 1.7 2.1z",
  "M10 6.9a1 1 0 1 1-2 0 1 1 0 0 1 2 0z",
];
const DETAIL_ARCHIVE = "M6 7.2h4.4v1.2H6zM6 9.6h4.4v1.2H6zM6 12h2.6v1.2H6z";

export const ICON_THEME: Record<IconKey, Glyph> = {
  folder: { color: "#7b8794", fills: [FOLDER_BASE] },
  "folder-open": { color: "#7b8794", fills: [FOLDER_BACK, FOLDER_FLAP] },
  "folder-github": { color: "#8250df", fills: [FOLDER_BASE], dots: [[7.75, 9, 1.9]] },
  "folder-src": { color: "#3f9268", fills: [FOLDER_BASE] },
  "folder-test": { color: "#cd7434", fills: [FOLDER_BASE] },
  "folder-docs": { color: "#4c7fd0", fills: [FOLDER_BASE] },

  file: { color: "#7b8794", fills: [FILE_BASE] },
  js: {
    color: "#b5912f",
    fills: [FILE_BASE],
    strokes: ["M6.2 8.2h1.4v3.1a1.1 1.1 0 0 1-1.1 1.1"],
    strokeWidth: 1.1,
  },
  ts: {
    color: "#3178c6",
    fills: [FILE_BASE],
    strokes: [
      "M5.8 8.2h2.4M7 8.2v4M9.4 8.8c.9-.9 2.4-.5 2.4.6 0 1.3-2.3 1-2.3 2.3 0 1.1 1.6 1.5 2.5.6",
    ],
    strokeWidth: 1.1,
  },
  json: {
    color: "#a2703a",
    fills: [FILE_BASE],
    dots: [
      [6.4, 7, 0.9],
      [10, 9.8, 0.9],
    ],
  },
  yaml: {
    color: "#8a63c9",
    fills: [FILE_BASE],
    strokes: ["M6 7l1.6 4L9.4 7M10.6 7v4"],
    strokeWidth: 1.1,
  },
  toml: {
    color: "#a2703a",
    fills: [FILE_BASE],
    strokes: ["M5.8 7h4.8M8.2 7v5.2"],
    strokeWidth: 1.1,
  },
  xml: {
    color: "#6f9e4a",
    fills: [FILE_BASE],
    strokes: ["M7 7L5 9.5 7 12M9.4 7l2 2.5-2 2.5"],
    strokeWidth: 1.1,
  },
  csv: {
    color: "#5f9e6e",
    fills: [
      FILE_BASE,
      "M5.8 7.6h1.4v1.2H5.8zM7.6 7.6h1.4v1.2H7.6zM9.4 7.6h1.4v1.2H9.4zM5.8 9.6h1.4v1.2H5.8zM7.6 9.6h1.4v1.2H7.6zM9.4 9.6h1.4v1.2H9.4z",
    ],
  },
  html: {
    color: "#c1663a",
    fills: [FILE_BASE],
    strokes: ["M7 7L5 9.5 7 12M9.4 7l2 2.5-2 2.5"],
    strokeWidth: 1.1,
  },
  css: {
    color: "#3d7fc4",
    fills: [FILE_BASE],
    strokes: ["M10.4 7.2H7.6l-.2 1.6h2.4l-.3 2-1.5.4-1.4-.5"],
    strokeWidth: 1.1,
  },
  markdown: {
    color: "#5a7ea6",
    fills: [FILE_BASE],
    strokes: ["M5.8 11V7.2l2 2.4 2-2.4V11"],
    strokeWidth: 1.2,
  },
  text: { color: "#7b8794", fills: [FILE_BASE, DETAIL_LINES] },
  image: { color: "#458f9e", fills: [FILE_BASE, ...DETAIL_IMAGE] },
  svg: {
    color: "#a35fb0",
    fills: [FILE_BASE],
    strokes: ["M6.2 7.4a1.1 1.1 0 1 0-.1 2.2c1.6.1 1.5 2.6-.1 2.5"],
    strokeWidth: 1.1,
  },
  archive: { color: "#a0813f", fills: [FILE_BASE, DETAIL_ARCHIVE] },
  lock: {
    color: "#b58a3c",
    fills: [
      "M3.5 7.2h9a1.5 1.5 0 0 1 1.5 1.5v4.8a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5V8.7a1.5 1.5 0 0 1 1.5-1.5z",
    ],
    strokes: ["M5.2 7V5.3a2.8 2.8 0 0 1 5.6 0V7"],
  },
  license: { color: "#4c8f6b", fills: [FILE_BASE, DETAIL_LINES], dots: [[8.6, 9.8, 1.4]] },
  readme: { color: "#4c7fd0", fills: [FILE_BASE, DETAIL_LINES] },
  git: {
    color: "#c14e4e",
    dots: [
      [4.3, 3.8, 1.8],
      [11.7, 3.8, 1.8],
      [4.3, 12.2, 1.8],
    ],
    strokes: ["M4.3 5.6v4.8M11.7 5.6v1.4c0 1.4-1.1 2.4-2.5 2.4H6.4"],
  },
  config: { color: "#7b8794", fills: [FILE_BASE], dots: [[8.2, 9, 1.5]] },
  dockerfile: {
    color: "#2f96c9",
    fills: [
      "M2.5 8.4h2.2v2H2.5zM5.1 8.4h2.2v2H5.1zM7.7 8.4h2.2v2H7.7zM5.1 6h2.2v2H5.1zM7.7 6h2.2v2H7.7zM2 11h12.6c-.7 2.3-2.9 4-6.3 4-3.1 0-5.5-1.6-6.3-4z",
    ],
  },
  makefile: {
    color: "#7a9e4a",
    fills: ["M9.5 2.5l4 4-1.8 1.8-4-4zM6.6 5.4l4 4-6 6-4-4z"],
    strokes: ["M8.6 7.4l-2 2"],
  },
  ci: {
    color: "#8250df",
    dots: [[8, 8.6, 2.2]],
    strokes: ["M2.8 8a5.2 5.2 0 1 1 1.7 3.9M8 2.8V5"],
    strokeWidth: 1.3,
  },
  test: {
    color: "#cd7434",
    fills: [
      "M6 2h4v1.2h-.7v2.4l2.6 5.6A1.8 1.8 0 0 1 10.3 14H5.7a1.8 1.8 0 0 1-1.6-2.8L6.7 5.6V3.2H6z",
    ],
  },
  python: {
    color: "#3d77a8",
    fills: [FILE_BASE],
    strokes: ["M7 7.4h2.4M6.6 10.6h3"],
    strokeWidth: 1.2,
  },
  ruby: { color: "#b34a5a", fills: [FILE_BASE, "M6 11l2-4.4L10 11z"] },
  go: {
    color: "#4595c8",
    fills: [FILE_BASE],
    strokes: ["M6 8.4h2.6M10 8.4h.01"],
    strokeWidth: 1.3,
  },
  rust: { color: "#a8622f", fills: [FILE_BASE], dots: [[8.2, 9, 1.7]] },
  java: {
    color: "#b07d3f",
    fills: [FILE_BASE],
    strokes: ["M6.4 7.2c1.2.8 2.8.8 4 0M6.4 9.2c1.2.8 2.8.8 4 0M6.4 11.2c1.2.8 2.8.8 4 0"],
    strokeWidth: 1.1,
  },
  c: {
    color: "#5a6fb5",
    fills: [FILE_BASE],
    strokes: ["M10.2 7.6a2 2 0 1 0 0 2.8"],
    strokeWidth: 1.2,
  },
  csharp: {
    color: "#7a5fb0",
    fills: [FILE_BASE],
    strokes: ["M6.6 8a1.7 1.7 0 1 0 0 2M9.6 7v4M11.4 7v4M9 8.6h2.9"],
    strokeWidth: 1.1,
  },
  php: {
    color: "#6b7cb5",
    fills: [FILE_BASE],
    strokes: ["M6 11V7.2l1.8 2 1.8-2V11"],
    strokeWidth: 1.2,
  },
  shell: {
    color: "#4f946e",
    fills: [FILE_BASE],
    strokes: ["M5.8 6.4l2.4 2.4-2.4 2.4M9.4 11.4h2.6"],
    strokeWidth: 1.2,
  },
  sql: {
    color: "#a8744a",
    fills: [
      "M8 2.5c2.9 0 5 .9 5 2.1v6.8c0 1.2-2.1 2.1-5 2.1s-5-.9-5-2.1V4.6c0-1.2 2.1-2.1 5-2.1z",
      "M3 4.6c0 1.2 2.1 2.1 5 2.1s5-.9 5-2.1",
    ],
  },
  graphql: {
    color: "#c04a8a",
    dots: [
      [8, 3.2, 1.4],
      [4, 10.4, 1.4],
      [12, 10.4, 1.4],
    ],
    strokes: ["M8 4.6L5.2 9.4M8 4.6l2.8 4.8M5.4 10.4h5.2"],
    strokeWidth: 1.1,
  },
  vue: { color: "#3f9268", fills: [FILE_BASE, "M6 11l2.2-4.6L10.4 11H8.9l-.7-1.6-.7 1.6z"] },
  svelte: {
    color: "#bf5b52",
    fills: [FILE_BASE],
    strokes: [
      "M10 6.6c-.9-1-2.4-.7-3.2.3-.5.7-.3 1.5.4 1.9l1.6.9c.7.4.9 1.2.4 1.9-.8 1-2.3 1.3-3.2.3",
    ],
    strokeWidth: 1.2,
  },
  pdf: {
    color: "#bf4a4a",
    fills: [FILE_BASE, "M6 11.6c1.4-1.8 2-2.7 2.2-3.6.2-.9-.8-1-1-.2-.3 1 .6 2.9 2.6 3.8"],
  },
};
