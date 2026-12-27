import { unsafeCSS as j, css as K, nothing as M, html as C } from "lit";
import { state as Q } from "lit/decorators.js";
import { keyed as tt } from "lit/directives/keyed.js";
import { m as x, a as Z, s as F, h as et, b as O, i as at, j as _, f as it, g as st, S as nt, A as ot } from "./a11y-J3FE-zfU.js";
import { S as rt } from "./selection-SRh7onAf.js";
import { m as lt, a as pt, i as U, b as H, g as N, e as V, c as ct, d as X, f as I } from "./section-KgKwmxL9.js";
const Y = '<svg class="swiper-navigation-icon" width="11" height="20" viewBox="0 0.28 11 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"/></svg>', dt = ({ swiper: t, extendParams: s, on: n, emit: r }) => {
  s({
    navigation: {
      nextEl: null,
      prevEl: null,
      addIcons: !0,
      hideOnClick: !1,
      disabledClass: "swiper-button-disabled",
      hiddenClass: "swiper-button-hidden",
      lockClass: "swiper-button-lock",
      navigationDisabledClass: "swiper-navigation-disabled"
    }
  }), t.navigation = {
    nextEl: null,
    prevEl: null,
    arrowSvg: Y
  };
  function l() {
    return t.params.navigation;
  }
  function d(p) {
    let c;
    return p && typeof p == "string" && t.isElement && (c = t.el.querySelector(p) || t.hostEl.querySelector(p), c) ? c : (p && (typeof p == "string" && (c = [...document.querySelectorAll(p)]), t.params.uniqueNavElements && typeof p == "string" && c && c.length > 1 && t.el.querySelectorAll(p).length === 1 ? c = t.el.querySelector(p) : c && c.length === 1 && (c = c[0])), p && !c ? p : c);
  }
  function g(p, c) {
    const $ = l();
    x(p).forEach((e) => {
      e && (e.classList[c ? "add" : "remove"](...$.disabledClass.split(" ")), e.tagName === "BUTTON" && (e.disabled = c), t.params.watchOverflow && t.enabled && e.classList[t.isLocked ? "add" : "remove"]($.lockClass));
    });
  }
  function f() {
    const { nextEl: p, prevEl: c } = t.navigation;
    if (t.params.loop) {
      g(c, !1), g(p, !1);
      return;
    }
    g(c, t.isBeginning && !t.params.rewind), g(p, t.isEnd && !t.params.rewind);
  }
  function h(p) {
    p.preventDefault(), !(t.isBeginning && !t.params.loop && !t.params.rewind) && (t.slidePrev(), r("navigationPrev"));
  }
  function k(p) {
    p.preventDefault(), !(t.isEnd && !t.params.loop && !t.params.rewind) && (t.slideNext(), r("navigationNext"));
  }
  function z() {
    t.params.navigation = Z(t, t.originalParams.navigation, t.params.navigation, {
      nextEl: "swiper-button-next",
      prevEl: "swiper-button-prev"
    });
    const p = l();
    if (!(p.nextEl || p.prevEl))
      return;
    const c = d(p.nextEl), $ = d(p.prevEl);
    Object.assign(t.navigation, {
      nextEl: c,
      prevEl: $
    });
    const A = x(c), e = x($), a = (o, i) => {
      if (o) {
        if (p.addIcons && o.matches(".swiper-button-next,.swiper-button-prev") && !o.querySelector("svg")) {
          const u = document.createElement("div");
          F(u, Y);
          const w = u.querySelector("svg");
          w && o.appendChild(w), u.remove();
        }
        o.addEventListener("click", i === "next" ? k : h);
      }
      !t.enabled && o && o.classList.add(...p.lockClass.split(" "));
    };
    A.forEach((o) => a(o, "next")), e.forEach((o) => a(o, "prev"));
  }
  function v() {
    const p = l(), { nextEl: c, prevEl: $ } = t.navigation, A = x(c), e = x($), a = (o, i) => {
      o.removeEventListener("click", i === "next" ? k : h), o.classList.remove(...p.disabledClass.split(" "));
    };
    A.forEach((o) => a(o, "next")), e.forEach((o) => a(o, "prev"));
  }
  n("init", () => {
    l().enabled === !1 ? q() : (z(), f());
  }), n("toEdge fromEdge lock unlock", () => {
    f();
  }), n("destroy", () => {
    v();
  }), n("enable disable", () => {
    const p = l(), { nextEl: c, prevEl: $ } = t.navigation, A = x(c), e = x($);
    if (t.enabled) {
      f();
      return;
    }
    [...A, ...e].filter((a) => !!a).forEach((a) => a.classList.add(p.lockClass));
  }), n("click", (p, c) => {
    const $ = l(), { nextEl: A, prevEl: e } = t.navigation, a = x(A), o = x(e), i = c.target;
    let u = o.includes(i) || a.includes(i);
    if (t.isElement && !u) {
      const w = c.composedPath ? c.composedPath() : [];
      w.length && (u = w.find((L) => a.includes(L) || o.includes(L)));
    }
    if ($.hideOnClick && !u) {
      if (t.pagination && t.params.pagination && t.params.pagination.clickable && (t.pagination.el === i || t.pagination.el.contains(i)))
        return;
      let w;
      a.length ? w = a[0].classList.contains($.hiddenClass) : o.length && (w = o[0].classList.contains($.hiddenClass)), r(w === !0 ? "navigationShow" : "navigationHide"), [...a, ...o].filter((L) => !!L).forEach((L) => L.classList.toggle($.hiddenClass));
    }
  });
  const P = () => {
    const p = l();
    t.el.classList.remove(...p.navigationDisabledClass.split(" ")), z(), f();
  }, q = () => {
    const p = l();
    t.el.classList.add(...p.navigationDisabledClass.split(" ")), v();
  };
  Object.assign(t.navigation, {
    enable: P,
    disable: q,
    update: f,
    init: z,
    destroy: v
  });
}, gt = (t) => {
  var s;
  return !!t.virtual && !!((s = t.params.virtual) != null && s.enabled);
}, ut = (t) => {
  var s;
  return !!((s = t.params.freeMode) != null && s.enabled);
}, W = (t) => {
  var n;
  if (gt(t))
    return t.virtual.slides.length;
  const s = (n = t.params.grid) == null ? void 0 : n.rows;
  return t.grid && s && s > 1 ? t.slides.length / Math.ceil(s) : t.slides.length;
}, ft = ({ swiper: t, extendParams: s, on: n, emit: r }) => {
  const l = "swiper-pagination";
  s({
    pagination: {
      el: null,
      bulletElement: "span",
      clickable: !1,
      hideOnClick: !1,
      renderBullet: null,
      renderProgressbar: null,
      renderFraction: null,
      renderCustom: null,
      progressbarOpposite: !1,
      type: "bullets",
      // 'bullets' or 'progressbar' or 'fraction' or 'custom'
      dynamicBullets: !1,
      dynamicMainBullets: 1,
      formatFractionCurrent: (e) => e,
      formatFractionTotal: (e) => e,
      bulletClass: `${l}-bullet`,
      bulletActiveClass: `${l}-bullet-active`,
      modifierClass: `${l}-`,
      currentClass: `${l}-current`,
      totalClass: `${l}-total`,
      hiddenClass: `${l}-hidden`,
      progressbarFillClass: `${l}-progressbar-fill`,
      progressbarOppositeClass: `${l}-progressbar-opposite`,
      clickableClass: `${l}-clickable`,
      lockClass: `${l}-lock`,
      horizontalClass: `${l}-horizontal`,
      verticalClass: `${l}-vertical`,
      paginationDisabledClass: `${l}-disabled`
    }
  }), t.pagination = {
    el: null,
    bullets: []
  };
  let d, g = 0;
  function f() {
    return t.params.pagination;
  }
  function h() {
    return !f().el || !t.pagination.el || Array.isArray(t.pagination.el) && t.pagination.el.length === 0;
  }
  function k(e, a) {
    const { bulletActiveClass: o } = f();
    if (!e)
      return;
    let i = e[`${a === "prev" ? "previous" : "next"}ElementSibling`];
    i && (i.classList.add(`${o}-${a}`), i = i[`${a === "prev" ? "previous" : "next"}ElementSibling`], i && i.classList.add(`${o}-${a}-${a}`));
  }
  function z(e, a, o) {
    if (e = e % o, a = a % o, a === e + 1)
      return "next";
    if (a === e - 1)
      return "previous";
  }
  function v(e) {
    const o = e.target.closest(O(f().bulletClass));
    if (!o)
      return;
    e.preventDefault();
    const i = (_(o) ?? 0) * (t.params.slidesPerGroup ?? 1);
    if (t.params.loop) {
      if (t.realIndex === i)
        return;
      const u = z(t.realIndex, i, t.slides.length);
      u === "next" ? t.slideNext() : u === "previous" ? t.slidePrev() : t.slideToLoop(i);
    } else
      t.slideTo(i);
  }
  function P() {
    const e = t.rtl, a = f();
    if (h())
      return;
    const o = x(t.pagination.el);
    let i, u;
    const w = W(t), L = t.params.loop ? Math.ceil(w / (t.params.slidesPerGroup ?? 1)) : t.snapGrid.length;
    if (t.params.loop ? (u = t.previousRealIndex || 0, i = (t.params.slidesPerGroup ?? 1) > 1 ? Math.floor(t.realIndex / (t.params.slidesPerGroup ?? 1)) : t.realIndex) : typeof t.snapIndex < "u" ? (i = t.snapIndex, u = t.previousSnapIndex) : (u = t.previousIndex || 0, i = t.activeIndex || 0), a.type === "bullets" && t.pagination.bullets && t.pagination.bullets.length > 0) {
      const m = t.pagination.bullets;
      let B = 0, E = 0, T = 0;
      if (a.dynamicBullets) {
        d = at(m[0], t.isHorizontal() ? "width" : "height");
        const y = t.isHorizontal() ? "width" : "height";
        o.forEach((b) => {
          b.style[y] = `${(d ?? 0) * (a.dynamicMainBullets + 4)}px`;
        }), a.dynamicMainBullets > 1 && u !== void 0 && (g += i - (u || 0), g > a.dynamicMainBullets - 1 ? g = a.dynamicMainBullets - 1 : g < 0 && (g = 0)), B = Math.max(i - g, 0), E = B + (Math.min(m.length, a.dynamicMainBullets) - 1), T = (E + B) / 2;
      }
      if (m.forEach((y) => {
        const b = [
          "",
          "-next",
          "-next-next",
          "-prev",
          "-prev-prev",
          "-main"
        ].map((S) => `${a.bulletActiveClass}${S}`).flatMap((S) => typeof S == "string" && S.includes(" ") ? S.split(" ") : [S]);
        y.classList.remove(...b);
      }), o.length > 1)
        m.forEach((y) => {
          const b = _(y);
          b === i ? y.classList.add(...a.bulletActiveClass.split(" ")) : t.isElement && y.setAttribute("part", "bullet"), a.dynamicBullets && b !== void 0 && (b >= B && b <= E && y.classList.add(...`${a.bulletActiveClass}-main`.split(" ")), b === B && k(y, "prev"), b === E && k(y, "next"));
        });
      else {
        const y = m[i];
        if (y && y.classList.add(...a.bulletActiveClass.split(" ")), t.isElement && m.forEach((b, S) => {
          b.setAttribute("part", S === i ? "bullet-active" : "bullet");
        }), a.dynamicBullets) {
          const b = m[B], S = m[E];
          for (let D = B; D <= E; D += 1)
            m[D] && m[D].classList.add(...`${a.bulletActiveClass}-main`.split(" "));
          k(b, "prev"), k(S, "next");
        }
      }
      if (a.dynamicBullets) {
        const y = Math.min(m.length, a.dynamicMainBullets + 4), b = ((d ?? 0) * y - (d ?? 0)) / 2 - T * (d ?? 0), S = e ? "right" : "left", D = t.isHorizontal() ? S : "top";
        m.forEach((J) => {
          J.style[D] = `${b}px`;
        });
      }
    }
    o.forEach((m, B) => {
      if (a.type === "fraction" && (m.querySelectorAll(O(a.currentClass)).forEach((E) => {
        E.textContent = String(a.formatFractionCurrent(i + 1));
      }), m.querySelectorAll(O(a.totalClass)).forEach((E) => {
        E.textContent = String(a.formatFractionTotal(L));
      })), a.type === "progressbar") {
        let E;
        a.progressbarOpposite ? E = t.isHorizontal() ? "vertical" : "horizontal" : E = t.isHorizontal() ? "horizontal" : "vertical";
        const T = (i + 1) / L;
        let y = 1, b = 1;
        E === "horizontal" ? y = T : b = T, m.querySelectorAll(O(a.progressbarFillClass)).forEach((S) => {
          S.style.transform = `translate3d(0,0,0) scaleX(${y}) scaleY(${b})`, S.style.transitionDuration = `${t.params.speed}ms`;
        });
      }
      a.type === "custom" && a.renderCustom ? (F(m, a.renderCustom(t, i + 1, L)), B === 0 && r("paginationRender", m)) : (B === 0 && r("paginationRender", m), r("paginationUpdate", m)), t.params.watchOverflow && t.enabled && m.classList[t.isLocked ? "add" : "remove"](a.lockClass);
    });
  }
  function q() {
    const e = f();
    if (h())
      return;
    const a = W(t), o = x(t.pagination.el);
    let i = "";
    if (e.type === "bullets") {
      let u = t.params.loop ? Math.ceil(a / (t.params.slidesPerGroup ?? 1)) : t.snapGrid.length;
      t.params.freeMode && ut(t) && u > a && (u = a);
      for (let w = 0; w < u; w += 1)
        e.renderBullet ? i += e.renderBullet.call(t, w, e.bulletClass) : i += `<${e.bulletElement} ${t.isElement ? 'part="bullet"' : ""} class="${e.bulletClass}"></${e.bulletElement}>`;
    }
    e.type === "fraction" && (e.renderFraction ? i = e.renderFraction.call(t, e.currentClass, e.totalClass) : i = `<span class="${e.currentClass}"></span> / <span class="${e.totalClass}"></span>`), e.type === "progressbar" && (e.renderProgressbar ? i = e.renderProgressbar.call(t, e.progressbarFillClass) : i = `<span class="${e.progressbarFillClass}"></span>`), t.pagination.bullets = [], o.forEach((u) => {
      e.type !== "custom" && F(u, i || ""), e.type === "bullets" && t.pagination.bullets.push(...Array.from(u.querySelectorAll(O(e.bulletClass))));
    }), e.type !== "custom" && r("paginationRender", o[0]);
  }
  function p() {
    t.params.pagination = Z(t, t.originalParams.pagination, t.params.pagination, { el: "swiper-pagination" });
    const e = f();
    if (!e.el)
      return;
    let a;
    if (typeof e.el == "string" && t.isElement && (a = t.el.querySelector(e.el)), !a && typeof e.el == "string" && (a = [...document.querySelectorAll(e.el)]), a || (a = e.el), !a || Array.isArray(a) && a.length === 0)
      return;
    if (t.params.uniqueNavElements && typeof e.el == "string" && Array.isArray(a) && a.length > 1 && (a = [...t.el.querySelectorAll(e.el)], a.length > 1)) {
      const i = a.find((u) => et(u, ".swiper")[0] === t.el);
      i && (a = i);
    }
    Array.isArray(a) && a.length === 1 && (a = a[0]), Object.assign(t.pagination, {
      el: a
    }), x(a).forEach((i) => {
      e.type === "bullets" && e.clickable && i.classList.add(...(e.clickableClass || "").split(" ")), i.classList.add(e.modifierClass + e.type), i.classList.add(t.isHorizontal() ? e.horizontalClass : e.verticalClass), e.type === "bullets" && e.dynamicBullets && (i.classList.add(`${e.modifierClass}${e.type}-dynamic`), g = 0, e.dynamicMainBullets < 1 && (e.dynamicMainBullets = 1)), e.type === "progressbar" && e.progressbarOpposite && i.classList.add(e.progressbarOppositeClass), e.clickable && i.addEventListener("click", v), t.enabled || i.classList.add(e.lockClass);
    });
  }
  function c() {
    const e = f();
    if (h())
      return;
    const a = t.pagination.el;
    a && x(a).forEach((i) => {
      i.classList.remove(e.hiddenClass), i.classList.remove(e.modifierClass + e.type), i.classList.remove(t.isHorizontal() ? e.horizontalClass : e.verticalClass), e.clickable && (i.classList.remove(...(e.clickableClass || "").split(" ")), i.removeEventListener("click", v));
    }), t.pagination.bullets && t.pagination.bullets.forEach((o) => o.classList.remove(...e.bulletActiveClass.split(" ")));
  }
  n("changeDirection", () => {
    if (!t.pagination || !t.pagination.el)
      return;
    const e = f();
    x(t.pagination.el).forEach((o) => {
      o.classList.remove(e.horizontalClass, e.verticalClass), o.classList.add(t.isHorizontal() ? e.horizontalClass : e.verticalClass);
    });
  }), n("init", () => {
    f().enabled === !1 ? A() : (p(), q(), P());
  }), n("activeIndexChange", () => {
    typeof t.snapIndex > "u" && P();
  }), n("snapIndexChange", () => {
    P();
  }), n("snapGridLengthChange", () => {
    q(), P();
  }), n("destroy", () => {
    c();
  }), n("enable disable", () => {
    const { el: e } = t.pagination;
    if (e) {
      const a = f();
      x(e).forEach((i) => i.classList[t.enabled ? "remove" : "add"](a.lockClass));
    }
  }), n("lock unlock", () => {
    P();
  }), n("click", (e, a) => {
    const o = a.target, i = x(t.pagination.el), u = f();
    if (u.el && u.hideOnClick && i && i.length > 0 && !o.classList.contains(u.bulletClass)) {
      if (t.navigation && (t.navigation.nextEl && o === t.navigation.nextEl || t.navigation.prevEl && o === t.navigation.prevEl))
        return;
      const w = i[0].classList.contains(u.hiddenClass);
      r(w === !0 ? "paginationShow" : "paginationHide"), i.forEach((L) => L.classList.toggle(u.hiddenClass));
    }
  });
  const $ = () => {
    const e = f();
    t.el.classList.remove(e.paginationDisabledClass);
    const { el: a } = t.pagination;
    a && x(a).forEach((i) => i.classList.remove(e.paginationDisabledClass)), p(), q(), P();
  }, A = () => {
    const e = f();
    t.el.classList.add(e.paginationDisabledClass);
    const { el: a } = t.pagination;
    a && x(a).forEach((i) => i.classList.add(e.paginationDisabledClass)), c();
  };
  Object.assign(t.pagination, {
    enable: $,
    disable: A,
    render: q,
    update: P,
    init: p,
    destroy: c
  });
}, mt = ".swiper-pagination{position:absolute;text-align:center;transition:.3s opacity;transform:translateZ(0);z-index:10}.swiper-pagination.swiper-pagination-hidden{opacity:0}.swiper-pagination-disabled>.swiper-pagination,.swiper-pagination.swiper-pagination-disabled{display:none!important}.swiper-pagination-fraction,.swiper-pagination-custom,.swiper-horizontal>.swiper-pagination-bullets,.swiper-pagination-bullets.swiper-pagination-horizontal{bottom:var(--swiper-pagination-bottom, 8px);top:var(--swiper-pagination-top, auto);left:0;width:100%}.swiper-pagination-bullets-dynamic{overflow:hidden;font-size:0}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet{transform:scale(.33);position:relative}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active,.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active-main{transform:scale(1)}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active-prev{transform:scale(.66)}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active-prev-prev{transform:scale(.33)}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active-next{transform:scale(.66)}.swiper-pagination-bullets-dynamic .swiper-pagination-bullet-active-next-next{transform:scale(.33)}.swiper-pagination-bullet{width:var(--swiper-pagination-bullet-width, var(--swiper-pagination-bullet-size, 8px));height:var(--swiper-pagination-bullet-height, var(--swiper-pagination-bullet-size, 8px));display:inline-block;border-radius:var(--swiper-pagination-bullet-border-radius, 50%);background:var(--swiper-pagination-bullet-inactive-color, #000);opacity:var(--swiper-pagination-bullet-inactive-opacity, .2)}button.swiper-pagination-bullet{border:none;margin:0;padding:0;box-shadow:none;-webkit-appearance:none;-moz-appearance:none;appearance:none}.swiper-pagination-clickable .swiper-pagination-bullet{cursor:pointer}.swiper-pagination-bullet:only-child{display:none!important}.swiper-pagination-bullet-active{opacity:var(--swiper-pagination-bullet-opacity, 1);background:var(--swiper-pagination-color, var(--swiper-theme-color))}.swiper-vertical>.swiper-pagination-bullets,.swiper-pagination-vertical.swiper-pagination-bullets{right:var(--swiper-pagination-right, 8px);left:var(--swiper-pagination-left, auto);top:50%;transform:translate3d(0,-50%,0)}.swiper-vertical>.swiper-pagination-bullets .swiper-pagination-bullet,.swiper-pagination-vertical.swiper-pagination-bullets .swiper-pagination-bullet{margin:var(--swiper-pagination-bullet-vertical-gap, 6px) 0;display:block}.swiper-vertical>.swiper-pagination-bullets.swiper-pagination-bullets-dynamic,.swiper-pagination-vertical.swiper-pagination-bullets.swiper-pagination-bullets-dynamic{top:50%;transform:translateY(-50%);width:8px}.swiper-vertical>.swiper-pagination-bullets.swiper-pagination-bullets-dynamic .swiper-pagination-bullet,.swiper-pagination-vertical.swiper-pagination-bullets.swiper-pagination-bullets-dynamic .swiper-pagination-bullet{display:inline-block;transition:.2s transform,.2s top}.swiper-horizontal>.swiper-pagination-bullets .swiper-pagination-bullet,.swiper-pagination-horizontal.swiper-pagination-bullets .swiper-pagination-bullet{margin:0 var(--swiper-pagination-bullet-horizontal-gap, 4px)}.swiper-horizontal>.swiper-pagination-bullets.swiper-pagination-bullets-dynamic,.swiper-pagination-horizontal.swiper-pagination-bullets.swiper-pagination-bullets-dynamic{left:50%;transform:translate(-50%);white-space:nowrap}.swiper-horizontal>.swiper-pagination-bullets.swiper-pagination-bullets-dynamic .swiper-pagination-bullet,.swiper-pagination-horizontal.swiper-pagination-bullets.swiper-pagination-bullets-dynamic .swiper-pagination-bullet{transition:.2s transform,.2s left}.swiper-horizontal.swiper-rtl>.swiper-pagination-bullets-dynamic .swiper-pagination-bullet{transition:.2s transform,.2s right}.swiper-pagination-fraction{color:var(--swiper-pagination-fraction-color, inherit)}.swiper-pagination-progressbar{background:var(--swiper-pagination-progressbar-bg-color, rgba(0, 0, 0, .25));position:absolute}.swiper-pagination-progressbar .swiper-pagination-progressbar-fill{background:var(--swiper-pagination-color, var(--swiper-theme-color));position:absolute;left:0;top:0;width:100%;height:100%;transform:scale(0);transform-origin:left top}.swiper-rtl .swiper-pagination-progressbar .swiper-pagination-progressbar-fill{transform-origin:right top}.swiper-horizontal>.swiper-pagination-progressbar,.swiper-pagination-progressbar.swiper-pagination-horizontal,.swiper-vertical>.swiper-pagination-progressbar.swiper-pagination-progressbar-opposite,.swiper-pagination-progressbar.swiper-pagination-vertical.swiper-pagination-progressbar-opposite{width:100%;height:var(--swiper-pagination-progressbar-size, 4px);left:0;top:0}.swiper-vertical>.swiper-pagination-progressbar,.swiper-pagination-progressbar.swiper-pagination-vertical,.swiper-horizontal>.swiper-pagination-progressbar.swiper-pagination-progressbar-opposite,.swiper-pagination-progressbar.swiper-pagination-horizontal.swiper-pagination-progressbar-opposite{width:var(--swiper-pagination-progressbar-size, 4px);height:100%;left:0;top:0}.swiper-pagination-lock{display:none}", ht = {
  heading: "دفتر الحركة",
  intro: "لقطات من الإطلالة، وتفاصيل تستحق التوقف.",
  layout: "featured",
  muted: !0,
  products: !0,
  desktop: 2,
  gap: 16,
  arrows: !0,
  pagination: !0,
  items: [
    {
      title: "الإطلالة أثناء الحركة",
      note: "شاهدي الفيلم القصير.",
      poster: "https://skytheme-demo.myshopify.com/cdn/shop/files/preview_images/e932152ebad14476a49d44387417b987.thumbnail.0000000000_1100x.jpg?v=1790236176",
      clip: "https://skytheme-demo.myshopify.com/cdn/shop/videos/c/vp/e932152ebad14476a49d44387417b987/e932152ebad14476a49d44387417b987.HD-1080p-4.8Mbps-95403904.mp4?v=0"
    },
    {
      title: "في ضوء النهار",
      note: "لقطة ثابتة في الضوء الطبيعي.",
      poster: "https://cdn.files.salla.network/other/720424048/06df141e-4b1f-4404-b67d-55030a6b6072-thumbnail.webp"
    },
    {
      title: "بين الخطوات",
      note: "لقطة قريبة من الحافة والحذاء.",
      poster: "https://cdn.files.salla.network/other/720424048/a4988ba7-0985-4bd2-bffd-54332227707d-thumbnail.webp"
    }
  ],
  surface: "#f7f5f1",
  ink: "#20201e",
  ...lt
}, bt = {
  "دفتر الحركة": "Motion studies",
  "لقطات من الإطلالة، وتفاصيل تستحق التوقف.": "A moving portrait and stills from the wardrobe.",
  "الإطلالة أثناء الحركة": "The moving silhouette",
  "شاهدي الفيلم القصير.": "Watch the short fashion film.",
  "في ضوء النهار": "In daylight",
  "لقطة ثابتة في الضوء الطبيعي.": "A still in natural light.",
  "بين الخطوات": "Between steps",
  "لقطة قريبة من الحافة والحذاء.": "A closer view of hems and footwear."
};
var vt = Object.defineProperty, yt = (t, s, n, r) => {
  for (var l = void 0, d = t.length - 1, g; d >= 0; d--)
    (g = t[d]) && (l = g(s, n, l) || l);
  return l && vt(s, n, l), l;
};
const G = class G extends rt {
  constructor() {
    super(...arguments), this.defaults = ht, this.translations = bt, this.playing = -1, this.signature = "";
  }
  stop() {
    var s;
    (s = this.shadowRoot) == null || s.querySelectorAll("video").forEach((n) => n.pause()), this.playing = -1;
  }
  destroy() {
    var s;
    (s = this.swiper) == null || s.destroy(!0, !0), this.swiper = void 0, this.signature = "";
  }
  disconnectedCallback() {
    var s;
    (s = this.switchTl) == null || s.kill(), this.switchTl = void 0, this.stop(), this.destroy(), super.disconnectedCallback();
  }
  willUpdate(s) {
    super.willUpdate(s), s.has("config") && this.stop();
  }
  choose(s) {
    var z;
    if (s === this.active) return;
    if (!this.motion.enabled || U()) {
      super.choose(s);
      return;
    }
    (z = this.switchTl) == null || z.kill();
    const n = this.renderRoot.querySelector(".feature .frame"), r = (n == null ? void 0 : n.querySelector("img, video")) ?? null, l = this.renderRoot.querySelector(".feature .story-meta"), d = H(this.motion), g = this.motion.style === "architectural" ? "expo.inOut" : "power3.inOut", f = () => {
      super.choose(s), this.updateComplete.then(() => {
        if (!this.isConnected) return;
        const v = this.renderRoot.querySelector(".feature .frame"), P = (v == null ? void 0 : v.querySelector("img")) ?? null, q = v == null ? void 0 : v.querySelector("button"), p = this.renderRoot.querySelector(".feature .story-meta"), c = N.timeline();
        this.switchTl = c, v && X(c, v, P, this.motion, 0), q && c.fromTo(
          q,
          { opacity: 0, scale: 0.88 },
          {
            opacity: 1,
            scale: 1,
            duration: d.textDuration * 0.7,
            ease: d.ease,
            clearProps: "opacity,transform"
          },
          0.16
        ), p && c.fromTo(
          p,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: d.textDuration * 0.7,
            ease: d.ease,
            clearProps: "opacity,transform"
          },
          0.1
        );
      });
    };
    if (!n) {
      f();
      return;
    }
    const h = N.timeline({ onComplete: f });
    this.switchTl = h;
    const k = this.motion.imageReveal === "iris" ? "inset(14% 12% 14% 12%)" : this.motion.imageReveal === "none" ? void 0 : "inset(0% 0% 100% 0%)";
    k && h.fromTo(
      n,
      { clipPath: "inset(0% 0% 0% 0%)" },
      {
        clipPath: k,
        duration: d.revealDuration * 0.52,
        ease: g
      },
      0
    ), r && h.to(
      r,
      {
        scale: 1.06,
        opacity: this.motion.imageReveal === "none" ? 0 : 0.85,
        duration: d.revealDuration * 0.52,
        ease: g
      },
      0
    ), l && h.to(
      l,
      {
        opacity: 0,
        y: -8,
        duration: d.textDuration * 0.45,
        ease: d.ease
      },
      0
    );
  }
  updateProgress(s) {
    const n = this.renderRoot.querySelector(".progress-fill");
    if (!n) return;
    const r = Math.max(0.15, Math.min(1, s));
    n.style.transform = `scaleX(${r})`;
  }
  updated() {
    var g;
    super.updated();
    const s = this.renderRoot.querySelector(".swiper");
    if (!s || !this.isConnected) {
      this.destroy();
      return;
    }
    const n = this.settings, r = V(n.desktop, 1, 4, 2), l = V(n.gap, 0, 48, 16), d = JSON.stringify([
      r,
      l,
      n.arrows,
      n.pagination,
      this.rows,
      this.ar
    ]);
    if (d !== this.signature || s !== ((g = this.swiper) == null ? void 0 : g.el)) {
      this.destroy(), this.signature = d;
      const f = this.renderRoot;
      this.swiper = new nt(s, {
        modules: [dt, ft, ot],
        direction: "horizontal",
        slidesPerView: 1,
        spaceBetween: l,
        watchOverflow: !0,
        speed: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420,
        breakpoints: {
          768: { slidesPerView: Math.min(2, r) },
          1025: { slidesPerView: r }
        },
        navigation: this.on(n.arrows) ? {
          prevEl: f.querySelector(".prev"),
          nextEl: f.querySelector(".next")
        } : !1,
        pagination: this.on(n.pagination) ? {
          el: f.querySelector(".swiper-pagination"),
          clickable: !0
        } : !1,
        a11y: {
          enabled: !0,
          prevSlideMessage: this.ar ? "المشهد السابق" : "Previous story",
          nextSlideMessage: this.ar ? "المشهد التالي" : "Next story",
          paginationBulletMessage: this.ar ? "المشهد {{index}}" : "Story {{index}}"
        },
        on: {
          slideChange: () => {
            this.stop();
          },
          slideChangeTransitionStart: (h) => {
            if (!this.motion.enabled) return;
            const k = h.slides[h.activeIndex], z = k == null ? void 0 : k.querySelector(".story-meta");
            if (z) {
              const v = H(this.motion);
              N.fromTo(
                z,
                { opacity: 0, y: 14 },
                {
                  opacity: 1,
                  y: 0,
                  duration: v.textDuration * 0.8,
                  ease: v.ease,
                  clearProps: "opacity,transform"
                }
              );
            }
          },
          progress: (h, k) => {
            this.updateProgress(k);
          }
        }
      });
    }
    this.swiper.changeLanguageDirection(this.direction), this.swiper.update(), this.updateProgress(
      this.rows.length > 1 ? this.swiper.progress || 1 / this.rows.length : 1
    );
  }
  setupMotion(s, n) {
    const r = H(n), l = s.querySelector("h2"), d = l ? Array.from(l.querySelectorAll(".ed-line-inner")) : [], g = Array.from(s.querySelectorAll(".frame")), f = Array.from(
      s.querySelectorAll(".index button, .story-meta")
    ), h = ct();
    d.length && h.from(
      d,
      {
        yPercent: 112,
        duration: r.textDuration,
        stagger: r.stagger,
        ease: r.ease,
        clearProps: "transform"
      },
      0
    ), g[0] && X(
      h,
      g[0],
      g[0].querySelector("img"),
      n,
      0.08
    ), f.length && h.from(
      f,
      {
        opacity: 0,
        y: r.offsetY * 0.5,
        duration: r.textDuration * 0.85,
        stagger: r.stagger,
        ease: r.ease,
        clearProps: "opacity,transform"
      },
      0.24
    );
  }
  async play(s) {
    this.stop(), this.playing = s, await this.updateComplete;
    const n = this.renderRoot.querySelector("video");
    if (n && this.motion.enabled && !U()) {
      const r = H(this.motion);
      N.fromTo(
        n,
        { opacity: 0.35, scale: 1.04 },
        {
          opacity: 1,
          scale: 1,
          duration: r.textDuration * 0.85,
          ease: r.ease,
          clearProps: "opacity,transform"
        }
      );
    }
    try {
      await (n == null ? void 0 : n.play());
    } catch {
    }
  }
  story(s, n) {
    const r = I(s.clip), l = this.ar;
    return C`<article class="story">
      <div class="frame">
        ${this.playing === n && r ? tt(
      r,
      C`<video
                controls
                playsinline
                preload="metadata"
                .muted=${this.on(this.settings.muted)}
                src=${r}
                poster=${I(s.poster)}
                aria-label=${this.text(s.title)}
              >
                ${I(s.captions) ? C`<track
                      kind="captions"
                      src=${I(s.captions)}
                      srclang=${l ? "ar" : "en"}
                      default
                    />` : M}
              </video>`
    ) : C`${this.photo(s.poster, s.title)}${r ? C`<button
                  aria-label=${(l ? "تشغيل " : "Play ") + this.text(s.title)}
                  @click=${() => this.play(n)}
                >
                  <span aria-hidden="true" class="play">▶</span>
                  <span class="play-label"
                    >${l ? "تشغيل الفيلم" : "Watch film"}</span
                  >
                </button>` : M}`}
      </div>
      <div class="story-meta">
        <span class="eyebrow"
          >${l ? `مشهد ${String(n + 1).padStart(2, "0")}` : `Scene ${String(n + 1).padStart(2, "0")}`}</span
        >
        <h3>${this.text(s.title)}</h3>
        <p>${this.text(s.note)}</p>
        ${this.on(this.settings.products) ? this.catalog(s.product, "selected", 1, n) : M}
      </div>
    </article>`;
  }
  body() {
    const s = this.rows, n = this.settings, r = this.ar, l = C`<div
      class="top-bar"
      style=${`--card-surface:${String(n.surface || "#f7f5f1")}`}
    >
      <header>
        <span class="eyebrow"
          >${r ? "05 — في الحركة" : "05 — In Motion"}</span
        >
        ${n.heading ? C`<h2>${this.editorialLines(this.text(n.heading))}</h2>` : M}
        ${n.intro ? C`<p>${this.text(n.intro)}</p>` : M}
      </header>
      ${s.length ? C`<div class="reel-counter">
            ${r ? "الفيلم" : "REEL"}
            ${String(this.active + 1).padStart(2, "0")} /
            ${String(s.length).padStart(2, "0")}
          </div>` : M}
    </div>`;
    return s.length ? C`${l}
    ${this.layout === "gallery" ? C`<div class="gallery-body">
          <div class="swiper" dir=${this.direction}>
            <div class="swiper-wrapper">
              ${s.map(
      (d, g) => C`<div class="swiper-slide">${this.story(d, g)}</div>`
    )}
            </div>
          </div>
          ${s.length > 1 ? C`<div class="controls-bar">
                <div class="progress-track" aria-hidden="true">
                  <div class="progress-fill"></div>
                </div>
                <div class="controls">
                  ${this.on(n.pagination) ? C`<div class="swiper-pagination"></div>` : M}
                  ${this.on(n.arrows) ? C`<button
                          class="prev"
                          aria-label=${r ? "السابق" : "Previous"}
                        >
                          ${r ? "→" : "←"}
                        </button>
                        <button
                          class="next"
                          aria-label=${r ? "التالي" : "Next"}
                        >
                          ${r ? "←" : "→"}
                        </button>` : M}
                </div>
              </div>` : M}
        </div>` : C`<div class="feature">
          ${this.story(s[this.active] ?? s[0], this.active)}
          <div class="index">
            ${s.map(
      (d, g) => C`<button
                  aria-pressed=${this.active === g}
                  @click=${() => {
        this.stop(), this.choose(g);
      }}
                >
                  <span class="reel-title">
                    <span class="reel-num"
                      >${String(g + 1).padStart(2, "0")}</span
                    >
                    <span>${this.text(d.title)}</span>
                  </span>
                  <span class="reel-tag"
                    >${I(d.clip) ? r ? "فيلم" : "Film" : r ? "لقطة" : "Still"}</span
                  >
                </button>`
    )}
          </div>
        </div>`}` : l;
  }
};
G.styles = [
  j(it),
  j(mt),
  j(st),
  pt,
  K`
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

      .reel-counter {
        font-family: var(--font-editorial);
        font-size: 1.1rem;
        letter-spacing: 0.08em;
        opacity: 0.72;
        white-space: nowrap;
      }

      .feature {
        display: grid;
        grid-template-columns: minmax(0, 1.65fr) minmax(0, 1fr);
        gap: clamp(24px, 4.5vw, 64px);
        align-items: start;
        margin-block-start: clamp(24px, 3.5vw, 40px);
      }

      .gallery-body {
        margin-block-start: clamp(24px, 3.5vw, 40px);
      }

      .frame {
        position: relative;
        aspect-ratio: 16 / 9;
        background: #161513;
        color: #ffffff;
        overflow: hidden;
      }

      .frame img,
      .frame video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.9s var(--motion-ease, cubic-bezier(0.22, 1, 0.36, 1));
      }

      section[data-hover='on'] .frame:hover img {
        transform: scale(1.03);
      }

      .frame button {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
        width: 100%;
        color: #ffffff;
        background: linear-gradient(
          to top,
          rgba(16, 15, 14, 0.42),
          rgba(16, 15, 14, 0.08) 50%,
          transparent
        );
      }

      .play {
        display: grid;
        place-items: center;
        width: 64px;
        height: 64px;
        border: 1px solid rgba(255, 255, 255, 0.85);
        border-radius: 50%;
        background: rgba(18, 17, 15, 0.42);
        font-size: 1rem;
        transition:
          transform var(--motion-duration, 360ms) var(--motion-ease, ease),
          background-color var(--motion-duration, 360ms) ease;
      }

      section[data-hover='on'] .frame button:hover .play {
        transform: scale(1.08);
        background: rgba(18, 17, 15, 0.78);
      }

      .play-label {
        font-size: 0.68rem;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        opacity: 0.88;
      }

      [dir='rtl'] .play-label {
        letter-spacing: 0.02em;
      }

      .story-meta {
        padding-block-start: 16px;
      }

      .story-meta .eyebrow {
        margin-block-end: 6px;
      }

      .story h3 {
        font-size: clamp(1.35rem, 2.2vw, 1.9rem);
        margin-block-end: 6px;
      }

      /* Featured Reel Index */
      .index {
        border-block-start: 1px solid var(--hairline);
      }

      .index button {
        position: relative;
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 16px;
        text-align: start;
        width: 100%;
        padding: 18px 0;
        border-block-end: 1px solid var(--hairline);
        opacity: 0.58;
        transition: opacity var(--motion-duration, 300ms) ease;
      }

      .index button .reel-title {
        display: inline-flex;
        align-items: baseline;
        gap: 14px;
        font-family: var(--font-editorial);
        font-size: 1.2rem;
      }

      .index button .reel-num {
        font-size: 0.85rem;
        opacity: 0.65;
      }

      .index button .reel-tag {
        font-size: 0.68rem;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        opacity: 0.65;
      }

      [dir='rtl'] .index button .reel-tag {
        letter-spacing: 0.02em;
      }

      section[data-hover='on'] .index button:hover,
      .index button[aria-pressed='true'] {
        opacity: 1;
      }

      .index button[aria-pressed='true']::before {
        content: '';
        position: absolute;
        inset-inline-start: 0;
        bottom: -1px;
        width: 44px;
        height: 2px;
        background: currentColor;
      }

      /* Gallery Swiper */
      .swiper {
        min-width: 0;
      }

      .swiper-slide {
        height: auto;
      }

      .gallery .frame {
        aspect-ratio: 4 / 3;
      }

      .controls-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        margin-block-start: 22px;
        padding-block-start: 16px;
        border-block-start: 1px solid var(--hairline);
      }

      .progress-track {
        flex: 1;
        max-width: 260px;
        height: 2px;
        background: var(--hairline);
        position: relative;
        overflow: hidden;
      }

      .progress-fill {
        position: absolute;
        inset: 0;
        background: currentColor;
        transform-origin: left center;
        transform: scaleX(0.33);
        transition: transform 0.25s ease-out;
      }

      [dir='rtl'] .progress-fill {
        transform-origin: right center;
      }

      .controls {
        display: flex;
        gap: 12px;
        align-items: center;
      }

      .controls button {
        border: 1px solid var(--hairline-strong);
        width: 42px;
        height: 42px;
        display: grid;
        place-items: center;
        transition:
          background-color var(--motion-duration, 300ms) ease,
          color var(--motion-duration, 300ms) ease;
      }

      section[data-hover='on'] .controls button:not(:disabled):hover {
        background: currentColor;
        color: var(--card-surface, #f7f5f1);
      }

      .controls button:disabled {
        opacity: 0.35;
      }

      .swiper-pagination {
        position: static;
        width: auto;
        --swiper-pagination-color: currentColor;
      }

      .swiper-button-lock,
      .swiper-pagination-lock {
        display: none !important;
      }

      .controls .swiper-pagination-bullet {
        padding: 0;
      }

      @media (max-width: 767px) {
        .top-bar {
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
        }
        .feature {
          display: block;
        }
        .index {
          margin-block-start: 24px;
        }
        .gallery .frame {
          aspect-ratio: 4 / 5;
        }
        .controls-bar {
          flex-wrap: wrap;
        }
        .progress-track {
          max-width: none;
          flex-basis: 100%;
        }
      }
    `
];
let R = G;
yt([
  Q()
], R.prototype, "playing");
typeof R < "u" && R.registerSallaComponent("salla-in-motion");
export {
  R as default
};
