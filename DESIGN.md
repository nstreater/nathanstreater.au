---
name: Nathan Streater
description: A design leader's notebook page that says hello. Cool paper, blue-black ink, one ultramarine highlighter.
colors:
  paper: "#f3f5f7"
  paper-2: "#e9edf1"
  ink: "#13161d"
  ink-2: "#4a505c"
  rule: "#d3d8df"
  accent: "#2440d8"
  hi-ink: "#1d34b8"
  hi-bg: "rgb(64 96 255 / 0.2)"
  error: "#b3361f"
  glass: "rgb(243 245 247 / 0.72)"
  glass-strong: "rgb(243 245 247 / 0.94)"
  paper-night: "#0e1117"
  paper-2-night: "#151a22"
  ink-night: "#eceef2"
  ink-2-night: "#a9b0bc"
  rule-night: "#2a313c"
  accent-night: "#93a8ff"
  hi-ink-night: "#c3cdff"
  hi-bg-night: "rgb(110 140 255 / 0.26)"
  error-night: "#ff9b85"
typography:
  display:
    fontFamily: "Brygada 1918 Variable, Iowan Old Style, Georgia, serif"
    fontSize: "5rem"
    fontWeight: 500
    lineHeight: "5rem"
    letterSpacing: "-0.025em"
  display-md:
    fontFamily: "Brygada 1918 Variable, Iowan Old Style, Georgia, serif"
    fontSize: "4rem"
    fontWeight: 500
    lineHeight: "4rem"
    letterSpacing: "-0.025em"
  display-sm:
    fontFamily: "Brygada 1918 Variable, Iowan Old Style, Georgia, serif"
    fontSize: "2.5rem"
    fontWeight: 500
    lineHeight: "3rem"
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Brygada 1918 Variable, Iowan Old Style, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 500
    lineHeight: "2.5rem"
    letterSpacing: "-0.015em"
  statement:
    fontFamily: "Brygada 1918 Variable, Iowan Old Style, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 450
    lineHeight: "2.5rem"
    letterSpacing: "-0.01em"
  statement-sm:
    fontFamily: "Brygada 1918 Variable, Iowan Old Style, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 450
    lineHeight: "2rem"
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Brygada 1918 Variable, Iowan Old Style, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: "2rem"
  lede:
    fontFamily: "Schibsted Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: "2rem"
  body:
    fontFamily: "Schibsted Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5rem"
    fontFeature: "'ss01'"
  label:
    fontFamily: "Schibsted Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: "1.5rem"
  small:
    fontFamily: "Schibsted Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.5rem"
  caption:
    fontFamily: "Schibsted Grotesk Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: "1rem"
  mono:
    fontFamily: "ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.5rem"
rounded:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  pill: "999px"
spacing:
  s-1: "8px"
  s-2: "16px"
  s-3: "24px"
  s-4: "32px"
  s-5: "40px"
  s-6: "48px"
  s-8: "64px"
  s-10: "80px"
  s-12: "96px"
  s-16: "128px"
  s-20: "160px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
  choice-chip:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  choice-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xs}"
    padding: "8px 12px"
    height: "48px"
  nav-pill:
    backgroundColor: "{colors.glass}"
    rounded: "{rounded.pill}"
    padding: "4px"
  nav-link:
    textColor: "{colors.ink-2}"
    typography: "{typography.small}"
    rounded: "{rounded.pill}"
    padding: "4px 16px"
  nav-link-active:
    backgroundColor: "{colors.hi-bg}"
    textColor: "{colors.hi-ink}"
  menu-row-active:
    backgroundColor: "{colors.hi-bg}"
    textColor: "{colors.hi-ink}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  hairline-box:
    rounded: "{rounded.md}"
    padding: "24px"
  tooltip:
    backgroundColor: "{colors.glass-strong}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  region-chip:
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.pill}"
    padding: "4px 16px"
  region-chip-hover:
    backgroundColor: "{colors.hi-bg}"
---

# Design System: Nathan Streater

## Overview

**Creative North Star: "The Field Notebook"**

A design leader's notebook page that says hello. The page is cool paper white, the writing is blue-black ink, and there is exactly one ultramarine highlighter in the pencil case. A big warm serif carries the voice; a plain grotesk carries the facts. Hairline rules divide the page into rows the way a ruled notebook does, and the only warmth of colour comes from Nathan's own crayon stickers (Nathan throwing a shaka, Bindi the dog, the shaka hand).

