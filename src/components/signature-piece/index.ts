import { html, css, nothing } from 'lit';
import { EditorialSection, shared, scalar } from '../../collection/section';
import {
  MotionConfig,
  animateImageReveal,
  createEntranceTimeline,
  gsap,
  motionTiming,
} from '../../collection/motion';
import { defaults, translations } from './defaults';

export default class SignaturePiece extends EditorialSection {
  protected defaults = defaults;
  protected translations = translations;

  static styles = [
    shared,
    css`
      .spread {
        position: relative;
        display: grid;
        grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
        align-items: end;
        gap: clamp(24px, 4vw, 64px);
      }

      .plate-col {
        min-width: 0;
        position: relative;
      }

      .plate-meta {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 16px;
        padding-block-end: 12px;
        margin-block-end: 14px;
        border-block-end: 1px solid var(--hairline);
      }

      figure {
        min-width: 0;
        position: relative;
      }

      .media-frame {
        position: relative;
        aspect-ratio: 4 / 5;
        overflow: hidden;
        background: var(--surface-tint);
      }

      .media-frame img {
        object-position: var(--focus, center 22%);
        transition: transform 0.9s var(--motion-ease, cubic-bezier(0.22, 1, 0.36, 1));
      }

      section[data-hover='on'] .media-frame:hover img {
        transform: scale(1.03);
      }

      figcaption {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        font-size: 0.76rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        padding-block: 12px 0;
        opacity: 0.72;
      }

      [dir='rtl'] figcaption {
        letter-spacing: 0.02em;
      }

      article.editorial-col {
        min-width: 0;
        position: relative;
        z-index: 2;
        padding-block: clamp(12px, 3vw, 36px);
      }

      .title-overlap {
        position: relative;
        margin-inline-start: calc(-1 * clamp(0px, 6vw, 92px));
        padding: clamp(20px, 3vw, 36px) clamp(20px, 3vw, 40px);
        background: var(--card-surface, inherit);
        border-inline-start: 1px solid var(--hairline);
      }

      .title-overlap h2 {
        font-size: clamp(2.4rem, 5.2vw, 4.9rem);
        line-height: 1.08;
      }

      [dir='rtl'] .title-overlap h2 {
        line-height: 1.28;
      }

      .editorial-body {
        padding-inline-start: clamp(0px, 1.5vw, 24px);
        margin-block-start: 20px;
      }

      .product-slot {
        margin-block-start: clamp(24px, 3.5vw, 40px);
        padding-block-start: 20px;
        border-block-start: 1px solid var(--hairline);
      }

      .slot-label {
        display: block;
        font-size: 0.7rem;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        opacity: 0.6;
        margin-block-end: 8px;
      }

      [dir='rtl'] .slot-label {
        letter-spacing: 0.02em;
      }

      /* Campaign Strip Layout */
      .campaign .spread {
        display: block;
      }

      .campaign .media-frame {
        width: 100%;
        aspect-ratio: 16 / 9;
        max-height: 76vh;
      }

      .campaign .media-frame img {
        object-position: var(--focus, center 20%);
      }

      .campaign article.editorial-col {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
        align-items: start;
        gap: clamp(20px, 5vw, 72px);
        padding-block-start: 0;
      }

      .campaign .title-overlap {
        margin-inline-start: 0;
        margin-block-start: calc(-1 * clamp(32px, 6vw, 84px));
        border-inline-start: 0;
        border-block-start: 1px solid var(--hairline);
        padding: clamp(20px, 3vw, 40px) clamp(24px, 3.5vw, 48px) 0 0;
      }

      [dir='rtl'] .campaign .title-overlap {
        padding: clamp(20px, 3vw, 40px) 0 0 clamp(24px, 3.5vw, 48px);
      }

      .campaign .editorial-body {
        padding-inline-start: 0;
        padding-block-start: clamp(18px, 2.5vw, 32px);
      }

      .campaign .product-slot {
        grid-column: 1 / -1;
      }

      @media (max-width: 1023px) {
        .title-overlap {
          margin-inline-start: 0;
          padding: 0;
          border-inline-start: 0;
          background: transparent;
        }
        .editorial-body {
          padding-inline-start: 0;
        }
      }

      @media (max-width: 767px) {
        .spread {
          display: block;
        }
        .media-frame {
          aspect-ratio: 4 / 5;
        }
        .campaign .media-frame {
          aspect-ratio: 4 / 5;
          max-height: none;
        }
        article.editorial-col {
          margin-block-start: 22px;
          padding-block: 0;
        }
        .campaign article.editorial-col {
          display: block;
        }
        .campaign .title-overlap {
          margin-block-start: 0;
          padding: 0;
          border-block-start: 0;
        }
        .campaign .editorial-body {
          padding-block-start: 14px;
        }
      }
    `,
  ];

