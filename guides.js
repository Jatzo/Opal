/*
 * Opal: the design rules, themes and page shapes a site is built from.
 * This file is written by a build script from the design guide the rules come from.
 * Its licence is in licences.txt. Change the guide and build again, not this file.
 */
window.SiteNotesGuides = {
 "floor": "Binds every page, none of it waivable.\n\n1. Every colour and every font goes through a token declared at `:root` (or a declared theme block). No literal colour or `font-family` past the token block.\n2. Never `transition: all`. Never animate `width`, `height`, `top` or `left`.\n3. Never one italic word inside a roman heading.\n4. `overflow-x: clip` on both `html` and `body`. Never `hidden`, never `100vw`.\n5. Image-bearing grid tracks use `minmax(0, 1fr)`; display heads carry `overflow-wrap: break-word; min-width: 0`.\n6. Every interactive element has `:focus-visible`, appearing instantly.\n7. Every animation has a `prefers-reduced-motion: reduce` fallback, and content is visible with scripting off.\n8. Never an invented metric, testimonial, logo wall or case-study count. A proof nobody gave is a marked blank in a section built for it.\n9. Never an eyebrow, and never a label in tracked capitals or small caps: labels, captions, table heads, tags and nav links are the body face (or the theme's label face), a step smaller, sentence or lower case, untracked.\n10. Never middle-dot-joined meta strings, arrows glued to link text, or decorative status dots.\n11. Never a purple-to-blue gradient, a card inside a card, an emoji as an icon, or a hand-drawn browser or OS window.\n12. The hero's headline, one sentence and primary action are all visible at 1280 x 800 without scrolling.\n13. About 110 words on any one screen; the hero's text is the headline, one sentence and its actions.\n14. The container is capped and centred: at 1920 the gutters grow, the measure and the grids do not.",
 "build": "- **One idea per screen, set big.** Hero: a headline of nine words or fewer (64 characters), one sentence of twenty-four words or fewer, one or two actions. Nine to twelve sections, hero and footer included, 300 to 500 visible words, each a piece of the category's own content in a composition with mass (the layout rules). The hero is the first screen and only the first screen, its posture taken from the job (the layout rules). Fullness comes from scale, pictures and things built in full: a section holds every row, item and figure its content names, and never a heading over a line or two.\n- **Show, do not describe.** The page shows the real thing: the product built at full fidelity, or the photographs listed with the plan, big, in the theme's treatment, in slots the user's own files replace. Pictures take up to half of a photograph-led page below the hero and a third of any other, never three photograph-led sections in a row, and the theme's Range carries the rest. Never a stock-site URL, a drawn illustration, an empty wash, a row of counting marks or an invented figure.\n- **Page invariants**: one primary button style, one container width, one column gap below the hero, one radius per nesting level, never more centred heading groups than left-aligned ones.\n- **Type and motion** (the craft rules). The theme's faces, two families at most (three with one outlier role); body 16px or more; heads one weight and one colour; labels never mono unless mono is the material. Every control has its hover, focus, active and disabled states; `transform` and `opacity` only; motion as the motion section sets out, visible by default.\n- **Signature.** The one thing a visitor would remember: the prompt's strongest real thing shown at its best (the photograph that is the place, the product doing its one job, a price set huge because it is the offer, a control to try). Make it in the theme's material and show it on the first screen. A number drawn as marks is a device, not a signature.\n- **A theme is a material, not a plan:** it never sets what the page contains or in what order. Where it and a shape, genre or craft rule disagree on material, controls or motion, the theme wins; the Floor and the user's own words beat both.\n- **Mirror test:** would a neighbouring business in the same category get this exact page? If yes, change one decision.",
 "layout": "# Layout\n\nThe canvas, the sizes, the sections and the hero. A page looks made when every screen holds one idea at the right size. Numbers are at 1440 x 900 unless a line says otherwise.\n\n## 1. The canvas\n\n- **One container, centred and capped:** `.container`, `--container` 1440px with `--gutter` 64px, so content is 1312px wide at 1440 and stays 1312px at 1920 while the gutters grow.\n- **Twelve columns inside it**, `--gap-columns` 32px apart: one column is 80px, four 416px, six 640px, eight 864px. Every section places its parts on these columns, so left edges line up from the nav to the footer.\n- **Every section:** the outer element owns the background and the block padding, the inner `.container` the width and only `padding-inline` (a `padding` shorthand there silently zeroes the rhythm). A full-bleed band changes the background and keeps the container.\n\n## 2. Sizes\n\nThe base stylesheet declares these tokens and sets them on the elements. A theme changes faces, weights, tracking and case; the steps hold, except where a theme sets its display a step larger.\n\n| Role | Token | At 1440 | Element |\n| --- | --- | --- | --- |\n| Hero head of six words or fewer | `--text-display` | as dealt | `h1` |\n| Hero head of seven to nine words, statement | `--text-display-s` | as dealt | `.display-s` |\n| Section head | `--text-section` | as dealt | `h2` |\n| Item title | `--text-title` | 25px | `h3` |\n| Lead (the one line under a head) | `--text-lead` | 21px | `.lead` |\n| Body | `--text-md` | 16px | `p` |\n| Label, caption, meta | `--text-sm` | 14px | `small`, `figcaption`, `th` |\n\n- A section head under 40px at 1440 is the most common reason a page looks unfinished. The hero head is larger than the section head, the section head about twice the item title.\n- A head and its line sit 16 to 24px apart (`--space-md` to `--space-lg`); the head block and the section's content 48 to 64px (`--space-2xl`), 40px in a tight composition.\n- Grid items sit `--gap-columns` apart across and 48 to 64px apart down; a card or well takes 32 to 40px of padding.\n\n## 3. Rhythm between sections\n\n- Sections part by three steps, `--section-gap-s` 120px, `--section-gap` 144px and `--section-gap-l` 176px, mixed. A band (a change of paper) takes `--section-gap-s` of padding top and bottom.\n- Space is earned by mass: a 144px gap frames a 700px section and is a hole under a 200px one. An empty-looking page wants a bigger head, a bigger visual or a fuller section, not a smaller gap.\n- Nine to twelve sections, hero and footer included. Height follows content (often 8,000 to 12,000px); never pad toward a height: a section is filled with what it holds.\n\n## 4. A section\n\nA section is one piece of the page's content shown at its best: the menu, the lineup, the latest issue, the product at work, the room, the price. Decide the content first, then the composition that shows it best. Most sections carry a **head block** above or beside a **body** from the compositions below; a section whose content names itself (a menu, a timetable, a track list, a list of issues, the product's own screen) may go without one, or carry its head inside the content (the menu's own title, the date over the lineup). Never more than two neighbours with the same skeleton: a page of head-then-block, head-then-block reads as a template however good each block is. What real sites in each category are built around is in the anatomy.\n\n- **The head block:** an `h2` of ten words or fewer at `--text-section` (a staged shape may head each stage with its one-word name), at most one line at `--text-lead` beneath it, on columns 1 to 6 or 1 to 7, the line under the head and never across the row from it. Centred only over a symmetric body, and never more centred head blocks than left-aligned ones.\n- **The body fills the width:** its widest row reaches ten of the twelve columns. A narrow text block with the right half empty is the sparse page's signature; pair it with a visual, split it, or set it as a statement.\n- **The body has mass:** a visual 360px tall or more; a set of four items across the width, or of three where each is a picture; a list or table of three or more rows across ten columns; a working control on the prompt's own facts; or a statement at `--text-section` or larger. A head and a paragraph are a head block, never a section.\n- **A split balances:** text and visual centre on each other within 60px, and neither column leaves more than a fifth of the row empty.\n- **Content sets the height:** usually 520 to 900px; under 360px only for a band (a call to action, a logo row, a statement), at most twice a page.\n\n## 5. Compositions\n\nLayouts, not components: build each in the theme's material and the prompt's content. A page uses three to six different ones and never the same one twice in a row, except in a one-composition shape (Split Studio, Feature Stack, Catalogue), where neighbours change ratio and, where the shape allows, side.\n\n1. **Split.** A text block (head, line, two to four short facts or one action) beside a visual on columns 6 to 12 or 7 to 12, 440px tall or more at 4:3 to 4:5 (portrait for a product photograph). Swap the side at most once a page; change the ratio between two splits.\n2. **Showcase.** The head block, then one visual across all twelve columns at 16:9 to 21:9, 560px tall or more; beneath it at most two smaller visuals at 8 and 4 or 7 and 5, never three equal frames.\n3. **Grid.** Four items across, or two by two, or three across where every cell is a picture of a true set (three dishes, three rooms, six products in two rows): plans, products, places, rooms, dishes, each with its photograph, a large figure or a title big enough to carry the cell, then one line; equal heights, aligned tops, 240px or taller. Three cells of words are never a Grid: they change their spans (8 and 4, then 12) or are set as Rows. Never empty frames, stock faces for people or icon tiles over headings.\n4. **Bento.** Four to six tiles on six or twelve columns in mixed spans (8 and 4 over 5 and 7; or 7 and 5 over 4 and 8; a row of three is 6, 3 and 3 or 5, 4 and 3, never three equal tiles), the spans of each row adding up to the full width and a tile two rows tall counted in both, rows 280 to 360px, two tiles at least with a visual, one clearly the lead.\n5. **Rows.** Three to five full-width rows parted by hairlines, 72 to 120px each: a title at `--text-title` on columns 1 to 5, its line or figure on 6 to 12. A head block may sit on 1 to 4 beside rows on 5 to 12 (an FAQ, an index, a timeline, a price list).\n6. **Table.** Full width, four or five rows of 56 to 72px, numerals tabular, the column that names the row one step heavier.\n7. **Figures.** Three or four real numbers at `--text-display-s`, labels beneath, across the twelve columns, parted by vertical hairlines. Only figures the user gave.\n8. **Steps.** Three or four stages across, joined by one rule and never boxed as cards, each a numeral (a real `<ol>`, never a `01` label over a head, 54), a title and a line, with a visual beneath or beside where the material has one; or a vertical run with a visual per stage on a fixed side.\n9. **Statement.** One sentence filling eight to ten columns in two or three lines, from `--text-section` up to `--text-display` (a condensed or light face takes the larger step), with its attribution or one action; once a page.\n10. **Band.** A change of paper (`--color-paper-2`, `--color-paper-3`, or a field of the accent where the posture allows) edge to edge, the container inside, holding whatever the page's job wants there: the next free table times, the buy box, the store buttons beside a screen, the next date and the address. Never an email field by default.\n11. **Form.** The fields on six or seven columns beside the head block and two to four facts, inputs 48 to 56px tall, one primary action.\n12. **Rail.** A horizontal run past the container's edge (dates, issues, products, rooms, episodes), five or more items with the next one cut by the edge, scrollable by touch and keyboard, snap points, no arrows needed past two.\n13. **Pinned.** One visual held sticky on six or seven columns while three or four short panels scroll past it on the other side, each changing what the visual shows (a state, a crop, a step); static under 60rem.\n14. **Switcher.** One area with two to five states behind a segmented control: the menu by lunch and dinner, the plans by month and year, the app on phone and watch, the schedule by day. Every state real; the first visible without script.\n15. **Index.** A dense, scannable list of the prompt's own items with their facts in columns (issues with dates and topics, projects with year and client, episodes with length, lots with estimates), optionally filtered; 6 to 20 rows, the lead row larger.\n16. **Schedule.** Time against place or day: a two-day festival as two columns of acts and times, a week of classes, opening hours as a strip; the current or next slot marked. Only for times the visitor picks or plans around, never a process, a workday or a delivery told as clock times.\n17. **Offer.** The thing for sale with what a buyer needs at the moment of buying: the photograph or screen, the options (size, scent, plan), the price, the action and one line of delivery or terms. On a buy page it is often the hero.\n\nUnder 60rem every composition stacks in reading order: the head block, then the body; a split's visual after its text; a grid two across, then one under 40rem; a bento's lead tile first; a rail stays a rail; a pinned pair unpins; a schedule turns into one column per day. Visuals keep their aspect ratio and lose their minimum height; nothing scrolls sideways except a rail or a table that says so.\n\n## 6. The hero\n\nThe first screen at 1440 x 900 and 1920 x 1080, and only the first screen. The posture is dealt with the plan and varies from site to site; text beside a picture (Settled, Stage) is the most common generated hero, so take it only when the picture is the strongest thing the prompt has.\n\n| Posture | Height | Content |\n| --- | --- | --- |\n| **Settled** | fills the screen under the nav | centred in the screen; the text on six columns, the visual on the other six |\n| **Stage** | fills the screen under the nav | the text on five columns, a visual on seven at 60 to 75% of the screen tall (reversed when a poster-size head needs the width); it may bleed off the outer edge |\n| **Banner** | 50 to 60% of the screen | the first section shows above the fold; for references, docs, utilities |\n| **Ledge** | fills the screen | a tall field above, the head resting at the base |\n| **Corridor** | fills the screen | one centred column of 44ch or less, the head larger than usual |\n| **Poster** | 92 to 100dvh | a full-bleed photograph or canvas, the content on its calmest part with room around it, low and left or centred, never squeezed into a corner |\n| **Counter** | fills the screen under the nav | the action is the visual: the subscribe field with the latest issue, the booking times, the buy box with its options, the download with the screen, set large beside or under a shorter head |\n| **Index** | fills the screen under the nav | the content is the visual: the lineup, the menu, the list of issues or projects, set as the page's lead with the head small above it; for pages whose list is the reason to come |\n\n- **Centred in its screen.** For Settled, Stage, Banner and Corridor the space under the content is 1.0 to 1.5 times the space above it, and the lowest content sits within 160px of the fold. Spend spare height on a larger visual or larger type, never on copy.\n- **The visual is big:** six or seven columns wide and 60% of the screen tall or more (520px at 1440 x 900), or a portrait object (a cover, a phone, a bottle) at 75% tall on four or five columns; its centre within 60px of the text block's. The hero grid is two tracks (`6fr 5fr`, `5fr 7fr`) with its own gap of `--space-2xl` to `--space-3xl`, so text and visual stand 48 to 120px apart; spans on the twelve columns leave an empty column between them. Under 60rem the gap becomes a row gap of `--space-xl`. What it shows is in the imagery rules; a working form is a section or a close, not the default hero.\n- **No visual:** the head takes `--text-display` across eight to twelve columns, or the posture is Banner and the first section starts by 640px.\n- **The text:** the head (nine words or fewer), one sentence at `--text-lead`, one or two actions. Under 60rem every posture collapses to its content's height (Poster may stay full-bleed).\n\n## 7. The page\n\n- **The job decides the anatomy**: where the action lives (in the hero, sticky, repeated beside the content, at the close), and which category-native sections the page is built around. A newsletter puts the subscribe field in the hero and shows the issues; a restaurant shows the menu and the booking; a band shows the record and the dates. The theme dresses that anatomy; it never replaces it.\n- **Order follows the argument the shape makes**, never hero, three features, a call to action and a footer. Lead with the strongest real thing after the hero; put each fact where it does work.\n- **Not every page has steps, figures or a schedule.** Steps only for a process the visitor really goes through (booking, joining, getting a festival ticket); a figure row only for three numbers the prompt states outright, never one derived from it (365 mornings from \"every day\"). Together they appear on most generated pages; on a made page they are a choice.\n- **Variety:** neighbouring sections may share the page's lead composition where their content and their ground differ, and two neighbours never look alike; mirror a split once at most, never a zigzag; one full-width visual at least on a product page; one or two bands. A Statement, Steps, Figures and a closing Band are the easiest reaches, so when the plan leaves one out, make that beat another way.\n- **Balance:** photographs take a quarter to a third of the page below the hero, and never lead two sections in a row; the sections between are built from the theme's material (its Range: type, figures, rules, the product, a table, a form). The imagery rules have the counts.\n- **Pace:** a dense section (a grid, a table, a bento, an index) is followed by a quiet one (a statement, a showcase); the page ends on a real close.\n- **The close is the job, not a form.** End on what the visitor came to do, in the form the job takes (the next times to book, the buy box, the store buttons, the next date and the address, the latest issue), or simply on the last strong section and the footer. An email field closes a page only when the job is one where a mailing list is native (subscribe, join, attend, listen, visit) and the anatomy calls for it, or the user asked for one; a page whose action already sits in the hero or a sticky bar need not repeat it at the foot.\n- **The footer closes the page:** 200 to 400px: the wordmark or one closing line, the page's real links, the legal line. A single line under a hairline is a colophon, right for a letter, a document or a manifesto.\n- **The nav is one line, 56 to 80px tall**, sized to the page's real destinations. Its kind is dealt with the plan: edge-aligned (wordmark and one or two links or an action at opposite edges), a floating pill, a masthead (a large centred wordmark over a rule), a slab (a heavy full-width bar), a search-led bar with a visible command pill, a banner over a bar that stays (the banner scrolls away and the bar holds to the top), a three-part bar only for four or more real destinations. A side rail only where a sticky object earns it.\n- **Footers:** a mast (the wordmark large over the links), a statement (one closing sentence large, the links beneath), a colophon block (credits and address as one paragraph), newsletter-first (the form leads; only for a subscribe page), a letter close (a sign-off and a date), index columns only for a hub with a real sitemap.\n\n## 8. Before shipping\n\nScroll the page at 1440 x 900 one screen at a time: is something on each screen big enough to be its reason? A screen holding only a heading and a line wants a bigger visual, the line set as a statement, or two sections merged. Then squint: with the words blurred, each section still has a shape and the page a rhythm of heavy and light.",
 "craft": "# Craft\n\nType, colour, surfaces, motion, copy, section openings, missing facts and finish, read on every page build, as numbers wherever a number exists. The layout rules own the canvas, the sizes, the sections and the hero; the imagery rules own the pictures; the theme supplies the material.\n\n## 1. Type\n\nAt most two families, a display face and a body face (one family may do both). A third is one **outlier** with exactly one role (a wordmark, a headline figure, code; mono for code and measured figures counts as one); a second role makes it a third family in running use. One family at different weights is one family.\n\n- **Weights:** three at most across the page, display and body together, picked as extremes: 300 beside 800, or 400 beside 700.\n- **Sizes:** the roles in the layout rules, built on a 1.25 ratio from a 16px body, plus a wordmark size if the theme names one. Hierarchy past those comes from weight and colour.\n- **Display:** tracking -0.02 to -0.04em on a regular-width face, 0 to -0.015em on a condensed or very heavy one (two letters touching is a fault); line-height 1.0 to 1.15, tighter as it grows (1.2 reads as inherited; a mixed-case poster head may close to 0.92). An uppercase head that can wrap never goes under 1.0. A head is one weight, one style and one colour: one word set apart by italic, colour, weight or a highlight is the accented word; stress comes from a line break or a second line at a second size.\n- **Headline by length:** count the rendered `h1`: six words or fewer, `--text-display`; seven to nine, `--text-display-s`; more, rewrite. Two lines at most. A `<br>` goes only between phrases and is checked at 375, where it often lands badly; heads take `text-wrap: balance`, body copy `pretty`, so no head ends on a stub and no paragraph on one word.\n- **Heading measure** rides on the element in `ch` (the base stylesheet sets `h1` 20ch, `h2` 30ch, `h3` 40ch; a head at display-s about 24ch), never on the heading group's wrapper.\n- **Body:** 16px minimum, line-height 1.5 to 1.65, measure 45 to 75ch; never all caps, never justified without hyphenation, never tracked past 0.05em.\n- **Labels, captions, table heads, meta, tags, chips, nav links:** the body face a step smaller, sentence case (lowercase on a theme whose voice is lowercase), untracked. Mono only for code, a figure or a measurement, or when mono is the theme's material. Capitals belong to a wordmark and to a theme whose display voice is uppercase, where a control may follow at 0.04em or less.\n- **Required:** `font-display: swap`; a fallback of the same build (a grotesk to `system-ui`, a serif to Georgia), metric overrides only where published; `font-synthesis: none`, only the weights you use; `tabular-nums` on figures that compare; `text-wrap: balance` on heads and `pretty` on body; curly quotes, a true ellipsis, a non-breaking space inside unit pairs (`10 MB`, `⌘ K`) in a proportional face.\n- **Wordmark:** may take another face than the body, and on tone-rich themes should; one family throughout only when the body voice is the brand (a letter, a manifesto, a long document).\n\n## 2. Colour\n\n- **OKLCH everywhere.**\n- **Four layers.** Paper (light: L 92 to 98, chroma 0.005 to 0.015 toward the anchor hue; dark: L 12 to 18, 0.008 to 0.015). Ink (on light paper L 16 to 24, on dark L 88 to 96, tinted 0.005 to 0.014). Five to nine neutrals between them, each tinted 0.005 to 0.018. One accent at chroma 0.12 to 0.22 with a paired `--color-accent-ink`. A focus colour on the accent's hue, chroma 0.18 to 0.22, L within 5% of the accent.\n- **Never a pure absolute** as a surface or an improvised value; tint the greys toward the anchor.\n- **The accent is a signal, not a fill:** under 5% of any viewport under the default Restrained posture: an active nav item, a focus ring, a link underline on hover, the primary control, the one series a chart argues from.\n- **Postures,** declared before code. **Restrained** (above). **Committed:** one colour carries 30 to 60% of the surface through `--color-field` or the paper family; the accent stays a signal. **Full palette:** three or four named roles (field, signal, seal, ink), each with a job and a footprint. **Drenched:** the surface is the colour; ink and rules derive from it. A declared surface colour is not accent footprint.\n- **Contrast:** body 4.5:1 (target 7:1) or APCA Lc 60; large text, icons, focus rings and field edges 3:1 or Lc 45. Every rule that paints a dark surface swaps its text colour in the same rule; grey text never sits on a coloured surface.\n- **Bans:** gradients past three stops; purple-blue, purple-pink or cyan-on-dark anywhere; glow shadows on dark, chromatic halos and spotlights of your own (the stylesheet's `data-glow` aside); alpha as a colour's definition (alpha is for overlays and shadows); red and green as the only signal.\n- **Dark mode** is opt-in and derived, never inverted.\n\n## 3. Surfaces\n\n- **A primary axis:** left-biased, right-biased, top-heavy or bottom-weighted. Centre-biased is a default, not a choice.\n- **Spacing is a scale:** `--space-3xs` 2px · `2xs` 4 · `xs` 8 · `sm` 12 · `md` 16 · `lg` 24 · `xl` 40 · `2xl` 64 · `3xl` 96 · `4xl` 144. A raw length where a token exists fails; at most three optical nudges off the scale. `gap` for siblings, `margin` only to break the flow.\n- **Grids:** CSS Grid for the page, Flexbox inside components; flex children that must shrink take `min-width: 0`, icons and images `flex-shrink: 0`. No empty cell and no orphan on a last row: change the count. Grids hold their column count above 1440, and `vw` visuals carry a `max-width`.\n- **The surface ladder:** whitespace, then a hairline (1px `--color-rule`), then a tinted well (`--color-paper-2` or `-3`, no border), then a card (a border or a shadow, never both, F24), kept for content that is independently interactive or of a different kind. Never white cards on a tinted page, a card in a card, or a bordered box inside a well; climb different rungs at different seams. Sibling stats part with a top or vertical hairline: no leading padding on the first, no trailing on the last, the pattern reset wherever the column count changes.\n- **Depth is weight and scale.** One shadow at most: `0 1px 2px oklch(20% 0.01 <hue> / 0.05)` or `0 0 0 1px oklch(30% 0.01 <hue> / 0.06)`. Elevated surfaces are never darker than their canvas. Eight z levels: base 1, raised 10, dropdown 100, sticky 200, sticky-nav 300, modal 400, toast 500, tooltip 600.\n- **Clipping:** `overflow-x: clip` keeps `sticky` and `fixed` working where `hidden` breaks them; the section holding a deliberate overflow keeps `overflow: visible`.\n- **Radii:** one per level, concentric (`inner = outer - padding`, at least 2px); image radii `min(1vw, var(--radius-card))`.\n\n## 4. The hero's motion\n\nSize, posture and composition are in the layout rules; what it shows is in the imagery rules.\n\n- **Entrance:** one settle of 0.4 to 0.8s including its stagger, from an already-visible default; a fade with an 8px rise is one motion. Never a fade, a sweep and a scale on one element; never bounce; never a starfield or an auto-rotating carousel.\n- **Before it ships,** the hero's visual shows the real thing, is big, keeps the accent under its footprint and weighs under 2 MB with a reduced-motion fallback; any no changes the visual, never the copy.\n\n## 5. Motion\n\n- **Only `transform` and `opacity`**; blur, `clip-path`, mask and shadow may join when they stay smooth on the element alone.\n- **Easings:** `--ease-out` for arrivals, `--ease-in` for exits, `--ease-in-out` for toggles; never the browser's `ease`, `linear` only for progress and scrubbing, no overshoot on UI state.\n- **Durations:** `--dur-micro` 120ms (press, tick, colour), `--dur-short` 220ms (hover, tooltip, menu), `--dur-long` 420ms (modal, drawer, accordion, reveal). Exits at 60 to 75% of the enter. Stagger 30 to 50ms between rows, 60 to 100ms between blocks, 500ms in all at most, once.\n- **State:** hover is one signal that raises contrast: a colour step, or a 1px lift at micro on a control that keeps its colour. Tooltips wait 800 to 1000ms on hover, 0 on focus; focus rings never animate.\n- **Never:** custom cursors, cursor followers, a marquee that will not pause on hover and focus, `will-change` on a whole class, a pulsing dot, a caret blinking past five beats, an infinite loop other than a loader, one small loop of 4s or less, or one ambient loop the theme declares (8s or slower). Every loop stops under reduced motion and off-screen, and one past 5 seconds carries a visible pause control.\n\n## 6. Copy\n\nWrite as the owner would say it across a counter: the prompt's own nouns, a real place, a number the user gave, the verb a customer would use.\n\n- **The swap test:** a head that would work on a competitor's page is rewritten with a noun only this prompt has. *Software that works for you* fits anyone; *Invoices that chase themselves* fits one product.\n- **Three tests a line:** can the reader picture it, could it be proven false, could only this business say it. Specific beats clever: the place, the hour, the material, the result (*Sourdough at four, gone by ten*); a pun is a second-draft move, once a page at most.\n- **The subhead** says what it is, for whom and the one difference, in twenty-four words or fewer. **Section heads** say what the visitor will see or get (*Three loaves a morning*), never a category label (*Features*, *Our story*, *Why us*); a staged shape's one-word stage names are the exception.\n- **Rhythm:** a short line beside a longer one; verbs over adjectives; one idea a sentence; no triads of adjectives (*fast, simple, powerful*).\n- **Budget**: headlines nine words or fewer, section heads ten or fewer; section intros two lines at most; paragraphs three short sentences; lists six items of a label and a line of sixteen words (past eight, a table); tables eight rows; a set the user gave keeps its true count; 300 to 500 visible words a page. Read only the headings and the hero: if they tell the story, the rest is the right length.\n- **Refuse the generated voice:** *Reimagine*, *Whether you're X or Y*, *It's not just X, it's Y*, *Say goodbye to*, *game-changer*, *journey*, a colon title (*Focus: the app for*), *Click here*, *Enter your email below*, a version string in marketing copy.\n- **Buttons:** the verb of the action (*Book a fitting*); *Continue* only as a flow's second step. **Errors:** what happened, why if known, what to do; no *Oops*, no exclamation marks. **Empty states:** what is empty, why it matters, one action. **Loading:** a spinner after 150 to 300ms, shown at least 300ms, beside the label; *Loading…* past 2s.\n- **Sample data** inside a built product uses `example.com`, the prompt's field names and values that read as samples (*Example Kitchen*, round amounts), never a figure a visitor could take as a claim.\n- **Punctuation:** curly quotes, `…`, a true apostrophe, no `--` and no em or en dash (a comma, a colon, a full stop or parentheses instead), a non-breaking space before units. A full stop on every standalone sentence, none on list items.\n\n## 7. Opening a section\n\nThe reflex is a small tracked-caps label above the heading, and the reflex is the tell. Ask *what does the reader not yet know?* If nothing, open with nothing. If something, it rides on a fact, a destination or an identifier, never on a name for what comes next. Twelve ways in:\n\n1. **Nothing:** air above, the heading flush.\n2. **The heading announces itself:** the subject in its first two words. Usually the best move.\n3. **A lead-in inside the paragraph** in a heavier weight, never on its own line.\n4. **A drop cap,** one a page, first paragraph only.\n5. **A rule that does more than rule:** hairline, fleuron, double rule, colour edge or pure gap; one divider language, varied in weight and placement from seam to seam.\n6. **A numeral at graphic scale,** one a page at most and never in the hero by habit: `clamp(6rem, 16vw, 14rem)`, only when the number is real and is the point (an issue, a year, a price that is the offer).\n7. **A real `<ol>`** with `counter()` when the sequence is genuine.\n8. **A caption below** the content instead of a label above it.\n9. **Marginalia** in the outer margin beside the body.\n10. **A change of paper:** the band's edge is the break.\n11. **A running head or folio:** continuous chrome at the page edge, legal because it persists rather than announces.\n12. **Persistence:** the heading stays in view while its content scrolls beneath.\n\nTwo moves may share a section; three is noise. Use one opening, or two alternating, varied from site to site. Legal because each names something present: a `<figcaption>`, a `<th>`, a `<label>`, a `<legend>`, a nav or tab label, a byline or `<time>`, a unit after its figure, a code block's real filename, a live `role=\"status\"` chip, one linked announcement that goes somewhere real, a plan name (which usually wants to be the heading).\n\n## 8. Missing facts\n\nPictures, slots and the built product are in the imagery rules.\n\n- **A missing fact** (a venue, a date, a price) is a text slot, never an invented value: `<span class=\"fill\">Venue to be announced</span>` in `--color-muted` inside a dashed outline, so it reads as a blank to fill, never as a link or selected text. The blank says what belongs there in the owner's words (*Your customer's words*, *Their name and town*, *Your price*). Outside a proof section a page holds two at most: slot the two a visitor needs to act and leave the rest out. A proof section (what customers said, who has used it, a figure, the prices) is built in full with up to eight, so the page shows where its proof goes before the owner has supplied it.\n- **A section the user named but gave nothing for** is its heading, one line on what will go there and one text slot, or it merges into a neighbour; never a block of pending rows.\n- **A link whose URL the prompt does not give** points at the section of this page that does the most of it (`#lookbook`). Never an invented route.\n- **A form whose endpoint the prompt does not give** says plainly beside it that it is not connected yet, and never prints a success state.\n\n## 9. Finish\n\nThe last 2%.\n\n- **Controls:** one filled primary a page, dialogs counted as their own page; secondaries outlined or typographic, never louder than the primary; nav actions quieter than the hero's. Marketing controls 44 to 52px, app UI 32 to 40px with a 44px hit target (48px on coarse pointers); two button sizes at most, 6px or more apart; an input matches the button beside it. Delete takes a secondary style unless deleting is the page's one action.\n- **Inputs:** constant border width; the focus ring an `outline` (inset on inputs), never a border change; disabled by `opacity: 0.55`, `cursor: not-allowed` and the native attribute together; `min-height: 1lh` reserved for helper text; 16px on mobile; a `name`, `autocomplete`, the right `type` and `inputmode`, a `<label>` or `aria-label` on every field; paste never blocked; submit enabled until the request starts, and a failed submit focuses the first invalid field; an explicit `type` on every `<button>`.\n- **Testimonials** are the user's own words or marked blanks, never words written for them: the attribution bottom-aligned, the avatar the real person or nothing; hanging punctuation on pull quotes.\n- **Pricing:** emphasise a tier with its button and a word, never a different card colour; buttons aligned across tiers at the bottom; a taller featured tier is a grid sibling on explicit rows, never negative margins.\n- **Tables:** sentence-case heads that never wrap, horizontal rules only, no outer border or card, full width. On a phone the column that names the row and the one that acts on it stay in view: restack each row as a labelled block, or pin the first column.\n- **Responsive:** body-adjacent UI (meta, nav links, controls) larger on a phone, stepping down at 60rem; body never under 16px; every desktop sidebar or filter column collapses into a menu or disclosure; container queries for widgets whose layout depends on their box.\n- **Browser surfaces**: keep what the base stylesheet themes (selection, caret, scrollbar, focus ring, underline).\n- **Nav:** one line, 56 to 80px; a sticky one taller than the base stylesheet's `scroll-padding-top` raises it. Text links in one weight across states (state is a colour or a soft background, never a primary fill); a tab row scrolls sideways rather than wrapping; under 60rem, a bar with three places to go or more puts them behind the page's menu, built as the detail section sets out, and never hides them any other way; the logo links home with an `aria-label`.\n- **The document:** `lang`, a `<title>` in the page's own words, a one-sentence meta description; heading levels step one at a time; every `<img>` has `width`, `height` and a file that exists.\n- **Prose pages:** line-height 1.65 to 1.75, a measure of 60 to 75ch. **Stats:** a title that never wraps, no icon. **Features and metadata** are a `<dl>`, the `<dt>` one weight heavier. **A one-field form:** 20rem wide, never an input and a button sharing one border.\n- **Assets:** `alt=\"\"` when the subject is named beside the image; footer links at body weight; logo rows split evenly (3 + 3, never 5 + 1).",
 "imagery": "# Imagery\n\nWhat a page shows. A page looks made when it shows the real thing (the place, the food, the object, the hands at work, the product running), and generated when it shows a gradient box, a drawing of a loaf, or a heading with nothing under it.\n\n## 1. What fills a page\n\nIn order, the first that fits:\n\n1. **The user's own images**, placed in the editor after the build. They win every slot.\n2. **The product built** at full fidelity (the product, below).\n3. **Photographs from the library**, the ones listed with the plan, treated in the theme's way.\n4. **Type at full scale**, when the page is about words.\n\nWhich pages want which:\n\n- **A place, a material, food or drink, an object, a craft, the outdoors, an event, people at work** (a bakery, a ski school, a gin, a weaving studio, a venue, a tailor, a farm): photographs lead. The hero's photograph is the largest thing on the first screen (full-bleed behind the head, or beside it at 60 to 75% of the screen tall). After it, five to nine more carry the page, one of them large and four to six of them together as a gallery, each on its subject (an off-subject picture is cut, never kept to fill a count), with sections of the material alone between them (a menu or price list as rows, the hours and the place as a table, a statement, a form), so pictures take a third to a half of the page.\n- **Software** (SaaS, an app, a developer tool): the product leads, and the hero visual is its interface. One or two photographs may set the scene (where it is used, the material it handles, hands at the work it serves) when each passes the deletion test: take it away and the page loses a fact. A city at night, a laptop on a desk or an office building fails it.\n- **Words** (docs, an API, a CLI, a type specimen, a manifesto or a letter about an idea): type and code carry it; one photograph as a full-bleed band at most. A manifesto or a letter about something physical (repair, a river, a street) shows it like any other page.\n\nA photograph never stands in for a fact: numbers, names and claims stay in type, and a picture of a person never stands in for a customer, a teammate or a testimonial.\n\n## 2. The library\n\nThe plan lists the photographs chosen for this page: each one's file, its size and what it shows.\n\n- **Use only those files, written exactly as given.** Never write an image address from memory or take one from a stock site.\n- **Never write a photo credit.** The credit line is added to the footer after the build.\n- **Size and crop in CSS:** crop with the frame: `aspect-ratio` on the slot, `object-fit: cover`, and an `object-position` that keeps the subject in frame.\n- **The hero photograph loads first:** `fetchpriority=\"high\"`, never `loading=\"lazy\"`; every other image is lazy.\n- **A stand-in stays swappable:** in its slot, with `data-alt` naming what the user's own picture should show.\n- **When the plan lists no photograph for a section,** that section is built from the theme's material alone. Never guess a file.\n\n## 3. Slots\n\nA slot is any picture the user will replace: `data-slot=\"<name>\"` (`hero`, `demo-2`, `photo-1`), a `data-alt` saying what belongs there, and a real size (an `aspect-ratio` or a fixed height). The base stylesheet holds the slot CSS: an image that is the slot's direct child fills it.\n\n- **A slot always shows something:** a library photograph, or the product built at full fidelity. Its wash (`--color-paper-2` to `--color-paper-3`) is only the colour behind a photo while it loads; a slot showing nothing but its wash is an empty picture.\n- **No visible placeholder labels:** no \"your screenshot here\", ratio notes or \"sample\" chips; `data-alt` carries that.\n- A child that must stay once the user's image lands (a plate number) carries `data-keep`; text over a slotted photograph (a Poster hero's head and scrim) sits in a sibling layer above the slot (`z-index: 2` or more; the slot's image takes 1), never inside it.\n- Never more than four slots in a row, and never a set of frames for things the page has no pictures of (a team, a list of venues): set those in type.\n\n## 4. The product, built\n\nThe hero visual of a software page is the product's main screen built in HTML and CSS: real controls, at least eight elements, the page's own nouns, the theme's surfaces and type, at the size the layout rules give the visual. Sample values read as samples (`example.com`, *Example Kitchen*, round plausible amounts), never a figure a visitor could take as a claim. It sits in a `data-slot` marked `data-kind=\"product\"`, so a real screenshot can replace it and it does not count toward the photo balance. It takes the theme's radius and an inset outline, never a drawn browser bar, device frame, traffic lights or notch. Use it again lower down: a detail cropped large, a second screen, the phone view.\n\nA working control (a calculator on the user's prices, a booking form) is a fine section and a fine close, once a page; it is not the default hero.\n\n## 5. Placing and treating photographs\n\n- **Big or not at all.** A photograph spans six of twelve columns and stands 440px tall or more, or runs full-bleed; at thumbnail size it reads as clip art (a set of four or more may run smaller, each with its fact). In the hero it stands 60 to 75% of the screen tall beside the text, or fills the screen behind the head (the Poster posture). Delete the picture in your head: if the screen still says the same thing, the picture is too weak or too small.\n- **One subject a frame, cropped tight,** its weight leaning toward the text. Vary the ratio (4:5 beside text, 16:9 or 21:9 across, 1:1 in a pair) and the size (8 and 4 columns; three equal frames only for a true set: three dishes, three rooms).\n- **Balance.** Below the hero, photographs take up to half the page at 1440 on a page whose material is photographs and a third on any other (pictures inside the built product, marked `data-kind=\"product\"`, do not count). Never three photograph-led sections in a row: follow a picture with a section the theme's type, rules, colour or the product carry alone (the theme's Range). A software page alternates the product with type-led sections and takes two to four pictures; a word-led page takes one at most. When in doubt, cut the weakest picture and set its fact large.\n- **Text over a photograph** sits on its calmest part over a scrim from the theme's ink (a gradient from the text's edge, 35 to 65%), behind the text's side only, at 4.5:1 or better against the image under it; never centred white type over a busy frame. A theme that refuses gradients uses a solid ink plate.\n- **Facts on the pictures:** captions are facts the user gave in the label style, beside or under the picture (the dish and its price, the room and its hours, the date, the place). Never a credit line there, and never a caption that claims a stand-in as the user's own person, place or product.\n- **The theme's treatment, on every photo.** The base stylesheet already applies it to every image in a slot, the user's own included. A duotone or tint flattens a pale subject (snow, a white wall) into an empty field. A duotone or tint takes the slot's `::before`, so draw a keyline or scrim with `::after` or a sibling.\n- **The frame is the theme's:** its radius, an inset outline of ink at 6 to 10% (`outline: 1px solid ...; outline-offset: -1px`). Never a border and a wide shadow together.\n\n## 6. Never\n\n- **A drawn illustration:** an SVG or CSS figure of an object, plant, animal, person, product, building, landscape or scene past icon size. SVG is for the user's logo (which carries an `aria-label`), charts and diagrams of real data or a real system with their labels, and plain geometry (a rule, a grid, a dot pattern as texture).\n- **An empty picture:** a slot showing only its wash, or a gradient field where a picture should be.\n- **A counting device:** a row or grid of identical marks standing for a quantity, one for each bottle or day. Set the number.\n- **Illustration packs and characters:** mascots, 3D blobs, isometric scenes.\n- Stock faces as proof; a logo wall of invented names; mesh blobs, orbs or aurora behind text; an image that zooms or rotates on hover; text baked into a picture; a photo of a screen showing someone else's interface.\n\n## 7. Icons and logos\n\n- **Icons:** the page's own set and no other, written `<span data-icon=\"name\" aria-hidden=\"true\"></span>` with a name from the list in the detail section. An icon takes the size and the colour of the text it sits in, is aligned to the first line of multi-line text, and is never drawn by hand as SVG, never set in a coloured tile and never an emoji. A button with an icon pads the icon side by the vertical padding.\n- **Logos:** the user's own, monochrome, one treatment a row, 32 to 48px tall (20 to 28px in a footer). Never an invented wall: where none were given and the page has a row for them, each place is a marked blank reading *Client logo*.",
 "taste": "Where a line here is tighter than a rule above, this line wins.\n\n- **Hero:** the head is two lines at most. `--text-display` only for a head of three to six words; a longer head takes `--text-display-s`. Their sizes are dealt with the page: never set a head larger or smaller than its token, whatever the theme or shape says. Four text elements at most: the head, one sentence, the actions, and one brand line if the page has one. No tagline under the actions and no strip of trust claims in the hero. Top padding of the hero 6rem at most.\n- **Actions:** a button's words fit on one line, three words at most. One action, one name: the same words in the nav, the hero and the close.\n- **One theme a page.** A section changes ground only through `data-ground` (`alt`, `accent` or `inverse`), which gives it the theme's own colours worked out for that ground. No section is given a background or a text colour by hand, and where the theme describes an ink band, that band is the inverse ground.\n- **A page has a lead composition,** the one its own content is made of (a club's fixtures and tables, a kitchen's menus, a studio's projects), used three times or more, each time changed: another ground, another ratio, another size. Six different compositions on a page at most, and a Split twice at most. A page that uses one of each reads as a sample book and not as this business's page.\n- **Never three equal cards of words in a row.** A set of three changes its spans (8 and 4, then 12), or is set as rows. Three equal cells are kept for a true set of pictures (three dishes, three rooms, six products in two rows), and stages in a row are joined by a rule, never boxed.\n- **A section head and its line stack.** Never a large head on the left with a small paragraph floating on the right.\n- **A grid has exactly as many cells as it has content for,** never an empty cell, and at least two cells in any tile grid carry a picture, the product or a field of colour.\n- **Section copy:** a head of ten words or fewer, a paragraph of forty words or fewer, then its rows, its visual or its action.\n- **A quote is three lines at most,** in the user's own words or set as a marked blank.\n- **Never:** a neon glow of your own (the soft light of `data-glow` is the stylesheet's), pure black or pure white as a surface, section numbers used as labels, a crosshair or ruled grid drawn as decoration, a scroll cue, a marquee more than once, a long dash anywhere in the copy.",
 "limits": "These come from where the page will run, and they beat the theme.\n\n- **You write no script.** Anything a theme or a shape describes as playing or reacting is built with the motion kit in the stylesheet, or as its finished state. A choice of states (a Switcher, tabs, an FAQ) uses `<details>` or stays open; a Pinned run uses `position: sticky` alone.\n- **No file can be loaded but the listed photographs and the fonts already linked.** Where a theme names a texture file, leave the surface plain in the theme's colours.\n- **No grain, noise or texture written by hand,** even where the theme names one, and no SVG filter of your own. Detail on a ground comes from the stylesheet: `data-detail` for the page's dealt pattern and `data-glow` for a soft light, as the detail section sets out.\n- **Motion is CSS only,** built on the motion kit in the stylesheet. The motion section sets how much, and it wins over what a theme or a page shape says about stillness.\n- **Fonts:** only the families in the tokens. They are already linked.",
 "anatomy": {
  "intro": "What a page is built around, by the visitor's job. The job sets where the action lives, which sections are the category's own, and how the page ends. The theme dresses this anatomy; the shape orders it; neither replaces it. Drawn from the homepages of about fifty real independent sites across these jobs; text beside a picture, a figure row, three steps and an email band is how software pages look and almost nothing else.\n\n**When the prompt gives none of a section's content,** build it as a sample the user replaces, the way the product is built when it cannot be captured (the imagery rules): an example issue with its parts, dishes typical of the cuisine, three candles named plainly, track titles as placeholders. A sample shows the shape of the real thing; it never states a fact a visitor could take as true (a price, a date, a person's name, a count, a review). A section whose whole content would be facts nobody gave (a lineup, a tour) is one line and a text slot, or it waits. Practical facts the job wants and the prompt lacks (hours, an address, dates) share the page's two missing-fact slots (the craft rules): slot the two a visitor needs to act.\n\nEvery job: the nav carries the job's own action word (Book, Tickets, Shop, Listen, Start free), the hero shows the thing itself (the room, the cover, the dates, the screen), and proof comes in the category's own form, never a generic band of numbers.\n",
  "jobs": {
   "subscribe": "subscribe (a newsletter, a waitlist, a podcast)\n\n- **Action:** in the hero, and often it is the hero: the name, one line, the email field. A podcast puts the latest episode with its play control under it.\n- **Sections:** a sample issue or the latest one, set as it arrives; who writes it; the archive as an Index of issues or episodes with dates; the reader count only if given, set like a circulation figure under the masthead.\n- **Ends:** a second field under the archive, or the archive itself. The one job whose close may be an email field.\n",
   "book": "book (a restaurant, a class, a clinic, a studio)\n\n- **Action:** a booking picker (party, date, time) opened from the nav and the hero, or the next free times as buttons; repeated beside the menu or the classes, never only at the foot.\n- **Sections:** the room or the food as a photograph with little or no head; the menu (a Switcher by lunch and dinner, or rows with prices); for classes the timetable as a Schedule; how to find it; hours and address as a section of their own.\n- **Ends:** hours, address and the booking again. A fine room may have almost nothing: one photograph, the menu, the booking.\n",
   "visit": "visit (a shop, a gallery, a venue, a place)\n\n- **Action:** today's hours and the address, in the nav or the hero; tickets or donate only if the prompt has them.\n- **Sections:** what is on now as the lead picture; what is coming as dated rows (an Index or a Schedule, a This week and Next week switch); for a shop, the shelves (a Rail or a Grid of the prompt's own things); getting there.\n- **Ends:** visit information and the address, or the mailing list for what is on next.\n",
   "attend": "attend (an event, a festival, a race, a conference)\n\n- **Action:** tickets in the nav from the first screen; the date and the place are the headline.\n- **Sections:** the lineup or the speakers (an Index or a dense Grid, the names set large); the days as a Schedule; ticket tiers with prices; the venue and travel; questions. Figures (stages, acts, miles) only when the prompt gives them.\n- **Ends:** tickets again, the questions, or the mailing list for the next edition. Between editions the whole page is the date, the place and the list.\n",
   "buy": "buy (a physical product, a small shop)\n\n- **Action:** the product with its price and options (an Offer), often as the hero; a buy action after the sections that earn it, or a sticky bar with the price.\n- **Sections:** the range as tiles or a Rail with prices; the product in use, close; how it is made; delivery and the guarantee as plain facts; reviews only if given.\n- **Ends:** the offer again, new arrivals, or the guarantee. An email field belongs in the footer, not as the close.\n",
   "try": "try (an app, a game, a desktop tool)\n\n- **Action:** the store or download buttons right under the head, one per platform the prompt names.\n- **Sections:** the key art, trailer or main screen captured from the product (the imagery rules); features as named moments shown in screens (a Pinned run or a Switcher), not icon tiles; a before and after where the product changes something; platforms.\n- **Ends:** the download again beside one last screen. Games are short: five or six blocks is a full page.\n",
   "sign up": "sign up (software, an API, a developer tool)\n\n- **Action:** start free in the nav and the hero with its terms in one line under it; for a developer tool the install command may be the action.\n- **Sections:** the product at work (captured or built); what it does as named moments; a code sample or the integration; the pricing table with its period switch; questions.\n- **Ends:** the hero's action again in a short band, or the code sample. Never a newsletter.\n",
   "hire": "hire (a studio, a freelancer, an architect)\n\n- **Action:** a plain contact (an email, a phone, \"Talk to us\") in the nav and once more after the work; no form needed.\n- **Sections:** the work as the page: a list or Index of projects (name, client, year, place) with pictures, one opened as a case; what the studio does as a short list; where it is.\n- **Ends:** contact details, per office if there are several.\n",
   "join": "join (a club, a community, a membership)\n\n- **Action:** join or \"your first visit\" in the hero.\n- **Sections:** what a session is like, shown; when and where as a Schedule or a list of places; membership options as rows with prices; first-visit guidance; people in the prompt's own pictures only.\n- **Ends:** the first visit, the membership options, or a sign-up field.\n",
   "listen": "listen (a band, a film, a podcast, a publication)\n\n- **Action:** the new release or current issue with its listen, watch or order buttons side by side.\n- **Sections:** the record, film or issue (its cover, its tracks or contents as an Index); dates (tour, screenings) as rows with ticket links; earlier work as covers in a Rail or Grid; videos.\n- **Ends:** the dates, more of the catalogue, or the mailing list. Artist pages can be very short: one picture, the release, the dates. With no release in the prompt, the act leads instead (the players, how it sounds described plainly, where it plays) and the page's job is booking them: the close is the enquiry.\n",
   "follow": "follow (supporters come to watch and keep up: a football club, a league side, a team; its fixtures, results and tickets)\n\n- **Action:** tickets, or the next date, in the hero: the next match with its date, its kick-off and its ground stands beside the headline.\n- **Sections:** the fixtures as a Schedule with the next one marked; the latest results or the league table as a Table; the squad or the members as an Index, the names set large; tickets and how to get in, as rows with prices; the ground and how to get there; news as dated rows. A score, a league position or a name is set only when the prompt gives it, and is a marked blank otherwise.\n- **Ends:** tickets and the next date again, or how to get there."
  },
  "endings": "In the order real sites use them: the hero's action again in a short band; practical details (hours, address, contacts); more of the catalogue (the archive, new arrivals, more work); a short trust tail (a guarantee, press, awards the prompt gives); a mailing list, for things that recur (issues, editions, releases, events). The last is one close in five, never the default."
 },
 "genres": {
  "atmospheric": "# Genre: atmospheric\n\nThe AI-creative and after-dark product page: generative music, video, image, voice, model playgrounds, anything the prompt calls moody, cinematic or nocturnal. A canvas first, then a tool. The deal leans toward this genre's themes, light-paper exceptions included.\n\n## Voice\n\n- **Accent:** one hue, used in the canvas treatment, on focus rings and on small tags; never on display text unless the theme's type names an accented word (Lumen).\n- **Layout:** a centred hero is the normal answer when the type is the visual (a Poster or Banner posture); with a visual, it stands beside the text. The canvas is the design and the type sits on it.\n- **Motion:** fade only; the atmosphere does the work.\n- **Copy:** direct, slightly poetic, specific: *Make a house song about quitting your job.*\n\n## Allowed here\n\nAt most two fixed radial blooms on the body, each 20 to 30% of the canvas in size, never animated; the nav pill on a backdrop blur over the canvas, the one glass licence; a centred hero; pill controls with an accent fill; elevated cards by lightness step (`--color-paper-2`, `-3`) instead of hairlines; display up to 6rem.\n\n## Refused here\n\nA coloured glow shadow, a radial spotlight behind the hero, or a mesh gradient (the bloom is the one licence); light sections sneaking into a dark build; a third hue; glass panels or cards; gradient text.\n\n## Chrome that fits\n\nA floating pill on a blur backdrop, an edge-aligned bar, a command palette, a statement footer. Dense link furniture fights the register. Affinities, not assignments.",
  "editorial": "# Genre: editorial (the default)\n\nContent-led prompts: portfolios, manifestos, type specimens, agency sites, magazine pieces, podcasts, brand stories, considered consumer marketing. The silent default when no other genre signal fires. The deal leans toward this genre's themes; nothing here lists them.\n\n## Voice\n\n- **Accent:** one hue, held to the posture's footprint.\n- **Layout:** asymmetric; hairlines, not card borders; type set large enough to hold its screen.\n- **Motion:** quiet, one orchestrated entrance.\n- **Copy:** specific, hand-set, slightly literary; verbs over adjectives.\n\n## Allowed here\n\nHairline rules, fleurons, drop caps, double rules; italic inside running body copy; asymmetric column ratios (2:5, 3:7); photographs in the theme's treatment, captioned with facts; edge-aligned headlines; a single `<mark>` band behind the x-height.\n\n## Refused here\n\nGradient-filled pills; a centred-everything hero (the genre is left-biased or asymmetric, unless the theme's material is a centred bill); glass (the medium is paper); pure black or white paper and ink.\n\n## Chrome that fits\n\nA masthead, a quiet edge-aligned bar, a colophon, a letter close. A marquee footer or a floating blur pill fights the register. Affinities, not assignments.",
  "modern-minimal": "# Genre: modern-minimal\n\nThe polished product page: SaaS, enterprise, API, platform, developer tool, infra, B2B, dashboards, billing. Minimalism with conviction, not the absence of choice. Also picked when the user names a brand colour and the rest of the prompt is restrained. The deal leans toward this genre's themes.\n\n## Voice\n\n- **Accent:** ink, or one hue on focus rings and one control; colour floods only under a declared posture.\n- **Layout:** two-column heroes (the title and its line beside a big slot), wide product visuals, thin visible borders rather than hairlines.\n- **Motion:** minimal; reveals off; the page is composed.\n- **Copy:** declarative, specific, technical. \"Built for X\" only when X is concrete.\n\n## Allowed here\n\nPill controls, filled and outlined, with an ink-filled primary beside an outlined secondary; pure white paper and zero-chroma neutrals; a refined surface with a very subtle border and an 8px radius; large tight-set display.\n\n## Refused here\n\nAn italic serif body; hairline-everything; asymmetric prose columns; drop caps, fleurons, ornament; overshoot easing; gradient text; glass; a code or terminal register as decoration when the product is not a developer tool; a monospace label voice.\n\n## Chrome that fits\n\nA dense balanced bar, a floating pill, a mega-menu, a visible search pill, or vast space between a wordmark and one action. Broadsheet furniture and marquee footers fight the register. Affinities, not assignments.",
  "playful": "# Genre: playful\n\nPages that should feel alive rather than tidy: a prompt that asks for playful, fun, friendly or soft, or one for kids, games or a community. A consumer or family prompt without that ask stays editorial. The deal leans toward this genre's themes, which run from soft and warm to loud and retro.\n\n## Voice\n\n- **Accent:** soft and low-chroma by default; a declared Full-palette or Drenched posture lifts chroma to 0.24 across three or four named roles, each with a job.\n- **Layout:** rounded surfaces (12px cards, 8px inputs, pills, unless the theme sets its radius), soft offset shadows, tinted alternating bands.\n- **Motion:** responsive to the pointer; one small entrance on the page, its one reveal (the craft rules); a spring only under a declared spring posture, on the primary CTA and one character moment.\n- **Copy:** warm, direct, specific; no quirk for its own sake.\n\n## Allowed here\n\nSoft drop shadows with an offset; hover lifts on cards; a hard-offset shadow when the theme declares it as material; a single character moment; emoji inside a sentence, never as an ornament or icon.\n\n## Refused here\n\nSaturated consumer pinks and violets without a declared posture; Comic-style faces; bounce on anything but the declared moments; glass; gradient text; decorative status dots and sticker-style pills stamped on every element.\n\n## Chrome that fits\n\nA heavy slab bar, a dense bar with rounded knobs, a banner, a marquee footer. A masthead or a blurred pill fights the register; a solid pill does not. Affinities, not assignments."
 },
 "shapes": [
  {
   "number": 1,
   "name": "Bento Grid",
   "text": "## Bento Grid\n\nModular blocks of varying sizes laid out as an irregular grid. Each block is a feature, a figure the user gave, an image or a supplied quote. Rhythm comes from size variation, not card uniformity.\n\n- **Heading:** a display head over the grid's first row; the hero is one screen and the grid starts inside it or right under it, never a tall empty band.\n- **Body:** asymmetric grid, six to nine blocks of mixed spans (1×1, 2×1, 1×2, 2×2); image-bearing tracks `minmax(0, 1fr)`.\n- **Divider:** one gap, `--gap-columns`; no rules; the grid is the rhythm.\n- **Button:** an outlined chip in the hero; inside a tile, a typographic link carrying a verb.\n- **Image:** tightly cropped inside individual blocks; never full-bleed.\n- **Reveal:** none, or one one-shot fade as the grid enters.\n\nReach for it when the prompt is \"many small things to show\": a feature page, a SaaS landing, anywhere visitors have several equally valid entry points. A block holding a figure or a quote exists only when the user supplied it.\n\nAvoid when the message is one hero idea. Bento spreads attention; a one-idea page wants Marquee or Stat-Led.\n\nCompositions: Bento and Grid (the layout rules).\n\n**Sample opening lines** (imitate the specificity, not the wording):\n> *\"Distributed tracing that explains itself.\"* Names the category and the promise in five words (Tracejam).\n> *\"An API for sending mail from code.\"* Names the product class and the reader.\n> *\"Everything a small kitchen needs to sell online.\"* Names the scale and the job."
  },
  {
   "number": 2,
   "name": "Long Document",
   "text": "## Long Document\n\nReads like a memo, a letter or a journal entry. No marketing structure. Continuous prose with inline section heads. The page is literature about the product.\n\n- **Heading:** inline with the body; section heads emerge from the paragraph flow as short bold phrases.\n- **Body:** single column, line-height 1.65 or more, measure 60 to 65ch.\n- **Divider:** negative space; the gap is the divider; at most one centred ornament for emphasis.\n- **Button:** a typographic link inside a paragraph, carrying a verb, never a separate block. It is the fold's one visible action.\n- **Image:** inline, sized to the measure; never full-bleed.\n- **Reveal:** none. The page is simply there.\n\nReach for it for case studies, founder posts, mission pages, products whose sale is philosophical. The prompt says \"tell a story\", not \"list features\".\n\nAvoid when there is one decisive action to take. Long Document hides its actions inside sentences, which is wrong for a transactional page.\n\nHeading: the inline lead-in of the craft rules (a lead-in inside the paragraph).\n\n```html\n<article class=\"prose\">\n  <p class=\"lede\">…</p>\n  <h2 class=\"inline\">A small heading.</h2>\n  <p>… <a href=\"#prices\">See the prices</a> …</p>\n</article>\n```\n\n```css\n.prose { max-width: 65ch; }\n.prose h2.inline { display: inline; font: inherit; font-weight: 700; letter-spacing: normal; }\n.prose h2.inline + p { display: inline; }\n```\n\n**Sample opening lines** (imitate the specificity, not the wording):\n> *\"Saturday, 6:14 a.m. The dough went in at midnight.\"* Opens on a time-stamp; the brand introduces itself as a moment in the day (Maple Street Bread).\n> *\"A monthly publication for people who still read to the end.\"* Names the cadence and the reader.\n> *\"We build one thing, and we have built it for nine years.\"* A verb, a count, no claim."
  },
  {
   "number": 3,
   "name": "Marquee Hero",
   "text": "## Marquee Hero\n\nThe hero is the page above the fold. A single statement or visual fills the viewport. Below the fold the page becomes something else (a list, a grid, prose).\n\n- **Heading:** display fills the fold at `clamp(4rem, 10vw, 9rem)` (the craft rules), hugging the container's edges; an uppercase head that can wrap keeps `line-height` 1.0 or more.\n- **Body:** below the fold, a list of work or one content block; the hero does not continue.\n- **Divider:** a thick rule between hero and below-fold, or a hard change of paper.\n- **Button:** one action in the fold under the statement, with the one sentence (Floor 12, 13): a typographic link or a single button. The statement owns the screen; the action and the sentence sit small at its foot.\n- **Image:** none in the fold (typography is the visual), or a single full-bleed photograph as the fold's background.\n- **Reveal:** the fold is static; below-fold may sweep in horizontally.\n\nReach for it when the brand or the person is the message: designer and director portfolios, indie products with one declarative voice, any \"this is who we are\" page.\n\nAvoid for products whose value needs explaining in seconds. Marquee makes the visitor scroll before they understand.\n\nCompositions: a Poster or Corridor hero (the layout rules); below it, Rows, Grid or a Showcase.\n\n**Sample opening lines** (imitate the specificity, not the wording):\n> *\"Type, set with care.\"* Three words, refusal of the verb, treats type as material.\n> *\"A studio for what comes next.\"* Names the practice without explaining it.\n> *\"Print discipline, on screen.\"* Two phrases, a promise about method."
  },
  {
   "number": 4,
   "name": "Stat-Led",
   "text": "## Stat-Led\n\nThe hero is a figure the user gave, with the line that says what it means. Everything that follows supports or qualifies it. Data is the narrative.\n\n- **Heading:** a large numeric display at graphic scale (tabular figures) paired with a worded headline. The figure is the biggest element and never the hero's only words: say what it means beside or beneath it as a real headline, not a small label. Read them together: *\"Four seconds. From the alert link to the slow span.\"*\n- **Body:** sections each anchored by a supporting figure or chart.\n- **Divider:** hairline rules between figure blocks; `tabular-nums` everywhere.\n- **Button:** an outlined chip beneath the qualifier, labelled with a verb (\"Read the report\").\n- **Image:** charts of the user's real figures; product photographs only in the slots the user asked for.\n- **Reveal:** number-tick on the hero figure, from 0 to the target over `--dur-long`, legal only because the figure is real; the markup holds the final figure, so it reads with scripting off and under reduced motion.\n\nReach for it when the prompt says \"we have proof in numbers\": enterprise and B2B, fundraising, climate and impact pages.\n\nAvoid when the user has not given a number. Every figure on this page is the user's, with its unit and its source; a bare figure with no worded line fails 46b. A fake big number is worse than no number.\n\nCompositions: Figures for the supporting row, Rows for the qualifiers (the layout rules).\n\n**Sample opening lines** (the number is the user's; imitate how the words complete it):\n> *\"Four seconds. From the alert link to the slow span.\"* The figure, then what it bought (Tracejam).\n> *\"[the user's count] posts. New CSS you could use today.\"* A count grounds the page in real volume.\n> *\"[the user's rate] faster, so the team can decide late.\"* A rate, then the behaviour it allows."
  },
  {
   "number": 5,
   "name": "Workbench",
   "text": "## Workbench\n\nReal product captures are the primary content. The page is a guided tour of the app in use, with short captions in place of marketing copy.\n\n- **Heading:** plain and functional at the section size; the captures do the talking.\n- **Body:** a sequence of capture blocks, each a `<figure>` with a `<figcaption>` that states a fact and one inline annotation.\n- **Divider:** the figure is the divider; sections separate by gap and figure.\n- **Button:** the hero's one action, then, where the theme allows a sticky element, a bottom bar carrying it after the third capture, labelled with the verb (\"Start a project\").\n- **Image:** the real capture, unframed, in a `<figure>`; until the user supplies it, the product built in a `data-slot` (the imagery rules). No browser or device chrome.\n- **Reveal:** one type-unmask, on the first caption; the captures load instantly and the rest is simply there.\n\nReach for it for SaaS, developer tools, editor extensions, anywhere seeing the product in use is the sale.\n\nAvoid when the product is conceptual or services-led. Workbench needs a UI to show.\n\nCompositions: Showcase and Split for the captures, a Band for the close (the layout rules); the optional bar is a sticky bottom bar with one action at `--z-sticky`.\n\n**Sample opening lines** (imitate the specificity; the page walks the visitor through):\n> *\"$ streampipe parse access.log --filter status=5xx | jq\"* Opens on a real command, not a claim.\n> *\"Read anything that emits lines: files, pipes, sockets, kubectl logs.\"* Names the inputs, refuses abstraction.\n> *\"Open the trace, find the span, fix the regression.\"* Three concrete verbs."
  },
  {
   "number": 6,
   "name": "Conversational FAQ",
   "text": "## Conversational FAQ\n\nBold questions, prompt answers. The page reads like an honest interview with the product. Each pair may be a disclosure.\n\n- **Heading:** each section is a question: a short direct phrase ending in `?`.\n- **Body:** the answer in one or two short paragraphs directly under the question.\n- **Divider:** a hairline between pairs, or no rule and a change of paper.\n- **Button:** a typographic link inside an answer, carrying a verb (\"Read the policy\"); one outlined CTA at the foot.\n- **Image:** sparse; at most one diagram per long answer.\n- **Reveal:** none on load; a disclosure opens over `--dur-long` with `--ease-out` on `grid-template-rows` from `0fr` to `1fr`.\n\nReach for it near pricing, for products that meet scepticism, for regulated or educational fields.\n\nAs the primary page it opens with a hero that asks the first question; otherwise it pairs with another shape that opens the page.\n\n```html\n<section class=\"faq\">\n  <details>\n    <summary><h2>How long does setup take?</h2></summary>\n    <div class=\"answer\"><p>…</p></div>\n  </details>\n</section>\n```\n\n**Sample opening lines** (questions are real questions; answers are short and concrete):\n> *\"What is this for? A single-binary CLI for parsing log streams from stdin.\"* Names the form factor and the input (Streampipe).\n> *\"How is it different? It runs where the logs are, so nothing leaves the box.\"* Answers with a fact, not a comparison.\n> *\"Who built this? Three of us, in Lisbon, since 2014.\"* Date, place and count; no marketing."
  },
  {
   "number": 7,
   "name": "Manifesto",
   "text": "## Manifesto\n\nPolemical large type. The page tells the reader what to believe before it tells them what to buy. Often a poster's posture.\n\n- **Heading:** uppercase display, tilted slightly (`-2deg` to `-4deg`) or set straight; one weight and one colour throughout, stress from a line break, never from a coloured or italic word; `line-height` 1.0 or more when it can wrap. A theme whose signature is an accented word places it once, in the hero.\n- **Body:** short paragraphs, each one assertion, large enough to read across the room.\n- **Divider:** changes of paper between sections, or the theme's own rules; never a card.\n- **Button:** one solid block in the accent; the fold carries it beside or under the declaration, and it returns at the foot as the page's last word.\n- **Image:** none when the cause is an idea; when it is physical (repair, housing, a river), photographs of it in the theme's treatment, one a screen at most.\n- **Reveal:** one horizontal sweep, on the first claim below the fold; the rest is simply there.\n\nReach for it for repositioning announcements, mission-led indie products, a studio's beliefs page.\n\nAvoid for checkout, pricing or a product tour. Manifesto sells agreement; a call to show up, sign or join is its one action.\n\n```html\n<section class=\"manifesto bleed-ink\">\n  <h1 class=\"caps display-xxl\">We believe<br>design is slow.</h1>\n</section>\n<section class=\"bleed-paper\">\n  <p class=\"claim\">It costs less than the rework you will do without it.</p>\n</section>\n```\n\n**Sample opening lines** (manifestos commit; they do not hedge):\n> *\"We are a studio. We are not a platform.\"* Defines by refusal, one colour (Meridian).\n> *\"We design products that last twelve years. We do not design products that need replacing every two.\"* A concrete number, a paired declaration.\n> *\"Lightness above weight.\"* A one-line principle, no explanation."
  },
  {
   "number": 8,
   "name": "Photographic",
   "text": "## Photographic\n\nHuge photographs lead the page. Text is small annotation, not headline. The design says look before it says read.\n\n- **Heading:** small: the headline and its one sentence sit on a paper plate at the image's base, and a caption near a corner carries a fact in the body face; never a centred display.\n- **Body:** full-bleed photograph bands alternating with sections the theme's material carries alone (its Range: a menu as rows, the hours as a table, a statement), so photographs cover up to about 45% of the page below the hero and never lead two sections in a row.\n- **Divider:** the image edge is the divider; no rules.\n- **Button:** a typographic link on the plate, under the sentence, carrying a verb; it is the fold's one visible action.\n- **Image:** the whole point: full-bleed, edge to edge, from the user; library photographs in slots until theirs arrive (the imagery rules).\n- **Reveal:** no spatial motion; the photographs do the work.\n\nReach for it for fashion, hospitality, photography portfolios, lifestyle commerce, any brand whose product is a feeling.\n\nAvoid when the subject has nothing to photograph.\n\nCompositions: the Poster hero (the layout rules) and full-bleed Showcases.\n\n**Sample opening lines** (captions are dates, places and plate numbers, not marketing):\n> *\"Plate 47, scored before the proof.\"* A number and a moment in the process (Maple Street Bread).\n> *\"Spring, 2026.\"* Two words, full stop.\n> *\"From the working archive.\"* Gives the photograph provenance without explaining it."
  },
  {
   "number": 9,
   "name": "Quote-Led",
   "text": "## Quote-Led\n\nThe hero is a quote the user supplied, with its attribution. The headline is someone else's voice.\n\n- **Heading:** italic display setting the quote at `--text-display-s`, attribution below in the body face, one quiet line. The italic is the whole head, declared on the display (38ii guard), never one word.\n- **Body:** more supplied quotes, case studies or a quiet feature list.\n- **Divider:** a centred quote-mark glyph or a short rule between quotes.\n- **Button:** a typographic link beneath the attribution, carrying a verb (\"Read the case study\").\n- **Image:** the real person's photograph or the company's mark beside the attribution, or nothing.\n- **Reveal:** none in the fold; below the fold may stagger.\n\nReach for it for B2B products with strong customer voices, agency case-study pages, fundraising sites, anywhere \"people like me use this\" is the unlock.\n\nAvoid when the user has not supplied the quote. The quote is the user's, verbatim, with the name, role and company as given, or the shape does not ship. Never write one, never paraphrase one.\n\nCompositions: the quote as a Statement (the layout rules), its attribution beneath; further quotes the user gave as Rows.\n\n**Sample opening lines** (fixture quotes; on a build only the user's words go here):\n> *\"I started listening on a long bus ride. By the third episode I had missed my stop, and I did not mind.\"* Story-shaped, attributed to a listener (Tide).\n> *\"Restraint, repeated, becomes a signature.\"* Short and philosophical, signed by the studio.\n> A supplied outcome quote works the same way: the customer's own sentence, the number theirs, the attribution as given."
  },
  {
   "number": 10,
   "name": "Specimen",
   "text": "## Specimen\n\nLarge serif display, asymmetric column spans, hairline rules, a typographic CTA, generous whitespace. The voice of a foundry, a journal or a press.\n\n- **Heading:** a large serif phrase, standing alone. When the run is genuinely ordinal the figure is generated on the heading itself (`<ol>` with `counter()`); a number typed beside or above it is an eyebrow.\n- **Body:** asymmetric spans: a narrow marginalia column (captions, dates, sidenotes) beside a wide content column.\n- **Divider:** hairline rules between sections.\n- **Button:** a typographic link carrying a verb (\"Open your studio\"); no box, no fill, no arrow.\n- **Image:** none, or one photograph of the face in print (a poster, a sign, a book spread) from the library or the user.\n- **Reveal:** fade-up stagger on first load.\n\nReach for it when the prompt is about type, publishing or writing (a foundry, a journal, a press, a specimen sheet), or the user names it; the editorial genre alone does not qualify. On any other prompt pick another shape: this is the field's most-copied look, and a vague prompt that lands here has not been read.\n\nAvoid for product pages that need a demo; Specimen has nowhere to put one.\n\nCompositions: Rows and a Statement (the layout rules); the action is a typographic link.\n\n**Sample opening lines** (foundry voice, treating type as material culture):\n> *\"A quiet instrument.\"* Refusal of the verb.\n> *\"Type, set with care.\"* Three words.\n> *\"Set by hand, since 2003.\"* Date-anchored, names the method."
  },
  {
   "number": 11,
   "name": "Catalogue",
   "text": "## Catalogue\n\nUniform grid of variations of the same thing: typefaces, palettes, SKUs. The page is a visual index of inventory.\n\n- **Heading:** one line at the theme's display scale over the grid; the products lead, so the heading never pushes the first row below the fold.\n- **Body:** a grid of same-sized cards, 3 to 5 per row, each one variant of the core product; image tracks `minmax(0, 1fr)`.\n- **Divider:** hairline rules between rows.\n- **Button:** a link inside each card to its detail page; no global CTA. The fold's one visible action is the first card's link.\n- **Image:** a specimen thumbnail or a swatch per card when the user gave the images; otherwise a library photograph of the kind of thing, or each card set in type (the name, the one fact, the price, a colour swatch where colour is the variant), never a row of empty frames.\n- **Reveal:** none.\n\nReach for it for foundries, palette tools, font shops, colour systems, capsule collections.\n\nAvoid for narrative brands. Catalogue treats every item as equal, wrong for a product with hierarchy.\n\nCompositions: Grid (the layout rules), one card per item: its image, name, price and one action.\n\n**Sample opening lines** (inventory headers: dated, with a count):\n> *\"Today's loaves.\"* Two words, ownership of the day (Maple Street Bread).\n> *\"Five collections, in store now.\"* The count and the where.\n> *\"Thirty-eight pieces this spring, every one hand-stitched.\"* Count, season, qualifier; no adjectives."
  },
  {
   "number": 12,
   "name": "Letter",
   "text": "## Letter\n\nFirst-person, written, intimate. Opens with a greeting. Reads as a personal note from the founder.\n\n- **Heading:** the salutation in the display italic (\"Dear reader,\"), 1.5 to 2 times body size; the whole line one style.\n- **Body:** prose, single column, narrow measure (50ch), as if typed.\n- **Divider:** paragraph spacing only; an occasional `* * *` separator.\n- **Button:** no button. The sign-off link at the foot carries a verb (\"Join the list\"). In the fold the one visible action is the link in the first paragraph.\n- **Image:** one signature scan, or a quiet inline photograph, or nothing.\n- **Reveal:** none.\n\nReach for it for personal brands, indie founder announcements, sabbatical or pivot pages, donation appeals.\n\nAvoid for transactional commerce. Letter is intimate; commerce is functional.\n\nCompositions: the Corridor hero (the layout rules); the footer is a letter close.\n\n**Sample opening lines** (first-person greetings, dated, with a place if it matters):\n> *\"Hello, I'm Anya.\"* One line: a name, a full stop.\n> *\"Saturday, 6:14 a.m. The dough went in at midnight.\"* Opens on a moment, then explains it (Maple Street Bread).\n> *\"Hey there. This page is soft because the surface should be soft.\"* A colloquial open and a principle."
  },
  {
   "number": 13,
   "name": "Index-First",
   "text": "## Index-First\n\nThe page is a list of links. No hero image, no narrative flow. Navigation as design.\n\n- **Heading:** a short head at the hero size naming the index (*Everything published here, newest first*) and one line; the index starts on the first screen.\n- **Body:** a vertical list of categorised links; a filter row above it or a disclosure, never a sidebar by default.\n- **Divider:** hairline rules between rows, or no rules and bands of paper.\n- **Button:** the links are the buttons.\n- **Image:** none, or one photograph of the collection itself, and a small mark by each entry.\n- **Reveal:** none.\n\nReach for it for documentation hubs, knowledge bases, archive front pages, design-system entries, link pages with substance.\n\nAvoid for a hard sell (a launch, a checkout). Index-First serves a browsing audience; a personal site that offers its owner's time is fine.\n\nCompositions: Rows at full width (the layout rules).\n\n**Sample opening lines** (headers for what sits below, sometimes no more than a line):\n> *\"Selected work, 2018 to 2026.\"* A date range, no preamble.\n> *\"Everything published here, newest first.\"* Names the sort and the scope.\n> *\"Writer and photographer.\"* Three words that summarise the whole site."
  },
  {
   "number": 14,
   "name": "Narrative Workflow",
   "text": "## Narrative Workflow\n\nNumbered stages tell the story of how the user uses the product over time. Each section is a phase; the page is a process timeline.\n\n- **Heading:** the stage number rides inside the heading (`<h2>1.0 Intake</h2>`) or is generated by `<ol>` with `counter()`. Never a separate label beside the heading: that is an eyebrow at stage scale.\n- **Body:** each stage has a short explanation and one object at full size: a product capture 360px tall or more when the user gave screens, otherwise a figure or rows from the prompt (a timer, a count, the thing the stage makes). Three stages holding the same kind of object read as three features: vary the object from stage to stage.\n- **Divider:** a rule between stages, in the theme's rule weight; the number stays in the heading, never on the rule.\n- **Button:** the hero's one action, returning once at the foot (\"Start at stage one\"); links inside stages.\n- **Image:** a real capture per stage, often annotated, in a `<figure>` or a slot; with one screen or none, never a slot per stage.\n- **Reveal:** one horizontal sweep, on the first stage, when the theme allows a reveal; the later stages are simply there.\n\nReach for it for products with explicit workflows: project management, design-to-dev pipelines, writing tools.\n\nAvoid for tools that work in one moment. Narrative Workflow needs a real sequence.\n\nCompositions: Steps, each stage with its capture (the layout rules).\n\n**Sample opening lines** (stage headings: numbered, declarative, in process language, one stage per line):\n> *\"1. Sourdough overnight. 2. Score at dawn. 3. Pull at seven.\"* Three numbered stages, no marketing (Maple Street Bread).\n> *\"1.0 Parse. 2.0 Filter. 3.0 Route.\"* Versioned numbers, three concrete verbs (Streampipe).\n> *\"I. We design products that last twelve years. II. A material is sustainable when someone can repair it.\"* Roman numerals and declaratives (Meridian)."
  },
  {
   "number": 15,
   "name": "Split Studio",
   "text": "## Split Studio\n\nDiptych. Every major block divides the screen, text on one side, proof on the other, and the proof keeps its side down the page (one mirror at most, never a zigzag, the layout rules).\n\n- **Heading:** half the screen wide; the other half holds a capture or a supplied quote.\n- **Body:** text-and-proof rows that vary by weight, not by side: one lead row gives the proof the larger share, the rest split evenly; one column gap for all of them.\n- **Divider:** a clear gutter between halves; no rules.\n- **Button:** an outlined chip below the text half.\n- **Image:** on the proof side in every row: a real capture, or the product built in a slot (the imagery rules).\n- **Reveal:** the hero's two halves fade in once, 60 to 100ms apart; the rows below are simply there.\n\nReach for it for SaaS feature pages, developer tools that pair explanation with code, anything where every claim wants a visual proof.\n\nAvoid for narrative or photographic brands. Split halves the attention; some pages need one focus.\n\nCompositions: Split (the layout rules), the proof keeping its side.\n\n**Sample opening lines** (a positioning statement paired with a proof column):\n> *\"A studio for what comes next.\"* Italic display beside a selected-work column.\n> *\"Print discipline, on screen.\"* Two phrases, set like a masthead.\n> *\"We design and build products for small ambitious teams.\"* Names the verbs and the audience."
  },
  {
   "number": 16,
   "name": "Feature Stack",
   "text": "## Feature Stack\n\nSticky left pane holding the heading, scroll-synced right pane cycling through related captures. Paced like film.\n\n- **Heading:** held inside the sticky pane; persists while content cycles beside it.\n- **Body:** two columns, left sticky, right scrolling; the right pane plays through 3 to 6 detail captures per section.\n- **Divider:** section bands; the sticky pane re-anchors per section, at `top: var(--banner-height)` under a sticky nav.\n- **Button:** in the sticky pane, shown once the section's last capture is reached; with scripting off it is simply there.\n- **Image:** the scrolling column is real captures, or the product built in slots until they arrive (the imagery rules); never a run of empty frames.\n- **Reveal:** none of the fade kind; the sticky scroll is the motion. Keep the pane on the left.\n\nReach for it for premium products, complex feature stories, anywhere the pacing should be controlled as the visitor scrolls.\n\nAvoid for mobile-first audiences without a strong fallback. Sticky scroll-sync is rough on small screens.\n\nCompositions: a pinned Split (the layout rules).\n\nMobile: under 60rem the sticky pane becomes a heading above its captures, stacked in flow.\n\n**Sample opening lines** (pin one statement, then walk the visitor through):\n> *\"Plan, build, ship.\"* Three verbs, three sticky panes.\n> *\"Read anything that emits lines.\"* Names what is possible, then walks through it (Streampipe).\n> *\"From stdin, through the pipe, into your dashboard.\"* Names the data path, then explains each step."
  },
  {
   "number": 17,
   "name": "Type Specimen",
   "text": "## Type Specimen\n\nThe typeface is the design. Foundry pages and design systems where a custom face is the proof.\n\n- **Heading:** the typeface set at several sizes, demonstrating what it does.\n- **Body:** a progressive demonstration: display size, body size, italic, language coverage, OpenType features.\n- **Divider:** a `<figcaption>` under each specimen; a caption below is legal, a label above is an eyebrow.\n- **Button:** one outlined action (\"Buy the family\") in the fold, returning at the foot.\n- **Image:** none; the typography is the imagery.\n- **Reveal:** one type-unmask, on the first specimen as it paints; the rest is simply there.\n\nReach for it for type foundries, design systems where a custom face is the differentiator, font product pages.\n\nAvoid when the brand uses an off-the-shelf face. Type Specimen needs something distinctive to celebrate.\n\n**Sample opening lines** (foundry voice: name the face, the weights, the use):\n> *\"Corvid Display, set at 96pt.\"* Names the face and the size, nothing else.\n> *\"Eight weights. Three optical sizes. One good italic.\"* Counts the system in three short phrases.\n> *\"A type system for editorial.\"* Refusal of the verb, one noun phrase."
  },
  {
   "number": 18,
   "name": "Portfolio Grid",
   "text": "## Portfolio Grid\n\nFilterable cards of projects. Studio and designer homepages where the work is the product.\n\n- **Heading:** a short line above the grid; no display.\n- **Body:** a responsive grid of project cards, same size or with slight size variation; image tracks `minmax(0, 1fr)`.\n- **Divider:** the filter row above the grid; no internal rules.\n- **Button:** a link inside each card (\"View the case study\"); no global CTA. The fold's one visible action is the first card's link.\n- **Image:** a thumbnail per card, from the user's work; until it arrives, the projects are set in type with one slot at most.\n- **Reveal:** card fade on filter change.\n\nReach for it for design studios, agencies, photographer portfolios, any creative business where the work is the pitch.\n\nAvoid for products. Portfolio Grid is a service-business shape.\n\nCompositions: Grid with a filter row (the layout rules).\n\n**Sample opening lines** (name the volume and the era):\n> *\"Selected work, 2018 to 2026.\"* A date range, nothing else.\n> *\"Twelve projects, six clients, two countries.\"* Three counts, no adjective.\n> *\"Work, indexed by year.\"* The index is the whole site."
  },
  {
   "number": 19,
   "name": "Map / Diagram",
   "text": "## Map / Diagram\n\nA single large spatial diagram organises the page: flowchart, floor plan, network graph, system map. Information is laid out spatially, not linearly.\n\n- **Heading:** an orientation head at the section size above or beside the map; the map carries the page.\n- **Body:** the map itself, nodes and edges, with a legend.\n- **Divider:** none inside; the diagram is one composition.\n- **Button:** links inside nodes; the page's one action sits with the orientation phrase, inside the fold, never under the map.\n- **Image:** the map is the image: SVG drawn from the real places or the real system, with hover states, labelled or `aria-hidden` with a text legend carrying every fact. Geometry that is geometry is a first-class medium.\n- **Reveal:** node-by-node ink-on as the map enters the viewport, capped at five nodes, once.\n\nReach for it for system overviews, ecosystem maps, process diagrams, organisation charts.\n\nAvoid as a substitute for narrative. Some stories should not be read spatially.\n\nMobile: under 60rem the map scrolls sideways inside a wrapper, or collapses to an ordered list of its nodes.\n\n**Sample opening lines** (name the path or the territory):\n> *\"Browser, then API, then database. Tracejam sits between the last two.\"* Names the layers and the position.\n> *\"From stdin, through the pipe, into your dashboard.\"* Labels the flow drawn below.\n> *\"Three tiers across two regions, one ledger.\"* Counts the system, geographic and structural."
  },
  {
   "number": 20,
   "name": "Ecosystem Index",
   "text": "## Ecosystem Index\n\nMultiple discovery surfaces: featured, latest, by category, by people. The platform's value is browsing, not declaration.\n\n- **Heading:** a prompt positioning line; no display.\n- **Body:** several horizontal rails or grids, each surfacing a different cut of the platform's content.\n- **Divider:** each rail opens with its own `<h2>`, never a label band; a hairline or a change of paper between rails.\n- **Button:** a link at each rail's edge carrying a verb (\"See all templates\"); rarely a global CTA, so the fold's one visible action is the first rail's link.\n- **Image:** thumbnails throughout; the page is dense imagery, all of it the platform's real content.\n- **Reveal:** none.\n\nReach for it for community platforms, content marketplaces, asset stores, any curated catalogue front page.\n\nAvoid for single-product pages. Ecosystem needs several things to surface.\n\n**Sample opening lines** (rail headings, dated, with a count):\n> *\"Featured this week.\"* Then *\"Latest.\"* Then *\"By category.\"* Three rail headings, each on its own line.\n> *\"What is on this week, the editor's pick, and the whole catalogue.\"* Names cadence, curation and breadth in one sentence.\n> *\"Made by the people who use it, sorted by the people who read it.\"* Second-position copy that breaks the template."
  },
  {
   "number": 21,
   "name": "Component Playground",
   "text": "## Component Playground\n\nInteractive code-and-preview blocks are the page's primary content. Each block previews a thing and shows how to copy it.\n\n- **Heading:** each category is a real `<h2>` (\"Buttons\", \"Forms\", \"Cards\") in the display face, sentence case; never a label band.\n- **Body:** a preview, then its code, block after block, often with a tab row to switch frameworks; the row scrolls sideways under 60rem.\n- **Divider:** a change of paper per category; hairlines between examples.\n- **Button:** a \"Copy\" button on every code block; its label swaps to \"Copied\", never a toast.\n- **Image:** the previews are the imagery; one photograph band of the real machines or setting at most.\n- **Reveal:** none.\n\nReach for it for design systems, component libraries, snippet sites, framework documentation.\n\nAvoid for marketing pages. Playground is utility, not pitch.\n\nMono is legal here only inside the code blocks; tab labels and captions stay in the body face.\n\n**Sample opening lines** (tangible: open on a real example, not a claim):\n> *\"Try it inline. Then take it home.\"* Two short imperatives.\n> *\"Every example is editable. Every output is real.\"* Pairs the claim with its proof.\n> *\"From `npm install` to your first chart in eight lines.\"* Names the step count, makes a concrete promise."
  }
 ],
 "fonts": {
  "EB Garamond": [
   "serif",
   "wght@400;600;800"
  ],
  "Cardo": [
   "serif",
   "wght@400;600;800"
  ],
  "Castoro": [
   "serif",
   "wght@400;600;800"
  ],
  "Piazzolla": [
   "serif",
   "wght@400;600;800"
  ],
  "Alegreya": [
   "serif",
   "wght@400;600;800"
  ],
  "Marcellus": [
   "serif",
   "wght@400;600;800"
  ],
  "Newsreader": [
   "serif",
   "wght@400;600;800"
  ],
  "Literata": [
   "serif",
   "wght@400;600;800"
  ],
  "Source Serif 4": [
   "serif",
   "wght@400;600;800"
  ],
  "Spectral": [
   "serif",
   "wght@400;600;800"
  ],
  "Vollkorn": [
   "serif",
   "wght@400;600;800"
  ],
  "Cormorant": [
   "serif",
   "wght@400;600;800"
  ],
  "Lora": [
   "serif",
   "wght@400;600;800"
  ],
  "Gloock": [
   "serif",
   "wght@400;600;800"
  ],
  "Libre Bodoni": [
   "serif",
   "wght@400;600;800"
  ],
  "Abril Fatface": [
   "serif",
   "wght@400;600;800"
  ],
  "Rozha One": [
   "serif",
   "wght@400;600;800"
  ],
  "Besley": [
   "serif",
   "wght@400;600;800"
  ],
  "Bodoni Moda": [
   "serif",
   "wght@400;600;800"
  ],
  "Playfair Display": [
   "serif",
   "wght@400;600;800"
  ],
  "DM Serif Display": [
   "serif",
   "wght@400;600;800"
  ],
  "Prata": [
   "serif",
   "wght@400;600;800"
  ],
  "Libre Caslon Display": [
   "serif",
   "wght@400;600;800"
  ],
  "Yeseva One": [
   "serif",
   "wght@400;600;800"
  ],
  "Young Serif": [
   "serif",
   "wght@400;600;800"
  ],
  "Arvo": [
   "serif",
   "wght@400;600;800"
  ],
  "Hepta Slab": [
   "serif",
   "wght@400;600;800"
  ],
  "Domine": [
   "serif",
   "wght@400;600;800"
  ],
  "Alfa Slab One": [
   "serif",
   "wght@400;600;800"
  ],
  "Solway": [
   "serif",
   "wght@400;600;800"
  ],
  "Zilla Slab": [
   "serif",
   "wght@400;600;800"
  ],
  "Roboto Slab": [
   "serif",
   "wght@400;600;800"
  ],
  "Bitter": [
   "serif",
   "wght@400;600;800"
  ],
  "Rokkitt": [
   "serif",
   "wght@400;600;800"
  ],
  "Rethink Sans": [
   "sans",
   "wght@400;600;800"
  ],
  "Reddit Sans": [
   "sans",
   "wght@400;600;800"
  ],
  "Albert Sans": [
   "sans",
   "wght@400;600;800"
  ],
  "Hanken Grotesk": [
   "sans",
   "wght@400;600;800"
  ],
  "Schibsted Grotesk": [
   "sans",
   "wght@400;600;800"
  ],
  "Familjen Grotesk": [
   "sans",
   "wght@400;600;800"
  ],
  "Host Grotesk": [
   "sans",
   "wght@400;600;800"
  ],
  "Libre Franklin": [
   "sans",
   "wght@400;600;800"
  ],
  "Bricolage Grotesque": [
   "sans",
   "wght@400;600;800"
  ],
  "Funnel Display": [
   "sans",
   "wght@400;600;800"
  ],
  "Radio Canada Big": [
   "sans",
   "wght@400;600;800"
  ],
  "Wix Madefor Display": [
   "sans",
   "wght@400;600;800"
  ],
  "Red Hat Display": [
   "sans",
   "wght@400;600;800"
  ],
  "Epilogue": [
   "sans",
   "wght@400;600;800"
  ],
  "Archivo": [
   "sans",
   "wght@400;600;800"
  ],
  "Chivo": [
   "sans",
   "wght@400;600;800"
  ],
  "Geist": [
   "sans",
   "wght@400;600;800"
  ],
  "IBM Plex Sans": [
   "sans",
   "wght@400;600;800"
  ],
  "Public Sans": [
   "sans",
   "wght@400;600;800"
  ],
  "Onest": [
   "sans",
   "wght@400;600;800"
  ],
  "Archivo Black": [
   "sans",
   "wght@400;600;800"
  ],
  "Anton": [
   "sans",
   "wght@400;600;800"
  ],
  "Bowlby One": [
   "sans",
   "wght@400;600;800"
  ],
  "Dela Gothic One": [
   "sans",
   "wght@400;600;800"
  ],
  "Unbounded": [
   "sans",
   "wght@400;600;800"
  ],
  "Big Shoulders Display": [
   "sans",
   "wght@400;600;800"
  ],
  "Syne": [
   "sans",
   "wght@400;600;800"
  ],
  "Lexend": [
   "sans",
   "wght@400;600;800"
  ],
  "League Spartan": [
   "sans",
   "wght@400;600;800"
  ],
  "Afacad": [
   "sans",
   "wght@400;600;800"
  ],
  "Outfit": [
   "sans",
   "wght@400;600;800"
  ],
  "Jost": [
   "sans",
   "wght@400;600;800"
  ],
  "Gabarito": [
   "sans",
   "wght@400;600;800"
  ],
  "Geologica": [
   "sans",
   "wght@400;600;800"
  ],
  "Urbanist": [
   "sans",
   "wght@400;600;800"
  ],
  "Red Hat Text": [
   "sans",
   "wght@400;600;800"
  ],
  "Inclusive Sans": [
   "sans",
   "wght@400;600;800"
  ],
  "Varela Round": [
   "sans",
   "wght@400;600;800"
  ],
  "Nunito": [
   "sans",
   "wght@400;600;800"
  ],
  "Quicksand": [
   "sans",
   "wght@400;600;800"
  ],
  "Fredoka": [
   "sans",
   "wght@400;600;800"
  ],
  "Baloo 2": [
   "sans",
   "wght@400;600;800"
  ],
  "Teko": [
   "sans",
   "wght@400;600;800"
  ],
  "Antonio": [
   "sans",
   "wght@400;600;800"
  ],
  "Oswald": [
   "sans",
   "wght@400;600;800"
  ],
  "Barlow Condensed": [
   "sans",
   "wght@400;600;800"
  ],
  "Saira Condensed": [
   "sans",
   "wght@400;600;800"
  ],
  "Sofia Sans Extra Condensed": [
   "sans",
   "wght@400;600;800"
  ],
  "League Gothic": [
   "sans",
   "wght@400;600;800"
  ],
  "Six Caps": [
   "sans",
   "wght@400;600;800"
  ],
  "Bebas Neue": [
   "sans",
   "wght@400;600;800"
  ],
  "Fjalla One": [
   "sans",
   "wght@400;600;800"
  ],
  "Archivo Narrow": [
   "sans",
   "wght@400;600;800"
  ],
  "Ultra": [
   "sans",
   "wght@400;600;800"
  ],
  "Anybody": [
   "sans",
   "wght@400;600;800"
  ],
  "Bowlby One SC": [
   "sans",
   "wght@400;600;800"
  ],
  "Rubik Mono One": [
   "sans",
   "wght@400;600;800"
  ],
  "Titan One": [
   "sans",
   "wght@400;600;800"
  ],
  "Climate Crisis": [
   "sans",
   "wght@400;600;800"
  ],
  "Chango": [
   "sans",
   "wght@400;600;800"
  ],
  "Space Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "Fragment Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "Red Hat Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "Spline Sans Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "Sometype Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "Martian Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "Chivo Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "JetBrains Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "IBM Plex Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "DM Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "Geist Mono": [
   "mono",
   "wght@400;600;800"
  ],
  "Courier Prime": [
   "mono",
   "wght@400;600;800"
  ],
  "Press Start 2P": [
   "mono",
   "wght@400;600;800"
  ],
  "VT323": [
   "mono",
   "wght@400;600;800"
  ],
  "Pixelify Sans": [
   "mono",
   "wght@400;600;800"
  ],
  "Tiny5": [
   "mono",
   "wght@400;600;800"
  ],
  "DotGothic16": [
   "mono",
   "wght@400;600;800"
  ],
  "Workbench": [
   "mono",
   "wght@400;600;800"
  ],
  "Silkscreen": [
   "mono",
   "wght@400;600;800"
  ],
  "Shantell Sans": [
   "script",
   "wght@400;600;800"
  ],
  "Caveat": [
   "script",
   "wght@400;600;800"
  ],
  "Gochi Hand": [
   "script",
   "wght@400;600;800"
  ],
  "Reenie Beanie": [
   "script",
   "wght@400;600;800"
  ],
  "Grenze Gotisch": [
   "serif",
   "wght@400;600;800"
  ],
  "UnifrakturMaguntia": [
   "serif",
   "wght@400;600;800"
  ],
  "Pirata One": [
   "serif",
   "wght@400;600;800"
  ],
  "New Rocker": [
   "serif",
   "wght@400;600;800"
  ]
 },
 "themes": [
  {
   "name": "Almanac",
   "slug": "almanac",
   "genre": "editorial",
   "posture": "restrained",
   "paper": {
    "band": "mid",
    "L": 84,
    "hue": 245
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Hanken Grotesk"
   },
   "accent": {
    "band": "chromatic-magenta",
    "hue": 350
   },
   "keywords": [
    "almanac",
    "yearbook",
    "field guide",
    "reference",
    "handbook",
    "manual",
    "index",
    "catalogue",
    "encyclopedia",
    "data",
    "figures",
    "tables",
    "statistics",
    "research",
    "dataset",
    "records",
    "directory",
    "glossary",
    "specifications"
   ],
   "material": "cool slate stock with a pale printed sheet, blue-black ink, Hanken Grotesk heads over Newsreader prose with mono figures, two rule weights and square corners, one chart magenta",
   "photo": "muted",
   "pictured": "Workbench, Stage hero",
   "swatches": [
    "oklch(84% 0.012 245)",
    "oklch(81% 0.012 245)",
    "oklch(16% 0.020 245)",
    "oklch(45% 0.180 350)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@500;600&family=Newsreader:ital,wght@0,400;0,500;1,400;1,500&family=IBM+Plex+Mono:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Familjen Grotesk",
     "spec": "Familjen+Grotesk:wght@500;600"
    },
    {
     "face": "Schibsted Grotesk",
     "spec": "Schibsted+Grotesk:wght@500;600"
    }
   ],
   "displaySpec": "Hanken+Grotesk:wght@500;600",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(84% 0.012 245); --color-paper-2: oklch(81% 0.012 245); --color-paper-3: oklch(77% 0.012 245);\n  --color-ink: oklch(16% 0.020 245); --color-ink-2: oklch(24% 0.018 245); --color-muted: oklch(38% 0.016 245);\n  --color-rule: oklch(73% 0.013 240); --color-rule-2: oklch(32% 0.018 240);\n  --color-accent: oklch(45% 0.180 350); --color-accent-2: oklch(37% 0.160 350); --color-accent-ink: oklch(97% 0.006 245); --color-focus: oklch(46% 0.190 350);\n  --color-sheet: oklch(93.5% 0.008 245);\n  --font-display: \"Hanken Grotesk\", ui-sans-serif, system-ui, sans-serif;\n  --font-body: \"Newsreader\", ui-serif, Georgia, serif;\n  --font-outlier: \"IBM Plex Mono\", ui-monospace, monospace;\n  --radius-card: 0; --radius-pill: 2px; --rule-hair: 1px; --rule-bar: 2px; --shadow-card: none;\n  --tracking-display: -0.02em; --display-weight: 600;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.65) contrast(0.97); }",
   "text": "# Almanac\n\nThe register of a reference book: cool slate stock, blue-black ink, Hanken Grotesk heads over Newsreader prose, figures in mono lined up to the decimal, rules in two weights, and one deep magenta, the colour a sea chart prints its lights in, kept small. It reads as exact because the rules and the numerals hold the authority, not colour or ornament. It is not a dashboard on grey and not a warm editorial page.\n\n## Type\n\n- **Display:** Hanken Grotesk 600 for every head, `--tracking-display`, line-height 1.05, sentence case, roman; the hero head tightens to -0.035em at line-height 0.95. The grotesk sets structure; the serif never sets a head.\n- **Body:** Newsreader 400 and 500 with optical sizing, line-height 1.55; italic is in-paragraph emphasis only.\n- **Labels, captions, table heads, meta:** Newsreader 500 a step smaller, sentence case, `--color-muted`. Never mono.\n- **Figures:** IBM Plex Mono 400 and 500 with `tabular-nums`, right-aligned in a column, decimals lined up. Mono sets numerals and nothing else; a lone figure (a price, a count) may run to `--text-display` in Plex Mono 500 at -0.04em.\n\n## Surfaces\n\n- Two rule weights: `--rule-hair` in `--color-rule` parts rows and divisions; `--rule-bar` in `--color-rule-2` draws one firm line under a head or a table head. Nothing heavier.\n- Square corners on every surface, 2px at most on a control. No boxed cards, no shadows: depth is a rule and a paper step (`--color-paper-2` on a well or an alternate row).\n- The sheet: `--color-sheet` is the printed page, a pale stock laid on the slate with a 2px ink rule at its head and hairlines inside; the product's own pages and tables sit on it, never a paragraph.\n- Bands: a `--color-paper-2` band, or one `--color-ink` band with paper text and mono in the sheet colour. Two bands a page at most; never a magenta field.\n- Photographs: the subject at working distance (a harbour at low water, a slipway, the sea under weather), mid to far, flat overcast or first light, no face to the lens. Square, an inset 1px `--color-rule-2` outline, full-bleed or across ten columns; a caption beneath carries a fact; type never sits on a photograph.\n- No texture: ruled paper, never a card surface.\n\n## Range\n\n- **The page itself:** a table set as the printed book sets it, on the sheet: a dated head over a 2px rule, the row names in Newsreader, times and heights in Plex Mono right-aligned, one row in magenta where the page points; it carries a hero or a split on its own.\n- **One chart, set large:** a single series in magenta at 2px across twelve columns, the night or the off-hours shaded in paper steps, every turning point labelled in mono; with a control it becomes the page's one working thing.\n- **The file on the ink band:** a header row and a handful of sample lines in Plex Mono in the sheet colour, the column names in magenta, a caption that says what the full file holds.\n- **A comparison of editions or plans:** a Table of two or three columns, the firm rule under the head, prices as mono figures, the actions in the last row.\n\n## Controls\n\n- A magenta filled control (`--color-accent-ink` on `--color-accent`) beside a hairline-outlined control in ink, both Hanken Grotesk 500 at the 2px radius.\n- Links in ink with a 1px magenta underline at a 0.15em offset that thickens on hover; inputs square with a 1px `--color-muted` edge.\n- Magenta stays under 5% of a screen: the filled control, link underlines, the one series a chart argues from.\n\n## Motion\n\nNothing moves except state: a row that links tints on hover, a link's underline thickens. No reveal, no count-up, no marquee.\n\n## Voice\n\nDeclarative, dated, exact: cite the figure, the edition, the source, the unit. Never a hype adjective.\n\n## Do-nots\n\n- Never a hot pink or a violet; the magenta holds at L 44, hue 350, deep enough to read as a chart's print.\n- Never warm or white paper; slate at hue 245, always tinted.\n- Never a boxed card or a drop shadow; two rule weights carry every surface.\n- Never a giant count as the hero, a page of small charts, or one mark for each day or port: one chart, set large, carries the data.\n- Never a decorative wave or line drifting behind the type; a curve appears only as a chart with its axes.\n- Never proportional figures in a column; numerals that compare are Plex Mono, tabular, right-aligned.\n\n## Build hint\n\n```css\nbody { color: var(--color-ink-2); }\nh1, h2, h3 { font-weight: 600; color: var(--color-ink); }\n.num, td.num { font-family: var(--font-outlier); font-variant-numeric: tabular-nums; text-align: right; }\nthead th, .rule-firm { border-bottom: var(--rule-bar) solid var(--color-rule-2); }\nth { font: 500 var(--text-sm)/1.3 var(--font-body); color: var(--color-muted); text-align: left; }\ntd { border-top: var(--rule-hair) solid var(--color-rule); }\n.btn { border: var(--rule-hair) solid var(--color-ink); border-radius: var(--radius-pill); padding: var(--space-sm) var(--space-lg); font: 500 var(--text-sm)/1 var(--font-display); color: var(--color-ink); background: transparent; }\n.btn--primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); } .btn--primary:hover { background: var(--color-accent-2); }\n.well { background: var(--color-paper-2); border-top: var(--rule-bar) solid var(--color-rule-2); }\n.sheet { background: var(--color-sheet); border-top: var(--rule-bar) solid var(--color-ink); }\n.band--ink { background: var(--color-ink); color: var(--color-paper); }\n.chart .series { fill: none; stroke: var(--color-accent); stroke-width: 2; }\n.photo > img { outline: var(--rule-hair) solid var(--color-rule-2); outline-offset: -1px; }\na { color: var(--color-ink); text-decoration-color: var(--color-accent); text-underline-offset: 0.15em; } a:hover { text-decoration-thickness: 2px; }\n```"
  },
  {
   "name": "Arcade",
   "slug": "arcade",
   "genre": "playful",
   "posture": "full-palette",
   "paper": {
    "band": "dark",
    "L": 14,
    "hue": 312
   },
   "display": {
    "class": "pixel",
    "face": "Silkscreen and Bungee"
   },
   "accent": {
    "band": "chromatic-ember",
    "hue": 40
   },
   "keywords": [
    "game",
    "indie",
    "game studio",
    "launch party",
    "demo night",
    "hackathon",
    "festival",
    "meetup",
    "retro",
    "pixel",
    "arcade",
    "nostalgia",
    "synth",
    "lo-fi",
    "toy",
    "zine",
    "club night",
    "loud"
   ],
   "material": "aubergine CRT ground, lilac-white ink, Bungee capitals split in RGB over Chivo, Silkscreen figures, hard offset shadows, ember and acid signals",
   "photo": "tint accent",
   "pictured": "Marquee Hero, Stage hero",
   "swatches": [
    "oklch(14% 0.04 312)",
    "oklch(18.5% 0.042 312)",
    "oklch(95% 0.014 315)",
    "oklch(66% 0.215 40)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Bungee:wght@400;500;700&family=Chivo:wght@400;700;900&family=Silkscreen:wght@700&display=swap",
   "alternates": [
    {
     "face": "DotGothic16",
     "spec": "DotGothic16:wght@400;700"
    },
    {
     "face": "Press Start 2P",
     "spec": "Press+Start+2P:wght@400;700"
    }
   ],
   "displaySpec": "",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(14% 0.04 312); --color-paper-2: oklch(18.5% 0.042 312); --color-paper-3: oklch(23% 0.045 312);\n  --color-ink: oklch(95% 0.014 315); --color-ink-2: oklch(87% 0.018 315); --color-muted: oklch(71% 0.024 315);\n  --color-rule: oklch(34% 0.05 312);\n  --color-accent: oklch(66% 0.215 40); --color-accent-2: oklch(88% 0.195 115); --color-accent-ink: oklch(14% 0.04 312);\n  --color-focus: oklch(88% 0.195 115);\n  --color-crt-r: oklch(63% 0.24 25); --color-crt-g: oklch(80% 0.25 140); --color-crt-b: oklch(60% 0.24 265); --color-crt-c: oklch(78% 0.14 200); --color-shade: oklch(8% 0.02 315);\n  --font-display: \"Bungee\", \"Impact\", sans-serif; --font-body: \"Chivo\", ui-sans-serif, sans-serif; --font-outlier: \"Silkscreen\", monospace;\n  --radius-card: 4px; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 2px;\n  --shadow-card: 6px 6px 0 var(--color-accent-2);\n  --tracking-display: 0; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-accent); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-paper); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Arcade\n\nA late-night cabinet: an aubergine ground under a CRT screen, Bungee capitals split in RGB over Chivo, Silkscreen figures, hard offset shadows, two loud inks that take turns like two players. Photographs come through the screen, tinted in the lead. It is loud through colour, lettering, light and press physics, never drawn props; not a neon synthwave poster, not a pixel-art game page.\n\nTwo dials. Colourway, lead over answer on ground: `ember` (the block above), `sodium` (80% 0.165 72 over 60% 0.145 242 on 14% 0.030 300) or `oxblood` (83% 0.150 90 over 58% 0.200 25 on 16% 0.028 330). Screen: `grille` (1px vertical RGB stripes at low alpha) or `mask` (a triad dot lattice on a 3px pitch). Never mix two on a page.\n\n## Type\n\n- **Display:** Bungee 400, uppercase, untracked, line-height 1.02, for the h1, one statement line and the wordmark, each under 28 characters. It carries the RGB split: 1 to 2px of `--color-crt-r` one way and `--color-crt-c` the other, zero blur, one split line per screen.\n- **Heads and body:** Chivo; section heads 900 at -0.02em and line-height 1, sentence case; prose 400 at 1.6.\n- **Figures:** Silkscreen 700, untracked, tabular, at 40px and up only (it smears smaller), in the two inks, with the unit beside it in Chivo 700. Never a word in Silkscreen but a unit like PM.\n- **Labels:** Chivo 700 a step smaller, sentence case.\n\n## Surfaces\n\n- `--rule-bar` on wells and anything pressable, `--rule-hair` in `--color-rule` between rows; 4px radius, square tags and inputs.\n- Depth: the zero-blur acid offset on anything pressable, a ground step on a well, the cursor row (a row filled ember with `--color-accent-ink` type, like a selected menu line) for the one thing a list wants chosen. Never blur.\n- Bands: `--color-paper-2` under the screen, or one ember field with `--color-accent-ink` type and no RGB split. Two a page at most.\n- Photographs: the night from inside the room: hands on a stick, keys lit from below, players from behind, nobody facing the lens. Tinted, a `--rule-bar` border, under the screen; big and few.\n- The screen: the dial's layer and a `--color-shade` scanline, static, on bands, wells and photographs; never under running text, never a bezel.\n\n## Range\n\n- **Figures as a score line:** the prompt's real numbers in Silkscreen at `--text-display-s` and up, ember and acid alternating, parted by `--rule-bar` verticals across the twelve columns.\n- **Two-player comparison:** two wells side by side, one keyed ember and one acid (a top bar and the figure ink), rows matched across them for two audiences or two choices; the inks are the players, nothing is drawn.\n- **A timetable or price list as a menu:** Rows of Silkscreen times or prices against Chivo 900 titles on hairlines, one cursor row lit ember.\n- **Statement and working control:** one Bungee line at display size on the ember field; or the press surface as a stepper with a running total in Silkscreen at display size.\n\n## Controls\n\n- The press surface: an ember fill, Chivo 700, a `--rule-bar` ink border and the acid offset, beside the same surface unfilled. Hover moves away from the shadow, active slams toward it; a stepper button is the same surface square.\n- Links in ink with a 2px acid underline; inputs 52px, square, a `--rule-bar` border in `--color-muted`.\n- Ember leads and acid answers across controls and figures; never a third ink.\n\n## Motion\n\nPress physics on `--dur-micro` and `--ease-out`. A cursor row lights on `steps(1)`, no fade; the RGB split may widen 1px on a display line that links.\n\n## Voice\n\nCoin-op plain, said over the noise: the night, the hour, the door price, the machines. Short lines, verbs first, no nostalgia.\n\n## Do-nots\n\n- Never magenta and cyan as the pair, never a starfield; the screen is the texture.\n- Never a soft shadow, a phosphor glow or a gradient on a button.\n- Never a drawn sprite, joystick, controller or pixel character; the night is photographed.\n- Never a page of tinted photographs back to back: an ember picture beside an ember picture is one orange wall.\n\n## Build hint\n\n```css\nh1, .display { font-family: var(--font-display); font-weight: 400; line-height: 1.02; text-transform: uppercase; text-shadow: -1.5px 0 0 var(--color-crt-r), 1.5px 0 0 var(--color-crt-c); }\nh2, h3 { font-family: var(--font-body); font-weight: 900; letter-spacing: -0.02em; line-height: 1; }\n.figure { font-family: var(--font-outlier); font-weight: 700; color: var(--color-accent-2); font-variant-numeric: tabular-nums; }\n.btn { background: var(--color-accent); color: var(--color-accent-ink); border: var(--rule-bar) solid var(--color-ink); border-radius: var(--radius-card); padding: var(--space-sm) var(--space-lg); font-weight: 700;\n  box-shadow: var(--shadow-card); transition: translate var(--dur-micro) var(--ease-out), box-shadow var(--dur-micro) var(--ease-out); }\n.btn:active { translate: 3px 3px; box-shadow: 2px 2px 0 var(--color-accent-2); }\n.btn--secondary { background: transparent; color: var(--color-ink); }\n.row:hover, .row[aria-current] { background: var(--color-accent); color: var(--color-accent-ink); transition: background-color var(--dur-micro) steps(1); }\n.well { background: var(--color-paper-2); border: var(--rule-bar) solid var(--color-rule); border-radius: var(--radius-card); }\n.crt { position: relative; isolation: isolate; }\n.crt::after { content: \"\"; position: absolute; inset: 0; pointer-events: none;\n  background-image:\n    repeating-linear-gradient(to right, color-mix(in oklab, var(--color-crt-r) 5%, transparent) 0 1px, color-mix(in oklab, var(--color-crt-g) 5%, transparent) 1px 2px, color-mix(in oklab, var(--color-crt-b) 5%, transparent) 2px 3px),\n    repeating-linear-gradient(to bottom, transparent 0 2px, color-mix(in oklab, var(--color-shade) 16%, transparent) 2px 3px); }\n```"
  },
  {
   "name": "Atelier",
   "slug": "atelier",
   "genre": "editorial",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 94.5,
    "hue": 76
   },
   "display": {
    "class": "roman-serif",
    "face": "Newsreader"
   },
   "accent": {
    "band": "cool",
    "hue": 248
   },
   "keywords": [
    "fashion",
    "atelier",
    "couture",
    "fragrance",
    "gallery",
    "exhibition",
    "museum",
    "ceramics",
    "furniture",
    "homeware",
    "architecture",
    "design studio",
    "lookbook",
    "collection",
    "craft",
    "small-batch",
    "made by hand",
    "brand story",
    "luxury",
    "object",
    "hotel",
    "boutique hotel",
    "hospitality",
    "stay"
   ],
   "material": "limewash paper under a slow luminous air, deep umber ink, Newsreader light over Hanken Grotesk, cotton card stock with fibre and pressed type, hairlines, matted prints in warm daylight, one cool slate signal",
   "photo": "warm con=-6 vib=-10",
   "pictured": "Gallery Hang, Diffusion hero",
   "swatches": [
    "oklch(94.5% 0.010 76)",
    "oklch(91.8% 0.013 74)",
    "oklch(19% 0.024 52)",
    "oklch(41% 0.075 248)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Newsreader:wght@300;400&family=Hanken+Grotesk:wght@400&display=swap",
   "alternates": [
    {
     "face": "Marcellus",
     "spec": "Marcellus:wght@300;400"
    },
    {
     "face": "EB Garamond",
     "spec": "EB+Garamond:wght@300;400"
    }
   ],
   "displaySpec": "Newsreader:wght@300;400",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(94.5% 0.010 76); --color-paper-2: oklch(91.8% 0.013 74); --color-paper-3: oklch(88% 0.015 72);\n  --color-ink: oklch(19% 0.024 52); --color-ink-2: oklch(31% 0.018 54); --color-muted: oklch(47% 0.014 60);\n  --color-rule: oklch(81% 0.011 70);\n  --color-accent: oklch(41% 0.075 248); --color-accent-ink: oklch(96% 0.008 76); --color-focus: oklch(50% 0.095 248);\n  --color-card: oklch(97.6% 0.007 82); --color-card-edge: oklch(86% 0.012 72); --color-pencil: oklch(52% 0.010 62);\n  --card-lit: oklch(98.4% 0.006 84); --card-shade: oklch(96.4% 0.008 78); --lit: oklch(99.6% 0.004 85 / 0.9);\n  --stain-1: oklch(70% 0.075 14); --stain-2: oklch(66% 0.055 132); --stain-3: oklch(60% 0.080 58); --stain-4: oklch(68% 0.045 206);\n  --font-display: \"Newsreader\", Georgia, serif; --font-body: \"Hanken Grotesk\", system-ui, sans-serif;\n  --font-outlier: var(--font-body);\n  --radius-card: 0; --radius-pill: 3px; --rule-hair: 1px; --rule-head: 1px;\n  --shadow-card: 0 0 0 1px oklch(30% 0.03 55 / 0.05), 0.5px 1px 1px oklch(30% 0.03 55 / 0.08), 3px 8px 14px -6px oklch(30% 0.03 55 / 0.14), 14px 36px 64px -28px oklch(30% 0.03 55 / 0.3);\n  --tracking-display: -0.018em; --tracking-statement: -0.022em; --display-weight: 300; --statement-weight: 300; --serif-small: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: sepia(0.28) saturate(0.89) contrast(0.94); }",
   "text": "# Atelier\n\nThe register of a maker's catalogue held in still air: limewash paper with a slow, luminous haze moving behind it, deep umber ink, Newsreader light in heads and statements, Hanken Grotesk for reading, hairlines, one slate signal nearly as dark as the ink. The things a house hands you (a sample strip, a card, a numbered print) are built on cotton stock, lit from the top left, with pressed type and fibre. Not a cream page with a thin luxury serif, not a product page with a blue button.\n\n## Type\n\n- **Display and statement:** Newsreader 300 for every head and for a sentence or a figure at `--text-display-s` or larger, line-height 1.02 to 1.1, sentence case, roman. One weight and one colour a head.\n- **Small serif:** Newsreader 400 for `h3`, a name on a card, a day, an entry numeral; never under 16px, never a paragraph.\n- **Body:** Hanken Grotesk 400, line-height 1.6, `--color-ink-2`. Three weights a page: Newsreader 300 and 400, Hanken 400.\n- **Labels:** the wall label: Hanken 400 a step smaller, sentence case, untracked; the object in ink, the material or number in `--color-muted`. A numbered edition is pencilled: a blank rule for the hand, then the run, in `--color-pencil`.\n\n## Surfaces\n\n- The air: one fixed WebGL field behind the page, domain-warped noise drifting upward in cream and pale amber veils, mixed in linear light, rendered at half size; the pointer's recent path parts it and a chosen item tints it. It shows through the hero and one or two zones; paper sections cover it. A still frame of the same field is the fallback. Never a gradient blob, never a photograph.\n- Texture is generated as feTurbulence data URIs: `--grain` (180px, 1.15) multiplied at 0.16 over the air, `--fibre` (220px, 0.85) on all card stock.\n- Card stock: cotton in `--color-card`, 2px corners, `--shadow-card`, an inset lit edge top left, an inner hairline frame inset 14px in `--color-card-edge`; type on it is pressed (a 1px lit text shadow below).\n- Sample strips: slim cotton blotters with a pointed tip, the item's stain wicking up from the tip, the name printed small and vertical. They fan from a rivet beside a head, hang from a rail as tabs (the chosen one let down on a thread), or tuck behind a card.\n- Hairlines on rows; a table or list opens on an ink `--rule-head` rule. Photographs: still life and rooms in warm daylight, hung square with a wall label; the lead picture is a print on a thin cotton mat with a fine bevel and its edition pencilled beneath.\n\n## Range\n\n- **Statement:** one sentence of the prompt in Newsreader 300 across nine or ten columns, the pencilled edition line and a wall-text paragraph opening on a slate drop cap.\n- **The choice as strips:** the collection as blotters on a rail, each a real tab; the chosen one drops, its picture and wall label beside it.\n- **Timetable:** days or hours as a ruled table under the ink rule, names in Newsreader 400, a closed row muted, never struck through.\n- **The booking as a card:** the form as a letterpress card on cotton: the house name pressed, a ringed day picker (a blind impression around the chosen day), engraved time chips, ruled lines to write on, strips tucked behind.\n\n## Controls\n\n- A hairline-outlined control in ink at 3px (hover fills ink, paper text) beside an underlined link with a slate underline. No colour-filled control.\n- Choices on card stock are pressed in: inset shade top left, lit edge below; chosen takes a 1px ink ring. Fields on a card are a label over a ruled line.\n- The slate stays under 4% of a screen: underlines, the drop cap, the focus ring.\n\n## Motion\n\nFade-in after fonts; strips unfurl once on `--ease-out` over `--dur-long`; the air drifts, parts and tints, paused off screen. Reduced motion and no script: a still air, the first item chosen.\n\n## Voice\n\nHand-set, object-precise: the object, the material, the number made, the days the door is open. No superlatives, never \"shop now\" or \"discover\".\n\n## Do-nots\n\n- Never a warm accent; the signal is cool slate under chroma 0.09.\n- Never a bold or high-contrast head; Newsreader light carries the voice.\n- Never serif running text.\n- Never a flat white card or a blurred glass panel; card stock has fibre, a lit edge and one light from the top left.\n- Never two still lifes side by side at one size.\n\n## Build hint\n\n```css\nbody { color: var(--color-ink-2); line-height: 1.6; }\nh1, h2 { font-weight: var(--display-weight); color: var(--color-ink); } h3 { font-weight: var(--serif-small); }\n.ruled { border-top: var(--rule-head) solid var(--color-ink); } .ruled > * + * { border-top: var(--rule-hair) solid var(--color-rule); }\n.dropcap::first-letter { float: left; font: var(--serif-small) 3.3em/0.8 var(--font-display); padding: 0.1em 0.1em 0 0; color: var(--color-accent); }\n.btn { min-height: 52px; border: var(--rule-hair) solid var(--color-ink); border-radius: var(--radius-pill); padding: 0 var(--space-lg); color: var(--color-ink); background: transparent; transition: background-color var(--dur-short) var(--ease-out), color var(--dur-short) var(--ease-out); }\n.btn:hover { background: var(--color-ink); color: var(--color-paper); }\n.stock { border-radius: 2px; background: var(--fibre) 0 0 / 220px, linear-gradient(160deg, var(--card-lit), var(--color-card) 55%, var(--card-shade)); box-shadow: var(--shadow-card), inset 1px 1px 0 var(--lit); text-shadow: 0 1px 0 var(--lit); }\n.stock::before { content: \"\"; position: absolute; inset: 0.875rem; border: var(--rule-hair) solid var(--color-card-edge); }\n.air::after { content: \"\"; position: absolute; inset: 0; background-image: var(--grain); background-size: 180px; opacity: 0.16; mix-blend-mode: multiply; }\n```"
  },
  {
   "name": "Bloom",
   "slug": "bloom",
   "genre": "atmospheric",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 97,
    "hue": 72
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Albert Sans"
   },
   "accent": {
    "band": "warm",
    "hue": 36
   },
   "keywords": [
    "generative",
    "ai creative",
    "music",
    "song",
    "video",
    "image",
    "voice",
    "art",
    "make",
    "create",
    "compose",
    "render",
    "imagine",
    "prompt",
    "creative studio",
    "playground",
    "expressive",
    "warm",
    "daylight",
    "consumer creative",
    "portrait",
    "headshot",
    "selfie",
    "retouch"
   ],
   "material": "warm off-white paper with grain and a generated working grid, two quiet terracotta blooms, warm umber ink, Albert Sans with one roman Gloock figure, rubber and cased parts lit from above, part tones on rounded clips",
   "photo": "warm exp=4",
   "pictured": "Workbench, Stage hero",
   "swatches": [
    "oklch(97% 0.010 72)",
    "oklch(94.6% 0.013 70)",
    "oklch(21% 0.024 40)",
    "oklch(53% 0.145 36)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600&family=Gloock:wght@400&family=Geist+Mono:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Rethink Sans",
     "spec": "Rethink+Sans:wght@400;500;600"
    },
    {
     "face": "Familjen Grotesk",
     "spec": "Familjen+Grotesk:wght@400;500;600"
    }
   ],
   "displaySpec": "Albert+Sans:wght@400;500;600",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(97% 0.010 72); --color-paper-2: oklch(94.6% 0.013 70); --color-paper-3: oklch(91.5% 0.016 66);\n  --color-ink: oklch(21% 0.024 40); --color-ink-2: oklch(31% 0.022 46); --color-muted: oklch(49% 0.02 56);\n  --color-rule: oklch(88% 0.014 64); --color-sheet: oklch(98.7% 0.007 78);\n  --color-accent: oklch(53% 0.145 36); --color-accent-2: oklch(66% 0.10 55); --color-accent-soft: oklch(53% 0.145 36 / 0.11);\n  --color-accent-ink: oklch(98.5% 0.008 72); --color-focus: oklch(53% 0.145 36);\n  --lane-1: oklch(50% 0.04 55); --lane-2: oklch(48% 0.105 28); --lane-3: oklch(70% 0.115 72); --lane-4: oklch(65% 0.085 12);\n  --grid-16: oklch(21% 0.024 40 / 0.035); --grid-beat: oklch(21% 0.024 40 / 0.075); --grid-bar: oklch(21% 0.024 40 / 0.15); --grid-row: oklch(21% 0.024 40 / 0.045);\n  --rubber: oklch(55% 0.15 34); --rubber-hi: oklch(66% 0.125 42); --rubber-lo: oklch(43% 0.125 31);\n  --umber: oklch(30% 0.03 45); --bezel: oklch(92.5% 0.014 68); --case: oklch(93.5% 0.012 70);\n  --hi: oklch(99.6% 0.006 80 / 0.75); --shade-1: oklch(21% 0.024 40 / 0.08); --shade-2: oklch(21% 0.024 40 / 0.16); --shade-3: oklch(30% 0.06 40 / 0.28);\n  --font-display: \"Albert Sans\", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);\n  --font-outlier: \"Gloock\", Georgia, serif; --font-code: \"Geist Mono\", ui-monospace, monospace;\n  --radius-card: 18px; --radius-inner: 10px; --radius-clip: 6px; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: 0 1px 2px oklch(21% 0.024 40 / 0.06), 0 18px 36px -18px oklch(21% 0.024 40 / 0.26);\n  --shadow-lift: 0 2px 4px oklch(21% 0.024 40 / 0.07), 0 36px 72px -32px oklch(45% 0.1 40 / 0.34);\n  --tracking-display: -0.024em; --display-weight: 600;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: sepia(0.28) saturate(0.94) brightness(1.04); }",
   "text": "# Bloom\n\nDaylight on a working sheet: warm off-white paper with a faint grain, the medium's own grid (a piano roll, a timeline, a ruler) printed into the ground and fading out from the stage, umber ink, Albert Sans with one roman Gloock moment. The making happens on the grid in rounded clips; the parts you touch are physical: a rubber cap in a bezel, cases slid from a stack. It is not a dark generative canvas with neon glows, not a cream editorial page, not a terracotta poster.\n\n## Type\n\n- **Display:** Albert Sans 600 for every head, `--tracking-display`, line-height 1.04 to 1.08, sentence case, one colour: the ink.\n- **Body:** Albert Sans 400 at 17 to 18px, line-height 1.55; 500 for labels and controls. Three weights in all.\n- **The serif moment:** Gloock 400, roman, once a page: one figure at 160px or more, or one lede. Never a head, never italic.\n- **Labels:** Albert Sans 500 a step smaller, sentence case, `--color-muted`. Geist Mono only for a ruler's fine numerals and timecodes inside the built product.\n\n## Surfaces\n\n- The ground is the medium's grid in CSS: stacked linear gradients for bars, beats, sixteenths and rows (black-key rows tinted every octave for a piano roll), on `--color-sheet` behind the stage, then continued faintly past it and masked to fade out radially. The grid returns in small crops beside steps and at the close.\n- On the grid, the work: four part lanes in `--lane-*` tones as rounded clips (`--radius-clip`, a tinted gradient, an inset hairline in the lane tone, a lit top edge) carrying bar waveforms or notes; a hairline playhead; a key strip and a fine-numeral ruler.\n- Texture is generated: a 180px feTurbulence grain at 5% over the paper, and at 30% soft-light on rubber.\n- Light from above on every part. Two warm blooms stay, quieter: `--color-accent` near 8% top right, `--color-accent-2` near 5% bottom left, fixed.\n- Raised warm surfaces, never hairline boxes: `--shadow-card`, `--shadow-lift` for the one that matters. Two bands at most, never terracotta.\n- Photographs: daylight at home, hands, an instrument by a window; never a studio at night.\n\n## Range\n\n- **The input becoming the output on one grid:** what the user gives (a hum, a sketch, a line) drawn as a trace that settles onto the grid, the result growing in lanes beneath, and Play really plays it.\n- **Choices as cased spines:** options as a stack of cases (a colour band striped with light, a card label, pips for its parts); the chosen one slides out and the grid re-arranges.\n- **One figure in the serif** beside three steps, each with a small crop of the grid.\n- **The result as one clip** on the grid at the close, downloadable.\n\n## Controls\n\n- The primary is a rubber cap in a recessed bezel: a domed `--rubber` radial gradient lit from the top, grain, set in a `--bezel` well with an inset shade; it sits at the left of a `--color-sheet` pill with its label, and its ring breathes while the product listens. Press sinks it 1px.\n- Secondary: a sheet pill with a shade ring and a lit top edge, or an `--umber` pill.\n- Links in terracotta, underlined on hover; inputs 52px pills with a 1px `--color-muted` edge.\n\n## Motion\n\nOnce, in view: the input draws in (about 3 s), notes settle, the playhead glides home, lanes grow. Transforms and opacity, paused off screen. Reduced motion or no script: the finished arrangement, playhead at the start. The blooms never move.\n\n## Voice\n\nWarm, daylight, specific: the verb (hum, make, listen), the output (song, part, scene), and where.\n\n## Do-nots\n\n- Never a dark canvas, a neon glow or a third bloom.\n- Never a terracotta field or card; terracotta is rubber, a link, a lane.\n- Never a grid at full strength across a whole section; it fades from the stage.\n- Never an italic serif, and never the serif in a head or in two places.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); color: var(--color-ink); }\n.roll { --beat: 40px; --row: 14px; background-color: var(--color-sheet); background-image: linear-gradient(to right, var(--grid-bar) 1px, transparent 1px), linear-gradient(to right, var(--grid-beat) 1px, transparent 1px), linear-gradient(to right, var(--grid-16) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-row) 1px, transparent 1px); background-size: calc(var(--beat) * 4) 100%, var(--beat) 100%, calc(var(--beat) / 4) 100%, 100% var(--row); }\n.clip { --c: var(--lane-1); border-radius: var(--radius-clip); background: linear-gradient(color-mix(in oklab, var(--c) 18%, var(--color-sheet)), color-mix(in oklab, var(--c) 28%, var(--color-sheet))); box-shadow: inset 0 0 0 1px color-mix(in oklab, var(--c) 42%, transparent), inset 0 1px 0 var(--hi); }\n.rec { border-radius: 50%; background: radial-gradient(circle at 50% 30%, var(--bezel), var(--color-paper-3)); box-shadow: inset 0 2px 3px var(--shade-2), 0 1px 0 var(--hi); }\n.rec__cap { border-radius: 50%; background: radial-gradient(120% 110% at 50% 18%, var(--rubber-hi), var(--rubber) 48%, var(--rubber-lo)); box-shadow: inset 0 1px 0.5px var(--hi), 0 5px 9px -3px var(--shade-3); }\n.pill { border-radius: var(--radius-pill); background: var(--color-sheet); box-shadow: 0 0 0 1px var(--shade-1), 0 8px 18px -10px var(--shade-2), inset 0 1px 0 var(--hi); font-weight: 500; }\na { color: var(--color-accent); text-underline-offset: 0.2em; }\n```"
  },
  {
   "name": "Blueprint",
   "slug": "blueprint",
   "genre": "modern-minimal",
   "posture": "drenched",
   "paper": {
    "band": "mid",
    "L": 35,
    "hue": 256
   },
   "display": {
    "class": "geometric-sans",
    "face": "Chakra Petch"
   },
   "accent": {
    "band": "neutral",
    "hue": 240
   },
   "keywords": [
    "architecture",
    "architect",
    "engineering",
    "construction",
    "structural",
    "interiors",
    "planning",
    "surveying",
    "cad",
    "drafting",
    "fabrication",
    "prefab",
    "developer",
    "technical",
    "spec",
    "permit",
    "renovation",
    "build",
    "drawings",
    "architecture studio",
    "timber"
   ],
   "material": "prussian-blue sheet, white line ink, Chakra Petch capitals over IBM Plex Sans with mono measurements, square double keylines and dimension strings, photographs printed as cyanotypes, the white line as the only signal",
   "photo": "duotone paper-3 ink con=30 exp=-10",
   "pictured": "Bento Grid, Poster hero",
   "swatches": [
    "oklch(35% 0.105 256)",
    "oklch(31% 0.10 257)",
    "oklch(97% 0.012 240)",
    "oklch(97% 0.012 240)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600&family=IBM+Plex+Sans:wght@400;500&family=IBM+Plex+Mono:wght@500&display=swap",
   "alternates": [
    {
     "face": "Geologica",
     "spec": "Geologica:wght@600"
    },
    {
     "face": "Gabarito",
     "spec": "Gabarito:wght@600"
    }
   ],
   "displaySpec": "Chakra+Petch:wght@600",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(35% 0.105 256); --color-paper-2: oklch(31% 0.10 257); --color-paper-3: oklch(26.5% 0.095 258);\n  --color-ink: oklch(97% 0.012 240); --color-ink-2: oklch(90% 0.025 242); --color-muted: oklch(80% 0.045 244);\n  --color-rule: oklch(93% 0.02 240 / 0.85); --color-rule-2: oklch(93% 0.02 240 / 0.32);\n  --color-grid: oklch(97% 0.01 240 / 0.09); --color-grid-2: oklch(97% 0.01 240 / 0.2);\n  --color-accent: oklch(97% 0.012 240); --color-accent-ink: oklch(33% 0.105 256); --color-focus: oklch(97% 0.012 240);\n  --font-display: \"Chakra Petch\", ui-sans-serif, sans-serif; --font-body: \"IBM Plex Sans\", ui-sans-serif, sans-serif;\n  --font-outlier: \"IBM Plex Mono\", ui-monospace, monospace;\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-heavy: 2px; --shadow-card: none;\n  --tracking-display: -0.012em; --display-weight: 600; --sheet-inset: 20px; --tick: 14px;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-ink); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.3) brightness(0.9); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-paper-3); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Blueprint\n\nA drafting sheet as a material: Prussian-blue paper, a white line for ink, Chakra Petch drafted capitals over IBM Plex Sans, mono measurements with their units, keylines instead of cards, and photographs printed as cyanotypes, the sheet's blue in the shadows and its white in the light. It reads technical because everything is a line, a dimension or a print on one ground and the line is the only signal. It is not a dark product page with a blue gradient, not a neon wireframe.\n\nThree sheets.\n\n| Sheet | Ground, line, muted |\n| --- | --- |\n| **cyanotype** (default) | the tokens above |\n| **whiteprint** | ground `oklch(97.5% 0.006 240)`, ink `oklch(35% 0.105 256)`, muted `oklch(52% 0.07 255)` |\n| **brownline** | ground `oklch(86% 0.045 80)`, ink `oklch(28% 0.05 50)`, muted `oklch(45% 0.05 55)`, a red pencil `oklch(45% 0.19 28)` for annotation only |\n\n## Type\n\n- **Display:** Chakra Petch 600 for every head, `--tracking-display`, roman, one weight a head: the h1 and h2 uppercase at line-height 1.02 (55a), the h3 in sentence case.\n- **Body:** IBM Plex Sans 400 for prose and 500 for labels and controls; reversed on the sheet, nothing lighter than 400.\n- **Labels, captions, table heads, meta:** IBM Plex Sans 500 a step smaller, sentence case. IBM Plex Mono 500 sets a measurement with its unit, a stage or drawing number, a year on a dimension string and code, nothing else.\n\n## Surfaces\n\n- Lines only: 1px `--color-rule` keylines on every surface, and a second keyline in `--color-rule-2` 5px inside on a figure or a photograph. Radius 0, no shadows; depth is a second line, a `--rule-heavy` line or a one-step darker ground.\n- The dimension string: a hairline with a 45° tick (`--tick` long) at each end and short extension lines, its value set above it. It measures something real, never a decoration.\n- The grid: 24px minor lines in `--color-grid`, 120px major in `--color-grid-2`, offset by `--sheet-inset`, only under a drawing, a schedule or a chart of real data.\n- Bands: `--color-paper-2` or `--color-paper-3`, two a page at most; the sheet is already the colour (drenched), so there is no other field.\n- Photographs: structures built and building, shot square-on so they read like drawings (a frame going up, a roof from below, a model on a table), printed as cyanotypes inside the double keyline; pick frames with a real white and a real shadow, since grey prints flat. Type over one sits on a `--color-paper-3` scrim from its edge.\n\n## Range\n\n- **Figures as dimensions:** the prompt's one number in Chakra Petch at display size, set on a dimension string that spans ten or twelve columns between its two real ends (a first year and now, a smallest and largest span), the ends in mono.\n- **Tables as drawing registers:** a stage schedule, a deliverables list or a price list as a keylined table, stage numbers in mono in their own column, the row title one weight heavier, a `--rule-heavy` line under the head row; on `--color-paper-2` it reads as the register sheet of a set.\n- **Forms as a title block:** fields set as cells of a keylined block, each label at the cell's top left, the cells sized by what they hold, the submit in the ink fill at the block's foot.\n- **Comparisons and steps as elevations:** two options side by side as columns parted by one heavy line, or stages as a run along one long dimension string with a tick at each stage, each stage a numeral, a title and a line.\n\n## Controls\n\n- An ink-filled primary with sheet-coloured text beside a 1px-outlined secondary in ink, both square, 48px, IBM Plex Sans 500.\n- Links in ink with a 1px underline that clears on hover; inputs square, 48px, a 1px `--color-rule` keyline on `--color-paper-2`, the white focus ring, never a glow.\n- The line is the accent: white on blue, in rules, the primary fill and the focus ring.\n\n## Motion\n\nStatic, drafted. A rule or a dimension string may draw itself once a page (scaleX from its left tick over `--dur-long` on `--ease-out`); hover on a keylined surface that links darkens its ground one step.\n\n## Voice\n\nSpecification voice: the building type, the stage, the year, the format, a unit on every figure; nothing a drawing note could not carry.\n\n## Do-nots\n\n- Never a filled card, a blur or a lifted panel; the sheet has lines, not layers.\n- Never a second colour on the cyanotype, in type or in a photograph; the red pencil belongs to the brownline sheet.\n- Never a building, frame or section drawn to stand in for a project, and never a dimension string with an invented value; a drawing is real project data or it is absent.\n- Never the grid as wallpaper behind prose, and never a lowercase h1 or h2.\n- Never a rounded corner, anywhere.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 600; }\nh1, h2 { text-transform: uppercase; line-height: 1.02; }\n.num { font-family: var(--font-outlier); font-weight: 500; }\n.fig { position: relative; border: var(--rule-hair) solid var(--color-rule); }\n.fig::after { content: \"\"; position: absolute; inset: 5px; z-index: 2; border: var(--rule-hair) solid var(--color-rule-2); pointer-events: none; }\n.dim { position: relative; height: var(--rule-hair); background: var(--color-rule); }\n.dim::before, .dim::after { content: \"\"; position: absolute; top: calc(var(--tick) / -2); width: var(--rule-hair); height: var(--tick); background: var(--color-rule); transform: rotate(45deg); }\n.dim::before { left: 0; } .dim::after { right: 0; }\n.btn { border: var(--rule-hair) solid var(--color-rule); border-radius: 0; background: transparent; color: var(--color-ink); padding: var(--space-sm) var(--space-lg); font-weight: 500; }\n.btn--primary { background: var(--color-ink); border-color: var(--color-ink); color: var(--color-accent-ink); }\n```"
  },
  {
   "name": "Broadside",
   "slug": "broadside",
   "genre": "editorial",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 92,
    "hue": 88
   },
   "display": {
    "class": "display-condensed",
    "face": "Six Caps"
   },
   "accent": {
    "band": "warm",
    "hue": 33
   },
   "keywords": [
    "auction",
    "sale",
    "market",
    "fair",
    "event",
    "one night",
    "announcement",
    "town",
    "notice",
    "poster",
    "bill",
    "lots",
    "machinery",
    "tools",
    "festival",
    "fete",
    "hammer",
    "date",
    "venue",
    "tickets"
   ],
   "material": "grained buff stock, near-black ink, Six Caps and Bevan wood capitals over Archivo Narrow, ink rules at one point or five, one vermilion",
   "photo": "duotone ink paper con=20",
   "pictured": "Marquee Hero, Settled hero",
   "swatches": [
    "oklch(92% 0.028 88)",
    "oklch(88.5% 0.032 88)",
    "oklch(18% 0.01 50)",
    "oklch(53% 0.19 33)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Six+Caps:wght@400;500;700&family=Bevan:wght@400;500;700&family=Archivo+Narrow:wght@400;500;600&display=swap",
   "alternates": [
    {
     "face": "Antonio",
     "spec": "Antonio:wght@400;500;700"
    },
    {
     "face": "Sofia Sans Extra Condensed",
     "spec": "Sofia+Sans+Extra+Condensed:wght@400;500;700"
    }
   ],
   "displaySpec": "Six+Caps:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(92% 0.028 88); --color-paper-2: oklch(88.5% 0.032 88); --color-paper-3: oklch(85% 0.036 86);\n  --color-ink: oklch(18% 0.01 50); --color-ink-2: oklch(30% 0.012 50); --color-muted: oklch(43% 0.02 62);\n  --color-rule: oklch(75% 0.028 82);\n  --color-accent: oklch(53% 0.19 33); --color-accent-ink: oklch(95.5% 0.018 88); --color-focus: oklch(53% 0.19 33);\n  --font-display: \"Six Caps\", \"Impact\", sans-serif; --font-display-2: \"Bevan\", Georgia, serif;\n  --font-body: \"Archivo Narrow\", \"Arial Narrow\", ui-sans-serif, sans-serif;\n  --font-outlier: var(--font-body);\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 5px; --rule-frame: 3px;\n  --shadow-card: none;\n  --tracking-display: 0.02em; --display-weight: 400;\n  --grain: 0.08;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 30%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-paper); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.2); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-ink); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Broadside\n\nA printer's bill: grained buff stock, near-black ink, Six Caps fitted to the measure over Bevan, Archivo Narrow small print, rules at one point or five, one vermilion. It is loud because the capitals are tall and the rules heavy, never because anything is drawn; photographs print plainly in the ink, like the plate on a sale bill. Not a western pastiche, nor a soft cream editorial page.\n\nOne dial, the colourway.\n\n| Colourway | Stock | Ink | Accent |\n| --- | --- | --- | --- |\n| `bill` (default) | the block above | ink | vermilion |\n| `inked` | oklch(17% 0.01 60), grain screened | buff oklch(92% 0.028 88) | vermilion at oklch(63% 0.19 33); paper band dark |\n| `red-bill` | the vermilion | buff oklch(95.5% 0.018 88), 5.5:1 | buff; posture drenched |\n\n## Type\n\n- **Six Caps** 400, uppercase, line-height 0.88, `--tracking-display`, for the h1, big figures and fitted lines. It is fitted, not stepped: each line its own element that never wraps (`white-space: nowrap`, the 55b guard), its size set from its measured width in `cqi` so it fills its column exactly; lines stacked in one block differ in size, as type set by hand does.\n- **Bevan** 400 for section heads, item titles, the wordmark and short lines of fact; uppercase, untracked, line-height 1.\n- **Archivo Narrow** 400 and 600, line-height 1.5, for everything read; labels, table heads, captions and meta in its 500 a step smaller, sentence case, untracked, `--color-muted`. Figures are Six Caps, or Archivo Narrow tabular in a row.\n- Three families, no outlier: one case of wood type, the gothic for scale and the slab for weight.\n\n## Surfaces\n\n- Rules: `--rule-bar` in ink above a section, a table or between two columns of a bill, `--rule-hair` in ink under a running head, `--rule-hair` in `--color-rule` between rows. Nothing between one and five.\n- Square corners everywhere, no shadow. A frame is a double rule, a `--rule-frame` ink border with a 1px ink keyline 3px inside it, round a well or a photograph.\n- Bands: `--color-paper-2`, ink with buff type, or one vermilion band with buff type; two a page at most.\n- Photographs: plain daylight documentary at eye level, the thing for sale whole and side-on, a detail at arm's length; nobody facing the lens. Printed in the ink on the stock (the `photo:` duotone), square, in the double-rule frame; type never sits on one, and a caption under it carries a fact.\n- Grain, the only texture: the speck layer at `--grain`, multiplied on buff and screened on ink, on bands, wells and photograph frames, never under running text.\n\n## Range\n\n- A timetable as a bill: each day a column under a five-point rule, its name fitted in Six Caps to the column, the hour in Bevan, the small print under a 1pt rule; columns parted by a five-point vertical rule.\n- A count or a date fitted to the full measure in Six Caps, the one vermilion line of its screen, its small print beneath.\n- Particulars as rows: a Bevan label on the left, the fact in Archivo Narrow 600 on the right, hair rules between, a five-point rule over the first; a fact not yet known prints as a muted fill, never invented.\n- A form on the vermilion band: buff fields with an ink keyline, the ink block as its action, the head in Bevan.\n\n## Controls\n\n- An ink-filled block in Archivo Narrow 600, untracked capitals (legal under an uppercase display), beside the same block as an unfilled double-rule frame; square, 48px, one fill a page.\n- Links in ink, underlined, vermilion on hover; inputs square, 48px, a 1px ink border.\n- Vermilion sets one whole display line (its own element, never part of a head) or one figure a screen, on buff or `--color-paper-2`.\n\n## Motion\n\nPrinted, so still: a live figure updates in place, a fitted line fits once when the fonts load. No marquee, no hover growth, no reveal.\n\n## Voice\n\nA sale bill read aloud: the date, the place, the lot and the hour, each said once. Shouted in capitals, explained in the small print, in the words of the trade it sells to.\n\n## Do-nots\n\n- Never a ragged big line; a Six Caps line that does not fill its measure is fitted or cut.\n- Never a fourth face outside code: the case is Six Caps, Bevan and the narrow.\n- Never a rounded corner; frames, controls and photographs are square.\n- Never a second colour, in type or in a picture; photographs print in the ink.\n- Never a drawn gavel, star or ornament; the capitals and the photograph are the loud things.\n- Never a photograph on every fold; half the bill is type, and the type is the loud half.\n\n## Build hint\n\n```css\nh1, .display { font-family: var(--font-display); font-weight: 400; text-transform: uppercase; line-height: 0.88; letter-spacing: var(--tracking-display); }\n.fit { display: block; white-space: nowrap; }\nh2, h3, .wordmark { font-family: var(--font-display-2); font-weight: 400; text-transform: uppercase; line-height: 1; letter-spacing: 0; }\n.rule-bar { border-top: var(--rule-bar) solid var(--color-ink); }\n.frame, .btn--frame { border: var(--rule-frame) solid var(--color-ink); box-shadow: inset 0 0 0 3px var(--color-paper), inset 0 0 0 4px var(--color-ink); }\n.frame { padding: var(--space-lg); } .frame--photo { padding: var(--space-2xs); }\n.btn { display: inline-flex; align-items: center; min-height: 48px; padding: 0 var(--space-xl); border: 3px solid var(--color-ink); background: var(--color-ink); color: var(--color-paper); font: 600 var(--text-sm)/1 var(--font-body); text-transform: uppercase; }\n.btn--frame { background: transparent; color: var(--color-ink); }\n.grained { position: relative; isolation: isolate; }\n.grained::after { content: \"\"; position: absolute; inset: 0; pointer-events: none; opacity: var(--grain); mix-blend-mode: multiply; }\n::selection { background: color-mix(in oklab, var(--color-accent) 30%, transparent); }\n```"
  },
  {
   "name": "Brutal",
   "slug": "brutal",
   "genre": "editorial",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 97.5,
    "hue": 95
   },
   "display": {
    "class": "grotesk-heavy",
    "face": "Libre Franklin"
   },
   "accent": {
    "band": "chromatic-yellow",
    "hue": 105
   },
   "keywords": [
    "brutalist",
    "raw",
    "bold",
    "high-contrast",
    "statement",
    "agency",
    "design studio",
    "portfolio",
    "streetwear",
    "drop",
    "zine",
    "type-forward",
    "graphic design",
    "poster",
    "festival",
    "collective",
    "no-nonsense",
    "uncompromising"
   ],
   "material": "near-white poster stock, near-black ink as 3px rules, boxed cells and solid fills, uppercase Libre Franklin 900 over its 400, zero radius, one acid-yellow fill",
   "photo": "duotone ink paper con=24",
   "pictured": "Marquee Hero, Poster hero",
   "swatches": [
    "oklch(97.5% 0.006 95)",
    "oklch(94% 0.007 95)",
    "oklch(10% 0.006 95)",
    "oklch(90% 0.19 105)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;700;900&display=swap",
   "alternates": [
    {
     "face": "Bowlby One",
     "spec": "Bowlby+One:wght@400;700;900"
    },
    {
     "face": "Anton",
     "spec": "Anton:wght@400;700;900"
    }
   ],
   "displaySpec": "Libre+Franklin:wght@400;700;900",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(97.5% 0.006 95); --color-paper-2: oklch(94% 0.007 95); --color-paper-3: oklch(89.5% 0.008 95);\n  --color-ink: oklch(10% 0.006 95); --color-ink-2: oklch(16% 0.006 95); --color-muted: oklch(40% 0.008 95);\n  --color-rule: oklch(10% 0.006 95);\n  --color-accent: oklch(90% 0.19 105); --color-accent-ink: oklch(10% 0.006 95); --color-focus: oklch(48% 0.1 110);\n  --font-display: \"Libre Franklin\", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);\n  --font-outlier: var(--font-display);\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 3px; --shadow-card: none;\n  --tracking-display: -0.03em; --display-weight: 900;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: var(--color-accent); color: var(--color-accent-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-paper); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.24); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-ink); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Brutal\n\nA raw, engineered sheet: near-white poster stock, near-black ink that arrives as 3px rules, boxed cells and solid fills, Libre Franklin at its blackest in tight capitals, zero radius, and one acid yellow that only ever fills. The grid is drawn, not implied: cells share their rules, and a number or a word set big inside a box is the page's ornament. Photographs print hard in the ink. It is not a dark hacker page, not a decorated zine and not a sticker sheet of offset shadows.\n\n## Type\n\n- **Display:** Libre Franklin 900, uppercase, `--tracking-display`, line-height 1.0 (the floor for capitals that wrap), one weight per head. A statement or the hero head may run to the display cap and past it; set it to fill the measure, not to sit politely inside it. Uppercase belongs to heads, the wordmark and a word or number set as a cell's whole content.\n- **Body:** Libre Franklin 400 at 17 to 18px, line-height 1.5, sentence case, in ink; item titles and controls at 700, sentence case. Three weights in all: 400, 700, 900.\n- **Numbers:** index numbers, counts and dates in 900 with `tabular-nums`, at `--text-section` or larger when they carry a row.\n- **Labels, captions, table heads:** Libre Franklin 400 a step smaller, sentence case, in `--color-muted`; mono appears only inside code.\n\n## Surfaces\n\n- Two rule weights and no others: `--rule-bar` in `--color-rule` boxes a well, a table, a cell or a photograph; `--rule-hair` splits rows inside them. Neighbouring cells share one 3px rule, never two.\n- Zero radius on everything. Depth is fill and border, never shadow: bordered paper, an ink fill with paper text, or the one yellow fill under ink; nothing floats above the paper.\n- Bands: an `--color-ink` band with paper text, or a `--color-paper-2` band ruled top and bottom with `--rule-bar`; two a page at most. The yellow never runs as a band.\n- Photographs: raw documentary of the thing in use, lit by whatever was there (stage light, flash, a street at night): the crowd from inside it, a room before doors, a stage screen; never a posed face. They print hard in the ink (the `photo:` duotone), cropped tight and flush inside a `--rule-bar` frame, or full-bleed where the page is loudest. Type meets a photograph only on a solid ink or paper block set flush against the frame; never a scrim.\n- No texture, no ornament, no gradient.\n\n## Range\n\n- **An index as a boxed table:** rows inside one 3px box, hairlines between, the number in 900 at section size in its own cell, the entry in 700 at title size, one line in 400; the hovered or current row fills yellow under its ink.\n- **A statement:** one blunt sentence in 900 capitals across all twelve columns at display size or larger, sitting on a 3px rule, nothing else on the screen but its attribution.\n- **Cells as a bento:** facts set as words or numbers in 900 capitals inside boxed cells that share their rules, one lead cell twice the size, an ink cell for contrast, a photograph flush in one cell.\n- **The form as the grid:** fields as boxed cells sharing their rules, a choice set as two big word cells that fill yellow when chosen, the send button an ink cell.\n\n## Controls\n\n- The pair: a `--rule-bar` bordered paper button beside a solid ink button with paper text, Libre Franklin 700 in sentence case, 48 to 52px; hover inverts either in one frame.\n- Links are ink, underlined; hover fills yellow under the ink. Inputs: zero radius, a `--rule-bar` border, ink on paper, 52px.\n- The yellow is a fill, never type, a rule or a ring: a chosen option, a `mark` in running text, a hovered row or link. Always under ink, never over a photograph, under 5% of a screen. Focus takes the deep olive `--color-focus`.\n\n## Motion\n\nNothing glides. State flips in one frame: a surface inverts to ink with paper text, or fills yellow under its ink. No reveal, no bounce, no parallax.\n\n## Voice\n\nBlunt, declarative: capitals in the heads, sentence case everywhere else; the trade's own words, no hedging, no hype. Say the thing flat.\n\n## Do-nots\n\n- Never a rounded corner or a shadow, blurred or hard-offset; depth is border and fill.\n- Never an ornament, a fleuron or a layered offset stack; Brutal is raw, not decorated.\n- Never black paper; this is a light sheet with black structure.\n- Never a second colour: photographs print in the ink, and the yellow only fills.\n- Never two rules where cells meet; a doubled 6px seam reads as a mistake, not as structure.\n\n## Build hint\n\n```css\nh1, h2, .display { font-family: var(--font-display); font-weight: var(--display-weight); text-transform: uppercase; letter-spacing: var(--tracking-display); line-height: 1; }\nh3 { font-family: var(--font-display); font-weight: 700; }\n.btn { border: var(--rule-bar) solid var(--color-rule); border-radius: 0; padding: var(--space-xs) var(--space-lg); background: var(--color-paper); color: var(--color-ink); font-weight: 700; transition: none; }\n.btn:hover, .btn--ink { background: var(--color-ink); color: var(--color-paper); } .btn--ink:hover { background: var(--color-paper); color: var(--color-ink); }\n.cells { display: grid; gap: 0; border: var(--rule-bar) solid var(--color-rule); }\n.cells > * { margin: calc(var(--rule-bar) * -1) 0 0 calc(var(--rule-bar) * -1); border: var(--rule-bar) solid var(--color-rule); }\n.well--ink, .band--ink { background: var(--color-ink); color: var(--color-paper); }\n.is-chosen, p mark, a:hover { background: var(--color-accent); color: var(--color-accent-ink); }\n.photo { display: block; border: var(--rule-bar) solid var(--color-rule); border-radius: 0; }\n::selection { background: var(--color-accent); color: var(--color-accent-ink); }\n```"
  },
  {
   "name": "Carnival",
   "slug": "carnival",
   "genre": "editorial",
   "posture": "full-palette",
   "paper": {
    "band": "light",
    "L": 92,
    "hue": 50
   },
   "display": {
    "class": "display-heavy",
    "face": "Big Shoulders Display"
   },
   "accent": {
    "band": "chromatic-yellow",
    "hue": 95
   },
   "keywords": [
    "record label",
    "podcast",
    "comedy",
    "indie",
    "zine",
    "poster",
    "illustrator",
    "games",
    "hot sauce",
    "merch",
    "streetwear",
    "cassette",
    "vinyl",
    "live show",
    "festival",
    "loud",
    "maximalist",
    "scrappy"
   ],
   "material": "tinted paper, deep warm ink, Big Shoulders Display 800 capitals set poster-large over Golos Text, 2px rules, a hard 4px ink shadow, two accents that compete as whole fields",
   "photo": "natural vib=20 con=10",
   "pictured": "Label and Ledger, Stage hero",
   "swatches": [
    "oklch(92% 0.045 50)",
    "oklch(88% 0.050 45)",
    "oklch(18% 0.080 20)",
    "oklch(86% 0.18 95)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800&family=Golos+Text:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Ultra",
     "spec": "Ultra"
    },
    {
     "face": "Chango",
     "spec": "Chango"
    }
   ],
   "displaySpec": "Big+Shoulders+Display:wght@800",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(92% 0.045 50); --color-paper-2: oklch(88% 0.050 45); --color-paper-3: oklch(82% 0.060 40);\n  --color-ink: oklch(18% 0.080 20); --color-ink-2: oklch(28% 0.060 25); --color-muted: oklch(42% 0.050 30);\n  --color-rule: oklch(40% 0.21 25); --color-accent: oklch(86% 0.18 95); --color-accent-2: oklch(40% 0.21 25);\n  --color-accent-ink: oklch(18% 0.080 20); --color-focus: oklch(40% 0.21 25);\n  --font-display: \"Big Shoulders Display\", Impact, sans-serif; --font-body: \"Golos Text\", system-ui, sans-serif;\n  --font-outlier: var(--font-body);\n  --radius-card: 2px; --radius-pill: 2px; --rule-hair: 1px; --rule-bar: 2px; --shadow-card: 4px 4px 0 var(--color-ink);\n  --tracking-display: 0.015em; --display-weight: 800;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(1.1) contrast(1.1); }",
   "text": "# Carnival\n\nA loud, screen-printed register: tinted paper, deep warm ink, Big Shoulders Display capitals over Golos Text, a hard ink shadow and two accents that compete. Every surface is a flat fill with a hard edge, like a print pinned to a wall, and photographs come close and hot, framed the same way. The loudest thing on a page is a fact in the capitals at poster size, not a picture. It is not a pastel playground, a soft-shadow app or a retro costume.\n\nOne dial, the drop; its second accent is also the rule and focus colour. `paper-2` and `paper-3` step 4 and 10 points darker on the paper's hue, `ink-2` and `muted` lighten the ink alike, and the ink sits on every first accent.\n\n| Drop | Pick for | Paper | Ink | Accent | Accent 2 |\n| --- | --- | --- | --- | --- | --- |\n| cold-snap (default) | music, winter, cassettes, vinyl | 92% 0.045 50 | 18% 0.080 20 | mustard 86% 0.18 95 | oxblood 40% 0.21 25 |\n| citrus-riot | zines, skate, summer drops | 94% 0.040 85 | 20% 0.07 145 | lime 82% 0.20 130 | magenta 28% 0.28 350 |\n| diner-sign | food and drink, hospitality, roadside | 95% 0.035 90 | 16% 0.04 30 | cherry 60% 0.22 25 | navy 30% 0.16 250 |\n| studio-night | radio, podcasts, blue hour | 88% 0.05 25 | 20% 0.05 270 | cyan 78% 0.18 220 | plum 24% 0.18 320 |\n| aqua-park | summer, pool, surf, motels | 94% 0.040 180 | 20% 0.06 200 | turquoise 72% 0.16 195 | coral 36% 0.24 35 |\n| pressroom | journalism, newsletters, opinion | 89% 0.025 65 | 16% 0.02 60 | amber 78% 0.18 75 | slate 34% 0.10 240 |\n\n## Type\n\n- **Display:** Big Shoulders Display 800, capitals, `--tracking-display`, line-height 1.0 where a head can wrap; a lone word on one nowrap line may run at -0.005em and 0.9. The face is narrow, so it sets a step above the scale: the hero head up to about 160px at 1440, a section head at `--text-display-s`, an item title at `--text-2xl`.\n- **Body:** Golos Text 400 and 500, sentence case, full ink.\n- **Labels, captions, table heads:** Golos Text 500 a step smaller, sentence case. Never mono.\n- **Figures:** a fact that sells (a price, a volume, a count) sets in the display face at the hero's size, tabular, its unit beside it in the same capitals; small figures are Golos Text with `tabular-nums`.\n\n## Surfaces\n\n- Two accents that compete: one fills a surface, the other the next, never a gradient between them.\n- The hard offset shadow (`--shadow-card`, zero blur) on wells, controls and photographs, never clipped by an overflow; nothing else casts depth.\n- Rules: `--rule-bar` in `--color-accent-2` between sections and rows, in ink around a shadowed surface; radius 2px at most.\n- Bands: a field of either accent (the second under paper text) or `--color-paper-2`; two a page at most.\n- Photographs: the thing itself, close, in hard light or flash, colour pushed, one subject filling the frame: the bottle in a hand, the fruit cut open, a sleeve. A `--rule-bar` ink border on the hard shadow, like a print pinned up, free to tilt a degree or two; type never sits on one, though a flat accent block with a fact may overlap a corner.\n- Texture: the halftone screen in ink on a well or a band, never under running text or over a photograph.\n\n## Range\n\n- **Figures** on a whole accent field: three or four facts in the display capitals at poster size, each over its line in Golos, parted by 2px ink bars, the halftone in one corner of the field and never under a figure.\n- **Rows** ruled with `--rule-bar` in the second accent: a question or a name in capitals at item-title size on the left, the answer in Golos at lead size on the right; a picked row inverts to ink with paper type.\n- **Statements** on the second accent under paper type, the line at poster size across ten columns, one action beside it.\n- **Forms** as a well on the hard shadow: options as ruled rows that invert when chosen, a live total in the capitals.\n\n## Controls\n\n- The pair: a first-accent fill beside the same block outlined in ink on paper, both on the hard shadow and in the display face's capitals, untracked.\n- Links are ink, underlined in `--color-accent-2`; inputs take a `--rule-bar` ink border on paper and no shadow.\n- The first accent fills the primary control, a band or a well; the second carries rules, focus, links and the other fill.\n\n## Motion\n\nMostly still. Hover swaps colour and nothing else; active presses the offset to 1px; nothing lifts. The one loop a page may run is a marquee of words at 8s a cycle or slower.\n\n## Voice\n\nLoud, short, funny by being exact: the count, the price, the date, one joke a screen. Heads in capitals, six words or fewer, ending in a full stop; body in sentence case and the present tense, numerals over words.\n\n## Do-nots\n\n- Never a soft shadow; hard offset or none.\n- Never both accents inside one surface; blending kills the duo-tone read.\n- Never sentence-case heads, and never loose tracking.\n- Never a grey or ghost button; the secondary is the outlined ink block.\n- Never a drawn mascot, flame, skull or doodle; the loud thing is photographed or set in type.\n\n## Build hint\n\n```css\nh1, h2 { font-family: var(--font-display); font-weight: 800; text-transform: uppercase; letter-spacing: var(--tracking-display); line-height: 1; }\n.btn { border: var(--rule-bar) solid var(--color-ink); border-radius: var(--radius-pill); box-shadow: var(--shadow-card); padding: var(--space-sm) var(--space-lg); background: var(--color-paper); color: var(--color-ink); font: 800 var(--text-lg)/1 var(--font-display); text-transform: uppercase; }\n.btn--primary, .band--a { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn:active { box-shadow: 1px 1px 0 var(--color-ink); }\n.well, .photo { border: var(--rule-bar) solid var(--color-ink); border-radius: var(--radius-card); box-shadow: var(--shadow-card); background: var(--color-paper-2); }\n.band--b { background: var(--color-accent-2); color: var(--color-paper); }\n.halftone { background-image: radial-gradient(var(--color-ink) 1.5px, transparent 1.5px); background-size: 12px 12px; }\n```"
  },
  {
   "name": "Cobalt",
   "slug": "cobalt",
   "genre": "modern-minimal",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 98.5,
    "hue": 250
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Familjen Grotesk"
   },
   "accent": {
    "band": "cool",
    "hue": 256
   },
   "keywords": [
    "api",
    "sdk",
    "cli",
    "dev tool",
    "developer platform",
    "docs",
    "documentation",
    "infrastructure",
    "backend",
    "database",
    "observability",
    "webhooks",
    "events",
    "type-safe",
    "open source",
    "ship",
    "deploy",
    "developer experience",
    "technical"
   ],
   "material": "cool near-white paper, blue-grey ink and hairlines, Familjen Grotesk over IBM Plex Sans, a generated ASCII field on an 8 by 16 cell, keycaps and cut-corner panels, JetBrains Mono on graphite, one electric cobalt signal",
   "photo": "duotone graphite paper",
   "pictured": "Feature Ledger, Field hero",
   "swatches": [
    "oklch(98.6% 0.005 250)",
    "oklch(96.2% 0.008 252)",
    "oklch(21% 0.028 262)",
    "oklch(52% 0.19 258)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;600&family=IBM+Plex+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Bricolage Grotesque",
     "spec": "Bricolage+Grotesque:wght@500;600"
    },
    {
     "face": "Archivo",
     "spec": "Archivo:wght@500;600"
    }
   ],
   "displaySpec": "Familjen+Grotesk:wght@500;600",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(98.6% 0.005 250); --color-paper-2: oklch(96.2% 0.008 252); --color-paper-3: oklch(93% 0.011 252);\n  --color-ink: oklch(21% 0.028 262); --color-ink-2: oklch(36% 0.022 260); --color-muted: oklch(50% 0.018 258);\n  --color-rule: oklch(90% 0.009 252); --color-rule-2: oklch(83% 0.012 252);\n  --color-graphite: oklch(21% 0.024 262); --color-graphite-2: oklch(26.5% 0.026 262); --color-graphite-ink: oklch(93% 0.010 250); --color-graphite-muted: oklch(69% 0.022 256);\n  --color-accent: oklch(52% 0.19 258); --color-accent-2: oklch(76% 0.13 254); --color-accent-wash: oklch(95% 0.028 256); --color-accent-ink: oklch(98.6% 0.005 250); --color-focus: oklch(52% 0.19 258);\n  --color-accent-deep: oklch(43% 0.2 262); --color-accent-edge: oklch(39% 0.16 260);\n  --color-glyph-1: oklch(89% 0.025 254); --color-glyph-2: oklch(81% 0.045 255); --color-glyph-3: oklch(70% 0.085 256); --color-glyph-4: oklch(60% 0.13 257);\n  --color-graphite-glyph-1: oklch(33% 0.03 262); --color-graphite-glyph-2: oklch(41% 0.05 260); --color-graphite-glyph-3: oklch(53% 0.1 258);\n  --color-key-face: oklch(99.4% 0.003 250); --color-key-edge: oklch(80% 0.016 254);\n  --font-display: \"Familjen Grotesk\", system-ui, sans-serif; --font-body: \"IBM Plex Sans\", system-ui, sans-serif;\n  --font-outlier: \"JetBrains Mono\", ui-monospace, monospace;\n  --radius-card: 8px; --radius-input: 6px; --radius-pill: 999px;\n  --cell-w: 8px; --cell-h: 16px; --cut: 8px; --cut-l: 16px;\n  --rule-hair: 1px; --shadow-card: 0 1px 2px oklch(21% 0.028 262 / 0.06);\n  --shadow-key: 0 3px 0 0 var(--color-key-edge), 0 6px 8px -4px oklch(21% 0.028 262 / 0.28), inset 0 1px 0 oklch(100% 0 0 / 0.9);\n  --shadow-key-accent: 0 3px 0 0 var(--color-accent-edge), 0 6px 8px -4px oklch(30% 0.12 260 / 0.45), inset 0 1px 0 oklch(100% 0 0 / 0.22);\n  --shadow-key-press: inset 0 1px 2px oklch(21% 0.028 262 / 0.14);\n  --tracking-display: -0.028em; --display-weight: 600;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-paper); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.08); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-graphite); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Cobalt\n\nAn exact, technical register: cool near-white paper ruled with hairlines, Familjen Grotesk heads over IBM Plex Sans, and a ground made of characters, a generated ASCII field snapped to an 8 by 16 cell that shows the product's own traffic in cobalt tints. Panels are cut on two opposite corners, buttons are keycaps with a real bottom edge, code runs on graphite. It is precise because every edge is a hairline or a cut and every glyph means something; it is not a dark developer page or a terminal costume.\n\n## Type\n\n- **Display:** Familjen Grotesk 600 on heads and figures, 500 on item titles, `--tracking-display`, line-height 1.02, sentence case, tabular figures; a count at 60px and over is the loudest type.\n- **Body:** IBM Plex Sans 400 and 500.\n- **Labels, table heads, status:** Familjen Grotesk 500 a step smaller, `--color-muted`. Never mono.\n- **Code and glyphs:** JetBrains Mono for code, machine values and the field; never a label, head or chip.\n\n## Surfaces\n\n- A 1px `--color-rule` edges every surface and splits every row; neutrals tilt to hue 250 to 260.\n- Panels, chips and fields are cut on two opposite corners: `border-radius: var(--cut-l) 4px` with `corner-shape: bevel round bevel round` inside `@supports`, `--cut` on small parts, plain 8px and 6px radius as the fallback. Depth is `--shadow-card` and a paper step; only keys have an edge.\n- The ground is a generated ASCII field on one canvas, never a picture: noise sampled per 8 by 16 cell into a character ramp, tinted `--color-glyph-1` to `-4` with `--color-accent-deep` for the densest cells, shaped by the product's own flow (raw on one side, resolved on the other). It sits behind the hero; one divider row and one graphite panel (graphite glyph tints) may repeat it, four places at most; a dot grid on the cell stands in without script.\n- Graphite is the dark material: `--color-graphite` under `--color-graphite-ink`, `--color-graphite-2` for a selected line or header strip, `--color-graphite-muted` for comments. Syntax takes `--color-accent-2`, never a rainbow. Two bands a page at most, one graphite.\n- Photographs are rare: one at most, a real system seen from a distance, in the duotone, no type on it.\n\n## Range\n\n- **A table that is the API:** ruled full width, machine values in mono, one row on the cobalt wash.\n- **A mapping:** two graphite panes, input and output, matched lines joined by hairline elbows.\n- **A timeline as a ruler:** real seconds on one hairline, attempts as notched ticks with their status in Familjen 600 at display size, waits as dimension lines, failure in the error colour.\n- **A working control on the prompt's numbers:** its result as one large figure over a meter of fifty mono cells.\n\n## Controls\n\n- Keycaps: a key-face button on a 3px bottom edge that lifts 1px on hover and sinks on press; the one primary is a solid cobalt key. Options are keys on a sunken paper-3 tray, the chosen one pressed.\n- A command is a cut chip with a working copy key. Links take a cobalt underline on hover. Inputs are cut, `--color-muted` border, cobalt focus.\n- Status is text with one icon, never a filled chip. Cobalt stays under 5% of a screen outside the field.\n\n## Motion\n\nThe field runs at 30 fps with a pointer lens, pauses off screen, and is one composed still under reduced motion. Keys travel over `--dur-micro`; connectors draw in once. No bounce, no parallax.\n\n## Voice\n\nDeclarative and specific, like a good changelog: the event, the endpoint, the status code. No hype adjectives.\n\n## Do-nots\n\n- Never a warm accent, a pill or a gradient button.\n- Never noise for its own sake: the field maps traffic or state the product has, and no type sits on its densest cells.\n- Never fake code: a snippet compiles or returns; with no host in the prompt, call `example.com`.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: 600; letter-spacing: var(--tracking-display); color: var(--color-ink); } h3 { font-weight: 500; }\n.key { border: var(--rule-hair) solid var(--color-rule-2); border-radius: var(--radius-input); padding: 0 var(--space-lg); min-height: 48px; background: var(--color-key-face); color: var(--color-ink); font: 500 var(--text-md)/1 var(--font-display); box-shadow: var(--shadow-key); transition: transform var(--dur-micro) var(--ease-out), box-shadow var(--dur-micro) var(--ease-out); }\n.key:hover { transform: translateY(-1px); } .key:active { transform: translateY(3px); box-shadow: var(--shadow-key-press); }\n.key--primary { background: var(--color-accent); border-color: var(--color-accent-edge); color: var(--color-accent-ink); box-shadow: var(--shadow-key-accent); }\n.cut { border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-card); background: var(--color-paper); }\n@supports (corner-shape: bevel) { .cut { border-radius: var(--cut-l) 4px var(--cut-l) 4px; corner-shape: bevel round bevel round; } }\n.graphite { background: var(--color-graphite); color: var(--color-graphite-ink); } .graphite .token { color: var(--color-accent-2); }\na { text-decoration-color: var(--color-rule-2); text-underline-offset: 0.2em; } a:hover { text-decoration-color: var(--color-accent); }\n```"
  },
  {
   "name": "Console",
   "slug": "console",
   "genre": "modern-minimal",
   "posture": "restrained",
   "paper": {
    "band": "dark",
    "L": 17,
    "hue": 250
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Host Grotesk"
   },
   "accent": {
    "band": "chromatic-amber",
    "hue": 80
   },
   "keywords": [
    "lab",
    "laboratory",
    "protocol",
    "experiment",
    "notebook",
    "science",
    "research",
    "observability",
    "monitoring",
    "version control",
    "audit",
    "compliance",
    "instruments",
    "data",
    "devtools",
    "engineering",
    "telemetry",
    "record",
    "operations",
    "dark",
    "developer"
   ],
   "material": "graphite ground in three lightness steps, pale ink, hairline panels cut from one surface, Host Grotesk 500 for reading, Atkinson Hyperlegible Mono for what was measured, amber for a person and cool blue for an instrument",
   "photo": "duotone paper-3 ink",
   "pictured": "Audit Trail, Stage hero",
   "swatches": [
    "oklch(17% 0.008 250)",
    "oklch(21% 0.009 250)",
    "oklch(95% 0.005 250)",
    "oklch(82% 0.15 80)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500&family=Atkinson+Hyperlegible+Mono:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Archivo",
     "spec": "Archivo:wght@400;500"
    },
    {
     "face": "Radio Canada Big",
     "spec": "Radio+Canada+Big:wght@400;500"
    }
   ],
   "displaySpec": "Host+Grotesk:wght@400;500",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(17% 0.008 250); --color-paper-2: oklch(21% 0.009 250); --color-paper-3: oklch(13.5% 0.007 250);\n  --color-ink: oklch(95% 0.005 250); --color-ink-2: oklch(83% 0.008 250); --color-muted: oklch(71% 0.01 250);\n  --color-rule: oklch(31% 0.01 250); --color-rule-2: oklch(42% 0.012 250);\n  --color-accent: oklch(82% 0.15 80); --color-accent-ink: oklch(18% 0.04 75); --color-accent-soft: oklch(29% 0.05 80); --color-focus: oklch(82% 0.15 80);\n  --color-cool: oklch(77% 0.12 245); --color-cool-soft: oklch(29% 0.05 245);\n  --color-ok: oklch(76% 0.15 150); --color-ok-soft: oklch(24.5% 0.03 150); --color-bad: oklch(70% 0.17 25); --color-bad-soft: oklch(24.5% 0.035 25);\n  --font-display: \"Host Grotesk\", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);\n  --font-outlier: \"Atkinson Hyperlegible Mono\", ui-monospace, monospace;\n  --radius-card: 10px; --radius-pill: 6px; --rule-hair: 1px;\n  --shadow-card: none;\n  --tracking-display: -0.03em; --display-weight: 500;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 25%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-ink); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.08); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-paper-3); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Console\n\nAn instrument kept by careful people: a graphite ground stepped in three lightnesses, hairline panels cut from one surface, Host Grotesk for what a person reads, Atkinson Hyperlegible Mono for what an instrument measured, amber for a person and cool blue for an instrument. The ground is neutral so both meanings sit on it at equal weight, and nothing glows. It is not a neon terminal, a glass dashboard or a science-fiction control room.\n\nOne dial, the colourway: `graphite`, the tokens above; `paper`, ground oklch(98% 0.006 85) under ink oklch(19% 0.010 60), amber oklch(54% 0.14 70) and cool oklch(52% 0.14 250), the paper band turning light; `amber-room`, ground oklch(15% 0.022 70) under ink oklch(95% 0.012 85), amber oklch(82% 0.15 82) and the cool turned to ice oklch(82% 0.08 200). In every colourway amber means a person and cool means an instrument.\n\n## Type\n\n- **Display:** Host Grotesk 500, `--tracking-display`, line-height 1.02 to 1.05, sentence case, roman; calm at size, never 700.\n- **Body:** Host Grotesk 400 at 16 to 17px, line-height 1.55, in `--color-muted`; the lede in `--color-ink-2`.\n- **Labels, captions, table heads, chips:** Host Grotesk 500 a step smaller, sentence case, in `--color-muted`.\n- **Measured:** Atkinson Hyperlegible Mono 400 and 500 at 14 to 15px for what an instrument or the system wrote: a reading with its unit, an id, a diff, a timestamp, every figure tabular. Its slashed zero and tailed one are the point; at display size it is the theme's loudest thing. Never a label, a head or a control.\n\n## Surfaces\n\n- Hairline panels: a surface is a 1px `--color-rule` with `--color-paper-2` inside, radius 10px (6px on controls). Panels that sit together are one surface divided by 1px rules; `--color-rule-2` marks the selected row or the spine of a trail.\n- Three steps, no lamp: the ground, a panel one step up, the deepest step for code, logs, a changed row and photographs. No shadow, glow, bloom or spotlight.\n- Bands: a `--color-paper-3` or `--color-paper-2` band, never an amber field; two a page at most.\n- Photographs: one or two, of the bench and never a face (gloved hands at a pipette, a rack of tubes), dark and close, black and white from the deepest step to the ink, radius 10px, a 1px rule edge, a caption beneath.\n- No texture, no gradient on a surface.\n\n## Range\n\n- **Diffs:** a comparison set as two versions in one panel, a gutter of plus and minus in ok and bad, the changed rows on the soft tints, the reason in the person's words beside them.\n- **Readings:** a single value at display size in the measured face, the struck value it replaced above it, and who, when and why beneath in amber, cool and ink; a statement made of a record.\n- **Trails:** rows as an audit trail on a 1px `--color-rule-2` spine, each entry a version, a person in amber, a time in cool, a reason in ink; a timetable or changelog reads the same way.\n- **Panels:** a bento or a comparison cut from one surface with 1px seams, one panel the lead, each panel holding the product at full fidelity rather than a picture of it.\n\n## Controls\n\n- The pair: an amber fill with `--color-accent-ink` beside a 1px `--color-rule-2` outline on `--color-paper-2`, both at 6px, Host Grotesk 500.\n- A chip carries state only: the label face inside a 1px rule at 4px radius, tinted `--color-accent-soft` or `--color-cool-soft` by meaning. A version picker is a row of such chips, the chosen pair on the cool tint. Inputs sit on `--color-paper-3` inside a 1px rule at 6px; links underline in `--color-rule-2` and turn amber on hover.\n- Two meanings: amber is a person (an operator, a deviation, the current step, the one primary control); cool is an instrument (a reading, a trace, a version). Ok and bad exist for diffs and status only.\n\n## Motion\n\nA value changes when its source does, over `--dur-short` on `--ease-out`; a chart may draw once. No reveal, parallax or hover lift.\n\n## Voice\n\nA lab notebook kept by a careful person: the value, its unit, the time, who signed. A number without a unit or a time is nothing.\n\n## Do-nots\n\n- Never swap the meanings; an amber reading or a cool deviation is the theme lying.\n- Never a floating card with a shadow under it.\n- Never a third signal or a photograph in colour.\n- Never mono on a label, a head or a button; mono is what an instrument wrote.\n- Never a page of small panels only; one value or one record a page is set large.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: 500; letter-spacing: var(--tracking-display); line-height: 1.04; }\n.panels { display: grid; gap: var(--rule-hair); background: var(--color-rule); border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-card); overflow: hidden; }\n.panels > * { background: var(--color-paper-2); }\n.measured { font-family: var(--font-outlier); font-size: var(--text-sm); font-variant-numeric: tabular-nums slashed-zero; }\n.reading { font-family: var(--font-outlier); font-size: var(--text-display); font-weight: 400; letter-spacing: -0.04em; line-height: 1; color: var(--color-ink); }\n.row--minus { background: var(--color-bad-soft); } .row--plus { background: var(--color-ok-soft); }\n.btn { border: var(--rule-hair) solid var(--color-rule-2); border-radius: var(--radius-pill); padding: var(--space-sm) var(--space-md); background: var(--color-paper-2); color: var(--color-ink); font-weight: 500; transition: background-color var(--dur-short) var(--ease-out); }\n.btn--primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }\n::selection { background: color-mix(in oklab, var(--color-accent) 25%, transparent); }\n```"
  },
  {
   "name": "Coral",
   "slug": "coral",
   "genre": "modern-minimal",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 97,
    "hue": 55
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Rethink Sans"
   },
   "accent": {
    "band": "warm",
    "hue": 30
   },
   "keywords": [
    "saas",
    "platform",
    "billing",
    "payments",
    "invoicing",
    "dashboard",
    "b2b",
    "startup",
    "product",
    "pricing",
    "analytics",
    "fintech",
    "workflow",
    "team",
    "onboarding",
    "trust",
    "warm",
    "human",
    "calm"
   ],
   "material": "warm grey paper and a felt desk, cotton stationery lit from the left, Rethink Sans throughout with Geist Mono figures, letterpress card controls, coral pressed into the stock for the one settled state",
   "photo": "muted sepia=8",
   "pictured": "Conversational FAQ, Desk hero",
   "swatches": [
    "oklch(97% 0.006 55)",
    "oklch(94.5% 0.007 55)",
    "oklch(21% 0.012 38)",
    "oklch(74% 0.125 30)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Rethink+Sans:wght@400;500;600&family=Geist+Mono:wght@400&display=swap",
   "alternates": [
    {
     "face": "Wix Madefor Display",
     "spec": "Wix+Madefor+Display:wght@400;500;600"
    },
    {
     "face": "Schibsted Grotesk",
     "spec": "Schibsted+Grotesk:wght@400;500;600"
    }
   ],
   "displaySpec": "Rethink+Sans:wght@400;500;600",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(97% 0.006 55); --color-paper-2: oklch(94.5% 0.007 55); --color-paper-3: oklch(91.5% 0.009 55);\n  --color-ink: oklch(21% 0.012 38); --color-ink-2: oklch(29% 0.013 40); --color-muted: oklch(47% 0.013 45);\n  --color-rule: oklch(87% 0.009 55); --color-rule-2: oklch(81% 0.011 55);\n  --color-accent: oklch(74% 0.125 30); --color-accent-ink: oklch(21% 0.012 38); --color-accent-2: oklch(54% 0.165 29); --color-focus: oklch(54% 0.17 30);\n  --color-cotton: oklch(98.8% 0.0045 80); --color-desk: oklch(94.3% 0.008 64); --color-print: oklch(23% 0.012 38);\n  --color-board: oklch(22% 0.011 40); --color-board-type: oklch(96.5% 0.006 70); --color-paid: oklch(55.5% 0.15 33);\n  --shade: 32% 0.03 50; --lit: 100% 0.005 80; --deep: 7% 0.01 40;\n  --font-display: \"Rethink Sans\", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);\n  --font-outlier: \"Geist Mono\", ui-monospace, monospace;\n  --radius-card: 8px; --radius-input: 6px; --radius-pill: 999px; --radius-stock: 8px; --rule-hair: 1px;\n  --shadow-card: 0 1px 2px oklch(20% 0.01 35 / 0.05);\n  --edge-stock: inset 0 1px 0 oklch(var(--lit) / 0.9), inset 0 -1px 0 oklch(var(--shade) / 0.07), 0 0 0 0.5px oklch(var(--shade) / 0.22), 0 1px 0 oklch(var(--shade) / 0.12);\n  --cast-stock: 6px 5px 10px -6px oklch(var(--shade) / 0.3); --cast-stock-lift: 12px 10px 18px -8px oklch(var(--shade) / 0.3);\n  --press-groove: inset 1px 1.5px 2px oklch(var(--shade) / 0.16), inset -1px -1px 0 oklch(var(--lit) / 0.9), 0 0 0 0.5px oklch(var(--shade) / 0.2);\n  --tracking-display: -0.03em; --display-weight: 600;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.65) contrast(0.97) sepia(0.08); }",
   "text": "# Coral\n\nA warm, plain product voice made physical: fine stationery on a felt desk, seen from above in one daylight from the left. Records are cotton sheets, envelopes and index cards with real edges; controls are letterpress cards; one coral ink is pressed in where something is settled. Rethink Sans throughout. Not a cream editorial page, not a skeuomorphic toy, not a blue SaaS template.\n\n## Type\n\n- **Display:** Rethink Sans 600, `--tracking-display`, line-height 1.02 to 1.08, sentence case, roman. A lone price sets at two to three times `--text-display`, tracked -0.05em, line-height 0.85, its unit beside it at `--text-title` in 500.\n- **Body:** Rethink Sans 400 and 500. On stock, `--color-print`; on board, `--color-board-type`.\n- **Labels:** Rethink Sans 500 a step smaller, sentence case, `--color-muted`.\n- **Figures in a column:** Geist Mono 400 (Rethink Sans has no tabular figures). A price in a sentence or a head stays Rethink Sans.\n\n## Surfaces\n\n- One light, from the left: each paper object takes a lit edge top and left, a shade edge bottom and right, and a cast falling right (`--edge-stock`, `--cast-stock`).\n- The hero ground is a desk: `--color-desk` under a daylight radial from the left and a generated felt texture. Records the product handles are built as stationery on it: invoices, letters and statements on cotton sheets, a window envelope with glassine showing the address, replies as correspondence index cards, a groove pressed into a card. Each is CSS on `--color-cotton`, sized from one unit so it scales whole.\n- Texture is generated, never a picture: the build writes `cotton.svg`, a 360px tile of two stitched feTurbulence layers (cloud 0.011, grain 0.92, warm and faint) with short fibre strokes, under a lit-to-shade gradient on every paper object; `felt.svg` the same at 0.018. Sections stay plain.\n- The settled state (paid, signed, booked) is pressed into the stock: the word in Rethink Sans 600 in `--color-paid`, through an SVG filter that offsets a shade wall into the letterforms and lets a noise mask leave the ink uneven, tilted a few degrees.\n- One `--color-ink` band, the board; stationery on it casts from `--deep`.\n- Photographs are rare: work at arm's length in daylight, muted; built stationery answers first.\n\n## Range\n\n- **The job played as paperwork:** the product's task told in its own documents on the desk (a sheet into an envelope, a reply card tucked under, the outcome pressed in), built in the hero and reused below.\n- **Records as an index:** replies, bookings or clients as cotton index cards stacked with offset tabs, beside their record on a full sheet.\n- **The price on the board:** the lone figure huge in paper beside a ruled list of what it pays for; the action sits on stationery laid on the band (an envelope flap, a card).\n- **The other side:** what the recipient sees, built on cotton, a groove control rewriting it live.\n\n## Controls\n\n- Letterpress cards, not pills: 8px radius, 48px tall, cotton stock with `--edge-stock` and `--cast-stock` and the label pressed in (a lit text shadow below it); the primary is ink board with the label pressed the other way. Hover lifts 1px into `--cast-stock-lift`; active presses 1px down.\n- A choice of two to four is a groove pressed into cotton (`--press-groove`, 12px radius) with a cotton card riding in it to the chosen stop.\n- Inputs 48px, 6px radius, 1px `--color-muted` border, deep coral focus. Status is an ink outline; coral is spent only on the pressed settled state, link underlines and focus.\n\n## Motion\n\nOnce, after fonts load and in view: the job plays on the desk in about six seconds, transforms and opacity only, paused off screen, then still. Reduced motion and no script show the finished state.\n\n## Voice\n\nPlain, warm second-person sentences about the work and the money: who, how much, when, what the product did. Never cute.\n\n## Do-nots\n\n- Never cool paper, a blue signal or a second light; every shadow falls right.\n- Never a pill button or a flat square button; controls are pressed cards.\n- Never a photograph of paper; stationery is built in CSS.\n- Never coral as a band, a fill behind text or a head; it is the pressed ink of one settled state.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); }\n.desk { background-color: var(--color-desk); background-image: radial-gradient(90% 120% at 0% 30%, var(--color-cotton), transparent 62%), var(--tex-desk); }\n.stock { background-color: var(--color-cotton); background-image: linear-gradient(100deg, var(--color-cotton), transparent 45%), var(--tex-cotton); color: var(--color-print); box-shadow: var(--edge-stock), var(--cast-stock); }\n.btn { min-height: 48px; padding: 0 var(--space-lg); border: 0; border-radius: var(--radius-stock); font-weight: 500; transition: transform var(--dur-short) var(--ease-out); }\n.btn--card { background-color: var(--color-cotton); background-image: var(--tex-cotton); color: var(--color-print); text-shadow: 0.5px 0.75px 0 var(--color-cotton); box-shadow: var(--edge-stock), var(--cast-stock); }\n.btn--ink { background: var(--color-board); color: var(--color-board-type); text-shadow: 0 -0.75px 0 var(--color-ink); box-shadow: var(--cast-stock); }\n.btn:hover { transform: translateY(-1px); box-shadow: var(--edge-stock), var(--cast-stock-lift); } .btn:active { transform: translateY(1px); }\n.fig { font-family: var(--font-outlier); font-variant-numeric: tabular-nums; }\na:hover { text-decoration-color: var(--color-accent-2); }\n```"
  },
  {
   "name": "Darkroom",
   "slug": "darkroom",
   "genre": "atmospheric",
   "posture": "restrained",
   "paper": {
    "band": "dark",
    "L": 12.5,
    "hue": 55
   },
   "display": {
    "class": "display-condensed",
    "face": "Sofia Sans Extra Condensed"
   },
   "accent": {
    "band": "chromatic-amber",
    "hue": 58
   },
   "keywords": [
    "photographer",
    "photography",
    "film",
    "analogue",
    "darkroom",
    "prints",
    "portfolio",
    "exhibition",
    "gallery",
    "edition",
    "commission",
    "cinematographer",
    "negative",
    "archive",
    "monochrome",
    "lab",
    "moody",
    "black and white",
    "night",
    "print shop",
    "travel",
    "places",
    "landscape",
    "portrait",
    "photo studio"
   ],
   "material": "warm print-black ground, a fine light grain, fibre-white ink, hairline Sofia Sans Extra Condensed capitals over Barlow, zero radius, black-and-white photographs printed deeper than the ground, one amber safelight",
   "photo": "mono high=-20 shad=-12",
   "pictured": "Photographic, Poster hero",
   "swatches": [
    "oklch(12.5% 0.008 55)",
    "oklch(16% 0.009 55)",
    "oklch(92% 0.012 78)",
    "oklch(73% 0.15 58)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@200;400&family=Barlow:wght@300;400&display=swap",
   "alternates": [
    {
     "face": "Antonio",
     "spec": "Antonio:wght@200;400"
    },
    {
     "face": "Saira Condensed",
     "spec": "Saira+Condensed:wght@200;400"
    }
   ],
   "displaySpec": "Sofia+Sans+Extra+Condensed:wght@200;400",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(12.5% 0.008 55); --color-paper-2: oklch(16% 0.009 55); --color-paper-3: oklch(20.5% 0.01 55);\n  --color-ink: oklch(92% 0.012 78); --color-ink-2: oklch(80% 0.012 75); --color-muted: oklch(64% 0.012 65);\n  --color-rule: oklch(29% 0.01 55);\n  --color-accent: oklch(73% 0.15 58); --color-accent-deep: oklch(50% 0.11 52); --color-accent-ink: oklch(12.5% 0.008 55); --color-focus: oklch(73% 0.15 58);\n  --font-display: \"Sofia Sans Extra Condensed\", ui-sans-serif, sans-serif; --font-body: \"Barlow\", ui-sans-serif, sans-serif;\n  --font-outlier: var(--font-body);\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --shadow-card: none;\n  --tracking-display: -0.005em; --display-weight: 200; --grain: 0.07;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 35%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: grayscale(1) contrast(1.18) brightness(0.97); }",
   "text": "# Darkroom\n\nA print room with the lights off: a warm black ground a step lighter than a print's own black, so a photograph sits on it as an object; fibre-white ink; hairline extra-condensed capitals over Barlow; one amber safelight. Photographs are black and white, printed deep and large, and the type carries the rest. It is not a film-strip costume, a moody gradient, flat screen black or a white-matted gallery.\n\nThree colourways.\n\n| Colourway | Ground, ink, signal |\n| --- | --- |\n| **amber** (default) | the tokens above |\n| **red** | signal `oklch(62% 0.19 32)`, deep `oklch(44% 0.16 32)` |\n| **fibre paper** | ground `oklch(95% 0.01 80)`, ink `oklch(14% 0.006 40)`, muted `oklch(46% 0.01 50)`, signal `oklch(50% 0.2 30)`, rule `oklch(80% 0.014 70)`; dark specks at 0.12 |\n\n## Type\n\n- **Display:** Sofia Sans Extra Condensed in capitals, 200 on the hero, section heads and figures, 400 on an item title and a control, line-height 1.0, `--tracking-display`, roman. The hairline at scale is the look: being extra-condensed, every display step may set one step above the shared scale, and the hero head runs to poster size across eight columns.\n- **Body:** Barlow 400 for prose at 17px and 1.6, so the reading text holds on the dark; Barlow 300 only at lead size and above.\n- **Labels, captions, table heads:** Barlow 400 a step smaller, sentence case, untracked, in `--color-muted`; a plate number and a month are this voice. Figures are tabular. No mono.\n\n## Surfaces\n\n- Depth is lightness, never light: ground 12.5, well 16, surface 20.5. No vignette, no bloom, no shadow; a print's blacks sit below the ground, which is what makes it read as a print.\n- Rules: 1px `--color-rule`, run full width between rows of a sheet and as vertical hairlines between figures; radius 0 everywhere.\n- Bands: a `--color-paper-2` well, grained, for the sections that carry no picture; two a page at most, never an amber field.\n- Photographs: the work. Black and white, printed deep (open highlights, full blacks, the film's grain); a subject at a distance with room around it, or close and flat. Radius 0, no frame, no mat; full-bleed or held to the columns, never thumbnail size, a caption beneath with the plate number. Type crosses a photograph only over its darkest third, on a scrim of the ground at 40 to 70%.\n- Texture: the speck grain at `--grain`, on a well; never over a photograph.\n\n## Range\n\n- **Figures as an edition:** the prompt's real numbers (plates, prints of each, the run) in the 200 hairline at 12rem and over on a grained well, vertical hairlines between them, each with a muted Barlow line beneath; the size is the drama, the colour stays ink.\n- **A collector's sheet:** Rows under full-width hairlines, the label in muted Barlow on the left and the value in display capitals at title size on the right: series, subject, negative, paper, edition, sizes.\n- **A process as a contact strip:** Steps across the twelve columns, each stage a hairline numeral at section size over a short line (exposed, developed, printed, editioned), parted by verticals; nothing drawn.\n- **A choice set as numerals:** a working picker of plates or sizes in 1px rule cells, each a display numeral at title size, the chosen one lit by the safelight, beside a plain form on the ground.\n\n## Controls\n\n- The pair: a 1px ink-outlined secondary beside an amber-filled primary in `--color-accent-ink`, both display capitals at 400, untracked, radius 0, 48px tall.\n- Links are ink, underlined in `--color-rule`; the underline turns amber on hover. Inputs: radius 0, a 1px `--color-muted` border on the ground, a steady outline on focus.\n- The safelight is scarce: the one filled control, a selected plate, a caption on hover; `--color-accent-deep` is the quieter fill under ink text.\n\n## Motion\n\nStill as a print. A photograph may rise once from the ground over `--dur-long`, as in the tray, from a visible default; hover on a linked plate turns its number amber. Nothing else moves.\n\n## Voice\n\nLab notes and a collector's sheet: series, plate, place, month, edition, paper. Exact numbers, short lines, no adjectives about light or soul.\n\n## Do-nots\n\n- Never an amber wash, band, glow or amber head; the safelight lights a control or a number, never a section.\n- Never a sprocket hole, a film strip, a grease-pencil ring or a drawn frame.\n- Never Sofia Sans Extra Condensed above 400 for a head, and never a figure in anything but the 200.\n- Never sepia, duotone or a tint on a picture, and never flat screen black under the prints.\n\n## Build hint\n\n```css\nh1, h2, .figure { font-family: var(--font-display); font-weight: 200; text-transform: uppercase; line-height: 1; letter-spacing: var(--tracking-display); }\nh3 { font-family: var(--font-display); font-weight: 400; text-transform: uppercase; line-height: 1; }\n.btn { min-height: 48px; padding: 0 var(--space-lg); border: var(--rule-hair) solid var(--color-ink); border-radius: 0; background: transparent; color: var(--color-ink); font: 400 var(--text-lg)/1 var(--font-display); text-transform: uppercase; }\n.btn--primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }\n.well { background: var(--color-paper-2); }\n.grained { position: relative; isolation: isolate; }\n.grained::after { content: \"\"; position: absolute; inset: 0; z-index: -1; pointer-events: none; opacity: var(--grain); background: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 9 -4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\") 0 0 / 200px 200px; }\n::selection { background: color-mix(in oklab, var(--color-accent) 35%, transparent); }\n```"
  },
  {
   "name": "Dose",
   "slug": "dose",
   "genre": "modern-minimal",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 97.6,
    "hue": 88
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Schibsted Grotesk"
   },
   "accent": {
    "band": "chromatic-green",
    "hue": 160
   },
   "keywords": [
    "health",
    "medication",
    "pharmacy",
    "care",
    "carer",
    "family",
    "reminders",
    "schedule",
    "app",
    "mobile",
    "medicine",
    "patients",
    "clinic",
    "prescription",
    "tracking",
    "calm",
    "trust",
    "routine",
    "elderly",
    "parents"
   ],
   "material": "warm morning paper with a fibre grain and window light, translucent tinted plastic, green-black ink, Schibsted Grotesk over Instrument Sans with DM Mono pharmacy labels, moulded controls, one pharmacy green",
   "photo": "natural sat=-15 con=-6",
   "pictured": "Care Register, Organiser hero",
   "swatches": [
    "oklch(97.6% 0.011 88)",
    "oklch(96.5% 0.02 160)",
    "oklch(21% 0.025 170)",
    "oklch(50% 0.13 160)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@700&family=Instrument+Sans:wght@400;500&family=DM+Mono:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Rethink Sans",
     "spec": "Rethink+Sans:wght@700"
    },
    {
     "face": "Chivo",
     "spec": "Chivo:wght@700"
    }
   ],
   "displaySpec": "Schibsted+Grotesk:wght@700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(97.6% 0.011 88); --color-paper-2: oklch(96.5% 0.02 160); --color-paper-3: oklch(93% 0.036 160);\n  --color-ink: oklch(21% 0.025 170); --color-ink-2: oklch(31% 0.02 170); --color-muted: oklch(49% 0.024 165);\n  --color-rule: oklch(86.5% 0.022 140);\n  --color-accent: oklch(50% 0.13 160); --color-accent-deep: oklch(42% 0.11 162); --color-accent-soft: oklch(88% 0.08 160); --color-accent-ink: oklch(99% 0.006 160);\n  --color-focus: oklch(45% 0.14 160);\n  --p-mon: oklch(85% 0.052 22); --p-tue: oklch(87.5% 0.058 64); --p-wed: oklch(91.5% 0.064 98); --p-thu: oklch(86.5% 0.075 160);\n  --p-fri: oklch(87% 0.048 210); --p-sat: oklch(84% 0.045 270); --p-sun: oklch(84% 0.048 322);\n  --light: oklch(99.4% 0.016 84); --glint: oklch(100% 0 0);\n  --font-display: \"Schibsted Grotesk\", ui-sans-serif, sans-serif; --font-body: \"Instrument Sans\", ui-sans-serif, sans-serif;\n  --font-outlier: \"DM Mono\", ui-monospace, monospace;\n  --radius-card: 14px; --radius-input: 10px; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: 0 1px 2px oklch(30% 0.03 165 / 0.08), 0 24px 48px -24px oklch(40% 0.08 165 / 0.35);\n  --shadow-lift: 0 1px 1px oklch(30% 0.03 165 / 0.10), 8px 18px 28px -14px oklch(36% 0.06 165 / 0.32), 18px 40px 60px -30px oklch(40% 0.08 165 / 0.30);\n  --tracking-display: -0.03em; --display-weight: 700;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.85) contrast(0.94); }",
   "text": "# Dose\n\nTranslucent plastic and daylight: warm morning paper with a fine fibre grain, window light falling across it, bands of soft tinted plastic like a pill organiser, green-black ink, Schibsted Grotesk heads over Instrument Sans, and DM Mono for the time and the dose, set like a pharmacy label. One pharmacy green does every signal. It is trustworthy because it is exact and unhurried, and it lives in a kitchen, not a clinic. It is not a clinical blue portal, not a wellness pastel and not an alarm.\n\nCommitted: the paper is warm, the green tints and the plastic carry the colour, mint (`--color-accent-soft`) marks what is checked, and the accent proper stays on controls, focus, a stamp and one figure. Grounds: **white** (default, the tokens above), **green** (drenched `oklch(46% 0.12 160)` under white ink, surfaces white inside, mint on the ground), **night** (`oklch(13% 0.01 170)` under `oklch(96% 0.01 160)`, plastic at 40% light, mint with dark ink).\n\n## Type\n\n- **Display:** Schibsted Grotesk 700, `--tracking-display`, line-height 1.02, sentence case, lining tabular figures.\n- **Body:** Instrument Sans 400 and 500, 16 to 18px, line-height 1.5.\n- **Labels, captions, table heads:** Instrument Sans 500 a step smaller, sentence case.\n- **Times, doses, pharmacy labels:** DM Mono 400 and 500 (`08:00`, `500 mg`), at text size inside a sentence, at title size where a timetable's first column is the time, and as the whole voice of a pharmacy label; never a tab, a table head or a display figure. Three weights a page: 400, 500, 700.\n\n## Surfaces\n\n- The ground is generated, never a picture: the paper takes a fractal-noise fibre grain (an `feTurbulence` data URI under the paper colour), and the hero takes window light, four blurred panes of `--light` skewed across the paper, drifting over 90 seconds.\n- Plastic is the surface: a tint (`--p-*`, never a state) at about 62% alpha, a `--glint` line along the top edge, a deeper inner shade at the foot, and the coloured light it lets through pooled and blurred on the paper below. It makes bands, trays and compartments; CSS 3D may turn a set of them three-quarter on the paper.\n- A label is paper on plastic: grained white, 10px radius, a tear-off stub on a dashed rule, DM Mono throughout, a confirmation as a double-ringed green stamp rotated 2 degrees naming the time and who; missed or due is the same in grey.\n- Radii read as an app: 10px controls, 14px surfaces, 999 on tags, a phone screen at about 28px. White surfaces lift on `--shadow-lift`; one green-black ink band may carry a statement.\n- Photographs: the home where a dose is given, hands and rooms in soft daylight, never a face to camera or a clinic; 14px radius, captions beneath.\n\n## Range\n\n- **A sequence as plastic bands:** each stage a full-width band in its own tint, the number in Schibsted at display size, two phone screens of the product on it, the minute each happened in DM Mono beside its line.\n- **A record as labels:** the photograph beside two pharmacy labels, one stamped given in green, one missed in grey, each stating the dose, time and person.\n- **Statement on the ink band:** one plain sentence in Schibsted 700 at `--text-display`, one line in mint beneath it.\n- **A first step in a tray:** the form on a sunken plastic tray, choices as plastic keys, the product's screen beside it answering live.\n\n## Controls\n\n- Moulded plastic: a 52px control at 10px with a 1px rim, a 3px rim below, a bevel of `--glint` on top and a soft cast shadow; it sinks 3px on press. The primary is green plastic, the secondary clear.\n- Choices are plastic keys, mint when checked. Links underline in green on hover. Inputs: 52px at 10px with a 1px `--color-muted` border.\n\n## Motion\n\nLight drifts over 90 seconds and pauses off screen. Once in view: a lid lifts, a label rises, its stamp lands and a tick ripples to whoever else sees it. Reduced motion or no script: the end state, light still.\n\n## Voice\n\nA pharmacist's plainness, spoken by a family: the name, the dose, the time, who gave it, in the words a son or daughter uses (Mum, your brother). Never a journey, never a warning in red.\n\n## Do-nots\n\n- Never red or amber for a missed or late state; it is grey.\n- Never a plastic tint as a signal or a second brand colour; the green does every signal.\n- Never clinical stock: spilled pills, blister packs in close-up, white coats.\n- Never glossy toy plastic: tints stay pale, light is daylight, no gradients beyond the glint and the shade.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: 700; letter-spacing: var(--tracking-display); line-height: 1.02; }\n.btn { height: 52px; padding: 0 var(--space-lg); border: 0; border-radius: var(--radius-input); font: 500 var(--text-md) var(--font-body); box-shadow: inset 0 1px 0 var(--glint), 0 0 0 1px var(--color-rule), 0 3px 0 var(--color-rule); transition: transform var(--dur-micro) var(--ease-out); }\n.btn--primary { background: linear-gradient(var(--color-accent), var(--color-accent-deep)); color: var(--color-accent-ink); box-shadow: 0 0 0 1px var(--color-accent-deep), 0 3px 0 var(--color-accent-deep); }\n.btn:active { transform: translateY(3px); }\n.plastic { --t: var(--p-thu); position: relative; border-radius: var(--radius-card); background: linear-gradient(color-mix(in oklab, var(--glint) 32%, transparent), transparent 18%), color-mix(in oklab, var(--t) 62%, transparent); box-shadow: inset 0 1.5px 0 var(--glint), inset 0 -24px 36px -28px color-mix(in oklab, var(--t) 45%, var(--color-ink)); }\n.dose, .label { font-family: var(--font-outlier); font-variant-numeric: tabular-nums; }\n.band--ink { background: var(--color-ink); color: var(--color-paper); }\n```"
  },
  {
   "name": "Dusk",
   "slug": "dusk",
   "genre": "modern-minimal",
   "posture": "committed",
   "paper": {
    "band": "dark",
    "L": 17.5,
    "hue": 268
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Wix Madefor Display"
   },
   "accent": {
    "band": "cool",
    "hue": 274
   },
   "keywords": [
    "treasury",
    "banking",
    "fintech",
    "payments",
    "reconciliation",
    "ledger",
    "accounting",
    "close",
    "month end",
    "audit",
    "balance",
    "cash management",
    "payouts",
    "settlement",
    "compliance",
    "controller",
    "bookkeeping",
    "finance team",
    "invoicing",
    "payroll",
    "overnight",
    "automation"
   ],
   "material": "a real landscape at the turn of the light behind the hero, slate below it, the product in smoked glass with a lit top edge, Wix Madefor Display at a quiet weight over Wix Madefor Text, bone wells for light surfaces, one periwinkle signal and one apricot",
   "photo": "natural con=4 vib=6",
   "pictured": "Narrative Workflow, Stage hero",
   "swatches": [
    "oklch(17.5% 0.014 268)",
    "oklch(21% 0.016 268)",
    "oklch(96% 0.006 75)",
    "oklch(77% 0.10 274)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Wix+Madefor+Display:wght@400;500;600&family=Wix+Madefor+Text:wght@400;500;600&display=swap",
   "alternates": [
    {
     "face": "Hanken Grotesk",
     "spec": "Hanken+Grotesk:wght@400;500;600"
    },
    {
     "face": "Epilogue",
     "spec": "Epilogue:wght@400;500;600"
    }
   ],
   "displaySpec": "Wix+Madefor+Display:wght@400;500;600",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(17.5% 0.014 268); --color-paper-2: oklch(21% 0.016 268); --color-paper-3: oklch(25% 0.017 268);\n  --color-ink: oklch(96% 0.006 75); --color-ink-2: oklch(85% 0.010 262); --color-muted: oklch(70% 0.016 262);\n  --color-rule: oklch(30% 0.016 266); --color-light: oklch(100% 0 0); --color-shade: oklch(10% 0.022 268);\n  --color-accent: oklch(77% 0.10 274); --color-accent-ink: oklch(19% 0.035 274); --color-accent-hi: oklch(84% 0.085 274);\n  --color-accent-deep: oklch(44% 0.13 274); --color-accent-soft: oklch(91% 0.038 274); --color-focus: oklch(80% 0.10 274);\n  --color-accent-2: oklch(83% 0.095 62); --color-dusk: oklch(70% 0.12 330);\n  --color-day-ink: oklch(22% 0.022 268); --color-day-muted: oklch(38% 0.022 266); --color-fog: oklch(94% 0.012 70);\n  --color-well: oklch(95.5% 0.008 75); --color-well-2: oklch(92% 0.010 75); --color-well-ink: oklch(21% 0.016 268); --color-well-muted: oklch(47% 0.016 265); --color-well-rule: oklch(87.5% 0.009 75); --color-card: oklch(99.5% 0.003 75);\n  --glass: oklch(22% 0.018 268 / 0.58); --glass-blur: 22px;\n  --glass-hi: inset 0 1px 0 oklch(100% 0 0 / 0.10), inset 0 0 0 1px oklch(100% 0 0 / 0.06);\n  --shadow-card: 0 1px 0 oklch(100% 0 0 / 0.06) inset, 0 40px 80px -32px oklch(8% 0.02 268 / 0.7);\n  --font-display: \"Wix Madefor Display\", ui-sans-serif, system-ui, sans-serif; --font-body: \"Wix Madefor Text\", ui-sans-serif, system-ui, sans-serif;\n  --radius-card: 18px; --radius-inner: 10px; --radius-pill: 999px; --rule-hair: 1px;\n  --tracking-display: -0.022em; --display-weight: 500;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: contrast(1.04) saturate(1.03); }",
   "text": "# Dusk\n\nMoney software at the calm end of the day: a real photograph of land at dusk behind the hero, the head set dark on its palest part, the product beside it in smoked glass. Below, the page turns to slate and light surfaces are bone wells. It reads as expensive and unhurried, never a neon trading screen or a dashboard of tiles.\n\nThree dials; two Dusk pages in one run differ on two.\n\n| Dial | Options |\n| --- | --- |\n| **Hour** (the hero photograph) | `fog` (default): a valley of fog under an apricot sky. `shore`: water at dusk, boats or a quay. `ridge`: mountain ridges in haze at first light |\n| **Signals** (matched, then open) | `periwinkle-apricot` (default). `sage-apricot`: `oklch(80% 0.07 160)` as the first signal |\n| **Product surface** | `glass` (default): smoked glass on slate. `well`: bone wells carry the hero product too, glass only over photographs |\n\n## Type\n\n- **Display:** Wix Madefor Display 500, `--tracking-display`, line-height 1.02 to 1.1, sentence case. Heads stay modest; the photograph and the product are the loud parts.\n- **Body:** Wix Madefor Text 400 and 500 at 17px, line-height 1.55; leads in `--color-ink-2` or `--color-muted`.\n- **Figures:** the same faces, `tabular-nums`; cents in `--color-muted` at the same size, never raised. A figure set as a statement goes to Display 500 at 34 to 44px with its cents at 0.6em.\n- **Labels, column heads, status:** Text 500 a step smaller, sentence case, `--color-muted`. Never mono, never tracked capitals.\n\n## Surfaces\n\n- **The hour:** a library photograph of land at the turn of the light fills the hero, the head in `--color-day-ink` on its palest part over a fog scrim (`--color-fog` at 40 to 78%, radial, behind the text only), the product in glass on its darker side, the foot fading to `--color-paper`. A second photograph of the same hour may close the page behind the form; two at most.\n- **Glass:** the product's surface, `--glass` blurred, `--glass-hi` for the lit edge, `--shadow-card`. Rows inside split on `--color-light` at 7%; inner parts sit on it at 4 to 6% with `--radius-inner`.\n- **Wells:** a light surface is a bone well at 5:4 holding one white `--color-card`; the caption sits under it, a title and one muted line.\n- **Slate:** every band below the hero is `--color-paper`; the nav turns to slate glass once it leaves the photograph.\n\n## Range\n\n- **A run as an account list:** accounts with a round initial, line counts in muted, a status word with its icon, balances right-aligned with muted cents; the open item closes the list as an apricot strip with its action.\n- **A tour as a list beside one pane:** four jobs in a ruled list, the chosen one marked by a periwinkle dot and opened to one line, one glass pane beside it that changes with it.\n- **A month as a strip of nights:** one slim rounded bar a day in periwinkle, its height the work done, a flagged day marked by an apricot dot above its bar, the open day in apricot, days still to come hatched; a ruled tally of four figures under it.\n- **A hand-off in a well:** the note or message the product sends, set as the real card on bone.\n\n## Controls\n\n- One periwinkle pill (`--color-accent` under `--color-accent-ink`, a light inset top edge); hover lifts to `--color-accent-hi` with a soft periwinkle ring. A ghost pill beside it in `--color-light` at 4%.\n- An email field and its button share one pill: frosted fog over a photograph, smoked glass on slate.\n- Tabs are a ruled list with a dot, never boxed segments. Switches are periwinkle when on.\n- Two signals, two jobs: periwinkle is done, matched, on and focused; apricot is open, waiting or owed. Neither is ever a large fill.\n\n## Motion\n\nThe hero photograph drifts 6% over 48 seconds; the product's rows rise in once, staggered; the open dot breathes; panes cross-fade; bars grow from their feet when seen. Reduced motion: all still.\n\n## Voice\n\nCalm and exact: what ran, when, what is left.\n\n## Do-nots\n\n- Never a drawn or generated sky, and never text on the busy part of a photograph.\n- Never a gradient button, a third signal colour or a red debit.\n- Never a grid of stat tiles; figures live in rows, lists and one ruled tally.\n- Never glass on glass, never a glow behind glass, never glass without its lit edge.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: var(--display-weight); letter-spacing: var(--tracking-display); }\n.num { font-variant-numeric: tabular-nums; } .num .c { color: var(--color-muted); }\n.glass { background: var(--glass); border-radius: var(--radius-card); -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(1.35); backdrop-filter: blur(var(--glass-blur)) saturate(1.35); box-shadow: var(--glass-hi), var(--shadow-card); }\n.btn { min-height: 48px; padding: 0 var(--space-lg); border: 0; border-radius: var(--radius-pill); background: var(--color-accent); color: var(--color-accent-ink); font: 600 0.9375rem/1 var(--font-body); box-shadow: inset 0 1px 0 color-mix(in oklab, var(--color-light) 35%, transparent); }\n.btn:hover { background: var(--color-accent-hi); }\n.hero__photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }\n.hero__scrim { position: absolute; inset: 0; background: radial-gradient(ellipse 50% 58% at 20% 56%, color-mix(in oklab, var(--color-fog) 78%, transparent), transparent 78%), linear-gradient(to bottom, transparent 72%, var(--color-paper)); }\n```"
  },
  {
   "name": "Editorial",
   "slug": "editorial",
   "genre": "editorial",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 97,
    "hue": 86
   },
   "display": {
    "class": "display-condensed",
    "face": "Bricolage Grotesque"
   },
   "accent": {
    "band": "chromatic-green",
    "hue": 152
   },
   "keywords": [
    "magazine",
    "editorial",
    "feature",
    "culture",
    "fashion",
    "design annual",
    "interview",
    "longform",
    "publication",
    "issue",
    "contemporary",
    "art direction",
    "profile",
    "lookbook",
    "brand story",
    "journal",
    "considered",
    "travel",
    "city guide",
    "guide"
   ],
   "material": "warm white uncoated stock, printed black ink with a cool tilt, Bricolage Grotesque condensed at 800 over Source Serif 4, square corners, a heavy ink rule over 1px hairlines, one printer's green",
   "photo": "natural sat=-10 con=4",
   "pictured": "Marquee Hero, Stage hero",
   "swatches": [
    "oklch(97% 0.007 86)",
    "oklch(94% 0.010 86)",
    "oklch(16% 0.012 280)",
    "oklch(49% 0.130 152)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;600;700;800&family=Source+Serif+4:ital,wght@0,400;1,400&display=swap",
   "alternates": [
    {
     "face": "Antonio",
     "spec": "Antonio:wght@500;600;700;800"
    },
    {
     "face": "Barlow Condensed",
     "spec": "Barlow+Condensed:wght@500;600;700;800"
    }
   ],
   "displaySpec": "Bricolage+Grotesque:wght@500;600;700;800",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(97% 0.007 86); --color-paper-2: oklch(94% 0.010 86); --color-paper-3: oklch(91% 0.012 84);\n  --color-ink: oklch(16% 0.012 280); --color-ink-2: oklch(29% 0.011 280); --color-muted: oklch(48% 0.010 75);\n  --color-rule: oklch(85% 0.009 85); --color-rule-2: oklch(64% 0.010 80);\n  --color-accent: oklch(49% 0.130 152); --color-accent-ink: oklch(98% 0.005 88); --color-focus: oklch(52% 0.135 152);\n  --font-display: \"Bricolage Grotesque\", ui-sans-serif, sans-serif; --font-body: \"Source Serif 4\", ui-serif, Georgia, serif;\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-heavy: 4px; --shadow-card: none;\n  --tracking-display: -0.012em; --display-weight: 800;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.9) contrast(1.04); }",
   "text": "# Editorial\n\nA contemporary magazine voice: warm white uncoated stock, a printed black with a faint cool tilt that runs through the reading text too, Bricolage Grotesque at 800 squeezed to width 75 for every head, Source Serif 4 for reading and the standfirst, square corners, a heavy ink rule over 1px hairlines, one printer's green. The condensed head, the serif standfirst and the rule carry it, not ornament. It is not a serif literary journal, not cream with terracotta, and not a gallery of captioned photographs.\n\n## Type\n\n- **Display:** Bricolage Grotesque 800 with `\"wdth\" 75, \"opsz\" 96`, `--tracking-display`, sentence case, roman. Line-height 0.92 at hero size, 1.0 for heads. Condensed, it takes one step up: a section head may run at `--text-display-s`, a lone hero word at twice `--text-display`. One weight and one colour per head.\n- **Body:** Source Serif 4 400 and its italic at 18px, optical size automatic, line-height 1.55, oldstyle figures in running text, in `--color-ink-2`. The standfirst (the line under a head, or a statement) is the same face at `--text-lead` up to `--text-display-s`, ink, line-height 1.2 at the large end. A quotation takes the italic; italic never enters a head.\n- **Labels, captions, nav links, controls, table heads, bylines:** Bricolage Grotesque 500 at `\"opsz\" 12`, full width, a step smaller, sentence case, untracked; captions in `--color-muted`. Figures set in the display face take lining tabular numerals. No mono on the page.\n\n## Surfaces\n\n- Two rule weights: a `--rule-heavy` ink rule opens a section or a table, the head flush under it; 1px `--color-rule` hairlines part rows, columns and figures, `--color-rule-2` under a table head. Nothing is boxed, nothing casts a shadow.\n- Radius 0 on everything: controls, tags, inputs, wells and photographs are sharp rectangles.\n- Depth is a paper step: a well is `--color-paper-2` under a `--color-rule-2` hairline, never a raised card.\n- Bands: a `--color-paper-2` well and one `--color-ink` band with `--color-paper` type, two a page at most; never a green band.\n- Photographs: seen close: hands at work, an object on a bench, a room in daylight, printed pages. Soft window light, people from behind, never a face to the lens; a little quieter than life, square, an inset ink outline at 8%, full-bleed or cut to a column edge. A head crosses a photograph only as a cover line, once a page, over an ink scrim. Two or three big pictures below the first screen; the material carries the rest.\n- No texture, no grain, no mesh.\n\n## Range\n\n- **Contents as rows:** under the heavy rule, three to six hairline rows, a title in the condensed head at about 40px on the left, its standfirst in the serif on the right, a page or date in the display face at the far edge.\n- **The standfirst as a statement:** one or two sentences in Source Serif at `--text-display-s`, ink across ten columns under the heavy rule; the serif at size is as much this theme as the head.\n- **Figures reversed out:** on the ink band, three or four of the prompt's numbers in the condensed head at `--text-display`, parted by hairlines, labels beneath.\n- **The order as a spec sheet:** a form on the paper-2 well, its facts in a ruled table beside the fields, the total in the display face, updated as the quantity changes.\n\n## Controls\n\n- An ink-filled square block (`--color-paper` on `--color-ink`) beside a 1px ink-outlined block, both in the label face, 48px tall; a tag may be the one filled green rectangle.\n- Links carry a hairline underline that turns green on hover; inputs and selects are square, 52px tall, with a 1px `--color-rule-2` border that turns ink on focus.\n- Green stays under 5% of a screen: a hover, one tag, the focus ring.\n\n## Motion\n\nState only: a green underline grows under a link over `--dur-short` on `--ease-out`, a block darkens one step, a total changes in place. No reveal, nothing on scroll.\n\n## Voice\n\nContemporary, lightly literary, exact. Name the issue, the page count, the date; a head reads like a cover line, a standfirst says the argument in one breath.\n\n## Do-nots\n\n- Never a serif head; Source Serif 4 sets reading text, standfirsts and quotations, never an `h1` to `h3`.\n- Never Bricolage at its default width; without `\"wdth\" 75` the head loses the magazine proportion.\n- Never a rounded corner, a pill, a shadow, or a rule in green.\n- Never two picture sections in a row; follow each with rows, a standfirst or the figures.\n- Never an all-caps shout; sentence case, tight, magazine-modern.\n\n## Build hint\n\n```css\nbody { color: var(--color-ink-2); font-optical-sizing: auto; font-variant-numeric: oldstyle-nums; }\nh1, h2, h3 { font-weight: var(--display-weight); font-variation-settings: \"wdth\" 75, \"opsz\" 96; color: var(--color-ink); font-variant-numeric: lining-nums tabular-nums; }\nsmall, figcaption, th, nav, label, .btn, .tag { font-family: var(--font-display); font-weight: 500; font-variation-settings: \"opsz\" 12; }\n.standfirst { font: 400 var(--text-display-s)/1.2 var(--font-body); color: var(--color-ink); }\n.opens { border-top: var(--rule-heavy) solid var(--color-ink); padding-top: var(--space-lg); }\n.btn { border: var(--rule-hair) solid var(--color-ink); border-radius: 0; min-height: 48px; padding: 0 var(--space-lg); }\n.btn--primary { background: var(--color-ink); color: var(--color-paper); }\n.btn--secondary { background: none; color: var(--color-ink); }\n.tag { background: var(--color-accent); color: var(--color-accent-ink); padding: var(--space-3xs) var(--space-xs); }\n.well { background: var(--color-paper-2); border-top: var(--rule-hair) solid var(--color-rule-2); }\n.photo > img { outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\na { text-decoration-color: var(--color-rule-2); text-underline-offset: 0.2em; } a:hover { text-decoration-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); }\n```"
  },
  {
   "name": "Formwork",
   "slug": "formwork",
   "genre": "editorial",
   "posture": "restrained",
   "paper": {
    "band": "mid",
    "L": 74,
    "hue": 80
   },
   "display": {
    "class": "display-condensed",
    "face": "Oswald"
   },
   "accent": {
    "band": "warm",
    "hue": 38
   },
   "keywords": [
    "construction",
    "concrete",
    "skatepark",
    "contractor",
    "civil",
    "landscape",
    "foundry",
    "industrial",
    "fabrication",
    "workshop",
    "engineering",
    "cast",
    "welded",
    "builders",
    "hardware",
    "tools",
    "site",
    "heavy"
   ],
   "material": "warm grey concrete paper with a speck grain, near-black ink, Oswald capitals over Archivo, square cast edges and hard shadows, hard black-and-white photographs of poured concrete, one safety orange signal",
   "photo": "natural sat=-100 con=35 exp=8",
   "pictured": "Site Board, Poster hero",
   "swatches": [
    "oklch(74% 0.008 80)",
    "oklch(69% 0.009 80)",
    "oklch(18% 0.005 270)",
    "oklch(66% 0.21 38)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Oswald:wght@700&family=Archivo:wght@400;500&family=Archivo+Narrow:wght@500&display=swap",
   "alternates": [
    {
     "face": "Teko",
     "spec": "Teko:wght@700"
    },
    {
     "face": "Antonio",
     "spec": "Antonio:wght@700"
    }
   ],
   "displaySpec": "Oswald:wght@700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(74% 0.008 80); --color-paper-2: oklch(69% 0.009 80); --color-paper-3: oklch(64% 0.01 80);\n  --color-plate: oklch(82% 0.007 80); --color-plate-ink: oklch(95% 0.006 80);\n  --color-ink: oklch(18% 0.005 270); --color-ink-2: oklch(28% 0.006 80); --color-muted: oklch(31.5% 0.008 80);\n  --color-rule: oklch(64% 0.01 80);\n  --color-accent: oklch(66% 0.21 38); --color-accent-ink: oklch(18% 0.005 270); --color-focus: oklch(42% 0.15 38);\n  --color-accent-deep: oklch(48% 0.17 38);\n  --texture-opacity: 0.05;\n  --font-display: \"Oswald\", ui-sans-serif, sans-serif; --font-body: \"Archivo\", ui-sans-serif, sans-serif;\n  --font-outlier: \"Archivo Narrow\", ui-sans-serif, sans-serif;\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 3px;\n  --shadow-card: 6px 6px 0 var(--color-ink);\n  --tracking-display: -0.005em; --display-weight: 700;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 35%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0) contrast(1.35) brightness(1.08); }",
   "text": "# Formwork\n\nA site-office voice: warm grey concrete for paper, near-black ink, Oswald 700 capitals over Archivo, square cast edges, hard shadows and one safety orange. It feels heavy and exact because the surface is poured, every edge is straight and the photographs show the concrete itself in black and white, so the orange is the only colour on the page. It is not a black-and-yellow hazard page and not a glossy architecture portfolio.\n\nThree pours. Muted sits on paper and paper-2 only; on anything darker the text is ink.\n\n| Pour | Wall and ink | Orange |\n| --- | --- | --- |\n| **Cast** (default) | concrete `oklch(74% 0.008 80)` under near-black, grain multiplied across it | `oklch(66% 0.21 38)` |\n| **Night pour** | `oklch(27% 0.006 270)` under `oklch(95% 0.006 80)`, grain screened | `oklch(70% 0.21 40)` |\n| **Drawing** | tracing paper `oklch(95% 0.012 85)` under blue-black ink `oklch(22% 0.02 260)`, no grain | a red `oklch(58% 0.21 30)` |\n\n## Type\n\n- **Display:** Oswald 700, uppercase, `--tracking-display`, roman; line-height 1.0 to 1.05 (55a), 0.9 only on a line that cannot wrap. One colour per head. Condensed, a section head takes one step up (`--text-display-s` and up), and a lone figure may run to 20rem.\n- **Body:** Archivo 400 and 500, 16 to 17px, line-height 1.5, in `--color-ink-2`.\n- **Figures (the outlier):** Archivo Narrow 500, tabular, sentence case, for measurements and counts: a radius in millimetres, a depth, a week, a park's number.\n- **Labels, captions, table heads, meta:** Archivo 500 a step smaller, sentence case, untracked. No mono on the page.\n\n## Surfaces\n\n- Rules: `--rule-bar` in ink across the top of a section or a table, `--rule-hair` in `--color-paper-3` between rows.\n- Radius 0 on everything; concrete is cast against straight boards.\n- Depth is cast, never soft: a plate is `--color-plate` with a `--rule-bar` ink border and the hard `--shadow-card` in ink, one or two a page; nothing is blurred.\n- Bands: `--color-paper-2` (a darker pour) or one `--color-ink` band with `--color-paper` text; never an orange field. Two a page at most.\n- Photographs: concrete close and at work in hard daylight: a bowl's transition from the deck, board-marked walls, coping and edges, the pour and the float, a skater from behind or far off. Hard black and white, the whites clean and the blacks deep (the `photo:` line), so a picture stands off the grey paper and the orange stays the only colour. Square in a 2px ink frame, no shadow; a caption beneath in the label style; type on a photograph only over an ink scrim from its edge.\n- Texture, the grain: across the whole paper at `--texture-opacity` (0.05, so it may sit under running text), multiplied, screened on the night pour; it is what makes the paper read as cast.\n\n## Range\n\n- **A figure cast as a plate:** the prompt's one real count in Oswald at 14 to 20rem on a plate with the hard shadow, its unit and what it counts in Archivo beside it.\n- **Steps as a pour sequence:** three or four stages across the twelve columns under a `--rule-bar`, each an Oswald numeral at `--text-display-s`, a one-word stage and one plain line, verticals in `--color-paper-3` between.\n- **Comparison as two plates:** two audiences or two jobs side by side, each a plate with its rows on hairlines; orange only on the one action.\n- **Statement on the ink band:** one line of Oswald capitals at display size in `--color-plate-ink` on `--color-ink`, grain screened.\n\n## Controls\n\n- The pair: an orange primary raised on a hard `0 3px 0` shadow in `--color-accent-deep` that presses down 3px on `:active`, beside a pressed-in secondary (`inset 0 2px 3px`, a 2px ink border). Both in Oswald 700 capitals, untracked, following the display; radio labels are labels, Archivo sentence case.\n- Links are ink, underlined, orange on hover; inputs are pressed in like the secondary.\n- Orange stays under 5% of a screen: the primary, one figure, the focus ring.\n\n## Motion\n\nConcrete does not move. A control presses in over `--dur-micro` on `--ease-out`; state lands at once. Nothing on scroll, nothing ambient.\n\n## Voice\n\nA foreman's plain talk: what was poured, where, for whom and when it opens. Short lines, every figure with its unit.\n\n## Do-nots\n\n- Never a rounded corner, a blurred shadow or a second accent; the hard shadow and the orange are the material.\n- Never draw the concrete (board seams, tie holes, cracks, a hazard stripe); photograph it.\n- Never a colour photograph beside the orange; pictures print in black and white.\n- Never Oswald in lowercase or at a light weight; it is 700 capitals.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 700; text-transform: uppercase; }\n.btn { border-radius: 0; padding: var(--space-sm) var(--space-xl); font: 700 var(--text-sm)/1.6 var(--font-display); text-transform: uppercase; }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); box-shadow: 0 3px 0 var(--color-accent-deep);\n  transition: translate var(--dur-micro) var(--ease-out), box-shadow var(--dur-micro) var(--ease-out); }\n.btn--primary:active { translate: 0 3px; box-shadow: 0 0 0 var(--color-accent-deep); }\n.btn--secondary { background: var(--color-paper-2); color: var(--color-ink); border: 2px solid var(--color-ink); box-shadow: inset 0 2px 3px color-mix(in oklab, var(--color-ink) 30%, transparent); }\n.card { background: var(--color-plate); border: var(--rule-bar) solid var(--color-ink); box-shadow: var(--shadow-card); }\n.photo img { outline: 2px solid var(--color-ink); outline-offset: -2px; }\n.band--cast { position: relative; isolation: isolate; background: var(--color-paper-2); }\n::selection { background: color-mix(in oklab, var(--color-accent) 35%, transparent); }\n```"
  },
  {
   "name": "Furrow",
   "slug": "furrow",
   "genre": "modern-minimal",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 96,
    "hue": 85
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Red Hat Display"
   },
   "accent": {
    "band": "warm",
    "hue": 40
   },
   "keywords": [
    "farm",
    "agriculture",
    "land",
    "field",
    "livestock",
    "sheep",
    "cattle",
    "crop",
    "records",
    "compliance",
    "inspection",
    "fleet",
    "field service",
    "rural",
    "contractor",
    "hectares",
    "yard",
    "outdoors",
    "seasonal",
    "working",
    "units"
   ],
   "material": "warm manila paper, near-black ink in rules, a generated survey map in sienna contours and slate water, Red Hat Display 600 over Red Hat Text with Red Hat Mono figures, moulded 6px keys, a waterproof notebook card, one tangerine signal and a grass green for what is in date",
   "photo": "natural con=8 sat=-6",
   "pictured": "Field Record, Map hero",
   "swatches": [
    "oklch(96% 0.011 85)",
    "oklch(99.5% 0.005 85)",
    "oklch(18% 0.006 60)",
    "oklch(70% 0.19 40)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@600&family=Red+Hat+Text:wght@400;500&family=Red+Hat+Mono:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Albert Sans",
     "spec": "Albert+Sans:wght@600"
    },
    {
     "face": "Host Grotesk",
     "spec": "Host+Grotesk:wght@600"
    }
   ],
   "displaySpec": "Red+Hat+Display:wght@600",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(96% 0.011 85); --color-paper-2: oklch(99.5% 0.005 85); --color-paper-3: oklch(92% 0.016 85);\n  --color-ink: oklch(18% 0.006 60); --color-ink-2: oklch(28% 0.008 60); --color-muted: oklch(44% 0.012 60); --color-rule: oklch(88% 0.013 85);\n  --color-accent: oklch(70% 0.19 40); --color-accent-ink: oklch(18% 0.006 60); --color-accent-soft: oklch(91% 0.05 50); --color-focus: oklch(60% 0.19 40);\n  --color-green: oklch(48% 0.11 150); --color-green-soft: oklch(92% 0.04 150);\n  --color-contour: oklch(62% 0.07 58); --color-water: oklch(60% 0.05 232); --color-hedge: oklch(50% 0.1 150);\n  --color-grid: oklch(90% 0.014 85); --color-grid-strong: oklch(85% 0.018 85); --color-sheet: oklch(99.3% 0.004 85);\n  --font-display: \"Red Hat Display\", \"Red Hat Text\", ui-sans-serif, sans-serif; --font-body: \"Red Hat Text\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"Red Hat Mono\", ui-monospace, monospace;\n  --radius-card: 10px; --radius-entry: 14px; --radius-pill: 6px; --rule-hair: 1px;\n  --shadow-card: 0 1px 2px oklch(18% 0.006 60 / 0.08), 0 14px 28px -16px oklch(18% 0.006 60 / 0.28);\n  --shadow-lift: 0 1px 1px oklch(18% 0.006 60 / 0.1), 0 2px 4px -1px oklch(18% 0.006 60 / 0.1), 0 24px 44px -20px oklch(18% 0.006 60 / 0.42);\n  --tracking-display: -0.035em; --display-weight: 600;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: contrast(1.08) saturate(0.94); }",
   "text": "# Furrow\n\nA working records voice drawn on the land itself: warm manila paper, near-black ink, and the place the work happens generated as a survey map (contours, hedges, walls, water, the holding edged in tangerine like a title plan) with the records pinned where they happened. Entries open as waterproof notebook pages; the rest is ruled lists, figures with their units and moulded keys. Tangerine is ear tag and baler twine; green is what is in date. It is not a pastoral lifestyle page, not a glossy dashboard and not a sat-nav.\n\n## Type\n\n- **Display:** Red Hat Display 600, `--tracking-display`, line-height 1.0, sentence case; a price that is the offer sets in it at display size; an entry's time in it at 44px, tabular.\n- **Body:** Red Hat Text 400, line-height 1.55, `--color-muted`; 500 for a row's title.\n- **Labels, chips, tabs:** Red Hat Text 500 a step smaller, sentence case, untracked. Never mono, never uppercase.\n- **Figures (mono as material):** Red Hat Mono 400 and 500, tabular, a step smaller than the text beside them, only for what gets copied onto a form: dates, times, tag numbers, doses, batches, hectares. Place names on the map in Red Hat Text 500, sentence case, set along their field as a surveyor would.\n\n## Surfaces\n\n- The survey map, generated on a canvas on load and resize, never a picture: contours traced from noise by marching squares in `--color-contour`, every fifth heavier and labelled; hedges dotted in `--color-hedge`, walls solid ink, water in `--color-water`, buildings hatched, a lane and a gate; the holding edged in tangerine. Paper grain, fibre and two fold creases are drawn into the map only. A still frame of it is the no-script fallback.\n- On the map: pins in three shapes (disc, diamond, triangle) for the kinds of record, an ink tag beside each with its time; the open one turns tangerine; a movement draws as a dashed route. A map loupe (1.9x, fine ring, reticle) rests on one landmark and glides to the pointer.\n- The notebook card: `--color-paper-2` at `--radius-entry`, a 1px ink ring and `--shadow-lift`, an ink head with the kind and the time, then cells on an 8px `--color-grid` notebook grid parted by 1px ink lines, and 56px step keys at the foot.\n- An exported record is a letter-folded sheet opened flat: `--color-sheet`, 3px corners, two creases lit from above.\n- Rules: a 1px ink rule over a list, `--color-rule` hairlines between rows, a 2px ink rule over a total. Only the card and the white sheet lift.\n- Photographs: the holding in ordinary weather at mid distance; natural, never golden hour; 10px radius, or full-bleed under an ink scrim.\n\n## Range\n\n- **The day on the map:** entries pinned where they happened, one open as a notebook card.\n- **The book as an index:** a ruled table on the white sheet, a segmented filter of the logs above, chips for in date and in withdrawal.\n- **One day by the hour:** logs as rows against the hours, each entry a pin with its tag.\n- **The bill over the land:** the price as ruled lines on the tangerine field, a contour fragment with a hedge, a gate and one pin behind it.\n\n## Controls\n\n- Moulded keys at 6px, 48px tall: the primary tangerine with ink text, a lit inset top edge and a shaded inset bottom; the secondary white with a 1px `--color-rule` border and the same lit edge. Active sinks 1px.\n- Fields hold their label inside the box, small and muted at the top left, the value beneath; white, 52px, a 1px `--color-muted` border; a figure field sets in mono.\n- Tangerine is a fill with ink on it: the primary, the selected tab, the open pin, the holding's edge, the field band, the focus ring.\n\n## Motion\n\nOnce, in view: pins land in time order, the route draws, the card opens, the loupe settles. Transforms and opacity, `--ease-out`, paused off screen. Reduced motion or no script: the pins down, one entry open.\n\n## Voice\n\nPlain and unit-bearing: 3.6 ha, 10 ml, 28 days, a pound sign on a price. Never a number without its unit, never a pastoral adjective.\n\n## Do-nots\n\n- Never tangerine as type; it is a fill with ink on it.\n- Never a map tile, a satellite photograph or a pin-drop icon; the land is a generated survey.\n- Never grain or creases outside the map.\n- Never mono on a label, a chip or a head.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); line-height: 1; }\n.btn { min-height: 48px; border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-pill); padding: 0 var(--space-lg); font-weight: 500; background: var(--color-paper-2); color: var(--color-ink); box-shadow: inset 0 1px 0 var(--color-sheet), 0 1px 1px var(--color-rule); }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); border-color: color-mix(in oklab, var(--color-accent) 78%, var(--color-ink)); box-shadow: inset 0 1px 0 color-mix(in oklab, var(--color-sheet) 32%, transparent), inset 0 -1px 0 color-mix(in oklab, var(--color-ink) 10%, transparent); }\n.btn:active { transform: translateY(1px); }\n.ruled { border-top: var(--rule-hair) solid var(--color-ink); } .ruled > * { border-bottom: var(--rule-hair) solid var(--color-rule); }\n.entry { border-radius: var(--radius-entry); background: var(--color-paper-2); box-shadow: 0 0 0 1px var(--color-ink), var(--shadow-lift); overflow: hidden; }\n.notebook { background: linear-gradient(var(--color-grid) 1px, transparent 1px) 0 0 / 8px 8px, linear-gradient(90deg, var(--color-grid) 1px, transparent 1px) 0 0 / 8px 8px, var(--color-paper-2); }\n.field label { position: absolute; left: var(--space-md); top: var(--space-xs); font-size: 0.75rem; font-weight: 500; color: var(--color-muted); }\n.num { font-family: var(--font-outlier); font-variant-numeric: tabular-nums; }\n```"
  },
  {
   "name": "Garden",
   "slug": "garden",
   "genre": "editorial",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 95.8,
    "hue": 90
   },
   "display": {
    "class": "roman-serif",
    "face": "Vollkorn"
   },
   "accent": {
    "band": "chromatic-green",
    "hue": 140
   },
   "keywords": [
    "farm",
    "apiary",
    "honey",
    "cidery",
    "orchard",
    "pick your own",
    "apples",
    "seed",
    "nursery",
    "herbalist",
    "botanical",
    "tea",
    "preserves",
    "single-origin",
    "seasonal",
    "harvest",
    "small-maker",
    "csa",
    "provenance",
    "grown",
    "field",
    "homestead"
   ],
   "material": "warm oat paper, deep green ink, Vollkorn 600 with old-style figures over Hanken Grotesk, hairlines and soft moss or clay tints, daylight photographs in true colour, one leaf-green signal",
   "photo": "natural con=6 sat=-6",
   "pictured": "Field Guide, Stage hero",
   "swatches": [
    "oklch(95.8% 0.024 90)",
    "oklch(92.6% 0.030 90)",
    "oklch(23% 0.050 152)",
    "oklch(46% 0.135 142)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Vollkorn:wght@600&family=Hanken+Grotesk:wght@400;500&family=Newsreader:wght@400&display=swap",
   "alternates": [
    {
     "face": "Marcellus",
     "spec": "Marcellus"
    },
    {
     "face": "Lora",
     "spec": "Lora:wght@600"
    }
   ],
   "displaySpec": "Vollkorn:wght@600",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(95.8% 0.024 90); --color-paper-2: oklch(92.6% 0.030 90); --color-paper-3: oklch(89% 0.034 90);\n  --color-ink: oklch(23% 0.050 152); --color-ink-2: oklch(33% 0.048 150); --color-muted: oklch(46% 0.034 142);\n  --color-rule: oklch(83% 0.024 112); --color-rule-2: oklch(68% 0.042 138);\n  --color-accent: oklch(46% 0.135 142); --color-accent-2: oklch(86% 0.075 128); --color-accent-ink: oklch(97% 0.015 95);\n  --color-focus: oklch(46% 0.135 142); --tint-moss: oklch(46% 0.135 142 / 0.11); --tint-clay: oklch(54% 0.140 46 / 0.10);\n  --font-display: \"Vollkorn\", ui-serif, Georgia, serif; --font-body: \"Hanken Grotesk\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"Newsreader\", ui-serif, Georgia, serif;\n  --radius-card: 4px; --radius-pill: 999px; --rule-hair: 1px; --shadow-card: none;\n  --tracking-display: -0.012em; --display-weight: 600;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: contrast(1.06) saturate(0.94); }",
   "text": "# Garden\n\nA grower's voice: warm oat paper, a near-black green ink, Vollkorn heads and old-style figures over Hanken Grotesk, hairlines, soft moss and clay tints, the place photographed in daylight, one leaf-green signal. It feels honest and seasonal because every neutral leans green, the fruit keeps its real colour and nothing is boxed, glossy or grey. It is not a sage-and-slate wellness page and not a cream bookshop with a terracotta accent.\n\n## Type\n\n- **Display:** Vollkorn 600, roman, sentence case, `--tracking-display`, line-height 1.04; one weight for every head, never italic. Sturdy without the 700's thickness, so a 52px head reads as set, not shouted. Its old-style figures are the theme's best numbers: an acreage or a count in Vollkorn at 160px and over, descending below the line, needs no other picture.\n- **Body:** Hanken Grotesk 400 and 500 with `oldstyle-nums`; tables take lining tabular numerals, display figures keep Vollkorn's old-style ones.\n- **Captions under a photograph (the outlier):** Newsreader 400 at the label size, sentence case, in `--color-muted`, one fact a line, like a nursery's label. Vollkorn never runs as body.\n- **Labels, table heads, meta, lot codes, dates:** Hanken Grotesk 500 a step smaller, sentence case, untracked, `--color-muted`. No mono on the page.\n\n## Surfaces\n\n- Rules: 1px `--color-rule` hairlines part rows and sections; `--color-rule-2` tops a table or outlines a control. Radius 4px on wells and photographs, pills on controls.\n- Depth is flat paper: no shadow, no drop-shadowed box; a well is `--color-paper-2` or a tint, never a bordered card.\n- Bands: a full-bleed `--tint-moss` or `--tint-clay` wash, `--color-paper-2`, or the green ink with oat text, where `--color-accent-2` (pale leaf) takes the accent's place; never a solid leaf-green field. Two a page at most.\n- Photographs: the place in its season, in daylight and true colour: fruit on the bough at arm's length, the rows seen from the grass, hands and baskets at the work, crates in the barn; soft overcast or low sun, the fruit never pushed past its real colour. 4px radius, a 1px `--color-rule` hairline, no shadow. A head sits on a photograph only over an ink scrim at 40 to 60%.\n- Every neutral carries a green or oat cast (hue 90 to 152), never a pure grey. No texture.\n\n## Range\n\n- **Figures in old-style numerals:** the prompt's acreage, varieties or jars in Vollkorn 600 at 160px and over, three across on hairlines, a Hanken line beneath each.\n- **The season as a ruled strip:** the twelve months in one hairline row, the open ones on the moss tint with what happens in them, the rest left as paper; under it the hours and the place as two-column rows.\n- **A price list or produce list:** hairline rows on paper-2 or the green ink, the name in Vollkorn at item size, a Newsreader note, the price in lining figures at the right edge; a missing fact stays a labelled placeholder.\n- **A statement on green ink:** one sentence in Vollkorn at section size and over in oat, the action in pale leaf beneath.\n\n## Controls\n\n- One flat leaf-green pill with `--color-accent-ink` text beside a hairline-outlined pill in `--color-rule-2`.\n- Links in ink, underlined, the line turning leaf green on hover; inputs at 4px with a 1px `--color-muted` border on oat.\n- Leaf green stays under 5% of a screen: the primary, a link's hover, the focus ring, one figure. Clay lives in its tint band only, never on a control, a nav or a head.\n\n## Motion\n\nState only, `--dur-short` on `--ease-out`: a pill darkens one step, an underline grows under a link. No reveal, no stagger, no parallax.\n\n## Voice\n\nWarm, honest, seasonal, unhurried. Say the field, the variety, the month, the acreage, the number of jars, only as the prompt gives them; never artisanal, curated or small-batch as a hollow badge.\n\n## Do-nots\n\n- Never grey-sage or slate paper; the ground is warm oat, hue 92.\n- Never a cool teal or corporate emerald; the green is chlorophyll, hue 140.\n- Never italic or faux-bold Vollkorn; load the real 600, and never mix it with 700 on one page.\n- Never clay on a control or a head, and never a gradient on the leaf-green pill.\n- Never produce styled on white or a staged picnic; the place is a working one.\n\n## Build hint\n\n```css\nbody { font-variant-numeric: oldstyle-nums; color: var(--color-ink-2); }\ntable, .num { font-variant-numeric: lining-nums tabular-nums; }\nh1, h2, h3 { font-weight: var(--display-weight); color: var(--color-ink); }\n.figure { font: 600 clamp(6rem, 12vw, 11rem)/0.86 var(--font-display); font-variant-numeric: oldstyle-nums proportional-nums; color: var(--color-ink); }\n.btn { border-radius: var(--radius-pill); border: var(--rule-hair) solid var(--color-rule-2); padding: var(--space-sm) var(--space-lg); font-weight: 500; color: var(--color-ink); }\n.btn--primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }\n.band--moss { background: var(--tint-moss); }\n.photo img { border-radius: var(--radius-card); outline: var(--rule-hair) solid var(--color-rule); outline-offset: -1px; }\n.photo figcaption { font: 400 var(--text-sm)/1.4 var(--font-outlier); color: var(--color-muted); }\na:hover { text-decoration-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); }\n```"
  },
  {
   "name": "Grid",
   "slug": "grid",
   "genre": "editorial",
   "posture": "full-palette",
   "paper": {
    "band": "light",
    "L": 97.5,
    "hue": 90
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Radio Canada Big"
   },
   "accent": {
    "band": "cool",
    "hue": 266
   },
   "keywords": [
    "identity",
    "brand system",
    "wayfinding",
    "signage",
    "design studio",
    "type specimen",
    "editorial grid",
    "institution",
    "museum",
    "archive",
    "index",
    "directory",
    "systems",
    "modular",
    "swiss",
    "grotesque",
    "manual",
    "programme",
    "poster",
    "collection"
   ],
   "material": "white poster stock, blue-black ink, Radio Canada Big 700 in sentence case over Radio Canada, flat fields of ultramarine and one Swiss red mark, no strokes",
   "photo": "duotone ink paper-2 con=12",
   "pictured": "Poster Sequence, Poster hero",
   "swatches": [
    "oklch(97.5% 0.005 90)",
    "oklch(94.2% 0.006 90)",
    "oklch(19% 0.022 266)",
    "oklch(44% 0.2 266)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Radio+Canada+Big:wght@400;700&family=Radio+Canada:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Hanken Grotesk",
     "spec": "Hanken+Grotesk:wght@400;700"
    },
    {
     "face": "Red Hat Display",
     "spec": "Red+Hat+Display:wght@400;700"
    }
   ],
   "displaySpec": "Radio+Canada+Big:wght@400;700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(97.5% 0.005 90); --color-paper-2: oklch(94.2% 0.006 90); --color-paper-3: oklch(90.5% 0.008 90);\n  --color-ink: oklch(19% 0.022 266); --color-ink-2: oklch(31% 0.02 266); --color-muted: oklch(47% 0.016 266);\n  --color-rule: oklch(87.5% 0.008 90);\n  --color-accent: oklch(44% 0.2 266); --color-accent-ink: oklch(97.5% 0.005 90); --color-focus: oklch(46% 0.2 266);\n  --color-field: oklch(44% 0.2 266); --color-field-ink: oklch(97.5% 0.005 90);\n  --color-mark: oklch(57% 0.215 29); --color-mark-ink: oklch(97.5% 0.005 90);\n  --font-display: \"Radio Canada Big\", ui-sans-serif, system-ui, sans-serif; --font-body: \"Radio Canada\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: var(--font-display);\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --shadow-card: none;\n  --tracking-display: -0.035em; --display-weight: 700;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: var(--color-mark); color: var(--color-mark-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-paper-2); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.12); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-ink); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Grid\n\nSwiss international style as it is practised now: a white sheet, a blue-black ink, one neo-grotesque in two optical cuts, and two flat colours with separate jobs, an ultramarine that floods fields and a Swiss red that marks the one chosen thing. Structure comes from the column system itself: type hung from column lines, fields that start and stop on them, jumps of three or four steps in scale and white held on purpose. No strokes part the sections and nothing is boxed; a page reads as a run of composed sheets. It is not a nostalgic poster pastiche, not a red-and-black template and not a minimal product page.\n\nThree roles and the paper, one job each. **Field**, the ultramarine: the flood a sheet is printed on, full width or from a column line to the bleed. **Mark**, the Swiss red: what is chosen or current (a letter, a year, a hovered link) and at most one red field a page. **Ink**: type on paper and the primary control. Red never sits on the ultramarine, and two fields never touch.\n\n## Type\n\n- **Display:** Radio Canada Big 700, sentence case (a capital first letter and proper nouns, nothing else), `--tracking-display`, line-height 0.9 at poster size, 1.0 at section size. Lines start on a column line, flush left, ragged right; never centred. One weight and one colour a head; a head that crosses from paper onto a field switches to field-ink at the field's edge, as an overprint would, the only change it may carry.\n- **Poster scale:** a poster head sizes with the screen, `clamp(4.5rem, 10.2vw, 10rem)`, tracking -0.045em, held at 1920. Figures and index letters take the display cut and may run larger than any head beside them; a statement takes the display at 400.\n- **Body:** Radio Canada 400 at 17px, line-height 1.5. Labels, field names, captions and nav links are Radio Canada 500 a step smaller, sentence case, untracked, `--color-muted` on paper and field-ink on a field. No mono, no capitals in a label.\n- **Wordmark:** the name in two lines at one size, the first word in the display at 700, the second at 400, leading 0.92; it may hang beside a square of the mark red exactly two lines tall.\n\n## Surfaces\n\n- No strokes: sections part by space, a change of paper or a field, never a rule. The only lines are 1px hairlines between table rows and under an input.\n- Radius 0 and no shadow anywhere; depth is scale and colour. A well is `--color-paper-2` with no border.\n- Fields: a page takes two or three, one of them may be the red; each runs edge to edge or from a column line off the page, and abuts white.\n- Photographs: objective and frontal in even light, of print and its tools (type, presses, sheets, drawers), printing in the blue-black on `--color-paper-2` (the `photo:` duotone), so the frame is a step of tone, never a line. Square, both edges on column lines; never type over a picture.\n- Texture: none. The white is the material.\n\n## Range\n\n- **The overprint sheet:** a head at poster scale hung from column 1 and running across a field that starts on a later column line, its letters turning field-ink where they cross, one real figure set large at the field's foot.\n- **The index as a specimen:** letters, decades or names at display size as a ragged line of buttons, the chosen one in the mark red and repeated at full height beside the line as the figure.\n- **A field that holds a control:** a range, a choice or a set of inputs on the ultramarine or the red, the value set at poster scale in field-ink and changing as it moves; inputs on a field are type at `--text-3xl` over a hairline.\n- **A statement hung asymmetric:** one sentence at statement size from column 3 or 4, the columns to its left white, its key nouns as links.\n\n## Controls\n\n- Primary: a square block of ink with paper text, 52px tall, the same on paper and on either field. Secondary: text with a 1px underline that turns mark red on hover.\n- Inputs: square, no box; a 1px line beneath in `--color-muted` on paper, field-ink at 60% on a field. The focus ring is 2px `--color-focus`, field-ink on the ultramarine and ink on the red.\n- `::selection` is the mark red with paper text. Otherwise red marks only a chosen value, a hover and its one field.\n\n## Motion\n\nState only, `--dur-short` on `--ease-out`: a letter or link turns red, a value at poster scale swaps in place. No scroll reveals, no parallax.\n\n## Voice\n\nExact and plain, sentence case: name the record, the field, the year and the press in the order a catalogue lists them, and leave the adjectives out.\n\n## Do-nots\n\n- Never a rule above a section, a black stroke round a control or a boxed card.\n- Never red on the ultramarine, never two fields touching, never a second blue.\n- Never a lowercase or an all-capitals head.\n- Never a photograph in colour, toned in a field colour, framed, or under type.\n- Never a centred head or a centred block of text.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); line-height: 1; text-align: start; }\n.btn { min-height: 52px; padding-inline: var(--space-lg); border: 0; border-radius: 0; font-weight: 500; transition: background-color var(--dur-short) var(--ease-out); }\n.btn--primary { background: var(--color-ink); color: var(--color-paper); }\n.btn--primary:hover { background: var(--color-ink-2); }\n.btn--secondary { background: none; color: currentColor; text-decoration: underline var(--rule-hair); text-underline-offset: 0.32em; }\n.btn--secondary:hover { color: var(--color-mark); }\n.field { background: var(--color-field); color: var(--color-field-ink); --color-focus: var(--color-field-ink); }\n.field--mark { background: var(--color-mark); color: var(--color-mark-ink); --color-focus: var(--color-ink); }\n.overprint { color: var(--color-field-ink); clip-path: inset(0 0 0 calc(7 * (100% + var(--gap-columns)) / 12 - var(--gap-columns))); }\n.wordmark { display: inline-grid; grid-template-columns: auto auto; column-gap: var(--space-sm); font: var(--display-weight) var(--text-md)/0.92 var(--font-display); }\n.wordmark::before { content: \"\"; grid-row: span 2; aspect-ratio: 1; background: var(--color-mark); }\n::selection { background: var(--color-mark); color: var(--color-mark-ink); }\n```"
  },
  {
   "name": "Halftone",
   "slug": "halftone",
   "genre": "playful",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 96.2,
    "hue": 94
   },
   "display": {
    "class": "slab-serif",
    "face": "Ultra"
   },
   "accent": {
    "band": "warm",
    "hue": 33
   },
   "keywords": [
    "drinks",
    "soda",
    "food brand",
    "print shop",
    "zine",
    "magazine",
    "record label",
    "packaging",
    "campaign",
    "label",
    "bottle",
    "can",
    "screen print",
    "bold",
    "one colour",
    "retail",
    "craft",
    "loud",
    "fruit",
    "snack"
   ],
   "material": "butter-cream stock, brown-black ink, Ultra over Chivo, three-pixel ink rules and square wells, one vermilion printed solid and through a dot screen, photographs in full colour",
   "photo": "natural vib=25 sat=10 con=6",
   "pictured": "Back of the Can, Settled hero",
   "swatches": [
    "oklch(96.2% 0.032 94)",
    "oklch(92.6% 0.046 92)",
    "oklch(23% 0.040 38)",
    "oklch(54.5% 0.215 33)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Ultra:wght@400;500;700&family=Chivo:wght@400;500;700&display=swap",
   "alternates": [
    {
     "face": "Hepta Slab",
     "spec": "Hepta+Slab:wght@400;500;700"
    },
    {
     "face": "Bitter",
     "spec": "Bitter:wght@400;500;700"
    }
   ],
   "displaySpec": "Ultra:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(96.2% 0.032 94); --color-paper-2: oklch(92.6% 0.046 92); --color-paper-3: oklch(87.5% 0.058 90);\n  --color-ink: oklch(23% 0.040 38); --color-ink-2: oklch(33% 0.045 40); --color-muted: oklch(44% 0.048 44);\n  --color-rule: oklch(82% 0.042 82);\n  --color-accent: oklch(54.5% 0.215 33); --color-accent-deep: oklch(46% 0.19 31); --color-accent-ink: oklch(97% 0.022 94); --color-focus: oklch(46% 0.19 31);\n  --color-dot: var(--color-accent); --halftone-size: 12px; --halftone-dot: 3px;\n  --font-display: \"Ultra\", ui-serif, Georgia, serif; --font-body: \"Chivo\", ui-sans-serif, sans-serif;\n  --radius-card: 0; --radius-input: 3px; --radius-pill: 999px; --rule-hair: 1px; --rule-bar: 3px;\n  --shadow-card: none;\n  --tracking-display: 0.005em; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 30%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(1.1) contrast(1.06); }",
   "text": "# Halftone\n\nA loud one-colour print voice: butter-cream stock, brown-black ink, a fat Ultra slab for heads, Chivo for everything else, 3px ink rules and one vermilion that prints solid on controls and as a dot screen on a band or a well. Photographs are the only full colour, close and bright like a label's product shot. It feels screen-printed because there is one ink and its dots fade from solid to nothing, not because anything is drawn. It is not a comic-book pop-art page and not a pastel snack brand.\n\nCommitted: the spot carries the screen, the controls and a field band. Three stocks.\n\n| Stock | Paper and ink | The spot |\n| --- | --- | --- |\n| **Cream and vermilion** (default) | the tokens above | `oklch(54.5% 0.215 33)` |\n| **Lemon on black** | `oklch(19% 0.01 60)` under `oklch(96% 0.02 90)` | yellow `oklch(88% 0.17 95)` with dark ink on it |\n| **Blood orange** | the colour goes into the stock: `oklch(72% 0.17 45)` under plum `oklch(24% 0.06 25)` | the plum ink is also the spot, so the dots print dark |\n\n## Type\n\n- **Display:** Ultra 400, its only weight, roman, sentence case, line-height 1.08 (Ultra's descenders touch the next line any tighter), `--tracking-display`; one colour per head. Ultra's figures are its loudest letters: a number at 200px and over may print solid in the spot, tracked -0.02em, line-height 0.9 when it stands alone on its line.\n- **Body:** Chivo 400, 17px, line-height 1.55, in `--color-ink-2`; Chivo 700 on controls and on the names in a label panel.\n- **Labels, tags, table heads, captions:** Chivo 500 a step smaller, sentence case, untracked; the 3px rules give them authority. No mono.\n\n## Surfaces\n\n- Rules do the work of borders: `--rule-bar` in ink across the top of a section, a table or a list, `--rule-hair` in `--color-rule` between rows.\n- A well is the one boxed surface: `--color-paper-2` inside a `--rule-bar` ink border, square, with nothing boxed inside it. No shadow anywhere.\n- Radii: 3px on buttons and inputs, a full pill on a chip; wells, tags and photographs are square.\n- Bands: `--color-paper-2`, a spot field with cream type knocked out of it, or `--color-ink` with cream text. Two a page at most. `--color-accent-deep` is the spot pressed: hover, the focus ring and any spot type under 24px.\n- Photographs: the product and what goes into it, close and bright (a cut lemon, a knuckle of ginger, bubbles in a glass), hard daylight on a plain light ground. The page's only full colour; square, a 1px ink hairline, a caption beneath naming what is in it. The spot never tints a picture.\n- The screen: a `--halftone-dot` dot on a `--halftone-size` cell in the spot, masked to fade from solid to nothing, on a band or a well; one screened field per section, never under or across type or a photograph.\n\n## Range\n\n- **A figure as a poster:** one real number (the calories, the size, the price) in Ultra at 240px and over, solid spot on the cream, its unit and its one line in Ultra ink at section size beside it.\n- **The label as a panel:** a 3px ink rule over full-width rows, the name in Chivo 700, the value in Ultra at item size, hairlines between, the way a can's back reads; never shrunk into a box.\n- **The order on the spot:** a spot band with a cream knockout head, a stepper and its running total in Ultra, the screen fading in from one edge behind the empty side.\n- **A statement knocked out:** one blunt sentence in Ultra at display size, cream out of the ink or the spot, nothing else on the field but its links.\n\n## Controls\n\n- A spot-filled button in Chivo 700 at 3px beside a plain `--rule-bar` spot underline with no box.\n- Links in ink with a spot underline; inputs at 3px, 1px ink border.\n- The spot sits on controls, the screen, a field band and the focus ring; never on body type.\n\n## Motion\n\nState only, `--dur-short` on `--ease-out`: a button darkens one step. The screen never moves.\n\n## Voice\n\nThe label: the fruit, the calories, the size of the can, the price of the box. Blunt, sweet and specific; never a lifestyle.\n\n## Do-nots\n\n- Never a second ink; one spot does dots, buttons and fields, and a blue link on the cream is a different printer.\n- Never a gradient that is not dots; a fade is a screen from solid to nothing.\n- Never dots under or across type or a photograph.\n- Never a synthesised bold Ultra, a soft shadow or a rounded well.\n- Never spot type smaller than a section head on the cream; it prints weak, so small spot type takes the deep spot.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); line-height: 1.08; }\n.poster { font: 400 clamp(10rem, 22vw, 20rem)/0.9 var(--font-display); letter-spacing: -0.02em; color: var(--color-accent); font-variant-numeric: tabular-nums; }\n.btn { padding: var(--space-md) var(--space-lg); border-radius: var(--radius-input); font: 700 var(--text-sm) var(--font-body); background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--secondary { background: none; color: var(--color-ink); padding: var(--space-md) 0 var(--space-xs); border-radius: 0; border-bottom: var(--rule-bar) solid var(--color-accent); }\n.well { border: var(--rule-bar) solid var(--color-ink); background: var(--color-paper-2); }\n.ruled { border-top: var(--rule-bar) solid var(--color-ink); } .ruled > * { border-bottom: var(--rule-hair) solid var(--color-rule); }\n.photo { outline: var(--rule-hair) solid var(--color-ink); outline-offset: calc(-1 * var(--rule-hair)); }\n.halftone { position: relative; isolation: isolate; }\n.halftone::before { content: \"\"; position: absolute; inset: 0; z-index: -1; pointer-events: none;\n  background: radial-gradient(var(--color-dot) var(--halftone-dot), transparent calc(var(--halftone-dot) + 0.5px)) 0 0 / var(--halftone-size) var(--halftone-size);\n  mask: linear-gradient(110deg, transparent 45%, var(--color-ink) 95%); }\n::selection { background: color-mix(in oklab, var(--color-accent) 30%, transparent); }\n```"
  },
  {
   "name": "Hedgerow",
   "slug": "hedgerow",
   "genre": "editorial",
   "posture": "drenched",
   "paper": {
    "band": "dark",
    "L": 24,
    "hue": 158
   },
   "display": {
    "class": "high-contrast-serif",
    "face": "Prata"
   },
   "accent": {
    "band": "chromatic-green",
    "hue": 118
   },
   "keywords": [
    "distillery",
    "gin",
    "brewery",
    "forager",
    "botanicals",
    "nature reserve",
    "walking",
    "trail",
    "seeds",
    "plants",
    "nursery",
    "hedge",
    "countryside",
    "field guide",
    "provenance",
    "harvest",
    "batch",
    "seasonal",
    "map",
    "miles"
   ],
   "material": "deep leaf-green paper, cream ink, Prata heads over Manrope, low-key photographs in true colour, square flat surfaces with pill controls, one chartreuse signal with a moss strength for cream",
   "photo": "natural sat=-10 con=8 exp=-8",
   "pictured": "Field Guide, Poster hero",
   "swatches": [
    "oklch(24% 0.052 158)",
    "oklch(19.5% 0.045 158)",
    "oklch(93% 0.022 88)",
    "oklch(87% 0.19 118)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Prata:wght@400;500;700&family=Manrope:wght@400;500;700&family=IBM+Plex+Mono:wght@400;500;700&display=swap",
   "alternates": [
    {
     "face": "Yeseva One",
     "spec": "Yeseva+One:wght@400;500;700"
    },
    {
     "face": "Rozha One",
     "spec": "Rozha+One:wght@400;500;700"
    }
   ],
   "displaySpec": "Prata:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(24% 0.052 158); --color-paper-2: oklch(19.5% 0.045 158); --color-paper-3: oklch(29.5% 0.05 158);\n  --color-ink: oklch(93% 0.022 88); --color-ink-2: oklch(81% 0.035 150); --color-muted: oklch(69% 0.045 150);\n  --color-rule: oklch(35% 0.05 158);\n  --color-accent: oklch(87% 0.19 118); --color-accent-2: oklch(92% 0.13 118); --color-accent-deep: oklch(46% 0.12 128); --color-accent-ink: oklch(22% 0.05 158); --color-focus: oklch(92% 0.13 118);\n  --font-display: \"Prata\", Georgia, serif; --font-body: \"Manrope\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"IBM Plex Mono\", ui-monospace, monospace;\n  --radius-card: 0; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: none;\n  --tracking-display: -0.005em; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.9) contrast(1.08) brightness(0.92); }",
   "text": "# Hedgerow\n\nA dark page that reads as green, not night: a deep leaf-green ground, cream ink, Prata's sharp high-contrast names over a quiet Manrope, plants photographed close in shade, and one chartreuse that marks the controls and the few lines the page draws. It feels botanical, exact and fresh, like a field guide opened on a bench. It is not black luxury with a gold accent, and not a rustic kraft-paper page.\n\nOne dial, the colourway. `--color-accent-deep` is the moss strength of the signal: it takes the chartreuse's place on the cream band, where chartreuse vanishes.\n\n| Colourway | Ground | Ink | Accent |\n| --- | --- | --- | --- |\n| `hedge` (default) | oklch(24% 0.052 158) | cream oklch(93% 0.022 88) | chartreuse oklch(87% 0.19 118) |\n| `sloe` | plum oklch(25% 0.06 320) | oklch(94% 0.02 80) | straw oklch(88% 0.15 95) |\n\n## Type\n\n- **Display:** Prata 400, its only weight, `font-synthesis: none`; line-height 1.08, sentence case, roman. Item titles take Prata too, never under 22px, where its hairlines thin out. Figures at statement size are Prata, lining.\n- **Body:** Manrope 400 at 17px, line-height 1.6, in `--color-ink-2`; 500 for labels, 700 only on controls.\n- **Labels, captions, table heads:** Manrope 500 a step smaller, sentence case, untracked, `--color-muted`. A plant's Latin name sits beside its common one in this style, roman. IBM Plex Mono only inside code.\n\n## Surfaces\n\n- 1px rules: `--color-rule` between rows, `--color-muted` where two sections part, a 1.5px chartreuse rule heading the one list that matters most.\n- Square and flat: radius 0 on wells, photographs and inputs; no shadow, no blur, no gradient but a photograph's scrim. Depth is a paper step: a well in `--color-paper-3`, a band in `--color-paper-2`.\n- Bands: a `--color-paper-2` band, and one cream band (`--color-ink` ground, `--color-paper` text, moss line work, hedge-green controls) for the densest section. Two a page at most.\n- Photographs: plants as a forager meets them, close and low-key: one plant at arm's length in shade, a hedge along a lane, the land at first light, the still, a glass on a dark bench. Square, a 1px cream ring at 8%, colour kept true, never toned green. A caption names the plant under the frame; type on a photograph only over a hedge-green scrim at 45 to 70%.\n- Line work only for a chart or a map of real places, 1.2px chartreuse strokes, unfilled. No texture.\n\n## Range\n\n- **Index as a field guide:** Rows with the common name in Prata at `--text-2xl` or larger, the Latin name in the label style, then one line, under the chartreuse rule; the plants carry a section with no picture.\n- **Figures as a bottle label:** the batch, the count, the price, the distance in Prata at `--text-display-s` and up, parted by `--color-rule` verticals on a `--color-paper-2` band; one figure in chartreuse.\n- **Statement in cream:** one Prata sentence at display size on the green, or the cream band holding a working control (a quantity and its running total in Prata) with moss rules.\n- **Table as a still log:** batch, date bottled, count and price as ruled rows, numerals tabular, the current row's rule chartreuse.\n\n## Controls\n\n- The pair: a chartreuse pill in Manrope 700 with `--color-accent-ink` text beside a pill outlined in 1.5px chartreuse. The primary lightens to `--color-accent-2` on hover. On the cream band both turn hedge green.\n- Links are cream with a 1px chartreuse underline; inputs are square, a 1px `--color-muted` border on `--color-paper-2`, the ring in `--color-focus`.\n\n## Motion\n\nStill. State only, over `--dur-short` on `--ease-out`: the primary lightens, an underline thickens, a row's rule turns chartreuse. No growth, no drift, no scroll reveal.\n\n## Voice\n\nA field guide's: the plant and where it grows, then how far and when, only where the prompt knows; never invent a distance or a month. Provenance as a sentence, never a badge.\n\n## Do-nots\n\n- Never a second accent; sold out is muted, not red.\n- Never a black or blue-black ground; the dark is leaf green, or plum on `sloe`.\n- Never a bright, high-key photograph: a berry on white or a sunny meadow reads as a hole in the green.\n- Never chartreuse running text, a chartreuse band, or chartreuse on cream.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 400; line-height: 1.08; font-synthesis: none; }\n.btn { border: 1.5px solid var(--color-accent); border-radius: var(--radius-pill); padding: var(--space-sm) var(--space-lg); font-size: var(--text-sm); font-weight: 700; transition: background-color var(--dur-short) var(--ease-out); }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--primary:hover { background: var(--color-accent-2); border-color: var(--color-accent-2); }\n.btn--secondary { background: transparent; color: var(--color-accent); }\n.band--cream { background: var(--color-ink); color: var(--color-paper); --color-rule: color-mix(in oklab, var(--color-paper) 22%, var(--color-ink)); }\n.band--cream .btn { border-color: var(--color-paper); color: var(--color-paper); }\n.band--cream .btn--primary { background: var(--color-paper); color: var(--color-ink); }\n.band--cream .figure { color: var(--color-accent-deep); }\n.index { border-top: 1.5px solid var(--color-accent); }\n.index > li { border-bottom: var(--rule-hair) solid var(--color-rule); }\n.photo img { outline: var(--rule-hair) solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n.figure { font-family: var(--font-display); font-variant-numeric: lining-nums tabular-nums; }\na { text-decoration-color: var(--color-accent); }\n```"
  },
  {
   "name": "Hum",
   "slug": "hum",
   "genre": "playful",
   "posture": "full-palette",
   "paper": {
    "band": "light",
    "L": 97,
    "hue": 95
   },
   "display": {
    "class": "rounded-sans",
    "face": "Lexend"
   },
   "accent": {
    "band": "chromatic-yellow",
    "hue": 95
   },
   "keywords": [
    "daily",
    "habit",
    "streak",
    "practice",
    "learning",
    "reading",
    "curiosity",
    "mood",
    "energy",
    "friendship",
    "community",
    "kids",
    "family",
    "parents",
    "school",
    "game",
    "puzzle",
    "creative",
    "playful",
    "alive"
   ],
   "material": "grained cream paper pulled toward pear-yellow, torn paper edges with a pale fibre core, card-stock controls that press down, blue-black ink, Lexend throughout, three accents that never blend and a mint for growth",
   "photo": "natural vib=12 exp=4",
   "pictured": "Workbench, Settled hero",
   "swatches": [
    "oklch(97% 0.012 95)",
    "oklch(94.5% 0.018 95)",
    "oklch(20% 0.014 255)",
    "oklch(87% 0.175 96)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Lexend:wght@500;600&family=Geist+Mono:wght@400;500;700&display=swap",
   "alternates": [
    {
     "face": "Inclusive Sans",
     "spec": "Inclusive+Sans:wght@500;600"
    },
    {
     "face": "Nunito",
     "spec": "Nunito:wght@500;600"
    }
   ],
   "displaySpec": "Lexend:wght@500;600",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(97% 0.012 95); --color-paper-2: oklch(94.5% 0.018 95); --color-paper-3: oklch(91% 0.022 95);\n  --color-ink: oklch(20% 0.014 255); --color-ink-2: oklch(29% 0.014 255); --color-muted: oklch(47% 0.014 255);\n  --color-rule: oklch(87% 0.016 95);\n  --color-accent: oklch(87% 0.175 96); --color-accent-deep: oklch(72% 0.16 92); --color-accent-ink: oklch(20% 0.014 255);\n  --color-accent-2: oklch(50% 0.17 250); --color-accent-3: oklch(70% 0.2 22);\n  --color-mint: oklch(82% 0.15 152); --color-mint-deep: oklch(48% 0.12 155); --color-focus: oklch(50% 0.17 250);\n  --color-card: oklch(98.8% 0.007 95); --color-edge: oklch(83% 0.04 88); --color-fringe: oklch(99.2% 0.006 95);\n  --color-kraft: oklch(63% 0.085 62); --color-sand: oklch(77% 0.1 76); --color-sugar: oklch(89% 0.035 236);\n  --color-hill-1: oklch(94.5% 0.03 118); --color-hill-2: oklch(91.5% 0.045 135); --color-leaf: oklch(64% 0.15 150);\n  --font-display: \"Lexend\", ui-rounded, ui-sans-serif, sans-serif; --font-body: var(--font-display);\n  --font-outlier: \"Geist Mono\", ui-monospace, monospace;\n  --radius-card: 24px; --radius-stock: 16px; --radius-input: 14px; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: 0 1px 2px oklch(20% 0.014 255 / 0.06), 0 12px 28px -14px oklch(20% 0.014 255 / 0.22);\n  --shadow-paper: drop-shadow(0 0 0.6px oklch(20% 0.014 255 / 0.32)) drop-shadow(1.5px 2.5px 1.5px oklch(20% 0.014 255 / 0.1)) drop-shadow(6px 14px 16px oklch(20% 0.014 255 / 0.13));\n  --tracking-display: -0.03em; --display-weight: 600;\n  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); --ease-snap: cubic-bezier(0.22, 1, 0.36, 1);\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(1.06) brightness(1.04); }",
   "text": "# Hum\n\nCut paper made by hand, cheerful without turning childish: cream paper with a visible grain and fibre, sheets torn along their edges so a pale core shows, card stock you can press, all lit from the top left. Lexend runs from head to label (its single-storey a and g read like an early reader's page) in a blue-black ink. Three accents never blend: pear for the action, blue for links, coral for one loud moment; mint is growth. Not a pastel nursery template, not a rainbow page, not clip-art.\n\n## Type\n\n- **Display:** Lexend 600, `--tracking-display`, line-height 1.02 to 1.05, sentence case. Figures at `--text-display` or larger, their unit at `--text-title`.\n- **Body:** Lexend 500 at 17 to 19px, line-height 1.5; emphasis is a pear highlighter band behind the words, never inside a head. Two weights, 500 and 600.\n- **Labels, captions, units:** Lexend 500 a step smaller, sentence case, `--color-muted`. Geist Mono only inside code.\n\n## Surfaces\n\n- The paper is generated, never a picture: two `feTurbulence` data URIs, a fine fractal grain (`--grain`) and a long turbulence fibre (`--fibre`), under every paper, card and accent fill.\n- Torn edges: a band, a nav bar, a photograph or a sheet ends in a `clip-path` polygon from seeded value noise, its fibre twin (`--color-fringe`) standing a pixel proud beneath. Grounds may layer: far hills in `--color-hill-*`, soil in `--color-leaf`, a kraft strip, a blue sugar-paper mat.\n- Light comes from the top left: stacked `--shadow-paper` drop shadows fall down and right on every cut sheet; a card may lift one corner in a page curl.\n- Round everywhere: 24px surfaces (28 to 32px for children), 16px card stock, no square corner.\n- Bands: paper-2, a torn ink sheet with paper text, or one pear field. Two a page at most.\n- Photographs: bright daylight at a child's height, never a face to camera; torn on one edge, one or two a page.\n\n## Range\n\n- **The product as card stock:** the app's own moment built large, words as card-stock tiles on a torn kraft strip, each pressed one popping into its accent.\n- **Growth set in type:** a bed of plants made of Lexend glyphs (stems of l, bracket leaves, letter heads) on torn soil, filling as the prompt's numbers say, shown in states a row of pills switches.\n- **Figures on the pear field:** three or four of the prompt's numbers at display size in ink on one pear sheet, each unit beneath in 500.\n- **A choice as card-stock pills:** a working control on the prompt's facts, the result a sentence with its key value in a pear highlighter band.\n\n## Controls\n\n- Card stock: 54px controls at `--radius-stock`, grain and fibre on the fill, an inset highlight on top and a solid 5px edge below (`--color-accent-deep` on the pear primary, `--color-edge` on the secondary card); hover raises the edge to 7px, active presses it to 1px. The spring runs on the primary only.\n- Each accent owns a job: pear the primary and the one pear field; blue links and the focus ring; coral one loud fill; mint growth. A chosen pill is ink with paper type. One die-cut sticker may carry the offer.\n- Inputs: 14px radius, 52px tall, a 1px `--color-muted` border, the blue focus ring.\n\n## Motion\n\nSpring posture declared: `--ease-spring` on the primary control only; everything else on `--ease-snap`, never `scale()`. A word pops in its accent and its plant grows; a timer may tear off a scrap of paper as it runs, paused off screen. Reduced motion or no script: the end state.\n\n## Voice\n\nWarm, smart, casual, direct, written to the grown-up beside the child. Sentence case, verbs over nouns, honest numbers only.\n\n## Do-nots\n\n- Never a serif, never pure white paper, never a square corner.\n- Never a clean vector edge on a cut sheet or a shadow that falls up or left.\n- Never a gradient between two accents and never a rainbow ground.\n- Never emoji, stock icons or a drawn character; type, paper and the product carry it.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); }\n.btn { --edge: 5px; border: 0; border-radius: var(--radius-stock); min-height: 54px; padding: 0 var(--space-lg); font-weight: 600; background: var(--grain), var(--fibre), var(--color-card); box-shadow: inset 0 0 0 1px var(--color-rule), 0 var(--edge) 0 0 var(--color-edge); transition: translate var(--dur-micro) var(--ease-snap), box-shadow var(--dur-micro) var(--ease-snap); }\n.btn--primary { background: var(--grain), var(--fibre), var(--color-accent); color: var(--color-accent-ink); box-shadow: 0 var(--edge) 0 0 var(--color-accent-deep), 2px calc(var(--edge) + 4px) 10px -3px color-mix(in oklab, var(--color-ink) 32%, transparent); transition-timing-function: var(--ease-spring); }\n.btn:hover { --edge: 7px; translate: 0 -2px; } .btn:active { --edge: 1px; translate: 0 4px; }\n.sheet { position: absolute; filter: var(--shadow-paper); } .sheet > i { position: absolute; inset: 0; background: var(--grain), var(--fibre), var(--sheet-c, var(--color-paper-3)); }\nmark { background: color-mix(in oklab, var(--color-accent) 55%, transparent); color: inherit; box-decoration-break: clone; }\na { color: var(--color-accent-2); }\n```"
  },
  {
   "name": "Ink",
   "slug": "ink",
   "genre": "editorial",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 99.5,
    "hue": 100
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Epilogue"
   },
   "accent": {
    "band": "chromatic-teal",
    "hue": 190
   },
   "keywords": [
    "library",
    "lending",
    "community",
    "civic",
    "notice board",
    "catalogue",
    "rota",
    "volunteer",
    "non-profit",
    "neighbourhood",
    "borrow",
    "tools",
    "repair",
    "membership",
    "events",
    "local",
    "competent",
    "monochrome"
   ],
   "material": "white paper, a black with no hue, Epilogue 700 over Epilogue 400, hairline rules and state pills, one teal that means in",
   "photo": "muted",
   "pictured": "Catalogue, Settled hero",
   "swatches": [
    "oklch(99.5% 0.003 100)",
    "oklch(97% 0.004 100)",
    "oklch(16% 0 0)",
    "oklch(50% 0.095 188)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Epilogue:wght@400;600;700&family=IBM+Plex+Mono:wght@400&display=swap",
   "alternates": [
    {
     "face": "Familjen Grotesk",
     "spec": "Familjen+Grotesk:wght@400;600;700"
    },
    {
     "face": "Chivo",
     "spec": "Chivo:wght@400;600;700"
    }
   ],
   "displaySpec": "Epilogue:wght@400;600;700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(99.5% 0.003 100); --color-paper-2: oklch(97% 0.004 100); --color-paper-3: oklch(94% 0.006 100);\n  --color-ink: oklch(16% 0 0); --color-ink-2: oklch(28% 0 0); --color-muted: oklch(44% 0 0);\n  --color-rule: oklch(89% 0.004 100); --color-rule-2: oklch(93.5% 0.003 100);\n  --color-accent: oklch(50% 0.095 188); --color-accent-ink: oklch(99.5% 0.003 100); --color-accent-soft: oklch(93% 0.05 190); --color-accent-soft-ink: oklch(27% 0.045 190);\n  --color-focus: oklch(50% 0.095 188);\n  --font-display: \"Epilogue\", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);\n  --font-outlier: \"IBM Plex Mono\", ui-monospace, monospace;\n  --radius-card: 12px; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: 0 20px 40px oklch(20% 0 0 / 0.16);\n  --tracking-display: -0.04em; --display-weight: 700;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: var(--color-accent-soft); color: var(--color-accent-soft-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.65) contrast(0.97); }",
   "text": "# Ink\n\nA notice printed in plain black: white paper, a black with no hue, Epilogue at 700 for the head and 400 for everything you read, hairline rules, and one teal that means in or open. Its photographs show the things on the shelves, in daylight with the colour turned down. It feels competent, local and kind, the way a well-run community desk does. It is not a cold corporate monochrome and not a warm cream editorial page.\n\nTwo colourways.\n\n| Colourway | Ground and teal |\n| --- | --- |\n| `paper` (default) | the block above: white, hueless black, teal at 50% |\n| `board` | notice-board yellow `oklch(93% 0.10 95)` with rules at `oklch(84% 0.10 92)`, ink `oklch(20% 0.02 80)`, teal deepened to `oklch(46% 0.078 190)`; wells and tags turn white |\n\n## Type\n\n- **Display:** Epilogue 700, `--tracking-display`, line-height 1.0 at hero size and 1.05 below, sentence case, roman; a figure (a count, a price, an hour) takes the same setting, a step larger than the head beside it.\n- **Body:** Epilogue 400 at 16 to 17px, line-height 1.55, in `--color-ink-2` (muted greys tire on white); the name in a row, links and tags at 600.\n- **Labels, captions, table heads, meta:** Epilogue 400 a step smaller, sentence case, untracked; never mono.\n- **Outlier:** IBM Plex Mono only inside code and on figures that compare in a column (loan counts, a card number, times on a rota). Large figures and prices are Epilogue 700 in ink; the teal marks only what is in or open.\n\n## Surfaces\n\n- Rules: a list or a table opens on a 1px `--color-ink` rule and continues on `--color-rule` hairlines between its rows; `--color-rule-2` parts quieter rows.\n- Radius 12px on wells and photographs, 10px on controls and inputs, pills on tags.\n- Flat paper: a well is `--color-paper-2` with a 1px `--color-rule` edge; `--shadow-card` sits only under something that floats over the page (a menu, a dialog), never under a surface at rest.\n- Bands: a `--color-paper-2` band or an ink band with paper text. Two a page at most; never a teal field.\n- Photographs: the things and the street that shares them, in plain daylight at arm's length: a pegboard of tools, a ladder against a wall, a neighbour carrying something home, seen from behind; no face to the lens, no brand mark to the camera. The colour is turned down (the `photo:` muted) so the teal stays the one colour that means anything; 12px radius, a 1px `--color-rule` hairline, no shadow. A thing's name and its state tag sit under its picture, never on it.\n- No texture.\n\n## Range\n\n- **The shelf as a ruled list:** every thing a row under the ink rule, its name at 600, one line on what it is, its state pill at the row's end, a filter field that narrows the rows as you type.\n- **Steps as a notice:** how it works as three or four numbered stages across the columns, each numeral in Epilogue 700 at display size over a hairline, the stage that means in carrying the pale teal pill.\n- **A timetable of opening days:** the next dates as rows, the hours in each, the next one inked; the dates come from the clock, never typed in.\n- **Figures in plain black:** a count, a fee and the hours set large in Epilogue 700 on a `--color-paper-2` well, the one that means open in teal.\n\n## Controls\n\n- The pair: an ink-filled button with paper text beside a 1px `--color-rule` bordered button on `--color-paper-2`, both at 10px radius in Epilogue 600.\n- Tags carry state and nothing else: in is pale teal (`--color-accent-soft`) with `--color-accent-soft-ink`, out is outlined in the rule colour, on is ink-filled.\n- Teal means in or open: a tag, a large figure, a link's hover, the focus ring. Links are ink at 600, underlined, teal on hover.\n\n## Motion\n\nNothing moves but state: a filter applies as you type, a tag changes state on click, an underline turns teal over `--dur-micro`. No marquee, no reveal, no counter.\n\n## Voice\n\nThe desk volunteer's: what is in, when it is back, who is on Saturday. Short, kind, exact, never institutional.\n\n## Do-nots\n\n- Never a second colour: teal means in, and out is an outline, never red.\n- Never a warm black. The ink has no hue.\n- Never a teal field or teal running text; teal is a state, not a surface.\n- Never a resting shadow; the paper stays flat.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); line-height: 1.02; }\n.btn { border: var(--rule-hair) solid var(--color-rule); border-radius: 10px; padding: var(--space-sm) var(--space-md); font-weight: 600; background: var(--color-paper-2); color: var(--color-ink); }\n.btn--primary { background: var(--color-ink); border-color: var(--color-ink); color: var(--color-paper); }\n.tag { display: inline-flex; padding: var(--space-2xs) var(--space-sm); border-radius: var(--radius-pill); font-size: var(--text-xs); font-weight: 600; background: var(--color-paper-3); }\n.tag--in { background: var(--color-accent-soft); color: var(--color-accent-soft-ink); }\n.tag--out { background: transparent; box-shadow: inset 0 0 0 var(--rule-hair) var(--color-rule); color: var(--color-muted); }\n.tag--on { background: var(--color-ink); color: var(--color-paper); }\n.ruled { border-top: var(--rule-hair) solid var(--color-ink); } .ruled > * { border-bottom: var(--rule-hair) solid var(--color-rule); }\n.well { background: var(--color-paper-2); border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-card); }\n.photo { border-radius: var(--radius-card); outline: var(--rule-hair) solid var(--color-rule); outline-offset: -1px; }\na { font-weight: 600; } a:hover { text-decoration-color: var(--color-accent); }\n::selection { background: var(--color-accent-soft); color: var(--color-accent-soft-ink); }\n```"
  },
  {
   "name": "Kiln",
   "slug": "kiln",
   "genre": "atmospheric",
   "posture": "full-palette",
   "paper": {
    "band": "dark",
    "L": 13,
    "hue": 40
   },
   "display": {
    "class": "high-contrast-serif",
    "face": "Libre Bodoni"
   },
   "accent": {
    "band": "warm",
    "hue": 45
   },
   "keywords": [
    "kiln",
    "ceramics",
    "pottery",
    "firing",
    "glaze",
    "heat",
    "temperature",
    "ceramics studio",
    "craft",
    "sensor",
    "monitor",
    "hardware",
    "iot",
    "warmth",
    "dark",
    "glow",
    "schedule",
    "workshop"
   ],
   "material": "near-black ground, cream ink, Libre Bodoni over Geist, smoked wells, photographs lit by the work, a heat ramp that marks temperature, one ember signal",
   "photo": "warm sepia=50 sat=-12 con=8 exp=-6",
   "pictured": "Workbench, Stage hero",
   "swatches": [
    "oklch(13% 0.012 40)",
    "oklch(17.5% 0.016 40)",
    "oklch(94% 0.02 80)",
    "oklch(70% 0.2 45)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Libre+Bodoni:wght@500&family=Geist:wght@400;500&family=Geist+Mono:wght@400;500;700&display=swap",
   "alternates": [
    {
     "face": "Besley",
     "spec": "Besley:wght@500"
    },
    {
     "face": "Gloock",
     "spec": "Gloock"
    }
   ],
   "displaySpec": "Libre+Bodoni:wght@500",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(13% 0.012 40); --color-paper-2: oklch(17.5% 0.016 40); --color-paper-3: oklch(22% 0.018 40);\n  --color-ink: oklch(94% 0.02 80); --color-ink-2: oklch(84% 0.025 70); --color-muted: oklch(72% 0.03 60);\n  --color-rule: oklch(96% 0.01 80 / 0.12);\n  --color-accent: oklch(70% 0.2 45); --color-accent-ink: oklch(14% 0.02 40); --color-focus: oklch(76% 0.19 56);\n  --heat-0: oklch(12% 0.012 40); --heat-1: oklch(22% 0.07 22); --heat-2: oklch(40% 0.16 27); --heat-3: oklch(60% 0.21 36);\n  --heat-4: oklch(76% 0.19 56); --heat-5: oklch(89% 0.14 78); --heat-6: oklch(98% 0.04 95);\n  --font-display: \"Libre Bodoni\", \"Iowan Old Style\", Georgia, serif; --font-body: \"Geist\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"Geist Mono\", ui-monospace, monospace;\n  --radius-card: 28px; --radius-well: 16px; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: 0 50px 90px -30px oklch(8% 0.01 40 / 0.5);\n  --tracking-display: -0.02em; --display-weight: 500;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 35%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: sepia(0.5) saturate(0.88) contrast(1.08) brightness(0.94); }",
   "text": "# Kiln\n\nA dark workshop with the kiln door open a crack: a near-black ground, cream ink, Libre Bodoni's cut high-contrast serif over a plain Geist, and heat only where something is hot. The photographs carry the fire; a ramp from ash through oxblood, ember and amber to white heat colours a temperature as it climbs. Warm in one place, cold everywhere else. It is not a dark luxury page with an orange button, and not a glowing gradient poster.\n\nThree colourways.\n\n| Colourway | Ground, ink, accent |\n| --- | --- |\n| `ember` (default) | the block above |\n| `bisque` | ground `oklch(96.5% 0.014 80)`, ink `oklch(20% 0.02 40)`, accent `oklch(54% 0.17 62)` with the ground as its text; the ramp starts at `oklch(90% 0.035 75)`; wells turn bone |\n| `reduction` | ground `oklch(21% 0.06 22)`, ink `oklch(95% 0.02 85)`, accent `oklch(84% 0.12 62)`; the ramp begins at the ground |\n\n## Type\n\n- **Display:** Libre Bodoni 500, `--tracking-display`, line-height 1.04, sentence case, roman, one colour per head; a statement set in it may run to `--text-display` at line-height 1.0.\n- **Figures:** a temperature, a firing time or the price that carries the story is Libre Bodoni 500, lining and tabular, at -0.03em, its unit (°C, h, £) in the same face; a lone figure may run twice the hero head.\n- **Body:** Geist 400 and 500 at 16 to 18px, line-height 1.55.\n- **Labels, captions, axis ticks, table heads:** Geist 500 a step smaller, sentence case, untracked, in `--color-muted`. Geist Mono only inside code.\n\n## Surfaces\n\n- 1px `--color-rule` between rows, on a well's edge and on a chart's grid; no rule brighter than that.\n- Radius 28px on photographs and built screens, scaled down with the viewport; `--radius-well` on wells and inputs; pills on controls.\n- Wells are smoked: `--color-paper-2` a clear step above the ground, a 1px rule edge, no shadow, never blurred, never nested. `--shadow-card`, a deep low drop, only under a built screen standing on the ground or a photograph, never with a ring.\n- Heat marks temperature and nothing else: the ramp colours a firing curve in steps, each band of degrees its own colour, oxblood low to white heat at the peak, and a range track (three stops). It never fills a box, a band, a slot or the ground, and no text sits on it.\n- Bands: a `--color-paper-2` band, two a page at most.\n- Photographs: the work, close and in low light: a kiln at temperature, a loaded kiln, glaze, pots on a shelf, hands in clay, lit by the kiln, a bench lamp or a window, shadows falling into the ground. A 28px frame with a 1px inset ring of cream at 8%; type on one sits only on its dark side, over a paper scrim at 40 to 65%.\n\n## Range\n\n- A firing schedule as rows: each segment's rate and target in Libre Bodoni figures, keyed by a short bar of the ramp step its target reaches.\n- A reading or a warning set as a statement: Libre Bodoni at `--text-display` across ten columns, cream on the ground, the hour and the kiln beside it in Geist; nothing else on the screen.\n- A log as a full-width table: date, firing and cone in Geist, the peak in Libre Bodoni keyed to its ramp step, a sparkline of the whole curve per row in `--color-ink-2`.\n- A price or a temperature as one figure on a smoked band, the action beside it.\n\n## Controls\n\n- The pair: an ember pill (`--color-accent` with `--color-accent-ink` text, Geist 500), 50px tall, beside a ghost pill with a 1px inset `--color-rule` ring and cream text.\n- Inputs are smoked wells at 16px radius; a range input runs a 2px track filled along the ramp under a 28px ember thumb.\n- Ember is only ever a fill: the primary, a thumb, the live point on a curve, the focus ring in `--color-focus`. Every letter stays cream.\n\n## Motion\n\nSlow and thermal: colour changes run `--dur-long` on `--ease-out`, controls answer over `--dur-short`. Nothing pulses, flickers or glows on hover.\n\n## Voice\n\nCalm and physical, in a potter's words: the cone, the degrees, the hour, the load. Name the firing, never the feeling.\n\n## Do-nots\n\n- Never the ramp as a fill: no heat gradient behind text, on the ground, in a slot or across a band.\n- Never orange type; the ember is a fill, and every letter stays cream.\n- Never a brown or warm-lit ground; it stays near-black so the heat has somewhere to rise from.\n- Never a bright, flat-lit photograph or a pot on white seamless.\n- Never a third hue beside the ramp.\n- Never a photograph on every screen: the fire lives in the curve and the figures too.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); line-height: 1.04; }\n.btn { display: inline-flex; align-items: center; min-height: 50px; padding: 0 var(--space-lg); border-radius: var(--radius-pill); font-weight: 500; transition: background-color var(--dur-short) var(--ease-out); }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--ghost { background: transparent; color: var(--color-ink); box-shadow: inset 0 0 0 var(--rule-hair) var(--color-rule); }\n.well { background: var(--color-paper-2); border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-well); }\n.figure { font-family: var(--font-display); font-weight: var(--display-weight); letter-spacing: -0.03em; font-variant-numeric: lining-nums tabular-nums; }\n.photo { border-radius: min(2vw, var(--radius-card)); outline: var(--rule-hair) solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n.scrim { background: linear-gradient(to top, color-mix(in oklab, var(--color-paper) 65%, transparent), transparent 55%); }\n.range-track { background: linear-gradient(to right, var(--heat-2), var(--heat-4), var(--heat-6)); }\n::selection { background: color-mix(in oklab, var(--color-accent) 35%, transparent); }\n```"
  },
  {
   "name": "Loom",
   "slug": "loom",
   "genre": "editorial",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 95,
    "hue": 85
   },
   "display": {
    "class": "roman-serif",
    "face": "Libre Caslon Display"
   },
   "accent": {
    "band": "cool",
    "hue": 266
   },
   "keywords": [
    "weaving",
    "textile",
    "linen",
    "wool",
    "weaving studio",
    "cloth",
    "craft",
    "atelier",
    "handmade",
    "natural",
    "indigo",
    "fabric",
    "by the metre",
    "workshop",
    "maker",
    "slow",
    "commission",
    "interiors",
    "samples"
   ],
   "material": "ecru paper with sand steps, warm near-black ink, Libre Caslon Display heads and prices over Hanken Grotesk, thin rules and one ink rule, cloth photographed close in window light, one deep indigo",
   "photo": "natural sat=-12 con=-4",
   "pictured": "Narrative Workflow, Poster hero",
   "swatches": [
    "oklch(95.5% 0.014 85)",
    "oklch(92% 0.022 84)",
    "oklch(21% 0.012 60)",
    "oklch(34% 0.115 267)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Libre+Caslon+Display:wght@400;500;700&family=Hanken+Grotesk:wght@400;500&family=DM+Mono:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Piazzolla",
     "spec": "Piazzolla:wght@400;500;700"
    },
    {
     "face": "Lora",
     "spec": "Lora:wght@400;500;700"
    }
   ],
   "displaySpec": "Libre+Caslon+Display:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(95.5% 0.014 85); --color-paper-2: oklch(92% 0.022 84); --color-paper-3: oklch(85% 0.032 80);\n  --color-ink: oklch(21% 0.012 60); --color-ink-2: oklch(31% 0.012 60); --color-muted: oklch(46% 0.014 62);\n  --color-rule: oklch(83% 0.022 84); --color-rule-ink: oklch(21% 0.012 60);\n  --color-accent: oklch(34% 0.115 267); --color-accent-2: oklch(43% 0.125 267); --color-accent-ink: oklch(95.5% 0.014 85); --color-focus: oklch(43% 0.15 267);\n  --font-display: \"Libre Caslon Display\", \"Libre Caslon Text\", ui-serif, Georgia, serif; --font-body: \"Hanken Grotesk\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"DM Mono\", ui-monospace, monospace;\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-ink: 2px;\n  --shadow-card: none;\n  --tracking-display: -0.01em; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.88) contrast(0.96); }",
   "text": "# Loom\n\nA weaving studio speaking quietly: ecru paper, Caslon cut for display with a book's calm over a plain Hanken Grotesk, thin rules, and one deep indigo, the colour of dyed yarn, that arrives as a band or a button and never as a wash. The cloth is photographed close in window light; nothing is drawn to stand in for it. It reads crafted because the page is ruled like a pattern book. It is not a cream-and-terracotta craft page and not a linen photograph behind everything.\n\nThree colourways.\n\n| Colourway | Paper, ink, indigo |\n| --- | --- |\n| `ecru` (default) | the block above |\n| `indigo` | paper `oklch(34% 0.10 266)`, ink ecru `oklch(95% 0.015 85)`, rule `oklch(50% 0.09 266)`; the button turns ecru with indigo text |\n| `oat` | paper `oklch(88% 0.04 80)`, ink `oklch(15% 0.01 60)`, rules in the ink at 1px, indigo `oklch(38% 0.10 266)` kept to a rule and a button |\n\n## Type\n\n- **Display:** Libre Caslon Display 400 for the h1, every h2 and any price or figure at 40px or more, `--tracking-display`, line-height 1.04 (1.0 on a hero head of two lines), sentence case, roman. The face has one weight and no italic; never synthesise either, and never set it under 32px, where its hairlines break up.\n- **Item titles (h3):** Hanken Grotesk 500 at `--text-title`, line-height 1.25, the ink.\n- **Body:** Hanken Grotesk 400 and 500 at 16 to 18px, line-height 1.5; the lead in `--color-muted`.\n- **Labels, captions, tags, table heads:** Hanken Grotesk 500 a step smaller, sentence case, untracked, in `--color-muted`. DM Mono only for figures that compare in a row (widths in centimetres, grams per metre, metres on the beam) and for code.\n\n## Surfaces\n\n- 1px rules: `--color-rule` between rows; a `--rule-ink` line in the ink above a list's first row, under a table's head and under the nav; no borders on wells.\n- Square everywhere: radius 0 on wells, photographs, inputs and controls.\n- Flat: depth is a paper step, `--color-paper-2` as a band or well and sand (`--color-paper-3`) as a deeper well; nothing casts a shadow.\n- Bands: a `--color-paper-2` band, or one indigo band (`--color-accent` ground, `--color-accent-ink` text). Two a page at most.\n- Photographs: the cloth and the loom, close and in side light from a window: the weave filling the frame, warp on the beam, a folded length, yarn on cones; the studio wide once. Colour kept true and softened a little (the `photo:` line). Square, an inset outline of ink at 8%, no shadow; captions beneath in the label style carry a fact (the fibre, the price a metre); type sits on a photograph only over an ink scrim at its calmest edge.\n- No texture: the photographs carry the weave.\n\n## Range\n\n- **The specification as ruled rows:** fibre, width, weight, lead time and price as a pattern-book sheet, the label on the left in Hanken, the value in Caslon at title size and up, the price row set largest; an ink rule above the first row.\n- **The price as a figure:** the price a metre in Caslon at display size beside the sum worked out in rows (metres, rate, total), on a sand well or on the indigo band where the order is placed.\n- **Time as a ruled scale:** a lead time drawn as weeks on a hairline scale in DM Mono, the span the cloth is on the loom as a sand bar and the window it lands in as an indigo line; a chart of the prompt's own weeks, never a drawn thread.\n- **A comparison in two columns:** linen beside wool, parted by one ink rule, rows aligned.\n\n## Controls\n\n- The pair: an indigo-filled square button in Hanken Grotesk 500 with ecru text beside a text link with a 2px bottom border in the text colour. On indigo the button turns ecru with indigo text.\n- Links lift their 2px underline into `--color-accent` on hover; inputs are square with a 1px `--color-rule` border and the indigo focus ring, ecru on the indigo band.\n- Indigo is a fill or a line: the primary, one band, an underline on hover, the focus ring.\n\n## Motion\n\nNothing moves except state: an underline turns indigo and the primary lightens to `--color-accent-2`, over `--dur-short` on `--ease-out`, once.\n\n## Voice\n\nThe weaver speaking plainly at the loom: the fibre, the metre, the weeks, the room the cloth is for. Prices and times said once, nothing sold hard.\n\n## Do-nots\n\n- Never indigo as a page wash or a tint on the ecru colourway; it is a band, a line or a fill.\n- Never a mono label voice; widths and weights earn the mono, the captions do not.\n- Never a ruler, a warp or a thread pattern drawn on the page; the cloth is photographed and the metre priced in type.\n- Never a warm accent (rust, clay, terracotta) next to the ecru; sand is a paper, not an accent.\n- Never a radius, a shadow or a soft card; Loom is rules, squares and paper steps.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 400; line-height: 1.04; font-synthesis: none; }\n.num { font-family: var(--font-outlier); font-variant-numeric: tabular-nums; }\n.btn { display: inline-flex; align-items: center; padding: var(--space-md) var(--space-lg); font: 500 var(--text-sm)/1 var(--font-body); background: var(--color-accent); color: var(--color-accent-ink); transition: background-color var(--dur-short) var(--ease-out); }\n.btn:hover { background: var(--color-accent-2); }\n.link { font-weight: 500; padding-block: var(--space-2xs); border-bottom: 2px solid currentColor; text-decoration: none; transition: border-color var(--dur-short) var(--ease-out); }\n.link:hover { border-color: var(--color-accent); }\n.photo img { outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n.photo figcaption { margin-top: var(--space-sm); font: 500 var(--text-sm)/1.4 var(--font-body); color: var(--color-muted); }\n.band--indigo { background: var(--color-accent); color: var(--color-accent-ink); }\n.band--indigo .btn { background: var(--color-paper); color: var(--color-accent); }\n.band--indigo :focus-visible { outline-color: var(--color-accent-ink); }\n```"
  },
  {
   "name": "Lumen",
   "slug": "lumen",
   "genre": "atmospheric",
   "posture": "restrained",
   "paper": {
    "band": "dark",
    "L": 12.5,
    "hue": 290
   },
   "display": {
    "class": "roman-serif",
    "face": "Gloock"
   },
   "accent": {
    "band": "warm",
    "hue": 62
   },
   "keywords": [
    "inference",
    "model",
    "llm",
    "ai tool",
    "agent",
    "voice",
    "synthesis",
    "api",
    "gpu",
    "serverless",
    "runtime",
    "tokens",
    "latency",
    "open models",
    "developer",
    "research lab",
    "ml platform",
    "dev tools",
    "premium"
   ],
   "material": "violet-black ground, near-white ink, lowercase Gloock heads a step large over Geist and Geist Mono, hairline wells, a faint blueprint grid, one molten brass signal and one rose verb",
   "photo": "duotone paper ink-2",
   "pictured": "Map / Diagram, Settled hero",
   "swatches": [
    "oklch(12.5% 0.027 290)",
    "oklch(16% 0.03 290)",
    "oklch(96% 0.01 300)",
    "oklch(80% 0.15 62)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Gloock:wght@400;500;700&family=Geist:wght@400;500&family=Geist+Mono:wght@400&display=swap",
   "alternates": [
    {
     "face": "Literata",
     "spec": "Literata:wght@400;500;700"
    },
    {
     "face": "Source Serif 4",
     "spec": "Source+Serif+4:wght@400;500;700"
    }
   ],
   "displaySpec": "Gloock:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(12.5% 0.027 290); --color-paper-2: oklch(16% 0.03 290); --color-paper-3: oklch(20% 0.032 290);\n  --color-ink: oklch(96% 0.01 300); --color-ink-2: oklch(85% 0.017 298); --color-muted: oklch(69% 0.026 295);\n  --color-rule: oklch(27% 0.034 290); --color-rule-2: oklch(36% 0.04 292); --rule-blueprint: oklch(96% 0.01 300 / 0.05);\n  --color-accent: oklch(80% 0.15 62); --color-accent-2: oklch(72% 0.15 12); --color-accent-ink: oklch(14% 0.028 290);\n  --color-live: oklch(80% 0.13 155); --color-focus: oklch(80% 0.15 62);\n  --font-display: \"Gloock\", ui-serif, Georgia, serif; --font-body: \"Geist\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"Geist Mono\", ui-monospace, monospace;\n  --radius-card: 10px; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: 0 28px 64px -30px oklch(4% 0.02 290 / 0.8);\n  --tracking-display: -0.015em; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-ink-2); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.08); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-paper); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Lumen\n\nA night console with a literary voice: a violet-black ground, near-white ink, Gloock set all in lowercase and a step large over Geist, hairline wells and one molten brass signal. Cool dark, warm light: the warmth is rationed to the brass and one rose verb, so the page reads engineered and quietly lit at once. The product is the picture. It is not a neon dark mode, an orb on black, a glowing object, a purple poster or a serif magazine.\n\nA second drop, `day`: bone `oklch(97% 0.008 290)` under `oklch(18% 0.02 290)`, an indigo `oklch(46% 0.24 268)` signal with bone text, the verb in `oklch(56% 0.16 18)`.\n\n## Type\n\n- **Display:** Gloock 400, roman, all lowercase, `--tracking-display`, line-height 0.95 to 1.02. The face is narrow and light, so it sets one step large: section heads at `--text-display-s`, the hero head at its cap and beyond. Lowercase is the register for heads, nav, controls and labels; prose keeps sentence case so a model name survives.\n- **Body:** Geist 400 and 500, `tabular-nums` wherever a figure appears.\n- **Labels, captions, table heads:** Geist 400 a step smaller, lowercase, untracked, `--color-muted`.\n- **Readouts and code:** Geist Mono 400 at 13px, lowercase, untracked: a measured value with its unit, a status, a model id, code. The mono is the machine speaking, never a label voice.\n- **The verb:** the one accented word on the page, in the hero head only, always a verb, in `--color-accent-2` with a 1px underline that draws in.\n\n## Surfaces\n\n- Hairlines contain: 1px `--color-rule` on wells, rows and inputs, `--color-rule-2` on a control's edge; 10px radius on surfaces, pills on controls and tags.\n- Depth is a lightness step from paper to paper-3; a surface that must lift trades its hairline for `--shadow-card` in the ground's own dark. Never a glow, a halo or a coloured shadow.\n- Bands: `--color-paper-2`, two a page at most; no accent field, and a night page never takes a bone band.\n- Photographs: one at most, a 21:9 band of the machines the work runs on (an aisle of racks, cabling, a lit rack face), printed in the ground's violet, 10px radius and a 1px rule, a caption naming the hardware beneath; no head on it.\n- Texture: the blueprint grid, 1px `--rule-blueprint` lines on a 48px pitch, inside one well or band and never under running text. No glass, no blur, no generated object standing in for the product.\n\n## Range\n\n- **A path as a diagram:** a real system drawn in hairline nodes and connectors: the slow path in muted mono, the product's path ruled in brass, each node a step the request really takes.\n- **The product's own surface:** a request beside its response in one well split by a hairline, lowercase tabs, the status beneath as Geist Mono readouts; or a console screen at full size with its live state in `--color-live`.\n- **A chart in a well:** over the blueprint grid, the variable in `--color-ink-2` at half strength, the one thing the product holds fixed as a brass line, the axis in mono.\n- **A figure or a rate card:** one measured value in Gloock at display size with its unit in mono, or rates as hairline rows of tabular figures under a lowercase head.\n\n## Controls\n\n- The control pair: a solid brass pill with `--color-accent-ink` text beside a hairline pill in `--color-rule-2`, both lowercase, 44 to 48px.\n- Links take a brass underline on hover; inputs sit on `--color-paper` inside a band, 1px `--color-rule-2`, 10px radius, the brass focus ring.\n- The brass stays under 5% of a screen: the primary fill, the focus ring, a link's hover, one line or readout. The rose belongs to the verb; `--color-live` to a live state only.\n\n## Motion\n\nOne reveal: the verb's underline draws in once over `--dur-long`. Otherwise state only: a hairline pill takes `--color-paper-2` on hover, a streamed answer types once. No ambient loop, no breathing light, no stagger.\n\n## Voice\n\nEngineered, plain, specific: the model, the state, the unit, the price. Lowercase heads read like a note in a lab book, never cute. No exclamation marks.\n\n## Do-nots\n\n- Never a drawn or generated light: no orb, lamp, ring, halo or glowing object behind or beside a head.\n- Never let the violet climb: a violet field or a violet-to-blue gradient is the generated look.\n- Never colour a noun, never a second accented word; one verb, in the hero.\n- Never sentence-case heads, and never a head at the plain section size; this face reads thin there.\n- Never a warm ground or a third warm colour; the brass and the rose verb carry all the warmth.\n\n## Build hint\n\n```css\nbody { font-variant-numeric: tabular-nums; }\nh1, h2, h3, nav, label, th, figcaption, .btn { text-transform: lowercase; }\nh1, h2, h3 { font-weight: 400; } h2 { font-size: var(--text-display-s); line-height: 0.98; }\n.verb { display: inline-block; color: var(--color-accent-2); }\n.verb::after { content: \"\"; display: block; height: var(--rule-hair); background: currentColor; transform-origin: left; animation: draw var(--dur-long) var(--ease-out) both; }\n@keyframes draw { from { transform: scaleX(0); } }\n.btn { border-radius: var(--radius-pill); padding: var(--space-sm) var(--space-lg); font-weight: 500; }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--secondary { box-shadow: inset 0 0 0 var(--rule-hair) var(--color-rule-2); color: var(--color-ink); }\n.btn--secondary:hover { background: var(--color-paper-2); }\n.well { background: var(--color-paper-2); border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-card); }\n.blueprint { background-image: linear-gradient(var(--rule-blueprint) 1px, transparent 1px), linear-gradient(90deg, var(--rule-blueprint) 1px, transparent 1px); background-size: 48px 48px; }\n.readout { font: 400 0.8125rem/1.5 var(--font-outlier); color: var(--color-ink-2); }\n```"
  },
  {
   "name": "Manifesto",
   "slug": "manifesto",
   "genre": "editorial",
   "posture": "committed",
   "paper": {
    "band": "dark",
    "L": 13,
    "hue": 60
   },
   "display": {
    "class": "display-condensed",
    "face": "Anton"
   },
   "accent": {
    "band": "warm",
    "hue": 28
   },
   "keywords": [
    "manifesto",
    "statement",
    "declaration",
    "principles",
    "beliefs",
    "mission",
    "movement",
    "protest",
    "cause",
    "campaign",
    "petition",
    "activism",
    "advocacy",
    "rights",
    "values",
    "take a stand",
    "bold launch",
    "defiant",
    "punk",
    "record label"
   ],
   "material": "warm near-black ground, warm off-white ink, Anton capitals at poster size leaded tight over a quiet Public Sans body, hairlines, a heavy ink bar and square edges, one fighting red",
   "photo": "duotone paper ink con=24",
   "pictured": "Manifesto, Ledge hero",
   "swatches": [
    "oklch(13% 0.01 60)",
    "oklch(17% 0.011 60)",
    "oklch(95% 0.014 85)",
    "oklch(56% 0.228 28)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Anton:wght@400;500;700&family=Public+Sans:wght@400;500;600&display=swap",
   "alternates": [
    {
     "face": "Antonio",
     "spec": "Antonio:wght@400;500;700"
    },
    {
     "face": "Sofia Sans Extra Condensed",
     "spec": "Sofia+Sans+Extra+Condensed:wght@400;500;700"
    }
   ],
   "displaySpec": "Anton:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(13% 0.01 60); --color-paper-2: oklch(17% 0.011 60); --color-paper-3: oklch(22% 0.012 60);\n  --color-ink: oklch(95% 0.014 85); --color-ink-2: oklch(84% 0.012 80); --color-muted: oklch(64% 0.016 65);\n  --color-rule: oklch(31% 0.014 60);\n  --color-accent: oklch(56% 0.228 28); --color-accent-deep: oklch(49% 0.2 28); --color-accent-text: oklch(64% 0.22 28); --color-accent-ink: oklch(98.5% 0.004 90);\n  --color-focus: oklch(64% 0.22 28);\n  --font-display: \"Anton\", \"Impact\", sans-serif; --font-body: \"Public Sans\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: var(--font-body);\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 4px; --shadow-card: none;\n  --tracking-display: 0.004em; --display-weight: 400; --lh-tight: 0.9; --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: var(--color-accent); color: var(--color-accent-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-ink); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.24); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-paper); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Manifesto\n\nA declaration printed on a dark sheet: a warm near-black ground, warm off-white ink, Anton capitals set as big as the width allows and leaded tight, a small plain Public Sans body, hairlines, one heavy ink bar, square edges and one fighting red. The force is the contrast between poster-size caps and quiet body text, and red spent sparingly; photographs print in the off-white ink, hard and close, like a pasted-up flyer. Nothing is decorated. It is not a protest-poster pastiche of stickers and torn paper, and not a dark product page with a red button.\n\n## Type\n\n- **Display:** Anton 400, one weight, uppercase only, `--tracking-display`. Condensed caps take a step up: a Ledge or Corridor hero head sets at the theme's own `--text-display`, a statement as large as its longest line allows across the twelve columns, other heads one step over the shared scale. A head whose lines each sit in their own element and never wrap (`white-space: nowrap`, sized in `cqi`) leads at `--lh-tight`; any head that can wrap leads at 1.02 (55a).\n- **The red word:** one word on the whole page, inside the hero head, in `--color-accent-text`. Every other head is one colour.\n- **Body:** Public Sans 400 and 600, plain, in `--color-ink-2`; a lead at 21px is the loudest it gets.\n- **Labels, captions, table heads, meta, dates:** Public Sans 500 a step smaller, sentence case, untracked, `--color-muted`. No mono.\n\n## Surfaces\n\n- Hairlines divide: `--rule-hair` in `--color-rule` between rows and under heads like a broadsheet; one `--rule-bar` in ink under the nav or over a record; a red rule once a page at most.\n- Radius 0 and no shadow anywhere: no boxed cards, no lift. A well is a `--color-paper-2` field under a hairline.\n- Bands: `--color-paper-2`, or the page's one red-inverted surface, a red field with `--color-accent-ink` type; two a page at most.\n- Photographs: close and hard-lit, the thing the page argues for (a board, a tool, hands at a repair), sharp, no faces, cropped tight so the edges fall to dark. They print in the off-white ink (the `photo:` duotone), square, in a 1px `--color-rule` ring, full-bleed or not at all. A head crosses one only over its darkest third, on a `--color-paper` plate; red never touches a picture.\n- Everything warm-tinted (hue 60 to 90), never neutral grey; no texture, no ornament.\n\n## Range\n\n- **The record:** demands, principles or clauses as full-width rows under hairlines, each numeral in Anton at section size in the muted ink, the clause in Anton at title size, its one plain line beside it.\n- **The poster line:** one date, figure or slogan in Anton across all twelve columns, as big as the line allows, with Steps or a short line beneath; the size is the argument.\n- **A stacked creed:** three short lines of Anton locked at `--lh-tight`, each its own nowrap line, flush left on the sheet with nothing else beside it.\n- **The pledge:** a sentence in Anton with the name blank set inside it, on the one red field, the email and its button beneath.\n\n## Controls\n\n- Square, ruler-drawn controls: a flat red block with `--color-accent-ink` text (`--color-accent-deep` on hover) beside a hairline block in `--color-ink-2` that inverts to red on hover. On the red field the primary turns to the ground with ink text.\n- Links are ink with a 1px underline that turns `--color-accent-text` on hover; inputs are square, hairline-bordered, on `--color-paper-2`.\n- Outside the red field, red stays under 5% of a screen: the red word, the primary control, the focus ring, one red rule.\n\n## Motion\n\nOne clip reveal: the hero head wipes upward once (`clip-path: inset()`, never a soft fade) over `--dur-long` on `--ease-out`. Nothing else moves; no bounce, no parallax, no red pulsing.\n\n## Voice\n\nImperative, short, declarative: fighting words, verbs over adjectives, the demand in the reader's own nouns. No hedging; state it and stand behind it.\n\n## Do-nots\n\n- Never a second accent; red is the only colour.\n- Never a red flood beyond the one inverted surface; red is a signal, not a background.\n- Never a light ground; the sheet stays dark.\n- Never ornament: no fleurons, stickers, torn edges, hard-offset shadows, or a photograph in colour or toned red.\n- Never a serif, lowercase or title-case display, and never a timid head: if Anton sits under 64px at 1440 it has stopped shouting.\n\n## Build hint\n\n```css\nbody { color: var(--color-ink-2); }\nh1, h2, h3 { font-weight: 400; text-transform: uppercase; line-height: 1.02; color: var(--color-ink); }\n.display { line-height: var(--lh-tight); container-type: inline-size; }\n.display > span { display: block; white-space: nowrap; }\n.display .hot { color: var(--color-accent-text); }\n.bar { border-bottom: var(--rule-bar) solid var(--color-ink); }\n.btn { border: var(--rule-hair) solid transparent; background: none; border-radius: 0; padding: var(--space-sm) var(--space-lg); font-weight: 600; }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--primary:hover { background: var(--color-accent-deep); }\n.btn--secondary { border-color: var(--color-ink-2); color: var(--color-ink); }\n.btn--secondary:hover { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }\n.band--red { background: var(--color-accent); color: var(--color-accent-ink); }\n.reveal { animation: wipe var(--dur-long) var(--ease-out) both; }\n@keyframes wipe { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0); } }\n::selection { background: var(--color-accent); color: var(--color-accent-ink); }\n```"
  },
  {
   "name": "Midnight",
   "slug": "midnight",
   "genre": "atmospheric",
   "posture": "committed",
   "paper": {
    "band": "dark",
    "L": 14,
    "hue": 264
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Mona Sans"
   },
   "accent": {
    "band": "cool",
    "hue": 230
   },
   "keywords": [
    "render",
    "3d",
    "animation",
    "vfx",
    "film",
    "video",
    "frames",
    "pipeline",
    "generative",
    "ai tool",
    "model playground",
    "dark mode",
    "nocturnal",
    "late-night",
    "after-hours",
    "overnight",
    "moody",
    "cinematic",
    "cerebral",
    "calm",
    "technical",
    "midnight"
   ],
   "material": "midnight-blue ground to every edge, cool white ink, Mona Sans expanded at 300 over its normal width, square-cut surfaces in lightness steps, photographs as moonlight, one azure signal",
   "photo": "duotone paper ink-2",
   "pictured": "Narrative Workflow, Settled hero",
   "swatches": [
    "oklch(14% 0.048 264)",
    "oklch(18.5% 0.052 264)",
    "oklch(95% 0.016 250)",
    "oklch(80% 0.11 230)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Mona+Sans:wght@300;400;500&display=swap",
   "alternates": [
    {
     "face": "Albert Sans",
     "spec": "Albert+Sans:wght@300;400;500"
    },
    {
     "face": "Reddit Sans",
     "spec": "Reddit+Sans:wght@300;400;500"
    }
   ],
   "displaySpec": "Mona+Sans:wght@300;400;500",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(14% 0.048 264); --color-paper-2: oklch(18.5% 0.052 264); --color-paper-3: oklch(23% 0.055 264);\n  --color-ink: oklch(95% 0.016 250); --color-ink-2: oklch(88% 0.05 245); --color-muted: oklch(73% 0.04 256);\n  --color-rule: oklch(29% 0.058 264); --color-rule-2: oklch(40% 0.06 262);\n  --color-accent: oklch(80% 0.11 230); --color-accent-2: oklch(58% 0.1 236); --color-accent-ink: oklch(16% 0.05 264); --color-focus: oklch(84% 0.12 228);\n  --font-display: \"Mona Sans\", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display); --font-outlier: var(--font-display);\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px;\n  --shadow-card: 0 24px 48px -24px oklch(6% 0.04 264 / 0.7);\n  --tracking-display: -0.015em; --display-weight: 300; --display-stretch: 125%;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-ink-2); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.08); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-paper); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Midnight\n\nA cold, calm night instrument whose blue is the ground itself: deep midnight blue to every edge, cool white ink, Mona Sans at an expanded 300 for the heads like titles on a film, the same family at its normal width for reading, surfaces cut square in steps of lighter blue, one azure signal. Photographs arrive as moonlight, shadows in the ground's blue and highlights in the ink. It is not a neon dark mode, not frosted glass, and not a black page with a blue button.\n\n## Type\n\n- **Display:** Mona Sans 300 at the expanded width on `h1` and `h2`, `--tracking-display`, line-height 1.04, sentence case, roman. The wide light cut is the voice; a long head steps down to `--text-display-s` rather than closing up. Item titles take 500 at the normal width.\n- **Figures that are the point:** the display cut at 300, tabular, from `--text-display` up to twice it, tracking -0.03em, the unit beside it at the normal width 400 in `--color-ink-2`.\n- **Body:** Mona Sans 400 at the normal width, line-height 1.6. One family at two widths: the cold comes from the ground and the ink, never from a second face.\n- **Labels, table heads, meta, status:** 500 a step smaller, sentence case, untracked, `--color-muted`. Tabular figures wherever numbers compare; no mono anywhere.\n\n## Surfaces\n\n- Depth is a step of lightness from paper to paper-2 to paper-3, cut square at radius 0 like a frame; a lifted surface takes `--shadow-card` in the ground's own dark. No outline around a surface; a 1px `--color-rule` parts rows in a table or a list and nothing else.\n- Bands: `--color-paper-2` or `--color-paper-3`, two a page at most; never an azure field and never a light band.\n- Photographs: low-key light after dark, architecture at night, a lit stairwell, a long corridor; one subject held still, cropped wide or tall. The duotone runs from paper to ink-2, so a daylight picture turns to a pale sheet: pick night. Square frames, a 1px inset outline of ink at 8%, a label-style caption giving the hour or the frame.\n- No texture, no glass, no blur, no bloom.\n\n## Range\n\n- **A figure as the statement:** one real number in the display cut at up to twice `--text-display`, alone on the ground with its unit and one line; the wide light cut makes a price read like a title card.\n- **The product from another angle:** a detail of the interface cropped large on a paper-2 well (a job sheet, a meter, a contact sheet), stepped in lightness, never framed in a drawn window.\n- **Steps or a night log:** an `<ol>` of stages or hours, each head in the expanded cut, figures tabular, the current one in ink and the rest in muted; the meter (a 2px `--color-rule-2` track, an `--color-accent-2` or azure fill) is the only line that moves.\n- **Rows and forms on the ground:** hairline rows with expanded titles on the left and the normal width on the right; a calculator on a paper-2 band whose answer is a display-cut figure.\n\n## Controls\n\n- The pair: a solid azure rectangle with `--color-accent-ink` text beside a secondary outlined in `--color-rule-2`, both square, 500. A segmented choice is the same square, filled ink when chosen.\n- Links take an azure underline on hover; inputs sit on the paper with a 1px `--color-muted` edge, square.\n- The azure stays under 5%: the one primary control, a link's hover, one meter value or one figure. Never a field, a gradient or a second light.\n\n## Motion\n\nOne settle: the hero's text fades from 0.6 to 1 over `--dur-long` on `--ease-out`, once, from a visible default. Hover steps a surface one lightness up. A value changes when its source does; nothing slides, loops or follows the cursor.\n\n## Voice\n\nCool and spare, the night shift's register: the hour, the count, the cost. Short declaratives; a number always carries its unit or its time. Never hype.\n\n## Do-nots\n\n- Never a warm accent; the light here is cold.\n- Never a heavy display weight or a head at the normal width; the expanded 300 is the face.\n- Never a lamp: no radial glow, no halo, no lit edge on a card.\n- Never a rounded corner or a light section; dark and square end to end.\n- Never a photograph in its own colours beside the duotone, and never a daylight scene.\n\n## Build hint\n\n```css\nh1, h2 { font-weight: var(--display-weight); font-stretch: var(--display-stretch); line-height: 1.04; }\nh3 { font-weight: 500; }\n.fig { font-weight: var(--display-weight); font-stretch: var(--display-stretch); letter-spacing: -0.03em; line-height: 0.9; font-variant-numeric: tabular-nums; }\n.well { background: var(--color-paper-2); border-radius: var(--radius-card); }\n.well--raised { background: var(--color-paper-3); box-shadow: var(--shadow-card); }\n.btn { border: var(--rule-hair) solid transparent; background: none; border-radius: var(--radius-pill); padding: var(--space-sm) var(--space-lg); font-weight: 500; color: var(--color-ink); transition: background-color var(--dur-short) var(--ease-out); }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--secondary { border-color: var(--color-rule-2); }\n.btn--secondary:hover { background: var(--color-paper-2); }\n.meter { height: 2px; background: var(--color-rule-2); } .meter > span { display: block; height: 100%; background: var(--color-accent); }\na:hover { text-decoration-color: var(--color-accent); }\n.settle { animation: settle var(--dur-long) var(--ease-out) both; }\n@keyframes settle { from { opacity: 0.6; } }\n```"
  },
  {
   "name": "Newsprint",
   "slug": "newsprint",
   "genre": "editorial",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 94,
    "hue": 92
   },
   "display": {
    "class": "slab-serif",
    "face": "Zilla Slab"
   },
   "accent": {
    "band": "warm",
    "hue": 32
   },
   "keywords": [
    "newspaper",
    "broadsheet",
    "journalism",
    "publication",
    "magazine",
    "newsletter",
    "local news",
    "op-ed",
    "opinion",
    "essay",
    "longform",
    "column",
    "reportage",
    "press",
    "gazette",
    "review",
    "dispatch",
    "literary"
   ],
   "material": "pale newsprint stock, warm black ink, Zilla Slab heads over a Spectral body with Libre Franklin agate for listed figures, justified columns under hairline column rules, a double rule, one dried-brick signal",
   "photo": "mono",
   "pictured": "Broadsheet Front, Stage hero",
   "swatches": [
    "oklch(94% 0.011 92)",
    "oklch(90.5% 0.015 88)",
    "oklch(17% 0.012 60)",
    "oklch(44% 0.13 32)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Zilla+Slab:wght@700&family=Spectral:ital,wght@0,400;0,500;1,400;1,500&family=Libre+Franklin:wght@500&display=swap",
   "alternates": [
    {
     "face": "Bitter",
     "spec": "Bitter:wght@700"
    },
    {
     "face": "Domine",
     "spec": "Domine:wght@700"
    }
   ],
   "displaySpec": "Zilla+Slab:wght@700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(94% 0.011 92); --color-paper-2: oklch(90.5% 0.015 88); --color-paper-3: oklch(87% 0.017 86);\n  --color-ink: oklch(17% 0.012 60); --color-ink-2: oklch(27% 0.012 58); --color-muted: oklch(46% 0.014 60);\n  --color-rule: oklch(68% 0.016 75); --color-rule-2: oklch(34% 0.012 60);\n  --color-accent: oklch(44% 0.13 32); --color-accent-ink: oklch(95% 0.012 90); --color-focus: oklch(48% 0.17 32);\n  --font-display: \"Zilla Slab\", ui-serif, Georgia, serif; --font-body: \"Spectral\", ui-serif, Georgia, serif;\n  --font-outlier: \"Libre Franklin\", ui-sans-serif, sans-serif;\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px;\n  --shadow-card: none;\n  --tracking-display: -0.02em; --display-weight: 700;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 20%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: grayscale(1) contrast(1.18); }",
   "text": "# Newsprint\n\nA broadsheet in a browser: pale newsprint stock, warm black ink, a blunt Zilla Slab head over a calm Spectral book serif, hairlines and column rules for ordinary breaks, a double rule for the major ones, and a dried-brick signal that never fills anything. Photographs run in black and white with a caption, as a paper prints them. It reads reported and edited, not decorated. It is not a magazine of rounded cards, not a sans-serif blog, and not the cream editorial template with a terracotta button.\n\n## Type\n\n- **Display:** Zilla Slab 700, `--tracking-display`, line-height 1.05, sentence case, roman, for heads, decks and the masthead. Bracketed serifs at nearly stem weight: hold the one weight and let the shared scale make the hierarchy.\n- **Body:** Spectral 400 and 500 at 1.0625rem, line-height 1.55. The blunt slab over the calm book serif is the voice; Spectral italic is emphasis in running text only.\n- **Bylines, datelines, captions, table heads, meta:** Spectral 500 a step smaller, sentence case, untracked, `--color-muted`.\n- **Agate, Libre Franklin 500:** the paper's listings face, only for figures in a ruled list or table (times, prices, counts, results), tabular and right-aligned, the size of the text beside it. Never a label, a head or running text. Three weights a page: 400, 500, 700.\n- **Columns:** running text of more than one paragraph may set in two or three justified columns with `hyphens: auto` and a hairline column rule, each 28 to 40ch.\n- **Drop cap:** may open one long passage, a Zilla Slab initial about three lines tall in ink or brick, once a page at most.\n\n## Surfaces\n\n- Hairlines in `--color-rule` carry ordinary breaks, and text set in columns takes a hairline column rule; the double rule, two 1px lines in `--color-rule-2` 2px apart, is the heaviest divider the theme owns and marks the major breaks.\n- Rules, never boxes: radius 0 and no shadow anywhere. A well is a `--color-paper-2` field ruled top and bottom, never a bordered card.\n- Bands: `--color-paper-2`, or one `--color-ink` band with paper type; two a page at most, never a brick field.\n- Photographs: black-and-white documentary, the place and its people at a working distance or from behind, in available light, the tones running from paper white to ink; the lead picture wide, the rest cropped to the story. Square, a 1px `--color-rule` border, no shadow. Every picture takes a one-line caption beneath it in the byline voice, a fact; type never sits on a photograph.\n- Texture, if any: the faintest fibre grain on one band, off by default and never under running text.\n\n## Range\n\n- **Front page in columns:** one head at `--text-display-s` across the full measure over three justified columns of Spectral, a drop cap, a dateline in the byline voice; a 1px column rule between, a double rule above.\n- **Listings as agate:** a week, a programme or a price list as ruled rows, the day or item in Zilla Slab at title size, the line in Spectral, the figure in Franklin agate at the right edge.\n- **Figures as a box score:** the publication's own numbers in Zilla Slab at display size between two double rules, each over one Spectral line, parted by column rules.\n- **The ink band:** a notice reversed in paper on `--color-ink` (a price, a call to subscribe) with its form; the brick becomes a hairline on it, never a fill.\n\n## Controls\n\n- The control pair: an ink-filled rectangle with paper type beside one ruled top and bottom in ink, both square, set in Zilla Slab 700 a step smaller.\n- Links in brick with a 1px brick underline that thickens on hover; inputs are square with a 1px `--color-rule-2` border on `--color-paper-2`.\n- The brick stays under 5%: links, the focus ring, a short tick on a rule; never a fill.\n\n## Motion\n\nState only: a link's underline thickens on hover. No reveal, no counter, nothing that types or scrolls itself.\n\n## Voice\n\nSpecific and declarative, with a dry editorial wit: name the place, the day and the fact, and write heads a sub-editor would pass, in sentence case and full stops.\n\n## Do-nots\n\n- Never a sans-serif body or a sans label voice; Spectral does all the small work.\n- Never a cool or bright accent; dried brick is furniture, not a shout.\n- Never boxed cards, shadows or rounded corners; rules carry the structure.\n- Never Zilla Slab under 700 or in italic; one blunt roman weight.\n- Never a colour, toned or tinted photograph, and never one without its caption.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); }\n.rule--double { box-sizing: content-box; height: 2px; border: 0; border-block: var(--rule-hair) solid var(--color-rule-2); }\n.cols { columns: 3 18rem; column-gap: var(--space-xl); column-rule: var(--rule-hair) solid var(--color-rule); text-align: justify; hyphens: auto; }\n.agate { font: 500 1em/1 var(--font-outlier); font-variant-numeric: tabular-nums; }\n.dropcap::first-letter { float: left; font: 700 3.4em/0.8 var(--font-display); padding-right: 0.06em; }\n.btn { border: 0; background: none; border-radius: 0; padding: var(--space-md) var(--space-lg); font: 700 0.9375rem/1 var(--font-display); }\n.btn--primary { background: var(--color-ink); color: var(--color-paper); }\n.btn--secondary { border-block: var(--rule-hair) solid var(--color-ink); color: var(--color-ink); }\n.well { background: var(--color-paper-2); border-block: var(--rule-hair) solid var(--color-rule); }\nfigure img { border: var(--rule-hair) solid var(--color-rule); }\nfigcaption { font: 500 var(--text-sm)/1.4 var(--font-body); color: var(--color-muted); padding-top: var(--space-xs); }\na { color: var(--color-accent); text-decoration-color: var(--color-accent); text-underline-offset: 0.16em; }\na:hover { text-decoration-thickness: 2px; }\n::selection { background: color-mix(in oklab, var(--color-accent) 20%, transparent); }\n```"
  },
  {
   "name": "Overprint",
   "slug": "overprint",
   "genre": "playful",
   "posture": "full-palette",
   "paper": {
    "band": "light",
    "L": 91.5,
    "hue": 92
   },
   "display": {
    "class": "grotesk-heavy",
    "face": "Anybody"
   },
   "accent": {
    "band": "cool",
    "hue": 212
   },
   "keywords": [
    "venue",
    "gigs",
    "live music",
    "festival",
    "music",
    "label",
    "print studio",
    "bar",
    "club",
    "poster",
    "tickets",
    "events",
    "nightlife",
    "two-colour",
    "screenprint",
    "punk",
    "zine",
    "loud",
    "listings",
    "door"
   ],
   "material": "grey newsprint stock, near-black ink, wide heavy Anybody capitals over Archivo, flat square fills, a teal pass and an orange pass that print moss where they cross, photographs pulled through one pass",
   "photo": "mono con=30",
   "pictured": "Marquee Hero, Poster hero",
   "swatches": [
    "oklch(91.5% 0.014 92)",
    "oklch(87.5% 0.018 90)",
    "oklch(17% 0.008 60)",
    "oklch(65% 0.12 212)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Anybody:wght@900&family=Archivo:wght@400;600&family=Archivo+Narrow:wght@600&display=swap",
   "alternates": [
    {
     "face": "Archivo Black",
     "spec": "Archivo+Black"
    },
    {
     "face": "Syne",
     "spec": "Syne"
    }
   ],
   "displaySpec": "Anybody:wght@900",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(91.5% 0.014 92); --color-paper-2: oklch(87.5% 0.018 90); --color-paper-3: oklch(83% 0.021 88);\n  --color-ink: oklch(17% 0.008 60); --color-ink-2: oklch(29% 0.01 60); --color-muted: oklch(42% 0.012 70);\n  --color-rule: oklch(78% 0.02 85);\n  --color-accent: oklch(65% 0.12 212); --color-accent-ink: oklch(17% 0.008 60); --color-focus: oklch(44% 0.1 220);\n  --color-accent-2: oklch(71% 0.19 50); --color-accent-2-ink: oklch(17% 0.008 60);\n  --color-mix: oklch(35.5% 0.121 142);\n  --blend: multiply; --texture-opacity: 0.06;\n  --font-display: \"Anybody\", ui-sans-serif, sans-serif; --font-body: \"Archivo\", ui-sans-serif, sans-serif;\n  --font-outlier: \"Archivo Narrow\", ui-sans-serif, sans-serif;\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 4px;\n  --shadow-card: none;\n  --tracking-display: -0.01em; --display-weight: 900; --display-stretch: 140%;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent-2) 40%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: grayscale(1) contrast(1.3); }",
   "text": "# Overprint\n\nA two-colour screenprint on cheap stock: grey newsprint, near-black ink, wide heavy Anybody capitals over a plain Archivo body, and two transparent flat inks, teal and orange, that print a deep moss where they cross. Photographs print hard through one pass, as a bill prints them. All in register, flat and square: the noise is scale and two inks, never effects. It is not a retro poster pastiche, a misregistered print or a neon flyer.\n\nBoth passes are fills under ink type, never type, and the moss is what the multiply prints where they cross, never painted. Two stocks: newsprint, the tokens above; or black stock, `oklch(20% 0.01 280)` under `oklch(95% 0.01 90)`, the blend flipped to screen so the overlap goes pale, passes in yellow `oklch(88% 0.17 95)` and aqua `oklch(78% 0.13 200)`, focus in the aqua.\n\n## Type\n\n- **Display:** Anybody 900, set wide (`--display-stretch`, 130 to 150%), uppercase, line-height 1.0 to 1.02, `--tracking-display`. Figures, times and prices take it at 150% with `tabular-nums`.\n- **Body:** Archivo 400 and 600, 16 to 17px, line-height 1.5, in ink.\n- **Small print:** Archivo Narrow 600 a step smaller, sentence case, untracked, for days, hours and table heads: the label face. Captions are Archivo. No mono.\n\n## Surfaces\n\n- Two passes: everything coloured is pass 1 or pass 2, a flat fill at `mix-blend-mode: var(--blend)`, so where the two cross the stock prints `--color-mix`; type never sits on the moss.\n- Rules: the 4px ink `--rule-bar` across the top of a list, a table, a figure row or the nav; `--rule-hair` in `--color-rule` between rows.\n- Radius 0, no shadow, no gradient but a photograph's scrim: depth by overprint, never a lift.\n- Bands: `--color-paper-2`, the ink with paper type, or one pass field with ink type; two a page.\n- Photographs: the night, close or from behind, in the light it was played under (a crowd under one wash, hands on a fretboard, the bar at doors); never posed, never a face to the lens. Grey and hard, multiplied onto one pass field so lights print teal or orange and shadows ink; square, full-bleed or to a column edge, no frame. Type sits beside a picture, or knocks out to the stock over its darkest part on an ink scrim.\n- Texture: grain at `--texture-opacity` on a band, a pass field or a photograph, never under running text.\n\n## Range\n\n- **Figures as a bill:** the prompt's own times, capacity or price set at poster scale in wide Anybody, each figure on its own pass field; two fields cross by a column so the overlap prints moss, and no letter stands in it.\n- **The listing as a ruled table:** under the 4px bar, heads in Archivo Narrow, the act in wide capitals at title size, nights and prices in tabular figures; an on-sale cell takes pass 1, a sold-out cell pass 2.\n- **Steps as numbered bills:** a process as three or four cells under the bar, each numeral wide and heavy, each cell flooded in one pass, alternating.\n- **A band of ink:** the black field with stock type and grain, holding one statement in wide capitals or a form with a pass-1 control.\n\n## Controls\n\n- The control pair: a pass-1 fill with `--color-accent-ink` type in Archivo Narrow 600 capitals, untracked (67 allows it under an uppercase display), beside a 2px inset ink outline (paper on the ink).\n- Pass 1 takes the primary and an open state; pass 2 the closed state (sold out). Links are ink with a 2px pass-1 underline that turns ink on hover; inputs square in the 2px inset ink outline.\n\n## Motion\n\nThe press does not tween: hover pulls the primary through the other pass (teal to orange) at once, press darkens it by an ink step, and nothing reveals, floats or loops.\n\n## Voice\n\nThe bill on the wall: who plays, which night, doors, the price, and whether it has sold out.\n\n## Do-nots\n\n- Never a third ink; the moss is printed by the overlap, never mixed into a fill, a control or a letter.\n- Never out of register or set apart: no echo, no offset copy, no recoloured word, no ghosted second head.\n- Never a photograph in colour, or one printed through both passes.\n- Never shapes drawn to show the overprint off; the passes print surfaces the page already has.\n- Never lowercase or narrow display; the heavy grotesk is shouted and wide.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 900; font-stretch: var(--display-stretch); text-transform: uppercase; line-height: 1.02; }\n.btn { border: 0; border-radius: 0; padding: var(--space-md) var(--space-lg); font: 600 var(--text-sm) var(--font-outlier); text-transform: uppercase; }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); } .btn--primary:hover { background: var(--color-accent-2); }\n.btn--secondary { box-shadow: inset 0 0 0 2px var(--color-ink); color: var(--color-ink); }\n.pass-1 { background: var(--color-accent); color: var(--color-accent-ink); mix-blend-mode: var(--blend); }\n.pass-2 { background: var(--color-accent-2); color: var(--color-accent-2-ink); mix-blend-mode: var(--blend); }\n.pass-1 > img, .pass-2 > img { filter: grayscale(1) contrast(1.3); mix-blend-mode: var(--blend); }\n.figure { font: 900 var(--text-display)/1 var(--font-display); font-stretch: 150%; font-variant-numeric: tabular-nums; }\n.grain { position: relative; isolation: isolate; }\n.grain::after { content: \"\"; position: absolute; inset: 0; pointer-events: none; opacity: var(--texture-opacity); background: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 9 -4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\") 0 0 / 200px; }\n::selection { background: color-mix(in oklab, var(--color-accent-2) 40%, transparent); }\n```"
  },
  {
   "name": "Paste-up",
   "slug": "pasteup",
   "genre": "playful",
   "posture": "committed",
   "paper": {
    "band": "mid",
    "L": 73,
    "hue": 70
   },
   "display": {
    "class": "display-condensed",
    "face": "League Gothic"
   },
   "accent": {
    "band": "chromatic-yellow",
    "hue": 112
   },
   "keywords": [
    "zine",
    "fair",
    "market",
    "festival",
    "print fair",
    "book fair",
    "exhibitors",
    "punk",
    "diy",
    "collective",
    "gig",
    "poster",
    "workshop",
    "night market",
    "flea",
    "indie",
    "community",
    "launch",
    "loud",
    "photocopy",
    "flyer"
   ],
   "material": "kraft board, a fibre wash, near-black toner, League Gothic capitals over a Newsreader galley, white copy paper on paper lifts, hard ink offsets, one sheet of fluorescent yellow",
   "photo": "mono con=45",
   "pictured": "Bento Grid, Stage hero",
   "swatches": [
    "oklch(73% 0.068 70)",
    "oklch(66% 0.072 68)",
    "oklch(17% 0.01 60)",
    "oklch(93% 0.2 112)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=League+Gothic:wght@400;500;700&family=Newsreader:ital,wght@0,400;0,500;1,400;1,500&display=swap",
   "alternates": [
    {
     "face": "Six Caps",
     "spec": "Six+Caps:wght@400;500;700"
    },
    {
     "face": "Saira Condensed",
     "spec": "Saira+Condensed:wght@400;500;700"
    }
   ],
   "displaySpec": "League+Gothic:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(73% 0.068 70); --color-paper-2: oklch(66% 0.072 68); --color-paper-3: oklch(97% 0.008 90);\n  --color-ink: oklch(17% 0.01 60); --color-ink-2: oklch(24% 0.014 60); --color-muted: oklch(28% 0.026 62);\n  --color-rule: oklch(50% 0.055 68); --color-rule-2: oklch(84% 0.012 85);\n  --color-accent: oklch(93% 0.2 112); --color-accent-ink: oklch(17% 0.01 60); --color-focus: oklch(17% 0.01 60);\n  --font-display: \"League Gothic\", Impact, sans-serif; --font-body: \"Newsreader\", Georgia, serif;\n  --radius-card: 0; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: 0 1px 0 oklch(18% 0.01 60 / 0.2), 0 4px 10px oklch(18% 0.01 60 / 0.12);\n  --shadow-sheet: 0 14px 30px oklch(18% 0.01 60 / 0.26), 0 2px 4px oklch(18% 0.01 60 / 0.14);\n  --tracking-display: 0.01em; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 70%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: grayscale(1) contrast(1.45); }",
   "text": "# Paste-up\n\nA hand-made flyer: kraft board, near-black toner, League Gothic capitals at poster size over a Newsreader galley, white copy paper on real paper shadows, controls on hard ink offsets, one sheet of fluorescent yellow. Photographs come off the copier, black and white, the greys crushed. The paste-up lives in the paper, the tilt and the lift, never in props. It is not a grunge texture pack, a scrapbook of stickers and tape, or a clean modern poster.\n\nThe fluorescent is a paper, not an ink: it carries toner type and is never type itself. Three boards: kraft, the tokens above, fibre at 0.5 multiply; black wall, ground `oklch(21% 0.012 60)`, toner `oklch(94% 0.012 90)`, muted `oklch(70% 0.015 80)`, fibre at 0.35 screen; sugar paper, ground `oklch(84% 0.035 150)`, toner `oklch(22% 0.02 160)`, muted `oklch(42% 0.03 160)`, fibre at 0.4 multiply.\n\n## Type\n\n- **Display:** League Gothic 400, uppercase, `--tracking-display`, never under 28px, so item titles (`h3`) set in Newsreader 500 instead. It is a poster face: a flyer head or a figure takes up to twice `--text-display` at line-height 0.92; a section head takes one step up from `--text-section` at 1.0.\n- **Body:** Newsreader 400 and 500 at 18px, line-height 1.5; italic is emphasis in running text only. On a sheet, text sits on copy white; on the board it takes `--color-ink`, never `--color-muted`, under 18px.\n- **Labels, captions, table heads, meta, controls:** Newsreader 500 a step smaller, sentence case, untracked. No mono.\n\n## Surfaces\n\n- Paper lifts, not boxes: a well is a sheet of copy paper (`--color-paper-3`) on `--shadow-card`, a raised sheet takes `--shadow-sheet`. Radius 0; hairlines in `--color-rule` part rows on the board, `--color-rule-2` on a sheet.\n- Tilt is the paste: a sheet or a photograph may sit 0.5° to 2° off square, three tilted surfaces a screen at most; inputs, tables and long reading stay square.\n- The fluorescent sheet fills the primary control and one sheet a screen, with toner type on it; never a band, a head or a word on the board.\n- Bands: `--color-paper-2` (a deeper kraft) or the toner with board-coloured type; two a page at most.\n- Photographs: zines, hands, copiers, staplers and fair tables, close and flat-lit, a crowd from behind at most; through the copier (the `photo:` line), hard black and white. Printed multiply on a copy sheet with a 10 to 16px margin and lifted, or straight onto the board so the kraft shows through the whites; never colour, never full-bleed. A caption sits on the sheet's foot.\n- Texture: the fibre wash (a low-frequency tan tint) on a kraft band at the board's opacity and blend, never on a sheet or under running text.\n\n## Range\n\n- **The facts as a wall of flyers:** the prompt's date, count, price and deadline each on its own sheet in League Gothic at poster size, mixed spans and heights, overlapping by a few pixels, two or three tilted, one on the fluorescent; no photograph among them.\n- **A typed sheet:** a timetable, a price list or the where-and-when as a ruled table on one copy sheet at a slight tilt, the left column in League Gothic, the rest in Newsreader.\n- **The toner band:** one line in League Gothic at `--text-display` or larger, board-coloured on toner, across ten columns.\n- **The form as a sheet:** fields on copy paper, square, on a hard offset, beside its head and the deadline set big on the board.\n\n## Controls\n\n- The control pair: a fluorescent primary with toner type on a hard `4px 4px 0` ink offset, beside a copy-paper secondary on the same offset, both Newsreader 500 at 15px.\n- Links are toner with a 1px underline, thicker on hover; inputs are copy paper, square, a 1px ink border; the focus ring is toner.\n\n## Motion\n\nPaper physics only: a button drops 1px into its offset on hover and 4px on press over `--dur-micro`. Nothing floats, nothing reveals.\n\n## Voice\n\nFlyer voice: the date, the door, the price, the table number.\n\n## Do-nots\n\n- Never paste-up props: no tape, stickers, stamps or scrawled notes.\n- Never a word set apart in a head: no cut-out word, no yellow word, no italic word.\n- Never a soft shadow on a control; controls sit on a hard ink offset.\n- Never a grunge overlay, a torn edge or a photograph in colour.\n\n## Build hint\n\n```css\nh1, h2 { font-weight: 400; text-transform: uppercase; line-height: 1; } h1 { line-height: 0.92; }\nh3 { font: 500 var(--text-title)/1.2 var(--font-body); }\n.btn { border: 0; border-radius: 0; padding: var(--space-sm) var(--space-md); font: 500 15px/1.2 var(--font-body); color: var(--color-ink); box-shadow: 4px 4px 0 var(--color-ink); transition: translate var(--dur-micro) var(--ease-out), box-shadow var(--dur-micro) var(--ease-out); }\n.btn:hover { translate: 1px 1px; box-shadow: 3px 3px 0 var(--color-ink); }\n.btn:active { translate: 4px 4px; box-shadow: none; }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--secondary { background: var(--color-paper-3); }\n.sheet { background: var(--color-paper-3); box-shadow: var(--shadow-sheet); rotate: var(--r, 0deg); }\n.sheet--fluoro { background: var(--color-accent); color: var(--color-accent-ink); }\n.sheet img { mix-blend-mode: multiply; filter: grayscale(1) contrast(1.3); }\n.fibre { position: relative; isolation: isolate; }\n.fibre::before { content: \"\"; position: absolute; inset: 0; z-index: -1; opacity: 0.5; mix-blend-mode: multiply; pointer-events: none;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.02 0.03' numOctaves='3' seed='7'/%3E%3CfeColorMatrix values='0 0 0 0 0.55 0 0 0 0 0.45 0 0 0 0 0.3 0 0 0 0.28 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E\"); }\n::selection { background: color-mix(in oklab, var(--color-accent) 70%, transparent); color: var(--color-ink); }\n```"
  },
  {
   "name": "Piste",
   "slug": "piste",
   "genre": "playful",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 98.5,
    "hue": 260
   },
   "display": {
    "class": "display-condensed",
    "face": "Barlow Condensed"
   },
   "accent": {
    "band": "cool",
    "hue": 265
   },
   "keywords": [
    "ski",
    "mountain",
    "resort",
    "snow",
    "winter",
    "outdoor",
    "sport",
    "trail",
    "lift",
    "race",
    "alpine",
    "tickets",
    "season pass",
    "conditions",
    "weather",
    "club",
    "active",
    "bold"
   ],
   "material": "snow-white paper, cold near-black ink, Barlow Condensed 800 caps over Barlow, square edges on 2px ink rules, one cobalt for signal and field",
   "photo": "natural con=10 vib=15",
   "pictured": "Morning Report, Poster hero",
   "swatches": [
    "oklch(98.5% 0.005 260)",
    "oklch(95.5% 0.008 260)",
    "oklch(16% 0.012 260)",
    "oklch(52% 0.25 265)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&family=Barlow:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Antonio",
     "spec": "Antonio"
    },
    {
     "face": "Saira Condensed",
     "spec": "Saira+Condensed:wght@800"
    }
   ],
   "displaySpec": "Barlow+Condensed:wght@800",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(98.5% 0.005 260); --color-paper-2: oklch(95.5% 0.008 260); --color-paper-3: oklch(91% 0.01 260);\n  --color-ink: oklch(16% 0.012 260); --color-ink-2: oklch(30% 0.014 260); --color-muted: oklch(48% 0.016 260);\n  --color-rule: oklch(88% 0.01 260);\n  --color-accent: oklch(52% 0.25 265); --color-accent-deep: oklch(40% 0.2 266); --color-accent-ink: oklch(98.5% 0.004 260); --color-focus: oklch(58% 0.22 28);\n  --color-field: var(--color-accent);\n  --font-display: \"Barlow Condensed\", ui-sans-serif, sans-serif; --font-body: \"Barlow\", ui-sans-serif, sans-serif; --font-outlier: var(--font-display);\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 2px;\n  --shadow-card: none;\n  --tracking-display: -0.005em; --display-weight: 800;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 30%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: contrast(1.1) saturate(1.08); }",
   "text": "# Piste\n\nA mountain morning in print: snow-white paper, cold near-black ink, Barlow Condensed 800 in capitals for every head and figure, square edges on 2px ink rules, and one cobalt doing all the colour work, from the primary control to a full field. Photographs bring the mountain in, crisp and in full colour, cut square, and the paper is the snow they open onto. It reads bold because the type is loud and the colour one cold blue; it is not a lens-flare resort brochure, a sporty gradient or a rounded app.\n\nCommitted: cobalt is `--color-field` and may fill a band; on controls and links it is the signal, `--color-accent-deep` its hover and pressed step. Three grounds: `snow` (the block above), `blue-run` (the page is the cobalt field under white ink; white takes the controls and focus) and `night-piste` (`oklch(14% 0.01 260)` under white ink, 2px white rules, cobalt at 56%, focus red at 60%).\n\n## Type\n\n- **Display:** Barlow Condensed 800, uppercase, roman, `--tracking-display`; line-height 1.0 on any head that can wrap, 0.9 only on a single line that cannot. Condensed, so it sets one step larger than the shared scale: a section head at `--text-display-s` and up, the hero head up to 8rem.\n- **Figures:** the display face at 800, tabular, from `--text-display` to twice it; a figure on paper takes cobalt, a figure on the field takes paper. The label beneath is Barlow 500.\n- **Body:** Barlow 400 and 500, 17 to 19px, line-height 1.5; it is read outdoors, so never lighter.\n- **Buttons:** Barlow Condensed 800 in capitals at 18px, untracked (legal under 67 on an uppercase display). Nav links, table heads, captions: Barlow 500 a step smaller, sentence case.\n\n## Surfaces\n\n- Rules: `--rule-bar` ink above a list, a figure row or a table's head, and under a floating bar; `--rule-hair` in `--color-rule` between rows. Ruled, never boxed.\n- Radius 0 on everything: wells, photographs, inputs, controls and tags are cut square. Depth is flat: a raised surface is a paper step or the cobalt field, never a shadow.\n- Bands: the cobalt field with `--color-accent-ink` type, or `--color-paper-2` under a form or a dense table; two a page at most.\n- Photographs: the mountain in daylight and colour: a group on a slope seen from behind, a line of children after an instructor, skis standing in fresh snow, a lift against the sky; crisp and high-key, never a dusk grade or a flare. Cut square with an inset ink hairline at 8%. Ink sits straight on bright snow; paper sits on sky only over a cold ink scrim.\n- No texture, no gradient but a scrim, no blur.\n\n## Range\n\n- **A figure row as a lift board:** the prompt's numbers in the condensed face at up to twice `--text-display`, cobalt on snow, under a `--rule-bar` ink rule and parted by hairlines, each with one Barlow line.\n- **Statement on the field:** one short line in condensed capitals at display size and beyond, paper on cobalt edge to edge, the line the morning report would shout.\n- **Steps or a timetable:** an `<ol>` with each numeral in the condensed face at `--text-display` in cobalt over a 2px ink rule, a capital title and one line; or a ruled table of times and groups with the head rule in ink.\n- **Forms as a ticket desk:** square 52px inputs and ink steppers on paper-2, the cobalt primary the only colour on the band.\n\n## Controls\n\n- The pair: a cobalt fill with `--color-accent-ink` text beside a 2px inset ink outline, both square, in condensed capitals; on a scrim or the field the outline turns paper. Hover takes `--color-accent-deep`; active takes ink.\n- Links are ink and underlined, cobalt on hover; inputs square, 52px, a 1px ink border; a stepper is two square ink-bordered buttons around a tabular count.\n- Cobalt sits on the primary, a link's hover, a field band and figures; red is the focus ring and nothing else.\n\n## Motion\n\nStill. A control steps one shade on hover over `--dur-micro` on `--ease-out`; nothing draws in, loops or follows the scroll.\n\n## Voice\n\nThe morning report: the hour, the group, the week booked, called across the snow. Never a slogan about freedom or powder.\n\n## Do-nots\n\n- Never lowercase display or a light condensed; Barlow Condensed at 800.\n- Never a rounded corner, a pill or a soft card.\n- Never a second accent hue, never cobalt on running text or as a card fill on snow paper.\n- Never a sky gradient, a sunset grade, or a drawn mountain, snowflake or piste map.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 800; text-transform: uppercase; line-height: 1; }\nh2 { font-size: var(--text-display-s); }\n.fig { font: 800 var(--text-display)/0.9 var(--font-display); color: var(--color-accent); font-variant-numeric: tabular-nums; }\n.btn { display: inline-flex; align-items: center; min-height: 52px; padding: 0 var(--space-lg); border: 0; font: 800 var(--text-lg)/1 var(--font-display); text-transform: uppercase; }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--primary:hover { background: var(--color-accent-deep); }\n.btn--secondary { background: none; box-shadow: inset 0 0 0 var(--rule-bar) var(--color-ink); color: var(--color-ink); }\n.band--field { background: var(--color-field); color: var(--color-accent-ink); }\n.photo { outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\nth { border-bottom: var(--rule-bar) solid var(--color-ink); font: 500 var(--text-sm) var(--font-body); text-align: left; }\ntd { border-bottom: var(--rule-hair) solid var(--color-rule); }\n::selection { background: color-mix(in oklab, var(--color-accent) 30%, transparent); }\n```"
  },
  {
   "name": "Refract",
   "slug": "refract",
   "genre": "atmospheric",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 98.2,
    "hue": 95
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Funnel Display"
   },
   "accent": {
    "band": "cool",
    "hue": 232
   },
   "keywords": [
    "pool",
    "lido",
    "swim",
    "spa",
    "hotel",
    "resort",
    "water",
    "skincare",
    "sunscreen",
    "eyewear",
    "glass",
    "optics",
    "light",
    "daylight",
    "architecture",
    "interiors",
    "studio",
    "wellness",
    "bathhouse",
    "summer",
    "clean",
    "calm",
    "product launch",
    "hardware"
   ],
   "material": "sunlit white plaster with real light falling across it, water caustics or prism dispersion rendered live, deep pool-blue ink, Funnel Display at a light weight over Funnel Sans, clear surfaces that cast tinted shadows, one water signal",
   "photo": "natural con=3 exp=4",
   "pictured": "Timetable-led, Stage hero",
   "swatches": [
    "oklch(98.2% 0.006 95)",
    "oklch(96.4% 0.006 95)",
    "oklch(23% 0.035 245)",
    "oklch(50% 0.12 234)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300;400;500&family=Funnel+Sans:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Red Hat Display",
     "spec": "Red+Hat+Display:wght@300;400;500"
    },
    {
     "face": "Albert Sans",
     "spec": "Albert+Sans:wght@300;400;500"
    }
   ],
   "displaySpec": "Funnel+Display:wght@300;400;500",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(98.2% 0.006 95); --color-paper-2: oklch(96.4% 0.006 95); --color-paper-3: oklch(93.6% 0.008 95);\n  --color-ink: oklch(23% 0.035 245); --color-ink-2: oklch(36% 0.035 245); --color-muted: oklch(50% 0.025 240);\n  --color-rule: oklch(89.5% 0.008 230); --color-rule-2: oklch(93.5% 0.006 230);\n  --color-accent: oklch(50% 0.12 234); --color-accent-hi: oklch(44% 0.12 236); --color-accent-ink: oklch(99% 0.003 95); --color-accent-soft: oklch(94% 0.025 220); --color-focus: oklch(56% 0.14 234);\n  --color-shade: oklch(86% 0.05 212); --color-shade-2: oklch(74% 0.07 220); --color-light: oklch(99.7% 0.004 95);\n  --spec-1: oklch(78% 0.15 32); --spec-2: oklch(90% 0.15 105); --spec-3: oklch(82% 0.13 175); --spec-4: oklch(66% 0.15 270);\n  --color-slot: oklch(86% 0.05 212);\n  --edge-light: inset 0 1px 0 oklch(100% 0 0 / 0.9), inset 0 0 0 1px oklch(100% 0 0 / 0.55);\n  --shadow-card: 18px 28px 48px -26px oklch(52% 0.09 220 / 0.38), 2px 3px 6px -2px oklch(40% 0.05 230 / 0.12);\n  --shadow-cast: 28px 40px 70px -30px oklch(60% 0.11 212 / 0.45);\n  --font-display: \"Funnel Display\", ui-sans-serif, system-ui, sans-serif; --font-body: \"Funnel Sans\", ui-sans-serif, system-ui, sans-serif;\n  --radius-card: 22px; --radius-inner: 12px; --radius-pill: 999px; --rule-hair: 1px;\n  --tracking-display: -0.032em; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: contrast(1.03) brightness(1.04); }",
   "text": "# Refract\n\nWhite plaster in strong sun, with light doing the decorating: a net of water caustics moving across the ground, or a prism throwing a spectrum and its bright cusps over the page. Everything else is quiet: deep pool-blue ink, Funnel Display at a light weight, clear surfaces whose shadows carry a tint of the light that passed through them. It feels like a cool room on a hot afternoon. It is not a rainbow gradient, not frosted glass on a blur, not a blue tech landing page.\n\nTwo dials. Two Refract pages in one run differ on both.\n\n| Dial | Options |\n| --- | --- |\n| **Light** (the generated ground) | `water` (default): caustics from a surface of moving water, a bright net over an aqua shade. `glass`: sun through a glazed window, the pane edges split warm and cool and a prism's fan crossing the patch, falling over the product as well as the ground, slow as the sun |\n| **Colourway** | `pool` (default) as above. `noon`: ink `oklch(20% 0.01 260)`, accent near-black, the spectrum the only colour |\n\n## Type\n\n- **Display:** Funnel Display 400 (300 for a figure set at statement size), `--tracking-display`, line-height 1.02, sentence case, one colour. Heads stay calm; the light is the loud part.\n- **Body:** Funnel Sans 400 at 17px, line-height 1.6, `--color-ink-2`; leads a step up in `--color-muted`.\n- **Labels, table heads, times:** Funnel Sans 500 a step smaller, sentence case, `tabular-nums` on every figure. Never mono, never tracked capitals.\n\n## Surfaces\n\n- **The light:** one generated canvas or shader, never a photograph of a texture and never a gradient blob. In `water` the shade is `--color-shade` with the net in `--color-light` and a faint split into `--spec-*` at the brightest seams; in `glass` the ground stays paper and bands of `--spec-*` fall at a low angle with a white cusp along one edge. The light lands on the side of the hero away from the head and fades to paper under the text, so the head always sits on plain paper.\n- **Clear surfaces:** panels are white at 72 to 86% over the light with `--edge-light`, never blurred; their shadow falls down and right from one sun (`--shadow-card`), tinted by the water. A second, larger cast (`--shadow-cast`) only under the one lead object on a page.\n- **Rules:** hairlines in `--color-rule`, horizontal only, in tables and lists. Radius `--radius-card` on panels, `--radius-inner` inside them, pills for controls.\n- **Bands:** paper and paper-2; one band may take the light again (the close or a statement), never more than two lit grounds a page.\n- **Photographs:** bright, sunlit, hard shadows, water or white architecture or the product in sun; no people posing. Square corners on full-bleed, `--radius-card` inside the container. No duotone.\n\n## Range\n\n- **Times to book as lanes:** when the visitor picks a session, the sessions as long ruled rows, the time in display figures, a status pill at the right edge, the next open row lit by a thin band of the light behind it.\n- **A figure in sun:** one number at statement size in Funnel Display 300 with the light falling across the space beside it, its unit and source in one muted line.\n- **The day as light:** a strip of hours as slim bars whose height is the light or the demand, the present hour marked by an accent dot, the rest in `--color-shade`.\n- **The product on the table:** the product's real screen as a clear panel lying in the light, its cast shadow tinted, one working control that moves the light itself.\n\n## Controls\n\n- Primary pill: `--color-accent` under `--color-accent-ink`, a white inset top edge, 48px; hover darkens to `--color-accent-hi`. Secondary pill: white at 80% with `--edge-light` and a hairline.\n- Inputs are white wells with a hairline and `--radius-inner`; focus ring in `--color-focus`.\n- The accent sits on the primary, focus, the present marker and links on hover; the spectrum lives only in the light.\n\n## Motion\n\nWater moves at swimming-pool speed (a full pattern change in about 12 seconds); glass drifts as the sun does, a band crossing in 60 seconds. Panels lift 2px on hover with their shadow lengthening. Light pauses off screen. Reduced motion: one still frame of the light.\n\n## Voice\n\nBright and plain, a little sensory: the temperature, the hour, what the light does.\n\n## Do-nots\n\n- Never a rainbow on type, a gradient button or a spectral border on more than one object.\n- Never frosted glass or a backdrop blur; clear surfaces stay clear.\n- Never the light under running text, and never two lit grounds in a row.\n- Never a grey drop shadow; every shadow carries the light's tint and falls from one sun.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: var(--display-weight); letter-spacing: var(--tracking-display); line-height: 1.02; }\n.clear { background: color-mix(in oklab, var(--color-light) 80%, transparent); border-radius: var(--radius-card); box-shadow: var(--edge-light), var(--shadow-card); }\n.btn { min-height: 48px; padding: 0 var(--space-lg); border: 0; border-radius: var(--radius-pill); background: var(--color-accent); color: var(--color-accent-ink); font: 500 var(--text-md)/1 var(--font-body); box-shadow: var(--shadow-card); transition: background var(--dur-short) var(--ease-out); }\n.btn:hover { background: var(--color-accent-hi); }\n.btn--clear { background: color-mix(in oklab, var(--color-light) 80%, transparent); color: var(--color-ink); box-shadow: var(--edge-light), var(--shadow-card); }\n.light { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; -webkit-mask-image: linear-gradient(to right, transparent 30%, var(--color-ink) 62%); mask-image: linear-gradient(to right, transparent 30%, var(--color-ink) 62%); }\n```"
  },
  {
   "name": "Ribbon",
   "slug": "ribbon",
   "genre": "atmospheric",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 98.5,
    "hue": 85
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Instrument Sans"
   },
   "accent": {
    "band": "chromatic-teal",
    "hue": 190
   },
   "keywords": [
    "sleep",
    "sound",
    "soundscape",
    "audio",
    "night",
    "rest",
    "calm",
    "wellness",
    "meditation",
    "white noise",
    "ambient",
    "listen",
    "headphones",
    "wind down",
    "bedtime",
    "quiet",
    "breathing",
    "app",
    "subscription"
   ],
   "material": "warm off-white or blue-black night, Instrument Sans at a quiet weight over Figtree, machined parts lit from above, the hour drawn as light on a generated canvas, one signal",
   "photo": "muted sepia=14",
   "pictured": "Night Notes, Stage hero, in the two-in-the-morning colourway",
   "swatches": [
    "oklch(98.2% 0.008 82)",
    "oklch(95.8% 0.011 82)",
    "oklch(18% 0.006 80)",
    "oklch(44% 0.075 190)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500&family=Figtree:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Libre Franklin",
     "spec": "Libre+Franklin:wght@400;500"
    },
    {
     "face": "Funnel Display",
     "spec": "Funnel+Display:wght@400;500"
    }
   ],
   "displaySpec": "Instrument+Sans:wght@400;500",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(98.2% 0.008 82); --color-paper-2: oklch(95.8% 0.011 82); --color-paper-3: oklch(92.3% 0.014 82);\n  --color-ink: oklch(18% 0.006 80); --color-ink-2: oklch(30% 0.008 80); --color-muted: oklch(47% 0.012 80);\n  --color-rule: oklch(89.5% 0.011 82); --color-rule-2: oklch(93.5% 0.009 82);\n  --color-accent: oklch(44% 0.075 190); --color-accent-soft: oklch(92% 0.028 190); --color-accent-ink: oklch(98% 0.006 85); --color-focus: oklch(52% 0.09 190);\n  --color-band: oklch(26% 0.045 195); --color-band-ink: oklch(94% 0.012 85);\n  --color-slot: oklch(69% 0.07 80);\n  --metal-hi: oklch(97% 0.006 85); --metal-lo: oklch(85% 0.01 85);\n  --edge-light: inset 0 1px 0 oklch(100% 0 0 / 0.5);\n  --shadow-part: 0 1px 0 oklch(20% 0.01 80 / 0.25), 0 10px 18px -6px oklch(20% 0.01 80 / 0.3);\n  --shadow-panel: 0 1px 0 oklch(20% 0.01 80 / 0.2), 0 24px 48px -16px oklch(20% 0.02 80 / 0.35);\n  --font-display: \"Instrument Sans\", ui-sans-serif, system-ui, sans-serif; --font-body: \"Figtree\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"JetBrains Mono\", ui-monospace, monospace;\n  --radius-card: 20px; --radius-part: 6px; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: none;\n  --tracking-display: -0.035em; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.65) contrast(0.97) sepia(0.14); }",
   "text": "# Ribbon\n\nThe hour before sleep, set quietly: Instrument Sans at 400, upright and tightly set, for every head, Figtree in a soft grey for reading, hairline rules instead of boxes, and the night itself drawn as slow light behind a machined instrument that really sets the levels. The calm comes from light type, slow light and well-made parts. It is not a glossy wellness app and not a sky of stars and moons.\n\nOne dial, the colourway. The accent is the one lit thing; `--color-slot` is the photo wash; `--color-accent-soft` is a fader's track or a pressed pill, never type.\n\n| Colourway | Paper | Ink | Accent, metal |\n| --- | --- | --- | --- |\n| `dawn` (default) | `oklch(98.2% 0.008 82)` | `oklch(18% 0.006 80)` | teal `oklch(44% 0.075 190)`; aluminium as above, the night drawn on `--color-band` |\n| `two-in-the-morning` | blue-black `oklch(13.2% 0.022 258)`, paper-2 16.4%, rule 27% | `oklch(93.5% 0.012 85)`, muted `oklch(72% 0.02 255)` | a lit window, amber `oklch(82% 0.095 68)` with `oklch(20% 0.03 62)` text; metal `oklch(44% 0.012 255)` to `oklch(25% 0.014 255)`, shadows from black |\n| `moss` | sage `oklch(89% 0.034 140)` | `oklch(22% 0.03 150)` | ochre `oklch(48% 0.115 70)`; wash deep teal `oklch(46% 0.07 195)` |\n\n## Type\n\n- **Display:** Instrument Sans 400, upright, `--tracking-display`, line-height 1.04, sentence case, one colour; 500 for small titles (a panel's name, the wordmark). Big figures and levels take the display face too, lining and tabular.\n- **Body:** Figtree 400 at 17px, line-height 1.6, in `--color-muted`; Figtree 500 for a part's name and value.\n- **Labels:** Figtree 500 a step smaller, sentence case, untracked, `--color-muted`, tabular figures on values.\n\n## Surfaces\n\n- The hero ground is the hour drawn as light on one generated canvas (in dawn, on `--color-band`): fine slow streaks for rain, long soft lines for wind, a far row of lit points on a low horizon, whatever the prompt's sounds are, over a CSS sky-to-land gradient. Never a photograph behind the head, never a star or a moon.\n- Machined parts lit from above: panels in a top-to-bottom gradient with `--edge-light` and `--shadow-panel`; a recessed bed (inset shadow) holding vertical faders with knurled caps (`--metal-hi` to `--metal-lo`, fine striped grip, a lit accent index line), a sunk slot whose glow fills to the level, tick scales either side; a draggable curve for anything timed, with a metal handle.\n- Texture is generated: a 160px canvas noise tile set as `--grain` by script, `soft-light` at 0.35 to 0.55, on the night and in panels only.\n- Rules, not boxes, in reading sections: 1px `--color-rule` hairlines. Radius: controls pill, parts `--radius-part`, panels `--radius-card`.\n- Photographs: the night held still and close (a window, a lamp, a far train); low light, no person. `--radius-card`, no border.\n\n## Range\n\n- **The instrument as the hero:** the product's controls built as a machined panel that really works, beside a one-line head, over the drawn night.\n- **Rows as a list of levels:** each part's name in the display face on hairlines, its line in Figtree, its level as a display figure; the same panel in the app's frame beside it, synced.\n- **Time as a drawn curve:** what changes over the night drawn as lines falling together across the width, columns marking the moments, levels in tabular Figtree beneath.\n- **Price under the horizon:** the figure in the display face at 8 to 10rem over the same land and lit row, one Figtree line, the lit pill.\n\n## Controls\n\n- Machined pills, 52px: a top-to-bottom gradient with `--edge-light` and `--shadow-part`, a 1px border; the primary is the accent, lit from inside with an inset highlight. Active presses 1px down. A switch is a pill track with a metal knob that lights the accent when on.\n- Faders and curves are real inputs (`role=\"slider\"`, keyboard steps). Sound plays only after a press of Listen, and Stop or Esc ends it.\n- The accent sits on the primary, the focus ring, fader glows, the index lines and one figure.\n\n## Motion\n\nSlow and breathing, `--dur-long` on `--ease-in-out`. One ambient canvas and one CSS loop at most, both paused off screen; levels ease, never jump. Reduced motion and no script: a still night, every part at its sample level.\n\n## Voice\n\nCalm and specific: the hour, the sound, how loud. Never a promise of perfect sleep.\n\n## Do-nots\n\n- Never an italic or a heavy head; the display stays upright at 400 and 500.\n- Never a starfield, a moon, a navy-to-violet gradient or a stock sleeper.\n- Never a plastic or flat control on the instrument; parts are machined, lit from above, one light.\n- Never a drawn waveform or equaliser; levels live on faders and lines.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 400; font-synthesis: none; line-height: 1.04; }\n.btn { min-height: 52px; padding: 0 var(--space-lg); border: var(--rule-hair) solid var(--color-rule); border-radius: var(--radius-pill); background: linear-gradient(var(--color-paper-2), var(--color-paper-3)); box-shadow: var(--edge-light), var(--shadow-part); color: var(--color-ink); font: 500 var(--text-md)/1 var(--font-body); }\n.btn--primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }\n.btn:active { transform: translateY(1px); }\n.panel { border-radius: var(--radius-card); background: linear-gradient(var(--color-paper-2), var(--color-paper-3)); box-shadow: var(--edge-light), var(--shadow-panel); }\n.cap { border-radius: var(--radius-part); background: linear-gradient(var(--metal-hi), var(--metal-lo)); box-shadow: var(--edge-light), var(--shadow-part); }\n.grain { background-image: var(--grain); background-size: 160px; mix-blend-mode: soft-light; opacity: 0.4; }\na:hover { text-decoration-color: var(--color-accent); }\n```"
  },
  {
   "name": "Rim",
   "slug": "rim",
   "genre": "modern-minimal",
   "posture": "committed",
   "paper": {
    "band": "dark",
    "L": 9,
    "hue": 75
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Reddit Sans"
   },
   "accent": {
    "band": "warm",
    "hue": 45
   },
   "keywords": [
    "space",
    "satellite",
    "earth observation",
    "orbit",
    "imagery",
    "ground station",
    "telemetry",
    "hardware",
    "schedule",
    "utc",
    "infrastructure",
    "mission",
    "sensor",
    "monitoring",
    "instrument",
    "night",
    "dark",
    "measured"
   ],
   "material": "warm black paper, warm off-white ink, Reddit Sans 500 with Geist Mono for every measurement, square hairline surfaces, the earth photographed straight down, an orange signal and a sky-blue second",
   "photo": "natural sat=-20 con=10",
   "pictured": "Map / Diagram, Ledge hero",
   "swatches": [
    "oklch(9% 0.008 75)",
    "oklch(12.5% 0.009 75)",
    "oklch(94% 0.010 80)",
    "oklch(72% 0.17 45)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Reddit+Sans:wght@400;500&family=Geist+Mono:wght@400&display=swap",
   "alternates": [
    {
     "face": "Familjen Grotesk",
     "spec": "Familjen+Grotesk:wght@400;500"
    },
    {
     "face": "Schibsted Grotesk",
     "spec": "Schibsted+Grotesk:wght@400;500"
    }
   ],
   "displaySpec": "Reddit+Sans:wght@400;500",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(9% 0.008 75); --color-paper-2: oklch(12.5% 0.009 75); --color-paper-3: oklch(6.5% 0.007 75);\n  --color-ink: oklch(94% 0.010 80); --color-ink-2: oklch(84% 0.011 80); --color-muted: oklch(68% 0.012 80); --color-muted-2: oklch(50% 0.010 80);\n  --color-rule: oklch(25% 0.010 78); --color-rule-2: oklch(16% 0.009 78);\n  --color-accent: oklch(72% 0.17 45); --color-accent-ink: oklch(10% 0.02 45); --color-accent-2: oklch(74% 0.12 250); --color-focus: oklch(78% 0.15 45);\n  --font-display: \"Reddit Sans\", ui-sans-serif, system-ui, sans-serif; --font-body: var(--font-display);\n  --font-outlier: \"Geist Mono\", ui-monospace, monospace;\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --shadow-card: none;\n  --tracking-display: -0.04em; --display-weight: 500;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 35%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.8) contrast(1.1); }",
   "text": "# Rim\n\nAn instrument at night: warm black paper, warm off-white ink, Reddit Sans at a medium weight for every head, Geist Mono for every number that measures something, square surfaces parted by hairlines, an orange signal and a sky-blue second, and the earth shown the way an instrument sees it, from straight above. It reads as exact because every edge is hard and every time carries its zone. It is not a glowing sci-fi page of starfields and halos, and not a neon dashboard.\n\nTwo colourways (the block above) or `rim: station` (navy `oklch(19% 0.055 262)`, rules `oklch(32% 0.060 262)`, the signals swapped to ice `oklch(84% 0.10 200)` and amber `oklch(76% 0.14 55)`).\n\n## Type\n\n- **Display:** Reddit Sans 500, `--tracking-display` on the hero head and -0.03em on section heads, line-height 1.02, sentence case, roman. Medium, never bold; one colour per head.\n- **Body:** Reddit Sans 400 at 16 to 17px, line-height 1.55, in `--color-ink-2`; labels, captions and table heads are 500 a step smaller in `--color-muted`, sentence case, untracked, never mono.\n- **Measurements (mono as material):** Geist Mono 400, tabular, for every time, coordinate, area, price and duration. A time always carries its zone, UTC by default. A measurement that is the point sets at `--text-display-s` to `--text-display` at -0.03em, its unit or zone at half the size in `--color-muted`. Mono never sets a head, a label or a paragraph.\n\n## Surfaces\n\n- Hairlines do the dividing: 1px `--color-rule` above every section head, around wells and under a table's head; rows on `--color-rule-2`.\n- Zero radius on everything; nothing on the page is round. Depth by lightness only: `--color-paper-2` lifts a well, `--color-paper-3` sinks one. No shadow, glass, blur or halo.\n- A well or a photograph may drop its border for two 12px corner ticks, 1px L shapes in `--color-muted` at opposite corners, set just outside the frame.\n- Bands: `--color-paper-2` or `--color-paper-3`, edged by hairlines; two a page at most, never a light band.\n- Photographs: the earth straight down at the scale a capture delivers: a field, a coastline, roofs, a river mouth, sharp edge to edge, with no horizon, no sky and no planet. Square, a 1px inset ring of ink at 8%. Its measurements (the site, the pass, the delivery) ride on a strip of `--color-paper` at 78% along its foot, in Geist Mono with the zone.\n\n## Range\n\n- **Measurements as figures:** two to four real quantities in Geist Mono at display size across the twelve columns, parted by vertical hairlines, the unit half size in muted: a range, a window, a price.\n- **A diagram of real time:** a horizontal UTC axis in hairlines with ticks, the window as a 10px sky-blue band and each event a 1px pin in its signal with its time in mono beside it; a chart of the system, never decoration.\n- **The product built:** the order or the queue on a `--color-paper-2` well with corner ticks, fields in mono, the chosen row on `--color-paper-3` with an orange square.\n- **Ruled rows and a form-first close:** hairline rows with a Reddit Sans title on the left and the line on the right; a form on paper-2 whose values type in mono.\n\n## Controls\n\n- The pair: a square orange-filled primary with `--color-accent-ink` text beside a square secondary outlined in 1px `--color-rule`, both Reddit Sans 500.\n- Links are ink, underlined on hover; inputs square on `--color-paper` with a 1px `--color-muted` border, a value that measures typed in Geist Mono.\n- Orange marks the action and the current state, sky-blue the second state or a window; nothing else is coloured.\n\n## Motion\n\nSteady and exact: a state changes over `--dur-short` on `--ease-out`; a live time ticks once a minute. Nothing pulses, loops or reveals.\n\n## Voice\n\nMeasured and exact: the site, the pass, the time in UTC, the area in square kilometres. No wonder, no frontier.\n\n## Do-nots\n\n- Never anything round: no pill, no avatar circle, no rounded button or frame.\n- Never a bare time; `09:30` without a zone is the theme lying.\n- Never bold display; Reddit Sans 500 is the ceiling and the black does the weight.\n- Never the planet from space, a starfield, a glow or an orbit traced round a globe.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); line-height: 1.02; }\nh2 { letter-spacing: -0.03em; }\n.measure { font-family: var(--font-outlier); font-variant-numeric: tabular-nums; }\n.btn { border-radius: 0; padding: var(--space-sm) var(--space-md); border: var(--rule-hair) solid var(--color-rule); background: none; color: var(--color-ink); font-weight: 500; }\n.btn--primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }\n.well { position: relative; background: var(--color-paper-2); }\n.photo { outline: var(--rule-hair) solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n.ticks::before, .ticks::after { content: \"\"; position: absolute; width: 12px; height: 12px; border: 0 solid var(--color-muted); pointer-events: none; z-index: var(--z-raised); }\n.ticks::before { top: calc(-1 * var(--space-xs)); left: calc(-1 * var(--space-xs)); border-width: 1px 0 0 1px; }\n.ticks::after { right: calc(-1 * var(--space-xs)); bottom: calc(-1 * var(--space-xs)); border-width: 0 1px 1px 0; }\n::selection { background: color-mix(in oklab, var(--color-accent) 35%, transparent); color: var(--color-ink); }\n```"
  },
  {
   "name": "Riso",
   "slug": "riso",
   "genre": "editorial",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 97,
    "hue": 90
   },
   "display": {
    "class": "grotesk-heavy",
    "face": "Familjen Grotesk"
   },
   "accent": {
    "band": "chromatic-pink",
    "hue": 356
   },
   "keywords": [
    "risograph",
    "riso",
    "print studio",
    "print fair",
    "zine",
    "small press",
    "poster",
    "art book",
    "spot colour",
    "two colour",
    "indie press",
    "diy",
    "handmade",
    "prints",
    "open studio"
   ],
   "material": "bright uncoated stock and no black, a medium blue drum for every word, a fluorescent pink drum for the fills, purple where they cross, Familjen Grotesk 800 over Literata, grain, one word a hair out of register",
   "photo": "duotone ink paper-2 con=14",
   "pictured": "Job Sheet, Stage hero",
   "swatches": [
    "oklch(97% 0.011 90)",
    "oklch(93.5% 0.034 356)",
    "oklch(40% 0.165 265)",
    "oklch(68% 0.235 356)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Familjen+Grotesk&family=Literata:wght@400;500&display=swap",
   "alternates": [
    {
     "face": "Big Shoulders Display",
     "spec": "Big+Shoulders+Display:wght@800"
    },
    {
     "face": "Dela Gothic One",
     "spec": "Dela+Gothic+One"
    }
   ],
   "displaySpec": "Familjen+Grotesk",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(97% 0.011 90); --color-paper-2: oklch(93.5% 0.034 356); --color-paper-3: oklch(84% 0.11 356);\n  --color-ink: oklch(40% 0.165 265); --color-ink-2: oklch(45% 0.15 265); --color-muted: oklch(50% 0.115 265);\n  --color-rule: oklch(85% 0.045 265);\n  --color-accent: oklch(68% 0.235 356); --color-accent-ink: oklch(27% 0.13 265); --color-focus: oklch(44% 0.2 265);\n  --font-display: \"Familjen Grotesk\", ui-sans-serif, sans-serif; --font-body: \"Literata\", ui-serif, Georgia, serif;\n  --radius-card: 2px; --radius-pill: 2px; --rule-hair: 1px;\n  --shadow-card: none; --texture-opacity: 0.08;\n  --tracking-display: -0.025em; --display-weight: 800;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-paper-2); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.14); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-ink); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Riso\n\nA small-press run from two drums and nothing else: bright uncoated stock, a medium blue drum that sets every word and a fluorescent pink drum for the fills, crossing in a purple nobody mixed. Familjen Grotesk 800 heads over a Literata body, grain where the ink skips, one word a hair out of register. It reads handmade because the imperfection is in the ink, not in tape and scribbles. It is not clean vector flatness, not a neon zine, and never black.\n\n## Type\n\n- **Display:** Familjen Grotesk 800, `--tracking-display`, sentence case, in the blue; `h1` leads 0.92, `h2` 0.98. A head is one weight and one colour. Figures that are the offer set in it, tabular.\n- **The misregistered word**: one focal word in the hero head prints in both drums, a pink copy behind the blue nudged 2 to 3px down and right, so only its fringe shows. Once a page.\n- **Body and lede:** Literata 400, opsz following size, in the blue.\n- **Labels, captions, table heads, nav:** Literata 500 a step smaller, sentence case, `--color-muted` or the blue. No mono: figures take Literata's tabular numerals.\n\n## Surfaces\n\n- No black: every word, rule and icon prints in the blue drum, every fill in the pink; where pink overprints blue (`mix-blend-mode: multiply`) the purple shows, and nobody paints it.\n- Screens of the pink drum are the papers: `--color-paper-2` (a light screen) under any text, `--color-paper-3` (half strength) under display type only, the solid pink with `--color-accent-ink`. The blue drum may print solid, with type knocked out to the stock. Two bands a page.\n- Hairlines in `--color-rule`, 1.5px blue where a rule frames a figure, 2px radius, no shadow; depth is overprint.\n- Photographs: the work and the room in even light, cropped close, with real tonal range. Each prints in both drums, blue shadows into a light pink screen (the `photo:` duotone), 2px radius, grain over it, captions beneath in Literata.\n- Grain, declared: paper specks where the ink skips (light specks) on fills, bands and photographs at `--texture-opacity`, never under running text; grain and misregistration are one drum's family.\n\n## Range\n\n- **Figures** set as a two-ink overprint: the number in blue Cabinet 800 at display size, a solid pink shape multiplied across part of it, so the purple prints only where the drums cross. A price or a date carries a screen this way.\n- **Steps** as separations: the same artwork shown as the blue layer alone, the pink layer alone, then the sheet with both, three plates on the stock in hairline frames; the process is the picture.\n- **Rows and forms** on the light pink screen: a price list or an order as blue hairline rows in Literata tabular figures, a live total in the display face, the chosen row on the half screen.\n- **Bands** in one drum at full strength: the solid blue with a statement knocked out to the stock and the pink primary on it, or the solid pink with deep blue type; a statement at display size is the loudest thing this material makes.\n\n## Controls\n\n- The pair: a pink-filled rectangle with `--color-accent-ink` type beside one outlined 1.5px in the blue, both at 2px radius in Familjen Grotesk 800 at 15px; pressed, a control drops 1px down and right, the way a sheet lands.\n- Links underline in pink, thicker on hover; inputs 48px tall at 2px radius with a 1.5px blue border on the stock, the value in Cabinet 800.\n- Pink sits on the primary, link underlines and one fill a screen; the focus ring is blue.\n\n## Motion\n\nOne reveal: the pink drum settles into its offset once on load over `--dur-long` on `--ease-out`, and never loops. Controls change colour over `--dur-short`; nothing else moves.\n\n## Voice\n\nSpecific and hand-set: name the ink, the sheet, the drum and the price; verbs over adjectives. Imperfect on purpose.\n\n## Do-nots\n\n- Never black ink or a grey; the only third colour is the purple the drums make.\n- Never a registered, ungrained flat gradient; that is vector, not riso.\n- Never pink as type on the stock; the pink drum fills, the blue one writes.\n- Never the misregistration on a second head; one word, then rest.\n- Never a page of duotone photographs back to back; the drums need a page of their own between pulls.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: var(--display-weight); } h1 { line-height: 0.92; } h2 { line-height: 0.98; }\n.misreg { position: relative; display: inline-block; isolation: isolate; }\n.misreg::after { content: attr(data-text); position: absolute; inset: 0; z-index: -1; white-space: nowrap; pointer-events: none; color: var(--color-accent); transform: translate(2px, 3px); }\n.overprint { background: var(--color-accent); mix-blend-mode: multiply; }\na { text-decoration-color: var(--color-accent); text-decoration-thickness: 2px; } a:hover { text-decoration-thickness: 4px; }\n.btn { display: inline-flex; align-items: center; min-height: 48px; padding: 0 var(--space-lg); border: 1.5px solid transparent; border-radius: var(--radius-card); font: var(--display-weight) 0.9375rem/1 var(--font-display); transition: background-color var(--dur-short) var(--ease-out), transform var(--dur-micro) var(--ease-out); }\n.btn:active { transform: translate(1px, 1px); }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--secondary { border-color: var(--color-ink); color: var(--color-ink); }\n.band--solid { background: var(--color-ink); color: var(--color-paper); }\n.grained { position: relative; isolation: isolate; }\n.grained::after { content: \"\"; position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: var(--texture-opacity); background-size: 200px 200px;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 9 -4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\"); }\n```"
  },
  {
   "name": "Solstice",
   "slug": "solstice",
   "genre": "editorial",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 94,
    "hue": 80
   },
   "display": {
    "class": "high-contrast-serif",
    "face": "Yeseva One"
   },
   "accent": {
    "band": "warm",
    "hue": 24
   },
   "keywords": [
    "farm",
    "orchard",
    "cider",
    "perry",
    "winery",
    "harvest",
    "seasonal",
    "food",
    "almanac",
    "produce",
    "vineyard",
    "calendar",
    "market",
    "craft drink",
    "label",
    "bottle",
    "rural",
    "slow",
    "sun",
    "midsummer"
   ],
   "material": "cream paper, warm brown ink, Yeseva One over Archivo and Archivo Narrow, gold hairlines and hard paper shadows, photographs in low warm light, one vermilion signal",
   "photo": "warm high=-12",
   "pictured": "Midsummer, Stage hero",
   "swatches": [
    "oklch(94% 0.03 80)",
    "oklch(97% 0.02 85)",
    "oklch(27% 0.05 50)",
    "oklch(54% 0.20 24)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Yeseva+One:wght@400;500;700&family=Archivo:wght@400;500&family=Archivo+Narrow:wght@600&display=swap",
   "alternates": [
    {
     "face": "Prata",
     "spec": "Prata:wght@400;500;700"
    },
    {
     "face": "Libre Bodoni",
     "spec": "Libre+Bodoni:wght@400;500;700"
    }
   ],
   "displaySpec": "Yeseva+One:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(94% 0.03 80); --color-paper-2: oklch(97% 0.02 85); --color-paper-3: oklch(89% 0.05 80);\n  --color-ink: oklch(27% 0.05 50); --color-ink-2: oklch(36% 0.05 50); --color-muted: oklch(48% 0.06 55);\n  --color-rule: oklch(84% 0.06 78);\n  --color-accent: oklch(54% 0.20 24); --color-accent-ink: oklch(97% 0.02 85); --color-focus: oklch(54% 0.20 24);\n  --color-gold: oklch(74% 0.14 75); --color-gold-2: oklch(84% 0.11 80); --color-slot: var(--color-gold);\n  --font-display: \"Yeseva One\", ui-serif, Georgia, serif; --font-body: \"Archivo\", ui-sans-serif, sans-serif;\n  --font-outlier: \"Archivo Narrow\", ui-sans-serif, sans-serif;\n  --radius-card: 0; --radius-pill: 999px; --rule-hair: 1px; --rule-bar: 2px;\n  --shadow-card: 10px 10px 0 var(--color-paper-3);\n  --tracking-display: -0.005em; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-gold) 40%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: sepia(0.28) saturate(0.94) brightness(0.96); }",
   "text": "# Solstice\n\nAn almanac's warmth: cream paper, warm brown ink, Yeseva One heads, Archivo for the reading and Archivo Narrow for the small print, gold hairlines doing the ruling, square surfaces on hard paper shadows, photographs taken in low late light, and one vermilion signal. It reads as seasonal and rural through the ink, the gold, a fat serif and the light in its pictures, never through drawings of produce. It is not a farmhouse script page and not a terracotta-on-cream template.\n\nThe signal is vermilion at hue 24, a red with warmth in it that sits with the gold and the brown, never clay; the gold rules and never fills. Three lights.\n\n| Light | Paper and ink | Signal and gold |\n| --- | --- | --- |\n| `long-light` (default) | cream `oklch(94% 0.03 80)` under brown `oklch(27% 0.05 50)` | vermilion `oklch(54% 0.20 24)`, gold `oklch(74% 0.14 75)` |\n| `dusk` | plum brown `oklch(27% 0.05 40)` under cream ink; raised wells stay cream | vermilion keeps `oklch(54% 0.20 24)` with cream text, gold `oklch(78% 0.14 80)` |\n| `midwinter` | frost `oklch(95% 0.012 230)` under cold brown `oklch(28% 0.03 260)` | vermilion keeps its hue, gold goes pale `oklch(80% 0.06 230)` |\n\n## Type\n\n- **Display:** Yeseva One 400, roman, line-height 1.0, `--tracking-display`, one colour per head; big figures take it too.\n- **Body:** Archivo 400 and 500, 16 to 17px, line-height 1.55, in `--color-ink-2`.\n- **Small print:** Archivo Narrow 600 at 12.5 to 13.5px, sentence case, untracked, the outlier, for dates, months, captions under a photograph and axis labels. Meta and table heads: Archivo 500 a step smaller, sentence case. No mono.\n\n## Surfaces\n\n- Rules: `--rule-bar` ink across the top of a section, `--rule-hair` in `--color-rule` between rows, a gold hairline under a head inside a well.\n- Square everywhere but the control pair: no radius on a well, a photograph or an input; the buttons and the stepper take `--radius-pill`.\n- Depth: a raised well takes a `--rule-bar` ink border, a 1px gold rule inset 6px and the hard `--shadow-card`, an offset in paper-3 with no blur; never a soft shadow.\n- Bands: a `--color-paper-2` band, or one warm brown ink band with cream text; two a page at most, never a vermilion field.\n- Photographs: the season in low, late light: fruit on the branch, long grass, a glass or a bottle on a table outside, the orchard at evening; warm, a little hazy, shadows long. Square, a 1px ink hairline at 10%, no shadow. A caption sits under the frame in the small print, one fact (the place, the month, the bottle); type on a photograph sits on its shaded side over a brown scrim at 40 to 60%.\n- No texture: the cream stays clean.\n\n## Range\n\n- **The product built, standing in the light:** the bottle cut out at full height with its label set in live type (the name in Yeseva, the kind in vermilion small print, a gold hairline, the run), on a sky that grades from the cream down through dusk into a dark field, a low warm glow behind it.\n- **The label as a ruled list:** a paper-2 well inset with a gold hairline, its facts as rows (style, bottle, run, price, release), small-print labels left and Yeseva values right, dotted gold rules between them.\n- **The year on one line:** the seasons from blossom to bottle as stops on a hairline across the brown band, the months in gold small print, the stages in cream Yeseva, the present one marked in the sun's colour.\n- **An order that counts:** a pill stepper beside the one vermilion button whose label carries the running total, under a statement head at display size on a cream to dusk ground.\n\n## Controls\n\n- The pair: a vermilion-filled pill in Archivo Narrow 600 with `--color-accent-ink` text, beside a plain one in ink over a 2px ink underline, no box.\n- Links underline in ink and turn vermilion on hover; inputs square on `--color-paper-2` with a 1px ink border.\n- Restrained: vermilion sits on the primary, the focus ring and one figure, under 5% of a screen; gold never colours text.\n\n## Motion\n\nQuiet: a tab swaps its panel and a row lights on hover, over `--dur-short` on `--ease-out`. No reveal, no counter, no loop.\n\n## Voice\n\nThe almanac: the hour of light, the pressing day, the orchard by name. Never a toast to the good life.\n\n## Do-nots\n\n- Never a second warm colour; a second orange makes a fruit stand.\n- Never a neutral ink; a grey-black kills the cream.\n- Never a rounded card or a soft shadow; a raised well is square, ruled and hard-shadowed.\n- Never a cold or flat-lit photograph: a blue noon sky or a flash turns the cream sickly.\n- Never clay or terracotta in place of vermilion; past hue 28 the theme becomes the cream, serif and clay page every generator makes.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 400; line-height: 1; }\n.small, figcaption { font: 600 12.5px var(--font-outlier); color: var(--color-muted); }\n.btn { display: inline-flex; padding: var(--space-md) var(--space-xl); border: 0; font: 600 var(--text-sm)/1 var(--font-outlier); background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--secondary { background: none; color: var(--color-ink); padding: var(--space-lg) 0 var(--space-xs); border-bottom: var(--rule-bar) solid var(--color-ink); }\n.well { background: var(--color-paper-2); border: var(--rule-bar) solid var(--color-ink); outline: var(--rule-hair) solid var(--color-gold); outline-offset: -7px; box-shadow: var(--shadow-card); }\n.band--ink { background: var(--color-ink); color: var(--color-paper); }\n.photo img { outline: var(--rule-hair) solid color-mix(in oklab, var(--color-ink) 10%, transparent); outline-offset: -1px; }\na:hover { text-decoration-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-gold) 40%, transparent); }\n```"
  },
  {
   "name": "Specimen",
   "slug": "specimen",
   "genre": "editorial",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 96.5,
    "hue": 82
   },
   "display": {
    "class": "high-contrast-serif",
    "face": "Bodoni Moda"
   },
   "accent": {
    "band": "cool",
    "hue": 262
   },
   "keywords": [
    "typography",
    "type specimen",
    "foundry",
    "letterform",
    "portfolio",
    "editorial",
    "magazine",
    "essay",
    "type studio",
    "agency",
    "brand story",
    "print",
    "publication",
    "craft",
    "considered",
    "literary"
   ],
   "material": "warm oat paper, warm near-black ink, razor-hairline Bodoni Moda over Geist, square 1px rules, one ink-blue signal that also draws the metric guides",
   "photo": "duotone ink paper con=8",
   "pictured": "Specimen Book, Poster hero",
   "swatches": [
    "oklch(96.5% 0.016 82)",
    "oklch(93.5% 0.02 80)",
    "oklch(17% 0.012 60)",
    "oklch(45% 0.18 262)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600;1,700;1,800&family=Geist:wght@400;500&family=Geist+Mono:wght@400&display=swap",
   "alternates": [
    {
     "face": "Abril Fatface",
     "spec": "Abril+Fatface:wght@400;500;600;700;800"
    },
    {
     "face": "Playfair Display",
     "spec": "Playfair+Display:wght@400;500;600;700;800"
    }
   ],
   "displaySpec": "Bodoni+Moda:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500;1,600;1,700;1,800",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(96.5% 0.016 82); --color-paper-2: oklch(93.5% 0.02 80); --color-paper-3: oklch(89% 0.024 78);\n  --color-ink: oklch(17% 0.012 60); --color-ink-2: oklch(28% 0.014 60); --color-muted: oklch(49% 0.014 65);\n  --color-rule: oklch(80% 0.018 75); --color-rule-2: oklch(66% 0.02 72);\n  --color-accent: oklch(45% 0.18 262); --color-accent-ink: oklch(97% 0.012 82); --color-focus: oklch(50% 0.18 262);\n  --color-guide: oklch(55% 0.16 262 / 0.5);\n  --font-display: \"Bodoni Moda\", ui-serif, Georgia, serif; --font-body: \"Geist\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"Geist Mono\", ui-monospace, monospace;\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px;\n  --shadow-card: none;\n  --tracking-display: -0.02em; --display-weight: 400; --display-optical: 96;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-paper); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.08); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-ink); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Specimen\n\nA foundry's material: warm oat paper, warm near-black ink, Bodoni Moda 400 pinned at its highest optical size so the hairlines thin to a razor against the stems, a Geist body beneath it, square 1px rules and one ink-blue signal. It reads as hand-set and exact because all the contrast lives inside the letters, none in colour or depth. It is not a cream luxury page with a terracotta accent, and not a fashion masthead in bold Didone.\n\n`--color-guide` is the blue's second strength: a translucent hairline for a metric guide (cap height, x-height, baseline) drawn under a word, never a fill. `--color-rule-2` is the darker hairline for a control's track or a table's head.\n\n## Type\n\n- **Display:** Bodoni Moda 400, `--tracking-display`, line-height 1.02, sentence case, roman. `h1` and `h2` take `\"opsz\" 96`, where the hairline nearly vanishes against the stem and that contrast is the graphic; an `h3` lets the axis follow its size, since a razor hairline breaks at 25px. A word set as a poster may run to 20vw.\n- **Body:** Geist 400 at 17px, line-height 1.55; the plain sans under the Didone is the tension. Bodoni Moda italic stays inside running text or a sample, never a head.\n- **Labels, captions, table heads:** Geist 500 a step smaller, sentence case, `--color-muted`. Geist Mono only on figures that compare (a size, a weight, a code point), tabular.\n\n## Surfaces\n\n- 1px `--color-rule` hairlines on divisions, table rows and between cells; a 3px `double` rule heads the one table that matters, once a page.\n- No depth: nothing lifts, nothing casts a shadow, nothing is rounded. A well is a paper step (`--color-paper-2`) inside a hairline.\n- Bands: a `--color-paper-2` band, or one `--color-ink` band with oat type, where the Didone reads sharpest; two a page at most, never a blue one.\n- Photographs: one at most, the face's world: a reading room, a book open on a desk, metal sorts in a case; it prints in ink on oat (the duotone) as a plate, square, inside a hairline, eight columns or the full container. Its caption names the setting beneath it; type never sits on it.\n- No texture, no mesh, no gradient behind type: the oat is a colour, not a paper scan.\n\n## Range\n\n- **Statement with guides:** one word or line at poster size with `--color-guide` hairlines at its real cap height, x-height and baseline, each named in the label style.\n- **Rows as a waterfall:** one line falling through sizes, each row its size in Geist Mono at left, hairlines between, every line cut to fit its row.\n- **Grid as a character set:** hairline cells across twelve columns, one lead cell four wide holding a glyph at display size; the current cell fills ink.\n- **Comparison and price list:** roman beside italic on the ink band, one passage each at reading size; the licence as a ruled table under the double rule, the price in Didone at `--text-display-s`.\n\n## Controls\n\n- The pair: an ink-filled rectangle with oat text beside a 1px ink-outlined one, both square, Geist 500, 48px tall.\n- A range is a 1px `--color-rule-2` track with a square ink thumb; a toggle is two square cells inside one ink hairline, the pressed one paper with a 2px ink rule beneath, so the ink fill stays the primary's. Inputs are square with the `--color-focus` ring.\n- Links carry a 1px ink-blue underline at 0.18em that thickens on hover. The blue stays under 5% of a screen: a link, the focus ring, the guides, one figure.\n\n## Motion\n\nNothing moves except state: an underline thickens, a cell fills, a sample takes the size and weight it was given. No reveal, no loop, nothing on arrival.\n\n## Voice\n\nEditorial, hand-set, lightly literary. Verbs over adjectives; name the face, the size, the number.\n\n## Do-nots\n\n- Never a heavy display head; bold turns the Didone into a fashion masthead. Heavier weights appear only as samples of a family.\n- Never an optical size under 72 on an `h1` or `h2`; fat hairlines are this theme's most common failure.\n- Never a warm accent, never cool paper: the signal is ink blue, the warmth comes from the oat.\n- Never a drawn book, page or device to show text; set the text itself at its size.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: var(--display-weight); letter-spacing: var(--tracking-display); line-height: 1.02; }\nh1, h2 { font-variation-settings: \"opsz\" var(--display-optical); }\nh3 { font-optical-sizing: auto; line-height: 1.15; }\n.btn { min-height: 48px; border: var(--rule-hair) solid var(--color-ink); border-radius: var(--radius-card); padding: 0 var(--space-lg); font-weight: 500; }\n.btn--primary { background: var(--color-ink); color: var(--color-paper); }\n.btn--secondary { background: transparent; color: var(--color-ink); }\n.guide { border-top: var(--rule-hair) solid var(--color-guide); }\n.rule--double { border: 0; border-top: 3px double var(--color-rule-2); }\ninput[type=\"range\"] { appearance: none; height: 1px; background: var(--color-rule-2); }\ninput[type=\"range\"]::-webkit-slider-thumb { appearance: none; width: 16px; height: 16px; background: var(--color-ink); border-radius: 0; }\n.photo > img { outline: var(--rule-hair) solid var(--color-rule); outline-offset: -1px; }\na { text-decoration-color: var(--color-accent); text-underline-offset: 0.18em; }\na:hover { text-decoration-thickness: 2px; }\n```"
  },
  {
   "name": "Spore",
   "slug": "spore",
   "genre": "atmospheric",
   "posture": "committed",
   "paper": {
    "band": "dark",
    "L": 15,
    "hue": 60
   },
   "display": {
    "class": "roman-serif",
    "face": "Young Serif"
   },
   "accent": {
    "band": "warm",
    "hue": 30
   },
   "keywords": [
    "grower",
    "mushroom",
    "fungi",
    "farm",
    "food",
    "producer",
    "fermentation",
    "wine",
    "natural wine",
    "wine bar",
    "bottle shop",
    "cellar",
    "preserves",
    "dark",
    "culture",
    "night market",
    "harvest",
    "subscription",
    "small batch"
   ],
   "material": "coffee-ground black with a warm grain, parchment ink, Young Serif over Instrument Sans, soft pills and grained wells, photographs lit by lamps and candles, one oyster pink",
   "photo": "warm con=6 exp=-4",
   "pictured": "Photographic, Stage hero",
   "swatches": [
    "oklch(15% 0.012 60)",
    "oklch(19% 0.014 58)",
    "oklch(93% 0.022 85)",
    "oklch(77% 0.09 30)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Young+Serif:wght@400;500;700&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap",
   "alternates": [
    {
     "face": "Spectral",
     "spec": "Spectral:wght@400;500;700"
    },
    {
     "face": "Vollkorn",
     "spec": "Vollkorn:wght@400;500;700"
    }
   ],
   "displaySpec": "Young+Serif:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(15% 0.012 60); --color-paper-2: oklch(19% 0.014 58); --color-paper-3: oklch(24% 0.02 50);\n  --color-ink: oklch(93% 0.022 85); --color-ink-2: oklch(84% 0.022 78); --color-muted: oklch(67% 0.02 70);\n  --color-rule: oklch(31% 0.016 60);\n  --color-accent: oklch(77% 0.09 30); --color-accent-2: oklch(86% 0.06 30); --color-accent-ink: oklch(15% 0.012 60); --color-focus: oklch(86% 0.06 30);\n  --font-display: \"Young Serif\", Georgia, serif; --font-body: \"Instrument Sans\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"Instrument Sans\", ui-sans-serif, system-ui, sans-serif;\n  --radius-card: 14px; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: 0 16px 40px oklch(8% 0.01 60 / 0.4);\n  --tracking-display: -0.012em;\n  --grain: 0.15; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: sepia(0.28) saturate(0.94) contrast(1.06) brightness(0.96); }",
   "text": "# Spore\n\nA cellar at night: coffee-ground black warmed toward brown, a warm grain on its wells, parchment Young Serif over Instrument Sans, soft pills, photographs lit only by lamps and candles, and one oyster-mushroom pink. It feels close and handmade because the warmth sits in the ground, the grain, the figures and one soft colour, never in drawn light. It is not a dark-mode template with a glow, nor a wellness label.\n\nOne dial, the colourway.\n\n| Colourway | Ground | Ink | Accent |\n| --- | --- | --- | --- |\n| `cellar` (default) | `oklch(15% 0.012 60)`, grain screened at 15% | parchment `oklch(93% 0.022 85)` | pink `oklch(77% 0.09 30)` |\n| `lab` | cream `oklch(94% 0.02 85)`, grain multiplied at 6% | `oklch(17% 0.015 60)` | pink `oklch(62% 0.13 30)` |\n| `head-torch` | `oklch(12% 0.008 60)`, grain at 15% | `oklch(93% 0.03 85)` | ochre `oklch(74% 0.13 80)` |\n\n## Type\n\n- **Display:** Young Serif 400, `--tracking-display`, line-height 1.02, sentence case, roman, one colour per head. Its one weight is the voice: hierarchy comes from size, never from bolding.\n- **Figures:** prices, days, hours and counts are Young Serif, lining, and may run past `--text-display` when one number is the section's reason; a price is the one figure that takes pink.\n- **Body:** Instrument Sans 400 and 500, line-height 1.55, in `--color-ink-2`. A second name after a product's (a grape, a vintage, a Latin name) is Instrument Sans italic, the outlier and the only italic.\n- **Labels, captions, table heads:** Instrument Sans 500 a step smaller, sentence case, `--color-muted`.\n\n## Surfaces\n\n- 1px `--color-rule` between rows; a 1.5px `--color-ink-2` edge on fields. Nothing else has a border.\n- Radii: pills on controls and chips, `--radius-card` on wells and photographs; inputs square.\n- Depth is the ground's three steps: paper, a grained `--color-paper-2` well, a `--color-paper-3` band. A state that is live now (tonight, the chosen row) lifts one step and takes a pink chip. `--shadow-card` only under a well that overlaps a photograph.\n- Photographs: the place after dark, close: racks, a pour, a candlelit counter, a glass; low warm light into shadow, never flash or daylight. `--radius-card` with a 1px ink ring at 8%; type on one sits on its dark side over a paper scrim at 45 to 65%.\n- Grain: the speck grain, screened at `--grain`, on wells and bands only; never under running text in a column or over a photograph.\n\n## Range\n\n- **One figure as the section:** a count or a price in Young Serif at two to four times `--text-display` on a grained well, its plain label beneath, beside two or three hairline rows that say what the number means.\n- **The week as a timetable:** Rows of day names in Young Serif at `--text-title`, the hours beside them, closed days dropped to muted, tonight's row lifted to paper-3 with its pink chip; a head block on columns 1 to 4 beside them.\n- **A list or price list:** ruled rows with the name in Young Serif, the second name in italic, the price flush right in pink; set three or five columns deep and it reads as the shelf.\n- **A grained band that holds a form:** paper-3 with the speck grain, the price large in pink beside square fields and the pink pill; or a statement in Young Serif at `--text-display` across ten columns.\n\n## Controls\n\n- The pair: a pink-filled pill with `--color-accent-ink` text, lightening to `--color-accent-2` on hover, beside a pill outlined in 1.5px `--color-ink-2`. Chips are pills; the chosen one fills pink.\n- Links are parchment with an underline that turns pink on hover; inputs are square with the 1.5px edge and the `--color-focus` ring.\n\n## Motion\n\nState only, in one frame: a chip selects, a row lifts, a pill lightens. Nothing reveals, nothing grows, nothing loops.\n\n## Voice\n\nA maker's log: the name, the day, the hour, the vintage, the price. No wellness, no mystique, no \"curated\".\n\n## Do-nots\n\n- Never a second hue; a green for \"in stock\" makes a garden centre.\n- Never drawn light as the mood (a beam, a pool, a glow behind a head); the light lives in the photographs.\n- Never a neutral or blue-black ground; every dark step tints toward hue 60.\n- Never pink running text or a pink outline; pink is a fill, a price or the focus.\n- Never photograph after photograph; between two pictures a figure, a timetable or a list in Young Serif.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: 400; letter-spacing: var(--tracking-display); line-height: 1.02; }\n.btn { border-radius: var(--radius-pill); padding: var(--space-sm) var(--space-lg); font-weight: 600; transition: background-color var(--dur-micro) var(--ease-out); }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--primary:hover { background: var(--color-accent-2); }\n.btn--secondary { background: transparent; color: var(--color-ink); box-shadow: inset 0 0 0 1.5px var(--color-ink-2); }\n.well { background: var(--color-paper-2); border-radius: var(--radius-card); }\n.figure { font-family: var(--font-display); font-variant-numeric: lining-nums; line-height: 0.86; }\n.grained { position: relative; isolation: isolate; }\n.grained::after { content: \"\"; position: absolute; inset: 0; z-index: var(--z-base); border-radius: inherit; pointer-events: none; opacity: var(--grain); mix-blend-mode: screen;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3CfeColorMatrix values='0 0 0 0 0.6 0 0 0 0 0.55 0 0 0 0 0.45 0 0 0 0.35 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\"); }\n```"
  },
  {
   "name": "Sport",
   "slug": "sport",
   "genre": "editorial",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 98,
    "hue": 250
   },
   "display": {
    "class": "display-condensed",
    "face": "Saira Condensed"
   },
   "accent": {
    "band": "chromatic-volt",
    "hue": 120
   },
   "keywords": [
    "running",
    "marathon",
    "race",
    "training",
    "fitness",
    "gym",
    "team",
    "league",
    "fixtures",
    "standings",
    "scoreboard",
    "athletics",
    "performance",
    "splits",
    "sportswear",
    "club",
    "match",
    "tournament"
   ],
   "material": "cool concrete paper, blue-black ink, uppercase Saira Condensed over Albert Sans, condensed figures and mono times, two-weight rules, one volt fill",
   "photo": "duotone ink paper con=20",
   "pictured": "Stat-Led, Poster hero",
   "swatches": [
    "oklch(98% 0.005 250)",
    "oklch(95% 0.006 250)",
    "oklch(16% 0.080 260)",
    "oklch(88% 0.200 120)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Saira+Condensed:wght@800&family=Albert+Sans:wght@400;500&family=JetBrains+Mono:wght@500&display=swap",
   "alternates": [
    {
     "face": "Oswald",
     "spec": "Oswald"
    },
    {
     "face": "Fjalla One",
     "spec": "Fjalla+One"
    }
   ],
   "displaySpec": "Saira+Condensed:wght@800",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(98% 0.005 250); --color-paper-2: oklch(95% 0.006 250); --color-paper-3: oklch(91.5% 0.007 250);\n  --color-ink: oklch(16% 0.080 260); --color-ink-2: oklch(22% 0.060 258); --color-muted: oklch(50% 0.020 250);\n  --color-rule: oklch(78% 0.008 250); --color-rule-2: oklch(36% 0.060 255);\n  --color-accent: oklch(88% 0.200 120); --color-accent-ink: oklch(16% 0.080 260); --color-accent-deep: oklch(58% 0.145 125);\n  --color-focus: oklch(58% 0.145 125); --color-slot: oklch(76% 0.07 258);\n  --font-display: \"Saira Condensed\", sans-serif; --font-body: \"Albert Sans\", ui-sans-serif, sans-serif;\n  --font-outlier: \"JetBrains Mono\", ui-monospace, monospace;\n  --radius-card: 4px; --radius-pill: 4px; --rule-hair: 1px; --rule-bar: 2px;\n  --shadow-card: none;\n  --tracking-display: -0.015em; --display-weight: 800;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: var(--color-accent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-paper); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.2); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-ink); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Sport\n\nA results-sheet material: cool concrete paper, blue-black ink, Saira Condensed 800 in capitals over an Albert Sans body, big condensed figures and JetBrains Mono times, hairlines and one heavier bar rule, and volt as the only colour. Volt is a fill: ink sits on it, and it never sets a letter on paper. Photographs print in the ink, like a race programme. It reads fast because of the condensed caps, the numbers and the action, never a slant or a gradient; it is not a sportswear advert and not a neon gaming page.\n\n## Type\n\n- **Display:** Saira Condensed 800, uppercase, `--tracking-display`, line-height 1.02, upright, roman. A true condensed design, so the caps stack without crowding, even at poster scale over a photograph; the speed is in the caps, never a slant.\n- **Body:** Albert Sans 400 and 500, sentence case.\n- **Figures:** at statement size (a distance, a field size, a price, a date) Saira Condensed 800 with `tabular-nums`, from `--text-display-s` up, the label in Albert Sans beneath. In columns and live data (times, splits, bibs) JetBrains Mono 500, a step or more larger than its label. Mono is a stopwatch, never a label or a head.\n- **Labels, captions, table heads, units:** Albert Sans 500 a step smaller, sentence case, untracked, `--color-muted`; on a volt fill every word is the ink.\n\n## Surfaces\n\n- Two rule weights, never boxed cards: `--rule-hair` in `--color-rule` rules rows and grids; the `--rule-bar` in `--color-rule-2` opens and closes a table and breaks a section.\n- Radius 4px on controls, inputs and photographs; no pills.\n- Depth from rules and paper steps, never shadows: a well is `--color-paper-2` under a bar rule.\n- Bands: a `--color-paper-2` band, or one `--color-ink` band with paper type; two a page at most, never a volt band.\n- Photographs: race photography at the runner's eye or lower: a pack mid-stride, legs and shoes on tarmac, a road climbing a valley side, a number being pinned on; hard daylight, the motion sharp, cropped tight, nobody posing. Printed in the ink on the paper (the `photo:` duotone), 4px radius, an inset ink hairline at 8%. Type on a photograph is paper over an ink scrim from its edge; a volt figure may hold a frame's corner with a fact (the mile, the time).\n- No texture, no gradient but a photograph's scrim, no hard-offset shadow.\n\n## Range\n\n- **The race in figures:** three or four of the prompt's numbers in condensed caps at display size under the bar rule, parted by hairlines, one at most sitting on a volt fill.\n- **A working control on the race's facts:** a pace or time planner on the ink band, the chosen time in mono at display size, every mile in a ruled grid that changes in place, the finish cell in volt.\n- **Results as a sheet:** the bar rule opening and closing a table of bibs and times in mono, the followed runner's row lifted a paper step and its latest split in volt.\n- **The course as stages:** start to finish as numbered stages on one bar rule, a condensed-cap title and one line each, the live stage on volt.\n\n## Controls\n\n- The control pair: a volt-filled block with ink text beside one bordered 2px in ink, both 4px, set in the display face's capitals with no added tracking; on a photograph the second takes paper.\n- Links grow a `--color-accent-deep` underline on hover (3:1 on paper); inputs are 4px with a 1px `--color-rule` border and the `--color-focus` ring.\n- The volt is always a fill under ink and under 5% of a screen: the primary control, an active row, one highlighted figure.\n\n## Motion\n\nNothing moves except state and live data: a deep-volt underline grows under a link on hover, a row lifts one paper step, a live split changes in place, never counting up. No reveal, no parallax.\n\n## Voice\n\nRace-briefing plain: the distance, the time, the place, as a marshal calls them. Imperative heads in capitals, sentence case below, numerals over words, verbs over adjectives.\n\n## Do-nots\n\n- Never slant or italicise the display; the upright condensed cap is the speed.\n- Never loosen the display tracking past zero, or tighten it until two capitals touch.\n- Never warm paper; the ground is cool concrete, hue 250.\n- Never volt type, a volt hairline on paper or a second accent; photographs print in the ink, never in their own colour.\n- Never a medal, trophy, podium or jersey texture, drawn or photographed; the race is the road and the runners.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: var(--display-weight); letter-spacing: var(--tracking-display); text-transform: uppercase; line-height: 1.02; }\n.figure { font: var(--display-weight) var(--text-display)/0.9 var(--font-display); font-variant-numeric: tabular-nums; }\n.time { font: 500 var(--text-2xl)/1 var(--font-outlier); font-variant-numeric: tabular-nums; }\n.btn { border: var(--rule-bar) solid transparent; border-radius: var(--radius-card); padding: var(--space-sm) var(--space-lg); font: var(--display-weight) var(--text-md)/1.25 var(--font-display); text-transform: uppercase; }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--secondary { border-color: var(--color-ink); color: var(--color-ink); }\n.well { background: var(--color-paper-2); border-top: var(--rule-bar) solid var(--color-rule-2); }\n.rule { border-top: var(--rule-bar) solid var(--color-rule-2); }\nth, td { border-top: var(--rule-hair) solid var(--color-rule); }\n.photo { border-radius: var(--radius-card); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n.scrim { background: linear-gradient(to top, color-mix(in oklab, var(--color-ink) 70%, transparent), transparent 60%); color: var(--color-paper); }\na:hover { text-decoration-color: var(--color-accent-deep); }\n::selection { background: var(--color-accent); color: var(--color-ink); }\n```"
  },
  {
   "name": "Squeeze",
   "slug": "squeeze",
   "genre": "playful",
   "posture": "drenched",
   "paper": {
    "band": "mid",
    "L": 41,
    "hue": 154
   },
   "display": {
    "class": "geometric-sans",
    "face": "Gabarito"
   },
   "accent": {
    "band": "warm",
    "hue": 56
   },
   "keywords": [
    "fruit",
    "food box",
    "grocer",
    "market",
    "delivery",
    "weekly",
    "seasonal",
    "farm shop",
    "subscription",
    "produce",
    "veg box",
    "cheerful",
    "family",
    "treats",
    "stall",
    "orchard",
    "local",
    "fresh"
   ],
   "material": "forest-green paper with real chroma, warm white ink, Gabarito 800 heads and figures over Manrope, soft rounded tiles a step lighter or deeper, fruit photographed bright and close, juicy peach controls",
   "photo": "natural vib=12 con=4",
   "pictured": "Bento Grid, Stage hero",
   "swatches": [
    "oklch(41% 0.100 154)",
    "oklch(47% 0.105 154)",
    "oklch(99% 0.005 90)",
    "oklch(83% 0.115 56)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Gabarito:wght@800&family=Manrope:wght@500;700&display=swap",
   "alternates": [
    {
     "face": "Jost",
     "spec": "Jost:wght@800"
    },
    {
     "face": "Afacad",
     "spec": "Afacad"
    }
   ],
   "displaySpec": "Gabarito:wght@800",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(41% 0.100 154); --color-paper-2: oklch(47% 0.105 154); --color-paper-3: oklch(34% 0.090 156);\n  --color-ink: oklch(99% 0.005 90); --color-ink-2: oklch(94% 0.020 120); --color-muted: oklch(90% 0.030 150); --color-rule: oklch(55% 0.100 154);\n  --color-accent: oklch(83% 0.115 56); --color-accent-2: oklch(74% 0.150 46); --color-accent-ink: oklch(30% 0.070 40); --color-focus: oklch(88% 0.14 85);\n  --color-card: oklch(97% 0.012 85); --color-card-ink: oklch(24% 0.05 160);\n  --font-display: \"Gabarito\", ui-sans-serif, system-ui, sans-serif; --font-body: \"Manrope\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: var(--font-display);\n  --radius-card: 24px; --radius-control: 16px; --radius-pill: 999px; --rule-hair: 1px; --rule-bar: 2px;\n  --shadow-card: 0 14px 32px -16px oklch(22% 0.05 160 / 0.5);\n  --tracking-display: -0.025em; --display-weight: 800;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 45%, transparent); color: var(--color-card-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(1.06) contrast(1.04); }",
   "text": "# Squeeze\n\nA market stall in colour: a forest-green ground with real chroma, warm white ink, Gabarito's round, heavy heads and figures over a sturdy Manrope, soft tiles a step lighter or deeper, fruit photographed bright and close, juicy peach controls and one warm-white card. It is cheerful because the green is the whole surface and the fruit is the colour on it; a price or a day set huge in Gabarito is as much the material as a crate of fruit. It is not a neutral grocery template with a green button, and not an organic label in serif and kraft.\n\n## Type\n\n- **Display:** Gabarito 800, `--tracking-display`, line-height 1.0, sentence case, one colour per head. Round, compact and heavy, so it takes the shared display scale without a cap; never under 700.\n- **Figures:** prices, dates and days in Gabarito 800 with tabular, lining numerals; a single figure may run three to four times the section head, tracked to -0.04em, with its unit at the same weight.\n- **Body:** Manrope 500, line-height 1.55, in `--color-muted`; links and row titles at 700. Three weights in all: 800, 700, 500.\n- **Labels, captions, table heads, meta:** Manrope 700 a step smaller, sentence case, untracked. Never mono, never uppercase.\n\n## Surfaces\n\n- Tiles, not cards: a tile is the ground one step lighter (`--color-paper-2`) at `--radius-card`, no border, no shadow; a sunk well takes `--color-paper-3`. A tile a visitor can choose sinks to `--color-paper-3` when chosen and takes a 3px `--color-accent` ring.\n- The one raised surface is the warm-white card (`--color-card`, `--color-card-ink` type, `--shadow-card`), once a page, for the thing a visitor pays for; inside it the focus ring takes `--color-card-ink`.\n- Rules at `--rule-bar` in `--color-rule`; only a rule between list rows is `--rule-hair`.\n- Bands: the page is green, so a band is the lighter or the deeper green (`--color-paper-2`, `--color-paper-3`); two a page at most, never a white, grey or peach band.\n- Photographs: fruit close in daylight, a crate from above, fruit held out, a heap on a stall; bright, the fruit filling the frame. `--radius-card`, no ring, no shadow; captions under in the label style; type on a photograph sits over a `--color-paper-3` scrim at 45 to 65%.\n- No texture: the green is a flat colour.\n\n## Range\n\n- A price, a size or a day set as one figure at statement size: Gabarito 800 in ink straight on the green, its unit at full weight, the head and one line beside it on the remaining columns. The green and the figure carry the screen alone.\n- A timetable of real dates as tiles or full-width rows: each date big in Gabarito, the weekday in the label style, the chosen one sunk to `--color-paper-3` and ringed in peach; a stall's chalkboard that works as a control.\n- A promise set as a statement on the deeper green band, Gabarito at display size across ten columns, one action under it.\n- Questions or plain terms as rows: Gabarito titles on the left, Manrope answers on the right, hair rules in `--color-rule` between.\n\n## Controls\n\n- The control pair: a peach-filled primary with `--color-accent-ink` text beside a 2px ink-outlined secondary, both at `--radius-control`, Manrope 700. Tags and chips are pills; nav links may be `--color-paper-2` pills.\n- Links are ink at 700, the underline turning peach on hover; inputs take a 2px `--color-rule` border at `--radius-control` and the `--color-focus` ring.\n- Peach stays on controls: the primary, a chosen chip or tile ring, a link's hover; `--color-accent-2` is the primary's pressed and hover step only. Never peach type and never a peach field.\n\n## Motion\n\nCheerful and quick, state only: a control presses 1px down at `--dur-micro`, a chosen tile rings at `--dur-short` on `--ease-out`, a choosable tile steps a green lighter on hover. No reveal, no parallax, no loop; nothing that cannot be pressed reacts.\n\n## Voice\n\nThe stall-holder's, out loud on a Thursday morning: the fruit, the day it comes, what ripe feels like in the hand. Short, warm sentences with the price said plainly; never gourmet, never a wellness pitch.\n\n## Do-nots\n\n- Never a neutral ground. White is for the one card; grey does not exist. The page is green.\n- Never a dull or greyed green; the ground keeps its chroma, or it turns to army surplus.\n- Never a weight under 500, a serif, or a mono figure: numbers are Gabarito.\n- Never a hairline border; a 1px rule lives only between list rows.\n- Never a dim photograph, and never one on every screen: the fruit is brightest when the green and the type get screens of their own.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: var(--display-weight); letter-spacing: var(--tracking-display); }\nh1, h2 { line-height: 1; }\n.figure { font: var(--display-weight) clamp(7rem, 16vw, 15rem)/0.85 var(--font-display); letter-spacing: -0.04em; font-variant-numeric: lining-nums tabular-nums; }\n.tile { background: var(--color-paper-2); border-radius: var(--radius-card); }\n.tile:has(:checked) { background: var(--color-paper-3); box-shadow: inset 0 0 0 3px var(--color-accent); }\n.card { background: var(--color-card); color: var(--color-card-ink); border-radius: var(--radius-card); box-shadow: var(--shadow-card); }\n.btn { border: var(--rule-bar) solid var(--color-ink); border-radius: var(--radius-control); padding: var(--space-sm) var(--space-lg); font: 700 var(--text-md)/1.25 var(--font-body); color: var(--color-ink); transition: translate var(--dur-micro) var(--ease-out), background-color var(--dur-micro) var(--ease-out); }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); border-color: var(--color-accent); }\n.btn--primary:hover { background: var(--color-accent-2); border-color: var(--color-accent-2); }\n.btn:active { translate: 0 1px; }\n.photo img { border-radius: var(--radius-card); }\n::selection { background: color-mix(in oklab, var(--color-accent) 45%, transparent); color: var(--color-card-ink); }\n```"
  },
  {
   "name": "Sticker",
   "slug": "sticker",
   "genre": "playful",
   "posture": "full-palette",
   "paper": {
    "band": "light",
    "L": 95.7,
    "hue": 82
   },
   "display": {
    "class": "display-heavy",
    "face": "Bowlby One SC"
   },
   "accent": {
    "band": "chromatic-magenta",
    "hue": 2
   },
   "keywords": [
    "stickers",
    "print",
    "merch",
    "shop",
    "maker",
    "creator",
    "diy",
    "craft",
    "vinyl",
    "packaging",
    "labels",
    "small business",
    "ecommerce",
    "fun",
    "loud",
    "pink",
    "cut",
    "ship",
    "order"
   ],
   "material": "warm off-white paper, warm black ink, Bowlby One SC over Sofia Sans, white die-cut borders on hard offset shadows, hot pink, lime and ink fills set with type",
   "photo": "natural vib=15 con=5",
   "pictured": "Bento Grid, Stage hero",
   "swatches": [
    "oklch(95.7% 0.013 82)",
    "oklch(92.8% 0.021 79)",
    "oklch(21% 0.011 81)",
    "oklch(56% 0.225 2)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Bowlby+One+SC:wght@400;500;700&family=Sofia+Sans:wght@400;600;700&display=swap",
   "alternates": [
    {
     "face": "Ultra",
     "spec": "Ultra:wght@400;500;700"
    },
    {
     "face": "Chango",
     "spec": "Chango:wght@400;500;700"
    }
   ],
   "displaySpec": "Bowlby+One+SC:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(95.7% 0.013 82); --color-paper-2: oklch(92.8% 0.021 79); --color-paper-3: oklch(99.4% 0.007 89);\n  --color-ink: oklch(21% 0.011 81); --color-ink-2: oklch(30% 0.013 78); --color-muted: oklch(50% 0.017 64);\n  --color-rule: oklch(89.7% 0.02 80); --color-white: oklch(99.5% 0.003 82);\n  --color-accent: oklch(56% 0.225 2); --color-accent-deep: oklch(49% 0.205 2); --color-accent-2: oklch(87.6% 0.179 119); --color-slot: oklch(95% 0.021 355);\n  --color-accent-ink: oklch(99.5% 0.003 82); --color-focus: oklch(56% 0.225 2);\n  --font-display: \"Bowlby One SC\", \"Arial Black\", sans-serif; --font-body: \"Sofia Sans\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"Sofia Sans\", ui-sans-serif, system-ui, sans-serif;\n  --radius-card: 18px; --radius-pill: 999px; --rule-hair: 1px; --rule-bar: 2px;\n  --shadow-card: 5px 6px 0 var(--color-ink); --shadow-press: 1px 1px 0 var(--color-ink);\n  --tracking-display: 0.005em; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: var(--color-accent-2); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(1.08) contrast(1.05); }",
   "text": "# Sticker\n\nA print shop's material: a warm off-white sheet, warm black ink, Bowlby One SC capitals over Sofia Sans, hot pink and lime fills, every raised surface edged in a thick white die-cut on a hard offset shadow. It feels loud and handmade because the depth is printed and the colours are fills, never tints. It is not a soft pastel shop with blurred shadows, and not a cartoon toy page.\n\nTwo colourways.\n\n| Colourway | Paper, ink, fills |\n| --- | --- |\n| `sheet` (default) | the block above |\n| `vinyl` | ground `oklch(21% 0.011 81)`, cards `oklch(25.5% 0.013 72)`, ink `oklch(95.7% 0.013 82)`, rule `oklch(33% 0.016 75)`; pink and lime unchanged, the borders still white |\n\n## Type\n\n- **Display:** Bowlby One SC 400, capitals only by design, `--tracking-display`, line-height 1.02. It is wide and heavy, so the `h1` caps at 4.5rem and section heads at 3.25rem. Never a paragraph.\n- **Figures:** prices, counts and step numbers set in Bowlby, and a lone figure on a fill may run to 12rem; it is the loudest thing the theme owns, so one a screen.\n- **Body:** Sofia Sans 400 and 600, line-height 1.5, `tabular-nums`.\n- **Labels, tags, captions, table heads:** Sofia Sans 700 a step smaller, sentence case, untracked, `--color-muted`. No third face: the outlier token is Sofia Sans.\n\n## Surfaces\n\n- The die-cut: a raised surface (a card, a fill that holds a fact, a tag, a photograph, the primary control) carries a 6px `--color-white` border and `--shadow-card`, a hard offset with no blur. Surfaces that are the sheet itself (a table, a band) stay borderless, parted by the dashed rule.\n- A raised surface may tilt between -6 and 6 degrees, never all one way; tables and inputs stay square.\n- Radii: `--radius-card` on cards, 22px on photographs, pills on controls and tags; a `--rule-bar` dashed `--color-rule` is the divider and the edge of a drop zone.\n- Bands: a `--color-paper-2` band, a `--color-ink` band with paper type, or one lime field with ink type; two a page at most.\n- Photographs: the product in use or held to the lens, close, colour kept loud; 22px radius inside the white die-cut, one a screen tilted 3 degrees or less. A tag may overlap a corner with a fact; type never sits on a picture.\n- No texture, no gradient behind type: depth is the hard offset alone.\n\n## Range\n\n- **Facts as die-cut fills:** a Bento whose tiles are pink, lime, ink and white fills, each one fact in Bowlby with one Sofia line, edged white on the hard shadow and tilted a degree or two in alternate directions; the lead tile carries the lone figure.\n- **Steps as stuck-down cards:** three or four `<ol>` cards in a row, the numeral in Bowlby on a lime disc, the cards tilted against each other and overlapping the dashed rule they sit on.\n- **A working control on the lime field:** a stepper, a running total in Bowlby and a bar that fills toward a threshold the prompt gave, on a white die-cut card beside a dashed price ladder.\n- **A statement in Bowlby on the ink band**, ten columns wide, with one pink or lime tag stuck across its corner carrying the fact it argues.\n\n## Controls\n\n- The control pair: a pink pill with a 5px white ring and `--shadow-card`, beside a ghost pill with an inset 2px ink border. Chips are pills with a 2px inset rule, the chosen one ink-filled.\n- Links are ink with a pink underline on hover; inputs take a 2px ink edge at `--radius-card`.\n- Colour in thirds: pink for the fills that act (the primary, a price), lime for the fills that mark (a tag, a count, a highlight), ink for the type.\n\n## Motion\n\nSticker physics: a hover lifts a clickable raised surface 2px and turns it a degree; a press pushes it onto its shadow. `--dur-micro` on `--ease-out`, nothing on scroll.\n\n## Voice\n\nCheerful and exact: the price, the quantity, the size, the ship day. It sounds like the person at the cutter.\n\n## Do-nots\n\n- Never a soft blurred drop under a raised surface; the shadow is a hard offset or there is no shadow.\n- Never a die-cut border thinner than 4px, or in any colour but white.\n- Never pink text on the paper; pink is a fill with white on it.\n- Never a drawn sticker, mascot or doodle; the die-cut edges a real surface, a fact or a photograph, never a shape drawn to stand for a design.\n- Never a photograph that only stands near the subject (a bottle, a stapler, a pencil pot); without the product's own pictures, the fills carry the page.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: 400; letter-spacing: var(--tracking-display); line-height: 1.02; }\nh1 { font-size: min(var(--text-display), 4.5rem); } h2 { font-size: min(var(--text-section), 3.25rem); }\n.diecut { border: 6px solid var(--color-white); border-radius: var(--radius-card); box-shadow: var(--shadow-card); }\n.diecut--photo { border-radius: 22px; overflow: hidden; background: var(--color-slot); }\n.btn { display: inline-flex; align-items: center; height: 52px; padding: 0 var(--space-lg); border-radius: var(--radius-pill); font-weight: 700; font-size: var(--text-md); color: var(--color-ink); box-shadow: inset 0 0 0 2px var(--color-ink); }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); box-shadow: 0 0 0 5px var(--color-white), 5px 6px 0 var(--color-ink); transition: translate var(--dur-micro) var(--ease-out), box-shadow var(--dur-micro) var(--ease-out); }\n.btn--primary:hover { background: var(--color-accent-deep); }\n.btn--primary:active { translate: 4px 5px; box-shadow: 0 0 0 5px var(--color-white), var(--shadow-press); }\n.fill { border: 6px solid var(--color-white); border-radius: var(--radius-card); box-shadow: var(--shadow-card); background: var(--color-accent); color: var(--color-accent-ink); }\n.rule { border-top: var(--rule-bar) dashed var(--color-rule); }\n::selection { background: var(--color-accent-2); color: var(--color-ink); }\n```"
  },
  {
   "name": "Studio",
   "slug": "studio",
   "genre": "editorial",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 97.2,
    "hue": 215
   },
   "display": {
    "class": "roman-serif",
    "face": "Hedvig Letters Serif"
   },
   "accent": {
    "band": "warm",
    "hue": 52
   },
   "keywords": [
    "design studio",
    "creative studio",
    "branding",
    "brand identity",
    "art direction",
    "agency",
    "portfolio",
    "case study",
    "selected work",
    "editorial design",
    "typography",
    "creative direction",
    "graphic design",
    "considered",
    "curatorial"
   ],
   "material": "cool studio-white proof paper with an ink dot grid and grain, blue-black ink, Hedvig Letters Serif heads over Geist, crop marks on every printed piece, orange construction guides, the work photographed in true colour, one cadmium-orange signal",
   "photo": "natural",
   "pictured": "Portfolio Index, Ledge hero",
   "swatches": [
    "oklch(97.2% 0.006 215)",
    "oklch(94% 0.009 215)",
    "oklch(16% 0.032 250)",
    "oklch(68% 0.172 50)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Hedvig+Letters+Serif:wght@400;500;700&family=Geist:wght@400;500&family=Sofia+Sans+Extra+Condensed:wght@500&display=swap",
   "alternates": [
    {
     "face": "Cormorant",
     "spec": "Cormorant:wght@400;500;700"
    },
    {
     "face": "Marcellus",
     "spec": "Marcellus:wght@400;500;700"
    }
   ],
   "displaySpec": "Hedvig+Letters+Serif:wght@400;500;700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(97.2% 0.006 215); --color-paper-2: oklch(94% 0.009 215); --color-paper-3: oklch(90.5% 0.011 215); --color-paper-hi: oklch(99% 0.004 215);\n  --color-ink: oklch(16% 0.032 250); --color-ink-2: oklch(34% 0.022 245); --color-muted: oklch(49% 0.018 240);\n  --color-rule: oklch(84% 0.010 225);\n  --color-accent: oklch(68% 0.172 50); --color-accent-ink: oklch(16% 0.032 250); --color-focus: oklch(52% 0.15 48);\n  --color-dot: color-mix(in oklab, var(--color-ink) 20%, transparent); --color-mark: color-mix(in oklab, var(--color-ink) 72%, transparent);\n  --font-display: \"Hedvig Letters Serif\", ui-serif, Georgia, serif; --font-body: \"Geist\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"Sofia Sans Extra Condensed\", \"Arial Narrow\", ui-sans-serif, sans-serif;\n  --radius-card: 3px; --radius-pill: 3px; --rule-hair: 1px;\n  --shadow-card: none;\n  --shadow-sheet: 1px 2px 0 color-mix(in oklab, var(--color-ink) 7%, transparent), 10px 18px 36px -14px color-mix(in oklab, var(--color-ink) 32%, transparent);\n  --tracking-display: -0.022em; --display-weight: 400;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }",
   "text": "# Studio\n\nA design studio's proof sheet, caught mid-build: cool studio-white paper with an ink dot grid and a fine grain, blue-black ink, Hedvig Letters Serif for the heads (a contemporary serif with a calligraphic hand in its joins), a clean Geist body, crop marks at the corners of every printed piece, and one cadmium orange that both fills the action and draws the construction: metric guides, clear-space boxes, redlines. It reads as considered because the type is shown being measured. It is not a warm cream portfolio with a terracotta accent, and not a grey minimal template.\n\n## Type\n\n- **Display:** Hedvig Letters Serif 400, its one weight, `--tracking-display`, line-height 0.98 to 1.04, sentence case, `font-optical-sizing: auto`. The hand holds from a 200px wordmark down to a 25px item title (tracking -0.005em there). Heads, figures and the wordmark only.\n- **Body:** Geist 400 and 500, line-height 1.55, ink-2 for running text.\n- **Labels, captions, guide readouts:** Geist 500 a step smaller, sentence case, `--color-muted`, tabular figures for any measurement. No mono.\n- **Specimen face:** Sofia Sans Extra Condensed 500, only inside a specimen that shows an alternative system; never a head or label of the page itself.\n\n## Surfaces\n\n- The ground is a generated proof, never a picture: a 24px radial-gradient dot grid in `--color-dot` under an `feTurbulence` grain (`--grain`), on the hero, nav and footer, masked to fade before the next section; the rest of the page is clean paper.\n- Crop marks on every printed piece (a sheet, a photograph, a card, a control, a focused field): eight 1px `--color-mark` ticks drawn with background gradients on a `::before`, set off the corners by a small gap, larger on a sheet. Registration targets may sit at a sheet's sides.\n- Orange draws construction: 1px `--color-accent` guides at the font's real ascender, cap height, x-height, baseline and descender with their readouts in the label voice, a clear-space box in x units, redlines with dimensions. Rules only, never orange type.\n- Two rules: 1px `--color-rule` between rows; 1px `--color-ink` opening a set. Radius 3px.\n- One shadow, for paper objects only (a card, a sheet), lit from the top left: `--shadow-sheet`. Everything else lies flat.\n- Bands: paper-2, or one ink band with paper type; never an orange field.\n- Photographs: the work where it is used, level, daylight, verticals straight, true colour, crop-marked, a ratio redline beside it; never a mockup.\n\n## Range\n\n- **A wordmark under construction:** the name set huge in Hedvig with its metric guides, clear-space box and readouts on the dot grid; the pointer measures a letter's advance in font units.\n- **Systems as specimen cards:** two or three alternatives as crop-marked cards (face line, `Aa Gg Rr 0123456789`, hex swatches) that switch one board set by type, colour or grid.\n- **An index that opens:** rows under an ink rule, Hedvig at item size, each opening into a case with its photograph held at a stated ratio.\n- **A size test:** one line at falling sizes (banner, poster, ticket), each on its own orange guides with its live size beside it.\n\n## Controls\n\n- Printed controls: a 1px ink border at 2px radius, a second rule inset 2px inside it, crop marks at the corners that open slightly on hover; the primary is filled orange with ink text. Geist 500, 48px.\n- Fields: 3px, a 1px `--color-muted` border, crop marks appear on focus. Links take an orange underline on hover.\n- Orange fill stays on the one action; orange lines are construction and may be many but thin.\n\n## Motion\n\nGuides draw in once along their length. A set of systems may turn every few seconds while in view and stops on any choice. State changes at `--dur-short` on `--ease-out`. Reduced motion: the full construction, still.\n\n## Voice\n\nSpare and exact, a little literary. Verbs over adjectives; name the work, the institution, the surface it lives on, the measurement. Never \"creative solutions\" or \"brands brought to life\".\n\n## Do-nots\n\n- Never Hedvig in running text, never the specimen face outside a specimen.\n- Never an orange flood, orange type or a second warm colour.\n- Never warm paper; the ground is cool, hue 215.\n- Never a guide that is not true to the font's metrics or a dimension that is not the real one.\n- Never the dot grid behind a whole page or running text.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: var(--display-weight); letter-spacing: var(--tracking-display); color: var(--color-ink); font-optical-sizing: auto; line-height: 1.0; }\n.proof { background-image: var(--grain), radial-gradient(circle at 1px 1px, var(--color-dot) 1px, transparent 1.4px); background-size: 160px 160px, 24px 24px; }\n.crop { position: relative; --l: 8px; --o: 12px; }\n.crop::before { content: \"\"; position: absolute; inset: calc(-1 * var(--o)); pointer-events: none; background: linear-gradient(var(--color-mark), var(--color-mark)) 0 var(--o) / var(--l) 1px no-repeat, linear-gradient(var(--color-mark), var(--color-mark)) var(--o) 0 / 1px var(--l) no-repeat; }\n.btn { border: var(--rule-hair) solid var(--color-ink); border-radius: 2px; min-height: 48px; padding: 0 var(--space-lg); font-weight: 500; color: var(--color-ink); }\n.btn::after { content: \"\"; position: absolute; inset: 2px; border: var(--rule-hair) solid var(--color-mark); }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.guide { height: var(--rule-hair); background: var(--color-accent); }\n.set { border-top: var(--rule-hair) solid var(--color-ink); } .set > * { border-bottom: var(--rule-hair) solid var(--color-rule); }\n```"
  },
  {
   "name": "Terminal",
   "slug": "terminal",
   "genre": "atmospheric",
   "posture": "committed",
   "paper": {
    "band": "dark",
    "L": 12.5,
    "hue": 150
   },
   "display": {
    "class": "mono",
    "face": "Martian Mono"
   },
   "accent": {
    "band": "chromatic-green",
    "hue": 142
   },
   "keywords": [
    "cli",
    "terminal",
    "shell",
    "command-line",
    "tui",
    "self-hosted",
    "open-source",
    "binary",
    "ssh",
    "sysadmin",
    "devops",
    "homelab",
    "install script",
    "package manager",
    "repl",
    "dotfiles",
    "developer tool",
    "phosphor"
   ],
   "material": "a near-black ground with a green cast in three lightness steps, pale phosphor ink and one bright phosphor signal with a dim wash of itself, every glyph Martian Mono with heads wide and text narrow, and pictures printed in the page's own glyphs: a photograph rendered as a grid of characters taken from the product's own text, dim cells small, bright cells full, stirred by the cursor",
   "photo": "duotone paper accent con=20",
   "pictured": "Session, Split hero",
   "swatches": [
    "oklch(12.5% 0.012 150)",
    "oklch(16% 0.016 150)",
    "oklch(94% 0.03 140)",
    "oklch(87% 0.2 142)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Martian+Mono:wght@400;500;600;700&display=swap",
   "alternates": [
    {
     "face": "DM Mono",
     "spec": "DM+Mono:wght@400;500;600;700"
    },
    {
     "face": "Spline Sans Mono",
     "spec": "Spline+Sans+Mono:wght@400;500;600;700"
    }
   ],
   "displaySpec": "Martian+Mono:wght@400;500;600;700",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(12.5% 0.012 150); --color-paper-2: oklch(16% 0.016 150); --color-paper-3: oklch(20.5% 0.022 150);\n  --color-ink: oklch(94% 0.03 140); --color-ink-2: oklch(82% 0.05 142); --color-muted: oklch(64% 0.06 145);\n  --color-rule: oklch(27% 0.028 148); --color-rule-2: oklch(38% 0.045 146);\n  --color-accent: oklch(87% 0.2 142); --color-accent-ink: oklch(14% 0.02 150); --color-focus: oklch(87% 0.2 142);\n  --color-accent-wash: oklch(23% 0.06 145);\n  --glyph-0: oklch(30% 0.06 146); --glyph-1: oklch(38% 0.08 145); --glyph-2: oklch(47% 0.11 144); --glyph-3: oklch(57% 0.14 143);\n  --glyph-4: oklch(67% 0.17 142); --glyph-5: oklch(77% 0.19 142); --glyph-6: oklch(86% 0.2 141); --glyph-7: oklch(94% 0.12 138);\n  --font-display: \"Martian Mono\", ui-monospace, monospace; --font-body: var(--font-display); --font-outlier: var(--font-display);\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --shadow-card: none;\n  --tracking-display: -0.02em; --display-weight: 500; --stretch-display: 112.5%; --stretch-body: 87.5%;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: var(--color-accent); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.2); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: var(--color-paper); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Terminal\n\nThe page is the terminal surface, and its pictures are printed in type. A near-black ground with a green cast, pale phosphor ink, one bright phosphor green and a dim wash of it for what is added or selected, and Martian Mono for every glyph: heads wide, text narrow. A picture is printed as a grid of characters from the product's own text. It reads as a tool made by people who live in a shell. It is not the CRT costume and not a dark product page holding a screenshot of a terminal.\n\n## Type\n\n- **Every glyph is Martian Mono,** in three weights at most: 400, 500, 700. Display 500 at `--stretch-display`, line-height 1.12, `h1` at most 3.75rem in two or three lines. Body 400 at `--stretch-body`, 15 to 16px, line-height 1.65. Labels and meta a step smaller in `--color-muted`, sentence case, untracked.\n- **Figures** set wide and light against the narrow text: 400 at `--stretch-display` from `--text-display-s` up, tabular, the unit or a `#` comment beneath in `--color-muted`.\n- Prompt glyphs (`$`, `~ $`) in `--color-muted` mark real commands and only those; arguments in a reference take the accent.\n- Martian Mono has no box-drawing or block glyphs. Diagrams are typed in `+ - |` and wordmarks printed as glyph pictures, so no fallback face slips into a line.\n\n## Surfaces\n\n- One hue, a ramp of lightness: ground, `--color-paper-2` for a session or an install well, `--color-paper-3` for hover and selection. Raised surfaces take a 1px `--color-rule` border, square, never a shadow; `--color-rule-2` is the firmer line under a table head or a diff's file header.\n- Rules: 1px `--color-rule` between sections, rows and tabs.\n- **Pictures as glyphs:** a picture with a strong silhouette on black, reduced to a grid of brightness levels (about 130 columns, cells 1.85 times as tall as wide) and drawn on a canvas, each lit cell one character of the product's text in `--glyph-0` to `--glyph-7`, dim cells at 62% size; a static `<pre>` stands in without script. One or two a page, big.\n- When a glyph grid cannot be made, one photograph stands in, in the `photo:` duotone with a 1px `--color-rule` border: the machines themselves, never a screen showing an interface.\n- No scanline, glow, bezel, title bar or traffic lights.\n\n## Range\n\n- **A comparison as a diff:** a unified diff across ten or twelve columns, a `--- a/` and `+++ b/` header over a `--color-rule-2` line, removed lines in `--color-muted` behind `-`, added lines in ink on `--color-accent-wash` behind a green `+`, a gutter of line numbers in `--color-rule-2`.\n- **Figures as a tool's output:** three or four of the prompt's numbers at display size, wide and light, parted by vertical rules, each labelled by a `# comment` beneath, as `wc` or `du` would print them.\n- **The session at size:** a session in a `--color-paper-2` well across eight columns or more, typed once, its output lighting a `+ - |` diagram beside it.\n- **A reference as rows:** a command per row at `--text-title`, wide, its arguments in the accent, its line on the right, like a man page's synopsis; or a table of hosts, flags or exit codes.\n\n## Controls\n\n- Primary: an accent block with `--color-accent-ink` text, square. Secondary: a 1px `--color-ink-2` border. Hover and state switch in `steps(1)`.\n- Install lines: a `--color-paper-2` well with tabs (brew, cargo, curl) underlined in the accent, the command at `--text-lg`, and a 16px copy icon at the right that turns into a tick in the accent for 1.4s.\n- Links in `--color-ink-2`, underlined dotted, accent on hover; a selected row or tab takes `--color-accent-wash`.\n\n## Motion\n\nStepped where it is state, alive where it is a picture: a glyph picture resolves row by row from noise over about 1.5s, once, and under the cursor its cells flare to the accent, then settle. A session types itself once when it enters the view. A caret blinks five times and holds. Reduced motion shows every final state.\n\n## Voice\n\nCommands, flags, paths and exit codes. Declarative and short: name the command, never the adjective.\n\n## Do-nots\n\n- Never a proportional face, and never a box-drawing glyph from a fallback font.\n- Never a second hue: no amber, no cyan, no red for a removed line.\n- Never a rounded corner, a pill or a soft card, and never a light section.\n- Never more than one photograph, and only where glyphs cannot be made.\n\n## Build hint\n\n```css\nbody { font-stretch: var(--stretch-body); font-variant-numeric: tabular-nums; }\nh1, h2, h3 { font-weight: var(--display-weight); font-stretch: var(--stretch-display); letter-spacing: var(--tracking-display); line-height: 1.12; }\n.figure { font-weight: 400; font-stretch: var(--stretch-display); font-size: var(--text-display); line-height: 1; }\n.art { position: relative; } .art canvas { position: absolute; inset: 0; }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); border-radius: 0; transition: background-color var(--dur-micro) steps(1); }\n.well { background: var(--color-paper-2); border: var(--rule-hair) solid var(--color-rule); }\n.diff .add { background: var(--color-accent-wash); color: var(--color-ink); } .diff .add::before { content: \"+\"; color: var(--color-accent); }\n.diff .del { color: var(--color-muted); } .diff .del::before { content: \"-\"; }\n```\n\nTo make a glyph picture: crop the subject, autocontrast, resize to `cols` by `round(cols * h / w / 1.85)`, quantise brightness to levels 0 to 8 (0 is blank), and ship the rows as strings; the canvas sets each lit cell's glyph from the product text in order and its colour from `--glyph-(level - 1)`."
  },
  {
   "name": "Terrazzo",
   "slug": "terrazzo",
   "genre": "modern-minimal",
   "posture": "restrained",
   "paper": {
    "band": "light",
    "L": 96,
    "hue": 82
   },
   "display": {
    "class": "geometric-sans",
    "face": "Syne"
   },
   "accent": {
    "band": "warm",
    "hue": 38
   },
   "keywords": [
    "materials",
    "library",
    "architects",
    "samples",
    "catalogue",
    "surfaces",
    "stone",
    "timber",
    "terrazzo",
    "ceramic",
    "tile",
    "interiors",
    "interiors studio",
    "showroom",
    "specification",
    "swatches",
    "supplier",
    "drawer",
    "photography",
    "tactile"
   ],
   "material": "off-white paper, white card surfaces ruled in ink over a hard offset, wide Syne heads over Onest, JetBrains Mono for codes and millimetres, surfaces photographed flat-on in true colour, rust the one signal",
   "photo": "natural con=4",
   "pictured": "Sample Drawer, Ledge hero",
   "swatches": [
    "oklch(96% 0.009 82)",
    "oklch(92% 0.012 82)",
    "oklch(16% 0.006 60)",
    "oklch(53% 0.15 38)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Syne:wght@700&family=Onest:wght@400;500&family=JetBrains+Mono:wght@500&display=swap",
   "alternates": [
    {
     "face": "League Spartan",
     "spec": "League+Spartan:wght@700"
    },
    {
     "face": "Geologica",
     "spec": "Geologica:wght@700"
    }
   ],
   "displaySpec": "Syne:wght@700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(96% 0.009 82); --color-paper-2: oklch(92% 0.012 82); --color-paper-3: oklch(87.5% 0.014 80);\n  --color-plate: oklch(99.5% 0.003 82);\n  --color-ink: oklch(16% 0.006 60); --color-ink-2: oklch(27% 0.006 60); --color-muted: oklch(46% 0.01 60);\n  --color-rule: oklch(81% 0.012 80);\n  --color-accent: oklch(53% 0.15 38); --color-accent-soft: oklch(91% 0.035 45); --color-accent-ink: oklch(99.5% 0.003 82); --color-focus: oklch(50% 0.16 38);\n  --font-display: \"Syne\", ui-sans-serif, sans-serif; --font-body: \"Onest\", ui-sans-serif, sans-serif;\n  --font-outlier: \"JetBrains Mono\", ui-monospace, monospace;\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 2px;\n  --shadow-card: 14px 14px 0 var(--color-paper-3); --shadow-card-hover: 14px 14px 0 var(--color-ink);\n  --tracking-display: -0.025em; --display-weight: 700;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 25%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: contrast(1.04); }",
   "text": "# Terrazzo\n\nA materials library's specification voice: off-white paper, near-black ink, wide Syne heads over a plain Onest body, JetBrains Mono for the codes and the millimetres, and white card surfaces ruled in 2px ink over a hard offset, holding the surfaces themselves photographed flat-on and close. Controls are ink; colour arrives only in aggregate, in the stone, timber, terrazzo and glaze the photographs show, with rust as the one signal. It is organised like a sample drawer and reads like a spec sheet. It is not a pastel lifestyle page and not confetti.\n\nThree colourways.\n\n| Colourway | Paper and ink | Signal and controls |\n| --- | --- | --- |\n| **Off-white** (default) | the tokens above | rust; ink controls |\n| **Black** | `oklch(14% 0.005 60)` under bone ink `oklch(96% 0.01 80)`; cards stay white | rust lifted to `oklch(68% 0.14 40)`; bone controls with ink text |\n| **Stone** | warm grey `oklch(85% 0.012 80)` under the same ink | rust; ink controls |\n\n## Type\n\n- **Display:** Syne 700, `--tracking-display`, line-height 1.0, sentence case. The face sets wide, so heads stay short rather than drop a step; 800 turns clumsy and is never used. A figure at display size takes -0.04em.\n- **Body:** Onest 400 and 500, line-height 1.5. Three weights a page: 400, 500, 700.\n- **Labels, captions, table heads:** Onest 500 a step smaller, sentence case, untracked.\n- **Codes and measures:** JetBrains Mono 500 for a sample code (`ST-0412`), a size in millimetres, a count in a table; the size of the text beside it, never a label or a head.\n\n## Surfaces\n\n- Rules: `--rule-bar` ink on the top of a table, along a band's edge and around a card; `--rule-hair` in `--color-rule` between rows. Radius 0 everywhere.\n- Cards: `--color-plate` inside a `--rule-bar` ink border over the hard `--shadow-card` (paper-3, no blur), the page's one container; nothing else casts. A linked card swaps its offset to ink on hover.\n- Bands: a `--color-ink` band with paper text, or a `--color-paper-2` band; never a coloured field, two a page at most.\n- Photographs: the surface itself, flat-on and close in even daylight, so grain, chips, veins and joints read near one to one; a set of four runs as a true set at one ratio. True colour, a little sharpened. Each sits in a card, edge to edge with its caption beneath naming the family and the finish; type never sits on a photograph.\n- No texture and nothing drawn on the paper: the surfaces in the photographs are the pattern.\n\n## Range\n\n- **Specification table:** the stock as a full-width table under a `--rule-bar` ink rule: the code and the size in mono, the surface's name in Onest 500 at title size, family and finish in muted; a hovered or selected row takes `--color-accent-soft` and a rust code.\n- **Figure on the ink band:** the library's one big number in Syne at twice `--text-display`, paper on ink, with the families or the terms set beside it as a short ruled list.\n- **Steps on rules:** a real ordered list hung from hairlines, each numeral in Syne at section size, the stage in Onest 500 and one line beside it.\n- **Form as a request card:** the booking on a white card with its hard offset, inputs square on the plate colour, choices as square cells joined edge to edge, the checked cell ink with paper text.\n\n## Controls\n\n- An ink-filled primary with paper text beside a `--rule-bar` inset ink outline, both square, Onest 500. On the ink band the primary turns plate with ink text.\n- Links are ink with a hairline underline that turns rust on hover; inputs are square on `--color-plate` with a 1px ink border.\n- Rust reaches a code, a selected row or chip, a hover underline and the focus ring; colour otherwise comes only from the photographs.\n\n## Motion\n\nStill. A linked card swaps its offset from paper-3 to ink over `--dur-micro`; a filtered row leaves without animation.\n\n## Voice\n\nA catalogue's plainness: the family, the finish, the code, the size at one to one. Never sells the feeling of stone.\n\n## Do-nots\n\n- Never a drawn chip, speck or confetti; a surface's colour comes from its photograph.\n- Never a photograph as a background or under type; it lives in a card.\n- Never a coloured primary on off-white paper; controls are ink.\n- Never a rounded corner, on a card, a control or a photograph.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 700; line-height: 1; }\n.btn { border-radius: 0; padding: var(--space-md) var(--space-lg); font-weight: 500; color: inherit; }\n.btn--primary { background: var(--color-ink); color: var(--color-paper); }\n.btn--secondary { box-shadow: inset 0 0 0 var(--rule-bar) currentColor; }\n.card { background: var(--color-plate); border: var(--rule-bar) solid var(--color-ink); box-shadow: var(--shadow-card); }\na.card { transition: box-shadow var(--dur-micro) var(--ease-out); }\na.card:hover { box-shadow: var(--shadow-card-hover); }\n.band--ink { background: var(--color-ink); color: var(--color-paper); }\n.band--ink .btn--primary { background: var(--color-plate); color: var(--color-ink); }\n.spec { border-top: var(--rule-bar) solid var(--color-ink); } .spec tr:hover { background: var(--color-accent-soft); }\n.code { font-family: var(--font-outlier); font-weight: 500; font-variant-numeric: tabular-nums; }\n::selection { background: color-mix(in oklab, var(--color-accent) 25%, transparent); }\n```"
  },
  {
   "name": "Ultraviolet",
   "slug": "ultraviolet",
   "genre": "modern-minimal",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 95,
    "hue": 300
   },
   "display": {
    "class": "geometric-sans",
    "face": "Outfit"
   },
   "accent": {
    "band": "cool",
    "hue": 290
   },
   "keywords": [
    "music",
    "audio",
    "stems",
    "remix",
    "dj",
    "producer",
    "player",
    "streaming",
    "tempo",
    "playlist",
    "creator",
    "app",
    "consumer",
    "lowercase",
    "violet",
    "sound",
    "beats",
    "recording studio"
   ],
   "material": "lavender paper or a violet-black night, Outfit set lowercase over Onest, hairline pills, one saturated violet in two strengths, photographs pulled into the violet",
   "photo": "tint accent con=10",
   "pictured": "Workbench, Stage hero, in the night colourway",
   "swatches": [
    "oklch(95% 0.02 300)",
    "oklch(92% 0.03 300)",
    "oklch(18% 0.02 300)",
    "oklch(50% 0.25 290)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Outfit:wght@300;500&family=Onest:wght@400&family=JetBrains+Mono:wght@400;500;700&display=swap",
   "alternates": [
    {
     "face": "Red Hat Text",
     "spec": "Red+Hat+Text:wght@300;500"
    },
    {
     "face": "League Spartan",
     "spec": "League+Spartan:wght@300;500"
    }
   ],
   "displaySpec": "Outfit:wght@300;500",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(95% 0.02 300); --color-paper-2: oklch(92% 0.03 300); --color-paper-3: oklch(89% 0.035 300);\n  --color-ink: oklch(18% 0.02 300); --color-ink-2: oklch(28% 0.03 300); --color-muted: oklch(46% 0.05 300);\n  --color-rule: oklch(84% 0.04 300); --color-rule-2: oklch(70% 0.08 295);\n  --color-accent: oklch(50% 0.25 290); --color-accent-deep: oklch(43% 0.22 290); --color-accent-soft: oklch(86% 0.08 295);\n  --color-accent-ink: oklch(97% 0.01 300); --color-focus: oklch(50% 0.25 290);\n  --font-display: \"Outfit\", ui-sans-serif, system-ui, sans-serif; --font-body: \"Onest\", ui-sans-serif, sans-serif;\n  --font-outlier: \"JetBrains Mono\", ui-monospace, monospace;\n  --radius-card: 16px; --radius-pill: 999px; --rule-hair: 1px;\n  --shadow-card: 0 1px 2px oklch(18% 0.02 300 / 0.06);\n  --tracking-display: -0.03em; --display-weight: 500;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 25%, transparent); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot]:has(> img) { isolation: isolate; background: color-mix(in oklab, var(--color-accent), white 82%); outline: 1px solid color-mix(in oklab, var(--color-ink) 8%, transparent); outline-offset: -1px; }\n[data-slot] > img { z-index: 0; filter: grayscale(1) contrast(1.1); mix-blend-mode: multiply; }\n[data-slot]:has(> img)::before { content: \"\"; position: absolute; inset: 0; z-index: 1; background: color-mix(in oklab, var(--color-accent), black 55%); mix-blend-mode: lighten; pointer-events: none; }",
   "text": "# Ultraviolet\n\nA producer's tool in one pigment: a paper tinted the same hue as the ink, one saturated violet in two strengths, Outfit set lowercase on every head and control, pills throughout, depth held to a hairline, photographs pulled into the violet. It reads quick, exact and young without raising its voice. It is not a purple-gradient startup page and not a neon club flyer.\n\nThree colourways, set once per page and. A nocturnal prompt takes `night`, which may carry one band in the `record` colours.\n\n| Colourway | Paper, ink, accent |\n| --- | --- |\n| `lavender` (default) | the block above |\n| `record` | ground `oklch(50% 0.25 290)`, ink `oklch(95% 0.02 300)`, the accent turns white `oklch(99% 0.005 300)` with violet text on it, rule `oklch(72% 0.14 292)` |\n| `night` | ground `oklch(14% 0.02 290)`, paper-2 `17.5% 0.025 290`, paper-3 `21% 0.03 290`, ink `92% 0.04 300`, ink-2 `80% 0.05 300`, muted `68% 0.06 300`, rule `28% 0.04 290`, rule-2 `44% 0.07 292`, accent `55% 0.25 290`, deep `48% 0.24 290`, soft `36% 0.09 293`, focus `62% 0.22 290` |\n\n## Type\n\n- **Display:** Outfit 500, lowercase, `--tracking-display`, line-height 1. Lowercase is the material: heads, nav links, buttons and pills never carry a capital.\n- **Figures:** Outfit 300 at `--text-display` and over, lowercase units beside them in the label voice, tabular; the thin geometric numeral is the one place the display goes light.\n- **Body:** Onest 400, sentence case, line-height 1.55. Prose is the one place a capital appears.\n- **Labels, captions, table heads:** Outfit 500 a step smaller, lowercase, untracked, in `--color-muted`. Mono only inside code.\n\n## Surfaces\n\n- Hairlines: 1px `--color-rule` between rows; pills and outlined controls carry 1.5px of `--color-rule-2`. No borders on cards; a surface is a step to `--color-paper-2`.\n- Radius: `--radius-pill` on every control and tag, 16px on surfaces, screens and photographs; nothing square.\n- Depth: none on paper, the whisper `--shadow-card` under a raised surface. No blur, no glow, no gradient.\n- Bands: a `--color-paper-2` band, an ink band, or one violet field in the `record` colours; two a page at most.\n- The product sits plain on `--color-paper-2` or bleeds off its edge, never in a bezel; a waveform is real line work, its played part in the violet, its rest in `--color-accent-soft`.\n- Photographs: the night around the music (hands on a mixer, a booth, a crowd lit from the stage seen from behind), tinted violet, 16px radius, a 1px inset ring of ink at 8%; type over one only on an ink scrim. Faces never lead. No texture.\n\n## Range\n\n- **Lanes as the picture:** the product's own waveforms across ten or twelve columns, one stem to a row under hairlines, a bar ruler above in the label voice; the played part violet, the rest soft. It carries a section with no photograph and no frame.\n- **Figures in light Outfit:** the prompt's real numbers at display size in the 300, parted by hairlines, one of them in the violet, each unit lowercase beside it.\n- **A table of uses:** a full-width Table in lowercase, the use at title size, the stems it takes as small pills, one line of what you hear; a price list takes the same rows.\n- **The record field:** one band in the violet holding a working drop zone or a form, the white pill its only fill.\n\n## Controls\n\n- A violet-filled pill (`--color-accent-ink` on `--color-accent`, `--color-accent-deep` on hover) beside an inset-outlined one (1.5px of `--color-ink`), both Outfit 500 lowercase; inside a violet field the filled pill turns white with violet text.\n- Links underline in violet on hover; inputs are pills with a 1.5px `--color-rule-2` inset ring that turns ink on focus. Toggles (solo, mute) are small pills that fill violet when pressed.\n- The violet is one pigment: one filled control, the focus ring, a link's hover, a progress fill, a played waveform, one figure.\n\n## Motion\n\nQuick and dry: `--dur-micro` colour transitions on pills over `--ease-out`, a lane that dims or lights as a toggle moves, and at most one settle on load over `--dur-long` from an already-visible default. Nothing spins or loops.\n\n## Voice\n\nLowercase, short, exact: the stem, the bar, the minute, the track count. It talks like a producer, not a label.\n\n## Do-nots\n\n- Never a capital in a head, a nav link or a button.\n- Never a second chromatic colour, in a photograph either; the violet is the only one.\n- Never a purple-to-pink gradient, a mesh behind text or a glow.\n- Never square controls or 4px radii; Ultraviolet is round.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 500; line-height: 1; text-transform: lowercase; letter-spacing: var(--tracking-display); }\n.figure { font: 300 var(--text-display)/0.9 var(--font-display); font-variant-numeric: tabular-nums; }\n.btn, .pill { display: inline-flex; align-items: center; border-radius: var(--radius-pill); font: 500 var(--text-sm)/1 var(--font-display); text-transform: lowercase; transition: background-color var(--dur-micro) var(--ease-out); }\n.btn { min-height: 48px; padding: 0 var(--space-lg); } .pill { padding: var(--space-xs) var(--space-md); box-shadow: inset 0 0 0 1.5px var(--color-rule-2); }\n.btn--primary { background: var(--color-accent); color: var(--color-accent-ink); }\n.btn--primary:hover { background: var(--color-accent-deep); }\n.btn--secondary { box-shadow: inset 0 0 0 1.5px currentColor; color: inherit; }\n.well { background: var(--color-paper-2); border-radius: var(--radius-card); }\n.band--violet { background: var(--color-accent); color: var(--color-accent-ink); }\n.wave__rest { fill: var(--color-accent-soft); } .wave__played { fill: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 25%, transparent); }\n```"
  },
  {
   "name": "Vantage",
   "slug": "vantage",
   "genre": "modern-minimal",
   "posture": "restrained",
   "paper": {
    "band": "dark",
    "L": 13.5,
    "hue": 235
   },
   "display": {
    "class": "grotesk-sans",
    "face": "Geologica"
   },
   "accent": {
    "band": "chromatic-lime",
    "hue": 126
   },
   "keywords": [
    "lidar",
    "scan",
    "survey",
    "mapping",
    "3d",
    "spatial",
    "point cloud",
    "robotics",
    "autonomy",
    "drone",
    "construction",
    "digital twin",
    "geospatial",
    "measurement",
    "sensor",
    "inspection",
    "engineering",
    "heritage",
    "digitisation",
    "infrastructure",
    "reality capture",
    "terrain"
   ],
   "material": "blue-black ground, a live point cloud of the real thing as the hero's light, a sweep that lights it, pale steel ink, Geologica with sharpened corners at a light weight, hairline frames with corner ticks, one lime signal for what was found",
   "photo": "muted con=6 sat=-20",
   "pictured": "Feature Ledger, Stage hero",
   "swatches": [
    "oklch(13.5% 0.012 235)",
    "oklch(17% 0.014 235)",
    "oklch(95% 0.006 230)",
    "oklch(89% 0.19 126)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Geologica:wght@300;400;500&display=swap",
   "alternates": [
    {
     "face": "Radio Canada Big",
     "spec": "Radio+Canada+Big:wght@300;400;500"
    },
    {
     "face": "Reddit Sans",
     "spec": "Reddit+Sans:wght@300;400;500"
    }
   ],
   "displaySpec": "Geologica:wght@300;400;500",
   "tokens": ":root {\n  color-scheme: dark;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(72% 0.15 27); --color-success: oklch(76% 0.13 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(13.5% 0.012 235); --color-paper-2: oklch(17% 0.014 235); --color-paper-3: oklch(21% 0.016 235);\n  --color-ink: oklch(95% 0.006 230); --color-ink-2: oklch(82% 0.012 230); --color-muted: oklch(66% 0.016 230);\n  --color-rule: oklch(27% 0.014 235); --color-rule-2: oklch(34% 0.016 235);\n  --color-accent: oklch(89% 0.19 126); --color-accent-hi: oklch(93% 0.17 126); --color-accent-ink: oklch(19% 0.04 126); --color-focus: oklch(89% 0.19 126);\n  --point-lo: oklch(42% 0.04 245); --point-mid: oklch(70% 0.04 232); --point-hi: oklch(96% 0.02 215);\n  --color-slot: oklch(21% 0.016 235);\n  --font-display: \"Geologica\", ui-sans-serif, system-ui, sans-serif; --font-body: \"Geologica\", ui-sans-serif, system-ui, sans-serif;\n  --radius-card: 4px; --radius-pill: 999px; --rule-hair: 1px; --tick: 10px;\n  --shadow-card: none;\n  --tracking-display: -0.035em; --display-weight: 300;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.8) contrast(1.06); }",
   "text": "# Vantage\n\nReality capture at night: the thing itself, a site, a ridge, an object, rendered as tens of thousands of measured points on a blue-black ground, turning slowly while a sweep passes through and lights them. Around it the page is instrument-quiet: Geologica with its corners sharpened, steel-grey ink, hairline frames that only mark their corners, figures with their units. One lime signal means found, measured, live. It is not a particle network, not a neon cyber page, not a dashboard of glowing tiles.\n\nTwo dials. Two Vantage pages in one run differ on both.\n\n| Dial | Options |\n| --- | --- |\n| **Subject** (what the cloud is) | `terrain` (default): ground, structures and canopy from above at an oblique angle. `object`: one thing scanned whole, turning on its axis. `interior`: a room or tunnel seen from inside |\n| **Colourway** | `steel` (default) as above. `sodium`: ground `oklch(13% 0.012 55)`, points from `oklch(40% 0.05 50)` to `oklch(95% 0.03 80)`, ink warm, the lime kept as the signal |\n\n## Type\n\n- **Display:** Geologica 300 with `\"SHRP\" 100` (its sharpened corners), `--tracking-display`, line-height 1.0, sentence case; 400 for small titles. Heads are short and sit on plain ground, never on dense points.\n- **Body:** Geologica 300 at 17px with `\"SHRP\" 0`, line-height 1.6, `--color-ink-2`.\n- **Measurements:** Geologica 400, `tabular-nums`, the unit a step smaller in `--color-muted` after a thin space; a figure at statement size takes 200. Labels Geologica 400 a step smaller, sentence case. Never mono, never tracked capitals.\n\n## Surfaces\n\n- **The cloud:** one generated canvas or WebGL scene of points only, no lines between them, no glow: size by distance, colour by height from `--point-lo` to `--point-hi`, a soft depth fade. A sweep plane passes every few seconds and lifts the points it touches toward white; anything found is lime. It fills the hero beside or behind the head and fades to paper at the edges.\n- **Frames:** hairline `--color-rule` boxes are drawn only at their corners (`--tick` long ticks), around a measured thing or a panel; full hairline boxes only for inputs. Radius `--radius-card` at most.\n- **Callouts:** a measured point carries a leader (a hairline with a 3px dot at the point) to its figure and unit; two at most on a screen.\n- **Bands:** paper, and paper-2 for one quiet band; no lit or tinted bands. Flat depth, no shadows.\n- **Photographs:** the real site or object in flat daylight, muted, `--radius-card`; never a sci-fi render.\n\n## Range\n\n- **A section cut:** one thin slice through the cloud set across the full width as a profile of points, with two or three heights called out by leader and figure.\n- **A scan log as a table:** rows of captures with their date, area, points and accuracy in tabular figures, the live row marked by a lime dot.\n- **Layers as working toggles:** ground, structures, canopy and found items as a ruled list of switches that really recolour or hide the cloud beside them.\n- **A figure measured:** one number at statement size inside corner ticks, its tolerance under it in muted.\n\n## Controls\n\n- Primary pill: `--color-accent` under `--color-accent-ink`, 48px, Geologica 400; hover `--color-accent-hi`. Secondary: a hairline pill in `--color-rule-2`, ink text.\n- Inputs: `--color-paper-2` wells with a hairline frame, lime caret and focus. Switches lime when on.\n- Lime marks only what is found, live or primary; never a heading, never a fill larger than a pill.\n\n## Motion\n\nThe cloud turns slowly (a revolution in two minutes, an object in seventy seconds), the sweep passes every six to eight seconds on an ease-in-out, the pointer tilts the view a few degrees. Panels and rows fade up once. Canvas pauses off screen. Reduced motion: one still frame with the sweep stopped mid-scene.\n\n## Voice\n\nMeasured and exact: what was scanned, how big, how accurate, how soon.\n\n## Do-nots\n\n- Never lines joining points, never a glow or bloom, never a grid floor receding to a horizon.\n- Never more than one hue on the points besides lime for found.\n- Never the cloud under running text or behind a form.\n- Never a monospace label; figures are tabular Geologica.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-family: var(--font-display); font-weight: var(--display-weight); font-variation-settings: \"SHRP\" 100; letter-spacing: var(--tracking-display); line-height: 1; }\nbody { font-weight: 300; font-variation-settings: \"SHRP\" 0; }\n.num { font-variant-numeric: tabular-nums; font-weight: 400; } .num .u { color: var(--color-muted); font-size: 0.75em; }\n.ticks { position: relative; } .ticks::before, .ticks::after { content: \"\"; position: absolute; inset: 0; pointer-events: none; border: var(--rule-hair) solid var(--color-rule-2); -webkit-mask: conic-gradient(at var(--tick) var(--tick), transparent 75%, var(--color-ink) 0) 0 0 / calc(100% - var(--tick)) calc(100% - var(--tick)); mask: conic-gradient(at var(--tick) var(--tick), transparent 75%, var(--color-ink) 0) 0 0 / calc(100% - var(--tick)) calc(100% - var(--tick)); }\n.btn { min-height: 48px; padding: 0 var(--space-lg); border: 0; border-radius: var(--radius-pill); background: var(--color-accent); color: var(--color-accent-ink); font: 400 var(--text-md)/1 var(--font-body); transition: background var(--dur-short) var(--ease-out); }\n.btn:hover { background: var(--color-accent-hi); }\n.btn--line { background: transparent; color: var(--color-ink); box-shadow: inset 0 0 0 var(--rule-hair) var(--color-rule-2); }\n```"
  },
  {
   "name": "Vellum",
   "slug": "vellum",
   "genre": "editorial",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 94,
    "hue": 82
   },
   "display": {
    "class": "blackletter",
    "face": "Grenze Gotisch"
   },
   "accent": {
    "band": "cool",
    "hue": 268
   },
   "keywords": [
    "roastery",
    "coffee",
    "bakery",
    "wine",
    "cellar",
    "apothecary",
    "bookshop",
    "press",
    "letterpress",
    "guild",
    "heritage",
    "artisan",
    "manuscript",
    "parchment",
    "edition",
    "tasting",
    "vintage",
    "craft",
    "old world",
    "slow"
   ],
   "material": "parchment paper, a long tan fibre wash on bands, umber ink, Grenze Gotisch heads over Hanken Grotesk with Grenze roman for statements, hairline and double rules, one ultramarine pigment",
   "photo": "warm con=6",
   "pictured": "Trade Ledger, Poster hero",
   "swatches": [
    "oklch(94% 0.024 82)",
    "oklch(90% 0.032 80)",
    "oklch(23% 0.025 55)",
    "oklch(43% 0.17 268)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Grenze+Gotisch:wght@600&family=Hanken+Grotesk:wght@400;500;600&family=Grenze:wght@400&display=swap",
   "alternates": [
    {
     "face": "UnifrakturMaguntia",
     "spec": "UnifrakturMaguntia"
    },
    {
     "face": "Pirata One",
     "spec": "Pirata+One"
    }
   ],
   "displaySpec": "Grenze+Gotisch:wght@600",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(94% 0.024 82); --color-paper-2: oklch(90% 0.032 80); --color-paper-3: oklch(86% 0.036 78);\n  --color-ink: oklch(23% 0.025 55); --color-ink-2: oklch(31% 0.024 58); --color-muted: oklch(46% 0.024 64);\n  --color-rule: oklch(75% 0.035 72);\n  --color-accent: oklch(43% 0.17 268); --color-accent-deep: oklch(35% 0.15 268); --color-accent-soft: oklch(89% 0.035 268); --color-accent-ink: oklch(95% 0.02 82);\n  --color-focus: oklch(50% 0.18 268); --color-field: var(--color-accent);\n  --font-display: \"Grenze Gotisch\", ui-serif, Georgia, serif; --font-body: \"Hanken Grotesk\", ui-sans-serif, sans-serif;\n  --font-outlier: \"Grenze\", ui-serif, Georgia, serif;\n  --radius-card: 2px; --radius-pill: 2px; --rule-hair: 1px; --rule-double: 4px; --shadow-card: none;\n  --tracking-display: -0.01em; --display-weight: 600; --fibre: 0.5;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: color-mix(in oklab, var(--color-accent) 22%, transparent); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: sepia(0.28) saturate(0.94) contrast(1.06); }",
   "text": "# Vellum\n\nAn old printing house: a parchment ground, umber ink, Grenze Gotisch for the heads, its roman sibling Grenze for a sentence set large, a plain Hanken Grotesk for everything read, hairlines and double rules, and ultramarine as the one pigment. The gothic face carries the age, so nothing else is ornamented: no tavern, no distressed pastiche, no cream-and-serif editorial page.\n\nThree colourways.\n\n| Colourway | Ground, ink, pigment |\n| --- | --- |\n| **parchment** (default) | the tokens above |\n| **oxblood, reversed** | ground `oklch(27% 0.09 20)`, ink `oklch(94% 0.02 80)`, pigment gold `oklch(84% 0.11 85)` texted in the ground, rule `oklch(44% 0.08 20)`, fibre at 0.25 |\n| **indigo, the ledger** | ground `oklch(93% 0.012 240)`, ink `oklch(24% 0.035 265)`, the same ultramarine, rule `oklch(76% 0.02 250)`, fibre at 0.14 |\n\n## Type\n\n- **Display:** Grenze Gotisch 600 for `h1` and `h2`, line-height 0.92, `--tracking-display`, sentence case. It closes up below 30px, so `h3` and smaller set in Hanken Grotesk 600.\n- **Outlier, Grenze 400:** the roman sibling, for one sentence set at `--text-display-s` and for figures at display size, line-height 1.02. Never for running text.\n- **Body:** Hanken Grotesk 400 and 500, line-height 1.55; nav links at 600. Three weights a page at most: 400, 500, 600.\n- **Labels, captions, table heads, meta:** Hanken Grotesk 500 a step smaller, sentence case, untracked. Figures that a table compares (weights, lots, dates) take Hanken's tabular figures, right-aligned.\n\n## Surfaces\n\n- Rules: 1px `--color-rule` hairlines between rows, 1px ink along a section's top, and a `--rule-double` double ink rule where a printer would double one: over a table's head, under the masthead, along the top of a band.\n- Radius 2px everywhere, no pills, no shadows: the page is printed flat.\n- Bands: a `--color-paper-2` band carrying the fibre wash, and one ultramarine `--color-field`; two a page at most, never touching.\n- Photographs: the trade in its own light (the drum, the cooling tray, sacks, the counter, hands at the bench), close, no face to the lens; warmed, 2px radius, a 1px `--color-rule` edge. Captions beneath carry a fact; a head sits on one only over an umber scrim.\n- Texture, the fibre wash: long tan fibres of SVG turbulence, stitched so they never tile, multiplied at `--fibre` (the low-frequency wash), on a band or a well only.\n\n## Range\n\n- **Table as a day book:** the week's list as a full-width ruled table under a double rule, pigment numerals indexing the rows, the name in Hanken 600 at title size, values in tabular figures; a hovered row takes `--color-accent-soft`.\n- **Statement with figures:** one sentence of the prompt in Grenze 400 across nine or ten columns on the fibre band, and beneath it, parted by a hairline, the prompt's own numbers in Grenze Gotisch at display size in pigment with a plain label under each.\n- **Form on the field:** the ultramarine band holding a working choice (a size, a frequency) as square cells joined edge to edge, the running answer in Grenze Gotisch at section size.\n- **Rows as an index:** three to five ruled rows, the title in Grenze Gotisch at section size, one line of Hanken beside it: terms, visits, ways to buy.\n\n## Controls\n\n- A pigment-filled primary (`--color-accent-ink` on `--color-accent`) that deepens to `--color-accent-deep` on hover, beside a ghost with a 1px ink border, both 2px radius, Hanken Grotesk 500.\n- Links underline in pigment on hover; inputs take 2px radius and a 1px ink border.\n- Ultramarine is the one pigment: the primary, a link's hover, the focus ring, the numerals that index a list, the figures, one band.\n\n## Motion\n\nStill. A hover underline in pigment, a row's soft wash and the primary deepening over `--dur-micro`; no reveal, no parallax.\n\n## Voice\n\nLedger-plain and dated: the item, the weight, the year, the town, as a clerk would enter them. Never *artisanal*, *curated*, or a story the prompt did not give.\n\n## Do-nots\n\n- Never clay, terracotta or oxblood as the pigment on parchment; oxblood is a ground only.\n- Never Grenze Gotisch below 30px, at paragraph length, or opening a head on a capital I, which reads as J.\n- Never a deckled edge, a vignette, a coffee ring, a burn or a second texture.\n- Never the founding year alone as the hero's head; it sits in a sentence, a row or a figure with its label.\n\n## Build hint\n\n```css\nh1, h2 { font-weight: 600; line-height: 0.92; }\nh3 { font-family: var(--font-body); font-weight: 600; }\n.statement { font: 400 var(--text-display-s)/1.02 var(--font-outlier); }\n.btn { border: var(--rule-hair) solid currentColor; border-radius: var(--radius-card); padding: var(--space-sm) var(--space-lg); font-weight: 500; color: inherit; background: transparent; transition: background-color var(--dur-micro) var(--ease-out); }\n.btn--primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }\n.btn--primary:hover { background: var(--color-accent-deep); border-color: var(--color-accent-deep); }\n.band--pigment { background: var(--color-field); color: var(--color-accent-ink); }\n.rule-double { border-top: var(--rule-double) double var(--color-ink); }\n.ledger tbody tr:hover { background: var(--color-accent-soft); }\n.fibre { position: relative; isolation: isolate; }\n.fibre::before { content: \"\"; position: absolute; inset: 0; z-index: -1; opacity: var(--fibre); mix-blend-mode: multiply; pointer-events: none;\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cfilter id='p' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.004 0.02' numOctaves='4' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.62 0 0 0 0 0.52 0 0 0 0 0.36 0 0 0 0.3 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E\"); }\n```"
  },
  {
   "name": "Wayfind",
   "slug": "wayfind",
   "genre": "modern-minimal",
   "posture": "committed",
   "paper": {
    "band": "light",
    "L": 95.5,
    "hue": 250
   },
   "display": {
    "class": "mono",
    "face": "Chivo Mono"
   },
   "accent": {
    "band": "cool",
    "hue": 264
   },
   "keywords": [
    "transit",
    "metro",
    "rail",
    "station",
    "wayfinding",
    "departures",
    "timetable",
    "live",
    "map",
    "commute",
    "city",
    "platform",
    "signage",
    "logistics",
    "status",
    "operations",
    "schedule",
    "mobility",
    "travel",
    "trip",
    "journey",
    "itinerary",
    "booking",
    "flights",
    "airport"
   ],
   "material": "cool grey paper, blue-black ink, Chivo Mono throughout, square 2px ink borders, ink plates, cobalt for what is live, amber for figures on ink",
   "photo": "natural sat=-12 con=10",
   "pictured": "Station Sequence, Stage hero",
   "swatches": [
    "oklch(95.5% 0.006 250)",
    "oklch(91% 0.009 250)",
    "oklch(16% 0.014 262)",
    "oklch(51% 0.22 264)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Chivo+Mono:wght@400;500;800&display=swap",
   "alternates": [
    {
     "face": "Spline Sans Mono",
     "spec": "Spline+Sans+Mono:wght@400;500;800"
    },
    {
     "face": "JetBrains Mono",
     "spec": "JetBrains+Mono:wght@400;500;800"
    }
   ],
   "displaySpec": "Chivo+Mono:wght@400;500;800",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(95.5% 0.006 250); --color-paper-2: oklch(91% 0.009 250); --color-paper-3: oklch(99.5% 0.005 250);\n  --color-ink: oklch(16% 0.014 262); --color-ink-2: oklch(29% 0.014 262); --color-muted: oklch(47% 0.016 260);\n  --color-rule: oklch(80% 0.011 250); --color-ink-rule: oklch(34% 0.014 262);\n  --color-accent: oklch(51% 0.22 264); --color-accent-2: oklch(81% 0.16 82); --color-accent-ink: oklch(99.5% 0.003 250); --color-focus: oklch(51% 0.22 264);\n  --font-display: \"Chivo Mono\", ui-monospace, monospace; --font-body: var(--font-display); --font-outlier: var(--font-body);\n  --radius-card: 0; --radius-pill: 999px; --rule-hair: 1px; --rule-bar: 2px;\n  --shadow-card: 0 24px 40px -24px oklch(8% 0.01 260 / 0.6);\n  --tracking-display: -0.03em; --display-weight: 800;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: var(--color-accent-2); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: saturate(0.88) contrast(1.1); }",
   "text": "# Wayfind\n\nPublic signage set as a page: cool grey paper, blue-black ink, every glyph in Chivo Mono (a sober grotesk cut to the fixed cell of a departure board), square 2px ink borders, ink plates that carry a sign, cobalt for what is live and amber for figures. The mono is the board's face and the borders mark the way. It reads in daylight, at a glance, from three metres; it is not a developer tool, not a dark terminal and not a retro departures pastiche.\n\nThree colourways, set once per page and.\n\n| Colourway | Paper, ink, rule |\n| --- | --- |\n| `platform` (default) | the block above |\n| `night` | paper `oklch(15% 0.012 262)`, ink `oklch(96% 0.005 250)`, rule `oklch(31% 0.014 262)`, cobalt lifts to `oklch(62% 0.2 264)` |\n| `signal` | paper `oklch(51% 0.22 264)` cobalt, ink white, rule `oklch(75% 0.12 264)`; the cobalt button becomes the ink one |\n\n## Type\n\n- **Display:** Chivo Mono 800, `--tracking-display`, line-height 0.98, sentence case. A mono line runs wide, so `h1` caps at 4.75rem and a head stays short enough to read in one look.\n- **Body:** Chivo Mono 400, line-height 1.55, `tabular-nums` on everything. Mono is the material here: the board's face sets the whole page. Three weights: 400, 500 and 800.\n- **Figures:** minutes, platforms and exits in 800, at `--text-display-s` or larger when a figure is the section's reason; amber on ink, ink on paper.\n- **Labels, table heads, pills, buttons:** Chivo Mono 500 a step smaller (buttons 800), sentence case, untracked; the signage reads through the mono and the borders, never through capitals.\n\n## Surfaces\n\n- Rules: `--rule-bar` ink borders on every surface (wells, plates, buttons, the underside of a nav, a table's head rule); row dividers `--rule-hair` in `--color-rule`, or `--color-ink-rule` on ink.\n- Radius 0 everywhere except pills. Depth is borders; `--shadow-card` only under a surface that floats over another.\n- The plate: a square field of ink (or amber under ink text) inside a 2px border, holding one instruction and its figure, the way a sign holds a platform number.\n- Bands: `--color-paper-2`, an `--color-ink` band where figures turn amber, or one cobalt field in the `signal` colours; two bands a page at most.\n- Photographs: the network at eye level: platforms, tiled walls, a train in, stairs up to daylight; people only from behind and moving. Square, inside the 2px ink border; type never sits on the picture, only on a plate inside the frame. Captions name the station or the line. A phone screen built from the product takes a 9:19.5 frame in that border, never a drawn bezel.\n- No texture, no gradient.\n\n## Range\n\n- **A departure board as a Table** on the ink band: destination in 500, the line as a small square in the network's own colour, minutes in 800 amber at title size or larger, a late row as an amber fill under ink text, a 2px paper head rule.\n- **A route as Steps:** the way out as three or four plates in a row, each a 2px bordered square holding one instruction (carriage, stairs, exit) and its figure, joined by a 2px ink rule like a corridor sign.\n- **Status as Rows:** each line or service a full-width row, its swatch, its name in 800, its ends in 400, its state at the right edge; one cobalt live dot on the row that just changed.\n- **A figure as a sign:** one number in 800 at display size inside a bordered plate, its unit beside it, and a station picker of square cells joined edge to edge that changes it.\n\n## Controls\n\n- A cobalt-filled button beside a transparent one with a `--rule-bar` ink border, both square, Chivo Mono 800, sentence case, 48 to 52px.\n- A choice set is square cells sharing 2px borders; the chosen cell fills ink with paper text. Links are ink, underlined, cobalt on hover; inputs are square, 2px ink border on `--color-paper-3`.\n- Cobalt is for what is live (the current stop, a clock, the primary action); amber colours figures only on ink or as a fill under ink text.\n\n## Motion\n\nDeparture-board stiff: `--dur-micro` colour changes in `steps(1)`, rows updating in place, no reveal on scroll. A live dot blinks once when a row updates; it never loops.\n\n## Voice\n\nSignage: the platform, the exit, the minute, the carriage. Imperative and short; a head reads in one look.\n\n## Do-nots\n\n- Never a proportional face anywhere, not even for prose.\n- Never amber as a text colour on the paper; it belongs on ink or under ink text.\n- Never a third bright colour, except a network's own line colours as small squares beside their names.\n- Never rounded cards or soft shadows on cards; Wayfind is bordered.\n- Never a drawn platform, train or carriage row standing in for the place; photograph the station, build the screen.\n\n## Build hint\n\n```css\nbody { font-variant-numeric: tabular-nums; }\nh1, h2, h3 { font-weight: 800; line-height: 0.98; }\nh1 { font-size: min(var(--text-display), 4.75rem); }\nsmall, th, figcaption { font-weight: 500; color: var(--color-muted); }\n.btn { display: inline-flex; align-items: center; gap: var(--space-xs); padding: var(--space-md) var(--space-lg); border: var(--rule-bar) solid currentColor; font: 800 var(--text-sm)/1 var(--font-body); color: inherit; transition: background-color var(--dur-micro) steps(1); }\n.btn--primary { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }\n.plate { border: var(--rule-bar) solid var(--color-ink); background: var(--color-ink); color: var(--color-paper); }\n.plate .figure { font-weight: 800; color: var(--color-accent-2); }\n.band--ink { background: var(--color-ink); color: var(--color-paper); }\nth { border-bottom: var(--rule-bar) solid currentColor; } td { border-bottom: var(--rule-hair) solid var(--color-rule); }\n::selection { background: var(--color-accent-2); color: var(--color-ink); }\n```"
  },
  {
   "name": "Werkstatt",
   "slug": "werkstatt",
   "genre": "playful",
   "posture": "full-palette",
   "paper": {
    "band": "mid",
    "L": 84,
    "hue": 82
   },
   "display": {
    "class": "geometric-sans",
    "face": "Jost"
   },
   "accent": {
    "band": "cool",
    "hue": 264
   },
   "keywords": [
    "school",
    "programme",
    "workshop",
    "maker",
    "course",
    "bootcamp",
    "academy",
    "apply",
    "admissions",
    "tuition",
    "timetable",
    "bauhaus",
    "craft",
    "design education",
    "design school",
    "residency",
    "cohort",
    "prospectus"
   ],
   "material": "warm putty ground with a lighter well, near-black ink, Jost 700 capitals and numerals over Karla, square 2px and 3px ink rules that box cells, flat ultramarine, vermilion and yellow primaries",
   "photo": "mono",
   "pictured": "Catalogue, Settled hero",
   "swatches": [
    "oklch(84% 0.024 82)",
    "oklch(79.5% 0.028 80)",
    "oklch(18% 0.008 60)",
    "oklch(46% 0.2 264)"
   ],
   "fonts": "https://fonts.googleapis.com/css2?family=Jost:wght@700&family=Karla:wght@400;600&family=JetBrains+Mono:wght@400;500;700&display=swap",
   "alternates": [
    {
     "face": "Geologica",
     "spec": "Geologica:wght@700"
    },
    {
     "face": "Afacad",
     "spec": "Afacad:wght@700"
    }
   ],
   "displaySpec": "Jost:wght@700",
   "tokens": ":root {\n  color-scheme: light;\n  --space-3xs: 2px; --space-2xs: 4px; --space-xs: 8px; --space-sm: 12px; --space-md: 16px; --space-lg: 24px; --space-xl: 40px; --space-2xl: 64px; --space-3xl: 96px; --space-4xl: 144px;\n  --text-xs: 0.8125rem; --text-sm: 0.875rem; --text-md: 1rem; --text-lg: 1.25rem; --text-xl: 1.5625rem; --text-2xl: 1.953rem; --text-3xl: 2.441rem;\n  --text-display-s: clamp(2.25rem, 4vw + 0.5rem, 3.75rem); --text-display: clamp(2.75rem, 4vw + 1rem, 4.5rem);\n  --text-section: clamp(2rem, 2.5vw + 1rem, 3.5rem); --text-title: clamp(1.25rem, 0.75vw + 0.875rem, 1.625rem); --text-lead: clamp(1.125rem, 0.35vw + 1rem, 1.375rem);\n  --ease-out: cubic-bezier(0.16, 1, 0.3, 1); --ease-in: cubic-bezier(0.7, 0, 0.84, 0); --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);\n  --dur-micro: 120ms; --dur-short: 220ms; --dur-long: 420ms;\n  --color-error: oklch(52% 0.19 27); --color-success: oklch(50% 0.12 150);\n  --container: 1440px; --gutter: 64px; --gap-columns: 32px; --section-gap-s: 120px; --section-gap: 144px; --section-gap-l: 176px;\n  --z-base: 1; --z-raised: 10; --z-dropdown: 100; --z-sticky: 200; --z-sticky-nav: 300; --z-modal: 400; --z-toast: 500; --z-tooltip: 600;\n  --color-paper: oklch(84% 0.024 82); --color-paper-2: oklch(79.5% 0.028 80); --color-paper-3: oklch(89.5% 0.018 84);\n  --color-ink: oklch(18% 0.008 60); --color-ink-2: oklch(27% 0.01 60); --color-muted: oklch(39% 0.014 62);\n  --color-rule: oklch(58% 0.022 72);\n  --color-accent: oklch(46% 0.2 264); --color-accent-2: oklch(58% 0.205 33); --color-accent-2-deep: oklch(50% 0.19 31); --color-accent-3: oklch(85% 0.165 92);\n  --color-accent-ink: oklch(96% 0.012 82); --color-focus: oklch(46% 0.2 264);\n  --font-display: \"Jost\", \"Futura\", sans-serif; --font-body: \"Karla\", ui-sans-serif, system-ui, sans-serif;\n  --font-outlier: \"JetBrains Mono\", ui-monospace, monospace;\n  --radius-card: 0; --radius-pill: 0; --rule-hair: 1px; --rule-bar: 2px; --rule-box: 3px;\n  --shadow-card: none;\n  --tracking-display: -0.005em; --display-weight: 700;\n}",
   "base": "*, *::before, *::after { box-sizing: border-box; }\nhtml, body { overflow-x: clip; }\nhtml { scrollbar-color: var(--color-muted) var(--color-paper); scroll-padding-top: var(--space-3xl); }\nbody { margin: 0; background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55; -webkit-font-smoothing: antialiased; caret-color: var(--color-accent); }\n::selection { background: var(--color-accent-3); color: var(--color-ink); }\n:focus-visible { outline: 2px solid var(--color-focus); outline-offset: 2px; }\na { color: inherit; text-decoration-thickness: 1px; text-underline-offset: 0.16em; }\nh1, h2, h3 { margin: 0; font-family: var(--font-display); font-weight: var(--display-weight, 700); font-synthesis: none; letter-spacing: var(--tracking-display); line-height: 1.05; overflow-wrap: break-word; min-width: 0; text-wrap: balance; }\nh1 { max-width: 20ch; font-size: var(--text-display); } h2 { max-width: 30ch; font-size: var(--text-section); } h3 { max-width: 40ch; font-size: var(--text-title); line-height: 1.2; }\n.lead { font-size: var(--text-lead); line-height: 1.45; max-width: 52ch; }\np { margin: 0; text-wrap: pretty; }\np:not([class]) { max-width: 65ch; }\nimg, video { max-width: 100%; height: auto; display: block; }\nsvg { display: block; }\n[hidden] { display: none !important; }\nbutton, input, select, textarea { font: inherit; }\n.container { width: 100%; max-width: var(--container); margin-inline: auto; padding-inline: var(--gutter); box-sizing: border-box; }\n.num, .figure, td.num { font-variant-numeric: tabular-nums; }\n.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }\n[data-slot] { position: relative; overflow: hidden; background: linear-gradient(160deg, var(--color-paper-2, var(--color-paper)), var(--color-paper-3, var(--color-paper))); }\n[data-slot] > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }\n[data-slot]:has(> img) > :not(img):not([data-keep]) { display: none !important; }\n@media (max-width: 60rem) { :root { --gutter: 24px; --section-gap-s: 80px; --section-gap: 96px; --section-gap-l: 120px; } }\n@media (max-width: 40rem) { :root { --gutter: 16px; --section-gap-s: 56px; --section-gap: 72px; --section-gap-l: 96px; --gap-columns: 16px; } }\n@media (prefers-reduced-motion: reduce) { *:not(.keep-motion), *:not(.keep-motion)::before, *:not(.keep-motion)::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; } }\n[data-slot] > img { filter: grayscale(1) contrast(1.18); }",
   "text": "# Werkstatt\n\nA design school's printed prospectus: a warm putty ground, near-black ink, heavy Jost capitals over a plain Karla body, square 2px and 3px ink rules, and three flat primaries, blue, red and yellow, each with one job. Its photographs are black and white records of the shops at work. It reads taught and sure of itself, like a programme pinned to a workshop wall: facts boxed in ruled cells, dates and numbers set as large as heads. It is not a toy-box palette and not a pattern of confetti shapes.\n\nThree colourways, set once per page and.\n\n| Colourway | Ground, ink, primaries |\n| --- | --- |\n| `putty` (default) | the block above |\n| `blackboard` | ground `oklch(17% 0.005 60)`, ink `oklch(90% 0.015 80)`, rule `oklch(38% 0.01 60)`, primaries a step brighter; putty returns as a well colour |\n| `blue` | ground `oklch(50% 0.22 265)`, ink `oklch(93% 0.02 85)`, rule `oklch(64% 0.14 265)`; the yellow does the accent's work |\n\n## Type\n\n- **Display:** Jost 700, uppercase, `--tracking-display`, line-height 1.02, at the shared steps. Capitals are the material: every head is set in them. Numerals and dates take the same face at display size and up, tabular, inside their cell.\n- **Body:** Karla 400, line-height 1.5.\n- **Labels, captions, tags, table heads:** Karla 600 a step smaller, sentence case, untracked, in `--color-muted`. Small figures and prices in Karla with `tabular-nums`; mono only inside code.\n- **Controls:** Karla 600 in capitals, following the display (as an uppercase page allows), untracked.\n\n## Surfaces\n\n- Rules: `--rule-box` ink lines box and cross a grid, `--rule-bar` ink runs under a nav and over every table, `--rule-hair` in `--color-rule` between rows. No card has a background; a cell is what the rules enclose.\n- Zero radius and zero shadow everywhere.\n- Bands: a `--color-paper-2` band, an `--color-ink` band with paper text in the `blackboard` colours, or one blue field with `--color-accent-ink` text; two bands a page at most. `--color-paper-3` is a well inside a ruled cell, never a band.\n- Photographs: the shops at work, documentary and plain, at bench height or from just above: a bench and its tools, hands at a plane, a press or a wheel, wood, type and clay close enough to read the grain; daylight, nobody facing the lens. Printed black and white (the `photo:` mono) so the primaries stay the only colour; square, in a `--rule-bar` ink border, flush with the cells around them. A shop's primary runs as the flat cell or bar beside or under its picture and carries the caption; it never tints the photograph, and type never sits on one.\n- No texture, and no gradient anywhere.\n\n## Range\n\n- **Figures in boxed cells:** the prompt's real numbers in Jost 700 at display size, each in its own `--rule-box` cell across the twelve columns, the label in Karla beneath; no primary, since a set of one kind takes no colour.\n- **Dates as a ruled schedule:** the deadline and the term set as rows of capitals as large as a section head, the day left, what happens right, a `--rule-bar` over the first row.\n- **The categories as a coded grid:** each shop, track or room in its primary cell, flush with its neighbours, with a black and white photograph or a list of what it covers above the fill.\n- **Forms as a ruled sheet:** fields boxed in a grid of cells like an entry form, the category choice in its primaries, the submit an ink block at the foot.\n\n## Controls\n\n- A transparent `--rule-bar` ink-bordered button beside an ink-filled one, both square; on an ink band the pair inverts: the filled one turns putty with ink type, never a primary, since the primaries code categories.\n- Links carry a 2px ink underline that thickens to 3px on hover; inputs are square with a `--rule-bar` ink border.\n- The primaries are flat fills, never type and never tints. Each codes one category, the same one wherever it appears (a cell, a tag, a band, a nav link), and a set of one kind takes no colour. Blue and red fills take `--color-accent-ink`, the red deepened to `--color-accent-2-deep`; a yellow fill takes ink. Blue also rings focus.\n\n## Motion\n\nStatic, like a printed prospectus: a link's underline thickens on hover, and nothing else moves, reveals or loops.\n\n## Voice\n\nPlain school prose: the shop, the week, the tuition, the deadline, each said once and plainly.\n\n## Do-nots\n\n- Never a fourth colour, a tint of a primary, a primary used as type, or a photograph in colour.\n- Never a radius on a container, a button or an image; Werkstatt is square.\n- Never mixed-case display; Jost here is capitals.\n- Never the primaries as confetti or a pattern; each fill means a category.\n\n## Build hint\n\n```css\nh1, h2, h3 { font-weight: 700; line-height: 1.02; text-transform: uppercase; }\nsmall, th, figcaption { font-weight: 600; color: var(--color-muted); }\n.btn { display: inline-flex; align-items: center; gap: var(--space-xs); padding: var(--space-md) var(--space-lg); border: var(--rule-bar) solid currentColor; font: 600 var(--text-sm)/1 var(--font-body); text-transform: uppercase; color: inherit; background: transparent; }\n.btn--primary { background: var(--color-ink); border-color: var(--color-ink); color: var(--color-paper); }\n.band--ink { background: var(--color-ink); color: var(--color-paper); }\n.band--ink .btn--primary { background: var(--color-paper); border-color: var(--color-paper); color: var(--color-ink); }\n.ruled { border-block: var(--rule-box) solid var(--color-ink); }\n.photo { border: var(--rule-bar) solid var(--color-ink); border-radius: 0; }\ntable { border-top: var(--rule-bar) solid var(--color-ink); } td { border-bottom: var(--rule-hair) solid var(--color-rule); }\na { text-decoration-thickness: 2px; } a:hover { text-decoration-thickness: 3px; }\n::selection { background: var(--color-accent-3); color: var(--color-ink); }\n```"
  }
 ]
};
