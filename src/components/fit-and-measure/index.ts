import { html, css, nothing, PropertyValues } from 'lit';
import { state } from 'lit/decorators.js';
import { SelectionSection } from '../../collection/selection';
import { shared, scalar } from '../../collection/section';
import {
  MotionConfig,
  animateImageReveal,
  createEntranceTimeline,
  gsap,
  motionTiming,
} from '../../collection/motion';
import { defaults, translations } from './defaults';

export default class FitAndMeasure extends SelectionSection {
  protected defaults = defaults;
  protected translations = translations;
  @state() private unit = 'cm';
  @state() private highlightDim: 'all' | 'a' | 'b' = 'all';

  protected willUpdate(changes: PropertyValues) {
    super.willUpdate(changes);
    if (changes.has('config')) {
      this.unit = scalar(this.settings.unit) === 'in' ? 'in' : 'cm';
    }
  }

  static styles = [
    shared,
    css`
      .top-bar {
        display: flex;
        justify-content: space-between;
        align-items: flex-end;
        gap: 24px;
        flex-wrap: wrap;
        padding-block-end: 20px;
        border-block-end: 1px solid var(--hairline);
      }

      .top-bar header {
        max-width: 42rem;
      }

      .tools {
        display: flex;
        gap: 14px;
        align-items: center;
        flex-wrap: wrap;
      }

      .unit {
        display: inline-flex;
        border: 1px solid var(--hairline-strong);
      }

      .unit button {
        padding: 8px 16px;
        font-size: 0.74rem;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        opacity: 0.62;
        transition:
          background-color var(--motion-duration, 300ms) ease,
          color var(--motion-duration, 300ms) ease,
          opacity var(--motion-duration, 300ms) ease;
      }

      [dir='rtl'] .unit button {
        letter-spacing: 0.02em;
      }

      .unit button[aria-pressed='true'] {
        opacity: 1;
        background: var(--card-ink, #20201e);
        color: var(--card-surface, #f7f5f1);
      }

      .guide {
        display: grid;
        grid-template-columns: minmax(220px, 1fr) minmax(0, 1.45fr);
        gap: clamp(28px, 5vw, 84px);
        margin-block-start: clamp(24px, 3.5vw, 44px);
        align-items: start;
      }

      .drawing-plate {
        border: 1px solid var(--hairline);
        padding: clamp(20px, 3vw, 36px);
        background: var(--surface-tint);
      }

      .drawing {
        max-width: 300px;
        margin: auto;
      }

      .drawing picture {
        aspect-ratio: 4 / 5;
        overflow: hidden;
      }

      .drawing svg {
        width: 100%;
        height: auto;
        display: block;
        overflow: visible;
      }

      .drawing svg .garment-group {
        transform-box: fill-box;
        transform-origin: center top;
        transition: transform 0.45s var(--motion-ease, cubic-bezier(0.22, 1, 0.36, 1));
      }

      .drawing svg .dim-group {
        transition: opacity 0.25s ease, stroke-width 0.25s ease;
      }

      .drawing svg .dim-group[data-dim='dimmed'] {
        opacity: 0.28;
      }

      .drawing svg .dim-group[data-dim='active'] line {
        stroke-width: 1.8;
      }

      .plate-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        margin-block-end: 14px;
        padding-block-end: 10px;
        border-block-end: 1px solid var(--hairline);
        font-size: 0.74rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
      }

      [dir='rtl'] .plate-head {
        letter-spacing: 0.02em;
      }

      .plate-size {
        font-family: var(--font-editorial);
        font-size: 1.15rem;
        font-weight: 600;
      }

      .legend-btn {
        cursor: pointer;
        padding: 4px 0;
        opacity: 0.78;
        transition: opacity 0.2s ease;
      }

      .legend-btn[data-active='true'] {
        opacity: 1;
        font-weight: 600;
        text-decoration: underline;
        text-underline-offset: 4px;
      }

      .legend {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        margin-block-start: 18px;
        padding-block-start: 14px;
        border-block-start: 1px solid var(--hairline);
        font-size: 0.76rem;
        letter-spacing: 0.08em;
        opacity: 0.75;
      }

      .spec-col {
        min-width: 0;
      }

      table {
        border-collapse: collapse;
        width: 100%;
        table-layout: fixed;
      }

      thead th {
        font-size: 0.74rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        font-weight: 500;
        opacity: 0.68;
        padding: 0 8px 14px;
        text-align: start;
        border-block-end: 1px solid var(--hairline-strong);
      }

      [dir='rtl'] thead th {
        letter-spacing: 0.02em;
      }

      tbody th,
      tbody td {
        padding: 18px 8px;
        text-align: start;
        border-block-end: 1px solid var(--hairline);
        font-variant-numeric: tabular-nums;
        transition: background-color var(--motion-duration, 300ms) ease;
      }

      tbody th {
        font-family: var(--font-editorial);
        font-size: 1.25rem;
        font-weight: 500;
      }

      tbody tr {
        cursor: pointer;
      }

      tbody tr[data-active='true'] {
        background: var(--surface-tint);
      }

      section[data-hover='on'] tbody tr:hover {
        background: var(--surface-tint);
      }

      /* Selector Layout */
      .selector .guide {
        grid-template-columns: minmax(0, 1.2fr) minmax(220px, 1fr);
      }

      .selector .drawing-plate {
        grid-column: 2;
      }

      .selector .spec-col {
        grid-column: 1;
        grid-row: 1;
      }

      .size-picker {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding-block-end: 18px;
        border-block-end: 1px solid var(--hairline);
      }

      .size-picker label {
        font-size: 0.76rem;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        opacity: 0.68;
      }

      [dir='rtl'] .size-picker label {
        letter-spacing: 0.02em;
      }

      select {
        min-width: 120px;
        padding: 9px 14px;
        background: transparent;
        border: 1px solid var(--hairline-strong);
        font-family: var(--font-editorial);
        font-size: 1.15rem;
      }

      .metrics {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 24px;
        padding-block: 28px;
        border-block-end: 1px solid var(--hairline);
      }

      .metric-card dt {
        font-size: 0.76rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        opacity: 0.66;
        margin-block-end: 10px;
      }

      [dir='rtl'] .metric-card dt {
        letter-spacing: 0.02em;
      }

      .metric-card dd {
        font-family: var(--font-editorial);
        font-size: clamp(2.2rem, 4vw, 3.4rem);
        line-height: 1;
        font-variant-numeric: tabular-nums;
      }

      .metric-card dd small {
        font-family: inherit;
        font-size: 0.42em;
        opacity: 0.62;
        margin-inline-start: 4px;
      }

      @media (max-width: 767px) {
        .guide,
        .selector .guide {
          display: flex;
          flex-direction: column;
          align-items: stretch;
          gap: 24px;
        }
        .selector .drawing-plate {
          order: 2;
        }
        .metrics {
          grid-template-columns: 1fr;
          gap: 18px;
        }
      }
    `,
  ];

