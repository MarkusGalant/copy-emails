import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import vue from "eslint-plugin-vue";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";

export default defineConfig([
  globalIgnores(["dist"]),
  js.configs.recommended,
  vue.configs["flat/essential"],
  prettier,
  {
    languageOptions: { globals: { ...globals.browser, ...globals.webextensions } },
    rules: { "vue/multi-word-component-names": "off" },
  },
]);
