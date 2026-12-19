---
name: Quiet Specimen
description: A personal site set like a calm type specimen, with flat paper, ink black, one grotesk, and orange only as a hairline mark.
colors:
  paper: "#f5f5f2"
  paper-deep: "#eaeae5"
  rule: "#d4d4cc"
  rule-strong: "#8c8c84"
  ink: "#111110"
  ink-soft: "#3f3f3a"
  ink-faint: "#66665f"
  mark: "#e5451c"
  mark-ink: "#b5360f"
  night-paper: "#121211"
  night-paper-deep: "#1c1c1a"
  night-rule: "#2f2f2c"
  night-rule-strong: "#6f6f68"
  night-ink: "#f0efe9"
  night-ink-soft: "#c6c5bd"
  night-ink-faint: "#94938b"
  night-mark: "#ff6a3d"
  night-mark-ink: "#ff8b65"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
    fontVariation: "'opsz' 96"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
    fontVariation: "'opsz' 96"
  headline-post:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline-prose:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title-sm:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 650
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  lede-index:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 1.6vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-prose:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.75
  body-sm:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  plate-text:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 650
  plate-label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "10px"
    fontWeight: 400
    letterSpacing: "0.06em"
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: "1.1rem"
    letterSpacing: "0.06em"
    fontFeature: "tnum"
  code:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0px"
  avatar: "50%"
spacing:
  hair: "0.25rem"
  entry: "1.125rem"
  u: "1.5rem"
  section: "4.5rem"
  gutter: "clamp(1.25rem, 4vw, 3rem)"
  column: "42rem"
  page: "78rem"
components:
  link:
    textColor: "{colors.ink}"
  link-hover:
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  section-head:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "0 0 0.625rem"
  sample-entry:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "1.125rem 0"
  list-entry:
    textColor: "{colors.ink}"
    typography: "{typography.title-sm}"
    padding: "1.125rem 0"
  avatar:
    rounded: "{rounded.avatar}"
    size: "2rem"
  code-block:
    backgroundColor: "{colors.paper-deep}"
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.none}"
    padding: "1rem 1.25rem"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0.25rem 0.75rem"
---

# Design System: Quiet Specimen

## Overview

**Creative North Star: "The Quiet Specimen"**

The site reads like a type specimen from a careful foundry: one good grotesk on flat paper, set at a few clear sizes, with tiny mono readouts doing the bookkeeping. The name opens the index plainly large, a two-field readout says the role and the company, and the work follows as calm sample lines. Hierarchy comes from size and weight alone. Colour barely appears.

It is deliberately quiet. A louder first version had the name filling the screen edge to edge, a live weight slider and a load animation. The owner rejected it as too fancy, so none of that is part of the system. The design should never read as a frontend showcase; visitors judge the engineering. It should not feel sterile either: the round cat avatar, the orange hairline under the Email link, and the specimen's even rhythm keep some warmth.

**Key Characteristics:**
- Flat paper ground in both themes, with nothing behind the words.
- One grotesk (Bricolage Grotesque) for everything a visitor reads; Geist Mono only for small uppercase readouts.
- Hierarchy by scale and weight; current and hover states are set heavier, never recoloured.
- Hairline rules between entries and an ink rule under each section head; no cards, shadows or rounded panels.
- Orange is a mark, never a field.

## Colors

A near-neutral paper and ink palette with one orange used in hairlines and small marks.

### Primary
- **Foundry Orange** (mark): link underlines on hover, the underline under the first link in a links row, focus outlines, text selection, list markers in prose, and the caret. Never a fill, never body text.
- **Deep Foundry Orange** (mark-ink): the only text-weight orange. Used for plate numbers in figure captions, the "In progress" status, and an entry reached by its anchor link. It holds 4.5:1 on paper.

### Neutral
- **Flat Paper** (paper): the page ground, browser theme colour, and the text colour of selected text.
- **Deep Paper** (paper-deep): code blocks, inline code and the fill inside plates. The only filled surface.
- **Hairline** (rule): the rule between list entries, the header's bottom rule, and the footer rule.
- **Strong Hairline** (rule-strong): the resting underline of links and the scrollbar thumb.
- **Ink** (ink): headings, body text, and the ink rule under section heads, readouts, plate captions and turns.
- **Soft Ink** (ink-soft): descriptions, ledes and supporting copy.
- **Faint Ink** (ink-faint): mono readouts, dates, stack lines and place names.

Dark theme reprints the same roles white on black with the `night-` values. Light is the default; the header switch flips to dark and remembers the choice.

### Named Rules
**The Mark, Not Field Rule.** Orange appears only as a line, an outline, a selection or a short run of small text. If orange covers an area, it is wrong.

**The Two Prints Rule.** Every colour role has a night counterpart, and dark is the same page printed in reverse, never a different mood.

## Typography

**Display Font:** Bricolage Grotesque (with system-ui)
**Body Font:** Bricolage Grotesque (with system-ui)
**Label/Mono Font:** Geist Mono (with ui-monospace)

**Character:** A grotesk with a little warmth in its curves, used at an optical size of 96 for headings so they stay crisp, paired with a plain mono kept small and uppercase for anything that reads like a measurement.