  protected setupMotion(root: HTMLElement, motion: MotionConfig): void {
    const t = motionTiming(motion);
    const frame = root.querySelector<HTMLElement>('.media-frame');
    const img = root.querySelector<HTMLElement>('.media-frame img');
    const heading = root.querySelector<HTMLElement>('h2');
    const lines = heading
      ? Array.from(heading.querySelectorAll<HTMLElement>('.ed-line-inner'))
      : [];
    const eyebrow = root.querySelector<HTMLElement>('.plate-meta');
    const caption = root.querySelector<HTMLElement>('figcaption');
    const intro = root.querySelector<HTMLElement>('.editorial-body p');
    const cta = root.querySelector<HTMLElement>('.cta');
    const slot = root.querySelector<HTMLElement>('.product-slot');

    const tl = createEntranceTimeline(root);

    if (eyebrow) {
      tl.from(
        eyebrow,
        {
          opacity: 0,
          y: Math.round(t.offsetY * 0.4),
          duration: t.textDuration * 0.85,
          ease: t.ease,
          clearProps: 'opacity,transform',
        },
        0,
      );
    }

    animateImageReveal(tl, frame, img, motion, 0.05);

    if (lines.length) {
      tl.from(
        lines,
        {
          yPercent: 112,
          duration: t.textDuration * 1.15,
          stagger: t.stagger,
          ease: t.ease,
          clearProps: 'transform',
        },
        0.18,
      );
    }

    const details = [intro, cta, caption, slot].filter(Boolean) as HTMLElement[];
    if (details.length) {
      tl.from(
        details,
        {
          opacity: 0,
          y: t.offsetY * 0.7,
          duration: t.textDuration,
          stagger: t.stagger,
          ease: t.ease,
          clearProps: 'opacity,transform',
        },
        0.35,
      );
    }

    if (motion.parallax && img && frame) {
      gsap.fromTo(
        img,
        { yPercent: -5, scale: 1.1 },
        {
          yPercent: 5,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    }
  }

  body() {
    const s = this.settings;
    const rawFocus = String(scalar(s.focus));
    const focusValue =
      rawFocus === 'top'
        ? 'center 10%'
        : rawFocus === 'bottom'
          ? 'center 90%'
          : 'center 22%';
    const ar = this.ar;

    return html`<div
      class="spread"
      style=${`--card-surface:${String(s.surface || '#f7f5f1')}`}
    >
      <div class="plate-col">
        <div class="plate-meta">
          <span class="eyebrow"
            >${ar ? '01 — قطعة الموسم' : '01 — The Signature Piece'}</span
          >
          ${s.caption
            ? html`<span class="eyebrow">${this.text(s.caption)}</span>`
            : nothing}
        </div>
        <figure>
          <div class="media-frame" style=${`--focus:${focusValue}`}>
            ${this.photo(s.image, s.alt, s.mobile)}
          </div>
          ${s.caption
            ? html`<figcaption>
                <span>${this.text(s.caption)}</span>
                <span>${ar ? 'إصدار محدود' : 'Editorial plate'}</span>
              </figcaption>`
            : nothing}
        </figure>
      </div>

      <article class="editorial-col">
        <div class="title-overlap">
          ${s.heading
            ? html`<h2>${this.editorialLines(this.text(s.heading))}</h2>`
            : nothing}
        </div>
        <div class="editorial-body">
          ${s.intro ? html`<p>${this.text(s.intro)}</p>` : nothing}
          ${this.link()}
        </div>
        ${this.on(s.show_product)
          ? html`<div class="product-slot">
              <span class="slot-label"
                >${ar ? 'القطعة المختارة' : 'Featured Piece'}</span
              >
              ${this.catalog(s.product)}
            </div>`
          : nothing}
      </article>
    </div>`;
  }
}
