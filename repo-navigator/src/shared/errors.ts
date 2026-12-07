/**
 * Error taxonomy (spec/03). Errors cross the messaging boundary as plain
 * serialized objects — no exceptions and no credentials ever cross it.
 */
export type ErrorCode =
  | "auth_required"
  | "forbidden"
  | "not_found_or_no_access"
  | "rate_limited"
  | "conflict"
  | "validation"
  | "server"
  | "network"
  | "malformed_response";

export interface SerializedError {
  code: ErrorCode;
  message: string;
  /** ISO 8601 UTC instant; present only for `rate_limited`. */
  resetAt?: string;
  /** Seconds to wait; only from the documented `retry-after` header. */
  retryAfterSeconds?: number;
  /** HTTP status when the error came from a response. */
  httpStatus?: number;
}

export const ERROR_CODES: readonly ErrorCode[] = [
  "auth_required",
  "forbidden",
  "not_found_or_no_access",
  "rate_limited",
  "conflict",
  "validation",
  "server",
  "network",
  "malformed_response",
];

export function serializeError(
  code: ErrorCode,
  message: string,
  extra?: Pick<SerializedError, "resetAt" | "retryAfterSeconds" | "httpStatus">,
): SerializedError {
  const error: SerializedError = { code, message };
  if (extra?.resetAt !== undefined) error.resetAt = extra.resetAt;
  if (extra?.retryAfterSeconds !== undefined) error.retryAfterSeconds = extra.retryAfterSeconds;
  if (extra?.httpStatus !== undefined) error.httpStatus = extra.httpStatus;
  return error;
}

export function isSerializedError(value: unknown): value is SerializedError {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.code === "string" &&
    ERROR_CODES.includes(candidate.code as ErrorCode) &&
    typeof candidate.message === "string"
  );
}
