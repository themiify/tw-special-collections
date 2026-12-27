import { css as S, nothing as f, html as o } from "lit";
import { state as $ } from "lit/decorators.js";
import { S as L } from "./selection-SRh7onAf.js";
import { m as C, s as A, a as M, b as y, g as v, c as N, d as P } from "./section-KgKwmxL9.js";
const U = {
  heading: "دليل قياسات القميص",
  intro: "افردي قميصًا مناسبًا وقارني قياساته بالجدول.",
  layout: "table",
  unit: "cm",
  convert: !0,
  initial: 1,
  across: "عرض الصدر",
  length: "طول القميص",
  image: "",
  alt: "طريقة قياس القميص",
  items: [
    { size: "S", width: 50, height: 68 },
    { size: "M", width: 53, height: 70 },
    { size: "L", width: 56, height: 72 }
  ],
  link: "",
  cta: "اكتشفي المجموعة",
  surface: "#f7f5f1",
  ink: "#20201e",
  ...C
}, q = {
  "دليل قياسات القميص": "The shirt measurement guide",
  "افردي قميصًا مناسبًا وقارني قياساته بالجدول.": "Lay a well-fitting shirt flat and compare its measurements.",
  "عرض الصدر": "Chest width",
  "طول القميص": "Body length",
  "طريقة قياس القميص": "How to measure a shirt",
  "اكتشفي المجموعة": "Explore the collection"
};
var B = Object.defineProperty, w = (b, t, a, r) => {
  for (var s = void 0, e = b.length - 1, n; e >= 0; e--)
    (n = b[e]) && (s = n(t, a, s) || s);
  return s && B(t, a, s), s;
};
const x = class x extends L {
  constructor() {
    super(...arguments), this.defaults = U, this.translations = q, this.unit = "cm", this.highlightDim = "all";
  }
  willUpdate(t) {
    super.willUpdate(t), t.has("config") && (this.unit = A(this.settings.unit) === "in" ? "in" : "cm");
  }
  animateMetricUpdate() {
    this.motion.enabled && this.updateComplete.then(() => {
      const t = this.renderRoot.querySelectorAll(
        ".metric-card dd, tbody td"
      );
      if (!t.length) return;
      const a = y(this.motion);
      v.fromTo(
        t,
        { opacity: 0.35, y: 6 },
        {
          opacity: 1,
          y: 0,
          duration: a.textDuration * 0.65,
          stagger: 0.03,
          ease: a.ease,
          clearProps: "opacity,transform"
        }
      );
    });
  }
  setUnit(t) {
    this.unit !== t && (this.unit = t, this.animateMetricUpdate());
  }
  choose(t) {
    super.choose(t), this.animateMetricUpdate();
  }
  setupMotion(t, a) {
    const r = y(a), s = t.querySelector("h2"), e = s ? Array.from(s.querySelectorAll(".ed-line-inner")) : [], n = t.querySelector(".drawing"), p = t.querySelector(".drawing img"), c = Array.from(
      t.querySelectorAll(".drawing svg path, .drawing svg line")
    ), m = Array.from(
      t.querySelectorAll("tbody tr, .metric-card")
    ), d = N();
    if (e.length && d.from(
      e,
      {
        yPercent: 112,
        duration: r.textDuration,
        stagger: r.stagger,
        ease: r.ease,
        clearProps: "transform"
      },
      0
    ), p)
      P(d, n, p, a, 0.1);
    else if (c.length) {
      for (const g of c)
        try {
          const u = g.getTotalLength();
          v.set(g, { strokeDasharray: u, strokeDashoffset: u });
        } catch {
        }
      d.to(
        c,
        {
          strokeDashoffset: 0,
          duration: r.revealDuration * 1.1,
          stagger: 0.08,
          ease: r.ease,
          clearProps: "strokeDasharray,strokeDashoffset"
        },
        0.15
      );
    }
    m.length && d.from(
      m,
      {
        opacity: 0,
        y: r.offsetY * 0.55,
        duration: r.textDuration * 0.85,
        stagger: r.stagger,
        ease: r.ease,
        clearProps: "opacity,transform"
      },
      0.25
    );
  }
  body() {
    const t = this.settings, a = this.ar, r = this.unit === "in" ? a ? "بوصة" : "in" : a ? "سم" : "cm", s = (i) => i == null || i === "" || !Number.isFinite(Number(i)) ? "—" : new Intl.NumberFormat(a ? "ar" : "en", {
      maximumFractionDigits: 1
    }).format(Number(i) / (this.unit === "in" ? 2.54 : 1)), e = this.rows[this.active], n = this.rows[0], p = Number(n == null ? void 0 : n.width) || 50, c = Number(n == null ? void 0 : n.height) || 68, m = Number(e == null ? void 0 : e.width) || p, d = Number(e == null ? void 0 : e.height) || c, g = Math.min(1.14, Math.max(0.9, m / p)), u = Math.min(1.12, Math.max(0.92, d / c)), k = this.highlightDim === "a" ? "active" : this.highlightDim === "b" ? "dimmed" : "normal", z = this.highlightDim === "b" ? "active" : this.highlightDim === "a" ? "dimmed" : "normal";
    return o`<div
      class="top-bar"
      style=${`--card-surface:${String(t.surface || "#f7f5f1")};--card-ink:${String(t.ink || "#20201e")}`}
    >
      <header>
        <span class="eyebrow"
          >${a ? "03 — دليل المقاسات" : "03 — Fit & Measure"}</span
        >
        ${t.heading ? o`<h2>${this.editorialLines(this.text(t.heading))}</h2>` : f}
        ${t.intro ? o`<p>${this.text(t.intro)}</p>` : f}
      </header>
      <div class="tools">
        ${this.on(t.convert) ? o`<div class="unit">
              ${["cm", "in"].map(
      (i) => o`<button
                    aria-pressed=${this.unit === i}
                    @click=${() => this.setUnit(i)}
                  >
                    ${a ? i === "cm" ? "سم" : "بوصة" : i.toUpperCase()}
                  </button>`
    )}
            </div>` : f}
      </div>
    </div>

    <div class="guide">
      <div class="drawing-plate">
        <div class="plate-head">
          <span>${a ? "المقاس المحدد" : "Active Size"}</span>
          <span class="plate-size"
            >${e ? this.text(e.size) : "—"}</span
          >
        </div>
        <div class="drawing">
          ${t.image ? this.photo(t.image, t.alt) : o`<svg
                role="img"
                aria-label=${this.text(t.alt)}
                viewBox="0 0 240 220"
                fill="none"
                stroke="currentColor"
                stroke-width="1.15"
              >
                <g
                  class="garment-group"
                  style=${`transform:scale(${g.toFixed(3)}, ${u.toFixed(3)})`}
                >
                  <path
                    d="M90 24 Q120 42 150 24 L182 38 L218 82 L188 104 L166 78 L166 192 L74 192 L74 78 L52 104 L22 82 L58 38 Z"
                  />
                  <path d="M90 24 Q120 62 150 24" opacity="0.55" />
                  <path d="M74 180 H166" opacity="0.45" />
                  <g class="dim-group" data-dim=${k}>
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
                      A · ${e ? `${s(e.width)} ${r}` : ""}
                    </text>
                  </g>
                  <g class="dim-group" data-dim=${z}>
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
                      B · ${e ? `${s(e.height)} ${r}` : ""}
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
            data-active=${this.highlightDim === "a"}
            @mouseenter=${() => this.highlightDim = "a"}
            @mouseleave=${() => this.highlightDim = "all"}
            @click=${() => this.highlightDim = this.highlightDim === "a" ? "all" : "a"}
          >
            A — ${this.text(t.across)}${e ? ` (${s(e.width)} ${r})` : ""}
          </span>
          <span
            role="button"
            tabindex="0"
            class="legend-btn"
            data-active=${this.highlightDim === "b"}
            @mouseenter=${() => this.highlightDim = "b"}
            @mouseleave=${() => this.highlightDim = "all"}
            @click=${() => this.highlightDim = this.highlightDim === "b" ? "all" : "b"}
          >
            B — ${this.text(t.length)}${e ? ` (${s(e.height)} ${r})` : ""}
          </span>
        </div>
      </div>

      <article class="spec-col">
        ${this.layout === "selector" && e ? o`<div class="size-picker">
                <label for="size-select"
                  >${a ? "اختاري المقاس" : "Select size"}</label
                >
                <select
                  id="size-select"
                  aria-label=${a ? "المقاس" : "Size"}
                  @change=${(i) => this.choose(Number(i.target.value))}
                >
                  ${this.rows.map(
      (i, l) => o`<option value=${l} .selected=${l === this.active}>
                        ${this.text(i.size)}
                      </option>`
    )}
                </select>
              </div>
              <dl class="metrics" aria-live="polite">
                ${[
      ["across", "width", "A"],
      ["length", "height", "B"]
    ].map(
      ([i, l, D]) => o`<div class="metric-card">
                      <dt>${D} · ${this.text(t[i])}</dt>
                      <dd>
                        ${s(e[l])}
                        <small>${r}</small>
                      </dd>
                    </div>`
    )}
              </dl>` : o`<table>
              <thead>
                <tr>
                  <th scope="col">${a ? "المقاس" : "Size"}</th>
                  <th scope="col">A · ${this.text(t.across)} (${r})</th>
                  <th scope="col">B · ${this.text(t.length)} (${r})</th>
                </tr>
              </thead>
              <tbody>
                ${this.rows.map(
      (i, l) => o`<tr
                      data-active=${l === this.active}
                      @click=${() => this.choose(l)}
                    >
                      <th scope="row">${this.text(i.size)}</th>
                      <td>${s(i.width)}</td>
                      <td>${s(i.height)}</td>
                    </tr>`
    )}
              </tbody>
            </table>`}
        ${this.link()}
      </article>
    </div>`;
  }
};
x.styles = [
  M,
  S`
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
    `
];
let h = x;
w([
  $()
], h.prototype, "unit");
w([
  $()
], h.prototype, "highlightDim");
typeof h < "u" && h.registerSallaComponent("salla-fit-and-measure");
export {
  h as default
};
