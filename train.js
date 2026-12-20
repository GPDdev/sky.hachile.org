// Map-space silhouettes traced on background.png at 1920 × 1200.
// Follow the visible ridge tops and portal lips so a roof can still be seen
// above a low hill while its wheels pass behind it.
const ponyvilleRidge =
  "M544 710 Q552 706 553 698 L561 685 Q566 679 568 670 Q574 662 582 666 Q587 662 595 665 Q601 659 604 665 Q610 666 612 661 Q617 656 621 661 Q625 658 624 667 Q623 675 629 677 L632 691 Q629 685 627 694 L628 700 Q609 711 587 708 L563 719 Z";
const gallopingGorge =
  "M404 440 Q411 425 421 425 L428 421 Q431 416 436 418 Q443 408 449 410 L460 407 Q463 403 470 405 Q476 398 481 394 Q485 390 490 393 Q496 398 502 394 Q506 400 513 395 L529 404 L492 430 L429 446 Z";
const crystalPeaks =
  "M586 339 Q599 334 603 325 Q609 317 617 310 Q623 301 634 298 L650 285 L659 271 Q662 267 665 271 L674 287 Q680 290 687 287 L700 263 Q703 265 708 283 L720 302 Q725 307 733 305 Q725 311 723 318 Q722 324 733 327 L750 328 L740 347 L642 347 Z";
const blueMountain =
  "M1065 532 Q1086 529 1104 517 Q1112 511 1118 498 Q1123 486 1130 489 L1133 479 Q1136 468 1144 470 L1155 476 Q1163 470 1168 477 L1177 490 Q1184 489 1191 483 Q1200 473 1208 485 L1214 497 Q1221 506 1220 519 Q1216 516 1213 518 Q1209 518 1208 527 Q1207 530 1210 535 L1205 546 L1104 554 Z";
const griffonPeaks =
  "M1433 363 Q1437 348 1445 339 L1451 321 Q1456 308 1464 299 Q1470 291 1477 302 Q1484 285 1496 283 Q1502 285 1504 307 Q1511 300 1519 301 Q1534 302 1539 317 L1541 327 Q1543 334 1548 338 L1552 351 L1528 366 Z";
const canterlotCliff =
  "M747 594 L761 559 L779 532 L791 508 Q800 485 810 481 Q818 496 820 515 Q824 525 831 542 L833 557 L834 581 Q833 589 838 600 L839 610 Q842 614 844 619 L850 627 L843 624 Q842 619 838 619 Q834 618 834 626 L833 632 L811 638 L784 637 L755 631 Z";
const MAP_WIDTH = 1920;
const MAP_HEIGHT = 1200;
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

// Interpolate the survey points of each printed rail in map coordinates.
function trip(from, to, seconds, survey, foreground = []) {
  const points = survey.split(" ").map(pair => pair.split(",").map(Number));
  let path = `M ${points[0].join(" ")}`;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    const prev = points[i - 2] || a, next = points[i + 1] || b;
    const controls = [0, 1].map(k => a[k] + (b[k] - prev[k]) / 6);
    controls.push(...[0, 1].map(k => b[k] - (next[k] - a[k]) / 6));
    path += ` C ${controls.map(v => v.toFixed(1)).join(" ")} ${b.join(" ")}`;
  }
  const facing = points.at(-1)[0] < points[0][0] ? -1 : 1;
  return { from, to, seconds, path, facing, foreground };
}

