import { defineConfig, transformWithOxc } from "vite";
import react from "@vitejs/plugin-react";

// Vite 8 infers the language from the file extension, so JSX inside .js files
// must be transformed explicitly (replaces the old `esbuild.loader: "jsx"`).
const treatJsFilesAsJsx = {
  name: "treat-js-files-as-jsx",
  enforce: "pre",
  async transform(code, id) {
    if (!/\/src\/.*\.js$/.test(id)) return null;
    return transformWithOxc(code, id, { lang: "jsx" });
  },
};

export default defineConfig({
  plugins: [treatJsFilesAsJsx, react()],
  css: {
    lightningcss: {
      // Semantic UI ships a few invalid selectors (e.g. `:after .header`) that
      // browsers already ignore; drop them instead of failing the minify step.
      errorRecovery: true,
    },
  },
  optimizeDeps: {
    // Vite 8 pre-bundles with Rolldown (replaces `optimizeDeps.esbuildOptions`).
    rolldownOptions: {
      moduleTypes: {
        ".js": "jsx",
      },
    },
  },
});
