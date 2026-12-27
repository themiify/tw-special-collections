import { css as g, nothing as p, html as i } from "lit";
import { S as u } from "./selection-SRh7onAf.js";
import { m as y, a as b, b as f, g as m, c as x, d as v } from "./section-KgKwmxL9.js";
const w = {
  heading: "دفتر الدنيم",
  intro: "نظرة قريبة إلى النسيج والحافة وأثر الاستخدام.",
  layout: "ledger",
  image: "https://cdn.files.salla.network/other/720424048/a4988ba7-0985-4bd2-bffd-54332227707d-thumbnail.webp",
  alt: "حواف الدنيم مع أحذية بيضاء",
  care: !0,
  initial: 1,
  items: [
    {
      title: "عند الحافة",
      note: "تكشف الحافة الخام عن خيوط النسيج المتقاطعة.",
      care_note: "راجعي تعليمات الغسل على الملصق الداخلي.",
      detail: "https://cdn.files.salla.network/other/720424048/a4988ba7-0985-4bd2-bffd-54332227707d-thumbnail.webp",
      caption: "تفاصيل حافة الدنيم"
    },
    {
      title: "مع الحركة",
      note: "تظهر طيّات القماش عند الركبة بوضوح أثناء الجلوس.",
      care_note: "اتّبعي إرشادات التجفيف الخاصة بالقطعة.",
      detail: "https://cdn.files.salla.network/other/720424048/65a759bb-01a6-42cd-9a5c-6de89585f277-thumbnail.webp",
      caption: "ثنيات الدنيم أثناء الجلوس"
    }
  ],
  link: "",
  cta: "اكتشفي المجموعة",
  surface: "#f7f5f1",
  ink: "#20201e",
  ...y
}, $ = {
  "دفتر الدنيم": "Denim notebook",
  "نظرة قريبة إلى النسيج والحافة وأثر الاستخدام.": "A study of weave, hems and the marks of wear.",
  "حواف الدنيم مع أحذية بيضاء": "Denim hems above white trainers",
  "عند الحافة": "At the hem",
  "تكشف الحافة الخام عن خيوط النسيج المتقاطعة.": "An unfinished edge reveals the crossing threads of the weave.",
  "راجعي تعليمات الغسل على الملصق الداخلي.": "Check the inside label before washing.",
  "تفاصيل حافة الدنيم": "The denim hem in detail",
  "مع الحركة": "In movement",
  "تظهر طيّات القماش عند الركبة بوضوح أثناء الجلوس.": "Seated, the fabric folds at the knee and opens out along the leg.",
  "اتّبعي إرشادات التجفيف الخاصة بالقطعة.": "Follow the drying instructions for your garment.",
  "ثنيات الدنيم أثناء الجلوس": "Denim folds in a seated silhouette",
  "اكتشفي المجموعة": "Explore the collection"
}, h = class h extends u {
  constructor() {
    super(...arguments), this.defaults = w, this.translations = $;
  }
  choose(e) {
    e !== this.active && (super.choose(e), this.motion.enabled && this.updateComplete.then(() => {
      const a = f(this.motion), t = this.renderRoot.querySelector(".material-frame img"), n = this.renderRoot.querySelector(
        '.entry[data-active="true"] .entry-prose'
      );
      t && m.fromTo(
        t,
        { opacity: 0.45, scale: 1.06 },
        {
          opacity: 1,
          scale: 1,
          duration: a.revealDuration * 0.85,
          ease: a.ease,
          clearProps: "opacity,transform"
        }
      ), n && m.fromTo(
        n,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: a.textDuration * 0.75,
          ease: a.ease,
          clearProps: "opacity,transform"
        }
      );
    }));
  }
  setupMotion(e, a) {
    const t = f(a), n = e.querySelector(".material-frame"), s = e.querySelector(".material-frame img"), l = e.querySelector("h2"), c = l ? Array.from(l.querySelectorAll(".ed-line-inner")) : [], o = Array.from(e.querySelectorAll(".entry")), r = x();
    v(r, n, s, a, 0), c.length && r.from(
      c,
      {
        yPercent: 112,
        duration: t.textDuration,
        stagger: t.stagger,
        ease: t.ease,
        clearProps: "transform"
      },
      0.1
    ), o.length && r.from(
      o,
      {
        opacity: 0,
        y: t.offsetY * 0.65,
        duration: t.textDuration,
        stagger: t.stagger,
        ease: t.ease,
        clearProps: "opacity,transform"
      },
      0.24
    ), a.parallax && s && n && m.fromTo(
      s,
      { scale: 1 },
      {
        scale: 1.09,
        ease: "none",
        scrollTrigger: {
          trigger: n,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6
        }
      }
    );
  }
  prose(e) {
    return i`<div class="entry-prose">
      <p>${this.text(e.note)}</p>
      ${this.on(this.settings.care) && e.care_note ? i`<small class="care">${this.text(e.care_note)}</small>` : p}
    </div>`;
  }
  editorialHeader() {
    const e = this.settings;
    return i`<header class="editorial-header">
      <span class="eyebrow"
        >${this.ar ? "04 — تفاصيل الخامات" : "04 — Material Notes"}</span
      >
      ${e.heading ? i`<h2>${this.editorialLines(this.text(e.heading))}</h2>` : p}
      ${e.intro ? i`<p>${this.text(e.intro)}</p>` : p}
    </header>`;
  }
  body() {
    const e = this.settings, a = this.layout === "chapters", t = this.rows[this.active], n = a && (t != null && t.detail) ? t.detail : e.image, s = a && (t != null && t.detail) ? t.caption : e.alt, l = i`<figure>
      <div class="material-frame">${this.photo(n, s)}</div>
      ${a && s ? i`<figcaption>
            <span>${this.text(s)}</span>
            <span
              >${String(this.active + 1).padStart(2, "0")} /
              ${String(Math.max(1, this.rows.length)).padStart(2, "0")}</span
            >
          </figcaption>` : p}
    </figure>`, c = i`<div class="entries">
        ${this.rows.map(
      (o, r) => i`<div
              class="entry"
              data-active=${a ? String(this.active === r) : "true"}
            >
              ${a ? i`<button
                    aria-expanded=${this.active === r}
                    @click=${() => this.choose(r)}
                  >
                    <span class="title-wrap">
                      <span class="entry-num"
                        >${String(r + 1).padStart(2, "0")}</span
                      >
                      <span>${this.text(o.title)}</span>
                    </span>
                    <span class="toggle-icon" aria-hidden="true"
                      >${this.active === r ? "−" : "+"}</span
                    >
                  </button>` : i`<div class="entry-head">
                    <span class="entry-num"
                      >${String(r + 1).padStart(2, "0")}</span
                    >
                    <h3>${this.text(o.title)}</h3>
                  </div>`}
              ${!a || r === this.active ? this.prose(o) : p}
            </div>`
    )}
      </div>
      ${this.link()}`;
    return a ? i`${this.editorialHeader()}
          <div class="folio">
            <article>${c}</article>
            ${l}
          </div>` : i`<div class="folio">
          ${l}
          <article>${this.editorialHeader()}${c}</article>
        </div>`;
  }
};
h.styles = [
  b,
  g`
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
    `
];
let d = h;
typeof d < "u" && d.registerSallaComponent("salla-material-notes");
export {
  d as default
};
