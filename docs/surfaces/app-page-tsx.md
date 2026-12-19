---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/projects/page.tsx","app/blogs/page.tsx","app/experience/page.tsx"]
---

# Surface brief: site (home, work, blogs, resume)

## Scope and mode

The whole site, built in one visual world. The home page is **Persuade**, but quietly: a recruiter decides whether to get in touch, and an engineer decides whether to read. Post pages are **Read**. Routes are `/`, `/projects`, `/blogs`, `/blogs/[slug]` and `/experience` (the old `/work` and `/resume` URLs redirect).

## Audience, job, action

- Recruiters skim for 30 seconds. They should leave with "backend engineer, Software Engineer II at Zeta" and email, or open the resume.
- Engineers arrive on a post, read it, then look at what else exists.
- Proof is real repos and posts. Until the owner supplies them, content is clearly marked as placeholder. Employers, metrics and dates are never invented.
- The owner is primarily a backend engineer. The design must stay plain and functional, so that no visitor reads it as a frontend showcase.

## Direction contract

THESIS: A quiet type specimen of its owner: the name set plainly large in one good grotesk, the work set as calm sample lines beneath. It refuses the drawing-sheet rail, the dark terminal portfolio, and the white template with a centred headline over cards; it also refuses showiness (the owner rejected the loud first build as too fancy).

OWN-WORLD: Flat near-neutral paper (#f5f5f2) and ink black; one orange used only as a hairline mark (link underlines, focus, plate numbers, in-progress status). Bricolage Grotesque for everything readable; Geist Mono, tiny and uppercase, for readouts, dates, status and stack. Hierarchy by scale and weight. Current and hover states are set heavier, never in a new colour. Hairline rules, square corners, no shadows, no cards, no motion beyond underline and weight transitions. Dark is the same page printed white on black.

STORY: A visitor reads the name, the role and company in the readout, then the one-paragraph intro and the links; projects follow as sample lines; recruiters find Email at once, engineers open a project or post.

FIRST VIEWPORT: A slim header (round avatar, name, page links, theme). Below, the name at about 4rem, a mono Role / At readout, the intro at about 1.25rem, and the links row with Email first. The Projects list starts near the fold.

FORM: Variable-font specimen (dealt challenger, bolder register re-roll 1, chosen by the user), then toned down at the user's request: the weight slider, load sweep, edge-to-edge name and orange surname were removed. Seed key: c8a6a9d7. Kept raises: plates numbered Pl. NN; current and hover by weight; one left axis for every page.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- The owner still has to supply:
  - real projects
  - more posts
  - the resume PDF
  - the LinkedIn URL
  - the domain
  - experience dates
- Assumptions in the current build:
  - The contact email is the owner's Gmail.
  - The intro wording "I build the systems behind the product" is a draft for the owner to confirm.
