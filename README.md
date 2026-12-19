# Vale

Vale resume for job hunt. A single-page portfolio and CV for a painter and printmaker (React 19 + Vite).

```
deno install
deno task dev      # local
deno task build    # production build to dist/
```

# Design rules

These rules are reverse-engineered from the code (`src/style.css` and the components). Follow them when adding or changing anything, so the page stays one coherent system.

## 1. Concept

- **Metaphor: a studio wall.** The page is a graph-paper desk where paper objects (sheets, polaroids, sticky notes, tape, pins) sit and can be moved around. Every visual decision should support "handmade, warm, a little playful, but still a professional CV".
- **Two modes of content:**
  - *Index* (`Index.jsx`): an ordered read: statement, resume, certifications button, contact.
  - *Photo archive* (`Photos.jsx`): a playful pinboard to explore.
- **Voice:** first person, short, gentle, concrete ("A practice of keeping.", "Book a project."). No corporate language. Headings end with a period.

## 2. Colour

All colours are CSS variables on `:root`. Never hard-code a new hex in a component.

| Token | Hex | Role |
|---|---|---|
| `--peri` | `#979DF9` | Brand colour. Page canvas and splash background. Also `theme-color`. |
| `--chalk` | `#FCFBF9` | Paper. Sheets, sidebar, polaroids, buttons, lightbox. Also text on dark. |
| `--ink` | `#232129` | All body text, borders, active states, focus ring. |
| `--coral` | `#F58A73` | Hover feedback, tape. |
| `--terra` | `#B84A33` | Accent. Eyebrow labels, section subheads, arrows, primary button, pins. |
| `--butter` | `#F7E8A4` | Sticky notes. |
| `--blush` | `#F9EBF0` | Alternate sticky notes, image placeholder. |
| `--line` | `ink @ 12%` | Hairline dividers. |
| `--grid` | `white @ 22%` | Graph-paper lines on the canvas. |

Rules:
- **Periwinkle is the stage, chalk is the content.** Long-form reading always happens on chalk, never directly on periwinkle. Only big display type (hero, page title) goes straight on periwinkle, and it is `chalk` or `ink`.
- **Terracotta is the only accent for information** (labels, links, arrows). **Coral is only for hover/decorative.** Don't swap them.
- **Ink is the only dark.** No pure black, no grey text except the two muted greys already in use (`#4a4752` for CV descriptions, `#5b5862` for secondary links).
- Selected/active = ink background with chalk text. Hover = coral background (nav, filters, CTA) or terra text (list rows, links).

## 3. Typography

Four families, each with one job:

| Font | Token | Used for |
|---|---|---|
| Instrument Serif | `--serif` | Display: hero, `h2` section titles, pull statement, work titles. Regular weight, tight leading (0.82 to 1.1). |
| Inter (400/500/600) | `--sans` | Body, navigation, buttons. Base 16px / 1.6. |
| Caveat (600/700) | `--hand` | The "human" layer: splash, CTA, captions, sticky notes. Never for paragraphs. |
| Space Mono | `--mono` | Metadata: eyebrow labels, dates, filters, hints. Always 12 to 13px, uppercase, `letter-spacing: .08em`. |

Rules:
- **Hierarchy per section:** mono eyebrow with number (`01 — Artist statement`) → serif `h2` → content. Keep this pattern for every new section.
- **Fluid display sizes** use `clamp()` (hero `80 → 210px`, `h2` `40 → 72px`). Don't use fixed px for display type.
- **Italic serif is for emphasis only** (the word "worlds" in the hero).
- Body copy max width: `30ch` for the statement, two columns for supporting text.
- Small body text (CV descriptions, bio) is 14px. Nothing below 12px, and 12px is only for mono labels.

## 4. Layout & grid

- **Desktop:** fixed 240px left sidebar (`--side`) + `main` with `margin-left: var(--side)`. Content sits in `.wrap`: max 1040px, centred, 40px side padding.
- **Background grid:** 56px graph-paper squares (white lines at 22%) on `.canvas` and `.splash`. Elements may overlap or be offset against it.
- **Sections are sheets.** Each index section is a chalk `.page` card: 4px radius, soft shadow, `56px` bottom margin, padding `56px` vertical and `clamp(24px, 5vw, 64px)` horizontal.
- **Hero** fills the viewport (`min-height: 100vh`), content vertically centred, with the headline stacked and offset (second line indented `.9em`, pulled up `-.08em`) to feel collaged.
- **CV rows:** a two-column grid (110px date | content) separated by hairlines. Titles/skills use the pill tag style.
- **Photo board:** fixed 240px columns (`repeat(auto-fill, 240px)`) centred in the page with `justify-content: center`, so photos stay centred at any width. Gaps `44px 32px`, items tilted ±5°. Images use `object-fit: cover; object-position: center`, and the sidebar avatar and lightbox (image and caption) are centred.
- **Spacing scale (in practice):** 2 / 4 / 8 / 12 / 16 / 20 / 24 / 28 / 32 / 40 / 56 px. Stay on this scale.

