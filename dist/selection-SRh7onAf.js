import { state as n } from "lit/decorators.js";
import { E as c, e as l } from "./section-KgKwmxL9.js";
var f = Object.defineProperty, h = (s, i, e, o) => {
  for (var t = void 0, a = s.length - 1, r; a >= 0; a--)
    (r = s[a]) && (t = r(i, e, t) || t);
  return t && f(i, e, t), t;
};
class p extends c {
  constructor() {
    super(...arguments), this.active = 0;
  }
  willUpdate(i) {
    var e, o;
    if (super.willUpdate(i), i.has("config")) {
      const t = i.get("config");
      (!t || t.initial !== ((e = this.config) == null ? void 0 : e.initial) || t.items !== ((o = this.config) == null ? void 0 : o.items)) && (this.active = Math.trunc(l(this.settings.initial, 1, Math.max(1, this.rows.length), 1)) - 1);
    }
  }
  choose(i) {
    this.active = i;
  }
}
h([
  n()
], p.prototype, "active");
export {
  p as S
};
