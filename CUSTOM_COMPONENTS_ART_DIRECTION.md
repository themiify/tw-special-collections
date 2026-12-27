# Custom Components Art Direction

## Visual Research & Design Philosophy

Before redesigning the six editorial components, we studied luxury fashion and editorial e-commerce references including **COS**, **TOTEME**, **Lemaire**, **Jacquemus**, **Massimo Dutti**, and **Aesop**. Across these houses, the storefront behaves like a printed monograph or gallery exhibition:

- **Typography as Architecture**: High-contrast editorial serif headings (`Cormorant Garamond` / `Amiri` / `Noto Naskh Arabic`) paired with clean geometric sans-serif UI metadata (`Plus Jakarta Sans` / `Inter` / `IBM Plex Sans Arabic`).
- **Restraint & Negative Space**: Neutral stone/linen surfaces (`#f7f5f1`), deep ink (`#20201e`), 1px hairline rules (`--hairline`), sharp 0px photographic frames, and zero generic rounded-card clutter or drop shadows.
- **Asymmetric Layering**: Overlapping title blocks, numbered plate/scene indices (`01`, `02`, ...), and integrated product discovery slots.

---

## Component-by-Component Art Direction

### 01 — The Signature Piece (`signature-piece`)
- **Original Visual Problems**: Generic 50/50 split with rounded-corner (`12px`) image box, plain sans-serif heading floating in empty space, and `campaign` layout (`aspect-ratio: 2.85`) cropping the model's face.
- **New Creative Direction**: Asymmetric fashion campaign monograph.
  - *Portrait spread*: Tall 4:5 editorial plate with `01 — THE SIGNATURE PIECE` plate header, an overlapping serif title block crossing the image boundary, hairline-separated intro/CTA, and an integrated `Featured Piece` product slot.
  - *Campaign strip*: Full-bleed 16:9 editorial plate (`width: 100%`, `object-position: center 20%`) with an overlapping lower monograph title band and two-column editorial footer.
- **Motion Signature**: Curtain/iris/scale image mask reveal, line-by-line masked heading entrance, staggered editorial details, and subtle ScrollTrigger image parallax.

### 02 — Shop the Look (`shop-the-look`)
- **Original Visual Problems**: Oversized clunky black/white circle pins (`40px`), underlined text inside pins, and disconnected product panel.
- **New Creative Direction**: Interactive luxury lookbook.
  - Precision translucent reticle hotspots (`01`, `02`) with subtle outer halo ring on the active garment.
  - Structured **Garment Dossier** panel with numbered selector tabs, `01 / 02` counter, styling notes, native product slot, and `← Previous / Next →` lookbook navigation.
  - *Outfit index* layout flips the composition into an asymmetric numbered index alongside the lookbook photograph without pins.
- **Motion Signature**: Image mask reveal, staggered `back.out(1.4)` hotspot entrance, gentle single-ring breath on the active pin, and smooth dossier cross-fade on garment selection.

### 03 — Fit & Measure (`fit-and-measure`)
- **Original Visual Problems**: Rudimentary SVG diagram with thick dashed arrows, plain HTML table, and floating `<select>`/`cm|in` controls.
- **New Creative Direction**: Atelier tailoring specification sheet.
  - Architectural garment flat-lay blueprint with `A` (chest width) and `B` (body length) callout markers and legend.
  - High-contrast segmented `CM | IN` toggle in the top bar.
  - Interactive specification table with active row highlighting (`table` layout) and oversized serif metric callouts (`selector` layout).
- **Motion Signature**: Animated `strokeDashoffset` blueprint line drawing, staggered row/metric entrance, and numeric update pulse when switching sizes or units.

### 04 — Material Notes (`material-notes`)
- **Original Visual Problems**: Plain square photo, stacked Arial headings with generic `+`/`-` toggles, and no visual hierarchy.
- **New Creative Direction**: Craftsmanship & textile monograph.
  - *Ledger* layout pairs a 4:5 textile macro plate with numbered craftsmanship entries (`01`, `02`) and left-bordered care-note callouts.
  - *Chapters* layout presents an interactive numbered chapter accordion alongside a 4:3 specimen plate with `01 / 02` caption.
- **Motion Signature**: Texture mask reveal, subtle macro-lens scale on scroll (`1.0 -> 1.09`), staggered entry reveals, and smooth chapter image/prose transitions.

### 05 — In Motion (`in-motion`)
- **Original Visual Problems**: Generic dark circle play button, plain list of titles, and basic 2-column Swiper cards with dot pagination.
- **New Creative Direction**: Fashion film screening room.
  - Frosted architectural play ring with `WATCH FILM` micro-label.
  - *Featured* layout pairs a 16:9 cinema viewport with a numbered Scene Reel Index (`FILM` / `STILL` tags).
  - *Gallery* layout uses Swiper for multi-story browsing with an architectural progress bar (`scaleX`), pagination bullets, and square prev/next buttons.
- **Motion Signature**: Cinema frame reveal, Swiper `slideChangeTransitionStart` inner content animations, and live Swiper `progress` bar tracking.

### 06 — Dress for the Occasion (`occasion-edit`)
- **Original Visual Problems**: Plain two-button list with duplicate heading next to a small thumbnail, and awkward empty space in `disclosure` mode.
- **New Creative Direction**: Curated seasonal wardrobe & mood edit.
  - *Index* layout pairs a numbered Occasion Mood Index on the left with a 16:10 campaign photograph, overlapping lower editorial title band, and native `salla-products-list` catalog grid.
  - *Disclosure* layout expands full-width numbered rows into a balanced 2-column mood spread.
- **Motion Signature**: Coordinated occasion-switch image cross-scale and staggered mood copy entrance.
