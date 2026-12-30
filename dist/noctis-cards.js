const we = {
  today: {
    tag: "noctis-weather-today-card",
    name: "Noctis Météo du jour",
    title: "Météo du jour",
    rows: 4,
    columns: 12,
    description: "Conditions, températures, prochaines heures et vigilance."
  },
  rain: {
    tag: "noctis-weather-rain-card",
    name: "Noctis Pluie dans l’heure",
    title: "Pluie dans l’heure",
    rows: 2,
    columns: 12,
    description: "Prévision de pluie Météo-France sur une frise de 60 minutes."
  },
  week: {
    tag: "noctis-weather-week-card",
    name: "Noctis Prévisions de la semaine",
    title: "Prévisions de la semaine",
    rows: 2,
    columns: 12,
    description: "Jusqu’à sept jours de prévisions de l’entité météo Home Assistant."
  }
}, an = "noctis-weather-card-editor", ia = { field: "weather_entity", label: "Entité météo", domain: "weather", role: "weather" }, At = {
  today: [
    ia,
    { field: "outdoor_temperature_entity", label: "Capteur extérieur", domain: "sensor", device_class: "temperature", role: "outdoor" },
    { field: "sun_entity", label: "Source solaire", domain: "sun", role: "sun" },
    { field: "vigilance_entity", label: "Vigilance météo", domain: "sensor", role: "vigilance" }
  ],
  rain: [{ field: "rain_entity", label: "Pluie dans l’heure (Météo-France)", domain: "sensor", device_class: "timestamp", role: "rain" }],
  week: [ia]
};
function Fo(i) {
  return i === "solid" || i === "none" ? i : "illustrated";
}
function us(i, e) {
  if (i !== "today") return { ...e, weather_background: Fo(e.weather_background) };
  const t = e.today_appearance === !0, n = t && e.weather_background === "solid";
  return {
    ...e,
    weather_background: n ? "solid" : "none",
    background_opacity: n ? e.background_opacity : void 0,
    background_blur: t ? e.background_blur : void 0
  };
}
function hs(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.max(1, Math.min(7, Math.trunc(i))) : 7;
}
const ci = globalThis, Pn = ci.ShadowRoot && (ci.ShadyCSS === void 0 || ci.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, jn = /* @__PURE__ */ Symbol(), na = /* @__PURE__ */ new WeakMap();
let ps = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== jn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Pn && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = na.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && na.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const se = (i) => new ps(typeof i == "string" ? i : i + "", void 0, jn), K = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, a, s) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + i[s + 1], i[0]);
  return new ps(t, i, jn);
}, Ho = (i, e) => {
  if (Pn) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), a = ci.litNonce;
    a !== void 0 && n.setAttribute("nonce", a), n.textContent = t.cssText, i.appendChild(n);
  }
}, aa = Pn ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return se(t);
})(i) : i;
const { is: Uo, defineProperty: Bo, getOwnPropertyDescriptor: Wo, getOwnPropertyNames: Vo, getOwnPropertySymbols: Go, getPrototypeOf: Zo } = Object, Ei = globalThis, sa = Ei.trustedTypes, Jo = sa ? sa.emptyScript : "", Ko = Ei.reactiveElementPolyfillSupport, St = (i, e) => i, sn = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Jo : null;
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
} }, ms = (i, e) => !Uo(i, e), oa = { attribute: !0, type: String, converter: sn, reflect: !1, useDefault: !1, hasChanged: ms };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Ei.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let et = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = oa) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), a = this.getPropertyDescriptor(e, n, t);
      a !== void 0 && Bo(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: a, set: s } = Wo(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: a, set(o) {
      const r = a?.call(this);
      s?.call(this, o), this.requestUpdate(e, r, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? oa;
  }
  static _$Ei() {
    if (this.hasOwnProperty(St("elementProperties"))) return;
    const e = Zo(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(St("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(St("properties"))) {
      const t = this.properties, n = [...Vo(t), ...Go(t)];
      for (const a of n) this.createProperty(a, t[a]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [n, a] of t) this.elementProperties.set(n, a);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, n] of this.elementProperties) {
      const a = this._$Eu(t, n);
      a !== void 0 && this._$Eh.set(a, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const n = new Set(e.flat(1 / 0).reverse());
      for (const a of n) t.unshift(aa(a));
    } else e !== void 0 && t.push(aa(e));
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
    return Ho(e, this.constructor.elementStyles), e;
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
    const n = this.constructor.elementProperties.get(e), a = this.constructor._$Eu(e, n);
    if (a !== void 0 && n.reflect === !0) {
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : sn).toAttribute(t, n.type);
      this._$Em = e, s == null ? this.removeAttribute(a) : this.setAttribute(a, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, a = n._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const s = n.getPropertyOptions(a), o = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : sn;
      this._$Em = a;
      const r = o.fromAttribute(t, s.type);
      this[a] = r ?? this._$Ej?.get(a) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, a = !1, s) {
    if (e !== void 0) {
      const o = this.constructor;
      if (a === !1 && (s = this[e]), n ??= o.getPropertyOptions(e), !((n.hasChanged ?? ms)(s, t) || n.useDefault && n.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: a, wrapped: s }, o) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), s !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), a === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [a, s] of this._$Ep) this[a] = s;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [a, s] of n) {
        const { wrapped: o } = s, r = this[a];
        o !== !0 || this._$AL.has(a) || r === void 0 || this.C(a, void 0, s, r);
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
et.elementStyles = [], et.shadowRootOptions = { mode: "open" }, et[St("elementProperties")] = /* @__PURE__ */ new Map(), et[St("finalized")] = /* @__PURE__ */ new Map(), Ko?.({ ReactiveElement: et }), (Ei.reactiveElementVersions ??= []).push("2.1.2");
const Ln = globalThis, ra = (i) => i, mi = Ln.trustedTypes, ca = mi ? mi.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, gs = "$lit$", Ie = `lit$${Math.random().toFixed(9).slice(2)}$`, fs = "?" + Ie, Yo = `<${fs}>`, Be = document, Nt = () => Be.createComment(""), It = (i) => i === null || typeof i != "object" && typeof i != "function", Rn = Array.isArray, Xo = (i) => Rn(i) || typeof i?.[Symbol.iterator] == "function", Fi = `[ 	
\f\r]`, $t = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, la = /-->/g, da = />/g, je = RegExp(`>|${Fi}(?:([^\\s"'>=/]+)(${Fi}*=${Fi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ua = /'/g, ha = /"/g, bs = /^(?:script|style|textarea|title)$/i, vs = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = vs(1), ot = vs(2), oe = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), pa = /* @__PURE__ */ new WeakMap(), Fe = Be.createTreeWalker(Be, 129);
function ys(i, e) {
  if (!Rn(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ca !== void 0 ? ca.createHTML(e) : e;
}
const Qo = (i, e) => {
  const t = i.length - 1, n = [];
  let a, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = $t;
  for (let r = 0; r < t; r++) {
    const c = i[r];
    let l, u, d = -1, h = 0;
    for (; h < c.length && (o.lastIndex = h, u = o.exec(c), u !== null); ) h = o.lastIndex, o === $t ? u[1] === "!--" ? o = la : u[1] !== void 0 ? o = da : u[2] !== void 0 ? (bs.test(u[2]) && (a = RegExp("</" + u[2], "g")), o = je) : u[3] !== void 0 && (o = je) : o === je ? u[0] === ">" ? (o = a ?? $t, d = -1) : u[1] === void 0 ? d = -2 : (d = o.lastIndex - u[2].length, l = u[1], o = u[3] === void 0 ? je : u[3] === '"' ? ha : ua) : o === ha || o === ua ? o = je : o === la || o === da ? o = $t : (o = je, a = void 0);
    const m = o === je && i[r + 1].startsWith("/>") ? " " : "";
    s += o === $t ? c + Yo : d >= 0 ? (n.push(l), c.slice(0, d) + gs + c.slice(d) + Ie + m) : c + Ie + (d === -2 ? r : m);
  }
  return [ys(i, s + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Dt {
  constructor({ strings: e, _$litType$: t }, n) {
    let a;
    this.parts = [];
    let s = 0, o = 0;
    const r = e.length - 1, c = this.parts, [l, u] = Qo(e, t);
    if (this.el = Dt.createElement(l, n), Fe.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (a = Fe.nextNode()) !== null && c.length < r; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const d of a.getAttributeNames()) if (d.endsWith(gs)) {
          const h = u[o++], m = a.getAttribute(d).split(Ie), b = /([.?@])?(.*)/.exec(h);
          c.push({ type: 1, index: s, name: b[2], strings: m, ctor: b[1] === "." ? tr : b[1] === "?" ? ir : b[1] === "@" ? nr : Oi }), a.removeAttribute(d);
        } else d.startsWith(Ie) && (c.push({ type: 6, index: s }), a.removeAttribute(d));
        if (bs.test(a.tagName)) {
          const d = a.textContent.split(Ie), h = d.length - 1;
          if (h > 0) {
            a.textContent = mi ? mi.emptyScript : "";
            for (let m = 0; m < h; m++) a.append(d[m], Nt()), Fe.nextNode(), c.push({ type: 2, index: ++s });
            a.append(d[h], Nt());
          }
        }
      } else if (a.nodeType === 8) if (a.data === fs) c.push({ type: 2, index: s });
      else {
        let d = -1;
        for (; (d = a.data.indexOf(Ie, d + 1)) !== -1; ) c.push({ type: 7, index: s }), d += Ie.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const n = Be.createElement("template");
    return n.innerHTML = e, n;
  }
}
function ut(i, e, t = i, n) {
  if (e === oe) return e;
  let a = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const s = It(e) ? void 0 : e._$litDirective$;
  return a?.constructor !== s && (a?._$AO?.(!1), s === void 0 ? a = void 0 : (a = new s(i), a._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = a : t._$Cl = a), a !== void 0 && (e = ut(i, a._$AS(i, e.values), a, n)), e;
}
class er {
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
    const { el: { content: t }, parts: n } = this._$AD, a = (e?.creationScope ?? Be).importNode(t, !0);
    Fe.currentNode = a;
    let s = Fe.nextNode(), o = 0, r = 0, c = n[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let l;
        c.type === 2 ? l = new gt(s, s.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(s, c.name, c.strings, this, e) : c.type === 6 && (l = new ar(s, this, e)), this._$AV.push(l), c = n[++r];
      }
      o !== c?.index && (s = Fe.nextNode(), o++);
    }
    return Fe.currentNode = Be, a;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class gt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, a) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = a, this._$Cv = a?.isConnected ?? !0;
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
    e = ut(this, e, t), It(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== oe && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Xo(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && It(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Be.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, a = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Dt.createElement(ys(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === a) this._$AH.p(t);
    else {
      const s = new er(a, this), o = s.u(this.options);
      s.p(t), this.T(o), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = pa.get(e.strings);
    return t === void 0 && pa.set(e.strings, t = new Dt(e)), t;
  }
  k(e) {
    Rn(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, a = 0;
    for (const s of e) a === t.length ? t.push(n = new gt(this.O(Nt()), this.O(Nt()), this, this.options)) : n = t[a], n._$AI(s), a++;
    a < t.length && (this._$AR(n && n._$AB.nextSibling, a), t.length = a);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = ra(e).nextSibling;
      ra(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Oi {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, a, s) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = a, this.options = s, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = g;
  }
  _$AI(e, t = this, n, a) {
    const s = this.strings;
    let o = !1;
    if (s === void 0) e = ut(this, e, t, 0), o = !It(e) || e !== this._$AH && e !== oe, o && (this._$AH = e);
    else {
      const r = e;
      let c, l;
      for (e = s[0], c = 0; c < s.length - 1; c++) l = ut(this, r[n + c], t, c), l === oe && (l = this._$AH[c]), o ||= !It(l) || l !== this._$AH[c], l === g ? e = g : e !== g && (e += (l ?? "") + s[c + 1]), this._$AH[c] = l;
    }
    o && !a && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class tr extends Oi {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class ir extends Oi {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class nr extends Oi {
  constructor(e, t, n, a, s) {
    super(e, t, n, a, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = ut(this, e, t, 0) ?? g) === oe) return;
    const n = this._$AH, a = e === g && n !== g || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, s = e !== g && (n === g || a);
    a && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ar {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ut(this, e);
  }
}
const sr = { I: gt }, or = Ln.litHtmlPolyfillSupport;
or?.(Dt, gt), (Ln.litHtmlVersions ??= []).push("3.3.3");
const rr = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let a = n._$litPart$;
  if (a === void 0) {
    const s = t?.renderBefore ?? null;
    n._$litPart$ = a = new gt(e.insertBefore(Nt(), s), s, void 0, t ?? {});
  }
  return a._$AI(i), a;
};
const Fn = globalThis;
let re = class extends et {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = rr(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return oe;
  }
};
re._$litElement$ = !0, re.finalized = !0, Fn.litElementHydrateSupport?.({ LitElement: re });
const cr = Fn.litElementPolyfillSupport;
cr?.({ LitElement: re });
(Fn.litElementVersions ??= []).push("4.2.2");
const Ke = (i) => i ?? g;
const qe = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, qi = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Ni = class {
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
const $s = "important", lr = " !" + $s, H = qi(class extends Ni {
  constructor(i) {
    if (super(i), i.type !== qe.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
      const a = e[n];
      if (a != null) {
        this.ft.add(n);
        const s = typeof a == "string" && a.endsWith(lr);
        n.includes("-") || s ? t.setProperty(n, s ? a.slice(0, -11) : a, s ? $s : "") : t[n] = a;
      }
    }
    return oe;
  }
});
const { I: dr } = sr, ma = (i) => i, ur = (i) => i.strings === void 0, ga = () => document.createComment(""), wt = (i, e, t) => {
  const n = i._$AA.parentNode, a = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const s = n.insertBefore(ga(), a), o = n.insertBefore(ga(), a);
    t = new dr(s, o, i, i.options);
  } else {
    const s = t._$AB.nextSibling, o = t._$AM, r = o !== i;
    if (r) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== o._$AU && t._$AP(c);
    }
    if (s !== a || r) {
      let c = t._$AA;
      for (; c !== s; ) {
        const l = ma(c).nextSibling;
        ma(n).insertBefore(c, a), c = l;
      }
    }
  }
  return t;
}, Le = (i, e, t = i) => (i._$AI(e, t), i), hr = {}, Hn = (i, e = hr) => i._$AH = e, pr = (i) => i._$AH, Hi = (i) => {
  i._$AR(), i._$AA.remove();
};
const Z = qi(class extends Ni {
  constructor(i) {
    if (super(i), i.type !== qe.PROPERTY && i.type !== qe.ATTRIBUTE && i.type !== qe.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!ur(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === oe || e === g) return e;
    const t = i.element, n = i.name;
    if (i.type === qe.PROPERTY) {
      if (e === t[n]) return oe;
    } else if (i.type === qe.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return oe;
    } else if (i.type === qe.ATTRIBUTE && t.getAttribute(n) === e + "") return oe;
    return Hn(i), e;
  }
});
function Ve(i) {
  if (!(typeof i != "number" || !Number.isFinite(i)))
    return Math.min(100, Math.max(0, i));
}
function mr(i, e, t = 100) {
  const n = Ve(i), a = n ?? t;
  return p`
    <label>Opacité du fond
      <input type="range" min="0" max="100" step="1" aria-label="Opacité du fond"
        aria-valuetext=${`${a} %`} .value=${Z(String(a))}
        @input=${(s) => e(s.currentTarget.valueAsNumber)}>
      <output>${a} %</output>
    </label>
    ${n === void 0 ? g : p`
      <button type="button" @click=${() => e(void 0)}>Reprendre l’opacité d’origine</button>
    `}
  `;
}
const ws = 20;
function Ii(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.min(ws, Math.max(0, i)) : 0;
}
function Mt(i) {
  return typeof i == "number" && Number.isFinite(i) && i >= 8 && i <= 32 ? i : void 0;
}
function Bt(i, e, t = 100) {
  const n = Ii(i.background_blur);
  return p`<div class="noctis-appearance">
    ${t === null ? g : mr(i.background_opacity, (a) => e("background_opacity", a), t)}
    <label>Flou d’arrière-plan
      <input type="range" min="0" max=${ws} step="1" aria-label="Flou d’arrière-plan"
        aria-valuetext=${n === 0 ? "Désactivé" : `${n} px`} .value=${Z(String(n))}
        @input=${(a) => e("background_blur", a.currentTarget.valueAsNumber)}>
      <output>${n === 0 ? "Désactivé" : `${n} px`}</output>
    </label>
    <label>Taille du texte (px)
      <input type="number" min="8" max="32" step="any" placeholder="Par défaut" data-field="text_size"
        .value=${Z(String(Mt(i.text_size) ?? ""))}
        @change=${(a) => {
    const s = a.currentTarget;
    s.reportValidity() ? e("text_size", Mt(s.valueAsNumber)) : s.value = String(Mt(i.text_size) ?? "");
  }}>
    </label>
  </div>`;
}
function q(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function T(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function rt(i, e) {
  const t = T(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Wt(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
function De(i, e) {
  i.dispatchEvent(new CustomEvent("hass-more-info", {
    detail: { entityId: e },
    bubbles: !0,
    composed: !0
  }));
}
function B(i) {
  if (!q(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
function ft(i, e, t, n, a, s) {
  return p`<ha-selector data-field=${e} .hass=${i} .label=${t} .selector=${n} .value=${a}
    .required=${!1} @value-changed=${(o) => {
    o.stopPropagation(), s(o.detail.value);
  }}></ha-selector>`;
}
const xs = {
  weather: { domain: "weather" },
  sun: { domain: "sun" },
  outdoor: { domain: "sensor", device_class: "temperature" },
  temperature: { domain: "sensor", device_class: "temperature" },
  humidity: { domain: "sensor", device_class: "humidity" },
  power: { domain: "sensor", device_class: "power" },
  rain: { domain: "sensor", device_class: "timestamp" },
  vigilance: { domain: "sensor" },
  battery: { domain: "sensor", device_class: "battery" },
  alarm: { domain: "alarm_control_panel" }
};
function _s(i) {
  return !i || i.state === "unavailable" || i.state === "unknown";
}
function ks(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
function fa(i, e) {
  const t = T(i?.entities, e.entity_id), n = t?.area_id ?? T(i?.devices, t?.device_id)?.area_id, a = T(i?.areas, n)?.name;
  return /(?:^|[^a-z])(?:exterieur|outdoor|dehors|outside|jardin|terrasse)(?:$|[^a-z])/.test(
    ks(`${a ?? ""} ${e.entity_id} ${e.attributes.friendly_name ?? ""}`)
  );
}
function gr(i) {
  const e = i.attributes.options;
  return Array.isArray(e) && ["green", "yellow", "orange", "red"].every((t) => e.includes(t)) || Object.keys(i.attributes).some((t) => /^(?:vent violent|pluie.inondation|vagues.submersion|neige.verglas)$/.test(ks(t)));
}
function fr(i, e, t) {
  const n = xs[i];
  if (!e.entity_id.startsWith(`${n.domain}.`)) return !1;
  const a = T(t?.entities, e.entity_id);
  return a?.hidden ? !1 : i === "battery" ? (e.attributes.device_class ?? a?.device_class) === "battery" && e.attributes.unit_of_measurement === "%" : i === "rain" ? Object.hasOwn(e.attributes, "forecast_time_ref") || Object.hasOwn(e.attributes, "1_hour_forecast") || e.entity_id.endsWith("_next_rain") || a?.translation_key === "next_rain" : i === "vigilance" ? gr(e) || a?.translation_key === "weather_alert" : "device_class" in n && n.device_class !== (e.attributes.device_class ?? a?.device_class) || "device_class" in n && (a?.entity_category || !a && !e.attributes.friendly_name) ? !1 : i === "outdoor" ? fa(t, e) : i === "temperature" || i === "humidity" ? !fa(t, e) : !0;
}
function zs(i, e) {
  return Object.values(i?.states ?? {}).flatMap((t) => t && fr(e, t, i) ? [t.entity_id] : []);
}
function gi(i) {
  return typeof i == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(i.trim()) ? i.trim() : void 0;
}
function Un(i, e, t, n) {
  const a = gi(e[t]);
  if (a || e.automatic_sources === !1) return a;
  const s = zs(i, n);
  return s.length === 1 ? s[0] : void 0;
}
function As(i, e, t, n = _s) {
  const a = t.flatMap(({ field: s, role: o, label: r }) => {
    if (gi(e[s])) return [];
    const c = Un(i, e, s, o);
    if (!c) return [];
    const l = T(i?.states, c);
    return [{ label: r, name: l?.attributes.friendly_name ?? c, unavailable: n(l) }];
  });
  return a.length ? p`<div class="noctis-source">
    <strong>Détections de la configuration essentielle</strong>
    ${a.map(({ label: s, name: o, unavailable: r }) => p`<small>${s} · ${o}${r ? " · indisponible" : ""}</small>`)}
  </div>` : g;
}
function li(i, e, t, n, a, s, o, r = _s) {
  const c = xs[n], l = gi(e[t]), u = zs(i, n), d = l ?? (e.automatic_sources !== !1 && u.length === 1 ? u[0] : void 0), h = [c.domain], m = ["outdoor", "temperature", "humidity", "power", "battery"].includes(n) ? [...h, "number", "input_number"] : [...h];
  l && m.push(l.split(".")[0]);
  const b = s ? { filter: [{ domain: [...new Set(m)] }] } : i?.states ? { include_entities: [.../* @__PURE__ */ new Set([...u, ...l ? [l] : []])] } : { filter: [c] }, f = T(i?.states, d), v = d && i?.states && r(f);
  return p`<div class="noctis-source">
    ${ft(i, t, a, { entity: b }, l, (A) => o(gi(A)))}
    ${!l && d ? p`<small data-auto-source=${t}>Détecté automatiquement ·
      ${f?.attributes.friendly_name ?? d}</small>` : g}
    ${v ? p`<small>Source indisponible · ${d}</small>` : g}
    ${!l && e.automatic_sources !== !1 && u.length > 1 ? p`<small>Plusieurs sources possibles. Choisissez une entité.</small>` : g}
  </div>`;
}
function Ss(i, e, t, n) {
  return p`<label class="source-option"><input type="checkbox" .checked=${i.automatic_sources !== !1}
      @change=${(a) => t(a.currentTarget.checked)}> Détecter automatiquement les sources</label>
    <label class="source-option"><input type="checkbox" .checked=${e}
      @change=${(a) => n(a.currentTarget.checked)}> Afficher les sources atypiques</label>`;
}
const ba = /* @__PURE__ */ new WeakMap();
function br(i) {
  return i !== void 0 && typeof i.subscribeMessage == "function";
}
function vr(i, e, t, n) {
  let a = ba.get(i);
  a || (a = /* @__PURE__ */ new Map(), ba.set(i, a));
  const s = `${t}:${e}`;
  let o = a.get(s);
  if (!o) {
    let r = function(k) {
      u && (v.forecast = k, c.forEach((_) => _(k)));
    };
    const c = /* @__PURE__ */ new Set();
    let l, u = !0, d = !1;
    async function h(k) {
      try {
        await k?.();
      } catch {
      }
    }
    const m = () => r(void 0), b = () => {
      d && A();
    }, v = { listeners: c, close: () => {
      u = !1, c.clear(), i.removeEventListener?.("ready", b), i.removeEventListener?.("disconnected", m), h(l);
    } };
    async function A() {
      d = !1;
      try {
        const k = await i.subscribeMessage((_) => {
          q(_) && _.type === t && r(Array.isArray(_.forecast) ? _.forecast : void 0);
        }, { type: "weather/subscribe_forecast", entity_id: e, forecast_type: t });
        u ? l = k : await h(k);
      } catch {
        d = !0, r(void 0);
      }
    }
    i.addEventListener?.("ready", b), i.addEventListener?.("disconnected", m), a.set(s, v), o = v, A();
  }
  return o.listeners.add(n), n(o.forecast), () => {
    o.listeners.delete(n), !o.listeners.size && a.get(s) === o && (a.delete(s), o.close());
  };
}
const yr = "M6 17a4 4 0 0 1-.7-8A5.2 5.2 0 0 1 15 8a4.5 4.5 0 1 1 2.5 9Z", va = "M7 17a3 3 0 0 1 0-6 4.5 4.5 0 0 1 8-1 3.6 3.6 0 1 1 1.5 7Z", xt = "M5 14a4 4 0 0 1 .5-8A5 5 0 0 1 15 5a4.5 4.5 0 0 1 3 9", $r = "M20 15.5A8.6 8.6 0 0 1 8.5 4 8.8 8.8 0 1 0 20 15.5Z", wr = "M12 13l-4 5h4l-1 4 5-6h-4Z", xr = "M2 8c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 16c3-4 5 4 8 0s5 4 8 0 4 0 4 0", ya = {
  sunny: "M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5",
  partlycloudy: va + "M4 10a3.5 3.5 0 0 1 5.5-4M7 1.5v2M2 4l1.5 1.5M1 8h1.5M11 4l1.5-1.5",
  cloudy: yr,
  rainy: xt + "M7 16l-2 4M12 16l-2 4M17 16l-2 4",
  lightning: xt + wr,
  snowy: xt + "M7 17v4m-2-2h4m8-3v4m-2-2h4m-7 2v3m-1.5-1.5h3",
  fog: xt + "M3 16h18M4 19h16M8 22h8",
  "clear-night": $r,
  "cloudy-night": va + "M8 4C8 6 9 7 11 8M8 4C5 4 3 7 4 10",
  wind: "M2 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h18a2 2 0 1 1-2 2M2 16h9a2 2 0 1 1-2 2",
  "rain-wind": xt + "M7 16l-2 3M12 16l-2 3M17 16l-2 3M21 19l-2 2",
  flood: "m5 10 7-6 7 6m-2-1v6m-10 0V9m3 6v-4h4v4M3 17q2-2 4 0t4 0 4 0 4 0 3 0m-19 3q2-2 4 0t4 0 4 0 4 0 3 0",
  cold: "M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3m-6 16 3-3 3 3m-11-8 4-1-1-4m13 5-4 1 1 4m-13-5 4 1-1 4m13-5-4-1 1-4",
  waves: xr,
  "vigilance-clear": "M12 2c3 2 6 3 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5c2 0 5-1 8-3Zm-4 10 3 3 5-6",
  vigilance: "M10.7 4.1a1.5 1.5 0 0 1 2.6 0l8 14a1.5 1.5 0 0 1-1.3 2.2H4a1.5 1.5 0 0 1-1.3-2.2ZM12 9v4m0 3h.01"
};
function _t(i, e) {
  const t = i ? ya[i] ?? ya[i.replace(/-night$/, "")] : void 0;
  return t ? e ? ot`<svg viewBox="0 0 24 24" role="img" aria-label=${e}><path d=${t} /></svg>` : ot`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${t} /></svg>` : ot`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12h8" /></svg>`;
}
const on = {
  green: "Vigilance verte",
  yellow: "Vigilance jaune",
  orange: "Vigilance orange",
  red: "Vigilance rouge"
}, $a = { green: 1, yellow: 2, orange: 3, red: 4 };
function fi(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();
}
function Bn(i) {
  if (typeof i != "string" && typeof i != "number") return;
  switch (fi(String(i)).replace(/^(?:niveau(?: de)? )?(?:vigilance |alerte )?/, "")) {
    case "1":
    case "green":
    case "vert":
    case "verte":
      return "green";
    case "2":
    case "yellow":
    case "jaune":
      return "yellow";
    case "3":
    case "orange":
      return "orange";
    case "4":
    case "red":
    case "rouge":
      return "red";
  }
}
const Ms = [
  { icon: "wind", label: "Vent violent", names: ["vent violent", "vent"] },
  { icon: "rain-wind", label: "Pluie-inondation", names: ["pluie inondation", "pluie"] },
  { icon: "lightning", label: "Orages", names: ["orages", "orage"] },
  { icon: "flood", label: "Inondation", names: ["inondation", "inondations", "crues"] },
  { icon: "snowy", label: "Neige-verglas", names: ["neige verglas", "neige"] },
  { icon: "cold", label: "Grand-froid", names: ["grand froid"] },
  { icon: "waves", label: "Vagues-submersion", names: ["vagues submersion", "vague submersion", "vagues-submersion marine"] }
];
function _r(i) {
  const e = new Map(Object.entries(i ?? {}).map(([t, n]) => [fi(t), n]));
  return Ms.map(({ names: t }) => t.map((n) => Bn(e.get(fi(n)))).find((n) => n !== void 0));
}
const Di = {
  sunny: "Ensoleillé",
  partlycloudy: "Éclaircies",
  cloudy: "Couvert",
  rainy: "Pluie de jour",
  lightning: "Orage de jour",
  snowy: "Neige de jour",
  fog: "Brume de jour",
  "clear-night": "Nuit claire",
  "cloudy-night": "Nuit nuageuse",
  "rainy-night": "Pluie de nuit",
  "lightning-night": "Orage de nuit",
  "snowy-night": "Neige de nuit",
  "fog-night": "Brume de nuit"
};
function Cs(i) {
  return typeof i == "string" && Object.hasOwn(Di, i);
}
const kr = ["sunny", "partlycloudy", "cloudy", "rainy", "lightning", "snowy", "fog"];
function zr(i) {
  return i === "clear-night" ? "sunny" : i.replace(/-night$/, "");
}
function Ar(i, e, t) {
  return t !== void 0 && t >= -90 && t <= 90 ? 0.44 + Math.max(0, Math.min(1, (t + 16) / 30)) * 0.56 : e === "below_horizon" || i?.endsWith("-night") ? 0.48 : e === "above_horizon" ? 1 : 0.88;
}
const wa = {
  sunny: { scene: "sunny", name: "Ensoleillé" },
  partlycloudy: { scene: "partlycloudy", name: "Éclaircies" },
  cloudy: { scene: "cloudy", name: "Couvert" },
  rainy: { scene: "rainy", name: "Pluvieux" },
  pouring: { scene: "rainy", name: "Pluie forte" },
  lightning: { scene: "lightning", name: "Orage" },
  "lightning-rainy": { scene: "lightning", name: "Orage et pluie" },
  snowy: { scene: "snowy", name: "Neige" },
  "snowy-rainy": { scene: "snowy", name: "Neige et pluie" },
  fog: { scene: "fog", name: "Brume" },
  hail: { scene: "snowy", name: "Grêle" },
  windy: { scene: "partlycloudy", name: "Venteux" },
  "windy-variant": { scene: "cloudy", name: "Couvert et venteux" },
  exceptional: { scene: "cloudy", name: "Conditions exceptionnelles" },
  "clear-night": { scene: "clear-night", name: "Nuit claire" }
}, Sr = {
  sunny: "clear-night",
  partlycloudy: "cloudy-night",
  cloudy: "cloudy-night",
  rainy: "rainy-night",
  lightning: "lightning-night",
  snowy: "snowy-night",
  fog: "fog-night"
};
function xa(i, e = !1) {
  if (typeof i != "string" || !Object.hasOwn(wa, i)) return;
  const { scene: t, name: n } = wa[i];
  return {
    scene: e && Sr[t] || t,
    family: zr(t),
    name: e && i === "sunny" ? Di["clear-night"] : n
  };
}
function rn(i) {
  if (typeof i != "string") return;
  const e = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.exec(i);
  if (!e) return;
  const t = Date.parse(i), [, n, a, s] = e, o = Date.parse(`${n}-${a}-${s}T00:00:00Z`);
  if (!(!Number.isFinite(t) || !Number.isFinite(o) || new Date(o).getUTCDate() !== Number(s)))
    return t;
}
function Oe(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
const _a = {
  mPa: 1e-5,
  Pa: 0.01,
  hPa: 1,
  kPa: 10,
  bar: 1e3,
  cbar: 10,
  mbar: 1,
  mmHg: 1.333223874,
  inHg: 33.863886667,
  "inH₂O": 2.4908891,
  psi: 68.94757,
  atm: 1013.25
};
function Mr(i, e) {
  const t = Oe(i);
  if (t === void 0 || typeof e != "string") return;
  const n = e.trim(), a = Object.hasOwn(_a, n) ? t * _a[n] : void 0;
  return Number.isFinite(a) ? a : void 0;
}
function ka(i) {
  const e = i?.locale?.language || "fr", t = i?.locale?.time_zone === "local" ? void 0 : i?.config?.time_zone, n = i?.locale?.time_format;
  return {
    number: new Intl.NumberFormat(e, { maximumFractionDigits: 1 }),
    hour: new Intl.DateTimeFormat(n === "system" ? void 0 : e, {
      timeZone: t,
      hour: "2-digit",
      minute: "2-digit",
      hour12: n === "12" ? !0 : n === "24" ? !1 : void 0
    }),
    weekday: new Intl.DateTimeFormat(e, { timeZone: t, weekday: "short" }),
    date: new Intl.DateTimeFormat(e, { timeZone: t, dateStyle: "long" }),
    dateKey: new Intl.DateTimeFormat("sv-SE", { timeZone: t, year: "numeric", month: "2-digit", day: "2-digit" })
  };
}
function Cr(i, e, t, n) {
  const a = n.format(t), s = /* @__PURE__ */ new Set();
  return (i ?? []).flatMap((r) => {
    if (!q(r)) return [];
    const c = rn(r.datetime);
    return c === void 0 ? [] : [{ timestamp: c, item: r }];
  }).sort((r, c) => r.timestamp - c.timestamp).filter(({ timestamp: r }) => {
    const c = e === "daily" ? n.format(r) : r;
    return (e === "daily" ? String(c) < a : r < t) || s.has(c) ? !1 : (s.add(c), !0);
  }).slice(0, e === "daily" ? 7 : 5);
}
const za = 6e4, kt = 60, Aa = [0, 5, 10, 15, 20, 25, 35, 45, 55], Ui = { 0: "Temps sec", 1: "Pluie faible", 2: "Pluie modérée", 3: "Pluie forte" };
function Tr(i) {
  if (typeof i == "string")
    switch (fi(i)) {
      case "temps sec":
        return 0;
      case "pluie faible":
        return 1;
      case "pluie moderee":
        return 2;
      case "pluie forte":
        return 3;
    }
}
function Ts(i, e, t) {
  const n = (x) => ({ status: x, intervals: [{ start: 0, end: kt }] });
  if (i === void 0 || i === "unavailable") return n("unavailable");
  const a = rn(i), s = a === void 0 ? -1 : (a - t) / za, o = s >= 0 && s < kt ? { minutes: Math.ceil(s) } : void 0, r = () => o ? { ...n("partial"), next: o } : n("unavailable");
  if (!q(e)) return r();
  const c = rn(e.forecast_time_ref);
  if (c === void 0) return r();
  const l = (t - c) / za;
  if (l < -10) return r();
  if (l >= kt) return n("expired");
  const u = e["1_hour_forecast"];
  if (!q(u)) return r();
  const d = /* @__PURE__ */ new Map();
  for (const [x, $] of Object.entries(u)) {
    const w = /^(\d{1,2})\s+min$/.exec(x.trim());
    w && Number(w[1]) < kt && d.set(Number(w[1]), Tr($));
  }
  const h = [...d.keys()].sort((x, $) => x - $), m = h.every((x) => Aa.includes(x)) ? Aa : [.../* @__PURE__ */ new Set([0, ...h])], b = m.flatMap((x, $) => {
    const w = m[$ + 1] ?? kt, y = d.get(x);
    return y === void 0 || w - x <= 10 ? [{ start: x, end: w, level: y }] : [{ start: x, end: x + 10, level: y }, { start: x + 10, end: w }];
  }), f = b.filter((x) => x.end > l), v = f.some((x) => x.level !== void 0), A = f.some((x) => x.level === void 0), k = f.find((x) => x.level !== void 0 && x.level > 0), _ = k?.level ? { level: k.level, minutes: Math.max(0, Math.ceil(k.start - l)) } : A ? o : void 0;
  return {
    status: A ? v || _ ? "partial" : "unavailable" : _ ? "rain" : "dry",
    intervals: b,
    reference: c,
    elapsed: l,
    next: _
  };
}
const Er = K`
  :host {
    display: block;
    box-sizing: border-box;
    block-size: 100%;
    min-inline-size: 0;
  }
  ha-card {
    --ink: #f1efeb;
    --muted: #c9c7c3;
    --rule: #5a5a58;
    --weather-solid: var(--ha-card-background, var(--card-background-color, #25272a));
    container-type: inline-size;
    position: relative;
    isolation: isolate;
    box-sizing: border-box;
    block-size: 100%;
    overflow: clip;
    border: 0;
    border-radius: var(--ha-card-border-radius, 12px);
    background: transparent;
    color: var(--ink);
  }
  ha-card:is([data-light-text="false"], [data-background="solid"], [data-background="none"]) {
    --ink: var(--primary-text-color, #252629);
    --muted: var(--secondary-text-color, #424346);
    --rule: var(--divider-color, #797979);
  }
  ha-card[data-background="illustrated"][data-light-text="false"] { --muted: var(--ink); }
  .weather-filter, .weather-backdrop, .weather-backdrop > *, .weather-art img {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .weather-filter {
    z-index: -2;
    backdrop-filter: blur(var(--weather-blur, 0px));
    border-radius: inherit;
  }
  .weather-backdrop {
    z-index: -1;
    overflow: hidden;
    border-radius: inherit;
    opacity: var(--weather-opacity, 1);
    background: #282a2c;
    box-shadow: inset 0 0 0 1px var(--rule);
  }
  [data-background="solid"] .weather-backdrop { background: var(--weather-solid); }
  .weather-art { overflow: hidden; }
  .weather-art img {
    inset: calc(-1 * var(--weather-blur, 0px));
    width: calc(100% + 2 * var(--weather-blur, 0px));
    height: calc(100% + 2 * var(--weather-blur, 0px));
    object-fit: cover;
    filter: brightness(var(--weather-light, .88)) saturate(.52) blur(var(--weather-blur, 0px));
    opacity: 0;
    transition: opacity .65s ease, filter .65s ease;
  }
  .weather-art img[data-active] { opacity: 1; }
  .rain .weather-art img { object-position: 65% 51%; }
  .weather-veil {
    background: linear-gradient(90deg, #1b1b1bef 0%, #1c1c1ccc 34%, #20202076 76%, #20202063);
    box-shadow: inset 0 0 0 1px #656460ad;
    border-radius: inherit;
  }
  .rain .weather-veil, .week .weather-veil { background: #1b1b1bd9; }
  @media (prefers-reduced-motion: reduce) {
    .weather-art img { transition: none; }
  }

  .content {
    position: relative;
    z-index: 1;
    display: grid;
    align-content: start;
    gap: 5px;
    box-sizing: border-box;
    block-size: 100%;
    padding: 9px 11px;
    overflow: auto;
  }
  header, .heading, .vigilance-status { display: flex; align-items: center; gap: 6px; min-inline-size: 0; }
  .heading { text-align: start; flex: 1; }
  h2, p, ol, ul { margin: 0; }
  h2 { font-size: 14px; font-weight: 680; line-height: 1.2; text-wrap: pretty; }
  .status { font-size: 11px; line-height: 1.2; color: var(--muted); }
  button {
    border: 0; padding: 0; background: none; color: inherit; font: inherit; text-align: inherit;
  }
  button:not(:disabled) { cursor: pointer; touch-action: manipulation; }
  button:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; border-radius: 4px; }
  svg {
    display: block;
    inline-size: 18px;
    block-size: 18px;
    flex: none;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.65;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .heading > svg { color: var(--ink); }
  .heading > span { min-inline-size: 0; }
  .hours, .days, .phenomena { display: grid; padding: 0; list-style: none; }
  .hours, .days { grid-template-columns: repeat(var(--forecast-count, 7), minmax(0, 1fr)); }
  .phenomena { grid-template-columns: repeat(7, minmax(0, 1fr)); }
  .hours li, .days li {
    min-inline-size: 0;
    padding: 1px 0;
  }
  .forecast-cell { display: grid; justify-items: center; align-content: start; gap: 2px; text-align: center; inline-size: 100%; }
  .days { margin-top: 2px; }
  .days li + li { border-inline-start: 1px solid var(--rule); }
  .hours time, .days time, .days small { color: var(--muted); font-size: 10px; white-space: nowrap; line-height: 1.15; }
  .days time { text-overflow: ellipsis; overflow: hidden; max-width: 100%; }
  .hours strong, .days strong { font-size: 12px; line-height: 1.1; }
  .hours svg, .days svg {
    inline-size: min(27px, 95%);
    block-size: 27px;
    color: var(--ink);
  }
  .vigilance { display: grid; gap: 4px; border-top: 1px solid var(--rule); padding-top: 4px; }
  .vigilance-status { inline-size: fit-content; font-size: 11px; font-weight: 650; color: var(--level, var(--muted)); }
  [data-light-text="false"] .vigilance-status[data-level="yellow"] { --level: #503c00; }
  [data-light-text="false"] .vigilance-status[data-level="orange"] { --level: #582500; }
  [data-light-text="false"] .vigilance-status[data-level="red"] { --level: #710b1b; }
  .vigilance-status svg { inline-size: 13px; block-size: 13px; }
  .phenomena { gap: 3px; }
  [data-level="green"] { --level: #81d1a2; }
  [data-level="yellow"] { --level: #f0d477; }
  [data-level="orange"] { --level: #f2b37b; }
  [data-level="red"] { --level: #ff8994; }
  .phenomena li { display: grid; justify-items: center; min-inline-size: 0; }
  .phenomenon {
    display: grid;
    place-items: center;
    inline-size: min(100%, 34px);
    min-block-size: 26px;
    color: var(--level, #b2b1ad);
  }
  .phenomenon svg { inline-size: 16px; block-size: 16px; }
  .rain .heading { inline-size: fit-content; }
  .rain .heading svg { inline-size: 26px; block-size: 26px; }
  .rain .content { gap: 4px; }
  .rain-window {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 3fr) minmax(0, 1fr);
    align-items: center;
    gap: 2px;
  }
  .rain-start, .rain-end { font-size: 13px; font-variant-numeric: tabular-nums; line-height: 1.1; }
  .rain-end { text-align: end; }
  .rain-note { font-size: 13px; font-weight: 650; line-height: 1.1; text-align: center; }
  .rain-note small { color: var(--muted); font-size: 10px; }
  .rain-track {
    position: relative;
    block-size: 17px;
    border-radius: 4px;
    isolation: isolate;
    background: color-mix(in srgb, var(--ink) calc(17% * var(--weather-opacity)), transparent);
  }
  .rain-segment {
    position: absolute;
    inset-inline-start: var(--start);
    inline-size: calc(var(--end) - var(--start));
    inset-block-end: 0;
    box-sizing: border-box;
    border-inline-end: 1px solid var(--rule);
    block-size: var(--bar, 100%);
    background: var(--fill);
  }
  .rain-segment[data-level="1"] { --fill: color-mix(in srgb, var(--ink) 56%, transparent); --bar: 42%; }
  .rain-segment[data-level="2"] { --fill: color-mix(in srgb, var(--ink) 76%, transparent); --bar: 70%; }
  .rain-segment[data-level="3"] { --fill: var(--ink); }
  .rain-segment[data-level="missing"] { --fill: repeating-linear-gradient(135deg, var(--rule) 0 2px, transparent 2px 6px); }
  .rain-now {
    position: absolute; inset-inline-start: var(--now); inset-block: -2px;
    border-inline-start: 1px solid var(--ink);
  }
  .rain-ticks { position: relative; min-block-size: 13px; font-size: 10px; color: var(--muted); }
  .rain-ticks time { position: absolute; inset-inline-start: var(--start); transform: translateX(-50%); white-space: nowrap; }
  .rain-ticks time::before {
    position: absolute; inset-inline-start: 50%; inset-block-start: -3px;
    block-size: 2px; border-inline-start: 1px solid currentColor; content: "";
  }
  @container (max-width: 245px) {
    .content { padding-inline: 7px; }
    .hours time, .days time, .days small { font-size: 9px; }
    .days strong { font-size: 11px; }
    .days svg, .hours svg { inline-size: min(21px, 96%); block-size: 21px; }
  }
  @container (max-width: 195px) {
    .hours time { font-size: 8px; white-space: normal; overflow-wrap: anywhere; }
    .hours strong, .days strong { font-size: clamp(8px, 6.3cqi, 11px); overflow-wrap: anywhere; }
    .rain-note { font-size: 10px; }
    .rain-note small { font-size: 9px; }
    .rain-start, .rain-end { font-size: 10px; overflow-wrap: anywhere; }
    .rain-window { grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr) minmax(0, 1fr); }
  }

  .today .content {
    grid-template-rows: 88px 82px minmax(48px, 1fr);
    gap: 0;
    padding-inline: clamp(7px, 3cqi, 15px);
  }
  .today-current {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.24fr) minmax(0, 1fr);
    gap: 0;
    align-items: stretch;
  }
  .today-group {
    position: relative;
    display: grid;
    align-content: center;
    min-inline-size: 0;
    padding-inline: clamp(2px, 1.4cqi, 7px);
    text-align: center;
  }
  .today-group + .today-group::before {
    position: absolute;
    inset-inline-start: 0;
    inset-block-start: 50%;
    transform: translateY(-50%);
    block-size: 41px;
    border-inline-start: 1px solid var(--rule);
    content: "";
  }
  .today-current :is(.condition, .outdoor-reading, .pressure) {
    display: grid;
    justify-items: center;
    align-content: center;
    min-inline-size: 0;
  }
  .today-current :is(.condition, .pressure) { min-block-size: 44px; }
  .today-current .condition { gap: 2px; }
  .today-current .condition svg {
    inline-size: min(52px, 11cqi, 100%);
    block-size: min(52px, 11cqi);
    stroke-width: 1.55;
  }
  .today-current .condition strong {
    font-size: clamp(10px, 4.8cqi, 24px);
    line-height: 1.15;
    overflow-wrap: anywhere;
  }
  .today-current small {
    color: var(--muted);
    font-size: clamp(9px, 3.2cqi, 12px);
    line-height: 1.15;
    overflow-wrap: anywhere;
  }
  .reading-value {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: baseline;
    gap: 0 .18em;
    max-inline-size: 100%;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .reading-value > span { min-inline-size: 0; }
  .outdoor-reading .reading-value {
    column-gap: .08em;
    font-size: clamp(17px, 9.5cqi, 47px);
    line-height: 1;
    font-weight: 680;
    letter-spacing: -.05em;
  }
  .outdoor-reading .reading-unit { font-size: .47em; font-weight: 560; letter-spacing: -.03em; }
  .provider-reading {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: baseline;
    align-content: center;
    gap: 1px 4px;
    min-block-size: 26px;
  }
  .provider-reading .reading-value { font-size: clamp(9px, 3.3cqi, 13px); font-weight: 580; gap: 0; }
  .today-current .pressure { gap: 2px; }
  .pressure .reading-value { font-size: clamp(10px, 3.5cqi, 17px); line-height: 1.1; }
  .pressure .reading-unit { font-size: .85em; font-weight: 560; }
  .today .test { position: absolute; inset-block-start: 3px; inset-inline-end: 8px; color: var(--muted); font-size: 9px; }
  .today .status, .today .hours { border-block-start: 1px solid var(--rule); align-items: center; }
  .today .status { display: grid; text-align: center; }
  .today .hours .forecast-cell { align-items: center; gap: 3px; }
  .today .hours time { font-size: clamp(8px, 3cqi, 12px); }
  .today .hours svg { inline-size: min(35px, 95%); block-size: clamp(18px, 11cqi, 35px); }
  .today .vigilance {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    align-content: center;
    gap: 0 clamp(7px, 2.8cqi, 14px);
    padding: 0;
  }
  .today .vigilance-status { min-block-size: 28px; font-size: 12px; font-weight: 680; }
  .today .vigilance-status svg { inline-size: 17px; block-size: 17px; }
  .today [data-level="green"] { --level: var(--ink); }
  .today[data-light-text="false"] [data-level="yellow"] { --level: #735700; }
  .today[data-light-text="false"] [data-level="orange"] { --level: #9a3e06; }
  .today[data-light-text="false"] [data-level="red"] { --level: #a41631; }
  .today .phenomena { gap: 0; }
  .today .phenomenon {
    min-block-size: 32px;
    color: var(--level, var(--muted));
    background: transparent;
    border: 0;
  }
  .today .phenomenon svg { inline-size: min(clamp(16px, 4.8cqi, 23px), 96%); block-size: clamp(16px, 4.8cqi, 23px); }
  @container (max-width: 365px) {
    .today .content { grid-template-rows: 88px 74px minmax(60px, 1fr); }
    .today .vigilance { grid-template-columns: minmax(0, 1fr); }
  }
  @container (max-width: 195px) {
    .today-current .condition strong { font-size: clamp(8px, 6cqi, 11px); }
    .today-current [data-missing-condition] .condition strong {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
    .today-current small { font-size: 9px; }
    .today-current .provider-reading small { font-size: clamp(7px, 5cqi, 9px); }
    .outdoor-reading .reading-unit { font-size: 9px; }
    .provider-reading { column-gap: 2px; }
  }
  @container (136px <= width <= 195px) {
    .today-current .provider-reading small { white-space: nowrap; }
  }

  /* Let larger labels enlarge a row inside the scrollable content, while
     preserving the historical grid and responsive sizes when unset. */
  [data-custom-text] .content {
    font-size: var(--noctis-text-size);
    overflow-wrap: anywhere;
    padding-block: 4px;
  }
  [data-custom-text] h2 { font-size: min(1.15em, max(14px, 7cqi)); }
  [data-custom-text] .status, .today[data-custom-text] .vigilance-status { font-size: 1em; }
  [data-custom-text] .rain-window { grid-template-columns: max-content minmax(0, 1fr) max-content; }
  [data-custom-text] :is(.rain-start, .rain-end, .rain-note) { font-size: min(1em, 7cqi); }
  [data-custom-text] .rain-note { text-wrap: balance; }
  [data-custom-text] .rain-note small { font-size: min(.83em, 6cqi); }
  .rain[data-custom-text] .content { gap: 3px; }
  [data-custom-text] .rain-track { block-size: 15px; }
  [data-custom-text] .rain-ticks { font-size: min(.8em, 4.5cqi); min-block-size: 1.15em; line-height: 1.15; }
  [data-custom-text] :is(.days, .hours) {
    grid-template-columns: repeat(var(--forecast-count), minmax(max-content, 1fr));
    overflow-x: auto;
    min-block-size: max-content;
    font-size: min(1em, max(11px, calc(35cqi / var(--forecast-count))));
  }
  .week[data-custom-text] .content { gap: 2px; }
  [data-custom-text] .days { margin: 0; }
  [data-custom-text] .days li { padding: 0 1px; }
  [data-custom-text] .days svg { block-size: clamp(17px, 60px - 2.2em, 27px); }
  [data-custom-text] :is(.days, .hours) .forecast-cell { gap: 1px; white-space: nowrap; }
  [data-custom-text] :is(.days, .hours) strong { font-size: 1em; }
  [data-custom-text] :is(.days, .hours) :is(time, small) {
    overflow: visible;
    font-size: .83em;
  }
  .today[data-custom-text] .content { grid-template-rows: max-content max-content minmax(max-content, 1fr); gap: 3px; }
  .today[data-custom-text] .today-current { min-block-size: 80px; }
  .today[data-custom-text] .hours .forecast-cell { min-block-size: 66px; align-content: center; }
  .today[data-custom-text] .today-group { grid-template-columns: minmax(0, 1fr); }
  .today[data-custom-text] .condition strong { font-size: min(1.45em, 5cqi); }
  .today[data-custom-text] .today-current small { font-size: min(.87em, 3.8cqi); white-space: normal; }
  .today[data-custom-text] .outdoor-reading .reading-value { font-size: min(2.8em, 9.5cqi); }
  .today[data-custom-text] .provider-reading .reading-value { font-size: min(1em, 4.2cqi); }
  .today[data-custom-text] .pressure .reading-value { font-size: min(1.16em, 4.5cqi); }
  .today[data-custom-text] .content:has(.test) { padding-block-start: 14px; }
  @container (min-width: 366px) {
    .today[data-custom-text] .vigilance { grid-template-columns: fit-content(56%) minmax(0, 1fr); }
  }
  @container (max-width: 245px) {
    [data-custom-text] .rain-window { grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr) minmax(0, 1fr); }
    [data-custom-text] .rain-start, [data-custom-text] .rain-end { font-size: min(1em, 6cqi); }
    .today[data-custom-text] .vigilance-status { font-size: min(1em, 9cqi); }
    .today[data-custom-text] .condition strong { font-size: min(1.45em, 10px); }
    .today[data-custom-text] .today-current small { font-size: min(.87em, 9px); }
    .today[data-custom-text] .outdoor-reading .reading-value { font-size: min(2.8em, 17px); }
    .today[data-custom-text] .provider-reading .reading-value,
    .today[data-custom-text] .pressure .reading-value { font-size: min(1em, 10px); }
  }
`, Ye = 6e4, Or = [10, 20, 30, 40, 50], qr = { daily: 1, hourly: 2 }, Xt = (i) => `${100 * i / 60}%`, Nr = [...At.today, ...At.rain];
function Sa(i) {
  const e = `noctis-weather-${i}.webp`;
  return new URL(e, import.meta.url).href;
}
function Ma(i, e) {
  const t = i?.attributes[e];
  return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
class Wn extends re {
  static styles = Er;
  static getConfigElement() {
    return document.createElement(an);
  }
  config = {};
  homeAssistant;
  formats = ka();
  localeKey = "";
  forecast;
  subscription;
  timer;
  setConfig(e) {
    this.config = q(e) ? e : {}, this.syncForecast(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e;
    const t = [e?.locale?.language, e?.locale?.time_format, e?.locale?.time_zone, e?.config?.time_zone].join("|");
    t !== this.localeKey && (this.formats = ka(e), this.localeKey = t), this.syncForecast(), this.requestUpdate();
  }
  getGridOptions() {
    const { rows: e, columns: t } = we[this.kind];
    return { columns: t, rows: e, min_columns: 6, min_rows: e };
  }
  getCardSize() {
    return we[this.kind].rows;
  }
  connectedCallback() {
    super.connectedCallback(), this.syncForecast(), this.refresh(), this.ownerDocument.addEventListener("visibilitychange", this.refresh);
  }
  disconnectedCallback() {
    this.clearForecast(), this.ownerDocument.removeEventListener("visibilitychange", this.refresh), window.clearTimeout(this.timer), super.disconnectedCallback();
  }
  refresh = () => {
    window.clearTimeout(this.timer), this.requestUpdate();
    const e = this.kind === "rain" ? this.source("rain_entity")?.attributes.forecast_time_ref : void 0, t = typeof e == "string" ? Date.parse(e) : 0, n = Number.isFinite(t) ? t % Ye : 0;
    this.timer = window.setTimeout(this.refresh, Ye - (Date.now() - n) % Ye);
  };
  get testMode() {
    return this.kind === "today" && this.config.weather_test === !0;
  }
  source(e) {
    const t = Nr.find((n) => n.field === e)?.role;
    return t ? T(this.homeAssistant?.states, Un(this.homeAssistant, this.config, e, t)) : void 0;
  }
  clearForecast() {
    this.subscription?.release(), this.subscription = void 0, this.forecast = void 0;
  }
  syncForecast() {
    if (!this.isConnected || this.kind === "rain") return;
    const e = this.kind === "today" ? "hourly" : "daily", t = this.source("weather_entity"), n = this.homeAssistant?.connection, a = Oe(t?.attributes.supported_features) ?? 0;
    if (this.testMode || !t || !(a & qr[e]) || !br(n)) {
      this.clearForecast();
      return;
    }
    if (this.subscription?.connection === n && this.subscription.entity === t.entity_id || (this.clearForecast(), this.homeAssistant?.connected === !1)) return;
    const s = vr(n, t.entity_id, e, (o) => {
      this.forecast = o, this.requestUpdate();
    });
    this.subscription = { entity: t.entity_id, connection: n, release: s };
  }
  action(e, t, n, a, s) {
    return n ? p`<button type="button" class=${t} aria-label=${Ke(a)}
      title=${Ke(a)} data-level=${Ke(s)} @click=${() => De(this, n.entity_id)}>${e}</button>` : p`<span class=${t} title=${Ke(a)} data-level=${Ke(s)}>${e}</span>`;
  }
  heading(e, t, n) {
    return p`<h2>${this.action(
      p`${t ? _t(t) : g}
      <span>${e}</span>`,
      "heading",
      n
    )}</h2>`;
  }
  reading(e, t, n, a, s) {
    const o = t === void 0 ? "—" : this.formats.number.format(t), r = t === void 0 ? "Indisponible" : `${o} ${n ?? ""}`.trim(), c = p`<strong class="reading-value"><span>${o}</span>
      ${t !== void 0 && n ? p`<span class="reading-unit">${n}</span>` : g}</strong>`, l = p`<small>${e}</small>`;
    return this.action(
      a === "provider-reading" ? p`${l}${c}` : p`${c}${l}`,
      a,
      s,
      `${e} · ${r}`
    );
  }
  compactTemperature(e, t) {
    const n = Oe(e);
    if (n === void 0) return "—";
    const a = !t || t.startsWith("°") ? "°" : t;
    return `${this.formats.number.format(n)}${a}`;
  }
  forecastStrip(e, t, n, a) {
    const s = e === "daily", o = s ? this.formats.weekday : this.formats.hour, r = s ? "Prévisions journalières" : "Prévisions horaires", c = !s || this.config.show_condition !== !1, l = !s || this.config.show_high !== !1, u = s && this.config.show_low !== !1, d = B(t) && this.homeAssistant?.connected !== !1 ? this.forecast : void 0, h = [
      { condition: "rainy", temperature: 12.7 },
      { condition: "rainy", temperature: 12.8 },
      { condition: "cloudy", temperature: 12.5 },
      { condition: "rainy", temperature: 12.1 },
      { condition: "partlycloudy", temperature: 11.6 }
    ].map((b, f) => ({ ...b, datetime: new Date((Math.floor(a / (60 * Ye)) + f + 1) * 60 * Ye).toISOString() })), m = Cr(this.testMode ? h : d, e, a, this.formats.dateKey).slice(0, s ? hs(this.config.forecast_days) : 5);
    return m.length ? p`<ol class=${s ? "days" : "hours"} aria-label=${r} style=${H({
      "--forecast-count": String(s ? m.length : 5)
    })}>
      ${m.map(({ timestamp: b, item: f }) => {
      const v = xa(f.condition, f.is_daytime === !1), A = o.format(b), k = this.compactTemperature(f.temperature, n), _ = this.compactTemperature(f.templow, n), x = s ? this.formats.date.format(b) : A, $ = Oe(f.temperature), w = Oe(f.templow), y = [
        x,
        c ? v?.name : void 0,
        l && $ !== void 0 ? `${s ? "Maximum " : ""}${this.formats.number.format($)} ${n ?? ""}`.trim() : void 0,
        u && w !== void 0 ? `Minimum ${this.formats.number.format(w)} ${n ?? ""}`.trim() : void 0
      ].filter(Boolean).join(" · ");
      return p`<li>${this.action(
        p`<time datetime=${String(f.datetime)}>${A}</time>
          ${c ? _t(v?.scene, v?.name) : g}
          ${l ? p`<strong class="forecast-high">${k}</strong>` : g}
          ${u ? p`<small class="forecast-low">${_}</small>` : g}`,
        "forecast-cell",
        this.testMode ? void 0 : t,
        y
      )}</li>`;
    })}
    </ol>` : p`<p class="status">${r} indisponibles</p>`;
  }
  vigilance(e) {
    const t = this.homeAssistant?.connected === !1 ? void 0 : B(e), n = Bn(t), a = _r(t ? e?.attributes : void 0), s = n ? on[n] : "Vigilance indisponible", o = (r) => r ? on[r].split(" ")[1] : "niveau indisponible";
    return p`<div class="vigilance">
      ${this.action(
      p`${_t(n === "green" ? "vigilance-clear" : "vigilance")}<span>${s}</span>`,
      "vigilance-status",
      e,
      void 0,
      n
    )}
      <ul class="phenomena" aria-label="Phénomènes de vigilance">
        ${Ms.map(({ icon: r, label: c }, l) => {
      const u = a[l];
      return p`<li>${this.action(
        p`${_t(r, e ? void 0 : c)}`,
        "phenomenon",
        e,
        `${c} · ${o(u)}`,
        u ?? "missing"
      )}</li>`;
    })}
      </ul>
    </div>`;
  }
  renderToday(e, t, n, a, s) {
    const o = this.testMode ? void 0 : this.source("outdoor_temperature_entity"), r = B(e) ? e?.attributes : void 0, c = this.testMode ? 1027.4 : Mr(r?.pressure, r?.pressure_unit), l = this.testMode && t ? Di[t] : n ?? "Conditions indisponibles";
    return p`
      <header class="today-current">
        <div class="today-group" ?data-missing-condition=${t === void 0}>
          ${this.action(p`${_t(t)}<strong>${l}</strong>`, "condition", e)}
        </div>
        <div class="today-group today-temperatures">
          ${this.reading(
      "Capteur extérieur",
      this.testMode ? 12.4 : Oe(B(o)),
      this.testMode ? "°C" : Ma(o, "unit_of_measurement"),
      "outdoor-reading",
      o
    )}
          ${this.reading(
      "Météo-France",
      this.testMode ? 12.2 : Oe(r?.temperature),
      this.testMode || a === "°C" ? "°" : a,
      "provider-reading",
      e
    )}
        </div>
        <div class="today-group">
          ${this.reading("Pression", c, "hPa", "pressure", e)}
        </div>
      </header>
      ${this.testMode ? p`<span class="test">Mode test</span>` : g}
      ${this.forecastStrip("hourly", e, a ?? (this.testMode ? "°C" : void 0), s)}
      ${this.vigilance(this.source("vigilance_entity"))}
    `;
  }
  renderRain(e, t) {
    const n = this.source("rain_entity"), a = Ts(n?.state, n?.attributes, t), s = a.next, o = {
      dry: "Temps sec",
      rain: "",
      expired: "Prévision périmée",
      partial: "Prévision incomplète",
      unavailable: "Prévision indisponible"
    }[a.status], r = s && `${s.level ? Ui[s.level] : "Pluie prévue"}${s.minutes ? ` dans ${s.minutes} min` : " maintenant"}`, c = a.intervals.map(({ start: h, end: m, level: b }) => `${h}–${m} min : ${b === void 0 ? "données manquantes" : Ui[b]}`).join(", "), l = a.elapsed !== void 0 && a.elapsed >= 0 ? Xt(a.elapsed) : void 0, u = a.reference, d = (h, m, b) => {
      if (b === void 0) return p`<span class=${m} aria-label=${`${h} indisponible`}>—</span>`;
      const f = this.formats.hour.format(b);
      return p`<time class=${m} datetime=${new Date(b).toISOString()} aria-label=${`${h} ${f}`}>${f}</time>`;
    };
    return p`
      <header>${this.heading(e, "rainy", n)}</header>
      <div class="rain-window">
        ${d("Début de la prévision", "rain-start", u)}
        <p class="rain-note" aria-live="polite">${r || o}
          ${r && o ? p`<small> · ${o}</small>` : g}
        </p>
        ${d("Fin de la prévision", "rain-end", u === void 0 ? void 0 : u + 60 * Ye)}
      </div>
      <div class="rain-track" role="img" aria-label=${c}>
        ${a.intervals.map(({ start: h, end: m, level: b }) => p`<span class="rain-segment"
          data-start=${h} data-end=${m} data-level=${b ?? "missing"}
          title=${`${h}–${m} min · ${b === void 0 ? "Données manquantes" : Ui[b]}`}
          style=${H({ "--start": Xt(h), "--end": Xt(m) })}></span>`)}
        ${l ? p`<span class="rain-now" title="Maintenant" style=${H({ "--now": l })}></span>` : g}
      </div>
      ${this.config.show_rain_ticks === !1 ? g : p`
        <div class="rain-ticks" aria-hidden="true">${Or.map((h) => p`<time datetime=${`PT${h}M`}
          style=${H({ "--start": Xt(h) })}>${h}</time>`)}</div>`}
    `;
  }
  render() {
    const { title: e } = we[this.kind], t = Date.now(), n = this.testMode || this.kind === "rain" ? void 0 : this.source("weather_entity"), a = this.testMode || this.kind === "rain" ? void 0 : this.source("sun_entity"), s = B(a), o = s ? Oe(a?.attributes.elevation) : void 0, r = xa(B(n), s === "below_horizon"), c = this.testMode ? Cs(this.config.test_scene) ? this.config.test_scene : "rainy" : r?.scene, l = Ma(n, "temperature_unit") ?? this.homeAssistant?.config?.unit_system?.temperature, u = this.kind === "today" ? this.renderToday(n, c, r?.name, l, t) : this.kind === "rain" ? this.renderRain(e, t) : p`
      ${this.heading(e, void 0, n)}
      ${this.forecastStrip("daily", n, l, t)}
    `, d = us(this.kind, this.config), h = d.weather_background, m = h === "none" ? 0 : Ve(d.background_opacity) ?? 100, b = Ii(d.background_blur), f = Mt(this.config.text_size), v = h === "illustrated";
    return p`<ha-card class=${this.kind} data-scene=${Ke(c)} data-background=${h}
      data-light-text=${v && m >= 64 || this.homeAssistant?.themes?.darkMode !== !1}
      ?data-custom-text=${f !== void 0}
      style=${H({
      "--weather-opacity": String(m / 100),
      "--noctis-text-size": f === void 0 ? void 0 : `${f}px`,
      "--weather-blur": b ? `${b}px` : void 0,
      "--weather-light": String(this.kind === "rain" ? 1 : Ar(c, s, o))
    })}>
      ${b ? p`<div class="weather-filter" aria-hidden="true"></div>` : g}
      ${h === "none" ? g : p`<div class="weather-backdrop" aria-hidden="true">
        ${v ? p`<div class="weather-art">${this.kind === "rain" ? p`<img alt="" src=${Sa("rain-leaves")} data-active>` : kr.map((A) => p`<img alt="" decoding="async" src=${Sa(A)} ?data-active=${A === r?.family}>`)}</div>
          <div class="weather-veil"></div>` : g}
      </div>`}
      <div class="content" role="group" aria-label=${e}>${u}</div>
    </ha-card>`;
  }
}
class Ir extends Wn {
  kind = "today";
  static getStubConfig() {
    return { type: `custom:${we.today.tag}` };
  }
}
class Dr extends Wn {
  kind = "rain";
  static getStubConfig() {
    return { type: `custom:${we.rain.tag}` };
  }
}
class Pr extends Wn {
  kind = "week";
  static getStubConfig() {
    return { type: `custom:${we.week.tag}` };
  }
}
const ht = qi(class extends Ni {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Hn(i), this.key = e), t;
  }
}), Bi = {
  sources: ["Appareils et capteurs", "Détection, choix manuels et sources alternatives"],
  display: ["À afficher", "Informations, libellés et ordre d’affichage"],
  appearance: ["Apparence", "Fond, décor et couleurs"],
  actions: ["Actions", "Commandes et gestes"],
  advanced: ["Avancé", "Réglages fins et options de test"],
  openings: ["Ouvertures", "Capteurs, ordre et pictogrammes"],
  equipment: ["Éclairage et chauffage", "Appareils, affichage et commandes"]
};
class Vt {
  constructor(e) {
    this.host = e;
  }
  host;
  page = "home";
  async go(e) {
    const t = this.page;
    if (this.page = e, this.host.requestUpdate(), await this.host.updateComplete, this.page !== e || !this.host.isConnected) return;
    const n = e === "home" ? `[data-editor-target="${t}"]` : ".noctis-editor-back";
    this.host.renderRoot.querySelector(n)?.focus();
  }
  render({ essentials: e, ...t }, n = Object.keys(Bi)) {
    const a = this.page, s = a === "home" ? void 0 : t[a];
    return p`<div class="noctis-editor">
      ${a !== "home" && s ? ht(a, p`
        <section class="noctis-editor-page" data-editor-page=${a} aria-labelledby="noctis-page-title">
          <button type="button" class="noctis-editor-back" @click=${() => this.go("home")}>← Accueil</button>
          <h3 id="noctis-page-title">${"fields" in s && s.title ? s.title : Bi[a][0]}</h3>
          <div class="noctis-editor-fields">${"fields" in s ? s.fields : s}</div>
        </section>`) : p`
        <section class="noctis-editor-page" data-editor-page="home" aria-labelledby="noctis-page-title">
          <h3 id="noctis-page-title">Configuration essentielle</h3>
          <div class="noctis-editor-fields">${e}</div>
          <h3 id="noctis-editor-detail-title">Réglages détaillés</h3>
          <nav aria-labelledby="noctis-editor-detail-title">
            ${n.map((o) => {
      const r = t[o];
      if (!r) return g;
      const [c, l] = Bi[o];
      return p`<button type="button" data-editor-target=${o} aria-labelledby=${`noctis-link-${o}`}
                aria-describedby=${`noctis-summary-${o}`} @click=${() => this.go(o)}>
                <span><strong id=${`noctis-link-${o}`}>${"fields" in r && r.title ? r.title : c}</strong>
                  <small id=${`noctis-summary-${o}`}>${"summary" in r ? r.summary : l}</small></span>
                <span aria-hidden="true">›</span>
              </button>`;
    })}
          </nav>
        </section>`}
    </div>`;
  }
}
const Gt = K`
  .noctis-editor { --editor-border: var(--divider-color, #64748b); --editor-focus: var(--primary-color, #9ecbff); min-inline-size: 0; }
  .noctis-editor-page, .noctis-editor-fields, .noctis-editor nav { display: grid; gap: 8px; min-inline-size: 0; }
  .noctis-editor-page { border: 1px solid var(--editor-border); border-radius: 12px; padding: 12px; }
  .noctis-editor h3 { margin: 0; font-size: 1rem; line-height: 1.4; }
  #noctis-editor-detail-title { margin-block-start: 10px; }
  .noctis-editor nav button, .noctis-editor-back {
    box-sizing: border-box; border: 1px solid var(--editor-border); border-radius: 8px;
    color: var(--primary-text-color, inherit); background: var(--secondary-background-color, transparent);
    font: inherit; min-block-size: 44px; cursor: pointer; padding: 8px 10px;
  }
  .noctis-editor nav button {
    display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center;
    gap: 8px; inline-size: 100%; text-align: start; overflow-wrap: anywhere;
  }
  .noctis-editor nav button:hover, .noctis-editor-back:hover {
    background: color-mix(in srgb, var(--editor-focus) 12%, var(--secondary-background-color, transparent));
  }
  .noctis-editor nav button small { display: block; margin-block-start: 2px; }
  .noctis-editor small { color: var(--secondary-text-color, inherit); overflow-wrap: anywhere; }
  .noctis-editor-back { justify-self: start; }
  .noctis-editor :is(button, input, select, summary, textarea):focus-visible {
    outline: 2px solid var(--editor-focus); outline-offset: 2px;
  }
  .noctis-editor :is(ha-selector, details, fieldset, label, input, select) { min-inline-size: 0; }
  .noctis-editor .source-option { display: flex; align-items: center; gap: 8px; min-block-size: 36px; }
  .noctis-source { display: grid; gap: 4px; min-inline-size: 0; }
  .noctis-appearance { display: grid; gap: 6px; }
  .noctis-appearance label { display: grid; grid-template-columns: minmax(0, 1fr) max-content; column-gap: 8px; }
  .noctis-appearance input { grid-column: 1; grid-row: 2; min-inline-size: 0; width: 100%; }
  .noctis-appearance input[type=number] {
    box-sizing: border-box; padding: 8px; font: inherit; color: var(--primary-text-color);
    border: 1px solid var(--editor-border); border-radius: 6px; background: var(--card-background-color);
  }
  .noctis-appearance output { grid-column: 2; grid-row: 2; align-self: center; font-variant-numeric: tabular-nums; }
  .noctis-appearance button { justify-self: start; }
`, jr = { illustrated: "Illustré", solid: "Uni", none: "Sans fond" }, Lr = { show_condition: "Pictogrammes", show_high: "Températures maximales", show_low: "Températures minimales" };
function Rr(i) {
  return Ts(i?.state, i?.attributes, Date.now()).status === "unavailable";
}
class Fr extends re {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [Gt, K`
    label { display: grid; gap: 4px; }
    label.check, label.source-option { display: flex; align-items: baseline; gap: 8px; }
    select { font: inherit; color: var(--primary-text-color); background: var(--card-background-color); padding: 6px; }
  `];
  navigation = new Vt(this);
  atypical = !1;
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    n.type === `custom:${we.today.tag}` && ["weather_background", "background_opacity", "background_blur"].includes(e) && (n.today_appearance !== !0 && (n.today_appearance = !0, n.weather_background = "none", delete n.background_opacity, delete n.background_blur), e === "background_opacity" && (n.weather_background = t === void 0 ? "none" : "solid"), e === "weather_background" && delete n.background_opacity), t === void 0 ? delete n[e] : n[e] = t, this.config = n, Wt(this, n);
  }
  checkbox(e, t, n) {
    return p`<label class="check"><input type="checkbox" data-field=${e} .checked=${n}
      @change=${(a) => this.updateConfig(e, a.currentTarget.checked)}>${t}</label>`;
  }
  render() {
    const e = this.config, t = e && Object.keys(we).find((h) => e.type === `custom:${we[h].tag}`);
    if (!e || !t) return g;
    const n = hs(e.forecast_days), a = Cs(e.test_scene) ? e.test_scene : "rainy", s = us(t, e), o = t === "today" ? { none: "Sans fond", solid: "Uni" } : jr, r = s.weather_background === "none" ? t === "today" ? 0 : null : 100, [c, l] = t === "today" ? [At.today.slice(0, 2), At.today.slice(2)] : [At[t], []], u = t === "rain" ? Rr : void 0, d = ({ field: h, label: m, role: b }) => li(this.hass, e, h, b, m, this.atypical, (f) => this.updateConfig(h, f), u);
    return this.navigation.render({
      essentials: p`${c.map(d)}
        ${t === "week" ? p`
        <label>Nombre de jours <select data-field="forecast_days" @change=${(h) => this.updateConfig("forecast_days", Number(h.currentTarget.value))}>
          ${[1, 2, 3, 4, 5, 6, 7].map((h) => p`<option value=${h} ?selected=${h === n}>${h}</option>`)}
        </select></label>` : g}`,
      sources: { summary: t === "today" ? "Vigilance, soleil et détection" : "Détection et choix atypiques", fields: p`
        ${l.map(d)}
        ${Ss(
        e,
        this.atypical,
        (h) => this.updateConfig("automatic_sources", h),
        (h) => {
          this.atypical = h, this.requestUpdate();
        }
      )}
        ${As(this.hass, e, c, u)}
      ` },
      display: t === "week" ? { summary: "Pictogrammes et températures min./max.", fields: p`
        ${Object.entries(Lr).map(([h, m]) => this.checkbox(h, m, e[h] !== !1))}
      ` } : t === "rain" ? {
        summary: "Repères de la frise",
        fields: this.checkbox("show_rain_ticks", "Afficher les repères en minutes", e.show_rain_ticks !== !1)
      } : void 0,
      appearance: { summary: "Fond, opacité, flou et taille du texte", fields: p`
        <label>Fond <select data-field="weather_background" @change=${(h) => this.updateConfig("weather_background", h.currentTarget.value)}>
          ${Object.entries(o).map(([h, m]) => p`<option value=${h}
            ?selected=${h === s.weather_background}>${m}</option>`)}
        </select></label>
        ${Bt(s, (h, m) => this.updateConfig(h, m), r)}
      ` },
      advanced: t === "today" ? { summary: "Simulation des conditions météo", fields: p`
        ${this.checkbox("weather_test", "Mode de test temporaire (données fictives)", e.weather_test === !0)}
        ${e.weather_test === !0 ? p`
          <label>Condition météo de test <select data-field="test_scene" @change=${(h) => this.updateConfig("test_scene", h.currentTarget.value)}>
            ${Object.entries(Di).map(([h, m]) => p`<option value=${h} ?selected=${h === a}>${m}</option>`)}
          </select></label>
          <small>La vigilance reste celle du capteur Home Assistant.</small>
        ` : g}
      ` } : void 0
    });
  }
}
const pt = "noctis-header-card", cn = "noctis-header-card-editor";
function ln(i) {
  return i === "yellow" ? "yellow" : "orange";
}
function Hr(i, e) {
  const t = bi(e, i, "weather_alert_entity", "vigilance"), n = B(T(e?.states, t)), a = Bn(n), s = ln(i.weather_alert_threshold);
  if (!(!t || !a || $a[a] < $a[s]))
    return { entity: t, level: a, message: on[a], icon: "mdi:alert-outline" };
}
const Ca = [
  { key: "temperature_entity", label: "Température intérieure", role: "temperature" },
  { key: "humidity_entity", label: "Humidité intérieure", role: "humidity" },
  { key: "power_entity", label: "Puissance électrique", role: "power" },
  { key: "alarm_entity", label: "Alarme Somfy", role: "alarm" }
];
function bi(i, e, t, n) {
  return Un(i, { ...e, automatic_sources: e.automatic_sources === !0 }, t, n);
}
const Ur = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function vi(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function dn(i) {
  return typeof i == "string" && /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(i) ? i : void 0;
}
function Br(i, e) {
  const t = `${e ?? ""} ${i}`;
  return /courrier|mailbox|(?:^|_)mail(?:_|\s)|lettre/i.test(t) ? "mdi:mailbox-outline" : /lave.linge|s.che.linge|buanderie|washer|dryer|lessive/i.test(t) ? "mdi:washing-machine" : /portail|gate/i.test(t) ? "mdi:gate" : /imprimante|printer/i.test(t) ? "mdi:printer-outline" : "mdi:bell-outline";
}
function Vn(i) {
  const e = q(i) ? i : {}, t = e.entity_id ?? e.entity, n = Array.isArray(t) && t.length === 1 ? t[0] : t, a = typeof n == "string" && n.trim() || void 0;
  if (e.condition === "numeric_state") {
    const r = Object.hasOwn(e, "above") ? "above" : "below", c = e[r];
    return { entity: a, operator: r, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const s = Object.hasOwn(e, "state_not") ? "state_not" : "state", o = e[s];
  return { entity: a, operator: s, value: typeof o == "string" ? o : "" };
}
function Wr(i, e) {
  const t = i.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(i, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((d) => Object.hasOwn(i, d)).length !== 1) return !1;
  const { entity: a, operator: s, value: o } = Vn(i);
  if (!o.trim()) return !1;
  const r = T(e?.states, a);
  if (s === "state") return r?.state === o;
  const c = B(r);
  if (c === void 0) return !1;
  if (s === "state_not") return c !== o;
  const l = vi(c), u = vi(o);
  return l === void 0 || u === void 0 ? !1 : s === "above" ? l > u : l < u;
}
function Vr(i, e) {
  return Array.isArray(i) ? i.flatMap((t) => {
    if (!q(t) || typeof t.message != "string" || !q(t.condition)) return [];
    const n = t.message.trim();
    return n && Wr(t.condition, e) ? [{
      message: n,
      icon: dn(t.icon) ?? Br(n, Vn(t.condition).entity)
    }] : [];
  }) : [];
}
function Pt(i, e, t, n, a) {
  const s = Mt(a), o = Ve(t), r = Ii(n);
  return p`
    <ha-card ?data-text-size=${s !== void 0} ?data-background-opacity=${o !== void 0} ?data-background-blur=${r > 0} style=${H({
    "--noctis-text-size": s === void 0 ? void 0 : `${s}px`,
    "--noctis-background-opacity": o === void 0 ? void 0 : `${o}%`,
    "--noctis-background-blur": r > 0 ? `${r}px` : void 0
  })}>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Pi = K`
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

  ha-card[data-background-opacity] {
    background: color-mix(in srgb, var(--noctis-surface) var(--noctis-background-opacity), transparent);
  }

  ha-card[data-background-opacity] .viewport {
    border-color: color-mix(in srgb, var(--noctis-border) var(--noctis-background-opacity), transparent);
  }

  ha-card[data-background-blur] .viewport {
    backdrop-filter: blur(var(--noctis-background-blur));
  }
`, Gr = {
  temperature: ["#365a70", "#40624c", "#8b493b"],
  humidity: ["#79552f", "#39695f", "#704986"],
  humidityAccent: "#684977"
}, Zr = {
  temperature: ["#a6c1d5", "#a9c5a7", "#e2a594"],
  humidity: ["#d4b68a", "#91c7bc", "#c5a5db"],
  humidityAccent: "#c9acd7"
};
function Gn(i) {
  return i ? Gr : Zr;
}
const yi = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function di(i, e) {
  const t = i.profile ?? "custom", [, n, a] = yi[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? a] : [n, a];
}
function Es(i, e) {
  return Gn(e)[i];
}
function Os(i, e, t) {
  const n = di(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((a) => Number((a * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((a) => Number((a + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function Jr(i, e, t, n, a) {
  const s = Number(t), o = Os(i, e, n);
  if (!(!t.trim() || !Number.isFinite(s) || !o))
    return Es(e, a)[s < o[0] - 1e-9 ? 0 : s > o[1] + 1e-9 ? 2 : 1];
}
function Kr(i, e, t, n) {
  const a = Os(i, e, t.unit);
  if (!a) return;
  const [s, o] = a.map((u, d) => u < t.lo - 1e-9 || !d && u <= t.lo + 1e-9 ? 1 : u > t.hi + 1e-9 || d && u >= t.hi - 1e-9 ? 0 : 0.5 - (u - t.middle) / t.range * 0.68), [r, c, l] = Es(e, n);
  return [{ offset: o, color: l }, { offset: o, color: c }, { offset: s, color: c }, { offset: s, color: r }];
}
const qs = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Ns = { card: "Toute la carte", indicators: "Derrière les informations" }, Is = { overlay: "Superposées", split: "Haut et bas" }, Ds = 40;
function Ps(i, e, t) {
  return i === !1 && (!e || (Ve(t) ?? 100) <= Ds);
}
function Yr(i) {
  const { temperature: e, humidityAccent: t } = Gn(i);
  return { temperature: e[1], humidity: t };
}
function Xr(i) {
  if (i !== void 0) {
    if (!q(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(qs, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(yi, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(Ns, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(Is, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function js(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function Ls(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function Qr(i, e, t, n, a) {
  const s = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (u, d, h) => `${(Number(d) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [o, r] = s.slice(s.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: s, x: o, y: r };
  const c = a.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const u of s.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", u);
    const d = c.getTotalLength(), h = Math.min(120, Math.floor(d / 8));
    if (!h) {
      l.push(u);
      continue;
    }
    for (let m = 0; m < h; m++) {
      const b = c.getPointAtLength((m + 0.5) * d / h);
      l.push(Ls(b.x, b.y, 1.35));
    }
  }
  return { trace: l.join(""), x: o, y: r };
}
function ec(i, e, t, n, a, s) {
  const o = n * 36e5, r = t - o, c = [];
  let l = [], u = -1 / 0;
  for (const v of i) {
    if (!q(v) || typeof v.lu != "number" || !Number.isFinite(v.lu)) return "";
    const A = v.lu * 1e3;
    if (A <= u || A > t + 1) return "";
    u = A;
    const k = typeof v.s == "string" && v.s.trim() ? Number(v.s) : NaN;
    if (!Number.isFinite(k) || !q(v.a) || v.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || c.push(l), A <= r && (l.length = 0), l.push([Math.max(r, A), k]);
  }
  l.length && l.at(-1)[1] === a && u < t && l.push([t, a]);
  const d = c.filter((v) => v.length > 1).slice(-48);
  if (!d.length) return "";
  let h = 1 / 0, m = -1 / 0;
  for (const v of d) for (const [, A] of v)
    h = Math.min(h, A), m = Math.max(m, A);
  const b = Math.max(m - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  s?.({ middle: (h + m) / 2, range: b, unit: e, lo: h, hi: m });
  const f = Math.floor(144 / d.length);
  return d.map((v) => {
    const A = Math.min(v.length, f), k = Array.from({ length: A }, ($, w) => {
      const [y, S] = v[Math.round(w * (v.length - 1) / (A - 1))], z = Math.round((y - r) / o * 1e4) / 10, M = Math.round(500 - (S - (h + m) / 2) / b * 680) / 10;
      return { x: z, y: M };
    }), _ = ($) => {
      const w = k[$], y = k[$ + 1];
      return w && y && w.x < y.x ? (y.y - w.y) / (y.x - w.x) : 0;
    }, x = ($) => {
      const w = _($ - 1), y = _($);
      return w * y > 0 ? Math.sign(w) * Math.min(Math.abs(w), Math.abs(y)) : 0;
    };
    return k.map(({ x: $, y: w }, y) => {
      if (!y) return `M${$} ${w}`;
      const S = k[y - 1], z = ($ - S.x) / 3;
      return `C${(S.x + z).toFixed(2)} ${(S.y + z * x(y - 1)).toFixed(2)} ${($ - z).toFixed(2)} ${(w - z * x(y)).toFixed(2)} ${$} ${w}`;
    }).join("");
  }).join("");
}
const ji = 6e4, tc = 120 * ji, $i = 5 * ji, Rs = 5 * ji, un = 1440 * ji, Ta = /* @__PURE__ */ new WeakMap();
function Ea(i, e) {
  let t = Ta.get(i);
  t || Ta.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function ui(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return q(e) && e.readyState === 1 ? e : void 0;
}
function Oa(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), a = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(a <= i.gap)) {
    i.gap = a, i.reads.clear();
    for (const s of i.listeners) s();
  }
}
function ic(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const a = [];
  let s = [];
  const o = Math.ceil(i.length / 2048);
  let r = !1, c = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const u = i[l];
    if (!q(u) || typeof u.lu != "number" || !Number.isFinite(u.lu)) return { points: [], baseline: [] };
    const d = u.lu * 1e3;
    if (d <= c || d > t + 1) return { points: [], baseline: [] };
    if (c = d, d <= n) continue;
    q(u.a) && u.a.unit_of_measurement === e && ye(u.s) !== void 0 ? d <= t - $i ? s[0] = u : s.push(u) : (s = [], r = !0), (!l || l % o === 0 || l === i.length - 1) && (a.push(r ? { lu: u.lu } : u), r = !1);
  }
  return { points: a, baseline: s };
}
function nc(i, e) {
  const { id: t, unit: n, sensor: { reads: a, gap: s } } = i, o = a.get(n), r = o && o.transport === e && o.gap === s && o.expires > Date.now() ? o : void 0, c = r?.end ?? Date.now(), l = i.hours || 2;
  if (r && (!r.started || r.hours >= l))
    return r.hours = Math.max(l, r.hours), r;
  let u = 1 / 0;
  const d = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!h.readers || i.sensor.gap !== s || ui(i.session) !== e)
      return a.get(n) === h && (r && r.expires > Date.now() ? a.set(n, r) : a.delete(n)), { points: [], baseline: [] };
    h.started = !0;
    const m = h.hours * 36e5, b = c - (r?.hours ?? 0) * 36e5, f = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(c - m).toISOString(),
      end_time: new Date(b).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), v = q(f) ? T(f, t) : void 0, A = ic(Array.isArray(v) ? v : [], n, b, s);
    if (!r) return A;
    const k = await r.entries;
    if (!k.points.length) {
      const w = A.points.filter((y) => q(y) && typeof y.lu == "number" && y.lu < b / 1e3);
      return w.length && w.push({ lu: b / 1e3 }), { points: w, baseline: [] };
    }
    const _ = k.points[0], x = q(_) && typeof _.lu == "number" ? _.lu : b / 1e3, $ = A.points.filter((w) => q(w) && typeof w.lu == "number" && w.lu < Math.min(x, b / 1e3));
    return x * 1e3 > b + 1 && $.push({ lu: b / 1e3 }), { points: $.concat(k.points), baseline: k.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((m) => (u = Date.now() + Rs, h.started && setTimeout(() => {
    a.get(n) === h && a.delete(n);
  }, Math.max(0, h.expires - Date.now())), m)), h = {
    transport: e,
    gap: s,
    end: c,
    hours: l,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return r?.expires ?? u;
    },
    entries: d,
    deadline: r?.deadline ?? d.then(() => u),
    paths: /* @__PURE__ */ new Map()
  };
  return a.set(n, h), h;
}
function ye(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function ac(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function Fs(i, e, t, n = NaN) {
  const a = Number.isFinite(n) && n <= i && e === t;
  return i + (a ? un : tc);
}
function sc(i, e, t, n, a) {
  let s, o = -1 / 0;
  for (const l of i) {
    if (!q(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const u = l.lu * 1e3;
    if (u > n || u <= o) return;
    o = u;
    const d = q(l.a) && l.a.unit_of_measurement === e ? ye(l.s) : void 0;
    (d === void 0 || u <= n - $i) && (s = n <= Fs(u, d, t, a) ? d : void 0);
  }
  if (s === void 0) return;
  const r = t - s, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < c ? "steady" : r > 0 ? "up" : "down";
}
class wi {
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
  sync(e, t, n = 0, a = !0) {
    const s = T(e?.states, t), o = s?.attributes.unit_of_measurement, r = this.source, c = e?.callWS, l = e?.connection ?? c, u = l && ui(l), d = !!c && e?.connected !== !1 && !!u;
    if (r) {
      const h = T(e?.states, r.id), m = h?.attributes.unit_of_measurement, b = (d || h) && ye(B(h)) === void 0, f = (d || typeof m == "string") && m !== r.unit;
      (b || f) && Oa(r.sensor, b ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else l && t && s && ye(B(s)) === void 0 && Oa(Ea(l, t), s.last_changed ?? s.last_updated);
    if (!t || !e || !l || !u || !d || typeof o != "string" || !o || ye(B(s)) === void 0) {
      this.reset(), this.publish(void 0, t ? d ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== o || r.session !== l || r.transport !== u || r.hours !== n || r.trend !== a) {
      this.reset();
      const h = Ea(l, t), m = { id: t, unit: o, session: l, transport: u, sensor: h, hass: e, hours: n, trend: a, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, h.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const h = r.hass.states?.[t] !== s;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const m = Date.parse(s?.last_updated ?? s?.last_changed ?? "");
        if (m > r.sensor.gap || !Number.isFinite(m) && h) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const m = Date.parse(s?.last_changed ?? s?.last_updated ?? "");
        (!Number.isFinite(m) || m <= r.read.end) && this.updatePath(r);
      }
      h && a && this.updateDirection(r);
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
    const t = ui(e.session);
    if (!t) return;
    const n = nc(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((s) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, s - Date.now())));
    });
    const a = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== ui(e.session))) {
      if (a.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * Rs) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = a, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const a = e.sensor.gap, s = e.hass.states?.[e.id], o = t.points.at(-1), r = Date.parse(s?.last_changed ?? s?.last_updated ?? ""), c = q(o) && typeof o.lu == "number" && r <= o.lu * 1e3 + 1 && ye(o.s) === ye(B(s));
    e.extended = c;
    const l = `${e.hours}:${c}:${a}:${e.unit}`;
    if (!n.paths.has(l)) {
      const h = a === -1 / 0 ? t.points : t.points.filter((f) => q(f) && typeof f.lu == "number" && f.lu * 1e3 > a);
      let m;
      const b = ec(
        h,
        e.unit,
        n.end,
        e.hours,
        c ? ye(B(s)) : void 0,
        (f) => {
          m = f;
        }
      );
      n.paths.set(l, { path: b, scale: m });
    }
    const { path: u, scale: d } = n.paths.get(l);
    (u !== this.path || d !== this.scale) && (this.path = u, this.scale = d, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = T(e.hass.states, e.id), n = ye(B(t));
    if (!e.batch) return;
    const a = t?.last_changed ?? t?.last_updated, s = t?.last_updated ?? t?.last_changed, o = Date.parse(a ?? ""), r = ac(a, o), c = Date.parse(s ?? ""), l = Date.now(), u = c < l - un, d = o > l || c > l || o > c || a !== void 0 && !Number.isFinite(o) || s !== void 0 && !Number.isFinite(c), h = e.sensor.gap, m = e.batch.baseline;
    let b = 0, f = m.length;
    for (; b < f; ) {
      const S = Math.floor((b + f) / 2), z = m[S];
      q(z) && typeof z.lu == "number" && z.lu * 1e3 <= l - $i ? b = S + 1 : f = S;
    }
    const v = m[b - 1], A = q(v) && typeof v.lu == "number" ? v.lu * 1e3 : -1 / 0, k = n !== void 0 && !u && !d && !(c <= h), _ = !k || A <= h ? void 0 : sc([v], e.unit, n, l, r);
    this.publish(_, _ ? "" : u ? "Mesure périmée." : d ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const x = m[b], $ = q(x) && typeof x.lu == "number" ? x.lu * 1e3 + $i : 1 / 0, w = _ && n !== void 0 && q(v) ? Math.floor(Fs(A, ye(v.s), n, r)) + 1 : 1 / 0, y = Math.min($, w, Number.isFinite(c) ? c + un + 1 : 1 / 0);
    k && y > l && Number.isFinite(y) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(y - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const oc = /* @__PURE__ */ new Map([
  ["nW", -9],
  ["µW", -6],
  ["μW", -6],
  ["uW", -6],
  ["mW", -3],
  ["W", 0],
  ["kW", 3],
  ["MW", 6],
  ["GW", 9],
  ["TW", 12]
]);
function rc(i, e) {
  const [t, n = "0"] = String(i).split("e");
  return +`${t}e${Number(n) + e}`;
}
function qa(i) {
  const e = i?.locale?.language || "fr", t = i?.locale?.time_format, n = i?.locale?.time_zone === "server" ? i.config?.time_zone : void 0, a = t === "12" || t !== "24" && new Intl.DateTimeFormat(t === "system" ? void 0 : e, { hour: "numeric" }).resolvedOptions().hour12;
  return {
    clock: new Intl.DateTimeFormat(e, {
      hour: a ? "numeric" : "2-digit",
      minute: "2-digit",
      hourCycle: a ? "h12" : "h23",
      timeZone: n
    }),
    date: new Intl.DateTimeFormat(e, { weekday: "short", day: "numeric", month: "short", timeZone: n }),
    temperature: new Intl.NumberFormat(e, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    measure: new Intl.NumberFormat(e, { maximumFractionDigits: 1 }),
    watts: new Intl.NumberFormat(e, { maximumFractionDigits: 0 })
  };
}
function cc(i, e) {
  if (typeof e != "string" || i?.connected === !1) return;
  const t = T(i?.states, e), n = B(t);
  if (t?.attributes.unit_of_measurement !== "%" || !n || !/^\d+(?:\.\d+)?$/.test(n.trim())) return;
  const a = Number(n);
  return a <= 100 ? a : void 0;
}
function lc(i, e, t, n, a) {
  const s = T(i?.states, typeof e == "string" ? e : void 0), o = vi(B(s));
  if (o === void 0) return;
  const r = s?.attributes.unit_of_measurement, c = typeof r == "string" && r.trim() ? r.trim() : n, l = a ? oc.get(c) : void 0, u = l ? rc(o, l) : o;
  return Number.isFinite(u) ? {
    value: (a ?? t).format(u),
    unit: l === void 0 ? c : "W"
  } : void 0;
}
const dc = {
  night: { label: "Nuit", icon: "mdi:shield-moon-outline" },
  armed: { label: "Normale", icon: "mdi:shield-check-outline" },
  disarmed: { label: "Désactivée", icon: "mdi:shield-off-outline" },
  triggered: { label: "Déclenchée", icon: "mdi:shield-alert-outline" },
  pending: { label: "Transition", icon: "mdi:shield-sync-outline" },
  unavailable: { label: "Indisponible", icon: "mdi:shield-question-outline" }
};
function uc(i, e) {
  const t = B(T(i?.states, typeof e == "string" ? e : void 0));
  let n = "unavailable";
  switch (t) {
    case "armed_night":
      n = "night";
      break;
    case "armed_home":
    case "armed_away":
    case "armed_vacation":
    case "armed_custom_bypass":
      n = "armed";
      break;
    case "disarmed":
      n = "disarmed";
      break;
    case "triggered":
      n = "triggered";
      break;
    case "arming":
    case "disarming":
    case "pending":
      n = "pending";
      break;
  }
  return { status: n, ...dc[n] };
}
const hn = "alarm_control_panel", hc = 350, pc = 550, mc = 10, jt = {
  none: { label: "Aucune action" },
  arm_night: { label: "Armer en mode nuit", state: "armed_night", feature: 4 },
  disarm: { label: "Désarmer", state: "disarmed", feature: 0 },
  arm_away: { label: "Armer en mode normal", state: "armed_away", feature: 2 },
  arm_home: { label: "Armer en mode présence", state: "armed_home", feature: 1 },
  arm_vacation: { label: "Armer en mode vacances", state: "armed_vacation", feature: 32 },
  arm_custom_bypass: { label: "Armer en mode personnalisé", state: "armed_custom_bypass", feature: 16 }
}, Lt = {
  tap: { label: "Appui simple", defaultAction: "arm_night" },
  double_tap: { label: "Double appui", defaultAction: "disarm" },
  hold: { label: "Maintien", defaultAction: "arm_away" }
};
function pn(i, e) {
  if (i === void 0 || q(i) && !Object.hasOwn(i, e))
    return Lt[e].defaultAction;
  const t = q(i) ? i[e] : void 0;
  return typeof t == "string" && Object.hasOwn(jt, t) ? t : "none";
}
function Hs(i) {
  for (let e = i; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function Wi(i, e) {
  const t = e.alarm_entity;
  if (typeof t != "string" || !/^alarm_control_panel\.[a-z0-9_]+$/.test(t)) return;
  const n = T(i?.states, t);
  return n?.entity_id === t ? n : void 0;
}
function Na(i, e, t) {
  if (!e || !i?.callService || i.connected === !1) return !1;
  const n = B(e), { feature: a, state: s } = jt[t], o = e.attributes.supported_features, r = i.services?.[hn];
  return !n || n === s || T(r, `alarm_${t}`) == null ? !1 : n === "triggered" || n === "pending" ? t === "disarm" : n !== "disarmed" && !Object.values(jt).some((c) => "state" in c && c.state === n) ? !1 : a === 0 || typeof o == "number" && Number.isInteger(o) && o >= 0 && (o & a) !== 0;
}
function gc(i, e) {
  const { code_format: t, code_arm_required: n } = i.attributes;
  return e === "disarm" ? t != null : n === !0 || t != null && n !== !1;
}
function Vi(i, e) {
  return i.id === e.id && i.state === e.state && i.changed === e.changed && i.connection === e.connection && i.config === e.config && i.services === e.services && i.features === e.features && i.codeFormat === e.codeFormat && i.codeArmRequired === e.codeArmRequired;
}
class fc {
  constructor(e, t) {
    this.host = e, this.context = t;
  }
  host;
  context;
  press;
  pending;
  sending = !1;
  cancel() {
    this.press = void 0, this.cancelPending();
  }
  update() {
    const e = this.press?.ticket ?? this.pending?.ticket;
    if (!e) return;
    const t = this.ticket(this.context());
    (!t || !Vi(e, t)) && this.cancel();
  }
  cancelPending() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  blocked(e) {
    return e || !this.host.isConnected || this.host.ownerDocument.hidden || Hs(this.host);
  }
  ticket(e, t = Wi(e.hass, e.config)) {
    const { hass: n, config: a, readOnly: s } = e, o = n?.services?.[hn];
    if (!(this.blocked(s) || this.sending || !t || !B(t) || !n?.callService || n.connected === !1 || !o))
      return {
        id: t.entity_id,
        state: t.state,
        changed: t.last_changed,
        connection: n.connection,
        config: a,
        services: Object.keys(o).filter((r) => o[r] != null).sort().join(" "),
        features: t.attributes.supported_features,
        codeFormat: t.attributes.code_format,
        codeArmRequired: t.attributes.code_arm_required
      };
  }
  begin(e, t) {
    if (this.press) {
      this.cancel();
      return;
    }
    const n = this.ticket(this.context()), a = this.pending;
    this.cancelPending(), !(!n || a && (a.input !== e || !Vi(a.ticket, n))) && (this.press = { ticket: n, input: e, started: performance.now(), double: a !== void 0, origin: t });
  }
  finish(e) {
    const t = this.press;
    if (this.press = void 0, !(!t || t.input !== e))
      if (performance.now() - t.started >= pc)
        this.run("hold", t.ticket);
      else if (t.double)
        this.run("double_tap", t.ticket);
      else {
        const { ticket: n } = t;
        this.pending = { ticket: n, input: e, timer: setTimeout(() => {
          this.pending = void 0, this.run("tap", n);
        }, hc) };
      }
  }
  async run(e, t) {
    const n = this.context(), a = Wi(n.hass, n.config), s = this.ticket(n, a), { hass: o, config: r } = n, c = pn(r.alarm_actions, e);
    if (!(!s || !a || !o?.callService || !Vi(s, t) || c === "none" || !Na(o, a, c))) {
      if (gc(a, c)) {
        De(this.host, s.id);
        return;
      }
      this.sending = !0;
      try {
        await o.callService(hn, `alarm_${c}`, {}, { entity_id: s.id }, !0);
      } catch {
      } finally {
        this.sending = !1;
      }
    }
  }
  pointerDown = (e) => {
    if (e.isTrusted) {
      if (!e.isPrimary || e.button !== 0) {
        this.cancel();
        return;
      }
      this.begin(`pointer:${e.pointerType}`, { x: e.clientX, y: e.clientY }), this.press && e.currentTarget.setPointerCapture(e.pointerId);
    }
  };
  pointerMove = (e) => {
    const t = this.press?.origin;
    t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > mc && this.cancel();
  };
  pointerUp = (e) => {
    !e.isTrusted || !e.isPrimary || e.button !== 0 || (this.pointerMove(e), this.finish(`pointer:${e.pointerType}`));
  };
  keyboardDown = (e) => {
    if (e.isTrusted) {
      if (e.key === "Escape" || e.ctrlKey || e.metaKey || e.altKey) {
        this.cancel();
        return;
      }
      e.key !== "Enter" && e.key !== " " || (e.preventDefault(), e.repeat || this.begin(e.key));
    }
  };
  keyboardUp = (e) => {
    !e.isTrusted || e.key !== "Enter" && e.key !== " " || (e.preventDefault(), this.finish(e.key));
  };
  click = (e) => {
    e.stopPropagation(), e.isTrusted && e.detail === 0 && (!(e instanceof PointerEvent) || !e.pointerType) && (this.begin("assistive"), this.finish("assistive"));
  };
  render() {
    const e = this.context(), { hass: t, config: n } = e, a = Wi(t, n), s = uc(t, a?.entity_id ?? bi(t, n, "alarm_entity", "alarm")), o = Object.keys(Lt).flatMap((l) => {
      const u = pn(n.alarm_actions, l);
      return u !== "none" && Na(t, a, u) ? [`${Lt[l].label} : ${jt[u].label}`] : [];
    }), r = !this.blocked(e.readOnly) && o.length > 0, c = `Somfy · ${s.label}`;
    return p`
      <div class="alarm" data-status=${s.status}>
        <button type="button" class="alarm-button" aria-label=${r ? [c, ...o].join(". ") : c}
          aria-disabled=${!r} tabindex=${r ? 0 : -1}
          @pointerdown=${this.pointerDown} @pointermove=${this.pointerMove} @pointerup=${this.pointerUp}
          @pointercancel=${() => this.cancel()} @lostpointercapture=${() => {
      this.press = void 0;
    }}
          @keydown=${this.keyboardDown} @keyup=${this.keyboardUp} @blur=${() => this.cancel()}
          @click=${this.click} @contextmenu=${(l) => l.preventDefault()}>
          <ha-icon .icon=${s.icon} aria-hidden="true"></ha-icon>
        </button>
      </div>`;
  }
}
function Us(i) {
  const { temperature: [e, t, n], humidityAccent: a } = Gn(i);
  return K`
    --noctis-temperature-cold: ${se(e)};
    --noctis-temperature: ${se(t)};
    --noctis-temperature-warm: ${se(n)};
    --noctis-humidity: ${se(a)};
  `;
}
const Bs = Us(!1), Ws = Us(!0), Li = K`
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
`, bc = K`
  :host {
    --header-row: var(--row-height, var(--ha-section-grid-row-height, 56px));
    --header-gap: var(--row-gap, var(--ha-section-grid-row-gap, 8px));
    --noctis-intrinsic-height: calc(3 * var(--header-row) + 2 * var(--header-gap));
    --header-text: #e6ecf2;
    --header-label: #b7c5d2;
    --header-divider: #344755;
    --header-radius: 12px;
    color: var(--header-text);
    font-family: var(--primary-font-family, system-ui, sans-serif);
  }

  ha-card, ha-card[data-background-opacity], .viewport, ha-card[data-background-opacity] .viewport {
    background: transparent;
    border: 0;
    border-radius: 0;
    color: inherit;
  }

  .viewport {
    --header-view-gap: var(--ha-view-sections-column-gap, 32px);
  }

  @media (max-width: 600px) {
    .viewport { --header-view-gap: var(--ha-view-sections-narrow-column-gap, 8px); }
  }

  .header-layout {
    --header-banner-size: min(100%, calc(2 * var(--header-row) + var(--header-gap)));
    /* A full-width card in a section spanning at least three native columns
       can use the native track width. Explicitly smaller cards keep their slot. */
    --header-span: var(--column-span, 1);
    --header-grid-size: calc(var(--header-span) * var(--base-column-count, 12));
    --header-requested: var(--header-card-columns, var(--header-grid-size));
    --header-full: clamp(0, calc(var(--header-requested) - var(--header-grid-size) + 1), 1);
    --header-align: calc(var(--header-full) * clamp(0, calc(var(--header-span) - 2), 1));
    --header-track: calc((100% - (var(--header-span) - 1) * var(--header-view-gap)) / var(--header-span));
    --header-two-tracks: calc(2 * var(--header-track) + var(--header-view-gap));
    --header-side-gap: calc(var(--header-align) * var(--header-view-gap) + (1 - var(--header-align)) * 4px);
    --header-local-side: clamp(29px, 16%, 70px);
    --header-local-main: calc(100% - var(--header-local-side) - var(--header-side-gap));
    display: grid;
    grid-template-columns:
      minmax(0, calc(var(--header-align) * var(--header-two-tracks) + (1 - var(--header-align)) * var(--header-local-main)))
      minmax(0, 1fr);
    column-gap: var(--header-side-gap);
    align-items: center;
    block-size: 100%;
  }

  .header-layout[data-tall] {
    --header-banner-size: min(100%, calc(3 * var(--header-row) + 2 * var(--header-gap)));
  }

  .banner, .notice-region, .clock, .metrics, .metric, .alarm {
    min-inline-size: 0;
    min-block-size: 0;
  }

  .banner {
    ${Bs}
    box-sizing: border-box;
    container: banner / size;
    block-size: var(--header-banner-size);
    border: 1px solid #2a3d4c;
    border-radius: var(--header-radius);
    background: linear-gradient(105deg, #121e28, #101a23);
  }

  ha-card[data-background-opacity] .banner:not([data-transparent]) {
    border-color: color-mix(in srgb, #2a3d4c var(--noctis-background-opacity), transparent);
    background: linear-gradient(105deg,
      color-mix(in srgb, #121e28 var(--noctis-background-opacity), transparent),
      color-mix(in srgb, #101a23 var(--noctis-background-opacity), transparent));
  }

  .banner[data-transparent] {
    background: transparent;
    border-color: transparent;
  }

  .banner[data-blurred] {
    backdrop-filter: blur(var(--header-blur));
  }

  .banner:is([data-transparent], [data-light-ink]) {
    --header-text: var(--primary-text-color, #e6ecf2);
    --header-label: var(--secondary-text-color, #b7c5d2);
    color: var(--header-text);
  }

  .banner[data-light-ink] { ${Ws} }

  .band-content {
    box-sizing: border-box;
    block-size: 100%;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 2.55fr) minmax(54px, .56fr);
    align-items: center;
    gap: clamp(2px, .65cqi, 8px);
    padding: 5px clamp(4px, .9cqi, 12px);
  }

  .clock {
    position: relative;
    display: grid;
    align-content: center;
    justify-items: center;
    text-align: center;
    gap: 4px;
  }

  .battery {
    position: absolute;
    inset-block-start: calc(100% + 1px);
    justify-self: center;
    font-size: clamp(10px, calc(var(--noctis-text-size, 14px) * .78), 12px);
    line-height: 1;
    color: color-mix(in srgb, var(--header-label) 60%, #909090);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .battery[data-low] { color: #ffc568; }
  .banner[data-light-ink] .battery[data-low] { color: #915100; }

  time, dd {
    font-variant-numeric: tabular-nums;
    letter-spacing: -.045em;
    font-weight: 650;
  }

  time {
    font-size: clamp(25px, 6.1cqi, 62px);
    line-height: 1;
    white-space: nowrap;
  }

  .period {
    font-size: .38em;
    letter-spacing: 0;
  }

  .date {
    color: var(--header-label);
    line-height: 1.2;
    max-inline-size: 100%;
    font-size: clamp(13px, 2.23cqi, 18px);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .metrics {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    margin: 0;
    align-items: stretch;
  }

  .metric {
    container-type: inline-size;
    position: relative;
    display: grid;
    align-content: center;
    justify-items: center;
    min-block-size: 44px;
    text-align: center;
    border-inline-start: 1px solid var(--header-divider);
    padding-inline: 2px;
  }

  .metric-hit, .alarm-button {
    margin: 0;
    border: 0;
    border-radius: 6px;
    padding: 0;
    background: transparent;
    cursor: pointer;
    touch-action: manipulation;
  }

  .metric-hit { position: absolute; inset: 0; }
  .metric-hit:hover, .alarm-button[aria-disabled="false"]:hover { background: rgb(145 163 186 / 12%); }
  .metric-hit:focus-visible, .alarm-button:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }
  .metric-hit { color: var(--header-text); }

  .temperature-trend {
    --mdc-icon-size: .68em;
    display: block;
    inline-size: var(--mdc-icon-size);
    block-size: var(--mdc-icon-size);
    line-height: 0;
    color: var(--header-label);
  }

  .temperature-trend[data-trend="up"] { color: var(--noctis-temperature-warm); }
  .temperature-trend[data-trend="down"] { color: var(--noctis-temperature-cold); }

  dd {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: .12em;
    max-inline-size: 100%;
    margin: 0;
    font-size: clamp(9px, 26cqi, min(52px, calc(100cqi / var(--reading-width))));
    line-height: 1.08;
    white-space: nowrap;
  }

  .value {
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--value-color, var(--header-text));
  }

  small, .temperature-trend { flex: none; }

  .metric small {
    color: var(--header-label);
    font-size: .52em;
    letter-spacing: 0;
  }

  [data-tone="temperature"] { --value-color: var(--noctis-temperature); }
  [data-tone="humidity"] { --value-color: var(--noctis-humidity); }

  .alarm {
    --status-color: #becbd6;
    position: relative;
    align-self: stretch;
    display: grid;
    place-items: center;
    padding-inline-start: 2px;
  }

  .alarm::before {
    content: "";
    position: absolute;
    inset-block: 18%;
    inset-inline-start: 0;
    border-inline-start: 1px solid var(--header-divider);
    pointer-events: none;
  }

  .alarm[data-status="night"] { --status-color: #bd956c; }
  .alarm[data-status="armed"] { --status-color: #d6a36b; }
  .alarm[data-status="pending"] { --status-color: #ffd18f; }
  .alarm[data-status="triggered"] { --status-color: #ff9a9d; }
  .alarm[data-status="unavailable"] { --status-color: #899aab; }

  .banner[data-light-ink] .alarm { --status-color: #445664; }
  .banner[data-light-ink] .alarm[data-status="night"] { --status-color: #725334; }
  .banner[data-light-ink] .alarm[data-status="armed"] { --status-color: #914909; }
  .banner[data-light-ink] .alarm[data-status="pending"] { --status-color: #854d14; }
  .banner[data-light-ink] .alarm[data-status="triggered"] { --status-color: #982c39; }
  .banner[data-light-ink] .alarm[data-status="unavailable"] { --status-color: #627186; }

  .alarm ha-icon {
    --mdc-icon-size: clamp(42px, 8.1cqi, 64px);
  }

  .alarm-button {
    display: grid;
    place-items: center;
    min-inline-size: 44px;
    min-block-size: 44px;
    color: var(--status-color);
    user-select: none;
  }

  .alarm-button[aria-disabled="true"] { cursor: default; }

  .visually-hidden {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    clip-path: inset(50%);
    overflow: hidden;
    white-space: nowrap;
  }

  .notice-region {
    container-type: inline-size;
    block-size: var(--header-banner-size);
  }

  .notices {
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: repeat(3, minmax(0, 1fr));
    grid-auto-columns: min(44px, 50cqi);
    box-sizing: border-box;
    inline-size: max-content;
    max-inline-size: 100%;
    block-size: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
    border-radius: 8px;
    overflow: auto hidden;
    scrollbar-width: none;
    outline-offset: -2px;
  }

  .notice {
    display: grid;
    place-items: center;
    min-block-size: 0;
    --mdc-icon-size: clamp(11px, 44cqi, 29px);
    background: #172936;
    border-radius: 6px;
    color: #c4e0f3;
  }

  ha-card[data-background-opacity] .notice {
    background: color-mix(in srgb, #172936 var(--noctis-background-opacity), transparent);
  }
  ha-card[data-background-opacity] .banner[data-light-ink] + .notice-region .notice {
    color: var(--primary-text-color, #233847);
  }
  ha-card[data-background-opacity] .banner[data-light-ink] + .notice-region .notice[data-weather-level="yellow"] { color: #795c00; }
  ha-card[data-background-opacity] .banner[data-light-ink] + .notice-region .notice[data-weather-level="orange"] { color: #984400; }
  ha-card[data-background-opacity] .banner[data-light-ink] + .notice-region .notice[data-weather-level="red"] { color: #a42831; }

  .notice ha-icon { display: block; block-size: var(--mdc-icon-size); line-height: 1; }

  .notice[data-weather-level="yellow"] { color: #ecd277; }
  .notice[data-weather-level="orange"] { color: #efb379; }
  .notice[data-weather-level="red"] { color: #ff9a9e; }

  .weather-notice {
    display: grid;
    place-items: center;
    inline-size: 100%;
    block-size: 100%;
    padding: 0;
    border: 0;
    border-radius: 2px;
    color: inherit;
    background: transparent;
    cursor: pointer;
    touch-action: manipulation;
  }

  .weather-notice:hover { background: rgb(145 163 186 / 12%); }
  .weather-notice:focus-visible { outline: 1px solid currentColor; outline-offset: -1px; }

  @container banner (min-height: 160px) and (min-width: 560px) {
    time { font-size: clamp(34px, 7.4cqi, 82px); }
    dd { font-size: clamp(9px, 31cqi, min(58px, calc(100cqi / var(--reading-width)))); }
  }

  @container banner (max-width: 559px) {
    .band-content {
      grid-template: minmax(0, 1fr) minmax(0, 1fr) / minmax(0, 1fr) 46px;
      gap: 2px 3px;
      padding-block: 4px;
    }

    .clock { grid-area: 1 / 1 / 2 / -1; }

    .metrics {
      grid-area: 2 / 1 / 3 / 2;
      align-self: stretch;
    }

    .metric:first-child { border-inline-start: 0; }
    .clock:has(.battery) + .metrics .metric {
      border-image: linear-gradient(transparent 8px, var(--header-divider) 8px) 1;
    }
    .alarm { grid-area: 2 / 2; }
    .alarm ha-icon { --mdc-icon-size: 42px; }
  }

  @container banner (max-width: 255px) {
    .band-content { padding-inline: 5px; }
  }

  @container banner (max-width: 210px) {
    .band-content { grid-template-columns: minmax(0, 1fr) 32px; }
    .clock { gap: 2px; }
    .date { font-size: 12px; }
    time { font-size: 22px; }
    .alarm-button { min-inline-size: 32px; }
    .alarm ha-icon { --mdc-icon-size: 31px; }
  }

  ha-card[data-text-size] .date { font-size: min(var(--noctis-text-size), 20px, 5.8cqi); }
  ha-card[data-text-size] time { font-size: min(calc(var(--noctis-text-size) * 3), 7.4cqi, 50cqh); }
  ha-card[data-text-size] time:has(.period) { font-size: min(calc(var(--noctis-text-size) * 3), 6.1cqi, 50cqh); }
  ha-card[data-text-size] dd {
    font-size: min(calc(var(--noctis-text-size) * 2.25), 31cqi, calc(100cqi / var(--reading-width)));
  }
  @container banner (max-width: 559px) {
    ha-card[data-text-size] .clock time { font-size: min(calc(var(--noctis-text-size) * 1.8), 23cqh); }
    ha-card[data-text-size] .date { font-size: min(var(--noctis-text-size), 13cqh); }
    ha-card[data-text-size] dd { font-size: min(calc(var(--noctis-text-size) * 1.5), 27cqi, calc(100cqi / var(--reading-width))); }
  }

  @container banner (max-width: 154px) {
    .clock { grid-area: 1 / 1; }
    .alarm { grid-area: 1 / 2; }
    .metrics { grid-area: 2 / 1 / 3 / -1; }
    .metric { padding-inline: 1px; }
  }
`, Ia = 6e4, vc = {
  up: { icon: "mdi:arrow-top-right", label: "Tendance en hausse" },
  down: { icon: "mdi:arrow-bottom-right", label: "Tendance en baisse" },
  steady: { icon: "mdi:arrow-right", label: "Tendance stable" }
}, yc = [
  { key: "temperature_entity", label: "Intérieur", tone: "temperature", unit: "°C" },
  { key: "humidity_entity", label: "Humidité", tone: "humidity", unit: "%" },
  { key: "power_entity", label: "Puissance électrique", tone: "power", unit: "" }
];
function $c(i, e, t) {
  const n = i.replace(/\p{Decimal_Number}/gu, "").length;
  return (i.length - n) * 0.59 + n * 0.34 + e.length * 0.4 + (e ? 0.14 : 0) + (t ? 0.8 : 0);
}
class wc extends re {
  static styles = [Pi, bc];
  static properties = { editMode: { attribute: !1 }, preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(cn);
  }
  static getStubConfig() {
    return { type: `custom:${pt}`, automatic_sources: !0 };
  }
  config = {};
  homeAssistant;
  formats = qa(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new wi(() => this.requestUpdate());
  headerAlarm = new fc(this, () => ({
    hass: this.homeAssistant,
    config: this.config,
    readOnly: this.inEditor()
  }));
  setConfig(e) {
    this.headerAlarm.cancel(), this.config = q(e) ? e : {}, this.syncTemperatureTrend(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e, this.headerAlarm.update();
    const t = e?.locale, n = [t?.language, t?.time_format, t?.time_zone, e?.config?.time_zone].join("|");
    this.localeKey !== n && (this.formats = qa(e), this.localeKey = n), this.syncTemperatureTrend(), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: "full", min_columns: 6, rows: 3, min_rows: 3, max_rows: 4 };
  }
  getCardSize() {
    return 4;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resume), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resume), this.syncTemperatureTrend(), this.refreshClock();
  }
  disconnectedCallback() {
    this.ownerDocument.removeEventListener("visibilitychange", this.resume), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resume), window.clearTimeout(this.clockTimer), this.headerAlarm.cancel(), this.temperatureTrend.reset(), super.disconnectedCallback();
  }
  updated(e) {
    (e.has("editMode") || e.has("preview")) && this.inEditor() && this.headerAlarm.cancel();
  }
  inEditor() {
    return this.editMode === !0 || this.preview === !0 || Hs(this);
  }
  openMetric(e) {
    !this.inEditor() && T(this.homeAssistant?.states, e) && De(this, e);
  }
  syncTemperatureTrend() {
    if (!this.isConnected) return;
    const e = bi(this.homeAssistant, this.config, "temperature_entity", "temperature");
    this.temperatureTrend.sync(this.homeAssistant, e);
  }
  resume = () => {
    if (this.ownerDocument.visibilityState === "hidden") {
      this.headerAlarm.cancel();
      return;
    }
    this.refreshClock(), this.temperatureTrend.resume();
  };
  refreshClock = () => {
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, Ia - Date.now() % Ia);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), n = this.homeAssistant, a = this.inEditor(), s = cc(n, this.config.battery_entity), o = Vr(this.config.notifications, n), r = Hr(this.config, n), c = o.length + +!!r, l = this.config.grid_options, u = q(l) && typeof l.columns == "number" && Number.isFinite(l.columns) ? l.columns : void 0, d = q(l) && l.rows === 4, h = Ve(this.config.background_opacity), m = Ii(this.config.background_blur), b = (h ?? (this.config.show_background === !1 ? 0 : 100)) === 0;
    return Pt("Noctis En-tête", p`
      <div class="header-layout" ?data-tall=${d} style=${H({ "--header-card-columns": u })}>
      <header class="banner" ?data-transparent=${b} ?data-tall=${d} ?data-blurred=${m > 0}
        style=${H({ "--header-blur": `${m}px` })}
        ?data-light-ink=${n?.themes?.darkMode === !1 && (b || (h ?? 100) <= 55)}>
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: f, value: v }) => f === "dayPeriod" ? p`<span class="period">${v}</span>` : v
    )}</time>
            <span class="date" title=${t}>${t}</span>
            ${s === void 0 ? g : p`
              <span class="battery" ?data-low=${s < 20}>
                <span class="visually-hidden">Batterie </span>${this.formats.measure.format(s)} %
              </span>`}
          </div>
          <dl class="metrics">
            ${yc.map(({ key: f, label: v, tone: A, unit: k }) => {
      const _ = A === "temperature" ? this.formats.temperature : this.formats.measure, x = bi(n, this.config, f, A), $ = !a && x && T(n?.states, x), w = lc(
        n,
        x,
        _,
        A === "temperature" ? n?.config?.unit_system?.temperature ?? k : k,
        A === "power" ? this.formats.watts : void 0
      ), y = A === "temperature" && w ? this.temperatureTrend.direction : void 0, S = y ? vc[y] : void 0, z = w ? $c(w.value, w.unit, !!S) : 1;
      return p`
                <div class="metric" data-tone=${A}>
                  <dt class="visually-hidden">${v}</dt>
                  <dd style=${H({ "--reading-width": z })}
                    title=${w ? `${w.value} ${w.unit}`.trim() : "Indisponible"}>
                    ${w ? p`<span class="value">${w.value}</span>${w.unit ? p`<small>${w.unit}</small>` : g}` : p`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${S ? p`<ha-icon class="temperature-trend" data-trend=${y}
                      .icon=${S.icon} title=${S.label} aria-hidden="true"></ha-icon>` : g}
                    ${S ? p`<span class="visually-hidden">${S.label}</span>` : g}
                    ${$ && x ? p`<button type="button" class="metric-hit" aria-label=${`Détails : ${v}`}
                      @click=${() => this.openMetric(x)}></button>` : g}
                  </dd>
                </div>`;
    })}
          </dl>
          ${this.headerAlarm.render()}
        </div>
      </header>
      <div class="notice-region" aria-live="polite">
        ${c ? p`
          <ul class="notices" aria-label="Notifications" tabindex="0">
            ${o.map(({ icon: f, message: v }) => p`<li class="notice" title=${v}>
              <ha-icon .icon=${f} aria-hidden="true"></ha-icon><span class="visually-hidden">${v}</span></li>`)}
            ${r ? p`<li class="notice" data-weather-level=${r.level} title=${r.message}>
              ${a ? p`
                <ha-icon .icon=${r.icon} aria-hidden="true"></ha-icon>
                <span class="visually-hidden">${r.message}</span>
              ` : p`<button type="button" class="weather-notice" aria-label=${r.message}
                @click=${() => {
      this.inEditor() || De(this, r.entity);
    }}>
                <ha-icon .icon=${r.icon} aria-hidden="true"></ha-icon>
              </button>`}
            </li>` : g}
          </ul>` : g}
      </div>
      </div>
    `, h, void 0, this.config.text_size);
  }
}
function xc(i, e) {
  return p`
    <details class="alarm-settings">
      <summary>Commandes de l’alarme</summary>
      <div class="fields">
        ${Object.keys(Lt).map((t) => p`
          <label>${Lt[t].label}
            <select data-field=${`alarm-${t}`} @change=${(n) => {
    const a = n.currentTarget.value;
    e({ ...q(i) ? i : {}, [t]: a });
  }}>
              ${Object.entries(jt).map(([n, { label: a }]) => p`
                <option value=${n} ?selected=${n === pn(i, t)}>${a}</option>`)}
            </select>
          </label>`)}
      </div>
      <small>Au clavier, utilisez Entrée ou Espace. Si un code est demandé, la fiche Home Assistant s’ouvre.</small>
    </details>`;
}
class _c extends re {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [Gt, K`
    :host { display: grid; gap: 16px; }
    .fields, .notice-config, .weather-notice-config { display: grid; gap: 8px; }
    .notice-config, .weather-notice-config {
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 12px;
      margin-block: 8px;
    }
    summary { cursor: pointer; font-weight: 600; }
    label { display: grid; gap: 4px; }
    input, select {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--card-background-color);
    }
    input:not([type="checkbox"]), select {
      box-sizing: border-box;
      width: 100%;
      padding: 7px;
      border: 1px solid var(--divider-color);
      border-radius: 4px;
    }
    button {
      justify-self: start;
      width: fit-content;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      padding: 6px 9px;
      font: inherit;
      cursor: pointer;
    }
  `];
  navigation = new Vt(this);
  atypical = !1;
  constructor() {
    super(), this.config = { type: `custom:${pt}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Wt(this, n);
  }
  get notifications() {
    const e = this.config.notifications;
    return Array.isArray(e) ? e.filter(q) : [];
  }
  updateNotification(e, t) {
    const n = this.notifications;
    if (t) {
      const a = { ...n[e], ...t };
      a.icon === void 0 && delete a.icon, n[e] = a;
    } else n.splice(e, 1);
    this.updateConfig("notifications", n.length ? n : void 0);
  }
  setCondition(e, t, n, a) {
    const s = n === "above" || n === "below";
    this.updateNotification(e, {
      condition: {
        condition: s ? "numeric_state" : "state",
        ...t ? { entity: t } : {},
        [n]: s ? vi(a) ?? "" : a
      }
    });
  }
  entityPicker(e, t, n, a, s) {
    return ft(
      this.hass,
      e,
      t,
      { entity: s ? { filter: [{ domain: s }] } : {} },
      n,
      (o) => a(typeof o == "string" && o || void 0)
    );
  }
  renderNotification(e, t) {
    const { entity: n, operator: a, value: s } = Vn(e.condition);
    return p`
      <div class="notice-config">
        <label>Message
          <input type="text" data-field="message" .value=${typeof e.message == "string" ? e.message : ""}
            @change=${(o) => this.updateNotification(t, { message: o.currentTarget.value })}>
        </label>
        <ha-selector data-field="icon" .hass=${this.hass} .label=${"Icône de notification"}
          .selector=${{ icon: {} }} .value=${dn(e.icon)}
          @value-changed=${(o) => {
      o.stopPropagation(), this.updateNotification(t, { icon: dn(o.detail.value) });
    }}></ha-selector>
        ${this.entityPicker("entity", "Entité de la condition", n, (o) => this.setCondition(t, o, a, s))}
        <label>Condition
          <select data-field="operator" .value=${a} @change=${(o) => {
      this.setCondition(t, n, o.currentTarget.value, "");
    }}>
            ${Object.entries(Ur).map(([o, r]) => p`<option value=${o} ?selected=${o === a}>${r}</option>`)}
          </select>
        </label>
        <label>${a === "above" || a === "below" ? "Seuil" : "État (p. ex. on, off)"}
          <input data-field="state" type=${a === "above" || a === "below" ? "number" : "text"} step="any"
            .value=${s} @change=${(o) => {
      this.setCondition(t, n, a, o.currentTarget.value);
    }}>
        </label>
        <button type="button" @click=${() => this.updateNotification(t, void 0)}>Supprimer cette notification</button>
      </div>
    `;
  }
  render() {
    const e = { ...this.config, automatic_sources: this.config.automatic_sources === !0 };
    return this.navigation.render({
      essentials: p`${Ca.map(({ key: t, label: n, role: a }) => li(
        this.hass,
        e,
        t,
        a,
        n,
        this.atypical,
        (s) => this.updateConfig(t, s)
      ))}`,
      sources: { summary: "Batterie, vigilance et détection", fields: p`
        ${li(
        this.hass,
        { ...e, automatic_sources: !1 },
        "battery_entity",
        "battery",
        "Batterie de la tablette (%)",
        this.atypical,
        (t) => this.updateConfig("battery_entity", t)
      )}
        ${li(
        this.hass,
        e,
        "weather_alert_entity",
        "vigilance",
        "Vigilance météo",
        this.atypical,
        (t) => this.updateConfig("weather_alert_entity", t)
      )}
        ${Ss(
        e,
        this.atypical,
        (t) => this.updateConfig("automatic_sources", t),
        (t) => {
          this.atypical = t, this.requestUpdate();
        }
      )}
        ${As(this.hass, e, Ca.map(({ key: t, label: n, role: a }) => ({ field: t, label: n, role: a })))}
      ` },
      display: { summary: "Messages conditionnels", fields: p`<details>
        <summary>Notifications</summary>
        ${this.notifications.map((t, n) => this.renderNotification(t, n))}
        <div class="notice-config">
          <button type="button" @click=${() => this.updateNotification(this.notifications.length, {
        message: "",
        condition: { condition: "state", state: "on" }
      })}>Ajouter une notification</button>
        </div>
      </details>` },
      appearance: Bt(
        e,
        (t, n) => this.updateConfig(t, n),
        e.show_background === !1 ? 0 : 100
      ),
      actions: {
        summary: "Commandes et gestes de l’alarme",
        fields: xc(e.alarm_actions, (t) => this.updateConfig("alarm_actions", t))
      },
      advanced: { summary: "Seuil d’affichage de la vigilance", fields: p`
        <label>Afficher la vigilance à partir du niveau
          <select data-field="weather_alert_threshold" .value=${Z(ln(this.config.weather_alert_threshold))}
            @change=${(t) => this.updateConfig(
        "weather_alert_threshold",
        ln(t.currentTarget.value)
      )}>
            <option value="orange">Orange</option>
            <option value="yellow">Jaune</option>
          </select>
        </label>` }
    });
  }
}
const mt = "noctis-laundry-card", mn = "noctis-laundry-card-editor", Ge = ["wash", "rinse", "spin", "dry"], Zn = [...Ge, "running", "paused", "ready", "finished", "unload"], xi = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, gn = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, Vs = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, Gs = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, fn = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, Zs = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, Js = { dark: "Neutre foncé", light: "Neutre clair" }, Ks = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function Ae(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const bn = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, Ys = new Map(Zn.flatMap(
  (i) => bn[i].map((e) => [e, i])
));
function kc(i) {
  const e = Ae(i);
  return e === void 0 ? void 0 : Ys.get(e);
}
function Xe(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!q(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function zc(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return Ys;
  if (!q(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, a] of Object.entries(i)) {
    const s = Zn.find((o) => o === n);
    if (!s || !Array.isArray(a))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const o of a) {
      const r = Ae(o);
      if (!r || t.has(r))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(r, s);
    }
  }
  return t;
}
function Da(i, e) {
  if (!q(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = Xe(i.remaining, `${e}.remaining`), n = Xe(i.unload, `${e}.unload`), a = Xe(i.door, `${e}.door`);
  if (a && (!a.entity.startsWith("binary_sensor.") || a.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const s = q(i.remaining) ? i.remaining.format : void 0, o = Ct(fn, s, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: Xe(i.status, `${e}.status`),
    phase: Xe(i.phase, `${e}.phase`),
    unload: n,
    door: a,
    unloadMode: Ct(Ks, i.unload_mode, n ? "signal" : a ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: o },
    estimatedEnd: Xe(i.estimated_end, `${e}.estimated_end`),
    states: zc(i.states, `${e}.states`)
  };
}
function Ct(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function ct(i) {
  if (!q(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(Vs), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: Da(i.washer ?? {}, "washer"),
    dryer: Da(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: Ct(Gs, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    backgroundOpacity: Ve(i.background_opacity),
    backgroundBlur: i.background_blur,
    textSize: i.text_size,
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || xi.ready,
    infoPosition: Ct(Zs, i.info_position, "auto", "info_position"),
    finish: Ct(Js, i.finish, "dark", "finish")
  };
}
const Qt = 6e4, Ac = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, Sc = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function Me(i, e) {
  const t = T(i, e?.entity), n = B(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? T(t?.attributes, e.attribute) : n;
}
function _i(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function Zt(i, e) {
  const t = T(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? T(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const s = t?.attributes.unit_of_measurement, o = typeof s == "string" ? T(Ac, s.trim()) : void 0;
    if (o) return o;
  }
  const n = Me(i?.states, e);
  if (Number.isFinite(_i(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function Mc(i, e) {
  if (e === "clock") {
    const a = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!a || a[1] && Number(a[2]) >= 60) return;
    const s = Number(a[1] ?? 0) * 60 + Number(a[2]) + Number(a[3]) / 60;
    return Number.isSafeInteger(Math.ceil(s)) ? s : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * Sc[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function Cc(i, e, t) {
  const n = _i(Me(i?.states, e));
  return n > t ? n : void 0;
}
function Tc(i, e, t, n) {
  const a = Me(i?.states, e), s = e.format === "auto" ? Zt(i, e) : e.format;
  if (!s) return {};
  if (s !== "timestamp") {
    const c = Mc(a, s);
    if (c === void 0) return {};
    const l = T(i?.states, e.entity), u = JSON.stringify([e.entity, e.attribute, s]), d = n?.duration?.key === u ? n.duration : void 0, h = _i(e.attribute ? l?.last_updated : l?.last_changed), m = d?.minutes === c;
    let b = h;
    m && (e.attribute || !Number.isFinite(h)) && Number.isFinite(d.measuredAt) && (b = d.measuredAt), !Number.isFinite(b) && d && !m && (b = t), n && (n.duration = { key: u, minutes: c, measuredAt: b });
    const f = b + c * Qt;
    return {
      minutes: Math.ceil(c),
      end: b <= t && f > t && Number.isFinite(new Date(f).getTime()) ? f : void 0
    };
  }
  const o = _i(a);
  if (!Number.isFinite(o)) return { isTimestamp: !0 };
  const r = Math.max(0, o - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(r / Qt),
    end: r ? o : void 0,
    refreshIn: r ? r % Qt || Qt : void 0
  };
}
function Ec(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, a = e?.locale?.time_format, s = a === "12" || a !== "24" && new Intl.DateTimeFormat(a === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, o = new Intl.DateTimeFormat(t, {
    hour: s ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: s ? "h12" : "h23",
    timeZone: n
  }), r = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), c = o.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: r.format(i) };
}
const Oc = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, qc = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, Nc = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, Ic = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, Gi = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, ei = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, Zi = /\b(?:cycle|programme?|program|laundry job)\b/, Ji = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, Dc = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, Pa = /\b(?:last|previous|derniere|dernier|debut|start)\b/, Ki = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, Pc = /\b(?:door|porte|contact)\b/, Yi = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, jc = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, Lc = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function Tt(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function ti(i, e) {
  return e.some((t) => {
    const n = Tt(t);
    return Oc.test(n) || !Ic.test(n) && (i === "washer" ? qc : Nc).test(n);
  });
}
function Xs(i, e) {
  const t = T(i?.entities, e), a = T(i?.states, e)?.attributes ?? {}, s = e.split(".", 1)[0], o = [e.slice(s.length + 1), t?.name, t?.translation_key, a.friendly_name];
  return { entry: t, attributes: a, domain: s, name: o };
}
function vn(i, e) {
  const { entry: t, attributes: n, domain: a, name: s } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(a)) return !1;
  const o = s.map(Tt).join(" "), r = Object.keys(n).map(Tt), c = n.device_class ?? t?.device_class;
  if (i === "door")
    return a === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const l = Array.isArray(n.options) && n.options.some((u) => jc.test(Tt(u)));
  return i === "estimated_end" ? a === "sensor" && Dc.test(o) && !Pa.test(o) && !Yi.test(o) : i === "remaining" ? r.some((u) => Ji.test(u)) ? !0 : Yi.test(o) ? !1 : Ji.test(o) || a === "timer" && Zi.test(o) || (c === "duration" || c === "timestamp" || Lc.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(o) && !Pa.test(o) : i === "unload" ? r.some((u) => Ki.test(u)) || Ki.test(o) : Yi.test(o) || Ji.test(o) || Ki.test(o) ? !1 : i === "phase" ? l || ei.test(o) || r.some((u) => ei.test(u)) || Zi.test(o) && Gi.test(o) && a === "sensor" : l || Gi.test(o) || ei.test(o) || Zi.test(o) || r.some((u) => ei.test(u) || Gi.test(u));
}
function ki(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((u) => ({ id: u, ...Xs(i, u) })), a = new Set(n.filter(({ entry: u, name: d }) => u?.device_id && ti(e, d)).map(({ entry: u }) => u.device_id)), s = Object.entries(i?.devices ?? {}).flatMap(([u, d]) => !d || d.entry_type === "service" ? [] : !a.has(u) && !ti(e, [d.name_by_user, d.name, d.model, d.model_id]) ? [] : [u]), o = new Set(s), r = ({ entry: u, name: d }) => t ? u?.device_id === t : u?.device_id ? o.has(u.device_id) : ti(e, d), c = n.filter(r), l = () => {
    const u = T(i?.devices, t)?.area_id;
    return n.filter((d) => {
      if (!vn("door", d)) return !1;
      if (r(d)) return !0;
      const h = T(i?.devices, d.entry?.device_id), m = d.entry?.area_id || h?.area_id;
      return m ? m === u : [...d.name, h?.name_by_user, h?.name].some((b) => Pc.test(Tt(b)) && ti(e, [b]));
    }).map(({ id: d }) => d);
  };
  return {
    devices: s,
    entities: (u) => u === "door" ? l() : c.filter((d) => vn(u, d) && (u !== "estimated_end" || Zt(i, { entity: d.id }) === "timestamp")).map(({ id: d }) => d)
  };
}
function Rc(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((s) => {
    const o = T(i?.entities, s?.entity)?.device_id;
    return o ? [o] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const a = Object.entries(i?.entities ?? {}).flatMap(([s, o]) => o?.device_id === n && vn("estimated_end", Xs(i, s)) && Zt(i, { entity: s }) === "timestamp" ? [{ entity: s }] : []);
  return a.length === 1 ? a[0] : void 0;
}
function Et(i) {
  return i === "running" || i === "paused" || Ge.some((e) => e === i);
}
function zi(i, e) {
  const t = Ae(e);
  return t ? i.states.get(t) : void 0;
}
function He(i, e) {
  const t = T(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
class Fc {
  scope;
  connection;
  activeSince;
  localEnd;
  previous;
  reset() {
    this.previous = void 0, this.activeSince = void 0, this.localEnd = void 0;
  }
  update(e, t, n, a, s, o, r) {
    const c = JSON.stringify([
      e.device,
      e.status,
      e.phase,
      e.unloadMode,
      e.unload,
      e.door,
      [...e.states]
    ]);
    if ((this.scope !== c || this.connection !== t?.connection || !t || t.connected === !1) && this.reset(), this.scope = c, this.connection = t?.connection, Et(n)) {
      if (!Et(this.previous)) {
        const l = e.status?.attribute ? NaN : He(t?.states, e.status);
        this.activeSince = Number.isFinite(l) && l <= s ? l : s;
      }
      this.localEnd = void 0;
    } else n === "ready" && this.localEnd !== void 0 ? this.reset() : a === "unavailable" || n === "unavailable" ? this.activeSince = void 0 : n === "unload" && this.previous !== "unload" && this.activeSince !== void 0 && (this.localEnd = o !== void 0 && o >= this.activeSince && o <= s ? o : s, this.activeSince = void 0);
    if (this.previous = n, n === "unload")
      return this.localEnd ??= r, this.localEnd;
  }
}
function Qs(i, e) {
  return Ae(Me(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function Hc(i, e, t) {
  const n = zi(i, Me(e, i.status)), a = zi(i, Me(e, i.phase)), s = He(e, i.status), o = [
    n === "finished" || n === "unload" ? i.status : void 0,
    a === "finished" && (n !== "running" || He(e, i.phase) >= s) ? i.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [He(e, c)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && Qs(e, i.unload) === "termine") {
    const c = He(e, i.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const r = o.filter((c) => Number.isFinite(c) && c <= t);
  return r.length ? Math.min(...r) : void 0;
}
function eo(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function Uc(i, e) {
  const t = zi(i, Me(e, i.status));
  if (!t) return "unavailable";
  const n = zi(i, Me(e, i.phase)), a = t === "running" && n === "finished" && He(e, i.phase) >= He(e, i.status);
  if (t === "running" && !a)
    return Ge.find((o) => o === n) ?? "running";
  const s = a || t === "ready" && n === "finished" ? "finished" : t;
  if (s !== "ready" && s !== "unload" && s !== "finished") return s;
  if (i.unloadMode === "signal" && i.unload) {
    const o = Qs(e, i.unload);
    return o === "on" || o === "termine" ? "unload" : o === "off" || o === "vide" ? "ready" : o === "en cours" ? s === "finished" ? "finished" : "running" : s === "finished" ? "finished" : "unavailable";
  }
  return s;
}
function Bc(i, e, t = Date.now(), n) {
  const a = e?.connected === !1 ? "unavailable" : Uc(i, e?.states);
  if (a === "unload" || a === "finished" && i.unloadMode === "door") {
    const u = Hc(i, e?.states, t);
    if (a === "unload") return eo(u, t);
    if (u !== void 0) return { state: a, completedAt: u };
  }
  if (a !== "running" && !Ge.some((u) => u === a)) return { state: a };
  const s = i.remaining ? Tc(e, i.remaining, t, n) : {}, o = i.estimatedEnd ?? (s.isTimestamp ? void 0 : Rc(e, i)), r = Cc(e, o, t) ?? s.end, c = s.isTimestamp && s.minutes === 0 ? void 0 : s.minutes, l = Math.min(s.refreshIn ?? 1 / 0, r === void 0 ? 1 / 0 : r - t);
  return {
    state: a,
    ...c !== void 0 ? { minutes: c } : {},
    ...r !== void 0 ? { end: r } : {},
    ...Number.isFinite(l) ? { refreshIn: l } : {}
  };
}
function ja(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const Wc = K`
  :host {
    --noctis-intrinsic-height: 184px;
    --noctis-laundry-wash: #93c9ff;
    --noctis-laundry-rinse: #83deeb;
    --noctis-laundry-spin: #d5bdff;
    --noctis-laundry-dry: #ffc079;
    --noctis-laundry-ready: #bbc4d0;
    --noctis-laundry-unload: #ff9aa6;
    font: 14px/1.35 Roboto, system-ui, sans-serif;
  }

  :host([noctis-light-theme]) {
    --noctis-laundry-wash: #1d548c;
    --noctis-laundry-rinse: #00636d;
    --noctis-laundry-spin: #5b3e93;
    --noctis-laundry-dry: #874308;
    --noctis-laundry-ready: #515e6b;
    --noctis-laundry-unload: #9d394d;
  }

  .viewport {
    container-type: size;
  }

  .backdrop {
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
    opacity: var(--noctis-background-opacity, 100%);
  }

  .backdrop img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 58%;
  }

  .backdrop:is([data-background="night"], [data-background="nocturne"]) img { object-position: center; }
  ha-card[data-background-blur] .backdrop img { filter: blur(var(--noctis-background-blur)); }

  .backdrop::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(0deg, #0d1e2b60, #0d1e2b14);
  }

  .picture-slot {
    grid-area: picture;
    --sprite-ratio: calc(384 / 507);
    position: relative;
    container-type: size;
    place-self: stretch;
    min-width: 0;
    min-height: 0;
  }

  .dryer .picture-slot { --sprite-ratio: calc(384 / 506); }
  [data-finish="light"] .washer .picture-slot { --sprite-ratio: calc(384 / 511); }
  [data-finish="light"] .dryer .picture-slot { --sprite-ratio: calc(384 / 513); }

  .picture {
    position: absolute;
    top: 50%;
    left: 50%;
    width: min(100%, var(--picture-limit, 122px), calc(100cqh * var(--sprite-ratio)));
    aspect-ratio: var(--sprite-ratio);
    transform: translate(-50%, -50%);
    filter: drop-shadow(0 3px 4px #130d0950);
  }

  .plate { display: block; width: 100%; height: 100%; }

  /* Match the centre and the usable circular glass aperture of each cutout. */
  .window {
    position: absolute;
    left: 49.76%;
    top: 47.78%;
    width: 70.05%;
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
    overflow: hidden;
    isolation: isolate;
    border-radius: 50%;
    background: #151718;
  }

  .window.dryer { left: 50%; top: 46.22%; width: 47.78%; }
  [data-finish="light"] .window.washer { left: 49.84%; top: 47.64%; width: 70%; }
  [data-finish="light"] .window.dryer { left: 49.43%; top: 45.58%; width: 46.03%; }

  .window::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    box-shadow: inset 0 0 10px 3px #100c0ad6;
    background: linear-gradient(145deg, #fce4c42c, transparent 38%, transparent 72%, #2b1a1240);
  }

  .drum {
    position: absolute;
    inset: -2%;
    width: 104%;
    height: 104%;
    object-fit: cover;
    border-radius: 50%;
  }

  .window:is([data-state="ready"], [data-state="unavailable"]) { visibility: hidden; }
  .window[data-state="wash"] .drum { animation: laundry-wash 1.7s ease-in-out infinite alternate; }
  .window[data-state="rinse"] .drum { animation: laundry-rinse 1.2s ease-in-out infinite alternate; filter: brightness(1.13) saturate(.62); }
  .window[data-state="rinse"]::after { background: linear-gradient(168deg, #d6f1fc50, transparent 45%, #68b7d44f 90%); }
  .window[data-state="spin"] .drum { animation: laundry-spin 1.7s linear infinite; }
  .window[data-state="dry"] .drum,
  .window:where(.dryer)[data-state="running"] .drum { animation: laundry-dry 5s linear infinite; }
  .window:where(.washer)[data-state="running"] .drum { animation: laundry-rock 2.4s ease-in-out infinite alternate; }
  .window:is([data-state="unload"], [data-state="finished"]) .drum { transform: rotate(12deg); filter: brightness(.84) saturate(.52); }
  .window[data-state="paused"] .drum { filter: brightness(.85); }

  @keyframes laundry-wash { from { transform: rotate(-37deg); } to { transform: rotate(43deg); } }
  @keyframes laundry-rinse { from { transform: rotate(-14deg); } to { transform: rotate(14deg); } }
  @keyframes laundry-rock { from { transform: rotate(-12deg); } to { transform: rotate(12deg); } }
  @keyframes laundry-spin { from { transform: scale(1.14) rotate(0); } to { transform: scale(1.14) rotate(360deg); } }
  @keyframes laundry-dry { from { transform: rotate(0); } to { transform: rotate(360deg); } }

  .band {
    position: relative;
    isolation: isolate;
    height: 100%;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    direction: ltr;
    background: var(--noctis-surface);
    color: var(--noctis-text);
  }

  ha-card[data-background-opacity] { background: transparent; }
  ha-card[data-background-opacity] .band {
    background: color-mix(in srgb, var(--noctis-surface) var(--noctis-background-opacity), transparent);
    --laundry-panel: color-mix(in srgb, var(--noctis-surface) var(--noctis-background-opacity), transparent);
  }
  .band section {
    --time-height: 20px;
    --below-height: calc(2 * var(--time-height) - 3px);
    display: grid;
    grid-template: "name" max-content "info" 24px "timing" var(--below-height) / minmax(0, 1fr);
    align-content: center;
    justify-items: center;
    min-width: 0;
    min-height: 0;
    gap: 3px;
    padding: 5px 9px;
  }
  .band[data-pictures] section {
    grid-template: "name" max-content "picture" minmax(0, 1fr) "info" 24px "timing" var(--below-height) / minmax(0, 1fr);
  }
  .details { display: contents; }
  .machine-name {
    grid-area: name;
    margin: 0;
    max-width: 100%;
    padding: 1px 6px;
    box-sizing: border-box;
    font-size: 16px;
    font-weight: 650;
    line-height: 18.75px;
    text-align: center;
    overflow-wrap: anywhere;
  }
  .band:has(.backdrop) .machine-name {
    color: #f7fbff;
    text-shadow: 0 0 2px #0b111c, 0 1px 2px #0b111c9c;
  }
  :host([noctis-light-theme]) .band[data-faint-background]:has(.backdrop) .machine-name {
    color: var(--noctis-text);
    text-shadow: 0 0 2px #fff;
  }
  .info {
    grid-area: info;
    align-self: center;
    width: min(100%, 160px);
    min-width: 0;
    text-align: center;
  }
  .reading {
    margin: 0;
    padding: 2px 6px;
    border-radius: 9px;
    background: var(--laundry-panel, var(--noctis-surface));
    font-size: 16px;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  .band [data-state="ready"] .reading {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .timing {
    grid-area: timing;
    align-self: start;
    display: grid;
    grid-template: repeat(2, var(--time-height)) / minmax(0, 1fr);
    width: min(100%, 180px);
    margin: 0;
    text-align: center;
    font-size: 13px;
    line-height: var(--time-height);
    font-variant-numeric: tabular-nums;
    color: var(--noctis-muted);
    white-space: nowrap;
  }
  .timing > * {
    grid-area: 1 / 1;
    border-radius: 6px;
    background: var(--laundry-panel, var(--noctis-surface));
  }
  .timing .duration-slot { grid-row: 2; }
  .timing:has(.duration-slot) .end-slot { border-end-start-radius: 0; border-end-end-radius: 0; }
  .timing:has(.end-slot) .duration-slot { border-start-start-radius: 0; border-start-end-radius: 0; }
  .remaining {
    font-size: 17px;
    font-weight: 700;
    color: var(--noctis-text);
  }
  .time-value {
    font-weight: 600;
    color: var(--noctis-text);
  }
  .band :is([data-state="wash"], .washer[data-state="running"]) .phase { color: var(--noctis-laundry-wash); }
  .band [data-state="rinse"] .phase { color: var(--noctis-laundry-rinse); }
  .band [data-state="spin"] .phase { color: var(--noctis-laundry-spin); }
  .band :is([data-state="dry"], .dryer[data-state="running"]) .phase { color: var(--noctis-laundry-dry); }
  .band [data-state="ready"] .phase { color: var(--noctis-laundry-ready); }
  .band [data-state="unload"] .phase {
    color: var(--noctis-laundry-unload);
    font-weight: 700;
    white-space: nowrap;
  }
  .band section:is([data-state="unload"], [data-inspect]) { touch-action: manipulation; }
  .band section[data-inspect] { position: relative; cursor: pointer; }
  .machine-info {
    position: absolute;
    inset: 2px;
    pointer-events: none;
    padding: 0;
    border: 0;
    border-radius: 2px;
    background: none;
    color: inherit;
  }
  .machine-info:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }
  .phase[role="button"] { cursor: pointer; }
  .band :is([data-state="unavailable"], [data-state="paused"]) .phase { color: var(--noctis-muted); }

  .band[data-lateral] section {
    --phase-height: 22px;
    --time-height: 22px;
    --remaining-height: 28px;
    grid-template: "name" max-content "details" max-content / minmax(0, 1fr);
  }
  .band[data-lateral][data-pictures] section {
    grid-template-areas: var(--side-areas);
    grid-template-rows: max-content minmax(0, 1fr);
    grid-template-columns: var(--side-columns);
    column-gap: 5px;
  }
  .band[data-lateral][data-pictures] .washer {
    --side-areas: "name name" "details picture";
    --side-columns: minmax(0, 1.08fr) minmax(0, .92fr);
  }
  .band[data-lateral][data-pictures] .dryer {
    --side-areas: "name name" "picture details";
    --side-columns: minmax(0, .92fr) minmax(0, 1.08fr);
  }
  .band[data-lateral] .details {
    grid-area: details;
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-rows: var(--phase-height) calc(2 * var(--time-height));
    align-self: center;
    width: min(100%, 112px);
    min-width: 0;
  }
  /* The painted panel follows the last filled row. The three layout rows stay reserved. */
  .band[data-lateral] .details::before {
    content: "";
    position: absolute;
    inset: 0 0 auto;
    z-index: -1;
    height: var(--phase-height);
    border-radius: 9px;
    background: var(--laundry-panel, var(--noctis-surface));
  }
  .band[data-lateral] .details:has(.elapsed)::before {
    height: calc(var(--phase-height) + var(--time-height));
  }
  .band[data-lateral] .details:has(.duration-slot)::before {
    height: calc(var(--phase-height) + var(--remaining-height));
  }
  .band[data-lateral] .details:has(.end-slot):has(.duration-slot)::before { height: 100%; }
  .band[data-lateral][data-pictures] .washer .details { justify-self: end; }
  .band[data-lateral][data-pictures] .dryer .details { justify-self: start; }
  .band[data-lateral] .info {
    grid-area: auto;
    align-self: stretch;
    display: grid;
    align-items: center;
    width: 100%;
  }
  .band[data-lateral] .machine-name { font-size: 17px; }
  .band[data-lateral] .reading { padding: 0 2px; font-size: 17px; line-height: 17px; background: none; }
  .band[data-lateral] .timing {
    grid-area: auto;
    grid-template-rows: var(--remaining-height) calc(2 * var(--time-height) - var(--remaining-height));
    width: 100%;
  }
  .band[data-lateral] .timing:has(.elapsed) { grid-template-rows: repeat(2, var(--time-height)); }
  .band[data-lateral] .timing .duration-slot {
    grid-row: 1;
    background: none;
    line-height: var(--remaining-height);
  }
  .band[data-lateral] .timing .remaining { font-size: 22px; letter-spacing: -.025em; }
  .band[data-lateral] .timing .end-slot {
    grid-row: 2;
    line-height: calc(2 * var(--time-height) - var(--remaining-height));
  }
  .band[data-lateral] .estimated-end .time-value { color: inherit; font-weight: inherit; }
  .band[data-lateral] .timing > .elapsed,
  .band[data-lateral] .timing:has(.duration-slot) .end-slot { background: none; }
  @container (width <= 470px) {
    .band section { --time-height: 18px; padding: 5px; }
    .band[data-lateral] section { --phase-height: 32px; --time-height: 18px; --remaining-height: 23px; }
    .picture-slot { --picture-limit: 77px; }
    .band[data-lateral] .picture-slot { --picture-limit: 62px; }
    .band[data-lateral] .washer .picture-slot { margin-inline-end: 10px; }
    .band[data-lateral] .dryer .picture-slot { margin-inline-start: 10px; }
    .machine-name { font-size: 15px; line-height: 17.5px; }
    .band[data-lateral] .machine-name { font-size: 16px; }
    .band[data-lateral][data-pictures] .machine-name { padding-inline: 2px; font-size: 15px; line-height: 16.25px; }
    .reading { font-size: 15px; }
    .band[data-lateral] .reading { font-size: 15px; line-height: 18px; }
    .band[data-lateral] .details[data-long-phase] .reading { font-size: 13.5px; line-height: 16px; }
    .band[data-lateral] [data-state="ready"] .reading {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      white-space: normal;
    }
    .timing { font-size: 12px; }
    .remaining { font-size: 15px; }
    .band[data-lateral] .timing .remaining { font-size: 19px; }
    .band[data-lateral] .timing .end-slot { font-size: 11px; }
  }

  /* Use the phase as the base. Keep the three reserved timing rows in compact layouts. */
  ha-card[data-text-size] .band {
    --phase-size: min(var(--noctis-text-size), 19px);
    --title-size: min(calc(var(--noctis-text-size) * 1.1), 21px);
    --duration-size: min(calc(var(--noctis-text-size) * 1.22), 18px);
  }
  ha-card[data-text-size] .band[data-lateral] {
    --duration-size: min(calc(var(--noctis-text-size) * 1.3), 23px);
  }
  ha-card[data-text-size] .band section .machine-name { font-size: var(--title-size); line-height: 1.12; }
  ha-card[data-text-size] .band section .details .reading { font-size: var(--phase-size); line-height: 1.08; }
  ha-card[data-text-size] .band .timing { font-size: min(calc(var(--phase-size) * .8), 14px); }
  ha-card[data-text-size] .band .timing .remaining { font-size: var(--duration-size); }
  ha-card[data-text-size] .band[data-lateral] .timing .end-slot { font-size: min(.95em, 13px); }
  @container (width <= 470px) {
    ha-card[data-text-size] .band[data-lateral][data-pictures] {
      --phase-size: min(var(--noctis-text-size), 18px, 5cqw);
      --duration-size: min(calc(var(--noctis-text-size) * 1.3), 19px);
      --title-size: min(calc(var(--noctis-text-size) * 1.1), 17px);
    }
    ha-card[data-text-size] .band[data-lateral][data-pictures] .details[data-long-phase] {
      --phase-size: min(var(--noctis-text-size), 14.5px);
    }
  }

  .band[data-static] .window .drum { animation: none; }
  @media (prefers-reduced-motion: reduce) {
    .band .window .drum { animation: none; }
  }
`, Vc = 2880 * 60, tt = 1e-6;
function Gc(i) {
  return ["status", "phase", i.unloadMode === "signal" ? "unload" : "door"].flatMap((t) => {
    const n = i[t];
    return n ? [{ signal: t, source: n }] : [];
  });
}
function Zc(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function Jc(i, e, t, n, a) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const s = [];
  for (const o of i) {
    if (!q(o) || typeof o.s != "string" || typeof o.lu != "number" || !Number.isFinite(o.lu) || o.lu < n - tt || o.lu > a + tt) return;
    const r = q(o.a) ? o.a : void 0;
    if (t.attribute && !r && Ae(o.s)) return;
    const c = !t.attribute && typeof o.lc == "number" ? o.lc : o.lu;
    if (!Number.isFinite(c) || c > o.lu + tt) return;
    const l = Ae(t.attribute && Ae(o.s) ? T(r, t.attribute) : o.s);
    s.push({
      signal: e,
      state: l,
      at: Math.max(c, n),
      recorded: !0,
      boundary: c <= n + tt,
      updatedAt: o.lu
    });
  }
  return s;
}
function Kc(i, e, t, n) {
  const a = q(i) ? i : void 0, s = e.map(({ signal: o, source: r }) => Jc(T(a, r.entity), o, r, t, n));
  return {
    events: s.flatMap((o) => o ?? []),
    complete: s.every((o, r) => !!o || e[r].signal === "phase")
  };
}
function yn(i) {
  return i === "running" || Ge.some((e) => e === i);
}
function ii(i) {
  return yn(i) || i === "paused";
}
function Yc(i) {
  const e = (a) => (a.boundary ? 0 : 2) + Number(a.recorded), t = (a, s) => JSON.stringify([a.signal, a.state, s]), n = new Set(i.filter((a) => a.recorded && !a.boundary).map((a) => t(a, Math.floor(a.at * 1e3))));
  return i.filter((a) => {
    const s = a.at * 1e3, o = Math.round(s);
    return a.recorded || a.at !== o / 1e3 || !n.has(t(a, o));
  }).sort((a, s) => a.at - s.at || e(s) - e(a));
}
function Xc(i, e, t) {
  const n = Yc(e), a = {}, s = (d) => d?.state ? i.states.get(d.state) : void 0;
  let o, r, c = -1 / 0, l = !1, u = 0;
  for (; u < n.length; ) {
    const d = n[u].at, h = { ...a }, m = {};
    for (; u < n.length && n[u].at === d; u++) {
      const S = n[u], z = m[S.signal];
      z ? z.recorded === S.recorded && z.boundary === S.boundary && z.state !== S.state && (m[S.signal] = { ...z, state: void 0 }) : m[S.signal] = S;
    }
    Object.assign(a, m);
    const b = s(a.status), f = s(a.phase), v = s(h.status) !== b, A = s(h.phase) !== f;
    (v && ii(b) && !ii(s(h.status)) || o && yn(b) && A && yn(f)) && (o = void 0), (m.status && !m.status.state || m.phase && h.phase?.state && !m.phase.state) && (c = d, l = !1), l ||= [m.status, m.phase].some((S) => S?.recorded && ii(s(S)));
    const k = (S) => S?.state?.normalize("NFD").replace(/\p{M}/gu, "") === "termine", _ = m.status && v && (b === "finished" || b === "unload") ? m.status : m.phase && A && f === "finished" ? m.phase : b && !ii(b) && k(m.unload) && !k(h.unload) ? m.unload : void 0, x = !!(_?.recorded && !_.boundary && b && l);
    _ && (!o || !o.recorded && x) && (o = { at: d, recorded: x, opened: !1 }, x && (l = !1));
    const $ = m.door, w = r && (r.updatedAt ?? r.at), y = $?.recorded && r?.state === "off" && w !== void 0 && w >= c && w <= d;
    o && t && o.recorded && b && $ && !$.boundary && d > o.at && $.state === "on" && h.door?.state === "off" && y && (o.opened = !0), $?.recorded && (r = $);
  }
  return o;
}
const Xi = [0, 5e3, 3e4];
class Qc {
  config;
  sources = [];
  key;
  session;
  hass;
  state;
  changed;
  live = [];
  last = /* @__PURE__ */ new Map();
  signature;
  history;
  end;
  recordedCycleMatches = !1;
  untimedEnd = !1;
  pendingSince;
  openedAt;
  timer;
  generation = 0;
  busy = !1;
  attempts = 0;
  lookupStartedAt;
  signalNeedsHistory = !1;
  get completedAt() {
    return this.end?.recorded && this.recordedCycleMatches ? this.end.at * 1e3 : void 0;
  }
  get currentCycleMatches() {
    return this.history?.complete === !0 && this.recordedCycleMatches;
  }
  suspend() {
    this.invalidate(), this.hass = void 0, this.history = void 0, this.end = void 0, this.recordedCycleMatches = !1, this.signature = void 0, this.live = [], this.last.clear(), this.untimedEnd = !1, this.pendingSince = void 0, this.openedAt = void 0;
  }
  update(e, t, n, a, s = !1) {
    if (e !== this.config) {
      this.config = e;
      const m = e.unloadMode === "door" ? e.door : e.unloadMode === "signal" ? e.unload : void 0, b = m && e.status ? JSON.stringify([e.unloadMode, e.device, e.status, e.phase, m, [...e.states]]) : void 0;
      b !== this.key && (this.suspend(), this.key = b, this.sources = b ? Gc(e) : []);
    }
    const o = e.unloadMode === "door";
    if (!this.key) return o ? n === "ready" ? "unavailable" : n === "finished" ? "unload" : n : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t;
    const r = Et(n);
    r && !Et(this.state) && this.invalidate(), this.state = n, this.signalNeedsHistory = s, this.changed = a;
    const c = Date.now() / 1e3;
    r && (this.pendingSince = void 0, this.openedAt = void 0);
    let l;
    const u = this.sources.map(({ signal: m, source: b }) => {
      const f = T(t.states, b.entity), v = Zc(b.attribute ? f?.last_updated : f?.last_changed);
      return {
        signal: m,
        state: Ae(Me(t.states, b)),
        stamp: v !== void 0 && v <= c + 5 ? v : void 0
      };
    }), d = JSON.stringify(u);
    if (d !== this.signature) {
      this.signature = d;
      for (const [b, { signal: f, state: v, stamp: A }] of u.entries()) {
        const k = this.last.get(f), _ = A ?? c;
        if (k && k.state === v && (k.at === _ || A === void 0 || this.sources[b].source.attribute)) continue;
        f === "door" && v === "on" && A !== void 0 && k && k.state !== "on" && (!k.stamped || k.at < A) && (l = A);
        const x = { signal: f, state: v, at: _, recorded: !1, boundary: !1, stamped: A !== void 0 };
        this.live.push(x), this.last.set(f, x);
      }
      this.live = this.live.slice(-256);
      const m = u.some(({ signal: b, state: f, stamp: v }) => b !== "door" && v !== void 0 && !!f && ["finished", "unload"].includes(e.states.get(f) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !m : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (!o)
      return (n !== "unload" || !s) && this.clearTimer(), this.schedule(), n;
    if (r) return n;
    const h = u.reduce((m, { signal: b, state: f, stamp: v }) => b !== "door" && v !== void 0 && f && ["finished", "unload"].includes(e.states.get(f) ?? "") ? Math.max(m, v) : m, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && h > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), l !== void 0 && this.pendingSince !== void 0 && l > Math.max(this.pendingSince, h) && (this.openedAt = l), (this.openedAt !== void 0 || this.end?.opened || n === "unavailable") && this.clearTimer(), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= c, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
  }
  replay() {
    this.config && (this.end = Xc(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
  }
  matchesCurrentCycle() {
    const e = /* @__PURE__ */ new Map();
    for (const t of this.history?.events ?? []) {
      const n = e.get(t.signal);
      (!n || (n.updatedAt ?? n.at) <= (t.updatedAt ?? t.at)) && e.set(t.signal, t);
    }
    return this.sources.every(({ signal: t }) => {
      if (t === "door") return !0;
      const n = this.last.get(t), a = e.get(t);
      return t === "phase" && (!n?.state || !a) ? !0 : !!n && !!a && a.state === n.state && (a.updatedAt ?? a.at) + tt >= n.at;
    });
  }
  contactMatches() {
    const e = this.last.get("door"), t = this.history?.events.filter((n) => n.signal === "door").at(-1);
    return !!e && !!t && t.state === e.state && (t.updatedAt ?? t.at) + tt >= e.at;
  }
  invalidate() {
    this.generation++, this.attempts = 0, this.lookupStartedAt = void 0, this.clearTimer();
  }
  stopLookup() {
    this.attempts = Xi.length, this.clearTimer();
  }
  clearTimer() {
    window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= Xi.length || this.state === "unavailable" || Et(this.state)) return;
    if (this.config?.unloadMode === "door") {
      if (this.end?.opened || this.openedAt !== void 0 || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.currentCycleMatches && (this.completedAt !== void 0 && this.contactMatches() || !this.end && !this.untimedEnd && this.state === "ready")) return;
    } else if (this.state !== "unload" || !this.signalNeedsHistory || this.completedAt !== void 0) return;
    this.lookupStartedAt ??= performance.now();
    const e = Math.max(0, this.lookupStartedAt + Xi[this.attempts] - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++;
    const t = this.generation, n = this.sources, a = Date.now(), s = a - Vc * 1e3;
    let o;
    try {
      const r = await Promise.race([
        e.callWS({
          type: "history/history_during_period",
          entity_ids: [...new Set(n.map(({ source: c }) => c.entity))],
          start_time: new Date(s).toISOString(),
          end_time: new Date(a).toISOString(),
          include_start_time_state: !0,
          significant_changes_only: !1,
          minimal_response: !1,
          no_attributes: n.every(({ source: c }) => !c.attribute)
        }),
        new Promise((c, l) => {
          o = window.setTimeout(() => l(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const c = Kc(r, n, s / 1e3, a / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(o), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
const Rt = ["status", "phase", "remaining", "unload"];
function to(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function La(i, e) {
  const t = T(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function Qi(i) {
  return Ge.some((e) => i.includes(e));
}
function $n(i, e, t) {
  const n = {}, a = [];
  if (!t || !T(i?.devices, t)) return { preset: n, ambiguous: a };
  const s = ki(i, e, t), o = (f) => La(i, f).map(kc), r = s.entities("status").filter((f) => {
    const v = o(f);
    return v.includes("ready") && v.includes("running") && !Qi(v);
  }), c = s.entities("status").filter((f) => {
    const v = o(f);
    return v.includes("ready") && Qi(v);
  }), l = r.length ? r : c, u = s.entities("phase").filter((f) => !l.includes(f) && Qi(o(f))), d = s.entities("remaining").flatMap((f) => {
    const v = Zt(i, { entity: f });
    return v ? [{ id: f, format: v }] : [];
  }), h = d.filter(({ format: f }) => f !== "timestamp"), m = (h.length ? h : d).map(({ id: f }) => f), b = Object.entries(i?.entities ?? {}).flatMap(([f, v]) => {
    if (v?.device_id !== t) return [];
    const A = La(i, f).map(Ae);
    return ["en cours", "terminé", "vidé"].every((k) => A.includes(k)) ? [f] : [];
  });
  for (const [f, v] of Object.entries({ status: l, phase: u, remaining: m, unload: b }))
    v.length > 1 && a.push(f), v.length === 1 && (n[f] = f === "remaining" ? { entity: v[0], format: "auto" } : v[0]);
  return { preset: n, ambiguous: a };
}
function io(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const a = new Set(Rt.filter((s) => Array.isArray(i.detected_sources) && i.detected_sources.includes(s)));
  if (e !== i.device) {
    for (const s of a) delete n[s];
    a.clear();
  }
  for (const s of Rt)
    n[s] !== void 0 || t[s] === void 0 || s === "unload" && !to(i) || (n[s] = t[s], a.add(s));
  return a.size ? n.detected_sources = [...a] : delete n.detected_sources, n;
}
function Ra(i, e, t) {
  if (typeof t.device == "string" && t.device.trim()) return t.device.trim();
  const n = new Set(Rt.flatMap((s) => {
    const o = t[s], r = typeof o == "string" ? o : q(o) && typeof o.entity == "string" ? o.entity : void 0, c = T(i?.entities, r)?.device_id;
    return c ? [c] : [];
  }));
  if (n.size > 1) return;
  const a = ki(i, e).devices.filter((s) => !n.size || n.has(s));
  return a.length === 1 ? a[0] : void 0;
}
function no(i, e) {
  const t = q(e.washer) ? e.washer : {}, n = q(e.dryer) ? e.dryer : {}, a = Ra(i, "washer", t), s = Ra(i, "dryer", n);
  return !a || a !== s ? { washer: a, dryer: s } : { washer: t.device ? a : void 0, dryer: n.device ? s : void 0 };
}
function Fa(i, e) {
  if (e.automatic_sources !== !0 || !i) return e;
  const t = { ...e }, n = no(i, e);
  for (const a of ["washer", "dryer"]) {
    const s = t[a];
    if (s !== void 0 && !q(s)) continue;
    const o = s ?? {}, r = n[a];
    r && (t[a] = io(o, r, $n(i, a, r).preset));
  }
  return t;
}
function el(i, e, t) {
  const n = new URL(i.hassUrl?.("") || window.location.origin, window.location.origin);
  return "noctis-laundry-unload:" + JSON.stringify([
    n.origin + n.pathname.replace(/\/+$/, ""),
    e,
    t.device,
    t.status,
    t.phase,
    t.unloadMode,
    t.unload,
    t.door,
    [...t.states]
  ]);
}
function tl(i, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const n = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((a) => {
    const s = T(i.states, a?.entity);
    if (!s || s.state === "unknown" || s.state === "unavailable") return;
    const o = a?.attribute ? s.last_updated : s.last_changed;
    return o && Number.isFinite(Date.parse(o)) ? o : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class il {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, a, s) {
    const o = el(e, t, n), r = a === "unload" ? tl(e, n, s) : void 0, c = a === "running" || a === "paused" || Ge.some((u) => u === a), l = this.key === o && r !== void 0 && r !== this.cycle && !this.cycle?.startsWith("recorder:") && r.startsWith("recorder:") && s !== void 0 && this.confirmedAt !== void 0 && s <= this.confirmedAt;
    if ((this.key !== o || this.cycle !== r && !l || a !== "unload") && (this.confirmed = !1, this.confirmedAt = void 0), c && (!this.wasActive || this.key !== o))
      try {
        window.localStorage.removeItem(o);
      } catch {
      }
    if (this.key = o, this.cycle = r, this.wasActive = c, this.confirmed && l && this.confirm(), a !== "unload") return !1;
    if (this.confirmed) return !0;
    try {
      return r !== void 0 && window.localStorage.getItem(o) === r;
    } catch {
      return !1;
    }
  }
  confirm() {
    if (this.confirmed = !0, this.confirmedAt ??= Date.now(), this.key && this.cycle !== void 0)
      try {
        window.localStorage.setItem(this.key, this.cycle);
      } catch {
      }
  }
}
const nl = {
  ...xi,
  unavailable: "Indisponible"
}, Ha = 400;
function Ua(i) {
  const { device: e, status: t, phase: n, remaining: a, estimatedEnd: s, door: o, unload: r, unloadMode: c } = i;
  return JSON.stringify([e, t, n, a, s, o, r, c]);
}
const $e = (i) => new URL(i, import.meta.url).href, al = {
  night: $e("cozy-laundry-night.webp"),
  original: $e("cozy-laundry-original.webp"),
  slate: $e("cozy-laundry-nook.webp"),
  nocturne: $e("cozy-laundry-nocturne.webp")
}, ve = [
  { side: "washer", image: $e("cozy-laundry-wash.jpg"), plates: {
    dark: $e("cozy-laundry-washer-dark.webp"),
    light: $e("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: $e("cozy-laundry-dry.jpg"), plates: {
    dark: $e("cozy-laundry-dryer-dark.webp"),
    light: $e("cozy-laundry-dryer-light.webp")
  } }
];
class sl extends re {
  static styles = [Li, Pi, Wc];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(mn);
  }
  static getStubConfig() {
    return { type: `custom:${mt}`, background: "night", automatic_sources: !0 };
  }
  config = ct({});
  rawConfig = {};
  homeAssistant;
  observations = ve.map(() => ({}));
  doors = ve.map(() => new Qc());
  completions = ve.map(() => new Fc());
  confirmations = ve.map(() => new il());
  machinePresses = /* @__PURE__ */ new Map();
  readings = ve.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470;
    t !== this.isWide && (this.isWide = t, this.config.infoPosition === "auto" && this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant, n = ve.map((a, s) => this.machineEntity(s));
    if (this.homeAssistant = e, this.rawConfig.automatic_sources === !0) {
      const a = ct(Fa(e, this.rawConfig));
      ve.some(({ side: s }) => Ua(a[s]) !== Ua(this.config[s])) && this.clearMachinePresses(), this.config = a;
    }
    this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone || n.some((a, s) => a !== this.machineEntity(s))) && this.requestUpdate();
  }
  setConfig(e) {
    this.rawConfig = q(e) ? e : {}, this.config = ct(q(e) ? Fa(this.homeAssistant, e) : e), this.clearMachinePresses(), this.updateReadings(), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 12, min_columns: 12, max_columns: 12, rows: this.config.infoPosition === "beside" ? 2 : 3, min_rows: 2 };
  }
  getCardSize() {
    return 4;
  }
  connectedCallback() {
    super.connectedCallback(), this.updateReadings(), this.updateComplete.then(() => {
      const e = this.renderRoot.querySelector(".viewport");
      this.isConnected && e && this.widthObserver.observe(e);
    });
  }
  disconnectedCallback() {
    this.clearRefresh(), this.clearMachinePresses();
    for (const e of this.doors) e.suspend();
    for (const e of this.completions) e.reset();
    this.widthObserver.disconnect(), super.disconnectedCallback();
  }
  clearRefresh() {
    window.clearTimeout(this.refreshTimer), this.refreshTimer = void 0;
  }
  inEditor() {
    if (this.preview) return !0;
    let e = this.parentNode;
    for (; e; ) {
      if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
      e = e instanceof ShadowRoot ? e.host : e.parentNode;
    }
    return !1;
  }
  confirmUnload(e, t) {
    !this.isConnected || this.inEditor() || !this.homeAssistant || this.readings[e].state !== "unload" || (t.preventDefault(), t.stopPropagation(), this.confirmations[e].confirm(), this.cancelMachinePress(e), this.updateReadings());
  }
  machineEntity(e) {
    const t = this.config[ve[e].side];
    return [t.status, t.phase, t.remaining, t.estimatedEnd].find((a) => T(this.homeAssistant?.states, a?.entity))?.entity;
  }
  cancelMachinePress(e) {
    window.clearTimeout(this.machinePresses.get(e)?.timer), this.machinePresses.delete(e);
  }
  clearMachinePresses() {
    for (const e of this.machinePresses.keys()) this.cancelMachinePress(e);
  }
  pressMachine(e, t) {
    if (t.button !== 0 || !this.isConnected || this.inEditor() || !this.homeAssistant) return;
    const n = this.machineEntity(e), a = this.readings[e].state === "unload";
    if (t.detail === 0) {
      this.cancelMachinePress(e), n && De(this, n);
      return;
    }
    if (!n && !a) return;
    const s = this.machinePresses.get(e), { clientX: o, clientY: r, timeStamp: c } = t;
    if (this.cancelMachinePress(e), s && c - s.time < Ha && Math.hypot(s.x - o, s.y - r) < 24) {
      s.unload && this.confirmUnload(e, t);
      return;
    }
    if (t.detail > 1) return;
    const l = window.setTimeout(() => {
      this.machinePresses.delete(e), n && this.isConnected && !this.inEditor() && n === this.machineEntity(e) && De(this, n);
    }, Ha);
    this.machinePresses.set(e, { time: c, x: o, y: r, unload: a, timer: l });
  }
  updateReadings() {
    const e = Date.now(), t = ve.map(({ side: s }, o) => {
      const r = this.config[s], c = Bc(r, this.homeAssistant, e, this.observations[o]), l = this.doors[o], u = this.completions[o], d = r.unloadMode === "door", h = d ? void 0 : u.update(
        r,
        this.homeAssistant,
        c.state,
        c.state,
        e,
        c.completedAt,
        c.completedAt
      ), m = this.isConnected ? l.update(r, this.homeAssistant, c.state, () => this.updateReadings(), h === void 0) : c.state, b = d ? l.completedAt : c.completedAt;
      if (this.homeAssistant && !this.inEditor() && this.confirmations[o].update(this.homeAssistant, s, r, m, b))
        return l.stopLookup(), { state: "ready" };
      const f = d ? u.update(
        r,
        this.homeAssistant,
        m,
        c.state,
        e,
        b ?? c.completedAt,
        b
      ) : h ?? (l.completedAt === void 0 ? void 0 : u.update(
        r,
        this.homeAssistant,
        m,
        c.state,
        e,
        void 0,
        l.completedAt
      ));
      return m === "unload" ? eo(f, e) : m === c.state ? c : { state: m };
    });
    t.some(({ state: s, minutes: o, end: r, completedAt: c, elapsed: l }, u) => {
      const d = this.readings[u];
      return s !== d.state || o !== d.minutes || r !== d.end || c !== d.completedAt || l !== d.elapsed;
    }) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const a = Math.min(...t.map((s) => s.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(a) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(a, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return Pt("Buanderie", p`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-faint-background=${this.config.backgroundOpacity !== void 0 && this.config.backgroundOpacity <= 40}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? p`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${al[t]} alt=""></div>
        ` : g}
        ${ve.map(({ side: n, image: a, plates: s }, o) => {
      const { state: r, minutes: c, end: l, elapsed: u } = this.readings[o], d = r === "ready" ? this.config.readyLabel : nl[r], h = l === void 0 ? void 0 : Ec(l, this.homeAssistant), m = l === void 0 || !h ? g : p`
            <time class="end-slot estimated-end" datetime=${new Date(l).toISOString()}
              title=${`Fin prévue le ${h.date} à ${h.time}`}>${e ? "(à " : "à "}<span class="time-value">${h.time}</span>${e ? ")" : g}</time>
          `, b = c === void 0 ? g : p`
            <span class="duration-slot">${e ? g : "dans "}<span class="remaining">${ja(c)}</span></span>
          `, f = gn[n], v = r === "unload" && !this.inEditor(), A = !this.inEditor() && !!this.machineEntity(o);
      return p`
            <section class=${n} data-state=${r} ?data-inspect=${A} aria-labelledby=${`${n}-name`}
              @click=${(k) => this.pressMachine(o, k)}>
              <h3 class="machine-name" id=${`${n}-name`}>${f}</h3>
              ${A ? p`
                <button class="machine-info" type="button" aria-label=${`Fiche Home Assistant · ${f}`}></button>
              ` : g}
              ${this.config.showAppliances ? p`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${s[this.config.finish]} alt="">
                    <div class="window ${n}" data-state=${r}>
                      <img class="drum" src=${a} alt="">
                    </div>
                  </div>
                </div>
              ` : g}
              <div class="details" ?data-long-phase=${d.length >= 10}>
                <div class="info">
                  <p class="reading" title=${r === "ready" ? this.config.readyLabel : g}>
                    <span class="phase" aria-live="polite" role=${v ? "button" : g}
                      tabindex=${v ? "0" : g}
                      aria-label=${v ? `${f} à vider. Confirmer le vidage` : g}
                      @keydown=${(k) => {
        !k.repeat && (k.key === "Enter" || k.key === " ") && this.confirmUnload(o, k);
      }}>${d}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${h !== void 0 || c !== void 0 || u !== void 0}>
                  ${e ? [b, m] : [m, b]}
                  ${u === void 0 ? g : p`
                    <span class="elapsed">depuis <span class="time-value">${ja(u)}</span></span>
                  `}
                </p>
              </div>
            </section>
          `;
    })}
      </div>
    `, this.config.backgroundOpacity, this.config.backgroundBlur, this.config.textSize);
  }
}
const Ba = { washer: "Lave-linge", dryer: "Sèche-linge" }, en = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, ol = ["phase", "remaining", "estimated_end", "unload"], zt = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function Re(i) {
  return typeof i == "string" ? i : q(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class rl extends re {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  navigation = new Vt(this);
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${mt}` };
  }
  setConfig(e) {
    ct(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return q(t) ? t : {};
  }
  updateConfig(e) {
    try {
      ct(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, Wt(this, e), !0;
  }
  updateMachine(e, t, n) {
    const a = { ...this.machine(e) };
    if (n === void 0 ? delete a[t] : a[t] = n, Rt.some((s) => s === t) && Array.isArray(a.detected_sources)) {
      const s = a.detected_sources.filter((o) => o !== t);
      s.length ? a.detected_sources = s : delete a.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: a });
  }
  updateDevice(e, t) {
    const { preset: n } = $n(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: io(this.machine(e), t, n) });
  }
  updateSource(e, t, n, a) {
    const s = this.machine(e)[t], o = typeof a == "string" && a.trim() ? n === "attribute" ? a : a.trim() : void 0;
    if (n === "entity" && (!o || !q(s))) {
      const c = o && t === "remaining" && s === void 0 ? { entity: o, format: "auto" } : o;
      this.updateMachine(e, t, c);
      return;
    }
    const r = q(s) ? { ...s } : { entity: Re(s) };
    o === void 0 ? delete r[n] : Object.assign(r, { [n]: o }), this.updateMachine(e, t, r);
  }
  selector(e, t, n, a, s) {
    return ft(this.hass, e, t, n, a, s);
  }
  scopeToggle(e, t, n) {
    return p`
      <label class="scope">
        <input type="checkbox" .checked=${t.has(e)} @change=${(a) => {
      a.currentTarget.checked ? t.add(e) : t.delete(e), this.requestUpdate();
    }}>
        ${n}
      </label>
    `;
  }
  devicePicker(e, t, n) {
    const s = (n ? [.../* @__PURE__ */ new Set([...t, n])] : t).map((r) => {
      const c = T(this.hass?.devices, r);
      return { value: r, label: c?.name_by_user || c?.name || c?.model || r };
    }), o = this.allDevices.has(e) ? { device: {} } : { select: { options: s, mode: "dropdown" } };
    return this.selector(
      "device",
      Ba[e],
      o,
      n,
      (r) => this.updateDevice(e, typeof r == "string" && r ? r : void 0)
    );
  }
  sourcePicker(e, t, n, a) {
    const s = n[t], o = Re(s), r = t === "door" ? { filter: [{ domain: [.../* @__PURE__ */ new Set(["binary_sensor", ...o ? [o.split(".")[0]] : []])] }] } : {}, c = this.allEntities.has(e) ? r : { include_entities: o ? [.../* @__PURE__ */ new Set([...a, o])] : a }, l = T(this.hass?.states, o);
    return p`${this.selector(
      t,
      en[t],
      { entity: c },
      o,
      (u) => this.updateSource(e, t, "entity", u)
    )}
      ${o && this.hass?.states && (!l || ["unavailable", "unknown"].includes(l.state)) ? p`<small>Source indisponible · ${o}</small>` : g}`;
  }
  machineDevice(e, t) {
    const n = this.machine(e), a = typeof n.device == "string" ? n.device : void 0, s = ki(this.hass, e, a);
    return p`<div class="noctis-source" data-machine-device=${e}>
      ${this.devicePicker(e, s.devices, a)}
      ${!a && t ? p`<small data-auto-device=${e}>Détecté automatiquement ·
        ${T(this.hass?.devices, t)?.name_by_user || T(this.hass?.devices, t)?.name || t}
      </small>` : g}
      ${a && this.hass?.devices && !T(this.hass.devices, a) ? p`<small>Appareil indisponible · ${a}</small>` : g}
    </div>`;
  }
  stateField(e, t, n) {
    const a = n[t], s = Array.isArray(a) ? a.join(`
`) : "";
    return p`
      <label class="mapping">
        <span>${xi[t]}</span>
        <textarea rows="1" data-state=${t} .value=${s} @change=${(o) => {
      const r = o.currentTarget, c = r.value.split(`
`).map((d) => d.trim()).filter(Boolean), l = this.machine(e).states, u = { ...q(l) ? l : bn };
      c.length ? u[t] = c : delete u[t], this.updateMachine(e, "states", u) || (r.value = s);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e, t, n) {
    const a = this.machine(e), s = typeof a.device == "string" ? a.device : void 0, o = ki(this.hass, e, s ?? n), { preset: r, ambiguous: c } = $n(this.hass, e, s ?? n), l = (_) => _ !== "unload" || to(a), u = c.filter((_) => !a[_] && l(_)), d = (_) => {
      const x = n && !a[_] && l(_) || Array.isArray(a.detected_sources) && a.detected_sources.includes(_) ? Re(a[_]) ?? Re(r[_]) : void 0;
      return p`<div class="noctis-source">
        ${this.sourcePicker(e, _, a, o.entities(_))}
        ${x ? p`<small data-auto-source=${_}>Détecté automatiquement ·
          ${T(this.hass?.states, x)?.attributes.friendly_name ?? x}</small>` : g}
      </div>`;
    }, h = a.remaining, m = Re(h), b = q(h) ? h.format ?? "minutes" : "minutes", f = b === "auto" && m ? Zt(this.hass, {
      entity: m,
      attribute: q(h) && typeof h.attribute == "string" ? h.attribute.trim() : void 0
    }) : b, v = Re(a.phase), A = T(this.hass?.states, v)?.attributes.friendly_name, k = ["status", ...ol].filter((_) => (_ !== "unload" || t === "signal") && Re(a[_]));
    return p`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${gn[e]}</summary>
        <div class="fields">
          ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils dans l’accueil")}
          ${!s && n ? p`<button type="button" class="complete" @click=${() => this.updateDevice(e, n)}>
            Conserver l’appareil détecté</button>` : g}
          ${!s && !n && this.config.automatic_sources === !0 && o.devices.length ? p`<small>Aucun appareil affecté automatiquement. Choisissez l’appareil dans l’accueil.</small>` : g}
          ${s && Rt.some((_) => r[_] && !a[_] && l(_)) ? p`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, s)}>Compléter les sources</button>
          ` : g}
          ${d("status")}
          ${d("remaining")}
          ${v || m ? p`
            <div class="summary">
              ${v ? p`<p>Phase du cycle · ${typeof A == "string" ? A : v}</p>` : g}
              ${m ? p`<p>${f ? `Format du temps restant · ${fn[f]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : g}
            </div>
          ` : g}
          ${u.length ? p`<p>Plusieurs sources possibles pour ${u.map((_) => en[_].toLowerCase()).join(", ")}.</p>` : g}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${d("phase")}
              ${t === "signal" ? d("unload") : g}
              ${t === "door" ? p`
                ${d("door")}
                <p>Le passage de porte fermée à ouverte après la fin du cycle sert de signal de vidage.</p>
              ` : g}
              ${d("estimated_end")}
              ${m ? this.selector(
      "format",
      "Format du temps restant",
      zt(fn),
      b,
      (_) => this.updateSource(e, "remaining", "format", _)
    ) : g}
              ${k.map((_) => {
      const x = a[_];
      return p`
                  <label class="attribute">
                    <span>Attribut · ${en[_]}</span>
                    <input type="text" data-field=${`attribute-${_}`}
                      .value=${q(x) ? x.attribute ?? "" : ""}
                      @input=${($) => this.updateSource(e, _, "attribute", $.currentTarget.value)}>
                  </label>
                `;
    })}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    const { washer: e, dryer: t, background: n } = ct(this.config), a = this.config.automatic_sources === !0 ? no(this.hass, this.config) : { washer: void 0, dryer: void 0 }, s = ["washer", "dryer"];
    return p`${this.error ? p`<p class="error" role="alert">${this.error}</p>` : g}
    ${this.navigation.render({
      essentials: p`${s.map((o) => this.machineDevice(o, a[o]))}`,
      sources: { summary: "Détection, cycles et contacts de porte", fields: p`
        <label class="source-option"><input type="checkbox" .checked=${this.config.automatic_sources === !0}
          @change=${(o) => this.updateConfig({
        ...this.config,
        automatic_sources: o.currentTarget.checked
      })}> Détecter automatiquement les sources</label>
        ${this.machineFields("washer", e.unloadMode, a.washer)}
        ${this.machineFields("dryer", t.unloadMode, a.dryer)}` },
      appearance: p`
            ${this.selector("background", "Fond", zt(Gs), n, (o) => {
        const r = { ...this.config, background: o ?? "none" };
        delete r.show_background, this.updateConfig(r);
      })}
            ${Bt(this.config, (o, r) => {
        const c = { ...this.config };
        r === void 0 ? delete c[o] : c[o] = r, this.updateConfig(c);
      })}
            ${this.selector(
        "finish",
        "Finition des machines",
        zt(Js),
        this.config.finish ?? "dark",
        (o) => this.updateConfig({ ...this.config, finish: o ?? "dark" })
      )}`,
      display: p`
            ${this.selector(
        "info_position",
        "Position des informations",
        zt(Zs),
        this.config.info_position ?? "auto",
        (o) => this.updateConfig({ ...this.config, info_position: o ?? "auto" })
      )}
            ${this.selector(
        "ready_label",
        "Libellé au repos",
        { text: { placeholder: xi.ready } },
        typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
        (o) => {
          const r = { ...this.config };
          typeof o == "string" && o.trim() ? r.ready_label = o : delete r.ready_label, this.updateConfig(r);
        }
      )}
            ${Object.entries(Vs).map(([o, r]) => p`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[o] !== !1}
                  @change=${(c) => this.updateConfig({ ...this.config, [o]: c.currentTarget.checked })}>
                ${r}
              </label>
            `)}`,
      actions: { summary: "Suivi de vidage après le cycle", fields: p`
        ${s.map((o) => p`<div data-machine-action=${o}>${this.selector(
        "unload_mode",
        `Suivi du vidage · ${Ba[o]}`,
        zt(Ks),
        o === "washer" ? e.unloadMode : t.unloadMode,
        (r) => this.updateMachine(o, "unload_mode", r ?? "none")
      )}</div>`)}` },
      advanced: { summary: "Correspondances avec les états bruts", fields: p`
        ${s.map((o) => {
        const r = this.machine(o).states;
        return p`<details class="states" data-machine-states=${o}>
            <summary>${`Correspondances des états · ${gn[o]}`}</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${Zn.map((c) => this.stateField(o, c, q(r) ? r : bn))}
            </div>
          </details>`;
      })}
      ` }
    })}`;
  }
  static styles = [Gt, K`
    .editor, .fields { display: grid; gap: 12px; }
    details { border: 1px solid var(--divider-color, #6b7280); border-radius: 8px; min-width: 0; }
    summary { cursor: pointer; padding: 10px 12px; font-weight: 600; }
    .fields { padding: 0 12px 12px; }
    ha-selector { display: block; min-width: 0; }
    p { margin: 0; color: var(--secondary-text-color); }
    .mapping, .scope { display: flex; gap: 8px; align-items: center; }
    .mapping > span { flex: 0 0 6em; }
    .attribute { display: grid; gap: 4px; }
    textarea, input[type="text"] {
      width: 100%; min-width: 0; box-sizing: border-box; padding: 6px;
      font: inherit; color: var(--primary-text-color); background: var(--secondary-background-color);
      border: 1px solid var(--divider-color, #6b7280); border-radius: 4px;
    }
    textarea { resize: vertical; }
    .error { color: var(--error-color, #b91c1c); }
    .complete {
      justify-self: start;
      padding: 6px 12px;
      border: 1px solid var(--divider-color, #6b7280);
      border-radius: 6px;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      font: inherit;
      cursor: pointer;
    }
  `];
}
const it = {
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
function wn(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function Ai(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const a = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (a?.startsWith("data:image/webp;base64,")) return a;
  }
  return new URL(n, import.meta.url).href;
}
function cl(i, e = []) {
  return it[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: Ai(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: Ai(i, n) }
  }] : []);
}
function Si(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function ll(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!q(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !Si(e.mask, !0) || e.layer !== void 0 && !Si(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function dl(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((o) => Math.round(o * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const a = i.xy_color;
  if (Array.isArray(a) && a.length === 2 && a.every(Number.isFinite) && a[0] >= 0 && a[1] > 0 && a[0] + a[1] <= 1) {
    const [o, r] = a, c = 1 - o - r, l = [3.2406 * o - 1.5372 * r - 0.4986 * c, -0.9689 * o + 1.8758 * r + 0.0415 * c, 0.0557 * o - 0.204 * r + 1.057 * c], u = Math.max(...l);
    if (u > 0) return `rgb(${l.map((d) => Math.round(255 * Math.max(0, d / u) ** (1 / 2.2))).join(",")})`;
  }
  const s = i.color_temp_kelvin;
  if (typeof s == "number" && Number.isFinite(s) && s > 0) {
    const o = Math.max(0, Math.min(1, (s - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + o * 119)},${Math.round(52 + o * 203)})`;
  }
  return e;
}
function ni(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const a = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: a, color: t };
  const s = e.attributes, o = Array.isArray(s.supported_color_modes) ? s.supported_color_modes : [s.color_mode], r = o.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), c = s.brightness, l = r && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, u = o.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: a * l, color: i.dynamic && u ? dl(s, t) : t };
}
function ul(i, e) {
  const t = new Set(i.map((c) => c.entity)), n = e?.connected === !1 ? void 0 : e?.states, a = (c) => {
    const l = T(n, c)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((u) => typeof u == "string") : [];
  }, s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  function r(c) {
    const l = s.get(c);
    if (l) return l;
    const u = [c], d = new Set(u), h = /* @__PURE__ */ new Set();
    for (; u.length; ) {
      const b = u.pop(), f = a(b);
      f.length || h.add(b);
      for (const v of f)
        d.has(v) || (d.add(v), u.push(v));
    }
    d.delete(c);
    const m = { seen: d, leaves: h };
    return s.set(c, m), m;
  }
  return i.map((c) => {
    const l = T(n, c.entity);
    if (l?.state !== "on" || !a(c.entity).length) return ni(c, l);
    const { seen: u, leaves: d } = r(c.entity), h = new Set(d);
    for (const b of u)
      if (t.has(b))
        for (const f of r(b).leaves) h.delete(f);
    for (const b of h)
      o.has(b) ? h.delete(b) : o.add(b);
    if (h.size === d.size) return ni(c, l);
    let m = ni(c);
    for (const b of h) {
      const f = ni(c, T(n, b));
      f.power > m.power && (m = f);
    }
    return m;
  });
}
function N(i, e, t, n, a, s = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${a}" rx="${s}"/>`;
}
const X = "#101426", ce = "url(#oak)", he = "url(#cloth)", xn = "url(#sky)", Mi = (i) => N(i, 312, 10, 82, X), Wa = Mi(352) + Mi(676) + N(335, 299, 369, 17, ce), Va = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', Ga = (i) => N(i, 253, 77, 60, he, 14), Qe = (i) => Mi(i + 5) + Mi(i + 86) + N(i, 259, 100, 79, he, 22), hl = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + N(128, 306, 74, 87, ce, 21), pl = N(385, 0, 3, 104, X) + N(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${X}"/>`, tn = Array.from({ length: 5 }, (i, e) => N(300 + e * 58, 130, 56, 160, he)).join(""), ai = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${X}" stroke="#637189" stroke-width="8"/>`, ml = [0, 1, 2].map((i) => N(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, ce) + N(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, X)).join(""), Ot = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", N(302, 228, 400, 149, he, 34) + Ga(343) + Ga(580) + N(282, 293, 445, 83, X, 24) + N(329, 309, 351, 35, he, 13) + N(449, 363, 83, 55, X) + N(382, 355, 214, 15, ce, 8)],
  cuisine: ["Cuisine", tn + N(276, 54, 347, 127, ce) + N(280, 181, 339, 4, "#ffcb81") + Va + N(245, 274, 482, 112, ce) + N(230, 268, 510, 13, "#bdb7b7") + N(325, 293, 126, 87, X) + N(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Qe(305) + Qe(588) + Wa + Qe(394) + N(485, 239, 42, 60, ce, 20) + N(496, 224, 19, 25, ce)],
  chambre: ["Chambre", N(264, 188, 358, 183, ce, 34) + N(280, 235, 152, 74, "#e1c4ab", 24) + N(447, 235, 151, 74, "#bcaeae", 24) + N(245, 286, 479, 109, he, 27) + N(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", Wa + N(511, 233, 19, 68, X) + N(411, 147, 222, 130, X, 9) + N(417, 153, 210, 115, xn) + Qe(379) + N(368, 227, 122, 98, he, 19)],
  bains: ["Salle de bains", tn + Va + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${he}"/>` + N(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", tn + N(349, 203, 117, 139, "#c2cad4", 14) + N(389, 311, 98, 79, he, 10) + N(353, 283, 229, 77, "#a4adbf", 38) + N(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", N(288, 187, 403, 202, he) + N(271, 171, 437, 22, ce) + ai(391, 300) + ai(586, 300) + N(299, 201, 380, 22, X) + N(479, 111, 77, 60, he, 14)],
  garage: ["Garage", N(232, 56, 493, 335, X) + Array.from({ length: 6 }, (i, e) => N(240, 65 + e * 50, 478, 47, he)).join("") + ai(357, 345) + ai(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + N(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", N(311, 48, 203, 342, ce) + N(470, 211, 31, 8, "#f4c985") + N(536, 306, 159, 82, X) + N(523, 291, 184, 20, ce)],
  couloir: ["Couloir", ml + N(398, 125, 125, 195, xn) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", N(0, 247, 800, 9, X) + Array.from({ length: 10 }, (i, e) => N(20 + e * 80, 251, 5, 120, X)).join("") + Qe(290) + Qe(579) + N(470, 304, 10, 95, X) + N(409, 299, 134, 11, ce)]
}, Za = /* @__PURE__ */ new Map();
function _n(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = Za.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (s, o) => N(o * 47, 154 + o * 73 % 107, 49, 225, "#303653") + N(o * 47 + 13, 184 + o * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${N(0, 0, 800, 450, xn)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : N(-117, -240, 635, 611, "url(#wall)") + N(532, 0, 10, 375, X) + N(738, 0, 14, 375, X)}
    ${N(0, 368, 800, 83, X)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${hl}${Ot[i][1]}${pl}</svg>`, a = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return Za.set(i, a), a;
}
function ao(i, e = !1) {
  if (Si(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function gl(i) {
  if (i === void 0) return;
  if (!q(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Ot, i.scene) || i.url !== void 0) || i.url !== void 0 && !ao(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(it, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${wn(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (ll(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function so(i, e) {
  const t = i.cozy ? Ai(i.cozy) : i.scene ? _n(i.scene) : i.url;
  if (!t) return g;
  const n = i.x ?? 50, a = i.y ?? 50;
  return ht(t, p`<div class="scene" aria-hidden="true" style=${H({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${H({
    left: `${n}%`,
    top: `${a}%`,
    transformOrigin: `${n}% ${a}%`,
    transform: `translate(${-n}%,${-a}%) scale(${(i.zoom ?? 100) / 100})`,
    opacity: String((i.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(s) => {
    const o = s.currentTarget, r = o.parentElement;
    o.naturalHeight && r && (r.style.setProperty("--ratio", String(o.naturalWidth / o.naturalHeight)), r.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((s, o) => {
    const r = e[o], c = s.mask ?? s.layer, l = c ? `url("${c}")` : void 0;
    return p`<div class="emitter" data-kind=${s.layer ? "layer" : s.mask ? "mask" : "halo"}
          style=${H({
      left: `${s.x}%`,
      top: `${s.y}%`,
      width: `${s.extent}%`,
      height: `${s.extent}%`,
      transform: c ? `translate(-${s.anchor_x ?? 50}%,-${s.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: s.mask ? l : void 0,
      backgroundImage: s.layer ? l : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const fl = K`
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
`, bl = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, vl = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function G(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function me(i) {
  return G(i) && i?.mode !== "console";
}
function oo(i, e) {
  if (!q(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(bl, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(vl, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const We = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, ro = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, co = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, ge = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, ze = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function lt(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function dt(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function yl(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, a, s, o] of [
    [e, ro, ge, "Éclairages"],
    [t, co, ze, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!q(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(a)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (n.readings !== void 0) {
        if (!q(n.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [r, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(s, r)) throw new Error(`Information inconnue : ${r}.`);
          oo(c, r);
        }
      }
    }
  if (q(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !dt("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !dt("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (q(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !dt("climate", t.entity) || t.modes !== void 0 && (!q(t.modes) || Object.entries(t.modes).some(
    ([n, a]) => !Object.hasOwn(We, n) || typeof a != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
function xe(i) {
  return typeof i == "string" && /^light\.[a-z0-9_]+$/.test(i);
}
function lo(i, e) {
  const t = T(i?.entities, e), n = T(i?.states, e)?.attributes.entity_id;
  return t?.platform === "group" || Array.isArray(n) && n.some((a) => xe(a) && a !== e);
}
function $l(i) {
  if (i !== void 0 && (!q(i) || i.primary !== void 0 && !xe(i.primary) || i.collective !== void 0 && typeof i.collective != "boolean" || i.secondary !== void 0 && (!Array.isArray(i.secondary) || !i.secondary.every(xe)) || i.layout !== void 0 && i.layout !== "horizontal" && i.layout !== "vertical" || i.arrangement !== void 0 && i.arrangement !== "line" && i.arrangement !== "stack" || i.global_glow !== void 0 && typeof i.global_glow != "boolean" || i.legacy_standard !== void 0 && typeof i.legacy_standard != "boolean"))
    throw new Error("Réglages invalides : mode Éclairage.");
}
function Jn(i) {
  const e = i.lighting_mode?.primary, t = [...new Set(i.lighting_mode?.secondary)].filter((n) => n !== e);
  return { primary: e, secondary: t };
}
function uo(i, e) {
  const t = i?.connected === !1 ? void 0 : i?.states, n = /* @__PURE__ */ new Set();
  let a = !1;
  for (const r of e) {
    const c = T(t, r)?.state;
    c !== "on" && c !== "off" || (n.add(r), a ||= c === "on");
  }
  for (const r of n) {
    const c = /* @__PURE__ */ new Set([r]), l = [r];
    for (; l.length; ) {
      const u = T(t, l.pop())?.attributes.entity_id;
      if (Array.isArray(u))
        for (const d of u)
          !xe(d) || c.has(d) || (c.add(d), n.delete(d), l.push(d));
    }
  }
  const s = a ? "turn_off" : "turn_on", o = n.size > 0 && !!(i?.callService && (!i.services || T(i.services.light, s)));
  return { on: a, service: s, actionable: o, targets: [...n] };
}
const Ft = "noctis-room-card", Ja = `custom:${Ft}`, kn = "noctis-room-card-editor", pe = [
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
], ho = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, po = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, mo = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, zn = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, Ht = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, wl = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, nt = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Ht.garage
};
function Kn(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const at = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, xl = pe.filter((i) => "coverClasses" in i);
function go(i) {
  return xl.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function An(i) {
  return i === "doors" || i === "windows";
}
const Ka = Object.keys(at);
function Sn(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...Ka.slice(0, -2), "lighting", "climate"] : Ka;
  return [...t, ...n.filter((a) => !t.includes(a))];
}
function Ne(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function st(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Mn = "auto", _l = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function Jt(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function fo(i) {
  if (!q(i) || i.type !== Ja)
    throw new Error(`Type de carte attendu : ${Ja}.`);
  if (Xr(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const t of ["name", "area", "area_icon", "ambient_device"])
    if (i[t] != null && typeof i[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(ho, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const t of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...pe.map(({ field: n }) => n)])
    if (i[t] !== void 0 && typeof i[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!q(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const t of pe) {
      const n = i.metrics[t.key];
      if (n === void 0) continue;
      if (!q(n)) throw new Error(`Réglages invalides : ${t.label}.`);
      if (oo(n, t.label), n.opening_icon !== void 0 && (t.key !== "doors" && t.key !== "windows" || typeof n.opening_icon != "string" || !Object.hasOwn(Ht, n.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${t.label}.`);
      if (n.opening_visibility !== void 0 && (!("coverClasses" in t) || typeof n.opening_visibility != "string" || !Object.hasOwn(wl, n.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${t.label}.`);
      if (n.active_only !== void 0 && (t.key !== "presence" || typeof n.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (n.show_trend !== void 0 && (t.key !== "temperature" || typeof n.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${t.label}.`);
      if (bo(t) && n.precision !== void 0 && (typeof n.precision != "number" || !Number.isInteger(n.precision) || n.precision < 0 || n.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = n.entities;
      if (a !== void 0 && (!Array.isArray(a) || t.domain === "sensor" && a.length > 1 || a.some((s) => typeof s != "string" || !_l.test(s) || !Jt(t, s))))
        throw new Error(`Sélection d’entités invalide : ${t.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!q(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const t = /* @__PURE__ */ new Set();
      for (const n of e.items) {
        if (!q(n) || !Kn(n.entity) || t.has(n.entity) || n.type !== void 0 && (typeof n.type != "string" || n.type !== "auto" && n.type !== "custom" && !Object.hasOwn(nt, n.type)) || n.visibility !== void 0 && n.visibility !== "always" && n.visibility !== "open" || n.legacy_group !== void 0 && n.legacy_group !== "doors" && n.legacy_group !== "windows" || [n.icon, n.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        t.add(n.entity);
      }
    }
  }
  if (yl(i), $l(i.lighting_mode), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((t) => typeof t != "string" || !Object.hasOwn(at, t)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive" && i.mode !== "lighting")
    throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(po, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(mo, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(zn, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (gl(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
}
function kl(i) {
  fo(i);
  const e = { ...i };
  e.history?.style === "wave" && (e.history = { ...e.history, style: "fine" });
  const t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), i.name == null && delete e.name, i.area == null && delete e.area, i.area_icon == null && delete e.area_icon, e;
}
function bo(i) {
  return i.key === "temperature";
}
function zl(i) {
  return pe.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return hi(i, e) && G(t) && t?.opening_visibility !== "hidden";
  });
}
function Ya(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function hi(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const vo = /* @__PURE__ */ Symbol.for(""), Al = (i) => {
  if (i?.r === vo) return i?._$litStatic$;
}, Xa = (i, ...e) => ({ _$litStatic$: e.reduce((t, n, a) => t + ((s) => {
  if (s._$litStatic$ !== void 0) return s._$litStatic$;
  throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`);
})(n) + i[a + 1], i[0]), r: vo }), Qa = /* @__PURE__ */ new Map(), Sl = (i) => (e, ...t) => {
  const n = t.length;
  let a, s;
  const o = [], r = [];
  let c, l = 0, u = !1;
  for (; l < n; ) {
    for (c = e[l]; l < n && (s = t[l], (a = Al(s)) !== void 0); ) c += a + e[++l], u = !0;
    l !== n && r.push(s), o.push(c), l++;
  }
  if (l === n && o.push(e[n]), u) {
    const d = o.join("$$lit$$");
    (e = Qa.get(d)) === void 0 && (o.raw = o, Qa.set(d, e = o)), t = r;
  }
  return i(e, ...t);
}, Ml = Sl(p);
const es = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let a = e; a <= t; a++) n.set(i[a], a);
  return n;
}, Se = qi(class extends Ni {
  constructor(i) {
    if (super(i), i.type !== qe.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const a = [], s = [];
    let o = 0;
    for (const r of i) a[o] = n ? n(r, o) : o, s[o] = t(r, o), o++;
    return { values: s, keys: a };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const a = pr(i), { values: s, keys: o } = this.dt(e, t, n);
    if (!Array.isArray(a)) return this.ut = o, s;
    const r = this.ut ??= [], c = [];
    let l, u, d = 0, h = a.length - 1, m = 0, b = s.length - 1;
    for (; d <= h && m <= b; ) if (a[d] === null) d++;
    else if (a[h] === null) h--;
    else if (r[d] === o[m]) c[m] = Le(a[d], s[m]), d++, m++;
    else if (r[h] === o[b]) c[b] = Le(a[h], s[b]), h--, b--;
    else if (r[d] === o[b]) c[b] = Le(a[d], s[b]), wt(i, c[b + 1], a[d]), d++, b--;
    else if (r[h] === o[m]) c[m] = Le(a[h], s[m]), wt(i, a[d], a[h]), h--, m++;
    else if (l === void 0 && (l = es(o, m, b), u = es(r, d, h)), l.has(r[d])) if (l.has(r[h])) {
      const f = u.get(o[m]), v = f !== void 0 ? a[f] : null;
      if (v === null) {
        const A = wt(i, a[d]);
        Le(A, s[m]), c[m] = A;
      } else c[m] = Le(v, s[m]), wt(i, a[d], v), a[f] = null;
      m++;
    } else Hi(a[h]), h--;
    else Hi(a[d]), d++;
    for (; m <= b; ) {
      const f = wt(i, c[b + 1]);
      Le(f, s[m]), c[m++] = f;
    }
    for (; d <= h; ) {
      const f = a[d++];
      f !== null && Hi(f);
    }
    return this.ut = o, Hn(i, c), oe;
  }
});
function Cl(i) {
  return i >= 225 && i < 410;
}
function Yn(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const yo = 54;
function Tl(i, e, t, n = 56, a = 8) {
  const s = (c) => Math.max(2, Math.round((c + a) / (n + a))) * (n + a) - a, o = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: s(o ? (i - Yn(i)) / e : i / e + (t === "overlay" ? 0 : yo)), side: o };
}
function ts(i, e, t, n) {
  const { width: a, height: s } = i, o = a >= 148 && s >= 100 && (e === "side" || e === "auto" && s > a * 1.35), r = n && (e === "overlay" || !o && s < 114), c = o ? Yn(a) : a, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, s) - 44) / 2))), u = Math.max(0, c - 2 * l), d = 47, h = !o && !n, m = o ? Math.floor((s - 2 * l + 3) / d) : Math.max(1, Math.min(2, Math.floor((s * (n ? 0.4 : 1) - (h ? 0 : 2 * l) + 3) / d))), b = t.reduce((z, M) => z + (M.preferred ?? M.width) + 3, -3), f = !o && !n && m > 1 && Cl(a) && t.length > 1 && b > u, v = /* @__PURE__ */ new Map(), A = () => {
    const z = [[]];
    let M = u;
    for (const { key: C } of t) {
      const E = v.get(C);
      if (E === void 0) continue;
      const I = z.at(-1);
      (M < E || o && I.length || f && I[0] === "title") && (z.push([]), M = u), z.at(-1).push(C), M -= E + 3;
    }
    return z;
  }, k = [...t].sort((z, M) => z.priority - M.priority);
  for (const { key: z, minimum: M } of k)
    z !== "more" && M > u || (v.set(z, Math.min(M, u)), A().length > m && v.delete(z));
  const _ = A().length;
  for (const { key: z, width: M, alternatives: C } of k) {
    const E = v.get(z);
    if (E !== void 0) {
      for (const I of C ?? [M])
        if (!(I > u)) {
          if (v.set(z, I), A().length <= _) break;
          v.set(z, E);
        }
    }
  }
  const x = k.find((z) => z.fallback);
  !v.size && x && u > 0 && v.set(x.key, u);
  const $ = v.size ? A() : [], w = $.length * d - 3, y = h ? Math.max(0, Math.min(l, Math.floor((s - w) / 2))) : l, S = $.length ? o ? c : Math.min(s, w + y * 2) : 0;
  return { rows: $, widths: v, side: o, overlay: r, padding: l, blockPadding: y, size: S };
}
const El = K`
  .art { position:absolute; inset:0 }
  :is(.content,.band) { ${Bs} }
  :host([noctis-light-theme]) :is(.content,.band:not([data-immersive]),.band[data-faint-background]) {
    ${Ws}
  }
  .band {
    position:absolute; inset:auto 0 0; display:grid; gap:3px; align-content:center;
    box-sizing:border-box; background:var(--noctis-surface); font-size:var(--noctis-text-size,14px);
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
  ha-card[data-background-opacity] .art { opacity:var(--noctis-background-opacity) }
  ha-card[data-background-opacity] .band[data-immersive] {
    background:color-mix(in srgb,#10182a var(--noctis-background-opacity),transparent);
    box-shadow:inset 0 1px color-mix(in srgb,#ffffff18 var(--noctis-background-opacity),transparent);
  }
  ha-card[data-background-opacity] .band[data-immersive][data-overlay] {
    background:color-mix(in srgb,rgb(8 15 31 / 94%) var(--noctis-background-opacity),transparent);
  }
  .band :is(button,.room-detail-choice) { height:min(44px,100cqh); gap:5px; background:transparent; user-select:none; touch-action:manipulation }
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
  .band-dual > span[data-tone=heat] ha-icon { color:var(--noctis-temperature-warm) }
  .band-dual > span[data-tone=cool] ha-icon { color:var(--noctis-temperature-cold) }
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
  .band .cell > :is(button,.room-detail-choice) { display:flex; width:100% }
  .band .room-detail-choice { align-items:center; justify-content:center; box-sizing:border-box; border-radius:11px }
  .band[data-side] .identity { max-width:100%; text-align:center }
  ha-card[data-text-size] :is(.band,.heading-probe) {
    --scaled-title:min(24px,calc(var(--noctis-text-size) * 1.35));
  }
  ha-card[data-text-size] :is(.band .area,.heading-probe small) { font-size:min(14px,calc(var(--noctis-text-size) * .82)) }
  ha-card[data-text-size] .band :is(.shortcut[data-selected],.climate-access,.console-access) {
    font-size:min(16px,var(--noctis-text-size));
  }
  .band h2 { font-size:var(--scaled-title,var(--band-title)); line-height:1.15; letter-spacing:-.025em }
  .heading-probe { display:grid; white-space:nowrap; position:relative }
  .heading-probe b { font-size:var(--scaled-title,var(--band-title)); font-weight:650; letter-spacing:-.025em }
  .heading-probe small { font-size:11px }
  .band .area { font-size:11px; line-height:13px }
  .band .metric-body, .measure-strip[data-band] .metric-body {
    padding:0; font-size:var(--noctis-text-size,14px); gap:2px; font-variant-numeric:tabular-nums;
  }
  .band .metric-body ha-icon { color:inherit }
  .band .metric-body { min-width:0; justify-content:center }
  .band .metric { gap:0; padding-inline:0; min-inline-size:44px }
  .band [data-metric=show_temperature] { justify-content:flex-end; padding-inline-end:1px }
  .band [data-metric=show_humidity] { justify-content:flex-start; padding-inline-start:1px }
  .band .shortcut[data-on] .area-icon, .band .static-identity[data-on] .area-icon {
    color:var(--lamp); filter:drop-shadow(0 0 1px #fff9) drop-shadow(0 1px 1px #000b);
  }
  .band [data-variant="icon"] .metric-body { justify-content:center }
  .band .metric-body :is(.label,.value) { overflow:hidden; text-overflow:ellipsis }
  .band[data-immersive] .icon { --state-icon-color:#bcd8f7 }
  .band .metric { background:none }
  .band [data-metric=show_temperature] .value,
  .measure-strip[data-band] [data-probe-metric=show_temperature] .value { font-size:calc(var(--noctis-text-size,14px) * 8 / 7) }
  .band [data-metric=show_temperature] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_temperature][data-emphasis] .value { font-size:calc(var(--noctis-text-size,14px) * 18.4 / 14); font-weight:650 }
  .band [data-metric=show_humidity] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_humidity][data-emphasis] .value { font-size:calc(var(--noctis-text-size,14px) * 1.08) }
  .band .metric-body .value.ambient-unavailable { font-size:12px }
  :host([noctis-light-theme]) .band[data-immersive][data-faint-background] {
    --noctis-text:var(--primary-text-color,#202632);
    --noctis-muted:var(--secondary-text-color,#404952);
    color:var(--noctis-text);
  }
  :host([noctis-light-theme]) .band[data-immersive][data-faint-background] .icon { --state-icon-color:var(--noctis-muted) }
  .metric[data-opening=closed] :is(ha-icon,[data-roof]) { color:var(--noctis-muted) }
  .metric[data-opening=open] :is(ha-icon,[data-roof]) {
    color:color-mix(in srgb,#e8586e 68%,var(--noctis-text));
  }
  .metric[data-opening=unknown] ha-icon { color:color-mix(in srgb,#d9a966 68%,var(--noctis-text)) }
  .metric[data-opening=unavailable] ha-icon { color:color-mix(in srgb,#9a8fd4 70%,var(--noctis-text)) }
  .value-with-trend { display:inline-flex; align-items:center; gap:2px; min-inline-size:0 }
  .trend { display:grid; place-items:center; flex:none; color:var(--noctis-muted) }
  .trend svg { display:block; inline-size:14px; block-size:14px }
  [data-emphasis] .trend svg { inline-size:16.8px; block-size:16.8px }
  .trend[data-trend=up] { color:var(--noctis-temperature-warm) }
  .trend[data-trend=down] { color:var(--noctis-temperature-cold) }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .console-access { font-size:12px; min-inline-size:0; padding-inline:0; overflow:hidden }
`, ee = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function Ol({ width: i, height: e }, t, n, a, s) {
  const { padding: o, gap: r, titleHeight: c, areaHeight: l, metricHeight: u } = ee, d = i - 2 * o, h = e - 2 * o, m = Math.max(0, Math.floor((h + r) / (u + r))), b = n === "vertical" || n === "manual", f = (A) => {
    const k = (d - (A - 1) * r) / A, _ = t.flatMap(({ widths: C }, E) => {
      const I = C.findIndex((j) => j <= k);
      return I < 0 ? [] : [{ index: E, variant: I }];
    }).slice(0, A * m), x = Math.min(A, Math.max(1, _.length)), $ = Math.ceil(_.length / x);
    let w = h - $ * u - Math.max(0, $ - 1) * r;
    const y = c + (_.length ? r : 0), S = a && d >= 28 && w >= y;
    S && (w -= y);
    const z = l + (S || _.length ? r : 0), M = s && d >= 28 && w >= z;
    return {
      columns: x,
      visible: _,
      showTitle: S,
      showArea: M,
      degradation: _.reduce((C, { variant: E }) => C + E, 0)
    };
  };
  let v = f(1);
  for (let A = 2; A <= t.length; A++) {
    const k = f(A), _ = k.visible.length - v.visible.length, x = Number(k.showTitle) - Number(v.showTitle), $ = (k.columns - v.columns) * (b ? -1 : 1), w = v.degradation - k.degradation;
    (_ || x || (n === "auto" ? w || $ : $ || w) || Number(k.showArea) - Number(v.showArea)) > 0 && (v = k);
  }
  return v;
}
function ke(i, e = !1, t = "", n = !1, a) {
  const s = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/), o = i.value ? p`<bdi class="value">${s ? p`${s[1]}<span class="measure-unit">${s[2]}</span>` : i.value}</bdi>` : g;
  return p`
    ${i.icon ? p`
      <span class="icon">
        ${e ? g : p`
          ${i.icon === "noctis:roof-open" || i.icon === "noctis:roof-closed" ? p`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${i.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${i.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : p`<ha-icon .icon=${i.icon}></ha-icon>`}
          ${i.statusIcon ? p`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : g}
        `}
      </span>
    ` : g}
    ${i.label ? p`<span class="label">${i.label}${i.value ? t : ""}</span>` : g}
    ${a && i.value ? p`<span class="value-with-trend">${o}${a}</span>` : o}
    ${i.kind === "icon" && !i.value ? a : g}
  `;
}
function Ci(i, e, t, n = !1) {
  const a = t?.content ?? "text", s = t?.mode === "console" ? "full" : t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (!G(t)) return [];
  if (s === "symbol") return [{ kind: "icon", ...o }];
  if (s === "value")
    return nn(e, n);
  if (s === "icon" || a === "icon") {
    if (i.domain === "sensor") {
      const d = nn(e, n);
      return [...d.map((h) => ({ ...h, ...o })), ...d];
    }
    return [{ kind: "icon", ...o }];
  }
  const r = [], c = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  a === "both" && s !== "compact" && r.push({ ...c, ...o }), s === "full" && r.push(c), a === "both" && r.push({ ...l, ...o }), s === "auto" && r.push(c), r.push(l);
  const u = nn(e, n);
  return a === "both" && i.domain === "sensor" && r.push(...u.map((d) => ({ ...d, ...o }))), r.push(...u), a === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...o }), r;
}
function nn(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const is = /* @__PURE__ */ new WeakMap();
function bt(i, e) {
  const t = i?.entities;
  if (!t || !e || !T(i.areas, e)) return [];
  let n = is.get(t);
  if (!n || n.devices !== i.devices) {
    const a = /* @__PURE__ */ new Map();
    for (const s of Object.keys(t).sort()) {
      const o = t[s];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(s)) continue;
      const r = o.area_id || T(i.devices, o.device_id)?.area_id;
      if (!r) continue;
      const c = a.get(r);
      c ? c.push(s) : a.set(r, [s]);
    }
    n = { devices: i.devices, ids: a }, is.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function pi(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of bt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const a = T(i?.states, n), s = a?.attributes.device_class;
    typeof s == "string" && s ? t.set(n, s) : B(a) === void 0 && t.set(n, void 0);
  }
  return t;
}
function ql(i, e, t) {
  return Jt(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((a) => a === t) : !1;
}
function $o(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && Jt(i, t));
}
function Ri(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!ql(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const a = n.unit_of_measurement;
    return !a || (i.key === "humidity" ? a === "%" : ["°C", "°F", "K"].includes(String(a)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((a) => a === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function Ti(i, e, t) {
  const n = bt(i, e).filter((s) => s.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const a = T(i?.states, n[0]);
  return a && Ri(t, n[0], a) ? n : [];
}
function Cn(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && Jt(i, t) ? t : void 0;
}
function si(i, e, t) {
  const n = new Set(bt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([a, s]) => {
    if (!s || !(typeof e != "string" ? Jt(e, a) : e === "opening" ? Kn(a) : e === "zone" ? /^(light|binary_sensor)\./.test(a) : a.startsWith(`${e}.`))) return [];
    const o = s.attributes.friendly_name;
    return [{
      id: a,
      label: typeof o == "string" && o !== a ? `${o} (${a})` : a,
      local: n.has(a),
      matching: e === "opening" ? wo(i, a, s) : Ri(e, a, s)
    }];
  }).sort((a, s) => Number(s.local) - Number(a.local) || a.label.localeCompare(s.label));
}
const ns = /* @__PURE__ */ new WeakMap();
function wo(i, e, t) {
  const n = i?.connection ?? i?.entities, a = n && (ns.get(n) ?? /* @__PURE__ */ new Set());
  return t && Ri("opening", e, t) ? (a && n && (a.add(e), ns.set(n, a)), !0) : typeof t?.attributes.device_class == "string" || B(t) !== void 0 ? (a?.delete(e), !1) : a?.has(e) ?? !1;
}
function xo(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (go(e).length) return [];
  const t = _o(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function _o(i, e) {
  return bt(i, e).filter((t) => Kn(t) && wo(i, t, T(i?.states, t)));
}
function ko(i, e, t, n) {
  const a = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${a} ${n}` : a;
}
function Nl(i, e, t) {
  const n = B(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const a = e.attributes.unit_of_measurement;
  return t !== void 0 ? ko(i, Number(n), t, a) : i?.formatEntityState?.(e) || (typeof a == "string" && a ? `${n} ${a}` : n);
}
function zo(i, e) {
  const t = B(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Il(i, e) {
  const t = T(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, a = n ? zo(e.entity, t) : void 0, s = n ? a === !0 ? "open" : a === !1 ? "closed" : "unknown" : "unavailable", o = t?.attributes.device_class, r = o === "window" ? nt.window : o === "garage" || o === "garage_door" ? nt.garage : nt.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? nt[e.type] : r, l = s === "unknown" ? "mdi:help-circle-outline" : s === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[s] : s === "open" && e.open_icon?.trim() || e.icon?.trim() || r[s], u = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, d = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[s];
  return { status: s, icon: l, label: u, description: d };
}
function Tn(i, e, t, n, a, s) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, c = t?.entities ?? Array.from(a).filter(([_, x]) => {
    if (x === void 0) return !1;
    const $ = T(i?.states, _);
    return $ && Ri(e, _, $);
  }).map(([_]) => _), l = Cn(e, n), u = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), d = u.map((_) => T(i?.states, _)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [_, x] of d.entries()) {
      const $ = Nl(i, x, bo(e) ? t?.precision ?? 1 : void 0);
      if ($ !== void 0)
        return s?.push(u[_]), r ? { value: $, compactValue: $, icon: h || e.icon, unavailable: !1 } : o;
    }
    return u.length && s?.push(u[0]), o;
  }
  const m = u.map((_, x) => zo(_, d[x]));
  s?.push(...u);
  const b = m.includes(!0), f = "coverClasses" in e, v = t?.opening_icon ? Ht[t.opening_icon] : void 0, A = !t?.entities && !l && $o(e, a);
  if (!r || !b && (A || !m.length || m.includes(void 0))) {
    const _ = f && !A && r && d.length > 0 && d.every((w) => w && w.state !== "unavailable"), x = f ? {
      ...o,
      opening: _ ? "unknown" : "unavailable",
      ..._ ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : o, $ = v?.closed ?? h;
    return $ ? { ...x, icon: $, statusIcon: x.icon } : x;
  }
  const k = b ? v?.open ?? e.icon : v?.closed ?? e.inactiveIcon;
  return {
    value: b ? e.active : e.inactive,
    compactValue: b ? e.compactActive : e.compactInactive,
    icon: v ? k : h || k,
    statusIcon: !v && h ? k : void 0,
    unavailable: !1,
    active: b,
    opening: f ? b ? "open" : "closed" : void 0
  };
}
function Ue(i, e, t, n, a = n, s) {
  if (!G(t)) return;
  const o = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: a,
    icon: o || s || e.icon,
    statusIcon: o ? s : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (o || e === ze.mode ? "both" : "text") }, [u] = Ci(r, c, l), [d] = !t?.mode || t.mode === "auto" ? Ci(r, c, { ...l, mode: "compact" }) : [u], h = e === ze.mode ? "mode" : e === ze.target_temperature ? "setpoint" : e === ze.current_temperature ? "equipment-temperature" : e === ge.power ? "power" : e === ge.brightness ? "brightness" : e === ge.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: me(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: u,
    narrow: d,
    powerIcon: e === ge.power && !o && !t?.content && (!t?.mode || t.mode === "auto") ? s : void 0
  });
}
const Dl = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Xn = ["hs", "xy", "rgb", "rgbw", "rgbww"], oi = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Pl = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function Ao(i) {
  return T(Pl, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function ie(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function So(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function Mo(i, e, t, n, a, s) {
  const o = ie(n), r = ie(a);
  if (o === void 0 || r === void 0 || r < o) return;
  const c = ie(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= o && c <= r ? c : void 0, min: o, max: r, step: s };
}
function En(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function as(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function jl(i, e) {
  const t = String(i.attributes.color_mode), n = En(e), a = En(i.attributes.rgb_color);
  if (i.state !== "on" || !Xn.includes(t) || !n || !a) return !1;
  const s = t === "hs" || t === "xy", o = (l) => s ? Math.max(...l) / 255 : 1, r = o(a), c = o(n);
  return r > 0 && c > 0 && a.every(
    (l, u) => Math.abs(l / r - n[u] / c) <= 2
  );
}
function Ll(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(We, i) ? We[i] : i;
}
function Qn(i, e, t) {
  const n = t.global_entity, a = Ti(i, e, "light").filter((o) => o !== n), s = [...new Set(t.entities ?? (a.length === 1 ? a : []))].filter((o) => o !== n && dt("light", o)).map((o) => ({ id: o, global: !1 }));
  return dt("light", n) && s.unshift({ id: n, global: !0 }), s;
}
function Co(i) {
  const e = So(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Dl.includes(t)),
      show_color: e.some((t) => Xn.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function To(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? So(i.attributes.hvac_modes) : void 0, t = ie(i?.attributes.supported_features), n = (a) => t === void 0 ? void 0 : !!(t & a);
  return {
    modes: e,
    single: n(oi.targetTemperature),
    range: n(oi.targetRange),
    on: n(oi.turnOn),
    off: n(oi.turnOff)
  };
}
function Rl(i, e, t) {
  const n = e.attributes, a = Co(e), s = e.state === "on", o = s ? "Allumé" : "Éteint", r = i.readings?.power;
  if (G(r) && (t.power = s ? "on" : "off"), t.compactIcon = r?.icon && me(r) ? r.icon : s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", s && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), Ue(
    t,
    ge.power,
    r,
    o,
    o,
    s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const c = G(r) ? [s ? "off" : "on"] : ["on", "off"];
    for (const l of c)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (u) => u.state === l
      });
  }
  if (a?.show_brightness) {
    const c = ie(n.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (me(i.readings?.brightness) && (t.compactValue = `${l}%`), Ue(t, ge.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: G(i.readings?.brightness) ? l : void 0
      }],
      confirmed: (u, d) => u.state === "on" && typeof d.brightness_pct == "number" && Math.abs((ie(u.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (a?.show_color) {
    const c = Xn.includes(String(n.color_mode)) ? En(n.rgb_color) : void 0;
    e.state === "on" && c && Ue(t, ge.color, i.readings?.color, as(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && G(i.readings?.color) ? as(c) : void 0
      }],
      confirmed: (l, u) => jl(l, u.rgb_color)
    });
  }
  if (a?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? ie(n.color_temp_kelvin) : void 0, l = Mo(
      "color_temp_kelvin",
      "Température de couleur (K)",
      G(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && Ue(t, ge.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (u, d) => u.state === "on" && u.attributes.color_mode === "color_temp" && u.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function Fl(i, e, t, n, a) {
  const s = n.attributes, o = lt(e), r = To(n), c = r.modes ?? [], l = r.range && (!r.single || n.state === "heat_cool" || ie(s.temperature) === void 0 && ie(s.target_temp_low) !== void 0 && ie(s.target_temp_high) !== void 0), u = r.single && n.state !== "heat_cool" && !l, d = typeof s.temperature_unit == "string" ? s.temperature_unit : i?.config?.unit_system?.temperature, h = (f) => {
    const v = ie(s[f]);
    return v === void 0 ? "Indisponible" : ko(i, v, t, d);
  }, m = e.show_mode !== !1 && G(e.readings?.mode), b = e.show_target_temperature !== !1 && G(e.readings?.target_temperature);
  if (m || e.display || o.explicit) {
    const f = Ll(n.state), [v, A] = Ao(n.state), k = n.state !== "off" ? v : c.includes("heat_cool") || c.includes("cool") && c.includes("heat") ? "mdi:sun-snowflake" : c.includes("cool") ? "mdi:snowflake" : c.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    a.bandMode = { key: n.state, label: f, color: A }, a.compactIcon = e.readings?.mode?.icon || k, m && (a.mode = a.bandMode, Ue(a, ze.mode, e.readings?.mode, f, f, k));
  }
  if (e.show_current_temperature !== !1 && Ue(a, ze.current_temperature, e.readings?.current_temperature, h("current_temperature")), (b || o.band_targets) && (l || u)) {
    const f = o.explicit || e.display ? o.band_targets : me(e.readings?.target_temperature);
    f && n.state !== "off" && !l && ie(s.temperature) !== void 0 && (a.compactValue = h("temperature").replace(/\s/g, "")), f && n.state !== "off" && l && ie(s.target_temp_low) !== void 0 && ie(s.target_temp_high) !== void 0 && (a.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), b && Ue(a, ze.target_temperature, e.readings?.target_temperature, l ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || n.state === "off") && r.on && a.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (f) => f.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || c.includes("off"))) {
    const f = r.off;
    a.commands.push({
      key: "off",
      label: "Arrêt",
      service: f ? "turn_off" : "set_hvac_mode",
      data: f ? void 0 : { hvac_mode: "off" },
      pressed: m ? n.state === "off" : void 0,
      confirmed: (v) => v.state === "off"
    });
  }
  for (const [f, v] of Object.entries(We))
    !c.includes(f) || e.modes?.[f] === !1 || a.commands.push({
      key: `mode_${f}`,
      label: v,
      service: "set_hvac_mode",
      data: { hvac_mode: f },
      pressed: m ? n.state === f : void 0,
      confirmed: (A) => A.state === f
    });
  if (e.show_setpoint !== !1 && (l || u)) {
    const f = ie(s.target_temp_step), A = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: k, label: _ }) => Mo(
      k,
      d ? `${_} (${d})` : _,
      b ? s[k] : void 0,
      s.min_temp,
      s.max_temp,
      f !== void 0 && f > 0 ? f : "any"
    ));
    A.every((k) => k !== void 0) && a.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: A.map((k) => ({ ...k, unit: d })),
      mode: n.state,
      confirmed: (k, _) => k.state === n.state && A.every(({ key: x }) => Math.abs((ie(k.attributes[x]) ?? 1 / 0) - Number(_[x])) < 1e-6)
    });
  }
}
function On(i, e, t = !1) {
  const n = [], a = (l, u, d = !1) => {
    const h = T(i?.states, u), m = i?.connected !== !1 && B(h) !== void 0 && (l !== "light" || h?.state === "on" || h?.state === "off"), b = h?.attributes.friendly_name, f = typeof b == "string" && b.trim() ? b : u, v = {
      id: u,
      domain: l,
      label: d ? `Éclairage global : ${f}` : f,
      available: m,
      readings: [],
      commands: []
    };
    m && h && (l === "light" && s && Rl(s, h, v), l === "climate" && o && Fl(i, o, e.metrics?.temperature?.precision ?? 1, h, v), (l === "light" ? s : o)?.enabled === !1 && (v.commands = [])), (!m || v.readings.length || v.commands.length || t && (d || l === "climate")) && n.push(v);
  }, { lighting: s, climate: o } = e;
  if (s && (s.enabled !== !1 || s.information) && Object.keys(ge).some((l) => s[`show_${l}`] !== !1 || G(s.readings?.[l])))
    for (const { id: l, global: u } of Qn(i, e.area, s)) a("light", l, u);
  const r = o?.auto_entity ? Ti(i, e.area, "climate") : [], c = o?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (o && (o.enabled !== !1 || o.information) && dt("climate", c)) {
    const l = [
      o.show_mode !== !1 && G(o.readings?.mode),
      o.show_current_temperature !== !1 && G(o.readings?.current_temperature),
      o.show_target_temperature !== !1 && G(o.readings?.target_temperature),
      o.show_setpoint,
      o.show_turn_on,
      o.show_turn_off
    ];
    (lt(o).explicit || l.some((u) => u !== !1) || Object.keys(We).some((u) => o.modes?.[u] !== !1)) && a("climate", c);
  }
  return n;
}
function Eo(i, e, t) {
  const n = { ...i.data };
  for (const a of i.fields ?? []) {
    const s = e.get(a.key);
    if (!s?.trim()) return;
    if (a.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(s) || s === "#000000") return;
      n[a.key] = [1, 3, 5].map((o) => Number.parseInt(s.slice(o, o + 2), 16));
    } else {
      const o = Number(s), r = a.step === "any" ? 0 : (o - a.min) / a.step, c = a.key === t && o === a.value;
      if (!Number.isFinite(o) || o < a.min || o > a.max || !c && Math.abs(r - Math.round(r)) > 1e-6) return;
      n[a.key] = o;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function ss(i, e) {
  if (i.key !== "temperature" && i.key !== "range" || i.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const a of i.fields ?? []) {
    if (a.type !== "number" || a.value === void 0) return;
    let s = a.value;
    if (a.key === e.field) {
      if (s !== e.displayed) return;
      if (a.step === "any") s += e.direction * 0.5;
      else {
        const o = (s - a.min) / a.step, r = Math.round(o), c = Math.abs(o - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(o) : Math.floor(o);
        s = a.min + c * a.step;
      }
      s = Number(s.toFixed(8));
    } else n = a.key;
    t.set(a.key, String(s));
  }
  if (t.has(e.field)) return Eo(i, t, n);
}
function qn(i, e, t, n, a) {
  return p`<select class="room-detail-picker" aria-label=${e} title=${e} ?disabled=${n}
    data-band-focus=${a ?? g}
    @change=${(s) => {
    s.stopPropagation();
    const o = s.currentTarget, r = o.value;
    o.value = "", i.some((c) => c.id === r) && t(r);
  }}>
    <option value="" selected disabled>Choisir une entité</option>
    ${i.map(({ id: s, label: o }) => p`<option value=${s}>${o === s ? o : `${o} · ${s}`}</option>`)}
  </select>`;
}
function qt(i, e, t, n, a, s, o = e, r) {
  return i.length > 1 ? p`<span class=${`${a} room-detail-choice`} title=${o}>
    <span aria-hidden="true">${s}</span>${qn(i, e, t, n, r)}
  </span>` : p`<button type="button" class=${a} aria-label=${e} title=${o}
    data-band-focus=${r ?? g}
    ?disabled=${n || !i.length} @click=${(c) => {
    c.stopPropagation(), c.detail <= 1 && i[0] && t(i[0].id);
  }}>${s}</button>`;
}
const Hl = K`
  .room-detail-choice { position:relative; cursor:pointer }
  .room-detail-choice > [aria-hidden=true] { min-width:0; display:contents }
  select.room-detail-picker {
    opacity:0; cursor:pointer; position:absolute; inset:0; width:100%; height:100%; z-index:2;
  }
  .room-detail-choice:has(.room-detail-picker:focus-visible) {
    outline:2px solid var(--noctis-focus); outline-offset:-2px;
  }
`, Ul = 12e3, Bl = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function os(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && T(
    T(i.services, e),
    t
  ));
}
class Wl {
  constructor(e, t) {
    this.host = e, this.openDetails = t, e.addController(this);
  }
  host;
  openDetails;
  pending = /* @__PURE__ */ new Map();
  messages = /* @__PURE__ */ new Map();
  // Value is true only after a pointer gesture has actually edited the range.
  gestures = /* @__PURE__ */ new Map();
  hostDisconnected() {
    this.gestures.clear(), this.messages.clear();
    for (const [e, t] of this.pending)
      t.uncertain ? this.report(e, `${t.uncertain} Réponse du service en attente.`) : this.invalidate(e, t, "Carte déconnectée. Résultat non confirmé.");
  }
  updateStates(e) {
    for (const [t, n] of this.pending) {
      if (n.uncertain) continue;
      if (!e || e.connected === !1) {
        this.invalidate(t, n, "Connexion perdue. Résultat non confirmé.");
        continue;
      }
      const a = T(e.states, t);
      !a || B(a) === void 0 || (n.command.mode !== void 0 && a.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(a, n.data) && this.finish(t, n, "État confirmé."));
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
  async activate(e, t, n, a, s, o, r) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || o || !a || this.pending.has(t)) return;
    const c = s(), l = On(c, a).find((v) => v.id === t), u = l?.commands.find((v) => v.key === n);
    if (!l || !u || u.pressed || !c?.callService || !os(c, l.domain, u.service)) return;
    const d = e.currentTarget.closest(".command");
    if (u.mode !== void 0 && !r && d?.getAttribute("data-mode") !== u.mode) return;
    const h = d?.querySelectorAll("input") ?? [], m = r ? ss(u, r) : Eo(u, new Map(Array.from(h, ({ name: v, value: A }) => [v, A])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const b = T(c.states, t);
    if (b && u.confirmed(b, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const f = {
      command: u,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, f, "État non confirmé dans le délai prévu."), Ul)
    };
    this.pending.set(t, f), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, u.service, m, { entity_id: t }, !1), this.pending.get(t) !== f) return;
      f.acknowledged = !0, f.uncertain ? this.finish(t, f, f.uncertain) : this.updateStates(s());
    } catch (v) {
      const A = q(v) && ["unauthorized", "forbidden", "permission_denied"].includes(String(v.code));
      this.finish(t, f, A ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, n, a) {
    const { id: s, label: o } = e, r = this.pending.has(s), c = (d) => a(d, s, t.key), l = `${t.label} — ${o}`;
    if (!t.fields) {
      const d = e.domain === "climate" && t.key !== "on" ? Ao(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${d ? `--mode-accent:${d[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${r || t.pressed ? "true" : g}
        ?disabled=${n} @click=${c}>
        <ha-icon aria-hidden="true" .icon=${d?.[0] ?? `mdi:${Bl[t.key] ?? "tune"}`}></ha-icon>
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return p`<div class="command swatches">
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${Z(u.value ?? "#000000")}
          ?disabled=${n || r} @change=${c}>
      </label>
    </div>`;
    if (t.key === "brightness") {
      const d = `${s}:${t.key}`, h = this.gestures.has(d), m = () => {
        const b = this.gestures.get(d);
        this.gestures.delete(d), b === !1 && this.host.requestUpdate(), b === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      };
      return p`<label class="command slider">
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${h ? oe : Z(String(u.value ?? u.min - 1))}
          aria-valuetext=${h ? oe : u.value === void 0 ? Z("À régler") : g}
          @pointerdown=${(b) => {
        b.isTrusted && b.isPrimary && b.button === 0 && this.gestures.set(d, !1);
      }}
          @pointerup=${m} @lostpointercapture=${m}
          @pointercancel=${() => {
        m(), this.host.requestUpdate();
      }}
          @blur=${m}
          @input=${(b) => {
        this.gestures.has(d) && this.gestures.set(d, !0);
        const f = b.currentTarget;
        f.valueAsNumber < u.min && (f.valueAsNumber = u.min), f.removeAttribute("aria-valuetext");
      }}
          @keydown=${(b) => {
        b.repeat && b.preventDefault();
      }}
          ?disabled=${n || r} @change=${(b) => {
        m(), c(b);
      }}>
      </label>`;
    }
    return t.fields.every((d) => d.type === "number" && d.value !== void 0) ? p`<div class="setpoints">${Se(t.fields, (d) => `${t.mode}:${d.key}`, (d) => {
      if (d.type !== "number" || d.value === void 0) return g;
      const h = d.value, m = d.key === "target_temp_low" ? "heat" : d.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = (f) => {
        const v = { field: d.key, mode: t.mode, displayed: h, direction: f }, A = `${f > 0 ? "Augmenter" : "Diminuer"} la ${d.label.toLowerCase()} — ${o}`, k = r || !ss(t, v);
        return p`<button type="button" aria-label=${A} title=${A} aria-disabled=${String(n || k)}
            @click=${(_) => {
          !n && !k && a(_, s, t.key, v);
        }}>
            ${f > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${m}>
          <div class="stepper">${b(-1)}<b title=${d.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(h)}°
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? g}>
      ${t.fields.map((d) => d.type === "number" ? p`
        <label>
          <input type="number" aria-label=${d.label} name=${d.key} .value=${String(d.value ?? "")}
            min=${d.min} max=${d.max} step=${d.step} ?disabled=${n || r}
            @keydown=${(h) => {
      h.key === "Enter" && c(h);
    }}>
        </label>` : g)}
      <button type="button" title=${l} aria-label=${l}
        ?disabled=${n || r} @click=${c}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, a, s, o, r, c = !0) {
    const l = Math.max(1, Math.floor((a + 4) / 328)), u = Math.max(1, Math.floor((s + 1) / 42)), d = l * u, h = e.slice(0, d);
    d > 1 && e.length > d && e.at(-1)?.domain === "climate" && (h[d - 1] = e[e.length - 1]);
    const m = (a + 4) / Math.max(1, Math.min(l, h.length)) - 4, b = (A) => {
      const { id: k, label: _, commands: x } = A, $ = t ? "" : this.messages.get(k), w = _.startsWith("Éclairage global : ") ? "Éclairage" : _ === o ? A.domain === "light" ? "Lumière" : "Climat" : _, y = A === h.at(-1) && e.length > d ? e : [A];
      let S = m - 130;
      const z = [...x].sort((M, C) => +(C.key === "temperature") - +(M.key === "temperature")).filter(({ key: M }) => {
        if (M === "range" || M === "color_temperature") return !1;
        const C = M === "brightness" ? 90 : M === "temperature" ? 128 : 36;
        return S < C ? !1 : (S -= C, !0);
      });
      return p`<section class="equipment-item" aria-label=${_}
        style=${A.mode ? `--hvac:${A.mode.color}` : g}>
        <div class="caption">
          ${c ? p`<strong title=${_}>${w}</strong>` : qt(
        y,
        y.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${_}`,
        this.openDetails,
        t,
        "caption-link",
        w
      )}
          ${A.available ? A.readings.filter((M) => M.inline).slice(0, 1).map(({ narrow: M, description: C, powerIcon: E }) => p`
               <span ?data-power=${!!E} ?data-hvac-reading=${!!A.mode}
                 title=${C} aria-label=${C}>${E ? p`
                <ha-icon aria-hidden="true" .icon=${E} ?data-lit=${E === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${C}</span>` : ke(M)}</span>`) : "Indisponible"}
        </div>
        ${Se(z, ({ key: M, mode: C }) => `${M}:${C}`, (M) => this.command(
        A,
        M,
        t || !os(n, A.domain, M.service),
        r
      ))}
        <span role="status" class="sr-only">${$ ?? ""}</span>
        ${c ? f(A, y) : g}
      </section>`;
    }, f = (A, k) => qt(
      k,
      k.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${A.label}`,
      this.openDetails,
      t,
      c ? "more" : "caption-link",
      c ? k.length > 1 && e.length > d ? p`<b>+${e.length - d}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails",
      t ? "Détails" : this.messages.get(A.id) ?? "Détails"
    ), v = m < 134 || s < 38;
    return p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
        style=${`--tracks:${v ? 1 : Math.min(l, h.length)}`}>
      ${v ? f(h[0], e) : Se(h, ({ id: A }) => A, b)}
    </div>`;
  }
}
const Vl = K`
  .equipment {
    display:grid;
    grid-template-columns:repeat(var(--tracks),minmax(0,1fr));
    grid-auto-rows:minmax(0,1fr);
    gap:2px 4px;
    font-size:min(var(--noctis-text-size,12px),16px);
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
  .caption > span { display:flex; gap:3px; align-items:center; font-size:min(14px,calc(var(--noctis-text-size,12px) * 11 / 12)) }
  .caption > span > * { overflow:hidden; text-overflow:ellipsis }
  button:where(:not(.lighting-lamp)), .palette, select, input {
    box-sizing:border-box; min-width:0; color:inherit; font:inherit; margin:0;
    background:var(--noctis-input-surface); border:0; border-radius:11px; accent-color:var(--noctis-focus);
  }
  button:where(:not(.lighting-lamp)), .palette {
    display:inline-flex; align-items:center; justify-content:center;
    cursor:pointer; padding:0; width:32px; height:32px; flex:none;
  }
  .more { background:transparent }
  .equipment > .more { width:100%; height:100%; overflow:clip; background:var(--noctis-panel,var(--noctis-input-surface)) }
  .equipment > .more ha-icon { --mdc-icon-size:min(18px,75cqmin); --ha-icon-display-size:min(18px,75cqmin) }
  button[aria-pressed=true]:where(:not(.lighting-lamp)) { box-shadow:inset 0 0 0 1px var(--noctis-focus) }
  @media (any-hover: hover) {
    :host(:not([noctis-touch])) button:hover:where(:not(.lighting-lamp)) { box-shadow:inset 0 0 0 1px var(--noctis-focus) }
  }
  button[aria-pressed=true]:where(:not(.lighting-lamp)) {
    background:color-mix(in srgb,var(--noctis-focus) 24%,var(--noctis-input-surface));
  }
  ha-card[data-background-opacity] .equipment-item {
    background:color-mix(in srgb,var(--noctis-panel,color-mix(in srgb,currentColor 6%,transparent))
      var(--noctis-background-opacity),transparent);
  }
  ha-card[data-background-opacity] .equipment :is(button:not(.caption-link,.more),select) {
    background:color-mix(in srgb,var(--noctis-input-surface) var(--noctis-background-opacity),transparent);
  }
  ha-card[data-background-opacity] .equipment > .more {
    background:color-mix(in srgb,var(--noctis-panel,var(--noctis-input-surface)) var(--noctis-background-opacity),transparent);
  }
  ha-card[data-background-opacity] .equipment button[aria-pressed=true]:not(.caption-link,.more) {
    background:color-mix(in srgb,color-mix(in srgb,var(--noctis-focus) 24%,var(--noctis-input-surface))
      var(--noctis-background-opacity),transparent);
  }
  .caption ha-icon { --mdc-icon-size:15px; --ha-icon-display-size:15px }
  .caption:has([data-power]) { display:flex; align-items:center; gap:5px }
  .caption > [data-power] { flex:none; order:-1 }
  .caption [data-lit], .viewport:has(.scene) button[aria-pressed=true]:where(:not(.lighting-lamp)) { color:var(--noctis-focus) }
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
  :disabled:where(:not(.lighting-lamp)) { opacity:.62; cursor:default }
  :focus-visible, .palette:focus-within { outline:2px solid var(--noctis-focus); outline-offset:-2px }
  :host([noctis-touch]) :is(:focus,.palette:focus-within) { outline:none }
  :host([noctis-touch]) button[aria-pressed] { box-shadow:none }
  .equipment .room-detail-choice {
    width:32px; height:32px; flex:none; display:grid; place-items:center;
  }
  .equipment > .room-detail-choice { width:100%; height:100% }
`, Oo = "#ffd8a4";
function qo({ attributes: i }, e = Oo) {
  const { color_mode: t, color_temp_kelvin: n, color_temp: a, rgb_color: s } = i;
  if (t === "color_temp" || t === void 0) {
    const o = typeof n == "number" && n > 0 ? n : typeof a == "number" && a > 0 ? 1e6 / a : void 0;
    if (o && Number.isFinite(o)) {
      const r = Math.max(0, Math.min(1, (o - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * r)}, ${Math.round(169 + 61 * r)}, ${Math.round(96 + 159 * r)})`;
    }
  }
  return t !== "onoff" && t !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && s.some((o) => o > 0) ? `rgb(${s.join(", ")})` : e;
}
function Gl(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  function o(d) {
    const h = T(n, d)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== d) : [];
  }
  function r(d, h) {
    if (!(d === h || s.has(d))) {
      s.add(d);
      for (const m of o(d)) r(m, h);
    }
  }
  function c(d) {
    if (a.has(d)) return;
    a.add(d);
    const h = T(n, d);
    if (!h) return;
    const m = o(d), b = m.filter((f) => ["on", "off"].includes(T(n, f)?.state ?? ""));
    if (b.length && (b.length === m.length || h.state !== "on")) b.forEach(c);
    else if (h.state === "on") {
      t.set(d, h);
      for (const f of m) r(f, d);
    }
  }
  e.forEach(c);
  let l = 0;
  const u = /* @__PURE__ */ new Set();
  for (const [d, h] of t) {
    if (s.has(d)) continue;
    const { brightness: m, color_mode: b, supported_color_modes: f } = h.attributes, A = !(b === "onoff" || Array.isArray(f) && f.length === 1 && f[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, A), A > 0 && u.add(qo(h));
  }
  return { power: l, color: u.size === 1 ? [...u][0] : Oo };
}
const Zl = K`
  .standard-light {
    position:absolute;
    inset:0;
    border-radius:inherit;
    pointer-events:none;
    color:var(--room-light-color);
    opacity:calc(var(--room-light-power) * var(--noctis-background-opacity,100%));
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
`, Nn = "var(--noctis-focus)", Jl = 500, In = "collective";
function No(i) {
  if (i.preview || i.editMode) return !0;
  for (let e = i.parentNode; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function ri(i, e) {
  const t = T(i?.entities, e), n = T(i?.states, e), a = lo(i, e), s = i?.connected === !1 ? void 0 : n?.state, o = n?.attributes.friendly_name, r = n?.attributes.icon, c = s === "on", l = c ? "turn_off" : "turn_on", u = (c || s === "off") && !!(i?.callService && (!i.services || T(i.services.light, l))), d = c && n ? qo(n, Nn) : Nn;
  return {
    id: e,
    on: c,
    actionable: u,
    color: d,
    service: l,
    unavailable: !c && s !== "off",
    label: t?.name?.trim() || typeof o == "string" && o.trim() || e,
    icon: t?.icon || typeof r == "string" && r || (a ? "mdi:lightbulb-group-outline" : c ? "mdi:lightbulb-on-outline" : "mdi:lightbulb-outline"),
    status: c ? "Allumée" : s === "off" ? "Éteinte" : "Indisponible"
  };
}
function Kl(i, e, t) {
  const { on: n, actionable: a, targets: s } = uo(i, t);
  return {
    id: In,
    on: n,
    actionable: a,
    color: Nn,
    unavailable: !s.length,
    label: rt(i?.areas, e) || (e ? "Zone sans nom" : "Lumières sélectionnées"),
    icon: T(i?.areas, e)?.icon?.trim() || "mdi:lightbulb-group-outline",
    status: t.length ? s.length ? n ? "Allumé" : "Éteint" : "Indisponible" : "Aucune lumière"
  };
}
class Io {
  constructor(e, t, n, a) {
    this.host = e, this.hass = t, this.isReadOnly = n, this.openDetails = a, e.addController(this);
  }
  host;
  hass;
  isReadOnly;
  openDetails;
  press;
  pending = /* @__PURE__ */ new Set();
  collectiveGuardUntil = 0;
  hostDisconnected() {
    this.cancel();
  }
  cancel() {
    this.stopPress(!0), this.press = void 0;
  }
  stopPress(e) {
    this.press && (clearTimeout(this.press.timer), this.press.blocked ||= e);
  }
  moved(e, t) {
    const n = t.target.getBoundingClientRect();
    return Math.hypot(e.clientX - t.x, e.clientY - t.y) > 12 || e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom;
  }
  startPress(e, t) {
    if (!e.isTrusted || !e.isPrimary || e.button !== 0 || this.isReadOnly()) return;
    this.stopPress(!0);
    const n = e.currentTarget, a = this.press = {
      id: t,
      target: n,
      pointer: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      blocked: !1,
      finished: !1,
      timer: setTimeout(() => {
        this.stopPress(!0), t !== In && n.isConnected && !n.disabled && !this.isReadOnly() && this.openDetails(t);
      }, Jl)
    };
    n.setPointerCapture(a.pointer);
  }
  endPress(e, t) {
    const n = this.press;
    n?.pointer === e.pointerId && (n.finished = !0, this.stopPress(t || this.moved(e, n)));
  }
  async activate(e, t, n) {
    e.stopPropagation();
    const a = this.press;
    if (this.stopPress(!1), this.press = void 0, !e.isTrusted || this.isReadOnly() || !this.host.isConnected || this.pending.has(t) || e.detail > 0 && (a?.id !== t || a.target !== e.currentTarget || a.blocked)) return;
    const s = this.hass(), o = n ? uo(s, n) : ri(s, t);
    if (!(!s?.callService || !o.actionable || this.pending.has(In))) {
      if (n) {
        if (this.pending.size || performance.now() < this.collectiveGuardUntil) return;
        this.collectiveGuardUntil = performance.now() + 400;
      }
      this.pending.add(t), this.host.requestUpdate();
      try {
        const r = "targets" in o ? o.targets : t;
        await s.callService("light", o.service, {}, { entity_id: r }, !0);
      } catch {
      } finally {
        this.pending.delete(t), this.host.requestUpdate();
      }
    }
  }
  renderSingle(e) {
    return this.renderLamp(ri(this.hass(), e), !1);
  }
  renderLamp(e, t, n) {
    const { id: a, label: s, icon: o, status: r, on: c, color: l, actionable: u } = e;
    return p`<button type="button" class=${t ? "lighting-lamp lighting-primary" : "lighting-lamp"}
      data-entity=${a} ?data-on=${c} ?data-unavailable=${e.unavailable} style=${H({ "--lamp-color": l })}
      title=${`${s} · ${r}`}
      aria-label=${n ? `${s}, commande collective` : t ? `${s}, lumière principale` : s}
      aria-describedby=${`lighting-state-${a}`}
      aria-pressed=${String(c)} aria-busy=${String(this.pending.has(a))}
      aria-haspopup=${n ? g : "dialog"} aria-keyshortcuts=${n ? g : "ArrowDown ContextMenu Shift+F10"}
      ?disabled=${this.isReadOnly() || !u}
      @pointerdown=${(d) => this.startPress(d, a)}
      @pointermove=${(d) => {
      const h = this.press;
      h?.pointer === d.pointerId && this.moved(d, h) && this.stopPress(!0);
    }}
      @pointerup=${(d) => this.endPress(d, !1)}
      @pointercancel=${(d) => this.endPress(d, !0)}
      @lostpointercapture=${(d) => {
      this.press?.pointer === d.pointerId && !this.press.finished && this.stopPress(!0);
    }}
      @touchend=${(d) => {
      this.press?.target === d.currentTarget && this.press.blocked && d.preventDefault();
    }}
      @contextmenu=${(d) => d.preventDefault()}
      @keydown=${(d) => {
      if (d.repeat) {
        d.preventDefault();
        return;
      }
      !n && !this.isReadOnly() && (d.key === "ArrowDown" || d.key === "ContextMenu" || d.shiftKey && d.key === "F10") && (d.preventDefault(), d.stopPropagation(), this.cancel(), this.openDetails(a));
    }}
      @click=${(d) => {
      this.activate(d, a, n);
    }}>
      <span class="lighting-icon"><ha-icon aria-hidden="true" .icon=${e.unavailable && !n ? "mdi:lightbulb-alert-outline" : o}></ha-icon></span>
      <span class="lighting-name">${s}</span>
      <span class="lighting-state" id=${`lighting-state-${a}`}>${r}</span>
    </button>`;
  }
  render(e) {
    const t = this.hass(), n = e.lighting_mode, { primary: a, secondary: s } = Jn(e), o = n?.collective ? Kl(t, e.area, s) : a ? ri(t, a) : void 0, r = s.map((v) => ri(t, v)), c = (o && !n?.collective ? [o, ...r] : r).filter((v) => v.on), l = c.length, u = rt(t?.areas, e.area), d = e.show_name === !1 ? void 0 : e.name?.trim() || u || "Pièce", h = e.show_area !== !1 && u !== d ? u : void 0, m = e.illumination ?? "horizontal", b = m === "none" ? 0 : (e.illumination_intensity ?? 70) / 100, f = e.background;
    return p`
      ${f && (f.cozy || f.scene || f.url) ? p`<div class="lighting-art">${so({ ...f, zones: [] }, [])}</div>` : g}
      <div class="room-lighting" data-layout=${n?.layout ?? "horizontal"}
        data-arrangement=${n?.arrangement ?? "line"} data-effect=${m}
        style=${H({
      "--lighting-intensity": String(b),
      "--lighting-title": e.title_size ? `${e.title_size}px` : void 0
    })}>
        ${n?.global_glow && l && b > 0 ? p`<div class="lighting-halo" aria-hidden="true"
          style=${H({ "--halo-share": String(1 / Math.sqrt(l)) })}>
          ${Se(c, (v) => v.id, (v, A) => p`<span style=${H({
      "--lamp-color": v.color,
      "--halo-position": `${(A + 0.5) / l * 100}%`
    })}></span>`)}</div>` : g}
        ${d || h ? p`<header class="lighting-heading">
          ${d ? p`<h2>${d}</h2>` : g}
          ${h ? p`<span class="lighting-area">${h}</span>` : g}
        </header>` : g}
        <div class="lighting-controls">
          ${o ? this.renderLamp(o, !0, n?.collective ? s : void 0) : p`<div class="lighting-primary lighting-placeholder">
            Choisir une lumière principale</div>`}
          ${r.length ? p`<div class="lighting-secondary" role="group" aria-label="Lumières secondaires">
            ${Se(r, (v) => v.id, (v) => this.renderLamp(v, !1))}</div>` : g}
        </div>
      </div>`;
  }
}
const Do = K`
  .lighting-lamp, .lighting-placeholder {
    position:relative; isolation:isolate; box-sizing:border-box; min-inline-size:0; min-block-size:44px;
    margin:0;
    display:grid; justify-items:center; align-content:center; gap:2px;
    padding:3px 2px; border:1px solid transparent; border-radius:10px;
    --lamp-surface:color-mix(in srgb,var(--noctis-input-surface) 82%,var(--noctis-surface));
    background:color-mix(in srgb,var(--lamp-surface) var(--noctis-background-opacity,100%),transparent);
    color:var(--noctis-text); font:inherit; line-height:1.15; text-align:center; overflow-wrap:anywhere;
  }
  .lighting-primary {
    border-color:var(--noctis-border);
    background:color-mix(in srgb,var(--noctis-input-surface) calc(.16 * var(--noctis-background-opacity,100%)),transparent);
    padding-inline:5px;
  }
  .lighting-placeholder { color:var(--noctis-muted); font-size:var(--noctis-text-size,12px) }
  .lighting-lamp:not(:disabled) { cursor:pointer; touch-action:manipulation; user-select:none }
  .lighting-lamp:disabled { cursor:default }
  .lighting-lamp:hover:not(:disabled) { border-color:var(--noctis-muted) }
  .lighting-lamp:focus-visible { outline:2px solid var(--noctis-focus); outline-offset:-3px }
  .lighting-icon { color:var(--noctis-muted); display:grid; place-items:center; min-inline-size:0 }
  .lighting-icon ha-icon { --mdc-icon-size:18px; --ha-icon-display-size:18px }
  .lighting-primary .lighting-icon ha-icon { --mdc-icon-size:27px; --ha-icon-display-size:27px }
  .lighting-name { font-size:var(--noctis-text-size,12px); font-weight:650; min-inline-size:0 }
  .lighting-primary .lighting-name { font-size:calc(var(--noctis-text-size,12px) * 1.25) }
  .lighting-state { color:var(--noctis-muted); font-size:calc(var(--noctis-text-size,12px) * 11 / 12); min-inline-size:0 }
  .lighting-primary .lighting-state { color:var(--noctis-text) }
  .lighting-lamp[data-on] .lighting-icon { color:color-mix(in srgb,var(--noctis-text) 54%,var(--lamp-color)) }
  .lighting-lamp[data-on]::before {
    --lamp-highlight:color-mix(in srgb,var(--lamp-color) 43%,transparent);
    --lamp-fade:color-mix(in srgb,var(--lamp-color) 10%,transparent);
    content:""; position:absolute; inset:0; border-radius:inherit; z-index:-1; pointer-events:none;
    opacity:var(--lighting-intensity);
    background-image:linear-gradient(var(--lighting-angle),var(--lamp-highlight),var(--lamp-fade) 73%,transparent);
  }
  [data-effect=uniform] .lighting-lamp[data-on]::before { --lamp-fade:var(--lamp-highlight) }
  [data-effect=halo] .lighting-lamp[data-on]::before {
    background-image:linear-gradient(var(--lighting-angle),var(--lamp-highlight),transparent 90%),
      radial-gradient(ellipse at center,var(--lamp-fade),transparent 70%);
  }
  [data-effect=outline] .lighting-lamp[data-on]::before { box-shadow:inset 0 0 0 2px var(--lamp-highlight) }
  [data-effect=none] .lighting-lamp[data-on]::before { content:none }
`, Yl = K`
  :host([noctis-lighting]) {
    display:block;
    --lighting-row:var(--row-height,var(--ha-section-grid-row-height,56px));
    --lighting-gap:var(--row-gap,var(--ha-section-grid-row-gap,8px));
    --lighting-two-rows:calc(2 * var(--lighting-row) + var(--lighting-gap));
    --lighting-three-rows:calc(3 * var(--lighting-row) + 2 * var(--lighting-gap));
  }
  :host([noctis-lighting]) ha-card {
    display:block; block-size:100%; contain:none; container-type:normal;
  }
  :host([noctis-lighting]) .viewport {
    position:relative; block-size:100%; box-sizing:border-box; container-type:inline-size;
    border-width:min(var(--ha-card-border-width,1px), 4px); overflow:auto;
    --lighting-border:min(var(--ha-card-border-width,1px), 4px);
  }
  .lighting-art {
    position:absolute; inset:0; pointer-events:none;
    opacity:calc(.35 * var(--noctis-background-opacity,100%));
    filter:blur(var(--noctis-background-blur,0px));
  }
  :host([noctis-lighting]) .viewport:has(.lighting-art .scene) {
    color:var(--noctis-text); background:transparent;
  }
  .room-lighting {
    --lighting-angle:90deg;
    --lighting-minimum:var(--lighting-two-rows);
    position:relative; isolation:isolate; box-sizing:border-box;
    min-block-size:calc(var(--lighting-minimum) - 2 * var(--lighting-border));
    display:flex; flex-direction:column; gap:5px; padding:7px 8px;
  }
  .room-lighting[data-arrangement=stack], .room-lighting[data-layout=vertical] {
    --lighting-minimum:var(--lighting-three-rows);
  }
  .room-lighting[data-layout=vertical] { --lighting-angle:180deg }
  .lighting-heading { min-block-size:20px; padding-inline:3px; }
  .lighting-heading h2 {
    white-space:normal; overflow:visible; overflow-wrap:anywhere; text-overflow:clip;
    font-size:var(--lighting-title,calc(var(--noctis-text-size,12px) * 1.5)); line-height:1.15;
  }
  .lighting-area { color:var(--noctis-muted); font-size:var(--noctis-text-size,12px); line-height:1.24; overflow-wrap:anywhere }
  .lighting-art + .room-lighting .lighting-heading {
    border-radius:6px;
    background:color-mix(in srgb,var(--noctis-surface) calc(.86 * var(--noctis-background-opacity,100%)),transparent);
  }
  .lighting-controls { flex:1; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); }
  .lighting-secondary {
    display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,44px),1fr));
    gap:4px; padding-inline-start:5px; margin-inline-start:3px;
    border-inline-start:1px solid var(--noctis-border);
  }
  .room-lighting[data-arrangement=stack] .lighting-secondary { grid-template-columns:minmax(0,1fr) }
  .room-lighting[data-layout=vertical] .lighting-controls { grid-template-columns:minmax(0,1fr); gap:5px }
  .room-lighting[data-layout=vertical] .lighting-secondary {
    margin:0; padding:5px 0 0; border-inline-start:0; border-block-start:1px solid var(--noctis-border);
    grid-template-columns:repeat(auto-fit,minmax(min(100%,74px),1fr));
  }
  ${Do}
  .lighting-halo, .lighting-halo span { position:absolute; inset:0; pointer-events:none; z-index:-1 }
  .lighting-halo { opacity:calc(var(--lighting-intensity) * .55) }
  .lighting-halo span {
    opacity:var(--halo-share);
    background:linear-gradient(var(--lighting-angle),transparent max(0%,var(--halo-position) - 50%),
      color-mix(in srgb,var(--lamp-color) 65%,transparent) var(--halo-position),
      transparent min(100%,var(--halo-position) + 50%));
  }
  @container (max-width:358px) {
    .room-lighting[data-layout=horizontal][data-arrangement=line] .lighting-secondary .lighting-lamp {
      padding:1px; gap:1px;
    }
  }
  @container (min-width:190px) {
    .room-lighting[data-arrangement=stack][data-layout=horizontal] .lighting-secondary .lighting-lamp,
    .room-lighting[data-layout=vertical] .lighting-primary.lighting-lamp {
      grid-template-columns:1.55em minmax(0,1fr); justify-items:start; align-items:center;
      column-gap:5px; padding-inline:5px; text-align:start;
    }
    .room-lighting[data-arrangement=stack][data-layout=horizontal] .lighting-secondary .lighting-icon,
    .room-lighting[data-layout=vertical] .lighting-primary .lighting-icon { grid-row:1 / span 2 }
  }
  @container (min-width:340px) {
    .room-lighting[data-arrangement=stack][data-layout=horizontal] .lighting-secondary .lighting-lamp,
    .room-lighting[data-layout=vertical] .lighting-primary.lighting-lamp {
      grid-template-columns:1.55em minmax(0,1fr) minmax(0,auto);
    }
    .room-lighting[data-arrangement=stack][data-layout=horizontal] .lighting-secondary .lighting-icon,
    .room-lighting[data-layout=vertical] .lighting-primary .lighting-icon { grid-row:auto }
  }
`, rs = 184, Xl = { up: -45, down: 45, steady: 0 }, Ql = 16;
function cs(i) {
  return p`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${Xl[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class ed extends re {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  moreInfo = (e) => {
    e && this.isConnected && !this.inEditor() && De(this, e);
  };
  panel = new Wl(this, this.moreInfo);
  roomLighting = new Io(this, () => this.homeAssistant, () => this.inEditor(), this.moreInfo);
  temperatureTrend = new wi(() => this.requestUpdate());
  humidityHistory = new wi(() => this.requestUpdate());
  config;
  image;
  compact = !1;
  measuredWithLegacyTrend = !1;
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
    return document.createElement(kn);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Mn, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    if (this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.config?.mode === "lighting") {
      const { primary: n, secondary: a } = Jn(this.config);
      (t?.areas !== e?.areas || t?.entities !== e?.entities || t?.connected !== e?.connected || t?.services !== e?.services || !!t?.callService != !!e?.callService || [n, ...a].some((s) => T(t?.states, s) !== T(e?.states, s))) && this.requestUpdate();
      return;
    }
    this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = kl(e);
    const n = this.config.mode === "lighting";
    this.toggleAttribute("noctis-lighting", n), this.roomLighting.cancel(), n !== (t?.mode === "lighting") && (this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.viewportBlockInsets = 0, this.measuredLayout = void 0, this.signature = void 0), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = n ? [] : On(void 0, this.config).filter((r) => r.domain === "climate" || r.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const a = Ne(this.config) === "immersive", s = this.config.mode === "standard" && !this.config.lighting_mode?.legacy_standard;
    this.compact = a || s || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || lt(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((r) => r.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !a && !n), this.toggleAttribute("noctis-immersive", a), a || this.style.removeProperty("--noctis-intrinsic-height");
    const o = this.config.background;
    this.image = a ? o?.cozy ? { ...o, zones: cl(o.cozy, o.sources) } : o?.interactive === !1 ? { ...o, zones: [] } : o : void 0, this.requestUpdate("config", t), n ? (this.room = void 0, this.controls = void 0) : this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  get faintBackground() {
    const e = Ve(this.config?.background_opacity);
    return e !== void 0 && e <= Ds;
  }
  get lightMeasureColors() {
    return Ps(this.homeAssistant?.themes?.darkMode, !!this.image, this.config?.background_opacity);
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const $ = ul(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify($) && (this.lights = $, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? On(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const a = T(t?.areas, e.area), s = rt(t?.areas, e.area), o = e.name?.trim(), r = e.show_name === !1 ? void 0 : o || s || "Pièce", c = pi(t, e.area), l = st(e), u = Ne(e) === "standard" && e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || l === "light" || u || d ? Qn(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter(($) => $.global) : h, b = h[0]?.id, f = T(t?.states, b), v = f?.attributes.icon, A = l === "area" ? a?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof v == "string" && v.trim() ? v : T(t?.entities, b)?.icon || void 0 : void 0, k = Gl(t, m.map(({ id: $ }) => $)), _ = {
      presentation: e.presentation ?? Mn,
      title: r,
      area: e.show_area !== !1 && s !== r ? s : void 0,
      icon: A,
      iconEntity: l === "light" && !A ? f : void 0,
      hasLightIconSlot: l === "light" && !!b,
      iconOn: d && k.power > 0,
      iconColor: d && k.power > 0 ? k.color : void 0,
      illumination: u ? k : void 0,
      metrics: zl(e).flatMap(($) => {
        const w = e.metrics?.[$.key], y = [], S = Tn(t, $, w, a, c, y);
        if (w?.active_only && !S.active) return [];
        if (w?.opening_visibility === "open" && S.opening !== "open") return [];
        const z = this.compact && !w?.content && (!w?.mode || w.mode === "auto"), M = z ? {
          ...w,
          content: "icon",
          mode: $.key === "temperature" ? "value" : "auto"
        } : w;
        z && $.key === "humidity" && !w?.icon && !S.unavailable && (S.icon = "mdi:water-outline");
        const C = S.value, E = T(t?.states, y[0]), I = e.history?.color_values && $.domain === "sensor" && E && !S.unavailable ? Jr(
          e.history,
          $.key,
          E.state,
          E.attributes.unit_of_measurement,
          this.lightMeasureColors
        ) : void 0, j = `${$.label} : ${C}`;
        if (this.compact && $.domain === "sensor" && !S.unavailable) {
          S.value = S.compactValue = S.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const fe = $.key === "humidity" && T(t?.states, y[0]);
          fe && fe.attributes.unit_of_measurement === "%" && (S.value = S.compactValue = `${Math.round(Number(fe.state))}%`);
        }
        const W = $.key === "humidity", U = $.key === "temperature" ? w?.precision ?? 1 : 0, le = `−88${U ? `,${"8".repeat(U)}` : ""}`;
        let de = E?.attributes.unit_of_measurement;
        $.key === "temperature" && y[0] && (typeof de == "string" ? this.lastTemperatureUnit = { id: y[0], unit: de } : S.unavailable && this.lastTemperatureUnit?.id === y[0] ? de = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const ae = W ? "100%" : `${le}${de === "K" ? " K" : de === "°F" ? "°F" : "°"}`, Ze = this.compact ? Ci($, {
          ...S,
          icon: $.icon,
          statusIcon: void 0,
          value: $.domain === "sensor" ? ae : "Indisponible",
          compactValue: $.domain === "sensor" ? ae : "Indisp."
        }, M, !0) : void 0;
        return [{
          ids: y,
          field: $.field,
          description: j,
          value: S.unavailable ? void 0 : C,
          comfort: I,
          opening: S.opening,
          console: w?.mode === "console",
          variants: Ci($, S, M, this.compact),
          sizing: Ze
        }];
      })
    };
    if (this.compact) {
      const $ = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      _.metrics.sort((w, y) => $.findIndex((S) => S === w.field) - $.findIndex((S) => S === y.field));
    }
    for (const $ of xo(t, e)) {
      const { status: w, icon: y, label: S, description: z } = Il(t, $);
      $.visibility === "open" && w === "closed" || _.metrics.push({
        field: `opening:${$.entity}`,
        ids: [$.entity],
        description: `${S} : ${z}`,
        opening: w,
        legacyGroup: $.legacy_group,
        variants: [{ kind: "icon", icon: y }]
      });
    }
    if (!this.compact && _.metrics.some(($) => $.legacyGroup)) {
      const $ = (w) => {
        const y = pe.findIndex((S) => S.field === w.field || S.key === w.legacyGroup);
        return y === -1 ? pe.length : y;
      };
      _.metrics.sort((w, y) => $(w) - $(y));
    }
    const x = JSON.stringify(_);
    x !== this.signature && (this.signature = x, this.compact || (this.measuredLayout = void 0), this.room = _);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    if (this.config?.mode === "lighting") {
      const e = this.config.lighting_mode;
      return e?.layout === "vertical" || e?.arrangement === "stack" ? 184 / 50 : 120 / 50;
    }
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || rs) / 50;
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
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, n = getComputedStyle(this), a = (r, c) => {
      const l = parseFloat(n.getPropertyValue(r));
      return Number.isFinite(l) && l >= 0 ? l : c;
    }, s = Tl(
      this.viewportSize.width,
      t,
      this.config?.band,
      a("--row-height", a("--ha-section-grid-row-height", 56)) || 56,
      a("--row-gap", a("--ha-section-grid-row-gap", 8))
    );
    (this.recommendation?.side !== s.side || this.recommendation.height !== s.height) && (this.recommendation = s, this.requestUpdate());
    const { height: o } = s;
    this.style.getPropertyValue("--noctis-intrinsic-height") !== `${o}px` && this.style.setProperty("--noctis-intrinsic-height", `${o}px`);
  }
  willUpdate() {
    this.focusedBandItem = this.shadowRoot?.activeElement?.dataset.bandFocus;
  }
  updated(e) {
    e.has("config") && (this.sizeImage(), this.observeViewport()), this.syncTrend();
    const t = this.hasAttribute("noctis-compact") && !!this.renderRoot.querySelector(".band[data-two-rows]");
    if (this.toggleAttribute("noctis-narrow", t), t) {
      const n = `${this.viewportBlockInsets}px`;
      this.style.getPropertyValue("--noctis-band-insets") !== n && this.style.setProperty("--noctis-band-insets", n);
    }
    (e.has("room") || e.has("controls") || e.has("config") || this.measuredWithLegacyTrend !== (!this.compact && !!this.temperatureTrend.direction)) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band :is(.more,.console-access,[data-domain], [data-opening-entity])"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = e?.history;
    for (const n of ["temperature", "humidity"]) {
      const a = n === "temperature" && Ya(e), s = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, o = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (a || s) && me(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${n}`)?.ids[0] : void 0;
      o.sync(this.homeAssistant, r, s, a);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: a, scale: s } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!a || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return g;
    const o = n.coloring === "comfort" && s ? Kr(n, e, s, this.lightMeasureColors) : void 0, r = `comfort-${e}`, c = t?.trace !== void 0, l = o ? `url(#${r})` : "currentColor";
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? g}
      style=${H({
      color: n[`${e}_color`],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${o ? ot`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${o.map((u) => ot`<stop offset=${u.offset} stop-color=${u.color}/>`)}
      </linearGradient></defs>` : g}
      <path d=${t?.trace ?? a} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && o && t && e === "humidity" && n.temperature !== !1 ? "7 3" : g}/>
      ${t?.terminal ? ot`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : g}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!js(n?.style)) return g;
    const { padding: a, rows: s, side: o, size: r, widths: c } = e, l = s.map((k) => {
      const _ = k.filter((x) => x !== "title");
      return _.reduce((x, $) => x + c.get($), 0) + Math.max(0, _.length - 1) * 3;
    }), u = n?.width === "indicators", d = o ? r : t.width, h = u ? Math.max(...l) : n?.width === "card" ? t.width : d, m = o ? t.height : r;
    if (h <= 0 || m <= 0) return g;
    const b = u ? a : void 0, f = n?.layout === "split", v = (m - (s.length * 47 - 3)) / 2;
    let A;
    return ["temperature", "humidity"].map((k) => {
      const _ = { width: h, height: f ? m / 2 : m, inset: b };
      f && (_.half = k === "temperature" ? "top" : "bottom");
      const { path: x } = k === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[k] !== !1 && x) {
        let $ = this.historySignatures.get(k);
        ($?.path !== x || $.width !== h || $.height !== _.height) && ($ = { path: x, width: h, height: _.height, drawing: Qr(x, h, _.height, k, this.ownerDocument) }, this.historySignatures.set(k, $)), _.trace = $.drawing.trace;
        const w = Math.min($.drawing.x, h - 4), y = $.drawing.y, S = y + (_.half === "bottom" ? _.height : 0), z = h - w + (b ?? 0), M = u ? a + w : d - z, C = (I) => s.some((j, W) => {
          const U = v + W * 47, le = j.includes("title") ? d - a : a + l[W];
          return S + 5 > U && S - 5 < U + 44 && I + 5 > a && I - 5 < le;
        }), E = A && Math.abs(w - A.x) < 10 && Math.abs(S - A.y) < 10;
        if (w >= 4 && y >= 4 && y <= _.height - 4) {
          const I = !(E && A?.ltr) && !C(z), j = !(E && A?.rtl) && !C(M);
          if (I || j) {
            const W = k === "humidity" ? Ls(w, y, 3) : `M${w - 1} ${y + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            _.terminal = { path: W, ltr: I, rtl: j }, A = { x: w, y: S, ltr: I, rtl: j };
          }
        }
      }
      return this.graph(k, _);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((a) => {
      if (this.observer === n) {
        for (const { target: s, contentRect: { width: o, height: r }, borderBoxSize: c, contentBoxSize: l } of a)
          if (s === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), s === e) {
            const u = Math.max(0, (c[0]?.blockSize ?? r) - (l[0]?.blockSize ?? r));
            (o !== this.viewportSize?.width || r !== this.viewportSize.height || u !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: o, height: r }, this.viewportBlockInsets = u, this.sizeImage();
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t, { box: "border-box" });
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: a } = this.room;
    this.measuredWithLegacyTrend = !this.compact && !!this.temperatureTrend.direction;
    const s = this.renderRoot.querySelectorAll(".measure-strip .metric-body:not([data-emphasis])");
    let o = 0;
    const r = e.map((k) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: k.variants.map((_) => s[o++].offsetWidth + 1 + (this.measuredWithLegacyTrend && this.trendFor(k) && (_.value || _.kind === "icon") ? Ql + (_.value ? 0 : 2) : 0))
    }));
    if (this.compact) {
      const k = Object.fromEntries(e.map(({ field: $ }, w) => [$, r[w].widths])), _ = Object.fromEntries(["show_temperature", "show_humidity"].map(($) => [
        $,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${$}]`)].map((w) => w.offsetWidth + 1)
      ])), x = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (x !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(k) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(_)) && (this.headingWidth = x, this.bandWidths = k, this.emphasisWidths = _, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, u = l - 2 * ee.padding, d = this.controls?.length ?? 0, h = (n ? ee.titleHeight + ee.gap : 0) + (e.length ? ee.metricHeight + ee.gap : 0), m = Math.max(1, Math.floor((u - h + 1) / 42)), b = Math.max(1, Math.floor((c - 4) / 328)), f = d && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      u,
      c < 142 ? 40 : Math.min(m, Math.ceil(d / b)) * 42 - 1
    ))) : 0, v = l - (f ? f + ee.gap : 0);
    this.equipmentHeight !== f && (this.equipmentHeight = f);
    const A = Ol({ width: c, height: v }, r, t, !!n, !!a);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(A) && (this.measuredLayout = A);
  }
  inEditor() {
    return No(this);
  }
  trendFor(e) {
    if (e.field === "show_temperature" && e.value && Ya(this.config))
      return this.temperatureTrend.direction;
  }
  cancelHold() {
    this.hold !== void 0 && clearTimeout(this.hold), this.hold = void 0;
  }
  detailTargets(e) {
    return [...new Set(e)].map((t) => {
      const n = T(this.homeAssistant?.states, t), a = T(this.homeAssistant?.entities, t), s = n?.attributes.friendly_name;
      return { id: t, label: a?.name ?? (typeof s == "string" && s.trim() ? s : t) };
    });
  }
  climateContents(e) {
    const t = this.config?.climate ?? {}, n = lt(t), a = e.mode?.key === "auto" && e.compactRange && e.readings.some((f) => f.kind === "mode" && f.inline && f.automatic) && e.readings.some((f) => f.kind === "setpoint" && f.inline && f.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || a)) return;
    const s = e.bandMode, o = n.band_icon, r = n.band_name ? s?.key === "heat_cool" ? "Chaud / froid" : s?.label ?? "Indisponible" : "", c = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, u = Math.max(l?.length ?? 0, ...c?.map((f) => f.length) ?? []), d = u ? 8 * u + (c ? 31 : 9) : 0, h = r ? r.length * 8 + 8 : 0, m = Math.max(44, (o ? 25 : 0) + h + d + 6), b = c ? p`<span class="band-dual" aria-hidden="true">${c.map((f, v) => p`
      <span data-tone=${v ? "cool" : "heat"}><ha-icon .icon=${v ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${f}</span>`)}</span>` : l ? p`<span>${l}</span>` : g;
    return { icon: o, name: r, targets: b, width: m, targetWidth: d, nameWidth: h, mode: s };
  }
  shortcut(e, t, n, a = !0, s = !1, o = !1) {
    const { id: r, domain: c, commands: l, label: u, compactIcon: d, indicator: h, compactValue: m, compactRange: b, power: f } = e, v = l.filter((D) => D.key === "on" || D.key === "off"), A = a && c === "light" && v.length > 0 && !this.config?.lighting?.tap_details, k = () => this.moreInfo(r), { pending: _, message: x } = this.panel.feedback(r), $ = A ? v.length === 1 ? v[0].label : "Marche / arrêt" : "Détails", w = A ? T(this.homeAssistant?.states, r)?.state : void 0, y = `${$}:${w ?? ""}`, S = e.readings.filter((D) => D.inline), z = s ? void 0 : S.find((D) => D.kind === "mode"), M = S.find((D) => D.kind === "setpoint"), C = this.climateContents(e), E = C ? C.mode : z ? e.mode : void 0, I = z?.automatic, j = S.some((D) => D.kind === "power") && f ? f === "on" ? "Allumé" : "Éteint" : void 0, W = m ?? b?.join(" – "), U = [`${$} — ${n?.title ?? u}`, E?.label ?? j, W].filter(Boolean).join(" · "), le = e.available ? c === "climate" && !z && !C ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", de = t && M?.automatic ? b : void 0, ae = z && !I ? t ? z.normal : z.narrow : void 0, Ze = !s && (c === "light" || !ae && (!t || !M || !!z)), fe = (D, ne) => {
      const ue = D.getBoundingClientRect();
      return ne.clientX >= ue.left && ne.clientX < ue.right && ne.clientY >= ue.top && ne.clientY < ue.bottom;
    }, Kt = p`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${r}
      style=${H({ "--lamp": n ? this.room?.iconColor : h, "--hvac": E?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${E?.key ?? g}
      ?data-selected=${!!C}
      ?data-setpoint-slot=${!C && t && c === "climate" && !ae && (z || !e.available) && !(de && I)}
      data-light-state=${f ?? g}
      title=${x ?? U}
      aria-label=${U} aria-busy=${String(_)} ?disabled=${this.inEditor()}
      @pointerdown=${(D) => {
      if (this.cancelHold(), this.cancelTap = !D.isPrimary || D.button !== 0, this.pressed = D.isTrusted && !this.cancelTap ? { target: D.currentTarget, action: y } : void 0, this.cancelTap || !D.isTrusted) return;
      const ne = D.currentTarget;
      ne.setPointerCapture(D.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold();
        const ue = c !== "light" || !this.config?.lighting?.disable_hold;
        ne.isConnected && fe(ne, D) && ue && k();
      }, 500);
    }}
      @pointermove=${(D) => {
      this.hold && !fe(D.currentTarget, D) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(D) => {
      fe(D.currentTarget, D) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(D) => {
      this.cancelTap && D.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(D) => D.preventDefault()}
      @keydown=${(D) => {
      (D.key === "ArrowDown" || D.key === "ContextMenu") && (D.preventDefault(), k()), D.repeat && D.preventDefault();
    }}
      @click=${(D) => {
      D.stopPropagation();
      const ne = this.pressed?.target === D.currentTarget && this.pressed?.action === y;
      if (this.pressed = void 0, !D.isTrusted || D.detail && (this.cancelTap || !ne) || this.inEditor()) return;
      if (!A) {
        D.detail <= 1 && k();
        return;
      }
      const ue = T(this.homeAssistant?.states, r)?.state;
      ue !== "on" && ue !== "off" || this.panel.activate(
        D,
        r,
        ue === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${C ? p`
          ${C.icon ? p`<ha-icon aria-hidden="true" .icon=${le}></ha-icon>` : g}
          ${C.name && (t || !C.icon && !C.targetWidth) ? p`<span>${C.name}</span>` : g}
          ${t || o || !C.icon ? C.targets : g}` : p`
        ${n ? n.icon : Ze && !(de && I) ? p`<ha-icon aria-hidden="true"
          .icon=${_ ? "mdi:clock-outline" : le}></ha-icon>` : g}
        ${ae ? ke(ae, !1, " :") : g}
        ${t && I && E?.key === "off" ? p`<span>${E.label}</span>` : g}
        ${de ? p`<span class="band-dual" aria-hidden="true">${de.map((D, ne) => p`
          <span data-tone=${ne === 0 ? "heat" : "cool"}>
            ${I && E?.key === "heat_cool" ? p`<ha-icon .icon=${ne === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : g}${D}
          </span>`)}</span>` : t && M && W ? M.automatic ? p`<span>${W}</span>` : ke(M.normal, !1, " :") : g}
        ${t && c === "climate" ? S.filter((D) => D.kind === "equipment-temperature" && !D.automatic).map((D) => ke(D.normal, !1, " :")) : g}`}
    </button>`;
    return ht(r, c === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== g}>
       ${Kt}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : g}
    </div>` : Kt);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: a, power: s } = e, o = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return g;
    if (o) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${s === "on" ? a ?? "Allumé" : s === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => {
      h.detail <= 1 && this.moreInfo(t);
    }}>
      ${o !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : g}
      ${o !== "icon" ? a ?? (s === "on" ? "On" : s === "off" ? "Off" : "—") : g}</button>`;
    const r = e.readings.filter((h) => h.inline), c = r.some((h) => h.kind === "brightness"), l = r.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !c), u = !e.available && (me(this.config?.lighting?.readings?.power) || me(this.config?.lighting?.readings?.brightness)), d = s === "on" ? "Allumé" : s === "off" ? "Éteint" : void 0;
    return l.length || u ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, d, a].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      h.detail <= 1 && this.moreInfo(t);
    }}>${l.map((h) => h.automatic ? h.kind === "brightness" ? a : d : ke(h.normal, !1, " :"))}${u ? "Indisp." : g}</button>` : g;
  }
  renderBand(e, t, n) {
    const a = this.controls ?? [], s = a.filter((O) => O.domain === "climate" ? t.climate?.information !== !1 : O.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), o = a.filter((O) => O.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && o.length === 1 && s.push(o[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !s.some((O) => O.domain === "light") ? a.find((O) => O.domain === "light") : void 0;
    r && s.unshift(r);
    const c = a, l = s.find((O) => O.domain === "light"), u = this.inEditor(), d = [], h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), b = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : g, f = !!t.room_icon || st(t) === "none", v = !e.icon && !e.iconEntity, A = !e.title && !e.area && l && f && v ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, k = [e.title, e.area].filter(Boolean).join(" · ") || A || (t.room_icon && b !== g ? l?.label || "Pièce" : ""), _ = l ? this.lightReadingShortcut(l) : g;
    if (!l && t.lighting?.information && o.length > 1 && me(t.lighting.readings?.power)) {
      const O = o.filter((Y) => Y.power === "on").length, P = t.lighting.display ?? "both", R = P === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: R, width: R, priority: 5, render: () => qt(o, "Détails des éclairages", this.moreInfo, u, "brightness-shortcut", p`
          ${P !== "value" ? p`<ha-icon .icon=${O ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : g}
          ${P !== "icon" ? o.every((Y) => Y.available) ? `${O}/${o.length}` : "—" : g}`) });
    }
    const x = s.find((O) => O.domain === "climate"), $ = t.climate?.hide_icon_when_off === !0 && x?.available === !0 && T(this.homeAssistant?.states, x.id)?.state === "off", w = n.width < 225 ? 58 : b !== g ? 84 : 62, y = b === g ? 16 : 43;
    k && d.push({
      key: "title",
      minimum: w,
      width: w,
      priority: 1,
      preferred: Math.max(w, this.headingWidth + y),
      fallback: !!l,
      render: () => {
        const O = p`<div class="identity" ?data-icon-pending=${A && e.hasLightIconSlot}
        title=${k}>
        ${e.title ? p`<h2>${e.title}</h2>` : g}
        ${e.area ? p`<div class="area">${e.area}</div>` : g}
        ${A ? p`<span>${A}</span>` : g}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: O, icon: b, on: e.iconOn, title: k },
          !r
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${b}
          ${O}
        </div>`;
      }
    });
    for (const O of e.metrics) {
      const { ids: P, description: R, variants: Y, field: F } = O, V = this.bandWidths[F];
      if (O.console || !V || !P.length && !O.value) continue;
      const te = this.trendFor(O), J = Y.map((Q, be) => ({ variant: Q, index: be, width: Math.max(44, V[be]), trend: void 0 })), vt = te ? [
        ...J.flatMap(({ variant: Q, index: be }) => Q.value || Q.kind === "icon" ? [{ variant: Q, index: be, width: Math.max(44, V[be] + 17), trend: te }] : [])
      ] : J, Pe = () => vt.find((Q) => Q.width <= ue.get(F)), Ce = F === "show_temperature" || F === "show_humidity";
      Ce && h.set(F, () => {
        const Q = Pe();
        return (this.emphasisWidths[F]?.[Q.index] ?? 1 / 0) + (Q.trend ? 18 : 0);
      });
      const Je = vt.map((Q) => Q.width), Yt = te === "up" ? "en hausse" : te === "down" ? "en baisse" : "stable";
      d.push({
        key: F,
        minimum: Math.min(...Je),
        width: Je[0],
        alternatives: Je,
        priority: F === "show_temperature" ? 2 : F === "show_humidity" ? 4 : F === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: Q, trend: be } = Pe(), Lo = Ce && !O.value && !!Q.value, yt = this.detailTargets(P), Te = yt.length > 1, ta = Te ? Xa`span` : Xa`button`;
          return Ml`
          <${ta} type=${Te ? g : "button"} data-metric=${F} data-band-focus=${Te ? g : F}
            class=${Te ? "metric room-detail-choice" : "metric"} data-opening=${O.opening ?? g}
            ?data-ambient-unavailable=${Ce && !O.value}
            style=${H({ "--measure-color": O.comfort })}
            data-opening-entity=${F.startsWith("opening:") ? P[0] : g}
           title=${be ? `${R} · Tendance ${Yt}` : R}
          data-variant=${Q.kind}
           aria-label=${Te ? g : be ? `${R} · Tendance ${Yt}` : R}
           ?disabled=${!Te && (u || !yt.length)}
           @click=${(Ro) => {
            !Te && Ro.detail <= 1 && yt[0] && this.moreInfo(yt[0].id);
          }}>
           <span class="metric-body" ?data-emphasis=${m.has(F)} aria-hidden="true">
             ${Lo ? p`<span class="value ambient-unavailable">Indisp.</span>` : ke(Q, !1, "", Ce, be ? cs(be) : void 0)}
           </span>
           ${Q.value && F === "show_temperature" ? this.graph("temperature") : Q.value && F === "show_humidity" ? this.graph("humidity") : g}
           ${Te ? qn(yt, R, this.moreInfo, u, F) : g}
        </${ta}>`;
        }
      });
    }
    for (const O of s) {
      if (O === l && k) continue;
      const P = O === x && $, R = this.climateContents(O);
      if (R) {
        const { icon: J, name: vt, width: Pe, targetWidth: Ce } = R;
        if (P || !J && !vt && !Ce) continue;
        const Je = Pe - R.nameWidth;
        d.push({
          key: "climate",
          width: Pe,
          minimum: J ? 44 : Math.max(44, Ce || Pe),
          alternatives: J && vt && Ce ? [Pe, Je] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Yt) => this.shortcut(O, Yt, void 0, !1, !1, I.widths.get("climate") === Je)
        });
        continue;
      }
      const Y = O.readings.some((J) => J.inline && (J.kind === "setpoint" && (O.compactValue || O.compactRange) || J.kind === "equipment-temperature" && !J.automatic));
      if (P && !Y) continue;
      const F = O.domain === "light" ? _ !== g : P ? Y : t.climate?.show_target_temperature !== !1 && me(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && me(t.climate.readings.current_temperature), V = O.domain === "climate" && O.readings.some((J) => J.inline && !J.automatic), te = V || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: O.domain,
        minimum: P ? te : 44,
        width: F ? O.domain === "climate" ? te : 106 : 44,
        priority: O === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !P,
        render: (J) => this.shortcut(O, J && F || V, void 0, O !== r, P)
      });
    }
    if (k && _ !== g) {
      const O = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((P) => me(P) && (P.content || P.mode && P.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: O,
        width: O,
        priority: 7,
        render: () => _
      });
    }
    const S = e.metrics.some((O) => O.console);
    if (!d.length && !c.length && !S && !this.image) return g;
    const M = l && !u ? this.panel.feedback(l.id).message : void 0, C = this.detailTargets([...c.map((O) => O.id), ...e.metrics.flatMap((O) => O.ids)]);
    C.length && t.show_more !== !1 && d.push({
      key: "more",
      minimum: 44,
      width: 44,
      priority: 0,
      fallback: !0,
      render: () => qt(C, "Détails de la pièce et des équipements", this.moreInfo, u, "more", "…", void 0, "more")
    });
    const E = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((P) => P.field.startsWith("opening:"))) {
        const P = ["title", ...Sn(t, !k), "more", "console"], R = new Map(
          e.metrics.filter((V) => V.legacyGroup).map((V) => [V.field, V.legacyGroup])
        ), Y = (V) => {
          if (V === "light" || V === "light-reading") return "lighting";
          const te = V.startsWith("opening:") ? R.get(V) ?? "openings" : V.startsWith("show_") ? V.slice(5) : V, J = t.indicator_order;
          return An(te) && J?.includes("openings") && !J.includes(te) ? "openings" : te;
        }, F = (V) => {
          const te = Y(V), J = R.get(V) ?? V.slice(5);
          return P.indexOf(te) * 3 + (te !== "openings" || J === "doors" ? 0 : J === "windows" ? 1 : 2);
        };
        d.sort((V, te) => F(V.key) - F(te.key));
      }
      const O = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return ts(n, O, d, !!this.image);
    };
    let I = E();
    if ($ && x && !lt(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !I.widths.has("climate") && t.show_more === !1 && !(l && I.widths.has(k ? "title" : "light"))) {
      const O = d.findIndex((R) => R.key === "climate"), P = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${x.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${u}
          @click=${(R) => {
          R.detail <= 1 && this.moreInfo(x.id);
        }}>Climat</button>`
      };
      O >= 0 ? d.splice(O, 1, P) : d.push(P), I = E();
    }
    const j = l && l !== r && !t.lighting?.tap_details && l.commands.some((O) => O.key === "on" || O.key === "off"), W = l && I.widths.has(k ? "title" : "light") && (!j || !t.lighting?.disable_hold), U = I.widths.has("light-reading"), le = o.some((O) => l ? O !== l || !(W || U) : !U), de = !I.widths.has("climate") && c.some((O) => O.domain === "climate");
    if (t.show_more === !1 && (S || le || de)) {
      const O = this.detailTargets([
        ...e.metrics.filter((P) => P.console).flatMap((P) => P.ids),
        ...c.map((P) => P.id)
      ]);
      O.length && d.push({
        key: "console",
        minimum: 44,
        width: 72,
        priority: S ? -1 : 0,
        fallback: !0,
        render: (P) => qt(
          O,
          S ? "Ouvrir la console de la pièce" : "Fiches des équipements",
          this.moreInfo,
          u,
          "console-access",
          P ? "Détails" : "Infos",
          void 0,
          "console"
        )
      }), I = E();
    }
    const { side: ae, overlay: Ze, padding: fe, blockPadding: Kt, size: D } = I, ne = !this.image && t.band !== "side" && n.width >= 225 && ts({ width: n.width, height: 104 }, t.band, d, !1).rows.length === 2, ue = new Map(I.widths);
    for (const O of I.rows) {
      let P = (ae ? D : n.width) - 2 * fe - 3 * (O.length - 1) - O.reduce((R, Y) => R + (Y === "title" ? d.find((F) => F.key === Y).preferred : I.widths.get(Y)), 0);
      for (const R of ["show_temperature", "show_humidity"]) {
        if (!O.includes(R)) continue;
        const Y = I.widths.get(R), F = Math.max(0, (h.get(R)?.() ?? 1 / 0) - Y);
        F <= Math.max(0, P) && (m.add(R), I.widths.set(R, Y + F), P -= F);
      }
    }
    const ea = (O) => {
      const P = d.find((Y) => Y.key === O), R = I.widths.get(O);
      return p`<div class=${O === "title" ? "band-identity" : "cell"} data-band-group=${O}
        style=${H({ width: `${R}px` })}>${P.render(R === P.width)}</div>`;
    };
    return p`
      ${this.image ? p`<div class="art" style=${H({
      bottom: !ae && !Ze ? `${yo}px` : void 0,
      right: ae ? `${Yn(n.width)}px` : void 0
    })}>${so(this.image, this.lights)}</div>` : g}
       ${I.rows.length ? p`<div class="band" ?data-side=${ae} ?data-overlay=${Ze} ?data-immersive=${!!this.image}
        ?data-faint-background=${this.faintBackground}
        ?data-two-rows=${ne}
        style=${H({
      "--lamp": e.iconColor,
      width: ae ? `${D}px` : void 0,
      height: ae ? void 0 : `${D}px`,
      padding: `${Kt}px ${fe}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(I, n)}
        ${I.rows.map((O) => {
      const P = O.filter((R) => R !== "title");
      return p`<div class="band-row">
            ${O.includes("title") ? ea("title") : g}
            ${P.length ? p`<div class="band-indicators">${Se(P, (R) => R, ea)}</div>` : g}
          </div>`;
    })}
        <span class="sr-only" role="status">${M}</span>
       </div>` : g}
    `;
  }
  render() {
    if (this.config?.mode === "lighting")
      return Pt(
        "Éclairage de la pièce",
        this.roomLighting.render(this.config),
        this.config.background_opacity,
        this.config.background_blur,
        this.config.text_size
      );
    const e = this.room, t = this.measuredLayout, n = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return Pt("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${H({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : g}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${H({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : g}${e.area ? p`<small>${e.area}</small>` : g}
          </div>` : g}
          ${e?.metrics.map(({ field: a, variants: s, sizing: o }) => (o ?? s).map((r) => p`
            <div class="metric-body" data-probe-metric=${a}>${ke(r, !0)}</div>
            ${this.compact && (a === "show_temperature" || a === "show_humidity") ? p`<div class="metric-body" data-emphasis data-probe-metric=${a}>${ke(r, !0, "", !0)}</div>` : g}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" ?data-readonly=${this.inEditor()} style=${H({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + ee.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${H({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: a, variant: s }) => {
      const o = e.metrics[a], r = o.variants[s], c = this.trendFor(o), l = o.field === "show_temperature" || o.field === "show_humidity";
      return p`
                   <li class="metric" data-metric=${o.field} data-variant=${r.kind} data-opening=${o.opening ?? g}
                      ?data-ambient-unavailable=${l && !o.value}
                      style=${H({ "--measure-color": o.comfort })}
                      data-opening-entity=${o.field.startsWith("opening:") ? o.ids[0] : g}
                      title=${o.description}>
                     <div class="metric-body" aria-hidden="true">
                       ${ke(r, !1, "", l, c ? cs(c) : void 0)}
                     </div>
                    <span class="sr-only">${o.description}</span>
                    ${o.ids.length > 1 ? qn(this.detailTargets(o.ids), o.description, this.moreInfo, this.inEditor()) : o.ids.length === 1 ? p`<button class="metric-info" type="button" aria-label=${o.description}
                        ?disabled=${this.inEditor()} @click=${(u) => {
        u.detail <= 1 && this.moreInfo(o.ids[0]);
      }}></button>` : g}
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${H({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * ee.padding,
      n,
      e?.title,
      (a, s, o, r) => {
        this.panel.activate(a, s, o, this.config, () => this.homeAssistant, this.inEditor(), r);
      },
      this.config?.show_more
    )}
        </div>
      ` : g}
    `, this.config?.background_opacity, this.config?.background_blur, this.config?.text_size);
  }
  static styles = [Li, Pi, fl, Vl, Hl, K`
    ha-card[data-background-blur] .art { filter: blur(var(--noctis-background-blur)); }
    .history { pointer-events:none; position:absolute; inset:0; width:100%; height:100% }
    .history[data-band] { left:auto; bottom:auto; overflow:hidden }
    .history[data-behind] { inset-inline-start:auto; inset-inline-end:var(--history-inset) }
    :host(:dir(ltr)) .history-terminal[data-hide-ltr], :host(:dir(rtl)) .history-terminal[data-hide-rtl] { display:none }
    .history[data-half] { height:50% }
    .history[data-half=bottom] { top:50% }
    .history[data-style=relief]:not([data-signature]) { filter:drop-shadow(0 0 2px currentColor) }
    .history[data-style=relief]:not([data-signature]):has(defs) {
      filter:drop-shadow(0 0 2px color-mix(in srgb,var(--measure-accent) 50%,transparent));
    }
    .history[data-measure=temperature], .metric[data-metric=show_temperature] { --measure-accent:var(--noctis-temperature) }
    .history[data-measure=humidity], .metric[data-metric=show_humidity] { --measure-accent:var(--noctis-humidity) }
    .history { color:var(--measure-accent) }
    .metric:is([data-metric=show_temperature],[data-metric=show_humidity]):not([data-ambient-unavailable]) .metric-body :is(.value,.icon) {
      color:var(--measure-color,var(--measure-accent));
    }
    .measure-unit { font-size:.86em }
    /* A thick theme border may extend under a row; keep its controls visible. */
    .band-row { position:relative; z-index:2 }
    .band:has(> .history) :is(.band-row,button) { text-shadow:0 1px 3px var(--noctis-surface),0 0 5px var(--noctis-surface) }
    .band button.metric:has(.history) { flex-direction:column; align-items:flex-end; justify-content:center; gap:1px }
    .history[data-style=mini] { position:static; width:min(100%,52px); height:13px; flex:none }
    :host {
      --noctis-intrinsic-height: ${se(rs)}px;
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
      gap: ${se(ee.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${se(ee.padding)}px;
    }

    .viewport:has(> .art .scene) {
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
    :host(:is([noctis-immersive],[noctis-compact])) ha-card[data-background-opacity] .viewport {
      background:color-mix(in srgb,var(--noctis-surface) var(--noctis-background-opacity),transparent);
    }
    :host(:is([noctis-immersive],[noctis-compact])) ha-card[data-background-opacity] .viewport::after {
      border-color:color-mix(in srgb,var(--noctis-border) var(--noctis-background-opacity),transparent);
    }
    :host([noctis-compact]) .standard-light[data-style=outline] {
      inset:var(--noctis-frame-width);
    }
    .content h2 {
      font-size:min(var(--title-limit),calc(17px + var(--breathing) * .3),max(15px,9cqw));
      line-height:min(calc(var(--title-limit) + 4px),calc(20px + var(--breathing) * .35));
    }
    ha-card[data-text-size] .content h2 { font-size:min(calc(var(--noctis-text-size) * 1.35),var(--title-limit)) }
    ha-card[data-text-size] .content .area { font-size:min(var(--noctis-text-size),16px) }
    .content { grid-template-columns:minmax(0,1fr) }
    .content h2 { letter-spacing:-.025em }
    .metrics .metric {
      background:var(--noctis-panel,color-mix(in srgb,var(--noctis-focus) 10%,transparent));
      border-radius:12px;
    }
    ha-card[data-background-opacity] .metrics .metric {
      background:color-mix(in srgb,var(--noctis-panel,color-mix(in srgb,var(--noctis-focus) 10%,transparent))
        var(--noctis-background-opacity),transparent);
    }
    ha-card[data-background-opacity] .status {
      background:color-mix(in srgb,var(--noctis-surface) var(--noctis-background-opacity),transparent);
    }
    .metrics .metric-body { justify-content:center; font-variant-numeric:tabular-nums }

    .equipment-slot {
      position: absolute;
      display: grid;
      grid-template: minmax(0, 1fr) / minmax(0, 1fr);
      inset-inline: min(${se(ee.padding)}px, 10cqw);
      inset-block-end: min(${se(ee.padding)}px, 10cqh);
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
      line-height: ${se(ee.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${se(ee.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${se(ee.gap)}px;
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
      block-size: ${se(ee.metricHeight)}px;
      padding-inline: 5px;
      font-size: min(var(--noctis-text-size, 12px), 20px);
      line-height: 16px;
      white-space: nowrap;
    }

    .metric-info {
      position: absolute;
      inset: 0;
      inline-size: 100%;
      block-size: 100%;
      padding: 0;
      border: 0;
      border-radius: inherit;
      background: none;
      color: inherit;
      cursor: pointer;
    }

    .content[data-readonly] :is(.metric-info,.room-detail-picker),
    .content:not([data-readonly]) .metric:has(.metric-info,.room-detail-picker) > .sr-only { display: none; }
    .metric-info:focus-visible { outline: 2px solid currentColor; outline-offset: -2px; }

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
  `, El, Zl, Yl];
}
const ls = { primary: "Lampe principale", secondary: "Ajouter une lumière" };
function td(i, e, t, n, a) {
  const { primary: s, secondary: o } = Jn(e), r = e.lighting_mode?.collective === !0, c = bt(i, e.area), u = (t ? [.../* @__PURE__ */ new Set([...c, ...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])] : c).filter(xe), d = i && customElements.get("ha-selector"), h = (w) => {
    const y = T(i?.states, w)?.attributes.friendly_name;
    return T(i?.entities, w)?.name?.trim() || typeof y == "string" && y.trim() || w;
  }, m = (w) => {
    const y = T(i?.states, w)?.state;
    return [lo(i, w) ? "Groupe" : "", i?.states && y !== "on" && y !== "off" ? "Indisponible" : ""].filter(Boolean).join(" · ");
  }, b = (w) => {
    if (s === w) return;
    const y = w === void 0 ? -1 : o.indexOf(w);
    if (y < 0) {
      a({ primary: w });
      return;
    }
    const S = [...o];
    S.splice(y, 1, ...s ? [s] : []), a({ primary: w, secondary: S });
  }, f = (w) => {
    w !== s && !o.includes(w) && a({ secondary: [...o, w] });
  }, v = (w, y, S) => {
    const z = y + S;
    if (z < 0 || z >= o.length) return;
    const M = [...o];
    [M[y], M[z]] = [M[z], M[y]];
    const C = w.getRootNode(), E = C instanceof ShadowRoot && C.activeElement === w;
    a({ secondary: M }), E && requestAnimationFrame(() => {
      w.isConnected && (!C.activeElement || C.activeElement === w) && w.focus();
    });
  }, A = (w) => {
    const y = w === "primary", S = y ? s : void 0, z = y ? [.../* @__PURE__ */ new Set([...u, ...o])] : u.filter((E) => E !== s && !o.includes(E)), M = S ? [.../* @__PURE__ */ new Set([...z, S])] : z, C = (E) => {
      xe(E) && z.includes(E) ? y ? b(E) : f(E) : y && (E == null || E === "") && b(void 0);
    };
    if (d) {
      const E = ft(i, `lighting_${w}`, ls[w], {
        entity: { filter: [{ domain: "light" }], include_entities: M }
      }, S, C);
      return y ? E : ht([...o].sort().join(","), E);
    }
    return p`<label>${ls[w]}<select data-value=${S ?? ""} @change=${(E) => C(E.currentTarget.value)}>
      <option value="">${y ? "Choisir…" : "Ajouter…"}</option>
      ${M.map((E) => p`<option value=${E}>${h(E)}</option>`)}
    </select></label>`;
  }, k = (w) => {
    const y = w === "primary", S = `lighting-manual-${w}`, z = (M) => {
      const C = M.value.trim(), E = xe(C) ? !y && (s === C || o.includes(C)) ? "Cette lampe est déjà sélectionnée." : "" : "Saisissez un identifiant au format light.nom.";
      M.setCustomValidity(E), M.reportValidity() && (M.value = "", y ? b(C) : f(C));
    };
    return p`<div class="lighting-manual">
      <label for=${S}>${y ? "Identifiant de la lumière principale" : "Identifiant d’une lumière secondaire"}</label>
      <input id=${S} placeholder="light.nom" autocapitalize="off" spellcheck="false"
        @input=${(M) => M.currentTarget.setCustomValidity("")}
        @keydown=${(M) => {
      M.key === "Enter" && (M.preventDefault(), M.stopPropagation(), z(M.currentTarget));
    }}>
      <button type="button" @click=${(M) => {
      const C = M.currentTarget.previousElementSibling;
      C instanceof HTMLInputElement && z(C);
    }}>${y ? "Choisir comme principale" : "Ajouter aux secondaires"}</button>
    </div>`;
  }, _ = s && m(s), x = o.map(h), $ = /* @__PURE__ */ new Map();
  for (const w of x) $.set(w, ($.get(w) ?? 0) + 1);
  return p`<section class="lighting-sources" aria-label="Lampes de la carte">
    ${!e.area && !t ? p`<small>Choisissez une zone pour afficher ses lampes.</small>` : e.area && !t && !u.length ? p`<small>Aucune lumière trouvée dans cette zone.</small>` : g}
    <label class="source-option">
      <input type="checkbox" data-field="lighting_collective" .checked=${r}
        @change=${(w) => a({ collective: w.currentTarget.checked })}>
      Remplacer la lampe principale par un bouton collectif
    </label>
    ${r ? p`<small>Le bouton commande uniquement les lumières secondaires affichées.
      ${s ? `Lampe principale mémorisée : ${h(s)}.` : g}</small>` : p`${A("primary")}
        ${_ ? p`<small data-selected-light=${s}>${h(s)} · ${_}</small>` : g}`}
    <div class="lighting-secondary-editor">
      <strong>Lumières secondaires</strong>
      ${o.length ? p`<ol role="list" aria-label="Lumières secondaires" class="lighting-order">
        ${Se(o, (w) => w, (w, y) => {
    const S = x[y], z = $.get(S) === 1 ? S : `${S} (${w})`, M = `lighting-order-position-${w}`, C = m(w);
    return p`<li data-selected-light=${w}>
            <div class="lighting-order-name">${S}${C ? p`<small>${C}</small>` : g}</div>
            <span class="sr-only" id=${M}>Position ${y + 1} sur ${o.length}</span>
            <div class="lighting-order-actions">
              <button type="button" aria-label=${`Monter ${z}`} title="Monter"
                aria-describedby=${M} aria-disabled=${String(y === 0)}
                @click=${(E) => v(E.currentTarget, y, -1)}>↑</button>
              <button type="button" aria-label=${`Descendre ${z}`} title="Descendre"
                aria-describedby=${M} aria-disabled=${String(y === o.length - 1)}
                @click=${(E) => v(E.currentTarget, y, 1)}>↓</button>
              <button type="button" aria-label=${`Retirer ${z}`} title="Retirer"
                @click=${() => a({ secondary: o.filter((E) => E !== w) })}>×</button>
            </div>
          </li>`;
  })}
      </ol>` : g}
      ${A("secondary")}
    </div>
    <details><summary>Autres zones et identifiants</summary><fieldset>
      <label class="source-option">
        <input type="checkbox" .checked=${t}
          @change=${(w) => n(w.currentTarget.checked)}>
        Afficher les lumières des autres zones
      </label>
      ${r ? g : k("primary")}
      ${k("secondary")}
    </fieldset></details>
  </section>`;
}
const id = K`
  .lighting-sources, .lighting-secondary-editor, .lighting-manual { display:grid; gap:8px; min-inline-size:0 }
  .lighting-sources > details > summary { min-block-size:44px; align-content:center; box-sizing:border-box }
  .lighting-manual button { justify-self:start }
  .lighting-order { display:grid; gap:4px; padding:0; margin:0; list-style:none }
  .lighting-order li {
    display:flex; flex-wrap:wrap; align-items:center; gap:2px 6px; min-inline-size:0;
    padding:3px 4px 3px 8px; border-radius:8px;
    background:color-mix(in srgb,var(--noctis-input-surface) 52%,transparent);
  }
  .lighting-order-name { flex:1 1 7rem; overflow-wrap:anywhere; min-inline-size:0 }
  .lighting-order-name small { display:block }
  .lighting-order-actions { display:flex; flex:none; gap:3px }
  .lighting-order-actions button { min-inline-size:44px; min-block-size:44px; padding:4px; cursor:pointer }
  .lighting-order-actions button[aria-disabled=true] { opacity:.55; cursor:default }
`;
function Ee(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function L(i) {
  return i.currentTarget.value;
}
class nd extends re {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  allLightingZones = !1;
  navigation = new Vt(this);
  setConfig(e) {
    fo(e), this.config = e;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new wi(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && Ne(e) !== "lighting" && e.ambient_enabled !== !1 && e.show_temperature !== !1 && G(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      Tn(
        this.hass,
        pe[0],
        t,
        T(this.hass?.areas, e.area),
        pi(this.hass, e.area),
        n
      );
      const a = e.history;
      this.trend.sync(this.hass, n[0], a?.style && a.style !== "off" && a.temperature !== !1 && a.opacity !== 0 ? a.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Wt(this, e);
  }
  selector(e, t, n, a, s) {
    return this.hass && customElements.get("ha-selector") ? ft(this.hass, Object.keys(t)[0], e, t, n, a) : s();
  }
  changeText(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t ? n[e] = t : delete n[e], this.changeConfig(n);
  }
  changeMetric(e, t, n) {
    if (!this.config) return;
    const a = { ...this.config.metrics }, s = { ...a[e] };
    n === void 0 ? Reflect.deleteProperty(s, t) : s[t] = n, Object.keys(s).length ? a[e] = s : delete a[e];
    const o = { ...this.config, metrics: a };
    Object.keys(a).length || delete o.metrics, this.changeConfig(o);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, a, s, o = !0, r) {
    const c = ($) => typeof r == "string" ? $ === r : r?.has($), l = si(this.hass, t, this.config?.area).filter(($) => !c($.id)), u = l.filter(($) => $.local && $.matching), d = typeof t != "string" && $o(t, pi(this.hass, this.config?.area)), h = typeof t != "string" && Cn(t, T(this.hass?.areas, this.config?.area)), m = t === "light" || t === "climate", b = m ? bt(this.hass, this.config?.area).filter(($) => $.startsWith(`${t}.`)) : t === "opening" ? _o(this.hass, this.config?.area) : [], f = t === "opening" ? b : u.map(($) => $.id), v = m ? Ti(this.hass, this.config?.area, t).filter(($) => !c($)) : h ? [h] : f.length === 1 ? f : [], A = n ?? (o ? v : []), k = this.searches.get(e) ?? "", _ = this.advanced.has(e), x = l.filter(($) => !A.includes($.id) && (_ || $.matching) && $.label.toLowerCase().includes(k.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !h && d ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : g}
      ${n === void 0 && h ? p`<small>Référence définie dans Home Assistant.</small>` : g}
      ${n === void 0 && !h && o && (m ? b.length : f.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : g}
      ${A.length ? A.map(($) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${l.find((w) => w.id === $)?.label ?? $}
          ${this.sourceUnavailable($) ? " · indisponible" : ""}</span>
        <button type="button" aria-label=${`Retirer ${$}`} @click=${() => s(A.filter((w) => w !== $))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${l.length > 10 || k ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${Z(k)} @input=${($) => {
      this.searches.set(e, L($)), this.requestUpdate();
    }}>` : g}
      <select aria-label=${e} data-value="" @change=${($) => {
      const w = L($);
      x.some((y) => y.id === w) && (this.searches.delete(e), s(a ? [...A, w] : [w]));
    }}><option value="">${a ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map(($) => p`<optgroup label=${$ ? "Dans la zone" : "Autres entités"}>
          ${x.filter((w) => w.local === $).slice(0, 100).map((w) => p`<option value=${w.id}>${w.label}</option>`)}
        </optgroup>`)}
      </select>
      ${x.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : g}
      ${o && n !== void 0 ? p`<button type="button" @click=${() => s(void 0)}>Suivre la zone</button>` : g}
      ${l.some(($) => !$.matching) ? this.checkbox("Avancé : inclure les entités atypiques", _, ($) => {
      $ ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : g}
    </div>`;
  }
  sourceUnavailable(e) {
    const t = T(this.hass?.states, e);
    return this.hass?.states && (!t || ["unavailable", "unknown"].includes(t.state));
  }
  category(e, t, n, a, s = t) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${Z(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${s ? a : g}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = e.openings?.items ?? xo(this.hass, e), n = go(e), a = !n.length, s = e.openings?.enabled ?? (!!e.openings || n.some((h) => hi(e, h) && G(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), o = (h) => this.changeConfig({ ...e, openings: { ...e.openings ?? { enabled: s }, items: h } }), r = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), c = si(this.hass, "opening", e.area), l = new Map(t.map((h) => [h.entity, h])), u = (h) => o(h?.map((m) => l.get(m) ?? { entity: m })), d = Se(t, ({ entity: h }) => h, (h, m) => {
      const { entity: b } = h, f = c.find((k) => k.id === b)?.label ?? b, v = (k) => o(t.map((_) => _ === h ? { ...h, ...k } : _)), A = (k) => {
        const _ = [...t], x = m + k;
        x < 0 || x >= _.length || ([_[m], _[x]] = [_[x], _[m]], o(_.map(($) => ({ ...$, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${b}>
        <summary>${f}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(k) => v({ type: L(k) })}>
              ${Ee({ auto: "Automatique", ...Object.fromEntries(Object.entries(nt).map(([k, _]) => [k, _.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([k, _]) => this.selector(
        _,
        { icon: {} },
        h[k],
        (x) => v({ [k]: typeof x == "string" ? x.trim() : void 0 }),
        () => p`<label>${_}<input .value=${Z(h[k] ?? "")} placeholder="mdi:door"
                @change=${(x) => v({ [k]: L(x).trim() })}></label>`
      ))}
          ` : g}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(k) => v({ visibility: L(k) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${f}`} aria-disabled=${String(m === 0)} @click=${() => A(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${f}`} aria-disabled=${String(m === t.length - 1)} @click=${() => A(1)}>↓</button>
          </div>
        </fieldset>
      </details>`;
    });
    return {
      display: p`<fieldset class="room-settings-group">
        <legend>Dans le bandeau</legend>
        ${this.checkbox(
        "Activer : Ouvertures",
        s,
        (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } })
      )}
        ${s ? d : g}
      </fieldset>`,
      sources: p`<fieldset class="room-settings-group" aria-label="Ouvertures">
        ${this.picker("Ajouter une ouverture", "opening", a ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity), !0, u, a, r)}
      </fieldset>`,
      legacy: n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
        const m = e.metrics?.[h.key], b = [...new Set(m?.entities)], v = hi(e, h) && G(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && b.length > 0 && b.every((k) => !l.has(k)), A = () => {
          const k = m?.opening_icon && Ht[m.opening_icon], _ = b.map((z) => ({
            entity: z,
            type: "custom",
            icon: k && k.closed || m?.icon?.trim() || h.inactiveIcon,
            open_icon: k && k.open || m?.icon?.trim() || h.icon,
            visibility: m?.opening_visibility === "open" ? "open" : "always",
            legacy_group: h.key
          })), x = { ...e.metrics };
          delete x[h.key];
          const $ = Sn(e), w = (z) => {
            const M = z.legacy_group, C = !M || e.indicator_order?.includes("openings") && !e.indicator_order.includes(M);
            return $.indexOf(C ? "openings" : M) * 3 + (M === "doors" ? 0 : M === "windows" ? 1 : 2);
          }, y = [...t, ..._].sort((z, M) => w(z) - w(M)), S = {
            ...e,
            [h.field]: void 0,
            metrics: x,
            openings: { ...e.openings, items: y }
          };
          delete S[h.field], this.changeConfig(S);
        };
        return p`${this.renderMetric(e, h)}
              ${v ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${A}>Séparer : ${h.label}</button>` : g}`;
      })}
      </fieldset></details>` : g
    };
  }
  renderMetric(e, t) {
    const { key: n, label: a, field: s } = t, o = e.metrics?.[n], r = hi(e, t) && G(o) && o?.opening_visibility !== "hidden", c = o?.mode ?? "icon";
    return this.category(a, r, (l) => {
      const u = { ...o };
      l && (delete u.visible, u.mode === "hidden" && delete u.mode, u.opening_visibility === "hidden" && delete u.opening_visibility), this.changeConfig({ ...e, [s]: l, ...l && o ? { metrics: { ...e.metrics, [n]: u } } : {} });
    }, p`<fieldset aria-label=${a}>
      ${this.picker(a, t, o?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      ${r ? p`<label>Afficher
        <select data-value=${o?.active_only || o?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", L(l) === "open") : this.changeMetric(n, "opening_visibility", L(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${c !== "value" ? p`<details><summary>Pictogramme</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", L(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Ht).map(([l, u]) => p`<option value=${l}>${u.label}</option>`)}
                 </select>
               </label>` : g}
        ${o?.opening_icon ? g : this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${Z(o?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", L(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : g}` : g}
    </fieldset>`, r || n === "presence");
  }
  precisionSelection(e) {
    return p`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(L(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => p`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return p`
      <label><input type="checkbox" .checked=${Z(t)}
          @change=${(a) => n(a.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [pe[0], pe[1]], n = e.ambient_enabled !== !1, a = e.ambient_device, s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
    for (const [y, S] of Object.entries(this.hass?.entities ?? {})) {
      if (!y.startsWith("sensor.") || !S?.device_id || S.hidden || S.entity_category) continue;
      const z = T(this.hass?.states, y);
      (!z || !z.attributes.device_class && ["unknown", "unavailable"].includes(z.state)) && o.add(S.device_id);
    }
    const r = t.map((y) => si(this.hass, y, e.area).filter((S) => {
      const z = T(this.hass?.entities, S.id);
      if (!S.matching || z?.hidden || z?.entity_category) return !1;
      const M = z?.device_id, C = T(this.hass?.devices, M);
      return M && C && s.set(M, C.name_by_user || C.name || M), !0;
    })), c = r.map((y) => y.filter((S) => !a || T(this.hass?.entities, S.id)?.device_id === a)), l = (y) => {
      const S = { ...e.metrics }, z = { ...e, metrics: S, ambient_device: y || void 0 };
      if (y) for (const [M, C] of t.entries()) {
        const E = r[M].filter((j) => T(this.hass?.entities, j.id)?.device_id === y).map((j) => j.id), I = S[C.key];
        S[C.key] = { ...I, entities: E.length === 1 && !o.has(y) ? E : [] }, z[C.field] = E.length > 0, E.length && !G(I) && (S[C.key] = { ...S[C.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(z);
    }, u = (y) => e[`show_${y}`] !== !1 && G(e.metrics?.[y]), d = e.history ?? {}, h = (y) => this.changeConfig({ ...e, history: { ...d, ...y } }), m = t.filter(({ key: y }) => u(y) && e.metrics?.[y]?.mode !== "console"), b = d.style && d.style !== "off" && m.some(({ key: y }) => d[y] !== !1), f = d.profile ?? "custom", v = Yr(Ps(
      this.hass?.themes?.darkMode,
      Ne(e) === "immersive",
      e.background_opacity
    )), A = pi(this.hass, e.area), k = T(this.hass?.areas, e.area), _ = this.advanced.has("ambient"), x = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, $ = e.background?.cozy && x[e.background.cozy], w = (y, S) => {
      const [z, M] = di(d, y);
      return p`${["min", "max"].map((C, E) => p`<label>${S} · ${E ? "maximum" : "minimum"} (${y === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${Z(String(E ? M : z))}
          @change=${(I) => {
        const j = I.target, W = j.valueAsNumber;
        if (!Number.isFinite(W) || (E ? W <= z : W >= M) || y === "humidity" && (W < 0 || W > 100)) {
          j.value = String(E ? M : z), j.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), j.reportValidity(), j.setCustomValidity("");
          return;
        }
        h({ [`${y}_${C}`]: W });
      }}></label>`)}`;
    };
    return {
      sources: p`<details><summary>Sources de température et d’humidité</summary><fieldset>
        <label>Appareil de mesure<select data-value=${a ?? ""} @change=${(y) => l(L(y))}>
          <option value="">Zone ou sélection manuelle</option>
          ${a && !s.has(a) ? p`<option value=${a}>Appareil indisponible</option>` : g}
          ${Array.from(s, ([y, S]) => p`<option value=${y}>${S}</option>`)}
        </select></label>
        ${t.map((y, S) => {
        const { key: z, label: M } = y, C = e.metrics?.[z], E = C?.entities, I = _ ? si(this.hass, y, e.area) : c[S], j = E?.[0], W = [];
        return E || Tn(this.hass, y, C, k, A, W), a && !I.length && !j ? g : p`${a && I.length === 1 && j === I[0].id ? g : p`<label>${M}<select aria-label=${M} data-value=${j ?? (E || a ? "-" : "")}
            @change=${(U) => {
          const le = L(U);
          this.changeMetric(z, "entities", le === "-" ? [] : le ? [le] : void 0);
        }}>
            ${a ? g : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${j && !I.some((U) => U.id === j) ? p`<option value=${j}>${j} · à vérifier</option>` : g}
            ${I.map((U) => p`<option value=${U.id}>${U.local ? "Zone · " : ""}${U.label}</option>`)}
          </select></label>
          ${W[0] ? p`<small data-auto-source=${z}>Détecté dans la zone ·
            ${I.find((U) => U.id === W[0])?.label ?? W[0]}</small>` : g}
          ${(E ?? W).filter((U) => this.sourceUnavailable(U)).map((U) => p`<small>Source indisponible · ${U}</small>`)}
          ${E && E.length > 1 ? p`<small>Sources configurées : ${E.join(", ")}.</small>` : g}
          ${!j && a && o.has(a) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !j && (a ? I.length > 1 : !E && I.filter((U) => U.local).length > 1 && !Cn(t[S], T(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : g}`}`;
      })}
        ${this.checkbox("Inclure les capteurs atypiques", _, (y) => {
        y ? this.advanced.add("ambient") : this.advanced.delete("ambient"), this.requestUpdate();
      })}
      </fieldset></details>`,
      display: p`<fieldset class="room-settings-group">
        <legend>Température et humidité</legend>
        ${this.checkbox(
        "Activer : Ambiance intérieure",
        n,
        (y) => this.changeConfig({ ...e, ambient_enabled: y })
      )}
        ${n ? t.map(({ key: y, field: S }, z) => this.checkbox(
        `Afficher ${z ? "l’humidité" : "la température"}`,
        u(y),
        (M) => {
          const C = { ...e.metrics?.[y] };
          M && (delete C.visible, C.mode === "hidden" && delete C.mode), this.changeConfig({ ...e, [S]: M, ...e.metrics?.[y] ? { metrics: { ...e.metrics, [y]: C } } : {} });
        }
      )) : g}
        ${n && m.some((y) => y.key === "temperature") ? p`
          ${this.checkbox(
        "Afficher la tendance thermique",
        (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
        (y) => this.changeMetric("temperature", "show_trend", y)
      )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : g}` : g}
      </fieldset>`,
      curves: n && m.length ? p`<details><summary>Courbes et confort</summary><fieldset>
        <label>Historique graphique<select data-value=${d.style === "wave" ? "fine" : d.style ?? "off"}
          @change=${(y) => h({ style: L(y) })}>${Ee(qs)}</select></label>
          ${d.style && d.style !== "off" ? m.map(({ key: y, label: S }) => this.checkbox(`Historique · ${S}`, d[y] !== !1, (z) => h({ [y]: z }))) : g}
          ${b ? p`
          ${d.coloring !== "comfort" ? m.filter(({ key: y }) => d[y] !== !1).map(({ key: y, label: S }) => p`<label>Couleur · ${S}
              <input type="color" aria-label=${`Couleur · ${S}`} .value=${d[`${y}_color`] ?? v[y]}
                @input=${(z) => h({ [`${y}_color`]: L(z) })}>
            </label>`) : g}
          ${js(d.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${d.width ?? "card"}
              @change=${(y) => h({ width: L(y) })}>${Ee(Ns)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${d.layout ?? "overlay"}
              @change=${(y) => h({ layout: L(y) })}>${Ee(Is)}</select></label>
            ${this.checkbox("Différencier les courbes", !!d.differentiate, (y) => h({ differentiate: y }))}
          ` : g}
          <label>Coloration<select data-value=${d.coloring ?? "fixed"}
            @change=${(y) => h({ coloring: L(y) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>
          <label>Opacité des courbes · ${d.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(d.opacity ?? 42)}
            @input=${(y) => h({ opacity: Number(L(y)) })}></label>
          <label>Période<select data-value=${d.period ?? 6} @change=${(y) => h({ period: Number(L(y)) })}>
            ${[3, 6, 12, 24].map((y) => p`<option value=${y}>${y} h</option>`)}</select></label>
          ` : g}
          ${this.checkbox("Colorer également les valeurs actuelles", !!d.color_values, (y) => h({ color_values: y }))}
          ${d.color_values || b && d.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${f} @change=${(y) => h({ profile: L(y) })}>
              ${Object.entries(yi).map(([y, [S]]) => p`<option value=${y}>${S}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${di(d, "temperature").join(" à ")} °C · ${di(d, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!d.profile && $ ? p`<small>Suggestion d’après l’illustration : ${yi[$][0]}.</small>` : g}
            ${f === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: y }) => d.color_values || d[y] !== !1).map(({ key: y, label: S }) => w(y, S))}
            </fieldset></details>` : g}` : g}
      </fieldset></details>` : g
    };
  }
  equipment(e, t) {
    const n = t === "lighting", a = e[t], s = !!a && a.enabled !== !1, o = a?.information ?? s, r = e.lighting ?? {}, c = e.climate ?? {}, l = lt(c), u = (z) => {
      const M = { enabled: s, information: o, ...a, ...z };
      !n && !a && (M.auto_entity = !0);
      for (const C of Object.keys(M)) M[C] === void 0 && delete M[C];
      this.changeConfig({ ...e, [t]: M });
    }, d = Ti(this.hass, e.area, "climate"), h = c.entity ?? (c.auto_entity && d.length === 1 ? d[0] : void 0), m = T(this.hass?.states, h), { modes: b, single: f, range: v, on: A, off: k } = To(m), _ = f || v, x = {
      band_icon: o && l.band_icon,
      band_name: o && l.band_name,
      band_targets: o && l.band_targets
    }, $ = (z) => {
      const M = { ...x, ...z };
      u({ ...M, information: !0 });
    }, w = Qn(this.hass, e.area, r).map(({ id: z }) => Co(T(this.hass?.states, z))), y = n ? p`
      ${this.picker(
      "Éclairage global",
      "light",
      r.global_entity ? [r.global_entity] : [],
      !1,
      (z) => u({ global_entity: z?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      r.entities,
      !0,
      (z) => u({ entities: z }),
      !0,
      r.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      c.entity ? [c.entity] : c.auto_entity ? void 0 : [],
      !1,
      (z) => u({ entity: z?.[0], auto_entity: z === void 0 })
    );
    return p`<details><summary>${n ? "Éclairage" : "Chauffage et climatisation"}</summary>
      <fieldset class="room-settings-group"><legend>Appareils</legend>${y}</fieldset>
      <fieldset class="room-settings-group"><legend>Dans le bandeau</legend>
        ${n ? p`<label>Affichage<select data-value=${o ? r.display ?? "both" : "hidden"}
          @change=${(z) => u({
      information: L(z) !== "hidden",
      display: L(z) === "hidden" ? r.display : L(z)
    })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox(
      "Afficher le chauffage / la climatisation",
      o,
      (z) => u({ information: z, ...z && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} })
    )}
          ${o ? p`
          ${this.checkbox("Afficher l’icône du mode", x.band_icon, (z) => $({ band_icon: z }))}
          ${this.checkbox("Afficher le nom du mode", x.band_name, (z) => $({ band_name: z }))}
          ${_ || x.band_targets || !m ? this.checkbox(
      "Afficher les consignes",
      x.band_targets,
      (z) => $({ band_targets: z })
    ) : g}
          ${x.band_icon || x.band_name || x.band_targets ? this.checkbox(
      "Masquer lorsque l’équipement est arrêté",
      !!c.hide_icon_when_off,
      (z) => $({ hide_icon_when_off: z })
    ) : g}` : g}`}
        ${o ? p`
          <fieldset>
            ${Object.entries(n ? ge : ze).map(([z, { label: M }]) => {
      const C = a?.readings ?? {}, E = T(C, z);
      if (!E && n && z !== "power" && !w.some((j) => j?.[`show_${z}`]) || !E && !n && (z === "target_temperature" && !_ || !h || z === "current_temperature" && m?.attributes.current_temperature === void 0) || !n && (c.display || l.explicit) && z !== "current_temperature") return g;
      const I = (j) => u({ readings: { ...C, [z]: { ...E, ...j } } });
      return p`${this.checkbox(M, G(E), (j) => I({ visible: j, mode: E?.mode === "hidden" ? void 0 : E?.mode }))}
                ${G(E) ? p`<label>Icône · ${M}
                  <input .value=${Z(E?.icon ?? "")} placeholder="Par défaut"
                    @change=${(j) => I({ icon: L(j).trim() })}></label>` : g}`;
    })}
          </fieldset>
        ` : g}
      </fieldset>
      <fieldset class="room-settings-group">
        ${this.checkbox("Commandes", s, (z) => u({ enabled: z }))}
        ${s ? n ? p`
          ${Object.entries(ro).map(([z, M]) => {
      const C = z;
      return C !== "show_color_temperature" && (C === "show_power" || r[C] !== void 0 || w.some((E) => E?.[C])) ? this.checkbox(
        M,
        r[C] !== !1,
        (E) => u({ [C]: E })
      ) : g;
    })}
          ${r.show_power !== !1 && (r.global_entity || o && w.length === 1) ? p`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(z) => u({ tap_details: L(z) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir la fiche Home Assistant</option>
            </select></label>
            ${r.tap_details ? g : this.checkbox(
      "Ouvrir la fiche Home Assistant par appui long",
      !r.disable_hold,
      (z) => u({ disable_hold: !z })
    )}` : g}
        ` : h ? p`
          ${Object.entries(co).map(([z, M]) => {
      const C = z;
      return C === "show_setpoint" && (f || c.show_setpoint !== void 0) || C === "show_turn_on" && (A || c.show_turn_on !== void 0) || C === "show_turn_off" && (k || b?.includes("off") || c.show_turn_off !== void 0) ? this.checkbox(M, c[C] !== !1, (E) => u({ [C]: E })) : g;
    })}
          ${b?.some((z) => Object.hasOwn(We, z)) || Object.keys(c.modes ?? {}).length ? p`<strong>Modes proposés</strong>` : g}
          ${Object.entries(We).filter(([z]) => b?.includes(z) || c.modes?.[z] !== void 0).map(([z, M]) => this.checkbox(
      M,
      c.modes?.[z] !== !1,
      (C) => u({ modes: { ...c.modes, [z]: C } })
    ))}
        ` : g : g}
      </fieldset>
    </details>`;
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], a = Math.min(this.zoneIndex, n.length - 1), s = n[a], o = e.scene ? _n(e.scene) : e.url, r = (l) => t({
      ...e,
      zones: n.map((u, d) => d === a ? { ...u, ...l } : u)
    }), c = (l, u, d) => this.picker(l, "zone", u ? [u] : [], !1, (h) => {
      h?.[0] && d(h[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? ht(n.length, c("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : g}
        ${s ? p`
          <label>Zone active<select data-value=${a} @change=${(l) => {
      this.zoneIndex = Number(L(l)), this.requestUpdate();
    }}>${n.map((l, u) => p`<option value=${u}>${u + 1} · ${l.entity}</option>`)}</select></label>
          ${c("Entité de la zone", s.entity, (l) => r({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const u = l.currentTarget.getBoundingClientRect(), d = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      r({ x: d((l.clientX - u.left) / u.width), y: d((l.clientY - u.top) / u.height) });
    }}>
              <img alt="" src=${o ?? ""} referrerpolicy="no-referrer">
              ${n.map((l, u) => p`<b ?data-current=${u === a}
                style=${`left:${l.x}%;top:${l.y}%`}>${u + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, u]) => p`<label>${u} · ${s[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(s[l] ?? 100)}
                @input=${(d) => r({ [l]: d.target.valueAsNumber })}>
            </label>`)}
          ${s.layer ? g : p`
            ${s.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!s.dynamic,
      (l) => r({ dynamic: l })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${s.color ?? "#ffad56"}
              @change=${(l) => r({ color: L(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${Z(s[l] ?? "")}
              @change=${(u) => {
      const d = u.target;
      d.setCustomValidity(!d.value || Si(d.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), d.reportValidity() && r({ mask: void 0, layer: void 0, [l]: d.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, u) => u !== a) })}>
            Supprimer cette zone</button>` : g}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = Ne(e) === "lighting", a = (r, c = !1) => {
      const l = { ...e };
      c && !n && (l.mode = r ? "immersive" : "standard");
      const u = { ...t };
      delete u.url, delete u.scene, delete u.cozy, c && t.cozy !== r?.cozy && delete u.sources, r || Object.keys(u).length ? l.background = { ...u, ...r } : delete l.background, this.changeConfig(l);
    }, s = this.renderRoot.querySelector(".decor-gallery")?.open, o = t.cozy ?? (n || t.scene || t.url ? void 0 : "salon");
    return {
      basic: p`<details class="decor-gallery" @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !o)}
            @click=${() => a(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(it).map((r) => p`
            <button type="button" aria-pressed=${String(o === r)}
              @click=${() => a({ cozy: r }, !0)}>
              <img alt="" loading="lazy" src=${Ai(r)}>Cozy · ${r === "salon-rustique" ? "Salon rustique" : Ot[r][0]}
            </button>`) : g}
        </div>
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(Ot).map((r) => p`
              <button type="button" aria-pressed=${String(t.scene === r)}
                @click=${() => a({ scene: r }, !0)}>
                <img alt="" loading="lazy" src=${_n(r)}
                  @error=${(c) => {
        c.target.hidden = !0;
      }}>${Ot[r][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${Z(t.url ?? "")}
            @input=${(r) => {
        const c = r.target;
        c.setCustomValidity(!c.value || ao(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
      }}
            @change=${(r) => {
        const c = r.target;
        c.reportValidity() && a(c.value ? { url: c.value } : void 0, !0);
      }}>
        </label>
      </fieldset>
    </details>`,
      sources: o ? p`<details><summary>Sources lumineuses du décor</summary><fieldset>
        <small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${it[o].map((r, c) => {
        if (wn(o, c) === "binary_sensor") return g;
        const l = t.sources?.[c] || void 0, u = wn(o, c);
        return ht(`${o}-${c}`, this.picker(r, u, l ? [l] : [], !1, (d) => {
          const h = it[o].map((m, b) => t.sources?.[b] ?? "");
          h[c] = d?.[0] ?? "", a({ ...t, cozy: o, sources: h });
        }, !1));
      })}
      </fieldset></details>` : g,
      framing: !n || o || t.scene || t.url ? p`<details><summary>Cadrage du décor</summary><fieldset>
        ${[
        ["x", "Position horizontale", 50],
        ["y", "Position verticale", 50],
        ["zoom", "Zoom", 100],
        ["shade", "Voile de contraste", o === "salon-rustique" ? 0 : 8],
        ["opacity", "Opacité de l’image", 100]
      ].map(([r, c, l]) => p`
          <label>${c} · ${t[r] ?? l} %
            <input type="range" min=${r === "zoom" ? 100 : 0} max=${r === "zoom" ? 300 : 100}
              .value=${String(t[r] ?? l)}
              @input=${(u) => a({ ...t, [r]: u.target.valueAsNumber })}>
          </label>`)}
      </fieldset></details>` : g,
      zones: t.scene || t.url ? p`<details><summary>Éclairage de l’image</summary><fieldset>
          ${this.checkbox(
        "Activer les zones sur cette image",
        t.interactive !== !1,
        (r) => a({ ...t, interactive: r })
      )}
          ${t.interactive === !1 ? g : this.zoneEditor(t, a)}
      </fieldset></details>` : g
    };
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && st(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !rt(this.hass?.areas, e.area)), n = [...new Set(Sn(e, t).map((s) => An(s) ? "openings" : s))], a = (s, o) => {
      if (o < 0 || o >= n.length || n[o] === s) return;
      const r = n.filter((c) => c !== s);
      r.splice(o, 0, s), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${Se(n, (s) => s, (s, o) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), An(this.draggedGroup) || a(this.draggedGroup, o), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${at[s]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = s, r.dataTransfer?.setData("text/plain", at[s]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${at[s]}`} aria-disabled=${String(o === 0)}
                @click=${() => a(s, o - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${at[s]}`} aria-disabled=${String(o === n.length - 1)}
                @click=${() => a(s, o + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  renderTitle(e) {
    const t = Ne(e) === "lighting" ? 18 : 24;
    return p`
      ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([n, a]) => this.checkbox(
      a,
      e[n] !== !1,
      (s) => this.changeConfig({ ...e, [n]: s })
    ))}
      ${e.show_name !== !1 ? p`
        <label for="name">Nom</label>
        <input id="name" .value=${Z(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
          @input=${(n) => this.changeText("name", L(n))}>
        <label>Taille maximale du titre (px)
          <input type="number" min="14" max="36" .value=${Z(String(e.title_size ?? t))}
            @change=${(n) => {
      const a = n.target;
      a.value && a.reportValidity() && this.changeConfig({ ...e, title_size: a.valueAsNumber });
    }}>
        </label>
      ` : g}
    `;
  }
  renderBackgroundSettings(e) {
    return Bt(e, (t, n) => {
      const a = { ...e };
      n === void 0 ? delete a[t] : a[t] = n, this.changeConfig(a);
    });
  }
  renderIllumination(e, t = !1) {
    const n = e.illumination ?? (t ? "horizontal" : "none"), a = t ? { ...zn, horizontal: "Dégradé" } : zn;
    return p`
      <label>Style d’illumination
        <select aria-label="Style d’illumination" data-value=${n} @change=${(s) => this.changeConfig({
      ...e,
      illumination: L(s)
    })}>${Ee(a)}</select>
      </label>
      ${n !== "none" ? p`<label>Intensité de l’effet lumineux
        <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
          .value=${Z(String(e.illumination_intensity ?? 70))}
          @input=${(s) => this.changeConfig({
      ...e,
      illumination_intensity: s.currentTarget.valueAsNumber
    })}>
        <output>${e.illumination_intensity ?? 70} %</output>
      </label>` : g}
    `;
  }
  renderLighting(e, t) {
    const n = e.lighting_mode, a = this.gallery(e), s = (o) => {
      const r = this.config;
      if (!r) return;
      const c = { ...r.lighting_mode, ...o };
      c.primary === void 0 && delete c.primary, this.changeConfig({ ...r, lighting_mode: c });
    };
    return this.navigation.render({
      essentials: p`
        ${t}
        <label class="control">Disposition des lampes
          <select data-value=${n?.layout === "vertical" ? "vertical" : n?.arrangement ?? "line"}
            @change=${(o) => {
        const r = L(o);
        s(r === "vertical" ? { layout: "vertical" } : { layout: "horizontal", arrangement: r === "stack" ? "stack" : "line" });
      }}>
            <option value="line">En ligne</option><option value="stack">En pile</option><option value="vertical">Verticale</option>
          </select>
        </label>
        ${td(
        this.hass,
        e,
        this.allLightingZones,
        (o) => {
          this.allLightingZones = o, this.requestUpdate();
        },
        s
      )}
        <small>Toucher ou Entrée pour basculer une lampe. Appui long ou Maj + F10 pour ouvrir sa fiche.</small>
      `,
      appearance: { summary: "Fond, effets lumineux et titre", fields: p`
        ${this.renderBackgroundSettings(e)}
        ${a.basic}
        ${a.framing}
        <fieldset aria-label="Illumination">
          ${this.renderIllumination(e, !0)}
          ${e.illumination !== "none" ? this.checkbox(
        "Halo de fond global",
        n?.global_glow === !0,
        (o) => s({ global_glow: o })
      ) : g}
        </fieldset>
        <details><summary>Titre</summary><fieldset>${this.renderTitle(e)}</fieldset></details>
      ` }
    });
  }
  changeMode(e, t) {
    const n = { ...e, mode: t };
    t === "lighting" && !e.mode && Ne(e) === "standard" && (n.lighting_mode = { ...e.lighting_mode, legacy_standard: !0 });
    const a = n.background;
    t === "standard" && n.lighting_mode?.legacy_standard && !a?.cozy && !a?.scene && !a?.url && delete n.mode, this.changeConfig(n);
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((x) => {
      const $ = rt(t, x);
      return $ ? [{ id: x, name: $ }] : [];
    }).sort((x, $) => x.name.localeCompare($.name)), a = e.area && !rt(t, e.area), s = Ne(e), o = p`
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (x) => this.changeText("area", typeof x == "string" ? x : ""),
      () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(x) => this.changeText("area", L(x))}>
              <option value="">Aucune zone</option>
              ${a ? p`<option value=${e.area}>Zone indisponible</option>` : g}
              ${n.map(({ id: x, name: $ }) => p`<option value=${x}>${$}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : g}
          `
    )}
          <label>Mode de la carte
            <select data-value=${s} @change=${(x) => this.changeMode(e, L(x))}>
              <option value="standard">Standard</option><option value="immersive">Immersif</option><option value="lighting">Éclairage</option>
            </select>
          </label>
    `;
    if (s === "lighting") return this.renderLighting(e, o);
    const { manual: r, ...c } = ho, l = e.background, u = s === "immersive", d = u ? this.gallery(e) : void 0, h = this.ambient(e), m = this.renderOpenings(e), b = this.equipment(e, "lighting"), f = this.equipment(e, "climate"), v = l?.sources?.[4], A = (x) => {
      const $ = it["salon-rustique"].map((w, y) => y === 4 ? x : l?.sources?.[y] ?? "");
      this.changeConfig({ ...e, background: { ...l, sources: $ } });
    }, k = pe[2], _ = [pe[0], pe[1]].filter(({ field: x, key: $ }) => e[x] !== !1 && G(e.metrics?.[$]));
    return this.navigation.render({
      essentials: o,
      sources: { title: "Mesures et présence", summary: "Capteurs, valeurs et courbes", fields: p`
        ${h.display}
        ${h.sources}
        ${e.ambient_enabled !== !1 && _.length ? p`<details><summary>Valeurs et pictogrammes</summary><fieldset>
          ${_.map(({ key: x, label: $ }) => {
        const w = e.metrics?.[x], y = w?.mode === "icon" || !w?.mode && x === "humidity";
        return p`<strong>${$}</strong>
              ${x === "temperature" ? this.precisionSelection(w?.precision) : g}
              ${this.checkbox(`Icône · ${$}`, y, (S) => this.changeMetric(x, "mode", S ? "icon" : "value"))}
              ${y ? this.selector(
          `Icône personnalisée · ${$}`,
          { icon: {} },
          w?.icon,
          (S) => this.changeMetric(x, "icon", typeof S == "string" ? S : void 0),
          () => p`<label>Icône personnalisée · ${$}<input .value=${Z(w?.icon ?? "")}
                  @change=${(S) => this.changeMetric(x, "icon", L(S))}></label>`
        ) : g}`;
      })}
        </fieldset></details>` : g}
        ${h.curves}
        ${this.renderMetric(e, k)}
      ` },
      openings: p`${m.sources}${m.display}${m.legacy}`,
      equipment: p`${b}${f}`,
      display: { title: "Titre et bandeau", summary: "Nom, disposition et ordre des indicateurs", fields: p`
        <fieldset class="room-settings-group"><legend>Titre</legend>${this.renderTitle(e)}</fieldset>
        <fieldset class="room-settings-group"><legend>Bandeau</legend>
          ${s === "standard" && !e.band && (!e.mode || e.lighting_mode?.legacy_standard) ? p`
            <label for="presentation">Présentation</label>
            <select id="presentation" data-value=${e.presentation ?? Mn}
              @change=${(x) => this.changeConfig({
        ...e,
        presentation: L(x)
      })}>
              ${Ee(c)}
              ${e.presentation === "manual" ? p`<option value="manual">${r}</option>` : g}
            </select>` : g}
          <label>Disposition du bandeau
            <select data-value=${e.band ?? "bottom"} @change=${(x) => this.changeConfig({
        ...e,
        band: L(x)
      })}>${Ee(po)}</select>
          </label>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (x) => this.changeConfig({ ...e, show_more: x }))}
        </fieldset>
        <details><summary>Ordre des indicateurs</summary>${this.renderIndicatorOrder(e)}</details>
        <details><summary>Icône de la pièce</summary><fieldset>
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${st(e)} @change=${(x) => this.changeConfig({
        ...e,
        room_icon: L(x)
      })}>${Ee(mo)}</select>
        </label>
        ${st(e) === "custom" ? this.selector(
        "Icône personnalisée de la pièce",
        { icon: {} },
        e.area_icon,
        (x) => this.changeText("area_icon", typeof x == "string" ? x.trim() : ""),
        () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${Z(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(x) => this.changeText("area_icon", L(x).trim())}>
          </label>`
      ) : g}
        ${st(e) !== "none" ? this.checkbox(
        "Colorer l’icône selon l’éclairage",
        e.color_icon ?? e.lighting?.show_indicator ?? !0,
        (x) => this.changeConfig({ ...e, color_icon: x })
      ) : g}
        </fieldset></details>
      ` },
      appearance: { summary: u ? "Fond, décor et éclairage du décor" : "Fond et illumination", fields: p`
        <fieldset class="room-settings-group"><legend>Fond de la carte</legend>${this.renderBackgroundSettings(e)}</fieldset>
        ${d?.basic}
        ${d?.framing}
        ${d?.sources}
        ${d?.zones}
        ${u && l?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!v || this.advanced.has("fire"), (x) => {
        x ? this.advanced.add("fire") : (this.advanced.delete("fire"), A("")), this.requestUpdate();
      }, p`<fieldset>${this.picker(
        "Foyer (capteur passif)",
        "binary_sensor",
        v ? [v] : [],
        !1,
        (x) => A(x?.[0] ?? ""),
        !1
      )}</fieldset>`) : g}
        ${u ? g : p`<fieldset class="room-settings-group"><legend>Illumination du fond</legend>
          ${this.renderIllumination(e)}
        </fieldset>`}
      ` }
    }, ["display", "sources", "openings", "equipment", "appearance"]);
  }
  static styles = [Li, Gt, id, K`
    .room-settings-group { border-block-start:1px solid var(--noctis-border) }
    .room-settings-group > legend { padding-inline:4px; font-weight:600 }
    .order-name { line-height:44px; padding-right:120px; overflow-wrap:anywhere }
    input[type=color] { padding:2px; height:36px }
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
const Ut = "noctis-light-card", Dn = "noctis-light-card-editor";
function Po(i) {
  return i === "horizontal" || i === "vertical" ? i : "auto";
}
function jo(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.min(100, Math.max(0, i)) : 70;
}
class ad extends re {
  static properties = { hass: { attribute: !1 }, preview: { attribute: !1 }, editMode: { attribute: !1 } };
  config = {};
  lighting = new Io(
    this,
    () => this.hass,
    () => No(this),
    (e) => De(this, e)
  );
  static getConfigElement() {
    return document.createElement(Dn);
  }
  static getStubConfig() {
    return { type: `custom:${Ut}` };
  }
  setConfig(e) {
    if (!q(e) || e.entity !== void 0 && !xe(e.entity))
      throw new Error("Choisissez une entité de type light.");
    this.lighting.cancel(), this.config = e, this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 4, rows: 1, min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return 1;
  }
  render() {
    const e = this.config, t = jo(e.illumination_intensity) / 100;
    return Pt("Noctis Lumière", p`
      <div class="tile" data-orientation=${Po(e.orientation)}
        style=${H({ "--lighting-intensity": String(t) })}>
        ${xe(e.entity) ? this.lighting.renderSingle(e.entity) : p`<div class="lighting-placeholder" title="Choisir une lumière">
              <ha-icon .icon=${"mdi:lightbulb-outline"}></ha-icon><span class="lighting-name">Choisir une lumière</span>
            </div>`}
      </div>`, e.background_opacity, e.background_blur, e.text_size);
  }
  static styles = [Li, Pi, Do, K`
    :host { --noctis-intrinsic-height:var(--row-height,var(--ha-section-grid-row-height,56px)) }
    .viewport { container-type:size; border-width:1px }
    .tile {
      --lighting-angle:90deg;
      --tile-icon:min(28px,85cqw,65cqh);
      block-size:100%;
    }
    .tile .lighting-lamp, .tile .lighting-placeholder {
      inline-size:100%; block-size:100%; min-block-size:0; border:0;
      background:transparent; border-radius:var(--noctis-radius);
      grid-template-columns:auto minmax(0,1fr); align-items:center;
      justify-items:start; column-gap:min(6cqw,10px); row-gap:1px; padding:2px min(6cqw,12px);
      text-align:start;
    }
    .tile .lighting-icon { grid-row:1 / span 2 }
    .tile .lighting-icon ha-icon, .lighting-placeholder ha-icon {
      --mdc-icon-size:var(--tile-icon); --ha-icon-display-size:var(--tile-icon);
    }
    .lighting-name, .lighting-state {
      max-inline-size:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    }
    .lighting-name { font-size:min(var(--noctis-text-size,14px),var(--tile-limit,38cqh)) }
    .lighting-state { font-size:min(calc(var(--noctis-text-size,14px) * .85),calc(var(--tile-limit,38cqh) * .85)) }
    .lighting-lamp[data-unavailable] .lighting-icon { color:var(--disabled-text-color,var(--noctis-muted)) }
    .tile[data-orientation=vertical] { --lighting-angle:180deg; --tile-limit:calc((100cqh - 42px) / 2.2) }
    .tile[data-orientation=vertical] :is(.lighting-lamp,.lighting-placeholder) {
      grid-template-columns:minmax(0,1fr); justify-items:center; text-align:center;
      padding:2px; row-gap:3px;
    }
    @container (min-height:78px) and (max-aspect-ratio: 6 / 5) {
      .tile[data-orientation=auto] { --lighting-angle:180deg; --tile-limit:calc((100cqh - 42px) / 2.2) }
      .tile[data-orientation=auto] :is(.lighting-lamp,.lighting-placeholder) {
        grid-template-columns:minmax(0,1fr); justify-items:center; text-align:center;
        padding:2px; row-gap:3px;
      }
    }
    @container (max-width:92px) {
      .tile { --tile-icon:min(23px,85cqw) }
      .tile .lighting-icon { grid-row:auto }
      .tile :is(.lighting-lamp,.lighting-placeholder) { column-gap:3px; padding-inline:2px }
      .lighting-name { font-size:min(var(--noctis-text-size,14px),max(10px,16cqw)) }
      .lighting-state { font-size:min(calc(var(--noctis-text-size,14px) * .85),max(9px,14cqw)) }
      .tile[data-orientation=horizontal] .lighting-state { display:none }
    }
    @container (max-width:42px) or ((max-width:63px) and (max-height:77px)) {
      .tile :is(.lighting-lamp,.lighting-placeholder) {
        grid-template-columns:minmax(0,1fr); justify-items:center; padding:0;
      }
      .lighting-name, .lighting-state { display:none }
    }
    @container (max-height:77px) {
      .tile[data-orientation=vertical] .lighting-state { display:none }
      .tile[data-orientation=vertical] .lighting-name { font-size:min(var(--noctis-text-size,14px),27cqh) }
    }
    @container (max-height:77px) and (max-width:92px) {
      .lighting-state { display:none }
    }
    @container (max-width:63px) {
      .tile[data-orientation=horizontal] :is(.lighting-lamp,.lighting-placeholder) {
        grid-template-columns:minmax(0,1fr); justify-items:center; padding:0;
      }
      .tile[data-orientation=horizontal] .lighting-name { display:none }
    }
  `];
}
class sd extends re {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [Gt, K`
    label { display:grid; gap:4px }
    select, input { font:inherit; color:inherit; background:var(--card-background-color); padding:6px }
  `];
  navigation = new Vt(this);
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Wt(this, n);
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = (s) => {
      (!s || xe(s)) && this.updateConfig("entity", s || void 0);
    }, n = Po(e.orientation), a = jo(e.illumination_intensity);
    return this.navigation.render({
      essentials: p`
        ${this.hass && customElements.get("ha-selector") ? ft(
        this.hass,
        "entity",
        "Lumière",
        { entity: { filter: [{ domain: "light" }] } },
        e.entity,
        t
      ) : p`<label>Lumière<input data-field="entity" placeholder="light.nom" pattern="light[.][a-z0-9_]+"
              .value=${Z(String(e.entity ?? ""))} @change=${(s) => {
        const o = s.currentTarget;
        o.reportValidity() && t(o.value);
      }}></label>`}
        <label>Orientation
          <select data-field="orientation" @change=${(s) => this.updateConfig("orientation", s.currentTarget.value)}>
            <option value="auto" ?selected=${n === "auto"}>Auto</option>
            <option value="horizontal" ?selected=${n === "horizontal"}>Horizontal</option>
            <option value="vertical" ?selected=${n === "vertical"}>Vertical</option>
          </select>
        </label>
        <small>Toucher ou Entrée pour basculer la lumière. Appui long ou Maj + F10 pour ouvrir sa fiche.</small>`,
      appearance: { summary: "Fond, texte et illumination", fields: p`
        ${Bt(e, (s, o) => this.updateConfig(s, o))}
        <label>Intensité de l’effet lumineux
          <input type="range" min="0" max="100" step="1" aria-label="Intensité de l’effet lumineux"
            .value=${Z(String(a))} aria-valuetext=${`${a} %`}
            @input=${(s) => this.updateConfig(
        "illumination_intensity",
        s.currentTarget.valueAsNumber
      )}>
          <output>${a} %</output>
        </label>` }
    });
  }
}
customElements.get(kn) || customElements.define(kn, nd);
customElements.get(Ft) || customElements.define(Ft, ed);
customElements.get(mn) || customElements.define(mn, rl);
customElements.get(mt) || customElements.define(mt, sl);
customElements.get(cn) || customElements.define(cn, _c);
customElements.get(pt) || customElements.define(pt, wc);
const _e = window.customCards ??= [];
_e.some(({ type: i }) => i === Ft) || _e.push({
  type: Ft,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
_e.some(({ type: i }) => i === mt) || _e.push({
  type: mt,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
_e.some(({ type: i }) => i === pt) || _e.push({
  type: pt,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
customElements.get(an) || customElements.define(an, Fr);
const ds = { today: Ir, rain: Dr, week: Pr };
for (const i of Object.keys(ds)) {
  const { tag: e, name: t, description: n } = we[i];
  customElements.get(e) || customElements.define(e, ds[i]), _e.some(({ type: a }) => a === e) || _e.push({ type: e, name: t, description: n, preview: !0 });
}
customElements.get(Dn) || customElements.define(Dn, sd);
customElements.get(Ut) || customElements.define(Ut, ad);
_e.some(({ type: i }) => i === Ut) || _e.push({
  type: Ut,
  name: "Noctis Lumière",
  preview: !0,
  description: "Commande d’une lumière avec accès à sa fiche par appui long."
});