const westOfCanterlot = "370,463 383,471 395,490 408,505 428,514 467,513 515,516 551,520 581,527 601,543 615,556 642,563 678,566 705,570 728,580 744,589";
const southOfCanterlot = "842,626 855,634 874,653 894,663 925,667 959,669";
const ghastlyGorge = "590,736 596,748 611,759 641,775 663,792 697,815 730,828";
export const RAIL_ROUTES = [
  trip("Los Pegasus", "Ponyville", 34, "337,793 335,781 338,758 337,744 328,728 329,723 341,718 346,707 356,705 384,705 416,699 442,692 454,684 466,671 483,666 508,667 535,666 565,672 595,683 629,693 643,696 660,690", [ponyvilleRidge]),
  trip("Ponyville", "Appleloosa", 30, `658,690 633,697 611,706 595,715 591,723 ${ghastlyGorge} 748,839 758,853 763,867 764,882 773,896 778,908`),
  trip("Mysterious South", "Appleloosa", 24, "785,1144 785,1129 792,1108 792,1091 787,1062 787,1034 786,1018 779,999 783,977 780,959 773,946 774,929 778,909 775,898 766,886 763,873"),
  trip("Dodge City", "Ponyville", 34, "962,855 941,855 911,851 878,840 848,833 821,831 798,832 758,834 730,828 697,815 663,792 641,775 611,759 596,748 590,736 591,723 595,715 611,706 633,697 658,690"),
  trip("Vanhoover", "Canterlot", 39, `239,483 263,479 284,479 306,487 321,486 336,470 353,465 ${westOfCanterlot}`, []),
  trip("Crystal Empire", "Canterlot", 45, `751,318 723,318 601,326 583,329 552,338 528,344 516,358 511,380 504,393 496,400 472,410 446,418 433,419 426,417 388,424 361,432 349,440 349,448 356,456 ${westOfCanterlot}`, [gallopingGorge, crystalPeaks]),
  trip("Canterlot", "Manehattan", 36, "834,582 847,575 857,563 862,549 868,538 887,527 911,517 931,516 955,517 984,520 1004,521 1039,517 1069,512 1097,515 1104,517 1162,520 1208,529 1229,533 1248,532 1265,525 1290,511 1308,506 1332,506", [canterlotCliff, blueMountain]),
  trip("Canterlot", "Fillydelphia", 27, `${southOfCanterlot} 976,657 997,643 1011,639 1037,640 1060,649 1073,649 1092,645 1105,644 1129,650 1150,653 1169,653`, [canterlotCliff]),
  trip("Canterlot", "Baltimare", 34, `${southOfCanterlot} 977,672 997,681 1011,694 1012,708 1018,719 1038,730 1066,737 1091,738 1118,738 1142,744 1167,752 1200,757 1235,760 1253,761`, [canterlotCliff]),
  trip("Crystal Mountains", "Griffonstone Station", 46, "1020,307 1050,307 1087,304 1125,296 1154,298 1181,292 1204,283 1230,282 1249,287 1263,301 1284,308 1318,312 1355,320 1390,323 1436,323 1452,322 1541,326 1571,335 1604,347 1620,353 1659,353 1697,351 1720,354 1735,361 1746,373 1747,386 1742,406 1743,426 1750,441", [griffonPeaks]),
];

// The original artwork is 2172 × 724; wheel rims touch row 568.
const SPRITE_PIXEL = .058;
const TRAIN_TOP = 137;
const WHEEL_LINE = 568;
export const TRAIN_SLICES = [
  [1610, 2127], [1260, 1610], [933, 1260], [650, 933], [345, 650], [48, 345],
];


// Wheel contacts choose the angle, never the dimensions. For a left-facing
// sprite, local +x is towards its tail. Facing is constant for the whole trip.
export function carPose(front, rear, facing = 1) {
  const dx = front.x - rear.x;
  const dy = front.y - rear.y;
  const length = Math.hypot(dx, dy);
  const a = length ? facing * dx / length : 1;
  const b = length ? facing * dy / length : 0;
  return {
    x: (front.x + rear.x) / 2, y: (front.y + rear.y) / 2,
    a, b, c: -b, d: a,
  };
}

function sampleTrack(path) {
  const rail = document.createElementNS("http://www.w3.org/2000/svg", "path");
  rail.setAttribute("d", path);
  const length = rail.getTotalLength();
  const count = Math.ceil(length / 2);
  const points = Array.from({ length: count + 1 }, (_, i) => rail.getPointAtLength(i * length / count));
  return {
    length,
    at(distance) {
      const sample = clamp(distance * count / length, 0, count);
      const i = Math.min(count - 1, Math.floor(sample)), t = sample - i;
      return { x: points[i].x * (1 - t) + points[i + 1].x * t,
        y: points[i].y * (1 - t) + points[i + 1].y * t };
    },
  };
}

