# Opal

Opal designs and builds a website from a description you type. It writes the design in words
first. You read it, then it builds. Nothing is built until you say so.

It is a folder of plain files: one page, one stylesheet and ten scripts, with no build step.
It runs inside a desktop app that gives it a model to ask, a private store for your
sites and a way to save files.

## In short

- You describe a business. Opal comes back with a direction: what the site is, how it is laid
  out, its colours, its typefaces and what moves.
- You build it, ask for another, or change the description.
- The built site is yours to change. Click any part to edit its text, fill, layout, effects
  and order. Pin a note on one part and only that part is rewritten, shown before and after.
- Every change is a version, and any version can be opened again.
- Export gives one HTML file for a page, or a zip for a site of several.

A page built the usual way carries no script. Whatever moves, and whatever answers the reader,
does so in CSS alone. A page built the older way may carry one script, Opal's own, for motion
that follows the pointer. Where the description gives no fact, the page shows a marked blank
that says what belongs there. It does not make one up.

## Four sites it built

One page, three pages and five pages, for three made-up businesses, and one page about Opal
itself. The pages are in [showcase](showcase). Each file stands alone and opens straight from
the disk.

### Tern, one page

A code reviewer for software teams. The page is laid out like the tool its visitors work in: a
rail down the left listing its parts, and a wide pane beside it. The first screen is a drawn
pull request, and the Accept fix button on it works.

<img src="showcase/pictures/tern-1.jpg" alt="Tern's first screen: a drawn pull request with a comment and an Accept fix button" width="800">
<img src="showcase/pictures/tern-2.jpg" alt="Tern's diagram of a review running inside the customer's own cloud" width="800">

[Open the page](showcase/tern/index.html)

### Hollin & Wray, three pages

Two furniture makers in Hebden Bridge. A classic layout, with each page opening on a screen of
its own: the workbench, a workshop drawing, a dovetail joint. Choosing four or six chairs draws
them round the table and changes the price.

<img src="showcase/pictures/hollin-and-wray-1.jpg" alt="Hollin and Wray's first screen: a workbench with a table drawn over it in one white line" width="800">
<img src="showcase/pictures/hollin-and-wray-2.jpg" alt="The commissions page: a dining table for six drawn in white line on indigo" width="800">
<img src="showcase/pictures/hollin-and-wray-3.jpg" alt="A table, a chair and a bench drawn apart in their pieces, with prices" width="800">

[Open the site](showcase/hollin-and-wray/index.html)

### Sedgewick Farm, five pages

A pick-your-own fruit farm near Ledbury. The home page is built on a season chart with a row
for each fruit, under a chalk board of what is ready this week. The other pages carry a weight
reckoner, a class-size cost, a sketch of the way and a summer and winter switch for the hours.

<img src="showcase/pictures/sedgewick-farm-1.jpg" alt="Sedgewick Farm's home page: a chalk board of what is ready to pick this week" width="800">
<img src="showcase/pictures/sedgewick-farm-2.jpg" alt="The season chart, with raspberries chosen and its price shown beneath" width="800">
<img src="showcase/pictures/sedgewick-farm-3.jpg" alt="The Find us page: a sketch of the way from Ledbury to the farm and its car park" width="800">

[Open the site](showcase/sedgewick-farm/index.html)

### Opal, one page

A page about Opal, built inside the app on 6 December 2026 from a full description: what Opal
does and in what order, what you choose, what you can change, what it will not do, what it
checks and its limits. It opens on a dark screen, with an opal that holds drawn sample
layouts. Lower down, a scene stays pinned and plays four steps as you scroll: a description is
typed, the design is written out in words, you choose, and the page is drawn. The choices can
be pressed, and the drawing beside them changes. There is no script: they are radio buttons
and CSS.

What the description did not give, the page marks as a blank. There are six: where to get the
app, where the code is, which systems it runs on, which model it asks, who makes it and how to
reach the author. The page says "Four choices before it begins". Opal has a fifth switch, the
older method, which the description left out.

<img src="showcase/pictures/opal-1.jpg" alt="The Opal page's first screen: an opal holding drawn sample layouts, over the words Describe it. Read the design. Then build." width="800">
<img src="showcase/pictures/opal-2.jpg" alt="The pinned scene at its second step: a sample design written out in words" width="800">
<img src="showcase/pictures/opal-3.jpg" alt="The page's section on checks: 0, 6, 61, 94,068 and 422, beside a drawn page measured at six widths" width="800">

