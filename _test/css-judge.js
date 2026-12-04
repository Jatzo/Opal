// A check, not part of the tool. It asks the browser itself what a cleaned stylesheet would fetch.
// Each cleaned text is given to the browser's own stylesheet reader, inside a frame whose rule lets
// nothing load, and every address and import the browser found in it is read back. The check does not
// rest on anyone's reading of how stylesheets are written, mine included.
//
// It runs over every stylesheet and style attribute of the real pages saved in this folder, and over
// copies of them with each attack dropped in at random places. The old cleaning is run beside the new
// one, to show that the check can see a hole when there is one.
(async () => {
  const say = (words) => { document.getElementById("what").textContent = words; };
  const New = window.SiteNotesCore, Old = window.SiteNotesCoreBefore;
  const OTHER = "https://evil.example/";
  const TOOL_PAGES = new Set(["index.html", "landing.html", "free-dry.html", "kit-dry.html", "still-first.html", "security-probe.html", "css-judge.html",
    "bridge.html", "shot.html", "screens.html"]);
  const FOLDERS = ["_test/", "_test/_showpiece/", "_test/_yers/"];
  const PLACES = Number(new URLSearchParams(location.search).get("places") || 20);
  const ATTACKS = [
    "url(" + OTHER + "plain)",
    "/*\"*/ .zz{background:u\\72l(" + OTHER + "comment-escape)} /*\"*/",
    "/*\"*/@\\69mport \"" + OTHER + "comment-import\";/*\"*/",
    ".zz{content:\"x\n}.zz{background:u\\72l(" + OTHER + "broken-string)}.zz{content:\"y\"}",
    ".zz{content:\"x\f}.zz{background:u\\72l(" + OTHER + "form-feed)}.zz{content:\"y\"}",
    "/*url(#*/.zz{background:url(" + OTHER + "after-comment)}",
    ".zz{content:\"url(#\"}.zz{background:url(" + OTHER + "after-string)}",
    "/*url(data:image/png,*/.zz{background:url(" + OTHER + "after-data)}",
    ".zz{background:ur</l(" + OTHER + "joined-url)}",
    "@im</port \"" + OTHER + "joined-import\";",
    "/* *<// .zz{background:u\\72l(" + OTHER + "comment-freed)} /* */",
    ".x{background:url(a\")}.zz{background:u\\72l(" + OTHER + "bad-url)}.z{content:\"}",
    ".zz{background:url(" + OTHER + "unclosed",
    ".zz{background:url(\"" + OTHER + "quoted-unclosed",
    ".zz{background:image-set(\"" + OTHER + "image-set\" 1x)}",
    ".zz{background:\\75\\72\\6c(" + OTHER + "all-escaped)}",
    "@import url(" + OTHER + "import);",
    "@\\69\\6d\\70\\6f\\72\\74 '" + OTHER + "import-escaped';",
    "}}*/'\"}.zz{background:url(" + OTHER + "after-closers)}",
    ".zz{b:\\5c 75rl(" + OTHER + "escaped-backslash)}",
    "@import \" " + OTHER + "import-space\";",
    "@import\t'\t" + OTHER + "import-tab';",
    "@import url( \"  " + OTHER + "import-url-space\" );",
    "@import \"https://fonts.googleapis.com.evil.example/import-host\";",
    "@import\\20\"\\20" + OTHER + "import-numbered-space\";",
    ".zz{background:url(\" " + OTHER + "url-space\")}",
    ".zz{background:url(\t" + OTHER + "url-tab)}",
  ];

  // The frame the browser reads in. Its rule lets nothing load, so reading a hostile stylesheet fetches nothing.
  const frame = document.getElementById("reader");
  await new Promise((ready) => {
    frame.addEventListener("load", ready, { once: true });
    frame.srcdoc = "<!doctype html><html><head><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; style-src 'unsafe-inline'\"></head><body><p id=\"p\">x</p></body></html>";
  });
  const reader = frame.contentDocument;
  const holder = reader.createElement("style");
  reader.head.append(holder);
  const mark = reader.getElementById("p");
  let blocked = 0;
  reader.addEventListener("securitypolicyviolation", () => { blocked += 1; });

  const allowed = (address) => address === "" || address.startsWith("#") || /^data:image\//i.test(address) || address.startsWith("https://fonts.gstatic.com/") ||
    /^stock\/[a-z0-9-]+\.jpg$/.test(address) || /^\/_blob\/[\w-]+$/.test(address);
  // What the browser made of a text: its own writing-out of every rule, and each address and import in it.
  const addressesIn = (written) => {
    const found = [];
    // The browser writes an address it read as url("..."), and a string as "...". Where url( is followed
    // by a string, that string is the address and whatever else sits inside the brackets is not. Those
    // are taken first. Then every other string is set aside, so that words inside a string are not
    // mistaken for an address, and any bare url( left is read loosely.
    const rest = written
      .replace(/url\(\s*(?:"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)')/gi, (match, double, single) => { found.push(double ?? single); return " "; })
      .replace(/"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'/g, " ");
    for (const loose of rest.matchAll(/url\(\s*([^"')\s]*)/gi)) found.push(loose[1]);
    return found;
  };
  const readSheet = (text) => {
    holder.textContent = text;
    const rules = holder.sheet ? [...holder.sheet.cssRules] : [];
    const written = rules.map((rule) => rule.cssText);
    const imports = rules.filter((rule) => rule.type === 3).map((rule) => rule.href || "");
    return { written: written.join("\n"), addresses: written.flatMap(addressesIn), imports };
  };
  const readAttribute = (text) => {
    mark.setAttribute("style", text);
    const written = mark.style.cssText;
    return { written, addresses: addressesIn(written), imports: [] };
  };
  const wrong = (reading) => [...reading.addresses.filter((address) => !allowed(address)), ...reading.imports.filter((address) => !address.startsWith("https://fonts.googleapis.com/"))];

  // The real pages.
  say("Finding the saved pages.");
  const names = [];
  for (const folder of FOLDERS) {
    const listing = new DOMParser().parseFromString(await (await fetch("/" + folder, { cache: "no-store" })).text(), "text/html");
    for (const link of listing.querySelectorAll("a[href$='.html']")) {
      const file = decodeURIComponent(link.getAttribute("href"));
      if (!file.includes("/") && !TOOL_PAGES.has(file)) names.push(folder + file);
    }
  }
  const sheets = [], attributes = [];
  for (const name of names) {
    const page = new DOMParser().parseFromString(await (await fetch("/" + name, { cache: "no-store" })).text(), "text/html");
    for (const sheet of page.querySelectorAll("style")) sheets.push({ from: name, text: sheet.textContent });
    for (const node of page.querySelectorAll("[style]")) attributes.push({ from: name, text: node.getAttribute("style") });
  }

  // A pause that a page out of sight is still given promptly.
  const channel = new MessageChannel();
  const breathe = () => new Promise((go) => { channel.port1.onmessage = go; channel.port2.postMessage(0); });

  const began = performance.now();
  const real = { wrong: [], differ: [], backslashes: 0, closers: 0, changed: 0 };
  for (const [kind, list, read] of [["stylesheet", sheets, readSheet], ["style attribute", attributes, readAttribute]]) {
    for (const item of list) {
      const now = New.cleanCss(item.text), before = Old.cleanCss(item.text);
      if (now.includes("\\")) real.backslashes += 1;
      if (now.includes("</")) real.closers += 1;
      if (now !== before) real.changed += 1;
      const reading = read(now), was = read(before);
      for (const address of wrong(reading)) real.wrong.push(kind + " in " + item.from + ": " + address.slice(0, 80));
      if (reading.written !== was.written) real.differ.push(kind + " in " + item.from);
    }
    await breathe();
  }

  // The same texts with attacks dropped in. A fixed seed, so a second run tries the same places.
  let seed = 20261204;
  const random = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // An address that is allowed and merely holds the attack's words, such as a picture carried in the
  // stylesheet that the attack landed inside, fetches nothing from the other host and is not counted.
  const reaches = (reading) => wrong(reading).filter((address) => address.includes("evil.example"));
  const fuzz = { runs: 0, gotOut: 0, first: [], unsettled: 0, oldRuns: 0, oldGotOut: 0, oldBy: {} };
  let since = 0;
  for (const [kind, list, read, places] of [["stylesheet", sheets, readSheet, PLACES], ["style attribute", attributes, readAttribute, Math.max(1, Math.round(PLACES / 5))]]) {
    for (const item of list) {
      for (let which = 0; which < ATTACKS.length; which += 1) {
        for (let place = 0; place < places; place += 1) {
          const at = Math.floor(random() * (item.text.length + 1));
          const hostile = item.text.slice(0, at) + ATTACKS[which] + item.text.slice(at);
          const cleaned = New.cleanCss(hostile);
          if (cleaned === "" && hostile !== "") fuzz.unsettled += 1;
          const out = reaches(read(cleaned));
          fuzz.runs += 1;
          if (out.length || cleaned.includes("\\") || cleaned.includes("</")) {
            fuzz.gotOut += 1;
            if (fuzz.first.length < 8) fuzz.first.push({ kind, from: item.from, attack: which, at, out: out.slice(0, 2), near: cleaned.slice(Math.max(0, at - 40), at + 160) });
          }
          // The old cleaning, at one place in four, to show the check sees a hole where there is one.
          if (place % 4 === 0) {
            fuzz.oldRuns += 1;
            if (reaches(read(Old.cleanCss(hostile))).length) { fuzz.oldGotOut += 1; fuzz.oldBy[which] = (fuzz.oldBy[which] || 0) + 1; }
          }
          since += 1;
          if (since >= 150) { since = 0; say("Trying attacks: " + fuzz.runs.toLocaleString("en-GB") + " so far."); await breathe(); }
        }
      }
    }
  }
  holder.textContent = "";
  const found = { pages: names.length, sheets: sheets.length, attributes: attributes.length, attacks: ATTACKS.length, places: PLACES, real, fuzz, blocked, seconds: Math.round((performance.now() - began) / 1000) };
  window.judge = found;
  const good = !real.wrong.length && !real.differ.length && !real.backslashes && !real.closers && !fuzz.gotOut;
  say((good ? "All clear. " : "NOT CLEAR. ") + names.length + " pages, " + sheets.length + " stylesheets, " + attributes.length + " style attributes. " +
    "Real texts the browser reads differently after the change: " + real.differ.length + ". Addresses not allowed in real texts: " + real.wrong.length + ". " +
    "Attacks tried: " + fuzz.runs.toLocaleString("en-GB") + ", got out: " + fuzz.gotOut + ". The old cleaning, on " + fuzz.oldRuns.toLocaleString("en-GB") + " of the same: " + fuzz.oldGotOut + " got out.");
  document.getElementById("detail").textContent = JSON.stringify(found, null, 1).slice(0, 6000);
})();
