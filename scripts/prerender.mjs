import { build } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { readFileSync, writeFileSync, rmSync, readdirSync } from "node:fs";
await build({
  build: { ssr: "src/App.tsx", outDir: ".prerender", emptyOutDir: true },
});
const { default: App } = await import("../.prerender/App.js");
const template = readFileSync("dist/index.html", "utf8");
const html = template
  .replace('<div id="root"></div>', renderToStaticMarkup(createElement(App)))
  .replace(/<script type="module"[^>]*><\/script>/g, "");
writeFileSync("dist/index.html", html);
for (const name of readdirSync("dist/assets"))
  if (name.endsWith(".js")) rmSync("dist/assets/" + name);
rmSync(".prerender", { recursive: true, force: true });
console.log(
  "HTML estático gerado: conteúdo e estudos de caso funcionam sem JavaScript.",
);
