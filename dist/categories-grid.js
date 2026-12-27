import { LitElement as ie, unsafeCSS as F, css as oe, html as g } from "lit";
import { property as ae } from "lit/decorators.js";
import { m as se, c as D, a as le, b as ne, d as ce, n as de, e as ge, f as fe, g as he, S as be, A as pe } from "./a11y-J3FE-zfU.js";
const ue = ({ swiper: t, extendParams: e, on: a, emit: c }) => {
  let n = !1, u = null, h = null, _ = 0, b = 0, m = 0, k = 0;
  e({
    scrollbar: {
      el: null,
      dragSize: "auto",
      hide: !1,
      draggable: !1,
      snapOnRelease: !0,
      lockClass: "swiper-scrollbar-lock",
      dragClass: "swiper-scrollbar-drag",
      scrollbarDisabledClass: "swiper-scrollbar-disabled",
      horizontalClass: "swiper-scrollbar-horizontal",
      verticalClass: "swiper-scrollbar-vertical"
    }
  }), t.scrollbar = {
    el: null,
    dragEl: null
  };
  function f() {
    return t.params.scrollbar;
  }
  function v() {
    const { rtlTranslate: r } = t, { dragEl: l } = t.scrollbar, s = t.params.loop ? t.progressLoop ?? 0 : t.progress;
    let o = b, i = (m - b) * s;
    r ? (i = -i, i > 0 ? (o = b - i, i = 0) : -i + b > m && (o = m + i)) : i < 0 ? (o = b + i, i = 0) : i + b > m && (o = m - i), t.isHorizontal() ? (l.style.transform = `translate3d(${i}px, 0, 0)`, l.style.width = `${o}px`) : (l.style.transform = `translate3d(0px, ${i}px, 0)`, l.style.height = `${o}px`);
  }
  function $() {
    const r = f();
    if (!r.el || !t.scrollbar.el)
      return;
    const { el: l } = t.scrollbar;
    v(), r.hide && (u && clearTimeout(u), l.style.opacity = "1", u = setTimeout(() => {
      l.style.opacity = "0", l.style.transitionDuration = "400ms";
    }, 1e3));
  }
  function L(r) {
    !f().el || !t.scrollbar.el || (t.scrollbar.dragEl.style.transitionDuration = `${r}ms`);
  }
  function w() {
    const r = f();
    if (!r.el || !t.scrollbar.el)
      return;
    const { scrollbar: l } = t, { dragEl: s, el: o } = l;
    s.style.width = "", s.style.height = "", m = t.isHorizontal() ? o.offsetWidth : o.offsetHeight, k = t.size / (t.virtualSize + (t.params.slidesOffsetBefore ?? 0) - (t.params.centeredSlides ? t.snapGrid[0] : 0)), r.dragSize === "auto" ? b = m * k : b = parseInt(String(r.dragSize), 10), v(), k >= 1 ? o.style.display = "none" : o.style.display = "", r.hide && (o.style.opacity = "0"), t.params.watchOverflow && t.enabled && l.el.classList[t.isLocked ? "add" : "remove"](r.lockClass);
  }
  function C(r) {
    var l, s, o, i;
    return t.isHorizontal() ? r.clientX ?? ((s = (l = r.touches) == null ? void 0 : l[0]) == null ? void 0 : s.clientX) ?? 0 : r.clientY ?? ((i = (o = r.touches) == null ? void 0 : o[0]) == null ? void 0 : i.clientY) ?? 0;
  }
  function z(r) {
    const { scrollbar: l, rtlTranslate: s } = t, { el: o } = l;
    let i;
    i = (C(r) - ge(o)[t.isHorizontal() ? "left" : "top"] - (_ !== null ? _ : b / 2)) / (m - b), i = Math.max(Math.min(i, 1), 0), s && (i = 1 - i);
    const p = t.minTranslate() + (t.maxTranslate() - t.minTranslate()) * i;
    t.updateProgress(p), t.setTranslate(p), t.updateActiveIndex(), t.updateSlidesClasses();
  }
  function S(r) {
    const l = f(), { scrollbar: s, wrapperEl: o } = t, { el: i, dragEl: p } = s;
    n = !0, _ = r.target === p ? C(r) - r.target.getBoundingClientRect()[t.isHorizontal() ? "left" : "top"] : null, r.preventDefault(), r.stopPropagation(), o.style.transitionDuration = "100ms", p.style.transitionDuration = "100ms", z(r), h && clearTimeout(h), i.style.transitionDuration = "0ms", l.hide && (i.style.opacity = "1"), t.params.cssMode && (t.wrapperEl.style.scrollSnapType = "none"), c("scrollbarDragStart", r);
  }
  function x(r) {
    const { scrollbar: l, wrapperEl: s } = t, { el: o, dragEl: i } = l;
    n && (r.cancelable && r.preventDefault(), z(r), s.style.transitionDuration = "0ms", o.style.transitionDuration = "0ms", i.style.transitionDuration = "0ms", c("scrollbarDragMove", r));
  }
  function y(r) {
    const l = f(), { scrollbar: s, wrapperEl: o } = t, { el: i } = s;
    n && (n = !1, t.params.cssMode && (t.wrapperEl.style.scrollSnapType = "", o.style.transitionDuration = ""), l.hide && (h && clearTimeout(h), h = de(() => {
      i.style.opacity = "0", i.style.transitionDuration = "400ms";
    }, 1e3)), c("scrollbarDragEnd", r), l.snapOnRelease && t.slideToClosest());
  }
  function E(r) {
    const { scrollbar: l, params: s } = t, o = l.el;
    if (!o)
      return;
    const i = s.passiveListeners ? { passive: !1, capture: !1 } : !1, p = s.passiveListeners ? { passive: !0, capture: !1 } : !1, B = r === "on" ? "addEventListener" : "removeEventListener";
    o[B]("pointerdown", S, i), document[B]("pointermove", x, i), document[B]("pointerup", y, p);
  }
  function A() {
    !f().el || !t.scrollbar.el || E("on");
  }
  function M() {
    !f().el || !t.scrollbar.el || E("off");
  }
  function O() {
    const { scrollbar: r, el: l } = t;
    t.params.scrollbar = le(t, t.originalParams.scrollbar, t.params.scrollbar, { el: "swiper-scrollbar" });
    const s = f();
    if (!s.el)
      return;
    let o;
    if (typeof s.el == "string" && t.isElement && (o = t.el.querySelector(s.el)), !o && typeof s.el == "string") {
      if (o = document.querySelectorAll(s.el), !o.length)
        return;
    } else o || (o = s.el);
    t.params.uniqueNavElements && typeof s.el == "string" && o.length > 1 && l.querySelectorAll(s.el).length === 1 && (o = l.querySelector(s.el)), o.length > 0 && (o = o[0]);
    const i = o;
    i.classList.add(t.isHorizontal() ? s.horizontalClass : s.verticalClass);
    let p = null;
    i && (p = i.querySelector(ne(s.dragClass)), p || (p = ce("div", s.dragClass), i.append(p))), Object.assign(r, {
      el: i,
      dragEl: p
    }), s.draggable && A(), i && i.classList[t.enabled ? "remove" : "add"](...D(s.lockClass));
  }
  function T() {
    const r = f(), l = t.scrollbar.el;
    l && l.classList.remove(...D(t.isHorizontal() ? r.horizontalClass : r.verticalClass)), M();
  }
  a("changeDirection", () => {
    if (!t.scrollbar || !t.scrollbar.el)
      return;
    const r = f();
    se(t.scrollbar.el).forEach((s) => {
      s.classList.remove(r.horizontalClass, r.verticalClass), s.classList.add(t.isHorizontal() ? r.horizontalClass : r.verticalClass);
    });
  }), a("init", () => {
    f().enabled === !1 ? W() : (O(), w(), $());
  }), a("update resize observerUpdate lock unlock changeDirection", () => {
    w();
  }), a("setTranslate", () => {
    $();
  }), a("setTransition", (r, l) => {
    L(l);
  }), a("enable disable", () => {
    const { el: r } = t.scrollbar;
    r && r.classList[t.enabled ? "remove" : "add"](...D(f().lockClass));
  }), a("destroy", () => {
    T();
  });
  const I = () => {
    const r = f();
    t.el.classList.remove(...D(r.scrollbarDisabledClass)), t.scrollbar.el && t.scrollbar.el.classList.remove(...D(r.scrollbarDisabledClass)), O(), w(), $();
  }, W = () => {
    const r = f();
    t.el.classList.add(...D(r.scrollbarDisabledClass)), t.scrollbar.el && t.scrollbar.el.classList.add(...D(r.scrollbarDisabledClass)), T();
  };
  Object.assign(t.scrollbar, {
    enable: I,
    disable: W,
    updateSize: w,
    setTranslate: $,
    init: O,
    destroy: T
  });
}, me = ".swiper-scrollbar{border-radius:var(--swiper-scrollbar-border-radius, 10px);position:relative;touch-action:none;background:var(--swiper-scrollbar-bg-color, rgba(0, 0, 0, .1))}.swiper-scrollbar-disabled>.swiper-scrollbar,.swiper-scrollbar.swiper-scrollbar-disabled{display:none!important}.swiper-horizontal>.swiper-scrollbar,.swiper-scrollbar.swiper-scrollbar-horizontal{position:absolute;left:var(--swiper-scrollbar-sides-offset, 1%);bottom:var(--swiper-scrollbar-bottom, 4px);top:var(--swiper-scrollbar-top, auto);z-index:50;height:var(--swiper-scrollbar-size, 4px);width:calc(100% - 2 * var(--swiper-scrollbar-sides-offset, 1%))}.swiper-vertical>.swiper-scrollbar,.swiper-scrollbar.swiper-scrollbar-vertical{position:absolute;left:var(--swiper-scrollbar-left, auto);right:var(--swiper-scrollbar-right, 4px);top:var(--swiper-scrollbar-sides-offset, 1%);z-index:50;width:var(--swiper-scrollbar-size, 4px);height:calc(100% - 2 * var(--swiper-scrollbar-sides-offset, 1%))}.swiper-scrollbar-drag{height:100%;width:100%;position:relative;background:var(--swiper-scrollbar-drag-bg-color, rgba(0, 0, 0, .5));border-radius:var(--swiper-scrollbar-border-radius, 10px);left:0;top:0}.swiper-scrollbar-cursor-drag{cursor:move}.swiper-scrollbar-lock{display:none}";
var ye = Object.defineProperty, xe = (t, e, a, c) => {
  for (var n = void 0, u = t.length - 1, h; u >= 0; u--)
    (h = t[u]) && (n = h(e, a, n) || n);
  return n && ye(e, a, n), n;
};
const ve = [
  {
    card_type: !1,
    title: "تيشيرتات",
    url: "",
    image: "https://cdn.files.salla.network/other/720424048/f984fa4c-9cfe-4d04-9972-09076b2aadc0-thumbnail.webp",
    flex_width: 1,
    mobile_flex_width: 1
  },
  {
    card_type: !1,
    title: "قمصان",
    url: "",
    image: "https://cdn.files.salla.network/other/720424048/1de5820a-8e35-4d42-8743-8bf79a61b0dc-thumbnail.webp",
    flex_width: 1,
    mobile_flex_width: 1
  },
  {
    card_type: !1,
    title: "بناطيل",
    url: "",
    image: "https://cdn.files.salla.network/other/720424048/0a144b41-7f55-4159-b90d-e88000efc08a-thumbnail.webp",
    flex_width: 1,
    mobile_flex_width: 1
  },
  {
    card_type: !1,
    title: "جينس",
    url: "",
    image: "https://cdn.files.salla.network/other/720424048/65a759bb-01a6-42cd-9a5c-6de89585f277-thumbnail.webp",
    flex_width: 1,
    mobile_flex_width: 1
  },
  {
    card_type: !1,
    title: "فساتين",
    url: "",
    image: "https://cdn.files.salla.network/other/720424048/e954bb67-cdec-41c8-ac7c-f3bcbb6484fc-thumbnail.webp",
    flex_width: 1,
    mobile_flex_width: 1
  },
  {
    card_type: !1,
    title: "جاكيتات ومعاطف",
    url: "",
    image: "https://cdn.files.salla.network/other/720424048/db5bad15-a806-4d04-a9d4-8678033ae9b7-thumbnail.webp",
    flex_width: 1,
    mobile_flex_width: 1
  },
  {
    card_type: !1,
    title: "احذية",
    url: "",
    image: "https://cdn.files.salla.network/other/720424048/a4988ba7-0985-4bd2-bffd-54332227707d-thumbnail.webp",
    flex_width: 1,
    mobile_flex_width: 1
  },
  {
    card_type: !1,
    title: "ملابس كاجوال",
    url: "",
    image: "https://cdn.files.salla.network/other/720424048/061e2526-e4ce-4e74-9bf6-db462e1d6eb4-thumbnail.webp",
    flex_width: 1.2,
    mobile_flex_width: 1
  },
  {
    card_type: !0,
    title: "LOGO",
    image: "https://skytheme-demo.myshopify.com/cdn/shop/files/preview_images/e932152ebad14476a49d44387417b987.thumbnail.0000000000_1100x.jpg?v=1790236176",
    banner_video_url: "",
    flex_width: 1.4,
    mobile_flex_width: 1,
    hide_on_mobile: !0
  },
  {
    card_type: !1,
    title: "اكسسوارات",
    url: "",
    image: "https://cdn.files.salla.network/other/720424048/71220a57-3313-4a18-b3c8-c602ee81a277-thumbnail.webp",
    flex_width: 1.4,
    mobile_flex_width: 1
  }
], P = class P extends ie {
  constructor() {
    super(...arguments), this.directionObserver = new MutationObserver(() => this.requestUpdate());
  }
  disconnectedCallback() {
    var e;
    this.directionObserver.disconnect(), (e = this.slider) == null || e.destroy(!0, !0), this.slider = void 0, super.disconnectedCallback();
  }
  updated() {
    var c;
    const e = this.renderRoot.querySelector(".as-slider");
    if (!e || !this.isConnected) {
      (c = this.slider) == null || c.destroy(!0, !0), this.slider = void 0;
      return;
    }
    const a = getComputedStyle(this).direction === "rtl" ? "rtl" : "ltr";
    this.slider || (this.slider = new be(e, { modules: [ue, pe], slidesPerView: "auto", spaceBetween: 12, watchOverflow: !0, speed: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300, scrollbar: { el: e.querySelector(".swiper-scrollbar") } })), this.slider.changeLanguageDirection(a), this.slider.update();
  }
  connectedCallback() {
    if (this.directionObserver.observe(document.documentElement, { attributes: !0, attributeFilter: ["dir"] }), this.requestUpdate(), super.connectedCallback(), typeof document < "u" && !document.getElementById("font-oi-google")) {
      const e = document.createElement("link");
      e.id = "font-oi-google", e.rel = "stylesheet", e.href = "https://fonts.googleapis.com/css2?family=Oi&display=swap", document.head.appendChild(e);
    }
  }
  getItemUrl(e) {
    const a = (c) => {
      if (!c) return "#";
      if (typeof c == "string") return c;
      if (c.url) return c.url;
      if (c.link) return c.link;
      const n = c.value;
      if (!n) return "#";
      if (typeof n == "string" && (n.startsWith("/") || n.startsWith("http")))
        return n;
      switch (c.key) {
        case "categories":
          return `/categories/${n}`;
        case "products":
          return `/products/${n}`;
        case "brands":
          return `/brands/${n}`;
        case "pages":
          return `/pages/${n}`;
        case "blog_articles":
          return `/blog/${n}`;
        case "blog_categories":
          return `/blog/categories/${n}`;
        default:
          return n;
      }
    };
    if (e.source_url) {
      if (typeof e.source_url == "string") return e.source_url;
      if (Array.isArray(e.source_url) && e.source_url.length > 0)
        return a(e.source_url[0]);
      if (typeof e.source_url == "object")
        return a(e.source_url);
    }
    return e.url || "#";
  }
  isTruthy(e) {
    return e === !0 || e === "true" || e === 1 || e === "1";
  }
  isBannerCard(e) {
    if (typeof e.card_type == "boolean")
      return e.card_type;
    if (typeof e.card_type == "string")
      return e.card_type === "banner" || e.card_type === "true" || e.card_type === "1";
    if (Array.isArray(e.card_type) && e.card_type.length > 0) {
      const a = e.card_type[0];
      return a === !0 || (a == null ? void 0 : a.value) === "banner" || (a == null ? void 0 : a.key) === "banner" || (a == null ? void 0 : a.value) === "true";
    }
    return typeof e.card_type == "object" && e.card_type !== null ? e.card_type.value === "banner" || e.card_type.key === "banner" || e.card_type.value === !0 : !!e.banner_video_url;
  }
  getLocalizedValue(e) {
    var a, c;
    if (!e) return "";
    if (typeof e == "string") return e;
    if (typeof e == "object") {
      const n = document.documentElement.lang || typeof Salla < "u" && ((c = (a = Salla.lang) == null ? void 0 : a.get) == null ? void 0 : c.call(a)) || "ar";
      return e[n] || e.ar || e.en || Object.values(e)[0] || "";
    }
    return String(e);
  }
  renderCategoryCard(e) {
    const a = e.flex_width ?? 1, c = e.mobile_flex_width ?? e.flex_width_mobile ?? 1, n = this.getItemUrl(e), u = this.isTruthy(e.hide_on_mobile), h = this.getLocalizedValue(
      e.section_title || e.title || ""
    );
    return g`
      <a
        class="categories-grid-item ${u ? "hide-card-mobile" : ""}"
        href="${n}"
        aria-label="${h}"
        style="
          --flexWidth: ${a};
          --mobileFlexWidth: ${c};
        "
      >
        <div class="categories-grid-media-wrapper">
          <div class="categories-grid-media">
            ${e.image ? g`
                    <img
                      src="${e.image}"
                      alt="${h}"
                      loading="lazy"
                      decoding="async"
                    />
                  ` : g`<div
                    style="width: 100%; height: 100%; background: #e5e7eb;"
                  ></div>`}
          </div>
        </div>
        <div class="categories-grid-overlay"></div>
        <div class="categories-grid-title">${h}</div>
      </a>
    `;
  }
  renderBannerItem(e) {
    var w, C, z, S, x;
    const a = this.getLocalizedValue(
      (e == null ? void 0 : e.section_title) ?? (e == null ? void 0 : e.title) ?? ((w = this.config) == null ? void 0 : w.banner_text)
    ) || "LOGO", c = (e == null ? void 0 : e.banner_video_url) || ((C = this.config) == null ? void 0 : C.banner_video_url) || "", n = (e == null ? void 0 : e.image) || ((z = this.config) == null ? void 0 : z.banner_image_url) || "https://skytheme-demo.myshopify.com/cdn/shop/files/preview_images/e932152ebad14476a49d44387417b987.thumbnail.0000000000_1100x.jpg?v=1790236176", u = (e == null ? void 0 : e.banner_theme) || ((S = this.config) == null ? void 0 : S.banner_theme) || "light", h = (e == null ? void 0 : e.flex_width) ?? ((x = this.config) == null ? void 0 : x.banner_flex_width) ?? 1.4, _ = (e == null ? void 0 : e.mobile_flex_width) ?? (e == null ? void 0 : e.flex_width_mobile) ?? 1, b = e ? this.getItemUrl(e) : "#", m = b && b !== "#", k = this.isTruthy(e == null ? void 0 : e.hide_on_mobile), f = !!(c && c.trim() !== ""), v = n.trim() !== "", $ = a.trim() !== "", L = g`
      <div class="categories-grid-item-text-background">
        ${f ? g`
                <video
                  playsinline
                  autoplay
                  loop
                  muted
                  preload="metadata"
                  poster="${n}"
                >
                  <source src="${c}" type="video/mp4" />
                  ${v ? g`<img src="${n}" alt="${a}" />` : g``}
                </video>
              ` : v ? g`<img src="${n}" alt="${a}" />` : g`<div
                  style="width: 100%; height: 100%; background: #f3f4f6;"
                ></div>`}
      </div>
      ${$ ? g`<div class="categories-grid-text">${a}</div>` : v && !f ? g`
                <div class="categories-grid-logo-direct">
                  <img src="${n}" alt="Logo" />
                </div>
              ` : g`<div class="categories-grid-text">LOGO</div>`}
    `;
    return m ? g`
        <a
          class="categories-grid-item categories-grid-item-text text-background-${u} ${k ? "hide-card-mobile" : ""}"
          href="${b}"
          aria-label="${a}"
          style="
            --bannerFlexWidth: ${h};
            --mobileFlexWidth: ${_};
            text-decoration: none;
          "
        >
          ${L}
        </a>
      ` : g`
      <div
        class="categories-grid-item categories-grid-item-text text-background-${u} ${k ? "hide-card-mobile" : ""}"
        style="
          --bannerFlexWidth: ${h};
          --mobileFlexWidth: ${_};
        "
      >
        ${L}
      </div>
    `;
  }
  renderCard(e) {
    return this.isBannerCard(e) ? this.renderBannerItem(e) : this.renderCategoryCard(e);
  }
  render() {
    var I, W, r, l, s, o, i, p, B, j, V, R, q, G, U, X, N, Y, J, K, Q, Z, ee, te, re;
    const e = this.getLocalizedValue(
      ((I = this.config) == null ? void 0 : I.section_title) ?? ((W = this.config) == null ? void 0 : W.title)
    ) || "اكتشف التشكيلات المميزة", a = ((r = this.config) == null ? void 0 : r.show_header) ?? !0, c = this.getLocalizedValue((l = this.config) == null ? void 0 : l.button_text) || "عرض كل المجموعات", n = ((s = this.config) == null ? void 0 : s.button_url) || "", u = (((o = this.config) == null ? void 0 : o.show_button) ?? !0) && !!c, h = ((i = this.config) == null ? void 0 : i.block_radius) ?? 12, _ = ((p = this.config) == null ? void 0 : p.row_height) ?? 160, b = ((B = this.config) == null ? void 0 : B.gap) ?? 12, m = ((j = this.config) == null ? void 0 : j.mobile_columns) ?? 3, k = ((V = this.config) == null ? void 0 : V.always_show_titles) ?? !1, f = this.isTruthy((R = this.config) == null ? void 0 : R.hide_on_desktop), v = this.isTruthy((q = this.config) == null ? void 0 : q.hide_on_mobile), $ = ((G = this.config) == null ? void 0 : G.heading_color) || "#111827", L = ((U = this.config) == null ? void 0 : U.card_title_color) || "#ffffff", w = ((X = this.config) == null ? void 0 : X.button_bg_color) || "#111111", C = ((N = this.config) == null ? void 0 : N.button_text_color) || "#ffffff", z = ((Y = this.config) == null ? void 0 : Y.section_bg_color) || "transparent";
    let S = "100%";
    if (((J = this.config) == null ? void 0 : J.container_width) !== void 0 && ((K = this.config) == null ? void 0 : K.container_width) !== null && ((Q = this.config) == null ? void 0 : Q.container_width) !== "") {
      const d = String(this.config.container_width).trim();
      S = d.endsWith("%") ? d : `${d}%`;
    }
    f ? this.setAttribute("hide-on-desktop", "") : this.removeAttribute("hide-on-desktop"), v ? this.setAttribute("hide-on-mobile", "") : this.removeAttribute("hide-on-mobile");
    let x = !1;
    const y = (Z = this.config) == null ? void 0 : Z.mobile_layout;
    if (typeof y == "string")
      x = y === "slider";
    else if (Array.isArray(y) && y.length > 0) {
      const d = y[0];
      x = (d == null ? void 0 : d.value) === "slider" || (d == null ? void 0 : d.key) === "slider";
    } else typeof y == "object" && y !== null && (x = y.value === "slider" || y.key === "slider");
    ((ee = this.config) == null ? void 0 : ee.mobile_as_slider) !== void 0 && (x = !!this.config.mobile_as_slider);
    const E = (te = this.config) != null && te.items && this.config.items.length > 0 ? this.config.items : ve, A = ((re = this.config) == null ? void 0 : re.desktop_row1_count) ?? 6, M = E.slice(0, A), O = E.slice(A), T = E.filter(
      (d) => !this.isTruthy(d.hide_on_mobile)
    );
    return g`
      <section
        class="categories-section ${k ? "always-titles" : ""} ${f ? "hide-on-desktop" : ""} ${v ? "hide-on-mobile" : ""}"
        style="
          --blockRadius: ${h}px;
          --rowHeight: ${_}px;
          --columnGap: ${b}px;
          --rowGap: ${b + 1}px;
          --mobileCols: ${m};
          --headingColor: ${$};
          --cardTitleColor: ${L};
          --btnBg: ${w};
          --btnColor: ${C};
          --sectionBg: ${z};
          --containerWidth: ${S};
        "
      >
        ${a ? g`
                <div class="section-header-wrap">
                  <div class="section-header-text">
                    <h2 class="section-heading">${e}</h2>
                  </div>
                  ${u ? g`
                          <div class="section-header-button">
                            <a
                              href="${n || "#"}"
                              class="section-button"
                              aria-label="${c}"
                            >
                              <span class="btn-text">${c}</span>
                              <span class="btn-arrow" aria-hidden="true">↗</span>
                            </a>
                          </div>
                        ` : g``}
                </div>
              ` : g``}

        <!-- Desktop View (2 Rows) -->
        <div class="categories-grid-desktop">
          <div class="categories-row">
            ${M.map((d) => this.renderCard(d))}
          </div>
          <div class="categories-row">
            ${O.map((d) => this.renderCard(d))}
          </div>
        </div>

        <!-- Mobile View (Grid by default, or Swiper Slider) -->
        ${x && T.length ? g`<div class="categories-grid-mobile swiper as-slider"><div class="swiper-wrapper">${T.map((d) => g`<div class="swiper-slide" style=${"--mobileFlexWidth:" + (d.mobile_flex_width ?? d.flex_width_mobile ?? 1)}>${this.renderCard(d)}</div>`)}</div><div class="swiper-scrollbar"></div></div>` : g`<div class="categories-grid-mobile">${T.map((d) => this.renderCard(d))}</div>`}
      </section>
    `;
  }
};
P.styles = [F(fe), F(me), F(he), oe`
    @import url("https://fonts.googleapis.com/css2?family=Oi&display=swap");

    :host {
      display: block;
      width: 100%;
      box-sizing: border-box;
      font-family: inherit;
      --topSpacer: 25px;
      --bottomSpacer: 35px;
      --blockRadius: 12px;
      --columnGap: 12px;
      --rowGap: 13px;
      --rowHeight: 160px;
      --btnBg: #111111;
      --btnColor: #ffffff;
      --textColor: 0, 0, 0;
      --headingColor: #111827;
      --cardTitleColor: #ffffff;
      --sectionBg: transparent;
      --containerWidth: 100%;
    }

    @media (min-width: 768px) {
      :host {
        --rowHeight: 145px;
        --topSpacer: 40px;
        --bottomSpacer: 40px;
      }

      :host([hide-on-desktop]),
      .categories-section.hide-on-desktop {
        display: none !important;
      }
    }

    @media (min-width: 1025px) {
      :host {
        --rowHeight: 160px;
      }
    }

    @media (min-width: 1200px) {
      :host {
        --rowHeight: 170px;
        --topSpacer: 50px;
        --bottomSpacer: 50px;
      }
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .categories-section {
      width: var(--containerWidth, 100%);
      max-width: 100%;
      margin: 0 auto;
      padding-top: var(--topSpacer);
      padding-bottom: var(--bottomSpacer);
      padding-left: 1rem;
      padding-right: 1rem;
      background-color: var(--sectionBg, transparent);
    }

    /* Header */
    .section-header-wrap {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      flex-wrap: wrap;
      gap: 16px;
    }

    .section-heading {
      margin: 0;
      font-size: clamp(1.3rem, 2.8vw, 1.85rem);
      font-weight: 800;
      color: var(--headingColor, #111827);
      line-height: 1.25;
      letter-spacing: -0.01em;
    }

    .section-button {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      padding: 12px 24px;
      border-radius: 0;
      border: 1px solid var(--btnBg);
      background-color: var(--btnBg);
      color: var(--btnColor);
      text-decoration: none;
      font-size: 0.82rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      font-weight: 500;
      position: relative;
      overflow: hidden;
      transition:
        background-color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
        color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
        opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    }

    :host([dir="rtl"]) .section-button,
    [dir="rtl"] .section-button {
      letter-spacing: 0.02em;
    }

    .section-button:hover {
      background-color: transparent;
      color: var(--btnBg);
    }

    .btn-arrow {
      display: inline-block;
      transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    }

    [dir="rtl"] .btn-arrow {
      transform: scaleX(-1);
    }

    .section-button:hover .btn-arrow {
      transform: translate(3px, -3px);
    }

    [dir="rtl"] .section-button:hover .btn-arrow {
      transform: scaleX(-1) translate(3px, -3px);
    }

    /* Desktop View */
    .categories-grid-desktop {
      display: flex;
      flex-direction: column;
      gap: var(--rowGap);
      width: 100%;
    }

    .categories-row {
      display: flex;
      gap: var(--columnGap);
      width: 100%;
      align-items: stretch;
    }

    /* Cards */
    .categories-grid-item {
      position: relative;
      overflow: hidden;
      border-radius: var(--blockRadius);
      text-decoration: none;
      display: block;
      cursor: pointer;
      height: var(--rowHeight);
      flex: var(--flexWidth, 1) 1 0%;
      min-width: 90px;
      background-color: #f3f4f6;
      transition:
        transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
        box-shadow 0.3s ease;
    }

    .categories-grid-media-wrapper {
      width: 100%;
      height: 100%;
      position: relative;
      overflow: hidden;
    }

    .categories-grid-media img {
      width: 100%;
      height: 100%;
      position: absolute;
      top: 0;
      left: 0;
      object-fit: cover;
      transition:
        transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
        filter 0.4s ease;
      will-change: transform, filter;
    }

    .categories-grid-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0) 20%,
        rgba(0, 0, 0, 0.65) 100%
      );
      opacity: 0;
      transition: opacity 0.35s ease;
      pointer-events: none;
    }

    .categories-grid-title {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
      color: var(--cardTitleColor, #ffffff);
      font-weight: 700;
      font-size: 1.1rem;
      text-align: center;
      z-index: 2;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.7);
      opacity: 0;
      transform: scale(1.35);
      transition:
        transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
        opacity 0.35s ease;
      pointer-events: none;
      user-select: none;
    }

    /* Desktop Hover */
    @media (hover: hover) and (pointer: fine) {
      .categories-grid-item:hover .categories-grid-media img {
        transform: scale(1.1);
        filter: blur(1.5px);
      }

      .categories-grid-item:hover .categories-grid-overlay {
        opacity: 1;
      }

      .categories-grid-item:hover .categories-grid-title {
        opacity: 1;
        transform: scale(1);
      }
    }

    /* Option to always display titles */
    :host([always-titles]) .categories-grid-overlay,
    .always-titles .categories-grid-overlay {
      opacity: 1;
    }
    :host([always-titles]) .categories-grid-title,
    .always-titles .categories-grid-title {
      opacity: 1;
      transform: scale(1);
    }

    /* Banner / Cutout Text Block */
    .categories-grid-item-text {
      position: relative;
      overflow: hidden;
      border-radius: var(--blockRadius);
      height: var(--rowHeight);
      flex: var(--bannerFlexWidth, 1.4) 1 0%;
      min-width: 140px;
      display: flex;
      align-items: center;
      justify-content: center;
      user-select: none;
      isolation: isolate;
      background: #ffffff;
    }

    .categories-grid-item-text-background {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 1;
    }

    .categories-grid-item-text-background video,
    .categories-grid-item-text-background img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transform: scale(1.02);
    }

    .categories-grid-text {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: "Oi", cursive, serif, sans-serif;
      font-weight: 400;
      font-style: normal;
      font-size: 87px;
      line-height: 150%;
      letter-spacing: 0;
      text-align: center;
      vertical-align: middle;
      text-transform: uppercase;
      user-select: none;
    }

    .text-background-light {
      background: #ffffff;
    }
    .text-background-light .categories-grid-text {
      background: #ffffff;
      color: #000000;
      mix-blend-mode: screen;
    }

    .text-background-dark {
      background: #000000;
    }
    .text-background-dark .categories-grid-text {
      background: #000000;
      color: #ffffff;
      mix-blend-mode: multiply;
    }

    .categories-grid-logo-direct {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }

    .categories-grid-logo-direct img {
      max-width: 80%;
      max-height: 80%;
      object-fit: contain;
    }

    /* Mobile 3-Column Grid View (Image 1) */
    .categories-grid-mobile {
      display: none;
    }

    @media (max-width: 767px) {
      :host([hide-on-mobile]),
      .categories-section.hide-on-mobile {
        display: none !important;
      }

      .categories-grid-item.hide-card-mobile {
        display: none !important;
      }

      .categories-grid-desktop {
        display: none;
      }

      .categories-grid-mobile {
        display: grid;
        grid-template-columns: repeat(var(--mobileCols, 3), 1fr);
        gap: 10px;
        width: 100%;
      }

      .categories-grid-mobile .categories-grid-item {
        height: auto;
        min-height: 150px;
        flex: none;
        grid-column: span var(--mobileFlexWidth, 1);
      }

      .categories-grid-mobile .categories-grid-overlay {
        opacity: 1;
        background: linear-gradient(
          180deg,
          rgba(0, 0, 0, 0) 35%,
          rgba(0, 0, 0, 0.78) 100%
        );
      }

      .categories-grid-mobile .categories-grid-title {
        opacity: 1;
        transform: none;
        align-items: flex-end;
        padding-bottom: 10px;
        padding-left: 6px;
        padding-right: 6px;
        font-size: 0.95rem;
        font-weight: 700;
        line-height: 1.25;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.85);
      }

      .categories-grid-mobile .categories-grid-item.categories-grid-item-text {
        height: auto;
        aspect-ratio: 3 / 4;
        min-height: 130px;
        flex: none;
      }

      .categories-grid-mobile
        .categories-grid-item.categories-grid-item-text
        .categories-grid-text {
        font-size: clamp(1.8rem, 8vw, 87px);
        line-height: 150%;
      }

      .categories-grid-mobile.as-slider{display:block;overflow:hidden}
      .as-slider .swiper-slide{width:calc(135px * var(--mobileFlexWidth,1));height:auto}
      .as-slider .swiper-slide .categories-grid-item{min-height:135px;height:100%;aspect-ratio:auto}
      .as-slider .swiper-scrollbar{position:relative;width:90px;inset:auto;margin:10px auto 0;--swiper-scrollbar-size:3px;--swiper-scrollbar-drag-bg-color:#111827}
    }
  `];
let H = P;
xe([
  ae({ type: Object })
], H.prototype, "config");
typeof H < "u" && H.registerSallaComponent("salla-categories-grid");
export {
  H as default
};