### Hierarchy
- **Display** (700, clamp 2.5–4.25rem, 1.05): the owner's name on the index, once.
- **Headline** (700, clamp 2.25–3.5rem, 1.05): page titles on Projects, Experience, Blogs and the not-found page.
- **Headline, post** (700, clamp 2–3rem, 1.05): post and project titles.
- **Headline, prose** (700, 1.625rem, 1.25): section headings inside a post.
- **Title** (650, 1.5rem, 1.25): project names in the sample list.
- **Title, small** (650, 1.25rem, 1.3): organisations, award titles and post titles in list entries.
- **Lede** (400, 1.1875rem, 1.55): page introductions, 34em measure. The index intro is the fluid **Lede, index** (1.1875–1.375rem, 1.5).
- **Body** (400, 1.0625rem, 1.6): descriptions at a 38em measure.
- **Body, prose** (400, 1.125rem, 1.75): post bodies.
- **Body, small** (400, 1rem): readout values, and post bodies on phones.
- **Caption** (400, 0.9375rem, 1.5): plate captions, decision notes, back links and section-head links.
- **Plate text** (650, 13–14px) and **Plate label** (Geist Mono, 10px, uppercase): type inside a plate's SVG, set in pixels because the drawing has a fixed grid.
- **Label** (Geist Mono 500, 0.75rem, 0.06em tracking, uppercase, tabular figures): section heads, readout terms, dates, status, stack, plate numbers, the theme switch and the footer.

### Named Rules
**The Weight Is the State Rule.** Hover and current location are shown by setting text heavier (navigation 400 to 600 on hover, 750 when current), never by recolouring it.

**The Mono Is a Readout Rule.** Mono appears only for small uppercase labels, numbers and code. It never sets a heading or a sentence.

## Layout

One left-aligned axis on every page. The page is centred at up to 78rem with a fluid gutter (1.25–3rem). Readable text keeps a 34–38em measure even on wide screens; posts and project pages hold a 42rem column, which is also the plates' width. Vertical rhythm runs in units of 1.5rem: list entries have 1.125rem of padding, sections sit 4.5rem (3u) apart at every width, and more space always sits above a section head than below it.

The index pairs Experience and Recognition in two columns above 60rem and stacks them below. Under 40rem the header wraps its page links onto a second line, a sample entry's status and year move under its name, and term lists stack.

## Elevation & Depth

Completely flat. There are no shadows, blurs or overlays anywhere. Separation comes from hairline rules, an ink rule under section heads, and deep paper as the only fill.

### Named Rules
**The Ruled, Not Raised Rule.** If something needs separating, rule it. Never lift it.

## Shapes

Every corner is square, with one exception: the owner's avatar in the header is a 2rem circle. Lines are 1px: hairline between entries, ink under section heads and captions, dashed for anything provisional (empty states). The one icon is a drawn up-right arrow with square caps at 1.6 stroke, rotated for the back link.

## Components

### Header
A slim row on every page, closed by a hairline.
- **Left:** the round avatar and the owner's name, linking home (600 weight).
- **Navigation:** page names in body type at 400; hover sets them at 600, the current page at 750.
- **Theme switch:** a mono label reading "Light" or "Dark", soft ink, turning ink on hover.

### Links
- **Default:** ink text, 1px underline at 0.22em offset in strong hairline.
- **Hover:** the underline turns orange (160ms ease-out). The text colour does not change.
- **Focus:** a 2px orange outline at 3px offset, site-wide.
- **Links row:** 600 weight; the first link (Email) carries an orange underline at rest so the main action is plain. Unavailable links read "· soon" in faint ink.

### Readout
Under the name on the index: two term-and-value pairs (Role, At), terms in the mono label, values in body type.

### Section Head
The section's name in the mono label, set in ink, with an optional link at the right ("All 10 projects"), over a 1px ink rule.

### Sample Entry (signature)
How projects are listed, on the index and the Projects page. The project name in the Title style, linking to its page with a hairline underline that turns orange on hover; status and year as a mono readout at the right; the description below in soft ink; the stack as a faint mono line. On the Projects page each entry adds source links, the decision note, and an anchor target. Entries are divided by hairlines.

### Status
A mono label with four states and no badges: Released, Complete and Study in faint ink; In progress in deep orange, the only state that is still changing.

### List Entry
Roles, education, posts and awards: a small-title line with a mono meta at the right (dates, a year or a figure), an optional subline (role and place), then a soft-ink description. Hairline below.

### Plate
A project's schematic, drawn as inline SVG in the page's own inks at the 42rem column width: boxes in ink with no fill, wires and open arrowheads in faint ink, deep paper as the only fill, dashed boxes for designed-but-unbuilt parts. The caption sits under an ink rule, with "Pl. 01" in deep orange beside a soft-ink sentence. On phones the drawing keeps a 34rem minimum and scrolls sideways.

### Decision Note and Term Lists
Two-column lists with mono label terms and soft-ink answers; they stack on phones.

### Turn
Previous and next under an ink rule: a mono direction label over the title at 1.25rem and 600 weight, which sets heavier on hover.

### Footer
A hairline, then two mono labels: the owner's name, and the colophon "Set in Bricolage Grotesque and Geist Mono".

## Do's and Don'ts

### Do:
- **Do** keep vertical spacing in units of 1.5rem and readable text at a 34–38em measure.
- **Do** show hover and current states with weight.
- **Do** keep orange to lines, outlines, selection and short runs of small text.
- **Do** set dates, counts and stack lines in the mono label with tabular figures.
- **Do** give every new colour role a night counterpart.
- **Do** keep motion to underline-colour and weight transitions, 160–200ms on the ease-out curve.

### Don't:
- **Don't** add a live type control, entrance or scroll animation, or display type that fills the screen. The owner turned these down as too fancy.
- **Don't** add shadows, gradients, cards or rounded panels; the avatar is the only round shape.
- **Don't** fill an area with orange or recolour text to show state.
- **Don't** use mono for headings or sentences.
- **Don't** put a label above a page title; labels name sections and fields only.