[Open the page](showcase/opal/index.html)

### How they were made

I did not build the first three inside the app. I ran Opal on my own machine with a stand-in
for the app, `_test/bridge.html`. It writes each request Opal makes to a file and waits for an
answer file. A model outside the app answered all 23 requests. Opal did the rest: its own
requests, the cleaning, the checks, the joining of pages and the export.

- Research was off, so no real site was read.
- The businesses are made up. The phone numbers are from the range Ofcom keeps for television
  drama, and the email addresses end in `.example`.
- The photographs are from Opal's library. None is of the business it stands for.
- Opal sent one page back to be written again: the commissions page for Hollin & Wray.
- The check that picks photographs passed one it should not have: hands marking cloth with
  tailor's chalk, for a furniture maker. The design left it out.

The Opal page was built inside the app, and the model in the app wrote it. I exported the
file. It carries no photograph, no phone number and no email address.

After the builds I mended faults by hand in the exported files: eight edits to the Opal page
and three to the other sites. Opal cannot open a saved file, and a note cannot reach a rule in
a stylesheet.

The Opal page, four edits to its stylesheet and four to its words:

- Grey words on the cards stood at 4.06 to 1. One colour is darker, and they stand at 4.74.
- A drawing in "Four choices" was 352 pixels wide and did not shrink. At 390 wide it ran 57
  pixels past its column, and from 960 to about 990 wide by up to 14. One added rule stacks it
  at those widths. Opal's own check said nothing, and by its rules it was right: no word and
  no control was covered.
- The top bar was 8% see-through, and headings showed behind the name as they passed under it.
  It is solid now where scroll timelines run, which is Chrome and Edge.
- The label "Blank:" on one card stood at 3.97 to 1. One added rule takes it to 4.83.
- "The written design stays beside the page as it is drawn" became "The page is drawn from the
  written design". The description did not say the first, and I could not find it in the tool.
- "There is nothing to sign up for and nothing to pay" became "Opal has none of its own". Opal
  has no accounts, plans or prices. The desktop app it runs in is another matter.
- "Script in a built page" and "Does a built page use JavaScript? No" now say "built the usual
  way", in two places. That fault was in the description I wrote.

Left as built on the Opal page: five small chips that stay dim, at 2.3 to 1, until a part is
chosen, and 16 labels set at 10 to 11.5 pixels. On a narrow screen the menu stays open over
the page after a link in it is pressed, until its button is pressed again. It is a checkbox,
and a page with no script has nothing to close it with.

The other three, also in the exported files:

- Sedgewick home page: between 700 and about 930 wide, "September" ran past its column, and up
  to 780 wide it ran into "October". Opal's own check found it. One added rule uses the short
  month names from 700 to 979 wide.
- Sedgewick map: at phone width the label "Parking, 80 cars" ran into a roof. One added rule
  puts it under the car park at that width.
- Hollin & Wray's commissions page carried the site's stylesheet twice, 37 KB of CSS where 20
  KB would do. The copy is gone: 16,170 characters.

I pictured those three files as committed and as edited, in one browser. Hollin's page is the
same pixel for pixel at 1440 and 390 wide. The farm's home page is the same at 390, 1000 and
1440, and the map at 700, 768 and 1440. On the Opal page, the added rule for the drawing
changes nothing at 500, 600, 768, 959, 1030 and 1440 wide, pixel for pixel. No part runs past
the window or its column at 24 widths from 320 to 1920, and nothing but the five chips stands
under 4.5 to 1.

### The first Opal page

Before this one, the showcase held a page built inside the app on 4 December 2026 from one
sentence: "Build a website for a website building tool called Opal". One sentence left the
model to decide what Opal is, and it described a builder that Opal is not. The page said "You
arrange the page, and Opal makes it the site", and the last of its five steps published to an
address. Opal does neither. That is why the page was built again from a full description.

The model in the app wrote that page's four replies. The build had a scene that never played:
the scroll fault under "What I found". I put the same four replies through Opal again on my
machine, through the bridge. The requests were the same but for one sentence Opal has gained
since, about parts placed out of the flow. The second build played.