Density is low and editorial: wide margins, one idea per ruled row, a small label in the left margin and a statement on the right. The chrome floats: a glass nav pill and a glass tools pill hover over the page under a progressive blur, so the notebook itself stays edge to edge. Dark mode is the same notebook at night: night-ink ground, ink lifted to near white, the highlighter lifted to a periwinkle so it still reads as the one bright mark.

Confirmed rejections: no headshot split hero, no logo-card grid, no cream-plus-terracotta palette. Voice and content rules live in `TONE.md`; this file is visual only.

**Key Characteristics:**
- Cool paper ground, blue-black ink, a single ultramarine highlighter accent.
- Brygada 1918 serif (with true italics) for voice; Schibsted Grotesk for facts and controls.
- Everything on an 8px grid, set in fixed type steps, never fluid clamps.
- Hairline-ruled rows; at most one hairline box per page.
- Floating glass pills over a four-layer progressive blur.
- Crayon stickers are the only illustration and the only orange.

## Colors

Near-monochrome cool neutrals with one saturated blue that behaves like a highlighter pen, not a brand fill. Every token is a `light-dark()` pair in `src/styles/global.css`; the `-night` keys above are the dark half of each pair.

### Primary
- **Ultramarine Highlighter** (`hi-bg`, translucent): the swipe behind a key phrase, the nav active pill, active menu rows, the ink-dab cursor, the input focus halo and link hover fills. Always translucent so the ink beneath shows through.
- **Highlighter Ink** (`hi-ink`): the text colour that sits on a highlighter swipe, the active nav label, and hovered links. Never used on its own as a decorative colour.
- **Ultramarine** (`accent`): focus outlines, the text caret, focused input borders, and the primary button on hover. Functional, not decorative.

### Neutral
- **Cool Paper** (`paper`): the page ground and the text colour on ink-filled controls. Cool, not cream.
- **Shaded Paper** (`paper-2`): the one tonal band (Outside work) and image placeholders.
- **Blue-Black Ink** (`ink`): body text, headlines, the filled primary button and selected chips.
- **Pencil** (`ink-2`): secondary text, captions, dates, detail lines, idle nav labels.
- **Hairline** (`rule`): 1px rules between rows and list items, box borders, field borders.
- **Glass** (`glass`, `glass-strong`): translucent paper behind the nav pill, tools pill, tooltips and theme menu.
- **Brick** (`error`): field error borders and messages only.

