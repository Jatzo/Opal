/*
 * Opal: the interface.
 *
 * The rules that keep the generated site safe live in core.js. This file draws the
 * editor around the site and turns what the owner does into calls on that logic. The
 * site sits in a frame that cannot run scripts, so every click on it is caught by a
 * layer above the frame and worked out from outside.
 */
(function () {
  "use strict";

  const Core = window.SiteNotesCore;
  const Prompts = window.SiteNotesPrompts;
  const Demo = window.SiteNotesDemo;
  const { byId, make, fill, describe, plural, clock, findPart, serialise, sanitiseDocument, messageFor } = Core;

  const EXAMPLE_LINES = [
    "A one-woman bookbinding studio in Leeds that repairs family Bibles and photo albums",
    "A weekend tide and launch planner for a small sailing club on the Blackwater",
    "A penetration testing firm of 4 people that only tests healthcare suppliers",
  ];
  const DEVICES = [
    { value: "desktop", icon: "Monitor", label: "Desktop" },
    { value: "tablet", icon: "Tablet", label: "Tablet" },
    { value: "phone", icon: "Smartphone", label: "Phone" },
  ];

  // ---------------------------------------------------------------- state

  const state = {
    mode: "start", // start, asking, brief, building, site, sending, review
    site: null,
    sites: [],
    pageCount: 1, // how many pages a new site is asked for: 1, 3 or 5
    differentArrangement: false,
    showpiece: false, // whether a new site is asked for as a showpiece
    groups: [], // the records of sites of several pages, one each
    headHtml: "",
    selected: null,
    hovered: null,
    width: "desktop",
    frameWidth: 0,
    scale: 1,
    photoRoute: "checking",
    tab: "design",
    openGroups: new Set(["picture", "text", "fill", "page-checks", "page-colours", "page-type"]),
    fillImage: null, // which fill section is waiting for an image to be chosen
    railTab: "layers",
    openLayers: new Set(),
    preview: false,
    // Preview plays a site's motion even on a computer that asks for less of it: the owner is judging the site as
    // most visitors will see it. The button beside Preview holds it still, and a saved site still obeys each visitor.
    playMotion: true,
    draft: { description: "", brief: null },
    // What the tool has said since the request now running began, for the waiting screen. See say().
    work: { began: 0, lines: [] },
    changes: [],
    previewing: false,
    pendingEdit: null,
    request: null,
    notice: null,
    armedDelete: null,
    allSites: false,
    installable: false,
  };
  const capabilities = { sample: null, sampleKnown: false, assets: null, downloads: null, desktop: null, mcp: null };
  const versionCache = new Map();
  // Enough for the history of the open site and the cards on the start page. The oldest entry goes first.
  const VERSION_CACHE_MOST = 120;
  // How many site cards the start page draws before it offers to show the rest.
  const SITES_AT_FIRST = 24;
  // A version made here may not have reached the store yet, or may never reach it, so only one read back
  // from the store is dropped when the cache is full. It can be read again.
  const readBack = new Set();
  function cacheVersion(id, html, fromStore) {
    versionCache.delete(id);
    versionCache.set(id, html);
    readBack.delete(id);
    if (fromStore) readBack.add(id);
    for (const old of readBack) {
      if (versionCache.size <= VERSION_CACHE_MOST) break;
      versionCache.delete(old);
      readBack.delete(old);
    }
  }
  let storeReady = Promise.resolve(Core.createMemoryStore());
  let storeKind = "memory";
  let writes = Promise.resolve();
  let saveProblem = "";
  let editTimer = 0;
  let saveTimer = 0;
  let unsavedRecord = null;

  let frame, overlay, stage, proof;
  let hoverBox, selectedBox, selectedLabel, pinLayer, toolbar, nameInput;

  // ---------------------------------------------------------------- small pieces of interface

  /** An icon from the icon library, or an empty marker when the library did not load. */
  function icon(name) {
    const library = window.lucide;
    const shape = library && library.icons && library.icons[name];
    if (shape && typeof library.createElement === "function") {
      const drawn = library.createElement(shape);
      drawn.setAttribute("aria-hidden", "true");
      drawn.classList.add("icon");
      return drawn;
    }
    return make("span", { class: "icon-missing", "aria-hidden": "true" });
  }

  /** A button. An icon-only button keeps its words as its name, and shows them if the icon is missing. */
  function button(label, options) {
    const o = options || {};
    const drawn = o.icon ? icon(o.icon) : null;
    const hasIcon = Boolean(drawn && !drawn.classList.contains("icon-missing"));
    const iconOnly = Boolean(o.iconOnly && hasIcon);
    const classes = ["button", o.kind, iconOnly ? "icon-only" : "", o.small ? "small" : "", o.block ? "block" : ""].filter(Boolean).join(" ");
    return make("button", {
      type: o.submit ? "submit" : "button", class: classes, id: o.id, title: iconOnly ? label : o.title,
      "aria-label": iconOnly ? label : null, disabled: o.disabled, onclick: o.onclick,
    }, hasIcon ? drawn : null, iconOnly ? null : make("span", { text: label }), o.count ? make("span", { class: "count", text: String(o.count) }) : null);
  }

  function segmented(label, options, value, pick, wide) {
    return make("div", { class: "segmented" + (wide ? " wide" : ""), role: "group", "aria-label": label },
      options.map((option) => {
        const drawn = option.icon ? icon(option.icon) : null;
        const hasIcon = Boolean(drawn && !drawn.classList.contains("icon-missing"));
        return make("button", {
          type: "button", "aria-pressed": String(option.value === value), title: option.label, "aria-label": option.label,
          onclick: () => pick(option.value),
        }, hasIcon ? drawn : make("span", { text: option.label }));
      }));
  }

  function brandMark() {
    const space = "http://www.w3.org/2000/svg";
    const mark = document.createElementNS(space, "svg");
    mark.setAttribute("viewBox", "0 0 26 26");
    mark.setAttribute("class", "brand-mark");
    mark.setAttribute("aria-hidden", "true");
    const shape = (tag, attributes) => {
      const node = document.createElementNS(space, tag);
      for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
      mark.append(node);
    };
    shape("ellipse", { cx: "13", cy: "13", rx: "12", ry: "9.5", fill: "#0b1220" });
    shape("path", { d: "M3 12l6-6 5 6-6 7z", fill: "#2f8cff" });
    shape("path", { d: "M14 12l6-5 4 6-7 6z", fill: "#2fe0a0" });
    shape("path", { d: "M9 6l5 6 6-5-6-3z", fill: "#7fb8ff" });
    shape("path", { d: "M8 19l6-7 3 7-5 3z", fill: "#ff7a2f" });
    shape("ellipse", { cx: "13", cy: "13", rx: "12", ry: "9.5", fill: "none", stroke: "rgba(255,255,255,0.35)" });
    return mark;
  }

  /** A short message that rises over the canvas and leaves by itself. */
  function toast(text, alert) {
    const holder = byId("toasts");
    const note = make("div", { class: "toast" + (alert ? " is-alert" : "") }, icon(alert ? "TriangleAlert" : "Check"), make("span", { text }));
    holder.append(note);
    while (holder.children.length > 3) holder.firstElementChild.remove();
    setTimeout(() => note.remove(), alert ? 6500 : 3200);
  }

  /** The status line. Anything that went wrong is also raised as a toast, so it cannot be missed. */
  function say(text, alert) {
    const status = byId("status");
    status.textContent = text || "";
    status.classList.toggle("is-alert", Boolean(alert));
    if (text && alert) toast(text, true);
    // While a design or a build is waited for, each line is kept with its time, so the waiting screen can show
    // what has been done. A warning is not work done, and a line said on any other screen is not kept.
    if (text && !alert && (state.mode === "asking" || state.mode === "building")) {
      state.work.lines = Core.noteWork(state.work.lines, text, Math.round((Date.now() - state.work.began) / 1000));
      if (waitPage && waitPage.root.isConnected) waitPage.update();
    }
  }

  /** Good news worth a toast as well as the status line. */
  function tell(text) {
    say(text);
    toast(text);
  }

  // ---------------------------------------------------------------- saving

  function refreshSaveChip(saving) {
    const chip = byId("save-state");
    if (!chip) return;
    const unsaved = storeKind !== "account";
    chip.hidden = !state.site;
    chip.textContent = saving ? "Saving" : saveProblem ? "Not saved" : unsaved ? "Not saved here" : "Saved";
    chip.title = saveProblem || (unsaved ? "This view cannot save. Changes go when you close it." : "Saved to your account.");
    chip.className = "chip" + (saveProblem || (unsaved && !Core.DEMONSTRATION) ? " is-alert" : !saving && !unsaved ? " is-ok" : "");
  }

  /**
   * Runs one write after the last. A failure stays on show until a later page saves, so a
   * small write that succeeds straight after cannot hide it.
   */
  function queueWrite(task, savesPage) {
    refreshSaveChip(true);
    writes = writes
      .then(task)
      .then(
        () => { if (savesPage) saveProblem = ""; },
        (error) => { saveProblem = Core.saveFailureMessage(error); say(saveProblem, true); }
      )
      .then(() => refreshSaveChip(false));
    return writes;
  }

  /** Saves the site's record (not its pages) a moment after the last change to it. */
  function saveSoon() {
    if (!state.site) return;
    // A record waiting for another site is written now, so opening a second site cannot drop the first one's.
    if (unsavedRecord && unsavedRecord.id !== state.site.id) flushSave();
    state.site = { ...state.site, updatedAt: Date.now() };
    state.sites = [state.site, ...state.sites.filter((site) => site.id !== state.site.id)];
    unsavedRecord = state.site;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSave, 600);
  }

  /**
   * Writes the waiting site record at once. It is queued behind the versions already waiting, so a
   * record never reaches the store ahead of a version it lists.
   */
  function flushSave() {
    clearTimeout(saveTimer);
    const waiting = unsavedRecord;
    unsavedRecord = null;
    if (!waiting) return writes;
    // The record as it now stands, if that site is still open; otherwise as it was when the change was made.
    const site = state.site && state.site.id === waiting.id ? state.site : waiting;
    return queueWrite(async () => (await storeReady).saveSite(site));
  }

  function rememberLastSite(id) {
    try { localStorage.setItem(Core.STORE_NAME + ".last", id || ""); } catch (error) { /* a convenience only */ }
  }

  /**
   * Keeps a choice from the first screen for the next time the tool is opened, under a name of its own. Where the
   * browser will not keep it, nothing is lost but the convenience, and the choice goes back to what it was.
   */
  function rememberChoice(name, value) {
    try { localStorage.setItem(Core.STORE_NAME + "." + name, String(value)); } catch (error) { /* a convenience only */ }
  }

  function rememberedChoice(name) {
    try { return localStorage.getItem(Core.STORE_NAME + "." + name) || ""; } catch (error) { return ""; }
  }

  function lastSiteId() {
    try { return localStorage.getItem(Core.STORE_NAME + ".last") || ""; } catch (error) { return ""; }
  }

  // What was last chosen on the first screen is read back. Anything that is not a size is one page.
  state.pageCount = Core.pageCount(rememberedChoice("size"));
  state.differentArrangement = rememberedChoice("different") === "1";
  state.showpiece = rememberedChoice("showpiece") === "1";

  // ---------------------------------------------------------------- the frame

  function liveDocument() {
    try { return frame.contentDocument; } catch (error) { return null; }
  }

  /** The page as it is saved. In Preview the frame holds a copy that is free to move, so the page kept from before is the one returned. */
  function snapshot() {
    return state.preview && state.previewHtml ? state.previewHtml : serialise(liveDocument());
  }

  function view() {
    if (state.mode === "review") return "review";
    if (state.mode === "site" || state.mode === "sending" || (state.mode === "building" && state.previewing)) return "studio";
    return "home";
  }

  // The width each view lays the page out at. A desktop site needs its full width to
  // show its desktop layout, so the page is laid out at that width and scaled to fit
  // the canvas, as a design tool does.
  const PAGE_WIDTHS = { desktop: 1280, tablet: 768, phone: 390 };

  /** Sizes the frame to its page, so the site scrolls with the canvas and marks stay in place. */
  function fitFrame() {
    const doc = liveDocument();
    if (!doc || !doc.documentElement || view() !== "studio") return;
    const canvas = byId("canvas");
    const padding = getComputedStyle(canvas);
    const available = canvas.clientWidth - parseFloat(padding.paddingLeft) - parseFloat(padding.paddingRight);
    if (available <= 0) return;
    const scrolled = stage.scrollTop;
    const width = PAGE_WIDTHS[state.width] || PAGE_WIDTHS.desktop;
    const scale = Math.min(1, available / width);
    state.scale = scale;
    byId("device").style.width = Math.floor(width * scale) + "px";
    proof.style.width = width + "px";
    proof.style.transform = scale < 1 ? "scale(" + scale + ")" : "";
    // The marks sit inside the scaled page, so they are scaled back up to stay readable.
    overlay.style.setProperty("--unscale", String(1 / scale));
    let height = 0;
    if (state.preview) {
      // In Preview the frame is a window onto the page and scrolls on its own, so pinned
      // scenes and motion tied to the scroll behave as they will on the live site.
      const bar = byId("device").querySelector(".chrome").offsetHeight;
      height = Math.max(320, Math.floor((stage.clientHeight - parseFloat(padding.paddingTop) * 2 - bar) / scale));
    } else {
      frame.style.height = "10px";
      height = Math.max(doc.documentElement.scrollHeight, doc.body ? doc.body.scrollHeight : 0, 240);
    }
    frame.style.height = height + "px";
    // A scaled box still takes its full height in the layout. The margin gives the rest back.
    proof.style.marginBottom = scale < 1 ? -Math.floor(height * (1 - scale)) + "px" : "";
    stage.scrollTop = scrolled;
    // Kept for the before and after views, which are drawn while the frame is out of sight.
    state.frameWidth = width;
    byId("width-label").textContent = width + " px" + (scale < 1 ? " at " + Math.round(scale * 100) + "%" : "");
  }

  /** Puts a page in the frame and waits for it. `scrolls` is for Preview only: the frame then scrolls on its own. */
  function loadFrame(html, scrolls) {
    if (state.stopFollowing) state.stopFollowing();
    state.stopFollowing = null;
    // Counted, so a request that was overtaken by a later one can tell.
    state.frameLoads = (state.frameLoads || 0) + 1;
    // Whether a frame scrolls is settled when its page loads, so it is set before the page is.
    frame.setAttribute("scrolling", scrolls ? "auto" : "no");
    return new Promise((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        frame.removeEventListener("load", finish);
        fitFrame();
        refreshMarks();
        resolve();
      };
      frame.addEventListener("load", finish);
      setTimeout(finish, 2000);
      frame.srcdoc = html;
      // Web fonts arrive after the page and change its height.
      for (const delay of [400, 1500, 3500]) setTimeout(() => { fitFrame(); refreshMarks(); }, delay);
    });
  }

  function showDocument(html) {
    state.preview = false;
    state.previewHtml = "";
    return loadFrame(html, false);
  }

  function selectedPart() {
    const doc = liveDocument();
    return doc && state.selected ? findPart(doc, state.selected) : null;
  }

  function partAt(clientX, clientY) {
    const doc = liveDocument();
    if (!doc) return null;
    const bounds = frame.getBoundingClientRect();
    let node = doc.elementFromPoint((clientX - bounds.left) / state.scale, (clientY - bounds.top) / state.scale);
    while (node && !(node.hasAttribute && node.hasAttribute("data-sn"))) node = node.parentElement;
    return node || null;
  }

  // ---------------------------------------------------------------- marks on the canvas

  function placeBox(box, element) {
    if (!element) { box.hidden = true; return null; }
    const rect = element.getBoundingClientRect();
    box.hidden = false;
    box.style.left = rect.left + "px";
    box.style.top = rect.top + "px";
    box.style.width = rect.width + "px";
    box.style.height = rect.height + "px";
    return rect;
  }

  function pendingNotes() {
    return state.site ? state.site.notes.filter((note) => note.status === "pending") : [];
  }

  function refreshMarks() {
    const doc = liveDocument();
    const editing = doc && view() === "studio" && state.mode === "site" && !state.preview;
    overlay.classList.toggle("is-inert", !editing);
    if (!editing) return;
    const selected = selectedPart();
    const rect = placeBox(selectedBox, selected);
    if (selected) selectedLabel.textContent = describe(selected);
    placeBox(hoverBox, state.hovered && state.hovered !== state.selected ? findPart(doc, state.hovered) : null);

    toolbar.hidden = !rect;
    // Marks are drawn at their usual size whatever the page is scaled to, so their sizes
    // are converted into the page's own pixels before they are placed.
    const grow = 1 / state.scale;
    if (rect) {
      const width = toolbar.offsetWidth * grow;
      const fitsAbove = rect.top > 40 * grow && rect.width > width + (selectedLabel.offsetWidth + 10) * grow;
      toolbar.style.top = (fitsAbove ? rect.top - 38 * grow : rect.bottom + 8 * grow) + "px";
      toolbar.style.left = Math.max(0, Math.min(fitsAbove ? rect.right - width : rect.left, proof.clientWidth - width)) + "px";
    }

    pinLayer.replaceChildren();
    for (const note of pendingNotes()) {
      const target = findPart(doc, note.target);
      if (!target) continue;
      const place = target.getBoundingClientRect();
      const pin = make("button", {
        type: "button", class: "pin", text: String(note.number),
        "aria-label": "Note " + note.number + ": " + note.text,
        title: note.text,
        onclick: () => { state.tab = "notes"; select(note.target); },
      });
      pin.style.left = Math.max(Math.min(place.right, proof.clientWidth) - 12 * grow, 0) + "px";
      pin.style.top = Math.max(place.top - 12 * grow, 0) + "px";
      pinLayer.append(pin);
    }
  }

  function buildMarks() {
    hoverBox = make("div", { class: "box box-hover", hidden: true });
    selectedLabel = make("span", { class: "box-label" });
    selectedBox = make("div", { class: "box box-selected", hidden: true }, selectedLabel);
    pinLayer = make("div");
    toolbar = make("div", { class: "toolbar", role: "toolbar", "aria-label": "Selected part", hidden: true });
    const tool = (label, name, action, extra) => {
      const drawn = icon(name);
      const hasIcon = !drawn.classList.contains("icon-missing");
      return make("button", { type: "button", class: extra, title: label, "aria-label": label, onclick: action },
        hasIcon ? drawn : null, extra || !hasIcon ? make("span", { text: label }) : null);
    };
    toolbar.append(
      tool("Add note", "StickyNote", () => { state.tab = "notes"; renderPanel(); const input = byId("note-input"); if (input) input.focus(); }, "is-note"),
      tool("Select the part around it", "CornerLeftUp", () => moveSelection("ArrowUp")),
      tool("Duplicate", "Copy", duplicateSelected),
      tool("Delete", "Trash2", deleteSelected)
    );
    overlay.append(hoverBox, selectedBox, pinLayer, toolbar);
  }

  // ---------------------------------------------------------------- selecting

  function select(id) {
    if (state.mode !== "site" || state.preview) return;
    if (id !== state.selected) flushEdit();
    state.selected = id || null;
    state.hovered = null;
    renderPanel();
    renderCrumbs();
    renderRail();
    refreshMarks();
  }

  /** Arrow keys walk the page: up to the part around, down into it, left and right to neighbours. */
  function moveSelection(key) {
    const doc = liveDocument();
    if (!doc) return;
    const current = selectedPart();
    const stamped = (node) => node && node.hasAttribute && node.hasAttribute("data-sn");
    let next = null;
    if (!current) next = doc.querySelector("[data-sn]");
    else if (key === "ArrowUp") next = current.parentElement;
    else if (key === "ArrowDown") next = [...current.children].find(stamped);
    else if (key === "ArrowLeft") { next = current.previousElementSibling; while (next && !stamped(next)) next = next.previousElementSibling; }
    else if (key === "ArrowRight") { next = current.nextElementSibling; while (next && !stamped(next)) next = next.nextElementSibling; }
    if (!stamped(next)) return;
    select(next.getAttribute("data-sn"));
    bringIntoView(next);
  }

  /** Scrolls the canvas so a part of the site can be seen. */
  function bringIntoView(part) {
    const top = part.getBoundingClientRect().top * state.scale + frame.getBoundingClientRect().top - stage.getBoundingClientRect().top + stage.scrollTop;
    if (top < stage.scrollTop + 40 || top > stage.scrollTop + stage.clientHeight - 80) stage.scrollTop = Math.max(top - 100, 0);
  }

  function renderCrumbs() {
    const crumbs = byId("crumbs");
    const part = state.mode === "site" ? selectedPart() : null;
    if (!part) { crumbs.replaceChildren(); return; }
    const trail = [];
    for (let node = part; node && node.hasAttribute && node.hasAttribute("data-sn") && trail.length < 6; node = node.parentElement) trail.unshift(node);
    crumbs.replaceChildren(...trail.flatMap((node, index) => [
      index ? make("span", { class: "sep", text: "/" }) : null,
      make("button", { type: "button", text: describe(node), "aria-current": String(node === part), onclick: () => select(node.getAttribute("data-sn")) }),
    ]).filter(Boolean));
  }

  // ---------------------------------------------------------------- edits and versions

  /** Marks the page as changed. One version is saved when the run of edits pauses. */
  function touched(label) {
    if (state.preview) return;
    state.pendingEdit = label;
    // A part moved, removed or copied can leave the page without what its frame needs, so the frame is written again.
    Core.stampFrame(liveDocument(), state.site && state.site.brief && state.site.brief.picks);
    Core.syncEffects(liveDocument());
    fitFrame();
    refreshMarks();
    renderTopbar();
    clearTimeout(editTimer);
    editTimer = setTimeout(flushEdit, Core.EDIT_PAUSE_MILLISECONDS);
  }

  function flushEdit() {
    clearTimeout(editTimer);
    if (!state.pendingEdit) return Promise.resolve();
    const label = state.pendingEdit;
    state.pendingEdit = null;
    return commit(label);
  }

  /** Saves a change as its own version straight away: one press, one step of undo. */
  async function commitNow(label) {
    await flushEdit();
    touched(label);
    await flushEdit();
  }

  /**
   * Saves the page as it now stands as a new version. Nothing is ever overwritten: if an
   * older version is in use, a copy of it is added first, so undo always steps back
   * through what was really on screen.
   */
  async function commit(label) {
    const site = state.site;
    if (!site || !liveDocument()) return;
    // A change may have brought in an icon or taken the last of one away, so the drawings the page carries are matched to it first.
    if (!state.preview) Core.writeIcons(liveDocument());
    const html = snapshot();
    if (html === state.headHtml) { renderTopbar(); return; }
    const added = [];
    const latest = site.versions[site.versions.length - 1];
    if (latest && latest.id !== site.head) {
      const inUse = site.versions.find((version) => version.id === site.head);
      added.push({ id: Core.newId("v"), label: "Went back to: " + (inUse ? inUse.label : "an earlier version"), at: Date.now(), html: state.headHtml });
    }
    added.push({ id: Core.newId("v"), label, at: Date.now(), html });
    const records = added.map((version) => ({ id: version.id, label: version.label, at: version.at }));
    const { versions, pruned } = Core.pruneVersions([...site.versions, ...records], Core.MAXIMUM_VERSIONS);
    for (const version of added) cacheVersion(version.id, version.html);
    for (const id of pruned) versionCache.delete(id);
    state.site = { ...state.site, versions, head: records[records.length - 1].id };
    state.headHtml = html;
    renderRail();
    renderTopbar();
    if (pruned.length) say("This site has reached " + Core.MAXIMUM_VERSIONS + " versions, so the oldest after the first was dropped.");
    queueWrite(async () => {
      const store = await storeReady;
      for (const version of added) await store.saveVersion(site.id, version.id, version.html);
      for (const id of pruned) await store.deleteVersion(site.id, id);
    }, true);
    saveSoon();
  }

  async function versionHtml(site, versionId) {
    if (versionCache.has(versionId)) return versionCache.get(versionId);
    const stored = await (await storeReady).loadVersion(site.id, versionId);
    if (stored === null) return null;
    // Stored pages are cleaned again on the way in, as anything read back is.
    const clean = serialise(sanitiseDocument(stored));
    cacheVersion(versionId, clean, true);
    return clean;
  }

  async function goToVersion(versionId) {
    const site = state.site;
    if (!site || !versionId || versionId === site.head || state.mode !== "site") return;
    await flushEdit();
    const html = await versionHtml(state.site, versionId);
    if (html === null) { say("That version could not be loaded. It may have been removed on another device.", true); return; }
    state.site = { ...state.site, head: versionId };
    state.selected = null;
    await showDocument(html);
    state.headHtml = snapshot();
    renderAll();
    saveSoon();
    const version = state.site.versions.find((entry) => entry.id === versionId);
    say("Showing: " + (version ? version.label : "an earlier version") + ".");
  }

  function stepVersion(step) {
    // An unsaved edit counts as a step of its own, so it is saved before stepping back over it.
    return flushEdit().then(() => state.site && goToVersion(Core.neighbourVersion(state.site, step)));
  }

  // ---------------------------------------------------------------- fields for the inspector

  const rounded = (value, places) => Math.round(value * 10 ** places) / 10 ** places;

  function row(label, id, ...controls) {
    return make("div", { class: "row" }, make("label", { for: id, text: label }), make("div", { class: "row-controls" }, controls));
  }

  function numberInput(id, value, options, apply) {
    const input = make("input", {
      type: "number", class: "input mono", id, value: String(value), min: String(options.min), max: String(options.max),
      step: String(options.step || 1), "aria-label": options.label,
    });
    input.addEventListener("input", () => {
      const amount = Number(input.value);
      if (input.value !== "" && Number.isFinite(amount) && amount >= options.min && amount <= options.max) apply(amount);
    });
    return make("span", { class: "unit" }, input, options.unit ? make("span", { text: options.unit }) : null);
  }

  function colourInput(id, hex, apply, label) {
    const start = Core.isHex(hex) ? hex.toLowerCase() : "#000000";
    const picker = make("input", { type: "color", id, value: start, "aria-label": label });
    const text = make("input", { type: "text", class: "input mono", value: start, maxlength: "7", spellcheck: "false", "aria-label": (label || "Colour") + ", as a hex value" });
    picker.addEventListener("input", () => { text.value = picker.value; apply(picker.value); });
    text.addEventListener("input", () => {
      const typed = text.value.trim();
      if (Core.isHex(typed)) { picker.value = typed.toLowerCase(); apply(typed.toLowerCase()); }
    });
    return make("span", { class: "colour" }, picker, text);
  }

  function selectInput(id, options, value, apply, label) {
    const input = make("select", { class: "select", id, "aria-label": label },
      options.map((option) => {
        const [optionValue, text] = Array.isArray(option) ? option : [option, option];
        return make("option", { value: optionValue, text, selected: String(optionValue) === String(value) });
      }));
    input.addEventListener("change", () => apply(input.value));
    return input;
  }

  function rangeInput(id, value, options, apply) {
    const output = make("output", { for: id, text: value + (options.unit || "") });
    const input = make("input", { type: "range", id, min: String(options.min), max: String(options.max), step: String(options.step || 1), value: String(value), "aria-label": options.label });
    input.addEventListener("input", () => { output.textContent = input.value + (options.unit || ""); apply(Number(input.value)); });
    return make("span", { class: "range" }, input, output);
  }

  function switchInput(id, label, checked, apply) {
    const input = make("input", { type: "checkbox", id, checked: Boolean(checked) });
    input.addEventListener("change", () => apply(input.checked));
    return make("label", { class: "switch", for: id }, input, label);
  }

  function sizeInput(id, value, apply, label) {
    const input = make("input", { type: "text", class: "input mono", id, value, placeholder: "auto", spellcheck: "false", "aria-label": label });
    input.addEventListener("change", () => {
      const typed = input.value.trim();
      if (typed === "") apply("");
      else if (Core.isSize(typed)) apply(typed);
      else { input.value = value; say("Sizes are a number with a unit, such as 320px or 50%, or the word auto.", true); }
    });
    return input;
  }

  function group(name, title, iconName, children) {
    const details = make("details", { class: "group", open: state.openGroups.has(name) },
      make("summary", null, icon(iconName), make("span", { text: title }), (() => { const chevron = icon("ChevronRight"); chevron.classList.add("chevron"); return chevron; })()),
      make("div", { class: "group-body" }, children));
    details.addEventListener("toggle", () => { if (details.open) state.openGroups.add(name); else state.openGroups.delete(name); });
    return details;
  }

  function toHex(colour) {
    const read = Core.readColour(colour);
    return read ? read.hex : null;
  }

  // ---------------------------------------------------------------- the inspector's sections

  /** Sets one style on a part and records the edit. Every value comes from a builder or a fixed list. */
  function edit(part, property, value, what) {
    Core.setPartStyle(part, property, value);
    touched(what + " of " + describe(part));
  }

  function textGroup(part, computed, key) {
    const tag = part.localName.toLowerCase();
    const size = parseFloat(computed.fontSize) || 16;
    const family = computed.fontFamily.split(",")[0].replace(/["']/g, "").trim();
    const children = [];
    if (part.children.length === 0 && !["img", "svg", "input", "br", "hr"].includes(tag)) {
      const content = make("textarea", { class: "textarea", id: key + "-content", rows: "3", "aria-label": "Text" });
      content.value = part.textContent;
      content.addEventListener("input", () => { part.textContent = content.value; touched("Edited text in " + describe(part)); });
      children.push(make("div", { class: "row stack" }, content));
    }
    children.push(
      row("Typeface", key + "-family", selectInput(key + "-family", [...new Set([family, ...Object.keys(Core.FONTS)])], family, (name) => {
        if (!Core.ensureFont(liveDocument(), name)) return;
        edit(part, "font-family", Core.fontStack(name), "Changed typeface");
        for (const delay of [600, 1800]) setTimeout(() => { fitFrame(); refreshMarks(); }, delay);
      })),
      row("Weight", key + "-weight", selectInput(key + "-weight", [300, 400, 500, 600, 700, 800, 900], computed.fontWeight,
        (value) => edit(part, "font-weight", String(Core.clampNumber(value, 100, 900, 400)), "Changed weight"))),
      row("Size", key + "-size", numberInput(key + "-size", rounded(size, 1), { min: 6, max: 400, unit: "px" },
        (value) => edit(part, "font-size", value + "px", "Changed text size"))),
      row("Line height", key + "-leading", numberInput(key + "-leading", computed.lineHeight === "normal" ? 1.4 : rounded(parseFloat(computed.lineHeight) / size, 2),
        { min: 0.7, max: 3, step: 0.05 }, (value) => edit(part, "line-height", String(value), "Changed line height"))),
      row("Spacing", key + "-tracking", numberInput(key + "-tracking", computed.letterSpacing === "normal" ? 0 : rounded(parseFloat(computed.letterSpacing) / size, 3),
        { min: -0.2, max: 1, step: 0.005, unit: "em" }, (value) => edit(part, "letter-spacing", value + "em", "Changed letter spacing"))),
      row("Align", key + "-align", segmented("Text alignment", [
        { value: "left", icon: "AlignLeft", label: "Left" }, { value: "center", icon: "AlignCenter", label: "Centre" },
        { value: "right", icon: "AlignRight", label: "Right" }, { value: "justify", icon: "AlignJustify", label: "Justified" },
      ], computed.textAlign === "start" ? "left" : computed.textAlign, (value) => { edit(part, "text-align", value, "Changed alignment"); renderPanel(); }, true)),
      row("Case", key + "-case", selectInput(key + "-case", [["none", "As typed"], ["uppercase", "Capitals"], ["lowercase", "Lower case"], ["capitalize", "First letters"]],
        computed.textTransform, (value) => edit(part, "text-transform", value, "Changed case"))),
      row("Colour", key + "-colour", colourInput(key + "-colour", toHex(computed.color) || "#000000", (value) => edit(part, "color", value, "Changed text colour"), "Text colour")),
      make("div", { class: "two" },
        switchInput(key + "-italic", "Italic", computed.fontStyle === "italic", (on) => edit(part, "font-style", on ? "italic" : "normal", "Changed style")),
        switchInput(key + "-underline", "Underline", computed.textDecorationLine.includes("underline"), (on) => edit(part, "text-decoration-line", on ? "underline" : "none", "Changed underline")))
    );
    return group("text", "Text", "Type", children);
  }

  function fillGroup(part, computed, key, title) {
    const tag = part.localName.toLowerCase();
    const label = title ? "the page" : describe(part);
    const inline = part.style.backgroundImage || "";
    const gradient = Core.readGradient(inline);
    const ground = toHex(computed.backgroundColor);
    const kind = gradient ? gradient.kind : /url\(/.test(inline) ? "image" : ground ? "solid" : "none";
    const draft = {
      angle: gradient ? gradient.angle : 135,
      stops: gradient && gradient.stops.length >= 2 ? gradient.stops.slice(0, 3) : [ground || "#ffffff", toHex(computed.color) || "#000000"],
    };
    const set = (property, value, what) => { Core.setPartStyle(part, property, value); touched(what + " of " + label); };
    const writeGradient = (which) => set("background-image", Core.gradientCss(which, draft.angle, draft.stops), "Changed gradient");
    const children = [];

    if (tag === "img" || tag === "svg") {
      children.push(imageButton(key + "-swap", "Swap this image", part));
    }
    children.push(make("div", { class: "row stack" }, segmented("Background", [
      { value: "none", label: "None" }, { value: "solid", label: "Solid" }, { value: "linear", label: "Linear" },
      { value: "radial", label: "Radial" }, { value: "image", label: "Image" },
    ], kind, (picked) => {
      if (picked === "none") { Core.setPartStyle(part, "background-image", "none"); set("background-color", "transparent", "Removed background"); }
      else if (picked === "solid") { Core.setPartStyle(part, "background-image", "none"); set("background-color", ground || "#ffffff", "Changed background"); }
      else if (picked === "linear" || picked === "radial") writeGradient(picked);
      else state.fillImage = key;
      if (picked !== "image") state.fillImage = null;
      renderPanel();
    }, true)));

    const showImage = kind === "image" || state.fillImage === key;
    if (kind === "solid" && !showImage) {
      children.push(row("Colour", key + "-ground", colourInput(key + "-ground", ground, (value) => set("background-color", value, "Changed background"), "Background colour")));
    }
    if ((kind === "linear" || kind === "radial") && !showImage) {
      if (kind === "linear") {
        children.push(row("Angle", key + "-angle", rangeInput(key + "-angle", Math.round(draft.angle), { min: 0, max: 360, unit: "°" }, (value) => { draft.angle = value; writeGradient(kind); })));
      }
      draft.stops.forEach((stop, index) => {
        children.push(row(index === 0 ? "From" : index === draft.stops.length - 1 ? "To" : "Through", key + "-stop-" + index,
          colourInput(key + "-stop-" + index, stop, (value) => { draft.stops[index] = value; writeGradient(kind); }, "Gradient colour " + (index + 1))));
      });
      children.push(switchInput(key + "-third", "Three colours", draft.stops.length === 3, (on) => {
        draft.stops = on ? [draft.stops[0], Core.oklchToHex({ ...Core.hexToOklch(draft.stops[0]), h: (Core.hexToOklch(draft.stops[0]).h + 40) % 360 }), draft.stops[1]] : [draft.stops[0], draft.stops[draft.stops.length - 1]];
        writeGradient(kind);
        renderPanel();
      }));
    }
    if (showImage && tag !== "img" && tag !== "svg") {
      children.push(
        imageButton(key + "-image", kind === "image" ? "Choose another image" : "Choose an image", part),
        row("Fit", key + "-fit", selectInput(key + "-fit", [["cover", "Fill the part"], ["contain", "Show all of it"], ["auto", "Tile"]],
          computed.backgroundRepeat === "repeat" && computed.backgroundSize === "auto" ? "auto" : computed.backgroundSize === "contain" ? "contain" : "cover", (value) => {
            Core.setPartStyle(part, "background-repeat", value === "auto" ? "repeat" : "no-repeat");
            set("background-size", value, "Changed image fit");
          })),
        row("Position", key + "-position", selectInput(key + "-position", [["center", "Centre"], ["top", "Top"], ["bottom", "Bottom"], ["left", "Left"], ["right", "Right"]],
          "center", (value) => set("background-position", value, "Changed image position")))
      );
    }
    children.push(
      row("Opacity", key + "-opacity", rangeInput(key + "-opacity", Math.round(parseFloat(computed.opacity) * 100), { min: 0, max: 100, unit: "%" },
        (value) => set("opacity", String(value / 100), "Changed opacity"))),
      row("Blend", key + "-blend", selectInput(key + "-blend", ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "difference", "exclusion", "luminosity"],
        computed.mixBlendMode, (value) => set("mix-blend-mode", value, "Changed blend mode")))
    );
    if (!title) children.push(button("Randomise this fill", { icon: "Dices", block: true, onclick: () => randomiseFill(part) }));
    return group(title ? "page-fill" : "fill", title || "Fill", "PaintBucket", children);
  }

  function imageButton(id, label, part) {
    const picker = make("input", { type: "file", id, accept: "image/png,image/jpeg,image/webp,image/gif", "aria-label": label });
    picker.addEventListener("change", () => { if (picker.files[0]) placeImage(part, picker.files[0]); picker.value = ""; });
    return make("div", { class: "image-buttons" },
      make("span", { class: "button block file-button" }, icon("ImagePlus"), make("span", { text: label }), picker),
      Core.STOCK_PHOTOS.length ? button("Choose from the library", { icon: "Images", block: true, onclick: () => openLibrary(part) }) : null);
  }

  /** The picture library as a window over the editor: a search box and the pictures, the closest to this site first. */
  function openLibrary(part) {
    const picks = state.site && state.site.brief && state.site.brief.picks ? state.site.brief.picks : null;
    const shows = picks && Array.isArray(picks.shows) ? picks.shows : [];
    const search = make("input", { type: "search", id: "library-search", placeholder: "Search: bread, pipes, garden", "aria-label": "Search the picture library" });
    const count = make("p", { class: "hint", role: "status" });
    const grid = make("div", { class: "library-grid" });
    const dialog = make("dialog", { class: "library", "aria-label": "Choose a picture from the library" },
      make("div", { class: "library-head" }, make("strong", { text: "Picture library" }), button("Close", { icon: "X", iconOnly: true, kind: "quiet", onclick: () => shut() })),
      search, count, grid);
    // The window is taken off the page as soon as it is shut, whichever way it was shut.
    const shut = () => { if (dialog.open) dialog.close(); dialog.remove(); };
    let shown = 24;
    const draw = () => {
      const found = Core.searchPictures(search.value, shows);
      const typed = search.value.trim() !== "";
      count.textContent = !found.length ? "Nothing matches. Try a plainer word."
        : typed ? plural(found.length, "picture") + (found.length === 1 ? " matches." : " match.")
        : plural(found.length, "picture") + (shows.length ? ", the closest to this site first." : ".");
      grid.replaceChildren(...found.slice(0, shown).map((photo) =>
        make("button", { type: "button", class: "library-pick", title: photo.subject, onclick: () => { shut(); placeSource(part, photo.file, photo); } },
          make("img", { src: photo.file, alt: "", loading: "lazy", width: String(photo.width), height: String(photo.height) }), make("span", { text: photo.subject }))));
      if (found.length > shown) grid.append(button("Show more", { block: true, onclick: () => { shown += 24; draw(); } }));
    };
    search.addEventListener("input", () => { shown = 24; draw(); });
    dialog.addEventListener("close", () => dialog.remove());
    document.body.append(dialog);
    dialog.showModal();
    draw();
    search.focus();
  }

  function layoutGroup(part, computed, key) {
    const sides = ["top", "right", "bottom", "left"];
    const four = (property, minimum, what) => make("div", { class: "four" }, sides.map((side) =>
      make("label", null, side[0].toUpperCase() + side.slice(1),
        numberInput(key + "-" + property + "-" + side, Math.round(parseFloat(computed[property + side[0].toUpperCase() + side.slice(1)]) || 0),
          { min: minimum, max: 600, label: property + " " + side }, (value) => edit(part, property + "-" + side, value + "px", what)))));
    const inlineSize = (property) => part.style.getPropertyValue(property) || "";
    const children = [
      make("div", { class: "row stack" }, make("span", { class: "row-label", text: "Padding" }), four("padding", 0, "Changed padding")),
      make("div", { class: "row stack" }, make("span", { class: "row-label", text: "Space outside" }), four("margin", -300, "Changed spacing")),
      row("Width", key + "-width", sizeInput(key + "-width", inlineSize("width"), (value) => edit(part, "width", value, "Changed width"), "Width")),
      row("Widest", key + "-max", sizeInput(key + "-max", inlineSize("max-width"), (value) => edit(part, "max-width", value, "Changed widest width"), "Widest width")),
      row("Height", key + "-height", sizeInput(key + "-height", inlineSize("height"), (value) => edit(part, "height", value, "Changed height"), "Height")),
    ];
    if (/flex|grid/.test(computed.display)) {
      const places = [["normal", "As set"], ["flex-start", "Start"], ["center", "Centre"], ["flex-end", "End"], ["space-between", "Spread out"], ["space-around", "Spread with edges"]];
      children.push(
        row("Gap", key + "-gap", numberInput(key + "-gap", Math.round(parseFloat(computed.rowGap) || 0), { min: 0, max: 400, unit: "px" }, (value) => edit(part, "gap", value + "px", "Changed gap"))),
        row("Along", key + "-justify", selectInput(key + "-justify", places, computed.justifyContent, (value) => edit(part, "justify-content", value, "Changed arrangement"))),
        row("Across", key + "-items", selectInput(key + "-items", [["normal", "As set"], ["flex-start", "Start"], ["center", "Centre"], ["flex-end", "End"], ["stretch", "Stretch"]],
          computed.alignItems, (value) => edit(part, "align-items", value, "Changed arrangement")))
      );
    }
    return group("layout", "Layout", "LayoutGrid", children);
  }

  function effectsGroup(part, computed, key) {
    const shadow = Core.readShadow(part.style.boxShadow) || { x: 0, y: 8, blur: 24, spread: 0, colour: "#000000", alpha: 25 };
    const shadowOn = Boolean(Core.readShadow(part.style.boxShadow));
    const writeShadow = () => edit(part, "box-shadow", Core.shadowCss(shadow), "Changed shadow");
    const filters = Core.readFunctions(part.style.filter);
    const writeFilter = () => edit(part, "filter", Core.composeFunctions(Core.FILTERS, filters) || "none", "Changed filter");
    const filterNames = { blur: "Blur", brightness: "Brightness", contrast: "Contrast", saturate: "Saturation", "hue-rotate": "Hue", grayscale: "Greyscale", sepia: "Sepia", invert: "Invert" };
    const children = [
      row("Border", key + "-border", numberInput(key + "-border", Math.round(parseFloat(computed.borderTopWidth) || 0), { min: 0, max: 40, unit: "px" }, (value) => {
        if (computed.borderTopStyle === "none") Core.setPartStyle(part, "border-style", "solid");
        edit(part, "border-width", value + "px", "Changed border");
      }), selectInput(key + "-border-style", [["none", "None"], ["solid", "Solid"], ["dashed", "Dashed"], ["dotted", "Dotted"], ["double", "Double"]],
        computed.borderTopStyle, (value) => edit(part, "border-style", value, "Changed border"), "Border style")),
      row("Border colour", key + "-border-colour", colourInput(key + "-border-colour", toHex(computed.borderTopColor) || "#000000", (value) => edit(part, "border-color", value, "Changed border"), "Border colour")),
      row("Corners", key + "-radius", numberInput(key + "-radius", Math.round(parseFloat(computed.borderTopLeftRadius) || 0), { min: 0, max: 400, unit: "px" },
        (value) => edit(part, "border-radius", value + "px", "Changed corners"))),
      switchInput(key + "-shadow", "Shadow", shadowOn, (on) => { if (on) writeShadow(); else edit(part, "box-shadow", "none", "Removed shadow"); renderPanel(); }),
    ];
    if (shadowOn) {
      children.push(
        make("div", { class: "four" }, [["x", "Across", -200, 200], ["y", "Down", -200, 200], ["blur", "Blur", 0, 400], ["spread", "Spread", -100, 200]].map(([name, text, minimum, maximum]) =>
          make("label", null, text, numberInput(key + "-shadow-" + name, shadow[name], { min: minimum, max: maximum, label: "Shadow " + text.toLowerCase() }, (value) => { shadow[name] = value; writeShadow(); })))),
        row("Shadow colour", key + "-shadow-colour", colourInput(key + "-shadow-colour", shadow.colour, (value) => { shadow.colour = value; writeShadow(); }, "Shadow colour")),
        row("Strength", key + "-shadow-alpha", rangeInput(key + "-shadow-alpha", shadow.alpha, { min: 0, max: 100, unit: "%" }, (value) => { shadow.alpha = value; writeShadow(); }))
      );
    }
    for (const [name, unit, rest, minimum, maximum] of Core.FILTERS) {
      children.push(row(filterNames[name], key + "-filter-" + name, rangeInput(key + "-filter-" + name, name in filters ? filters[name] : rest,
        { min: minimum, max: maximum, unit: unit === "deg" ? "°" : unit }, (value) => { filters[name] = value; writeFilter(); })));
    }
    children.push(row("Blur behind", key + "-backdrop", numberInput(key + "-backdrop", Core.readFunctions(part.style.backdropFilter).blur || 0, { min: 0, max: 60, unit: "px" },
      (value) => edit(part, "backdrop-filter", value ? "blur(" + value + "px)" : "none", "Changed blur behind"))));
    return group("effects", "Effects", "Sparkle", children);
  }

  function depthGroup(part, computed, key) {
    const values = Core.readFunctions(part.style.transform);
    const write = () => edit(part, "transform", Core.composeFunctions(Core.TRANSFORMS, values) || "none", "Changed 3D");
    const names = { perspective: "Perspective", rotateX: "Tip back", rotateY: "Turn", rotateZ: "Spin", translateZ: "Lift", scale: "Scale", skewX: "Slant" };
    const children = Core.TRANSFORMS.map(([name, unit, rest, minimum, maximum]) =>
      row(names[name], key + "-3d-" + name, rangeInput(key + "-3d-" + name, name in values ? values[name] : rest,
        { min: minimum, max: maximum, step: name === "scale" ? 0.05 : name === "perspective" ? 50 : 1, unit: unit === "deg" ? "°" : unit },
        (value) => { values[name] = value; write(); })));
    children.push(
      make("p", { class: "hint", text: "Tip and turn need some perspective to look deep. Around 800px is a good start." }),
      switchInput(key + "-3d-children", "Keep the parts inside it in 3D", computed.transformStyle === "preserve-3d",
        (on) => edit(part, "transform-style", on ? "preserve-3d" : "flat", "Changed 3D")),
      switchInput(key + "-3d-tilt", "Tilt when pointed at", part.hasAttribute("data-sn-tilt"), (on) => {
        if (on) part.setAttribute("data-sn-tilt", "");
        else part.removeAttribute("data-sn-tilt");
        touched((on ? "Added tilt to " : "Removed tilt from ") + describe(part));
        say(on ? "Tilt added. Press Preview to try it." : "Tilt removed.");
      })
    );
    return group("depth", "3D", "Box", children);
  }

  /** Controls for a picture made in the page: a new one, its surface, and the light across it. */
  function pictureGroup(part, key) {
    const svg = Core.findPicture(part);
    const picture = svg && Core.readPicture(svg);
    if (!picture) return null;
    // While an earlier version is loading, this panel still holds the drawing from the page
    // that is on its way out. A change made to that would save a version with nothing in it.
    const change = (name, value, what) => { if (svg.isConnected && Core.writePicture(svg, name, value)) touched(what); };
    const surfaces = [["water", "Water"], ["terrain", "Terrain"], ["cloth", "Cloth"], ["stone", "Stone"]];
    return group("picture", "Picture", "Image", [
      button("New picture", { icon: "Dices", block: true, onclick: () => change("seed", 1 + Math.floor(Math.random() * 9998), "Made a new picture") }),
      row("Surface", key + "-surface", selectInput(key + "-surface", picture.surface ? surfaces : [["", "As it was made"], ...surfaces], picture.surface,
        (value) => { if (value) change("surface", value, "Changed the surface of a picture"); }, "Surface")),
      row("Light from", key + "-azimuth", rangeInput(key + "-azimuth", Math.round(picture.azimuth), { min: 0, max: 360, unit: "\u00b0", label: "Direction the light comes from" },
        (value) => change("azimuth", value, "Moved the light across a picture"))),
      row("Light height", key + "-elevation", rangeInput(key + "-elevation", Math.round(picture.elevation), { min: 5, max: 85, unit: "\u00b0", label: "Height of the light" },
        (value) => change("elevation", value, "Moved the light across a picture"))),
      row("Depth", key + "-relief", rangeInput(key + "-relief", Math.round(picture.depth), { min: 1, max: 120, label: "Depth of the surface" },
        (value) => change("depth", value, "Changed the depth of a picture"))),
      make("p", { class: "hint", text: "A low light and more depth give harder shadows. To use a photograph instead, choose Swap this image under Fill." }),
      button("Reset picture", { icon: "RotateCcw", block: true, onclick: () => {
        if (!svg.isConnected || !Core.resetPicture(svg)) { say("This picture is as it was made."); return; }
        touched("Reset a picture");
        renderPanel();
      } }),
    ]);
  }

  function arrangeGroup(part, computed) {
    const act = (label, iconName, action) => button(label, { icon: iconName, small: true, onclick: action });
    const layer = (step) => {
      if (computed.position === "static") Core.setPartStyle(part, "position", "relative");
      edit(part, "z-index", String(Core.clampNumber((parseInt(computed.zIndex, 10) || 0) + step, -50, 999, 0)), step > 0 ? "Brought forward" : "Sent back");
      say("Order in front and behind only counts against neighbours inside the same part.");
    };
    return group("arrange", "Arrange", "Layers", [
      make("div", { class: "button-grid" },
        act("Move earlier", "ArrowUp", () => { if (Core.movePart(part, -1)) touched("Moved " + describe(part)); }),
        act("Move later", "ArrowDown", () => { if (Core.movePart(part, 1)) touched("Moved " + describe(part)); }),
        act("Bring forward", "BringToFront", () => layer(1)),
        act("Send back", "SendToBack", () => layer(-1)),
        act("Duplicate", "Copy", duplicateSelected),
        act("Delete", "Trash2", deleteSelected)),
      button("Reset this part", { icon: "RotateCcw", block: true, onclick: () => {
        Core.resetPart(part);
        touched("Reset " + describe(part));
        renderPanel();
      } }),
      make("p", { class: "hint", text: "Reset puts back the styles this part had before you changed them here. Text and images are not reset: use Undo." }),
    ]);
  }

  function duplicateSelected() {
    const part = selectedPart();
    if (!part || !state.site || state.mode !== "site" || state.preview) return;
    const counter = { next: state.site.nextPart };
    const copy = Core.duplicatePart(part, counter);
    state.site = { ...state.site, nextPart: counter.next };
    touched("Duplicated " + describe(part));
    select(copy.getAttribute("data-sn"));
  }

  function deleteSelected() {
    const part = selectedPart();
    if (!part || state.mode !== "site" || state.preview) return;
    const name = describe(part);
    part.remove();
    state.selected = null;
    touched("Deleted " + name);
    renderPanel();
    renderCrumbs();
    renderRail();
    tell("Deleted " + name + ". Undo brings it back.");
  }

  /** Gives a part a fill and a text colour from the site's own palette, picked so the text stays readable. */
  function randomiseFill(part) {
    const palette = Core.readPalette(liveDocument()).filter((entry) => entry.alpha >= 0.99);
    if (palette.length < 2) { say("This site keeps too few colours in one place to pick from.", true); return; }
    const ground = palette[Math.floor(Math.random() * palette.length)];
    const ink = palette.filter((entry) => entry.name !== ground.name).sort((first, second) => Core.contrast(second.hex, ground.hex) - Core.contrast(first.hex, ground.hex))[0];
    Core.setPartStyle(part, "background-image", "none");
    Core.setPartStyle(part, "background-color", "var(" + ground.name + ")");
    Core.setPartStyle(part, "color", "var(" + ink.name + ")");
    commitNow("Randomised fill of " + describe(part)).then(renderPanel);
  }

  // ---------------------------------------------------------------- images

  /** Shrinks a chosen picture so it stores and loads quickly. */
  async function prepareImage(file) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = make("canvas", { width: String(Math.round(bitmap.width * scale)), height: String(Math.round(bitmap.height * scale)) });
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", 0.85));
    return { blob, canvas };
  }

  async function placeImage(part, file) {
    let source = "";
    try {
      say("Preparing the image.");
      const { blob, canvas } = await prepareImage(file);
      if (capabilities.assets && blob) {
        const stored = await capabilities.assets.upload(blob);
        source = "/_blob/" + stored.id;
      } else {
        // Without uploads the picture is kept inside the page itself.
        source = canvas.toDataURL("image/webp", 0.85);
      }
    } catch (error) {
      say("That file could not be used as an image. Try a JPEG or a PNG.", true);
      return;
    }
    placeSource(part, source, null);
  }

  /** Puts a picture into a part: an upload, or one of the library's own, which comes with its size and what it shows. */
  function placeSource(part, source, photo) {
    if (!Core.isSafeImageSource(source)) { say("That image could not be placed.", true); return; }
    const tag = part.localName.toLowerCase();
    const name = tag === "body" ? "the page" : describe(part);
    // A picture made in the page is one box holding a drawing. A photograph takes the
    // drawing's place and fills the same box, so the picture keeps its position and its fade.
    const pictureBox = part.classList.contains("art") ? part
      : tag === "svg" && part.parentElement && part.parentElement.classList.contains("art") ? part.parentElement : null;
    const drawing = pictureBox ? pictureBox.querySelector(":scope > svg, :scope > img") : null;
    if (drawing) {
      let image = drawing;
      if (drawing.localName.toLowerCase() !== "img") {
        image = liveDocument().createElement("img");
        image.setAttribute("alt", "");
        // An empty id would leave a part that can never be selected, so it is only carried when there is one.
        if (drawing.getAttribute("data-sn")) image.setAttribute("data-sn", drawing.getAttribute("data-sn"));
        image.setAttribute("style", "display:block;width:100%;height:100%;object-fit:cover");
        drawing.replaceWith(image);
      }
      image.setAttribute("src", source);
    } else if (tag === "img") {
      part.setAttribute("src", source);
      if (photo) {
        part.setAttribute("width", String(photo.width));
        part.setAttribute("height", String(photo.height));
        part.setAttribute("alt", photo.subject);
      }
    } else if (tag === "svg") {
      const image = liveDocument().createElement("img");
      image.setAttribute("src", source);
      image.setAttribute("alt", part.getAttribute("aria-label") || "");
      if (part.getAttribute("data-sn")) image.setAttribute("data-sn", part.getAttribute("data-sn"));
      if (part.getAttribute("class")) image.setAttribute("class", part.getAttribute("class"));
      image.setAttribute("style", "display:block;width:" + Math.round(part.getBoundingClientRect().width) + "px;max-width:100%;height:auto");
      part.replaceWith(image);
    } else {
      Core.setPartStyle(part, "background-image", 'url("' + source + '")');
      Core.setPartStyle(part, "background-size", "cover");
      Core.setPartStyle(part, "background-repeat", "no-repeat");
      Core.setPartStyle(part, "background-position", "center");
    }
    // A photograph that has been replaced no longer needs its credit, and one that is left still does.
    Core.writeCredits(liveDocument());
    state.fillImage = null;
    say("Image placed.");
    touched("Placed an image in " + name);
    renderPanel();
    renderCrumbs();
    setTimeout(() => { fitFrame(); refreshMarks(); }, 300);
  }

  // ---------------------------------------------------------------- whole-page colour and type

  /** Whether the site in the editor was built the kit way. Its colours, faces and look are changed through the kit's own settings. */
  function onKitPage() {
    return Boolean(state.site && Core.kitOf(state.site.brief));
  }

  /**
   * Keeps the record of what a kit page was dealt in step with what Randomise just gave it, so the direction
   * shows the page as it now is, and the next site is dealt away from what this one really has.
   */
  function keepKit(changed) {
    const brief = state.site.brief;
    // The commit that follows saves the site with this record. Undo steps the page back and leaves the record as it is.
    state.site = { ...state.site, brief: { ...brief, picks: { ...brief.picks, kit: { ...brief.picks.kit, ...changed } } } };
  }

  /** A kit page's colours are all worked out from one accent hue, so a new hue is a whole new set that stays readable. */
  async function randomiseKitColours(doc) {
    const now = Number((Core.readRootDeclarations(doc).find((declaration) => declaration.name === "--hue") || {}).value);
    const others = window.SiteNotesKit.HUES.filter((hue) => hue !== now);
    const hue = others[Math.floor(Math.random() * others.length)];
    await flushEdit();
    if (!Core.writeRootDeclaration(doc, "--hue", String(hue))) { say("This page's accent could not be found, so its colours were left as they are.", true); return; }
    keepKit({ hue });
    await commitNow("Randomised colours");
    renderPanel();
    tell("New accent. Undo steps back to the last one.");
  }

  /** A kit page's three faces are one set, so a new set is dealt whole. */
  async function randomiseKitType(doc) {
    const now = frame.contentWindow.getComputedStyle(doc.querySelector("h1, h2") || doc.body).fontFamily.split(",")[0].replace(/["']/g, "").trim();
    const others = window.SiteNotesKit.SETS.filter((set) => set.display[0] !== now);
    const set = others[Math.floor(Math.random() * others.length)];
    await flushEdit();
    // The heading face is written first. If the page does not keep it where the kit put it, nothing else is changed and the owner is told.
    if (!Core.ensureFont(doc, set.display[0]) || !Core.writeRootDeclaration(doc, "--display", Core.fontStack(set.display[0]))) {
      say("This page's typefaces could not be found where the kit keeps them, so they were left as they are.", true);
      return;
    }
    for (const face of [set.body[0], set.label[0]]) Core.ensureFont(doc, face);
    Core.writeRootDeclaration(doc, "--display-weight", String(set.weight));
    Core.writeRootDeclaration(doc, "--display-scale", String(set.scale));
    Core.writeRootDeclaration(doc, "--sans", Core.fontStack(set.body[0]));
    Core.writeRootDeclaration(doc, "--mono", Core.fontStack(set.label[0]));
    keepKit({ typeSet: set.name });
    await commitNow("Randomised type");
    renderPanel();
    tell("Now set in " + set.display[0] + ", " + set.body[0] + " and " + set.label[0] + ".");
    for (const delay of [600, 1800]) setTimeout(() => { fitFrame(); refreshMarks(); }, delay);
  }

  /** Deals a kit page a new look: corners, cards, where headings sit, labels, type size, texture and where its panel sits, each changed from what it has. */
  async function randomiseKitLook() {
    const doc = liveDocument();
    const variants = window.SiteNotesKit.VARIANTS;
    await flushEdit();
    const dealt = {};
    // Where the panel sits is only a setting on a page that has one.
    for (const key of ["shape", "cards", "heads", "labels", "type", "texture"].concat(doc.querySelector(".stay") ? ["stay"] : [])) {
      const now = doc.body.getAttribute("data-" + key) || variants[key][0];
      // A panel was drawn for the space it was given: a column or a strip. It changes sides, and never shape.
      const column = ["left", "right"];
      const pool = key === "stay" ? variants.stay.filter((place) => column.includes(place) === column.includes(now)) : variants[key];
      const others = pool.filter((option) => option !== now);
      const next = others[Math.floor(Math.random() * others.length)];
      // The first of each is the stylesheet's own, and is written by leaving the attribute off.
      if (variants[key].indexOf(next) > 0) doc.body.setAttribute("data-" + key, next);
      else doc.body.removeAttribute("data-" + key);
      dealt[key] = next;
    }
    keepKit(dealt);
    await commitNow("Randomised look");
    renderPanel();
    tell("New look. Undo steps back to the last one.");
    for (const delay of [300, 1200]) setTimeout(() => { fitFrame(); refreshMarks(); }, delay);
  }

  /**
   * The page's colours as they are drawn, and a way to put its stylesheets back. A page can set its colours
   * again after its tokens, and then rewriting the tokens changes nothing on screen.
   */
  function colourCheck(doc, names) {
    const drawn = () => {
      const style = doc.defaultView.getComputedStyle(doc.documentElement);
      return names.map((name) => style.getPropertyValue(name).trim()).join("|");
    };
    const before = drawn();
    const sheets = [...doc.querySelectorAll("style")].map((sheet) => [sheet, sheet.textContent]);
    return {
      changed: () => drawn() !== before,
      undo: () => { for (const [sheet, text] of sheets) sheet.textContent = text; Core.refreshGrounds(doc); },
    };
  }

  const COLOURS_SET_LATER = "This page sets its colours again after its colour tokens, so new colours would not show. Nothing was changed.";

  async function randomiseColours() {
    const doc = liveDocument();
    if (onKitPage()) return randomiseKitColours(doc);
    await flushEdit();
    const tokens = colourCheck(doc, ["--color-paper", "--color-ink", "--color-accent"]);
    const dealt = Core.recolourPage(doc, Math.random);
    if (dealt && !tokens.changed()) { tokens.undo(); say(COLOURS_SET_LATER, true); return; }
    if (dealt) {
      await commitNow("Randomised colours: " + dealt);
      renderPanel();
      tell("New colours: " + dealt + ". Undo steps back to the last set.");
      return;
    }
    const palette = Core.readPalette(doc);
    if (!palette.length) { say("This site does not keep its colours in one place, so there is nothing to randomise.", true); return; }
    const rolled = Core.randomisePalette(palette, Math.random);
    if (!rolled) { say("No new set kept the text readable. Press again for another.", true); return; }
    await flushEdit();
    const named = colourCheck(doc, palette.map((entry) => entry.name));
    // The grounds are worked out once, from the whole new set, and not after each colour.
    for (const entry of palette) Core.writeRootDeclaration(doc, entry.name, Core.writeColour(rolled.get(entry.name), entry.alpha), true);
    Core.refreshGrounds(doc);
    if (!named.changed()) { named.undo(); say(COLOURS_SET_LATER, true); return; }
    await commitNow("Randomised colours");
    renderPanel();
    tell("New colours. Undo steps back to the last set.");
  }

  /** Works out which of the site's type settings is the headline face and which is the reading face. */
  function typeRoles(doc) {
    const tokens = Core.readFontTokens(doc);
    const first = (element) => (element ? frame.contentWindow.getComputedStyle(element).fontFamily.split(",")[0].replace(/["']/g, "").trim() : "");
    const holds = (name) => tokens.find((token) => name && token.value.includes(name));
    const body = holds(first(doc.body));
    const headline = holds(first(doc.querySelector("h1, h2")));
    // When the headline is set in the reading face, the site's other face is the one to change.
    const display = headline && body && headline.name !== body.name ? headline : tokens.find((token) => !body || token.name !== body.name);
    return { tokens, display, body };
  }

  function setTypeToken(doc, token, name) {
    if (!Core.ensureFont(doc, name)) return false;
    return Core.writeRootDeclaration(doc, token.name, Core.fontStack(name));
  }

  async function randomiseType() {
    const doc = liveDocument();
    if (onKitPage()) return randomiseKitType(doc);
    const roles = typeRoles(doc);
    const [display, body] = Core.TYPE_PAIRINGS[Math.floor(Math.random() * Core.TYPE_PAIRINGS.length)];
    await flushEdit();
    if (roles.display && roles.body && roles.display.name !== roles.body.name) {
      setTypeToken(doc, roles.display, display);
      setTypeToken(doc, roles.body, body);
    } else {
      // The site keeps no separate settings for its faces, so they are set on the page and its headings.
      Core.ensureFont(doc, display);
      Core.ensureFont(doc, body);
      Core.setPartStyle(doc.body, "font-family", Core.fontStack(body));
      for (const heading of doc.querySelectorAll("h1, h2, h3")) Core.setPartStyle(heading, "font-family", Core.fontStack(display));
    }
    await commitNow("Randomised type");
    renderPanel();
    tell("Now set in " + display + " with " + body + ".");
    for (const delay of [600, 1800]) setTimeout(() => { fitFrame(); refreshMarks(); }, delay);
  }

  // ---------------------------------------------------------------- the right panel

  function designTab() {
    const part = selectedPart();
    if (!part) {
      return [make("div", { class: "panel-empty" }, make("span", { class: "glyph" }, icon("MousePointerClick")), make("strong", { text: "Nothing selected" }),
        make("span", { text: "Click any part of the site, or pick it from Layers, to change its text, colour, layout, effects and depth." }))];
    }
    const computed = frame.contentWindow.getComputedStyle(part);
    const key = "part";
    return [
      make("div", { class: "selected-head" }, make("span", { class: "tag", text: describe(part) }),
        make("span", { class: "hint", text: Math.round(part.getBoundingClientRect().width) + " by " + Math.round(part.getBoundingClientRect().height) })),
      pictureGroup(part, key),
      textGroup(part, computed, key),
      fillGroup(part, computed, key),
      layoutGroup(part, computed, key),
      effectsGroup(part, computed, key),
      depthGroup(part, computed, key),
      arrangeGroup(part, computed),
    ].filter(Boolean);
  }

  function notesTab() {
    const doc = liveDocument();
    const pending = pendingNotes();
    const part = selectedPart();
    const children = [];
    if (part) {
      const input = make("textarea", { class: "textarea", id: "note-input", rows: "3", placeholder: "Too cramped. Make this friendlier." });
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) { event.preventDefault(); pinNote(input.value); }
      });
      children.push(make("form", { class: "composer-note", onsubmit: (event) => { event.preventDefault(); pinNote(input.value); } },
        make("label", { for: "note-input", text: "Note for " + describe(part) }), input,
        make("div", { class: "card-actions" }, button("Pin note", { icon: "Pin", kind: "primary", small: true, submit: true }))));
    } else {
      children.push(make("p", { class: "hint", text: "Select a part of the site, then write what you want changed about it. Only that part is rewritten." }));
    }
    for (const note of pending) {
      const present = doc && findPart(doc, note.target);
      children.push(make("article", { class: "note-card" + (note.target === state.selected ? " is-selected" : "") },
        make("button", { type: "button", class: "note-number", text: String(note.number), disabled: !present, "aria-label": "Note " + note.number + ": select its part", onclick: () => select(note.target) }),
        make("p", { class: "note-text", text: note.text }),
        make("p", { class: "note-target", text: present ? note.label : note.label + ": not in this version" }),
        note.error ? make("p", { class: "note-error", role: "alert", text: note.error }) : null,
        make("div", null, button("Remove", { kind: "quiet", small: true, icon: "X", onclick: () => removeNote(note.id) }))));
    }
    if (pending.length) {
      children.push(button(Prompts.LABELS.send, { icon: "Send", kind: "primary", block: true, id: "send-notes", disabled: !capabilities.sample, onclick: sendNotes }));
    }
    if (capabilities.sampleKnown && !capabilities.sample) {
      children.push(make("p", { class: "hint is-alert", text: "Asking is not available in this view. Direct edits still work." }));
    }
    const done = state.site ? state.site.notes.filter((note) => note.status === "done").length : 0;
    if (done) children.push(make("p", { class: "hint", text: plural(done, "note") + " applied so far." }));
    return [make("div", { class: "notes-body" }, children)];
  }

  /**
   * Whether the hero's headline, sentence and action show on the first screen. It needs the
   * page laid out, so it is measured here, in the live page, and only at the desktop width.
   */
  function heroCheck(doc) {
    const name = "The headline, its sentence and its action show on the first screen";
    const head = doc.querySelector("h1");
    if (!head || state.width !== "desktop") return null;
    const section = head.closest("section, header") || head.parentElement;
    const action = section.querySelector("a[href], button");
    const sentence = section.querySelector(".lead") || section.querySelector("p");
    const lowest = Math.max(...[head, sentence, action].filter(Boolean).map((element) => element.getBoundingClientRect().bottom));
    return { name, ok: lowest <= 800, found: lowest <= 800 ? "" : "the lowest of them ends " + Math.round(lowest) + "px down, and the first screen is 800px" };
  }

  /** Every check on a page: the ones read from its markup, and the one measured in the live page. */
  function allChecks(doc) {
    const results = Core.checkPage(doc, state.site && state.site.brief ? state.site.brief.picks : null);
    const measured = heroCheck(doc);
    if (measured) results.unshift(measured);
    return results;
  }

  /** The results of the checks, as rows for the Page panel. */
  function checkRows(doc) {
    // The checks were written for pages built from a theme: their word counts and section counts would fail every
    // kit page for being what it was asked to be. Until there are checks for a kit page, none are run, and the panel says so.
    if (state.site && Core.kitOf(state.site.brief)) return [make("p", { class: "hint", text: "The checks do not cover a page built this way yet, so none were run. Judge it by eye for now." })];
    // A page designed the free way has no rules of the tool's to be held to. Only the safety cleaning ran on it.
    if (state.site && Core.freeOf(state.site.brief)) return [make("p", { class: "hint", text: "This page was designed from nothing, so there are no design checks to run on it. The safety cleaning ran. Judge the design by eye." })];
    const results = allChecks(doc);
    const failed = results.filter((result) => !result.ok);
    const line = (result) => make("div", { class: "check" + (result.ok ? "" : " is-failed") }, icon(result.ok ? "Check" : "X"),
      make("span", null, make("strong", { text: result.name }), result.ok ? null : make("small", { text: "Found: " + result.found })));
    return [
      make("p", { class: "hint" + (failed.length ? " is-alert" : ""), text: failed.length
        ? plural(failed.length, "check") + " of " + results.length + " failed. Pin a note on the part and send it, or change it by hand."
        : "All " + results.length + " checks pass." }),
      make("div", { class: "checks" }, [...failed, ...results.filter((result) => result.ok)].map(line)),
      make("p", { class: "hint", text: "These are the rules a machine can check. Whether a photograph is on its subject, or a figure is real, is yours to judge." }),
    ];
  }

  // ---------------------------------------------------------------- parts that sit on top of each other

  // What measuring a version found, against the version's id: the word "measuring" while it is being measured, then
  // the answer. Nothing is saved with the site: every kept change is a new version, and an old answer would be wrong for it.
  const overlapAnswers = new Map();
  let overlapRunning = false;
  let overlapWaiting = null;

  /**
   * Measures the version on show for parts that sit on top of each other, once for each version.
   * One page is measured at a time. A version asked for while another is being measured waits, and only the latest
   * asked for is kept waiting, since an older one is no longer on show. `tell` is for a site just built or opened:
   * the status line then says what was found, because the owner is not looking at the Page panel.
   */
  function lookForOverlaps(tell) {
    const site = state.site;
    if (!site || state.mode !== "site" || overlapAnswers.has(site.head)) return;
    const asked = { site, versionId: site.head, tell: Boolean(tell) };
    overlapAnswers.set(asked.versionId, "measuring");
    if (!overlapRunning) { measureVersion(asked); return; }
    if (overlapWaiting) overlapAnswers.delete(overlapWaiting.versionId);
    overlapWaiting = asked;
  }

  async function measureVersion(asked) {
    overlapRunning = true;
    // A version that cannot be read is answered as not checked, so the panel says so and does not ask again.
    let answer = { checked: false, late: false, found: [] };
    try {
      const html = await versionHtml(asked.site, asked.versionId);
      if (html !== null) answer = await Core.measureOverlaps(html);
    } catch (error) {
      // The answer stays as not checked.
    }
    overlapAnswers.set(asked.versionId, answer);
    // Only the answers of late are worth keeping. An older version is measured again if it is ever shown again.
    if (overlapAnswers.size > 40) overlapAnswers.delete(overlapAnswers.keys().next().value);
    overlapRunning = false;
    // The owner may have moved on while the page was measured. An answer for a version no longer on show is kept and not told.
    if (state.site && state.site.head === asked.versionId && state.mode === "site") {
      // Only these lines are drawn again. Drawing the whole panel would take the cursor out of a field being typed in.
      const lines = byId("overlap-lines");
      if (lines) lines.replaceChildren(...overlapRows());
      const count = answer.found.length;
      // A line that warns of something else, such as a page cut short, is left standing.
      if (asked.tell && count && !byId("status").classList.contains("is-alert")) {
        say(count === 1 ? "1 part sits on top of another. See Page." : count + " parts sit on top of others. See Page.", true);
      }
    }
    const next = overlapWaiting;
    overlapWaiting = null;
    if (next) measureVersion(next);
  }

  /** One finding as a sentence: what sits on what, and the window sizes it happens at. */
  function overlapLine(finding) {
    const quoted = (words) => '"' + words + '"';
    const sizes = finding.sizes.map(([width, height]) => width + " by " + height);
    const at = " at " + (sizes.length < 2 ? sizes.join("") : sizes.slice(0, -1).join(", ") + " and " + sizes[sizes.length - 1]) + ".";
    const over = finding.overPicture ? "a photograph" : finding.overWords ? quoted(finding.overWords) : "a part with no words of its own";
    const under = finding.underWords ? quoted(finding.underWords) : "a control with no words of its own";
    const capital = (text) => text[0].toUpperCase() + text.slice(1);
    // The measuring cannot tell which run of words ran into which, so both are named and neither is blamed.
    if (finding.kind === "words" || finding.kind === "meet") return capital(over) + " and " + under + " sit on top of each other" + at;
    if (finding.kind === "hidden") return capital(under) + " is hidden under " + over + at;
    return capital(over) + " sits on top of " + under + at;
  }

  /** Selects a part and brings it into view, for a finding's button. */
  function showPart(id) {
    select(id);
    const part = selectedPart();
    if (part) part.scrollIntoView({ behavior: asksForLessMotion() ? "auto" : "smooth", block: "center" });
  }

  /** The lines the Page panel shows about parts that sit on top of each other, for the version on show. */
  function overlapRows() {
    if (!state.site) return [];
    lookForOverlaps(false);
    const answer = overlapAnswers.get(state.site.head);
    if (!answer) return [];
    const warn = (text) => make("p", { class: "hint is-alert", text });
    if (answer === "measuring") return [make("p", { class: "hint", text: "Measuring the page at " + Core.MEASURE_SIZES.length + " sizes." })];
    if (!answer.checked) return [warn("The page could not be drawn to measure it, so parts that sit on top of each other were not looked for.")];
    const rows = answer.found.slice(0, 5).map((finding) => {
      const id = finding.over || finding.under;
      return make("p", { class: "hint is-alert" }, make("span", { text: overlapLine(finding) + " " }), id ? button("Show it", { small: true, onclick: () => showPart(id) }) : null);
    });
    if (answer.found.length > 5) rows.push(warn("And " + (answer.found.length - 5) + " more."));
    if (answer.found.length) rows.push(make("p", { class: "hint", text: "The editor shows the page at one width and at its full height, so a part can look clear here and still collide in a window of that size." }));
    if (answer.late) rows.push(warn("A typeface had not arrived when the page was measured. Words were measured in a stand-in face and may be wider or narrower than they will be."));
    return rows;
  }

  /**
   * How much is on the page, and what the owner should know about its faces and icons. The figures are for the
   * owner to judge a build's depth by. They are shown here and go into no request.
   */
  function depthGroup(doc) {
    const counts = Core.depthCounts(doc);
    if (!counts) return null;
    const figure = (label, value) => make("div", { class: "row" }, make("span", { class: "row-label", text: label }), make("span", { text: value.toLocaleString("en-GB") }));
    const rows = [figure("Elements", counts.elements), figure("Words", counts.words), figure("Drawings", counts.drawings), figure("Icons", counts.icons),
      figure("Photographs", counts.pictures), figure("Animations", counts.animations)];
    const warn = (text) => make("p", { class: "hint is-alert", text });
    const faces = Core.faceReport(doc, Prompts.AVOID_FACES);
    if (faces.unknown.length) rows.push(warn("Not on Google's list of faces, so " + (faces.unknown.length === 1 ? "it" : "they") + " may be showing as a system face: " + faces.unknown.join(", ") + ". Pick another under Type."));
    if (faces.overused.length) rows.push(warn("On your list of overused faces: " + faces.overused.join(", ") + ". Pick another under Type."));
    const report = state.site && state.site.report && typeof state.site.report === "object" ? state.site.report : {};
    const missing = Array.isArray(report.missingIcons) ? report.missingIcons.filter((name) => typeof name === "string") : [];
    if (missing.length) rows.push(warn("The page asked for " + plural(missing.length, "icon") + " the library does not have, so " + (missing.length === 1 ? "it was" : "they were") + " left out: " + missing.join(", ") + "."));
    if (report.iconsUnavailable) rows.push(warn("The icon library did not load when this page was built, so its icons were not drawn."));
    const scroll = report.scroll && typeof report.scroll === "object" ? report.scroll : {};
    const tied = Number(scroll.tied) || 0, loose = Number(scroll.loose) || 0;
    if (tied > 0) rows.push(make("p", { class: "hint", text: plural(tied, "rule") + " had lost " + (tied === 1 ? "its" : "their") + " link to scrolling. Opal tied " + (tied === 1 ? "it" : "them") + " again." }));
    if (loose > 0) rows.push(warn(plural(loose, "rule") + (loose === 1 ? " looks" : " look") + " set to follow scrolling but could not be tied safely, so " + (loose === 1 ? "it" : "they") + " may not move."));
    if (scroll.checked === false) rows.push(warn("Scroll links were not checked: this browser does not read them."));
    // The lines about parts on top of each other sit in a holder of their own, so they can be drawn again when the
    // measuring ends. The holder takes no place in the layout: its lines stand among the others.
    const overlaps = make("div", { id: "overlap-lines" }, overlapRows());
    overlaps.style.display = "contents";
    rows.push(overlaps);
    return group("page-depth", "What is on the page", "Layers", rows);
  }

  /**
   * The marks that tend to give a built page away as made by a machine, and a button that takes out the two
   * kinds plain code can: capitals on small type, and arrows on links. The owner decides. The change is an edit
   * like any other, so Undo and the earlier version both bring the page back.
   */
  function tellsGroup(doc) {
    const about = state.site ? [state.site.description, state.site.brief && state.site.brief.subject].filter((part) => typeof part === "string").join(" ") : "";
    const tells = Core.tellsOf(doc, about);
    if (!tells.length) return group("page-tells", "Tells", "ScanSearch", [make("p", { class: "hint", text: "None of the marks this looks for is on the page." })]);
    const rows = tells.map((tell) => make("div", { class: "row" }, make("span", { class: "row-label", title: "Hallmark gate " + tell.gate, text: tell.name + (tell.sure ? "" : " (not sure)") }),
      make("span", { text: tell.count.toLocaleString("en-GB") })));
    const canFix = tells.some((tell) => tell.fixable);
    return group("page-tells", "Tells", "ScanSearch", [
      make("p", { class: "hint", text: "Marks that tend to give a page away as made by a machine. Whether each belongs on this page is yours to judge." }),
      ...rows,
      canFix ? button("Take out the capitals and the arrows", { icon: "Eraser", block: true, disabled: state.preview ? "" : null, onclick: () => {
        const done = Core.takeOutTells(liveDocument());
        if (!done.rules && !done.arrows) return;
        touched("Took out the tells");
        renderPanel();
        say("Small type is out of capitals in " + plural(done.rules, "style rule") + ", and " + plural(done.arrows, "arrow") + " came off links. Undo brings the page back.");
      } }) : null,
      canFix ? make("p", { class: "hint", text: "This changes the open page only. On a site of several pages, open each page and press it there too." }) : null,
    ].filter(Boolean));
  }

  function pageTab() {
    const doc = liveDocument();
    const palette = Core.readPalette(doc);
    const roles = typeRoles(doc);
    const kitPage = Boolean(state.site && Core.kitOf(state.site.brief));
    const colours = palette.length
      ? [make("div", { class: "palette-strip", "aria-hidden": "true" }, palette.map((entry) => { const band = make("i"); band.style.background = entry.hex; return band; })),
        make("div", { class: "palette" }, palette.map((entry, index) =>
          make("div", { class: "row" }, make("span", { class: "row-label", title: entry.name, text: entry.name.replace(/^--/, "") }),
            colourInput("palette-" + index, entry.hex, (value) => {
              // A builder sometimes writes a palette colour straight into a drawing or a rule, and this control then
              // missed it. So before the colour changes, the places that hold it are tied to the palette, once.
              Core.tieToPalette(doc, entry.name);
              if (Core.writeRootDeclaration(doc, entry.name, Core.writeColour(value, entry.alpha))) touched("Changed colour " + entry.name.replace(/^--/, ""));
            }, entry.name.replace(/^--/, ""))))),
        button("Randomise colours", { icon: "Dices", block: true, kind: "primary", onclick: randomiseColours }),
        make("p", { class: "hint", text: kitPage
          ? "Each press gives a new accent, and every colour on the page is worked out from it, so the text stays readable. Change any colour above by hand."
          : "Each press gives a whole new set: a ground, an ink and one accent, chosen so the text stays readable. A light site stays light and a dark one stays dark." }),
        // A kit page's corners, cards, headings, labels, type size and texture are settings too, and can be dealt again.
        kitPage ? button("Randomise look", { icon: "Dices", block: true, onclick: randomiseKitLook }) : null,
        kitPage ? make("p", { class: "hint", text: "Each press changes the corners, the cards, where headings sit, the labels, the size of the type, the texture and which side the panel that stays on screen sits, all at once." }) : null]
      : [make("p", { class: "hint", text: "This site does not keep its colours in one place, so there is nothing to list. Change colours on each part in Design." })];

    const faces = Object.keys(Core.FONTS);
    const current = (token) => token.value.split(",")[0].replace(/["']/g, "").trim();
    const type = [];
    roles.tokens.forEach((token, index) => {
      const label = token.name.replace(/^--/, "");
      type.push(row(label, "type-" + index, selectInput("type-" + index, [...new Set([current(token), ...faces])], current(token), (name) => {
        if (setTypeToken(doc, token, name)) {
          touched("Changed the " + label + " typeface");
          for (const delay of [600, 1800]) setTimeout(() => { fitFrame(); refreshMarks(); }, delay);
        }
      })));
    });
    if (!roles.tokens.length) type.push(make("p", { class: "hint", text: "This site does not keep its typefaces in one place. Randomise still works, and each part has its own typeface in Design." }));
    type.push(button("Randomise type", { icon: "Dices", block: true, onclick: randomiseType }));
    // A kit page's three faces are a set chosen to sit together, so a press deals a whole new set.
    if (kitPage) type.push(make("p", { class: "hint", text: "Each press gives a whole new set of three typefaces chosen to sit together. Change one above by hand." }));

    return [
      group("page-checks", "Checks", "ListChecks", checkRows(doc)),
      depthGroup(doc),
      tellsGroup(doc),
      group("page-colours", "Colours", "Palette", colours),
      group("page-type", "Type", "Type", type),
      fillGroup(doc.body, frame.contentWindow.getComputedStyle(doc.body), "page", "Page background"),
    ];
  }

  function renderPanel() {
    const panel = byId("panel");
    if (view() !== "studio") { panel.replaceChildren(); return; }
    const tabs = [["design", "Design", "SlidersHorizontal"], ["notes", "Notes", "StickyNote"], ["page", "Page", "Palette"]];
    const count = pendingNotes().length;
    const strip = make("div", { class: "tabs", role: "tablist", "aria-label": "Inspector" }, tabs.map(([name, label, iconName]) =>
      make("button", { type: "button", class: "tab", role: "tab", id: "tab-" + name, "aria-selected": String(state.tab === name), onclick: () => { state.tab = name; renderPanel(); } },
        icon(iconName), make("span", { text: label }), name === "notes" && count ? make("span", { class: "count", text: String(count) }) : null)));
    let body;
    if (state.mode !== "site") {
      body = [make("div", { class: "panel-empty" }, make("span", { class: "spinner" }),
        make("strong", { text: state.mode === "sending" ? "Sending your notes" : "Building the site" }),
        make("span", { text: "Editing opens again when this finishes." }))];
    } else if (state.preview) {
      body = [make("div", { class: "panel-empty" }, make("span", { class: "glyph" }, icon("Eye")), make("strong", { text: "Preview" }),
        make("span", { text: "The site behaves as a visitor would see it. Editing is paused. Press Edit to carry on." }))];
    } else {
      body = state.tab === "notes" ? notesTab() : state.tab === "page" ? pageTab() : designTab();
    }
    const scrolled = panel.querySelector(".panel-body") ? panel.querySelector(".panel-body").scrollTop : 0;
    const bodyNode = make("div", { class: "panel-body", role: "tabpanel", "aria-labelledby": "tab-" + state.tab }, body);
    panel.replaceChildren(strip, bodyNode);
    bodyNode.scrollTop = scrolled;
  }

  // ---------------------------------------------------------------- notes

  function pinNote(text) {
    const part = selectedPart();
    const words = String(text || "").trim();
    if (part && state.site && !words) say("Write the note first.", true);
    if (!part || !words || !state.site) return;
    const number = state.site.noteCount + 1;
    const note = { id: Core.newId("n"), number, target: state.selected, label: describe(part), text: words, status: "pending", error: "", failed: false };
    state.site = { ...state.site, noteCount: number, notes: [...state.site.notes, note] };
    saveSoon();
    renderPanel();
    renderTopbar();
    renderRail();
    refreshMarks();
    tell("Note " + number + " pinned to " + note.label + ".");
  }

  function removeNote(id) {
    state.site = { ...state.site, notes: state.site.notes.filter((note) => note.id !== id) };
    saveSoon();
    renderPanel();
    renderTopbar();
    refreshMarks();
  }

  async function sendNotes() {
    if (state.mode !== "site" || !capabilities.sample) return;
    await setPreview(false);
    await flushEdit();
    const doc = liveDocument();
    const items = Core.groupNotes(doc, pendingNotes());
    if (!items.length) { say("None of the waiting notes point at a part of this version.", true); return; }
    const signal = (state.request = new AbortController()).signal;
    const batches = Core.batchItems(items, Core.NOTES_BATCH_CHARACTERS);
    const stylesheet = [...doc.querySelectorAll("style")].map((sheet) => sheet.textContent).join("\n").slice(0, 60000);
    const counter = { next: state.site.nextPart };
    const noteCount = items.reduce((total, item) => total + item.notes.length, 0);
    setMode("sending");
    say("Sending " + plural(noteCount, "note") + ". Replies usually take under a minute.");
    try {
      const ask = (prompt, abort) => capabilities.sample.json(prompt, tierOptions("notes", abort));
      const { changes, failures } = await Core.requestRewrites(batches, state.site.brief, stylesheet, ask, counter, signal);
      const reasons = new Map();
      for (const failure of failures) for (const note of failure.item.notes) reasons.set(note.id, failure.reason);
      state.site = {
        ...state.site,
        nextPart: counter.next,
        notes: state.site.notes.map((note) => reasons.has(note.id) ? { ...note, error: reasons.get(note.id), failed: true } : { ...note, error: "" }),
      };
      state.changes = changes;
      saveSoon();
      if (changes.length) {
        setMode("review");
        say(failures.length ? "Some rewrites could not be used. Those notes are still waiting, with the reason on each." : "Compare each part before and after.", failures.length > 0);
      } else {
        state.tab = "notes";
        setMode("site");
        say("No rewrite could be used. The reason is on each note.", true);
      }
    } catch (error) {
      if (signal.reason === WENT_HOME) return;
      setMode("site");
      const stopped = error && error.code === "cancelled";
      say(stopped ? "Stopped. The notes are still waiting." : messageFor(error), !stopped);
    }
  }

  /** One before-or-after view: the whole page in a frame, cropped and scaled to the changed part. */
  function cropView(html, target, width, title) {
    const holder = make("div", { class: "crop" });
    const shown = make("iframe", { sandbox: "allow-same-origin", scrolling: "no", title, tabindex: "-1" });
    shown.style.width = width + "px";
    shown.style.height = "600px";
    const fit = () => {
      let doc = null;
      try { doc = shown.contentDocument; } catch (error) { return; }
      const part = doc && doc.documentElement && findPart(doc, target);
      if (!part || !holder.clientWidth) return;
      shown.style.height = "10px";
      shown.style.height = Math.max(doc.documentElement.scrollHeight, 240) + "px";
      const rect = part.getBoundingClientRect();
      const border = 12;
      const scale = Math.min(1, holder.clientWidth / (rect.width + border * 2));
      shown.style.transform = "translate(" + -(rect.left - border) * scale + "px, " + -(rect.top - border) * scale + "px) scale(" + scale + ")";
      holder.style.height = Math.min((rect.height + border * 2) * scale, 560) + "px";
    };
    shown.addEventListener("load", fit);
    for (const delay of [500, 1800]) setTimeout(fit, delay);
    shown.srcdoc = html;
    holder.append(shown);
    return holder;
  }

  function renderReview() {
    const review = byId("review");
    if (state.mode !== "review") { review.replaceChildren(); return; }
    const base = snapshot();
    const width = state.frameWidth || 1000;
    const kept = () => state.changes.filter((change) => change.keep).length;
    const apply = button("Apply " + plural(kept(), "change"), { icon: "Check", kind: "primary", onclick: applyReview, disabled: kept() === 0 });
    const rows = state.changes.map((change, index) => {
      const after = new DOMParser().parseFromString(base, "text/html");
      const part = findPart(after, change.target);
      if (part) part.outerHTML = change.html;
      const keepId = "keep-" + index;
      const keep = make("input", { type: "checkbox", id: keepId, checked: change.keep });
      keep.addEventListener("change", () => {
        change.keep = keep.checked;
        apply.querySelector("span").textContent = "Apply " + plural(kept(), "change");
        apply.disabled = kept() === 0;
      });
      return make("div", { class: "review-row card" },
        make("div", { class: "review-notes" },
          change.notes.map((note) => make("article", { class: "note-card" },
            make("span", { class: "note-number", text: String(note.number) }),
            make("p", { class: "note-text", text: note.text }),
            make("p", { class: "note-target", text: change.label }))),
          change.summary ? make("p", { class: "review-summary", text: "What changed: " + change.summary }) : null,
          make("label", { class: "review-keep", for: keepId }, keep, "Keep this change")),
        make("div", { class: "review-side" }, make("h3", { text: "Before" }), cropView(base, change.target, width, "Before, " + change.label)),
        make("div", { class: "review-side is-after" }, make("h3", { text: "After" }), cropView(serialise(after), change.target, width, "After, " + change.label)));
    });
    review.replaceChildren(
      make("div", { class: "review-head" },
        make("h2", { text: "Before and after" }),
        make("p", { text: "Only the parts your notes pointed at were rewritten. Untick any change you do not want." }),
        button("Discard all", { onclick: discardReview }), apply),
      ...rows);
  }

  async function applyReview() {
    const doc = liveDocument();
    const done = new Set();
    for (const change of state.changes.filter((entry) => entry.keep)) {
      const part = findPart(doc, change.target);
      if (!part) continue;
      part.outerHTML = change.html;
      for (const note of change.notes) done.add(note.id);
    }
    // A rewritten part comes back as the model wrote it, so the frame's own marks are put back.
    Core.stampFrame(doc, state.site.brief && state.site.brief.picks);
    const notes = state.site.notes.map((note) => (done.has(note.id) ? { ...note, status: "done", error: "", failed: false } : note));
    // Finished notes are kept as a record, but only the most recent hundred.
    const finished = notes.filter((note) => note.status === "done").slice(-100);
    state.site = { ...state.site, notes: [...finished, ...notes.filter((note) => note.status !== "done")] };
    state.changes = [];
    state.selected = null;
    setMode("site");
    if (done.size) {
      await commitNow("Applied " + plural(done.size, "note"));
      tell("Applied " + plural(done.size, "note") + ". Undo steps back if you change your mind.");
    } else {
      say("Nothing was applied. The notes are still waiting.");
    }
    setTimeout(() => { fitFrame(); refreshMarks(); }, 400);
  }

  function discardReview() {
    state.changes = [];
    setMode("site");
    say("Discarded. The notes are still waiting.");
  }

  // ---------------------------------------------------------------- asking for a site

  function tierOptions(step, signal, extra) {
    const effort = Prompts.EFFORT[step];
    return { modelTier: Prompts.TIERS[step], cache: false, signal, ...(effort ? { effort } : {}), ...(extra || {}) };
  }

  /** One sheet of up to twelve photographs, each with its number in its corner, as one picture the model can be sent. */
  async function photographSheet(group, first) {
    const cell = 320;
    const canvas = document.createElement("canvas");
    canvas.width = cell * 4;
    canvas.height = cell * 3;
    const pen = canvas.getContext("2d");
    pen.fillStyle = "#777777";
    pen.fillRect(0, 0, canvas.width, canvas.height);
    pen.font = "bold 26px sans-serif";
    pen.textBaseline = "top";
    for (const [index, photo] of group.entries()) {
      const response = await fetch(photo.file);
      if (!response.ok) throw { code: "photograph_missing" };
      const picture = await createImageBitmap(await response.blob());
      const left = (index % 4) * cell;
      const top = Math.floor(index / 4) * cell;
      const scale = Math.min((cell - 8) / picture.width, (cell - 8) / picture.height);
      pen.drawImage(picture, left + (cell - picture.width * scale) / 2, top + (cell - picture.height * scale) / 2, picture.width * scale, picture.height * scale);
      // A photograph held open is several megabytes, and up to 80 are drawn for one design.
      picture.close();
      pen.fillStyle = "#000000";
      pen.fillRect(left + 4, top + 4, 60, 36);
      pen.fillStyle = "#ffffff";
      pen.fillText(String(first + index), left + 10, top + 9);
    }
    return new Promise((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject({ code: "sheet_not_made" })), "image/jpeg", 0.85));
  }

  /**
   * Looks at the photographs that match a business and says which could be its own. It never stops a design:
   * where pictures cannot be sent, or a request fails, the answer says so in `fell` and the design is offered
   * photographs by their tags. Only the owner pressing Stop ends it.
   */
  async function lookAtPhotographs(description, facts, candidates, signal) {
    const began = Date.now();
    // What a reply said where it could not be read, kept short for the record, so the cause can be seen next time.
    let unread = "";
    const fell = (why) => ({ looked: 0, passed: [], dropped: [], fell: why, ms: Date.now() - began, unread });
    try {
      const limits = await capabilities.sample.limits().catch(() => null);
      const sheets = limits && limits.images ? Math.min(Math.floor(Number(limits.images.maxCount)) || 0, 7) : 0;
      if (sheets < 1) return fell("This view cannot send pictures.");
      const per = sheets * Core.SIGHT_SHEET;
      const replies = [];
      for (let start = 0; start < candidates.length; start += per) {
        const group = candidates.slice(start, start + per);
        say("Looking at the library's photographs for this business, " + (start + 1) + " to " + (start + group.length) + " of " + candidates.length + ".");
        const pictures = [];
        for (let at = 0; at < group.length; at += Core.SIGHT_SHEET) pictures.push(await photographSheet(group.slice(at, at + Core.SIGHT_SHEET), start + at + 1));
        const reply = await capabilities.sample(Prompts.sightPrompt({ description, facts, from: start + 1, to: start + group.length, sheets: pictures.length }), tierOptions("sight", signal, { images: pictures }));
        const read = Core.readSight(reply && reply.text);
        if (!read) unread = String((reply && reply.text) || "").slice(0, 400);
        replies.push(read);
      }
      return { ...Core.settleSight(candidates, replies, per), ms: Date.now() - began, sheets, unread };
    } catch (error) {
      if (signal.aborted) throw { code: "cancelled" };
      if (error && typeof error.text === "string") unread = error.text.slice(0, 400);
      return fell("The photographs could not be looked at: " + (error && error.code ? String(error.code) : "an error in the page") + ".");
    }
  }

  /**
   * Decides the direction of a site before any of it is built. The tool deals three themes
   * that fit the description and differ from the owner's recent sites. One short request
   * picks among them and names what a visitor comes to do. The tool then draws the page's
   * structure, and a second request designs the page inside it.
   */
  async function askForBrief(description, refused, answered, typed) {
    if (!capabilities.sample || !description) return;
    // The box keeps what the owner typed. The answers to the questions are joined to it for the requests only,
    // so sending again after a stop or an error does not join them a second time.
    state.draft = { description: typed || description, brief: null };
    state.request = new AbortController();
    state.notice = null;
    setMode("asking");
    // A design from nothing deals no theme, and the waiting screen keeps this line, so it says only what is true of the way in use.
    say(usesFree() ? "Reading the description." : "Dealing a theme and reading the description.");
    try {
      const signal = state.request.signal;
      const recent = Core.recentPicks(state.sites);
      if (usesFree()) {
        await freeBrief(description, refused, answered, signal, recent);
        return;
      }
      // Asking again leaves out every theme already dealt for this description, so it is a new hand.
      const dealtBefore = refused && refused.picks && Array.isArray(refused.picks.dealt) ? refused.picks.dealt : [];
      const deal = Core.dealThemes(description, recent, Math.random, dealtBefore);
      if (!deal.dealt.length) throw { code: "invalid_json" };
      const read = await capabilities.sample.json(Prompts.readPrompt(description, deal, Core.PICTURE_TAGS), tierOptions("read", signal));
      if (!read || typeof read !== "object" || Array.isArray(read)) throw { code: "invalid_json" };
      // The trade's own things, words and marks, which the plan is held to and the built page is checked against.
      const sheet = Core.subjectSheet(read);
      // A description with fewer than four facts of its own would come out as any business's page. It is sent
      // back once, with the questions the read wrote for this subject. Dealing again never asks.
      if (Core.shouldAsk(read, answered, refused)) {
        // The questions belong to the description they were written for, and are dropped if it is changed.
        state.thin = { description, questions: sheet.ask, answers: sheet.ask.map(() => "") };
        state.request = null;
        setMode("start");
        say("Questions for you, under the description.");
        const first = byId("thin-0");
        if (first) first.focus();
        return;
      }
      const theme = (deal.dealt.find((entry) => entry.theme.slug === read.theme) || deal.dealt[0]).theme;
      const job = Core.JOBS.find((name) => String(read.job || "").toLowerCase().trim().startsWith(name)) || "";
      const material = Core.materialOf(read.material);
      // The kit way is no longer offered for a new site: every page it built was the one page. Its code stays
      // until the free way has been judged on real builds, so sites built with it still open and edit.
      if (usesKit() && state.kitWay) {
        // The kit way. The tool deals the look, and offers three forms and three type sets that recent sites did
        // not have. One request then says what this page is built round and plans its beats in that form's order.
        const picks = {
          kit: window.SiteNotesKit.deal(job, recent, Math.random), job, material, lean: false,
          sheet: { kind: sheet.kind, artefacts: sheet.artefacts, words: sheet.words, marks: sheet.marks },
          shows: (Array.isArray(read.shows) ? read.shows : []).filter((tag) => typeof tag === "string").slice(0, 12),
        };
        const photos = Core.shortlistPictures(picks.shows, material, recent.flatMap((pick) => (Array.isArray(pick.photos) ? pick.photos : [])), Math.random);
        picks.offered = photos.map((photo) => photo.file);
        say("Working out what this page is built round. This usually takes about a minute.");
        const plan = await capabilities.sample.json(Prompts.ideaPrompt({ description, read: { ...read, job, material }, picks, photos, recent }), tierOptions("plan", signal));
        if (!plan || typeof plan !== "object" || Array.isArray(plan) || !Array.isArray(plan.sections) || !plan.sections.length) throw { code: "invalid_json" };
        // A plan that names nothing to build the page round would be built as a page with no centre, so it is refused like any other bad reply.
        if (!plan.centrepiece || typeof plan.centrepiece.what !== "string" || !plan.centrepiece.what.trim()) throw { code: "invalid_json" };
        state.draft = { description, brief: Core.settleKitPlan(plan, read, picks) };
        state.thin = null;
        setMode("brief");
        say("Read the direction. Build from it, or deal again.");
        return;
      }
      const drawn = Core.drawPlan(material, job, theme, recent, Math.random);
      // The demonstration answers with one canned page, whose hero is a Stage with a visual of its own.
      // Dealt any other form, its parts would be asked for under the wrong numbers.
      if (Core.DEMONSTRATION) drawn.hero = "Stage";
      const shape = Core.findShape(drawn.shape);
      if (!shape) throw { code: "invalid_json" };
      const picks = {
        ...drawn, job, material, genre: deal.genre, theme: theme.slug, themeName: theme.name,
        sheet: { kind: sheet.kind, artefacts: sheet.artefacts, words: sheet.words, marks: sheet.marks },
        axes: theme.paper.band + "/" + theme.display.class + "/" + theme.accent.band,
        dealt: [...dealtBefore, ...deal.dealt.map((entry) => entry.theme.slug)],
        // The headline face and how much the page moves are dealt with the theme, so two
        // sites in one theme still differ in both.
        face: Core.dealFace(theme, recent, Math.random), motion: Core.motionLevel(theme, material),
        // The colours are dealt apart from the theme, so a theme is not always seen in the same ones.
        // A subject that names its own colours is given the colourway nearest to them.
        colourway: Core.dealColourway(theme, recent, Math.random, sheet.colours),
        // The size of the type and the pattern on the grounds are dealt too, each differing from the last site's.
        scale: Core.dealScale(theme, recent, Math.random), detail: Core.dealDetail(theme, recent, Math.random),
        // What this business's own pictures would show, as tags the library knows. The editor's picture picker uses them too.
        shows: (Array.isArray(read.shows) ? read.shows : []).filter((tag) => typeof tag === "string").slice(0, 12),
      };
      // The subject's own colour stands in for the colourway's accent, where the theme can carry it.
      picks.accent = Core.ownAccent(theme, picks.colourway, sheet.colours);
      // Built to the word diet and checked against it. The demonstration's canned page was written before it.
      picks.lean = !Core.DEMONSTRATION;
      // How the whole page is put together: from the owner's words, then from what a visitor comes to do.
      // The demonstration's one canned page is a stack, whatever its job would suit.
      picks.frame = Core.DEMONSTRATION ? "stack" : Core.chooseFrame(read, job, recent);
      // The living ground behind the first screen: the one used longest ago that suits this page's hero and frame.
      if (!Core.DEMONSTRATION) picks.shader = Core.dealShader(recent, Math.random, picks);
      // A second strong colour of another family, worked out from the colours just dealt, and how the edge between
      // two grounds is cut. Each differs from the last site's.
      if (!Core.DEMONSTRATION) {
        const other = Core.dealSecond(Core.dealtTheme(picks).tokens, recent, Math.random, sheet.colours);
        picks.second = other.second;
        picks.turn = other.turn;
        picks.seam = Core.dealSeam(recent, Math.random);
      }
      // The plan is shown only the pictures that carry those tags, and is held to them.
      const photos = Core.shortlistPictures(picks.shows, material, recent.flatMap((pick) => (Array.isArray(pick.photos) ? pick.photos : [])), Math.random);
      picks.offered = photos.map((photo) => photo.file);
      const dealt = Core.dealtTheme(picks);
      // The grounds a section of this page can take, worked out from the colours it was dealt.
      picks.grounds = Core.offeredGrounds(dealt.tokens, picks);
      say("Designing the page in " + theme.name + ". This usually takes about a minute.");
      const plan = await capabilities.sample.json(
        Prompts.planPrompt({ description, read: { ...read, job, material }, theme: dealt, shape, picks, photos, recent }), tierOptions("plan", signal));
      if (!plan || typeof plan !== "object" || Array.isArray(plan) || !Array.isArray(plan.sections)) throw { code: "invalid_json" };
      state.draft = { description, brief: Core.settlePlan(plan, read, picks) };
      state.thin = null;
      setMode("brief");
      say("Read the direction. Build from it, or deal again.");
    } catch (error) {
      state.notice = error && error.code === "cancelled" ? null : messageFor(error);
      setMode("start");
      say(state.notice || "Stopped.", Boolean(state.notice));
    }
  }

  /**
   * Whether a new site is designed the free way: from nothing, for one business, with no theme, kit or guide.
   * The demonstration keeps the earlier way, because its canned replies are plans of that shape, and the owner
   * can ask for the earlier way by hand.
   */
  function usesFree() {
    return !Core.DEMONSTRATION && !state.earlierWay;
  }

  /**
   * The direction of a free page. One request sets down what the description says, and asks the owner about
   * what is missing when it says too little. A second designs the whole page in prose. Nothing is dealt: the
   * only things the design is given besides the description are the photographs on its subject and a line on
   * each recent site, the design just turned down among them, as things already taken.
   */
  async function freeBrief(description, refused, answered, signal, recent) {
    say("Reading the description.");
    const facts = await capabilities.sample.json(Prompts.factsPrompt(description, Core.PICTURE_TAGS), tierOptions("facts", signal));
    if (!facts || typeof facts !== "object" || Array.isArray(facts)) throw { code: "invalid_json" };
    if (Core.shouldAsk(facts, answered, refused)) {
      const questions = Core.subjectSheet(facts).ask;
      // The questions belong to the description they were written for, and are dropped if it is changed.
      state.thin = { description, questions, answers: questions.map(() => "") };
      state.request = null;
      setMode("start");
      say("Questions for you, under the description.");
      const first = byId("thin-0");
      if (first) first.focus();
      return;
    }
    const shows = (Array.isArray(facts.shows) ? facts.shows : []).filter((tag) => typeof tag === "string").slice(0, 12);
    // Another design of the same description keeps the choice of a showpiece, as it keeps the size and the arrangement.
    const showpiece = Core.showpieceFor(refused, state.showpiece);
    const recentFiles = recent.flatMap((pick) => (Array.isArray(pick.photos) ? pick.photos : []));
    const places = showpiece ? 36 : 24;
    // The photographs that match are looked at before the design is offered any, and only the ones that could be
    // this business's own are offered. Another design keeps what passed the first time and looks at nothing again.
    // Where the look could not be made, the design is offered photographs by their tags, as it was before.
    let sight = refused && Core.freeOf(refused) ? Core.sightOf(refused.picks) : null;
    let photos;
    if (sight) {
      photos = Core.picturesNamed(sight.passed, recentFiles).slice(0, places);
    } else {
      const matched = Core.shortlistPictures(shows, "", recentFiles, Math.random, Core.STOCK_PHOTOS.length);
      const candidates = matched.slice(0, Core.SIGHT_MOST);
      const looked = candidates.length ? await lookAtPhotographs(description, facts, candidates, signal) : null;
      const passes = looked && !looked.fell ? new Set(looked.passed) : null;
      photos = (passes ? candidates.filter((photo) => passes.has(photo.file)) : matched).slice(0, places);
      sight = looked ? { matched: matched.length, looked: looked.looked, passed: looked.passed, fell: looked.fell, ms: looked.ms } : null;
      if (looked) storeReady.then((store) => (store.saveLog ? store.saveLog("sight", { at: Date.now(), description: description.slice(0, 300), shows, matched: matched.length, ...looked }) : null)).catch(() => {});
    }
    // Asking for another design of the same description does not look at the same sites again: what was found the first time is kept.
    const before = refused && Core.freeOf(refused) ? refused.picks.research : null;
    const research = before && Array.isArray(before.sources) && before.sources.length ? before
      : state.noResearch ? Core.settleResearch({ skipped: "Research was switched off for this design." })
        : await runResearch(description, facts, signal);
    // A design made with no site looked at comes from the model's memory alone, and reads as the average site of
    // its kind. So when research fails, nothing is designed: the owner is told why, and chooses to try again or
    // to go on without it. A line on the direction screen was tried first, and was not noticed.
    if (!research.sources.length && !state.noResearch) {
      state.request = null;
      state.notice = research.skipped + " Nothing was designed. Try again, or turn off \"Read real sites first\" to go on without research.";
      setMode("start");
      say(state.notice, true);
      return;
    }
    const arrangement = Core.arrangementFor(refused, state.differentArrangement);
    // Another design of the same description keeps the size of the one turned down, as it keeps its arrangement.
    const pages = Core.pageCount(refused && Core.freeOf(refused) ? Core.freeOf(refused).pages : state.pageCount);
    const picks = { shows, offered: photos.map((photo) => photo.file), research, arrangement, pages, showpiece, ...(sight ? { sight } : {}) };
    const taken = refused && Core.freeOf(refused) ? [refused.picks, ...recent] : recent;
    say("Designing this page from nothing. This usually takes a minute or two.");
    const plan = await capabilities.sample.json(Prompts.designPrompt({ description, facts, photos, recent: taken, research, arrangement, pages, showpiece }), tierOptions("design", signal));
    if (!plan || typeof plan !== "object" || Array.isArray(plan) || typeof plan.design !== "string" || plan.design.trim().length < 400) throw { code: "invalid_json" };
    const brief = Core.settleFreePlan(plan, facts, picks);
    // A site asked for as several pages whose design named none cannot be built as asked, and is not built as less.
    if (pages > 1 && !brief.pages.length) throw { code: "invalid_json" };
    state.draft = { description, brief };
    state.thin = null;
    setMode("brief");
    say("Read the design. Build from it, or ask for another.");
  }

  // The app's own browser, as a page names it, and the plain results page research searches through.
  const BROWSER = "host:claude_browser";
  const SEARCH_PAGE = "https://html.duckduckgo.com/html/?q=";
  // What a search page says when it has decided the visitor is a machine. Research stops there and says so.
  const HUMAN_CHECK = /captcha|unusual traffic|are you a robot|verify (that )?you are (a )?human|automated (queries|requests)/i;
  // Why research could not use the browser, in the owner's words.
  const BROWSER_FAULTS = {
    cancelled: "The app's browser was not allowed for this.",
    not_granted: "This tool has not been allowed to use the app's browser.",
    not_in_manifest: "The app's browser is switched off for this tool.",
    approval_required: "The app's browser needs your approval, and none was given.",
    server_not_connected: "The app's browser is not reachable in this view. Research works only in the desktop app.",
    capability_disabled: "The app's browser is not usable in this view.",
  };

  /**
   * Looks at real sites before a page is designed. The model writes the searches for this business. The tool
   * runs each one in the app's own browser, in a tab of its own, and reads the results. The model chooses
   * which to open by number, so the only addresses ever opened are ones a search page gave. For each, the tool
   * reads the text and takes screenshots, and the model writes a note in its own words.
   *
   * The browser may hold the owner's sign-ins, so the tool only opens, reads, scrolls and takes pictures: it
   * never clicks, types or submits, and never follows a link found inside a site. Research that cannot be
   * done says why and designs nothing differently in secret: the direction shows that no site was looked at.
   */
  async function runResearch(description, facts, signal) {
    // Every step is written down as it happens, and the record is saved whichever way research ends. Research
    // fails out of the owner's sight, in another pane, and a message on screen is gone by the time it is asked about.
    const trail = [];
    let outcome = null;
    try {
      outcome = await lookAtRealSites(description, facts, signal, trail);
      return outcome;
    } finally {
      const record = {
        at: Date.now(), steps: trail.slice(0, 80),
        searches: outcome ? outcome.searches : [],
        sources: outcome ? outcome.sources.map((source) => ({ host: source.host, seen: source.seen, noteChars: source.note.length })) : [],
        ended: outcome ? (outcome.skipped || "Finished.") : (signal.aborted ? "Stopped by the owner." : "Ended with an error outside the browser."),
      };
      storeReady.then((store) => (store.saveLog ? store.saveLog("research", record) : null)).catch(() => {});
    }
  }

  async function lookAtRealSites(description, facts, signal, trail) {
    const none = (why) => Core.settleResearch({ sources: [], searches: [], skipped: why });
    // One step of the record: what was tried, how long it took, and how it failed where it did.
    const noted = async (step, work) => {
      const began = Date.now();
      try {
        const value = await work();
        trail.push({ step, ms: Date.now() - began, ok: true });
        return value;
      } catch (error) {
        trail.push({ step, ms: Date.now() - began, ok: false, code: String((error && error.code) || "error"), retryable: Boolean(error && error.retryable), message: String((error && error.message) || "").slice(0, 240) });
        throw error;
      }
    };
    const mcp = capabilities.mcp;
    trail.push({ step: "browser reachable", ok: Boolean(mcp) });
    if (!mcp) return none("No sites were looked at. This view cannot reach the app's browser: research works only in the desktop app.");
    const halted = () => { if (signal.aborted) throw { code: "cancelled" }; };
    // The app asks the owner to allow the browser the first time it is used. A newer version of this tool can
    // need that again, and a call made without it fails with no question shown. So it is asked for outright.
    const permissions = window.claude && typeof window.claude.use === "function" ? await window.claude.use("permissions").catch(() => null) : null;
    if (permissions) {
      const name = "mcp:" + BROWSER;
      const states = await permissions.request([name]).catch(() => null);
      const state = states && typeof states === "object" ? String(states[name] || "not told") : "not told";
      trail.push({ step: "permission", ok: state !== "denied", state });
      halted();
      if (state === "denied") return none("No sites were looked at. The app's browser is switched off for this tool. Switch it on in the tool's Permissions menu, then try again.");
    } else {
      trail.push({ step: "permission", ok: true, state: "this view has no way to ask" });
    }
    // One call to the browser. Its failures are marked as the browser's, so that a browser the owner did not allow is not taken for the owner pressing Stop.
    const pause = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
    // The calls that only look at the page in the tab. They can be asked again without anything changing.
    const READS = new Set(["get_page_text", "read_page", "computer"]);
    const READ_TRIES = 4;
    const browse = async (tool, input) => {
      for (let go = 0; ; go += 1) {
        halted();
        try {
          // The signal lets Stop end a page that never finishes loading. Every call here only opens or reads, so one that is cut off does no harm.
          const result = await noted(tool + (input && input.action ? " " + input.action : ""), () => mcp.callTool(BROWSER, tool, input, { signal }));
          const content = Array.isArray(result && result.content) ? result.content : [];
          return { text: content.filter((block) => block.type === "text").map((block) => String(block.text || "")).join("\n"), image: content.find((block) => block.type === "image" && block.data) || null, payload: result && result.payload };
        } catch (error) {
          halted();
          // A failure the app marks as passing is tried once more after a short wait. Asking twice does no harm, since every call only opens or reads.
          if (go === 0 && error && error.retryable === true) { await pause(1500); continue; }
          // The browser says a page is open before it has finished loading, and a page that is still loading cannot
          // be read or pictured: the read fails with "could not run on this page". That is a matter of a second,
          // so a read is tried again a few times. Opening a page is not: that is left to fail once.
          // A scroll is not a read. One that fails has hung for half a minute first, and it costs only the second
          // picture of a site, so it is left to fail once.
          const reading = READS.has(tool) && !(input && input.action === "scroll");
          if (go < READ_TRIES && reading && error && error.code === "tool_error") { await pause(900); continue; }
          // The call and the code are kept, so that when research fails the owner is told which step failed and how.
          throw { browser: true, code: (error && error.code) || "upstream_error", tool };
        }
      }
    };
    // Opens an address in research's tab, then gives the page a moment to load before anything reads it.
    const open = async (address, tab) => {
      await browse("navigate", { url: address, tabId: tab });
      await pause(700);
      halted();
    };
    // The address the tab was last read at. A page asked for is not there at once: for a moment the tab still
    // holds the page before it, and reading then would take the old page for the new one. The page reader says
    // which address it read, so the text is taken only once that address has changed.
    let lastRead = "";
    const readNewPage = async (tab, most) => {
      for (let go = 0; go < 6; go += 1) {
        const text = (await browse("get_page_text", { max_chars: most, tabId: tab })).text;
        const at = (/^URL:\s*(\S+)/m.exec(text.slice(0, 2000)) || [])[1] || "";
        // A reader that names no address cannot be checked this way, so its text is taken as it comes.
        if (!at || at !== lastRead) { lastRead = at || lastRead; return text; }
        await pause(800);
        halted();
      }
      trail.push({ step: "the page asked for never took the place of the one before", ok: false, still: lastRead.slice(0, 120) });
      throw { browser: true, code: "page_not_loaded", tool: "navigate" };
    };
    const picture = async (tab) => {
      const shot = await browse("computer", { action: "screenshot", tabId: tab });
      if (!shot.image) return null;
      const bytes = Uint8Array.from(atob(shot.image.data), (char) => char.charCodeAt(0));
      return new Blob([bytes], { type: shot.image.mimeType || "image/jpeg" });
    };
    // How wide the browser's window was when it took a picture, in the pixels a page is laid out in. The browser
    // takes its pictures at the width of its own pane, and a page cannot change that. In a narrow pane every site
    // shows its phone layout, and a note written from that would pass a phone layout on as how the site is arranged.
    // A picture that cannot be measured counts as narrow, which is the safe way to be wrong.
    const widthOf = async (shot) => {
      try {
        const bitmap = await createImageBitmap(shot);
        const width = Math.round(bitmap.width / Math.max(1, window.devicePixelRatio || 1));
        bitmap.close();
        return width;
      } catch (error) { return 0; }
    };
    let searches = [];
    let moved = 0;
    let unread = 0;
    const sources = [];
    try {
      say("Working out what to look for.");
      // A search goes out to a search engine. The request is told to leave the client's own name out, and a search that carries it anyway is dropped here.
      const withheld = facts.named === true ? facts.name : "";
      let tab = "";
      const results = [];
      let fault = null;
      // Runs a list of searches and adds what they gave to the results. It gives back the reason research has to stop, or nothing.
      const runSearches = async (list) => {
        for (const search of list) {
          say("Searching for: " + search);
          const address = SEARCH_PAGE + encodeURIComponent(search);
          try {
            if (!tab) {
              const opened = await browse("preview_start", { url: address });
              const held = opened.payload && typeof opened.payload === "object" && opened.payload.tabId != null ? String(opened.payload.tabId) : (/tab\s*id["'\s:=]+([A-Za-z0-9_-]+)/i.exec(opened.text) || [])[1];
              trail.push({ step: "tab of its own", ok: Boolean(held), tab: held || "", said: String(opened.text || "").slice(0, 160) });
              // Without a tab of its own, research would take over whichever page the owner has open. It is not done.
              if (!held) return "No sites were looked at: the app's browser gave research no tab of its own.";
              tab = held;
              await pause(700);
            } else {
              await open(address, tab);
            }
            const shown = await readNewPage(tab, 3000);
            if (HUMAN_CHECK.test(shown) && shown.length < 2500) return "No sites were looked at: the search page asked for a human check, and research does not work round one.";
            const tree = (await browse("read_page", { filter: "interactive", max_chars: 20000, tabId: tab })).text;
            const links = Core.resultLinks(tree, address, 8);
            const fresh = links.filter((link) => !results.some((result) => result.url === link.url));
            results.push(...fresh);
            trail.push({ step: "a search read", ok: links.length > 0, links: links.length, fresh: fresh.length });
          } catch (error) {
            // One search that cannot be read does not end research: the others may have given enough. Stopping, a
            // failed request to the model, or a browser that is not allowed still does.
            const code = error && error.code;
            if (signal.aborted || !(error && error.browser) || BROWSER_FAULTS[code]) throw error;
            trail.push({ step: "a search could not be read", ok: false, code: String(code), tool: String(error.tool || "") });
            fault = error;
          }
        }
        return "";
      };
      // Searches that ask about websites bring back galleries and articles, and none of those is a business's own
      // site. Where a round of searches gives nothing worth opening, different searches are written once, and
      // only what they add is chosen from. The record keeps what was offered and what the reply said.
      let chosen = [];
      for (let round = 0; round < 2 && !chosen.length; round += 1) {
        const tried = searches.slice();
        const written = Core.settleSearches(await noted(round ? "write other searches" : "write the searches", () => capabilities.sample.json(Prompts.searchesPrompt({ description, facts, tried }), tierOptions("research", signal))), withheld)
          .filter((search) => !tried.includes(search));
        trail.push({ step: "searches kept", ok: written.length > 0, count: written.length, searches: written.join(" | ") });
        if (!written.length && !round) return none("No sites were looked at: no search was written that left the client's own name out.");
        if (!written.length) break;
        searches = [...tried, ...written];
        const had = results.length;
        const stopped = await runSearches(written);
        if (stopped) return Core.settleResearch({ sources: [], searches, skipped: stopped });
        const offered = results.slice(had);
        trail.push({ step: "result links read", ok: offered.length > 0, count: offered.length });
        if (!offered.length) continue;
        const reply = await noted("choose which to open", () => capabilities.sample.json(Prompts.picksPrompt({ description, facts, results: offered }), tierOptions("research", signal)));
        chosen = Core.settlePicks(reply, offered, 4);
        trail.push({ step: "sites chosen", ok: chosen.length > 0, count: chosen.length, hosts: chosen.map((site) => site.host).join(", "),
          offered: offered.map((result) => result.host + ": " + result.title.slice(0, 60)).join(" | ").slice(0, 1800), said: String(JSON.stringify(reply && reply.open) || "nothing").slice(0, 200) });
      }
      // Where every search failed, the last failure is the reason given, with its step.
      if (!results.length && fault) throw fault;
      if (!results.length) return Core.settleResearch({ sources: [], searches, skipped: "No sites were looked at: the searches gave nothing that could be opened." });
      if (!chosen.length) return Core.settleResearch({ sources: [], searches, skipped: "No sites were looked at: two rounds of searches gave no site worth opening." });
      const limits = await capabilities.sample.limits().catch(() => null);
      let canSee = Boolean(limits && limits.images);
      // A scroll that fails once has failed at every site of a run, and each failure waits half a minute. So after
      // the first, no more are tried in this run, and each site gives the one picture from its top.
      let canScroll = true;
      for (const [index, site] of chosen.entries()) {
        say("Looking at " + site.host + ", site " + (index + 1) + " of " + chosen.length + ".");
        try {
          await open(site.url, tab);
          const pageText = await readNewPage(tab, 6000);
          // A site can send the browser on to another address, which could be a service the owner is signed in to.
          // Unless the tab is still on the site that was chosen, nothing of the page is kept, pictured or sent anywhere.
          const shown = Core.shownAddress(pageText);
          if (!shown || !Core.sameSite(shown.host, site.host)) {
            trail.push({ step: "site sent the browser on", ok: false, from: site.host, to: shown ? shown.host : "no address shown" });
            moved += 1;
            continue;
          }
          const shots = [];
          let width = 0;
          if (canSee) {
            const top = await picture(tab);
            if (top) shots.push(top);
            width = top ? await widthOf(top) : 0;
            // The ratio is this window's. The pane's could differ, so both are kept, and a wrong call can be read from the record.
            trail.push({ step: "picture measured", ok: true, width, ratio: window.devicePixelRatio || 1, wide: Prompts.seenWide({ width }) });
            // A scroll that fails costs the second picture and nothing else.
            const scrolled = canScroll && await browse("computer", { action: "scroll", coordinate: [200, 300], scroll_direction: "down", scroll_amount: 10, tabId: tab }).then(() => true, (error) => { if (!error || !error.browser) throw error; return false; });
            if (canScroll && !scrolled) { canScroll = false; trail.push({ step: "no more scrolling in this run", ok: true }); }
            const lower = scrolled ? await picture(tab) : null;
            if (lower) shots.push(lower);
          }
          const ask = (seen) => noted("write the note on " + site.host + (seen.length ? ", with " + seen.length + " pictures" : ", words only"),
            () => capabilities.sample(Prompts.sitePrompt({ description, facts, url: site.url, pageText, shots: seen.length, wide: seen.length > 0 && Prompts.seenWide({ width }) }), tierOptions("research", signal, seen.length ? { images: seen } : {})));
          let note;
          try {
            note = await ask(shots);
          } catch (error) {
            // A view that turns the pictures away is asked once more with the words alone, and no later site sends pictures.
            if (!shots.length || !["images_unavailable", "image_rejected"].includes(error && error.code)) throw error;
            canSee = false;
            shots.length = 0;
            note = await ask(shots);
          }
          sources.push({ url: site.url, title: site.title, note: note.text, seen: shots.length, width: shots.length ? width : 0 });
        } catch (error) {
          // One site that cannot be opened or read does not end the research. Stopping does, and so does a browser
          // that is not allowed or a limit on asking, since every later site would meet the same refusal.
          // A request that is declined is this one site's doing: a page can be written to make that happen, and it costs that site only.
          const code = error && error.code;
          if (signal.aborted || (error && error.browser ? Boolean(BROWSER_FAULTS[code]) : FINAL_CODES.has(code) && code !== "refused")) throw error;
          unread += 1;
        }
      }
      const sentOn = (moved ? " " + plural(moved, "site") + " sent the browser on to another address and " + (moved === 1 ? "was" : "were") + " not read." : "") +
        (unread ? " " + plural(unread, "site") + " could not be opened or read." : "");
      return Core.settleResearch({ sources, searches, skipped: sources.length ? sentOn.trim() : "No sites were looked at: none of the chosen sites could be opened and read." + sentOn });
    } catch (error) {
      const code = error && error.code;
      if (signal.aborted) throw { code: "cancelled" };
      if (!(error && error.browser) && FINAL_CODES.has(code)) throw error;
      // Research failed part-way. What was read before it did is kept, and the direction says the research was cut short and why.
      const why = error && error.browser ? (BROWSER_FAULTS[code] || "The app's browser stopped answering.") + " (Step: " + error.tool + ", " + code + ".)" : messageFor(error);
      return Core.settleResearch({ sources, searches, skipped: (sources.length ? "Research was cut short. " : "No sites were looked at. ") + why });
    }
  }

  // How many times a free page's reply is carried on after being cut off. Each one sends the whole page so far again.
  const FREE_ROUNDS = 8;

  /**
   * Writes one page in one conversation, its stylesheet first. A reply that is cut off, or a request that dies
   * part-way, is carried on from the character where it stopped, for as long as the page needs and a request
   * can hold. A reply with no text is tried once more with less thinking. A page that comes back closed with
   * most of its body missing has its body asked for once more. The tool writes none of the page.
   * What is written is kept on `page` as it arrives, so a caller that catches a failure still has it.
   * `label` names the page on the waiting screen and in the record, `judge` is the test for an unfinished
   * page, and `shown` turns what has been written into what the preview shows.
   */
  async function writeFreePage({ asked, signal, tries, page, label, judge, shown, effort: startingEffort, head, second }) {
    const named = label || "the page";
    // A page written in two replies starts with its head in hand. From here on only the body counts as written:
    // for the retry when a request gets no text, for the check that a page is not empty, and for the record.
    page.text = head || "";
    page.base = page.text.length;
    const show = shown || ((written) => written);
    const mark = { ...(label ? { page: label } : {}), ...(head ? { kind: "body" } : {}) };
    let lastPreview = 0;
    let inBody = false;
    let effort = startingEffort || Prompts.EFFORT.free;
    /**
     * Asks once more for the body of a page that came back closed with most of its body missing. It is a step
     * of its own: the first page is not touched, and any failure here leaves it standing. Only a stop by the
     * owner passes through. It runs at the least effort, which is the one known to start writing at once.
     * Gives the second page and whether its reply was whole, or nothing when none was written.
     */
    const writeBodyAgain = async (judged) => {
      const head = Core.upToBody(page.text);
      if (!head) return null;
      let again = head;
      let done = false;
      say("This came back unfinished: " + named + ". Writing its body again.");
      for (let round = 0; round < 5 && !done; round += 1) {
        const turns = [asked, { role: "assistant", content: again }, { role: "user", content: round ? Prompts.continuePrompt(again.slice(-400)) : Prompts.bodyAgainPrompt(judged) }];
        const requestBytes = Core.byteLength(turns.map((turn) => turn.content).join(""));
        if (requestBytes >= 240 * 1024) break;
        const before = again;
        const began = Date.now();
        let firstText = null;
        const tried = { ...mark, kind: "body again", round, effort: "low", tier: Prompts.TIERS.free, requestBytes };
        // A reply that starts the document over is taken as the whole page, not added after the head it repeats.
        const joined = (piece) => (round === 0 && /^\s*<(!doctype|html)\b/i.test(piece) ? piece : before + piece);
        try {
          const reply = await capabilities.sample(turns, tierOptions("free", signal, { effort: "low", onText: (update) => {
            if (firstText === null) firstText = Date.now() - began;
            again = joined(unfenced(update.text));
            say("Writing the body again: " + again.length.toLocaleString("en-GB") + " characters so far.");
            if (Date.now() - lastPreview < 2500) return;
            lastPreview = Date.now();
            const partial = sanitiseDocument(show(again));
            if (partial.body && partial.body.children.length) showDocument(serialise(partial));
          } }));
          again = joined(unfenced(reply.text));
          done = !reply.truncated;
          tries.push({ ...tried, ok: true, ms: Date.now() - began, firstTextMs: firstText, truncated: Boolean(reply.truncated), chars: again.length });
        } catch (error) {
          const code = error && error.code;
          tries.push({ ...tried, ok: false, ms: Date.now() - began, firstTextMs: firstText, code: String(code || "unknown"), message: String((error && error.message) || "").slice(0, 300), chars: again.length });
          if (code === "cancelled") throw error;
          // A declined request withdraws what it wrote.
          if (code === "refused") again = before;
          break;
        }
      }
      again = again.replace(/\s*```\s*$/, "");
      return again.length > head.length ? { text: again, whole: done } : null;
    };
    const preview = () => {
      // The stylesheet is written first and can take minutes. Until some of the body exists there is nothing to
      // look at, and a page shown then is a blank white sheet. So the waiting screen stays up and says why.
      say((head ? "Writing the body of " + named : "Writing " + named) + ": " + (page.text.length - page.base).toLocaleString("en-GB") + " characters so far." + (inBody || shown || head ? "" : " The stylesheet comes first, so there is nothing to show yet."));
      if (Date.now() - lastPreview < 2500 || page.text.length < 3000) return;
      lastPreview = Date.now();
      const partial = sanitiseDocument(show(page.text));
      inBody = Boolean(partial.body && partial.body.children.length);
      if (!inBody) return;
      if (!state.previewing) { state.previewing = true; renderAll(); }
      showDocument(serialise(partial));
    };
    let failures = 0;
    for (let round = 0; round < FREE_ROUNDS && !page.whole; round += 1) {
      // The request keeps no memory, so everything so far goes again with the partial page.
      // With only the head in hand the body is asked for in its own words. A reply was not cut off there: it was told to stop.
      const bodyNext = Boolean(head) && page.text.length === page.base && page.base > 0;
      const turns = !page.text ? [asked]
        : [asked, { role: "assistant", content: page.text }, { role: "user", content: bodyNext ? second : Prompts.continuePrompt(page.text.slice(-400)) }];
      // A body reply that starts the document over is taken as the whole page, and nothing of the head is counted with it.
      const joined = (piece) => {
        if (bodyNext && /^\s*<(!doctype|html)\b/i.test(piece)) { page.base = 0; return piece; }
        return before + piece;
      };
      const requestBytes = Core.byteLength(turns.map((turn) => turn.content).join(""));
      if (requestBytes >= 240 * 1024) break;
      const before = page.text;
      const began = Date.now();
      let firstText = null;
      const tried = { ...mark, round, effort, tier: Prompts.TIERS.free, requestBytes };
      try {
        // The effort is held outside the loop and sent with every request, so a build that has dropped to less
        // thinking stays there for the rounds that carry the page on.
        const reply = await capabilities.sample(turns, tierOptions("free", signal, { effort, onText: (update) => { if (firstText === null) firstText = Date.now() - began; page.text = joined(unfenced(update.text)); preview(); } }));
        page.text = joined(unfenced(reply.text));
        page.whole = !reply.truncated;
        tries.push({ ...tried, ok: true, ms: Date.now() - began, firstTextMs: firstText, truncated: Boolean(reply.truncated), chars: page.text.length });
      } catch (error) {
        const code = error && error.code;
        tries.push({ ...tried, ok: false, ms: Date.now() - began, firstTextMs: firstText, code: String(code || "unknown"), message: String((error && error.message) || "").slice(0, 300), chars: page.text.length });
        if (FINAL_CODES.has(code)) {
          // A declined request withdraws what it wrote, so none of that reply is kept.
          if (code === "refused") page.text = before;
          throw error;
        }
        failures += 1;
        if (failures > 1) throw error;
        if (code === "empty_completion") {
          // A reply with no text is not sent again as it was: the same request gives the same nothing. It is
          // sent once more only when there is thinking left to give up. Otherwise the build ends here, and
          // what has been written so far is kept.
          const leaner = Core.leanerEffort(page.text.slice(page.base), effort);
          if (!leaner) throw error;
          effort = leaner;
          say("Nothing came back. Trying once more, with less thinking before the page is written.");
        } else say("The request stopped. Carrying on from where it stopped.");
      }
    }
    page.text = page.text.replace(/\s*```\s*$/, "");
    if (page.text.length - page.base < 1500) throw { code: "empty_page" };
    // A reply can say it is whole and still stop after its first part. So a whole page is tested, and a body
    // that is mostly missing is asked for once more. The two pages are held to the same test: a finished one
    // wins, and of two unfinished ones the one that leaves less out.
    page.verdict = page.whole ? judge(page.text) : null;
    if (page.verdict && page.verdict.unfinished) {
      const second = await writeBodyAgain(page.verdict);
      const judgedAgain = second ? judge(second.text) : null;
      if (judgedAgain && (!judgedAgain.unfinished || judgedAgain.share < page.verdict.share)) {
        page.text = second.text;
        page.whole = second.whole;
        page.verdict = judgedAgain;
      }
    }
  }

  /** The library's photographs with the given file names, as the requests list them. */
  const photosOf = (files) => Core.STOCK_PHOTOS.filter((photo) => (Array.isArray(files) ? files : []).includes(photo.file));

  /** A reply without the code fence a model may open it with. */
  const unfenced = (reply) => String(reply || "").replace(/^\s*```[a-z]*\s*/i, "");

  /**
   * Asks for the first of the two replies a page is written in: its head, with the whole stylesheet. It runs
   * at the least effort, which starts writing at once and has written a full stylesheet each time it was tried.
   * Gives the head, ending at its opening body tag, or nothing when it could not be had or cannot be built on.
   * The page is then written in one reply, as it always was. Only a stop by the owner, or a refusal to go on at
   * all, passes through.
   */
  async function writeHead({ asked, signal, tries, label }) {
    const began = Date.now();
    let firstText = null;
    const tried = { ...(label ? { page: label } : {}), kind: "head", round: 0, effort: "low", tier: Prompts.TIERS.free, requestBytes: Core.byteLength(asked.content) };
    say("Writing the stylesheet.");
    try {
      const reply = await capabilities.sample([asked], tierOptions("free", signal, { effort: "low", onText: (update) => {
        if (firstText === null) firstText = Date.now() - began;
        say("Writing the stylesheet: " + String(update.text || "").length.toLocaleString("en-GB") + " characters so far. There is nothing to show until the body is written.");
      } }));
      const found = reply.truncated ? "" : Core.headOf(unfenced(reply.text));
      tries.push({ ...tried, ok: true, ms: Date.now() - began, firstTextMs: firstText, truncated: Boolean(reply.truncated), chars: String(reply.text || "").length, accepted: Boolean(found) });
      return found;
    } catch (error) {
      const code = error && error.code;
      tries.push({ ...tried, ok: false, ms: Date.now() - began, firstTextMs: firstText, code: String(code || "unknown"), message: String((error && error.message) || "").slice(0, 300), chars: 0 });
      if (code === "cancelled" || (FINAL_CODES.has(code) && code !== "refused")) throw error;
      return "";
    }
  }

  /** Whether a page that was written is whole by its reply and still unfinished by the test. */
  const cameBackUnfinished = (page) => Boolean(page.whole && page.verdict && page.verdict.unfinished);

  /** What the test for an unfinished page found, cut down to what a record can hold, or nothing when it was not run. */
  const verdictRecord = (verdict) => (verdict
    ? { unfinished: verdict.unfinished, share: Math.round(verdict.share * 100) / 100, styled: verdict.styled, unused: verdict.unused.slice(0, 60), dangling: verdict.dangling.slice(0, 20), ...(verdict.thin ? { thin: true } : {}) }
    : null);

  /** Saves the record of a build. A failed build is kept under its own name, so the next build that works does not wipe it. */
  function keepBuildRecord(failed, record) {
    storeReady.then((store) => (store.saveLog ? store.saveLog(failed ? "build-failed" : "build", record) : null)).catch(() => {});
  }

  /**
   * Builds the pages of a site that are not built yet, one after another, each in a conversation of its own.
   * Each is given the site's stylesheet and the parts every page carries, and writes its own body to them.
   * A page that fails costs that page only: the rest are still tried, and the site's record says which are
   * missing. A stop by the owner, or a refusal to go on at all, ends the run where it stands.
   * Gives the site's record as it now is, how many pages are built, and the titles of those still missing.
   */
  async function buildSitePages(group, plan, description, signal, tries) {
    const pages = Prompts.sitePages(plan);
    let current = group;
    let halted = false;
    for (let index = 0; index < pages.length && !halted && !signal.aborted; index += 1) {
      const file = pages[index].file;
      const entry = current.pages.find((item) => item.file === file);
      if (!entry || entry.siteId) continue;
      const label = "page " + (index + 1) + " of " + pages.length + ", " + pages[index].title;
      const page = { text: "", whole: false, verdict: null };
      // The site's stylesheet is put in by the tool, before the page's own, both in what is shown and in what is saved.
      const finished = (written) => Core.joinSiteStyles(written, current.shared && current.shared.css);
      let keep = false;
      say("Thinking about " + label + ".");
      try {
        // A page is given its own photographs and no other page's. A site planned before pages had their own is given none.
        const photos = photosOf(pages[index].photos);
        const asked = { role: "user", content: Prompts.pageBuildPrompt({ description, plan, photos, file, shared: current.shared }) };
        await writeFreePage({ asked, signal, tries, page, label, judge: Core.unfinishedLaterPage, shown: finished, effort: Prompts.EFFORT.page });
        keep = true;
      } catch (error) {
        const code = error && error.code;
        halted = code === "cancelled" || (FINAL_CODES.has(code) && code !== "refused");
        // What had arrived is kept when it is enough to be a page, as it is for a site of one page.
        keep = code !== "cancelled" && code !== "refused" && page.text.length > 3000;
      }
      if (!keep) continue;
      try {
        const site = keepSite({
          name: current.name, description, brief: plan, html: finished(page.text),
          label: page.whole && !cameBackUnfinished(page) ? "Generated" : "Generated, cut short", group: current.id, page: file, title: pages[index].title,
        });
        current = keepGroup({ ...current, pages: current.pages.map((item) => (item.file === file ? { ...item, siteId: site.id } : item)) });
      } catch (failure) { /* too little arrived to be a page, so it stays missing */ }
    }
    const missing = current.pages.filter((item) => !item.siteId).map((item) => item.title);
    return { group: current, built: current.pages.length - missing.length, missing, stopped: signal.aborted };
  }

  /** What the owner is told when a run over a site's pages ends. */
  function sayPagesBuilt(outcome, total) {
    if (!outcome.missing.length) {
      tell("Site built: " + plural(total, "page") + ". The list in the top bar moves between them. Only the safety cleaning was run on them: there are no design checks for pages designed this way.");
      return;
    }
    say((outcome.stopped ? "Stopped. " : "") + outcome.built + " of " + total + " pages are built. Not built: " + outcome.missing.join(", ") + ". The hammer in the top bar builds the missing pages and leaves the rest as they are.", true);
  }

  /**
   * Builds a site the free way: one page, or the first page of several and then the rest. The first page is
   * written as any page is. For a site of several pages its stylesheet and the parts it marked as shared
   * then become the site's, and each further page is written to them.
   */
  async function buildFreeSite(description, plan) {
    const signal = (state.request = new AbortController()).signal;
    const name = plan.name || description.slice(0, 60);
    const pages = Prompts.sitePages(plan);
    // The first page of a site of several pages is built with its own photographs. A site of one page has them all.
    const photos = photosOf(pages.length && Array.isArray(pages[0].photos) ? pages[0].photos : plan.picks.photos);
    const asked = { role: "user", content: Prompts.freeBuildPrompt({ description, plan, photos }) };
    state.previewing = false;
    state.notice = null;
    state.site = null;
    setMode("building");
    say("Thinking. The first words usually take under a minute.");
    // Each request is written down as it ends, and the record is saved whichever way the build ends. A build
    // that fails keeps no site, so without the record nothing says what was asked for or how it failed.
    const started = Date.now();
    const tries = [];
    const page = { text: "", whole: false, verdict: null };
    let ended = "Ended with an error outside the requests.";
    let failed = false;
    let outcome = null;
    try {
      // The page is written in two replies: its head first, then its body. Where the head cannot be had, it is
      // written in one, as it always was.
      const label = pages.length ? "page 1 of " + pages.length + ", " + pages[0].title : "";
      const askedInTwo = { role: "user", content: Prompts.freeBuildPrompt({ description, plan, photos, twoReplies: true }) + "\n\n" + Prompts.firstReplyPrompt() };
      const head = await writeHead({ asked: askedInTwo, signal, tries, label });
      if (head) await writeFreePage({ asked: askedInTwo, signal, tries, page, label, judge: (written) => Core.unfinishedPage(written, 0.5), head, second: Prompts.secondReplyPrompt() });
      else await writeFreePage({ asked, signal, tries, page, label, judge: Core.unfinishedPage });
      const unfinished = cameBackUnfinished(page);
      const versionLabel = page.whole && !unfinished ? "Generated" : "Generated, cut short";
      if (pages.length) {
        // The site's own record is made as soon as its first page stands, so pages built later have something to belong to.
        const made = { id: Core.newId("g"), name, description, pages: pages.map((entry) => ({ file: entry.file, title: entry.title, siteId: null })), shared: Core.sharedParts(page.text) };
        const home = keepSite({ name, description, brief: plan, html: page.text, label: versionLabel, group: made.id, page: pages[0].file, title: pages[0].title });
        const group = keepGroup({ ...made, pages: made.pages.map((entry, index) => (index ? entry : { ...entry, siteId: home.id })) });
        outcome = await buildSitePages(group, plan, description, signal, tries);
        if (signal.reason === WENT_HOME) { ended = "Stopped: the owner went home."; return; }
        failed = outcome.missing.length > 0 || unfinished;
        ended = "Built " + outcome.built + " of " + pages.length + " pages." + (outcome.missing.length ? " Not built: " + outcome.missing.join(", ") + "." : "");
        await openSite(home.id);
        sayPagesBuilt(outcome, pages.length);
        if (!outcome.missing.length) await setPreview(true);
        return;
      }
      // An unfinished page is kept as a site, and its record is kept with the failures, where the next build that works does not wipe it.
      failed = unfinished;
      await createSite({ name, description, brief: plan, html: page.text, label: versionLabel });
      ended = !page.whole ? "Built, and cut short before its end." : unfinished ? "Built, but only part of the page was written." : "Built.";
      if (!page.whole) say("The page was cut short before its end. Keep it and finish it with notes, or go back and build again.", true);
      else if (unfinished) say("Only part of this page was written: it leaves out parts that its own stylesheet and links expect. Keep it and finish it with notes, or go back and build again.", true);
      else {
        tell("Site built. Only the safety cleaning was run on it: there are no design checks for a page designed this way. Click any part to change it or pin a note.");
        await setPreview(true);
      }
    } catch (error) {
      const stopped = error && error.code === "cancelled";
      failed = !stopped;
      if (signal.reason === WENT_HOME) { ended = "Stopped: the owner went home."; return; }
      ended = stopped ? "Stopped by the owner." : "Failed (" + String((error && error.code) || "unknown") + "). " + messageFor(error);
      // What had arrived is kept as a site when it is enough to be a page, so the wait was not for nothing.
      // A head by itself is not a page, so only what was written of the body counts.
      if (!stopped && page.text.length - (page.base || 0) > 3000) {
        try {
          await createSite({ name, description, brief: plan, html: page.text, label: "Generated, cut short" });
          const cause = error.code === "upstream_error" ? "" : " " + messageFor(error);
          ended += " What had arrived was kept as a site.";
          say("The build stopped part-way." + cause + " What arrived is kept as a site. Finish it with notes, or go back and build again.", true);
          return;
        } catch (failure) { /* too little arrived to be a page: fall through to the notice */ }
      }
      state.previewing = false;
      state.notice = stopped ? null : "The build stopped before the page was finished. " + messageFor(error) + " The design is still here.";
      setMode("brief");
      say(state.notice || "Stopped. The design is still here.", Boolean(state.notice));
    } finally {
      keepBuildRecord(failed, {
        at: Date.now(), name, ended, ms: Date.now() - started, arrangement: (Core.freeOf(plan) || {}).arrangement || "",
        writtenChars: page.text.length, tries: tries.slice(0, 40), design: String(plan.design || "").slice(0, 40000),
        // What the test for an unfinished page found on the first page, and for a site of several pages which were built.
        judged: verdictRecord(page.verdict),
        // The tells found on the first page as it was built, by Hallmark's gate, so that builds can be compared.
        tells: Core.tellCounts(page.text, description),
        ...(outcome ? { pages: { asked: pages.length, built: outcome.built, missing: outcome.missing, stopped: outcome.stopped } } : {}),
      });
    }
  }

  /** Builds the pages of the open site that are still missing, and leaves the pages that are built as they are. */
  async function buildMissingPages() {
    const site = state.site;
    const group = site && state.groups.find((entry) => entry.id === site.group);
    const plan = site && site.brief;
    if (!group || !plan || !capabilities.sample || state.mode !== "site") return;
    await setPreview(false);
    await flushEdit();
    const signal = (state.request = new AbortController()).signal;
    const started = Date.now();
    const tries = [];
    const total = group.pages.length;
    state.draft = { description: site.description, brief: plan };
    state.previewing = false;
    state.notice = null;
    state.site = null;
    state.selected = null;
    setMode("building");
    let outcome = { group, built: total - group.pages.filter((entry) => !entry.siteId).length, missing: group.pages.filter((entry) => !entry.siteId).map((entry) => entry.title), stopped: false };
    try {
      outcome = await buildSitePages(group, plan, site.description, signal, tries);
    } finally {
      state.previewing = false;
      if (signal.reason !== WENT_HOME) {
        await openSite(site.id);
        sayPagesBuilt(outcome, total);
      }
      keepBuildRecord(outcome.missing.length > 0, {
        at: Date.now(), name: site.name, ended: "Built the missing pages: " + outcome.built + " of " + total + " now stand.", ms: Date.now() - started,
        arrangement: (Core.freeOf(plan) || {}).arrangement || "", tries: tries.slice(0, 40), design: String(plan.design || "").slice(0, 40000),
        pages: { asked: total, built: outcome.built, missing: outcome.missing, stopped: outcome.stopped },
      });
    }
  }

  /**
   * Whether a new site is built the kit way: from the kit's one stylesheet, round a form. The demonstration
   * keeps the earlier way, because its canned replies are plans of that shape, and the owner can ask for the
   * earlier way by hand.
   */
  function usesKit() {
    return Boolean(window.SiteNotesKit) && !Core.DEMONSTRATION && !state.earlierWay;
  }

  /**
   * Builds a page the kit way. The first request writes what stays on screen and the first beat. Each later
   * request writes one beat. The tool puts them together, so the look, the icons and the page's one <main>
   * never depend on a reply.
   */
  async function buildKitSite(description, plan) {
    const kit = plan.picks.kit;
    const signal = (state.request = new AbortController()).signal;
    const name = typeof plan.name === "string" && plan.name.trim() ? plan.name.trim().slice(0, 80) : description.slice(0, 60);
    const photos = Core.STOCK_PHOTOS.filter((photo) => plan.picks.photos.includes(photo.file));
    const prompt = Prompts.kitBuildPrompt({ description, plan, photos });
    state.previewing = false;
    state.notice = null;
    state.site = null;
    setMode("building");
    say("Thinking. The first words usually take under a minute.");
    const head = Core.pageHead(null, name, typeof plan.subject === "string" ? plan.subject.replace(/\s+/g, " ").trim().slice(0, 200) : "", plan);
    const beats = plan.sections;
    const parts = beats.length;
    // The parts as they arrived, in order. The page is put together from them each time it is shown.
    const written = [];
    const page = (extra) => head + "\n" + Core.kitBody(extra ? [...written, extra] : written, kit);
    let lost = 0;
    let lastPreview = 0;
    const preview = (part, text) => {
      say("Writing part " + part + " of " + parts + ": " + (written.join("").length + text.length).toLocaleString("en-GB") + " characters of the page so far.");
      if (Date.now() - lastPreview < 2500 || written.join("").length + text.length < 1500) return;
      lastPreview = Date.now();
      if (!state.previewing) { state.previewing = true; renderAll(); }
      showDocument(serialise(sanitiseDocument(page(text))));
    };
    try {
      const asked = { role: "user", content: prompt + "\n\n" + Prompts.kitHeadStep(parts, plan) };
      const first = await writePart("head", [asked], signal, (text) => preview(1, text));
      if (first.text.length < 400) throw { code: "empty_page" };
      written.push(first.text);
      // Every later request is the first request, what it produced and one new instruction, so a late request is no larger than an early one.
      const start = [asked, { role: "assistant", content: first.text }];
      const cutShort = first.cutShort;
      for (let index = 1; index < beats.length && !cutShort; index += 1) {
        const turns = [...start, { role: "user", content: Prompts.kitBeatStep(index + 1, parts, plan, index) }];
        const reply = await attemptPart("body", index + 1, parts, turns, signal, (text) => preview(index + 1, text));
        if (!reply) { lost += 1; continue; }
        written.push(reply.text);
        if (reply.cutShort) lost += 1;
      }
      await createSite({ name, description, brief: plan, html: page(), label: cutShort || lost ? "Generated, cut short" : "Generated" });
      if (cutShort) say("The page was cut short at its first part, so the rest is missing. Go back and build again.", true);
      else if (lost) say(plural(lost, "part") + " of the page did not arrive whole. Keep it and finish it with notes, or go back and build again.", true);
      else {
        tell("Site built. The checks do not cover a page built this way yet, so none were run. Click any part to change it or pin a note.");
        await setPreview(true);
      }
    } catch (error) {
      if (signal.reason === WENT_HOME) return;
      const stopped = error && error.code === "cancelled";
      // What had arrived is kept as a site when it is enough to be a page, so the wait was not for nothing.
      if (!stopped && written.join("").length + ((error && error.partial) || "").length > 600) {
        try {
          await createSite({ name, description, brief: plan, html: page(error && error.partial), label: "Generated, cut short" });
          const cause = error.code === "upstream_error" ? "" : " " + messageFor(error);
          say("The build stopped part-way." + cause + " What arrived is kept as a site. Finish it with notes, or go back and build again.", true);
          return;
        } catch (failure) { /* too little arrived to be a page: fall through to the notice */ }
      }
      state.previewing = false;
      state.notice = stopped ? null : "The build stopped before the page was finished. " + messageFor(error) + " The direction is still here.";
      setMode("brief");
      say(state.notice || "Stopped. The direction is still here.", Boolean(state.notice));
    }
  }

  async function buildSite() {
    const { description, brief: plan } = state.draft;
    if (!capabilities.sample || !plan || !plan.picks) return;
    if (Core.freeOf(plan)) return buildFreeSite(description, plan);
    if (Core.kitOf(plan)) return buildKitSite(description, plan);
    const theme = Core.dealtTheme(plan.picks);
    const shape = Core.findShape(plan.picks.shape);
    if (!theme || !shape) {
      state.notice = "This direction names a theme or a page shape the tool no longer has. Deal again.";
      renderHome();
      return;
    }
    const signal = (state.request = new AbortController()).signal;
    const name = typeof plan.name === "string" && plan.name.trim() ? plan.name.trim().slice(0, 80) : description.slice(0, 60);
    const photos = Core.STOCK_PHOTOS.filter((photo) => plan.picks.photos.includes(photo.file));
    const prompt = Prompts.buildPrompt({ description, plan, theme, shape, styles: Core.themeStyles(theme), photos });
    state.previewing = false;
    state.notice = null;
    state.site = null;
    setMode("building");
    say("Thinking. The first words usually take under a minute.");
    // The head of the page is the tool's own: the theme's fonts, its tokens and the base
    // rules. A long request can be cut off by the host, so the rest is written in several
    // shorter ones: the navigation and the hero, the hero's visual, then one section at a time.
    const head = Core.pageHead(theme, name, typeof plan.subject === "string" ? plan.subject.replace(/\s+/g, " ").trim().slice(0, 200) : "");
    const groups = Core.sectionGroups(plan.sections);
    // Only some hero forms have a visual built in the page. A Poster is a photograph, so it has no request for one.
    const builtVisual = Core.heroIsBuilt(plan);
    const parts = groups.length + 1 + (builtVisual ? 1 : 0);
    let body = "";
    let lost = 0;
    // Which kind of part is being written, so a request that stops is put away in the right place.
    let writing = "head";
    let lastPreview = 0;
    const attempt = (step, part, turns, progress) => attemptPart(step, part, parts, turns, signal, progress);
    // Shows the page as it stands while a part is being written. `whole` is the body to show
    // in place of what has been kept so far, for a part that is written into the middle of it.
    const preview = (part, written, whole) => {
      const shown = whole || body + written;
      say("Writing part " + part + " of " + parts + ": " + shown.length.toLocaleString("en-GB") + " characters of the page so far.");
      if (Date.now() - lastPreview < 2500 || shown.length < 1500) return;
      lastPreview = Date.now();
      if (!state.previewing) { state.previewing = true; renderAll(); }
      // The icons written so far are given their drawings, so the page shows them while it is still being built.
      const shownPage = sanitiseDocument(head + "\n" + shown);
      Core.writeIcons(shownPage);
      Core.stampFrame(shownPage, plan.picks);
      showDocument(serialise(shownPage));
    };
    try {
      const asked = { role: "user", content: prompt + "\n\n" + Prompts.headStep(parts, builtVisual, plan.picks.frame === "continuous" ? "" : plan.picks.detail, plan.hero && plan.hero.glow, plan.picks.frame, plan.picks.shader) };
      const first = await writePart("head", [asked], signal, (text) => preview(1, Core.sectionsOf(text, true, false)));
      // A hero with no visual part has no use for the empty place a visual would take, so one written anyway is taken out.
      const opening = builtVisual ? Core.sectionsOf(first.text, true, false) : Core.placeVisual(Core.sectionsOf(first.text, true, false), "");
      if (opening.length < 400) throw { code: "empty_page" };
      body = opening + "\n";
      // Every later request is the first request, the opening it produced and one new
      // instruction. It never carries the sections written since, so a late request is
      // no larger than an early one.
      const start = [asked, { role: "assistant", content: opening }];
      let cutShort = first.cutShort;
      let part = 1;
      if (builtVisual && !cutShort) {
        part += 1;
        if (Core.hasVisualPlace(opening)) {
          // The visual is shown in its place in the hero while it is being written. The page itself
          // is only given the visual once it has arrived, so a request that stops leaves the page as it was.
          writing = "visual";
          const visual = await attempt("visual", part, [...start, { role: "user", content: Prompts.visualStep(part, parts, plan) }],
            (text) => preview(part, "", Core.placeVisual(opening, text) + "\n"));
          if (visual) body = Core.placeVisual(opening, visual.text) + "\n";
          if (!visual || visual.cutShort) lost += 1;
        } else lost += 1;
      }
      writing = "body";
      for (let index = 0; index < groups.length && !cutShort; index += 1) {
        part += 1;
        const isLast = index === groups.length - 1;
        const step = Prompts.bodyStep(part, parts, groups[index], isLast, plan.footer, Core.buildDigest(plan.sections, index), plan.picks.detail, plan.picks.frame, Boolean(plan.picks.seam));
        const reply = await attempt("body", part, [...start, { role: "user", content: step }], (text) => preview(part, Core.balanced(Core.sectionsOf(text, false, false))));
        if (!reply) { lost += 1; continue; }
        // A part is closed before the next is added, so one that stopped early cannot swallow the parts after it.
        body += Core.balanced(Core.sectionsOf(reply.text, false, false)) + "\n";
        if (reply.cutShort) lost += 1;
      }
      const short = cutShort || lost > 0;
      await createSite({ name, description, brief: plan, html: head + "\n" + body + "</body></html>", label: short ? "Generated, cut short" : "Generated" });
      if (cutShort) say("The page was cut short at its first part, so the rest is missing. Go back and build again.", true);
      else if (lost) say(plural(lost, "part") + " of the page did not arrive whole. Keep it and finish it with notes, or go back and build again.", true);
      else {
        tell(builtLine());
        // A whole site opens moving. Its headings, its living ground and what follows the pointer play only in
        // Preview, and a page first seen held still was judged as if it had none of them.
        await setPreview(true);
      }
    } catch (error) {
      if (signal.reason === WENT_HOME) return;
      const stopped = error && error.code === "cancelled";
      // What the stopped request had written is added to the end, except a hero visual: that
      // belongs inside the hero, and half of one is left out.
      const arrived = body + (error && error.partial && writing !== "visual" ? Core.sectionsOf(error.partial, !body, false) : "");
      // A request that dies part-way has still written something. If it is enough to be
      // a page, it is kept as a site, so the wait was not for nothing.
      if (!stopped && arrived.length > 600) {
        try {
          await createSite({ name, description, brief: plan, html: head + "\n" + arrived, label: "Generated, cut short" });
          // Only a cause the owner can act on is worth repeating here.
          const cause = error.code === "upstream_error" ? "" : " " + messageFor(error);
          say("The build stopped part-way." + cause + " What arrived is kept as a site. Finish it with notes, or go back and build again.", true);
          return;
        } catch (failure) { /* too little arrived to be a page: fall through to the notice */ }
      }
      state.previewing = false;
      state.notice = stopped ? null : "The build stopped before the page was finished. " + messageFor(error) + " The direction is still here.";
      setMode("brief");
      say(state.notice || "Stopped. The direction is still here.", Boolean(state.notice));
    }
  }

  /** What to say when a build ends: how the page did against the rules that can be checked. */
  function builtLine() {
    const results = allChecks(liveDocument());
    const failed = results.filter((result) => !result.ok).length;
    return failed
      ? "Site built. " + (results.length - failed) + " of " + results.length + " checks pass. The rest are listed under Page, Checks."
      : "Site built. All " + results.length + " checks pass. Click any part to change it or pin a note.";
  }

  /** Errors that another attempt cannot fix: the owner stopped it, said no, or the limit was reached. */
  const FINAL_CODES = new Set(["cancelled", "refused", "not_granted", "rate_limited"]);

  /**
   * One part of a page, tried twice. A part that fails both times is left out and the build carries on, so
   * one bad request does not cost the whole page. Returns null then. Both ways of building use it.
   */
  async function attemptPart(step, part, parts, turns, signal, progress) {
    for (let go = 0; go < 2; go += 1) {
      try {
        return await writePart(step, turns, signal, progress);
      } catch (error) {
        if (FINAL_CODES.has(error && error.code)) throw error;
        // What the second try had written is kept when it is enough to be a section.
        if (go === 1) return error && error.partial && error.partial.length > 600 ? { text: error.partial, cutShort: true } : null;
        say("Part " + part + " of " + parts + " stopped. Trying it once more.");
      }
    }
    return null;
  }

  /**
   * One request for part of the page. A reply that is cut short, or a request that dies
   * after writing something, is continued once from where it stopped. A request that
   * fails hands back what had arrived, so the caller can decide whether to keep it.
   */
  async function writePart(step, turns, signal, progress) {
    let text = "";
    try {
      let unfinished = false;
      try {
        const first = await capabilities.sample(turns, tierOptions(step, signal, { onText: (update) => { text = update.text; progress(text); } }));
        text = first.text;
        unfinished = first.truncated;
      } catch (error) {
        if (FINAL_CODES.has(error && error.code) || text.length < 400) throw error;
        unfinished = true;
      }
      if (!unfinished) return { text, cutShort: false };
      // The request keeps no memory, so everything so far goes again with the partial reply.
      const more = [...turns, { role: "assistant", content: text }, { role: "user", content: Prompts.continuePrompt(text.slice(-400)) }];
      if (Core.byteLength(more.map((turn) => turn.content).join("")) >= 240 * 1024) return { text, cutShort: true };
      const before = text;
      const rest = await capabilities.sample(more, tierOptions(step, signal, { onText: (update) => { text = before + update.text.replace(/^\s*```[a-z]*\s*/i, ""); progress(text); } }));
      text = before + rest.text.replace(/^\s*```[a-z]*\s*/i, "");
      return { text, cutShort: rest.truncated };
    } catch (error) {
      const code = (error && error.code) || "upstream_error";
      if (code === "cancelled") throw error;
      // A declined request withdraws what it wrote, so none of it is kept.
      throw { code, reason: error && error.reason, partial: code === "refused" ? "" : text };
    }
  }

  /**
   * Makes a built page into a site record with its first version, cleaned and numbered, and holds the page
   * ready to show. Nothing is saved and nothing on screen changes. A page of a site of several pages also
   * carries which site it belongs to, its file name and its title.
   */
  function prepareSite({ name, description, brief, html, label, group, page, title }) {
    const doc = sanitiseDocument(html);
    if (!doc.body || doc.body.children.length === 0) throw { code: "empty_page" };
    // A part of the build may bring its own rules. They belong in the head, so that the
    // body holds only parts of the page that can be selected.
    for (const sheet of doc.body.querySelectorAll("style")) doc.head.append(sheet);
    if (doc.body.children.length === 0) throw { code: "empty_page" };
    // What the owner should be told about this build: icons the page named that do not exist.
    let report = null;
    if (Core.freeOf(brief)) {
      // A page designed the free way is its own from top to bottom. The tool marks it as being edited, gives each
      // typeface a link of its own, and draws in the icons the page named. It writes no frame and no look into it.
      Core.holdForEditing(doc);
      Core.splitFontLinks(doc);
      const icons = Core.drawIcons(doc);
      if (icons.missing.length || icons.unavailable) report = { missingIcons: icons.missing.slice(0, 40), iconsUnavailable: Boolean(icons.unavailable) };
      // A page can cut its own scroll animations loose. They are tied again here, and the owner is told only when there is something to tell.
      const scroll = Core.tieScrollMotion(doc);
      if (scroll.tied || scroll.loose || !scroll.checked) report = { ...(report || {}), scroll };
    } else {
      // The page's frame is written by the tool, from what the site was dealt. The example site and older sites were dealt none and stay a stack.
      Core.stampFrame(doc, brief && brief.picks);
      Core.writeIcons(doc);
    }
    Core.fillEmptyFrames(doc);
    Core.writeCredits(doc);
    for (const element of doc.querySelectorAll("[data-sn], [data-sn-set]")) {
      element.removeAttribute("data-sn");
      element.removeAttribute("data-sn-set");
    }
    const counter = { next: 1 };
    Core.stampParts(doc.body, counter);
    const clean = serialise(doc);
    const versionId = Core.newId("v");
    const site = {
      id: Core.newId("s"), name, description, brief: brief || null, ...(report ? { report } : {}), head: versionId,
      versions: [{ id: versionId, label, at: Date.now() }],
      nextPart: counter.next, notes: [], noteCount: 0, updatedAt: Date.now(),
      ...(group ? { group, page, title } : {}),
    };
    cacheVersion(versionId, clean);
    return { site, clean, versionId };
  }

  /**
   * Saves a built page as a site without opening it. A site of several pages is built one page after another,
   * and opening each as it was saved would change the screen under the owner each time.
   */
  function keepSite(built) {
    const { site, clean, versionId } = prepareSite(built);
    state.sites = [site, ...state.sites.filter((entry) => entry.id !== site.id)];
    queueWrite(async () => {
      const store = await storeReady;
      await store.saveVersion(site.id, versionId, clean);
      await store.saveSite(site);
    }, true);
    return site;
  }

  /** Keeps the record of a site of several pages, here and in the store. Gives the record as kept. */
  function keepGroup(group) {
    const kept = { ...group, updatedAt: Date.now() };
    state.groups = [kept, ...state.groups.filter((entry) => entry.id !== kept.id)];
    queueWrite(async () => {
      const store = await storeReady;
      if (store.saveSiteGroup) await store.saveSiteGroup(kept);
    });
    return kept;
  }

  /**
   * The pages of the site a record belongs to, in order, each with the record that holds it, or none where the
   * page is still to be built. A site of one page has none. Where the site's own record cannot be found, the
   * pages that were found stand for it, so the owner can still reach them.
   */
  function pagesOf(site) {
    if (!site || !site.group) return [];
    const records = state.sites.filter((entry) => entry.group === site.group);
    const group = state.groups.find((entry) => entry.id === site.group);
    if (group) return group.pages.map((page) => ({ file: page.file, title: page.title, record: records.find((entry) => entry.id === page.siteId) || null }));
    return records.map((record) => ({ file: record.page || "page", title: record.title || record.page || "Page", record }))
      .sort((first, second) => Number(second.file === "index") - Number(first.file === "index"));
  }

  async function createSite(built) {
    const { site, clean, versionId } = prepareSite(built);
    state.site = site;
    state.selected = null;
    state.previewing = false;
    state.tab = "design";
    state.mode = "site";
    renderAll();
    await showDocument(clean);
    state.headHtml = snapshot();
    renderAll();
    rememberLastSite(site.id);
    queueWrite(async () => (await storeReady).saveVersion(site.id, versionId, clean), true);
    saveSoon();
    lookForOverlaps(true);
  }

  const EXAMPLE_OPENED = "Example opened";
  // Why a request was stopped when the owner went home. It is an AbortError, as any stop is, so a request
  // stopped this way still reads as cancelled, and the code that stopped it can tell why.
  const WENT_HOME = new DOMException("The owner went home.", "AbortError");

  async function openExample() {
    // The example is copied once. Opening it again opens that copy, with whatever was changed in it.
    const copy = state.sites.find((site) => site.description === Demo.EXAMPLE_DESCRIPTION && site.versions[0] && site.versions[0].label === EXAMPLE_OPENED);
    if (copy) {
      await openSite(copy.id);
      return;
    }
    await createSite({
      name: Demo.EXAMPLE_BRIEF.name,
      description: Demo.EXAMPLE_DESCRIPTION,
      brief: Demo.EXAMPLE_BRIEF, html: Demo.EXAMPLE_SITE, label: EXAMPLE_OPENED,
    });
    say("This is an example site. Click any part to change it or pin a note.");
  }

  async function openSite(id) {
    const site = state.sites.find((entry) => entry.id === id);
    if (!site) return;
    await flushEdit();
    flushSave();
    // A version that was too large to save leaves a record with no page behind it. The
    // newest version that did save is shown instead, so the site can always be opened.
    const headIndex = site.versions.findIndex((version) => version.id === site.head);
    let head = site.head;
    let html = null;
    for (let index = headIndex >= 0 ? headIndex : site.versions.length - 1; index >= 0 && html === null; index -= 1) {
      head = site.versions[index].id;
      html = await versionHtml(site, head);
    }
    if (html === null) { say("None of that site's versions could be loaded.", true); return; }
    const fellBack = head !== site.head;
    state.site = fellBack ? { ...site, head } : site;
    state.selected = null;
    state.changes = [];
    state.tab = "design";
    state.mode = "site";
    renderAll();
    await showDocument(html);
    state.headHtml = snapshot();
    renderAll();
    rememberLastSite(site.id);
    say(fellBack ? "The latest version of " + site.name + " was never saved, so an earlier one is shown." : "Opened " + site.name + (site.title ? ", " + site.title : "") + ".", fellBack);
    lookForOverlaps(true);
  }

  async function goHome() {
    // The reason lets the stopped request see that the owner went home, so it leaves the screen alone.
    if (["asking", "building", "sending"].includes(state.mode) && state.request) state.request.abort(WENT_HOME);
    await flushEdit();
    flushSave();
    state.site = null;
    state.selected = null;
    state.changes = [];
    state.notice = null;
    state.previewing = false;
    state.draft = { description: "", brief: null };
    rememberLastSite("");
    setMode("start");
    say("");
  }

  function renameSite() {
    const name = nameInput.value.trim().slice(0, 80);
    if (!state.site || !name) { nameInput.value = state.site ? state.site.name : ""; return; }
    state.site = { ...state.site, name };
    // A site of several pages has one name. It is kept on the site's own record and on every page.
    if (state.site.group) {
      const group = state.groups.find((entry) => entry.id === state.site.group);
      if (group) keepGroup({ ...group, name });
      const others = state.sites.filter((entry) => entry.group === state.site.group && entry.id !== state.site.id).map((entry) => ({ ...entry, name }));
      state.sites = state.sites.map((entry) => others.find((other) => other.id === entry.id) || entry);
      for (const other of others) queueWrite(async () => (await storeReady).saveSite(other));
    }
    saveSoon();
    say("Renamed to " + name + ".");
  }

  function deleteSite(site) {
    if (state.armedDelete !== site.id) {
      state.armedDelete = site.id;
      renderHome();
      say("Press again to delete " + site.name + " and all its " + (site.group ? "pages" : "versions") + ". This cannot be undone.", true);
      return;
    }
    state.armedDelete = null;
    // A site of several pages goes whole: every page, then the site's own record.
    const records = site.group ? state.sites.filter((entry) => entry.group === site.group) : [site];
    const gone = new Set(records.map((record) => record.id));
    state.sites = state.sites.filter((entry) => !gone.has(entry.id));
    for (const record of records) for (const version of record.versions) versionCache.delete(version.id);
    if (gone.has(lastSiteId())) rememberLastSite("");
    if (site.group) state.groups = state.groups.filter((entry) => entry.id !== site.group);
    queueWrite(async () => {
      const store = await storeReady;
      for (const record of records) await store.deleteSite(record);
      if (site.group && store.deleteSiteGroup) await store.deleteSiteGroup(site.group);
    });
    renderHome();
    say("Deleted " + site.name + ".");
  }

  // ---------------------------------------------------------------- preview, export, install

  /**
   * Preview shows the site as a visitor gets it: the frame scrolls on its own, motion runs
   * and the pointer reaches the page. It is a copy. The page being edited is kept aside and
   * put back on the way out, so nothing Preview does to the copy is ever saved.
   */
  async function setPreview(on) {
    if (state.preview === on) return;
    if (on) {
      await flushEdit();
      if (!liveDocument()) return;
      const kept = snapshot();
      const place = stage.scrollTop / (state.scale || 1);
      state.previewHtml = kept;
      state.preview = true;
      stage.scrollTop = 0;
      if (!(await loadPreview(place))) return;
    } else {
      const place = frame.contentWindow ? frame.contentWindow.scrollY * (state.scale || 1) : 0;
      await showDocument(state.previewHtml);
      stage.scrollTop = place;
    }
    renderAll();
    say(!on ? "" : asksForLessMotion() && !state.playMotion
      ? "Preview. This computer asks for less motion, so the site holds still apart from what follows your own scrolling and clicking, as it will for any visitor who asks the same. Press the play button beside Preview to see it move."
      : asksForLessMotion()
        ? "Preview, with the motion playing. This computer asks for less motion, and a visitor who asks the same gets the site held still, apart from what follows their own scrolling and clicking. The pause button beside Preview holds it still here too."
        : "Preview. Scroll, and move the pointer over the site, to see the motion. Press Edit to carry on.");
  }

  function asksForLessMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /** Loads the copy Preview shows, scrolled to `place`, and follows the pointer on it. */
  async function loadPreview(place) {
    const loading = loadFrame(Core.previewPage(state.previewHtml, state.playMotion), true);
    const mine = state.frameLoads;
    await loading;
    // Edit may have been pressed while the copy was loading. The frame then holds the page being edited, which is never followed.
    if (!state.preview || state.frameLoads !== mine) return false;
    const doc = liveDocument();
    // The page cannot run script, so the pointer is followed from out here.
    if (doc && window.SiteNotesMotion) state.stopFollowing = window.SiteNotesMotion.follow(doc, state.playMotion);
    if (frame.contentWindow) frame.contentWindow.scrollTo(0, place);
    return true;
  }

  /** Shows the motion in Preview on a computer that asks for less of it, or holds the page still again. */
  async function setPlayMotion(on) {
    state.playMotion = on;
    if (state.preview) await loadPreview(frame.contentWindow ? frame.contentWindow.scrollY : 0);
    renderAll();
    say(on ? "Playing the motion in Preview. A visitor who asks for less motion still gets the site held still, apart from what follows their own scrolling and clicking." : "Holding the site still, as this computer asks. What follows your own scrolling and clicking still works.");
  }

  /** Saves a site of several pages as one zip file, each page under its own file name, the first as index.html. */
  async function exportWholeSite() {
    await setPreview(false);
    await flushEdit();
    const pages = pagesOf(state.site);
    const files = [];
    let missing = 0;
    let unread = 0;
    for (const page of pages) {
      if (!page.record) continue;
      // The open page is taken as it stands on screen. The others are taken as they were last saved.
      const html = page.record.id === state.site.id ? snapshot() : await versionHtml(page.record, page.record.head);
      if (html === null) { unread += 1; continue; }
      const cleaned = await Core.cleanExport(html);
      missing += cleaned.missing;
      files.push({ name: page.file + ".html", text: cleaned.html });
    }
    const filename = (state.site.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "site") + ".zip";
    const data = new Blob([Core.zipStore(files)], { type: "application/zip" });
    try {
      if (capabilities.downloads) {
        await capabilities.downloads.save({ filename, data });
      } else {
        const link = make("a", { href: URL.createObjectURL(data), download: filename });
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      }
      const left = pages.length - files.length - unread;
      say("Saved " + filename + " with " + plural(files.length, "page") + "." +
        (left ? " " + plural(left, "page") + " of the site " + (left === 1 ? "is" : "are") + " not in it, because " + (left === 1 ? "it is" : "they are") + " not built." : "") +
        (unread ? " " + plural(unread, "page") + " could not be read from the store and " + (unread === 1 ? "is" : "are") + " not in it." : "") +
        (missing ? " " + plural(missing, "uploaded image") + " could not be copied in and will not show." : ""), left > 0 || unread > 0 || missing > 0);
    } catch (error) {
      say(error && error.code === "declined" ? "Not saved: you declined the file." : "The file could not be saved in this view.", true);
    }
  }

  async function exportSite() {
    if (!state.site) return;
    if (pagesOf(state.site).filter((page) => page.record).length > 1) { await exportWholeSite(); return; }
    await setPreview(false);
    await flushEdit();
    const { html, missing } = await Core.cleanExport(snapshot());
    const filename = (state.site.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "site") + ".html";
    try {
      if (capabilities.downloads) {
        await capabilities.downloads.save({ filename, data: html });
      } else {
        const link = make("a", { href: URL.createObjectURL(new Blob([html], { type: "text/html" })), download: filename });
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      }
      // A saved page still shows its marked blanks, so the owner is told how many are left to fill.
      const blanks = liveDocument().querySelectorAll(".fill").length;
      say(missing
        ? "Saved " + filename + ", but " + plural(missing, "uploaded image") + " could not be copied into it and will not show."
        : "Saved " + filename + "." + (blanks ? " It still has " + plural(blanks, "marked blank") + " to fill in." : ""), missing > 0 || blanks > 0);
    } catch (error) {
      say(error && error.code === "declined" ? "Not saved: you declined the file." : "The file could not be saved in this view.", true);
    }
  }

  function drawIcon() {
    const canvas = make("canvas", { width: "256", height: "256" });
    const pen = canvas.getContext("2d");
    pen.fillStyle = "#1c1c1a";
    pen.fillRect(0, 0, 256, 256);
    pen.fillStyle = "#ffd43b";
    pen.beginPath();
    pen.moveTo(72, 44); pen.lineTo(184, 44); pen.quadraticCurveTo(212, 44, 212, 72); pen.lineTo(212, 142);
    pen.lineTo(142, 212); pen.lineTo(72, 212); pen.quadraticCurveTo(44, 212, 44, 184); pen.lineTo(44, 72); pen.quadraticCurveTo(44, 44, 72, 44);
    pen.fill();
    pen.fillStyle = "#e0b300";
    pen.beginPath();
    pen.moveTo(212, 142); pen.lineTo(170, 142); pen.quadraticCurveTo(142, 142, 142, 170); pen.lineTo(142, 212);
    pen.fill();
    pen.strokeStyle = "#2b2300";
    pen.lineWidth = 14;
    pen.lineCap = "round";
    pen.beginPath();
    pen.moveTo(82, 94); pen.lineTo(170, 94);
    pen.moveTo(82, 128); pen.lineTo(140, 128);
    pen.stroke();
    return canvas.toDataURL("image/png");
  }

  async function prepareDesktop(desktop) {
    if (!desktop) return;
    capabilities.desktop = desktop;
    const quietly = (promise) => promise && promise.catch(() => undefined);
    if (desktop.app && desktop.app.dock) quietly(desktop.app.dock.setIcon(drawIcon()));
    // The same options every time: different ones rebuild the window and reload the page.
    if (desktop.window) quietly(desktop.window.setOptions({ width: 1440, height: 900, minWidth: 760, minHeight: 540 }));
    if (desktop.install && (await desktop.install.state().catch(() => "unavailable")) === "available") {
      state.installable = true;
      renderTopbar();
    }
  }

  async function installApp() {
    const desktop = capabilities.desktop;
    if (!desktop || !desktop.install) return;
    const outcome = await desktop.install.request().catch(() => "failed");
    if (outcome === "installed") { state.installable = false; renderTopbar(); say("Installing Opal as an app."); }
    else if (outcome !== "cancelled") say("The app could not be installed from this view.", true);
  }

  // ---------------------------------------------------------------- drawing the app

  function setMode(mode) {
    // A request's record of work starts when its waiting screen is come to from another screen.
    if ((mode === "asking" || mode === "building") && state.mode !== mode) state.work = { began: Date.now(), lines: [] };
    state.mode = mode;
    state.armedDelete = null;
    renderAll();
  }

  function renderAll() {
    const shown = view();
    byId("app").dataset.view = shown;
    // The first screen has a look of its own, whatever theme the editor is in, and the page behind the tool takes it too.
    document.documentElement.dataset.view = shown;
    byId("home").hidden = shown !== "home";
    byId("canvas").hidden = shown !== "studio";
    byId("review").hidden = shown !== "review";
    byId("device").className = "device" + (state.width === "tablet" ? " is-tablet" : state.width === "phone" ? " is-phone" : "");
    const slug = state.site ? state.site.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : "new-site";
    // A page of a site of several pages shows the file name it is saved under.
    const ownPage = pagesOf(state.site).find((page) => page.record && page.record.id === state.site.id);
    byId("address").textContent = (ownPage ? ownPage.file : slug || "site") + ".html";
    renderTopbar();
    renderRail();
    renderHome();
    renderPanel();
    renderReview();
    renderCrumbs();
    if (shown === "studio") fitFrame();
    refreshMarks();
  }

  function renderTopbar() {
    const bar = byId("topbar");
    const shown = view();
    const site = state.site;
    const busy = ["asking", "building", "sending"].includes(state.mode);
    const pieces = [make("button", { type: "button", class: "brand", title: "All sites", "aria-label": "Opal: all sites", onclick: goHome },
      brandMark(), make("span", { class: "brand-name", text: "Opal" }))];

    if (shown === "studio" && site) {
      if (document.activeElement !== nameInput) nameInput.value = site.name;
      const editing = state.mode === "site";
      pieces.push(make("span", { class: "divider" }),
        make("button", { type: "button", class: "crumb-link", onclick: goHome }, icon("LayoutGrid"), make("span", { text: "Sites" })),
        make("span", { class: "crumb-sep", text: "/" }), nameInput);
      // A site of several pages shows them here. Choosing one opens it, and a page that is not built says so.
      const pages = pagesOf(site);
      if (pages.length) {
        pieces.push(selectInput("page-switch", pages.map((page) => [page.record ? page.record.id : "missing:" + page.file, page.title + (page.record ? "" : " (not built)")]), site.id,
          (value) => {
            if (!editing) { renderTopbar(); return; }
            if (value.startsWith("missing:")) { say("That page is not built yet. The hammer beside this list builds the missing pages.", true); renderTopbar(); return; }
            openSite(value);
          }, "The pages of this site"));
        if (pages.some((page) => !page.record) && capabilities.sample && state.groups.some((entry) => entry.id === site.group)) {
          pieces.push(button("Build the missing pages", { icon: "Hammer", iconOnly: true, kind: "quiet", disabled: !editing, onclick: buildMissingPages }));
        }
      }
      pieces.push(make("span", { class: "topbar-spacer" }));
      pieces.push(make("div", { class: "topbar-group" },
        button("Undo", { icon: "Undo2", iconOnly: true, kind: "quiet", disabled: !editing || state.preview || (!Core.neighbourVersion(site, -1) && !state.pendingEdit), onclick: () => stepVersion(-1) }),
        button("Redo", { icon: "Redo2", iconOnly: true, kind: "quiet", disabled: !editing || state.preview || !Core.neighbourVersion(site, 1), onclick: () => stepVersion(1) }),
        make("span", { class: "divider" }),
        segmented("Preview width", DEVICES, state.width, (width) => { state.width = width; renderAll(); setTimeout(() => { fitFrame(); refreshMarks(); }, 60); }),
        make("span", { class: "divider" }),
        segmented("Mode", [{ value: "edit", label: "Edit" }, { value: "preview", label: "Preview" }], state.preview ? "preview" : "edit",
          (mode) => { if (editing) setPreview(mode === "preview"); })));
      if (state.preview && asksForLessMotion()) {
        // The bar has no room for another worded button at a desktop width, so this one is its icon, named for readers and on hover.
        pieces.push(button(state.playMotion ? "Hold the site still" : "Play motion", { icon: state.playMotion ? "Pause" : "Play", iconOnly: true, onclick: () => setPlayMotion(!state.playMotion) }));
      }
      pieces.push(make("span", { class: "topbar-spacer" }));
      pieces.push(make("span", { class: "chip", id: "save-state", role: "status" }));
      if (capabilities.downloads || Core.DEMONSTRATION) pieces.push(button("Export", { icon: "Download", disabled: !editing, onclick: exportSite, title: "Save the site as a file" }));
      const waiting = pendingNotes().length;
      pieces.push(busy
        ? button("Stop", { icon: "Square", onclick: () => state.request && state.request.abort() })
        : button(Prompts.LABELS.send, { icon: "Send", kind: "primary", count: waiting, disabled: !editing || !waiting || !capabilities.sample, onclick: sendNotes }));
    } else {
      pieces.push(make("span", { class: "topbar-spacer" }));
      if (shown === "home" && state.mode === "start") {
        pieces.push(make("nav", { class: "topbar-links", "aria-label": "On this page" },
          [["Your sites", "start-sites"], ["How a site is made", "start-made"], ["Checks", "start-checks"]].map(([words, id]) =>
            make("button", { type: "button", class: "crumb-link", text: words, onclick: () => scrollToPart(id) }))),
          button("New site", { onclick: () => { const box = byId("describe"); if (box) { scrollToPart("describe"); box.focus({ preventScroll: true }); } } }));
      }
      if (shown === "studio" && busy) pieces.push(button("Stop", { icon: "Square", onclick: () => state.request && state.request.abort() }));
      if (shown === "review") pieces.push(make("span", { class: "chip", text: plural(state.changes.length, "change") + " to review" }));
    }
    if (state.installable) pieces.push(button("Install app", { icon: "MonitorDown", kind: "quiet", onclick: installApp }));
    bar.replaceChildren(...pieces);
    refreshSaveChip(false);
  }

  /** The icon that goes beside a version, from what the change was. */
  function versionIcon(label) {
    if (/^Applied/.test(label)) return "StickyNote";
    if (/^Randomised/.test(label)) return "Dices";
    if (/^(Generated|Example)/.test(label)) return "Wand";
    if (/^Went back/.test(label)) return "Undo2";
    if (/^Deleted/.test(label)) return "Trash2";
    if (/^Duplicated/.test(label)) return "Copy";
    if (/image/i.test(label)) return "Image";
    return "Pencil";
  }

  function layerIcon(part) {
    const tag = part.localName.toLowerCase();
    if (tag === "img" || tag === "svg" || tag === "picture" || tag === "figure") return "Image";
    if (/^(h[1-6]|p|span|a|li|strong|em|small|label|blockquote|th|td|button)$/.test(tag) && part.children.length === 0) return "Type";
    return "Square";
  }

  /** One row of the layers tree, and the rows under it when it is open. */
  function layerRows(part, depth, noted, rows) {
    const id = part.getAttribute("data-sn");
    const children = [...part.children].filter((child) => child.hasAttribute("data-sn"));
    const open = state.openLayers.has(id);
    const twist = make("span", { class: "twist" + (open ? " is-open" : "") }, children.length ? icon("ChevronRight") : null);
    if (children.length) {
      twist.addEventListener("click", (event) => {
        event.stopPropagation();
        if (open) state.openLayers.delete(id); else state.openLayers.add(id);
        renderRail();
      });
    }
    const line = make("button", {
      type: "button", class: "layer", "aria-current": String(id === state.selected), "aria-expanded": children.length ? String(open) : null,
      onclick: () => { select(id); const chosen = selectedPart(); if (chosen) bringIntoView(chosen); },
    }, twist, icon(layerIcon(part)), make("span", { class: "name", text: describe(part) }), noted.has(id) ? make("span", { class: "noted", title: "Has a note" }) : null);
    line.style.paddingLeft = 4 + depth * 12 + "px";
    line.addEventListener("pointerenter", () => { if (state.hovered !== id) { state.hovered = id; refreshMarks(); } });
    rows.push(make("li", null, line));
    if (open) for (const child of children) layerRows(child, depth + 1, noted, rows);
  }

  function renderRail() {
    const rail = byId("rail");
    const site = state.site;
    if (view() !== "studio" || !site) { rail.replaceChildren(); return; }
    const editing = state.mode === "site" && !state.preview;
    const doc = liveDocument();
    const scrolled = rail.querySelector(".rail-body") ? rail.querySelector(".rail-body").scrollTop : 0;
    let body;
    if (state.railTab === "history") {
      const versions = [...site.versions].reverse();
      body = make("ol", { class: "history" }, versions.map((version) => make("li", null,
        make("button", { type: "button", "aria-current": String(version.id === site.head), disabled: !editing, title: version.label, onclick: () => goToVersion(version.id) },
          make("span", { class: "mark" }, icon(versionIcon(version.label))), make("span", { class: "label", text: version.label }), make("span", { class: "when", text: clock(version.at) })))));
    } else if (!editing || !doc || !doc.body) {
      body = make("p", { class: "rail-empty", text: "Layers show here while you are editing." });
    } else {
      // The parts around the selection are opened, so the selected row is always in the tree.
      for (let node = selectedPart(); node && node.parentElement; node = node.parentElement) {
        const parentId = node.parentElement.getAttribute && node.parentElement.getAttribute("data-sn");
        if (parentId) state.openLayers.add(parentId);
      }
      const noted = new Set(pendingNotes().map((note) => note.target));
      const rows = [];
      for (const child of doc.body.children) if (child.hasAttribute("data-sn")) layerRows(child, 0, noted, rows);
      body = make("ol", { class: "layers" }, rows);
      body.addEventListener("pointerleave", () => { state.hovered = null; refreshMarks(); });
    }
    const bodyNode = make("div", { class: "rail-body" }, body);
    rail.replaceChildren(
      make("div", { class: "rail-head" },
        segmented("Left panel", [{ value: "layers", label: "Layers" }, { value: "history", label: "History" }], state.railTab,
          (tab) => { state.railTab = tab; renderRail(); }),
        make("span", { class: "rail-count", text: state.railTab === "history" ? site.versions.length + " of " + Core.MAXIMUM_VERSIONS : doc ? doc.querySelectorAll("[data-sn]").length + " parts" : "" })),
      bodyNode);
    bodyNode.scrollTop = scrolled;
  }

  /** The paper, ink and accent of the theme a site was dealt, as colours a card can be painted with. */
  function themeColours(brief) {
    const theme = brief && brief.picks ? Core.dealtTheme(brief.picks) : null;
    if (!theme) return null;
    const hex = (name, fallback) => {
      const found = new RegExp("--color-" + name + ":\\s*([^;]+);").exec(theme.tokens);
      const colour = found ? Core.readColour(found[1]) : null;
      return colour ? colour.hex : fallback;
    };
    return { paper: hex("paper", "#ececea"), surface: hex("paper-2", "#e2e2df"), ink: hex("ink", "#1a1a19"), accent: hex("accent", "#ffd43b") };
  }

  // What each level of motion means, in the words the direction shows.
  const MOTION_WORDS = {
    measured: "Measured. Parts arrive as you scroll, one picture drifts, and the hero moves the way its form does.",
    strong: "Strong. All of that, more movement in the hero, and one section that stays on screen while its steps play.",
    full: "Full. Everything in Strong, plus a second 3D object that turns as you scroll, a moving strip or floating parts, and pictures that wipe in.",
  };

  /** The rows for the direction of a page built the kit way: what it is built round, then its beats. */
  function kitBriefRows(brief) {
    const Kit = window.SiteNotesKit;
    const text = (value) => (typeof value === "string" ? value : "");
    const kit = brief.picks.kit;
    const set = Kit.findSet(kit.typeSet);
    const spine = brief.spine && typeof brief.spine === "object" ? brief.spine : {};
    const sections = Array.isArray(brief.sections) ? brief.sections.filter((section) => section && text(section.name)) : [];
    const words = sections.reduce((sum, section) => sum + (Number(section.words) || 0), 0);
    const subjectOf = (file) => { const photo = Core.STOCK_PHOTOS.find((entry) => entry.file === file); return photo ? photo.subject : ""; };
    const photographs = sections.flatMap((section) => [text(section.photo), ...(Array.isArray(section.photos) ? section.photos : [])]).filter(Boolean).map(subjectOf).filter(Boolean);
    const look = [kit.ground === "light" ? "Mostly light" : "Mostly dark", { sharp: "sharp corners", round: "round corners", soft: "soft corners" }[kit.shape],
      { fill: "filled cards", rule: "ruled cards", line: "outlined cards" }[kit.cards], kit.heads === "left" ? "headings to the left" : "headings centred", kit.type === "large" ? "large type" : "compact type"].filter(Boolean).join(", ");
    return [
      ["Kind of page", text(brief.form) + (text(brief.why) ? ": " + brief.why : ""), true],
      ["Built round", text((brief.centrepiece || {}).what), true],
      ["How it is drawn", text((brief.centrepiece || {}).drawn), true],
      ["How it moves", text((brief.centrepiece || {}).moves), true],
      ["What stays on screen", [text(spine.holds), Kit.findForm(brief.form) && Kit.findForm(brief.form).stays ? "It sits " + ({ right: "on the right", top: "across the top", dock: "docked at the foot" }[kit.stay] || "on the left") + "." : ""].filter(Boolean).join(" "), true],
      ["Typefaces", set.name + ": " + [set.display[0], set.body[0], set.label[0]].join(", ")],
      ["Look", look],
      ["A visitor comes to", text(brief.picks.job)],
      ["Main action", text(spine.action)],
      ["Signature", text(brief.signature), true],
      ["Size", sections.length ? plural(sections.length, "beat") + (words ? ", about " + words.toLocaleString("en-GB") + " words" : "") : ""],
      ["Changed from the deal", text(brief.changed), true],
    ].filter((entry) => entry[1]).map((entry) => make("div", { class: entry[2] ? "wide" : null }, make("dt", { text: entry[0] }), make("dd", { text: entry[1] })))
      .concat(sections.length ? [make("div", { class: "wide" }, make("dt", { text: "Beats, in order" }),
        make("dd", null, sections.map((section) => make("div", { text: (text(section.at) ? section.at + " " : "") + section.name + " (" + section.tone + (section.proof === true ? ", with blanks to fill" : "") + ")" + (text(section.content) ? ": " + section.content : "") }))))] : [])
      .concat([make("div", { class: "wide" }, make("dt", { text: "Photographs" }),
        make("dd", null, photographs.length ? photographs.map((subject) => make("div", { text: subject })) : make("div", { text: "None from the library. What the page shows is built in the page." })))]);
  }

  /** The rows for the direction of a page designed the free way: the design as it was written, then its photographs. */
  function freeBriefRows(brief) {
    const subjectOf = (file) => { const photo = Core.STOCK_PHOTOS.find((entry) => entry.file === file); return photo ? photo.subject : ""; };
    const photographs = (Array.isArray(brief.picks.photos) ? brief.picks.photos : []).map(subjectOf).filter(Boolean);
    const paragraphs = String(brief.design || "").split(/\n+/).map((paragraph) => paragraph.trim()).filter(Boolean);
    // What the look at the library gave, in counts. The reasons are in the record and not on this screen.
    const sight = brief.picks.sight && typeof brief.picks.sight === "object" ? brief.picks.sight : null;
    const passed = sight && Array.isArray(sight.passed) ? sight.passed.length : 0;
    const seen = !sight ? ""
      : sight.fell ? "The library's photographs were not looked at first, so the design was offered them by their tags. " + sight.fell
        : plural(Number(sight.looked) || 0, "photograph") + " looked at, " + passed + (passed === 1 ? " passes" : " pass") + " as this business's own." +
          (Number(sight.matched) > Number(sight.looked) ? " " + (sight.matched - sight.looked) + " more matched and were not looked at." : "");
    // What research looked at before the design was written, so the owner can see where it looked. A design made with no research says so.
    const research = brief.picks.research && typeof brief.picks.research === "object" ? brief.picks.research : {};
    const sources = Array.isArray(research.sources) ? research.sources : [];
    const looked = sources.length || research.skipped
      ? make("div", { class: "wide" }, make("dt", { text: "Sites looked at first" }),
        make("dd", null, [
          ...sources.map((source) => make("p", { text: source.host + (source.seen ? " (read, with " + plural(source.seen, "screenshot") + ", seen as a " + (Prompts.seenWide(source) ? "wide screen" : "phone") + " shows it)" : " (read, no screenshots)") + ". " + source.note })),
          // The browser takes its pictures at the width of its own pane. The owner is the only one who can widen it.
          sources.some((source) => source.seen && !Prompts.seenWide(source)) ? make("p", { class: "notice", text: "The app's browser pane was narrow, so research saw these sites as a phone shows them and could not tell how they are arranged on a wide screen. To let it see that, drag the browser pane wide before the next design." }) : null,
          research.skipped ? make("p", { class: "notice is-alert", text: research.skipped + (sources.length ? "" : " This design comes from what the model already knew.") }) : null,
        ].filter(Boolean)))
      : null;
    // The ways the page could have been put together, and the one it took. The owner sees the choice, not only its result.
    const free = Core.freeOf(brief) || {};
    const ways = Array.isArray(free.ways) ? free.ways.filter(Boolean) : [];
    const considered = ways.length
      ? make("div", { class: "wide" }, make("dt", { text: "Ways this page could be put together" }),
        make("dd", null, [...ways.map((way, index) => make("p", { text: (index + 1) + ". " + way })), free.way ? make("p", { text: "Chosen: " + free.way }) : null].filter(Boolean)))
      : null;
    // What was asked for, not what came out: the classic page is what a design usually gives when left alone, and
    // nothing forces it. A site saved before the choice existed has none, and says nothing.
    const asked = free.arrangement === "classic" ? "Left to the design. It was not asked for other ways to put the page together, which usually gives the classic page."
      : free.arrangement === "different" ? "A different arrangement from the classic page, as you asked." : "";
    const arranged = asked ? make("div", { class: "wide" }, make("dt", { text: "Arrangement" }), make("dd", null, make("p", { text: asked }))) : null;
    // A showpiece shows the openings it could have had and the one it took, as a different arrangement shows its ways.
    const openings = Array.isArray(free.openings) ? free.openings.filter(Boolean) : [];
    const opened = free.showpiece === true
      ? make("div", { class: "wide" }, make("dt", { text: "A showpiece, as you asked. Ways it could open" }),
        make("dd", null, [...openings.map((opening, index) => make("p", { text: (index + 1) + ". " + opening })), free.opening ? make("p", { text: "Chosen: " + free.opening }) : null].filter(Boolean)))
      : null;
    // The pages of a site of several pages, as the design named them.
    const named = Prompts.sitePages(brief);
    const pagesRow = named.length
      ? make("div", { class: "wide" }, make("dt", { text: "The " + named.length + " pages" }),
        make("dd", null, named.map((page) => make("p", { text: page.title + " (" + page.file + ".html). " + page.holds +
          (page.moves ? " What moves: " + page.moves : "") + (Array.isArray(page.photos) ? " " + plural(page.photos.length, "photograph") + "." : "") }))))
      : null;
    return [
      looked,
      arranged,
      considered,
      opened,
      pagesRow,
      make("div", { class: "wide" }, make("dt", { text: "The design" }), make("dd", null, paragraphs.map((paragraph) => make("p", { text: paragraph })))),
      make("div", { class: "wide" }, make("dt", { text: "Photographs" }),
        make("dd", null, [seen ? make("p", { text: seen }) : null,
          ...(photographs.length ? photographs.map((subject) => make("div", { text: subject }))
            : [make("div", { text: (passed ? "The design uses none of them." : "None from the library.") + " What the page shows is drawn in the page." })])].filter(Boolean))),
    ].filter(Boolean);
  }

  function briefRows(brief) {
    if (!brief || !brief.picks) return earlierBriefRows(brief || {});
    if (Core.freeOf(brief)) return freeBriefRows(brief);
    if (Core.kitOf(brief)) return kitBriefRows(brief);
    const text = (value) => (typeof value === "string" ? value : "");
    const picks = brief.picks;
    const theme = Core.dealtTheme(picks);
    const hero = brief.hero && typeof brief.hero === "object" ? brief.hero : {};
    const subjectOf = (file) => { const photo = Core.STOCK_PHOTOS.find((entry) => entry.file === file); return photo ? photo.subject : ""; };
    const rows = [
      ["Theme", text(picks.themeName) + (theme ? ": " + theme.material : ""), true],
      ["Colours", text(picks.colourway)],
      ["Second colour", Core.colourName(picks.second) ? Core.colourName(picks.second)[0].toUpperCase() + Core.colourName(picks.second).slice(1) + ", as a field of its own" : ""],
      ["Edges between grounds", { slant: "Cut on a slant that rises to the right", "slant-back": "Cut on a slant that rises to the left", hard: "Straight" }[picks.seam] || ""],
      ["Type size", { quiet: "Quiet: a small headline, the visual leads", standard: "Standard", loud: "Loud: a very large headline" }[picks.scale] || ""],
      ["Ground detail", { grid: "A fine grid", dots: "Fine dots", lines: "Fine diagonal lines", rings: "Fine rings", grain: "A paper grain", contour: "Contour lines", blooms: "Soft blooms of the accent" }[picks.detail] || ""],
      ["Headline face", theme ? theme.display.face : ""],
      ["Living ground", { flow: "A slow liquid light", orb: "A rounded form that turns with the pointer", grid: "Dots that swell round the pointer", waves: "Fine drifting ribbons" }[picks.shader] || ""],
      ["Page kind", { continuous: "Continuous: one field from top to bottom, in long chapters", pane: "Two panes: a side pane that stays, one column beside it" }[picks.frame] || "Stack: separate sections down the page"],
      ["Page shape", text(picks.shape)],
      ["Motion", MOTION_WORDS[picks.motion] || "", true],
      ["Hero", [text(picks.hero), text(hero.visual)].filter(Boolean).join(": "), true],
      ["Headline", text(hero.headline), true],
      ["Under it", text(hero.sentence), true],
      ["Buttons", [text(hero.primary_action), text(hero.secondary_action)].filter(Boolean).join(", then ")],
      ["A visitor comes to", text(picks.job)],
      ["Navigation", text(picks.nav)],
      ["Footer", text(picks.footer)],
      ["Signature", text(brief.signature), true],
      ["Left out this time", Array.isArray(picks.skip) ? picks.skip.join(" and ") : ""],
      ["Changed from the deal", text(brief.changed), true],
    ].filter((entry) => entry[1]).map((entry) => make("div", { class: entry[2] ? "wide" : null }, make("dt", { text: entry[0] }), make("dd", { text: entry[1] })));
    const colours = themeColours(brief);
    if (colours) {
      const swatch = (label, value) => { const chip = make("i"); chip.style.background = value; return make("span", { class: "swatch" }, chip, label + " " + value); };
      rows.push(make("div", { class: "wide" }, make("dt", { text: "Palette" }),
        make("dd", { class: "swatches" }, swatch("Paper", colours.paper), swatch("Surface", colours.surface), swatch("Ink", colours.ink), swatch("Accent", colours.accent))));
    }
    const sections = Array.isArray(brief.sections) ? brief.sections.filter((section) => section && text(section.name)) : [];
    if (sections.length) {
      // What each section is built as: its composition, the ground it sits on when that is not the page's own, and whether its facts are blanks to fill.
      const built = (section) => [text(section.composition), ["alt", "accent", "inverse"].includes(section.ground) ? "on the " + section.ground + " ground" : "", section.proof === true ? "proof, with blanks to fill" : ""].filter(Boolean).join(", ");
      const words = sections.reduce((sum, section) => sum + (Number(section.words) || 0), 0);
      if (words) rows.push(make("div", null, make("dt", { text: "Size" }), make("dd", { text: plural(sections.length, "section") + ", about " + words.toLocaleString("en-GB") + " words" })));
      rows.push(make("div", { class: "wide" }, make("dt", { text: "Sections, in order" }),
        make("dd", null, sections.map((section) => make("div", { text: section.name + (built(section) ? " (" + built(section) + ")" : "") + (text(section.content) ? ": " + section.content : "") })))));
    }
    const photographs = [text(hero.photo), ...sections.map((section) => text(section.photo))].filter(Boolean).map(subjectOf).filter(Boolean);
    rows.push(make("div", { class: "wide" }, make("dt", { text: "Photographs" }),
      make("dd", null, photographs.length
        ? photographs.map((subject) => make("div", { text: subject }))
        : make("div", { text: picks.material === "product" ? "None. The product is built on the page." : "None in the library fit this subject, so what the page shows is built in the page. Add your own in the editor." }))));
    return rows;
  }

  /** The rows for a direction saved before sites were built from a dealt theme. */
  function earlierBriefRows(brief) {
    const text = (value) => (typeof value === "string" ? value : "");
    const type = brief.type || {};
    const palette = brief.palette || {};
    const ground = palette.ground || {};
    const accent = palette.accent || {};
    const swatch = (label, value) => {
      if (!Core.isHex(text(value))) return null;
      const chip = make("i");
      chip.style.background = value;
      return make("span", { class: "swatch" }, chip, label + " " + value.toLowerCase());
    };
    const hero = brief.hero || {};
    const pictures = brief.pictures || {};
    const blueprint = brief.blueprint || {};
    const visual = brief.visual || {};
    const positioning = brief.positioning || {};
    const actions = [text(hero.primary_action), text(hero.secondary_action)].filter(Boolean).join(", then ");
    const rows = [
      ["Design read", text(brief.design_read), true],
      ["Headline", text(hero.headline), true],
      ["Under it", text(hero.subtext), true],
      ["Buttons", actions],
      ["The page must", text(brief.job)],
      ["Blueprint", [text(blueprint.name), text(blueprint.why)].filter(Boolean).join(": "), true],
      ["Hero", text(hero.composition), true],
      ["The real thing", text(brief.artefact), true],
      ["Visual", [text(visual.treatment), text(visual.hero), text(visual.elsewhere)].filter(Boolean).join(" ") || [text(pictures.shows), text(pictures.hero)].filter(Boolean).join(" "), true],
      ["In depth", text(visual.depth) || text(hero.visual), true],
      ["Signature move", text(brief.signature), true],
      ["It is", text(positioning.is)],
      ["It is not", text(positioning.is_not)],
      ["Typefaces", [text(type.display), text(type.body), text(type.utility)].filter(Boolean).join(", ") + (text(type.why) ? ". " + text(type.why) : ""), true],
      ["Ground", [text(ground.name), text(ground.reason)].filter(Boolean).join(": ")],
      ["Accent", [text(accent.from), text(accent.may_not) ? "It may not " + text(accent.may_not) : ""].filter(Boolean).join(". ")],
      ["Corners", text(brief.shape)],
      ["Motion", text(brief.motion)],
      ["Copy", text(brief.copy), true],
    ].filter((entry) => entry[1]).map((entry) => make("div", { class: entry[2] ? "wide" : null }, make("dt", { text: entry[0] }), make("dd", { text: entry[1] })));
    const swatches = [swatch("Ground", ground.hex), swatch("Surface", palette.surface), swatch("Ink", palette.ink), swatch("Muted", palette.muted), swatch("Accent", accent.hex), swatch("Picture light", palette.picture_light)].filter(Boolean);
    if (swatches.length) rows.push(make("div", { class: "wide" }, make("dt", { text: "Palette" }), make("dd", { class: "swatches" }, swatches)));
    const sections = Array.isArray(brief.sections) ? brief.sections.filter((section) => section && text(section.name)) : [];
    if (sections.length) {
      rows.push(make("div", { class: "wide" }, make("dt", { text: "Sections, in order" }),
        make("dd", null, sections.slice(0, 10).map((section) => make("div", { text: section.name + (text(section.layout) ? " (" + section.layout + ")" : "") + (text(section.job) ? ": " + section.job : "") })))));
    }
    return rows;
  }

  function siteCard(site) {
    const palette = (site.brief && site.brief.palette) || {};
    const dealt = themeColours(site.brief);
    const colour = (value, fallback) => (Core.isHex(value) ? value : fallback);
    const ground = dealt ? dealt.paper : colour(palette.ground && palette.ground.hex, "#ececea");
    const ink = dealt ? dealt.ink : colour(palette.ink, "#1a1a19");
    const accent = dealt ? dealt.accent : colour(palette.accent && palette.accent.hex, "#ffd43b");
    // Colours from the site's direction show at once. The live picture replaces them when the page has loaded.
    const thumb = make("span", { class: "site-thumb" }, make("span", { class: "thumb-accent" }), make("span", { class: "thumb-sample", text: "Aa" }));
    thumb.style.background = ground;
    thumb.children[0].style.background = accent;
    thumb.children[1].style.color = ink;
    versionHtml(site, site.head).then((html) => { if (html) showThumbnail(thumb, html); }).catch(() => undefined);
    const when = new Date(site.updatedAt || Date.now()).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
    // A site of several pages is one card. It says how many pages it has, and how many of them are built.
    const pages = pagesOf(site);
    const standing = pages.filter((page) => page.record).length;
    const sized = !pages.length ? plural(site.versions.length, "version") : standing === pages.length ? plural(pages.length, "page") : standing + " of " + pages.length + " pages built";
    const remove = make("span", { class: "site-remove" });
    let shownArmed = null;
    const card = make("article", { class: "card site-card" },
      make("button", { type: "button", class: "site-open", "aria-label": "Open " + site.name, onclick: () => openSite(site.id) }, thumb),
      make("div", { class: "site-foot" },
        make("span", { class: "site-meta" }, make("strong", { text: site.name }), make("small", { text: sized + ", changed " + when })),
        remove));
    card.drawDelete = () => {
      const armed = state.armedDelete === site.id;
      if (armed === shownArmed) return;
      shownArmed = armed;
      const had = remove.contains(document.activeElement);
      remove.replaceChildren(button(armed ? "Confirm delete" : "Delete", { icon: "Trash2", iconOnly: !armed, kind: "quiet danger" + (armed ? " is-armed" : ""), small: true, onclick: () => deleteSite(site) }));
      if (had) remove.firstChild.focus();
    };
    card.drawDelete();
    return card;
  }

  /** A small live picture of a page: the real page, scaled down, in a frame that cannot run scripts. */
  function showThumbnail(holder, html) {
    if (!holder.isConnected) return;
    const shown = make("iframe", { sandbox: "allow-same-origin", scrolling: "no", tabindex: "-1", "aria-hidden": "true", title: "" });
    shown.srcdoc = html;
    holder.append(shown);
    fitThumbnails();
  }

  function fitThumbnails() {
    for (const holder of document.querySelectorAll(".site-thumb")) {
      const shown = holder.querySelector("iframe");
      if (shown && holder.clientWidth) shown.style.transform = "scale(" + holder.clientWidth / 1200 + ")";
    }
  }

  let exampleHtml = "";

  function exampleCard() {
    const thumb = make("span", { class: "site-thumb" }, make("span", { class: "badge", text: "Example" }));
    thumb.style.background = "#2a2d33";
    if (!exampleHtml) exampleHtml = serialise(sanitiseDocument(Demo.EXAMPLE_SITE));
    setTimeout(() => showThumbnail(thumb, exampleHtml), 0);
    return make("article", { class: "card site-card" },
      make("button", { type: "button", class: "site-open", "aria-label": "Open the example site", onclick: openExample }, thumb),
      make("div", { class: "site-foot" },
        make("span", { class: "site-meta" }, make("strong", { text: Demo.EXAMPLE_TITLE }), make("small", { text: "Try the editor without using your allowance" }))));
  }

  // ---------------------------------------------------------------- the first screen

  // The results of the checks kept in _test, and the day they were measured. They are changed here after a run.
  const MEASURED = { on: "5 December 2026", checks: 422, hostilePages: 61, hostileOut: 0, attacks: 94068, attacksOut: 0 };
  // A few words for each example line, in the same order.
  const EXAMPLE_NAMES = ["a bookbinder in Leeds", "a sailing club's tide planner", "a four-person testing firm"];

  let startPage = null;
  let waitPage = null;

  function exampleSource() {
    if (!exampleHtml) exampleHtml = serialise(sanitiseDocument(Demo.EXAMPLE_SITE));
    return exampleHtml;
  }

  /** The five choices on the first screen, as the request reads them. */
  function startChoices() {
    return {
      pages: Core.pageCount(state.pageCount), different: Boolean(state.differentArrangement), showpiece: Boolean(state.showpiece),
      research: !state.noResearch, earlier: Boolean(state.earlierWay),
    };
  }

  function scrollToPart(id) {
    const part = byId(id);
    if (part) part.scrollIntoView({ behavior: asksForLessMotion() ? "auto" : "smooth", block: id === "describe" ? "center" : "start" });
  }

  /** A site's small picture scrolls down its page while the pointer rests on its card, and goes back when the pointer leaves. */
  function rollOnRest(card) {
    let frame = 0;
    card.addEventListener("pointerenter", () => {
      const shown = card.querySelector("iframe");
      if (!shown || !shown.contentWindow) return;
      const from = performance.now();
      const roll = (now) => {
        const page = shown.contentDocument && shown.contentDocument.documentElement;
        // A card taken off the screen while the pointer is on it stops here.
        if (!card.isConnected || !page) return;
        shown.contentWindow.scrollTo(0, Math.min(Math.max(0, page.scrollHeight - shown.clientHeight), (now - from) * 0.22));
        frame = requestAnimationFrame(roll);
      };
      frame = requestAnimationFrame(roll);
    });
    card.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      const shown = card.querySelector("iframe");
      if (shown && shown.contentWindow) shown.contentWindow.scrollTo(0, 0);
    });
  }

  /**
   * The first screen. It is built once and kept, because the tool draws its screens again on every change of
   * state: built afresh each time, the description being typed, the stone and the working example would all
   * start over. What can change is brought up to date by update().
   */
  function buildStartPage() {
    const Stone = window.SiteNotesStone;
    const input = make("textarea", { id: "describe", rows: "3", placeholder: EXAMPLE_LINES[0], "aria-label": "Describe the site" });
    // What is typed is kept as it is typed, so nothing that redraws the screen can lose it.
    input.addEventListener("input", () => { state.draft.description = input.value; });
    const canvas = make("canvas", { class: "start-bench", "aria-hidden": "true" });
    const fields = make("div", { class: "thin-fields", hidden: "" });
    const sentence = make("p", { class: "start-sentence", "aria-live": "polite" });
    const hint = make("span");
    const notices = make("div", { class: "start-notices" });
    const siteCount = make("p");
    const siteList = make("div", { class: "start-sites" });
    let shownThin = null;
    let shownSites = null;
    let shownSentence = "";

    const thinNow = () => (state.thin && typeof state.thin === "object" && Array.isArray(state.thin.questions) ? state.thin : null);
    const send = () => {
      const typed = input.value.trim();
      if (!typed) { say("Write a sentence about the site first.", true); input.focus(); return; }
      // Questions written for another description are not sent with this one: it is read afresh and may be asked its own.
      const thin = thinNow();
      const held = thin && thin.description === typed ? thin : null;
      if (!held) state.thin = null;
      // Once the questions have been shown, the request that follows is not sent back for more of them.
      askForBrief(Core.withAnswers(typed, held ? held.questions : [], held ? held.answers : []), null, Boolean(held), typed);
    };
    input.addEventListener("keydown", (event) => { if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) { event.preventDefault(); send(); } });
    const sendButton = make("button", { type: "button", class: "start-send", text: "Get a direction", onclick: send });

    // The older method has frames of its own and looks at no sites, so these are switched off while it is on.
    const greyed = [];
    const group = (label, options, read, apply) => {
      const id = "start-choice-" + label.toLowerCase();
      const buttons = options.map(([value, words]) => make("button", { type: "button", text: words, onclick: () => { apply(value); refresh(); } }));
      greyed.push(...buttons);
      return {
        node: make("div", { class: "start-choice" }, make("span", { id, text: label }), make("div", { class: "start-seg", role: "group", "aria-labelledby": id }, buttons)),
        sync: () => buttons.forEach((pressed, index) => pressed.setAttribute("aria-pressed", String(options[index][0] === read()))),
      };
    };
    const groups = [
      // One page is the build as it always was. Three and five are a site of several pages, designed as one.
      group("Pages", [[1, "One"], [3, "Three"], [5, "Five"]], () => Core.pageCount(state.pageCount), (value) => { state.pageCount = value; rememberChoice("size", value); }),
      // The classic page is a bar at the top and one column of parts. Another arrangement is asked for here.
      group("Layout", [[false, "Classic"], [true, "Different"]], () => Boolean(state.differentArrangement), (value) => { state.differentArrangement = value; rememberChoice("different", value ? "1" : ""); }),
      // A showpiece opens on one thing, makes one statement and is led by what it shows.
      group("Opening", [[false, "Standard"], [true, "Showpiece"]], () => Boolean(state.showpiece), (value) => { state.showpiece = value; rememberChoice("showpiece", value ? "1" : ""); }),
    ];
    const flip = (label, apply) => {
      const box = make("input", { type: "checkbox" });
      box.addEventListener("change", () => { apply(box.checked); refresh(); });
      return { box, node: make("div", { class: "start-choice" }, make("label", { class: "start-switch" }, box, make("span", { text: label }))) };
    };
    // Research needs the app's browser. Where it cannot be had, the owner can go on without it, knowingly.
    const research = flip("Read real sites first", (on) => { state.noResearch = !on; });
    // New sites are designed from nothing. The earlier way, from a dealt theme and a list of sections, is kept as a choice.
    const older = flip("Older method", (on) => { state.earlierWay = on; });
    greyed.push(research.box);
    // The demonstration answers with one canned site whatever is chosen, so it shows no choices.
    const choices = Core.DEMONSTRATION ? null : make("div", { class: "start-choices" }, groups.map((entry) => entry.node), research.node, older.node);
    const composer = make("div", { class: "start-composer" }, canvas, input, fields, choices,
      make("div", { class: "start-foot" }, Core.DEMONSTRATION ? make("span") : sentence, sendButton));

    const refresh = () => {
      const chosen = startChoices();
      for (const entry of groups) entry.sync();
      research.box.checked = chosen.research;
      older.box.checked = chosen.earlier;
      composer.classList.toggle("is-older", chosen.earlier);
      for (const control of greyed) control.disabled = chosen.earlier;
      const summary = Core.buildSummary(chosen);
      // The sentence is read out when it changes, so it is written again only then.
      if (summary.sentence !== shownSentence) {
        shownSentence = summary.sentence;
        sentence.replaceChildren(summary.sentence, make("small", { text: "Allow about " + summary.minutes + " minutes." }));
      }
      Stone.show(canvas, Core.DEMONSTRATION ? { pages: 1, different: false, showpiece: false, research: false, earlier: false } : chosen);
    };

    const hero = make("section", { class: "start-hero" }, make("div", { class: "start-wrap" },
      make("div", { class: "start-head" },
        make("h2", { class: "start-title", text: "Describe the site you want built." }),
        make("p", { class: "start-lead", text: "Opal writes the design in words first. You read it, then it builds. Nothing is built until you say so." })),
      composer,
      make("div", { class: "start-under" }, hint, make("span", { text: "Or start from one of these:" }),
        EXAMPLE_LINES.map((words, index) => make("button", { type: "button", text: EXAMPLE_NAMES[index] || words, onclick: () => { input.value = words; state.draft.description = words; input.focus(); } }))),
      notices));

    const sitesBand = make("section", { class: "start-band is-pale", id: "start-sites" }, make("div", { class: "start-wrap" },
      make("div", { class: "start-band-head" }, make("h2", { text: "Your sites, as they stand today." }),
        make("div", null, make("p", { text: "Each one is the real page, drawn small. Rest the pointer on one and it scrolls." }), siteCount)),
      siteList));

    // The working example: the tool's own example site, with its colours in a list that changes it.
    const brief = Demo.EXAMPLE_BRIEF && typeof Demo.EXAMPLE_BRIEF === "object" ? Demo.EXAMPLE_BRIEF : {};
    const words = (value) => (typeof value === "string" ? value : "");
    const frame = make("iframe", { sandbox: "allow-same-origin", scrolling: "no", tabindex: "-1", title: "The example site, drawn small" });
    const picked = make("div", { class: "start-picked", hidden: "" });
    const pinned = make("div", { class: "start-pinned", hidden: "", text: "Make this friendlier" });
    const mini = make("div", { class: "start-mini" }, frame, picked, pinned);
    const colours = make("ul", { class: "start-colours" });
    const placeMarks = () => {
      const page = frame.contentDocument, scale = mini.clientWidth / 1280;
      const part = page && page.querySelector("h1");
      picked.hidden = pinned.hidden = !part || !scale;
      if (!part || !scale) return;
      const box = part.getBoundingClientRect();
      Object.assign(picked.style, { left: box.left * scale - 6 + "px", top: box.top * scale - 6 + "px", width: box.width * scale + 12 + "px", height: box.height * scale + 12 + "px" });
      Object.assign(pinned.style, { left: Math.max(8, (box.left + box.width / 2) * scale) + "px", top: Math.max(8, box.top * scale - 46) + "px" });
    };
    const fit = () => {
      if (mini.clientWidth) frame.style.transform = "scale(" + mini.clientWidth / 1280 + ")";
      placeMarks();
    };
    const listColours = () => {
      const page = frame.contentDocument;
      if (!page || !page.documentElement) return;
      // The reader and the writer are the ones the editor's own colour list uses, on the cleaned copy the frame holds.
      const entries = Core.readPalette(page).filter((entry) => entry.alpha === 1 && !/error|success|focus|rule/.test(entry.name)).slice(0, 7);
      colours.replaceChildren(...entries.map((entry) => {
        const name = entry.name.replace(/^--(color-)?/, "");
        const pick = make("input", { type: "color", value: entry.hex, "aria-label": name });
        pick.addEventListener("input", () => { Core.writeRootDeclaration(page, entry.name, pick.value); });
        return make("li", null, pick, make("span", { text: name }));
      }));
    };
    // The frame loads again whenever the screen is shown again, and its pictures settle a little after it does.
    frame.addEventListener("load", () => { listColours(); fit(); setTimeout(fit, 900); });
    frame.srcdoc = exampleSource();
    const note = (title, text) => make("div", null, make("h3", { text: title }), make("p", { text }));
    const madeBand = make("section", { class: "start-band", id: "start-made" }, make("div", { class: "start-wrap" },
      make("div", { class: "start-band-head" }, make("h2", { text: "The design is written before it is drawn." }),
        make("p", { text: "A direction comes back first. Build it, ask for another, or change the description. Then every part of the built page is yours to change." })),
      make("div", { class: "start-made" },
        make("article", { class: "start-sheet" },
          make("h3", { text: "Direction for " + (words(brief.name) || "the example site") }),
          make("p", { text: words(brief.subject) }), make("p", { text: words(brief.signature) }),
          make("div", { class: "start-sheet-actions", "aria-hidden": "true" }, make("span", { class: "is-go", text: "Build this site" }), make("span", { text: "Deal again" })),
          make("p", { class: "start-from", text: "The direction that ships with the example site. The page it became is beside it." })),
        make("div", { class: "start-editor" }, mini,
          make("aside", { class: "start-inspector" }, make("h3", { text: "Every colour of the site" }),
            make("p", { text: "These are this page's own. Change one and the page beside it changes with it." }), colours,
            make("button", { type: "button", class: "start-quiet", text: "Put them back", onclick: () => { frame.removeAttribute("srcdoc"); frame.srcdoc = exampleSource(); } })))),
      make("div", { class: "start-notes" },
        note("Change any part", "Click it. Text, fill, layout, effects and order are in the panel."),
        note("Pin a note", "Say what is wrong with one part. Only that part is rewritten, and you see it before and after."),
        note("Step back", "Every change is a version. Any of them can be opened again."))));

    const count = (number) => number.toLocaleString("en-GB");
    const row = (figure, what, where) => make("div", null, make("b", { text: figure }), make("span", { text: what }), make("em", { text: where }));
    const checksBand = make("section", { class: "start-band is-pale", id: "start-checks" }, make("div", { class: "start-wrap" },
      make("div", { class: "start-band-head" }, make("h2", { text: "What it has been put through." }),
        make("p", { text: "These are counts from the checks kept with the tool, measured on " + MEASURED.on + ". Each can be run again." })),
      make("div", { class: "start-ledger" },
        row(count(MEASURED.checks), "checks of its own behaviour, all passing", "index.html?selftest"),
        row(count(MEASURED.hostileOut) + " of " + count(MEASURED.hostilePages), "hostile pages got a request out, or ran a script", "_test/security-probe.html"),
        row(count(MEASURED.attacksOut) + " of " + count(MEASURED.attacks), "attacks dropped into real stylesheets got out", "_test/css-judge.html"),
        row(count(Core.STOCK_PHOTOS.length), "photographs in the library", "stock/CREDITS.txt")),
      make("div", { class: "start-doubts" }, make("h3", { text: "What I would not trust" }),
        make("ul", null,
          make("li", { text: "It is tried in one browser family only." }),
          make("li", { text: "A page takes about 10 minutes, and a long one can run out of time and need a second go." }),
          make("li", { text: "Photographs come from the library, so a business with its own look needs its own pictures." })))));

    const root = make("div", { class: "start" }, hero, sitesBand, madeBand, checksBand,
      make("footer", { class: "start-end" }, make("div", { class: "start-wrap" }, make("span", { text: "Sites are kept in your own private store." }))));

    const update = (shownAgain) => {
      // A picture still loading when the screen was left is dropped, so the cards are drawn afresh when it comes back.
      if (shownAgain) shownSites = null;
      if (input.value !== state.draft.description) input.value = state.draft.description || "";
      // A description with few facts gives a page nothing of its own to say, and it comes out as any business's page.
      // The questions are written for this subject by the first request, shown here once, and each may be left blank.
      const thin = thinNow();
      if (thin !== shownThin) {
        shownThin = thin;
        fields.hidden = !thin;
        fields.replaceChildren(...(thin ? [
          make("p", { class: "hint", text: "A few facts would make this site its own and nobody else's. Answer what you can and leave the rest blank." }),
          ...thin.questions.map((question, index) => make("div", { class: "field" }, make("label", { for: "thin-" + index, text: question }),
            make("input", { type: "text", class: "input", id: "thin-" + index, value: thin.answers[index] || "", oninput: (event) => { thin.answers[index] = event.target.value; } }))),
        ] : []));
      }
      const ready = Boolean(capabilities.sample);
      sendButton.disabled = !ready;
      hint.textContent = !capabilities.sampleKnown ? "Connecting." : ready ? "Ctrl and Enter sends it." : "Asking is not available in this view. The example site still works.";
      notices.replaceChildren(...[
        state.notice ? make("p", { class: "notice is-alert", role: "alert", text: state.notice }) : null,
        Core.DEMONSTRATION ? make("p", { class: "notice", text: "Demonstration: this copy is not connected, so replies are canned and nothing is sent." }) : null,
        photoRouteLine(),
      ].filter(Boolean));
      // The cards are drawn again only when a site, its newest version or the armed Delete has changed, since each holds a live page.
      // Only the newest sites are drawn at first, since each card holds a live page. The rest are a press away.
      const every = Core.siteEntries(state.sites);
      const entries = state.allSites ? every : every.slice(0, SITES_AT_FIRST);
      const drawn = entries.map((entry) => [entry.site.id, entry.site.head, entry.site.name, entry.site.updatedAt, entry.records.length].join(":")).join("|") + "|" + every.length;
      if (drawn !== shownSites) {
        shownSites = drawn;
        const cards = entries.map((entry) => siteCard(entry.site));
        // The newest site is drawn large once there are others to stand beside it.
        if (cards.length > 1) cards[0].classList.add("is-large");
        if (every.length > entries.length) {
          cards.push(make("article", { class: "card site-card site-more" },
            button("Show all " + every.length + " sites", { icon: "LayoutGrid", onclick: () => { state.allSites = true; renderHome(); } })));
        }
        cards.push(exampleCard());
        cards.forEach(rollOnRest);
        siteList.replaceChildren(...cards);
        siteCount.textContent = every.length ? plural(every.length, "site") + " kept." : "None yet. Describe one above and it is kept here.";
      }
      // The Delete buttons follow the armed card without drawing the live pages again.
      siteList.querySelectorAll(".site-card").forEach((card) => card.drawDelete && card.drawDelete());
      refresh();
      fit();
    };

    return { root, update, fit };
  }

  function renderHome() {
    const home = byId("home");
    if (view() !== "home") { home.replaceChildren(); window.SiteNotesStone.hide(); return; }
    const mode = state.mode;
    home.classList.add("is-start");
    if (mode === "start") {
      if (!startPage) startPage = buildStartPage();
      const shownAgain = startPage.root.parentNode !== home;
      if (shownAgain) home.replaceChildren(startPage.root);
      startPage.update(shownAgain);
      return;
    }
    window.SiteNotesStone.hide();
    if (mode === "asking" || mode === "building") {
      if (!waitPage) waitPage = buildWaitPage();
      if (waitPage.root.parentNode !== home) home.replaceChildren(waitPage.root);
      waitPage.update();
      return;
    }
    if (mode !== "brief") { home.replaceChildren(); return; }
    const brief = state.draft.brief || {};
    const free = Core.freeOf(brief);
    const pages = Prompts.sitePages(brief).length;
    // A design written from nothing names its colours in its own words. A direction made the older way draws its palette among its rows.
    const named = free ? Core.coloursNamed(brief.design) : [];
    const swatch = (hex) => { const chip = make("i"); chip.style.background = hex; return make("li", null, chip, hex); };
    home.replaceChildren(make("div", { class: "start" }, make("section", { class: "start-hero" }, make("div", { class: "start-wrap" },
      make("div", { class: "start-head" },
        make("h2", { class: "start-title", text: (typeof brief.name === "string" && brief.name ? "Direction for " + brief.name : "The direction") + "." }),
        make("p", { class: "start-lead", text: typeof brief.subject === "string" ? brief.subject : state.draft.description })),
      make("div", { class: "start-composer is-bare plan-card" },
        state.notice ? make("p", { class: "notice is-alert", role: "alert", text: state.notice }) : null,
        named.length ? make("ul", { class: "plan-colours", "aria-label": "Colours the design names" }, named.map(swatch)) : null,
        make("dl", { class: "direction" }, briefRows(brief)),
        make("div", { class: "start-foot" },
          make("p", { class: "start-sentence", text: pages
            ? "Each page is built in turn. Allow about " + Core.buildMinutes(pages, false) + " minutes for " + pages + " pages."
            : "Building takes about " + Core.buildMinutes(1, !free) + " minutes." }),
          make("div", { class: "start-actions" },
            make("button", { type: "button", class: "start-plain", text: "Change the description", onclick: () => { state.notice = null; setMode("start"); } }),
            make("button", { type: "button", class: "start-lined", text: free ? "Design another" : "Deal again", onclick: () => askForBrief(state.draft.description, state.draft.brief) }),
            // The button says what it will build, so a size that was not the one meant is seen before the wait and not after.
            make("button", { type: "button", class: "start-send", text: !free ? "Build this site" : pages ? "Build these " + pages + " pages" : "Build this page", onclick: buildSite }))))))));
  }

  /**
   * The screen shown while a design or a build is waited for. It is built once and kept, and holds nothing of its
   * own: the lines, the clock and the description are read from the tool's state each time, because the screen is
   * taken off the page between a design and its build and a line can arrive several times a second.
   */
  function buildWaitPage() {
    const title = make("h2", { class: "start-title" });
    const now = make("p", { class: "start-lead wait-now" });
    const asked = make("p", { class: "wait-asked" });
    const log = make("ol", { class: "wait-log", "aria-label": "What has been done so far" });
    const sentence = make("span");
    const clock = make("small");
    const under = make("span");
    let ticking = 0;
    let shown = [];
    const passed = () => {
      const seconds = Math.max(0, Math.round((Date.now() - state.work.began) / 1000));
      clock.textContent = (seconds < 60 ? seconds + " s" : Math.floor(seconds / 60) + " min " + (seconds % 60) + " s") + " so far.";
    };
    const stamp = (seconds) => Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
    const page = make("div", { class: "start" }, make("section", { class: "start-hero" }, make("div", { class: "start-wrap" },
      make("div", { class: "start-head" }, title, now),
      make("div", { class: "start-composer is-bare wait-card" }, asked, log,
        make("div", { class: "start-foot" }, make("p", { class: "start-sentence" }, sentence, clock),
          make("div", { class: "start-actions" }, make("button", { type: "button", class: "start-lined", text: "Stop", onclick: () => state.request && state.request.abort() })))),
      make("div", { class: "start-under" }, under))));

    const update = () => {
      const asking = state.mode === "asking";
      // A page designed the free way has no theme to deal and is written whole, so its waiting screen says so.
      const free = asking ? usesFree() : Boolean(Core.freeOf(state.draft.brief));
      title.textContent = asking ? (free ? "Designing the page." : "Dealing the direction.") : "Building the site.";
      under.textContent = free
        ? (asking
          ? "The description is read. Real sites in this business's field are searched for, opened and read in the app's browser. Then the whole page is designed in words, for this business alone. Nothing is built until you have read it. Expect a few minutes."
          : "The page is written whole, its stylesheet first. It appears as it arrives. A full page can take ten minutes or more.")
        : (asking
          ? "A theme is dealt, then the shape of the page, then the page is designed in words: the hero, the sections and the photographs. Nothing is built until you have read it."
          : "The site is written in parts: the navigation and the hero, then the sections a few at a time. The page appears as the first part arrives. Expect about five minutes.");
      asked.textContent = state.draft.description;
      // The build is said back only where the choices shaped it: a design from nothing, while it is being written.
      sentence.textContent = asking && free ? Core.buildSummary(startChoices()).sentence : "";
      const lines = state.work.lines;
      now.textContent = lines.length ? lines[lines.length - 1].text : "Starting.";
      // A line that counts up changes the last row's words and adds no row. So the list is made again only when a
      // row other than the last is not the one shown, and otherwise the last row's words are set.
      const sameRows = shown.length === lines.length && lines.every((entry, index) => index === lines.length - 1 || entry === shown[index]);
      if (!sameRows) log.replaceChildren(...lines.map((entry) => make("li", null, make("time", { text: stamp(entry.seconds) }), make("span", { text: entry.text }))));
      else if (lines.length) log.lastElementChild.lastElementChild.textContent = lines[lines.length - 1].text;
      shown = lines;
      passed();
      // The clock runs while the screen is on the page and stops itself when it is not.
      if (!ticking) ticking = setInterval(() => { if (page.isConnected) passed(); else { clearInterval(ticking); ticking = 0; } }, 1000);
    };

    return { root: page, update, ticking: () => Boolean(ticking) };
  }

  // ---------------------------------------------------------------- starting up

  function wireControls() {
    // Closing the app straight after an edit would lose it to the pause timers, so both are written at once.
    // The store may not finish before the page goes: this is the best that can be done on the way out.
    window.addEventListener("pagehide", () => { flushEdit(); flushSave(); });
    overlay.addEventListener("pointermove", (event) => {
      if (event.target !== overlay) return;
      const part = partAt(event.clientX, event.clientY);
      const id = part ? part.getAttribute("data-sn") : null;
      if (id !== state.hovered) { state.hovered = id; refreshMarks(); }
    });
    overlay.addEventListener("pointerleave", () => { state.hovered = null; refreshMarks(); });
    overlay.addEventListener("click", (event) => {
      if (event.target !== overlay) return; // pins and the toolbar handle their own clicks
      const part = partAt(event.clientX, event.clientY);
      select(part ? part.getAttribute("data-sn") : null);
    });
    overlay.addEventListener("keydown", (event) => {
      if (event.target !== overlay) return;
      if (event.key === "Escape") select(null);
      else if (event.key === "Delete") { event.preventDefault(); deleteSelected(); }
      else if (event.key.startsWith("Arrow")) { event.preventDefault(); moveSelection(event.key); }
    });
    document.addEventListener("keydown", (event) => {
      const typing = /^(input|textarea|select)$/i.test(event.target.tagName || "");
      if (typing || state.mode !== "site" || state.preview || !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "z") return;
      event.preventDefault();
      stepVersion(event.shiftKey ? 1 : -1);
    });
    window.addEventListener("resize", () => { fitFrame(); refreshMarks(); fitThumbnails(); if (startPage) startPage.fit(); });
  }

  /**
   * Checks that one of the app's own photographs loads inside the same kind of frame a
   * site is shown in. A host can refuse it without any error, so the answer is found by
   * loading one and looking, and it is shown on the start screen.
   */
  function checkPhotoRoute() {
    const first = Core.STOCK_PHOTOS[0];
    if (!first) { state.photoRoute = "none"; return; }
    const probe = make("iframe", { sandbox: "allow-same-origin", tabindex: "-1", "aria-hidden": "true", title: "" });
    probe.style.cssText = "position:absolute;width:10px;height:10px;opacity:0;pointer-events:none";
    const settle = (answer) => {
      if (state.photoRoute !== "checking") return;
      state.photoRoute = answer;
      probe.remove();
      renderHome();
    };
    probe.addEventListener("load", () => {
      let image = null;
      try { image = probe.contentDocument.querySelector("img"); } catch (error) { image = null; }
      settle(image && image.naturalWidth > 0 ? "yes" : "no");
    });
    setTimeout(() => settle("no"), 12000);
    probe.srcdoc = '<!doctype html><img src="' + first.file + '" alt="">';
    document.body.append(probe);
  }

  function photoRouteLine() {
    const count = Core.STOCK_PHOTOS.length;
    if (!count) return null;
    const answers = {
      checking: "Checking that they load inside a site.",
      yes: "They load inside a site.",
      no: "They do not load inside a site here. Sites will show empty photo frames until this is fixed.",
    };
    return make("p", { class: "notice" + (state.photoRoute === "no" ? " is-alert" : ""), text: "Picture library: " + plural(count, "picture") + ". " + (answers[state.photoRoute] || "") });
  }

  async function connectStore(claude) {
    try {
      const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
      const userId = db && user ? await user.id() : null;
      if (!db || !userId) return Core.createMemoryStore();
      storeKind = "account";
      return Core.createAccountStore(db, userId);
    } catch (error) {
      return Core.createMemoryStore();
    }
  }

  async function loadSavedSites() {
    const store = await storeReady;
    const slow = setTimeout(() => say("Your saved sites cannot be reached yet. You can still start a new one.", true), 10000);
    try {
      const sites = await store.listSites();
      state.sites = sites.filter((site) => site && Array.isArray(site.versions) && site.versions.length)
        .sort((first, second) => (second.updatedAt || 0) - (first.updatedAt || 0));
      // The records of sites of several pages. A store from before they existed has none.
      state.groups = store.listSiteGroups ? (await store.listSiteGroups()).filter((group) => group && Array.isArray(group.pages)) : [];
    } catch (error) {
      say("Your saved sites could not be loaded. You can still start a new one.", true);
    }
    clearTimeout(slow);
    if (state.mode !== "start") return;
    renderHome();
    const last = lastSiteId();
    if (last && state.sites.some((site) => site.id === last)) await openSite(last);
  }

  function runSelfTest() {
    const script = make("script", { src: "selftest.js", charset: "utf-8" });
    script.addEventListener("load", async () => {
      const results = await window.SiteNotesSelfTest();
      const failed = results.filter((result) => !result.passed);
      const summary = "Self-test: " + (results.length - failed.length) + " passed, " + failed.length + " failed";
      byId("home").replaceChildren(make("div", { class: "selftest" }, make("h2", { id: "selftest-result", text: summary }),
        make("ol", null, results.map((result) => make("li", { class: result.passed ? null : "is-fail", text: (result.passed ? "pass: " : "FAIL: ") + result.name })))));
      say(summary, failed.length > 0);
    });
    script.addEventListener("error", () => say("The self-test file could not be loaded.", true));
    document.head.append(script);
  }

  function start() {
    frame = byId("frame");
    overlay = byId("overlay");
    stage = byId("stage");
    proof = byId("proof");
    nameInput = make("input", { class: "site-name", id: "site-name", type: "text", maxlength: "80", "aria-label": "Site name", spellcheck: "false" });
    nameInput.addEventListener("change", renameSite);
    buildMarks();

    if (Core.SELF_TEST) { renderTopbar(); runSelfTest(); return; }
    wireControls();
    checkPhotoRoute();

    if (Core.DEMONSTRATION) {
      capabilities.sample = Demo.createDemonstrationSample();
      capabilities.sampleKnown = true;
    } else {
      const claude = window.claude;
      claude.use("sample").then((sample) => { capabilities.sample = sample; capabilities.sampleKnown = true; renderAll(); });
      claude.use("assets").then((assets) => { capabilities.assets = assets; });
      // The app's own browser, for research before a design. It answers only in the desktop app, and only for the owner.
      claude.use("mcp").then((mcp) => { capabilities.mcp = mcp; });
      claude.use("downloads").then((downloads) => { capabilities.downloads = downloads; renderTopbar(); });
      claude.use("desktop").then(prepareDesktop);
      storeReady = connectStore(claude);
    }
    renderAll();
    loadSavedSites();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
