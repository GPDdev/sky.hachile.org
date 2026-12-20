import { languages, languageForPath, routeFor, mobileRoute } from "./places.js";
import { word, privacy } from "./copy.js";
import { translateDialogs } from "./dialogs.js";
import { drawAtlas } from "./atlas.js";
import { startMusic } from "./music.js";
import { startSky } from "./sky-effects.js";
import { startTrains } from "./train.js";

export const MAP_WIDTH = 1920;
export const MAP_HEIGHT = 1200;

export function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

export function fitCoverScale(width, height) {
  if (width <= 0 || height <= 0) return 1;
  return Math.max(width / MAP_WIDTH, height / MAP_HEIGHT);
}

export function clampPan(x, y, scale, width, height) {
  return {
    x: clamp(x, Math.min(0, width - MAP_WIDTH * scale), 0),
    y: clamp(y, Math.min(0, height - MAP_HEIGHT * scale), 0),
  };
}

function startPage() {
  const isPhone = navigator.userAgentData?.mobile
    ?? matchMedia("(max-width: 760px) and (pointer: coarse)").matches;
  const redirect = mobileRoute(location.pathname, isPhone);
  if (redirect) { location.replace(redirect); return; }

  const mobile = /^\/m(?:\/|$)/.test(location.pathname);
  document.body.classList.toggle("mobile", mobile);
  if (mobile) document.querySelector(".routes").before(document.querySelector(".player"));
  const menu = document.querySelector(".language");
  const summary = menu.querySelector("summary");
  const toast = document.querySelector(".toast");
  let language = languageForPath(location.pathname);
  let toastTimer;
  for (const [key, [name, tag]] of Object.entries(languages)) {
    const link = document.createElement("a");
    link.href = routeFor(key, mobile);
    link.lang = link.hreflang = tag;
    link.dataset.lang = key;
    link.textContent = name;
    link.addEventListener("click", e => {
      if (e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (key !== language) {
        history.pushState(null, "", link.href);
        setLanguage();
      }
      menu.open = false;
      summary.focus();
    });
    menu.querySelector("nav").append(link);
  }
  function setLanguage() {
    language = languageForPath(location.pathname);
    const [name, tag] = languages[language];
    document.documentElement.lang = tag;
    summary.querySelector("span").textContent = name;
    summary.setAttribute("aria-label", word("language", language) + " / " + name);
    for (const link of menu.querySelectorAll("a")) {
      if (link.dataset.lang === language) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    document.querySelectorAll("[data-word]").forEach(node => node.textContent = word(node.dataset.word, language));
    document.querySelector(".map-viewport").setAttribute("aria-label", word("map", language));
    document.querySelector(".routes").setAttribute("aria-label", word("pocket", language));
    document.querySelector(".hint").textContent = word(mobile ? "pocket" : "hint", language);
    document.querySelectorAll("[data-close]").forEach(node => node.setAttribute("aria-label", word("close", language)));
    document.querySelector(".policy").replaceChildren(...privacy[language].map(text => {
      const p = document.createElement("p");
      p.textContent = text;
      return p;
    }));
    document.querySelector("[data-word=more]").href = "https://site.hachile.org/terms/" + (tag.startsWith("zh") ? "" : "en/") + "#works";
    translateDialogs(language);
    drawAtlas(language, mobile);
    startMusic(language);
  }

  window.addEventListener("popstate", setLanguage);
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.open) { menu.open = false; summary.focus(); }
  });
  document.addEventListener("click", e => {
    if (!menu.contains(e.target)) menu.open = false;
    const trigger = e.target.closest("[data-dialog]");
    if (trigger) document.getElementById(trigger.dataset.dialog).showModal();
  });

  function showToast(value) {
    toast.textContent = word("copied", language) + " " + value;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }
  document.querySelectorAll("dialog").forEach((dialog) => {
    const title = dialog.querySelector("h2");
    title.id = dialog.id + "-title";
    dialog.setAttribute("aria-labelledby", title.id);
    dialog.querySelector("[data-close]")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const input = document.createElement("textarea");
        input.value = value;
        button.closest("dialog").append(input);
        input.select();
        const copied = document.execCommand("copy");
        input.remove();
        if (!copied) { window.prompt(button.innerText, value); return; }
      }
      button.closest("dialog").append(toast);
      showToast(value);
    });
  });

  setLanguage();
  if (!mobile) startMap();
}

