/**
 * Test-only API base (D9). `REPO_NAVIGATOR_TEST_API_BASE` is a build-time define:
 * - development builds: "" (falsy)
 * - E2E builds: the local mock API origin
 * - production builds: `undefined`
 * verify:package proves the identifier never appears in a production bundle.
 */
export function resolveTestApiBase(): string | null {
  return typeof REPO_NAVIGATOR_TEST_API_BASE === "string" && REPO_NAVIGATOR_TEST_API_BASE.length > 0
    ? REPO_NAVIGATOR_TEST_API_BASE
    : null;
}
