import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { languages, routeFor } from "./places.js";

const html = readFileSync("index.html", "utf8");
mkdirSync("_site", { recursive: true });
const files = [
  "style.css", "mobile.css", "fx-air-sea.css", "fx-train.css", "fx-water.css", "fx",
  "app.js", "atlas.js", "places.js", "dialogs.js", "copy.js", "music.js", "sky-effects.js", "train.js",
  "background.png", "newnewmap.png", "pony-train.png", "boat.jpg", "Equestria-4.otf", "favicon.png",
];
for (const file of files) cpSync(file, "_site/" + file, { recursive: true });
for (const [key, [, tag]] of Object.entries(languages)) {
  for (const mobile of [false, true]) {
    const folder = "_site" + routeFor(key, mobile);
    mkdirSync(folder, { recursive: true });
    const page = html.replace('lang="zh-CN"', 'lang="' + tag + '"')
      .replace("<body>", mobile ? '<body class="mobile">' : "<body>");
    writeFileSync(folder + "index.html", page);
  }
}
writeFileSync("_site/.nojekyll", "");
