import { css, html, nothing } from 'lit';
import { SelectionSection } from '../../collection/selection';
import { Settings, shared } from '../../collection/section';
import {
  MotionConfig,
  animateImageReveal,
  createEntranceTimeline,
  gsap,
  motionTiming,
} from '../../collection/motion';
import { defaults, translations } from './defaults';

export default class MaterialNotes extends SelectionSection {
  protected defaults = defaults;
  protected translations = translations;

  static styles = [
    shared,
    css`
      .folio {
        display: grid;
        grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.2fr);
        gap: clamp(28px, 5vw, 84px);
        align-items: start;
      }

      figure {
        min-width: 0;
        position: relative;
      }

      .material-frame {
        position: relative;
        aspect-ratio: 4 / 5;
        overflow: hidden;
        background: var(--surface-tint);
      }

      .material-frame img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.9s var(--motion-ease, cubic-bezier(0.22, 1, 0.36, 1));
      }

      section[data-hover='on'] .material-frame:hover img {
        transform: scale(1.04);
      }

      figcaption {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        font-size: 0.76rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        padding-block-start: 12px;
        opacity: 0.72;
      }

      [dir='rtl'] figcaption {
        letter-spacing: 0.02em;
      }

      .editorial-header {
        margin-block-end: clamp(24px, 3vw, 36px);
      }

      .editorial-header .eyebrow {
        margin-block-end: 10px;
      }

      .entries {
        border-block-end: 1px solid var(--hairline);
      }

      .entry {
        border-block-start: 1px solid var(--hairline);
        padding-block: clamp(18px, 2.5vw, 26px);
        transition: border-color var(--motion-duration, 360ms) ease;
      }

      .entry-head {
        display: flex;
        align-items: baseline;
        gap: 16px;
      }

      .entry-num {
        font-family: var(--font-editorial);
        font-size: 0.95rem;
        opacity: 0.52;
        min-width: 24px;
      }

      .entry h3 {
        font-size: clamp(1.3rem, 2.1vw, 1.75rem);
      }

      .entry-prose {
        padding-inline-start: 40px;
        margin-block-start: 10px;
      }

      .care {
        display: inline-block;
        margin-block-start: 12px;
        padding: 6px 12px;
        border-inline-start: 2px solid var(--hairline-strong);
        background: var(--surface-tint);
        font-size: 0.8rem;
        font-style: normal;
        opacity: 0.82;
      }

      /* Chapters Layout */
      .chapters .editorial-header {
        padding-block-end: 20px;
        border-block-end: 1px solid var(--hairline);
      }

      .chapters .folio {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.35fr);
      }

      .chapters .material-frame {
        aspect-ratio: 4 / 3;
      }

      .entry button {
        display: flex;
        width: 100%;
        align-items: center;
        justify-content: space-between;
        text-align: start;
        gap: 14px;
        padding: 2px 0;
        font-family: var(--font-editorial);
        font-size: clamp(1.3rem, 2.2vw, 1.75rem);
        font-weight: 500;
      }

      .entry button .title-wrap {
        display: inline-flex;
        align-items: baseline;
        gap: 16px;
      }

      .entry button .toggle-icon {
        font-family: inherit;
        font-size: 1.25rem;
        opacity: 0.65;
        transition: transform var(--motion-duration, 360ms) var(--motion-ease, ease);
      }

      .entry button[aria-expanded='true'] .toggle-icon {
        transform: rotate(180deg);
        opacity: 1;
      }

      @media (max-width: 767px) {
        .folio,
        .chapters .folio {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .folio > * {
          width: 100%;
        }
        .material-frame,
        .chapters .material-frame {
          aspect-ratio: 4 / 5;
        }
        .chapters figure {
          order: -1;
        }
        .entry-prose {
          padding-inline-start: 0;
        }
      }
    `,
  ];

