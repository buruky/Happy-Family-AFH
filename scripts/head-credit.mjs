// React can't render HTML comments, so add the studio credit to every exported page's <head> after build.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const COMMENT = "<!-- Designed and developed by BK Web Studios · bkwebstudios.com -->";
let count = 0;
for (const f of readdirSync("out", { recursive: true })) {
  if (!f.endsWith(".html")) continue;
  const path = `out/${f}`;
  const html = readFileSync(path, "utf8");
  if (html.includes(COMMENT) || !html.includes("<head>")) continue;
  writeFileSync(path, html.replace("<head>", `<head>${COMMENT}`));
  count++;
}
console.log(`head-credit: added to ${count} page(s)`);
