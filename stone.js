window.SiteNotesStone = (function () {
  "use strict";

  const SEAT = 290;
  const light = { x: 0.62, y: 0.2, inside: false };
  let canvas = null;
  let pen = null;
  let choice = { pages: 1, different: false, showpiece: false, research: true, earlier: false };
  let listening = false;
  let drifting = false;
  let queued = false;
  let began = 0;

  const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function seeded(seed) {
    let state = seed >>> 0;
    return () => {
      state = (state + 0x6d2b79f5) | 0;
      let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
      mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
      return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
    };
  }

  function field(random, cells) {
    const lattice = [];
    for (let index = 0; index < (cells + 1) * (cells + 1); index += 1) lattice.push(random());
    const at = (column, row) => lattice[row * (cells + 1) + column];
    return (x, y) => {
      const across = Math.min(cells - 0.001, Math.max(0, ((x + 1) / 2) * cells));
      const down = Math.min(cells - 0.001, Math.max(0, ((y + 1) / 2) * cells));
      const column = Math.floor(across), row = Math.floor(down), left = across - column, top = down - row;
      const upper = at(column, row) + (at(column + 1, row) - at(column, row)) * left;
      const lower = at(column, row + 1) + (at(column + 1, row + 1) - at(column, row + 1)) * left;
      return upper + (lower - upper) * top;
    };
  }

  function cut(seed) {
    const random = seeded(seed), hueAt = field(random, 4), turnAt = field(random, 3);
    const across = 26, points = [], flakes = [], pools = [];
    for (let pool = 0; pool < 4; pool += 1) {
      pools.push({ x: (random() - 0.5) * 1.1, y: (random() - 0.5) * 0.9, size: 0.5 + random() * 0.5, hue: [212, 158, 196, 24][pool], turn: random() * 6.28 });
    }
    for (let row = 0; row <= across; row += 1) {
      for (let column = 0; column <= across; column += 1) {
        points.push([-1 + (column * 2) / across + ((random() - 0.5) * 1.5) / across, -1 + (row * 2) / across + ((random() - 0.5) * 1.5) / across]);
      }
    }
    const flake = (first, second, third) => {
      const x = (first[0] + second[0] + third[0]) / 3, y = (first[1] + second[1] + third[1]) / 3, where = hueAt(x, y);
      const hue = where < 0.5 ? 204 + random() * 24 : where < 0.8 ? 150 + random() * 24 : where < 0.92 ? 18 + random() * 22 : 286 + random() * 30;
      flakes.push({ points: [first, second, third], hue, turn: turnAt(x, y) * Math.PI * 2.6 + (random() - 0.5) * 2.6, depth: 0.55 + random() * 0.45, x, y });
    };
    for (let row = 0; row < across; row += 1) {
      for (let column = 0; column < across; column += 1) {
        const first = points[row * (across + 1) + column], second = points[row * (across + 1) + column + 1];
        const third = points[(row + 1) * (across + 1) + column], fourth = points[(row + 1) * (across + 1) + column + 1];
        if (random() < 0.5) { flake(first, second, third); flake(second, fourth, third); } else { flake(first, second, fourth); flake(first, fourth, third); }
      }
    }
    return { flakes, pools, wobble: random() * 6.28 };
  }

  const stones = [11, 29, 47, 83, 101].map(cut);

  function outline(stone, x, y, rx, ry, freeform) {
    pen.beginPath();
    if (!freeform) { pen.ellipse(x, y, rx, ry, -0.08, 0, Math.PI * 2); return; }
    for (let step = 0; step <= 72; step += 1) {
      const angle = (step / 72) * Math.PI * 2;
      const reach = 1 + 0.1 * Math.sin(3 * angle + stone.wobble) + 0.06 * Math.sin(5 * angle + stone.wobble * 2.3);
      const px = x + Math.cos(angle) * rx * reach, py = y + Math.sin(angle) * ry * reach;
      if (step) pen.lineTo(px, py); else pen.moveTo(px, py);
    }
    pen.closePath();
  }

  function drawStone(place, lx, ly) {
    const { stone, x, y, rx, ry, fire } = place;
    const toward = Math.atan2(ly - y, lx - x), far = Math.hypot(lx - x, ly - y);
    const spread = rx * 1.6, low = (y + ry * 0.3) / 0.62;
    const glow = pen.createRadialGradient(x, low, rx * 0.2, x, low, spread);
    glow.addColorStop(0, "rgba(47,140,255," + 0.3 * fire + ")");
    glow.addColorStop(0.45, "rgba(47,224,160," + 0.09 * fire + ")");
    glow.addColorStop(0.85, "rgba(47,140,255,0)");
    pen.save(); pen.scale(1, 0.62); pen.fillStyle = glow; pen.fillRect(x - spread, low - spread, spread * 2, spread * 2); pen.restore();
    const shade = pen.createRadialGradient(x, y + ry * 0.95, 0, x, y + ry * 0.95, rx * 1.15);
    shade.addColorStop(0, "rgba(0,0,0,0.6)"); shade.addColorStop(1, "rgba(0,0,0,0)");
    pen.save(); pen.scale(1, 0.34); pen.fillStyle = shade; pen.fillRect(x - rx * 1.3, (y + ry * 0.95) / 0.34 - rx * 1.2, rx * 2.6, rx * 2.4); pen.restore();

    pen.save();
    outline(stone, x, y, rx, ry, choice.different); pen.clip();
    const box = [x - rx * 1.3, y - ry * 1.3, rx * 2.6, ry * 2.6];
    pen.fillStyle = "#05080f"; pen.fillRect(...box);
    const reach = Math.max(rx, ry) * 1.2;
    for (const pool of stone.pools) {
      const px = x + pool.x * rx, py = y + pool.y * ry, strength = (0.2 + 0.3 * Math.max(0, Math.cos(pool.turn - toward))) * fire;
      const wash = pen.createRadialGradient(px, py, 0, px, py, rx * pool.size);
      wash.addColorStop(0, "hsla(" + pool.hue + ", 90%, 52%, " + strength.toFixed(3) + ")"); wash.addColorStop(1, "hsla(" + pool.hue + ", 90%, 40%, 0)");
      pen.fillStyle = wash; pen.fillRect(...box);
    }
    pen.globalCompositeOperation = "lighter";
    for (const flake of stone.flakes) {
      const facing = Math.cos(flake.turn - toward - (flake.x * Math.cos(toward) + flake.y * Math.sin(toward)) * 2.2 + far * 0.009);
      const lit = Math.pow(Math.max(0, facing), 2.1) * flake.depth * fire;
      if (lit < 0.02) continue;
      pen.beginPath();
      pen.moveTo(x + flake.points[0][0] * reach, y + flake.points[0][1] * reach);
      pen.lineTo(x + flake.points[1][0] * reach, y + flake.points[1][1] * reach);
      pen.lineTo(x + flake.points[2][0] * reach, y + flake.points[2][1] * reach);
      pen.closePath();
      pen.fillStyle = "hsla(" + flake.hue.toFixed(0) + ", " + (70 + lit * 28).toFixed(0) + "%, " + (30 + lit * 34).toFixed(0) + "%, " + Math.min(1, lit * 1.5).toFixed(3) + ")";
      pen.fill();
    }
    pen.globalCompositeOperation = "source-over";
    const edge = pen.createRadialGradient(x - rx * 0.15, y - ry * 0.2, rx * 0.25, x, y, Math.max(rx, ry) * 1.12);
    edge.addColorStop(0, "rgba(0,0,0,0)"); edge.addColorStop(0.72, "rgba(0,0,0,0.12)"); edge.addColorStop(1, "rgba(0,0,0,0.78)");
    pen.fillStyle = edge; pen.fillRect(...box);
    const hx = x + Math.cos(toward) * rx * 0.42, hy = y + Math.sin(toward) * ry * 0.42 - ry * 0.12;
    const dome = pen.createRadialGradient(hx, hy, 0, hx, hy, rx * 0.62);
    dome.addColorStop(0, "rgba(255,255,255,0.5)"); dome.addColorStop(0.25, "rgba(255,255,255,0.16)"); dome.addColorStop(1, "rgba(255,255,255,0)");
    pen.fillStyle = dome; pen.fillRect(...box);
    pen.restore();
    outline(stone, x, y, rx, ry, choice.different); pen.strokeStyle = "rgba(255,255,255,0.22)"; pen.lineWidth = 1; pen.stroke();
  }

  function places(width) {
    const size = Math.max(0.62, Math.min(1, width / 1180)), middle = width / 2;
    const main = choice.showpiece ? 1.2 : 1, rx = 156 * size * main, ry = 108 * size * main, floor = SEAT - ry * 0.42;
    const list = [{ stone: stones[0], x: middle, y: floor, rx, ry, fire: choice.showpiece ? 1.25 : 0.95 }];
    const beside = (first, second, reach, small, drop) => {
      const away = Math.min(reach * size, middle - small * size * 0.55);
      list.push({ stone: first, x: middle - away, y: floor + drop * size, rx: small * size, ry: small * 0.72 * size, fire: 0.9 });
      list.push({ stone: second, x: middle + away, y: floor + drop * size, rx: small * size, ry: small * 0.72 * size, fire: 0.9 });
    };
    if (choice.pages >= 3) beside(stones[1], stones[2], 318, 92, 26);
    if (choice.pages >= 5) beside(stones[3], stones[4], 500, 58, 50);
    if (choice.earlier) for (const place of list) place.fire = 0.16;
    return list;
  }

  function draw() {
    if (!canvas || !canvas.isConnected) return;
    const box = canvas.getBoundingClientRect(), ratio = Math.min(2, window.devicePixelRatio || 1);
    if (!box.width || !box.height || box.bottom < 0 || box.top > window.innerHeight) return;
    const wide = Math.round(box.width * ratio), tall = Math.round(box.height * ratio);
    if (canvas.width !== wide || canvas.height !== tall) { canvas.width = wide; canvas.height = tall; }
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    pen.clearRect(0, 0, box.width, box.height);
    const lx = light.x * box.width, ly = light.y * box.height, list = places(box.width);
    const all = () => { for (const place of list.slice().reverse()) drawStone(place, lx, ly); };
    all();
    if (!choice.research || choice.earlier) return;
    const first = list[0], near = light.inside && Math.abs(ly - first.y) < first.ry * 1.25;
    const glassX = near ? lx : first.x + first.rx * 0.62, glassY = near ? ly : first.y - first.ry * 0.3, radius = Math.max(40, first.rx * 0.4);
    pen.save();
    pen.beginPath(); pen.arc(glassX, glassY, radius, 0, Math.PI * 2); pen.clip();
    pen.fillStyle = "rgba(255,255,255,0.05)"; pen.fillRect(glassX - radius, glassY - radius, radius * 2, radius * 2);
    pen.translate(glassX, glassY); pen.scale(1.75, 1.75); pen.translate(-glassX, -glassY);
    all();
    pen.restore();
    pen.beginPath(); pen.arc(glassX, glassY, radius, 0, Math.PI * 2); pen.strokeStyle = "#b89a5a"; pen.lineWidth = 3.5; pen.stroke();
    pen.beginPath(); pen.arc(glassX, glassY, radius - 4, 0, Math.PI * 2); pen.strokeStyle = "rgba(255,255,255,0.35)"; pen.lineWidth = 1; pen.stroke();
    pen.beginPath(); pen.moveTo(glassX + radius * 0.72, glassY + radius * 0.72); pen.lineTo(glassX + radius * 1.55, glassY + radius * 1.55);
    pen.strokeStyle = "#8f7642"; pen.lineWidth = 6; pen.lineCap = "round"; pen.stroke();
  }

  function ask() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; draw(); });
  }

  function onPointer(event) {
    if (!canvas || !canvas.isConnected) { hide(); return; }
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    light.x = (event.clientX - box.left) / box.width;
    light.y = (event.clientY - box.top) / box.height;
    light.inside = light.x > 0 && light.x < 1 && light.y > 0 && light.y < 1;
    ask();
  }

  function drift(now) {
    if (!canvas || !canvas.isConnected) { drifting = false; return; }
    if (!light.inside && document.visibilityState === "visible") {
      const turn = (now - began) / 5200;
      light.x = 0.5 + Math.cos(turn) * 0.3;
      light.y = 0.3 + Math.sin(turn * 1.3) * 0.22;
      draw();
    }
    requestAnimationFrame(drift);
  }

  function show(onto, choices) {
    if (onto !== canvas) { canvas = onto; pen = onto.getContext("2d"); }
    if (choices) choice = { ...choice, ...choices };
    if (!listening) {
      window.addEventListener("pointermove", onPointer);
      window.addEventListener("resize", ask);
      listening = true;
    }
    if (!drifting && !prefersStill()) { drifting = true; began = performance.now(); requestAnimationFrame(drift); }
    draw();
  }

  function hide() {
    canvas = null;
    pen = null;
    if (listening) {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", ask);
      listening = false;
    }
  }

  return { show, hide, running: () => ({ listening, drifting, attached: Boolean(canvas && canvas.isConnected) }) };
})();
