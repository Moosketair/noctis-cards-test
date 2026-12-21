function D(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function I(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function ot(i, e) {
  const t = I(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Mn(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const dt = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function at(i, e) {
  const t = i.profile ?? "custom", [, n, s] = dt[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? s] : [n, s];
}
function Ri(i, e) {
  return i === "temperature" ? e ? ["#1854ba", "#096934", "#bc2727"] : ["#599aff", "#68df81", "#ff6860"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function Ni(i, e, t) {
  const n = at(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function Cn(i, e, t, n, s) {
  const o = Number(t), a = Ni(i, e, n);
  if (!(!t.trim() || !Number.isFinite(o) || !a))
    return Ri(e, s)[o < a[0] - 1e-9 ? 0 : o > a[1] + 1e-9 ? 2 : 1];
}
function zn(i, e, t, n) {
  const s = Ni(i, e, t.unit);
  if (!s) return;
  const [o, a] = s.map((c, h) => c < t.lo - 1e-9 || !h && c <= t.lo + 1e-9 ? 1 : c > t.hi + 1e-9 || h && c >= t.hi - 1e-9 ? 0 : 0.5 - (c - t.middle) / t.range * 0.68), [r, u, l] = Ri(e, n);
  return [{ offset: a, color: l }, { offset: a, color: u }, { offset: o, color: u }, { offset: o, color: r }];
}
const Pi = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Di = { temperature: "#ffb54d", humidity: "#54baff" }, Hi = { card: "Toute la carte", indicators: "Derrière les informations" }, Li = { overlay: "Superposées", split: "Haut et bas" };
function En(i) {
  if (i !== void 0) {
    if (!D(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(Pi, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(dt, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(Hi, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(Li, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function ji(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function Ui(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function Tn(i, e, t, n, s) {
  const o = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (c, h, d) => `${(Number(h) * e / 1e3).toFixed(2)} ${(Number(d) * t / 100).toFixed(2)}`), [a, r] = o.slice(o.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: o, x: a, y: r };
  const u = s.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const c of o.match(/M[^M]+/g) ?? []) {
    u.setAttribute("d", c);
    const h = u.getTotalLength(), d = Math.min(120, Math.floor(h / 8));
    if (!d) {
      l.push(c);
      continue;
    }
    for (let m = 0; m < d; m++) {
      const y = u.getPointAtLength((m + 0.5) * h / d);
      l.push(Ui(y.x, y.y, 1.35));
    }
  }
  return { trace: l.join(""), x: a, y: r };
}
function On(i, e, t, n, s, o) {
  const a = n * 36e5, r = t - a, u = [];
  let l = [], c = -1 / 0;
  for (const w of i) {
    if (!D(w) || typeof w.lu != "number" || !Number.isFinite(w.lu)) return "";
    const A = w.lu * 1e3;
    if (A <= c || A > t + 1) return "";
    c = A;
    const k = typeof w.s == "string" && w.s.trim() ? Number(w.s) : NaN;
    if (!Number.isFinite(k) || !D(w.a) || w.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || u.push(l), A <= r && (l.length = 0), l.push([Math.max(r, A), k]);
  }
  l.length && l.at(-1)[1] === s && c < t && l.push([t, s]);
  const h = u.filter((w) => w.length > 1).slice(-48);
  if (!h.length) return "";
  let d = 1 / 0, m = -1 / 0;
  for (const w of h) for (const [, A] of w)
    d = Math.min(d, A), m = Math.max(m, A);
  const y = Math.max(m - d, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  o?.({ middle: (d + m) / 2, range: y, unit: e, lo: d, hi: m });
  const b = Math.floor(144 / h.length);
  return h.map((w) => {
    const A = Math.min(w.length, b), k = Array.from({ length: A }, (v, $) => {
      const [M, z] = w[Math.round($ * (w.length - 1) / (A - 1))], x = Math.round((M - r) / a * 1e4) / 10, E = Math.round(500 - (z - (d + m) / 2) / y * 680) / 10;
      return { x, y: E };
    }), g = (v) => {
      const $ = k[v], M = k[v + 1];
      return $ && M && $.x < M.x ? (M.y - $.y) / (M.x - $.x) : 0;
    }, S = (v) => {
      const $ = g(v - 1), M = g(v);
      return $ * M > 0 ? Math.sign($) * Math.min(Math.abs($), Math.abs(M)) : 0;
    };
    return k.map(({ x: v, y: $ }, M) => {
      if (!M) return `M${v} ${$}`;
      const z = k[M - 1], x = (v - z.x) / 3;
      return `C${(z.x + x).toFixed(2)} ${(z.y + x * S(M - 1)).toFixed(2)} ${(v - x).toFixed(2)} ${($ - x * S(M)).toFixed(2)} ${v} ${$}`;
    }).join("");
  }).join("");
}
const rt = globalThis, Gt = rt.ShadowRoot && (rt.ShadyCSS === void 0 || rt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Zt = /* @__PURE__ */ Symbol(), ni = /* @__PURE__ */ new WeakMap();
let Fi = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Zt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Gt && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = ni.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ni.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const le = (i) => new Fi(typeof i == "string" ? i : i + "", void 0, Zt), ye = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, o) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[o + 1], i[0]);
  return new Fi(t, i, Zt);
}, qn = (i, e) => {
  if (Gt) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = rt.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, si = Gt ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return le(t);
})(i) : i;
const { is: In, defineProperty: Rn, getOwnPropertyDescriptor: Nn, getOwnPropertyNames: Pn, getOwnPropertySymbols: Dn, getPrototypeOf: Hn } = Object, vt = globalThis, oi = vt.trustedTypes, Ln = oi ? oi.emptyScript : "", jn = vt.reactiveElementPolyfillSupport, We = (i, e) => i, qt = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Ln : null;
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
} }, Bi = (i, e) => !In(i, e), ai = { attribute: !0, type: String, converter: qt, reflect: !1, useDefault: !1, hasChanged: Bi };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), vt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Te = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ai) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && Rn(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: o } = Nn(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? ai;
  }
  static _$Ei() {
    if (this.hasOwnProperty(We("elementProperties"))) return;
    const e = Hn(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(We("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(We("properties"))) {
      const t = this.properties, n = [...Pn(t), ...Dn(t)];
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
      for (const s of n) t.unshift(si(s));
    } else e !== void 0 && t.push(si(e));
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
    return qn(e, this.constructor.elementStyles), e;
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
      const o = (n.converter?.toAttribute !== void 0 ? n.converter : qt).toAttribute(t, n.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = n.getPropertyOptions(s), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : qt;
      this._$Em = s;
      const r = a.fromAttribute(t, o.type);
      this[s] = r ?? this._$Ej?.get(s) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, o) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (o = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? Bi)(o, t) || n.useDefault && n.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
Te.elementStyles = [], Te.shadowRootOptions = { mode: "open" }, Te[We("elementProperties")] = /* @__PURE__ */ new Map(), Te[We("finalized")] = /* @__PURE__ */ new Map(), jn?.({ ReactiveElement: Te }), (vt.reactiveElementVersions ??= []).push("2.1.2");
const Jt = globalThis, ri = (i) => i, ht = Jt.trustedTypes, li = ht ? ht.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Wi = "$lit$", be = `lit$${Math.random().toFixed(9).slice(2)}$`, Vi = "?" + be, Un = `<${Vi}>`, Me = document, Ge = () => Me.createComment(""), Ze = (i) => i === null || typeof i != "object" && typeof i != "function", Kt = Array.isArray, Fn = (i) => Kt(i) || typeof i?.[Symbol.iterator] == "function", St = `[ 	
\f\r]`, Fe = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ci = /-->/g, di = />/g, _e = RegExp(`>|${St}(?:([^\\s"'>=/]+)(${St}*=${St}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), hi = /'/g, ui = /"/g, Gi = /^(?:script|style|textarea|title)$/i, Zi = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = Zi(1), Mt = Zi(2), Q = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), pi = /* @__PURE__ */ new WeakMap(), Ae = Me.createTreeWalker(Me, 129);
function Ji(i, e) {
  if (!Kt(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return li !== void 0 ? li.createHTML(e) : e;
}
const Bn = (i, e) => {
  const t = i.length - 1, n = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Fe;
  for (let r = 0; r < t; r++) {
    const u = i[r];
    let l, c, h = -1, d = 0;
    for (; d < u.length && (a.lastIndex = d, c = a.exec(u), c !== null); ) d = a.lastIndex, a === Fe ? c[1] === "!--" ? a = ci : c[1] !== void 0 ? a = di : c[2] !== void 0 ? (Gi.test(c[2]) && (s = RegExp("</" + c[2], "g")), a = _e) : c[3] !== void 0 && (a = _e) : a === _e ? c[0] === ">" ? (a = s ?? Fe, h = -1) : c[1] === void 0 ? h = -2 : (h = a.lastIndex - c[2].length, l = c[1], a = c[3] === void 0 ? _e : c[3] === '"' ? ui : hi) : a === ui || a === hi ? a = _e : a === ci || a === di ? a = Fe : (a = _e, s = void 0);
    const m = a === _e && i[r + 1].startsWith("/>") ? " " : "";
    o += a === Fe ? u + Un : h >= 0 ? (n.push(l), u.slice(0, h) + Wi + u.slice(h) + be + m) : u + be + (h === -2 ? r : m);
  }
  return [Ji(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Je {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let o = 0, a = 0;
    const r = e.length - 1, u = this.parts, [l, c] = Bn(e, t);
    if (this.el = Je.createElement(l, n), Ae.currentNode = this.el.content, t === 2 || t === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (s = Ae.nextNode()) !== null && u.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const h of s.getAttributeNames()) if (h.endsWith(Wi)) {
          const d = c[a++], m = s.getAttribute(h).split(be), y = /([.?@])?(.*)/.exec(d);
          u.push({ type: 1, index: o, name: y[2], strings: m, ctor: y[1] === "." ? Vn : y[1] === "?" ? Gn : y[1] === "@" ? Zn : yt }), s.removeAttribute(h);
        } else h.startsWith(be) && (u.push({ type: 6, index: o }), s.removeAttribute(h));
        if (Gi.test(s.tagName)) {
          const h = s.textContent.split(be), d = h.length - 1;
          if (d > 0) {
            s.textContent = ht ? ht.emptyScript : "";
            for (let m = 0; m < d; m++) s.append(h[m], Ge()), Ae.nextNode(), u.push({ type: 2, index: ++o });
            s.append(h[d], Ge());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Vi) u.push({ type: 2, index: o });
      else {
        let h = -1;
        for (; (h = s.data.indexOf(be, h + 1)) !== -1; ) u.push({ type: 7, index: o }), h += be.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const n = Me.createElement("template");
    return n.innerHTML = e, n;
  }
}
function He(i, e, t = i, n) {
  if (e === Q) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const o = Ze(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = He(i, s._$AS(i, e.values), s, n)), e;
}
class Wn {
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
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? Me).importNode(t, !0);
    Ae.currentNode = s;
    let o = Ae.nextNode(), a = 0, r = 0, u = n[0];
    for (; u !== void 0; ) {
      if (a === u.index) {
        let l;
        u.type === 2 ? l = new Le(o, o.nextSibling, this, e) : u.type === 1 ? l = new u.ctor(o, u.name, u.strings, this, e) : u.type === 6 && (l = new Jn(o, this, e)), this._$AV.push(l), u = n[++r];
      }
      a !== u?.index && (o = Ae.nextNode(), a++);
    }
    return Ae.currentNode = Me, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class Le {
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
    e = He(this, e, t), Ze(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== Q && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Fn(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && Ze(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Me.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Je.createElement(Ji(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const o = new Wn(s, this), a = o.u(this.options);
      o.p(t), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = pi.get(e.strings);
    return t === void 0 && pi.set(e.strings, t = new Je(e)), t;
  }
  k(e) {
    Kt(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const o of e) s === t.length ? t.push(n = new Le(this.O(Ge()), this.O(Ge()), this, this.options)) : n = t[s], n._$AI(o), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = ri(e).nextSibling;
      ri(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class yt {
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
    if (o === void 0) e = He(this, e, t, 0), a = !Ze(e) || e !== this._$AH && e !== Q, a && (this._$AH = e);
    else {
      const r = e;
      let u, l;
      for (e = o[0], u = 0; u < o.length - 1; u++) l = He(this, r[n + u], t, u), l === Q && (l = this._$AH[u]), a ||= !Ze(l) || l !== this._$AH[u], l === f ? e = f : e !== f && (e += (l ?? "") + o[u + 1]), this._$AH[u] = l;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Vn extends yt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class Gn extends yt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class Zn extends yt {
  constructor(e, t, n, s, o) {
    super(e, t, n, s, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = He(this, e, t, 0) ?? f) === Q) return;
    const n = this._$AH, s = e === f && n !== f || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, o = e !== f && (n === f || s);
    s && this.element.removeEventListener(this.name, this, n), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Jn {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    He(this, e);
  }
}
const Kn = { I: Le }, Yn = Jt.litHtmlPolyfillSupport;
Yn?.(Je, Le), (Jt.litHtmlVersions ??= []).push("3.3.3");
const Xn = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const o = t?.renderBefore ?? null;
    n._$litPart$ = s = new Le(e.insertBefore(Ge(), o), o, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const Yt = globalThis;
let Ne = class extends Te {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Xn(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return Q;
  }
};
Ne._$litElement$ = !0, Ne.finalized = !0, Yt.litElementHydrateSupport?.({ LitElement: Ne });
const Qn = Yt.litElementPolyfillSupport;
Qn?.({ LitElement: Ne });
(Yt.litElementVersions ??= []).push("4.2.2");
const ge = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, $t = (i) => (...e) => ({ _$litDirective$: i, values: e });
let wt = class {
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
const Ki = "important", es = " !" + Ki, X = $t(class extends wt {
  constructor(i) {
    if (super(i), i.type !== ge.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const o = typeof s == "string" && s.endsWith(es);
        n.includes("-") || o ? t.setProperty(n, o ? s.slice(0, -11) : s, o ? Ki : "") : t[n] = s;
      }
    }
    return Q;
  }
});
const { I: ts } = Kn, mi = (i) => i, is = (i) => i.strings === void 0, fi = () => document.createComment(""), Be = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const o = n.insertBefore(fi(), s), a = n.insertBefore(fi(), s);
    t = new ts(o, a, i, i.options);
  } else {
    const o = t._$AB.nextSibling, a = t._$AM, r = a !== i;
    if (r) {
      let u;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (u = i._$AU) !== a._$AU && t._$AP(u);
    }
    if (o !== s || r) {
      let u = t._$AA;
      for (; u !== o; ) {
        const l = mi(u).nextSibling;
        mi(n).insertBefore(u, s), u = l;
      }
    }
  }
  return t;
}, xe = (i, e, t = i) => (i._$AI(e, t), i), ns = {}, Xt = (i, e = ns) => i._$AH = e, ss = (i) => i._$AH, Ct = (i) => {
  i._$AR(), i._$AA.remove();
};
const Ke = $t(class extends wt {
  constructor() {
    super(...arguments), this.key = f;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Xt(i), this.key = e), t;
  }
}), Oe = {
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
function It(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function ut(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function os(i, e = []) {
  return Oe[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: ut(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: ut(i, n) }
  }] : []);
}
function pt(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function as(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!D(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !pt(e.mask, !0) || e.layer !== void 0 && !pt(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function rs(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((a) => Math.round(a * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [a, r] = s, u = 1 - a - r, l = [3.2406 * a - 1.5372 * r - 0.4986 * u, -0.9689 * a + 1.8758 * r + 0.0415 * u, 0.0557 * a - 0.204 * r + 1.057 * u], c = Math.max(...l);
    if (c > 0) return `rgb(${l.map((h) => Math.round(255 * Math.max(0, h / c) ** (1 / 2.2))).join(",")})`;
  }
  const o = i.color_temp_kelvin;
  if (typeof o == "number" && Number.isFinite(o) && o > 0) {
    const a = Math.max(0, Math.min(1, (o - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + a * 119)},${Math.round(52 + a * 203)})`;
  }
  return e;
}
function it(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const o = e.attributes, a = Array.isArray(o.supported_color_modes) ? o.supported_color_modes : [o.color_mode], r = a.some((h) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(h)), u = o.brightness, l = r && typeof u == "number" && Number.isFinite(u) ? Math.max(0, Math.min(255, u)) / 255 : 1, c = a.some((h) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(h));
  return { power: s * l, color: i.dynamic && c ? rs(o, t) : t };
}
function ls(i, e) {
  const t = new Set(i.map((u) => u.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (u) => {
    const l = I(n, u)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((c) => typeof c == "string") : [];
  }, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function r(u) {
    const l = o.get(u);
    if (l) return l;
    const c = [u], h = new Set(c), d = /* @__PURE__ */ new Set();
    for (; c.length; ) {
      const y = c.pop(), b = s(y);
      b.length || d.add(y);
      for (const w of b)
        h.has(w) || (h.add(w), c.push(w));
    }
    h.delete(u);
    const m = { seen: h, leaves: d };
    return o.set(u, m), m;
  }
  return i.map((u) => {
    const l = I(n, u.entity);
    if (l?.state !== "on" || !s(u.entity).length) return it(u, l);
    const { seen: c, leaves: h } = r(u.entity), d = new Set(h);
    for (const y of c)
      if (t.has(y))
        for (const b of r(y).leaves) d.delete(b);
    for (const y of d)
      a.has(y) ? d.delete(y) : a.add(y);
    if (d.size === h.size) return it(u, l);
    let m = it(u);
    for (const y of d) {
      const b = it(u, I(n, y));
      b.power > m.power && (m = b);
    }
    return m;
  });
}
function T(i, e, t, n, s, o = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${o}"/>`;
}
const V = "#101426", te = "url(#oak)", ie = "url(#cloth)", Rt = "url(#sky)", mt = (i) => T(i, 312, 10, 82, V), gi = mt(352) + mt(676) + T(335, 299, 369, 17, te), bi = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', vi = (i) => T(i, 253, 77, 60, ie, 14), Ee = (i) => mt(i + 5) + mt(i + 86) + T(i, 259, 100, 79, ie, 22), cs = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + T(128, 306, 74, 87, te, 21), ds = T(385, 0, 3, 104, V) + T(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${V}"/>`, zt = Array.from({ length: 5 }, (i, e) => T(300 + e * 58, 130, 56, 160, ie)).join(""), nt = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${V}" stroke="#637189" stroke-width="8"/>`, hs = [0, 1, 2].map((i) => T(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, te) + T(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, V)).join(""), Ve = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", T(302, 228, 400, 149, ie, 34) + vi(343) + vi(580) + T(282, 293, 445, 83, V, 24) + T(329, 309, 351, 35, ie, 13) + T(449, 363, 83, 55, V) + T(382, 355, 214, 15, te, 8)],
  cuisine: ["Cuisine", zt + T(276, 54, 347, 127, te) + T(280, 181, 339, 4, "#ffcb81") + bi + T(245, 274, 482, 112, te) + T(230, 268, 510, 13, "#bdb7b7") + T(325, 293, 126, 87, V) + T(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Ee(305) + Ee(588) + gi + Ee(394) + T(485, 239, 42, 60, te, 20) + T(496, 224, 19, 25, te)],
  chambre: ["Chambre", T(264, 188, 358, 183, te, 34) + T(280, 235, 152, 74, "#e1c4ab", 24) + T(447, 235, 151, 74, "#bcaeae", 24) + T(245, 286, 479, 109, ie, 27) + T(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", gi + T(511, 233, 19, 68, V) + T(411, 147, 222, 130, V, 9) + T(417, 153, 210, 115, Rt) + Ee(379) + T(368, 227, 122, 98, ie, 19)],
  bains: ["Salle de bains", zt + bi + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${ie}"/>` + T(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", zt + T(349, 203, 117, 139, "#c2cad4", 14) + T(389, 311, 98, 79, ie, 10) + T(353, 283, 229, 77, "#a4adbf", 38) + T(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", T(288, 187, 403, 202, ie) + T(271, 171, 437, 22, te) + nt(391, 300) + nt(586, 300) + T(299, 201, 380, 22, V) + T(479, 111, 77, 60, ie, 14)],
  garage: ["Garage", T(232, 56, 493, 335, V) + Array.from({ length: 6 }, (i, e) => T(240, 65 + e * 50, 478, 47, ie)).join("") + nt(357, 345) + nt(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + T(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", T(311, 48, 203, 342, te) + T(470, 211, 31, 8, "#f4c985") + T(536, 306, 159, 82, V) + T(523, 291, 184, 20, te)],
  couloir: ["Couloir", hs + T(398, 125, 125, 195, Rt) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", T(0, 247, 800, 9, V) + Array.from({ length: 10 }, (i, e) => T(20 + e * 80, 251, 5, 120, V)).join("") + Ee(290) + Ee(579) + T(470, 304, 10, 95, V) + T(409, 299, 134, 11, te)]
}, yi = /* @__PURE__ */ new Map();
function Nt(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = yi.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (o, a) => T(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + T(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${T(0, 0, 800, 450, Rt)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : T(-117, -240, 635, 611, "url(#wall)") + T(532, 0, 10, 375, V) + T(738, 0, 14, 375, V)}
    ${T(0, 368, 800, 83, V)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${cs}${Ve[i][1]}${ds}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return yi.set(i, s), s;
}
function Yi(i, e = !1) {
  if (pt(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function us(i) {
  if (i === void 0) return;
  if (!D(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Ve, i.scene) || i.url !== void 0) || i.url !== void 0 && !Yi(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(Oe, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${It(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (as(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function ps(i, e) {
  const t = i.cozy ? ut(i.cozy) : i.scene ? Nt(i.scene) : i.url;
  if (!t) return f;
  const n = i.x ?? 50, s = i.y ?? 50;
  return Ke(t, p`<div class="scene" aria-hidden="true" style=${X({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${X({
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
    const r = e[a], u = o.mask ?? o.layer, l = u ? `url("${u}")` : void 0;
    return p`<div class="emitter" data-kind=${o.layer ? "layer" : o.mask ? "mask" : "halo"}
          style=${X({
      left: `${o.x}%`,
      top: `${o.y}%`,
      width: `${o.extent}%`,
      height: `${o.extent}%`,
      transform: u ? `translate(-${o.anchor_x ?? 50}%,-${o.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: o.mask ? l : void 0,
      backgroundImage: o.layer ? l : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const ms = ye`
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
`, fs = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, gs = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function U(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function ae(i) {
  return U(i) && i?.mode !== "console";
}
function Xi(i, e) {
  if (!D(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(fs, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(gs, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Ce = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Qi = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, en = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, re = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, pe = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function Pe(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function De(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function bs(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, o, a] of [
    [e, Qi, re, "Éclairages"],
    [t, en, pe, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!D(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (n.readings !== void 0) {
        if (!D(n.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [r, u] of Object.entries(n.readings)) {
          if (!Object.hasOwn(o, r)) throw new Error(`Information inconnue : ${r}.`);
          Xi(u, r);
        }
      }
    }
  if (D(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !De("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !De("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (D(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !De("climate", t.entity) || t.modes !== void 0 && (!D(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(Ce, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const Ye = "noctis-room-card", $i = `custom:${Ye}`, Pt = "noctis-room-card-editor", ne = [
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
], tn = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, nn = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, sn = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, on = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, Xe = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, vs = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, qe = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Xe.garage
};
function Qt(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const Ie = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, ys = ne.filter((i) => "coverClasses" in i);
function an(i) {
  return ys.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function Dt(i) {
  return i === "doors" || i === "windows";
}
const wi = Object.keys(Ie);
function Ht(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...wi.slice(0, -2), "lighting", "climate"] : wi;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function ke(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Re(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Lt = "auto", $s = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function Qe(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function rn(i) {
  if (!D(i) || i.type !== $i)
    throw new Error(`Type de carte attendu : ${$i}.`);
  if (En(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const s of ["name", "area", "area_icon", "ambient_device"])
    if (i[s] != null && typeof i[s] != "string")
      throw new Error(`Le champ ${s} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(tn, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const s of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...ne.map(({ field: o }) => o)])
    if (i[s] !== void 0 && typeof i[s] != "boolean")
      throw new Error(`Le champ ${s} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!D(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const s of ne) {
      const o = i.metrics[s.key];
      if (o === void 0) continue;
      if (!D(o)) throw new Error(`Réglages invalides : ${s.label}.`);
      if (Xi(o, s.label), o.opening_icon !== void 0 && (s.key !== "doors" && s.key !== "windows" || typeof o.opening_icon != "string" || !Object.hasOwn(Xe, o.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${s.label}.`);
      if (o.opening_visibility !== void 0 && (!("coverClasses" in s) || typeof o.opening_visibility != "string" || !Object.hasOwn(vs, o.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${s.label}.`);
      if (o.active_only !== void 0 && (s.key !== "presence" || typeof o.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (o.show_trend !== void 0 && (s.key !== "temperature" || typeof o.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${s.label}.`);
      if (ln(s) && o.precision !== void 0 && (typeof o.precision != "number" || !Number.isInteger(o.precision) || o.precision < 0 || o.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = o.entities;
      if (a !== void 0 && (!Array.isArray(a) || s.domain === "sensor" && a.length > 1 || a.some((r) => typeof r != "string" || !$s.test(r) || !Qe(s, r))))
        throw new Error(`Sélection d’entités invalide : ${s.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!D(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const s = /* @__PURE__ */ new Set();
      for (const o of e.items) {
        if (!D(o) || !Qt(o.entity) || s.has(o.entity) || o.type !== void 0 && (typeof o.type != "string" || o.type !== "auto" && o.type !== "custom" && !Object.hasOwn(qe, o.type)) || o.visibility !== void 0 && o.visibility !== "always" && o.visibility !== "open" || o.legacy_group !== void 0 && o.legacy_group !== "doors" && o.legacy_group !== "windows" || [o.icon, o.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        s.add(o.entity);
      }
    }
  }
  if (bs(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((s) => typeof s != "string" || !Object.hasOwn(Ie, s)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(nn, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(sn, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(on, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (us(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i };
  t.history?.style === "wave" && (t.history = { ...t.history, style: "fine" });
  const n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function ln(i) {
  return i.key === "temperature";
}
function ws(i) {
  return ne.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return lt(i, e) && U(t) && t?.opening_visibility !== "hidden";
  });
}
function _i(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function lt(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const xi = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) n.set(i[s], s);
  return n;
}, ve = $t(class extends wt {
  constructor(i) {
    if (super(i), i.type !== ge.CHILD) throw Error("repeat() can only be used in text expressions");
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
    const s = ss(i), { values: o, keys: a } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = a, o;
    const r = this.ut ??= [], u = [];
    let l, c, h = 0, d = s.length - 1, m = 0, y = o.length - 1;
    for (; h <= d && m <= y; ) if (s[h] === null) h++;
    else if (s[d] === null) d--;
    else if (r[h] === a[m]) u[m] = xe(s[h], o[m]), h++, m++;
    else if (r[d] === a[y]) u[y] = xe(s[d], o[y]), d--, y--;
    else if (r[h] === a[y]) u[y] = xe(s[h], o[y]), Be(i, u[y + 1], s[h]), h++, y--;
    else if (r[d] === a[m]) u[m] = xe(s[d], o[m]), Be(i, s[h], s[d]), d--, m++;
    else if (l === void 0 && (l = xi(a, m, y), c = xi(r, h, d)), l.has(r[h])) if (l.has(r[d])) {
      const b = c.get(a[m]), w = b !== void 0 ? s[b] : null;
      if (w === null) {
        const A = Be(i, s[h]);
        xe(A, o[m]), u[m] = A;
      } else u[m] = xe(w, o[m]), Be(i, s[h], w), s[b] = null;
      m++;
    } else Ct(s[d]), d--;
    else Ct(s[h]), h++;
    for (; m <= y; ) {
      const b = Be(i, u[y + 1]);
      xe(b, o[m]), u[m++] = b;
    }
    for (; h <= d; ) {
      const b = s[h++];
      b !== null && Ct(b);
    }
    return this.ut = a, Xt(i, u), Q;
  }
});
function _s(i, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const xs = ye`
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
`, cn = ye`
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
function ks(i) {
  return i >= 225 && i < 410;
}
function ei(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const dn = 54;
function As(i, e, t, n = 56, s = 8) {
  const o = (u) => Math.max(2, Math.round((u + s) / (n + s))) * (n + s) - s, a = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: o(a ? (i - ei(i)) / e : i / e + (t === "overlay" ? 0 : dn)), side: a };
}
function ki(i, e, t, n) {
  const { width: s, height: o } = i, a = s >= 148 && o >= 100 && (e === "side" || e === "auto" && o > s * 1.35), r = n && (e === "overlay" || !a && o < 114), u = a ? ei(s) : s, l = Math.max(0, Math.min(5, Math.floor((Math.min(u, o) - 44) / 2))), c = Math.max(0, u - 2 * l), h = 47, d = !a && !n, m = a ? Math.floor((o - 2 * l + 3) / h) : Math.max(1, Math.min(2, Math.floor((o * (n ? 0.4 : 1) - (d ? 0 : 2 * l) + 3) / h))), y = t.reduce((x, E) => x + (E.preferred ?? E.width) + 3, -3), b = !a && !n && m > 1 && ks(s) && t.length > 1 && y > c, w = /* @__PURE__ */ new Map(), A = () => {
    const x = [[]];
    let E = c;
    for (const { key: C } of t) {
      const q = w.get(C);
      if (q === void 0) continue;
      const H = x.at(-1);
      (E < q || a && H.length || b && H[0] === "title") && (x.push([]), E = c), x.at(-1).push(C), E -= q + 3;
    }
    return x;
  }, k = [...t].sort((x, E) => x.priority - E.priority);
  for (const { key: x, minimum: E } of k)
    x !== "more" && E > c || (w.set(x, Math.min(E, c)), A().length > m && w.delete(x));
  const g = A().length;
  for (const { key: x, width: E, alternatives: C } of k) {
    const q = w.get(x);
    if (q !== void 0) {
      for (const H of C ?? [E])
        if (!(H > c)) {
          if (w.set(x, H), A().length <= g) break;
          w.set(x, q);
        }
    }
  }
  const S = k.find((x) => x.fallback);
  !w.size && S && c > 0 && w.set(S.key, c);
  const v = w.size ? A() : [], $ = v.length * h - 3, M = d ? Math.max(0, Math.min(l, Math.floor((o - $) / 2))) : l, z = v.length ? a ? u : Math.min(o, $ + M * 2) : 0;
  return { rows: v, widths: w, side: a, overlay: r, padding: l, blockPadding: M, size: z };
}
const Ss = ye`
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
  .metric[data-metric=show_humidity] :is(.icon,.value) { color:var(--noctis-humidity,#9abecd) }
  :host([noctis-light-theme]) .metric { --noctis-humidity:#365d6d }
  .band[data-immersive] .metric { --noctis-humidity:#9abecd }
  .metric[data-opening=closed] :is(ha-icon,[data-roof]) { color:var(--noctis-muted) }
  .metric[data-opening=open] :is(ha-icon,[data-roof]) {
    color:color-mix(in srgb,#e8586e 68%,var(--noctis-text));
  }
  .metric[data-opening=unknown] ha-icon { color:color-mix(in srgb,#d9a966 68%,var(--noctis-text)) }
  .metric[data-opening=unavailable] ha-icon { color:color-mix(in srgb,#9a8fd4 70%,var(--noctis-text)) }
  .trend { display:grid; place-items:center; flex:0 0 14px; color:var(--noctis-muted) }
  .trend[data-trend=up] { color:color-mix(in srgb,#ee8241 72%,var(--noctis-text)) }
  .trend[data-trend=down] { color:color-mix(in srgb,#5394df 72%,var(--noctis-text)) }
  .band .trend ha-icon { --mdc-icon-size:14px; --ha-icon-display-size:14px }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .console-access { font-size:12px; min-inline-size:0; padding-inline:0; overflow:hidden }
  .room-summary { display:grid; margin-top:10px; gap:4px; overflow-wrap:anywhere }
  .room-summary button { width:100%; height:auto; min-height:44px; padding:6px 10px; justify-content:start; text-align:start }
  .room-summary button:disabled { background:none; opacity:1 }
`, Z = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function Ms({ width: i, height: e }, t, n, s, o) {
  const { padding: a, gap: r, titleHeight: u, areaHeight: l, metricHeight: c } = Z, h = i - 2 * a, d = e - 2 * a, m = Math.max(0, Math.floor((d + r) / (c + r))), y = n === "vertical" || n === "manual", b = (A) => {
    const k = (h - (A - 1) * r) / A, g = t.flatMap(({ widths: C }, q) => {
      const H = C.findIndex((R) => R <= k);
      return H < 0 ? [] : [{ index: q, variant: H }];
    }).slice(0, A * m), S = Math.min(A, Math.max(1, g.length)), v = Math.ceil(g.length / S);
    let $ = d - v * c - Math.max(0, v - 1) * r;
    const M = u + (g.length ? r : 0), z = s && h >= 28 && $ >= M;
    z && ($ -= M);
    const x = l + (z || g.length ? r : 0), E = o && h >= 28 && $ >= x;
    return {
      columns: S,
      visible: g,
      showTitle: z,
      showArea: E,
      degradation: g.reduce((C, { variant: q }) => C + q, 0)
    };
  };
  let w = b(1);
  for (let A = 2; A <= t.length; A++) {
    const k = b(A), g = k.visible.length - w.visible.length, S = Number(k.showTitle) - Number(w.showTitle), v = (k.columns - w.columns) * (y ? -1 : 1), $ = w.degradation - k.degradation;
    (g || S || (n === "auto" ? $ || v : v || $) || Number(k.showArea) - Number(w.showArea)) > 0 && (w = k);
  }
  return w;
}
function ue(i, e = !1, t = "") {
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
    ${i.value ? p`<bdi class="value">${i.value}</bdi>` : f}
  `;
}
function ft(i, e, t, n = !1) {
  const s = t?.content ?? "text", o = t?.mode === "console" ? "full" : t?.mode ?? "auto", a = { icon: e.icon, statusIcon: e.statusIcon };
  if (!U(t)) return [];
  if (o === "symbol") return [{ kind: "icon", ...a }];
  if (o === "value")
    return Et(e, n);
  if (o === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const h = Et(e, n);
      return [...h.map((d) => ({ ...d, ...a })), ...h];
    }
    return [{ kind: "icon", ...a }];
  }
  const r = [], u = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && o !== "compact" && r.push({ ...u, ...a }), o === "full" && r.push(u), s === "both" && r.push({ ...l, ...a }), o === "auto" && r.push(u), r.push(l);
  const c = Et(e, n);
  return s === "both" && i.domain === "sensor" && r.push(...c.map((h) => ({ ...h, ...a }))), r.push(...c), s === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...a }), r;
}
function Et(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
function se(i) {
  if (!D(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Ai = /* @__PURE__ */ new WeakMap();
function et(i, e) {
  const t = i?.entities;
  if (!t || !e || !I(i.areas, e)) return [];
  let n = Ai.get(t);
  if (!n || n.devices !== i.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const o of Object.keys(t).sort()) {
      const a = t[o];
      if (!a || a.hidden || a.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(o)) continue;
      const r = a.area_id || I(i.devices, a.device_id)?.area_id;
      if (!r) continue;
      const u = s.get(r);
      u ? u.push(o) : s.set(r, [o]);
    }
    n = { devices: i.devices, ids: s }, Ai.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function jt(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of et(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = I(i?.states, n), o = s?.attributes.device_class;
    typeof o == "string" && o ? t.set(n, o) : se(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function Cs(i, e, t) {
  return Qe(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function hn(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && Qe(i, t));
}
function _t(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!Cs(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function gt(i, e, t) {
  const n = et(i, e).filter((o) => o.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = I(i?.states, n[0]);
  return s && _t(t, n[0], s) ? n : [];
}
function Ut(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && Qe(i, t) ? t : void 0;
}
function Tt(i, e, t) {
  const n = new Set(et(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, o]) => {
    if (!o || !(typeof e != "string" ? Qe(e, s) : e === "opening" ? Qt(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const a = o.attributes.friendly_name;
    return [{
      id: s,
      label: typeof a == "string" && a !== s ? `${a} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? un(i, s, o) : _t(e, s, o)
    }];
  }).sort((s, o) => Number(o.local) - Number(s.local) || s.label.localeCompare(o.label));
}
const Si = /* @__PURE__ */ new WeakMap();
function un(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (Si.get(n) ?? /* @__PURE__ */ new Set());
  return t && _t("opening", e, t) ? (s && n && (s.add(e), Si.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || se(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function pn(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (an(e).length) return [];
  const t = mn(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function mn(i, e) {
  return et(i, e).filter((t) => Qt(t) && un(i, t, I(i?.states, t)));
}
function fn(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function zs(i, e, t) {
  const n = se(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? fn(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function gn(i, e) {
  const t = se(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Es(i, e) {
  const t = I(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? gn(e.entity, t) : void 0, o = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", a = t?.attributes.device_class, r = a === "window" ? qe.window : a === "garage" || a === "garage_door" ? qe.garage : qe.door, u = e.type && e.type !== "auto" && e.type !== "custom" ? qe[e.type] : r, l = o === "unknown" ? "mdi:help-circle-outline" : o === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? u[o] : o === "open" && e.open_icon?.trim() || e.icon?.trim() || r[o], c = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, h = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[o];
  return { status: o, icon: l, label: c, description: h };
}
function bn(i, e, t, n, s, o) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, u = t?.entities ?? Array.from(s).filter(([g, S]) => {
    if (S === void 0) return !1;
    const v = I(i?.states, g);
    return v && _t(e, g, v);
  }).map(([g]) => g), l = Ut(e, n), c = t?.entities ?? (l ? [l] : u.length === 1 ? u : []), h = c.map((g) => I(i?.states, g)), d = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [g, S] of h.entries()) {
      const v = zs(i, S, ln(e) ? t?.precision ?? 1 : void 0);
      if (v !== void 0)
        return o?.push(c[g]), r ? { value: v, compactValue: v, icon: d || e.icon, unavailable: !1 } : a;
    }
    return c.length && o?.push(c[0]), a;
  }
  const m = c.map((g, S) => gn(g, h[S]));
  o?.push(...c);
  const y = m.includes(!0), b = "coverClasses" in e, w = t?.opening_icon ? Xe[t.opening_icon] : void 0, A = !t?.entities && !l && hn(e, s);
  if (!r || !y && (A || !m.length || m.includes(void 0))) {
    const g = b && !A && r && h.length > 0 && h.every(($) => $ && $.state !== "unavailable"), S = b ? {
      ...a,
      opening: g ? "unknown" : "unavailable",
      ...g ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, v = w?.closed ?? d;
    return v ? { ...S, icon: v, statusIcon: S.icon } : S;
  }
  const k = y ? w?.open ?? e.icon : w?.closed ?? e.inactiveIcon;
  return {
    value: y ? e.active : e.inactive,
    compactValue: y ? e.compactActive : e.compactInactive,
    icon: w ? k : d || k,
    statusIcon: !w && d ? k : void 0,
    unavailable: !1,
    active: y,
    opening: b ? y ? "open" : "closed" : void 0
  };
}
const W = $t(class extends wt {
  constructor(i) {
    if (super(i), i.type !== ge.PROPERTY && i.type !== ge.ATTRIBUTE && i.type !== ge.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!is(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === Q || e === f) return e;
    const t = i.element, n = i.name;
    if (i.type === ge.PROPERTY) {
      if (e === t[n]) return Q;
    } else if (i.type === ge.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return Q;
    } else if (i.type === ge.ATTRIBUTE && t.getAttribute(n) === e + "") return Q;
    return Xt(i), e;
  }
});
function Se(i, e, t, n, s = n, o) {
  if (!U(t)) return;
  const a = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, u = {
    value: n,
    compactValue: s,
    icon: a || o || e.icon,
    statusIcon: a ? o : void 0,
    unavailable: n === "Indisponible"
  };
  u.unavailable && (u.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (a || e === pe.mode ? "both" : "text") }, [c] = ft(r, u, l), [h] = !t?.mode || t.mode === "auto" ? ft(r, u, { ...l, mode: "compact" }) : [c], d = e === pe.mode ? "mode" : e === pe.target_temperature ? "setpoint" : e === pe.current_temperature ? "equipment-temperature" : e === re.power ? "power" : e === re.brightness ? "brightness" : e === re.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: d,
    inline: ae(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: c,
    narrow: h,
    powerIcon: e === re.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? o : void 0
  });
}
const Ts = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], ti = ["hs", "xy", "rgb", "rgbw", "rgbww"], st = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Os = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function vn(i) {
  return I(Os, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function K(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function yn(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function $n(i, e, t, n, s, o) {
  const a = K(n), r = K(s);
  if (a === void 0 || r === void 0 || r < a) return;
  const u = K(t);
  return { type: "number", key: i, label: e, value: u !== void 0 && u >= a && u <= r ? u : void 0, min: a, max: r, step: o };
}
function Ft(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function Mi(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function qs(i, e) {
  const t = String(i.attributes.color_mode), n = Ft(e), s = Ft(i.attributes.rgb_color);
  if (i.state !== "on" || !ti.includes(t) || !n || !s) return !1;
  const o = t === "hs" || t === "xy", a = (l) => o ? Math.max(...l) / 255 : 1, r = a(s), u = a(n);
  return r > 0 && u > 0 && s.every(
    (l, c) => Math.abs(l / r - n[c] / u) <= 2
  );
}
function Is(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Ce, i) ? Ce[i] : i;
}
function ii(i, e, t) {
  const n = t.global_entity, s = gt(i, e, "light").filter((a) => a !== n), o = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((a) => a !== n && De("light", a)).map((a) => ({ id: a, global: !1 }));
  return De("light", n) && o.unshift({ id: n, global: !0 }), o;
}
function wn(i) {
  const e = yn(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Ts.includes(t)),
      show_color: e.some((t) => ti.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function _n(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? yn(i.attributes.hvac_modes) : void 0, t = K(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(st.targetTemperature),
    range: n(st.targetRange),
    on: n(st.turnOn),
    off: n(st.turnOff)
  };
}
function Rs(i, e, t) {
  const n = e.attributes, s = wn(e), o = e.state === "on", a = o ? "Allumé" : "Éteint", r = i.readings?.power;
  if (U(r) && (t.power = o ? "on" : "off"), t.compactIcon = r?.icon && ae(r) ? r.icon : o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", o && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), Se(
    t,
    re.power,
    r,
    a,
    a,
    o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const u = U(r) ? [o ? "off" : "on"] : ["on", "off"];
    for (const l of u)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (c) => c.state === l
      });
  }
  if (s?.show_brightness) {
    const u = K(n.brightness), l = u === void 0 ? void 0 : Math.max(1, Math.round(u * 100 / 255));
    e.state === "on" && l !== void 0 && (ae(i.readings?.brightness) && (t.compactValue = `${l}%`), Se(t, re.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: U(i.readings?.brightness) ? l : void 0
      }],
      confirmed: (c, h) => c.state === "on" && typeof h.brightness_pct == "number" && Math.abs((K(c.attributes.brightness) ?? -255) - h.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const u = ti.includes(String(n.color_mode)) ? Ft(n.rgb_color) : void 0;
    e.state === "on" && u && Se(t, re.color, i.readings?.color, Mi(u)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: u && U(i.readings?.color) ? Mi(u) : void 0
      }],
      confirmed: (l, c) => qs(l, c.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const u = n.color_mode === "color_temp" ? K(n.color_temp_kelvin) : void 0, l = $n(
      "color_temp_kelvin",
      "Température de couleur (K)",
      U(i.readings?.color_temperature) ? u : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && u !== void 0 && Se(t, re.color_temperature, i.readings?.color_temperature, `${u} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (c, h) => c.state === "on" && c.attributes.color_mode === "color_temp" && c.attributes.color_temp_kelvin === h.color_temp_kelvin
    });
  }
}
function Ns(i, e, t, n, s) {
  const o = n.attributes, a = Pe(e), r = _n(n), u = r.modes ?? [], l = r.range && (!r.single || n.state === "heat_cool" || K(o.temperature) === void 0 && K(o.target_temp_low) !== void 0 && K(o.target_temp_high) !== void 0), c = r.single && n.state !== "heat_cool" && !l, h = typeof o.temperature_unit == "string" ? o.temperature_unit : i?.config?.unit_system?.temperature, d = (b) => {
    const w = K(o[b]);
    return w === void 0 ? "Indisponible" : fn(i, w, t, h);
  }, m = e.show_mode !== !1 && U(e.readings?.mode), y = e.show_target_temperature !== !1 && U(e.readings?.target_temperature);
  if (m || e.display || a.explicit) {
    const b = Is(n.state), [w, A] = vn(n.state), k = n.state !== "off" ? w : u.includes("heat_cool") || u.includes("cool") && u.includes("heat") ? "mdi:sun-snowflake" : u.includes("cool") ? "mdi:snowflake" : u.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: b, color: A }, s.compactIcon = e.readings?.mode?.icon || k, m && (s.mode = s.bandMode, Se(s, pe.mode, e.readings?.mode, b, b, k));
  }
  if (e.show_current_temperature !== !1 && Se(s, pe.current_temperature, e.readings?.current_temperature, d("current_temperature")), (y || a.band_targets) && (l || c)) {
    const b = a.explicit || e.display ? a.band_targets : ae(e.readings?.target_temperature);
    b && n.state !== "off" && !l && K(o.temperature) !== void 0 && (s.compactValue = d("temperature").replace(/\s/g, "")), b && n.state !== "off" && l && K(o.target_temp_low) !== void 0 && K(o.target_temp_high) !== void 0 && (s.compactRange = [d("target_temp_low").replace(/\s/g, ""), d("target_temp_high").replace(/\s/g, "")]), y && Se(s, pe.target_temperature, e.readings?.target_temperature, l ? `${d("target_temp_low")} – ${d("target_temp_high")}` : d("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || n.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (b) => b.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || u.includes("off"))) {
    const b = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: b ? "turn_off" : "set_hvac_mode",
      data: b ? void 0 : { hvac_mode: "off" },
      pressed: m ? n.state === "off" : void 0,
      confirmed: (w) => w.state === "off"
    });
  }
  for (const [b, w] of Object.entries(Ce))
    !u.includes(b) || e.modes?.[b] === !1 || s.commands.push({
      key: `mode_${b}`,
      label: w,
      service: "set_hvac_mode",
      data: { hvac_mode: b },
      pressed: m ? n.state === b : void 0,
      confirmed: (A) => A.state === b
    });
  if (e.show_setpoint !== !1 && (l || c)) {
    const b = K(o.target_temp_step), A = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: k, label: g }) => $n(
      k,
      h ? `${g} (${h})` : g,
      y ? o[k] : void 0,
      o.min_temp,
      o.max_temp,
      b !== void 0 && b > 0 ? b : "any"
    ));
    A.every((k) => k !== void 0) && s.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: A.map((k) => ({ ...k, unit: h })),
      mode: n.state,
      confirmed: (k, g) => k.state === n.state && A.every(({ key: S }) => Math.abs((K(k.attributes[S]) ?? 1 / 0) - Number(g[S])) < 1e-6)
    });
  }
}
function Bt(i, e, t = !1) {
  const n = [], s = (l, c, h = !1) => {
    const d = I(i?.states, c), m = i?.connected !== !1 && se(d) !== void 0 && (l !== "light" || d?.state === "on" || d?.state === "off"), y = d?.attributes.friendly_name, b = typeof y == "string" && y.trim() ? y : c, w = {
      id: c,
      domain: l,
      label: h ? `Éclairage global : ${b}` : b,
      available: m,
      readings: [],
      commands: []
    };
    m && d && (l === "light" && o && Rs(o, d, w), l === "climate" && a && Ns(i, a, e.metrics?.temperature?.precision ?? 1, d, w), (l === "light" ? o : a)?.enabled === !1 && (w.commands = [])), (!m || w.readings.length || w.commands.length || t && (h || l === "climate")) && n.push(w);
  }, { lighting: o, climate: a } = e;
  if (o && (o.enabled !== !1 || o.information) && Object.keys(re).some((l) => o[`show_${l}`] !== !1 || U(o.readings?.[l])))
    for (const { id: l, global: c } of ii(i, e.area, o)) s("light", l, c);
  const r = a?.auto_entity ? gt(i, e.area, "climate") : [], u = a?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (a && (a.enabled !== !1 || a.information) && De("climate", u)) {
    const l = [
      a.show_mode !== !1 && U(a.readings?.mode),
      a.show_current_temperature !== !1 && U(a.readings?.current_temperature),
      a.show_target_temperature !== !1 && U(a.readings?.target_temperature),
      a.show_setpoint,
      a.show_turn_on,
      a.show_turn_off
    ];
    (Pe(a).explicit || l.some((c) => c !== !1) || Object.keys(Ce).some((c) => a.modes?.[c] !== !1)) && s("climate", u);
  }
  return n;
}
function xn(i, e, t) {
  const n = { ...i.data };
  for (const s of i.fields ?? []) {
    const o = e.get(s.key);
    if (!o?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(o) || o === "#000000") return;
      n[s.key] = [1, 3, 5].map((a) => Number.parseInt(o.slice(a, a + 2), 16));
    } else {
      const a = Number(o), r = s.step === "any" ? 0 : (a - s.min) / s.step, u = s.key === t && a === s.value;
      if (!Number.isFinite(a) || a < s.min || a > s.max || !u && Math.abs(r - Math.round(r)) > 1e-6) return;
      n[s.key] = a;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function Ci(i, e) {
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
        const a = (o - s.min) / s.step, r = Math.round(a), u = Math.abs(a - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(a) : Math.floor(a);
        o = s.min + u * s.step;
      }
      o = Number(o.toFixed(8));
    } else n = s.key;
    t.set(s.key, String(o));
  }
  if (t.has(e.field)) return xn(i, t, n);
}
const Ps = 12e3, Ds = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function Ot(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && I(
    I(i.services, e),
    t
  ));
}
class Hs {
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
      const s = I(e.states, t);
      !s || se(s) === void 0 || (n.command.mode !== void 0 && s.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(s, n.data) && this.finish(t, n, "État confirmé."));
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
    const u = o(), l = Bt(u, s).find((w) => w.id === t), c = l?.commands.find((w) => w.key === n);
    if (!l || !c || c.pressed || !u?.callService || !Ot(u, l.domain, c.service)) return;
    const h = e.currentTarget.closest(".command");
    if (c.mode !== void 0 && !r && h?.getAttribute("data-mode") !== c.mode) return;
    const d = h?.querySelectorAll("input") ?? [], m = r ? Ci(c, r) : xn(c, new Map(Array.from(d, ({ name: w, value: A }) => [w, A])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const y = I(u.states, t);
    if (y && c.confirmed(y, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const b = {
      command: c,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, b, "État non confirmé dans le délai prévu."), Ps)
    };
    this.pending.set(t, b), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await u.callService(l.domain, c.service, m, { entity_id: t }, !1), this.pending.get(t) !== b) return;
      b.acknowledged = !0, b.uncertain ? this.finish(t, b, b.uncertain) : this.updateStates(o());
    } catch (w) {
      const A = D(w) && ["unauthorized", "forbidden", "permission_denied"].includes(String(w.code));
      this.finish(t, b, A ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
    const { id: a, label: r } = e, u = this.pending.has(a), l = (d) => s(d, a, t.key), c = `${t.label} — ${r}`;
    if (!t.fields) {
      const d = e.domain === "climate" && t.key !== "on" ? vn(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${c} title=${c}
        style=${d ? `--mode-accent:${d[1]}` : f}
        aria-pressed=${t.pressed === void 0 ? f : String(t.pressed)}
        aria-disabled=${u || t.pressed ? "true" : f}
        ?disabled=${n} @click=${l}>
        <ha-icon aria-hidden="true" .icon=${d?.[0] ?? `mdi:${Ds[t.key] ?? "tune"}`}></ha-icon>
        ${o ? t.label : f}
      </button>`;
    }
    const h = t.fields[0];
    if (h.type === "color") return p`<div class="command swatches">
      ${o ? p`<strong>Couleur</strong>` : f}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${h.key} .value=${W(h.value ?? "#000000")}
          ?disabled=${n || u} @change=${l}>
      </label>
      ${o ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([d, m]) => p`<button type="button" aria-label=${m} title=${m}
          style=${`background:${d}`} ?disabled=${n || u} @click=${(y) => {
      const b = y.currentTarget.closest(".command").querySelector("input");
      b.value = d, l(y);
    }}></button>`) : f}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const d = `${a}:${t.key}:${o}`, m = this.gestures.has(d), y = () => {
        const A = this.gestures.get(d);
        this.gestures.delete(d), A === !1 && this.host.requestUpdate(), A === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, b = t.key === "brightness" ? " %" : " K", w = h.value === void 0 ? "À régler" : `${h.value}${b}`;
      return p`<label class="command slider">
        ${o ? p`<strong>${h.label}</strong><span class="slider-value"
          .textContent=${m ? Q : W(w)}></span>` : f}
        <input type="range" aria-label=${h.label} name=${h.key}
          min=${h.value === void 0 ? h.min - 1 : h.min} max=${h.max} step=${h.step}
          .value=${m ? Q : W(String(h.value ?? h.min - 1))}
          aria-valuetext=${m ? Q : h.value === void 0 ? W("À régler") : f}
          @pointerdown=${(A) => {
        A.isTrusted && A.isPrimary && A.button === 0 && this.gestures.set(d, !1);
      }}
          @pointerup=${y} @lostpointercapture=${y}
          @pointercancel=${() => {
        y(), this.host.requestUpdate();
      }}
          @blur=${y}
          @input=${(A) => {
        this.gestures.has(d) && this.gestures.set(d, !0);
        const k = A.currentTarget;
        k.valueAsNumber < h.min && (k.valueAsNumber = h.min), k.removeAttribute("aria-valuetext");
        const g = k.closest("label")?.querySelector(".slider-value");
        g && (g.textContent = `${k.value}${b}`);
      }}
          @keydown=${(A) => {
        A.repeat && A.preventDefault();
      }}
          ?disabled=${n || u} @change=${(A) => {
        y(), l(A);
      }}>
      </label>`;
    }
    return t.fields.every((d) => d.type === "number" && d.value !== void 0) ? p`<div class="setpoints">${ve(t.fields, (d) => `${t.mode}:${d.key}`, (d) => {
      if (d.type !== "number" || d.value === void 0) return f;
      const m = d.value, y = d.key === "target_temp_low" ? "heat" : d.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = (w) => {
        const A = { field: d.key, mode: t.mode, displayed: m, direction: w }, k = `${w > 0 ? "Augmenter" : "Diminuer"} la ${d.label.toLowerCase()} — ${r}`, g = u || !Ci(t, A);
        return p`<button type="button" aria-label=${k} title=${k} aria-disabled=${String(n || g)}
            @click=${(S) => {
          !n && !g && s(S, a, t.key, A);
        }}>
            ${w > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${y}>
          ${o ? p`<strong>${d.label}</strong>` : f}
          <div class="stepper">${b(-1)}<b title=${d.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(m)}${o && d.unit ? ` ${d.unit}` : "°"}
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? f}>
      ${t.fields.map((d) => d.type === "number" ? p`
        <label>${o ? d.label : f}
          <input type="number" aria-label=${d.label} name=${d.key} .value=${String(d.value ?? "")}
            min=${d.min} max=${d.max} step=${d.step} ?disabled=${n || u}
            @keydown=${(m) => {
      m.key === "Enter" && l(m);
    }}>
        </label>` : f)}
      <button type="button" title=${c} aria-label=${c}
        ?disabled=${n || u} @click=${l}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, o, a, r, u, l, c = !0) {
    const h = Math.max(1, Math.floor((s + 4) / 328)), d = Math.max(1, Math.floor((o + 1) / 42)), m = h * d, y = e.slice(0, m);
    m > 1 && e.length > m && e.at(-1)?.domain === "climate" && (y[m - 1] = e[e.length - 1]);
    const b = (s + 4) / Math.max(1, Math.min(h, y.length)) - 4, w = e.find(({ id: v }) => v === this.selected) ?? e[0], A = this.selected === "room" ? void 0 : w, k = (v, $) => {
      const { id: M, label: z, commands: x } = v, E = t ? "" : this.messages.get(M), C = z.startsWith("Éclairage global : ") ? "Éclairage" : z === a ? v.domain === "light" ? "Lumière" : "Climat" : z;
      let q = b - 130;
      const H = $ ? x : [...x].sort((R, L) => +(L.key === "temperature") - +(R.key === "temperature")).filter(({ key: R }) => {
        if (R === "range" || R === "color_temperature") return !1;
        const L = R === "brightness" ? 90 : R === "temperature" ? 128 : 36;
        return q < L ? !1 : (q -= L, !0);
      });
      return p`<section class="equipment-item" aria-label=${z}
        style=${v.mode ? `--hvac:${v.mode.color}` : f}>
        ${$ ? f : p`<div class="caption">
          ${c ? p`<strong title=${z}>${C}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${z}`} ?disabled=${t}
              @click=${(R) => this.details(M, R.currentTarget)}>${C}</button>`}
          ${v.available ? v.readings.filter((R) => R.inline).slice(0, 1).map(({ narrow: R, description: L, powerIcon: J }) => p`
               <span ?data-power=${!!J} ?data-hvac-reading=${!!v.mode}
                 title=${L} aria-label=${L}>${J ? p`
                <ha-icon aria-hidden="true" .icon=${J} ?data-lit=${J === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${L}</span>` : ue(R)}</span>`) : "Indisponible"}
        </div>`}
        ${$ ? this.sheet(v, H, n, t, r, l) : ve(H, ({ key: R, mode: L }) => `${R}:${L}`, (R) => this.command(
        v,
        R,
        t || !Ot(n, v.domain, R.service),
        r,
        !1
      ))}
        <span role="status" class=${$ ? "" : "sr-only"}>${E ?? ""}</span>
        ${$ || !c || !v.available && e.length <= m ? f : g(v)}
      </section>`;
    }, g = (v) => p`
      <button type="button" class=${c ? "more" : "caption-link"} aria-label=${`Détails — ${v.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(v.id) ?? "Détails"}
         @click=${($) => this.details(v.id, $.currentTarget)}>${c ? e.length > m && v === y.at(-1) && b >= 134 ? p`<b>+${e.length - m}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, S = b < 134 || o < 38;
    return p`
      ${u ? f : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${S ? 1 : Math.min(h, y.length)}`}>
        ${S ? g(w) : ve(y, ({ id: v }) => v, (v) => k(v, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${n?.themes?.darkMode === !1} @close=${(v) => {
      if (v.currentTarget.open) return;
      this.selected = void 0;
      const $ = this.trigger;
      this.trigger = void 0;
      const M = this.host.shadowRoot, z = this.host.ownerDocument.activeElement;
      if ($ && M && (!$.isConnected || !M.activeElement && (z === this.host || z === this.host.ownerDocument.body))) {
        const x = $.dataset.bandFocus, E = x?.endsWith(":brightness") ? x.slice(0, -11) : x;
        ($.isConnected && !$.matches(":disabled") ? $ : (E ? M.querySelector(`[data-band-focus="${CSS.escape(E)}"]:enabled`) : null) ?? M.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${A?.domain === "climate" ? "Chauffage et climatisation" : A?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(v) => v.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !A ? p`<select aria-label="Équipement" .value=${W(A?.id ?? "room")} @change=${(v) => {
      this.selected = v.target.value, this.host.requestUpdate();
    }}>
              ${u ? p`<option value="room">Informations de la pièce</option>` : f}
              ${e.map(({ id: v, label: $ }) => p`<option value=${v} ?selected=${A?.id === v}>${$}</option>`)}
            </select>` : A ? p`<p class="sheet-device">${A.label}</p>` : f}
          ${A ? ve([A], ({ id: v }) => v, (v) => k(v, !0)) : f}
          ${u && A ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${u}</details>` : u}
        ` : f}
      </dialog>
    `;
  }
  sheet(e, t, n, s, o, a) {
    const r = e.domain === "climate", u = (y) => ve(y, (b) => `${b.key}:${b.mode}`, (b) => this.command(e, b, s || !Ot(n, e.domain, b.service), o, !0)), l = ({ description: y, normal: b, kind: w, automatic: A }) => p`
      <div class="equipment-reading" title=${w === "equipment-temperature" ? `Température interne (PAC) : ${b.value ?? ""}` : y}>
        ${w === "equipment-temperature" && A ? p`<span>Température interne (PAC) <b>${b.value}</b></span>` : p`<span>${ue(b, !1, " :")}</span>`}
      </div>`, c = e.readings.find(({ kind: y }) => y === "mode"), h = e.readings.find(({ kind: y }) => y === "power"), d = e.readings.filter(({ kind: y, automatic: b, normal: w }) => r ? y === "equipment-temperature" || y === "setpoint" && (!t.some((A) => A.key === "temperature" || A.key === "range") || !b && (w.icon || w.label)) : y !== "power" && y !== "brightness" && !(b && y === "color-temperature" && t.some((A) => A.key === "color_temperature"))), m = e.readings.find(({ kind: y, automatic: b }) => y === "brightness" && (!b || !t.some((w) => w.key === "brightness")));
    return p`
      ${r && (a?.temperature || a?.humidity) ? p`<div class="sheet-ambient">
        ${a.temperature ? p`<span>Température ambiante</span><strong>${a.temperature}</strong>` : f}
        ${a.humidity ? p`<small>Humidité · ${a.humidity}</small>` : f}
      </div>` : f}
      ${e.available ? f : p`<p>Indisponible</p>`}
      ${c && e.mode ? c.automatic ? p`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : l(c) : f}
      ${h && e.power ? h.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : f} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : l(h) : f}
      ${m ? l(m) : f}
      ${t.some((y) => !y.fields) ? p`<div class=${r ? "mode-grid" : "light-actions"}>
        ${u(t.filter((y) => !y.fields))}
      </div>` : f}
      ${u(t.filter((y) => y.fields))}
      ${d.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${d.map(l)}</details>` : f}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : f}
    `;
  }
}
const Ls = ye`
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
`, xt = 6e4, js = 120 * xt, bt = 5 * xt, kn = 5 * xt, Wt = 1440 * xt, zi = /* @__PURE__ */ new WeakMap();
function Ei(i, e) {
  let t = zi.get(i);
  t || zi.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function ct(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return D(e) && e.readyState === 1 ? e : void 0;
}
function Ti(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), s = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(s <= i.gap)) {
    i.gap = s, i.reads.clear();
    for (const o of i.listeners) o();
  }
}
function Us(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let o = [];
  const a = Math.ceil(i.length / 2048);
  let r = !1, u = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const c = i[l];
    if (!D(c) || typeof c.lu != "number" || !Number.isFinite(c.lu)) return { points: [], baseline: [] };
    const h = c.lu * 1e3;
    if (h <= u || h > t + 1) return { points: [], baseline: [] };
    if (u = h, h <= n) continue;
    D(c.a) && c.a.unit_of_measurement === e && ce(c.s) !== void 0 ? h <= t - bt ? o[0] = c : o.push(c) : (o = [], r = !0), (!l || l % a === 0 || l === i.length - 1) && (s.push(r ? { lu: c.lu } : c), r = !1);
  }
  return { points: s, baseline: o };
}
function Fs(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: o } } = i, a = s.get(n), r = a && a.transport === e && a.gap === o && a.expires > Date.now() ? a : void 0, u = r?.end ?? Date.now(), l = i.hours || 2;
  if (r && (!r.started || r.hours >= l))
    return r.hours = Math.max(l, r.hours), r;
  let c = 1 / 0;
  const h = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!d.readers || i.sensor.gap !== o || ct(i.session) !== e)
      return s.get(n) === d && (r && r.expires > Date.now() ? s.set(n, r) : s.delete(n)), { points: [], baseline: [] };
    d.started = !0;
    const m = d.hours * 36e5, y = u - (r?.hours ?? 0) * 36e5, b = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(u - m).toISOString(),
      end_time: new Date(y).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), w = D(b) ? I(b, t) : void 0, A = Us(Array.isArray(w) ? w : [], n, y, o);
    if (!r) return A;
    const k = await r.entries;
    if (!k.points.length) {
      const $ = A.points.filter((M) => D(M) && typeof M.lu == "number" && M.lu < y / 1e3);
      return $.length && $.push({ lu: y / 1e3 }), { points: $, baseline: [] };
    }
    const g = k.points[0], S = D(g) && typeof g.lu == "number" ? g.lu : y / 1e3, v = A.points.filter(($) => D($) && typeof $.lu == "number" && $.lu < Math.min(S, y / 1e3));
    return S * 1e3 > y + 1 && v.push({ lu: y / 1e3 }), { points: v.concat(k.points), baseline: k.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((m) => (c = Date.now() + kn, d.started && setTimeout(() => {
    s.get(n) === d && s.delete(n);
  }, Math.max(0, d.expires - Date.now())), m)), d = {
    transport: e,
    gap: o,
    end: u,
    hours: l,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return r?.expires ?? c;
    },
    entries: h,
    deadline: r?.deadline ?? h.then(() => c),
    paths: /* @__PURE__ */ new Map()
  };
  return s.set(n, d), d;
}
function ce(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Bs(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function An(i, e, t, n = NaN) {
  const s = Number.isFinite(n) && n <= i && e === t;
  return i + (s ? Wt : js);
}
function Ws(i, e, t, n, s) {
  let o, a = -1 / 0;
  for (const l of i) {
    if (!D(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const c = l.lu * 1e3;
    if (c > n || c <= a) return;
    a = c;
    const h = D(l.a) && l.a.unit_of_measurement === e ? ce(l.s) : void 0;
    (h === void 0 || c <= n - bt) && (o = n <= An(c, h, t, s) ? h : void 0);
  }
  if (o === void 0) return;
  const r = t - o, u = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < u ? "steady" : r > 0 ? "up" : "down";
}
class Vt {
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
    const o = I(e?.states, t), a = o?.attributes.unit_of_measurement, r = this.source, u = e?.callWS, l = e?.connection ?? u, c = l && ct(l), h = !!u && e?.connected !== !1 && !!c;
    if (r) {
      const d = I(e?.states, r.id), m = d?.attributes.unit_of_measurement, y = (h || d) && ce(se(d)) === void 0, b = (h || typeof m == "string") && m !== r.unit;
      (y || b) && Ti(r.sensor, y ? d?.last_changed ?? d?.last_updated : d?.last_updated);
    } else l && t && o && ce(se(o)) === void 0 && Ti(Ei(l, t), o.last_changed ?? o.last_updated);
    if (!t || !e || !l || !c || !h || typeof a != "string" || !a || ce(se(o)) === void 0) {
      this.reset(), this.publish(void 0, t ? h ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== a || r.session !== l || r.transport !== c || r.hours !== n || r.trend !== s) {
      this.reset();
      const d = Ei(l, t), m = { id: t, unit: a, session: l, transport: c, sensor: d, hass: e, hours: n, trend: s, onBreak: () => {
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
    const t = ct(e.session);
    if (!t) return;
    const n = Fs(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((o) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, o - Date.now())));
    });
    const s = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== ct(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * kn) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = e.sensor.gap, o = e.hass.states?.[e.id], a = t.points.at(-1), r = Date.parse(o?.last_changed ?? o?.last_updated ?? ""), u = D(a) && typeof a.lu == "number" && r <= a.lu * 1e3 + 1 && ce(a.s) === ce(se(o));
    e.extended = u;
    const l = `${e.hours}:${u}:${s}:${e.unit}`;
    if (!n.paths.has(l)) {
      const d = s === -1 / 0 ? t.points : t.points.filter((b) => D(b) && typeof b.lu == "number" && b.lu * 1e3 > s);
      let m;
      const y = On(
        d,
        e.unit,
        n.end,
        e.hours,
        u ? ce(se(o)) : void 0,
        (b) => {
          m = b;
        }
      );
      n.paths.set(l, { path: y, scale: m });
    }
    const { path: c, scale: h } = n.paths.get(l);
    (c !== this.path || h !== this.scale) && (this.path = c, this.scale = h, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = I(e.hass.states, e.id), n = ce(se(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, o = t?.last_updated ?? t?.last_changed, a = Date.parse(s ?? ""), r = Bs(s, a), u = Date.parse(o ?? ""), l = Date.now(), c = u < l - Wt, h = a > l || u > l || a > u || s !== void 0 && !Number.isFinite(a) || o !== void 0 && !Number.isFinite(u), d = e.sensor.gap, m = e.batch.baseline;
    let y = 0, b = m.length;
    for (; y < b; ) {
      const z = Math.floor((y + b) / 2), x = m[z];
      D(x) && typeof x.lu == "number" && x.lu * 1e3 <= l - bt ? y = z + 1 : b = z;
    }
    const w = m[y - 1], A = D(w) && typeof w.lu == "number" ? w.lu * 1e3 : -1 / 0, k = n !== void 0 && !c && !h && !(u <= d), g = !k || A <= d ? void 0 : Ws([w], e.unit, n, l, r);
    this.publish(g, g ? "" : c ? "Mesure périmée." : h ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const S = m[y], v = D(S) && typeof S.lu == "number" ? S.lu * 1e3 + bt : 1 / 0, $ = g && n !== void 0 && D(w) ? Math.floor(An(A, ce(w.s), n, r)) + 1 : 1 / 0, M = Math.min(v, $, Number.isFinite(u) ? u + Wt + 1 : 1 / 0);
    k && M > l && Number.isFinite(M) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(M - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const Sn = "#ffd8a4";
function Vs({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const o = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (o && Number.isFinite(o)) {
      const a = Math.max(0, Math.min(1, (o - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && s.some((o) => o > 0) ? `rgb(${s.join(", ")})` : Sn;
}
function Gs(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function a(h) {
    const d = I(n, h)?.attributes.entity_id;
    return Array.isArray(d) ? d.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== h) : [];
  }
  function r(h, d) {
    if (!(h === d || o.has(h))) {
      o.add(h);
      for (const m of a(h)) r(m, d);
    }
  }
  function u(h) {
    if (s.has(h)) return;
    s.add(h);
    const d = I(n, h);
    if (!d) return;
    const m = a(h), y = m.filter((b) => ["on", "off"].includes(I(n, b)?.state ?? ""));
    if (y.length && (y.length === m.length || d.state !== "on")) y.forEach(u);
    else if (d.state === "on") {
      t.set(h, d);
      for (const b of m) r(b, h);
    }
  }
  e.forEach(u);
  let l = 0;
  const c = /* @__PURE__ */ new Set();
  for (const [h, d] of t) {
    if (o.has(h)) continue;
    const { brightness: m, color_mode: y, supported_color_modes: b } = d.attributes, A = !(y === "onoff" || Array.isArray(b) && b.length === 1 && b[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, A), A > 0 && c.add(Vs(d));
  }
  return { power: l, color: c.size === 1 ? [...c][0] : Sn };
}
const Zs = ye`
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
`, Oi = 184, qi = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", steady: "mdi:arrow-right" };
class Js extends Ne {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Hs(this);
  temperatureTrend = new Vt(() => this.requestUpdate());
  humidityHistory = new Vt(() => this.requestUpdate());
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
    return document.createElement(Pt);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Lt, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = rn(e), this.bandWidths = {}, this.shortcuts = Bt(void 0, this.config).filter((o) => o.domain === "climate" || o.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = ke(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || Pe(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((o) => o.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: os(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const v = ls(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(v) && (this.lights = v, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? Bt(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = I(t?.areas, e.area), o = ot(t?.areas, e.area), a = e.name?.trim(), r = e.show_name === !1 ? void 0 : a || o || "Pièce", u = jt(t, e.area), l = Re(e), c = ke(e) === "standard" && e.illumination && e.illumination !== "none", h = e.color_icon ?? e.lighting?.show_indicator ?? !0, d = e.lighting || l === "light" || c || h ? ii(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? d.filter((v) => v.global) : d, y = d[0]?.id, b = I(t?.states, y), w = b?.attributes.icon, A = l === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof w == "string" && w.trim() ? w : I(t?.entities, y)?.icon || void 0 : void 0, k = Gs(t, m.map(({ id: v }) => v)), g = {
      presentation: e.presentation ?? Lt,
      title: r,
      area: e.show_area !== !1 && o !== r ? o : void 0,
      icon: A,
      iconEntity: l === "light" && !A ? b : void 0,
      hasLightIconSlot: l === "light" && !!y,
      iconOn: h && k.power > 0,
      iconColor: h && k.power > 0 ? k.color : void 0,
      illumination: c ? k : void 0,
      metrics: ws(e).flatMap((v) => {
        const $ = e.metrics?.[v.key], M = [], z = bn(t, v, $, s, u, M);
        if ($?.active_only && !z.active) return [];
        if ($?.opening_visibility === "open" && z.opening !== "open") return [];
        const x = this.compact && !$?.content && (!$?.mode || $.mode === "auto"), E = x ? {
          ...$,
          content: "icon",
          mode: v.key === "temperature" ? "value" : "auto"
        } : $;
        x && v.key === "humidity" && !$?.icon && !z.unavailable && (z.icon = "mdi:water-outline");
        const C = z.value, q = I(t?.states, M[0]), H = e.history?.color_values && v.domain === "sensor" && q && !z.unavailable ? Cn(
          e.history,
          v.key,
          q.state,
          q.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, R = `${v.label} : ${C}`;
        if (this.compact && v.domain === "sensor" && !z.unavailable) {
          z.value = z.compactValue = z.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const oe = v.key === "humidity" && I(t?.states, M[0]);
          oe && oe.attributes.unit_of_measurement === "%" && (z.value = z.compactValue = `${Math.round(Number(oe.state))}%`);
        }
        const L = v.key === "humidity", J = v.key === "temperature" ? $?.precision ?? 1 : 0, de = `−88${J ? `,${"8".repeat(J)}` : ""}`, me = this.compact ? ft(v, {
          ...z,
          icon: v.icon,
          statusIcon: void 0,
          value: v.domain === "sensor" ? L ? "100%" : `${de}°${z.value.endsWith("°F") ? "F" : ""}` : "Indisponible",
          compactValue: v.domain === "sensor" ? L ? "100%" : `${de}°${z.value.endsWith("°F") ? "F" : ""}` : "Indisp."
        }, E, !0) : void 0;
        return [{
          ids: M,
          field: v.field,
          description: R,
          value: z.unavailable ? void 0 : C,
          comfort: H,
          opening: z.opening,
          console: $?.mode === "console",
          history: v.domain === "sensor" ? "history" : void 0,
          variants: ft(v, z, E, this.compact),
          sizing: me
        }];
      })
    };
    if (this.compact) {
      const v = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      g.metrics.sort(($, M) => v.findIndex((z) => z === $.field) - v.findIndex((z) => z === M.field));
    }
    for (const v of pn(t, e)) {
      const { status: $, icon: M, label: z, description: x } = Es(t, v);
      v.visibility === "open" && $ === "closed" || g.metrics.push({
        field: `opening:${v.entity}`,
        ids: [v.entity],
        description: `${z} : ${x}`,
        opening: $,
        legacyGroup: v.legacy_group,
        variants: [{ kind: "icon", icon: M }]
      });
    }
    if (!this.compact && g.metrics.some((v) => v.legacyGroup)) {
      const v = ($) => {
        const M = ne.findIndex((z) => z.field === $.field || z.key === $.legacyGroup);
        return M === -1 ? ne.length : M;
      };
      g.metrics.sort(($, M) => v($) - v(M));
    }
    const S = JSON.stringify(g);
    S !== this.signature && (this.signature = S, this.compact || (this.measuredLayout = void 0), this.room = g);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || Oi) / 50;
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
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, n = getComputedStyle(this), s = (r, u) => {
      const l = parseFloat(n.getPropertyValue(r));
      return Number.isFinite(l) && l >= 0 ? l : u;
    }, o = As(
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
      const s = n === "temperature" && _i(e), o = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, a = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (s || o) && ae(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((u) => u.field === `show_${n}`)?.ids[0] : void 0;
      a.sync(this.homeAssistant, r, o, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: s, scale: o } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return f;
    const a = n.coloring === "comfort" && o ? zn(n, e, o, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, r = `comfort-${e}`, u = t?.trace !== void 0, l = a ? `url(#${r})` : "currentColor";
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${u} data-half=${t?.half ?? f}
      style=${X({
      color: n[`${e}_color`] ?? Di[e],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${u ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${a ? Mt`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${u ? t.height : 100}>
        ${a.map((c) => Mt`<stop offset=${c.offset} stop-color=${c.color}/>`)}
      </linearGradient></defs>` : f}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${u ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!u && a && t && e === "humidity" && n.temperature !== !1 ? "7 3" : f}/>
      ${t?.terminal ? Mt`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : f}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!ji(n?.style)) return f;
    const { padding: s, rows: o, side: a, size: r, widths: u } = e, l = o.map((k) => {
      const g = k.filter((S) => S !== "title");
      return g.reduce((S, v) => S + u.get(v), 0) + Math.max(0, g.length - 1) * 3;
    }), c = n?.width === "indicators", h = a ? r : t.width, d = c ? Math.max(...l) : n?.width === "card" ? t.width : h, m = a ? t.height : r;
    if (d <= 0 || m <= 0) return f;
    const y = c ? s : void 0, b = n?.layout === "split", w = (m - (o.length * 47 - 3)) / 2;
    let A;
    return ["temperature", "humidity"].map((k) => {
      const g = { width: d, height: b ? m / 2 : m, inset: y };
      b && (g.half = k === "temperature" ? "top" : "bottom");
      const { path: S } = k === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[k] !== !1 && S) {
        let v = this.historySignatures.get(k);
        (v?.path !== S || v.width !== d || v.height !== g.height) && (v = { path: S, width: d, height: g.height, drawing: Tn(S, d, g.height, k, this.ownerDocument) }, this.historySignatures.set(k, v)), g.trace = v.drawing.trace;
        const $ = Math.min(v.drawing.x, d - 4), M = v.drawing.y, z = M + (g.half === "bottom" ? g.height : 0), x = d - $ + (y ?? 0), E = c ? s + $ : h - x, C = (H) => o.some((R, L) => {
          const J = w + L * 47, de = R.includes("title") ? h - s : s + l[L];
          return z + 5 > J && z - 5 < J + 44 && H + 5 > s && H - 5 < de;
        }), q = A && Math.abs($ - A.x) < 10 && Math.abs(z - A.y) < 10;
        if ($ >= 4 && M >= 4 && M <= g.height - 4) {
          const H = !(q && A?.ltr) && !C(x), R = !(q && A?.rtl) && !C(E);
          if (H || R) {
            const L = k === "humidity" ? Ui($, M, 3) : `M${$ - 1} ${M + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            g.terminal = { path: L, ltr: H, rtl: R }, A = { x: $, y: z, ltr: H, rtl: R };
          }
        }
      }
      return this.graph(k, g);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((s) => {
      if (this.observer === n) {
        for (const { target: o, contentRect: { width: a, height: r }, borderBoxSize: u, contentBoxSize: l } of s)
          if (o === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), o === e) {
            const c = Math.max(0, (u[0]?.blockSize ?? r) - (l[0]?.blockSize ?? r));
            (a !== this.viewportSize?.width || r !== this.viewportSize.height || c !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: a, height: r }, this.viewportBlockInsets = c, this.sizeImage();
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t, { box: "border-box" });
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: s } = this.room, o = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let a = 0;
    const r = e.map(({ variants: k }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: k.map(() => o[a++].offsetWidth + 1)
    }));
    if (this.compact) {
      const k = Object.fromEntries(e.map(({ field: S }, v) => [S, r[v].widths])), g = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (g !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(k)) && (this.headingWidth = g, this.bandWidths = k, this.requestUpdate());
      return;
    }
    const { width: u, height: l } = this.viewportSize, c = l - 2 * Z.padding, h = this.controls?.length ?? 0, d = (n ? Z.titleHeight + Z.gap : 0) + (e.length ? Z.metricHeight + Z.gap : 0), m = Math.max(1, Math.floor((c - d + 1) / 42)), y = Math.max(1, Math.floor((u - 4) / 328)), b = h && u > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      c,
      u < 142 ? 40 : Math.min(m, Math.ceil(h / y)) * 42 - 1
    ))) : 0, w = l - (b ? b + Z.gap : 0);
    this.equipmentHeight !== b && (this.equipmentHeight = b);
    const A = Ms({ width: u, height: w }, r, t, !!n, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(A) && (this.measuredLayout = A);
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
    const t = this.config?.climate ?? {}, n = Pe(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((b) => b.kind === "mode" && b.inline && b.automatic) && e.readings.some((b) => b.kind === "setpoint" && b.inline && b.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const o = e.bandMode, a = n.band_icon, r = n.band_name ? o?.key === "heat_cool" ? "Chaud / froid" : o?.label ?? "Indisponible" : "", u = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, c = Math.max(l?.length ?? 0, ...u?.map((b) => b.length) ?? []), h = c ? 8 * c + (u ? 31 : 9) : 0, d = r ? r.length * 8 + 8 : 0, m = Math.max(44, (a ? 25 : 0) + d + h + 6), y = u ? p`<span class="band-dual" aria-hidden="true">${u.map((b, w) => p`
      <span data-tone=${w ? "cool" : "heat"}><ha-icon .icon=${w ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${b}</span>`)}</span>` : l ? p`<span>${l}</span>` : f;
    return { icon: a, name: r, targets: y, width: m, targetWidth: h, nameWidth: d, mode: o };
  }
  shortcut(e, t, n, s = !0, o = !1, a = !1) {
    const { id: r, domain: u, commands: l, label: c, compactIcon: h, indicator: d, compactValue: m, compactRange: y, power: b } = e, w = l.filter((_) => _.key === "on" || _.key === "off"), A = s && u === "light" && w.length > 0 && !this.config?.lighting?.tap_details, k = (_) => {
      this.inEditor() || this.panel.details(r, _);
    }, { pending: g, message: S } = this.panel.feedback(r), v = A ? w.length === 1 ? w[0].label : "Marche / arrêt" : "Détails", $ = A ? I(this.homeAssistant?.states, r)?.state : void 0, M = `${v}:${$ ?? ""}`, z = e.readings.filter((_) => _.inline), x = o ? void 0 : z.find((_) => _.kind === "mode"), E = z.find((_) => _.kind === "setpoint"), C = this.climateContents(e), q = C ? C.mode : x ? e.mode : void 0, H = x?.automatic, R = z.some((_) => _.kind === "power") && b ? b === "on" ? "Allumé" : "Éteint" : void 0, L = m ?? y?.join(" – "), J = [`${v} — ${n?.title ?? c}`, q?.label ?? R, L].filter(Boolean).join(" · "), de = e.available ? u === "climate" && !x && !C ? "mdi:thermostat" : h ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", me = t && E?.automatic ? y : void 0, oe = x && !H ? t ? x.normal : x.narrow : void 0, kt = !o && (u === "light" || !oe && (!t || !E || !!x)), ze = (_, O) => {
      const N = _.getBoundingClientRect();
      return O.clientX >= N.left && O.clientX < N.right && O.clientY >= N.top && O.clientY < N.bottom;
    }, tt = p`<button class="shortcut" type="button" data-domain=${u} data-band-focus=${r}
      style=${X({ "--lamp": n ? this.room?.iconColor : d, "--hvac": q?.color })}
      ?data-on=${n ? n.on : !!d}
      data-hvac-mode=${q?.key ?? f}
      ?data-selected=${!!C}
      ?data-setpoint-slot=${!C && t && u === "climate" && !oe && (x || !e.available) && !(me && H)}
      data-light-state=${b ?? f}
      title=${S ?? J}
      aria-label=${J} aria-busy=${String(g)} ?disabled=${this.inEditor()}
      @pointerdown=${(_) => {
      if (this.cancelHold(), this.cancelTap = !_.isPrimary || _.button !== 0, this.pressed = _.isTrusted && !this.cancelTap ? { target: _.currentTarget, action: M } : void 0, this.cancelTap || !_.isTrusted || !A) return;
      const O = _.currentTarget;
      O.setPointerCapture(_.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), O.isConnected && ze(O, _) && !this.config?.lighting?.disable_hold && k(O);
      }, 500);
    }}
      @pointermove=${(_) => {
      this.hold && !ze(_.currentTarget, _) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(_) => {
      ze(_.currentTarget, _) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(_) => {
      this.cancelTap && _.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(_) => _.preventDefault()}
      @keydown=${(_) => {
      (_.key === "ArrowDown" || _.key === "ContextMenu") && (_.preventDefault(), k(_.currentTarget)), _.repeat && _.preventDefault();
    }}
      @click=${(_) => {
      _.stopPropagation();
      const O = this.pressed?.target === _.currentTarget && this.pressed?.action === M;
      if (this.pressed = void 0, !_.isTrusted || _.detail && (this.cancelTap || !O) || this.inEditor()) return;
      if (!A) return k(_.currentTarget);
      const N = I(this.homeAssistant?.states, r)?.state;
      N !== "on" && N !== "off" || this.panel.activate(
        _,
        r,
        N === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${C ? p`
          ${C.icon ? p`<ha-icon aria-hidden="true" .icon=${de}></ha-icon>` : f}
          ${C.name && (t || !C.icon && !C.targetWidth) ? p`<span>${C.name}</span>` : f}
          ${t || a || !C.icon ? C.targets : f}` : p`
        ${n ? n.icon : kt && !(me && H) ? p`<ha-icon aria-hidden="true"
          .icon=${g ? "mdi:clock-outline" : de}></ha-icon>` : f}
        ${oe ? ue(oe, !1, " :") : f}
        ${t && H && q?.key === "off" ? p`<span>${q.label}</span>` : f}
        ${me ? p`<span class="band-dual" aria-hidden="true">${me.map((_, O) => p`
          <span data-tone=${O === 0 ? "heat" : "cool"}>
            ${H && q?.key === "heat_cool" ? p`<ha-icon .icon=${O === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : f}${_}
          </span>`)}</span>` : t && E && L ? E.automatic ? p`<span>${L}</span>` : ue(E.normal, !1, " :") : f}
        ${t && u === "climate" ? z.filter((_) => _.kind === "equipment-temperature" && !_.automatic).map((_) => ue(_.normal, !1, " :")) : f}`}
    </button>`;
    return Ke(r, u === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== f}>
       ${tt}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : f}
    </div>` : tt);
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
    const r = e.readings.filter((d) => d.inline), u = r.some((d) => d.kind === "brightness"), l = r.filter((d) => d.kind === "brightness" || !d.automatic || d.kind === "power" && !u), c = !e.available && (ae(this.config?.lighting?.readings?.power) || ae(this.config?.lighting?.readings?.brightness)), h = o === "on" ? "Allumé" : o === "off" ? "Éteint" : void 0;
    return l.length || c ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, h, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(d) => {
      this.inEditor() || this.panel.details(t, d.currentTarget);
    }}>${l.map((d) => d.automatic ? d.kind === "brightness" ? s : h : ue(d.normal, !1, " :"))}${c ? "Indisp." : f}</button>` : f;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], o = s.filter((_) => _.domain === "climate" ? t.climate?.information !== !1 : _.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = s.filter((_) => _.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && o.push(a[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !o.some((_) => _.domain === "light") ? s.find((_) => _.domain === "light") : void 0;
    r && o.unshift(r);
    const u = s, l = o.find((_) => _.domain === "light"), c = this.inEditor(), h = [], d = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : f, m = !!t.room_icon || Re(t) === "none", y = !e.icon && !e.iconEntity, b = !e.title && !e.area && l && m && y ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, w = [e.title, e.area].filter(Boolean).join(" · ") || b || (t.room_icon && d !== f ? l?.label || "Pièce" : ""), A = l ? this.lightReadingShortcut(l) : f;
    if (!l && t.lighting?.information && a.length > 1 && ae(t.lighting.readings?.power)) {
      const _ = a.filter((B) => B.power === "on").length, O = t.lighting.display ?? "both", N = O === "both" ? 68 : 44;
      h.push({ key: "light-reading", minimum: N, width: N, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${c}
          @click=${(B) => this.panel.details(a[0].id, B.currentTarget)}>
          ${O !== "value" ? p`<ha-icon .icon=${_ ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : f}
          ${O !== "icon" ? a.every((B) => B.available) ? `${_}/${a.length}` : "—" : f}
        </button>` });
    }
    const k = o.find((_) => _.domain === "climate"), g = t.climate?.hide_icon_when_off === !0 && k?.available === !0 && I(this.homeAssistant?.states, k.id)?.state === "off", S = n.width < 225 ? 58 : d !== f ? 84 : 62, v = d === f ? 16 : 43;
    w && h.push({
      key: "title",
      minimum: S,
      width: S,
      priority: 1,
      preferred: Math.max(S, this.headingWidth + v),
      fallback: !!l,
      render: () => {
        const _ = p`<div class="identity" ?data-icon-pending=${b && e.hasLightIconSlot}
        title=${w}>
        ${e.title ? p`<h2>${e.title}</h2>` : f}
        ${e.area ? p`<div class="area">${e.area}</div>` : f}
        ${b ? p`<span>${b}</span>` : f}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: _, icon: d, on: e.iconOn, title: w },
          !r
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${d}
          ${_}
        </div>`;
      }
    });
    for (const _ of e.metrics) {
      const { ids: O, description: N, variants: B, field: G, history: F } = _, Y = this.bandWidths[G];
      if (_.console || !Y || !O.length && !_.value) continue;
      const j = G === "show_temperature" && _i(t) && _.value ? this.temperatureTrend.direction : void 0, je = B.map((ee, he) => ({ variant: ee, width: Math.max(44, Y[he]), trend: void 0 })), $e = j ? [
        ...je.flatMap(({ variant: ee }, he) => ee.value || ee.kind === "icon" ? [{ variant: ee, width: Math.max(44, Y[he] + 17), trend: j }] : [])
      ] : je, we = $e.map((ee) => ee.width), Ue = j === "up" ? "en hausse" : j === "down" ? "en baisse" : "stable";
      h.push({
        key: G,
        minimum: Math.min(...we),
        width: we[0],
        alternatives: we,
        priority: G === "show_temperature" ? 2 : G === "show_humidity" ? 4 : G === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: ee, trend: he } = $e.find((At) => At.width <= C.widths.get(G));
          return p`
          <button type="button" data-metric=${G} data-band-focus=${G} class="metric" data-opening=${_.opening ?? f}
            style=${X({ "--measure-color": _.comfort })}
            data-opening-entity=${G.startsWith("opening:") ? O[0] : f}
           title=${he ? `${N} · Tendance ${Ue}` : N}
          data-variant=${ee.kind}
           aria-label=${he ? `${N} · Tendance ${Ue}` : N} ?disabled=${c || !O.length}
           @click=${(At) => O.length === 1 ? this.moreInfo(O[0], F) : this.panel.details("room", At.currentTarget)}>
           <span class="metric-body" aria-hidden="true">${ue(ee)}
             ${he ? p`<span class="trend" data-trend=${he}>
               <ha-icon .icon=${qi[he]}></ha-icon>
             </span>` : f}
           </span>
           ${ee.value && G === "show_temperature" ? this.graph("temperature") : ee.value && G === "show_humidity" ? this.graph("humidity") : f}
        </button>`;
        }
      });
    }
    for (const _ of o) {
      if (_ === l && w) continue;
      const O = _ === k && g, N = this.climateContents(_);
      if (N) {
        const { icon: j, name: je, width: $e, targetWidth: we } = N;
        if (O || !j && !je && !we) continue;
        const Ue = $e - N.nameWidth;
        h.push({
          key: "climate",
          width: $e,
          minimum: j ? 44 : Math.max(44, we || $e),
          alternatives: j && je && we ? [$e, Ue] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (ee) => this.shortcut(_, ee, void 0, !1, !1, C.widths.get("climate") === Ue)
        });
        continue;
      }
      const B = _.readings.some((j) => j.inline && (j.kind === "setpoint" && (_.compactValue || _.compactRange) || j.kind === "equipment-temperature" && !j.automatic));
      if (O && !B) continue;
      const G = _.domain === "light" ? A !== f : O ? B : t.climate?.show_target_temperature !== !1 && ae(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ae(t.climate.readings.current_temperature), F = _.domain === "climate" && _.readings.some((j) => j.inline && !j.automatic), Y = F || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      h.push({
        key: _.domain,
        minimum: O ? Y : 44,
        width: G ? _.domain === "climate" ? Y : 106 : 44,
        priority: _ === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !O,
        render: (j) => this.shortcut(_, j && G || F, void 0, _ !== r, O)
      });
    }
    if (w && A !== f) {
      const _ = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((O) => ae(O) && (O.content || O.mode && O.mode !== "auto")) ? 106 : 62;
      h.push({
        key: "light-reading",
        minimum: _,
        width: _,
        priority: 7,
        render: () => A
      });
    }
    const $ = e.metrics.some((_) => _.console), M = u.some((_) => _.commands.length || _.readings.length || !_.available && (_.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1)), z = !h.length && !u.length && !$;
    if (z && !this.image) return f;
    const x = l && !c ? this.panel.feedback(l.id).message : void 0;
    !z && t.show_more !== !1 && h.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${c}
         @click=${(_) => this.panel.details(u[0]?.id ?? "room", _.currentTarget)}>…</button>` });
    const E = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((O) => O.field.startsWith("opening:"))) {
        const O = ["title", ...Ht(t, !w), "more", "console"], N = new Map(
          e.metrics.filter((F) => F.legacyGroup).map((F) => [F.field, F.legacyGroup])
        ), B = (F) => {
          if (F === "light" || F === "light-reading") return "lighting";
          const Y = F.startsWith("opening:") ? N.get(F) ?? "openings" : F.startsWith("show_") ? F.slice(5) : F, j = t.indicator_order;
          return Dt(Y) && j?.includes("openings") && !j.includes(Y) ? "openings" : Y;
        }, G = (F) => {
          const Y = B(F), j = N.get(F) ?? F.slice(5);
          return O.indexOf(Y) * 3 + (Y !== "openings" || j === "doors" ? 0 : j === "windows" ? 1 : 2);
        };
        h.sort((F, Y) => G(F.key) - G(Y.key));
      }
      const _ = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return ki(n, _, h, !!this.image);
    };
    let C = E();
    if (g && k && !Pe(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !C.widths.has("climate") && t.show_more === !1 && !(l && C.widths.has(w ? "title" : "light"))) {
      const _ = h.findIndex((N) => N.key === "climate"), O = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${k.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${c}
          @click=${(N) => this.panel.details(k.id, N.currentTarget)}>Climat</button>`
      };
      _ >= 0 ? h.splice(_, 1, O) : h.push(O), C = E();
    }
    const q = l && l !== r && !t.lighting?.tap_details && l.commands.some((_) => _.key === "on" || _.key === "off"), H = l && C.widths.has(w ? "title" : "light") && (!q || !t.lighting?.disable_hold), R = C.widths.has("climate") || C.widths.has("light-reading") || H;
    t.show_more === !1 && !R && ($ || M) && (h.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (_) => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${$ ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${c}
          @click=${(O) => this.panel.details($ ? "room" : u[0]?.id ?? "room", O.currentTarget)}>
           ${_ ? $ ? "Détails" : "Réglages" : $ ? "Infos" : "Régler"}
        </button>` }), C = E());
    const { side: L, overlay: J, padding: de, blockPadding: me, size: oe } = C, kt = !this.image && t.band !== "side" && n.width >= 225 && ki({ width: n.width, height: 104 }, t.band, h, !1).rows.length === 2, ze = (_) => {
      const O = h.find((B) => B.key === _), N = C.widths.get(_);
      return p`<div class=${_ === "title" ? "band-identity" : "cell"} data-band-group=${_}
        style=${X({ width: `${N}px` })}>${O.render(N === O.width)}</div>`;
    }, tt = p`<div class="room-summary">
      ${w ? p`<strong>${w}</strong>` : f}
       ${e.metrics.map(({ description: _, ids: O, history: N }) => p`
        ${O.length === 1 ? f : p`<span>${_}</span>`}
        ${O.map((B) => Ke(B, p`
           <button type="button" ?disabled=${c} @click=${() => this.moreInfo(B, N)}>
            ${O.length === 1 ? _ : B}
          </button>`))}`)}
    </div>`;
    return p`
      ${this.image ? p`<div class="art" style=${X({
      bottom: !L && !J ? `${dn}px` : void 0,
      right: L ? `${ei(n.width)}px` : void 0
    })}>${ps(this.image, this.lights)}</div>` : f}
       ${C.rows.length ? p`<div class="band" ?data-side=${L} ?data-overlay=${J} ?data-immersive=${!!this.image}
        ?data-two-rows=${kt}
        style=${X({
      "--lamp": e.iconColor,
      width: L ? `${oe}px` : void 0,
      height: L ? void 0 : `${oe}px`,
      padding: `${me}px ${de}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(C, n)}
        ${C.rows.map((_) => {
      const O = _.filter((N) => N !== "title");
      return p`<div class="band-row">
            ${_.includes("title") ? ze("title") : f}
            ${O.length ? p`<div class="band-indicators">${ve(O, (N) => N, ze)}</div>` : f}
          </div>`;
    })}
        <span class="sr-only" role="status">${x}</span>
       </div>` : f}
      ${this.panel.render(
      u,
      c,
      this.homeAssistant,
      n.width,
      n.height,
      e.title,
      (_, O, N, B) => {
        this.panel.activate(
          _,
          O,
          N,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          B
        );
      },
      tt,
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
    return _s("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${X({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : f}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : f}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${X({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : f}${e.area ? p`<small>${e.area}</small>` : f}
          </div>` : f}
          ${e?.metrics.map(({ field: s, variants: o, sizing: a }) => (a ?? o).map((r) => p`
            <div class="metric-body" data-probe-metric=${s}>${ue(r, !0)}</div>
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" style=${X({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Z.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : f}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : f}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${X({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: o }) => {
      const a = e.metrics[s], r = a.variants[o];
      return p`
                   <li class="metric" data-metric=${a.field} data-variant=${r.kind} data-opening=${a.opening ?? f}
                      style=${X({ "--measure-color": a.comfort })}
                      data-opening-entity=${a.field.startsWith("opening:") ? a.ids[0] : f}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">${ue(r)}
                       ${a.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           <ha-icon aria-hidden="true" .icon=${qi[this.temperatureTrend.direction]}
                             class="trend" data-trend=${this.temperatureTrend.direction}></ha-icon>` : f}
                     </div>
                    <span class="sr-only">${a.description}</span>
                  </li>`;
    })}
            </ul>
          ` : f}
        </div>
      ` : f}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${X({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * Z.padding,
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
  static styles = [cn, xs, ms, Ls, ye`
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
    /* A thick theme border may extend under a row; keep its controls visible. */
    .band-row { position:relative; z-index:2 }
    .band:has(> .history) :is(.band-row,button) { text-shadow:0 1px 3px var(--noctis-surface),0 0 5px var(--noctis-surface) }
    .band button.metric:has(.history) { flex-direction:column; align-items:flex-end; justify-content:center; gap:1px }
    .history[data-style=mini] { position:static; width:min(100%,52px); height:13px; flex:none }
    :host {
      --noctis-intrinsic-height: ${le(Oi)}px;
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
      gap: ${le(Z.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${le(Z.padding)}px;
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
      inset-inline: min(${le(Z.padding)}px, 10cqw);
      inset-block-end: min(${le(Z.padding)}px, 10cqh);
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
      line-height: ${le(Z.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${le(Z.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${le(Z.gap)}px;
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
      block-size: ${le(Z.metricHeight)}px;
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
  `, Ss, Zs];
}
function fe(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function P(i) {
  return i.currentTarget.value;
}
class Ks extends Ne {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = rn(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Vt(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && U(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      bn(
        this.hass,
        ne[0],
        t,
        I(this.hass?.areas, e.area),
        jt(this.hass, e.area),
        n
      );
      const s = e.history;
      this.trend.sync(this.hass, n[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Mn(this, e);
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
  picker(e, t, n, s, o, a = !0, r, u) {
    const l = ($) => typeof r == "string" ? $ === r : r?.has($), c = Tt(this.hass, t, this.config?.area).filter(($) => !l($.id)), h = c.filter(($) => $.local && $.matching), d = typeof t != "string" && hn(t, jt(this.hass, this.config?.area)), m = typeof t != "string" && Ut(t, I(this.hass?.areas, this.config?.area)), y = t === "light" || t === "climate", b = y ? et(this.hass, this.config?.area).filter(($) => $.startsWith(`${t}.`)) : t === "opening" ? mn(this.hass, this.config?.area) : [], w = t === "opening" ? b : h.map(($) => $.id), A = y ? gt(this.hass, this.config?.area, t).filter(($) => !l($)) : m ? [m] : w.length === 1 ? w : [], k = n ?? (a ? A : []), g = this.searches.get(e) ?? "", S = this.advanced.has(e), v = c.filter(($) => !k.includes($.id) && (S || $.matching) && $.label.toLowerCase().includes(g.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !m && d ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : f}
      ${n === void 0 && m ? p`<small>Référence définie dans Home Assistant.</small>` : f}
      ${n === void 0 && !m && a && (y ? b.length : w.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : f}
      ${u ? f : k.length ? k.map(($) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${c.find((M) => M.id === $)?.label ?? $}</span>
        <button type="button" aria-label=${`Retirer ${$}`} @click=${() => o(k.filter((M) => M !== $))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${c.length > 10 || g ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${W(g)} @input=${($) => {
      this.searches.set(e, P($)), this.requestUpdate();
    }}>` : f}
      <select aria-label=${e} data-value="" @change=${($) => {
      const M = P($);
      v.some((z) => z.id === M) && (this.searches.delete(e), o(s ? [...k, M] : [M]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map(($) => p`<optgroup label=${$ ? "Dans la zone" : "Autres entités"}>
          ${v.filter((M) => M.local === $).slice(0, 100).map((M) => p`<option value=${M.id}>${M.label}</option>`)}
        </optgroup>`)}
      </select>
      ${v.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : f}
      ${a && n !== void 0 ? p`<button type="button" @click=${() => o(void 0)}>Suivre la zone</button>` : f}
      ${c.some(($) => !$.matching) ? this.checkbox("Avancé : inclure les entités atypiques", S, ($) => {
      $ ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : f}
      ${u ?? f}
    </div>`;
  }
  category(e, t, n, s) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${W(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : f}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = pn(this.hass, e), n = an(e), s = !n.length && !!e.openings, o = e.openings?.enabled ?? (!!e.openings || n.some((d) => lt(e, d) && U(e.metrics?.[d.key]) && e.metrics?.[d.key]?.opening_visibility !== "hidden")), a = (d) => this.changeConfig({ ...e, openings: { ...e.openings, items: d } }), r = new Set(n.flatMap(({ key: d }) => e.metrics?.[d]?.entities ?? [])), u = Tt(this.hass, "opening", e.area), l = new Map(t.map((d) => [d.entity, d])), c = (d) => a(d?.map((m) => l.get(m) ?? { entity: m })), h = p`<strong>Ouvertures configurées</strong>${ve(t, ({ entity: d }) => d, (d, m) => {
      const { entity: y } = d, b = u.find((k) => k.id === y)?.label ?? y, w = (k) => a(t.map((g) => g === d ? { ...d, ...k } : g)), A = (k) => {
        const g = [...t], S = m + k;
        S < 0 || S >= g.length || ([g[m], g[S]] = [g[S], g[m]], a(g.map((v) => ({ ...v, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${y}>
        <summary>${b}</summary>
        <fieldset>
          <label>Type
            <select data-value=${d.type ?? "auto"}
              @change=${(k) => w({ type: P(k) })}>
              ${fe({ auto: "Automatique", ...Object.fromEntries(Object.entries(qe).map(([k, g]) => [k, g.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${d.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([k, g]) => this.selector(
        g,
        { icon: {} },
        d[k],
        (S) => w({ [k]: typeof S == "string" ? S.trim() : void 0 }),
        () => p`<label>${g}<input .value=${W(d[k] ?? "")} placeholder="mdi:door"
                @change=${(S) => w({ [k]: P(S).trim() })}></label>`
      ))}
          ` : f}
          <label>Affichage
            <select data-value=${d.visibility ?? "always"}
              @change=${(k) => w({ visibility: P(k) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${b}`} aria-disabled=${String(m === 0)} @click=${() => A(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${b}`} aria-disabled=${String(m === t.length - 1)} @click=${() => A(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${b}`} @click=${() => a(t.filter((k) => k !== d))}>Retirer</button>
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
      t.length ? h : void 0
    )}
        ${n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((d) => {
      const m = e.metrics?.[d.key], y = [...new Set(m?.entities)], w = lt(e, d) && U(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && y.length > 0 && y.every((k) => !l.has(k)), A = () => {
        const k = m?.opening_icon && Xe[m.opening_icon], g = y.map((x) => ({
          entity: x,
          type: "custom",
          icon: k && k.closed || m?.icon?.trim() || d.inactiveIcon,
          open_icon: k && k.open || m?.icon?.trim() || d.icon,
          visibility: m?.opening_visibility === "open" ? "open" : "always",
          legacy_group: d.key
        })), S = { ...e.metrics };
        delete S[d.key];
        const v = Ht(e), $ = (x) => {
          const E = x.legacy_group, C = !E || e.indicator_order?.includes("openings") && !e.indicator_order.includes(E);
          return v.indexOf(C ? "openings" : E) * 3 + (E === "doors" ? 0 : E === "windows" ? 1 : 2);
        }, M = [...t, ...g].sort((x, E) => $(x) - $(E)), z = {
          ...e,
          [d.field]: void 0,
          metrics: S,
          openings: { ...e.openings, items: M }
        };
        delete z[d.field], this.changeConfig(z);
      };
      return p`${this.renderMetric(e, d)}
              ${w ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${A}>Séparer : ${d.label}</button>` : f}`;
    })}
        </fieldset></details>` : f}
      </fieldset>` : f}
    `);
  }
  renderMetric(e, t) {
    const { key: n, label: s, field: o } = t, a = e.metrics?.[n], r = lt(e, t) && U(a) && a?.opening_visibility !== "hidden", u = a?.mode ?? "icon";
    return this.category(s, r, (l) => {
      const c = { ...a };
      l && (delete c.visible, c.mode === "hidden" && delete c.mode, c.opening_visibility === "hidden" && delete c.opening_visibility), this.changeConfig({ ...e, [o]: l, ...l && a ? { metrics: { ...e.metrics, [n]: c } } : {} });
    }, p`${r ? p`<fieldset aria-label=${s}>
      ${this.picker(s, t, a?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      <label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", P(l) === "open") : this.changeMetric(n, "opening_visibility", P(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${u !== "value" ? p`<details><summary>Avancé</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", P(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Xe).map(([l, c]) => p`<option value=${l}>${c.label}</option>`)}
                 </select>
               </label>` : f}
        ${a?.opening_icon ? f : this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${W(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", P(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : f}
    </fieldset>` : f}`);
  }
  precisionSelection(e) {
    return p`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(P(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => p`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return p`
      <label><input type="checkbox" .checked=${W(t)}
          @change=${(s) => n(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [ne[0], ne[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
    for (const [g, S] of Object.entries(this.hass?.entities ?? {})) {
      if (!g.startsWith("sensor.") || !S?.device_id || S.hidden || S.entity_category) continue;
      const v = I(this.hass?.states, g);
      (!v || !v.attributes.device_class && ["unknown", "unavailable"].includes(v.state)) && a.add(S.device_id);
    }
    const r = t.map((g) => Tt(this.hass, g, e.area).filter((S) => {
      const v = I(this.hass?.entities, S.id);
      if (!S.matching || v?.hidden || v?.entity_category) return !1;
      const $ = v?.device_id, M = I(this.hass?.devices, $);
      return $ && M && o.set($, M.name_by_user || M.name || $), !0;
    })), u = r.map((g) => g.filter((S) => !s || I(this.hass?.entities, S.id)?.device_id === s)), l = (g) => {
      const S = { ...e.metrics }, v = { ...e, metrics: S, ambient_device: g || void 0 };
      if (g) for (const [$, M] of t.entries()) {
        const z = r[$].filter((E) => I(this.hass?.entities, E.id)?.device_id === g).map((E) => E.id), x = S[M.key];
        S[M.key] = { ...x, entities: z.length === 1 && !a.has(g) ? z : [] }, v[M.field] = z.length > 0, z.length && !U(x) && (S[M.key] = { ...S[M.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(v);
    }, c = (g) => e[`show_${g}`] !== !1 && U(e.metrics?.[g]), h = e.history ?? {}, d = (g) => this.changeConfig({ ...e, history: { ...h, ...g } }), m = t.filter(({ key: g }) => c(g) && e.metrics?.[g]?.mode !== "console"), y = h.style && h.style !== "off" && m.some(({ key: g }) => h[g] !== !1), b = h.profile ?? "custom", w = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, A = e.background?.cozy && w[e.background.cozy], k = (g, S) => {
      const [v, $] = at(h, g);
      return p`${["min", "max"].map((M, z) => p`<label>${S} · ${z ? "maximum" : "minimum"} (${g === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${W(String(z ? $ : v))}
          @change=${(x) => {
        const E = x.target, C = E.valueAsNumber;
        if (!Number.isFinite(C) || (z ? C <= v : C >= $) || g === "humidity" && (C < 0 || C > 100)) {
          E.value = String(z ? $ : v), E.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), E.reportValidity(), E.setCustomValidity("");
          return;
        }
        d({ [`${g}_${M}`]: C });
      }}></label>`)}`;
    };
    return this.category("Ambiance intérieure", n, (g) => this.changeConfig({ ...e, ambient_enabled: g }), p`
      <fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(g) => l(P(g))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !o.has(s) ? p`<option value=${s}>Appareil indisponible</option>` : f}
          ${Array.from(o, ([g, S]) => p`<option value=${g}>${S}</option>`)}
        </select></label>
        ${t.map(({ key: g, field: S, label: v }, $) => {
      const M = e.metrics?.[g], z = M?.entities, x = u[$], E = z?.[0];
      return s && !x.length && !E ? f : p`${this.checkbox(`Afficher ${$ ? "l’humidité" : "la température"}`, c(g), (C) => {
        const q = { ...M };
        C && (delete q.visible, q.mode === "hidden" && delete q.mode), this.changeConfig({ ...e, [S]: C, ...M ? { metrics: { ...e.metrics, [g]: q } } : {} });
      })}
          ${c(g) && !(s && x.length === 1 && E === x[0].id) ? p`<label>${v}<select aria-label=${v} data-value=${E ?? (z || s ? "-" : "")}
            @change=${(C) => {
        const q = P(C);
        this.changeMetric(g, "entities", q === "-" ? [] : q ? [q] : void 0);
      }}>
            ${s ? f : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${E && !x.some((C) => C.id === E) ? p`<option value=${E}>${E} · à vérifier</option>` : f}
            ${x.map((C) => p`<option value=${C.id}>${C.local ? "Zone · " : ""}${C.label}</option>`)}
          </select></label>
          ${!E && s && a.has(s) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !E && (s ? x.length > 1 : !z && x.filter((C) => C.local).length > 1 && !Ut(t[$], I(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : f}` : f}`;
    })}
        ${m.some((g) => g.key === "temperature") ? p`
          ${this.checkbox(
      "Afficher la tendance thermique",
      (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
      (g) => this.changeMetric("temperature", "show_trend", g)
    )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : f}` : f}
        ${m.length ? p`<label>Historique graphique<select data-value=${h.style ?? "off"}
          @change=${(g) => d({ style: P(g) })}>${fe(Pi)}</select></label>
          ${h.style && h.style !== "off" ? p`
            ${m.map(({ key: g, label: S }) => p`<div class="history-option">
              ${this.checkbox(`Historique · ${S}`, h[g] !== !1, (v) => d({ [g]: v }))}
              ${h[g] !== !1 && h.coloring !== "comfort" ? p`<input type="color" aria-label=${`Couleur · ${S}`} .value=${h[`${g}_color`] ?? Di[g]}
                @input=${(v) => d({ [`${g}_color`]: P(v) })}>` : f}</div>`)}
          ` : f}
          ${y && ji(h.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${h.width ?? "card"}
              @change=${(g) => d({ width: P(g) })}>${fe(Hi)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${h.layout ?? "overlay"}
              @change=${(g) => d({ layout: P(g) })}>${fe(Li)}</select></label>
            ${this.checkbox("Différencier les courbes", !!h.differentiate, (g) => d({ differentiate: g }))}
          ` : f}
          ${y ? p`<label>Coloration<select data-value=${h.coloring ?? "fixed"}
            @change=${(g) => d({ coloring: P(g) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : f}
          ${this.checkbox("Colorer également les valeurs actuelles", !!h.color_values, (g) => d({ color_values: g }))}
          ${h.color_values || y && h.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${b} @change=${(g) => d({ profile: P(g) })}>
              ${Object.entries(dt).map(([g, [S]]) => p`<option value=${g}>${S}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${at(h, "temperature").join(" à ")} °C · ${at(h, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!h.profile && A ? p`<small>Suggestion d’après l’illustration : ${dt[A][0]}.</small>` : f}
            ${b === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: g }) => h.color_values || h[g] !== !1).map(({ key: g, label: S }) => k(g, S))}
            </fieldset></details>` : f}` : f}
          ${y ? p`
            <label>Période<select data-value=${h.period ?? 6} @change=${(g) => d({ period: Number(P(g)) })}>
              ${[3, 6, 12, 24].map((g) => p`<option value=${g}>${g} h</option>`)}</select></label>
            <label>Opacité · ${h.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(h.opacity ?? 42)}
              @input=${(g) => d({ opacity: Number(P(g)) })}></label>` : f}` : f}
      </fieldset>`);
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], o = !!s && s.enabled !== !1, a = s?.information ?? o, r = e.lighting ?? {}, u = e.climate ?? {}, l = Pe(u), c = (x) => {
      const E = { enabled: o, information: a, ...s, ...x };
      !n && !s && (E.auto_entity = !0);
      for (const C of Object.keys(E)) E[C] === void 0 && delete E[C];
      this.changeConfig({ ...e, [t]: E });
    }, h = gt(this.hass, e.area, "climate"), d = u.entity ?? (u.auto_entity && h.length === 1 ? h[0] : void 0), m = I(this.hass?.states, d), { modes: y, single: b, range: w, on: A, off: k } = _n(m), g = b || w, S = {
      band_icon: a && l.band_icon,
      band_name: a && l.band_name,
      band_targets: a && l.band_targets
    }, v = (x) => {
      const E = { ...S, ...x };
      c({ ...E, display: void 0, information: !0 });
    }, $ = ii(this.hass, e.area, r).map(({ id: x }) => wn(I(this.hass?.states, x))), M = n ? p`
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
      u.entity ? [u.entity] : u.auto_entity ? void 0 : [],
      !1,
      (x) => c({ entity: x?.[0], auto_entity: x === void 0 })
    ), z = o || a;
    return this.category(
      n ? "Éclairage" : "Chauffage et climatisation",
      z,
      (x) => c({ information: x, enabled: !1, ...!n && x && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} }),
      p`
      <fieldset>
        ${M}
        ${n ? p`<label>Affichage<select data-value=${a ? r.display ?? "both" : "hidden"}
          @change=${(x) => c({
        information: P(x) !== "hidden",
        display: P(x) === "hidden" ? r.display : P(x)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox("Afficher l’icône du mode", S.band_icon, (x) => v({ band_icon: x }))}
          ${this.checkbox("Afficher le nom du mode", S.band_name, (x) => v({ band_name: x }))}
          ${g || S.band_targets || !m ? this.checkbox(
        "Afficher les consignes",
        S.band_targets,
        (x) => v({ band_targets: x })
      ) : f}
          ${S.band_icon || S.band_name || S.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!u.hide_icon_when_off,
        (x) => v({ hide_icon_when_off: x })
      ) : f}`}
        ${this.checkbox("Commandes", o, (x) => c({ enabled: x }))}
        ${o ? n ? p`
          ${Object.entries(Qi).map(([x, E]) => {
        const C = x;
        return C === "show_power" || $.some((q) => q?.[C]) ? this.checkbox(
          E,
          r[C] !== !1,
          (q) => c({ [C]: q })
        ) : f;
      })}
          ${r.show_power !== !1 && (r.global_entity || a && $.length === 1) ? p`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(x) => c({ tap_details: P(x) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${r.tap_details ? f : this.checkbox(
        "Appui long : ouvrir les réglages",
        !r.disable_hold,
        (x) => c({ disable_hold: !x })
      )}` : f}
        ` : d ? p`
          ${Object.entries(en).map(([x, E]) => {
        const C = x;
        return C === "show_setpoint" && g || C === "show_turn_on" && A || C === "show_turn_off" && (k || y?.includes("off")) ? this.checkbox(E, u[C] !== !1, (q) => c({ [C]: q })) : f;
      })}
          ${y?.some((x) => Object.hasOwn(Ce, x)) ? p`<strong>Modes proposés</strong>` : f}
          ${Object.entries(Ce).filter(([x]) => y?.includes(x)).map(([x, E]) => this.checkbox(
        E,
        u.modes?.[x] !== !1,
        (C) => c({ modes: { ...u.modes, [x]: C } })
      ))}
        ` : f : f}
        ${a ? p`
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(n ? re : pe).map(([x, { label: E }]) => {
        if (n && x !== "power" && !$.some((R) => R?.[`show_${x}`]) || !n && (x === "target_temperature" && !g || !d || x === "current_temperature" && m?.attributes.current_temperature === void 0)) return f;
        const C = s?.readings ?? {}, q = I(C, x), H = (R) => c({ readings: { ...C, [x]: { ...q, ...R } } });
        return !n && (u.display || l.explicit) && x !== "current_temperature" ? f : p`${this.checkbox(E, U(q), (R) => H({ visible: R, mode: q?.mode === "hidden" ? void 0 : q?.mode }))}
                ${U(q) ? p`<label>Icône · ${E}
                  <input .value=${W(q?.icon ?? "")} placeholder="Par défaut"
                    @change=${(R) => H({ icon: P(R).trim() })}></label>` : f}`;
      })}
          </fieldset></details>
        ` : f}
      </fieldset>`
    );
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), o = n[s], a = e.scene ? Nt(e.scene) : e.url, r = (l) => t({
      ...e,
      zones: n.map((c, h) => h === s ? { ...c, ...l } : c)
    }), u = (l, c, h) => this.picker(l, "zone", c ? [c] : [], !1, (d) => {
      d?.[0] && h(d[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? Ke(n.length, u("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : f}
        ${o ? p`
          <label>Zone active<select data-value=${s} @change=${(l) => {
      this.zoneIndex = Number(P(l)), this.requestUpdate();
    }}>${n.map((l, c) => p`<option value=${c}>${c + 1} · ${l.entity}</option>`)}</select></label>
          ${u("Entité de la zone", o.entity, (l) => r({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const c = l.currentTarget.getBoundingClientRect(), h = (d) => Math.min(100, Math.max(0, Math.round(d * 1e3) / 10));
      r({ x: h((l.clientX - c.left) / c.width), y: h((l.clientY - c.top) / c.height) });
    }}>
              <img alt="" src=${a ?? ""} referrerpolicy="no-referrer">
              ${n.map((l, c) => p`<b ?data-current=${c === s}
                style=${`left:${l.x}%;top:${l.y}%`}>${c + 1}</b>`)}
            </button>` : f}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, c]) => p`<label>${c} · ${o[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(o[l] ?? 100)}
                @input=${(h) => r({ [l]: h.target.valueAsNumber })}>
            </label>`)}
          ${o.layer ? f : p`
            ${o.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!o.dynamic,
      (l) => r({ dynamic: l })
    ) : f}
            <label>Teinte fixe ou de repli <input type="color" .value=${o.color ?? "#ffad56"}
              @change=${(l) => r({ color: P(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${W(o[l] ?? "")}
              @change=${(c) => {
      const h = c.target;
      h.setCustomValidity(!h.value || pt(h.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), h.reportValidity() && r({ mask: void 0, layer: void 0, [l]: h.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, c) => c !== s) })}>
            Supprimer cette zone</button>` : f}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (a, r = !1) => {
      const u = { ...e };
      r && (u.mode = a ? "immersive" : "standard");
      const l = { ...t };
      delete l.url, delete l.scene, delete l.cozy, r && t.cozy !== a?.cozy && delete l.sources, a || l.zones?.length ? u.background = { ...l, ...a } : delete u.background, this.changeConfig(u);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, o = t.cozy;
    return p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !o)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(Oe).map((a) => p`
            <button type="button" aria-pressed=${String(o === a)}
              @click=${() => n({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${ut(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : Ve[a][0]}
            </button>`) : f}
        </div>
        ${o ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Oe[o].map((a, r) => {
      if (It(o, r) === "binary_sensor") return f;
      const u = t.sources?.[r] || void 0, l = It(o, r), c = (d) => typeof d == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(d) && d.startsWith(`${l}.`), h = (d) => {
        const m = Oe[o].map((y, b) => t.sources?.[b] ?? "");
        m[r] = c(d) ? d : "", n({ ...t, sources: m });
      };
      return Ke(`${o}-${r}`, this.picker(
        a,
        l,
        u ? [u] : [],
        !1,
        (d) => h(d?.[0]),
        !1
      ));
    })}` : f}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(Ve).map((a) => p`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => n({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${Nt(a)}
                  @error=${(r) => {
      r.target.hidden = !0;
    }}>${Ve[a][0]}
              </button>`) : f}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : f}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${W(t.url ?? "")}
            @input=${(a) => {
      const r = a.target;
      r.setCustomValidity(!r.value || Yi(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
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
    ].map(([a, r, u]) => p`
          <label>${r} · ${t[a] ?? u} %
            <input type="range" min=${a === "zoom" ? 100 : 0} max=${a === "zoom" ? 300 : 100}
              .value=${String(t[a] ?? u)}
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
    const t = !e.room_icon && Re(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !ot(this.hass?.areas, e.area)), n = [...new Set(Ht(e, t).map((o) => Dt(o) ? "openings" : o))], s = (o, a) => {
      if (a < 0 || a >= n.length || n[a] === o) return;
      const r = n.filter((u) => u !== o);
      r.splice(a, 0, o), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${ve(n, (o) => o, (o, a) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), Dt(this.draggedGroup) || s(this.draggedGroup, a), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${Ie[o]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = o, r.dataTransfer?.setData("text/plain", Ie[o]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${Ie[o]}`} aria-disabled=${String(a === 0)}
                @click=${() => s(o, a - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${Ie[o]}`} aria-disabled=${String(a === n.length - 1)}
                @click=${() => s(o, a + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return f;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((c) => {
      const h = ot(t, c);
      return h ? [{ id: c, name: h }] : [];
    }).sort((c, h) => c.name.localeCompare(h.name)), s = e.area && !ot(t, e.area), { manual: o, ...a } = tn, r = e.background, u = r?.sources?.[4], l = (c) => {
      const h = Oe["salon-rustique"].map((d, m) => m === 4 ? c : r?.sources?.[m] ?? "");
      this.changeConfig({ ...e, background: { ...r, sources: h } });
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
                @change=${(c) => this.changeText("area", P(c))}>
              <option value="">Aucune zone</option>
              ${s ? p`<option value=${e.area}>Zone indisponible</option>` : f}
              ${n.map(({ id: c, name: h }) => p`<option value=${c}>${h}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : f}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([c, h]) => this.checkbox(
      h,
      e[c] !== !1,
      (d) => this.changeConfig({ ...e, [c]: d })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Re(e)} @change=${(c) => this.changeConfig({
      ...e,
      room_icon: P(c)
    })}>${fe(sn)}</select>
        </label>
        ${Re(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (c) => this.changeText("area_icon", typeof c == "string" ? c.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${W(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(c) => this.changeText("area_icon", P(c).trim())}>
          </label>`
    ) : f}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${W(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(c) => this.changeText("name", c.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${W(String(e.title_size ?? 24))}
              @change=${(c) => {
      const h = c.target;
      h.value && h.reportValidity() && this.changeConfig({ ...e, title_size: h.valueAsNumber });
    }}>
          </label>
        ` : f}

        ${!e.mode && !e.band && ke(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Lt}
          @change=${(c) => this.changeConfig({
      ...e,
      presentation: P(c)
    })}>
          ${fe(a)}
          ${e.presentation === "manual" ? p`<option value="manual">${o}</option>` : f}
        </select>` : f}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${ke(e)} @change=${(c) => {
      const h = P(c), d = e.background;
      this.changeConfig(h === "immersive" && !d?.cozy && !d?.url && !d?.scene ? { ...e, mode: h, background: { ...d, cozy: "salon" } } : { ...e, mode: h });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(c) => this.changeConfig({
      ...e,
      band: P(c)
    })}>${fe(nn)}</select>
        </label>
        ${ke(e) === "standard" ? p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(c) => this.changeConfig({
      ...e,
      illumination: P(c)
    })}>${fe(on)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${W(String(e.illumination_intensity ?? 70))}
              @input=${(c) => this.changeConfig({
      ...e,
      illumination_intensity: c.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : f}
        ` : f}
        ${Re(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (c) => this.changeConfig({ ...e, color_icon: c })
    ) : f}
        ${ke(e) === "immersive" ? this.gallery(e) : f}
        </fieldset></details>
        <details><summary>Équipements et informations</summary><fieldset>
          ${this.equipment(e, "lighting")}
          ${this.ambient(e)}
          ${this.renderOpenings(e)}
          ${this.equipment(e, "climate")}
          ${this.renderMetric(e, ne[2])}
          ${ke(e) === "immersive" && r?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!u || this.advanced.has("fire"), (c) => {
      c ? this.advanced.add("fire") : (this.advanced.delete("fire"), l("")), this.requestUpdate();
    }, p`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      u ? [u] : [],
      !1,
      (c) => l(c?.[0] ?? ""),
      !1
    )}</fieldset>`) : f}
        </fieldset></details>
        <details><summary>Réglages avancés</summary><fieldset>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (c) => this.changeConfig({ ...e, show_more: c }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          ${e.ambient_enabled !== !1 ? [ne[0], ne[1]].map(({ field: c, key: h, label: d }) => {
      const m = e.metrics?.[h];
      if (e[c] === !1 || !U(m)) return f;
      const y = m?.mode === "icon" || !m?.mode && h === "humidity";
      return p`<strong>${d}</strong>
              ${h === "temperature" ? this.precisionSelection(m?.precision) : f}
              ${this.checkbox(`Icône · ${d}`, y, (b) => this.changeMetric(h, "mode", b ? "icon" : "value"))}
              ${y ? this.selector(
        `Icône personnalisée · ${d}`,
        { icon: {} },
        m?.icon,
        (b) => this.changeMetric(h, "icon", typeof b == "string" ? b : void 0),
        () => p`<label>Icône personnalisée · ${d}<input .value=${W(m?.icon ?? "")}
                  @change=${(b) => this.changeMetric(h, "icon", P(b))}></label>`
      ) : f}`;
    }) : f}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [cn, ye`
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
customElements.get(Pt) || customElements.define(Pt, Ks);
customElements.get(Ye) || customElements.define(Ye, Js);
const Ii = window.customCards ??= [];
Ii.some(({ type: i }) => i === Ye) || Ii.push({
  type: Ye,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
