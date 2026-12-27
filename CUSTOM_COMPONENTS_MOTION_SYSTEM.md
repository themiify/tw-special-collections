# Custom Components Motion System

## Architecture (`src/collection/motion.ts` & `src/collection/section.ts`)

The motion system is built on **GSAP (`gsap` + `ScrollTrigger`)** for choreographed entrances and scroll-linked effects, **CSS transitions** for lightweight hover/active micro-interactions, and **Swiper** exclusively for carousel movement, dragging, and slide transitions.

### Key Design Principles

1. **Shadow DOM Scoping (`gsap.context`)**:
   Every component extends `EditorialSection`, which stores a `motionCtx?: gsap.Context` scoped to `this.renderRoot`. Before re-initializing on `updated()` and on `disconnectedCallback()`, `this.motionCtx?.revert()` cleans up all timelines, tweens, and ScrollTriggers so multiple instances never collide or leak.
2. **Safe Lit Template Integration (`editorialLines`)**:
   Line-by-line heading reveals are rendered declaratively in Lit via `this.editorialLines(text)` (`.ed-line-mask > .ed-line-inner`) rather than mutating `textContent` post-render, preserving Lit's `ChildPart` markers across language/editor updates.
3. **Viewport-Aware Entrances (`createEntranceTimeline`)**:
   Sections already above the fold (`rect.top < window.innerHeight * 0.92`) animate immediately on mount; sections below the fold trigger once via `ScrollTrigger` (`start: 'top 86%'`).
4. **Fail-Safe & Reduced Motion**:
   - Respects `prefers-reduced-motion: reduce` in both JS (`prefersReducedMotion()`) and CSS (`@media (prefers-reduced-motion: reduce)`).
   - When `motion_enabled` is `false`, `setupMotion()` is skipped and all elements remain 100% visible and interactive.
   - In `jsdom` test environments (`isTestEnvironment()`), GSAP scroll hiding is bypassed so unit tests always observe full DOM state.

---

## Merchant Animation Controls

All six components expose seven standardized merchant settings in `twilight-bundle.json` and `defaults.ts`:

| Setting ID | Type | Default | Purpose |
| --- | --- | --- | --- |
| `motion_enabled` | boolean | `true` | Master toggle for GSAP entrance and scroll animations |
| `motion_intensity` | dropdown | `balanced` | Scales movement distances (`subtle`, `balanced`, `expressive`) |
| `motion_speed` | dropdown | `normal` | Scales durations (`slow`, `normal`, `crisp`) |
| `motion_style` | dropdown | `editorial` | Selects easing curves (`editorial`, `architectural`, `fluid`) |
| `image_reveal` | dropdown | `curtain` | Chooses photo entrance mask (`curtain`, `iris`, `scale`, `none`) |
| `motion_parallax` | boolean | `true` | Enables subtle ScrollTrigger image parallax/scale scrub |
| `motion_hover` | boolean | `true` | Enables CSS hover micro-interactions (`data-hover="on"`) |

---

## Swiper Motion Integration (`in-motion`)

- Swiper handles all touch dragging, breakpoints, RTL direction (`changeLanguageDirection`), navigation arrows, and pagination bullets.
- `slideChange` pauses any playing `<video>` (`this.stop()`) to prevent background playback.
- `slideChangeTransitionStart` animates the newly active slide's inner `.story-meta` without touching Swiper's `.swiper-wrapper` or `.swiper-slide` transforms.
- `progress` drives the architectural `.progress-fill` bar (`transform: scaleX(...)`).