  protected choose(index: number) {
    if (index === this.active) return;
    super.choose(index);
    if (!this.motion.enabled) return;
    this.updateComplete.then(() => {
      const t = motionTiming(this.motion);
      const img = this.renderRoot.querySelector<HTMLElement>('.material-frame img');
      const activeProse = this.renderRoot.querySelector<HTMLElement>(
        '.entry[data-active="true"] .entry-prose',
      );
      if (img) {
        gsap.fromTo(
          img,
          { opacity: 0.45, scale: 1.06 },
          {
            opacity: 1,
            scale: 1,
            duration: t.revealDuration * 0.85,
            ease: t.ease,
            clearProps: 'opacity,transform',
          },
        );
      }
      if (activeProse) {
        gsap.fromTo(
          activeProse,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: t.textDuration * 0.75,
            ease: t.ease,
            clearProps: 'opacity,transform',
          },
        );
      }
    });
  }

  protected setupMotion(root: HTMLElement, motion: MotionConfig): void {
    const t = motionTiming(motion);
    const frame = root.querySelector<HTMLElement>('.material-frame');
    const img = root.querySelector<HTMLElement>('.material-frame img');
    const heading = root.querySelector<HTMLElement>('h2');
    const lines = heading
      ? Array.from(heading.querySelectorAll<HTMLElement>('.ed-line-inner'))
      : [];
    const entries = Array.from(root.querySelectorAll<HTMLElement>('.entry'));

    const tl = createEntranceTimeline(root);

    animateImageReveal(tl, frame, img, motion, 0);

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
        0.1,
      );
    }

    if (entries.length) {
      tl.from(
        entries,
        {
          opacity: 0,
          y: t.offsetY * 0.65,
          duration: t.textDuration,
          stagger: t.stagger,
          ease: t.ease,
          clearProps: 'opacity,transform',
        },
        0.24,
      );
    }

    if (motion.parallax && img && frame) {
      gsap.fromTo(
        img,
        { scale: 1 },
        {
          scale: 1.09,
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

  private prose(r: Settings) {
    return html`<div class="entry-prose">
      <p>${this.text(r.note)}</p>
      ${this.on(this.settings.care) && r.care_note
        ? html`<small class="care">${this.text(r.care_note)}</small>`
        : nothing}
    </div>`;
  }

  private editorialHeader() {
    const s = this.settings;
    return html`<header class="editorial-header">
      <span class="eyebrow"
        >${this.ar ? '04 — تفاصيل الخامات' : '04 — Material Notes'}</span
      >
      ${s.heading
        ? html`<h2>${this.editorialLines(this.text(s.heading))}</h2>`
        : nothing}
      ${s.intro ? html`<p>${this.text(s.intro)}</p>` : nothing}
    </header>`;
  }

  body() {
    const s = this.settings;
    const chapters = this.layout === 'chapters';
    const row = this.rows[this.active];
    const image = chapters && row?.detail ? row.detail : s.image;
    const caption = chapters && row?.detail ? row.caption : s.alt;

    const figure = html`<figure>
      <div class="material-frame">${this.photo(image, caption)}</div>
      ${chapters && caption
        ? html`<figcaption>
            <span>${this.text(caption)}</span>
            <span
              >${String(this.active + 1).padStart(2, '0')} /
              ${String(Math.max(1, this.rows.length)).padStart(2, '0')}</span
            >
          </figcaption>`
        : nothing}
    </figure>`;

    const entries = html`<div class="entries">
        ${this.rows.map(
          (r, i) =>
            html`<div
              class="entry"
              data-active=${chapters ? String(this.active === i) : 'true'}
            >
              ${chapters
                ? html`<button
                    aria-expanded=${this.active === i}
                    @click=${() => this.choose(i)}
                  >
                    <span class="title-wrap">
                      <span class="entry-num"
                        >${String(i + 1).padStart(2, '0')}</span
                      >
                      <span>${this.text(r.title)}</span>
                    </span>
                    <span class="toggle-icon" aria-hidden="true"
                      >${this.active === i ? '−' : '+'}</span
                    >
                  </button>`
                : html`<div class="entry-head">
                    <span class="entry-num"
                      >${String(i + 1).padStart(2, '0')}</span
                    >
                    <h3>${this.text(r.title)}</h3>
                  </div>`}
              ${!chapters || i === this.active ? this.prose(r) : nothing}
            </div>`,
        )}
      </div>
      ${this.link()}`;

    return chapters
      ? html`${this.editorialHeader()}
          <div class="folio">
            <article>${entries}</article>
            ${figure}
          </div>`
      : html`<div class="folio">
          ${figure}
          <article>${this.editorialHeader()}${entries}</article>
        </div>`;
  }
}
