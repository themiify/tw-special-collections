import { css, html, nothing } from 'lit';
import { SelectionSection } from '../../collection/selection';
import { bounded, shared } from '../../collection/section';
import {
  MotionConfig,
  animateImageReveal,
  createEntranceTimeline,
  gsap,
  motionTiming,
} from '../../collection/motion';
import { defaults, translations } from './defaults';

export default class ShopTheLook extends SelectionSection {
  protected defaults = defaults;
  protected translations = translations;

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

      .counter {
        font-family: var(--font-editorial);
        font-size: 1.15rem;
        letter-spacing: 0.08em;
        white-space: nowrap;
        opacity: 0.72;
      }

      .board {
        display: grid;
        grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
        align-items: stretch;
        gap: clamp(24px, 4.5vw, 68px);
        margin-block-start: clamp(24px, 3vw, 36px);
      }

      figure {
        position: relative;
        min-width: 0;
        overflow: hidden;
        background: var(--surface-tint);
      }

      .look-frame {
        position: relative;
        aspect-ratio: 4 / 5;
        overflow: hidden;
      }

      .look-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center 18%;
        transition: transform 0.85s var(--motion-ease, cubic-bezier(0.22, 1, 0.36, 1));
      }

      section[data-hover='on'] .look-frame:hover img {
        transform: scale(1.025);
      }

      /* Precision Lookbook Hotspot */
      .pin {
        position: absolute;
        transform: translate(-50%, -50%);
        width: 34px;
        height: 34px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        background: rgba(20, 20, 18, 0.56);
        color: #ffffff;
        border: 1px solid rgba(255, 255, 255, 0.85);
        font-size: 0.72rem;
        font-weight: 500;
        letter-spacing: 0.04em;
        z-index: 3;
        transition:
          transform var(--motion-duration, 360ms) var(--motion-ease, ease),
          background-color var(--motion-duration, 360ms) var(--motion-ease, ease),
          border-color var(--motion-duration, 360ms) var(--motion-ease, ease);
      }

      .pin::after {
        content: '';
        position: absolute;
        inset: -6px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.45);
        opacity: 0;
        transform: scale(0.85);
        transition:
          opacity 0.35s ease,
          transform 0.35s ease;
        pointer-events: none;
      }

      section[data-hover='on'] .pin:hover {
        transform: translate(-50%, -50%) scale(1.1);
        background: rgba(20, 20, 18, 0.85);
      }

      .pin[aria-pressed='true'] {
        background: #ffffff;
        color: #141412;
        border-color: #141412;
        font-weight: 600;
        transform: translate(-50%, -50%) scale(1.12);
      }

      .pin[aria-pressed='true']::after {
        opacity: 1;
        transform: scale(1.18);
      }

      section[data-motion='on'] .pin[aria-pressed='true']::after {
        animation: pinRing 2.8s ease-in-out infinite;
      }

      @keyframes pinRing {
        0%,
        100% {
          transform: scale(1.08);
          opacity: 0.75;
        }
        50% {
          transform: scale(1.32);
          opacity: 0.15;
        }
      }

      /* Garment Dossier */
      article.dossier {
        min-width: 0;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        padding-block: 8px;
      }

      .labels {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 24px;
        border-block-end: 1px solid var(--hairline);
        padding-block-end: 12px;
      }

      .labels button {
        position: relative;
        display: inline-flex;
        align-items: baseline;
        gap: 8px;
        padding: 8px 0;
        font-size: 0.85rem;
        letter-spacing: 0.06em;
        opacity: 0.56;
        transition: opacity var(--motion-duration, 360ms) ease;
      }

      .labels button .idx {
        font-family: var(--font-editorial);
        font-size: 0.82rem;
        opacity: 0.7;
      }

      section[data-hover='on'] .labels button:hover,
      .labels button[aria-pressed='true'] {
        opacity: 1;
      }

      .labels button[aria-pressed='true']::after {
        content: '';
        position: absolute;
        inset-inline: 0;
        bottom: -13px;
        height: 2px;
        background: currentColor;
      }

      .note {
        padding-block: clamp(24px, 4vw, 44px) 20px;
      }

      .note .eyebrow {
        margin-block-end: 12px;
      }

      .note h3 {
        font-size: clamp(1.65rem, 2.8vw, 2.4rem);
        margin-block-end: 12px;
      }

      .note p {
        font-size: 0.96rem;
      }

      .dossier-nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-block-start: 18px;
        margin-block-start: auto;
        border-block-start: 1px solid var(--hairline);
      }

      .nav-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 0.76rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        padding: 6px 0;
        opacity: 0.72;
        transition:
          opacity var(--motion-duration, 360ms) ease,
          transform var(--motion-duration, 360ms) ease;
      }

      [dir='rtl'] .nav-btn {
        letter-spacing: 0.02em;
      }

      section[data-hover='on'] .nav-btn:hover {
        opacity: 1;
      }

      /* Outfit Index Layout */
      .index .board {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
        align-items: start;
      }

      .index article.dossier {
        grid-column: 1;
        grid-row: 1;
      }

      .index figure {
        grid-column: 2;
      }

      .index .labels {
        display: grid;
        gap: 0;
        border-block-end: 0;
        padding-block-end: 0;
      }

      .index .labels button {
        justify-content: space-between;
        text-align: start;
        padding: 15px 0;
        border-block-end: 1px solid var(--hairline);
      }

      .index .labels button[aria-pressed='true']::after {
        bottom: -1px;
      }

      @media (max-width: 767px) {
        .top-bar {
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
        }
        .board,
        .index .board {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .look-frame {
          aspect-ratio: 4 / 5;
        }
        .pin {
          width: 30px;
          height: 30px;
        }
        .index .labels {
          display: flex;
          flex-wrap: wrap;
        }
      }
    `,
  ];

  protected choose(index: number) {
    if (index === this.active) return;
    super.choose(index);
    if (!this.motion.enabled) return;
    this.updateComplete.then(() => {
      const note = this.renderRoot.querySelector<HTMLElement>('.note');
      if (!note) return;
      const t = motionTiming(this.motion);
      gsap.fromTo(
        note,
        { opacity: 0, y: Math.round(t.offsetY * 0.45) },
        {
          opacity: 1,
          y: 0,
          duration: t.textDuration * 0.75,
          ease: t.ease,
          clearProps: 'opacity,transform',
        },
      );
    });
  }

  protected setupMotion(root: HTMLElement, motion: MotionConfig): void {
    const t = motionTiming(motion);
    const frame = root.querySelector<HTMLElement>('.look-frame');
    const img = root.querySelector<HTMLElement>('.look-frame img');
    const heading = root.querySelector<HTMLElement>('h2');
    const lines = heading
      ? Array.from(heading.querySelectorAll<HTMLElement>('.ed-line-inner'))
      : [];
    const pins = Array.from(root.querySelectorAll<HTMLElement>('.pin'));
    const dossier = root.querySelector<HTMLElement>('article.dossier');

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

    animateImageReveal(tl, frame, img, motion, 0.08);

    if (pins.length) {
      tl.from(
        pins,
        {
          scale: 0.4,
          opacity: 0,
          duration: t.textDuration * 0.85,
          stagger: 0.09,
          ease: 'back.out(1.4)',
          clearProps: 'opacity,transform',
        },
        0.38,
      );
    }

    if (dossier) {
      tl.from(
        dossier,
        {
          opacity: 0,
          y: t.offsetY * 0.65,
          duration: t.textDuration,
          ease: t.ease,
          clearProps: 'opacity,transform',
        },
        0.25,
      );
    }
  }

  body() {
    const s = this.settings;
    const row = this.rows[this.active];
    const ar = this.ar;
    const total = this.rows.length;

    return html`<div class="top-bar">
        <header>
          <span class="eyebrow"
            >${ar ? '02 — تسوّق الإطلالة' : '02 — Shop the Look'}</span
          >
          ${s.heading
            ? html`<h2>${this.editorialLines(this.text(s.heading))}</h2>`
            : nothing}
          ${s.intro ? html`<p>${this.text(s.intro)}</p>` : nothing}
        </header>
        ${total > 0
          ? html`<div class="counter">
              ${String(this.active + 1).padStart(2, '0')} /
              ${String(total).padStart(2, '0')}
            </div>`
          : nothing}
      </div>

      <div class="board">
        <figure>
          <div class="look-frame">${this.photo(s.image, s.alt)}</div>
          ${this.layout === 'pins' && s.image
            ? this.rows.map(
                (r, i) =>
                  html`<button
                    class="pin"
                    style=${'left:clamp(20px,' +
                    bounded(r.x, 0, 100, 50) +
                    '%,calc(100% - 20px));top:clamp(20px,' +
                    bounded(r.y, 0, 100, 50) +
                    '%,calc(100% - 20px))'}
                    aria-label=${this.text(r.title)}
                    aria-pressed=${i === this.active}
                    @click=${() => this.choose(i)}
                  >
                    ${String(i + 1).padStart(2, '0')}
                  </button>`,
              )
            : nothing}
        </figure>

        <article class="dossier">
          ${total > 0
            ? html`<div class="labels">
                ${this.rows.map(
                  (r, i) =>
                    html`<button
                      aria-pressed=${i === this.active}
                      @click=${() => this.choose(i)}
                    >
                      <span class="idx"
                        >${String(i + 1).padStart(2, '0')}</span
                      >
                      <span>${this.text(r.title)}</span>
                    </button>`,
                )}
              </div>`
            : nothing}
          ${row
            ? html`<div class="note" aria-live="polite">
                <span class="eyebrow"
                  >${ar
                    ? `قطعة ${String(this.active + 1).padStart(2, '0')}`
                    : `Piece ${String(this.active + 1).padStart(2, '0')}`}</span
                >
                <h3>${this.text(row.title)}</h3>
                <p>${this.text(row.note)}</p>
                ${this.catalog(row.product)}
              </div>`
            : nothing}
          ${total > 1
            ? html`<div class="dossier-nav">
                <button
                  class="nav-btn"
                  @click=${() =>
                    this.choose((this.active - 1 + total) % total)}
                >
                  ${ar ? 'السابق →' : '← Previous'}
                </button>
                <button
                  class="nav-btn"
                  @click=${() => this.choose((this.active + 1) % total)}
                >
                  ${ar ? '← التالي' : 'Next →'}
                </button>
              </div>`
            : nothing}
        </article>
      </div>`;
  }
}
