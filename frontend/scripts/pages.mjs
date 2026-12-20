// Materialize the routes so direct links and reloads work on GitHub Pages.
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";

const source = await readFile("src/App.jsx", "utf8");
const routes = Array.from(source.matchAll(/path="\x2f([a-z-]+)"/g), m => m[1]);
if (!routes.includes("explore") || !routes.includes("favourites")) throw Error("Missing app routes");
for (const route of routes) {
  await mkdir("dist/" + route, { recursive: true });
  await copyFile("dist/index.html", "dist/" + route + "/index.html");
}
await copyFile("dist/index.html", "dist/404.html");
await writeFile("dist/.nojekyll", "");
console.log("Built", routes.length + 1, "routes and the 404 fallback.");
