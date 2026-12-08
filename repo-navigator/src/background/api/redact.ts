const TOKEN_PATTERNS: RegExp[] = [
  /ghp_[A-Za-z0-9]+/g,
  /gho_[A-Za-z0-9]+/g,
  /ghu_[A-Za-z0-9]+/g,
  /ghs_[A-Za-z0-9]+/g,
  /ghr_[A-Za-z0-9]+/g,
  /github_pat_[A-Za-z0-9_]+/g,
];

const REDACTED = "[redacted]";

export function redactText(text: string): string {
  let result = text;
  for (const pattern of TOKEN_PATTERNS) result = result.replace(pattern, REDACTED);
  return result;
}

export function redactHeaders(headers: Record<string, string>): Record<string, string> {
  const result: Record<string, string> = {};
  for (const [name, value] of Object.entries(headers)) {
    result[name] = name.toLowerCase() === "authorization" ? REDACTED : redactText(value);
  }
  return result;
}

export function redactError(value: unknown): unknown {
  if (typeof value === "string") return redactText(value);
  if (value instanceof Error) return redactText(value.message);
  if (value && typeof value === "object") {
    const copy: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      copy[key] = key.toLowerCase() === "authorization" ? REDACTED : redactError(entry);
    }
    return copy;
  }
  return value;
}