function createCars(consist) {
  let length = 0;
  const wheelY = (WHEEL_LINE - TRAIN_TOP) * SPRITE_PIXEL;
  const cars = TRAIN_SLICES.map(([left, right]) => {
    const node = document.createElement("span");
    const width = (right - left) * SPRITE_PIXEL;
    const offset = length + width / 2;
    length += width;
    node.className = "rail-car";
    node.style.width = `${width}px`;
    node.style.height = `${wheelY + 2 * SPRITE_PIXEL}px`;
    node.style.setProperty("--sheet-width", `${2172 * SPRITE_PIXEL}px`);
    node.style.setProperty("--slice-origin", `${-left * SPRITE_PIXEL}px ${-TRAIN_TOP * SPRITE_PIXEL}px`);
    consist.append(node);
    return { node, width, offset, wheelY };
  });
  return { cars, length };
}

function emitSteam(consist, car, pose, facing) {
  const cloud = document.createElement("span");
  cloud.className = "rail-steam";
  const chimneyX = facing * car.width * .25, chimneyY = -car.wheelY * .95;
  cloud.style.left = `${pose.x + pose.a * chimneyX + pose.c * chimneyY}px`;
  cloud.style.top = `${pose.y + pose.b * chimneyX + pose.d * chimneyY}px`;
  cloud.addEventListener("animationend", () => cloud.remove(), { once: true });
  consist.append(cloud);
}

export function startTrains(reducedMotion) {
  const ambience = document.querySelector(".map-ambience");
  let activeTrain;
  function launchTrain() {
    if (activeTrain || reducedMotion.matches || document.hidden) return;
    const route = RAIL_ROUTES[Math.floor(Math.random() * RAIL_ROUTES.length)];
    const track = sampleTrack(route.path);
    const consist = document.createElement("div");
    consist.className = "rail-trip";
    consist.dataset.heading = route.facing === -1 ? "left" : "right";
    if (route.foreground.length) {
      const frame = `M0 0H${MAP_WIDTH}V${MAP_HEIGHT}H0Z`;
      consist.style.clipPath = `path(evenodd, "${frame} ${route.foreground.join(" ")}")`;
    }
    const { cars, length } = createCars(consist);
    ambience.append(consist);
    activeTrain = consist;
    const started = performance.now();
    let lastChuff = -Infinity;
    function frame(now) {
      const t = clamp((now - started) / (route.seconds * 1000), 0, 1);
      if (t === 1 || reducedMotion.matches || document.hidden) {
        consist.remove();
        activeTrain = null;
        return;
      }
      const travel = (track.length + length) * (t - .65 * Math.sin(2 * Math.PI * t) / (2 * Math.PI));
      for (const car of cars) {
        const station = travel - car.offset;
        car.node.hidden = station <= 0 || station >= track.length;
        if (car.node.hidden) continue;
        const front = track.at(station + car.width * .30), rear = track.at(station - car.width * .30);
        const pose = carPose(front, rear, route.facing);
        const { x, y, a, b, c, d } = pose;
        car.node.style.transform = `matrix(${a},${b},${c},${d},${x - a * car.width / 2 - c * car.wheelY},${y - b * car.width / 2 - d * car.wheelY})`;
        car.node.style.opacity = clamp(Math.min(station, track.length - station) / car.width, 0, 1);
        car.node.style.zIndex = Math.round(y);
        if (car === cars[0] && station > car.width && track.length - station > car.width && now - lastChuff > 860) {
          emitSteam(consist, car, pose, route.facing);
          lastChuff = now;
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  setTimeout(launchTrain, 4000);
  setInterval(launchTrain, 44000);
}
