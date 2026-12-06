/*
 * Opal: the one script a built site may carry.
 *
 * A built site asks for motion with data attributes, and most of it is plain CSS that
 * follows the scroll. This script does the two things CSS cannot.
 *
 * It reads where the pointer is, and writes that, as two numbers from -1 to 1, onto each
 * element marked data-pointer. The page's own CSS decides what to do with them.
 *
 * It sets type in motion. A heading marked data-split is cut into words, lines or letters,
 * and each piece rises from behind a mask as the heading comes onto the screen.
 *
 * It draws living grounds. A section marked data-shader gets a field drawn behind it: a
 * slow liquid light, a turning form, dots that swell round the pointer, or drifting ribbons,
 * in the page's own colours. The four programs are written in this script and nowhere else.
 *
 * It runs a value down the page. A page built round a span of time, a document or a route
 * marks its beats with a number, and a readout, a level and a list of stops follow the
 * number at the reader's place. It also works the pick lists: press the third button, see
 * the third pane.
 *
 * Nothing a site's markup says is ever run. An attribute's value is compared with the few
 * words this script knows and is otherwise ignored, the pieces of a heading are made from
 * its own text as text, and the only other things written are numbers worked out here.
 * The beats of a run are the one value read from the page, and they are read as numbers
 * and times and as nothing else.
 *
 * Nothing is hidden unless this script is running: every hidden starting state in the
 * stylesheet waits for the class sn-live, which only this script adds. A page whose script
 * did not run shows its headings whole.
 *
 * In the editor the page cannot run script, so the tool runs this from outside, in
 * Preview only, on a copy of the page. A saved file carries the same script, and a rule in
 * the file's head allows that one script and no other.
 */
