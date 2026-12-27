import { destinations, geography, local } from "./places.js";

function svg(name, attrs, parent) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  parent.append(node);
  return node;
}

export function drawAtlas(lang, mobile) {
  const layer = document.querySelector(".lettering");
  const routes = document.querySelector(".routes");
  layer.querySelectorAll(".place, .land").forEach(node => node.remove());
  routes.replaceChildren();
  let id = 0;
  const measure = document.createElement("canvas").getContext("2d");
  const fits = [];
  // Keep glyphs at their native proportions even when the translation is longer.
  function lettering(parent, text, width, y, size, bend, kind) {
    const name = "arc-" + id++;
    const span = width / 2 + 12;
    svg("path", { id: name, d: "M" + (-span) + " " + (y + bend) + " Q0 " + (y - bend) + " " + span + " " + (y + bend), fill: "none" }, parent);
    const line = svg("text", { class: kind, "text-anchor": "middle" }, parent);
    const arc = svg("textPath", { href: "#" + name, startOffset: "50%" }, line);
    arc.textContent = text;
    fits.push(() => {
      measure.font = size + "px " + getComputedStyle(line).fontFamily;
      const usable = Math.min(size, size * width / Math.max(1, measure.measureText(text).width));
      line.style.fontSize = usable + "px";
    });
  }
  if (!mobile) {
    for (const [x, y, w, angle, curve, names] of geography) {
      const group = svg("g", { class: "land", transform: "translate(" + x + " " + y + ") rotate(" + angle + ")" }, layer);
      lettering(group, local(names, lang), w, 6, w >= 205 ? 29 : 21, curve, "name");
    }
  }
  for (const [key, target, [cx, cy, rx, ry], [x,y,w], names, captions] of destinations) {
    const title = local(names, lang);
    const caption = local(captions, lang);
    const panel = target.startsWith("#");
    const url = lang === "en" && key === "canterlot" ? target + "en/" : target;
    const action = mobile ? document.createElement(panel ? "button" : "a") : svg("a", {}, layer);
    action.setAttribute("class", (mobile ? "route route-" : "place place-") + key);
    action.setAttribute("aria-label", title + " — " + caption);
    if (panel) {
      action.dataset.dialog = target.slice(1);
      action.setAttribute("aria-haspopup", "dialog");
      action.setAttribute("aria-controls", target.slice(1));
      if (!mobile) {
        action.setAttribute("role", "button");
        action.setAttribute("tabindex", "0");
        action.addEventListener("keydown", e => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          document.getElementById(action.dataset.dialog).showModal();
        });
      }
    } else {
      action.setAttribute("href", url);
    }
    if (mobile) {
      const preview = document.createElement("span");
      preview.className = "cameo";
      preview.style.backgroundPosition = (32 - cx * .61) + "px " + (32 - cy * .61) + "px";
      const text = document.createElement("span");
      const heading = document.createElement("b"), sub = document.createElement("small");
      heading.textContent = title;
      sub.textContent = caption;
      text.append(heading, sub);
      action.append(preview, text);
      routes.append(action);
      continue;
    }
    svg("ellipse", { cx, cy, rx, ry, class:"region" }, action);
    // Anchor the glints to the landmark, independent of the caption size.
    const gleam = svg("g", { class: "gleam", "aria-hidden": "true" }, action);
    const star = "M0 -11 Q1 -1 8 0 Q1 1 0 11 Q-1 1 -8 0 Q-1 -1 0 -11Z";
    for (const side of [-1, 1]) {
      svg("path", { d: star, transform: "translate(" + (cx + side * rx * .76) + " " + (cy - side * ry * .21) + ")" }, gleam);
    }
    const label = svg("g", { transform: "translate(" + x + " " + y + ")" }, action);
    const lines = svg("g", { class: "caption" }, label);
    svg("rect", { x: -w/2-3, y: -26, width: w+6, height: 62, fill: "transparent" }, lines);
    const uppercase = text => ["zh", "fz", "ja", "ko"].includes(lang) ? text : text.toLocaleUpperCase(lang);
    lettering(lines, uppercase(title), w, 3, key === "cloudsdale" ? 35 : 30, 5, "name");
    lettering(lines, uppercase(caption), w, 29, 19, 0, "intro");
  }
  const fit = () => { for (const resize of fits) resize(); };
  fit();
  document.fonts.ready.then(fit);
}
