// A check, not part of the tool. It drives the first screen, the waiting screen and the direction screen on the
// dry-run page, where a stand-in answers for the model, and reads what the stand-in was sent.
// Open _test/free-dry.html?startcheck to run it.
// It proves that each choice reaches the request, that the screens survive being drawn again, that the stone is
// one stone, and that the waiting screen shows this request's work and no other's. It says nothing about what a
// real model would build.
// The store the app makes is kept where the check can read it. This runs before the app starts, so it sees
// the store the app goes on to use.
if (new URLSearchParams(location.search).has("startcheck") && window.SiteNotesCore) {
  const makeStore = window.SiteNotesCore.createMemoryStore;
  window.SiteNotesCore.createMemoryStore = () => {
    const store = makeStore();
    (window.freeDryRun.stores = window.freeDryRun.stores || []).push(store);
    return store;
  };
}

(async () => {
  if (!new URLSearchParams(location.search).has("startcheck")) return;
  const results = [];
  const check = (name, passed) => results.push({ name, passed: Boolean(passed) });
  const pause = (milliseconds) => new Promise((go) => setTimeout(go, milliseconds));
  const until = async (ready, tries = 80) => { for (let turn = 0; turn < tries && !ready(); turn += 1) await pause(150); return ready(); };
  const log = window.freeDryRun;
  const press = (words) => [...document.querySelectorAll(".start-seg button")].find((button) => button.textContent === words).click();
  const switches = () => document.querySelectorAll(".start-switch input");
  const sentence = () => document.querySelector(".start-composer:not(.is-bare) .start-sentence").firstChild.textContent;
  const box = () => document.getElementById("describe");
  const type = (words) => { box().value = words; box().dispatchEvent(new Event("input")); };
  const send = () => document.querySelector(".start-send").click();
  const direction = () => document.querySelector(".plan-card");
  const action = (pattern) => [...document.querySelectorAll(".plan-card .start-actions button")].find((button) => pattern.test(button.textContent));
  const onStart = () => Boolean(box() && box().isConnected);
  const rows = () => [...document.querySelectorAll(".wait-log li")].map((row) => row.lastElementChild.textContent);
  // The waiting screen is on the page for a second or two in a dry run, so it is watched while it is there.
  const watchWait = async (done) => {
    const seen = { title: "", rows: [], firstTime: "", now: "", clock: "" };
    for (let turn = 0; turn < 400 && !done(); turn += 1) {
      const card = document.querySelector(".wait-card");
      if (card) {
        const lines = rows();
        if (lines.length >= seen.rows.length) seen.rows = lines;
        seen.title = document.querySelector(".start-title").textContent;
        seen.now = document.querySelector(".wait-now").textContent || seen.now;
        seen.clock = card.querySelector(".start-sentence small").textContent || seen.clock;
        const first = card.querySelector(".wait-log time");
        if (first && !seen.firstTime) seen.firstTime = first.textContent;
      }
      await pause(25);
    }
    return seen;
  };
  const ferry = "A small ferry across the estuary, six crossings a day";

  await until(() => document.querySelector(".start-send") && !document.querySelector(".start-send").disabled);
  // The owner's own choices are put back as they were when the check ends.
  const CHOICES = ["size", "different", "showpiece"];
  const ownChoices = CHOICES.map((name) => [name, localStorage.getItem("sitenotes." + name)]);
  for (const name of CHOICES) localStorage.removeItem("sitenotes." + name);

  // Clocks that tick once a second are counted, to see that the waiting screen's clock stops when it is left.
  const clocks = new Set();
  const setEvery = window.setInterval.bind(window), clearEvery = window.clearInterval.bind(window);
  window.setInterval = (run, wait, ...rest) => { const id = setEvery(run, wait, ...rest); if (wait === 1000) clocks.add(id); return id; };
  window.clearInterval = (id) => { clocks.delete(id); return clearEvery(id); };

  press("Three"); press("Different"); press("Showpiece");
  check("the sentence says back three pages, a layout of its own and a showpiece",
    sentence() === "Three pages, a layout of its own, opened as a showpiece, designed after reading real sites.");
  check("size, layout and opening are kept for the next visit",
    localStorage.getItem("sitenotes.size") === "3" && localStorage.getItem("sitenotes.different") === "1" && localStorage.getItem("sitenotes.showpiece") === "1");
  type(ferry); send();
  const first = await watchWait(direction);
  await until(direction);
  const kinds = log.requests.map((request) => request.kind);
  check("the design is asked for three pages", /website of 3 pages/.test(log.design || ""));
  check("the design is asked for a showpiece", log.showpieceAsked === true);
  check("the design is asked for a layout of its own", log.requests.filter((request) => request.kind === "design").every((request) => request.ways === true));
  check("real sites are searched for before the design", kinds.includes("searches") && kinds.indexOf("searches") < kinds.indexOf("design"));
  check("the waiting screen is headed by what is being made and says what is being done", first.title === "Designing the page." && first.now.length > 8);
  check("the waiting screen lists the work in order, from reading the description, with no line twice",
    first.rows.length >= 3 && first.rows[0] === "Reading the description." && new Set(first.rows).size === first.rows.length && first.rows.some((line) => /^Searching for: /.test(line)));
  check("the waiting screen shows the time passed", /^\d+ s so far\.$|^\d+ min \d+ s so far\.$/.test(first.clock) && /^0:0\d$/.test(first.firstTime));
  check("the stone stops while another screen shows", !window.SiteNotesStone.running().listening);
  check("the direction is headed by its name and quotes the same time as the sentence did",
    /^Direction for .+\.$/.test(document.querySelector(".start-title").textContent) && /about 12 minutes for 3 pages/.test(document.querySelector(".plan-card .start-sentence").textContent));
  check("the direction shows the colours its design names, and no others",
    JSON.stringify([...document.querySelectorAll(".plan-colours li")].map((item) => item.textContent)) === JSON.stringify(["#0d3b4f", "#f0642c", "#eef6f4"]));

  let before = log.requests.length;
  action(/Design another/).click();
  const second = await watchWait(() => log.requests.length > before && direction());
  await until(() => log.requests.length > before && direction());
  check("another design keeps the size and the showpiece of the one turned down", /website of 3 pages/.test(log.design || "") && log.showpieceAsked === true);
  check("a second request's waiting screen starts its list afresh, with none of the first one's lines",
    second.rows.length >= 1 && second.rows[0] === "Reading the description." && /^0:0\d$/.test(second.firstTime) && !second.rows.some((line) => /^Searching for: |^Looking at /.test(line)));
  action(/Change the description/).click();
  await until(onStart);
  check("changing the description comes back to the first screen with the words still in the box", onStart() && box().value === ferry);
  await pause(1300);
  check("the waiting screen's clock stops once the screen is left", clocks.size === 0);

  switches()[0].click(); press("One");
  check("the sentence says the design is made without reading real sites", /designed without reading real sites\.$/.test(sentence()));
  before = log.requests.length;
  send();
  await until(direction);
  const later = log.requests.slice(before).map((request) => request.kind);
  check("with research off, no site is searched for", later.includes("design") && !later.includes("searches") && !later.includes("picks"));
  check("the design is asked for one page", !/website of \d pages/.test(log.design || ""));
  action(/Change the description/).click();
  await until(onStart);

  switches()[0].click();
  send();
  await until(() => document.querySelector(".wait-card"), 40);
  const stop = [...document.querySelectorAll(".wait-card .start-actions button")].find((button) => button.textContent === "Stop");
  if (stop) stop.click();
  await until(onStart);
  check("Stop on the waiting screen comes back to the first screen with the words still in the box, and no failure is said",
    Boolean(stop) && onStart() && box().value === ferry && !document.querySelector(".start-notices .is-alert"));

  switches()[1].click();
  check("the older method greys the other four choices and says so in the sentence",
    [...document.querySelectorAll(".start-seg button")].every((button) => button.disabled) && switches()[0].disabled && !switches()[1].disabled && /built the older way/.test(sentence()));

  // The stand-in cannot answer the older method, so each send fails and the first screen comes back. That makes
  // it a way to leave the screen and return to it ten times.
  const kept = box();
  const counts = { added: 0, removed: 0 };
  const add = window.addEventListener.bind(window), remove = window.removeEventListener.bind(window);
  window.addEventListener = (kind, ...rest) => { if (kind === "pointermove") counts.added += 1; return add(kind, ...rest); };
  window.removeEventListener = (kind, ...rest) => { if (kind === "pointermove") counts.removed += 1; return remove(kind, ...rest); };
  type("Typed and not yet sent, kept across ten rounds");
  let rounds = 0;
  for (let round = 0; round < 10; round += 1) { send(); await pause(60); if (await until(onStart)) rounds += 1; }
  window.addEventListener = add; window.removeEventListener = remove;
  check("a request that fails comes back to the first screen, ten times in ten", rounds === 10);
  check("the older method sends no request for a design from nothing", !log.requests.slice(-10).some((request) => request.kind === "design"));
  check("what was typed is still in the box after ten rounds", box().value === "Typed and not yet sent, kept across ten rounds");
  check("the first screen is the same one, with one stone and one working example", box() === kept &&
    document.querySelectorAll("canvas.start-bench").length === 1 && document.querySelectorAll(".start-mini iframe").length === 1);
  check("the stone listens once: every listener added in the ten rounds was taken away again", counts.added === 10 && counts.removed === 10 && window.SiteNotesStone.running().listening);
  check("a failure is said on the first screen", Boolean(document.querySelector(".start-notices .is-alert")));

  // A whole build, to see that the waiting screen does not make its list again for every count that arrives.
  switches()[1].click(); press("Classic"); press("Standard");
  type(ferry); send();
  await until(direction);
  let listMade = 0;
  const watcher = new MutationObserver((changes) => { listMade += changes.filter((change) => change.type === "childList" && change.target.classList && change.target.classList.contains("wait-log")).length; });
  watcher.observe(document.getElementById("home"), { childList: true, subtree: true });
  action(/^Build/).click();
  const built = await until(() => document.getElementById("app").dataset.view === "studio", 400);
  watcher.disconnect();
  check("a build goes from the waiting screen to the page itself", built);
  check("the list on the waiting screen is made again only when a line is added, not for every count: " + listMade + " times in this build", listMade > 0 && listMade <= 12);
  // The stand-in's page gives its headings a timeline in one rule and loses it to the animation shorthand in the next.
  const edit = [...document.querySelectorAll("button")].find((button) => button.textContent.trim() === "Edit");
  if (edit) edit.click();
  await until(() => document.getElementById("tab-page"));
  if (document.getElementById("tab-page")) document.getElementById("tab-page").click();
  await pause(300);
  check("a page that cut its own scroll link is tied again when it is built, and the page's report says so",
    /1 rule had lost its link to scrolling\. Opal tied it again\./.test(document.getElementById("panel").textContent));
  // The stand-in's page places a tag on its link. The page is measured once it is built, and the report says what was found.
  const panelWords = () => document.getElementById("panel").textContent;
  await until(() => /sits on top of/.test(panelWords()), 40);
  const lineSeen = /"Free" sits on top of "See today's crossings" at \d+ by \d+/.test(panelWords());
  const show = [...document.querySelectorAll("#panel button")].find((button) => button.textContent.trim() === "Show it");
  if (show) show.click();
  await pause(300);
  const chosen = document.querySelector("#crumbs [aria-current='true']");
  check("a page with a part placed on a link is measured when it is built, the report names both parts, and its button selects the part",
    lineSeen && Boolean(show) && Boolean(chosen) && chosen.textContent === "span.tag");
  await pause(2500);
  // A change made just before going home reaches the store, with the site's record listing the version it made.
  const randomise = [...document.querySelectorAll("button")].find((button) => button.textContent.trim() === "Randomise type");
  if (randomise) randomise.click();
  await pause(150);
  document.querySelector(".brand").click();
  await until(onStart);
  await pause(1300);
  const store = (log.stores || []).at(-1);
  const stored = store ? await store.listSites() : [];
  const changed = stored.find((site) => site.versions.length > 1);
  check("a change made just before going home is saved, and the site's record lists the version it made",
    Boolean(randomise) && Boolean(changed) && changed.versions.at(-1).id === changed.head && (await store.loadVersion(changed.id, changed.head)) !== null);
  check("after a build, the first screen is back with an empty box, one stone listening and no clock left running",
    onStart() && box().value === "" && window.SiteNotesStone.running().listening && clocks.size === 0);
  // Only the site this check made is deleted, found by its name on its card.
  const madeCard = changed && [...document.querySelectorAll(".start-sites .site-card")]
    .find((card) => card.querySelector(".site-open")?.getAttribute("aria-label") === "Open " + changed.name);
  const deleteMade = () => madeCard && madeCard.querySelector(".button.danger");
  if (deleteMade()) { deleteMade().click(); await pause(200); if (deleteMade()) deleteMade().click(); await pause(400); }

  // Going home while a request waits. Each request is held, the owner goes home, and then the reply comes back
  // anyway. The first screen must stay, with no site opened or saved, nothing left running and no error.
  const errors = [];
  const noteError = (event) => errors.push(String((event.reason && event.reason.message) || event.reason || event.message));
  window.addEventListener("error", noteError);
  window.addEventListener("unhandledrejection", noteError);
  const consoleError = console.error;
  console.error = (...words) => { errors.push(words.join(" ")); consoleError(...words); };
  const sitesNow = async () => { const kept = (log.stores || []).at(-1); return kept ? (await kept.listSites()).length : 0; };
  const sitesBefore = await sitesNow();
  log.holdThrough = true;
  const homeMidway = async (name, start) => {
    const saved = await sitesNow();
    let release = () => {};
    log.hold = new Promise((go) => { release = go; });
    errors.length = 0;
    await start();
    const waiting = await until(() => log.waiting > 0, 60);
    document.querySelector(".brand").click();
    await until(onStart);
    release();
    log.hold = null;
    await pause(2500);
    // What each case saw is kept, so a failure says which part went wrong.
    (window.homeCases = window.homeCases || []).push({ name, waiting, home: onStart(), view: document.getElementById("app").dataset.view, direction: Boolean(direction()),
      alert: Boolean(document.querySelector(".start-notices .is-alert")), sites: [saved, await sitesNow()], clocks: clocks.size, errors: [...errors] });
    check("going home during " + name + " stays home when the reply comes back: no site opened or saved, nothing running and no error",
      waiting && onStart() && document.getElementById("app").dataset.view !== "studio" && !direction() && !document.querySelector(".wait-card") &&
      !document.querySelector(".start-notices .is-alert") && (await sitesNow()) === saved && clocks.size === 0 && errors.length === 0);
    // A case that failed may have left the first screen. The next one starts from it again.
    if (!onStart()) { document.querySelector(".brand").click(); await until(onStart); }
  };
  const toDirection = async (pages) => {
    press(pages); press("Classic");
    type(ferry); send();
    await until(direction, 200);
  };
  // What the cases change is put back even if one of them throws.
  try {
    await homeMidway("a direction", async () => { press("One"); type(ferry); send(); });
    await toDirection("One");
    await homeMidway("a one-page build", async () => action(/^Build/).click());
    await toDirection("Three");
    await homeMidway("a three-page build", async () => action(/^Build/).click());
    // Going home while page 2 of 3 is written. Page 1 was kept before the owner left and stays; page 2 is not saved.
    await toDirection("Three");
    const beforePages = await sitesNow();
    let releasePage = () => {};
    log.hold = new Promise((go) => { releasePage = go; });
    errors.length = 0;
    action(/^Build/).click();
    // Requests are let through one at a time until page 1 is kept, so the next one held is page 2's.
    for (let step = 0; step < 60 && (await sitesNow()) === beforePages; step += 1) {
      if (log.waiting > 0) { const go = releasePage; log.hold = new Promise((next) => { releasePage = next; }); go(); }
      await pause(150);
    }
    const pageOneKept = await sitesNow();
    const pageTwoWaiting = await until(() => log.waiting > 0, 60);
    document.querySelector(".brand").click();
    await until(onStart);
    releasePage();
    log.hold = null;
    await pause(2500);
    check("going home while page 2 of 3 is written keeps page 1 and saves nothing after it",
      pageOneKept === beforePages + 1 && pageTwoWaiting && onStart() && (await sitesNow()) === pageOneKept && errors.length === 0);
    if (!onStart()) { document.querySelector(".brand").click(); await until(onStart); }
    // A note needs a site open, so one is built first and kept only until the check ends.
    await toDirection("One");
    action(/^Build/).click();
    await until(() => document.getElementById("app").dataset.view === "studio", 400);
    // A built site opens in Preview. Parts are chosen in Edit.
    await pause(1000);
    const toEdit = [...document.querySelectorAll("button")].find((button) => button.textContent.trim() === "Edit");
    if (toEdit) toEdit.click();
    await until(() => document.querySelector(".layers .layer"));
    const firstLayer = document.querySelector(".layers .layer");
    if (firstLayer) firstLayer.click();
    if (document.getElementById("tab-notes")) document.getElementById("tab-notes").click();
    await until(() => document.getElementById("note-input"));
    if (document.getElementById("note-input")) document.getElementById("note-input").value = "Make this friendlier.";
    const pin = [...document.querySelectorAll("#panel button")].find((button) => button.textContent.trim() === "Pin note");
    if (pin) pin.click();
    await until(() => document.getElementById("send-notes"));
    await homeMidway("notes", async () => { const sendNotes = document.getElementById("send-notes"); if (sendNotes) sendNotes.click(); });
  } finally {
    console.error = consoleError;
    window.removeEventListener("error", noteError);
    window.removeEventListener("unhandledrejection", noteError);
    log.holdThrough = false;
    log.hold = null;
  }
  // The sites these cases made are deleted, found by their names on their cards.
  const made = ((log.stores || []).at(-1) ? await log.stores.at(-1).listSites() : []).slice(sitesBefore);
  for (const site of made) {
    const card = () => [...document.querySelectorAll(".start-sites .site-card")].find((entry) => entry.querySelector(".site-open")?.getAttribute("aria-label") === "Open " + site.name);
    const remove = () => card() && card().querySelector(".button.danger");
    if (remove()) { remove().click(); await pause(200); if (remove()) remove().click(); await pause(400); }
  }

  window.setInterval = setEvery; window.clearInterval = clearEvery;
  for (const [name, value] of ownChoices) {
    if (value === null) localStorage.removeItem("sitenotes." + name);
    else localStorage.setItem("sitenotes." + name, value);
  }

  const failed = results.filter((result) => !result.passed);
  window.startCheck = { passed: results.length - failed.length, failed: failed.map((result) => result.name), results };
  const panel = document.createElement("pre");
  panel.id = "start-check";
  panel.style.cssText = "position:fixed;left:12px;bottom:40px;z-index:99;max-width:70ch;max-height:60vh;overflow:auto;margin:0;padding:12px 14px;border-radius:10px;background:#111;color:#eee;font:12px/1.5 ui-monospace,Consolas,monospace;white-space:pre-wrap";
  panel.textContent = "First, waiting and direction screens: " + (results.length - failed.length) + " passed, " + failed.length + " failed\n" +
    results.map((result) => (result.passed ? "pass: " : "FAIL: ") + result.name).join("\n");
  document.body.append(panel);
})();