function startMap() {
  const viewport = document.querySelector(".map-viewport");
  const world = document.querySelector(".map-world");
  let baseScale = 1;
  let zoom = 1;
  let x = 0;
  let y = 0;
  let drag;

  function renderMap() {
    const { width, height } = viewport.getBoundingClientRect();
    const scale = baseScale * zoom;
    ({ x, y } = clampPan(x, y, scale, width, height));
    world.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    world.style.setProperty("--marker-scale", Math.min(1, 1.35 / scale));
  }

  function resetMap() {
    const { width, height } = viewport.getBoundingClientRect();
    baseScale = fitCoverScale(width, height);
    zoom = 1;
    x = (width - MAP_WIDTH * baseScale) / 2;
    y = (height - MAP_HEIGHT * baseScale) / 2;
    renderMap();
  }

  viewport.addEventListener("wheel", (event) => {
    event.preventDefault();
    const rect = viewport.getBoundingClientRect();
    const pointerX = event.clientX - rect.left;
    const pointerY = event.clientY - rect.top;
    const oldScale = baseScale * zoom;
    const mapX = (pointerX - x) / oldScale;
    const mapY = (pointerY - y) / oldScale;
    zoom = clamp(zoom * Math.exp(-event.deltaY * .001), 1, 4);
    const nextScale = baseScale * zoom;
    x = pointerX - mapX * nextScale;
    y = pointerY - mapY * nextScale;
    renderMap();
  }, { passive: false });

  viewport.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    drag = { pointerId: event.pointerId, pointerX: event.clientX, pointerY: event.clientY, x, y };

  });

  viewport.addEventListener("pointermove", (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (!drag.moved) {
      if (Math.hypot(event.clientX - drag.pointerX, event.clientY - drag.pointerY) < 5) return;
      drag.moved = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.classList.add("dragging");
    }
    x = drag.x + event.clientX - drag.pointerX;
    y = drag.y + event.clientY - drag.pointerY;
    renderMap();
  });

  function stopDragging(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    drag = undefined;
    viewport.classList.remove("dragging");
  }

  viewport.addEventListener("pointerup", stopDragging);
  viewport.addEventListener("pointercancel", stopDragging);

  viewport.addEventListener("keydown", (event) => {
    const moves = { ArrowLeft: [48, 0], ArrowRight: [-48, 0], ArrowUp: [0, 48], ArrowDown: [0, -48] };
    if (!moves[event.key]) return;
    event.preventDefault();
    x += moves[event.key][0];
    y += moves[event.key][1];
    renderMap();
  });

  addEventListener("resize", resetMap);

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const loadImage = (src) => new Promise((resolve, reject) => {
    const picture = new Image();
    picture.onload = () => resolve(picture);
    picture.onerror = reject;
    picture.src = src;
  });

  function prepareWaves() {
    loadImage("/newnewmap.png").then((picture) => {
      const source = document.createElement("canvas");
      source.width = MAP_WIDTH;
      source.height = MAP_HEIGHT;
      const context = source.getContext("2d", { willReadFrequently: true });
      context.drawImage(picture, 0, 0, MAP_WIDTH, MAP_HEIGHT);
      // Three original wave clusters, with only their pale strokes kept.
      const sprites = [
        [1412, 491, 54, 29], [1513, 607, 63, 31], [1455, 964, 56, 31],
      ].map(([x, y, width, height]) => {
        const sprite = document.createElement("canvas");
        sprite.width = width;
        sprite.height = height;
        const pixels = context.getImageData(x, y, width, height);
        const red = [], green = [];
        for (let offset = 0; offset < pixels.data.length; offset += 4) {
          red.push(pixels.data[offset]);
          green.push(pixels.data[offset + 1]);
        }
        red.sort((a, b) => a - b);
        green.sort((a, b) => a - b);
        const baseRed = red[Math.floor(red.length * .35)];
        const baseGreen = green[Math.floor(green.length * .35)];
        for (let offset = 0; offset < pixels.data.length; offset += 4) {
          const lift = Math.min(pixels.data[offset] - baseRed, pixels.data[offset + 1] - baseGreen);
          pixels.data[offset + 3] = Math.min(255, Math.max(0, (lift - 5) * 16));
        }
        sprite.getContext("2d").putImageData(pixels, 0, 0);
        return sprite.toDataURL("image/png");
      });
      const lanes = [
        [510, 590, 1415, 1580], [590, 730, 1370, 1580],
        [730, 830, 1400, 1560], [830, 880, 1430, 1600],
        [880, 940, 1430, 1710], [940, 990, 1430, 1630],
        [990, 1030, 1430, 1550],
      ];
      const ambience = document.querySelector(".map-ambience");
      const spawn = () => {
        if (!document.hidden && !reducedMotion.matches) {
          const [top, bottom, left, right] = lanes[Math.floor(Math.random() * lanes.length)];
          const variant = Math.floor(Math.random() * sprites.length);
          const wave = document.createElement("img");
          wave.className = "drifting-wave";
          wave.src = sprites[variant];
          wave.alt = "";
          wave.style.left = `${left}px`;
          wave.style.top = `${top + Math.random() * (bottom - top)}px`;
          wave.style.setProperty("--wave-distance", `${right - left - [54, 63, 56][variant]}px`);
          wave.style.setProperty("--wave-duration", `${14 + Math.random() * 7}s`);
          wave.addEventListener("animationend", () => wave.remove(), { once: true });
          ambience.append(wave);
        }
        setTimeout(spawn, 2600 + Math.random() * 2800);
      };
      setTimeout(spawn, 700);
    }).catch((error) => console.warn("Wave artwork could not load", error));
  }

  resetMap();
  prepareWaves();
  startTrains(reducedMotion);
  startSky().catch(error => console.warn("Using the original map", error));
}

if (typeof document !== "undefined") startPage();