## 5. Shape language

- **Sheets/cards:** 4px radius (paper corners).
- **Pills (99px):** buttons, filters, tags, skip. Anything clickable and small.
- **Blob:** the hero CTA uses an organic radius (`58% 42% 55% 45% / 55% 50% 50% 45%`) with a 2.5px ink border. It is the only hand-drawn shape, so keep it unique to the main call to action.
- **Avatar tiles:** rounded squares (28px splash, 22px sidebar, 12px mobile), never circles.
- **Borders:** ink, 1 to 1.5px for controls (2.5px for the CTA). Hairlines use `--line`.
- **Depth:** one shadow for all resting paper (`0 10px 24px rgba(35,33,41,.16)`), a stronger one on hover (`0 16px 32px … .24`), and a dark one for the modal. No other elevation values.

## 6. Components

**Splash**
- Shown once per session (`sessionStorage.seen`; an inline script in `index.html` sets a class before paint to prevent flash).
- Avatar, name, typed tagline (about 1s), then fade (0.4s). A **Skip** button is always present and there is a 2.5s hard fallback. Never block the user on it.

**Sidebar (desktop) / top bar (≤820px)**
- Avatar (links home) → bio → main nav → secondary links pinned to the bottom (LinkedIn, CV PDF).
- Nav items: 44px tall, ↗ arrow in terra, hover coral, current page = ink pill with chalk text and `aria-current="page"`.
- Section shortcuts (Works, Exhibitions, Book a project) don't get the "current" style; only real views do.

**CTA (`.cta`)**: one per screen, hand-written, blob shape. Hover tilts −2° and lifts 2px, press scales to 0.97.

**Button (`.btn`)**: pill, terra fill, chalk text, 600 weight. Hover turns ink and lifts 2px.

**Board toolbar**: one dashed mono pill, "Restablecer" (resets dragged items). There are no filters or categories: every certificate is always visible together.

**Certificaciones section (03)**: intro paragraph and a single `.btn` "Certificaciones" that opens the photo page.

**Sticky notes (`.stick`, `.note`)**: butter or blush, Caveat, slight rotation. Used for asides and personality ("psst: the good light is only 3–5pm"), never for essential information.

**Polaroids**: chalk frame, 4:5 image, handwritten caption, fixed with a pin (terra dot) or, on every third, tape (coral strip). Hover: stronger shadow and 1.03 image zoom.

**Lightbox**: native `<dialog>`, chalk frame, 65% ink backdrop, max `min(92vw, 620px)`, image max 70vh, 44px round close button. Closes on backdrop click or the close button.

## 7. Interaction & motion

- **Everything paper can be dragged** (`[data-drag]`): hero words, hero sticky, every polaroid and note. Rules:
  - 5px movement threshold before a drag starts, so clicks still work. A drag never counts as a click.
  - `touch-action: pan-y`: vertical scroll always works on touch.
  - Cursor: `grab` / `grabbing`, dragged item rises (`z-index: 5`).
  - A visible hint (`+ Drag to move`) on the hero and a **Reset layout** on the board. Playful interactions must be discoverable and reversible.
- **Navigation** is state-based (no URL changes). Switching view or section scrolls to the target or top.
- **Easing:** `--ease-out: cubic-bezier(.23,1,.32,1)` for everything that enters or responds; never `ease-in`. Colour-only changes use plain `ease`.
- **Durations:** 0.16s press/hover feedback, 0.2 to 0.3s movement and shadows, 0.45 to 0.6s entrances and scroll reveals (decorative, never blocking).
- **Feedback pattern:** hover = lift (`translateY(-2px)`) or colour; every pressable thing has `:active { transform: scale(.97) }`; cards = shadow.
- **Hover only on real pointers:** hover styles live in `@media (hover:hover) and (pointer:fine)`.
- **Entrances:** `.enter` (hero, page title) rises in with 90 to 200ms offsets and waits until the splash is gone (`html.seen`). `.reveal` sections fade/rise once when scrolled into view. Photo board items pop in staggered (45ms, capped at 10). Switching view fades the page in. The lightbox fades and scales from 0.96 (never from 0).
- **Animate with `translate`/`scale`/`opacity` properties, not `transform`,** for entrances and drag lift: `transform` belongs to the drag system (`--x`, `--y`, `--r`). Entrance keyframes use `animation-fill-mode: backwards` so they never override later states.
- **Drag lift:** a dragged item scales to 1.04 with a deeper shadow.
- Don't animate layout properties (`padding`, `width`, `height`); slide with `translate`.
- **Reduced motion:** `prefers-reduced-motion` removes all transitions and animations, uses instant scroll, and the splash skips typing. Keep this working for any new motion.

## 8. Responsive behaviour (breakpoint 820px)

- Sidebar becomes a **sticky top bar**: smaller avatar (48px), nav in a horizontal scroll, bio and secondary links hidden.
- `main` loses its left margin; `.wrap` padding drops to 20px.
- Two-column text → one column. CV rows stack (date above content).
- Sticky note in hero is smaller (140px, 19px type) and moves closer to the edge.
- Hero height subtracts the top bar (`100vh − 70px`).