### Named Rules
**The Headline Swipe Rule.** Every page headline carries the highlighter on the word that matters most, and it draws on once as the page loads: Home "messy problems", Work "worked" and "built" (Nathan's choice: the second follows a beat later), Life "lens", Contact "jam", 404 "surf". The swipe lives in the headline only; no resting swipes in body copy. It ties the pages together the way the nav highlight does.

**The Selection Is Not The Pen Rule.** `::selection` is solid hi-ink (the deep blue of highlighted words) with paper text. It stays blue and on-brand, but it's saturated and solid, so selected text can't be mistaken for the pale highlighter swipe.

**The Crayon Belongs To The Stickers Rule.** Orange exists only inside Nathan's crayon sticker rasters. No UI element, border or text is ever orange.

## Typography

**Display Font:** Brygada 1918 Variable (with Iowan Old Style, Georgia, serif)
**Body Font:** Schibsted Grotesk Variable (with ui-sans-serif, system-ui), stylistic set `ss01` on
**Label/Mono Font:** ui-monospace, SF Mono, Menlo (Agent view only)

**Character:** A warm, slightly bookish serif that talks in full sentences, paired with a crisp grotesk that handles names, dates and buttons. Italics are true italics and are used for spoken emphasis inside serif statements ("*useful*", "*love using*").

### Hierarchy
- **Display** (500, 40/48 phone, 64/64 from 760px, 80/80 from 1280px, -0.025em): page headlines and the closing "Let's jam". Capped at 80% of the column from 760px.
- **Headline** (500, 32/40, -0.015em): region headings inside a page (Japan regions).
- **Statement** (450, 24/32 phone, 32/40 from 900px, -0.01em): the big serif sentence that opens a ruled row. 85% of the column from 900px.
- **Title** (500, 24/32): serif list terms (How I work).
- **Lede** (400, 20/32): the paragraph under a page headline, 60% of the column from 760px.
- **Body** (400, 16/24): running text in Pencil, 75% of the column from 900px.
- **Label** (600, 14/24): row labels in the left margin, box headings, form labels.
- **Small** (400, 14/24): nav links, dates, detail lines, captions, footer.
- **Caption** (400, 12/16): tooltips, theme notes, the Currently keys. The only size off the 8px line grid's size rule, and always on a 16px line.

### Named Rules
**The Type Step Rule.** Type moves between fixed steps at breakpoints (40, 64, 80; 24, 32). Never a fluid `clamp()`.

**The 80px Ceiling Rule.** No text on the site is larger than 80px.

**The Share-Of-Column Rule.** Text width is a percentage of its container (80% display, 85% statement, 75% body, 60% lede). Never a `ch` measure.

## Layout

An 8px system. Every type size, line height, gap and padding is a multiple of 8px (`s-1` 8px through `s-20` 160px), with 12px type on a 16px line the only sizing exception. The content column is `max 1240px`, centred, with a gutter of 16px, 32px from 760px and 48px from 1100px.

Page grammar: a **page head** (128px top / 64px bottom, 160px / 96px from 760px) holding the display headline and lede; then **ruled rows**, each opened by a hairline inset to the gutters, 32px above content and 96px below (128px from 900px). From 900px a row is a 1fr / 3fr grid: label in the left margin, content right. Section headings stay visible at every width; at 20px bold they read as headings, never as eyebrow labels. Every page ends with the closing "Let's jam" block and a quiet footer.

Lists of a title plus a detail (roles and dates, qualifications and providers) stack: title, then a quieter 14px Pencil line below, separated by hairlines. They never split into two columns. Photo layouts are composed, not uniform: one lead frame and three supporting frames on a six-column grid, and masonry columns (1, 2 from 700px, 3 from 1100px) for galleries.

Breakpoints in use: 700, 720, 760, 900, 1000, 1100, 1280px. **Half-steps inside controls.** Small controls (nav pill links, menu rows, tooltips, chips) may use 4px and 12px insets so that the control's outer size lands on the 8px grid: a nav link is 4 + 24 + 4 = 32px, a mobile nav link 8 + 24 + 8 = 40px. Half-steps are for padding inside a control only, never for gaps, margins or layout spacing.

## Elevation & Depth

The notebook is flat. Content never carries a shadow except the small Currently thumbnails. Depth belongs to the floating chrome only: glass pills and poppers blur and saturate what is behind them (`blur(18px) saturate(1.6)`), carry a 1px inset edge, and sit on one soft dropped shadow. Under the nav, a fixed 80px veil stacks four blur layers (8, 4, 2, 1px), each masked into the next, plus a fading paper wash, so the page dissolves under the nav with no visible edge.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 8px 28px -10px var(--shadow-colour)`): nav pill, tools pill, tooltips, theme menu, mobile panel.
- **Lift** (`box-shadow: 0 2px 8px -2px var(--shadow-colour)`): small thumbnail images inside a box.
- **Glass edge** (`box-shadow: inset 0 0 0 1px var(--glass-edge)`): paired with Float on every glass surface.

### Named Rules
**The Clear Sky Rule.** Nothing at or above the nav may create a backdrop root: no `filter`, `opacity`, `mask`, `backdrop-filter` or `view-transition-name` on the nav bar or the tools pill itself. The tools pill draws its glass on `::before` so nested poppers can still blur the page.

**The Flat Page Rule.** Shadows belong to floating chrome. Page content separates with hairlines and the one tonal band, never with cards and shadows.

## Shapes

Two families. Controls are full pills (999px): nav pill, nav links, tools pill, buttons, chips, the skip link. Containers are gently rounded: 16px for the hairline box and theme menu, 24px for the mobile panel, 12px for tooltips and menu rows, 8px for photos, inputs and thumbnails. Rules are always 1px hairlines in `rule`. Icons are drawn SVG strokes (1.6 to 1.7 stroke, round caps and joins, 16px in chrome, 1em in links); the theme icon is a half-filled circle.

**The One Box Rule.** At most one hairline box per page (Currently on Home, the paired lists on Work, the form on Contact). Everything else is ruled rows.

## Components

### Buttons
Ink-filled, pill-shaped, quiet until touched.
- **Shape:** full pill (999px).
- **Primary:** Ink fill, Paper text, 600 weight 16/24, 12px by 24px padding.
- **Hover / Focus:** fill shifts to Ultramarine; presses scale to 0.97; focus is the global 2px Ultramarine outline at 3px offset.
- **Small ink button:** the Agent view Copy button, same fill at 14/24 with 4px by 16px padding.

### Chips
- **Style:** hairline-bordered pills, 8px by 16px (contact intents) or 4px by 16px (Japan region jump links).
- **State:** intent chips select to an Ink fill with Paper text; region chips fill with the highlighter on hover.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** transparent on paper (or on Shaded Paper inside the band).
- **Shadow Strategy:** none (see The Flat Page Rule).
- **Border:** 1px hairline; internal lists divided by hairlines.
- **Internal Padding:** 24px, 32px from 900px on Work and 760px on Contact.

### Inputs / Fields
- **Style:** Paper background, 1px hairline border, 8px radius, 8px by 12px padding, 48px minimum height; labels in Label style above.
- **Focus:** border turns Ultramarine with a 3px highlighter halo; hover darkens the border to Pencil.
- **Error / Disabled:** Brick border and a 14px Brick message; a sending button drops to 0.6 opacity.

### Navigation
A centred glass pill holding Home, Work, Life, Contact in 14/24 Pencil labels. The current section sits on a highlighter pill (Highlighter Ink label) that slides between links on a spring curve (720ms, `linear()` spring with about 6% overshoot), moving by translate and width only. Hover tints idle links with a 6% ink wash, only under `(hover: hover)`. Under reduced motion the pill jumps.

A separate glass tools pill sits at the right gutter on desktop: Human/Agent icon toggles (pressed state Ink fill) with glass tooltips, and the half-circle theme button opening a Light / Dark / System menu (active row on the highlighter). Below 720px the tools collapse into a 48px "more" button opening a labelled panel; active rows there are highlighter background, bold Highlighter Ink label and a tick. Mobile nav links grow to 40px tall touch targets.

### The Highlighter
The site's signature. A translucent `hi-bg` band drawn as a background gradient (78% tall, sitting at 62%) behind `hi-ink` text, cloned across line breaks. The page's one resting swipe draws in left to right (900ms, ease-out, 300ms delay). Arrow links ("See ...") carry a 2px highlighter underline that floods to full height on hover while the drawn SVG arrow nudges 4px right. The closing "Let's jam" floods on hover and its shaka sticker tilts.

### Stickers
Nathan's crayon rasters (WebP, with still PNGs served under reduced motion). The Nathan sticker sits above the home headline and pops in; Bindi sits tilted 5 degrees in the band; the shaka follows "Let's jam" at 1em. They are the only illustrations and the only place orange appears.

### Ink Dab Cursor
On fine pointers only, a 32px highlighter dab trails the real cursor, grows to 64px over interactive elements and squeezes to 0.8 on press. Under reduced motion it follows without easing.

**Section headings.** Every section heading on the site uses one style (`.row-heading`): Schibsted 20/32 at 700, visible at every width. That covers the row margin headings on Home (Leading teams, How I work, Teams I've worked with), Work (each employer, with any parent company as a 14px Pencil line beneath) and Life (Photography, Japan 2026), plus the Currently box, Work's Also and Education, Contact's Elsewhere, and Nathan's name in the Home intro. On desktop they sit in the left margin; on mobile they sit above their content.

**No double hairlines.** A list's closing line never sits directly above a section's opening hairline at the same width. On mobile, where both run full width, the list's closing line is dropped and the section hairline closes it.

**Two kinds of link.** Action links (`.go`, "Let's jam") fill with the highlighter box on hover: they're the next step. Utility links (footer, Elsewhere profiles) stay quiet: a hairline underline that turns highlighter ink on hover, never the box.

## Do's and Don'ts

### Do:
- **Do** keep every size, line height and gap on the 8px scale; 12px type on a 16px line is the only exception.
- **Do** step type at breakpoints (40, 64, 80px display) and cap any text at 80px.
- **Do** set text width as a percentage of its container.
- **Do** use one resting highlighter swipe per page, on the phrase that carries the page.
- **Do** mark the active nav section with the sliding highlighter pill, and active mobile menu rows with highlighter background, bold Highlighter Ink label and a tick.
- **Do** stack title-plus-detail lists: title, then a quieter 14px Pencil line.
- **Do** gate hover effects behind `@media (hover: hover)`.
- **Do** draw every arrow and icon as an inline SVG stroke.
- **Do** honour reduced motion: no animation, still-frame stickers, the nav pill jumps.

### Don't:
- **Don't** use a fluid `clamp()` for type or a `ch` measure for widths.
- **Don't** use the highlighter for `::selection`; selection is an ink/paper inversion.
- **Don't** use Unicode glyphs or emoji as icons; the shaka on the site is a sticker image.
- **Don't** put a filter, opacity, mask, backdrop-filter or view-transition-name on the nav bar or tools pill.
- **Don't** add a career chart, month grid or staircase to Work.
- **Don't** lay a title and its detail out in two columns.
- **Don't** show a row label above a big statement below 900px.
- **Don't** introduce orange, cream or terracotta outside the stickers.
- **Don't** add shadows or cards to page content, or more than one hairline box per page.
