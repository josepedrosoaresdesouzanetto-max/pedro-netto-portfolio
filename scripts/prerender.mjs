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
  .replace(/<script type="module"[^>]*><\/script>/g, "")
  .replace(
    /<link rel="stylesheet"[^>]*href="\/assets\/([^"]+)">/,
    (_, name) =>
      "<style>" + readFileSync("dist/assets/" + name, "utf8") + "</style>",
  )
  .replace(
    'href="/favicon.svg"',
    'href="data:image/svg+xml;base64,' +
      readFileSync("public/favicon.svg").toString("base64") +
      '"',
  )
  .replace(/ +\n/g, "\n");
if (!html.includes("<style>") || html.includes("<script"))
  throw new Error("Pré-renderização incompleta");
writeFileSync("dist/index.html", html);
writeFileSync(
  "dist/pedro-netto.html",
  html.replace(
    "./curriculo-pedro-netto.pdf",
    "https://github.com/josepedrosoaresdesouzanetto-max/pedro-netto-portfolio/blob/main/public/curriculo-pedro-netto.pdf",
  ),
);
for (const name of readdirSync("dist/assets"))
  if (name.endsWith(".js") || name.endsWith(".css"))
    rmSync("dist/assets/" + name);
rmSync(".prerender", { recursive: true, force: true });
console.log(
  "HTML estático gerado: conteúdo e estudos de caso funcionam sem JavaScript.",
);
