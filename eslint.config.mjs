import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

// Flat config for ESLint 9 / Next.js 16 (`next lint` was removed in Next 16;
// run `npm run lint`, which calls `eslint` directly).
// Ported from the old .eslintrc.json. Dropped from it: "next/babel" (no
// longer exists), and the prettier / lit-a11y plugins, which were never
// installed. Alt-text checks come from jsx-a11y via eslint-config-next.
const eslintConfig = defineConfig([
  ...nextVitals,
  {
    rules: {
      "arrow-body-style": "off",
      "prefer-arrow-callback": "off",
      "max-lines-per-function": "off",
      "react/no-unescaped-entities": "off",
      "react/no-unknown-property": "error",
      "block-spacing": "warn",
      eqeqeq: ["error", "always"],
      // The site uses plain <img>: static SVGs from /public, and CMS images
      // that are already resized by Cloudinary (see _data/cms.js), so
      // next/image's optimization isn't needed.
      "@next/next/no-img-element": "off",
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts"]),
]);

export default eslintConfig;
