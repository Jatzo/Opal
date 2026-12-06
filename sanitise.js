/*
 * Opal: cleaning untrusted HTML and CSS. A generated page, a rewrite and a stored version all pass
 * through here before they are shown or saved. Only what is on these allow-lists reaches a page.
 * stock.js is loaded first, because a photograph is allowed only if it is in its list.
 */
window.SiteNotesSanitise = (function () {
  "use strict";

  // The site is shown at full height, where 100vh would mean the whole page. One vh is
  // rewritten as this many pixels, as if the window were 800px tall.
  const PIXELS_PER_VIEWPORT_UNIT = 8;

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
   *   Strings are not found by pairing quotes, since a quote inside a comment, or a string cut short by
   *   a line break, makes a pair that is no string. A character written by its number becomes the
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
      // off the front of an address, and a pattern that did not would be walked past with one space.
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

  return { STOCK_PHOTOS, isStockPhoto, isSafeImageSource, cleanCss, sanitiseTree, serialise, sanitiseDocument, sanitiseFragment };
})();
