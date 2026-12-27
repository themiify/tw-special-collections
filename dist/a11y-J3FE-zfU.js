var Ae = Object.defineProperty;
var Ge = (e, t, i) => t in e ? Ae(e, t, { enumerable: !0, configurable: !0, writable: !0, value: i }) : e[t] = i;
var ne = (e, t, i) => Ge(e, typeof t != "symbol" ? t + "" : t, i);
function Ve(e = "") {
  return e.trim().split(" ").filter((t) => !!t.trim());
}
function De(e) {
  Object.keys(e).forEach((t) => {
    try {
      e[t] = null;
    } catch {
    }
    try {
      delete e[t];
    } catch {
    }
  });
}
function ye(e, t = 0) {
  return setTimeout(e, t);
}
function se() {
  return Date.now();
}
function xe(e) {
  return window.getComputedStyle(e, null);
}
function _e(e, t = "x") {
  const i = xe(e), s = i.transform || i.webkitTransform;
  if (!s || s === "none")
    return 0;
  const r = new DOMMatrixReadOnly(s);
  return t === "x" ? r.m41 : r.m42;
}
function ie(e) {
  return typeof e == "object" && e !== null && !!e.constructor && Object.prototype.toString.call(e).slice(8, -1) === "Object";
}
function Be(e) {
  var s;
  if (!e || typeof e != "object")
    return !1;
  const t = (s = e.ownerDocument) == null ? void 0 : s.defaultView, i = (t == null ? void 0 : t.HTMLElement) ?? (typeof HTMLElement < "u" ? HTMLElement : void 0);
  return !!i && e instanceof i;
}
function Fe(e) {
  return typeof HTMLElement < "u" && e instanceof HTMLElement ? !0 : !!e && typeof e == "object" && (e.nodeType === 1 || e.nodeType === 11);
}
function Y(e, ...t) {
  const i = Object(e);
  for (let s = 0; s < t.length; s += 1) {
    const r = t[s];
    if (r == null || Fe(r))
      continue;
    const n = r, d = Object.keys(Object(n));
    for (let o = 0, a = d.length; o < a; o += 1) {
      const c = d[o];
      if (c === "__proto__" || c === "constructor" || c === "prototype")
        continue;
      const l = Object.getOwnPropertyDescriptor(n, c);
      if (!l || !l.enumerable)
        continue;
      const f = n[c];
      ie(i[c]) && ie(f) ? f.__swiper__ ? i[c] = f : Y(i[c], f) : !ie(i[c]) && ie(f) ? (i[c] = {}, f.__swiper__ ? i[c] = f : Y(i[c], f)) : i[c] = f;
    }
  }
  return i;
}
function Q(e, t, i) {
  e.style.setProperty(t, i);
}
function U(e, t = "") {
  const i = [...e.children];
  return e instanceof HTMLSlotElement && i.push(...e.assignedElements()), t ? i.filter((s) => s.matches(t)) : i;
}
function Re(e, t) {
  const i = [t];
  for (; i.length > 0; ) {
    const s = i.shift();
    if (e === s)
      return !0;
    i.push(...s.children, ...s.shadowRoot ? s.shadowRoot.children : [], ...s.assignedElements ? s.assignedElements() : []);
  }
  return !1;
}
function Ne(e, t) {
  let i = t.contains(e);
  return !i && t instanceof HTMLSlotElement && (i = [...t.assignedElements()].includes(e), i || (i = Re(e, t))), i;
}
function re(e) {
  try {
    console.warn(e);
  } catch {
  }
}
function te(e, t = []) {
  const i = document.createElement(e);
  return i.classList.add(...Array.isArray(t) ? t : Ve(t)), i;
}
function ai(e) {
  const t = e.getBoundingClientRect();
  return {
    top: t.top - (e.clientTop || 0),
    left: t.left - (e.clientLeft || 0)
  };
}
function He(e, t) {
  const i = [];
  let s = e.previousElementSibling;
  for (; s; )
    (!t || s.matches(t)) && i.push(s), s = s.previousElementSibling;
  return i;
}
function $e(e, t) {
  const i = [];
  let s = e.nextElementSibling;
  for (; s; )
    (!t || s.matches(t)) && i.push(s), s = s.nextElementSibling;
  return i;
}
function K(e, t) {
  return window.getComputedStyle(e, null).getPropertyValue(t);
}
function ue(e) {
  if (!(!e || !e.parentNode))
    return [...e.parentNode.children].indexOf(e);
}
function We(e, t) {
  const i = [];
  let s = e.parentElement;
  for (; s; )
    (!t || s.matches(t)) && i.push(s), s = s.parentElement;
  return i;
}
function ge(e, t, i) {
  {
    const s = window.getComputedStyle(e, null);
    return e[t === "width" ? "offsetWidth" : "offsetHeight"] + parseFloat(s.getPropertyValue(t === "width" ? "margin-right" : "margin-top")) + parseFloat(s.getPropertyValue(t === "width" ? "margin-left" : "margin-bottom"));
  }
}
function H(e) {
  return (Array.isArray(e) ? e : [e]).filter((t) => !!t);
}
function je(e, t = "") {
  const i = globalThis.trustedTypes;
  typeof i < "u" ? e.innerHTML = i.createPolicy("html", { createHTML: (s) => s }).createHTML(t) : e.innerHTML = t;
}
let ae;
function Ye() {
  return typeof window > "u" ? { touch: !1 } : {
    touch: "ontouchstart" in window || navigator.maxTouchPoints > 0
  };
}
function Ee() {
  return ae || (ae = Ye()), ae;
}
let oe;
function Xe({ userAgent: e } = {}) {
  if (typeof window > "u")
    return { ios: !1, android: !1 };
  const t = Ee(), i = navigator.platform, s = e || navigator.userAgent, r = { ios: !1, android: !1 }, n = /(Android);?[\s/]+([\d.]+)?/.test(s), d = /(iPhone\sOS|iOS|iPod)/.test(s), o = /iPad/.test(s), a = i === "MacIntel" && t.touch && navigator.maxTouchPoints > 1, c = o || a;
  return n && !(i === "Win32") && (r.os = "android", r.android = !0), (c || d) && (r.os = "ios", r.ios = !0), r;
}
function Me(e = {}) {
  return oe || (oe = Xe(e)), oe;
}
let le;
function qe() {
  if (typeof window > "u")
    return { isSafari: !1, isWebView: !1, need3dFix: !1 };
  const e = Me(), t = navigator.userAgent, i = t.toLowerCase(), s = i.includes("safari") && !i.includes("chrome") && !i.includes("android"), r = /(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(t), n = s || r && e.ios;
  return { isSafari: s, isWebView: r, need3dFix: n };
}
function Pe() {
  return le || (le = qe()), le;
}
const pe = (e, t) => {
  if (!e || e.destroyed || !e.params || !e.params.lazyPreload)
    return;
  const i = () => e.isElement ? "swiper-slide" : `.${e.params.slideClass}`, s = t.closest(i());
  if (s) {
    let r = s.querySelector(`.${e.params.lazyPreloaderClass}`);
    !r && e.isElement && (s.shadowRoot ? r = s.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`) : requestAnimationFrame(() => {
      if (s.shadowRoot) {
        const n = s.shadowRoot.querySelector(`.${e.params.lazyPreloaderClass}`);
        n && !n.lazyPreloaderManaged && n.remove();
      }
    })), r && !r.lazyPreloaderManaged && r.remove();
  }
}, de = (e, t) => {
  if (!e.slides[t])
    return;
  const i = e.slides[t].querySelector('[loading="lazy"]');
  i && i.removeAttribute("loading");
}, Ie = (e) => {
  if (!e || e.destroyed || !e.params || !e.params.lazyPreload)
    return;
  let t = e.params.lazyPreloadPrevNext;
  const i = e.slides.length;
  if (!i || !t || t < 0)
    return;
  t = Math.min(t, i);
  const s = e.params.slidesPerView === "auto" ? e.slidesPerViewDynamic() : Math.ceil(e.params.slidesPerView), r = e.activeIndex;
  if (e.params.grid && (e.params.grid.rows ?? 1) > 1) {
    const d = r, o = [d - t];
    o.push(...Array.from({ length: t }).map((a, c) => d + s + c)), e.slides.forEach((a, c) => {
      a.column !== void 0 && o.includes(a.column) && de(e, c);
    });
    return;
  }
  const n = r + s - 1;
  if (e.params.rewind || e.params.loop)
    for (let d = r - t; d <= n + t; d += 1) {
      const o = (d % i + i) % i;
      (o < r || o > n) && de(e, o);
    }
  else
    for (let d = Math.max(r - t, 0); d <= Math.min(n + t, i - 1); d += 1)
      d !== r && (d > n || d < r) && de(e, d);
};
function Ue(e, t = "window", i) {
  if (!e || t === "container" && !i)
    return;
  let s = !1;
  const r = t === "window" ? window.innerHeight : i.clientHeight, n = Object.keys(e).map((d) => {
    if (typeof d == "string" && d.indexOf("@") === 0) {
      const o = parseFloat(d.substr(1));
      return { value: r * o, point: d };
    }
    return { value: d, point: d };
  });
  n.sort((d, o) => parseInt(String(d.value), 10) - parseInt(String(o.value), 10));
  for (let d = 0; d < n.length; d += 1) {
    const { point: o, value: a } = n[d];
    t === "window" ? window.matchMedia(`(min-width: ${a}px)`).matches && (s = o) : a <= i.clientWidth && (s = o);
  }
  return s || "max";
}
const ve = (e, t) => !!(e.grid && t.grid && t.grid.rows > 1);
function Ke() {
  const e = this, { realIndex: t, initialized: i, params: s, el: r } = e, n = s.breakpoints;
  if (!n || n && Object.keys(n).length === 0)
    return;
  const d = s.breakpointsBase === "window" || !s.breakpointsBase ? s.breakpointsBase : "container", o = ["window", "container"].includes(s.breakpointsBase) || !s.breakpointsBase ? e.el : document.querySelector(s.breakpointsBase), a = e.getBreakpoint(n, d, o);
  if (!a || e.currentBreakpoint === a)
    return;
  const c = n, f = (a in c ? c[a] : void 0) || e.originalParams, u = ve(e, s), v = ve(e, f), h = e.params.grabCursor, m = f.grabCursor, T = s.enabled;
  u && !v ? (r.classList.remove(`${s.containerModifierClass}grid`, `${s.containerModifierClass}grid-column`), e.emitContainerClasses()) : !u && v && (r.classList.add(`${s.containerModifierClass}grid`), (f.grid.fill && f.grid.fill === "column" || !f.grid.fill && s.grid.fill === "column") && r.classList.add(`${s.containerModifierClass}grid-column`), e.emitContainerClasses()), h && !m ? e.unsetGrabCursor() : !h && m && e.setGrabCursor();
  const w = (A, O) => A[O];
  ["navigation", "pagination", "scrollbar"].forEach((A) => {
    var b, S;
    const O = w(f, A);
    if (typeof O > "u")
      return;
    const C = w(s, A), $ = typeof C == "object" && C !== null && C.enabled, V = typeof O == "object" && O !== null && O.enabled, D = e[A];
    $ && !V && ((b = D == null ? void 0 : D.disable) == null || b.call(D)), !$ && V && ((S = D == null ? void 0 : D.enable) == null || S.call(D));
  });
  const z = f.direction && f.direction !== s.direction, M = s.loop && (f.slidesPerView !== s.slidesPerView || z), y = s.loop;
  z && i && e.changeDirection(), Y(e.params, f);
  const g = e.params.enabled, L = e.params.loop;
  Object.assign(e, {
    allowTouchMove: e.params.allowTouchMove,
    allowSlideNext: e.params.allowSlideNext,
    allowSlidePrev: e.params.allowSlidePrev
  }), T && !g ? e.disable() : !T && g && e.enable(), e.currentBreakpoint = a, e.emit("_beforeBreakpoint", f), i && (M ? (e.loopDestroy(), e.updateSlides(), e.loopCreate(t)) : !y && L ? (e.updateSlides(), e.loopCreate(t)) : y && !L && e.loopDestroy()), e.emit("breakpoint", f);
}
var Ze = { setBreakpoint: Ke, getBreakpoint: Ue };
function Je() {
  const e = this, { isLocked: t, params: i } = e, { slidesOffsetBefore: s } = i;
  if (s) {
    const r = e.slides.length - 1, n = e.slidesGrid[r] + e.slidesSizesGrid[r] + s * 2;
    e.isLocked = e.size > n;
  } else
    e.isLocked = e.snapGrid.length === 1;
  i.allowSlideNext === !0 && (e.allowSlideNext = !e.isLocked), i.allowSlidePrev === !0 && (e.allowSlidePrev = !e.isLocked), t && t !== e.isLocked && (e.isEnd = !1), t !== e.isLocked && e.emit(e.isLocked ? "lock" : "unlock");
}
var Qe = { checkOverflow: Je };
function et(e, t) {
  const i = [];
  return e.forEach((s) => {
    typeof s == "object" ? Object.keys(s).forEach((r) => {
      s[r] && i.push(t + r);
    }) : typeof s == "string" && i.push(t + s);
  }), i;
}
function tt() {
  const e = this, { classNames: t, params: i, rtl: s, el: r, device: n } = e, d = et([
    "initialized",
    i.direction,
    { "free-mode": e.params.freeMode && i.freeMode.enabled },
    { autoheight: i.autoHeight },
    { rtl: s },
    { grid: i.grid && i.grid.rows > 1 },
    { "grid-column": i.grid && i.grid.rows > 1 && i.grid.fill === "column" },
    { android: n.android },
    { ios: n.ios },
    { "css-mode": i.cssMode },
    { centered: i.cssMode && i.centeredSlides },
    { "watch-progress": i.watchSlidesProgress }
  ], i.containerModifierClass);
  t.push(...d), r.classList.add(...t), e.emitContainerClasses();
}
function it() {
  const e = this, { el: t, classNames: i } = e;
  !t || typeof t == "string" || (t.classList.remove(...i), e.emitContainerClasses());
}
var st = { addClasses: tt, removeClasses: it };
const Ce = {
  init: !0,
  direction: "horizontal",
  oneWayMovement: !1,
  swiperElementNodeName: "SWIPER-CONTAINER",
  touchEventsTarget: "wrapper",
  initialSlide: 0,
  speed: 300,
  cssMode: !1,
  updateOnWindowResize: !0,
  resizeObserver: !0,
  nested: !1,
  createElements: !1,
  eventsPrefix: "swiper",
  enabled: !0,
  focusableElements: "input, select, option, textarea, button, video, label",
  // Overrides
  width: null,
  height: null,
  //
  preventInteractionOnTransition: !1,
  // ssr
  userAgent: null,
  url: null,
  // To support iOS's swipe-to-go-back gesture (when being used in-app).
  edgeSwipeDetection: !1,
  edgeSwipeThreshold: 20,
  // Autoheight
  autoHeight: !1,
  // Set wrapper width
  setWrapperSize: !1,
  // Virtual Translate
  virtualTranslate: !1,
  // Effects
  effect: "slide",
  // Breakpoints
  breakpoints: void 0,
  breakpointsBase: "window",
  // Slides grid
  spaceBetween: 0,
  slidesPerView: 1,
  slidesPerGroup: 1,
  slidesPerGroupSkip: 0,
  slidesPerGroupAuto: !1,
  centeredSlides: !1,
  centeredSlidesBounds: !1,
  slidesOffsetBefore: 0,
  slidesOffsetAfter: 0,
  normalizeSlideIndex: !0,
  centerInsufficientSlides: !1,
  snapToSlideEdge: !1,
  // Disable swiper and hide navigation when container not overflow
  watchOverflow: !0,
  // Round length
  roundLengths: !1,
  // Touches
  touchRatio: 1,
  touchAngle: 45,
  simulateTouch: !0,
  shortSwipes: !0,
  longSwipes: !0,
  longSwipesRatio: 0.5,
  longSwipesMs: 300,
  followFinger: !0,
  allowTouchMove: !0,
  threshold: 5,
  touchMoveStopPropagation: !1,
  touchStartPreventDefault: !0,
  touchStartForcePreventDefault: !1,
  touchReleaseOnEdges: !1,
  // Unique Navigation Elements
  uniqueNavElements: !0,
  // Resistance
  resistance: !0,
  resistanceRatio: 0.85,
  // Progress
  watchSlidesProgress: !1,
  // Cursor
  grabCursor: !1,
  // Clicks
  preventClicks: !0,
  preventClicksPropagation: !0,
  slideToClickedSlide: !1,
  // loop
  loop: !1,
  loopAddBlankSlides: !0,
  loopAdditionalSlides: 0,
  loopPreventsSliding: !0,
  // rewind
  rewind: !1,
  // Swiping/no swiping
  allowSlidePrev: !0,
  allowSlideNext: !0,
  swipeHandler: null,
  noSwiping: !0,
  noSwipingClass: "swiper-no-swiping",
  noSwipingSelector: null,
  // Passive Listeners
  passiveListeners: !0,
  maxBackfaceHiddenSlides: 10,
  // NS
  containerModifierClass: "swiper-",
  slideClass: "swiper-slide",
  slideBlankClass: "swiper-slide-blank",
  slideActiveClass: "swiper-slide-active",
  slideVisibleClass: "swiper-slide-visible",
  slideFullyVisibleClass: "swiper-slide-fully-visible",
  slideNextClass: "swiper-slide-next",
  slidePrevClass: "swiper-slide-prev",
  wrapperClass: "swiper-wrapper",
  lazyPreload: !0,
  lazyPreloaderClass: "swiper-lazy-preloader",
  lazyPreloadPrevNext: 0,
  // Callbacks
  runCallbacksOnInit: !0,
  // Internals
  _emitClasses: !1
};
var rt = {
  on(e, t, i) {
    const s = this;
    if (!s.eventsListeners || s.destroyed || typeof t != "function")
      return s;
    const r = i ? "unshift" : "push";
    return e.split(" ").forEach((n) => {
      s.eventsListeners[n] || (s.eventsListeners[n] = []), s.eventsListeners[n][r](t);
    }), s;
  },
  once(e, t, i) {
    const s = this;
    if (!s.eventsListeners || s.destroyed || typeof t != "function")
      return s;
    const r = function(...d) {
      s.off(e, r), r.__emitterProxy && delete r.__emitterProxy, t.apply(s, d);
    };
    return r.__emitterProxy = t, s.on(e, r, i);
  },
  onAny(e, t) {
    const i = this;
    if (!i.eventsListeners || i.destroyed || typeof e != "function")
      return i;
    const s = t ? "unshift" : "push";
    return i.eventsAnyListeners.indexOf(e) < 0 && i.eventsAnyListeners[s](e), i;
  },
  offAny(e) {
    const t = this;
    if (!t.eventsListeners || t.destroyed || !t.eventsAnyListeners)
      return t;
    const i = t.eventsAnyListeners.indexOf(e);
    return i >= 0 && t.eventsAnyListeners.splice(i, 1), t;
  },
  off(e, t) {
    const i = this;
    return !i.eventsListeners || i.destroyed || !i.eventsListeners || e.split(" ").forEach((s) => {
      typeof t > "u" ? i.eventsListeners[s] = [] : i.eventsListeners[s] && i.eventsListeners[s].forEach((r, n) => {
        (r === t || r.__emitterProxy && r.__emitterProxy === t) && i.eventsListeners[s].splice(n, 1);
      });
    }), i;
  },
  emit(...e) {
    const t = this;
    if (!t.eventsListeners || t.destroyed || !t.eventsListeners)
      return t;
    let i, s, r;
    if (typeof e[0] == "string" || Array.isArray(e[0]))
      i = e[0], s = e.slice(1, e.length), r = t;
    else {
      const d = e[0];
      i = d.events, s = d.data ?? [], r = d.context || t;
    }
    return s.unshift(r), (Array.isArray(i) ? i : i.split(" ")).forEach((d) => {
      t.eventsAnyListeners && t.eventsAnyListeners.length && t.eventsAnyListeners.forEach((o) => {
        o.apply(r, [d, ...s]);
      }), t.eventsListeners && t.eventsListeners[d] && t.eventsListeners[d].forEach((o) => {
        o.apply(r, s);
      });
    }), t;
  }
};
function nt(e) {
  const t = this;
  t.destroyed || t.enabled && (t.allowClick || (t.params.preventClicks && e.preventDefault(), t.params.preventClicksPropagation && t.animating && (e.stopPropagation(), e.stopImmediatePropagation())));
}
function at() {
  const e = this;
  e.destroyed || e.documentTouchHandlerProceeded || (e.documentTouchHandlerProceeded = !0, e.params.touchReleaseOnEdges && (e.el.style.touchAction = "auto"));
}
function ot(e) {
  const t = this;
  t.destroyed || (pe(t, e.target), !(e.type === "error" || t.params.cssMode || t.params.slidesPerView !== "auto" && !t.params.autoHeight) && t.update());
}
function lt() {
  var l;
  const e = this, { params: t, el: i } = e;
  if (i && i.offsetWidth === 0)
    return;
  const { wrapperEl: s } = e, r = t.cssMode && s ? s.style.scrollSnapType : "none";
  r !== "none" && (s.style.scrollSnapType = "none", requestAnimationFrame(() => {
    e.destroyed || (s.style.scrollSnapType = r);
  })), t.breakpoints && e.setBreakpoint();
  const { allowSlideNext: n, allowSlidePrev: d, snapGrid: o } = e, a = e.virtual && ((l = e.params.virtual) == null ? void 0 : l.enabled);
  e.allowSlideNext = !0, e.allowSlidePrev = !0, e.updateSize(), e.updateSlides(), e.updateSlidesClasses();
  const c = a && t.loop;
  if ((t.slidesPerView === "auto" || t.slidesPerView > 1) && e.isEnd && !e.isBeginning && !e.params.centeredSlides && !c) {
    const f = a ? e.virtual.slides.length : e.slides.length;
    e.slideTo(f - 1, 0, !1, !0);
  } else
    e.params.loop && !a ? e.slideToLoop(e.realIndex, 0, !1, !0) : e.slideTo(e.activeIndex, 0, !1, !0);
  if (t.cssMode && e.onScroll && e.onScroll(), e.autoplay && e.autoplay.running && e.autoplay.paused) {
    const f = e.autoplay;
    clearTimeout(f.resizeTimeout), f.resizeTimeout = setTimeout(() => {
      e.autoplay && e.autoplay.running && e.autoplay.paused && e.autoplay.resume();
    }, 500);
  }
  e.allowSlidePrev = d, e.allowSlideNext = n, e.params.watchOverflow && o !== e.snapGrid && e.checkOverflow();
}
function dt(e) {
  let t, i;
  const s = e.el;
  return typeof e.params.width < "u" && e.params.width !== null ? t = e.params.width : t = s.clientWidth, typeof e.params.height < "u" && e.params.height !== null ? i = e.params.height : i = s.clientHeight, t === 0 && e.isHorizontal() || i === 0 && e.isVertical() ? null : (t = t - parseInt(K(s, "padding-left") || "0", 10) - parseInt(K(s, "padding-right") || "0", 10), i = i - parseInt(K(s, "padding-top") || "0", 10) - parseInt(K(s, "padding-bottom") || "0", 10), Number.isNaN(t) && (t = 0), Number.isNaN(i) && (i = 0), { width: t, height: i });
}
function Le(e) {
  const t = xe(e.el), [i, s, r] = e.isHorizontal() ? ["width", "left", "right"] : ["height", "top", "bottom"];
  let n = parseFloat(t.getPropertyValue(i));
  if (t.getPropertyValue("box-sizing") === "border-box")
    for (const d of [s, r])
      n -= parseFloat(t.getPropertyValue(`padding-${d}`) || "0") + parseFloat(t.getPropertyValue(`border-${d}-width`) || "0");
  return Number.isNaN(n) ? 0 : n;
}
function ze(e) {
  const { params: t } = e;
  return !!t.updateOnWindowResize && !!t.resizeObserver && typeof window.ResizeObserver < "u" && !(Math.abs(Le(e) - e._contentBoxSize) < 0.01);
}
function ct() {
  const e = this, t = dt(e);
  if (!t)
    return;
  const { width: i, height: s } = t;
  Object.assign(e, {
    width: i,
    height: s,
    size: e.isHorizontal() ? i : s,
    _contentBoxSize: Le(e)
  });
}
function ft() {
  const e = this;
  if (e.destroyed)
    return;
  const { wrapperEl: t, rtlTranslate: i, enabled: s } = e;
  if (!s || ze(e))
    return;
  e.previousTranslate = e.translate, e.isHorizontal() ? e.translate = -t.scrollLeft : e.translate = -t.scrollTop, e.translate === 0 && (e.translate = 0), e.updateActiveIndex(), e.updateSlidesClasses();
  let r;
  const n = e.maxTranslate() - e.minTranslate();
  n === 0 ? r = 0 : r = (e.translate - e.minTranslate()) / n, r !== e.progress && e.updateProgress(i ? -e.translate : e.translate), e.emit("setTranslate", e.translate, !1);
}
function ut(e) {
  var y;
  const t = this;
  if (t.destroyed)
    return;
  const i = t.touchEventsData;
  let s = e.originalEvent ?? e;
  if (s.type === "touchend" || s.type === "touchcancel") {
    const L = [...s.changedTouches].find((A) => A.identifier === i.touchId);
    if (!L || L.identifier !== i.touchId)
      return;
  } else if (i.touchId !== null || s.pointerId !== i.pointerId)
    return;
  if (["pointercancel", "pointerout", "pointerleave", "contextmenu"].includes(s.type) && !(["pointercancel", "contextmenu"].includes(s.type) && (t.browser.isSafari || t.browser.isWebView)))
    return;
  i.pointerId = null, i.touchId = null, i.startEventPath = void 0, i.lastMoveEvent = void 0;
  const { params: n, touches: d, rtlTranslate: o, slidesGrid: a, enabled: c } = t;
  if (!c || !n.simulateTouch && s.pointerType === "mouse")
    return;
  if (i.allowTouchCallbacks && t.emit("touchEnd", s), i.allowTouchCallbacks = !1, !i.isTouched) {
    i.isMoved && n.grabCursor && t.setGrabCursor(!1), i.isMoved = !1, i.startMoving = !1;
    return;
  }
  n.grabCursor && i.isMoved && i.isTouched && (t.allowSlideNext === !0 || t.allowSlidePrev === !0) && t.setGrabCursor(!1);
  const l = se(), f = l - i.touchStartTime;
  if (t.allowClick) {
    const g = s.path ?? (s.composedPath && s.composedPath());
    t.updateClickedSlide(g && g[0], g), t.emit("tap click", s), f < 300 && l - i.lastClickTime < 300 && t.emit("doubleTap doubleClick", s);
  }
  if (i.lastClickTime = se(), ye(() => {
    t.destroyed || (t.allowClick = !0);
  }), !i.isTouched || !i.isMoved || !t.swipeDirection || d.diff === 0 && !i.loopSwapReset || i.currentTranslate === i.startTranslate && !i.loopSwapReset) {
    i.isTouched = !1, i.isMoved = !1, i.startMoving = !1;
    return;
  }
  i.isTouched = !1, i.isMoved = !1, i.startMoving = !1;
  let u;
  if (n.followFinger ? u = o ? t.translate : -t.translate : u = -(i.currentTranslate ?? 0), n.cssMode)
    return;
  if (n.freeMode && n.freeMode.enabled) {
    t.freeMode.onTouchEnd({ currentPos: u });
    return;
  }
  const v = u >= -t.maxTranslate() && !t.params.loop;
  let h = 0, m = t.slidesSizesGrid[0];
  for (let g = 0; g < a.length; g += g < n.slidesPerGroupSkip ? 1 : n.slidesPerGroup) {
    const L = g < n.slidesPerGroupSkip - 1 ? 1 : n.slidesPerGroup;
    typeof a[g + L] < "u" ? (v || u >= a[g] && u < a[g + L]) && (h = g, m = a[g + L] - a[g]) : (v || u >= a[g]) && (h = g, m = a[a.length - 1] - a[a.length - 2]);
  }
  let T = null, w = null;
  n.rewind && (t.isBeginning ? w = (y = n.virtual) != null && y.enabled && t.virtual ? t.virtual.slides.length - 1 : t.slides.length - 1 : t.isEnd && (T = 0));
  const z = (u - a[h]) / m, M = h < n.slidesPerGroupSkip - 1 ? 1 : n.slidesPerGroup;
  if (f > n.longSwipesMs) {
    if (!n.longSwipes) {
      t.slideTo(t.activeIndex);
      return;
    }
    t.swipeDirection === "next" && (z >= n.longSwipesRatio ? t.slideTo(n.rewind && t.isEnd ? T : h + M) : t.slideTo(h)), t.swipeDirection === "prev" && (z > 1 - n.longSwipesRatio ? t.slideTo(h + M) : w !== null && z < 0 && Math.abs(z) > n.longSwipesRatio ? t.slideTo(w) : t.slideTo(h));
  } else {
    if (!n.shortSwipes) {
      t.slideTo(t.activeIndex);
      return;
    }
    t.navigation && (s.target === t.navigation.nextEl || s.target === t.navigation.prevEl) ? s.target === t.navigation.nextEl ? t.slideTo(h + M) : t.slideTo(h) : (t.swipeDirection === "next" && t.slideTo(T !== null ? T : h + M), t.swipeDirection === "prev" && t.slideTo(w !== null ? w : h));
  }
}
function pt(e) {
  const t = this;
  if (t.destroyed)
    return;
  const i = t.touchEventsData, { params: s, touches: r, rtlTranslate: n, enabled: d } = t;
  if (!d || !s.simulateTouch && e.pointerType === "mouse")
    return;
  const o = e, a = o.originalEvent ?? o;
  if (a.type === "pointermove" && (i.touchId !== null || a.pointerId !== i.pointerId))
    return;
  let c;
  if (a.type === "touchmove") {
    const A = [...a.changedTouches].find((O) => O.identifier === i.touchId);
    if (!A || A.identifier !== i.touchId)
      return;
    c = A;
  } else
    c = a;
  if (!i.isTouched) {
    i.startMoving && i.isScrolling && t.emit("touchMoveOpposite", a);
    return;
  }
  if (i.lastMoveEvent === a)
    return;
  i.lastMoveEvent = a;
  for (const L of i.startEventPath ?? []) {
    if (L === t.el)
      break;
    const A = L.swiper;
    A && A !== t && !A.destroyed && A.params.nested && A.touchEventsData.isTouched && A.onTouchMove(e);
  }
  const l = c.pageX, f = c.pageY;
  if (a.preventedByNestedSwiper) {
    r.startX = l, r.startY = f;
    return;
  }
  if (!t.allowTouchMove) {
    a.target.matches(i.focusableElements) || (t.allowClick = !1), i.isTouched && (Object.assign(r, {
      startX: l,
      startY: f,
      currentX: l,
      currentY: f
    }), i.touchStartTime = se());
    return;
  }
  if (s.touchReleaseOnEdges && !s.loop)
    if (t.isVertical()) {
      if (f < r.startY && t.translate <= t.maxTranslate() || f > r.startY && t.translate >= t.minTranslate()) {
        i.isTouched = !1, i.isMoved = !1;
        return;
      }
    } else {
      if (n && (l > r.startX && -t.translate <= t.maxTranslate() || l < r.startX && -t.translate >= t.minTranslate()))
        return;
      if (!n && (l < r.startX && t.translate <= t.maxTranslate() || l > r.startX && t.translate >= t.minTranslate()))
        return;
    }
  if (document.activeElement && document.activeElement.matches(i.focusableElements) && document.activeElement !== a.target && a.pointerType !== "mouse" && document.activeElement.blur(), document.activeElement && a.target === document.activeElement && a.target.matches(i.focusableElements)) {
    i.isMoved = !0, t.allowClick = !1;
    return;
  }
  i.allowTouchCallbacks && t.emit("touchMove", a), r.previousX = r.currentX, r.previousY = r.currentY, r.currentX = l, r.currentY = f;
  const u = r.currentX - r.startX, v = r.currentY - r.startY;
  if (t.params.threshold && Math.sqrt(u ** 2 + v ** 2) < t.params.threshold)
    return;
  if (typeof i.isScrolling > "u") {
    let L;
    t.isHorizontal() && r.currentY === r.startY || t.isVertical() && r.currentX === r.startX ? i.isScrolling = !1 : u * u + v * v >= 25 && (L = Math.atan2(Math.abs(v), Math.abs(u)) * 180 / Math.PI, i.isScrolling = t.isHorizontal() ? L > s.touchAngle : 90 - L > s.touchAngle);
  }
  if (i.isScrolling && t.emit("touchMoveOpposite", a), typeof i.startMoving > "u" && (r.currentX !== r.startX || r.currentY !== r.startY) && (i.startMoving = !0), i.isScrolling || a.type === "touchmove" && i.preventTouchMoveFromPointerMove) {
    i.isTouched = !1;
    return;
  }
  if (!i.startMoving)
    return;
  t.allowClick = !1, !s.cssMode && a.cancelable && a.preventDefault(), s.touchMoveStopPropagation && !s.nested && a.stopPropagation();
  let h = t.isHorizontal() ? u : v, m = t.isHorizontal() ? r.currentX - r.previousX : r.currentY - r.previousY;
  s.oneWayMovement && (h = Math.abs(h) * (n ? 1 : -1), m = Math.abs(m) * (n ? 1 : -1)), r.diff = h, h *= s.touchRatio, n && (h = -h, m = -m);
  const T = t.touchesDirection;
  t.swipeDirection = h > 0 ? "prev" : "next", t.touchesDirection = m > 0 ? "prev" : "next";
  const w = t.params.loop && !s.cssMode, z = t.touchesDirection === "next" && t.allowSlideNext || t.touchesDirection === "prev" && t.allowSlidePrev;
  if (!i.isMoved) {
    if (w && z && t.loopFix({ direction: t.swipeDirection }), i.startTranslate = t.getTranslate(), t.setTransition(0), t.animating) {
      const L = new window.CustomEvent("transitionend", {
        bubbles: !0,
        cancelable: !0,
        detail: {
          bySwiperTouchMove: !0
        }
      });
      t.wrapperEl.dispatchEvent(L);
    }
    i.allowMomentumBounce = !1, s.grabCursor && (t.allowSlideNext === !0 || t.allowSlidePrev === !0) && t.setGrabCursor(!0), t.emit("sliderFirstMove", a);
  }
  if ((/* @__PURE__ */ new Date()).getTime(), s._loopSwapReset !== !1 && i.isMoved && i.allowThresholdMove && T !== t.touchesDirection && w && z && Math.abs(h) >= 1) {
    Object.assign(r, {
      startX: l,
      startY: f,
      currentX: l,
      currentY: f,
      startTranslate: i.currentTranslate
    }), i.loopSwapReset = !0, i.startTranslate = i.currentTranslate;
    return;
  }
  t.emit("sliderMove", a), i.isMoved = !0;
  const M = i.startTranslate ?? 0;
  i.currentTranslate = h + M;
  let y = !0, g = s.resistanceRatio;
  if (s.touchReleaseOnEdges && (g = 0), h > 0 ? (w && z && i.allowThresholdMove && i.currentTranslate > (s.centeredSlides ? t.minTranslate() - t.slidesSizesGrid[t.activeIndex + 1] - (s.slidesPerView !== "auto" && t.slides.length - s.slidesPerView >= 2 ? t.slidesSizesGrid[t.activeIndex + 1] + t.params.spaceBetween : 0) - t.params.spaceBetween : t.minTranslate()) && t.loopFix({ direction: "prev", setTranslate: !0, activeSlideIndex: 0 }), i.currentTranslate > t.minTranslate() && (y = !1, s.resistance && (i.currentTranslate = t.minTranslate() - 1 + (-t.minTranslate() + M + h) ** g))) : h < 0 && (w && z && i.allowThresholdMove && i.currentTranslate < (s.centeredSlides ? t.maxTranslate() + t.slidesSizesGrid[t.slidesSizesGrid.length - 1] + t.params.spaceBetween + (s.slidesPerView !== "auto" && t.slides.length - s.slidesPerView >= 2 ? t.slidesSizesGrid[t.slidesSizesGrid.length - 1] + t.params.spaceBetween : 0) : t.maxTranslate()) && t.loopFix({
    direction: "next",
    setTranslate: !0,
    activeSlideIndex: t.slides.length - (s.slidesPerView === "auto" ? t.slidesPerViewDynamic() : Math.ceil(parseFloat(String(s.slidesPerView))))
  }), i.currentTranslate < t.maxTranslate() && (y = !1, s.resistance && (i.currentTranslate = t.maxTranslate() + 1 - (t.maxTranslate() - M - h) ** g))), y && (a.preventedByNestedSwiper = !0), !t.allowSlideNext && t.swipeDirection === "next" && (i.currentTranslate ?? 0) < M && (i.currentTranslate = M), !t.allowSlidePrev && t.swipeDirection === "prev" && (i.currentTranslate ?? 0) > M && (i.currentTranslate = M), !t.allowSlidePrev && !t.allowSlideNext && (i.currentTranslate = M), s.threshold > 0)
    if (Math.abs(h) > s.threshold || i.allowThresholdMove) {
      if (!i.allowThresholdMove) {
        i.allowThresholdMove = !0, r.startX = r.currentX, r.startY = r.currentY, i.currentTranslate = i.startTranslate, r.diff = t.isHorizontal() ? r.currentX - r.startX : r.currentY - r.startY;
        return;
      }
    } else {
      i.currentTranslate = i.startTranslate;
      return;
    }
  !s.followFinger || s.cssMode || ((s.freeMode && s.freeMode.enabled && t.freeMode || s.watchSlidesProgress) && (t.updateActiveIndex(), t.updateSlidesClasses()), s.freeMode && s.freeMode.enabled && t.freeMode && t.freeMode.onTouchMove(), t.updateProgress(i.currentTranslate), t.setTranslate(i.currentTranslate ?? 0));
}
function ht(e, t) {
  function i(s) {
    if (!s || s === document || s === window)
      return null;
    let r = s;
    r.assignedSlot && (r = r.assignedSlot);
    const n = r.closest(e);
    if (!n && !r.getRootNode)
      return null;
    const d = r.getRootNode();
    return n || i(d.host);
  }
  return i(t);
}
function we(e, t, i) {
  const { params: s } = e, r = s.edgeSwipeDetection, n = s.edgeSwipeThreshold;
  return r && (i <= n || i >= window.innerWidth - n) ? r === "prevent" ? (t.preventDefault(), !0) : !1 : !0;
}
function mt(e) {
  const t = this;
  if (t.destroyed)
    return;
  const i = e.originalEvent ?? e, s = t.touchEventsData;
  if (i.type === "pointerdown") {
    const z = i;
    if (s.pointerId !== null && s.pointerId !== z.pointerId)
      return;
    s.pointerId = z.pointerId;
  } else i.type === "touchstart" && i.targetTouches.length === 1 && (s.touchId = i.targetTouches[0].identifier);
  if (i.type === "touchstart") {
    we(t, i, i.targetTouches[0].pageX);
    return;
  }
  const { params: r, touches: n, enabled: d } = t;
  if (!d || !r.simulateTouch && i.pointerType === "mouse" || t.animating && r.preventInteractionOnTransition)
    return;
  !t.animating && r.cssMode && r.loop && t.loopFix();
  let o = i.target;
  if (r.touchEventsTarget === "wrapper" && !Ne(o, t.wrapperEl))
    return;
  const a = i;
  if (typeof a.which == "number" && a.which === 3 || typeof a.button == "number" && a.button > 0 || s.isTouched && s.isMoved)
    return;
  const c = !!r.noSwipingClass && r.noSwipingClass !== "", l = i.composedPath ? i.composedPath() : i.path;
  c && i.target && i.target.shadowRoot && l && (o = l[0]);
  const f = r.noSwipingSelector ? r.noSwipingSelector : `.${r.noSwipingClass}`, u = !!(i.target && i.target.shadowRoot);
  if (r.noSwiping && (u ? ht(f, o) : o.closest(f))) {
    t.allowClick = !0;
    return;
  }
  if (r.swipeHandler && typeof r.swipeHandler == "string" && !o.closest(r.swipeHandler))
    return;
  const v = i;
  n.currentX = v.pageX, n.currentY = v.pageY;
  const h = n.currentX, m = n.currentY;
  if (!we(t, i, h))
    return;
  Object.assign(s, {
    isTouched: !0,
    isMoved: !1,
    allowTouchCallbacks: !0,
    isScrolling: void 0,
    startMoving: void 0
  }), n.startX = h, n.startY = m, s.touchStartTime = se(), s.startEventPath = l, t.allowClick = !0, t.updateSize(), t.swipeDirection = void 0, r.threshold > 0 && (s.allowThresholdMove = !1);
  let T = !0;
  o.matches(s.focusableElements) && (T = !1, o.nodeName === "SELECT" && (s.isTouched = !1)), document.activeElement && document.activeElement.matches(s.focusableElements) && document.activeElement !== o && (v.pointerType === "mouse" || v.pointerType !== "mouse" && !o.matches(s.focusableElements)) && document.activeElement.blur();
  const w = T && t.allowTouchMove && r.touchStartPreventDefault;
  (r.touchStartForcePreventDefault || w) && !o.isContentEditable && i.preventDefault(), r.freeMode && r.freeMode.enabled && t.freeMode && t.animating && !r.cssMode && t.freeMode.onTouchStart(), t.emit("touchStart", i);
}
const ke = (e, t) => {
  const { params: i, el: s, wrapperEl: r, device: n } = e, d = !!i.nested, o = t === "on" ? "addEventListener" : "removeEventListener", a = t;
  if (!s || typeof s == "string")
    return;
  document[o]("touchstart", e.onDocumentTouchStart, {
    passive: !1,
    capture: d
  }), s[o]("touchstart", e.onTouchStart, { passive: !1 }), s[o]("pointerdown", e.onTouchStart, { passive: !1 }), document[o]("touchmove", e.onTouchMove, {
    passive: !1,
    capture: d
  }), document[o]("pointermove", e.onTouchMove, {
    passive: !1,
    capture: d
  }), document[o]("touchend", e.onTouchEnd, { passive: !0 }), document[o]("pointerup", e.onTouchEnd, { passive: !0 }), document[o]("pointercancel", e.onTouchEnd, { passive: !0 }), document[o]("touchcancel", e.onTouchEnd, { passive: !0 }), document[o]("pointerout", e.onTouchEnd, { passive: !0 }), document[o]("pointerleave", e.onTouchEnd, { passive: !0 }), document[o]("contextmenu", e.onTouchEnd, { passive: !0 }), (i.preventClicks || i.preventClicksPropagation) && s[o]("click", e.onClick, !0), i.cssMode && r[o]("scroll", e.onScroll);
  const c = (l) => {
    e[a](l, lt, !0);
  };
  i.updateOnWindowResize ? c(n.ios || n.android ? "resize orientationchange observerUpdate" : "resize observerUpdate") : c("observerUpdate"), i.lazyPreload && (s[o]("load", e.onLoad, { capture: !0 }), s[o]("error", e.onLoad, { capture: !0 }));
};
function gt() {
  const e = this, { params: t } = e;
  e.onTouchStart = mt.bind(e), e.onTouchMove = pt.bind(e), e.onTouchEnd = ut.bind(e), e.onDocumentTouchStart = at.bind(e), t.cssMode && (e.onScroll = ft.bind(e)), e.onClick = nt.bind(e), e.onLoad = ot.bind(e), ke(e, "on");
}
function vt() {
  ke(this, "off");
}
var wt = {
  attachEvents: gt,
  detachEvents: vt
};
function St(e) {
  const t = this;
  if (!t.params.simulateTouch || t.params.watchOverflow && t.isLocked || t.params.cssMode)
    return;
  const i = t.params.touchEventsTarget === "container" ? t.el : t.wrapperEl;
  t.isElement && (t.__preventObserver__ = !0), i.style.cursor = "move", i.style.cursor = e ? "grabbing" : "grab", t.isElement && requestAnimationFrame(() => {
    t.__preventObserver__ = !1;
  });
}
function bt() {
  const e = this;
  e.params.watchOverflow && e.isLocked || e.params.cssMode || (e.isElement && (e.__preventObserver__ = !0), e[e.params.touchEventsTarget === "container" ? "el" : "wrapperEl"].style.cursor = "", e.isElement && requestAnimationFrame(() => {
    e.__preventObserver__ = !1;
  }));
}
var Tt = {
  setGrabCursor: St,
  unsetGrabCursor: bt
};
function yt(e, t) {
  var v;
  const i = this, { params: s, slidesEl: r } = i;
  if (!s.loop || i.virtual && ((v = i.params.virtual) != null && v.enabled))
    return;
  const n = () => {
    U(r, `.${s.slideClass}, swiper-slide`).forEach((m, T) => {
      m.setAttribute("data-swiper-slide-index", String(T));
    });
  }, d = () => {
    const h = U(r, `.${s.slideBlankClass}`);
    h.forEach((m) => {
      m.remove();
    }), h.length > 0 && (i.recalcSlides(), i.updateSlides());
  }, o = i.grid && s.grid && s.grid.rows > 1;
  s.loopAddBlankSlides && (s.slidesPerGroup > 1 || o) && d();
  const a = s.slidesPerGroup * (o ? s.grid.rows : 1), c = i.slides.length % a !== 0, l = o && i.slides.length % s.grid.rows !== 0, f = (h) => {
    for (let m = 0; m < h; m += 1) {
      const T = i.isElement ? te("swiper-slide", [s.slideBlankClass]) : te("div", [s.slideClass, s.slideBlankClass]);
      i.slidesEl.append(T);
    }
  };
  if (c) {
    if (s.loopAddBlankSlides) {
      const h = a - i.slides.length % a;
      f(h), i.recalcSlides(), i.updateSlides();
    } else
      re("Swiper Loop Warning: The number of slides is not even to slidesPerGroup, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
    n();
  } else if (l) {
    if (s.loopAddBlankSlides) {
      const h = s.grid.rows - i.slides.length % s.grid.rows;
      f(h), i.recalcSlides(), i.updateSlides();
    } else
      re("Swiper Loop Warning: The number of slides is not even to grid.rows, loop mode may not function properly. You need to add more slides (or make duplicates, or empty slides)");
    n();
  } else
    n();
  const u = s.centeredSlides || !!s.slidesOffsetBefore || !!s.slidesOffsetAfter;
  i.loopFix({
    slideRealIndex: e,
    direction: u ? void 0 : "next",
    initial: t
  });
}
function xt() {
  var r;
  const e = this, { params: t, slidesEl: i } = e;
  if (!t.loop || !i || e.virtual && ((r = e.params.virtual) != null && r.enabled))
    return;
  e.recalcSlides();
  const s = [];
  e.slides.forEach((n) => {
    const d = n, o = typeof d.swiperSlideIndex > "u" ? Number(n.getAttribute("data-swiper-slide-index")) : d.swiperSlideIndex;
    s[o] = n;
  }), e.slides.forEach((n) => {
    n.removeAttribute("data-swiper-slide-index");
  }), s.forEach((n) => {
    i.append(n);
  }), e.recalcSlides(), e.slideTo(e.realIndex, 0);
}
function Et(e = {}) {
  var Z, me;
  const { slideRealIndex: t, slideTo: i = !0, direction: s, setTranslate: r, activeSlideIndex: n, initial: d, byController: o, byMousewheel: a } = e;
  let c = n;
  const l = this;
  if (!l.params.loop || l.params.watchOverflow && l.isLocked)
    return;
  l.emit("beforeLoopFix"), l.__loopFixInProgress__ = !0;
  const { slides: f, allowSlidePrev: u, allowSlideNext: v, slidesEl: h, params: m } = l, { centeredSlides: T, slidesOffsetBefore: w, slidesOffsetAfter: z, initialSlide: M } = m, y = T || !!w || !!z;
  if (l.allowSlidePrev = !0, l.allowSlideNext = !0, l.virtual && ((Z = m.virtual) != null && Z.enabled)) {
    if (i) {
      const k = l.virtual.slides.length, B = l.virtual.slidesBefore ?? 0;
      !y && l.snapIndex === 0 ? l.slideTo(k, 0, !1, !0) : y && l.snapIndex < m.slidesPerView ? l.slideTo(k + l.snapIndex, 0, !1, !0) : l.snapIndex === l.snapGrid.length - 1 && l.slideTo(B, 0, !1, !0);
    }
    l.allowSlidePrev = u, l.allowSlideNext = v, l.__loopFixInProgress__ = !1, l.emit("loopFix");
    return;
  }
  let g = m.slidesPerView;
  g === "auto" ? g = l.slidesPerViewDynamic() : (g = Math.ceil(parseFloat(String(m.slidesPerView))), y && g % 2 === 0 && (g = g + 1));
  const L = m.slidesPerGroupAuto ? g : m.slidesPerGroup, A = (k) => (typeof k == "function" ? k.call(l) : k) || 0, O = l.slidesGrid.length > 1 ? (l.slidesGrid[l.slidesGrid.length - 1] - l.slidesGrid[0]) / (l.slidesGrid.length - 1) : l.size, C = O > 0 ? A(w) / O : 0, $ = O > 0 ? A(z) / O : 0;
  let V = y ? Math.max(L, (T ? Math.ceil(g / 2) : 0) + Math.ceil(Math.max(C, $))) : L;
  V % L !== 0 && (V += L - V % L), V += m.loopAdditionalSlides, l.loopedSlides = V;
  const D = l.grid && m.grid && m.grid.rows > 1;
  f.length < g + V || l.params.effect === "cards" && f.length < g + V * 2 ? re("Swiper Loop Warning: The number of slides is not enough for loop mode, it will be disabled or not function properly. You need to add more slides (or make duplicates) or lower the values of slidesPerView and slidesPerGroup parameters") : D && m.grid.fill === "row" && re("Swiper Loop Warning: Loop mode is not compatible with grid.fill = `row`");
  const b = [], S = [], I = D ? Math.ceil(f.length / m.grid.rows) : f.length;
  V > (I - g) / 2 && (V = Math.max(L, Math.floor((I - g - 1) / 2 / L) * L), l.loopedSlides = V);
  const R = d && I - M < g && !y;
  let G = R ? M : l.activeIndex;
  typeof c > "u" ? c = l.getSlideIndex(f.find((k) => k.classList.contains(m.slideActiveClass))) : G = c;
  const N = s === "next" || !s, p = s === "prev" || !s;
  let x = 0, E = 0;
  const F = (D ? f[c].column ?? 0 : c) + (y && typeof r > "u" ? (T ? -g / 2 + 0.5 : 0) - C : 0);
  if (F < V) {
    x = Math.max(V - F, L);
    for (let k = 0; k < x; k += 1) {
      const B = k - Math.floor(k / I) * I;
      if (D) {
        const q = I - B - 1;
        for (let J = f.length - 1; J >= 0; J -= 1)
          f[J].column === q && b.push(J);
      } else
        b.push(I - B - 1);
    }
  } else if (F + g > I - V) {
    E = Math.max(F - (I - V * 2), L), R && (E = Math.max(E, g - I + M + 1)), E = Math.max(E, Math.ceil(F + g - I));
    for (let k = 0; k < E; k += 1) {
      const B = k - Math.floor(k / I) * I;
      D ? f.forEach((q, J) => {
        q.column === B && S.push(J);
      }) : S.push(B);
    }
  }
  l.__preventObserver__ = !0, requestAnimationFrame(() => {
    l.__preventObserver__ = !1;
  });
  const j = l.params.effect === "cards" && f.length < g + V * 2;
  j && (S.includes(c) && S.splice(S.indexOf(c), 1), b.includes(c) && b.splice(b.indexOf(c), 1));
  const W = (k) => D || j ? 0 : Math.floor(k.length / I) * I;
  if (p && b.slice(W(b)).forEach((k) => {
    const B = f[k];
    B.swiperLoopMoveDOM = !0, h.prepend(B), B.swiperLoopMoveDOM = !1;
  }), N && S.slice(W(S)).forEach((k) => {
    const B = f[k];
    B.swiperLoopMoveDOM = !0, h.append(B), B.swiperLoopMoveDOM = !1;
  }), l.recalcSlides(), m.slidesPerView === "auto" ? l.updateSlides() : D && (b.length > 0 && p || S.length > 0 && N) && l.slides.forEach((k, B) => {
    l.grid.updateSlide(B, k, l.slides);
  }), m.watchSlidesProgress && l.updateSlidesOffset(), i) {
    if (b.length > 0 && p) {
      if (typeof t > "u") {
        const k = l.slidesGrid[G], q = l.slidesGrid[G + x] - k;
        a ? l.setTranslate(l.translate - q) : (l.slideTo(G + Math.ceil(x), 0, !1, !0), r && (l.touchEventsData.startTranslate = l.touchEventsData.startTranslate - q, l.touchEventsData.currentTranslate = l.touchEventsData.currentTranslate - q));
      } else if (r) {
        const k = D ? b.length / m.grid.rows : b.length;
        l.slideTo(l.activeIndex + k, 0, !1, !0), l.touchEventsData.currentTranslate = l.translate;
      }
    } else if (S.length > 0 && N)
      if (typeof t > "u") {
        const k = l.slidesGrid[G], q = l.slidesGrid[G - E] - k;
        a ? l.setTranslate(l.translate - q) : (l.slideTo(G - E, 0, !1, !0), r && (l.touchEventsData.startTranslate = l.touchEventsData.startTranslate - q, l.touchEventsData.currentTranslate = l.touchEventsData.currentTranslate - q));
      } else {
        const k = D ? S.length / m.grid.rows : S.length;
        l.slideTo(l.activeIndex - k, 0, !1, !0);
      }
  }
  l.allowSlidePrev = u, l.allowSlideNext = v;
  const _ = (me = l.controller) == null ? void 0 : me.control;
  if (_ && !o) {
    const k = {
      slideRealIndex: t,
      direction: s,
      setTranslate: r,
      activeSlideIndex: c,
      byController: !0
    };
    Array.isArray(_) ? _.forEach((B) => {
      !B.destroyed && B.params.loop && B.loopFix({
        ...k,
        slideTo: B.params.slidesPerView === m.slidesPerView ? i : !1
      });
    }) : _ instanceof l.constructor && _.params.loop && _.loopFix({
      ...k,
      slideTo: _.params.slidesPerView === m.slidesPerView ? i : !1
    });
  }
  l.__loopFixInProgress__ = !1, l.emit("loopFix");
}
var Mt = {
  loopCreate: yt,
  loopFix: Et,
  loopDestroy: xt
};
function Pt(e, t) {
  return function(s = {}) {
    const r = Object.keys(s)[0], n = s[r];
    if (typeof n != "object" || n === null) {
      Y(t, s);
      return;
    }
    if (e[r] === !0 && (e[r] = { enabled: !0 }), r === "navigation" && e[r] && e[r].enabled && !e[r].prevEl && !e[r].nextEl && (e[r].auto = !0), ["pagination", "scrollbar"].indexOf(r) >= 0 && e[r] && e[r].enabled && !e[r].el && (e[r].auto = !0), !(r in e && "enabled" in n)) {
      Y(t, s);
      return;
    }
    typeof e[r] == "object" && !("enabled" in e[r]) && (e[r].enabled = !0), e[r] || (e[r] = { enabled: !1 }), Y(t, s);
  };
}
const It = ({ swiper: e, extendParams: t, on: i }) => {
  const s = [], r = (o, a = {}) => {
    const c = window.MutationObserver || window.WebkitMutationObserver;
    if (!c)
      return;
    const l = new c((f) => {
      if (e.__preventObserver__)
        return;
      if (f.length === 1) {
        e.emit("observerUpdate", f[0]);
        return;
      }
      const u = function() {
        e.emit("observerUpdate", f[0]);
      };
      window.requestAnimationFrame ? window.requestAnimationFrame(u) : window.setTimeout(u, 0);
    });
    l.observe(o, {
      attributes: typeof a.attributes > "u" ? !0 : a.attributes,
      childList: e.isElement || (typeof a.childList > "u" ? !0 : a.childList),
      characterData: typeof a.characterData > "u" ? !0 : a.characterData
    }), s.push(l);
  }, n = () => {
    if (e.params.observer) {
      if (e.params.observeParents) {
        const o = We(e.hostEl);
        for (let a = 0; a < o.length; a += 1)
          r(o[a]);
      }
      r(e.hostEl, {
        childList: e.params.observeSlideChildren
      }), r(e.wrapperEl, { attributes: !1 });
    }
  }, d = () => {
    s.forEach((o) => {
      o.disconnect();
    }), s.splice(0, s.length);
  };
  t({
    observer: !1,
    observeParents: !1,
    observeSlideChildren: !1
  }), i("init", n), i("destroy", d);
}, Ct = ({ swiper: e, on: t, emit: i }) => {
  let s = null, r = null;
  const n = () => {
    !e || e.destroyed || !e.initialized || (i("beforeResize"), i("resize"));
  }, d = () => {
    if (!e || e.destroyed || !e.initialized)
      return;
    let c = e.width, l = e.height;
    s = new ResizeObserver((f) => {
      r = window.requestAnimationFrame(() => {
        let u = c, v = l;
        f.forEach(({ contentBoxSize: h, contentRect: m, target: T }) => {
          if (T && T !== e.el)
            return;
          const w = Array.isArray(h) ? h[0] : h;
          u = m ? m.width : w.inlineSize, v = m ? m.height : w.blockSize;
        }), (u !== c || v !== l) && (c = u, l = v, n());
      });
    }), s.observe(e.el);
  }, o = () => {
    r && window.cancelAnimationFrame(r), s && s.unobserve && e.el && (s.unobserve(e.el), s = null);
  }, a = () => {
    !e || e.destroyed || !e.initialized || i("orientationchange");
  };
  t("init", () => {
    if (e.params.resizeObserver && typeof window.ResizeObserver < "u") {
      d();
      return;
    }
    window.addEventListener("resize", n), window.addEventListener("orientationchange", a);
  }), t("destroy", () => {
    o(), window.removeEventListener("resize", n), window.removeEventListener("orientationchange", a);
  });
};
function Lt(e, t = !0, i) {
  var l;
  const s = this, { enabled: r, params: n, animating: d } = s;
  if (!r || s.destroyed)
    return s;
  typeof e > "u" && (e = s.params.speed);
  let o = n.slidesPerGroup;
  n.slidesPerView === "auto" && n.slidesPerGroup === 1 && n.slidesPerGroupAuto && (o = Math.max(s.slidesPerViewDynamic("current", !0), 1));
  const a = s.activeIndex < n.slidesPerGroupSkip ? 1 : o, c = s.virtual && ((l = n.virtual) == null ? void 0 : l.enabled);
  if (n.loop) {
    if (d && !c && n.loopPreventsSliding)
      return !1;
    if (s.loopFix({ direction: "next" }), s._clientLeft = s.wrapperEl.clientLeft, s.activeIndex === s.slides.length - 1 && n.cssMode)
      return requestAnimationFrame(() => {
        s.slideTo(s.activeIndex + a, e, t, i);
      }), !0;
  }
  return n.rewind && s.isEnd ? s.slideTo(0, e, t, i) : s.slideTo(s.activeIndex + a, e, t, i);
}
function zt(e, t = !0, i) {
  var z, M;
  const s = this, { params: r, snapGrid: n, slidesGrid: d, rtlTranslate: o, enabled: a, animating: c } = s;
  if (!a || s.destroyed)
    return s;
  typeof e > "u" && (e = s.params.speed);
  const l = s.virtual && ((z = r.virtual) == null ? void 0 : z.enabled);
  if (r.loop) {
    if (c && !l && r.loopPreventsSliding)
      return !1;
    s.loopFix({ direction: "prev" }), s._clientLeft = s.wrapperEl.clientLeft;
  }
  const f = o ? s.translate : -s.translate;
  function u(y) {
    return y < 0 ? -Math.floor(Math.abs(y)) : Math.floor(y);
  }
  const v = u(f), h = n.map((y) => u(y)), m = r.freeMode && r.freeMode.enabled;
  let T = n[h.indexOf(v) - 1];
  if (typeof T > "u" && (r.cssMode || m)) {
    let y;
    n.forEach((g, L) => {
      v >= g && (y = L);
    }), typeof y < "u" && (T = m ? n[y] : n[y > 0 ? y - 1 : y]);
  }
  let w = 0;
  if (typeof T < "u" && (w = d.indexOf(T), w < 0 && (w = s.activeIndex - 1), r.slidesPerView === "auto" && r.slidesPerGroup === 1 && r.slidesPerGroupAuto)) {
    const y = s.slidesPerViewDynamic("previous", !0) - 1;
    w = Math.max(s.activeIndex - Math.max(y, 1), 0);
  }
  if (r.rewind && s.isBeginning) {
    const y = (M = s.params.virtual) != null && M.enabled && s.virtual ? s.virtual.slides.length - 1 : s.slides.length - 1;
    return s.slideTo(y, e, t, i);
  } else if (r.loop && s.activeIndex === 0 && r.cssMode)
    return requestAnimationFrame(() => {
      s.slideTo(w, e, t, i);
    }), !0;
  return s.slideTo(w, e, t, i);
}
function kt(e, t = !0, i) {
  const s = this;
  if (!s.destroyed)
    return typeof e > "u" && (e = s.params.speed), s.slideTo(s.activeIndex, e, t, i);
}
function Ot(e = 0, t, i = !0, s, r) {
  var A;
  typeof e == "string" && (e = parseInt(e, 10));
  const n = this;
  let d = e;
  d < 0 && (d = 0);
  const { params: o, snapGrid: a, slidesGrid: c, previousIndex: l, activeIndex: f, rtlTranslate: u, wrapperEl: v, enabled: h } = n;
  if (!h && !s && !r || n.destroyed || n.animating && o.preventInteractionOnTransition)
    return !1;
  typeof t > "u" && (t = n.params.speed);
  const m = Math.min(n.params.slidesPerGroupSkip, d);
  let T = m + Math.floor((d - m) / n.params.slidesPerGroup);
  T >= a.length && (T = a.length - 1);
  const w = -a[T];
  if (o.normalizeSlideIndex)
    for (let O = 0; O < c.length; O += 1) {
      const C = -Math.floor(w * 100), $ = Math.floor(c[O] * 100), V = Math.floor(c[O + 1] * 100);
      typeof c[O + 1] < "u" ? C >= $ && C < V - (V - $) / 2 ? d = O : C >= $ && C < V && (d = O + 1) : C >= $ && (d = O);
    }
  if (n.initialized && d !== f && (!n.allowSlideNext && (u ? w > n.translate && w > n.minTranslate() : w < n.translate && w < n.minTranslate()) || !n.allowSlidePrev && w > n.translate && w > n.maxTranslate() && (f || 0) !== d))
    return !1;
  d !== (l || 0) && i && n.emit("beforeSlideChangeStart"), n.updateProgress(w);
  let z;
  d > f ? z = "next" : d < f ? z = "prev" : z = "reset";
  const M = n.virtual && ((A = n.params.virtual) == null ? void 0 : A.enabled);
  if (!(M && r) && (u && -w === n.translate || !u && w === n.translate))
    return n.updateActiveIndex(d), o.autoHeight && n.updateAutoHeight(), n.updateSlidesClasses(), o.effect !== "slide" && n.setTranslate(w), z !== "reset" && (n.transitionStart(i, z), n.transitionEnd(i, z)), !1;
  if (o.cssMode) {
    ze(n) && n.updateActiveIndex(d);
    const O = n.isHorizontal(), C = u ? w : -w;
    return t === 0 ? (M && (n.wrapperEl.style.scrollSnapType = "none", n._immediateVirtual = !0), M && !n._cssModeVirtualInitialSet && (n.params.initialSlide ?? 0) > 0 ? (n._cssModeVirtualInitialSet = !0, requestAnimationFrame(() => {
      v[O ? "scrollLeft" : "scrollTop"] = C;
    })) : v[O ? "scrollLeft" : "scrollTop"] = C, M && requestAnimationFrame(() => {
      n.wrapperEl.style.scrollSnapType = "", n._immediateVirtual = !1;
    })) : v.scrollTo({
      [O ? "left" : "top"]: C,
      behavior: "smooth"
    }), !0;
  }
  const L = Pe().isSafari;
  return M && !r && L && n.isElement && n.virtual.update(!1, !1, d), n.setTransition(t), n.setTranslate(w), n.updateActiveIndex(d), n.updateSlidesClasses(), n.emit("beforeTransitionStart", t, s), n.transitionStart(i, z), t === 0 ? n.transitionEnd(i, z) : n.animating || (n.animating = !0, n.onSlideToWrapperTransitionEnd || (n.onSlideToWrapperTransitionEnd = function(C) {
    !n || n.destroyed || C.target === this && (n.wrapperEl.removeEventListener("transitionend", n.onSlideToWrapperTransitionEnd), n.onSlideToWrapperTransitionEnd = null, delete n.onSlideToWrapperTransitionEnd, n.transitionEnd(i, z));
  }), n.wrapperEl.addEventListener("transitionend", n.onSlideToWrapperTransitionEnd)), !0;
}
function At() {
  const e = this;
  if (e.destroyed)
    return;
  const { params: t, slidesEl: i, clickedSlide: s, clickedIndex: r } = e;
  if (s === void 0 || r === void 0)
    return;
  const n = t.slidesPerView === "auto" ? e.slidesPerViewDynamic() : t.slidesPerView;
  let d = e.getSlideIndexWhenGrid(r), o;
  const a = e.isElement ? "swiper-slide" : `.${t.slideClass}`, c = e.grid && e.params.grid && e.params.grid.rows > 1;
  if (t.loop) {
    if (e.animating)
      return;
    o = parseInt(s.getAttribute("data-swiper-slide-index"), 10), t.centeredSlides ? e.slideToLoop(o) : d > (c ? (e.slides.length - n) / 2 - (e.params.grid.rows - 1) : e.slides.length - n) ? (e.loopFix(), d = e.getSlideIndex(U(i, `${a}[data-swiper-slide-index="${o}"]`)[0]), ye(() => {
      e.slideTo(d);
    })) : e.slideTo(d);
  } else
    e.slideTo(d);
}
function Gt(e, t = !0, i, s = 0.5) {
  const r = this;
  if (r.destroyed)
    return;
  typeof e > "u" && (e = r.params.speed);
  let n = r.activeIndex;
  const d = Math.min(r.params.slidesPerGroupSkip, n), o = d + Math.floor((n - d) / r.params.slidesPerGroup), a = r.rtlTranslate ? r.translate : -r.translate;
  if (a >= r.snapGrid[o]) {
    const c = r.snapGrid[o], l = r.snapGrid[o + 1];
    a - c > (l - c) * s && (n += r.params.slidesPerGroup);
  } else {
    const c = r.snapGrid[o - 1], l = r.snapGrid[o];
    a - c <= (l - c) * s && (n -= r.params.slidesPerGroup);
  }
  return n = Math.max(n, 0), n = Math.min(n, r.slidesGrid.length - 1), r.slideTo(n, e, t, i);
}
function Vt(e = 0, t, i = !0, s) {
  var o;
  typeof e == "string" && (e = parseInt(e, 10));
  const r = this;
  if (r.destroyed)
    return;
  typeof t > "u" && (t = r.params.speed);
  const n = r.grid && r.params.grid && r.params.grid.rows > 1;
  let d = e;
  if (r.params.loop)
    if (r.virtual && ((o = r.params.virtual) != null && o.enabled))
      d = d + (r.virtual.slidesBefore ?? 0);
    else {
      let a;
      if (n) {
        const T = d * r.params.grid.rows, w = r.slides.find((z) => Number(z.getAttribute("data-swiper-slide-index")) === T);
        a = (w == null ? void 0 : w.column) ?? 0;
      } else
        a = r.getSlideIndexByData(d);
      const c = n ? Math.ceil(r.slides.length / r.params.grid.rows) : r.slides.length, { centeredSlides: l, slidesOffsetBefore: f, slidesOffsetAfter: u } = r.params, v = l || !!f || !!u;
      let h;
      r.params.slidesPerView === "auto" ? h = r.slidesPerViewDynamic() : (h = Math.ceil(parseFloat(String(r.params.slidesPerView))), v && h % 2 === 0 && (h = h + 1));
      let m = c - a < h;
      if (l) {
        const T = Math.floor(h / 2);
        m = a < T || c - 1 - a < T;
      } else v && (m = m || a < Math.ceil(h / 2));
      if (s && v && r.params.slidesPerView !== "auto" && !n && (m = !1), m) {
        const T = v ? a < r.activeIndex ? "prev" : "next" : a - r.activeIndex - 1 < r.params.slidesPerView ? "next" : "prev";
        r.loopFix({
          direction: T,
          slideTo: !0,
          activeSlideIndex: T === "next" ? a + 1 : a - c + 1,
          slideRealIndex: T === "next" ? r.realIndex : void 0
        });
      }
      if (n) {
        const T = d * r.params.grid.rows, w = r.slides.find((z) => Number(z.getAttribute("data-swiper-slide-index")) === T);
        d = (w == null ? void 0 : w.column) ?? 0;
      } else
        d = r.getSlideIndexByData(d);
    }
  return requestAnimationFrame(() => {
    r.slideTo(d, t, i, s);
  }), r;
}
var Dt = {
  slideTo: Ot,
  slideToLoop: Vt,
  slideNext: Lt,
  slidePrev: zt,
  slideReset: kt,
  slideToClosest: Gt,
  slideToClickedSlide: At
};
function _t(e, t) {
  const i = this;
  i.params.cssMode || (i.wrapperEl.style.transitionDuration = `${e}ms`, i.wrapperEl.style.transitionDelay = e === 0 ? "0ms" : ""), i.emit("setTransition", e, t);
}
function Oe({ swiper: e, runCallbacks: t, direction: i, step: s }) {
  const { activeIndex: r, previousIndex: n } = e;
  let d = i;
  d || (r > n ? d = "next" : r < n ? d = "prev" : d = "reset"), e.emit(`transition${s}`), t && d === "reset" ? e.emit(`slideResetTransition${s}`) : t && r !== n && (e.emit(`slideChangeTransition${s}`), d === "next" ? e.emit(`slideNextTransition${s}`) : e.emit(`slidePrevTransition${s}`));
}
function Bt(e = !0, t) {
  const i = this, { params: s } = i;
  i.animating = !1, !s.cssMode && (i.setTransition(0), Oe({ swiper: i, runCallbacks: e, direction: t, step: "End" }));
}
function Ft(e = !0, t) {
  const i = this, { params: s } = i;
  s.cssMode || (s.autoHeight && i.updateAutoHeight(), Oe({ swiper: i, runCallbacks: e, direction: t, step: "Start" }));
}
var Rt = {
  setTransition: _t,
  transitionStart: Ft,
  transitionEnd: Bt
};
function Nt(e = this.isHorizontal() ? "x" : "y") {
  const t = this, { params: i, rtlTranslate: s, translate: r, wrapperEl: n } = t;
  if (i.virtualTranslate)
    return s ? -r : r;
  if (i.cssMode)
    return r;
  let d = _e(n, e);
  return d += t.cssOverflowAdjustment(), s && (d = -d), d || 0;
}
function Ht() {
  return -this.snapGrid[this.snapGrid.length - 1];
}
function $t() {
  return -this.snapGrid[0];
}
function Wt(e, t) {
  const i = this, { rtlTranslate: s, params: r, wrapperEl: n, progress: d } = i;
  let o = 0, a = 0;
  const c = 0;
  i.isHorizontal() ? o = s ? -e : e : a = e, r.roundLengths && (o = Math.floor(o), a = Math.floor(a)), i.previousTranslate = i.translate, i.translate = i.isHorizontal() ? o : a, r.cssMode ? n[i.isHorizontal() ? "scrollLeft" : "scrollTop"] = i.isHorizontal() ? -o : -a : r.virtualTranslate || (i.isHorizontal() ? o -= i.cssOverflowAdjustment() : a -= i.cssOverflowAdjustment(), n.style.transform = `translate3d(${o}px, ${a}px, ${c}px)`);
  let l;
  const f = i.maxTranslate() - i.minTranslate();
  f === 0 ? l = 0 : l = (e - i.minTranslate()) / f, l !== d && i.updateProgress(e), i.emit("setTranslate", i.translate, t);
}
function jt(e = 0, t = this.params.speed, i = !0, s = !0, r) {
  const n = this, { params: d, wrapperEl: o } = n;
  if (n.animating && d.preventInteractionOnTransition)
    return !1;
  const a = n.minTranslate(), c = n.maxTranslate();
  let l;
  if (s && e > a ? l = a : s && e < c ? l = c : l = e, n.updateProgress(l), d.cssMode) {
    const f = n.isHorizontal();
    return t === 0 ? o[f ? "scrollLeft" : "scrollTop"] = -l : o.scrollTo({
      [f ? "left" : "top"]: -l,
      behavior: "smooth"
    }), !0;
  }
  return t === 0 ? (n.setTransition(0), n.setTranslate(l), i && (n.emit("beforeTransitionStart", t, r), n.emit("transitionEnd"))) : (n.setTransition(t), n.setTranslate(l), i && (n.emit("beforeTransitionStart", t, r), n.emit("transitionStart")), n.animating || (n.animating = !0, n.onTranslateToWrapperTransitionEnd || (n.onTranslateToWrapperTransitionEnd = function(u) {
    !n || n.destroyed || u.target === this && (n.wrapperEl.removeEventListener("transitionend", n.onTranslateToWrapperTransitionEnd), n.onTranslateToWrapperTransitionEnd = null, delete n.onTranslateToWrapperTransitionEnd, n.animating = !1, i && n.emit("transitionEnd"));
  }), n.wrapperEl.addEventListener("transitionend", n.onTranslateToWrapperTransitionEnd))), !0;
}
var Yt = {
  getTranslate: Nt,
  setTranslate: Wt,
  minTranslate: $t,
  maxTranslate: Ht,
  translateTo: jt
};
function Xt(e) {
  const { slidesGrid: t, params: i } = e, s = e.rtlTranslate ? e.translate : -e.translate;
  let r;
  for (let n = 0; n < t.length; n += 1)
    typeof t[n + 1] < "u" ? s >= t[n] && s < t[n + 1] - (t[n + 1] - t[n]) / 2 ? r = n : s >= t[n] && s < t[n + 1] && (r = n + 1) : s >= t[n] && (r = n);
  return i.normalizeSlideIndex && (r < 0 || typeof r > "u") && (r = 0), r;
}
function qt(e) {
  var v, h;
  const t = this, i = t.rtlTranslate ? t.translate : -t.translate, { snapGrid: s, params: r, activeIndex: n, realIndex: d, snapIndex: o } = t;
  let a = e, c;
  const l = (m) => {
    const T = t.virtual.slides;
    let w = m - (t.virtual.slidesBefore ?? 0);
    return w < 0 && (w = T.length + w), w >= T.length && (w -= T.length), w;
  };
  if (typeof a > "u" && (a = Xt(t)), s.indexOf(i) >= 0)
    c = s.indexOf(i);
  else {
    const m = Math.min(r.slidesPerGroupSkip, a);
    c = m + Math.floor((a - m) / r.slidesPerGroup);
  }
  if (c >= s.length && (c = s.length - 1), a === n && !t.params.loop) {
    c !== o && (t.snapIndex = c, t.emit("snapIndexChange"));
    return;
  }
  if (a === n && t.params.loop && t.virtual && ((v = t.params.virtual) != null && v.enabled)) {
    t.realIndex = l(a);
    return;
  }
  const f = t.grid && r.grid && r.grid.rows > 1;
  let u;
  if (t.virtual && ((h = r.virtual) != null && h.enabled))
    r.loop ? u = l(a) : u = a;
  else if (f) {
    const m = t.slides.find((w) => w.column === a);
    let T = parseInt(m.getAttribute("data-swiper-slide-index"), 10);
    Number.isNaN(T) && (T = Math.max(t.slides.indexOf(m), 0)), u = Math.floor(T / r.grid.rows);
  } else if (t.slides[a]) {
    const m = t.slides[a].getAttribute("data-swiper-slide-index");
    m ? u = parseInt(m, 10) : u = a;
  } else
    u = a;
  Object.assign(t, {
    previousSnapIndex: o,
    snapIndex: c,
    previousRealIndex: d,
    realIndex: u,
    previousIndex: n,
    activeIndex: a
  }), t.initialized && Ie(t), !t.__loopFixInProgress__ && (t.emit("activeIndexChange"), t.emit("snapIndexChange"), (t.initialized || t.params.runCallbacksOnInit) && ((t.__lastEmittedRealIndex__ ?? d) !== u && t.emit("realIndexChange"), t.emit("slideChange")), t.__lastEmittedRealIndex__ = u);
}
function Ut(e) {
  var o;
  const t = this, i = [], s = t.virtual && ((o = t.params.virtual) == null ? void 0 : o.enabled);
  let r = 0, n;
  typeof e == "number" ? t.setTransition(e) : e === !0 && t.setTransition(t.params.speed);
  const d = (a) => s ? t.slides[t.getSlideIndexByData(a)] : t.slides[a];
  if (t.params.slidesPerView !== "auto" && t.params.slidesPerView > 1)
    if (t.params.centeredSlides)
      (t.visibleSlides || []).forEach((a) => {
        i.push(a);
      });
    else
      for (n = 0; n < Math.ceil(t.params.slidesPerView); n += 1) {
        const a = t.activeIndex + n;
        if (a > t.slides.length && !s)
          break;
        const c = d(a);
        c && i.push(c);
      }
  else {
    const a = d(t.activeIndex);
    a && i.push(a);
  }
  for (n = 0; n < i.length; n += 1)
    if (typeof i[n] < "u") {
      const a = i[n].offsetHeight;
      r = a > r ? a : r;
    }
  (r || r === 0) && (t.wrapperEl.style.height = `${r}px`);
}
function Kt(e, t) {
  var o;
  const i = this, s = i.params;
  let r = e.closest(`.${s.slideClass}, swiper-slide`);
  !r && i.isElement && t && t.length > 1 && t.includes(e) && [...t.slice(t.indexOf(e) + 1, t.length)].forEach((a) => {
    !r && a.matches && a.matches(`.${s.slideClass}, swiper-slide`) && (r = a);
  });
  let n = !1, d;
  if (r) {
    for (let a = 0; a < i.slides.length; a += 1)
      if (i.slides[a] === r) {
        n = !0, d = a;
        break;
      }
  }
  if (r && n)
    i.clickedSlide = r, i.virtual && ((o = i.params.virtual) != null && o.enabled) ? i.clickedIndex = parseInt(r.getAttribute("data-swiper-slide-index"), 10) : i.clickedIndex = d;
  else {
    i.clickedSlide = void 0, i.clickedIndex = void 0;
    return;
  }
  s.slideToClickedSlide && i.clickedIndex !== void 0 && i.clickedIndex !== i.activeIndex && i.slideToClickedSlide();
}
function Zt(e) {
  const t = this;
  if (typeof e > "u") {
    const l = t.rtlTranslate ? -1 : 1;
    e = t && t.translate && t.translate * l || 0;
  }
  const i = t.params, s = t.maxTranslate() - t.minTranslate();
  let { progress: r, isBeginning: n, isEnd: d } = t, o = t.progressLoop;
  const a = n, c = d;
  if (s === 0)
    r = 0, n = !0, d = !0;
  else {
    r = (e - t.minTranslate()) / s;
    const l = Math.abs(e - t.minTranslate()) < 1, f = Math.abs(e - t.maxTranslate()) < 1;
    n = l || r <= 0, d = f || r >= 1, l && (r = 0), f && (r = 1);
  }
  if (i.loop) {
    const l = t.getSlideIndexByData(0), f = t.getSlideIndexByData(t.slides.length - 1), u = t.slidesGrid[l], v = t.slidesGrid[f], h = t.slidesGrid[t.slidesGrid.length - 1], m = Math.abs(e);
    m >= u ? o = (m - u) / h : o = (m + h - v) / h, o > 1 && (o -= 1);
  }
  Object.assign(t, {
    progress: r,
    progressLoop: o,
    isBeginning: n,
    isEnd: d
  }), (i.watchSlidesProgress || i.centeredSlides && i.autoHeight) && t.updateSlidesProgress(e), n && !a && t.emit("reachBeginning toEdge"), d && !c && t.emit("reachEnd toEdge"), (a && !n || c && !d) && t.emit("fromEdge"), t.emit("progress", r);
}
function Jt() {
  var V, D;
  const e = this;
  function t(b, S) {
    return parseFloat(b.getPropertyValue(e.getDirectionLabel(S)) || "0");
  }
  const i = e.params, { wrapperEl: s, slidesEl: r, rtlTranslate: n, wrongRTL: d } = e, o = !!(e.virtual && ((V = i.virtual) != null && V.enabled)), a = o ? e.virtual.slides.length : e.slides.length, c = U(r, `.${e.params.slideClass}, swiper-slide`), l = o ? e.virtual.slides.length : c.length;
  let f = [];
  const u = [], v = [], h = (b) => typeof b == "function" ? b.call(e) : b, m = h(i.slidesOffsetBefore), T = h(i.slidesOffsetAfter), w = e.snapGrid.length, z = e.slidesGrid.length, M = e.size - m - T;
  let y = i.spaceBetween, g = -m, L = 0, A = 0;
  if (typeof M > "u")
    return;
  typeof y == "string" && y.indexOf("%") >= 0 ? y = parseFloat(y.replace("%", "")) / 100 * M : typeof y == "string" && (y = parseFloat(y)), e.virtualSize = -y - m - T, c.forEach((b) => {
    n ? b.style.marginLeft = "" : b.style.marginRight = "", b.style.marginBottom = "", b.style.marginTop = "";
  }), i.centeredSlides && i.cssMode && (Q(s, "--swiper-centered-offset-before", ""), Q(s, "--swiper-centered-offset-after", "")), i.cssMode && (Q(s, "--swiper-slides-offset-before", `${m}px`), Q(s, "--swiper-slides-offset-after", `${T}px`));
  const O = i.grid && i.grid.rows > 1 && e.grid;
  O ? e.grid.initSlides(c) : e.grid && e.grid.unsetSlides();
  let C = 0;
  const $ = i.slidesPerView === "auto" && i.breakpoints && Object.keys(i.breakpoints).filter((b) => {
    const S = i.breakpoints[b];
    return typeof (S == null ? void 0 : S.slidesPerView) < "u";
  }).length > 0;
  for (let b = 0; b < l; b += 1) {
    C = 0;
    const S = c[b];
    if (!(S && (O && e.grid.updateSlide(b, S, c), K(S, "display") === "none"))) {
      if (o && i.slidesPerView === "auto")
        (D = i.virtual) != null && D.slidesPerViewAutoSlideSize && (C = i.virtual.slidesPerViewAutoSlideSize), C && S && (i.roundLengths && (C = Math.floor(C)), S.style[e.getDirectionLabel("width")] = `${C}px`);
      else if (i.slidesPerView === "auto") {
        $ && (S.style[e.getDirectionLabel("width")] = "");
        const I = getComputedStyle(S), R = S.style.transform, G = S.style.webkitTransform;
        if (R && (S.style.transform = "none"), G && (S.style.webkitTransform = "none"), i.roundLengths)
          C = e.isHorizontal() ? ge(S, "width") : ge(S, "height");
        else {
          const N = t(I, "width"), p = t(I, "padding-left"), x = t(I, "padding-right"), E = t(I, "margin-left"), P = t(I, "margin-right"), F = I.getPropertyValue("box-sizing");
          if (F && F === "border-box")
            C = N + E + P;
          else {
            const { clientWidth: j, offsetWidth: W } = S;
            C = N + p + x + E + P + (W - j);
          }
        }
        R && (S.style.transform = R), G && (S.style.webkitTransform = G), i.roundLengths && (C = Math.floor(C));
      } else
        C = (M - (i.slidesPerView - 1) * y) / i.slidesPerView, i.roundLengths && (C = Math.floor(C)), S && (S.style[e.getDirectionLabel("width")] = `${C}px`);
      S && (S.swiperSlideSize = C), v.push(C), i.centeredSlides ? (g = g + C / 2 + L / 2 + y, L === 0 && b !== 0 && (g = g - M / 2 - y), b === 0 && (g = g - M / 2 - y), Math.abs(g) < 1 / 1e3 && (g = 0), i.roundLengths && (g = Math.floor(g)), A % i.slidesPerGroup === 0 && f.push(g), u.push(g)) : (i.roundLengths && (g = Math.floor(g)), (A - Math.min(e.params.slidesPerGroupSkip, A)) % e.params.slidesPerGroup === 0 && f.push(g), u.push(g), g = g + C + y), e.virtualSize += C + y, L = C, A += 1;
    }
  }
  if (e.virtualSize = Math.max(e.virtualSize, M) + T, n && d && (i.effect === "slide" || i.effect === "coverflow") && (s.style.width = `${e.virtualSize + y}px`), i.setWrapperSize && (s.style[e.getDirectionLabel("width")] = `${e.virtualSize + y}px`), O && e.grid.updateWrapperSize(C, f), !i.centeredSlides) {
    const b = i.slidesPerView !== "auto" && i.slidesPerView % 1 !== 0, S = i.snapToSlideEdge && !i.loop && (i.slidesPerView === "auto" || b);
    let I = f.length;
    if (S) {
      let G;
      if (i.slidesPerView === "auto") {
        G = 1;
        let N = 0;
        for (let p = v.length - 1; p >= 0 && (N += v[p] + (p < v.length - 1 ? y : 0), N <= M); p -= 1)
          G = v.length - p;
      } else
        G = Math.floor(i.slidesPerView);
      I = Math.max(l - G, 0);
    }
    const R = [];
    for (let G = 0; G < f.length; G += 1) {
      let N = f[G];
      i.roundLengths && (N = Math.floor(N)), S ? G <= I && R.push(N) : f[G] <= e.virtualSize - M && R.push(N);
    }
    f = R, Math.floor(e.virtualSize - M) - Math.floor(f[f.length - 1]) > 1 && (S || f.push(e.virtualSize - M));
  }
  if (o && i.loop) {
    const b = v[0] + y, S = e.virtual.slidesBefore ?? 0, I = e.virtual.slidesAfter ?? 0, R = S + I;
    if (i.slidesPerGroup > 1) {
      const G = Math.ceil(R / i.slidesPerGroup), N = b * i.slidesPerGroup;
      for (let p = 0; p < G; p += 1)
        f.push(f[f.length - 1] + N);
    }
    for (let G = 0; G < R; G += 1)
      i.slidesPerGroup === 1 && f.push(f[f.length - 1] + b), u.push(u[u.length - 1] + b), e.virtualSize += b;
  }
  if (f.length === 0 && (f = [0]), y !== 0) {
    const b = e.isHorizontal() && n ? "marginLeft" : e.getDirectionLabel("marginRight");
    c.filter((S, I) => !i.cssMode || i.loop ? !0 : I !== c.length - 1).forEach((S) => {
      S.style[b] = `${y}px`;
    });
  }
  if (i.centeredSlides && i.centeredSlidesBounds) {
    let b = 0;
    v.forEach((I) => {
      b += I + (y || 0);
    }), b -= y;
    const S = b > M ? b - M : 0;
    f = f.map((I) => I <= 0 ? -m : I > S ? S + T : I);
  }
  if (i.centerInsufficientSlides) {
    let b = 0;
    if (v.forEach((S) => {
      b += S + (y || 0);
    }), b -= y, b < M) {
      const S = (M - b) / 2;
      f.forEach((I, R) => {
        f[R] = I - S;
      }), u.forEach((I, R) => {
        u[R] = I + S;
      });
    }
  }
  if (Object.assign(e, {
    slides: c,
    snapGrid: f,
    slidesGrid: u,
    slidesSizesGrid: v
  }), i.centeredSlides && i.cssMode && !i.centeredSlidesBounds) {
    Q(s, "--swiper-centered-offset-before", `${-f[0]}px`), Q(s, "--swiper-centered-offset-after", `${e.size / 2 - v[v.length - 1] / 2}px`);
    const b = -e.snapGrid[0], S = -e.slidesGrid[0];
    e.snapGrid = e.snapGrid.map((I) => I + b), e.slidesGrid = e.slidesGrid.map((I) => I + S);
  }
  if (l !== a && e.emit("slidesLengthChange"), f.length !== w && (e.params.watchOverflow && e.checkOverflow(), e.emit("snapGridLengthChange")), u.length !== z && e.emit("slidesGridLengthChange"), i.watchSlidesProgress && e.updateSlidesOffset(), e.emit("slidesUpdated"), !o && !i.cssMode && (i.effect === "slide" || i.effect === "fade")) {
    const b = `${i.containerModifierClass}backface-hidden`, S = e.el.classList.contains(b);
    l <= i.maxBackfaceHiddenSlides ? S || e.el.classList.add(b) : S && e.el.classList.remove(b);
  }
}
const ce = (e, t, i) => {
  t && !e.classList.contains(i) ? e.classList.add(i) : !t && e.classList.contains(i) && e.classList.remove(i);
};
function Qt() {
  var f;
  const e = this, { slides: t, params: i, slidesEl: s, activeIndex: r } = e, n = !!(e.virtual && ((f = i.virtual) != null && f.enabled)), d = e.grid && i.grid && i.grid.rows > 1, o = (u) => U(s, `.${i.slideClass}${u}, swiper-slide${u}`)[0];
  let a, c, l;
  if (n)
    if (i.loop) {
      const u = e.virtual.slides;
      let v = r - (e.virtual.slidesBefore ?? 0);
      v < 0 && (v = u.length + v), v >= u.length && (v -= u.length), a = o(`[data-swiper-slide-index="${v}"]`);
    } else
      a = o(`[data-swiper-slide-index="${r}"]`);
  else d ? (a = t.find((u) => u.column === r), l = t.find((u) => u.column === r + 1), c = t.find((u) => u.column === r - 1)) : a = t[r];
  a && (d || (l = $e(a, `.${i.slideClass}, swiper-slide`)[0], i.loop && !l && (l = t[0]), c = He(a, `.${i.slideClass}, swiper-slide`)[0], i.loop && !c === 0 && (c = t[t.length - 1]))), t.forEach((u) => {
    ce(u, u === a, i.slideActiveClass), ce(u, u === l, i.slideNextClass), ce(u, u === c, i.slidePrevClass);
  }), e.emitSlidesClasses();
}
function ei() {
  const e = this, t = e.slides, i = e.isElement ? e.isHorizontal() ? e.wrapperEl.offsetLeft : e.wrapperEl.offsetTop : 0;
  for (let s = 0; s < t.length; s += 1)
    t[s].swiperSlideOffset = (e.isHorizontal() ? t[s].offsetLeft : t[s].offsetTop) - i - e.cssOverflowAdjustment();
}
const Se = (e, t, i) => {
  t && !e.classList.contains(i) ? e.classList.add(i) : !t && e.classList.contains(i) && e.classList.remove(i);
};
function ti(e = this && this.translate || 0) {
  const t = this, i = t.params, { slides: s, rtlTranslate: r, snapGrid: n } = t;
  if (s.length === 0)
    return;
  typeof s[0].swiperSlideOffset > "u" && t.updateSlidesOffset();
  let d = -e;
  r && (d = e), t.visibleSlidesIndexes = [], t.visibleSlides = [];
  let o = i.spaceBetween;
  typeof o == "string" && o.indexOf("%") >= 0 ? o = parseFloat(o.replace("%", "")) / 100 * t.size : typeof o == "string" && (o = parseFloat(o));
  for (let a = 0; a < s.length; a += 1) {
    const c = s[a];
    let l = c.swiperSlideOffset ?? 0;
    i.cssMode && i.centeredSlides && (l -= s[0].swiperSlideOffset ?? 0);
    const f = c.swiperSlideSize ?? 0, u = (d + (i.centeredSlides ? t.minTranslate() : 0) - l) / (f + o), v = (d - n[0] + (i.centeredSlides ? t.minTranslate() : 0) - l) / (f + o), h = -(d - l), m = h + t.slidesSizesGrid[a], T = h >= 0 && h <= t.size - t.slidesSizesGrid[a], w = h >= 0 && h < t.size - 1 || m > 1 && m <= t.size || h <= 0 && m >= t.size;
    w && (t.visibleSlides.push(c), t.visibleSlidesIndexes.push(a)), Se(c, w, i.slideVisibleClass), Se(c, T, i.slideFullyVisibleClass), c.progress = r ? -u : u, c.originalProgress = r ? -v : v;
  }
}
var ii = {
  updateSize: ct,
  updateSlides: Jt,
  updateAutoHeight: Ut,
  updateSlidesOffset: ei,
  updateSlidesProgress: ti,
  updateProgress: Zt,
  updateSlidesClasses: Qt,
  updateActiveIndex: qt,
  updateClickedSlide: Kt
};
const si = {
  eventsEmitter: rt,
  update: ii,
  translate: Yt,
  transition: Rt,
  slide: Dt,
  loop: Mt,
  grabCursor: Tt,
  events: wt,
  breakpoints: Ze,
  checkOverflow: Qe,
  classes: st
}, he = {}, X = class X {
  constructor(...t) {
    let i, s;
    if (t.length === 1 && t[0] !== null && typeof t[0] == "object" && Object.prototype.toString.call(t[0]).slice(8, -1) === "Object" ? s = t[0] : [i, s] = t, s || (s = {}), s = Y({}, s), i && !s.el && (s.el = i), s.el && typeof s.el == "string" && typeof document < "u" && document.querySelectorAll(s.el).length > 1) {
      const o = [];
      return document.querySelectorAll(s.el).forEach((a) => {
        const c = Y({}, s, { el: a });
        o.push(new X(c));
      }), o;
    }
    const r = this;
    r.__swiper__ = !0, r.support = Ee(), r.device = Me({ userAgent: s.userAgent ?? void 0 }), r.browser = Pe(), r.eventsListeners = {}, r.eventsAnyListeners = [], r.modules = [...r.__modules__ || []], s.modules && Array.isArray(s.modules) && s.modules.forEach((o) => {
      const a = o;
      typeof a == "function" && r.modules.indexOf(a) < 0 && r.modules.push(a);
    });
    const n = {};
    r.modules.forEach((o) => {
      o({
        params: s,
        swiper: r,
        extendParams: Pt(s, n),
        on: r.on.bind(r),
        once: r.once.bind(r),
        off: r.off.bind(r),
        emit: r.emit.bind(r)
      });
    });
    const d = Y({}, Ce, n);
    if (r.params = Y({}, d, he, s), r.originalParams = Y({}, r.params), r.passedParams = Y({}, s), r.params && r.params.on) {
      const o = r.params.on;
      Object.keys(o).forEach((a) => {
        const c = o[a];
        c && r.on(a, c);
      });
    }
    return r.params && r.params.onAny && r.onAny(r.params.onAny), Object.assign(r, {
      enabled: r.params.enabled,
      el: i,
      // Classes
      classNames: [],
      // Slides
      slides: [],
      slidesGrid: [],
      snapGrid: [],
      slidesSizesGrid: [],
      // isDirection
      isHorizontal() {
        return r.params.direction === "horizontal";
      },
      isVertical() {
        return r.params.direction === "vertical";
      },
      // Indexes
      activeIndex: 0,
      realIndex: 0,
      //
      isBeginning: !0,
      isEnd: !1,
      // Props
      translate: 0,
      previousTranslate: 0,
      progress: 0,
      velocity: 0,
      animating: !1,
      cssOverflowAdjustment() {
        return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
      },
      // Locks
      allowSlideNext: r.params.allowSlideNext,
      allowSlidePrev: r.params.allowSlidePrev,
      // Touch Events
      touchEventsData: {
        isTouched: void 0,
        isMoved: void 0,
        allowTouchCallbacks: void 0,
        touchStartTime: void 0,
        isScrolling: void 0,
        currentTranslate: void 0,
        startTranslate: void 0,
        allowThresholdMove: void 0,
        // Form elements to match
        focusableElements: r.params.focusableElements,
        // Last click time
        lastClickTime: 0,
        clickTimeout: void 0,
        // Velocities
        velocities: [],
        allowMomentumBounce: void 0,
        startMoving: void 0,
        pointerId: null,
        touchId: null
      },
      // Clicks
      allowClick: !0,
      // Touches
      allowTouchMove: r.params.allowTouchMove,
      touches: {
        startX: 0,
        startY: 0,
        currentX: 0,
        currentY: 0,
        diff: 0
      },
      // Images
      imagesToLoad: [],
      imagesLoaded: 0
    }), r.emit("_swiper"), r.params.init && r.init(), r;
  }
  getDirectionLabel(t) {
    return this.isHorizontal() ? t : {
      width: "height",
      "margin-top": "margin-left",
      "margin-bottom ": "margin-right",
      "margin-left": "margin-top",
      "margin-right": "margin-bottom",
      "padding-left": "padding-top",
      "padding-right": "padding-bottom",
      marginRight: "marginBottom"
    }[t];
  }
  /**
   * !INTERNAL
   */
  isHorizontal() {
    return this.params.direction === "horizontal";
  }
  isVertical() {
    return this.params.direction === "vertical";
  }
  cssOverflowAdjustment() {
    return Math.trunc(this.translate / 2 ** 23) * 2 ** 23;
  }
  getSlideIndex(t) {
    const { slidesEl: i, params: s } = this, r = U(i, `.${s.slideClass}, swiper-slide`), n = ue(r[0]);
    return ue(t) - (n ?? 0);
  }
  getSlideIndexByData(t) {
    return this.getSlideIndex(this.slides.find((i) => Number(i.getAttribute("data-swiper-slide-index")) === t));
  }
  getSlideIndexWhenGrid(t) {
    return this.grid && this.params.grid && this.params.grid.rows > 1 && (this.params.grid.fill === "column" ? t = Math.floor(t / this.params.grid.rows) : this.params.grid.fill === "row" && (t = t % Math.ceil(this.slides.length / this.params.grid.rows))), t;
  }
  recalcSlides() {
    const { slidesEl: t, params: i } = this;
    this.slides = U(t, `.${i.slideClass}, swiper-slide`);
  }
  /**
   * Enable Swiper (if it was disabled)
   */
  enable() {
    this.enabled || (this.enabled = !0, this.params.grabCursor && this.setGrabCursor(), this.emit("enable"));
  }
  /**
   * Disable Swiper (if it was enabled). When Swiper is disabled, it will hide all navigation elements and won't respond to any events and interactions
   */
  disable() {
    this.enabled && (this.enabled = !1, this.params.grabCursor && this.unsetGrabCursor(), this.emit("disable"));
  }
  /**
   * Set Swiper translate progress (from 0 to 1). Where 0 - its initial position (offset) on first slide, and 1 - its maximum position (offset) on last slide
   *
   * @param progress Swiper translate progress (from 0 to 1).
   * @param speed Transition duration (in ms).
   */
  setProgress(t, i) {
    t = Math.min(Math.max(t, 0), 1);
    const s = this.minTranslate(), n = (this.maxTranslate() - s) * t + s;
    this.translateTo(n, typeof i > "u" ? 0 : i), this.updateActiveIndex(), this.updateSlidesClasses();
  }
  emitContainerClasses() {
    if (!this.params._emitClasses || !this.el)
      return;
    const t = this.el.className.split(" ").filter((i) => i.indexOf("swiper") === 0 || i.indexOf(this.params.containerModifierClass) === 0);
    this.emit("_containerClasses", t.join(" "));
  }
  getSlideClasses(t) {
    return this.destroyed ? "" : t.className.split(" ").filter((i) => i.indexOf("swiper-slide") === 0 || i.indexOf(this.params.slideClass) === 0).join(" ");
  }
  emitSlidesClasses() {
    if (!this.params._emitClasses || !this.el)
      return;
    const t = [];
    this.slides.forEach((i) => {
      const s = this.getSlideClasses(i);
      t.push({ slideEl: i, classNames: s }), this.emit("_slideClass", i, s);
    }), this.emit("_slideClasses", t);
  }
  /**
   * Get dynamically calculated amount of slides per view, useful only when slidesPerView set to `auto`
   */
  slidesPerViewDynamic(t = "current", i = !1) {
    const { params: s, slides: r, slidesGrid: n, slidesSizesGrid: d, size: o, activeIndex: a } = this;
    let c = 1;
    if (typeof s.slidesPerView == "number")
      return s.slidesPerView;
    if (!o)
      return c;
    if (s.centeredSlides) {
      let l = r[a] ? Math.ceil(r[a].swiperSlideSize ?? 0) : 0, f = !1;
      for (let u = a + 1; u < r.length; u += 1)
        r[u] && !f && (l += Math.ceil(r[u].swiperSlideSize ?? 0), c += 1, l > o && (f = !0));
      for (let u = a - 1; u >= 0; u -= 1)
        r[u] && !f && (l += r[u].swiperSlideSize ?? 0, c += 1, l > o && (f = !0));
    } else if (t === "current")
      for (let l = a + 1; l < r.length; l += 1)
        (i ? n[l] + d[l] - n[a] < o : n[l] - n[a] < o) && (c += 1);
    else
      for (let l = a - 1; l >= 0; l -= 1)
        n[a] - n[l] < o && (c += 1);
    return c;
  }
  /**
   * You should call it after you add/remove slides
   * manually, or after you hide/show it, or do any
   * custom DOM modifications with Swiper
   * This method also includes subcall of the following
   * methods which you can use separately:
   */
  update() {
    var d, o;
    const t = this;
    if (!t || t.destroyed)
      return;
    const { snapGrid: i, params: s } = t;
    if (s.breakpoints && t.setBreakpoint(), s.lazyPreload && [...t.el.querySelectorAll('[loading="lazy"]')].forEach((a) => {
      a.complete && pe(t, a);
    }), t.updateSize(), typeof t.size > "u") {
      t.emit("update");
      return;
    }
    t.updateSlides(), t.updateProgress(), t.updateSlidesClasses();
    function r() {
      const a = t.rtlTranslate ? t.translate * -1 : t.translate, c = Math.min(Math.max(a, t.maxTranslate()), t.minTranslate());
      t.setTranslate(c), t.updateActiveIndex(), t.updateSlidesClasses();
    }
    let n;
    if ((d = s.freeMode) != null && d.enabled && !s.cssMode)
      r(), s.autoHeight && t.updateAutoHeight();
    else {
      if ((s.slidesPerView === "auto" || s.slidesPerView > 1) && t.isEnd && !s.centeredSlides) {
        const a = t.virtual && ((o = s.virtual) != null && o.enabled) ? t.virtual.slides.length : t.slides.length;
        n = t.slideTo(a - 1, 0, !1, !0);
      } else
        n = t.slideTo(t.activeIndex, 0, !1, !0);
      n || r();
    }
    s.watchOverflow && i !== t.snapGrid && t.checkOverflow(), t.emit("update");
  }
  /**
   * Changes slider direction from horizontal to vertical and back.
   *
   * @param direction New direction. If not specified, then will automatically changed to opposite direction
   * @param needUpdate Will call swiper.update(). Default true
   */
  changeDirection(t, i = !0) {
    const s = this, r = s.params.direction;
    return t || (t = r === "horizontal" ? "vertical" : "horizontal"), t === r || t !== "horizontal" && t !== "vertical" || (s.el.classList.remove(`${s.params.containerModifierClass}${r}`), s.el.classList.add(`${s.params.containerModifierClass}${t}`), s.emitContainerClasses(), s.params.direction = t, s.rtlTranslate = t === "horizontal" && s.rtl, s.slides.forEach((n) => {
      t === "vertical" ? n.style.width = "" : n.style.height = "";
    }), s.emit("changeDirection"), i && s.update()), s;
  }
  /**
   * Changes slider language
   *
   * @param direction New direction. Should be `rtl` or `ltr`
   */
  changeLanguageDirection(t) {
    const i = this;
    i.rtl && t === "rtl" || !i.rtl && t === "ltr" || (i.rtl = t === "rtl", i.rtlTranslate = i.params.direction === "horizontal" && i.rtl, i.rtl ? (i.el.classList.add(`${i.params.containerModifierClass}rtl`), i.el.dir = "rtl") : (i.el.classList.remove(`${i.params.containerModifierClass}rtl`), i.el.dir = "ltr"), i.update());
  }
  mount(t) {
    const i = this;
    if (i.mounted)
      return !0;
    if (typeof document > "u")
      return !1;
    const s = t ?? i.params.el;
    let r = null;
    if (typeof s == "string" ? r = document.querySelector(s) : Be(s) && (r = s), !r)
      return !1;
    r.swiper = i;
    const n = r.parentNode;
    n && n.host && n.host.nodeName === i.params.swiperElementNodeName.toUpperCase() && (i.isElement = !0);
    const d = () => `.${(i.params.wrapperClass || "").trim().split(" ").join(".")}`;
    let a = r && r.shadowRoot ? r.shadowRoot.querySelector(d()) : U(r, d())[0];
    !a && i.params.createElements && (a = te("div", i.params.wrapperClass), r.append(a), U(r, `.${i.params.slideClass}`).forEach((l) => {
      a.append(l);
    }));
    const c = i.isElement ? r.parentNode.host : null;
    return Object.assign(i, {
      el: r,
      wrapperEl: a,
      slidesEl: i.isElement && !c.slideSlots ? c : a,
      hostEl: i.isElement ? c : r,
      mounted: !0,
      // RTL
      rtl: r.dir.toLowerCase() === "rtl" || K(r, "direction") === "rtl",
      rtlTranslate: i.params.direction === "horizontal" && (r.dir.toLowerCase() === "rtl" || K(r, "direction") === "rtl"),
      wrongRTL: K(a, "display") === "-webkit-box"
    }), !0;
  }
  /**
   * Initialize slider
   */
  init(t) {
    var r;
    const i = this;
    if (i.initialized || i.mount(t) === !1)
      return i;
    if (i.emit("beforeInit"), i.params.breakpoints && i.setBreakpoint(), i.addClasses(), i.updateSize(), i.updateSlides(), i.params.watchOverflow && i.checkOverflow(), i.params.grabCursor && i.enabled && i.setGrabCursor(), i.params.loop && i.virtual && ((r = i.params.virtual) != null && r.enabled) ? i.slideTo((i.params.initialSlide ?? 0) + (i.virtual.slidesBefore ?? 0), 0, i.params.runCallbacksOnInit, !1, !0) : i.slideTo(i.params.initialSlide, 0, i.params.runCallbacksOnInit, !1, !0), i.params.loop && i.loopCreate(void 0, !0), i.attachEvents(), i.params.lazyPreload) {
      const n = [
        ...i.el.querySelectorAll('[loading="lazy"]')
      ];
      i.isElement && n.push(...i.hostEl.querySelectorAll('[loading="lazy"]')), n.forEach((d) => {
        d.complete && pe(i, d);
      });
    }
    return i.initialized = !0, Ie(i), i.emit("init"), i.emit("afterInit"), i;
  }
  /**
   * Destroy slider instance and detach all events listeners
   *
   * @param deleteInstance Set it to false (by default it is true) to not to delete Swiper instance
   * @param cleanStyles Set it to true (by default it is true) and all custom styles will be removed from slides, wrapper and container.
   * Useful if you need to destroy Swiper and to init again with new options or in different direction
   */
  destroy(t = !0, i = !0) {
    const s = this, { params: r, el: n, wrapperEl: d, slides: o } = s;
    return typeof s.params > "u" || s.destroyed || (s.emit("beforeDestroy"), s.initialized = !1, s.detachEvents(), r.loop && s.loopDestroy(), i && (s.removeClasses(), n && typeof n != "string" && n.removeAttribute("style"), d && d.removeAttribute("style"), o && o.length && o.forEach((a) => {
      a.classList.remove(r.slideVisibleClass, r.slideFullyVisibleClass, r.slideActiveClass, r.slideNextClass, r.slidePrevClass), a.removeAttribute("style"), a.removeAttribute("data-swiper-slide-index");
    })), s.emit("destroy"), Object.keys(s.eventsListeners).forEach((a) => {
      s.off(a);
    }), t !== !1 && (s.el && typeof s.el != "string" && (s.el.swiper = null), De(s)), s.destroyed = !0), null;
  }
  static extendDefaults(t) {
    Y(he, t);
  }
  static installModule(t) {
    X.prototype.__modules__ || (X.prototype.__modules__ = []);
    const i = X.prototype.__modules__;
    typeof t == "function" && i.indexOf(t) < 0 && i.push(t);
  }
  static use(t) {
    return Array.isArray(t) ? (t.forEach((i) => X.installModule(i)), X) : (X.installModule(t), X);
  }
};
ne(X, "extendedDefaults"), ne(X, "defaults");
let ee = X;
Object.defineProperty(ee, "extendedDefaults", {
  get() {
    return he;
  }
});
Object.defineProperty(ee, "defaults", {
  get() {
    return Ce;
  }
});
const be = si, ri = ee.prototype;
Object.keys(be).forEach((e) => {
  const t = be[e];
  Object.keys(t).forEach((i) => {
    ri[i] = t[i];
  });
});
ee.use([Ct, It]);
function oi(e, t, i, s) {
  const r = i ?? {}, n = t ?? {};
  return e.params.createElements && Object.keys(s).forEach((d) => {
    if (!r[d] && r.auto === !0) {
      let o = U(e.el, `.${s[d]}`)[0];
      o || (o = te("div", s[d]), o.className = s[d], e.el.append(o)), r[d] = o, n[d] = o;
    }
  }), r;
}
function fe(e = "") {
  return `.${e.trim().replace(/([.:!+/()[\]#>~*^$|=,'"@{}\\])/g, "\\$1").replace(/ /g, ".")}`;
}
const Te = (e) => {
  var t;
  return !!e.virtual && !!((t = e.params.virtual) != null && t.enabled);
}, li = ({ swiper: e, extendParams: t, on: i }) => {
  t({
    a11y: {
      enabled: !0,
      notificationClass: "swiper-notification",
      prevSlideMessage: "Previous slide",
      nextSlideMessage: "Next slide",
      firstSlideMessage: "This is the first slide",
      lastSlideMessage: "This is the last slide",
      paginationBulletMessage: "Go to slide {{index}}",
      slideLabelMessage: "{{index}} / {{slidesLength}}",
      containerMessage: null,
      containerRoleDescriptionMessage: null,
      containerRole: null,
      itemRoleDescriptionMessage: null,
      slideRole: "group",
      id: null,
      scrollOnFocus: !0,
      wrapperLiveRegion: !0
    }
  }), e.a11y = {
    clicked: !1
  };
  let s = null, r = !1, n, d = (/* @__PURE__ */ new Date()).getTime();
  function o() {
    return e.params.a11y;
  }
  function a(p) {
    const x = s;
    !x || !p || je(x, p);
  }
  function c(p = 16) {
    const x = () => Math.round(16 * Math.random()).toString(16);
    return "x".repeat(p).replace(/x/g, x);
  }
  function l(p) {
    H(p).forEach((E) => {
      E.setAttribute("tabIndex", "0");
    });
  }
  function f(p) {
    H(p).forEach((E) => {
      E.setAttribute("tabIndex", "-1");
    });
  }
  function u(p, x) {
    H(p).forEach((P) => {
      P.setAttribute("role", x);
    });
  }
  function v(p, x) {
    H(p).forEach((P) => {
      P.setAttribute("aria-roledescription", x);
    });
  }
  function h(p, x) {
    H(p).forEach((P) => {
      P.setAttribute("aria-label", x);
    });
  }
  function m(p, x) {
    H(p).forEach((P) => {
      P.setAttribute("id", x);
    });
  }
  function T(p, x) {
    H(p).forEach((P) => {
      P.setAttribute("aria-live", x);
    });
  }
  function w(p) {
    H(p).forEach((E) => {
      E.setAttribute("aria-disabled", "true");
    });
  }
  function z(p) {
    H(p).forEach((E) => {
      E.removeAttribute("aria-disabled");
    });
  }
  function M(p) {
    if (p.keyCode !== 13 && p.keyCode !== 32)
      return;
    const x = o(), E = e.params.pagination, P = p.target;
    if (!(e.pagination && e.pagination.el && (P === e.pagination.el || e.pagination.el.contains(P)) && !P.matches(fe(E == null ? void 0 : E.bulletClass)))) {
      if (e.navigation && e.navigation.prevEl && e.navigation.nextEl) {
        const F = H(e.navigation.prevEl);
        H(e.navigation.nextEl).includes(P) && (e.isEnd && !e.params.loop || e.slideNext(), e.isEnd ? a(x.lastSlideMessage) : a(x.nextSlideMessage)), F.includes(P) && (e.isBeginning && !e.params.loop || e.slidePrev(), e.isBeginning ? a(x.firstSlideMessage) : a(x.prevSlideMessage));
      }
      e.pagination && P.matches(fe(E == null ? void 0 : E.bulletClass)) && P.click();
    }
  }
  function y() {
    if (e.params.loop || e.params.rewind || !e.navigation)
      return;
    const { nextEl: p, prevEl: x } = e.navigation;
    x && (e.isBeginning ? (w(x), f(x)) : (z(x), l(x))), p && (e.isEnd ? (w(p), f(p)) : (z(p), l(p)));
  }
  function g() {
    return !!(e.pagination && e.pagination.bullets && e.pagination.bullets.length);
  }
  function L() {
    const p = e.params.pagination;
    return g() && !!(p != null && p.clickable);
  }
  function A() {
    const p = o();
    if (!g())
      return;
    const x = e.params.pagination;
    e.pagination.bullets.forEach((E) => {
      x.clickable && (l(E), x.renderBullet || (u(E, "button"), h(E, p.paginationBulletMessage.replace(/\{\{index\}\}/, String((ue(E) ?? 0) + 1))))), E.matches(fe(x.bulletActiveClass)) ? E.setAttribute("aria-current", "true") : E.removeAttribute("aria-current");
    });
  }
  const O = (p, x, E) => {
    l(p), p.tagName !== "BUTTON" && (u(p, "button"), p.addEventListener("keydown", M)), h(p, E);
  }, C = (p) => {
    n && n !== p.target && !n.contains(p.target) && (r = !0), e.a11y.clicked = !0;
  }, $ = () => {
    r = !1, requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        e.destroyed || (e.a11y.clicked = !1);
      });
    });
  }, V = (p) => {
    d = (/* @__PURE__ */ new Date()).getTime();
  };
  let D = [];
  const b = () => {
    D.forEach((p) => p.removeAttribute("inert")), D = [];
  }, S = (p) => {
    var W;
    if (p.key !== "Tab" || !e.params.loop || e.destroyed)
      return;
    const x = p.target, E = (W = x == null ? void 0 : x.closest) == null ? void 0 : W.call(x, `.${e.params.slideClass}, swiper-slide`);
    if (!E || !e.slides.includes(E))
      return;
    const P = parseInt(E.getAttribute("data-swiper-slide-index") || "", 10);
    if (Number.isNaN(P))
      return;
    const F = Te(e) ? e.virtual.slides.length : e.slides.length;
    (p.shiftKey ? P === 0 : P === F - 1) && (b(), e.slides.forEach((_) => {
      _ === E || _.hasAttribute("inert") || (_.setAttribute("inert", ""), D.push(_));
    }), setTimeout(b, 0));
  }, I = (p) => {
    const x = o();
    if (e.a11y.clicked || !x.scrollOnFocus || (/* @__PURE__ */ new Date()).getTime() - d < 100)
      return;
    const P = p.target.closest(`.${e.params.slideClass}, swiper-slide`);
    if (!P || !e.slides.includes(P))
      return;
    n = P;
    const F = Te(e), j = (F ? parseInt(P.getAttribute("data-swiper-slide-index") || "0", 10) : e.slides.indexOf(P)) === e.activeIndex, W = e.params.watchSlidesProgress && e.visibleSlides && e.visibleSlides.includes(P);
    if (j || W)
      return;
    const _ = p.sourceCapabilities;
    _ && _.firesTouchEvents || (e.isHorizontal() ? e.el.scrollLeft = 0 : e.el.scrollTop = 0, requestAnimationFrame(() => {
      r || (e.params.loop ? e.slideToLoop(e.getSlideIndexWhenGrid(parseInt(P.getAttribute("data-swiper-slide-index") || "0", 10)), 0) : F ? e.slideTo(e.getSlideIndexWhenGrid(parseInt(P.getAttribute("data-swiper-slide-index") || "0", 10)), 0) : e.slideTo(e.getSlideIndexWhenGrid(e.slides.indexOf(P)), 0), r = !1);
    }));
  }, R = () => {
    const p = o();
    p.itemRoleDescriptionMessage && v(e.slides, p.itemRoleDescriptionMessage), p.slideRole && u(e.slides, p.slideRole);
    const x = e.slides.length, E = p.slideLabelMessage;
    E && e.slides.forEach((P, F) => {
      const j = e.params.loop ? parseInt(P.getAttribute("data-swiper-slide-index") || "0", 10) : F, W = E.replace(/\{\{index\}\}/, String(j + 1)).replace(/\{\{slidesLength\}\}/, String(x));
      h(P, W);
    });
  }, G = () => {
    const p = o();
    s && e.el.append(s);
    const x = e.el;
    p.containerRoleDescriptionMessage && v(x, p.containerRoleDescriptionMessage), p.containerMessage && h(x, p.containerMessage), p.containerRole && u(x, p.containerRole);
    const E = e.wrapperEl, P = String(p.id || E.getAttribute("id") || `swiper-wrapper-${c(16)}`);
    if (m(E, P), p.wrapperLiveRegion) {
      const _ = e.params.autoplay, Z = e.params.autoplay && (_ != null && _.enabled) ? "off" : "polite";
      T(E, Z);
    }
    R();
    const F = e.navigation ? e.navigation : { nextEl: void 0, prevEl: void 0 }, j = H(F.nextEl), W = H(F.prevEl);
    j && j.forEach((_) => O(_, P, p.nextSlideMessage)), W && W.forEach((_) => O(_, P, p.prevSlideMessage)), L() && H(e.pagination.el).forEach((Z) => {
      Z.addEventListener("keydown", M);
    }), document.addEventListener("visibilitychange", V), e.el.addEventListener("focus", I, !0), e.el.addEventListener("keydown", S, !0), e.el.addEventListener("pointerdown", C, !0), e.el.addEventListener("pointerup", $, !0);
  };
  function N() {
    s && s.remove();
    const p = e.navigation ? e.navigation : { nextEl: void 0, prevEl: void 0 }, x = H(p.nextEl), E = H(p.prevEl);
    x && x.forEach((P) => P.removeEventListener("keydown", M)), E && E.forEach((P) => P.removeEventListener("keydown", M)), L() && H(e.pagination.el).forEach((F) => {
      F.removeEventListener("keydown", M);
    }), document.removeEventListener("visibilitychange", V), e.el && typeof e.el != "string" && (e.el.removeEventListener("focus", I, !0), e.el.removeEventListener("keydown", S, !0), e.el.removeEventListener("pointerdown", C, !0), e.el.removeEventListener("pointerup", $, !0)), b();
  }
  i("beforeInit", () => {
    s = te("span", o().notificationClass), s.setAttribute("aria-live", "assertive"), s.setAttribute("aria-atomic", "true");
  }), i("afterInit", () => {
    o().enabled && G();
  }), i("slidesLengthChange snapGridLengthChange slidesGridLengthChange", () => {
    o().enabled && R();
  }), i("fromEdge toEdge afterInit lock unlock", () => {
    o().enabled && y();
  }), i("paginationUpdate", () => {
    o().enabled && A();
  }), i("destroy", () => {
    o().enabled && N();
  });
}, di = ':root{--swiper-theme-color: #007aff}:host{position:relative;display:block;margin-left:auto;margin-right:auto;z-index:1}.swiper{margin-left:auto;margin-right:auto;position:relative;overflow:hidden;list-style:none;padding:0;z-index:1;display:block}.swiper-vertical>.swiper-wrapper{flex-direction:column}.swiper-wrapper{position:relative;width:100%;height:100%;z-index:1;display:flex;transition-property:transform;transition-timing-function:var(--swiper-wrapper-transition-timing-function, initial);box-sizing:content-box}.swiper-android .swiper-slide,.swiper-ios .swiper-slide,.swiper-wrapper{transform:translateZ(0)}.swiper-horizontal{touch-action:pan-y}.swiper-vertical{touch-action:pan-x}.swiper-slide{flex-shrink:0;width:100%;height:100%;position:relative;transition-property:transform;display:block}.swiper-slide-invisible-blank{visibility:hidden}.swiper-autoheight,.swiper-autoheight .swiper-slide{height:auto}.swiper-autoheight .swiper-wrapper{align-items:flex-start;transition-property:transform,height}.swiper-backface-hidden .swiper-slide{transform:translateZ(0);backface-visibility:hidden}.swiper-3d.swiper-css-mode .swiper-wrapper{perspective:1200px}.swiper-3d .swiper-wrapper{transform-style:preserve-3d}.swiper-3d{perspective:1200px}.swiper-3d .swiper-slide,.swiper-3d .swiper-cube-shadow{transform-style:preserve-3d}.swiper-css-mode>.swiper-wrapper{overflow:auto;scrollbar-width:none;-ms-overflow-style:none}.swiper-css-mode>.swiper-wrapper::-webkit-scrollbar{display:none}.swiper-css-mode>.swiper-wrapper>.swiper-slide{scroll-snap-align:start start}.swiper-css-mode.swiper-horizontal>.swiper-wrapper{scroll-snap-type:x mandatory}.swiper-css-mode.swiper-horizontal>.swiper-wrapper>.swiper-slide:first-child{margin-inline-start:var(--swiper-slides-offset-before);scroll-margin-inline-start:var(--swiper-slides-offset-before)}.swiper-css-mode.swiper-horizontal>.swiper-wrapper>.swiper-slide:last-child{margin-inline-end:var(--swiper-slides-offset-after)}.swiper-css-mode.swiper-vertical>.swiper-wrapper{scroll-snap-type:y mandatory}.swiper-css-mode.swiper-vertical>.swiper-wrapper>.swiper-slide:first-child{margin-block-start:var(--swiper-slides-offset-before);scroll-margin-block-start:var(--swiper-slides-offset-before)}.swiper-css-mode.swiper-vertical>.swiper-wrapper>.swiper-slide:last-child{margin-block-end:var(--swiper-slides-offset-after)}.swiper-css-mode.swiper-free-mode>.swiper-wrapper{scroll-snap-type:none}.swiper-css-mode.swiper-free-mode>.swiper-wrapper>.swiper-slide{scroll-snap-align:none}.swiper-css-mode.swiper-centered>.swiper-wrapper:before{content:"";flex-shrink:0;order:9999}.swiper-css-mode.swiper-centered>.swiper-wrapper>.swiper-slide{scroll-snap-align:center center;scroll-snap-stop:always}.swiper-css-mode.swiper-centered.swiper-horizontal>.swiper-wrapper>.swiper-slide:first-child{margin-inline-start:var(--swiper-centered-offset-before)}.swiper-css-mode.swiper-centered.swiper-horizontal>.swiper-wrapper:before{height:100%;min-height:1px;width:var(--swiper-centered-offset-after)}.swiper-css-mode.swiper-centered.swiper-vertical>.swiper-wrapper>.swiper-slide:first-child{margin-block-start:var(--swiper-centered-offset-before)}.swiper-css-mode.swiper-centered.swiper-vertical>.swiper-wrapper:before{width:100%;min-width:1px;height:var(--swiper-centered-offset-after)}.swiper-3d .swiper-slide-shadow,.swiper-3d .swiper-slide-shadow-left,.swiper-3d .swiper-slide-shadow-right,.swiper-3d .swiper-slide-shadow-top,.swiper-3d .swiper-slide-shadow-bottom{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:10}.swiper-3d .swiper-slide-shadow{background:#00000026}.swiper-3d .swiper-slide-shadow-left{background-image:linear-gradient(to left,#00000080,#0000)}.swiper-3d .swiper-slide-shadow-right{background-image:linear-gradient(to right,#00000080,#0000)}.swiper-3d .swiper-slide-shadow-top{background-image:linear-gradient(to top,#00000080,#0000)}.swiper-3d .swiper-slide-shadow-bottom{background-image:linear-gradient(to bottom,#00000080,#0000)}.swiper-lazy-preloader{width:42px;height:42px;position:absolute;left:50%;top:50%;margin-left:-21px;margin-top:-21px;z-index:10;transform-origin:50%;box-sizing:border-box;border:4px solid var(--swiper-preloader-color, var(--swiper-theme-color));border-radius:50%;border-top-color:transparent}.swiper:not(.swiper-watch-progress) .swiper-lazy-preloader,.swiper-watch-progress .swiper-slide-visible .swiper-lazy-preloader{animation:swiper-preloader-spin 1s infinite linear}.swiper-lazy-preloader-white{--swiper-preloader-color: #fff}.swiper-lazy-preloader-black{--swiper-preloader-color: #000}@keyframes swiper-preloader-spin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}', ci = ".swiper .swiper-notification{position:absolute;left:0;top:0;pointer-events:none;opacity:0;z-index:-1000}";
export {
  li as A,
  ee as S,
  oi as a,
  fe as b,
  Ve as c,
  te as d,
  ai as e,
  di as f,
  ci as g,
  We as h,
  ge as i,
  ue as j,
  H as m,
  ye as n,
  je as s
};
