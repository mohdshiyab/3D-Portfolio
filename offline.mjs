// Produce a single-file local preview. No real network services or settings are embedded.
import { build } from "vite";
import { readFileSync, writeFileSync } from "node:fs";
const pdf = "/resume/Mohammad_Shiyabuddeen_Resume.pdf";
const binary = (file, type) =>
  "data:" +
  type +
  ";base64," +
  readFileSync("public" + file).toString("base64");
const { output } = await build({
  configFile: false,
  envDir: false,
  logLevel: "error",
  build: {
    write: false,
    cssCodeSplit: false,
    assetsInlineLimit: 5000000,
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
  define: { "import.meta.env.VITE_ENABLE_CHAT_API":"false", ...Object.fromEntries(
    [
      "API_KEY",
      "AUTH_DOMAIN",
      "PROJECT_ID",
      "STORAGE_BUCKET",
      "MESSAGING_SENDER_ID",
      "APP_ID",
    ].map((x) => ["import.meta.env.VITE_FIREBASE_" + x, '""']),
  )},
});
const css = output.find((f) => f.fileName.endsWith(".css")).source;
const js = output
  .find((f) => f.type === "chunk")
  .code.replaceAll(pdf, binary(pdf, "application/pdf"))
  .replaceAll("</script", "<\\/script");
const portraits = Object.fromEntries(
  [
    ...Array.from({ length: 16 }, (_, i) => String(i + 1).padStart(2, "0")),
    ...Array.from(
      { length: 61 },
      (_, i) => "turn" + String(i + 1).padStart(2, "0"),
    ),
  ].map((id) => {
    const file = "/shiyab/" + id + ".webp";
    return [file, binary(file, "image/webp")];
  }),
);
const doc = readFileSync("index.html", "utf8")
  .replace("/favicon.svg", binary("/favicon.svg", "image/svg+xml"))
  .replace("</head>", () => "<style>" + css + "</style></head>")
  .replace(
    /<script type="module".*?<\/script>/,
    () =>
      '<script type="module">window.previewAssets=' +
      JSON.stringify(portraits) +
      ";" +
      js +
      "</script>",
  );
writeFileSync("Shiyab-Turntable.html", doc);
