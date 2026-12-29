import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [vue()],
  build: {
    target: "chrome123",
    license: { fileName: "third-party-licenses.md" },
    rolldownOptions: { input: ["popup.html", "options.html"] },
  },
  test: { environment: "jsdom" },
});
