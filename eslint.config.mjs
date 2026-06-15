import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  // Architecture Enforcement Rules
  {
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@features/*/*"],
              message: "Do not import from feature internals. Use the public API (index.ts) of the feature."
            },
            {
              group: ["../features/*"],
              message: "Do not use relative imports for features. Use the @features alias."
            },
            {
              group: ["@app/*"],
              message: "Features should not import from the app layer. App layer imports features."
            },
            {
              group: ["@/*"],
              message: "Avoid using generic @ alias when a more specific alias (@features, @ui, @core, @server) exists."
            }
          ]
        }
      ]
    }
  },
]);

export default eslintConfig;
