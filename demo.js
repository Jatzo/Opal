/*
 * Opal: the example site and the canned replies used when the page is opened
 * outside its host.
 */
window.SiteNotesDemo = (function () {
  "use strict";

  const EXAMPLE_TITLE = "AI cybersecurity tool, an example site";
  const EXAMPLE_DESCRIPTION = "Build an AI cybersecurity tool";

  const EXAMPLE_BRIEF = {
    "name": "AI cybersecurity tool",
    "subject": "A product page for an AI cybersecurity tool that watches systems for threats and shows its evidence, with a free sign-up.",
    "signature": "A machined triage console standing in depth over the drawn night: one flagged event, its evidence lifted forward, and a fader that sets how sensitive the watch is.",
    "hero": {
      "headline": "Threats found, with the evidence",
      "sentence": "It watches your systems and shows why it flagged each thing.",
      "primary_action": "Start free",
      "secondary_action": "See it work",
      "visual": "Settled posture: text on six columns, the product on the other six, centred in the screen, 560px tall or more, in a data-slot marked data-kind=\"product\". Colourway two-in-the-morning (blue-black, amber signal). Ground is the night as CSS only: a sky-to-land gradient with a far low row of lit points drawn from a dotted CSS gradient, no star, moon, canvas or grain. The product is a machined triage console panel (top-to-bottom gradient, edge light, inset bed): a title 'Overnight watch' with sample host example-host-04; three event rows (sample): 'New country login, held for review', 'Lookalike link to example.com, blocked', 'Routine update, ignored'; the first row selected with an amber index line; a vertical fader for sensitivity with a knurled cap and a glowing sunk slot at a sample level of 62 (a real input type=range, role slider, keyboard steps); a small tabular figure showing 62; a pill switch 'Hold risky actions' on. No waveform, no browser bar.",
      "motion": "The text block opens with data-enter-each so the headline, sentence and actions rise in one after another. The visual is a 3D stage: an outer box with data-space and data-pointer, holding one data-tilt object (the triage console panel) at style=\"--rest-y: -16deg; --rest-x: 7deg\". Layers inside the object: data-layer=\"back\" is a dim recessed plate of the same size carrying the lit row of points; data-layer=\"1\" is the machined sensitivity fader panel with its knurled cap and accent glow; data-layer=\"2\" is the evidence card for the selected event (sample host, source, three lines of why it was flagged); data-layer=\"3\" is the amber 'Held for review' pill standing furthest forward. Two parts around the stage float: a small note 'Ignored 41 routine events' (sample) with data-float and a small chip 'Blocked, lookalike link' with data-float=\"slow\". Inside the data-pointer box the evidence card also carries data-shift and the pill data-shift=\"far\" so they slide against each other with the pointer. Still state: the object rests at its angles, every part in place.",
      "photo": ""
    },
    "nav": {
      "links": [
        "Watch",
        "Decide",
        "Report",
        "Questions",
        "Connect"
      ],
      "action": "Start free"
    },
    "sections": [
      {
        "name": "Watch",
        "id": "watch",
        "composition": "Table",
        "head": "1.0 Watch",
        "content": "Heading with the stage number inside the h2, one lead line under it: 'Everything it sees, and what it made of it.' Then a full-width table, four rows of 64px, columns: Time, Source, What it saw, Verdict, tabular figures, the Source column one step heavier. Sample rows, named as sample: 02:14, example-host-04, new country login, held for review; 02:31, mail gateway, link to a lookalike of example.com, blocked; 03:05, build server, token used outside working hours, held for review; 03:48, laptop-12, routine update, ignored. The verdict 'held for review' carries the one amber figure. A hairline rule closes the stage.",
        "motion": "data-reveal on the head block (data-reveal sweeping in once, the first stage), data-stagger on the table body so each row arrives a step behind the one before. Row hover: a hairline draws under the row and the Source name lifts in colour, a transition on opacity and colour only, 200ms.",
        "photo": ""
      },
      {
        "name": "Decide",
        "id": "decide",
        "composition": "Pinned",
        "head": "2.0 Decide",
        "content": "A pinned run of three steps, the head '2.0 Decide' inside the stage with one lead line 'One event, followed from flag to action.' Words on the left, the machined console on the right, each step changing what the console shows. Step one, Spot: 'A login from a country this account has not used. It is flagged at 02:14.' with the console showing the event row selected. Step two, Explain: 'It shows the evidence: the usual hours, the new device, the two failed tries before.' with the evidence card open. Step three, Hold: 'The action waits for you. Approve it, or leave it held.' with the amber Approve and Leave held pills lit, and the sensitivity fader at its sample level. All values are sample. A thin accent bar under the stage fills across the scene.",
        "motion": "A pinned scene: <section data-scene=\"3\"> holding one <div data-stage>. Inside the stage two data-steps parents: the first holds the three text steps (Spot, Explain, Hold), the second holds the three console states, each child a data-step, so the first of each shows together, then the second, then the third. The console sits in a data-space box and carries data-scene-turn, so the machined panel turns slowly across the whole scene. A thin bar with data-scene-progress fills across the scene. The stage is laid out to fit 800px by 1280px with the head inside it, and the section is static and stacked under 60rem.",
        "photo": ""
      },
      {
        "name": "Report",
        "id": "report",
        "composition": "Showcase",
        "head": "3.0 Report",
        "content": "Head '3.0 Report' and one lead line 'A morning summary you can read in a minute.' Then one visual across all twelve columns, 560px tall or more: the morning report built as a standing object on the night ground. Faces of the object (sample values): a summary face 'Overnight, example-host-04 and 11 others: 3 held for review, 1 blocked, the rest ignored'; a log face with four tabular lines of timestamps and verdicts; an evidence face with one event's reasons. Two small parts stand forward of it: a pill 'Approve all held' and a tab figure 'Sensitivity 62'. Marked as sample for the owner to replace.",
        "motion": "data-reveal on the head block. The report object is a data-turn object inside a data-space box with --turn: 24deg, so it turns from one side to the other as the page scrolls past it. Its layers: data-layer=\"back\" the dim recessed plate, data-layer=\"1\" the summary face, data-layer=\"2\" the log face, data-layer=\"3\" the forward pill. The whole stage sits in a wrapper that carries data-reveal=\"clip\" and the forward figure sits in its own wrapper with data-parallax=\"fast\" so that part drifts faster than the rest as the page scrolls (there is no photograph on this page, so the drift goes on a part). No data-reveal, data-enter or data-parallax goes on the data-turn or data-layer elements themselves.",
        "photo": ""
      },
      {
        "name": "Statement",
        "id": "principle",
        "composition": "Statement",
        "head": "",
        "content": "One sentence at the section-head size across ten columns, in two or three lines, inside one span: 'It shows its evidence, and it does only what you let it.' One quiet hairline beneath. No attribution, no action.",
        "motion": "data-read on the element that holds the statement, with all the words in one span inside it: the words start pale and take their ink line by line as the reader scrolls past. Once a page.",
        "photo": ""
      },
      {
        "name": "Questions",
        "id": "questions",
        "composition": "Rows",
        "head": "Questions",
        "content": "The head block on columns 1 to 4, rows on 5 to 12, each row a <details> with the question as its summary, the first open. Rows (sample answers for the owner to replace): 'Does it act on its own?' 'Only where you allow it. Everything else waits for you.'; 'Can I see why it flagged something?' 'Every flag comes with its evidence.'; 'Will it bury me in alerts?' 'You set how sensitive it is, and it tells you what it ignored.'; 'Does it replace my team?' 'No. It does the watching. People decide.' Each row 72 to 120px, parted by hairlines, title at item-title size.",
        "motion": "data-reveal on the head block, data-stagger on the rows so each arrives a step behind the one before. A hover on a row draws its hairline in the accent, and the open marker turns with a transform, 200ms.",
        "photo": ""
      },
      {
        "name": "Connect",
        "id": "connect",
        "composition": "Split",
        "head": "4.0 Connect",
        "content": "The closing section, the code sample. Text on columns 1 to 5: head '4.0 Connect', one lead line 'Point it at a host and read what it finds.', and the one primary action 'Start free' (the same words as the nav and the hero). On columns 6 to 12 a code block, 440px tall or more, in the machined panel surface with an inset outline, mono only because the code is the material. Sample code, marked as sample: a curl call to https://api.example.com/v1/watch with an Authorization header from $TOKEN and a JSON body naming source example-host-04 and sensitivity 62, then a sample response with an id, status 'watching' and an empty 'held' list. No named integrations, no install count.",
        "motion": "data-reveal on the head block and action, data-reveal=\"clip\" on the code block so it wipes in from the top. A blinking caret at the end of the sample response is a CSS @keyframes on opacity only, inside @media (prefers-reduced-motion: no-preference), still state a steady caret. The primary action has hover lift and a 1px press.",
        "photo": ""
      }
    ],
    "footer": "A mast footer: the wordmark 'AI cybersecurity tool' set large in the display face over a hairline, then the page's real links (Watch, Decide, Report, Questions, Connect) and the Start free action, then a single legal line with the year left as the owner's to fill. No photo credit written, no newsletter. The footer carries data-reveal.",
    "changed": "The deal says the hero leads with the price and puts sign up beside the price. The description gives no price and none may be invented, so the hero leads with the product console instead and the action sits in the hero and in the closing code section. Also, no photograph is used: nothing on the list is clearly this product's own, so the page is built from type, the product and the theme, and the drift (data-parallax) goes on a part of the report object. The colourway is two-in-the-morning.",
    "job": "sign up",
    "material": "product",
    "audience": "Security engineers and small security teams who want an AI tool that watches for threats and who care about accuracy, noise and control.",
    "real": [
      "The product is an AI cybersecurity tool"
    ],
    "absent": [
      "customer logos",
      "quotes or testimonials",
      "detection rates or other performance figures",
      "pricing",
      "named integrations",
      "compliance certifications",
      "founder or team names"
    ],
    "picks": {
      "shape": "Narrative Workflow",
      "hero": "Settled",
      "nav": "slab",
      "footer": "mast",
      "opener": "Table",
      "skip": [
        "Steps",
        "Grid"
      ],
      "lead": "the price",
      "action": "sign up in the hero and beside the price",
      "native": [
        "the product at work as a Pinned run",
        "a code sample or the integration",
        "questions as rows"
      ],
      "close": "the code sample",
      "job": "sign up",
      "material": "product",
      "genre": "atmospheric",
      "theme": "ribbon",
      "themeName": "Ribbon",
      "axes": "light/grotesk-sans/chromatic-teal",
      "dealt": [
        "ribbon",
        "kiln",
        "darkroom"
      ],
      "face": "Funnel Display",
      "motion": "full",
      "photos": []
    }
  };

  // The marker between the runs of sections is where the stand-in splits the body, so the
  // canned build arrives in the same parts as a real one.
  const EXAMPLE_PARTS_SOURCE = `<!doctype html>
<html lang="en" data-sn-mode="edit">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI cybersecurity tool</title>
<meta name="description" content="A product page for an AI cybersecurity tool that watches systems for threats and shows its evidence, with a free sign-up.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400;500&amp;family=Figtree:wght@400;500&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap">
<style>
:root {
  color-scheme: light;
  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;
  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;
  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);
  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;
  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);
  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;
  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;
  --color-paper: oklch(98.2% 0.008 82); --color-paper-2: oklch(95.8% 0.011 82); --color-paper-3: oklch(92.3% 0.014 82);
  --color-ink: oklch(18% 0.006 80); --color-ink-2: oklch(30% 0.008 80); --color-muted: oklch(47% 0.012 80);
  --color-rule: oklch(89.5% 0.011 82); --color-rule-2: oklch(93.5% 0.009 82);
  --color-accent: oklch(44% 0.075 190); --color-accent-soft: oklch(92% 0.028 190); --color-accent-ink: oklch(98% 0.006 85); --color-focus: oklch(52% 0.09 190);
  --color-band: oklch(26% 0.045 195); --color-band-ink: oklch(94% 0.012 85);
  --color-slot: oklch(69% 0.07 80);
  --metal-hi: oklch(97% 0.006 85); --metal-lo: oklch(85% 0.01 85);
  --edge-light: inset 0 1px 0 oklch(100% 0 0 / 0.5);
  --shadow-part: 0 1px 0 oklch(20% 0.01 80 / 0.25), 0 10px 18px -6px oklch(20% 0.01 80 / 0.3);
  --shadow-panel: 0 1px 0 oklch(20% 0.01 80 / 0.2), 0 24px 48px -16px oklch(20% 0.02 80 / 0.35);
  --font-display: "Funnel Display", ui-sans-serif, system-ui, sans-serif; --font-body: "Figtree", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: "JetBrains Mono", ui-monospace, monospace;
  --radius-card: 20px; --radius-part: 6px; --radius-pill: 999px; --rule-hair: 1px;
  --shadow-card: none;
  --tracking-display: -0.035em; --display-weight: 400;
}
*, *::before, *::after { box-sizing: border-box; }
html, body { overflow-x: clip; }
html { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }
body { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }
::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }
:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }
a { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }
h1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }
h1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }
.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }
p { margin: 0; text-wrap: pretty; }
p:not([class]) { max-width: 65ch; }
img, video { max-width: 100%; height: auto; display: block; }
svg { display: block; }
[hidden] { display: none !important; }
button, input, select, textarea { font: inherit; }
.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }
.num, .figure, td.num { font-variant-numeric: tabular-nums; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }
[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }
[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }
@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }
@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }
@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }
[data-slot] > img { filter: saturate(0.65) contrast(0.97) sepia(0.14); }
.display-s { font-size: var(--text-display-s); }
.fill { color: var(--color-muted); outline: 1px dashed var(--color-muted); outline-offset: 3px; }
.photo-credits { max-width: none; margin-top: var(--space-lg); font-size: var(--text-xs); color: var(--color-muted); }
.photo-credits a { color: inherit; }
[data-space] { perspective: 1400px; perspective-origin: 50% 40%; }
[data-tilt], [data-turn], [data-scene-turn] { transform-style: preserve-3d; transform: rotateY(var(--rest-y, -14deg)) rotateX(var(--rest-x, 6deg)); }
[data-layer] { transform: translateZ(var(--depth, 40px)); }
[data-layer="2"] { --depth: 80px; } [data-layer="3"] { --depth: 120px; } [data-layer="4"] { --depth: 170px; } [data-layer="back"] { --depth: -60px; }
@keyframes sn-rise { from { opacity: 0; transform: translateY(calc(48px + var(--i, 0) * 28px)); } }
@keyframes sn-fade { from { opacity: 0; } }
@keyframes sn-left { from { opacity: 0; transform: translateX(-72px); } }
@keyframes sn-right { from { opacity: 0; transform: translateX(72px); } }
@keyframes sn-scale { from { opacity: 0; transform: scale(0.86); } }
@keyframes sn-clip { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0); } }
@keyframes sn-drift { from { translate: 0 var(--drift, 40px); } to { translate: 0 calc(var(--drift, 40px) * -1); } }
@keyframes sn-turn { from { transform: rotateY(calc(var(--turn, 30deg) * -1)) rotateX(10deg); } to { transform: rotateY(var(--turn, 30deg)) rotateX(-4deg); } }
@keyframes sn-step-in { from { opacity: 0; translate: 0 40px; } }
@keyframes sn-step-out { to { opacity: 0; translate: 0 -40px; } }
@keyframes sn-float { 50% { translate: 0 -12px; } }
@keyframes sn-slide { to { translate: -50% 0; } }
@keyframes sn-grow { from { scale: 0 1; } }
@keyframes sn-read { from { background-size: 0% 100%; } }
@media (prefers-reduced-motion: no-preference) {
  [data-enter], [data-enter-each] > * { animation: sn-rise 0.9s var(--ease-out, ease-out) both; animation-delay: calc(var(--i, 0) * 0.09s); }
  [data-enter="fade"] { animation-name: sn-fade; } [data-enter="scale"] { animation-name: sn-scale; } [data-enter="clip"] { animation-name: sn-clip; animation-duration: 1.2s; }
  :is([data-stagger], [data-enter-each]) > :nth-child(2) { --i: 1; } :is([data-stagger], [data-enter-each]) > :nth-child(3) { --i: 2; } :is([data-stagger], [data-enter-each]) > :nth-child(4) { --i: 3; }
  :is([data-stagger], [data-enter-each]) > :nth-child(5) { --i: 4; } :is([data-stagger], [data-enter-each]) > :nth-child(6) { --i: 5; } :is([data-stagger], [data-enter-each]) > :nth-child(n + 7) { --i: 6; }
  [data-float] { animation: sn-float 7s ease-in-out infinite; }
  [data-float="slow"] { animation-duration: 11s; animation-delay: -4s; }
  [data-marquee] { overflow: clip; }
  [data-marquee] > * { display: flex; width: max-content; animation: sn-slide 36s linear infinite; }
  [data-marquee]:hover > *, [data-marquee]:focus-within > * { animation-play-state: paused; }
  [data-pointer] [data-tilt], [data-pointer][data-tilt] { transform: rotateY(calc(var(--rest-y, -14deg) + var(--mx, 0) * 12deg)) rotateX(calc(var(--rest-x, 6deg) - var(--my, 0) * 9deg)); transition: transform 0.3s var(--ease-out, ease-out); }
  [data-pointer] [data-shift] { translate: calc(var(--mx, 0) * 18px) calc(var(--my, 0) * 12px); transition: translate 0.3s var(--ease-out, ease-out); }
  [data-pointer] [data-shift="far"] { translate: calc(var(--mx, 0) * -34px) calc(var(--my, 0) * -22px); }
  @supports (animation-timeline: view()) {
    [data-reveal], [data-stagger] > * { animation: sn-rise linear both; animation-timeline: view(); animation-range: entry 0% entry 80%; }
    [data-reveal="fade"] { animation-name: sn-fade; } [data-reveal="left"] { animation-name: sn-left; } [data-reveal="right"] { animation-name: sn-right; } [data-reveal="scale"] { animation-name: sn-scale; }
    [data-reveal="clip"] { animation-name: sn-clip; animation-range: entry 0% cover 35%; }
    [data-parallax] { animation: sn-drift linear both; animation-timeline: view(); animation-range: cover; }
    [data-parallax="slow"] { --drift: 20px; } [data-parallax="fast"] { --drift: 90px; }
    img[data-parallax] { scale: 1.2; }
    [data-turn] { animation: sn-turn linear both; animation-timeline: view(); animation-range: cover 10% cover 90%; }
    [data-read] { view-timeline: --sn-read block; }
    [data-read] > span { -webkit-text-fill-color: color-mix(in oklab, currentColor 24%, transparent); background: linear-gradient(currentColor, currentColor) 0 0 / 100% 100% no-repeat; -webkit-background-clip: text; background-clip: text; animation: sn-read linear both; animation-timeline: --sn-read; animation-range: entry 60% cover 60%; }
    [data-scene] { view-timeline: --sn-scene block; height: calc(var(--sn-vh, 8px) * 100 * (var(--steps, 3) + 0.5)); }
    [data-scene="2"] { --steps: 2; } [data-scene="4"] { --steps: 4; }
    [data-scene] [data-stage] { position: sticky; top: 0; height: calc(var(--sn-vh, 8px) * 100); min-height: 0 !important; max-height: calc(var(--sn-vh, 8px) * 100) !important; overflow: clip; }
    [data-scene] [data-steps] { display: grid; }
    [data-scene] [data-step] { grid-area: 1 / 1; animation: sn-step-in linear both, sn-step-out linear both; animation-timeline: --sn-scene, --sn-scene; animation-range: contain 34% contain 40%, contain 62% contain 68%; }
    [data-scene] [data-step]:first-child { animation: sn-step-out linear both; animation-timeline: --sn-scene; animation-range: contain 28% contain 34%; }
    [data-scene] [data-step]:last-child { animation: sn-step-in linear both; animation-timeline: --sn-scene; animation-range: contain 68% contain 74%; }
    [data-scene="2"] [data-step]:first-child { animation-range: contain 44% contain 50%; } [data-scene="2"] [data-step]:last-child { animation-range: contain 50% contain 56%; }
    [data-scene="4"] [data-step]:first-child { animation-range: contain 20% contain 25%; } [data-scene="4"] [data-step]:nth-child(2) { animation-range: contain 25% contain 30%, contain 45% contain 50%; }
    [data-scene="4"] [data-step]:nth-child(3) { animation-range: contain 50% contain 55%, contain 70% contain 75%; } [data-scene="4"] [data-step]:last-child { animation-range: contain 75% contain 80%; }
    [data-scene-turn] { animation: sn-turn linear both; animation-timeline: --sn-scene; animation-range: contain 0% contain 100%; }
    [data-scene-progress] { transform-origin: left; animation: sn-grow linear both; animation-timeline: --sn-scene; animation-range: contain 0% contain 100%; }
  }
}
html[data-sn-mode="edit"] *, html[data-sn-mode="edit"] *::before, html[data-sn-mode="edit"] *::after { animation: none !important; }
html[data-sn-mode="edit"] [data-scene] { height: auto; }
html[data-sn-mode="edit"] [data-scene] [data-stage] { position: static; height: auto; max-height: none !important; overflow: visible; }
html[data-sn-mode="edit"] [data-scene] [data-step] { grid-area: auto; }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
</style>
</head>
<body>

<style>
body { font-size: 1.0625rem; line-height: 1.6; }
p, .lead { color: var(--color-muted); }
a:hover { text-decoration-color: var(--color-accent); }
.grid12 { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gap-columns); }
.section { padding-block: var(--section-gap); }
.section + .section { border-top: var(--rule-hair) solid var(--color-rule); }
.head-block { display: grid; gap: var(--space-md); margin-bottom: var(--space-2xl); }
.num { font-variant-numeric: tabular-nums; }

.btn { display: inline-flex; align-items: center; justify-content: center; min-height: 52px; padding: 0 var(--space-lg); border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-pill); background: linear-gradient(var(--color-paper-2), var(--color-paper-3)); box-shadow: var(--edge-light), var(--shadow-part); color: var(--color-ink); font: 500 var(--text-md)/1 var(--font-body); text-decoration: none; white-space: nowrap; cursor: pointer; transition: transform var(--dur-micro) var(--ease-out), color var(--dur-micro) var(--ease-out), border-color var(--dur-micro) var(--ease-out); }
.btn:hover { transform: translateY(-1px); }
.btn:active { transform: translateY(1px); }
.btn:disabled, .btn[aria-disabled="true"] { opacity: 0.55; cursor: not-allowed; transform: none; }
.btn--primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }
.btn--primary:hover { border-color: var(--color-accent-ink); }
.btn--ghost { background: transparent; box-shadow: none; color: inherit; border-color: color-mix(in oklab, currentColor 45%, transparent); }
.btn--ghost:hover { border-color: currentColor; }
.btn--sm { min-height: 44px; padding-inline: var(--space-md); }
.on-band :focus-visible { outline-color: var(--color-band-ink); }
.on-band .btn--primary { border-color: color-mix(in oklab, var(--color-band-ink) 55%, var(--color-accent)); }

.nav { position: sticky; top: 0; z-index: var(--z-sticky-nav); background: var(--color-paper-3); border-bottom: var(--rule-hair) solid var(--color-rule); }
.nav .container { display: flex; align-items: center; justify-content: space-between; gap: var(--space-lg); min-height: 72px; }
.wordmark { font: 500 var(--text-xl)/1 var(--font-display); letter-spacing: var(--tracking-display); color: var(--color-ink); text-decoration: none; white-space: nowrap; }
.nav-links { display: flex; gap: var(--space-xl); margin: 0 auto; padding: 0; list-style: none; }
.nav-links a { font-size: var(--text-sm); font-weight: 500; color: var(--color-muted); text-decoration: underline transparent; transition: color var(--dur-micro) var(--ease-out); }
.nav-links a:hover { color: var(--color-ink); text-decoration-color: var(--color-accent); }

.hero { position: relative; isolation: isolate; display: grid; align-items: center; min-height: calc(100dvh - 72px); padding-block: var(--space-2xl); background: linear-gradient(var(--color-band) 55%, color-mix(in oklab, var(--color-band) 70%, var(--color-accent))); color: var(--color-band-ink); }
.hero::after { content: ""; position: absolute; inset: auto 0 18% 0; height: 10px; z-index: -1; opacity: 0.45; background: radial-gradient(circle, var(--color-band-ink) 0 1px, transparent 1.5px) 0 0 / 23px 10px repeat-x, radial-gradient(circle, var(--color-band-ink) 0 1px, transparent 1.5px) 9px 4px / 37px 10px repeat-x; }
.hero-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); align-items: center; gap: var(--space-2xl) var(--space-3xl); }
.hero h1 { color: inherit; }
.hero .lead { margin-top: var(--space-lg); color: color-mix(in oklab, var(--color-band-ink) 82%, var(--color-band)); }
.actions { display: flex; flex-wrap: wrap; gap: var(--space-md); margin-top: var(--space-xl); }

.stage { position: relative; padding: 36px 0 52px; }
.console { position: relative; height: clamp(440px, 62dvh, 520px); }
.plate { position: absolute; inset: 28px -16px -20px 28px; border-radius: var(--radius-card); background: radial-gradient(circle, var(--color-band-ink) 0 1px, transparent 1.5px) 0 88% / 19px 10px repeat-x, color-mix(in oklab, var(--color-band) 78%, var(--color-ink)); box-shadow: var(--shadow-panel); }
.face { position: absolute; inset: 0 auto 0 0; width: 84%; display: flex; flex-direction: column; gap: var(--space-md); padding: var(--space-lg) 10% var(--space-lg) var(--space-lg); border-radius: var(--radius-card); background: linear-gradient(var(--color-paper-2), var(--color-paper-3)); box-shadow: var(--edge-light), var(--shadow-panel); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; color: var(--color-ink); }
.face-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: var(--space-2xs) var(--space-sm); }
.face-title { font: 500 var(--text-lg)/1.1 var(--font-display); letter-spacing: var(--tracking-display); }
.face-host { font-size: var(--text-sm); color: var(--color-muted); }
.events { display: grid; gap: var(--space-xs); margin: 0; padding: 0; list-style: none; }
.events li { position: relative; display: grid; gap: var(--space-3xs); padding: var(--space-sm) var(--space-md); border-radius: var(--radius-part); background: var(--color-paper); box-shadow: inset 0 1px 3px color-mix(in oklab, var(--color-ink) 12%, transparent); }
.events .is-selected::before { content: ""; position: absolute; left: 0; top: 6px; bottom: 6px; width: 3px; border-radius: var(--radius-pill); background: var(--color-accent); }
.event-name { font-weight: 500; line-height: 1.3; }
.event-verdict { font-size: var(--text-sm); color: var(--color-muted); }
.is-selected .event-verdict { color: var(--color-accent); }
.switch { display: flex; align-items: center; gap: var(--space-sm); min-height: 44px; padding: 0; border: 0; background: none; color: var(--color-ink); font: 500 var(--text-sm)/1 var(--font-body); cursor: pointer; transition: color var(--dur-micro) var(--ease-out); }
.switch:hover { color: var(--color-accent); }
.switch-track { position: relative; flex-shrink: 0; width: 44px; height: 26px; border-radius: var(--radius-pill); background: var(--color-accent); box-shadow: inset 0 1px 3px color-mix(in oklab, var(--color-ink) 40%, transparent); }
.switch-track::after { content: ""; position: absolute; top: 3px; left: 21px; width: 20px; height: 20px; border-radius: var(--radius-pill); background: linear-gradient(var(--metal-hi), var(--metal-lo)); box-shadow: var(--edge-light), var(--shadow-part); }

.fader { position: absolute; top: 10%; right: 0; width: 24%; min-width: 104px; height: 62%; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; justify-items: center; gap: var(--space-sm); padding: var(--space-md) var(--space-sm); border-radius: var(--radius-card); background: linear-gradient(var(--color-paper-2), var(--color-paper-3)); box-shadow: var(--edge-light), var(--shadow-panel); color: var(--color-ink); }
.fader-label { font-size: var(--text-sm); font-weight: 500; color: var(--color-muted); }
.fader-level { font: 400 var(--text-xl)/1 var(--font-display); font-variant-numeric: tabular-nums; color: var(--color-accent); }
.fader input { writing-mode: vertical-lr; direction: rtl; -webkit-appearance: none; appearance: none; width: 36px; height: 100%; min-height: 0; margin: 0; background: transparent; cursor: grab; }
.fader input:active { cursor: grabbing; }
.fader input::-webkit-slider-runnable-track { width: 10px; border-radius: var(--radius-pill); background: linear-gradient(to top, var(--color-accent) 62%, var(--color-accent-soft) 62%); box-shadow: inset 1px 0 3px color-mix(in oklab, var(--color-ink) 35%, transparent); }
.fader input::-moz-range-track { width: 10px; border-radius: var(--radius-pill); background: linear-gradient(to top, var(--color-accent) 62%, var(--color-accent-soft) 62%); box-shadow: inset 1px 0 3px color-mix(in oklab, var(--color-ink) 35%, transparent); }
.fader input::-webkit-slider-thumb { -webkit-appearance: none; width: 34px; height: 20px; margin-left: -12px; border: 0; border-radius: var(--radius-part); background: linear-gradient(var(--color-accent), var(--color-accent)) center / 100% 2px no-repeat, repeating-linear-gradient(to bottom, transparent 0 2px, color-mix(in oklab, var(--color-ink) 18%, transparent) 2px 3px), linear-gradient(var(--metal-hi), var(--metal-lo)); box-shadow: var(--edge-light), var(--shadow-part); }
.fader input::-moz-range-thumb { width: 34px; height: 20px; border: 0; border-radius: var(--radius-part); background: linear-gradient(var(--color-accent), var(--color-accent)) center / 100% 2px no-repeat, repeating-linear-gradient(to bottom, transparent 0 2px, color-mix(in oklab, var(--color-ink) 18%, transparent) 2px 3px), linear-gradient(var(--metal-hi), var(--metal-lo)); box-shadow: var(--edge-light), var(--shadow-part); }

.evidence { position: absolute; left: 4%; bottom: -24px; width: 60%; padding: var(--space-md); border-radius: var(--radius-card); background: linear-gradient(var(--color-paper), var(--color-paper-2)); box-shadow: var(--edge-light), var(--shadow-panel); color: var(--color-ink); }
.evidence-title { font: 500 var(--text-md)/1.2 var(--font-display); letter-spacing: var(--tracking-display); }
.evidence ul { display: grid; gap: var(--space-2xs); margin: var(--space-xs) 0 0; padding: 0; list-style: none; font-size: var(--text-sm); color: var(--color-muted); }
.held { position: absolute; right: 4%; bottom: 5%; display: inline-flex; align-items: center; min-height: 44px; padding: 0 var(--space-md); border-radius: var(--radius-pill); background: var(--color-accent); color: var(--color-accent-ink); box-shadow: var(--edge-light), var(--shadow-part); font: 500 var(--text-sm)/1 var(--font-body); white-space: nowrap; }
.float { position: absolute; display: inline-flex; align-items: center; min-height: 34px; padding: 0 var(--space-md); border-radius: var(--radius-pill); background: var(--color-paper); color: var(--color-ink); box-shadow: var(--edge-light), var(--shadow-part); font: 500 var(--text-sm)/1 var(--font-body); white-space: nowrap; }
.float-a { top: 0; left: 6%; }
.float-b { bottom: 0; right: 6%; }

@media (max-width: 60rem) {
  .nav-links { display: none; }
  .hero { min-height: 0; }
  .hero-grid { grid-template-columns: minmax(0, 1fr); gap: var(--space-xl); }
  .console { height: 480px; }
}
@media (max-width: 40rem) {
  .actions .btn { flex: 1 1 auto; }
  .face { width: 88%; }
  .evidence { width: 68%; left: 0; }
  .float-b { right: 0; }
}
</style>

<header class="nav">
  <div class="container">
    <a class="wordmark" href="#top" aria-label="AI cybersecurity tool, top of page">AI cybersecurity tool</a>
    <ul class="nav-links">
      <li><a href="#watch">Watch</a></li>
      <li><a href="#decide">Decide</a></li>
      <li><a href="#report">Report</a></li>
      <li><a href="#questions">Questions</a></li>
      <li><a href="#connect">Connect</a></li>
    </ul>
    <a class="btn btn--ghost btn--sm" href="#connect">Start free</a>
  </div>
</header>

<section id="top" class="hero on-band">
  <div class="container hero-grid">
    <div class="hero-copy" data-enter-each>
      <h1>Threats found, with the evidence</h1>
      <p class="lead">It watches your systems and shows why it flagged each thing.</p>
      <div class="actions">
        <a class="btn btn--primary" href="#connect">Start free</a>
        <a class="btn btn--ghost" href="#decide">See it work</a>
      </div>
    </div>

    <div class="stage" data-space data-pointer>
      <div class="console" data-tilt style="--rest-y: -16deg; --rest-x: 7deg">
        <div class="plate" data-layer="back"></div>

        <div class="face" data-slot="hero" data-kind="product" data-alt="The overnight watch console: a short list of events, one selected, with a switch that holds risky actions">
          <div class="face-head">
            <span class="face-title">Overnight watch</span>
            <span class="face-host num">example-host-04</span>
          </div>
          <ul class="events">
            <li class="is-selected"><span class="event-name">New country login</span><span class="event-verdict">Held for review</span></li>
            <li><span class="event-name">Lookalike link to example.com</span><span class="event-verdict">Blocked</span></li>
            <li><span class="event-name">Routine update</span><span class="event-verdict">Ignored</span></li>
          </ul>
          <button class="switch" type="button" role="switch" aria-checked="true"><span class="switch-track"></span>Hold risky actions</button>
        </div>

        <div class="fader" data-layer="1">
          <span class="fader-label">Sensitivity</span>
          <input type="range" min="0" max="100" value="62" step="1" role="slider" aria-label="Sensitivity" aria-valuemin="0" aria-valuemax="100" aria-valuenow="62" orient="vertical">
          <span class="fader-level num">62</span>
        </div>

        <div class="evidence" data-layer="2">
          <div data-shift>
            <p class="evidence-title">Why it was flagged</p>
            <ul>
              <li>Outside this account's usual hours</li>
              <li>A device it has not seen before</li>
              <li>Two failed tries just before</li>
            </ul>
          </div>
        </div>

        <div class="held" data-layer="3"><span data-shift="far">Held for review</span></div>
      </div>

      <span class="float float-a" data-float>Routine updates ignored</span>
      <span class="float float-b" data-float="slow">Lookalike link blocked</span>
    </div>
  </div>
</section>
<!--part--><style>
.panel { border-radius: var(--radius-card); background: linear-gradient(var(--color-paper-2), var(--color-paper-3)); box-shadow: var(--edge-light), var(--shadow-panel); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; color: var(--color-ink); }
.section + .scene, .scene + .section { border-top: var(--rule-hair) solid var(--color-rule); }

.watch-table { width: 100%; border-collapse: collapse; font-variant-numeric: tabular-nums; }
.watch-table th { padding: 0 var(--space-md) var(--space-sm) 0; text-align: left; font-size: var(--text-sm); font-weight: 500; color: var(--color-muted); border-bottom: var(--rule-hair) solid var(--color-ink); }
.watch-table td { height: 64px; padding: 0 var(--space-md) 0 0; border-bottom: var(--rule-hair) solid var(--color-rule); color: var(--color-muted); transition: border-color var(--dur-short) var(--ease-out), color var(--dur-short) var(--ease-out); }
.watch-table .source { font-weight: 500; color: var(--color-ink); }
.watch-table .held-verdict { font-weight: 500; color: var(--color-accent); }
.watch-table tbody tr:hover td { border-bottom-color: var(--color-accent); }
.watch-table tbody tr:hover .source { color: var(--color-accent); }

.scene { padding-block: 0; }
.scene-stage { display: flex; flex-direction: column; justify-content: center; gap: var(--space-xl); padding-block: var(--space-2xl); }
.scene .head-block { margin-bottom: 0; }
.scene-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); align-items: center; gap: var(--space-3xl); }
.scene-words, .scene-states { display: grid; }
.scene-words > *, .scene-states > * { grid-area: 1 / 1; align-self: center; }
.scene-step h3 { margin-bottom: var(--space-md); }
.scene-step p { font-size: var(--text-lead); line-height: 1.45; max-width: 36ch; }
.scene-object { padding: var(--space-lg); min-height: 400px; display: grid; }
.scene-states { min-height: 340px; }
.state { display: flex; flex-direction: column; gap: var(--space-md); }
.reasons { display: grid; gap: var(--space-sm); margin: 0; padding: 0; list-style: none; }
.reasons li { padding: var(--space-md); border-radius: var(--radius-part); background: var(--color-paper); box-shadow: inset 0 1px 3px color-mix(in oklab, var(--color-ink) 12%, transparent); }
.state-actions { display: flex; flex-wrap: wrap; gap: var(--space-sm); }
.level { display: grid; gap: var(--space-xs); font-size: var(--text-sm); font-weight: 500; color: var(--color-muted); }
.level-track { height: 10px; border-radius: var(--radius-pill); background: var(--color-accent-soft); box-shadow: inset 0 1px 3px color-mix(in oklab, var(--color-ink) 30%, transparent); }
.level-track span { display: block; height: 100%; width: 62%; border-radius: inherit; background: var(--color-accent); }
.scene-track { height: 3px; background: var(--color-rule); }
.scene-bar { height: 100%; background: var(--color-accent); transform-origin: left; }

.report-ground { position: relative; isolation: isolate; display: grid; place-items: center; min-height: 600px; padding: var(--space-2xl) var(--space-xl); border-radius: var(--radius-card); background: linear-gradient(var(--color-band) 55%, color-mix(in oklab, var(--color-band) 70%, var(--color-accent))); }
.report-ground::after { content: ""; position: absolute; inset: auto 0 14% 0; height: 10px; z-index: -1; opacity: 0.45; background: radial-gradient(circle, var(--color-band-ink) 0 1px, transparent 1.5px) 0 0 / 23px 10px repeat-x, radial-gradient(circle, var(--color-band-ink) 0 1px, transparent 1.5px) 9px 4px / 37px 10px repeat-x; }
.report-space { width: min(100%, 680px); }
.report-object { position: relative; height: 440px; }
.report-plate { position: absolute; inset: 24px -20px -20px 24px; border-radius: var(--radius-card); background: color-mix(in oklab, var(--color-band) 78%, var(--color-ink)); box-shadow: var(--shadow-panel); }
.report-sheet { position: absolute; inset: 0; padding: 150px 50% var(--space-lg) var(--space-xl); }
.report-sheet p { color: var(--color-muted); }
.report-sheet .reasons { margin-top: var(--space-md); }
.report-sheet .reasons li { padding: var(--space-sm) var(--space-md); font-size: var(--text-sm); }
.report-summary { position: absolute; top: -24px; left: var(--space-lg); width: 62%; padding: var(--space-md) var(--space-lg); }
.report-summary p { color: var(--color-ink); font: 400 var(--text-lg)/1.3 var(--font-display); letter-spacing: var(--tracking-display); }
.report-log { position: absolute; top: 96px; right: -24px; width: 46%; padding: var(--space-md); }
.report-log ul { display: grid; gap: var(--space-xs); margin: 0; padding: 0; list-style: none; font-size: var(--text-sm); font-variant-numeric: tabular-nums; }
.report-log li { display: flex; justify-content: space-between; gap: var(--space-sm); color: var(--color-muted); }
.report-log li span:first-child { color: var(--color-ink); font-weight: 500; }
.report-pill { position: absolute; bottom: -20px; right: 12%; display: inline-flex; align-items: center; min-height: 44px; padding: 0 var(--space-lg); border-radius: var(--radius-pill); background: var(--color-accent); color: var(--color-accent-ink); box-shadow: var(--edge-light), var(--shadow-part); font: 500 var(--text-md)/1 var(--font-body); white-space: nowrap; }
.report-fig { position: absolute; left: 5%; bottom: 12%; display: grid; gap: var(--space-3xs); padding: var(--space-sm) var(--space-md); border-radius: var(--radius-part); background: var(--color-paper); color: var(--color-ink); box-shadow: var(--edge-light), var(--shadow-part); font-size: var(--text-sm); font-weight: 500; }
.report-fig strong { font: 400 var(--text-2xl)/1 var(--font-display); font-variant-numeric: tabular-nums; color: var(--color-accent); }

@media (max-width: 60rem) {
  .scene-grid { grid-template-columns: minmax(0, 1fr); gap: var(--space-xl); }
  .scene-words { gap: var(--space-lg); }
  .scene-words > *, .scene-states > * { grid-area: auto; }
  .scene-states { gap: var(--space-lg); min-height: 0; }
  .report-ground { min-height: 0; padding: var(--space-xl) var(--space-md); }
  .report-object { height: auto; display: grid; gap: var(--space-md); }
  .report-object > *, .report-sheet { position: relative; inset: auto; top: auto; right: auto; bottom: auto; left: auto; width: auto; }
  .report-plate { display: none; }
  .report-sheet { padding: var(--space-lg); }
  .report-fig { position: relative; left: auto; bottom: auto; margin-top: var(--space-md); }
}
@media (max-width: 40rem) {
  .watch-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .watch-table tr { display: grid; gap: var(--space-3xs); padding-block: var(--space-md); border-bottom: var(--rule-hair) solid var(--color-rule); }
  .watch-table td { display: flex; justify-content: space-between; gap: var(--space-md); height: auto; padding: 0; border: 0; }
  .watch-table td::before { content: attr(data-label); color: var(--color-muted); font-size: var(--text-sm); }
}
</style>

<section id="watch" class="section">
  <div class="container">
    <div class="head-block" data-reveal>
      <h2>1.0 Watch</h2>
      <p class="lead">Everything it sees, and what it made of it.</p>
    </div>
    <table class="watch-table">
      <caption class="visually-hidden">Overnight events, with what the tool made of each</caption>
      <thead>
        <tr><th scope="col">Time</th><th scope="col">Source</th><th scope="col">What it saw</th><th scope="col">Verdict</th></tr>
      </thead>
      <tbody data-stagger>
        <tr><td data-label="Time">02:14</td><td class="source" data-label="Source">example-host-04</td><td data-label="What it saw">New country login</td><td class="held-verdict" data-label="Verdict">Held for review</td></tr>
        <tr><td data-label="Time">02:31</td><td class="source" data-label="Source">Mail gateway</td><td data-label="What it saw">Link to a lookalike of example.com</td><td data-label="Verdict">Blocked</td></tr>
        <tr><td data-label="Time">03:05</td><td class="source" data-label="Source">Build server</td><td data-label="What it saw">Token used outside working hours</td><td class="held-verdict" data-label="Verdict">Held for review</td></tr>
        <tr><td data-label="Time">03:48</td><td class="source" data-label="Source">laptop-12</td><td data-label="What it saw">Routine update</td><td data-label="Verdict">Ignored</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section id="decide" class="scene" data-scene="3">
  <div class="container scene-stage" data-stage>
    <div class="head-block" data-reveal="fade">
      <h2>2.0 Decide</h2>
      <p class="lead">One event, followed from flag to action.</p>
    </div>
    <div class="scene-grid">
      <div class="scene-words" data-steps>
        <div class="scene-step" data-step>
          <h3>Spot</h3>
          <p>A login from a country this account has not used. It is flagged at 02:14.</p>
        </div>
        <div class="scene-step" data-step>
          <h3>Explain</h3>
          <p>It shows the evidence: the usual hours, the new device, the two failed tries before.</p>
        </div>
        <div class="scene-step" data-step>
          <h3>Hold</h3>
          <p>The action waits for you. Approve it, or leave it held.</p>
        </div>
      </div>
      <div class="scene-space" data-space>
        <div class="scene-object panel" data-scene-turn>
          <div class="scene-states" data-steps>
            <div class="state" data-step>
              <div class="face-head"><span class="face-title">Overnight watch</span><span class="face-host num">example-host-04</span></div>
              <ul class="events">
                <li class="is-selected"><span class="event-name">New country login</span><span class="event-verdict">Held for review</span></li>
                <li><span class="event-name">Lookalike link to example.com</span><span class="event-verdict">Blocked</span></li>
                <li><span class="event-name">Routine update</span><span class="event-verdict">Ignored</span></li>
              </ul>
            </div>
            <div class="state" data-step>
              <div class="face-head"><span class="face-title">Why it was flagged</span><span class="face-host num">02:14</span></div>
              <ul class="reasons">
                <li>Outside this account's usual hours</li>
                <li>A device it has not seen before</li>
                <li>Two failed tries just before</li>
              </ul>
            </div>
            <div class="state" data-step>
              <div class="face-head"><span class="face-title">Held for review</span><span class="face-host num">02:14</span></div>
              <div class="state-actions"><span class="btn btn--primary">Approve</span><span class="btn">Leave held</span></div>
              <div class="level"><span>Sensitivity 62</span><div class="level-track"><span></span></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="scene-track"><div class="scene-bar" data-scene-progress></div></div>
  </div>
</section>

<section id="report" class="section">
  <div class="container">
    <div class="head-block" data-reveal>
      <h2>3.0 Report</h2>
      <p class="lead">A morning summary you can read in a minute.</p>
    </div>
    <div data-reveal="clip">
      <div class="report-ground">
        <div class="report-space" data-space>
          <div class="report-object" data-turn style="--turn: 24deg">
            <div class="report-plate" data-layer="back"></div>
            <div class="report-sheet panel">
              <h3>Token used outside working hours</h3>
              <ul class="reasons">
                <li>Build server, 03:05</li>
                <li>Not used at this hour before</li>
                <li>Held, waiting for you</li>
              </ul>
            </div>
            <div class="report-summary panel" data-layer="1"><p>Overnight, example-host-04 and others: 2 held for review, 1 blocked, the rest ignored.</p></div>
            <div class="report-log panel" data-layer="2">
              <ul>
                <li><span>02:14</span><span>Held</span></li>
                <li><span>02:31</span><span>Blocked</span></li>
                <li><span>03:05</span><span>Held</span></li>
                <li><span>03:48</span><span>Ignored</span></li>
              </ul>
            </div>
            <div class="report-pill" data-layer="3">Approve all held</div>
          </div>
        </div>
        <div data-parallax="fast" class="report-fig"><span>Sensitivity</span><strong class="num">62</strong></div>
      </div>
    </div>
  </div>
</section>
<!--part--><style>
.principle { font: var(--display-weight) var(--text-display-s)/1.1 var(--font-display); letter-spacing: var(--tracking-display); color: var(--color-ink); max-width: 24ch; text-wrap: balance; overflow-wrap: break-word; min-width: 0; }
.principle-wrap { grid-column: 1 / span 10; }

.faq-head { grid-column: 1 / span 4; align-self: start; margin-bottom: 0; }
.faq { grid-column: 5 / -1; display: grid; border-top: var(--rule-hair) solid var(--color-ink); }
.faq details { border-bottom: var(--rule-hair) solid var(--color-rule); transition: border-color var(--dur-short) var(--ease-out); }
.faq details:hover { border-bottom-color: var(--color-accent); }
.faq summary { display: flex; align-items: center; justify-content: space-between; gap: var(--space-lg); min-height: 88px; cursor: pointer; list-style: none; font: var(--display-weight) var(--text-title)/1.2 var(--font-display); letter-spacing: var(--tracking-display); color: var(--color-ink); }
.faq summary::-webkit-details-marker { display: none; }
.faq summary::after { content: ""; flex-shrink: 0; width: 10px; height: 10px; border-right: 2px solid var(--color-accent); border-bottom: 2px solid var(--color-accent); transform: rotate(45deg); transition: transform var(--dur-short) var(--ease-in-out); }
.faq details[open] summary::after { transform: rotate(-135deg); }
.faq details p { padding-bottom: var(--space-lg); }

.connect-grid { align-items: center; row-gap: var(--space-xl); }
.connect-text { grid-column: 1 / span 5; display: grid; gap: var(--space-xl); justify-items: start; }
.connect-text .head-block { margin-bottom: 0; }
.code-wrap { grid-column: 6 / -1; display: grid; }
.code { display: grid; align-content: center; gap: var(--space-lg); min-height: 440px; padding: var(--space-xl); }
.code-label { margin-bottom: var(--space-sm); font-size: var(--text-sm); font-weight: 500; color: var(--color-muted); }
.code pre { margin: 0; overflow-x: auto; font: 400 var(--text-md)/1.7 var(--font-outlier); color: var(--color-ink); }
.code hr { width: 100%; margin: 0; border: 0; border-top: var(--rule-hair) solid var(--color-rule); }
.caret { display: inline-block; width: 0.55em; height: 1.1em; vertical-align: text-bottom; background: var(--color-accent); }
@media (prefers-reduced-motion: no-preference) {
  .caret { animation: caret 1s var(--ease-in-out) 5; }
}
@keyframes caret { 50% { opacity: 0; } }

.mast { padding-block: var(--space-3xl) var(--space-xl); background: var(--color-paper-2); border-top: var(--rule-hair) solid var(--color-rule); }
.mast-mark { max-width: none; color: var(--color-ink); font: 500 var(--text-display-s)/1 var(--font-display); letter-spacing: var(--tracking-display); overflow-wrap: break-word; min-width: 0; }
.mast hr { margin: var(--space-xl) 0; border: 0; border-top: var(--rule-hair) solid var(--color-ink); }
.mast-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-lg); }
.mast-links { display: flex; flex-wrap: wrap; gap: var(--space-sm) var(--space-xl); margin: 0; padding: 0; list-style: none; }
.mast-links a { color: var(--color-muted); text-decoration: underline transparent; transition: color var(--dur-micro) var(--ease-out); }
.mast-links a:hover { color: var(--color-ink); text-decoration-color: var(--color-accent); }
.legal { max-width: none; margin-top: var(--space-xl); font-size: var(--text-sm); }

@media (max-width: 60rem) {
  .principle-wrap, .faq-head, .faq, .connect-text, .code-wrap { grid-column: 1 / -1; }
  .faq-head { margin-bottom: var(--space-xl); }
  .code { min-height: 0; padding: var(--space-lg); }
}
</style>

<section id="principle" class="section">
  <div class="container grid12">
    <div class="principle-wrap" data-reveal="fade">
      <div class="principle" data-read><span>It shows its evidence, and it does only what you let it.</span></div>
    </div>
  </div>
</section>

<section id="questions" class="section">
  <div class="container grid12">
    <div class="head-block faq-head" data-reveal>
      <h2>Questions</h2>
    </div>
    <div class="faq" data-stagger>
      <details open>
        <summary>Does it act on its own?</summary>
        <p>Only where you allow it. Everything else waits for you.</p>
      </details>
      <details>
        <summary>Can I see why it flagged something?</summary>
        <p>Every flag comes with its evidence.</p>
      </details>
      <details>
        <summary>Will it bury me in alerts?</summary>
        <p>You set how sensitive it is, and it tells you what it ignored.</p>
      </details>
      <details>
        <summary>Does it replace my team?</summary>
        <p>No. It does the watching. People decide.</p>
      </details>
    </div>
  </div>
</section>

<section id="connect" class="section">
  <div class="container grid12 connect-grid">
    <div class="connect-text">
      <div class="head-block" data-reveal>
        <h2>4.0 Connect</h2>
        <p class="lead">Point it at a host and read what it finds.</p>
      </div>
      <div data-reveal><a class="btn btn--primary" href="#connect">Start free</a></div>
    </div>
    <div data-reveal="clip" class="code-wrap">
      <div class="code panel">
        <div>
          <p class="code-label">Sample request</p>
          <pre><code>curl https://api.example.com/v1/watch \\
  -H "Authorization: Bearer $TOKEN" \\
  -d '{"source": "example-host-04", "sensitivity": 62}'</code></pre>
        </div>
        <hr>
        <div>
          <p class="code-label">Sample response</p>
          <pre><code>{
  "id": "watch_example",
  "status": "watching",
  "held": []
}<span class="caret" aria-hidden="true"></span></code></pre>
        </div>
      </div>
    </div>
  </div>
</section>

<footer class="mast" data-reveal>
  <div class="container">
    <p class="mast-mark">AI cybersecurity tool</p>
    <hr>
    <div class="mast-row">
      <ul class="mast-links">
        <li><a href="#watch">Watch</a></li>
        <li><a href="#decide">Decide</a></li>
        <li><a href="#report">Report</a></li>
        <li><a href="#questions">Questions</a></li>
        <li><a href="#connect">Connect</a></li>
      </ul>
      <a class="btn btn--ghost btn--sm" href="#connect">Start free</a>
    </div>
    <p class="legal">Copyright <span class="fill">year</span> AI cybersecurity tool.</p>
  </div>
</footer>

</body></html>`;

  const PART_MARKER = "<!--part-->";
  const EXAMPLE_SITE = EXAMPLE_PARTS_SOURCE.split(PART_MARKER).join("");

  /**
   * The example as the parts a real build arrives in. A real build is given its head by
   * the tool, so the example's own rules travel in front of its first part instead. The
   * hero's visual is cut out and left as the empty place a real opening leaves, and is
   * answered by its own request, as a real build's is.
   */
  function exampleParts() {
    const split = EXAMPLE_PARTS_SOURCE.indexOf("</head>") + 7;
    // The fonts and the tokens of the example's own theme go with it, whatever theme the stand-in was dealt.
    const rules = (EXAMPLE_PARTS_SOURCE.slice(0, split).match(/<link[^>]*>|<style[\s\S]*?<\/style>/gi) || []).join("\n");
    const [first, ...rest] = EXAMPLE_PARTS_SOURCE.slice(split).split(PART_MARKER);
    const hero = /\n\s*(<div class="stage"[\s\S]*?)(\n {2}<\/div>\n<\/section>)/.exec(first);
    const opening = hero ? first.replace(hero[0], () => "\n    <div data-visual-here></div>" + hero[2]) : first;
    return { parts: [rules + opening, ...rest], visual: hero ? hero[1] : "" };
  }

  // The plan the stand-in answers with: the example's own, without the record of what it
  // was dealt, which the tool writes itself. Its sections fall into the parts the example is kept in.
  const EXAMPLE_PLAN = { ...EXAMPLE_BRIEF };
  delete EXAMPLE_PLAN.picks;

  /**
   * A stand-in for the real request, used only when the page is opened outside its
   * host. It answers from canned material so the whole flow can be tried and tested.
   */
  function createDemonstrationSample() {
    const pause = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));
    const stopped = (options) => options && options.signal && options.signal.aborted;
    let failures = 0;
    const sample = async (input, options) => {
      const turns = typeof input === "string" ? [{ role: "user", content: input }] : input;
      const prompt = turns[0].content;
      await pause(500);
      if (stopped(options)) throw { code: "cancelled" };
      if (prompt.includes("THE ELEMENTS AND THEIR NOTES")) {
        const start = prompt.indexOf("THE ELEMENTS AND THEIR NOTES:\n") + 30;
        const items = JSON.parse(prompt.slice(start, prompt.indexOf("\n\nReply with only a JSON array")));
        const rewrites = items.map((item) => {
          const holder = document.createElement("template");
          holder.innerHTML = item.html;
          const walker = document.createTreeWalker(holder.content, NodeFilter.SHOW_TEXT);
          let node = walker.nextNode();
          while (node && !node.data.trim()) node = walker.nextNode();
          if (node) node.data = node.data.trim() + " (rewritten for the note: " + item.notes.join("; ") + ")";
          return { target: item.target, html: holder.innerHTML, summary: "Canned rewrite of the first line of text." };
        });
        return { text: JSON.stringify(rewrites), truncated: false };
      }
      if (prompt.includes("THE APPROVED PLAN")) {
        // The build comes in parts, as the real one does. Each request names its part.
        const { parts, visual } = exampleParts();
        const last = turns[turns.length - 1].content;
        const continuing = last.startsWith("Your reply was cut off");
        const asked = [...turns].reverse().find((turn) => turn.role === "user" && /PART \d+ OF/.test(turn.content));
        const number = Number(/PART (\d+) OF/.exec(asked.content)[1]);
        // When the opening was asked to leave a place for the visual, the visual is part 2 and the sections follow it.
        const afterVisual = turns[0].content.includes("<div data-visual-here></div>, in the place") ? 1 : 0;
        // Parts past the end of the example are answered with nothing, never with the last part again.
        const whole = /THE HERO'S VISUAL/.test(asked.content) ? visual
          : (number === 1 ? parts[0] : parts[number - 1 - afterVisual]) || "<!-- The example has no more sections. -->";
        const part = continuing ? whole.slice(turns[turns.length - 2].content.length) : whole;
        // Opening the page with #demo-fail makes the third request die half-way once, to test
        // that it is picked up again. With #demo-fail-twice it dies again, to test what is kept.
        const mayFail = number === 3 && /demo-fail/.test(location.hash) && failures < (/demo-fail-twice/.test(location.hash) ? 2 : 1);
        const failAt = mayFail ? Math.floor(part.length / 2) : Infinity;
        let written = "";
        for (let at = 0; at < part.length; at += 900) {
          await pause(120);
          if (stopped(options)) throw { code: "cancelled", text: written };
          if (at >= failAt) { failures += 1; throw { code: "upstream_error", text: written }; }
          written = part.slice(0, at + 900);
          if (options && options.onText) options.onText({ text: written, delta: part.slice(at, at + 900) });
        }
        return { text: part, truncated: false };
      }
      if (prompt.includes("decide three things about it")) {
        // The stand-in takes the first theme it was dealt.
        const dealt = /^1\. .* \(([a-z0-9-]+)\):/m.exec(prompt);
        return { text: JSON.stringify({ name: EXAMPLE_BRIEF.name, job: "sign up", material: "product", theme: dealt ? dealt[1] : "", why: "It was dealt first.", audience: "Small teams that ship software.", real: [EXAMPLE_BRIEF.name], absent: ["logos", "quotes"] }), truncated: false };
      }
      return { text: JSON.stringify(EXAMPLE_PLAN), truncated: false };
    };
    sample.json = async (input, options) => JSON.parse((await sample(input, options)).text);
    return sample;
  }

  return { EXAMPLE_TITLE, EXAMPLE_DESCRIPTION, EXAMPLE_BRIEF, EXAMPLE_SITE, createDemonstrationSample };
})();