## 9. Accessibility rules

- **Touch targets:** at least 44px on all primary controls (nav, filters, close, skip, CTA). Secondary footer links are 36px.
- **Focus:** a visible 3px ink outline with 3px offset on `:focus-visible`. Never remove it.
- **Semantics:** one `<nav aria-label="Main">`, `aria-current="page"` for the active view, `aria-pressed` for filters, `role="group"` with a label for the filter bar, native `<dialog>` for the lightbox (focus trap and Esc for free), `role="status"` on the splash.
- **Images:** informative images have real `alt` text. Decorative ones (splash avatar) use `alt=""`. The hero `h1` keeps an `aria-label` for the split spans.
- **Language and metadata:** `lang="en"`, descriptive `<title>` and meta description.
- **Motion:** respect reduced motion (see 7). The splash can always be skipped.
- Don't convey state by colour alone (active filter also changes fill and text colour, current page also inverts).

## 10. Content rules

- **Language: everything visible is in Spanish** (the page is a Spanish-language resume; `<html lang="es">`). The hero title and sticky notes are in Spanish too (`HERO` in `content.js`).
- **Profile:** newly graduated psychologist with an educational orientation (children and adolescents, inclusion). Voice stays first person, short and warm.
- Section numbering in mono eyebrows; order is fixed: 01 Acerca de mí → 02 Currículum → 03 Certificaciones → 04 Contacto.
- Menu order: Intro, Certificaciones (photo page), Experiencia (02), Certificaciones (03 section), Contacto. **On phones (≤820px) the menu shows only Intro and Certificaciones**; the rest are desktop-only (`desk-only`, flag in `Sidebar.jsx`).
- The "Experiencia formativa" CV block has blank dates on purpose (the column stays, empty; hidden on phones).
- The hero has one call to action: **INTRO** (scrolls to 01).
- Dates in the CV use mono, ranges with an em dash (`Sep — Nov 2025`).
- Certificates have no categories: all live together on one page. Each has a document kind (Curso, Constancia, Taller…) shown in the lightbox.
- Placeholders to replace: certificate titles/kinds and photos (picsum.photos), CV PDF (`public/cv.pdf` doesn't exist yet), avatar (`public/avantar.jpeg`).

## Cómo editar el contenido

Almost all text lives in **`src/content.js`**; you rarely need to touch the components.

| To change… | Edit in `content.js` |
|---|---|
| Hero title and sticky notes | `HERO` |
| "Acerca de mí" text | `ABOUT` (`lead` is the big sentence, `cols` the two paragraphs) |
| CV blocks and rows | `CV` (each row is `[fecha, título, descripción]`; add or remove blocks and rows freely) |
| Tags at the end of the CV | `SKILLS` (title in `SKILLS_TITLE`) |
| Certification intro text | `CERTS_INTRO` |
| Add a certificate | Add one object to `PHOTOS` |
| Sticky notes on the board | `NOTES` |
| Sidebar footer links (LinkedIn, CV PDF) | `LINKS_MORE`. Put the CV at `public/cv.pdf`. |
| Contact section (button goes to LinkedIn) | `CONTACT` |

**Add a certificate:**

1. Put the image in `public/certificaciones/` (e.g. `curso-inclusion.jpg`).
2. Add to `PHOTOS`:
   ```js
   { title: "Nombre del curso", kind: "Constancia", detail: "Institución · 2026", img: "/certificaciones/curso-inclusion.jpg" },
   ```
   Without `img` the item shows a placeholder photo (`seed`).
3. Keep images around 600×750 (4:5); they are cropped with `object-fit: cover`.

Menu labels are in `src/Sidebar.jsx` (`LINKS`), the splash tagline in `src/Splash.jsx`, and the hero in `src/Index.jsx`.

## 11. Known gaps (UX review)

Things that break the rules above or are worth fixing:

1. ~~**Contrast:**~~ Fixed. The old terracotta `#C7563E` was 4.2:1 on chalk, below AA for small text. `#B84A33` is about 5:1. The ink hint text on periwinkle was already fine (about 6:1).
2. **Nav links use `href="#"`** with JS navigation: no shareable URLs, no browser back button, and the links don't work without JS. Consider hash or real routes.
3. **Dragging has no keyboard equivalent.** It is decorative. The lightbox trigger is now a real `<button>`, so photos open from the keyboard.
4. ~~**Hidden filters**~~ Removed: the photo page no longer has filters.
5. **Mobile top bar hides the bio and social links**, so the CV PDF and Instagram aren't reachable on phones. Surface them in the contact section.
6. **Fonts load from Google** with `display=swap`: expect a flash of fallback type. Self-host or preload the display faces.
7. **Dependence on external placeholder photos** (picsum) means layout and alt text will change once real work is added: re-test the 4:5 crop with real artwork.
