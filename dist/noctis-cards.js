function L(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function N(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function dt(i, e) {
  const t = N(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function qn(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const ft = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function ut(i, e) {
  const t = i.profile ?? "custom", [, n, s] = ft[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? s] : [n, s];
}
function Hi(i, e) {
  return i === "temperature" ? e ? ["#1854ba", "#096934", "#bc2727"] : ["#599aff", "#68df81", "#ff6860"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function Li(i, e, t) {
  const n = ut(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function In(i, e, t, n, s) {
  const o = Number(t), a = Li(i, e, n);
  if (!(!t.trim() || !Number.isFinite(o) || !a))
    return Hi(e, s)[o < a[0] - 1e-9 ? 0 : o > a[1] + 1e-9 ? 2 : 1];
}
function Rn(i, e, t, n) {
  const s = Li(i, e, t.unit);
  if (!s) return;
  const [o, a] = s.map((c, u) => c < t.lo - 1e-9 || !u && c <= t.lo + 1e-9 ? 1 : c > t.hi + 1e-9 || u && c >= t.hi - 1e-9 ? 0 : 0.5 - (c - t.middle) / t.range * 0.68), [r, h, l] = Hi(e, n);
  return [{ offset: a, color: l }, { offset: a, color: h }, { offset: o, color: h }, { offset: o, color: r }];
}
const ji = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Ui = { temperature: "#ffb54d", humidity: "#54baff" }, Fi = { card: "Toute la carte", indicators: "Derrière les informations" }, Bi = { overlay: "Superposées", split: "Haut et bas" };
function Nn(i) {
  if (i !== void 0) {
    if (!L(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(ji, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(ft, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(Fi, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(Bi, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function Wi(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function Vi(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function Pn(i, e, t, n, s) {
  const o = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (c, u, d) => `${(Number(u) * e / 1e3).toFixed(2)} ${(Number(d) * t / 100).toFixed(2)}`), [a, r] = o.slice(o.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: o, x: a, y: r };
  const h = s.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const c of o.match(/M[^M]+/g) ?? []) {
    h.setAttribute("d", c);
    const u = h.getTotalLength(), d = Math.min(120, Math.floor(u / 8));
    if (!d) {
      l.push(c);
      continue;
    }
    for (let m = 0; m < d; m++) {
      const v = h.getPointAtLength((m + 0.5) * u / d);
      l.push(Vi(v.x, v.y, 1.35));
    }
  }
  return { trace: l.join(""), x: a, y: r };
}
function Dn(i, e, t, n, s, o) {
  const a = n * 36e5, r = t - a, h = [];
  let l = [], c = -1 / 0;
  for (const w of i) {
    if (!L(w) || typeof w.lu != "number" || !Number.isFinite(w.lu)) return "";
    const k = w.lu * 1e3;
    if (k <= c || k > t + 1) return "";
    c = k;
    const _ = typeof w.s == "string" && w.s.trim() ? Number(w.s) : NaN;
    if (!Number.isFinite(_) || !L(w.a) || w.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || h.push(l), k <= r && (l.length = 0), l.push([Math.max(r, k), _]);
  }
  l.length && l.at(-1)[1] === s && c < t && l.push([t, s]);
  const u = h.filter((w) => w.length > 1).slice(-48);
  if (!u.length) return "";
  let d = 1 / 0, m = -1 / 0;
  for (const w of u) for (const [, k] of w)
    d = Math.min(d, k), m = Math.max(m, k);
  const v = Math.max(m - d, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  o?.({ middle: (d + m) / 2, range: v, unit: e, lo: d, hi: m });
  const y = Math.floor(144 / u.length);
  return u.map((w) => {
    const k = Math.min(w.length, y), _ = Array.from({ length: k }, (b, $) => {
      const [S, M] = w[Math.round($ * (w.length - 1) / (k - 1))], x = Math.round((S - r) / a * 1e4) / 10, C = Math.round(500 - (M - (d + m) / 2) / v * 680) / 10;
      return { x, y: C };
    }), g = (b) => {
      const $ = _[b], S = _[b + 1];
      return $ && S && $.x < S.x ? (S.y - $.y) / (S.x - $.x) : 0;
    }, A = (b) => {
      const $ = g(b - 1), S = g(b);
      return $ * S > 0 ? Math.sign($) * Math.min(Math.abs($), Math.abs(S)) : 0;
    };
    return _.map(({ x: b, y: $ }, S) => {
      if (!S) return `M${b} ${$}`;
      const M = _[S - 1], x = (b - M.x) / 3;
      return `C${(M.x + x).toFixed(2)} ${(M.y + x * A(S - 1)).toFixed(2)} ${(b - x).toFixed(2)} ${($ - x * A(S)).toFixed(2)} ${b} ${$}`;
    }).join("");
  }).join("");
}
const ht = globalThis, Kt = ht.ShadowRoot && (ht.ShadyCSS === void 0 || ht.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Yt = /* @__PURE__ */ Symbol(), ri = /* @__PURE__ */ new WeakMap();
let Gi = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Yt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Kt && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = ri.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ri.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const fe = (i) => new Gi(typeof i == "string" ? i : i + "", void 0, Yt), xe = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, o) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[o + 1], i[0]);
  return new Gi(t, i, Yt);
}, Hn = (i, e) => {
  if (Kt) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = ht.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, li = Kt ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return fe(t);
})(i) : i;
const { is: Ln, defineProperty: jn, getOwnPropertyDescriptor: Un, getOwnPropertyNames: Fn, getOwnPropertySymbols: Bn, getPrototypeOf: Wn } = Object, xt = globalThis, ci = xt.trustedTypes, Vn = ci ? ci.emptyScript : "", Gn = xt.reactiveElementPolyfillSupport, Ke = (i, e) => i, Nt = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Vn : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, e) {
  let t = i;
  switch (e) {
    case Boolean:
      t = i !== null;
      break;
    case Number:
      t = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(i);
      } catch {
        t = null;
      }
  }
  return t;
} }, Zi = (i, e) => !Ln(i, e), di = { attribute: !0, type: String, converter: Nt, reflect: !1, useDefault: !1, hasChanged: Zi };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), xt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Re = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = di) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && jn(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: o } = Un(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: s, set(a) {
      const r = s?.call(this);
      o?.call(this, a), this.requestUpdate(e, r, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? di;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ke("elementProperties"))) return;
    const e = Wn(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ke("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ke("properties"))) {
      const t = this.properties, n = [...Fn(t), ...Bn(t)];
      for (const s of n) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [n, s] of t) this.elementProperties.set(n, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, n] of this.elementProperties) {
      const s = this._$Eu(t, n);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const s of n) t.unshift(li(s));
    } else e !== void 0 && t.push(li(e));
    return t;
  }
  static _$Eu(e, t) {
    const n = t.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
  }
  addController(e) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
  }
  removeController(e) {
    this._$EO?.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Hn(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, n) {
    this._$AK(e, n);
  }
  _$ET(e, t) {
    const n = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, n);
    if (s !== void 0 && n.reflect === !0) {
      const o = (n.converter?.toAttribute !== void 0 ? n.converter : Nt).toAttribute(t, n.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = n.getPropertyOptions(s), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : Nt;
      this._$Em = s;
      const r = a.fromAttribute(t, o.type);
      this[s] = r ?? this._$Ej?.get(s) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, o) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (o = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? Zi)(o, t) || n.useDefault && n.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: s, wrapped: o }, a) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), o !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [s, o] of this._$Ep) this[s] = o;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, o] of n) {
        const { wrapped: a } = o, r = this[s];
        a !== !0 || this._$AL.has(s) || r === void 0 || this.C(s, void 0, o, r);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (n) {
      throw e = !1, this._$EM(), n;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    this._$EO?.forEach((t) => t.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq &&= this._$Eq.forEach((t) => this._$ET(t, this[t])), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
Re.elementStyles = [], Re.shadowRootOptions = { mode: "open" }, Re[Ke("elementProperties")] = /* @__PURE__ */ new Map(), Re[Ke("finalized")] = /* @__PURE__ */ new Map(), Gn?.({ ReactiveElement: Re }), (xt.reactiveElementVersions ??= []).push("2.1.2");
const Xt = globalThis, ui = (i) => i, gt = Xt.trustedTypes, hi = gt ? gt.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ji = "$lit$", we = `lit$${Math.random().toFixed(9).slice(2)}$`, Ki = "?" + we, Zn = `<${Ki}>`, Ee = document, Xe = () => Ee.createComment(""), Qe = (i) => i === null || typeof i != "object" && typeof i != "function", Qt = Array.isArray, Jn = (i) => Qt(i) || typeof i?.[Symbol.iterator] == "function", zt = `[ 	
\f\r]`, Ze = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, pi = /-->/g, mi = />/g, Ae = RegExp(`>|${zt}(?:([^\\s"'>=/]+)(${zt}*=${zt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), fi = /'/g, gi = /"/g, Yi = /^(?:script|style|textarea|title)$/i, Xi = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = Xi(1), Et = Xi(2), ie = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), bi = /* @__PURE__ */ new WeakMap(), Ce = Ee.createTreeWalker(Ee, 129);
function Qi(i, e) {
  if (!Qt(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return hi !== void 0 ? hi.createHTML(e) : e;
}
const Kn = (i, e) => {
  const t = i.length - 1, n = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Ze;
  for (let r = 0; r < t; r++) {
    const h = i[r];
    let l, c, u = -1, d = 0;
    for (; d < h.length && (a.lastIndex = d, c = a.exec(h), c !== null); ) d = a.lastIndex, a === Ze ? c[1] === "!--" ? a = pi : c[1] !== void 0 ? a = mi : c[2] !== void 0 ? (Yi.test(c[2]) && (s = RegExp("</" + c[2], "g")), a = Ae) : c[3] !== void 0 && (a = Ae) : a === Ae ? c[0] === ">" ? (a = s ?? Ze, u = -1) : c[1] === void 0 ? u = -2 : (u = a.lastIndex - c[2].length, l = c[1], a = c[3] === void 0 ? Ae : c[3] === '"' ? gi : fi) : a === gi || a === fi ? a = Ae : a === pi || a === mi ? a = Ze : (a = Ae, s = void 0);
    const m = a === Ae && i[r + 1].startsWith("/>") ? " " : "";
    o += a === Ze ? h + Zn : u >= 0 ? (n.push(l), h.slice(0, u) + Ji + h.slice(u) + we + m) : h + we + (u === -2 ? r : m);
  }
  return [Qi(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class et {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let o = 0, a = 0;
    const r = e.length - 1, h = this.parts, [l, c] = Kn(e, t);
    if (this.el = et.createElement(l, n), Ce.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = Ce.nextNode()) !== null && h.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(Ji)) {
          const d = c[a++], m = s.getAttribute(u).split(we), v = /([.?@])?(.*)/.exec(d);
          h.push({ type: 1, index: o, name: v[2], strings: m, ctor: v[1] === "." ? Xn : v[1] === "?" ? Qn : v[1] === "@" ? es : kt }), s.removeAttribute(u);
        } else u.startsWith(we) && (h.push({ type: 6, index: o }), s.removeAttribute(u));
        if (Yi.test(s.tagName)) {
          const u = s.textContent.split(we), d = u.length - 1;
          if (d > 0) {
            s.textContent = gt ? gt.emptyScript : "";
            for (let m = 0; m < d; m++) s.append(u[m], Xe()), Ce.nextNode(), h.push({ type: 2, index: ++o });
            s.append(u[d], Xe());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Ki) h.push({ type: 2, index: o });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(we, u + 1)) !== -1; ) h.push({ type: 7, index: o }), u += we.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const n = Ee.createElement("template");
    return n.innerHTML = e, n;
  }
}
function Fe(i, e, t = i, n) {
  if (e === ie) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const o = Qe(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = Fe(i, s._$AS(i, e.values), s, n)), e;
}
class Yn {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? Ee).importNode(t, !0);
    Ce.currentNode = s;
    let o = Ce.nextNode(), a = 0, r = 0, h = n[0];
    for (; h !== void 0; ) {
      if (a === h.index) {
        let l;
        h.type === 2 ? l = new Be(o, o.nextSibling, this, e) : h.type === 1 ? l = new h.ctor(o, h.name, h.strings, this, e) : h.type === 6 && (l = new ts(o, this, e)), this._$AV.push(l), h = n[++r];
      }
      a !== h?.index && (o = Ce.nextNode(), a++);
    }
    return Ce.currentNode = Ee, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class Be {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, s) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = Fe(this, e, t), Qe(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== ie && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Jn(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && Qe(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Ee.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = et.createElement(Qi(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const o = new Yn(s, this), a = o.u(this.options);
      o.p(t), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = bi.get(e.strings);
    return t === void 0 && bi.set(e.strings, t = new et(e)), t;
  }
  k(e) {
    Qt(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const o of e) s === t.length ? t.push(n = new Be(this.O(Xe()), this.O(Xe()), this, this.options)) : n = t[s], n._$AI(o), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = ui(e).nextSibling;
      ui(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class kt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, s, o) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = o, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = f;
  }
  _$AI(e, t = this, n, s) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) e = Fe(this, e, t, 0), a = !Qe(e) || e !== this._$AH && e !== ie, a && (this._$AH = e);
    else {
      const r = e;
      let h, l;
      for (e = o[0], h = 0; h < o.length - 1; h++) l = Fe(this, r[n + h], t, h), l === ie && (l = this._$AH[h]), a ||= !Qe(l) || l !== this._$AH[h], l === f ? e = f : e !== f && (e += (l ?? "") + o[h + 1]), this._$AH[h] = l;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Xn extends kt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class Qn extends kt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class es extends kt {
  constructor(e, t, n, s, o) {
    super(e, t, n, s, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Fe(this, e, t, 0) ?? f) === ie) return;
    const n = this._$AH, s = e === f && n !== f || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, o = e !== f && (n === f || s);
    s && this.element.removeEventListener(this.name, this, n), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ts {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Fe(this, e);
  }
}
const is = { I: Be }, ns = Xt.litHtmlPolyfillSupport;
ns?.(et, Be), (Xt.litHtmlVersions ??= []).push("3.3.3");
const ss = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const o = t?.renderBefore ?? null;
    n._$litPart$ = s = new Be(e.insertBefore(Xe(), o), o, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const ei = globalThis;
let Le = class extends Re {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ss(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return ie;
  }
};
Le._$litElement$ = !0, Le.finalized = !0, ei.litElementHydrateSupport?.({ LitElement: Le });
const os = ei.litElementPolyfillSupport;
os?.({ LitElement: Le });
(ei.litElementVersions ??= []).push("4.2.2");
const $e = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, At = (i) => (...e) => ({ _$litDirective$: i, values: e });
let St = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, t, n) {
    this._$Ct = e, this._$AM = t, this._$Ci = n;
  }
  _$AS(e, t) {
    return this.update(e, t);
  }
  update(e, t) {
    return this.render(...t);
  }
};
const en = "important", as = " !" + en, te = At(class extends St {
  constructor(i) {
    if (super(i), i.type !== $e.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(i) {
    return Object.keys(i).reduce((e, t) => {
      const n = i[t];
      return n == null ? e : e + `${t = t.includes("-") ? t : t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${n};`;
    }, "");
  }
  update(i, [e]) {
    const { style: t } = i.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(e)), this.render(e);
    for (const n of this.ft) e[n] == null && (this.ft.delete(n), n.includes("-") ? t.removeProperty(n) : t[n] = null);
    for (const n in e) {
      const s = e[n];
      if (s != null) {
        this.ft.add(n);
        const o = typeof s == "string" && s.endsWith(as);
        n.includes("-") || o ? t.setProperty(n, o ? s.slice(0, -11) : s, o ? en : "") : t[n] = s;
      }
    }
    return ie;
  }
});
const { I: rs } = is, vi = (i) => i, ls = (i) => i.strings === void 0, yi = () => document.createComment(""), Je = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const o = n.insertBefore(yi(), s), a = n.insertBefore(yi(), s);
    t = new rs(o, a, i, i.options);
  } else {
    const o = t._$AB.nextSibling, a = t._$AM, r = a !== i;
    if (r) {
      let h;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (h = i._$AU) !== a._$AU && t._$AP(h);
    }
    if (o !== s || r) {
      let h = t._$AA;
      for (; h !== o; ) {
        const l = vi(h).nextSibling;
        vi(n).insertBefore(h, s), h = l;
      }
    }
  }
  return t;
}, Se = (i, e, t = i) => (i._$AI(e, t), i), cs = {}, ti = (i, e = cs) => i._$AH = e, ds = (i) => i._$AH, Tt = (i) => {
  i._$AR(), i._$AA.remove();
};
const tt = At(class extends St {
  constructor() {
    super(...arguments), this.key = f;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (ti(i), this.key = e), t;
  }
}), Ne = {
  salon: ["Lampadaire", "Lampe de table"],
  cuisine: ["Suspension", "Plan de travail"],
  repas: ["Suspension", "Applique"],
  chambre: ["Suspension", "Chevet gauche", "Chevet droit"],
  bureau: ["Suspension", "Lampe de bureau"],
  bains: ["Suspension", "Miroir"],
  wc: ["Plafonnier", "Applique"],
  buanderie: ["Suspension", "Applique"],
  garage: ["Suspension", "Établi"],
  entree: ["Suspension", "Applique"],
  couloir: ["Applique proche", "Applique du fond", "Lampadaire", "Lampe de table"],
  terrasse: ["Lanterne", "Guirlande", "Lampe intérieure"],
  "salon-rustique": ["Spot plafond", "Tableau", "Applique", "Guirlande", "Foyer (capteur passif)"]
};
function Pt(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function bt(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function us(i, e = []) {
  return Ne[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: bt(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: bt(i, n) }
  }] : []);
}
function vt(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function hs(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!L(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !vt(e.mask, !0) || e.layer !== void 0 && !vt(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function ps(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((a) => Math.round(a * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [a, r] = s, h = 1 - a - r, l = [3.2406 * a - 1.5372 * r - 0.4986 * h, -0.9689 * a + 1.8758 * r + 0.0415 * h, 0.0557 * a - 0.204 * r + 1.057 * h], c = Math.max(...l);
    if (c > 0) return `rgb(${l.map((u) => Math.round(255 * Math.max(0, u / c) ** (1 / 2.2))).join(",")})`;
  }
  const o = i.color_temp_kelvin;
  if (typeof o == "number" && Number.isFinite(o) && o > 0) {
    const a = Math.max(0, Math.min(1, (o - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + a * 119)},${Math.round(52 + a * 203)})`;
  }
  return e;
}
function rt(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const o = e.attributes, a = Array.isArray(o.supported_color_modes) ? o.supported_color_modes : [o.color_mode], r = a.some((u) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u)), h = o.brightness, l = r && typeof h == "number" && Number.isFinite(h) ? Math.max(0, Math.min(255, h)) / 255 : 1, c = a.some((u) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u));
  return { power: s * l, color: i.dynamic && c ? ps(o, t) : t };
}
function ms(i, e) {
  const t = new Set(i.map((h) => h.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (h) => {
    const l = N(n, h)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((c) => typeof c == "string") : [];
  }, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function r(h) {
    const l = o.get(h);
    if (l) return l;
    const c = [h], u = new Set(c), d = /* @__PURE__ */ new Set();
    for (; c.length; ) {
      const v = c.pop(), y = s(v);
      y.length || d.add(v);
      for (const w of y)
        u.has(w) || (u.add(w), c.push(w));
    }
    u.delete(h);
    const m = { seen: u, leaves: d };
    return o.set(h, m), m;
  }
  return i.map((h) => {
    const l = N(n, h.entity);
    if (l?.state !== "on" || !s(h.entity).length) return rt(h, l);
    const { seen: c, leaves: u } = r(h.entity), d = new Set(u);
    for (const v of c)
      if (t.has(v))
        for (const y of r(v).leaves) d.delete(y);
    for (const v of d)
      a.has(v) ? d.delete(v) : a.add(v);
    if (d.size === u.size) return rt(h, l);
    let m = rt(h);
    for (const v of d) {
      const y = rt(h, N(n, v));
      y.power > m.power && (m = y);
    }
    return m;
  });
}
function T(i, e, t, n, s, o = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${o}"/>`;
}
const Z = "#101426", oe = "url(#oak)", ae = "url(#cloth)", Dt = "url(#sky)", yt = (i) => T(i, 312, 10, 82, Z), $i = yt(352) + yt(676) + T(335, 299, 369, 17, oe), wi = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', _i = (i) => T(i, 253, 77, 60, ae, 14), Ie = (i) => yt(i + 5) + yt(i + 86) + T(i, 259, 100, 79, ae, 22), fs = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + T(128, 306, 74, 87, oe, 21), gs = T(385, 0, 3, 104, Z) + T(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Z}"/>`, Ot = Array.from({ length: 5 }, (i, e) => T(300 + e * 58, 130, 56, 160, ae)).join(""), lt = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Z}" stroke="#637189" stroke-width="8"/>`, bs = [0, 1, 2].map((i) => T(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, oe) + T(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Z)).join(""), Ye = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", T(302, 228, 400, 149, ae, 34) + _i(343) + _i(580) + T(282, 293, 445, 83, Z, 24) + T(329, 309, 351, 35, ae, 13) + T(449, 363, 83, 55, Z) + T(382, 355, 214, 15, oe, 8)],
  cuisine: ["Cuisine", Ot + T(276, 54, 347, 127, oe) + T(280, 181, 339, 4, "#ffcb81") + wi + T(245, 274, 482, 112, oe) + T(230, 268, 510, 13, "#bdb7b7") + T(325, 293, 126, 87, Z) + T(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Ie(305) + Ie(588) + $i + Ie(394) + T(485, 239, 42, 60, oe, 20) + T(496, 224, 19, 25, oe)],
  chambre: ["Chambre", T(264, 188, 358, 183, oe, 34) + T(280, 235, 152, 74, "#e1c4ab", 24) + T(447, 235, 151, 74, "#bcaeae", 24) + T(245, 286, 479, 109, ae, 27) + T(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", $i + T(511, 233, 19, 68, Z) + T(411, 147, 222, 130, Z, 9) + T(417, 153, 210, 115, Dt) + Ie(379) + T(368, 227, 122, 98, ae, 19)],
  bains: ["Salle de bains", Ot + wi + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${ae}"/>` + T(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Ot + T(349, 203, 117, 139, "#c2cad4", 14) + T(389, 311, 98, 79, ae, 10) + T(353, 283, 229, 77, "#a4adbf", 38) + T(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", T(288, 187, 403, 202, ae) + T(271, 171, 437, 22, oe) + lt(391, 300) + lt(586, 300) + T(299, 201, 380, 22, Z) + T(479, 111, 77, 60, ae, 14)],
  garage: ["Garage", T(232, 56, 493, 335, Z) + Array.from({ length: 6 }, (i, e) => T(240, 65 + e * 50, 478, 47, ae)).join("") + lt(357, 345) + lt(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + T(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", T(311, 48, 203, 342, oe) + T(470, 211, 31, 8, "#f4c985") + T(536, 306, 159, 82, Z) + T(523, 291, 184, 20, oe)],
  couloir: ["Couloir", bs + T(398, 125, 125, 195, Dt) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", T(0, 247, 800, 9, Z) + Array.from({ length: 10 }, (i, e) => T(20 + e * 80, 251, 5, 120, Z)).join("") + Ie(290) + Ie(579) + T(470, 304, 10, 95, Z) + T(409, 299, 134, 11, oe)]
}, xi = /* @__PURE__ */ new Map();
function Ht(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = xi.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (o, a) => T(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + T(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${T(0, 0, 800, 450, Dt)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : T(-117, -240, 635, 611, "url(#wall)") + T(532, 0, 10, 375, Z) + T(738, 0, 14, 375, Z)}
    ${T(0, 368, 800, 83, Z)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${fs}${Ye[i][1]}${gs}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return xi.set(i, s), s;
}
function tn(i, e = !1) {
  if (vt(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function vs(i) {
  if (i === void 0) return;
  if (!L(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Ye, i.scene) || i.url !== void 0) || i.url !== void 0 && !tn(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(Ne, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${Pt(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (hs(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function ys(i, e) {
  const t = i.cozy ? bt(i.cozy) : i.scene ? Ht(i.scene) : i.url;
  if (!t) return f;
  const n = i.x ?? 50, s = i.y ?? 50;
  return tt(t, p`<div class="scene" aria-hidden="true" style=${te({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${te({
    left: `${n}%`,
    top: `${s}%`,
    transformOrigin: `${n}% ${s}%`,
    transform: `translate(${-n}%,${-s}%) scale(${(i.zoom ?? 100) / 100})`,
    opacity: String((i.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(o) => {
    const a = o.currentTarget, r = a.parentElement;
    a.naturalHeight && r && (r.style.setProperty("--ratio", String(a.naturalWidth / a.naturalHeight)), r.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((o, a) => {
    const r = e[a], h = o.mask ?? o.layer, l = h ? `url("${h}")` : void 0;
    return p`<div class="emitter" data-kind=${o.layer ? "layer" : o.mask ? "mask" : "halo"}
          style=${te({
      left: `${o.x}%`,
      top: `${o.y}%`,
      width: `${o.extent}%`,
      height: `${o.extent}%`,
      transform: h ? `translate(-${o.anchor_x ?? 50}%,-${o.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: o.mask ? l : void 0,
      backgroundImage: o.layer ? l : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const $s = xe`
  .scene { position:absolute; inset:0; background:#090e1b; pointer-events:none; overflow:clip; container-type:size }
  .scene::after { content:""; position:absolute; inset:0; background:rgb(5 9 23 / var(--veil)) }
  .plane { position:absolute; isolation:isolate;
    width:max(100cqw,100cqh * var(--ratio,1.77778)); height:max(100cqh,100cqw / var(--ratio,1.77778)) }
  .plane img { display:block; width:100%; height:100% }
  .plane:not([data-ready]) { visibility:hidden }
  .emitter { position:absolute; transform:translate(-50%,-50%); mix-blend-mode:screen;
    mask-size:100% 100%; background-size:100% 100% }
  .emitter[data-kind=mask] { background-color:currentColor }
  .emitter[data-kind=halo] {
    background:radial-gradient(ellipse 4% 6%,#fff9,currentColor 32%,transparent),
      radial-gradient(ellipse 24% 32%,color-mix(in srgb,currentColor 65%,transparent),transparent),
      radial-gradient(ellipse 50% 40% at 50% 60%,color-mix(in srgb,currentColor 35%,transparent),transparent);
  }
  @media (prefers-reduced-motion:no-preference) {
    .emitter { transition:opacity .32s ease-out,color .32s ease-out }
  }
`, ws = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, _s = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function B(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function de(i) {
  return B(i) && i?.mode !== "console";
}
function nn(i, e) {
  if (!L(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(ws, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(_s, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Te = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, sn = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, on = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, ue = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, ve = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function je(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function Ue(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function xs(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, o, a] of [
    [e, sn, ue, "Éclairages"],
    [t, on, ve, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!L(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (n.readings !== void 0) {
        if (!L(n.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [r, h] of Object.entries(n.readings)) {
          if (!Object.hasOwn(o, r)) throw new Error(`Information inconnue : ${r}.`);
          nn(h, r);
        }
      }
    }
  if (L(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Ue("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Ue("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (L(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !Ue("climate", t.entity) || t.modes !== void 0 && (!L(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(Te, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const it = "noctis-room-card", ki = `custom:${it}`, Lt = "noctis-room-card-editor", re = [
  {
    key: "temperature",
    field: "show_temperature",
    label: "Température",
    compactLabel: "Temp.",
    domain: "sensor",
    classes: ["temperature"],
    preferred: "temperature_entity_id",
    icon: "mdi:thermometer"
  },
  {
    key: "humidity",
    field: "show_humidity",
    label: "Humidité",
    compactLabel: "Hum.",
    domain: "sensor",
    classes: ["humidity"],
    preferred: "humidity_entity_id",
    icon: "mdi:water-percent"
  },
  {
    key: "presence",
    field: "show_presence",
    label: "Présence",
    compactLabel: "Prés.",
    domain: "binary_sensor",
    classes: ["occupancy", "presence", "motion"],
    preferred: "occupancy_entity_id",
    icon: "mdi:account",
    inactiveIcon: "mdi:account-off",
    active: "Détectée",
    inactive: "Non détectée",
    compactActive: "Oui",
    compactInactive: "Non"
  },
  {
    key: "doors",
    field: "show_doors",
    label: "Portes",
    compactLabel: "Portes",
    domain: "binary_sensor",
    classes: ["door", "garage_door"],
    coverClasses: ["door", "garage"],
    icon: "mdi:door-open",
    inactiveIcon: "mdi:door-closed",
    active: "Ouverte(s)",
    inactive: "Fermées",
    compactActive: "Ouv.",
    compactInactive: "Ferm."
  },
  {
    key: "windows",
    field: "show_windows",
    label: "Fenêtres",
    compactLabel: "Fen.",
    domain: "binary_sensor",
    classes: ["window"],
    coverClasses: ["window"],
    icon: "mdi:window-open",
    inactiveIcon: "mdi:window-closed",
    active: "Ouverte(s)",
    inactive: "Fermées",
    compactActive: "Ouv.",
    compactInactive: "Ferm."
  }
], an = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, rn = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, ln = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, cn = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, nt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, ks = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, Pe = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: nt.garage
};
function ii(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const De = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, As = re.filter((i) => "coverClasses" in i);
function dn(i) {
  return As.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function jt(i) {
  return i === "doors" || i === "windows";
}
const Ai = Object.keys(De);
function Ut(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...Ai.slice(0, -2), "lighting", "climate"] : Ai;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function Me(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function He(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Ft = "auto", Ss = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function st(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function un(i) {
  if (!L(i) || i.type !== ki)
    throw new Error(`Type de carte attendu : ${ki}.`);
  if (Nn(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const s of ["name", "area", "area_icon", "ambient_device"])
    if (i[s] != null && typeof i[s] != "string")
      throw new Error(`Le champ ${s} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(an, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const s of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...re.map(({ field: o }) => o)])
    if (i[s] !== void 0 && typeof i[s] != "boolean")
      throw new Error(`Le champ ${s} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!L(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const s of re) {
      const o = i.metrics[s.key];
      if (o === void 0) continue;
      if (!L(o)) throw new Error(`Réglages invalides : ${s.label}.`);
      if (nn(o, s.label), o.opening_icon !== void 0 && (s.key !== "doors" && s.key !== "windows" || typeof o.opening_icon != "string" || !Object.hasOwn(nt, o.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${s.label}.`);
      if (o.opening_visibility !== void 0 && (!("coverClasses" in s) || typeof o.opening_visibility != "string" || !Object.hasOwn(ks, o.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${s.label}.`);
      if (o.active_only !== void 0 && (s.key !== "presence" || typeof o.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (o.show_trend !== void 0 && (s.key !== "temperature" || typeof o.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${s.label}.`);
      if (hn(s) && o.precision !== void 0 && (typeof o.precision != "number" || !Number.isInteger(o.precision) || o.precision < 0 || o.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = o.entities;
      if (a !== void 0 && (!Array.isArray(a) || s.domain === "sensor" && a.length > 1 || a.some((r) => typeof r != "string" || !Ss.test(r) || !st(s, r))))
        throw new Error(`Sélection d’entités invalide : ${s.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!L(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const s = /* @__PURE__ */ new Set();
      for (const o of e.items) {
        if (!L(o) || !ii(o.entity) || s.has(o.entity) || o.type !== void 0 && (typeof o.type != "string" || o.type !== "auto" && o.type !== "custom" && !Object.hasOwn(Pe, o.type)) || o.visibility !== void 0 && o.visibility !== "always" && o.visibility !== "open" || o.legacy_group !== void 0 && o.legacy_group !== "doors" && o.legacy_group !== "windows" || [o.icon, o.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        s.add(o.entity);
      }
    }
  }
  if (xs(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((s) => typeof s != "string" || !Object.hasOwn(De, s)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(rn, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(ln, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(cn, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (vs(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i };
  t.history?.style === "wave" && (t.history = { ...t.history, style: "fine" });
  const n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function hn(i) {
  return i.key === "temperature";
}
function Ms(i) {
  return re.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return pt(i, e) && B(t) && t?.opening_visibility !== "hidden";
  });
}
function Si(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function pt(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const Mi = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) n.set(i[s], s);
  return n;
}, _e = At(class extends St {
  constructor(i) {
    if (super(i), i.type !== $e.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const s = [], o = [];
    let a = 0;
    for (const r of i) s[a] = n ? n(r, a) : a, o[a] = t(r, a), a++;
    return { values: o, keys: s };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const s = ds(i), { values: o, keys: a } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = a, o;
    const r = this.ut ??= [], h = [];
    let l, c, u = 0, d = s.length - 1, m = 0, v = o.length - 1;
    for (; u <= d && m <= v; ) if (s[u] === null) u++;
    else if (s[d] === null) d--;
    else if (r[u] === a[m]) h[m] = Se(s[u], o[m]), u++, m++;
    else if (r[d] === a[v]) h[v] = Se(s[d], o[v]), d--, v--;
    else if (r[u] === a[v]) h[v] = Se(s[u], o[v]), Je(i, h[v + 1], s[u]), u++, v--;
    else if (r[d] === a[m]) h[m] = Se(s[d], o[m]), Je(i, s[u], s[d]), d--, m++;
    else if (l === void 0 && (l = Mi(a, m, v), c = Mi(r, u, d)), l.has(r[u])) if (l.has(r[d])) {
      const y = c.get(a[m]), w = y !== void 0 ? s[y] : null;
      if (w === null) {
        const k = Je(i, s[u]);
        Se(k, o[m]), h[m] = k;
      } else h[m] = Se(w, o[m]), Je(i, s[u], w), s[y] = null;
      m++;
    } else Tt(s[d]), d--;
    else Tt(s[u]), u++;
    for (; m <= v; ) {
      const y = Je(i, h[v + 1]);
      Se(y, o[m]), h[m++] = y;
    }
    for (; u <= d; ) {
      const y = s[u++];
      y !== null && Tt(y);
    }
    return this.ut = a, ti(i, h), ie;
  }
});
function Cs(i, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const zs = xe`
  :host {
    display: grid;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
    box-sizing: border-box;
    block-size: 100%;
    min-block-size: 0;
    min-inline-size: 0;
  }

  :host([hidden]) {
    display: none;
  }

  ha-card {
    position: relative;
    /* With no assigned height, reserve the intrinsic size independently of rendered content. */
    contain: size;
    contain-intrinsic-block-size: var(--noctis-intrinsic-height);
    box-sizing: border-box;
    min-block-size: 0;
    min-inline-size: 0;
    overflow: clip;
    background: var(--noctis-surface);
    color: var(--noctis-text);
    border: 0;
    border-radius: var(--noctis-radius);
    box-shadow: none;
    transition: none;
  }

  .viewport {
    position: absolute;
    inset: 0;
    /* A thick theme border belongs inside the clipped surface, outside the measured content. */
    border: var(--ha-card-border-width, 1px) solid var(--noctis-border);
    border-radius: var(--noctis-radius);
    overflow: clip;
  }
`, pn = xe`
  :host {
    --noctis-surface: var(--ha-card-background, var(--card-background-color, #161b23));
    --noctis-text: var(--primary-text-color, #f1f5f9);
    --noctis-muted: var(--secondary-text-color, #b9c5d3);
    --noctis-border: var(--ha-card-border-color, var(--divider-color, #394554));
    --noctis-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
    --noctis-input-surface: var(--secondary-background-color, #222b38);
    --noctis-focus: var(--primary-color, #9ecbff);
    color: var(--noctis-text);
  }
`;
function Es(i) {
  return i >= 225 && i < 410;
}
function ni(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const mn = 54;
function Ts(i, e, t, n = 56, s = 8) {
  const o = (h) => Math.max(2, Math.round((h + s) / (n + s))) * (n + s) - s, a = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: o(a ? (i - ni(i)) / e : i / e + (t === "overlay" ? 0 : mn)), side: a };
}
function Ci(i, e, t, n) {
  const { width: s, height: o } = i, a = s >= 148 && o >= 100 && (e === "side" || e === "auto" && o > s * 1.35), r = n && (e === "overlay" || !a && o < 114), h = a ? ni(s) : s, l = Math.max(0, Math.min(5, Math.floor((Math.min(h, o) - 44) / 2))), c = Math.max(0, h - 2 * l), u = 47, d = !a && !n, m = a ? Math.floor((o - 2 * l + 3) / u) : Math.max(1, Math.min(2, Math.floor((o * (n ? 0.4 : 1) - (d ? 0 : 2 * l) + 3) / u))), v = t.reduce((x, C) => x + (C.preferred ?? C.width) + 3, -3), y = !a && !n && m > 1 && Es(s) && t.length > 1 && v > c, w = /* @__PURE__ */ new Map(), k = () => {
    const x = [[]];
    let C = c;
    for (const { key: E } of t) {
      const q = w.get(E);
      if (q === void 0) continue;
      const I = x.at(-1);
      (C < q || a && I.length || y && I[0] === "title") && (x.push([]), C = c), x.at(-1).push(E), C -= q + 3;
    }
    return x;
  }, _ = [...t].sort((x, C) => x.priority - C.priority);
  for (const { key: x, minimum: C } of _)
    x !== "more" && C > c || (w.set(x, Math.min(C, c)), k().length > m && w.delete(x));
  const g = k().length;
  for (const { key: x, width: C, alternatives: E } of _) {
    const q = w.get(x);
    if (q !== void 0) {
      for (const I of E ?? [C])
        if (!(I > c)) {
          if (w.set(x, I), k().length <= g) break;
          w.set(x, q);
        }
    }
  }
  const A = _.find((x) => x.fallback);
  !w.size && A && c > 0 && w.set(A.key, c);
  const b = w.size ? k() : [], $ = b.length * u - 3, S = d ? Math.max(0, Math.min(l, Math.floor((o - $) / 2))) : l, M = b.length ? a ? h : Math.min(o, $ + S * 2) : 0;
  return { rows: b, widths: w, side: a, overlay: r, padding: l, blockPadding: S, size: M };
}
const Os = xe`
  .art { position:absolute; inset:0 }
  .band {
    position:absolute; inset:auto 0 0; display:grid; gap:3px; align-content:center;
    box-sizing:border-box; background:var(--noctis-surface); font-size:14px;
    line-height:1.2; font-variant-numeric:tabular-nums;
  }
  .band[data-immersive] { background:#10182a; box-shadow:inset 0 1px #ffffff18 }
  :host([noctis-light-theme]) .band:not([data-immersive]) {
    --noctis-room-lit:#895018;
    --noctis-room-idle:#566173;
  }
  .band[data-overlay] { background:rgb(8 15 31 / 94%) }
  .band[data-side] { inset:0 0 0 auto }
  .band:not([data-immersive]) { inset-block:0; margin-block:auto }
  .band-row { display:flex; align-items:center; justify-content:flex-end; gap:3px; min-width:0 }
  .band-identity, .band-indicators, .band .cell { box-sizing:border-box; min-width:0; overflow:clip }
  .band-identity { flex:1 0 auto }
  .band-indicators { display:flex; flex:none; gap:3px; align-items:center }
  .band .cell { flex:none }
  .band:not([data-immersive]) { background:transparent }
  .band button { height:min(44px,100cqh); gap:5px; background:transparent; user-select:none; touch-action:manipulation }
  @media (any-hover: hover) {
    :host(:not([noctis-touch])) .band button:not(:disabled):hover {
      background:color-mix(in srgb,currentColor 9%,transparent);
    }
  }
  .band .shortcut { border-radius:9px }
  .band .shortcut[data-selected] { padding-inline:2px; gap:4px; font-size:13px }
  .band .shortcut[data-selected] > ha-icon { --mdc-icon-size:19px; --ha-icon-display-size:19px }
  .band .shortcut[data-selected] .band-dual { flex:none }
  .band .shortcut[data-on] :is(ha-icon,ha-state-icon), .static-identity[data-on] > .area-icon {
    color:var(--lamp,var(--noctis-room-lit,#ffc26e));
  }
  .band .shortcut[data-light-state=off] :is(ha-icon,ha-state-icon) {
    color:var(--noctis-room-idle,color-mix(in srgb,#8a98ab 75%,var(--noctis-text)));
  }
  .shortcut :is(ha-icon,ha-state-icon) { flex:none }
  .shortcut span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
  .shortcut[data-hvac-mode] ha-icon {
    color:color-mix(in srgb,var(--hvac) 78%,var(--noctis-text));
  }
  .band .shortcut[data-setpoint-slot] {
    display:grid; grid-template-columns:18px minmax(0,1fr); justify-items:center; padding-inline:2px;
  }
  .band-dual { grid-column:1/-1; display:grid; gap:0; justify-items:start }
  .band-dual > span { display:flex; align-items:center; gap:5px; line-height:17px }
  .band-dual > span[data-tone=heat] ha-icon { color:#ec783a }
  .band-dual > span[data-tone=cool] ha-icon { color:#459ded }
  .band-dual ha-icon { --mdc-icon-size:15px; --ha-icon-display-size:15px }
  .light-shortcuts { display:grid; grid-template-columns:44px }
  .light-shortcuts:has(.brightness-shortcut) { grid-template-columns:44px 62px }
  .light-shortcuts > button { width:100% }
  .light-shortcuts > .brightness-shortcut { white-space:nowrap; overflow:hidden; padding-inline:4px; gap:4px }
  .light-shortcuts[data-room-identity] { position:relative; grid-template-columns:minmax(0,1fr) }
  .light-shortcuts[data-room-identity] > .shortcut { grid-area:1/1; justify-content:flex-start; padding-inline:8px }
  .light-shortcuts[data-room-identity] .identity {
    grid-area:1/1; position:relative; margin-inline:8px 4px;
    display:flex; flex-direction:column; justify-content:center; pointer-events:none; min-width:0;
    max-height:min(44px,100cqh); overflow:hidden;
  }
  .light-shortcuts[data-room-identity][data-identity-icon] .identity { margin-inline-start:37px }
  .light-shortcuts[data-room-identity][data-identity-icon] .identity[data-icon-pending] { margin-inline-start:8px }
  .light-shortcuts .identity > span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
  .band .brightness-shortcut { white-space:nowrap; padding-inline:4px; gap:4px }
  .band .climate-access { font-size:12px }
  .band .area-icon {
    --mdc-icon-size:24px; --ha-icon-display-size:24px;
    display:block; inline-size:24px; flex:none;
  }
  .static-identity { display:flex; align-items:center; min-height:min(44px,100cqh); padding-inline:8px; gap:4px }
  .static-identity > .area-icon { color:var(--noctis-muted) }
  .static-identity .identity { min-width:0 }
  .band .cell > button { display:flex; width:100% }
  .band[data-side] .identity { max-width:100%; text-align:center }
  .band h2 { font-size:var(--band-title); line-height:1.15; letter-spacing:-.025em }
  .heading-probe { display:grid; white-space:nowrap; position:relative }
  .heading-probe b { font-size:var(--band-title); font-weight:650; letter-spacing:-.025em }
  .heading-probe small { font-size:11px }
  .band .area { font-size:11px; line-height:13px }
  .band .metric-body, .measure-strip[data-band] .metric-body {
    padding:0; font-size:14px; gap:2px; font-variant-numeric:tabular-nums;
  }
  .band .metric-body ha-icon { color:inherit }
  .band .metric-body { min-width:0; justify-content:center }
  .band button.metric { gap:0; padding-inline:0; min-inline-size:44px }
  .band button[data-metric=show_temperature] { justify-content:flex-end; padding-inline-end:1px }
  .band button[data-metric=show_humidity] { justify-content:flex-start; padding-inline-start:1px }
  .band .shortcut[data-on] .area-icon, .band .static-identity[data-on] .area-icon {
    color:var(--lamp); filter:drop-shadow(0 0 1px #fff9) drop-shadow(0 1px 1px #000b);
  }
  .band [data-variant="icon"] .metric-body { justify-content:center }
  .band .metric-body :is(.label,.value) { overflow:hidden; text-overflow:ellipsis }
  .band[data-immersive] .icon { color:#bcd8f7 }
  .band .metric { background:none }
  .band [data-metric=show_temperature] .value,
  .measure-strip[data-band] [data-probe-metric=show_temperature] .value { font-size:16px }
  .band [data-metric=show_temperature] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_temperature][data-emphasis] .value { font-size:18.4px; font-weight:650 }
  .band [data-metric=show_humidity] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_humidity][data-emphasis] .value { font-size:15.12px }
  .band .metric-body .value.ambient-unavailable { font-size:12px }
  .metric[data-metric=show_humidity] :is(.icon,.value) { color:var(--noctis-humidity,#9abecd) }
  :host([noctis-light-theme]) .metric { --noctis-humidity:#365d6d }
  .band[data-immersive] .metric { --noctis-humidity:#9abecd }
  .metric[data-opening=closed] :is(ha-icon,[data-roof]) { color:var(--noctis-muted) }
  .metric[data-opening=open] :is(ha-icon,[data-roof]) {
    color:color-mix(in srgb,#e8586e 68%,var(--noctis-text));
  }
  .metric[data-opening=unknown] ha-icon { color:color-mix(in srgb,#d9a966 68%,var(--noctis-text)) }
  .metric[data-opening=unavailable] ha-icon { color:color-mix(in srgb,#9a8fd4 70%,var(--noctis-text)) }
  .trend { display:grid; place-items:center; flex:none; margin-inline-start:-1px; color:var(--noctis-muted) }
  .trend svg { display:block; inline-size:14px; block-size:14px }
  [data-emphasis] .trend svg { inline-size:16.8px; block-size:16.8px }
  .trend[data-trend=up] { color:color-mix(in srgb,#ee8241 72%,var(--noctis-text)) }
  .trend[data-trend=down] { color:color-mix(in srgb,#5394df 72%,var(--noctis-text)) }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .console-access { font-size:12px; min-inline-size:0; padding-inline:0; overflow:hidden }
  .room-summary { display:grid; margin-top:10px; gap:4px; overflow-wrap:anywhere }
  .room-summary button { width:100%; height:auto; min-height:44px; padding:6px 10px; justify-content:start; text-align:start }
  .room-summary button:disabled { background:none; opacity:1 }
`, Y = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function qs({ width: i, height: e }, t, n, s, o) {
  const { padding: a, gap: r, titleHeight: h, areaHeight: l, metricHeight: c } = Y, u = i - 2 * a, d = e - 2 * a, m = Math.max(0, Math.floor((d + r) / (c + r))), v = n === "vertical" || n === "manual", y = (k) => {
    const _ = (u - (k - 1) * r) / k, g = t.flatMap(({ widths: E }, q) => {
      const I = E.findIndex((P) => P <= _);
      return I < 0 ? [] : [{ index: q, variant: I }];
    }).slice(0, k * m), A = Math.min(k, Math.max(1, g.length)), b = Math.ceil(g.length / A);
    let $ = d - b * c - Math.max(0, b - 1) * r;
    const S = h + (g.length ? r : 0), M = s && u >= 28 && $ >= S;
    M && ($ -= S);
    const x = l + (M || g.length ? r : 0), C = o && u >= 28 && $ >= x;
    return {
      columns: A,
      visible: g,
      showTitle: M,
      showArea: C,
      degradation: g.reduce((E, { variant: q }) => E + q, 0)
    };
  };
  let w = y(1);
  for (let k = 2; k <= t.length; k++) {
    const _ = y(k), g = _.visible.length - w.visible.length, A = Number(_.showTitle) - Number(w.showTitle), b = (_.columns - w.columns) * (v ? -1 : 1), $ = w.degradation - _.degradation;
    (g || A || (n === "auto" ? $ || b : b || $) || Number(_.showArea) - Number(w.showArea)) > 0 && (w = _);
  }
  return w;
}
function ge(i, e = !1, t = "", n = !1) {
  const s = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/);
  return p`
    ${i.icon ? p`
      <span class="icon">
        ${e ? f : p`
          ${i.icon === "noctis:roof-open" || i.icon === "noctis:roof-closed" ? p`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${i.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${i.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : p`<ha-icon .icon=${i.icon}></ha-icon>`}
          ${i.statusIcon ? p`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : f}
        `}
      </span>
    ` : f}
    ${i.label ? p`<span class="label">${i.label}${i.value ? t : ""}</span>` : f}
    ${i.value ? p`<bdi class="value">${s ? p`${s[1]}<span class="measure-unit">${s[2]}</span>` : i.value}</bdi>` : f}
  `;
}
function $t(i, e, t, n = !1) {
  const s = t?.content ?? "text", o = t?.mode === "console" ? "full" : t?.mode ?? "auto", a = { icon: e.icon, statusIcon: e.statusIcon };
  if (!B(t)) return [];
  if (o === "symbol") return [{ kind: "icon", ...a }];
  if (o === "value")
    return qt(e, n);
  if (o === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const u = qt(e, n);
      return [...u.map((d) => ({ ...d, ...a })), ...u];
    }
    return [{ kind: "icon", ...a }];
  }
  const r = [], h = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && o !== "compact" && r.push({ ...h, ...a }), o === "full" && r.push(h), s === "both" && r.push({ ...l, ...a }), o === "auto" && r.push(h), r.push(l);
  const c = qt(e, n);
  return s === "both" && i.domain === "sensor" && r.push(...c.map((u) => ({ ...u, ...a }))), r.push(...c), s === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...a }), r;
}
function qt(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
function le(i) {
  if (!L(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const zi = /* @__PURE__ */ new WeakMap();
function ot(i, e) {
  const t = i?.entities;
  if (!t || !e || !N(i.areas, e)) return [];
  let n = zi.get(t);
  if (!n || n.devices !== i.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const o of Object.keys(t).sort()) {
      const a = t[o];
      if (!a || a.hidden || a.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(o)) continue;
      const r = a.area_id || N(i.devices, a.device_id)?.area_id;
      if (!r) continue;
      const h = s.get(r);
      h ? h.push(o) : s.set(r, [o]);
    }
    n = { devices: i.devices, ids: s }, zi.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function Bt(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of ot(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = N(i?.states, n), o = s?.attributes.device_class;
    typeof o == "string" && o ? t.set(n, o) : le(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function Is(i, e, t) {
  return st(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function fn(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && st(i, t));
}
function Mt(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!Is(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function wt(i, e, t) {
  const n = ot(i, e).filter((o) => o.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = N(i?.states, n[0]);
  return s && Mt(t, n[0], s) ? n : [];
}
function Wt(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && st(i, t) ? t : void 0;
}
function It(i, e, t) {
  const n = new Set(ot(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, o]) => {
    if (!o || !(typeof e != "string" ? st(e, s) : e === "opening" ? ii(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const a = o.attributes.friendly_name;
    return [{
      id: s,
      label: typeof a == "string" && a !== s ? `${a} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? gn(i, s, o) : Mt(e, s, o)
    }];
  }).sort((s, o) => Number(o.local) - Number(s.local) || s.label.localeCompare(o.label));
}
const Ei = /* @__PURE__ */ new WeakMap();
function gn(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (Ei.get(n) ?? /* @__PURE__ */ new Set());
  return t && Mt("opening", e, t) ? (s && n && (s.add(e), Ei.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || le(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function bn(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (dn(e).length) return [];
  const t = vn(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function vn(i, e) {
  return ot(i, e).filter((t) => ii(t) && gn(i, t, N(i?.states, t)));
}
function yn(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function Rs(i, e, t) {
  const n = le(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? yn(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function $n(i, e) {
  const t = le(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Ns(i, e) {
  const t = N(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? $n(e.entity, t) : void 0, o = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", a = t?.attributes.device_class, r = a === "window" ? Pe.window : a === "garage" || a === "garage_door" ? Pe.garage : Pe.door, h = e.type && e.type !== "auto" && e.type !== "custom" ? Pe[e.type] : r, l = o === "unknown" ? "mdi:help-circle-outline" : o === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? h[o] : o === "open" && e.open_icon?.trim() || e.icon?.trim() || r[o], c = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, u = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[o];
  return { status: o, icon: l, label: c, description: u };
}
function wn(i, e, t, n, s, o) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, h = t?.entities ?? Array.from(s).filter(([g, A]) => {
    if (A === void 0) return !1;
    const b = N(i?.states, g);
    return b && Mt(e, g, b);
  }).map(([g]) => g), l = Wt(e, n), c = t?.entities ?? (l ? [l] : h.length === 1 ? h : []), u = c.map((g) => N(i?.states, g)), d = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [g, A] of u.entries()) {
      const b = Rs(i, A, hn(e) ? t?.precision ?? 1 : void 0);
      if (b !== void 0)
        return o?.push(c[g]), r ? { value: b, compactValue: b, icon: d || e.icon, unavailable: !1 } : a;
    }
    return c.length && o?.push(c[0]), a;
  }
  const m = c.map((g, A) => $n(g, u[A]));
  o?.push(...c);
  const v = m.includes(!0), y = "coverClasses" in e, w = t?.opening_icon ? nt[t.opening_icon] : void 0, k = !t?.entities && !l && fn(e, s);
  if (!r || !v && (k || !m.length || m.includes(void 0))) {
    const g = y && !k && r && u.length > 0 && u.every(($) => $ && $.state !== "unavailable"), A = y ? {
      ...a,
      opening: g ? "unknown" : "unavailable",
      ...g ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, b = w?.closed ?? d;
    return b ? { ...A, icon: b, statusIcon: A.icon } : A;
  }
  const _ = v ? w?.open ?? e.icon : w?.closed ?? e.inactiveIcon;
  return {
    value: v ? e.active : e.inactive,
    compactValue: v ? e.compactActive : e.compactInactive,
    icon: w ? _ : d || _,
    statusIcon: !w && d ? _ : void 0,
    unavailable: !1,
    active: v,
    opening: y ? v ? "open" : "closed" : void 0
  };
}
const G = At(class extends St {
  constructor(i) {
    if (super(i), i.type !== $e.PROPERTY && i.type !== $e.ATTRIBUTE && i.type !== $e.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!ls(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === ie || e === f) return e;
    const t = i.element, n = i.name;
    if (i.type === $e.PROPERTY) {
      if (e === t[n]) return ie;
    } else if (i.type === $e.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return ie;
    } else if (i.type === $e.ATTRIBUTE && t.getAttribute(n) === e + "") return ie;
    return ti(i), e;
  }
});
function ze(i, e, t, n, s = n, o) {
  if (!B(t)) return;
  const a = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, h = {
    value: n,
    compactValue: s,
    icon: a || o || e.icon,
    statusIcon: a ? o : void 0,
    unavailable: n === "Indisponible"
  };
  h.unavailable && (h.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (a || e === ve.mode ? "both" : "text") }, [c] = $t(r, h, l), [u] = !t?.mode || t.mode === "auto" ? $t(r, h, { ...l, mode: "compact" }) : [c], d = e === ve.mode ? "mode" : e === ve.target_temperature ? "setpoint" : e === ve.current_temperature ? "equipment-temperature" : e === ue.power ? "power" : e === ue.brightness ? "brightness" : e === ue.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: d,
    inline: de(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: c,
    narrow: u,
    powerIcon: e === ue.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? o : void 0
  });
}
const Ps = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], si = ["hs", "xy", "rgb", "rgbw", "rgbww"], ct = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Ds = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function _n(i) {
  return N(Ds, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function X(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function xn(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function kn(i, e, t, n, s, o) {
  const a = X(n), r = X(s);
  if (a === void 0 || r === void 0 || r < a) return;
  const h = X(t);
  return { type: "number", key: i, label: e, value: h !== void 0 && h >= a && h <= r ? h : void 0, min: a, max: r, step: o };
}
function Vt(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function Ti(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function Hs(i, e) {
  const t = String(i.attributes.color_mode), n = Vt(e), s = Vt(i.attributes.rgb_color);
  if (i.state !== "on" || !si.includes(t) || !n || !s) return !1;
  const o = t === "hs" || t === "xy", a = (l) => o ? Math.max(...l) / 255 : 1, r = a(s), h = a(n);
  return r > 0 && h > 0 && s.every(
    (l, c) => Math.abs(l / r - n[c] / h) <= 2
  );
}
function Ls(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Te, i) ? Te[i] : i;
}
function oi(i, e, t) {
  const n = t.global_entity, s = wt(i, e, "light").filter((a) => a !== n), o = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((a) => a !== n && Ue("light", a)).map((a) => ({ id: a, global: !1 }));
  return Ue("light", n) && o.unshift({ id: n, global: !0 }), o;
}
function An(i) {
  const e = xn(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Ps.includes(t)),
      show_color: e.some((t) => si.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function Sn(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? xn(i.attributes.hvac_modes) : void 0, t = X(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(ct.targetTemperature),
    range: n(ct.targetRange),
    on: n(ct.turnOn),
    off: n(ct.turnOff)
  };
}
function js(i, e, t) {
  const n = e.attributes, s = An(e), o = e.state === "on", a = o ? "Allumé" : "Éteint", r = i.readings?.power;
  if (B(r) && (t.power = o ? "on" : "off"), t.compactIcon = r?.icon && de(r) ? r.icon : o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", o && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), ze(
    t,
    ue.power,
    r,
    a,
    a,
    o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const h = B(r) ? [o ? "off" : "on"] : ["on", "off"];
    for (const l of h)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (c) => c.state === l
      });
  }
  if (s?.show_brightness) {
    const h = X(n.brightness), l = h === void 0 ? void 0 : Math.max(1, Math.round(h * 100 / 255));
    e.state === "on" && l !== void 0 && (de(i.readings?.brightness) && (t.compactValue = `${l}%`), ze(t, ue.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
      key: "brightness",
      label: "Appliquer la luminosité",
      service: "turn_on",
      fields: [{
        type: "number",
        key: "brightness_pct",
        label: "Luminosité (%)",
        min: 1,
        max: 100,
        step: 1,
        value: B(i.readings?.brightness) ? l : void 0
      }],
      confirmed: (c, u) => c.state === "on" && typeof u.brightness_pct == "number" && Math.abs((X(c.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const h = si.includes(String(n.color_mode)) ? Vt(n.rgb_color) : void 0;
    e.state === "on" && h && ze(t, ue.color, i.readings?.color, Ti(h)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: h && B(i.readings?.color) ? Ti(h) : void 0
      }],
      confirmed: (l, c) => Hs(l, c.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const h = n.color_mode === "color_temp" ? X(n.color_temp_kelvin) : void 0, l = kn(
      "color_temp_kelvin",
      "Température de couleur (K)",
      B(i.readings?.color_temperature) ? h : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && h !== void 0 && ze(t, ue.color_temperature, i.readings?.color_temperature, `${h} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (c, u) => c.state === "on" && c.attributes.color_mode === "color_temp" && c.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function Us(i, e, t, n, s) {
  const o = n.attributes, a = je(e), r = Sn(n), h = r.modes ?? [], l = r.range && (!r.single || n.state === "heat_cool" || X(o.temperature) === void 0 && X(o.target_temp_low) !== void 0 && X(o.target_temp_high) !== void 0), c = r.single && n.state !== "heat_cool" && !l, u = typeof o.temperature_unit == "string" ? o.temperature_unit : i?.config?.unit_system?.temperature, d = (y) => {
    const w = X(o[y]);
    return w === void 0 ? "Indisponible" : yn(i, w, t, u);
  }, m = e.show_mode !== !1 && B(e.readings?.mode), v = e.show_target_temperature !== !1 && B(e.readings?.target_temperature);
  if (m || e.display || a.explicit) {
    const y = Ls(n.state), [w, k] = _n(n.state), _ = n.state !== "off" ? w : h.includes("heat_cool") || h.includes("cool") && h.includes("heat") ? "mdi:sun-snowflake" : h.includes("cool") ? "mdi:snowflake" : h.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: y, color: k }, s.compactIcon = e.readings?.mode?.icon || _, m && (s.mode = s.bandMode, ze(s, ve.mode, e.readings?.mode, y, y, _));
  }
  if (e.show_current_temperature !== !1 && ze(s, ve.current_temperature, e.readings?.current_temperature, d("current_temperature")), (v || a.band_targets) && (l || c)) {
    const y = a.explicit || e.display ? a.band_targets : de(e.readings?.target_temperature);
    y && n.state !== "off" && !l && X(o.temperature) !== void 0 && (s.compactValue = d("temperature").replace(/\s/g, "")), y && n.state !== "off" && l && X(o.target_temp_low) !== void 0 && X(o.target_temp_high) !== void 0 && (s.compactRange = [d("target_temp_low").replace(/\s/g, ""), d("target_temp_high").replace(/\s/g, "")]), v && ze(s, ve.target_temperature, e.readings?.target_temperature, l ? `${d("target_temp_low")} – ${d("target_temp_high")}` : d("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || n.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (y) => y.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || h.includes("off"))) {
    const y = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: y ? "turn_off" : "set_hvac_mode",
      data: y ? void 0 : { hvac_mode: "off" },
      pressed: m ? n.state === "off" : void 0,
      confirmed: (w) => w.state === "off"
    });
  }
  for (const [y, w] of Object.entries(Te))
    !h.includes(y) || e.modes?.[y] === !1 || s.commands.push({
      key: `mode_${y}`,
      label: w,
      service: "set_hvac_mode",
      data: { hvac_mode: y },
      pressed: m ? n.state === y : void 0,
      confirmed: (k) => k.state === y
    });
  if (e.show_setpoint !== !1 && (l || c)) {
    const y = X(o.target_temp_step), k = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: _, label: g }) => kn(
      _,
      u ? `${g} (${u})` : g,
      v ? o[_] : void 0,
      o.min_temp,
      o.max_temp,
      y !== void 0 && y > 0 ? y : "any"
    ));
    k.every((_) => _ !== void 0) && s.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: k.map((_) => ({ ..._, unit: u })),
      mode: n.state,
      confirmed: (_, g) => _.state === n.state && k.every(({ key: A }) => Math.abs((X(_.attributes[A]) ?? 1 / 0) - Number(g[A])) < 1e-6)
    });
  }
}
function Gt(i, e, t = !1) {
  const n = [], s = (l, c, u = !1) => {
    const d = N(i?.states, c), m = i?.connected !== !1 && le(d) !== void 0 && (l !== "light" || d?.state === "on" || d?.state === "off"), v = d?.attributes.friendly_name, y = typeof v == "string" && v.trim() ? v : c, w = {
      id: c,
      domain: l,
      label: u ? `Éclairage global : ${y}` : y,
      available: m,
      readings: [],
      commands: []
    };
    m && d && (l === "light" && o && js(o, d, w), l === "climate" && a && Us(i, a, e.metrics?.temperature?.precision ?? 1, d, w), (l === "light" ? o : a)?.enabled === !1 && (w.commands = [])), (!m || w.readings.length || w.commands.length || t && (u || l === "climate")) && n.push(w);
  }, { lighting: o, climate: a } = e;
  if (o && (o.enabled !== !1 || o.information) && Object.keys(ue).some((l) => o[`show_${l}`] !== !1 || B(o.readings?.[l])))
    for (const { id: l, global: c } of oi(i, e.area, o)) s("light", l, c);
  const r = a?.auto_entity ? wt(i, e.area, "climate") : [], h = a?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (a && (a.enabled !== !1 || a.information) && Ue("climate", h)) {
    const l = [
      a.show_mode !== !1 && B(a.readings?.mode),
      a.show_current_temperature !== !1 && B(a.readings?.current_temperature),
      a.show_target_temperature !== !1 && B(a.readings?.target_temperature),
      a.show_setpoint,
      a.show_turn_on,
      a.show_turn_off
    ];
    (je(a).explicit || l.some((c) => c !== !1) || Object.keys(Te).some((c) => a.modes?.[c] !== !1)) && s("climate", h);
  }
  return n;
}
function Mn(i, e, t) {
  const n = { ...i.data };
  for (const s of i.fields ?? []) {
    const o = e.get(s.key);
    if (!o?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(o) || o === "#000000") return;
      n[s.key] = [1, 3, 5].map((a) => Number.parseInt(o.slice(a, a + 2), 16));
    } else {
      const a = Number(o), r = s.step === "any" ? 0 : (a - s.min) / s.step, h = s.key === t && a === s.value;
      if (!Number.isFinite(a) || a < s.min || a > s.max || !h && Math.abs(r - Math.round(r)) > 1e-6) return;
      n[s.key] = a;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function Oi(i, e) {
  if (i.key !== "temperature" && i.key !== "range" || i.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const s of i.fields ?? []) {
    if (s.type !== "number" || s.value === void 0) return;
    let o = s.value;
    if (s.key === e.field) {
      if (o !== e.displayed) return;
      if (s.step === "any") o += e.direction * 0.5;
      else {
        const a = (o - s.min) / s.step, r = Math.round(a), h = Math.abs(a - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(a) : Math.floor(a);
        o = s.min + h * s.step;
      }
      o = Number(o.toFixed(8));
    } else n = s.key;
    t.set(s.key, String(o));
  }
  if (t.has(e.field)) return Mn(i, t, n);
}
const Fs = 12e3, Bs = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function Rt(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && N(
    N(i.services, e),
    t
  ));
}
class Ws {
  constructor(e) {
    this.host = e, e.addController(this);
  }
  host;
  pending = /* @__PURE__ */ new Map();
  messages = /* @__PURE__ */ new Map();
  selected;
  hadDialogFocus = !1;
  trigger;
  // Value is true only after a pointer gesture has actually edited the range.
  gestures = /* @__PURE__ */ new Map();
  hostDisconnected() {
    this.gestures.clear(), this.selected = void 0, this.trigger = void 0, this.messages.clear();
    for (const [e, t] of this.pending)
      t.uncertain ? this.report(e, `${t.uncertain} Réponse du service en attente.`) : this.invalidate(e, t, "Carte déconnectée. Résultat non confirmé.");
  }
  hostUpdate() {
    this.hadDialogFocus = !!this.host.shadowRoot?.activeElement?.closest("dialog[open]");
  }
  hostUpdated() {
    const e = this.host.shadowRoot;
    this.hadDialogFocus && !e?.activeElement?.closest("dialog[open]") && e?.querySelector("dialog[open] h3")?.focus({ preventScroll: !0 });
  }
  updateStates(e) {
    for (const [t, n] of this.pending) {
      if (n.uncertain) continue;
      if (!e || e.connected === !1) {
        this.invalidate(t, n, "Connexion perdue. Résultat non confirmé.");
        continue;
      }
      const s = N(e.states, t);
      !s || le(s) === void 0 || (n.command.mode !== void 0 && s.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(s, n.data) && this.finish(t, n, "État confirmé."));
    }
  }
  invalidate(e, t, n) {
    if (!(this.pending.get(e) !== t || t.uncertain)) {
      if (t.acknowledged) {
        this.finish(e, t, n);
        return;
      }
      clearTimeout(t.timer), t.uncertain = n, this.report(e, `${n} Réponse du service en attente.`);
    }
  }
  finish(e, t, n) {
    this.pending.get(e) === t && (clearTimeout(t.timer), this.pending.delete(e), this.messages.set(e, n), this.host.requestUpdate());
  }
  report(e, t) {
    this.messages.set(e, t), this.host.requestUpdate();
  }
  async activate(e, t, n, s, o, a, r) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || a || !s || this.pending.has(t)) return;
    const h = o(), l = Gt(h, s).find((w) => w.id === t), c = l?.commands.find((w) => w.key === n);
    if (!l || !c || c.pressed || !h?.callService || !Rt(h, l.domain, c.service)) return;
    const u = e.currentTarget.closest(".command");
    if (c.mode !== void 0 && !r && u?.getAttribute("data-mode") !== c.mode) return;
    const d = u?.querySelectorAll("input") ?? [], m = r ? Oi(c, r) : Mn(c, new Map(Array.from(d, ({ name: w, value: k }) => [w, k])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const v = N(h.states, t);
    if (v && c.confirmed(v, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const y = {
      command: c,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, y, "État non confirmé dans le délai prévu."), Fs)
    };
    this.pending.set(t, y), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await h.callService(l.domain, c.service, m, { entity_id: t }, !1), this.pending.get(t) !== y) return;
      y.acknowledged = !0, y.uncertain ? this.finish(t, y, y.uncertain) : this.updateStates(o());
    } catch (w) {
      const k = L(w) && ["unauthorized", "forbidden", "permission_denied"].includes(String(w.code));
      this.finish(t, y, k ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  details(e, t) {
    this.host.shadowRoot?.querySelector("dialog[open]") || (this.trigger = t instanceof HTMLElement ? t : void 0, this.selected = e, this.host.requestUpdate(), this.host.updateComplete.then(() => {
      this.host.isConnected && this.host.shadowRoot?.querySelector("dialog")?.showModal();
    }));
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, n, s, o) {
    const { id: a, label: r } = e, h = this.pending.has(a), l = (d) => s(d, a, t.key), c = `${t.label} — ${r}`;
    if (!t.fields) {
      const d = e.domain === "climate" && t.key !== "on" ? _n(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${c} title=${c}
        style=${d ? `--mode-accent:${d[1]}` : f}
        aria-pressed=${t.pressed === void 0 ? f : String(t.pressed)}
        aria-disabled=${h || t.pressed ? "true" : f}
        ?disabled=${n} @click=${l}>
        <ha-icon aria-hidden="true" .icon=${d?.[0] ?? `mdi:${Bs[t.key] ?? "tune"}`}></ha-icon>
        ${o ? t.label : f}
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return p`<div class="command swatches">
      ${o ? p`<strong>Couleur</strong>` : f}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${G(u.value ?? "#000000")}
          ?disabled=${n || h} @change=${l}>
      </label>
      ${o ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([d, m]) => p`<button type="button" aria-label=${m} title=${m}
          style=${`background:${d}`} ?disabled=${n || h} @click=${(v) => {
      const y = v.currentTarget.closest(".command").querySelector("input");
      y.value = d, l(v);
    }}></button>`) : f}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const d = `${a}:${t.key}:${o}`, m = this.gestures.has(d), v = () => {
        const k = this.gestures.get(d);
        this.gestures.delete(d), k === !1 && this.host.requestUpdate(), k === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, y = t.key === "brightness" ? " %" : " K", w = u.value === void 0 ? "À régler" : `${u.value}${y}`;
      return p`<label class="command slider">
        ${o ? p`<strong>${u.label}</strong><span class="slider-value"
          .textContent=${m ? ie : G(w)}></span>` : f}
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${m ? ie : G(String(u.value ?? u.min - 1))}
          aria-valuetext=${m ? ie : u.value === void 0 ? G("À régler") : f}
          @pointerdown=${(k) => {
        k.isTrusted && k.isPrimary && k.button === 0 && this.gestures.set(d, !1);
      }}
          @pointerup=${v} @lostpointercapture=${v}
          @pointercancel=${() => {
        v(), this.host.requestUpdate();
      }}
          @blur=${v}
          @input=${(k) => {
        this.gestures.has(d) && this.gestures.set(d, !0);
        const _ = k.currentTarget;
        _.valueAsNumber < u.min && (_.valueAsNumber = u.min), _.removeAttribute("aria-valuetext");
        const g = _.closest("label")?.querySelector(".slider-value");
        g && (g.textContent = `${_.value}${y}`);
      }}
          @keydown=${(k) => {
        k.repeat && k.preventDefault();
      }}
          ?disabled=${n || h} @change=${(k) => {
        v(), l(k);
      }}>
      </label>`;
    }
    return t.fields.every((d) => d.type === "number" && d.value !== void 0) ? p`<div class="setpoints">${_e(t.fields, (d) => `${t.mode}:${d.key}`, (d) => {
      if (d.type !== "number" || d.value === void 0) return f;
      const m = d.value, v = d.key === "target_temp_low" ? "heat" : d.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", y = (w) => {
        const k = { field: d.key, mode: t.mode, displayed: m, direction: w }, _ = `${w > 0 ? "Augmenter" : "Diminuer"} la ${d.label.toLowerCase()} — ${r}`, g = h || !Oi(t, k);
        return p`<button type="button" aria-label=${_} title=${_} aria-disabled=${String(n || g)}
            @click=${(A) => {
          !n && !g && s(A, a, t.key, k);
        }}>
            ${w > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${v}>
          ${o ? p`<strong>${d.label}</strong>` : f}
          <div class="stepper">${y(-1)}<b title=${d.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(m)}${o && d.unit ? ` ${d.unit}` : "°"}
          </b>${y(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? f}>
      ${t.fields.map((d) => d.type === "number" ? p`
        <label>${o ? d.label : f}
          <input type="number" aria-label=${d.label} name=${d.key} .value=${String(d.value ?? "")}
            min=${d.min} max=${d.max} step=${d.step} ?disabled=${n || h}
            @keydown=${(m) => {
      m.key === "Enter" && l(m);
    }}>
        </label>` : f)}
      <button type="button" title=${c} aria-label=${c}
        ?disabled=${n || h} @click=${l}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, o, a, r, h, l, c = !0) {
    const u = Math.max(1, Math.floor((s + 4) / 328)), d = Math.max(1, Math.floor((o + 1) / 42)), m = u * d, v = e.slice(0, m);
    m > 1 && e.length > m && e.at(-1)?.domain === "climate" && (v[m - 1] = e[e.length - 1]);
    const y = (s + 4) / Math.max(1, Math.min(u, v.length)) - 4, w = e.find(({ id: b }) => b === this.selected) ?? e[0], k = this.selected === "room" ? void 0 : w, _ = (b, $) => {
      const { id: S, label: M, commands: x } = b, C = t ? "" : this.messages.get(S), E = M.startsWith("Éclairage global : ") ? "Éclairage" : M === a ? b.domain === "light" ? "Lumière" : "Climat" : M;
      let q = y - 130;
      const I = $ ? x : [...x].sort((P, W) => +(W.key === "temperature") - +(P.key === "temperature")).filter(({ key: P }) => {
        if (P === "range" || P === "color_temperature") return !1;
        const W = P === "brightness" ? 90 : P === "temperature" ? 128 : 36;
        return q < W ? !1 : (q -= W, !0);
      });
      return p`<section class="equipment-item" aria-label=${M}
        style=${b.mode ? `--hvac:${b.mode.color}` : f}>
        ${$ ? f : p`<div class="caption">
          ${c ? p`<strong title=${M}>${E}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${M}`} ?disabled=${t}
              @click=${(P) => this.details(S, P.currentTarget)}>${E}</button>`}
          ${b.available ? b.readings.filter((P) => P.inline).slice(0, 1).map(({ narrow: P, description: W, powerIcon: Q }) => p`
               <span ?data-power=${!!Q} ?data-hvac-reading=${!!b.mode}
                 title=${W} aria-label=${W}>${Q ? p`
                <ha-icon aria-hidden="true" .icon=${Q} ?data-lit=${Q === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${W}</span>` : ge(P)}</span>`) : "Indisponible"}
        </div>`}
        ${$ ? this.sheet(b, I, n, t, r, l) : _e(I, ({ key: P, mode: W }) => `${P}:${W}`, (P) => this.command(
        b,
        P,
        t || !Rt(n, b.domain, P.service),
        r,
        !1
      ))}
        <span role="status" class=${$ ? "" : "sr-only"}>${C ?? ""}</span>
        ${$ || !c || !b.available && e.length <= m ? f : g(b)}
      </section>`;
    }, g = (b) => p`
      <button type="button" class=${c ? "more" : "caption-link"} aria-label=${`Détails — ${b.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(b.id) ?? "Détails"}
         @click=${($) => this.details(b.id, $.currentTarget)}>${c ? e.length > m && b === v.at(-1) && y >= 134 ? p`<b>+${e.length - m}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, A = y < 134 || o < 38;
    return p`
      ${h ? f : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${A ? 1 : Math.min(u, v.length)}`}>
        ${A ? g(w) : _e(v, ({ id: b }) => b, (b) => _(b, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${n?.themes?.darkMode === !1} @close=${(b) => {
      if (b.currentTarget.open) return;
      this.selected = void 0;
      const $ = this.trigger;
      this.trigger = void 0;
      const S = this.host.shadowRoot, M = this.host.ownerDocument.activeElement;
      if ($ && S && (!$.isConnected || !S.activeElement && (M === this.host || M === this.host.ownerDocument.body))) {
        const x = $.dataset.bandFocus, C = x?.endsWith(":brightness") ? x.slice(0, -11) : x;
        ($.isConnected && !$.matches(":disabled") ? $ : (C ? S.querySelector(`[data-band-focus="${CSS.escape(C)}"]:enabled`) : null) ?? S.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${k?.domain === "climate" ? "Chauffage et climatisation" : k?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(b) => b.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !k ? p`<select aria-label="Équipement" .value=${G(k?.id ?? "room")} @change=${(b) => {
      this.selected = b.target.value, this.host.requestUpdate();
    }}>
              ${h ? p`<option value="room">Informations de la pièce</option>` : f}
              ${e.map(({ id: b, label: $ }) => p`<option value=${b} ?selected=${k?.id === b}>${$}</option>`)}
            </select>` : k ? p`<p class="sheet-device">${k.label}</p>` : f}
          ${k ? _e([k], ({ id: b }) => b, (b) => _(b, !0)) : f}
          ${h && k ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${h}</details>` : h}
        ` : f}
      </dialog>
    `;
  }
  sheet(e, t, n, s, o, a) {
    const r = e.domain === "climate", h = (v) => _e(v, (y) => `${y.key}:${y.mode}`, (y) => this.command(e, y, s || !Rt(n, e.domain, y.service), o, !0)), l = ({ description: v, normal: y, kind: w, automatic: k }) => p`
      <div class="equipment-reading" title=${w === "equipment-temperature" ? `Température interne (PAC) : ${y.value ?? ""}` : v}>
        ${w === "equipment-temperature" && k ? p`<span>Température interne (PAC) <b>${y.value}</b></span>` : p`<span>${ge(y, !1, " :")}</span>`}
      </div>`, c = e.readings.find(({ kind: v }) => v === "mode"), u = e.readings.find(({ kind: v }) => v === "power"), d = e.readings.filter(({ kind: v, automatic: y, normal: w }) => r ? v === "equipment-temperature" || v === "setpoint" && (!t.some((k) => k.key === "temperature" || k.key === "range") || !y && (w.icon || w.label)) : v !== "power" && v !== "brightness" && !(y && v === "color-temperature" && t.some((k) => k.key === "color_temperature"))), m = e.readings.find(({ kind: v, automatic: y }) => v === "brightness" && (!y || !t.some((w) => w.key === "brightness")));
    return p`
      ${r && (a?.temperature || a?.humidity) ? p`<div class="sheet-ambient">
        ${a.temperature ? p`<span>Température ambiante</span><strong>${a.temperature}</strong>` : f}
        ${a.humidity ? p`<small>Humidité · ${a.humidity}</small>` : f}
      </div>` : f}
      ${e.available ? f : p`<p>Indisponible</p>`}
      ${c && e.mode ? c.automatic ? p`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : l(c) : f}
      ${u && e.power ? u.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : f} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : l(u) : f}
      ${m ? l(m) : f}
      ${t.some((v) => !v.fields) ? p`<div class=${r ? "mode-grid" : "light-actions"}>
        ${h(t.filter((v) => !v.fields))}
      </div>` : f}
      ${h(t.filter((v) => v.fields))}
      ${d.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${d.map(l)}</details>` : f}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : f}
    `;
  }
}
const Vs = xe`
  .equipment {
    display:grid;
    grid-template-columns:repeat(var(--tracks),minmax(0,1fr));
    grid-auto-rows:minmax(0,1fr);
    gap:2px 4px;
    font-size:12px;
    min-width:0;
  }
  .equipment-item {
    position:relative; display:flex; align-items:center; gap:4px;
    min-width:0; border-radius:14px; padding-inline:9px 4px;
    background:var(--noctis-panel,color-mix(in srgb,currentColor 6%,transparent));
  }
  .caption { flex:1 1 80px; min-width:0; line-height:16px }
  .caption > * {
    display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
  }
  .caption-link { width:auto; min-width:32px; max-width:100%; padding-inline:4px; background:transparent }
  .caption > span { display:flex; gap:3px; align-items:center; font-size:11px }
  .caption > span > * { overflow:hidden; text-overflow:ellipsis }
  button, .palette, select, input {
    box-sizing:border-box; min-width:0; color:inherit; font:inherit; margin:0;
    background:var(--noctis-input-surface); border:0; border-radius:11px; accent-color:var(--noctis-focus);
  }
  button, .palette {
    display:inline-flex; align-items:center; justify-content:center;
    cursor:pointer; padding:0; width:32px; height:32px; flex:none;
  }
  .more { background:transparent }
  .equipment > .more { width:100%; height:100%; overflow:clip; background:var(--noctis-panel,var(--noctis-input-surface)) }
  .equipment > .more ha-icon { --mdc-icon-size:min(18px,75cqmin); --ha-icon-display-size:min(18px,75cqmin) }
  button[aria-pressed=true] { box-shadow:inset 0 0 0 1px var(--noctis-focus) }
  @media (any-hover: hover) {
    :host(:not([noctis-touch])) button:hover { box-shadow:inset 0 0 0 1px var(--noctis-focus) }
  }
  button[aria-pressed=true] { background:color-mix(in srgb,var(--noctis-focus) 24%,var(--noctis-input-surface)) }
  .caption ha-icon { --mdc-icon-size:15px; --ha-icon-display-size:15px }
  .caption:has([data-power]) { display:flex; align-items:center; gap:5px }
  .caption > [data-power] { flex:none; order:-1 }
  .caption [data-lit], .viewport:has(.scene) button[aria-pressed=true] { color:var(--noctis-focus) }
  [data-hvac-reading] .icon { color:color-mix(in srgb,var(--hvac) 78%,var(--noctis-text)) }
  .equipment .action, .equipment .stepper button { border-radius:50% }
  .action { color:var(--noctis-text) }
  .palette { position:relative; background:linear-gradient(130deg,#89497d,#365b8c,#237568); color:white }
  .palette input { position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:pointer }
  .slider { flex:2 1 100px; min-width:0; display:grid; align-items:center }
  .slider input { width:100%; height:32px; cursor:pointer; background:transparent }
  .slider input::-webkit-slider-runnable-track { height:6px; border-radius:6px; background:linear-gradient(90deg,#ffb468,#abb5c7) }
  .slider input::-webkit-slider-thumb { margin-top:-5px }
  .target, .swatches { display:flex; gap:4px; align-items:end; flex-wrap:wrap }
  .stepper { display:flex; align-items:center; gap:4px }
  .stepper button { font-size:18px }
  .stepper b { text-align:center; width:48px; overflow:hidden; text-overflow:ellipsis }
  .target label { display:grid; gap:4px }
  .target input { width:68px; height:32px; text-align:center }
  :disabled { opacity:.62; cursor:default }
  :focus-visible, .palette:focus-within { outline:2px solid var(--noctis-focus); outline-offset:-2px }
  :host([noctis-touch]) :is(:focus,.palette:focus-within) { outline:none }
  :host([noctis-touch]) button[aria-pressed] { box-shadow:none }
  dialog {
    --noctis-surface:#141a26; --noctis-text:#f9f4ed; --noctis-muted:#c4cbd7;
    --noctis-input-surface:#252e3d; --noctis-border:#526076; --noctis-focus:#ffc685;
    color-scheme:dark; width:min(520px,calc(100vw - 20px)); max-height:calc(100dvh - 20px);
    box-sizing:border-box; padding:clamp(12px,3vw,20px); border:1px solid var(--noctis-border);
    color:var(--noctis-text); background:var(--noctis-surface); border-radius:22px;
    font:500 15px/1.35 system-ui,sans-serif; font-variant-numeric:tabular-nums;
    overflow:auto; overscroll-behavior:contain;
  }
  dialog[data-light-theme] {
    color-scheme:light; --noctis-surface:#f9f6f1; --noctis-text:#252734; --noctis-muted:#515a69;
    --noctis-input-surface:#e9e9ee; --noctis-border:#788292; --noctis-focus:#844408;
  }
  dialog::backdrop { background:#050918a8 }
  dialog header { display:flex; gap:10px; align-items:center; justify-content:space-between; margin-block-end:8px }
  dialog h3 { margin:0; font-size:clamp(18px,4vw,25px); line-height:1.15 }
  dialog header button { font-size:24px }
  dialog select { width:100%; min-height:44px; margin-block-end:10px; padding:7px 12px; font-weight:650 }
  .sheet-device { margin:0 0 10px; color:var(--noctis-muted); font-weight:650 }
  dialog .equipment-item { display:grid; padding:0; gap:9px; background:none }
  dialog .equipment-item > p, dialog [role=status] { margin:0 }
  dialog [role=status]:empty { display:none }
  dialog button, dialog .palette { min-width:44px; min-height:44px }
  dialog .action { width:100%; padding:6px; gap:5px; height:auto; text-align:center }
  .mode-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); grid-auto-rows:minmax(56px,1fr); gap:6px }
  .mode-grid .action { flex-direction:column; font-size:13px; overflow-wrap:anywhere; gap:2px }
  .mode-grid ha-icon { flex:none; color:color-mix(in srgb,var(--mode-accent,var(--noctis-focus)) 78%,var(--noctis-text)) }
  dialog .mode-grid [aria-pressed=true] {
    color:var(--noctis-text); background:color-mix(in srgb,var(--mode-accent) 24%,var(--noctis-input-surface));
    box-shadow:inset 0 0 0 2px var(--mode-accent);
  }
  .sheet-ambient { display:grid; grid-template-columns:1fr auto; align-items:center; gap:3px 10px;
    background:var(--noctis-input-surface); border-radius:14px; padding:8px 12px }
  .sheet-ambient > strong { font-size:clamp(24px,6vw,34px); line-height:1.05 }
  .sheet-ambient > small { grid-column:1/-1; color:var(--noctis-muted); font-size:13px }
  .sheet-state { display:flex; align-items:center; flex-wrap:wrap; gap:6px }
  .sheet-state span { color:var(--noctis-muted) }
  .light-actions { display:grid; grid-template-columns:repeat(auto-fit,minmax(110px,1fr)); gap:6px }
  dialog .slider { grid-template-columns:minmax(0,1fr) auto; gap:0 6px }
  dialog .slider input { grid-column:1/-1; height:44px }
  dialog .slider-value { color:var(--noctis-text); font-weight:750 }
  dialog .swatches strong { width:100% }
  dialog .swatches button { border:1px solid var(--noctis-border) }
  dialog .setpoints { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr)); gap:8px }
  dialog .setpoint { background:var(--noctis-input-surface); border-radius:13px; padding:7px }
  dialog .setpoint[data-tone=heat] { --setpoint-accent:#ec783a }
  dialog .setpoint[data-tone=cool] { --setpoint-accent:#459ded }
  dialog .setpoint > strong { display:block; font-size:13px; margin:0 0 4px; padding-inline:3px }
  dialog .stepper { display:grid; grid-template-columns:44px minmax(0,1fr) 44px }
  dialog .stepper > b { width:auto; font-size:16px; overflow-wrap:anywhere;
    color:color-mix(in srgb,var(--setpoint-accent,var(--noctis-text)) 75%,var(--noctis-text)) }
  dialog .stepper button { font-size:22px; background:var(--noctis-surface) }
  dialog .stepper [aria-disabled=true] { opacity:.62; cursor:default }
  dialog .target input { height:44px }
  .sheet-details { margin-block-start:5px; border-top:1px solid var(--noctis-border) }
  .sheet-details > summary { cursor:pointer; padding:10px 0 3px; min-height:44px; box-sizing:border-box }
  .equipment-reading > span { display:flex; align-items:center; flex-wrap:wrap; gap:4px }
  @media(max-width:390px) { .mode-grid { grid-template-columns:repeat(2,minmax(0,1fr)) } }
`, Ct = 6e4, Gs = 120 * Ct, _t = 5 * Ct, Cn = 5 * Ct, Zt = 1440 * Ct, qi = /* @__PURE__ */ new WeakMap();
function Ii(i, e) {
  let t = qi.get(i);
  t || qi.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function mt(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return L(e) && e.readyState === 1 ? e : void 0;
}
function Ri(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), s = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(s <= i.gap)) {
    i.gap = s, i.reads.clear();
    for (const o of i.listeners) o();
  }
}
function Zs(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let o = [];
  const a = Math.ceil(i.length / 2048);
  let r = !1, h = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const c = i[l];
    if (!L(c) || typeof c.lu != "number" || !Number.isFinite(c.lu)) return { points: [], baseline: [] };
    const u = c.lu * 1e3;
    if (u <= h || u > t + 1) return { points: [], baseline: [] };
    if (h = u, u <= n) continue;
    L(c.a) && c.a.unit_of_measurement === e && be(c.s) !== void 0 ? u <= t - _t ? o[0] = c : o.push(c) : (o = [], r = !0), (!l || l % a === 0 || l === i.length - 1) && (s.push(r ? { lu: c.lu } : c), r = !1);
  }
  return { points: s, baseline: o };
}
function Js(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: o } } = i, a = s.get(n), r = a && a.transport === e && a.gap === o && a.expires > Date.now() ? a : void 0, h = r?.end ?? Date.now(), l = i.hours || 2;
  if (r && (!r.started || r.hours >= l))
    return r.hours = Math.max(l, r.hours), r;
  let c = 1 / 0;
  const u = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!d.readers || i.sensor.gap !== o || mt(i.session) !== e)
      return s.get(n) === d && (r && r.expires > Date.now() ? s.set(n, r) : s.delete(n)), { points: [], baseline: [] };
    d.started = !0;
    const m = d.hours * 36e5, v = h - (r?.hours ?? 0) * 36e5, y = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(h - m).toISOString(),
      end_time: new Date(v).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), w = L(y) ? N(y, t) : void 0, k = Zs(Array.isArray(w) ? w : [], n, v, o);
    if (!r) return k;
    const _ = await r.entries;
    if (!_.points.length) {
      const $ = k.points.filter((S) => L(S) && typeof S.lu == "number" && S.lu < v / 1e3);
      return $.length && $.push({ lu: v / 1e3 }), { points: $, baseline: [] };
    }
    const g = _.points[0], A = L(g) && typeof g.lu == "number" ? g.lu : v / 1e3, b = k.points.filter(($) => L($) && typeof $.lu == "number" && $.lu < Math.min(A, v / 1e3));
    return A * 1e3 > v + 1 && b.push({ lu: v / 1e3 }), { points: b.concat(_.points), baseline: _.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((m) => (c = Date.now() + Cn, d.started && setTimeout(() => {
    s.get(n) === d && s.delete(n);
  }, Math.max(0, d.expires - Date.now())), m)), d = {
    transport: e,
    gap: o,
    end: h,
    hours: l,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return r?.expires ?? c;
    },
    entries: u,
    deadline: r?.deadline ?? u.then(() => c),
    paths: /* @__PURE__ */ new Map()
  };
  return s.set(n, d), d;
}
function be(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Ks(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function zn(i, e, t, n = NaN) {
  const s = Number.isFinite(n) && n <= i && e === t;
  return i + (s ? Zt : Gs);
}
function Ys(i, e, t, n, s) {
  let o, a = -1 / 0;
  for (const l of i) {
    if (!L(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const c = l.lu * 1e3;
    if (c > n || c <= a) return;
    a = c;
    const u = L(l.a) && l.a.unit_of_measurement === e ? be(l.s) : void 0;
    (u === void 0 || c <= n - _t) && (o = n <= zn(c, u, t, s) ? u : void 0);
  }
  if (o === void 0) return;
  const r = t - o, h = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < h ? "steady" : r > 0 ? "up" : "down";
}
class Jt {
  source;
  timer;
  trendTimer;
  redraw;
  direction;
  path = "";
  scale;
  reason = "";
  constructor(e) {
    this.redraw = e;
  }
  sync(e, t, n = 0, s = !0) {
    const o = N(e?.states, t), a = o?.attributes.unit_of_measurement, r = this.source, h = e?.callWS, l = e?.connection ?? h, c = l && mt(l), u = !!h && e?.connected !== !1 && !!c;
    if (r) {
      const d = N(e?.states, r.id), m = d?.attributes.unit_of_measurement, v = (u || d) && be(le(d)) === void 0, y = (u || typeof m == "string") && m !== r.unit;
      (v || y) && Ri(r.sensor, v ? d?.last_changed ?? d?.last_updated : d?.last_updated);
    } else l && t && o && be(le(o)) === void 0 && Ri(Ii(l, t), o.last_changed ?? o.last_updated);
    if (!t || !e || !l || !c || !u || typeof a != "string" || !a || be(le(o)) === void 0) {
      this.reset(), this.publish(void 0, t ? u ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== a || r.session !== l || r.transport !== c || r.hours !== n || r.trend !== s) {
      this.reset();
      const d = Ii(l, t), m = { id: t, unit: a, session: l, transport: c, sensor: d, hass: e, hours: n, trend: s, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, d.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const d = r.hass.states?.[t] !== o;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const m = Date.parse(o?.last_updated ?? o?.last_changed ?? "");
        if (m > r.sensor.gap || !Number.isFinite(m) && d) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const m = Date.parse(o?.last_changed ?? o?.last_updated ?? "");
        (!Number.isFinite(m) || m <= r.read.end) && this.updatePath(r);
      }
      d && s && this.updateDirection(r);
    }
  }
  resume() {
    const e = this.source;
    e && (this.sync(e.hass, e.id, e.hours, e.trend), this.source === e && (e.request && e.request.gap === e.sensor.gap && e.request.expires <= Date.now() && (clearTimeout(this.timer), this.refresh(e)), e.trend && this.updateDirection(e)));
  }
  reset() {
    this.clearResult(), this.source && (this.source.sensor.listeners.delete(this.source.onBreak), this.source.request && this.source.request.readers--), this.source = void 0, clearTimeout(this.timer);
  }
  clearResult(e = !1) {
    clearTimeout(this.trendTimer), (e || this.path || this.direction) && this.redraw(), this.path = "", this.scale = void 0, this.direction = void 0;
  }
  async refresh(e) {
    const t = mt(e.session);
    if (!t) return;
    const n = Js(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((o) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, o - Date.now())));
    });
    const s = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== mt(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * Cn) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = e.sensor.gap, o = e.hass.states?.[e.id], a = t.points.at(-1), r = Date.parse(o?.last_changed ?? o?.last_updated ?? ""), h = L(a) && typeof a.lu == "number" && r <= a.lu * 1e3 + 1 && be(a.s) === be(le(o));
    e.extended = h;
    const l = `${e.hours}:${h}:${s}:${e.unit}`;
    if (!n.paths.has(l)) {
      const d = s === -1 / 0 ? t.points : t.points.filter((y) => L(y) && typeof y.lu == "number" && y.lu * 1e3 > s);
      let m;
      const v = Dn(
        d,
        e.unit,
        n.end,
        e.hours,
        h ? be(le(o)) : void 0,
        (y) => {
          m = y;
        }
      );
      n.paths.set(l, { path: v, scale: m });
    }
    const { path: c, scale: u } = n.paths.get(l);
    (c !== this.path || u !== this.scale) && (this.path = c, this.scale = u, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = N(e.hass.states, e.id), n = be(le(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, o = t?.last_updated ?? t?.last_changed, a = Date.parse(s ?? ""), r = Ks(s, a), h = Date.parse(o ?? ""), l = Date.now(), c = h < l - Zt, u = a > l || h > l || a > h || s !== void 0 && !Number.isFinite(a) || o !== void 0 && !Number.isFinite(h), d = e.sensor.gap, m = e.batch.baseline;
    let v = 0, y = m.length;
    for (; v < y; ) {
      const M = Math.floor((v + y) / 2), x = m[M];
      L(x) && typeof x.lu == "number" && x.lu * 1e3 <= l - _t ? v = M + 1 : y = M;
    }
    const w = m[v - 1], k = L(w) && typeof w.lu == "number" ? w.lu * 1e3 : -1 / 0, _ = n !== void 0 && !c && !u && !(h <= d), g = !_ || k <= d ? void 0 : Ys([w], e.unit, n, l, r);
    this.publish(g, g ? "" : c ? "Mesure périmée." : u ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const A = m[v], b = L(A) && typeof A.lu == "number" ? A.lu * 1e3 + _t : 1 / 0, $ = g && n !== void 0 && L(w) ? Math.floor(zn(k, be(w.s), n, r)) + 1 : 1 / 0, S = Math.min(b, $, Number.isFinite(h) ? h + Zt + 1 : 1 / 0);
    _ && S > l && Number.isFinite(S) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(S - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const En = "#ffd8a4";
function Xs({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const o = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (o && Number.isFinite(o)) {
      const a = Math.max(0, Math.min(1, (o - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && s.some((o) => o > 0) ? `rgb(${s.join(", ")})` : En;
}
function Qs(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function a(u) {
    const d = N(n, u)?.attributes.entity_id;
    return Array.isArray(d) ? d.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== u) : [];
  }
  function r(u, d) {
    if (!(u === d || o.has(u))) {
      o.add(u);
      for (const m of a(u)) r(m, d);
    }
  }
  function h(u) {
    if (s.has(u)) return;
    s.add(u);
    const d = N(n, u);
    if (!d) return;
    const m = a(u), v = m.filter((y) => ["on", "off"].includes(N(n, y)?.state ?? ""));
    if (v.length && (v.length === m.length || d.state !== "on")) v.forEach(h);
    else if (d.state === "on") {
      t.set(u, d);
      for (const y of m) r(y, u);
    }
  }
  e.forEach(h);
  let l = 0;
  const c = /* @__PURE__ */ new Set();
  for (const [u, d] of t) {
    if (o.has(u)) continue;
    const { brightness: m, color_mode: v, supported_color_modes: y } = d.attributes, k = !(v === "onoff" || Array.isArray(y) && y.length === 1 && y[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, k), k > 0 && c.add(Xs(d));
  }
  return { power: l, color: c.size === 1 ? [...c][0] : En };
}
const eo = xe`
  .standard-light {
    position:absolute;
    inset:0;
    border-radius:inherit;
    pointer-events:none;
    color:var(--room-light-color);
    opacity:var(--room-light-power);
    transition:opacity 260ms ease, color 260ms ease;
  }
  .standard-light[data-style=uniform] {
    background:color-mix(in srgb,currentColor 19%,transparent);
  }
  .standard-light[data-style=horizontal] {
    background:linear-gradient(90deg,color-mix(in srgb,currentColor 27%,transparent),transparent 90%);
  }
  .standard-light[data-style=halo] {
    background:radial-gradient(ellipse 52% 95% at 24px 50%,color-mix(in srgb,currentColor 28%,transparent),transparent);
  }
  .standard-light[data-style=outline] {
    box-shadow:inset 0 0 0 1px color-mix(in srgb,currentColor 55%,transparent),
      inset 0 0 12px color-mix(in srgb,currentColor 24%,transparent);
  }
  @media (prefers-reduced-motion: reduce) {
    .standard-light { transition:none }
  }
`, Ni = 184, to = { up: -45, down: 45, steady: 0 };
function Pi(i) {
  return p`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${to[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class io extends Le {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Ws(this);
  temperatureTrend = new Jt(() => this.requestUpdate());
  humidityHistory = new Jt(() => this.requestUpdate());
  config;
  image;
  compact = !1;
  hold;
  cancelTap = !1;
  pressed;
  shortcuts = [];
  bandWidths = {};
  headingWidth = 0;
  focusedBandItem;
  homeAssistant;
  signature;
  lights = [];
  viewportSize;
  recommendation;
  viewportBlockInsets = 0;
  observer;
  static getConfigElement() {
    return document.createElement(Lt);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Ft, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = un(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = Gt(void 0, this.config).filter((o) => o.domain === "climate" || o.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = Me(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || je(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((o) => o.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: us(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const b = ms(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(b) && (this.lights = b, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? Gt(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = N(t?.areas, e.area), o = dt(t?.areas, e.area), a = e.name?.trim(), r = e.show_name === !1 ? void 0 : a || o || "Pièce", h = Bt(t, e.area), l = He(e), c = Me(e) === "standard" && e.illumination && e.illumination !== "none", u = e.color_icon ?? e.lighting?.show_indicator ?? !0, d = e.lighting || l === "light" || c || u ? oi(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? d.filter((b) => b.global) : d, v = d[0]?.id, y = N(t?.states, v), w = y?.attributes.icon, k = l === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof w == "string" && w.trim() ? w : N(t?.entities, v)?.icon || void 0 : void 0, _ = Qs(t, m.map(({ id: b }) => b)), g = {
      presentation: e.presentation ?? Ft,
      title: r,
      area: e.show_area !== !1 && o !== r ? o : void 0,
      icon: k,
      iconEntity: l === "light" && !k ? y : void 0,
      hasLightIconSlot: l === "light" && !!v,
      iconOn: u && _.power > 0,
      iconColor: u && _.power > 0 ? _.color : void 0,
      illumination: c ? _ : void 0,
      metrics: Ms(e).flatMap((b) => {
        const $ = e.metrics?.[b.key], S = [], M = wn(t, b, $, s, h, S);
        if ($?.active_only && !M.active) return [];
        if ($?.opening_visibility === "open" && M.opening !== "open") return [];
        const x = this.compact && !$?.content && (!$?.mode || $.mode === "auto"), C = x ? {
          ...$,
          content: "icon",
          mode: b.key === "temperature" ? "value" : "auto"
        } : $;
        x && b.key === "humidity" && !$?.icon && !M.unavailable && (M.icon = "mdi:water-outline");
        const E = M.value, q = N(t?.states, S[0]), I = e.history?.color_values && b.domain === "sensor" && q && !M.unavailable ? In(
          e.history,
          b.key,
          q.state,
          q.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, P = `${b.label} : ${E}`;
        if (this.compact && b.domain === "sensor" && !M.unavailable) {
          M.value = M.compactValue = M.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const ce = b.key === "humidity" && N(t?.states, S[0]);
          ce && ce.attributes.unit_of_measurement === "%" && (M.value = M.compactValue = `${Math.round(Number(ce.state))}%`);
        }
        const W = b.key === "humidity", Q = b.key === "temperature" ? $?.precision ?? 1 : 0, ne = `−88${Q ? `,${"8".repeat(Q)}` : ""}`;
        let se = q?.attributes.unit_of_measurement;
        b.key === "temperature" && S[0] && (typeof se == "string" ? this.lastTemperatureUnit = { id: S[0], unit: se } : M.unavailable && this.lastTemperatureUnit?.id === S[0] ? se = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const he = W ? "100%" : `${ne}${se === "K" ? " K" : se === "°F" ? "°F" : "°"}`, We = this.compact ? $t(b, {
          ...M,
          icon: b.icon,
          statusIcon: void 0,
          value: b.domain === "sensor" ? he : "Indisponible",
          compactValue: b.domain === "sensor" ? he : "Indisp."
        }, C, !0) : void 0;
        return [{
          ids: S,
          field: b.field,
          description: P,
          value: M.unavailable ? void 0 : E,
          comfort: I,
          opening: M.opening,
          console: $?.mode === "console",
          history: b.domain === "sensor" ? "history" : void 0,
          variants: $t(b, M, C, this.compact),
          sizing: We
        }];
      })
    };
    if (this.compact) {
      const b = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      g.metrics.sort(($, S) => b.findIndex((M) => M === $.field) - b.findIndex((M) => M === S.field));
    }
    for (const b of bn(t, e)) {
      const { status: $, icon: S, label: M, description: x } = Ns(t, b);
      b.visibility === "open" && $ === "closed" || g.metrics.push({
        field: `opening:${b.entity}`,
        ids: [b.entity],
        description: `${M} : ${x}`,
        opening: $,
        legacyGroup: b.legacy_group,
        variants: [{ kind: "icon", icon: S }]
      });
    }
    if (!this.compact && g.metrics.some((b) => b.legacyGroup)) {
      const b = ($) => {
        const S = re.findIndex((M) => M.field === $.field || M.key === $.legacyGroup);
        return S === -1 ? re.length : S;
      };
      g.metrics.sort(($, S) => b($) - b(S));
    }
    const A = JSON.stringify(g);
    A !== this.signature && (this.signature = A, this.compact || (this.measuredLayout = void 0), this.room = g);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || Ni) / 50;
  }
  clearTouchFeedback = () => {
    this.removeAttribute("noctis-touch"), this.ownerDocument.removeEventListener("keydown", this.clearTouchFeedback, !0);
  };
  trackPointer = (e) => {
    if (e.pointerType !== "touch") {
      this.clearTouchFeedback();
      return;
    }
    this.setAttribute("noctis-touch", ""), this.ownerDocument.addEventListener("keydown", this.clearTouchFeedback, !0);
  };
  resumeHistory = () => {
    this.ownerDocument.visibilityState !== "hidden" && (this.temperatureTrend.resume(), this.humidityHistory.resume());
  };
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("pointerdown", this.trackPointer, { capture: !0, passive: !0 }), this.ownerDocument.addEventListener("visibilitychange", this.resumeHistory), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeHistory), this.observeViewport(), this.updateComplete.then(() => this.syncTrend());
  }
  disconnectedCallback() {
    this.removeEventListener("pointerdown", this.trackPointer, !0), this.ownerDocument.removeEventListener("visibilitychange", this.resumeHistory), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeHistory), this.clearTouchFeedback(), this.pressed = void 0, this.cancelHold(), this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.measuredLayout = void 0, this.equipmentHeight = void 0, this.temperatureTrend.reset(), this.humidityHistory.reset(), super.disconnectedCallback();
  }
  firstUpdated() {
    this.renderRoot.addEventListener("load", (e) => {
      e.target instanceof HTMLImageElement && e.target.closest(".plane") && this.sizeImage();
    }, !0), this.observeViewport();
  }
  sizeImage() {
    if (!this.image || !this.viewportSize?.width) return;
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, n = getComputedStyle(this), s = (r, h) => {
      const l = parseFloat(n.getPropertyValue(r));
      return Number.isFinite(l) && l >= 0 ? l : h;
    }, o = Ts(
      this.viewportSize.width,
      t,
      this.config?.band,
      s("--row-height", s("--ha-section-grid-row-height", 56)) || 56,
      s("--row-gap", s("--ha-section-grid-row-gap", 8))
    );
    (this.recommendation?.side !== o.side || this.recommendation.height !== o.height) && (this.recommendation = o, this.requestUpdate());
    const { height: a } = o;
    this.style.getPropertyValue("--noctis-intrinsic-height") !== `${a}px` && this.style.setProperty("--noctis-intrinsic-height", `${a}px`);
  }
  willUpdate() {
    this.focusedBandItem = this.shadowRoot?.activeElement?.dataset.bandFocus;
  }
  updated(e) {
    e.has("config") && this.sizeImage(), this.syncTrend();
    const t = this.hasAttribute("noctis-compact") && !!this.renderRoot.querySelector(".band[data-two-rows]");
    if (this.toggleAttribute("noctis-narrow", t), t) {
      const n = `${this.viewportBlockInsets}px`;
      this.style.getPropertyValue("--noctis-band-insets") !== n && this.style.setProperty("--noctis-band-insets", n);
    }
    (e.has("room") || e.has("controls") || e.has("config")) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band :is(.more,.console-access,[data-domain], [data-opening-entity])"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = e?.history;
    for (const n of ["temperature", "humidity"]) {
      const s = n === "temperature" && Si(e), o = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, a = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (s || o) && de(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((h) => h.field === `show_${n}`)?.ids[0] : void 0;
      a.sync(this.homeAssistant, r, o, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: s, scale: o } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return f;
    const a = n.coloring === "comfort" && o ? Rn(n, e, o, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, r = `comfort-${e}`, h = t?.trace !== void 0, l = a ? `url(#${r})` : "currentColor";
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${h} data-half=${t?.half ?? f}
      style=${te({
      color: n[`${e}_color`] ?? Ui[e],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${h ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${a ? Et`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${h ? t.height : 100}>
        ${a.map((c) => Et`<stop offset=${c.offset} stop-color=${c.color}/>`)}
      </linearGradient></defs>` : f}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${h ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!h && a && t && e === "humidity" && n.temperature !== !1 ? "7 3" : f}/>
      ${t?.terminal ? Et`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : f}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!Wi(n?.style)) return f;
    const { padding: s, rows: o, side: a, size: r, widths: h } = e, l = o.map((_) => {
      const g = _.filter((A) => A !== "title");
      return g.reduce((A, b) => A + h.get(b), 0) + Math.max(0, g.length - 1) * 3;
    }), c = n?.width === "indicators", u = a ? r : t.width, d = c ? Math.max(...l) : n?.width === "card" ? t.width : u, m = a ? t.height : r;
    if (d <= 0 || m <= 0) return f;
    const v = c ? s : void 0, y = n?.layout === "split", w = (m - (o.length * 47 - 3)) / 2;
    let k;
    return ["temperature", "humidity"].map((_) => {
      const g = { width: d, height: y ? m / 2 : m, inset: v };
      y && (g.half = _ === "temperature" ? "top" : "bottom");
      const { path: A } = _ === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[_] !== !1 && A) {
        let b = this.historySignatures.get(_);
        (b?.path !== A || b.width !== d || b.height !== g.height) && (b = { path: A, width: d, height: g.height, drawing: Pn(A, d, g.height, _, this.ownerDocument) }, this.historySignatures.set(_, b)), g.trace = b.drawing.trace;
        const $ = Math.min(b.drawing.x, d - 4), S = b.drawing.y, M = S + (g.half === "bottom" ? g.height : 0), x = d - $ + (v ?? 0), C = c ? s + $ : u - x, E = (I) => o.some((P, W) => {
          const Q = w + W * 47, ne = P.includes("title") ? u - s : s + l[W];
          return M + 5 > Q && M - 5 < Q + 44 && I + 5 > s && I - 5 < ne;
        }), q = k && Math.abs($ - k.x) < 10 && Math.abs(M - k.y) < 10;
        if ($ >= 4 && S >= 4 && S <= g.height - 4) {
          const I = !(q && k?.ltr) && !E(x), P = !(q && k?.rtl) && !E(C);
          if (I || P) {
            const W = _ === "humidity" ? Vi($, S, 3) : `M${$ - 1} ${S + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            g.terminal = { path: W, ltr: I, rtl: P }, k = { x: $, y: M, ltr: I, rtl: P };
          }
        }
      }
      return this.graph(_, g);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((s) => {
      if (this.observer === n) {
        for (const { target: o, contentRect: { width: a, height: r }, borderBoxSize: h, contentBoxSize: l } of s)
          if (o === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), o === e) {
            const c = Math.max(0, (h[0]?.blockSize ?? r) - (l[0]?.blockSize ?? r));
            (a !== this.viewportSize?.width || r !== this.viewportSize.height || c !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: a, height: r }, this.viewportBlockInsets = c, this.sizeImage();
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t, { box: "border-box" });
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: s } = this.room, o = this.renderRoot.querySelectorAll(".measure-strip .metric-body:not([data-emphasis])");
    let a = 0;
    const r = e.map(({ variants: _ }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: _.map(() => o[a++].offsetWidth + 1)
    }));
    if (this.compact) {
      const _ = Object.fromEntries(e.map(({ field: b }, $) => [b, r[$].widths])), g = Object.fromEntries(["show_temperature", "show_humidity"].map((b) => [
        b,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${b}]`)].map(($) => $.offsetWidth + 1)
      ])), A = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (A !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(_) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(g)) && (this.headingWidth = A, this.bandWidths = _, this.emphasisWidths = g, this.requestUpdate());
      return;
    }
    const { width: h, height: l } = this.viewportSize, c = l - 2 * Y.padding, u = this.controls?.length ?? 0, d = (n ? Y.titleHeight + Y.gap : 0) + (e.length ? Y.metricHeight + Y.gap : 0), m = Math.max(1, Math.floor((c - d + 1) / 42)), v = Math.max(1, Math.floor((h - 4) / 328)), y = u && h > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      c,
      h < 142 ? 40 : Math.min(m, Math.ceil(u / v)) * 42 - 1
    ))) : 0, w = l - (y ? y + Y.gap : 0);
    this.equipmentHeight !== y && (this.equipmentHeight = y);
    const k = qs({ width: h, height: w }, r, t, !!n, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(k) && (this.measuredLayout = k);
  }
  inEditor() {
    if (this.preview) return !0;
    let e = this.parentNode;
    for (; e; ) {
      if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card")) return !0;
      e = e instanceof ShadowRoot ? e.host : e.parentNode;
    }
    return !1;
  }
  cancelHold() {
    this.hold !== void 0 && clearTimeout(this.hold), this.hold = void 0;
  }
  moreInfo(e, t) {
    !e || this.inEditor() || (this.renderRoot.querySelector("dialog")?.close(), this.dispatchEvent(new CustomEvent("hass-more-info", {
      bubbles: !0,
      composed: !0,
      detail: { entityId: e, ...t && { view: t } }
    })));
  }
  climateContents(e) {
    const t = this.config?.climate ?? {}, n = je(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((y) => y.kind === "mode" && y.inline && y.automatic) && e.readings.some((y) => y.kind === "setpoint" && y.inline && y.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const o = e.bandMode, a = n.band_icon, r = n.band_name ? o?.key === "heat_cool" ? "Chaud / froid" : o?.label ?? "Indisponible" : "", h = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, c = Math.max(l?.length ?? 0, ...h?.map((y) => y.length) ?? []), u = c ? 8 * c + (h ? 31 : 9) : 0, d = r ? r.length * 8 + 8 : 0, m = Math.max(44, (a ? 25 : 0) + d + u + 6), v = h ? p`<span class="band-dual" aria-hidden="true">${h.map((y, w) => p`
      <span data-tone=${w ? "cool" : "heat"}><ha-icon .icon=${w ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${y}</span>`)}</span>` : l ? p`<span>${l}</span>` : f;
    return { icon: a, name: r, targets: v, width: m, targetWidth: u, nameWidth: d, mode: o };
  }
  shortcut(e, t, n, s = !0, o = !1, a = !1) {
    const { id: r, domain: h, commands: l, label: c, compactIcon: u, indicator: d, compactValue: m, compactRange: v, power: y } = e, w = l.filter((O) => O.key === "on" || O.key === "off"), k = s && h === "light" && w.length > 0 && !this.config?.lighting?.tap_details, _ = (O) => {
      this.inEditor() || this.panel.details(r, O);
    }, { pending: g, message: A } = this.panel.feedback(r), b = k ? w.length === 1 ? w[0].label : "Marche / arrêt" : "Détails", $ = k ? N(this.homeAssistant?.states, r)?.state : void 0, S = `${b}:${$ ?? ""}`, M = e.readings.filter((O) => O.inline), x = o ? void 0 : M.find((O) => O.kind === "mode"), C = M.find((O) => O.kind === "setpoint"), E = this.climateContents(e), q = E ? E.mode : x ? e.mode : void 0, I = x?.automatic, P = M.some((O) => O.kind === "power") && y ? y === "on" ? "Allumé" : "Éteint" : void 0, W = m ?? v?.join(" – "), Q = [`${b} — ${n?.title ?? c}`, q?.label ?? P, W].filter(Boolean).join(" · "), ne = e.available ? h === "climate" && !x && !E ? "mdi:thermostat" : u ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", se = t && C?.automatic ? v : void 0, he = x && !I ? t ? x.normal : x.narrow : void 0, We = !o && (h === "light" || !he && (!t || !C || !!x)), ce = (O, K) => {
      const pe = O.getBoundingClientRect();
      return K.clientX >= pe.left && K.clientX < pe.right && K.clientY >= pe.top && K.clientY < pe.bottom;
    }, at = p`<button class="shortcut" type="button" data-domain=${h} data-band-focus=${r}
      style=${te({ "--lamp": n ? this.room?.iconColor : d, "--hvac": q?.color })}
      ?data-on=${n ? n.on : !!d}
      data-hvac-mode=${q?.key ?? f}
      ?data-selected=${!!E}
      ?data-setpoint-slot=${!E && t && h === "climate" && !he && (x || !e.available) && !(se && I)}
      data-light-state=${y ?? f}
      title=${A ?? Q}
      aria-label=${Q} aria-busy=${String(g)} ?disabled=${this.inEditor()}
      @pointerdown=${(O) => {
      if (this.cancelHold(), this.cancelTap = !O.isPrimary || O.button !== 0, this.pressed = O.isTrusted && !this.cancelTap ? { target: O.currentTarget, action: S } : void 0, this.cancelTap || !O.isTrusted || !k) return;
      const K = O.currentTarget;
      K.setPointerCapture(O.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), K.isConnected && ce(K, O) && !this.config?.lighting?.disable_hold && _(K);
      }, 500);
    }}
      @pointermove=${(O) => {
      this.hold && !ce(O.currentTarget, O) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(O) => {
      ce(O.currentTarget, O) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(O) => {
      this.cancelTap && O.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(O) => O.preventDefault()}
      @keydown=${(O) => {
      (O.key === "ArrowDown" || O.key === "ContextMenu") && (O.preventDefault(), _(O.currentTarget)), O.repeat && O.preventDefault();
    }}
      @click=${(O) => {
      O.stopPropagation();
      const K = this.pressed?.target === O.currentTarget && this.pressed?.action === S;
      if (this.pressed = void 0, !O.isTrusted || O.detail && (this.cancelTap || !K) || this.inEditor()) return;
      if (!k) return _(O.currentTarget);
      const pe = N(this.homeAssistant?.states, r)?.state;
      pe !== "on" && pe !== "off" || this.panel.activate(
        O,
        r,
        pe === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${E ? p`
          ${E.icon ? p`<ha-icon aria-hidden="true" .icon=${ne}></ha-icon>` : f}
          ${E.name && (t || !E.icon && !E.targetWidth) ? p`<span>${E.name}</span>` : f}
          ${t || a || !E.icon ? E.targets : f}` : p`
        ${n ? n.icon : We && !(se && I) ? p`<ha-icon aria-hidden="true"
          .icon=${g ? "mdi:clock-outline" : ne}></ha-icon>` : f}
        ${he ? ge(he, !1, " :") : f}
        ${t && I && q?.key === "off" ? p`<span>${q.label}</span>` : f}
        ${se ? p`<span class="band-dual" aria-hidden="true">${se.map((O, K) => p`
          <span data-tone=${K === 0 ? "heat" : "cool"}>
            ${I && q?.key === "heat_cool" ? p`<ha-icon .icon=${K === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : f}${O}
          </span>`)}</span>` : t && C && W ? C.automatic ? p`<span>${W}</span>` : ge(C.normal, !1, " :") : f}
        ${t && h === "climate" ? M.filter((O) => O.kind === "equipment-temperature" && !O.automatic).map((O) => ge(O.normal, !1, " :")) : f}`}
    </button>`;
    return tt(r, h === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== f}>
       ${at}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : f}
    </div>` : at);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: o } = e, a = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return f;
    if (a) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${o === "on" ? s ?? "Allumé" : o === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(d) => this.panel.details(t, d.currentTarget)}>
      ${a !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : f}
      ${a !== "icon" ? s ?? (o === "on" ? "On" : o === "off" ? "Off" : "—") : f}</button>`;
    const r = e.readings.filter((d) => d.inline), h = r.some((d) => d.kind === "brightness"), l = r.filter((d) => d.kind === "brightness" || !d.automatic || d.kind === "power" && !h), c = !e.available && (de(this.config?.lighting?.readings?.power) || de(this.config?.lighting?.readings?.brightness)), u = o === "on" ? "Allumé" : o === "off" ? "Éteint" : void 0;
    return l.length || c ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, u, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(d) => {
      this.inEditor() || this.panel.details(t, d.currentTarget);
    }}>${l.map((d) => d.automatic ? d.kind === "brightness" ? s : u : ge(d.normal, !1, " :"))}${c ? "Indisp." : f}</button>` : f;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], o = s.filter((z) => z.domain === "climate" ? t.climate?.information !== !1 : z.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = s.filter((z) => z.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && o.push(a[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !o.some((z) => z.domain === "light") ? s.find((z) => z.domain === "light") : void 0;
    r && o.unshift(r);
    const h = s, l = o.find((z) => z.domain === "light"), c = this.inEditor(), u = [], d = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), v = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : f, y = !!t.room_icon || He(t) === "none", w = !e.icon && !e.iconEntity, k = !e.title && !e.area && l && y && w ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, _ = [e.title, e.area].filter(Boolean).join(" · ") || k || (t.room_icon && v !== f ? l?.label || "Pièce" : ""), g = l ? this.lightReadingShortcut(l) : f;
    if (!l && t.lighting?.information && a.length > 1 && de(t.lighting.readings?.power)) {
      const z = a.filter((U) => U.power === "on").length, R = t.lighting.display ?? "both", D = R === "both" ? 68 : 44;
      u.push({ key: "light-reading", minimum: D, width: D, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${c}
          @click=${(U) => this.panel.details(a[0].id, U.currentTarget)}>
          ${R !== "value" ? p`<ha-icon .icon=${z ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : f}
          ${R !== "icon" ? a.every((U) => U.available) ? `${z}/${a.length}` : "—" : f}
        </button>` });
    }
    const A = o.find((z) => z.domain === "climate"), b = t.climate?.hide_icon_when_off === !0 && A?.available === !0 && N(this.homeAssistant?.states, A.id)?.state === "off", $ = n.width < 225 ? 58 : v !== f ? 84 : 62, S = v === f ? 16 : 43;
    _ && u.push({
      key: "title",
      minimum: $,
      width: $,
      priority: 1,
      preferred: Math.max($, this.headingWidth + S),
      fallback: !!l,
      render: () => {
        const z = p`<div class="identity" ?data-icon-pending=${k && e.hasLightIconSlot}
        title=${_}>
        ${e.title ? p`<h2>${e.title}</h2>` : f}
        ${e.area ? p`<div class="area">${e.area}</div>` : f}
        ${k ? p`<span>${k}</span>` : f}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: z, icon: v, on: e.iconOn, title: _ },
          !r
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${v}
          ${z}
        </div>`;
      }
    });
    for (const z of e.metrics) {
      const { ids: R, description: D, variants: U, field: j, history: V } = z, ee = this.bandWidths[j];
      if (z.console || !ee || !R.length && !z.value) continue;
      const F = j === "show_temperature" && Si(t) && z.value ? this.temperatureTrend.direction : void 0, Ve = U.map((J, me) => ({ variant: J, index: me, width: Math.max(44, ee[me]), trend: void 0 })), ke = F ? [
        ...Ve.flatMap(({ variant: J, index: me }) => J.value || J.kind === "icon" ? [{ variant: J, index: me, width: Math.max(44, ee[me] + 17), trend: F }] : [])
      ] : Ve, Oe = () => ke.find((J) => J.width <= O.get(j)), qe = j === "show_temperature" || j === "show_humidity";
      qe && d.set(j, () => {
        const J = Oe();
        return (this.emphasisWidths[j]?.[J.index] ?? 1 / 0) + (J.trend ? 18 : 0);
      });
      const Ge = ke.map((J) => J.width), ai = F === "up" ? "en hausse" : F === "down" ? "en baisse" : "stable";
      u.push({
        key: j,
        minimum: Math.min(...Ge),
        width: Ge[0],
        alternatives: Ge,
        priority: j === "show_temperature" ? 2 : j === "show_humidity" ? 4 : j === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: J, trend: me } = Oe(), Tn = qe && !z.value && !!J.value;
          return p`
          <button type="button" data-metric=${j} data-band-focus=${j} class="metric" data-opening=${z.opening ?? f}
            style=${te({ "--measure-color": z.comfort })}
            data-opening-entity=${j.startsWith("opening:") ? R[0] : f}
           title=${me ? `${D} · Tendance ${ai}` : D}
          data-variant=${J.kind}
           aria-label=${me ? `${D} · Tendance ${ai}` : D} ?disabled=${c || !R.length}
           @click=${(On) => R.length === 1 ? this.moreInfo(R[0], V) : this.panel.details("room", On.currentTarget)}>
           <span class="metric-body" ?data-emphasis=${m.has(j)} aria-hidden="true">
             ${Tn ? p`<span class="value ambient-unavailable">Indisp.</span>` : ge(J, !1, "", qe)}
             ${me ? Pi(me) : f}
           </span>
           ${J.value && j === "show_temperature" ? this.graph("temperature") : J.value && j === "show_humidity" ? this.graph("humidity") : f}
        </button>`;
        }
      });
    }
    for (const z of o) {
      if (z === l && _) continue;
      const R = z === A && b, D = this.climateContents(z);
      if (D) {
        const { icon: F, name: Ve, width: ke, targetWidth: Oe } = D;
        if (R || !F && !Ve && !Oe) continue;
        const qe = ke - D.nameWidth;
        u.push({
          key: "climate",
          width: ke,
          minimum: F ? 44 : Math.max(44, Oe || ke),
          alternatives: F && Ve && Oe ? [ke, qe] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Ge) => this.shortcut(z, Ge, void 0, !1, !1, I.widths.get("climate") === qe)
        });
        continue;
      }
      const U = z.readings.some((F) => F.inline && (F.kind === "setpoint" && (z.compactValue || z.compactRange) || F.kind === "equipment-temperature" && !F.automatic));
      if (R && !U) continue;
      const j = z.domain === "light" ? g !== f : R ? U : t.climate?.show_target_temperature !== !1 && de(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && de(t.climate.readings.current_temperature), V = z.domain === "climate" && z.readings.some((F) => F.inline && !F.automatic), ee = V || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      u.push({
        key: z.domain,
        minimum: R ? ee : 44,
        width: j ? z.domain === "climate" ? ee : 106 : 44,
        priority: z === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !R,
        render: (F) => this.shortcut(z, F && j || V, void 0, z !== r, R)
      });
    }
    if (_ && g !== f) {
      const z = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((R) => de(R) && (R.content || R.mode && R.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: z,
        width: z,
        priority: 7,
        render: () => g
      });
    }
    const M = e.metrics.some((z) => z.console), x = h.some((z) => z.commands.length || z.readings.length || !z.available && (z.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1)), C = !u.length && !h.length && !M;
    if (C && !this.image) return f;
    const E = l && !c ? this.panel.feedback(l.id).message : void 0;
    !C && t.show_more !== !1 && u.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${c}
         @click=${(z) => this.panel.details(h[0]?.id ?? "room", z.currentTarget)}>…</button>` });
    const q = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((R) => R.field.startsWith("opening:"))) {
        const R = ["title", ...Ut(t, !_), "more", "console"], D = new Map(
          e.metrics.filter((V) => V.legacyGroup).map((V) => [V.field, V.legacyGroup])
        ), U = (V) => {
          if (V === "light" || V === "light-reading") return "lighting";
          const ee = V.startsWith("opening:") ? D.get(V) ?? "openings" : V.startsWith("show_") ? V.slice(5) : V, F = t.indicator_order;
          return jt(ee) && F?.includes("openings") && !F.includes(ee) ? "openings" : ee;
        }, j = (V) => {
          const ee = U(V), F = D.get(V) ?? V.slice(5);
          return R.indexOf(ee) * 3 + (ee !== "openings" || F === "doors" ? 0 : F === "windows" ? 1 : 2);
        };
        u.sort((V, ee) => j(V.key) - j(ee.key));
      }
      const z = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return Ci(n, z, u, !!this.image);
    };
    let I = q();
    if (b && A && !je(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !I.widths.has("climate") && t.show_more === !1 && !(l && I.widths.has(_ ? "title" : "light"))) {
      const z = u.findIndex((D) => D.key === "climate"), R = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${A.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${c}
          @click=${(D) => this.panel.details(A.id, D.currentTarget)}>Climat</button>`
      };
      z >= 0 ? u.splice(z, 1, R) : u.push(R), I = q();
    }
    const P = l && l !== r && !t.lighting?.tap_details && l.commands.some((z) => z.key === "on" || z.key === "off"), W = l && I.widths.has(_ ? "title" : "light") && (!P || !t.lighting?.disable_hold), Q = I.widths.has("climate") || I.widths.has("light-reading") || W;
    t.show_more === !1 && !Q && (M || x) && (u.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (z) => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${M ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${c}
          @click=${(R) => this.panel.details(M ? "room" : h[0]?.id ?? "room", R.currentTarget)}>
           ${z ? M ? "Détails" : "Réglages" : M ? "Infos" : "Régler"}
        </button>` }), I = q());
    const { side: ne, overlay: se, padding: he, blockPadding: We, size: ce } = I, at = !this.image && t.band !== "side" && n.width >= 225 && Ci({ width: n.width, height: 104 }, t.band, u, !1).rows.length === 2, O = new Map(I.widths);
    for (const z of I.rows) {
      let R = (ne ? ce : n.width) - 2 * he - 3 * (z.length - 1) - z.reduce((D, U) => D + (U === "title" ? u.find((j) => j.key === U).preferred : I.widths.get(U)), 0);
      for (const D of ["show_temperature", "show_humidity"]) {
        if (!z.includes(D)) continue;
        const U = I.widths.get(D), j = Math.max(0, (d.get(D)?.() ?? 1 / 0) - U);
        j <= Math.max(0, R) && (m.add(D), I.widths.set(D, U + j), R -= j);
      }
    }
    const K = (z) => {
      const R = u.find((U) => U.key === z), D = I.widths.get(z);
      return p`<div class=${z === "title" ? "band-identity" : "cell"} data-band-group=${z}
        style=${te({ width: `${D}px` })}>${R.render(D === R.width)}</div>`;
    }, pe = p`<div class="room-summary">
      ${_ ? p`<strong>${_}</strong>` : f}
       ${e.metrics.map(({ description: z, ids: R, history: D }) => p`
        ${R.length === 1 ? f : p`<span>${z}</span>`}
        ${R.map((U) => tt(U, p`
           <button type="button" ?disabled=${c} @click=${() => this.moreInfo(U, D)}>
            ${R.length === 1 ? z : U}
          </button>`))}`)}
    </div>`;
    return p`
      ${this.image ? p`<div class="art" style=${te({
      bottom: !ne && !se ? `${mn}px` : void 0,
      right: ne ? `${ni(n.width)}px` : void 0
    })}>${ys(this.image, this.lights)}</div>` : f}
       ${I.rows.length ? p`<div class="band" ?data-side=${ne} ?data-overlay=${se} ?data-immersive=${!!this.image}
        ?data-two-rows=${at}
        style=${te({
      "--lamp": e.iconColor,
      width: ne ? `${ce}px` : void 0,
      height: ne ? void 0 : `${ce}px`,
      padding: `${We}px ${he}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(I, n)}
        ${I.rows.map((z) => {
      const R = z.filter((D) => D !== "title");
      return p`<div class="band-row">
            ${z.includes("title") ? K("title") : f}
            ${R.length ? p`<div class="band-indicators">${_e(R, (D) => D, K)}</div>` : f}
          </div>`;
    })}
        <span class="sr-only" role="status">${E}</span>
       </div>` : f}
      ${this.panel.render(
      h,
      c,
      this.homeAssistant,
      n.width,
      n.height,
      e.title,
      (z, R, D, U) => {
        this.panel.activate(
          z,
          R,
          D,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          U
        );
      },
      pe,
      this.ambient()
    )}
    `;
  }
  ambient() {
    const e = this.room?.metrics;
    return {
      temperature: e?.find((t) => t.field === "show_temperature")?.value,
      humidity: e?.find((t) => t.field === "show_humidity")?.value
    };
  }
  render() {
    const e = this.room, t = this.measuredLayout, n = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return Cs("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${te({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : f}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : f}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${te({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : f}${e.area ? p`<small>${e.area}</small>` : f}
          </div>` : f}
          ${e?.metrics.map(({ field: s, variants: o, sizing: a }) => (a ?? o).map((r) => p`
            <div class="metric-body" data-probe-metric=${s}>${ge(r, !0)}</div>
            ${this.compact && (s === "show_temperature" || s === "show_humidity") ? p`<div class="metric-body" data-emphasis data-probe-metric=${s}>${ge(r, !0, "", !0)}</div>` : f}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" style=${te({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Y.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : f}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : f}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${te({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: o }) => {
      const a = e.metrics[s], r = a.variants[o];
      return p`
                   <li class="metric" data-metric=${a.field} data-variant=${r.kind} data-opening=${a.opening ?? f}
                      style=${te({ "--measure-color": a.comfort })}
                      data-opening-entity=${a.field.startsWith("opening:") ? a.ids[0] : f}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">${ge(r, !1, "", a.field === "show_temperature" || a.field === "show_humidity")}
                       ${a.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           ${Pi(this.temperatureTrend.direction)}` : f}
                     </div>
                    <span class="sr-only">${a.description}</span>
                  </li>`;
    })}
            </ul>
          ` : f}
        </div>
      ` : f}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${te({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * Y.padding,
      n,
      e?.title,
      (s, o, a, r) => {
        this.panel.activate(s, o, a, this.config, () => this.homeAssistant, this.inEditor(), r);
      },
      void 0,
      this.ambient(),
      this.config?.show_more
    )}
        </div>
      ` : f}
    `);
  }
  static styles = [pn, zs, $s, Vs, xe`
    .history { pointer-events:none; position:absolute; inset:0; width:100%; height:100% }
    .history[data-band] { left:auto; bottom:auto; overflow:hidden }
    .history[data-behind] { inset-inline-start:auto; inset-inline-end:var(--history-inset) }
    :host(:dir(ltr)) .history-terminal[data-hide-ltr], :host(:dir(rtl)) .history-terminal[data-hide-rtl] { display:none }
    .history[data-half] { height:50% }
    .history[data-half=bottom] { top:50% }
    .history[data-style=relief]:not([data-signature]) { filter:drop-shadow(0 0 2px currentColor) }
    .history[data-style=relief]:not([data-signature]):has(defs) { filter:drop-shadow(0 0 2px #c5e1ff80) }
    .metric[data-metric=show_temperature] .metric-body .value { color:var(--measure-color,inherit) }
    .metric[data-metric=show_humidity] .metric-body .value { color:var(--measure-color,var(--noctis-humidity,#9abecd)) }
    .measure-unit { font-size:.86em }
    /* A thick theme border may extend under a row; keep its controls visible. */
    .band-row { position:relative; z-index:2 }
    .band:has(> .history) :is(.band-row,button) { text-shadow:0 1px 3px var(--noctis-surface),0 0 5px var(--noctis-surface) }
    .band button.metric:has(.history) { flex-direction:column; align-items:flex-end; justify-content:center; gap:1px }
    .history[data-style=mini] { position:static; width:min(100%,52px); height:13px; flex:none }
    :host {
      --noctis-intrinsic-height: ${fe(Ni)}px;
      -webkit-tap-highlight-color: transparent;
    }
    :host([noctis-compact]) {
      --noctis-standard-row:var(--row-height,var(--ha-section-grid-row-height,56px));
      --noctis-standard-gap:var(--row-gap,var(--ha-section-grid-row-gap,8px));
      --noctis-intrinsic-height:var(--noctis-standard-row);
    }
    :host([noctis-narrow]) {
      /* Keep two 44 px controls and their 3 px gap if a theme uses shorter tracks. */
      --noctis-intrinsic-height:max(
        calc(2 * var(--noctis-standard-row) + var(--noctis-standard-gap)),
        calc(91px + var(--noctis-band-insets,0px))
      );
    }

    .content {
      position: relative;
      display: grid;
      align-content: center;
      gap: ${fe(Y.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${fe(Y.padding)}px;
    }

    .viewport:has(.scene) {
      color:#fff;
      background:#080f20;
      --noctis-text:#fff;
      --noctis-muted:#e0e7f6;
      --noctis-surface:#10162a;
      --noctis-focus:#ffc37d;
      --state-icon-color:#bcf5ff;
      --noctis-input-surface:#26334acc;
      --noctis-panel:#091224cc;
    }
    ha-card, .viewport { container-type:size }
    .viewport:has([data-controls]) {
      border-width:min(var(--noctis-theme-border-width,1px),30cqmin);
    }
    :host(:is([noctis-immersive],[noctis-compact])) ha-card {
      overflow:hidden; background:transparent;
    }
    :host(:is([noctis-immersive],[noctis-compact])) .viewport {
      border:0; border-radius:var(--noctis-radius); overflow:hidden; background:var(--noctis-surface);
      /* Leave the fallback button visible even in a very narrow grid slot. */
      --noctis-frame-width:min(var(--noctis-theme-border-width,1px),max(0px,(100cqmin - 16px) / 2));
    }
    /* Paint the theme border without shrinking the measured band or image. */
    :host(:is([noctis-immersive],[noctis-compact])) .viewport::after {
      content:""; position:absolute; inset:0; box-sizing:border-box;
      border:var(--noctis-frame-width) solid var(--noctis-border);
      border-radius:inherit; pointer-events:none; z-index:1;
    }
    :host([noctis-compact]) .standard-light[data-style=outline] {
      inset:var(--noctis-frame-width);
    }
    .content h2 {
      font-size:min(var(--title-limit),calc(17px + var(--breathing) * .3),max(15px,9cqw));
      line-height:min(calc(var(--title-limit) + 4px),calc(20px + var(--breathing) * .35));
    }
    .content { grid-template-columns:minmax(0,1fr) }
    .content h2 { letter-spacing:-.025em }
    .metrics .metric {
      background:var(--noctis-panel,color-mix(in srgb,var(--noctis-focus) 10%,transparent));
      border-radius:12px;
    }
    .metrics .metric-body { justify-content:center; font-variant-numeric:tabular-nums }

    .equipment-slot {
      position: absolute;
      display: grid;
      grid-template: minmax(0, 1fr) / minmax(0, 1fr);
      inset-inline: min(${fe(Y.padding)}px, 10cqw);
      inset-block-end: min(${fe(Y.padding)}px, 10cqh);
      block-size: var(--equipment-height);
    }

    h2, .area {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      margin: 0;
    }

    h2 {
      font-size: 18px;
      line-height: ${fe(Y.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${fe(Y.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${fe(Y.gap)}px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .metric {
      position: relative;
      border-radius: 5px;
      background: color-mix(in srgb, currentColor 8%, transparent);
    }

    .metric-body {
      display: flex;
      align-items: center;
      gap: 4px;
      box-sizing: border-box;
      block-size: ${fe(Y.metricHeight)}px;
      padding-inline: 5px;
      font-size: 12px;
      line-height: 16px;
      white-space: nowrap;
    }

    .label {
      color: var(--noctis-muted);
    }

    .value {
      font-weight: 600;
    }

    .icon {
      flex: 0 0 18px;
      inline-size: 18px;
      block-size: 18px;
      position: relative;
      color: var(--state-icon-color, var(--noctis-text));
    }

    ha-icon {
      display: block;
      --mdc-icon-size: 18px;
      --ha-icon-display-size: 18px;
    }

    .status {
      position: absolute;
      inset-inline-end: -2px;
      inset-block-end: -2px;
      background: var(--noctis-surface);
      border-radius: 50%;
      --mdc-icon-size: 11px;
      --ha-icon-display-size: 11px;
    }

    .measurements, .sr-only {
      position: absolute;
      inset-block-start: 0;
      inset-inline-start: 0;
      overflow: clip;
    }

    .measurements {
      inline-size: 0;
      block-size: 0;
      visibility: hidden;
    }

    .measure-strip {
      display: flex;
      inline-size: max-content;
      /* Resolve native border keywords using the existing hidden measurement strip. */
      border-block-start: var(--ha-card-border-width,1px) solid transparent;
    }

    .measure-strip .metric-body {
      flex: none;
    }

    .sr-only {
      inline-size: 1px;
      block-size: 1px;
      clip-path: inset(50%);
    }
  `, Os, eo];
}
function ye(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function H(i) {
  return i.currentTarget.value;
}
class no extends Le {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = un(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Jt(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && B(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      wn(
        this.hass,
        re[0],
        t,
        N(this.hass?.areas, e.area),
        Bt(this.hass, e.area),
        n
      );
      const s = e.history;
      this.trend.sync(this.hass, n[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, qn(this, e);
  }
  selector(e, t, n, s, o) {
    return this.hass && customElements.get("ha-selector") ? p`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${n} .label=${e} .required=${!1}
        @value-changed=${(a) => {
      a.stopPropagation(), s(a.detail.value);
    }}></ha-selector>
    ` : o();
  }
  changeText(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t ? n[e] = t : delete n[e], this.changeConfig(n);
  }
  changeMetric(e, t, n) {
    if (!this.config) return;
    const s = { ...this.config.metrics }, o = { ...s[e] };
    n === void 0 ? Reflect.deleteProperty(o, t) : o[t] = n, Object.keys(o).length ? s[e] = o : delete s[e];
    const a = { ...this.config, metrics: s };
    Object.keys(s).length || delete a.metrics, this.changeConfig(a);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, s, o, a = !0, r, h) {
    const l = ($) => typeof r == "string" ? $ === r : r?.has($), c = It(this.hass, t, this.config?.area).filter(($) => !l($.id)), u = c.filter(($) => $.local && $.matching), d = typeof t != "string" && fn(t, Bt(this.hass, this.config?.area)), m = typeof t != "string" && Wt(t, N(this.hass?.areas, this.config?.area)), v = t === "light" || t === "climate", y = v ? ot(this.hass, this.config?.area).filter(($) => $.startsWith(`${t}.`)) : t === "opening" ? vn(this.hass, this.config?.area) : [], w = t === "opening" ? y : u.map(($) => $.id), k = v ? wt(this.hass, this.config?.area, t).filter(($) => !l($)) : m ? [m] : w.length === 1 ? w : [], _ = n ?? (a ? k : []), g = this.searches.get(e) ?? "", A = this.advanced.has(e), b = c.filter(($) => !_.includes($.id) && (A || $.matching) && $.label.toLowerCase().includes(g.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !m && d ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : f}
      ${n === void 0 && m ? p`<small>Référence définie dans Home Assistant.</small>` : f}
      ${n === void 0 && !m && a && (v ? y.length : w.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : f}
      ${h ? f : _.length ? _.map(($) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${c.find((S) => S.id === $)?.label ?? $}</span>
        <button type="button" aria-label=${`Retirer ${$}`} @click=${() => o(_.filter((S) => S !== $))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${c.length > 10 || g ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${G(g)} @input=${($) => {
      this.searches.set(e, H($)), this.requestUpdate();
    }}>` : f}
      <select aria-label=${e} data-value="" @change=${($) => {
      const S = H($);
      b.some((M) => M.id === S) && (this.searches.delete(e), o(s ? [..._, S] : [S]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map(($) => p`<optgroup label=${$ ? "Dans la zone" : "Autres entités"}>
          ${b.filter((S) => S.local === $).slice(0, 100).map((S) => p`<option value=${S.id}>${S.label}</option>`)}
        </optgroup>`)}
      </select>
      ${b.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : f}
      ${a && n !== void 0 ? p`<button type="button" @click=${() => o(void 0)}>Suivre la zone</button>` : f}
      ${c.some(($) => !$.matching) ? this.checkbox("Avancé : inclure les entités atypiques", A, ($) => {
      $ ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : f}
      ${h ?? f}
    </div>`;
  }
  category(e, t, n, s) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${G(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : f}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = bn(this.hass, e), n = dn(e), s = !n.length && !!e.openings, o = e.openings?.enabled ?? (!!e.openings || n.some((d) => pt(e, d) && B(e.metrics?.[d.key]) && e.metrics?.[d.key]?.opening_visibility !== "hidden")), a = (d) => this.changeConfig({ ...e, openings: { ...e.openings, items: d } }), r = new Set(n.flatMap(({ key: d }) => e.metrics?.[d]?.entities ?? [])), h = It(this.hass, "opening", e.area), l = new Map(t.map((d) => [d.entity, d])), c = (d) => a(d?.map((m) => l.get(m) ?? { entity: m })), u = p`<strong>Ouvertures configurées</strong>${_e(t, ({ entity: d }) => d, (d, m) => {
      const { entity: v } = d, y = h.find((_) => _.id === v)?.label ?? v, w = (_) => a(t.map((g) => g === d ? { ...d, ..._ } : g)), k = (_) => {
        const g = [...t], A = m + _;
        A < 0 || A >= g.length || ([g[m], g[A]] = [g[A], g[m]], a(g.map((b) => ({ ...b, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${v}>
        <summary>${y}</summary>
        <fieldset>
          <label>Type
            <select data-value=${d.type ?? "auto"}
              @change=${(_) => w({ type: H(_) })}>
              ${ye({ auto: "Automatique", ...Object.fromEntries(Object.entries(Pe).map(([_, g]) => [_, g.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${d.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([_, g]) => this.selector(
        g,
        { icon: {} },
        d[_],
        (A) => w({ [_]: typeof A == "string" ? A.trim() : void 0 }),
        () => p`<label>${g}<input .value=${G(d[_] ?? "")} placeholder="mdi:door"
                @change=${(A) => w({ [_]: H(A).trim() })}></label>`
      ))}
          ` : f}
          <label>Affichage
            <select data-value=${d.visibility ?? "always"}
              @change=${(_) => w({ visibility: H(_) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${y}`} aria-disabled=${String(m === 0)} @click=${() => k(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${y}`} aria-disabled=${String(m === t.length - 1)} @click=${() => k(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${y}`} @click=${() => a(t.filter((_) => _ !== d))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return this.category("Ouvertures", o, (d) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: d } }), p`
      ${o ? p`<fieldset aria-label="Ouvertures">
        ${this.picker(
      "Ajouter une ouverture",
      "opening",
      s ? e.openings?.items?.map((d) => d.entity) : t.map((d) => d.entity),
      !0,
      c,
      s,
      r,
      t.length ? u : void 0
    )}
        ${n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((d) => {
      const m = e.metrics?.[d.key], v = [...new Set(m?.entities)], w = pt(e, d) && B(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && v.length > 0 && v.every((_) => !l.has(_)), k = () => {
        const _ = m?.opening_icon && nt[m.opening_icon], g = v.map((x) => ({
          entity: x,
          type: "custom",
          icon: _ && _.closed || m?.icon?.trim() || d.inactiveIcon,
          open_icon: _ && _.open || m?.icon?.trim() || d.icon,
          visibility: m?.opening_visibility === "open" ? "open" : "always",
          legacy_group: d.key
        })), A = { ...e.metrics };
        delete A[d.key];
        const b = Ut(e), $ = (x) => {
          const C = x.legacy_group, E = !C || e.indicator_order?.includes("openings") && !e.indicator_order.includes(C);
          return b.indexOf(E ? "openings" : C) * 3 + (C === "doors" ? 0 : C === "windows" ? 1 : 2);
        }, S = [...t, ...g].sort((x, C) => $(x) - $(C)), M = {
          ...e,
          [d.field]: void 0,
          metrics: A,
          openings: { ...e.openings, items: S }
        };
        delete M[d.field], this.changeConfig(M);
      };
      return p`${this.renderMetric(e, d)}
              ${w ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${k}>Séparer : ${d.label}</button>` : f}`;
    })}
        </fieldset></details>` : f}
      </fieldset>` : f}
    `);
  }
  renderMetric(e, t) {
    const { key: n, label: s, field: o } = t, a = e.metrics?.[n], r = pt(e, t) && B(a) && a?.opening_visibility !== "hidden", h = a?.mode ?? "icon";
    return this.category(s, r, (l) => {
      const c = { ...a };
      l && (delete c.visible, c.mode === "hidden" && delete c.mode, c.opening_visibility === "hidden" && delete c.opening_visibility), this.changeConfig({ ...e, [o]: l, ...l && a ? { metrics: { ...e.metrics, [n]: c } } : {} });
    }, p`${r ? p`<fieldset aria-label=${s}>
      ${this.picker(s, t, a?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      <label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", H(l) === "open") : this.changeMetric(n, "opening_visibility", H(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${h !== "value" ? p`<details><summary>Avancé</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", H(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(nt).map(([l, c]) => p`<option value=${l}>${c.label}</option>`)}
                 </select>
               </label>` : f}
        ${a?.opening_icon ? f : this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${G(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", H(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : f}
    </fieldset>` : f}`);
  }
  precisionSelection(e) {
    return p`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(H(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => p`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return p`
      <label><input type="checkbox" .checked=${G(t)}
          @change=${(s) => n(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [re[0], re[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
    for (const [g, A] of Object.entries(this.hass?.entities ?? {})) {
      if (!g.startsWith("sensor.") || !A?.device_id || A.hidden || A.entity_category) continue;
      const b = N(this.hass?.states, g);
      (!b || !b.attributes.device_class && ["unknown", "unavailable"].includes(b.state)) && a.add(A.device_id);
    }
    const r = t.map((g) => It(this.hass, g, e.area).filter((A) => {
      const b = N(this.hass?.entities, A.id);
      if (!A.matching || b?.hidden || b?.entity_category) return !1;
      const $ = b?.device_id, S = N(this.hass?.devices, $);
      return $ && S && o.set($, S.name_by_user || S.name || $), !0;
    })), h = r.map((g) => g.filter((A) => !s || N(this.hass?.entities, A.id)?.device_id === s)), l = (g) => {
      const A = { ...e.metrics }, b = { ...e, metrics: A, ambient_device: g || void 0 };
      if (g) for (const [$, S] of t.entries()) {
        const M = r[$].filter((C) => N(this.hass?.entities, C.id)?.device_id === g).map((C) => C.id), x = A[S.key];
        A[S.key] = { ...x, entities: M.length === 1 && !a.has(g) ? M : [] }, b[S.field] = M.length > 0, M.length && !B(x) && (A[S.key] = { ...A[S.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(b);
    }, c = (g) => e[`show_${g}`] !== !1 && B(e.metrics?.[g]), u = e.history ?? {}, d = (g) => this.changeConfig({ ...e, history: { ...u, ...g } }), m = t.filter(({ key: g }) => c(g) && e.metrics?.[g]?.mode !== "console"), v = u.style && u.style !== "off" && m.some(({ key: g }) => u[g] !== !1), y = u.profile ?? "custom", w = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, k = e.background?.cozy && w[e.background.cozy], _ = (g, A) => {
      const [b, $] = ut(u, g);
      return p`${["min", "max"].map((S, M) => p`<label>${A} · ${M ? "maximum" : "minimum"} (${g === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${G(String(M ? $ : b))}
          @change=${(x) => {
        const C = x.target, E = C.valueAsNumber;
        if (!Number.isFinite(E) || (M ? E <= b : E >= $) || g === "humidity" && (E < 0 || E > 100)) {
          C.value = String(M ? $ : b), C.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), C.reportValidity(), C.setCustomValidity("");
          return;
        }
        d({ [`${g}_${S}`]: E });
      }}></label>`)}`;
    };
    return this.category("Ambiance intérieure", n, (g) => this.changeConfig({ ...e, ambient_enabled: g }), p`
      <fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(g) => l(H(g))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !o.has(s) ? p`<option value=${s}>Appareil indisponible</option>` : f}
          ${Array.from(o, ([g, A]) => p`<option value=${g}>${A}</option>`)}
        </select></label>
        ${t.map(({ key: g, field: A, label: b }, $) => {
      const S = e.metrics?.[g], M = S?.entities, x = h[$], C = M?.[0];
      return s && !x.length && !C ? f : p`${this.checkbox(`Afficher ${$ ? "l’humidité" : "la température"}`, c(g), (E) => {
        const q = { ...S };
        E && (delete q.visible, q.mode === "hidden" && delete q.mode), this.changeConfig({ ...e, [A]: E, ...S ? { metrics: { ...e.metrics, [g]: q } } : {} });
      })}
          ${c(g) && !(s && x.length === 1 && C === x[0].id) ? p`<label>${b}<select aria-label=${b} data-value=${C ?? (M || s ? "-" : "")}
            @change=${(E) => {
        const q = H(E);
        this.changeMetric(g, "entities", q === "-" ? [] : q ? [q] : void 0);
      }}>
            ${s ? f : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${C && !x.some((E) => E.id === C) ? p`<option value=${C}>${C} · à vérifier</option>` : f}
            ${x.map((E) => p`<option value=${E.id}>${E.local ? "Zone · " : ""}${E.label}</option>`)}
          </select></label>
          ${!C && s && a.has(s) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !C && (s ? x.length > 1 : !M && x.filter((E) => E.local).length > 1 && !Wt(t[$], N(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : f}` : f}`;
    })}
        ${m.some((g) => g.key === "temperature") ? p`
          ${this.checkbox(
      "Afficher la tendance thermique",
      (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
      (g) => this.changeMetric("temperature", "show_trend", g)
    )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : f}` : f}
        ${m.length ? p`<label>Historique graphique<select data-value=${u.style ?? "off"}
          @change=${(g) => d({ style: H(g) })}>${ye(ji)}</select></label>
          ${u.style && u.style !== "off" ? p`
            ${m.map(({ key: g, label: A }) => p`<div class="history-option">
              ${this.checkbox(`Historique · ${A}`, u[g] !== !1, (b) => d({ [g]: b }))}
              ${u[g] !== !1 && u.coloring !== "comfort" ? p`<input type="color" aria-label=${`Couleur · ${A}`} .value=${u[`${g}_color`] ?? Ui[g]}
                @input=${(b) => d({ [`${g}_color`]: H(b) })}>` : f}</div>`)}
          ` : f}
          ${v && Wi(u.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${u.width ?? "card"}
              @change=${(g) => d({ width: H(g) })}>${ye(Fi)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${u.layout ?? "overlay"}
              @change=${(g) => d({ layout: H(g) })}>${ye(Bi)}</select></label>
            ${this.checkbox("Différencier les courbes", !!u.differentiate, (g) => d({ differentiate: g }))}
          ` : f}
          ${v ? p`<label>Coloration<select data-value=${u.coloring ?? "fixed"}
            @change=${(g) => d({ coloring: H(g) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : f}
          ${this.checkbox("Colorer également les valeurs actuelles", !!u.color_values, (g) => d({ color_values: g }))}
          ${u.color_values || v && u.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${y} @change=${(g) => d({ profile: H(g) })}>
              ${Object.entries(ft).map(([g, [A]]) => p`<option value=${g}>${A}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${ut(u, "temperature").join(" à ")} °C · ${ut(u, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!u.profile && k ? p`<small>Suggestion d’après l’illustration : ${ft[k][0]}.</small>` : f}
            ${y === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: g }) => u.color_values || u[g] !== !1).map(({ key: g, label: A }) => _(g, A))}
            </fieldset></details>` : f}` : f}
          ${v ? p`
            <label>Période<select data-value=${u.period ?? 6} @change=${(g) => d({ period: Number(H(g)) })}>
              ${[3, 6, 12, 24].map((g) => p`<option value=${g}>${g} h</option>`)}</select></label>
            <label>Opacité · ${u.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(u.opacity ?? 42)}
              @input=${(g) => d({ opacity: Number(H(g)) })}></label>` : f}` : f}
      </fieldset>`);
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], o = !!s && s.enabled !== !1, a = s?.information ?? o, r = e.lighting ?? {}, h = e.climate ?? {}, l = je(h), c = (x) => {
      const C = { enabled: o, information: a, ...s, ...x };
      !n && !s && (C.auto_entity = !0);
      for (const E of Object.keys(C)) C[E] === void 0 && delete C[E];
      this.changeConfig({ ...e, [t]: C });
    }, u = wt(this.hass, e.area, "climate"), d = h.entity ?? (h.auto_entity && u.length === 1 ? u[0] : void 0), m = N(this.hass?.states, d), { modes: v, single: y, range: w, on: k, off: _ } = Sn(m), g = y || w, A = {
      band_icon: a && l.band_icon,
      band_name: a && l.band_name,
      band_targets: a && l.band_targets
    }, b = (x) => {
      const C = { ...A, ...x };
      c({ ...C, display: void 0, information: !0 });
    }, $ = oi(this.hass, e.area, r).map(({ id: x }) => An(N(this.hass?.states, x))), S = n ? p`
      ${this.picker(
      "Éclairage global",
      "light",
      r.global_entity ? [r.global_entity] : [],
      !1,
      (x) => c({ global_entity: x?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      r.entities,
      !0,
      (x) => c({ entities: x }),
      !0,
      r.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      h.entity ? [h.entity] : h.auto_entity ? void 0 : [],
      !1,
      (x) => c({ entity: x?.[0], auto_entity: x === void 0 })
    ), M = o || a;
    return this.category(
      n ? "Éclairage" : "Chauffage et climatisation",
      M,
      (x) => c({ information: x, enabled: !1, ...!n && x && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} }),
      p`
      <fieldset>
        ${S}
        ${n ? p`<label>Affichage<select data-value=${a ? r.display ?? "both" : "hidden"}
          @change=${(x) => c({
        information: H(x) !== "hidden",
        display: H(x) === "hidden" ? r.display : H(x)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox("Afficher l’icône du mode", A.band_icon, (x) => b({ band_icon: x }))}
          ${this.checkbox("Afficher le nom du mode", A.band_name, (x) => b({ band_name: x }))}
          ${g || A.band_targets || !m ? this.checkbox(
        "Afficher les consignes",
        A.band_targets,
        (x) => b({ band_targets: x })
      ) : f}
          ${A.band_icon || A.band_name || A.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!h.hide_icon_when_off,
        (x) => b({ hide_icon_when_off: x })
      ) : f}`}
        ${this.checkbox("Commandes", o, (x) => c({ enabled: x }))}
        ${o ? n ? p`
          ${Object.entries(sn).map(([x, C]) => {
        const E = x;
        return E === "show_power" || $.some((q) => q?.[E]) ? this.checkbox(
          C,
          r[E] !== !1,
          (q) => c({ [E]: q })
        ) : f;
      })}
          ${r.show_power !== !1 && (r.global_entity || a && $.length === 1) ? p`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(x) => c({ tap_details: H(x) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${r.tap_details ? f : this.checkbox(
        "Appui long : ouvrir les réglages",
        !r.disable_hold,
        (x) => c({ disable_hold: !x })
      )}` : f}
        ` : d ? p`
          ${Object.entries(on).map(([x, C]) => {
        const E = x;
        return E === "show_setpoint" && g || E === "show_turn_on" && k || E === "show_turn_off" && (_ || v?.includes("off")) ? this.checkbox(C, h[E] !== !1, (q) => c({ [E]: q })) : f;
      })}
          ${v?.some((x) => Object.hasOwn(Te, x)) ? p`<strong>Modes proposés</strong>` : f}
          ${Object.entries(Te).filter(([x]) => v?.includes(x)).map(([x, C]) => this.checkbox(
        C,
        h.modes?.[x] !== !1,
        (E) => c({ modes: { ...h.modes, [x]: E } })
      ))}
        ` : f : f}
        ${a ? p`
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(n ? ue : ve).map(([x, { label: C }]) => {
        if (n && x !== "power" && !$.some((P) => P?.[`show_${x}`]) || !n && (x === "target_temperature" && !g || !d || x === "current_temperature" && m?.attributes.current_temperature === void 0)) return f;
        const E = s?.readings ?? {}, q = N(E, x), I = (P) => c({ readings: { ...E, [x]: { ...q, ...P } } });
        return !n && (h.display || l.explicit) && x !== "current_temperature" ? f : p`${this.checkbox(C, B(q), (P) => I({ visible: P, mode: q?.mode === "hidden" ? void 0 : q?.mode }))}
                ${B(q) ? p`<label>Icône · ${C}
                  <input .value=${G(q?.icon ?? "")} placeholder="Par défaut"
                    @change=${(P) => I({ icon: H(P).trim() })}></label>` : f}`;
      })}
          </fieldset></details>
        ` : f}
      </fieldset>`
    );
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), o = n[s], a = e.scene ? Ht(e.scene) : e.url, r = (l) => t({
      ...e,
      zones: n.map((c, u) => u === s ? { ...c, ...l } : c)
    }), h = (l, c, u) => this.picker(l, "zone", c ? [c] : [], !1, (d) => {
      d?.[0] && u(d[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? tt(n.length, h("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : f}
        ${o ? p`
          <label>Zone active<select data-value=${s} @change=${(l) => {
      this.zoneIndex = Number(H(l)), this.requestUpdate();
    }}>${n.map((l, c) => p`<option value=${c}>${c + 1} · ${l.entity}</option>`)}</select></label>
          ${h("Entité de la zone", o.entity, (l) => r({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const c = l.currentTarget.getBoundingClientRect(), u = (d) => Math.min(100, Math.max(0, Math.round(d * 1e3) / 10));
      r({ x: u((l.clientX - c.left) / c.width), y: u((l.clientY - c.top) / c.height) });
    }}>
              <img alt="" src=${a ?? ""} referrerpolicy="no-referrer">
              ${n.map((l, c) => p`<b ?data-current=${c === s}
                style=${`left:${l.x}%;top:${l.y}%`}>${c + 1}</b>`)}
            </button>` : f}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, c]) => p`<label>${c} · ${o[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(o[l] ?? 100)}
                @input=${(u) => r({ [l]: u.target.valueAsNumber })}>
            </label>`)}
          ${o.layer ? f : p`
            ${o.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!o.dynamic,
      (l) => r({ dynamic: l })
    ) : f}
            <label>Teinte fixe ou de repli <input type="color" .value=${o.color ?? "#ffad56"}
              @change=${(l) => r({ color: H(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${G(o[l] ?? "")}
              @change=${(c) => {
      const u = c.target;
      u.setCustomValidity(!u.value || vt(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && r({ mask: void 0, layer: void 0, [l]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, c) => c !== s) })}>
            Supprimer cette zone</button>` : f}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (a, r = !1) => {
      const h = { ...e };
      r && (h.mode = a ? "immersive" : "standard");
      const l = { ...t };
      delete l.url, delete l.scene, delete l.cozy, r && t.cozy !== a?.cozy && delete l.sources, a || l.zones?.length ? h.background = { ...l, ...a } : delete h.background, this.changeConfig(h);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, o = t.cozy;
    return p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !o)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(Ne).map((a) => p`
            <button type="button" aria-pressed=${String(o === a)}
              @click=${() => n({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${bt(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : Ye[a][0]}
            </button>`) : f}
        </div>
        ${o ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Ne[o].map((a, r) => {
      if (Pt(o, r) === "binary_sensor") return f;
      const h = t.sources?.[r] || void 0, l = Pt(o, r), c = (d) => typeof d == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(d) && d.startsWith(`${l}.`), u = (d) => {
        const m = Ne[o].map((v, y) => t.sources?.[y] ?? "");
        m[r] = c(d) ? d : "", n({ ...t, sources: m });
      };
      return tt(`${o}-${r}`, this.picker(
        a,
        l,
        h ? [h] : [],
        !1,
        (d) => u(d?.[0]),
        !1
      ));
    })}` : f}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(Ye).map((a) => p`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => n({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${Ht(a)}
                  @error=${(r) => {
      r.target.hidden = !0;
    }}>${Ye[a][0]}
              </button>`) : f}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : f}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${G(t.url ?? "")}
            @input=${(a) => {
      const r = a.target;
      r.setCustomValidity(!r.value || tn(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
    }}
            @change=${(a) => {
      const r = a.target;
      r.reportValidity() && n(r.value ? { url: r.value } : void 0, !0);
    }}>
        </label>
        ${o || t.scene || t.url ? [
      ["x", "Position horizontale", 50],
      ["y", "Position verticale", 50],
      ["zoom", "Zoom", 100],
      ["shade", "Voile de contraste", o === "salon-rustique" ? 0 : 8],
      ["opacity", "Opacité de l’image", 100]
    ].map(([a, r, h]) => p`
          <label>${r} · ${t[a] ?? h} %
            <input type="range" min=${a === "zoom" ? 100 : 0} max=${a === "zoom" ? 300 : 100}
              .value=${String(t[a] ?? h)}
              @input=${(l) => n({ ...t, [a]: l.target.valueAsNumber })}>
          </label>`) : f}
        ${t.scene || t.url ? p`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (a) => n({ ...t, interactive: a })
    )}
          ${t.interactive === !1 ? f : this.zoneEditor(t, n)}
        ` : f}
      </fieldset>
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && He(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !dt(this.hass?.areas, e.area)), n = [...new Set(Ut(e, t).map((o) => jt(o) ? "openings" : o))], s = (o, a) => {
      if (a < 0 || a >= n.length || n[a] === o) return;
      const r = n.filter((h) => h !== o);
      r.splice(a, 0, o), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${_e(n, (o) => o, (o, a) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), jt(this.draggedGroup) || s(this.draggedGroup, a), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${De[o]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = o, r.dataTransfer?.setData("text/plain", De[o]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${De[o]}`} aria-disabled=${String(a === 0)}
                @click=${() => s(o, a - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${De[o]}`} aria-disabled=${String(a === n.length - 1)}
                @click=${() => s(o, a + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return f;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((c) => {
      const u = dt(t, c);
      return u ? [{ id: c, name: u }] : [];
    }).sort((c, u) => c.name.localeCompare(u.name)), s = e.area && !dt(t, e.area), { manual: o, ...a } = an, r = e.background, h = r?.sources?.[4], l = (c) => {
      const u = Ne["salon-rustique"].map((d, m) => m === 4 ? c : r?.sources?.[m] ?? "");
      this.changeConfig({ ...e, background: { ...r, sources: u } });
    };
    return p`
      <div class="fields">
        <details open>
        <summary>Général</summary><fieldset>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (c) => this.changeText("area", typeof c == "string" ? c : ""),
      () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(c) => this.changeText("area", H(c))}>
              <option value="">Aucune zone</option>
              ${s ? p`<option value=${e.area}>Zone indisponible</option>` : f}
              ${n.map(({ id: c, name: u }) => p`<option value=${c}>${u}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : f}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([c, u]) => this.checkbox(
      u,
      e[c] !== !1,
      (d) => this.changeConfig({ ...e, [c]: d })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${He(e)} @change=${(c) => this.changeConfig({
      ...e,
      room_icon: H(c)
    })}>${ye(ln)}</select>
        </label>
        ${He(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (c) => this.changeText("area_icon", typeof c == "string" ? c.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${G(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(c) => this.changeText("area_icon", H(c).trim())}>
          </label>`
    ) : f}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${G(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(c) => this.changeText("name", c.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${G(String(e.title_size ?? 24))}
              @change=${(c) => {
      const u = c.target;
      u.value && u.reportValidity() && this.changeConfig({ ...e, title_size: u.valueAsNumber });
    }}>
          </label>
        ` : f}

        ${!e.mode && !e.band && Me(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Ft}
          @change=${(c) => this.changeConfig({
      ...e,
      presentation: H(c)
    })}>
          ${ye(a)}
          ${e.presentation === "manual" ? p`<option value="manual">${o}</option>` : f}
        </select>` : f}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${Me(e)} @change=${(c) => {
      const u = H(c), d = e.background;
      this.changeConfig(u === "immersive" && !d?.cozy && !d?.url && !d?.scene ? { ...e, mode: u, background: { ...d, cozy: "salon" } } : { ...e, mode: u });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(c) => this.changeConfig({
      ...e,
      band: H(c)
    })}>${ye(rn)}</select>
        </label>
        ${Me(e) === "standard" ? p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(c) => this.changeConfig({
      ...e,
      illumination: H(c)
    })}>${ye(cn)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${G(String(e.illumination_intensity ?? 70))}
              @input=${(c) => this.changeConfig({
      ...e,
      illumination_intensity: c.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : f}
        ` : f}
        ${He(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (c) => this.changeConfig({ ...e, color_icon: c })
    ) : f}
        ${Me(e) === "immersive" ? this.gallery(e) : f}
        </fieldset></details>
        <details><summary>Équipements et informations</summary><fieldset>
          ${this.equipment(e, "lighting")}
          ${this.ambient(e)}
          ${this.renderOpenings(e)}
          ${this.equipment(e, "climate")}
          ${this.renderMetric(e, re[2])}
          ${Me(e) === "immersive" && r?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!h || this.advanced.has("fire"), (c) => {
      c ? this.advanced.add("fire") : (this.advanced.delete("fire"), l("")), this.requestUpdate();
    }, p`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      h ? [h] : [],
      !1,
      (c) => l(c?.[0] ?? ""),
      !1
    )}</fieldset>`) : f}
        </fieldset></details>
        <details><summary>Réglages avancés</summary><fieldset>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (c) => this.changeConfig({ ...e, show_more: c }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          ${e.ambient_enabled !== !1 ? [re[0], re[1]].map(({ field: c, key: u, label: d }) => {
      const m = e.metrics?.[u];
      if (e[c] === !1 || !B(m)) return f;
      const v = m?.mode === "icon" || !m?.mode && u === "humidity";
      return p`<strong>${d}</strong>
              ${u === "temperature" ? this.precisionSelection(m?.precision) : f}
              ${this.checkbox(`Icône · ${d}`, v, (y) => this.changeMetric(u, "mode", y ? "icon" : "value"))}
              ${v ? this.selector(
        `Icône personnalisée · ${d}`,
        { icon: {} },
        m?.icon,
        (y) => this.changeMetric(u, "icon", typeof y == "string" ? y : void 0),
        () => p`<label>Icône personnalisée · ${d}<input .value=${G(m?.icon ?? "")}
                  @change=${(y) => this.changeMetric(u, "icon", H(y))}></label>`
      ) : f}`;
    }) : f}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [pn, xe`
    .order-name { line-height:44px; padding-right:120px; overflow-wrap:anywhere }
    .history-option { display:grid; grid-template-columns:1fr 52px; align-items:center }
    .history-option input[type=color] { padding:2px; height:36px }
    .category > details { border:none; border-radius:10px; background:color-mix(in srgb,currentColor 4%,transparent) }
    .category summary { font-weight:550 }
    .category-toggle input[type=checkbox] { appearance:none; width:32px; height:18px; border-radius:12px;
      background:var(--noctis-muted); padding:3px; cursor:pointer }
    .category-toggle input:checked { background:var(--noctis-focus) }
    .category-toggle input::before { display:block; content:""; width:12px; height:12px; background:white; border-radius:50% }
    .category-toggle input:checked::before { transform:translateX(14px) }
    .fields > details[open] > summary { color:var(--noctis-focus) }
    .fields > details { border-radius:12px }
    label:has(input[type=checkbox]) { min-height:36px; display:flex; align-items:center; gap:6px }
    .fields fieldset { gap:10px }
    .fields details, .fields fieldset, .fields label, .fields select { max-width:100%; box-sizing:border-box }
    .fields > details > summary { font-weight:600; padding:14px }
    .picker { display:grid; gap:6px; min-width:0 }
    .chosen { display:flex; align-items:center; justify-content:space-between; overflow-wrap:anywhere }
    .opening-entry summary { overflow-wrap:anywhere }
    .opening-actions { display:flex; gap:4px; flex-wrap:wrap }
    .indicator-order { list-style:none; padding:6px; margin:0 }
    .indicator-order li { position:relative; margin-block:4px }
    .indicator-order li > span { position:absolute; right:96px; top:0; cursor:grab; line-height:44px }
    .indicator-order li > button { position:absolute; top:0; right:48px }
    .indicator-order li > button:last-child { right:0 }
    .indicator-order summary { padding-inline-end:116px; overflow-wrap:anywhere }
    .indicator-order fieldset summary { padding-inline-end:8px }
    label, .picker, .fields, .chosen { min-inline-size:0 }
    input[type=checkbox] { accent-color:var(--noctis-focus); width:18px; height:18px; vertical-align:middle }
    button,select { min-height:44px }
    .indicator-order button { min-width:44px; min-height:44px; margin-inline-start:4px }
    .indicator-order button[aria-disabled=true] { opacity:.55 }
    .category { position:relative }
    .category > details > summary { padding-inline-start:46px; min-height:44px; align-content:center; box-sizing:border-box }
    .category > .category-toggle { position:absolute; inset-inline-start:0; top:0; width:44px; height:44px;
      display:grid; place-items:center; z-index:1; cursor:pointer }
    .category-toggle input { width:20px; height:20px; margin:0 }
    .gallery img[hidden] { display:none }
    .zones .placement { position:relative; padding:0; border:0; overflow:hidden; cursor:crosshair }
    .placement img { width:100%; display:block }
    .placement b { position:absolute; transform:translate(-50%,-50%); background:#102037; border:1px solid white;
      color:white; width:22px; line-height:22px; border-radius:50% }
    .placement b[data-current] { color:#16121b; background:#ffbe72 }
    .gallery { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,100px),1fr)); gap:6px }
    .gallery img { display:block; width:100%; aspect-ratio:16/9; object-fit:cover; border-radius:5px; margin-bottom:5px }
    .gallery button { font-size:12px; cursor:pointer }
    .gallery [aria-pressed=true] { box-shadow:inset 0 0 0 2px var(--noctis-focus) }
    :host {
      display: block;
    }
    .fields, .control {
      display: grid;
      gap: 8px;
    }
    select, input:not([type="checkbox"]), button {
      box-sizing: border-box;
      min-inline-size: 0;
      border: 1px solid var(--noctis-border);
      border-radius: 6px;
      padding: 8px;
      background: var(--noctis-input-surface);
      color: inherit;
      font: inherit;
    }
    select, input:not([type="checkbox"]) {
      inline-size: 100%;
    }
    :focus-visible {
      outline: 2px solid var(--noctis-focus);
      outline-offset: 2px;
    }
    fieldset {
      display: grid;
      gap: 8px;
      margin: 0;
      min-inline-size: 0;
      border: 0;
      padding: 8px;
    }
    details {
      min-inline-size: 0;
      border: 1px solid var(--noctis-border);
      border-radius: 6px;
    }
    summary {
      padding: 8px;
      cursor: pointer;
    }
    .sr-only {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: clip;
      clip-path: inset(50%);
    }
    .selected {
      padding: 0;
      margin: 0;
      list-style: none;
    }
    .selected li {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      overflow-wrap: anywhere;
    }
    small {
      color: var(--noctis-muted);
    }
  `];
}
customElements.get(Lt) || customElements.define(Lt, no);
customElements.get(it) || customElements.define(it, io);
const Di = window.customCards ??= [];
Di.some(({ type: i }) => i === it) || Di.push({
  type: it,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
