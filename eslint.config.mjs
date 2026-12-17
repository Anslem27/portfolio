import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      "react/display-name": "off",
      "react/no-unescaped-entities": "off",
      "react/jsx-key": "off",
      "jsx-a11y/alt-text": "off",
      "react/no-children-prop": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);
