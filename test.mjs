import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { clampPan, fitCoverScale } from "./app.js";
import { carPose, RAIL_ROUTES, TRAIN_SLICES } from "./train.js";
import { destinations, geography, languages, languageForPath, local, mobileRoute, normalizeLanguage, routeFor } from "./places.js";
import { privacy } from "./copy.js";

test("desktop and mobile share the horn cursor and a crest-free heading", () => {
  const source = file => readFileSync(new URL(file, import.meta.url), "utf8");
  const markup = source("./index.html");
  const style = source("./style.css") + source("./mobile.css");
  assert.doesNotMatch(markup + style, /(?:crest|hoof)\.svg/);
  assert.match(style, /url\("\/fx\/horn\.svg"\) 3 3/);
  assert.match(source("./fx/horn.svg"), /viewBox="0 0 34 34"/);
  assert.match(source("./fx-air-sea.css"), /prefers-reduced-motion: no-preference[\s\S]*gulls\.svg/);
  assert.match(source("./fx/gulls.svg"), /<animateMotion /);
});

test("the eight language routes and pocket guides agree", () => {
  assert.deepEqual(Object.keys(languages), ["zh","fz","en","ja","ko","de","fr","it"]);
  assert.equal(normalizeLanguage("unknown"), "zh");
  for (const lang of Object.keys(languages)) {
    const path = routeFor(lang, false), mobile = routeFor(lang, true);
    assert.equal(languageForPath(path), lang);
    assert.equal(languageForPath(mobile), lang);
    assert.equal(mobileRoute(path, true), mobile);
    assert.equal(mobileRoute(mobile, true), null);
    assert.equal(privacy[lang].length, 4);
    for (const place of destinations) {
      assert.ok(local(place[4], lang));
      assert.ok(local(place[5], lang));
    }
    assert.ok(geography.every(row => local(row[5], lang)));
  }
});

test("map legend has 12 unique actions and 44 landmarks inside the current artwork", () => {
  assert.equal(new Set(destinations.map(site => site[0])).size, 12);
  assert.equal(new Set(geography.map(row => row[5])).size, 44);
  for (const [x,y,w] of [...geography, ...destinations.map(site => site[3])]) {
    assert.ok(x-w/2 >= 0 && x+w/2 <= 1920 && y>0 && y<1200);
  }
});

test("English has its own route", () => {
  assert.equal(languageForPath("/"), "zh");
  assert.equal(languageForPath("/en"), "en");
  assert.equal(languageForPath("/en/"), "en");
});

test("phones use the matching mobile language route", () => {
  assert.equal(mobileRoute("/", true), "/m/");
  assert.equal(mobileRoute("/en/", true), "/m/en/");
  assert.equal(mobileRoute("/", false), null);
  assert.equal(mobileRoute("/m/en/", true), null);
});

test("map fills its viewport and cannot be dragged beyond an edge", () => {
  assert.equal(fitCoverScale(1920, 1200), 1);
  assert.equal(fitCoverScale(1600, 900), 1600 / 1920);
  assert.equal(fitCoverScale(390, 844), 844 / 1200);
  assert.deepEqual(clampPan(50, -999, 1, 800, 600), { x: 0, y: -600 });
});

test("every requested train stop is connected by a visible railway trip", () => {
  const stops = new Set(RAIL_ROUTES.flatMap(({ from, to }) => [from, to]));
  for (const stop of ["Los Pegasus", "Mysterious South", "Appleloosa", "Dodge City", "Ponyville", "Canterlot", "Vanhoover", "Crystal Empire", "Manehattan", "Fillydelphia", "Baltimare", "Griffonstone Station"]) {
    assert.ok(stops.has(stop), stop);
  }
  assert.ok(RAIL_ROUTES.every(({ path, seconds }) => /^M \d+ \d+ C /.test(path) && seconds > 0));
  assert.ok(RAIL_ROUTES.some(({ from, to }) => from === "Crystal Mountains" && to === "Griffonstone Station"));
  assert.ok(!RAIL_ROUTES.some(({ from, to }) => [from, to].includes("Griffonstone Station") && [from, to].includes("Manehattan")));
});

test("the new background, supplied boat, and three original wave shapes are deployed", () => {
  assert.match(readFileSync(new URL("./style.css", import.meta.url), "utf8"), /background: url\("background\.png"\)/);
  assert.match(readFileSync(new URL("./mobile.css", import.meta.url), "utf8"), /url\("background\.png"\)/);
  assert.doesNotMatch(readFileSync(new URL("./index.html", import.meta.url), "utf8"), /map-artwork|map-waves/);
  const app = readFileSync(new URL("./app.js", import.meta.url), "utf8");
  const boatStyles = readFileSync(new URL("./fx-air-sea.css", import.meta.url), "utf8");
  assert.match(boatStyles, /boat\.jpg/);
  assert.match(app, /\[1412, 491, 54, 29\], \[1513, 607, 63, 31\], \[1455, 964, 56, 31\]/);
  assert.doesNotMatch(app, /map-artwork|map-waves|movingWaves/);
  const workflow = readFileSync(new URL("./.github/workflows/pages.yml", import.meta.url), "utf8");
  assert.match(workflow, /node build\.mjs/);
  const build = readFileSync(new URL("./build.mjs", import.meta.url), "utf8");
  for (const asset of ["background.png", "boat.jpg", "newnewmap.png", "Equestria-4.otf", "music.js", "train.js", "sky-effects.js"]) {
    assert.ok(build.includes(asset));
  }
});

test("the locomotive and five trailing cars are separate ordered sprite sections", () => {
  assert.equal(TRAIN_SLICES.length, 6);
  for (let i = 1; i < TRAIN_SLICES.length; i++) {
    assert.equal(TRAIN_SLICES[i][1], TRAIN_SLICES[i - 1][0]);
  }
});

test("cars rotate rigidly on every slope, including vertical track", () => {
  for (const [dx, dy] of [[9, 0], [-9, 0], [-3, 7], [0, -7]]) {
    const { x, y, a, b, c, d } = carPose({ x: 10 + dx, y: 20 + dy }, { x: 10, y: 20 }, Math.sign(dx) || 1);
    assert.deepEqual([x, y], [10 + dx / 2, 20 + dy / 2]);
    assert.ok(Math.abs(a * dy - b * dx) < 1e-6);
    assert.ok(Math.abs(a*a + b*b - 1) < 1e-9);
    assert.ok(Math.abs(c*c + d*d - 1) < 1e-9);
    assert.ok(Math.abs(a*c + b*d) < 1e-9);
    assert.ok(Math.abs(a*d - b*c - 1) < 1e-9);
  }
});
