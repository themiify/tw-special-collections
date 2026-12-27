import { css as ml, LitElement as vl, nothing as Lr, html as er } from "lit";
import { property as yl } from "lit/decorators.js";
import { styleMap as xl } from "lit/directives/style-map.js";
function rr(a) {
  if (a === void 0)
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return a;
}
function jo(a, t) {
  a.prototype = Object.create(t.prototype), a.prototype.constructor = a, a.__proto__ = t;
}
/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Te = {
  autoSleep: 120,
  force3D: "auto",
  nullTargetWarn: 1,
  units: {
    lineHeight: ""
  }
}, Zi = {
  duration: 0.5,
  overwrite: !1,
  delay: 0
}, Bs, It, at, Re = 1e8, et = 1 / Re, ms = Math.PI * 2, bl = ms / 4, wl = 0, Qo = Math.sqrt, Tl = Math.cos, Sl = Math.sin, At = function(t) {
  return typeof t == "string";
}, gt = function(t) {
  return typeof t == "function";
}, ar = function(t) {
  return typeof t == "number";
}, Ys = function(t) {
  return typeof t > "u";
}, Ke = function(t) {
  return typeof t == "object";
}, le = function(t) {
  return t !== !1;
}, $s = function() {
  return typeof window < "u";
}, pn = function(t) {
  return gt(t) || At(t);
}, Zo = typeof ArrayBuffer == "function" && ArrayBuffer.isView || function() {
}, Ht = Array.isArray, kl = /random\([^)]+\)/g, Cl = /,\s*/g, ho = /(?:-?\.?\d|\.)+/gi, Jo = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g, fi = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g, rs = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi, ta = /[+-]=-?[.\d]+/, Pl = /[^,'"\[\]\s]+/gi, Ol = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i, ft, Ue, vs, Xs, Se = {}, In = {}, ea, ra = function(t) {
  return (In = xi(t, Se)) && he;
}, Us = function(t, r) {
  return console.warn("Invalid property", t, "set to", r, "Missing plugin? gsap.registerPlugin()");
}, Ji = function(t, r) {
  return !r && console.warn(t);
}, ia = function(t, r) {
  return t && (Se[t] = r) && In && (In[t] = r) || Se;
}, tn = function() {
  return 0;
}, Ml = {
  suppressEvents: !0,
  isStart: !0,
  kill: !1
}, On = {
  suppressEvents: !0,
  kill: !1
}, Rl = {
  suppressEvents: !0
}, Vs = {}, wr = [], ys = {}, na, ve = {}, is = {}, _o = 30, Mn = [], Ws = "", qs = function(t) {
  var r = t[0], e, i;
  if (Ke(r) || gt(r) || (t = [t]), !(e = (r._gsap || {}).harness)) {
    for (i = Mn.length; i-- && !Mn[i].targetTest(r); )
      ;
    e = Mn[i];
  }
  for (i = t.length; i--; )
    t[i] && (t[i]._gsap || (t[i]._gsap = new Ca(t[i], e))) || t.splice(i, 1);
  return t;
}, Vr = function(t) {
  return t._gsap || qs(De(t))[0]._gsap;
}, sa = function(t, r, e) {
  return (e = t[r]) && gt(e) ? t[r]() : Ys(e) && t.getAttribute && t.getAttribute(r) || e;
}, ue = function(t, r) {
  return (t = t.split(",")).forEach(r) || t;
}, xt = function(t) {
  return Math.round(t * 1e5) / 1e5 || 0;
}, ut = function(t) {
  return Math.round(t * 1e7) / 1e7 || 0;
}, di = function(t, r) {
  var e = r.charAt(0), i = parseFloat(r.substr(2));
  return t = parseFloat(t), e === "+" ? t + i : e === "-" ? t - i : e === "*" ? t * i : t / i;
}, Dl = function(t, r) {
  for (var e = r.length, i = 0; t.indexOf(r[i]) < 0 && ++i < e; )
    ;
  return i < e;
}, Nn = function() {
  var t = wr.length, r = wr.slice(0), e, i;
  for (ys = {}, wr.length = 0, e = 0; e < t; e++)
    i = r[e], i && i._lazy && (i.render(i._lazy[0], i._lazy[1], !0)._lazy = 0);
}, Gs = function(t) {
  return !!(t._initted || t._startAt || t.add);
}, oa = function(t, r, e, i) {
  wr.length && !It && Nn(), t.render(r, e, !!(It && r < 0 && Gs(t))), wr.length && !It && Nn();
}, aa = function(t) {
  var r = parseFloat(t);
  return (r || r === 0) && (t + "").match(Pl).length < 2 ? r : At(t) ? t.trim() : t;
}, la = function(t) {
  return t;
}, ke = function(t, r) {
  for (var e in r)
    e in t || (t[e] = r[e]);
  return t;
}, Al = function(t) {
  return function(r, e) {
    for (var i in e)
      i in r || i === "duration" && t || i === "ease" || (r[i] = e[i]);
  };
}, xi = function(t, r) {
  for (var e in r)
    t[e] = r[e];
  return t;
}, po = function a(t, r) {
  for (var e in r)
    e !== "__proto__" && e !== "constructor" && e !== "prototype" && (t[e] = Ke(r[e]) ? a(t[e] || (t[e] = {}), r[e]) : r[e]);
  return t;
}, Bn = function(t, r) {
  var e = {}, i;
  for (i in t)
    i in r || (e[i] = t[i]);
  return e;
}, $i = function(t) {
  var r = t.parent || ft, e = t.keyframes ? Al(Ht(t.keyframes)) : ke;
  if (le(t.inherit))
    for (; r; )
      e(t, r.vars.defaults), r = r.parent || r._dp;
  return t;
}, El = function(t, r) {
  for (var e = t.length, i = e === r.length; i && e-- && t[e] === r[e]; )
    ;
  return e < 0;
}, ua = function(t, r, e, i, n) {
  var s = t[i], o;
  if (n)
    for (o = r[n]; s && s[n] > o; )
      s = s._prev;
  return s ? (r._next = s._next, s._next = r) : (r._next = t[e], t[e] = r), r._next ? r._next._prev = r : t[i] = r, r._prev = s, r.parent = r._dp = t, r;
}, Qn = function(t, r, e, i) {
  e === void 0 && (e = "_first"), i === void 0 && (i = "_last");
  var n = r._prev, s = r._next;
  n ? n._next = s : t[e] === r && (t[e] = s), s ? s._prev = n : t[i] === r && (t[i] = n), r._next = r._prev = r.parent = null;
}, Cr = function(t, r) {
  t.parent && (!r || t.parent.autoRemoveChildren) && t.parent.remove && t.parent.remove(t), t._act = 0;
}, Wr = function(t, r) {
  if (t && (!r || r._end > t._dur || r._start < 0))
    for (var e = t; e; )
      e._dirty = 1, e = e.parent;
  return t;
}, zl = function(t) {
  for (var r = t.parent; r && r.parent; )
    r._dirty = 1, r.totalDuration(), r = r.parent;
  return t;
}, xs = function(t, r, e, i) {
  return t._startAt && (It ? t._startAt.revert(On) : t.vars.immediateRender && !t.vars.autoRevert || t._startAt.render(r, !0, i));
}, Fl = function a(t) {
  return !t || t._ts && a(t.parent);
}, go = function(t) {
  return t._repeat ? bi(t._tTime, t = t.duration() + t._rDelay) * t : 0;
}, bi = function(t, r) {
  var e = Math.floor(t = ut(t / r));
  return t && e === t ? e - 1 : e;
}, Yn = function(t, r) {
  return (t - r._start) * r._ts + (r._ts >= 0 ? 0 : r._dirty ? r.totalDuration() : r._tDur);
}, Zn = function(t) {
  return t._end = ut(t._start + (t._tDur / Math.abs(t._ts || t._rts || et) || 0));
}, Jn = function(t, r) {
  var e = t._dp;
  return e && e.smoothChildTiming && t._ts && (t._start = ut(e._time - (t._ts > 0 ? r / t._ts : ((t._dirty ? t.totalDuration() : t._tDur) - r) / -t._ts)), Zn(t), e._dirty || Wr(e, t)), t;
}, fa = function(t, r) {
  var e;
  if ((r._time || !r._dur && r._initted || r._start < t._time && (r._dur || !r.add)) && (e = Yn(t.rawTime(), r), (!r._dur || cn(0, r.totalDuration(), e) - r._tTime > et) && r.render(e, !0)), Wr(t, r)._dp && t._initted && t._time >= t._dur && t._ts) {
    if (t._dur < t.duration())
      for (e = t; e._dp; )
        e.rawTime() >= 0 && e.totalTime(e._tTime), e = e._dp;
    t._zTime = -et;
  }
}, We = function(t, r, e, i) {
  return r.parent && Cr(r), r._start = ut((ar(e) ? e : !e && $n(r) && (!t._last || t._last._start >= t._time) ? t._last ? t._last._start : t._time : e || t !== ft ? Pe(t, e, r) : t._time) + r._delay), r._end = ut(r._start + (r.totalDuration() / Math.abs(r.timeScale()) || 0)), ua(t, r, "_first", "_last", t._sort ? "_start" : 0), $n(r) || (t._recent = r), i || fa(t, r), t._ts < 0 && Jn(t, t._tTime), t;
}, ca = function(t, r) {
  return (Se.ScrollTrigger || Us("scrollTrigger", r)) && Se.ScrollTrigger.create(r, t);
}, ha = function(t, r, e, i, n) {
  if (Ks(t, r, n), !t._initted)
    return 1;
  if (!e && t._pt && !It && (t._dur && t.vars.lazy !== !1 || !t._dur && t.vars.lazy) && na !== xe.frame)
    return wr.push(t), t._lazy = [n, i], 1;
}, Ll = function a(t) {
  var r = t.parent;
  return r && r._ts && r._initted && !r._lock && (r.rawTime() < 0 || a(r));
}, $n = function(t) {
  var r = t.data;
  return r === "isFromStart" || r === "isStart";
}, Il = function(t, r, e, i) {
  var n = t.ratio, s = r < 0 || !r && (!t._start && Ll(t) && !(!t._initted && $n(t)) || (t._ts < 0 || t._dp._ts < 0) && !$n(t)) ? 0 : 1, o = t._rDelay, l = 0, u, f, d;
  if (o && t._repeat && (l = cn(0, t._tDur, r), f = bi(l, o), t._yoyo && f & 1 && (s = 1 - s), f !== bi(t._tTime, o) && (n = 1 - s, t.vars.repeatRefresh && t._initted && t.invalidate())), s !== n || It || i || t._zTime === et || !r && t._zTime) {
    if (!t._initted && ha(t, r, i, e, l))
      return;
    for (d = t._zTime, t._zTime = r || (e ? et : 0), e || (e = r && !d), t.ratio = s, t._from && (s = 1 - s), t._time = 0, t._tTime = l, u = t._pt; u; )
      u.r(s, u.d), u = u._next;
    r < 0 && xs(t, r, e, !0), t._onUpdate && !e && be(t, "onUpdate"), l && t._repeat && !e && t.parent && be(t, "onRepeat"), (r >= t._tDur || r < 0) && t.ratio === s && (s && Cr(t, 1), !e && !It && (be(t, s ? "onComplete" : "onReverseComplete", !0), t._prom && t._prom()));
  } else t._zTime || (t._zTime = r);
}, Nl = function(t, r, e) {
  var i;
  if (e > r)
    for (i = t._first; i && i._start <= e; ) {
      if (i.data === "isPause" && i._start > r)
        return i;
      i = i._next;
    }
  else
    for (i = t._last; i && i._start >= e; ) {
      if (i.data === "isPause" && i._start < r)
        return i;
      i = i._prev;
    }
}, wi = function(t, r, e, i) {
  var n = t._repeat, s = ut(r) || 0, o = t._tTime / t._tDur;
  return o && !i && (t._time *= s / t._dur), t._dur = s, t._tDur = n ? n < 0 ? 1e10 : ut(s * (n + 1) + t._rDelay * n) : s, o > 0 && !i && Jn(t, t._tTime = t._tDur * o), t.parent && Zn(t), e || Wr(t.parent, t), t;
}, mo = function(t) {
  return t instanceof oe ? Wr(t) : wi(t, t._dur);
}, Bl = {
  _start: 0,
  endTime: tn,
  totalDuration: tn
}, Pe = function a(t, r, e) {
  var i = t.labels, n = t._recent || Bl, s = t.duration() >= Re ? n.endTime(!1) : t._dur, o, l, u;
  return At(r) && (isNaN(r) || r in i) ? (l = r.charAt(0), u = r.substr(-1) === "%", o = r.indexOf("="), l === "<" || l === ">" ? (o >= 0 && (r = r.replace(/=/, "")), (l === "<" ? n._start : n.endTime(n._repeat >= 0)) + (parseFloat(r.substr(1)) || 0) * (u ? (o < 0 ? n : e).totalDuration() / 100 : 1)) : o < 0 ? (r in i || (i[r] = s), i[r]) : (l = parseFloat(r.charAt(o - 1) + r.substr(o + 1)), u && e && (l = l / 100 * (Ht(e) ? e[0] : e).totalDuration()), o > 1 ? a(t, r.substr(0, o - 1), e) + l : s + l)) : r == null ? s : +r;
}, Xi = function(t, r, e) {
  var i = ar(r[1]), n = (i ? 2 : 1) + (t < 2 ? 0 : 1), s = r[n], o, l;
  if (i && (s.duration = r[1]), s.parent = e, t) {
    for (o = s, l = e; l && !("immediateRender" in o); )
      o = l.vars.defaults || {}, l = le(l.vars.inherit) && l.parent;
    s.immediateRender = le(o.immediateRender), t < 2 ? s.runBackwards = 1 : s.startAt = r[n - 1];
  }
  return new St(r[0], s, r[n + 1]);
}, Rr = function(t, r) {
  return t || t === 0 ? r(t) : r;
}, cn = function(t, r, e) {
  return e < t ? t : e > r ? r : e;
}, qt = function(t, r) {
  return !At(t) || !(r = Ol.exec(t)) ? "" : r[1];
}, Yl = function(t, r, e) {
  return Rr(e, function(i) {
    return cn(t, r, i);
  });
}, bs = [].slice, da = function(t, r) {
  return t && Ke(t) && "length" in t && (!r && !t.length || t.length - 1 in t && Ke(t[0])) && !t.nodeType && t !== Ue;
}, $l = function(t, r, e) {
  return e === void 0 && (e = []), t.forEach(function(i) {
    var n;
    return At(i) && !r || da(i, 1) ? (n = e).push.apply(n, De(i)) : e.push(i);
  }) || e;
}, De = function(t, r, e) {
  return at && !r && at.selector ? at.selector(t) : At(t) && !e && (vs || !Ti()) ? bs.call((r || Xs).querySelectorAll(t), 0) : Ht(t) ? $l(t, e) : da(t) ? bs.call(t, 0) : t ? [t] : [];
}, ws = function(t) {
  return t = De(t)[0] || Ji("Invalid scope") || {}, function(r) {
    var e = t.current || t.nativeElement || t;
    return De(r, e.querySelectorAll ? e : e === t ? Ji("Invalid scope") || Xs.createElement("div") : t);
  };
}, _a = function(t) {
  return t.sort(function() {
    return 0.5 - Math.random();
  });
}, pa = function(t) {
  if (gt(t))
    return t;
  var r = Ke(t) ? t : {
    each: t
  }, e = qr(r.ease), i = r.from || 0, n = parseFloat(r.base) || 0, s = {}, o = i > 0 && i < 1, l = isNaN(i) || o, u = r.axis, f = i, d = i;
  return At(i) ? f = d = {
    center: 0.5,
    edges: 0.5,
    end: 1
  }[i] || 0 : !o && l && (f = i[0], d = i[1]), function(_, c, p) {
    var h = (p || r).length, m = s[h], w, b, S, x, T, O, y, P, C;
    if (!m) {
      if (C = r.grid === "auto" ? 0 : (r.grid || [1, Re])[1], !C) {
        for (y = -Re; y < (y = p[C++].getBoundingClientRect().left) && C < h; )
          ;
        C < h && C--;
      }
      for (m = s[h] = [], w = l ? Math.min(C, h) * f - 0.5 : i % C, b = C === Re ? 0 : l ? h * d / C - 0.5 : i / C | 0, y = 0, P = Re, O = 0; O < h; O++)
        S = O % C - w, x = b - (O / C | 0), m[O] = T = u ? Math.abs(u === "y" ? x : S) : Qo(S * S + x * x), T > y && (y = T), T < P && (P = T);
      i === "random" && _a(m), m.max = y - P, m.min = P, m.v = h = (parseFloat(r.amount) || parseFloat(r.each) * (C > h ? h - 1 : u ? u === "y" ? h / C : C : Math.max(C, h / C)) || 0) * (i === "edges" ? -1 : 1), m.b = h < 0 ? n - h : n, m.u = qt(r.amount || r.each) || 0, e = e && h < 0 ? tu(e) : e;
    }
    return h = (m[_] - m.min) / m.max || 0, ut(m.b + (e ? e(h) : h) * m.v) + m.u;
  };
}, Ts = function(t) {
  var r = Math.pow(10, ((t + "").split(".")[1] || "").length);
  return function(e) {
    var i = ut(Math.round(parseFloat(e) / t) * t * r);
    return (i - i % 1) / r + (ar(e) ? 0 : qt(e));
  };
}, ga = function(t, r) {
  var e = Ht(t), i, n;
  return !e && Ke(t) && (i = e = t.radius || Re, t.values ? (t = De(t.values), (n = !ar(t[0])) && (i *= i)) : t = Ts(t.increment)), Rr(r, e ? gt(t) ? function(s) {
    return n = t(s), Math.abs(n - s) <= i ? n : s;
  } : function(s) {
    for (var o = parseFloat(n ? s.x : s), l = parseFloat(n ? s.y : 0), u = Re, f = 0, d = t.length, _, c; d--; )
      n ? (_ = t[d].x - o, c = t[d].y - l, _ = _ * _ + c * c) : _ = Math.abs(t[d] - o), _ < u && (u = _, f = d);
    return f = !i || u <= i ? t[f] : s, n || f === s || ar(s) ? f : f + qt(s);
  } : Ts(t));
}, ma = function(t, r, e, i) {
  return Rr(Ht(t) ? !r : e === !0 ? !!(e = 0) : !i, function() {
    return Ht(t) ? t[~~(Math.random() * t.length)] : (e = e || 1e-5) && (i = e < 1 ? Math.pow(10, (e + "").length - 2) : 1) && Math.floor(Math.round((t - e / 2 + Math.random() * (r - t + e * 0.99)) / e) * e * i) / i;
  });
}, Xl = function() {
  for (var t = arguments.length, r = new Array(t), e = 0; e < t; e++)
    r[e] = arguments[e];
  return function(i) {
    return r.reduce(function(n, s) {
      return s(n);
    }, i);
  };
}, Ul = function(t, r) {
  return function(e) {
    return t(parseFloat(e)) + (r || qt(e));
  };
}, Vl = function(t, r, e) {
  return ya(t, r, 0, 1, e);
}, va = function(t, r, e) {
  return Rr(e, function(i) {
    return t[~~r(i)];
  });
}, Wl = function a(t, r, e) {
  var i = r - t;
  return Ht(t) ? va(t, a(0, t.length), r) : Rr(e, function(n) {
    return (i + (n - t) % i) % i + t;
  });
}, ql = function a(t, r, e) {
  var i = r - t, n = i * 2;
  return Ht(t) ? va(t, a(0, t.length - 1), r) : Rr(e, function(s) {
    return s = (n + (s - t) % n) % n || 0, t + (s > i ? n - s : s);
  });
}, en = function(t) {
  return t.replace(kl, function(r) {
    var e = r.indexOf("[") + 1, i = r.substring(e || 7, e ? r.indexOf("]") : r.length - 1).split(Cl);
    return ma(e ? i : +i[0], e ? 0 : +i[1], +i[2] || 1e-5);
  });
}, ya = function(t, r, e, i, n) {
  var s = r - t, o = i - e;
  return Rr(n, function(l) {
    return e + ((l - t) / s * o || 0);
  });
}, Gl = function a(t, r, e, i) {
  var n = isNaN(t + r) ? 0 : function(c) {
    return (1 - c) * t + c * r;
  };
  if (!n) {
    var s = At(t), o = {}, l, u, f, d, _;
    if (e === !0 && (i = 1) && (e = null), s)
      t = {
        p: t
      }, r = {
        p: r
      };
    else if (Ht(t) && !Ht(r)) {
      for (f = [], d = t.length, _ = d - 2, u = 1; u < d; u++)
        f.push(a(t[u - 1], t[u]));
      d--, n = function(p) {
        p *= d;
        var h = Math.min(_, ~~p);
        return f[h](p - h);
      }, e = r;
    } else i || (t = xi(Ht(t) ? [] : {}, t));
    if (!f) {
      for (l in r)
        Hs.call(o, t, l, "get", r[l]);
      n = function(p) {
        return Zs(p, o) || (s ? t.p : t);
      };
    }
  }
  return Rr(e, n);
}, vo = function(t, r, e) {
  var i = t.labels, n = Re, s, o, l;
  for (s in i)
    o = i[s] - r, o < 0 == !!e && o && n > (o = Math.abs(o)) && (l = s, n = o);
  return l;
}, be = function(t, r, e) {
  var i = t.vars, n = i[r], s = at, o = t._ctx, l, u, f;
  if (n)
    return l = i[r + "Params"], u = i.callbackScope || t, e && wr.length && Nn(), o && (at = o), f = l ? n.apply(u, l) : n.call(u), at = s, f;
}, Ei = function(t) {
  return Cr(t), t.scrollTrigger && t.scrollTrigger.kill(!!It), t.progress() < 1 && be(t, "onInterrupt"), t;
}, ci, xa = [], ba = function(t) {
  if (t)
    if (t = !t.name && t.default || t, $s() || t.headless) {
      var r = t.name, e = gt(t), i = r && !e && t.init ? function() {
        this._props = [];
      } : t, n = {
        init: tn,
        render: Zs,
        add: Hs,
        kill: fu,
        modifier: uu,
        rawVars: 0
      }, s = {
        targetTest: 0,
        get: 0,
        getSetter: Qs,
        aliases: {},
        register: 0
      };
      if (Ti(), t !== i) {
        if (ve[r])
          return;
        ke(i, ke(Bn(t, n), s)), xi(i.prototype, xi(n, Bn(t, s))), ve[i.prop = r] = i, t.targetTest && (Mn.push(i), Vs[r] = 1), r = (r === "css" ? "CSS" : r.charAt(0).toUpperCase() + r.substr(1)) + "Plugin";
      }
      ia(r, i), t.register && t.register(he, i, fe);
    } else
      xa.push(t);
}, nt = 255, zi = {
  aqua: [0, nt, nt],
  lime: [0, nt, 0],
  silver: [192, 192, 192],
  black: [0, 0, 0],
  maroon: [128, 0, 0],
  teal: [0, 128, 128],
  blue: [0, 0, nt],
  navy: [0, 0, 128],
  white: [nt, nt, nt],
  olive: [128, 128, 0],
  yellow: [nt, nt, 0],
  orange: [nt, 165, 0],
  gray: [128, 128, 128],
  purple: [128, 0, 128],
  green: [0, 128, 0],
  red: [nt, 0, 0],
  pink: [nt, 192, 203],
  cyan: [0, nt, nt],
  transparent: [nt, nt, nt, 0]
}, ns = function(t, r, e) {
  return t += t < 0 ? 1 : t > 1 ? -1 : 0, (t * 6 < 1 ? r + (e - r) * t * 6 : t < 0.5 ? e : t * 3 < 2 ? r + (e - r) * (2 / 3 - t) * 6 : r) * nt + 0.5 | 0;
}, wa = function(t, r, e) {
  var i = t ? ar(t) ? [t >> 16, t >> 8 & nt, t & nt] : 0 : zi.black, n, s, o, l, u, f, d, _, c, p;
  if (!i) {
    if (t.substr(-1) === "," && (t = t.substr(0, t.length - 1)), zi[t])
      i = zi[t];
    else if (t.charAt(0) === "#") {
      if (t.length < 6 && (n = t.charAt(1), s = t.charAt(2), o = t.charAt(3), t = "#" + n + n + s + s + o + o + (t.length === 5 ? t.charAt(4) + t.charAt(4) : "")), t.length === 9)
        return i = parseInt(t.substr(1, 6), 16), [i >> 16, i >> 8 & nt, i & nt, parseInt(t.substr(7), 16) / 255];
      t = parseInt(t.substr(1), 16), i = [t >> 16, t >> 8 & nt, t & nt];
    } else if (t.substr(0, 3) === "hsl") {
      if (i = p = t.match(ho), !r)
        l = +i[0] % 360 / 360, u = +i[1] / 100, f = +i[2] / 100, s = f <= 0.5 ? f * (u + 1) : f + u - f * u, n = f * 2 - s, i.length > 3 && (i[3] *= 1), i[0] = ns(l + 1 / 3, n, s), i[1] = ns(l, n, s), i[2] = ns(l - 1 / 3, n, s);
      else if (~t.indexOf("="))
        return i = t.match(Jo), e && i.length < 4 && (i[3] = 1), i;
    } else
      i = t.match(ho) || zi.transparent;
    i = i.map(Number);
  }
  return r && !p && (n = i[0] / nt, s = i[1] / nt, o = i[2] / nt, d = Math.max(n, s, o), _ = Math.min(n, s, o), f = (d + _) / 2, d === _ ? l = u = 0 : (c = d - _, u = f > 0.5 ? c / (2 - d - _) : c / (d + _), l = d === n ? (s - o) / c + (s < o ? 6 : 0) : d === s ? (o - n) / c + 2 : (n - s) / c + 4, l *= 60), i[0] = ~~(l + 0.5), i[1] = ~~(u * 100 + 0.5), i[2] = ~~(f * 100 + 0.5)), e && i.length < 4 && (i[3] = 1), i;
}, Ta = function(t) {
  var r = [], e = [], i = -1;
  return t.split(Tr).forEach(function(n) {
    var s = n.match(fi) || [];
    r.push.apply(r, s), e.push(i += s.length + 1);
  }), r.c = e, r;
}, yo = function(t, r, e) {
  var i = "", n = (t + i).match(Tr), s = r ? "hsla(" : "rgba(", o = 0, l, u, f, d;
  if (!n)
    return t;
  if (n = n.map(function(_) {
    return (_ = wa(_, r, 1)) && s + (r ? _[0] + "," + _[1] + "%," + _[2] + "%," + _[3] : _.join(",")) + ")";
  }), e && (f = Ta(t), l = e.c, l.join(i) !== f.c.join(i)))
    for (u = t.replace(Tr, "1").split(fi), d = u.length - 1; o < d; o++)
      i += u[o] + (~l.indexOf(o) ? n.shift() || s + "0,0,0,0)" : (f.length ? f : n.length ? n : e).shift());
  if (!u)
    for (u = t.split(Tr), d = u.length - 1; o < d; o++)
      i += u[o] + n[o];
  return i + u[d];
}, Tr = function() {
  var a = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", t;
  for (t in zi)
    a += "|" + t + "\\b";
  return new RegExp(a + ")", "gi");
}(), Hl = /hsl[a]?\(/, Sa = function(t) {
  var r = t.join(" "), e;
  if (Tr.lastIndex = 0, Tr.test(r))
    return e = Hl.test(r), t[1] = yo(t[1], e), t[0] = yo(t[0], e, Ta(t[1])), !0;
}, rn, xe = function() {
  var a = Date.now, t = 500, r = 33, e = a(), i = e, n = 1e3 / 240, s = n, o = [], l, u, f, d, _, c, p = function h(m) {
    var w = a() - i, b = m === !0, S, x, T, O;
    if ((w > t || w < 0) && (e += w - r), i += w, T = i - e, S = T - s, (S > 0 || b) && (O = ++d.frame, _ = T - d.time * 1e3, d.time = T = T / 1e3, s += S + (S >= n ? 0 : n - S), x = 1), b || (l = u(h)), x)
      for (c = 0; c < o.length; c++)
        o[c](T, _, O, m);
  };
  return d = {
    time: 0,
    frame: 0,
    tick: function() {
      p(!0);
    },
    deltaRatio: function(m) {
      return _ / (1e3 / (m || 60));
    },
    wake: function() {
      ea && (!vs && $s() && (Ue = vs = window, Xs = Ue.document || {}, Se.gsap = he, (Ue.gsapVersions || (Ue.gsapVersions = [])).push(he.version), ra(In || Ue.GreenSockGlobals || !Ue.gsap && Ue || {}), xa.forEach(ba)), f = typeof requestAnimationFrame < "u" && requestAnimationFrame, l && d.sleep(), u = f || function(m) {
        return setTimeout(m, s - d.time * 1e3 + 1 | 0);
      }, rn = 1, p(2));
    },
    sleep: function() {
      (f ? cancelAnimationFrame : clearTimeout)(l), rn = 0, u = tn;
    },
    lagSmoothing: function(m, w) {
      t = m || 1 / 0, r = Math.min(w || 33, t);
    },
    fps: function(m) {
      n = 1e3 / (m || 240), s = d.time * 1e3 + n;
    },
    add: function(m, w, b) {
      var S = w ? function(x, T, O, y) {
        m(x, T, O, y), d.remove(S);
      } : m;
      return d.remove(m), o[b ? "unshift" : "push"](S), Ti(), S;
    },
    remove: function(m, w) {
      ~(w = o.indexOf(m)) && o.splice(w, 1) && c >= w && c--;
    },
    _listeners: o
  }, d;
}(), Ti = function() {
  return !rn && xe.wake();
}, G = {}, Kl = /^[\d.\-M][\d.\-,\s]/, jl = /["']/g, Ql = function(t) {
  for (var r = {}, e = t.substr(1, t.length - 3).split(":"), i = e[0], n = 1, s = e.length, o, l, u; n < s; n++)
    l = e[n], o = n !== s - 1 ? l.lastIndexOf(",") : l.length, u = l.substr(0, o), r[i] = isNaN(u) ? u.replace(jl, "").trim() : +u, i = l.substr(o + 1).trim();
  return r;
}, Zl = function(t) {
  var r = t.indexOf("(") + 1, e = t.indexOf(")"), i = t.indexOf("(", r);
  return t.substring(r, ~i && i < e ? t.indexOf(")", e + 1) : e);
}, Jl = function(t) {
  var r = (t + "").split("("), e = G[r[0]];
  return e && r.length > 1 && e.config ? e.config.apply(null, ~t.indexOf("{") ? [Ql(r[1])] : Zl(t).split(",").map(aa)) : G._CE && Kl.test(t) ? G._CE("", t) : e;
}, tu = function(t) {
  return function(r) {
    return 1 - t(1 - r);
  };
}, qr = function(t, r) {
  return t && (gt(t) ? t : G[t] || Jl(t)) || r;
}, ti = function(t, r, e, i) {
  e === void 0 && (e = function(l) {
    return 1 - r(1 - l);
  }), i === void 0 && (i = function(l) {
    return l < 0.5 ? r(l * 2) / 2 : 1 - r((1 - l) * 2) / 2;
  });
  var n = {
    easeIn: r,
    easeOut: e,
    easeInOut: i
  }, s;
  return ue(t, function(o) {
    G[o] = Se[o] = n, G[s = o.toLowerCase()] = e;
    for (var l in n)
      G[s + (l === "easeIn" ? ".in" : l === "easeOut" ? ".out" : ".inOut")] = G[o + "." + l] = n[l];
  }), n;
}, ka = function(t) {
  return function(r) {
    return r < 0.5 ? (1 - t(1 - r * 2)) / 2 : 0.5 + t((r - 0.5) * 2) / 2;
  };
}, ss = function a(t, r, e) {
  var i = r >= 1 ? r : 1, n = (e || (t ? 0.3 : 0.45)) / (r < 1 ? r : 1), s = n / ms * (Math.asin(1 / i) || 0), o = function(f) {
    return f === 1 ? 1 : i * Math.pow(2, -10 * f) * Sl((f - s) * n) + 1;
  }, l = t === "out" ? o : t === "in" ? function(u) {
    return 1 - o(1 - u);
  } : ka(o);
  return n = ms / n, l.config = function(u, f) {
    return a(t, u, f);
  }, l;
}, os = function a(t, r) {
  r === void 0 && (r = 1.70158);
  var e = function(s) {
    return s ? --s * s * ((r + 1) * s + r) + 1 : 0;
  }, i = t === "out" ? e : t === "in" ? function(n) {
    return 1 - e(1 - n);
  } : ka(e);
  return i.config = function(n) {
    return a(t, n);
  }, i;
};
ue("Linear,Quad,Cubic,Quart,Quint,Strong", function(a, t) {
  var r = t < 5 ? t + 1 : t;
  ti(a + ",Power" + (r - 1), t ? function(e) {
    return Math.pow(e, r);
  } : function(e) {
    return e;
  }, function(e) {
    return 1 - Math.pow(1 - e, r);
  }, function(e) {
    return e < 0.5 ? Math.pow(e * 2, r) / 2 : 1 - Math.pow((1 - e) * 2, r) / 2;
  });
});
G.Linear.easeNone = G.none = G.Linear.easeIn;
ti("Elastic", ss("in"), ss("out"), ss());
(function(a, t) {
  var r = 1 / t, e = 2 * r, i = 2.5 * r, n = function(o) {
    return o < r ? a * o * o : o < e ? a * Math.pow(o - 1.5 / t, 2) + 0.75 : o < i ? a * (o -= 2.25 / t) * o + 0.9375 : a * Math.pow(o - 2.625 / t, 2) + 0.984375;
  };
  ti("Bounce", function(s) {
    return 1 - n(1 - s);
  }, n);
})(7.5625, 2.75);
ti("Expo", function(a) {
  return Math.pow(2, 10 * (a - 1)) * a + a * a * a * a * a * a * (1 - a);
});
ti("Circ", function(a) {
  return -(Qo(1 - a * a) - 1);
});
ti("Sine", function(a) {
  return a === 1 ? 1 : -Tl(a * bl) + 1;
});
ti("Back", os("in"), os("out"), os());
G.SteppedEase = G.steps = Se.SteppedEase = {
  config: function(t, r) {
    t === void 0 && (t = 1);
    var e = 1 / t, i = t + (r ? 0 : 1), n = r ? 1 : 0, s = 1 - et;
    return function(o) {
      return ((i * cn(0, s, o) | 0) + n) * e;
    };
  }
};
Zi.ease = G["quad.out"];
ue("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(a) {
  return Ws += a + "," + a + "Params,";
});
var Ca = function(t, r) {
  this.id = wl++, t._gsap = this, this.target = t, this.harness = r, this.get = r ? r.get : sa, this.set = r ? r.getSetter : Qs;
}, nn = /* @__PURE__ */ function() {
  function a(r) {
    this.vars = r, this._delay = +r.delay || 0, (this._repeat = r.repeat === 1 / 0 ? -2 : r.repeat || 0) && (this._rDelay = r.repeatDelay || 0, this._yoyo = !!r.yoyo || !!r.yoyoEase), this._ts = 1, wi(this, +r.duration, 1, 1), this.data = r.data, at && (this._ctx = at, at.data.push(this)), rn || xe.wake();
  }
  var t = a.prototype;
  return t.delay = function(e) {
    return e || e === 0 ? (this.parent && this.parent.smoothChildTiming && this.startTime(this._start + e - this._delay), this._delay = e, this) : this._delay;
  }, t.duration = function(e) {
    return arguments.length ? this.totalDuration(this._repeat > 0 ? e + (e + this._rDelay) * this._repeat : e) : this.totalDuration() && this._dur;
  }, t.totalDuration = function(e) {
    return arguments.length ? (this._dirty = 0, wi(this, this._repeat < 0 ? e : (e - this._repeat * this._rDelay) / (this._repeat + 1))) : this._tDur;
  }, t.totalTime = function(e, i) {
    if (Ti(), !arguments.length)
      return this._tTime;
    var n = this._dp;
    if (n && n.smoothChildTiming && this._ts) {
      for (Jn(this, e), !n._dp || n.parent || fa(n, this); n && n.parent; )
        n.parent._time !== n._start + (n._ts >= 0 ? n._tTime / n._ts : (n.totalDuration() - n._tTime) / -n._ts) && n.totalTime(n._tTime, !0), n = n.parent;
      !this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && e < this._tDur || this._ts < 0 && e > 0 || !this._tDur && !e) && We(this._dp, this, this._start - this._delay);
    }
    return (this._tTime !== e || !this._dur && !i || this._initted && Math.abs(this._zTime) === et || !this._initted && this._dur && e || !e && !this._initted && (this.add || this._ptLookup)) && (this._ts || (this._pTime = e), oa(this, e, i)), this;
  }, t.time = function(e, i) {
    return arguments.length ? this.totalTime(Math.min(this.totalDuration(), e + go(this)) % (this._dur + this._rDelay) || (e ? this._dur : 0), i) : this._time;
  }, t.totalProgress = function(e, i) {
    return arguments.length ? this.totalTime(this.totalDuration() * e, i) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
  }, t.progress = function(e, i) {
    return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - e : e) + go(this), i) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
  }, t.iteration = function(e, i) {
    var n = this.duration() + this._rDelay;
    return arguments.length ? this.totalTime(this._time + (e - 1) * n, i) : this._repeat ? bi(this._tTime, n) + 1 : 1;
  }, t.timeScale = function(e, i) {
    if (!arguments.length)
      return this._rts === -et ? 0 : this._rts;
    if (this._rts === e)
      return this;
    var n = this.parent && this._ts ? Yn(this.parent._time, this) : this._tTime, s = this._rts < 0;
    this._rts = +e || 0, this._ts = this._ps || e === -et ? 0 : this._rts;
    var o = this.totalDuration();
    return (s !== this._rts < 0 || n > 0 && n < o) && this.totalTime(cn(-Math.abs(this._delay), o, n), i !== !1), Zn(this), zl(this);
  }, t.paused = function(e) {
    if (!arguments.length)
      return this._ps;
    if (this._ps !== e)
      if (this._ps = e, e)
        this._pTime = this._tTime || Math.max(-this._delay, this.rawTime()), this._ts = this._act = 0;
      else {
        Ti(), this._ts = this._rts;
        var i = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, n = this.progress() === 1 && Math.abs(this._zTime) !== et, s;
        if (n)
          for (this._tTime -= et, s = this._first; s; ) {
            if (!s._dur && s._zTime < 0 && s._ts && s._start <= i + et) {
              n = !1;
              break;
            }
            s = s._next;
          }
        this.totalTime(i, n);
      }
    return this;
  }, t.startTime = function(e) {
    if (arguments.length) {
      this._start = ut(e);
      var i = this.parent || this._dp;
      return i && (i._sort || !this.parent) && We(i, this, this._start - this._delay), this;
    }
    return this._start;
  }, t.endTime = function(e) {
    return this._start + (le(e) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
  }, t.rawTime = function(e) {
    var i = this.parent || this._dp;
    return i ? e && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : this._ts ? Yn(i.rawTime(e), this) : this._tTime : this._tTime;
  }, t.revert = function(e) {
    e === void 0 && (e = Rl);
    var i = It;
    return It = e, Gs(this) && (this.timeline && this.timeline.revert(e), this.totalTime(-0.01, e.suppressEvents)), this.data !== "nested" && e.kill !== !1 && this.kill(), It = i, this;
  }, t.globalTime = function(e) {
    for (var i = this, n = arguments.length ? e : i.rawTime(); i; )
      n = i._start + n / (Math.abs(i._ts) || 1), i = i._dp;
    return !this.parent && this._sat ? this._sat.globalTime(e) : n;
  }, t.repeat = function(e) {
    return arguments.length ? (this._repeat = e === 1 / 0 ? -2 : e, mo(this)) : this._repeat === -2 ? 1 / 0 : this._repeat;
  }, t.repeatDelay = function(e) {
    if (arguments.length) {
      var i = this._time;
      return this._rDelay = e, mo(this), i ? this.time(i) : this;
    }
    return this._rDelay;
  }, t.yoyo = function(e) {
    return arguments.length ? (this._yoyo = e, this) : this._yoyo;
  }, t.seek = function(e, i) {
    return this.totalTime(Pe(this, e), le(i));
  }, t.restart = function(e, i) {
    return this.play().totalTime(e ? -this._delay : 0, le(i)), this._dur || (this._zTime = -et), this;
  }, t.play = function(e, i) {
    return e != null && this.seek(e, i), this.reversed(!1).paused(!1);
  }, t.reverse = function(e, i) {
    return e != null && this.seek(e || this.totalDuration(), i), this.reversed(!0).paused(!1);
  }, t.pause = function(e, i) {
    return e != null && this.seek(e, i), this.paused(!0);
  }, t.resume = function() {
    return this.paused(!1);
  }, t.reversed = function(e) {
    return arguments.length ? (!!e !== this.reversed() && this.timeScale(-this._rts || (e ? -et : 0)), this) : this._rts < 0;
  }, t.invalidate = function() {
    return this._initted = this._act = 0, this._zTime = -et, this;
  }, t.isActive = function() {
    var e = this.parent || this._dp, i = this._start, n;
    return !!(!e || this._ts && this._initted && e.isActive() && (n = e.rawTime(!0)) >= i && n < this.endTime(!0) - et);
  }, t.eventCallback = function(e, i, n) {
    var s = this.vars;
    return arguments.length > 1 ? (i ? (s[e] = i, n && (s[e + "Params"] = n), e === "onUpdate" && (this._onUpdate = i)) : delete s[e], this) : s[e];
  }, t.then = function(e) {
    var i = this, n = i._prom;
    return new Promise(function(s) {
      var o = gt(e) ? e : la, l = function() {
        var f = i.then;
        i.then = null, n && n(), gt(o) && (o = o(i)) && (o.then || o === i) && (i.then = f), s(o), i.then = f;
      };
      i._initted && i.totalProgress() === 1 && i._ts >= 0 || !i._tTime && i._ts < 0 ? l() : i._prom = l;
    });
  }, t.kill = function() {
    Ei(this);
  }, a;
}();
ke(nn.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -et,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var oe = /* @__PURE__ */ function(a) {
  jo(t, a);
  function t(e, i) {
    var n;
    return e === void 0 && (e = {}), n = a.call(this, e) || this, n.labels = {}, n.smoothChildTiming = !!e.smoothChildTiming, n.autoRemoveChildren = !!e.autoRemoveChildren, n._sort = le(e.sortChildren), ft && We(e.parent || ft, rr(n), i), e.reversed && n.reverse(), e.paused && n.paused(!0), e.scrollTrigger && ca(rr(n), e.scrollTrigger), n;
  }
  var r = t.prototype;
  return r.to = function(i, n, s) {
    return Xi(0, arguments, this), this;
  }, r.from = function(i, n, s) {
    return Xi(1, arguments, this), this;
  }, r.fromTo = function(i, n, s, o) {
    return Xi(2, arguments, this), this;
  }, r.set = function(i, n, s) {
    return n.duration = 0, n.parent = this, $i(n).repeatDelay || (n.repeat = 0), n.immediateRender = !!n.immediateRender, new St(i, n, Pe(this, s), 1), this;
  }, r.call = function(i, n, s) {
    return We(this, St.delayedCall(0, i, n), s);
  }, r.staggerTo = function(i, n, s, o, l, u, f) {
    return s.duration = n, s.stagger = s.stagger || o, s.onComplete = u, s.onCompleteParams = f, s.parent = this, new St(i, s, Pe(this, l)), this;
  }, r.staggerFrom = function(i, n, s, o, l, u, f) {
    return s.runBackwards = 1, $i(s).immediateRender = le(s.immediateRender), this.staggerTo(i, n, s, o, l, u, f);
  }, r.staggerFromTo = function(i, n, s, o, l, u, f, d) {
    return o.startAt = s, $i(o).immediateRender = le(o.immediateRender), this.staggerTo(i, n, o, l, u, f, d);
  }, r.render = function(i, n, s) {
    var o = this._time, l = this._dirty ? this.totalDuration() : this._tDur, u = this._dur, f = i <= 0 ? 0 : ut(i), d = this._zTime < 0 != i < 0 && (this._initted || !u), _, c, p, h, m, w, b, S, x, T, O, y;
    if (this !== ft && f > l && i >= 0 && (f = l), f !== this._tTime || s || d) {
      if (o !== this._time && u && (f += this._time - o, i += this._time - o), _ = f, x = this._start, S = this._ts, w = !S, d && (u || (o = this._zTime), (i || !n) && (this._zTime = i)), this._repeat) {
        if (O = this._yoyo, m = u + this._rDelay, this._repeat < -1 && i < 0)
          return this.totalTime(m * 100 + i, n, s);
        if (_ = ut(f % m), f === l ? (h = this._repeat, _ = u) : (T = ut(f / m), h = ~~T, h && h === T && (_ = u, h--), _ > u && (_ = u)), T = bi(this._tTime, m), !o && this._tTime && T !== h && this._tTime - T * m - this._dur <= 0 && (T = h), O && h & 1 && (_ = u - _, y = 1), h !== T && !this._lock) {
          var P = O && T & 1, C = P === (O && h & 1);
          if (h < T && (P = !P), o = P ? 0 : f % u ? u : f, this._lock = 1, this.render(o || (y ? 0 : ut(h * m)), n, !u)._lock = 0, this._tTime = f, !n && this.parent && be(this, "onRepeat"), this.vars.repeatRefresh && !y && (this.invalidate()._lock = 1, T = h), o && o !== this._time || w !== !this._ts || this.vars.onRepeat && !this.parent && !this._act)
            return this;
          if (u = this._dur, l = this._tDur, C && (this._lock = 2, o = P ? u : -1e-4, this.render(o, !0), this.vars.repeatRefresh && !y && this.invalidate()), this._lock = 0, !this._ts && !w)
            return this;
        }
      }
      if (this._hasPause && !this._forcing && this._lock < 2 && (b = Nl(this, ut(o), ut(_)), b && (f -= _ - (_ = b._start))), this._tTime = f, this._time = _, this._act = !!S, this._initted || (this._onUpdate = this.vars.onUpdate, this._initted = 1, this._zTime = i, o = 0), !o && f && u && !n && !T && (be(this, "onStart"), this._tTime !== f))
        return this;
      if (_ >= o && i >= 0)
        for (c = this._first; c; ) {
          if (p = c._next, (c._act || _ >= c._start) && c._ts && b !== c) {
            if (c.parent !== this)
              return this.render(i, n, s);
            if (c.render(c._ts > 0 ? (_ - c._start) * c._ts : (c._dirty ? c.totalDuration() : c._tDur) + (_ - c._start) * c._ts, n, s), _ !== this._time || !this._ts && !w) {
              b = 0, p && (f += this._zTime = -et);
              break;
            }
          }
          c = p;
        }
      else {
        c = this._last;
        for (var k = i < 0 ? i : _; c; ) {
          if (p = c._prev, (c._act || k <= c._end) && c._ts && b !== c) {
            if (c.parent !== this)
              return this.render(i, n, s);
            if (c.render(c._ts > 0 ? (k - c._start) * c._ts : (c._dirty ? c.totalDuration() : c._tDur) + (k - c._start) * c._ts, n, s || It && Gs(c)), _ !== this._time || !this._ts && !w) {
              b = 0, p && (f += this._zTime = k ? -et : et);
              break;
            }
          }
          c = p;
        }
      }
      if (b && !n && (this.pause(), b.render(_ >= o ? 0 : -et)._zTime = _ >= o ? 1 : -1, this._ts))
        return this._start = x, Zn(this), this.render(i, n, s);
      this._onUpdate && !n && be(this, "onUpdate", !0), (f === l && this._tTime >= this.totalDuration() || !f && o) && (x === this._start || Math.abs(S) !== Math.abs(this._ts)) && (this._lock || ((i || !u) && (f === l && this._ts > 0 || !f && this._ts < 0) && Cr(this, 1), !n && !(i < 0 && !o) && (f || o || !l) && (be(this, f === l && i >= 0 ? "onComplete" : "onReverseComplete", !0), this._prom && !(f < l && this.timeScale() > 0) && this._prom())));
    }
    return this;
  }, r.add = function(i, n) {
    var s = this;
    if (ar(n) || (n = Pe(this, n, i)), !(i instanceof nn)) {
      if (Ht(i))
        return i.forEach(function(o) {
          return s.add(o, n);
        }), this;
      if (At(i))
        return this.addLabel(i, n);
      if (gt(i))
        i = St.delayedCall(0, i);
      else
        return this;
    }
    return this !== i ? We(this, i, n) : this;
  }, r.getChildren = function(i, n, s, o) {
    i === void 0 && (i = !0), n === void 0 && (n = !0), s === void 0 && (s = !0), o === void 0 && (o = -Re);
    for (var l = [], u = this._first; u; )
      u._start >= o && (u instanceof St ? n && l.push(u) : (s && l.push(u), i && l.push.apply(l, u.getChildren(!0, n, s)))), u = u._next;
    return l;
  }, r.getById = function(i) {
    for (var n = this.getChildren(1, 1, 1), s = n.length; s--; )
      if (n[s].vars.id === i)
        return n[s];
  }, r.remove = function(i) {
    return At(i) ? this.removeLabel(i) : gt(i) ? this.killTweensOf(i) : (i.parent === this && Qn(this, i), i === this._recent && (this._recent = this._last), Wr(this));
  }, r.totalTime = function(i, n) {
    return arguments.length ? (this._forcing = 1, !this._dp && this._ts && (this._start = ut(xe.time - (this._ts > 0 ? i / this._ts : (this.totalDuration() - i) / -this._ts))), a.prototype.totalTime.call(this, i, n), this._forcing = 0, this) : this._tTime;
  }, r.addLabel = function(i, n) {
    return this.labels[i] = Pe(this, n), this;
  }, r.removeLabel = function(i) {
    return delete this.labels[i], this;
  }, r.addPause = function(i, n, s) {
    var o = St.delayedCall(0, n || tn, s);
    return o.data = "isPause", this._hasPause = 1, We(this, o, Pe(this, i));
  }, r.removePause = function(i) {
    var n = this._first;
    for (i = Pe(this, i); n; )
      n._start === i && n.data === "isPause" && Cr(n), n = n._next;
  }, r.killTweensOf = function(i, n, s) {
    for (var o = this.getTweensOf(i, s), l = o.length; l--; )
      mr !== o[l] && o[l].kill(i, n);
    return this;
  }, r.getTweensOf = function(i, n) {
    for (var s = [], o = De(i), l = this._first, u = ar(n), f; l; )
      l instanceof St ? Dl(l._targets, o) && (u ? (!mr || l._initted && l._ts) && l.globalTime(0) <= n && l.globalTime(l.totalDuration()) > n : !n || l.isActive()) && s.push(l) : (f = l.getTweensOf(o, n)).length && s.push.apply(s, f), l = l._next;
    return s;
  }, r.tweenTo = function(i, n) {
    n = n || {};
    var s = this, o = Pe(s, i), l = n, u = l.startAt, f = l.onStart, d = l.onStartParams, _ = l.immediateRender, c, p = St.to(s, ke({
      ease: n.ease || "none",
      lazy: !1,
      immediateRender: !1,
      time: o,
      overwrite: "auto",
      duration: n.duration || Math.abs((o - (u && "time" in u ? u.time : s._time)) / s.timeScale()) || et,
      onStart: function() {
        if (s.pause(), !c) {
          var m = n.duration || Math.abs((o - (u && "time" in u ? u.time : s._time)) / s.timeScale());
          p._dur !== m && wi(p, m, 0, 1).render(p._time, !0, !0), c = 1;
        }
        f && f.apply(p, d || []);
      }
    }, n));
    return _ ? p.render(0) : p;
  }, r.tweenFromTo = function(i, n, s) {
    return this.tweenTo(n, ke({
      startAt: {
        time: Pe(this, i)
      }
    }, s));
  }, r.recent = function() {
    return this._recent;
  }, r.nextLabel = function(i) {
    return i === void 0 && (i = this._time), vo(this, Pe(this, i));
  }, r.previousLabel = function(i) {
    return i === void 0 && (i = this._time), vo(this, Pe(this, i), 1);
  }, r.currentLabel = function(i) {
    return arguments.length ? this.seek(i, !0) : this.previousLabel(this._time + et);
  }, r.shiftChildren = function(i, n, s) {
    s === void 0 && (s = 0);
    var o = this._first, l = this.labels, u;
    for (i = ut(i); o; )
      o._start >= s && (o._start += i, o._end += i), o = o._next;
    if (n)
      for (u in l)
        l[u] >= s && (l[u] += i);
    return Wr(this);
  }, r.invalidate = function(i) {
    var n = this._first;
    for (this._lock = 0; n; )
      n.invalidate(i), n = n._next;
    return a.prototype.invalidate.call(this, i);
  }, r.clear = function(i) {
    i === void 0 && (i = !0);
    for (var n = this._first, s; n; )
      s = n._next, this.remove(n), n = s;
    return this._dp && (this._time = this._tTime = this._pTime = 0), i && (this.labels = {}), Wr(this);
  }, r.totalDuration = function(i) {
    var n = 0, s = this, o = s._last, l = Re, u, f, d;
    if (arguments.length)
      return s.timeScale((s._repeat < 0 ? s.duration() : s.totalDuration()) / (s.reversed() ? -i : i));
    if (s._dirty) {
      for (d = s.parent; o; )
        u = o._prev, o._dirty && o.totalDuration(), f = o._start, f > l && s._sort && o._ts && !s._lock ? (s._lock = 1, We(s, o, f - o._delay, 1)._lock = 0) : l = f, f < 0 && o._ts && (n -= f, (!d && !s._dp || d && d.smoothChildTiming) && (s._start += ut(f / s._ts), s._time -= f, s._tTime -= f), s.shiftChildren(-f, !1, -1 / 0), l = 0), o._end > n && o._ts && (n = o._end), o = u;
      wi(s, s === ft && s._time > n ? s._time : n, 1, 1), s._dirty = 0;
    }
    return s._tDur;
  }, t.updateRoot = function(i) {
    if (ft._ts && (oa(ft, Yn(i, ft)), na = xe.frame), xe.frame >= _o) {
      _o += Te.autoSleep || 120;
      var n = ft._first;
      if ((!n || !n._ts) && Te.autoSleep && xe._listeners.length < 2) {
        for (; n && !n._ts; )
          n = n._next;
        n || xe.sleep();
      }
    }
  }, t;
}(nn);
ke(oe.prototype, {
  _lock: 0,
  _hasPause: 0,
  _forcing: 0
});
var eu = function(t, r, e, i, n, s, o) {
  var l = new fe(this._pt, t, r, 0, 1, Da, null, n), u = 0, f = 0, d, _, c, p, h, m, w, b;
  for (l.b = e, l.e = i, e += "", i += "", (w = ~i.indexOf("random(")) && (i = en(i)), s && (b = [e, i], s(b, t, r), e = b[0], i = b[1]), _ = e.match(rs) || []; d = rs.exec(i); )
    p = d[0], h = i.substring(u, d.index), c ? c = (c + 1) % 5 : h.substr(-5) === "rgba(" && (c = 1), p !== _[f++] && (m = parseFloat(_[f - 1]) || 0, l._pt = {
      _next: l._pt,
      p: h || f === 1 ? h : ",",
      //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
      s: m,
      c: p.charAt(1) === "=" ? di(m, p) - m : parseFloat(p) - m,
      m: c && c < 4 ? Math.round : 0
    }, u = rs.lastIndex);
  return l.c = u < i.length ? i.substring(u, i.length) : "", l.fp = o, (ta.test(i) || w) && (l.e = 0), this._pt = l, l;
}, Hs = function(t, r, e, i, n, s, o, l, u, f) {
  gt(i) && (i = i(n || 0, t, s));
  var d = t[r], _ = e !== "get" ? e : gt(d) ? u ? t[r.indexOf("set") || !gt(t["get" + r.substr(3)]) ? r : "get" + r.substr(3)](u) : t[r]() : d, c = gt(d) ? u ? ou : Ma : js, p;
  if (At(i) && (~i.indexOf("random(") && (i = en(i)), i.charAt(1) === "=" && (p = di(_, i) + (qt(_) || 0), (p || p === 0) && (i = p))), !f || _ !== i || Ss)
    return !isNaN(_ * i) && i !== "" ? (p = new fe(this._pt, t, r, +_ || 0, i - (_ || 0), typeof d == "boolean" ? lu : Ra, 0, c), u && (p.fp = u), o && p.modifier(o, this, t), this._pt = p) : (!d && !(r in t) && Us(r, i), eu.call(this, t, r, _, i, c, l || Te.stringFilter, u));
}, ru = function(t, r, e, i, n) {
  if (gt(t) && (t = Ui(t, n, r, e, i)), !Ke(t) || t.style && t.nodeType || Ht(t) || Zo(t))
    return At(t) ? Ui(t, n, r, e, i) : t;
  var s = {}, o;
  for (o in t)
    s[o] = Ui(t[o], n, r, e, i);
  return s;
}, Pa = function(t, r, e, i, n, s) {
  var o, l, u, f;
  if (ve[t] && (o = new ve[t]()).init(n, o.rawVars ? r[t] : ru(r[t], i, n, s, e), e, i, s) !== !1 && (e._pt = l = new fe(e._pt, n, t, 0, 1, o.render, o, 0, o.priority), e !== ci))
    for (u = e._ptLookup[e._targets.indexOf(n)], f = o._props.length; f--; )
      u[o._props[f]] = l;
  return o;
}, mr, Ss, Ks = function a(t, r, e) {
  var i = t.vars, n = i.ease, s = i.startAt, o = i.immediateRender, l = i.lazy, u = i.onUpdate, f = i.runBackwards, d = i.yoyoEase, _ = i.keyframes, c = i.autoRevert, p = t._dur, h = t._startAt, m = t._targets, w = t.parent, b = w && w.data === "nested" ? w.vars.targets : m, S = t._overwrite === "auto" && !Bs, x = t.timeline, T = i.easeReverse || d, O, y, P, C, k, B, R, H, I, K, W, E, j;
  if (x && (!_ || !n) && (n = "none"), t._ease = qr(n, Zi.ease), t._rEase = T && (qr(T) || t._ease), t._from = !x && !!i.runBackwards, t._from && (t.ratio = 1), !x || _ && !i.stagger) {
    if (H = m[0] ? Vr(m[0]).harness : 0, E = H && i[H.prop], O = Bn(i, Vs), h && (h._zTime < 0 && h.progress(1), r < 0 && f && o && !c ? h.render(-1, !0) : h.revert(f && p ? On : Ml), h._lazy = 0), s) {
      if (Cr(t._startAt = St.set(m, ke({
        data: "isStart",
        overwrite: !1,
        parent: w,
        immediateRender: !0,
        lazy: !h && le(l),
        startAt: null,
        delay: 0,
        onUpdate: u && function() {
          return be(t, "onUpdate");
        },
        stagger: 0
      }, s))), t._startAt._dp = 0, t._startAt._sat = t, r < 0 && (It || !o && !c) && t._startAt.revert(On), o && p && r <= 0 && e <= 0) {
        r && (t._zTime = r);
        return;
      }
    } else if (f && p && !h) {
      if (r && (o = !1), P = ke({
        overwrite: !1,
        data: "isFromStart",
        //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
        lazy: o && !h && le(l),
        immediateRender: o,
        //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
        stagger: 0,
        parent: w
        //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
      }, O), E && (P[H.prop] = E), Cr(t._startAt = St.set(m, P)), t._startAt._dp = 0, t._startAt._sat = t, r < 0 && (It ? t._startAt.revert(On) : t._startAt.render(-1, !0)), t._zTime = r, !o)
        a(t._startAt, et, et);
      else if (!r)
        return;
    }
    for (t._pt = t._ptCache = 0, l = p && le(l) || l && !p, y = 0; y < m.length; y++) {
      if (k = m[y], R = k._gsap || qs(m)[y]._gsap, t._ptLookup[y] = K = {}, ys[R.id] && wr.length && Nn(), W = b === m ? y : b.indexOf(k), H && (I = new H()).init(k, E || O, t, W, b) !== !1 && (t._pt = C = new fe(t._pt, k, I.name, 0, 1, I.render, I, 0, I.priority), I._props.forEach(function(rt) {
        K[rt] = C;
      }), I.priority && (B = 1)), !H || E)
        for (P in O)
          ve[P] && (I = Pa(P, O, t, W, k, b)) ? I.priority && (B = 1) : K[P] = C = Hs.call(t, k, P, "get", O[P], W, b, 0, i.stringFilter);
      t._op && t._op[y] && t.kill(k, t._op[y]), S && t._pt && (mr = t, ft.killTweensOf(k, K, t.globalTime(r)), j = !t.parent, mr = 0), t._pt && l && (ys[R.id] = 1);
    }
    B && Aa(t), t._onInit && t._onInit(t);
  }
  t._onUpdate = u, t._initted = (!t._op || t._pt) && !j, _ && r <= 0 && x.render(Re, !0, !0);
}, iu = function(t, r, e, i, n, s, o, l) {
  var u = (t._pt && t._ptCache || (t._ptCache = {}))[r], f, d, _, c;
  if (!u)
    for (u = t._ptCache[r] = [], _ = t._ptLookup, c = t._targets.length; c--; ) {
      if (f = _[c][r], f && f.d && f.d._pt)
        for (f = f.d._pt; f && f.p !== r && f.fp !== r; )
          f = f._next;
      if (!f)
        return Ss = 1, t.vars[r] = "+=0", Ks(t, o), Ss = 0, l ? Ji(r + " not eligible for reset. Try splitting into individual properties") : 1;
      u.push(f);
    }
  for (c = u.length; c--; )
    d = u[c], f = d._pt || d, f.s = (i || i === 0) && !n ? i : f.s + (i || 0) + s * f.c, f.c = e - f.s, d.e && (d.e = xt(e) + qt(d.e)), d.b && (d.b = f.s + qt(d.b));
}, nu = function(t, r) {
  var e = t[0] ? Vr(t[0]).harness : 0, i = e && e.aliases, n, s, o, l;
  if (!i)
    return r;
  n = xi({}, r);
  for (s in i)
    if (s in n)
      for (l = i[s].split(","), o = l.length; o--; )
        n[l[o]] = n[s];
  return n;
}, su = function(t, r, e, i) {
  var n = r.ease || i || "power1.inOut", s, o;
  if (Ht(r))
    o = e[t] || (e[t] = []), r.forEach(function(l, u) {
      return o.push({
        t: u / (r.length - 1) * 100,
        v: l,
        e: n
      });
    });
  else
    for (s in r)
      o = e[s] || (e[s] = []), s === "ease" || o.push({
        t: parseFloat(t),
        v: r[s],
        e: n
      });
}, Ui = function(t, r, e, i, n) {
  return gt(t) ? t.call(r, e, i, n) : At(t) && ~t.indexOf("random(") ? en(t) : t;
}, Xn = Ws + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert", Oa = {};
ue(Xn + ",id,stagger,delay,duration,paused,scrollTrigger", function(a) {
  return Oa[a] = 1;
});
Xn = Xn.split(",");
var St = /* @__PURE__ */ function(a) {
  jo(t, a);
  function t(e, i, n, s) {
    var o;
    typeof i == "number" && (n.duration = i, i = n, n = null), o = a.call(this, s ? i : $i(i)) || this;
    var l = o.vars, u = l.duration, f = l.delay, d = l.immediateRender, _ = l.stagger, c = l.overwrite, p = l.keyframes, h = l.defaults, m = l.scrollTrigger, w = i.parent || ft, b = (Ht(e) || Zo(e) ? ar(e[0]) : "length" in i) ? [e] : De(e), S, x, T, O, y, P, C, k;
    if (o._targets = b.length ? qs(b) : Ji("GSAP target " + e + " not found. https://gsap.com", !Te.nullTargetWarn) || [], o._ptLookup = [], o._overwrite = c, p || _ || pn(u) || pn(f)) {
      i = o.vars;
      var B = i.easeReverse || i.yoyoEase;
      if (S = o.timeline = new oe({
        data: "nested",
        defaults: h || {},
        targets: w && w.data === "nested" ? w.vars.targets : b
      }), S.kill(), S.parent = S._dp = rr(o), S._start = 0, _ || pn(u) || pn(f)) {
        if (O = b.length, C = _ && pa(_), Ke(_))
          for (y in _)
            ~Xn.indexOf(y) && (k || (k = {}), k[y] = _[y]);
        for (x = 0; x < O; x++)
          T = Bn(i, Oa), T.stagger = 0, B && (T.easeReverse = B), k && xi(T, k), P = b[x], T.duration = +Ui(u, rr(o), x, P, b), T.delay = (+Ui(f, rr(o), x, P, b) || 0) - o._delay, !_ && O === 1 && T.delay && (o._delay = f = T.delay, o._start += f, T.delay = 0), S.to(P, T, C ? C(x, P, b) : 0), S._ease = G.none;
        S.duration() ? u = f = 0 : o.timeline = 0;
      } else if (p) {
        $i(ke(S.vars.defaults, {
          ease: "none"
        })), S._ease = qr(p.ease || i.ease || "none");
        var R = 0, H, I, K;
        if (Ht(p))
          p.forEach(function(W) {
            return S.to(b, W, ">");
          }), S.duration();
        else {
          T = {};
          for (y in p)
            y === "ease" || y === "easeEach" || su(y, p[y], T, p.easeEach);
          for (y in T)
            for (H = T[y].sort(function(W, E) {
              return W.t - E.t;
            }), R = 0, x = 0; x < H.length; x++)
              I = H[x], K = {
                ease: I.e,
                duration: (I.t - (x ? H[x - 1].t : 0)) / 100 * u
              }, K[y] = I.v, S.to(b, K, R), R += K.duration;
          S.duration() < u && S.to({}, {
            duration: u - S.duration()
          });
        }
      }
      u || o.duration(u = S.duration());
    } else
      o.timeline = 0;
    return c === !0 && !Bs && (mr = rr(o), ft.killTweensOf(b), mr = 0), We(w, rr(o), n), i.reversed && o.reverse(), i.paused && o.paused(!0), (d || !u && !p && o._start === ut(w._time) && le(d) && Fl(rr(o)) && w.data !== "nested") && (o._tTime = -et, o.render(Math.max(0, -f) || 0)), m && ca(rr(o), m), o;
  }
  var r = t.prototype;
  return r.render = function(i, n, s) {
    var o = this._time, l = this._tDur, u = this._dur, f = i < 0, d = i > l - et && !f ? l : i < et ? 0 : i, _, c, p, h, m, w, b, S;
    if (!u)
      Il(this, i, n, s);
    else if (d !== this._tTime || !i || s || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== f || this._lazy) {
      if (_ = d, S = this.timeline, this._repeat) {
        if (h = u + this._rDelay, this._repeat < -1 && f)
          return this.totalTime(h * 100 + i, n, s);
        if (_ = ut(d % h), d === l ? (p = this._repeat, _ = u) : (m = ut(d / h), p = ~~m, p && p === m ? (_ = u, p--) : _ > u && (_ = u)), w = this._yoyo && p & 1, w && (_ = u - _), m = bi(this._tTime, h), _ === o && !s && this._initted && p === m)
          return this._tTime = d, this;
        p !== m && this.vars.repeatRefresh && !w && !this._lock && _ !== h && this._initted && (this._lock = s = 1, this.render(ut(h * p), !0).invalidate()._lock = 0);
      }
      if (!this._initted) {
        if (ha(this, f ? i : _, s, n, d))
          return this._tTime = 0, this;
        if (o !== this._time && !(s && this.vars.repeatRefresh && p !== m))
          return this;
        if (u !== this._dur)
          return this.render(i, n, s);
      }
      if (this._rEase) {
        var x = _ < o;
        if (x !== this._inv) {
          var T = x ? o : u - o;
          this._inv = x, this._from && (this.ratio = 1 - this.ratio), this._invRatio = this.ratio, this._invTime = o, this._invRecip = T ? (x ? -1 : 1) / T : 0, this._invScale = x ? -this.ratio : 1 - this.ratio, this._invEase = x ? this._rEase : this._ease;
        }
        this.ratio = b = this._invRatio + this._invScale * this._invEase((_ - this._invTime) * this._invRecip);
      } else
        this.ratio = b = this._ease(_ / u);
      if (this._from && (this.ratio = b = 1 - b), this._tTime = d, this._time = _, !this._act && this._ts && (this._act = 1, this._lazy = 0), !o && d && !n && !m && (be(this, "onStart"), this._tTime !== d))
        return this;
      for (c = this._pt; c; )
        c.r(b, c.d), c = c._next;
      S && S.render(i < 0 ? i : S._dur * S._ease(_ / this._dur), n, s) || this._startAt && (this._zTime = i), this._onUpdate && !n && (f && xs(this, i, n, s), be(this, "onUpdate")), this._repeat && p !== m && this.vars.onRepeat && !n && this.parent && be(this, "onRepeat"), (d === this._tDur || !d) && this._tTime === d && (f && !this._onUpdate && xs(this, i, !0, !0), (i || !u) && (d === this._tDur && this._ts > 0 || !d && this._ts < 0) && Cr(this, 1), !n && !(f && !o) && (d || o || w) && (be(this, d === l ? "onComplete" : "onReverseComplete", !0), this._prom && !(d < l && this.timeScale() > 0) && this._prom()));
    }
    return this;
  }, r.targets = function() {
    return this._targets;
  }, r.invalidate = function(i) {
    return (!i || !this.vars.runBackwards) && (this._startAt = 0), this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0, this._ptLookup = [], this.timeline && this.timeline.invalidate(i), a.prototype.invalidate.call(this, i);
  }, r.resetTo = function(i, n, s, o, l) {
    rn || xe.wake(), this._ts || this.play();
    var u = Math.min(this._dur, (this._dp._time - this._start) * this._ts), f;
    return this._initted || Ks(this, u), f = this._ease(u / this._dur), iu(this, i, n, s, o, f, u, l) ? this.resetTo(i, n, s, o, 1) : (Jn(this, 0), this.parent || ua(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0), this.render(0));
  }, r.kill = function(i, n) {
    if (n === void 0 && (n = "all"), !i && (!n || n === "all"))
      return this._lazy = this._pt = 0, this.parent ? Ei(this) : this.scrollTrigger && this.scrollTrigger.kill(!!It), this;
    if (this.timeline) {
      var s = this.timeline.totalDuration();
      return this.timeline.killTweensOf(i, n, mr && mr.vars.overwrite !== !0)._first || Ei(this), this.parent && s !== this.timeline.totalDuration() && wi(this, this._dur * this.timeline._tDur / s, 0, 1), this;
    }
    var o = this._targets, l = i ? De(i) : o, u = this._ptLookup, f = this._pt, d, _, c, p, h, m, w;
    if ((!n || n === "all") && El(o, l))
      return n === "all" && (this._pt = 0), Ei(this);
    for (d = this._op = this._op || [], n !== "all" && (At(n) && (h = {}, ue(n, function(b) {
      return h[b] = 1;
    }), n = h), n = nu(o, n)), w = o.length; w--; )
      if (~l.indexOf(o[w])) {
        _ = u[w], n === "all" ? (d[w] = n, p = _, c = {}) : (c = d[w] = d[w] || {}, p = n);
        for (h in p)
          m = _ && _[h], m && ((!("kill" in m.d) || m.d.kill(h) === !0) && Qn(this, m, "_pt"), delete _[h]), c !== "all" && (c[h] = 1);
      }
    return this._initted && !this._pt && f && Ei(this), this;
  }, t.to = function(i, n) {
    return new t(i, n, arguments[2]);
  }, t.from = function(i, n) {
    return Xi(1, arguments);
  }, t.delayedCall = function(i, n, s, o) {
    return new t(n, 0, {
      immediateRender: !1,
      lazy: !1,
      overwrite: !1,
      delay: i,
      onComplete: n,
      onReverseComplete: n,
      onCompleteParams: s,
      onReverseCompleteParams: s,
      callbackScope: o
    });
  }, t.fromTo = function(i, n, s) {
    return Xi(2, arguments);
  }, t.set = function(i, n) {
    return n.duration = 0, n.repeatDelay || (n.repeat = 0), new t(i, n);
  }, t.killTweensOf = function(i, n, s) {
    return ft.killTweensOf(i, n, s);
  }, t;
}(nn);
ke(St.prototype, {
  _targets: [],
  _lazy: 0,
  _startAt: 0,
  _op: 0,
  _onInit: 0
});
ue("staggerTo,staggerFrom,staggerFromTo", function(a) {
  St[a] = function() {
    var t = new oe(), r = bs.call(arguments, 0);
    return r.splice(a === "staggerFromTo" ? 5 : 4, 0, 0), t[a].apply(t, r);
  };
});
var js = function(t, r, e) {
  return t[r] = e;
}, Ma = function(t, r, e) {
  return t[r](e);
}, ou = function(t, r, e, i) {
  return t[r](i.fp, e);
}, au = function(t, r, e) {
  return t.setAttribute(r, e);
}, Qs = function(t, r) {
  return gt(t[r]) ? Ma : Ys(t[r]) && t.setAttribute ? au : js;
}, Ra = function(t, r) {
  return r.set(r.t, r.p, Math.round((r.s + r.c * t) * 1e6) / 1e6, r);
}, lu = function(t, r) {
  return r.set(r.t, r.p, !!(r.s + r.c * t), r);
}, Da = function(t, r) {
  var e = r._pt, i = "";
  if (!t && r.b)
    i = r.b;
  else if (t === 1 && r.e)
    i = r.e;
  else {
    for (; e; )
      i = e.p + (e.m ? e.m(e.s + e.c * t) : Math.round((e.s + e.c * t) * 1e4) / 1e4) + i, e = e._next;
    i += r.c;
  }
  r.set(r.t, r.p, i, r);
}, Zs = function(t, r) {
  for (var e = r._pt; e; )
    e.r(t, e.d), e = e._next;
}, uu = function(t, r, e, i) {
  for (var n = this._pt, s; n; )
    s = n._next, n.p === i && n.modifier(t, r, e), n = s;
}, fu = function(t) {
  for (var r = this._pt, e, i; r; )
    i = r._next, r.p === t && !r.op || r.op === t ? Qn(this, r, "_pt") : r.dep || (e = 1), r = i;
  return !e;
}, cu = function(t, r, e, i) {
  i.mSet(t, r, i.m.call(i.tween, e, i.mt), i);
}, Aa = function(t) {
  for (var r = t._pt, e, i, n, s; r; ) {
    for (e = r._next, i = n; i && i.pr > r.pr; )
      i = i._next;
    (r._prev = i ? i._prev : s) ? r._prev._next = r : n = r, (r._next = i) ? i._prev = r : s = r, r = e;
  }
  t._pt = n;
}, fe = /* @__PURE__ */ function() {
  function a(r, e, i, n, s, o, l, u, f) {
    this.t = e, this.s = n, this.c = s, this.p = i, this.r = o || Ra, this.d = l || this, this.set = u || js, this.pr = f || 0, this._next = r, r && (r._prev = this);
  }
  var t = a.prototype;
  return t.modifier = function(e, i, n) {
    this.mSet = this.mSet || this.set, this.set = cu, this.m = e, this.mt = n, this.tween = i;
  }, a;
}();
ue(Ws + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(a) {
  return Vs[a] = 1;
});
Se.TweenMax = Se.TweenLite = St;
Se.TimelineLite = Se.TimelineMax = oe;
ft = new oe({
  sortChildren: !1,
  defaults: Zi,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
Te.stringFilter = Sa;
var Gr = [], Rn = {}, hu = [], xo = 0, du = 0, as = function(t) {
  return (Rn[t] || hu).map(function(r) {
    return r();
  });
}, sn = function() {
  var t = Date.now(), r = [];
  t - xo > 2 && (as("matchMediaInit"), Gr.forEach(function(e) {
    var i = e.queries, n = e.conditions, s, o, l, u;
    for (o in i)
      s = Ue.matchMedia(i[o]).matches, s && (l = 1), s !== n[o] && (n[o] = s, u = 1);
    u && (e.revert(), l && r.push(e));
  }), as("matchMediaRevert"), r.forEach(function(e) {
    return e.onMatch(e, function(i) {
      return e.add(null, i);
    });
  }), xo = t, as("matchMedia"));
}, Ea = /* @__PURE__ */ function() {
  function a(r, e) {
    this.selector = e && ws(e), this.data = [], this._r = [], this.isReverted = !1, this.id = du++, r && this.add(r);
  }
  var t = a.prototype;
  return t.add = function(e, i, n) {
    gt(e) && (n = i, i = e, e = gt);
    var s = this, o = function() {
      var u = at, f = s.selector, d;
      return u && u !== s && u.data.push(s), n && (s.selector = ws(n)), at = s, d = i.apply(s, arguments), gt(d) && s._r.push(d), at = u, s.selector = f, s.isReverted = !1, d;
    };
    return s.last = o, e === gt ? o(s, function(l) {
      return s.add(null, l);
    }) : e ? s[e] = o : o;
  }, t.ignore = function(e) {
    var i = at;
    at = null, e(this), at = i;
  }, t.getTweens = function() {
    var e = [];
    return this.data.forEach(function(i) {
      return i instanceof a ? e.push.apply(e, i.getTweens()) : i instanceof St && !(i.parent && i.parent.data === "nested") && e.push(i);
    }), e;
  }, t.clear = function() {
    this._r.length = this.data.length = 0;
  }, t.kill = function(e, i) {
    var n = this;
    if (e ? function() {
      for (var o = n.getTweens(), l = n.data.length, u; l--; )
        u = n.data[l], u.data === "isFlip" && (u.revert(), u.getChildren(!0, !0, !1).forEach(function(f) {
          return o.splice(o.indexOf(f), 1);
        }));
      for (o.map(function(f) {
        return {
          g: f._dur || f._delay || f._sat && !f._sat.vars.immediateRender ? f.globalTime(0) : -1 / 0,
          t: f
        };
      }).sort(function(f, d) {
        return d.g - f.g || -1 / 0;
      }).forEach(function(f) {
        return f.t.revert(e);
      }), l = n.data.length; l--; )
        u = n.data[l], u instanceof oe ? u.data !== "nested" && (u.scrollTrigger && u.scrollTrigger.revert(), u.kill()) : !(u instanceof St) && u.revert && u.revert(e);
      n._r.forEach(function(f) {
        return f(e, n);
      }), n.isReverted = !0;
    }() : this.data.forEach(function(o) {
      return o.kill && o.kill();
    }), this.clear(), i) {
      for (var s = Gr.length; s--; )
        Gr[s].id === this.id && Gr.splice(s, 1);
      this._mqs && this._mqs.forEach(function(o) {
        return o.removeListener ? o.removeListener(sn) : o.removeEventListener("change", sn);
      }), this._mqs = null;
    }
  }, t.revert = function(e) {
    this.kill(e || {});
  }, a;
}(), _u = /* @__PURE__ */ function() {
  function a(r) {
    this.contexts = [], this.scope = r, at && at.data.push(this);
  }
  var t = a.prototype;
  return t.add = function(e, i, n) {
    Ke(e) || (e = {
      matches: e
    });
    var s = new Ea(0, n || this.scope), o = s.conditions = {}, l, u, f;
    at && !s.selector && (s.selector = at.selector), this.contexts.push(s), i = s.add("onMatch", i), s.queries = e;
    for (u in e)
      u === "all" ? f = 1 : (l = Ue.matchMedia(e[u]), l && (Gr.indexOf(s) < 0 && Gr.push(s), (o[u] = l.matches) && (f = 1), l.addListener ? l.addListener(sn) : l.addEventListener("change", sn), (s._mqs || (s._mqs = [])).push(l)));
    return f && i(s, function(d) {
      return s.add(null, d);
    }), this;
  }, t.revert = function(e) {
    this.kill(e || {});
  }, t.kill = function(e) {
    this.contexts.forEach(function(i) {
      return i.kill(e, !0);
    });
  }, a;
}(), Un = {
  registerPlugin: function() {
    for (var t = arguments.length, r = new Array(t), e = 0; e < t; e++)
      r[e] = arguments[e];
    r.forEach(function(i) {
      return ba(i);
    });
  },
  timeline: function(t) {
    return new oe(t);
  },
  getTweensOf: function(t, r) {
    return ft.getTweensOf(t, r);
  },
  getProperty: function(t, r, e, i) {
    At(t) && (t = De(t)[0]);
    var n = Vr(t || {}).get, s = e ? la : aa;
    return e === "native" && (e = ""), t && (r ? s((ve[r] && ve[r].get || n)(t, r, e, i)) : function(o, l, u) {
      return s((ve[o] && ve[o].get || n)(t, o, l, u));
    });
  },
  quickSetter: function(t, r, e) {
    if (t = De(t), t.length > 1) {
      var i = t.map(function(f) {
        return he.quickSetter(f, r, e);
      }), n = i.length;
      return function(f) {
        for (var d = n; d--; )
          i[d](f);
      };
    }
    t = t[0] || {};
    var s = ve[r], o = Vr(t), l = o.harness && (o.harness.aliases || {})[r] || r, u = s ? function(f) {
      var d = new s();
      ci._pt = 0, d.init(t, e ? f + e : f, ci, 0, [t]), d.render(1, d), ci._pt && Zs(1, ci);
    } : o.set(t, l);
    return s ? u : function(f) {
      return u(t, l, e ? f + e : f, o, 1);
    };
  },
  quickTo: function(t, r, e) {
    var i, n = he.to(t, ke((i = {}, i[r] = "+=0.1", i.paused = !0, i.stagger = 0, i), e || {})), s = function(l, u, f) {
      return n.resetTo(r, l, u, f);
    };
    return s.tween = n, s;
  },
  isTweening: function(t) {
    return ft.getTweensOf(t, !0).length > 0;
  },
  defaults: function(t) {
    return t && t.ease && (t.ease = qr(t.ease, Zi.ease)), po(Zi, t || {});
  },
  config: function(t) {
    return po(Te, t || {});
  },
  registerEffect: function(t) {
    var r = t.name, e = t.effect, i = t.plugins, n = t.defaults, s = t.extendTimeline;
    (i || "").split(",").forEach(function(o) {
      return o && !ve[o] && !Se[o] && Ji(r + " effect requires " + o + " plugin.");
    }), is[r] = function(o, l, u) {
      return e(De(o), ke(l || {}, n), u);
    }, s && (oe.prototype[r] = function(o, l, u) {
      return this.add(is[r](o, Ke(l) ? l : (u = l) && {}, this), u);
    });
  },
  registerEase: function(t, r) {
    G[t] = qr(r);
  },
  parseEase: function(t, r) {
    return arguments.length ? qr(t, r) : G;
  },
  getById: function(t) {
    return ft.getById(t);
  },
  exportRoot: function(t, r) {
    t === void 0 && (t = {});
    var e = new oe(t), i, n;
    for (e.smoothChildTiming = le(t.smoothChildTiming), ft.remove(e), e._dp = 0, e._time = e._tTime = ft._time, i = ft._first; i; )
      n = i._next, (r || !(!i._dur && i instanceof St && i.vars.onComplete === i._targets[0])) && We(e, i, i._start - i._delay), i = n;
    return We(ft, e, 0), e;
  },
  context: function(t, r) {
    return t ? new Ea(t, r) : at;
  },
  matchMedia: function(t) {
    return new _u(t);
  },
  matchMediaRefresh: function() {
    return Gr.forEach(function(t) {
      var r = t.conditions, e, i;
      for (i in r)
        r[i] && (r[i] = !1, e = 1);
      e && t.revert();
    }) || sn();
  },
  addEventListener: function(t, r) {
    var e = Rn[t] || (Rn[t] = []);
    ~e.indexOf(r) || e.push(r);
  },
  removeEventListener: function(t, r) {
    var e = Rn[t], i = e && e.indexOf(r);
    i >= 0 && e.splice(i, 1);
  },
  utils: {
    wrap: Wl,
    wrapYoyo: ql,
    distribute: pa,
    random: ma,
    snap: ga,
    normalize: Vl,
    getUnit: qt,
    clamp: Yl,
    splitColor: wa,
    toArray: De,
    selector: ws,
    mapRange: ya,
    pipe: Xl,
    unitize: Ul,
    interpolate: Gl,
    shuffle: _a
  },
  install: ra,
  effects: is,
  ticker: xe,
  updateRoot: oe.updateRoot,
  plugins: ve,
  globalTimeline: ft,
  core: {
    PropTween: fe,
    globals: ia,
    Tween: St,
    Timeline: oe,
    Animation: nn,
    getCache: Vr,
    _removeLinkedListItem: Qn,
    reverting: function() {
      return It;
    },
    context: function(t) {
      return t && at && (at.data.push(t), t._ctx = at), at;
    },
    suppressOverwrites: function(t) {
      return Bs = t;
    }
  }
};
ue("to,from,fromTo,delayedCall,set,killTweensOf", function(a) {
  return Un[a] = St[a];
});
xe.add(oe.updateRoot);
ci = Un.to({}, {
  duration: 0
});
var pu = function(t, r) {
  for (var e = t._pt; e && e.p !== r && e.op !== r && e.fp !== r; )
    e = e._next;
  return e;
}, gu = function(t, r) {
  var e = t._targets, i, n, s;
  for (i in r)
    for (n = e.length; n--; )
      s = t._ptLookup[n][i], s && (s = s.d) && (s._pt && (s = pu(s, i)), s && s.modifier && s.modifier(r[i], t, e[n], i));
}, ls = function(t, r) {
  return {
    name: t,
    headless: 1,
    rawVars: 1,
    //don't pre-process function-based values or "random()" strings.
    init: function(i, n, s) {
      s._onInit = function(o) {
        var l, u;
        if (At(n) && (l = {}, ue(n, function(f) {
          return l[f] = 1;
        }), n = l), r) {
          l = {};
          for (u in n)
            l[u] = r(n[u]);
          n = l;
        }
        gu(o, n);
      };
    }
  };
}, he = Un.registerPlugin({
  name: "attr",
  init: function(t, r, e, i, n) {
    var s, o, l;
    this.tween = e;
    for (s in r)
      l = t.getAttribute(s) || "", o = this.add(t, "setAttribute", (l || 0) + "", r[s], i, n, 0, 0, s), o.op = s, o.b = l, this._props.push(s);
  },
  render: function(t, r) {
    for (var e = r._pt; e; )
      It ? e.set(e.t, e.p, e.b, e) : e.r(t, e.d), e = e._next;
  }
}, {
  name: "endArray",
  headless: 1,
  init: function(t, r) {
    for (var e = r.length; e--; )
      this.add(t, e, t[e] || 0, r[e], 0, 0, 0, 0, 0, 1);
  }
}, ls("roundProps", Ts), ls("modifiers"), ls("snap", ga)) || Un;
St.version = oe.version = he.version = "3.15.1";
ea = 1;
$s() && Ti();
G.Power0;
G.Power1;
G.Power2;
G.Power3;
G.Power4;
G.Linear;
G.Quad;
G.Cubic;
G.Quart;
G.Quint;
G.Strong;
G.Elastic;
G.Back;
G.SteppedEase;
G.Bounce;
G.Sine;
G.Expo;
G.Circ;
/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var bo, vr, _i, Js, Xr, wo, to, mu = function() {
  return typeof window < "u";
}, lr = {}, Br = 180 / Math.PI, pi = Math.PI / 180, ni = Math.atan2, To = 1e8, eo = /([A-Z])/g, vu = /(left|right|width|margin|padding|x)/i, yu = /[\s,\(]\S/, qe = {
  autoAlpha: "opacity,visibility",
  scale: "scaleX,scaleY",
  alpha: "opacity"
}, ks = function(t, r) {
  return r.set(r.t, r.p, Math.round((r.s + r.c * t) * 1e4) / 1e4 + r.u, r);
}, xu = function(t, r) {
  return r.set(r.t, r.p, t === 1 ? r.e : Math.round((r.s + r.c * t) * 1e4) / 1e4 + r.u, r);
}, bu = function(t, r) {
  return r.set(r.t, r.p, t ? Math.round((r.s + r.c * t) * 1e4) / 1e4 + r.u : r.b, r);
}, wu = function(t, r) {
  return r.set(r.t, r.p, t === 1 ? r.e : t ? Math.round((r.s + r.c * t) * 1e4) / 1e4 + r.u : r.b, r);
}, Tu = function(t, r) {
  var e = r.s + r.c * t;
  r.set(r.t, r.p, ~~(e + (e < 0 ? -0.5 : 0.5)) + r.u, r);
}, za = function(t, r) {
  return r.set(r.t, r.p, t ? r.e : r.b, r);
}, Fa = function(t, r) {
  return r.set(r.t, r.p, t !== 1 ? r.b : r.e, r);
}, Su = function(t, r, e) {
  return t.style[r] = e;
}, ku = function(t, r, e) {
  return t.style.setProperty(r, e);
}, Cu = function(t, r, e) {
  return t._gsap[r] = e;
}, Pu = function(t, r, e) {
  return t._gsap.scaleX = t._gsap.scaleY = e;
}, Ou = function(t, r, e, i, n) {
  var s = t._gsap;
  s.scaleX = s.scaleY = e, s.renderTransform(n, s);
}, Mu = function(t, r, e, i, n) {
  var s = t._gsap;
  s[r] = e, s.renderTransform(n, s);
}, ct = "transform", ce = ct + "Origin", Ru = function a(t, r) {
  var e = this, i = this.target, n = i.style, s = i._gsap;
  if (t in lr && n) {
    if (this.tfm = this.tfm || {}, t !== "transform")
      t = qe[t] || t, ~t.indexOf(",") ? t.split(",").forEach(function(o) {
        return e.tfm[o] = ir(i, o);
      }) : this.tfm[t] = s.x ? s[t] : ir(i, t), t === ce && (this.tfm.zOrigin = s.zOrigin);
    else
      return qe.transform.split(",").forEach(function(o) {
        return a.call(e, o, r);
      });
    if (this.props.indexOf(ct) >= 0)
      return;
    s.svg && (this.svgo = i.getAttribute("data-svg-origin"), this.props.push(ce, r, "")), t = ct;
  }
  (n || r) && this.props.push(t, r, n[t]);
}, La = function(t) {
  t.translate && (t.removeProperty("translate"), t.removeProperty("scale"), t.removeProperty("rotate"));
}, Du = function() {
  var t = this.props, r = this.target, e = r.style, i = r._gsap, n, s;
  for (n = 0; n < t.length; n += 3)
    t[n + 1] ? t[n + 1] === 2 ? r[t[n]](t[n + 2]) : r[t[n]] = t[n + 2] : t[n + 2] ? e[t[n]] = t[n + 2] : e.removeProperty(t[n].substr(0, 2) === "--" ? t[n] : t[n].replace(eo, "-$1").toLowerCase());
  if (this.tfm) {
    for (s in this.tfm)
      i[s] = this.tfm[s];
    i.svg && (i.renderTransform(), r.setAttribute("data-svg-origin", this.svgo || "")), n = to(), (!n || !n.isStart) && !e[ct] && (La(e), i.zOrigin && e[ce] && (e[ce] += " " + i.zOrigin + "px", i.zOrigin = 0, i.renderTransform()), i.uncache = 1);
  }
}, Ia = function(t, r) {
  var e = {
    target: t,
    props: [],
    revert: Du,
    save: Ru
  };
  return t._gsap || he.core.getCache(t), r && t.style && t.nodeType && r.split(",").forEach(function(i) {
    return e.save(i);
  }), e;
}, Na, Cs = function(t, r) {
  var e = vr.createElementNS ? vr.createElementNS((r || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), t) : vr.createElement(t);
  return e && e.style ? e : vr.createElement(t);
}, we = function a(t, r, e) {
  var i = getComputedStyle(t);
  return i[r] || i.getPropertyValue(r.replace(eo, "-$1").toLowerCase()) || i.getPropertyValue(r) || !e && a(t, Si(r) || r, 1) || "";
}, So = "O,Moz,ms,Ms,Webkit".split(","), Si = function(t, r, e) {
  var i = r || Xr, n = i.style, s = 5;
  if (t in n && !e)
    return t;
  for (t = t.charAt(0).toUpperCase() + t.substr(1); s-- && !(So[s] + t in n); )
    ;
  return s < 0 ? null : (s === 3 ? "ms" : s >= 0 ? So[s] : "") + t;
}, Ps = function() {
  mu() && window.document && (bo = window, vr = bo.document, _i = vr.documentElement, Xr = Cs("div") || {
    style: {}
  }, Cs("div"), ct = Si(ct), ce = ct + "Origin", Xr.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0", Na = !!Si("perspective"), to = he.core.reverting, Js = 1);
}, ko = function(t) {
  var r = t.ownerSVGElement, e = Cs("svg", r && r.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), i = t.cloneNode(!0), n;
  i.style.display = "block", e.appendChild(i), _i.appendChild(e);
  try {
    n = i.getBBox();
  } catch {
  }
  return e.removeChild(i), _i.removeChild(e), n;
}, Co = function(t, r) {
  for (var e = r.length; e--; )
    if (t.hasAttribute(r[e]))
      return t.getAttribute(r[e]);
}, Ba = function(t) {
  var r, e;
  try {
    r = t.getBBox();
  } catch {
    r = ko(t), e = 1;
  }
  return r && (r.width || r.height) || e || (r = ko(t)), r && !r.width && !r.x && !r.y ? {
    x: +Co(t, ["x", "cx", "x1"]) || 0,
    y: +Co(t, ["y", "cy", "y1"]) || 0,
    width: 0,
    height: 0
  } : r;
}, Ya = function(t) {
  return !!(t.getCTM && (!t.parentNode || t.ownerSVGElement) && Ba(t));
}, Pr = function(t, r) {
  if (r) {
    var e = t.style, i;
    r in lr && r !== ce && (r = ct), e.removeProperty ? (i = r.substr(0, 2), (i === "ms" || r.substr(0, 6) === "webkit") && (r = "-" + r), e.removeProperty(i === "--" ? r : r.replace(eo, "-$1").toLowerCase())) : e.removeAttribute(r);
  }
}, yr = function(t, r, e, i, n, s) {
  var o = new fe(t._pt, r, e, 0, 1, s ? Fa : za);
  return t._pt = o, o.b = i, o.e = n, t._props.push(e), o;
}, Po = {
  deg: 1,
  rad: 1,
  turn: 1
}, Au = {
  grid: 1,
  flex: 1
}, Or = function a(t, r, e, i) {
  var n = parseFloat(e) || 0, s = (e + "").trim().substr((n + "").length) || "px", o = Xr.style, l = vu.test(r), u = t.tagName.toLowerCase() === "svg", f = (u ? "client" : "offset") + (l ? "Width" : "Height"), d = 100, _ = i === "px", c = i === "%", p, h, m, w;
  if (i === s || !n || Po[i] || Po[s])
    return n;
  if (s !== "px" && !_ && (n = a(t, r, e, "px")), w = t.getCTM && Ya(t), (c || s === "%") && (lr[r] || ~r.indexOf("adius")))
    return p = w ? t.getBBox()[l ? "width" : "height"] : t[f], xt(c ? n / p * d : n / 100 * p);
  if (o[l ? "width" : "height"] = d + (_ ? s : i), h = i !== "rem" && ~r.indexOf("adius") || i === "em" && t.appendChild && !u ? t : t.parentNode, w && (h = (t.ownerSVGElement || {}).parentNode), (!h || h === vr || !h.appendChild) && (h = vr.body), m = h._gsap, m && c && m.width && l && m.time === xe.time && !m.uncache)
    return xt(n / m.width * d);
  if (c && (r === "height" || r === "width")) {
    var b = t.style[r];
    t.style[r] = d + i, p = t[f], b ? t.style[r] = b : Pr(t, r);
  } else
    (c || s === "%") && !Au[we(h, "display")] && (o.position = we(t, "position")), h === t && (o.position = "static"), h.appendChild(Xr), p = Xr[f], h.removeChild(Xr), o.position = "absolute";
  return l && c && (m = Vr(h), m.time = xe.time, m.width = h[f]), xt(_ ? p * n / d : p && n ? d / p * n : 0);
}, ir = function(t, r, e, i) {
  var n;
  return Js || Ps(), r in qe && r !== "transform" && (r = qe[r], ~r.indexOf(",") && (r = r.split(",")[0])), lr[r] && r !== "transform" ? (n = an(t, i), n = r !== "transformOrigin" ? n[r] : n.svg ? n.origin : Wn(we(t, ce)) + " " + n.zOrigin + "px") : (n = t.style[r], (!n || n === "auto" || i || ~(n + "").indexOf("calc(")) && (n = Vn[r] && Vn[r](t, r, e) || we(t, r) || sa(t, r) || (r === "opacity" ? 1 : 0))), e && !~(n + "").trim().indexOf(" ") ? Or(t, r, n, e) + e : n;
}, Eu = function(t, r, e, i) {
  if (!e || e === "none") {
    var n = Si(r, t, 1), s = n && we(t, n, 1);
    s && s !== e ? (r = n, e = s) : r === "borderColor" && (e = we(t, "borderTopColor"));
  }
  var o = new fe(this._pt, t.style, r, 0, 1, Da), l = 0, u = 0, f, d, _, c, p, h, m, w, b, S, x, T;
  if (o.b = e, o.e = i, e += "", i += "", i.substring(0, 6) === "var(--" && (i = we(t, i.substring(4, i.indexOf(")")))), i === "auto" && (h = t.style[r], t.style[r] = i, i = we(t, r) || i, h ? t.style[r] = h : Pr(t, r)), f = [e, i], Sa(f), e = f[0], i = f[1], _ = e.match(fi) || [], T = i.match(fi) || [], T.length) {
    for (; d = fi.exec(i); )
      m = d[0], b = i.substring(l, d.index), p ? p = (p + 1) % 5 : (b.substr(-5) === "rgba(" || b.substr(-5) === "hsla(") && (p = 1), m !== (h = _[u++] || "") && (c = parseFloat(h) || 0, x = h.substr((c + "").length), m.charAt(1) === "=" && (m = di(c, m) + x), w = parseFloat(m), S = m.substr((w + "").length), l = fi.lastIndex - S.length, S || (S = S || Te.units[r] || x, l === i.length && (i += S, o.e += S)), x !== S && (c = Or(t, r, h, S) || 0), o._pt = {
        _next: o._pt,
        p: b || u === 1 ? b : ",",
        //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
        s: c,
        c: w - c,
        m: p && p < 4 || r === "zIndex" ? Math.round : 0
      });
    o.c = l < i.length ? i.substring(l, i.length) : "";
  } else
    o.r = r === "display" && i === "none" ? Fa : za;
  return ta.test(i) && (o.e = 0), this._pt = o, o;
}, Oo = {
  top: "0%",
  bottom: "100%",
  left: "0%",
  right: "100%",
  center: "50%"
}, zu = function(t) {
  var r = t.split(" "), e = r[0], i = r[1] || "50%";
  return (e === "top" || e === "bottom" || i === "left" || i === "right") && (t = e, e = i, i = t), r[0] = Oo[e] || e, r[1] = Oo[i] || i, r.join(" ");
}, Fu = function(t, r) {
  if (r.tween && r.tween._time === r.tween._dur) {
    var e = r.t, i = e.style, n = r.u, s = e._gsap, o, l, u;
    if (n === "all" || n === !0)
      i.cssText = "", l = 1;
    else
      for (n = n.split(","), u = n.length; --u > -1; )
        o = n[u], lr[o] && (l = 1, o = o === "transformOrigin" ? ce : ct), Pr(e, o);
    l && (Pr(e, ct), s && (s.svg && e.removeAttribute("transform"), i.scale = i.rotate = i.translate = "none", an(e, 1), s.uncache = 1, La(i)));
  }
}, Vn = {
  clearProps: function(t, r, e, i, n) {
    if (n.data !== "isFromStart") {
      var s = t._pt = new fe(t._pt, r, e, 0, 0, Fu);
      return s.u = i, s.pr = -10, s.tween = n, t._props.push(e), 1;
    }
  }
  /* className feature (about 0.4kb gzipped).
  , className(plugin, target, property, endValue, tween) {
  	let _renderClassName = (ratio, data) => {
  			data.css.render(ratio, data.css);
  			if (!ratio || ratio === 1) {
  				let inline = data.rmv,
  					target = data.t,
  					p;
  				target.setAttribute("class", ratio ? data.e : data.b);
  				for (p in inline) {
  					_removeProperty(target, p);
  				}
  			}
  		},
  		_getAllStyles = (target) => {
  			let styles = {},
  				computed = getComputedStyle(target),
  				p;
  			for (p in computed) {
  				if (isNaN(p) && p !== "cssText" && p !== "length") {
  					styles[p] = computed[p];
  				}
  			}
  			_setDefaults(styles, _parseTransform(target, 1));
  			return styles;
  		},
  		startClassList = target.getAttribute("class"),
  		style = target.style,
  		cssText = style.cssText,
  		cache = target._gsap,
  		classPT = cache.classPT,
  		inlineToRemoveAtEnd = {},
  		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
  		changingVars = {},
  		startVars = _getAllStyles(target),
  		transformRelated = /(transform|perspective)/i,
  		endVars, p;
  	if (classPT) {
  		classPT.r(1, classPT.d);
  		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
  	}
  	target.setAttribute("class", data.e);
  	endVars = _getAllStyles(target, true);
  	target.setAttribute("class", startClassList);
  	for (p in endVars) {
  		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
  			changingVars[p] = endVars[p];
  			if (!style[p] && style[p] !== "0") {
  				inlineToRemoveAtEnd[p] = 1;
  			}
  		}
  	}
  	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
  	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
  		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
  	}
  	_parseTransform(target, true); //to clear the caching of transforms
  	data.css = new gsap.plugins.css();
  	data.css.init(target, changingVars, tween);
  	plugin._props.push(...data.css._props);
  	return 1;
  }
  */
}, on = [1, 0, 0, 1, 0, 0], $a = {}, Xa = function(t) {
  return t === "matrix(1, 0, 0, 1, 0, 0)" || t === "none" || !t;
}, Mo = function(t) {
  var r = we(t, ct);
  return Xa(r) ? on : r.substr(7).match(Jo).map(xt);
}, ro = function(t, r) {
  var e = t._gsap || Vr(t), i = t.style, n = Mo(t), s, o, l, u;
  return e.svg && t.getAttribute("transform") ? (l = t.transform.baseVal.consolidate().matrix, n = [l.a, l.b, l.c, l.d, l.e, l.f], n.join(",") === "1,0,0,1,0,0" ? on : n) : (n === on && !t.offsetParent && t !== _i && !e.svg && (l = i.display, i.display = "block", s = t.parentNode, (!s || !t.offsetParent && !t.getBoundingClientRect().width) && (u = 1, o = t.nextElementSibling, _i.appendChild(t)), n = Mo(t), l ? i.display = l : Pr(t, "display"), u && (o ? s.insertBefore(t, o) : s ? s.appendChild(t) : _i.removeChild(t))), r && n.length > 6 ? [n[0], n[1], n[4], n[5], n[12], n[13]] : n);
}, Os = function(t, r, e, i, n, s) {
  var o = t._gsap, l = n || ro(t, !0), u = o.xOrigin || 0, f = o.yOrigin || 0, d = o.xOffset || 0, _ = o.yOffset || 0, c = l[0], p = l[1], h = l[2], m = l[3], w = l[4], b = l[5], S = r.split(" "), x = parseFloat(S[0]) || 0, T = parseFloat(S[1]) || 0, O, y, P, C;
  e ? l !== on && (y = c * m - p * h) && (P = x * (m / y) + T * (-h / y) + (h * b - m * w) / y, C = x * (-p / y) + T * (c / y) - (c * b - p * w) / y, x = P, T = C) : (O = Ba(t), x = O.x + (~S[0].indexOf("%") ? x / 100 * O.width : x), T = O.y + (~(S[1] || S[0]).indexOf("%") ? T / 100 * O.height : T)), i || i !== !1 && o.smooth ? (w = x - u, b = T - f, o.xOffset = d + (w * c + b * h) - w, o.yOffset = _ + (w * p + b * m) - b) : o.xOffset = o.yOffset = 0, o.xOrigin = x, o.yOrigin = T, o.smooth = !!i, o.origin = r, o.originIsAbsolute = !!e, t.style[ce] = "0px 0px", s && (yr(s, o, "xOrigin", u, x), yr(s, o, "yOrigin", f, T), yr(s, o, "xOffset", d, o.xOffset), yr(s, o, "yOffset", _, o.yOffset)), t.setAttribute("data-svg-origin", x + " " + T);
}, an = function(t, r) {
  var e = t._gsap || new Ca(t);
  if ("x" in e && !r && !e.uncache)
    return e;
  var i = t.style, n = e.scaleX < 0, s = "px", o = "deg", l = getComputedStyle(t), u = we(t, ce) || "0", f, d, _, c, p, h, m, w, b, S, x, T, O, y, P, C, k, B, R, H, I, K, W, E, j, rt, g, st, Kt, Ee, ht, Et;
  return f = d = _ = h = m = w = b = S = x = 0, c = p = 1, e.svg = !!(t.getCTM && Ya(t)), l.translate && ((l.translate !== "none" || l.scale !== "none" || l.rotate !== "none") && (i[ct] = (l.translate !== "none" ? "translate3d(" + (l.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (l.rotate !== "none" ? "rotate(" + l.rotate + ") " : "") + (l.scale !== "none" ? "scale(" + l.scale.split(" ").join(",") + ") " : "") + (l[ct] !== "none" ? l[ct] : "")), i.scale = i.rotate = i.translate = "none"), y = ro(t, e.svg), e.svg && (e.uncache ? (j = t.getBBox(), u = e.xOrigin - j.x + "px " + (e.yOrigin - j.y) + "px", E = "") : E = !r && t.getAttribute("data-svg-origin"), Os(t, E || u, !!E || e.originIsAbsolute, e.smooth !== !1, y)), T = e.xOrigin || 0, O = e.yOrigin || 0, y !== on && (B = y[0], R = y[1], H = y[2], I = y[3], f = K = y[4], d = W = y[5], y.length === 6 ? (c = Math.sqrt(B * B + R * R), p = Math.sqrt(I * I + H * H), h = B || R ? ni(R, B) * Br : 0, b = H || I ? ni(H, I) * Br + h : 0, b && (p *= Math.abs(Math.cos(b * pi))), e.svg && (f -= T - (T * B + O * H), d -= O - (T * R + O * I))) : (Et = y[6], Ee = y[7], g = y[8], st = y[9], Kt = y[10], ht = y[11], f = y[12], d = y[13], _ = y[14], P = ni(Et, Kt), m = P * Br, P && (C = Math.cos(-P), k = Math.sin(-P), E = K * C + g * k, j = W * C + st * k, rt = Et * C + Kt * k, g = K * -k + g * C, st = W * -k + st * C, Kt = Et * -k + Kt * C, ht = Ee * -k + ht * C, K = E, W = j, Et = rt), P = ni(-H, Kt), w = P * Br, P && (C = Math.cos(-P), k = Math.sin(-P), E = B * C - g * k, j = R * C - st * k, rt = H * C - Kt * k, ht = I * k + ht * C, B = E, R = j, H = rt), P = ni(R, B), h = P * Br, P && (C = Math.cos(P), k = Math.sin(P), E = B * C + R * k, j = K * C + W * k, R = R * C - B * k, W = W * C - K * k, B = E, K = j), m && Math.abs(m) + Math.abs(h) > 359.9 && (m = h = 0, w = 180 - w), c = xt(Math.sqrt(B * B + R * R + H * H)), p = xt(Math.sqrt(W * W + Et * Et)), P = ni(K, W), b = Math.abs(P) > 2e-4 ? P * Br : 0, x = ht ? 1 / (ht < 0 ? -ht : ht) : 0), e.svg && (E = t.getAttribute("transform"), e.forceCSS = t.setAttribute("transform", "") || !Xa(we(t, ct)), E && t.setAttribute("transform", E))), Math.abs(b) > 90 && Math.abs(b) < 270 && (n ? (c *= -1, b += h <= 0 ? 180 : -180, h += h <= 0 ? 180 : -180) : (p *= -1, b += b <= 0 ? 180 : -180)), r = r || e.uncache, e.x = f - ((e.xPercent = f && (!r && e.xPercent || (Math.round(t.offsetWidth / 2) === Math.round(-f) ? -50 : 0))) ? t.offsetWidth * e.xPercent / 100 : 0) + s, e.y = d - ((e.yPercent = d && (!r && e.yPercent || (Math.round(t.offsetHeight / 2) === Math.round(-d) ? -50 : 0))) ? t.offsetHeight * e.yPercent / 100 : 0) + s, e.z = _ + s, e.scaleX = xt(c), e.scaleY = xt(p), e.rotation = xt(h) + o, e.rotationX = xt(m) + o, e.rotationY = xt(w) + o, e.skewX = b + o, e.skewY = S + o, e.transformPerspective = x + s, (e.zOrigin = parseFloat(u.split(" ")[2]) || !r && e.zOrigin || 0) && (i[ce] = Wn(u)), e.xOffset = e.yOffset = 0, e.force3D = Te.force3D, e.renderTransform = e.svg ? Iu : Na ? Ua : Lu, e.uncache = 0, e;
}, Wn = function(t) {
  return (t = t.split(" "))[0] + " " + t[1];
}, us = function(t, r, e) {
  var i = qt(r);
  return xt(parseFloat(r) + parseFloat(Or(t, "x", e + "px", i))) + i;
}, Lu = function(t, r) {
  r.z = "0px", r.rotationY = r.rotationX = "0deg", r.force3D = 0, Ua(t, r);
}, Ir = "0deg", Ri = "0px", Nr = ") ", Ua = function(t, r) {
  var e = r || this, i = e.xPercent, n = e.yPercent, s = e.x, o = e.y, l = e.z, u = e.rotation, f = e.rotationY, d = e.rotationX, _ = e.skewX, c = e.skewY, p = e.scaleX, h = e.scaleY, m = e.transformPerspective, w = e.force3D, b = e.target, S = e.zOrigin, x = "", T = w === "auto" && t && t !== 1 || w === !0;
  if (S && (d !== Ir || f !== Ir)) {
    var O = parseFloat(f) * pi, y = Math.sin(O), P = Math.cos(O), C;
    O = parseFloat(d) * pi, C = Math.cos(O), s = us(b, s, y * C * -S), o = us(b, o, -Math.sin(O) * -S), l = us(b, l, P * C * -S + S);
  }
  m !== Ri && (x += "perspective(" + m + Nr), (i || n) && (x += "translate(" + i + "%, " + n + "%) "), (T || s !== Ri || o !== Ri || l !== Ri) && (x += l !== Ri || T ? "translate3d(" + s + ", " + o + ", " + l + ") " : "translate(" + s + ", " + o + Nr), u !== Ir && (x += "rotate(" + u + Nr), f !== Ir && (x += "rotateY(" + f + Nr), d !== Ir && (x += "rotateX(" + d + Nr), (_ !== Ir || c !== Ir) && (x += "skew(" + _ + ", " + c + Nr), (p !== 1 || h !== 1) && (x += "scale(" + p + ", " + h + Nr), b.style[ct] = x || "translate(0, 0)";
}, Iu = function(t, r) {
  var e = r || this, i = e.xPercent, n = e.yPercent, s = e.x, o = e.y, l = e.rotation, u = e.skewX, f = e.skewY, d = e.scaleX, _ = e.scaleY, c = e.target, p = e.xOrigin, h = e.yOrigin, m = e.xOffset, w = e.yOffset, b = e.forceCSS, S = parseFloat(s), x = parseFloat(o), T, O, y, P, C;
  l = parseFloat(l), u = parseFloat(u), f = parseFloat(f), f && (f = parseFloat(f), u += f, l += f), l || u ? (l *= pi, u *= pi, T = Math.cos(l) * d, O = Math.sin(l) * d, y = Math.sin(l - u) * -_, P = Math.cos(l - u) * _, u && (f *= pi, C = Math.tan(u - f), C = Math.sqrt(1 + C * C), y *= C, P *= C, f && (C = Math.tan(f), C = Math.sqrt(1 + C * C), T *= C, O *= C)), T = xt(T), O = xt(O), y = xt(y), P = xt(P)) : (T = d, P = _, O = y = 0), (S && !~(s + "").indexOf("px") || x && !~(o + "").indexOf("px")) && (S = Or(c, "x", s, "px"), x = Or(c, "y", o, "px")), (p || h || m || w) && (S = xt(S + p - (p * T + h * y) + m), x = xt(x + h - (p * O + h * P) + w)), (i || n) && (C = c.getBBox(), S = xt(S + i / 100 * C.width), x = xt(x + n / 100 * C.height)), C = "matrix(" + T + "," + O + "," + y + "," + P + "," + S + "," + x + ")", c.setAttribute("transform", C), b && (c.style[ct] = C);
}, Nu = function(t, r, e, i, n) {
  var s = 360, o = At(n), l = parseFloat(n) * (o && ~n.indexOf("rad") ? Br : 1), u = l - i, f = i + u + "deg", d, _;
  return o && (d = n.split("_")[1], d === "short" && (u %= s, u !== u % (s / 2) && (u += u < 0 ? s : -s)), d === "cw" && u < 0 ? u = (u + s * To) % s - ~~(u / s) * s : d === "ccw" && u > 0 && (u = (u - s * To) % s - ~~(u / s) * s)), t._pt = _ = new fe(t._pt, r, e, i, u, xu), _.e = f, _.u = "deg", t._props.push(e), _;
}, Ro = function(t, r) {
  for (var e in r)
    t[e] = r[e];
  return t;
}, Bu = function(t, r, e) {
  var i = Ro({}, e._gsap), n = "perspective,force3D,transformOrigin,svgOrigin", s = e.style, o, l, u, f, d, _, c, p;
  i.svg ? (u = e.getAttribute("transform"), e.setAttribute("transform", ""), s[ct] = r, o = an(e, 1), Pr(e, ct), e.setAttribute("transform", u)) : (u = getComputedStyle(e)[ct], s[ct] = r, o = an(e, 1), s[ct] = u);
  for (l in lr)
    u = i[l], f = o[l], u !== f && n.indexOf(l) < 0 && (c = qt(u), p = qt(f), d = c !== p ? Or(e, l, u, p) : parseFloat(u), _ = parseFloat(f), t._pt = new fe(t._pt, o, l, d, _ - d, ks), t._pt.u = p || 0, t._props.push(l));
  Ro(o, i);
};
ue("padding,margin,Width,Radius", function(a, t) {
  var r = "Top", e = "Right", i = "Bottom", n = "Left", s = (t < 3 ? [r, e, i, n] : [r + n, r + e, i + e, i + n]).map(function(o) {
    return t < 2 ? a + o : "border" + o + a;
  });
  Vn[t > 1 ? "border" + a : a] = function(o, l, u, f, d) {
    var _, c;
    if (arguments.length < 4)
      return _ = s.map(function(p) {
        return ir(o, p, u);
      }), c = _.join(" "), c.split(_[0]).length === 5 ? _[0] : c;
    _ = (f + "").split(" "), c = {}, s.forEach(function(p, h) {
      return c[p] = _[h] = _[h] || _[(h - 1) / 2 | 0];
    }), o.init(l, c, d);
  };
});
var Va = {
  name: "css",
  register: Ps,
  targetTest: function(t) {
    return t.style && t.nodeType;
  },
  init: function(t, r, e, i, n) {
    var s = this._props, o = t.style, l = e.vars.startAt, u, f, d, _, c, p, h, m, w, b, S, x, T, O, y, P, C;
    Js || Ps(), this.styles = this.styles || Ia(t), P = this.styles.props, this.tween = e;
    for (h in r)
      if (h !== "autoRound" && (f = r[h], !(ve[h] && Pa(h, r, e, i, t, n)))) {
        if (c = typeof f, p = Vn[h], c === "function" && (f = f.call(e, i, t, n), c = typeof f), c === "string" && ~f.indexOf("random(") && (f = en(f)), p)
          p(this, t, h, f, e) && (y = 1);
        else if (h.substr(0, 2) === "--")
          u = (getComputedStyle(t).getPropertyValue(h) + "").trim(), f += "", Tr.lastIndex = 0, Tr.test(u) || (m = qt(u), w = qt(f), w ? m !== w && (u = Or(t, h, u, w) + w) : m && (f += m)), this.add(o, "setProperty", u, f, i, n, 0, 0, h), s.push(h), P.push(h, 0, o[h]);
        else if (c !== "undefined") {
          if (l && h in l ? (u = typeof l[h] == "function" ? l[h].call(e, i, t, n) : l[h], At(u) && ~u.indexOf("random(") && (u = en(u)), qt(u + "") || u === "auto" || (u += Te.units[h] || qt(ir(t, h)) || ""), (u + "").charAt(1) === "=" && (u = ir(t, h))) : u = ir(t, h), _ = parseFloat(u), b = c === "string" && f.charAt(1) === "=" && f.substr(0, 2), b && (f = f.substr(2)), d = parseFloat(f), h in qe && (h === "autoAlpha" && (_ === 1 && ir(t, "visibility") === "hidden" && d && (_ = 0), P.push("visibility", 0, o.visibility), yr(this, o, "visibility", _ ? "inherit" : "hidden", d ? "inherit" : "hidden", !d)), h !== "scale" && h !== "transform" && (h = qe[h], ~h.indexOf(",") && (h = h.split(",")[0]))), S = h in lr, S) {
            if (this.styles.save(h), C = f, c === "string" && f.substring(0, 6) === "var(--") {
              if (f = we(t, f.substring(4, f.indexOf(")"))), f.substring(0, 5) === "calc(") {
                var k = t.style.perspective;
                t.style.perspective = f, f = we(t, "perspective"), k ? t.style.perspective = k : Pr(t, "perspective");
              }
              d = parseFloat(f);
            }
            if (x || (T = t._gsap, T.renderTransform && !r.parseTransform || an(t, r.parseTransform), O = r.smoothOrigin !== !1 && T.smooth, x = this._pt = new fe(this._pt, o, ct, 0, 1, T.renderTransform, T, 0, -1), x.dep = 1), h === "scale")
              this._pt = new fe(this._pt, T, "scaleY", T.scaleY, (b ? di(T.scaleY, b + d) : d) - T.scaleY || 0, ks), this._pt.u = 0, s.push("scaleY", h), h += "X";
            else if (h === "transformOrigin") {
              P.push(ce, 0, o[ce]), f = zu(f), T.svg ? Os(t, f, 0, O, 0, this) : (w = parseFloat(f.split(" ")[2]) || 0, w !== T.zOrigin && yr(this, T, "zOrigin", T.zOrigin, w), yr(this, o, h, Wn(u), Wn(f)));
              continue;
            } else if (h === "svgOrigin") {
              Os(t, f, 1, O, 0, this);
              continue;
            } else if (h in $a) {
              Nu(this, T, h, _, b ? di(_, b + f) : f);
              continue;
            } else if (h === "smoothOrigin") {
              yr(this, T, "smooth", T.smooth, f);
              continue;
            } else if (h === "force3D") {
              T[h] = f;
              continue;
            } else if (h === "transform") {
              Bu(this, f, t);
              continue;
            }
          } else h in o || (h = Si(h) || h);
          if (S || (d || d === 0) && (_ || _ === 0) && !yu.test(f) && h in o)
            m = (u + "").substr((_ + "").length), d || (d = 0), w = qt(f) || (h in Te.units ? Te.units[h] : m), m !== w && (_ = Or(t, h, u, w)), this._pt = new fe(this._pt, S ? T : o, h, _, (b ? di(_, b + d) : d) - _, !S && (w === "px" || h === "zIndex") && r.autoRound !== !1 ? Tu : ks), this._pt.u = w || 0, S && C !== f ? (this._pt.b = u, this._pt.e = C, this._pt.r = wu) : m !== w && w !== "%" && (this._pt.b = u, this._pt.r = bu);
          else if (h in o)
            Eu.call(this, t, h, u, b ? b + f : f);
          else if (h in t)
            this.add(t, h, u || t[h], b ? b + f : f, i, n);
          else if (h !== "parseTransform") {
            Us(h, f);
            continue;
          }
          S || (h in o ? P.push(h, 0, o[h]) : typeof t[h] == "function" ? P.push(h, 2, t[h]()) : P.push(h, 1, u || t[h])), s.push(h);
        }
      }
    y && Aa(this);
  },
  render: function(t, r) {
    if (r.tween._time || !to())
      for (var e = r._pt; e; )
        e.r(t, e.d), e = e._next;
    else
      r.styles.revert();
  },
  get: ir,
  aliases: qe,
  getSetter: function(t, r, e) {
    var i = qe[r];
    return i && i.indexOf(",") < 0 && (r = i), r in lr && r !== ce && (t._gsap.x || ir(t, "x")) ? e && wo === e ? r === "scale" ? Pu : Cu : (wo = e || {}) && (r === "scale" ? Ou : Mu) : t.style && !Ys(t.style[r]) ? Su : ~r.indexOf("-") ? ku : Qs(t, r);
  },
  core: {
    _removeProperty: Pr,
    _getMatrix: ro
  }
};
he.utils.checkPrefix = Si;
he.core.getStyleSaver = Ia;
(function(a, t, r, e) {
  var i = ue(a + "," + t + "," + r, function(n) {
    lr[n] = 1;
  });
  ue(t, function(n) {
    Te.units[n] = "deg", $a[n] = 1;
  }), qe[i[13]] = a + "," + t, ue(e, function(n) {
    var s = n.split(":");
    qe[s[1]] = i[s[0]];
  });
})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
ue("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(a) {
  Te.units[a] = "px";
});
he.registerPlugin(Va);
var ln = he.registerPlugin(Va) || he;
ln.core.Tween;
function Yu(a, t) {
  for (var r = 0; r < t.length; r++) {
    var e = t[r];
    e.enumerable = e.enumerable || !1, e.configurable = !0, "value" in e && (e.writable = !0), Object.defineProperty(a, e.key, e);
  }
}
function $u(a, t, r) {
  return t && Yu(a.prototype, t), a;
}
/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var Lt, Dn, ae, xr, br, gi, Wa, Yr, mi, qa, sr, Be, Ga, Ha = function() {
  return Lt || typeof window < "u" && (Lt = window.gsap) && Lt.registerPlugin && Lt;
}, Ka = 1, hi = [], X = [], He = [], Vi = Date.now, Ms = function(t, r) {
  return r;
}, Xu = function() {
  var t = mi.core, r = t.bridge || {}, e = t._scrollers, i = t._proxies;
  e.push.apply(e, X), i.push.apply(i, He), X = e, He = i, Ms = function(s, o) {
    return r[s](o);
  };
}, Sr = function(t, r) {
  return ~He.indexOf(t) && He[He.indexOf(t) + 1][r];
}, Wi = function(t) {
  return !!~qa.indexOf(t);
}, Jt = function(t, r, e, i, n) {
  return t.addEventListener(r, e, {
    passive: i !== !1,
    capture: !!n
  });
}, Zt = function(t, r, e, i) {
  return t.removeEventListener(r, e, !!i);
}, gn = "scrollLeft", mn = "scrollTop", Rs = function() {
  return sr && sr.isPressed || X.cache++;
}, qn = function(t, r) {
  var e = function i(n) {
    if (n || n === 0) {
      Ka && ae.history.scrollRestoration !== "manual" && (ae.history.scrollRestoration = "manual");
      var s = sr && sr.isPressed;
      n = i.v = Math.round(n) || (sr && sr.iOS ? 1 : 0), t(n), i.cacheID = X.cache, s && Ms("ss", n);
    } else (r || X.cache !== i.cacheID || Ms("ref")) && (i.cacheID = X.cache, i.v = t());
    return i.v + i.offset;
  };
  return e.offset = 0, t && e;
}, ie = {
  s: gn,
  p: "left",
  p2: "Left",
  os: "right",
  os2: "Right",
  d: "width",
  d2: "Width",
  a: "x",
  sc: qn(function(a) {
    return arguments.length ? ae.scrollTo(a, Pt.sc()) : ae.pageXOffset || xr[gn] || br[gn] || gi[gn] || 0;
  })
}, Pt = {
  s: mn,
  p: "top",
  p2: "Top",
  os: "bottom",
  os2: "Bottom",
  d: "height",
  d2: "Height",
  a: "y",
  op: ie,
  sc: qn(function(a) {
    return arguments.length ? ae.scrollTo(ie.sc(), a) : ae.pageYOffset || xr[mn] || br[mn] || gi[mn] || 0;
  })
}, se = function(t, r) {
  return (r && r._ctx && r._ctx.selector || Lt.utils.toArray)(t)[0] || (typeof t == "string" && Lt.config().nullTargetWarn !== !1 ? console.warn("Element not found:", t) : null);
}, Uu = function(t, r) {
  for (var e = r.length; e--; )
    if (r[e] === t || r[e].contains(t))
      return !0;
  return !1;
}, Mr = function(t, r) {
  var e = r.s, i = r.sc;
  Wi(t) && (t = xr.scrollingElement || br);
  var n = X.indexOf(t), s = i === Pt.sc ? 1 : 2;
  !~n && (n = X.push(t) - 1), X[n + s] || Jt(t, "scroll", Rs);
  var o = X[n + s], l = o || (X[n + s] = qn(Sr(t, e), !0) || (Wi(t) ? i : qn(function(u) {
    return arguments.length ? t[e] = u : t[e];
  })));
  return l.target = t, o || (l.smooth = Lt.getProperty(t, "scrollBehavior") === "smooth"), l;
}, Ds = function(t, r, e) {
  var i = t, n = t, s = Vi(), o = s, l = r || 50, u = Math.max(500, l * 3), f = function(p, h) {
    var m = Vi();
    h || m - s > l ? (n = i, i = p, o = s, s = m) : e ? i += p : i = n + (p - n) / (m - o) * (s - o);
  }, d = function() {
    n = i = e ? 0 : i, o = s = 0;
  }, _ = function(p) {
    var h = o, m = n, w = Vi();
    return (p || p === 0) && p !== i && f(p), s === o || w - o > u ? 0 : (i + (e ? m : -m)) / ((e ? w : s) - h) * 1e3;
  };
  return {
    update: f,
    reset: d,
    getVelocity: _
  };
}, Di = function(t, r) {
  return r && !t._gsapAllow && t.cancelable !== !1 && t.preventDefault(), t.changedTouches ? t.changedTouches[0] : t;
}, Do = function(t) {
  var r = Math.max.apply(Math, t), e = Math.min.apply(Math, t);
  return Math.abs(r) >= Math.abs(e) ? r : e;
}, ja = function() {
  mi = Lt.core.globals().ScrollTrigger, mi && mi.core && Xu();
}, Qa = function(t) {
  return Lt = t || Ha(), !Dn && Lt && typeof document < "u" && document.body && (ae = window, xr = document, br = xr.documentElement, gi = xr.body, qa = [ae, xr, br, gi], Lt.utils.clamp, Ga = Lt.core.context || function() {
  }, Yr = "onpointerenter" in gi ? "pointer" : "mouse", Wa = bt.isTouch = ae.matchMedia && ae.matchMedia("(hover: none), (pointer: coarse)").matches ? 1 : "ontouchstart" in ae || navigator.maxTouchPoints > 0 || navigator.msMaxTouchPoints > 0 ? 2 : 0, Be = bt.eventTypes = ("ontouchstart" in br ? "touchstart,touchmove,touchcancel,touchend" : "onpointerdown" in br ? "pointerdown,pointermove,pointercancel,pointerup" : "mousedown,mousemove,mouseup,mouseup").split(","), setTimeout(function() {
    return Ka = 0;
  }, 500), Dn = 1), mi || ja(), Dn;
};
ie.op = Pt;
X.cache = 0;
var bt = /* @__PURE__ */ function() {
  function a(r) {
    this.init(r);
  }
  var t = a.prototype;
  return t.init = function(e) {
    Dn || Qa(Lt) || console.warn("Please gsap.registerPlugin(Observer)"), mi || ja();
    var i = e.tolerance, n = e.dragMinimum, s = e.type, o = e.target, l = e.lineHeight, u = e.debounce, f = e.preventDefault, d = e.onStop, _ = e.onStopDelay, c = e.ignore, p = e.wheelSpeed, h = e.event, m = e.onDragStart, w = e.onDragEnd, b = e.onDrag, S = e.onPress, x = e.onRelease, T = e.onRight, O = e.onLeft, y = e.onUp, P = e.onDown, C = e.onChangeX, k = e.onChangeY, B = e.onChange, R = e.onToggleX, H = e.onToggleY, I = e.onHover, K = e.onHoverEnd, W = e.onMove, E = e.ignoreCheck, j = e.isNormalizer, rt = e.onGestureStart, g = e.onGestureEnd, st = e.onWheel, Kt = e.onEnable, Ee = e.onDisable, ht = e.onClick, Et = e.scrollSpeed, Nt = e.capture, dt = e.allowClicks, jt = e.lockAxis, Bt = e.onLockAxis;
    this.target = o = se(o) || br, this.vars = e, c && (c = Lt.utils.toArray(c)), i = i || 1e-9, n = n || 0, p = p || 1, Et = Et || 1, s = s || "wheel,touch,pointer", u = u !== !1, l || (l = parseFloat(ae.getComputedStyle(gi).lineHeight) || 22);
    var ur, Yt, Qt, Q, mt, ne, de, v = this, _e = 0, je = 0, fr = e.passive || !f && e.passive !== !1, _t = Mr(o, ie), Qe = Mr(o, Pt), cr = _t(), Dr = Qe(), Ot = ~s.indexOf("touch") && !~s.indexOf("pointer") && Be[0] === "pointerdown", hr = Wi(o), vt = o.ownerDocument || xr, ze = [0, 0, 0], Ce = [0, 0, 0], Ze = 0, Ci = function() {
      return Ze = Vi();
    }, wt = function(z, Z) {
      return (v.event = z) && c && Uu(z.target, c) || Z && Ot && z.pointerType !== "touch" || E && E(z, Z);
    }, hn = function() {
      v._vx.reset(), v._vy.reset(), Yt.pause(), d && d(v);
    }, Je = function() {
      var z = v.deltaX = Do(ze), Z = v.deltaY = Do(Ce), M = Math.abs(z) >= i, F = Math.abs(Z) >= i;
      B && (M || F) && B(v, z, Z, ze, Ce), M && (T && v.deltaX > 0 && T(v), O && v.deltaX < 0 && O(v), C && C(v), R && v.deltaX < 0 != _e < 0 && R(v), _e = v.deltaX, ze[0] = ze[1] = ze[2] = 0), F && (P && v.deltaY > 0 && P(v), y && v.deltaY < 0 && y(v), k && k(v), H && v.deltaY < 0 != je < 0 && H(v), je = v.deltaY, Ce[0] = Ce[1] = Ce[2] = 0), (Q || Qt) && (W && W(v), Qt && (m && Qt === 1 && m(v), b && b(v), Qt = 0), Q = !1), ne && !(ne = !1) && Bt && Bt(v), mt && (st(v), mt = !1), ur = 0;
    }, ei = function(z, Z, M) {
      ze[M] += z, Ce[M] += Z, v._vx.update(z), v._vy.update(Z), u ? ur || (ur = requestAnimationFrame(Je)) : Je();
    }, ri = function(z, Z) {
      jt && !de && (v.axis = de = Math.abs(z) > Math.abs(Z) ? "x" : "y", ne = !0), de !== "y" && (ze[2] += z, v._vx.update(z, !0)), de !== "x" && (Ce[2] += Z, v._vy.update(Z, !0)), u ? ur || (ur = requestAnimationFrame(Je)) : Je();
    }, dr = function(z) {
      if (!wt(z, 1)) {
        z = Di(z, f);
        var Z = z.clientX, M = z.clientY, F = Z - v.x, A = M - v.y, L = v.isDragging;
        v.x = Z, v.y = M, (L || (F || A) && (Math.abs(v.startX - Z) >= n || Math.abs(v.startY - M) >= n)) && (Qt || (Qt = L ? 2 : 1), L || (v.isDragging = !0), ri(F, A));
      }
    }, Ar = v.onPress = function(N) {
      wt(N, 1) || N && N.button || (v.axis = de = null, Yt.pause(), v.isPressed = !0, N = Di(N), _e = je = 0, v.startX = v.x = N.clientX, v.startY = v.y = N.clientY, v._vx.reset(), v._vy.reset(), Jt(j ? o : vt, Be[1], dr, fr, !0), v.deltaX = v.deltaY = 0, S && S(v));
    }, V = v.onRelease = function(N) {
      if (!wt(N, 1)) {
        Zt(j ? o : vt, Be[1], dr, !0);
        var z = !isNaN(v.y - v.startY), Z = v.isDragging, M = Z && (Math.abs(v.x - v.startX) > 3 || Math.abs(v.y - v.startY) > 3), F = Di(N);
        !M && z && (v._vx.reset(), v._vy.reset(), f && dt && Lt.delayedCall(0.08, function() {
          if (Vi() - Ze > 300 && !N.defaultPrevented) {
            if (N.target.click)
              N.target.click();
            else if (vt.createEvent) {
              var A = vt.createEvent("MouseEvents");
              A.initMouseEvent("click", !0, !0, ae, 1, F.screenX, F.screenY, F.clientX, F.clientY, !1, !1, !1, !1, 0, null), N.target.dispatchEvent(A);
            }
          }
        })), v.isDragging = v.isGesturing = v.isPressed = !1, d && Z && !j && Yt.restart(!0), Qt && Je(), w && Z && w(v), x && x(v, M);
      }
    }, Er = function(z) {
      return z.touches && z.touches.length > 1 && (v.isGesturing = !0) && rt(z, v.isDragging);
    }, Fe = function() {
      return (v.isGesturing = !1) || g(v);
    }, Le = function(z) {
      if (!wt(z)) {
        var Z = _t(), M = Qe();
        ei((Z - cr) * Et, (M - Dr) * Et, 1), cr = Z, Dr = M, d && Yt.restart(!0);
      }
    }, Ie = function(z) {
      if (!wt(z)) {
        z = Di(z, f), st && (mt = !0);
        var Z = (z.deltaMode === 1 ? l : z.deltaMode === 2 ? ae.innerHeight : 1) * p;
        ei(z.deltaX * Z, z.deltaY * Z, 0), d && !j && Yt.restart(!0);
      }
    }, zr = function(z) {
      if (!wt(z)) {
        var Z = z.clientX, M = z.clientY, F = Z - v.x, A = M - v.y;
        v.x = Z, v.y = M, Q = !0, d && Yt.restart(!0), (F || A) && ri(F, A);
      }
    }, ii = function(z) {
      v.event = z, I(v);
    }, tr = function(z) {
      v.event = z, K(v);
    }, Pi = function(z) {
      return wt(z) || Di(z, f) && ht(v);
    };
    Yt = v._dc = Lt.delayedCall(_ || 0.25, hn).pause(), v.deltaX = v.deltaY = 0, v._vx = Ds(0, 50, !0), v._vy = Ds(0, 50, !0), v.scrollX = _t, v.scrollY = Qe, v.isDragging = v.isGesturing = v.isPressed = !1, Ga(this), v.enable = function(N) {
      return v.isEnabled || (Jt(hr ? vt : o, "scroll", Rs), s.indexOf("scroll") >= 0 && Jt(hr ? vt : o, "scroll", Le, fr, Nt), s.indexOf("wheel") >= 0 && Jt(o, "wheel", Ie, fr, Nt), (s.indexOf("touch") >= 0 && Wa || s.indexOf("pointer") >= 0) && (Jt(o, Be[0], Ar, fr, Nt), Jt(vt, Be[2], V), Jt(vt, Be[3], V), dt && Jt(o, "click", Ci, !0, !0), ht && Jt(o, "click", Pi), rt && Jt(vt, "gesturestart", Er), g && Jt(vt, "gestureend", Fe), I && Jt(o, Yr + "enter", ii), K && Jt(o, Yr + "leave", tr), W && Jt(o, Yr + "move", zr)), v.isEnabled = !0, v.isDragging = v.isGesturing = v.isPressed = Q = Qt = !1, v._vx.reset(), v._vy.reset(), cr = _t(), Dr = Qe(), N && N.type && Ar(N), Kt && Kt(v)), v;
    }, v.disable = function() {
      v.isEnabled && (hi.filter(function(N) {
        return N !== v && Wi(N.target);
      }).length || Zt(hr ? vt : o, "scroll", Rs), v.isPressed && (v._vx.reset(), v._vy.reset(), Zt(j ? o : vt, Be[1], dr, !0)), Zt(hr ? vt : o, "scroll", Le, Nt), Zt(o, "wheel", Ie, Nt), Zt(o, Be[0], Ar, Nt), Zt(vt, Be[2], V), Zt(vt, Be[3], V), Zt(o, "click", Ci, !0), Zt(o, "click", Pi), Zt(vt, "gesturestart", Er), Zt(vt, "gestureend", Fe), Zt(o, Yr + "enter", ii), Zt(o, Yr + "leave", tr), Zt(o, Yr + "move", zr), v.isEnabled = v.isPressed = v.isDragging = !1, Ee && Ee(v));
    }, v.kill = v.revert = function() {
      v.disable();
      var N = hi.indexOf(v);
      N >= 0 && hi.splice(N, 1), sr === v && (sr = 0);
    }, hi.push(v), j && Wi(o) && (sr = v), v.enable(h);
  }, $u(a, [{
    key: "velocityX",
    get: function() {
      return this._vx.getVelocity();
    }
  }, {
    key: "velocityY",
    get: function() {
      return this._vy.getVelocity();
    }
  }]), a;
}();
bt.version = "3.15.1";
bt.create = function(a) {
  return new bt(a);
};
bt.register = Qa;
bt.getAll = function() {
  return hi.slice();
};
bt.getById = function(a) {
  return hi.filter(function(t) {
    return t.vars.id === a;
  })[0];
};
Ha() && Lt.registerPlugin(bt);
/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/
var D, li, $, tt, ye, J, io, Gn, un, qi, Fi, vn, Vt, ts, As, ee, Ao, Eo, ui, Za, fs, Ja, te, Es, tl, el, gr, zs, no, vi, so, kr, Fs, cs, yn = 1, Wt = Date.now, hs = Wt(), Ae = 0, Li = 0, zo = function(t, r, e) {
  var i = me(t) && (t.substr(0, 6) === "clamp(" || t.indexOf("max") > -1);
  return e["_" + r + "Clamp"] = i, i ? t.substr(6, t.length - 7) : t;
}, Fo = function(t, r) {
  return r && (!me(t) || t.substr(0, 6) !== "clamp(") ? "clamp(" + t + ")" : t;
}, Vu = function a() {
  return Li && requestAnimationFrame(a);
}, Lo = function() {
  return ts = 1;
}, Io = function() {
  return ts = 0;
}, Ve = function(t) {
  return t;
}, Ii = function(t) {
  return Math.round(t * 1e5) / 1e5 || 0;
}, rl = function() {
  return typeof window < "u";
}, il = function() {
  return D || rl() && (D = window.gsap) && D.registerPlugin && D;
}, Qr = function(t) {
  return !!~io.indexOf(t);
}, nl = function(t) {
  return (t === "Height" ? so : $["inner" + t]) || ye["client" + t] || J["client" + t];
}, sl = function(t) {
  return Sr(t, "getBoundingClientRect") || (Qr(t) ? function() {
    return Ln.width = $.innerWidth, Ln.height = so, Ln;
  } : function() {
    return nr(t);
  });
}, Wu = function(t, r, e) {
  var i = e.d, n = e.d2, s = e.a;
  return (s = Sr(t, "getBoundingClientRect")) ? function() {
    return s()[i];
  } : function() {
    return (r ? nl(n) : t["client" + n]) || 0;
  };
}, qu = function(t, r) {
  return !r || ~He.indexOf(t) ? sl(t) : function() {
    return Ln;
  };
}, Ge = function(t, r) {
  var e = r.s, i = r.d2, n = r.d, s = r.a;
  return Math.max(0, (e = "scroll" + i) && (s = Sr(t, e)) ? s() - sl(t)()[n] : Qr(t) ? (ye[e] || J[e]) - nl(i) : t[e] - t["offset" + i]);
}, xn = function(t, r) {
  for (var e = 0; e < ui.length; e += 3)
    (!r || ~r.indexOf(ui[e + 1])) && t(ui[e], ui[e + 1], ui[e + 2]);
}, me = function(t) {
  return typeof t == "string";
}, Gt = function(t) {
  return typeof t == "function";
}, Ni = function(t) {
  return typeof t == "number";
}, $r = function(t) {
  return typeof t == "object";
}, Ai = function(t, r, e) {
  return t && t.progress(r ? 0 : 1) && e && t.pause();
}, si = function(t, r, e) {
  if (t.enabled) {
    var i = t._ctx ? t._ctx.add(function() {
      return r(t, e);
    }) : r(t, e);
    i && i.totalTime && (t.callbackAnimation = i);
  }
}, oi = Math.abs, ol = "left", al = "top", oo = "right", ao = "bottom", Hr = "width", Kr = "height", Gi = "Right", Hi = "Left", Ki = "Top", ji = "Bottom", Tt = "padding", Oe = "margin", ki = "Width", lo = "Height", Ct = "px", Me = function(t) {
  return $.getComputedStyle(t.nodeType === Node.DOCUMENT_NODE ? t.scrollingElement : t);
}, Gu = function(t) {
  var r = Me(t).position;
  t.style.position = r === "absolute" || r === "fixed" ? r : "relative";
}, No = function(t, r) {
  for (var e in r)
    e in t || (t[e] = r[e]);
  return t;
}, nr = function(t, r) {
  var e = r && Me(t)[As] !== "matrix(1, 0, 0, 1, 0, 0)" && D.to(t, {
    x: 0,
    y: 0,
    xPercent: 0,
    yPercent: 0,
    rotation: 0,
    rotationX: 0,
    rotationY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0
  }).progress(1), i = t.getBoundingClientRect ? t.getBoundingClientRect() : t.scrollingElement.getBoundingClientRect();
  return e && e.progress(0).kill(), i;
}, Hn = function(t, r) {
  var e = r.d2;
  return t["offset" + e] || t["client" + e] || 0;
}, ll = function(t) {
  var r = [], e = t.labels, i = t.duration(), n;
  for (n in e)
    r.push(e[n] / i);
  return r;
}, Hu = function(t) {
  return function(r) {
    return D.utils.snap(ll(t), r);
  };
}, uo = function(t) {
  var r = D.utils.snap(t), e = Array.isArray(t) && t.slice(0).sort(function(i, n) {
    return i - n;
  });
  return e ? function(i, n, s) {
    s === void 0 && (s = 1e-3);
    var o;
    if (!n)
      return r(i);
    if (n > 0) {
      for (i -= s, o = 0; o < e.length; o++)
        if (e[o] >= i)
          return e[o];
      return e[o - 1];
    } else
      for (o = e.length, i += s; o--; )
        if (e[o] <= i)
          return e[o];
    return e[0];
  } : function(i, n, s) {
    s === void 0 && (s = 1e-3);
    var o = r(i);
    return !n || Math.abs(o - i) < s || o - i < 0 == n < 0 ? o : r(n < 0 ? i - t : i + t);
  };
}, Ku = function(t) {
  return function(r, e) {
    return uo(ll(t))(r, e.direction);
  };
}, bn = function(t, r, e, i) {
  return e.split(",").forEach(function(n) {
    return t(r, n, i);
  });
}, Dt = function(t, r, e, i, n) {
  return t.addEventListener(r, e, {
    passive: !i,
    capture: !!n
  });
}, Rt = function(t, r, e, i) {
  return t.removeEventListener(r, e, !!i);
}, wn = function(t, r, e) {
  e = e && e.wheelHandler, e && (t(r, "wheel", e), t(r, "touchmove", e));
}, Bo = {
  startColor: "green",
  endColor: "red",
  indent: 0,
  fontSize: "16px",
  fontWeight: "normal"
}, Tn = {
  toggleActions: "play",
  anticipatePin: 0
}, Kn = {
  top: 0,
  left: 0,
  center: 0.5,
  bottom: 1,
  right: 1
}, An = function(t, r) {
  if (me(t)) {
    var e = t.indexOf("="), i = ~e ? +(t.charAt(e - 1) + 1) * parseFloat(t.substr(e + 1)) : 0;
    ~e && (t.indexOf("%") > e && (i *= r / 100), t = t.substr(0, e - 1)), t = i + (t in Kn ? Kn[t] * r : ~t.indexOf("%") ? parseFloat(t) * r / 100 : parseFloat(t) || 0);
  }
  return t;
}, Sn = function(t, r, e, i, n, s, o, l) {
  var u = n.startColor, f = n.endColor, d = n.fontSize, _ = n.indent, c = n.fontWeight, p = tt.createElement("div"), h = Qr(e) || Sr(e, "pinType") === "fixed", m = t.indexOf("scroller") !== -1, w = h ? J : e.tagName === "IFRAME" ? e.contentDocument.body : e, b = t.indexOf("start") !== -1, S = b ? u : f, x = "border-color:" + S + ";font-size:" + d + ";color:" + S + ";font-weight:" + c + ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
  return x += "position:" + ((m || l) && h ? "fixed;" : "absolute;"), (m || l || !h) && (x += (i === Pt ? oo : ao) + ":" + (s + parseFloat(_)) + "px;"), o && (x += "box-sizing:border-box;text-align:left;width:" + o.offsetWidth + "px;"), p._isStart = b, p.setAttribute("class", "gsap-marker-" + t + (r ? " marker-" + r : "")), p.style.cssText = x, p.innerText = r || r === 0 ? t + "-" + r : t, w.children[0] ? w.insertBefore(p, w.children[0]) : w.appendChild(p), p._offset = p["offset" + i.op.d2], En(p, 0, i, b), p;
}, En = function(t, r, e, i) {
  var n = {
    display: "block"
  }, s = e[i ? "os2" : "p2"], o = e[i ? "p2" : "os2"];
  t._isFlipped = i, n[e.a + "Percent"] = i ? -100 : 0, n[e.a] = i ? "1px" : 0, n["border" + s + ki] = 1, n["border" + o + ki] = 0, n[e.p] = r + "px", D.set(t, n);
}, Y = [], Ls = {}, fn, Yo = function() {
  return Wt() - Ae > 34 && (fn || (fn = requestAnimationFrame(or)));
}, ai = function() {
  (!te || !te.isPressed || te.startX > J.clientWidth) && (X.cache++, te ? fn || (fn = requestAnimationFrame(or)) : or(), Ae || Jr("scrollStart"), Ae = Wt());
}, ds = function() {
  el = $.innerWidth, tl = $.innerHeight;
}, Bi = function(t) {
  X.cache++, (t === !0 || !Vt && !Ja && !tt.fullscreenElement && !tt.webkitFullscreenElement && (!Es || el !== $.innerWidth || Math.abs($.innerHeight - tl) > $.innerHeight * 0.25)) && Gn.restart(!0);
}, Zr = {}, ju = [], ul = function a() {
  return Rt(U, "scrollEnd", a) || Ur(!0);
}, Jr = function(t) {
  return Zr[t] && Zr[t].map(function(r) {
    return r();
  }) || ju;
}, ge = [], fl = function(t) {
  for (var r = 0; r < ge.length; r += 5)
    (!t || ge[r + 4] && ge[r + 4].query === t) && (ge[r].style.cssText = ge[r + 1], ge[r].getBBox && ge[r].setAttribute("transform", ge[r + 2] || ""), ge[r + 3].uncache = 1);
}, cl = function() {
  X.cache++, X.forEach(function(t) {
    return Gt(t) && (t.rec = t());
  });
}, fo = function(t, r) {
  var e;
  for (ee = 0; ee < Y.length; ee++)
    e = Y[ee], e && (!r || e._ctx === r) && (t ? e.kill(1) : e.revert(!0, !0));
  kr = !0, r && fl(r), r || Jr("revert");
}, hl = function(t, r) {
  X.cache++, (r || !re) && X.forEach(function(e) {
    return Gt(e) && e.cacheID++ && (e.rec = 0);
  }), me(t) && (no = t, $.history.scrollRestoration !== t && ($.history.scrollRestoration = t));
}, re, jr = 0, $o, Qu = function() {
  if ($o !== jr) {
    var t = $o = jr;
    requestAnimationFrame(function() {
      return t === jr && Ur(!0);
    });
  }
}, dl = function() {
  J.appendChild(vi), so = !te && vi.offsetHeight || $.innerHeight, J.removeChild(vi);
}, Xo = function(t) {
  return un(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(r) {
    return r.style.display = t ? "none" : "block";
  });
}, Ur = function(t, r) {
  if (ye = tt.documentElement, J = tt.body, io = [$, tt, ye, J], Ae && !t && !kr) {
    Dt(U, "scrollEnd", ul);
    return;
  }
  dl(), re = U.isRefreshing = !0, kr || cl();
  var e = Jr("refreshInit");
  Za && U.sort(), r || fo(), X.forEach(function(i) {
    Gt(i) && (i.smooth && (i.target.style.scrollBehavior = "auto"), i(0));
  }), Y.slice(0).forEach(function(i) {
    return i.refresh();
  }), kr = !1, Y.forEach(function(i) {
    if (i._subPinOffset && i.pin) {
      var n = i.vars.horizontal ? "offsetWidth" : "offsetHeight", s = i.pin[n];
      i.revert(!0, 1), i.adjustPinSpacing(i.pin[n] - s), i.refresh();
    }
  }), Fs = 1, Xo(!0), Y.forEach(function(i) {
    var n = Ge(i.scroller, i._dir), s = i.vars.end === "max" || i._endClamp && i.end > n, o = i._startClamp && i.start >= n;
    (s || o) && i.setPositions(o ? n - 1 : i.start, s ? Math.max(o ? n : i.start + 1, n) : i.end, !0);
  }), Xo(!1), Fs = 0, e.forEach(function(i) {
    return i && i.render && i.render(-1);
  }), X.forEach(function(i) {
    Gt(i) && (i.smooth && requestAnimationFrame(function() {
      return i.target.style.scrollBehavior = "smooth";
    }), i.rec && i(i.rec));
  }), hl(no, 1), Gn.pause(), jr++, re = 2, or(2), Y.forEach(function(i) {
    return Gt(i.vars.onRefresh) && i.vars.onRefresh(i);
  }), re = U.isRefreshing = !1, Jr("refresh");
}, Is = 0, zn = 1, Qi, or = function(t) {
  if (t === 2 || !re && !kr) {
    U.isUpdating = !0, Qi && Qi.update(0);
    var r = Y.length, e = Wt(), i = e - hs >= 50, n = r && Y[0].scroll();
    if (zn = Is > n ? -1 : 1, re || (Is = n), i && (Ae && !ts && e - Ae > 200 && (Ae = 0, Jr("scrollEnd")), Fi = hs, hs = e), zn < 0) {
      for (ee = r; ee-- > 0; )
        Y[ee] && Y[ee].update(0, i);
      zn = 1;
    } else
      for (ee = 0; ee < r; ee++)
        Y[ee] && Y[ee].update(0, i);
    U.isUpdating = !1;
  }
  fn = 0;
}, Ns = [ol, al, ao, oo, Oe + ji, Oe + Gi, Oe + Ki, Oe + Hi, "display", "flexShrink", "float", "zIndex", "gridColumnStart", "gridColumnEnd", "gridRowStart", "gridRowEnd", "gridArea", "justifySelf", "alignSelf", "placeSelf", "order"], Fn = Ns.concat([Hr, Kr, "boxSizing", "max" + ki, "max" + lo, "position", Oe, Tt, Tt + Ki, Tt + Gi, Tt + ji, Tt + Hi]), Zu = function(t, r, e) {
  yi(e);
  var i = t._gsap;
  if (i.spacerIsNative)
    yi(i.spacerState);
  else if (t._gsap.swappedIn) {
    var n = r.parentNode;
    n && (n.insertBefore(t, r), n.removeChild(r));
  }
  t._gsap.swappedIn = !1;
}, _s = function(t, r, e, i) {
  if (!t._gsap.swappedIn) {
    for (var n = Ns.length, s = r.style, o = t.style, l; n--; )
      l = Ns[n], s[l] = e[l];
    s.position = e.position === "absolute" ? "absolute" : "relative", e.display === "inline" && (s.display = "inline-block"), o[ao] = o[oo] = "auto", s.flexBasis = e.flexBasis || "auto", s.overflow = "visible", s.boxSizing = "border-box", s[Hr] = Hn(t, ie) + Ct, s[Kr] = Hn(t, Pt) + Ct, s[Tt] = o[Oe] = o[al] = o[ol] = "0", yi(i), o[Hr] = o["max" + ki] = e[Hr], o[Kr] = o["max" + lo] = e[Kr], o[Tt] = e[Tt], t.parentNode !== r && (t.parentNode.insertBefore(r, t), r.appendChild(t)), t._gsap.swappedIn = !0;
  }
}, Ju = /([A-Z])/g, yi = function(t) {
  if (t) {
    var r = t.t.style, e = t.length, i = 0, n, s;
    for ((t.t._gsap || D.core.getCache(t.t)).uncache = 1; i < e; i += 2)
      s = t[i + 1], n = t[i], s ? r[n] = s : r[n] && r.removeProperty(n.replace(Ju, "-$1").toLowerCase());
  }
}, kn = function(t) {
  for (var r = Fn.length, e = t.style, i = [], n = 0; n < r; n++)
    i.push(Fn[n], e[Fn[n]]);
  return i.t = t, i;
}, tf = function(t, r, e) {
  for (var i = [], n = t.length, s = e ? 8 : 0, o; s < n; s += 2)
    o = t[s], i.push(o, o in r ? r[o] : t[s + 1]);
  return i.t = t.t, i;
}, Ln = {
  left: 0,
  top: 0
}, Uo = function(t, r, e, i, n, s, o, l, u, f, d, _, c, p) {
  Gt(t) && (t = t(l)), me(t) && t.substr(0, 3) === "max" && (t = _ + (t.charAt(4) === "=" ? An("0" + t.substr(3), e) : 0));
  var h = c ? c.time() : 0, m, w, b;
  if (c && c.seek(0), isNaN(t) || (t = +t), Ni(t))
    c && (t = D.utils.mapRange(c.scrollTrigger.start, c.scrollTrigger.end, 0, _, t)), o && En(o, e, i, !0);
  else {
    Gt(r) && (r = r(l));
    var S = (t || "0").split(" "), x, T, O, y;
    b = se(r, l) || J, x = nr(b) || {}, (!x || !x.left && !x.top) && Me(b).display === "none" && (y = b.style.display, b.style.display = "block", x = nr(b), y ? b.style.display = y : b.style.removeProperty("display")), T = An(S[0], x[i.d]), O = An(S[1] || "0", e), t = x[i.p] - u[i.p] - f + T + n - O, o && En(o, O, i, e - O < 20 || o._isStart && O > 20), e -= e - O;
  }
  if (p && (l[p] = t || -1e-3, t < 0 && (t = 0)), s) {
    var P = t + e, C = s._isStart;
    m = "scroll" + i.d2, En(s, P, i, C && P > 20 || !C && (d ? Math.max(J[m], ye[m]) : s.parentNode[m]) <= P + 1), d && (u = nr(o), d && (s.style[i.op.p] = u[i.op.p] - i.op.m - s._offset + Ct));
  }
  return c && b && (m = nr(b), c.seek(_), w = nr(b), c._caScrollDist = m[i.p] - w[i.p], t = t / c._caScrollDist * _), c && c.seek(h), c ? t : Math.round(t);
}, ef = /(webkit|moz|length|cssText|inset)/i, Vo = function(t, r, e, i) {
  if (t.parentNode !== r) {
    var n = t.style, s, o;
    if (r === J) {
      t._stOrig = n.cssText, o = Me(t);
      for (s in o)
        !+s && !ef.test(s) && o[s] && typeof n[s] == "string" && s !== "0" && (n[s] = o[s]);
      n.top = e, n.left = i;
    } else
      n.cssText = t._stOrig;
    D.core.getCache(t).uncache = 1, r.appendChild(t);
  }
}, _l = function(t, r, e) {
  var i = r, n = i;
  return function(s) {
    var o = Math.round(t());
    return o !== i && o !== n && Math.abs(o - i) > 3 && Math.abs(o - n) > 3 && (s = o, e && e()), n = i, i = Math.round(s), i;
  };
}, Cn = function(t, r, e) {
  var i = {};
  i[r.p] = "+=" + e, D.set(t, i);
}, Wo = function(t, r) {
  var e = Mr(t, r), i = "_scroll" + r.p2, n = function s(o, l, u, f, d) {
    var _ = s.tween, c = l.onComplete, p = {};
    u = u || e();
    var h = _l(e, u, function() {
      _.kill(), s.tween = 0;
    });
    return d = f && d || 0, f = f || o - u, _ && _.kill(), l[i] = o, l.inherit = !1, l.modifiers = p, p[i] = function() {
      return h(u + f * _.ratio + d * _.ratio * _.ratio);
    }, l.onUpdate = function() {
      X.cache++, s.tween && or();
    }, l.onComplete = function() {
      s.tween = 0, c && c.call(_);
    }, _ = s.tween = D.to(t, l), _;
  };
  return t[i] = e, e.wheelHandler = function() {
    return n.tween && n.tween.kill() && (n.tween = 0);
  }, Dt(t, "wheel", e.wheelHandler), U.isTouch && Dt(t, "touchmove", e.wheelHandler), n;
}, U = /* @__PURE__ */ function() {
  function a(r, e) {
    li || a.register(D) || console.warn("Please gsap.registerPlugin(ScrollTrigger)"), zs(this), this.init(r, e);
  }
  var t = a.prototype;
  return t.init = function(e, i) {
    if (this.progress = this.start = 0, this.vars && this.kill(!0, !0), !Li) {
      this.update = this.refresh = this.kill = Ve;
      return;
    }
    e = No(me(e) || Ni(e) || e.nodeType ? {
      trigger: e
    } : e, Tn);
    var n = e, s = n.onUpdate, o = n.toggleClass, l = n.id, u = n.onToggle, f = n.onRefresh, d = n.scrub, _ = n.trigger, c = n.pin, p = n.pinSpacing, h = n.invalidateOnRefresh, m = n.anticipatePin, w = n.onScrubComplete, b = n.onSnapComplete, S = n.once, x = n.snap, T = n.pinReparent, O = n.pinSpacer, y = n.containerAnimation, P = n.fastScrollEnd, C = n.preventOverlaps, k = e.horizontal || e.containerAnimation && e.horizontal !== !1 ? ie : Pt, B = !d && d !== 0, R = se(e.scroller || $), H = D.core.getCache(R), I = Qr(R), K = ("pinType" in e ? e.pinType : Sr(R, "pinType") || I && "fixed") === "fixed", W = [e.onEnter, e.onLeave, e.onEnterBack, e.onLeaveBack], E = B && e.toggleActions.split(" "), j = "markers" in e ? e.markers : Tn.markers, rt = I ? 0 : parseFloat(Me(R)["border" + k.p2 + ki]) || 0, g = this, st = e.onRefreshInit && function() {
      return e.onRefreshInit(g);
    }, Kt = Wu(R, I, k), Ee = qu(R, I), ht = 0, Et = 0, Nt = 0, dt = Mr(R, k), jt, Bt, ur, Yt, Qt, Q, mt, ne, de, v, _e, je, fr, _t, Qe, cr, Dr, Ot, hr, vt, ze, Ce, Ze, Ci, wt, hn, Je, ei, ri, dr, Ar, V, Er, Fe, Le, Ie, zr, ii, tr;
    if (g._startClamp = g._endClamp = !1, g._dir = k, m *= 45, g.scroller = R, g.scroll = y ? y.time.bind(y) : dt, Yt = dt(), kr && dt.rec == null && (dt.rec = Yt), g.vars = e, i = i || e.animation, "refreshPriority" in e && (Za = 1, e.refreshPriority === -9999 && (Qi = g)), H.tweenScroll = H.tweenScroll || {
      top: Wo(R, Pt),
      left: Wo(R, ie)
    }, g.tweenTo = jt = H.tweenScroll[k.p], g.scrubDuration = function(M) {
      Er = Ni(M) && M, Er ? V ? V.duration(M) : V = D.to(i, {
        ease: "expo",
        totalProgress: "+=0",
        inherit: !1,
        duration: Er,
        paused: !0,
        onComplete: function() {
          return w && w(g);
        }
      }) : (V && V.progress(1).kill(), V = 0);
    }, i && (i.vars.lazy = !1, i._initted && !g.isReverted || i.vars.immediateRender !== !1 && e.immediateRender !== !1 && i.duration() && i.render(0, !0, !0), g.animation = i.pause(), i.scrollTrigger = g, g.scrubDuration(d), dr = 0, l || (l = i.vars.id)), x && ((!$r(x) || x.push) && (x = {
      snapTo: x
    }), "scrollBehavior" in J.style && D.set(I ? [J, ye] : R, {
      scrollBehavior: "auto"
    }), X.forEach(function(M) {
      return Gt(M) && M.target === (I ? tt.scrollingElement || ye : R) && (M.smooth = !1);
    }), ur = Gt(x.snapTo) ? x.snapTo : x.snapTo === "labels" ? Hu(i) : x.snapTo === "labelsDirectional" ? Ku(i) : x.directional !== !1 ? function(M, F) {
      return uo(x.snapTo)(M, Wt() - Et < 500 ? 0 : F.direction);
    } : D.utils.snap(x.snapTo), Fe = x.duration || {
      min: 0.1,
      max: 2
    }, Fe = $r(Fe) ? qi(Fe.min, Fe.max) : qi(Fe, Fe), Le = D.delayedCall(x.delay || Er / 2 || 0.1, function() {
      var M = dt(), F = Wt() - Et < 500, A = jt.tween;
      if ((F || Math.abs(g.getVelocity()) < 10) && !A && !ts && ht !== M) {
        var L = (M - Q) / _t, Mt = i && !B ? i.totalProgress() : L, q = F ? 0 : (Mt - Ar) / (Wt() - Fi) * 1e3 || 0, yt = D.utils.clamp(-L, 1 - L, oi(q / 2) * q / 0.185), $t = L + (x.inertia === !1 ? 0 : yt), pt, ot, it = x, Ne = it.onStart, lt = it.onInterrupt, pe = it.onComplete;
        if (pt = ur($t, g), Ni(pt) || (pt = $t), ot = Math.max(0, Math.round(Q + pt * _t)), M <= mt && M >= Q && ot !== M) {
          if (A && !A._initted && A.data <= oi(ot - M))
            return;
          x.inertia === !1 && (yt = pt - L), jt(ot, {
            duration: Fe(oi(Math.max(oi($t - Mt), oi(pt - Mt)) * 0.185 / q / 0.05 || 0)),
            ease: x.ease || "power3",
            data: oi(ot - M),
            // record the distance so that if another snap tween occurs (conflict) we can prioritize the closest snap.
            onInterrupt: function() {
              return Le.restart(!0) && lt && si(g, lt);
            },
            onComplete: function() {
              g.update(), ht = dt(), i && !B && (V ? V.resetTo("totalProgress", pt, i._tTime / i._tDur) : i.progress(pt)), dr = Ar = i && !B ? i.totalProgress() : g.progress, b && b(g), pe && si(g, pe);
            }
          }, M, yt * _t, ot - M - yt * _t), Ne && si(g, Ne, jt.tween);
        }
      } else g.isActive && ht !== M && Le.restart(!0);
    }).pause()), l && (Ls[l] = g), _ = g.trigger = se(_ || c !== !0 && c), tr = _ && _._gsap && _._gsap.stRevert, tr && (tr = tr(g)), c = c === !0 ? _ : se(c), me(o) && (o = {
      targets: _,
      className: o
    }), c && (p === !1 || p === Oe || (p = !p && c.parentNode && c.parentNode.style && Me(c.parentNode).display === "flex" ? !1 : Tt), g.pin = c, Bt = D.core.getCache(c), Bt.spacer ? Qe = Bt.pinState : (O && (O = se(O), O && !O.nodeType && (O = O.current || O.nativeElement), Bt.spacerIsNative = !!O, O && (Bt.spacerState = kn(O))), Bt.spacer = Ot = O || tt.createElement("div"), Ot.classList.add("pin-spacer"), l && Ot.classList.add("pin-spacer-" + l), Bt.pinState = Qe = kn(c)), e.force3D !== !1 && D.set(c, {
      force3D: !0
    }), g.spacer = Ot = Bt.spacer, ri = Me(c), Ci = ri[p + k.os2], vt = D.getProperty(c), ze = D.quickSetter(c, k.a, Ct), _s(c, Ot, ri), Dr = kn(c)), j) {
      je = $r(j) ? No(j, Bo) : Bo, v = Sn("scroller-start", l, R, k, je, 0), _e = Sn("scroller-end", l, R, k, je, 0, v), hr = v["offset" + k.op.d2];
      var Pi = se(Sr(R, "content") || R);
      ne = this.markerStart = Sn("start", l, Pi, k, je, hr, 0, y), de = this.markerEnd = Sn("end", l, Pi, k, je, hr, 0, y), y && (ii = D.quickSetter([ne, de], k.a, Ct)), !K && !(He.length && Sr(R, "fixedMarkers") === !0) && (Gu(I ? J : R), D.set([v, _e], {
        force3D: !0
      }), hn = D.quickSetter(v, k.a, Ct), ei = D.quickSetter(_e, k.a, Ct));
    }
    if (y) {
      var N = y.vars.onUpdate, z = y.vars.onUpdateParams;
      y.eventCallback("onUpdate", function() {
        g.update(0, 0, 1), N && N.apply(y, z || []);
      });
    }
    if (g.previous = function() {
      return Y[Y.indexOf(g) - 1];
    }, g.next = function() {
      return Y[Y.indexOf(g) + 1];
    }, g.revert = function(M, F) {
      if (!F)
        return g.kill(!0);
      var A = M !== !1 || !g.enabled, L = Vt;
      A !== g.isReverted && (A && (Ie = Math.max(dt(), g.scroll.rec || 0), Nt = g.progress, zr = i && i.progress()), ne && [ne, de, v, _e].forEach(function(Mt) {
        return Mt.style.display = A ? "none" : "block";
      }), A && (Vt = g, g.update(A)), c && (!T || !g.isActive) && (A ? Zu(c, Ot, Qe) : _s(c, Ot, Me(c), wt)), A || g.update(A), Vt = L, g.isReverted = A);
    }, g.refresh = function(M, F, A, L) {
      if (!((Vt || !g.enabled) && !F)) {
        if (c && M && Ae) {
          Dt(a, "scrollEnd", ul);
          return;
        }
        !re && st && st(g), Vt = g, jt.tween && !A && (jt.tween.kill(), jt.tween = 0), V && V.pause(), h && i && (i.revert({
          kill: !1
        }).invalidate(), i.getChildren ? i.getChildren(!0, !0, !1).forEach(function(_r) {
          return _r.vars.immediateRender && _r.render(0, !0, !0);
        }) : i.vars.immediateRender && i.render(0, !0, !0)), g.isReverted || g.revert(!0, !0), g._subPinOffset = !1;
        var Mt = Kt(), q = Ee(), yt = y ? y.duration() : Ge(R, k), $t = _t <= 0.01 || !_t, pt = 0, ot = L || 0, it = $r(A) ? A.end : e.end, Ne = e.endTrigger || _, lt = $r(A) ? A.start : e.start || (e.start === 0 || !_ ? 0 : c ? "0 0" : "0 100%"), pe = g.pinnedContainer = e.pinnedContainer && se(e.pinnedContainer, g), Ye = _ && Math.max(0, Y.indexOf(g)) || 0, zt = Ye, Ft, Xt, Fr, dn, Ut, kt, $e, es, co, Oi, Xe, Mi, _n;
        for (j && $r(A) && (Mi = D.getProperty(v, k.p), _n = D.getProperty(_e, k.p)); zt-- > 0; )
          kt = Y[zt], kt.end || kt.refresh(0, 1) || (Vt = g), $e = kt.pin, $e && ($e === _ || $e === c || $e === pe) && !kt.isReverted && (Oi || (Oi = []), Oi.unshift(kt), kt.revert(!0, !0)), kt !== Y[zt] && (Ye--, zt--);
        for (Gt(lt) && (lt = lt(g)), lt = zo(lt, "start", g), Q = Uo(lt, _, Mt, k, dt(), ne, v, g, q, rt, K, yt, y, g._startClamp && "_startClamp") || (c ? -1e-3 : 0), Gt(it) && (it = it(g)), me(it) && !it.indexOf("+=") && (~it.indexOf(" ") ? it = (me(lt) ? lt.split(" ")[0] : "") + it : (pt = An(it.substr(2), Mt), it = me(lt) ? lt : (y ? D.utils.mapRange(0, y.duration(), y.scrollTrigger.start, y.scrollTrigger.end, Q) : Q) + pt, Ne = _)), it = zo(it, "end", g), mt = Math.max(Q, Uo(it || (Ne ? "100% 0" : yt), Ne, Mt, k, dt() + pt, de, _e, g, q, rt, K, yt, y, g._endClamp && "_endClamp")) || -1e-3, pt = 0, zt = Ye; zt--; )
          kt = Y[zt] || {}, $e = kt.pin, $e && kt.start - kt._pinPush <= Q && !y && kt.end > 0 && (Ft = kt.end - (g._startClamp ? Math.max(0, kt.start) : kt.start), ($e === _ && kt.start - kt._pinPush < Q || $e === pe) && isNaN(lt) && (pt += Ft * (1 - kt.progress)), $e === c && (ot += Ft));
        if (Q += pt, mt += pt, g._startClamp && (g._startClamp += pt), g._endClamp && !re && (g._endClamp = mt || -1e-3, mt = Math.min(mt, Ge(R, k))), _t = mt - Q || (Q -= 0.01) && 1e-3, $t && (Nt = D.utils.clamp(0, 1, D.utils.normalize(Q, mt, Ie))), g._pinPush = ot, ne && pt && (Ft = {}, Ft[k.a] = "+=" + pt, pe && (Ft[k.p] = "-=" + dt()), D.set([ne, de], Ft)), c && !(Fs && g.end >= Ge(R, k)))
          Ft = Me(c), dn = k === Pt, Fr = dt(), Ce = parseFloat(vt(k.a)) + ot, !yt && mt > 1 && (Xe = (I ? tt.scrollingElement || ye : R).style, Xe = {
            style: Xe,
            value: Xe["overflow" + k.a.toUpperCase()]
          }, I && Me(J)["overflow" + k.a.toUpperCase()] !== "scroll" && (Xe.style["overflow" + k.a.toUpperCase()] = "scroll")), _s(c, Ot, Ft), Dr = kn(c), Xt = nr(c, !0), es = K && Mr(R, dn ? ie : Pt)(), p ? (wt = [p + k.os2, _t + ot + Ct], wt.t = Ot, zt = p === Tt ? Hn(c, k) + _t + ot : 0, zt && (wt.push(k.d, zt + Ct), Ot.style.flexBasis !== "auto" && (Ot.style.flexBasis = zt + Ct)), yi(wt), pe && Y.forEach(function(_r) {
            _r.pin === pe && _r.vars.pinSpacing !== !1 && (_r._subPinOffset = !0);
          }), K && dt(Ie)) : (zt = Hn(c, k), zt && Ot.style.flexBasis !== "auto" && (Ot.style.flexBasis = zt + Ct)), K && (Ut = {
            top: Xt.top + (dn ? Fr - Q : es) + Ct,
            left: Xt.left + (dn ? es : Fr - Q) + Ct,
            boxSizing: "border-box",
            position: "fixed"
          }, Ut[Hr] = Ut["max" + ki] = Math.ceil(Xt.width) + Ct, Ut[Kr] = Ut["max" + lo] = Math.ceil(Xt.height) + Ct, Ut[Oe] = Ut[Oe + Ki] = Ut[Oe + Gi] = Ut[Oe + ji] = Ut[Oe + Hi] = "0", Ut[Tt] = Ft[Tt], Ut[Tt + Ki] = Ft[Tt + Ki], Ut[Tt + Gi] = Ft[Tt + Gi], Ut[Tt + ji] = Ft[Tt + ji], Ut[Tt + Hi] = Ft[Tt + Hi], cr = tf(Qe, Ut, T), re && dt(0)), i ? (co = i._initted, fs(1), i.render(i.duration(), !0, !0), Ze = vt(k.a) - Ce + _t + ot, Je = Math.abs(_t - Ze) > 1, K && Je && cr.splice(cr.length - 2, 2), i.render(0, !0, !0), co || i.invalidate(!0), i.parent || i.totalTime(i.totalTime()), fs(0)) : Ze = _t, Xe && (Xe.value ? Xe.style["overflow" + k.a.toUpperCase()] = Xe.value : Xe.style.removeProperty("overflow-" + k.a));
        else if (_ && dt() && !y)
          for (Xt = _.parentNode; Xt && Xt !== J; )
            Xt._pinOffset && (Q -= Xt._pinOffset, mt -= Xt._pinOffset), Xt = Xt.parentNode;
        Oi && Oi.forEach(function(_r) {
          return _r.revert(!1, !0);
        }), g.start = Q, g.end = mt, Yt = Qt = re ? Ie : dt(), !y && !re && !kr && (Yt < Ie && dt(Ie), g.scroll.rec = 0), g.revert(!1, !0), Et = Wt(), Le && (ht = -1, Le.restart(!0)), Vt = 0, i && B && (i._initted || zr) && i.progress() !== zr && i.progress(zr || 0, !0).render(i.time(), !0, !0), ($t || Nt !== g.progress || y || h || i && !i._initted) && (i && !B && (i._initted || Nt || i.vars.immediateRender !== !1) && i.totalProgress(y && Q < -1e-3 && !Nt ? D.utils.normalize(Q, mt, 0) : Nt, !0), g.progress = $t || (Yt - Q) / _t === Nt ? 0 : Nt), c && p && (Ot._pinOffset = Math.round(g.progress * Ze)), V && V.invalidate(), isNaN(Mi) || (Mi -= D.getProperty(v, k.p), _n -= D.getProperty(_e, k.p), Cn(v, k, Mi), Cn(ne, k, Mi - (L || 0)), Cn(_e, k, _n), Cn(de, k, _n - (L || 0))), $t && !re && g.update(), f && !re && !fr && (fr = !0, f(g), fr = !1);
      }
    }, g.getVelocity = function() {
      return (dt() - Qt) / (Wt() - Fi) * 1e3 || 0;
    }, g.endAnimation = function() {
      Ai(g.callbackAnimation), i && (V ? V.progress(1) : i.paused() ? B || Ai(i, g.direction < 0, 1) : Ai(i, i.reversed()));
    }, g.labelToScroll = function(M) {
      return i && i.labels && (Q || g.refresh() || Q) + i.labels[M] / i.duration() * _t || 0;
    }, g.getTrailing = function(M) {
      var F = Y.indexOf(g), A = g.direction > 0 ? Y.slice(0, F).reverse() : Y.slice(F + 1);
      return (me(M) ? A.filter(function(L) {
        return L.vars.preventOverlaps === M;
      }) : A).filter(function(L) {
        return g.direction > 0 ? L.end <= Q : L.start >= mt;
      });
    }, g.update = function(M, F, A) {
      if (!(y && !A && !M)) {
        var L = re === !0 ? Ie : g.scroll(), Mt = M ? 0 : (L - Q) / _t, q = Mt < 0 ? 0 : Mt > 1 ? 1 : Mt || 0, yt = g.progress, $t, pt, ot, it, Ne, lt, pe, Ye;
        if (F && (Qt = Yt, Yt = y ? dt() : L, x && (Ar = dr, dr = i && !B ? i.totalProgress() : q)), m && c && !Vt && !yn && Ae && (!q && Q < L + (L - Qt) / (Wt() - Fi) * m ? q = 1e-4 : q === 1 && mt > L + (L - Qt) / (Wt() - Fi) * m && (q = 0.9999)), q !== yt && g.enabled) {
          if ($t = g.isActive = !!q && q < 1, pt = !!yt && yt < 1, lt = $t !== pt, Ne = lt || !!q != !!yt, g.direction = q > yt ? 1 : -1, g.progress = q, Ne && !Vt && (ot = q && !yt ? 0 : q === 1 ? 1 : yt === 1 ? 2 : 3, B && (it = !lt && E[ot + 1] !== "none" && E[ot + 1] || E[ot], Ye = i && (it === "complete" || it === "reset" || it in i))), C && (lt || Ye) && (Ye || d || !i) && (Gt(C) ? C(g) : g.getTrailing(C).forEach(function(Fr) {
            return Fr.endAnimation();
          })), B || (V && !Vt && !yn ? (V._dp._time - V._start !== V._time && V.render(V._dp._time - V._start), V.resetTo ? V.resetTo("totalProgress", q, i._tTime / i._tDur) : (V.vars.totalProgress = q, V.invalidate().restart())) : i && i.totalProgress(q, !!(Vt && (Et || M)))), c) {
            if (M && p && (Ot.style[p + k.os2] = Ci), !K)
              ze(Ii(Ce + Ze * q));
            else if (Ne) {
              if (pe = !M && q > yt && mt + 1 > L && L + 1 >= Ge(R, k), T)
                if (!M && ($t || pe)) {
                  var zt = nr(c, !0), Ft = L - Q;
                  Vo(c, J, zt.top + (k === Pt ? Ft : 0) + Ct, zt.left + (k === Pt ? 0 : Ft) + Ct);
                } else
                  Vo(c, Ot);
              yi($t || pe ? cr : Dr), Je && q < 1 && $t || ze(Ce + (q === 1 && !pe ? Ze : 0));
            }
          }
          x && !jt.tween && !Vt && !yn && Le.restart(!0), o && (lt || S && q && (q < 1 || !cs)) && un(o.targets).forEach(function(Fr) {
            return Fr.classList[$t || S ? "add" : "remove"](o.className);
          }), s && !B && !M && s(g), Ne && !Vt ? (B && (Ye && (it === "complete" ? i.pause().totalProgress(1) : it === "reset" ? i.restart(!0).pause() : it === "restart" ? i.restart(!0) : i[it]()), s && s(g)), (lt || !cs) && (u && lt && si(g, u), W[ot] && si(g, W[ot]), S && (q === 1 ? g.kill(!1, 1) : W[ot] = 0), lt || (ot = q === 1 ? 1 : 3, W[ot] && si(g, W[ot]))), P && !$t && Math.abs(g.getVelocity()) > (Ni(P) ? P : 2500) && (Ai(g.callbackAnimation), V ? V.progress(1) : Ai(i, it === "reverse" ? 1 : !q, 1))) : B && s && !Vt && s(g);
        }
        if (ei) {
          var Xt = y ? L / y.duration() * (y._caScrollDist || 0) : L;
          hn(Xt + (v._isFlipped ? 1 : 0)), ei(Xt);
        }
        ii && ii(-L / y.duration() * (y._caScrollDist || 0));
      }
    }, g.enable = function(M, F) {
      g.enabled || (g.enabled = !0, Dt(R, "resize", Bi), I || Dt(R, "scroll", ai), st && Dt(a, "refreshInit", st), M !== !1 && (g.progress = Nt = 0, Yt = Qt = ht = dt()), F !== !1 && g.refresh());
    }, g.getTween = function(M) {
      return M && jt ? jt.tween : V;
    }, g.setPositions = function(M, F, A, L) {
      if (y) {
        var Mt = y.scrollTrigger, q = y.duration(), yt = Mt.end - Mt.start;
        M = Mt.start + yt * M / q, F = Mt.start + yt * F / q;
      }
      g.refresh(!1, !1, {
        start: Fo(M, A && !!g._startClamp),
        end: Fo(F, A && !!g._endClamp)
      }, L), g.update();
    }, g.adjustPinSpacing = function(M) {
      if (wt && M) {
        var F = wt.indexOf(k.d) + 1;
        wt[F] = parseFloat(wt[F]) + M + Ct, wt[1] = parseFloat(wt[1]) + M + Ct, yi(wt);
      }
    }, g.disable = function(M, F) {
      if (M !== !1 && g.revert(!0, !0), g.enabled && (g.enabled = g.isActive = !1, F || V && V.pause(), Ie = 0, Bt && (Bt.uncache = 1), st && Rt(a, "refreshInit", st), Le && (Le.pause(), jt.tween && jt.tween.kill() && (jt.tween = 0)), !I)) {
        for (var A = Y.length; A--; )
          if (Y[A].scroller === R && Y[A] !== g)
            return;
        Rt(R, "resize", Bi), I || Rt(R, "scroll", ai);
      }
    }, g.kill = function(M, F) {
      g.disable(M, F), V && !F && V.kill(), l && delete Ls[l];
      var A = Y.indexOf(g);
      A >= 0 && Y.splice(A, 1), A === ee && zn > 0 && ee--, A = 0, Y.forEach(function(L) {
        return L.scroller === g.scroller && (A = 1);
      }), A || re || kr || (g.scroll.rec = 0), i && (i.scrollTrigger = null, M && i.revert({
        kill: !1
      }), F || i.kill()), ne && [ne, de, v, _e].forEach(function(L) {
        return L.parentNode && L.parentNode.removeChild(L);
      }), Qi === g && (Qi = 0), c && (Bt && (Bt.uncache = 1), A = 0, Y.forEach(function(L) {
        return L.pin === c && A++;
      }), A || (Bt.spacer = 0)), e.onKill && e.onKill(g);
    }, Y.push(g), g.enable(!1, !1), tr && tr(g), i && i.add && !_t) {
      var Z = g.update;
      g.update = function() {
        g.update = Z, X.cache++, Q || mt || g.refresh();
      }, D.delayedCall(0.01, g.update), _t = 0.01, Q = mt = 0;
    } else
      g.refresh();
    c && Qu();
  }, a.register = function(e) {
    return li || (D = e || il(), rl() && window.document && a.enable(), li = Li), li;
  }, a.defaults = function(e) {
    if (e)
      for (var i in e)
        Tn[i] = e[i];
    return Tn;
  }, a.disable = function(e, i) {
    Li = 0, Y.forEach(function(s) {
      return s[i ? "kill" : "disable"](e);
    }), Rt($, "wheel", ai), Rt(tt, "scroll", ai), clearInterval(vn), Rt(tt, "touchcancel", Ve), Rt(J, "touchstart", Ve), bn(Rt, tt, "pointerdown,touchstart,mousedown", Lo), bn(Rt, tt, "pointerup,touchend,mouseup", Io), Gn.kill(), xn(Rt);
    for (var n = 0; n < X.length; n += 3)
      wn(Rt, X[n], X[n + 1]), wn(Rt, X[n], X[n + 2]);
  }, a.enable = function() {
    if ($ = window, tt = document, ye = tt.documentElement, J = tt.body, D) {
      if (un = D.utils.toArray, qi = D.utils.clamp, zs = D.core.context || Ve, fs = D.core.suppressOverwrites || Ve, no = $.history.scrollRestoration || "auto", Is = $.pageYOffset || 0, D.core.globals("ScrollTrigger", a), J) {
        Li = 1, vi = document.createElement("div"), vi.style.height = "100vh", vi.style.position = "absolute", dl(), Vu(), bt.register(D), a.isTouch = bt.isTouch, gr = bt.isTouch && /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent), Es = bt.isTouch === 1, Dt($, "wheel", ai), io = [$, tt, ye, J], D.matchMedia ? (a.matchMedia = function(f) {
          var d = D.matchMedia(), _;
          for (_ in f)
            d.add(_, f[_]);
          return d;
        }, D.addEventListener("matchMediaInit", function() {
          cl(), fo();
        }), D.addEventListener("matchMediaRevert", function() {
          return fl();
        }), D.addEventListener("matchMedia", function() {
          Ur(0, 1), Jr("matchMedia");
        }), D.matchMedia().add("(orientation: portrait)", function() {
          return ds(), ds;
        })) : console.warn("Requires GSAP 3.11.0 or later"), ds(), Dt(tt, "scroll", ai);
        var e = J.hasAttribute("style"), i = J.style, n = i.borderTopStyle, s = D.core.Animation.prototype, o, l;
        for (s.revert || Object.defineProperty(s, "revert", {
          value: function() {
            return this.time(-0.01, !0);
          }
        }), i.borderTopStyle = "solid", o = nr(J), Pt.m = Math.round(o.top + Pt.sc()) || 0, ie.m = Math.round(o.left + ie.sc()) || 0, n ? i.borderTopStyle = n : i.removeProperty("border-top-style"), e || (J.setAttribute("style", ""), J.removeAttribute("style")), vn = setInterval(Yo, 250), D.delayedCall(0.5, function() {
          return yn = 0;
        }), Dt(tt, "touchcancel", Ve), Dt(J, "touchstart", Ve), bn(Dt, tt, "pointerdown,touchstart,mousedown", Lo), bn(Dt, tt, "pointerup,touchend,mouseup", Io), As = D.utils.checkPrefix("transform"), Fn.push(As), li = Wt(), Gn = D.delayedCall(0.2, Ur).pause(), ui = [tt, "visibilitychange", function() {
          var f = $.innerWidth, d = $.innerHeight;
          tt.hidden ? (Ao = f, Eo = d) : (Ao !== f || Eo !== d) && Bi();
        }, tt, "DOMContentLoaded", Ur, $, "load", Ur, $, "resize", Bi], xn(Dt), Y.forEach(function(f) {
          return f.enable(0, 1);
        }), l = 0; l < X.length; l += 3)
          wn(Rt, X[l], X[l + 1]), wn(Rt, X[l], X[l + 2]);
      } else if (tt) {
        var u = function f() {
          a.enable(), tt.removeEventListener("DOMContentLoaded", f);
        };
        tt.addEventListener("DOMContentLoaded", u);
      }
    }
  }, a.config = function(e) {
    "limitCallbacks" in e && (cs = !!e.limitCallbacks);
    var i = e.syncInterval;
    i && clearInterval(vn) || (vn = i) && setInterval(Yo, i), "ignoreMobileResize" in e && (Es = a.isTouch === 1 && e.ignoreMobileResize), "autoRefreshEvents" in e && (xn(Rt) || xn(Dt, e.autoRefreshEvents || "none"), Ja = (e.autoRefreshEvents + "").indexOf("resize") === -1);
  }, a.scrollerProxy = function(e, i) {
    var n = se(e), s = X.indexOf(n), o = Qr(n);
    ~s && X.splice(s, o ? 6 : 2), i && (o ? He.unshift($, i, J, i, ye, i) : He.unshift(n, i));
  }, a.clearMatchMedia = function(e) {
    Y.forEach(function(i) {
      return i._ctx && i._ctx.query === e && i._ctx.kill(!0, !0);
    });
  }, a.isInViewport = function(e, i, n) {
    var s = (me(e) ? se(e) : e).getBoundingClientRect(), o = s[n ? Hr : Kr] * i || 0;
    return n ? s.right - o > 0 && s.left + o < $.innerWidth : s.bottom - o > 0 && s.top + o < $.innerHeight;
  }, a.positionInViewport = function(e, i, n) {
    me(e) && (e = se(e));
    var s = e.getBoundingClientRect(), o = s[n ? Hr : Kr], l = i == null ? o / 2 : i in Kn ? Kn[i] * o : ~i.indexOf("%") ? parseFloat(i) * o / 100 : parseFloat(i) || 0;
    return n ? (s.left + l) / $.innerWidth : (s.top + l) / $.innerHeight;
  }, a.killAll = function(e) {
    if (Y.slice(0).forEach(function(n) {
      return n.vars.id !== "ScrollSmoother" && n.kill();
    }), e !== !0) {
      var i = Zr.killAll || [];
      Zr = {}, i.forEach(function(n) {
        return n();
      });
    }
  }, a;
}();
U.version = "3.15.1";
U.saveStyles = function(a) {
  return a ? un(a).forEach(function(t) {
    if (t && t.style) {
      var r = ge.indexOf(t);
      r >= 0 && ge.splice(r, 5), ge.push(t, t.style.cssText, t.getBBox && t.getAttribute("transform"), D.core.getCache(t), zs());
    }
  }) : ge;
};
U.revert = function(a, t) {
  return fo(!a, t);
};
U.create = function(a, t) {
  return new U(a, t);
};
U.refresh = function(a) {
  return a ? Bi(!0) : (li || U.register()) && Ur(!0);
};
U.update = function(a) {
  return ++X.cache && or(a === !0 ? 2 : 0);
};
U.clearScrollMemory = hl;
U.maxScroll = function(a, t) {
  return Ge(a, t ? ie : Pt);
};
U.getScrollFunc = function(a, t) {
  return Mr(se(a), t ? ie : Pt);
};
U.getById = function(a) {
  return Ls[a];
};
U.getAll = function() {
  return Y.filter(function(a) {
    return a.vars.id !== "ScrollSmoother";
  });
};
U.isScrolling = function() {
  return !!Ae;
};
U.snapDirectional = uo;
U.addEventListener = function(a, t) {
  var r = Zr[a] || (Zr[a] = []);
  ~r.indexOf(t) || r.push(t);
};
U.removeEventListener = function(a, t) {
  var r = Zr[a], e = r && r.indexOf(t);
  e >= 0 && r.splice(e, 1);
};
U.batch = function(a, t) {
  var r = [], e = {}, i = t.interval || 0.016, n = t.batchMax || 1e9, s = function(u, f) {
    var d = [], _ = [], c = D.delayedCall(i, function() {
      f(d, _), d = [], _ = [];
    }).pause();
    return function(p) {
      d.length || c.restart(!0), d.push(p.trigger), _.push(p), n <= d.length && c.progress(1);
    };
  }, o;
  for (o in t)
    e[o] = o.substr(0, 2) === "on" && Gt(t[o]) && o !== "onRefreshInit" ? s(o, t[o]) : t[o];
  return Gt(n) && (n = n(), Dt(U, "refresh", function() {
    return n = t.batchMax();
  })), un(a).forEach(function(l) {
    var u = {};
    for (o in e)
      u[o] = e[o];
    u.trigger = l, r.push(U.create(u));
  }), r;
};
var qo = function(t, r, e, i) {
  return r > i ? t(i) : r < 0 && t(0), e > i ? (i - r) / (e - r) : e < 0 ? r / (r - e) : 1;
}, ps = function a(t, r) {
  r === !0 ? t.style.removeProperty("touch-action") : t.style.touchAction = r === !0 ? "auto" : r ? "pan-" + r + (bt.isTouch ? " pinch-zoom" : "") : "none", t === ye && a(J, r);
}, Pn = {
  auto: 1,
  scroll: 1
}, rf = function(t) {
  var r = t.event, e = t.target, i = t.axis, n = (r.changedTouches ? r.changedTouches[0] : r).target, s = n._gsap || D.core.getCache(n), o = Wt(), l;
  if (!s._isScrollT || o - s._isScrollT > 2e3) {
    for (; n && n !== J && (n.scrollHeight <= n.clientHeight && n.scrollWidth <= n.clientWidth || !(Pn[(l = Me(n)).overflowY] || Pn[l.overflowX])); )
      n = n.parentNode;
    s._isScroll = n && n !== e && !Qr(n) && (Pn[(l = Me(n)).overflowY] || Pn[l.overflowX]), s._isScrollT = o;
  }
  (s._isScroll || i === "x") && (r.stopPropagation(), r._gsapAllow = !0);
}, pl = function(t, r, e, i) {
  return bt.create({
    target: t,
    capture: !0,
    debounce: !1,
    lockAxis: !0,
    type: r,
    onWheel: i = i && rf,
    onPress: i,
    onDrag: i,
    onScroll: i,
    onEnable: function() {
      return e && Dt(tt, bt.eventTypes[0], Ho, !1, !0);
    },
    onDisable: function() {
      return Rt(tt, bt.eventTypes[0], Ho, !0);
    }
  });
}, nf = /(input|label|select|textarea)/i, Go, Ho = function(t) {
  var r = nf.test(t.target.tagName);
  (r || Go) && (t._gsapAllow = !0, Go = r);
}, sf = function(t) {
  $r(t) || (t = {}), t.preventDefault = t.isNormalizer = t.allowClicks = !0, t.type || (t.type = "wheel,touch"), t.debounce = !!t.debounce, t.id = t.id || "normalizer";
  var r = t, e = r.normalizeScrollX, i = r.momentum, n = r.allowNestedScroll, s = r.onRelease, o, l, u = se(t.target) || ye, f = D.core.globals().ScrollSmoother, d = f && f.get(), _ = gr && (t.content && se(t.content) || d && t.content !== !1 && !d.smooth() && d.content()), c = Mr(u, Pt), p = Mr(u, ie), h = 1, m = (bt.isTouch && $.visualViewport ? $.visualViewport.scale * $.visualViewport.width : $.outerWidth) / $.innerWidth, w = 0, b = Gt(i) ? function() {
    return i(o);
  } : function() {
    return i || 2.8;
  }, S, x, T = pl(u, t.type, !0, n), O = function() {
    return x = !1;
  }, y = Ve, P = Ve, C = function() {
    l = Ge(u, Pt), P = qi(gr ? 1 : 0, l), e && (y = qi(0, Ge(u, ie))), S = jr;
  }, k = function() {
    _._gsap.y = Ii(parseFloat(_._gsap.y) + c.offset) + "px", _.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + parseFloat(_._gsap.y) + ", 0, 1)", c.offset = c.cacheID = 0;
  }, B = function() {
    if (x) {
      requestAnimationFrame(O);
      var j = Ii(o.deltaY / 2), rt = P(c.v - j);
      if (_ && rt !== c.v + c.offset) {
        c.offset = rt - c.v;
        var g = Ii((parseFloat(_ && _._gsap.y) || 0) - c.offset);
        _.style.transform = "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " + g + ", 0, 1)", _._gsap.y = g + "px", c.cacheID = X.cache, or();
      }
      return !0;
    }
    c.offset && k(), x = !0;
  }, R, H, I, K, W = function() {
    C(), R.isActive() && R.vars.scrollY > l && (c() > l ? R.progress(1) && c(l) : R.resetTo("scrollY", l));
  };
  return _ && D.set(_, {
    y: "+=0"
  }), t.ignoreCheck = function(E) {
    return gr && E.type === "touchmove" && B() || h > 1.05 && E.type !== "touchstart" || o.isGesturing || E.touches && E.touches.length > 1;
  }, t.onPress = function() {
    x = !1;
    var E = h;
    h = Ii(($.visualViewport && $.visualViewport.scale || 1) / m), R.pause(), E !== h && ps(u, h > 1.01 ? !0 : e ? !1 : "x"), H = p(), I = c(), C(), S = jr;
  }, t.onRelease = t.onGestureStart = function(E, j) {
    if (c.offset && k(), !j)
      K.restart(!0);
    else {
      X.cache++;
      var rt = b(), g, st;
      e && (g = p(), st = g + rt * 0.05 * -E.velocityX / 0.227, rt *= qo(p, g, st, Ge(u, ie)), R.vars.scrollX = y(st)), g = c(), st = g + rt * 0.05 * -E.velocityY / 0.227, rt *= qo(c, g, st, Ge(u, Pt)), R.vars.scrollY = P(st), R.invalidate().duration(rt).play(0.01), (gr && R.vars.scrollY >= l || g >= l - 1) && D.to({}, {
        onUpdate: W,
        duration: rt
      });
    }
    s && s(E);
  }, t.onWheel = function() {
    R._ts && R.pause(), Wt() - w > 1e3 && (S = 0, w = Wt());
  }, t.onChange = function(E, j, rt, g, st) {
    if (jr !== S && C(), j && e && p(y(g[2] === j ? H + (E.startX - E.x) : p() + j - g[1])), rt) {
      c.offset && k();
      var Kt = st[2] === rt, Ee = Kt ? I + E.startY - E.y : c() + rt - st[1], ht = P(Ee);
      Kt && Ee !== ht && (I += ht - Ee), c(ht);
    }
    (rt || j) && or();
  }, t.onEnable = function() {
    ps(u, e ? !1 : "x"), U.addEventListener("refresh", W), Dt($, "resize", W), c.smooth && (c.target.style.scrollBehavior = "auto", c.smooth = p.smooth = !1), T.enable();
  }, t.onDisable = function() {
    ps(u, !0), Rt($, "resize", W), U.removeEventListener("refresh", W), T.kill();
  }, t.lockAxis = t.lockAxis !== !1, o = new bt(t), o.iOS = gr, gr && !c() && c(1), gr && D.ticker.add(Ve), K = o._dc, R = D.to(o, {
    ease: "power4",
    paused: !0,
    inherit: !1,
    scrollX: e ? "+=0.1" : "+=0",
    scrollY: "+=0.1",
    modifiers: {
      scrollY: _l(c, c(), function() {
        return R.pause();
      })
    },
    onUpdate: or,
    onComplete: K.vars.onComplete
  }), o;
};
U.sort = function(a) {
  if (Gt(a))
    return Y.sort(a);
  var t = $.pageYOffset || 0;
  return U.getAll().forEach(function(r) {
    return r._sortY = r.trigger ? t + r.trigger.getBoundingClientRect().top : r.start + $.innerHeight;
  }), Y.sort(a || function(r, e) {
    return (r.vars.refreshPriority || 0) * -1e6 + (r.vars.containerAnimation ? 1e6 : r._sortY) - ((e.vars.containerAnimation ? 1e6 : e._sortY) + (e.vars.refreshPriority || 0) * -1e6);
  });
};
U.observe = function(a) {
  return new bt(a);
};
U.normalizeScroll = function(a) {
  if (typeof a > "u")
    return te;
  if (a === !0 && te)
    return te.enable();
  if (a === !1) {
    te && te.kill(), te = a;
    return;
  }
  var t = a instanceof bt ? a : sf(a);
  return te && te.target === t.target && te.kill(), Qr(t.target) && (te = t), t;
};
U.core = {
  // smaller file size way to leverage in ScrollSmoother and Observer
  _getVelocityProp: Ds,
  _inputObserver: pl,
  _scrollers: X,
  _proxies: He,
  bridge: {
    // when normalizeScroll sets the scroll position (ss = setScroll)
    ss: function() {
      Ae || Jr("scrollStart"), Ae = Wt();
    },
    // a way to get the _refreshing value in Observer
    ref: function() {
      return Vt;
    }
  }
};
il() && D.registerPlugin(U);
let Ko = !1;
function of() {
  !Ko && typeof window < "u" && (ln.registerPlugin(U), Ko = !0);
}
const mf = {
  motion_enabled: !0,
  motion_intensity: "balanced",
  motion_speed: "normal",
  motion_style: "editorial",
  image_reveal: "curtain",
  motion_parallax: !0,
  motion_hover: !0
};
function Yi(a) {
  if (Array.isArray(a)) return Yi(a[0]);
  if (a && typeof a == "object") {
    const t = a;
    return t.value ?? t.id ?? t.key;
  }
  return a;
}
function gs(a, t) {
  return a == null || a === "" ? t : a === !0 || a === 1 || a === "true" || a === "1";
}
function af() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function lf(a) {
  const t = af(), r = !t && gs(a.motion_enabled, !0), e = String(Yi(a.motion_intensity) || "balanced"), i = e === "subtle" || e === "expressive" ? e : "balanced", n = String(Yi(a.motion_speed) || "normal"), s = n === "slow" || n === "crisp" ? n : "normal", o = String(Yi(a.motion_style) || "editorial"), l = o === "architectural" || o === "fluid" ? o : "editorial", u = String(Yi(a.image_reveal) || "curtain");
  return {
    enabled: r,
    intensity: i,
    speed: s,
    style: l,
    imageReveal: u === "iris" || u === "scale" || u === "none" ? u : "curtain",
    parallax: r && gs(a.motion_parallax, !0),
    hover: !t && gs(a.motion_hover, !0),
    reducedMotion: t
  };
}
function gl(a) {
  const t = a.speed === "slow" ? 1.35 : a.speed === "crisp" ? 0.72 : 1, r = a.intensity === "subtle" ? 0.55 : a.intensity === "expressive" ? 1.45 : 1, e = a.style === "architectural" ? "power4.out" : a.style === "fluid" ? "sine.out" : "power3.out";
  return {
    speedScale: t,
    distanceScale: r,
    ease: e,
    revealDuration: 1.05 * t,
    textDuration: 0.8 * t,
    stagger: 0.085 * t,
    offsetY: Math.round(28 * r),
    parallaxShift: Math.round(36 * r)
  };
}
function uf() {
  return typeof navigator < "u" && /jsdom/i.test(navigator.userAgent || "");
}
function vf(a, t, r, e, i = 0) {
  if (!t || e.imageReveal === "none") return;
  const n = gl(e), s = e.style === "architectural" ? "expo.inOut" : "power3.inOut";
  if (e.imageReveal === "curtain" ? a.fromTo(
    t,
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: n.revealDuration * 1.15,
      ease: s,
      clearProps: "clipPath"
    },
    i
  ) : e.imageReveal === "iris" && a.fromTo(
    t,
    { clipPath: "inset(14% 12% 14% 12%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: n.revealDuration * 1.1,
      ease: s,
      clearProps: "clipPath"
    },
    i
  ), r) {
    const o = e.imageReveal === "scale" ? 1.14 : e.intensity === "expressive" ? 1.12 : 1.06;
    a.fromTo(
      r,
      { scale: o },
      {
        scale: 1,
        duration: n.revealDuration * 1.25,
        ease: n.ease,
        clearProps: "transform"
      },
      i
    );
  }
}
function yf(a) {
  return ln.timeline();
}
function ff(a, t) {
  if (!(typeof window > "u" || uf())) {
    of();
    try {
      return ln.context(() => {
        t({ gsap: ln, ScrollTrigger: U });
      }, a);
    } catch {
      return;
    }
  }
}
var cf = Object.defineProperty, hf = (a, t, r, e) => {
  for (var i = void 0, n = a.length - 1, s; n >= 0; n--)
    (s = a[n]) && (i = s(t, r, i) || i);
  return i && cf(t, r, i), i;
};
function jn(a) {
  if (Array.isArray(a)) return jn(a[0]);
  if (a && typeof a == "object") {
    const t = a;
    return t.value ?? t.id ?? t.url ?? t.key;
  }
  return a;
}
function pr(a) {
  const t = String(jn(a) ?? "").trim();
  if (!t) return "";
  try {
    return ["https:", "http:"].includes(new URL(t, document.baseURI).protocol) ? t : "";
  } catch {
    return "";
  }
}
function xf(a, t, r, e) {
  const i = Number(a);
  return a !== "" && a != null && Number.isFinite(i) ? Math.min(r, Math.max(t, i)) : e;
}
class df extends vl {
  constructor() {
    super(...arguments), this.config = {}, this.localeObserver = new MutationObserver(() => this.requestUpdate()), this.lastMotionKey = "";
  }
  connectedCallback() {
    super.connectedCallback();
    for (const t of [this, document.documentElement])
      this.localeObserver.observe(t, {
        attributes: !0,
        attributeFilter: ["lang", "dir"]
      });
    this.requestUpdate();
  }
  disconnectedCallback() {
    var t, r;
    this.motionRaf !== void 0 && (cancelAnimationFrame(this.motionRaf), this.motionRaf = void 0), (t = this.entranceObserver) == null || t.disconnect(), this.entranceObserver = void 0, (r = this.motionCtx) == null || r.revert(), this.motionCtx = void 0, this.lastMotionKey = "", this.localeObserver.disconnect(), super.disconnectedCallback();
  }
  get ar() {
    var t;
    return (((t = this.closest("[lang]")) == null ? void 0 : t.getAttribute("lang")) || document.documentElement.lang || "ar").toLowerCase().startsWith("ar");
  }
  get direction() {
    var t, r;
    return ((t = this.closest("[dir]")) == null ? void 0 : t.getAttribute("dir")) === "rtl" ? "rtl" : ((r = this.closest("[dir]")) == null ? void 0 : r.getAttribute("dir")) === "ltr" ? "ltr" : this.ar ? "rtl" : "ltr";
  }
  get settings() {
    return { ...this.defaults, ...this.config };
  }
  get motion() {
    return lf(this.settings);
  }
  text(t) {
    if (t && typeof t == "object") {
      const e = t;
      t = e[this.ar ? "ar" : "en"] ?? e.ar ?? e.en ?? "";
    }
    const r = String(t ?? "");
    return this.ar ? r : this.translations[r] ?? r;
  }
  get rows() {
    const t = this.settings.items;
    return Array.isArray(t) ? t.filter((r) => r && typeof r == "object") : [];
  }
  get layout() {
    return String(jn(this.settings.layout) || this.defaults.layout);
  }
  on(t) {
    return t === !0 || t === 1 || t === "true" || t === "1";
  }
  photo(t, r, e) {
    return pr(t) || pr(e) ? er`<picture
          >${pr(e) ? er`<source media="(max-width:767px)" srcset=${pr(e)} />` : Lr}<img
            loading="lazy"
            decoding="async"
            src=${pr(t) || pr(e)}
            alt=${this.text(r)}
        /></picture>` : Lr;
  }
  editorialLines(t) {
    const r = t.trim();
    if (!r) return Lr;
    const e = r.split(/\s+/);
    return (e.length <= 2 ? [r] : [
      e.slice(0, Math.ceil(e.length / 2)).join(" "),
      e.slice(Math.ceil(e.length / 2)).join(" ")
    ]).map(
      (n) => er`<span class="ed-line-mask"
          ><span class="ed-line-inner">${n}</span></span
        >`
    );
  }
  header() {
    return er`<header>
      ${this.settings.heading ? er`<h2>${this.text(this.settings.heading)}</h2>` : Lr}${this.settings.intro ? er`<p>${this.text(this.settings.intro)}</p>` : Lr}
    </header>`;
  }
  link(t = this.settings) {
    return pr(t.link) && this.text(t.cta) ? er`<a class="cta" href=${pr(t.link)}
          ><span class="cta-label">${this.text(t.cta)}</span>
          <span class="cta-arrow" aria-hidden="true">↗</span></a
        >` : Lr;
  }
  catalog(t, r = "selected", e = 1, i = 0) {
    const n = (Array.isArray(t) ? t : [t]).map(jn).filter((s) => /^\d+$/.test(String(s))).map(Number);
    return !n.length && r !== "latest" && r !== "offers" ? Lr : er`<slot
      name=${"catalog-" + i}
      data-source=${r}
      data-ids=${JSON.stringify(n)}
      data-limit=${e}
    ></slot>`;
  }
  /**
   * Subclasses override this to register GSAP/ScrollTrigger animations scoped to `root`.
   */
  setupMotion(t, r) {
  }
  motionSignatureKey() {
    const t = this.motion;
    return JSON.stringify([
      this.layout,
      this.direction,
      t.enabled,
      t.intensity,
      t.speed,
      t.style,
      t.imageReveal,
      t.parallax,
      t.hover,
      this.settings.heading,
      this.settings.image,
      this.rows.length
    ]);
  }
  refreshMotion(t = !1) {
    var s, o;
    const r = this.renderRoot.querySelector("section");
    if (!r) return;
    const e = this.motionSignatureKey();
    if (!t && e === this.lastMotionKey) return;
    this.lastMotionKey = e, this.motionRaf !== void 0 && (cancelAnimationFrame(this.motionRaf), this.motionRaf = void 0), (s = this.entranceObserver) == null || s.disconnect(), this.entranceObserver = void 0, (o = this.motionCtx) == null || o.revert(), this.motionCtx = void 0;
    const i = this.motion;
    if (!i.enabled) return;
    const n = () => {
      var l;
      this.isConnected && ((l = this.motionCtx) == null || l.revert(), this.motionCtx = ff(this.renderRoot, () => {
        this.setupMotion(r, i);
      }));
    };
    if (typeof IntersectionObserver > "u") {
      n();
      return;
    }
    this.motionRaf = requestAnimationFrame(() => {
      this.motionRaf = void 0, this.isConnected && (this.entranceObserver = new IntersectionObserver(
        (l) => {
          var u;
          l.some((f) => f.isIntersecting) && ((u = this.entranceObserver) == null || u.disconnect(), this.entranceObserver = void 0, n());
        },
        { threshold: 0.12, rootMargin: "0px 0px -10% 0px" }
      ), this.entranceObserver.observe(r));
    });
  }
  ensureCatalogStyles() {
    if (typeof document > "u" || document.getElementById("tw-editorial-catalog-styles")) return;
    const t = document.createElement("style");
    t.id = "tw-editorial-catalog-styles", t.textContent = `
      salla-products-list[data-section-catalog] .s-products-list-wrapper {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(195px, 1fr));
        gap: 18px;
        align-items: stretch;
      }
      salla-products-list[data-section-catalog][limit="1"] .s-products-list-wrapper {
        grid-template-columns: minmax(0, 260px);
      }
      salla-products-list[data-section-catalog] salla-product-card.s-product-card-entry {
        display: flex;
        flex-direction: column;
        border: 1px solid rgba(32, 32, 30, 0.14);
        background: #ffffff;
        color: #20201e;
        position: relative;
        overflow: hidden;
      }
      salla-products-list[data-section-catalog] .s-product-card-image {
        position: relative;
        aspect-ratio: 4 / 5;
        overflow: hidden;
        background: #f4f2ee;
      }
      salla-products-list[data-section-catalog] .s-product-card-image::before,
      salla-products-list[data-section-catalog] .s-product-card-image::after {
        content: none !important;
        display: none !important;
      }
      salla-products-list[data-section-catalog] .s-product-card-image a {
        display: block;
        width: 100%;
        height: 100%;
      }
      salla-products-list[data-section-catalog] .s-product-card-image img.s-product-card-image-cover {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
      }
      salla-products-list[data-section-catalog] salla-product-card.s-product-card-entry:hover .s-product-card-image img.s-product-card-image-cover {
        transform: scale(1.04);
      }
      salla-products-list[data-section-catalog] .s-product-card-promotion-title {
        position: absolute;
        top: 10px;
        inset-inline-start: 10px;
        background: #20201e;
        color: #f7f5f1;
        font-size: 0.68rem;
        letter-spacing: 0.08em;
        padding: 3px 8px;
        z-index: 2;
      }
      salla-products-list[data-section-catalog] salla-button.s-product-card-wishlist-btn {
        position: absolute;
        top: 8px;
        inset-inline-end: 8px;
        z-index: 2;
      }
      salla-products-list[data-section-catalog] .s-product-card-wishlist-btn button {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.9);
        border: 1px solid rgba(32, 32, 30, 0.14);
        display: grid;
        place-items: center;
        color: #20201e;
        cursor: pointer;
        padding: 0;
      }
      salla-products-list[data-section-catalog] .s-product-card-wishlist-btn svg {
        width: 14px;
        height: 14px;
        fill: currentColor;
        display: block;
      }
      salla-products-list[data-section-catalog] .s-product-card-content {
        padding: 14px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex: 1;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-title {
        margin: 0;
        font-size: 0.92rem;
        font-weight: 500;
        line-height: 1.4;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-title a {
        color: #20201e;
        text-decoration: none;
      }
      salla-products-list[data-section-catalog] .s-product-card-sale-price,
      salla-products-list[data-section-catalog] .s-product-card-starting-price {
        display: flex;
        align-items: baseline;
        gap: 8px;
        flex-wrap: wrap;
      }
      salla-products-list[data-section-catalog] .s-product-card-sale-price h4,
      salla-products-list[data-section-catalog] .s-product-card-starting-price h4 {
        margin: 0;
        font-size: 0.95rem;
        font-weight: 600;
        color: #20201e;
      }
      salla-products-list[data-section-catalog] .s-product-card-sale-price span {
        font-size: 0.8rem;
        text-decoration: line-through;
        opacity: 0.55;
      }
      salla-products-list[data-section-catalog] .s-product-card-starting-price p {
        margin: 0;
        font-size: 0.74rem;
        opacity: 0.65;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-footer {
        margin-top: auto;
        padding-top: 6px;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-footer button.s-button-element {
        width: 100%;
        padding: 9px 14px;
        border: 1px solid #20201e;
        background: transparent;
        color: #20201e;
        font-size: 0.78rem;
        letter-spacing: 0.06em;
        cursor: pointer;
        transition: background-color 0.25s ease, color 0.25s ease;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-footer button.s-button-element:not(:disabled):hover {
        background: #20201e;
        color: #f7f5f1;
      }
      salla-products-list[data-section-catalog] .s-product-card-content-footer button.s-button-element:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      salla-products-list[data-section-catalog] .s-infinite-scroll-status,
      salla-products-list[data-section-catalog] .s-hidden {
        display: none !important;
      }
    `, document.head.appendChild(t);
  }
  updated(t) {
    this.ensureCatalogStyles();
    const r = new Map(
      Array.from(this.children).filter((e) => e.hasAttribute("data-section-catalog")).map((e) => [e.slot, e])
    );
    for (const e of this.renderRoot.querySelectorAll(
      "slot[data-source]"
    )) {
      const { source: i = "", ids: n = "[]", limit: s = "1" } = e.dataset, o = JSON.stringify([i, n, s]);
      let l = r.get(e.name);
      r.delete(e.name), (l == null ? void 0 : l.getAttribute("data-section-catalog")) !== o && (l == null || l.remove(), l = document.createElement("salla-products-list"), l.slot = e.name, l.setAttribute("data-section-catalog", o), l.setAttribute("source", i), l.setAttribute("source-value", n), l.setAttribute("limit", s), this.append(l));
    }
    for (const e of r.values()) e.remove();
    this.refreshMotion();
  }
  render() {
    const t = this.settings, r = this.motion, e = gl(r);
    return er`<section
      dir=${this.direction}
      class=${this.layout}
      data-motion=${r.enabled ? "on" : "off"}
      data-intensity=${r.intensity}
      data-speed=${r.speed}
      data-style=${r.style}
      data-reveal=${r.imageReveal}
      data-parallax=${r.parallax ? "on" : "off"}
      data-hover=${r.hover ? "on" : "off"}
      style=${xl({
      backgroundColor: String(t.surface),
      color: String(t.ink),
      "--motion-duration": `${Math.round(360 * e.speedScale)}ms`,
      "--motion-ease": r.style === "architectural" ? "cubic-bezier(0.16, 1, 0.3, 1)" : "cubic-bezier(0.22, 1, 0.36, 1)"
    })}
    >
      <div class="wrap">${this.body()}</div>
    </section>`;
  }
}
hf([
  yl({ type: Object })
], df.prototype, "config");
const bf = ml`
  :host {
    display: block;
    min-width: 0;
    font-family: var(
      --font-sans,
      'Plus Jakarta Sans',
      'Inter',
      'IBM Plex Sans Arabic',
      -apple-system,
      BlinkMacSystemFont,
      sans-serif
    );
    --font-editorial: 'Cormorant Garamond', 'Didot', 'Bodoni MT', 'Amiri',
      'Noto Naskh Arabic', Georgia, serif;
    --hairline: color-mix(in srgb, currentColor 18%, transparent);
    --hairline-strong: color-mix(in srgb, currentColor 42%, transparent);
    --surface-tint: color-mix(in srgb, currentColor 4%, transparent);
  }
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
  section {
    overflow-wrap: anywhere;
    line-height: 1.55;
    position: relative;
  }
  .wrap {
    max-width: 1440px;
    margin: auto;
    padding: clamp(32px, 5vw, 72px) clamp(18px, 4.5vw, 56px);
  }
  h2,
  h3,
  p,
  figure,
  dl,
  dd {
    margin: 0;
  }
  h2 {
    font-family: var(--font-editorial);
    font-size: clamp(2.1rem, 4.2vw, 4.25rem);
    line-height: 1.04;
    letter-spacing: -0.025em;
    font-weight: 400;
    text-wrap: balance;
  }
  [dir='rtl'] h2 {
    letter-spacing: normal;
    line-height: 1.24;
    font-weight: 600;
  }
  h3 {
    font-family: var(--font-editorial);
    font-size: clamp(1.25rem, 2.2vw, 1.85rem);
    line-height: 1.25;
    font-weight: 500;
  }
  p {
    max-width: 52ch;
    white-space: pre-line;
    font-size: 0.95rem;
    line-height: 1.65;
    opacity: 0.84;
  }
  header p,
  p + p {
    margin-block-start: 14px;
  }
  img,
  video,
  picture {
    display: block;
    width: 100%;
    min-width: 0;
  }
  img,
  video {
    height: 100%;
    object-fit: cover;
  }
  picture {
    height: 100%;
  }
  button,
  select {
    font: inherit;
    color: inherit;
  }
  button,
  summary {
    cursor: pointer;
  }
  button {
    background: none;
    border: 0;
  }
  button:focus-visible,
  a:focus-visible,
  select:focus-visible,
  summary:focus-visible,
  video:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 3px;
  }
  .ed-line-mask {
    display: block;
    overflow: hidden;
    padding-block-end: 0.16em;
    margin-block-end: -0.16em;
  }
  .ed-line-inner {
    display: block;
  }
  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-size: 0.72rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    opacity: 0.68;
  }
  [dir='rtl'] .eyebrow {
    letter-spacing: 0.04em;
  }
  .cta {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 14px;
    padding: 13px 26px;
    border: 1px solid currentColor;
    background: transparent;
    color: currentColor;
    text-decoration: none;
    font-size: 0.82rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    font-weight: 500;
    margin-block-start: 24px;
    overflow: hidden;
    transition:
      color var(--motion-duration, 360ms) var(--motion-ease, ease),
      background-color var(--motion-duration, 360ms) var(--motion-ease, ease),
      border-color var(--motion-duration, 360ms) var(--motion-ease, ease);
  }
  [dir='rtl'] .cta {
    letter-spacing: 0.02em;
  }
  .cta .cta-arrow {
    display: inline-block;
    transition: transform var(--motion-duration, 360ms) var(--motion-ease, ease);
  }
  [dir='rtl'] .cta .cta-arrow {
    transform: scaleX(-1);
  }
  section[data-hover='on'] .cta:hover {
    background: currentColor;
  }
  section[data-hover='on'] .cta:hover .cta-label,
  section[data-hover='on'] .cta:hover .cta-arrow {
    filter: invert(1);
  }
  section[data-hover='on'] .cta:hover .cta-arrow {
    transform: translate(3px, -3px);
  }
  [dir='rtl'] section[data-hover='on'] .cta:hover .cta-arrow {
    transform: scaleX(-1) translate(3px, -3px);
  }
  .rule {
    border-block-start: 1px solid var(--hairline);
  }
  ::slotted(salla-products-list) {
    display: block;
    min-width: 0;
    margin-block-start: 20px;
  }
  button[aria-pressed='true'] {
    font-weight: 600;
  }
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      transition-duration: 0s !important;
      animation-duration: 0s !important;
    }
  }
`;
export {
  df as E,
  bf as a,
  gl as b,
  yf as c,
  vf as d,
  xf as e,
  pr as f,
  ln as g,
  uf as i,
  mf as m,
  jn as s
};