  private animateMetricUpdate() {
    if (!this.motion.enabled) return;
    this.updateComplete.then(() => {
      const targets = this.renderRoot.querySelectorAll<HTMLElement>(
        '.metric-card dd, tbody td',
      );
      if (!targets.length) return;
      const t = motionTiming(this.motion);
      gsap.fromTo(
        targets,
        { opacity: 0.35, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: t.textDuration * 0.65,
          stagger: 0.03,
          ease: t.ease,
          clearProps: 'opacity,transform',
        },
      );
    });
  }

  private setUnit(u: string) {
    if (this.unit === u) return;
    this.unit = u;
    this.animateMetricUpdate();
  }

  protected choose(index: number) {
    super.choose(index);
    this.animateMetricUpdate();
  }

  protected setupMotion(root: HTMLElement, motion: MotionConfig): void {
    const t = motionTiming(motion);
    const heading = root.querySelector<HTMLElement>('h2');
    const lines = heading
      ? Array.from(heading.querySelectorAll<HTMLElement>('.ed-line-inner'))
      : [];
    const drawing = root.querySelector<HTMLElement>('.drawing');
    const img = root.querySelector<HTMLElement>('.drawing img');
    const svgPaths = Array.from(
      root.querySelectorAll<SVGGeometryElement>('.drawing svg path, .drawing svg line'),
    );
    const rows = Array.from(
      root.querySelectorAll<HTMLElement>('tbody tr, .metric-card'),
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

    if (img) {
      animateImageReveal(tl, drawing, img, motion, 0.1);
    } else if (svgPaths.length) {
      for (const p of svgPaths) {
        try {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        } catch {
          // ignore non-geometry
        }
      }
      tl.to(
        svgPaths,
        {
          strokeDashoffset: 0,
          duration: t.revealDuration * 1.1,
          stagger: 0.08,
          ease: t.ease,
          clearProps: 'strokeDasharray,strokeDashoffset',
        },
        0.15,
      );
    }

    if (rows.length) {
      tl.from(
        rows,
        {
          opacity: 0,
          y: t.offsetY * 0.55,
          duration: t.textDuration * 0.85,
          stagger: t.stagger,
          ease: t.ease,
          clearProps: 'opacity,transform',
        },
        0.25,
      );
    }
  }

  body() {
    const s = this.settings;
    const ar = this.ar;
    const unit =
      this.unit === 'in' ? (ar ? 'بوصة' : 'in') : ar ? 'سم' : 'cm';
    const measure = (v: unknown) =>
      v == null || v === '' || !Number.isFinite(Number(v))
        ? '—'
        : new Intl.NumberFormat(ar ? 'ar' : 'en', {
            maximumFractionDigits: 1,
          }).format(Number(v) / (this.unit === 'in' ? 2.54 : 1));
    const row = this.rows[this.active];
    const baseRow = this.rows[0];
    const baseW = Number(baseRow?.width) || 50;
    const baseH = Number(baseRow?.height) || 68;
    const curW = Number(row?.width) || baseW;
    const curH = Number(row?.height) || baseH;
    const scaleX = Math.min(1.14, Math.max(0.9, curW / baseW));
    const scaleY = Math.min(1.12, Math.max(0.92, curH / baseH));
    const dimAState =
      this.highlightDim === 'a'
        ? 'active'
        : this.highlightDim === 'b'
          ? 'dimmed'
          : 'normal';
    const dimBState =
      this.highlightDim === 'b'
        ? 'active'
        : this.highlightDim === 'a'
          ? 'dimmed'
          : 'normal';

    return html`<div
      class="top-bar"
      style=${`--card-surface:${String(s.surface || '#f7f5f1')};--card-ink:${String(s.ink || '#20201e')}`}
    >
      <header>
        <span class="eyebrow"
          >${ar ? '03 — دليل المقاسات' : '03 — Fit & Measure'}</span
        >
        ${s.heading
          ? html`<h2>${this.editorialLines(this.text(s.heading))}</h2>`
          : nothing}
        ${s.intro ? html`<p>${this.text(s.intro)}</p>` : nothing}
      </header>
      <div class="tools">
        ${this.on(s.convert)
          ? html`<div class="unit">
              ${['cm', 'in'].map(
                (u) =>
                  html`<button
                    aria-pressed=${this.unit === u}
                    @click=${() => this.setUnit(u)}
                  >
                    ${ar ? (u === 'cm' ? 'سم' : 'بوصة') : u.toUpperCase()}
                  </button>`,
              )}
            </div>`
          : nothing}
      </div>
    </div>

    <div class="guide">
      <div class="drawing-plate">
        <div class="plate-head">
          <span>${ar ? 'المقاس المحدد' : 'Active Size'}</span>
          <span class="plate-size"
            >${row ? this.text(row.size) : '—'}</span
          >
        </div>
        <div class="drawing">
          ${s.image
            ? this.photo(s.image, s.alt)
            : html`<svg
                role="img"
                aria-label=${this.text(s.alt)}
                viewBox="0 0 240 220"
                fill="none"
                stroke="currentColor"
                stroke-width="1.15"
              >
                <g
                  class="garment-group"
                  style=${`transform:scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`}
                >
                  <path
                    d="M90 24 Q120 42 150 24 L182 38 L218 82 L188 104 L166 78 L166 192 L74 192 L74 78 L52 104 L22 82 L58 38 Z"
                  />
                  <path d="M90 24 Q120 62 150 24" opacity="0.55" />
                  <path d="M74 180 H166" opacity="0.45" />
                  <g class="dim-group" data-dim=${dimAState}>
                    <line
                      x1="76"
                      y1="98"
                      x2="164"
                      y2="98"
                      stroke-dasharray="3 3"
                    />
                    <circle cx="76" cy="98" r="2.5" fill="currentColor" />
                    <circle cx="164" cy="98" r="2.5" fill="currentColor" />
                    <text
                      x="120"
                      y="91"
                      text-anchor="middle"
                      font-size="9"
                      fill="currentColor"
                      stroke="none"
                    >
                      A · ${row ? `${measure(row.width)} ${unit}` : ''}
                    </text>
                  </g>
                  <g class="dim-group" data-dim=${dimBState}>
                    <line
                      x1="120"
                      y1="42"
                      x2="120"
                      y2="191"
                      stroke-dasharray="3 3"
                    />
                    <circle cx="120" cy="42" r="2.5" fill="currentColor" />
                    <circle cx="120" cy="191" r="2.5" fill="currentColor" />
                    <text
                      x="126"
                      y="148"
                      font-size="9"
                      fill="currentColor"
                      stroke="none"
                    >
                      B · ${row ? `${measure(row.height)} ${unit}` : ''}
                    </text>
                  </g>
                </g>
              </svg>`}
        </div>
        <div class="legend">
          <span
            role="button"
            tabindex="0"
            class="legend-btn"
            data-active=${this.highlightDim === 'a'}
            @mouseenter=${() => (this.highlightDim = 'a')}
            @mouseleave=${() => (this.highlightDim = 'all')}
            @click=${() =>
              (this.highlightDim = this.highlightDim === 'a' ? 'all' : 'a')}
          >
            A — ${this.text(s.across)}${row
              ? ` (${measure(row.width)} ${unit})`
              : ''}
          </span>
          <span
            role="button"
            tabindex="0"
            class="legend-btn"
            data-active=${this.highlightDim === 'b'}
            @mouseenter=${() => (this.highlightDim = 'b')}
            @mouseleave=${() => (this.highlightDim = 'all')}
            @click=${() =>
              (this.highlightDim = this.highlightDim === 'b' ? 'all' : 'b')}
          >
            B — ${this.text(s.length)}${row
              ? ` (${measure(row.height)} ${unit})`
              : ''}
          </span>
        </div>
      </div>

      <article class="spec-col">
        ${this.layout === 'selector' && row
          ? html`<div class="size-picker">
                <label for="size-select"
                  >${ar ? 'اختاري المقاس' : 'Select size'}</label
                >
                <select
                  id="size-select"
                  aria-label=${ar ? 'المقاس' : 'Size'}
                  @change=${(e: Event) =>
                    this.choose(Number((e.target as HTMLSelectElement).value))}
                >
                  ${this.rows.map(
                    (r, i) =>
                      html`<option value=${i} .selected=${i === this.active}>
                        ${this.text(r.size)}
                      </option>`,
                  )}
                </select>
              </div>
              <dl class="metrics" aria-live="polite">
                ${[
                  ['across', 'width', 'A'],
                  ['length', 'height', 'B'],
                ].map(
                  ([label, key, code]) =>
                    html`<div class="metric-card">
                      <dt>${code} · ${this.text(s[label])}</dt>
                      <dd>
                        ${measure(row[key])}
                        <small>${unit}</small>
                      </dd>
                    </div>`,
                )}
              </dl>`
          : html`<table>
              <thead>
                <tr>
                  <th scope="col">${ar ? 'المقاس' : 'Size'}</th>
                  <th scope="col">A · ${this.text(s.across)} (${unit})</th>
                  <th scope="col">B · ${this.text(s.length)} (${unit})</th>
                </tr>
              </thead>
              <tbody>
                ${this.rows.map(
                  (r, i) =>
                    html`<tr
                      data-active=${i === this.active}
                      @click=${() => this.choose(i)}
                    >
                      <th scope="row">${this.text(r.size)}</th>
                      <td>${measure(r.width)}</td>
                      <td>${measure(r.height)}</td>
                    </tr>`,
                )}
              </tbody>
            </table>`}
        ${this.link()}
      </article>
    </div>`;
  }
}