I mended three faults on it by notes, in Opal's own editor. Five notes went as one request and
came back as five rewrites. Opal checked them, showed each before and after, and applied them.
I wrote the reply, and I knew the mend each part needed. So this shows that a note reaches its
part and that Opal checks what comes back. It does not show that the model in the app would
have found the same mends.

- A badge and the link "See how it works" shared a place at two of the six window sizes Opal
  measures. Opal's own check found it. The badge was moved lower, and the check found nothing.
- The steps that were not playing stood at 1.72 to 1 against the page. After the note they
  stood at 5.06 to 1, and the step that was playing at 13.73 to 1.
- Three buttons had white words on magenta at 3.88 to 1. They took the page's darker magenta,
  at 4.81 to 1. That was the colour a button turned when pointed at, so pointing at one no
  longer changed it.

One fault was left: the number beside the step that was playing was magenta at 3.06 to 1. An
animation set its colour, and a note cannot reach an animation. That page is in this
repository's history, at commit `d2a9a04`.

## Running it

Opal runs as an artifact in that desktop app. I publish this folder there as a private
artifact and open it from the app. Research, saving sites and asking for a build all need the
app.

Outside the app the same page opens as a demonstration. It holds one example site, built from
canned replies, that you can edit. Nothing is sent to a model. To see it, serve the folder and
open it:

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Then open `http://localhost:8765/index.html`.

One page runs a whole build on your own machine with a stand-in for the model, and sends
nothing anywhere: `_test/free-dry.html`. It proves the plumbing.
It says nothing about what a real model designs.

The bridge runs a real build with the answers written by hand or by anything else that can
write a file. Start it, open the page it serves, and turn "Read real sites first" off:

```powershell
python _test/_bridge/server.py
```

Then open `http://127.0.0.1:8766/_test/bridge.html?site=name`. Each request lands in
`_test/_bridge/queue` as `0001.prompt.txt`, and the page waits for `0001.answer.txt` beside
it. `python _test/_bridge/status.py` lists what is waiting. Export saves into
`_test/_bridge/saved`.

## The choices

| Choice | Options |
|---|---|
| Pages | One, Three, Five |
| Layout | Classic (a bar, a column, parts stacked), or Different |
| Opening | Standard, or Showpiece (the first screen is one picture or drawn scene) |
| Read real sites first | On or off. On needs the desktop app |
| Older method | Builds from a kit of parts. It greys the other four |

One page takes about 10 minutes. Several take about 4 minutes a page: 12 for three, 20 for
five.

## The checks

Serve the folder as above, then open each address. These are the results on 5 December 2026.

| Check | Address | Result |
|---|---|---|
| Self-tests | `/index.html?selftest` | 422 passed, 0 failed |
| First, waiting and direction screens | `/_test/free-dry.html?startcheck` | 32 passed, 0 failed |
| Hostile pages | `/_test/security-probe.html` | 61 pages. 0 got a request out. No script ran |
| Hostile stylesheets | `/_test/css-judge.html` | 94,068 attacks tried. 0 got out |
| A first screen, playing and still | `/_test/still-first.html` | The same when still. Needs a computer set to reduce motion |

The hostile pages take about a minute and the stylesheets about 40 seconds. Leave the tab in
front while they run.

The stylesheet check drops attacks into every real stylesheet it finds in the built pages on
disk, so its count follows how many pages are there. On my disk that was 38 pages, 77
stylesheets and 486 style attributes. A fresh clone holds 8 such pages and tried 11,880
attacks, with 0 out.

## What I found

- The first cleaning of stylesheets leaked. Against 23,517 of the same attacks, 2,548 got out.
  I replaced it, and the stylesheet check exists to hold the new one. The old cleaning is kept
  in `_test/_before` for the comparison.
- A page written by a model is never trusted. It is cleaned against an allowlist before it is
  drawn, and cleaned once more on its way out. An exported file also carries its own rule. No
  script runs but Opal's own motion script, named by its hash. No form can send. No address
  outside the file loads except Google Fonts.
- Photographs chosen by tags alone were often wrong for the business. Opal now shows the model
  a sheet of the candidates and asks, of each one, whether a visitor would take it for this
  business's own place, work or thing. It still gets some wrong, as above.
- A page can cut its own scroll animations loose. It gives a timeline to a whole scene, then
  names each animation with the `animation` shorthand, which sets the timeline back. One page
  built in the app did this in 15 rules, and its main scene never played. Opal now ties such
  rules again when a page is built, and says so in the page's report. Where it cannot be
  sure, it leaves the rule and says that too.
