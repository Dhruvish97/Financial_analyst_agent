import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

export default defineConfig([
  ...nextVitals,
  {
    rules: {
      // The project convention is to fetch in useEffect and track loading state there (see CLAUDE.md).
      "react-hooks/set-state-in-effect": "off",
    },
  },
  globalIgnores(["coverage/**", ".next/**", "node_modules/**", "next-env.d.ts"]),
]);
