import { css as b, nothing as n, html as r } from "lit";
import { S as g } from "./selection-SRh7onAf.js";
import { m as x, a as v, b as h, g as y, c as k, d as w, e as u } from "./section-KgKwmxL9.js";
const $ = {
  heading: "تفاصيل الإطلالة",
  intro: "اختاري قطعة من الصورة لاستكشاف تفاصيلها.",
  layout: "pins",
  image: "https://cdn.files.salla.network/other/720424048/71220a57-3313-4a18-b3c8-c602ee81a277-thumbnail.webp",
  alt: "فستان مزهر مع حقيبة كتف",
  initial: 1,
  items: [
    {
      title: "الفستان",
      note: "طبعة زهرية بأكمام طويلة.",
      x: 50,
      y: 46
    },
    {
      title: "حقيبة الكتف",
      note: "حقيبة فاتحة تبرز ألوان الطبعة.",
      x: 71,
      y: 83
    }
  ],
  surface: "#f7f5f1",
  ink: "#20201e",
  ...x
}, S = {
  "تفاصيل الإطلالة": "Inside the look",
  "اختاري قطعة من الصورة لاستكشاف تفاصيلها.": "Choose a garment to explore the styling notes.",
  "فستان مزهر مع حقيبة كتف": "A floral dress with a shoulder bag",
  الفستان: "The dress",
  "طبعة زهرية بأكمام طويلة.": "A long-sleeved silhouette in a floral print.",
  "حقيبة الكتف": "The shoulder bag",
  "حقيبة فاتحة تبرز ألوان الطبعة.": "A pale shoulder bag picks up the lighter tones of the print."
}, p = class p extends g {
  constructor() {
    super(...arguments), this.defaults = $, this.translations = S;
  }
  choose(t) {
    t !== this.active && (super.choose(t), this.motion.enabled && this.updateComplete.then(() => {
      const a = this.renderRoot.querySelector(".note");
      if (!a) return;
      const e = h(this.motion);
      y.fromTo(
        a,
        { opacity: 0, y: Math.round(e.offsetY * 0.45) },
        {
          opacity: 1,
          y: 0,
          duration: e.textDuration * 0.75,
          ease: e.ease,
          clearProps: "opacity,transform"
        }
      );
    }));
  }
  setupMotion(t, a) {
    const e = h(a), o = t.querySelector(".look-frame"), s = t.querySelector(".look-frame img"), i = t.querySelector("h2"), d = i ? Array.from(i.querySelectorAll(".ed-line-inner")) : [], m = Array.from(t.querySelectorAll(".pin")), f = t.querySelector("article.dossier"), l = k();
    d.length && l.from(
      d,
      {
        yPercent: 112,
        duration: e.textDuration,
        stagger: e.stagger,
        ease: e.ease,
        clearProps: "transform"
      },
      0
    ), w(l, o, s, a, 0.08), m.length && l.from(
      m,
      {
        scale: 0.4,
        opacity: 0,
        duration: e.textDuration * 0.85,
        stagger: 0.09,
        ease: "back.out(1.4)",
        clearProps: "opacity,transform"
      },
      0.38
    ), f && l.from(
      f,
      {
        opacity: 0,
        y: e.offsetY * 0.65,
        duration: e.textDuration,
        ease: e.ease,
        clearProps: "opacity,transform"
      },
      0.25
    );
  }
  body() {
    const t = this.settings, a = this.rows[this.active], e = this.ar, o = this.rows.length;
    return r`<div class="top-bar">
        <header>
          <span class="eyebrow"
            >${e ? "02 — تسوّق الإطلالة" : "02 — Shop the Look"}</span
          >
          ${t.heading ? r`<h2>${this.editorialLines(this.text(t.heading))}</h2>` : n}
          ${t.intro ? r`<p>${this.text(t.intro)}</p>` : n}
        </header>
        ${o > 0 ? r`<div class="counter">
              ${String(this.active + 1).padStart(2, "0")} /
              ${String(o).padStart(2, "0")}
            </div>` : n}
      </div>

      <div class="board">
        <figure>
          <div class="look-frame">${this.photo(t.image, t.alt)}</div>
          ${this.layout === "pins" && t.image ? this.rows.map(
      (s, i) => r`<button
                    class="pin"
                    style=${"left:clamp(20px," + u(s.x, 0, 100, 50) + "%,calc(100% - 20px));top:clamp(20px," + u(s.y, 0, 100, 50) + "%,calc(100% - 20px))"}
                    aria-label=${this.text(s.title)}
                    aria-pressed=${i === this.active}
                    @click=${() => this.choose(i)}
                  >
                    ${String(i + 1).padStart(2, "0")}
                  </button>`
    ) : n}
        </figure>

        <article class="dossier">
          ${o > 0 ? r`<div class="labels">
                ${this.rows.map(
      (s, i) => r`<button
                      aria-pressed=${i === this.active}
                      @click=${() => this.choose(i)}
                    >
                      <span class="idx"
                        >${String(i + 1).padStart(2, "0")}</span
                      >
                      <span>${this.text(s.title)}</span>
                    </button>`
    )}
              </div>` : n}
          ${a ? r`<div class="note" aria-live="polite">
                <span class="eyebrow"
                  >${e ? `قطعة ${String(this.active + 1).padStart(2, "0")}` : `Piece ${String(this.active + 1).padStart(2, "0")}`}</span
                >
                <h3>${this.text(a.title)}</h3>
                <p>${this.text(a.note)}</p>
                ${this.catalog(a.product)}
              </div>` : n}
          ${o > 1 ? r`<div class="dossier-nav">
                <button
                  class="nav-btn"
                  @click=${() => this.choose((this.active - 1 + o) % o)}
                >
                  ${e ? "السابق →" : "← Previous"}
                </button>
                <button
                  class="nav-btn"
                  @click=${() => this.choose((this.active + 1) % o)}
                >
                  ${e ? "← التالي" : "Next →"}
                </button>
              </div>` : n}
        </article>
      </div>`;
  }
};
p.styles = [
  v,
  b`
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
    `
];
let c = p;
typeof c < "u" && c.registerSallaComponent("salla-shop-the-look");
export {
  c as default
};