- A page can put one part on top of another, and only at some window sizes. On one page
  built in the app, a small badge and a link shared a place at 1024 by 768, 1280 by 800 and
  1440 by 900, and were clear at four other sizes. Opal now draws each page at six window
  sizes and lists the parts that sit on top of each other in the page's report, each with a
  button that selects the part. It tells and changes nothing. Run over 18 built pages on my
  disk, it found that badge and the "September" above, and nothing else. Both are mended now.
- 28 files in `stock/` are in neither the credits list nor the library. They are not used and
  should not be published.

## What it cost

- About 15,900 lines of JavaScript in ten scripts. That leaves out the photograph list (10,537
  lines of data) and the self-test (2,090 lines).
- 94 MB of photographs. A clone is slow because of them.
- About 10 minutes of waiting for one page, and 20 for five.
- Nine showcase pages took 23 requests. The first Opal page, no longer shown, took 5 more: 4
  to build and 1 for its notes. The Opal page now in the showcase was built in the app, and I
  did not count its requests.
- No build step, so the browser gets the scripts as they are written, comments and all.

## What I would not trust

- It is tried in one browser family only: Chrome and Edge. Motion tied to scrolling needs
  `animation-timeline`, and a browser without it shows the same page held still.
- A long page can run out of time and need a second go.
- The check for parts on top of each other sees solid parts placed out of the flow, and words.
  It does not see a drawing or a gradient over words, a part moved by `transform`, or anything
  half-way through an animation. It measures six window sizes and misses a collision at a
  seventh. A design that sets a heading half over a small block on purpose is reported. The
  19 pages I tuned it on all came from this tool. It does not see a part that runs past its
  own column where no word or control is covered. One did, on the Opal page.
- Opal does not measure contrast. On both Opal pages I found pale words by measuring them
  myself.
- The photographs come from a library of 384. A business with its own look needs its own
  pictures.
- The hostile pages and stylesheets are attacks I thought of. Nobody outside has tried to
  break it.
- The dry runs and the screen check use a stand-in for the model. They show that each choice
  reaches the request and that the screens hold together. They do not show that a build is
  good.
- Three of the four showcase sites were answered outside the app. A build inside it uses the
  same requests and may come out differently. The fourth was built inside it, and I then
  edited its file by hand in eight places.
- Saved sites live in the app's private store, not in this folder. Export anything you want to
  keep.
- A built page is honest about what it does not know, so it ships with marked blanks. Someone
  has to fill them in.
- The tool's own page loads its icons from unpkg, pinned to one version with an integrity
  hash, and its typefaces from Google Fonts. A built page loads typefaces from Google Fonts
  and nothing else from outside.

## What is in the folder

| File | What it holds |
|---|---|
| `index.html`, `app.css` | The page and its stylesheet |
| `sanitise.js` | Cleaning untrusted HTML and CSS: the allow-lists every page passes through |
| `core.js` | The logic with no interface: versions, store, export, checks |
| `app.js` | The interface |
| `prompts.js` | The requests the page sends |
| `guides.js`, `fonts.js` | Design rules, typeface names |
| `motion.js` | The one script a built page may carry: motion that follows the pointer |
| `stone.js` | The opal drawn on the first screen |
| `stock.js`, `stock/` | The photograph library and what each picture shows |
| `demo.js` | The example site shown outside the app |
| `selftest.js` | The self-test |
| `_test/` | The checks, the dry runs and the bridge |
| `showcase/` | The four sites above |

## Licences

- The code is under the MIT licence. See `LICENSE`. It covers the code only.
- The design rules in `guides.js` are adapted from a design guide published under the MIT
  licence. Its notice is in `licences.txt`.
- The icons on a built page are drawn from the shapes of Lucide, under the ISC licence. Its
  notice is in `licences.txt` too.
- 211 photographs are from Wikimedia Commons: 161 under CC BY-SA 4.0, 13 under CC BY 4.0, 31
  under CC0 and 6 in the public domain. Each is listed in `stock/CREDITS.txt` with its author,
  licence and source. A page that uses one credits it in its footer.
- 173 pictures, named `made-...`, were made for this library. They are released under CC0: use
  them for anything, with no credit.