window.SiteNotesMotion = (function () {
  "use strict";

  /**
   * Follows the pointer and sets the type in motion on one page. Returns a function that
   * stops both and puts every heading back as it was written. It does nothing for a
   * visitor whose computer asks for less motion. `play` is for the editor's Preview, where
   * the owner can ask to see the motion anyway. A saved file never passes it.
   */
  function follow(page, play) {
    var view = page.defaultView;
    if (!view) return function () {};
    // A visitor whose computer asks for less motion still gets what follows their own hand: the scroll run and
    // the pick lists. Everything that moves by itself waits for the check further down.
    var calm = !play && view.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Frames are asked of the window this script itself runs in. In the editor's Preview that is the tool's own
    // window: the page's window is locked, and refuses to run anything, even on the tool's behalf.
    var framed = typeof requestAnimationFrame === "function";
    function nextFrame(work) {
      return framed ? requestAnimationFrame(work) : setTimeout(work, 16);
    }
    function stopFrame(asked) {
      if (framed) cancelAnimationFrame(asked);
      else clearTimeout(asked);
    }

    // ---- The scroll run.
    // A page built round a span (a day, a document, a route) marks each beat with data-at. Parts of the page then
    // follow the value at the reader's place: a readout shows it, a part is switched on between two values, a
    // level rises and falls between marked points, and a list of stops marks the beat in view.
    // This is the one place a value written on the page is read. It is read as numbers and as nothing else: a
    // word that is not a number or a time is dropped. So a page can make this script show a number, and can
    // never make it run or write anything of the page's own.
    // A run of clock times can pass midnight. A time more than half a day before the first beat's is the next day's.
    var dayStart = null;
    var firstWasClock = false;
    function numbersAt(part, name) {
      // A field inside a form can stand in for the form's own methods, so the browser's own is called.
      // Only the start of a long value is looked at, so a page cannot make this work through a huge one.
      var words = String(Element.prototype.getAttribute.call(part, name) || "").slice(0, 600).split(/[\s,]+/);
      var found = [];
      for (var each = 0; each < words.length && found.length < 40; each += 1) {
        var clock = /^(\d{1,2}):(\d{2})$/.exec(words[each]);
        var value = clock ? Number(clock[1]) * 60 + Number(clock[2]) : /^-?\d+(\.\d+)?$/.test(words[each]) ? Number(words[each]) : NaN;
        if (clock && dayStart !== null && value < dayStart - 720) value += 1440;
        if (isFinite(value) && !found.length) firstWasClock = Boolean(clock);
        if (isFinite(value)) found.push(value);
      }
      return found;
    }
    function asTime(value) {
      var minutes = Math.round(value);
      var hours = Math.floor(minutes / 60) % 24;
      return (hours < 10 ? "0" : "") + hours + ":" + (minutes % 60 < 10 ? "0" : "") + (minutes % 60);
    }
    var root = page.documentElement;
    // A field inside a form can stand in for the form's own list of classes, so the list is always asked of the browser.
    var classesOf = Object.getOwnPropertyDescriptor(Element.prototype, "classList").get;
    function mark(part, name, on) {
      classesOf.call(part).toggle(name, on);
    }
    var misplaced = false;
    var beats = [];
    var readouts = [];
    var switched = [];
    var levels = [];
    var stops = [];
    var runAsked = 0;
    function bindRun() {
      var found = page.querySelectorAll("[data-run-read]:not(form)");
      var each;
      readouts = [];
      for (each = 0; each < found.length; each += 1) readouts.push({ part: found[each], time: found[each].matches('[data-run-read="time"]'), written: found[each].textContent });
      found = page.querySelectorAll("[data-from]:not(form), [data-until]:not(form)");
      switched = [];
      for (each = 0; each < found.length; each += 1) switched.push({ part: found[each], from: numbersAt(found[each], "data-from")[0], until: numbersAt(found[each], "data-until")[0] });
      found = page.querySelectorAll("[data-level]:not(form)");
      levels = [];
      for (each = 0; each < found.length; each += 1) {
        // A level is written as pairs: a value on the run, then how full the part is there, from 0 to 1.
        var points = numbersAt(found[each], "data-level");
        if (points.length >= 2) levels.push({ part: found[each], points: points });
      }
      found = page.querySelectorAll("[data-run-stops] a");
      stops = [];
      for (each = 0; each < found.length; each += 1) stops.push({ link: found[each], mark: found[each].parentNode && found[each].parentNode.matches("li") ? found[each].parentNode : found[each], beat: -1 });
    }
    function placeBeats() {
      var marked = page.querySelectorAll("[data-at]:not(form)");
      var tall = view.innerHeight;
      var most = Math.max(0, root.scrollHeight - tall);
      var last = 0;
      var each;
      beats = [];
      for (each = 0; each < marked.length && beats.length < 60; each += 1) {
        var box = marked[each].getBoundingClientRect();
        var value = numbersAt(marked[each], "data-at");
        // A beat that is not on the page (hidden at this width, say) takes no part.
        if (!value.length || (!box.width && !box.height)) continue;
        // The first beat is the top of the page. Each later one is reached when its top is a third of the way down the window.
        var place = beats.length ? Math.min(most, Math.max(last + 1, box.top + view.scrollY - tall * 0.32)) : 0;
        last = place;
        beats.push({ part: marked[each], value: value[0], place: place });
      }
      for (each = 0; each < stops.length; each += 1) {
        stops[each].beat = -1;
        for (var at = 0; at < beats.length; at += 1) {
          // A stop is tied to its beat by comparing the two names. Neither is written anywhere.
          if (beats[at].part.id && stops[each].link.hash === "#" + beats[at].part.id) stops[each].beat = at;
        }
      }
    }
    function runTo() {
      runAsked = 0;
      // The beats are placed again here and not as each picture loads, so a page of many pictures is laid out once a frame.
      if (misplaced) {
        misplaced = false;
        placeBeats();
      }
      if (!beats.length) return;
      var place = view.scrollY;
      var now = 0;
      var each;
      while (now < beats.length - 1 && beats[now + 1].place <= place) now += 1;
      var here = beats[now];
      var next = beats[now + 1];
      var value = next ? here.value + (next.value - here.value) * Math.max(0, Math.min(1, (place - here.place) / (next.place - here.place))) : here.value;
      root.style.setProperty("--run", value.toFixed(2));
      for (each = 0; each < readouts.length; each += 1) {
        var shown = readouts[each].time ? asTime(value) : String(Math.round(value));
        // Written only when it changes, so a still page is not rewritten every frame.
        if (readouts[each].shown !== shown) readouts[each].part.textContent = readouts[each].shown = shown;
      }
      for (each = 0; each < switched.length; each += 1) {
        var gate = switched[each];
        mark(gate.part, "is-on", (gate.from === undefined || value >= gate.from) && (gate.until === undefined || value < gate.until));
      }
      for (each = 0; each < levels.length; each += 1) {
        var points = levels[each].points;
        var full = points[1];
        for (var pair = 0; pair + 3 < points.length; pair += 2) {
          if (value < points[pair]) continue;
          // Two points at one value are a step, not a slope.
          full = value >= points[pair + 2] || points[pair + 2] <= points[pair] ? points[pair + 3] : points[pair + 1] + (points[pair + 3] - points[pair + 1]) * (value - points[pair]) / (points[pair + 2] - points[pair]);
        }
        levels[each].part.style.setProperty("--level", Math.max(0, Math.min(1, full)).toFixed(3));
      }
      for (each = 0; each < stops.length; each += 1) {
        mark(stops[each].mark, "is-now", stops[each].beat === now);
        mark(stops[each].mark, "is-past", stops[each].beat > -1 && stops[each].beat < now);
      }
    }
    function runSoon() {
      if (!runAsked) runAsked = nextFrame(runTo);
    }
    function runAgain() {
      misplaced = true;
      runSoon();
    }

    // ---- Pick lists.
    // A group marked data-group holds buttons marked data-pick and one or more sets of panes marked data-panes.
    // Pressing the third button shows the third pane of each set, and tells a drawing marked data-map which
    // number is chosen. Only the place of a button in its group is used, never anything written on it.
    function choose(group, which) {
      var picks = group.querySelectorAll("[data-pick]:not(form)");
      var sets = group.querySelectorAll("[data-panes]:not(form)");
      var map = group.querySelector("[data-map]:not(form)");
      var each;
      for (each = 0; each < picks.length; each += 1) picks[each].setAttribute("aria-pressed", each === which ? "true" : "false");
      for (each = 0; each < sets.length; each += 1) {
        for (var pane = 0; pane < sets[each].children.length; pane += 1) mark(sets[each].children[pane], "is-on", pane === which);
      }
      if (map) map.setAttribute("data-on", String(which + 1));
    }
    function picked(event) {
      var target = event.target;
      if (!target || target.nodeType !== 1) return;
      var button = Element.prototype.closest.call(target, "[data-pick]");
      var group = button ? Element.prototype.closest.call(button, "[data-group]:not(form)") : null;
      if (!group) return;
      var picks = group.querySelectorAll("[data-pick]:not(form)");
      for (var each = 0; each < picks.length; each += 1) {
        if (picks[each] === button) choose(group, each);
      }
    }
    var groups = page.querySelectorAll("[data-group]:not(form)");
    for (var group = 0; group < groups.length; group += 1) {
      var first = 0;
      var offered = groups[group].querySelectorAll("[data-pick]:not(form)");
      for (var offer = 0; offer < offered.length; offer += 1) {
        if (offered[offer].matches('[aria-pressed="true"]')) first = offer;
      }
      choose(groups[group], first);
    }
    if (groups.length) {
      // Panes are hidden only once this is running, so a page whose script did not run shows every pane.
      root.classList.add("sn-picks");
      page.addEventListener("click", picked);
    }

    var opening = page.querySelector("[data-at]:not(form)");
    if (opening) {
      var openingTime = numbersAt(opening, "data-at");
      if (openingTime.length && firstWasClock) dayStart = openingTime[0];
    }
    bindRun();
    placeBeats();
    if (beats.length) {
      // The same holds for the run: nothing waits on it unless this class is here.
      root.classList.add("sn-run");
      page.addEventListener("scroll", runSoon, { passive: true });
      view.addEventListener("resize", runAgain);
      // A picture that arrives late moves everything under it, so the beats are placed again.
      page.addEventListener("load", runAgain, true);
      // Typefaces that arrive late change the height of every block of words, so the beats are placed again then too.
      if (page.fonts && page.fonts.ready && typeof page.fonts.ready.then === "function") {
        page.fonts.ready.then(function () {
          if (!stopped) runAgain();
        });
      }
      runTo();
    }
    var stopped = false;
    function stopRun() {
      stopped = true;
      page.removeEventListener("click", picked);
      page.removeEventListener("scroll", runSoon);
      view.removeEventListener("resize", runAgain);
      page.removeEventListener("load", runAgain, true);
      if (runAsked) stopFrame(runAsked);
      root.classList.remove("sn-run");
      root.classList.remove("sn-picks");
      root.style.removeProperty("--run");
      for (var each = 0; each < readouts.length; each += 1) readouts[each].part.textContent = readouts[each].written;
    }
    if (calm) return stopRun;

    var waiting = 0;
    var inside = false;
    var pointerX = 0;
    var pointerY = 0;
    function write() {
      waiting = 0;
      // A field named "style" inside a form would stand in for the form's own style, so a form is never followed.
      var marked = page.querySelectorAll("[data-pointer]:not(form)");
      var index;
      // Every box is read before anything is written, so the page is laid out once a frame however many parts are marked.
      var boxes = [];
      for (index = 0; inside && index < marked.length; index += 1) boxes.push(marked[index].getBoundingClientRect());
      for (index = 0; index < marked.length; index += 1) {
        var part = marked[index];
        // With the pointer gone, the numbers are taken away and each part settles where it rests.
        if (!inside) {
          part.style.removeProperty("--mx");
          part.style.removeProperty("--my");
          continue;
        }
        var box = boxes[index];
        // A part that is off the screen is left alone.
        if (box.bottom < 0 || box.top > view.innerHeight) continue;
        var across = (pointerX - (box.left + box.width / 2)) / (view.innerWidth / 2);
        var down = (pointerY - (box.top + box.height / 2)) / (view.innerHeight / 2);
        part.style.setProperty("--mx", Math.max(-1, Math.min(1, across)).toFixed(3));
        part.style.setProperty("--my", Math.max(-1, Math.min(1, down)).toFixed(3));
      }
    }
    function soon() {
      if (waiting) return;
      // Frames set the pace, so the numbers change once for each time the page is drawn.
      waiting = nextFrame(write);
    }
    function moved(event) {
      inside = true;
      pointerX = event.clientX;
      pointerY = event.clientY;
      soon();
    }
    function left(event) {
      if (event.relatedTarget) return;
      inside = false;
      soon();
    }
    page.addEventListener("pointermove", moved, { passive: true });
    page.addEventListener("pointerout", left, { passive: true });

    // ---- Type in motion.
    // The page's own names can stand in for a document's methods, so new elements are made through the browser's own.
    function make(tag) {
      return Document.prototype.createElement.call(page, tag);
    }
    // A letter as a reader sees one: an accent stays on its letter, and a picture character stays whole.
    function letters(word) {
      if (typeof Intl === "object" && typeof Intl.Segmenter === "function") {
        var found = [];
        var segments = new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(word)[Symbol.iterator]();
        for (var step = segments.next(); !step.done; step = segments.next()) found.push(step.value.segment);
        return found;
      }
      return Array.from(word);
    }
    var split = [];
    function cut(heading) {
      var mode = heading.getAttribute("data-split");
      // Only these three words mean anything here. Any other value leaves the heading as it was written.
      if (mode !== "words" && mode !== "lines" && mode !== "letters") return;
      // A heading in or around a form is left alone, and so is one that holds a field or a drawing:
      // a field's text is its value, and a drawing's text is not made of spans.
      if (heading.closest("form") || heading.querySelector("form, textarea, select, svg, template, [data-split]")) return;
      var said = heading.textContent || "";
      // A heading is a line or two. Anything longer is body text, and stays whole.
      if (!said.trim() || said.length > 240) return;
      // Letters are for a short plain headline. One with a link or an accent inside it moves by the word.
      if (mode === "letters" && (said.length > 60 || heading.children.length)) mode = "words";
      var copy = heading.cloneNode(true);
      var texts = [];
      (function gather(node) {
        for (var at = 0; at < node.childNodes.length; at += 1) {
          var child = node.childNodes[at];
          if (child.nodeType === 3) texts.push(child);
          else if (child.nodeType === 1) gather(child);
        }
      })(copy);
      var pieces = [];
      function piece(text) {
        var inner = make("span");
        inner.className = "sn-i";
        inner.textContent = text;
        inner.style.setProperty("--i", String(pieces.length));
        pieces.push(inner);
        return inner;
      }
      for (var at = 0; at < texts.length; at += 1) {
        var parts = texts[at].nodeValue.split(/(\s+)/);
        var built = Document.prototype.createDocumentFragment.call(page);
        for (var each = 0; each < parts.length; each += 1) {
          if (!parts[each]) continue;
          // The space between two words stays a plain space, so a line still breaks where it would.
          if (/^\s+$/.test(parts[each])) {
            built.appendChild(Document.prototype.createTextNode.call(page, parts[each]));
            continue;
          }
          var word = make("span");
          word.className = "sn-w";
          var inWord = mode === "letters" ? letters(parts[each]) : [parts[each]];
          for (var one = 0; one < inWord.length; one += 1) word.appendChild(piece(inWord[one]));
          built.appendChild(word);
        }
        texts[at].parentNode.replaceChild(built, texts[at]);
      }
      if (!pieces.length || pieces.length > 80) return;
      var written = [];
      while (heading.firstChild) written.push(heading.removeChild(heading.firstChild));
      if (mode === "letters") {
        // A reader hears the headline once, whole. The letters are for the eye only.
        var whole = make("span");
        whole.className = "sn-sr";
        // It takes no room and is never seen. The rule is written here and not left to the page's stylesheet,
        // so a page with an older stylesheet cannot show its headline twice.
        whole.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";
        whole.textContent = said;
        var seen = make("span");
        seen.setAttribute("aria-hidden", "true");
        while (copy.firstChild) seen.appendChild(copy.firstChild);
        heading.appendChild(whole);
        heading.appendChild(seen);
      } else {
        while (copy.firstChild) heading.appendChild(copy.firstChild);
      }
      split.push({ heading: heading, written: written, pieces: pieces, lines: mode === "lines" });
    }
    // Words set to move by the line are numbered by the line they fall on, which only the laid-out page knows.
    // Every word is read before any is written, so the page is laid out once however many headings there are.
    var measuring = 0;
    function measure() {
      measuring = 0;
      var found = [];
      var at;
      var each;
      for (at = 0; at < split.length; at += 1) {
        var tops = [];
        for (each = 0; split[at].lines && each < split[at].pieces.length; each += 1) tops.push(Math.round(split[at].pieces[each].parentNode.getBoundingClientRect().top));
        found.push(tops);
      }
      for (at = 0; at < split.length; at += 1) {
        var lines = [];
        for (each = 0; each < found[at].length; each += 1) {
          if (lines.indexOf(found[at][each]) < 0) lines.push(found[at][each]);
          split[at].pieces[each].style.setProperty("--i", String(lines.indexOf(found[at][each])));
        }
      }
    }
    // A window being dragged changes width many times a second. The lines are measured once for each time the page is drawn.
    function resized() {
      if (measuring) return;
      measuring = nextFrame(measure);
    }
    // A form is never a heading. Its fields can stand in for its own properties, so it is not even looked at.
    var headings = page.querySelectorAll("[data-split]:not(form)");
    for (var index = 0; index < headings.length && split.length < 40; index += 1) cut(headings[index]);
    var watcher = null;
    function arrived(entries) {
      for (var at = 0; at < entries.length; at += 1) {
        if (!entries[at].isIntersecting) continue;
        entries[at].target.setAttribute("data-seen", "");
        watcher.unobserve(entries[at].target);
      }
    }
    if (split.length) {
      measure();
      // The lines fall differently once the page's own typefaces have arrived, and again when the window changes width.
      if (page.fonts && page.fonts.ready && typeof page.fonts.ready.then === "function") page.fonts.ready.then(measure);
      view.addEventListener("resize", resized, { passive: true });
      // Only now are the pieces held back: the stylesheet hides nothing until this class is here.
      page.documentElement.classList.add("sn-live");
      if (typeof view.IntersectionObserver === "function") {
        watcher = new view.IntersectionObserver(arrived, { threshold: 0.15 });
        for (index = 0; index < split.length; index += 1) watcher.observe(split[index].heading);
      } else {
        for (index = 0; index < split.length; index += 1) split[index].heading.setAttribute("data-seen", "");
      }
    }

    // ---- Living grounds.
    // A section marked data-shader is given a drawing surface behind its content, and one of the four fields
    // written here is drawn on it in the page's own colours. A field's program is fixed text in this script:
    // the page chooses which by name and supplies nothing else. Where the browser cannot draw one, or draws
    // it too slowly, the section keeps the ground its stylesheet gives it.
    var FIELD_NAMES = ["flow", "orb", "grid", "waves"];
    // How finely each field is drawn, as a share of the screen's own dots. The soft ones need fewest.
    var FIELD_SCALES = [0.6, 0.75, 1, 1];
    var FIELD_HEAD = "precision highp float;uniform vec2 r;uniform float t;uniform float s;uniform vec2 m;uniform vec3 a;uniform vec3 b;uniform vec3 c;" +
      "float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}" +
      "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}" +
      "float fbm(vec2 p){float v=0.,w=.5;for(int i=0;i<4;i++){v+=w*n(p);p=p*2.03+vec2(1.7,9.2);w*=.5;}return v;}";
    var FIELDS = [
      // flow: a slow liquid light, folded on itself twice, that leans a little towards the pointer.
      "void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y;p+=(m-.5)*.3;float tt=t*.05;" +
      "vec2 q=vec2(fbm(p*1.3+tt),fbm(p*1.3-tt+3.1));" +
      "vec2 w=vec2(fbm(p*1.1+2.2*q+vec2(1.7,9.2)+tt*.7),fbm(p*1.1+2.2*q+vec2(8.3,2.8)-tt*.5));" +
      "float f=fbm(p+2.4*w+s*.3);" +
      "vec3 k=mix(a,b,smoothstep(.2,.66,f)*.9);k=mix(k,c,smoothstep(.55,1.,length(w))*.35);" +
      "k+=(h(gl_FragCoord.xy+t)-.5)*.02;gl_FragColor=vec4(k,1.);}",
      // orb: a rounded form with a slow swell, lit from above, that turns with the pointer and the scroll.
      "float d(vec3 p){return (length(p)-1.+.16*sin(p.x*3.+t*.5)*sin(p.y*3.3+t*.4)*sin(p.z*2.7+t*.6))*.8;}" +
      "void main(){vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y)*2.2;if(r.x>r.y)p.x-=.9;else p.y+=.5;" +
      "float ay=(m.x-.5)*1.2+s*.5,ax=(m.y-.5)*.8;" +
      "vec3 o=vec3(0.,0.,3.4),v=normalize(vec3(p,-2.4));" +
      "mat2 ry=mat2(cos(ay),sin(ay),-sin(ay),cos(ay)),rx=mat2(cos(ax),sin(ax),-sin(ax),cos(ax));" +
      "o.xz=ry*o.xz;v.xz=ry*v.xz;o.yz=rx*o.yz;v.yz=rx*v.yz;" +
      "float z=0.,e=1.;for(int i=0;i<40;i++){e=d(o+v*z);if(e<.002||z>7.)break;z+=e;}" +
      "float glow=exp(-max(length(p)-1.05,0.)*2.4)*.35;" +
      "if(e<.01){vec3 q=o+v*z;vec2 u=vec2(.003,0.);vec3 g=normalize(vec3(d(q+u.xyy)-d(q-u.xyy),d(q+u.yxy)-d(q-u.yxy),d(q+u.yyx)-d(q-u.yyx)));" +
      "float l=max(dot(g,normalize(vec3(.5,.8,.6))),0.),f=pow(1.-max(dot(g,-v),0.),3.);" +
      "vec3 k=mix(a,b,.25+.6*l)+c*f*.9+vec3(pow(l,24.))*.25;gl_FragColor=vec4(k,1.);}" +
      "else gl_FragColor=vec4(b*glow,glow);}",
      // grid: a field of dots that swell round the pointer, with a slow ripple going out from it.
      "void main(){float cell=max(r.x,r.y)/46.;vec2 g=gl_FragCoord.xy/cell,f=fract(g)-.5;vec2 at=(floor(g)+.5)*cell;" +
      "float q=distance(at,m*r)/r.y;float wv=sin(q*16.-t*1.4)*.5+.5;" +
      "float rad=.06+.3*smoothstep(.4,0.,q)+.05*wv*smoothstep(.9,0.,q);" +
      "float k=smoothstep(rad,rad-.07,length(f))*(.35+.65*smoothstep(.8,0.,q));" +
      "vec3 col=mix(b,c,smoothstep(.5,0.,q));gl_FragColor=vec4(col*k,k);}",
      // waves: seven fine ribbons that drift across, each at its own pace.
      "void main(){vec2 u=gl_FragCoord.xy/r;float k=0.;for(int i=0;i<7;i++){float fi=float(i);" +
      "float y=.5+.11*sin(u.x*(2.+fi*.6)+t*(.22+fi*.04)+fi*1.3)+(fi-3.)*.075+(m.y-.5)*.02*fi;" +
      "float e=abs(u.y-y);k+=smoothstep(.004,0.,e)*(.5+.07*fi)+smoothstep(.1,0.,e)*.05;}" +
      "k=min(k,1.);vec3 col=mix(b,c,u.x);gl_FragColor=vec4(col*k,k);}"
    ];
    var probe = null;
    // A colour as the browser draws it: red, green, blue and how solid it is, each from 0 to 1.
    // The page writes its colours in forms a field cannot read, so the browser is asked to paint one dot of each.
    function colour(value, spare) {
      if (!probe) probe = make("canvas").getContext("2d", { willReadFrequently: true });
      var asked = String(value || "").trim();
      if (!probe || !asked) return spare;
      probe.fillStyle = "#010203";
      probe.fillStyle = asked;
      // A value the browser does not take as a colour leaves the last one in place.
      if (probe.fillStyle === "#010203" && asked !== "#010203") return spare;
      probe.clearRect(0, 0, 1, 1);
      probe.fillRect(0, 0, 1, 1);
      var dot = probe.getImageData(0, 0, 1, 1).data;
      return [dot[0] / 255, dot[1] / 255, dot[2] / 255, dot[3] / 255];
    }
    function blend(from, to, share) {
      return [from[0] + (to[0] - from[0]) * share, from[1] + (to[1] - from[1]) * share, from[2] + (to[2] - from[2]) * share];
    }
    var stages = [];
    var drawing = 0;
    var began = Date.now();
    function stage(section) {
      var which = FIELD_NAMES.indexOf(section.getAttribute("data-shader"));
      // Three at most on a page: each holds a drawing surface of its own, and a browser allows only so many.
      if (which < 0 || stages.length >= 3 || section.closest("form")) return;
      var surface = make("canvas");
      var gl = surface.getContext("webgl", { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
      if (!gl) return;
      function compiled(kind, source) {
        var made = gl.createShader(kind);
        gl.shaderSource(made, source);
        gl.compileShader(made);
        return made;
      }
      var program = gl.createProgram();
      gl.attachShader(program, compiled(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
      gl.attachShader(program, compiled(gl.FRAGMENT_SHADER, FIELD_HEAD + FIELDS[which]));
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        // A machine that cannot run the field gives its drawing surface back, since a browser allows only so many.
        var spare = gl.getExtension("WEBGL_lose_context");
        if (spare) spare.loseContext();
        return;
      }
      gl.useProgram(program);
      // One triangle that covers the whole surface.
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var corner = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(corner);
      gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
      // The colours are the section's own: the ground it stands on, the ink of its type and the page's accent.
      var style = view.getComputedStyle(section);
      var paper = null;
      for (var up = section; up && !paper; up = up.parentElement) {
        var ground = colour(view.getComputedStyle(up).backgroundColor, null);
        if (ground && ground[3] > 0.5) paper = ground;
      }
      if (!paper) paper = [1, 1, 1, 1];
      var ink = colour(style.color, [0, 0, 0, 1]);
      var accent = colour(style.getPropertyValue("--color-accent"), ink);
      // On a dark ground a field is light added to it, which glows. On a light ground it is a tint laid over it.
      var dark = paper[0] * 0.3 + paper[1] * 0.6 + paper[2] * 0.1 < 0.4;
      function lit(share) {
        return [Math.min(1, paper[0] + accent[0] * share), Math.min(1, paper[1] + accent[1] * share), Math.min(1, paper[2] + accent[2] * share)];
      }
      var tones = [
        // flow: the ground, the light that moves across it, and the deeper pools between.
        dark ? [paper, lit(0.6), blend(paper, [0, 0, 0], 0.5)] : [paper, blend(paper, accent, 0.5), blend(paper, ink, 0.12)],
        // orb: its shaded side, its lit side and the light on its rim.
        [blend(paper, ink, 0.1), accent, blend(accent, [1, 1, 1], 0.55)],
        // grid: the ground, a resting dot and a dot under the pointer.
        [paper, blend(paper, ink, 0.4), accent],
        // waves: the ground, and the two ends of a ribbon.
        [paper, accent, blend(accent, ink, 0.5)]
      ][which];
      gl.uniform3f(gl.getUniformLocation(program, "a"), tones[0][0], tones[0][1], tones[0][2]);
      gl.uniform3f(gl.getUniformLocation(program, "b"), tones[1][0], tones[1][1], tones[1][2]);
      gl.uniform3f(gl.getUniformLocation(program, "c"), tones[2][0], tones[2][1], tones[2][2]);
      surface.className = "sn-stage";
      surface.setAttribute("aria-hidden", "true");
      // The surface lies behind the section's content, and under its pattern and its glow, and fades out at its foot, so a field has no hard lower edge.
      surface.style.cssText = "position:absolute;inset:0;width:100%;height:100%;z-index:-2;pointer-events:none;" +
        "-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent)";
      var entry = {
        section: section, surface: surface, gl: gl, on: typeof view.IntersectionObserver !== "function", gone: false,
        size: gl.getUniformLocation(program, "r"), time: gl.getUniformLocation(program, "t"), scroll: gl.getUniformLocation(program, "s"),
        pointer: gl.getUniformLocation(program, "m"), scale: FIELD_SCALES[which], width: 0, height: 0, mx: 0.5, my: 0.5, last: 0, frames: 0, spent: 0, quickest: Infinity,
        position: section.style.position, isolation: section.style.isolation
      };
      if (style.position === "static") section.style.position = "relative";
      section.style.isolation = "isolate";
      // A surface the browser takes away is not asked for again: the section keeps its own ground.
      surface.addEventListener("webglcontextlost", function () {
        entry.gone = true;
      });
      section.insertBefore(surface, section.firstChild);
      stages.push(entry);
    }
    function draw() {
      drawing = 0;
      var now = Date.now();
      var live = false;
      for (var at = 0; at < stages.length; at += 1) {
        var entry = stages[at];
        if (entry.gone || !entry.on) continue;
        live = true;
        var box = entry.section.getBoundingClientRect();
        var fine = Math.min(view.devicePixelRatio || 1, 1.25) * entry.scale;
        var width = Math.max(2, Math.round(box.width * fine));
        var height = Math.max(2, Math.round(box.height * fine));
        // A very tall section is drawn more coarsely, not with more dots.
        if (width * height > 1500000) {
          var less = Math.sqrt(1500000 / (width * height));
          width = Math.round(width * less);
          height = Math.round(height * less);
        }
        if (width !== entry.width || height !== entry.height) {
          entry.surface.width = entry.width = width;
          entry.surface.height = entry.height = height;
          entry.gl.viewport(0, 0, width, height);
        }
        // The field follows the pointer slowly, and rests at its middle when the pointer is away.
        var across = inside && box.width ? Math.max(0, Math.min(1, (pointerX - box.left) / box.width)) : 0.5;
        var up = inside && box.height ? Math.max(0, Math.min(1, 1 - (pointerY - box.top) / box.height)) : 0.5;
        entry.mx += (across - entry.mx) * 0.06;
        entry.my += (up - entry.my) * 0.06;
        entry.gl.uniform2f(entry.size, width, height);
        entry.gl.uniform1f(entry.time, (now - began) / 1000);
        entry.gl.uniform1f(entry.scroll, (view.scrollY || 0) / Math.max(1, view.innerHeight));
        entry.gl.uniform2f(entry.pointer, entry.mx, entry.my);
        entry.gl.drawArrays(entry.gl.TRIANGLES, 0, 3);
        // A field is slow when its frames take more than 34 thousandths of a second and half as long again as the quickest
        // frame seen, since a screen or a browser that draws only 30 times a second gives every field 33. A slow field is
        // drawn more coarsely, and if it is still slow it is taken away.
        if (entry.last) {
          entry.frames += 1;
          var gap = now - entry.last;
          if (gap > 0) entry.quickest = Math.min(entry.quickest, gap);
          // A long gap is a tab left in the background or the browser busy elsewhere, not a slow field, and is counted as one quick frame.
          if (entry.frames > 20) entry.spent += gap < 250 ? gap : 16;
          var slow = entry.spent / 60 > Math.max(34, entry.quickest * 1.5);
          if (entry.frames === 80) {
            if (slow && entry.scale > 0.4) entry.scale *= 0.6;
            else if (slow) {
              entry.gone = true;
              entry.surface.style.display = "none";
            }
            entry.frames = 0;
            entry.spent = 0;
          }
        }
        entry.last = now;
      }
      if (live) drawing = nextFrame(draw);
    }
    var grounds = page.querySelectorAll("[data-shader]:not(form)");
    for (index = 0; index < grounds.length; index += 1) stage(grounds[index]);
    var looker = null;
    // A field is drawn only while its section is on the screen.
    function looked(entries) {
      for (var at = 0; at < entries.length; at += 1) {
        for (var each = 0; each < stages.length; each += 1) {
          if (stages[each].section !== entries[at].target) continue;
          stages[each].on = entries[at].isIntersecting;
          stages[each].last = 0;
        }
      }
      if (!drawing) drawing = nextFrame(draw);
    }
    if (stages.length) {
      if (typeof view.IntersectionObserver === "function") {
        looker = new view.IntersectionObserver(looked, { threshold: 0 });
        for (index = 0; index < stages.length; index += 1) looker.observe(stages[index].section);
      } else drawing = nextFrame(draw);
    }

    return function () {
      stopRun();
      page.removeEventListener("pointermove", moved);
      page.removeEventListener("pointerout", left);
      view.removeEventListener("resize", resized);
      if (waiting) stopFrame(waiting);
      if (measuring) stopFrame(measuring);
      waiting = measuring = 0;
      // The numbers the pointer set are taken away, so a page saved after the motion stopped does not keep them.
      var pointed = page.querySelectorAll("[data-pointer]:not(form)");
      for (var point = 0; point < pointed.length; point += 1) {
        pointed[point].style.removeProperty("--mx");
        pointed[point].style.removeProperty("--my");
      }
      if (watcher) watcher.disconnect();
      page.documentElement.classList.remove("sn-live");
      if (looker) looker.disconnect();
      if (drawing) stopFrame(drawing);
      for (var one = 0; one < stages.length; one += 1) {
        // The drawing surface is given back to the browser, which allows only so many at once.
        var lose = stages[one].gl.getExtension("WEBGL_lose_context");
        if (lose) lose.loseContext();
        if (stages[one].surface.parentNode) stages[one].surface.parentNode.removeChild(stages[one].surface);
        stages[one].section.style.position = stages[one].position;
        stages[one].section.style.isolation = stages[one].isolation;
      }
      stages = [];
      for (var at = 0; at < split.length; at += 1) {
        var heading = split[at].heading;
        heading.removeAttribute("data-seen");
        while (heading.firstChild) heading.removeChild(heading.firstChild);
        for (var each = 0; each < split[at].written.length; each += 1) heading.appendChild(split[at].written[each]);
      }
      split = [];
    };
  }

  // The same function, as the text a saved file carries. It is written out once, so the
  // hash that allows it is always the hash of exactly this. A browser reads every line
  // ending in a file as a plain new line, so the text is held that way before it is hashed.
  // Every comment in it stands on a line of its own, and those lines are left out of a saved file.
  const SOURCE = ("(" + follow.toString() + ")(document);").replace(/\r\n?/g, "\n").replace(/^[ \t]*\/\/.*\n/gm, "");

  return { follow, SOURCE };
})();
