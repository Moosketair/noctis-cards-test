function H(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function I(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function at(i, e) {
  const t = I(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function _n(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const ut = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function rt(i, e) {
  const t = i.profile ?? "custom", [, n, s] = ut[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? s] : [n, s];
}
function Pi(i, e) {
  return i === "temperature" ? e ? ["#1854ba", "#096934", "#bc2727"] : ["#599aff", "#68df81", "#ff6860"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function Ni(i, e, t) {
  const n = rt(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function xn(i, e, t, n, s) {
  const o = Number(t), a = Ni(i, e, n);
  if (!(!t.trim() || !Number.isFinite(o) || !a))
    return Pi(e, s)[o < a[0] - 1e-9 ? 0 : o > a[1] + 1e-9 ? 2 : 1];
}
function kn(i, e, t, n) {
  const s = Ni(i, e, t.unit);
  if (!s) return;
  const [o, a] = s.map((c, u) => c < t.lo - 1e-9 || !u && c <= t.lo + 1e-9 ? 1 : c > t.hi + 1e-9 || u && c >= t.hi - 1e-9 ? 0 : 0.5 - (c - t.middle) / t.range * 0.68), [r, h, l] = Pi(e, n);
  return [{ offset: a, color: l }, { offset: a, color: h }, { offset: o, color: h }, { offset: o, color: r }];
}
const Hi = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, ji = { temperature: "#ffb54d", humidity: "#54baff" };
function An(i) {
  if (i !== void 0) {
    if (!H(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(Hi, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(ut, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity].some((e) => e !== void 0 && typeof e != "boolean") || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function Sn(i, e, t, n, s, o) {
  const a = n * 36e5, r = t - a, h = [];
  let l = [], c = -1 / 0;
  for (const $ of i) {
    if (!H($) || typeof $.lu != "number" || !Number.isFinite($.lu)) return "";
    const k = $.lu * 1e3;
    if (k <= c || k > t + 1) return "";
    c = k;
    const A = typeof $.s == "string" && $.s.trim() ? Number($.s) : NaN;
    if (!Number.isFinite(A) || !H($.a) || $.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || h.push(l), k <= r && (l.length = 0), l.push([Math.max(r, k), A]);
  }
  l.length && l.at(-1)[1] === s && c < t && l.push([t, s]);
  const u = h.filter(($) => $.length > 1).slice(-48);
  if (!u.length) return "";
  let d = 1 / 0, f = -1 / 0;
  for (const $ of u) for (const [, k] of $)
    d = Math.min(d, k), f = Math.max(f, k);
  const v = Math.max(f - d, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  o?.({ middle: (d + f) / 2, range: v, unit: e, lo: d, hi: f });
  const g = Math.floor(144 / u.length);
  return u.map(($) => {
    const k = Math.min($.length, g), A = Array.from({ length: k }, (y, w) => {
      const [C, E] = $[Math.round(w * ($.length - 1) / (k - 1))], x = Math.round((C - r) / a * 1e4) / 10, z = Math.round(500 - (E - (d + f) / 2) / v * 680) / 10;
      return { x, y: z };
    }), b = (y) => {
      const w = A[y], C = A[y + 1];
      return w && C && w.x < C.x ? (C.y - w.y) / (C.x - w.x) : 0;
    }, S = (y) => {
      const w = b(y - 1), C = b(y);
      return w * C > 0 ? Math.sign(w) * Math.min(Math.abs(w), Math.abs(C)) : 0;
    };
    return A.map(({ x: y, y: w }, C) => {
      if (!C) return `M${y} ${w}`;
      const E = A[C - 1], x = (y - E.x) / 3;
      return `C${(E.x + x).toFixed(2)} ${(E.y + x * S(C - 1)).toFixed(2)} ${(y - x).toFixed(2)} ${(w - x * S(C)).toFixed(2)} ${y} ${w}`;
    }).join("");
  }).join("");
}
const lt = globalThis, Bt = lt.ShadowRoot && (lt.ShadyCSS === void 0 || lt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Wt = /* @__PURE__ */ Symbol(), ii = /* @__PURE__ */ new WeakMap();
let Di = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Wt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Bt && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = ii.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ii.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const le = (i) => new Di(typeof i == "string" ? i : i + "", void 0, Wt), be = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, o) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[o + 1], i[0]);
  return new Di(t, i, Wt);
}, Cn = (i, e) => {
  if (Bt) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = lt.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, ni = Bt ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return le(t);
})(i) : i;
const { is: Mn, defineProperty: zn, getOwnPropertyDescriptor: En, getOwnPropertyNames: Tn, getOwnPropertySymbols: On, getPrototypeOf: qn } = Object, vt = globalThis, si = vt.trustedTypes, In = si ? si.emptyScript : "", Rn = vt.reactiveElementPolyfillSupport, Ve = (i, e) => i, Tt = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? In : null;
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
} }, Li = (i, e) => !Mn(i, e), oi = { attribute: !0, type: String, converter: Tt, reflect: !1, useDefault: !1, hasChanged: Li };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), vt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Te = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = oi) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && zn(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: o } = En(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? oi;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ve("elementProperties"))) return;
    const e = qn(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ve("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ve("properties"))) {
      const t = this.properties, n = [...Tn(t), ...On(t)];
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
      for (const s of n) t.unshift(ni(s));
    } else e !== void 0 && t.push(ni(e));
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
    return Cn(e, this.constructor.elementStyles), e;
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
      const o = (n.converter?.toAttribute !== void 0 ? n.converter : Tt).toAttribute(t, n.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = n.getPropertyOptions(s), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : Tt;
      this._$Em = s;
      const r = a.fromAttribute(t, o.type);
      this[s] = r ?? this._$Ej?.get(s) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, o) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (o = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? Li)(o, t) || n.useDefault && n.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
Te.elementStyles = [], Te.shadowRootOptions = { mode: "open" }, Te[Ve("elementProperties")] = /* @__PURE__ */ new Map(), Te[Ve("finalized")] = /* @__PURE__ */ new Map(), Rn?.({ ReactiveElement: Te }), (vt.reactiveElementVersions ??= []).push("2.1.2");
const Vt = globalThis, ai = (i) => i, ht = Vt.trustedTypes, ri = ht ? ht.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ui = "$lit$", fe = `lit$${Math.random().toFixed(9).slice(2)}$`, Fi = "?" + fe, Pn = `<${Fi}>`, Se = document, Ze = () => Se.createComment(""), Je = (i) => i === null || typeof i != "object" && typeof i != "function", Gt = Array.isArray, Nn = (i) => Gt(i) || typeof i?.[Symbol.iterator] == "function", At = `[ 	
\f\r]`, Be = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, li = /-->/g, ci = />/g, we = RegExp(`>|${At}(?:([^\\s"'>=/]+)(${At}*=${At}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), di = /'/g, ui = /"/g, Bi = /^(?:script|style|textarea|title)$/i, Wi = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = Wi(1), hi = Wi(2), X = /* @__PURE__ */ Symbol.for("lit-noChange"), m = /* @__PURE__ */ Symbol.for("lit-nothing"), pi = /* @__PURE__ */ new WeakMap(), ke = Se.createTreeWalker(Se, 129);
function Vi(i, e) {
  if (!Gt(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ri !== void 0 ? ri.createHTML(e) : e;
}
const Hn = (i, e) => {
  const t = i.length - 1, n = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Be;
  for (let r = 0; r < t; r++) {
    const h = i[r];
    let l, c, u = -1, d = 0;
    for (; d < h.length && (a.lastIndex = d, c = a.exec(h), c !== null); ) d = a.lastIndex, a === Be ? c[1] === "!--" ? a = li : c[1] !== void 0 ? a = ci : c[2] !== void 0 ? (Bi.test(c[2]) && (s = RegExp("</" + c[2], "g")), a = we) : c[3] !== void 0 && (a = we) : a === we ? c[0] === ">" ? (a = s ?? Be, u = -1) : c[1] === void 0 ? u = -2 : (u = a.lastIndex - c[2].length, l = c[1], a = c[3] === void 0 ? we : c[3] === '"' ? ui : di) : a === ui || a === di ? a = we : a === li || a === ci ? a = Be : (a = we, s = void 0);
    const f = a === we && i[r + 1].startsWith("/>") ? " " : "";
    o += a === Be ? h + Pn : u >= 0 ? (n.push(l), h.slice(0, u) + Ui + h.slice(u) + fe + f) : h + fe + (u === -2 ? r : f);
  }
  return [Vi(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Ke {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let o = 0, a = 0;
    const r = e.length - 1, h = this.parts, [l, c] = Hn(e, t);
    if (this.el = Ke.createElement(l, n), ke.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = ke.nextNode()) !== null && h.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(Ui)) {
          const d = c[a++], f = s.getAttribute(u).split(fe), v = /([.?@])?(.*)/.exec(d);
          h.push({ type: 1, index: o, name: v[2], strings: f, ctor: v[1] === "." ? Dn : v[1] === "?" ? Ln : v[1] === "@" ? Un : yt }), s.removeAttribute(u);
        } else u.startsWith(fe) && (h.push({ type: 6, index: o }), s.removeAttribute(u));
        if (Bi.test(s.tagName)) {
          const u = s.textContent.split(fe), d = u.length - 1;
          if (d > 0) {
            s.textContent = ht ? ht.emptyScript : "";
            for (let f = 0; f < d; f++) s.append(u[f], Ze()), ke.nextNode(), h.push({ type: 2, index: ++o });
            s.append(u[d], Ze());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Fi) h.push({ type: 2, index: o });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(fe, u + 1)) !== -1; ) h.push({ type: 7, index: o }), u += fe.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const n = Se.createElement("template");
    return n.innerHTML = e, n;
  }
}
function je(i, e, t = i, n) {
  if (e === X) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const o = Je(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = je(i, s._$AS(i, e.values), s, n)), e;
}
class jn {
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
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? Se).importNode(t, !0);
    ke.currentNode = s;
    let o = ke.nextNode(), a = 0, r = 0, h = n[0];
    for (; h !== void 0; ) {
      if (a === h.index) {
        let l;
        h.type === 2 ? l = new Le(o, o.nextSibling, this, e) : h.type === 1 ? l = new h.ctor(o, h.name, h.strings, this, e) : h.type === 6 && (l = new Fn(o, this, e)), this._$AV.push(l), h = n[++r];
      }
      a !== h?.index && (o = ke.nextNode(), a++);
    }
    return ke.currentNode = Se, s;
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
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = je(this, e, t), Je(e) ? e === m || e == null || e === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : e !== this._$AH && e !== X && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Nn(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== m && Je(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Se.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Ke.createElement(Vi(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const o = new jn(s, this), a = o.u(this.options);
      o.p(t), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = pi.get(e.strings);
    return t === void 0 && pi.set(e.strings, t = new Ke(e)), t;
  }
  k(e) {
    Gt(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const o of e) s === t.length ? t.push(n = new Le(this.O(Ze()), this.O(Ze()), this, this.options)) : n = t[s], n._$AI(o), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = ai(e).nextSibling;
      ai(e).remove(), e = n;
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
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = o, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = m;
  }
  _$AI(e, t = this, n, s) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) e = je(this, e, t, 0), a = !Je(e) || e !== this._$AH && e !== X, a && (this._$AH = e);
    else {
      const r = e;
      let h, l;
      for (e = o[0], h = 0; h < o.length - 1; h++) l = je(this, r[n + h], t, h), l === X && (l = this._$AH[h]), a ||= !Je(l) || l !== this._$AH[h], l === m ? e = m : e !== m && (e += (l ?? "") + o[h + 1]), this._$AH[h] = l;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Dn extends yt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === m ? void 0 : e;
  }
}
class Ln extends yt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== m);
  }
}
class Un extends yt {
  constructor(e, t, n, s, o) {
    super(e, t, n, s, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = je(this, e, t, 0) ?? m) === X) return;
    const n = this._$AH, s = e === m && n !== m || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, o = e !== m && (n === m || s);
    s && this.element.removeEventListener(this.name, this, n), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Fn {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    je(this, e);
  }
}
const Bn = { I: Le }, Wn = Vt.litHtmlPolyfillSupport;
Wn?.(Ke, Le), (Vt.litHtmlVersions ??= []).push("3.3.3");
const Vn = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const o = t?.renderBefore ?? null;
    n._$litPart$ = s = new Le(e.insertBefore(Ze(), o), o, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const Zt = globalThis;
let Pe = class extends Te {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Vn(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return X;
  }
};
Pe._$litElement$ = !0, Pe.finalized = !0, Zt.litElementHydrateSupport?.({ LitElement: Pe });
const Gn = Zt.litElementPolyfillSupport;
Gn?.({ LitElement: Pe });
(Zt.litElementVersions ??= []).push("4.2.2");
const me = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, $t = (i) => (...e) => ({ _$litDirective$: i, values: e });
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
const Gi = "important", Zn = " !" + Gi, Y = $t(class extends wt {
  constructor(i) {
    if (super(i), i.type !== me.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const o = typeof s == "string" && s.endsWith(Zn);
        n.includes("-") || o ? t.setProperty(n, o ? s.slice(0, -11) : s, o ? Gi : "") : t[n] = s;
      }
    }
    return X;
  }
});
const { I: Jn } = Bn, mi = (i) => i, Kn = (i) => i.strings === void 0, fi = () => document.createComment(""), We = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const o = n.insertBefore(fi(), s), a = n.insertBefore(fi(), s);
    t = new Jn(o, a, i, i.options);
  } else {
    const o = t._$AB.nextSibling, a = t._$AM, r = a !== i;
    if (r) {
      let h;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (h = i._$AU) !== a._$AU && t._$AP(h);
    }
    if (o !== s || r) {
      let h = t._$AA;
      for (; h !== o; ) {
        const l = mi(h).nextSibling;
        mi(n).insertBefore(h, s), h = l;
      }
    }
  }
  return t;
}, _e = (i, e, t = i) => (i._$AI(e, t), i), Yn = {}, Jt = (i, e = Yn) => i._$AH = e, Xn = (i) => i._$AH, St = (i) => {
  i._$AR(), i._$AA.remove();
};
const Ye = $t(class extends wt {
  constructor() {
    super(...arguments), this.key = m;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Jt(i), this.key = e), t;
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
function Ot(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function pt(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function Qn(i, e = []) {
  return Oe[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: pt(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: pt(i, n) }
  }] : []);
}
function mt(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function es(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!H(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !mt(e.mask, !0) || e.layer !== void 0 && !mt(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function ts(i, e) {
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
function nt(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const o = e.attributes, a = Array.isArray(o.supported_color_modes) ? o.supported_color_modes : [o.color_mode], r = a.some((u) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u)), h = o.brightness, l = r && typeof h == "number" && Number.isFinite(h) ? Math.max(0, Math.min(255, h)) / 255 : 1, c = a.some((u) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u));
  return { power: s * l, color: i.dynamic && c ? ts(o, t) : t };
}
function is(i, e) {
  const t = new Set(i.map((h) => h.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (h) => {
    const l = I(n, h)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((c) => typeof c == "string") : [];
  }, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function r(h) {
    const l = o.get(h);
    if (l) return l;
    const c = [h], u = new Set(c), d = /* @__PURE__ */ new Set();
    for (; c.length; ) {
      const v = c.pop(), g = s(v);
      g.length || d.add(v);
      for (const $ of g)
        u.has($) || (u.add($), c.push($));
    }
    u.delete(h);
    const f = { seen: u, leaves: d };
    return o.set(h, f), f;
  }
  return i.map((h) => {
    const l = I(n, h.entity);
    if (l?.state !== "on" || !s(h.entity).length) return nt(h, l);
    const { seen: c, leaves: u } = r(h.entity), d = new Set(u);
    for (const v of c)
      if (t.has(v))
        for (const g of r(v).leaves) d.delete(g);
    for (const v of d)
      a.has(v) ? d.delete(v) : a.add(v);
    if (d.size === u.size) return nt(h, l);
    let f = nt(h);
    for (const v of d) {
      const g = nt(h, I(n, v));
      g.power > f.power && (f = g);
    }
    return f;
  });
}
function T(i, e, t, n, s, o = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${o}"/>`;
}
const V = "#101426", te = "url(#oak)", ie = "url(#cloth)", qt = "url(#sky)", ft = (i) => T(i, 312, 10, 82, V), gi = ft(352) + ft(676) + T(335, 299, 369, 17, te), bi = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', vi = (i) => T(i, 253, 77, 60, ie, 14), ze = (i) => ft(i + 5) + ft(i + 86) + T(i, 259, 100, 79, ie, 22), ns = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + T(128, 306, 74, 87, te, 21), ss = T(385, 0, 3, 104, V) + T(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${V}"/>`, Ct = Array.from({ length: 5 }, (i, e) => T(300 + e * 58, 130, 56, 160, ie)).join(""), st = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${V}" stroke="#637189" stroke-width="8"/>`, os = [0, 1, 2].map((i) => T(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, te) + T(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, V)).join(""), Ge = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", T(302, 228, 400, 149, ie, 34) + vi(343) + vi(580) + T(282, 293, 445, 83, V, 24) + T(329, 309, 351, 35, ie, 13) + T(449, 363, 83, 55, V) + T(382, 355, 214, 15, te, 8)],
  cuisine: ["Cuisine", Ct + T(276, 54, 347, 127, te) + T(280, 181, 339, 4, "#ffcb81") + bi + T(245, 274, 482, 112, te) + T(230, 268, 510, 13, "#bdb7b7") + T(325, 293, 126, 87, V) + T(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", ze(305) + ze(588) + gi + ze(394) + T(485, 239, 42, 60, te, 20) + T(496, 224, 19, 25, te)],
  chambre: ["Chambre", T(264, 188, 358, 183, te, 34) + T(280, 235, 152, 74, "#e1c4ab", 24) + T(447, 235, 151, 74, "#bcaeae", 24) + T(245, 286, 479, 109, ie, 27) + T(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", gi + T(511, 233, 19, 68, V) + T(411, 147, 222, 130, V, 9) + T(417, 153, 210, 115, qt) + ze(379) + T(368, 227, 122, 98, ie, 19)],
  bains: ["Salle de bains", Ct + bi + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${ie}"/>` + T(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Ct + T(349, 203, 117, 139, "#c2cad4", 14) + T(389, 311, 98, 79, ie, 10) + T(353, 283, 229, 77, "#a4adbf", 38) + T(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", T(288, 187, 403, 202, ie) + T(271, 171, 437, 22, te) + st(391, 300) + st(586, 300) + T(299, 201, 380, 22, V) + T(479, 111, 77, 60, ie, 14)],
  garage: ["Garage", T(232, 56, 493, 335, V) + Array.from({ length: 6 }, (i, e) => T(240, 65 + e * 50, 478, 47, ie)).join("") + st(357, 345) + st(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + T(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", T(311, 48, 203, 342, te) + T(470, 211, 31, 8, "#f4c985") + T(536, 306, 159, 82, V) + T(523, 291, 184, 20, te)],
  couloir: ["Couloir", os + T(398, 125, 125, 195, qt) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", T(0, 247, 800, 9, V) + Array.from({ length: 10 }, (i, e) => T(20 + e * 80, 251, 5, 120, V)).join("") + ze(290) + ze(579) + T(470, 304, 10, 95, V) + T(409, 299, 134, 11, te)]
}, yi = /* @__PURE__ */ new Map();
function It(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = yi.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (o, a) => T(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + T(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${T(0, 0, 800, 450, qt)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : T(-117, -240, 635, 611, "url(#wall)") + T(532, 0, 10, 375, V) + T(738, 0, 14, 375, V)}
    ${T(0, 368, 800, 83, V)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${ns}${Ge[i][1]}${ss}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return yi.set(i, s), s;
}
function Zi(i, e = !1) {
  if (mt(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function as(i) {
  if (i === void 0) return;
  if (!H(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Ge, i.scene) || i.url !== void 0) || i.url !== void 0 && !Zi(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(Oe, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${Ot(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (es(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function rs(i, e) {
  const t = i.cozy ? pt(i.cozy) : i.scene ? It(i.scene) : i.url;
  if (!t) return m;
  const n = i.x ?? 50, s = i.y ?? 50;
  return Ye(t, p`<div class="scene" aria-hidden="true" style=${Y({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${Y({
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
          style=${Y({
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
const ls = be`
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
`, cs = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, ds = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function L(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function ae(i) {
  return L(i) && i?.mode !== "console";
}
function Ji(i, e) {
  if (!H(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(cs, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(ds, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Ce = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Ki = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Yi = {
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
}, he = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function Ne(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function He(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function us(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, o, a] of [
    [e, Ki, re, "Éclairages"],
    [t, Yi, he, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!H(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (n.readings !== void 0) {
        if (!H(n.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [r, h] of Object.entries(n.readings)) {
          if (!Object.hasOwn(o, r)) throw new Error(`Information inconnue : ${r}.`);
          Ji(h, r);
        }
      }
    }
  if (H(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !He("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !He("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (H(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !He("climate", t.entity) || t.modes !== void 0 && (!H(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(Ce, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const Xe = "noctis-room-card", $i = `custom:${Xe}`, Rt = "noctis-room-card-editor", ne = [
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
], Xi = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Qi = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, en = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, tn = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, Qe = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, hs = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, qe = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Qe.garage
};
function Kt(i) {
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
}, ps = ne.filter((i) => "coverClasses" in i);
function nn(i) {
  return ps.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function Pt(i) {
  return i === "doors" || i === "windows";
}
const wi = Object.keys(Ie);
function Nt(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...wi.slice(0, -2), "lighting", "climate"] : wi;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function xe(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Re(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Ht = "auto", ms = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function et(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function sn(i) {
  if (!H(i) || i.type !== $i)
    throw new Error(`Type de carte attendu : ${$i}.`);
  if (An(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const s of ["name", "area", "area_icon", "ambient_device"])
    if (i[s] != null && typeof i[s] != "string")
      throw new Error(`Le champ ${s} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(Xi, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const s of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...ne.map(({ field: o }) => o)])
    if (i[s] !== void 0 && typeof i[s] != "boolean")
      throw new Error(`Le champ ${s} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!H(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const s of ne) {
      const o = i.metrics[s.key];
      if (o === void 0) continue;
      if (!H(o)) throw new Error(`Réglages invalides : ${s.label}.`);
      if (Ji(o, s.label), o.opening_icon !== void 0 && (s.key !== "doors" && s.key !== "windows" || typeof o.opening_icon != "string" || !Object.hasOwn(Qe, o.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${s.label}.`);
      if (o.opening_visibility !== void 0 && (!("coverClasses" in s) || typeof o.opening_visibility != "string" || !Object.hasOwn(hs, o.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${s.label}.`);
      if (o.active_only !== void 0 && (s.key !== "presence" || typeof o.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (o.show_trend !== void 0 && (s.key !== "temperature" || typeof o.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${s.label}.`);
      if (on(s) && o.precision !== void 0 && (typeof o.precision != "number" || !Number.isInteger(o.precision) || o.precision < 0 || o.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = o.entities;
      if (a !== void 0 && (!Array.isArray(a) || s.domain === "sensor" && a.length > 1 || a.some((r) => typeof r != "string" || !ms.test(r) || !et(s, r))))
        throw new Error(`Sélection d’entités invalide : ${s.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!H(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const s = /* @__PURE__ */ new Set();
      for (const o of e.items) {
        if (!H(o) || !Kt(o.entity) || s.has(o.entity) || o.type !== void 0 && (typeof o.type != "string" || o.type !== "auto" && o.type !== "custom" && !Object.hasOwn(qe, o.type)) || o.visibility !== void 0 && o.visibility !== "always" && o.visibility !== "open" || o.legacy_group !== void 0 && o.legacy_group !== "doors" && o.legacy_group !== "windows" || [o.icon, o.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        s.add(o.entity);
      }
    }
  }
  if (us(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((s) => typeof s != "string" || !Object.hasOwn(Ie, s)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(Qi, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(en, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(tn, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (as(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i };
  t.history?.style === "wave" && (t.history = { ...t.history, style: "fine" });
  const n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function on(i) {
  return i.key === "temperature";
}
function fs(i) {
  return ne.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return ct(i, e) && L(t) && t?.opening_visibility !== "hidden";
  });
}
function _i(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function ct(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const xi = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) n.set(i[s], s);
  return n;
}, ge = $t(class extends wt {
  constructor(i) {
    if (super(i), i.type !== me.CHILD) throw Error("repeat() can only be used in text expressions");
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
    const s = Xn(i), { values: o, keys: a } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = a, o;
    const r = this.ut ??= [], h = [];
    let l, c, u = 0, d = s.length - 1, f = 0, v = o.length - 1;
    for (; u <= d && f <= v; ) if (s[u] === null) u++;
    else if (s[d] === null) d--;
    else if (r[u] === a[f]) h[f] = _e(s[u], o[f]), u++, f++;
    else if (r[d] === a[v]) h[v] = _e(s[d], o[v]), d--, v--;
    else if (r[u] === a[v]) h[v] = _e(s[u], o[v]), We(i, h[v + 1], s[u]), u++, v--;
    else if (r[d] === a[f]) h[f] = _e(s[d], o[f]), We(i, s[u], s[d]), d--, f++;
    else if (l === void 0 && (l = xi(a, f, v), c = xi(r, u, d)), l.has(r[u])) if (l.has(r[d])) {
      const g = c.get(a[f]), $ = g !== void 0 ? s[g] : null;
      if ($ === null) {
        const k = We(i, s[u]);
        _e(k, o[f]), h[f] = k;
      } else h[f] = _e($, o[f]), We(i, s[u], $), s[g] = null;
      f++;
    } else St(s[d]), d--;
    else St(s[u]), u++;
    for (; f <= v; ) {
      const g = We(i, h[v + 1]);
      _e(g, o[f]), h[f++] = g;
    }
    for (; u <= d; ) {
      const g = s[u++];
      g !== null && St(g);
    }
    return this.ut = a, Jt(i, h), X;
  }
});
function gs(i, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const bs = be`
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
`, an = be`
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
function vs(i) {
  return i >= 225 && i < 410;
}
function Yt(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const rn = 54;
function ys(i, e, t, n = 56, s = 8) {
  const o = (h) => Math.max(2, Math.round((h + s) / (n + s))) * (n + s) - s, a = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: o(a ? (i - Yt(i)) / e : i / e + (t === "overlay" ? 0 : rn)), side: a };
}
function ki(i, e, t, n) {
  const { width: s, height: o } = i, a = s >= 148 && o >= 100 && (e === "side" || e === "auto" && o > s * 1.35), r = n && (e === "overlay" || !a && o < 114), h = a ? Yt(s) : s, l = Math.max(0, Math.min(5, Math.floor((Math.min(h, o) - 44) / 2))), c = Math.max(0, h - 2 * l), u = 47, d = !a && !n, f = a ? Math.floor((o - 2 * l + 3) / u) : Math.max(1, Math.min(2, Math.floor((o * (n ? 0.4 : 1) - (d ? 0 : 2 * l) + 3) / u))), v = t.reduce((x, z) => x + (z.preferred ?? z.width) + 3, -3), g = !a && !n && f > 1 && vs(s) && t.length > 1 && v > c, $ = /* @__PURE__ */ new Map(), k = () => {
    const x = [[]];
    let z = c;
    for (const { key: M } of t) {
      const q = $.get(M);
      if (q === void 0) continue;
      const j = x.at(-1);
      (z < q || a && j.length || g && j[0] === "title") && (x.push([]), z = c), x.at(-1).push(M), z -= q + 3;
    }
    return x;
  }, A = [...t].sort((x, z) => x.priority - z.priority);
  for (const { key: x, minimum: z } of A)
    x !== "more" && z > c || ($.set(x, Math.min(z, c)), k().length > f && $.delete(x));
  const b = k().length;
  for (const { key: x, width: z, alternatives: M } of A) {
    const q = $.get(x);
    if (q !== void 0) {
      for (const j of M ?? [z])
        if (!(j > c)) {
          if ($.set(x, j), k().length <= b) break;
          $.set(x, q);
        }
    }
  }
  const S = A.find((x) => x.fallback);
  !$.size && S && c > 0 && $.set(S.key, c);
  const y = $.size ? k() : [], w = y.length * u - 3, C = d ? Math.max(0, Math.min(l, Math.floor((o - w) / 2))) : l, E = y.length ? a ? h : Math.min(o, w + C * 2) : 0;
  return { rows: y, widths: $, side: a, overlay: r, padding: l, blockPadding: C, size: E };
}
const $s = be`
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
function ws({ width: i, height: e }, t, n, s, o) {
  const { padding: a, gap: r, titleHeight: h, areaHeight: l, metricHeight: c } = Z, u = i - 2 * a, d = e - 2 * a, f = Math.max(0, Math.floor((d + r) / (c + r))), v = n === "vertical" || n === "manual", g = (k) => {
    const A = (u - (k - 1) * r) / k, b = t.flatMap(({ widths: M }, q) => {
      const j = M.findIndex((P) => P <= A);
      return j < 0 ? [] : [{ index: q, variant: j }];
    }).slice(0, k * f), S = Math.min(k, Math.max(1, b.length)), y = Math.ceil(b.length / S);
    let w = d - y * c - Math.max(0, y - 1) * r;
    const C = h + (b.length ? r : 0), E = s && u >= 28 && w >= C;
    E && (w -= C);
    const x = l + (E || b.length ? r : 0), z = o && u >= 28 && w >= x;
    return {
      columns: S,
      visible: b,
      showTitle: E,
      showArea: z,
      degradation: b.reduce((M, { variant: q }) => M + q, 0)
    };
  };
  let $ = g(1);
  for (let k = 2; k <= t.length; k++) {
    const A = g(k), b = A.visible.length - $.visible.length, S = Number(A.showTitle) - Number($.showTitle), y = (A.columns - $.columns) * (v ? -1 : 1), w = $.degradation - A.degradation;
    (b || S || (n === "auto" ? w || y : y || w) || Number(A.showArea) - Number($.showArea)) > 0 && ($ = A);
  }
  return $;
}
function de(i, e = !1, t = "") {
  return p`
    ${i.icon ? p`
      <span class="icon">
        ${e ? m : p`
          ${i.icon === "noctis:roof-open" || i.icon === "noctis:roof-closed" ? p`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${i.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${i.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : p`<ha-icon .icon=${i.icon}></ha-icon>`}
          ${i.statusIcon ? p`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : m}
        `}
      </span>
    ` : m}
    ${i.label ? p`<span class="label">${i.label}${i.value ? t : ""}</span>` : m}
    ${i.value ? p`<bdi class="value">${i.value}</bdi>` : m}
  `;
}
function gt(i, e, t, n = !1) {
  const s = t?.content ?? "text", o = t?.mode === "console" ? "full" : t?.mode ?? "auto", a = { icon: e.icon, statusIcon: e.statusIcon };
  if (!L(t)) return [];
  if (o === "symbol") return [{ kind: "icon", ...a }];
  if (o === "value")
    return Mt(e, n);
  if (o === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const u = Mt(e, n);
      return [...u.map((d) => ({ ...d, ...a })), ...u];
    }
    return [{ kind: "icon", ...a }];
  }
  const r = [], h = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && o !== "compact" && r.push({ ...h, ...a }), o === "full" && r.push(h), s === "both" && r.push({ ...l, ...a }), o === "auto" && r.push(h), r.push(l);
  const c = Mt(e, n);
  return s === "both" && i.domain === "sensor" && r.push(...c.map((u) => ({ ...u, ...a }))), r.push(...c), s === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...a }), r;
}
function Mt(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
function se(i) {
  if (!H(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Ai = /* @__PURE__ */ new WeakMap();
function tt(i, e) {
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
      const h = s.get(r);
      h ? h.push(o) : s.set(r, [o]);
    }
    n = { devices: i.devices, ids: s }, Ai.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function jt(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of tt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = I(i?.states, n), o = s?.attributes.device_class;
    typeof o == "string" && o ? t.set(n, o) : se(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function _s(i, e, t) {
  return et(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function ln(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && et(i, t));
}
function _t(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!_s(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function bt(i, e, t) {
  const n = tt(i, e).filter((o) => o.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = I(i?.states, n[0]);
  return s && _t(t, n[0], s) ? n : [];
}
function Dt(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && et(i, t) ? t : void 0;
}
function zt(i, e, t) {
  const n = new Set(tt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, o]) => {
    if (!o || !(typeof e != "string" ? et(e, s) : e === "opening" ? Kt(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const a = o.attributes.friendly_name;
    return [{
      id: s,
      label: typeof a == "string" && a !== s ? `${a} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? cn(i, s, o) : _t(e, s, o)
    }];
  }).sort((s, o) => Number(o.local) - Number(s.local) || s.label.localeCompare(o.label));
}
const Si = /* @__PURE__ */ new WeakMap();
function cn(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (Si.get(n) ?? /* @__PURE__ */ new Set());
  return t && _t("opening", e, t) ? (s && n && (s.add(e), Si.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || se(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function dn(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (nn(e).length) return [];
  const t = un(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function un(i, e) {
  return tt(i, e).filter((t) => Kt(t) && cn(i, t, I(i?.states, t)));
}
function hn(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function xs(i, e, t) {
  const n = se(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? hn(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function pn(i, e) {
  const t = se(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function ks(i, e) {
  const t = I(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? pn(e.entity, t) : void 0, o = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", a = t?.attributes.device_class, r = a === "window" ? qe.window : a === "garage" || a === "garage_door" ? qe.garage : qe.door, h = e.type && e.type !== "auto" && e.type !== "custom" ? qe[e.type] : r, l = o === "unknown" ? "mdi:help-circle-outline" : o === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? h[o] : o === "open" && e.open_icon?.trim() || e.icon?.trim() || r[o], c = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, u = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[o];
  return { status: o, icon: l, label: c, description: u };
}
function mn(i, e, t, n, s, o) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, h = t?.entities ?? Array.from(s).filter(([b, S]) => {
    if (S === void 0) return !1;
    const y = I(i?.states, b);
    return y && _t(e, b, y);
  }).map(([b]) => b), l = Dt(e, n), c = t?.entities ?? (l ? [l] : h.length === 1 ? h : []), u = c.map((b) => I(i?.states, b)), d = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [b, S] of u.entries()) {
      const y = xs(i, S, on(e) ? t?.precision ?? 1 : void 0);
      if (y !== void 0)
        return o?.push(c[b]), r ? { value: y, compactValue: y, icon: d || e.icon, unavailable: !1 } : a;
    }
    return c.length && o?.push(c[0]), a;
  }
  const f = c.map((b, S) => pn(b, u[S]));
  o?.push(...c);
  const v = f.includes(!0), g = "coverClasses" in e, $ = t?.opening_icon ? Qe[t.opening_icon] : void 0, k = !t?.entities && !l && ln(e, s);
  if (!r || !v && (k || !f.length || f.includes(void 0))) {
    const b = g && !k && r && u.length > 0 && u.every((w) => w && w.state !== "unavailable"), S = g ? {
      ...a,
      opening: b ? "unknown" : "unavailable",
      ...b ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, y = $?.closed ?? d;
    return y ? { ...S, icon: y, statusIcon: S.icon } : S;
  }
  const A = v ? $?.open ?? e.icon : $?.closed ?? e.inactiveIcon;
  return {
    value: v ? e.active : e.inactive,
    compactValue: v ? e.compactActive : e.compactInactive,
    icon: $ ? A : d || A,
    statusIcon: !$ && d ? A : void 0,
    unavailable: !1,
    active: v,
    opening: g ? v ? "open" : "closed" : void 0
  };
}
const W = $t(class extends wt {
  constructor(i) {
    if (super(i), i.type !== me.PROPERTY && i.type !== me.ATTRIBUTE && i.type !== me.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Kn(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === X || e === m) return e;
    const t = i.element, n = i.name;
    if (i.type === me.PROPERTY) {
      if (e === t[n]) return X;
    } else if (i.type === me.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return X;
    } else if (i.type === me.ATTRIBUTE && t.getAttribute(n) === e + "") return X;
    return Jt(i), e;
  }
});
function Ae(i, e, t, n, s = n, o) {
  if (!L(t)) return;
  const a = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, h = {
    value: n,
    compactValue: s,
    icon: a || o || e.icon,
    statusIcon: a ? o : void 0,
    unavailable: n === "Indisponible"
  };
  h.unavailable && (h.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (a || e === he.mode ? "both" : "text") }, [c] = gt(r, h, l), [u] = !t?.mode || t.mode === "auto" ? gt(r, h, { ...l, mode: "compact" }) : [c], d = e === he.mode ? "mode" : e === he.target_temperature ? "setpoint" : e === he.current_temperature ? "equipment-temperature" : e === re.power ? "power" : e === re.brightness ? "brightness" : e === re.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: d,
    inline: ae(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: c,
    narrow: u,
    powerIcon: e === re.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? o : void 0
  });
}
const As = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Xt = ["hs", "xy", "rgb", "rgbw", "rgbww"], ot = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Ss = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function fn(i) {
  return I(Ss, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function J(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function gn(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function bn(i, e, t, n, s, o) {
  const a = J(n), r = J(s);
  if (a === void 0 || r === void 0 || r < a) return;
  const h = J(t);
  return { type: "number", key: i, label: e, value: h !== void 0 && h >= a && h <= r ? h : void 0, min: a, max: r, step: o };
}
function Lt(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function Ci(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function Cs(i, e) {
  const t = String(i.attributes.color_mode), n = Lt(e), s = Lt(i.attributes.rgb_color);
  if (i.state !== "on" || !Xt.includes(t) || !n || !s) return !1;
  const o = t === "hs" || t === "xy", a = (l) => o ? Math.max(...l) / 255 : 1, r = a(s), h = a(n);
  return r > 0 && h > 0 && s.every(
    (l, c) => Math.abs(l / r - n[c] / h) <= 2
  );
}
function Ms(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Ce, i) ? Ce[i] : i;
}
function Qt(i, e, t) {
  const n = t.global_entity, s = bt(i, e, "light").filter((a) => a !== n), o = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((a) => a !== n && He("light", a)).map((a) => ({ id: a, global: !1 }));
  return He("light", n) && o.unshift({ id: n, global: !0 }), o;
}
function vn(i) {
  const e = gn(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => As.includes(t)),
      show_color: e.some((t) => Xt.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function yn(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? gn(i.attributes.hvac_modes) : void 0, t = J(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(ot.targetTemperature),
    range: n(ot.targetRange),
    on: n(ot.turnOn),
    off: n(ot.turnOff)
  };
}
function zs(i, e, t) {
  const n = e.attributes, s = vn(e), o = e.state === "on", a = o ? "Allumé" : "Éteint", r = i.readings?.power;
  if (L(r) && (t.power = o ? "on" : "off"), t.compactIcon = r?.icon && ae(r) ? r.icon : o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", o && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), Ae(
    t,
    re.power,
    r,
    a,
    a,
    o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const h = L(r) ? [o ? "off" : "on"] : ["on", "off"];
    for (const l of h)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (c) => c.state === l
      });
  }
  if (s?.show_brightness) {
    const h = J(n.brightness), l = h === void 0 ? void 0 : Math.max(1, Math.round(h * 100 / 255));
    e.state === "on" && l !== void 0 && (ae(i.readings?.brightness) && (t.compactValue = `${l}%`), Ae(t, re.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: L(i.readings?.brightness) ? l : void 0
      }],
      confirmed: (c, u) => c.state === "on" && typeof u.brightness_pct == "number" && Math.abs((J(c.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const h = Xt.includes(String(n.color_mode)) ? Lt(n.rgb_color) : void 0;
    e.state === "on" && h && Ae(t, re.color, i.readings?.color, Ci(h)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: h && L(i.readings?.color) ? Ci(h) : void 0
      }],
      confirmed: (l, c) => Cs(l, c.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const h = n.color_mode === "color_temp" ? J(n.color_temp_kelvin) : void 0, l = bn(
      "color_temp_kelvin",
      "Température de couleur (K)",
      L(i.readings?.color_temperature) ? h : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && h !== void 0 && Ae(t, re.color_temperature, i.readings?.color_temperature, `${h} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (c, u) => c.state === "on" && c.attributes.color_mode === "color_temp" && c.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function Es(i, e, t, n, s) {
  const o = n.attributes, a = Ne(e), r = yn(n), h = r.modes ?? [], l = r.range && (!r.single || n.state === "heat_cool" || J(o.temperature) === void 0 && J(o.target_temp_low) !== void 0 && J(o.target_temp_high) !== void 0), c = r.single && n.state !== "heat_cool" && !l, u = typeof o.temperature_unit == "string" ? o.temperature_unit : i?.config?.unit_system?.temperature, d = (g) => {
    const $ = J(o[g]);
    return $ === void 0 ? "Indisponible" : hn(i, $, t, u);
  }, f = e.show_mode !== !1 && L(e.readings?.mode), v = e.show_target_temperature !== !1 && L(e.readings?.target_temperature);
  if (f || e.display || a.explicit) {
    const g = Ms(n.state), [$, k] = fn(n.state), A = n.state !== "off" ? $ : h.includes("heat_cool") || h.includes("cool") && h.includes("heat") ? "mdi:sun-snowflake" : h.includes("cool") ? "mdi:snowflake" : h.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: g, color: k }, s.compactIcon = e.readings?.mode?.icon || A, f && (s.mode = s.bandMode, Ae(s, he.mode, e.readings?.mode, g, g, A));
  }
  if (e.show_current_temperature !== !1 && Ae(s, he.current_temperature, e.readings?.current_temperature, d("current_temperature")), (v || a.band_targets) && (l || c)) {
    const g = a.explicit || e.display ? a.band_targets : ae(e.readings?.target_temperature);
    g && n.state !== "off" && !l && J(o.temperature) !== void 0 && (s.compactValue = d("temperature").replace(/\s/g, "")), g && n.state !== "off" && l && J(o.target_temp_low) !== void 0 && J(o.target_temp_high) !== void 0 && (s.compactRange = [d("target_temp_low").replace(/\s/g, ""), d("target_temp_high").replace(/\s/g, "")]), v && Ae(s, he.target_temperature, e.readings?.target_temperature, l ? `${d("target_temp_low")} – ${d("target_temp_high")}` : d("temperature"));
  }
  if (e.show_turn_on !== !1 && (!f || n.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (g) => g.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || h.includes("off"))) {
    const g = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: g ? "turn_off" : "set_hvac_mode",
      data: g ? void 0 : { hvac_mode: "off" },
      pressed: f ? n.state === "off" : void 0,
      confirmed: ($) => $.state === "off"
    });
  }
  for (const [g, $] of Object.entries(Ce))
    !h.includes(g) || e.modes?.[g] === !1 || s.commands.push({
      key: `mode_${g}`,
      label: $,
      service: "set_hvac_mode",
      data: { hvac_mode: g },
      pressed: f ? n.state === g : void 0,
      confirmed: (k) => k.state === g
    });
  if (e.show_setpoint !== !1 && (l || c)) {
    const g = J(o.target_temp_step), k = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: A, label: b }) => bn(
      A,
      u ? `${b} (${u})` : b,
      v ? o[A] : void 0,
      o.min_temp,
      o.max_temp,
      g !== void 0 && g > 0 ? g : "any"
    ));
    k.every((A) => A !== void 0) && s.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: k.map((A) => ({ ...A, unit: u })),
      mode: n.state,
      confirmed: (A, b) => A.state === n.state && k.every(({ key: S }) => Math.abs((J(A.attributes[S]) ?? 1 / 0) - Number(b[S])) < 1e-6)
    });
  }
}
function Ut(i, e, t = !1) {
  const n = [], s = (l, c, u = !1) => {
    const d = I(i?.states, c), f = i?.connected !== !1 && se(d) !== void 0 && (l !== "light" || d?.state === "on" || d?.state === "off"), v = d?.attributes.friendly_name, g = typeof v == "string" && v.trim() ? v : c, $ = {
      id: c,
      domain: l,
      label: u ? `Éclairage global : ${g}` : g,
      available: f,
      readings: [],
      commands: []
    };
    f && d && (l === "light" && o && zs(o, d, $), l === "climate" && a && Es(i, a, e.metrics?.temperature?.precision ?? 1, d, $), (l === "light" ? o : a)?.enabled === !1 && ($.commands = [])), (!f || $.readings.length || $.commands.length || t && (u || l === "climate")) && n.push($);
  }, { lighting: o, climate: a } = e;
  if (o && (o.enabled !== !1 || o.information) && Object.keys(re).some((l) => o[`show_${l}`] !== !1 || L(o.readings?.[l])))
    for (const { id: l, global: c } of Qt(i, e.area, o)) s("light", l, c);
  const r = a?.auto_entity ? bt(i, e.area, "climate") : [], h = a?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (a && (a.enabled !== !1 || a.information) && He("climate", h)) {
    const l = [
      a.show_mode !== !1 && L(a.readings?.mode),
      a.show_current_temperature !== !1 && L(a.readings?.current_temperature),
      a.show_target_temperature !== !1 && L(a.readings?.target_temperature),
      a.show_setpoint,
      a.show_turn_on,
      a.show_turn_off
    ];
    (Ne(a).explicit || l.some((c) => c !== !1) || Object.keys(Ce).some((c) => a.modes?.[c] !== !1)) && s("climate", h);
  }
  return n;
}
function $n(i, e, t) {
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
function Mi(i, e) {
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
  if (t.has(e.field)) return $n(i, t, n);
}
const Ts = 12e3, Os = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function Et(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && I(
    I(i.services, e),
    t
  ));
}
class qs {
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
    const h = o(), l = Ut(h, s).find(($) => $.id === t), c = l?.commands.find(($) => $.key === n);
    if (!l || !c || c.pressed || !h?.callService || !Et(h, l.domain, c.service)) return;
    const u = e.currentTarget.closest(".command");
    if (c.mode !== void 0 && !r && u?.getAttribute("data-mode") !== c.mode) return;
    const d = u?.querySelectorAll("input") ?? [], f = r ? Mi(c, r) : $n(c, new Map(Array.from(d, ({ name: $, value: k }) => [$, k])));
    if (!f) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const v = I(h.states, t);
    if (v && c.confirmed(v, f)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const g = {
      command: c,
      data: f,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, g, "État non confirmé dans le délai prévu."), Ts)
    };
    this.pending.set(t, g), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await h.callService(l.domain, c.service, f, { entity_id: t }, !1), this.pending.get(t) !== g) return;
      g.acknowledged = !0, g.uncertain ? this.finish(t, g, g.uncertain) : this.updateStates(o());
    } catch ($) {
      const k = H($) && ["unauthorized", "forbidden", "permission_denied"].includes(String($.code));
      this.finish(t, g, k ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
      const d = e.domain === "climate" && t.key !== "on" ? fn(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${c} title=${c}
        style=${d ? `--mode-accent:${d[1]}` : m}
        aria-pressed=${t.pressed === void 0 ? m : String(t.pressed)}
        aria-disabled=${h || t.pressed ? "true" : m}
        ?disabled=${n} @click=${l}>
        <ha-icon aria-hidden="true" .icon=${d?.[0] ?? `mdi:${Os[t.key] ?? "tune"}`}></ha-icon>
        ${o ? t.label : m}
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return p`<div class="command swatches">
      ${o ? p`<strong>Couleur</strong>` : m}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${W(u.value ?? "#000000")}
          ?disabled=${n || h} @change=${l}>
      </label>
      ${o ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([d, f]) => p`<button type="button" aria-label=${f} title=${f}
          style=${`background:${d}`} ?disabled=${n || h} @click=${(v) => {
      const g = v.currentTarget.closest(".command").querySelector("input");
      g.value = d, l(v);
    }}></button>`) : m}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const d = `${a}:${t.key}:${o}`, f = this.gestures.has(d), v = () => {
        const k = this.gestures.get(d);
        this.gestures.delete(d), k === !1 && this.host.requestUpdate(), k === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, g = t.key === "brightness" ? " %" : " K", $ = u.value === void 0 ? "À régler" : `${u.value}${g}`;
      return p`<label class="command slider">
        ${o ? p`<strong>${u.label}</strong><span class="slider-value"
          .textContent=${f ? X : W($)}></span>` : m}
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${f ? X : W(String(u.value ?? u.min - 1))}
          aria-valuetext=${f ? X : u.value === void 0 ? W("À régler") : m}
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
        const A = k.currentTarget;
        A.valueAsNumber < u.min && (A.valueAsNumber = u.min), A.removeAttribute("aria-valuetext");
        const b = A.closest("label")?.querySelector(".slider-value");
        b && (b.textContent = `${A.value}${g}`);
      }}
          @keydown=${(k) => {
        k.repeat && k.preventDefault();
      }}
          ?disabled=${n || h} @change=${(k) => {
        v(), l(k);
      }}>
      </label>`;
    }
    return t.fields.every((d) => d.type === "number" && d.value !== void 0) ? p`<div class="setpoints">${ge(t.fields, (d) => `${t.mode}:${d.key}`, (d) => {
      if (d.type !== "number" || d.value === void 0) return m;
      const f = d.value, v = d.key === "target_temp_low" ? "heat" : d.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", g = ($) => {
        const k = { field: d.key, mode: t.mode, displayed: f, direction: $ }, A = `${$ > 0 ? "Augmenter" : "Diminuer"} la ${d.label.toLowerCase()} — ${r}`, b = h || !Mi(t, k);
        return p`<button type="button" aria-label=${A} title=${A} aria-disabled=${String(n || b)}
            @click=${(S) => {
          !n && !b && s(S, a, t.key, k);
        }}>
            ${$ > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${v}>
          ${o ? p`<strong>${d.label}</strong>` : m}
          <div class="stepper">${g(-1)}<b title=${d.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(f)}${o && d.unit ? ` ${d.unit}` : "°"}
          </b>${g(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? m}>
      ${t.fields.map((d) => d.type === "number" ? p`
        <label>${o ? d.label : m}
          <input type="number" aria-label=${d.label} name=${d.key} .value=${String(d.value ?? "")}
            min=${d.min} max=${d.max} step=${d.step} ?disabled=${n || h}
            @keydown=${(f) => {
      f.key === "Enter" && l(f);
    }}>
        </label>` : m)}
      <button type="button" title=${c} aria-label=${c}
        ?disabled=${n || h} @click=${l}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, o, a, r, h, l, c = !0) {
    const u = Math.max(1, Math.floor((s + 4) / 328)), d = Math.max(1, Math.floor((o + 1) / 42)), f = u * d, v = e.slice(0, f);
    f > 1 && e.length > f && e.at(-1)?.domain === "climate" && (v[f - 1] = e[e.length - 1]);
    const g = (s + 4) / Math.max(1, Math.min(u, v.length)) - 4, $ = e.find(({ id: y }) => y === this.selected) ?? e[0], k = this.selected === "room" ? void 0 : $, A = (y, w) => {
      const { id: C, label: E, commands: x } = y, z = t ? "" : this.messages.get(C), M = E.startsWith("Éclairage global : ") ? "Éclairage" : E === a ? y.domain === "light" ? "Lumière" : "Climat" : E;
      let q = g - 130;
      const j = w ? x : [...x].sort((P, U) => +(U.key === "temperature") - +(P.key === "temperature")).filter(({ key: P }) => {
        if (P === "range" || P === "color_temperature") return !1;
        const U = P === "brightness" ? 90 : P === "temperature" ? 128 : 36;
        return q < U ? !1 : (q -= U, !0);
      });
      return p`<section class="equipment-item" aria-label=${E}
        style=${y.mode ? `--hvac:${y.mode.color}` : m}>
        ${w ? m : p`<div class="caption">
          ${c ? p`<strong title=${E}>${M}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${E}`} ?disabled=${t}
              @click=${(P) => this.details(C, P.currentTarget)}>${M}</button>`}
          ${y.available ? y.readings.filter((P) => P.inline).slice(0, 1).map(({ narrow: P, description: U, powerIcon: ee }) => p`
               <span ?data-power=${!!ee} ?data-hvac-reading=${!!y.mode}
                 title=${U} aria-label=${U}>${ee ? p`
                <ha-icon aria-hidden="true" .icon=${ee} ?data-lit=${ee === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${U}</span>` : de(P)}</span>`) : "Indisponible"}
        </div>`}
        ${w ? this.sheet(y, j, n, t, r, l) : ge(j, ({ key: P, mode: U }) => `${P}:${U}`, (P) => this.command(
        y,
        P,
        t || !Et(n, y.domain, P.service),
        r,
        !1
      ))}
        <span role="status" class=${w ? "" : "sr-only"}>${z ?? ""}</span>
        ${w || !c || !y.available && e.length <= f ? m : b(y)}
      </section>`;
    }, b = (y) => p`
      <button type="button" class=${c ? "more" : "caption-link"} aria-label=${`Détails — ${y.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(y.id) ?? "Détails"}
         @click=${(w) => this.details(y.id, w.currentTarget)}>${c ? e.length > f && y === v.at(-1) && g >= 134 ? p`<b>+${e.length - f}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, S = g < 134 || o < 38;
    return p`
      ${h ? m : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${S ? 1 : Math.min(u, v.length)}`}>
        ${S ? b($) : ge(v, ({ id: y }) => y, (y) => A(y, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${n?.themes?.darkMode === !1} @close=${(y) => {
      if (y.currentTarget.open) return;
      this.selected = void 0;
      const w = this.trigger;
      this.trigger = void 0;
      const C = this.host.shadowRoot, E = this.host.ownerDocument.activeElement;
      if (w && C && (!w.isConnected || !C.activeElement && (E === this.host || E === this.host.ownerDocument.body))) {
        const x = w.dataset.bandFocus, z = x?.endsWith(":brightness") ? x.slice(0, -11) : x;
        (w.isConnected && !w.matches(":disabled") ? w : (z ? C.querySelector(`[data-band-focus="${CSS.escape(z)}"]:enabled`) : null) ?? C.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${k?.domain === "climate" ? "Chauffage et climatisation" : k?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(y) => y.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !k ? p`<select aria-label="Équipement" .value=${W(k?.id ?? "room")} @change=${(y) => {
      this.selected = y.target.value, this.host.requestUpdate();
    }}>
              ${h ? p`<option value="room">Informations de la pièce</option>` : m}
              ${e.map(({ id: y, label: w }) => p`<option value=${y} ?selected=${k?.id === y}>${w}</option>`)}
            </select>` : k ? p`<p class="sheet-device">${k.label}</p>` : m}
          ${k ? ge([k], ({ id: y }) => y, (y) => A(y, !0)) : m}
          ${h && k ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${h}</details>` : h}
        ` : m}
      </dialog>
    `;
  }
  sheet(e, t, n, s, o, a) {
    const r = e.domain === "climate", h = (v) => ge(v, (g) => `${g.key}:${g.mode}`, (g) => this.command(e, g, s || !Et(n, e.domain, g.service), o, !0)), l = ({ description: v, normal: g, kind: $, automatic: k }) => p`
      <div class="equipment-reading" title=${$ === "equipment-temperature" ? `Température interne (PAC) : ${g.value ?? ""}` : v}>
        ${$ === "equipment-temperature" && k ? p`<span>Température interne (PAC) <b>${g.value}</b></span>` : p`<span>${de(g, !1, " :")}</span>`}
      </div>`, c = e.readings.find(({ kind: v }) => v === "mode"), u = e.readings.find(({ kind: v }) => v === "power"), d = e.readings.filter(({ kind: v, automatic: g, normal: $ }) => r ? v === "equipment-temperature" || v === "setpoint" && (!t.some((k) => k.key === "temperature" || k.key === "range") || !g && ($.icon || $.label)) : v !== "power" && v !== "brightness" && !(g && v === "color-temperature" && t.some((k) => k.key === "color_temperature"))), f = e.readings.find(({ kind: v, automatic: g }) => v === "brightness" && (!g || !t.some(($) => $.key === "brightness")));
    return p`
      ${r && (a?.temperature || a?.humidity) ? p`<div class="sheet-ambient">
        ${a.temperature ? p`<span>Température ambiante</span><strong>${a.temperature}</strong>` : m}
        ${a.humidity ? p`<small>Humidité · ${a.humidity}</small>` : m}
      </div>` : m}
      ${e.available ? m : p`<p>Indisponible</p>`}
      ${c && e.mode ? c.automatic ? p`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : l(c) : m}
      ${u && e.power ? u.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : m} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : l(u) : m}
      ${f ? l(f) : m}
      ${t.some((v) => !v.fields) ? p`<div class=${r ? "mode-grid" : "light-actions"}>
        ${h(t.filter((v) => !v.fields))}
      </div>` : m}
      ${h(t.filter((v) => v.fields))}
      ${d.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${d.map(l)}</details>` : m}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : m}
    `;
  }
}
const Is = be`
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
`, De = 6e4, zi = 120 * De, ei = 5 * De, ti = 5 * De, Ei = /* @__PURE__ */ new WeakMap();
function Ti(i, e) {
  let t = Ei.get(i);
  t || Ei.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function dt(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return H(e) && e.readyState === 1 ? e : void 0;
}
function Oi(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), s = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(s <= i.gap)) {
    i.gap = s, i.reads.clear();
    for (const o of i.listeners) o();
  }
}
function Rs(i, e, t, n, s) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const o = [];
  let a = [];
  const r = Math.ceil(i.length / 2048);
  let h = !1, l = -1 / 0;
  for (let c = 0; c < i.length; c++) {
    const u = i[c];
    if (!H(u) || typeof u.lu != "number" || !Number.isFinite(u.lu)) return { points: [], baseline: [] };
    const d = u.lu * 1e3;
    if (d <= l || d > n + 1) return { points: [], baseline: [] };
    if (l = d, d <= s) continue;
    H(u.a) && u.a.unit_of_measurement === e && ue(u.s) !== void 0 ? d <= n - ei ? a[0] = Math.abs(d - t) < 1e3 ? { ...u, boundary: !0 } : u : a.push(u) : (a = [], h = !0), (!c || c % r === 0 || c === i.length - 1) && (o.push(h ? { lu: u.lu } : u), h = !1);
  }
  return { points: o, baseline: a };
}
function Ps(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: o } } = i, a = s.get(n), r = a && a.transport === e && a.gap === o && a.expires > Date.now() ? a : void 0, h = r?.end ?? Date.now(), l = i.hours || 2;
  if (r && (!r.started || r.hours >= l))
    return r.hours = Math.max(l, r.hours), r;
  let c = 1 / 0;
  const u = new Promise((f) => setTimeout(f, 0)).then(async () => {
    if (!d.readers || i.sensor.gap !== o || dt(i.session) !== e)
      return s.get(n) === d && (r && r.expires > Date.now() ? s.set(n, r) : s.delete(n)), { points: [], baseline: [] };
    d.started = !0;
    const f = d.hours * 36e5, v = h - (r?.hours ?? 0) * 36e5, g = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(h - f).toISOString(),
      end_time: new Date(v).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), $ = H(g) ? I(g, t) : void 0, k = Rs(Array.isArray($) ? $ : [], n, h - f, v, o);
    if (!r) return k;
    const A = await r.entries;
    if (!A.points.length) {
      const w = k.points.filter((C) => H(C) && typeof C.lu == "number" && C.lu < v / 1e3);
      return w.length && w.push({ lu: v / 1e3 }), { points: w, baseline: [] };
    }
    const b = A.points[0], S = H(b) && typeof b.lu == "number" ? b.lu : v / 1e3, y = k.points.filter((w) => H(w) && typeof w.lu == "number" && w.lu < Math.min(S, v / 1e3));
    return S * 1e3 > v + 1 && y.push({ lu: v / 1e3 }), { points: y.concat(A.points), baseline: A.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((f) => (c = Date.now() + ti, d.started && setTimeout(() => {
    s.get(n) === d && s.delete(n);
  }, Math.max(0, d.expires - Date.now())), f)), d = {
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
function ue(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Ns(i, e, t, n, s) {
  let o, a = -1 / 0;
  for (const l of i) {
    if (!H(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const c = l.lu * 1e3;
    if (c > n || c <= a) return;
    a = c;
    const u = H(l.a) && l.a.unit_of_measurement === e ? ue(l.s) : void 0;
    if (u === void 0 || c <= n - ei) {
      const d = s !== void 0 && s <= c + 1 && u === t;
      o = c >= n - zi || l.boundary && c >= n - zi - ti || d && c >= n - 1440 * De ? u : void 0;
    }
  }
  if (o === void 0) return;
  const r = t - o, h = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < h ? "steady" : r > 0 ? "up" : "down";
}
class Ft {
  source;
  timer;
  redraw;
  direction;
  path = "";
  scale;
  reason = "";
  constructor(e) {
    this.redraw = e;
  }
  sync(e, t, n = 0, s = !0) {
    const o = I(e?.states, t), a = o?.attributes.unit_of_measurement, r = this.source, h = e?.callWS, l = e?.connection ?? h, c = l && dt(l), u = !!h && e?.connected !== !1 && !!c;
    if (r) {
      const d = I(e?.states, r.id), f = d?.attributes.unit_of_measurement, v = (u || d) && ue(se(d)) === void 0, g = (u || typeof f == "string") && f !== r.unit;
      (v || g) && Oi(r.sensor, v ? d?.last_changed ?? d?.last_updated : d?.last_updated);
    } else l && t && o && ue(se(o)) === void 0 && Oi(Ti(l, t), o.last_changed ?? o.last_updated);
    if (!t || !e || !l || !c || !u || typeof a != "string" || !a || ue(se(o)) === void 0) {
      this.reset(), this.publish(void 0, t ? u ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== a || r.session !== l || r.transport !== c || r.hours !== n || r.trend !== s) {
      this.reset();
      const d = Ti(l, t), f = { id: t, unit: a, session: l, transport: c, sensor: d, hass: e, hours: n, trend: s, onBreak: () => {
        f.batch = void 0, f.read = void 0, f.extended = !1, f.missed = !1, this.clearResult(!0);
      } };
      this.source = f, d.listeners.add(f.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(f);
    } else {
      const d = r.hass.states?.[t] !== o;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const f = Date.parse(o?.last_updated ?? o?.last_changed ?? "");
        if (f > r.sensor.gap || !Number.isFinite(f) && d) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const f = Date.parse(o?.last_changed ?? o?.last_updated ?? "");
        (!Number.isFinite(f) || f <= r.read.end) && this.updatePath(r);
      }
      d && s && this.updateDirection(r);
    }
  }
  reset() {
    this.clearResult(), this.source && (this.source.sensor.listeners.delete(this.source.onBreak), this.source.request && this.source.request.readers--), this.source = void 0, clearTimeout(this.timer);
  }
  clearResult(e = !1) {
    (e || this.path || this.direction) && this.redraw(), this.path = "", this.scale = void 0, this.direction = void 0;
  }
  async refresh(e) {
    const t = dt(e.session);
    if (!t) return;
    const n = Ps(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((o) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, o - Date.now())));
    });
    const s = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== dt(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * ti) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = e.sensor.gap, o = e.hass.states?.[e.id], a = t.points.at(-1), r = Date.parse(o?.last_changed ?? o?.last_updated ?? ""), h = H(a) && typeof a.lu == "number" && r <= a.lu * 1e3 + 1 && ue(a.s) === ue(se(o));
    e.extended = h;
    const l = `${e.hours}:${h}:${s}:${e.unit}`;
    if (!n.paths.has(l)) {
      const d = s === -1 / 0 ? t.points : t.points.filter((g) => H(g) && typeof g.lu == "number" && g.lu * 1e3 > s);
      let f;
      const v = Sn(
        d,
        e.unit,
        n.end,
        e.hours,
        h ? ue(se(o)) : void 0,
        (g) => {
          f = g;
        }
      );
      n.paths.set(l, { path: v, scale: f });
    }
    const { path: c, scale: u } = n.paths.get(l);
    (c !== this.path || u !== this.scale) && (this.path = c, this.scale = u, this.redraw());
  }
  updateDirection(e) {
    const t = I(e.hass.states, e.id), n = ue(se(t));
    if (!e.batch) return;
    const s = Date.parse(t?.last_changed ?? t?.last_updated ?? ""), o = Date.now(), a = Number.isFinite(s) && (s > o || s < o - 1440 * De && Date.parse(t?.last_updated ?? t?.last_changed ?? "") < o - 1440 * De), r = e.sensor.gap, h = e.batch.baseline;
    let l = 0, c = h.length;
    for (; l < c; ) {
      const g = Math.floor((l + c) / 2), $ = h[g];
      H($) && typeof $.lu == "number" && $.lu * 1e3 <= o - ei ? l = g + 1 : c = g;
    }
    const u = h[l - 1], d = H(u) && typeof u.lu == "number" && u.lu * 1e3 > r ? [u] : [], f = Date.parse(t?.last_updated ?? t?.last_changed ?? ""), v = n === void 0 || a || f <= r ? void 0 : Ns(d, e.unit, n, o, s);
    this.publish(v, v ? "" : a ? "Mesure périmée." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const wn = "#ffd8a4";
function Hs({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const o = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (o && Number.isFinite(o)) {
      const a = Math.max(0, Math.min(1, (o - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && s.some((o) => o > 0) ? `rgb(${s.join(", ")})` : wn;
}
function js(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function a(u) {
    const d = I(n, u)?.attributes.entity_id;
    return Array.isArray(d) ? d.filter((f) => typeof f == "string" && f.startsWith("light.") && f !== u) : [];
  }
  function r(u, d) {
    if (!(u === d || o.has(u))) {
      o.add(u);
      for (const f of a(u)) r(f, d);
    }
  }
  function h(u) {
    if (s.has(u)) return;
    s.add(u);
    const d = I(n, u);
    if (!d) return;
    const f = a(u), v = f.filter((g) => ["on", "off"].includes(I(n, g)?.state ?? ""));
    if (v.length && (v.length === f.length || d.state !== "on")) v.forEach(h);
    else if (d.state === "on") {
      t.set(u, d);
      for (const g of f) r(g, u);
    }
  }
  e.forEach(h);
  let l = 0;
  const c = /* @__PURE__ */ new Set();
  for (const [u, d] of t) {
    if (o.has(u)) continue;
    const { brightness: f, color_mode: v, supported_color_modes: g } = d.attributes, k = !(v === "onoff" || Array.isArray(g) && g.length === 1 && g[0] === "onoff") && typeof f == "number" && Number.isFinite(f) ? Math.max(0, Math.min(255, f)) / 255 : 0.75;
    l = Math.max(l, k), k > 0 && c.add(Hs(d));
  }
  return { power: l, color: c.size === 1 ? [...c][0] : wn };
}
const Ds = be`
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
`, qi = 184, Ii = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", steady: "mdi:arrow-right" };
class Ls extends Pe {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new qs(this);
  temperatureTrend = new Ft(() => this.requestUpdate());
  humidityHistory = new Ft(() => this.requestUpdate());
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
    return document.createElement(Rt);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Ht, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = sn(e), this.bandWidths = {}, this.shortcuts = Ut(void 0, this.config).filter((o) => o.domain === "climate" || o.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = xe(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || Ne(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((o) => o.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: Qn(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const y = is(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(y) && (this.lights = y, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? Ut(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = I(t?.areas, e.area), o = at(t?.areas, e.area), a = e.name?.trim(), r = e.show_name === !1 ? void 0 : a || o || "Pièce", h = jt(t, e.area), l = Re(e), c = xe(e) === "standard" && e.illumination && e.illumination !== "none", u = e.color_icon ?? e.lighting?.show_indicator ?? !0, d = e.lighting || l === "light" || c || u ? Qt(t, e.area, e.lighting ?? {}) : [], f = e.lighting?.global_entity && e.lighting.entities === void 0 ? d.filter((y) => y.global) : d, v = d[0]?.id, g = I(t?.states, v), $ = g?.attributes.icon, k = l === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof $ == "string" && $.trim() ? $ : I(t?.entities, v)?.icon || void 0 : void 0, A = js(t, f.map(({ id: y }) => y)), b = {
      presentation: e.presentation ?? Ht,
      title: r,
      area: e.show_area !== !1 && o !== r ? o : void 0,
      icon: k,
      iconEntity: l === "light" && !k ? g : void 0,
      hasLightIconSlot: l === "light" && !!v,
      iconOn: u && A.power > 0,
      iconColor: u && A.power > 0 ? A.color : void 0,
      illumination: c ? A : void 0,
      metrics: fs(e).flatMap((y) => {
        const w = e.metrics?.[y.key], C = [], E = mn(t, y, w, s, h, C);
        if (w?.active_only && !E.active) return [];
        if (w?.opening_visibility === "open" && E.opening !== "open") return [];
        const x = this.compact && !w?.content && (!w?.mode || w.mode === "auto"), z = x ? {
          ...w,
          content: "icon",
          mode: y.key === "temperature" ? "value" : "auto"
        } : w;
        x && y.key === "humidity" && !w?.icon && !E.unavailable && (E.icon = "mdi:water-outline");
        const M = E.value, q = I(t?.states, C[0]), j = e.history?.color_values && y.domain === "sensor" && q && !E.unavailable ? xn(
          e.history,
          y.key,
          q.state,
          q.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, P = `${y.label} : ${M}`;
        if (this.compact && y.domain === "sensor" && !E.unavailable) {
          E.value = E.compactValue = E.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const oe = y.key === "humidity" && I(t?.states, C[0]);
          oe && oe.attributes.unit_of_measurement === "%" && (E.value = E.compactValue = `${Math.round(Number(oe.state))}%`);
        }
        const U = y.key === "humidity", ee = y.key === "temperature" ? w?.precision ?? 1 : 0, ve = `−88${ee ? `,${"8".repeat(ee)}` : ""}`, pe = this.compact ? gt(y, {
          ...E,
          icon: y.icon,
          statusIcon: void 0,
          value: y.domain === "sensor" ? U ? "100%" : `${ve}°${E.value.endsWith("°F") ? "F" : ""}` : "Indisponible",
          compactValue: y.domain === "sensor" ? U ? "100%" : `${ve}°${E.value.endsWith("°F") ? "F" : ""}` : "Indisp."
        }, z, !0) : void 0;
        return [{
          ids: C,
          field: y.field,
          description: P,
          value: E.unavailable ? void 0 : M,
          comfort: j,
          opening: E.opening,
          console: w?.mode === "console",
          history: y.domain === "sensor" ? "history" : void 0,
          variants: gt(y, E, z, this.compact),
          sizing: pe
        }];
      })
    };
    if (this.compact) {
      const y = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      b.metrics.sort((w, C) => y.findIndex((E) => E === w.field) - y.findIndex((E) => E === C.field));
    }
    for (const y of dn(t, e)) {
      const { status: w, icon: C, label: E, description: x } = ks(t, y);
      y.visibility === "open" && w === "closed" || b.metrics.push({
        field: `opening:${y.entity}`,
        ids: [y.entity],
        description: `${E} : ${x}`,
        opening: w,
        legacyGroup: y.legacy_group,
        variants: [{ kind: "icon", icon: C }]
      });
    }
    if (!this.compact && b.metrics.some((y) => y.legacyGroup)) {
      const y = (w) => {
        const C = ne.findIndex((E) => E.field === w.field || E.key === w.legacyGroup);
        return C === -1 ? ne.length : C;
      };
      b.metrics.sort((w, C) => y(w) - y(C));
    }
    const S = JSON.stringify(b);
    S !== this.signature && (this.signature = S, this.compact || (this.measuredLayout = void 0), this.room = b);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || qi) / 50;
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
  connectedCallback() {
    super.connectedCallback(), this.addEventListener("pointerdown", this.trackPointer, { capture: !0, passive: !0 }), this.observeViewport(), this.updateComplete.then(() => this.syncTrend());
  }
  disconnectedCallback() {
    this.removeEventListener("pointerdown", this.trackPointer, !0), this.clearTouchFeedback(), this.pressed = void 0, this.cancelHold(), this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.measuredLayout = void 0, this.equipmentHeight = void 0, this.temperatureTrend.reset(), this.humidityHistory.reset(), super.disconnectedCallback();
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
    }, o = ys(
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
      const s = n === "temperature" && _i(e), o = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, a = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (s || o) && ae(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((h) => h.field === `show_${n}`)?.ids[0] : void 0;
      a.sync(this.homeAssistant, r, o, s);
    }
  }
  graph(e, t = !1) {
    const n = this.config?.history, { path: s, scale: o } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || t !== (n.style === "mini")) return m;
    const a = n.coloring === "comfort" && o ? kn(n, e, o, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, r = `comfort-${e}`;
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true"
      style=${Y({ color: n[`${e}_color`] ?? ji[e], opacity: String((n.opacity ?? 42) / 100) })}
      viewBox="0 0 1000 100" preserveAspectRatio="none" fill="none">
      ${a ? hi`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="100">
        ${a.map((h) => hi`<stop offset=${h.offset} stop-color=${h.color}/>`)}
      </linearGradient></defs>` : m}
      <path d=${s} vector-effect="non-scaling-stroke" stroke=${a ? `url(#${r})` : "currentColor"} stroke-linecap="round"
        stroke-width=${n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${a && !t && e === "humidity" && n.temperature !== !1 ? "7 3" : m}/></svg>`;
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
    const { metrics: e, presentation: t, title: n, area: s } = this.room, o = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let a = 0;
    const r = e.map(({ variants: A }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: A.map(() => o[a++].offsetWidth + 1)
    }));
    if (this.compact) {
      const A = Object.fromEntries(e.map(({ field: S }, y) => [S, r[y].widths])), b = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (b !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(A)) && (this.headingWidth = b, this.bandWidths = A, this.requestUpdate());
      return;
    }
    const { width: h, height: l } = this.viewportSize, c = l - 2 * Z.padding, u = this.controls?.length ?? 0, d = (n ? Z.titleHeight + Z.gap : 0) + (e.length ? Z.metricHeight + Z.gap : 0), f = Math.max(1, Math.floor((c - d + 1) / 42)), v = Math.max(1, Math.floor((h - 4) / 328)), g = u && h > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      c,
      h < 142 ? 40 : Math.min(f, Math.ceil(u / v)) * 42 - 1
    ))) : 0, $ = l - (g ? g + Z.gap : 0);
    this.equipmentHeight !== g && (this.equipmentHeight = g);
    const k = ws({ width: h, height: $ }, r, t, !!n, !!s);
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
    const t = this.config?.climate ?? {}, n = Ne(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((g) => g.kind === "mode" && g.inline && g.automatic) && e.readings.some((g) => g.kind === "setpoint" && g.inline && g.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const o = e.bandMode, a = n.band_icon, r = n.band_name ? o?.key === "heat_cool" ? "Chaud / froid" : o?.label ?? "Indisponible" : "", h = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, c = Math.max(l?.length ?? 0, ...h?.map((g) => g.length) ?? []), u = c ? 8 * c + (h ? 31 : 9) : 0, d = r ? r.length * 8 + 8 : 0, f = Math.max(44, (a ? 25 : 0) + d + u + 6), v = h ? p`<span class="band-dual" aria-hidden="true">${h.map((g, $) => p`
      <span data-tone=${$ ? "cool" : "heat"}><ha-icon .icon=${$ ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${g}</span>`)}</span>` : l ? p`<span>${l}</span>` : m;
    return { icon: a, name: r, targets: v, width: f, targetWidth: u, nameWidth: d, mode: o };
  }
  shortcut(e, t, n, s = !0, o = !1, a = !1) {
    const { id: r, domain: h, commands: l, label: c, compactIcon: u, indicator: d, compactValue: f, compactRange: v, power: g } = e, $ = l.filter((_) => _.key === "on" || _.key === "off"), k = s && h === "light" && $.length > 0 && !this.config?.lighting?.tap_details, A = (_) => {
      this.inEditor() || this.panel.details(r, _);
    }, { pending: b, message: S } = this.panel.feedback(r), y = k ? $.length === 1 ? $[0].label : "Marche / arrêt" : "Détails", w = k ? I(this.homeAssistant?.states, r)?.state : void 0, C = `${y}:${w ?? ""}`, E = e.readings.filter((_) => _.inline), x = o ? void 0 : E.find((_) => _.kind === "mode"), z = E.find((_) => _.kind === "setpoint"), M = this.climateContents(e), q = M ? M.mode : x ? e.mode : void 0, j = x?.automatic, P = E.some((_) => _.kind === "power") && g ? g === "on" ? "Allumé" : "Éteint" : void 0, U = f ?? v?.join(" – "), ee = [`${y} — ${n?.title ?? c}`, q?.label ?? P, U].filter(Boolean).join(" · "), ve = e.available ? h === "climate" && !x && !M ? "mdi:thermostat" : u ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", pe = t && z?.automatic ? v : void 0, oe = x && !j ? t ? x.normal : x.narrow : void 0, xt = !o && (h === "light" || !oe && (!t || !z || !!x)), Me = (_, O) => {
      const R = _.getBoundingClientRect();
      return O.clientX >= R.left && O.clientX < R.right && O.clientY >= R.top && O.clientY < R.bottom;
    }, it = p`<button class="shortcut" type="button" data-domain=${h} data-band-focus=${r}
      style=${Y({ "--lamp": n ? this.room?.iconColor : d, "--hvac": q?.color })}
      ?data-on=${n ? n.on : !!d}
      data-hvac-mode=${q?.key ?? m}
      ?data-selected=${!!M}
      ?data-setpoint-slot=${!M && t && h === "climate" && !oe && (x || !e.available) && !(pe && j)}
      data-light-state=${g ?? m}
      title=${S ?? ee}
      aria-label=${ee} aria-busy=${String(b)} ?disabled=${this.inEditor()}
      @pointerdown=${(_) => {
      if (this.cancelHold(), this.cancelTap = !_.isPrimary || _.button !== 0, this.pressed = _.isTrusted && !this.cancelTap ? { target: _.currentTarget, action: C } : void 0, this.cancelTap || !_.isTrusted || !k) return;
      const O = _.currentTarget;
      O.setPointerCapture(_.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), O.isConnected && Me(O, _) && !this.config?.lighting?.disable_hold && A(O);
      }, 500);
    }}
      @pointermove=${(_) => {
      this.hold && !Me(_.currentTarget, _) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(_) => {
      Me(_.currentTarget, _) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(_) => {
      this.cancelTap && _.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(_) => _.preventDefault()}
      @keydown=${(_) => {
      (_.key === "ArrowDown" || _.key === "ContextMenu") && (_.preventDefault(), A(_.currentTarget)), _.repeat && _.preventDefault();
    }}
      @click=${(_) => {
      _.stopPropagation();
      const O = this.pressed?.target === _.currentTarget && this.pressed?.action === C;
      if (this.pressed = void 0, !_.isTrusted || _.detail && (this.cancelTap || !O) || this.inEditor()) return;
      if (!k) return A(_.currentTarget);
      const R = I(this.homeAssistant?.states, r)?.state;
      R !== "on" && R !== "off" || this.panel.activate(
        _,
        r,
        R === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${M ? p`
          ${M.icon ? p`<ha-icon aria-hidden="true" .icon=${ve}></ha-icon>` : m}
          ${M.name && (t || !M.icon && !M.targetWidth) ? p`<span>${M.name}</span>` : m}
          ${t || a || !M.icon ? M.targets : m}` : p`
        ${n ? n.icon : xt && !(pe && j) ? p`<ha-icon aria-hidden="true"
          .icon=${b ? "mdi:clock-outline" : ve}></ha-icon>` : m}
        ${oe ? de(oe, !1, " :") : m}
        ${t && j && q?.key === "off" ? p`<span>${q.label}</span>` : m}
        ${pe ? p`<span class="band-dual" aria-hidden="true">${pe.map((_, O) => p`
          <span data-tone=${O === 0 ? "heat" : "cool"}>
            ${j && q?.key === "heat_cool" ? p`<ha-icon .icon=${O === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : m}${_}
          </span>`)}</span>` : t && z && U ? z.automatic ? p`<span>${U}</span>` : de(z.normal, !1, " :") : m}
        ${t && h === "climate" ? E.filter((_) => _.kind === "equipment-temperature" && !_.automatic).map((_) => de(_.normal, !1, " :")) : m}`}
    </button>`;
    return Ye(r, h === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== m}>
       ${it}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : m}
    </div>` : it);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: o } = e, a = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return m;
    if (a) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${o === "on" ? s ?? "Allumé" : o === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(d) => this.panel.details(t, d.currentTarget)}>
      ${a !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : m}
      ${a !== "icon" ? s ?? (o === "on" ? "On" : o === "off" ? "Off" : "—") : m}</button>`;
    const r = e.readings.filter((d) => d.inline), h = r.some((d) => d.kind === "brightness"), l = r.filter((d) => d.kind === "brightness" || !d.automatic || d.kind === "power" && !h), c = !e.available && (ae(this.config?.lighting?.readings?.power) || ae(this.config?.lighting?.readings?.brightness)), u = o === "on" ? "Allumé" : o === "off" ? "Éteint" : void 0;
    return l.length || c ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, u, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(d) => {
      this.inEditor() || this.panel.details(t, d.currentTarget);
    }}>${l.map((d) => d.automatic ? d.kind === "brightness" ? s : u : de(d.normal, !1, " :"))}${c ? "Indisp." : m}</button>` : m;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], o = s.filter((_) => _.domain === "climate" ? t.climate?.information !== !1 : _.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = s.filter((_) => _.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && o.push(a[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !o.some((_) => _.domain === "light") ? s.find((_) => _.domain === "light") : void 0;
    r && o.unshift(r);
    const h = s, l = o.find((_) => _.domain === "light"), c = this.inEditor(), u = [], d = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : m, f = !!t.room_icon || Re(t) === "none", v = !e.icon && !e.iconEntity, g = !e.title && !e.area && l && f && v ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, $ = [e.title, e.area].filter(Boolean).join(" · ") || g || (t.room_icon && d !== m ? l?.label || "Pièce" : ""), k = l ? this.lightReadingShortcut(l) : m;
    if (!l && t.lighting?.information && a.length > 1 && ae(t.lighting.readings?.power)) {
      const _ = a.filter((B) => B.power === "on").length, O = t.lighting.display ?? "both", R = O === "both" ? 68 : 44;
      u.push({ key: "light-reading", minimum: R, width: R, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${c}
          @click=${(B) => this.panel.details(a[0].id, B.currentTarget)}>
          ${O !== "value" ? p`<ha-icon .icon=${_ ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : m}
          ${O !== "icon" ? a.every((B) => B.available) ? `${_}/${a.length}` : "—" : m}
        </button>` });
    }
    const A = o.find((_) => _.domain === "climate"), b = t.climate?.hide_icon_when_off === !0 && A?.available === !0 && I(this.homeAssistant?.states, A.id)?.state === "off", S = n.width < 225 ? 58 : d !== m ? 84 : 62, y = d === m ? 16 : 43;
    $ && u.push({
      key: "title",
      minimum: S,
      width: S,
      priority: 1,
      preferred: Math.max(S, this.headingWidth + y),
      fallback: !!l,
      render: () => {
        const _ = p`<div class="identity" ?data-icon-pending=${g && e.hasLightIconSlot}
        title=${$}>
        ${e.title ? p`<h2>${e.title}</h2>` : m}
        ${e.area ? p`<div class="area">${e.area}</div>` : m}
        ${g ? p`<span>${g}</span>` : m}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: _, icon: d, on: e.iconOn, title: $ },
          !r
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${d}
          ${_}
        </div>`;
      }
    });
    for (const _ of e.metrics) {
      const { ids: O, description: R, variants: B, field: G, history: F } = _, K = this.bandWidths[G];
      if (_.console || !K || !O.length && !_.value) continue;
      const D = G === "show_temperature" && _i(t) && _.value ? this.temperatureTrend.direction : void 0, Ue = B.map((Q, ce) => ({ variant: Q, width: Math.max(44, K[ce]), trend: void 0 })), ye = D ? [
        ...Ue.flatMap(({ variant: Q }, ce) => Q.value || Q.kind === "icon" ? [{ variant: Q, width: Math.max(44, K[ce] + 17), trend: D }] : [])
      ] : Ue, $e = ye.map((Q) => Q.width), Fe = D === "up" ? "en hausse" : D === "down" ? "en baisse" : "stable";
      u.push({
        key: G,
        minimum: Math.min(...$e),
        width: $e[0],
        alternatives: $e,
        priority: G === "show_temperature" ? 2 : G === "show_humidity" ? 4 : G === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: Q, trend: ce } = ye.find((kt) => kt.width <= M.widths.get(G));
          return p`
          <button type="button" data-metric=${G} data-band-focus=${G} class="metric" data-opening=${_.opening ?? m}
            style=${Y({ "--measure-color": _.comfort })}
            data-opening-entity=${G.startsWith("opening:") ? O[0] : m}
           title=${ce ? `${R} · Tendance ${Fe}` : R}
          data-variant=${Q.kind}
           aria-label=${ce ? `${R} · Tendance ${Fe}` : R} ?disabled=${c || !O.length}
           @click=${(kt) => O.length === 1 ? this.moreInfo(O[0], F) : this.panel.details("room", kt.currentTarget)}>
           <span class="metric-body" aria-hidden="true">${de(Q)}
             ${ce ? p`<span class="trend" data-trend=${ce}>
               <ha-icon .icon=${Ii[ce]}></ha-icon>
             </span>` : m}
           </span>
           ${Q.value && G === "show_temperature" ? this.graph("temperature", !0) : Q.value && G === "show_humidity" ? this.graph("humidity", !0) : m}
        </button>`;
        }
      });
    }
    for (const _ of o) {
      if (_ === l && $) continue;
      const O = _ === A && b, R = this.climateContents(_);
      if (R) {
        const { icon: D, name: Ue, width: ye, targetWidth: $e } = R;
        if (O || !D && !Ue && !$e) continue;
        const Fe = ye - R.nameWidth;
        u.push({
          key: "climate",
          width: ye,
          minimum: D ? 44 : Math.max(44, $e || ye),
          alternatives: D && Ue && $e ? [ye, Fe] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Q) => this.shortcut(_, Q, void 0, !1, !1, M.widths.get("climate") === Fe)
        });
        continue;
      }
      const B = _.readings.some((D) => D.inline && (D.kind === "setpoint" && (_.compactValue || _.compactRange) || D.kind === "equipment-temperature" && !D.automatic));
      if (O && !B) continue;
      const G = _.domain === "light" ? k !== m : O ? B : t.climate?.show_target_temperature !== !1 && ae(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ae(t.climate.readings.current_temperature), F = _.domain === "climate" && _.readings.some((D) => D.inline && !D.automatic), K = F || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      u.push({
        key: _.domain,
        minimum: O ? K : 44,
        width: G ? _.domain === "climate" ? K : 106 : 44,
        priority: _ === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !O,
        render: (D) => this.shortcut(_, D && G || F, void 0, _ !== r, O)
      });
    }
    if ($ && k !== m) {
      const _ = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((O) => ae(O) && (O.content || O.mode && O.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: _,
        width: _,
        priority: 7,
        render: () => k
      });
    }
    const w = e.metrics.some((_) => _.console), C = h.some((_) => _.commands.length || _.readings.length || !_.available && (_.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1)), E = !u.length && !h.length && !w;
    if (E && !this.image) return m;
    const x = l && !c ? this.panel.feedback(l.id).message : void 0;
    !E && t.show_more !== !1 && u.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${c}
         @click=${(_) => this.panel.details(h[0]?.id ?? "room", _.currentTarget)}>…</button>` });
    const z = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((O) => O.field.startsWith("opening:"))) {
        const O = ["title", ...Nt(t, !$), "more", "console"], R = new Map(
          e.metrics.filter((F) => F.legacyGroup).map((F) => [F.field, F.legacyGroup])
        ), B = (F) => {
          if (F === "light" || F === "light-reading") return "lighting";
          const K = F.startsWith("opening:") ? R.get(F) ?? "openings" : F.startsWith("show_") ? F.slice(5) : F, D = t.indicator_order;
          return Pt(K) && D?.includes("openings") && !D.includes(K) ? "openings" : K;
        }, G = (F) => {
          const K = B(F), D = R.get(F) ?? F.slice(5);
          return O.indexOf(K) * 3 + (K !== "openings" || D === "doors" ? 0 : D === "windows" ? 1 : 2);
        };
        u.sort((F, K) => G(F.key) - G(K.key));
      }
      const _ = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return ki(n, _, u, !!this.image);
    };
    let M = z();
    if (b && A && !Ne(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !M.widths.has("climate") && t.show_more === !1 && !(l && M.widths.has($ ? "title" : "light"))) {
      const _ = u.findIndex((R) => R.key === "climate"), O = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${A.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${c}
          @click=${(R) => this.panel.details(A.id, R.currentTarget)}>Climat</button>`
      };
      _ >= 0 ? u.splice(_, 1, O) : u.push(O), M = z();
    }
    const q = l && l !== r && !t.lighting?.tap_details && l.commands.some((_) => _.key === "on" || _.key === "off"), j = l && M.widths.has($ ? "title" : "light") && (!q || !t.lighting?.disable_hold), P = M.widths.has("climate") || M.widths.has("light-reading") || j;
    t.show_more === !1 && !P && (w || C) && (u.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (_) => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${w ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${c}
          @click=${(O) => this.panel.details(w ? "room" : h[0]?.id ?? "room", O.currentTarget)}>
           ${_ ? w ? "Détails" : "Réglages" : w ? "Infos" : "Régler"}
        </button>` }), M = z());
    const { side: U, overlay: ee, padding: ve, blockPadding: pe, size: oe } = M, xt = !this.image && t.band !== "side" && n.width >= 225 && ki({ width: n.width, height: 104 }, t.band, u, !1).rows.length === 2, Me = (_) => {
      const O = u.find((B) => B.key === _), R = M.widths.get(_);
      return p`<div class=${_ === "title" ? "band-identity" : "cell"} data-band-group=${_}
        style=${Y({ width: `${R}px` })}>${O.render(R === O.width)}</div>`;
    }, it = p`<div class="room-summary">
      ${$ ? p`<strong>${$}</strong>` : m}
       ${e.metrics.map(({ description: _, ids: O, history: R }) => p`
        ${O.length === 1 ? m : p`<span>${_}</span>`}
        ${O.map((B) => Ye(B, p`
           <button type="button" ?disabled=${c} @click=${() => this.moreInfo(B, R)}>
            ${O.length === 1 ? _ : B}
          </button>`))}`)}
    </div>`;
    return p`
      ${this.image ? p`<div class="art" style=${Y({
      bottom: !U && !ee ? `${rn}px` : void 0,
      right: U ? `${Yt(n.width)}px` : void 0
    })}>${rs(this.image, this.lights)}</div>` : m}
       ${M.rows.length ? p`<div class="band" ?data-side=${U} ?data-overlay=${ee} ?data-immersive=${!!this.image}
        ?data-two-rows=${xt}
        style=${Y({
      "--lamp": e.iconColor,
      width: U ? `${oe}px` : void 0,
      height: U ? void 0 : `${oe}px`,
      padding: `${pe}px ${ve}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.graph("temperature")}${this.graph("humidity")}
        ${M.rows.map((_) => {
      const O = _.filter((R) => R !== "title");
      return p`<div class="band-row">
            ${_.includes("title") ? Me("title") : m}
            ${O.length ? p`<div class="band-indicators">${ge(O, (R) => R, Me)}</div>` : m}
          </div>`;
    })}
        <span class="sr-only" role="status">${x}</span>
       </div>` : m}
      ${this.panel.render(
      h,
      c,
      this.homeAssistant,
      n.width,
      n.height,
      e.title,
      (_, O, R, B) => {
        this.panel.activate(
          _,
          O,
          R,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          B
        );
      },
      it,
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
    return gs("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${Y({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : m}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : m}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${Y({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : m}${e.area ? p`<small>${e.area}</small>` : m}
          </div>` : m}
          ${e?.metrics.map(({ field: s, variants: o, sizing: a }) => (a ?? o).map((r) => p`
            <div class="metric-body" data-probe-metric=${s}>${de(r, !0)}</div>
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" style=${Y({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Z.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : m}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : m}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${Y({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: o }) => {
      const a = e.metrics[s], r = a.variants[o];
      return p`
                   <li class="metric" data-metric=${a.field} data-variant=${r.kind} data-opening=${a.opening ?? m}
                      style=${Y({ "--measure-color": a.comfort })}
                      data-opening-entity=${a.field.startsWith("opening:") ? a.ids[0] : m}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">${de(r)}
                       ${a.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           <ha-icon aria-hidden="true" .icon=${Ii[this.temperatureTrend.direction]}
                             class="trend" data-trend=${this.temperatureTrend.direction}></ha-icon>` : m}
                     </div>
                    <span class="sr-only">${a.description}</span>
                  </li>`;
    })}
            </ul>
          ` : m}
        </div>
      ` : m}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${Y({ "--equipment-height": `${n}px` })}>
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
      ` : m}
    `);
  }
  static styles = [an, bs, ls, Is, be`
    .history { pointer-events:none; position:absolute; inset:0; width:100%; height:100% }
    .history[data-style=relief] { filter:drop-shadow(0 0 2px currentColor) }
    .history[data-style=relief]:has(defs) { filter:drop-shadow(0 0 2px #c5e1ff80) }
    .metric[data-metric=show_temperature] .metric-body .value { color:var(--measure-color,inherit) }
    .metric[data-metric=show_humidity] .metric-body .value { color:var(--measure-color,var(--noctis-humidity,#9abecd)) }
    /* A thick theme border may extend under a row; keep its controls visible. */
    .band-row { position:relative; z-index:2 }
    .band:has(> .history) :is(.band-row,button) { text-shadow:0 1px 3px var(--noctis-surface),0 0 5px var(--noctis-surface) }
    .band button.metric:has(.history) { flex-direction:column; align-items:flex-end; justify-content:center; gap:1px }
    .history[data-style=mini] { position:static; width:min(100%,52px); height:13px; flex:none }
    :host {
      --noctis-intrinsic-height: ${le(qi)}px;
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
  `, $s, Ds];
}
function Ee(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function N(i) {
  return i.currentTarget.value;
}
class Us extends Pe {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = sn(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Ft(() => this.requestUpdate());
  disconnectedCallback() {
    super.disconnectedCallback(), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && L(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      mn(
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
    this.config = e, _n(this, e);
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
    const l = (w) => typeof r == "string" ? w === r : r?.has(w), c = zt(this.hass, t, this.config?.area).filter((w) => !l(w.id)), u = c.filter((w) => w.local && w.matching), d = typeof t != "string" && ln(t, jt(this.hass, this.config?.area)), f = typeof t != "string" && Dt(t, I(this.hass?.areas, this.config?.area)), v = t === "light" || t === "climate", g = v ? tt(this.hass, this.config?.area).filter((w) => w.startsWith(`${t}.`)) : t === "opening" ? un(this.hass, this.config?.area) : [], $ = t === "opening" ? g : u.map((w) => w.id), k = v ? bt(this.hass, this.config?.area, t).filter((w) => !l(w)) : f ? [f] : $.length === 1 ? $ : [], A = n ?? (a ? k : []), b = this.searches.get(e) ?? "", S = this.advanced.has(e), y = c.filter((w) => !A.includes(w.id) && (S || w.matching) && w.label.toLowerCase().includes(b.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !f && d ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : m}
      ${n === void 0 && f ? p`<small>Référence définie dans Home Assistant.</small>` : m}
      ${n === void 0 && !f && a && (v ? g.length : $.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : m}
      ${h ? m : A.length ? A.map((w) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${c.find((C) => C.id === w)?.label ?? w}</span>
        <button type="button" aria-label=${`Retirer ${w}`} @click=${() => o(A.filter((C) => C !== w))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${c.length > 10 || b ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${W(b)} @input=${(w) => {
      this.searches.set(e, N(w)), this.requestUpdate();
    }}>` : m}
      <select aria-label=${e} data-value="" @change=${(w) => {
      const C = N(w);
      y.some((E) => E.id === C) && (this.searches.delete(e), o(s ? [...A, C] : [C]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((w) => p`<optgroup label=${w ? "Dans la zone" : "Autres entités"}>
          ${y.filter((C) => C.local === w).slice(0, 100).map((C) => p`<option value=${C.id}>${C.label}</option>`)}
        </optgroup>`)}
      </select>
      ${y.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : m}
      ${a && n !== void 0 ? p`<button type="button" @click=${() => o(void 0)}>Suivre la zone</button>` : m}
      ${c.some((w) => !w.matching) ? this.checkbox("Avancé : inclure les entités atypiques", S, (w) => {
      w ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : m}
      ${h ?? m}
    </div>`;
  }
  category(e, t, n, s) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${W(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : m}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = dn(this.hass, e), n = nn(e), s = !n.length && !!e.openings, o = e.openings?.enabled ?? (!!e.openings || n.some((d) => ct(e, d) && L(e.metrics?.[d.key]) && e.metrics?.[d.key]?.opening_visibility !== "hidden")), a = (d) => this.changeConfig({ ...e, openings: { ...e.openings, items: d } }), r = new Set(n.flatMap(({ key: d }) => e.metrics?.[d]?.entities ?? [])), h = zt(this.hass, "opening", e.area), l = new Map(t.map((d) => [d.entity, d])), c = (d) => a(d?.map((f) => l.get(f) ?? { entity: f })), u = p`<strong>Ouvertures configurées</strong>${ge(t, ({ entity: d }) => d, (d, f) => {
      const { entity: v } = d, g = h.find((A) => A.id === v)?.label ?? v, $ = (A) => a(t.map((b) => b === d ? { ...d, ...A } : b)), k = (A) => {
        const b = [...t], S = f + A;
        S < 0 || S >= b.length || ([b[f], b[S]] = [b[S], b[f]], a(b.map((y) => ({ ...y, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${v}>
        <summary>${g}</summary>
        <fieldset>
          <label>Type
            <select data-value=${d.type ?? "auto"}
              @change=${(A) => $({ type: N(A) })}>
              ${Ee({ auto: "Automatique", ...Object.fromEntries(Object.entries(qe).map(([A, b]) => [A, b.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${d.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([A, b]) => this.selector(
        b,
        { icon: {} },
        d[A],
        (S) => $({ [A]: typeof S == "string" ? S.trim() : void 0 }),
        () => p`<label>${b}<input .value=${W(d[A] ?? "")} placeholder="mdi:door"
                @change=${(S) => $({ [A]: N(S).trim() })}></label>`
      ))}
          ` : m}
          <label>Affichage
            <select data-value=${d.visibility ?? "always"}
              @change=${(A) => $({ visibility: N(A) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${g}`} aria-disabled=${String(f === 0)} @click=${() => k(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${g}`} aria-disabled=${String(f === t.length - 1)} @click=${() => k(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${g}`} @click=${() => a(t.filter((A) => A !== d))}>Retirer</button>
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
      const f = e.metrics?.[d.key], v = [...new Set(f?.entities)], $ = ct(e, d) && L(f) && f?.opening_visibility !== "hidden" && f?.mode !== "console" && v.length > 0 && v.every((A) => !l.has(A)), k = () => {
        const A = f?.opening_icon && Qe[f.opening_icon], b = v.map((x) => ({
          entity: x,
          type: "custom",
          icon: A && A.closed || f?.icon?.trim() || d.inactiveIcon,
          open_icon: A && A.open || f?.icon?.trim() || d.icon,
          visibility: f?.opening_visibility === "open" ? "open" : "always",
          legacy_group: d.key
        })), S = { ...e.metrics };
        delete S[d.key];
        const y = Nt(e), w = (x) => {
          const z = x.legacy_group, M = !z || e.indicator_order?.includes("openings") && !e.indicator_order.includes(z);
          return y.indexOf(M ? "openings" : z) * 3 + (z === "doors" ? 0 : z === "windows" ? 1 : 2);
        }, C = [...t, ...b].sort((x, z) => w(x) - w(z)), E = {
          ...e,
          [d.field]: void 0,
          metrics: S,
          openings: { ...e.openings, items: C }
        };
        delete E[d.field], this.changeConfig(E);
      };
      return p`${this.renderMetric(e, d)}
              ${$ ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${k}>Séparer : ${d.label}</button>` : m}`;
    })}
        </fieldset></details>` : m}
      </fieldset>` : m}
    `);
  }
  renderMetric(e, t) {
    const { key: n, label: s, field: o } = t, a = e.metrics?.[n], r = ct(e, t) && L(a) && a?.opening_visibility !== "hidden", h = a?.mode ?? "icon";
    return this.category(s, r, (l) => {
      const c = { ...a };
      l && (delete c.visible, c.mode === "hidden" && delete c.mode, c.opening_visibility === "hidden" && delete c.opening_visibility), this.changeConfig({ ...e, [o]: l, ...l && a ? { metrics: { ...e.metrics, [n]: c } } : {} });
    }, p`${r ? p`<fieldset aria-label=${s}>
      ${this.picker(s, t, a?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      <label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", N(l) === "open") : this.changeMetric(n, "opening_visibility", N(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${h !== "value" ? p`<details><summary>Avancé</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", N(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Qe).map(([l, c]) => p`<option value=${l}>${c.label}</option>`)}
                 </select>
               </label>` : m}
        ${a?.opening_icon ? m : this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${W(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", N(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : m}
    </fieldset>` : m}`);
  }
  precisionSelection(e) {
    return p`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(N(t)));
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
    for (const [b, S] of Object.entries(this.hass?.entities ?? {})) {
      if (!b.startsWith("sensor.") || !S?.device_id || S.hidden || S.entity_category) continue;
      const y = I(this.hass?.states, b);
      (!y || !y.attributes.device_class && ["unknown", "unavailable"].includes(y.state)) && a.add(S.device_id);
    }
    const r = t.map((b) => zt(this.hass, b, e.area).filter((S) => {
      const y = I(this.hass?.entities, S.id);
      if (!S.matching || y?.hidden || y?.entity_category) return !1;
      const w = y?.device_id, C = I(this.hass?.devices, w);
      return w && C && o.set(w, C.name_by_user || C.name || w), !0;
    })), h = r.map((b) => b.filter((S) => !s || I(this.hass?.entities, S.id)?.device_id === s)), l = (b) => {
      const S = { ...e.metrics }, y = { ...e, metrics: S, ambient_device: b || void 0 };
      if (b) for (const [w, C] of t.entries()) {
        const E = r[w].filter((z) => I(this.hass?.entities, z.id)?.device_id === b).map((z) => z.id), x = S[C.key];
        S[C.key] = { ...x, entities: E.length === 1 && !a.has(b) ? E : [] }, y[C.field] = E.length > 0, E.length && !L(x) && (S[C.key] = { ...S[C.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(y);
    }, c = (b) => e[`show_${b}`] !== !1 && L(e.metrics?.[b]), u = e.history ?? {}, d = (b) => this.changeConfig({ ...e, history: { ...u, ...b } }), f = t.filter(({ key: b }) => c(b) && e.metrics?.[b]?.mode !== "console"), v = u.style && u.style !== "off" && f.some(({ key: b }) => u[b] !== !1), g = u.profile ?? "custom", $ = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, k = e.background?.cozy && $[e.background.cozy], A = (b, S) => {
      const [y, w] = rt(u, b);
      return p`${["min", "max"].map((C, E) => p`<label>${S} · ${E ? "maximum" : "minimum"} (${b === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${W(String(E ? w : y))}
          @change=${(x) => {
        const z = x.target, M = z.valueAsNumber;
        if (!Number.isFinite(M) || (E ? M <= y : M >= w) || b === "humidity" && (M < 0 || M > 100)) {
          z.value = String(E ? w : y), z.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), z.reportValidity(), z.setCustomValidity("");
          return;
        }
        d({ [`${b}_${C}`]: M });
      }}></label>`)}`;
    };
    return this.category("Ambiance intérieure", n, (b) => this.changeConfig({ ...e, ambient_enabled: b }), p`
      <fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(b) => l(N(b))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !o.has(s) ? p`<option value=${s}>Appareil indisponible</option>` : m}
          ${Array.from(o, ([b, S]) => p`<option value=${b}>${S}</option>`)}
        </select></label>
        ${t.map(({ key: b, field: S, label: y }, w) => {
      const C = e.metrics?.[b], E = C?.entities, x = h[w], z = E?.[0];
      return s && !x.length && !z ? m : p`${this.checkbox(`Afficher ${w ? "l’humidité" : "la température"}`, c(b), (M) => {
        const q = { ...C };
        M && (delete q.visible, q.mode === "hidden" && delete q.mode), this.changeConfig({ ...e, [S]: M, ...C ? { metrics: { ...e.metrics, [b]: q } } : {} });
      })}
          ${c(b) && !(s && x.length === 1 && z === x[0].id) ? p`<label>${y}<select aria-label=${y} data-value=${z ?? (E || s ? "-" : "")}
            @change=${(M) => {
        const q = N(M);
        this.changeMetric(b, "entities", q === "-" ? [] : q ? [q] : void 0);
      }}>
            ${s ? m : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${z && !x.some((M) => M.id === z) ? p`<option value=${z}>${z} · à vérifier</option>` : m}
            ${x.map((M) => p`<option value=${M.id}>${M.local ? "Zone · " : ""}${M.label}</option>`)}
          </select></label>
          ${!z && s && a.has(s) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !z && (s ? x.length > 1 : !E && x.filter((M) => M.local).length > 1 && !Dt(t[w], I(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : m}` : m}`;
    })}
        ${f.some((b) => b.key === "temperature") ? p`
          ${this.checkbox(
      "Afficher la tendance thermique",
      (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
      (b) => this.changeMetric("temperature", "show_trend", b)
    )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : m}` : m}
        ${f.length ? p`<label>Historique graphique<select data-value=${u.style ?? "off"}
          @change=${(b) => d({ style: N(b) })}>${Ee(Hi)}</select></label>
          ${u.style && u.style !== "off" ? p`
            ${f.map(({ key: b, label: S }) => p`<div class="history-option">
              ${this.checkbox(`Historique · ${S}`, u[b] !== !1, (y) => d({ [b]: y }))}
              ${u[b] !== !1 && u.coloring !== "comfort" ? p`<input type="color" aria-label=${`Couleur · ${S}`} .value=${u[`${b}_color`] ?? ji[b]}
                @input=${(y) => d({ [`${b}_color`]: N(y) })}>` : m}</div>`)}
          ` : m}
          ${v ? p`<label>Coloration<select data-value=${u.coloring ?? "fixed"}
            @change=${(b) => d({ coloring: N(b) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : m}
          ${this.checkbox("Colorer également les valeurs actuelles", !!u.color_values, (b) => d({ color_values: b }))}
          ${u.color_values || v && u.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${g} @change=${(b) => d({ profile: N(b) })}>
              ${Object.entries(ut).map(([b, [S]]) => p`<option value=${b}>${S}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${rt(u, "temperature").join(" à ")} °C · ${rt(u, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!u.profile && k ? p`<small>Suggestion d’après l’illustration : ${ut[k][0]}.</small>` : m}
            ${g === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${f.filter(({ key: b }) => u.color_values || u[b] !== !1).map(({ key: b, label: S }) => A(b, S))}
            </fieldset></details>` : m}` : m}
          ${v ? p`
            <label>Période<select data-value=${u.period ?? 6} @change=${(b) => d({ period: Number(N(b)) })}>
              ${[3, 6, 12, 24].map((b) => p`<option value=${b}>${b} h</option>`)}</select></label>
            <label>Opacité · ${u.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(u.opacity ?? 42)}
              @input=${(b) => d({ opacity: Number(N(b)) })}></label>` : m}` : m}
      </fieldset>`);
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], o = !!s && s.enabled !== !1, a = s?.information ?? o, r = e.lighting ?? {}, h = e.climate ?? {}, l = Ne(h), c = (x) => {
      const z = { enabled: o, information: a, ...s, ...x };
      !n && !s && (z.auto_entity = !0);
      for (const M of Object.keys(z)) z[M] === void 0 && delete z[M];
      this.changeConfig({ ...e, [t]: z });
    }, u = bt(this.hass, e.area, "climate"), d = h.entity ?? (h.auto_entity && u.length === 1 ? u[0] : void 0), f = I(this.hass?.states, d), { modes: v, single: g, range: $, on: k, off: A } = yn(f), b = g || $, S = {
      band_icon: a && l.band_icon,
      band_name: a && l.band_name,
      band_targets: a && l.band_targets
    }, y = (x) => {
      const z = { ...S, ...x };
      c({ ...z, display: void 0, information: !0 });
    }, w = Qt(this.hass, e.area, r).map(({ id: x }) => vn(I(this.hass?.states, x))), C = n ? p`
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
    ), E = o || a;
    return this.category(
      n ? "Éclairage" : "Chauffage et climatisation",
      E,
      (x) => c({ information: x, enabled: !1, ...!n && x && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} }),
      p`
      <fieldset>
        ${C}
        ${n ? p`<label>Affichage<select data-value=${a ? r.display ?? "both" : "hidden"}
          @change=${(x) => c({
        information: N(x) !== "hidden",
        display: N(x) === "hidden" ? r.display : N(x)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox("Afficher l’icône du mode", S.band_icon, (x) => y({ band_icon: x }))}
          ${this.checkbox("Afficher le nom du mode", S.band_name, (x) => y({ band_name: x }))}
          ${b || S.band_targets || !f ? this.checkbox(
        "Afficher les consignes",
        S.band_targets,
        (x) => y({ band_targets: x })
      ) : m}
          ${S.band_icon || S.band_name || S.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!h.hide_icon_when_off,
        (x) => y({ hide_icon_when_off: x })
      ) : m}`}
        ${this.checkbox("Commandes", o, (x) => c({ enabled: x }))}
        ${o ? n ? p`
          ${Object.entries(Ki).map(([x, z]) => {
        const M = x;
        return M === "show_power" || w.some((q) => q?.[M]) ? this.checkbox(
          z,
          r[M] !== !1,
          (q) => c({ [M]: q })
        ) : m;
      })}
          ${r.show_power !== !1 && (r.global_entity || a && w.length === 1) ? p`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(x) => c({ tap_details: N(x) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${r.tap_details ? m : this.checkbox(
        "Appui long : ouvrir les réglages",
        !r.disable_hold,
        (x) => c({ disable_hold: !x })
      )}` : m}
        ` : d ? p`
          ${Object.entries(Yi).map(([x, z]) => {
        const M = x;
        return M === "show_setpoint" && b || M === "show_turn_on" && k || M === "show_turn_off" && (A || v?.includes("off")) ? this.checkbox(z, h[M] !== !1, (q) => c({ [M]: q })) : m;
      })}
          ${v?.some((x) => Object.hasOwn(Ce, x)) ? p`<strong>Modes proposés</strong>` : m}
          ${Object.entries(Ce).filter(([x]) => v?.includes(x)).map(([x, z]) => this.checkbox(
        z,
        h.modes?.[x] !== !1,
        (M) => c({ modes: { ...h.modes, [x]: M } })
      ))}
        ` : m : m}
        ${a ? p`
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(n ? re : he).map(([x, { label: z }]) => {
        if (n && x !== "power" && !w.some((P) => P?.[`show_${x}`]) || !n && (x === "target_temperature" && !b || !d || x === "current_temperature" && f?.attributes.current_temperature === void 0)) return m;
        const M = s?.readings ?? {}, q = I(M, x), j = (P) => c({ readings: { ...M, [x]: { ...q, ...P } } });
        return !n && (h.display || l.explicit) && x !== "current_temperature" ? m : p`${this.checkbox(z, L(q), (P) => j({ visible: P, mode: q?.mode === "hidden" ? void 0 : q?.mode }))}
                ${L(q) ? p`<label>Icône · ${z}
                  <input .value=${W(q?.icon ?? "")} placeholder="Par défaut"
                    @change=${(P) => j({ icon: N(P).trim() })}></label>` : m}`;
      })}
          </fieldset></details>
        ` : m}
      </fieldset>`
    );
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), o = n[s], a = e.scene ? It(e.scene) : e.url, r = (l) => t({
      ...e,
      zones: n.map((c, u) => u === s ? { ...c, ...l } : c)
    }), h = (l, c, u) => this.picker(l, "zone", c ? [c] : [], !1, (d) => {
      d?.[0] && u(d[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? Ye(n.length, h("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : m}
        ${o ? p`
          <label>Zone active<select data-value=${s} @change=${(l) => {
      this.zoneIndex = Number(N(l)), this.requestUpdate();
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
            </button>` : m}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, c]) => p`<label>${c} · ${o[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(o[l] ?? 100)}
                @input=${(u) => r({ [l]: u.target.valueAsNumber })}>
            </label>`)}
          ${o.layer ? m : p`
            ${o.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!o.dynamic,
      (l) => r({ dynamic: l })
    ) : m}
            <label>Teinte fixe ou de repli <input type="color" .value=${o.color ?? "#ffad56"}
              @change=${(l) => r({ color: N(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${W(o[l] ?? "")}
              @change=${(c) => {
      const u = c.target;
      u.setCustomValidity(!u.value || mt(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && r({ mask: void 0, layer: void 0, [l]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, c) => c !== s) })}>
            Supprimer cette zone</button>` : m}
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
          ${s ? Object.keys(Oe).map((a) => p`
            <button type="button" aria-pressed=${String(o === a)}
              @click=${() => n({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${pt(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : Ge[a][0]}
            </button>`) : m}
        </div>
        ${o ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Oe[o].map((a, r) => {
      if (Ot(o, r) === "binary_sensor") return m;
      const h = t.sources?.[r] || void 0, l = Ot(o, r), c = (d) => typeof d == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(d) && d.startsWith(`${l}.`), u = (d) => {
        const f = Oe[o].map((v, g) => t.sources?.[g] ?? "");
        f[r] = c(d) ? d : "", n({ ...t, sources: f });
      };
      return Ye(`${o}-${r}`, this.picker(
        a,
        l,
        h ? [h] : [],
        !1,
        (d) => u(d?.[0]),
        !1
      ));
    })}` : m}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(Ge).map((a) => p`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => n({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${It(a)}
                  @error=${(r) => {
      r.target.hidden = !0;
    }}>${Ge[a][0]}
              </button>`) : m}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : m}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${W(t.url ?? "")}
            @input=${(a) => {
      const r = a.target;
      r.setCustomValidity(!r.value || Zi(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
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
          </label>`) : m}
        ${t.scene || t.url ? p`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (a) => n({ ...t, interactive: a })
    )}
          ${t.interactive === !1 ? m : this.zoneEditor(t, n)}
        ` : m}
      </fieldset>
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && Re(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !at(this.hass?.areas, e.area)), n = [...new Set(Nt(e, t).map((o) => Pt(o) ? "openings" : o))], s = (o, a) => {
      if (a < 0 || a >= n.length || n[a] === o) return;
      const r = n.filter((h) => h !== o);
      r.splice(a, 0, o), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${ge(n, (o) => o, (o, a) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), Pt(this.draggedGroup) || s(this.draggedGroup, a), this.draggedGroup = void 0);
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
    if (!e) return m;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((c) => {
      const u = at(t, c);
      return u ? [{ id: c, name: u }] : [];
    }).sort((c, u) => c.name.localeCompare(u.name)), s = e.area && !at(t, e.area), { manual: o, ...a } = Xi, r = e.background, h = r?.sources?.[4], l = (c) => {
      const u = Oe["salon-rustique"].map((d, f) => f === 4 ? c : r?.sources?.[f] ?? "");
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
                @change=${(c) => this.changeText("area", N(c))}>
              <option value="">Aucune zone</option>
              ${s ? p`<option value=${e.area}>Zone indisponible</option>` : m}
              ${n.map(({ id: c, name: u }) => p`<option value=${c}>${u}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : m}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([c, u]) => this.checkbox(
      u,
      e[c] !== !1,
      (d) => this.changeConfig({ ...e, [c]: d })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Re(e)} @change=${(c) => this.changeConfig({
      ...e,
      room_icon: N(c)
    })}>${Ee(en)}</select>
        </label>
        ${Re(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (c) => this.changeText("area_icon", typeof c == "string" ? c.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${W(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(c) => this.changeText("area_icon", N(c).trim())}>
          </label>`
    ) : m}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${W(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(c) => this.changeText("name", c.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${W(String(e.title_size ?? 24))}
              @change=${(c) => {
      const u = c.target;
      u.value && u.reportValidity() && this.changeConfig({ ...e, title_size: u.valueAsNumber });
    }}>
          </label>
        ` : m}

        ${!e.mode && !e.band && xe(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Ht}
          @change=${(c) => this.changeConfig({
      ...e,
      presentation: N(c)
    })}>
          ${Ee(a)}
          ${e.presentation === "manual" ? p`<option value="manual">${o}</option>` : m}
        </select>` : m}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${xe(e)} @change=${(c) => {
      const u = N(c), d = e.background;
      this.changeConfig(u === "immersive" && !d?.cozy && !d?.url && !d?.scene ? { ...e, mode: u, background: { ...d, cozy: "salon" } } : { ...e, mode: u });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(c) => this.changeConfig({
      ...e,
      band: N(c)
    })}>${Ee(Qi)}</select>
        </label>
        ${xe(e) === "standard" ? p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(c) => this.changeConfig({
      ...e,
      illumination: N(c)
    })}>${Ee(tn)}</select>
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
          ` : m}
        ` : m}
        ${Re(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (c) => this.changeConfig({ ...e, color_icon: c })
    ) : m}
        ${xe(e) === "immersive" ? this.gallery(e) : m}
        </fieldset></details>
        <details><summary>Équipements et informations</summary><fieldset>
          ${this.equipment(e, "lighting")}
          ${this.ambient(e)}
          ${this.renderOpenings(e)}
          ${this.equipment(e, "climate")}
          ${this.renderMetric(e, ne[2])}
          ${xe(e) === "immersive" && r?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!h || this.advanced.has("fire"), (c) => {
      c ? this.advanced.add("fire") : (this.advanced.delete("fire"), l("")), this.requestUpdate();
    }, p`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      h ? [h] : [],
      !1,
      (c) => l(c?.[0] ?? ""),
      !1
    )}</fieldset>`) : m}
        </fieldset></details>
        <details><summary>Réglages avancés</summary><fieldset>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (c) => this.changeConfig({ ...e, show_more: c }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          ${e.ambient_enabled !== !1 ? [ne[0], ne[1]].map(({ field: c, key: u, label: d }) => {
      const f = e.metrics?.[u];
      if (e[c] === !1 || !L(f)) return m;
      const v = f?.mode === "icon" || !f?.mode && u === "humidity";
      return p`<strong>${d}</strong>
              ${u === "temperature" ? this.precisionSelection(f?.precision) : m}
              ${this.checkbox(`Icône · ${d}`, v, (g) => this.changeMetric(u, "mode", g ? "icon" : "value"))}
              ${v ? this.selector(
        `Icône personnalisée · ${d}`,
        { icon: {} },
        f?.icon,
        (g) => this.changeMetric(u, "icon", typeof g == "string" ? g : void 0),
        () => p`<label>Icône personnalisée · ${d}<input .value=${W(f?.icon ?? "")}
                  @change=${(g) => this.changeMetric(u, "icon", N(g))}></label>`
      ) : m}`;
    }) : m}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [an, be`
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
customElements.get(Rt) || customElements.define(Rt, Us);
customElements.get(Xe) || customElements.define(Xe, Ls);
const Ri = window.customCards ??= [];
Ri.some(({ type: i }) => i === Xe) || Ri.push({
  type: Xe,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
