import { css as f, nothing as c, html as o } from "lit";
import { S as g } from "./selection-SRh7onAf.js";
import { m as b, a as y, b as u, g as m, c as x, d as v, s as w, e as k } from "./section-KgKwmxL9.js";
const S = {
  heading: "خزانة لكل مناسبة",
  intro: "ابدئي بالمناسبة واكتشفي القطع المختارة لها.",
  layout: "index",
  initial: 1,
  limit: 4,
  items: [
    {
      title: "يوم العمل",
      note: "إطلالة العمل من أحدث القطع في المتجر.",
      product_source: "latest",
      image: "https://cdn.files.salla.network/other/720424048/1a315344-e48b-48ba-8a2c-c6aee3c132d2-thumbnail.webp",
      alt: "معطف بلون محايد"
    },
    {
      title: "نهاية الأسبوع",
      note: "ابدئي تنسيق عطلة الأسبوع من قطع العروض.",
      product_source: "offers",
      image: "https://cdn.files.salla.network/other/720424048/06df141e-4b1f-4404-b67d-55030a6b6072-thumbnail.webp",
      alt: "إطلالة نهارية بقميص أبيض"
    }
  ],
  surface: "#f7f5f1",
  ink: "#20201e",
  ...b
}, $ = {
  "خزانة لكل مناسبة": "Dress for the occasion",
  "ابدئي بالمناسبة واكتشفي القطع المختارة لها.": "Start with an occasion and explore its edit.",
  "اكتشفي المجموعة": "Explore the collection",
  "يوم العمل": "Working hours",
  "إطلالة العمل من أحدث القطع في المتجر.": "Build a workday wardrobe from the latest arrivals.",
  "معطف بلون محايد": "A neutral tailored coat",
  "نهاية الأسبوع": "Weekend plans",
  "ابدئي تنسيق عطلة الأسبوع من قطع العروض.": "Start a weekend outfit with pieces currently on offer.",
  "إطلالة نهارية بقميص أبيض": "A white tee in daylight"
}, p = class p extends g {
  constructor() {
    super(...arguments), this.defaults = S, this.translations = $, this.stickyRaf = 0, this.onScrollBound = () => this.scheduleSticky();
  }
  connectedCallback() {
    super.connectedCallback(), typeof window < "u" && (document.addEventListener("scroll", this.onScrollBound, {
      passive: !0,
      capture: !0
    }), window.addEventListener("resize", this.onScrollBound, { passive: !0 }));
  }
  disconnectedCallback() {
    typeof window < "u" && (document.removeEventListener("scroll", this.onScrollBound, {
      capture: !0
    }), window.removeEventListener("resize", this.onScrollBound)), this.stickyRaf && (cancelAnimationFrame(this.stickyRaf), this.stickyRaf = 0), super.disconnectedCallback();
  }
  hasStickyBlocker(t) {
    let a = (t == null ? void 0 : t.parentElement) ?? null;
    for (; a; ) {
      const e = getComputedStyle(a);
      if (["hidden", "auto", "scroll"].includes(e.overflowX) || ["hidden", "auto", "scroll"].includes(e.overflowY))
        return !0;
      a = a.parentElement;
    }
    return !1;
  }
  scheduleSticky() {
    this.stickyRaf || typeof window > "u" || (this.stickyRaf = requestAnimationFrame(() => {
      this.stickyRaf = 0;
      const t = this.renderRoot.querySelector(".edits"), a = this.renderRoot.querySelector(".choices");
      if (!t || !a) return;
      if (window.innerWidth < 768 || !this.hasStickyBlocker(this)) {
        a.style.transform = "";
        return;
      }
      const e = 32, s = t.getBoundingClientRect(), n = Math.max(0, t.offsetHeight - a.offsetHeight), r = Math.min(n, Math.max(0, e - s.top));
      a.style.transform = r > 0 ? `translate3d(0, ${r}px, 0)` : "";
    }));
  }
  updated(t) {
    super.updated(t), this.scheduleSticky();
  }
  choose(t) {
    t !== this.active && (super.choose(t), !(!this.motion.enabled || t < 0) && this.updateComplete.then(() => {
      const a = u(this.motion), e = this.renderRoot.querySelector(".lead-frame img"), s = this.renderRoot.querySelector(".lead-copy");
      e && m.fromTo(
        e,
        { opacity: 0.45, scale: 1.05 },
        {
          opacity: 1,
          scale: 1,
          duration: a.revealDuration * 0.85,
          ease: a.ease,
          clearProps: "opacity,transform"
        }
      ), s && m.fromTo(
        s,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: a.textDuration * 0.8,
          ease: a.ease,
          clearProps: "opacity,transform"
        }
      );
    }));
  }
  setupMotion(t, a) {
    const e = u(a), s = t.querySelector("h2"), n = s ? Array.from(s.querySelectorAll(".ed-line-inner")) : [], r = t.querySelector(".lead-frame"), i = t.querySelector(".lead-frame img"), h = Array.from(
      t.querySelectorAll(
        ".choices button, .disclosure-list button, .lead-copy"
      )
    ), d = x();
    n.length && d.from(
      n,
      {
        yPercent: 112,
        duration: e.textDuration,
        stagger: e.stagger,
        ease: e.ease,
        clearProps: "transform"
      },
      0
    ), v(d, r, i, a, 0.1), h.length && d.from(
      h,
      {
        opacity: 0,
        y: e.offsetY * 0.5,
        duration: e.textDuration * 0.85,
        stagger: e.stagger,
        ease: e.ease,
        clearProps: "opacity,transform"
      },
      0.22
    );
  }
  panel(t) {
    const a = String(w(t.product_source ?? t.source) ?? "latest"), e = this.catalog(
      a === "categories" ? t.category : t.product,
      a,
      k(this.settings.limit, 1, 12, 4)
    );
    return o`<article class="edit-panel">
      <div class="lead">
        <div class="lead-frame">${this.photo(t.image, t.alt)}</div>
        <div class="lead-copy">
          <h3>${this.text(t.title)}</h3>
          <p>${this.text(t.note)}</p>
          ${this.link(t)}
        </div>
      </div>
      <div class="catalog-wrap">
        ${e === c ? o`<p class="empty-note">
              ${this.ar ? "لا توجد قطع في هذا الاختيار حاليًا." : "This edit currently has no pieces."}
            </p>` : e}
      </div>
    </article>`;
  }
  body() {
    const t = this.rows, a = t[this.active], e = this.settings, s = this.ar, n = o`<div
      class="top-bar"
      style=${`--card-surface:${String(e.surface || "#f7f5f1")}`}
    >
      <header>
        <span class="eyebrow"
          >${s ? "06 — خزانة لكل مناسبة" : "06 — Dress for the Occasion"}</span
        >
        ${e.heading ? o`<h2>${this.editorialLines(this.text(e.heading))}</h2>` : c}
        ${e.intro ? o`<p>${this.text(e.intro)}</p>` : c}
      </header>
      ${t.length ? o`<div class="edit-counter">
            ${s ? "اختيار" : "EDIT"}
            ${String(Math.max(1, this.active + 1)).padStart(2, "0")} /
            ${String(t.length).padStart(2, "0")}
          </div>` : c}
    </div>`;
    return o`${n}
      <div style=${`--card-surface:${String(e.surface || "#f7f5f1")}`}>
        ${this.layout === "disclosure" ? o`<div class="disclosure-list">
              ${t.map(
      (r, i) => o`<button
                      aria-expanded=${i === this.active}
                      @click=${() => this.choose(this.active === i ? -1 : i)}
                    >
                      <span class="choice-label">
                        <span class="choice-num"
                          >${String(i + 1).padStart(2, "0")}</span
                        >
                        <span>${this.text(r.title)}</span>
                      </span>
                      <span aria-hidden="true"
                        >${i === this.active ? "−" : "+"}</span
                      >
                    </button>
                    ${i === this.active ? this.panel(r) : c}`
    )}
            </div>` : o`<div class="edits">
              <div class="choices">
                ${t.map(
      (r, i) => o`<button
                      aria-pressed=${i === this.active}
                      @click=${() => this.choose(i)}
                    >
                      <span class="choice-label">
                        <span class="choice-num"
                          >${String(i + 1).padStart(2, "0")}</span
                        >
                        <span>${this.text(r.title)}</span>
                      </span>
                      <span class="choice-arrow" aria-hidden="true"
                        >${s ? "←" : "→"}</span
                      >
                    </button>`
    )}
              </div>
              ${a ? this.panel(a) : c}
            </div>`}
      </div>`;
  }
};
p.styles = [
  y,
  f`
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
    `
];
let l = p;
typeof l < "u" && l.registerSallaComponent("salla-occasion-edit");
export {
  l as default
};
