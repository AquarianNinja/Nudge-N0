export interface ParsedShortcut {
  key: string;
  ctrl: boolean;
  shift: boolean;
  alt: boolean;
  meta: boolean;
}

const MODIFIER_NAMES: Record<string, keyof Omit<ParsedShortcut, "key">> = {
  ctrl: "ctrl",
  control: "ctrl",
  shift: "shift",
  alt: "alt",
  option: "alt",
  meta: "meta",
  cmd: "meta",
  command: "meta",
};

export function parseShortcut(text: string): ParsedShortcut | null {
  const parts = text
    .split("+")
    .map((part) => part.trim().toLowerCase())
    .filter((part) => part.length > 0);
  if (parts.length === 0) return null;
  const parsed: ParsedShortcut = { key: "", ctrl: false, shift: false, alt: false, meta: false };
  for (const part of parts) {
    const modifier = MODIFIER_NAMES[part];
    if (modifier) {
      parsed[modifier] = true;
    } else if (parsed.key === "") {
      parsed.key = part;
    } else {
      return null;
    }
  }
  return parsed.key.length > 0 ? parsed : null;
}

export function matchesShortcut(event: KeyboardEvent, shortcut: ParsedShortcut): boolean {
  return (
    event.key.toLowerCase() === shortcut.key &&
    event.ctrlKey === shortcut.ctrl &&
    event.shiftKey === shortcut.shift &&
    event.altKey === shortcut.alt &&
    event.metaKey === shortcut.meta
  );
}

export function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

export function installShortcut(shortcutText: string, handler: () => void): () => void {
  const parsed = parseShortcut(shortcutText);
  if (!parsed) return () => undefined;
  const onKeyDown = (event: KeyboardEvent): void => {
    if (isTypingTarget(event.target) || !matchesShortcut(event, parsed)) return;
    event.preventDefault();
    handler();
  };
  window.addEventListener("keydown", onKeyDown);
  return () => window.removeEventListener("keydown", onKeyDown);
}
