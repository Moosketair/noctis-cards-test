function H(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function I(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function rt(i, e) {
  const t = I(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function $n(i, e) {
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
function lt(i, e) {
  const t = i.profile ?? "custom", [, n, o] = ut[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? o] : [n, o];
}
function Ii(i, e) {
  return i === "temperature" ? e ? ["#1854ba", "#096934", "#bc2727"] : ["#599aff", "#68df81", "#ff6860"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function Ri(i, e, t) {
  const n = lt(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((o) => Number((o * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((o) => Number((o + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function wn(i, e, t, n, o) {
  const s = Number(t), a = Ri(i, e, n);
  if (!(!t.trim() || !Number.isFinite(s) || !a))
    return Ii(e, o)[s < a[0] - 1e-9 ? 0 : s > a[1] + 1e-9 ? 2 : 1];
}
function _n(i, e, t, n) {
  const o = Ri(i, e, t.unit);
  if (!o) return;
  const [s, a] = o.map((l, d) => l < t.lo - 1e-9 || !d && l <= t.lo + 1e-9 ? 1 : l > t.hi + 1e-9 || d && l >= t.hi - 1e-9 ? 0 : 0.5 - (l - t.middle) / t.range * 0.68), [c, u, r] = Ii(e, n);
  return [{ offset: a, color: r }, { offset: a, color: u }, { offset: s, color: u }, { offset: s, color: c }];
}
const Pi = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Ni = { temperature: "#ffb54d", humidity: "#54baff" };
function xn(i) {
  if (i !== void 0) {
    if (!H(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(Pi, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(ut, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity].some((e) => e !== void 0 && typeof e != "boolean") || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function kn(i, e, t, n, o, s) {
  const a = n * 36e5, c = t - a, u = [];
  let r = [], l = -1 / 0;
  for (const $ of i) {
    if (!H($) || typeof $.lu != "number" || !Number.isFinite($.lu)) return "";
    const k = $.lu * 1e3;
    if (k <= l || k > t + 1) return "";
    l = k;
    const A = typeof $.s == "string" && $.s.trim() ? Number($.s) : NaN;
    if (!Number.isFinite(A) || !H($.a) || $.a.unit_of_measurement !== e) {
      r = [];
      continue;
    }
    r.length || u.push(r), k <= c && (r.length = 0), r.push([Math.max(c, k), A]);
  }
  r.length && r.at(-1)[1] === o && l < t && r.push([t, o]);
  const d = u.filter(($) => $.length > 1).slice(-48);
  if (!d.length) return "";
  let h = 1 / 0, g = -1 / 0;
  for (const $ of d) for (const [, k] of $)
    h = Math.min(h, k), g = Math.max(g, k);
  const y = Math.max(g - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  s?.({ middle: (h + g) / 2, range: y, unit: e, lo: h, hi: g });
  const f = Math.floor(144 / d.length);
  return d.map(($) => {
    const k = Math.min($.length, f), A = Array.from({ length: k }, (v, w) => {
      const [M, E] = $[Math.round(w * ($.length - 1) / (k - 1))], x = Math.round((M - c) / a * 1e4) / 10, z = Math.round(500 - (E - (h + g) / 2) / y * 680) / 10;
      return { x, y: z };
    }), b = (v) => {
      const w = A[v], M = A[v + 1];
      return w && M && w.x < M.x ? (M.y - w.y) / (M.x - w.x) : 0;
    }, S = (v) => {
      const w = b(v - 1), M = b(v);
      return w * M > 0 ? Math.sign(w) * Math.min(Math.abs(w), Math.abs(M)) : 0;
    };
    return A.map(({ x: v, y: w }, M) => {
      if (!M) return `M${v} ${w}`;
      const E = A[M - 1], x = (v - E.x) / 3;
      return `C${(E.x + x).toFixed(2)} ${(E.y + x * S(M - 1)).toFixed(2)} ${(v - x).toFixed(2)} ${(w - x * S(M)).toFixed(2)} ${v} ${w}`;
    }).join("");
  }).join("");
}
const ct = globalThis, Vt = ct.ShadowRoot && (ct.ShadyCSS === void 0 || ct.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Gt = /* @__PURE__ */ Symbol(), ni = /* @__PURE__ */ new WeakMap();
let Hi = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Gt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Vt && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = ni.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ni.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const le = (i) => new Hi(typeof i == "string" ? i : i + "", void 0, Gt), be = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, o, s) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + i[s + 1], i[0]);
  return new Hi(t, i, Gt);
}, An = (i, e) => {
  if (Vt) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), o = ct.litNonce;
    o !== void 0 && n.setAttribute("nonce", o), n.textContent = t.cssText, i.appendChild(n);
  }
}, oi = Vt ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return le(t);
})(i) : i;
const { is: Sn, defineProperty: Cn, getOwnPropertyDescriptor: Mn, getOwnPropertyNames: zn, getOwnPropertySymbols: En, getPrototypeOf: Tn } = Object, yt = globalThis, si = yt.trustedTypes, On = si ? si.emptyScript : "", qn = yt.reactiveElementPolyfillSupport, Ve = (i, e) => i, Ot = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? On : null;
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
} }, ji = (i, e) => !Sn(i, e), ai = { attribute: !0, type: String, converter: Ot, reflect: !1, useDefault: !1, hasChanged: ji };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), yt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Te = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ai) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(e, n, t);
      o !== void 0 && Cn(this.prototype, e, o);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: o, set: s } = Mn(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: o, set(a) {
      const c = o?.call(this);
      s?.call(this, a), this.requestUpdate(e, c, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ai;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ve("elementProperties"))) return;
    const e = Tn(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ve("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ve("properties"))) {
      const t = this.properties, n = [...zn(t), ...En(t)];
      for (const o of n) this.createProperty(o, t[o]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [n, o] of t) this.elementProperties.set(n, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, n] of this.elementProperties) {
      const o = this._$Eu(t, n);
      o !== void 0 && this._$Eh.set(o, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const o of n) t.unshift(oi(o));
    } else e !== void 0 && t.push(oi(e));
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
    return An(e, this.constructor.elementStyles), e;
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
    const n = this.constructor.elementProperties.get(e), o = this.constructor._$Eu(e, n);
    if (o !== void 0 && n.reflect === !0) {
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : Ot).toAttribute(t, n.type);
      this._$Em = e, s == null ? this.removeAttribute(o) : this.setAttribute(o, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, o = n._$Eh.get(e);
    if (o !== void 0 && this._$Em !== o) {
      const s = n.getPropertyOptions(o), a = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : Ot;
      this._$Em = o;
      const c = a.fromAttribute(t, s.type);
      this[o] = c ?? this._$Ej?.get(o) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, o = !1, s) {
    if (e !== void 0) {
      const a = this.constructor;
      if (o === !1 && (s = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? ji)(s, t) || n.useDefault && n.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: o, wrapped: s }, a) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), s !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), o === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [o, s] of this._$Ep) this[o] = s;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [o, s] of n) {
        const { wrapped: a } = s, c = this[o];
        a !== !0 || this._$AL.has(o) || c === void 0 || this.C(o, void 0, s, c);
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
Te.elementStyles = [], Te.shadowRootOptions = { mode: "open" }, Te[Ve("elementProperties")] = /* @__PURE__ */ new Map(), Te[Ve("finalized")] = /* @__PURE__ */ new Map(), qn?.({ ReactiveElement: Te }), (yt.reactiveElementVersions ??= []).push("2.1.2");
const Zt = globalThis, ri = (i) => i, ht = Zt.trustedTypes, li = ht ? ht.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Li = "$lit$", ge = `lit$${Math.random().toFixed(9).slice(2)}$`, Ui = "?" + ge, In = `<${Ui}>`, Se = document, Ze = () => Se.createComment(""), Je = (i) => i === null || typeof i != "object" && typeof i != "function", Jt = Array.isArray, Rn = (i) => Jt(i) || typeof i?.[Symbol.iterator] == "function", St = `[ 	
\f\r]`, Be = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ci = /-->/g, di = />/g, we = RegExp(`>|${St}(?:([^\\s"'>=/]+)(${St}*=${St}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ui = /'/g, hi = /"/g, Di = /^(?:script|style|textarea|title)$/i, Fi = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = Fi(1), pi = Fi(2), X = /* @__PURE__ */ Symbol.for("lit-noChange"), m = /* @__PURE__ */ Symbol.for("lit-nothing"), mi = /* @__PURE__ */ new WeakMap(), ke = Se.createTreeWalker(Se, 129);
function Bi(i, e) {
  if (!Jt(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return li !== void 0 ? li.createHTML(e) : e;
}
const Pn = (i, e) => {
  const t = i.length - 1, n = [];
  let o, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Be;
  for (let c = 0; c < t; c++) {
    const u = i[c];
    let r, l, d = -1, h = 0;
    for (; h < u.length && (a.lastIndex = h, l = a.exec(u), l !== null); ) h = a.lastIndex, a === Be ? l[1] === "!--" ? a = ci : l[1] !== void 0 ? a = di : l[2] !== void 0 ? (Di.test(l[2]) && (o = RegExp("</" + l[2], "g")), a = we) : l[3] !== void 0 && (a = we) : a === we ? l[0] === ">" ? (a = o ?? Be, d = -1) : l[1] === void 0 ? d = -2 : (d = a.lastIndex - l[2].length, r = l[1], a = l[3] === void 0 ? we : l[3] === '"' ? hi : ui) : a === hi || a === ui ? a = we : a === ci || a === di ? a = Be : (a = we, o = void 0);
    const g = a === we && i[c + 1].startsWith("/>") ? " " : "";
    s += a === Be ? u + In : d >= 0 ? (n.push(r), u.slice(0, d) + Li + u.slice(d) + ge + g) : u + ge + (d === -2 ? c : g);
  }
  return [Bi(i, s + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Ke {
  constructor({ strings: e, _$litType$: t }, n) {
    let o;
    this.parts = [];
    let s = 0, a = 0;
    const c = e.length - 1, u = this.parts, [r, l] = Pn(e, t);
    if (this.el = Ke.createElement(r, n), ke.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (o = ke.nextNode()) !== null && u.length < c; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const d of o.getAttributeNames()) if (d.endsWith(Li)) {
          const h = l[a++], g = o.getAttribute(d).split(ge), y = /([.?@])?(.*)/.exec(h);
          u.push({ type: 1, index: s, name: y[2], strings: g, ctor: y[1] === "." ? Hn : y[1] === "?" ? jn : y[1] === "@" ? Ln : $t }), o.removeAttribute(d);
        } else d.startsWith(ge) && (u.push({ type: 6, index: s }), o.removeAttribute(d));
        if (Di.test(o.tagName)) {
          const d = o.textContent.split(ge), h = d.length - 1;
          if (h > 0) {
            o.textContent = ht ? ht.emptyScript : "";
            for (let g = 0; g < h; g++) o.append(d[g], Ze()), ke.nextNode(), u.push({ type: 2, index: ++s });
            o.append(d[h], Ze());
          }
        }
      } else if (o.nodeType === 8) if (o.data === Ui) u.push({ type: 2, index: s });
      else {
        let d = -1;
        for (; (d = o.data.indexOf(ge, d + 1)) !== -1; ) u.push({ type: 7, index: s }), d += ge.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const n = Se.createElement("template");
    return n.innerHTML = e, n;
  }
}
function je(i, e, t = i, n) {
  if (e === X) return e;
  let o = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const s = Je(e) ? void 0 : e._$litDirective$;
  return o?.constructor !== s && (o?._$AO?.(!1), s === void 0 ? o = void 0 : (o = new s(i), o._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = o : t._$Cl = o), o !== void 0 && (e = je(i, o._$AS(i, e.values), o, n)), e;
}
class Nn {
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
    const { el: { content: t }, parts: n } = this._$AD, o = (e?.creationScope ?? Se).importNode(t, !0);
    ke.currentNode = o;
    let s = ke.nextNode(), a = 0, c = 0, u = n[0];
    for (; u !== void 0; ) {
      if (a === u.index) {
        let r;
        u.type === 2 ? r = new Ue(s, s.nextSibling, this, e) : u.type === 1 ? r = new u.ctor(s, u.name, u.strings, this, e) : u.type === 6 && (r = new Un(s, this, e)), this._$AV.push(r), u = n[++c];
      }
      a !== u?.index && (s = ke.nextNode(), a++);
    }
    return ke.currentNode = Se, o;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class Ue {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, o) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = o, this._$Cv = o?.isConnected ?? !0;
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
    e = je(this, e, t), Je(e) ? e === m || e == null || e === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : e !== this._$AH && e !== X && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Rn(e) ? this.k(e) : this._(e);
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
    const { values: t, _$litType$: n } = e, o = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Ke.createElement(Bi(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === o) this._$AH.p(t);
    else {
      const s = new Nn(o, this), a = s.u(this.options);
      s.p(t), this.T(a), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = mi.get(e.strings);
    return t === void 0 && mi.set(e.strings, t = new Ke(e)), t;
  }
  k(e) {
    Jt(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, o = 0;
    for (const s of e) o === t.length ? t.push(n = new Ue(this.O(Ze()), this.O(Ze()), this, this.options)) : n = t[o], n._$AI(s), o++;
    o < t.length && (this._$AR(n && n._$AB.nextSibling, o), t.length = o);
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
class $t {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, o, s) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = e, this.name = t, this._$AM = o, this.options = s, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = m;
  }
  _$AI(e, t = this, n, o) {
    const s = this.strings;
    let a = !1;
    if (s === void 0) e = je(this, e, t, 0), a = !Je(e) || e !== this._$AH && e !== X, a && (this._$AH = e);
    else {
      const c = e;
      let u, r;
      for (e = s[0], u = 0; u < s.length - 1; u++) r = je(this, c[n + u], t, u), r === X && (r = this._$AH[u]), a ||= !Je(r) || r !== this._$AH[u], r === m ? e = m : e !== m && (e += (r ?? "") + s[u + 1]), this._$AH[u] = r;
    }
    a && !o && this.j(e);
  }
  j(e) {
    e === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Hn extends $t {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === m ? void 0 : e;
  }
}
class jn extends $t {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== m);
  }
}
class Ln extends $t {
  constructor(e, t, n, o, s) {
    super(e, t, n, o, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = je(this, e, t, 0) ?? m) === X) return;
    const n = this._$AH, o = e === m && n !== m || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, s = e !== m && (n === m || o);
    o && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Un {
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
const Dn = { I: Ue }, Fn = Zt.litHtmlPolyfillSupport;
Fn?.(Ke, Ue), (Zt.litHtmlVersions ??= []).push("3.3.3");
const Bn = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let o = n._$litPart$;
  if (o === void 0) {
    const s = t?.renderBefore ?? null;
    n._$litPart$ = o = new Ue(e.insertBefore(Ze(), s), s, void 0, t ?? {});
  }
  return o._$AI(i), o;
};
const Kt = globalThis;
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Bn(t, this.renderRoot, this.renderOptions);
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
Pe._$litElement$ = !0, Pe.finalized = !0, Kt.litElementHydrateSupport?.({ LitElement: Pe });
const Wn = Kt.litElementPolyfillSupport;
Wn?.({ LitElement: Pe });
(Kt.litElementVersions ??= []).push("4.2.2");
const pe = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, wt = (i) => (...e) => ({ _$litDirective$: i, values: e });
let _t = class {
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
const Wi = "important", Vn = " !" + Wi, Y = wt(class extends _t {
  constructor(i) {
    if (super(i), i.type !== pe.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
      const o = e[n];
      if (o != null) {
        this.ft.add(n);
        const s = typeof o == "string" && o.endsWith(Vn);
        n.includes("-") || s ? t.setProperty(n, s ? o.slice(0, -11) : o, s ? Wi : "") : t[n] = o;
      }
    }
    return X;
  }
});
const { I: Gn } = Dn, gi = (i) => i, Zn = (i) => i.strings === void 0, fi = () => document.createComment(""), We = (i, e, t) => {
  const n = i._$AA.parentNode, o = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const s = n.insertBefore(fi(), o), a = n.insertBefore(fi(), o);
    t = new Gn(s, a, i, i.options);
  } else {
    const s = t._$AB.nextSibling, a = t._$AM, c = a !== i;
    if (c) {
      let u;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (u = i._$AU) !== a._$AU && t._$AP(u);
    }
    if (s !== o || c) {
      let u = t._$AA;
      for (; u !== s; ) {
        const r = gi(u).nextSibling;
        gi(n).insertBefore(u, o), u = r;
      }
    }
  }
  return t;
}, _e = (i, e, t = i) => (i._$AI(e, t), i), Jn = {}, Yt = (i, e = Jn) => i._$AH = e, Kn = (i) => i._$AH, Ct = (i) => {
  i._$AR(), i._$AA.remove();
};
const Ye = wt(class extends _t {
  constructor() {
    super(...arguments), this.key = m;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Yt(i), this.key = e), t;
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
function qt(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function pt(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const o = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (o?.startsWith("data:image/webp;base64,")) return o;
  }
  return new URL(n, import.meta.url).href;
}
function Yn(i, e = []) {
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
function Xn(i) {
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
function Qn(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((a) => Math.round(a * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const o = i.xy_color;
  if (Array.isArray(o) && o.length === 2 && o.every(Number.isFinite) && o[0] >= 0 && o[1] > 0 && o[0] + o[1] <= 1) {
    const [a, c] = o, u = 1 - a - c, r = [3.2406 * a - 1.5372 * c - 0.4986 * u, -0.9689 * a + 1.8758 * c + 0.0415 * u, 0.0557 * a - 0.204 * c + 1.057 * u], l = Math.max(...r);
    if (l > 0) return `rgb(${r.map((d) => Math.round(255 * Math.max(0, d / l) ** (1 / 2.2))).join(",")})`;
  }
  const s = i.color_temp_kelvin;
  if (typeof s == "number" && Number.isFinite(s) && s > 0) {
    const a = Math.max(0, Math.min(1, (s - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + a * 119)},${Math.round(52 + a * 203)})`;
  }
  return e;
}
function ot(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const o = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: o, color: t };
  const s = e.attributes, a = Array.isArray(s.supported_color_modes) ? s.supported_color_modes : [s.color_mode], c = a.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), u = s.brightness, r = c && typeof u == "number" && Number.isFinite(u) ? Math.max(0, Math.min(255, u)) / 255 : 1, l = a.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: o * r, color: i.dynamic && l ? Qn(s, t) : t };
}
function eo(i, e) {
  const t = new Set(i.map((u) => u.entity)), n = e?.connected === !1 ? void 0 : e?.states, o = (u) => {
    const r = I(n, u)?.attributes.entity_id;
    return Array.isArray(r) ? r.filter((l) => typeof l == "string") : [];
  }, s = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function c(u) {
    const r = s.get(u);
    if (r) return r;
    const l = [u], d = new Set(l), h = /* @__PURE__ */ new Set();
    for (; l.length; ) {
      const y = l.pop(), f = o(y);
      f.length || h.add(y);
      for (const $ of f)
        d.has($) || (d.add($), l.push($));
    }
    d.delete(u);
    const g = { seen: d, leaves: h };
    return s.set(u, g), g;
  }
  return i.map((u) => {
    const r = I(n, u.entity);
    if (r?.state !== "on" || !o(u.entity).length) return ot(u, r);
    const { seen: l, leaves: d } = c(u.entity), h = new Set(d);
    for (const y of l)
      if (t.has(y))
        for (const f of c(y).leaves) h.delete(f);
    for (const y of h)
      a.has(y) ? h.delete(y) : a.add(y);
    if (h.size === d.size) return ot(u, r);
    let g = ot(u);
    for (const y of h) {
      const f = ot(u, I(n, y));
      f.power > g.power && (g = f);
    }
    return g;
  });
}
function T(i, e, t, n, o, s = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${o}" rx="${s}"/>`;
}
const V = "#101426", te = "url(#oak)", ie = "url(#cloth)", It = "url(#sky)", gt = (i) => T(i, 312, 10, 82, V), bi = gt(352) + gt(676) + T(335, 299, 369, 17, te), vi = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', yi = (i) => T(i, 253, 77, 60, ie, 14), ze = (i) => gt(i + 5) + gt(i + 86) + T(i, 259, 100, 79, ie, 22), to = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + T(128, 306, 74, 87, te, 21), io = T(385, 0, 3, 104, V) + T(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${V}"/>`, Mt = Array.from({ length: 5 }, (i, e) => T(300 + e * 58, 130, 56, 160, ie)).join(""), st = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${V}" stroke="#637189" stroke-width="8"/>`, no = [0, 1, 2].map((i) => T(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, te) + T(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, V)).join(""), Ge = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", T(302, 228, 400, 149, ie, 34) + yi(343) + yi(580) + T(282, 293, 445, 83, V, 24) + T(329, 309, 351, 35, ie, 13) + T(449, 363, 83, 55, V) + T(382, 355, 214, 15, te, 8)],
  cuisine: ["Cuisine", Mt + T(276, 54, 347, 127, te) + T(280, 181, 339, 4, "#ffcb81") + vi + T(245, 274, 482, 112, te) + T(230, 268, 510, 13, "#bdb7b7") + T(325, 293, 126, 87, V) + T(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", ze(305) + ze(588) + bi + ze(394) + T(485, 239, 42, 60, te, 20) + T(496, 224, 19, 25, te)],
  chambre: ["Chambre", T(264, 188, 358, 183, te, 34) + T(280, 235, 152, 74, "#e1c4ab", 24) + T(447, 235, 151, 74, "#bcaeae", 24) + T(245, 286, 479, 109, ie, 27) + T(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", bi + T(511, 233, 19, 68, V) + T(411, 147, 222, 130, V, 9) + T(417, 153, 210, 115, It) + ze(379) + T(368, 227, 122, 98, ie, 19)],
  bains: ["Salle de bains", Mt + vi + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${ie}"/>` + T(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Mt + T(349, 203, 117, 139, "#c2cad4", 14) + T(389, 311, 98, 79, ie, 10) + T(353, 283, 229, 77, "#a4adbf", 38) + T(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", T(288, 187, 403, 202, ie) + T(271, 171, 437, 22, te) + st(391, 300) + st(586, 300) + T(299, 201, 380, 22, V) + T(479, 111, 77, 60, ie, 14)],
  garage: ["Garage", T(232, 56, 493, 335, V) + Array.from({ length: 6 }, (i, e) => T(240, 65 + e * 50, 478, 47, ie)).join("") + st(357, 345) + st(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + T(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", T(311, 48, 203, 342, te) + T(470, 211, 31, 8, "#f4c985") + T(536, 306, 159, 82, V) + T(523, 291, 184, 20, te)],
  couloir: ["Couloir", no + T(398, 125, 125, 195, It) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", T(0, 247, 800, 9, V) + Array.from({ length: 10 }, (i, e) => T(20 + e * 80, 251, 5, 120, V)).join("") + ze(290) + ze(579) + T(470, 304, 10, 95, V) + T(409, 299, 134, 11, te)]
}, $i = /* @__PURE__ */ new Map();
function Rt(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = $i.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (s, a) => T(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + T(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${T(0, 0, 800, 450, It)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : T(-117, -240, 635, 611, "url(#wall)") + T(532, 0, 10, 375, V) + T(738, 0, 14, 375, V)}
    ${T(0, 368, 800, 83, V)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${to}${Ge[i][1]}${io}</svg>`, o = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return $i.set(i, o), o;
}
function Vi(i, e = !1) {
  if (mt(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function oo(i) {
  if (i === void 0) return;
  if (!H(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Ge, i.scene) || i.url !== void 0) || i.url !== void 0 && !Vi(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(Oe, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${qt(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Xn(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function so(i, e) {
  const t = i.cozy ? pt(i.cozy) : i.scene ? Rt(i.scene) : i.url;
  if (!t) return m;
  const n = i.x ?? 50, o = i.y ?? 50;
  return Ye(t, p`<div class="scene" aria-hidden="true" style=${Y({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${Y({
    left: `${n}%`,
    top: `${o}%`,
    transformOrigin: `${n}% ${o}%`,
    transform: `translate(${-n}%,${-o}%) scale(${(i.zoom ?? 100) / 100})`,
    opacity: String((i.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(s) => {
    const a = s.currentTarget, c = a.parentElement;
    a.naturalHeight && c && (c.style.setProperty("--ratio", String(a.naturalWidth / a.naturalHeight)), c.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((s, a) => {
    const c = e[a], u = s.mask ?? s.layer, r = u ? `url("${u}")` : void 0;
    return p`<div class="emitter" data-kind=${s.layer ? "layer" : s.mask ? "mask" : "halo"}
          style=${Y({
      left: `${s.x}%`,
      top: `${s.y}%`,
      width: `${s.extent}%`,
      height: `${s.extent}%`,
      transform: u ? `translate(-${s.anchor_x ?? 50}%,-${s.anchor_y ?? 50}%)` : void 0,
      color: c.color,
      opacity: String(c.power),
      maskImage: s.mask ? r : void 0,
      backgroundImage: s.layer ? r : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const ao = be`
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
`, ro = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, lo = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function U(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function se(i) {
  return U(i) && i?.mode !== "console";
}
function Gi(i, e) {
  if (!H(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(ro, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(lo, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Ce = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Zi = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Ji = {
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
}, ue = {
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
function co(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, o, s, a] of [
    [e, Zi, re, "Éclairages"],
    [t, Ji, ue, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!H(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(o)].some(
        (c) => n[c] !== void 0 && typeof n[c] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (n.readings !== void 0) {
        if (!H(n.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [c, u] of Object.entries(n.readings)) {
          if (!Object.hasOwn(s, c)) throw new Error(`Information inconnue : ${c}.`);
          Gi(u, c);
        }
      }
    }
  if (H(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !He("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !He("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (H(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !He("climate", t.entity) || t.modes !== void 0 && (!H(t.modes) || Object.entries(t.modes).some(
    ([n, o]) => !Object.hasOwn(Ce, n) || typeof o != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const Xe = "noctis-room-card", wi = `custom:${Xe}`, Pt = "noctis-room-card-editor", ne = [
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
], Ki = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Yi = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, Xi = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, Qi = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, Qe = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, uo = {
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
function Xt(i) {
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
}, ho = ne.filter((i) => "coverClasses" in i);
function en(i) {
  return ho.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function Nt(i) {
  return i === "doors" || i === "windows";
}
const _i = Object.keys(Ie);
function Ht(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [..._i.slice(0, -2), "lighting", "climate"] : _i;
  return [...t, ...n.filter((o) => !t.includes(o))];
}
function xe(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Re(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const jt = "auto", po = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function tt(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function tn(i) {
  if (!H(i) || i.type !== wi)
    throw new Error(`Type de carte attendu : ${wi}.`);
  if (xn(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const o of ["name", "area", "area_icon", "ambient_device"])
    if (i[o] != null && typeof i[o] != "string")
      throw new Error(`Le champ ${o} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(Ki, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const o of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...ne.map(({ field: s }) => s)])
    if (i[o] !== void 0 && typeof i[o] != "boolean")
      throw new Error(`Le champ ${o} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!H(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const o of ne) {
      const s = i.metrics[o.key];
      if (s === void 0) continue;
      if (!H(s)) throw new Error(`Réglages invalides : ${o.label}.`);
      if (Gi(s, o.label), s.opening_icon !== void 0 && (o.key !== "doors" && o.key !== "windows" || typeof s.opening_icon != "string" || !Object.hasOwn(Qe, s.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${o.label}.`);
      if (s.opening_visibility !== void 0 && (!("coverClasses" in o) || typeof s.opening_visibility != "string" || !Object.hasOwn(uo, s.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${o.label}.`);
      if (s.active_only !== void 0 && (o.key !== "presence" || typeof s.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (s.show_trend !== void 0 && (o.key !== "temperature" || typeof s.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${o.label}.`);
      if (nn(o) && s.precision !== void 0 && (typeof s.precision != "number" || !Number.isInteger(s.precision) || s.precision < 0 || s.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = s.entities;
      if (a !== void 0 && (!Array.isArray(a) || o.domain === "sensor" && a.length > 1 || a.some((c) => typeof c != "string" || !po.test(c) || !tt(o, c))))
        throw new Error(`Sélection d’entités invalide : ${o.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!H(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const o = /* @__PURE__ */ new Set();
      for (const s of e.items) {
        if (!H(s) || !Xt(s.entity) || o.has(s.entity) || s.type !== void 0 && (typeof s.type != "string" || s.type !== "auto" && s.type !== "custom" && !Object.hasOwn(qe, s.type)) || s.visibility !== void 0 && s.visibility !== "always" && s.visibility !== "open" || s.legacy_group !== void 0 && s.legacy_group !== "doors" && s.legacy_group !== "windows" || [s.icon, s.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        o.add(s.entity);
      }
    }
  }
  if (co(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((o) => typeof o != "string" || !Object.hasOwn(Ie, o)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(Yi, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(Xi, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(Qi, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (oo(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i };
  t.history?.style === "wave" && (t.history = { ...t.history, style: "fine" });
  const n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function nn(i) {
  return i.key === "temperature";
}
function mo(i) {
  return ne.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return dt(i, e) && U(t) && t?.opening_visibility !== "hidden";
  });
}
function xi(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function dt(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const ki = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let o = e; o <= t; o++) n.set(i[o], o);
  return n;
}, fe = wt(class extends _t {
  constructor(i) {
    if (super(i), i.type !== pe.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const o = [], s = [];
    let a = 0;
    for (const c of i) o[a] = n ? n(c, a) : a, s[a] = t(c, a), a++;
    return { values: s, keys: o };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const o = Kn(i), { values: s, keys: a } = this.dt(e, t, n);
    if (!Array.isArray(o)) return this.ut = a, s;
    const c = this.ut ??= [], u = [];
    let r, l, d = 0, h = o.length - 1, g = 0, y = s.length - 1;
    for (; d <= h && g <= y; ) if (o[d] === null) d++;
    else if (o[h] === null) h--;
    else if (c[d] === a[g]) u[g] = _e(o[d], s[g]), d++, g++;
    else if (c[h] === a[y]) u[y] = _e(o[h], s[y]), h--, y--;
    else if (c[d] === a[y]) u[y] = _e(o[d], s[y]), We(i, u[y + 1], o[d]), d++, y--;
    else if (c[h] === a[g]) u[g] = _e(o[h], s[g]), We(i, o[d], o[h]), h--, g++;
    else if (r === void 0 && (r = ki(a, g, y), l = ki(c, d, h)), r.has(c[d])) if (r.has(c[h])) {
      const f = l.get(a[g]), $ = f !== void 0 ? o[f] : null;
      if ($ === null) {
        const k = We(i, o[d]);
        _e(k, s[g]), u[g] = k;
      } else u[g] = _e($, s[g]), We(i, o[d], $), o[f] = null;
      g++;
    } else Ct(o[h]), h--;
    else Ct(o[d]), d++;
    for (; g <= y; ) {
      const f = We(i, u[y + 1]);
      _e(f, s[g]), u[g++] = f;
    }
    for (; d <= h; ) {
      const f = o[d++];
      f !== null && Ct(f);
    }
    return this.ut = a, Yt(i, u), X;
  }
});
function go(i, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const fo = be`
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
`, on = be`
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
function bo(i) {
  return i >= 225 && i < 410;
}
function Qt(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const sn = 54;
function vo(i, e, t, n = 56, o = 8) {
  const s = (u) => Math.max(2, Math.round((u + o) / (n + o))) * (n + o) - o, a = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: s(a ? (i - Qt(i)) / e : i / e + (t === "overlay" ? 0 : sn)), side: a };
}
function Ai(i, e, t, n) {
  const { width: o, height: s } = i, a = o >= 148 && s >= 100 && (e === "side" || e === "auto" && s > o * 1.35), c = n && (e === "overlay" || !a && s < 114), u = a ? Qt(o) : o, r = Math.max(0, Math.min(5, Math.floor((Math.min(u, s) - 44) / 2))), l = Math.max(0, u - 2 * r), d = 47, h = !a && !n, g = a ? Math.floor((s - 2 * r + 3) / d) : Math.max(1, Math.min(2, Math.floor((s * (n ? 0.4 : 1) - (h ? 0 : 2 * r) + 3) / d))), y = t.reduce((x, z) => x + (z.preferred ?? z.width) + 3, -3), f = !a && !n && g > 1 && bo(o) && t.length > 1 && y > l, $ = /* @__PURE__ */ new Map(), k = () => {
    const x = [[]];
    let z = l;
    for (const { key: C } of t) {
      const q = $.get(C);
      if (q === void 0) continue;
      const j = x.at(-1);
      (z < q || a && j.length || f && j[0] === "title") && (x.push([]), z = l), x.at(-1).push(C), z -= q + 3;
    }
    return x;
  }, A = [...t].sort((x, z) => x.priority - z.priority);
  for (const { key: x, minimum: z } of A)
    x !== "more" && z > l || ($.set(x, Math.min(z, l)), k().length > g && $.delete(x));
  const b = k().length;
  for (const { key: x, width: z, alternatives: C } of A) {
    const q = $.get(x);
    if (q !== void 0) {
      for (const j of C ?? [z])
        if (!(j > l)) {
          if ($.set(x, j), k().length <= b) break;
          $.set(x, q);
        }
    }
  }
  const S = A.find((x) => x.fallback);
  !$.size && S && l > 0 && $.set(S.key, l);
  const v = $.size ? k() : [], w = v.length * d - 3, M = h ? Math.max(0, Math.min(r, Math.floor((s - w) / 2))) : r, E = v.length ? a ? u : Math.min(s, w + M * 2) : 0;
  return { rows: v, widths: $, side: a, overlay: c, padding: r, blockPadding: M, size: E };
}
const yo = be`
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
function $o({ width: i, height: e }, t, n, o, s) {
  const { padding: a, gap: c, titleHeight: u, areaHeight: r, metricHeight: l } = Z, d = i - 2 * a, h = e - 2 * a, g = Math.max(0, Math.floor((h + c) / (l + c))), y = n === "vertical" || n === "manual", f = (k) => {
    const A = (d - (k - 1) * c) / k, b = t.flatMap(({ widths: C }, q) => {
      const j = C.findIndex((P) => P <= A);
      return j < 0 ? [] : [{ index: q, variant: j }];
    }).slice(0, k * g), S = Math.min(k, Math.max(1, b.length)), v = Math.ceil(b.length / S);
    let w = h - v * l - Math.max(0, v - 1) * c;
    const M = u + (b.length ? c : 0), E = o && d >= 28 && w >= M;
    E && (w -= M);
    const x = r + (E || b.length ? c : 0), z = s && d >= 28 && w >= x;
    return {
      columns: S,
      visible: b,
      showTitle: E,
      showArea: z,
      degradation: b.reduce((C, { variant: q }) => C + q, 0)
    };
  };
  let $ = f(1);
  for (let k = 2; k <= t.length; k++) {
    const A = f(k), b = A.visible.length - $.visible.length, S = Number(A.showTitle) - Number($.showTitle), v = (A.columns - $.columns) * (y ? -1 : 1), w = $.degradation - A.degradation;
    (b || S || (n === "auto" ? w || v : v || w) || Number(A.showArea) - Number($.showArea)) > 0 && ($ = A);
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
function ft(i, e, t, n = !1) {
  const o = t?.content ?? "text", s = t?.mode === "console" ? "full" : t?.mode ?? "auto", a = { icon: e.icon, statusIcon: e.statusIcon };
  if (!U(t)) return [];
  if (s === "symbol") return [{ kind: "icon", ...a }];
  if (s === "value")
    return zt(e, n);
  if (s === "icon" || o === "icon") {
    if (i.domain === "sensor") {
      const d = zt(e, n);
      return [...d.map((h) => ({ ...h, ...a })), ...d];
    }
    return [{ kind: "icon", ...a }];
  }
  const c = [], u = { kind: "full", label: i.label, value: e.value }, r = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  o === "both" && s !== "compact" && c.push({ ...u, ...a }), s === "full" && c.push(u), o === "both" && c.push({ ...r, ...a }), s === "auto" && c.push(u), c.push(r);
  const l = zt(e, n);
  return o === "both" && i.domain === "sensor" && c.push(...l.map((d) => ({ ...d, ...a }))), c.push(...l), o === "both" && i.domain !== "sensor" && c.push({ kind: "icon", ...a }), c;
}
function zt(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
function ae(i) {
  if (!H(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Si = /* @__PURE__ */ new WeakMap();
function it(i, e) {
  const t = i?.entities;
  if (!t || !e || !I(i.areas, e)) return [];
  let n = Si.get(t);
  if (!n || n.devices !== i.devices) {
    const o = /* @__PURE__ */ new Map();
    for (const s of Object.keys(t).sort()) {
      const a = t[s];
      if (!a || a.hidden || a.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(s)) continue;
      const c = a.area_id || I(i.devices, a.device_id)?.area_id;
      if (!c) continue;
      const u = o.get(c);
      u ? u.push(s) : o.set(c, [s]);
    }
    n = { devices: i.devices, ids: o }, Si.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function Lt(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of it(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const o = I(i?.states, n), s = o?.attributes.device_class;
    typeof s == "string" && s ? t.set(n, s) : ae(o) === void 0 && t.set(n, void 0);
  }
  return t;
}
function wo(i, e, t) {
  return tt(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((o) => o === t) : !1;
}
function an(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && tt(i, t));
}
function xt(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!wo(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const o = n.unit_of_measurement;
    return !o || (i.key === "humidity" ? o === "%" : ["°C", "°F", "K"].includes(String(o)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((o) => o === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function bt(i, e, t) {
  const n = it(i, e).filter((s) => s.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const o = I(i?.states, n[0]);
  return o && xt(t, n[0], o) ? n : [];
}
function Ut(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && tt(i, t) ? t : void 0;
}
function Et(i, e, t) {
  const n = new Set(it(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([o, s]) => {
    if (!s || !(typeof e != "string" ? tt(e, o) : e === "opening" ? Xt(o) : e === "zone" ? /^(light|binary_sensor)\./.test(o) : o.startsWith(`${e}.`))) return [];
    const a = s.attributes.friendly_name;
    return [{
      id: o,
      label: typeof a == "string" && a !== o ? `${a} (${o})` : o,
      local: n.has(o),
      matching: e === "opening" ? rn(i, o, s) : xt(e, o, s)
    }];
  }).sort((o, s) => Number(s.local) - Number(o.local) || o.label.localeCompare(s.label));
}
const Ci = /* @__PURE__ */ new WeakMap();
function rn(i, e, t) {
  const n = i?.connection ?? i?.entities, o = n && (Ci.get(n) ?? /* @__PURE__ */ new Set());
  return t && xt("opening", e, t) ? (o && n && (o.add(e), Ci.set(n, o)), !0) : typeof t?.attributes.device_class == "string" || ae(t) !== void 0 ? (o?.delete(e), !1) : o?.has(e) ?? !1;
}
function ln(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (en(e).length) return [];
  const t = cn(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function cn(i, e) {
  return it(i, e).filter((t) => Xt(t) && rn(i, t, I(i?.states, t)));
}
function dn(i, e, t, n) {
  const o = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${o} ${n}` : o;
}
function _o(i, e, t) {
  const n = ae(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const o = e.attributes.unit_of_measurement;
  return t !== void 0 ? dn(i, Number(n), t, o) : i?.formatEntityState?.(e) || (typeof o == "string" && o ? `${n} ${o}` : n);
}
function un(i, e) {
  const t = ae(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function xo(i, e) {
  const t = I(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, o = n ? un(e.entity, t) : void 0, s = n ? o === !0 ? "open" : o === !1 ? "closed" : "unknown" : "unavailable", a = t?.attributes.device_class, c = a === "window" ? qe.window : a === "garage" || a === "garage_door" ? qe.garage : qe.door, u = e.type && e.type !== "auto" && e.type !== "custom" ? qe[e.type] : c, r = s === "unknown" ? "mdi:help-circle-outline" : s === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? u[s] : s === "open" && e.open_icon?.trim() || e.icon?.trim() || c[s], l = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, d = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[s];
  return { status: s, icon: r, label: l, description: d };
}
function hn(i, e, t, n, o, s) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, c = i?.connected !== !1, u = t?.entities ?? Array.from(o).filter(([b, S]) => {
    if (S === void 0) return !1;
    const v = I(i?.states, b);
    return v && xt(e, b, v);
  }).map(([b]) => b), r = Ut(e, n), l = t?.entities ?? (r ? [r] : u.length === 1 ? u : []), d = l.map((b) => I(i?.states, b)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [b, S] of d.entries()) {
      const v = _o(i, S, nn(e) ? t?.precision ?? 1 : void 0);
      if (v !== void 0)
        return s?.push(l[b]), c ? { value: v, compactValue: v, icon: h || e.icon, unavailable: !1 } : a;
    }
    return l.length && s?.push(l[0]), a;
  }
  const g = l.map((b, S) => un(b, d[S]));
  s?.push(...l);
  const y = g.includes(!0), f = "coverClasses" in e, $ = t?.opening_icon ? Qe[t.opening_icon] : void 0, k = !t?.entities && !r && an(e, o);
  if (!c || !y && (k || !g.length || g.includes(void 0))) {
    const b = f && !k && c && d.length > 0 && d.every((w) => w && w.state !== "unavailable"), S = f ? {
      ...a,
      opening: b ? "unknown" : "unavailable",
      ...b ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, v = $?.closed ?? h;
    return v ? { ...S, icon: v, statusIcon: S.icon } : S;
  }
  const A = y ? $?.open ?? e.icon : $?.closed ?? e.inactiveIcon;
  return {
    value: y ? e.active : e.inactive,
    compactValue: y ? e.compactActive : e.compactInactive,
    icon: $ ? A : h || A,
    statusIcon: !$ && h ? A : void 0,
    unavailable: !1,
    active: y,
    opening: f ? y ? "open" : "closed" : void 0
  };
}
const W = wt(class extends _t {
  constructor(i) {
    if (super(i), i.type !== pe.PROPERTY && i.type !== pe.ATTRIBUTE && i.type !== pe.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Zn(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === X || e === m) return e;
    const t = i.element, n = i.name;
    if (i.type === pe.PROPERTY) {
      if (e === t[n]) return X;
    } else if (i.type === pe.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return X;
    } else if (i.type === pe.ATTRIBUTE && t.getAttribute(n) === e + "") return X;
    return Yt(i), e;
  }
});
function Ae(i, e, t, n, o = n, s) {
  if (!U(t)) return;
  const a = t?.icon?.trim(), c = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, u = {
    value: n,
    compactValue: o,
    icon: a || s || e.icon,
    statusIcon: a ? s : void 0,
    unavailable: n === "Indisponible"
  };
  u.unavailable && (u.icon = "mdi:help-circle-outline");
  const r = { ...t, content: t?.content ?? (a || e === ue.mode ? "both" : "text") }, [l] = ft(c, u, r), [d] = !t?.mode || t.mode === "auto" ? ft(c, u, { ...r, mode: "compact" }) : [l], h = e === ue.mode ? "mode" : e === ue.target_temperature ? "setpoint" : e === ue.current_temperature ? "equipment-temperature" : e === re.power ? "power" : e === re.brightness ? "brightness" : e === re.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: se(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${c.label} : ${n}`,
    normal: l,
    narrow: d,
    powerIcon: e === re.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? s : void 0
  });
}
const ko = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], ei = ["hs", "xy", "rgb", "rgbw", "rgbww"], at = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Ao = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function pn(i) {
  return I(Ao, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function J(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function mn(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function gn(i, e, t, n, o, s) {
  const a = J(n), c = J(o);
  if (a === void 0 || c === void 0 || c < a) return;
  const u = J(t);
  return { type: "number", key: i, label: e, value: u !== void 0 && u >= a && u <= c ? u : void 0, min: a, max: c, step: s };
}
function Dt(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function Mi(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function So(i, e) {
  const t = String(i.attributes.color_mode), n = Dt(e), o = Dt(i.attributes.rgb_color);
  if (i.state !== "on" || !ei.includes(t) || !n || !o) return !1;
  const s = t === "hs" || t === "xy", a = (r) => s ? Math.max(...r) / 255 : 1, c = a(o), u = a(n);
  return c > 0 && u > 0 && o.every(
    (r, l) => Math.abs(r / c - n[l] / u) <= 2
  );
}
function Co(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Ce, i) ? Ce[i] : i;
}
function ti(i, e, t) {
  const n = t.global_entity, o = bt(i, e, "light").filter((a) => a !== n), s = [...new Set(t.entities ?? (o.length === 1 ? o : []))].filter((a) => a !== n && He("light", a)).map((a) => ({ id: a, global: !1 }));
  return He("light", n) && s.unshift({ id: n, global: !0 }), s;
}
function fn(i) {
  const e = mn(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => ko.includes(t)),
      show_color: e.some((t) => ei.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function bn(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? mn(i.attributes.hvac_modes) : void 0, t = J(i?.attributes.supported_features), n = (o) => t === void 0 ? void 0 : !!(t & o);
  return {
    modes: e,
    single: n(at.targetTemperature),
    range: n(at.targetRange),
    on: n(at.turnOn),
    off: n(at.turnOff)
  };
}
function Mo(i, e, t) {
  const n = e.attributes, o = fn(e), s = e.state === "on", a = s ? "Allumé" : "Éteint", c = i.readings?.power;
  if (U(c) && (t.power = s ? "on" : "off"), t.compactIcon = c?.icon && se(c) ? c.icon : s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", s && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), Ae(
    t,
    re.power,
    c,
    a,
    a,
    s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const u = U(c) ? [s ? "off" : "on"] : ["on", "off"];
    for (const r of u)
      t.commands.push({
        key: r,
        label: r === "on" ? "Allumer" : "Éteindre",
        service: `turn_${r}`,
        confirmed: (l) => l.state === r
      });
  }
  if (o?.show_brightness) {
    const u = J(n.brightness), r = u === void 0 ? void 0 : Math.max(1, Math.round(u * 100 / 255));
    e.state === "on" && r !== void 0 && (se(i.readings?.brightness) && (t.compactValue = `${r}%`), Ae(t, re.brightness, i.readings?.brightness, `${r} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: U(i.readings?.brightness) ? r : void 0
      }],
      confirmed: (l, d) => l.state === "on" && typeof d.brightness_pct == "number" && Math.abs((J(l.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (o?.show_color) {
    const u = ei.includes(String(n.color_mode)) ? Dt(n.rgb_color) : void 0;
    e.state === "on" && u && Ae(t, re.color, i.readings?.color, Mi(u)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: u && U(i.readings?.color) ? Mi(u) : void 0
      }],
      confirmed: (r, l) => So(r, l.rgb_color)
    });
  }
  if (o?.show_color_temperature) {
    const u = n.color_mode === "color_temp" ? J(n.color_temp_kelvin) : void 0, r = gn(
      "color_temp_kelvin",
      "Température de couleur (K)",
      U(i.readings?.color_temperature) ? u : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && u !== void 0 && Ae(t, re.color_temperature, i.readings?.color_temperature, `${u} K`), i.show_color_temperature !== !1 && r && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [r],
      confirmed: (l, d) => l.state === "on" && l.attributes.color_mode === "color_temp" && l.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function zo(i, e, t, n, o) {
  const s = n.attributes, a = Ne(e), c = bn(n), u = c.modes ?? [], r = c.range && (!c.single || n.state === "heat_cool" || J(s.temperature) === void 0 && J(s.target_temp_low) !== void 0 && J(s.target_temp_high) !== void 0), l = c.single && n.state !== "heat_cool" && !r, d = typeof s.temperature_unit == "string" ? s.temperature_unit : i?.config?.unit_system?.temperature, h = (f) => {
    const $ = J(s[f]);
    return $ === void 0 ? "Indisponible" : dn(i, $, t, d);
  }, g = e.show_mode !== !1 && U(e.readings?.mode), y = e.show_target_temperature !== !1 && U(e.readings?.target_temperature);
  if (g || e.display || a.explicit) {
    const f = Co(n.state), [$, k] = pn(n.state), A = n.state !== "off" ? $ : u.includes("heat_cool") || u.includes("cool") && u.includes("heat") ? "mdi:sun-snowflake" : u.includes("cool") ? "mdi:snowflake" : u.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    o.bandMode = { key: n.state, label: f, color: k }, o.compactIcon = e.readings?.mode?.icon || A, g && (o.mode = o.bandMode, Ae(o, ue.mode, e.readings?.mode, f, f, A));
  }
  if (e.show_current_temperature !== !1 && Ae(o, ue.current_temperature, e.readings?.current_temperature, h("current_temperature")), (y || a.band_targets) && (r || l)) {
    const f = a.explicit || e.display ? a.band_targets : se(e.readings?.target_temperature);
    f && n.state !== "off" && !r && J(s.temperature) !== void 0 && (o.compactValue = h("temperature").replace(/\s/g, "")), f && n.state !== "off" && r && J(s.target_temp_low) !== void 0 && J(s.target_temp_high) !== void 0 && (o.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), y && Ae(o, ue.target_temperature, e.readings?.target_temperature, r ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!g || n.state === "off") && c.on && o.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (f) => f.state !== "off"
  }), e.show_turn_off !== !1 && (c.off || u.includes("off"))) {
    const f = c.off;
    o.commands.push({
      key: "off",
      label: "Arrêt",
      service: f ? "turn_off" : "set_hvac_mode",
      data: f ? void 0 : { hvac_mode: "off" },
      pressed: g ? n.state === "off" : void 0,
      confirmed: ($) => $.state === "off"
    });
  }
  for (const [f, $] of Object.entries(Ce))
    !u.includes(f) || e.modes?.[f] === !1 || o.commands.push({
      key: `mode_${f}`,
      label: $,
      service: "set_hvac_mode",
      data: { hvac_mode: f },
      pressed: g ? n.state === f : void 0,
      confirmed: (k) => k.state === f
    });
  if (e.show_setpoint !== !1 && (r || l)) {
    const f = J(s.target_temp_step), k = (r ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: A, label: b }) => gn(
      A,
      d ? `${b} (${d})` : b,
      y ? s[A] : void 0,
      s.min_temp,
      s.max_temp,
      f !== void 0 && f > 0 ? f : "any"
    ));
    k.every((A) => A !== void 0) && o.commands.push({
      key: r ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: k.map((A) => ({ ...A, unit: d })),
      mode: n.state,
      confirmed: (A, b) => A.state === n.state && k.every(({ key: S }) => Math.abs((J(A.attributes[S]) ?? 1 / 0) - Number(b[S])) < 1e-6)
    });
  }
}
function Ft(i, e, t = !1) {
  const n = [], o = (r, l, d = !1) => {
    const h = I(i?.states, l), g = i?.connected !== !1 && ae(h) !== void 0 && (r !== "light" || h?.state === "on" || h?.state === "off"), y = h?.attributes.friendly_name, f = typeof y == "string" && y.trim() ? y : l, $ = {
      id: l,
      domain: r,
      label: d ? `Éclairage global : ${f}` : f,
      available: g,
      readings: [],
      commands: []
    };
    g && h && (r === "light" && s && Mo(s, h, $), r === "climate" && a && zo(i, a, e.metrics?.temperature?.precision ?? 1, h, $), (r === "light" ? s : a)?.enabled === !1 && ($.commands = [])), (!g || $.readings.length || $.commands.length || t && (d || r === "climate")) && n.push($);
  }, { lighting: s, climate: a } = e;
  if (s && (s.enabled !== !1 || s.information) && Object.keys(re).some((r) => s[`show_${r}`] !== !1 || U(s.readings?.[r])))
    for (const { id: r, global: l } of ti(i, e.area, s)) o("light", r, l);
  const c = a?.auto_entity ? bt(i, e.area, "climate") : [], u = a?.entity ?? (c.length === 1 ? c[0] : void 0);
  if (a && (a.enabled !== !1 || a.information) && He("climate", u)) {
    const r = [
      a.show_mode !== !1 && U(a.readings?.mode),
      a.show_current_temperature !== !1 && U(a.readings?.current_temperature),
      a.show_target_temperature !== !1 && U(a.readings?.target_temperature),
      a.show_setpoint,
      a.show_turn_on,
      a.show_turn_off
    ];
    (Ne(a).explicit || r.some((l) => l !== !1) || Object.keys(Ce).some((l) => a.modes?.[l] !== !1)) && o("climate", u);
  }
  return n;
}
function vn(i, e, t) {
  const n = { ...i.data };
  for (const o of i.fields ?? []) {
    const s = e.get(o.key);
    if (!s?.trim()) return;
    if (o.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(s) || s === "#000000") return;
      n[o.key] = [1, 3, 5].map((a) => Number.parseInt(s.slice(a, a + 2), 16));
    } else {
      const a = Number(s), c = o.step === "any" ? 0 : (a - o.min) / o.step, u = o.key === t && a === o.value;
      if (!Number.isFinite(a) || a < o.min || a > o.max || !u && Math.abs(c - Math.round(c)) > 1e-6) return;
      n[o.key] = a;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function zi(i, e) {
  if (i.key !== "temperature" && i.key !== "range" || i.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const o of i.fields ?? []) {
    if (o.type !== "number" || o.value === void 0) return;
    let s = o.value;
    if (o.key === e.field) {
      if (s !== e.displayed) return;
      if (o.step === "any") s += e.direction * 0.5;
      else {
        const a = (s - o.min) / o.step, c = Math.round(a), u = Math.abs(a - c) <= 1e-6 ? c + e.direction : e.direction === 1 ? Math.ceil(a) : Math.floor(a);
        s = o.min + u * o.step;
      }
      s = Number(s.toFixed(8));
    } else n = o.key;
    t.set(o.key, String(s));
  }
  if (t.has(e.field)) return vn(i, t, n);
}
const Eo = 12e3, To = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function Tt(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && I(
    I(i.services, e),
    t
  ));
}
class Oo {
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
      const o = I(e.states, t);
      !o || ae(o) === void 0 || (n.command.mode !== void 0 && o.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(o, n.data) && this.finish(t, n, "État confirmé."));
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
  async activate(e, t, n, o, s, a, c) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || a || !o || this.pending.has(t)) return;
    const u = s(), r = Ft(u, o).find(($) => $.id === t), l = r?.commands.find(($) => $.key === n);
    if (!r || !l || l.pressed || !u?.callService || !Tt(u, r.domain, l.service)) return;
    const d = e.currentTarget.closest(".command");
    if (l.mode !== void 0 && !c && d?.getAttribute("data-mode") !== l.mode) return;
    const h = d?.querySelectorAll("input") ?? [], g = c ? zi(l, c) : vn(l, new Map(Array.from(h, ({ name: $, value: k }) => [$, k])));
    if (!g) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const y = I(u.states, t);
    if (y && l.confirmed(y, g)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const f = {
      command: l,
      data: g,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, f, "État non confirmé dans le délai prévu."), Eo)
    };
    this.pending.set(t, f), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await u.callService(r.domain, l.service, g, { entity_id: t }, !1), this.pending.get(t) !== f) return;
      f.acknowledged = !0, f.uncertain ? this.finish(t, f, f.uncertain) : this.updateStates(s());
    } catch ($) {
      const k = H($) && ["unauthorized", "forbidden", "permission_denied"].includes(String($.code));
      this.finish(t, f, k ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
  command(e, t, n, o, s) {
    const { id: a, label: c } = e, u = this.pending.has(a), r = (h) => o(h, a, t.key), l = `${t.label} — ${c}`;
    if (!t.fields) {
      const h = e.domain === "climate" && t.key !== "on" ? pn(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${h ? `--mode-accent:${h[1]}` : m}
        aria-pressed=${t.pressed === void 0 ? m : String(t.pressed)}
        aria-disabled=${u || t.pressed ? "true" : m}
        ?disabled=${n} @click=${r}>
        <ha-icon aria-hidden="true" .icon=${h?.[0] ?? `mdi:${To[t.key] ?? "tune"}`}></ha-icon>
        ${s ? t.label : m}
      </button>`;
    }
    const d = t.fields[0];
    if (d.type === "color") return p`<div class="command swatches">
      ${s ? p`<strong>Couleur</strong>` : m}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${d.key} .value=${W(d.value ?? "#000000")}
          ?disabled=${n || u} @change=${r}>
      </label>
      ${s ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, g]) => p`<button type="button" aria-label=${g} title=${g}
          style=${`background:${h}`} ?disabled=${n || u} @click=${(y) => {
      const f = y.currentTarget.closest(".command").querySelector("input");
      f.value = h, r(y);
    }}></button>`) : m}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${a}:${t.key}:${s}`, g = this.gestures.has(h), y = () => {
        const k = this.gestures.get(h);
        this.gestures.delete(h), k === !1 && this.host.requestUpdate(), k === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, f = t.key === "brightness" ? " %" : " K", $ = d.value === void 0 ? "À régler" : `${d.value}${f}`;
      return p`<label class="command slider">
        ${s ? p`<strong>${d.label}</strong><span class="slider-value"
          .textContent=${g ? X : W($)}></span>` : m}
        <input type="range" aria-label=${d.label} name=${d.key}
          min=${d.value === void 0 ? d.min - 1 : d.min} max=${d.max} step=${d.step}
          .value=${g ? X : W(String(d.value ?? d.min - 1))}
          aria-valuetext=${g ? X : d.value === void 0 ? W("À régler") : m}
          @pointerdown=${(k) => {
        k.isTrusted && k.isPrimary && k.button === 0 && this.gestures.set(h, !1);
      }}
          @pointerup=${y} @lostpointercapture=${y}
          @pointercancel=${() => {
        y(), this.host.requestUpdate();
      }}
          @blur=${y}
          @input=${(k) => {
        this.gestures.has(h) && this.gestures.set(h, !0);
        const A = k.currentTarget;
        A.valueAsNumber < d.min && (A.valueAsNumber = d.min), A.removeAttribute("aria-valuetext");
        const b = A.closest("label")?.querySelector(".slider-value");
        b && (b.textContent = `${A.value}${f}`);
      }}
          @keydown=${(k) => {
        k.repeat && k.preventDefault();
      }}
          ?disabled=${n || u} @change=${(k) => {
        y(), r(k);
      }}>
      </label>`;
    }
    return t.fields.every((h) => h.type === "number" && h.value !== void 0) ? p`<div class="setpoints">${fe(t.fields, (h) => `${t.mode}:${h.key}`, (h) => {
      if (h.type !== "number" || h.value === void 0) return m;
      const g = h.value, y = h.key === "target_temp_low" ? "heat" : h.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", f = ($) => {
        const k = { field: h.key, mode: t.mode, displayed: g, direction: $ }, A = `${$ > 0 ? "Augmenter" : "Diminuer"} la ${h.label.toLowerCase()} — ${c}`, b = u || !zi(t, k);
        return p`<button type="button" aria-label=${A} title=${A} aria-disabled=${String(n || b)}
            @click=${(S) => {
          !n && !b && o(S, a, t.key, k);
        }}>
            ${$ > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${y}>
          ${s ? p`<strong>${h.label}</strong>` : m}
          <div class="stepper">${f(-1)}<b title=${h.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(g)}${s && h.unit ? ` ${h.unit}` : "°"}
          </b>${f(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? m}>
      ${t.fields.map((h) => h.type === "number" ? p`
        <label>${s ? h.label : m}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${n || u}
            @keydown=${(g) => {
      g.key === "Enter" && r(g);
    }}>
        </label>` : m)}
      <button type="button" title=${l} aria-label=${l}
        ?disabled=${n || u} @click=${r}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, o, s, a, c, u, r, l = !0) {
    const d = Math.max(1, Math.floor((o + 4) / 328)), h = Math.max(1, Math.floor((s + 1) / 42)), g = d * h, y = e.slice(0, g);
    g > 1 && e.length > g && e.at(-1)?.domain === "climate" && (y[g - 1] = e[e.length - 1]);
    const f = (o + 4) / Math.max(1, Math.min(d, y.length)) - 4, $ = e.find(({ id: v }) => v === this.selected) ?? e[0], k = this.selected === "room" ? void 0 : $, A = (v, w) => {
      const { id: M, label: E, commands: x } = v, z = t ? "" : this.messages.get(M), C = E.startsWith("Éclairage global : ") ? "Éclairage" : E === a ? v.domain === "light" ? "Lumière" : "Climat" : E;
      let q = f - 130;
      const j = w ? x : [...x].sort((P, D) => +(D.key === "temperature") - +(P.key === "temperature")).filter(({ key: P }) => {
        if (P === "range" || P === "color_temperature") return !1;
        const D = P === "brightness" ? 90 : P === "temperature" ? 128 : 36;
        return q < D ? !1 : (q -= D, !0);
      });
      return p`<section class="equipment-item" aria-label=${E}
        style=${v.mode ? `--hvac:${v.mode.color}` : m}>
        ${w ? m : p`<div class="caption">
          ${l ? p`<strong title=${E}>${C}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${E}`} ?disabled=${t}
              @click=${(P) => this.details(M, P.currentTarget)}>${C}</button>`}
          ${v.available ? v.readings.filter((P) => P.inline).slice(0, 1).map(({ narrow: P, description: D, powerIcon: ee }) => p`
               <span ?data-power=${!!ee} ?data-hvac-reading=${!!v.mode}
                 title=${D} aria-label=${D}>${ee ? p`
                <ha-icon aria-hidden="true" .icon=${ee} ?data-lit=${ee === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${D}</span>` : de(P)}</span>`) : "Indisponible"}
        </div>`}
        ${w ? this.sheet(v, j, n, t, c, r) : fe(j, ({ key: P, mode: D }) => `${P}:${D}`, (P) => this.command(
        v,
        P,
        t || !Tt(n, v.domain, P.service),
        c,
        !1
      ))}
        <span role="status" class=${w ? "" : "sr-only"}>${z ?? ""}</span>
        ${w || !l || !v.available && e.length <= g ? m : b(v)}
      </section>`;
    }, b = (v) => p`
      <button type="button" class=${l ? "more" : "caption-link"} aria-label=${`Détails — ${v.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(v.id) ?? "Détails"}
         @click=${(w) => this.details(v.id, w.currentTarget)}>${l ? e.length > g && v === y.at(-1) && f >= 134 ? p`<b>+${e.length - g}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, S = f < 134 || s < 38;
    return p`
      ${u ? m : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${S ? 1 : Math.min(d, y.length)}`}>
        ${S ? b($) : fe(y, ({ id: v }) => v, (v) => A(v, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${n?.themes?.darkMode === !1} @close=${(v) => {
      if (v.currentTarget.open) return;
      this.selected = void 0;
      const w = this.trigger;
      this.trigger = void 0;
      const M = this.host.shadowRoot, E = this.host.ownerDocument.activeElement;
      if (w && M && (!w.isConnected || !M.activeElement && (E === this.host || E === this.host.ownerDocument.body))) {
        const x = w.dataset.bandFocus, z = x?.endsWith(":brightness") ? x.slice(0, -11) : x;
        (w.isConnected && !w.matches(":disabled") ? w : (z ? M.querySelector(`[data-band-focus="${CSS.escape(z)}"]:enabled`) : null) ?? M.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${k?.domain === "climate" ? "Chauffage et climatisation" : k?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(v) => v.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !k ? p`<select aria-label="Équipement" .value=${W(k?.id ?? "room")} @change=${(v) => {
      this.selected = v.target.value, this.host.requestUpdate();
    }}>
              ${u ? p`<option value="room">Informations de la pièce</option>` : m}
              ${e.map(({ id: v, label: w }) => p`<option value=${v} ?selected=${k?.id === v}>${w}</option>`)}
            </select>` : k ? p`<p class="sheet-device">${k.label}</p>` : m}
          ${k ? fe([k], ({ id: v }) => v, (v) => A(v, !0)) : m}
          ${u && k ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${u}</details>` : u}
        ` : m}
      </dialog>
    `;
  }
  sheet(e, t, n, o, s, a) {
    const c = e.domain === "climate", u = (y) => fe(y, (f) => `${f.key}:${f.mode}`, (f) => this.command(e, f, o || !Tt(n, e.domain, f.service), s, !0)), r = ({ description: y, normal: f, kind: $, automatic: k }) => p`
      <div class="equipment-reading" title=${$ === "equipment-temperature" ? `Température interne (PAC) : ${f.value ?? ""}` : y}>
        ${$ === "equipment-temperature" && k ? p`<span>Température interne (PAC) <b>${f.value}</b></span>` : p`<span>${de(f, !1, " :")}</span>`}
      </div>`, l = e.readings.find(({ kind: y }) => y === "mode"), d = e.readings.find(({ kind: y }) => y === "power"), h = e.readings.filter(({ kind: y, automatic: f, normal: $ }) => c ? y === "equipment-temperature" || y === "setpoint" && (!t.some((k) => k.key === "temperature" || k.key === "range") || !f && ($.icon || $.label)) : y !== "power" && y !== "brightness" && !(f && y === "color-temperature" && t.some((k) => k.key === "color_temperature"))), g = e.readings.find(({ kind: y, automatic: f }) => y === "brightness" && (!f || !t.some(($) => $.key === "brightness")));
    return p`
      ${c && (a?.temperature || a?.humidity) ? p`<div class="sheet-ambient">
        ${a.temperature ? p`<span>Température ambiante</span><strong>${a.temperature}</strong>` : m}
        ${a.humidity ? p`<small>Humidité · ${a.humidity}</small>` : m}
      </div>` : m}
      ${e.available ? m : p`<p>Indisponible</p>`}
      ${l && e.mode ? l.automatic ? p`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : r(l) : m}
      ${d && e.power ? d.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : m} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : r(d) : m}
      ${g ? r(g) : m}
      ${t.some((y) => !y.fields) ? p`<div class=${c ? "mode-grid" : "light-actions"}>
        ${u(t.filter((y) => !y.fields))}
      </div>` : m}
      ${u(t.filter((y) => y.fields))}
      ${h.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${h.map(r)}</details>` : m}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : m}
    `;
  }
}
const qo = be`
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
`, Le = 6e4, Ei = 120 * Le, ii = 5 * Le, vt = 5 * Le, Bt = /* @__PURE__ */ new WeakMap(), et = /* @__PURE__ */ new WeakMap();
function Io(i) {
  const { session: e, id: t } = i, n = et.get(e) ?? /* @__PURE__ */ new Map();
  n.set(t, Date.now()), et.set(e, n), Bt.get(e)?.delete(t);
}
function Ro(i, e, t, n, o) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let a = [];
  const c = Math.ceil(i.length / 2048);
  let u = !1, r = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const d = i[l];
    if (!H(d) || typeof d.lu != "number" || !Number.isFinite(d.lu)) return { points: [], baseline: [] };
    const h = d.lu * 1e3;
    if (h <= r || h > n + 1) return { points: [], baseline: [] };
    if (r = h, h <= o) continue;
    H(d.a) && d.a.unit_of_measurement === e && me(d.s) !== void 0 ? h <= n - ii ? a[0] = Math.abs(h - t) < 1e3 ? { ...d, boundary: !0 } : d : a.push(d) : (a = [], u = !0), (!l || l % c === 0 || l === i.length - 1) && (s.push(u ? { lu: d.lu } : d), u = !1);
  }
  return { points: s, baseline: a };
}
function Po(i) {
  let e = Bt.get(i.session);
  e || (e = /* @__PURE__ */ new Map(), Bt.set(i.session, e));
  const t = e.get(i.id), n = t && t.end + vt > Date.now() ? t : void 0, o = n?.end ?? Date.now(), s = i.hours || 2;
  if (n && (!n.started || n.hours >= s))
    return n.hours = Math.max(s, n.hours), n;
  const a = Promise.resolve().then(async () => {
    c.started = !0;
    const r = c.hours * 36e5, l = o - (n?.hours ?? 0) * 36e5, d = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [i.id],
      start_time: new Date(o - r).toISOString(),
      end_time: new Date(l).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), h = H(d) ? I(d, i.id) : void 0, g = et.get(i.session)?.get(i.id) ?? -1 / 0, y = Ro(Array.isArray(h) ? h : [], i.unit, o - r, l, g);
    if (!n) return y;
    const f = await n.entries;
    if (!f.points.length) {
      const b = y.points.filter((S) => H(S) && typeof S.lu == "number" && S.lu < l / 1e3);
      return b.length && b.push({ lu: l / 1e3 }), { points: b, baseline: [] };
    }
    const $ = f.points[0], k = H($) && typeof $.lu == "number" ? $.lu : l / 1e3, A = y.points.filter((b) => H(b) && typeof b.lu == "number" && b.lu < Math.min(k, l / 1e3));
    return k * 1e3 > l + 1 && A.push({ lu: l / 1e3 }), { points: A.concat(f.points), baseline: f.baseline };
  }).catch(async () => n ? n.entries : { points: [], baseline: [] }), c = { end: o, hours: s, started: !1, entries: a, paths: /* @__PURE__ */ new Map() };
  e.set(i.id, c);
  const u = e;
  return setTimeout(() => {
    u.get(i.id) === c && u.delete(i.id);
  }, vt), c;
}
function me(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function No(i, e, t, n, o) {
  let s, a = -1 / 0;
  for (const r of i) {
    if (!H(r) || typeof r.lu != "number" || !Number.isFinite(r.lu)) return;
    const l = r.lu * 1e3;
    if (l > n || l <= a) return;
    a = l;
    const d = H(r.a) && r.a.unit_of_measurement === e ? me(r.s) : void 0;
    if (d === void 0 || l <= n - ii) {
      const h = o !== void 0 && o <= l + 1 && d === t;
      s = l >= n - Ei || r.boundary && l >= n - Ei - vt || h && l >= n - 1440 * Le ? d : void 0;
    }
  }
  if (s === void 0) return;
  const c = t - s, u = e === "°F" ? 0.18 : 0.1;
  return Math.abs(c) + 1e-8 < u ? "steady" : c > 0 ? "up" : "down";
}
class Wt {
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
  sync(e, t, n = 0, o = !0) {
    const s = I(e?.states, t), a = s?.attributes.unit_of_measurement, c = this.source;
    if (c) {
      const r = I(e?.states, c.id);
      (e?.connected === !1 || me(ae(r)) === void 0 || r?.attributes.unit_of_measurement !== c.unit) && Io(c);
    }
    if (!t || !e?.callWS || e.connected === !1 || typeof a != "string" || !a || me(ae(s)) === void 0) {
      this.reset(), this.publish(void 0, t ? !e?.callWS || e.connected === !1 ? "Historique indisponible." : "Mesure ou unité indisponible." : "Choisissez un capteur.");
      return;
    }
    const u = e.connection ?? e.callWS;
    if (this.source?.id !== t || this.source.unit !== a || this.source.session !== u || this.source.hours !== n || this.source.trend !== o)
      this.reset(), this.source = { id: t, unit: a, session: u, hass: e, hours: n, trend: o }, this.publish(void 0, "Lecture de l’historique…"), this.refresh(this.source);
    else {
      const r = this.source.hass.states?.[t] !== s;
      if (this.source.hass = e, this.source.extended && this.source.read) {
        const l = Date.parse(s?.last_changed ?? s?.last_updated ?? "");
        (!Number.isFinite(l) || l <= this.source.read.end) && this.updatePath(this.source);
      }
      r && o && this.updateDirection(this.source);
    }
  }
  reset() {
    (this.path || this.direction) && this.redraw(), this.path = "", this.scale = void 0, this.source = void 0, clearTimeout(this.timer), this.direction = void 0;
  }
  async refresh(e) {
    const t = Po(e), n = await t.entries;
    this.source === e && (e.batch = n, e.read = t, this.timer = setTimeout(() => {
      this.refresh(e);
    }, vt), e.hours && this.updatePath(e), e.trend && this.updateDirection(e));
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const o = et.get(e.session)?.get(e.id) ?? -1 / 0, s = e.hass.states?.[e.id], a = t.points.at(-1), c = Date.parse(s?.last_changed ?? s?.last_updated ?? ""), u = H(a) && typeof a.lu == "number" && c <= a.lu * 1e3 + 1 && me(a.s) === me(ae(s));
    e.extended = u;
    const r = `${e.hours}:${u}:${o}:${e.unit}`;
    if (!n.paths.has(r)) {
      const h = o === -1 / 0 ? t.points : t.points.filter((f) => H(f) && typeof f.lu == "number" && f.lu * 1e3 > o);
      let g;
      const y = kn(
        h,
        e.unit,
        n.end,
        e.hours,
        u ? me(ae(s)) : void 0,
        (f) => {
          g = f;
        }
      );
      n.paths.set(r, { path: y, scale: g });
    }
    const { path: l, scale: d } = n.paths.get(r);
    (l !== this.path || d !== this.scale) && (this.path = l, this.scale = d, this.redraw());
  }
  updateDirection(e) {
    const t = I(e.hass.states, e.id), n = me(ae(t));
    if (!e.batch) return;
    const o = Date.parse(t?.last_changed ?? t?.last_updated ?? ""), s = Date.now(), a = Number.isFinite(o) && (o > s || o < s - 1440 * Le && Date.parse(t?.last_updated ?? t?.last_changed ?? "") < s - 1440 * Le), c = et.get(e.session)?.get(e.id), u = e.batch.baseline;
    let r = 0, l = u.length;
    for (; r < l; ) {
      const y = Math.floor((r + l) / 2), f = u[y];
      H(f) && typeof f.lu == "number" && f.lu * 1e3 <= s - ii ? r = y + 1 : l = y;
    }
    const d = u[r - 1], h = H(d) && typeof d.lu == "number" && d.lu * 1e3 > (c ?? -1 / 0) ? [d] : [], g = n === void 0 || a ? void 0 : No(h, e.unit, n, s, o);
    this.publish(g, g ? "" : a ? "Mesure périmée." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const yn = "#ffd8a4";
function Ho({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: o } = i;
  if (e === "color_temp" || e === void 0) {
    const s = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (s && Number.isFinite(s)) {
      const a = Math.max(0, Math.min(1, (s - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(o) && o.length === 3 && o.every((s) => Number.isInteger(s) && s >= 0 && s <= 255) && o.some((s) => s > 0) ? `rgb(${o.join(", ")})` : yn;
}
function jo(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  function a(d) {
    const h = I(n, d)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((g) => typeof g == "string" && g.startsWith("light.") && g !== d) : [];
  }
  function c(d, h) {
    if (!(d === h || s.has(d))) {
      s.add(d);
      for (const g of a(d)) c(g, h);
    }
  }
  function u(d) {
    if (o.has(d)) return;
    o.add(d);
    const h = I(n, d);
    if (!h) return;
    const g = a(d), y = g.filter((f) => ["on", "off"].includes(I(n, f)?.state ?? ""));
    if (y.length && (y.length === g.length || h.state !== "on")) y.forEach(u);
    else if (h.state === "on") {
      t.set(d, h);
      for (const f of g) c(f, d);
    }
  }
  e.forEach(u);
  let r = 0;
  const l = /* @__PURE__ */ new Set();
  for (const [d, h] of t) {
    if (s.has(d)) continue;
    const { brightness: g, color_mode: y, supported_color_modes: f } = h.attributes, k = !(y === "onoff" || Array.isArray(f) && f.length === 1 && f[0] === "onoff") && typeof g == "number" && Number.isFinite(g) ? Math.max(0, Math.min(255, g)) / 255 : 0.75;
    r = Math.max(r, k), k > 0 && l.add(Ho(h));
  }
  return { power: r, color: l.size === 1 ? [...l][0] : yn };
}
const Lo = be`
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
`, Ti = 184, Oi = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", steady: "mdi:arrow-right" };
class Uo extends Pe {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Oo(this);
  temperatureTrend = new Wt(() => this.requestUpdate());
  humidityHistory = new Wt(() => this.requestUpdate());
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
    return { mode: "standard", presentation: jt, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = tn(e), this.bandWidths = {}, this.shortcuts = Ft(void 0, this.config).filter((s) => s.domain === "climate" || s.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = xe(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || Ne(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((s) => s.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const o = this.config.background;
    this.image = n ? o?.cozy ? { ...o, zones: Yn(o.cozy, o.sources) } : o?.interactive === !1 ? { ...o, zones: [] } : o : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const v = eo(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(v) && (this.lights = v, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? Ft(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const o = I(t?.areas, e.area), s = rt(t?.areas, e.area), a = e.name?.trim(), c = e.show_name === !1 ? void 0 : a || s || "Pièce", u = Lt(t, e.area), r = Re(e), l = xe(e) === "standard" && e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || r === "light" || l || d ? ti(t, e.area, e.lighting ?? {}) : [], g = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter((v) => v.global) : h, y = h[0]?.id, f = I(t?.states, y), $ = f?.attributes.icon, k = r === "area" ? o?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : r === "custom" ? e.area_icon?.trim() : r === "light" ? typeof $ == "string" && $.trim() ? $ : I(t?.entities, y)?.icon || void 0 : void 0, A = jo(t, g.map(({ id: v }) => v)), b = {
      presentation: e.presentation ?? jt,
      title: c,
      area: e.show_area !== !1 && s !== c ? s : void 0,
      icon: k,
      iconEntity: r === "light" && !k ? f : void 0,
      hasLightIconSlot: r === "light" && !!y,
      iconOn: d && A.power > 0,
      iconColor: d && A.power > 0 ? A.color : void 0,
      illumination: l ? A : void 0,
      metrics: mo(e).flatMap((v) => {
        const w = e.metrics?.[v.key], M = [], E = hn(t, v, w, o, u, M);
        if (w?.active_only && !E.active) return [];
        if (w?.opening_visibility === "open" && E.opening !== "open") return [];
        const x = this.compact && !w?.content && (!w?.mode || w.mode === "auto"), z = x ? {
          ...w,
          content: "icon",
          mode: v.key === "temperature" ? "value" : "auto"
        } : w;
        x && v.key === "humidity" && !w?.icon && !E.unavailable && (E.icon = "mdi:water-outline");
        const C = E.value, q = I(t?.states, M[0]), j = e.history?.color_values && v.domain === "sensor" && q && !E.unavailable ? wn(
          e.history,
          v.key,
          q.state,
          q.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, P = `${v.label} : ${C}`;
        if (this.compact && v.domain === "sensor" && !E.unavailable) {
          E.value = E.compactValue = E.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const oe = v.key === "humidity" && I(t?.states, M[0]);
          oe && oe.attributes.unit_of_measurement === "%" && (E.value = E.compactValue = `${Math.round(Number(oe.state))}%`);
        }
        const D = v.key === "humidity", ee = v.key === "temperature" ? w?.precision ?? 1 : 0, ve = `−88${ee ? `,${"8".repeat(ee)}` : ""}`, he = this.compact ? ft(v, {
          ...E,
          icon: v.icon,
          statusIcon: void 0,
          value: v.domain === "sensor" ? D ? "100%" : `${ve}°${E.value.endsWith("°F") ? "F" : ""}` : "Indisponible",
          compactValue: v.domain === "sensor" ? D ? "100%" : `${ve}°${E.value.endsWith("°F") ? "F" : ""}` : "Indisp."
        }, z, !0) : void 0;
        return [{
          ids: M,
          field: v.field,
          description: P,
          value: E.unavailable ? void 0 : C,
          comfort: j,
          opening: E.opening,
          console: w?.mode === "console",
          history: v.domain === "sensor" ? "history" : void 0,
          variants: ft(v, E, z, this.compact),
          sizing: he
        }];
      })
    };
    if (this.compact) {
      const v = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      b.metrics.sort((w, M) => v.findIndex((E) => E === w.field) - v.findIndex((E) => E === M.field));
    }
    for (const v of ln(t, e)) {
      const { status: w, icon: M, label: E, description: x } = xo(t, v);
      v.visibility === "open" && w === "closed" || b.metrics.push({
        field: `opening:${v.entity}`,
        ids: [v.entity],
        description: `${E} : ${x}`,
        opening: w,
        legacyGroup: v.legacy_group,
        variants: [{ kind: "icon", icon: M }]
      });
    }
    if (!this.compact && b.metrics.some((v) => v.legacyGroup)) {
      const v = (w) => {
        const M = ne.findIndex((E) => E.field === w.field || E.key === w.legacyGroup);
        return M === -1 ? ne.length : M;
      };
      b.metrics.sort((w, M) => v(w) - v(M));
    }
    const S = JSON.stringify(b);
    S !== this.signature && (this.signature = S, this.compact || (this.measuredLayout = void 0), this.room = b);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || Ti) / 50;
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
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, n = getComputedStyle(this), o = (c, u) => {
      const r = parseFloat(n.getPropertyValue(c));
      return Number.isFinite(r) && r >= 0 ? r : u;
    }, s = vo(
      this.viewportSize.width,
      t,
      this.config?.band,
      o("--row-height", o("--ha-section-grid-row-height", 56)) || 56,
      o("--row-gap", o("--ha-section-grid-row-gap", 8))
    );
    (this.recommendation?.side !== s.side || this.recommendation.height !== s.height) && (this.recommendation = s, this.requestUpdate());
    const { height: a } = s;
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
      const o = n === "temperature" && xi(e), s = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, a = n === "temperature" ? this.temperatureTrend : this.humidityHistory, c = (o || s) && se(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((u) => u.field === `show_${n}`)?.ids[0] : void 0;
      a.sync(this.homeAssistant, c, s, o);
    }
  }
  graph(e, t = !1) {
    const n = this.config?.history, { path: o, scale: s } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!o || !n?.style || n.style === "off" || n[e] === !1 || t !== (n.style === "mini")) return m;
    const a = n.coloring === "comfort" && s ? _n(n, e, s, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, c = `comfort-${e}`;
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true"
      style=${Y({ color: n[`${e}_color`] ?? Ni[e], opacity: String((n.opacity ?? 42) / 100) })}
      viewBox="0 0 1000 100" preserveAspectRatio="none" fill="none">
      ${a ? pi`<defs><linearGradient id=${c} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="100">
        ${a.map((u) => pi`<stop offset=${u.offset} stop-color=${u.color}/>`)}
      </linearGradient></defs>` : m}
      <path d=${o} vector-effect="non-scaling-stroke" stroke=${a ? `url(#${c})` : "currentColor"} stroke-linecap="round"
        stroke-width=${n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${a && !t && e === "humidity" && n.temperature !== !1 ? "7 3" : m}/></svg>`;
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((o) => {
      if (this.observer === n) {
        for (const { target: s, contentRect: { width: a, height: c }, borderBoxSize: u, contentBoxSize: r } of o)
          if (s === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), s === e) {
            const l = Math.max(0, (u[0]?.blockSize ?? c) - (r[0]?.blockSize ?? c));
            (a !== this.viewportSize?.width || c !== this.viewportSize.height || l !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: a, height: c }, this.viewportBlockInsets = l, this.sizeImage();
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t, { box: "border-box" });
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: o } = this.room, s = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let a = 0;
    const c = e.map(({ variants: A }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: A.map(() => s[a++].offsetWidth + 1)
    }));
    if (this.compact) {
      const A = Object.fromEntries(e.map(({ field: S }, v) => [S, c[v].widths])), b = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (b !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(A)) && (this.headingWidth = b, this.bandWidths = A, this.requestUpdate());
      return;
    }
    const { width: u, height: r } = this.viewportSize, l = r - 2 * Z.padding, d = this.controls?.length ?? 0, h = (n ? Z.titleHeight + Z.gap : 0) + (e.length ? Z.metricHeight + Z.gap : 0), g = Math.max(1, Math.floor((l - h + 1) / 42)), y = Math.max(1, Math.floor((u - 4) / 328)), f = d && u > 0 && r > 0 ? Math.min(r, Math.max(1, Math.min(
      l,
      u < 142 ? 40 : Math.min(g, Math.ceil(d / y)) * 42 - 1
    ))) : 0, $ = r - (f ? f + Z.gap : 0);
    this.equipmentHeight !== f && (this.equipmentHeight = f);
    const k = $o({ width: u, height: $ }, c, t, !!n, !!o);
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
    const t = this.config?.climate ?? {}, n = Ne(t), o = e.mode?.key === "auto" && e.compactRange && e.readings.some((f) => f.kind === "mode" && f.inline && f.automatic) && e.readings.some((f) => f.kind === "setpoint" && f.inline && f.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || o)) return;
    const s = e.bandMode, a = n.band_icon, c = n.band_name ? s?.key === "heat_cool" ? "Chaud / froid" : s?.label ?? "Indisponible" : "", u = n.band_targets ? e.compactRange : void 0, r = n.band_targets ? e.compactValue : void 0, l = Math.max(r?.length ?? 0, ...u?.map((f) => f.length) ?? []), d = l ? 8 * l + (u ? 31 : 9) : 0, h = c ? c.length * 8 + 8 : 0, g = Math.max(44, (a ? 25 : 0) + h + d + 6), y = u ? p`<span class="band-dual" aria-hidden="true">${u.map((f, $) => p`
      <span data-tone=${$ ? "cool" : "heat"}><ha-icon .icon=${$ ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${f}</span>`)}</span>` : r ? p`<span>${r}</span>` : m;
    return { icon: a, name: c, targets: y, width: g, targetWidth: d, nameWidth: h, mode: s };
  }
  shortcut(e, t, n, o = !0, s = !1, a = !1) {
    const { id: c, domain: u, commands: r, label: l, compactIcon: d, indicator: h, compactValue: g, compactRange: y, power: f } = e, $ = r.filter((_) => _.key === "on" || _.key === "off"), k = o && u === "light" && $.length > 0 && !this.config?.lighting?.tap_details, A = (_) => {
      this.inEditor() || this.panel.details(c, _);
    }, { pending: b, message: S } = this.panel.feedback(c), v = k ? $.length === 1 ? $[0].label : "Marche / arrêt" : "Détails", w = k ? I(this.homeAssistant?.states, c)?.state : void 0, M = `${v}:${w ?? ""}`, E = e.readings.filter((_) => _.inline), x = s ? void 0 : E.find((_) => _.kind === "mode"), z = E.find((_) => _.kind === "setpoint"), C = this.climateContents(e), q = C ? C.mode : x ? e.mode : void 0, j = x?.automatic, P = E.some((_) => _.kind === "power") && f ? f === "on" ? "Allumé" : "Éteint" : void 0, D = g ?? y?.join(" – "), ee = [`${v} — ${n?.title ?? l}`, q?.label ?? P, D].filter(Boolean).join(" · "), ve = e.available ? u === "climate" && !x && !C ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", he = t && z?.automatic ? y : void 0, oe = x && !j ? t ? x.normal : x.narrow : void 0, kt = !s && (u === "light" || !oe && (!t || !z || !!x)), Me = (_, O) => {
      const R = _.getBoundingClientRect();
      return O.clientX >= R.left && O.clientX < R.right && O.clientY >= R.top && O.clientY < R.bottom;
    }, nt = p`<button class="shortcut" type="button" data-domain=${u} data-band-focus=${c}
      style=${Y({ "--lamp": n ? this.room?.iconColor : h, "--hvac": q?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${q?.key ?? m}
      ?data-selected=${!!C}
      ?data-setpoint-slot=${!C && t && u === "climate" && !oe && (x || !e.available) && !(he && j)}
      data-light-state=${f ?? m}
      title=${S ?? ee}
      aria-label=${ee} aria-busy=${String(b)} ?disabled=${this.inEditor()}
      @pointerdown=${(_) => {
      if (this.cancelHold(), this.cancelTap = !_.isPrimary || _.button !== 0, this.pressed = _.isTrusted && !this.cancelTap ? { target: _.currentTarget, action: M } : void 0, this.cancelTap || !_.isTrusted || !k) return;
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
      const O = this.pressed?.target === _.currentTarget && this.pressed?.action === M;
      if (this.pressed = void 0, !_.isTrusted || _.detail && (this.cancelTap || !O) || this.inEditor()) return;
      if (!k) return A(_.currentTarget);
      const R = I(this.homeAssistant?.states, c)?.state;
      R !== "on" && R !== "off" || this.panel.activate(
        _,
        c,
        R === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${C ? p`
          ${C.icon ? p`<ha-icon aria-hidden="true" .icon=${ve}></ha-icon>` : m}
          ${C.name && (t || !C.icon && !C.targetWidth) ? p`<span>${C.name}</span>` : m}
          ${t || a || !C.icon ? C.targets : m}` : p`
        ${n ? n.icon : kt && !(he && j) ? p`<ha-icon aria-hidden="true"
          .icon=${b ? "mdi:clock-outline" : ve}></ha-icon>` : m}
        ${oe ? de(oe, !1, " :") : m}
        ${t && j && q?.key === "off" ? p`<span>${q.label}</span>` : m}
        ${he ? p`<span class="band-dual" aria-hidden="true">${he.map((_, O) => p`
          <span data-tone=${O === 0 ? "heat" : "cool"}>
            ${j && q?.key === "heat_cool" ? p`<ha-icon .icon=${O === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : m}${_}
          </span>`)}</span>` : t && z && D ? z.automatic ? p`<span>${D}</span>` : de(z.normal, !1, " :") : m}
        ${t && u === "climate" ? E.filter((_) => _.kind === "equipment-temperature" && !_.automatic).map((_) => de(_.normal, !1, " :")) : m}`}
    </button>`;
    return Ye(c, u === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== m}>
       ${nt}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : m}
    </div>` : nt);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: o, power: s } = e, a = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return m;
    if (a) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${s === "on" ? o ?? "Allumé" : s === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => this.panel.details(t, h.currentTarget)}>
      ${a !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : m}
      ${a !== "icon" ? o ?? (s === "on" ? "On" : s === "off" ? "Off" : "—") : m}</button>`;
    const c = e.readings.filter((h) => h.inline), u = c.some((h) => h.kind === "brightness"), r = c.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !u), l = !e.available && (se(this.config?.lighting?.readings?.power) || se(this.config?.lighting?.readings?.brightness)), d = s === "on" ? "Allumé" : s === "off" ? "Éteint" : void 0;
    return r.length || l ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, d, o].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      this.inEditor() || this.panel.details(t, h.currentTarget);
    }}>${r.map((h) => h.automatic ? h.kind === "brightness" ? o : d : de(h.normal, !1, " :"))}${l ? "Indisp." : m}</button>` : m;
  }
  renderBand(e, t, n) {
    const o = this.controls ?? [], s = o.filter((_) => _.domain === "climate" ? t.climate?.information !== !1 : _.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = o.filter((_) => _.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && s.push(a[0]);
    const c = t.show_more === !1 && t.lighting?.information === void 0 && !s.some((_) => _.domain === "light") ? o.find((_) => _.domain === "light") : void 0;
    c && s.unshift(c);
    const u = o, r = s.find((_) => _.domain === "light"), l = this.inEditor(), d = [], h = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : m, g = !!t.room_icon || Re(t) === "none", y = !e.icon && !e.iconEntity, f = !e.title && !e.area && r && g && y ? e.hasLightIconSlot ? "Éclairage" : r.label : void 0, $ = [e.title, e.area].filter(Boolean).join(" · ") || f || (t.room_icon && h !== m ? r?.label || "Pièce" : ""), k = r ? this.lightReadingShortcut(r) : m;
    if (!r && t.lighting?.information && a.length > 1 && se(t.lighting.readings?.power)) {
      const _ = a.filter((B) => B.power === "on").length, O = t.lighting.display ?? "both", R = O === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: R, width: R, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${l}
          @click=${(B) => this.panel.details(a[0].id, B.currentTarget)}>
          ${O !== "value" ? p`<ha-icon .icon=${_ ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : m}
          ${O !== "icon" ? a.every((B) => B.available) ? `${_}/${a.length}` : "—" : m}
        </button>` });
    }
    const A = s.find((_) => _.domain === "climate"), b = t.climate?.hide_icon_when_off === !0 && A?.available === !0 && I(this.homeAssistant?.states, A.id)?.state === "off", S = n.width < 225 ? 58 : h !== m ? 84 : 62, v = h === m ? 16 : 43;
    $ && d.push({
      key: "title",
      minimum: S,
      width: S,
      priority: 1,
      preferred: Math.max(S, this.headingWidth + v),
      fallback: !!r,
      render: () => {
        const _ = p`<div class="identity" ?data-icon-pending=${f && e.hasLightIconSlot}
        title=${$}>
        ${e.title ? p`<h2>${e.title}</h2>` : m}
        ${e.area ? p`<div class="area">${e.area}</div>` : m}
        ${f ? p`<span>${f}</span>` : m}
      </div>`;
        return r ? this.shortcut(
          r,
          !1,
          { contents: _, icon: h, on: e.iconOn, title: $ },
          !c
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${h}
          ${_}
        </div>`;
      }
    });
    for (const _ of e.metrics) {
      const { ids: O, description: R, variants: B, field: G, history: F } = _, K = this.bandWidths[G];
      if (_.console || !K || !O.length && !_.value) continue;
      const L = G === "show_temperature" && xi(t) && _.value ? this.temperatureTrend.direction : void 0, De = B.map((Q, ce) => ({ variant: Q, width: Math.max(44, K[ce]), trend: void 0 })), ye = L ? [
        ...De.flatMap(({ variant: Q }, ce) => Q.value || Q.kind === "icon" ? [{ variant: Q, width: Math.max(44, K[ce] + 17), trend: L }] : [])
      ] : De, $e = ye.map((Q) => Q.width), Fe = L === "up" ? "en hausse" : L === "down" ? "en baisse" : "stable";
      d.push({
        key: G,
        minimum: Math.min(...$e),
        width: $e[0],
        alternatives: $e,
        priority: G === "show_temperature" ? 2 : G === "show_humidity" ? 4 : G === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: Q, trend: ce } = ye.find((At) => At.width <= C.widths.get(G));
          return p`
          <button type="button" data-metric=${G} data-band-focus=${G} class="metric" data-opening=${_.opening ?? m}
            style=${Y({ "--measure-color": _.comfort })}
            data-opening-entity=${G.startsWith("opening:") ? O[0] : m}
           title=${ce ? `${R} · Tendance ${Fe}` : R}
          data-variant=${Q.kind}
           aria-label=${ce ? `${R} · Tendance ${Fe}` : R} ?disabled=${l || !O.length}
           @click=${(At) => O.length === 1 ? this.moreInfo(O[0], F) : this.panel.details("room", At.currentTarget)}>
           <span class="metric-body" aria-hidden="true">${de(Q)}
             ${ce ? p`<span class="trend" data-trend=${ce}>
               <ha-icon .icon=${Oi[ce]}></ha-icon>
             </span>` : m}
           </span>
           ${Q.value && G === "show_temperature" ? this.graph("temperature", !0) : Q.value && G === "show_humidity" ? this.graph("humidity", !0) : m}
        </button>`;
        }
      });
    }
    for (const _ of s) {
      if (_ === r && $) continue;
      const O = _ === A && b, R = this.climateContents(_);
      if (R) {
        const { icon: L, name: De, width: ye, targetWidth: $e } = R;
        if (O || !L && !De && !$e) continue;
        const Fe = ye - R.nameWidth;
        d.push({
          key: "climate",
          width: ye,
          minimum: L ? 44 : Math.max(44, $e || ye),
          alternatives: L && De && $e ? [ye, Fe] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Q) => this.shortcut(_, Q, void 0, !1, !1, C.widths.get("climate") === Fe)
        });
        continue;
      }
      const B = _.readings.some((L) => L.inline && (L.kind === "setpoint" && (_.compactValue || _.compactRange) || L.kind === "equipment-temperature" && !L.automatic));
      if (O && !B) continue;
      const G = _.domain === "light" ? k !== m : O ? B : t.climate?.show_target_temperature !== !1 && se(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && se(t.climate.readings.current_temperature), F = _.domain === "climate" && _.readings.some((L) => L.inline && !L.automatic), K = F || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: _.domain,
        minimum: O ? K : 44,
        width: G ? _.domain === "climate" ? K : 106 : 44,
        priority: _ === r ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !O,
        render: (L) => this.shortcut(_, L && G || F, void 0, _ !== c, O)
      });
    }
    if ($ && k !== m) {
      const _ = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((O) => se(O) && (O.content || O.mode && O.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: _,
        width: _,
        priority: 7,
        render: () => k
      });
    }
    const w = e.metrics.some((_) => _.console), M = u.some((_) => _.commands.length || _.readings.length || !_.available && (_.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1)), E = !d.length && !u.length && !w;
    if (E && !this.image) return m;
    const x = r && !l ? this.panel.feedback(r.id).message : void 0;
    !E && t.show_more !== !1 && d.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${l}
         @click=${(_) => this.panel.details(u[0]?.id ?? "room", _.currentTarget)}>…</button>` });
    const z = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((O) => O.field.startsWith("opening:"))) {
        const O = ["title", ...Ht(t, !$), "more", "console"], R = new Map(
          e.metrics.filter((F) => F.legacyGroup).map((F) => [F.field, F.legacyGroup])
        ), B = (F) => {
          if (F === "light" || F === "light-reading") return "lighting";
          const K = F.startsWith("opening:") ? R.get(F) ?? "openings" : F.startsWith("show_") ? F.slice(5) : F, L = t.indicator_order;
          return Nt(K) && L?.includes("openings") && !L.includes(K) ? "openings" : K;
        }, G = (F) => {
          const K = B(F), L = R.get(F) ?? F.slice(5);
          return O.indexOf(K) * 3 + (K !== "openings" || L === "doors" ? 0 : L === "windows" ? 1 : 2);
        };
        d.sort((F, K) => G(F.key) - G(K.key));
      }
      const _ = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return Ai(n, _, d, !!this.image);
    };
    let C = z();
    if (b && A && !Ne(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !C.widths.has("climate") && t.show_more === !1 && !(r && C.widths.has($ ? "title" : "light"))) {
      const _ = d.findIndex((R) => R.key === "climate"), O = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${A.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${l}
          @click=${(R) => this.panel.details(A.id, R.currentTarget)}>Climat</button>`
      };
      _ >= 0 ? d.splice(_, 1, O) : d.push(O), C = z();
    }
    const q = r && r !== c && !t.lighting?.tap_details && r.commands.some((_) => _.key === "on" || _.key === "off"), j = r && C.widths.has($ ? "title" : "light") && (!q || !t.lighting?.disable_hold), P = C.widths.has("climate") || C.widths.has("light-reading") || j;
    t.show_more === !1 && !P && (w || M) && (d.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (_) => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${w ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${l}
          @click=${(O) => this.panel.details(w ? "room" : u[0]?.id ?? "room", O.currentTarget)}>
           ${_ ? w ? "Détails" : "Réglages" : w ? "Infos" : "Régler"}
        </button>` }), C = z());
    const { side: D, overlay: ee, padding: ve, blockPadding: he, size: oe } = C, kt = !this.image && t.band !== "side" && n.width >= 225 && Ai({ width: n.width, height: 104 }, t.band, d, !1).rows.length === 2, Me = (_) => {
      const O = d.find((B) => B.key === _), R = C.widths.get(_);
      return p`<div class=${_ === "title" ? "band-identity" : "cell"} data-band-group=${_}
        style=${Y({ width: `${R}px` })}>${O.render(R === O.width)}</div>`;
    }, nt = p`<div class="room-summary">
      ${$ ? p`<strong>${$}</strong>` : m}
       ${e.metrics.map(({ description: _, ids: O, history: R }) => p`
        ${O.length === 1 ? m : p`<span>${_}</span>`}
        ${O.map((B) => Ye(B, p`
           <button type="button" ?disabled=${l} @click=${() => this.moreInfo(B, R)}>
            ${O.length === 1 ? _ : B}
          </button>`))}`)}
    </div>`;
    return p`
      ${this.image ? p`<div class="art" style=${Y({
      bottom: !D && !ee ? `${sn}px` : void 0,
      right: D ? `${Qt(n.width)}px` : void 0
    })}>${so(this.image, this.lights)}</div>` : m}
       ${C.rows.length ? p`<div class="band" ?data-side=${D} ?data-overlay=${ee} ?data-immersive=${!!this.image}
        ?data-two-rows=${kt}
        style=${Y({
      "--lamp": e.iconColor,
      width: D ? `${oe}px` : void 0,
      height: D ? void 0 : `${oe}px`,
      padding: `${he}px ${ve}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.graph("temperature")}${this.graph("humidity")}
        ${C.rows.map((_) => {
      const O = _.filter((R) => R !== "title");
      return p`<div class="band-row">
            ${_.includes("title") ? Me("title") : m}
            ${O.length ? p`<div class="band-indicators">${fe(O, (R) => R, Me)}</div>` : m}
          </div>`;
    })}
        <span class="sr-only" role="status">${x}</span>
       </div>` : m}
      ${this.panel.render(
      u,
      l,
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
      nt,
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
    return go("Noctis Room Card", p`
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
          ${e?.metrics.map(({ field: o, variants: s, sizing: a }) => (a ?? s).map((c) => p`
            <div class="metric-body" data-probe-metric=${o}>${de(c, !0)}</div>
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
              ${t.visible.map(({ index: o, variant: s }) => {
      const a = e.metrics[o], c = a.variants[s];
      return p`
                   <li class="metric" data-metric=${a.field} data-variant=${c.kind} data-opening=${a.opening ?? m}
                      style=${Y({ "--measure-color": a.comfort })}
                      data-opening-entity=${a.field.startsWith("opening:") ? a.ids[0] : m}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">${de(c)}
                       ${a.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           <ha-icon aria-hidden="true" .icon=${Oi[this.temperatureTrend.direction]}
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
      (o, s, a, c) => {
        this.panel.activate(o, s, a, this.config, () => this.homeAssistant, this.inEditor(), c);
      },
      void 0,
      this.ambient(),
      this.config?.show_more
    )}
        </div>
      ` : m}
    `);
  }
  static styles = [on, fo, ao, qo, be`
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
      --noctis-intrinsic-height: ${le(Ti)}px;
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
  `, yo, Lo];
}
function Ee(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function N(i) {
  return i.currentTarget.value;
}
class Do extends Pe {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = tn(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Wt(() => this.requestUpdate());
  disconnectedCallback() {
    super.disconnectedCallback(), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && U(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      hn(
        this.hass,
        ne[0],
        t,
        I(this.hass?.areas, e.area),
        Lt(this.hass, e.area),
        n
      );
      const o = e.history;
      this.trend.sync(this.hass, n[0], o?.style && o.style !== "off" && o.temperature !== !1 && o.opacity !== 0 ? o.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, $n(this, e);
  }
  selector(e, t, n, o, s) {
    return this.hass && customElements.get("ha-selector") ? p`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${n} .label=${e} .required=${!1}
        @value-changed=${(a) => {
      a.stopPropagation(), o(a.detail.value);
    }}></ha-selector>
    ` : s();
  }
  changeText(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t ? n[e] = t : delete n[e], this.changeConfig(n);
  }
  changeMetric(e, t, n) {
    if (!this.config) return;
    const o = { ...this.config.metrics }, s = { ...o[e] };
    n === void 0 ? Reflect.deleteProperty(s, t) : s[t] = n, Object.keys(s).length ? o[e] = s : delete o[e];
    const a = { ...this.config, metrics: o };
    Object.keys(o).length || delete a.metrics, this.changeConfig(a);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, o, s, a = !0, c, u) {
    const r = (w) => typeof c == "string" ? w === c : c?.has(w), l = Et(this.hass, t, this.config?.area).filter((w) => !r(w.id)), d = l.filter((w) => w.local && w.matching), h = typeof t != "string" && an(t, Lt(this.hass, this.config?.area)), g = typeof t != "string" && Ut(t, I(this.hass?.areas, this.config?.area)), y = t === "light" || t === "climate", f = y ? it(this.hass, this.config?.area).filter((w) => w.startsWith(`${t}.`)) : t === "opening" ? cn(this.hass, this.config?.area) : [], $ = t === "opening" ? f : d.map((w) => w.id), k = y ? bt(this.hass, this.config?.area, t).filter((w) => !r(w)) : g ? [g] : $.length === 1 ? $ : [], A = n ?? (a ? k : []), b = this.searches.get(e) ?? "", S = this.advanced.has(e), v = l.filter((w) => !A.includes(w.id) && (S || w.matching) && w.label.toLowerCase().includes(b.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !g && h ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : m}
      ${n === void 0 && g ? p`<small>Référence définie dans Home Assistant.</small>` : m}
      ${n === void 0 && !g && a && (y ? f.length : $.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : m}
      ${u ? m : A.length ? A.map((w) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${l.find((M) => M.id === w)?.label ?? w}</span>
        <button type="button" aria-label=${`Retirer ${w}`} @click=${() => s(A.filter((M) => M !== w))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${l.length > 10 || b ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${W(b)} @input=${(w) => {
      this.searches.set(e, N(w)), this.requestUpdate();
    }}>` : m}
      <select aria-label=${e} data-value="" @change=${(w) => {
      const M = N(w);
      v.some((E) => E.id === M) && (this.searches.delete(e), s(o ? [...A, M] : [M]));
    }}><option value="">${o ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((w) => p`<optgroup label=${w ? "Dans la zone" : "Autres entités"}>
          ${v.filter((M) => M.local === w).slice(0, 100).map((M) => p`<option value=${M.id}>${M.label}</option>`)}
        </optgroup>`)}
      </select>
      ${v.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : m}
      ${a && n !== void 0 ? p`<button type="button" @click=${() => s(void 0)}>Suivre la zone</button>` : m}
      ${l.some((w) => !w.matching) ? this.checkbox("Avancé : inclure les entités atypiques", S, (w) => {
      w ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : m}
      ${u ?? m}
    </div>`;
  }
  category(e, t, n, o) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${W(t)}
          @change=${(s) => n(s.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? o : m}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = ln(this.hass, e), n = en(e), o = !n.length && !!e.openings, s = e.openings?.enabled ?? (!!e.openings || n.some((h) => dt(e, h) && U(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), a = (h) => this.changeConfig({ ...e, openings: { ...e.openings, items: h } }), c = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), u = Et(this.hass, "opening", e.area), r = new Map(t.map((h) => [h.entity, h])), l = (h) => a(h?.map((g) => r.get(g) ?? { entity: g })), d = p`<strong>Ouvertures configurées</strong>${fe(t, ({ entity: h }) => h, (h, g) => {
      const { entity: y } = h, f = u.find((A) => A.id === y)?.label ?? y, $ = (A) => a(t.map((b) => b === h ? { ...h, ...A } : b)), k = (A) => {
        const b = [...t], S = g + A;
        S < 0 || S >= b.length || ([b[g], b[S]] = [b[S], b[g]], a(b.map((v) => ({ ...v, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${y}>
        <summary>${f}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(A) => $({ type: N(A) })}>
              ${Ee({ auto: "Automatique", ...Object.fromEntries(Object.entries(qe).map(([A, b]) => [A, b.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([A, b]) => this.selector(
        b,
        { icon: {} },
        h[A],
        (S) => $({ [A]: typeof S == "string" ? S.trim() : void 0 }),
        () => p`<label>${b}<input .value=${W(h[A] ?? "")} placeholder="mdi:door"
                @change=${(S) => $({ [A]: N(S).trim() })}></label>`
      ))}
          ` : m}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(A) => $({ visibility: N(A) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${f}`} aria-disabled=${String(g === 0)} @click=${() => k(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${f}`} aria-disabled=${String(g === t.length - 1)} @click=${() => k(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${f}`} @click=${() => a(t.filter((A) => A !== h))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return this.category("Ouvertures", s, (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } }), p`
      ${s ? p`<fieldset aria-label="Ouvertures">
        ${this.picker(
      "Ajouter une ouverture",
      "opening",
      o ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity),
      !0,
      l,
      o,
      c,
      t.length ? d : void 0
    )}
        ${n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
      const g = e.metrics?.[h.key], y = [...new Set(g?.entities)], $ = dt(e, h) && U(g) && g?.opening_visibility !== "hidden" && g?.mode !== "console" && y.length > 0 && y.every((A) => !r.has(A)), k = () => {
        const A = g?.opening_icon && Qe[g.opening_icon], b = y.map((x) => ({
          entity: x,
          type: "custom",
          icon: A && A.closed || g?.icon?.trim() || h.inactiveIcon,
          open_icon: A && A.open || g?.icon?.trim() || h.icon,
          visibility: g?.opening_visibility === "open" ? "open" : "always",
          legacy_group: h.key
        })), S = { ...e.metrics };
        delete S[h.key];
        const v = Ht(e), w = (x) => {
          const z = x.legacy_group, C = !z || e.indicator_order?.includes("openings") && !e.indicator_order.includes(z);
          return v.indexOf(C ? "openings" : z) * 3 + (z === "doors" ? 0 : z === "windows" ? 1 : 2);
        }, M = [...t, ...b].sort((x, z) => w(x) - w(z)), E = {
          ...e,
          [h.field]: void 0,
          metrics: S,
          openings: { ...e.openings, items: M }
        };
        delete E[h.field], this.changeConfig(E);
      };
      return p`${this.renderMetric(e, h)}
              ${$ ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${k}>Séparer : ${h.label}</button>` : m}`;
    })}
        </fieldset></details>` : m}
      </fieldset>` : m}
    `);
  }
  renderMetric(e, t) {
    const { key: n, label: o, field: s } = t, a = e.metrics?.[n], c = dt(e, t) && U(a) && a?.opening_visibility !== "hidden", u = a?.mode ?? "icon";
    return this.category(o, c, (r) => {
      const l = { ...a };
      r && (delete l.visible, l.mode === "hidden" && delete l.mode, l.opening_visibility === "hidden" && delete l.opening_visibility), this.changeConfig({ ...e, [s]: r, ...r && a ? { metrics: { ...e.metrics, [n]: l } } : {} });
    }, p`${c ? p`<fieldset aria-label=${o}>
      ${this.picker(o, t, a?.entities, !0, (r) => this.changeMetric(n, "entities", r))}
      <label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(r) => n === "presence" ? this.changeMetric(n, "active_only", N(r) === "open") : this.changeMetric(n, "opening_visibility", N(r))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${u !== "value" ? p`<details><summary>Avancé</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(r) => {
      this.changeMetric(n, "opening_icon", N(r) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Qe).map(([r, l]) => p`<option value=${r}>${l.label}</option>`)}
                 </select>
               </label>` : m}
        ${a?.opening_icon ? m : this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (r) => this.changeMetric(n, "icon", typeof r == "string" && r.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${W(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(r) => this.changeMetric(n, "icon", N(r).trim() || void 0)}></label>`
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
          @change=${(o) => n(o.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [ne[0], ne[1]], n = e.ambient_enabled !== !1, o = e.ambient_device, s = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
    for (const [b, S] of Object.entries(this.hass?.entities ?? {})) {
      if (!b.startsWith("sensor.") || !S?.device_id || S.hidden || S.entity_category) continue;
      const v = I(this.hass?.states, b);
      (!v || !v.attributes.device_class && ["unknown", "unavailable"].includes(v.state)) && a.add(S.device_id);
    }
    const c = t.map((b) => Et(this.hass, b, e.area).filter((S) => {
      const v = I(this.hass?.entities, S.id);
      if (!S.matching || v?.hidden || v?.entity_category) return !1;
      const w = v?.device_id, M = I(this.hass?.devices, w);
      return w && M && s.set(w, M.name_by_user || M.name || w), !0;
    })), u = c.map((b) => b.filter((S) => !o || I(this.hass?.entities, S.id)?.device_id === o)), r = (b) => {
      const S = { ...e.metrics }, v = { ...e, metrics: S, ambient_device: b || void 0 };
      if (b) for (const [w, M] of t.entries()) {
        const E = c[w].filter((z) => I(this.hass?.entities, z.id)?.device_id === b).map((z) => z.id), x = S[M.key];
        S[M.key] = { ...x, entities: E.length === 1 && !a.has(b) ? E : [] }, v[M.field] = E.length > 0, E.length && !U(x) && (S[M.key] = { ...S[M.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(v);
    }, l = (b) => e[`show_${b}`] !== !1 && U(e.metrics?.[b]), d = e.history ?? {}, h = (b) => this.changeConfig({ ...e, history: { ...d, ...b } }), g = t.filter(({ key: b }) => l(b) && e.metrics?.[b]?.mode !== "console"), y = d.style && d.style !== "off" && g.some(({ key: b }) => d[b] !== !1), f = d.profile ?? "custom", $ = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, k = e.background?.cozy && $[e.background.cozy], A = (b, S) => {
      const [v, w] = lt(d, b);
      return p`${["min", "max"].map((M, E) => p`<label>${S} · ${E ? "maximum" : "minimum"} (${b === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${W(String(E ? w : v))}
          @change=${(x) => {
        const z = x.target, C = z.valueAsNumber;
        if (!Number.isFinite(C) || (E ? C <= v : C >= w) || b === "humidity" && (C < 0 || C > 100)) {
          z.value = String(E ? w : v), z.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), z.reportValidity(), z.setCustomValidity("");
          return;
        }
        h({ [`${b}_${M}`]: C });
      }}></label>`)}`;
    };
    return this.category("Ambiance intérieure", n, (b) => this.changeConfig({ ...e, ambient_enabled: b }), p`
      <fieldset>
        <label>Appareil de mesure<select data-value=${o ?? ""} @change=${(b) => r(N(b))}>
          <option value="">Zone ou sélection manuelle</option>
          ${o && !s.has(o) ? p`<option value=${o}>Appareil indisponible</option>` : m}
          ${Array.from(s, ([b, S]) => p`<option value=${b}>${S}</option>`)}
        </select></label>
        ${t.map(({ key: b, field: S, label: v }, w) => {
      const M = e.metrics?.[b], E = M?.entities, x = u[w], z = E?.[0];
      return o && !x.length && !z ? m : p`${this.checkbox(`Afficher ${w ? "l’humidité" : "la température"}`, l(b), (C) => {
        const q = { ...M };
        C && (delete q.visible, q.mode === "hidden" && delete q.mode), this.changeConfig({ ...e, [S]: C, ...M ? { metrics: { ...e.metrics, [b]: q } } : {} });
      })}
          ${l(b) && !(o && x.length === 1 && z === x[0].id) ? p`<label>${v}<select aria-label=${v} data-value=${z ?? (E || o ? "-" : "")}
            @change=${(C) => {
        const q = N(C);
        this.changeMetric(b, "entities", q === "-" ? [] : q ? [q] : void 0);
      }}>
            ${o ? m : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${z && !x.some((C) => C.id === z) ? p`<option value=${z}>${z} · à vérifier</option>` : m}
            ${x.map((C) => p`<option value=${C.id}>${C.local ? "Zone · " : ""}${C.label}</option>`)}
          </select></label>
          ${!z && o && a.has(o) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !z && (o ? x.length > 1 : !E && x.filter((C) => C.local).length > 1 && !Ut(t[w], I(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : m}` : m}`;
    })}
        ${g.some((b) => b.key === "temperature") ? p`
          ${this.checkbox(
      "Afficher la tendance thermique",
      (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
      (b) => this.changeMetric("temperature", "show_trend", b)
    )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : m}` : m}
        ${g.length ? p`<label>Historique graphique<select data-value=${d.style ?? "off"}
          @change=${(b) => h({ style: N(b) })}>${Ee(Pi)}</select></label>
          ${d.style && d.style !== "off" ? p`
            ${g.map(({ key: b, label: S }) => p`<div class="history-option">
              ${this.checkbox(`Historique · ${S}`, d[b] !== !1, (v) => h({ [b]: v }))}
              ${d[b] !== !1 && d.coloring !== "comfort" ? p`<input type="color" aria-label=${`Couleur · ${S}`} .value=${d[`${b}_color`] ?? Ni[b]}
                @input=${(v) => h({ [`${b}_color`]: N(v) })}>` : m}</div>`)}
          ` : m}
          ${y ? p`<label>Coloration<select data-value=${d.coloring ?? "fixed"}
            @change=${(b) => h({ coloring: N(b) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : m}
          ${this.checkbox("Colorer également les valeurs actuelles", !!d.color_values, (b) => h({ color_values: b }))}
          ${d.color_values || y && d.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${f} @change=${(b) => h({ profile: N(b) })}>
              ${Object.entries(ut).map(([b, [S]]) => p`<option value=${b}>${S}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${lt(d, "temperature").join(" à ")} °C · ${lt(d, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!d.profile && k ? p`<small>Suggestion d’après l’illustration : ${ut[k][0]}.</small>` : m}
            ${f === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${g.filter(({ key: b }) => d.color_values || d[b] !== !1).map(({ key: b, label: S }) => A(b, S))}
            </fieldset></details>` : m}` : m}
          ${y ? p`
            <label>Période<select data-value=${d.period ?? 6} @change=${(b) => h({ period: Number(N(b)) })}>
              ${[3, 6, 12, 24].map((b) => p`<option value=${b}>${b} h</option>`)}</select></label>
            <label>Opacité · ${d.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(d.opacity ?? 42)}
              @input=${(b) => h({ opacity: Number(N(b)) })}></label>` : m}` : m}
      </fieldset>`);
  }
  equipment(e, t) {
    const n = t === "lighting", o = e[t], s = !!o && o.enabled !== !1, a = o?.information ?? s, c = e.lighting ?? {}, u = e.climate ?? {}, r = Ne(u), l = (x) => {
      const z = { enabled: s, information: a, ...o, ...x };
      !n && !o && (z.auto_entity = !0);
      for (const C of Object.keys(z)) z[C] === void 0 && delete z[C];
      this.changeConfig({ ...e, [t]: z });
    }, d = bt(this.hass, e.area, "climate"), h = u.entity ?? (u.auto_entity && d.length === 1 ? d[0] : void 0), g = I(this.hass?.states, h), { modes: y, single: f, range: $, on: k, off: A } = bn(g), b = f || $, S = {
      band_icon: a && r.band_icon,
      band_name: a && r.band_name,
      band_targets: a && r.band_targets
    }, v = (x) => {
      const z = { ...S, ...x };
      l({ ...z, display: void 0, information: !0 });
    }, w = ti(this.hass, e.area, c).map(({ id: x }) => fn(I(this.hass?.states, x))), M = n ? p`
      ${this.picker(
      "Éclairage global",
      "light",
      c.global_entity ? [c.global_entity] : [],
      !1,
      (x) => l({ global_entity: x?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      c.entities,
      !0,
      (x) => l({ entities: x }),
      !0,
      c.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      u.entity ? [u.entity] : u.auto_entity ? void 0 : [],
      !1,
      (x) => l({ entity: x?.[0], auto_entity: x === void 0 })
    ), E = s || a;
    return this.category(
      n ? "Éclairage" : "Chauffage et climatisation",
      E,
      (x) => l({ information: x, enabled: !1, ...!n && x && r.explicit && !r.band_icon && !r.band_name && !r.band_targets ? { band_icon: !0 } : {} }),
      p`
      <fieldset>
        ${M}
        ${n ? p`<label>Affichage<select data-value=${a ? c.display ?? "both" : "hidden"}
          @change=${(x) => l({
        information: N(x) !== "hidden",
        display: N(x) === "hidden" ? c.display : N(x)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox("Afficher l’icône du mode", S.band_icon, (x) => v({ band_icon: x }))}
          ${this.checkbox("Afficher le nom du mode", S.band_name, (x) => v({ band_name: x }))}
          ${b || S.band_targets || !g ? this.checkbox(
        "Afficher les consignes",
        S.band_targets,
        (x) => v({ band_targets: x })
      ) : m}
          ${S.band_icon || S.band_name || S.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!u.hide_icon_when_off,
        (x) => v({ hide_icon_when_off: x })
      ) : m}`}
        ${this.checkbox("Commandes", s, (x) => l({ enabled: x }))}
        ${s ? n ? p`
          ${Object.entries(Zi).map(([x, z]) => {
        const C = x;
        return C === "show_power" || w.some((q) => q?.[C]) ? this.checkbox(
          z,
          c[C] !== !1,
          (q) => l({ [C]: q })
        ) : m;
      })}
          ${c.show_power !== !1 && (c.global_entity || a && w.length === 1) ? p`
            <label>Appui<select data-value=${c.tap_details ? "details" : "toggle"}
              @change=${(x) => l({ tap_details: N(x) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${c.tap_details ? m : this.checkbox(
        "Appui long : ouvrir les réglages",
        !c.disable_hold,
        (x) => l({ disable_hold: !x })
      )}` : m}
        ` : h ? p`
          ${Object.entries(Ji).map(([x, z]) => {
        const C = x;
        return C === "show_setpoint" && b || C === "show_turn_on" && k || C === "show_turn_off" && (A || y?.includes("off")) ? this.checkbox(z, u[C] !== !1, (q) => l({ [C]: q })) : m;
      })}
          ${y?.some((x) => Object.hasOwn(Ce, x)) ? p`<strong>Modes proposés</strong>` : m}
          ${Object.entries(Ce).filter(([x]) => y?.includes(x)).map(([x, z]) => this.checkbox(
        z,
        u.modes?.[x] !== !1,
        (C) => l({ modes: { ...u.modes, [x]: C } })
      ))}
        ` : m : m}
        ${a ? p`
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(n ? re : ue).map(([x, { label: z }]) => {
        if (n && x !== "power" && !w.some((P) => P?.[`show_${x}`]) || !n && (x === "target_temperature" && !b || !h || x === "current_temperature" && g?.attributes.current_temperature === void 0)) return m;
        const C = o?.readings ?? {}, q = I(C, x), j = (P) => l({ readings: { ...C, [x]: { ...q, ...P } } });
        return !n && (u.display || r.explicit) && x !== "current_temperature" ? m : p`${this.checkbox(z, U(q), (P) => j({ visible: P, mode: q?.mode === "hidden" ? void 0 : q?.mode }))}
                ${U(q) ? p`<label>Icône · ${z}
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
    const n = e.zones ?? [], o = Math.min(this.zoneIndex, n.length - 1), s = n[o], a = e.scene ? Rt(e.scene) : e.url, c = (r) => t({
      ...e,
      zones: n.map((l, d) => d === o ? { ...l, ...r } : l)
    }), u = (r, l, d) => this.picker(r, "zone", l ? [l] : [], !1, (h) => {
      h?.[0] && d(h[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? Ye(n.length, u("Nouvelle source", void 0, (r) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: r, x: 50, y: 50, extent: 70, dynamic: r.startsWith("light.") }] });
    })) : m}
        ${s ? p`
          <label>Zone active<select data-value=${o} @change=${(r) => {
      this.zoneIndex = Number(N(r)), this.requestUpdate();
    }}>${n.map((r, l) => p`<option value=${l}>${l + 1} · ${r.entity}</option>`)}</select></label>
          ${u("Entité de la zone", s.entity, (r) => c({ entity: r }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(r) => {
      if (!r.detail) return;
      const l = r.currentTarget.getBoundingClientRect(), d = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      c({ x: d((r.clientX - l.left) / l.width), y: d((r.clientY - l.top) / l.height) });
    }}>
              <img alt="" src=${a ?? ""} referrerpolicy="no-referrer">
              ${n.map((r, l) => p`<b ?data-current=${l === o}
                style=${`left:${r.x}%;top:${r.y}%`}>${l + 1}</b>`)}
            </button>` : m}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([r, l]) => p`<label>${l} · ${s[r] ?? 100} %
              <input type="range" min=${r === "extent" ? 1 : 0} max=${r === "extent" ? 200 : 100} step=".1"
                .value=${String(s[r] ?? 100)}
                @input=${(d) => c({ [r]: d.target.valueAsNumber })}>
            </label>`)}
          ${s.layer ? m : p`
            ${s.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!s.dynamic,
      (r) => c({ dynamic: r })
    ) : m}
            <label>Teinte fixe ou de repli <input type="color" .value=${s.color ?? "#ffad56"}
              @change=${(r) => c({ color: N(r) })}></label>`}
          ${["mask", "layer"].map((r) => p`<label>${r === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${W(s[r] ?? "")}
              @change=${(l) => {
      const d = l.target;
      d.setCustomValidity(!d.value || mt(d.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), d.reportValidity() && c({ mask: void 0, layer: void 0, [r]: d.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((r, l) => l !== o) })}>
            Supprimer cette zone</button>` : m}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (a, c = !1) => {
      const u = { ...e };
      c && (u.mode = a ? "immersive" : "standard");
      const r = { ...t };
      delete r.url, delete r.scene, delete r.cozy, c && t.cozy !== a?.cozy && delete r.sources, a || r.zones?.length ? u.background = { ...r, ...a } : delete u.background, this.changeConfig(u);
    }, o = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, s = t.cozy;
    return p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !s)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${o ? Object.keys(Oe).map((a) => p`
            <button type="button" aria-pressed=${String(s === a)}
              @click=${() => n({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${pt(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : Ge[a][0]}
            </button>`) : m}
        </div>
        ${s ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Oe[s].map((a, c) => {
      if (qt(s, c) === "binary_sensor") return m;
      const u = t.sources?.[c] || void 0, r = qt(s, c), l = (h) => typeof h == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(h) && h.startsWith(`${r}.`), d = (h) => {
        const g = Oe[s].map((y, f) => t.sources?.[f] ?? "");
        g[c] = l(h) ? h : "", n({ ...t, sources: g });
      };
      return Ye(`${s}-${c}`, this.picker(
        a,
        r,
        u ? [u] : [],
        !1,
        (h) => d(h?.[0]),
        !1
      ));
    })}` : m}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${o ? Object.keys(Ge).map((a) => p`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => n({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${Rt(a)}
                  @error=${(c) => {
      c.target.hidden = !0;
    }}>${Ge[a][0]}
              </button>`) : m}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : m}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${W(t.url ?? "")}
            @input=${(a) => {
      const c = a.target;
      c.setCustomValidity(!c.value || Vi(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
    }}
            @change=${(a) => {
      const c = a.target;
      c.reportValidity() && n(c.value ? { url: c.value } : void 0, !0);
    }}>
        </label>
        ${s || t.scene || t.url ? [
      ["x", "Position horizontale", 50],
      ["y", "Position verticale", 50],
      ["zoom", "Zoom", 100],
      ["shade", "Voile de contraste", s === "salon-rustique" ? 0 : 8],
      ["opacity", "Opacité de l’image", 100]
    ].map(([a, c, u]) => p`
          <label>${c} · ${t[a] ?? u} %
            <input type="range" min=${a === "zoom" ? 100 : 0} max=${a === "zoom" ? 300 : 100}
              .value=${String(t[a] ?? u)}
              @input=${(r) => n({ ...t, [a]: r.target.valueAsNumber })}>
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
    const t = !e.room_icon && Re(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !rt(this.hass?.areas, e.area)), n = [...new Set(Ht(e, t).map((s) => Nt(s) ? "openings" : s))], o = (s, a) => {
      if (a < 0 || a >= n.length || n[a] === s) return;
      const c = n.filter((u) => u !== s);
      c.splice(a, 0, s), this.changeConfig({ ...e, indicator_order: c });
    };
    return p`<ol class="indicator-order">
          ${fe(n, (s) => s, (s, a) => p`
            <li @dragover=${(c) => {
      this.draggedGroup && c.preventDefault();
    }}
                @drop=${(c) => {
      this.draggedGroup && (c.preventDefault(), Nt(this.draggedGroup) || o(this.draggedGroup, a), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${Ie[s]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(c) => {
      this.draggedGroup = s, c.dataTransfer?.setData("text/plain", Ie[s]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${Ie[s]}`} aria-disabled=${String(a === 0)}
                @click=${() => o(s, a - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${Ie[s]}`} aria-disabled=${String(a === n.length - 1)}
                @click=${() => o(s, a + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return m;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((l) => {
      const d = rt(t, l);
      return d ? [{ id: l, name: d }] : [];
    }).sort((l, d) => l.name.localeCompare(d.name)), o = e.area && !rt(t, e.area), { manual: s, ...a } = Ki, c = e.background, u = c?.sources?.[4], r = (l) => {
      const d = Oe["salon-rustique"].map((h, g) => g === 4 ? l : c?.sources?.[g] ?? "");
      this.changeConfig({ ...e, background: { ...c, sources: d } });
    };
    return p`
      <div class="fields">
        <details open>
        <summary>Général</summary><fieldset>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (l) => this.changeText("area", typeof l == "string" ? l : ""),
      () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(l) => this.changeText("area", N(l))}>
              <option value="">Aucune zone</option>
              ${o ? p`<option value=${e.area}>Zone indisponible</option>` : m}
              ${n.map(({ id: l, name: d }) => p`<option value=${l}>${d}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : m}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([l, d]) => this.checkbox(
      d,
      e[l] !== !1,
      (h) => this.changeConfig({ ...e, [l]: h })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Re(e)} @change=${(l) => this.changeConfig({
      ...e,
      room_icon: N(l)
    })}>${Ee(Xi)}</select>
        </label>
        ${Re(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (l) => this.changeText("area_icon", typeof l == "string" ? l.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${W(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(l) => this.changeText("area_icon", N(l).trim())}>
          </label>`
    ) : m}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${W(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(l) => this.changeText("name", l.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${W(String(e.title_size ?? 24))}
              @change=${(l) => {
      const d = l.target;
      d.value && d.reportValidity() && this.changeConfig({ ...e, title_size: d.valueAsNumber });
    }}>
          </label>
        ` : m}

        ${!e.mode && !e.band && xe(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? jt}
          @change=${(l) => this.changeConfig({
      ...e,
      presentation: N(l)
    })}>
          ${Ee(a)}
          ${e.presentation === "manual" ? p`<option value="manual">${s}</option>` : m}
        </select>` : m}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${xe(e)} @change=${(l) => {
      const d = N(l), h = e.background;
      this.changeConfig(d === "immersive" && !h?.cozy && !h?.url && !h?.scene ? { ...e, mode: d, background: { ...h, cozy: "salon" } } : { ...e, mode: d });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(l) => this.changeConfig({
      ...e,
      band: N(l)
    })}>${Ee(Yi)}</select>
        </label>
        ${xe(e) === "standard" ? p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(l) => this.changeConfig({
      ...e,
      illumination: N(l)
    })}>${Ee(Qi)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${W(String(e.illumination_intensity ?? 70))}
              @input=${(l) => this.changeConfig({
      ...e,
      illumination_intensity: l.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : m}
        ` : m}
        ${Re(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (l) => this.changeConfig({ ...e, color_icon: l })
    ) : m}
        ${xe(e) === "immersive" ? this.gallery(e) : m}
        </fieldset></details>
        <details><summary>Équipements et informations</summary><fieldset>
          ${this.equipment(e, "lighting")}
          ${this.ambient(e)}
          ${this.renderOpenings(e)}
          ${this.equipment(e, "climate")}
          ${this.renderMetric(e, ne[2])}
          ${xe(e) === "immersive" && c?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!u || this.advanced.has("fire"), (l) => {
      l ? this.advanced.add("fire") : (this.advanced.delete("fire"), r("")), this.requestUpdate();
    }, p`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      u ? [u] : [],
      !1,
      (l) => r(l?.[0] ?? ""),
      !1
    )}</fieldset>`) : m}
        </fieldset></details>
        <details><summary>Réglages avancés</summary><fieldset>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (l) => this.changeConfig({ ...e, show_more: l }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          ${e.ambient_enabled !== !1 ? [ne[0], ne[1]].map(({ field: l, key: d, label: h }) => {
      const g = e.metrics?.[d];
      if (e[l] === !1 || !U(g)) return m;
      const y = g?.mode === "icon" || !g?.mode && d === "humidity";
      return p`<strong>${h}</strong>
              ${d === "temperature" ? this.precisionSelection(g?.precision) : m}
              ${this.checkbox(`Icône · ${h}`, y, (f) => this.changeMetric(d, "mode", f ? "icon" : "value"))}
              ${y ? this.selector(
        `Icône personnalisée · ${h}`,
        { icon: {} },
        g?.icon,
        (f) => this.changeMetric(d, "icon", typeof f == "string" ? f : void 0),
        () => p`<label>Icône personnalisée · ${h}<input .value=${W(g?.icon ?? "")}
                  @change=${(f) => this.changeMetric(d, "icon", N(f))}></label>`
      ) : m}`;
    }) : m}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [on, be`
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
customElements.get(Pt) || customElements.define(Pt, Do);
customElements.get(Xe) || customElements.define(Xe, Uo);
const qi = window.customCards ??= [];
qi.some(({ type: i }) => i === Xe) || qi.push({
  type: Xe,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
