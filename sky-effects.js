// Positions refer to the artist's 1578 × 997 base, independently of map zoom.
const WIDTH = 1578;
const HEIGHT = 997;

// The summit separates the three high wisps. Their extraction polygons exclude snow.
const SKY = [
  { kind: "night-cloud", box: [165, 12, 128, 49], travel: 105, time: 97 },
  { kind: "middle-cloud", box: [897, 40, 96, 45], travel: 80, time: 113 },
  { kind: "sun-cloud", box: [1076, 5, 141, 60], travel: 118, time: 103 },
  { kind: "airship", box: [997, 38, 57, 37], travel: 154, time: 76 },
  { kind: "wisp-west", box: [507, 15, 120, 40], travel: 18, time: 83,
    outline: "M507 15H627V24L585 32L564 39L541 43L577 44V53H507Z" },
  { kind: "wisp-summit", box: [572, 30, 63, 25], travel: 8, time: 71,
    outline: "M572 55V41L599 32L621 29L635 30L632 37L614 40L611 44L590 47L594 54Z" },
  { kind: "wisp-east", box: [651, 15, 190, 34], travel: 23, time: 92,
    outline: "M651 15H841V48H697L695 37L671 36L672 24L652 22Z" },
];

function canvasAt(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

async function picture(url) {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
}

// Restore fine lines from the higher-resolution edition only where both maps
// contain a matching edge. Coastline edits and the cleaned sea stay intact.
function restoreLinework(painted, detail, width) {
  const p = painted.data, d = detail.data;
  const stride = width * 4;
  const original = p.slice();
  const end = p.length - stride;
  for (let i = stride * 112 + 4; i < end; i += 4) {
    if (i % stride === 0 || i % stride === stride - 4) continue;
    const a = original[i - 4] - original[i + 4], b = original[i - stride] - original[i + stride];
    const c = d[i - 4] - d[i + 4], e = d[i - stride] - d[i + stride];
    if (a * c + b * e < 30 || Math.abs(a - c) + Math.abs(b - e) > 80) continue;
    if (Math.abs(original[i] - d[i]) + Math.abs(original[i + 1] - d[i + 1]) > 62) continue;
    for (let channel = 0; channel < 3; channel++) {
      const n = i + channel;
      const local = (d[n-4] + d[n+4] + d[n-stride] + d[n+stride]) / 4;
      p[n] += Math.max(-15, Math.min(15, (d[n] - local) * .72));
    }
  }
}

// Smoothly continue the four clear borders through the patch. In particular a
// sun ray crossing one corner should not become a vertical streak in the sky.
function skyFill(pixels, width, height) {
  const rgb = new Float32Array(pixels.length);
  rgb.set(pixels);
  const row = width * 4;
  for (let y = 1; y < height-1; y++) {
    for (let x = 1; x < width-1; x++) {
      for (let k = 0; k < 3; k++) {
        const left = y * row + k, t = x / (width-1);
        rgb[left + x*4] = rgb[left] * (1-t) + rgb[left + row-4] * t;
      }
    }
  }
  for (let pass = 0; pass < 42; pass++) {
    for (let y = 1; y < height-1; y++) {
      for (let x = 1; x < width-1; x++) {
        const start = y*row + x*4;
        for (let n = start; n < start+3; n++) {
          const mean = (rgb[n-4] + rgb[n+4] + rgb[n-row] + rgb[n+row]) / 4;
          rgb[n] += 1.7 * (mean - rgb[n]);
        }
      }
    }
  }
  return rgb;
}

function liftSky(shape, base, pixels) {
  const [x, y, w, h] = shape.box;
  const sprite = canvasAt(w, h);
  const brush = sprite.getContext("2d");
  const ink = brush.createImageData(w, h);
  const bound = shape.outline && new Path2D(shape.outline);
  const data = pixels.data;
  const cleared = base.getImageData(x, y, w, h);
  const field = bound ? null : skyFill(cleared.data, w, h);
  for (let row = 0; row < h; row++) {
    const i = ((y + row) * WIDTH + x) * 4;
    for (let col = 0; col < w; col++) {
      if (bound && !brush.isPointInPath(bound, x + col + .5, y + row + .5)) continue;
      const index = i + col * 4, out = (row * w + col) * 4;
      // Wisps sit next to the white summit; the sky directly above them is clean.
      const top = (10 * WIDTH + x + col) * 4;
      const refX = shape.kind === "wisp-east" ? 843 : 499;
      const refTop = (10 * WIDTH + refX) * 4;
      const refRow = ((y + row) * WIDTH + refX) * 4;
      const sky = [0,1,2].map(k => bound ? data[top + k] + data[refRow + k] - data[refTop + k] : field[out + k]);
      const diff = Math.max(...sky.map((v,k) => Math.abs(v - data[index + k])));
      const contrast = bound ? Math.min(data[index] - sky[0], data[index+1] - sky[1]) : diff;
      const alpha = Math.max(0, Math.min(1, bound ? (contrast - 9) / 19 : (contrast - 5) / 15));
      const clear = Math.max(0, Math.min(1, bound ? (contrast - 4) / 8 : (contrast - 1) / 3));
      for (let k = 0; k < 3; k++) {
        cleared.data[out + k] = Math.round(data[index + k] * (1 - clear) + sky[k] * clear);
        ink.data[out + k] = data[index + k];
      }
      ink.data[out + 3] = Math.round(255 * alpha);
    }
  }
  base.putImageData(cleared, x, y);
  brush.putImageData(ink, 0, 0);
  sprite.className = "sky-sprite " + (shape.kind === "airship" ? "sky-airship" : "sky-cloud");
  sprite.dataset.sky = shape.kind;
  sprite.style.left = (x / WIDTH * 100) + "%";
  sprite.style.top = (y / HEIGHT * 100) + "%";
  sprite.style.width = (w / WIDTH * 100) + "%";
  sprite.style.height = (h / HEIGHT * 100) + "%";
  sprite.style.setProperty("--sky-travel", shape.travel + "px");
  sprite.style.setProperty("--sky-time", shape.time + "s");
  sprite.style.setProperty("--sky-phase", (-shape.time * .3) + "s");
  return sprite;
}

// Anchor the small light effects to the painted features, before map scaling.
function addLights(ambience) {
  function light(kind, x, y, size, period, delay) {
    const node = document.createElement("span");
    node.className = kind;
    node.style.left = (x / WIDTH * 100) + "%";
    node.style.top = (y / HEIGHT * 100) + "%";
    node.style.width = size + "px";
    node.style.animationDuration = period + "s";
    node.style.animationDelay = -delay + "s";
    ambience.append(node);
  }

  // Moon and constellations, the Crystal Empire, Canterlot and Twilight's castle.
  for (const point of [
    [99, 24, 21, 5.1, 2.8], [124, 44, 17, 6.3, 1.1],
    [267, 71, 13, 4.7, 3.1], [310, 56, 18, 6.4, 2.5],
    [340, 45, 13, 5.3, 1.6], [393, 48, 21, 7.2, 5.4],
    [631, 141, 27, 6.6, 1.3], [619, 173, 13, 6.6, .8], [644, 181, 12, 6.6, .4],
    [617, 421, 16, 8.3, 5.7], [527, 473, 22, 7.4, 3.6],
  ]) light("starlight", ...point);

  // Stagger the lights so only a few fireflies appear in each clearing at once.
  const clearings = [[880, 476], [594, 631], [1041, 902], [1086, 855]];
  clearings.forEach(([x, y], group) => {
    for (let i = 0; i < 5; i++) {
      light("firefly", x + (i - 2) * 11, y + (i * 13 % 21) - 8, 4 + i % 2,
        5.8 + i * .56, (i * 1.9 + group * 2.3) % 7);
    }
  });
}

export async function startSky() {
  const world = document.querySelector(".map-world");
  const ambience = world?.querySelector(".map-ambience");
  if (!ambience || world.querySelector(".sky-detail-map")) return;
  const [base, detail] = await Promise.all([picture("/background.png"), picture("/newnewmap.png").catch(() => null)]);
  const native = canvasAt(WIDTH, HEIGHT);
  const paint = native.getContext("2d", { willReadFrequently: true });
  paint.drawImage(base, 0, 0, WIDTH, HEIGHT);
  const pixels = paint.getImageData(0, 0, WIDTH, HEIGHT);
  const sprites = SKY.map(shape => liftSky(shape, paint, pixels));
  const display = canvasAt(detail?.width || WIDTH, detail?.height || HEIGHT);
  const ctx = display.getContext("2d", { willReadFrequently: true });
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(native, 0, 0, display.width, display.height);
  if (detail) {
    const colors = ctx.getImageData(0, 0, display.width, display.height);
    ctx.drawImage(detail, 0, 0);
    restoreLinework(colors, ctx.getImageData(0, 0, display.width, display.height), display.width);
    ctx.putImageData(colors, 0, 0);
  }
  display.className = "sky-detail-map";
  display.setAttribute("aria-hidden", "true");
  world.insertBefore(display, ambience);
  addLights(ambience);
  const rainbow = document.createElement("span");
  rainbow.className = "rainbow-streams";
  ambience.prepend(...sprites, rainbow);
}
