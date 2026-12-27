import { css, html, nothing } from 'lit';
import { SelectionSection } from '../../collection/selection';
import { bounded, scalar, Settings, shared } from '../../collection/section';
import {
  MotionConfig,
  animateImageReveal,
  createEntranceTimeline,
  gsap,
  motionTiming,
} from '../../collection/motion';
import { defaults, translations } from './defaults';

export default class OccasionEdit extends SelectionSection {
  protected defaults = defaults;
  protected translations = translations;
  private stickyRaf = 0;
  private onScrollBound = () => this.scheduleSticky();

  connectedCallback() {
    super.connectedCallback();
    if (typeof window !== 'undefined') {
      document.addEventListener('scroll', this.onScrollBound, {
        passive: true,
        capture: true,
      });
      window.addEventListener('resize', this.onScrollBound, { passive: true });
    }
  }

  disconnectedCallback() {
    if (typeof window !== 'undefined') {
      document.removeEventListener('scroll', this.onScrollBound, {
        capture: true,
      });
      window.removeEventListener('resize', this.onScrollBound);
    }
    if (this.stickyRaf) {
      cancelAnimationFrame(this.stickyRaf);
      this.stickyRaf = 0;
    }
    super.disconnectedCallback();
  }

  private hasStickyBlocker(el: Element | null): boolean {
    let cur: Element | null = el?.parentElement ?? null;
    while (cur) {
      const st = getComputedStyle(cur);
      if (
        ['hidden', 'auto', 'scroll'].includes(st.overflowX) ||
        ['hidden', 'auto', 'scroll'].includes(st.overflowY)
      ) {
        return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  private scheduleSticky() {
    if (this.stickyRaf || typeof window === 'undefined') return;
    this.stickyRaf = requestAnimationFrame(() => {
      this.stickyRaf = 0;
      const edits = this.renderRoot.querySelector<HTMLElement>('.edits');
      const choices = this.renderRoot.querySelector<HTMLElement>('.choices');
      if (!edits || !choices) return;
      if (window.innerWidth < 768 || !this.hasStickyBlocker(this)) {
        choices.style.transform = '';
        return;
      }
      const topOffset = 32;
      const editsRect = edits.getBoundingClientRect();
      const maxTravel = Math.max(0, edits.offsetHeight - choices.offsetHeight);
      const y = Math.min(maxTravel, Math.max(0, topOffset - editsRect.top));
      choices.style.transform = y > 0 ? `translate3d(0, ${y}px, 0)` : '';
    });
  }

  static styles = [
    shared,
    css`
      .top-bar {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        gap: 24px;
        padding-block-end: 20px;
        border-block-end: 1px solid var(--hairline);
      }

      .top-bar header {
        max-width: 44rem;
      }

      .edit-counter {
        font-family: var(--font-editorial);
        font-size: 1.1rem;
        letter-spacing: 0.08em;
        opacity: 0.72;
        white-space: nowrap;
      }

      .edits {
        display: grid;
        grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.6fr);
        gap: clamp(24px, 4.5vw, 68px);
        align-items: start;
        margin-block-start: clamp(24px, 3.5vw, 40px);
      }

      .choices {
        border-block-end: 1px solid var(--hairline);
        position: sticky;
        top: clamp(24px, 4vw, 48px);
        align-self: start;
      }

      .choices button,
      .disclosure-list button {
        position: relative;
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 16px;
        width: 100%;
        text-align: start;
        border-block-start: 1px solid var(--hairline);
        padding: 18px 0;
        font-family: var(--font-editorial);
        font-size: clamp(1.25rem, 2vw, 1.6rem);
        opacity: 0.58;
        transition: opacity var(--motion-duration, 300ms) ease;
      }

      .choice-label {
        display: inline-flex;
        align-items: baseline;
        gap: 14px;
      }

      .choice-num {
        font-size: 0.85rem;
        opacity: 0.65;
      }

      .choice-arrow {
        font-size: 1rem;
        transition: transform var(--motion-duration, 300ms) var(--motion-ease, ease);
      }

      section[data-hover='on'] .choices button:hover,
      section[data-hover='on'] .disclosure-list button:hover,
      .choices button[aria-pressed='true'],
      .disclosure-list button[aria-expanded='true'] {
        opacity: 1;
      }

      section[data-hover='on'] .choices button:hover .choice-arrow {
        transform: translateX(4px);
      }

      [dir='rtl'] section[data-hover='on'] .choices button:hover .choice-arrow {
        transform: translateX(-4px);
      }

      .choices button[aria-pressed='true']::after {
        content: '';
        position: absolute;
        inset-inline-start: 0;
        bottom: 0;
        width: 48px;
        height: 2px;
        background: currentColor;
      }

      article.edit-panel {
        min-width: 0;
      }

      .lead-frame {
        position: relative;
        aspect-ratio: 16 / 10;
        overflow: hidden;
        background: var(--surface-tint);
      }

      .lead-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 20%;
        transition: transform 0.9s var(--motion-ease, cubic-bezier(0.22, 1, 0.36, 1));
      }

      section[data-hover='on'] .lead-frame:hover img {
        transform: scale(1.03);
      }

      .lead-copy {
        position: relative;
        z-index: 2;
        margin-block-start: -42px;
        margin-inline-end: clamp(16px, 5vw, 64px);
        padding: 20px 24px 16px 0;
        background: var(--card-surface, #f7f5f1);
        border-block-start: 1px solid var(--hairline);
      }

      [dir='rtl'] .lead-copy {
        padding: 20px 0 16px 24px;
      }

      .lead-copy h3 {
        font-size: clamp(1.5rem, 2.5vw, 2.15rem);
        margin-block-end: 8px;
      }

      .catalog-wrap {
        margin-block-start: 20px;
        padding-block-start: 16px;
        border-block-start: 1px solid var(--hairline);
      }

      .empty-note {
        font-size: 0.88rem;
        opacity: 0.68;
        font-style: italic;
      }

      /* Disclosure Layout */
      .disclosure-list {
        margin-block-start: clamp(24px, 3.5vw, 40px);
        border-block-end: 1px solid var(--hairline);
      }

      .disclosure-list article.edit-panel {
        padding-block: 8px 28px;
      }

      .disclosure-list .lead {
        display: grid;
        grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
        align-items: center;
        gap: clamp(20px, 4vw, 48px);
      }

      .disclosure-list .lead-copy {
        margin-block-start: 0;
        margin-inline-end: 0;
        padding: 0;
        border-block-start: 0;
        background: transparent;
      }

      @media (max-width: 767px) {
        .top-bar {
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
        }
        .edits,
        .disclosure-list .lead {
          display: block;
        }
        .choices {
          position: static;
          display: flex;
          gap: 8px 18px;
          flex-wrap: wrap;
          border-block: 1px solid var(--hairline);
          margin-block-end: 20px;
        }
        .choices button {
          width: auto;
          border: 0;
          padding: 12px 0;
          font-size: 1.05rem;
        }
        .lead-frame {
          aspect-ratio: 4 / 3;
        }
        .lead-copy {
          margin-block-start: 0;
          margin-inline-end: 0;
          padding: 16px 0 0;
          border-block-start: 0;
          background: transparent;
        }
      }
    `,
  ];

  protected updated(changed?: unknown) {
    super.updated(changed);
    this.scheduleSticky();
  }

  protected choose(index: number) {
    if (index === this.active) return;
    super.choose(index);
    if (!this.motion.enabled || index < 0) return;
    this.updateComplete.then(() => {
      const t = motionTiming(this.motion);
      const img = this.renderRoot.querySelector<HTMLElement>('.lead-frame img');
      const copy = this.renderRoot.querySelector<HTMLElement>('.lead-copy');
      if (img) {
        gsap.fromTo(
          img,
          { opacity: 0.45, scale: 1.05 },
          {
            opacity: 1,
            scale: 1,
            duration: t.revealDuration * 0.85,
            ease: t.ease,
            clearProps: 'opacity,transform',
          },
        );
      }
      if (copy) {
        gsap.fromTo(
          copy,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: t.textDuration * 0.8,
            ease: t.ease,
            clearProps: 'opacity,transform',
          },
        );
      }
    });
  }

  protected setupMotion(root: HTMLElement, motion: MotionConfig): void {
    const t = motionTiming(motion);
    const heading = root.querySelector<HTMLElement>('h2');
    const lines = heading
      ? Array.from(heading.querySelectorAll<HTMLElement>('.ed-line-inner'))
      : [];
    const frame = root.querySelector<HTMLElement>('.lead-frame');
    const img = root.querySelector<HTMLElement>('.lead-frame img');
    const items = Array.from(
      root.querySelectorAll<HTMLElement>(
        '.choices button, .disclosure-list button, .lead-copy',
      ),
    );

    const tl = createEntranceTimeline(root);

    if (lines.length) {
      tl.from(
        lines,
        {
          yPercent: 112,
          duration: t.textDuration,
          stagger: t.stagger,
          ease: t.ease,
          clearProps: 'transform',
        },
        0,
      );
    }

    animateImageReveal(tl, frame, img, motion, 0.1);

    if (items.length) {
      tl.from(
        items,
        {
          opacity: 0,
          y: t.offsetY * 0.5,
          duration: t.textDuration * 0.85,
          stagger: t.stagger,
          ease: t.ease,
          clearProps: 'opacity,transform',
        },
        0.22,
      );
    }
  }

  private panel(r: Settings) {
    const source = String(scalar(r.product_source ?? r.source) ?? 'latest');
    const list = this.catalog(
      source === 'categories' ? r.category : r.product,
      source,
      bounded(this.settings.limit, 1, 12, 4),
    );
    return html`<article class="edit-panel">
      <div class="lead">
        <div class="lead-frame">${this.photo(r.image, r.alt)}</div>
        <div class="lead-copy">
          <h3>${this.text(r.title)}</h3>
          <p>${this.text(r.note)}</p>
          ${this.link(r)}
        </div>
      </div>
      <div class="catalog-wrap">
        ${list === nothing
          ? html`<p class="empty-note">
              ${this.ar
                ? 'لا توجد قطع في هذا الاختيار حاليًا.'
                : 'This edit currently has no pieces.'}
            </p>`
          : list}
      </div>
    </article>`;
  }

  body() {
    const rows = this.rows;
    const row = rows[this.active];
    const s = this.settings;
    const ar = this.ar;

    const top = html`<div
      class="top-bar"
      style=${`--card-surface:${String(s.surface || '#f7f5f1')}`}
    >
      <header>
        <span class="eyebrow"
          >${ar
            ? '06 — خزانة لكل مناسبة'
            : '06 — Dress for the Occasion'}</span
        >
        ${s.heading
          ? html`<h2>${this.editorialLines(this.text(s.heading))}</h2>`
          : nothing}
        ${s.intro ? html`<p>${this.text(s.intro)}</p>` : nothing}
      </header>
      ${rows.length
        ? html`<div class="edit-counter">
            ${ar ? 'اختيار' : 'EDIT'}
            ${String(Math.max(1, this.active + 1)).padStart(2, '0')} /
            ${String(rows.length).padStart(2, '0')}
          </div>`
        : nothing}
    </div>`;

    return html`${top}
      <div style=${`--card-surface:${String(s.surface || '#f7f5f1')}`}>
        ${this.layout === 'disclosure'
          ? html`<div class="disclosure-list">
              ${rows.map(
                (r, i) =>
                  html`<button
                      aria-expanded=${i === this.active}
                      @click=${() => this.choose(this.active === i ? -1 : i)}
                    >
                      <span class="choice-label">
                        <span class="choice-num"
                          >${String(i + 1).padStart(2, '0')}</span
                        >
                        <span>${this.text(r.title)}</span>
                      </span>
                      <span aria-hidden="true"
                        >${i === this.active ? '−' : '+'}</span
                      >
                    </button>
                    ${i === this.active ? this.panel(r) : nothing}`,
              )}
            </div>`
          : html`<div class="edits">
              <div class="choices">
                ${rows.map(
                  (r, i) =>
                    html`<button
                      aria-pressed=${i === this.active}
                      @click=${() => this.choose(i)}
                    >
                      <span class="choice-label">
                        <span class="choice-num"
                          >${String(i + 1).padStart(2, '0')}</span
                        >
                        <span>${this.text(r.title)}</span>
                      </span>
                      <span class="choice-arrow" aria-hidden="true"
                        >${ar ? '←' : '→'}</span
                      >
                    </button>`,
                )}
              </div>
              ${row ? this.panel(row) : nothing}
            </div>`}
      </div>`;
  }
}
