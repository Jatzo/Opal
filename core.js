/*
 * Opal: the logic, with no interface. Everything here can be tested on its own.
 *
 * The generated site is never trusted. It is cleaned against an allowlist before it is
 * shown, it is only ever shown inside a frame that cannot run scripts, and the tool reads
 * and changes it from outside that frame. Notes can change only the element they are
 * pinned to, because the tool swaps that one element and nothing else.
 */
(function () {
  "use strict";

  const Prompts = window.SiteNotesPrompts;

  const MAXIMUM_VERSIONS = 60;
  // A saved document may hold 256 KiB. The margin below it covers the fields around the page.
  const MAXIMUM_DOCUMENT_BYTES = 250 * 1024;
  // Elements sent in one notes request, by size, so a long reply is not cut short.
  const NOTES_BATCH_CHARACTERS = 14000;
  // A run of edits to one element becomes one version after this pause.
  const EDIT_PAUSE_MILLISECONDS = 1500;
  // The site is shown at full height, where 100vh would mean the whole page. One vh is
  // rewritten as this many pixels, as if the window were 800px tall.
  const PIXELS_PER_VIEWPORT_UNIT = 8;

  const DEMONSTRATION = typeof window.claude === "undefined";
  const SELF_TEST = /selftest/.test(location.search + location.hash);

  // ---------------------------------------------------------------- small helpers

  const byId = (id) => document.getElementById(id);

  /** Builds an element. Text is always set as text, never as markup. */
  function make(tag, attributes, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes || {})) {
      if (value === false || value === null || value === undefined) continue;
      if (key === "text") node.textContent = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? "" : value);
    }
    return fill(node, children);
  }

  /** Adds children to an element, leaving out the ones that are absent. */
  function fill(node, ...children) {
    for (const child of children.flat(2)) if (child !== null && child !== undefined) node.append(child);
    return node;
  }

  function newId(prefix) {
    return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function byteLength(text) {
    return new Blob([text]).size;
  }

  /** A short name for an element, as shown on labels: its tag and first class. */
  function describe(element) {
    const tag = element.localName.toLowerCase();
    const first = (element.getAttribute("class") || "").trim().split(/\s+/)[0];
    return first ? tag + "." + first : tag;
  }

  function clock(time) {
    return new Date(time).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  }

  function plural(count, word) {
    return count + " " + word + (count === 1 ? "" : "s");
  }

  // ---------------------------------------------------------------- cleaning untrusted HTML

  const HTML_TAGS = new Set(
    ("html head body title meta link style main header footer nav section article aside div span p h1 h2 h3 h4 h5 h6 a " +
      "ul ol li dl dt dd table thead tbody tfoot tr th td caption colgroup col figure figcaption img picture source " +
      "blockquote q cite pre code kbd samp var em strong b i u s small sub sup mark abbr time address hr br wbr details " +
      "summary form label input button select option optgroup textarea fieldset legend output progress meter data del " +
      "ins ruby rt rp bdi bdo").split(" ")
  );
  const SVG_TAGS = new Set(
    ("svg g path rect circle ellipse line polyline polygon text tspan textpath defs lineargradient radialgradient stop " +
      "clippath mask pattern use symbol marker title desc filter animate animatetransform animatemotion mpath").split(" ")
  );
  const ATTRIBUTES = new Set(
    ("class id style title lang dir role tabindex hidden alt width height loading decoding href src sizes media type name " +
      "value placeholder for checked selected disabled readonly required multiple min max step rows cols maxlength " +
      "minlength pattern autocomplete colspan rowspan scope headers span open datetime cite start reversed rel target " +
      "charset content viewbox xmlns xmlns:xlink xlink:href d x y x1 y1 x2 y2 cx cy r rx ry points fill fill-opacity " +
      "fill-rule clip-rule stroke stroke-width stroke-linecap stroke-linejoin stroke-dasharray stroke-dashoffset " +
      "stroke-opacity stroke-miterlimit opacity transform transform-origin gradientunits gradienttransform offset " +
      "stop-color stop-opacity clip-path mask filter patternunits patterntransform patterncontentunits " +
      "preserveaspectratio text-anchor dominant-baseline alignment-baseline font-family font-size font-weight font-style " +
      "letter-spacing word-spacing dx dy rotate textlength lengthadjust startoffset marker-start marker-mid marker-end " +
      "markerwidth markerheight refx refy orient markerunits vector-effect pathlength stddeviation in in2 result mode " +
      "values dur begin end repeatcount attributename attributetype from to by keytimes keysplines calcmode additive " +
      "accumulate path spreadmethod fx fy maskunits maskcontentunits clippathunits filterunits primitiveunits " +
      "flood-color flood-opacity k1 k2 k3 k4 operator scale basefrequency numoctaves seed shape-rendering " +
      "text-rendering paint-order visibility display overflow color tablevalues slope intercept amplitude exponent " +
      "xchannelselector ychannelselector radius order kernelmatrix divisor bias edgemode surfacescale " +
      // Lighting, which turns noise into a lit surface. Pictures made in the page depend on it.
      "lighting-color diffuseconstant specularconstant specularexponent azimuth elevation z pointsatx pointsaty " +
      "pointsatz limitingconeangle stitchtiles kernelunitlength color-interpolation-filters").split(" ")
  );

  function isSafeLink(value) {
    // Browsers ignore tabs and line breaks inside a scheme, so they are removed before the check.
    const compact = value.replace(/[\u0000- ]/g, "");
    const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(compact);
    return !scheme || ["http", "https", "mailto", "tel"].includes(scheme[1].toLowerCase());
  }

  // The photographs that ship with the app, by path. A page may name one of these and no
  // other file, so the list is the whole of what a path can reach.
  const STOCK_PHOTOS = ((window.SiteNotesStock && window.SiteNotesStock.photos) || []).filter((photo) => photo && typeof photo.file === "string");
  const STOCK_FILES = new Set(STOCK_PHOTOS.map((photo) => photo.file));
  const STOCK_PATH = /^stock\/[a-z0-9-]+\.jpg$/;

  function isStockPhoto(source) {
    return STOCK_PATH.test(source) && STOCK_FILES.has(source);
  }

  /** Images may only be embedded in the page, uploaded through this tool, or taken from the app's own photographs. */
  function isSafeImageSource(value) {
    const source = value.trim();
    return /^data:image\/(png|jpe?g|gif|webp|avif|svg\+xml)[;,]/i.test(source) || /^\/_blob\/[\w-]+$/.test(source) || isStockPhoto(source);
  }

  function isSafeStyleUrl(value) {
    const source = value.trim();
    return source.startsWith("#") || isSafeImageSource(source) || source.startsWith("https://fonts.gstatic.com/");
  }

  // Attributes that hold words for people to read. A reference to a file means nothing there.
  const TEXT_ATTRIBUTES = new Set(["alt", "title", "placeholder", "value", "content", "style"]);

  /**
   * True when a drawing attribute such as fill, filter or mask points at a file instead of
   * at a part of the same page. A backslash can spell url in a way the check would not see,
   * so a value with one is treated as pointing outside whenever it also calls a function.
   * Every place the value says url( is judged by itself. Read as one run up to the next closing
   * bracket, a first address that is allowed could hold a second that is not: a comment such as
   * url(#, then the real address after it.
   */
  function pointsOutside(name, value) {
    if (TEXT_ATTRIBUTES.has(name) || name.startsWith("data-") || name.startsWith("aria-")) return false;
    if (value.includes("\\")) return value.includes("(");
    // A set of pictures names its files as plain strings, with no url( at all.
    if (/image-set|\bsrc\s*\(/i.test(value)) return true;
    return value.split(/url\(/i).slice(1).some((after) => !/^\s*["']?\s*#/.test(after));
  }

  function isAllowedUrl(tag, name, value) {
    if (name === "href" || name === "xlink:href") {
      if (tag === "a") return isSafeLink(value);
      if (tag === "link") return /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(value.trim());
      return value.trim().startsWith("#");
    }
    if (name === "src") return (tag === "img" || tag === "source") && isSafeImageSource(value);
    if (name === "cite") return isSafeLink(value);
    return true;
  }

  // A length in window heights. The number is read one way only and never from inside a
  // name, so a class such as .h-100vh is left alone and a long run of digits costs nothing.
  const WINDOW_HEIGHT = /(?<![\w.-])(-?)(\d+(?:\.\d+)?|\.\d+)[dsl]?vh\b/gi;

  // The one import a stylesheet may hold: Google's font stylesheet, with nothing before its address.
  const FONT_IMPORT = /^@import\s*(?:url\(\s*)?["']?https:\/\/fonts\.googleapis\.com\//i;

  // A character written by its number: a backslash, up to six digits in base sixteen, and one space after.
  const NUMBERED_CHARACTER = /\\([0-9a-f]{1,6})[ \t\n\r\f]?/gi;

  /** The character a number stands for, or nothing where it is one that could end a string or a line. */
  function numberedCharacter(digits) {
    const code = parseInt(digits, 16);
    if (code === 0 || code > 0x10ffff || (code >= 0xd800 && code <= 0xdfff)) return "\ufffd";
    // A line break written by number is used to break a line of words. The break cannot be kept, since a
    // real one would end the string, so a space keeps the words apart.
    if (code === 0x0a || code === 0x0c || code === 0x0d) return " ";
    if (code < 0x20 || code === 0x7f || code === 0x22 || code === 0x27 || code === 0x5c) return "";
    return String.fromCodePoint(code);
  }

  /**
   * One pass of the cleaning. It never has to know what is a string and what is a comment, because
   * it leaves nothing that could be read two ways:
   * - No backslash is left. A backslash can spell url or @import in a way the checks would not see.
   *   An earlier version kept one inside a quoted string, and found strings by pairing quotes. A quote
   *   inside a comment, or a string cut short by a line break, made a pair that was no string, and an
   *   escape between them reached the browser. A character written by its number becomes the
   *   character itself, which reads the same, and any other backslash goes.
   * - Every place the text says url( is judged by itself, by the narrow rule a browser reads an
   *   address by, and with no need of a closing bracket. Read as one run up to the next bracket, an
   *   allowed address could hold a second that was never looked at, and one left open at the end of
   *   a stylesheet was not seen at all.
   */
  function cleanCssOnce(text) {
    let cleaned = text;
    // A stylesheet is written into the page as it stands, so the start of a closing tag inside one
    // would end the stylesheet and turn what follows into markup. Taking one out can join the
    // pieces of another, so it is done until none is left. It is done first, because it can also
    // join letters into a word the checks below look for.
    while (cleaned.includes("</")) cleaned = cleaned.split("</").join("");
    cleaned = cleaned
      .replace(NUMBERED_CHARACTER, (match, digits) => numberedCharacter(digits))
      .replace(/\\/g, "")
      // One import is ever wanted: Google's font stylesheet, written plainly. A whole import of anything
      // else is taken out here, so that what follows it in the stylesheet still stands.
      .replace(/@import(?:\s|\/\*[\s\S]*?\*\/)*(?:url\(\s*)?(?:"[^"\n]*"|'[^'\n]*'|[^\s"');]+)\s*\)?[^;{}]*;?/gi, (rule) => (FONT_IMPORT.test(rule) ? rule : ""))
      // That pattern only tidies. This one is the rule: the word itself goes wherever Google's address does
      // not follow it at once. No address is picked out and judged here, because a browser takes spaces
      // off the front of an address, and an earlier pattern that did not was walked past with one space.
      .replace(/@import(?!\s*(?:url\(\s*)?["']?https:\/\/fonts\.googleapis\.com\/)/gi, "")
      // A media query cannot hold a variable, so a window height in one is written as plain pixels.
      .replace(/@media[^{]*/gi, (query) => query.replace(WINDOW_HEIGHT, (match, minus, amount) => minus + Math.round(parseFloat(amount) * PIXELS_PER_VIEWPORT_UNIT) + "px"));
    // A height tied to the window is written against one variable. The editor leaves the variable
    // unset, so the page keeps a fixed height there and the frame can be sized to it. Preview and a
    // saved file set it to the real window. An address is never looked into, so letters that look
    // like a window height inside an embedded image are left alone.
    const heights = (plain) => plain.replace(WINDOW_HEIGHT, (match, minus, amount) => "calc(var(--sn-vh, " + PIXELS_PER_VIEWPORT_UNIT + "px) * " + (minus ? "-" : "") + parseFloat(amount) + ")");
    const [first, ...afterEach] = cleaned.split(/url\(/i);
    cleaned = heights(first) + afterEach.map((after, index) => {
      // The address is what follows: a quoted run, or a bare one that ends at the first bracket, quote or space.
      const address = /^\s*(?:"([^"]*)"?|'([^']*)'?|([^)"'(\s]*))\s*\)?/.exec(after);
      const source = address[1] ?? address[2] ?? address[3] ?? "";
      // The font import may be written with url( as well, and is the one place Google's stylesheet is an address.
      const importing = /@import\s*$/i.test(index ? afterEach[index - 1] : first) && source.startsWith("https://fonts.googleapis.com/");
      const kept = importing || isSafeStyleUrl(source);
      return (kept ? "url(" + address[0] : "none") + heights(after.slice(address[0].length));
    }).join("");
    return cleaned
      .replace(/(?:-webkit-)?image-set\s*\(|\bsrc\s*\(|expression\s*\(/gi, "blocked(")
      // The old behavior property ran a file, under any prefix. scroll-behavior and overscroll-behavior only end in the same word, and are left alone.
      .replace(/javascript:|vbscript:|-moz-binding|(?<!scroll-)behavior\s*:/gi, "blocked");
  }

  /** Cleans a stylesheet or an inline style: no outside files, no script hooks, and window heights the editor can hold still. */
  function cleanCss(text) {
    let cleaned = String(text);
    // Each step can make what an earlier step looks for, so the cleaning is repeated until the text
    // stops changing. Text that never settles is not a stylesheet anyone wrote in good faith, and
    // none of it is kept.
    for (let round = 0; round < 8; round += 1) {
      const next = cleanCssOnce(cleaned);
      if (next === cleaned) return cleaned;
      cleaned = next;
    }
    return "";
  }

  // What a link may say of the page it leads to. Anything else in rel is dropped.
  const SAFE_REL = new Set(["noopener", "noreferrer", "nofollow"]);

  function isUnsafeElement(element, tag) {
    if (tag === "meta") return element.hasAttribute("http-equiv");
    if (tag === "link") {
      const rel = (element.getAttribute("rel") || "").toLowerCase();
      const href = element.getAttribute("href") || "";
      return !/stylesheet|preconnect/.test(rel) || !isAllowedUrl("link", "href", href);
    }
    if (tag.startsWith("animate")) {
      // An animation that rewrites a link target could point it at a script.
      return /href/i.test(element.getAttribute("attributeName") || "");
    }
    return false;
  }

  /**
   * Cleans an element and everything under it, in place. Anything not on the lists is
   * removed. Returns the root, or null when the root itself is not allowed.
   */
  function sanitiseTree(root) {
    for (const element of [root, ...root.querySelectorAll("*")]) {
      if (element !== root && !root.contains(element)) continue; // already removed with its parent
      const tag = element.localName.toLowerCase();
      const allowed = HTML_TAGS.has(tag) || SVG_TAGS.has(tag) || /^fe[a-z]+$/.test(tag);
      if (!allowed || isUnsafeElement(element, tag)) {
        if (element === root) return null;
        element.remove();
        continue;
      }
      for (const attribute of [...element.attributes]) {
        const name = attribute.name.toLowerCase();
        const known = ATTRIBUTES.has(name) || name.startsWith("aria-") || name.startsWith("data-");
        // A named form or image can stand in for a property of the document that holds it.
        const shadowsDocument = name === "name" && (tag === "form" || tag === "img");
        // A window a link opens gets a handle on the page that opened it, unless the link says otherwise.
        // The page it opens could use the handle to put another page in this one's place. So a link
        // may not ask for the handle, and only a link in the page's own words may open a window at all:
        // a link inside a drawing is another kind of element, and may not.
        const opensWindow = name === "target" && (tag !== "a" || element.namespaceURI !== "http://www.w3.org/1999/xhtml");
        if (!known || name.startsWith("on") || shadowsDocument || opensWindow || !isAllowedUrl(tag, name, attribute.value) || pointsOutside(name, attribute.value)) {
          element.removeAttribute(attribute.name);
        } else if (name === "style") {
          element.setAttribute("style", cleanCss(attribute.value));
        }
      }
      if (tag !== "link" && (element.hasAttribute("rel") || element.hasAttribute("target"))) {
        const words = (element.getAttribute("rel") || "").toLowerCase().split(/\s+/).filter((word) => SAFE_REL.has(word));
        if (element.hasAttribute("target") && !words.includes("noopener")) words.push("noopener");
        if (words.length) element.setAttribute("rel", words.join(" "));
        else element.removeAttribute("rel");
      }
      if (tag === "style") element.textContent = cleanCss(element.textContent);
    }
    return root;
  }

  function serialise(doc) {
    return "<!doctype html>\n" + doc.documentElement.outerHTML;
  }

  /**
   * Parses and cleans a whole page. It is cleaned twice, the second time from its own
   * output, because markup can change meaning when it is written out and read back.
   */
  function sanitiseDocument(html) {
    let current = String(html);
    let doc = null;
    for (let pass = 0; pass < 2; pass += 1) {
      doc = new DOMParser().parseFromString(current, "text/html");
      sanitiseTree(doc.documentElement);
      current = serialise(doc);
    }
    return doc;
  }

  /** Parses and cleans one element. Returns null unless the markup is exactly one allowed element. */
  function sanitiseFragment(html) {
    let current = String(html);
    let root = null;
    for (let pass = 0; pass < 2; pass += 1) {
      const holder = document.createElement("template");
      holder.innerHTML = current;
      if (holder.content.children.length !== 1) return null;
      root = sanitiseTree(holder.content.firstElementChild);
      if (!root) return null;
      current = root.outerHTML;
    }
    return root;
  }

  // ---------------------------------------------------------------- parts of the page

  /**
   * Gives every element under the root a stable id, so notes and versions can point at
   * it. A drawing counts as one part: the shapes inside an svg are not selectable.
   */
  function stampParts(root, counter) {
    for (const element of root.querySelectorAll("*")) {
      const insideDrawing = element.parentElement && element.parentElement.closest("svg");
      if (insideDrawing) element.removeAttribute("data-sn");
      else if (!element.hasAttribute("data-sn")) {
        element.setAttribute("data-sn", "e" + counter.next);
        counter.next += 1;
      }
    }
  }

  function findPart(doc, id) {
    return /^e\d+$/.test(id || "") ? doc.querySelector('[data-sn="' + id + '"]') : null;
  }

  function stripPartIds(html) {
    const holder = document.createElement("template");
    holder.innerHTML = html;
    for (const element of holder.content.querySelectorAll("[data-sn], [data-sn-set]")) {
      element.removeAttribute("data-sn");
      element.removeAttribute("data-sn-set");
    }
    return holder.innerHTML;
  }

  // ---------------------------------------------------------------- notes: grouping, batching, checking

  /**
   * Turns pending notes into one item per element to rewrite. A note pinned inside an
   * element that also has a note joins the outer element's item, so no part is sent twice.
   */
  function groupNotes(doc, notes) {
    const byTarget = new Map();
    for (const note of notes) {
      const element = findPart(doc, note.target);
      if (!element) continue;
      if (!byTarget.has(note.target)) byTarget.set(note.target, { element, notes: [] });
      byTarget.get(note.target).notes.push(note);
    }
    const items = new Map();
    for (const [target, entry] of byTarget) {
      let outermost = target;
      for (let parent = entry.element.parentElement; parent; parent = parent.parentElement) {
        const parentId = parent.getAttribute("data-sn");
        if (parentId && byTarget.has(parentId)) outermost = parentId;
      }
      const host = byTarget.get(outermost);
      if (!items.has(outermost)) {
        items.set(outermost, {
          target: outermost,
          tag: host.element.localName.toLowerCase(),
          label: describe(host.element),
          inside: host.element.parentElement ? describe(host.element.parentElement) : "",
          html: host.element.outerHTML,
          notes: [],
        });
      }
      items.get(outermost).notes.push(...entry.notes);
    }
    return [...items.values()];
  }

  /** Splits items into requests under a size budget. A note that failed before is sent alone. */
  function batchItems(items, budget) {
    const batches = [];
    let current = [];
    let size = 0;
    for (const item of items) {
      const alone = item.notes.some((note) => note.failed);
      if (alone) {
        batches.push([item]);
        continue;
      }
      if (current.length && size + item.html.length > budget) {
        batches.push(current);
        current = [];
        size = 0;
      }
      current.push(item);
      size += item.html.length;
    }
    if (current.length) batches.push(current);
    return batches;
  }

  /**
   * Checks a notes reply against what was sent. A rewrite is used only if it names an
   * element that was sent, is one clean element, and is still the same kind of element.
   */
  function checkRewrites(reply, sent, counter) {
    const accepted = [];
    const rejected = [];
    const seen = new Set();
    for (const entry of Array.isArray(reply) ? reply : []) {
      const target = entry && typeof entry.target === "string" ? entry.target : "";
      const item = sent.get(target);
      if (!item || seen.has(target)) continue;
      seen.add(target);
      const root = sanitiseFragment(typeof entry.html === "string" ? entry.html : "");
      if (!root) {
        rejected.push({ item, reason: "The rewrite for this part was not one clean element, so it was not used." });
        continue;
      }
      if (root.localName.toLowerCase() !== item.tag) {
        rejected.push({ item, reason: "The rewrite came back as a different kind of element, so it was not used." });
        continue;
      }
      // A rewrite starts clean: it carries no ids and no record of earlier edits.
      for (const element of [root, ...root.querySelectorAll("[data-sn], [data-sn-set]")]) {
        element.removeAttribute("data-sn");
        element.removeAttribute("data-sn-set");
      }
      // A rewrite may name an icon, as the page it belongs to does. It is drawn in before the parts are numbered.
      drawIcons(root);
      root.setAttribute("data-sn", target);
      stampParts(root, counter);
      accepted.push({
        target,
        notes: item.notes,
        label: item.label,
        html: root.outerHTML,
        summary: typeof entry.summary === "string" ? entry.summary.slice(0, 160) : "",
        keep: true,
      });
    }
    for (const [target, item] of sent) {
      if (!seen.has(target)) rejected.push({ item, reason: "No rewrite came back for this part." });
    }
    return { accepted, rejected };
  }

  /**
   * Sends each batch in turn. A batch whose reply is cut short or unreadable is reported
   * against its notes and the next batch still goes. Other failures stop the run.
   */
  async function requestRewrites(batches, brief, stylesheet, ask, counter, signal) {
    const changes = [];
    const failures = [];
    for (const batch of batches) {
      if (signal && signal.aborted) break;
      const sent = new Map(batch.map((item) => [item.target, item]));
      const outgoing = batch.map((item) => ({
        target: item.target,
        element: item.label,
        inside: item.inside,
        html: stripPartIds(item.html),
        notes: item.notes.map((note) => note.text),
      }));
      try {
        const reply = await ask(Prompts.notesPrompt(brief, stylesheet, outgoing), signal);
        const { accepted, rejected } = checkRewrites(reply, sent, counter);
        changes.push(...accepted);
        failures.push(...rejected);
      } catch (error) {
        const code = error && error.code;
        if (code === "cancelled") throw error;
        for (const item of batch) failures.push({ item, reason: messageFor(error) });
        if (!["invalid_json", "refused", "empty_completion", "upstream_error"].includes(code)) break;
      }
    }
    return { changes, failures };
  }

  // ---------------------------------------------------------------- versions

  /** Keeps the first version and the newest ones. Returns the kept list and the ids dropped. */
  function pruneVersions(versions, maximum) {
    if (versions.length <= maximum) return { versions, pruned: [] };
    const excess = versions.length - maximum;
    return {
      versions: [versions[0], ...versions.slice(1 + excess)],
      pruned: versions.slice(1, 1 + excess).map((version) => version.id),
    };
  }

  /** The version one step back (-1) or forward (+1) from the one in use, or null at either end. */
  function neighbourVersion(site, step) {
    const index = site.versions.findIndex((version) => version.id === site.head);
    const next = site.versions[index + step];
    return index >= 0 && next ? next.id : null;
  }

  // ---------------------------------------------------------------- what failed, in plain words

  function messageFor(error) {
    const code = error && error.code;
    if (code === "not_granted") return "This page has not been allowed to ask Claude. Allow it in the page's permissions, then try again.";
    if (code === "rate_limited") {
      return error.reason === "usage_limit"
        ? "You have reached your usage limit. Try again later."
        : "Too many requests at once. Wait a minute, then try again.";
    }
    if (code === "refused") return "That request was declined. Change the wording, then try again.";
    if (code === "invalid_json") return "The reply was cut short or could not be read. Try again, or send fewer notes at once.";
    if (code === "empty_completion") return "Nothing came back. Ask for less, then try again.";
    if (code === "session_expired") return "You are signed out. Sign in again, then try again.";
    if (code === "prompt_too_large") return "That is too much to send in one go. Send fewer notes at once.";
    if (code === "empty_page") return "The reply held no page. Try again, or change the description.";
    if (["sampling_disabled", "not_declared", "capability_disabled", "capability_removed"].includes(code)) {
      return "Asking Claude is not available in this view.";
    }
    return "The request failed part-way. Try again.";
  }

  function saveFailureMessage(error) {
    const code = error && error.code;
    if (code === "too_large") {
      return "This version is larger than the 250 KB a saved version can hold, so it was not saved. Swap large images for smaller ones.";
    }
    if (code === "quota_exceeded") return "Storage for this page is full. Delete a site you no longer need, then make another change.";
    return "Saving failed. Your changes are still on screen. Make another change to try again.";
  }

  // ---------------------------------------------------------------- where sites are kept

  function createMemoryStore() {
    const sites = new Map();
    const versions = new Map();
    const logs = new Map();
    const groups = new Map();
    return {
      kind: "memory",
      async listSiteGroups() { return [...groups.values()]; },
      async saveSiteGroup(group) { groups.set(group.id, group); },
      async deleteSiteGroup(id) { groups.delete(id); },
      async listSites() { return [...sites.values()]; },
      async saveLog(name, record) { logs.set(name, record); },
      logs,
      async saveSite(site) { sites.set(site.id, site); },
      async deleteSite(site) { sites.delete(site.id); },
      async saveVersion(siteId, versionId, html) { versions.set(siteId + "/" + versionId, html); },
      async loadVersion(siteId, versionId) { return versions.get(siteId + "/" + versionId) || null; },
      async deleteVersion(siteId, versionId) { versions.delete(siteId + "/" + versionId); },
    };
  }

  // Saved sites and remembered choices are kept under this name. Change it and every saved site is left
  // where the tool no longer looks, so it stays whatever the tool is called.
  const STORE_NAME = "sitenotes";

  /** Sites kept in the viewer's own private area of the page's store. Nobody else can read it. */
  function createAccountStore(db, userId) {
    const sites = db.doc("data/users/" + userId + "/" + STORE_NAME).collection("sites");
    const versionOf = (siteId, versionId) => sites.doc(siteId).collection("versions").doc(versionId);
    // A site of several pages keeps one record of its own beside its pages: what belongs to the site and to no one page.
    const groups = db.doc("data/users/" + userId + "/" + STORE_NAME).collection("groups");
    return {
      kind: "account",
      async listSiteGroups() {
        const found = await groups.get();
        return found.docs.map((entry) => ({ ...entry.data(), id: entry.id }));
      },
      async saveSiteGroup(group) { await groups.doc(group.id).set(JSON.parse(JSON.stringify(group))); },
      async deleteSiteGroup(id) { await groups.doc(id).delete(); },
      async listSites() {
        const found = await sites.get();
        return found.docs.map((entry) => ({ ...entry.data(), id: entry.id }));
      },
      async saveSite(site) { await sites.doc(site.id).set(JSON.parse(JSON.stringify(site))); },
      async deleteSite(site) {
        // Deleting a document leaves the documents under it, so each version goes first.
        for (const version of site.versions) await versionOf(site.id, version.id).delete();
        await sites.doc(site.id).delete();
      },
      async saveVersion(siteId, versionId, html) {
        if (byteLength(html) > MAXIMUM_DOCUMENT_BYTES) throw { code: "too_large" };
        await versionOf(siteId, versionId).set({ html, at: Date.now() });
      },
      async loadVersion(siteId, versionId) {
        const found = await versionOf(siteId, versionId).get();
        return found.exists ? String(found.data().html || "") : null;
      },
      async deleteVersion(siteId, versionId) { await versionOf(siteId, versionId).delete(); },
      // A short record of the last run of something that can fail out of sight, such as research. It sits in the owner's own private area with the sites.
      async saveLog(name, record) { await db.doc("data/users/" + userId + "/" + STORE_NAME).collection("logs").doc(name).set(JSON.parse(JSON.stringify(record))); },
    };
  }

  // ---------------------------------------------------------------- colour

  function isHex(value) {
    return typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
  }

  function hexToRgb(hex) {
    const number = parseInt(hex.slice(1), 16);
    return [number >> 16, (number >> 8) & 255, number & 255];
  }

  function rgbToHex(rgb) {
    return "#" + rgb.map((channel) => Math.max(0, Math.min(255, Math.round(channel))).toString(16).padStart(2, "0")).join("");
  }

  let colourProbe = null;

  /**
   * Reads any CSS colour by painting one pixel with it, so named colours, hsl and oklch
   * all come back the same way. Returns null for anything that is not a plain colour.
   */
  function readColour(value) {
    const text = String(value || "").trim();
    if (!text || /var\(|url\(/i.test(text) || !window.CSS || !CSS.supports("color", text)) return null;
    if (!colourProbe) {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      colourProbe = canvas.getContext("2d", { willReadFrequently: true });
    }
    colourProbe.clearRect(0, 0, 1, 1);
    colourProbe.fillStyle = text;
    colourProbe.fillRect(0, 0, 1, 1);
    const [red, green, blue, alpha] = colourProbe.getImageData(0, 0, 1, 1).data;
    return alpha === 0 ? null : { hex: rgbToHex([red, green, blue]), alpha: Math.round((alpha / 255) * 100) / 100 };
  }

  function writeColour(hex, alpha) {
    if (!isHex(hex)) return "";
    if (alpha === undefined || alpha >= 0.995) return hex.toLowerCase();
    return "rgba(" + hexToRgb(hex).join(", ") + ", " + clampNumber(alpha, 0, 1, 1).toFixed(2) + ")";
  }

  function luminance(hex) {
    const [red, green, blue] = hexToRgb(hex).map((channel) => {
      const share = channel / 255;
      return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
  }

  /** The contrast ratio between two colours, from 1 (the same) to 21 (black on white). */
  function contrast(first, second) {
    const lighter = Math.max(luminance(first), luminance(second));
    const darker = Math.min(luminance(first), luminance(second));
    return (lighter + 0.05) / (darker + 0.05);
  }

  // Colours are turned in OKLCH, where turning the hue leaves how light a colour looks
  // almost unchanged. That is what keeps text readable after a roll.
  function hexToOklch(hex) {
    const [red, green, blue] = hexToRgb(hex).map((channel) => {
      const share = channel / 255;
      return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
    });
    const long = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue);
    const medium = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue);
    const short = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue);
    const a = 1.9779984951 * long - 2.428592205 * medium + 0.4505937099 * short;
    const b = 0.0259040371 * long + 0.7827717662 * medium - 0.808675766 * short;
    return {
      l: 0.2104542553 * long + 0.793617785 * medium - 0.0040720468 * short,
      c: Math.hypot(a, b),
      h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360,
    };
  }

  function oklchToHex(colour) {
    const toChannel = (linear) => 255 * (linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055);
    // A colour too vivid for the screen is brought back by fading it, never by clipping
    // one channel, which would change its hue.
    for (let chroma = colour.c; ; chroma *= 0.94) {
      const a = chroma * Math.cos((colour.h * Math.PI) / 180);
      const b = chroma * Math.sin((colour.h * Math.PI) / 180);
      const long = (colour.l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
      const medium = (colour.l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
      const short = (colour.l - 0.0894841775 * a - 1.291485548 * b) ** 3;
      const linear = [
        4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
        -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
        -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
      ];
      const inRange = linear.every((channel) => channel >= -0.0005 && channel <= 1.0005);
      if (inRange || chroma < 0.002) return rgbToHex(linear.map(toChannel));
    }
  }

  /**
   * Rolls a new palette by turning every colour the same way round the wheel, so the
   * colours keep their relationship. A roll is refused if any pair that was readable
   * before stops being readable. Returns a map of name to colour, or null.
   */
  function randomisePalette(colours, random) {
    const base = colours.map((colour) => ({ ...colour, lch: hexToOklch(colour.hex) }));
    if (!base.some((colour) => colour.lch.c >= 0.03)) return null;
    const pairs = [];
    for (let first = 0; first < base.length; first += 1) {
      for (let second = first + 1; second < base.length; second += 1) {
        const before = contrast(base[first].hex, base[second].hex);
        if (before >= 3) pairs.push([first, second, before >= 4.5 ? 4.5 : 3]);
      }
    }
    for (let attempt = 0; attempt < 24; attempt += 1) {
      const turn = 40 + random() * 280;
      const strength = 0.85 + random() * 0.3;
      const next = base.map((colour) => colour.lch.c < 0.03
        ? colour.hex
        : oklchToHex({ l: colour.lch.l, c: colour.lch.c * strength, h: (colour.lch.h + turn) % 360 }));
      if (pairs.every(([first, second, floor]) => contrast(next[first], next[second]) >= floor)) {
        return new Map(base.map((colour, index) => [colour.name, next[index]]));
      }
    }
    return null;
  }

  // ---------------------------------------------------------------- the site's own settings

  const EFFECTS_SHEET_ID = "site-notes-effects";
  const PREVIEW_SHEET_ID = "site-notes-preview";

  function siteSheets(doc) {
    return [...doc.querySelectorAll("style")].filter((sheet) => sheet.id !== EFFECTS_SHEET_ID && sheet.id !== PREVIEW_SHEET_ID && sheet.id !== HOLD_SHEET_ID);
  }

  const ROOT_BLOCK = /:root\s*\{([^}]*)\}/;

  /** The custom properties in the site's first :root block: where its palette and type are kept. */
  function readRootDeclarations(doc) {
    for (const sheet of siteSheets(doc)) {
      const block = ROOT_BLOCK.exec(sheet.textContent);
      if (!block) continue;
      const plain = block[1].replace(/\/\*[\s\S]*?\*\//g, "");
      return [...plain.matchAll(/(--[\w-]+)\s*:\s*([^;]+)/g)].map((found) => ({ name: found[1], value: found[2].trim() }));
    }
    return [];
  }

  /** Changes one custom property in that block. The value must already be one the tool built. */
  function writeRootDeclaration(doc, name, value, later) {
    if (!/^--[\w-]+$/.test(name) || /[;{}<]/.test(value)) return false;
    for (const sheet of siteSheets(doc)) {
      const text = sheet.textContent;
      if (!ROOT_BLOCK.test(text)) continue;
      const pattern = new RegExp("(" + name + "\\s*:\\s*)[^;}]+");
      const next = text.replace(ROOT_BLOCK, (block) => block.replace(pattern, (match, head) => head + value));
      if (next === text) return false;
      sheet.textContent = next;
      // A section on another ground takes its colours from these, so they are worked out again,
      // unless the caller is changing several and will do that once at the end.
      if (!later && /^--color-/.test(name)) refreshGrounds(doc);
      return true;
    }
    return false;
  }

  function readPalette(doc) {
    return readRootDeclarations(doc)
      .map((declaration) => ({ name: declaration.name, colour: readColour(declaration.value) }))
      .filter((entry) => entry.colour)
      .map((entry) => ({ name: entry.name, hex: entry.colour.hex, alpha: entry.colour.alpha }));
  }

  /** The custom properties that hold a font stack: they end in a generic family. */
  function readFontTokens(doc) {
    return readRootDeclarations(doc).filter((declaration) => /(serif|sans-serif|monospace|system-ui|cursive)\s*$/i.test(declaration.value));
  }

  // Faces offered in the editor, with their kind and the weights Google Fonts serves.
  const FONTS = {
    "Fraunces": ["serif", "wght@400;600;800"],
    "Newsreader": ["serif", "wght@400;600"],
    "Instrument Serif": ["serif", ""],
    "EB Garamond": ["serif", "wght@400;600;800"],
    "Playfair Display": ["serif", "wght@400;700;900"],
    "DM Serif Display": ["serif", ""],
    "Young Serif": ["serif", ""],
    "Spectral": ["serif", "wght@400;600;800"],
    "IBM Plex Serif": ["serif", "wght@400;600;700"],
    "Bricolage Grotesque": ["sans", "wght@400;600;800"],
    "Archivo": ["sans", "wght@400;600;800"],
    "Anton": ["sans", ""],
    "Barlow Condensed": ["sans", "wght@400;600;800"],
    "Syne": ["sans", "wght@400;600;800"],
    "Chivo": ["sans", "wght@400;600;800"],
    "Red Hat Display": ["sans", "wght@400;600;800"],
    "Hanken Grotesk": ["sans", "wght@400;600;800"],
    "Schibsted Grotesk": ["sans", "wght@400;600;800"],
    "Atkinson Hyperlegible": ["sans", "wght@400;700"],
    "IBM Plex Sans": ["sans", "wght@400;600;700"],
    "Geist": ["sans", "wght@400;600;800"],
    "IBM Plex Mono": ["mono", "wght@400;600"],
    "Courier Prime": ["mono", "wght@400;700"],
    "DM Mono": ["mono", "wght@400;500"],
    "Martian Mono": ["mono", "wght@400;600;800"],
    "Caveat": ["script", "wght@400;700"],
    // The wider list comes with the design guide, each face checked as one Google Fonts serves.
    ...((window.SiteNotesGuides || {}).fonts || {}),
  };
  // The faces of the kit's type sets are offered wherever a face can be chosen, so a kit page's own faces can be loaded and changed.
  for (const set of (window.SiteNotesKit || { SETS: [] }).SETS) {
    for (const [face, spec, kind] of [[...set.display, set.kind], [...set.body, "sans"], [...set.label, "mono"]]) {
      if (!FONTS[face]) FONTS[face] = [kind, spec];
    }
  }

  const TYPE_PAIRINGS = [
    ["Fraunces", "IBM Plex Sans"], ["Bricolage Grotesque", "Newsreader"], ["Anton", "IBM Plex Serif"],
    ["Instrument Serif", "Hanken Grotesk"], ["Archivo", "Spectral"], ["Playfair Display", "Schibsted Grotesk"],
    ["Barlow Condensed", "Courier Prime"], ["Syne", "IBM Plex Mono"], ["Young Serif", "Atkinson Hyperlegible"],
    ["EB Garamond", "Red Hat Display"], ["DM Serif Display", "Chivo"], ["Martian Mono", "Newsreader"],
  ];

  // Every face Google Fonts serves is offered in the editor too, so the owner can swap to any of them and not only
  // to the tool's own few. The list is the tool's copy, taken on a known day. It is never shown to the model.
  const FACE_KINDS = { s: "sans", f: "serif", d: "sans", h: "script", m: "mono" };
  const CATALOGUE = new Set();
  for (const row of String((window.SiteNotesFonts || {}).faces || "").split("\n")) {
    const [face, kind, weights] = row.split("|");
    if (!face) continue;
    CATALOGUE.add(face);
    if (!Object.prototype.hasOwnProperty.call(FONTS, face)) FONTS[face] = [FACE_KINDS[kind] || "sans", weights && weights !== "400" ? "wght@" + weights : ""];
  }

  /** The faces a page asks Google Fonts for, by name, read from its links. */
  function linkedFaces(doc) {
    const names = [];
    for (const link of doc.querySelectorAll('link[href^="https://fonts.googleapis.com/"]')) {
      let url;
      try { url = new URL(link.getAttribute("href")); } catch (error) { continue; }
      // The newer address gives each face its own family value. The older one joins them with a bar.
      for (const family of url.searchParams.getAll("family")) for (const one of family.split("|")) names.push(one.split(":")[0].replace(/\+/g, " ").trim());
    }
    return [...new Set(names.filter(Boolean))];
  }

  /**
   * Gives each face a link of its own. When several faces share one link and one of them is misspelt, Google
   * answers the whole request with an error, and the page loses every face. Apart, a bad name costs only itself.
   */
  function splitFontLinks(doc) {
    let split = 0;
    for (const link of [...doc.querySelectorAll('link[href^="https://fonts.googleapis.com/css2"]')]) {
      let url;
      try { url = new URL(link.getAttribute("href")); } catch (error) { continue; }
      const families = url.searchParams.getAll("family").filter((family) => /^[A-Za-z0-9 :@;,.]{1,200}$/.test(family));
      if (families.length < 2) continue;
      const display = /^[a-z]{1,12}$/.test(url.searchParams.get("display") || "") ? url.searchParams.get("display") : "swap";
      for (const family of families) {
        const own = doc.createElement("link");
        own.setAttribute("rel", "stylesheet");
        own.setAttribute("href", "https://fonts.googleapis.com/css2?family=" + family.replace(/ /g, "+") + "&display=" + display);
        link.before(own);
      }
      link.remove();
      split += 1;
    }
    return split;
  }

  /**
   * What the owner should know about a page's faces: any it names that Google's list does not hold, which will
   * show as a system face, and any the owner has said read as machine-made. A warning, never a refusal: a face
   * added since the list was taken is not on it either.
   */
  function faceReport(doc, avoid) {
    const named = linkedFaces(doc);
    const barred = (Array.isArray(avoid) ? avoid : []).map((face) => String(face).toLowerCase());
    return {
      named,
      unknown: CATALOGUE.size ? named.filter((face) => !CATALOGUE.has(face)) : [],
      overused: named.filter((face) => barred.includes(face.toLowerCase())),
    };
  }

  // ---------------------------------------------------------------- icons

  // A built page names an icon and the tool draws it. The shapes are Lucide's, which the tool already loads for
  // its own buttons, so a page gets real icons without carrying a script or a file. The page's own stylesheet
  // sets their size, weight and colour, which is where one site's icons come to differ from another's.
  // This mark is the new path's own. The older icons use another, so the two never meet.
  const ICON_MARK = "data-lucide";
  const ICON_PARTS = new Set(["path", "circle", "rect", "line", "polyline", "polygon", "ellipse"]);

  /**
   * Draws every icon a page, or one part of it, names. A name is a reply's own words, so it is held to plain
   * letters, figures and hyphens and looked up as one of the library's own names, and nothing else of it is
   * used: the drawing comes from the library, never from the reply. An icon whose name the library does not
   * have is taken out and its name handed back, so the owner can be told. Where the library itself did not
   * load, nothing is touched.
   */
  function drawIcons(root) {
    const library = window.lucide && window.lucide.icons && typeof window.lucide.icons === "object" ? window.lucide.icons : null;
    const holders = root && root.querySelectorAll ? [...(root.matches && root.matches("[" + ICON_MARK + "]") ? [root] : []), ...root.querySelectorAll("[" + ICON_MARK + "]")] : [];
    if (!library) return { drawn: 0, missing: [], unavailable: holders.length > 0 };
    const doc = root.ownerDocument || root;
    const missing = [];
    let drawn = 0;
    for (const holder of holders) {
      const name = (holder.getAttribute(ICON_MARK) || "").trim().toLowerCase();
      const key = /^[a-z0-9-]{1,40}$/.test(name) ? name.split("-").map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("") : "";
      const shape = key && Object.prototype.hasOwnProperty.call(library, key) ? library[key] : null;
      const parts = Array.isArray(shape) && Array.isArray(shape[2]) ? shape[2].filter((part) => Array.isArray(part) && ICON_PARTS.has(part[0])) : [];
      if (!parts.length) {
        missing.push(name.replace(/[^a-z0-9-]/g, "").slice(0, 40) || "(no name)");
        if (holder !== root) holder.remove();
        continue;
      }
      const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
      // One unit square of 24, sized to the text it sits in until the page's own stylesheet says otherwise.
      for (const [attribute, value] of [["viewBox", "0 0 24 24"], ["width", "1em"], ["height", "1em"], ["fill", "none"], ["stroke", "currentColor"],
        ["stroke-width", "2"], ["stroke-linecap", "round"], ["stroke-linejoin", "round"], ["aria-hidden", "true"]]) svg.setAttribute(attribute, value);
      for (const [tag, attributes] of parts) {
        const part = doc.createElementNS("http://www.w3.org/2000/svg", tag);
        for (const [attribute, value] of Object.entries(attributes && typeof attributes === "object" ? attributes : {})) {
          if (attribute !== "key") part.setAttribute(attribute, String(value));
        }
        svg.append(part);
      }
      // The drawing goes through the same cleaning as anything else that enters a page.
      if (!sanitiseTree(svg)) { if (holder !== root) holder.remove(); continue; }
      holder.replaceChildren(svg);
      drawn += 1;
    }
    return { drawn, missing: [...new Set(missing)], unavailable: false };
  }

  /** How much is on a page, for the owner to see at a glance. These figures are for the owner only and go into no request. */
  function depthCounts(doc) {
    if (!doc || !doc.body) return null;
    const words = doc.body.cloneNode(true);
    for (const hidden of words.querySelectorAll("style, script, svg")) hidden.remove();
    const drawings = [...doc.body.querySelectorAll("svg")].filter((svg) => !svg.closest("[" + ICON_MARK + "]") && !(svg.parentElement && svg.parentElement.closest("svg")));
    return {
      elements: doc.body.querySelectorAll("*").length,
      words: String(words.textContent || "").split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length,
      drawings: drawings.length,
      icons: doc.body.querySelectorAll("[" + ICON_MARK + "] svg").length,
      pictures: doc.body.querySelectorAll("img").length,
      animations: (siteSheets(doc).map((sheet) => sheet.textContent).join("\n").match(/@keyframes\s/g) || []).length,
    };
  }

  function fontStack(name) {
    const kind = FONTS[name] ? FONTS[name][0] : "sans";
    const fallback = { serif: "Georgia, serif", mono: "ui-monospace, Consolas, monospace", script: "cursive", sans: "system-ui, sans-serif" }[kind];
    return '"' + name + '", ' + fallback;
  }

  /** Makes sure the site loads a face from the list. Only Google Fonts addresses are ever added. */
  function ensureFont(doc, name) {
    if (!FONTS[name]) return false;
    const family = "family=" + name.replace(/ /g, "+");
    const loaded = [...doc.querySelectorAll("link")].some((link) => {
      const href = link.getAttribute("href") || "";
      return href.includes(family + ":") || href.includes(family + "&") || href.endsWith(family);
    });
    if (!loaded) {
      const link = doc.createElement("link");
      link.setAttribute("rel", "stylesheet");
      link.setAttribute("href", "https://fonts.googleapis.com/css2?" + family + (FONTS[name][1] ? ":" + FONTS[name][1] : "") + "&display=swap");
      doc.head.append(link);
    }
    return true;
  }

  // ---------------------------------------------------------------- building style values

  // Every value the editor writes is built here from numbers, colours and fixed words.
  // Nothing typed by hand is ever written into a style as it stands.

  function clampNumber(value, minimum, maximum, fallback) {
    const number = Number(value);
    return value === "" || value === null || !Number.isFinite(number) ? fallback : Math.min(maximum, Math.max(minimum, number));
  }

  function gradientCss(kind, angle, stops) {
    const colours = (Array.isArray(stops) ? stops : []).filter(isHex).slice(0, 4);
    if (colours.length < 2) return "";
    return kind === "radial"
      ? "radial-gradient(circle at center, " + colours.join(", ") + ")"
      : "linear-gradient(" + Math.round(clampNumber(angle, 0, 360, 180)) + "deg, " + colours.join(", ") + ")";
  }

  function readGradient(text) {
    const found = /(linear|radial)-gradient\((.*)\)/i.exec(String(text || ""));
    if (!found) return null;
    const angle = /(-?\d+(?:\.\d+)?)deg/.exec(found[2]);
    // A browser hands a gradient back with its colours rewritten as rgb(), so both forms are read.
    const stops = (found[2].match(/#[0-9a-f]{6}\b|rgba?\([^)]*\)/gi) || []).map((stop) => {
      if (stop.startsWith("#")) return stop.toLowerCase();
      const channels = stop.match(/\d+(\.\d+)?/g) || [];
      return rgbToHex(channels.slice(0, 3).map(Number));
    });
    return { kind: found[1].toLowerCase(), angle: angle ? Number(angle[1]) : 180, stops };
  }

  function shadowCss(shadow) {
    if (!shadow || !isHex(shadow.colour)) return "";
    const whole = (value, minimum, maximum) => Math.round(clampNumber(value, minimum, maximum, 0));
    return whole(shadow.x, -200, 200) + "px " + whole(shadow.y, -200, 200) + "px " + whole(shadow.blur, 0, 400) + "px " +
      whole(shadow.spread, -100, 200) + "px rgba(" + hexToRgb(shadow.colour).join(", ") + ", " + (clampNumber(shadow.alpha, 0, 100, 25) / 100).toFixed(2) + ")";
  }

  function readShadow(text) {
    // A browser hands a shadow back with the colour moved to the front, so the lengths
    // and the colour are read separately.
    const lengths = /(-?\d+)px (-?\d+)px (\d+)px (-?\d+)px/.exec(String(text || ""));
    const colour = /rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)/.exec(String(text || ""));
    if (!lengths || !colour) return null;
    return {
      x: Number(lengths[1]), y: Number(lengths[2]), blur: Number(lengths[3]), spread: Number(lengths[4]),
      colour: rgbToHex([Number(colour[1]), Number(colour[2]), Number(colour[3])]),
      alpha: colour[4] === undefined ? 100 : Math.round(Number(colour[4]) * 100),
    };
  }

  // name, unit, the value that means "off", lowest, highest
  const FILTERS = [
    ["blur", "px", 0, 0, 40], ["brightness", "%", 100, 0, 300], ["contrast", "%", 100, 0, 300], ["saturate", "%", 100, 0, 300],
    ["hue-rotate", "deg", 0, 0, 360], ["grayscale", "%", 0, 0, 100], ["sepia", "%", 0, 0, 100], ["invert", "%", 0, 0, 100],
  ];
  const TRANSFORMS = [
    ["perspective", "px", 0, 0, 4000], ["rotateX", "deg", 0, -180, 180], ["rotateY", "deg", 0, -180, 180], ["rotateZ", "deg", 0, -180, 180],
    ["translateZ", "px", 0, -1000, 1000], ["scale", "", 1, 0.1, 4], ["skewX", "deg", 0, -80, 80],
  ];

  /** Writes a filter or a transform from a table of functions, leaving out the ones at rest. */
  function composeFunctions(table, values) {
    return table
      .map(([name, unit, rest, minimum, maximum]) => {
        const amount = clampNumber(values ? values[name] : rest, minimum, maximum, rest);
        return amount === rest ? "" : name + "(" + amount + unit + ")";
      })
      .filter(Boolean)
      .join(" ");
  }

  function readFunctions(text) {
    const found = {};
    for (const part of String(text || "").matchAll(/([a-zA-Z-]+)\(\s*(-?\d+(?:\.\d+)?)[a-z%]*\s*\)/g)) found[part[1]] = Number(part[2]);
    return found;
  }

  /** A width or height typed by hand: a number with a unit, or auto, or none. */
  function isSize(value) {
    return /^(auto|none|\d{1,4}(\.\d{1,2})?(px|%|rem|em|ch))$/.test(String(value).trim());
  }

  // ---------------------------------------------------------------- changing a part

  function readEdits(part) {
    try {
      const edits = JSON.parse(part.getAttribute("data-sn-set") || "{}");
      return edits && typeof edits === "object" && !Array.isArray(edits) ? edits : {};
    } catch (error) {
      return {};
    }
  }

  /**
   * Sets one inline style on a part and remembers what was there before the first
   * change, so "reset" can put back the generator's own value and not just delete it.
   */
  function setPartStyle(part, property, value) {
    if (!/^[a-z-]+$/.test(property)) return;
    const edits = readEdits(part);
    if (!(property in edits)) edits[property] = part.style.getPropertyValue(property);
    if (value === "" || value === null || value === undefined) part.style.removeProperty(property);
    else part.style.setProperty(property, String(value));
    part.setAttribute("data-sn-set", JSON.stringify(edits));
  }

  function resetPart(part) {
    for (const [property, original] of Object.entries(readEdits(part))) {
      if (!/^[a-z-]+$/.test(property)) continue;
      if (typeof original === "string" && original) part.style.setProperty(property, cleanCss(original));
      else part.style.removeProperty(property);
    }
    part.removeAttribute("data-sn-set");
    part.removeAttribute("data-sn-tilt");
    if (!part.getAttribute("style")) part.removeAttribute("style");
  }

  /** Copies a part and puts the copy straight after it. The copy and everything in it get new ids. */
  function duplicatePart(part, counter) {
    const copy = part.cloneNode(true);
    // A page has one pane. A copy of it is an ordinary part in the column.
    copy.removeAttribute("data-pane");
    const everything = [copy, ...copy.querySelectorAll("*")];
    // Labels, tabs and drawings point at parts of themselves by id. The copy gets its own ids, and
    // everything inside it that pointed at one is pointed at the copy's, so the copy works on its own
    // and a change to it does not land on the original.
    const suffix = "-copy" + counter.next;
    const renamed = new Map();
    for (const element of everything) {
      element.removeAttribute("data-sn");
      const id = element.getAttribute("id");
      if (id) renamed.set(id, id + suffix);
    }
    const LISTS = new Set(["for", "aria-labelledby", "aria-describedby", "aria-controls", "aria-owns", "aria-activedescendant"]);
    for (const element of everything) {
      for (const attribute of [...element.attributes]) {
        const name = attribute.name.toLowerCase();
        const bare = attribute.value.startsWith("#") ? attribute.value.slice(1) : null;
        if (name === "id") element.setAttribute("id", renamed.get(attribute.value));
        else if (LISTS.has(name)) element.setAttribute(attribute.name, attribute.value.split(/\s+/).map((id) => renamed.get(id) || id).join(" "));
        else if ((name === "href" || name === "xlink:href") && renamed.has(bare)) element.setAttribute(attribute.name, "#" + renamed.get(bare));
        else if (attribute.value.includes("url(")) {
          // A reference is written bare or in quotes. Both forms are followed.
          element.setAttribute(attribute.name, attribute.value.replace(/url\(\s*["']?#([^"')\s]+)["']?\s*\)/g,
            (match, id) => (renamed.has(id) ? "url(#" + renamed.get(id) + ")" : match)));
        }
      }
    }
    // The copy's radio buttons are a group of their own, so picking one in the copy leaves the original's alone.
    for (const radio of copy.querySelectorAll('input[type="radio" i][name]')) radio.setAttribute("name", radio.getAttribute("name") + suffix);
    part.after(copy);
    stampParts(copy.parentElement, counter);
    return copy;
  }

  /** Moves a part one place earlier (-1) or later (+1) among its neighbours. */
  function movePart(part, step) {
    const neighbour = step < 0 ? part.previousElementSibling : part.nextElementSibling;
    if (!neighbour) return false;
    if (step < 0) neighbour.before(part);
    else neighbour.after(part);
    return true;
  }

  const TILT_RULES =
    "[data-sn-tilt]{transition:transform .35s cubic-bezier(.2,.7,.2,1)}" +
    "[data-sn-tilt]:hover{transform:perspective(900px) rotateX(6deg) rotateY(-8deg) translateZ(12px)!important}" +
    "@media (prefers-reduced-motion:reduce){[data-sn-tilt]{transition:none}[data-sn-tilt]:hover{transform:none!important}}";

  /**
   * Keeps the one stylesheet the tool owns in step with the page: it is there while any
   * part tilts on hover, and gone when none does. Copies and deletions need no bookkeeping.
   */
  function syncEffects(doc) {
    const sheet = doc.querySelector('style[id="' + EFFECTS_SHEET_ID + '"]');
    const needed = doc.querySelector("[data-sn-tilt]") !== null;
    if (needed && !sheet) {
      const added = doc.createElement("style");
      added.setAttribute("id", EFFECTS_SHEET_ID);
      added.textContent = TILT_RULES;
      doc.head.append(added);
    } else if (!needed && sheet) {
      sheet.remove();
    }
  }

  // ---------------------------------------------------------------- saving the site as a file

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  /** Uploaded pictures live with this page. A saved file needs its own copy of each. */
  async function embedUploadedImages(doc) {
    const copies = new Map();
    let missing = 0;
    const embed = async (path) => {
      if (!copies.has(path)) {
        try {
          const response = await fetch(path);
          if (!response.ok) throw new Error("not found");
          copies.set(path, await blobToDataUrl(await response.blob()));
        } catch (error) {
          copies.set(path, null);
          missing += 1;
        }
      }
      return copies.get(path);
    };
    // A saved file has to stand alone, so uploads and the app's own photographs are both copied into it.
    for (const image of doc.querySelectorAll('img[src^="/_blob/"], img[src^="stock/"]')) {
      if (image.getAttribute("src").startsWith("stock/") && !isStockPhoto(image.getAttribute("src"))) continue;
      const copy = await embed(image.getAttribute("src"));
      if (copy) image.setAttribute("src", copy);
    }
    for (const element of doc.querySelectorAll('[style*="/_blob/"], [style*="stock/"]')) {
      let style = element.getAttribute("style");
      const paths = (style.match(/\/_blob\/[\w-]+|stock\/[a-z0-9-]+\.jpg/g) || []).filter((path) => path.startsWith("/_blob/") || isStockPhoto(path));
      for (const path of paths) {
        const copy = await embed(path);
        if (copy) style = style.split(path).join(copy);
      }
      element.setAttribute("style", style);
    }
    // A stylesheet can set a photograph as a background too. It is copied in the same way.
    for (const sheet of doc.querySelectorAll("style")) {
      let text = sheet.textContent;
      const paths = [...new Set(text.match(/\/_blob\/[\w-]+|stock\/[a-z0-9-]+\.jpg/g) || [])].filter((path) => path.startsWith("/_blob/") || isStockPhoto(path));
      for (const path of paths) {
        const copy = await embed(path);
        if (copy) text = text.split(path).join(copy);
      }
      if (paths.length) sheet.textContent = text;
    }
    return missing;
  }

  // ---------------------------------------------------------------- dealing a direction

  // The design guide: its rules, themes and page shapes. A site is built from one theme
  // and one page shape. Both are dealt, so that a run of sites does not come out alike.
  const Guides = window.SiteNotesGuides || { themes: [], shapes: [], genres: {}, anatomy: { intro: "", jobs: {}, endings: "" } };
  const JOBS = ["subscribe", "book", "visit", "attend", "buy", "try", "sign up", "hire", "join", "follow", "listen"];
  // What a page shows. A page of words alone read as a poster, so that kind is no longer dealt:
  // a subject once read as "words" is a "product" page, whose pictures are built in the page.
  const MATERIALS = ["photo", "product"];
  const materialOf = (name) => (name === "words" ? "product" : MATERIALS.includes(name) ? name : "photo");

  const ASK_WORDS = new Set("build make create design need want please page site website landing called for and the with that this our your".split(" "));
  const wordsOf = (text) => String(text || "").toLowerCase().replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter((word) => word.length > 2 && !ASK_WORDS.has(word));

  function stem(word) {
    let cut = word.replace(/(?:ing|ed)$/, "");
    if (cut.length < 3) cut = word;
    return cut.endsWith("ss") ? cut : cut.replace(/s$/, "");
  }

  /** The three things two themes must not share to look different: paper, kind of display face, accent. */
  const axesOf = (theme) => theme.paper.band + "/" + theme.display.class + "/" + theme.accent.band;

  const GENRE_WORDS = [
    ["atmospheric", /\b(ai|generative|music|video|voice|dark|atmospheric)\b/g],
    ["modern-minimal", /\b(saas|enterprise|api|platform|developer|infra|infrastructure|b2b|software)\b/g],
    ["playful", /\b(playful|fun|friendly|soft|kids|games?|community)\b/g],
  ];

  /** The genre a description asks for, by the words in it. Most descriptions name none and are editorial. */
  function genreOf(description) {
    const text = String(description || "").toLowerCase();
    let genre = "editorial";
    let most = 0;
    for (const [name, pattern] of GENRE_WORDS) {
      const hits = (text.match(pattern) || []).length;
      if (hits > most) { genre = name; most = hits; }
    }
    return genre;
  }

  /** Three from the ranked themes: the best fit, then ones that differ from it in paper and in axes. */
  function pickThree(pool, exclude) {
    const free = pool.filter((entry) => !exclude.has(entry.theme.slug));
    const picked = [];
    if (!free.length) return picked;
    picked.push(free[0]);
    const rest = () => free.filter((entry) => !picked.includes(entry));
    const axes = (entry) => axesOf(entry.theme);
    if (rest().length) {
      const best = rest()[0];
      const other = rest().find((entry) => entry.theme.paper.band !== picked[0].theme.paper.band && entry.fit >= best.fit - 2 && axes(entry) !== axes(picked[0]));
      picked.push(other || rest().find((entry) => axes(entry) !== axes(picked[0])) || best);
    }
    while (picked.length < 3 && rest().length) {
      picked.push(rest().find((entry) => picked.every((taken) => axes(taken) !== axes(entry))) || rest()[0]);
    }
    return picked;
  }

  /**
   * Deals three themes for a description. A theme scores for each of its keywords the
   * description uses, more for a keyword few themes share, and for matching the genre.
   * The themes of the last three sites are left out, and so is any theme that shares
   * all three axes with the last one. Chance only parts themes that score the same.
   */
  function dealThemes(description, recent, random, exclude) {
    const genre = genreOf(description);
    const latest = (Array.isArray(recent) ? recent : []).slice(0, 3);
    const recentThemes = new Set(latest.map((pick) => String(pick.theme || "").toLowerCase()));
    const lastAxes = latest[0] && latest[0].axes ? String(latest[0].axes) : "";
    const occupied = new Set(latest.map((pick) => pick.axes).filter(Boolean));
    const asked = new Set(wordsOf(description).map(stem));
    const shared = new Map();
    for (const theme of Guides.themes) {
      for (const keyword of new Set(theme.keywords.map((entry) => entry.toLowerCase()))) shared.set(keyword, (shared.get(keyword) || 0) + 1);
    }
    const scored = Guides.themes.map((theme) => {
      let fit = 0;
      const hits = [];
      for (const keyword of theme.keywords) {
        if (!keyword.toLowerCase().split(/\s+/).map(stem).every((part) => asked.has(part))) continue;
        const count = shared.get(keyword.toLowerCase());
        fit += count <= 2 ? 3 : count <= 4 ? 2 : 1;
        hits.push(keyword);
      }
      fit += theme.genre === genre ? 2 : -1;
      // A page for software leans to the dark themes, where a tinted near-black and one accent are dealt.
      if ((genre === "atmospheric" || genre === "modern-minimal") && toneOf(theme) === "dark") fit += 1;
      const blocked = recentThemes.has(theme.slug) || (lastAxes !== "" && lastAxes === axesOf(theme));
      if (occupied.has(axesOf(theme)) && !blocked) fit -= 1;
      return { theme, fit, hits, blocked, order: random() };
    });
    const pool = scored.filter((entry) => !entry.blocked).sort((first, second) => second.fit - first.fit || first.order - second.order);
    const dealt = pickThree(pool, new Set(exclude || []));
    // When every theme has been dealt once, the hand starts again from the whole pool.
    return { genre, dealt: dealt.length ? dealt : pickThree(pool, new Set()) };
  }

  // The structural choices a page falls into when nothing varies them: its shape, how the
  // hero stands, the kind of navigation and footer, what follows the hero. Each is drawn
  // from these lists, by the page's material and the visitor's job.
  const DRAW = {
    shapes: {
      photo: ["Photographic", "Marquee Hero", "Split Studio", "Catalogue", "Narrative Workflow", "Bento Grid", "Conversational FAQ", "Letter", "Feature Stack"],
      product: ["Workbench", "Feature Stack", "Bento Grid", "Narrative Workflow", "Marquee Hero", "Split Studio", "Conversational FAQ", "Map / Diagram", "Stat-Led"],
    },
    // Every form here has something to see in it. A headline on a ground alone (a Ledge, a Banner, a Corridor) is a poster, and is no longer dealt.
    heroes: { photo: ["Poster", "Stage", "Settled"], product: ["Stage", "Settled"] },
    navs: ["edge-aligned", "floating pill", "masthead", "slab", "search-led bar", "banner over a bar that stays"],
    footers: ["mast", "statement", "colophon block", "newsletter-first", "letter close", "index columns"],
    openers: ["Split", "Showcase", "Grid", "Bento", "Rows", "Table", "Steps", "Statement", "Rail", "Pinned", "Switcher", "Index", "Schedule", "Offer"],
    jobs: {
      "subscribe": { sections: ["an example issue set as it arrives (a sample)", "the archive as an Index of past issues (sample titles)", "who writes it, with a picture slot", "the contents of one issue, as rows"], close: ["a second subscribe field under the archive", "the archive itself, ending on the latest issue"], open: ["Index", "Rail", "Statement", "Split"], heroes: ["Counter", "Index", "Settled"], action: ["the subscribe field in the hero, beside the latest issue", "the subscribe field in the hero and once more under the issues"] },
      "book": { sections: ["the menu as a Switcher by lunch and dinner (sample dishes, no prices unless given)", "the room as a full-bleed photograph with no head", "hours and the address as a section of their own", "the next free times as buttons"], close: ["hours, the address and the booking again", "the booking beside one last photograph"], open: ["Switcher", "Index", "Schedule", "Split", "Showcase"], heroes: ["Counter", "Poster", "Stage", "Index"], action: ["a sticky booking bar", "the booking times in the hero", "the booking beside the menu or the rooms"] },
      "visit": { sections: ["what is on now as the lead picture", "what is coming as dated rows", "the shelves or the rooms as a Rail", "getting there, with the hours"], close: ["visit information and the address", "what is on next"], open: ["Showcase", "Schedule", "Rail", "Split"], heroes: ["Poster", "Stage"], action: ["hours and the address in the hero", "hours, the map and the way in at the close", "a sticky bar with today's hours"] },
      "attend": { sections: ["the days as a Schedule", "the lineup as an Index, set large", "ticket tiers as rows", "the place and how to get there", "questions as rows"], close: ["tickets again", "the questions", "the mailing list for the next edition"], open: ["Schedule", "Index", "Rail", "Showcase"], heroes: ["Index", "Poster", "Counter"], action: ["tickets in the hero", "tickets beside the lineup", "a sticky ticket bar"] },
      "buy": { sections: ["the range as an Offer or a Rail (sample names; no prices unless given)", "the thing in use, close and large", "how it is made, as a Pinned run", "delivery and care as plain facts"], close: ["the offer again", "delivery and the guarantee as plain facts"], open: ["Offer", "Rail", "Showcase", "Switcher"], heroes: ["Counter", "Stage", "Poster"], action: ["the offer as the hero", "a sticky buy bar", "the offer after the product close up"] },
      "try": { sections: ["features as named moments in screens (Pinned or Switcher)", "a before and after", "the platforms and what it needs"], close: ["the download beside one last screen"], open: ["Pinned", "Switcher", "Showcase", "Rail"], heroes: ["Counter", "Stage", "Settled"], action: ["the download beside the screen in the hero", "the download in the hero and at the close"] },
      "sign up": { sections: ["the product at work as a Pinned run", "a code sample or the integration", "pricing as a table with its period switch", "questions as rows"], close: ["the hero's action in a short band", "the code sample"], open: ["Pinned", "Switcher", "Showcase", "Bento", "Table"], heroes: ["Stage", "Settled", "Counter"], action: ["sign up in the hero", "sign up in the hero and beside the price"] },
      "hire": { sections: ["the work as an Index of projects with pictures", "one project opened as a case", "what the studio does, as a short list", "where it is"], close: ["contact details per office", "a plain email and phone"], open: ["Index", "Rail", "Showcase", "Statement"], heroes: ["Index", "Poster", "Settled"], action: ["the enquiry after the work", "a contact line in the nav and at the close"] },
      // A club with fixtures is followed, not joined: read as "join" it came out with membership rows and a form, like a gym.
      "follow": { sections: ["the fixtures as a Schedule with the next one marked", "the latest results or the league table as a Table (sample rows unless given)", "the squad or the members as an Index, the names set large", "tickets and how to get in, as rows", "the ground and how to get there"], close: ["tickets and the next date again", "how to get there"], open: ["Schedule", "Index", "Table", "Showcase"], heroes: ["Index", "Poster", "Counter"], action: ["tickets beside the next date in the hero", "the next date in the hero, with tickets under it"] },
      "join": { sections: ["what a session is like, shown", "when and where as a Schedule", "membership options as rows", "first-visit guidance"], close: ["the first visit", "the membership options"], open: ["Schedule", "Grid", "Split", "Showcase"], heroes: ["Counter", "Poster", "Settled"], action: ["join in the hero", "join beside the schedule"] },
      "listen": { sections: ["the record with its tracks as an Index (sample titles unless given)", "dates as rows with ticket links", "earlier work as covers in a Rail", "a live photograph or the video"], close: ["the dates", "more of the catalogue", "the mailing list"], open: ["Index", "Rail", "Showcase", "Schedule"], heroes: ["Poster", "Index", "Counter"], action: ["the player or the record in the hero", "listen in the hero and the dates beside it"] },
    },
    leads: {
      photo: ["the place", "the thing itself, close", "the making", "the offer and its price", "the season or the date", "the people at work"],
      product: ["the job it does", "the screen at work", "the speed or the limit", "the material it handles", "the price", "the before and after"],
    },
  };

  // The forms a hero can take. They differ in where things stand, not in colour, so two sites
  // dealt different forms have different first screens. Only a Stage is an object turned in
  // space with layers standing off it: when every page was told to build one, every page had
  // the same top. `built` marks a form whose visual is a thing made in the page (a screen, a
  // paper, a list), which is written by a request of its own. `photo` marks a form that
  // cannot stand without a photograph.
  const HERO_FORMS = {
    Stage: { built: true, depth: true },
    Settled: { built: true },
    Counter: { built: true },
    Index: { built: true },
    Poster: { photo: true },
    Ledge: {},
    Banner: {},
    Corridor: {},
  };
  const heroForm = (name) => Object.keys(HERO_FORMS).find((form) => form.toLowerCase() === String(name || "").trim().toLowerCase()) || "Settled";

  /** Whether a plan's hero has a visual built in the page, which a request of its own writes. */
  function heroIsBuilt(plan) {
    const hero = plan && plan.hero && typeof plan.hero === "object" ? plan.hero : {};
    return !hero.photo && Boolean(HERO_FORMS[heroForm(plan && plan.picks && plan.picks.hero)].built);
  }

  // How a whole page is put together. Until these, every page had one frame: a bar, a hero
  // and seven to ten separate blocks stacked down the page, whatever it was about. The
  // frame is written on <body> by the tool and drawn by the tool's stylesheet, so a page
  // cannot be given a frame its parts were not built for.
  const FRAMES = ["stack", "continuous", "pane"];
  // The frames a visitor's job suits, the better first. Where a job suits two, a site takes the one the last site did not have.
  const FRAME_FITS = {
    book: ["pane", "stack"], join: ["pane", "stack"], attend: ["pane", "continuous"], visit: ["continuous", "pane"],
    hire: ["continuous", "stack"], listen: ["continuous", "pane"], subscribe: ["continuous", "stack"], follow: ["stack", "pane"],
    buy: ["stack", "continuous"], try: ["stack", "continuous"], "sign up": ["stack", "continuous"],
  };
  const frameOf = (name) => (FRAMES.includes(String(name || "").trim().toLowerCase()) ? String(name).trim().toLowerCase() : "stack");

  /**
   * The frame of a new page. The owner's words come first, as the read heard them: a word
   * such as "continuous" or "sidebar" in a description is as often about the business as
   * about the page, so the words are not searched here. The visitor's job decides after
   * that. It is never dealt at random, so a page is not handed a frame for variety alone.
   */
  function chooseFrame(read, job, recent) {
    const asked = read && typeof read === "object" ? String(read.frame || "").trim().toLowerCase() : "";
    if (FRAMES.includes(asked)) return asked;
    const fits = Object.prototype.hasOwnProperty.call(FRAME_FITS, job) ? FRAME_FITS[job] : ["stack", "continuous"];
    const last = Array.isArray(recent) && recent[0] ? frameOf(recent[0].frame) : "stack";
    return fits[0] === last ? fits[1] : fits[0];
  }

  /**
   * Writes a page's frame onto its <body> and its seams onto its sections, and takes out what the frame has no use for.
   * A continuous page is one field, so no part of it keeps a ground of its own or a pattern
   * that would start and stop at its edges: the whole page carries the pattern. A page of
   * two panes needs a pane, and the header is made one where the build marked none.
   */
  function stampFrame(doc, picks) {
    if (!doc || !doc.body) return "stack";
    const body = doc.body;
    const frame = frameOf(picks && picks.frame);
    const parts = [...body.children];
    // The seams. A section on a ground of its own has its top edge cut as the page was dealt. Only a page that was
    // dealt a seam is marked, so one built before seams stays as it was. The first section has nothing above it to be
    // cut against, and a section whose visual stands across its top edge keeps a straight one: a cut edge would cut the visual too.
    if (SEAMS.includes(picks && picks.seam)) {
      [...body.querySelectorAll("section")].filter((section) => !section.parentElement.closest("section")).forEach((section, index) => {
        const cut = picks.seam !== "hard" && frame !== "continuous" && index > 0 && OWN_GROUNDS.includes(section.getAttribute("data-ground")) && !section.querySelector("[data-lap]");
        if (cut) section.setAttribute("data-seam", picks.seam);
        else section.removeAttribute("data-seam");
      });
    }
    if (frame === "pane" && !parts.some((part) => part.hasAttribute("data-pane"))) {
      const header = parts.find((part) => part.tagName === "HEADER");
      if (header) header.setAttribute("data-pane", "");
    }
    // A pane marked as a bar with no button to open it would have its index hidden on a narrow screen for good.
    for (const pane of frame === "pane" ? parts.filter((part) => part.hasAttribute("data-pane")) : []) {
      if (pane.querySelector("[data-nav-toggle]")) continue;
      for (const marked of [pane, ...pane.querySelectorAll("[data-nav], [data-nav-links]")]) { marked.removeAttribute("data-nav"); marked.removeAttribute("data-nav-links"); }
    }
    if (frame === "stack" || (frame === "pane" && !parts.some((part) => part.hasAttribute("data-pane")))) {
      body.removeAttribute("data-frame");
      return "stack";
    }
    body.setAttribute("data-frame", frame);
    if (frame === "continuous") {
      for (const part of parts) {
        part.removeAttribute("data-ground");
        part.removeAttribute("data-detail");
      }
      if (picks && DETAILS.includes(picks.detail)) body.setAttribute("data-detail", picks.detail);
    }
    return frame;
  }

  /**
   * Draws the structure of one page. What the last sites used, and what the theme's own
   * sample page used, is avoided where the lists allow it, so two sites on one subject in
   * one theme still come out as different pages.
   */
  function drawPlan(material, job, theme, recent, random) {
    const kind = materialOf(material);
    const low = (value) => String(value || "").toLowerCase();
    const log = Array.isArray(recent) ? recent : [];
    // A theme's sample page is recorded as its shape, then its hero ("Marquee Hero, Stage hero").
    // Only the second ends in a word that is not part of its name.
    const pictured = low(theme && theme.pictured).split(/,\s*/).map((name, index) => (index ? name.replace(/ hero$/, "") : name)).filter(Boolean);
    const near = (options, count, key, extra) => {
      const taken = [...log.slice(0, count).map((pick) => low(pick[key])), ...(extra || [])].filter(Boolean);
      const free = options.filter((option) => !taken.some((used) => used.includes(low(option))));
      return free.length ? free : options;
    };
    const take = (options, count) => {
      const pool = [...new Set(options)];
      const taken = [];
      while (taken.length < (count || 1) && pool.length) taken.push(pool.splice(Math.min(pool.length - 1, Math.floor(random() * pool.length)), 1)[0]);
      return taken;
    };
    const plan = Object.prototype.hasOwnProperty.call(DRAW.jobs, job) ? DRAW.jobs[job] : null;
    const heroes = plan ? [...plan.heroes, ...DRAW.heroes[kind].filter((hero) => !/settled|stage/i.test(hero) || plan.heroes.includes(hero))] : DRAW.heroes[kind];
    const lastOpener = low(log[0] && log[0].opener);
    const openers = (plan ? plan.open : DRAW.openers).filter((option) => !lastOpener || !lastOpener.includes(low(option)));
    const opener = take(openers.length ? openers : DRAW.openers)[0];
    return {
      shape: take(near(DRAW.shapes[kind], 3, "shape", pictured))[0],
      // The form of the last three sites is avoided, so the top of a page is not the top of the one before it.
      hero: take(near(heroes, 3, "hero", [...pictured, ...log.slice(0, 3).map((pick) => low(pick.heroDealt))]))[0],
      nav: take(near(DRAW.navs, 3, "nav"))[0],
      footer: take(near(DRAW.footers.filter((name) => name !== "newsletter-first" || job === "subscribe"), 3, "footer"))[0],
      opener,
      skip: take(["Split", "Grid", "Band", "Statement", "Steps", "Figures"].filter((option) => option !== opener), 2),
      lead: take(DRAW.leads[kind])[0],
      action: plan ? take(plan.action)[0] : "",
      native: plan ? take(plan.sections, 3) : [],
      close: plan ? take(plan.close)[0] : "",
    };
  }

  /** What the owner's recent sites were dealt, newest first, read from their saved plans. */
  function recentPicks(sites) {
    return siteEntries(sites).map((entry) => entry.site.brief && entry.site.brief.picks)
      .filter((picks) => picks && typeof picks === "object").slice(0, 6);
  }

  /**
   * The sites as the owner counts them: a site of several pages is one entry, however many records it is kept
   * as. Each entry gives the record that stands for the site, which is its first page where that is there,
   * and all the records that belong to it, in the order they were given.
   */
  function siteEntries(sites) {
    const entries = [];
    const byGroup = new Map();
    for (const site of Array.isArray(sites) ? sites : []) {
      if (!site || typeof site !== "object") continue;
      const group = typeof site.group === "string" && site.group ? site.group : "";
      if (!group) { entries.push({ site, records: [site] }); continue; }
      const entry = byGroup.get(group);
      if (!entry) {
        const made = { site, records: [site] };
        byGroup.set(group, made);
        entries.push(made);
      } else {
        entry.records.push(site);
        if (site.page === "index") entry.site = site;
      }
    }
    return entries;
  }

  const findTheme = (slug) => Guides.themes.find((theme) => theme.slug === slug) || null;
  const findShape = (name) => Guides.shapes.find((shape) => shape.name.toLowerCase() === String(name || "").toLowerCase()) || null;

  // ---------------------------------------------------------------- colourways

  // The colours a site can be dealt, apart from its theme: a ground, an ink and one accent.
  // The dark grounds are near-blacks with a tint, the light ones are white or a named
  // material, and none is a cream. A theme keeps its own lightness: a light theme is dealt
  // a light colourway and a dark theme a dark one.
  const COLOURWAYS = [
    ["Midnight violet and wheat", "dark", "#181335", "#f2ebdd", "#c8a96a"],
    ["Near-black and red", "dark", "#08090d", "#f1f1f4", "#de1c22"],
    ["Forest black and green", "dark", "#16211a", "#eaf1ec", "#46b383"],
    ["Black and orange", "dark", "#0a0a0a", "#f3f1ee", "#e76d09"],
    ["Black and periwinkle", "dark", "#0a0a0a", "#eef1f8", "#7da4ff"],
    ["Ink blue and violet", "dark", "#0e1026", "#eeeefa", "#814dfa"],
    ["Aubergine and apricot", "dark", "#241b2f", "#f3ecf3", "#f5b48a"],
    ["Oxblood and bone", "dark", "#3a0d13", "#f6ebe2", "#f1e3c8"],
    ["Teal black and coral", "dark", "#0b1a1e", "#e9f1f2", "#ff7a59"],
    ["Violet black and lilac", "dark", "#15131a", "#efedf5", "#b79cff"],
    ["Warm black and butter", "dark", "#0c0b0a", "#f4f1ea", "#f4d35e"],
    ["Cobalt field and yellow", "dark", "#1b33e8", "#ffffff", "#ffe14d"],
    ["Blueprint and white", "dark", "#1d4e9e", "#f2f6ff", "#ffffff"],
    ["White and electric blue", "light", "#ffffff", "#0d0f14", "#1f3dff"],
    ["White and forest", "light", "#ffffff", "#101512", "#0e5c3f"],
    ["White and oxblood", "light", "#ffffff", "#170f10", "#7a1420"],
    ["White and violet", "light", "#ffffff", "#120f1a", "#5b2ee5"],
    ["White, navy and periwinkle", "light", "#ffffff", "#101a3a", "#566fd6"],
    ["Botanical paper and olive", "light", "#fbfdf6", "#161a10", "#5b7a1f"],
    ["Drafting paper and blueprint", "light", "#f4f5f2", "#12151c", "#1f4fd8"],
    ["Newsprint and red", "light", "#e6e4de", "#151515", "#c8102e"],
    ["Photographic grey and orange", "light", "#d9d9d6", "#161616", "#c7421c"],
    ["Ledger green and forest", "light", "#dce9d5", "#12201a", "#1e6b3a"],
    ["Carbon pink and claret", "light", "#f6d5db", "#2a0e14", "#b3122e"],
    ["Manila and stamp red", "light", "#e9d8a6", "#1f1a10", "#b5121b"],
    ["Chrome yellow and black", "light", "#ffd400", "#141300", "#1a1a1a"],
  ].map(([name, tone, ground, ink, accent]) => ({ name, tone, ground, ink, accent }));

  // A colour as a stylesheet writes it. The design guide writes every colour as oklch.
  // The editor writes a changed colour as a hex or an rgb value, so those are read too.
  const COLOUR_TEXT = /oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+|none)(?:deg)?\s*(?:\/\s*([\d.]+%?))?\s*\)|#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi;

  /** Reads one colour as lightness, strength and hue, with its transparency kept as written. */
  function readLch(text) {
    COLOUR_TEXT.lastIndex = 0;
    const found = COLOUR_TEXT.exec(text);
    COLOUR_TEXT.lastIndex = 0;
    if (!found) return null;
    if (found[1] !== undefined) {
      const colour = { l: parseFloat(found[1]) / (found[2] ? 100 : 1), c: parseFloat(found[3]), h: found[4] === "none" ? 0 : parseFloat(found[4]), alpha: found[5] || "" };
      // A lone full stop passes for a number in the pattern and is not one.
      return Number.isFinite(colour.l) && Number.isFinite(colour.c) && Number.isFinite(colour.h) ? colour : null;
    }
    const colour = readColour(found[0]);
    return colour ? { ...hexToOklch(colour.hex), alpha: colour.alpha < 1 ? String(colour.alpha) : "" } : null;
  }

  function writeLch(colour, alpha) {
    return "oklch(" + (colour.l * 100).toFixed(1) + "% " + colour.c.toFixed(3) + " " + colour.h.toFixed(1) + (alpha ? " / " + alpha : "") + ")";
  }

  const between = (value, low, high) => Math.max(low, Math.min(high, value));
  const hueGap = (first, second) => Math.abs(((first - second + 540) % 360) - 180);

  // How far round the colour wheel a second colour can stand from the page's main colour, in degrees: each far enough to be another family.
  const SECOND_TURNS = [150, 210, 60, 300];
  // The colour a second colour is turned from: the accent, or the paper where the accent is a grey. A page in black and white has neither.
  const mainColour = (accent, paper) => (accent.c >= 0.04 ? accent : paper.c >= 0.04 ? paper : null);
  // A second colour is another family from the main colour, and is not a shade of a coloured paper.
  const secondFits = (hue, main, paper) => hueGap(hue, main.h) >= 60 && !(paper.c >= 0.04 && hueGap(hue, paper.h) < 45);

  /** A colour brought toward the ink, a step at a time, until it shows as a field on a ground. */
  function shownOn(colour, ground, ink) {
    let shown = colour;
    for (let step = 0; step < 14 && contrast(oklchToHex(shown), oklchToHex(ground)) < 3; step += 1) shown = { ...shown, l: shown.l + (ink.l - shown.l) * 0.12 };
    return shown;
  }

  /**
   * Moves every colour in a block of tokens onto a colourway, each by the part it plays.
   * A neutral keeps its place between the paper and the ink. A colour of the accent's
   * family becomes the new accent, as much lighter or darker as it was. Any other colour
   * becomes a quiet tint of the accent, so a page never carries a second, clashing hue.
   * Returns the new block, or null when the block has no paper, ink and accent to go by
   * or when the result would not be readable. `field` is for a band of the accent, which
   * carries large type and a few lines: it is held to the measure for text, not the
   * stricter one for a page of reading.
   */
  function recolourTokens(tokens, way, field) {
    // A real block of tokens is a few thousand characters. One far longer is left alone, so a page cannot make this slow.
    if (tokens.length > 20000) return null;
    const read = (name) => { const found = new RegExp(name + "\\s*:\\s*([^;]+);").exec(tokens); return found ? readLch(found[1]) : null; };
    const paper = read("--color-paper");
    const ink = read("--color-ink");
    const accent = read("--color-accent");
    if (!paper || !ink || !accent || Math.abs(ink.l - paper.l) < 0.25) return null;
    const ground = hexToOklch(way.ground);
    const newInk = hexToOklch(way.ink);
    const newAccent = hexToOklch(way.accent);
    const readable = (first, second) => contrast(oklchToHex(first), oklchToHex(second));

    // The text on a field of colour is whichever of the ground, the ink, white and black reads best on it.
    const inkFor = (field) => [ground, newInk, { l: 1, c: 0, h: 0 }, { l: 0, c: 0, h: 0 }]
      .map((colour) => ({ colour, reads: readable(colour, field) })).sort((first, second) => second.reads - first.reads)[0].colour;
    const onAccent = inkFor(newAccent);
    // The second colour turns as far round the wheel as the page's main colour turned, so the two stay as far apart as
    // they were dealt. The main colour is the accent, or the paper where the accent is a grey, as it is when the second
    // colour is dealt. Where the turn would leave it a shade of the new accent or the new paper, it is dealt afresh from
    // the new main colour. Then it is brought toward the ink until it shows as a field on the new ground.
    const secondNow = way.surfaces ? null : read("--color-second");
    const mainWas = mainColour(accent, paper);
    const mainNow = mainColour(newAccent, ground);
    const turnedHue = secondNow && mainWas && mainNow ? (secondNow.h - mainWas.h + mainNow.h + 720) % 360 : secondNow ? secondNow.h : 0;
    const keptHue = !mainNow || secondFits(turnedHue, mainNow, ground) ? turnedHue
      : (mainNow.h + (SECOND_TURNS.find((turn) => secondFits((mainNow.h + turn) % 360, mainNow, ground)) || SECOND_TURNS[0])) % 360;
    const newSecond = secondNow ? shownOn({ ...secondNow, h: keptHue }, ground, newInk) : null;
    const onSecond = newSecond ? inkFor(newSecond) : null;
    const placed = (colour) => {
      const along = (colour.l - paper.l) / (ink.l - paper.l);
      const share = between(along, 0, 1);
      return { l: between(ground.l + along * (newInk.l - ground.l), 0, 1), c: ground.c + share * (newInk.c - ground.c), h: share < 0.5 ? ground.h : newInk.h };
    };
    const move = (name, colour) => {
      if (name === "--color-paper") return ground;
      if (name === "--color-ink") return newInk;
      if (name === "--color-accent" || name === "--color-focus") return newAccent;
      if (name === "--color-accent-ink") return onAccent;
      // The second colour is a fill with an ink of its own. Worked into another ground it stays as it is,
      // and on new colours it keeps its own family: without this it was taken for a stray hue and greyed.
      if (name === "--color-second" || name === "--color-second-ink") return !newSecond ? colour : name === "--color-second" ? newSecond : onSecond;
      // The colours that mean wrong and right stay as they are.
      if (/^--color-(error|success)/.test(name)) return colour;
      // When a page's colours are worked into another ground, its papers, rules and inks keep their place between
      // the ground and the ink whatever their tint, so a tinted paper is never taken for a shade of the accent.
      if (way.surfaces && /^--color-(paper|rule|muted|ink)/.test(name)) return placed(colour);
      const strong = colour.c >= 0.04;
      // A theme whose paper is itself a colour has papers and rules of that colour. They follow the ground.
      const ofGround = strong && paper.c >= 0.04 && hueGap(colour.h, paper.h) <= 30 && hueGap(colour.h, paper.h) <= hueGap(colour.h, accent.h);
      if (!strong || ofGround) return placed(colour);
      if (accent.c >= 0.04 && hueGap(colour.h, accent.h) <= 45) {
        return { l: between(newAccent.l + (colour.l - accent.l), 0.08, 0.97), c: Math.min(0.37, newAccent.c * (colour.c / accent.c)), h: newAccent.h };
      }
      return { ...placed(colour), c: Math.min(colour.c, 0.05), h: newAccent.h };
    };

    const moved = new Map();
    let next = tokens.replace(/(?<![\w-])(--[\w-]+)(\s*:\s*)([^;]+);/g, (whole, name, gap, text) =>
      name + gap + text.replace(COLOUR_TEXT, (found) => {
        const colour = readLch(found);
        if (!colour) return found;
        const result = move(name, colour);
        if (!colour.alpha && !moved.has(name)) moved.set(name, result);
        return writeLch(result, colour.alpha);
      }) + ";");

    // The quieter text is brought toward the ink until it can be read on every paper.
    const papers = ["--color-paper", "--color-paper-2", "--color-paper-3"].map((name) => moved.get(name)).filter(Boolean);
    const quiet = field ? 4 : 4.5;
    const muted = moved.get("--color-muted");
    if (muted) {
      let fixed = muted;
      for (let step = 0; step < 12 && papers.some((surface) => readable(fixed, surface) < quiet); step += 1) {
        fixed = { ...fixed, l: fixed.l + (newInk.l - fixed.l) * 0.2 };
      }
      if (fixed !== muted) next = next.replace(/(--color-muted\s*:\s*)[^;]+;/, (whole, head) => head + writeLch(fixed, "") + ";");
      if (papers.some((surface) => readable(fixed, surface) < quiet)) return null;
    }
    // Body text is held to the stricter measure on the ground itself, and to the usual one on the two papers beside it.
    if (readable(newInk, ground) < (field ? 4.5 : 7) || papers.some((surface) => readable(newInk, surface) < quiet)) return null;
    // The accent has to show as a field and as a ring round a focused control, and its own text has to be read on it.
    if (readable(newAccent, ground) < 3 || readable(onAccent, newAccent) < 4.5) return null;
    return next;
  }

  // ---------------------------------------------------------------- grounds

  // The tool writes each of its ground rules at the start of a line, and only those are its own.
  // A page's rule that happens to use the same attribute further along a selector is left alone.
  const GROUND_RULE = /^\[data-ground="(?:alt|accent|second|inverse)"\]\s*\{[^}]*\}\n?/gm;
  const HAS_GROUNDS = /^\[data-ground="(?:alt|accent|second|inverse)"\]\s*\{/m;
  const declared = (tokens) => new Map([...tokens.matchAll(/(?<![\w-])(--[\w-]+)\s*:\s*([^;]+);/g)].map((found) => [found[1], found[2].trim()]));
  const grounds = new Map();

  /**
   * The rules that let a section change ground. A page keeps one set of colours, and a
   * section marked data-ground takes another set worked out from it: "alt" is the second
   * paper, "accent" is a field of the accent with the page's controls turned to suit it,
   * "second" is the same made of the page's second colour, where it was dealt one,
   * and "inverse" is the page turned over, its ink for a ground and its ground for ink.
   * Each set is held to the same reading measures as the page, so a ground that would not
   * be readable is left out. Returns the rules and which grounds they give.
   */
  function groundsOf(tokens) {
    if (grounds.has(tokens)) return grounds.get(tokens);
    const result = { css: "", alt: false, accent: false, second: false, inverse: false };
    const own = declared(tokens);
    const hexOf = (name) => { const colour = readLch(own.get(name) || ""); return colour ? oklchToHex(colour) : ""; };
    const paper = hexOf("--color-paper");
    const ink = hexOf("--color-ink");
    const accent = hexOf("--color-accent");
    const rule = (name, text) => '[data-ground="' + name + '"] { ' + text + " }\n";
    // Only what differs from the page's own set is written, then the ground and the text take the new set.
    const changed = (turned) => [...declared(turned)].filter(([name, value]) => own.get(name) !== value).map(([name, value]) => name + ": " + value + ";").join(" ") +
      " background: var(--color-paper); color: var(--color-ink);";
    if (paper && ink && accent) {
      if (own.has("--color-paper-2")) {
        result.css += rule("alt", "background: var(--color-paper-2);");
        result.alt = true;
      }
      // On a field of the accent, the accent's own ink does every job the accent did: the button, the ring, the rule.
      const onAccent = hexOf("--color-accent-ink") || paper;
      // An accent that is the ink (a subject in black and white) gives no field of its own: it would be the inverse ground a second time.
      const field = accent === ink ? null : recolourTokens(tokens, { ground: accent, ink: onAccent, accent: onAccent, surfaces: true }, true);
      if (field) {
        result.css += rule("accent", changed(field));
        result.accent = true;
      }
      // A field of the second colour is made as the accent's is: its own ink does every job the accent did.
      const second = hexOf("--color-second");
      const other = second && second !== accent
        ? recolourTokens(tokens, { ground: second, ink: hexOf("--color-second-ink") || paper, accent: hexOf("--color-second-ink") || paper, surfaces: true }, true) : null;
      if (other) {
        // On its own field the second colour and its ink change places, as the accent does on the accent's field:
        // a bar or a chip filled with the second colour would otherwise be the colour of the ground it stands on.
        result.css += rule("second", "--color-second: " + (own.get("--color-second-ink") || own.get("--color-paper")) + "; --color-second-ink: " + own.get("--color-second") + "; " + changed(other));
        result.second = true;
      }
      // Turned over, the accent sits on what was the ink. It is moved toward the new ink until it shows there.
      let shown = hexToOklch(accent);
      const toward = hexToOklch(paper).l;
      for (let step = 0; step < 14 && contrast(oklchToHex(shown), ink) < 3.2; step += 1) shown = { ...shown, l: shown.l + (toward - shown.l) * 0.12 };
      const turned = recolourTokens(tokens, { ground: ink, ink: paper, accent: oklchToHex(shown), surfaces: true });
      if (turned) {
        result.css += rule("inverse", changed(turned));
        result.inverse = true;
      }
    }
    if (grounds.size > 400) grounds.clear();
    grounds.set(tokens, result);
    return result;
  }

  /**
   * Works the grounds out again after a page's colours changed, so a turned section follows
   * the new colours. A page built before grounds existed has none, and is left without.
   */
  function refreshGrounds(doc) {
    const block = colourBlock(doc);
    if (!block || !HAS_GROUNDS.test(block.sheet.textContent)) return false;
    const without = block.sheet.textContent.replace(GROUND_RULE, "");
    const root = ROOT_BLOCK.exec(without);
    if (!root) return false;
    const at = root.index + root[0].length;
    block.sheet.textContent = without.slice(0, at) + "\n" + groundsOf(root[0]).css + without.slice(at).replace(/^\n/, "");
    return true;
  }

  const paperOf = (tokens) => readLch((/--color-paper\s*:\s*([^;]+);/.exec(tokens) || [])[1] || "");
  const toneOf = (theme) => { const paper = paperOf(theme.tokens); return paper && paper.l < 0.55 ? "dark" : "light"; };
  const fitting = new Map();

  /** The colourways a theme can be dealt: the ones of its own lightness that stay readable on it. */
  function colourwaysFor(theme) {
    if (!fitting.has(theme.slug)) {
      const tone = toneOf(theme);
      // A colourway is kept only when the page can also be turned over in it, so every dealt site has an inverse ground.
      fitting.set(theme.slug, COLOURWAYS.filter((way) => {
        const tokens = way.tone === tone ? recolourTokens(theme.tokens, way) : null;
        return Boolean(tokens) && groundsOf(tokens).inverse;
      }));
    }
    return fitting.get(theme.slug);
  }

  /**
   * What the read found that belongs to this subject alone: the trade's own things, its
   * words, its marks, its colours, and the questions to put to the owner. Each value is a
   * model's reply and goes on into later requests, so each is held to a short plain string.
   */
  function subjectSheet(read) {
    const held = read && typeof read === "object" ? read : {};
    const lines = (value, count, length) => (Array.isArray(value) ? value : []).filter((item) => typeof item === "string")
      .map((item) => item.replace(/\s+/g, " ").trim().slice(0, length)).filter(Boolean).slice(0, count);
    return {
      kind: lines([held.kind], 1, 60)[0] || "",
      artefacts: lines(held.artefacts, 5, 80),
      words: lines(held.words, 12, 30),
      marks: lines(held.marks, 4, 80),
      colours: lines(held.colours, 4, 9).filter((hex) => /^#[0-9a-f]{6}$/i.test(hex)),
      ask: lines(held.ask, 5, 140),
    };
  }

  /**
   * Whether a description is sent back to its owner with questions before a page is planned:
   * once only, never when dealing again, and only where the read found few facts and wrote
   * questions to ask.
   */
  function shouldAsk(read, answered, refused) {
    const held = read && typeof read === "object" ? read : {};
    return !answered && !refused && (Array.isArray(held.real) ? held.real.length : 0) < 4 && subjectSheet(held).ask.length > 0;
  }

  /** The description with the owner's answers joined to it, one line for each question that was answered. */
  function withAnswers(typed, questions, answers) {
    const asked = Array.isArray(questions) ? questions : [];
    const given = Array.isArray(answers) ? answers : [];
    return [String(typed || "").trim(), ...asked.map((question, index) => {
      const answer = String(given[index] || "").replace(/\s+/g, " ").trim().slice(0, 200);
      return answer ? String(question) + " " + answer : "";
    }).filter(Boolean)].join("\n");
  }

  // How much colour a colour has, from 0 for a grey to 255, and how far two colours stand apart.
  const colourfulness = (hex) => { const rgb = hexToRgb(hex); return Math.max(...rgb) - Math.min(...rgb); };
  const colourGap = (first, second) => { const a = hexToRgb(first); const b = hexToRgb(second); return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); };

  /**
   * How far a colourway stands from a subject's own colours. A subject with a colour (a
   * club in red) wants the accent nearest to it. A subject in black and white has no
   * colour to match, so it wants the colourway with the least colour in it.
   */
  function colourwayDistance(way, own) {
    const coloured = own.filter((hex) => colourfulness(hex) > 40);
    return coloured.length ? Math.min(...coloured.map((hex) => colourGap(way.accent, hex))) : colourfulness(way.accent) + colourfulness(way.ground) / 2;
  }

  /**
   * The accent a subject's own colours ask for, to stand in for the accent of the colourway
   * it was dealt: the subject's strongest colour, or, for a subject in black and white, the
   * page's ink. No colourway in the list has a black accent, so without this a black and
   * white club was given the nearest dark green. Empty when the subject names no colour or
   * the theme cannot carry the result (its inverse ground must still pass).
   */
  function ownAccent(theme, wayName, wanted) {
    const way = theme ? colourwaysFor(theme).find((entry) => entry.name === wayName) : null;
    const own = (Array.isArray(wanted) ? wanted : []).filter((hex) => /^#[0-9a-f]{6}$/i.test(hex));
    if (!way || !own.length) return "";
    // The subject's colours are tried from the strongest down, and the page's ink last: a club in blue and
    // yellow on white paper cannot have yellow type, and takes its blue.
    const tries = [...own.filter((hex) => colourfulness(hex) > 40).sort((first, second) => colourfulness(second) - colourfulness(first)), way.ink];
    for (const hex of tries) {
      const tokens = recolourTokens(theme.tokens, { ...way, accent: hex.toLowerCase() });
      if (tokens && groundsOf(tokens).inverse) return hex.toLowerCase();
    }
    return "";
  }

  /**
   * Deals the colours for a site, never the ones the last four sites were dealt. Empty when
   * nothing fits, and the theme then keeps its own. A subject that has colours of its own
   * (`wanted`, as hex values) is given the colourway nearest to them in place of a dealt one.
   */
  function dealColourway(theme, recent, random, wanted) {
    const used = new Set((Array.isArray(recent) ? recent : []).slice(0, 4).map((pick) => pick && pick.colourway).filter(Boolean));
    const ways = colourwaysFor(theme);
    const own = (Array.isArray(wanted) ? wanted : []).filter((hex) => /^#[0-9a-f]{6}$/i.test(hex));
    if (own.length && ways.length) return [...ways].sort((first, second) => colourwayDistance(first, own) - colourwayDistance(second, own))[0].name;
    const free = ways.filter((way) => !used.has(way.name));
    const pool = free.length ? free : ways;
    return pool.length ? pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))].name : "";
  }

  const findColourway = (name) => COLOURWAYS.find((way) => way.name === name) || null;

  const tokenColour =(tokens, name) => readLch((new RegExp(name + "\\s*:\\s*([^;]+);").exec(String(tokens || "")) || [])[1] || "");

  /**
   * Deals a page its second colour: a strong colour of another family from the accent, to
   * fill a section or a panel. The award-winning pages measured for it that had no
   * photographs carried their colour as large flat fields, and one accent on a tinted
   * ground cannot do that. A subject that names a second colour of its own keeps it.
   * Otherwise the accent's hue is turned by a dealt step, never the step the last site
   * had. A page in black and white has no hue to turn and is given none. `tokens` are the
   * page's colours as it was dealt them. Returns the colour as a hex value and the step.
   */
  function dealSecond(tokens, recent, random, wanted) {
    const none = { second: "", turn: 0 };
    const paper = tokenColour(tokens, "--color-paper");
    const ink = tokenColour(tokens, "--color-ink");
    const accent = tokenColour(tokens, "--color-accent");
    if (!paper || !ink || !accent) return none;
    const base = mainColour(accent, paper);
    if (!base) return none;
    // On a dark page the field is a bright one. On a light page it starts light and is brought down only as far as it
    // must be to show on the paper: started at the accent's own depth, an orange or a yellow came out brown.
    const lightness = paper.l < 0.55 ? between(accent.l, 0.76, 0.86) : 0.72;
    const made = (hue, strength) => shownOn({ l: lightness, c: between(strength, 0.12, 0.19), h: hue }, paper, ink);
    // Another family from the main colour, not a shade of a coloured ground, and able to show as a field.
    const fits = (colour) => secondFits(colour.h, base, paper) && contrast(oklchToHex(colour), oklchToHex(paper)) >= 3;
    const own = (Array.isArray(wanted) ? wanted : []).filter((hex) => /^#[0-9a-f]{6}$/i.test(hex) && colourfulness(hex) > 40)
      .map((hex) => hexToOklch(hex.toLowerCase())).map((colour) => made(colour.h, colour.c)).find(fits);
    if (own) return { second: oklchToHex(own), turn: 0 };
    const last = Array.isArray(recent) && recent[0] ? Number(recent[0].turn) : 0;
    const turns = SECOND_TURNS.filter((turn) => turn !== last).map((turn) => ({ turn, order: random() })).sort((first, next) => first.order - next.order);
    for (const { turn } of turns) {
      const colour = made((base.h + turn) % 360, base.c);
      if (fits(colour)) return { second: oklchToHex(colour), turn };
    }
    return none;
  }

  /**
   * A block of tokens with the second colour written after the accent, and the ink that is
   * set on it: whichever of the paper, the ink, white and black reads best there. A block
   * that already has one, or a value that is not a colour, is returned as it came.
   */
  function withSecond(tokens, hex) {
    const paper = tokenColour(tokens, "--color-paper");
    const ink = tokenColour(tokens, "--color-ink");
    if (!/^#[0-9a-f]{6}$/i.test(String(hex || "")) || !paper || !ink || /--color-second\s*:/.test(tokens)) return tokens;
    const on = [oklchToHex(paper), oklchToHex(ink), "#ffffff", "#000000"].sort((first, next) => contrast(next, hex) - contrast(first, hex))[0];
    return tokens.replace(/--color-accent\s*:\s*[^;]+;/, (whole) =>
      whole + " --color-second: " + writeLch(hexToOklch(hex.toLowerCase()), "") + "; --color-second-ink: " + writeLch(hexToOklch(on), "") + ";");
  }

  // The plain name of a colour's family, for the brief: a hex value alone tells its owner nothing.
  const HUE_NAMES = [[15, "pink"], [45, "red"], [80, "orange"], [115, "yellow"], [165, "green"], [215, "teal"], [275, "blue"], [315, "violet"], [345, "magenta"], [360, "pink"]];
  function colourName(hex) {
    if (!/^#[0-9a-f]{6}$/i.test(String(hex || ""))) return "";
    const colour = hexToOklch(hex.toLowerCase());
    return colour.c < 0.04 ? "grey" : HUE_NAMES.find((entry) => colour.h < entry[0])[1];
  }

  // How the top edge of a section on a ground of its own is cut: on a slant rising to the right, on one rising to the
  // left, or straight. A page is dealt one, never the one the last site had.
  const SEAMS = ["slant", "slant-back", "hard"];
  // The grounds that are a whole change from the page's own: the ones a seam is cut on.
  const OWN_GROUNDS = ["accent", "second", "inverse"];
  /**
   * The grounds a section of a page can be given, worked out from the colours it was dealt.
   * A page dealt a seam is not offered the second paper: two papers a few points of
   * lightness apart made stripes down the page and no contrast.
   */
  function offeredGrounds(tokens, picks) {
    const has = groundsOf(tokens);
    return GROUNDS.filter((ground) => ground === "plain" || (has[ground] && !(ground === "alt" && SEAMS.includes(picks && picks.seam))));
  }

  function dealSeam(recent, random) {
    const last = Array.isArray(recent) && recent[0] ? recent[0].seam : "";
    const pool = SEAMS.filter((name) => name !== last);
    return pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))];
  }

  /** The block that holds a page's colours: the first stylesheet's :root, where a built page keeps its tokens. */
  function colourBlock(doc) {
    for (const sheet of siteSheets(doc)) {
      const block = ROOT_BLOCK.exec(sheet.textContent);
      if (block && /--color-paper\s*:/.test(block[0]) && /--color-ink\s*:/.test(block[0]) && /--color-accent\s*:/.test(block[0])) return { sheet, text: block[0] };
    }
    return null;
  }

  /**
   * Deals a page new colours in the editor: another colourway of the page's own lightness,
   * never the one it has. Returns the name of the colourway, or an empty string when the
   * page does not keep its colours as tokens or nothing else fits it.
   */
  function recolourPage(doc, random) {
    const block = colourBlock(doc);
    if (!block) return "";
    const paper = paperOf(block.text);
    if (!paper) return "";
    const tone = toneOf({ tokens: block.text });
    const now = oklchToHex(paper);
    // A page with a turned section is only dealt colours it can still be turned over in.
    const turns = HAS_GROUNDS.test(block.sheet.textContent);
    const ways = COLOURWAYS.filter((way) => way.tone === tone)
      .map((way) => ({ way, text: recolourTokens(block.text, way), order: random() + (contrast(way.ground, now) < 1.08 ? 1 : 0) }))
      .filter((entry) => entry.text && entry.text !== block.text && (!turns || groundsOf(entry.text).inverse))
      .sort((first, second) => first.order - second.order);
    if (!ways.length) return "";
    block.sheet.textContent = block.sheet.textContent.replace(block.text, () => ways[0].text);
    refreshGrounds(doc);
    return ways[0].way.name;
  }

  // ---------------------------------------------------------------- the tells of a machine-made page

  // The owner said his built sites look good and still give themselves away as made by a machine. These are
  // the marks that do it, taken from the gate list of the Hallmark design skill, each under Hallmark's own
  // number. A page is read as text and markup and is not drawn, so a check cannot always know how large a piece
  // of type ends up: a finding says whether it is sure. Nothing here goes into a request. The design and the
  // builder are not told, because naming a thing to a model tends to bring it onto the page.

  /**
   * The style rules of a stylesheet that hold declarations, wherever they are nested, with where each body
   * sits in the text so that it can be changed in place. Steps of a keyframe are left out.
   */
  function leafRules(css, withSteps) {
    const text = String(css || "");
    const rules = [];
    const open = [];
    let prelude = 0;
    for (let at = 0; at < text.length; at += 1) {
      const char = text[at];
      if (char === "/" && text[at + 1] === "*") { const end = text.indexOf("*/", at + 2); at = end < 0 ? text.length : end + 1; continue; }
      if (char === '"' || char === "'") { const end = text.indexOf(char, at + 1); at = end < 0 ? text.length : end; continue; }
      if (char === "{") { open.push({ selector: text.slice(prelude, at).replace(/\/\*[\s\S]*?\*\//g, " ").trim(), from: at + 1, nested: false }); prelude = at + 1; continue; }
      if (char === "}") {
        const block = open.pop();
        if (block) {
          if (open.length) open[open.length - 1].nested = true;
          const within = open.map((outer) => outer.selector).join(" ");
          if (!block.nested && !block.selector.startsWith("@") && (withSteps || !/@keyframes/i.test(within))) rules.push({ selector: block.selector, body: text.slice(block.from, at), from: block.from, to: at, within });
        }
        prelude = at + 1;
        continue;
      }
      if (char === ";") prelude = at + 1;
    }
    return rules;
  }

  /** The declarations of one rule body, by name, the last of a name winning. A semicolon inside brackets is not a break. */
  function declarationsOf(body) {
    const found = {};
    let depth = 0;
    let start = 0;
    const text = String(body || "") + ";";
    for (let at = 0; at < text.length; at += 1) {
      const char = text[at];
      if (char === "(") depth += 1;
      else if (char === ")") depth = Math.max(0, depth - 1);
      else if (char === ";" && depth === 0) {
        const piece = text.slice(start, at);
        const colon = piece.indexOf(":");
        if (colon > 0) found[piece.slice(0, colon).trim().toLowerCase()] = piece.slice(colon + 1).trim();
        start = at + 1;
      }
    }
    return found;
  }

  /** A size in pixels where it can be worked out from the text alone, and null where it cannot. A clamp gives its largest. */
  function pixelsOf(value, tokens, depth) {
    const said = String(value || "").trim().toLowerCase();
    const viaToken = /^var\(\s*(--[\w-]+)\s*(?:,[^)]*)?\)$/.exec(said);
    if (viaToken) return (depth || 0) < 3 && tokens[viaToken[1]] ? pixelsOf(tokens[viaToken[1]], tokens, (depth || 0) + 1) : null;
    const clamp = /^clamp\((.*)\)$/.exec(said);
    if (clamp) {
      const parts = clamp[1].split(",");
      return parts.length === 3 ? pixelsOf(parts[2], tokens, depth) : null;
    }
    const plain = /^(\d*\.?\d+)(px|rem)$/.exec(said);
    return plain ? Number(plain[1]) * (plain[2] === "rem" ? 16 : 1) : null;
  }

  /** A colour as hue, saturation and lightness, where the text gives one plainly or through a token. Otherwise null. */
  function hslOf(value, tokens, depth) {
    const said = String(value || "").trim().toLowerCase();
    const viaToken = /^var\(\s*(--[\w-]+)\s*(?:,[^)]*)?\)$/.exec(said);
    if (viaToken) return (depth || 0) < 3 && tokens[viaToken[1]] ? hslOf(tokens[viaToken[1]], tokens, (depth || 0) + 1) : null;
    let red;
    let green;
    let blue;
    const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})\b/.exec(said);
    const rgb = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/.exec(said);
    if (hex) {
      const full = hex[1].length === 3 ? hex[1].split("").map((digit) => digit + digit).join("") : hex[1];
      [red, green, blue] = [0, 2, 4].map((from) => parseInt(full.slice(from, from + 2), 16) / 255);
    } else if (rgb) {
      [red, green, blue] = [rgb[1], rgb[2], rgb[3]].map((part) => Number(part) / 255);
    } else return null;
    const most = Math.max(red, green, blue);
    const least = Math.min(red, green, blue);
    const light = (most + least) / 2;
    if (most === least) return { hue: 0, saturation: 0, light };
    const spread = most - least;
    const saturation = light > 0.5 ? spread / (2 - most - least) : spread / (most + least);
    const hue = most === red ? ((green - blue) / spread + (green < blue ? 6 : 0)) : most === green ? (blue - red) / spread + 2 : (red - green) / spread + 4;
    return { hue: hue * 60, saturation, light };
  }

  const ARROW_ICONS = new Set(["arrow-right", "arrow-up-right", "chevron-right", "move-right", "arrow-right-circle", "chevrons-right"]);
  const ARROW_ENDS = /\s*[→›»➜➔]\s*$/;
  const CODE_FACE = /mono|courier|typewriter|\bcode\b/i;
  const ABOUT_CODE = /\b(code|coding|coder|developer|developers|software|programming|programmer|api|sdk|terminal|command line|engineering tool)\b/i;
  const OWN_NAME = /wordmark|logo|\bbrand/i;
  const HEADING = /(^|[\s>+~(,])h[1-3](?![\w-])/i;
  const TOOL_OWN = /\[data-blank\]|\.sample-tag|skip/i;

  /** What the stylesheets of a page say, read once: their rules, their tokens and the typefaces the body and the headings take. */
  function readStyles(doc) {
    const sheets = siteSheets(doc).map((sheet) => ({ sheet, rules: leafRules(sheet.textContent).map((rule) => ({ ...rule, says: declarationsOf(rule.body) })) }));
    const rules = sheets.flatMap((entry) => entry.rules);
    const tokens = {};
    for (const rule of rules) if (/:root\b/.test(rule.selector)) for (const [name, value] of Object.entries(rule.says)) if (name.startsWith("--")) tokens[name] = value;
    const faceOf = (test) => { const rule = rules.find((entry) => test(entry.selector) && entry.says["font-family"]); return rule ? rule.says["font-family"] : ""; };
    const bodyFace = faceOf((selector) => /(^|,)\s*body\s*(,|$)/i.test(selector));
    const headFace = faceOf((selector) => HEADING.test(selector));
    // A site whose headings are themselves capitals has capitals as its voice, and its labels may follow.
    const capitalHeads = rules.some((rule) => HEADING.test(rule.selector) && /uppercase/i.test(rule.says["text-transform"] || "") && !((pixelsOf(rule.says["font-size"], tokens) || 99) < 16));
    // Whether a font-family is a code typeface, by its own first name or through one of the page's tokens.
    const codeTokens = Object.entries(tokens).filter(([name, value]) => /^--font/.test(name) && CODE_FACE.test(value.split(",")[0])).map(([name]) => name);
    const inCode = (value) => CODE_FACE.test(String(value || "").split(",")[0]) || codeTokens.some((name) => String(value || "").includes("var(" + name));
    return { sheets, rules, tokens, bodyFace, headFace, capitalHeads, inCode };
  }

  /** The elements of the page a selector reaches. A selector the browser will not take reaches none. */
  function reached(doc, selector) {
    const plain = String(selector).replace(/::?(before|after|placeholder|marker|selection|first-line|first-letter)\b/gi, "").replace(/:(hover|focus|focus-visible|focus-within|active|visited|checked|disabled)\b/gi, "");
    try { return [...doc.querySelectorAll(plain)]; } catch (error) { return []; }
  }

  /** How many elements a set of rules reaches between them, each element counted once however many rules reach it. */
  function reachOf(doc, rules) {
    const seen = new Set();
    for (const rule of rules) for (const node of reached(doc, rule.selector)) seen.add(node);
    return seen.size;
  }

  /** The rules that set small type in capitals or spread its letters, with whether each is surely small. */
  function capitalRules(styles) {
    const found = [];
    for (const rule of styles.rules) {
      const says = rule.says;
      const capitals = /uppercase/i.test(says["text-transform"] || "") || /small-caps/i.test((says["font-variant"] || "") + " " + (says["font-variant-caps"] || ""));
      const spacing = /^(-?\d*\.?\d+)(em|px)$/.exec(String(says["letter-spacing"] || "").trim().toLowerCase());
      const spread = Boolean(spacing) && (spacing[2] === "em" ? Number(spacing[1]) > 0.03 : Number(spacing[1]) >= 1);
      if (!capitals && !spread) continue;
      const selectors = rule.selector.split(",").map((part) => part.trim()).filter(Boolean);
      const size = pixelsOf(says["font-size"], styles.tokens);
      if (size !== null && size >= 16) continue;
      // The site's own name and the tool's own marks are not labels. Nor is a heading, unless it is set small.
      if (selectors.every((selector) => OWN_NAME.test(selector) || TOOL_OWN.test(selector) || (size === null && HEADING.test(selector)))) continue;
      found.push({ rule, capitals, spread, sure: size !== null && !styles.capitalHeads });
    }
    return found;
  }

  /**
   * The tells on a page: each with Hallmark's gate, what it is in plain words, how many times it was found,
   * and whether the check is sure. `about` is what the site is, in the owner's words, so that a site about code
   * may set its labels in a code typeface. A page with none gives an empty list.
   */
  function tellsOf(doc, about) {
    if (!doc || !doc.body) return [];
    const styles = readStyles(doc);
    const found = [];
    const add = (gate, name, count, sure, canFix) => { if (count > 0) found.push({ gate, name, count, sure: Boolean(sure), fixable: Boolean(canFix) }); };
    const words = doc.body.cloneNode(true);
    for (const hidden of words.querySelectorAll("style, script, svg")) hidden.remove();

    // 67: small type in capitals, or with its letters spread.
    const capitals = capitalRules(styles);
    const sure = capitals.filter((entry) => entry.sure);
    const unsure = capitals.filter((entry) => !entry.sure);
    add("67", "Small type in capitals, or with its letters spread", reachOf(doc, sure.map((entry) => entry.rule)), true, true);
    add("67", "Type in capitals or with its letters spread, of a size the check cannot work out", reachOf(doc, unsure.map((entry) => entry.rule)), false, false);

    // 54: a short line of small type straight before a heading. It may carry a fact, so it is never sure.
    const labels = [...doc.body.querySelectorAll("h1, h2, h3, h4")].filter((heading) => {
      const before = heading.previousElementSibling;
      if (!before || !/^(P|SPAN|DIV|SMALL|STRONG)$/.test(before.tagName) || before.children.length > 1) return false;
      if (before.matches("figcaption, th, label, time, [role='status'], [data-blank]") || before.querySelector("time, a, [data-blank]")) return false;
      const said = before.textContent.replace(/\s+/g, " ").trim();
      return said.length > 0 && said.length <= 48 && said.split(" ").length <= 6;
    });
    add("54", "A small label sitting above a heading", labels.length, false, false);

    // 63: an arrow on a link, strings joined by middle dots, a coloured dot drawn before a label.
    const arrows = [...doc.body.querySelectorAll("a, button")].filter((link) =>
      [...link.querySelectorAll("[" + ICON_MARK + "]")].some((icon) => ARROW_ICONS.has(icon.getAttribute(ICON_MARK))) || ARROW_ENDS.test(link.textContent));
    add("63", "An arrow on a link or button", arrows.length, true, true);
    const dotted = [...words.querySelectorAll("p, span, li, div, small")].filter((node) => !node.children.length && (node.textContent.match(/\s·\s/g) || []).length >= 2);
    add("63", "Words joined by middle dots", dotted.length, true, false);
    const drawnDots = styles.rules.filter((rule) => /::?(before|after)/.test(rule.selector) && /^(""|'')$/.test(rule.says.content || "") && /50%|999/.test(rule.says["border-radius"] || "") &&
      (pixelsOf(rule.says.width, styles.tokens) || 99) <= 12 && (rule.says.background || rule.says["background-color"]));
    // Only where the thing it is drawn before holds words: a round mark on an empty shape is part of a drawing.
    const dottedLabels = new Set(drawnDots.flatMap((rule) => reached(doc, rule.selector)).filter((node) => node.textContent.trim()));
    add("63", "A coloured dot drawn before a label", dottedLabels.size, false, false);

    // 64: labels in a code typeface, on a site that is not about code.
    const inCode = styles.inCode;
    if (!ABOUT_CODE.test(String(about || "")) && !inCode(styles.bodyFace) && !inCode(styles.headFace)) {
      const coded = styles.rules.filter((rule) => inCode(rule.says["font-family"]) && !/\b(code|pre|kbd|samp)\b/.test(rule.selector) && (pixelsOf(rule.says["font-size"], styles.tokens) || 0) < 16);
      add("64", "Labels in a code typeface", reachOf(doc, coded), false, false);
    }

    // 47a: a drawn window bar, which is three empty dots in a row.
    const windows = [...doc.body.querySelectorAll("*")].filter((node) => node.children.length === 3 && !node.closest("svg") &&
      [...node.children].every((child) => /^(SPAN|I|B)$/.test(child.tagName) && !child.children.length && !child.textContent.trim()) && /dot|light|traffic|control|chrome/i.test(node.className || ""));
    add("47a", "A drawn window bar with three dots", windows.length, true, false);

    // 2a and 2b: a gradient across blue, purple and pink, and gradient text.
    const gradients = styles.rules.flatMap((rule) => Object.values(rule.says)).flatMap((value) => String(value).match(/gradient\([^;]*/g) || []);
    const families = (gradient) => {
      const hues = (gradient.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)|var\(--[\w-]+\)/gi) || []).map((stop) => hslOf(stop, styles.tokens)).filter((colour) => colour && colour.saturation >= 0.25 && colour.light > 0.15 && colour.light < 0.95);
      return new Set(hues.map((colour) => (colour.hue >= 200 && colour.hue < 255 ? "blue" : colour.hue >= 255 && colour.hue < 315 ? "purple" : colour.hue >= 315 && colour.hue < 350 ? "pink" : "")).filter(Boolean));
    };
    const acrossHues = gradients.filter((gradient) => families(gradient).size >= 2);
    add("2a", "A gradient across blue, purple or pink", acrossHues.length, acrossHues.some((gradient) => families(gradient).has("purple")), false);
    add("2b", "Gradient text", styles.rules.filter((rule) => /text/.test((rule.says["background-clip"] || "") + (rule.says["-webkit-background-clip"] || ""))).length, true, false);

    // 65: cream paper with a clay accent, the look a warm or family description pulls a model towards.
    const ground = styles.rules.find((rule) => /(^|,)\s*body\s*(,|$)/i.test(rule.selector) && (rule.says.background || rule.says["background-color"]));
    const paper = ground ? hslOf((ground.says["background-color"] || ground.says.background).split(/\s/)[0], styles.tokens) : null;
    const cream = Boolean(paper) && paper.light >= 0.88 && paper.saturation >= 0.3 && paper.hue >= 25 && paper.hue <= 65;
    const clay = Object.entries(styles.tokens).some(([name, value]) => { const colour = !/^--font/.test(name) && hslOf(value, styles.tokens); return colour && colour.hue >= 3 && colour.hue <= 28 && colour.saturation >= 0.4 && colour.light >= 0.28 && colour.light <= 0.6; });
    add("65", "Cream paper with a clay accent", cream && clay ? 1 : 0, false, false);

    // 38i: one italic word inside a heading.
    const slanted = [...doc.body.querySelectorAll("h1, h2, h3")].filter((heading) => {
      const marks = heading.querySelectorAll("em, i:not([" + ICON_MARK + "])");
      return marks.length === 1 && marks[0].textContent.trim().split(/\s+/).length <= 2 && heading.textContent.trim().length > marks[0].textContent.trim().length + 3;
    });
    add("38i", "One italic word inside a heading", slanted.length, true, false);

    // 30a: an emoji standing in for an icon.
    add("30a", "An emoji used as an icon", (words.textContent.match(/[\u{1F300}-\u{1FAFF}]/gu) || []).length, true, false);

    // 48: colours written into the page and not through its palette, which the colour control cannot reach.
    // See-through colours, which are mostly shadows, are not counted.
    let outside = 0;
    const count = (found, colour) => { if (colour.alpha >= 0.995) outside += 1; return found; };
    // A rule that sets a palette colour for another theme is the palette too, so what it sets is not counted.
    for (const rule of styles.rules) if (!/:root\b/.test(rule.selector)) eachColour(withoutTokens(rule.body), count);
    for (const node of doc.body.querySelectorAll("[style]")) eachColour(withoutTokens(node.getAttribute("style")), count);
    for (const attribute of COLOUR_ATTRIBUTES) for (const node of drawn(doc, attribute)) { const colour = plainColour(node.getAttribute(attribute)); if (colour && colour.alpha >= 0.995) outside += 1; }
    add("48", "Colours written outside the palette", outside, false, false);

    // 10a: every property set to move at once.
    add("10a", "transition: all", styles.rules.filter((rule) => /^all\b/i.test(rule.says.transition || "") || /^all\b/i.test(rule.says["transition-property"] || "")).length, true, false);
    return found;
  }

  const COLOUR_ATTRIBUTES = ["fill", "stroke", "stop-color", "flood-color"];
  // Kept on the page itself, so that a colour is tied once and never again, whatever it is changed to later.
  const TIED_MARK = "data-tied";
  const drawn = (doc, attribute) => doc.body.querySelectorAll("svg[" + attribute + "], svg [" + attribute + "]");
  const withoutTokens = (body) => body.replace(/(^|;)\s*--[\w-]+\s*:[^;]*/g, "$1");
  const COLOUR_WRITTEN = /#[0-9a-f]{3,8}(?![\w-])|rgba?\([^()]*\)/gi;

  /** A colour written as a hex or an rgb value, as its three channels and how see-through it is. Anything else gives null. */
  function plainColour(text) {
    const said = String(text || "").trim().toLowerCase();
    const hex = /^#([0-9a-f]+)$/.exec(said);
    if (hex && [3, 4, 6, 8].includes(hex[1].length)) {
      const full = hex[1].length <= 4 ? hex[1].split("").map((digit) => digit + digit).join("") : hex[1];
      return { rgb: [0, 2, 4].map((from) => parseInt(full.slice(from, from + 2), 16)), alpha: full.length === 8 ? parseInt(full.slice(6), 16) / 255 : 1 };
    }
    const rgb = /^rgba?\(\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*(?:[,/]\s*(\d*\.?\d+%?)\s*)?\)$/.exec(said);
    if (!rgb) return null;
    const alpha = rgb[4] === undefined ? 1 : rgb[4].endsWith("%") ? parseFloat(rgb[4]) / 100 : parseFloat(rgb[4]);
    return { rgb: [rgb[1], rgb[2], rgb[3]].map(Number), alpha: Number.isFinite(alpha) ? Math.min(1, alpha) : 1 };
  }

  /** Puts every colour written in a stretch of CSS through `change`, leaving alone whatever sits inside url(...). */
  function eachColour(text, change) {
    return String(text || "").split(/(url\((?:"[^"]*"|'[^']*'|[^)]*)\))/i)
      .map((piece, index) => (index % 2 ? piece : piece.replace(COLOUR_WRITTEN, (found) => { const colour = plainColour(found); return colour ? change(found, colour) : found; }))).join("");
  }

  /**
   * Ties to a palette colour the other places on a page that hold the same colour, so that changing the palette
   * changes them too. A colour is matched by what it is and not how it is spelt. It looks only where colours
   * live: the declarations of the stylesheets, style attributes, and the colours of drawings. The page's words
   * and links are never read. A see-through version keeps how see-through it is. The page looks the same
   * afterwards, because each place now takes the very colour it held. Gives how many places were tied.
   *
   * The colour is read from the page as it stands. A colour gets one go for a page and the page keeps a note
   * of it: were it tied on every change, dragging a colour through white would tie everything white to it.
   * Nothing is tied where the colour is see-through, or where another palette colour has the same value,
   * because nothing then says which of the two a place belongs to. That still uses up the one go, or the
   * colour would be tied later, at whatever value it had been changed to by then.
   */
  function tieToPalette(doc, name) {
    if (!doc || !doc.body || !/^--[\w-]+$/.test(String(name))) return 0;
    const done = (doc.documentElement.getAttribute(TIED_MARK) || "").split(/\s+/).filter(Boolean);
    if (done.includes(name)) return 0;
    const palette = readPalette(doc);
    const entry = palette.find((item) => item.name === name);
    if (!entry) return 0;
    doc.documentElement.setAttribute(TIED_MARK, [...done, name].join(" "));
    if (entry.alpha < 0.995 || palette.filter((item) => item.hex === entry.hex).length !== 1) return 0;
    const want = hexToRgb(entry.hex);
    const same = (colour) => colour.rgb.every((channel, at) => channel === want[at]);
    const tied = (colour) => (colour.alpha >= 0.995 ? "var(" + name + ")" : "color-mix(in srgb, var(" + name + ") " + Math.round(colour.alpha * 100) + "%, transparent)");
    let places = 0;
    const swap = (found, colour) => { if (!same(colour)) return found; places += 1; return tied(colour); };
    const sets = new RegExp("(^|[;\\s])" + name + "\\s*:");
    for (const sheet of siteSheets(doc)) {
      let text = sheet.textContent;
      // Later rules first, so that the places of the earlier ones still hold.
      for (const rule of leafRules(text, true).reverse()) {
        // The palette itself is left alone, and so is any rule that sets this colour, which would then point at itself.
        if (/:root\b/.test(rule.selector) || sets.test(rule.body)) continue;
        const body = eachColour(rule.body, swap);
        if (body !== rule.body) text = text.slice(0, rule.from) + body + text.slice(rule.to);
      }
      if (text !== sheet.textContent) sheet.textContent = text;
    }
    for (const node of doc.body.querySelectorAll("[style]")) {
      const style = node.getAttribute("style");
      const next = sets.test(style) ? style : eachColour(style, swap);
      if (next !== style) node.setAttribute("style", next);
    }
    for (const attribute of COLOUR_ATTRIBUTES) {
      for (const node of drawn(doc, attribute)) {
        const colour = plainColour(node.getAttribute(attribute));
        if (!colour || !same(colour)) continue;
        // The colour stays in the attribute. Moved to a style it would beat the page's own rules, which an attribute never does.
        node.setAttribute(attribute, tied(colour));
        places += 1;
      }
    }
    return places;
  }

  /** The tells of a page given as text, as counts by gate, for a build's record. A page that cannot be read gives none. */
  function tellCounts(html, about) {
    try {
      const counts = {};
      for (const tell of tellsOf(new DOMParser().parseFromString(String(html || ""), "text/html"), about)) counts[tell.gate] = (counts[tell.gate] || 0) + tell.count;
      return counts;
    } catch (error) { return {}; }
  }

  /**
   * Takes out the tells plain code can: the capitals and the spread letters come off the small type the check
   * was sure of, and the arrows come off links and buttons. Where such type was set in a typeface kept for
   * labels, it takes the body's, unless that is a code typeface, which stays. Nothing else on the page is touched, and a second go changes nothing. Gives how
   * many style rules and how many arrows were changed.
   */
  function takeOutTells(doc) {
    if (!doc || !doc.body) return { rules: 0, arrows: 0 };
    const styles = readStyles(doc);
    const wanted = new Set(capitalRules(styles).filter((entry) => entry.sure).map((entry) => entry.rule));
    let rules = 0;
    for (const { sheet, rules: listed } of styles.sheets) {
      let text = sheet.textContent;
      // Later rules first, so that the places of the earlier ones still hold.
      for (const rule of [...listed].reverse()) {
        if (!wanted.has(rule)) continue;
        const face = rule.says["font-family"] || "";
        // A code typeface is left where it is. Hallmark allows it for figures and measurements, and on one built
        // site it was the drawing-sheet look the whole design hung on. Only its capitals and spacing come off.
        const labelFace = Boolean(face) && Boolean(styles.bodyFace) && face !== styles.bodyFace && face !== styles.headFace && !styles.inCode(face);
        const isTell = (name, value) => (name === "text-transform" ? /uppercase/i.test(value) : name === "letter-spacing" ? !/^\s*-/.test(value) : /small-caps/i.test(value));
        const body = rule.body
          .replace(/(^|;)\s*(text-transform|font-variant|font-variant-caps|letter-spacing)\s*:([^;]*)/gi, (match, lead, name, value) => (isTell(name.toLowerCase(), value) ? "" : match))
          .replace(/(^|;)(\s*)font-family\s*:[^;]*/i, (match, lead, gap) => (labelFace ? lead + gap + "font-family:" + styles.bodyFace : match))
          .replace(/^\s*;/, "");
        if (body === rule.body) continue;
        text = text.slice(0, rule.from) + body + text.slice(rule.to);
        rules += 1;
      }
      if (text !== sheet.textContent) sheet.textContent = text;
    }
    let arrows = 0;
    for (const link of doc.body.querySelectorAll("a, button")) {
      for (const icon of [...link.querySelectorAll("[" + ICON_MARK + "]")]) if (ARROW_ICONS.has(icon.getAttribute(ICON_MARK))) { icon.remove(); arrows += 1; }
      const last = [...link.childNodes].reverse().find((node) => node.nodeType === 3 && node.textContent.trim());
      if (last && ARROW_ENDS.test(last.textContent)) { last.textContent = last.textContent.replace(ARROW_ENDS, ""); arrows += 1; }
    }
    return { rules, arrows };
  }

  // ---------------------------------------------------------------- choosing pictures

  // Every tag the library's pictures carry. The first request picks from this list what a
  // business's own pictures would show, so a picture is matched on a whole tag and never
  // on part of a word.
  const PICTURE_TAGS = [...new Set(STOCK_PHOTOS.flatMap((photo) => [...(Array.isArray(photo.tags) ? photo.tags : []), photo.category]).filter(Boolean).map((tag) => String(tag).toLowerCase()))].sort();
  const KNOWN_TAGS = new Set(PICTURE_TAGS);

  /**
   * The pictures worth showing the plan, best first: the ones that carry the tags picked
   * for this business. A made object (a 3D render) is kept off a page whose material is
   * photographs. Sixteen at most, and none at all when even the best is a weak match,
   * so a page with nothing on its subject is built from type.
   */
  function shortlistPictures(shows, material, recentFiles, random, most) {
    const asked = [...new Set((Array.isArray(shows) ? shows : []).map((tag) => String(tag).toLowerCase().trim()).filter((tag) => KNOWN_TAGS.has(tag)))];
    const used = new Set(recentFiles || []);
    const scored = STOCK_PHOTOS
      .filter((photo) => material !== "photo" || photo.category !== "render")
      .map((photo) => {
        const tags = new Set((photo.tags || []).map((tag) => String(tag).toLowerCase()));
        let score = 0;
        for (const tag of asked) score += tags.has(tag) || photo.category === tag ? 3 : 0;
        return { photo, score, order: random() + (used.has(photo.file) ? 1 : 0) };
      })
      .filter((entry) => entry.score >= 3)
      .sort((first, second) => second.score - first.score || first.order - second.order);
    if (!scored.length || scored[0].score < 6) return [];
    // A page is offered 24 photographs. A showpiece, which is led by what it shows, is offered more.
    return scored.slice(0, Number(most) > 0 ? Number(most) : 24).map(({ photo }) => pictureEntry(photo, used));
  }

  /** A photograph as a plan is shown it. */
  function pictureEntry(photo, used) {
    return { file: photo.file, width: photo.width, height: photo.height, shape: orientation(photo), shows: photo.subject, tone: photo.tone, recent: used.has(photo.file) };
  }

  /** The library's photographs with these file names, in the order given. A name the library does not have is left out. */
  function picturesNamed(files, recentFiles) {
    const used = new Set(recentFiles || []);
    const held = new Map(STOCK_PHOTOS.map((photo) => [photo.file, photo]));
    return [...new Set(Array.isArray(files) ? files : [])].map((file) => held.get(file)).filter(Boolean).map((photo) => pictureEntry(photo, used));
  }

  // Tags cannot say whether a photograph could be this business's own: one broad tag lets a curry onto an Italian
  // restaurant's list. So the photographs that match are looked at before a design is offered any. They are sent
  // as sheets of twelve, each with its number, and no more than 80 are looked at for one design.
  const SIGHT_SHEET = 12;
  const SIGHT_MOST = 80;

  /**
   * Reads one reply about the photographs. It is asked for as JSON, but on the first real build the host could not
   * read it as JSON at all and the whole look was lost. So the reply is taken as text and read here: the object
   * where there is one, with whatever is written round it left out, and failing that the list of numbers that
   * pass, which comes first and so survives a reply cut off in its reasons. Nothing to read gives null.
   */
  function readSight(text) {
    const said = typeof text === "string" ? text : "";
    const open = said.indexOf("{");
    const close = said.lastIndexOf("}");
    if (open >= 0 && close > open) {
      try {
        const whole = JSON.parse(said.slice(open, close + 1));
        if (whole && typeof whole === "object" && Array.isArray(whole.pass)) return whole;
      } catch (error) { /* read what can be read, below */ }
    }
    const list = /"pass"\s*:\s*\[([^\]]*)\]/.exec(said);
    if (!list) return null;
    return { pass: list[1].split(",").map((part) => part.trim()).filter((part) => /^\d+$/.test(part)).map(Number), fail: [] };
  }

  /**
   * What a look at the photographs gave. Each request covered `per` photographs, numbered on from the last, and
   * `replies` holds one reply for each. A photograph passes only where its own request said so. A clear reply that
   * passes none is a judgement and is kept: the page then uses no photographs. Where any reply is missing or
   * cannot be read, nothing is taken from the look at all, and `fell` says why.
   */
  function settleSight(candidates, replies, per) {
    const list = Array.isArray(candidates) ? candidates : [];
    const size = Number(per) > 0 ? Math.floor(Number(per)) : Math.max(list.length, 1);
    const given = Array.isArray(replies) ? replies : [];
    const passed = [];
    const dropped = [];
    for (let start = 0, at = 0; start < list.length; start += size, at += 1) {
      const reply = given[at];
      if (!reply || typeof reply !== "object" || !Array.isArray(reply.pass)) return { looked: 0, passed: [], dropped: [], fell: "A reply about the photographs could not be read." };
      const end = Math.min(start + size, list.length);
      const yes = new Set(reply.pass.filter((number) => Number.isInteger(number) && number > start && number <= end));
      const whys = new Map((Array.isArray(reply.fail) ? reply.fail : []).filter((entry) => entry && typeof entry === "object")
        .map((entry) => [entry.n, typeof entry.why === "string" ? entry.why.replace(/\s+/g, " ").trim().slice(0, 100) : ""]));
      for (let index = start; index < end; index += 1) {
        if (yes.has(index + 1)) passed.push(list[index].file);
        else dropped.push({ file: list[index].file, why: whys.get(index + 1) || "" });
      }
    }
    return { looked: list.length, passed, dropped, fell: "" };
  }

  /**
   * The look a design was made with, where it was a real one. Another design of the same description is offered
   * the photographs that passed then, and nothing is looked at twice. A look that fell back gives nothing here.
   */
  function sightOf(picks) {
    const sight = picks && typeof picks === "object" ? picks.sight : null;
    if (!sight || typeof sight !== "object" || sight.fell || !(Number(sight.looked) > 0) || !Array.isArray(sight.passed)) return null;
    return { matched: Number(sight.matched) || 0, looked: Number(sight.looked), passed: sight.passed.filter((file) => typeof file === "string" && isStockPhoto(file)).slice(0, SIGHT_MOST), fell: "", ms: Number(sight.ms) || 0 };
  }

  /** The library for the editor's picker: the pictures that match the words typed, or the tags a site was planned with, best first. */
  function searchPictures(words, shows) {
    const typed = String(words || "").toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 1).map((word) => new RegExp("\\b" + word));
    const asked = new Set((Array.isArray(shows) ? shows : []).map((tag) => String(tag).toLowerCase()));
    return STOCK_PHOTOS.map((photo, index) => {
      const tags = (photo.tags || []).map((tag) => String(tag).toLowerCase());
      const text = (photo.subject + " " + tags.join(" ") + " " + photo.category).toLowerCase();
      let score = 0;
      for (const tag of tags) if (asked.has(tag)) score += 3;
      if (typed.length) {
        const hits = typed.filter((word) => word.test(text)).length;
        score = hits === typed.length ? score + 10 * hits : -1;
      }
      return { photo, score, index };
    }).filter((entry) => entry.score >= 0).sort((first, second) => second.score - first.score || first.index - second.index).map((entry) => entry.photo);
  }

  // ---------------------------------------------------------------- motion and depth

  // The motion kit that goes into every built page. A page asks for motion with data
  // attributes and writes no script. Each move is written as where it starts from, so
  // with motion off every part rests in its finished place. In the editor the page is
  // marked as being edited and nothing moves, so what is selected stays where it is.
  const EDIT_MODE = "data-sn-mode";
  const EDITING = "html[" + EDIT_MODE + '="edit"]';
  const MOTION_KIT = [
    "[data-space] { perspective: 1400px; perspective-origin: 50% 40%; }",
    "[data-tilt], [data-turn], [data-scene-turn] { transform-style: preserve-3d; transform: rotateY(var(--rest-y, -14deg)) rotateX(var(--rest-x, 6deg)); }",
    "[data-layer] { transform: translateZ(var(--depth, 40px)); }",
    '[data-layer="2"] { --depth: 80px; } [data-layer="3"] { --depth: 120px; } [data-layer="4"] { --depth: 170px; } [data-layer="back"] { --depth: -60px; }',
    "@keyframes sn-rise { from { opacity: 0; transform: translateY(calc(48px + var(--i, 0) * 28px)); } }",
    "@keyframes sn-fade { from { opacity: 0; } }",
    "@keyframes sn-left { from { opacity: 0; transform: translateX(-72px); } }",
    "@keyframes sn-right { from { opacity: 0; transform: translateX(72px); } }",
    "@keyframes sn-scale { from { opacity: 0; transform: scale(0.86); } }",
    "@keyframes sn-clip { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }",
    "@keyframes sn-drift { from { translate: 0 var(--drift, 40px); } to { translate: 0 calc(var(--drift, 40px) * -1); } }",
    "@keyframes sn-turn { from { transform: rotateY(calc(var(--turn, 30deg) * -1)) rotateX(10deg); } to { transform: rotateY(var(--turn, 30deg)) rotateX(-4deg); } }",
    "@keyframes sn-step-in { from { opacity: 0; translate: 0 40px; } }",
    "@keyframes sn-step-out { to { opacity: 0; translate: 0 -40px; } }",
    "@keyframes sn-float { 50% { translate: 0 -12px; } }",
    "@keyframes sn-slide { to { translate: -50% 0; } }",
    "@keyframes sn-grow { from { scale: 0 1; } }",
    "@keyframes sn-read { from { background-size: 0% 100%; } }",
    "@media (prefers-reduced-motion: no-preference) {",
    "  [data-enter], [data-enter-each] > * { animation: sn-rise 0.9s var(--ease-out, ease-out) both; animation-delay: calc(var(--i, 0) * 0.09s); }",
    '  [data-enter="fade"] { animation-name: sn-fade; } [data-enter="scale"] { animation-name: sn-scale; } [data-enter="clip"] { animation-name: sn-clip; animation-duration: 1.2s; }',
    "  :is([data-stagger], [data-enter-each]) > :nth-child(2) { --i: 1; } :is([data-stagger], [data-enter-each]) > :nth-child(3) { --i: 2; } :is([data-stagger], [data-enter-each]) > :nth-child(4) { --i: 3; }",
    "  :is([data-stagger], [data-enter-each]) > :nth-child(5) { --i: 4; } :is([data-stagger], [data-enter-each]) > :nth-child(6) { --i: 5; } :is([data-stagger], [data-enter-each]) > :nth-child(n + 7) { --i: 6; }",
    "  [data-float] { animation: sn-float 7s ease-in-out infinite; }",
    '  [data-float="slow"] { animation-duration: 11s; animation-delay: -4s; }',
    "  [data-marquee] { overflow: clip; }",
    "  [data-marquee] > * { display: flex; width: max-content; animation: sn-slide 36s linear infinite; }",
    "  [data-marquee]:hover > *, [data-marquee]:focus-within > * { animation-play-state: paused; }",
    "  [data-pointer] [data-tilt], [data-pointer][data-tilt] { transform: rotateY(calc(var(--rest-y, -14deg) + var(--mx, 0) * 12deg)) rotateX(calc(var(--rest-x, 6deg) - var(--my, 0) * 9deg)); transition: transform 0.3s var(--ease-out, ease-out); }",
    "  [data-pointer] [data-shift] { translate: calc(var(--mx, 0) * 18px) calc(var(--my, 0) * 12px); transition: translate 0.3s var(--ease-out, ease-out); }",
    '  [data-pointer] [data-shift="far"] { translate: calc(var(--mx, 0) * -34px) calc(var(--my, 0) * -22px); }',
    "  @supports (animation-timeline: view()) {",
    "    [data-reveal], [data-stagger] > * { animation: sn-rise linear both; animation-timeline: view(); animation-range: entry 0% entry 80%; }",
    '    [data-reveal="fade"] { animation-name: sn-fade; } [data-reveal="left"] { animation-name: sn-left; } [data-reveal="right"] { animation-name: sn-right; } [data-reveal="scale"] { animation-name: sn-scale; }',
    '    [data-reveal="clip"] { animation-name: sn-clip; animation-range: entry 0% cover 35%; }',
    "    [data-parallax] { animation: sn-drift linear both; animation-timeline: view(); animation-range: cover; }",
    '    [data-parallax="slow"] { --drift: 20px; } [data-parallax="fast"] { --drift: 90px; }',
    // A picture that drifts inside its frame is drawn a little large, so no edge ever shows.
    "    img[data-parallax] { scale: 1.2; }",
    "    [data-turn] { animation: sn-turn linear both; animation-timeline: view(); animation-range: cover 10% cover 90%; }",
    // The words are one run of text inside the block, so the ink crosses them line by line. The block, not the run, is what the scroll is measured against.
    "    [data-read] { view-timeline: --sn-read block; }",
    "    [data-read] > span { -webkit-text-fill-color: color-mix(in oklab, currentColor 24%, transparent); background: linear-gradient(currentColor, currentColor) 0 0 / 100% 100% no-repeat; -webkit-background-clip: text; background-clip: text; animation: sn-read linear both; animation-timeline: --sn-read; animation-range: entry 60% cover 60%; }",
    "    [data-scene] { view-timeline: --sn-scene block; height: calc(var(--sn-vh, 8px) * 100 * (var(--steps, 3) + 0.5)); }",
    '    [data-scene="2"] { --steps: 2; } [data-scene="4"] { --steps: 4; }',
    // A stage is one screen tall whatever the page's own rules say. A page that gave its stage a minimum height of
    // 100% once made it as tall as the whole scene, so nothing pinned and four screens stood empty.
    "    [data-scene] [data-stage] { position: sticky; top: 0; height: calc(var(--sn-vh, 8px) * 100); min-height: 0 !important; max-height: calc(var(--sn-vh, 8px) * 100) !important; overflow: clip; }",
    "    [data-scene] [data-steps] { display: grid; }",
    "    [data-scene] [data-step] { grid-area: 1 / 1; animation: sn-step-in linear both, sn-step-out linear both; animation-timeline: --sn-scene, --sn-scene; animation-range: contain 34% contain 40%, contain 62% contain 68%; }",
    "    [data-scene] [data-step]:first-child { animation: sn-step-out linear both; animation-timeline: --sn-scene; animation-range: contain 28% contain 34%; }",
    "    [data-scene] [data-step]:last-child { animation: sn-step-in linear both; animation-timeline: --sn-scene; animation-range: contain 68% contain 74%; }",
    '    [data-scene="2"] [data-step]:first-child { animation-range: contain 44% contain 50%; } [data-scene="2"] [data-step]:last-child { animation-range: contain 50% contain 56%; }',
    '    [data-scene="4"] [data-step]:first-child { animation-range: contain 20% contain 25%; } [data-scene="4"] [data-step]:nth-child(2) { animation-range: contain 25% contain 30%, contain 45% contain 50%; }',
    '    [data-scene="4"] [data-step]:nth-child(3) { animation-range: contain 50% contain 55%, contain 70% contain 75%; } [data-scene="4"] [data-step]:last-child { animation-range: contain 75% contain 80%; }',
    "    [data-scene-turn] { animation: sn-turn linear both; animation-timeline: --sn-scene; animation-range: contain 0% contain 100%; }",
    "    [data-scene-progress] { transform-origin: left; animation: sn-grow linear both; animation-timeline: --sn-scene; animation-range: contain 0% contain 100%; }",
    "  }",
    "}",
    // Detail on a ground. A section marked data-detail has a fine pattern drawn behind its
    // content, in the ink of whatever ground it is on, fading out down the section. One
    // marked data-glow has a soft light of the accent behind it. Both sit under the content
    // and above the ground, so they never touch the text.
    "[data-detail], [data-glow] { position: relative; isolation: isolate; }",
    '[data-detail]::before { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; --sn-line: color-mix(in oklch, var(--color-ink) 9%, transparent); -webkit-mask-image: linear-gradient(to bottom, #000 0%, #000 30%, transparent 100%); mask-image: linear-gradient(to bottom, #000 0%, #000 30%, transparent 100%); }',
    '[data-detail="grid"]::before { background-image: linear-gradient(var(--sn-line) 1px, transparent 1px), linear-gradient(90deg, var(--sn-line) 1px, transparent 1px); background-size: 56px 56px; background-position: center top; }',
    '[data-detail="dots"]::before { background-image: radial-gradient(circle at 1px 1px, color-mix(in oklch, var(--color-ink) 18%, transparent) 1px, transparent 1.6px); background-size: 22px 22px; }',
    '[data-detail="lines"]::before { background-image: repeating-linear-gradient(-45deg, var(--sn-line) 0 1px, transparent 1px 14px); }',
    // Contour lines, as on a map, from two centres. Blooms: three soft lights, two of the accent and one of the ink, which do not fade down the section.
    '[data-detail="contour"]::before { background-image: repeating-radial-gradient(ellipse 120% 80% at 18% 0%, transparent 0 34px, var(--sn-line) 34px 35px), repeating-radial-gradient(ellipse 90% 110% at 96% 100%, transparent 0 46px, var(--sn-line) 46px 47px); }',
    '[data-detail="blooms"]::before { background-image: radial-gradient(38% 46% at 12% 18%, color-mix(in oklch, var(--color-accent) 20%, transparent), transparent 70%), radial-gradient(34% 40% at 88% 62%, color-mix(in oklch, var(--color-accent) 14%, transparent), transparent 70%), radial-gradient(30% 36% at 46% 96%, color-mix(in oklch, var(--color-ink) 8%, transparent), transparent 70%); -webkit-mask-image: none; mask-image: none; }',
    // A very large word as texture: one word of the trade, set behind a section's content at its foot, faint, and cut off by the section's edge.
    ":where(section:has(> [data-word])) { position: relative; isolation: isolate; overflow: clip; }",
    "[data-word] { position: absolute; left: 0; right: 0; bottom: -0.16em; z-index: -1; pointer-events: none; overflow: hidden; white-space: nowrap; font-family: var(--font-display); font-weight: var(--display-weight, 800); " +
      "font-size: clamp(7rem, 24vw, 22rem); line-height: 0.8; letter-spacing: -0.04em; color: color-mix(in oklch, var(--color-ink) 6%, transparent); }",
    '[data-detail="rings"]::before { background-image: repeating-radial-gradient(circle at 86% 8%, var(--sn-line) 0 1px, transparent 1px 46px); -webkit-mask-image: radial-gradient(circle at 86% 8%, #000, transparent 72%); mask-image: radial-gradient(circle at 86% 8%, #000, transparent 72%); }',
    // The grain is a small picture of noise, drawn once and laid across the section.
    '[data-detail="grain"]::before { background-image: url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'180\' height=\'180\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'2\' stitchTiles=\'stitch\'/%3E%3CfeColorMatrix values=\'0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0 0.5 0 0 0 0.55 0\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E"); opacity: 0.4; mix-blend-mode: overlay; -webkit-mask-image: none; mask-image: none; }',
    '[data-glow]::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(62% 56% at var(--sn-glow-x, 50%) var(--sn-glow-y, 0%), color-mix(in oklch, var(--color-accent) 24%, transparent), transparent 70%); }',
    '[data-glow="left"] { --sn-glow-x: 0%; --sn-glow-y: 28%; } [data-glow="right"] { --sn-glow-x: 100%; --sn-glow-y: 18%; } [data-glow="bottom"] { --sn-glow-y: 100%; } [data-glow="centre"] { --sn-glow-y: 46%; }',
    // Finish. Every control eases between its states, a card lifts under the pointer, and
    // a panel can be glass or carry a lit edge. Each is inside :where(), so a page's own
    // rule for the same thing wins without a fight.
    ":where(a, button, summary, label, [data-card]) { transition: color 160ms ease, background-color 160ms ease, border-color 160ms ease, box-shadow 220ms ease, transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 160ms ease; }",
    "@media (hover: hover) { :where([data-card]:hover) { transform: translateY(-3px); box-shadow: 0 18px 40px -22px color-mix(in oklch, var(--color-ink) 45%, transparent); } :where(button:hover) { transform: translateY(-1px); } }",
    ":where(button:active) { transform: scale(0.98); }",
    "[data-glass] { background: color-mix(in oklch, var(--color-paper) 68%, transparent); -webkit-backdrop-filter: blur(14px) saturate(1.3); backdrop-filter: blur(14px) saturate(1.3); border: 1px solid color-mix(in oklch, var(--color-ink) 12%, transparent); }",
    "[data-edge] { border: 1px solid transparent; background: linear-gradient(var(--color-paper-2), var(--color-paper-2)) padding-box, linear-gradient(140deg, color-mix(in oklch, var(--color-ink) 30%, transparent), transparent 45%, color-mix(in oklch, var(--color-accent) 60%, transparent)) border-box; }",
    "[data-marquee] { -webkit-mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent); mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent); }",
    // A set of tabs with no script: radio buttons, their labels, and one panel for each.
    // Only the panels that are not chosen are hidden, so the chosen one keeps its own layout.
    // In the editor none is hidden, so every panel can be clicked and changed.
    "[data-tabs] > input { position: absolute; opacity: 0; pointer-events: none; }",
    // The row of labels scrolls sideways where it does not fit and never wraps. The padding keeps a label's
    // focus outline from being cut off at the row's edge, and the thin bar shows the row can be pulled.
    // A label that is chosen from the keyboard while off screen is not brought into view: only a script could.
    "[data-tablist] { display: flex; flex-wrap: nowrap; gap: 6px; padding: 4px; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: thin; } " +
      "[data-tablist] > label { flex: none; white-space: nowrap; cursor: pointer; }",
    ...[1, 2, 3, 4, 5].map((place) =>
      "html:not(" + EDITING + ") [data-tabs] > input:nth-of-type(" + place + "):not(:checked) ~ [data-panels] > :nth-child(" + place + ") { display: none; } " +
      "[data-tabs] > input:nth-of-type(" + place + "):checked ~ [data-tablist] > label:nth-child(" + place + ") { background: var(--color-ink); color: var(--color-paper); border-color: var(--color-ink); } " +
      "[data-tabs] > input:nth-of-type(" + place + "):focus-visible ~ [data-tablist] > label:nth-child(" + place + ") { outline: 2px solid var(--color-focus, var(--color-accent)); outline-offset: 2px; }"),
    // A menu for a narrow screen with no script: a tick box nobody sees, its label as the
    // button, and the bar's links. Under 60rem the links are a panel under the bar, shown only
    // while the box is ticked. The three need only sit inside one bar, in any nesting. The
    // links are written once, so there is no second copy to keep in step. The editor at a
    // narrow width shows the menu shut, as a visitor first sees it: open, it would cover the
    // hero, and set in the flow it would burst a bar of fixed height. The links are changed
    // at the desktop width, where they sit in the bar.
    // The menu stays open after a link is pressed: only a script could close it.
    ":where([data-nav]) { position: relative; }",
    "[data-nav-toggle] { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; border: 0; overflow: hidden; clip-path: inset(50%); }",
    // At the desktop width the button is hidden by a rule a page's own class or attribute rule cannot beat:
    // a page that styles its button with display would otherwise show "Menu" beside links that are already there.
    "@media (min-width: 60rem) { html body [data-nav-button] { display: none; } }",
    "@media (max-width: 59.99rem) { " +
      "[data-nav-button] { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; cursor: pointer; } " +
      "[data-nav]:has([data-nav-toggle]:focus-visible) [data-nav-button] { outline: 2px solid var(--color-focus, var(--color-accent)); outline-offset: 2px; } " +
      "[data-nav] [data-nav-links] { position: absolute; left: 0; right: 0; top: 100%; z-index: var(--z-dropdown, 40); display: flex; flex-direction: column; align-items: stretch; gap: 2px; " +
        "padding: 12px var(--gutter, 20px) 16px; background: var(--color-paper); color: var(--color-ink); border-bottom: 1px solid var(--color-rule); box-shadow: 0 18px 30px -18px rgb(0 0 0 / 0.35); } " +
      "[data-nav] [data-nav-links] a { display: flex; align-items: center; min-height: 44px; } " +
      // Two rules shut the menu. The first needs only that the box comes before the links, and every browser reads it.
      // The second finds the box wherever it sits in the bar. A browser too old to read it drops that rule alone.
      "html [data-nav-toggle]:not(:checked) ~ [data-nav-links], html [data-nav-toggle]:not(:checked) ~ * [data-nav-links] { display: none; } " +
      "html [data-nav]:not(:has([data-nav-toggle]:checked)) [data-nav-links] { display: none; } }",
    // Type in motion. The page's script cuts a heading marked data-split into pieces, and each rises from behind
    // a mask as the heading comes onto the screen. Every rule here waits for sn-live, the class that script adds,
    // so a page whose script is not running shows its headings whole. The mask is a little larger than the line,
    // so the tops and tails of letters are not cut.
    ".sn-live [data-split] .sn-w { display: inline-block; overflow: clip; vertical-align: top; padding: 0.12em 0.05em 0.18em; margin: -0.12em -0.05em -0.18em; }",
    ".sn-live [data-split] .sn-i { display: inline-block; transform: translateY(118%); transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.1, 1); transition-delay: calc(var(--i, 0) * 60ms); }",
    '.sn-live [data-split="letters"] .sn-i { transition-delay: calc(var(--i, 0) * 24ms); }',
    '.sn-live [data-split="lines"] .sn-i { transition-delay: calc(var(--i, 0) * 120ms); }',
    ".sn-live [data-split][data-seen] .sn-i { transform: none; }",
    // The frames of a page, drawn from data-frame on <body>. A page with none is a stack of blocks.
    // Continuous: one field from top to bottom. No part has a ground or an edge of its own, the page's pattern
    // runs its whole height, and a thread runs down the left of the container. The bar keeps its ground, since it sits over the page.
    'body[data-frame="continuous"] { position: relative; isolation: isolate; }',
    'body[data-frame="continuous"] > section, body[data-frame="continuous"] > footer { background: none; border-top: 0; border-bottom: 0; box-shadow: none; }',
    'body[data-frame="continuous"][data-detail]::before { -webkit-mask-image: none; mask-image: none; }',
    // Blooms are sized by the box they sit in. On a whole page they are drawn in a tile of fixed height and repeated, so they stay soft lights and not washes a screen tall.
    'body[data-frame="continuous"][data-detail="blooms"]::before { background-image: radial-gradient(38% 16% at 12% 20%, color-mix(in oklch, var(--color-accent) 20%, transparent), transparent 70%), ' +
      "radial-gradient(34% 14% at 88% 52%, color-mix(in oklch, var(--color-accent) 14%, transparent), transparent 70%), radial-gradient(30% 12% at 46% 82%, color-mix(in oklch, var(--color-ink) 8%, transparent), transparent 70%); " +
      "background-size: 100% 160rem; background-repeat: repeat-y; }",
    'body[data-frame="continuous"]::after { content: ""; position: absolute; top: 0; bottom: 0; left: max(8px, calc(max(0px, (100% - var(--container, 1200px)) / 2) + var(--gutter, 24px) - 24px)); width: 1px; z-index: 0; pointer-events: none; ' +
      "background: linear-gradient(var(--color-accent), var(--color-accent)) top / 100% 0% no-repeat var(--color-rule); }",
    // The thread fills with the accent as the page is read, where the browser can tie that to the scroll. Elsewhere it stays a plain rule.
    "@keyframes sn-thread { to { background-size: 100% 100%; } }",
    '@supports (animation-timeline: scroll()) { @media (prefers-reduced-motion: no-preference) { body[data-frame="continuous"]::after { animation: sn-thread linear both; animation-timeline: scroll(root); } } }',
    // Two panes: one part is a pane that stays in view at the side, and every other part runs down one column beside it.
    // The pane is placed by its attribute and not by where it comes in the page, so moving parts in the editor cannot break the frame.
    // A narrow screen has no room for two, and there the pane leads the page as a block of its own.
    '@media (min-width: 60rem) { body[data-frame="pane"] { display: grid; grid-template-columns: minmax(17rem, 24rem) minmax(0, 1fr); align-items: start; } ' +
      'body[data-frame="pane"] > [data-pane] { grid-column: 1; grid-row: 1 / span 60; position: sticky; top: 0; height: calc(var(--sn-vh, 8px) * 100); overflow: auto; } ' +
      'body[data-frame="pane"] > :not([data-pane]) { grid-column: 2; min-width: 0; } }',
    // An icon. It is a small square in the colour of the text around it, cut to the shape of
    // its drawing. The drawing for each icon a page uses is written after these rules, one
    // line each. An icon with no drawing is cut away to nothing, so it never shows as a block.
    "[data-icon] { display: inline-block; width: 1.25em; height: 1.25em; flex: none; vertical-align: -0.22em; background: currentColor; " +
      "-webkit-mask: var(--sn-icon, linear-gradient(#0000, #0000)) center / contain no-repeat; mask: var(--sn-icon, linear-gradient(#0000, #0000)) center / contain no-repeat; }",
    // A rail: a row of things wider than the page that is pulled sideways, each stopping at its edge.
    "[data-rail] { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(260px, 31%); gap: var(--gap-columns, 24px); overflow-x: auto; overscroll-behavior-x: contain; scroll-snap-type: x proximity; scrollbar-width: thin; padding-bottom: 12px; }",
    '[data-rail] > * { scroll-snap-align: start; min-width: 0; } [data-rail="wide"] { grid-auto-columns: minmax(300px, 46%); }',
    // Off the grid. A page whose every part sits level inside the container reads as a stack of blocks, so a
    // visual can run to the edge of the window, stand across the top edge of its section, or stand off level.
    // A narrow screen has no room for any of the three. What runs past the window is cut there and never scrolls.
    "html, body { overflow-x: clip; }",
    "@media (min-width: 60rem) { " +
      // shortcut: the window's width counts its scrollbar, so on a screen wider than the container a bleed ends half a scrollbar past the edge. It is cut there, and nothing is lost but a few pixels of the visual's own padding.
      '[data-bleed="right"] { margin-right: calc(-1 * (max(0px, (100vw - var(--container, 1200px)) / 2) + var(--gutter, 24px))) !important; } ' +
      '[data-bleed="left"] { margin-left: calc(-1 * (max(0px, (100vw - var(--container, 1200px)) / 2) + var(--gutter, 24px))) !important; } ' +
      // Beside a pane the column ends at the window on the right and at the pane on the left, so only the right side runs out.
      'body[data-frame="pane"] [data-bleed="right"] { margin-right: calc(-1 * var(--gutter, 24px)) !important; } body[data-frame="pane"] [data-bleed="left"] { margin-left: 0 !important; } ' +
      // The lift is the section's own top gap and five rem more, so the visual crosses the edge whichever of the theme's gaps the section took.
      ":where(section):has([data-lap]) { position: relative; z-index: 2; } " +
      // A section with a cut edge is drawn over the foot of the part above it. Where that part holds a lifted visual it
      // stands higher, and would cover the cut, so the section after it is raised above it. Only that one: a lifted
      // visual that rises into a cut section above it has to stay in front.
      ":where(section):has([data-lap]) + [data-seam] { z-index: 3; } " +
      "[data-lap] { position: relative; z-index: 2; align-self: start; margin-top: calc(-1 * (var(--section-gap, 96px) + 5rem)) !important; } " +
      // The turn is its own property, so it does not fight the transform a reveal or a card's lift uses.
      '[data-askew="left"] { rotate: -2.5deg; } [data-askew="right"] { rotate: 2.5deg; } }',
    // Seams. The tool marks a section on a ground of its own, and its top edge is cut on a slant and drawn over the foot of the part above.
    '[data-seam="slant"], [data-seam="slant-back"] { --sn-slant: 4.5vw; position: relative; z-index: 1; margin-top: calc(-1 * var(--sn-slant)); }',
    '[data-seam="slant"] { clip-path: polygon(0 var(--sn-slant), 100% 0, 100% 100%, 0 100%); } [data-seam="slant-back"] { clip-path: polygon(0 0, 100% var(--sn-slant), 100% 100%, 0 100%); }',
    EDITING + " *, " + EDITING + " *::before, " + EDITING + " *::after { animation: none !important; }",
    EDITING + " [data-scene] { height: auto; }",
    EDITING + " [data-scene] [data-stage] { position: static; height: auto; max-height: none !important; overflow: visible; }",
    EDITING + " [data-scene] [data-step] { grid-area: auto; }",
    "@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }",
  ].join("\n");

  const MOTION_LEVELS = ["measured", "strong", "full"];

  /** How much a page moves. A playful or atmospheric theme moves most, and a product page moves a step more than its theme alone would. */
  function motionLevel(theme, material) {
    const genre = theme && theme.genre;
    const base = genre === "playful" || genre === "atmospheric" ? 2 : genre === "modern-minimal" ? 1 : 0;
    return MOTION_LEVELS[Math.min(2, base + (material === "product" ? 1 : 0))];
  }

  /** The headline faces a theme can be dealt: its own, then its alternatives. A theme whose face cannot be swapped cleanly has only its own. */
  function themeFaces(theme) {
    const own = theme.display.face;
    const swappable = theme.displaySpec && theme.tokens.includes('"' + own + '"') && theme.fonts.includes("family=" + theme.displaySpec);
    return [own, ...(swappable ? (theme.alternates || []).map((entry) => entry.face) : [])];
  }

  /** Deals the headline face for a site, avoiding the faces the last few sites were dealt. */
  function dealFace(theme, recent, random) {
    const used = new Set((Array.isArray(recent) ? recent : []).slice(0, 4).map((pick) => pick && pick.face).filter(Boolean));
    const faces = themeFaces(theme);
    const free = faces.filter((face) => !used.has(face));
    const pool = free.length ? free : faces;
    return pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))];
  }

  // The sizes a page's largest type can be dealt, apart from its theme, so two sites in one
  // theme are not always the same size. Each is the headline, the longer headline and the
  // section head, with a floor for a phone and the size it reaches at 1440 wide.
  const SCALES = {
    quiet: { display: "clamp(2.25rem, 3vw + 1rem, 3.5rem)", displayS: "clamp(2rem, 2.2vw + 0.85rem, 2.75rem)", section: "clamp(1.75rem, 1.7vw + 0.9rem, 2.5rem)", at: 56, words: 6, sentence: 24 },
    standard: { display: "clamp(2.75rem, 4vw + 1rem, 4.5rem)", displayS: "clamp(2.25rem, 4vw + 0.5rem, 3.75rem)", section: "clamp(2rem, 2.5vw + 1rem, 3.5rem)", at: 72, words: 6, sentence: 24 },
    loud: { display: "clamp(3rem, 8.5vw + 0.5rem, 8.5rem)", displayS: "clamp(2.5rem, 5.5vw + 0.5rem, 5.75rem)", section: "clamp(2.25rem, 3.4vw + 1rem, 4.25rem)", at: 130, words: 5, sentence: 14 },
  };
  // How likely each size is for each kind of page: quiet, standard, loud.
  const SCALE_ODDS = { editorial: [0.3, 0.45, 0.25], "modern-minimal": [0.2, 0.45, 0.35], playful: [0.1, 0.35, 0.55], atmospheric: [0.1, 0.4, 0.5] };

  /** Deals the size of a site's type, never the size the last site was dealt. */
  function dealScale(theme, recent, random) {
    const last = Array.isArray(recent) && recent[0] ? recent[0].scale : "";
    const odds = SCALE_ODDS[theme && theme.genre] || SCALE_ODDS.editorial;
    const names = Object.keys(SCALES).filter((name) => name !== last);
    const weights = names.map((name) => odds[Object.keys(SCALES).indexOf(name)]);
    let roll = random() * weights.reduce((sum, weight) => sum + weight, 0);
    for (let index = 0; index < names.length; index += 1) { roll -= weights[index]; if (roll <= 0) return names[index]; }
    return names[names.length - 1];
  }

  // The fine patterns a page's grounds can carry. A page is dealt one, so its sections agree.
  const DETAILS = ["grid", "dots", "lines", "rings", "grain", "contour", "blooms"];
  const DETAIL_FITS = { editorial: ["grain", "lines", "dots", "contour"], "modern-minimal": ["grid", "dots", "lines", "contour"], playful: ["dots", "rings", "lines", "blooms"], atmospheric: ["grain", "rings", "grid", "blooms"] };
  const GLOWS = ["top", "left", "right", "bottom", "centre"];
  // The living grounds the page's script can draw behind a section. A page is dealt one for its first screen:
  // the one used longest ago among the last five sites, so two sites near each other do not open on the same field.
  const SHADERS = ["flow", "orb", "grid", "waves"];
  function dealShader(recent, random, picks) {
    const used = (Array.isArray(recent) ? recent : []).slice(0, 5).map((earlier) => earlier && earlier.shader);
    // The form stands to the right of the text. A Stage and a Settled put their built visual there, so it is not dealt behind one.
    // The liquid light fills its section, which on a page that is one field would be a block with hard sides.
    const beside = Boolean(picks && picks.hero && ["Stage", "Settled"].includes(heroForm(picks.hero)));
    const fits = SHADERS.filter((name) => !(name === "orb" && beside) && !(name === "flow" && picks && frameOf(picks.frame) === "continuous"));
    const age = (name) => (used.includes(name) ? used.indexOf(name) : Infinity);
    const oldest = Math.max(...fits.map(age));
    const pool = fits.filter((name) => age(name) === oldest);
    return pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))];
  }

  /** Deals the pattern a site's grounds carry, never the one the last site was dealt. */
  function dealDetail(theme, recent, random) {
    const last = Array.isArray(recent) && recent[0] ? recent[0].detail : "";
    const fits = (DETAIL_FITS[theme && theme.genre] || DETAIL_FITS.editorial).filter((name) => name !== last);
    return fits[Math.min(fits.length - 1, Math.floor(random() * fits.length))];
  }

  /**
   * The theme a site was dealt, in the colours and with the headline face it was dealt.
   * Both are taken from the tool's own lists and never from a reply: a face or a colourway
   * that is not on the theme's list leaves that part of the theme as it is.
   */
  function dealtTheme(picks) {
    const plain = findTheme(picks && picks.theme);
    if (!plain) return null;
    // The colours are dealt from the tool's own list, and only one that fits this theme is ever applied.
    const way = colourwaysFor(plain).find((entry) => entry.name === (picks && picks.colourway));
    // A subject's own accent stands in for the colourway's. The deal only records one the theme can carry (`ownAccent`),
    // and it is tried again here, so a value that is not a colour or does not work leaves the colourway as it was.
    const accented = way && picks && /^#[0-9a-f]{6}$/i.test(String(picks.accent || "")) ? recolourTokens(plain.tokens, { ...way, accent: picks.accent.toLowerCase() }) : null;
    const coloured = way ? { ...plain, tokens: accented && groundsOf(accented).inverse ? accented : recolourTokens(plain.tokens, way) } : plain;
    // The size of the type is dealt too, from the tool's own three, and written over the theme's.
    const scale = picks && Object.prototype.hasOwnProperty.call(SCALES, picks.scale) && picks.scale !== "standard" ? SCALES[picks.scale] : null;
    const scaled = scale
      ? { ...coloured, tokens: coloured.tokens.replace(/--text-display:\s*[^;]+;/, () => "--text-display: " + scale.display + ";")
        .replace(/--text-display-s:\s*[^;]+;/, () => "--text-display-s: " + scale.displayS + ";").replace(/--text-section:\s*[^;]+;/, () => "--text-section: " + scale.section + ";") }
      : coloured;
    // The second colour is dealt after the others, from them, and is written into the tokens last. A site dealt none has none.
    const theme = picks && picks.second ? { ...scaled, tokens: withSecond(scaled.tokens, picks.second) } : scaled;
    const face = picks && picks.face;
    const swap = face !== theme.display.face && themeFaces(theme).includes(face) ? theme.alternates.find((entry) => entry.face === face) : null;
    if (!swap) return theme;
    const own = theme.display.face;
    // The name is swapped only where it stands alone, so "Archivo" does not rewrite "Archivo Narrow".
    const alone = new RegExp("\\b" + own.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b(?! (?:Narrow|Black|Mono|Sans|Text|Display|Condensed|SC|Big|Extra)\\b)", "g");
    const rename = (text) => String(text).replace(alone, swap.face);
    return {
      ...theme, display: { ...theme.display, face: swap.face }, material: rename(theme.material), text: rename(theme.text),
      tokens: theme.tokens.split('"' + own + '"').join('"' + swap.face + '"'),
      fonts: theme.fonts.replace("family=" + theme.displaySpec, "family=" + swap.spec),
    };
  }

  /**
   * The page as Preview shows it: free to move, its heights tied to the window again, and
   * its outside links switched off. A computer can ask every page for less motion, and a
   * built page then holds still. `play` shows the owner the motion anyway, in this copy only.
   */
  function previewPage(html, play) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    doc.documentElement.removeAttribute(EDIT_MODE);
    if (play) {
      for (const sheet of doc.querySelectorAll("style")) {
        sheet.textContent = sheet.textContent
          // Each test is swapped for one that is always true or always false and is valid wherever the first one stood.
          .replace(/\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)/gi, "(min-width: 0px)")
          .replace(/\(\s*prefers-reduced-motion\s*(?::\s*reduce\s*)?\)/gi, "(max-width: -1px)");
      }
    }
    const sheet = doc.createElement("style");
    sheet.setAttribute("id", PREVIEW_SHEET_ID);
    // Links that lead off the page are switched off, so a click cannot carry the frame away. The namespace
    // wildcard also catches a link in a drawing written with xlink:href.
    sheet.textContent = 'a[*|href]:not([*|href^="#"]){pointer-events:none} :root{--sn-vh:1dvh}';
    doc.head.append(sheet);
    return serialise(doc);
  }

  async function sha256(text) {
    const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary);
  }

  /**
   * Makes a saved file free to move and safe to open. Heights are tied to the window
   * again. If the page follows the pointer, runs a value down the page or holds a pick list, the tool's own small script goes in, and a
   * rule in the file's head names that one script by its hash, so nothing else in the
   * file can ever run. A page that needs no script is told to run none.
   */
  async function unlockForExport(doc) {
    doc.documentElement.removeAttribute(EDIT_MODE);
    // The note of which colours were tied to the palette is the editor's too.
    doc.documentElement.removeAttribute(TIED_MARK);
    // The rule that holds a free page still is for the editor alone, so it does not go out with the file.
    const hold = doc.getElementById(HOLD_SHEET_ID);
    if (hold) hold.remove();
    for (const old of doc.querySelectorAll("script, meta[http-equiv]")) old.remove();
    const units = doc.createElement("style");
    units.textContent = ":root{--sn-vh:1dvh}";
    doc.head.append(units);
    const motion = window.SiteNotesMotion;
    // The hash needs the browser's own cryptography, which a page served without https does not have. Such a file goes out with no script.
    const follows = Boolean(motion && window.crypto && crypto.subtle && doc.querySelector("[data-pointer], [data-split], [data-shader], [data-at], [data-group]"));
    if (follows) {
      const script = doc.createElement("script");
      script.textContent = motion.SOURCE;
      doc.body.append(script);
    }
    const rule = doc.createElement("meta");
    rule.setAttribute("http-equiv", "Content-Security-Policy");
    // Nothing loads unless it is named here: the page's own styles, Google's font stylesheet and font
    // files, and pictures carried inside the file. No form can send. This stands behind the cleaning:
    // a stylesheet that got an outside address past it would still fetch nothing.
    rule.setAttribute("content", "default-src 'none'; script-src " + (follows ? "'sha256-" + (await sha256(motion.SOURCE)) + "'" : "'none'") +
      "; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src data:; form-action 'none'; base-uri 'none'; object-src 'none'");
    doc.head.prepend(rule);
    return follows;
  }

  // ---------------------------------------------------------------- the page a build starts from

  // Rules the guide's base stylesheet names but leaves to the page, and the credit line.
  const PAGE_EXTRAS = [
    ".display-s { font-size: var(--text-display-s); }",
    ".fill { color: var(--color-muted); outline: 1px dashed var(--color-muted); outline-offset: 3px; }",
    ".photo-credits { max-width: none; margin-top: var(--space-lg); font-size: var(--text-xs); color: var(--color-muted); }",
    ".photo-credits a { color: inherit; }",
  ].join("\n");

  /** The theme's own rules: its tokens, the grounds worked out from them, then the base rules. A build request is shown these. */
  function themeStyles(theme) {
    return theme.tokens + "\n" + groundsOf(theme.tokens).css + theme.base + "\n" + PAGE_EXTRAS;
  }

  /**
   * What a plan was dealt from the kit, or nothing. A page built the kit way takes its look from the kit's one
   * stylesheet and its faces from a type set, and has no theme. Every other page is built from its theme.
   */
  function kitOf(plan) {
    const kit = plan && plan.picks && plan.picks.kit;
    return kit && typeof kit === "object" && window.SiteNotesKit ? kit : null;
  }

  /**
   * What a plan holds when its page was designed the free way: from nothing, for one business, with no theme,
   * no kit and no guide. Such a page brings its whole stylesheet with it, and the tool adds nothing a visitor sees.
   */
  function freeOf(plan) {
    const free = plan && plan.free === true && plan.picks && plan.picks.free;
    return free && typeof free === "object" ? free : null;
  }

  /**
   * Makes the reply of a free design safe to keep and to build from. A reply is from outside, so each part is
   * held to plain text of a set length, and its photographs to the ones that were offered. The line the design
   * wrote about itself is kept with the picks, so later sites can be told what is already taken.
   */
  function settleFreePlan(plan, facts, picks) {
    const said = plan && typeof plan === "object" ? plan : {};
    const found = facts && typeof facts === "object" ? facts : {};
    // The arrangement asked for is kept in one place, with the design's own record, and not beside the picks as well.
    const { arrangement: asked, pages: wanted, showpiece: wantsShowpiece, ...dealt } = picks && typeof picks === "object" ? picks : {};
    // A showpiece is on only when it was plainly asked for, and is kept in one place, with the design's own record.
    const showpiece = wantsShowpiece === true;
    const different = asked === "different";
    const words = (value, most) => (typeof value === "string" ? value.trim().slice(0, most) : "");
    const line = (value, most) => words(value, most * 2).replace(/\s+/g, " ").trim().slice(0, most);
    const lines = (value, count, length) => (Array.isArray(value) ? value : []).map((item) => line(item, length)).filter(Boolean).slice(0, count);
    const offered = new Set(Array.isArray(dealt.offered) ? dealt.offered : []);
    const pages = settlePages(said.pages, wanted, offered, showpiece ? 12 : 6);
    // A site of several pages names its photographs page by page. Its one list is then all of them together, so
    // everything that reads the site's photographs goes on working: the design screen, and what later sites are told is used.
    const photos = pages.length
      ? pages.flatMap((page) => page.photos)
      : [...new Set((Array.isArray(said.photos) ? said.photos : []).filter((file) => typeof file === "string" && offered.has(file) && isStockPhoto(file)))];
    return {
      free: true,
      name: line(said.name, 80) || line(found.name, 80),
      subject: line(said.subject, 200) || line(found.subject, 200),
      // Long enough that no real design is cut: a design that stopped mid-sentence would be built with its last part missing.
      design: words(said.design, 40000),
      real: lines(found.real, 40, 300),
      absent: lines(found.absent, 20, 200),
      // The pages of a site of several pages, or none for a site of one.
      pages,
      // The ways the page could have been put together and the one it took are kept for the owner to read. They are not passed to later designs.
      // A design that was not asked for ways keeps none, even if the reply sent some.
      picks: {
        ...dealt, photos, research: settleResearch(dealt.research),
        free: { taken: line(said.taken, 700), arrangement: different ? "different" : "classic", pages: pageCount(wanted), ways: different ? lines(said.ways, 3, 500) : [], way: different ? line(said.way, 600) : "",
          // The openings a showpiece could have had and the one it took, kept for the owner to read, as the ways are.
          showpiece, openings: showpiece ? lines(said.openings, 3, 500) : [], opening: showpiece ? line(said.opening, 600) : "" },
      },
    };
  }

  /** How many pages a site may be asked for. Anything else is one page. */
  const pageCount = (wanted) => ([3, 5].includes(Number(wanted)) ? Number(wanted) : 1);

  /** The minutes to allow for a build: a page built whole takes about ten, each page of a larger site about four, and the older method about five. */
  function buildMinutes(pages, earlier) {
    if (earlier) return 5;
    const count = pageCount(pages);
    return count > 1 ? count * 4 : 10;
  }

  // The waiting screen shows this many of the lines said while a request runs.
  const WORK_LINES_KEPT = 8;
  const withoutNumbers = (text) => String(text).replace(/\b\d[\d,.]*\b/g, "0");

  /**
   * The lines said so far in a request, with one more. A line that only counts up, such as the characters written
   * so far, takes the place of the one before it and keeps the time that one began, so a build is a few rows and
   * not hundreds. Two lines are one line when they match once their numbers are taken out.
   */
  function noteWork(lines, text, seconds) {
    const kept = Array.isArray(lines) ? lines : [];
    const said = String(text || "").trim();
    if (!said) return kept;
    const last = kept[kept.length - 1];
    if (last && withoutNumbers(last.text) === withoutNumbers(said)) return [...kept.slice(0, -1), { text: said, seconds: last.seconds }];
    return [...kept, { text: said, seconds: Number(seconds) || 0 }].slice(-WORK_LINES_KEPT);
  }

  /**
   * The colour codes a design names in its own words, each once, in the order it names them. A code stuck to a
   * longer word is not one. A six-letter word after a hash made only of the letters a to f would read as one.
   */
  function coloursNamed(text) {
    const found = [];
    for (const match of String(text || "").matchAll(/(?<![\w#])#[0-9a-f]{6}(?![0-9a-z])/gi)) {
      const hex = match[0].toLowerCase();
      if (isHex(hex) && !found.includes(hex)) found.push(hex);
    }
    return found.slice(0, 10);
  }

  /**
   * The build said back in one sentence, with the minutes to allow, from the five choices on the first screen.
   * The request is made from the same five, so a size or a method that was not the one meant is read before the
   * wait and not after it. The older method has frames of its own and looks at no sites, so it leaves the rest out.
   */
  function buildSummary(choices) {
    const chosen = choices && typeof choices === "object" ? choices : {};
    if (chosen.earlier) return { sentence: "One page, built the older way from a dealt theme and a list of sections.", minutes: buildMinutes(1, true) };
    const count = pageCount(chosen.pages);
    const size = count === 5 ? "Five pages" : count === 3 ? "Three pages" : "One page";
    const sentence = size + ", " + (chosen.different ? "a layout of its own" : "the classic layout") + (chosen.showpiece ? ", opened as a showpiece" : "") +
      ", designed " + (chosen.research ? "after reading real sites." : "without reading real sites.");
    return { sentence, minutes: buildMinutes(count, false) };
  }

  /**
   * The pages of a site of several pages, as its design named them, made safe to keep and to write files from.
   * A reply is from outside, so each file name is held to lower-case letters, digits and hyphens, no two are
   * alike, and the first is always the home page, index. A site asked for as one page has none, and so does
   * a design that named fewer than two.
   */
  function settlePages(pages, wanted, offered, mostPhotographs) {
    const count = pageCount(wanted);
    if (count === 1) return [];
    const plain = (value, most) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, most) : "");
    const canUse = offered instanceof Set ? offered : new Set(Array.isArray(offered) ? offered : []);
    const used = new Set();
    const settled = [];
    const taken = new Set();
    for (const entry of Array.isArray(pages) ? pages : []) {
      if (settled.length === count) break;
      if (!entry || typeof entry !== "object") continue;
      const title = plain(entry.title, 60);
      const holds = plain(entry.holds, 1500);
      // A page's photographs are held to the ones that were offered, six at most or twelve for a showpiece, and to ones no earlier page took.
      const own = [...new Set((Array.isArray(entry.photos) ? entry.photos : []).filter((name) => typeof name === "string" && canUse.has(name) && isStockPhoto(name) && !used.has(name)))].slice(0, Number(mostPhotographs) > 0 ? Number(mostPhotographs) : 6);
      if (!title || !holds) continue;
      let file = "index";
      if (settled.length) {
        const named = plain(entry.file, 80).toLowerCase().replace(/\.html?$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
        file = named && named !== "index" ? named : "page-" + (settled.length + 1);
        for (let copy = 2; taken.has(file); copy += 1) file = file.replace(/-\d+$/, "") + "-" + copy;
      }
      taken.add(file);
      for (const name of own) used.add(name);
      settled.push({ file, title, holds, moves: plain(entry.moves, 400), photos: own });
    }
    return settled.length >= 2 ? settled : [];
  }

  /**
   * What the first page of a site hands to the others: its stylesheet, its font links, and the parts it marked
   * as carried by every page. They are read from the page as it was written, before the tool has added
   * anything of its own to it.
   */
  function sharedParts(html) {
    const source = String(html || "");
    const css = (source.match(/<style[^>]*>[\s\S]*?<\/style>/gi) || []).map((block) => block.replace(/<\/?style[^>]*>/gi, "").trim()).filter(Boolean).join("\n\n").slice(0, 150000);
    const doc = new DOMParser().parseFromString(source, "text/html");
    sanitiseTree(doc.documentElement);
    const fonts = [...doc.querySelectorAll('link[rel="stylesheet"][href^="https://fonts.googleapis.com/"]')].map((link) => link.getAttribute("href")).slice(0, 8);
    // A marked part inside another marked part comes with it, so only the outermost are taken.
    const parts = [...doc.querySelectorAll("[data-shared]")].filter((part) => !part.parentElement || !part.parentElement.closest("[data-shared]"))
      .map((part) => part.outerHTML).filter((markup) => markup.length <= 40000).slice(0, 6);
    return { css, fonts, parts };
  }

  /** A later page with the site's stylesheet put in before its own, so that its own rules are the ones that win. */
  function joinSiteStyles(html, css) {
    const source = String(html || "");
    const sheet = "<style data-site>\n" + String(css || "").replace(/<\/style/gi, "") + "\n</style>\n";
    const head = /<\/head>/i.exec(source);
    const own = /<style\b/i.exec(source);
    const at = own && (!head || own.index < head.index) ? own.index : head ? head.index : -1;
    if (at >= 0) return source.slice(0, at) + sheet + source.slice(at);
    const opened = /<head\b[^>]*>/i.exec(source);
    return opened ? source.slice(0, opened.index + opened[0].length) + "\n" + sheet + source.slice(opened.index + opened[0].length) : sheet + source;
  }

  /**
   * Whether a later page of a site stops before it is finished. It is judged as written, before the site's
   * stylesheet is put in, because it does not use the first page's opening or sections and would fail by them.
   * So its own rules and its links are tested, and so is whether it says anything: a page that holds the
   * shared parts and almost nothing else is unfinished too.
   */
  function unfinishedLaterPage(html) {
    const judged = unfinishedPage(html);
    const doc = new DOMParser().parseFromString(String(html || ""), "text/html");
    for (const part of doc.querySelectorAll("[data-shared], style, script")) part.remove();
    // A page of pictures or a form can be finished in few words, so a page counts as thin only when it also holds
    // next to nothing else.
    const words = (doc.body ? doc.body.textContent : "").split(/\s+/).filter(Boolean).length;
    const things = doc.body ? doc.body.querySelectorAll("img, svg, form, table, section, article, figure").length : 0;
    const thin = words < 40 && things < 3;
    return { ...judged, thin, unfinished: judged.unfinished || thin };
  }

  let crcTable = null;

  /**
   * A zip file holding the given files as they are, not squeezed. A site of several pages is taken away as
   * one file, and pages are small, so storing them whole is enough and needs no library.
   * Each file is a name and its text. Gives the bytes of the zip.
   */
  function zipStore(files) {
    if (!crcTable) {
      crcTable = Array.from({ length: 256 }, (unused, index) => {
        let value = index;
        for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
        return value >>> 0;
      });
    }
    const encoder = new TextEncoder();
    const record = (length, write) => { const bytes = new Uint8Array(length); write(new DataView(bytes.buffer)); return bytes; };
    const local = [];
    const central = [];
    let offset = 0;
    for (const file of Array.isArray(files) ? files : []) {
      const name = encoder.encode(String(file.name));
      const data = encoder.encode(String(file.text));
      let crc = 0xffffffff;
      for (const byte of data) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
      crc = (crc ^ 0xffffffff) >>> 0;
      // The same fields open a file's own header and its line in the list at the end: names in UTF-8, stored
      // whole, dated the first day a zip can hold, because a page has no date of its own worth keeping.
      const fields = (view, at) => {
        view.setUint16(at, 20, true); view.setUint16(at + 2, 0x0800, true); view.setUint16(at + 4, 0, true);
        view.setUint16(at + 6, 0, true); view.setUint16(at + 8, 33, true); view.setUint32(at + 10, crc, true);
        view.setUint32(at + 14, data.length, true); view.setUint32(at + 18, data.length, true); view.setUint16(at + 22, name.length, true);
      };
      local.push(record(30, (view) => { view.setUint32(0, 0x04034b50, true); fields(view, 4); }), name, data);
      central.push(record(46, (view) => { view.setUint32(0, 0x02014b50, true); view.setUint16(4, 20, true); fields(view, 6); view.setUint32(42, offset, true); }), name);
      offset += 30 + name.length + data.length;
    }
    const listed = central.reduce((total, piece) => total + piece.length, 0);
    const count = central.length / 2;
    const end = record(22, (view) => {
      view.setUint32(0, 0x06054b50, true); view.setUint16(8, count, true); view.setUint16(10, count, true);
      view.setUint32(12, listed, true); view.setUint32(16, offset, true);
    });
    const whole = new Uint8Array(offset + listed + 22);
    let at = 0;
    for (const piece of [...local, ...central, end]) { whole.set(piece, at); at += piece.length; }
    return whole;
  }

  /**
   * The effort to try a build again at after a reply that held no text, or null when it should not be sent again.
   * The same request gives the same nothing, so it goes again only when there is thinking left to give up: before
   * any of the page is written, and not already at the least effort.
   */
  function leanerEffort(written, effort) {
    return !written && effort !== "low" ? "low" : null;
  }

  /**
   * Whether a page stops before it is finished, though its document is closed. A finished page uses what its
   * stylesheet styles, and its links point to parts that are there. A page that stops after its first part has
   * the whole stylesheet and little of the body, and no cut in the reply to show for it.
   * Gives the classes styled and never used, the links with no target, the share of classes unused, and the
   * verdict. Selectors are read with a pattern and not a parser, so a small stylesheet is not judged by its classes.
   */
  function unfinishedPage(html, line) {
    // How much of its stylesheet a page may leave unused before it counts as unfinished. A page written in one
    // reply uses nearly all of it. A body written to a stylesheet that was there first may leave more.
    const most = Number(line) > 0 && Number(line) < 1 ? Number(line) : 0.25;
    const source = String(html || "");
    const start = source.search(/<body[\s>]/i);
    const body = start < 0 ? "" : source.slice(start);
    // Only selectors are read. Comments, addresses and what is inside each rule are taken out first, because a
    // file name or a number with a point in it would otherwise be read as a class.
    const selectors = (source.match(/<style[^>]*>[\s\S]*?<\/style>/gi) || []).join("\n")
      .replace(/<\/?style[^>]*>/gi, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/url\([^)]*\)/gi, "").replace(/\{[^{}]*\}/g, " ");
    // The credits line is added by the tool after the build, so a page that styles it has not left it out.
    const styled = [...new Set((selectors.match(/\.-?[_a-zA-Z][\w-]*/g) || []).map((name) => name.slice(1)))].filter((name) => name !== "photo-credits");
    const attribute = (name) => [...body.matchAll(new RegExp("\\b" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)')", "gi"))].map((match) => match[1] || match[2] || "");
    const used = new Set(attribute("class").flatMap((value) => value.split(/\s+/)).filter(Boolean));
    const ids = new Set(attribute("id"));
    const unused = styled.filter((name) => !used.has(name));
    const dangling = [...new Set(attribute("href").filter((value) => value.length > 1 && value.startsWith("#")).map((value) => value.slice(1)))].filter((id) => !ids.has(id));
    const share = styled.length ? unused.length / styled.length : 0;
    return { unfinished: (styled.length >= 20 && share > most) || dangling.length >= 2, share, styled: styled.length, unused, dangling };
  }

  /**
   * The head of a page from the first of its two replies: the document up to and including its opening body
   * tag, or nothing when the reply cannot be built on. It can be built on only when its stylesheet and its head
   * are both closed and the stylesheet is more than a few lines, because a body written to half a stylesheet is
   * a broken page. Anything the reply wrote past the opening body tag is left out.
   */
  function headOf(reply) {
    const source = String(reply || "");
    const closed = /<style[^>]*>([\s\S]*)<\/style>[\s\S]*?<\/head>/i.exec(source);
    if (!closed || closed[1].trim().length < 1000) return "";
    const end = closed.index + closed[0].length;
    const opening = /<body\b[^>]*>/i.exec(source.slice(end));
    return opening ? source.slice(0, end + opening.index + opening[0].length) : source.slice(0, end) + "\n<body>";
  }

  /** A document up to and including its opening body tag, or nothing when it has none. */
  function upToBody(html) {
    const source = String(html || "");
    const opening = /<body\b[^>]*>/i.exec(source);
    return opening ? source.slice(0, opening.index + opening[0].length) : "";
  }

  /**
   * Whether a design is asked for a showpiece. Another design of the same description keeps the choice of the
   * one turned down, because the box is not on that screen and the owner could not have changed it.
   */
  function showpieceFor(refused, ticked) {
    const before = freeOf(refused);
    return before ? before.showpiece === true : ticked === true;
  }

  /**
   * Which arrangement a design is asked for: "different" when the owner ticked the box, and "classic" otherwise.
   * Another design of the same description keeps the arrangement of the one turned down, because the box is not
   * on that screen and the owner could not have changed it.
   */
  function arrangementFor(refused, ticked) {
    const before = freeOf(refused);
    if (before) return before.arrangement === "different" ? "different" : "classic";
    return ticked ? "different" : "classic";
  }

  // ---------------------------------------------------------------- research on real sites

  /**
   * An address research may open, or null. Only a public https site by name: never a bare number, a machine
   * on the owner's own network, or an address carrying a sign-in. What follows the path is dropped, so a
   * link that would do something when opened is opened as a plain page.
   */
  function publicAddress(value, base) {
    let url;
    try { url = new URL(String(value), base); } catch (error) { return null; }
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    // A name ending in a dot is the same machine as the name without it, so it is refused before the endings are looked at.
    if (host.endsWith(".") || !host.includes(".") || /^[\d.]+$/.test(host) || host.includes(":") || /\.(local|localhost|internal|lan|home|arpa|test|invalid|corp|box|localdomain|intranet|private)$/.test(host)) return null;
    // Services that turn a number written in a name into that machine: 192.168.1.1.nip.io is the router.
    // A list of names cannot be complete, since any name may point at a private machine.
    if (/(^|\.)(nip\.io|sslip\.io|xip\.io|localtest\.me|lvh\.me|traefik\.me|vcap\.me|localhost\.direct)$/.test(host)) return null;
    return { url: url.origin + url.pathname, host };
  }

  /**
   * Whether two host names are one site: the same name, with or without www. A part of a site is not
   * the site. google.com can send a visitor on to mail.google.com, which is somebody's letters.
   */
  function sameSite(first, second) {
    const plain = (host) => String(host || "").toLowerCase().replace(/^www\./, "");
    const a = plain(first);
    return Boolean(a) && a === plain(second);
  }

  /**
   * The address a page reader says the tab is really showing, or null when it gives none or gives one research
   * may not read. A site can send a visitor on to another address, so the address asked for is not proof of
   * the page that was read.
   */
  function shownAddress(pageText) {
    const line = /^URL:\s*(\S+)\s*$/m.exec(String(pageText || "").slice(0, 2000));
    return line ? publicAddress(line[1]) : null;
  }

  /**
   * The result links on a search page, as the page reader's tree gives them: each address once, with the
   * title it was shown under. A search page often wraps a result in a link of its own with the real address
   * inside, and that is unwrapped. The search page's own links are left out.
   */
  function resultLinks(tree, searchUrl, most) {
    let engine;
    try { engine = new URL(searchUrl); } catch (error) { return []; }
    const own = engine.hostname.split(".").slice(-2).join(".");
    const seen = new Set();
    const found = [];
    const ownHost = (host) => host === own || host.endsWith("." + own);
    // A line of the tree is: link "title" [ref_N] href="address". The title is the site's own words and may
    // hold anything, a made-up address among it. So the title is read up to the LAST such marker on the line,
    // and the address taken is the one the page reader itself wrote after it.
    for (const match of String(tree || "").matchAll(/^\s*link "(.*)" \[ref_\d+\] href="([^"\s]*)"/gm)) {
      let target = match[2];
      try {
        const outer = new URL(target, engine);
        // Only the search page's own wrapping links are unwrapped. An address inside some other site's link is that site's business.
        const wrapped = ownHost(outer.hostname.toLowerCase()) ? (outer.searchParams.get("uddg") || outer.searchParams.get("url")) : "";
        if (wrapped && /^https?:\/\//i.test(wrapped)) target = wrapped;
      } catch (error) { continue; }
      const address = publicAddress(target, engine);
      if (!address || ownHost(address.host) || seen.has(address.url)) continue;
      seen.add(address.url);
      found.push({ ...address, title: match[1].replace(/\s+/g, " ").trim().slice(0, 120) || address.host });
      if (found.length >= (most || 8)) break;
    }
    return found;
  }

  /**
   * The searches a reply wrote, held to a few short plain lines. A search goes to a search engine, so one that
   * carries the client's own name is dropped: `withheld` is that name, where the description gave one.
   */
  function settleSearches(reply, withheld) {
    const said = reply && Array.isArray(reply.searches) ? reply.searches : [];
    const name = typeof withheld === "string" ? withheld.replace(/\s+/g, " ").trim().toLowerCase() : "";
    return [...new Set(said.filter((search) => typeof search === "string").map((search) => search.replace(/\s+/g, " ").trim().slice(0, 120)).filter(Boolean))]
      .filter((search) => name.length < 3 || !search.toLowerCase().includes(name)).slice(0, 3);
  }

  /** The results a reply chose to open. It names them by number, so only an address the search page gave can be opened. */
  function settlePicks(reply, results, most) {
    const listed = Array.isArray(results) ? results : [];
    const said = reply && Array.isArray(reply.open) ? reply.open : [];
    const chosen = [...new Set(said.map((number) => Number(number)).filter((number) => Number.isInteger(number) && number >= 1 && number <= listed.length))];
    return chosen.slice(0, most || 4).map((number) => listed[number - 1]);
  }

  /**
   * What research found, made safe to keep and to pass on. Each note is a model's words about a page from
   * the web, so it is held to one plain paragraph of a set length, and each address is checked again.
   */
  function settleResearch(research) {
    const held = research && typeof research === "object" ? research : {};
    const line = (value, most) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, most) : "");
    const sources = (Array.isArray(held.sources) ? held.sources : []).map((source) => {
      const address = publicAddress(source && source.url);
      // Long enough for a note of the length that is asked for, so none is cut off part-way through a sentence.
      const note = line(source && source.note, 1600);
      // The width of the window the site was pictured in. It says whether the note describes a phone's layout or a wide screen's.
      // A site that was read and never pictured has no width: its note was written from words alone.
      const seen = Number(source && source.seen) > 0 ? Math.min(4, Math.floor(Number(source.seen))) : 0;
      const width = seen && Number(source.width) > 0 ? Math.min(8000, Math.floor(Number(source.width))) : 0;
      return address && note ? { ...address, title: line(source.title, 120), note, seen, width } : null;
    }).filter(Boolean).slice(0, 4);
    return { sources, searches: settleSearches(held), skipped: line(held.skipped, 240) };
  }

  const HOLD_SHEET_ID = "sn-hold";

  /**
   * Marks a page that was written whole as being edited, and holds it still there, so that what is selected
   * stays where it is. Preview and a saved file take the mark off, and the page moves as it was written to.
   */
  function holdForEditing(doc) {
    if (!doc || !doc.documentElement || !doc.head) return;
    doc.documentElement.setAttribute(EDIT_MODE, "edit");
    if (doc.getElementById(HOLD_SHEET_ID)) return;
    const sheet = doc.createElement("style");
    sheet.setAttribute("id", HOLD_SHEET_ID);
    sheet.textContent = EDITING + " *, " + EDITING + " *::before, " + EDITING + " *::after { animation: none !important; transition: none !important; }";
    doc.head.append(sheet);
  }

  /**
   * Ties a page's scroll animations to the scroll again where its own stylesheet cut them loose.
   * A page can give a timeline once, to everything inside a scene, and then name each animation with the
   * animation shorthand in a later rule. The shorthand sets the timeline back to auto, so the animation runs on
   * the clock with no duration and jumps to its end, and the scene never plays.
   * Each rule that did this is given its timeline again, in a rule added after the page's own. Nothing the page
   * wrote is rewritten. A rule that cannot be tied without a risk of changing something that worked is counted
   * and left alone. Gives whether it could look, how many rules it tied and how many it left.
   */
  function tieScrollMotion(doc, canRead = typeof CSS !== "undefined" && CSS.supports("animation-timeline", "--a")) {
    const sheets = doc && doc.querySelectorAll ? siteSheets(doc) : [];
    if (!sheets.some((sheet) => /animation-(?:timeline|range)/i.test(sheet.textContent))) return { checked: true, tied: 0, loose: 0 };
    // A browser that does not read timelines drops them as it parses, and would find nothing to mend.
    if (!canRead || typeof CSSStyleSheet !== "function" || !CSSStyleSheet.prototype.replaceSync) return { checked: false, tied: 0, loose: 0 };

    // Only plain rules, and those inside @media and @supports, can be given a rule of their own afterwards that
    // holds under the same conditions. A rule in a layer, a container or another rule is read and never mended.
    const rules = [];
    const walk = (list, around, plain) => {
      for (const rule of list) {
        if (rule instanceof CSSStyleRule) {
          rules.push({ rule, around, plain });
          if (rule.cssRules && rule.cssRules.length) walk(rule.cssRules, around, false);
        } else if (rule instanceof CSSMediaRule || rule instanceof CSSSupportsRule) {
          walk(rule.cssRules, [...around, (rule instanceof CSSMediaRule ? "@media " : "@supports ") + rule.conditionText], plain);
        } else if (rule.cssRules) walk(rule.cssRules, around, false);
      }
    };
    for (const sheet of sheets) {
      const parsed = new CSSStyleSheet();
      try { parsed.replaceSync(sheet.textContent); } catch (error) { continue; }
      walk(parsed.cssRules, [], true);
    }

    const said = (entry, name) => entry.rule.style.getPropertyValue(name).trim();
    const weighty = (entry, name) => entry.rule.style.getPropertyPriority(name) === "important";
    const listed = (text) => text.split(",").map((part) => part.trim()).filter(Boolean);
    const timeline = (entry) => { const parts = listed(said(entry, "animation-timeline")); return parts.some((part) => part !== "auto") ? parts.join(", ") : ""; };
    const names = (entry) => listed(said(entry, "animation-name")).filter((part) => part !== "none");
    const timed = (entry) => listed(said(entry, "animation-duration")).some((part) => parseFloat(part) > 0);
    const borrowed = (entry) => /animation[^;]*var\(/i.test(entry.rule.style.cssText);
    // A pseudo-element cannot be asked for, so its rule is matched through the element it belongs to.
    const reach = (entry) => {
      const selector = entry.rule.selectorText.replace(/::?(?:before|after|marker|first-line|first-letter|placeholder|backdrop|selection)\b/gi, "");
      try { return selector.trim() ? [...doc.querySelectorAll(selector)] : []; } catch (error) { return []; }
    };
    for (const entry of rules) entry.reaches = reach(entry);

    // A scope gives a timeline and names no animation: it is meant for whatever is animated beneath it.
    const scopes = rules.filter((entry) => timeline(entry) && !names(entry).length).map((entry) => ({ ...entry, value: timeline(entry), under: new Set(entry.reaches) }));
    const firm = scopes.filter((scope) => weighty(scope, "animation-timeline"));
    const open = scopes.filter((scope) => scope.plain && !weighty(scope, "animation-timeline"));
    // Text that goes back into the page is the browser's own writing of what the page said. A backslash or an
    // angle bracket in it would not survive the cleaning a page gets on its way out, so such a rule is left.
    const writable = (text) => !/[\\<]/.test(text);

    const added = [];
    let loose = 0;
    rules.forEach((entry, index) => {
      // The shorthand leaves "auto" written in the rule. A rule that names its animation the long way does not.
      if (!names(entry).length || !listed(said(entry, "animation-timeline")).length || timeline(entry) || timed(entry) || borrowed(entry)) return;
      if (!entry.reaches.length) return;
      // A scope marked important was never overridden, so nothing beneath it was lost.
      if (firm.some((scope) => entry.reaches.every((element) => scope.under.has(element)))) return;
      const over = entry.reaches.map((element) => open.filter((scope) => scope.under.has(element)));
      const values = new Set(over.flat().map((scope) => scope.value));
      const ranged = said(entry, "animation-range-start") !== "" && said(entry, "animation-range-start") !== "normal";
      if (!values.size) { if (ranged) loose += 1; return; }
      // Already mended: a later rule with the same selector that only gives a timeline.
      if (rules.some((other, place) => place > index && other.rule.selectorText === entry.rule.selectorText && timeline(other) && !names(other).length)) return;
      // The added rule comes last, so it would also outrank any other animation on the same parts. It is safe
      // only where every part sits under one scope and nothing else animates those parts in a way of its own.
      const rivals = rules.some((other) => other !== entry && (borrowed(other) || (names(other).length && (timed(other) || timeline(other)))) &&
        other.reaches.some((element) => entry.reaches.includes(element)));
      const whole = over.every((found) => found.length > 0) && values.size === 1;
      const scope = over.flat()[0];
      const conditions = [...new Set([...entry.around, ...scope.around])];
      if (!whole || rivals || !entry.plain || weighty(entry, "animation-name") || weighty(entry, "animation-timeline") ||
        ![entry.rule.selectorText, scope.value, ...conditions].every(writable)) { loose += 1; return; }
      added.push(conditions.map((condition) => condition + "{").join("") + entry.rule.selectorText + "{animation-timeline:" + scope.value + "}" + "}".repeat(conditions.length));
    });
    if (added.length) {
      const last = sheets[sheets.length - 1];
      last.textContent = last.textContent + "\n" + added.join("\n") + "\n";
    }
    return { checked: true, tied: added.length, loose };
  }

  // The window sizes a built page is measured at: a phone, a tablet upright and on its side, two laptops and a desktop.
  // Each has a height as well as a width, because a part placed by the height of the window lands in a different place at each.
  const MEASURE_SIZES = [[390, 844], [768, 1024], [1024, 768], [1280, 800], [1440, 900], [1920, 1080]];
  // The rules the measuring frame adds to its copy of a page. The page is held still whatever it is, every part
  // answers the pointer so that the browser can be asked which of two parts is on top, and no scrollbar narrows the window.
  const MEASURE_MOST_LINES = 5000;
  // A built page writes window heights against --sn-vh. Here one unit is one hundredth of the frame's height, at every size.
  const MEASURE_RULES = "*,*::before,*::after{animation:none!important;transition:none!important;pointer-events:auto!important}html{scrollbar-width:none!important}:root{--sn-vh:1vh}";

  /**
   * The parts of a laid-out page that sit on top of each other at the size it is drawn at.
   * Four kinds are found. "box": a solid part placed out of the flow, such as a badge, is on top of part of some
   * words or a control. "hidden": it is on top of the whole of them. "meet": the words are written over a solid
   * part of about their own size. "words": two runs of words share a place.
   * A drawing, a gradient, a faint or blurred part and a part behind the page are mostly see-through, and their boxes
   * say little about where their ink is, so they are not measured. Nothing on the page is changed.
   * Gives null where the page is not laid out or the browser cannot be asked.
   */
  function findOverlaps(doc, deadline = Infinity) {
    const win = doc && doc.defaultView;
    if (!win || !doc.body || typeof doc.body.checkVisibility !== "function" || typeof doc.elementsFromPoint !== "function") return null;
    const styles = new Map();
    const style = (element) => { if (!styles.has(element)) styles.set(element, win.getComputedStyle(element)); return styles.get(element); };
    const visible = (element) => element.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
    const area = (box) => Math.max(0, box.right - box.left) * Math.max(0, box.bottom - box.top);
    const across = (first, second) => Math.max(0, Math.min(first.right, second.right) - Math.max(first.left, second.left));
    const down = (first, second) => Math.max(0, Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top));
    // How much of a colour hides what is under it, from 0 to 1, in either spelling a browser gives a colour back in.
    const alpha = (colour) => {
      const slash = /\/\s*([\d.]+)(%?)\s*\)$/.exec(colour);
      if (slash) return Number(slash[1]) / (slash[2] ? 100 : 1);
      const parts = /^rgba\((.+)\)$/.exec(colour);
      return parts ? Number(parts[1].split(",")[3]) : colour === "transparent" ? 0 : 1;
    };
    const clips = (given) => given.overflowX !== "visible" || given.overflowY !== "visible" || given.clip !== "auto" || given.clipPath !== "none";
    const holdsFixed = (given) => given.transform !== "none" || given.filter !== "none" || given.perspective !== "none" || /paint|layout|strict|content/.test(given.contain);
    // What a visitor can see of a box, in the page's own measure. A placed part is cut only by the ancestors its
    // place is measured from, so a clipping wrapper that sits between it and that ancestor does not cut it.
    const seen = (rect, element, cutsItself) => {
      let box = { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom };
      const cut = (edge) => { box = { left: Math.max(box.left, edge.left), top: Math.max(box.top, edge.top), right: Math.min(box.right, edge.right), bottom: Math.min(box.bottom, edge.bottom) }; };
      if (cutsItself && clips(style(element))) cut(element.getBoundingClientRect());
      for (let subject = element; ;) {
        const place = style(subject).position;
        let up = subject.parentElement;
        if (place === "fixed") while (up && up !== doc.body && !holdsFixed(style(up))) up = up.parentElement;
        else if (place === "absolute") while (up && up !== doc.body && style(up).position === "static" && !holdsFixed(style(up))) up = up.parentElement;
        if (!up || up === doc.body || up === doc.documentElement) break;
        if (clips(style(up))) cut(up.getBoundingClientRect());
        subject = up;
      }
      if (box.right - box.left < 2 || box.bottom - box.top < 2) return null;
      return { left: box.left, top: box.top + win.scrollY, right: box.right, bottom: box.bottom + win.scrollY };
    };
    // How a part sits in the picture: whether it shows through, is behind the page, or is inside a placed part.
    const sits = new Map();
    const sitting = (element) => {
      if (sits.has(element)) return sits.get(element);
      let opacity = 1, blurred = false, behind = false, placed = false;
      for (let up = element; up && up !== doc.documentElement; up = up.parentElement) {
        const given = style(up);
        opacity *= parseFloat(given.opacity);
        if (/blur\(/.test(given.filter)) blurred = true;
        if (parseInt(given.zIndex, 10) < 0) behind = true;
        if (given.position === "absolute" || given.position === "fixed") placed = true;
      }
      const answer = { clear: opacity < 0.5 || blurred, behind, placed };
      sits.set(element, answer);
      return answer;
    };

    // Words: each line of each run of text. The ink of a line sits in the middle of its box, so the top and bottom
    // sevenths are left off, and a mark that only touches the edge of a line is not a collision.
    const items = [];
    const walker = doc.createTreeWalker(doc.body, 4);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const owner = node.parentElement;
      if (!node.nodeValue.trim() || !owner || ["STYLE", "SCRIPT", "TITLE", "OPTION"].includes(owner.tagName.toUpperCase()) || !visible(owner)) continue;
      if (sitting(owner).clear || alpha(style(owner).color) < 0.5) continue;
      const range = doc.createRange();
      range.selectNodeContents(node);
      for (const rect of range.getClientRects()) {
        const box = rect.width > 2 && rect.height > 2 ? seen(rect, owner, true) : null;
        if (!box) continue;
        const trim = (box.bottom - box.top) * 0.15;
        items.push({ box: { ...box, top: box.top + trim, bottom: box.bottom - trim }, line: box.bottom - box.top, owner, node, control: false });
      }
    }
    // Controls: what a visitor presses or types in, at the full box.
    for (const element of doc.body.querySelectorAll("a[href], button, input:not([type=hidden]), select, textarea")) {
      if (!visible(element) || sitting(element).clear) continue;
      const rect = element.getBoundingClientRect();
      const box = rect.width > 2 && rect.height > 2 ? seen(rect, element, false) : null;
      if (box) items.push({ box, line: 0, owner: element, node: null, control: true });
    }
    // Placed boxes: taken out of the flow, and solid enough to hide what they land on. A photograph counts when
    // it or a wrapper round it is placed, at its own box.
    const solid = (element) => {
      const given = style(element);
      const made = (pseudo) => /^(?:"[^"]+"|counter)/.test(win.getComputedStyle(element, pseudo).content);
      const worded = made("::before") || made("::after") || [...element.childNodes].some((node) => node.nodeType === 3 && node.nodeValue.trim());
      return alpha(given.backgroundColor) >= 0.5 || /url\(/.test(given.backgroundImage) || (worded && alpha(given.color) >= 0.5);
    };
    const boxes = [];
    for (const element of doc.body.querySelectorAll("*")) {
      const picture = ["IMG", "CANVAS", "VIDEO"].includes(element.tagName.toUpperCase());
      const sit = sitting(element);
      if (!sit.placed || sit.clear || sit.behind) continue;
      if (!picture && !(["absolute", "fixed"].includes(style(element).position) && solid(element))) continue;
      if (!visible(element)) continue;
      const rect = element.getBoundingClientRect();
      if (Math.min(rect.width, rect.height) < 4) continue;
      const box = seen(rect, element, false);
      if (box) boxes.push({ box, owner: element });
    }

    // How two parts lie at the middle of the place they share: which is painted on top, and whether something solid
    // lies between them. A card in front of a plate hides the plate from the words written on the card, so the
    // plate and those words never meet, whatever their boxes say.
    const opaque = (element) => {
      const given = style(element);
      return alpha(given.backgroundColor) >= 0.5 || given.backgroundImage !== "none" || ["IMG", "CANVAS", "VIDEO"].includes(element.tagName.toUpperCase());
    };
    const lie = (first, second, one, other) => {
      // Only the part of the shared place inside the window is looked at. Where none of it is, a visitor never sees
      // the two meet, and the browser could not say which is on top, so the pair is passed over.
      const left = Math.max(one.left, other.left, 0), right = Math.min(one.right, other.right, doc.documentElement.clientWidth);
      if (right - left < 1) return { skip: true };
      const x = (left + right) / 2;
      const y = (Math.max(one.top, other.top) + Math.min(one.bottom, other.bottom)) / 2;
      win.scrollTo({ top: Math.max(0, y - win.innerHeight / 2), behavior: "instant" });
      const shown = y - win.scrollY;
      const stack = shown >= 0 && shown < win.innerHeight ? doc.elementsFromPoint(x, shown) : [];
      win.scrollTo({ top: 0, behavior: "instant" });
      if (!stack.length) return { skip: true };
      const inFirst = (element) => element === first || first.contains(element);
      const firstAt = stack.findIndex(inFirst);
      const inSecond = (element) => (element === second || second.contains(element)) && !inFirst(element);
      const secondAt = stack.findIndex(inSecond);
      // Where the browser cannot place one of them, the first is taken to be on top, so the pair is still told.
      if (firstAt < 0 || secondAt < 0) return { firstOnTop: secondAt < 0 || firstAt >= 0, between: false };
      return { firstOnTop: firstAt < secondAt, between: stack.slice(Math.min(firstAt, secondAt) + 1, Math.max(firstAt, secondAt)).some((element) => !inFirst(element) && !inSecond(element) && opaque(element)) };
    };
    const words = (node) => node.textContent.trim().replace(/\s+/g, " ");
    const short = (text) => (text.length > 28 ? text.slice(0, 27).trimEnd() + "…" : text);
    const numbered = (element) => {
      let part = element;
      while (part && part !== doc.body && !part.hasAttribute("data-sn")) part = part.parentElement;
      return part && part !== doc.body ? part.getAttribute("data-sn") : "";
    };
    // The part a run of words is told by: the control it is in, or the whole run where the words sit in an inline
    // part of it, so that the half of a word that ran over is named by the word.
    const toldBy = (item) => {
      const control = item.owner.closest("a[href], button");
      let part = control || item.owner;
      if (!control) while (part.parentElement && part !== doc.body && style(part).display.startsWith("inline")) part = part.parentElement;
      const whole = words(part);
      return { id: numbered(part), words: short(whole.length <= 60 || !item.node ? whole : words(item.node)) };
    };
    // One collision is told once. A badge with words of its own that lands on other words is both a box on words
    // and words on words, and the pair is kept under whichever kind found it first.
    const found = [];
    const once = new Set();
    const note = (kind, over, under) => {
      const first = over.id || over.words, second = under.id || under.words;
      if (once.has(first + "|" + second) || once.has(second + "|" + first) || (over.id && over.id === under.id)) return;
      once.add(first + "|" + second);
      found.push({ kind, over: over.id, under: under.id, overWords: over.words, underWords: under.words, ...(over.picture ? { overPicture: true } : {}) });
    };
    for (const box of boxes) for (const item of items) {
      const both = across(box.box, item.box) * down(box.box, item.box);
      if (both < 16) continue;
      // A box's own words are written on it. A box placed inside a control is part of that control.
      if (box.owner === item.owner || box.owner.contains(item.owner) || (item.control && item.owner.contains(box.owner))) continue;
      const much = both >= 0.2 * Math.min(area(box.box), area(item.box));
      // A box over the end of a long line covers little of the line and still hides words.
      const along = !item.control && across(box.box, item.box) >= 0.6 * item.line && down(box.box, item.box) >= 0.5 * (item.box.bottom - item.box.top);
      if (!much && !along) continue;
      const lying = lie(box.owner, item.owner, box.box, item.box);
      if (lying.skip || lying.between) continue;
      // Words written on a part much taller than their line stand on a ground, such as a panel or a photograph, and
      // may run over its edge. Words written over a part of their own size, such as a badge, collide with it.
      const height = item.line || item.box.bottom - item.box.top;
      if (!lying.firstOnTop && Math.min(box.box.right - box.box.left, box.box.bottom - box.box.top) >= 2 * height) continue;
      const whole = both >= 0.98 * area(item.box) && area(box.box) >= 3 * area(item.box);
      const over = { id: numbered(box.owner), words: short(words(box.owner)), picture: box.owner.tagName.toUpperCase() === "IMG" };
      note(!lying.firstOnTop ? "meet" : whole ? "hidden" : "box", over, toldBy(item));
    }
    const lines = items.filter((item) => !item.control);
    // Every line is tried against every other. Past this many the page is too large to measure without holding up
    // the tool, and it is answered as not measured.
    if (lines.length > MEASURE_MOST_LINES) return null;
    for (let first = 0; first < lines.length; first += 1) {
      // Every line against every other is the slow part, so the time allowed is checked here and not only between sizes.
      if (Date.now() > deadline) return null;
      for (let second = first + 1; second < lines.length; second += 1) {
        const one = lines[first], other = lines[second];
        const both = across(one.box, other.box) * down(one.box, other.box);
        if (both < 16 || both < 0.3 * Math.min(area(one.box), area(other.box))) continue;
        if (one.owner === other.owner || one.owner.contains(other.owner) || other.owner.contains(one.owner)) continue;
        // Words under a card that hides them do not meet the words on the card.
        const met = lie(one.owner, other.owner, one.box, other.box);
        if (met.skip || met.between) continue;
        note("words", toldBy(one), toldBy(other));
      }
    }
    return found;
  }

  /**
   * Draws a page in a frame of its own at each window size in turn, and gives the parts that sit on top of each
   * other at any of them, each with the sizes it was found at.
   * The frame has the same sandbox as every frame a site is shown in, so nothing in the page can run. It is out of
   * sight and out of reach, and it is taken away again however the measuring ends.
   * `checked` is false when the page could not be drawn or measured inside the time allowed: a check that did
   * not run says so. `late` is true when a typeface had not arrived, so words were measured in a stand-in face.
   */
  async function measureOverlaps(html, sizes = MEASURE_SIZES, limit = 8000) {
    const unchecked = { checked: false, late: false, found: [] };
    if (typeof document === "undefined" || !document.body || typeof html !== "string" || !html.trim() || !sizes.length) return unchecked;
    const wait = (milliseconds) => new Promise((later) => setTimeout(later, milliseconds));
    const started = Date.now();
    const frame = document.createElement("iframe");
    for (const [name, value] of [["sandbox", "allow-same-origin"], ["tabindex", "-1"], ["aria-hidden", "true"], ["inert", ""], ["title", ""]]) frame.setAttribute(name, value);
    frame.style.cssText = "position:fixed;left:0;top:0;border:0;opacity:0;pointer-events:none;width:" + sizes[0][0] + "px;height:" + sizes[0][1] + "px";
    try {
      const loaded = new Promise((ready) => frame.addEventListener("load", () => ready(true), { once: true }));
      frame.srcdoc = html;
      document.body.append(frame);
      if (!(await Promise.race([loaded, wait(limit).then(() => false)]))) return unchecked;
      const doc = frame.contentDocument;
      if (!doc || !doc.head || !doc.body) return unchecked;
      const rules = doc.createElement("style");
      rules.textContent = MEASURE_RULES;
      doc.head.append(rules);
      let late = false;
      const joined = new Map();
      for (const [width, height] of sizes) {
        frame.style.width = width + "px";
        frame.style.height = height + "px";
        // A typeface can be asked for first at this size. Laying the page out asks for it, and then it is waited for.
        // Once one has failed to arrive it is not waited for again, or a slow face would use up all the time allowed.
        void doc.documentElement.offsetHeight;
        if (!late && doc.fonts && !(await Promise.race([doc.fonts.ready.then(() => true), wait(2500).then(() => false)]))) late = true;
        if (Date.now() - started > limit) return unchecked;
        const found = findOverlaps(doc, started + limit);
        if (!found) return unchecked;
        for (const finding of found) {
          // One pair is one finding, whichever way round and by whichever kind it was found at another size.
          const key = [finding.over || finding.overWords, finding.under || finding.underWords].sort().join("|");
          if (!joined.has(key)) joined.set(key, { ...finding, sizes: [] });
          joined.get(key).sizes.push([width, height]);
        }
      }
      return { checked: true, late, found: [...joined.values()] };
    } catch (error) {
      return unchecked;
    } finally {
      frame.remove();
    }
  }

  /** The stylesheet every built page starts with: the theme's rules or the kit's, then the motion kit. */
  function pageStyles(theme, plan) {
    const kit = kitOf(plan);
    if (kit) return window.SiteNotesKit.styles(kit) + "\n" + MOTION_KIT;
    return themeStyles(theme) + "\n" + MOTION_KIT;
  }

  /** The head of a built page. The tool writes it, so the fonts and the tokens are the theme's own, or the kit's for a kit plan. */
  function pageHead(theme, title, summary, plan) {
    const escape = (text) => String(text || "").replace(/[&<>"]/g, (mark) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[mark]));
    const kit = kitOf(plan);
    return '<!doctype html>\n<html lang="en" ' + EDIT_MODE + '="edit">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      "<title>" + escape(title) + "</title>\n" +
      (summary ? '<meta name="description" content="' + escape(summary) + '">\n' : "") +
      '<link rel="stylesheet" href="' + escape(kit ? window.SiteNotesKit.typeLink(kit.typeSet) : theme.fonts) + '">\n<style>\n' + pageStyles(theme, plan) + "\n</style>\n</head>";
  }

  function orientation(photo) {
    const ratio = photo.width / photo.height;
    return ratio > 1.18 ? "landscape" : ratio < 0.85 ? "portrait" : "square";
  }

  /** The app's photographs in a fresh order, the ones recent sites used last, as a plan request lists them. */
  function photoLibrary(recentFiles, random) {
    const used = new Set(recentFiles || []);
    const shuffled = STOCK_PHOTOS.map((photo) => ({ photo, order: random() + (used.has(photo.file) ? 1 : 0) })).sort((first, second) => first.order - second.order);
    return shuffled.map(({ photo }) => ({
      file: photo.file, width: photo.width, height: photo.height, shape: orientation(photo),
      shows: photo.subject, tone: photo.tone, recent: used.has(photo.file),
    }));
  }

  const LICENCE_LINKS = {
    "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
    "Public domain": "https://creativecommons.org/publicdomain/mark/1.0/",
    "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
    "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  };

  /** The app's own photographs a page uses, wherever it names them: a picture, a style or a stylesheet. */
  function usedPhotos(doc) {
    const named = [
      ...[...doc.querySelectorAll("img[src]")].map((image) => image.getAttribute("src")),
      ...[...doc.querySelectorAll("[style]")].map((element) => element.getAttribute("style")),
      ...siteSheets(doc).map((sheet) => sheet.textContent),
    ].join("\n");
    const found = new Set(named.match(/stock\/[a-z0-9-]+\.jpg/g) || []);
    return STOCK_PHOTOS.filter((photo) => found.has(photo.file));
  }

  /**
   * Writes the line that credits the app's photographs, at the foot of the page. Most of
   * them are shared on condition that the title, the author, the licence and any change
   * are stated, so the tool writes the line itself from what the page uses and takes it
   * away when no such photograph is left. Returns how many photographs it credits.
   */
  function writeCredits(doc) {
    if (!doc.body) return 0;
    const lines = [...doc.querySelectorAll("[data-credits]")];
    // A picture made for the library has no author to name and no licence to state, so only the photographs that carry a licence are credited.
    const photos = usedPhotos(doc).filter((photo) => photo.licence);
    for (const extra of lines.slice(photos.length ? 1 : 0)) extra.remove();
    if (!photos.length) return 0;
    let line = lines[0];
    if (!line) {
      line = doc.createElement("p");
      line.setAttribute("class", "photo-credits");
      line.setAttribute("data-credits", "");
      const footers = doc.body.querySelectorAll("footer");
      const footer = footers[footers.length - 1];
      (footer ? footer.querySelector(".container") || footer : doc.body).append(line);
    }
    line.textContent = "Photographs, each cropped and toned to fit this page: ";
    photos.forEach((photo, index) => {
      const title = doc.createElement("a");
      title.setAttribute("href", photo.source);
      title.textContent = photo.title;
      const licence = doc.createElement("a");
      licence.setAttribute("href", LICENCE_LINKS[photo.licence] || photo.source);
      licence.textContent = photo.licence;
      line.append(index ? "; " : "", title, " by " + photo.author + ", ", licence);
    });
    line.append(".");
    return photos.length;
  }

  // ---------------------------------------------------------------- icons

  // The line icons a built page can carry. They were drawn for this tool on a 24 by 24
  // grid, each as a few strokes, and belong to nobody else. A page asks for one by name
  // (data-icon="phone") and the tool writes the drawing into the page's stylesheet, so
  // the page never draws an icon of its own.
  const ICON_SHAPES = {
    phone: "<path d='M5.5 3.5h3.6l1.9 4.8-2.4 1.6a11.5 11.5 0 0 0 5.5 5.5l1.6-2.4 4.8 1.9v3.6a2 2 0 0 1-2 2A15.5 15.5 0 0 1 3.5 5.5a2 2 0 0 1 2-2z'/>",
    mail: "<rect x='3' y='5' width='18' height='14' rx='2'/><path d='M3.5 7.5 12 13.5l8.5-6'/>",
    "map-pin": "<path d='M12 21.5s-7-6.3-7-11.5a7 7 0 0 1 14 0c0 5.2-7 11.5-7 11.5z'/><circle cx='12' cy='10' r='2.5'/>",
    clock: "<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3.5 2'/>",
    calendar: "<rect x='3' y='5' width='18' height='16' rx='2'/><path d='M3 10h18M8 3v4M16 3v4'/>",
    check: "<path d='M5 12.5l5 5 9-10.5'/>",
    plus: "<path d='M12 5v14M5 12h14'/>",
    minus: "<path d='M5 12h14'/>",
    search: "<circle cx='11' cy='11' r='7'/><path d='M16.5 16.5 21 21'/>",
    user: "<circle cx='12' cy='8' r='4'/><path d='M4 21a8 8 0 0 1 16 0'/>",
    users: "<circle cx='9' cy='8' r='3.5'/><path d='M2.5 20.5a6.5 6.5 0 0 1 13 0M16 4.7a3.5 3.5 0 0 1 0 6.6M18 14.3a6.5 6.5 0 0 1 3.5 6.2'/>",
    star: "<path d='M12 3l2.8 5.9 6.2.8-4.5 4.4 1.1 6.4-5.6-3.1-5.6 3.1 1.1-6.4L3 9.7l6.2-.8z'/>",
    heart: "<path d='M12 20.5S3.5 15.5 3.5 9.2A4.7 4.7 0 0 1 12 6.6a4.7 4.7 0 0 1 8.5 2.6c0 6.3-8.5 11.3-8.5 11.3z'/>",
    home: "<path d='M3.5 11 12 3.5l8.5 7.5M5.5 9.5v11h13v-11M10 20.5v-6h4v6'/>",
    wrench: "<path d='M15.5 3.5a5 5 0 0 0-4.7 6.7l-7.2 7.2a2.1 2.1 0 0 0 3 3l7.2-7.2a5 5 0 0 0 6.7-4.7l-3 3-3-1-1-3z'/>",
    hammer: "<rect x='4.5' y='4' width='15' height='6.5' rx='1.5'/><path d='M12 10.5V21'/>",
    droplet: "<path d='M12 3.5s6.5 6.6 6.5 11a6.5 6.5 0 0 1-13 0c0-4.4 6.5-11 6.5-11z'/>",
    flame: "<path d='M12 3c1 3.5 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2 1-3.5 2-4.5.3 1.6 1.2 2.6 2.2 2.8C10 9 10.5 5.5 12 3z'/>",
    bolt: "<path d='M13 2.5 5 13.5h6l-1 8 9-11.5h-6z'/>",
    shield: "<path d='M12 3 4.5 6v6c0 4.6 3.2 7.6 7.5 9 4.3-1.4 7.5-4.4 7.5-9V6z'/><path d='M9 12l2.2 2.2 4-4.4'/>",
    lock: "<rect x='5' y='11' width='14' height='10' rx='2'/><path d='M8 11V8a4 4 0 0 1 8 0v3'/>",
    key: "<circle cx='8' cy='15.5' r='4.5'/><path d='M11.3 12.2 20 3.5M16.5 7l3 3M13.8 9.7l2.4 2.4'/>",
    card: "<rect x='2.5' y='5.5' width='19' height='13' rx='2'/><path d='M2.5 10h19M6 15h4'/>",
    bag: "<path d='M5 8h14l-1 12.5H6zM9 8V7a3 3 0 0 1 6 0v1'/>",
    cart: "<path d='M3 4h2.5l2.3 11h10.4l2-8H6.4'/><circle cx='9.5' cy='19' r='1.4'/><circle cx='17' cy='19' r='1.4'/>",
    truck: "<path d='M2.5 6h11v10h-11zM13.5 9.5h4l3 3.5v3h-7z'/><circle cx='7' cy='17.5' r='2'/><circle cx='17' cy='17.5' r='2'/>",
    box: "<path d='M12 3 3.5 7.5v9L12 21l8.5-4.5v-9zM3.5 7.5 12 12l8.5-4.5M12 12v9'/>",
    leaf: "<path d='M5 19C5 10 10 4.5 20 4c.5 10-5 15-15 15zM5 19c3-5 6-8 10-10'/>",
    tree: "<path d='M12 21v-5M12 3.5 6 11h3.5L5 16h14l-4.5-5H18z'/>",
    sun: "<circle cx='12' cy='12' r='4'/><path d='M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4'/>",
    moon: "<path d='M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z'/>",
    cloud: "<path d='M7 18.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.5 1.5 3.8 3.8 0 0 1 0 7.5z'/>",
    cup: "<path d='M4.5 8.5h12v6a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5zM16.5 10H18a2.5 2.5 0 0 1 0 5h-1.5M8 3.5v2M12 3.5v2'/>",
    "fork-knife": "<path d='M6 3v6a1.5 1.5 0 0 0 3 0V3M7.5 10.5V21M17 21V3c-2.2 1.8-3 5-3 10h3'/>",
    scissors: "<circle cx='6' cy='7' r='2.5'/><circle cx='6' cy='17' r='2.5'/><path d='M8 8.5 20 18M8 15.5 20 6'/>",
    camera: "<path d='M4 8h3l1.5-2.5h7L17 8h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 20H4a1.5 1.5 0 0 1-1.5-1.5v-9A1.5 1.5 0 0 1 4 8z'/><circle cx='12' cy='13.5' r='3.5'/>",
    image: "<rect x='3' y='4.5' width='18' height='15' rx='2'/><circle cx='8.5' cy='9.5' r='1.5'/><path d='M21 15.5l-5-5-8.5 9'/>",
    music: "<path d='M9 18V5.5l10-2V16'/><circle cx='6.5' cy='18' r='2.5'/><circle cx='16.5' cy='16' r='2.5'/>",
    mic: "<rect x='9' y='3' width='6' height='11' rx='3'/><path d='M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21'/>",
    play: "<path d='M7 4.5 19.5 12 7 19.5z'/>",
    book: "<path d='M12 6.5C10 5 7 4.5 3.5 5v13.5c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5V20'/>",
    pencil: "<path d='M15 4.5l4.5 4.5L9 19.5l-5 .5.5-5zM13 6.5l4.5 4.5'/>",
    briefcase: "<rect x='3' y='8' width='18' height='12' rx='2'/><path d='M9 8V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v2M3 13.5h18'/>",
    "chart-bar": "<path d='M4 20.5h16M7 20.5v-7M12 20.5V5M17 20.5v-10'/>",
    "chart-line": "<path d='M3.5 17 9 11l4 3 7.5-8M3.5 20.5h17'/>",
    database: "<ellipse cx='12' cy='6' rx='7.5' ry='3'/><path d='M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3'/>",
    server: "<rect x='3.5' y='4' width='17' height='6.5' rx='1.5'/><rect x='3.5' y='13.5' width='17' height='6.5' rx='1.5'/><path d='M7 7.25h.01M7 16.75h.01'/>",
    cpu: "<rect x='6.5' y='6.5' width='11' height='11' rx='1.5'/><rect x='10' y='10' width='4' height='4'/><path d='M9.5 3v3.5M14.5 3v3.5M9.5 17.5V21M14.5 17.5V21M3 9.5h3.5M3 14.5h3.5M17.5 9.5H21M17.5 14.5H21'/>",
    code: "<path d='M8.5 7l-5 5 5 5M15.5 7l5 5-5 5'/>",
    terminal: "<rect x='3' y='4.5' width='18' height='15' rx='2'/><path d='M7 9.5l3 2.5-3 2.5M12.5 14.5h4'/>",
    globe: "<circle cx='12' cy='12' r='9'/><path d='M3 12h18M12 3c2.8 2.6 4 5.6 4 9s-1.2 6.4-4 9c-2.8-2.6-4-5.6-4-9s1.2-6.4 4-9z'/>",
    wifi: "<path d='M3 9.5a13 13 0 0 1 18 0M6.5 13a8 8 0 0 1 11 0M10 16.5a3 3 0 0 1 4 0M12 19.5h.01'/>",
    bell: "<path d='M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0'/>",
    chat: "<path d='M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-8l-5 4v-4H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5z'/>",
    send: "<path d='M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z'/>",
    file: "<path d='M6.5 3H14l4.5 4.5v12A1.5 1.5 0 0 1 17 21H6.5A1.5 1.5 0 0 1 5 19.5v-15A1.5 1.5 0 0 1 6.5 3zM14 3v4.5h4.5M8.5 13H15M8.5 16.5H15'/>",
    folder: "<path d='M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2.5h8.5A1.5 1.5 0 0 1 21 10v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z'/>",
    sliders: "<path d='M4 7h3M11 7h9M4 12h9M17 12h3M4 17h2M10 17h10'/><circle cx='9' cy='7' r='2'/><circle cx='15' cy='12' r='2'/><circle cx='8' cy='17' r='2'/>",
    filter: "<path d='M3.5 5h17L14 12.5V19l-4 2v-8.5z'/>",
    download: "<path d='M12 3.5v12M7 11l5 5 5-5M4.5 20.5h15'/>",
    upload: "<path d='M12 16V4M7 8.5l5-5 5 5M4.5 20.5h15'/>",
    link: "<path d='M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1.2 1.2M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.2-1.2'/>",
    eye: "<path d='M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z'/><circle cx='12' cy='12' r='3'/>",
    award: "<circle cx='12' cy='9' r='5.5'/><path d='M8.5 13.5 7 21l5-2.5 5 2.5-1.5-7.5'/>",
    tag: "<path d='M3.5 4.5h8l9 9-8 8-9-9z'/><circle cx='8' cy='9' r='1.3'/>",
    gift: "<path d='M3.5 9h17v4h-17zM5 13v7.5h14V13M12 9v11.5M12 9c-1-3-3-4.5-4.5-3.5S7 9 12 9zM12 9c1-3 3-4.5 4.5-3.5S17 9 12 9z'/>",
    percent: "<path d='M19 5 5 19'/><circle cx='7' cy='7' r='2.5'/><circle cx='17' cy='17' r='2.5'/>",
    refresh: "<path d='M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3M18 3v4h-4M6 21v-4h4'/>",
    layers: "<path d='M12 3.5l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5'/>",
    grid: "<rect x='4' y='4' width='6.5' height='6.5' rx='1'/><rect x='13.5' y='4' width='6.5' height='6.5' rx='1'/><rect x='4' y='13.5' width='6.5' height='6.5' rx='1'/><rect x='13.5' y='13.5' width='6.5' height='6.5' rx='1'/>",
    list: "<path d='M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01'/>",
    "chevron-right": "<path d='M9 5.5l6.5 6.5L9 18.5'/>",
    "chevron-down": "<path d='M5.5 9l6.5 6.5L18.5 9'/>",
    info: "<circle cx='12' cy='12' r='9'/><path d='M12 11v5.5M12 7.6h.01'/>",
    car: "<path d='M3 16.5v-4l2.5-1 2-4.5h9l2 4.5 2.5 1v4zM5.5 11.5h13'/><circle cx='7.5' cy='16.5' r='1.8'/><circle cx='16.5' cy='16.5' r='1.8'/>",
    dumbbell: "<path d='M7 12h10'/><rect x='3.5' y='8' width='3.5' height='8' rx='1'/><rect x='17' y='8' width='3.5' height='8' rx='1'/>",
    bed: "<path d='M3 7v11.5M3 15h18v3.5M7 15v-3h10a4 4 0 0 1 4 3'/>",
    plug: "<path d='M9 3.5v5M15 3.5v5M6.5 8.5h11v3a5.5 5.5 0 0 1-11 0zM12 17v4'/>",
    thermometer: "<path d='M10 14.5v-9a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z'/>",
    // The controls a product screen and a menu are made of.
    menu: "<path d='M4 7h16M4 12h16M4 17h16'/>",
    x: "<path d='M6 6l12 12M18 6L6 18'/>",
    more: "<circle cx='5.5' cy='12' r='1'/><circle cx='12' cy='12' r='1'/><circle cx='18.5' cy='12' r='1'/>",
    settings: "<circle cx='12' cy='12' r='2.5'/><circle cx='12' cy='12' r='6.5'/><path d='M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1'/>",
    trash: "<path d='M4 6.5h16M9.5 6.5V4h5v2.5M6.5 6.5l1 13.5h9l1-13.5M10 10.5v6M14 10.5v6'/>",
    "arrow-right": "<path d='M4.5 12h15M13.5 6l6 6-6 6'/>",
    "arrow-left": "<path d='M19.5 12h-15M10.5 6l-6 6 6 6'/>",
    "arrow-up-right": "<path d='M7 17L17 7M9 7h8v8'/>",
  };
  const ICON_NAMES = Object.keys(ICON_SHAPES);
  // The marks that would end a url(...) or start markup are written as codes, so the drawing sits safely inside a stylesheet.
  const iconImage = (name) => 'url("data:image/svg+xml,' + ("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='#000' stroke-width='1.75' stroke-linecap='round' stroke-linejoin='round'>" +
    ICON_SHAPES[name] + "</svg>").replace(/</g, "%3C").replace(/>/g, "%3E").replace(/#/g, "%23") + '")';
  const ICON_RULE = /^\[data-icon="[a-z0-9-]+"\] \{ --sn-icon: url\("data:image\/svg\+xml,[^"\n]*"\); \}\n?/gm;

  /**
   * Writes into a page's stylesheet the drawing of each icon the page uses, and takes
   * away the ones it no longer does. A page that names an icon the tool does not have
   * gets nothing for it, and that icon shows as an empty space. Returns how many icons
   * the page uses that the tool has.
   */
  function writeIcons(doc) {
    const sheet = siteSheets(doc)[0];
    if (!sheet || !sheet.textContent.includes("[data-icon] {")) return 0;
    const used = [...new Set([...doc.querySelectorAll("[data-icon]")].map((element) => element.getAttribute("data-icon")))]
      .filter((name) => Object.prototype.hasOwnProperty.call(ICON_SHAPES, name)).sort();
    const rules = used.map((name) => '[data-icon="' + name + '"] { --sn-icon: ' + iconImage(name) + "; }").join("\n");
    const next = sheet.textContent.replace(ICON_RULE, "").replace(/\n+$/, "") + (rules ? "\n" + rules : "") + "\n";
    if (next !== sheet.textContent) sheet.textContent = next;
    return used.length;
  }

  // ---------------------------------------------------------------- checking a built page

  const wordCount = (text) => String(text || "").split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  // The sizes a page is built to and checked against. Sections count the hero and the footer. The plan is asked for
  // more words than the floor here, because a page led by photographs comes out shorter than its plan and still reads as full.
  const PAGE_LIMITS = { headline: 9, headlineLetters: 64, sentence: 24, heading: 10, sections: [8, 12], words: [450, 1200], blanks: 2, proofBlanks: 8 };
  // The grounds a section can be planned on. "plain" is the page's own.
  const GROUNDS = ["plain", "alt", "accent", "second", "inverse"];
  // A page built since the word diet. The thirty award-winning home pages measured for it carried a median of 311 words.
  const LEAN_WORDS = [150, 650];
  const EARLIER_LIMITS = { headline: 7, headlineLetters: 50, sentence: 12, heading: 6, sections: [5, 9], words: [0, 450], blanks: 2, proofBlanks: 0 };
  const LONG_DASH = new RegExp("[\\u2013\\u2014]");

  /** The words a visitor reads: not the credit line, and not the sample text inside a built product. */
  function visibleWords(root) {
    const copy = root.cloneNode(true);
    for (const hidden of copy.querySelectorAll('style, script, svg, [data-credits], [data-kind="product"], [data-visual], [aria-hidden="true"]')) hidden.remove();
    return copy.textContent || "";
  }

  // What counts as imagery on a page: a photograph, a visual built in the page, a film or a drawing surface.
  const IMAGERY = 'img[src^="stock/"], img[src^="/_blob/"], [data-visual], [data-kind="product"], .hero-visual, video, canvas';

  /**
   * The share of a laid-out page that imagery covers, from 0 to 1. It is null for a page
   * with no layout to measure, such as one that was only parsed. Area is measured and not
   * the number of pictures, because a row of thumbnails is many pictures and still a poster.
   */
  function imageryShare(doc) {
    const body = doc && doc.defaultView ? doc.body : null;
    if (!body) return null;
    const area = (element) => { const box = element.getBoundingClientRect(); return box.width * box.height; };
    // The sections are the ones the checks count: every section that is not inside another.
    const parts = [...body.querySelectorAll("section")].filter((section) => !section.parentElement.closest("section"));
    const whole = parts.reduce((sum, part) => sum + area(part), 0);
    if (!whole) return null;
    // A picture inside a built visual is part of that visual, and is counted once.
    const shown = [...body.querySelectorAll(IMAGERY)].filter((element) => element.closest("section") && !element.parentElement.closest(IMAGERY));
    return Math.min(1, shown.reduce((sum, element) => sum + area(element), 0) / whole);
  }

  /**
   * Runs the rules of the guide that a machine can check against a built page. Each
   * result says what was checked, whether it passed, and what was found when it did not.
   * The rules a person has to judge (is the photograph on its subject, is a figure
   * invented) are not here.
   */
  function checkPage(doc, picks) {
    const results = [];
    const add = (name, problems) => results.push({ name, ok: problems.length === 0, found: problems.slice(0, 3).join("; ") });
    const sheets = siteSheets(doc);
    // The first stylesheet holds the tokens and the base rules. The page's own rules follow it.
    const pageCss = sheets.slice(1).map((sheet) => sheet.textContent).join("\n").replace(/\/\*[\s\S]*?\*\//g, "");
    const rules = pageCss.replace(/:root\s*\{[^}]*\}/g, "");
    const inline = [...doc.querySelectorAll("[style]")].map((element) => element.getAttribute("style")).join(";\n");
    const body = doc.body || doc.documentElement;
    const text = visibleWords(body);
    const short = (value) => String(value).replace(/\s+/g, " ").trim().slice(0, 60);
    // A page is held to the sizes it was built to. One built before sections could change ground was built to the smaller ones.
    const full = HAS_GROUNDS.test(sheets[0] ? sheets[0].textContent : "");
    // A page built since the word diet is held to its smaller count. An older page keeps the count it was built to.
    const lean = Boolean(picks && picks.lean === true);
    const limits = lean ? { ...PAGE_LIMITS, words: LEAN_WORDS } : full ? PAGE_LIMITS : EARLIER_LIMITS;

    const literal = /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch)\((?!\s*(?:var\(|from\b))[^)]*\)|(?:color|background(?:-color)?|border(?:-[a-z]+)?|fill|stroke)\s*:\s*(?:white|black)\b/gi;
    const faces = /font-family\s*:(?!\s*(?:var\(|inherit))[^;}]+/gi;
    // Only what is declared is read, so a selector such as #cafe is not taken for a colour.
    const declared = [...rules.matchAll(/\{([^{}]*)\}/g)].map((rule) => rule[1]).join(";\n") + ";\n" + inline;
    add("Every colour and font comes from a token", [...declared.matchAll(literal), ...declared.matchAll(faces)].map((match) => short(match[0])));

    add("Nothing animates all properties, size or position",
      [...pageCss.matchAll(/transition(?:-property)?\s*:[^;}]*\b(?:all|width|height|top|left)\b[^;}]*/gi)].map((match) => short(match[0])));

    add("No heading has one word set in italic", [...body.querySelectorAll("h1 em, h1 i, h2 em, h2 i, h3 em, h3 i")].map((element) => short(element.textContent)));

    add("Nothing is sized to the full window width", /\b100vw\b/.test(pageCss + inline) ? ["100vw"] : []);

    const shouting = [...rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
      .filter((rule) => /text-transform\s*:\s*uppercase/i.test(rule[2]) && /letter-spacing\s*:\s*0?\.(?:0[5-9]|[1-9])\d*em/i.test(rule[2]));
    add("No label is set in tracked capitals", shouting.map((rule) => short(rule[1])));

    const marks = [];
    if (/\s[·•]\s/.test(text)) marks.push("a dot between words");
    if (LONG_DASH.test(text)) marks.push("a long dash");
    if (/!/.test(text)) marks.push("an exclamation mark");
    // Only what a browser draws as a colour picture counts. A star, a tick or the copyright sign is a plain symbol.
    if (/\p{Emoji_Presentation}|\uFE0F/u.test(text)) marks.push("an emoji");
    for (const link of body.querySelectorAll("a, button")) {
      if (/^\s*[→↗»›]|[→↗»›]\s*$/.test(link.textContent)) { marks.push("an arrow on \"" + short(link.textContent) + "\""); break; }
    }
    add("No dots between words, arrows on links, long dashes or emoji", marks);

    const labels = [];
    const walker = doc.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (/^\s*0\d\s*[./]?\s*$/.test(node.data) && !node.parentElement.closest('ol, table, [data-kind="product"], time')) labels.push(short(node.data));
    }
    add("No section numbers used as labels", labels);

    const heads = [...body.querySelectorAll("h1")];
    const head = heads[0];
    const hero = [];
    if (heads.length !== 1) hero.push(heads.length + " main headings");
    if (head && (wordCount(head.textContent) > limits.headline || head.textContent.trim().length > limits.headlineLetters)) hero.push("the headline has " + wordCount(head.textContent) + " words");
    const heroSection = head && (head.closest("section, header") || head.parentElement);
    const sentence = heroSection && (heroSection.querySelector(".lead") || heroSection.querySelector("p"));
    if (sentence && wordCount(sentence.textContent) > limits.sentence) hero.push("the sentence under it has " + wordCount(sentence.textContent) + " words");
    add("The hero is one headline of " + limits.headline + " words or fewer and one sentence of " + limits.sentence, hero);

    add("Section headings are " + limits.heading + " words or fewer", [...body.querySelectorAll("h2")].filter((heading) => wordCount(heading.textContent) > limits.heading).map((heading) => short(heading.textContent)));

    const sections = [...body.querySelectorAll("section")].filter((section) => !section.parentElement.closest("section"));
    const footer = body.querySelector("footer");
    const count = sections.length + (footer ? 1 : 0);
    // A continuous page is a few long chapters and not many blocks, so it is held to fewer parts.
    const frame = frameOf(body.getAttribute("data-frame"));
    const parts = frame === "continuous" && full ? [5, 9] : limits.sections;
    add("The page has " + parts[0] + " to " + parts[1] + " sections", count >= parts[0] && count <= parts[1] ? [] : [count + " sections"]);

    const words = wordCount(text);
    add("The page has " + (limits.words[0] ? limits.words[0] + " to " + limits.words[1].toLocaleString("en-GB") + " words" : limits.words[1] + " words or fewer"),
      words >= limits.words[0] && words <= limits.words[1] ? [] : [words + " words"]);

    if (full) {
      // The ground of each part of the page in order, as its data-ground says it. A part with none is on the page's own ground.
      const run = [...sections, ...(footer ? [footer] : [])].map((part) => part.getAttribute("data-ground") || "plain");
      const changes = run.filter((ground, index) => index > 0 && ground !== run[index - 1]).length;
      const turned = /^\[data-ground="inverse"\]\s*\{/m.test(sheets[0] ? sheets[0].textContent : "");
      const ground = [];
      if (changes < 3) ground.push(plural(changes, "change") + " of ground down the page, and it should be three or more");
      if (turned && !run.includes("inverse")) ground.push("no part of the page is on the inverse ground");
      if (frame === "continuous") {
        // One field has no changes of ground to count. What breaks it is a part with a ground or an edge of its own.
        const edged = [...sections, ...(footer ? [footer] : [])].filter((part) => part.hasAttribute("data-ground") || /(^|;)\s*(background|border-top|border-bottom)\s*:/.test(part.getAttribute("style") || ""));
        add("The page is one field, with no part on a ground of its own", edged.map((part) => short(part.getAttribute("id") || part.tagName.toLowerCase())));
      } else add("The page changes ground three times or more, once to the inverse", ground);
      if (frame === "pane") add("A page of two panes has its pane", body.querySelector(":scope > [data-pane]") ? [] : ["no part is marked as the pane"]);

      // A page that was given its subject's own words is checked for them. One whose headings carry
      // none fits any business once the name is changed. A heading inside a built product screen is
      // sample text and is not counted. Words every trade uses for its papers (list, table) do not count.
      const sheet = picks && picks.sheet && typeof picks.sheet === "object" ? picks.sheet : null;
      // Whole words are matched, in any alphabet: matched as parts of words, "full" was found in "beautiful" and "away" in "takeaway".
      const plain = new Set(["list", "table", "sheet", "card", "page", "form", "book", "line", "with", "from", "your", "their", "this", "that",
        "time", "full", "away", "home", "half", "team", "club", "work", "made", "good", "best", "more", "open", "over"]);
      const wordsOf = (line) => String(line).toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((word) => word.length >= 4 && !plain.has(word))
        .map((word) => (word.length > 4 ? word.replace(/s$/, "") : word));
      const own = new Set(sheet ? [...(Array.isArray(sheet.words) ? sheet.words : []), ...(Array.isArray(sheet.artefacts) ? sheet.artefacts : [])].flatMap(wordsOf) : []);
      // Four words of its own are enough to hold a page to. A sheet with fewer says too little to check against.
      if (own.size >= 4) {
        const headings = [...body.querySelectorAll("h1, h2")].filter((heading) => !heading.closest('[data-kind="product"]')).map((heading) => heading.textContent);
        const carrying = headings.filter((heading) => wordsOf(heading).some((word) => own.has(word))).length;
        add("Half the headings or more use the subject's own words", !headings.length || carrying * 2 >= headings.length ? [] : [carrying + " of " + plural(headings.length, "heading")]);
      }

      // A hero with no photograph is carried by what was built for it, so that has to be built in full.
      // The visual is found by the stage it stands in, by its picture slot, or by the class names its own request gives it.
      // Only a page with this version's stylesheet was built to a hero form, so only it is read by its form and by the visual's own class.
      const formed = Boolean(sheets[0] && sheets[0].textContent.includes("html body [data-nav-button]") && picks && picks.hero);
      const hasBuilt = !formed || HERO_FORMS[heroForm(picks.hero)].built;
      const stage = heroSection && hasBuilt && !heroSection.querySelector('img[src^="stock/"]')
        ? heroSection.querySelector(formed ? '[data-space], [data-slot="hero"], [class^="hero-visual"]' : '[data-space], [data-slot="hero"]') : null;
      const built = stage ? stage.querySelectorAll("*").length : 0;
      add("The hero's built visual has sixty parts or more", !stage || built >= 60 ? [] : [plural(built, "part")]);

      // The top of the page is the form it was dealt. Only a Stage is turned in space, so a tilted
      // object under any other form is the one design coming back. A page built before the forms were
      // honoured has that object whatever it was dealt, so only a page with this version's stylesheet is held to it.
      if (heroSection && formed) {
        const form = heroForm(picks.hero);
        const turned = heroSection.querySelector("[data-tilt], [data-turn]") !== null;
        const wrong = [];
        if (HERO_FORMS[form].depth && !turned) wrong.push("a Stage with no object turned in space");
        if (!HERO_FORMS[form].depth && turned) wrong.push("an object turned in space in a hero dealt " + form);
        if (HERO_FORMS[form].photo && !heroSection.querySelector("img, [style*='background-image']")) wrong.push("a Poster with no photograph");
        add("The top of the page is the form it was dealt (" + form + ")", wrong);
      }

      const links = footer ? footer.querySelectorAll("a[href]").length : 0;
      add("The footer links to six places or more", links >= 6 ? [] : [plural(links, "link")]);

      // A page that can carry the menu is checked for it. The bar is the page's first header, or its first
      // nav where it has no header. Links to five different places are a wordmark, an action and three places
      // to go, and on a narrow screen three places do not fit, so they need the menu. A menu that is begun is finished.
      // A side pane has room for its links at every width, so a page of two panes has no menu to check.
      if (frame !== "pane" && sheets[0] && sheets[0].textContent.includes("[data-nav-toggle] {")) {
        const bar = body.querySelector("header") || body.querySelector("nav");
        const toggle = body.querySelector("[data-nav] [data-nav-toggle]");
        const placesToGo = bar ? new Set([...bar.querySelectorAll("a[href]")].map((link) => link.getAttribute("href"))).size : 0;
        if (bar && (placesToGo >= 5 || body.querySelector("[data-nav-toggle], [data-nav-button], [data-nav-links]"))) {
          const home = toggle ? toggle.closest("[data-nav]") : null;
          const missing = [];
          if (!toggle || toggle.getAttribute("type") !== "checkbox" || !toggle.getAttribute("id")) missing.push("no tick box with an id inside a bar marked data-nav");
          else {
            if (![...home.querySelectorAll("label[data-nav-button]")].some((label) => label.getAttribute("for") === toggle.getAttribute("id"))) missing.push("no button that is a label for the tick box");
            const links = home.querySelector("[data-nav-links]");
            if (!links) missing.push("no links box");
            else if (links.querySelectorAll("a[href]").length < 2) missing.push("the links are not inside the links box");
          }
          add("A bar with three places to go carries the page's menu for a narrow screen", missing);
        }
      }
      // A page that can carry icons is checked for them: a handful, each one from the tool's own set.
      if (sheets[0] && sheets[0].textContent.includes("[data-icon] {")) {
        const named = [...body.querySelectorAll("[data-icon]")].map((icon) => icon.getAttribute("data-icon"));
        const kinds = new Set(named);
        const strange = [...kinds].filter((name) => !Object.prototype.hasOwnProperty.call(ICON_SHAPES, name));
        // The request asks for eight. The bar sits under it on purpose, and counts different icons, so one icon written six times is not six.
        const known = kinds.size - strange.length;
        add("Every icon is one from the page's own set, and the page carries six different ones or more",
          [...(strange.length ? ["not in the set: " + strange.slice(0, 4).join(", ")] : []), ...(known < 6 ? [plural(known, "different icon")] : [])]);
        // A small square drawing with no name is an icon written by hand. A chart or a picture made in the page is larger, and a logo carries a name.
        // shortcut: this reads the size a drawing states for itself, so one that states a larger size and is shown small gets past. The limit is a missed finding, never a wrong one.
        const smallSquare = (svg) => {
          const box = (svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
          const [width, height] = box.length === 4 ? [box[2], box[3]] : [parseFloat(svg.getAttribute("width")), parseFloat(svg.getAttribute("height"))];
          return width > 0 && width === height && width <= 32;
        };
        const drawn = [...body.querySelectorAll("svg")].filter((svg) => smallSquare(svg) && !svg.hasAttribute("aria-label") && !svg.querySelector("title")).length;
        add("No icon is drawn by hand", drawn ? [plural(drawn, "drawing")] : []);
      }
      // A page dealt a pattern for its grounds shows it: flat colour from top to bottom reads as unfinished.
      // On a continuous page the pattern is carried by the whole page and not by its parts.
      if (frame === "continuous" && picks && DETAILS.includes(picks.detail)) {
        add("The page carries its pattern from top to bottom", body.hasAttribute("data-detail") ? [] : ["the page has no pattern"]);
      } else if (picks && DETAILS.includes(picks.detail)) {
        const marked = sections.filter((section) => section.hasAttribute("data-detail") || section.hasAttribute("data-glow")).length;
        const wanted = Math.ceil(sections.length / 2);
        add("Half the sections or more carry detail on their ground", marked >= wanted ? [] : [marked + " of " + plural(sections.length, "section")]);
      }
      // A page led by photographs shows six or more, where the library had that many on its subject.
      if (picks && picks.material === "photo" && Array.isArray(picks.offered) && picks.offered.length) {
        const shown = new Set([...body.querySelectorAll('img[src^="stock/"]')].map((image) => image.getAttribute("src"))).size;
        const wanted = Math.min(6, picks.offered.length);
        add("The page shows " + plural(wanted, "photograph") + " or more", shown >= wanted ? [] : [plural(shown, "photograph")]);
      }
      // A page shows before it tells. Two sections in three hold a picture or a visual built in the page,
      // and where the page is laid out, the share of it that imagery covers is measured as well.
      if (lean) {
        const showing = sections.filter((section) => section.querySelector(IMAGERY)).length;
        add("Two sections in three show a picture or a built visual", showing >= Math.ceil((sections.length * 2) / 3) ? [] : [showing + " of " + plural(sections.length, "section")]);
        const share = imageryShare(doc);
        if (share !== null) add("Imagery covers a quarter of the page or more", share >= 0.25 ? [] : [Math.round(share * 100) + "% of the page"]);
        add("The headline arrives in pieces", head && head.hasAttribute("data-split") ? [] : ["the headline carries no data-split"]);
        // A page dealt a living ground opens on it, unless a photograph fills its first screen.
        if (SHADERS.includes(picks.shader) && heroForm(picks.hero) !== "Poster") {
          const first = head && head.closest("section");
          add("The first screen stands on its living ground", first && first.getAttribute("data-shader") === picks.shader ? [] : ['the hero carries no data-shader="' + picks.shader + '"']);
        }
        // The words inside a built visual are not counted as copy, so they must be labels. A paragraph in one is copy in hiding.
        const wordy = [...body.querySelectorAll("[data-visual]")].filter((visual) => {
          const texts = doc.createTreeWalker(visual, NodeFilter.SHOW_TEXT);
          for (let node = texts.nextNode(); node; node = texts.nextNode()) if (wordCount(node.data) > 16) return true;
          return false;
        });
        add("A built visual holds labels, not paragraphs", wordy.map((visual) => short(visual.getAttribute("class") || "a visual")));
      }
      // Colour and edges. A page built since these rules carries them in its first stylesheet, and only such a page is
      // held to them: one saved earlier could not pass, and is not asked to.
      if (lean && sheets[0] && sheets[0].textContent.includes("[data-lap]")) {
        const view = doc.defaultView;
        const laidOut = Boolean(view && body.getBoundingClientRect().width);
        const edge = laidOut ? doc.documentElement.clientWidth : 0;
        // The three places are switched off under 60rem, so where they land is only measured on a wide window.
        const wide = laidOut && edge >= 960;
        const dealt = picks.placed && typeof picks.placed === "object" ? picks.placed : {};
        const wanted = (name, most) => Math.min(most, Math.max(0, Number(dealt[name]) || 0));
        const boxOf = (element) => element.getBoundingClientRect();

        const bleeds = [...body.querySelectorAll('[data-bleed="left"], [data-bleed="right"]')];
        const reaching = wide ? bleeds.filter((element) => (element.getAttribute("data-bleed") === "right" ? boxOf(element).right >= edge - 12 : boxOf(element).left <= 12)) : bleeds;
        if (wanted("bleed", 2)) add((wanted("bleed", 2) === 2 ? "Two visuals run" : "One visual runs") + " to the edge of the window",
          reaching.length >= wanted("bleed", 2) ? [] : [plural(bleeds.length, "visual") + " marked, " + reaching.length + " at the edge"]);

        const laps = [...body.querySelectorAll("[data-lap]")];
        const crossing = wide ? laps.filter((element) => { const home = element.closest("section"); return home && boxOf(element).top <= boxOf(home).top - 16; }) : laps;
        if (wanted("lap", 1)) add("A visual stands across a section's edge", crossing.length ? [] : [plural(laps.length, "visual") + " marked, none across an edge"]);

        // A table that was turned is not counted: it is reported on its own, just below.
        const askew = body.querySelectorAll('[data-askew="left"]:not(table, tr), [data-askew="right"]:not(table, tr)').length;
        if (wanted("askew", 2)) add((wanted("askew", 2) === 2 ? "Two things stand" : "One thing stands") + " off level", askew >= wanted("askew", 2) ? [] : [askew + " off level"]);
        const turned = [...body.querySelectorAll("table[data-askew], tr[data-askew], [data-askew] table")].length;
        if (turned) add("No table is turned off level", [plural(turned, "table")]);

        // The pages measured carried a border round six things at most. Here every section was a heading over a
        // bordered panel. The hero's built screen is a picture of a product, and a control keeps its outline.
        if (laidOut) {
          const drawn = (style, side) => parseFloat(style["border" + side + "Width"]) > 0 && style["border" + side + "Style"] !== "none" && !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(style["border" + side + "Color"]);
          const outlined = [...body.querySelectorAll("section *")].filter((element) => {
            if ((heroSection && heroSection.contains(element)) || element.closest("a, button, form, label, summary")) return false;
            const box = boxOf(element);
            if (box.width < 120 || box.height < 60 || box.width > edge * 0.92) return false;
            const style = view.getComputedStyle(element);
            return ["Top", "Right", "Bottom", "Left"].every((side) => drawn(style, side));
          });
          add("Six outlined boxes or fewer stand below the hero", outlined.length <= 6 ? [] : [outlined.length + " outlined boxes"]);
        }

        // A page with no photographs carries its colour as fields. Two families fill parts of it, and where the
        // page changes ground, the two strong grounds together cover a sixth of it. Two whole builds came out at a fifth,
        // and a bar set where a sound page lands would fail half of them through no fault.
        const tokens = sheets[0].textContent;
        const second = tokenColour(tokens, "--color-second");
        const accent = tokenColour(tokens, "--color-accent");
        if (second && accent && picks.second) {
          const filled = (name) => body.querySelector('[data-ground="' + name + '"]') !== null ||
            [...rules.matchAll(/\{([^{}]*)\}/g)].some((rule) => new RegExp("background(?:-color)?\\s*:\\s*var\\(--color-" + name + "\\)").test(rule[1]));
          const families = [];
          if (accent.c >= 0.04 && hueGap(second.h, accent.h) < 60) families.push("the second colour is a shade of the accent");
          if (!filled("second")) families.push("nothing is filled with the second colour");
          add("Two colour families fill parts of the page", families);
          if (laidOut && frame !== "continuous" && Array.isArray(picks.grounds) && picks.grounds.includes("accent") && picks.grounds.includes("second")) {
            const area = (part) => boxOf(part).width * boxOf(part).height;
            const whole = sections.reduce((sum, part) => sum + area(part), 0);
            const strong = sections.filter((part) => ["accent", "second"].includes(part.getAttribute("data-ground"))).reduce((sum, part) => sum + area(part), 0);
            if (whole) add("Strong colour fills a sixth of the page or more", strong / whole >= 1 / 6 ? [] : [Math.round((strong / whole) * 100) + "% of the page"]);
          }
        }
      }
    }

    const pictures = [...body.querySelectorAll("img")];
    add("Every picture is a real file with its size", pictures
      .filter((image) => { const source = image.getAttribute("src") || ""; return !source || source === EMPTY_IMAGE || !image.hasAttribute("width") || !image.hasAttribute("height"); })
      .map((image) => short(image.getAttribute("alt") || image.getAttribute("src") || "a picture with no file")));

    const led = sections.map((section) => [...section.querySelectorAll('img[src^="stock/"]')].some((image) => !image.closest('[data-kind="product"]')));
    // A page built to the larger sizes carries more pictures, so two picture sections may meet. Three in a row is a gallery, not a page.
    const row = full ? 3 : 2;
    const runs = sections.filter((section, index) => index >= row - 1 && Array.from({ length: row }, (unused, back) => led[index - back]).every(Boolean) && !sections[index - row + 1].contains(head))
      .map((section) => short(section.getAttribute("id") || section.getAttribute("class") || "a section"));
    add("No " + (full ? "three" : "two") + " sections in a row are led by photographs", runs);

    // A proof nobody gave (a quote, a figure, a logo, a price) is a marked blank inside a section marked as proof. Elsewhere a page keeps to two.
    const blanks = [...body.querySelectorAll(".fill")];
    const loose = blanks.filter((blank) => !limits.proofBlanks || !blank.closest("[data-proof]")).length;
    // Only one panel of a set of tabs shows at a time, so a section's blanks are the ones outside its tabs and the most any one panel holds.
    const showing = (proof) => [...proof.querySelectorAll(".fill")].filter((blank) => !blank.closest("[data-panels]")).length +
      Math.max(0, ...[...proof.querySelectorAll("[data-panels] > *")].map((panel) => panel.querySelectorAll(".fill").length));
    const crowded = limits.proofBlanks ? [...body.querySelectorAll("[data-proof]")].filter((proof) => showing(proof) > limits.proofBlanks).length : 0;
    add(limits.proofBlanks ? "Marked blanks sit in proof sections, with two elsewhere at most" : "No more than two facts are left as marked blanks",
      [...(loose > limits.blanks ? [loose + " blanks" + (limits.proofBlanks ? " outside a proof section" : "")] : []), ...(crowded ? [plural(crowded, "proof section") + " with more than " + limits.proofBlanks + " blanks"] : [])]);

    const sized = [...pageCss.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)/g)]
      .filter((frames) => /(?:^|[;{\s])(?:width|height|top|left|right|bottom|margin[\w-]*|padding[\w-]*)\s*:/.test(frames[2]));
    add("No animation changes size or position in the layout", sized.map((frames) => short(frames[1])));

    if (picks && findColourway(picks.colourway)) {
      const fields = [...rules.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
        .filter((rule) => /background(?:-color)?\s*:\s*var\(--color-accent\)/.test(rule[2]) && !/button|btn|badge|chip|pill|dot|bar|progress|mark|tag|::?selection|:hover|:focus/i.test(rule[1]));
      add("The accent is used as a field, not only on a button", fields.length || body.querySelector('[data-ground="accent"]') ? [] : ["no section or panel is filled with the accent"]);
    }

    const level = picks && MOTION_LEVELS.includes(picks.motion) ? picks.motion : "";
    if (level) {
      const moves = [];
      const reveals = body.querySelectorAll("[data-reveal], [data-stagger]").length;
      if (reveals < 3) moves.push(reveals + " parts arrive on scroll, and it should be three or more");
      // An object in space is asked of the hero only where the hero is a Stage (checked with the form above),
      // and of the page only at the fullest level, lower down. A page with no dealt form is an older one, held to the older rule.
      const spaced = body.querySelector("[data-space] [data-tilt], [data-space] [data-turn], [data-space] [data-scene-turn]") !== null;
      if (!spaced && (level === "full" || !picks.hero || HERO_FORMS[heroForm(picks.hero)].depth)) moves.push("no 3D stage");
      if (level !== "measured" && !body.querySelector("[data-scene] [data-stage] [data-step]")) moves.push("no pinned scene");
      const clash = body.querySelectorAll("[data-reveal][data-tilt], [data-reveal][data-layer], [data-reveal][data-parallax], [data-reveal][data-turn]").length;
      if (clash) moves.push(plural(clash, "part") + " asks for two moves at once");
      add("The page moves as much as its theme asks (" + level + ")", moves);
    }

    add("Nothing says how the page was made", /generated by|made with ai|built with ai/i.test(text) ? ["a line says how it was made"] : []);
    return results;
  }

  /**
   * Makes a plan safe to build from. A plan is a reply from outside, so its photographs
   * are held to the app's own files, each used once, and what was dealt is put on it by
   * the tool and never taken from the reply.
   */
  function settlePlan(plan, read, picks) {
    const seen = new Set();
    // When the plan was shown a shortlist, only a picture from that shortlist is kept.
    const offered = Array.isArray(picks.offered) ? new Set(picks.offered) : null;
    const keep = (file) => {
      const written = typeof file === "string" ? file.trim() : "";
      // A reply may name a photograph without its folder or its ending. It is matched to
      // the app's own list, and what comes back is always a path from that list.
      const found = STOCK_PHOTOS.find((photo) => photo.file === written || photo.name === written || photo.name + ".jpg" === written);
      const name = found ? found.file : "";
      if (!isStockPhoto(name) || seen.has(name) || (offered && !offered.has(name))) return "";
      seen.add(name);
      return name;
    };
    const glowOf = (value) => (GLOWS.includes(value) ? value : "");
    // The extra pictures of a gallery, six at most. It stops at six, so a picture past the sixth is left free for another section.
    const extras = (files) => {
      const kept = [];
      for (const file of (Array.isArray(files) ? files : []).slice(0, 12)) {
        if (kept.length === 6) break;
        const name = keep(file);
        if (name) kept.push(name);
      }
      return kept;
    };
    const hero = plan.hero && typeof plan.hero === "object" && !Array.isArray(plan.hero) ? { ...plan.hero, photo: keep(plan.hero.photo), glow: glowOf(plan.hero.glow) } : { photo: "", glow: "" };
    const sections = (Array.isArray(plan.sections) ? plan.sections : [])
      .filter((section) => section && typeof section === "object" && typeof section.name === "string" && section.name.trim())
      .slice(0, 10)
      .map((section, index) => ({
        ...section,
        id: typeof section.id === "string" && /^[a-z][a-z0-9-]*$/.test(section.id) ? section.id : "section-" + (index + 1),
        photo: keep(section.photo),
        // A gallery or a set carries more pictures than one. Each is held to the same list, six at most.
        photos: extras(section.photos),
        // Whether the ground carries the page's pattern, and where a soft light sits, if anywhere.
        detail: section.detail === true,
        glow: glowOf(section.glow),
        // The ground is one the stylesheet answers, the share of the page's words is a number inside limits, and proof is yes or no.
        ground: GROUNDS.includes(section.ground) && (!Array.isArray(picks.grounds) || picks.grounds.includes(section.ground)) ? section.ground : "plain",
        words: clampNumber(Number.isFinite(Number(section.words)) ? Number(section.words) : (picks.lean ? 50 : 90), 0, picks.lean ? 120 : 220),
        // What the section shows before it tells, in the plan's own words.
        shows: typeof section.shows === "string" ? section.shows.trim().slice(0, 600) : "",
        proof: section.proof === true,
      }));
    // A page dealt a seam is built to the rules for colour and edges. Its run of grounds holds one whole change to
    // each ground the page has, and each section is told where its visual stands. The start of the turn the places
    // are handed out in comes from the seam, so two sites with the same plan of sections still place them differently.
    const edged = SEAMS.includes(picks.seam);
    if (edged && frameOf(picks.frame) !== "continuous") settleGrounds(sections, Array.isArray(picks.grounds) ? picks.grounds : GROUNDS);
    const placed = edged ? dealPlaces(sections, frameOf(picks.frame), SEAMS.indexOf(picks.seam) * 2) : null;
    // Where the page was dealt a pattern, half its sections or more carry it. A plan that marks
    // fewer has the pattern added to its sections on the page's own papers, in page order.
    if (DETAILS.includes(picks.detail)) {
      const wanted = Math.ceil(sections.length / 2);
      // A section a photograph leads is asked last, because a picture that fills its section leaves the pattern nowhere to show.
      const order = [...sections.filter((section) => !section.photo), ...sections.filter((section) => section.photo)];
      for (const section of order) {
        if (sections.filter((entry) => entry.detail).length >= wanted) break;
        if (!section.detail && section.ground !== "accent" && section.ground !== "second") section.detail = true;
      }
    } else for (const section of sections) section.detail = false;
    const known = read && typeof read === "object" ? read : {};
    // A Poster is a photograph from edge to edge. Where the plan found none on the subject, the
    // hero is carried by its type instead, and the page is built and checked as that form.
    const form = heroForm(picks.hero);
    // A Poster is a photograph. With none on the subject, the hero is built in the page instead.
    const stands = HERO_FORMS[form].photo && !hero.photo ? "Settled" : form;
    // One field has one ground, so the plan of a continuous page is not left asking for others.
    if (frameOf(picks.frame) === "continuous") for (const section of sections) { section.ground = "plain"; section.detail = false; }
    return {
      ...plan, hero, sections, job: picks.job, material: picks.material,
      audience: known.audience, real: known.real, absent: known.absent,
      picks: { ...picks, hero: picks.hero ? stands : picks.hero, ...(picks.hero && stands !== form ? { heroDealt: form } : {}), photos: [...seen], ...(placed ? { placed } : {}) },
    };
  }

  /**
   * Makes the plan of a kit page safe to build from. Its photographs, ids and word counts are settled as any
   * plan's are. Then the form and the type set are held to the ones that were offered, each beat's value on
   * the run is kept only if it is a time or a number, and its tone only if it is dark or light. A reply is
   * from outside, so nothing in it reaches the page's settings unless it is one of the tool's own words.
   */
  function settleKitPlan(plan, read, picks) {
    const Kit = window.SiteNotesKit;
    const settled = settlePlan(plan, read, picks);
    const kit = { ...picks.kit };
    // A name is matched whatever its case and with or without a closing full stop, so a reply that writes it
    // slightly differently still gets the form it chose and not the first one offered.
    const plainName = (name) => String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const chosen = (offered, said) => offered.find((name) => plainName(name) === plainName(said)) || offered[0];
    kit.form = chosen(kit.forms, plan.form);
    kit.typeSet = chosen(kit.typeSets, plan.type_set);
    const stays = Boolean((Kit.findForm(kit.form) || {}).stays);
    const words = (value, most) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, most) : "");
    const held = (value) => (value && typeof value === "object" && !Array.isArray(value) ? value : {});
    const spine = held(plan.spine);
    const centre = held(plan.centrepiece);
    // What this page is built round is kept with what it was dealt, so the next sites can be told not to draw it again.
    kit.centre = words(centre.what, 200);
    return {
      ...settled,
      form: kit.form,
      why: words(plan.why, 300),
      centrepiece: { what: words(centre.what, 200), drawn: words(centre.drawn, 1500), moves: words(centre.moves, 800) },
      spine: { holds: words(spine.holds, 900), run: words(spine.run, 80), reads: ["time", "number", "none"].includes(spine.reads) ? spine.reads : "none", action: words(spine.action, 40) },
      sections: settled.sections.map((section) => ({
        ...section,
        layout: words(section.layout, 120),
        at: stays && /^(\d{1,2}:\d{2}|\d{1,4})$/.test(words(section.at, 12)) ? words(section.at, 12) : "",
        tone: section.tone === "light" || section.tone === "dark" ? section.tone : kit.ground,
      })),
      picks: { ...settled.picks, kit },
    };
  }

  /**
   * The body of a kit page, put together from the parts a build wrote. A build writes the rail or the bar, and
   * the beats. The tool writes everything round them, so a page always carries the look it was dealt, its
   * icons, and one <main> holding every beat, whatever a reply did. Words outside any element are dropped.
   */
  function kitBody(parts, kit) {
    const Kit = window.SiteNotesKit;
    const sheets = [];
    const top = [];
    const beats = [];
    (Array.isArray(parts) ? parts : []).forEach((part, index) => {
      const written = String(part || "").replace(/^\s*```[a-z]*\s*/i, "").replace(/\s*```\s*$/, "").replace(/<\/?(?:html|head|body|main)\b[^>]*>/gi, "").replace(/<\/template\s*>/gi, "");
      const holder = new DOMParser().parseFromString("<!doctype html><html><head></head><body><template>" + written + "</template></body></html>", "text/html").querySelector("template");
      if (!holder) return;
      // Only the first part writes the rail or the bar. It is lifted out even where the reply wrapped it in
      // something, as long as it is not part of a beat. An <aside> or a <header> in any later part belongs to
      // that part's beat and stays with it, so nothing a later part wrote is dropped.
      const stays = index === 0 ? holder.content.querySelector("aside, header") : null;
      if (stays && !stays.closest("section")) {
        top.push(stays.outerHTML);
        stays.remove();
      }
      for (const node of [...holder.content.children]) {
        if (node.matches("style")) sheets.push(node.outerHTML);
        else beats.push(node.outerHTML);
      }
    });
    const attributes = Kit.bodyAttributes(kit);
    return "<body" + (attributes ? " " + attributes : "") + ">\n" + sheets.join("\n") + "\n" + Kit.ICONS + '\n<a class="skip" href="#main">Skip to content</a>\n' +
      top.join("\n") + '\n<main id="main">\n' + beats.join("\n") + "\n</main>\n</body></html>";
  }

  /**
   * Makes sure a plan's run of grounds holds a whole change to each ground the page has: a
   * field of the accent, a field of the second colour and the page turned over. A plan
   * that left one out has it given to a section on the page's own ground, the one
   * furthest from the fields already there, so the colour is spread down the page. The
   * pinned scene is the tallest part of a page, and takes the second colour where it is free.
   */
  function settleGrounds(sections, allowed) {
    const pinned = (section) => /^pinned$/i.test(String(section.composition || "").trim());
    for (const ground of ["second", "accent", "inverse"].filter((name) => allowed.includes(name))) {
      if (sections.some((section) => section.ground === ground)) continue;
      // How far a section stands from the nearest field, from the hero above and from the footer below.
      const room = (index) => Math.min(index + 1, sections.length - index, ...sections.map((other, at) => (other.ground === "plain" ? Infinity : Math.abs(at - index))));
      const free = sections.map((section, index) => ({ section, index })).filter((entry) => entry.section.ground === "plain");
      const scene = ground === "second" ? free.find((entry) => pinned(entry.section)) : null;
      const taken = scene || free.sort((first, next) => room(next.index) - room(first.index) || first.index - next.index)[0];
      if (taken) taken.section.ground = ground;
    }
  }

  // Where a section's visual can stand, in the order they are handed down the page, so neighbours differ.
  const PLACES = ["bleed-right", "askew-left", "lap", "bleed-left", "askew-right"];
  // Compositions that stay level: a pinned scene, a rail and a set of tabs move already, a statement is type, and a form is for typing in.
  const LEVEL_ONLY = /^(pinned|rail|statement|form|switcher)$/i;
  // Tables and lists are read across, and are never turned off level.
  const NEVER_ASKEW = /^(table|schedule|figures|rows|index|steps)$/i;
  // A visual can only stand across its section's top edge where it has a column of its own.
  const CAN_LAP = /^(split|offer|grid|bento|band)$/i;

  /**
   * Gives each section of a plan the place its visual stands: running off one side of the
   * page, across the top edge of its section, off level, or level. The places are handed
   * out in turn down the page from `start`, each section taking the next one its
   * composition and its ground allow, so the counts a page is checked for are met by the
   * plan and not left to chance. Returns how many of each were given.
   */
  function dealPlaces(sections, frame, start) {
    const count = { bleed: 0, lap: 0, askew: 0 };
    let next = start;
    let before = "";
    sections.forEach((section, index) => {
      const kind = String(section.composition || "").trim();
      const allows = (place) =>
        place !== before &&
        (place === "bleed-right" ? true
          : place === "bleed-left" ? frame === "stack"
          // The first section would stand across the hero, whose foot is often full. On a ground of its own the section
          // keeps a straight top edge, which the stamp sees to, and its visual stands half on one ground and half on the next.
          : place === "lap" ? frame !== "continuous" && index > 0 && CAN_LAP.test(kind)
          : !NEVER_ASKEW.test(kind));
      let place = "level";
      // Few sections can carry a visual across their edge, so the first one that can is given it, out of turn:
      // left to the turn alone, two whole builds in a row were dealt none.
      if (!section.proof && count.lap === 0 && allows("lap")) place = "lap";
      else if (!section.proof && !LEVEL_ONLY.test(kind)) {
        for (let step = 0; step < PLACES.length; step += 1) {
          const tried = PLACES[(next + step) % PLACES.length];
          if (!allows(tried)) continue;
          place = tried;
          next += step + 1;
          break;
        }
      }
      section.place = place;
      before = place;
      if (place !== "level") count[place.split("-")[0]] += 1;
    });
    return count;
  }

  // ---------------------------------------------------------------- pictures made in the page

  // The surfaces a picture can be given. The two numbers stretch the noise: far apart gives
  // ripples or ribs, equal gives ground or rock.
  const SURFACES = {
    water: { frequency: "0.004 0.022", octaves: 3 },
    terrain: { frequency: "0.008 0.008", octaves: 5 },
    cloth: { frequency: "0.034 0.011", octaves: 2 },
    stone: { frequency: "0.024 0.024", octaves: 5 },
  };
  const PICTURE_RESET = "data-picture-reset";
  // One number or two, as a drawing writes them: with a space or a comma between, and sometimes as 1e-3.
  const FREQUENCY = /^\d*\.?\d+(e-?\d+)?( \d*\.?\d+(e-?\d+)?)?$/i;

  /**
   * The pieces of a picture that the controls change: the noise that feeds the light, and the
   * light. The grain is noise too, so the noise is found through the lighting it feeds.
   */
  function pictureParts(svg) {
    const lighting = svg.querySelector("feDiffuseLighting, feSpecularLighting");
    if (!lighting || !lighting.parentElement) return null;
    const noises = [...lighting.parentElement.querySelectorAll("feTurbulence")];
    const source = lighting.getAttribute("in");
    const noise = (source && noises.find((entry) => entry.getAttribute("result") === source)) || noises[0];
    const light = lighting.querySelector("feDistantLight");
    return noise && light ? { noise, lighting, light } : null;
  }

  /** The drawing of a picture, from the picture's box or from the drawing itself. Null when the part is not a picture. */
  function findPicture(part) {
    if (!part || !part.localName) return null;
    const svg = part.localName.toLowerCase() === "svg" ? part
      : part.classList.contains("art") ? part.querySelector(":scope > svg") : null;
    return svg && pictureParts(svg) ? svg : null;
  }

  function readPicture(svg) {
    const parts = pictureParts(svg);
    if (!parts) return null;
    const number = (element, name, fallback) => clampNumber(parseFloat(element.getAttribute(name)), -1e6, 1e6, fallback);
    const frequency = (parts.noise.getAttribute("baseFrequency") || "").trim().replace(/[\s,]+/g, " ");
    const octaves = number(parts.noise, "numOctaves", 1);
    const surface = Object.keys(SURFACES).find((name) => SURFACES[name].frequency === frequency && SURFACES[name].octaves === octaves) || "";
    return {
      seed: number(parts.noise, "seed", 0), surface, frequency, octaves,
      azimuth: number(parts.light, "azimuth", 0), elevation: number(parts.light, "elevation", 0),
      depth: number(parts.lighting, "surfaceScale", 1),
    };
  }

  /**
   * Changes one thing about a picture. Every value is a number held inside limits or a name
   * from the list of surfaces, so nothing typed or planted can reach the page as markup. The
   * picture as it was first made is kept on the drawing, so it can be put back.
   */
  function writePicture(svg, name, value) {
    const parts = pictureParts(svg);
    if (!parts) return false;
    const before = readPicture(svg);
    const isNumber = value !== "" && value !== null && Number.isFinite(Number(value));
    if (name !== "surface" && !isNumber) return false;
    if (name === "surface") {
      if (!Object.prototype.hasOwnProperty.call(SURFACES, value)) return false;
      parts.noise.setAttribute("baseFrequency", SURFACES[value].frequency);
      parts.noise.setAttribute("numOctaves", String(SURFACES[value].octaves));
    } else if (name === "seed") {
      parts.noise.setAttribute("seed", String(Math.round(clampNumber(value, 0, 9999, before.seed))));
    } else if (name === "azimuth") {
      parts.light.setAttribute("azimuth", String(Math.round(clampNumber(value, 0, 360, before.azimuth))));
    } else if (name === "elevation") {
      parts.light.setAttribute("elevation", String(Math.round(clampNumber(value, 5, 85, before.elevation))));
    } else if (name === "depth") {
      parts.lighting.setAttribute("surfaceScale", String(Math.round(clampNumber(value, 1, 120, before.depth))));
    } else {
      return false;
    }
    if (!svg.hasAttribute(PICTURE_RESET)) svg.setAttribute(PICTURE_RESET, JSON.stringify(before));
    return true;
  }

  /** Puts a picture back as it was first made. The record is read as numbers again, so a planted one changes nothing it should not. */
  function resetPicture(svg) {
    const parts = pictureParts(svg);
    if (!parts || !svg.hasAttribute(PICTURE_RESET)) return false;
    let first = null;
    try { first = JSON.parse(svg.getAttribute(PICTURE_RESET)); } catch (error) { first = null; }
    // A record that cannot be read is left where it is and the picture is not touched, so the
    // page never changes without a version being saved for it.
    if (!first || typeof first !== "object") return false;
    if (first.frequency === "") parts.noise.removeAttribute("baseFrequency");
    else if (typeof first.frequency === "string" && FREQUENCY.test(first.frequency)) parts.noise.setAttribute("baseFrequency", first.frequency);
    parts.noise.setAttribute("numOctaves", String(Math.round(clampNumber(first.octaves, 1, 8, 3))));
    for (const name of ["seed", "azimuth", "elevation", "depth"]) writePicture(svg, name, first[name]);
    svg.removeAttribute(PICTURE_RESET);
    return true;
  }

  // ---------------------------------------------------------------- photo frames

  // An image with nothing to show: a drawing with no marks in it.
  const EMPTY_IMAGE = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciLz4=";

  /**
   * A photo frame is an image with no source yet. A browser draws a broken-picture mark in
   * one, so each is given an empty image to show until the owner puts a photograph in.
   */
  function fillEmptyFrames(doc) {
    let filled = 0;
    for (const image of doc.querySelectorAll("img")) {
      if ((image.getAttribute("src") || "").trim()) continue;
      image.setAttribute("src", EMPTY_IMAGE);
      filled += 1;
    }
    return filled;
  }

  // ---------------------------------------------------------------- building in parts

  /**
   * The planned sections as the body requests write them: one section to a request, so
   * each has the whole of a reply to itself. A direction with no usable plan gets one
   * request that is told to choose the sections itself.
   */
  function sectionGroups(sections) {
    const planned = (Array.isArray(sections) ? sections : []).filter((section) => section && typeof section.name === "string" && section.name.trim()).slice(0, 10);
    if (!planned.length) return [[{ name: "The whole page", job: "Every section the rules call for, the hero first.", layout: "your choice, following the rules", content: "as the direction describes" }]];
    return planned.map((section) => [section]);
  }

  // Where the first part of a build leaves room for the hero's visual, which a request of its own then writes.
  const VISUAL_PLACE = /<div\b[^>]*\bdata-visual-here\b[^>]*>\s*<\/div>/i;
  const hasVisualPlace = (html) => VISUAL_PLACE.test(String(html || ""));

  /** Puts the hero's visual, written by its own request, into the place the first part left for it. */
  function placeVisual(opening, visual) {
    const written = balanced(String(visual || "").replace(/^\s*```[a-z]*\s*/i, "").replace(/\s*```\s*$/, "").replace(/<\/?(?:html|head|body)\b[^>]*>/gi, ""));
    // A function as the replacement, so a dollar sign in the visual is never read as a pattern.
    return String(opening || "").replace(VISUAL_PLACE, () => written);
  }

  /**
   * One part of a build with every element closed. A reply that was cut off stops inside
   * an element, and the parts after it would be written inside that element. Parsing it
   * and writing it out again closes what was left open, so the next part starts clean.
   */
  function balanced(html) {
    const holder = new DOMParser().parseFromString("<!doctype html><html><head></head><body><template>" + String(html || "").replace(/<\/template\s*>/gi, "") + "</template></body></html>", "text/html").querySelector("template");
    return holder ? holder.innerHTML : "";
  }

  /**
   * What a body request is told about the parts already written, in place of the parts
   * themselves: which sections exist, how each was composed and which ground it took.
   * It is a few lines however long the page has grown, so a late request is no larger
   * than an early one.
   */
  function buildDigest(sections, written) {
    const done = (Array.isArray(sections) ? sections : []).slice(0, written);
    if (!done.length) return "";
    return "ALREADY WRITTEN after the hero, in this order. Do not write any of these again, and do not repeat a composition's look: build this one differently from the ones before it.\n" +
      done.map((section) => "- #" + section.id + ": " + String(section.composition || "").slice(0, 30) + ", ground " + (section.ground || "plain") +
        (section.head ? ', headed "' + String(section.head).slice(0, 80) + '"' : "")).join("\n");
  }

  /**
   * The sections from one body reply, without any fence or words around them. Only the
   * first part may open the body and only the last may close it, whatever the reply did.
   */
  function sectionsOf(text, isFirst, isLast) {
    let html = text.replace(/^\s*```[a-z]*\s*/i, "").replace(/\s*```\s*$/, "");
    const opening = /<body[^>]*>/i.exec(html);
    if (opening) {
      // Rules a part wrote ahead of its body tag are kept. Anything else before the tag
      // is a restart of the page and is dropped.
      const sheets = (html.slice(0, opening.index).match(/<style[\s\S]*?<\/style>/gi) || []).join("\n");
      html = (isFirst ? opening[0] + "\n" : "") + sheets + html.slice(opening.index + opening[0].length);
    } else if (isFirst) html = "<body>\n" + html;
    const closing = html.search(/<\/body\s*>|<\/html\s*>/i);
    if (closing >= 0) html = html.slice(0, closing);
    return isLast ? html + "\n</body></html>" : html;
  }

  /** The page as it leaves the tool: no ids, no edit records, and hover tilt carried by a class. */
  async function cleanExport(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    // The page is cleaned once more on its way out, so a saved file does not rest on its script rule alone.
    sanitiseTree(doc.documentElement);
    for (const element of doc.querySelectorAll("[data-sn-tilt]")) {
      element.classList.add("tilts-on-hover");
      element.removeAttribute("data-sn-tilt");
    }
    for (const sheet of doc.querySelectorAll("style")) {
      if (sheet.id === PREVIEW_SHEET_ID) sheet.remove();
      else if (sheet.id === EFFECTS_SHEET_ID) {
        sheet.textContent = sheet.textContent.split("[data-sn-tilt]").join(".tilts-on-hover");
        sheet.removeAttribute("id");
      }
    }
    for (const element of doc.querySelectorAll("[data-sn], [data-sn-set], [" + PICTURE_RESET + "]")) {
      element.removeAttribute("data-sn");
      element.removeAttribute("data-sn-set");
      element.removeAttribute(PICTURE_RESET);
    }
    // The credit line is written again from what the page uses now, so a saved file never leaves without it.
    writeCredits(doc);
    writeIcons(doc);
    const missing = await embedUploadedImages(doc);
    await unlockForExport(doc);
    return { html: serialise(doc), missing };
  }

  window.SiteNotesCore = {
    MAXIMUM_VERSIONS, MAXIMUM_DOCUMENT_BYTES, NOTES_BATCH_CHARACTERS, EDIT_PAUSE_MILLISECONDS, DEMONSTRATION, SELF_TEST,
    STORE_NAME, EFFECTS_SHEET_ID, PREVIEW_SHEET_ID, FONTS, TYPE_PAIRINGS, FILTERS, TRANSFORMS,
    byId, make, fill, newId, byteLength, describe, clock, plural,
    isSafeImageSource, cleanCss, sanitiseTree, sanitiseDocument, sanitiseFragment, serialise,
    stampParts, findPart, stripPartIds, groupNotes, batchItems, checkRewrites, requestRewrites,
    pruneVersions, neighbourVersion, messageFor, saveFailureMessage, createMemoryStore, createAccountStore,
    isHex, hexToRgb, rgbToHex, readColour, writeColour, contrast, hexToOklch, oklchToHex, randomisePalette,
    readRootDeclarations, writeRootDeclaration, readPalette, readFontTokens, fontStack, ensureFont,
    clampNumber, gradientCss, readGradient, shadowCss, readShadow, composeFunctions, readFunctions, isSize,
    setPartStyle, resetPart, duplicatePart, movePart, syncEffects, cleanExport, sectionGroups, sectionsOf,
    PAGE_LIMITS, GROUNDS, hasVisualPlace, placeVisual, balanced, buildDigest,
    SCALES, dealScale, DETAILS, GLOWS, dealDetail, ICON_NAMES, iconImage, writeIcons, HERO_FORMS, heroForm, heroIsBuilt, subjectSheet, ownAccent, shouldAsk, withAnswers, FRAMES, frameOf, chooseFrame, stampFrame,
    kitOf, settleKitPlan, kitBody, freeOf, settleFreePlan, arrangementFor, showpieceFor, tellsOf, tellCounts, takeOutTells, tieToPalette, plainColour, picturesNamed, readSight, settleSight, sightOf, SIGHT_SHEET, SIGHT_MOST, leanerEffort, unfinishedPage, upToBody, headOf, pageCount, buildMinutes, buildSummary, noteWork, coloursNamed, settlePages, sharedParts, joinSiteStyles, unfinishedLaterPage, zipStore, siteEntries, holdForEditing, resultLinks, sameSite, shownAddress, settleSearches, settlePicks, settleResearch,
    linkedFaces, splitFontLinks, faceReport, drawIcons, tieScrollMotion, findOverlaps, measureOverlaps, MEASURE_SIZES, depthCounts,
    Guides, JOBS, MATERIALS, materialOf, imageryShare, SHADERS, dealShader, dealSecond, colourName, SEAMS, dealSeam, dealPlaces, offeredGrounds,genreOf, dealThemes, drawPlan, recentPicks, findTheme, findShape, settlePlan,
    COLOURWAYS, colourwaysFor, dealColourway, findColourway, recolourTokens, recolourPage, groundsOf, refreshGrounds, toneOf, PICTURE_TAGS, shortlistPictures, searchPictures,
    EDIT_MODE, MOTION_LEVELS, motionLevel, dealFace, dealtTheme, previewPage, themeStyles, pageStyles, pageHead, photoLibrary, usedPhotos, writeCredits, checkPage, SURFACES, findPicture, readPicture, writePicture, resetPicture, EMPTY_IMAGE, fillEmptyFrames, STOCK_PHOTOS, isStockPhoto,
  };
})();
