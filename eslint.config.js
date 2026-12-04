import js from "@eslint/js";

export default [
  {
    ignores: ["dist/", "node_modules/"],
  },
  js.configs.recommended,
  {
    files: ["src/**/*.js"],
    languageOptions: {
      globals: {
        Blob: "readonly",
        DOMParser: "readonly",
        Image: "readonly",
        URL: "readonly",
        XMLSerializer: "readonly",
        document: "readonly",
        window: "readonly",
      },
    },
  },
];
