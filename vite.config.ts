import oxfmt from "@agntn/ox/oxfmt";
import oxlint from "@agntn/ox/oxlint";
import { defineConfig } from "vite-plus";

const live = process.env["PUZZLES_LIVE"] === "1";

const [severity, options] = oxlint.rules["typescript/prefer-readonly-parameter-types"];

export default defineConfig({
  fmt: {
    ...oxfmt,
    ignorePatterns: ["dist", "coverage", "assets/**/*.html"],
  },
  lint: {
    ...oxlint,
    rules: {
      ...oxlint.rules,
      /**
       * `Puzzle` and `Collection` are immutable records whose only state sits in
       * `#private` fields, which the rule cannot inspect, and `Readonly<Puzzle>` would
       * drop that private brand from every public signature; counting methods as
       * readonly keeps both classes acceptable in the library and in the docs site,
       * which type checks them as files outside its own project. Nuxt Content's
       * navigation tree and Vue's refs are not ours to freeze.
       */
      "typescript/prefer-readonly-parameter-types": [
        severity,
        {
          ...options,
          treatMethodsAsReadonly: true,
          allow: [
            ...options.allow,
            { from: "package", name: "ContentNavigationItem", package: "@nuxt/content" },
            { from: "package", name: "RequestEvent", package: "@nuxt/schema" },
            { from: "package", name: "Ref", package: "vue" },
            { from: "package", name: "Ref", package: "@vue/reactivity" },
          ],
        },
      ],
    },
    options: {
      ...oxlint.options,
      typeAware: true,
      typeCheck: true,
    },
    overrides: [
      {
        /** The browser bundle and the worker import these; Node APIs belong to the CLI side. */
        files: ["src/core/**/*.ts", "src/index.ts"],
        rules: {
          "no-restricted-imports": [
            "error",
            {
              patterns: [
                { group: ["node:*"], message: "src/core stays neutral ESM. Move it to the CLI." },
              ],
            },
          ],
        },
      },
    ],
    ignorePatterns: ["dist", "coverage"],
  },
  test: {
    /* Unit tests stub fetch through test/unit/setup.ts. Live roundtrips opt in with PUZZLES_LIVE=1. */
    include: live ? ["test/live/**/*.test.ts"] : ["test/unit/**/*.test.ts"],
    setupFiles: live ? [] : ["test/unit/setup.ts"],
    /*
     * Some tests spawn the CLI or `vp fmt`, and a worker evaluates the record modules in whichever
     * test first asks for the dataset. A full parallel run takes either past the default 5 s, as it
     * did the source archives test on CI, so every test gets the live roundtrips' 30 s.
     */
    testTimeout: 30_000,
    /* Files sharing a worker reuse the evaluated record modules. The registry test resets the graph. */
    isolate: false,
  },
});
