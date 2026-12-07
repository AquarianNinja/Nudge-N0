import { closeTestEnv } from "./fixtures.js";

export default async function globalTeardown(): Promise<void> {
  await closeTestEnv();
}
