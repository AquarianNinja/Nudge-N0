// @ts-check
import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "dist/**",
      "artifacts/**",
      "node_modules/**",
      "coverage/**",
      "tests/fixtures/generated/**",
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.mjs"],
    languageOptions: {
      globals: {
        URL: "readonly",
        console: "readonly",
        process: "readonly",
      },
    },
  },
  {
    files: ["tests/fixtures/pages/**/*.js"],
    languageOptions: {
      globals: {
        Element: "readonly",
        URL: "readonly",
        document: "readonly",
        history: "readonly",
        location: "readonly",
        window: "readonly",
      },
    },
  },
  {
    rules: {
      "no-restricted-imports": "off",
    },
  },
  {
    files: ["tests/e2e/**/*.ts"],
    rules: {
      "no-empty-pattern": "off",
    },
  },
  {
    files: ["src/content/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "**/src/background/**",
                "../background/*",
                "../../background/*",
                "../../../background/*",
              ],
              message:
                "Content scripts must never import background code: it would put credential-handling logic and its imports into an untrusted context (token boundary, spec/02).",
            },
          ],
        },
      ],
    },
  },
);
