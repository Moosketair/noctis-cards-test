const Qt = {
  current: { label: "Conditions actuelles", rows: 2 },
  hourly: { label: "Prévisions horaires", rows: 2 },
  vigilance: { label: "Vigilance", rows: 1 },
  rain: { label: "Pluie dans l’heure", rows: 1 },
  week: { label: "Prévisions de la semaine", rows: 2 }
}, br = Object.keys(Qt), Es = ["current", "hourly", "vigilance"];
function hn(i) {
  const e = Array.isArray(i) ? i.filter((t) => typeof t == "string" && Object.hasOwn(Qt, t)) : [];
  return e.length ? [...new Set(e)] : Es;
}
function Vn(i) {
  return i.reduce((e, t) => e + Qt[t].rows, 0);
}
const Te = {
  today: {
    tag: "noctis-weather-today-card",
    name: "Noctis Météo du jour",
    title: "Météo du jour",
    rows: Vn(Es),
    columns: 12,
    description: "Conditions, horaires, vigilance, pluie et semaine à composer."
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
}, un = "noctis-weather-card-editor", wa = { field: "weather_entity", label: "Entité météo", domain: "weather", role: "weather" }, ut = {
  today: [
    wa,
    { field: "outdoor_temperature_entity", label: "Capteur extérieur", domain: "sensor", device_class: "temperature", role: "outdoor" },
    { field: "sun_entity", label: "Source solaire", domain: "sun", role: "sun" },
    { field: "vigilance_entity", label: "Vigilance météo", domain: "sensor", role: "vigilance" }
  ],
  rain: [{ field: "rain_entity", label: "Pluie dans l’heure (Météo-France)", domain: "sensor", device_class: "timestamp", role: "rain" }],
  week: [wa]
};
function qs(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.max(1, Math.min(7, Math.trunc(i))) : 7;
}
const gi = globalThis, Gn = gi.ShadowRoot && (gi.ShadyCSS === void 0 || gi.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Zn = /* @__PURE__ */ Symbol(), $a = /* @__PURE__ */ new WeakMap();
let Os = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Zn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Gn && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = $a.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && $a.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ce = (i) => new Os(typeof i == "string" ? i : i + "", void 0, Zn), F = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, a, s) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + i[s + 1], i[0]);
  return new Os(t, i, Zn);
}, vr = (i, e) => {
  if (Gn) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), a = gi.litNonce;
    a !== void 0 && n.setAttribute("nonce", a), n.textContent = t.cssText, i.appendChild(n);
  }
}, _a = Gn ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return ce(t);
})(i) : i;
const { is: yr, defineProperty: xr, getOwnPropertyDescriptor: wr, getOwnPropertyNames: $r, getOwnPropertySymbols: _r, getPrototypeOf: kr } = Object, Ii = globalThis, ka = Ii.trustedTypes, zr = ka ? ka.emptyScript : "", Ar = Ii.reactiveElementPolyfillSupport, Nt = (i, e) => i, pn = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? zr : null;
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
} }, Ns = (i, e) => !yr(i, e), za = { attribute: !0, type: String, converter: pn, reflect: !1, useDefault: !1, hasChanged: Ns };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Ii.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let ht = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = za) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), a = this.getPropertyDescriptor(e, n, t);
      a !== void 0 && xr(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: a, set: s } = wr(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? za;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Nt("elementProperties"))) return;
    const e = kr(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Nt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Nt("properties"))) {
      const t = this.properties, n = [...$r(t), ..._r(t)];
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
      for (const a of n) t.unshift(_a(a));
    } else e !== void 0 && t.push(_a(e));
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
    return vr(e, this.constructor.elementStyles), e;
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
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : pn).toAttribute(t, n.type);
      this._$Em = e, s == null ? this.removeAttribute(a) : this.setAttribute(a, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, a = n._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const s = n.getPropertyOptions(a), o = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : pn;
      this._$Em = a;
      const r = o.fromAttribute(t, s.type);
      this[a] = r ?? this._$Ej?.get(a) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, a = !1, s) {
    if (e !== void 0) {
      const o = this.constructor;
      if (a === !1 && (s = this[e]), n ??= o.getPropertyOptions(e), !((n.hasChanged ?? Ns)(s, t) || n.useDefault && n.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, n)))) return;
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
ht.elementStyles = [], ht.shadowRootOptions = { mode: "open" }, ht[Nt("elementProperties")] = /* @__PURE__ */ new Map(), ht[Nt("finalized")] = /* @__PURE__ */ new Map(), Ar?.({ ReactiveElement: ht }), (Ii.reactiveElementVersions ??= []).push("2.1.2");
const Kn = globalThis, Aa = (i) => i, ki = Kn.trustedTypes, Ca = ki ? ki.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ds = "$lit$", Pe = `lit$${Math.random().toFixed(9).slice(2)}$`, Is = "?" + Pe, Cr = `<${Is}>`, et = document, Ft = () => et.createComment(""), Ht = (i) => i === null || typeof i != "object" && typeof i != "function", Yn = Array.isArray, Sr = (i) => Yn(i) || typeof i?.[Symbol.iterator] == "function", Wi = `[ 	
\f\r]`, St = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Sa = /-->/g, Ma = />/g, Ve = RegExp(`>|${Wi}(?:([^\\s"'>=/]+)(${Wi}*=${Wi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ta = /'/g, Ea = /"/g, Ps = /^(?:script|style|textarea|title)$/i, js = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), u = js(1), bt = js(2), le = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), qa = /* @__PURE__ */ new WeakMap(), Ye = et.createTreeWalker(et, 129);
function Ls(i, e) {
  if (!Yn(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ca !== void 0 ? Ca.createHTML(e) : e;
}
const Mr = (i, e) => {
  const t = i.length - 1, n = [];
  let a, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = St;
  for (let r = 0; r < t; r++) {
    const c = i[r];
    let l, h, d = -1, p = 0;
    for (; p < c.length && (o.lastIndex = p, h = o.exec(c), h !== null); ) p = o.lastIndex, o === St ? h[1] === "!--" ? o = Sa : h[1] !== void 0 ? o = Ma : h[2] !== void 0 ? (Ps.test(h[2]) && (a = RegExp("</" + h[2], "g")), o = Ve) : h[3] !== void 0 && (o = Ve) : o === Ve ? h[0] === ">" ? (o = a ?? St, d = -1) : h[1] === void 0 ? d = -2 : (d = o.lastIndex - h[2].length, l = h[1], o = h[3] === void 0 ? Ve : h[3] === '"' ? Ea : Ta) : o === Ea || o === Ta ? o = Ve : o === Sa || o === Ma ? o = St : (o = Ve, a = void 0);
    const m = o === Ve && i[r + 1].startsWith("/>") ? " " : "";
    s += o === St ? c + Cr : d >= 0 ? (n.push(l), c.slice(0, d) + Ds + c.slice(d) + Pe + m) : c + Pe + (d === -2 ? r : m);
  }
  return [Ls(i, s + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Ut {
  constructor({ strings: e, _$litType$: t }, n) {
    let a;
    this.parts = [];
    let s = 0, o = 0;
    const r = e.length - 1, c = this.parts, [l, h] = Mr(e, t);
    if (this.el = Ut.createElement(l, n), Ye.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (a = Ye.nextNode()) !== null && c.length < r; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const d of a.getAttributeNames()) if (d.endsWith(Ds)) {
          const p = h[o++], m = a.getAttribute(d).split(Pe), b = /([.?@])?(.*)/.exec(p);
          c.push({ type: 1, index: s, name: b[2], strings: m, ctor: b[1] === "." ? Er : b[1] === "?" ? qr : b[1] === "@" ? Or : Pi }), a.removeAttribute(d);
        } else d.startsWith(Pe) && (c.push({ type: 6, index: s }), a.removeAttribute(d));
        if (Ps.test(a.tagName)) {
          const d = a.textContent.split(Pe), p = d.length - 1;
          if (p > 0) {
            a.textContent = ki ? ki.emptyScript : "";
            for (let m = 0; m < p; m++) a.append(d[m], Ft()), Ye.nextNode(), c.push({ type: 2, index: ++s });
            a.append(d[p], Ft());
          }
        }
      } else if (a.nodeType === 8) if (a.data === Is) c.push({ type: 2, index: s });
      else {
        let d = -1;
        for (; (d = a.data.indexOf(Pe, d + 1)) !== -1; ) c.push({ type: 7, index: s }), d += Pe.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const n = et.createElement("template");
    return n.innerHTML = e, n;
  }
}
function yt(i, e, t = i, n) {
  if (e === le) return e;
  let a = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const s = Ht(e) ? void 0 : e._$litDirective$;
  return a?.constructor !== s && (a?._$AO?.(!1), s === void 0 ? a = void 0 : (a = new s(i), a._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = a : t._$Cl = a), a !== void 0 && (e = yt(i, a._$AS(i, e.values), a, n)), e;
}
class Tr {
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
    const { el: { content: t }, parts: n } = this._$AD, a = (e?.creationScope ?? et).importNode(t, !0);
    Ye.currentNode = a;
    let s = Ye.nextNode(), o = 0, r = 0, c = n[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let l;
        c.type === 2 ? l = new _t(s, s.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(s, c.name, c.strings, this, e) : c.type === 6 && (l = new Nr(s, this, e)), this._$AV.push(l), c = n[++r];
      }
      o !== c?.index && (s = Ye.nextNode(), o++);
    }
    return Ye.currentNode = et, a;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class _t {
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
    e = yt(this, e, t), Ht(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== le && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Sr(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && Ht(this._$AH) ? this._$AA.nextSibling.data = e : this.T(et.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, a = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Ut.createElement(Ls(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === a) this._$AH.p(t);
    else {
      const s = new Tr(a, this), o = s.u(this.options);
      s.p(t), this.T(o), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = qa.get(e.strings);
    return t === void 0 && qa.set(e.strings, t = new Ut(e)), t;
  }
  k(e) {
    Yn(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, a = 0;
    for (const s of e) a === t.length ? t.push(n = new _t(this.O(Ft()), this.O(Ft()), this, this.options)) : n = t[a], n._$AI(s), a++;
    a < t.length && (this._$AR(n && n._$AB.nextSibling, a), t.length = a);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Aa(e).nextSibling;
      Aa(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Pi {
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
    if (s === void 0) e = yt(this, e, t, 0), o = !Ht(e) || e !== this._$AH && e !== le, o && (this._$AH = e);
    else {
      const r = e;
      let c, l;
      for (e = s[0], c = 0; c < s.length - 1; c++) l = yt(this, r[n + c], t, c), l === le && (l = this._$AH[c]), o ||= !Ht(l) || l !== this._$AH[c], l === g ? e = g : e !== g && (e += (l ?? "") + s[c + 1]), this._$AH[c] = l;
    }
    o && !a && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Er extends Pi {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class qr extends Pi {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class Or extends Pi {
  constructor(e, t, n, a, s) {
    super(e, t, n, a, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = yt(this, e, t, 0) ?? g) === le) return;
    const n = this._$AH, a = e === g && n !== g || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, s = e !== g && (n === g || a);
    a && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Nr {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    yt(this, e);
  }
}
const Dr = { I: _t }, Ir = Kn.litHtmlPolyfillSupport;
Ir?.(Ut, _t), (Kn.litHtmlVersions ??= []).push("3.3.3");
const Pr = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let a = n._$litPart$;
  if (a === void 0) {
    const s = t?.renderBefore ?? null;
    n._$litPart$ = a = new _t(e.insertBefore(Ft(), s), s, void 0, t ?? {});
  }
  return a._$AI(i), a;
};
const Jn = globalThis;
let X = class extends ht {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Pr(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return le;
  }
};
X._$litElement$ = !0, X.finalized = !0, Jn.litElementHydrateSupport?.({ LitElement: X });
const jr = Jn.litElementPolyfillSupport;
jr?.({ LitElement: X });
(Jn.litElementVersions ??= []).push("4.2.2");
function J(i) {
  return typeof i == "string" && i.trim() || void 0;
}
function ji(i) {
  return i ? u`<h2 class="noctis-title" title=${i} dir="auto">${i}</h2>` : g;
}
function je(i, e, t = "name") {
  return u`<label class="control">${t === "name" ? "Nom de la carte" : "Nom affiché"}
    <input id=${t} data-field=${t} type="text" dir="auto"
      placeholder=${t === "name" ? "Facultatif" : "Nom de la lampe dans Home Assistant"}
      .value=${typeof i == "string" ? i : ""}
      @input=${(n) => {
    const a = n.currentTarget.value;
    e(a.trim() ? a : void 0);
  }}>
  </label>`;
}
const ot = (i) => i ?? g;
const Ie = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Li = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Ri = class {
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
const Rs = "important", Lr = " !" + Rs, V = Li(class extends Ri {
  constructor(i) {
    if (super(i), i.type !== Ie.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const s = typeof a == "string" && a.endsWith(Lr);
        n.includes("-") || s ? t.setProperty(n, s ? a.slice(0, -11) : a, s ? Rs : "") : t[n] = a;
      }
    }
    return le;
  }
});
const { I: Rr } = Dr, Oa = (i) => i, Fr = (i) => i.strings === void 0, Na = () => document.createComment(""), Mt = (i, e, t) => {
  const n = i._$AA.parentNode, a = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const s = n.insertBefore(Na(), a), o = n.insertBefore(Na(), a);
    t = new Rr(s, o, i, i.options);
  } else {
    const s = t._$AB.nextSibling, o = t._$AM, r = o !== i;
    if (r) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== o._$AU && t._$AP(c);
    }
    if (s !== a || r) {
      let c = t._$AA;
      for (; c !== s; ) {
        const l = Oa(c).nextSibling;
        Oa(n).insertBefore(c, a), c = l;
      }
    }
  }
  return t;
}, Ge = (i, e, t = i) => (i._$AI(e, t), i), Hr = {}, Xn = (i, e = Hr) => i._$AH = e, Ur = (i) => i._$AH, Vi = (i) => {
  i._$AR(), i._$AA.remove();
};
const ee = Li(class extends Ri {
  constructor(i) {
    if (super(i), i.type !== Ie.PROPERTY && i.type !== Ie.ATTRIBUTE && i.type !== Ie.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Fr(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === le || e === g) return e;
    const t = i.element, n = i.name;
    if (i.type === Ie.PROPERTY) {
      if (e === t[n]) return le;
    } else if (i.type === Ie.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return le;
    } else if (i.type === Ie.ATTRIBUTE && t.getAttribute(n) === e + "") return le;
    return Xn(i), e;
  }
});
function Qn(i) {
  if (!(typeof i != "number" || !Number.isFinite(i)))
    return Math.min(100, Math.max(0, i));
}
function Br(i, e, t = 100) {
  const n = Qn(i), a = n ?? t;
  return u`
    <label>Opacité du fond
      <input type="range" min="0" max="100" step="1" aria-label="Opacité du fond"
        aria-valuetext=${`${a} %`} .value=${ee(String(a))}
        @input=${(s) => e(s.currentTarget.valueAsNumber)}>
      <output>${a} %</output>
    </label>
    ${n === void 0 ? g : u`
      <button type="button" @click=${() => e(void 0)}>Reprendre l’opacité d’origine</button>
    `}
  `;
}
const Fs = 20;
function Hs(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.min(Fs, Math.max(0, i)) : 0;
}
function ea(i) {
  return typeof i == "number" && Number.isFinite(i) && i >= 8 && i <= 32 ? i : void 0;
}
function Fi(i) {
  return typeof i == "number" && Number.isFinite(i) && i >= 8 && i <= 64 ? i : void 0;
}
function tt(i, e, t = !0) {
  const n = (s, o, r) => u`<label>${o}
      <input type="number" min="8" max=${s === "text_size" ? 32 : 64} step="any" placeholder="Par défaut" data-field=${s}
        .value=${String(r(i[s]) ?? "")}
        @input=${(c) => {
    const l = c.currentTarget;
    l.validity.valid && e(s, r(l.valueAsNumber));
  }}
        @change=${(c) => {
    const l = c.currentTarget;
    l.reportValidity() || (l.value = String(r(i[s]) ?? ""));
  }}>
    </label>`, a = Hs(i.background_blur);
  return u`<div class="noctis-appearance">
    ${Br(i.background_opacity, (s) => e("background_opacity", s))}
    <label>Flou d’arrière-plan
      <input type="range" min="0" max=${Fs} step="1" aria-label="Flou d’arrière-plan"
        aria-valuetext=${a === 0 ? "Désactivé" : `${a} px`} .value=${ee(String(a))}
        @input=${(s) => e("background_blur", s.currentTarget.valueAsNumber)}>
      <output>${a === 0 ? "Désactivé" : `${a} px`}</output>
    </label>
    ${n("text_size", "Taille du texte (px)", ea)}
    ${t ? n("icon_size", "Taille des icônes (px)", Fi) : g}
  </div>`;
}
function Le(i, e, t, n, a, s) {
  const o = Fi(s), r = ea(a), c = Qn(t), l = Hs(n);
  return u`
    <ha-card ?data-icon-size=${o !== void 0} ?data-text-size=${r !== void 0} ?data-background-opacity=${c !== void 0} ?data-background-blur=${l > 0} style=${V({
    "--noctis-icon-size": o === void 0 ? void 0 : `${o}px`,
    "--noctis-text-size": r === void 0 ? void 0 : `${r}px`,
    "--noctis-background-opacity": c === void 0 ? void 0 : `${c}%`,
    "--noctis-background-blur": l > 0 ? `${l}px` : void 0
  })}>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Us = F`
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
`, Bs = F`
  ${Us}
  z-index: -2;
  background: var(--noctis-surface);
  opacity: var(--noctis-background-opacity, 100%);
`, Ws = F`backdrop-filter: var(--noctis-panel-filter, none);`;
function Vs(i) {
  return F`
    ${i} { position: relative; isolation: isolate; }
    ${i}::after { ${Us} z-index: -3; ${Ws} }
    ${i}::before { ${Bs} }
  `;
}
function ei(i, e = F`::before`) {
  return F`
    ${i} { position: relative; isolation: isolate; background: none; ${Ws} }
    ${i}${e} { ${Bs} }
  `;
}
const Gs = F`
  :host {
    display: grid;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
    box-sizing: border-box;
    inline-size: 100%;
    block-size: 100%;
    min-block-size: 0;
    min-inline-size: 0;
  }

  :host([hidden]) {
    display: none;
  }

  ha-card {
    position: relative;
    place-self: stretch;
    inline-size: 100%;
    block-size: 100%;
    /* With no assigned height, reserve the intrinsic size independently of rendered content. */
    contain: size;
    contain-intrinsic-block-size: var(--noctis-intrinsic-height);
    box-sizing: border-box;
    min-block-size: 0;
    min-inline-size: 0;
    overflow: clip;
    background: transparent;
    color: var(--noctis-text);
    border: 0;
    border-radius: var(--noctis-radius);
    box-shadow: none;
    transition: none;
  }

  ha-card[data-background-blur] {
    --noctis-panel-filter: blur(var(--noctis-background-blur));
  }

  ${ei(F`.noctis-panel`)}

  .viewport {
    position: absolute;
    inset: 0;
    /* A thick theme border belongs inside the clipped surface, outside the measured content. */
    border: var(--ha-card-border-width, 1px) solid var(--noctis-border);
    border-radius: var(--noctis-radius);
    overflow: clip;
  }

  ha-card[data-background-opacity] .viewport {
    border-color: color-mix(in srgb, var(--noctis-border) var(--noctis-background-opacity), transparent);
  }

  .viewport:has(> .noctis-title) {
    display: grid;
    grid-template: auto minmax(0, 1fr) / minmax(0, 1fr);
  }
  h2.noctis-title {
    min-inline-size: 0;
    padding: 4px 12px 0;
    margin: 0;
    font: 650 clamp(12px, var(--noctis-text-size, 14px), 18px)/1.2 var(--primary-font-family, system-ui, sans-serif);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`, kt = F`
  ${Gs}
  ${Vs(F`ha-card`)}
`;
function N(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function A(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function Je(i, e) {
  const t = A(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Re(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
function Fe(i, e) {
  i.dispatchEvent(new CustomEvent("hass-more-info", {
    detail: { entityId: e },
    bubbles: !0,
    composed: !0
  }));
}
function xe(i) {
  if (i.preview || i.editMode) return !0;
  for (let e = i.parentNode; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function W(i) {
  if (!N(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
function ve(i, e, t, n, a, s) {
  return u`<ha-selector data-field=${e} .hass=${i} .label=${t} .selector=${n} .value=${a}
    .required=${!1} @value-changed=${(o) => {
    o.stopPropagation(), s(o.detail.value);
  }}></ha-selector>`;
}
const Zs = {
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
function Ks(i) {
  return !i || i.state === "unavailable" || i.state === "unknown";
}
function Ys(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
function Da(i, e) {
  const t = A(i?.entities, e.entity_id), n = t?.area_id ?? A(i?.devices, t?.device_id)?.area_id, a = A(i?.areas, n)?.name;
  return /(?:^|[^a-z])(?:exterieur|outdoor|dehors|outside|jardin|terrasse)(?:$|[^a-z])/.test(
    Ys(`${a ?? ""} ${e.entity_id} ${e.attributes.friendly_name ?? ""}`)
  );
}
function Wr(i) {
  const e = i.attributes.options;
  return Array.isArray(e) && ["green", "yellow", "orange", "red"].every((t) => e.includes(t)) || Object.keys(i.attributes).some((t) => /^(?:vent violent|pluie.inondation|vagues.submersion|neige.verglas)$/.test(Ys(t)));
}
function Vr(i, e, t) {
  const n = Zs[i];
  if (!e.entity_id.startsWith(`${n.domain}.`)) return !1;
  const a = A(t?.entities, e.entity_id);
  return a?.hidden ? !1 : i === "battery" ? (e.attributes.device_class ?? a?.device_class) === "battery" && e.attributes.unit_of_measurement === "%" : i === "rain" ? Object.hasOwn(e.attributes, "forecast_time_ref") || Object.hasOwn(e.attributes, "1_hour_forecast") || e.entity_id.endsWith("_next_rain") || a?.translation_key === "next_rain" : i === "vigilance" ? Wr(e) || a?.translation_key === "weather_alert" : "device_class" in n && n.device_class !== (e.attributes.device_class ?? a?.device_class) || "device_class" in n && (a?.entity_category || !a && !e.attributes.friendly_name) ? !1 : i === "outdoor" ? Da(t, e) : i === "temperature" || i === "humidity" ? !Da(t, e) : !0;
}
function Js(i, e) {
  return Object.values(i?.states ?? {}).flatMap((t) => t && Vr(e, t, i) ? [t.entity_id] : []);
}
function He(i) {
  return typeof i == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(i.trim()) ? i.trim() : void 0;
}
function ta(i, e, t, n) {
  const a = He(e[t]);
  if (a || e.automatic_sources === !1) return a;
  const s = Js(i, n);
  return s.length === 1 ? s[0] : void 0;
}
function Xs(i, e, t, n = Ks) {
  const a = t.flatMap(({ field: s, role: o, label: r }) => {
    if (He(e[s])) return [];
    const c = ta(i, e, s, o);
    if (!c) return [];
    const l = A(i?.states, c);
    return [{ label: r, name: l?.attributes.friendly_name ?? c, unavailable: n(l) }];
  });
  return a.length ? u`<div class="noctis-source">
    <strong>Détections de la configuration essentielle</strong>
    ${a.map(({ label: s, name: o, unavailable: r }) => u`<small>${s} · ${o}${r ? " · indisponible" : ""}</small>`)}
  </div>` : g;
}
function Ot(i, e, t, n, a, s, o, r = Ks) {
  const c = Zs[n], l = He(e[t]), h = Js(i, n), d = l ?? (e.automatic_sources !== !1 && h.length === 1 ? h[0] : void 0), p = [c.domain], m = ["outdoor", "temperature", "humidity", "power", "battery"].includes(n) ? [...p, "number", "input_number"] : [...p];
  l && m.push(l.split(".")[0]);
  const b = s ? { filter: [{ domain: [...new Set(m)] }] } : i?.states ? { include_entities: [.../* @__PURE__ */ new Set([...h, ...l ? [l] : []])] } : { filter: [c] }, f = A(i?.states, d), y = d && i?.states && r(f);
  return u`<div class="noctis-source">
    ${ve(i, t, a, { entity: b }, l, (w) => o(He(w)))}
    ${!l && d ? u`<small data-auto-source=${t}>Détecté automatiquement ·
      ${f?.attributes.friendly_name ?? d}</small>` : g}
    ${y ? u`<small>Source indisponible · ${d}</small>` : g}
    ${!l && e.automatic_sources !== !1 && h.length > 1 ? u`<small>Plusieurs sources possibles. Choisissez une entité.</small>` : g}
  </div>`;
}
function Qs(i, e, t, n) {
  return u`<label class="source-option"><input type="checkbox" .checked=${i.automatic_sources !== !1}
      @change=${(a) => t(a.currentTarget.checked)}> Détecter automatiquement les sources</label>
    <label class="source-option"><input type="checkbox" .checked=${e}
      @change=${(a) => n(a.currentTarget.checked)}> Afficher les sources atypiques</label>`;
}
const Ia = /* @__PURE__ */ new WeakMap();
function Gr(i) {
  return i !== void 0 && typeof i.subscribeMessage == "function";
}
function Zr(i, e, t, n) {
  let a = Ia.get(i);
  a || (a = /* @__PURE__ */ new Map(), Ia.set(i, a));
  const s = `${t}:${e}`;
  let o = a.get(s);
  if (!o) {
    let r = function(x) {
      h && (y.forecast = x, c.forEach((k) => k(x)));
    };
    const c = /* @__PURE__ */ new Set();
    let l, h = !0, d = !1;
    async function p(x) {
      try {
        await x?.();
      } catch {
      }
    }
    const m = () => r(void 0), b = () => {
      d && w();
    }, y = { listeners: c, close: () => {
      h = !1, c.clear(), i.removeEventListener?.("ready", b), i.removeEventListener?.("disconnected", m), p(l);
    } };
    async function w() {
      d = !1;
      try {
        const x = await i.subscribeMessage((k) => {
          N(k) && k.type === t && r(Array.isArray(k.forecast) ? k.forecast : void 0);
        }, { type: "weather/subscribe_forecast", entity_id: e, forecast_type: t });
        h ? l = x : await p(x);
      } catch {
        d = !0, r(void 0);
      }
    }
    i.addEventListener?.("ready", b), i.addEventListener?.("disconnected", m), a.set(s, y), o = y, w();
  }
  return o.listeners.add(n), n(o.forecast), () => {
    o.listeners.delete(n), !o.listeners.size && a.get(s) === o && (a.delete(s), o.close());
  };
}
const Kr = "M6 17a4 4 0 0 1-.7-8A5.2 5.2 0 0 1 15 8a4.5 4.5 0 1 1 2.5 9Z", Pa = "M7 17a3 3 0 0 1 0-6 4.5 4.5 0 0 1 8-1 3.6 3.6 0 1 1 1.5 7Z", Tt = "M5 14a4 4 0 0 1 .5-8A5 5 0 0 1 15 5a4.5 4.5 0 0 1 3 9", Yr = "M20 15.5A8.6 8.6 0 0 1 8.5 4 8.8 8.8 0 1 0 20 15.5Z", Jr = "M12 13l-4 5h4l-1 4 5-6h-4Z", Xr = "M2 8c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 16c3-4 5 4 8 0s5 4 8 0 4 0 4 0", ja = {
  sunny: "M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5",
  partlycloudy: Pa + "M4 10a3.5 3.5 0 0 1 5.5-4M7 1.5v2M2 4l1.5 1.5M1 8h1.5M11 4l1.5-1.5",
  cloudy: Kr,
  rainy: Tt + "M7 16l-2 4M12 16l-2 4M17 16l-2 4",
  lightning: Tt + Jr,
  snowy: Tt + "M7 17v4m-2-2h4m8-3v4m-2-2h4m-7 2v3m-1.5-1.5h3",
  fog: Tt + "M3 16h18M4 19h16M8 22h8",
  "clear-night": Yr,
  "cloudy-night": Pa + "M8 4C8 6 9 7 11 8M8 4C5 4 3 7 4 10",
  wind: "M2 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h18a2 2 0 1 1-2 2M2 16h9a2 2 0 1 1-2 2",
  "rain-wind": Tt + "M7 16l-2 3M12 16l-2 3M17 16l-2 3M21 19l-2 2",
  flood: "m5 10 7-6 7 6m-2-1v6m-10 0V9m3 6v-4h4v4M3 17q2-2 4 0t4 0 4 0 4 0 3 0m-19 3q2-2 4 0t4 0 4 0 4 0 3 0",
  cold: "M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3m-6 16 3-3 3 3m-11-8 4-1-1-4m13 5-4 1 1 4m-13-5 4 1-1 4m13-5-4-1 1-4",
  waves: Xr,
  "vigilance-clear": "M12 2c3 2 6 3 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5c2 0 5-1 8-3Zm-4 10 3 3 5-6",
  vigilance: "M10.7 4.1a1.5 1.5 0 0 1 2.6 0l8 14a1.5 1.5 0 0 1-1.3 2.2H4a1.5 1.5 0 0 1-1.3-2.2ZM12 9v4m0 3h.01"
};
function Et(i, e) {
  const t = i ? ja[i] ?? ja[i.replace(/-night$/, "")] : void 0;
  return t ? e ? bt`<svg viewBox="0 0 24 24" role="img" aria-label=${e}><path d=${t} /></svg>` : bt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${t} /></svg>` : bt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12h8" /></svg>`;
}
const mn = {
  green: "Vigilance verte",
  yellow: "Vigilance jaune",
  orange: "Vigilance orange",
  red: "Vigilance rouge"
}, La = { green: 1, yellow: 2, orange: 3, red: 4 };
function zi(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();
}
function ia(i) {
  if (typeof i != "string" && typeof i != "number") return;
  switch (zi(String(i)).replace(/^(?:niveau(?: de)? )?(?:vigilance |alerte )?/, "")) {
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
const eo = [
  { icon: "wind", label: "Vent violent", names: ["vent violent", "vent"] },
  { icon: "rain-wind", label: "Pluie-inondation", names: ["pluie inondation", "pluie"] },
  { icon: "lightning", label: "Orages", names: ["orages", "orage"] },
  { icon: "flood", label: "Inondation", names: ["inondation", "inondations", "crues"] },
  { icon: "snowy", label: "Neige-verglas", names: ["neige verglas", "neige"] },
  { icon: "cold", label: "Grand-froid", names: ["grand froid"] },
  { icon: "waves", label: "Vagues-submersion", names: ["vagues submersion", "vague submersion", "vagues-submersion marine"] }
];
function Qr(i) {
  const e = new Map(Object.entries(i ?? {}).map(([t, n]) => [zi(t), n]));
  return eo.map(({ names: t }) => t.map((n) => ia(e.get(zi(n)))).find((n) => n !== void 0));
}
const Hi = {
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
function to(i) {
  return typeof i == "string" && Object.hasOwn(Hi, i);
}
function ec(i) {
  return i === "clear-night" ? "sunny" : i.replace(/-night$/, "");
}
const Ra = {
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
}, tc = {
  sunny: "clear-night",
  partlycloudy: "cloudy-night",
  cloudy: "cloudy-night",
  rainy: "rainy-night",
  lightning: "lightning-night",
  snowy: "snowy-night",
  fog: "fog-night"
};
function Fa(i, e = !1) {
  if (typeof i != "string" || !Object.hasOwn(Ra, i)) return;
  const { scene: t, name: n } = Ra[i];
  return {
    scene: e && tc[t] || t,
    family: ec(t),
    name: e && i === "sunny" ? Hi["clear-night"] : n
  };
}
function gn(i) {
  if (typeof i != "string") return;
  const e = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.exec(i);
  if (!e) return;
  const t = Date.parse(i), [, n, a, s] = e, o = Date.parse(`${n}-${a}-${s}T00:00:00Z`);
  if (!(!Number.isFinite(t) || !Number.isFinite(o) || new Date(o).getUTCDate() !== Number(s)))
    return t;
}
function Ke(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
const Ha = {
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
function ic(i, e) {
  const t = Ke(i);
  if (t === void 0 || typeof e != "string") return;
  const n = e.trim(), a = Object.hasOwn(Ha, n) ? t * Ha[n] : void 0;
  return Number.isFinite(a) ? a : void 0;
}
function Ua(i) {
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
function nc(i, e, t, n) {
  const a = n.format(t), s = /* @__PURE__ */ new Set();
  return (i ?? []).flatMap((r) => {
    if (!N(r)) return [];
    const c = gn(r.datetime);
    return c === void 0 ? [] : [{ timestamp: c, item: r }];
  }).sort((r, c) => r.timestamp - c.timestamp).filter(({ timestamp: r }) => {
    const c = e === "daily" ? n.format(r) : r;
    return (e === "daily" ? String(c) < a : r < t) || s.has(c) ? !1 : (s.add(c), !0);
  }).slice(0, e === "daily" ? 7 : 5);
}
const Ba = 6e4, qt = 60, Wa = [0, 5, 10, 15, 20, 25, 35, 45, 55], Gi = { 0: "Temps sec", 1: "Pluie faible", 2: "Pluie modérée", 3: "Pluie forte" };
function ac(i) {
  if (typeof i == "string")
    switch (zi(i)) {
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
function io(i, e, t) {
  const n = (z) => ({ status: z, intervals: [{ start: 0, end: qt }] });
  if (i === void 0 || i === "unavailable") return n("unavailable");
  const a = gn(i), s = a === void 0 ? -1 : (a - t) / Ba, o = s >= 0 && s < qt ? { minutes: Math.ceil(s) } : void 0, r = () => o ? { ...n("partial"), next: o } : n("unavailable");
  if (!N(e)) return r();
  const c = gn(e.forecast_time_ref);
  if (c === void 0) return r();
  const l = (t - c) / Ba;
  if (l < -10) return r();
  if (l >= qt) return n("expired");
  const h = e["1_hour_forecast"];
  if (!N(h)) return r();
  const d = /* @__PURE__ */ new Map();
  for (const [z, v] of Object.entries(h)) {
    const $ = /^(\d{1,2})\s+min$/.exec(z.trim());
    $ && Number($[1]) < qt && d.set(Number($[1]), ac(v));
  }
  const p = [...d.keys()].sort((z, v) => z - v), m = p.every((z) => Wa.includes(z)) ? Wa : [.../* @__PURE__ */ new Set([0, ...p])], b = m.flatMap((z, v) => {
    const $ = m[v + 1] ?? qt, C = d.get(z);
    return C === void 0 || $ - z <= 10 ? [{ start: z, end: $, level: C }] : [{ start: z, end: z + 10, level: C }, { start: z + 10, end: $ }];
  }), f = b.filter((z) => z.end > l), y = f.some((z) => z.level !== void 0), w = f.some((z) => z.level === void 0), x = f.find((z) => z.level !== void 0 && z.level > 0), k = x?.level ? { level: x.level, minutes: Math.max(0, Math.ceil(x.start - l)) } : w ? o : void 0;
  return {
    status: w ? y || k ? "partial" : "unavailable" : k ? "rain" : "dry",
    intervals: b,
    reference: c,
    elapsed: l,
    next: k
  };
}
const sc = {
  temperature: ["#365a70", "#40624c", "#8b493b"],
  humidity: ["#79552f", "#39695f", "#704986"],
  humidityAccent: "#684977"
}, oc = {
  temperature: ["#a6c1d5", "#a9c5a7", "#e2a594"],
  humidity: ["#d4b68a", "#91c7bc", "#c5a5db"],
  humidityAccent: "#c9acd7"
};
function na(i) {
  return i ? sc : oc;
}
function no(i) {
  const { temperature: [e, t, n], humidityAccent: a } = na(i);
  return F`
    --noctis-temperature-cold: ${ce(e)};
    --noctis-temperature: ${ce(t)};
    --noctis-temperature-warm: ${ce(n)};
    --noctis-humidity: ${ce(a)};
  `;
}
const ao = no(!1), so = no(!0), rc = F`
  :host {
    --noctis-surface: var(--ha-card-background, var(--card-background-color, #161b23));
    --noctis-border: var(--ha-card-border-color, var(--divider-color, #394554));
    --noctis-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
  }
`, Be = F`
  ${rc}
  :host {
    --noctis-text: var(--primary-text-color, #f1f5f9);
    --noctis-muted: var(--secondary-text-color, #b9c5d3);
    --noctis-input-surface: var(--secondary-background-color, #222b38);
    --noctis-focus: var(--primary-color, #9ecbff);
    color: var(--noctis-text);
  }
`, cc = F`
  ${Be}
  ${kt}
  :host {
    --weather-rows: 2;
    --noctis-intrinsic-height: calc(var(--weather-rows) * var(--row-height, var(--ha-section-grid-row-height, 56px))
      + (var(--weather-rows) - 1) * var(--row-gap, 8px));
    --ink: var(--noctis-text);
    --muted: var(--noctis-muted);
    --rule: var(--divider-color, #797979);
  }
  :host(noctis-weather-today-card) { --weather-rows: 5; }
  .viewport { container-type: inline-size; }

  .content {
    position: relative;
    display: grid;
    container-type: size;
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
    box-sizing: border-box;
    block-size: 100%;
    padding: 6px 11px;
    overflow: auto;
  }
  .content:has(> h2) { grid-template-rows: auto minmax(max-content, 1fr); }
  .heading, .vigilance-status { display: flex; align-items: center; gap: 6px; min-inline-size: 0; }
  .heading { text-align: start; flex: 1; max-inline-size: 100%; }
  h2, p, ol, ul { margin: 0; }
  h2 { min-inline-size: 0; font-size: 14px; font-weight: 680; line-height: 1.2; }
  .content .status { place-self: center; font-size: 12px; line-height: 1.2; color: var(--muted); text-align: center; }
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
  .heading > span { min-inline-size: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .hours, .days, .phenomena { display: grid; padding: 0; list-style: none; }
  .hours, .days {
    grid-template-columns: repeat(var(--forecast-count), minmax(max-content, 1fr));
    align-items: center;
    overflow-x: auto;
    min-inline-size: 0;
  }
  .phenomena { grid-template-columns: repeat(7, minmax(0, 1fr)); }
  .hours li, .days li {
    min-inline-size: 0;
    padding: 1px 0;
  }
  .forecast-cell { display: grid; justify-items: center; align-content: start; gap: 2px; text-align: center; inline-size: 100%; }
  .days { align-items: stretch; }
  .days .forecast-cell { block-size: 100%; align-content: center; gap: var(--daily-gap, 2px); }
  .days li + li { border-inline-start: 1px solid var(--rule); }
  .hours time, .days time, .days small { color: var(--muted); white-space: nowrap; line-height: 1.15; }
  .days time { text-overflow: ellipsis; overflow: hidden; max-width: 100%; }
  .hours strong, .days strong { line-height: 1.1; }
  .hours svg, .days svg { color: var(--ink); }
  .days strong { font-size: var(--daily-font, 12px); }
  .days time, .days small { font-size: max(9px, calc(var(--daily-font, 12px) * .84)); }
  .days svg { inline-size: min(95%, var(--daily-icon, 27px)); block-size: var(--daily-icon, 27px); }
  .vigilance { display: grid; }
  .vigilance-status { inline-size: fit-content; font-size: 11px; font-weight: 650; color: var(--level, var(--muted)); }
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
  .rain-data {
    display: grid;
    align-content: center;
    gap: 6px;
    inline-size: 100%;
    min-inline-size: 0;
    grid-template-columns: minmax(0, 1fr);
  }
  .rain:not(:has(h2)) .rain-data { gap: clamp(5px, 9cqh, 15px); }
  .rain:not(:has(h2)) .rain-track { block-size: clamp(17px, 22cqh, 32px); }
  .rain:not(:has(h2)) :is(.rain-start, .rain-end, .rain-note) { font-size: clamp(11px, 4.7cqi, min(17px, 16cqh)); }
  .rain:not(:has(h2)) .rain-ticks { font-size: clamp(10px, 3.5cqi, 13px); min-block-size: 1.2em; }
  .rain-window {
    display: grid;
    grid-template-columns: max-content minmax(0, 1fr) max-content;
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
  }
  .rain-track::before { box-shadow: inset 0 0 0 1px var(--rule); }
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
    .days { --daily-font: 11px; --daily-icon: 21px; }
  }
  @container (max-width: 195px) {
    .days { --daily-font: 9px; --daily-icon: 17px; }
    .rain-note { font-size: 10px; }
    .rain-note small { font-size: 9px; }
    .rain-start, .rain-end { font-size: 10px; overflow-wrap: anywhere; }
    .rain-window { grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr) minmax(0, 1fr); }
  }

  .content.today {
    display: flex;
    flex-direction: column;
    gap: 0;
    padding: 0 clamp(7px, 3cqi, 15px);
  }
  .today [data-block] {
    --line: calc(100cqh / var(--weather-rows));
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-content: center;
    flex-basis: 0;
    min-block-size: max-content;
    box-sizing: border-box;
    padding-block: 3px;
  }
  .today [data-block] + [data-block] { border-block-start: 1px solid var(--rule); }
  .today [data-block="rain"] { padding-block: 2px; }
  .today .rain-data { gap: clamp(2px, var(--line) * .06, 6px); }
  .today .rain-track { block-size: clamp(10px, var(--line) * .25, 22px); }
  .today .rain-ticks { font-size: 10px; min-block-size: 1.1em; line-height: 1.1; }
  .today :is(.rain-start, .rain-end, .rain-note) { font-size: clamp(11px, 4.2cqi, min(15px, var(--line) * .24)); }
  .today .hours .forecast-cell { gap: clamp(2px, var(--line) * .09, 9px); }
  .today .hours time { font-size: clamp(9px, 3.8cqi, min(15px, var(--line) * .24)); }
  .today .hours strong { font-size: clamp(10px, 4.3cqi, min(17px, var(--line) * .28)); }
  .today .hours svg {
    --hour-icon: min(17cqi, clamp(29px, var(--line) * .62, 48px));
    inline-size: min(100%, var(--hour-icon));
    block-size: var(--hour-icon);
  }
  .week:not(:has(h2)) .days, .today .days {
    --space: var(--line, 50cqh);
    --cell: calc(100cqi / var(--forecast-count));
    --daily-icon: clamp(17px, min(var(--cell) * .74, var(--space) * .69), 49px);
    --daily-font: clamp(9px, min(var(--cell) * .34, var(--space) * .28), 18px);
    --daily-gap: clamp(1px, var(--space) * .06, 5px);
  }
  @container (max-width: 290px) {
    .today :is(.rain-start, .rain-end) { display: none; }
    .content.today .rain-window { grid-template-columns: minmax(0, 1fr); }
    .today .rain-note { font-size: 11px; }
  }
  /* A name above a single row leaves room for the status and the track. */
  @container (max-height: 48px) {
    .today .rain-ticks { display: none; }
    .content.today .vigilance { grid-template-columns: auto minmax(0, 1fr); }
    .content.today :is(.vigilance-status, .phenomenon) { min-block-size: 24px; }
    .content.today .vigilance-status { font-size: 11px; }
  }
  @container (max-height: 48px) and (max-width: 280px) {
    .today .vigilance-status span {
      position: absolute;
      clip-path: inset(50%);
      inline-size: 1px;
      block-size: 1px;
      overflow: hidden;
    }
  }
  @container (max-height: 48px) and (max-width: 420px) {
    .content.today .rain-data:has(.rain-warning) { gap: 1px; }
    .content.today .rain-note:has(.rain-warning) { font-size: 10px; line-height: 1; }
    .content.today .rain-warning { font-size: 9px; }
    .content.today .rain-data:has(.rain-warning) .rain-track { block-size: 7px; }
  }
  @container (max-width: 420px) {
    .today .rain-data:has(.rain-warning) .rain-ticks { display: none; }
    .rain-warning { white-space: nowrap; }
  }
  @container (max-width: 195px) {
    .today .hours time { font-size: 8px; }
    .today .hours strong { font-size: 9px; }
    .today .hours .forecast-cell { gap: 4px; }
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
    --condition-size: min(52px, 19cqi, var(--line) * .86);
    inline-size: min(100%, var(--condition-size));
    block-size: var(--condition-size);
    stroke-width: 1.55;
  }
  .today-current .condition strong {
    font-size: clamp(10px, 5.2cqi, 24px);
    line-height: 1.15;
    overflow-wrap: anywhere;
  }
  .today-current [data-long-condition] .condition svg { --condition-size: min(36px, 18cqi); }
  .today-current [data-long-condition] .condition strong { font-size: clamp(9px, 3.3cqi, 16px); }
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
    font-size: clamp(17px, 10.3cqi, 47px);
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
  .today .vigilance {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    align-content: center;
    gap: 0 clamp(7px, 2.8cqi, 14px);
    padding: 0;
  }
  .today .vigilance-status { min-block-size: 28px; font-size: clamp(12px, 3.3cqi, 15px); font-weight: 680; }
  .today .vigilance-status svg { inline-size: 17px; block-size: 17px; }
  .today [data-level="green"] { --level: var(--ink); }
  .today[data-light-theme] [data-level="yellow"] { --level: #735700; }
  .today[data-light-theme] [data-level="orange"] { --level: #9a3e06; }
  .today[data-light-theme] [data-level="red"] { --level: #a41631; }
  .today .phenomena { gap: 0; }
  .today .phenomenon {
    min-block-size: 32px;
    color: var(--level, var(--muted));
    background: transparent;
    border: 0;
  }
  .today .phenomenon svg { inline-size: min(clamp(16px, 6cqi, 23px), 96%); block-size: clamp(16px, 6cqi, 23px); }
  @container (max-width: 365px) {
    .today .vigilance { grid-template-columns: minmax(0, 1fr); }
    .today .vigilance-status { min-block-size: 22px; justify-self: center; }
    .today .phenomenon { min-block-size: 24px; }
  }
  @container (max-width: 195px) {
    .today-current .condition strong { font-size: clamp(9px, 6.5cqi, 11px); }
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
  [data-text-size] .content {
    font-size: var(--noctis-text-size);
    overflow-wrap: anywhere;
  }
  [data-text-size] .content:not(.today) { padding-block: 4px; }
  [data-text-size] h2 { font-size: min(1.15em, max(14px, 7cqi)); }
  [data-text-size] .content :is(.status, .vigilance-status) { font-size: 1em; }
  [data-text-size] .content :is(.rain-start, .rain-end, .rain-note) { font-size: min(1em, 7cqi, max(11px, var(--line, 100cqh) * .29)); }
  [data-text-size] .rain-note { text-wrap: balance; }
  [data-text-size] .rain-note small { font-size: min(.83em, 6cqi); }
  [data-text-size] .content.rain { gap: 3px; }
  [data-text-size] .rain:has(h2) .rain-track { block-size: 15px; }
  [data-text-size] .content .rain-ticks { font-size: min(.8em, 4.5cqi); min-block-size: 1.15em; line-height: 1.15; }
  [data-text-size] :is(.days, .hours) {
    min-block-size: max-content;
    font-size: min(1em, max(11px, calc(35cqi / var(--forecast-count))));
  }
  [data-text-size] .content.week { gap: 2px; }
  [data-text-size] .days li { padding: 0 1px; }
  [data-text-size] .week:has(h2) .days { --daily-icon: clamp(17px, 60px - 2.2em, 27px); }
  [data-text-size] :is(.days, .hours) .forecast-cell { gap: 1px; white-space: nowrap; }
  [data-text-size] :is(.days, .hours) .forecast-cell strong { font-size: 1em; }
  [data-text-size] :is(.days, .hours) .forecast-cell :is(time, small) {
    overflow: visible;
    font-size: .83em;
  }
  [data-text-size] .today-current { min-block-size: 80px; }
  [data-text-size] .hours .forecast-cell { min-block-size: 66px; align-content: center; }
  [data-text-size] .today-group { grid-template-columns: minmax(0, 1fr); }
  [data-text-size] .condition strong { font-size: min(1.45em, 5cqi); }
  [data-text-size] .today-current small { font-size: min(.87em, 3.8cqi); white-space: normal; }
  [data-text-size] .outdoor-reading .reading-value { font-size: min(2.8em, 9.5cqi); }
  [data-text-size] .provider-reading .reading-value { font-size: min(1em, 4.2cqi); }
  [data-text-size] .pressure .reading-value { font-size: min(1.16em, 4.5cqi); }
  .content.today:has(.test) { padding-block-start: 14px; }
  @container (min-width: 366px) {
    [data-text-size] .vigilance { grid-template-columns: fit-content(56%) minmax(0, 1fr); }
  }
  @container (max-width: 245px) {
    [data-text-size] .rain-window { grid-template-columns: minmax(0, 1fr) minmax(0, 2.6fr) minmax(0, 1fr); }
    [data-text-size] :is(.rain-start, .rain-end) { font-size: min(1em, 6cqi); }
    [data-text-size] .vigilance-status { font-size: min(1em, 9cqi); }
    [data-text-size] .condition strong { font-size: min(1.45em, 10px); }
    [data-text-size] .today-current small { font-size: min(.87em, 9px); }
    [data-text-size] .outdoor-reading .reading-value { font-size: min(2.8em, 17px); }
    [data-text-size] :is(.provider-reading, .pressure) .reading-value { font-size: min(1em, 10px); }
  }

  /* Keep the relative sizes of main conditions, forecasts and secondary pictograms. */
  [data-icon-size] .content :is(.condition, .hours, .days, .heading, .vigilance-status, .phenomenon) svg {
    inline-size: min(var(--weather-icon-size), 95%);
    block-size: var(--weather-icon-size);
  }
  [data-icon-size] .today-current .condition svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 52 / 24), 13cqi, 57px);
  }
  [data-icon-size] .today .hours svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 35 / 24), 12cqi, 44px);
  }
  [data-icon-size] .days svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 27 / 24), 12cqi, 31px);
  }
  [data-icon-size] .rain .heading svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 26 / 24), 15cqi, 35px);
  }
  [data-icon-size] .today .vigilance-status svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 17 / 24), 10cqi, 24px);
  }
  [data-icon-size] .today .phenomenon svg {
    --weather-icon-size: min(calc(var(--noctis-icon-size) * 23 / 24), 10cqi, 28px);
  }
`, rt = 6e4, lc = [10, 20, 30, 40, 50], dc = { daily: 1, hourly: 2 }, si = (i) => `${100 * i / 60}%`, hc = [...ut.today, ...ut.rain];
function Va(i, e) {
  const t = i?.attributes[e];
  return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
class aa extends X {
  static styles = cc;
  static getConfigElement() {
    return document.createElement(un);
  }
  config = {};
  homeAssistant;
  formats = Ua();
  localeKey = "";
  blocks = hn(void 0);
  forecasts = {};
  subscriptions = /* @__PURE__ */ new Map();
  rainSource;
  timer;
  setConfig(e) {
    this.config = N(e) ? e : {}, this.blocks = this.kind === "today" ? hn(this.config.blocks) : [this.kind], this.style.setProperty("--weather-rows", String(this.getCardSize())), this.syncForecast(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e;
    const t = [e?.locale?.language, e?.locale?.time_format, e?.locale?.time_zone, e?.config?.time_zone].join("|");
    t !== this.localeKey && (this.formats = Ua(e), this.localeKey = t), this.syncForecast(), this.requestUpdate();
  }
  getGridOptions() {
    return {
      columns: Te[this.kind].columns,
      rows: this.getCardSize(),
      min_columns: 6,
      min_rows: this.kind === "today" ? 1 : 2
    };
  }
  getCardSize() {
    return this.kind === "today" ? Vn(this.blocks) : Te[this.kind].rows;
  }
  connectedCallback() {
    super.connectedCallback(), this.syncForecast(), this.refresh(), this.ownerDocument.addEventListener("visibilitychange", this.refresh);
  }
  disconnectedCallback() {
    for (const e of this.subscriptions.keys()) this.clearForecast(e);
    this.ownerDocument.removeEventListener("visibilitychange", this.refresh), window.clearTimeout(this.timer?.id), this.timer = void 0, super.disconnectedCallback();
  }
  refresh = () => this.requestUpdate();
  willUpdate() {
    if (!this.isConnected) return;
    const e = this.blocks.includes("rain");
    this.rainSource = e ? this.source("rain_entity") : void 0;
    const t = this.blocks.includes("hourly") || this.blocks.includes("week"), n = this.rainSource?.attributes.forecast_time_ref, a = typeof n == "string" ? Date.parse(n) : 0, s = Date.now(), o = (c) => s + rt - (s - c) % rt, r = Math.min(
      t ? o(0) : 1 / 0,
      e ? o(Number.isFinite(a) ? a % rt : 0) : 1 / 0
    );
    this.timer?.at !== r && (window.clearTimeout(this.timer?.id), this.timer = Number.isFinite(r) ? { at: r, id: window.setTimeout(() => {
      this.timer = void 0, this.refresh();
    }, r - s) } : void 0);
  }
  get testMode() {
    return this.kind === "today" && this.config.weather_test === !0;
  }
  source(e) {
    const t = hc.find((n) => n.field === e)?.role;
    return t ? A(this.homeAssistant?.states, ta(this.homeAssistant, this.config, e, t)) : void 0;
  }
  clearForecast(e) {
    this.subscriptions.get(e)?.release(), this.subscriptions.delete(e), delete this.forecasts[e];
  }
  syncForecast() {
    if (!this.isConnected || this.kind === "rain") return;
    const e = this.source("weather_entity"), t = this.homeAssistant?.connection, n = Ke(e?.attributes.supported_features) ?? 0;
    for (const a of ["hourly", "daily"]) {
      if (!(a === "daily" ? this.blocks.includes("week") : this.blocks.includes("hourly") && !this.testMode) || !e || !(n & dc[a]) || !Gr(t)) {
        this.clearForecast(a);
        continue;
      }
      const o = this.subscriptions.get(a);
      if (o?.connection === t && o.entity === e.entity_id || (this.clearForecast(a), this.homeAssistant?.connected === !1)) continue;
      const r = Zr(t, e.entity_id, a, (c) => {
        this.forecasts[a] = c, this.requestUpdate();
      });
      this.subscriptions.set(a, { entity: e.entity_id, connection: t, release: r });
    }
  }
  action(e, t, n, a, s) {
    return n ? u`<button type="button" class=${t} aria-label=${ot(a)}
      title=${ot(a)} data-level=${ot(s)} @click=${() => Fe(this, n.entity_id)}>${e}</button>` : u`<span class=${t} title=${ot(a)} data-level=${ot(s)}>${e}</span>`;
  }
  heading(e, t, n) {
    return u`<h2 title=${e}>${this.action(
      u`${t ? Et(t) : g}
      <span>${e}</span>`,
      "heading",
      n
    )}</h2>`;
  }
  reading(e, t, n, a, s) {
    const o = t === void 0 ? "—" : this.formats.number.format(t), r = t === void 0 ? "Indisponible" : `${o} ${n ?? ""}`.trim(), c = u`<strong class="reading-value"><span>${o}</span>
      ${t !== void 0 && n ? u`<span class="reading-unit">${n}</span>` : g}</strong>`, l = a === "provider-reading" ? u`<small>${e}</small>${c}` : c, h = `${e} · ${r}`;
    return s ? this.action(l, a, s, h) : u`<span class=${a} role="group" aria-label=${h} title=${h}>${l}</span>`;
  }
  compactTemperature(e, t) {
    const n = Ke(e);
    if (n === void 0) return "—";
    const a = !t || t.startsWith("°") ? "°" : t;
    return `${this.formats.number.format(n)}${a}`;
  }
  forecastStrip(e, t, n, a) {
    const s = e === "daily", o = s ? this.formats.weekday : this.formats.hour, r = s ? "Prévisions journalières" : "Prévisions horaires", c = !s || this.config.show_condition !== !1, l = !s || this.config.show_high !== !1, h = s && this.config.show_low !== !1, d = this.testMode && !s, p = W(t) && this.homeAssistant?.connected !== !1 ? this.forecasts[e] : void 0, m = d ? [
      { condition: "rainy", temperature: 12.7 },
      { condition: "rainy", temperature: 12.8 },
      { condition: "cloudy", temperature: 12.5 },
      { condition: "rainy", temperature: 12.1 },
      { condition: "partlycloudy", temperature: 11.6 }
    ].map((f, y) => ({ ...f, datetime: new Date((Math.floor(a / (60 * rt)) + y + 1) * 60 * rt).toISOString() })) : p, b = nc(m, e, a, this.formats.dateKey).slice(0, s ? qs(this.config.forecast_days) : 5);
    return b.length ? u`<ol class=${s ? "days" : "hours"} aria-label=${r} style=${V({
      "--forecast-count": String(s ? b.length : 5)
    })}>
      ${b.map(({ timestamp: f, item: y }) => {
      const w = Fa(y.condition, y.is_daytime === !1), x = o.format(f), k = this.compactTemperature(y.temperature, n), z = this.compactTemperature(y.templow, n), v = s ? this.formats.date.format(f) : x, $ = Ke(y.temperature), C = Ke(y.templow), S = [
        v,
        c ? w?.name : void 0,
        l && $ !== void 0 ? `${s ? "Maximum " : ""}${this.formats.number.format($)} ${n ?? ""}`.trim() : void 0,
        h && C !== void 0 ? `Minimum ${this.formats.number.format(C)} ${n ?? ""}`.trim() : void 0
      ].filter(Boolean).join(" · ");
      return u`<li>${this.action(
        u`<time datetime=${String(y.datetime)}>${x}</time>
          ${c ? Et(w?.scene, w?.name) : g}
          ${l ? u`<strong class="forecast-high">${k}</strong>` : g}
          ${h ? u`<small class="forecast-low">${z}</small>` : g}`,
        "forecast-cell",
        d ? void 0 : t,
        S
      )}</li>`;
    })}
    </ol>` : this.action(u`${r} indisponibles`, "status", t);
  }
  vigilance(e) {
    const t = this.homeAssistant?.connected === !1 ? void 0 : W(e), n = ia(t), a = Qr(t ? e?.attributes : void 0), s = n ? mn[n] : "Vigilance indisponible", o = (r) => r ? mn[r].split(" ")[1] : "niveau indisponible";
    return u`<div class="vigilance">
      ${this.action(
      u`${Et(n === "green" ? "vigilance-clear" : "vigilance")}<span>${s}</span>`,
      "vigilance-status",
      e,
      void 0,
      n
    )}
      <ul class="phenomena" aria-label="Phénomènes de vigilance">
        ${eo.map(({ icon: r, label: c }, l) => {
      const h = a[l];
      return u`<li>${this.action(
        u`${Et(r, e ? void 0 : c)}`,
        "phenomenon",
        e,
        `${c} · ${o(h)}`,
        h ?? "missing"
      )}</li>`;
    })}
      </ul>
    </div>`;
  }
  renderCurrent(e, t, n) {
    const a = this.testMode ? void 0 : this.source("outdoor_temperature_entity"), s = W(e) ? e?.attributes : void 0, o = this.testMode ? 1027.4 : ic(s?.pressure, s?.pressure_unit), r = t?.scene, c = t?.name ?? "Conditions indisponibles";
    return u`
      <header class="today-current">
        <div class="today-group" ?data-missing-condition=${r === void 0} ?data-long-condition=${c.length > 11}>
          ${this.action(u`${Et(r)}<strong>${c}</strong>`, "condition", e)}
        </div>
        <div class="today-group today-temperatures">
          ${this.reading(
      "Capteur extérieur",
      this.testMode ? 12.4 : Ke(W(a)),
      this.testMode ? "°C" : Va(a, "unit_of_measurement"),
      "outdoor-reading",
      a
    )}
          ${this.reading(
      "Météo-France",
      this.testMode ? 12.2 : Ke(s?.temperature),
      this.testMode || n === "°C" ? "°" : n,
      "provider-reading",
      e
    )}
        </div>
        <div class="today-group">
          ${this.reading("Pression", o, "hPa", "pressure", e)}
        </div>
      </header>
    `;
  }
  renderRain(e) {
    const t = this.rainSource, n = io(t?.state, t?.attributes, e), a = n.next, s = {
      dry: "Temps sec",
      rain: "",
      expired: "Prévision périmée",
      partial: "Prévision incomplète",
      unavailable: "Prévision indisponible"
    }[n.status], o = a && `${a.level ? Gi[a.level] : "Pluie prévue"}${a.minutes ? ` dans ${a.minutes} min` : " maintenant"}`, r = n.intervals.map(({ start: d, end: p, level: m }) => `${d}–${p} min : ${m === void 0 ? "données manquantes" : Gi[m]}`).join(", "), c = n.elapsed !== void 0 && n.elapsed >= 0 ? si(n.elapsed) : void 0, l = n.reference, h = (d, p, m) => {
      if (m === void 0) return u`<span class=${p} aria-label=${`${d} indisponible`}>—</span>`;
      const b = this.formats.hour.format(m);
      return u`<time class=${p} datetime=${new Date(m).toISOString()} aria-label=${`${d} ${b}`}>${b}</time>`;
    };
    return this.action(u`
      <span class="rain-window">
        ${h("Début de la prévision", "rain-start", l)}
        <span class="rain-note" aria-live="polite">${o || s}
          ${o && s ? u`<small class="rain-warning"> · ${s}</small>` : g}
        </span>
        ${h("Fin de la prévision", "rain-end", l === void 0 ? void 0 : l + 60 * rt)}
      </span>
      <span class="rain-track noctis-panel" role="img" aria-label=${r}>
        ${n.intervals.map(({ start: d, end: p, level: m }) => u`<span class="rain-segment"
          data-start=${d} data-end=${p} data-level=${m ?? "missing"}
          title=${`${d}–${p} min · ${m === void 0 ? "Données manquantes" : Gi[m]}`}
          style=${V({ "--start": si(d), "--end": si(p) })}></span>`)}
        ${c ? u`<span class="rain-now" title="Maintenant" style=${V({ "--now": c })}></span>` : g}
      </span>
      ${this.config.show_rain_ticks === !1 ? g : u`
        <span class="rain-ticks" aria-hidden="true">${lc.map((d) => u`<time datetime=${`PT${d}M`}
          style=${V({ "--start": si(d) })}>${d}</time>`)}</span>`}
    `, "rain-data", t);
  }
  renderBlock(e, t, n, a, s) {
    switch (e) {
      case "current":
        return this.renderCurrent(this.testMode ? void 0 : t, n, a);
      case "hourly":
        return this.forecastStrip("hourly", t, this.testMode ? "°C" : a, s);
      case "vigilance":
        return this.vigilance(this.source("vigilance_entity"));
      case "rain":
        return this.renderRain(s);
      case "week":
        return this.forecastStrip("daily", t, a, s);
    }
  }
  render() {
    const e = J(this.config.name), t = e ?? Te[this.kind].title, n = Date.now(), a = this.kind === "rain" ? void 0 : this.source("weather_entity"), s = Va(a, "temperature_unit") ?? this.homeAssistant?.config?.unit_system?.temperature, o = to(this.config.test_scene) ? this.config.test_scene : "rainy", r = this.testMode ? { scene: o, name: Hi[o] } : Fa(W(a), this.kind === "today" && W(this.source("sun_entity")) === "below_horizon"), c = this.kind === "rain", l = this.kind === "today" ? u`
      ${this.testMode && (this.blocks.includes("current") || this.blocks.includes("hourly")) ? u`<span class="test">Mode test</span>` : g}
      ${this.blocks.map((b) => u`<div data-block=${b} style=${V({ flexGrow: Qt[b].rows })}>
        ${this.renderBlock(b, a, r, s, n)}
      </div>`)}
    ` : u`
      ${this.config.show_title === !1 ? g : this.heading(t, c ? "rainy" : void 0, c ? this.rainSource : a)}
      ${c ? this.renderRain(n) : this.forecastStrip("daily", a, s, n)}
    `, { background_opacity: h, background_blur: d, text_size: p, icon_size: m } = this.config;
    return Le(
      t,
      u`
      ${this.kind === "today" ? ji(e) : g}
      <div class=${`content ${this.kind}`} data-scene=${ot(r?.scene)}
        ?data-light-theme=${this.homeAssistant?.themes?.darkMode === !1}>${l}</div>`,
      h,
      d,
      p,
      m
    );
  }
}
class uc extends aa {
  kind = "today";
  static getStubConfig() {
    return { type: `custom:${Te.today.tag}` };
  }
}
class pc extends aa {
  kind = "rain";
  static getStubConfig() {
    return { type: `custom:${Te.rain.tag}` };
  }
}
class mc extends aa {
  kind = "week";
  static getStubConfig() {
    return { type: `custom:${Te.week.tag}` };
  }
}
const Ga = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let a = e; a <= t; a++) n.set(i[a], a);
  return n;
}, pe = Li(class extends Ri {
  constructor(i) {
    if (super(i), i.type !== Ie.CHILD) throw Error("repeat() can only be used in text expressions");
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
    const a = Ur(i), { values: s, keys: o } = this.dt(e, t, n);
    if (!Array.isArray(a)) return this.ut = o, s;
    const r = this.ut ??= [], c = [];
    let l, h, d = 0, p = a.length - 1, m = 0, b = s.length - 1;
    for (; d <= p && m <= b; ) if (a[d] === null) d++;
    else if (a[p] === null) p--;
    else if (r[d] === o[m]) c[m] = Ge(a[d], s[m]), d++, m++;
    else if (r[p] === o[b]) c[b] = Ge(a[p], s[b]), p--, b--;
    else if (r[d] === o[b]) c[b] = Ge(a[d], s[b]), Mt(i, c[b + 1], a[d]), d++, b--;
    else if (r[p] === o[m]) c[m] = Ge(a[p], s[m]), Mt(i, a[d], a[p]), p--, m++;
    else if (l === void 0 && (l = Ga(o, m, b), h = Ga(r, d, p)), l.has(r[d])) if (l.has(r[p])) {
      const f = h.get(o[m]), y = f !== void 0 ? a[f] : null;
      if (y === null) {
        const w = Mt(i, a[d]);
        Ge(w, s[m]), c[m] = w;
      } else c[m] = Ge(y, s[m]), Mt(i, a[d], y), a[f] = null;
      m++;
    } else Vi(a[p]), p--;
    else Vi(a[d]), d++;
    for (; m <= b; ) {
      const f = Mt(i, c[b + 1]);
      Ge(f, s[m]), c[m++] = f;
    }
    for (; d <= p; ) {
      const f = a[d++];
      f !== null && Vi(f);
    }
    return this.ut = o, Xn(i, c), le;
  }
});
const Ai = Li(class extends Ri {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Xn(i), this.key = e), t;
  }
}), Zi = {
  sources: ["Appareils et capteurs", "Détection, choix manuels et sources alternatives"],
  display: ["À afficher", "Informations, libellés et ordre d’affichage"],
  appearance: ["Apparence", "Fond, flou et taille du texte"],
  actions: ["Actions", "Commandes et gestes"],
  advanced: ["Avancé", "Réglages fins et options de test"],
  openings: ["Ouvertures", "Capteurs, ordre et pictogrammes"],
  equipment: ["Éclairage et chauffage", "Appareils, affichage et commandes"]
};
class it {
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
  render({ essentials: e, ...t }, n = Object.keys(Zi)) {
    this.page !== "home" && !t[this.page] && (this.page = "home");
    const a = this.page, s = a === "home" ? void 0 : t[a];
    return u`<div class="noctis-editor">
      ${a !== "home" && s ? Ai(a, u`
        <section class="noctis-editor-page" data-editor-page=${a} aria-labelledby="noctis-page-title">
          <button type="button" class="noctis-editor-back" @click=${() => this.go("home")}>← Accueil</button>
          <h3 id="noctis-page-title">${"fields" in s && s.title ? s.title : Zi[a][0]}</h3>
          <div class="noctis-editor-fields">${"fields" in s ? s.fields : s}</div>
        </section>`) : u`
        <section class="noctis-editor-page" data-editor-page="home" aria-labelledby="noctis-page-title">
          <h3 id="noctis-page-title">Configuration essentielle</h3>
          <div class="noctis-editor-fields">${e}</div>
          <h3 id="noctis-editor-detail-title">Réglages détaillés</h3>
          <nav aria-labelledby="noctis-editor-detail-title">
            ${n.map((o) => {
      const r = t[o];
      if (!r) return g;
      const [c, l] = Zi[o];
      return u`<button type="button" data-editor-target=${o} aria-labelledby=${`noctis-link-${o}`}
                aria-describedby=${`noctis-summary-${o}`} @click=${() => this.go(o)}>
                <span><strong id=${`noctis-link-${o}`}>${"fields" in r && r.title ? r.title : c}</strong>
                  <small id=${`noctis-summary-${o}`}>${"summary" in r ? r.summary : l}</small></span>
                <span aria-hidden="true">›</span>
              </button>`;
    })}
          </nav>
          <small class="noctis-layout-note">Dimensions dans l’onglet Mise en page de Home Assistant.</small>
        </section>`}
    </div>`;
  }
}
const nt = F`
  :host { display: block; min-inline-size: 0; }
  .noctis-editor { container-type: inline-size; color: var(--primary-text-color, inherit); --editor-border: var(--divider-color, #64748b); --editor-focus: var(--primary-color, #9ecbff); min-inline-size: 0; }
  .noctis-editor-page, .noctis-editor-fields, .noctis-editor nav { display: grid; gap: 8px; min-inline-size: 0; }
  .noctis-editor-page, .noctis-editor-fields { grid-template-columns: minmax(0, 1fr); overflow-wrap: anywhere; }
  .noctis-editor-page { padding: 6px 2px 10px; }
  .noctis-editor nav { grid-template-columns: repeat(auto-fit, minmax(min(100%, 174px), 1fr)); }
  .noctis-editor nav button:only-child { grid-column: 1 / -1; }
  .noctis-layout-note { margin-block-start: 4px; }
  .noctis-editor :is(summary, button, select, input:not([type=checkbox]), textarea, label:has(input[type=checkbox])) {
    min-block-size: 44px; box-sizing: border-box;
  }
  .noctis-editor :is(summary, button, label:has(input[type=checkbox]), input:is([type=range],[type=checkbox])) {
    cursor: pointer; touch-action: manipulation;
  }
  .noctis-editor summary { align-content: center; }
  .noctis-editor label:has(input[type=checkbox]):not(.category-toggle) {
    display: flex; align-items: center; gap: 8px;
  }
  .noctis-editor label:not(.category-toggle) > input[type=checkbox] {
    width: 18px; height: 18px; flex: none; accent-color: var(--editor-focus); margin: 0;
  }
  .noctis-editor label:has(select) { display: grid; gap: 4px; }
  .noctis-editor :is(select, textarea, input:not([type=checkbox],[type=range],[type=color])) {
    inline-size: 100%; max-inline-size: 100%; padding: 8px; border: 1px solid var(--editor-border);
    border-radius: 6px; background: var(--card-background-color); color: var(--primary-text-color); font: inherit;
  }
  .noctis-editor input[type=range] { margin: 0; padding: 0; accent-color: var(--editor-focus); }
  .noctis-editor :is(fieldset, .noctis-source, .noctis-appearance) { min-inline-size: 0; }
  .noctis-editor :is(button, select, textarea) { max-inline-size: 100%; }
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
  .noctis-source { display: grid; gap: 4px; min-inline-size: 0; }
  .noctis-appearance { display: grid; gap: 6px; }
  .noctis-appearance label { display: grid; grid-template-columns: minmax(0, 1fr) max-content; column-gap: 8px; }
  .noctis-appearance input { grid-column: 1; grid-row: 2; min-inline-size: 0; width: 100%; }
  .noctis-appearance output { grid-column: 2; grid-row: 2; align-self: center; font-variant-numeric: tabular-nums; }
  .noctis-appearance button { justify-self: start; }
`, gc = { show_condition: "Pictogrammes", show_high: "Températures maximales", show_low: "Températures minimales" };
function Za(i) {
  return io(i?.state, i?.attributes, Date.now()).status === "unavailable";
}
class fc extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [nt, F`
    .blocks { display: grid; }
    .block { display: grid; grid-template-columns: minmax(0, 1fr) 44px 44px; align-items: center;
      border-block-end: 1px solid var(--editor-border); padding-block: 3px; }
    .block small { display: block; }
    .block button { background: transparent; color: inherit; border: 0; font-size: 20px; }
    .block button:hover:enabled { background: var(--secondary-background-color); border-radius: 6px; }
    .block button:disabled { opacity: .3; cursor: default; }
    .block label:only-child { grid-column: 1 / -1; }
  `];
  navigation = new it(this);
  atypical = !1;
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Re(this, n);
  }
  checkbox(e, t, n) {
    return u`<label class="check"><input type="checkbox" data-field=${e} .checked=${n}
      @change=${(a) => this.updateConfig(e, a.currentTarget.checked)}>${t}</label>`;
  }
  weekOptions(e) {
    const t = qs(e.forecast_days);
    return u`<label>Nombre de jours <select data-field="forecast_days" @change=${(n) => this.updateConfig("forecast_days", Number(n.currentTarget.value))}>
      ${[1, 2, 3, 4, 5, 6, 7].map((n) => u`<option value=${n} ?selected=${n === t}>${n}</option>`)}
    </select></label>
    ${Object.entries(gc).map(([n, a]) => this.checkbox(n, a, e[n] !== !1))}`;
  }
  blockOptions(e) {
    const t = hn(e.blocks), n = [...t, ...br.filter((o) => !t.includes(o))], a = Vn(t), s = N(e.grid_options) ? e.grid_options.rows : void 0;
    return u`
      <strong aria-live="polite">${a} ${a === 1 ? "ligne recommandée" : "lignes recommandées"}</strong>
      ${typeof s == "number" && s !== a ? u`<small>Hauteur fixée à ${s}
        ${s === 1 ? "ligne" : "lignes"} dans Mise en page.${s < a ? " Le contenu peut défiler." : ""}</small>` : g}
      <div class="blocks">
        ${pe(n, (o) => o, (o, r) => {
      const { label: c, rows: l } = Qt[o], h = t.includes(o), d = async (p) => {
        const m = [...t];
        m.splice(r, 1), m.splice(r + p, 0, o), this.updateConfig("blocks", m), await this.updateComplete;
        const b = this.renderRoot.querySelector(`[data-block="${o}"]`);
        (b?.querySelector(`[data-step="${p}"]:enabled`) ?? b?.querySelector("button:enabled"))?.focus();
      };
      return u`<div class="block" data-block=${o}>
            <label><input type="checkbox" .checked=${h} ?disabled=${h && t.length === 1}
              @change=${() => this.updateConfig("blocks", h ? t.filter((p) => p !== o) : [...t, o])}>
              <span>${c}<small>${l === 1 ? "1 ligne" : "2 lignes"}</small></span>
            </label>
            ${h ? [-1, 1].map((p) => u`
              <button type="button" data-step=${p} aria-label=${`${p < 0 ? "Monter" : "Descendre"} ${c}`}
                ?disabled=${r + p < 0 || r + p >= t.length}
                @click=${() => d(p)}>${p < 0 ? "↑" : "↓"}</button>`) : g}
          </div>`;
    })}
      </div>
      ${t.length === 1 ? u`<small>Gardez au moins un bloc visible.</small>` : g}
      ${t.includes("rain") ? this.checkbox("show_rain_ticks", "Afficher les repères en minutes", e.show_rain_ticks !== !1) : g}
      ${t.includes("week") ? u`<strong>Prévisions de la semaine</strong>${this.weekOptions(e)}` : g}
    `;
  }
  render() {
    const e = this.config, t = e && Object.keys(Te).find((c) => e.type === `custom:${Te[c].tag}`);
    if (!e || !t) return g;
    const n = to(e.test_scene) ? e.test_scene : "rainy", [a, s] = t === "today" ? [ut.today.slice(0, 2), [...ut.today.slice(2), ...ut.rain]] : [ut[t], []], o = t === "rain" ? Za : void 0, r = ({ field: c, label: l, role: h }) => Ot(
      this.hass,
      e,
      c,
      h,
      l,
      this.atypical,
      (d) => this.updateConfig(c, d),
      h === "rain" ? Za : void 0
    );
    return this.navigation.render({
      essentials: u`
        ${je(e.name, (c) => this.updateConfig("name", c))}
        ${a.map(r)}
        ${t !== "today" ? u`<label><input type="checkbox" role="switch" data-field="show_title"
          .checked=${e.show_title !== !1} @change=${(c) => this.updateConfig("show_title", c.currentTarget.checked)}>Afficher le titre</label>` : g}
        ${t === "week" ? this.weekOptions(e) : t === "rain" ? this.checkbox("show_rain_ticks", "Afficher les repères en minutes", e.show_rain_ticks !== !1) : e.weather_test === !0 ? u`<small role="status">Simulation active. Ouvrez Simulation météo pour revenir aux données réelles.</small>` : g}`,
      display: t === "today" ? {
        title: "Blocs à afficher",
        summary: "Visibilité, ordre et prévisions",
        fields: this.blockOptions(e)
      } : void 0,
      sources: {
        title: t === "today" ? "Soleil, vigilance et pluie" : "Détection et filtres",
        summary: t === "today" ? "Capteurs, détection et filtres" : "Sources automatiques ou atypiques",
        fields: u`
        ${s.map(r)}
        ${Qs(
          e,
          this.atypical,
          (c) => this.updateConfig("automatic_sources", c),
          (c) => {
            this.atypical = c, this.requestUpdate();
          }
        )}
        ${Xs(this.hass, e, a, o)}
      `
      },
      appearance: { summary: "Opacité, flou, texte et icônes", fields: tt(e, (c, l) => this.updateConfig(c, l), !0) },
      advanced: t === "today" ? { title: "Simulation météo", summary: "Essayer une condition fictive", fields: u`
        ${this.checkbox("weather_test", "Simuler les conditions météo", e.weather_test === !0)}
        ${e.weather_test === !0 ? u`
          <label>Condition météo de test <select data-field="test_scene" @change=${(c) => this.updateConfig("test_scene", c.currentTarget.value)}>
            ${Object.entries(Hi).map(([c, l]) => u`<option value=${c} ?selected=${c === n}>${l}</option>`)}
          </select></label>
          <small>La simulation reste active après enregistrement. Seules les conditions et les prévisions horaires sont simulées.</small>
        ` : g}
      ` } : void 0
    });
  }
}
const xt = "noctis-header-card", fn = "noctis-header-card-editor";
function bn(i) {
  return i === "yellow" ? "yellow" : "orange";
}
function bc(i, e) {
  const t = Bt(e, i, "weather_alert_entity", "vigilance"), n = W(A(e?.states, t)), a = ia(n), s = bn(i.weather_alert_threshold);
  if (!(!t || !a || La[a] < La[s]))
    return { entity: t, level: a, message: mn[a], icon: "mdi:alert-outline" };
}
const Ka = [
  { key: "temperature_entity", label: "Température intérieure", role: "temperature" },
  { key: "humidity_entity", label: "Humidité intérieure", role: "humidity" },
  { key: "power_entity", label: "Puissance électrique", role: "power" },
  { key: "alarm_entity", label: "Alarme", role: "alarm" }
];
function Bt(i, e, t, n) {
  return ta(i, { ...e, automatic_sources: e.automatic_sources === !0 }, t, n);
}
const vc = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function Ci(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function vn(i) {
  return typeof i == "string" && /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(i) ? i : void 0;
}
function yc(i, e) {
  const t = `${e ?? ""} ${i}`;
  return /courrier|mailbox|(?:^|_)mail(?:_|\s)|lettre/i.test(t) ? "mdi:mailbox-outline" : /lave.linge|s.che.linge|buanderie|washer|dryer|lessive/i.test(t) ? "mdi:washing-machine" : /portail|gate/i.test(t) ? "mdi:gate" : /imprimante|printer/i.test(t) ? "mdi:printer-outline" : "mdi:bell-outline";
}
function sa(i) {
  const e = N(i) ? i : {}, t = e.entity_id ?? e.entity, n = Array.isArray(t) && t.length === 1 ? t[0] : t, a = typeof n == "string" && n.trim() || void 0;
  if (e.condition === "numeric_state") {
    const r = Object.hasOwn(e, "above") ? "above" : "below", c = e[r];
    return { entity: a, operator: r, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const s = Object.hasOwn(e, "state_not") ? "state_not" : "state", o = e[s];
  return { entity: a, operator: s, value: typeof o == "string" ? o : "" };
}
function xc(i, e) {
  const t = i.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(i, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((d) => Object.hasOwn(i, d)).length !== 1) return !1;
  const { entity: a, operator: s, value: o } = sa(i);
  if (!o.trim()) return !1;
  const r = A(e?.states, a);
  if (s === "state") return r?.state === o;
  const c = W(r);
  if (c === void 0) return !1;
  if (s === "state_not") return c !== o;
  const l = Ci(c), h = Ci(o);
  return l === void 0 || h === void 0 ? !1 : s === "above" ? l > h : l < h;
}
function wc(i, e) {
  return Array.isArray(i) ? i.flatMap((t) => {
    if (!N(t) || typeof t.message != "string" || !N(t.condition)) return [];
    const n = t.message.trim();
    return n && xc(t.condition, e) ? [{
      message: n,
      icon: vn(t.icon) ?? yc(n, sa(t.condition).entity)
    }] : [];
  }) : [];
}
const oa = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function fi(i, e) {
  const t = i.profile ?? "custom", [, n, a] = oa[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? a] : [n, a];
}
function oo(i, e) {
  return na(e)[i];
}
function ro(i, e, t) {
  const n = fi(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((a) => Number((a * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((a) => Number((a + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function $c(i, e, t, n, a) {
  const s = Number(t), o = ro(i, e, n);
  if (!(!t.trim() || !Number.isFinite(s) || !o))
    return oo(e, a)[s < o[0] - 1e-9 ? 0 : s > o[1] + 1e-9 ? 2 : 1];
}
function _c(i, e, t, n) {
  const a = ro(i, e, t.unit);
  if (!a) return;
  const [s, o] = a.map((h, d) => h < t.lo - 1e-9 || !d && h <= t.lo + 1e-9 ? 1 : h > t.hi + 1e-9 || d && h >= t.hi - 1e-9 ? 0 : 0.5 - (h - t.middle) / t.range * 0.68), [r, c, l] = oo(e, n);
  return [{ offset: o, color: l }, { offset: o, color: c }, { offset: s, color: c }, { offset: s, color: r }];
}
const co = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, lo = { card: "Toute la carte", indicators: "Derrière les informations" }, ho = { overlay: "Superposées", split: "Haut et bas" };
function uo(i, e, t) {
  return i === !1 && !0;
}
function kc(i) {
  const { temperature: e, humidityAccent: t } = na(i);
  return { temperature: e[1], humidity: t };
}
function zc(i) {
  if (i !== void 0) {
    if (!N(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(co, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(oa, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(lo, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(ho, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function po(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function mo(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function Ac(i, e, t, n, a) {
  const s = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (h, d, p) => `${(Number(d) * e / 1e3).toFixed(2)} ${(Number(p) * t / 100).toFixed(2)}`), [o, r] = s.slice(s.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: s, x: o, y: r };
  const c = a.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const h of s.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", h);
    const d = c.getTotalLength(), p = Math.min(120, Math.floor(d / 8));
    if (!p) {
      l.push(h);
      continue;
    }
    for (let m = 0; m < p; m++) {
      const b = c.getPointAtLength((m + 0.5) * d / p);
      l.push(mo(b.x, b.y, 1.35));
    }
  }
  return { trace: l.join(""), x: o, y: r };
}
function Cc(i, e, t, n, a, s) {
  const o = n * 36e5, r = t - o, c = [];
  let l = [], h = -1 / 0;
  for (const y of i) {
    if (!N(y) || typeof y.lu != "number" || !Number.isFinite(y.lu)) return "";
    const w = y.lu * 1e3;
    if (w <= h || w > t + 1) return "";
    h = w;
    const x = typeof y.s == "string" && y.s.trim() ? Number(y.s) : NaN;
    if (!Number.isFinite(x) || !N(y.a) || y.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || c.push(l), w <= r && (l.length = 0), l.push([Math.max(r, w), x]);
  }
  l.length && l.at(-1)[1] === a && h < t && l.push([t, a]);
  const d = c.filter((y) => y.length > 1).slice(-48);
  if (!d.length) return "";
  let p = 1 / 0, m = -1 / 0;
  for (const y of d) for (const [, w] of y)
    p = Math.min(p, w), m = Math.max(m, w);
  const b = Math.max(m - p, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  s?.({ middle: (p + m) / 2, range: b, unit: e, lo: p, hi: m });
  const f = Math.floor(144 / d.length);
  return d.map((y) => {
    const w = Math.min(y.length, f), x = Array.from({ length: w }, (v, $) => {
      const [C, S] = y[Math.round($ * (y.length - 1) / (w - 1))], _ = Math.round((C - r) / o * 1e4) / 10, T = Math.round(500 - (S - (p + m) / 2) / b * 680) / 10;
      return { x: _, y: T };
    }), k = (v) => {
      const $ = x[v], C = x[v + 1];
      return $ && C && $.x < C.x ? (C.y - $.y) / (C.x - $.x) : 0;
    }, z = (v) => {
      const $ = k(v - 1), C = k(v);
      return $ * C > 0 ? Math.sign($) * Math.min(Math.abs($), Math.abs(C)) : 0;
    };
    return x.map(({ x: v, y: $ }, C) => {
      if (!C) return `M${v} ${$}`;
      const S = x[C - 1], _ = (v - S.x) / 3;
      return `C${(S.x + _).toFixed(2)} ${(S.y + _ * z(C - 1)).toFixed(2)} ${(v - _).toFixed(2)} ${($ - _ * z(C)).toFixed(2)} ${v} ${$}`;
    }).join("");
  }).join("");
}
const Ui = 6e4, Sc = 120 * Ui, Si = 5 * Ui, go = 5 * Ui, yn = 1440 * Ui, Ya = /* @__PURE__ */ new WeakMap();
function Ja(i, e) {
  let t = Ya.get(i);
  t || Ya.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function bi(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return N(e) && e.readyState === 1 ? e : void 0;
}
function Xa(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), a = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(a <= i.gap)) {
    i.gap = a, i.reads.clear();
    for (const s of i.listeners) s();
  }
}
function Mc(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const a = [];
  let s = [];
  const o = Math.ceil(i.length / 2048);
  let r = !1, c = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const h = i[l];
    if (!N(h) || typeof h.lu != "number" || !Number.isFinite(h.lu)) return { points: [], baseline: [] };
    const d = h.lu * 1e3;
    if (d <= c || d > t + 1) return { points: [], baseline: [] };
    if (c = d, d <= n) continue;
    N(h.a) && h.a.unit_of_measurement === e && Ae(h.s) !== void 0 ? d <= t - Si ? s[0] = h : s.push(h) : (s = [], r = !0), (!l || l % o === 0 || l === i.length - 1) && (a.push(r ? { lu: h.lu } : h), r = !1);
  }
  return { points: a, baseline: s };
}
function Tc(i, e) {
  const { id: t, unit: n, sensor: { reads: a, gap: s } } = i, o = a.get(n), r = o && o.transport === e && o.gap === s && o.expires > Date.now() ? o : void 0, c = r?.end ?? Date.now(), l = i.hours || 2;
  if (r && (!r.started || r.hours >= l))
    return r.hours = Math.max(l, r.hours), r;
  let h = 1 / 0;
  const d = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!p.readers || i.sensor.gap !== s || bi(i.session) !== e)
      return a.get(n) === p && (r && r.expires > Date.now() ? a.set(n, r) : a.delete(n)), { points: [], baseline: [] };
    p.started = !0;
    const m = p.hours * 36e5, b = c - (r?.hours ?? 0) * 36e5, f = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(c - m).toISOString(),
      end_time: new Date(b).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), y = N(f) ? A(f, t) : void 0, w = Mc(Array.isArray(y) ? y : [], n, b, s);
    if (!r) return w;
    const x = await r.entries;
    if (!x.points.length) {
      const $ = w.points.filter((C) => N(C) && typeof C.lu == "number" && C.lu < b / 1e3);
      return $.length && $.push({ lu: b / 1e3 }), { points: $, baseline: [] };
    }
    const k = x.points[0], z = N(k) && typeof k.lu == "number" ? k.lu : b / 1e3, v = w.points.filter(($) => N($) && typeof $.lu == "number" && $.lu < Math.min(z, b / 1e3));
    return z * 1e3 > b + 1 && v.push({ lu: b / 1e3 }), { points: v.concat(x.points), baseline: x.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((m) => (h = Date.now() + go, p.started && setTimeout(() => {
    a.get(n) === p && a.delete(n);
  }, Math.max(0, p.expires - Date.now())), m)), p = {
    transport: e,
    gap: s,
    end: c,
    hours: l,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return r?.expires ?? h;
    },
    entries: d,
    deadline: r?.deadline ?? d.then(() => h),
    paths: /* @__PURE__ */ new Map()
  };
  return a.set(n, p), p;
}
function Ae(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Ec(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function fo(i, e, t, n = NaN) {
  const a = Number.isFinite(n) && n <= i && e === t;
  return i + (a ? yn : Sc);
}
function qc(i, e, t, n, a) {
  let s, o = -1 / 0;
  for (const l of i) {
    if (!N(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const h = l.lu * 1e3;
    if (h > n || h <= o) return;
    o = h;
    const d = N(l.a) && l.a.unit_of_measurement === e ? Ae(l.s) : void 0;
    (d === void 0 || h <= n - Si) && (s = n <= fo(h, d, t, a) ? d : void 0);
  }
  if (s === void 0) return;
  const r = t - s, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < c ? "steady" : r > 0 ? "up" : "down";
}
class Mi {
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
    const s = A(e?.states, t), o = s?.attributes.unit_of_measurement, r = this.source, c = e?.callWS, l = e?.connection ?? c, h = l && bi(l), d = !!c && e?.connected !== !1 && !!h;
    if (r) {
      const p = A(e?.states, r.id), m = p?.attributes.unit_of_measurement, b = (d || p) && Ae(W(p)) === void 0, f = (d || typeof m == "string") && m !== r.unit;
      (b || f) && Xa(r.sensor, b ? p?.last_changed ?? p?.last_updated : p?.last_updated);
    } else l && t && s && Ae(W(s)) === void 0 && Xa(Ja(l, t), s.last_changed ?? s.last_updated);
    if (!t || !e || !l || !h || !d || typeof o != "string" || !o || Ae(W(s)) === void 0) {
      this.reset(), this.publish(void 0, t ? d ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== o || r.session !== l || r.transport !== h || r.hours !== n || r.trend !== a) {
      this.reset();
      const p = Ja(l, t), m = { id: t, unit: o, session: l, transport: h, sensor: p, hass: e, hours: n, trend: a, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, p.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const p = r.hass.states?.[t] !== s;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const m = Date.parse(s?.last_updated ?? s?.last_changed ?? "");
        if (m > r.sensor.gap || !Number.isFinite(m) && p) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const m = Date.parse(s?.last_changed ?? s?.last_updated ?? "");
        (!Number.isFinite(m) || m <= r.read.end) && this.updatePath(r);
      }
      p && a && this.updateDirection(r);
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
    const t = bi(e.session);
    if (!t) return;
    const n = Tc(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((s) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, s - Date.now())));
    });
    const a = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== bi(e.session))) {
      if (a.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * go) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = a, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const a = e.sensor.gap, s = e.hass.states?.[e.id], o = t.points.at(-1), r = Date.parse(s?.last_changed ?? s?.last_updated ?? ""), c = N(o) && typeof o.lu == "number" && r <= o.lu * 1e3 + 1 && Ae(o.s) === Ae(W(s));
    e.extended = c;
    const l = `${e.hours}:${c}:${a}:${e.unit}`;
    if (!n.paths.has(l)) {
      const p = a === -1 / 0 ? t.points : t.points.filter((f) => N(f) && typeof f.lu == "number" && f.lu * 1e3 > a);
      let m;
      const b = Cc(
        p,
        e.unit,
        n.end,
        e.hours,
        c ? Ae(W(s)) : void 0,
        (f) => {
          m = f;
        }
      );
      n.paths.set(l, { path: b, scale: m });
    }
    const { path: h, scale: d } = n.paths.get(l);
    (h !== this.path || d !== this.scale) && (this.path = h, this.scale = d, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = A(e.hass.states, e.id), n = Ae(W(t));
    if (!e.batch) return;
    const a = t?.last_changed ?? t?.last_updated, s = t?.last_updated ?? t?.last_changed, o = Date.parse(a ?? ""), r = Ec(a, o), c = Date.parse(s ?? ""), l = Date.now(), h = c < l - yn, d = o > l || c > l || o > c || a !== void 0 && !Number.isFinite(o) || s !== void 0 && !Number.isFinite(c), p = e.sensor.gap, m = e.batch.baseline;
    let b = 0, f = m.length;
    for (; b < f; ) {
      const S = Math.floor((b + f) / 2), _ = m[S];
      N(_) && typeof _.lu == "number" && _.lu * 1e3 <= l - Si ? b = S + 1 : f = S;
    }
    const y = m[b - 1], w = N(y) && typeof y.lu == "number" ? y.lu * 1e3 : -1 / 0, x = n !== void 0 && !h && !d && !(c <= p), k = !x || w <= p ? void 0 : qc([y], e.unit, n, l, r);
    this.publish(k, k ? "" : h ? "Mesure périmée." : d ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const z = m[b], v = N(z) && typeof z.lu == "number" ? z.lu * 1e3 + Si : 1 / 0, $ = k && n !== void 0 && N(y) ? Math.floor(fo(w, Ae(y.s), n, r)) + 1 : 1 / 0, C = Math.min(v, $, Number.isFinite(c) ? c + yn + 1 : 1 / 0);
    x && C > l && Number.isFinite(C) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(C - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const Oc = /* @__PURE__ */ new Map([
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
function Nc(i, e) {
  const [t, n = "0"] = String(i).split("e");
  return +`${t}e${Number(n) + e}`;
}
function Qa(i) {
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
function Dc(i, e) {
  if (typeof e != "string" || i?.connected === !1) return;
  const t = A(i?.states, e), n = W(t);
  if (t?.attributes.unit_of_measurement !== "%" || !n || !/^\d+(?:\.\d+)?$/.test(n.trim())) return;
  const a = Number(n);
  return a <= 100 ? a : void 0;
}
function Ki(i) {
  if (typeof i == "string")
    switch (i.trim().toLowerCase().replace(/\s+/g, "_")) {
      case "charging":
        return !0;
      case "discharging":
      case "not_charging":
      case "unplugged":
      case "full":
        return !1;
    }
}
function Ic(i, e, t) {
  if (i?.connected === !1) return;
  const n = He(t);
  if (n) {
    const r = A(i?.states, n), c = W(r);
    if (n.startsWith("input_boolean.") || n.startsWith("binary_sensor.")) {
      const l = r?.attributes.device_class ?? A(i?.entities, n)?.device_class;
      if (l && l !== "battery_charging") return;
      if (c === "on") return !0;
      if (c === "off") return !1;
    }
    return Ki(c);
  }
  const a = A(i?.states, He(e));
  if (!W(a)) return;
  const s = a?.attributes;
  return Ki(s?.battery_state) ?? Ki(s?.battery_status) ?? [s?.battery_charging, s?.is_charging, s?.charging].find((r) => typeof r == "boolean");
}
function Pc(i, e, t, n, a) {
  const s = A(i?.states, typeof e == "string" ? e : void 0), o = Ci(W(s));
  if (o === void 0) return;
  const r = s?.attributes.unit_of_measurement, c = typeof r == "string" && r.trim() ? r.trim() : n, l = a ? Oc.get(c) : void 0, h = l ? Nc(o, l) : o;
  return Number.isFinite(h) ? {
    value: (a ?? t).format(h),
    unit: l === void 0 ? c : "W"
  } : void 0;
}
const jc = {
  night: { label: "Nuit", icon: "mdi:shield-moon-outline" },
  armed: { label: "Normale", icon: "mdi:shield-check-outline" },
  disarmed: { label: "Désactivée", icon: "mdi:shield-off-outline" },
  triggered: { label: "Déclenchée", icon: "mdi:shield-alert-outline" },
  pending: { label: "Transition", icon: "mdi:shield-sync-outline" },
  unavailable: { label: "Indisponible", icon: "mdi:shield-question-outline" }
};
function Lc(i, e) {
  const t = W(A(i?.states, typeof e == "string" ? e : void 0));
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
  return { status: n, ...jc[n] };
}
const xn = "alarm_control_panel", Rc = 350, Fc = 550, Hc = 10, Wt = {
  none: { label: "Aucune action" },
  arm_night: { label: "Armer en mode nuit", state: "armed_night", feature: 4 },
  disarm: { label: "Désarmer", state: "disarmed", feature: 0 },
  arm_away: { label: "Armer en mode normal", state: "armed_away", feature: 2 },
  arm_home: { label: "Armer en mode présence", state: "armed_home", feature: 1 },
  arm_vacation: { label: "Armer en mode vacances", state: "armed_vacation", feature: 32 },
  arm_custom_bypass: { label: "Armer en mode personnalisé", state: "armed_custom_bypass", feature: 16 }
}, Vt = {
  tap: { label: "Appui simple", defaultAction: "arm_night" },
  double_tap: { label: "Double appui", defaultAction: "disarm" },
  hold: { label: "Maintien", defaultAction: "arm_away" }
};
function wn(i, e) {
  if (i === void 0 || N(i) && !Object.hasOwn(i, e))
    return Vt[e].defaultAction;
  const t = N(i) ? i[e] : void 0;
  return typeof t == "string" && Object.hasOwn(Wt, t) ? t : "none";
}
function bo(i) {
  for (let e = i; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function Yi(i, e) {
  const t = e.alarm_entity;
  if (typeof t != "string" || !/^alarm_control_panel\.[a-z0-9_]+$/.test(t)) return;
  const n = A(i?.states, t);
  return n?.entity_id === t ? n : void 0;
}
function es(i, e, t) {
  if (!e || !i?.callService || i.connected === !1) return !1;
  const n = W(e), { feature: a, state: s } = Wt[t], o = e.attributes.supported_features, r = i.services?.[xn];
  return !n || n === s || A(r, `alarm_${t}`) == null ? !1 : n === "triggered" || n === "pending" ? t === "disarm" : n !== "disarmed" && !Object.values(Wt).some((c) => "state" in c && c.state === n) ? !1 : a === 0 || typeof o == "number" && Number.isInteger(o) && o >= 0 && (o & a) !== 0;
}
function Uc(i, e) {
  const { code_format: t, code_arm_required: n } = i.attributes;
  return e === "disarm" ? t != null : n === !0 || t != null && n !== !1;
}
function Ji(i, e) {
  return i.id === e.id && i.state === e.state && i.changed === e.changed && i.connection === e.connection && i.config === e.config && i.services === e.services && i.features === e.features && i.codeFormat === e.codeFormat && i.codeArmRequired === e.codeArmRequired;
}
class Bc {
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
    (!t || !Ji(e, t)) && this.cancel();
  }
  cancelPending() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  blocked(e) {
    return e || !this.host.isConnected || this.host.ownerDocument.hidden || bo(this.host);
  }
  ticket(e, t = Yi(e.hass, e.config)) {
    const { hass: n, config: a, readOnly: s } = e, o = n?.services?.[xn];
    if (!(this.blocked(s) || this.sending || !t || !W(t) || !n?.callService || n.connected === !1 || !o))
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
    this.cancelPending(), !(!n || a && (a.input !== e || !Ji(a.ticket, n))) && (this.press = { ticket: n, input: e, started: performance.now(), double: a !== void 0, origin: t });
  }
  finish(e) {
    const t = this.press;
    if (this.press = void 0, !(!t || t.input !== e))
      if (performance.now() - t.started >= Fc)
        this.run("hold", t.ticket);
      else if (t.double)
        this.run("double_tap", t.ticket);
      else {
        const { ticket: n } = t;
        this.pending = { ticket: n, input: e, timer: setTimeout(() => {
          this.pending = void 0, this.run("tap", n);
        }, Rc) };
      }
  }
  async run(e, t) {
    const n = this.context(), a = Yi(n.hass, n.config), s = this.ticket(n, a), { hass: o, config: r } = n, c = wn(r.alarm_actions, e);
    if (!(!s || !a || !o?.callService || !Ji(s, t) || c === "none" || !es(o, a, c))) {
      if (Uc(a, c)) {
        Fe(this.host, s.id);
        return;
      }
      this.sending = !0;
      try {
        await o.callService(xn, `alarm_${c}`, {}, { entity_id: s.id }, !0);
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
    t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > Hc && this.cancel();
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
    const e = this.context(), { hass: t, config: n } = e, a = Yi(t, n), s = Lc(t, a?.entity_id ?? Bt(t, n, "alarm_entity", "alarm")), o = Object.keys(Vt).flatMap((l) => {
      const h = wn(n.alarm_actions, l);
      return h !== "none" && es(t, a, h) ? [`${Vt[l].label} : ${Wt[h].label}`] : [];
    }), r = !this.blocked(e.readOnly) && o.length > 0, c = `Somfy · ${s.label}`;
    return u`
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
const Wc = F`
  :host {
    --header-row: var(--row-height, var(--ha-section-grid-row-height, 56px));
    --header-gap: var(--row-gap, var(--ha-section-grid-row-gap, 8px));
    --noctis-intrinsic-height: calc(3 * var(--header-row) + 2 * var(--header-gap));
    --header-text: var(--noctis-text);
    --header-label: var(--noctis-muted);
    --header-divider: var(--divider-color, var(--noctis-border));
    color: var(--header-text);
    font-family: var(--primary-font-family, system-ui, sans-serif);
  }

  /* The Lovelace slot also reserves the space beside and above the banner.
     Only the banner and the individual active notices have surfaces. */
  ha-card, .viewport {
    border: 0;
    border-radius: 0;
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
    box-sizing: border-box;
    container: banner / size;
    block-size: var(--header-banner-size);
    border: var(--ha-card-border-width, 1px) solid var(--noctis-border);
    border-radius: var(--noctis-radius);
  }

  ha-card[data-background-opacity] .banner {
    border-color: color-mix(in srgb, var(--noctis-border) var(--noctis-background-opacity), transparent);
  }

  .header-layout { ${ao} }
  .header-layout[data-light-ink] { ${so} }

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
    font-size: clamp(10px, calc(var(--noctis-text-size, 16px) * .8125), 14px);
    line-height: 1;
    color: var(--header-label);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .battery[data-low] { color: #ffc568; }
  .header-layout[data-light-ink] .battery[data-low] { color: #915100; }

  .battery-charging {
    --mdc-icon-size: 1em;
    position: absolute;
    inset-inline-start: calc(100% + 2px);
    inset-block-start: 50%;
    transform: translateY(-50%);
    inline-size: var(--mdc-icon-size);
    block-size: var(--mdc-icon-size);
    line-height: 0;
  }
  ha-card[data-icon-size] .battery-charging {
    --mdc-icon-size: min(calc(var(--noctis-icon-size) * .3), 1.25em);
  }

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
  ha-card[data-icon-size] .temperature-trend {
    --mdc-icon-size: min(calc(var(--noctis-icon-size) * .52), .68em);
  }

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

  .header-layout[data-light-ink] .alarm { --status-color: #445664; }
  .header-layout[data-light-ink] .alarm[data-status="night"] { --status-color: #725334; }
  .header-layout[data-light-ink] .alarm[data-status="armed"] { --status-color: #914909; }
  .header-layout[data-light-ink] .alarm[data-status="pending"] { --status-color: #854d14; }
  .header-layout[data-light-ink] .alarm[data-status="triggered"] { --status-color: #982c39; }
  .header-layout[data-light-ink] .alarm[data-status="unavailable"] { --status-color: #627186; }

  .alarm ha-icon {
    --header-alarm-icon: clamp(42px, 8.1cqi, 64px);
    --header-alarm-icon-max: 64px;
    --mdc-icon-size: var(--header-alarm-icon);
  }
  ha-card[data-icon-size] .alarm ha-icon {
    --mdc-icon-size: min(var(--noctis-icon-size), var(--header-alarm-icon-max));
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
    border-radius: 6px;
    color: var(--header-text);
  }

  ha-card[data-icon-size] .notice {
    --mdc-icon-size: min(calc(var(--noctis-icon-size) * .56), 44cqi);
  }
  .header-layout[data-light-ink] .notice[data-weather-level="yellow"] { color: #795c00; }
  .header-layout[data-light-ink] .notice[data-weather-level="orange"] { color: #984400; }
  .header-layout[data-light-ink] .notice[data-weather-level="red"] { color: #a42831; }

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
    .alarm ha-icon { --header-alarm-icon: 42px; --header-alarm-icon-max: 42px; }
  }

  @container banner (max-width: 255px) {
    .band-content { padding-inline: 5px; }
  }

  @container banner (max-width: 210px) {
    .band-content { grid-template-columns: minmax(0, 1fr) 32px; }
    .clock { gap: 2px; }
    .date { font-size: 12px; }
    .battery { font-size: min(12px, var(--noctis-text-size, 12px)); }
    time { font-size: 22px; }
    .alarm-button { min-inline-size: 32px; }
    .alarm ha-icon { --header-alarm-icon: 31px; --header-alarm-icon-max: 31px; }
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
`, ts = 6e4, Vc = {
  up: { icon: "mdi:arrow-top-right", label: "Tendance en hausse" },
  down: { icon: "mdi:arrow-bottom-right", label: "Tendance en baisse" },
  steady: { icon: "mdi:arrow-right", label: "Tendance stable" }
}, Gc = [
  { key: "temperature_entity", label: "Intérieur", tone: "temperature", unit: "°C" },
  { key: "humidity_entity", label: "Humidité", tone: "humidity", unit: "%" },
  { key: "power_entity", label: "Puissance électrique", tone: "power", unit: "" }
];
function Zc(i, e, t) {
  const n = i.replace(/\p{Decimal_Number}/gu, "").length;
  return (i.length - n) * 0.59 + n * 0.34 + e.length * 0.4 + (e ? 0.14 : 0) + (t ? 0.8 : 0);
}
class Kc extends X {
  static styles = [Be, Gs, Wc];
  static properties = { editMode: { attribute: !1 }, preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(fn);
  }
  static getStubConfig() {
    return { type: `custom:${xt}`, automatic_sources: !0 };
  }
  config = {};
  homeAssistant;
  formats = Qa(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new Mi(() => this.requestUpdate());
  headerAlarm = new Bc(this, () => ({
    hass: this.homeAssistant,
    config: this.config,
    readOnly: this.inEditor()
  }));
  setConfig(e) {
    this.headerAlarm.cancel(), this.config = N(e) ? e : {}, this.syncTemperatureTrend(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e, this.headerAlarm.update();
    const t = e?.locale, n = [t?.language, t?.time_format, t?.time_zone, e?.config?.time_zone].join("|");
    this.localeKey !== n && (this.formats = Qa(e), this.localeKey = n), this.syncTemperatureTrend(), this.requestUpdate();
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
    return this.editMode === !0 || this.preview === !0 || bo(this);
  }
  openMetric(e) {
    !this.inEditor() && A(this.homeAssistant?.states, e) && Fe(this, e);
  }
  syncTemperatureTrend() {
    if (!this.isConnected) return;
    const e = Bt(this.homeAssistant, this.config, "temperature_entity", "temperature");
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
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, ts - Date.now() % ts);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), n = this.homeAssistant, a = this.inEditor(), s = Dc(n, this.config.battery_entity), o = s === void 0 ? void 0 : Ic(n, this.config.battery_entity, this.config.battery_charging_entity), r = o === void 0 ? void 0 : o ? "En charge" : "Pas en charge", c = wc(this.config.notifications, n), l = bc(this.config, n), h = c.length + +!!l, d = this.config.grid_options, p = N(d) && typeof d.columns == "number" && Number.isFinite(d.columns) ? d.columns : void 0, m = N(d) && d.rows === 4, b = J(this.config.name);
    return Le(b ?? "Noctis En-tête", u`
      ${ji(b)}
      <div class="header-layout" ?data-tall=${m} ?data-light-ink=${n?.themes?.darkMode === !1}
        style=${V({ "--header-card-columns": p })}>
      <header class="banner noctis-panel">
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: f, value: y }) => f === "dayPeriod" ? u`<span class="period">${y}</span>` : y
    )}</time>
            <span class="date" title=${t}>${t}</span>
            ${s === void 0 ? g : u`
              <span class="battery" ?data-low=${s < 20} title=${r ?? g}>
                <span class="visually-hidden">Batterie </span><span class="battery-value">${this.formats.measure.format(s)} %</span>
                ${r ? u`<span class="visually-hidden"> · ${r}</span>` : g}
                ${o ? u`<ha-icon class="battery-charging" .icon=${"mdi:lightning-bolt"} aria-hidden="true"></ha-icon>` : g}
              </span>`}
          </div>
          <dl class="metrics">
            ${Gc.map(({ key: f, label: y, tone: w, unit: x }) => {
      const k = w === "temperature" ? this.formats.temperature : this.formats.measure, z = Bt(n, this.config, f, w), v = !a && z && A(n?.states, z), $ = Pc(
        n,
        z,
        k,
        w === "temperature" ? n?.config?.unit_system?.temperature ?? x : x,
        w === "power" ? this.formats.watts : void 0
      ), C = w === "temperature" && $ ? this.temperatureTrend.direction : void 0, S = C ? Vc[C] : void 0, _ = $ ? Zc($.value, $.unit, !!S) : 1;
      return u`
                <div class="metric" data-tone=${w}>
                  <dt class="visually-hidden">${y}</dt>
                  <dd style=${V({ "--reading-width": _ })}
                    title=${$ ? `${$.value} ${$.unit}`.trim() : "Indisponible"}>
                    ${$ ? u`<span class="value">${$.value}</span>${$.unit ? u`<small>${$.unit}</small>` : g}` : u`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${S ? u`<ha-icon class="temperature-trend" data-trend=${C}
                      .icon=${S.icon} title=${S.label} aria-hidden="true"></ha-icon>` : g}
                    ${S ? u`<span class="visually-hidden">${S.label}</span>` : g}
                    ${v && z ? u`<button type="button" class="metric-hit" aria-label=${`Détails : ${y}`}
                      @click=${() => this.openMetric(z)}></button>` : g}
                  </dd>
                </div>`;
    })}
          </dl>
          ${this.headerAlarm.render()}
        </div>
      </header>
      <div class="notice-region" aria-live="polite">
        ${h ? u`
          <ul class="notices" aria-label="Notifications" tabindex="0">
            ${c.map(({ icon: f, message: y }) => u`<li class="notice noctis-panel" title=${y}>
              <ha-icon .icon=${f} aria-hidden="true"></ha-icon><span class="visually-hidden">${y}</span></li>`)}
            ${l ? u`<li class="notice noctis-panel" data-weather-level=${l.level} title=${l.message}>
              ${a ? u`
                <ha-icon .icon=${l.icon} aria-hidden="true"></ha-icon>
                <span class="visually-hidden">${l.message}</span>
              ` : u`<button type="button" class="weather-notice" aria-label=${l.message}
                @click=${() => {
      this.inEditor() || Fe(this, l.entity);
    }}>
                <ha-icon .icon=${l.icon} aria-hidden="true"></ha-icon>
              </button>`}
            </li>` : g}
          </ul>` : g}
      </div>
      </div>
    `, this.config.background_opacity, this.config.background_blur, this.config.text_size, this.config.icon_size);
  }
}
function Yc(i, e) {
  return u`
    <section class="alarm-settings" aria-label="Commandes de l’alarme">
      <div class="fields">
        ${Object.keys(Vt).map((t) => u`
          <label>${Vt[t].label}
            <select data-field=${`alarm-${t}`} @change=${(n) => {
    const a = n.currentTarget.value;
    e({ ...N(i) ? i : {}, [t]: a });
  }}>
              ${Object.entries(Wt).map(([n, { label: a }]) => u`
                <option value=${n} ?selected=${n === wn(i, t)}>${a}</option>`)}
            </select>
          </label>`)}
      </div>
      <small>Au clavier, utilisez Entrée ou Espace. Si un code est demandé, la fiche Home Assistant s’ouvre.</small>
    </section>`;
}
class Jc extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [nt, F`
    :host { display: grid; gap: 16px; }
    .fields, .notice-config, .weather-notice-config { display: grid; gap: 8px; }
    .notice-config, .weather-notice-config {
      border: 1px solid var(--divider-color);
      border-radius: 8px;
      padding: 12px;
      margin-block: 8px;
    }
    label { display: grid; gap: 4px; }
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
  navigation = new it(this);
  atypical = !1;
  constructor() {
    super(), this.config = { type: `custom:${xt}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Re(this, n);
  }
  get notifications() {
    const e = this.config.notifications;
    return Array.isArray(e) ? e.filter(N) : [];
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
        [n]: s ? Ci(a) ?? "" : a
      }
    });
  }
  entityPicker(e, t, n, a, s) {
    return ve(
      this.hass,
      e,
      t,
      { entity: s ? { filter: [{ domain: s }] } : {} },
      n,
      (o) => a(typeof o == "string" && o || void 0)
    );
  }
  renderNotification(e, t) {
    const { entity: n, operator: a, value: s } = sa(e.condition);
    return u`
      <div class="notice-config">
        <label>Message
          <input type="text" data-field="message" .value=${typeof e.message == "string" ? e.message : ""}
            @change=${(o) => this.updateNotification(t, { message: o.currentTarget.value })}>
        </label>
        <ha-selector data-field="icon" .hass=${this.hass} .label=${"Icône de notification"}
          .selector=${{ icon: {} }} .value=${vn(e.icon)}
          @value-changed=${(o) => {
      o.stopPropagation(), this.updateNotification(t, { icon: vn(o.detail.value) });
    }}></ha-selector>
        ${this.entityPicker("entity", "Entité de la condition", n, (o) => this.setCondition(t, o, a, s))}
        <label>Condition
          <select data-field="operator" .value=${a} @change=${(o) => {
      this.setCondition(t, n, o.currentTarget.value, "");
    }}>
            ${Object.entries(vc).map(([o, r]) => u`<option value=${o} ?selected=${o === a}>${r}</option>`)}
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
      essentials: u`
        ${je(e.name, (t) => this.updateConfig("name", t))}
        ${Ka.filter(({ role: t }) => t !== "alarm").map(({ key: t, label: n, role: a }) => Ot(this.hass, e, t, a, n, this.atypical, (s) => this.updateConfig(t, s)))}
        ${Ot(
        this.hass,
        { ...e, automatic_sources: !1 },
        "battery_entity",
        "battery",
        "Batterie de la tablette (%)",
        this.atypical,
        (t) => this.updateConfig("battery_entity", t)
      )}
        <div class="noctis-source">
          ${ve(
        this.hass,
        "battery_charging_entity",
        "Charge de la batterie",
        { entity: { filter: [{ domain: ["sensor", "binary_sensor", "input_boolean"] }] } },
        He(e.battery_charging_entity),
        (t) => this.updateConfig("battery_charging_entity", He(t))
      )}
          <small>Choisissez une entité qui détecte la charge. Champ vide : lecture des attributs de la batterie.</small>
        </div>`,
      sources: { title: "Vigilance et détection", summary: "Capteur météo, seuil et filtres", fields: u`
        ${Ot(
        this.hass,
        e,
        "weather_alert_entity",
        "vigilance",
        "Vigilance météo",
        this.atypical,
        (t) => this.updateConfig("weather_alert_entity", t)
      )}
        ${Bt(this.hass, e, "weather_alert_entity", "vigilance") ? u`
          <label>Afficher la vigilance à partir du niveau
            <select data-field="weather_alert_threshold" .value=${ee(bn(e.weather_alert_threshold))}
              @change=${(t) => this.updateConfig(
        "weather_alert_threshold",
        bn(t.currentTarget.value)
      )}>
              <option value="orange">Orange</option>
              <option value="yellow">Jaune</option>
            </select>
          </label>` : g}
        ${Qs(
        e,
        this.atypical,
        (t) => this.updateConfig("automatic_sources", t),
        (t) => {
          this.atypical = t, this.requestUpdate();
        }
      )}
        ${Xs(this.hass, e, Ka.filter(({ role: t }) => t !== "alarm").map(({ key: t, label: n, role: a }) => ({ field: t, label: n, role: a })))}
      ` },
      display: { title: "Notifications", summary: "Messages, icônes et conditions", fields: u`
        ${this.notifications.map((t, n) => this.renderNotification(t, n))}
        <div class="notice-config">
          <button type="button" @click=${() => this.updateNotification(this.notifications.length, {
        message: "",
        condition: { condition: "state", state: "on" }
      })}>Ajouter une notification</button>
        </div>
      ` },
      appearance: tt(e, (t, n) => this.updateConfig(t, n)),
      actions: { title: "Alarme", summary: "Entité et gestes de commande", fields: u`
        ${Ot(
        this.hass,
        e,
        "alarm_entity",
        "alarm",
        "Alarme",
        this.atypical,
        (t) => this.updateConfig("alarm_entity", t)
      )}
        ${typeof e.alarm_entity == "string" && /^alarm_control_panel\.[a-z0-9_]+$/.test(e.alarm_entity) ? Yc(e.alarm_actions, (t) => this.updateConfig("alarm_actions", t)) : u`<small>Choisissez une alarme pour configurer ses commandes. La détection automatique permet seulement de lire son état.</small>`}
      ` }
    }, ["actions", "display", "sources", "appearance"]);
  }
}
const wt = "noctis-laundry-card", $n = "noctis-laundry-card-editor", at = ["wash", "rinse", "spin", "dry"], ra = [...at, "running", "paused", "ready", "finished", "unload"], Ti = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, _n = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, vo = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, Xc = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, kn = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, yo = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, xo = { dark: "Neutre foncé", light: "Neutre clair" }, wo = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function Ee(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const zn = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, $o = new Map(ra.flatMap(
  (i) => zn[i].map((e) => [e, i])
));
function Qc(i) {
  const e = Ee(i);
  return e === void 0 ? void 0 : $o.get(e);
}
function ct(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!N(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function el(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return $o;
  if (!N(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, a] of Object.entries(i)) {
    const s = ra.find((o) => o === n);
    if (!s || !Array.isArray(a))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const o of a) {
      const r = Ee(o);
      if (!r || t.has(r))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(r, s);
    }
  }
  return t;
}
function is(i, e) {
  if (!N(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = ct(i.remaining, `${e}.remaining`), n = ct(i.unload, `${e}.unload`), a = ct(i.door, `${e}.door`);
  if (a && (!a.entity.startsWith("binary_sensor.") || a.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const s = N(i.remaining) ? i.remaining.format : void 0, o = Dt(kn, s, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: ct(i.status, `${e}.status`),
    phase: ct(i.phase, `${e}.phase`),
    unload: n,
    door: a,
    unloadMode: Dt(wo, i.unload_mode, n ? "signal" : a ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: o },
    estimatedEnd: ct(i.estimated_end, `${e}.estimated_end`),
    states: el(i.states, `${e}.states`)
  };
}
function Dt(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function vt(i) {
  if (!N(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(vo), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    name: i.name,
    washer: is(i.washer ?? {}, "washer"),
    dryer: is(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: Dt(Xc, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    backgroundOpacity: Qn(i.background_opacity),
    backgroundBlur: i.background_blur,
    textSize: i.text_size,
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || Ti.ready,
    infoPosition: Dt(yo, i.info_position, "auto", "info_position"),
    finish: Dt(xo, i.finish, "dark", "finish")
  };
}
const oi = 6e4, tl = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, il = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function qe(i, e) {
  const t = A(i, e?.entity), n = W(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? A(t?.attributes, e.attribute) : n;
}
function Ei(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function ti(i, e) {
  const t = A(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? A(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const s = t?.attributes.unit_of_measurement, o = typeof s == "string" ? A(tl, s.trim()) : void 0;
    if (o) return o;
  }
  const n = qe(i?.states, e);
  if (Number.isFinite(Ei(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function nl(i, e) {
  if (e === "clock") {
    const a = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!a || a[1] && Number(a[2]) >= 60) return;
    const s = Number(a[1] ?? 0) * 60 + Number(a[2]) + Number(a[3]) / 60;
    return Number.isSafeInteger(Math.ceil(s)) ? s : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * il[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function al(i, e, t) {
  const n = Ei(qe(i?.states, e));
  return n > t ? n : void 0;
}
function sl(i, e, t, n) {
  const a = qe(i?.states, e), s = e.format === "auto" ? ti(i, e) : e.format;
  if (!s) return {};
  if (s !== "timestamp") {
    const c = nl(a, s);
    if (c === void 0) return {};
    const l = A(i?.states, e.entity), h = JSON.stringify([e.entity, e.attribute, s]), d = n?.duration?.key === h ? n.duration : void 0, p = Ei(e.attribute ? l?.last_updated : l?.last_changed), m = d?.minutes === c;
    let b = p;
    m && (e.attribute || !Number.isFinite(p)) && Number.isFinite(d.measuredAt) && (b = d.measuredAt), !Number.isFinite(b) && d && !m && (b = t), n && (n.duration = { key: h, minutes: c, measuredAt: b });
    const f = b + c * oi;
    return {
      minutes: Math.ceil(c),
      end: b <= t && f > t && Number.isFinite(new Date(f).getTime()) ? f : void 0
    };
  }
  const o = Ei(a);
  if (!Number.isFinite(o)) return { isTimestamp: !0 };
  const r = Math.max(0, o - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(r / oi),
    end: r ? o : void 0,
    refreshIn: r ? r % oi || oi : void 0
  };
}
function ol(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, a = e?.locale?.time_format, s = a === "12" || a !== "24" && new Intl.DateTimeFormat(a === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, o = new Intl.DateTimeFormat(t, {
    hour: s ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: s ? "h12" : "h23",
    timeZone: n
  }), r = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), c = o.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: r.format(i) };
}
const rl = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, cl = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, ll = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, dl = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, Xi = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, ri = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, Qi = /\b(?:cycle|programme?|program|laundry job)\b/, en = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, hl = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, ns = /\b(?:last|previous|derniere|dernier|debut|start)\b/, tn = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, ul = /\b(?:door|porte|contact)\b/, nn = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, pl = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, ml = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function It(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function ci(i, e) {
  return e.some((t) => {
    const n = It(t);
    return rl.test(n) || !dl.test(n) && (i === "washer" ? cl : ll).test(n);
  });
}
function _o(i, e) {
  const t = A(i?.entities, e), a = A(i?.states, e)?.attributes ?? {}, s = e.split(".", 1)[0], o = [e.slice(s.length + 1), t?.name, t?.translation_key, a.friendly_name];
  return { entry: t, attributes: a, domain: s, name: o };
}
function An(i, e) {
  const { entry: t, attributes: n, domain: a, name: s } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(a)) return !1;
  const o = s.map(It).join(" "), r = Object.keys(n).map(It), c = n.device_class ?? t?.device_class;
  if (i === "door")
    return a === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const l = Array.isArray(n.options) && n.options.some((h) => pl.test(It(h)));
  return i === "estimated_end" ? a === "sensor" && hl.test(o) && !ns.test(o) && !nn.test(o) : i === "remaining" ? r.some((h) => en.test(h)) ? !0 : nn.test(o) ? !1 : en.test(o) || a === "timer" && Qi.test(o) || (c === "duration" || c === "timestamp" || ml.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(o) && !ns.test(o) : i === "unload" ? r.some((h) => tn.test(h)) || tn.test(o) : nn.test(o) || en.test(o) || tn.test(o) ? !1 : i === "phase" ? l || ri.test(o) || r.some((h) => ri.test(h)) || Qi.test(o) && Xi.test(o) && a === "sensor" : l || Xi.test(o) || ri.test(o) || Qi.test(o) || r.some((h) => ri.test(h) || Xi.test(h));
}
function Pt(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((h) => ({ id: h, ..._o(i, h) })), a = new Set(n.filter(({ entry: h, name: d }) => h?.device_id && ci(e, d)).map(({ entry: h }) => h.device_id)), s = Object.entries(i?.devices ?? {}).flatMap(([h, d]) => !d || d.entry_type === "service" ? [] : !a.has(h) && !ci(e, [d.name_by_user, d.name, d.model, d.model_id]) ? [] : [h]), o = new Set(s), r = ({ entry: h, name: d }) => t ? h?.device_id === t : h?.device_id ? o.has(h.device_id) : ci(e, d), c = n.filter(r), l = () => {
    const h = A(i?.devices, t)?.area_id;
    return n.filter((d) => {
      if (!An("door", d)) return !1;
      if (r(d)) return !0;
      const p = A(i?.devices, d.entry?.device_id), m = d.entry?.area_id || p?.area_id;
      return m ? m === h : [...d.name, p?.name_by_user, p?.name].some((b) => ul.test(It(b)) && ci(e, [b]));
    }).map(({ id: d }) => d);
  };
  return {
    devices: s,
    entities: (h) => h === "door" ? l() : c.filter((d) => An(h, d) && (h !== "estimated_end" || ti(i, { entity: d.id }) === "timestamp")).map(({ id: d }) => d)
  };
}
function gl(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((s) => {
    const o = A(i?.entities, s?.entity)?.device_id;
    return o ? [o] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const a = Object.entries(i?.entities ?? {}).flatMap(([s, o]) => o?.device_id === n && An("estimated_end", _o(i, s)) && ti(i, { entity: s }) === "timestamp" ? [{ entity: s }] : []);
  return a.length === 1 ? a[0] : void 0;
}
function jt(i) {
  return i === "running" || i === "paused" || at.some((e) => e === i);
}
function qi(i, e) {
  const t = Ee(e);
  return t ? i.states.get(t) : void 0;
}
function Xe(i, e) {
  const t = A(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
class fl {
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
    if ((this.scope !== c || this.connection !== t?.connection || !t || t.connected === !1) && this.reset(), this.scope = c, this.connection = t?.connection, jt(n)) {
      if (!jt(this.previous)) {
        const l = e.status?.attribute ? NaN : Xe(t?.states, e.status);
        this.activeSince = Number.isFinite(l) && l <= s ? l : s;
      }
      this.localEnd = void 0;
    } else n === "ready" && this.localEnd !== void 0 ? this.reset() : a === "unavailable" || n === "unavailable" ? this.activeSince = void 0 : n === "unload" && this.previous !== "unload" && this.activeSince !== void 0 && (this.localEnd = o !== void 0 && o >= this.activeSince && o <= s ? o : s, this.activeSince = void 0);
    if (this.previous = n, n === "unload")
      return this.localEnd ??= r, this.localEnd;
  }
}
function ko(i, e) {
  return Ee(qe(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function bl(i, e, t) {
  const n = qi(i, qe(e, i.status)), a = qi(i, qe(e, i.phase)), s = Xe(e, i.status), o = [
    n === "finished" || n === "unload" ? i.status : void 0,
    a === "finished" && (n !== "running" || Xe(e, i.phase) >= s) ? i.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [Xe(e, c)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && ko(e, i.unload) === "termine") {
    const c = Xe(e, i.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const r = o.filter((c) => Number.isFinite(c) && c <= t);
  return r.length ? Math.min(...r) : void 0;
}
function zo(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function vl(i, e) {
  const t = qi(i, qe(e, i.status));
  if (!t) return "unavailable";
  const n = qi(i, qe(e, i.phase)), a = t === "running" && n === "finished" && Xe(e, i.phase) >= Xe(e, i.status);
  if (t === "running" && !a)
    return at.find((o) => o === n) ?? "running";
  const s = a || t === "ready" && n === "finished" ? "finished" : t;
  if (s !== "ready" && s !== "unload" && s !== "finished") return s;
  if (i.unloadMode === "signal" && i.unload) {
    const o = ko(e, i.unload);
    return o === "on" || o === "termine" ? "unload" : o === "off" || o === "vide" ? "ready" : o === "en cours" ? s === "finished" ? "finished" : "running" : s === "finished" ? "finished" : "unavailable";
  }
  return s;
}
function yl(i, e, t = Date.now(), n) {
  const a = e?.connected === !1 ? "unavailable" : vl(i, e?.states);
  if (a === "unload" || a === "finished" && i.unloadMode === "door") {
    const h = bl(i, e?.states, t);
    if (a === "unload") return zo(h, t);
    if (h !== void 0) return { state: a, completedAt: h };
  }
  if (a !== "running" && !at.some((h) => h === a)) return { state: a };
  const s = i.remaining ? sl(e, i.remaining, t, n) : {}, o = i.estimatedEnd ?? (s.isTimestamp ? void 0 : gl(e, i)), r = al(e, o, t) ?? s.end, c = s.isTimestamp && s.minutes === 0 ? void 0 : s.minutes, l = Math.min(s.refreshIn ?? 1 / 0, r === void 0 ? 1 / 0 : r - t);
  return {
    state: a,
    ...c !== void 0 ? { minutes: c } : {},
    ...r !== void 0 ? { end: r } : {},
    ...Number.isFinite(l) ? { refreshIn: l } : {}
  };
}
function as(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const xl = F`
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
    color: var(--noctis-text);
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
  .info {
    grid-area: info;
    align-self: center;
    width: min(100%, 160px);
    min-width: 0;
    text-align: center;
  }
  /* The lateral panel is as tall as the filled rows. In stacked mode
     the phase and the timing rows have separate painted boxes. */
  ${ei(F`:is(.band:not([data-lateral]) :is(.reading, .timing > *),
    .band[data-lateral] .timing:not(:has(.duration-slot)) .end-slot)`)}
  .reading {
    margin: 0;
    padding: 2px 6px;
    border-radius: 9px;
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
  ${Vs(F`.band[data-lateral] .details`)}
  .band[data-lateral] .details {
    grid-area: details;
    display: grid;
    grid-template-rows: var(--phase-height) calc(2 * var(--time-height));
    align-self: center;
    width: min(100%, 112px);
    min-width: 0;
  }
  /* The painted panel follows the last filled row. The three layout rows stay reserved. */
  .band[data-lateral] .details::before, .band[data-lateral] .details::after {
    inset: 0 0 auto;
    height: var(--filled-height, var(--phase-height));
    border-radius: 9px;
  }
  .band[data-lateral] .details:has(.elapsed) {
    --filled-height: calc(var(--phase-height) + var(--time-height));
  }
  .band[data-lateral] .details:has(.duration-slot) {
    --filled-height: calc(var(--phase-height) + var(--remaining-height));
  }
  .band[data-lateral] .details:has(.end-slot):has(.duration-slot) { --filled-height: 100%; }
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

  /* Half-width Sections slots leave less than 75 px per machine on a phone. */
  @container (width < 300px) {
    .band section { padding:3px 2px; gap:1px; --time-height:16px; --below-height:32px; }
    .band .machine-name, ha-card[data-text-size] .band section .machine-name {
      padding-inline:1px; line-height:1.05; font-size:min(var(--title-size,15px),max(11px,5.5cqw));
    }
    .band .details .reading, ha-card[data-text-size] .band section .details .reading {
      padding:1px; font-size:min(var(--phase-size,15px),max(11px,5.6cqw)); line-height:1.05;
    }
    .band .details[data-long-phase] .reading { text-wrap:balance }
    .band .timing, ha-card[data-text-size] .band .timing { font-size:clamp(10px,4.7cqw,12px); }
    .band .timing .remaining, ha-card[data-text-size] .band .timing .remaining {
      font-size:min(var(--duration-size,15px),max(11px,5.9cqw));
    }
    .band .timing:not([data-visible]) { display:none }
    .band:not([data-lateral]) section:not(:has(.timing[data-visible])) { --below-height:0px; }
  }

  /* Fit the stacked layout below a card title in a two-row Sections slot. */
  @container (height <= 128px) {
    .noctis-title + .band[data-pictures]:not([data-lateral]) {
      --compact-time-line: 13px;
      --compact-time-rows: 0px;
      grid-auto-rows: minmax(min-content, 1fr);
      overflow: auto;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]):has(.timing[data-visible]) {
      --compact-time-rows: var(--compact-time-line);
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]):has(.timing .end-slot + .duration-slot) {
      --compact-time-rows: calc(2 * var(--compact-time-line));
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) section {
      grid-template: "name" max-content "picture" minmax(30px, 1fr) "info" max-content
        "timing" var(--compact-time-rows) / minmax(0, 1fr);
      min-block-size: min-content;
      row-gap: 1px;
      padding-block: 1px;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .machine-name {
      padding-block: 0;
      font-size: min(var(--title-size, 14px), 14px, max(11px, 5cqw));
      line-height: 1.05;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .reading {
      padding: 1px 3px;
      font-size: min(var(--phase-size, 14px), 14px, max(11px, 5cqw));
      line-height: 1.05;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing {
      grid-template-rows: var(--compact-time-line);
      grid-auto-rows: var(--compact-time-line);
      font-size: min(calc(var(--noctis-text-size, 15px) * .8), 12px, max(10px, 4.6cqw));
      line-height: var(--compact-time-line);
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing:not([data-visible]) { display: none; }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing:not(:has(.end-slot)) .duration-slot { grid-row: 1; }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing .remaining {
      font-size: min(var(--duration-size, 13px), 13px, max(11px, 5cqw));
    }
  }

  @container (height <= 128px) and (width >= 420px) {
    .noctis-title + .band[data-pictures]:not([data-lateral]):has(.timing[data-visible]) {
      --compact-time-rows: var(--compact-time-line);
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing:has(.end-slot):has(.duration-slot) {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 1px;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing:has(.end-slot) .duration-slot {
      grid-area: 1 / 2;
    }
    .noctis-title + .band[data-pictures]:not([data-lateral]) .timing:has(.end-slot):has(.duration-slot) > * {
      border-radius: 6px;
    }
  }

  .band[data-static] .window .drum { animation: none; }
  @media (prefers-reduced-motion: reduce) {
    .band .window .drum { animation: none; }
  }
`, wl = 2880 * 60, pt = 1e-6;
function $l(i) {
  return ["status", "phase", i.unloadMode === "signal" ? "unload" : "door"].flatMap((t) => {
    const n = i[t];
    return n ? [{ signal: t, source: n }] : [];
  });
}
function _l(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function kl(i, e, t, n, a) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const s = [];
  for (const o of i) {
    if (!N(o) || typeof o.s != "string" || typeof o.lu != "number" || !Number.isFinite(o.lu) || o.lu < n - pt || o.lu > a + pt) return;
    const r = N(o.a) ? o.a : void 0;
    if (t.attribute && !r && Ee(o.s)) return;
    const c = !t.attribute && typeof o.lc == "number" ? o.lc : o.lu;
    if (!Number.isFinite(c) || c > o.lu + pt) return;
    const l = Ee(t.attribute && Ee(o.s) ? A(r, t.attribute) : o.s);
    s.push({
      signal: e,
      state: l,
      at: Math.max(c, n),
      recorded: !0,
      boundary: c <= n + pt,
      updatedAt: o.lu
    });
  }
  return s;
}
function zl(i, e, t, n) {
  const a = N(i) ? i : void 0, s = e.map(({ signal: o, source: r }) => kl(A(a, r.entity), o, r, t, n));
  return {
    events: s.flatMap((o) => o ?? []),
    complete: s.every((o, r) => !!o || e[r].signal === "phase")
  };
}
function Cn(i) {
  return i === "running" || at.some((e) => e === i);
}
function li(i) {
  return Cn(i) || i === "paused";
}
function Al(i) {
  const e = (a) => (a.boundary ? 0 : 2) + Number(a.recorded), t = (a, s) => JSON.stringify([a.signal, a.state, s]), n = new Set(i.filter((a) => a.recorded && !a.boundary).map((a) => t(a, Math.floor(a.at * 1e3))));
  return i.filter((a) => {
    const s = a.at * 1e3, o = Math.round(s);
    return a.recorded || a.at !== o / 1e3 || !n.has(t(a, o));
  }).sort((a, s) => a.at - s.at || e(s) - e(a));
}
function Cl(i, e, t) {
  const n = Al(e), a = {}, s = (d) => d?.state ? i.states.get(d.state) : void 0;
  let o, r, c = -1 / 0, l = !1, h = 0;
  for (; h < n.length; ) {
    const d = n[h].at, p = { ...a }, m = {};
    for (; h < n.length && n[h].at === d; h++) {
      const S = n[h], _ = m[S.signal];
      _ ? _.recorded === S.recorded && _.boundary === S.boundary && _.state !== S.state && (m[S.signal] = { ..._, state: void 0 }) : m[S.signal] = S;
    }
    Object.assign(a, m);
    const b = s(a.status), f = s(a.phase), y = s(p.status) !== b, w = s(p.phase) !== f;
    (y && li(b) && !li(s(p.status)) || o && Cn(b) && w && Cn(f)) && (o = void 0), (m.status && !m.status.state || m.phase && p.phase?.state && !m.phase.state) && (c = d, l = !1), l ||= [m.status, m.phase].some((S) => S?.recorded && li(s(S)));
    const x = (S) => S?.state?.normalize("NFD").replace(/\p{M}/gu, "") === "termine", k = m.status && y && (b === "finished" || b === "unload") ? m.status : m.phase && w && f === "finished" ? m.phase : b && !li(b) && x(m.unload) && !x(p.unload) ? m.unload : void 0, z = !!(k?.recorded && !k.boundary && b && l);
    k && (!o || !o.recorded && z) && (o = { at: d, recorded: z, opened: !1 }, z && (l = !1));
    const v = m.door, $ = r && (r.updatedAt ?? r.at), C = v?.recorded && r?.state === "off" && $ !== void 0 && $ >= c && $ <= d;
    o && t && o.recorded && b && v && !v.boundary && d > o.at && v.state === "on" && p.door?.state === "off" && C && (o.opened = !0), v?.recorded && (r = v);
  }
  return o;
}
const an = [0, 5e3, 3e4];
class Sl {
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
      b !== this.key && (this.suspend(), this.key = b, this.sources = b ? $l(e) : []);
    }
    const o = e.unloadMode === "door";
    if (!this.key) return o ? n === "ready" ? "unavailable" : n === "finished" ? "unload" : n : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t;
    const r = jt(n);
    r && !jt(this.state) && this.invalidate(), this.state = n, this.signalNeedsHistory = s, this.changed = a;
    const c = Date.now() / 1e3;
    r && (this.pendingSince = void 0, this.openedAt = void 0);
    let l;
    const h = this.sources.map(({ signal: m, source: b }) => {
      const f = A(t.states, b.entity), y = _l(b.attribute ? f?.last_updated : f?.last_changed);
      return {
        signal: m,
        state: Ee(qe(t.states, b)),
        stamp: y !== void 0 && y <= c + 5 ? y : void 0
      };
    }), d = JSON.stringify(h);
    if (d !== this.signature) {
      this.signature = d;
      for (const [b, { signal: f, state: y, stamp: w }] of h.entries()) {
        const x = this.last.get(f), k = w ?? c;
        if (x && x.state === y && (x.at === k || w === void 0 || this.sources[b].source.attribute)) continue;
        f === "door" && y === "on" && w !== void 0 && x && x.state !== "on" && (!x.stamped || x.at < w) && (l = w);
        const z = { signal: f, state: y, at: k, recorded: !1, boundary: !1, stamped: w !== void 0 };
        this.live.push(z), this.last.set(f, z);
      }
      this.live = this.live.slice(-256);
      const m = h.some(({ signal: b, state: f, stamp: y }) => b !== "door" && y !== void 0 && !!f && ["finished", "unload"].includes(e.states.get(f) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !m : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (!o)
      return (n !== "unload" || !s) && this.clearTimer(), this.schedule(), n;
    if (r) return n;
    const p = h.reduce((m, { signal: b, state: f, stamp: y }) => b !== "door" && y !== void 0 && f && ["finished", "unload"].includes(e.states.get(f) ?? "") ? Math.max(m, y) : m, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && p > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), l !== void 0 && this.pendingSince !== void 0 && l > Math.max(this.pendingSince, p) && (this.openedAt = l), (this.openedAt !== void 0 || this.end?.opened || n === "unavailable") && this.clearTimer(), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= c, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
  }
  replay() {
    this.config && (this.end = Cl(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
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
      return t === "phase" && (!n?.state || !a) ? !0 : !!n && !!a && a.state === n.state && (a.updatedAt ?? a.at) + pt >= n.at;
    });
  }
  contactMatches() {
    const e = this.last.get("door"), t = this.history?.events.filter((n) => n.signal === "door").at(-1);
    return !!e && !!t && t.state === e.state && (t.updatedAt ?? t.at) + pt >= e.at;
  }
  invalidate() {
    this.generation++, this.attempts = 0, this.lookupStartedAt = void 0, this.clearTimer();
  }
  stopLookup() {
    this.attempts = an.length, this.clearTimer();
  }
  clearTimer() {
    window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= an.length || this.state === "unavailable" || jt(this.state)) return;
    if (this.config?.unloadMode === "door") {
      if (this.end?.opened || this.openedAt !== void 0 || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.currentCycleMatches && (this.completedAt !== void 0 && this.contactMatches() || !this.end && !this.untimedEnd && this.state === "ready")) return;
    } else if (this.state !== "unload" || !this.signalNeedsHistory || this.completedAt !== void 0) return;
    this.lookupStartedAt ??= performance.now();
    const e = Math.max(0, this.lookupStartedAt + an[this.attempts] - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++;
    const t = this.generation, n = this.sources, a = Date.now(), s = a - wl * 1e3;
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
        const c = zl(r, n, s / 1e3, a / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(o), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
const Gt = ["status", "phase", "remaining", "unload"];
function Ao(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function ss(i, e) {
  const t = A(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function sn(i) {
  return at.some((e) => i.includes(e));
}
function Sn(i, e, t) {
  const n = {}, a = [];
  if (!t || !A(i?.devices, t)) return { preset: n, ambiguous: a };
  const s = Pt(i, e, t), o = (f) => ss(i, f).map(Qc), r = s.entities("status").filter((f) => {
    const y = o(f);
    return y.includes("ready") && y.includes("running") && !sn(y);
  }), c = s.entities("status").filter((f) => {
    const y = o(f);
    return y.includes("ready") && sn(y);
  }), l = r.length ? r : c, h = s.entities("phase").filter((f) => !l.includes(f) && sn(o(f))), d = s.entities("remaining").flatMap((f) => {
    const y = ti(i, { entity: f });
    return y ? [{ id: f, format: y }] : [];
  }), p = d.filter(({ format: f }) => f !== "timestamp"), m = (p.length ? p : d).map(({ id: f }) => f), b = Object.entries(i?.entities ?? {}).flatMap(([f, y]) => {
    if (y?.device_id !== t) return [];
    const w = ss(i, f).map(Ee);
    return ["en cours", "terminé", "vidé"].every((x) => w.includes(x)) ? [f] : [];
  });
  for (const [f, y] of Object.entries({ status: l, phase: h, remaining: m, unload: b }))
    y.length > 1 && a.push(f), y.length === 1 && (n[f] = f === "remaining" ? { entity: y[0], format: "auto" } : y[0]);
  return { preset: n, ambiguous: a };
}
function Co(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const a = new Set(Gt.filter((s) => Array.isArray(i.detected_sources) && i.detected_sources.includes(s)));
  if (e !== i.device) {
    for (const s of a) delete n[s];
    a.clear();
  }
  for (const s of Gt)
    n[s] !== void 0 || t[s] === void 0 || s === "unload" && !Ao(i) || (n[s] = t[s], a.add(s));
  return a.size ? n.detected_sources = [...a] : delete n.detected_sources, n;
}
function os(i, e, t) {
  if (typeof t.device == "string" && t.device.trim()) return t.device.trim();
  const n = new Set(Gt.flatMap((s) => {
    const o = t[s], r = typeof o == "string" ? o : N(o) && typeof o.entity == "string" ? o.entity : void 0, c = A(i?.entities, r)?.device_id;
    return c ? [c] : [];
  }));
  if (n.size > 1) return;
  const a = Pt(i, e).devices.filter((s) => !n.size || n.has(s));
  return a.length === 1 ? a[0] : void 0;
}
function So(i, e) {
  const t = N(e.washer) ? e.washer : {}, n = N(e.dryer) ? e.dryer : {}, a = os(i, "washer", t), s = os(i, "dryer", n);
  return !a || a !== s ? { washer: a, dryer: s } : { washer: t.device ? a : void 0, dryer: n.device ? s : void 0 };
}
function Mn(i, e) {
  if (e.automatic_sources !== !0 || !i) return e;
  const t = { ...e }, n = So(i, e);
  for (const a of ["washer", "dryer"]) {
    const s = t[a];
    if (s !== void 0 && !N(s)) continue;
    const o = s ?? {}, r = n[a];
    r && (t[a] = Co(o, r, Sn(i, a, r).preset));
  }
  return t;
}
function Ml(i, e, t) {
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
function Tl(i, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const n = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((a) => {
    const s = A(i.states, a?.entity);
    if (!s || s.state === "unknown" || s.state === "unavailable") return;
    const o = a?.attribute ? s.last_updated : s.last_changed;
    return o && Number.isFinite(Date.parse(o)) ? o : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class El {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, a, s) {
    const o = Ml(e, t, n), r = a === "unload" ? Tl(e, n, s) : void 0, c = a === "running" || a === "paused" || at.some((h) => h === a), l = this.key === o && r !== void 0 && r !== this.cycle && !this.cycle?.startsWith("recorder:") && r.startsWith("recorder:") && s !== void 0 && this.confirmedAt !== void 0 && s <= this.confirmedAt;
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
const ql = {
  ...Ti,
  unavailable: "Indisponible"
}, rs = 400;
function cs(i) {
  const { device: e, status: t, phase: n, remaining: a, estimatedEnd: s, door: o, unload: r, unloadMode: c } = i;
  return JSON.stringify([e, t, n, a, s, o, r, c]);
}
const lt = (i) => new URL(i, import.meta.url).href, ze = [
  { side: "washer", image: lt("cozy-laundry-wash.jpg"), plates: {
    dark: lt("cozy-laundry-washer-dark.webp"),
    light: lt("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: lt("cozy-laundry-dry.jpg"), plates: {
    dark: lt("cozy-laundry-dryer-dark.webp"),
    light: lt("cozy-laundry-dryer-light.webp")
  } }
];
class Ol extends X {
  static styles = [Be, kt, xl];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement($n);
  }
  static getStubConfig() {
    return { type: `custom:${wt}`, automatic_sources: !0 };
  }
  config = vt({});
  rawConfig = {};
  homeAssistant;
  observations = ze.map(() => ({}));
  doors = ze.map(() => new Sl());
  completions = ze.map(() => new fl());
  confirmations = ze.map(() => new El());
  machinePresses = /* @__PURE__ */ new Map();
  readings = ze.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  isNarrow = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470, n = e.contentRect.width < 300;
    (t !== this.isWide || n !== this.isNarrow) && (this.isWide = t, this.isNarrow = n, this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant, n = ze.map((a, s) => this.machineEntity(s));
    if (this.homeAssistant = e, this.rawConfig.automatic_sources === !0) {
      const a = vt(Mn(e, this.rawConfig));
      ze.some(({ side: s }) => cs(a[s]) !== cs(this.config[s])) && this.clearMachinePresses(), this.config = a;
    }
    this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone || n.some((a, s) => a !== this.machineEntity(s))) && this.requestUpdate();
  }
  setConfig(e) {
    this.rawConfig = N(e) ? e : {}, this.config = vt(N(e) ? Mn(this.homeAssistant, e) : e), this.clearMachinePresses(), this.updateReadings(), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: this.config.infoPosition === "beside" ? 2 : 3, min_rows: 2 };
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
    const t = this.config[ze[e].side];
    return [t.status, t.phase, t.remaining, t.estimatedEnd].find((a) => A(this.homeAssistant?.states, a?.entity))?.entity;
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
      this.cancelMachinePress(e), n && Fe(this, n);
      return;
    }
    if (!n && !a) return;
    const s = this.machinePresses.get(e), { clientX: o, clientY: r, timeStamp: c } = t;
    if (this.cancelMachinePress(e), s && c - s.time < rs && Math.hypot(s.x - o, s.y - r) < 24) {
      s.unload && this.confirmUnload(e, t);
      return;
    }
    if (t.detail > 1) return;
    const l = window.setTimeout(() => {
      this.machinePresses.delete(e), n && this.isConnected && !this.inEditor() && n === this.machineEntity(e) && Fe(this, n);
    }, rs);
    this.machinePresses.set(e, { time: c, x: o, y: r, unload: a, timer: l });
  }
  updateReadings() {
    const e = Date.now(), t = ze.map(({ side: s }, o) => {
      const r = this.config[s], c = yl(r, this.homeAssistant, e, this.observations[o]), l = this.doors[o], h = this.completions[o], d = r.unloadMode === "door", p = d ? void 0 : h.update(
        r,
        this.homeAssistant,
        c.state,
        c.state,
        e,
        c.completedAt,
        c.completedAt
      ), m = this.isConnected ? l.update(r, this.homeAssistant, c.state, () => this.updateReadings(), p === void 0) : c.state, b = d ? l.completedAt : c.completedAt;
      if (this.homeAssistant && !this.inEditor() && this.confirmations[o].update(this.homeAssistant, s, r, m, b))
        return l.stopLookup(), { state: "ready" };
      const f = d ? h.update(
        r,
        this.homeAssistant,
        m,
        c.state,
        e,
        b ?? c.completedAt,
        b
      ) : p ?? (l.completedAt === void 0 ? void 0 : h.update(
        r,
        this.homeAssistant,
        m,
        c.state,
        e,
        void 0,
        l.completedAt
      ));
      return m === "unload" ? zo(f, e) : m === c.state ? c : { state: m };
    });
    t.some(({ state: s, minutes: o, end: r, completedAt: c, elapsed: l }, h) => {
      const d = this.readings[h];
      return s !== d.state || o !== d.minutes || r !== d.end || c !== d.completedAt || l !== d.elapsed;
    }) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const a = Math.min(...t.map((s) => s.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(a) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(a, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" ? !this.isNarrow : this.config.infoPosition === "auto" && this.isWide, t = J(this.config.name);
    return Le(t ?? "Buanderie", u`
      ${ji(t)}
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${ze.map(({ side: n, image: a, plates: s }, o) => {
      const { state: r, minutes: c, end: l, elapsed: h } = this.readings[o], d = r === "ready" ? this.config.readyLabel : ql[r], p = l === void 0 ? void 0 : ol(l, this.homeAssistant), m = l === void 0 || !p ? g : u`
            <time class="end-slot estimated-end" datetime=${new Date(l).toISOString()}
              title=${`Fin prévue le ${p.date} à ${p.time}`}>${e ? "(à " : "à "}<span class="time-value">${p.time}</span>${e ? ")" : g}</time>
          `, b = c === void 0 ? g : u`
            <span class="duration-slot">${e || this.isNarrow ? g : "dans "}<span class="remaining">${as(c)}</span></span>
          `, f = _n[n], y = r === "unload" && !this.inEditor(), w = !this.inEditor() && !!this.machineEntity(o);
      return u`
            <section class=${n} data-state=${r} ?data-inspect=${w} aria-labelledby=${`${n}-name`}
              @click=${(x) => this.pressMachine(o, x)}>
              <h3 class="machine-name" id=${`${n}-name`}>${f}</h3>
              ${w ? u`
                <button class="machine-info" type="button" aria-label=${`Fiche Home Assistant · ${f}`}></button>
              ` : g}
              ${this.config.showAppliances ? u`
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
                    <span class="phase" aria-live="polite" role=${y ? "button" : g}
                      tabindex=${y ? "0" : g}
                      aria-label=${y ? `${f} à vider. Confirmer le vidage` : g}
                      @keydown=${(x) => {
        !x.repeat && (x.key === "Enter" || x.key === " ") && this.confirmUnload(o, x);
      }}>${d}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${p !== void 0 || c !== void 0 || h !== void 0}>
                  ${e ? [b, m] : [m, b]}
                  ${h === void 0 ? g : u`
                    <span class="elapsed">depuis <span class="time-value">${as(h)}</span></span>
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
const ls = { washer: "Lave-linge", dryer: "Sèche-linge" }, on = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, Nl = ["phase", "remaining", "estimated_end"], di = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function De(i) {
  return typeof i == "string" ? i : N(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class Dl extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  navigation = new it(this);
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${wt}` };
  }
  setConfig(e) {
    vt(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return N(t) ? t : {};
  }
  updateConfig(e) {
    try {
      vt(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, Re(this, e), !0;
  }
  updateMachine(e, t, n) {
    const a = { ...this.machine(e) };
    if (n === void 0 ? delete a[t] : a[t] = n, Gt.some((s) => s === t) && Array.isArray(a.detected_sources)) {
      const s = a.detected_sources.filter((o) => o !== t);
      s.length ? a.detected_sources = s : delete a.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: a });
  }
  updateDevice(e, t) {
    const { preset: n } = Sn(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: Co(this.machine(e), t, n) });
  }
  updateSource(e, t, n, a) {
    const s = this.machine(e)[t], o = typeof a == "string" && a.trim() ? n === "attribute" ? a : a.trim() : void 0;
    if (n === "entity" && (!o || !N(s))) {
      const c = o && t === "remaining" && s === void 0 ? { entity: o, format: "auto" } : o;
      this.updateMachine(e, t, c);
      return;
    }
    const r = N(s) ? { ...s } : { entity: De(s) };
    o === void 0 ? delete r[n] : Object.assign(r, { [n]: o }), this.updateMachine(e, t, r);
  }
  selector(e, t, n, a, s) {
    return ve(this.hass, e, t, n, a, s);
  }
  scopeToggle(e, t, n) {
    return u`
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
      const c = A(this.hass?.devices, r);
      return { value: r, label: c?.name_by_user || c?.name || c?.model || r };
    }), o = this.allDevices.has(e) ? { device: {} } : { select: { options: s, mode: "dropdown" } };
    return this.selector(
      "device",
      ls[e],
      o,
      n,
      (r) => this.updateDevice(e, typeof r == "string" && r ? r : void 0)
    );
  }
  sourcePicker(e, t, n, a) {
    const s = n[t], o = De(s), r = t === "door" ? { filter: [{ domain: [.../* @__PURE__ */ new Set(["binary_sensor", ...o ? [o.split(".")[0]] : []])] }] } : {}, c = this.allEntities.has(e) ? r : { include_entities: o ? [.../* @__PURE__ */ new Set([...a, o])] : a }, l = A(this.hass?.states, o);
    return u`${this.selector(
      t,
      on[t],
      { entity: c },
      o,
      (h) => this.updateSource(e, t, "entity", h)
    )}
      ${o && this.hass?.states && (!l || ["unavailable", "unknown"].includes(l.state)) ? u`<small>Source indisponible · ${o}</small>` : g}`;
  }
  machineDevice(e, t) {
    const n = this.machine(e), a = typeof n.device == "string" ? n.device : void 0, s = Pt(this.hass, e, a);
    return u`<div class="noctis-source" data-machine-device=${e}>
      ${this.devicePicker(e, s.devices, a)}
      ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
      ${!a && t ? u`<small data-auto-device=${e}>Détecté automatiquement ·
        ${A(this.hass?.devices, t)?.name_by_user || A(this.hass?.devices, t)?.name || t}
      </small>` : g}
      ${a && this.hass?.devices && !A(this.hass.devices, a) ? u`<small>Appareil indisponible · ${a}</small>` : g}
    </div>`;
  }
  stateField(e, t, n) {
    const a = n[t], s = Array.isArray(a) ? a.join(`
`) : "";
    return u`
      <label class="mapping">
        <span>${Ti[t]}</span>
        <textarea rows="1" data-state=${t} .value=${s} @change=${(o) => {
      const r = o.currentTarget, c = r.value.split(`
`).map((d) => d.trim()).filter(Boolean), l = this.machine(e).states, h = { ...N(l) ? l : zn };
      c.length ? h[t] = c : delete h[t], this.updateMachine(e, "states", h) || (r.value = s);
    }}></textarea>
      </label>
    `;
  }
  attribute(e, t) {
    const n = this.machine(e)[t];
    return u`<label class="attribute">
      <span>Attribut · ${on[t]}</span>
      <input type="text" data-field=${`attribute-${t}`}
        .value=${N(n) ? n.attribute ?? "" : ""}
        @input=${(a) => this.updateSource(e, t, "attribute", a.currentTarget.value)}>
    </label>`;
  }
  unloadFields(e, t, n) {
    const a = t.unloadMode, s = this.machine(e), o = typeof s.device == "string" ? s.device : n, r = a === "door" ? "door" : "unload", c = Pt(this.hass, e, o);
    return u`<fieldset class="fields" data-machine-action=${e}>
      <legend>${ls[e]}</legend>
      ${this.selector(
      "unload_mode",
      "Suivi du vidage",
      di(wo),
      a,
      (l) => this.updateMachine(e, "unload_mode", l ?? "none")
    )}
      ${a === "none" ? g : u`
        ${this.sourcePicker(e, r, s, c.entities(r))}
        ${a === "signal" && t.unload && (!s.unload || Array.isArray(s.detected_sources) && s.detected_sources.includes("unload")) ? u`<small data-auto-source="unload">Détecté automatiquement ·
          ${A(this.hass?.states, t.unload.entity)?.attributes.friendly_name ?? t.unload.entity}</small>` : g}
        ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
        ${a === "door" ? u`<small>La première ouverture après la fin du cycle confirme le vidage.</small>` : De(s.unload) ? this.attribute(e, "unload") : g}`}
    </fieldset>`;
  }
  machineFields(e, t) {
    const n = this.machine(e), a = typeof n.device == "string" ? n.device : void 0, s = Pt(this.hass, e, a ?? t), { preset: o, ambiguous: r } = Sn(this.hass, e, a ?? t), c = (x) => x !== "unload" || Ao(n), l = r.filter((x) => x !== "door" && x !== "unload" && !n[x]), h = (x) => {
      const k = t && !n[x] && c(x) || Array.isArray(n.detected_sources) && n.detected_sources.includes(x) ? De(n[x]) ?? De(o[x]) : void 0;
      return u`<div class="noctis-source">
        ${this.sourcePicker(e, x, n, s.entities(x))}
        ${k ? u`<small data-auto-source=${x}>Détecté automatiquement ·
          ${A(this.hass?.states, k)?.attributes.friendly_name ?? k}</small>` : g}
      </div>`;
    }, d = n.remaining, p = De(d), m = N(d) ? d.format ?? "minutes" : "minutes", b = m === "auto" && p ? ti(this.hass, {
      entity: p,
      attribute: N(d) && typeof d.attribute == "string" ? d.attribute.trim() : void 0
    }) : m, f = De(n.phase), y = A(this.hass?.states, f)?.attributes.friendly_name, w = ["status", ...Nl].filter((x) => De(n[x]));
    return u`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${_n[e]}</summary>
        <div class="fields">
          ${!a && t ? u`<button type="button" class="complete" @click=${() => this.updateDevice(e, t)}>
            Conserver l’appareil détecté</button>` : g}
          ${!a && !t && this.config.automatic_sources === !0 && s.devices.length ? u`<small>Aucun appareil affecté automatiquement. Choisissez l’appareil dans l’accueil.</small>` : g}
          ${a && Gt.some((x) => o[x] && !n[x] && c(x)) ? u`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, a)}>Compléter les sources</button>
          ` : g}
          ${h("status")}
          ${h("remaining")}
          ${f || p ? u`
            <div class="summary">
              ${f ? u`<p>Phase du cycle · ${typeof y == "string" ? y : f}</p>` : g}
              ${p ? u`<p>${b ? `Format du temps restant · ${kn[b]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : g}
            </div>
          ` : g}
          ${l.length ? u`<p>Plusieurs sources possibles pour ${l.map((x) => on[x].toLowerCase()).join(", ")}.</p>` : g}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${h("phase")}
              ${h("estimated_end")}
              ${p ? this.selector(
      "format",
      "Format du temps restant",
      di(kn),
      m,
      (x) => this.updateSource(e, "remaining", "format", x)
    ) : g}
              ${w.map((x) => this.attribute(e, x))}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    const { washer: e, dryer: t } = vt(Mn(this.hass, this.config)), n = this.config.automatic_sources === !0 ? So(this.hass, this.config) : { washer: void 0, dryer: void 0 }, a = ["washer", "dryer"];
    return u`${this.error ? u`<p class="error" role="alert">${this.error}</p>` : g}
    ${this.navigation.render({
      essentials: u`
        ${je(this.config.name, (s) => {
        const o = { ...this.config };
        s === void 0 ? delete o.name : o.name = s, this.updateConfig(o);
      })}
        ${a.map((s) => this.machineDevice(s, n[s]))}`,
      sources: { title: "Cycles et capteurs", summary: "Détection, phases et durées", fields: u`
        <label class="source-option"><input type="checkbox" .checked=${this.config.automatic_sources === !0}
          @change=${(s) => this.updateConfig({
        ...this.config,
        automatic_sources: s.currentTarget.checked
      })}> Détecter automatiquement les sources</label>
        ${a.map((s) => this.machineFields(s, n[s]))}` },
      appearance: u`
            ${tt(this.config, (s, o) => {
        const r = { ...this.config };
        o === void 0 ? delete r[s] : r[s] = o, this.updateConfig(r);
      }, !1)}
            ${this.config.show_appliances === !1 ? g : this.selector(
        "finish",
        "Finition des machines",
        di(xo),
        this.config.finish ?? "dark",
        (s) => this.updateConfig({ ...this.config, finish: s ?? "dark" })
      )}`,
      display: { title: "Affichage", summary: "Position, libellé et illustrations", fields: u`
            ${this.selector(
        "info_position",
        "Position des informations",
        di(yo),
        this.config.info_position ?? "auto",
        (s) => this.updateConfig({ ...this.config, info_position: s ?? "auto" })
      )}
            ${this.selector(
        "ready_label",
        "Libellé au repos",
        { text: { placeholder: Ti.ready } },
        typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
        (s) => {
          const o = { ...this.config };
          typeof s == "string" && s.trim() ? o.ready_label = s : delete o.ready_label, this.updateConfig(o);
        }
      )}
            ${Object.entries(vo).map(([s, o]) => s === "animate" && this.config.show_appliances === !1 ? g : u`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[s] !== !1}
                  @change=${(r) => this.updateConfig({ ...this.config, [s]: r.currentTarget.checked })}>
                ${o}
              </label>
            `)}` },
      actions: { title: "Vidage", summary: "Portes et signaux de fin de cycle", fields: u`
        ${a.map((s) => this.unloadFields(s, s === "washer" ? e : t, n[s]))}` },
      advanced: { title: "États des machines", summary: "Traduction des valeurs brutes", fields: u`
        ${a.map((s) => {
        const o = this.machine(s).states;
        return u`<details class="states" data-machine-states=${s}>
            <summary>${`Correspondances des états · ${_n[s]}`}</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${ra.map((r) => this.stateField(s, r, N(o) ? o : zn))}
            </div>
          </details>`;
      })}
      ` }
    }, ["sources", "actions", "display", "appearance", "advanced"])}`;
  }
  static styles = [nt, F`
    .editor, .fields { display: grid; gap: 12px; }
    details { border: 1px solid var(--divider-color, #6b7280); border-radius: 8px; min-width: 0; }
    summary { cursor: pointer; padding: 10px 12px; font-weight: 600; }
    .fields { padding: 0 12px 12px; }
    fieldset.fields { border: 0; margin: 0; padding: 0; }
    .fields legend { font-weight: 600; padding-block: 8px; }
    .noctis-source:has([data-field="device"]) .scope { font-size: .9em; }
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
const ca = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé",
  halo: "Halo",
  outline: "Contour"
}, Mo = {
  auto: "Automatique",
  horizontal: "Horizontal",
  vertical: "Vertical",
  center: "Depuis le centre"
};
function la(i, e = !1) {
  const t = i.illumination, n = i.illumination_direction, a = i.illumination_intensity, s = typeof t == "string" && Object.hasOwn(ca, t) ? t : e ? "none" : "horizontal", o = typeof n == "string" && Object.hasOwn(Mo, n) && n !== "auto" ? n : e ? "horizontal" : "auto", r = typeof a == "number" && Number.isFinite(a) ? Math.min(100, Math.max(0, a)) : 70;
  return { effect: s, axis: o, percent: r, strength: s === "none" ? 0 : r / 100 };
}
const Il = {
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
function Pl(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function Tn(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function jl(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!N(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !Tn(e.mask, !0) || e.layer !== void 0 && !Tn(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function j(i, e, t, n, a, s = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${a}" rx="${s}"/>`;
}
const re = "#101426", ge = "url(#oak)", fe = "url(#cloth)", ds = "url(#sky)", Oi = (i) => j(i, 312, 10, 82, re), hs = Oi(352) + Oi(676) + j(335, 299, 369, 17, ge), us = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', ps = (i) => j(i, 253, 77, 60, fe, 14), dt = (i) => Oi(i + 5) + Oi(i + 86) + j(i, 259, 100, 79, fe, 22), rn = Array.from({ length: 5 }, (i, e) => j(300 + e * 58, 130, 56, 160, fe)).join(""), hi = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${re}" stroke="#637189" stroke-width="8"/>`, Ll = [0, 1, 2].map((i) => j(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, ge) + j(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, re)).join(""), Rl = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", j(302, 228, 400, 149, fe, 34) + ps(343) + ps(580) + j(282, 293, 445, 83, re, 24) + j(329, 309, 351, 35, fe, 13) + j(449, 363, 83, 55, re) + j(382, 355, 214, 15, ge, 8)],
  cuisine: ["Cuisine", rn + j(276, 54, 347, 127, ge) + j(280, 181, 339, 4, "#ffcb81") + us + j(245, 274, 482, 112, ge) + j(230, 268, 510, 13, "#bdb7b7") + j(325, 293, 126, 87, re) + j(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", dt(305) + dt(588) + hs + dt(394) + j(485, 239, 42, 60, ge, 20) + j(496, 224, 19, 25, ge)],
  chambre: ["Chambre", j(264, 188, 358, 183, ge, 34) + j(280, 235, 152, 74, "#e1c4ab", 24) + j(447, 235, 151, 74, "#bcaeae", 24) + j(245, 286, 479, 109, fe, 27) + j(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", hs + j(511, 233, 19, 68, re) + j(411, 147, 222, 130, re, 9) + j(417, 153, 210, 115, ds) + dt(379) + j(368, 227, 122, 98, fe, 19)],
  bains: ["Salle de bains", rn + us + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${fe}"/>` + j(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", rn + j(349, 203, 117, 139, "#c2cad4", 14) + j(389, 311, 98, 79, fe, 10) + j(353, 283, 229, 77, "#a4adbf", 38) + j(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", j(288, 187, 403, 202, fe) + j(271, 171, 437, 22, ge) + hi(391, 300) + hi(586, 300) + j(299, 201, 380, 22, re) + j(479, 111, 77, 60, fe, 14)],
  garage: ["Garage", j(232, 56, 493, 335, re) + Array.from({ length: 6 }, (i, e) => j(240, 65 + e * 50, 478, 47, fe)).join("") + hi(357, 345) + hi(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + j(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", j(311, 48, 203, 342, ge) + j(470, 211, 31, 8, "#f4c985") + j(536, 306, 159, 82, re) + j(523, 291, 184, 20, ge)],
  couloir: ["Couloir", Ll + j(398, 125, 125, 195, ds) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", j(0, 247, 800, 9, re) + Array.from({ length: 10 }, (i, e) => j(20 + e * 80, 251, 5, 120, re)).join("") + dt(290) + dt(579) + j(470, 304, 10, 95, re) + j(409, 299, 134, 11, ge)]
};
function Fl(i, e = !1) {
  if (Tn(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function Hl(i) {
  if (i === void 0) return;
  if (!N(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Rl, i.scene) || i.url !== void 0) || i.url !== void 0 && !Fl(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(Il, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${Pl(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (jl(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
F`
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
`;
const Ue = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Ul = {
  heat: "mdi:fire",
  off: "mdi:power",
  cool: "mdi:snowflake",
  dry: "mdi:water-percent",
  fan_only: "mdi:fan",
  auto: "mdi:thermostat-auto",
  heat_cool: "mdi:sun-snowflake-variant"
};
function da(i) {
  return A(Ul, i) ?? "mdi:thermostat";
}
const Bl = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, Wl = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function G(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function ye(i) {
  return G(i) && i?.mode !== "console";
}
function To(i, e) {
  if (!N(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Bl, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(Wl, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Eo = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, qo = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, we = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, Ce = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function $t(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function Se(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Vl(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, a, s, o] of [
    [e, Eo, we, "Éclairages"],
    [t, qo, Ce, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!N(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(a)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (n.readings !== void 0) {
        if (!N(n.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [r, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(s, r)) throw new Error(`Information inconnue : ${r}.`);
          To(c, r);
        }
      }
    }
  if (N(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Se("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Se("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (N(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !Se("climate", t.entity) || t.modes !== void 0 && (!N(t.modes) || Object.entries(t.modes).some(
    ([n, a]) => !Object.hasOwn(Ue, n) || typeof a != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
function $e(i) {
  return typeof i == "string" && /^light\.[a-z0-9_]+$/.test(i);
}
function Oo(i, e) {
  return !i?.callService || i.connected === !1 || e !== "on" && e !== "off" ? !1 : !i.services || !!A(i.services.light, e === "on" ? "turn_off" : "turn_on");
}
function No(i, e) {
  const t = A(i?.entities, e), n = A(i?.states, e)?.attributes.entity_id;
  return t?.platform === "group" || Array.isArray(n) && n.some((a) => $e(a) && a !== e);
}
function Do(i, e, t) {
  const n = t?.trim();
  if (n) return n;
  const a = A(i?.states, e)?.attributes.friendly_name;
  return A(i?.entities, e)?.name?.trim() || typeof a == "string" && a.trim() || e;
}
function Gl(i) {
  if (i !== void 0 && (!N(i) || i.primary !== void 0 && !$e(i.primary) || i.collective !== void 0 && typeof i.collective != "boolean" || i.secondary !== void 0 && (!Array.isArray(i.secondary) || !i.secondary.every($e)) || i.aliases !== void 0 && (!N(i.aliases) || !Object.entries(i.aliases).every(([e, t]) => $e(e) && typeof t == "string")) || i.layout !== void 0 && i.layout !== "horizontal" && i.layout !== "vertical" || i.arrangement !== void 0 && i.arrangement !== "line" && i.arrangement !== "stack" || i.global_glow !== void 0 && typeof i.global_glow != "boolean" || i.legacy_standard !== void 0 && typeof i.legacy_standard != "boolean"))
    throw new Error("Réglages invalides : mode Éclairage.");
}
function ha(i) {
  const e = i.lighting_mode?.primary, t = [...new Set(i.lighting_mode?.secondary)].filter((n) => n !== e);
  return { primary: e, secondary: t };
}
function Io(i, e) {
  const t = i?.connected === !1 ? void 0 : i?.states, n = /* @__PURE__ */ new Set();
  let a = !1;
  for (const r of e) {
    const c = A(t, r)?.state;
    c !== "on" && c !== "off" || (n.add(r), a ||= c === "on");
  }
  for (const r of n) {
    const c = /* @__PURE__ */ new Set([r]), l = [r];
    for (; l.length; ) {
      const h = A(t, l.pop())?.attributes.entity_id;
      if (Array.isArray(h))
        for (const d of h)
          !$e(d) || c.has(d) || (c.add(d), n.delete(d), l.push(d));
    }
  }
  const s = a ? "turn_off" : "turn_on", o = n.size > 0 && !!(i?.callService && (!i.services || A(i.services.light, s)));
  return { on: a, service: s, actionable: o, targets: [...n] };
}
const Zt = "noctis-room-card", ms = `custom:${Zt}`, En = "noctis-room-card-editor", be = [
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
], Po = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, vi = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, jo = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, Kt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, Zl = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, mt = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Kt.garage
};
function ua(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const gt = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, Kl = be.filter((i) => "coverClasses" in i);
function Lo(i) {
  return Kl.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function qn(i) {
  return i === "doors" || i === "windows";
}
const gs = Object.keys(gt);
function On(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...gs.slice(0, -2), "lighting", "climate"] : gs;
  return [...t, ...n.filter((a) => !t.includes(a))];
}
function yi(i) {
  return i.mode === "lighting" ? "lighting" : "standard";
}
function Ro(i) {
  const e = i.background;
  return i.mode === "immersive" || !i.mode && !!(e?.cozy || e?.scene || e?.url);
}
function xi(i) {
  return Ro(i) || i.mode === "standard" && !i.lighting_mode?.legacy_standard || !!i.band || !!i.room_icon || !!i.climate?.display || $t(i.climate ?? {}).explicit || !!i.history?.style && i.history.style !== "off" || !!i.indicator_order?.length || i.climate?.hide_icon_when_off === !0 || Object.values(i.metrics ?? {}).some((e) => e.mode === "console");
}
function ft(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Nn = "auto", Yl = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function ii(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function Fo(i) {
  if (!N(i) || i.type !== ms)
    throw new Error(`Type de carte attendu : ${ms}.`);
  if (zc(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const t of ["name", "area", "area_icon", "ambient_device"])
    if (i[t] != null && typeof i[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(Po, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const t of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...be.map(({ field: n }) => n)])
    if (i[t] !== void 0 && typeof i[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!N(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const t of be) {
      const n = i.metrics[t.key];
      if (n === void 0) continue;
      if (!N(n)) throw new Error(`Réglages invalides : ${t.label}.`);
      if (To(n, t.label), n.opening_icon !== void 0 && (t.key !== "doors" && t.key !== "windows" || typeof n.opening_icon != "string" || !Object.hasOwn(Kt, n.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${t.label}.`);
      if (n.opening_visibility !== void 0 && (!("coverClasses" in t) || typeof n.opening_visibility != "string" || !Object.hasOwn(Zl, n.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${t.label}.`);
      if (n.active_only !== void 0 && (t.key !== "presence" || typeof n.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (n.show_trend !== void 0 && (t.key !== "temperature" || typeof n.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${t.label}.`);
      if (Ho(t) && n.precision !== void 0 && (typeof n.precision != "number" || !Number.isInteger(n.precision) || n.precision < 0 || n.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = n.entities;
      if (a !== void 0 && (!Array.isArray(a) || t.domain === "sensor" && a.length > 1 || a.some((s) => typeof s != "string" || !Yl.test(s) || !ii(t, s))))
        throw new Error(`Sélection d’entités invalide : ${t.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!N(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const t = /* @__PURE__ */ new Set();
      for (const n of e.items) {
        if (!N(n) || !ua(n.entity) || t.has(n.entity) || n.type !== void 0 && (typeof n.type != "string" || n.type !== "auto" && n.type !== "custom" && !Object.hasOwn(mt, n.type)) || n.visibility !== void 0 && n.visibility !== "always" && n.visibility !== "open" || n.legacy_group !== void 0 && n.legacy_group !== "doors" && n.legacy_group !== "windows" || [n.icon, n.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        t.add(n.entity);
      }
    }
  }
  if (Vl(i), Gl(i.lighting_mode), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((t) => typeof t != "string" || !Object.hasOwn(gt, t)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive" && i.mode !== "lighting")
    throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(vi, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(jo, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(ca, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (Hl(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
}
function Jl(i) {
  Fo(i);
  const e = { ...i };
  return e.history?.style === "wave" && (e.history = { ...e.history, style: "fine" }), i.name == null && delete e.name, i.area == null && delete e.area, i.area_icon == null && delete e.area_icon, e;
}
function Ho(i) {
  return i.key === "temperature";
}
function Xl(i) {
  return be.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return wi(i, e) && G(t) && t?.opening_visibility !== "hidden";
  });
}
function fs(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function wi(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const Uo = /* @__PURE__ */ Symbol.for(""), Ql = (i) => {
  if (i?.r === Uo) return i?._$litStatic$;
}, bs = (i, ...e) => ({ _$litStatic$: e.reduce((t, n, a) => t + ((s) => {
  if (s._$litStatic$ !== void 0) return s._$litStatic$;
  throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`);
})(n) + i[a + 1], i[0]), r: Uo }), vs = /* @__PURE__ */ new Map(), ed = (i) => (e, ...t) => {
  const n = t.length;
  let a, s;
  const o = [], r = [];
  let c, l = 0, h = !1;
  for (; l < n; ) {
    for (c = e[l]; l < n && (s = t[l], (a = Ql(s)) !== void 0); ) c += a + e[++l], h = !0;
    l !== n && r.push(s), o.push(c), l++;
  }
  if (l === n && o.push(e[n]), h) {
    const d = o.join("$$lit$$");
    (e = vs.get(d)) === void 0 && (o.raw = o, vs.set(d, e = o)), t = r;
  }
  return i(e, ...t);
}, td = ed(u);
function id(i) {
  return i >= 225 && i < 410;
}
function nd(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
function ys(i, e, t, n) {
  const { width: a, height: s } = i, o = a >= 148 && s >= 100 && (e === "side" || e === "auto" && s > a * 1.35), r = n && (e === "overlay" || !o && s < 114), c = o ? nd(a) : a, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, s) - 44) / 2))), h = Math.max(0, c - 2 * l), d = 47, p = !o && !n, m = o ? Math.floor((s - 2 * l + 3) / d) : Math.max(1, Math.min(2, Math.floor((s * 1 - (p ? 0 : 2 * l) + 3) / d))), b = t.reduce((_, T) => _ + (T.preferred ?? T.width) + 3, -3), f = !o && !n && m > 1 && id(a) && t.length > 1 && b > h, y = /* @__PURE__ */ new Map(), w = () => {
    const _ = [[]];
    let T = h;
    for (const { key: q } of t) {
      const D = y.get(q);
      if (D === void 0) continue;
      const E = _.at(-1);
      (T < D || o && E.length || f && E[0] === "title") && (_.push([]), T = h), _.at(-1).push(q), T -= D + 3;
    }
    return _;
  }, x = [...t].sort((_, T) => _.priority - T.priority);
  for (const { key: _, minimum: T } of x)
    _ !== "more" && T > h || (y.set(_, Math.min(T, h)), w().length > m && y.delete(_));
  const k = w().length;
  for (const { key: _, width: T, alternatives: q } of x) {
    const D = y.get(_);
    if (D !== void 0) {
      for (const E of q ?? [T])
        if (!(E > h)) {
          if (y.set(_, E), w().length <= k) break;
          y.set(_, D);
        }
    }
  }
  const z = x.find((_) => _.fallback);
  !y.size && z && h > 0 && y.set(z.key, h);
  const v = y.size ? w() : [], $ = v.length * d - 3, C = p ? Math.max(0, Math.min(l, Math.floor((s - $) / 2))) : l, S = v.length ? o ? c : Math.min(s, $ + C * 2) : 0;
  return { rows: v, widths: y, side: o, overlay: r, padding: l, blockPadding: C, size: S };
}
const ad = F`
  :is(.content,.band) { ${ao} }
  :host([noctis-light-theme]) :is(.content,.band) {
    ${so}
  }
  .band {
    position:absolute; inset:auto 0 0; display:grid; gap:3px; align-content:center;
    box-sizing:border-box; font-size:var(--noctis-text-size,14px);
    line-height:1.2; font-variant-numeric:tabular-nums;
  }
  :host([noctis-light-theme]) .band {
    --noctis-room-lit:#895018;
    --noctis-room-idle:#566173;
  }
  .band[data-side] { inset:0 0 0 auto }
  .band { inset-block:0; margin-block:auto }
  .band-row { display:flex; align-items:center; justify-content:flex-end; gap:3px; min-width:0 }
  .band-identity, .band-indicators, .band .cell { box-sizing:border-box; min-width:0; overflow:clip }
  .band-identity { flex:1 0 auto }
  .band-indicators { display:flex; flex:none; gap:3px; align-items:center }
  .band .cell { flex:none }
  .band :is(button,.room-detail-choice) { height:min(44px,100cqh); gap:5px; background:transparent; user-select:none; touch-action:manipulation }
  @media (any-hover: hover) {
    :host(:not([noctis-touch])) .band button:not(:disabled):hover {
      background:color-mix(in srgb,currentColor 9%,transparent);
    }
  }
  .band .shortcut { border-radius:9px }
  .band .shortcut[data-selected] { padding-inline:2px; gap:4px; font-size:13px }
  .band .shortcut[data-selected] > ha-icon { --mdc-icon-size:min(21px,calc(var(--noctis-icon-size,24px) * 19 / 24)); --ha-icon-display-size:var(--mdc-icon-size) }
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
  .band-dual ha-icon { --mdc-icon-size:min(16px,calc(var(--noctis-icon-size,24px) * .625)); --ha-icon-display-size:var(--mdc-icon-size) }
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
  .light-shortcuts[data-room-identity][data-identity-icon] .identity { margin-inline-start:calc(var(--room-main-icon) + 13px) }
  .light-shortcuts[data-room-identity][data-identity-icon] .identity[data-icon-pending] { margin-inline-start:8px }
  .light-shortcuts .identity > span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap }
  .band .brightness-shortcut { white-space:nowrap; padding-inline:4px; gap:4px }
  .band .climate-access { font-size:12px }
  .band .area-icon {
    --mdc-icon-size:var(--room-main-icon); --ha-icon-display-size:var(--room-main-icon);
    display:block; inline-size:var(--room-main-icon); flex:none;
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
  .band .metric { background:none }
  .band [data-metric=show_temperature] .value,
  .measure-strip[data-band] [data-probe-metric=show_temperature] .value { font-size:calc(var(--noctis-text-size,14px) * 8 / 7) }
  .band [data-metric=show_temperature] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_temperature][data-emphasis] .value { font-size:calc(var(--noctis-text-size,14px) * 18.4 / 14); font-weight:650 }
  .band [data-metric=show_humidity] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_humidity][data-emphasis] .value { font-size:calc(var(--noctis-text-size,14px) * 1.08) }
  .band .metric-body .value.ambient-unavailable { font-size:12px }
  .metric[data-opening=closed] :is(ha-icon,[data-roof]) { color:var(--noctis-muted) }
  .metric[data-opening=open] :is(ha-icon,[data-roof]) {
    color:color-mix(in srgb,#e8586e 68%,var(--noctis-text));
  }
  .metric[data-opening=unknown] ha-icon { color:color-mix(in srgb,#d9a966 68%,var(--noctis-text)) }
  .metric[data-opening=unavailable] ha-icon { color:color-mix(in srgb,#9a8fd4 70%,var(--noctis-text)) }
  .value-with-trend { display:inline-flex; align-items:center; gap:2px; min-inline-size:0 }
  .trend { display:grid; place-items:center; flex:none; color:var(--noctis-muted) }
  .trend svg { display:block; inline-size:min(18px,calc(var(--noctis-icon-size,24px) * 14 / 24)); block-size:auto; aspect-ratio:1 }
  [data-emphasis] .trend svg { inline-size:min(21px,calc(var(--noctis-icon-size,24px) * .7)) }
  .trend[data-trend=up] { color:var(--noctis-temperature-warm) }
  .trend[data-trend=down] { color:var(--noctis-temperature-cold) }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .console-access { font-size:12px; min-inline-size:0; padding-inline:0; overflow:hidden }
`, Q = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function sd({ width: i, height: e }, t, n, a, s) {
  const { padding: o, gap: r, titleHeight: c, areaHeight: l, metricHeight: h } = Q, d = i - 2 * o, p = e - 2 * o, m = Math.max(0, Math.floor((p + r) / (h + r))), b = n === "vertical" || n === "manual", f = (w) => {
    const x = (d - (w - 1) * r) / w, k = t.flatMap(({ widths: q }, D) => {
      const E = q.findIndex((M) => M <= x);
      return E < 0 ? [] : [{ index: D, variant: E }];
    }).slice(0, w * m), z = Math.min(w, Math.max(1, k.length)), v = Math.ceil(k.length / z);
    let $ = p - v * h - Math.max(0, v - 1) * r;
    const C = c + (k.length ? r : 0), S = a && d >= 28 && $ >= C;
    S && ($ -= C);
    const _ = l + (S || k.length ? r : 0), T = s && d >= 28 && $ >= _;
    return {
      columns: z,
      visible: k,
      showTitle: S,
      showArea: T,
      degradation: k.reduce((q, { variant: D }) => q + D, 0)
    };
  };
  let y = f(1);
  for (let w = 2; w <= t.length; w++) {
    const x = f(w), k = x.visible.length - y.visible.length, z = Number(x.showTitle) - Number(y.showTitle), v = (x.columns - y.columns) * (b ? -1 : 1), $ = y.degradation - x.degradation;
    (k || z || (n === "auto" ? $ || v : v || $) || Number(x.showArea) - Number(y.showArea)) > 0 && (y = x);
  }
  return y;
}
function Me(i, e = !1, t = "", n = !1, a) {
  const s = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/), o = i.value ? u`<bdi class="value">${s ? u`${s[1]}<span class="measure-unit">${s[2]}</span>` : i.value}</bdi>` : g;
  return u`
    ${i.icon ? u`
      <span class="icon">
        ${e ? g : u`
          ${i.icon === "noctis:roof-open" || i.icon === "noctis:roof-closed" ? u`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${i.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${i.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : u`<ha-icon .icon=${i.icon}></ha-icon>`}
          ${i.statusIcon ? u`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : g}
        `}
      </span>
    ` : g}
    ${i.label ? u`<span class="label">${i.label}${i.value ? t : ""}</span>` : g}
    ${a && i.value ? u`<span class="value-with-trend">${o}${a}</span>` : o}
    ${i.kind === "icon" && !i.value ? a : g}
  `;
}
function Ni(i, e, t, n = !1) {
  const a = t?.content ?? "text", s = t?.mode === "console" ? "full" : t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (!G(t)) return [];
  if (s === "symbol") return [{ kind: "icon", ...o }];
  if (s === "value")
    return cn(e, n);
  if (s === "icon" || a === "icon") {
    if (i.domain === "sensor") {
      const d = cn(e, n);
      return [...d.map((p) => ({ ...p, ...o })), ...d];
    }
    return [{ kind: "icon", ...o }];
  }
  const r = [], c = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  a === "both" && s !== "compact" && r.push({ ...c, ...o }), s === "full" && r.push(c), a === "both" && r.push({ ...l, ...o }), s === "auto" && r.push(c), r.push(l);
  const h = cn(e, n);
  return a === "both" && i.domain === "sensor" && r.push(...h.map((d) => ({ ...d, ...o }))), r.push(...h), a === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...o }), r;
}
function cn(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const xs = /* @__PURE__ */ new WeakMap();
function zt(i, e) {
  const t = i?.entities;
  if (!t || !e || !A(i.areas, e)) return [];
  let n = xs.get(t);
  if (!n || n.devices !== i.devices) {
    const a = /* @__PURE__ */ new Map();
    for (const s of Object.keys(t).sort()) {
      const o = t[s];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(s)) continue;
      const r = o.area_id || A(i.devices, o.device_id)?.area_id;
      if (!r) continue;
      const c = a.get(r);
      c ? c.push(s) : a.set(r, [s]);
    }
    n = { devices: i.devices, ids: a }, xs.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function $i(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of zt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const a = A(i?.states, n), s = a?.attributes.device_class;
    typeof s == "string" && s ? t.set(n, s) : W(a) === void 0 && t.set(n, void 0);
  }
  return t;
}
function od(i, e, t) {
  return ii(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((a) => a === t) : !1;
}
function Bo(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && ii(i, t));
}
function Bi(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!od(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const a = n.unit_of_measurement;
    return !a || (i.key === "humidity" ? a === "%" : ["°C", "°F", "K"].includes(String(a)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((a) => a === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function Di(i, e, t) {
  const n = zt(i, e).filter((s) => s.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const a = A(i?.states, n[0]);
  return a && Bi(t, n[0], a) ? n : [];
}
function Dn(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && ii(i, t) ? t : void 0;
}
function ui(i, e, t) {
  const n = new Set(zt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([a, s]) => {
    if (!s || !(typeof e != "string" ? ii(e, a) : e === "opening" ? ua(a) : e === "zone" ? /^(light|binary_sensor)\./.test(a) : a.startsWith(`${e}.`))) return [];
    const o = s.attributes.friendly_name;
    return [{
      id: a,
      label: typeof o == "string" && o !== a ? `${o} (${a})` : a,
      local: n.has(a),
      matching: e === "opening" ? Wo(i, a, s) : Bi(e, a, s)
    }];
  }).sort((a, s) => Number(s.local) - Number(a.local) || a.label.localeCompare(s.label));
}
const ws = /* @__PURE__ */ new WeakMap();
function Wo(i, e, t) {
  const n = i?.connection ?? i?.entities, a = n && (ws.get(n) ?? /* @__PURE__ */ new Set());
  return t && Bi("opening", e, t) ? (a && n && (a.add(e), ws.set(n, a)), !0) : typeof t?.attributes.device_class == "string" || W(t) !== void 0 ? (a?.delete(e), !1) : a?.has(e) ?? !1;
}
function Vo(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (Lo(e).length) return [];
  const t = Go(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function Go(i, e) {
  return zt(i, e).filter((t) => ua(t) && Wo(i, t, A(i?.states, t)));
}
function Zo(i, e, t, n) {
  const a = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${a} ${n}` : a;
}
function rd(i, e, t) {
  const n = W(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const a = e.attributes.unit_of_measurement;
  return t !== void 0 ? Zo(i, Number(n), t, a) : i?.formatEntityState?.(e) || (typeof a == "string" && a ? `${n} ${a}` : n);
}
function Ko(i, e) {
  const t = W(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function cd(i, e) {
  const t = A(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, a = n ? Ko(e.entity, t) : void 0, s = n ? a === !0 ? "open" : a === !1 ? "closed" : "unknown" : "unavailable", o = t?.attributes.device_class, r = o === "window" ? mt.window : o === "garage" || o === "garage_door" ? mt.garage : mt.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? mt[e.type] : r, l = s === "unknown" ? "mdi:help-circle-outline" : s === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[s] : s === "open" && e.open_icon?.trim() || e.icon?.trim() || r[s], h = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, d = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[s];
  return { status: s, icon: l, label: h, description: d };
}
function In(i, e, t, n, a, s) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, c = t?.entities ?? Array.from(a).filter(([k, z]) => {
    if (z === void 0) return !1;
    const v = A(i?.states, k);
    return v && Bi(e, k, v);
  }).map(([k]) => k), l = Dn(e, n), h = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), d = h.map((k) => A(i?.states, k)), p = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [k, z] of d.entries()) {
      const v = rd(i, z, Ho(e) ? t?.precision ?? 1 : void 0);
      if (v !== void 0)
        return s?.push(h[k]), r ? { value: v, compactValue: v, icon: p || e.icon, unavailable: !1 } : o;
    }
    return h.length && s?.push(h[0]), o;
  }
  const m = h.map((k, z) => Ko(k, d[z]));
  s?.push(...h);
  const b = m.includes(!0), f = "coverClasses" in e, y = t?.opening_icon ? Kt[t.opening_icon] : void 0, w = !t?.entities && !l && Bo(e, a);
  if (!r || !b && (w || !m.length || m.includes(void 0))) {
    const k = f && !w && r && d.length > 0 && d.every(($) => $ && $.state !== "unavailable"), z = f ? {
      ...o,
      opening: k ? "unknown" : "unavailable",
      ...k ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : o, v = y?.closed ?? p;
    return v ? { ...z, icon: v, statusIcon: z.icon } : z;
  }
  const x = b ? y?.open ?? e.icon : y?.closed ?? e.inactiveIcon;
  return {
    value: b ? e.active : e.inactive,
    compactValue: b ? e.compactActive : e.compactInactive,
    icon: y ? x : p || x,
    statusIcon: !y && p ? x : void 0,
    unavailable: !1,
    active: b,
    opening: f ? b ? "open" : "closed" : void 0
  };
}
const pa = "var(--state-light-on-color, var(--state-light-active-color, #ffd8a4))";
function ma({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: a } = i;
  if (e === "color_temp" || e == null) {
    const s = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (s && Number.isFinite(s)) {
      const o = Math.max(0, Math.min(1, (s - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * o)}, ${Math.round(169 + 61 * o)}, ${Math.round(96 + 159 * o)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(a) && a.length === 3 && a.every((s) => Number.isInteger(s) && s >= 0 && s <= 255) && a.some((s) => s > 0) ? `rgb(${a.join(", ")})` : pa;
}
function ld(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  function o(d) {
    const p = A(n, d)?.attributes.entity_id;
    return Array.isArray(p) ? p.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== d) : [];
  }
  function r(d, p) {
    if (!(d === p || s.has(d))) {
      s.add(d);
      for (const m of o(d)) r(m, p);
    }
  }
  function c(d) {
    if (a.has(d)) return;
    a.add(d);
    const p = A(n, d);
    if (!p) return;
    const m = o(d), b = m.filter((f) => ["on", "off"].includes(A(n, f)?.state ?? ""));
    if (b.length && (b.length === m.length || p.state !== "on")) b.forEach(c);
    else if (p.state === "on") {
      t.set(d, p);
      for (const f of m) r(f, d);
    }
  }
  e.forEach(c);
  let l = 0;
  const h = /* @__PURE__ */ new Set();
  for (const [d, p] of t) {
    if (s.has(d)) continue;
    const { brightness: m, color_mode: b, supported_color_modes: f } = p.attributes, w = !(b === "onoff" || Array.isArray(f) && f.length === 1 && f[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, w), w > 0 && h.add(ma(p));
  }
  return { power: l, color: h.size === 1 ? [...h][0] : pa };
}
const dd = F`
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
  .standard-light[data-style=horizontal][data-direction=vertical] {
    background:linear-gradient(180deg,color-mix(in srgb,currentColor 27%,transparent),transparent 90%);
  }
  .standard-light[data-style=horizontal][data-direction=center] {
    background:radial-gradient(ellipse closest-side at center,
      color-mix(in srgb,currentColor 36%,transparent) 0% 40%,color-mix(in srgb,currentColor 9%,transparent) 84%,transparent 100%);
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
`;
function Qe(i, e, t, n, a = n, s) {
  if (!G(t)) return;
  const o = e === Ce.mode ? void 0 : t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: a,
    icon: o || s || e.icon,
    statusIcon: o ? s : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (o || e === Ce.mode ? "both" : "text") }, [h] = Ni(r, c, l), [d] = !t?.mode || t.mode === "auto" ? Ni(r, c, { ...l, mode: "compact" }) : [h], p = e === Ce.mode ? "mode" : e === Ce.target_temperature ? "setpoint" : e === Ce.current_temperature ? "equipment-temperature" : e === we.power ? "power" : e === we.brightness ? "brightness" : e === we.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: p,
    inline: ye(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: h,
    narrow: d,
    powerIcon: e === we.power && !o && !t?.content && (!t?.mode || t.mode === "auto") ? s : void 0
  });
}
const hd = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], ga = ["hs", "xy", "rgb", "rgbw", "rgbww"], pi = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, ud = {
  off: "#8a98ab",
  heat: "#ec783a",
  cool: "#459ded",
  auto: "#a68aef",
  heat_cool: "#a68aef",
  fan_only: "#30adbc",
  dry: "#459ded"
};
function Yo(i) {
  return [da(i), A(ud, i) ?? "#94a3b8"];
}
function ie(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function Jo(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function Xo(i, e, t, n, a, s) {
  const o = ie(n), r = ie(a);
  if (o === void 0 || r === void 0 || r < o) return;
  const c = ie(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= o && c <= r ? c : void 0, min: o, max: r, step: s };
}
function Pn(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function $s(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function pd(i, e) {
  const t = String(i.attributes.color_mode), n = Pn(e), a = Pn(i.attributes.rgb_color);
  if (i.state !== "on" || !ga.includes(t) || !n || !a) return !1;
  const s = t === "hs" || t === "xy", o = (l) => s ? Math.max(...l) / 255 : 1, r = o(a), c = o(n);
  return r > 0 && c > 0 && a.every(
    (l, h) => Math.abs(l / r - n[h] / c) <= 2
  );
}
function md(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Ue, i) ? Ue[i] : i;
}
function fa(i, e, t) {
  const n = t.global_entity, a = Di(i, e, "light").filter((o) => o !== n), s = [...new Set(t.entities ?? (a.length === 1 ? a : []))].filter((o) => o !== n && Se("light", o)).map((o) => ({ id: o, global: !1 }));
  return Se("light", n) && s.unshift({ id: n, global: !0 }), s;
}
function Qo(i) {
  const e = Jo(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => hd.includes(t)),
      show_color: e.some((t) => ga.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function er(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? Jo(i.attributes.hvac_modes) : void 0, t = ie(i?.attributes.supported_features), n = (a) => t === void 0 ? void 0 : !!(t & a);
  return {
    modes: e,
    single: n(pi.targetTemperature),
    range: n(pi.targetRange),
    on: n(pi.turnOn),
    off: n(pi.turnOff)
  };
}
function gd(i, e, t) {
  const n = e.attributes, a = Qo(e), s = e.state === "on", o = s ? "Allumé" : "Éteint", r = i.readings?.power;
  if (G(r) && (t.power = s ? "on" : "off"), t.compactIcon = r?.icon && ye(r) ? r.icon : s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", s && i.show_indicator !== !1 && (t.indicator = ma(e)), Qe(
    t,
    we.power,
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
        confirmed: (h) => h.state === l
      });
  }
  if (a?.show_brightness) {
    const c = ie(n.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (ye(i.readings?.brightness) && (t.compactValue = `${l}%`), Qe(t, we.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
      confirmed: (h, d) => h.state === "on" && typeof d.brightness_pct == "number" && Math.abs((ie(h.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (a?.show_color) {
    const c = ga.includes(String(n.color_mode)) ? Pn(n.rgb_color) : void 0;
    e.state === "on" && c && Qe(t, we.color, i.readings?.color, $s(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && G(i.readings?.color) ? $s(c) : void 0
      }],
      confirmed: (l, h) => pd(l, h.rgb_color)
    });
  }
  if (a?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? ie(n.color_temp_kelvin) : void 0, l = Xo(
      "color_temp_kelvin",
      "Température de couleur (K)",
      G(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && Qe(t, we.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (h, d) => h.state === "on" && h.attributes.color_mode === "color_temp" && h.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function fd(i, e, t, n, a) {
  const s = n.attributes, o = $t(e), r = er(n), c = r.modes ?? [], l = r.range && (!r.single || n.state === "heat_cool" || ie(s.temperature) === void 0 && ie(s.target_temp_low) !== void 0 && ie(s.target_temp_high) !== void 0), h = r.single && n.state !== "heat_cool" && !l, d = typeof s.temperature_unit == "string" ? s.temperature_unit : i?.config?.unit_system?.temperature, p = (f) => {
    const y = ie(s[f]);
    return y === void 0 ? "Indisponible" : Zo(i, y, t, d);
  }, m = e.show_mode !== !1 && G(e.readings?.mode), b = e.show_target_temperature !== !1 && G(e.readings?.target_temperature);
  if (m || e.display || o.explicit) {
    const f = md(n.state), [y, w] = Yo(n.state);
    a.bandMode = { key: n.state, label: f, color: w }, a.compactIcon = y, m && (a.mode = a.bandMode, Qe(a, Ce.mode, e.readings?.mode, f, f, y));
  }
  if (e.show_current_temperature !== !1 && Qe(a, Ce.current_temperature, e.readings?.current_temperature, p("current_temperature")), (b || o.band_targets) && (l || h)) {
    const f = o.explicit || e.display ? o.band_targets : ye(e.readings?.target_temperature);
    f && n.state !== "off" && !l && ie(s.temperature) !== void 0 && (a.compactValue = p("temperature").replace(/\s/g, "")), f && n.state !== "off" && l && ie(s.target_temp_low) !== void 0 && ie(s.target_temp_high) !== void 0 && (a.compactRange = [p("target_temp_low").replace(/\s/g, ""), p("target_temp_high").replace(/\s/g, "")]), b && Qe(a, Ce.target_temperature, e.readings?.target_temperature, l ? `${p("target_temp_low")} – ${p("target_temp_high")}` : p("temperature"));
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
      confirmed: (y) => y.state === "off"
    });
  }
  for (const [f, y] of Object.entries(Ue))
    !c.includes(f) || e.modes?.[f] === !1 || a.commands.push({
      key: `mode_${f}`,
      label: y,
      service: "set_hvac_mode",
      data: { hvac_mode: f },
      pressed: m ? n.state === f : void 0,
      confirmed: (w) => w.state === f
    });
  if (e.show_setpoint !== !1 && (l || h)) {
    const f = ie(s.target_temp_step), w = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: x, label: k }) => Xo(
      x,
      d ? `${k} (${d})` : k,
      b ? s[x] : void 0,
      s.min_temp,
      s.max_temp,
      f !== void 0 && f > 0 ? f : "any"
    ));
    w.every((x) => x !== void 0) && a.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: w.map((x) => ({ ...x, unit: d })),
      mode: n.state,
      confirmed: (x, k) => x.state === n.state && w.every(({ key: z }) => Math.abs((ie(x.attributes[z]) ?? 1 / 0) - Number(k[z])) < 1e-6)
    });
  }
}
function jn(i, e, t = !1) {
  const n = [], a = (l, h, d = !1) => {
    const p = A(i?.states, h), m = i?.connected !== !1 && W(p) !== void 0 && (l !== "light" || p?.state === "on" || p?.state === "off"), b = p?.attributes.friendly_name, f = typeof b == "string" && b.trim() ? b : h, y = {
      id: h,
      domain: l,
      label: d ? `Éclairage global : ${f}` : f,
      available: m,
      readings: [],
      commands: []
    };
    m && p && (l === "light" && s && gd(s, p, y), l === "climate" && o && fd(i, o, e.metrics?.temperature?.precision ?? 1, p, y), (l === "light" ? s : o)?.enabled === !1 && (y.commands = [])), (!m || y.readings.length || y.commands.length || t && (d || l === "climate")) && n.push(y);
  }, { lighting: s, climate: o } = e;
  if (s && (s.enabled !== !1 || s.information) && Object.keys(we).some((l) => s[`show_${l}`] !== !1 || G(s.readings?.[l])))
    for (const { id: l, global: h } of fa(i, e.area, s)) a("light", l, h);
  const r = o?.auto_entity ? Di(i, e.area, "climate") : [], c = o?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (o && (o.enabled !== !1 || o.information) && Se("climate", c)) {
    const l = [
      o.show_mode !== !1 && G(o.readings?.mode),
      o.show_current_temperature !== !1 && G(o.readings?.current_temperature),
      o.show_target_temperature !== !1 && G(o.readings?.target_temperature),
      o.show_setpoint,
      o.show_turn_on,
      o.show_turn_off
    ];
    ($t(o).explicit || l.some((h) => h !== !1) || Object.keys(Ue).some((h) => o.modes?.[h] !== !1)) && a("climate", c);
  }
  return n;
}
function tr(i, e, t) {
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
function _s(i, e) {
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
  if (t.has(e.field)) return tr(i, t, n);
}
function Ln(i, e, t, n, a) {
  return u`<select class="room-detail-picker" aria-label=${e} title=${e} ?disabled=${n}
    data-band-focus=${a ?? g}
    @change=${(s) => {
    s.stopPropagation();
    const o = s.currentTarget, r = o.value;
    o.value = "", i.some((c) => c.id === r) && t(r);
  }}>
    <option value="" selected disabled>Choisir une entité</option>
    ${i.map(({ id: s, label: o }) => u`<option value=${s}>${o === s ? o : `${o} · ${s}`}</option>`)}
  </select>`;
}
function Lt(i, e, t, n, a, s, o = e, r) {
  return i.length > 1 ? u`<span class=${`${a} room-detail-choice`} title=${o}>
    <span aria-hidden="true">${s}</span>${Ln(i, e, t, n, r)}
  </span>` : u`<button type="button" class=${a} aria-label=${e} title=${o}
    data-band-focus=${r ?? g}
    ?disabled=${n || !i.length} @click=${(c) => {
    c.stopPropagation(), c.detail <= 1 && i[0] && t(i[0].id);
  }}>${s}</button>`;
}
const bd = F`
  .room-detail-choice { position:relative; cursor:pointer }
  .room-detail-choice > [aria-hidden=true] { min-width:0; display:contents }
  select.room-detail-picker {
    opacity:0; cursor:pointer; position:absolute; inset:0; width:100%; height:100%; z-index:2;
  }
  .room-detail-choice:has(.room-detail-picker:focus-visible) {
    outline:2px solid var(--noctis-focus); outline-offset:-2px;
  }
`, vd = 12e3, yd = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function ks(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && A(
    A(i.services, e),
    t
  ));
}
class xd {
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
      const a = A(e.states, t);
      !a || W(a) === void 0 || (n.command.mode !== void 0 && a.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(a, n.data) && this.finish(t, n, "État confirmé."));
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
    const c = s(), l = jn(c, a).find((y) => y.id === t), h = l?.commands.find((y) => y.key === n);
    if (!l || !h || h.pressed || !c?.callService || !ks(c, l.domain, h.service)) return;
    const d = e.currentTarget.closest(".command");
    if (h.mode !== void 0 && !r && d?.getAttribute("data-mode") !== h.mode) return;
    const p = d?.querySelectorAll("input") ?? [], m = r ? _s(h, r) : tr(h, new Map(Array.from(p, ({ name: y, value: w }) => [y, w])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const b = A(c.states, t);
    if (b && h.confirmed(b, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const f = {
      command: h,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, f, "État non confirmé dans le délai prévu."), vd)
    };
    this.pending.set(t, f), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, h.service, m, { entity_id: t }, !1), this.pending.get(t) !== f) return;
      f.acknowledged = !0, f.uncertain ? this.finish(t, f, f.uncertain) : this.updateStates(s());
    } catch (y) {
      const w = N(y) && ["unauthorized", "forbidden", "permission_denied"].includes(String(y.code));
      this.finish(t, f, w ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, n, a) {
    const { id: s, label: o } = e, r = this.pending.has(s), c = (d) => a(d, s, t.key), l = `${t.label} — ${o}`;
    if (!t.fields) {
      const d = e.domain === "climate" && t.key !== "on" ? Yo(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return u`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${d ? `--mode-accent:${d[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${r || t.pressed ? "true" : g}
        ?disabled=${n} @click=${c}>
        <ha-icon aria-hidden="true" .icon=${d?.[0] ?? `mdi:${yd[t.key] ?? "tune"}`}></ha-icon>
      </button>`;
    }
    const h = t.fields[0];
    if (h.type === "color") return u`<div class="command swatches">
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${h.key} .value=${ee(h.value ?? "#000000")}
          ?disabled=${n || r} @change=${c}>
      </label>
    </div>`;
    if (t.key === "brightness") {
      const d = `${s}:${t.key}`, p = this.gestures.has(d), m = () => {
        const b = this.gestures.get(d);
        this.gestures.delete(d), b === !1 && this.host.requestUpdate(), b === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      };
      return u`<label class="command slider">
        <input type="range" aria-label=${h.label} name=${h.key}
          min=${h.value === void 0 ? h.min - 1 : h.min} max=${h.max} step=${h.step}
          .value=${p ? le : ee(String(h.value ?? h.min - 1))}
          aria-valuetext=${p ? le : h.value === void 0 ? ee("À régler") : g}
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
        f.valueAsNumber < h.min && (f.valueAsNumber = h.min), f.removeAttribute("aria-valuetext");
      }}
          @keydown=${(b) => {
        b.repeat && b.preventDefault();
      }}
          ?disabled=${n || r} @change=${(b) => {
        m(), c(b);
      }}>
      </label>`;
    }
    return t.fields.every((d) => d.type === "number" && d.value !== void 0) ? u`<div class="setpoints">${pe(t.fields, (d) => `${t.mode}:${d.key}`, (d) => {
      if (d.type !== "number" || d.value === void 0) return g;
      const p = d.value, m = d.key === "target_temp_low" ? "heat" : d.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = (f) => {
        const y = { field: d.key, mode: t.mode, displayed: p, direction: f }, w = `${f > 0 ? "Augmenter" : "Diminuer"} la ${d.label.toLowerCase()} — ${o}`, x = r || !_s(t, y);
        return u`<button type="button" aria-label=${w} title=${w} aria-disabled=${String(n || x)}
            @click=${(k) => {
          !n && !x && a(k, s, t.key, y);
        }}>
            ${f > 0 ? "+" : "−"}</button>`;
      };
      return u`<div class="setpoint" data-tone=${m}>
          <div class="stepper">${b(-1)}<b title=${d.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(p)}°
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : u`<div class="command target" data-mode=${t.mode ?? g}>
      ${t.fields.map((d) => d.type === "number" ? u`
        <label>
          <input type="number" aria-label=${d.label} name=${d.key} .value=${String(d.value ?? "")}
            min=${d.min} max=${d.max} step=${d.step} ?disabled=${n || r}
            @keydown=${(p) => {
      p.key === "Enter" && c(p);
    }}>
        </label>` : g)}
      <button type="button" title=${l} aria-label=${l}
        ?disabled=${n || r} @click=${c}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, a, s, o, r, c = !0) {
    const l = Math.max(1, Math.floor((a + 4) / 328)), h = Math.max(1, Math.floor((s + 1) / 42)), d = l * h, p = e.slice(0, d);
    d > 1 && e.length > d && e.at(-1)?.domain === "climate" && (p[d - 1] = e[e.length - 1]);
    const m = (a + 4) / Math.max(1, Math.min(l, p.length)) - 4, b = (w) => {
      const { id: x, label: k, commands: z } = w, v = t ? "" : this.messages.get(x), $ = k.startsWith("Éclairage global : ") ? "Éclairage" : k === o ? w.domain === "light" ? "Lumière" : "Climat" : k, C = w === p.at(-1) && e.length > d ? e : [w];
      let S = m - 130;
      const _ = [...z].sort((T, q) => +(q.key === "temperature") - +(T.key === "temperature")).filter(({ key: T }) => {
        if (T === "range" || T === "color_temperature") return !1;
        const q = T === "brightness" ? 90 : T === "temperature" ? 128 : 36;
        return S < q ? !1 : (S -= q, !0);
      });
      return u`<section class="equipment-item noctis-panel" aria-label=${k}
        style=${w.mode ? `--hvac:${w.mode.color}` : g}>
        <div class="caption">
          ${c ? u`<strong title=${k}>${$}</strong>` : Lt(
        C,
        C.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${k}`,
        this.openDetails,
        t,
        "caption-link",
        $
      )}
          ${w.available ? w.readings.filter((T) => T.inline).slice(0, 1).map(({ narrow: T, description: q, powerIcon: D }) => u`
               <span ?data-power=${!!D} ?data-hvac-reading=${!!w.mode}
                 title=${q} aria-label=${q}>${D ? u`
                <ha-icon aria-hidden="true" .icon=${D} ?data-lit=${D === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${q}</span>` : Me(T)}</span>`) : "Indisponible"}
        </div>
        ${pe(_, ({ key: T, mode: q }) => `${T}:${q}`, (T) => this.command(
        w,
        T,
        t || !ks(n, w.domain, T.service),
        r
      ))}
        <span role="status" class="sr-only">${v ?? ""}</span>
        ${c ? f(w, C) : g}
      </section>`;
    }, f = (w, x) => Lt(
      x,
      x.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${w.label}`,
      this.openDetails,
      t,
      c ? "more" : "caption-link",
      c ? x.length > 1 && e.length > d ? u`<b>+${e.length - d}</b>` : u`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails",
      t ? "Détails" : this.messages.get(w.id) ?? "Détails"
    ), y = m < 134 || s < 38;
    return u`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
        style=${`--tracks:${y ? 1 : Math.min(l, p.length)}`}>
      ${y ? f(p[0], e) : pe(p, ({ id: w }) => w, b)}
    </div>`;
  }
}
const wd = F`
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
  ${ei(F`.equipment > .more`)}
  .equipment > .more { width:100%; height:100%; overflow:clip }
  .equipment > .more ha-icon { --mdc-icon-size:min(var(--room-icon),75cqmin); --ha-icon-display-size:min(var(--room-icon),75cqmin) }
  button[aria-pressed=true]:where(:not(.lighting-lamp)) { box-shadow:inset 0 0 0 1px var(--noctis-focus) }
  @media (any-hover: hover) {
    :host(:not([noctis-touch])) button:hover:where(:not(.lighting-lamp)) { box-shadow:inset 0 0 0 1px var(--noctis-focus) }
  }
  button[aria-pressed=true]:where(:not(.lighting-lamp)) {
    background:color-mix(in srgb,var(--noctis-focus) 24%,var(--noctis-input-surface));
  }
  ha-card[data-background-opacity] .equipment :is(button:not(.caption-link,.more),select) {
    background:color-mix(in srgb,var(--noctis-input-surface) var(--noctis-background-opacity),transparent);
  }
  ha-card[data-background-opacity] .equipment button[aria-pressed=true]:not(.caption-link,.more) {
    background:color-mix(in srgb,color-mix(in srgb,var(--noctis-focus) 24%,var(--noctis-input-surface))
      var(--noctis-background-opacity),transparent);
  }
  .caption ha-icon { --mdc-icon-size:min(18px,calc(var(--noctis-icon-size,24px) * .625)); --ha-icon-display-size:var(--mdc-icon-size) }
  .caption:has([data-power]) { display:flex; align-items:center; gap:5px }
  .caption > [data-power] { flex:none; order:-1 }
  .caption [data-lit] { color:var(--noctis-focus) }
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
`, ir = "var(--noctis-focus)", $d = 500, Rn = "collective";
function ln(i, e, t) {
  const n = A(i?.entities, e), a = A(i?.states, e), s = No(i, e), o = i?.connected === !1 ? void 0 : a?.state, r = a?.attributes.icon, c = o === "on", l = c ? "turn_off" : "turn_on", h = Oo(i, o), d = c && a ? ma(a) : ir;
  return {
    id: e,
    on: c,
    actionable: h,
    color: d,
    service: l,
    unavailable: !c && o !== "off",
    label: Do(i, e, t),
    icon: n?.icon || typeof r == "string" && r || (s ? "mdi:lightbulb-group-outline" : c ? "mdi:lightbulb-on-outline" : "mdi:lightbulb-outline"),
    status: c ? "Allumée" : o === "off" ? "Éteinte" : "Indisponible"
  };
}
function _d(i, e, t) {
  const { on: n, actionable: a, targets: s } = Io(i, t);
  return {
    id: Rn,
    on: n,
    actionable: a,
    color: n ? pa : ir,
    unavailable: !s.length,
    label: Je(i?.areas, e) || (e ? "Zone sans nom" : "Lumières sélectionnées"),
    icon: A(i?.areas, e)?.icon?.trim() || "mdi:lightbulb-group-outline",
    status: t.length ? s.length ? n ? "Allumé" : "Éteint" : "Indisponible" : "Aucune lumière"
  };
}
class nr {
  constructor(e, t, n, a, s) {
    this.host = e, this.hass = t, this.isReadOnly = n, this.openDetails = a, this.single = s, e.addController(this);
  }
  host;
  hass;
  isReadOnly;
  openDetails;
  single;
  press;
  pending = /* @__PURE__ */ new Set();
  collectiveGuardUntil = 0;
  hostDisconnected() {
    this.cancel();
  }
  cancel() {
    this.single?.cancel(), this.stopPress(!0), this.press = void 0;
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
      controlsAtStart: this.single?.controlsAvailable,
      timer: setTimeout(() => {
        if (this.single) {
          a.held = !0;
          return;
        }
        this.stopPress(!0), t !== Rn && n.isConnected && !n.disabled && !this.isReadOnly() && this.openDetails(t);
      }, $d)
    };
    n.setPointerCapture(a.pointer);
  }
  endPress(e, t) {
    const n = this.press;
    n?.pointer === e.pointerId && (n.finished = !0, this.stopPress(t || this.moved(e, n)), this.single && n.held && !n.blocked && (n.blocked = !0, e.isTrusted && n.target.isConnected && !n.target.disabled && this.single.run("hold", n.id, n.controlsAtStart)));
  }
  async activate(e, t, n) {
    e.stopPropagation();
    const a = this.press;
    if (this.stopPress(!1), this.press = void 0, !e.isTrusted || this.isReadOnly() || !this.host.isConnected || this.pending.has(t) || e.detail > 0 && (a?.id !== t || a.target !== e.currentTarget || a.blocked)) return;
    if (this.single) {
      this.single.tap(t, e.detail === 0, a?.controlsAtStart);
      return;
    }
    const s = this.hass(), o = n ? Io(s, n) : ln(s, t);
    if (!(!s?.callService || !o.actionable || this.pending.has(Rn))) {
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
  renderSingle(e, t) {
    return this.renderLamp(ln(this.hass(), e, t), !1);
  }
  renderLamp(e, t, n) {
    const { id: a, label: s, icon: o, status: r, on: c, color: l, actionable: h } = e, d = !n && (!this.single || this.single.hasHold), p = !this.isReadOnly() && (this.single?.enabled ?? h), m = [d && "ArrowDown ContextMenu Shift+F10", this.single?.canDouble && "Shift+Enter"].filter(Boolean).join(" ");
    return u`<button type="button" class=${t ? "lighting-lamp lighting-primary" : "lighting-lamp"}
      data-entity=${a} ?data-on=${c} ?data-unavailable=${e.unavailable} style=${V({ "--lamp-color": l })}
      title=${`${s} · ${r}`}
      aria-label=${n ? `${s}, commande collective` : t ? `${s}, lumière principale` : s}
      aria-describedby=${`lighting-state-${a}`}
      aria-pressed=${String(c)} aria-busy=${String(this.pending.has(a))}
      aria-haspopup=${n || this.single ? g : "dialog"} aria-keyshortcuts=${p && m || g}
      ?disabled=${!p}
      @pointerdown=${(b) => this.startPress(b, a)}
      @pointermove=${(b) => {
      const f = this.press;
      f?.pointer === b.pointerId && this.moved(b, f) && this.stopPress(!0);
    }}
      @pointerup=${(b) => this.endPress(b, !1)}
      @pointercancel=${(b) => this.endPress(b, !0)}
      @lostpointercapture=${(b) => {
      this.press?.pointer === b.pointerId && !this.press.finished && this.stopPress(!0);
    }}
      @touchend=${(b) => {
      this.press?.target === b.currentTarget && this.press.blocked && b.preventDefault();
    }}
      @contextmenu=${(b) => b.preventDefault()}
      @keydown=${(b) => {
      if (b.repeat) {
        b.preventDefault();
        return;
      }
      !b.isTrusted || this.isReadOnly() || (this.single?.hasDouble && b.shiftKey && b.key === "Enter" ? (b.preventDefault(), b.stopPropagation(), this.cancel(), this.single.run("double_tap", a)) : d && (b.key === "ArrowDown" || b.key === "ContextMenu" || b.shiftKey && b.key === "F10") && (b.preventDefault(), b.stopPropagation(), this.cancel(), this.openDetails(a)));
    }}
      @click=${(b) => {
      this.activate(b, a, n);
    }}>
      <span class="lighting-icon"><ha-icon aria-hidden="true" .icon=${e.unavailable && !n ? "mdi:lightbulb-alert-outline" : o}></ha-icon></span>
      <span class="lighting-name">${s}</span>
      <span class="lighting-state" id=${`lighting-state-${a}`}>${r}</span>
    </button>`;
  }
  render(e) {
    const t = this.hass(), n = e.lighting_mode, { primary: a, secondary: s } = ha(e), o = (w) => ln(t, w, A(n?.aliases, w)), r = n?.collective ? _d(t, e.area, s) : a ? o(a) : void 0, c = s.map(o), l = (r && !n?.collective ? [r, ...c] : c).filter((w) => w.on), h = l.length, d = Je(t?.areas, e.area), p = e.show_name === !1 ? void 0 : e.name?.trim() || d || "Pièce", m = e.show_area !== !1 && d !== p ? d : void 0, { effect: b, axis: f, strength: y } = la(e);
    return u`
      <div class="room-lighting" ?data-named=${!!p && !!e.name?.trim()} data-layout=${n?.layout ?? "horizontal"}
        data-arrangement=${n?.arrangement ?? "line"} data-effect=${b} data-direction=${f}
        style=${V({
      "--lighting-intensity": String(y),
      "--lighting-title": e.title_size ? `${e.title_size}px` : void 0
    })}>
        ${n?.global_glow && h && y > 0 ? u`<div class="lighting-halo" aria-hidden="true"
          style=${V({ "--halo-share": String(1 / Math.sqrt(h)) })}>
          ${pe(l, (w) => w.id, (w, x) => u`<span style=${V({
      "--lamp-color": w.color,
      "--halo-position": `${(x + 0.5) / h * 100}%`
    })}></span>`)}</div>` : g}
        ${p || m ? u`<header class="lighting-heading">
          ${p ? u`<h2 title=${p}>${p}</h2>` : g}
          ${m ? u`<span class="lighting-area">${m}</span>` : g}
        </header>` : g}
        <div class="lighting-controls">
          ${r ? this.renderLamp(r, !0, n?.collective ? s : void 0) : u`<div class="lighting-primary lighting-placeholder">
            Choisir une lumière principale</div>`}
          ${c.length ? u`<div class="lighting-secondary" role="group" aria-label="Lumières secondaires">
            ${pe(c, (w) => w.id, (w) => this.renderLamp(w, !1))}</div>` : g}
        </div>
      </div>`;
  }
}
const ar = F`
  .lighting-lamp, .lighting-placeholder {
    position:relative; isolation:isolate; box-sizing:border-box; min-inline-size:0; min-block-size:44px;
    margin:0;
    display:grid; justify-items:center; align-content:center; gap:2px;
    padding:3px 2px; border:1px solid transparent; border-radius:10px;
    color:var(--noctis-text); font:inherit; line-height:1.15; text-align:center; overflow-wrap:anywhere;
  }
  .lighting-primary {
    border-color:var(--noctis-border);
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
  [data-effect=horizontal][data-direction=horizontal] .lighting-lamp { --lighting-angle:90deg }
  [data-effect=horizontal][data-direction=vertical] .lighting-lamp { --lighting-angle:180deg }
  [data-effect=horizontal][data-direction=center] .lighting-lamp[data-on]::before {
    background-image:radial-gradient(ellipse closest-side at center,
      var(--lamp-highlight) 0% 40%,var(--lamp-fade) 84%,transparent 100%);
  }
  [data-effect=uniform] .lighting-lamp[data-on]::before { --lamp-fade:var(--lamp-highlight) }
  [data-effect=halo] .lighting-lamp[data-on]::before {
    background-image:linear-gradient(var(--lighting-angle),var(--lamp-highlight),transparent 90%),
      radial-gradient(ellipse at center,var(--lamp-fade),transparent 70%);
  }
  [data-effect=outline] .lighting-lamp[data-on]::before { box-shadow:inset 0 0 0 2px var(--lamp-highlight) }
  [data-effect=none] .lighting-lamp[data-on]::before { content:none }
`, kd = F`
  ${ei(F`.room-lighting :is(.lighting-lamp, .lighting-placeholder)`, F`::after`)}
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
    overflow:auto;
    --lighting-border:var(--ha-card-border-width,1px);
  }
  :host([noctis-lighting-fixed]) .viewport {
    container: lighting / size;
    contain-intrinsic-block-size: var(--lighting-two-rows);
  }
  :host([noctis-lighting-fixed]) .room-lighting { min-block-size:0 }
  .room-lighting {
    --lighting-angle:90deg;
    --lighting-minimum:var(--lighting-two-rows);
    position:relative; isolation:isolate; box-sizing:border-box;
    min-block-size:calc(var(--lighting-minimum) - 2 * var(--lighting-border));
    block-size:100%;
    display:flex; flex-direction:column; gap:5px; padding:7px 8px;
  }
  .room-lighting[data-arrangement=stack], .room-lighting[data-layout=vertical] {
    --lighting-minimum:var(--lighting-three-rows);
  }
  .room-lighting[data-layout=vertical] { --lighting-angle:180deg }
  .lighting-heading { flex:none; min-block-size:20px; padding-inline:3px; }
  .lighting-heading h2 {
    white-space:normal; overflow:visible; overflow-wrap:anywhere; text-overflow:clip;
    font-size:var(--lighting-title,calc(var(--noctis-text-size,12px) * 1.5)); line-height:1.15;
  }
  .lighting-area { color:var(--noctis-muted); font-size:var(--noctis-text-size,12px); line-height:1.24; overflow-wrap:anywhere }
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
  ${ar}
  [data-icon-size] .room-lighting .lighting-lamp {
    --lamp-icon:min(calc(var(--noctis-icon-size) * .75),36px,22cqw);
  }
  [data-icon-size] .room-lighting .lighting-primary {
    --lamp-icon:min(calc(var(--noctis-icon-size) * 1.125),54px,27cqw);
  }
  [data-icon-size] .room-lighting .lighting-icon ha-icon {
    --mdc-icon-size:var(--lamp-icon); --ha-icon-display-size:var(--lamp-icon);
  }
  @container lighting (height < 165px) {
    [data-icon-size] .room-lighting .lighting-lamp { --lamp-icon:min(calc(var(--noctis-icon-size) * .75),23px,20cqw) }
    [data-icon-size] .room-lighting .lighting-primary { --lamp-icon:min(calc(var(--noctis-icon-size) * 1.125),34px,26cqw) }
  }
  @container lighting (height < 100px) {
    [data-icon-size] .room-lighting .lighting-primary { --lamp-icon:min(calc(var(--noctis-icon-size) * 5 / 6),26px,26cqw) }
  }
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
      grid-template-columns:max(1.55em,var(--lamp-icon,0px)) minmax(0,1fr); justify-items:start; align-items:center;
      column-gap:5px; padding-inline:5px; text-align:start;
    }
    .room-lighting[data-arrangement=stack][data-layout=horizontal] .lighting-secondary .lighting-icon,
    .room-lighting[data-layout=vertical] .lighting-primary .lighting-icon { grid-row:1 / span 2 }
  }
  @container (min-width:340px) {
    .room-lighting[data-arrangement=stack][data-layout=horizontal] .lighting-secondary .lighting-lamp,
    .room-lighting[data-layout=vertical] .lighting-primary.lighting-lamp {
      grid-template-columns:max(1.55em,var(--lamp-icon,0px)) minmax(0,1fr) minmax(0,auto);
    }
    .room-lighting[data-arrangement=stack][data-layout=horizontal] .lighting-secondary .lighting-icon,
    .room-lighting[data-layout=vertical] .lighting-primary .lighting-icon { grid-row:auto }
  }
  /* Fixed rows must not inherit the natural minimum of an automatic stack.
     Keep 44 px controls, with scrolling confined to surplus secondary lamps. */
  @container lighting (height < 165px) {
    .room-lighting { padding:3px; gap:3px }
    .room-lighting:is([data-layout=vertical],[data-arrangement=stack]) .lighting-heading { display:none }
    .room-lighting .lighting-controls { min-block-size:0 }
    .room-lighting .lighting-secondary { min-block-size:0; overflow:auto; grid-auto-rows:minmax(44px,1fr) }
    .room-lighting[data-layout=vertical] .lighting-controls { grid-template-rows:repeat(2,minmax(0,1fr)); gap:2px }
    .room-lighting[data-layout=vertical] .lighting-secondary { padding-block-start:2px }
    .room-lighting .lighting-lamp { gap:1px; padding:2px; overflow:hidden }
    .room-lighting :is(.lighting-name,.lighting-state) {
      max-inline-size:100%; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:min(var(--noctis-text-size,12px),13px);
    }
    .room-lighting[data-layout=vertical] .lighting-secondary .lighting-state { display:none }
    .room-lighting[data-layout=vertical] .lighting-primary { column-gap:6px }
  }
  @container lighting (height < 100px) {
    .room-lighting .lighting-heading { display:none }
    .room-lighting[data-layout] .lighting-controls { grid-template: minmax(0,1fr) / repeat(2,minmax(0,1fr)); gap:3px }
    .room-lighting[data-layout] .lighting-secondary {
      grid-template: minmax(0,1fr) / none; grid-auto-flow:column; grid-auto-columns:minmax(44px,1fr);
      padding:0; margin:0; border:0;
    }
    .room-lighting[data-layout] .lighting-lamp { display:flex; flex-direction:column; align-items:center; justify-content:center }
    .room-lighting .lighting-lamp .lighting-state { display:none }
    .room-lighting .lighting-primary .lighting-icon ha-icon { --mdc-icon-size:var(--lamp-icon,20px); --ha-icon-display-size:var(--mdc-icon-size) }
  }
  /* Keep a deliberate title above two tight rows or beside a single row,
     without reducing the 44 px controls or changing the Lovelace slot. */
  @container lighting (height < 165px) {
    .room-lighting[data-named][data-layout] .lighting-heading { display:block; min-inline-size:0; min-block-size:0 }
    .room-lighting[data-named] .lighting-area { display:none }
    .room-lighting[data-named] .lighting-heading h2 {
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-size:min(var(--lighting-title,14px),14px);
    }
  }
  @container lighting (height < 100px) {
    .room-lighting[data-named] { flex-direction:row }
    .room-lighting[data-named] .lighting-controls { min-inline-size:0 }
    .room-lighting[data-named] .lighting-heading { flex:0 1 min(25%,8rem); align-self:center }
  }
  @container lighting (height < 100px) and (width < 230px) {
    .room-lighting[data-named][data-layout] .lighting-heading { display:none }
  }
  @container lighting (width < 190px) and (height < 165px) {
    .room-lighting .lighting-state { display:none }
  }
`, zs = 184, zd = { up: -45, down: 45, steady: 0 };
function dn(i, e = !1) {
  const t = Fi(i) ?? 24;
  return Math.ceil(e ? Math.min(21, t * 0.7) : Math.min(18, t * 14 / 24)) + 2;
}
function As(i) {
  return u`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${zd[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class Ad extends X {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  moreInfo = (e) => {
    e && this.isConnected && !this.inEditor() && Fe(this, e);
  };
  panel = new xd(this, this.moreInfo);
  roomLighting = new nr(this, () => this.homeAssistant, () => this.inEditor(), this.moreInfo);
  temperatureTrend = new Mi(() => this.requestUpdate());
  humidityHistory = new Mi(() => this.requestUpdate());
  config;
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
  viewportSize;
  viewportBlockInsets = 0;
  observer;
  static getConfigElement() {
    return document.createElement(En);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Nn, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    if (this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.config?.mode === "lighting") {
      const { primary: n, secondary: a } = ha(this.config);
      (t?.areas !== e?.areas || t?.entities !== e?.entities || t?.connected !== e?.connected || t?.services !== e?.services || !!t?.callService != !!e?.callService || [n, ...a].some((s) => A(t?.states, s) !== A(e?.states, s))) && this.requestUpdate();
      return;
    }
    this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = Jl(e);
    const n = this.config.mode === "lighting";
    this.toggleAttribute("noctis-lighting", n);
    const a = this.config.grid_options;
    this.toggleAttribute("noctis-lighting-fixed", n && N(a) && typeof a.rows == "number"), this.roomLighting.cancel(), n !== (t?.mode === "lighting") && (this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.viewportBlockInsets = 0, this.measuredLayout = void 0, this.signature = void 0), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = n ? [] : jn(void 0, this.config).filter((s) => s.domain === "climate" || s.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold(), this.compact = xi(this.config), this.toggleAttribute("noctis-compact", this.compact && !n), this.requestUpdate("config", t), n ? (this.room = void 0, this.controls = void 0) : this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  get lightMeasureColors() {
    return uo(this.homeAssistant?.themes?.darkMode, !1, this.config?.background_opacity);
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant, n = e.lighting || e.climate ? jn(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const a = A(t?.areas, e.area), s = Je(t?.areas, e.area), o = e.name?.trim(), r = e.show_name === !1 ? void 0 : o || s || "Pièce", c = $i(t, e.area), l = ft(e), h = yi(e) === "standard" && e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, p = e.lighting || l === "light" || h || d ? fa(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? p.filter((v) => v.global) : p, b = p[0]?.id, f = A(t?.states, b), y = f?.attributes.icon, w = l === "area" ? a?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof y == "string" && y.trim() ? y : A(t?.entities, b)?.icon || void 0 : void 0, x = ld(t, m.map(({ id: v }) => v)), k = {
      presentation: e.presentation ?? Nn,
      title: r,
      area: e.show_area !== !1 && s !== r ? s : void 0,
      icon: w,
      iconEntity: l === "light" && !w ? f : void 0,
      hasLightIconSlot: l === "light" && !!b,
      iconOn: d && x.power > 0,
      iconColor: d && x.power > 0 ? x.color : void 0,
      illumination: h ? x : void 0,
      metrics: Xl(e).flatMap((v) => {
        const $ = e.metrics?.[v.key], C = [], S = In(t, v, $, a, c, C);
        if ($?.active_only && !S.active) return [];
        if ($?.opening_visibility === "open" && S.opening !== "open") return [];
        const _ = this.compact && !$?.content && (!$?.mode || $.mode === "auto"), T = _ ? {
          ...$,
          content: "icon",
          mode: v.key === "temperature" ? "value" : "auto"
        } : $;
        _ && v.key === "humidity" && !$?.icon && !S.unavailable && (S.icon = "mdi:water-outline");
        const q = S.value, D = A(t?.states, C[0]), E = e.history?.color_values && v.domain === "sensor" && D && !S.unavailable ? $c(
          e.history,
          v.key,
          D.state,
          D.attributes.unit_of_measurement,
          this.lightMeasureColors
        ) : void 0, M = `${v.label} : ${q}`;
        if (this.compact && v.domain === "sensor" && !S.unavailable) {
          S.value = S.compactValue = S.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const _e = v.key === "humidity" && A(t?.states, C[0]);
          _e && _e.attributes.unit_of_measurement === "%" && (S.value = S.compactValue = `${Math.round(Number(_e.state))}%`);
        }
        const I = v.key === "humidity", B = v.key === "temperature" ? $?.precision ?? 1 : 0, Z = `−88${B ? `,${"8".repeat(B)}` : ""}`;
        let se = D?.attributes.unit_of_measurement;
        v.key === "temperature" && C[0] && (typeof se == "string" ? this.lastTemperatureUnit = { id: C[0], unit: se } : S.unavailable && this.lastTemperatureUnit?.id === C[0] ? se = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const ne = I ? "100%" : `${Z}${se === "K" ? " K" : se === "°F" ? "°F" : "°"}`, he = this.compact ? Ni(v, {
          ...S,
          icon: v.icon,
          statusIcon: void 0,
          value: v.domain === "sensor" ? ne : "Indisponible",
          compactValue: v.domain === "sensor" ? ne : "Indisp."
        }, T, !0) : void 0;
        return [{
          ids: C,
          field: v.field,
          description: M,
          value: S.unavailable ? void 0 : q,
          comfort: E,
          opening: S.opening,
          console: $?.mode === "console",
          variants: Ni(v, S, T, this.compact),
          sizing: he
        }];
      })
    };
    if (this.compact) {
      const v = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      k.metrics.sort(($, C) => v.findIndex((S) => S === $.field) - v.findIndex((S) => S === C.field));
    }
    for (const v of Vo(t, e)) {
      const { status: $, icon: C, label: S, description: _ } = cd(t, v);
      v.visibility === "open" && $ === "closed" || k.metrics.push({
        field: `opening:${v.entity}`,
        ids: [v.entity],
        description: `${S} : ${_}`,
        opening: $,
        legacyGroup: v.legacy_group,
        variants: [{ kind: "icon", icon: C }]
      });
    }
    if (!this.compact && k.metrics.some((v) => v.legacyGroup)) {
      const v = ($) => {
        const C = be.findIndex((S) => S.field === $.field || S.key === $.legacyGroup);
        return C === -1 ? be.length : C;
      };
      k.metrics.sort(($, C) => v($) - v(C));
    }
    const z = JSON.stringify(k);
    z !== this.signature && (this.signature = z, this.compact || (this.measuredLayout = void 0), this.room = k);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    if (this.config?.mode === "lighting") {
      const e = this.config.lighting_mode;
      return e?.layout === "vertical" || e?.arrangement === "stack" ? 184 / 50 : 120 / 50;
    }
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || zs) / 50;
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
    this.observeViewport();
  }
  willUpdate() {
    this.focusedBandItem = this.shadowRoot?.activeElement?.dataset.bandFocus;
  }
  updated(e) {
    e.has("config") && this.observeViewport(), this.syncTrend();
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
      const a = n === "temperature" && fs(e), s = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, o = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (a || s) && ye(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${n}`)?.ids[0] : void 0;
      o.sync(this.homeAssistant, r, s, a);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: a, scale: s } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!a || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return g;
    const o = n.coloring === "comfort" && s ? _c(n, e, s, this.lightMeasureColors) : void 0, r = `comfort-${e}`, c = t?.trace !== void 0, l = o ? `url(#${r})` : "currentColor";
    return u`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? g}
      style=${V({
      color: n[`${e}_color`],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${o ? bt`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${o.map((h) => bt`<stop offset=${h.offset} stop-color=${h.color}/>`)}
      </linearGradient></defs>` : g}
      <path d=${t?.trace ?? a} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && o && t && e === "humidity" && n.temperature !== !1 ? "7 3" : g}/>
      ${t?.terminal ? bt`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : g}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!po(n?.style)) return g;
    const { padding: a, rows: s, side: o, size: r, widths: c } = e, l = s.map((x) => {
      const k = x.filter((z) => z !== "title");
      return k.reduce((z, v) => z + c.get(v), 0) + Math.max(0, k.length - 1) * 3;
    }), h = n?.width === "indicators", d = o ? r : t.width, p = h ? Math.max(...l) : n?.width === "card" ? t.width : d, m = o ? t.height : r;
    if (p <= 0 || m <= 0) return g;
    const b = h ? a : void 0, f = n?.layout === "split", y = (m - (s.length * 47 - 3)) / 2;
    let w;
    return ["temperature", "humidity"].map((x) => {
      const k = { width: p, height: f ? m / 2 : m, inset: b };
      f && (k.half = x === "temperature" ? "top" : "bottom");
      const { path: z } = x === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[x] !== !1 && z) {
        let v = this.historySignatures.get(x);
        (v?.path !== z || v.width !== p || v.height !== k.height) && (v = { path: z, width: p, height: k.height, drawing: Ac(z, p, k.height, x, this.ownerDocument) }, this.historySignatures.set(x, v)), k.trace = v.drawing.trace;
        const $ = Math.min(v.drawing.x, p - 4), C = v.drawing.y, S = C + (k.half === "bottom" ? k.height : 0), _ = p - $ + (b ?? 0), T = h ? a + $ : d - _, q = (E) => s.some((M, I) => {
          const B = y + I * 47, Z = M.includes("title") ? d - a : a + l[I];
          return S + 5 > B && S - 5 < B + 44 && E + 5 > a && E - 5 < Z;
        }), D = w && Math.abs($ - w.x) < 10 && Math.abs(S - w.y) < 10;
        if ($ >= 4 && C >= 4 && C <= k.height - 4) {
          const E = !(D && w?.ltr) && !q(_), M = !(D && w?.rtl) && !q(T);
          if (E || M) {
            const I = x === "humidity" ? mo($, C, 3) : `M${$ - 1} ${C + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            k.terminal = { path: I, ltr: E, rtl: M }, w = { x: $, y: S, ltr: E, rtl: M };
          }
        }
      }
      return this.graph(x, k);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((a) => {
      if (this.observer === n) {
        for (const { target: s, contentRect: { width: o, height: r }, borderBoxSize: c, contentBoxSize: l } of a)
          if (s === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), s === e) {
            const h = Math.max(0, (c[0]?.blockSize ?? r) - (l[0]?.blockSize ?? r));
            (o !== this.viewportSize?.width || r !== this.viewportSize.height || h !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: o, height: r }, this.viewportBlockInsets = h;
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
    const r = e.map((x) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: x.variants.map((k) => s[o++].offsetWidth + 1 + (this.measuredWithLegacyTrend && this.trendFor(x) && (k.value || k.kind === "icon") ? dn(this.config?.icon_size) + (k.value ? 0 : 2) : 0))
    }));
    if (this.compact) {
      const x = Object.fromEntries(e.map(({ field: v }, $) => [v, r[$].widths])), k = Object.fromEntries(["show_temperature", "show_humidity"].map((v) => [
        v,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${v}]`)].map(($) => $.offsetWidth + 1)
      ])), z = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (z !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(x) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(k)) && (this.headingWidth = z, this.bandWidths = x, this.emphasisWidths = k, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, h = l - 2 * Q.padding, d = this.controls?.length ?? 0, p = (n ? Q.titleHeight + Q.gap : 0) + (e.length ? Q.metricHeight + Q.gap : 0), m = Math.max(1, Math.floor((h - p + 1) / 42)), b = Math.max(1, Math.floor((c - 4) / 328)), f = d && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      h,
      c < 142 ? 40 : Math.min(m, Math.ceil(d / b)) * 42 - 1
    ))) : 0, y = l - (f ? f + Q.gap : 0);
    this.equipmentHeight !== f && (this.equipmentHeight = f);
    const w = sd({ width: c, height: y }, r, t, !!n, !!a);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(w) && (this.measuredLayout = w);
  }
  inEditor() {
    return xe(this);
  }
  trendFor(e) {
    if (e.field === "show_temperature" && e.value && fs(this.config))
      return this.temperatureTrend.direction;
  }
  cancelHold() {
    this.hold !== void 0 && clearTimeout(this.hold), this.hold = void 0;
  }
  detailTargets(e) {
    return [...new Set(e)].map((t) => {
      const n = A(this.homeAssistant?.states, t), a = A(this.homeAssistant?.entities, t), s = n?.attributes.friendly_name;
      return { id: t, label: a?.name ?? (typeof s == "string" && s.trim() ? s : t) };
    });
  }
  climateContents(e) {
    const t = this.config?.climate ?? {}, n = $t(t), a = (e.mode?.key === "auto" || e.mode?.key === "heat_cool") && e.compactRange && e.readings.some((f) => f.kind === "mode" && f.inline && f.automatic) && e.readings.some((f) => f.kind === "setpoint" && f.inline && f.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || a)) return;
    const s = e.bandMode, o = n.band_icon, r = n.band_name ? s?.key === "heat_cool" ? "Chaud / froid" : s?.label ?? "Indisponible" : "", c = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, h = Math.max(l?.length ?? 0, ...c?.map((f) => f.length) ?? []), d = h ? 8 * h + (c ? 31 : 9) : 0, p = r ? r.length * 8 + 8 : 0, m = Math.max(44, (o ? 25 : 0) + p + d + 6), b = c ? u`<span class="band-dual" aria-hidden="true">${c.map((f, y) => u`
      <span data-tone=${y ? "cool" : "heat"}><ha-icon .icon=${da(y ? "cool" : "heat")}></ha-icon>${f}</span>`)}</span>` : l ? u`<span>${l}</span>` : g;
    return { icon: o, name: r, targets: b, width: m, targetWidth: d, nameWidth: p, mode: s };
  }
  shortcut(e, t, n, a = !0, s = !1, o = !1) {
    const { id: r, domain: c, commands: l, label: h, compactIcon: d, indicator: p, compactValue: m, compactRange: b, power: f } = e, y = l.filter((P) => P.key === "on" || P.key === "off"), w = a && c === "light" && y.length > 0 && !this.config?.lighting?.tap_details, x = () => this.moreInfo(r), { pending: k, message: z } = this.panel.feedback(r), v = w ? y.length === 1 ? y[0].label : "Marche / arrêt" : "Détails", $ = w ? A(this.homeAssistant?.states, r)?.state : void 0, C = `${v}:${$ ?? ""}`, S = e.readings.filter((P) => P.inline), _ = s ? void 0 : S.find((P) => P.kind === "mode"), T = S.find((P) => P.kind === "setpoint"), q = this.climateContents(e), D = q ? q.mode : _ ? e.mode : void 0, E = _?.automatic, M = S.some((P) => P.kind === "power") && f ? f === "on" ? "Allumé" : "Éteint" : void 0, I = m ?? b?.join(" – "), B = [`${v} — ${n?.title ?? h}`, D?.label ?? M, I].filter(Boolean).join(" · "), Z = e.available ? c === "climate" && !_ && !q ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", se = t && T?.automatic ? b : void 0, ne = _ && !E ? t ? _.normal : _.narrow : void 0, he = !s && (c === "light" || !ne && (!t || !T || !!_)), _e = (P, oe) => {
      const me = P.getBoundingClientRect();
      return oe.clientX >= me.left && oe.clientX < me.right && oe.clientY >= me.top && oe.clientY < me.bottom;
    }, ni = u`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${r}
      style=${V({ "--lamp": n ? this.room?.iconColor : p, "--hvac": D?.color })}
      ?data-on=${n ? n.on : !!p}
      data-hvac-mode=${D?.key ?? g}
      ?data-selected=${!!q}
      ?data-setpoint-slot=${!q && t && c === "climate" && !ne && (_ || !e.available) && !(se && E)}
      data-light-state=${f ?? g}
      title=${z ?? B}
      aria-label=${B} aria-busy=${String(k)} ?disabled=${this.inEditor()}
      @pointerdown=${(P) => {
      if (this.cancelHold(), this.cancelTap = !P.isPrimary || P.button !== 0, this.pressed = P.isTrusted && !this.cancelTap ? { target: P.currentTarget, action: C } : void 0, this.cancelTap || !P.isTrusted) return;
      const oe = P.currentTarget;
      oe.setPointerCapture(P.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold();
        const me = c !== "light" || !this.config?.lighting?.disable_hold;
        oe.isConnected && _e(oe, P) && me && x();
      }, 500);
    }}
      @pointermove=${(P) => {
      this.hold && !_e(P.currentTarget, P) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(P) => {
      _e(P.currentTarget, P) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(P) => {
      this.cancelTap && P.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(P) => P.preventDefault()}
      @keydown=${(P) => {
      (P.key === "ArrowDown" || P.key === "ContextMenu") && (P.preventDefault(), x()), P.repeat && P.preventDefault();
    }}
      @click=${(P) => {
      P.stopPropagation();
      const oe = this.pressed?.target === P.currentTarget && this.pressed?.action === C;
      if (this.pressed = void 0, !P.isTrusted || P.detail && (this.cancelTap || !oe) || this.inEditor()) return;
      if (!w) {
        P.detail <= 1 && x();
        return;
      }
      const me = A(this.homeAssistant?.states, r)?.state;
      me !== "on" && me !== "off" || this.panel.activate(
        P,
        r,
        me === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${q ? u`
          ${q.icon ? u`<ha-icon aria-hidden="true" .icon=${Z}></ha-icon>` : g}
          ${q.name && (t || !q.icon && !q.targetWidth) ? u`<span>${q.name}</span>` : g}
          ${t || o || !q.icon ? q.targets : g}` : u`
        ${n ? n.icon : he && !(se && E) ? u`<ha-icon aria-hidden="true"
          .icon=${k ? "mdi:clock-outline" : Z}></ha-icon>` : g}
        ${ne ? Me(ne, !1, " :") : g}
        ${t && E && D?.key === "off" ? u`<span>${D.label}</span>` : g}
        ${se ? u`<span class="band-dual" aria-hidden="true">${se.map((P, oe) => u`
          <span data-tone=${oe === 0 ? "heat" : "cool"}>${P}</span>`)}</span>` : t && T && I ? T.automatic ? u`<span>${I}</span>` : Me(T.normal, !1, " :") : g}
        ${t && c === "climate" ? S.filter((P) => P.kind === "equipment-temperature" && !P.automatic).map((P) => Me(P.normal, !1, " :")) : g}`}
    </button>`;
    return Ai(r, c === "light" ? u`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== g}>
       ${ni}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : g}
    </div>` : ni);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: a, power: s } = e, o = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return g;
    if (o) return u`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${s === "on" ? a ?? "Allumé" : s === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(p) => {
      p.detail <= 1 && this.moreInfo(t);
    }}>
      ${o !== "value" ? u`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : g}
      ${o !== "icon" ? a ?? (s === "on" ? "On" : s === "off" ? "Off" : "—") : g}</button>`;
    const r = e.readings.filter((p) => p.inline), c = r.some((p) => p.kind === "brightness"), l = r.filter((p) => p.kind === "brightness" || !p.automatic || p.kind === "power" && !c), h = !e.available && (ye(this.config?.lighting?.readings?.power) || ye(this.config?.lighting?.readings?.brightness)), d = s === "on" ? "Allumé" : s === "off" ? "Éteint" : void 0;
    return l.length || h ? u`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, d, a].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(p) => {
      p.detail <= 1 && this.moreInfo(t);
    }}>${l.map((p) => p.automatic ? p.kind === "brightness" ? a : d : Me(p.normal, !1, " :"))}${h ? "Indisp." : g}</button>` : g;
  }
  renderBand(e, t, n) {
    const a = this.controls ?? [], s = a.filter((O) => O.domain === "climate" ? t.climate?.information !== !1 : O.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), o = a.filter((O) => O.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && o.length === 1 && s.push(o[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !s.some((O) => O.domain === "light") ? a.find((O) => O.domain === "light") : void 0;
    r && s.unshift(r);
    const c = a, l = s.find((O) => O.domain === "light"), h = this.inEditor(), d = [], p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), b = e.icon ? u`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? u`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? u`<span class="area-icon" aria-hidden="true"></span>` : g, f = !!t.room_icon || ft(t) === "none", y = !e.icon && !e.iconEntity, w = !e.title && !e.area && l && f && y ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, x = [e.title, e.area].filter(Boolean).join(" · ") || w || (t.room_icon && b !== g ? l?.label || "Pièce" : ""), k = l ? this.lightReadingShortcut(l) : g;
    if (!l && t.lighting?.information && o.length > 1 && ye(t.lighting.readings?.power)) {
      const O = o.filter((K) => K.power === "on").length, R = t.lighting.display ?? "both", U = R === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: U, width: U, priority: 5, render: () => Lt(o, "Détails des éclairages", this.moreInfo, h, "brightness-shortcut", u`
          ${R !== "value" ? u`<ha-icon .icon=${O ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : g}
          ${R !== "icon" ? o.every((K) => K.available) ? `${O}/${o.length}` : "—" : g}`) });
    }
    const z = s.find((O) => O.domain === "climate"), v = t.climate?.hide_icon_when_off === !0 && z?.available === !0 && A(this.homeAssistant?.states, z.id)?.state === "off", $ = n.width < 225 ? 58 : b !== g ? 84 : 62, C = b === g ? 16 : 19 + Math.min(36, Fi(t.icon_size) ?? 24);
    x && d.push({
      key: "title",
      minimum: $,
      width: $,
      priority: 1,
      preferred: Math.max($, this.headingWidth + C),
      fallback: !!l,
      render: () => {
        const O = u`<div class="identity" ?data-icon-pending=${w && e.hasLightIconSlot}
        title=${x}>
        ${e.title ? u`<h2>${e.title}</h2>` : g}
        ${e.area ? u`<div class="area">${e.area}</div>` : g}
        ${w ? u`<span>${w}</span>` : g}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: O, icon: b, on: e.iconOn, title: x },
          !r
        ) : u`<div class="static-identity" ?data-on=${e.iconOn}>
          ${b}
          ${O}
        </div>`;
      }
    });
    for (const O of e.metrics) {
      const { ids: R, description: U, variants: K, field: L } = O, ae = this.bandWidths[L];
      if (O.console || !ae || !R.length && !O.value) continue;
      const ue = this.trendFor(O), te = K.map((Y, ke) => ({ variant: Y, index: ke, width: Math.max(44, ae[ke]), trend: void 0 })), At = ue ? [
        ...te.flatMap(({ variant: Y, index: ke }) => Y.value || Y.kind === "icon" ? [{ variant: Y, index: ke, width: Math.max(44, ae[ke] + dn(t.icon_size) + 1), trend: ue }] : [])
      ] : te, We = () => At.find((Y) => Y.width <= me.get(L)), Oe = L === "show_temperature" || L === "show_humidity";
      Oe && p.set(L, () => {
        const Y = We();
        return (this.emphasisWidths[L]?.[Y.index] ?? 1 / 0) + (Y.trend ? dn(t.icon_size, !0) : 0);
      });
      const st = At.map((Y) => Y.width), ai = ue === "up" ? "en hausse" : ue === "down" ? "en baisse" : "stable";
      d.push({
        key: L,
        minimum: Math.min(...st),
        width: st[0],
        alternatives: st,
        priority: L === "show_temperature" ? 2 : L === "show_humidity" ? 4 : L === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: Y, trend: ke } = We(), gr = Oe && !O.value && !!Y.value, Ct = this.detailTargets(R), Ne = Ct.length > 1, xa = Ne ? bs`span` : bs`button`;
          return td`
          <${xa} type=${Ne ? g : "button"} data-metric=${L} data-band-focus=${Ne ? g : L}
            class=${Ne ? "metric room-detail-choice" : "metric"} data-opening=${O.opening ?? g}
            ?data-ambient-unavailable=${Oe && !O.value}
            style=${V({ "--measure-color": O.comfort })}
            data-opening-entity=${L.startsWith("opening:") ? R[0] : g}
           title=${ke ? `${U} · Tendance ${ai}` : U}
          data-variant=${Y.kind}
           aria-label=${Ne ? g : ke ? `${U} · Tendance ${ai}` : U}
           ?disabled=${!Ne && (h || !Ct.length)}
           @click=${(fr) => {
            !Ne && fr.detail <= 1 && Ct[0] && this.moreInfo(Ct[0].id);
          }}>
           <span class="metric-body" ?data-emphasis=${m.has(L)} aria-hidden="true">
             ${gr ? u`<span class="value ambient-unavailable">Indisp.</span>` : Me(Y, !1, "", Oe, ke ? As(ke) : void 0)}
           </span>
           ${Y.value && L === "show_temperature" ? this.graph("temperature") : Y.value && L === "show_humidity" ? this.graph("humidity") : g}
           ${Ne ? Ln(Ct, U, this.moreInfo, h, L) : g}
        </${xa}>`;
        }
      });
    }
    for (const O of s) {
      if (O === l && x) continue;
      const R = O === z && v, U = this.climateContents(O);
      if (U) {
        const { icon: te, name: At, width: We, targetWidth: Oe } = U;
        if (R || !te && !At && !Oe) continue;
        const st = We - U.nameWidth;
        d.push({
          key: "climate",
          width: We,
          minimum: te ? 44 : Math.max(44, Oe || We),
          alternatives: te && At && Oe ? [We, st] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (ai) => this.shortcut(O, ai, void 0, !1, !1, E.widths.get("climate") === st)
        });
        continue;
      }
      const K = O.readings.some((te) => te.inline && (te.kind === "setpoint" && (O.compactValue || O.compactRange) || te.kind === "equipment-temperature" && !te.automatic));
      if (R && !K) continue;
      const L = O.domain === "light" ? k !== g : R ? K : t.climate?.show_target_temperature !== !1 && ye(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ye(t.climate.readings.current_temperature), ae = O.domain === "climate" && O.readings.some((te) => te.inline && !te.automatic), ue = ae || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: O.domain,
        minimum: R ? ue : 44,
        width: L ? O.domain === "climate" ? ue : 106 : 44,
        priority: O === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !R,
        render: (te) => this.shortcut(O, te && L || ae, void 0, O !== r, R)
      });
    }
    if (x && k !== g) {
      const O = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((R) => ye(R) && (R.content || R.mode && R.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: O,
        width: O,
        priority: 7,
        render: () => k
      });
    }
    const S = e.metrics.some((O) => O.console);
    if (!d.length && !c.length && !S) return g;
    const T = l && !h ? this.panel.feedback(l.id).message : void 0, q = this.detailTargets([...c.map((O) => O.id), ...e.metrics.flatMap((O) => O.ids)]);
    q.length && t.show_more !== !1 && d.push({
      key: "more",
      minimum: 44,
      width: 44,
      priority: 0,
      fallback: !0,
      render: () => Lt(q, "Détails de la pièce et des équipements", this.moreInfo, h, "more", "…", void 0, "more")
    });
    const D = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((O) => O.field.startsWith("opening:"))) {
        const O = ["title", ...On(t, !x), "more", "console"], R = new Map(
          e.metrics.filter((L) => L.legacyGroup).map((L) => [L.field, L.legacyGroup])
        ), U = (L) => {
          if (L === "light" || L === "light-reading") return "lighting";
          const ae = L.startsWith("opening:") ? R.get(L) ?? "openings" : L.startsWith("show_") ? L.slice(5) : L, ue = t.indicator_order;
          return qn(ae) && ue?.includes("openings") && !ue.includes(ae) ? "openings" : ae;
        }, K = (L) => {
          const ae = U(L), ue = R.get(L) ?? L.slice(5);
          return O.indexOf(ae) * 3 + (ae !== "openings" || ue === "doors" ? 0 : ue === "windows" ? 1 : 2);
        };
        d.sort((L, ae) => K(L.key) - K(ae.key));
      }
      return ys(n, t.band, d, !1);
    };
    let E = D();
    if (v && z && !$t(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !E.widths.has("climate") && t.show_more === !1 && !(l && E.widths.has(x ? "title" : "light"))) {
      const O = d.findIndex((U) => U.key === "climate"), R = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => u`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${z.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${h}
          @click=${(U) => {
          U.detail <= 1 && this.moreInfo(z.id);
        }}>Climat</button>`
      };
      O >= 0 ? d.splice(O, 1, R) : d.push(R), E = D();
    }
    const M = l && l !== r && !t.lighting?.tap_details && l.commands.some((O) => O.key === "on" || O.key === "off"), I = l && E.widths.has(x ? "title" : "light") && (!M || !t.lighting?.disable_hold), B = E.widths.has("light-reading"), Z = o.some((O) => l ? O !== l || !(I || B) : !B), se = !E.widths.has("climate") && c.some((O) => O.domain === "climate");
    if (t.show_more === !1 && (S || Z || se)) {
      const O = this.detailTargets([
        ...e.metrics.filter((R) => R.console).flatMap((R) => R.ids),
        ...c.map((R) => R.id)
      ]);
      O.length && d.push({
        key: "console",
        minimum: 44,
        width: 72,
        priority: S ? -1 : 0,
        fallback: !0,
        render: (R) => Lt(
          O,
          S ? "Ouvrir la console de la pièce" : "Fiches des équipements",
          this.moreInfo,
          h,
          "console-access",
          R ? "Détails" : "Infos",
          void 0,
          "console"
        )
      }), E = D();
    }
    const { side: ne, overlay: he, padding: _e, blockPadding: ni, size: P } = E, oe = t.band !== "side" && n.width >= 225 && ys({ width: n.width, height: 104 }, t.band, d, !1).rows.length === 2, me = new Map(E.widths);
    for (const O of E.rows) {
      let R = (ne ? P : n.width) - 2 * _e - 3 * (O.length - 1) - O.reduce((U, K) => U + (K === "title" ? d.find((L) => L.key === K).preferred : E.widths.get(K)), 0);
      for (const U of ["show_temperature", "show_humidity"]) {
        if (!O.includes(U)) continue;
        const K = E.widths.get(U), L = Math.max(0, (p.get(U)?.() ?? 1 / 0) - K);
        L <= Math.max(0, R) && (m.add(U), E.widths.set(U, K + L), R -= L);
      }
    }
    const ya = (O) => {
      const R = d.find((K) => K.key === O), U = E.widths.get(O);
      return u`<div class=${O === "title" ? "band-identity" : "cell"} data-band-group=${O}
        style=${V({ width: `${U}px` })}>${R.render(U === R.width)}</div>`;
    };
    return u`
       ${E.rows.length ? u`<div class="band" ?data-side=${ne} ?data-overlay=${he}
        ?data-two-rows=${oe}
        style=${V({
      "--lamp": e.iconColor,
      width: ne ? `${P}px` : void 0,
      height: ne ? void 0 : `${P}px`,
      padding: `${ni}px ${_e}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(E, n)}
        ${E.rows.map((O) => {
      const R = O.filter((U) => U !== "title");
      return u`<div class="band-row">
            ${O.includes("title") ? ya("title") : g}
            ${R.length ? u`<div class="band-indicators">${pe(R, (U) => U, ya)}</div>` : g}
          </div>`;
    })}
        <span class="sr-only" role="status">${T}</span>
       </div>` : g}
    `;
  }
  render() {
    if (this.config?.mode === "lighting") {
      const a = this.config.show_name !== !1 && this.config.name?.trim();
      return Le(
        a || "Éclairage de la pièce",
        this.roomLighting.render(this.config),
        this.config.background_opacity,
        this.config.background_blur,
        this.config.text_size,
        this.config.icon_size
      );
    }
    const e = this.room, t = this.measuredLayout, n = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return Le("Noctis Room Card", u`
      ${e?.illumination && this.config ? u`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} data-direction=${this.config.illumination_direction ?? "horizontal"} style=${V({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : g}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? u`<div class="heading-probe" style=${V({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? u`<b>${e.title}</b>` : g}${e.area ? u`<small>${e.area}</small>` : g}
          </div>` : g}
          ${e?.metrics.map(({ field: a, variants: s, sizing: o }) => (o ?? s).map((r) => u`
            <div class="metric-body" data-probe-metric=${a}>${Me(r, !0)}</div>
            ${this.compact && (a === "show_temperature" || a === "show_humidity") ? u`<div class="metric-body" data-emphasis data-probe-metric=${a}>${Me(r, !0, "", !0)}</div>` : g}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? u`
        <div class="content" ?data-readonly=${this.inEditor()} style=${V({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Q.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? u`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? u`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? u`
            <ul class="metrics" role="list" style=${V({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: a, variant: s }) => {
      const o = e.metrics[a], r = o.variants[s], c = this.trendFor(o), l = o.field === "show_temperature" || o.field === "show_humidity";
      return u`
                   <li class="metric noctis-panel" data-metric=${o.field} data-variant=${r.kind} data-opening=${o.opening ?? g}
                      ?data-ambient-unavailable=${l && !o.value}
                      style=${V({ "--measure-color": o.comfort })}
                      data-opening-entity=${o.field.startsWith("opening:") ? o.ids[0] : g}
                      title=${o.description}>
                     <div class="metric-body" aria-hidden="true">
                       ${Me(r, !1, "", l, c ? As(c) : void 0)}
                     </div>
                    <span class="sr-only">${o.description}</span>
                    ${o.ids.length > 1 ? Ln(this.detailTargets(o.ids), o.description, this.moreInfo, this.inEditor()) : o.ids.length === 1 ? u`<button class="metric-info" type="button" aria-label=${o.description}
                        ?disabled=${this.inEditor()} @click=${(h) => {
        h.detail <= 1 && this.moreInfo(o.ids[0]);
      }}></button>` : g}
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && n && this.controls ? u`
        <div class="equipment-slot" style=${V({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * Q.padding,
      n,
      e?.title,
      (a, s, o, r) => {
        this.panel.activate(a, s, o, this.config, () => this.homeAssistant, this.inEditor(), r);
      },
      this.config?.show_more
    )}
        </div>
      ` : g}
    `, this.config?.background_opacity, this.config?.background_blur, this.config?.text_size, this.config?.icon_size);
  }
  static styles = [Be, kt, wd, bd, F`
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
    .band:has(> .history) :is(.band-row,button) { text-shadow:0 1px 3px var(--card-background-color,#161b23),0 0 5px var(--card-background-color,#161b23) }
    .band button.metric:has(.history) { flex-direction:column; align-items:flex-end; justify-content:center; gap:1px }
    .history[data-style=mini] { position:static; width:min(100%,52px); height:13px; flex:none }
    :host {
      --noctis-intrinsic-height: ${ce(zs)}px;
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
      gap: ${ce(Q.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${ce(Q.padding)}px;
    }

    ha-card, .viewport { container-type:size }
    .viewport:has([data-controls]) {
      border-width:min(var(--noctis-theme-border-width,1px),30cqmin);
    }
    :host([noctis-compact]) ha-card {
      overflow:hidden; background:transparent;
    }
    :host([noctis-compact]) .viewport {
      border:0; border-radius:var(--noctis-radius); overflow:hidden;
      /* Leave the fallback button visible even in a very narrow grid slot. */
      --noctis-frame-width:min(var(--noctis-theme-border-width,1px),max(0px,(100cqmin - 16px) / 2));
    }
    /* Paint the theme border without shrinking the measured band. */
    :host([noctis-compact]) .viewport::after {
      content:""; position:absolute; inset:0; box-sizing:border-box;
      border:var(--noctis-frame-width) solid var(--noctis-border);
      border-radius:inherit; pointer-events:none; z-index:1;
    }
    :host([noctis-compact]) ha-card[data-background-opacity] .viewport::after {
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
    .metrics .metric { border-radius:12px }
    .metrics .metric-body { justify-content:center; font-variant-numeric:tabular-nums }

    .equipment-slot {
      position: absolute;
      display: grid;
      grid-template: minmax(0, 1fr) / minmax(0, 1fr);
      inset-inline: min(${ce(Q.padding)}px, 10cqw);
      inset-block-end: min(${ce(Q.padding)}px, 10cqh);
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
      line-height: ${ce(Q.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${ce(Q.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${ce(Q.gap)}px;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .metric {
      position: relative;
      border-radius: 5px;
    }

    .metric-body {
      display: flex;
      align-items: center;
      gap: 4px;
      box-sizing: border-box;
      block-size: ${ce(Q.metricHeight)}px;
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

    ha-card {
      --room-icon: min(24px, calc(var(--noctis-icon-size, 24px) * .75));
      --room-main-icon: min(36px, var(--noctis-icon-size, 24px));
    }
    .icon {
      flex: 0 0 var(--room-icon);
      inline-size: var(--room-icon);
      block-size: var(--room-icon);
      position: relative;
      color: var(--state-icon-color, var(--noctis-text));
    }

    ha-icon {
      display: block;
      --mdc-icon-size: var(--room-icon);
      --ha-icon-display-size: var(--room-icon);
    }

    ha-card[data-icon-size] [data-roof] {
      width: var(--room-icon);
      height: var(--room-icon);
    }

    ${ei(F`.status`)}
    .status {
      position: absolute;
      inset-inline-end: -2px;
      inset-block-end: -2px;
      border-radius: 50%;
      --mdc-icon-size: calc(var(--room-icon) * 11 / 18);
      --ha-icon-display-size: var(--mdc-icon-size);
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
  `, ad, dd, kd];
}
function sr(i, e, t = !1) {
  const { effect: n, axis: a, percent: s } = la(i, t);
  return u`
    <label>Style d’illumination
      <select aria-label="Style d’illumination" data-field="illumination" @change=${(o) => e({ illumination: o.currentTarget.value })}>
        ${Object.entries(ca).map(([o, r]) => u`<option value=${o} ?selected=${o === n}>${r}</option>`)}
      </select>
    </label>
    ${n === "horizontal" ? u`<label>Sens du dégradé
      <select aria-label="Sens du dégradé" data-field="illumination_direction" @change=${(o) => e({ illumination_direction: o.currentTarget.value })}>
        ${Object.entries(Mo).map(([o, r]) => t && o === "auto" ? g : u`<option value=${o} ?selected=${o === a}>${r}</option>`)}
      </select>
    </label>` : g}
    ${n === "none" ? g : u`<div class="noctis-appearance">
      <label>Intensité de l’effet lumineux
        <input aria-label="Intensité de l’effet lumineux" data-field="illumination_intensity" type="range"
          min="0" max="100" step="1" aria-valuetext=${`${s} %`} .value=${ee(String(s))}
          @input=${(o) => e({ illumination_intensity: o.currentTarget.valueAsNumber })}>
        <output>${s} %</output>
      </label>
    </div>`}`;
}
const Cs = { primary: "Lampe principale", secondary: "Ajouter une lumière" };
function Cd(i, e, t, n, a) {
  const { primary: s, secondary: o } = ha(e), r = e.lighting_mode?.aliases, c = e.lighting_mode?.collective === !0, l = zt(i, e.area), d = (t || !e.area ? [.../* @__PURE__ */ new Set([...l, ...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])] : l).filter($e), p = i && customElements.get("ha-selector"), m = (_) => Do(i, _), b = (_) => {
    const T = A(r, _);
    return u`<label class="lighting-alias">Nom affiché <span class="sr-only">pour ${m(_)}</span>
      <input type="text" data-field="lighting_alias" .value=${T ?? ""} placeholder="Nom de l’entité"
        @input=${(q) => {
      const D = q.currentTarget.value.trim();
      if (D === (T ?? "")) return;
      const E = { ...r };
      D ? E[_] = D : delete E[_], a({ aliases: Object.keys(E).length ? E : void 0 });
    }}
        @change=${(q) => {
      const D = q.currentTarget;
      D.value = D.value.trim();
    }}>
    </label>`;
  }, f = (_) => {
    const T = A(i?.states, _)?.state;
    return [No(i, _) ? "Groupe" : "", i?.states && T !== "on" && T !== "off" ? "Indisponible" : ""].filter(Boolean).join(" · ");
  }, y = (_) => {
    if (s === _) return;
    const T = _ === void 0 ? -1 : o.indexOf(_);
    if (T < 0) {
      a({ primary: _ });
      return;
    }
    const q = [...o];
    q.splice(T, 1, ...s ? [s] : []), a({ primary: _, secondary: q });
  }, w = (_) => {
    _ !== s && !o.includes(_) && a({ secondary: [...o, _] });
  }, x = (_, T, q) => {
    const D = T + q;
    if (D < 0 || D >= o.length) return;
    const E = [...o];
    [E[T], E[D]] = [E[D], E[T]];
    const M = _.getRootNode(), I = M instanceof ShadowRoot && M.activeElement === _;
    a({ secondary: E }), I && requestAnimationFrame(() => {
      _.isConnected && (!M.activeElement || M.activeElement === _) && _.focus();
    });
  }, k = (_) => {
    const T = _ === "primary", q = T ? s : void 0, D = T ? [.../* @__PURE__ */ new Set([...d, ...o])] : d.filter((I) => I !== s && !o.includes(I)), E = q ? [.../* @__PURE__ */ new Set([...D, q])] : D, M = (I) => {
      $e(I) && D.includes(I) ? T ? y(I) : w(I) : T && (I == null || I === "") && y(void 0);
    };
    if (p) {
      const I = ve(i, `lighting_${_}`, Cs[_], {
        entity: { filter: [{ domain: "light" }], include_entities: E }
      }, q, M);
      return T ? I : Ai([...o].sort().join(","), I);
    }
    return u`<label>${Cs[_]}<select data-value=${q ?? ""} @change=${(I) => M(I.currentTarget.value)}>
      <option value="">${T ? "Choisir…" : "Ajouter…"}</option>
      ${E.map((I) => u`<option value=${I}>${m(I)}</option>`)}
    </select></label>`;
  }, z = (_) => {
    const T = _ === "primary", q = `lighting-manual-${_}`, D = (E) => {
      const M = E.value.trim(), I = $e(M) ? !T && (s === M || o.includes(M)) ? "Cette lampe est déjà sélectionnée." : "" : "Saisissez un identifiant au format light.nom.";
      E.setCustomValidity(I), E.reportValidity() && (E.value = "", T ? y(M) : w(M));
    };
    return u`<div class="lighting-manual">
      <label for=${q}>${T ? "Identifiant de la lumière principale" : "Identifiant d’une lumière secondaire"}</label>
      <input id=${q} placeholder="light.nom" autocapitalize="off" spellcheck="false"
        @input=${(E) => E.currentTarget.setCustomValidity("")}
        @keydown=${(E) => {
      E.key === "Enter" && (E.preventDefault(), E.stopPropagation(), D(E.currentTarget));
    }}>
      <button type="button" @click=${(E) => {
      const M = E.currentTarget.previousElementSibling;
      M instanceof HTMLInputElement && D(M);
    }}>${T ? "Choisir comme principale" : "Ajouter aux secondaires"}</button>
    </div>`;
  }, v = u`
    ${e.area && !t && !d.length ? u`<small>Aucune lumière trouvée dans cette zone.</small>` : g}
    ${e.area ? u`<label class="source-option">
      <input type="checkbox" .checked=${t}
        @change=${(_) => n(_.currentTarget.checked)}>
      Afficher les lumières des autres zones
    </label>` : g}`, $ = s && f(s), C = o.map(m), S = /* @__PURE__ */ new Map();
  for (const _ of C) S.set(_, (S.get(_) ?? 0) + 1);
  return {
    count: o.length,
    main: u`<section class="lighting-sources" aria-label="Lampes de la carte">
    <label class="source-option">
      <input type="checkbox" data-field="lighting_collective" .checked=${c}
        @change=${(_) => a({ collective: _.currentTarget.checked })}>
      Remplacer la lampe principale par un bouton collectif
    </label>
    ${c ? u`<small>Le bouton commande uniquement les lumières secondaires affichées.
      ${s ? `Lampe principale mémorisée : ${m(s)}.` : g}</small>` : u`${k("primary")}
        ${s ? Ai(s, b(s)) : g}${v}
        ${$ ? u`<small data-selected-light=${s}>${m(s)} · ${$}</small>` : g}
        <details><summary>Saisir l’identifiant</summary><fieldset>${z("primary")}</fieldset></details>`}
    </section>`,
    others: u`<div class="lighting-secondary-editor">
      ${k("secondary")}${v}
      ${o.length ? u`<ol role="list" aria-label="Lumières secondaires" class="lighting-order">
        ${pe(o, (_) => _, (_, T) => {
      const q = C[T], D = S.get(q) === 1 ? q : `${q} (${_})`, E = `lighting-order-position-${_}`, M = f(_);
      return u`<li data-selected-light=${_}>
            <div class="lighting-order-name">${q}${M ? u`<small>${M}</small>` : g}</div>
            <span class="sr-only" id=${E}>Position ${T + 1} sur ${o.length}</span>
            <div class="lighting-order-actions">
              <button type="button" aria-label=${`Monter ${D}`} title="Monter"
                aria-describedby=${E} aria-disabled=${String(T === 0)}
                @click=${(I) => x(I.currentTarget, T, -1)}>↑</button>
              <button type="button" aria-label=${`Descendre ${D}`} title="Descendre"
                aria-describedby=${E} aria-disabled=${String(T === o.length - 1)}
                @click=${(I) => x(I.currentTarget, T, 1)}>↓</button>
              <button type="button" aria-label=${`Retirer ${D}`} title="Retirer"
                @click=${() => a({ secondary: o.filter((I) => I !== _) })}>×</button>
            </div>
            ${b(_)}
          </li>`;
    })}
      </ol>` : g}
      <details><summary>Saisir l’identifiant</summary><fieldset>
        ${z("secondary")}
      </fieldset></details>
    </div>`
  };
}
const Sd = F`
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
  .lighting-alias { display:grid; grid-template-columns:minmax(0,1fr); gap:4px }
  .lighting-order .lighting-alias { flex:1 0 100%; padding-inline-end:4px; box-sizing:border-box }
`;
function Ze(i) {
  return Object.entries(i).map(([e, t]) => u`<option value=${e}>${t}</option>`);
}
function H(i) {
  return i.currentTarget.value;
}
class Md extends X {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  allLightingZones = !1;
  navigation = new it(this);
  setConfig(e) {
    Fo(e), this.config = e;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Mi(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && yi(e) !== "lighting" && e.ambient_enabled !== !1 && e.show_temperature !== !1 && G(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      In(
        this.hass,
        be[0],
        t,
        A(this.hass?.areas, e.area),
        $i(this.hass, e.area),
        n
      );
      const a = e.history;
      this.trend.sync(this.hass, n[0], a?.style && a.style !== "off" && a.temperature !== !1 && a.opacity !== 0 ? a.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Re(this, e);
  }
  selector(e, t, n, a, s) {
    return this.hass && customElements.get("ha-selector") ? ve(this.hass, Object.keys(t)[0], e, t, n, a) : s();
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
    const c = (v) => typeof r == "string" ? v === r : r?.has(v), l = ui(this.hass, t, this.config?.area).filter((v) => !c(v.id)), h = l.filter((v) => v.local && v.matching), d = typeof t != "string" && Bo(t, $i(this.hass, this.config?.area)), p = typeof t != "string" && Dn(t, A(this.hass?.areas, this.config?.area)), m = t === "light" || t === "climate", b = m ? zt(this.hass, this.config?.area).filter((v) => v.startsWith(`${t}.`)) : t === "opening" ? Go(this.hass, this.config?.area) : [], f = t === "opening" ? b : h.map((v) => v.id), y = m ? Di(this.hass, this.config?.area, t).filter((v) => !c(v)) : p ? [p] : f.length === 1 ? f : [], w = n ?? (o ? y : []), x = this.searches.get(e) ?? "", k = this.advanced.has(e), z = l.filter((v) => !w.includes(v.id) && (k || v.matching) && v.label.toLowerCase().includes(x.toLowerCase()));
    return u`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !p && d ? u`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : g}
      ${n === void 0 && p ? u`<small>Référence définie dans Home Assistant.</small>` : g}
      ${n === void 0 && !p && o && (m ? b.length : f.length) > 1 ? u`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : g}
      ${w.length ? w.map((v) => u`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${l.find(($) => $.id === v)?.label ?? v}
          ${this.sourceUnavailable(v) ? " · indisponible" : ""}</span>
        <button type="button" aria-label=${`Retirer ${v}`} @click=${() => s(w.filter(($) => $ !== v))}>×</button>
      </div>`) : u`<small>Aucune sélection</small>`}
      ${l.length > 10 || x ? u`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${ee(x)} @input=${(v) => {
      this.searches.set(e, H(v)), this.requestUpdate();
    }}>` : g}
      <select aria-label=${e} data-value="" @change=${(v) => {
      const $ = H(v);
      z.some((C) => C.id === $) && (this.searches.delete(e), s(a ? [...w, $] : [$]));
    }}><option value="">${a ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((v) => u`<optgroup label=${v ? "Dans la zone" : "Autres entités"}>
          ${z.filter(($) => $.local === v).slice(0, 100).map(($) => u`<option value=${$.id}>${$.label}</option>`)}
        </optgroup>`)}
      </select>
      ${z.length > 100 ? u`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : g}
      ${o && n !== void 0 ? u`<button type="button" @click=${() => s(void 0)}>Suivre la zone</button>` : g}
      ${l.some((v) => !v.matching) ? this.checkbox("Afficher les sources atypiques", k, (v) => {
      v ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : g}
    </div>`;
  }
  sourceUnavailable(e) {
    const t = A(this.hass?.states, e);
    return this.hass?.states && (!t || ["unavailable", "unknown"].includes(t.state));
  }
  category(e, t, n, a, s = t) {
    return u`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${ee(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${s ? a : u`<small>Activez ce réglage pour choisir ses sources.</small>`}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = e.openings?.items ?? Vo(this.hass, e), n = Lo(e), a = !n.length, s = e.openings?.enabled ?? (!!e.openings || n.some((p) => wi(e, p) && G(e.metrics?.[p.key]) && e.metrics?.[p.key]?.opening_visibility !== "hidden")), o = (p) => this.changeConfig({ ...e, openings: { ...e.openings ?? { enabled: s }, items: p } }), r = new Set(n.flatMap(({ key: p }) => e.metrics?.[p]?.entities ?? [])), c = ui(this.hass, "opening", e.area), l = new Map(t.map((p) => [p.entity, p])), h = (p) => o(p?.map((m) => l.get(m) ?? { entity: m })), d = pe(t, ({ entity: p }) => p, (p, m) => {
      const { entity: b } = p, f = c.find((x) => x.id === b)?.label ?? b, y = (x) => o(t.map((k) => k === p ? { ...p, ...x } : k)), w = (x) => {
        const k = [...t], z = m + x;
        z < 0 || z >= k.length || ([k[m], k[z]] = [k[z], k[m]], o(k.map((v) => ({ ...v, legacy_group: void 0 }))));
      };
      return u`<details class="opening-entry" data-entity=${b}>
        <summary>${f}</summary>
        <fieldset>
          <label>Type
            <select data-value=${p.type ?? "auto"}
              @change=${(x) => y({ type: H(x) })}>
              ${Ze({ auto: "Automatique", ...Object.fromEntries(Object.entries(mt).map(([x, k]) => [x, k.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${p.type === "custom" ? u`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([x, k]) => this.selector(
        k,
        { icon: {} },
        p[x],
        (z) => y({ [x]: typeof z == "string" ? z.trim() : void 0 }),
        () => u`<label>${k}<input .value=${ee(p[x] ?? "")} placeholder="mdi:door"
                @change=${(z) => y({ [x]: H(z).trim() })}></label>`
      ))}
          ` : g}
          <label>Affichage
            <select data-value=${p.visibility ?? "always"}
              @change=${(x) => y({ visibility: H(x) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${f}`} aria-disabled=${String(m === 0)} @click=${() => w(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${f}`} aria-disabled=${String(m === t.length - 1)} @click=${() => w(1)}>↓</button>
          </div>
        </fieldset>
      </details>`;
    });
    return {
      display: u`<fieldset class="room-settings-group">
        <legend>Dans le bandeau</legend>
        ${this.checkbox(
        "Activer : Ouvertures",
        s,
        (p) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: p } })
      )}
        ${s ? d : g}
      </fieldset>`,
      sources: u`<fieldset class="room-settings-group" aria-label="Ouvertures">
        ${this.picker("Ajouter une ouverture", "opening", a ? e.openings?.items?.map((p) => p.entity) : t.map((p) => p.entity), !0, h, a, r)}
      </fieldset>`,
      legacy: n.length ? u`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((p) => {
        const m = e.metrics?.[p.key], b = [...new Set(m?.entities)], y = wi(e, p) && G(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && b.length > 0 && b.every((x) => !l.has(x)), w = () => {
          const x = m?.opening_icon && Kt[m.opening_icon], k = b.map((_) => ({
            entity: _,
            type: "custom",
            icon: x && x.closed || m?.icon?.trim() || p.inactiveIcon,
            open_icon: x && x.open || m?.icon?.trim() || p.icon,
            visibility: m?.opening_visibility === "open" ? "open" : "always",
            legacy_group: p.key
          })), z = { ...e.metrics };
          delete z[p.key];
          const v = On(e), $ = (_) => {
            const T = _.legacy_group, q = !T || e.indicator_order?.includes("openings") && !e.indicator_order.includes(T);
            return v.indexOf(q ? "openings" : T) * 3 + (T === "doors" ? 0 : T === "windows" ? 1 : 2);
          }, C = [...t, ...k].sort((_, T) => $(_) - $(T)), S = {
            ...e,
            [p.field]: void 0,
            metrics: z,
            openings: { ...e.openings, items: C }
          };
          delete S[p.field], this.changeConfig(S);
        };
        return u`${this.renderMetric(e, p)}
              ${y ? u`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${w}>Séparer : ${p.label}</button>` : g}`;
      })}
      </fieldset></details>` : g
    };
  }
  renderMetric(e, t) {
    const { key: n, label: a, field: s } = t, o = e.metrics?.[n], r = wi(e, t) && G(o) && o?.opening_visibility !== "hidden", c = o?.mode ?? "icon";
    return this.category(a, r, (l) => {
      const h = { ...o };
      l && (delete h.visible, h.mode === "hidden" && delete h.mode, h.opening_visibility === "hidden" && delete h.opening_visibility), this.changeConfig({ ...e, [s]: l, ...l && o ? { metrics: { ...e.metrics, [n]: h } } : {} });
    }, u`<fieldset aria-label=${a}>
      ${this.picker(a, t, o?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      ${r ? u`<label>Afficher
        <select data-value=${o?.active_only || o?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", H(l) === "open") : this.changeMetric(n, "opening_visibility", H(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${c !== "value" ? u`<details><summary>Pictogramme</summary><fieldset>
             ${n === "doors" || n === "windows" ? u`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", H(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Kt).map(([l, h]) => u`<option value=${l}>${h.label}</option>`)}
                 </select>
               </label>` : g}
        ${o?.opening_icon ? g : this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => u`<label>Icône personnalisée<input .value=${ee(o?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", H(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : g}` : g}
    </fieldset>`, r || n === "presence");
  }
  precisionSelection(e) {
    return u`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(H(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => u`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return u`
      <label><input type="checkbox" .checked=${ee(t)}
          @change=${(a) => n(a.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [be[0], be[1]], n = e.ambient_enabled !== !1, a = e.ambient_device, s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
    for (const [v, $] of Object.entries(this.hass?.entities ?? {})) {
      if (!v.startsWith("sensor.") || !$?.device_id || $.hidden || $.entity_category) continue;
      const C = A(this.hass?.states, v);
      (!C || !C.attributes.device_class && ["unknown", "unavailable"].includes(C.state)) && o.add($.device_id);
    }
    const r = t.map((v) => ui(this.hass, v, e.area).filter(($) => {
      const C = A(this.hass?.entities, $.id);
      if (!$.matching || C?.hidden || C?.entity_category) return !1;
      const S = C?.device_id, _ = A(this.hass?.devices, S);
      return S && _ && s.set(S, _.name_by_user || _.name || S), !0;
    })), c = r.map((v) => v.filter(($) => !a || A(this.hass?.entities, $.id)?.device_id === a)), l = (v) => {
      const $ = { ...e.metrics }, C = { ...e, metrics: $, ambient_device: v || void 0 };
      if (v) for (const [S, _] of t.entries()) {
        const T = r[S].filter((D) => A(this.hass?.entities, D.id)?.device_id === v).map((D) => D.id), q = $[_.key];
        $[_.key] = { ...q, entities: T.length === 1 && !o.has(v) ? T : [] }, C[_.field] = T.length > 0, T.length && !G(q) && ($[_.key] = { ...$[_.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(C);
    }, h = (v) => e[`show_${v}`] !== !1 && G(e.metrics?.[v]), d = e.history ?? {}, p = (v) => this.changeConfig({ ...e, history: { ...d, ...v } }), m = t.filter(({ key: v }) => h(v) && e.metrics?.[v]?.mode !== "console"), b = d.style && d.style !== "off" && m.some(({ key: v }) => d[v] !== !1), f = d.profile ?? "custom", y = kc(uo(
      this.hass?.themes?.darkMode,
      !1,
      e.background_opacity
    )), w = $i(this.hass, e.area), x = A(this.hass?.areas, e.area), k = this.advanced.has("ambient"), z = (v, $) => {
      const [C, S] = fi(d, v);
      return u`${["min", "max"].map((_, T) => u`<label>${$} · ${T ? "maximum" : "minimum"} (${v === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${ee(String(T ? S : C))}
          @change=${(q) => {
        const D = q.target, E = D.valueAsNumber;
        if (!Number.isFinite(E) || (T ? E <= C : E >= S) || v === "humidity" && (E < 0 || E > 100)) {
          D.value = String(T ? S : C), D.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), D.reportValidity(), D.setCustomValidity("");
          return;
        }
        p({ [`${v}_${_}`]: E });
      }}></label>`)}`;
    };
    return {
      sources: u`<details><summary>Sources de température et d’humidité</summary><fieldset>
        <label>Appareil de mesure<select data-value=${a ?? ""} @change=${(v) => l(H(v))}>
          <option value="">Zone ou sélection manuelle</option>
          ${a && !s.has(a) ? u`<option value=${a}>Appareil indisponible</option>` : g}
          ${Array.from(s, ([v, $]) => u`<option value=${v}>${$}</option>`)}
        </select></label>
        ${t.map((v, $) => {
        const { key: C, label: S } = v, _ = e.metrics?.[C], T = _?.entities, q = k ? ui(this.hass, v, e.area) : c[$], D = T?.[0], E = [];
        return T || In(this.hass, v, _, x, w, E), a && !q.length && !D ? g : u`${a && q.length === 1 && D === q[0].id ? g : u`<label>${S}<select aria-label=${S} data-value=${D ?? (T || a ? "-" : "")}
            @change=${(M) => {
          const I = H(M);
          this.changeMetric(C, "entities", I === "-" ? [] : I ? [I] : void 0);
        }}>
            ${a ? g : u`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${D && !q.some((M) => M.id === D) ? u`<option value=${D}>${D} · à vérifier</option>` : g}
            ${q.map((M) => u`<option value=${M.id}>${M.local ? "Zone · " : ""}${M.label}</option>`)}
          </select></label>
          ${E[0] ? u`<small data-auto-source=${C}>Détecté dans la zone ·
            ${q.find((M) => M.id === E[0])?.label ?? E[0]}</small>` : g}
          ${(T ?? E).filter((M) => this.sourceUnavailable(M)).map((M) => u`<small>Source indisponible · ${M}</small>`)}
          ${T && T.length > 1 ? u`<small>Sources configurées : ${T.join(", ")}.</small>` : g}
          ${!D && a && o.has(a) ? u`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !D && (a ? q.length > 1 : !T && q.filter((M) => M.local).length > 1 && !Dn(t[$], A(this.hass?.areas, e.area))) ? u`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : g}`}`;
      })}
        ${this.checkbox("Afficher les sources atypiques", k, (v) => {
        v ? this.advanced.add("ambient") : this.advanced.delete("ambient"), this.requestUpdate();
      })}
      </fieldset></details>`,
      display: u`<fieldset class="room-settings-group">
        <legend>Température et humidité</legend>
        ${this.checkbox(
        "Activer : Ambiance intérieure",
        n,
        (v) => this.changeConfig({ ...e, ambient_enabled: v })
      )}
        ${n ? t.map(({ key: v, field: $ }, C) => this.checkbox(
        `Afficher ${C ? "l’humidité" : "la température"}`,
        h(v),
        (S) => {
          const _ = { ...e.metrics?.[v] };
          S && (delete _.visible, _.mode === "hidden" && delete _.mode), this.changeConfig({ ...e, [$]: S, ...e.metrics?.[v] ? { metrics: { ...e.metrics, [v]: _ } } : {} });
        }
      )) : g}
        ${n && m.some((v) => v.key === "temperature") ? u`
          ${this.checkbox(
        "Afficher la tendance thermique",
        (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
        (v) => this.changeMetric("temperature", "show_trend", v)
      )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? u`<small role="status">${this.trend.reason}</small>` : g}` : g}
      </fieldset>`,
      curves: n && m.length ? u`<details><summary>Courbes et confort</summary><fieldset>
        <label>Historique graphique<select data-value=${d.style === "wave" ? "fine" : d.style ?? "off"}
          @change=${(v) => p({ style: H(v) })}>${Ze(co)}</select></label>
          ${d.style && d.style !== "off" ? m.map(({ key: v, label: $ }) => this.checkbox(`Historique · ${$}`, d[v] !== !1, (C) => p({ [v]: C }))) : g}
          ${b ? u`
          ${d.coloring !== "comfort" ? m.filter(({ key: v }) => d[v] !== !1).map(({ key: v, label: $ }) => u`<label>Couleur · ${$}
              <input type="color" aria-label=${`Couleur · ${$}`} .value=${d[`${v}_color`] ?? y[v]}
                @input=${(C) => p({ [`${v}_color`]: H(C) })}>
            </label>`) : g}
          ${po(d.style) ? u`
            <label>Largeur<select aria-label="Largeur" data-value=${d.width ?? "card"}
              @change=${(v) => p({ width: H(v) })}>${Ze(lo)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${d.layout ?? "overlay"}
              @change=${(v) => p({ layout: H(v) })}>${Ze(ho)}</select></label>
            ${this.checkbox("Différencier les courbes", !!d.differentiate, (v) => p({ differentiate: v }))}
          ` : g}
          <label>Coloration<select data-value=${d.coloring ?? "fixed"}
            @change=${(v) => p({ coloring: H(v) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>
          <label>Opacité des courbes · ${d.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(d.opacity ?? 42)}
            @input=${(v) => p({ opacity: Number(H(v)) })}></label>
          <label>Période<select data-value=${d.period ?? 6} @change=${(v) => p({ period: Number(H(v)) })}>
            ${[3, 6, 12, 24].map((v) => u`<option value=${v}>${v} h</option>`)}</select></label>
          ` : g}
          ${this.checkbox("Colorer également les valeurs actuelles", !!d.color_values, (v) => p({ color_values: v }))}
          ${d.color_values || b && d.coloring === "comfort" ? u`
            <label>Profil de confort<select data-value=${f} @change=${(v) => p({ profile: H(v) })}>
              ${Object.entries(oa).map(([v, [$]]) => u`<option value=${v}>${$}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${fi(d, "temperature").join(" à ")} °C · ${fi(d, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${f === "custom" ? u`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: v }) => d.color_values || d[v] !== !1).map(({ key: v, label: $ }) => z(v, $))}
            </fieldset></details>` : g}` : g}
      </fieldset></details>` : g
    };
  }
  equipment(e, t) {
    const n = t === "lighting", a = e[t], s = !!a && a.enabled !== !1, o = a?.information ?? s, r = e.lighting ?? {}, c = e.climate ?? {}, l = $t(c), h = xi(e), d = (M) => {
      const I = { enabled: s, information: o, ...a, ...M };
      !n && !a && (I.auto_entity = !0);
      for (const B of Object.keys(I)) I[B] === void 0 && delete I[B];
      this.changeConfig({ ...e, [t]: I });
    }, p = Di(this.hass, e.area, "climate"), m = c.entity ?? (c.auto_entity && p.length === 1 ? p[0] : void 0), b = A(this.hass?.states, m), { modes: f, single: y, range: w, on: x, off: k } = er(b), z = y || w, v = {
      band_icon: o && l.band_icon,
      band_name: o && l.band_name,
      band_targets: o && l.band_targets
    }, $ = (M) => {
      const I = { ...v, ...M };
      d({ ...I, information: !0 });
    }, C = fa(this.hass, e.area, r).map(({ id: M }) => Qo(A(this.hass?.states, M))), S = !r.global_entity && C.length > 1, _ = !!r.global_entity || o && C.length === 1, T = s && r.show_power !== !1 && !r.tap_details, q = a ? {} : { information: !0 }, D = n ? u`
      ${this.picker(
      "Éclairage global",
      "light",
      r.global_entity ? [r.global_entity] : [],
      !1,
      (M) => d({ ...q, global_entity: M?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      r.entities,
      !0,
      (M) => d({ ...q, entities: M }),
      !0,
      r.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      c.entity ? [c.entity] : c.auto_entity ? void 0 : [],
      !1,
      (M) => d({ ...q, entity: M?.[0], auto_entity: M === void 0 })
    );
    return u`<details><summary>${n ? "Éclairage" : "Chauffage et climatisation"}</summary>
      <fieldset class="room-settings-group"><legend>Appareils</legend>${D}</fieldset>
      <fieldset class="room-settings-group"><legend>${h ? "Dans le bandeau" : "Informations"}</legend>
        ${h ? n ? u`<label>Affichage<select data-value=${o ? r.display ?? "auto" : "hidden"}
          @change=${(M) => d({
      information: H(M) !== "hidden",
      display: H(M) === "hidden" ? r.display : H(M) === "auto" ? void 0 : H(M)
    })}>
          <option value="hidden">Masqué</option><option value="auto">Automatique</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : u`
          ${this.checkbox(
      "Afficher le chauffage / la climatisation",
      o,
      (M) => d({ information: M, ...M && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} })
    )}
          ${o ? u`
          ${this.checkbox("Afficher l’icône du mode", v.band_icon, (M) => $({ band_icon: M }))}
          ${this.checkbox("Afficher le nom du mode", v.band_name, (M) => $({ band_name: M }))}
          ${z || v.band_targets || !b ? this.checkbox(
      "Afficher les consignes",
      v.band_targets,
      (M) => $({ band_targets: M })
    ) : g}
          ${v.band_icon || v.band_name || v.band_targets ? this.checkbox(
      "Masquer lorsque l’équipement est arrêté",
      !!c.hide_icon_when_off,
      (M) => $({ hide_icon_when_off: M })
    ) : g}` : g}` : u`
          ${s ? g : this.checkbox(
      "Afficher les informations sans commandes",
      o,
      (M) => d({ information: M })
    )}
          ${s || o ? u`<small>La présentation héritée affiche la première information disponible par appareil.</small>` : g}
        `}
        ${(o || !h && s) && (n || !l.explicit && !c.display) ? u`
          <fieldset>
            ${Object.entries(n ? we : Ce).map(([M, { label: I }]) => {
      const B = a?.readings ?? {}, Z = A(B, M);
      if (n && h && (r.display && (M === "color" || M === "color_temperature") || (S || r.display === "icon") && M !== "power")) return g;
      const se = n ? !h || !S && (!r.display || M === "power" && r.display !== "value") : M !== "mode";
      if (!Z && n && M !== "power" && !C.some((he) => he?.[`show_${M}`]) || !Z && !n && (M === "target_temperature" && !z || !m || M === "current_temperature" && b?.attributes.current_temperature === void 0)) return g;
      const ne = (he) => d({ readings: { ...B, [M]: { ...Z, ...he } } });
      return u`${this.checkbox(I, G(Z), (he) => ne({ visible: he, mode: Z?.mode === "hidden" ? void 0 : Z?.mode }))}
                ${G(Z) && se ? u`<label>Icône · ${I}
                  <input .value=${ee(Z?.icon ?? "")} placeholder="Par défaut"
                    @change=${(he) => ne({ icon: H(he).trim() })}></label>` : g}`;
    })}
          </fieldset>
        ` : g}
      </fieldset>
      ${h ? u`
        ${o ? g : this.checkbox("Garder l’accès aux fiches quand les informations sont masquées", s, (M) => d({ enabled: M }))}
        ${n && _ && (s || o) ? u`<fieldset class="room-settings-group"><legend>Geste sur la lumière</legend>
          <label>Appui<select data-value=${T ? "toggle" : "details"}
            @change=${(M) => d(H(M) === "details" ? { enabled: !0, tap_details: !0 } : { enabled: !0, show_power: !0, tap_details: !1 })}>
            <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir la fiche Home Assistant</option>
          </select></label>
          ${T ? this.checkbox(
      "Ouvrir la fiche Home Assistant par appui long",
      !r.disable_hold,
      (M) => d({ disable_hold: !M })
    ) : g}
        </fieldset>` : o && (n ? C.length : m) ? u`<small>Un appui ouvre la fiche Home Assistant de l’équipement.</small>` : g}
      ` : u`<fieldset class="room-settings-group">
        ${this.checkbox("Commandes", s, (M) => d({ enabled: M }))}
        ${s ? n ? u`
          ${Object.entries(Eo).map(([M, I]) => {
      const B = M;
      return B === "show_power" || B !== "show_color_temperature" && (r[B] !== void 0 || C.some((Z) => Z?.[B])) ? this.checkbox(
        I,
        r[B] !== !1,
        (Z) => d({ [B]: Z })
      ) : g;
    })}
        ` : m ? u`
          ${Object.entries(qo).map(([M, I]) => {
      const B = M;
      return B === "show_setpoint" && (y || c.show_setpoint !== void 0) || B === "show_turn_on" && (x || c.show_turn_on !== void 0) || B === "show_turn_off" && (k || f?.includes("off") || c.show_turn_off !== void 0) ? this.checkbox(I, c[B] !== !1, (Z) => d({ [B]: Z })) : g;
    })}
          ${f?.some((M) => Object.hasOwn(Ue, M)) || Object.keys(c.modes ?? {}).length ? u`<strong>Modes proposés</strong>` : g}
          ${Object.entries(Ue).filter(([M]) => f?.includes(M) || c.modes?.[M] !== void 0).map(([M, I]) => this.checkbox(
      I,
      c.modes?.[M] !== !1,
      (B) => d({ modes: { ...c.modes, [M]: B } })
    ))}
        ` : g : g}
      </fieldset>`}
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && ft(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Je(this.hass?.areas, e.area)), n = [...new Set(On(e, t).map((s) => qn(s) ? "openings" : s))], a = (s, o) => {
      if (o < 0 || o >= n.length || n[o] === s) return;
      const r = n.filter((c) => c !== s);
      r.splice(o, 0, s), this.changeConfig({ ...e, indicator_order: r });
    };
    return u`<ol class="indicator-order">
          ${pe(n, (s) => s, (s, o) => u`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), qn(this.draggedGroup) || a(this.draggedGroup, o), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${gt[s]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = s, r.dataTransfer?.setData("text/plain", gt[s]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${gt[s]}`} aria-disabled=${String(o === 0)}
                @click=${() => a(s, o - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${gt[s]}`} aria-disabled=${String(o === n.length - 1)}
                @click=${() => a(s, o + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  renderTitle(e) {
    const t = yi(e) === "lighting", n = !t && xi(e), a = n && ea(e.text_size) !== void 0, s = Je(this.hass?.areas, e.area), o = !!s && (e.show_name === !1 || !!e.name?.trim() && e.name.trim() !== s), r = o && e.show_area !== !1 ? 18 : 20, c = t ? 18 : n ? r : 24;
    return u`
      ${this.checkbox("Afficher le titre", e.show_name !== !1, (l) => this.changeConfig({ ...e, show_name: l }))}
      ${o ? this.checkbox(
      e.show_name === !1 ? "Afficher la zone" : "Afficher la zone sous le titre",
      e.show_area !== !1,
      (l) => this.changeConfig({ ...e, show_area: l })
    ) : g}
      ${e.show_name !== !1 && a ? u`<small>Le titre suit la taille du texte réglée dans Apparence.</small>` : g}
      ${e.show_name !== !1 && !a ? u`
        <label>Taille maximale du titre (px)
          <input type="number" min="14" max=${n ? r : 36} .value=${String(n ? Math.min(e.title_size ?? r, r) : e.title_size ?? c)}
            @input=${(l) => {
      const h = l.currentTarget;
      h.value && h.validity.valid && this.changeConfig({ ...e, title_size: h.valueAsNumber });
    }} @change=${(l) => {
      const h = l.currentTarget;
      (!h.value || !h.reportValidity()) && (h.value = String(Math.min(e.title_size ?? c, Number(h.max))));
    }}>
        </label>
        ${n ? u`<small>Le bandeau limite le titre à 20 px, ou 18 px avec un sous-titre.</small>` : g}
      ` : g}
    `;
  }
  renderBackgroundSettings(e) {
    return tt(e, (t, n) => {
      const a = { ...e };
      n === void 0 ? delete a[t] : a[t] = n, this.changeConfig(a);
    });
  }
  renderIllumination(e, t = !1) {
    return sr(e, (n) => this.changeConfig({ ...e, ...n }), !t);
  }
  renderLighting(e, t) {
    const n = e.lighting_mode, a = (o) => {
      const r = this.config;
      if (!r) return;
      const c = { ...r.lighting_mode, ...o };
      c.primary === void 0 && delete c.primary, c.aliases === void 0 && delete c.aliases, this.changeConfig({ ...r, lighting_mode: c });
    }, s = Cd(
      this.hass,
      e,
      this.allLightingZones,
      (o) => {
        this.allLightingZones = o, this.requestUpdate();
      },
      a
    );
    return this.navigation.render({
      essentials: u`${t}${s.main}`,
      sources: {
        title: "Lumières secondaires",
        summary: `${s.count} sélectionnée${s.count === 1 ? "" : "s"} · Ajout et ordre`,
        fields: s.others
      },
      display: { title: "Titre et disposition", summary: "Titre et organisation des lampes", fields: u`
        ${this.renderTitle(e)}
        <label class="control">Disposition des lampes
          <select data-value=${n?.layout === "vertical" ? "vertical" : n?.arrangement ?? "line"}
            @change=${(o) => {
        const r = H(o);
        a(r === "vertical" ? { layout: "vertical" } : { layout: "horizontal", arrangement: r === "stack" ? "stack" : "line" });
      }}>
            <option value="line">En ligne</option><option value="stack">En pile</option><option value="vertical">Verticale</option>
          </select>
        </label>
      ` },
      appearance: { summary: "Fond, texte et illumination", fields: u`
        ${this.renderBackgroundSettings(e)}
        <fieldset aria-label="Illumination">
          ${this.renderIllumination(e, !0)}
          ${e.illumination !== "none" ? this.checkbox(
        "Halo de fond global",
        n?.global_glow === !0,
        (o) => a({ global_glow: o })
      ) : g}
        </fieldset>
      ` }
    });
  }
  changeMode(e, t) {
    const n = { ...e, mode: t };
    t === "lighting" && !e.mode && !Ro(e) && (n.lighting_mode = { ...e.lighting_mode, legacy_standard: !0 });
    const a = n.background;
    t === "standard" && n.lighting_mode?.legacy_standard && !a?.cozy && !a?.scene && !a?.url && delete n.mode, this.changeConfig(n);
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((f) => {
      const y = Je(t, f);
      return y ? [{ id: f, name: y }] : [];
    }).sort((f, y) => f.name.localeCompare(y.name)), a = e.area && !Je(t, e.area), s = yi(e), o = u`
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (f) => this.changeText("area", typeof f == "string" ? f : ""),
      () => u`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(f) => this.changeText("area", H(f))}>
              <option value="">Aucune zone</option>
              ${a ? u`<option value=${e.area}>Zone indisponible</option>` : g}
              ${n.map(({ id: f, name: y }) => u`<option value=${f}>${y}</option>`)}
            </select>
            ${n.length === 0 ? u`<small>Aucune zone disponible.</small>` : g}
          `
    )}
          <label>Mode de la carte
            <select data-value=${s} @change=${(f) => this.changeMode(e, H(f))}>
              <option value="standard">Standard</option><option value="lighting">Éclairage</option>
            </select>
          </label>
          ${e.show_name !== !1 ? je(e.name, (f) => this.changeText("name", f ?? "")) : g}
    `;
    if (s === "lighting") return this.renderLighting(e, o);
    const { manual: r, ...c } = Po, l = this.ambient(e), h = this.renderOpenings(e), d = this.equipment(e, "lighting"), p = this.equipment(e, "climate"), m = be[2], b = [be[0], be[1]].filter(({ field: f, key: y }) => e[f] !== !1 && G(e.metrics?.[y]));
    return this.navigation.render({
      essentials: o,
      sources: { title: "Mesures et présence", summary: "Capteurs, valeurs et courbes", fields: u`
        ${l.display}
        ${e.ambient_enabled !== !1 ? l.sources : g}
        ${e.ambient_enabled !== !1 && b.length ? u`<details><summary>Valeurs et pictogrammes</summary><fieldset>
          ${b.map(({ key: f, label: y }) => {
        const w = e.metrics?.[f], x = w?.mode === "icon" || !w?.mode && f === "humidity";
        return u`<strong>${y}</strong>
              ${f === "temperature" ? this.precisionSelection(w?.precision) : g}
              ${this.checkbox(`Icône · ${y}`, x, (k) => this.changeMetric(f, "mode", k ? "icon" : "value"))}
              ${x ? this.selector(
          `Icône personnalisée · ${y}`,
          { icon: {} },
          w?.icon,
          (k) => this.changeMetric(f, "icon", typeof k == "string" ? k : void 0),
          () => u`<label>Icône personnalisée · ${y}<input .value=${ee(w?.icon ?? "")}
                  @change=${(k) => this.changeMetric(f, "icon", H(k))}></label>`
        ) : g}`;
      })}
        </fieldset></details>` : g}
        ${l.curves}
        ${this.renderMetric(e, m)}
      ` },
      openings: u`${h.sources}${h.display}${h.legacy}`,
      equipment: u`${d}${p}`,
      display: { title: "Titre et bandeau", summary: "Titre, icône et ordre des indicateurs", fields: u`
        <fieldset class="room-settings-group"><legend>Titre</legend>${this.renderTitle(e)}</fieldset>
        <fieldset class="room-settings-group"><legend>Bandeau</legend>
          ${xi(e) ? g : u`
            <label for="presentation">Présentation</label>
            <select id="presentation" data-value=${e.presentation ?? Nn}
              @change=${(f) => this.changeConfig({
        ...e,
        presentation: H(f)
      })}>
              ${Ze(c)}
              ${e.presentation === "manual" ? u`<option value="manual">${r}</option>` : g}
            </select>`}
          <label>Disposition du bandeau
            <select data-value=${e.band === "overlay" ? "bottom" : e.band ?? "bottom"} @change=${(f) => this.changeConfig({
        ...e,
        band: H(f)
      })}>${Ze({ bottom: vi.bottom, side: vi.side, auto: vi.auto })}</select>
          </label>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (f) => this.changeConfig({ ...e, show_more: f }))}
        </fieldset>
        <details><summary>Ordre des indicateurs</summary>${this.renderIndicatorOrder(e)}</details>
        <details><summary>Icône de la pièce</summary><fieldset>
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${ft(e)} @change=${(f) => this.changeConfig({
        ...e,
        room_icon: H(f)
      })}>${Ze(jo)}</select>
        </label>
        ${ft(e) === "custom" ? this.selector(
        "Icône personnalisée de la pièce",
        { icon: {} },
        e.area_icon,
        (f) => this.changeText("area_icon", typeof f == "string" ? f.trim() : ""),
        () => u`<label class="control">Icône personnalisée de la pièce
            <input .value=${ee(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(f) => this.changeText("area_icon", H(f).trim())}>
          </label>`
      ) : g}
        ${ft(e) !== "none" ? this.checkbox(
        "Colorer l’icône selon l’éclairage",
        e.color_icon ?? e.lighting?.show_indicator ?? !0,
        (f) => this.changeConfig({ ...e, color_icon: f })
      ) : g}
        </fieldset></details>
      ` },
      appearance: { summary: "Fond, texte, icônes et illumination", fields: u`
        ${this.renderBackgroundSettings(e)}
        <fieldset class="room-settings-group"><legend>Illumination du fond</legend>
          ${this.renderIllumination(e)}
        </fieldset>
      ` }
    }, ["display", "sources", "openings", "equipment", "appearance"]);
  }
  static styles = [Be, nt, Sd, F`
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
function or(i, e = "none") {
  return [
    { key: "tap_action", label: "Appui", fallback: i },
    { key: "hold_action", label: "Appui long", fallback: e },
    { key: "double_tap_action", label: "Double appui", fallback: "none" }
  ];
}
class rr {
  pending;
  config = {};
  host;
  hass;
  readOnly;
  constructor(e, t, n) {
    this.host = e, this.hass = t, this.readOnly = n;
  }
  setConfig(e) {
    this.cancel(), this.config = { ...e };
    for (const { key: t, fallback: n } of this.gestures)
      e[t] == null && (this.config[t] = { action: n });
  }
  selected(e) {
    const t = this.config[`${e}_action`];
    return N(t) && typeof t.action == "string" && t.action !== "none" ? t : void 0;
  }
  get controlsAvailable() {
    const e = this.hass(), t = this.config.entity;
    return typeof t == "string" && this.canControl(e, A(e?.states, t)?.state);
  }
  choice(e, t = !0) {
    const n = this.selected(e);
    if (!n) return;
    const a = this.hass(), s = this.config.entity;
    if (!a || a.connected === !1 || typeof s != "string") return;
    const o = A(a.states, s);
    if (o) {
      if (this.allowUnavailableDetails && n.action === "more-info") return n;
      if (!(n.action !== "navigate" && n.action !== "url" && n.action !== "assist" && (!t || !this.canControl(a, o.state))))
        return n;
    }
  }
  get hasHold() {
    return !!this.choice("hold");
  }
  // An unavailable double action must not become two single taps.
  get hasDouble() {
    return !!this.selected("double_tap");
  }
  get canDouble() {
    return !!this.choice("double_tap");
  }
  get enabled() {
    return !!this.choice("tap") || this.hasHold || this.canDouble;
  }
  // Once a second press begins, wait for its release or cancellation.
  // Never run the queued single while the user is still pressing.
  beginNextPress() {
    clearTimeout(this.pending?.timer);
  }
  invalidateControls() {
    this.pending && (this.pending.controls = !1);
  }
  cancel() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  tap(e, t, n = !0) {
    if (this.readOnly() || !this.host.isConnected || this.config.entity !== e || !this.enabled) {
      this.cancel();
      return;
    }
    const a = n && this.controlsAvailable;
    t || !this.hasDouble ? this.run("tap", e, a) : this.pending ? this.run("double_tap", e, this.pending.controls && a) : this.pending = { controls: a, timer: setTimeout(() => {
      this.pending && this.run("tap", e, this.pending.controls);
    }, 250) };
  }
  run(e, t, n = !0) {
    this.cancel();
    const a = this.choice(e, n);
    if (!(!a || !this.host.isConnected || this.readOnly() || this.config.entity !== t)) {
      if (a.action === "perform-action" || a.action === "call-service") {
        const s = a.perform_action || a.service;
        if (typeof s != "string" || !/^\w+\.\w+$/.test(s)) return;
      }
      this.host.dispatchEvent(new CustomEvent("hass-action", {
        bubbles: !0,
        composed: !0,
        detail: { config: this.config, action: e }
      }));
    }
  }
}
const cr = or("toggle", "more-info");
class Td extends rr {
  gestures = cr;
  canControl = Oo;
  allowUnavailableDetails = !1;
}
const Yt = "noctis-light-card", Fn = "noctis-light-card-editor";
function lr(i) {
  return i === "horizontal" || i === "vertical" ? i : "auto";
}
class Ed extends X {
  static properties = { hass: { attribute: !1 }, preview: { attribute: !1 }, editMode: { attribute: !1 } };
  config = {};
  actions = new Td(this, () => this.hass, () => xe(this));
  lighting = new nr(
    this,
    () => this.hass,
    () => xe(this),
    (e) => this.actions.run("hold", e),
    this.actions
  );
  static getConfigElement() {
    return document.createElement(Fn);
  }
  static getStubConfig() {
    return { type: `custom:${Yt}` };
  }
  setConfig(e) {
    if (!N(e) || e.entity !== void 0 && !$e(e.entity))
      throw new Error("Choisissez une entité de type light.");
    this.lighting.cancel(), this.config = e, this.actions.setConfig(e), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 4, rows: 1, min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return 1;
  }
  render() {
    const e = this.config, { effect: t, axis: n, strength: a } = la(e), s = J(e.name);
    return Le(s ?? "Noctis Lumière", u`
      <div class="tile" data-orientation=${lr(e.orientation)}
        data-effect=${t} data-direction=${n} ?data-hide-state=${e.show_state === !1}
        style=${V({ "--lighting-intensity": String(a) })}>
        ${ji(s)}
        ${$e(e.entity) ? this.lighting.renderSingle(e.entity, J(e.light_name)) : u`<div class="lighting-placeholder" title="Choisir une lumière">
              <ha-icon .icon=${"mdi:lightbulb-outline"}></ha-icon><span class="lighting-name">Choisir une lumière</span>
            </div>`}
      </div>`, e.background_opacity, e.background_blur, e.text_size, e.icon_size);
  }
  static styles = [Be, kt, ar, F`
    :host { --noctis-intrinsic-height: var(--row-height,var(--ha-section-grid-row-height,56px)) }
    /* A definite slot wins over the single-row intrinsic fallback, including in preview. */
    ha-card { display:block; container-type:size }
    .viewport, .tile { display:grid; grid-template:minmax(0,1fr) / minmax(0,1fr); min-inline-size:0; min-block-size:0 }
    .viewport { container-type:size }
    .tile {
      --lighting-angle:90deg;
      --tile-icon:min(var(--noctis-icon-size,clamp(28px,26cqmin,48px)),85cqw,65cqh);
      block-size:100%;
    }
    .tile .lighting-lamp, .tile .lighting-placeholder {
      inline-size:100%; block-size:100%; min-block-size:0; border:0;
      background:transparent; backdrop-filter:none; border-radius:var(--noctis-radius);
      grid-template-columns:auto minmax(0,1fr); align-items:center;
      justify-items:start; column-gap:min(6cqw,10px); row-gap:1px; padding:2px min(6cqw,12px);
      text-align:start;
    }
    .tile .lighting-icon { grid-row:1 / span 2 }
    .tile[data-hide-state] .lighting-state { display:none }
    .tile[data-hide-state] .lighting-icon { grid-row:auto }
    .tile[data-hide-state] .lighting-name { font-size:min(var(--noctis-text-size,14px),52cqh) }
    /* The existing multi-lamp styles are overlays. On a single tile the
       effect occupies the entire surface, so a contour is just the rim. */
    .tile[data-effect=uniform] .lighting-lamp[data-on]::before { background:var(--lamp-highlight) }
    .tile[data-effect=outline] .lighting-lamp[data-on]::before { background:none }
    .tile .lighting-icon ha-icon, .lighting-placeholder ha-icon {
      --mdc-icon-size:var(--tile-icon); --ha-icon-display-size:var(--tile-icon);
    }
    .lighting-name, .lighting-state {
      max-inline-size:100%; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    }
    .lighting-name { font-size:min(var(--noctis-text-size,14px),var(--tile-limit,38cqh)) }
    .lighting-state { font-size:min(calc(var(--noctis-text-size,14px) * .85),calc(var(--tile-limit,38cqh) * .85)) }
    .lighting-lamp[data-unavailable] .lighting-icon { color:var(--disabled-text-color,var(--noctis-muted)) }
    .tile[data-orientation=vertical] { --lighting-angle:180deg; --stack-icon:var(--tile-icon); --tile-limit:calc((100cqh - var(--tile-icon) - 14px) / 2.2) }
    .tile[data-orientation=vertical] :is(.lighting-lamp,.lighting-placeholder) {
      grid-template-columns:minmax(0,1fr); justify-items:center; text-align:center;
      padding:2px; row-gap:3px;
    }
    @container (min-height:78px) and (max-aspect-ratio: 6 / 5) {
      .tile[data-orientation=auto] { --lighting-angle:180deg; --stack-icon:var(--tile-icon); --tile-limit:calc((100cqh - var(--tile-icon) - 14px) / 2.2) }
      .tile[data-orientation=auto] :is(.lighting-lamp,.lighting-placeholder) {
        grid-template-columns:minmax(0,1fr); justify-items:center; text-align:center;
        padding:2px; row-gap:3px;
      }
    }
    @container (max-width:92px) {
      .tile { --tile-icon:min(var(--noctis-icon-size,23px),85cqw,42cqw,60cqh) }
      .tile .lighting-icon { grid-row:auto }
      .tile :is(.lighting-lamp,.lighting-placeholder) { column-gap:3px; padding-inline:2px }
      .lighting-name { font-size:min(var(--noctis-text-size,14px),max(10px,16cqw)) }
      .lighting-state { font-size:min(calc(var(--noctis-text-size,14px) * .85),max(9px,14cqw)) }
      .tile[data-orientation=horizontal] .lighting-state { display:none }
    }
    @container (max-width:42px) or ((max-width:63px) and (max-height:77px)) {
      .tile { --tile-icon:min(var(--noctis-icon-size,23px),85cqw,75cqh) }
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
    @container (min-height:78px) {
      .tile[data-hide-state] .lighting-name {
        font-size:min(var(--noctis-text-size,14px),max(10px,20cqw),calc((100cqh - var(--tile-icon) - 9px) / 1.15));
      }
    }
    @container (max-width:63px) {
      .tile[data-orientation=horizontal] :is(.lighting-lamp,.lighting-placeholder) {
        grid-template-columns:minmax(0,1fr); justify-items:center; padding:0;
      }
      .tile[data-orientation=horizontal] .lighting-name { display:none }
    }
    /* Keep the whole tile actionable, including the optional heading. */
    .tile:has(.noctis-title) {
      position:relative;
      --title-height:min(22px,29cqh);
    }
    .tile .noctis-title {
      position:absolute; inset:0 0 auto; z-index:1; pointer-events:none; text-align:center;
      padding:0 min(8px,4cqw); font-size:min(var(--noctis-text-size,13px),24cqh,16px);
      line-height:var(--title-height);
    }
    .tile .noctis-title + :is(.lighting-lamp,.lighting-placeholder) {
      padding-block-start:var(--title-height);
    }
    @container (min-height:78px) {
      .tile:has(.noctis-title) {
        --tile-icon:min(var(--noctis-icon-size,clamp(28px,26cqmin,48px)),65cqw,100cqh - var(--title-height) - 36px);
        --tile-limit:calc((100cqh - var(--title-height) - var(--stack-icon,0px) - 11px) / 2.2);
      }
      .tile:has(.noctis-title) .lighting-name { font-size:min(var(--noctis-text-size,14px),var(--tile-limit),max(10px,20cqw)) }
      .tile:has(.noctis-title) .lighting-state { font-size:min(calc(var(--noctis-text-size,14px) * .85),calc(var(--tile-limit) * .85),max(9px,16cqw)) }
    }
    @container (max-height:77px) {
      .tile:has(.noctis-title) { --tile-icon:min(var(--noctis-icon-size,25px),76cqw,54cqh) }
      .tile:has(.noctis-title) .lighting-name { font-size:min(var(--noctis-text-size,14px),30cqh) }
      .tile:has(.noctis-title) .lighting-state { font-size:min(calc(var(--noctis-text-size,14px) * .85),23cqh) }
      .tile[data-orientation=vertical]:has(.noctis-title) {
        --tile-icon:min(var(--noctis-icon-size,20px),76cqw,35cqh);
      }
      .tile[data-orientation=vertical]:has(.noctis-title) .lighting-name { font-size:min(var(--noctis-text-size,12px),22cqh) }
      .tile[data-orientation=vertical]:has(.noctis-title) :is(.lighting-lamp,.lighting-placeholder) { row-gap:1px }
    }
  `];
}
const dr = F`
    .noctis-action { min-inline-size:0; display:grid; grid-template-columns:minmax(0,1fr); gap:4px }
    .noctis-action + .noctis-action { padding-block-start:12px; border-block-start:1px solid var(--editor-border) }
    .noctis-action details[open] { display:grid; gap:8px }
  `;
function hr(i, e, { key: t, label: n, fallback: a }, s, o = "de l’entité affichée") {
  const r = N(e[t]) ? e[t] : void 0, c = r?.action ?? a, l = (m, b) => {
    const f = { action: c, ...r };
    b === void 0 ? delete f[m] : f[m] = b, s(t, f);
  }, h = r?.confirmation, d = N(h) ? h : {}, p = (m, b) => u`
    <label><input type="checkbox" data-field=${b} .checked=${!!r?.[b]}
      @change=${(f) => l(b, f.currentTarget.checked || void 0)}>
      ${m}</label>`;
  return u`<div class="noctis-action" role="group" aria-label=${n} data-gesture=${t}>
    <ha-selector data-field=${t} .hass=${i} .label=${n}
      .selector=${{ ui_action: { default_action: a } }}
      .context=${{ entity_id: e.entity }} .value=${r} .required=${!1}
      @value-changed=${(m) => {
    m.stopPropagation(), s(t, m.detail.value);
  }}></ha-selector>
    ${c === "more-info" ? u`
      ${ve(
    i,
    "entity",
    "Entité de la fiche",
    { entity: {} },
    r?.entity,
    (m) => l("entity", m || void 0)
  )}
      <small>Vide pour ouvrir la fiche ${o}.</small>` : g}
    ${c === "navigate" ? p("Remplacer la page dans l’historique", "navigation_replace") : g}
    ${c !== "none" ? p("Demander confirmation", "confirmation") : g}
    ${c !== "none" && h ? u`<details>
      <summary>Personnaliser la confirmation</summary>
      ${[["title", "Titre"], ["text", "Message"], ["confirm_text", "Bouton de confirmation"], ["dismiss_text", "Bouton d’annulation"]].map(([m, b]) => u`<label>${b}
          <input type="text" data-field=${m} placeholder="Par défaut" .value=${String(d[m] ?? "")}
            @input=${(f) => {
    const y = f.currentTarget.value, w = { ...d };
    y.trim() ? w[m] = y : delete w[m], l("confirmation", Object.keys(w).length ? w : !0);
  }}>
        </label>`)}
    </details>` : g}
  </div>`;
}
class qd extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [nt, dr];
  navigation = new it(this);
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Re(this, n);
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = (a) => {
      (!a || $e(a)) && this.updateConfig("entity", a || void 0);
    }, n = lr(e.orientation);
    return this.navigation.render({
      essentials: u`
        ${je(e.name, (a) => this.updateConfig("name", a))}
        ${this.hass && customElements.get("ha-selector") ? ve(
        this.hass,
        "entity",
        "Lumière",
        { entity: { filter: [{ domain: "light" }] } },
        e.entity,
        t
      ) : u`<label>Lumière<input data-field="entity" placeholder="light.nom" pattern="light[.][a-z0-9_]+"
              .value=${ee(String(e.entity ?? ""))} @change=${(a) => {
        const s = a.currentTarget;
        s.reportValidity() && t(s.value);
      }}></label>`}
        ${je(e.light_name, (a) => this.updateConfig("light_name", a), "light_name")}
        <label>Orientation
          <select data-field="orientation" @change=${(a) => this.updateConfig("orientation", a.currentTarget.value)}>
            <option value="auto" ?selected=${n === "auto"}>Auto</option>
            <option value="horizontal" ?selected=${n === "horizontal"}>Horizontal</option>
            <option value="vertical" ?selected=${n === "vertical"}>Vertical</option>
          </select>
        </label>
        <label><input type="checkbox" data-field="show_state" .checked=${e.show_state !== !1}
          @change=${(a) => this.updateConfig("show_state", a.currentTarget.checked)}>
          Afficher l’état</label>
        <small>Personnalisez les gestes dans Actions.</small>`,
      actions: { summary: "Appui, appui long et double appui", fields: u`
        <small>Par défaut, un appui bascule la lumière et un appui long ouvre sa fiche.
          Au clavier, utilisez Entrée, Maj + F10 et Maj + Entrée pour les trois gestes.</small>
        ${cr.map((a) => hr(
        this.hass,
        e,
        a,
        (s, o) => this.updateConfig(s, o),
        "de la lampe"
      ))}` },
      appearance: { summary: "Fond, texte et illumination", fields: u`
        ${tt(e, (a, s) => this.updateConfig(a, s))}
        ${sr(e, (a) => {
        this.config = { ...e, ...a }, Re(this, this.config);
      })}` }
    });
  }
}
const Jt = "noctis-thermostat-card", Hn = "noctis-thermostat-card-editor", ur = { ...Ue, off: "Arrêt" }, Od = {
  heat: "#f0ac48",
  cool: "#69b5ff",
  dry: "#bc92ed",
  fan_only: "#4ecfc6",
  auto: "#80cc97",
  off: "#96a1b1",
  heat_cool: "#94a4f0"
};
function _i(i) {
  return { label: ur[i], icon: da(i), accent: Od[i] };
}
function ba(i) {
  return typeof i == "string" && Object.hasOwn(ur, i);
}
function Un(i) {
  return Array.isArray(i) ? [...new Set(i.filter(ba))] : [];
}
function Nd(i) {
  const e = Object.keys(i?.states ?? {}).filter((n) => Se("climate", n) && !A(i?.entities, n)?.hidden);
  if (e.length !== 1) return;
  const t = i?.states?.[e[0]];
  if (t && i?.connected !== !1 && ba(t.state) && Un(t.attributes.hvac_modes).includes(t.state)) return e[0];
}
function Rt(i, e) {
  const t = Se("climate", e.entity) ? e.entity : void 0, n = A(i?.states, t), a = Un(n?.attributes.hvac_modes), s = e.modes === void 0 ? a : Un(e.modes), o = s.filter((d) => a.includes(d)), r = i?.connected !== !1 && !!W(n), c = r && ba(n?.state) && a.includes(n.state) ? n.state : void 0, l = !!(c && i?.callService && i.services?.climate?.set_hvac_mode), h = J(e.icon) ?? J(A(i?.entities, t)?.icon) ?? J(n?.attributes.icon) ?? "mdi:thermostat";
  return { id: t, state: n, advertised: a, selected: s, visible: o, available: r, current: c, enabled: l, icon: h };
}
function mi(i) {
  return typeof i == "number" && Number.isFinite(i);
}
function Dd(i, e) {
  const { temperature: t, target_temp_low: n, target_temp_high: a, temperature_unit: s } = e.attributes, o = s ?? i.config?.unit_system?.temperature, r = (c, l) => {
    const h = i.formatEntityAttributeValue?.(e, c);
    if (h) return h;
    const d = new Intl.NumberFormat(i.locale?.language, { maximumFractionDigits: 10 }).format(l);
    return typeof o == "string" && o ? `${d} ${o}` : d;
  };
  return (e.state === "heat_cool" || !mi(t)) && mi(n) && mi(a) && n <= a ? `${r("target_temp_low", n)} – ${r("target_temp_high", a)}` : mi(t) ? r("temperature", t) : void 0;
}
function Id(i) {
  return i.replace(/^(.+?)\s*(°[CF]|K) – (.+?)\s*\2$/u, "$1–$3$2").replace(/\s+(?=°[CF]|K$)/gu, "");
}
const Pd = F`
  :host {
    --noctis-intrinsic-height:calc(2 * var(--row-height,var(--ha-section-grid-row-height,56px)) + var(--row-gap,var(--ha-section-grid-row-gap,8px)));
  }
  ha-card { display:block }
  .viewport { container-type:size }
  .tile {
    --space:min(4cqw,10cqh,14px);
    display:grid;
    grid-template:minmax(0,1fr) min(48%,56px) / minmax(0,1fr);
    gap:min(4px,3cqh); box-sizing:border-box; height:100%;
    padding:min(6cqh,10px) var(--space) min(10cqh,14px);
    font-family:var(--primary-font-family,system-ui,sans-serif);
  }
  button {
    display:flex; align-items:center; justify-content:center;
    padding:0; border:none; background:none; color:inherit; font:inherit;
    min-width:0; min-height:0; cursor:pointer; touch-action:manipulation;
    box-sizing:border-box; border-radius:12px;
  }
  button:disabled, button[aria-disabled=true] { cursor:default }
  button:focus-visible { outline:2px solid currentColor; outline-offset:-3px }
  .heading {
    gap:min(8px,2cqw); padding-inline:min(6px,1cqw);
    font-size:min(var(--noctis-text-size,18px),28cqh); font-weight:600; line-height:1.15;
  }
  .identity {
    display:flex; flex:1; min-width:0; align-items:center; gap:inherit;
  }
  .identity:only-child:not(:has(.name)) { justify-content:center }
  .leading {
    flex:none; --mdc-icon-size:min(var(--noctis-icon-size,24px),28cqh,24cqw);
    --ha-icon-display-size:var(--mdc-icon-size);
  }
  .name,.target,[role=status] { overflow:hidden; white-space:nowrap; text-overflow:ellipsis }
  .name { flex:1; text-align:start }
  .target { flex:none; max-width:76%; font-variant-numeric:tabular-nums; font-weight:500 }
  .compact { display:none }
  .heating {
    color:var(--state-climate-heat-color,#e99434); flex:none;
    --mdc-icon-size:min(19px,1em); --ha-icon-display-size:var(--mdc-icon-size);
  }
  .modes {
    display:grid; grid-auto-flow:column; grid-auto-columns:minmax(0,1fr);
    min-width:0; min-height:0; border-radius:16px; overflow:clip;
    outline:1px solid color-mix(in srgb,var(--noctis-border) var(--noctis-background-opacity,100%),transparent);
    outline-offset:-1px;
  }
  .mode,.more { position:relative }
  .modes > button { container-type:size; border-radius:0 }
  .modes > :is([aria-pressed=true],[data-active]) { border-radius:inherit }
  .modes ha-icon {
    --mdc-icon-size:min(var(--noctis-icon-size,24px),72cqh,66cqw);
    --ha-icon-display-size:var(--mdc-icon-size);
  }
  .modes .caption { display:none }
  @container (min-width:170px) and (min-height:40px) {
    .modes .caption {
      display:inline; margin-inline-start:6px; font-size:min(var(--noctis-text-size,14px),15px);
      max-width:calc(100cqw - 55px); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
    }
  }
  .mode[aria-pressed=true],.more[data-active] {
    background:color-mix(in srgb,var(--accent) 38%,transparent);
    box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--accent) 75%,var(--noctis-text));
  }
  .mode[aria-pressed=true]::after,.more[data-active]::after {
    content:""; position:absolute; bottom:4px; width:14px; height:3px;
    background:currentColor; border-radius:4px;
  }
  .mode:disabled[aria-pressed=false] ha-icon { opacity:.64 }
  @media (hover:hover) {
    :is(.mode[aria-disabled=false],.more:enabled:not([data-active])):hover {
      background:color-mix(in srgb,var(--noctis-text) 14%,transparent);
    }
    .heading:enabled:hover { background:color-mix(in srgb,var(--noctis-text) 5%,transparent) }
  }
  [role=status] { color:var(--noctis-muted); font-size:min(14px,20cqh); text-align:center; pointer-events:none }
  [role=status]:empty { display:none }
  .tile:has([role=status]:not(:empty)) .heading { padding-bottom:min(18px,16cqh) }
  [role=status]:not(:empty) { grid-area:1/1; align-self:end }
  .heading { grid-area:1/1 }
  .tile[data-empty] { grid-template-rows:minmax(0,1fr) 0; gap:0 }
  .tile[data-empty] .modes { display:none }
  .tile[data-empty]:has([role=status]:not(:empty)) .heading { padding-bottom:0 }
  .modes { grid-area:2/1 }
  @container (max-width:205px) and (min-height:79px) {
    .heading { display:grid; grid-template-columns:minmax(0,1fr); align-content:center; row-gap:1px; font-size:min(15px,16cqh,var(--noctis-text-size,15px)) }
    .identity { gap:min(6px,2cqw) }
    .leading { --mdc-icon-size:min(var(--noctis-icon-size,21px),19cqh,24cqw) }
    .target { grid-column:1/-1; max-width:100%; text-align:start; font-size:clamp(11px,13cqw,14px) }
    .target[data-range] { font-size:min(14px,9cqw) }
    .tile:has([role=status]:not(:empty)) .target { display:none }
  }
  @container (max-height:78px) {
    .tile { grid-template:minmax(0,1fr) / minmax(0,1fr) 54%; padding:min(6px,10cqh) var(--space); gap:min(6px,2cqw) }
    .heading { display:grid; grid-template-columns:minmax(0,1fr); row-gap:0; align-content:center; font-size:min(var(--noctis-text-size,15px),31cqh) }
    .identity { gap:min(6px,2cqw) }
    .target { grid-column:1/-1; max-width:100%; text-align:start; font-size:min(14px,29cqh) }
    .modes { grid-area:1/2 }
    .tile[data-empty] { grid-template:minmax(0,1fr) / minmax(0,1fr) 0; gap:0 }
    .tile:has([role=status]:not(:empty)) .target { display:none }
    .tile:has([role=status]:not(:empty)) .heading { padding-bottom:14px }
    [role=status] { text-align:start }
  }
  @container (max-height:78px) and (max-width:309px) {
    .heading { font-size:min(14px,9cqw) }
    .target { font-size:min(14px,9cqw) }
  }
  @container (max-height:78px) and (max-width:135px) {
    .tile { grid-template:minmax(0,1fr) minmax(0,1fr) / minmax(0,1fr); padding:1px 3px; gap:1px }
    .heading { display:flex; font-size:12px; gap:3px; padding-inline:4px }
    .target { font-size:11px }
    .modes { grid-area:2/1; border-radius:10px }
    .mode[aria-pressed=true]::after,.more[data-active]::after { height:2px; bottom:2px; width:10px }
    .tile:has([role=status]:not(:empty)) .heading { padding:0 }
    .tile:has([role=status]:not(:empty)) .heading > * { display:none }
    [role=status]:not(:empty) { text-align:center; align-self:center }
  }
  @container (max-width:160px) or ((max-height:78px) and (max-width:309px)) {
    .target .full { display:none }
    .target .compact { display:inline }
    .target[data-range] { font-size:clamp(10px,13cqw,13px) }
  }
  @container (min-width:136px) and (max-width:190px) and (max-height:78px) {
    .target[data-range] { font-size:min(12px,7cqw) }
  }
  @container (max-width:105px) and (max-height:78px) {
    .identity + .target { display:none }
  }
  @container (max-width:60px) {
    .identity + .target[data-range] { display:none }
    .target:only-child { font-size:clamp(9px,20cqw,12px); overflow-wrap:anywhere; white-space:normal }
  }
  .target:only-child { text-align:center; max-width:100% }
  .link { font-size:min(14px,27cqh,24cqw); font-weight:500 }
  /* Keep the native details action in reach even with all fields hidden. */
  @container (min-width:94px) {
    .tile[data-inline]:not([data-empty]) {
      grid-template:minmax(0,1fr) / clamp(44px,14%,64px) minmax(0,1fr);
      align-content:center; gap:min(6px,2cqw); padding-block:min(6px,10cqh);
    }
    .tile[data-inline] .modes { grid-area:1/2; align-self:center; height:min(100%,56px) }
    .tile[data-inline] [role=status]:not(:empty) { font-size:min(12px,20cqh); text-align:center }
  }
  .chevron {
    position:absolute; right:6px; top:7px; border:solid currentColor; border-width:0 1.5px 1.5px 0;
    transform:rotate(45deg); width:4px; height:4px;
  }
  [popover] {
    font-family:var(--primary-font-family,system-ui,sans-serif);
    position:fixed; margin:0; inset:auto; padding:6px; border:1px solid var(--noctis-border); border-radius:16px;
    background:var(--card-background-color,#161b23); color:var(--noctis-text);
    box-shadow:0 4px 18px rgb(0 0 0/.22); overflow:auto; overscroll-behavior:contain; box-sizing:border-box;
  }
  [popover] .mode { width:100%; min-height:46px; gap:12px; padding:8px 12px; justify-content:start; text-align:start; overflow-wrap:anywhere }
  [popover] .mode + .mode { margin-top:4px }
  [popover] .mode[aria-pressed=true]::after { left:17px }
  [popover] .mode ha-icon { flex:none }
`;
class jd extends X {
  static properties = { hass: { attribute: !1 }, preview: { attribute: !1 }, editMode: { attribute: !1 } };
  static styles = [Be, kt, Pd];
  config = {};
  observer;
  anchorListeners;
  slots = 1;
  pending;
  error;
  static getConfigElement() {
    return document.createElement(Hn);
  }
  static getStubConfig(e) {
    const t = Nd(e);
    return { type: `custom:${Jt}`, ...t ? { entity: t } : {} };
  }
  setConfig(e) {
    if (!N(e) || e.entity !== void 0 && !Se("climate", e.entity))
      throw new Error("Choisissez une entité de type climate.");
    e.entity !== this.config.entity && (this.closeModes(), this.finish()), this.config = e, this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 12, rows: 2, min_columns: 2, min_rows: 1 };
  }
  getCardSize() {
    return 2;
  }
  connectedCallback() {
    super.connectedCallback(), this.updateComplete.then(() => {
      !this.isConnected || this.observer || (this.observer = new ResizeObserver(([e]) => {
        const t = Math.max(1, Math.floor(e.contentRect.width / 44));
        t !== this.slots && (this.closeModes(), this.slots = t, this.requestUpdate());
      }), this.observer.observe(this.renderRoot.querySelector(".modes")));
    });
  }
  disconnectedCallback() {
    this.observer?.disconnect(), this.observer = void 0, this.closeModes(), this.finish(), super.disconnectedCallback();
  }
  finish(e = "") {
    clearTimeout(this.pending?.timer), this.error = e && this.pending ? { mode: this.pending.mode, message: e } : void 0, this.pending = void 0, this.requestUpdate();
  }
  updated() {
    const { current: e, visible: t, enabled: n } = Rt(this.hass, this.config), a = this.pending ?? this.error;
    a && (!n || e === a.mode || !t.includes(a.mode)) && this.finish(), this.anchorListeners && (!n || t.length <= this.slots || xe(this)) && this.closeModes();
  }
  async activate(e, t, n) {
    e.stopPropagation();
    const a = this.hass, s = Rt(a, this.config);
    if (!e.isTrusted || !this.isConnected || xe(this) || this.pending || !a?.callService || !s.enabled || s.id !== t || !s.visible.includes(n) || s.current === n) return;
    this.closeModes(), this.error = void 0;
    const o = { mode: n, timer: setTimeout(() => {
      this.pending === o && this.finish("Mode non confirmé");
    }, 12e3) };
    this.pending = o, this.requestUpdate();
    try {
      await a.callService("climate", "set_hvac_mode", { hvac_mode: n }, { entity_id: t });
    } catch {
      this.pending === o && this.finish("Commande refusée");
    }
  }
  placeModes(e) {
    if (this.anchorListeners?.abort(), this.anchorListeners = void 0, e.newState !== "open") return;
    const t = this.renderRoot.querySelector(".more");
    if (!t || xe(this)) {
      e.preventDefault();
      return;
    }
    const n = e.currentTarget, a = t.getBoundingClientRect(), s = window.innerHeight - a.bottom, o = s < 310 && a.top > s, r = Math.min(256, window.innerWidth - 16);
    n.style.width = `${r}px`, n.style.left = `${Math.max(8, Math.min(a.right - r, window.innerWidth - r - 8))}px`, n.style.top = o ? "auto" : `${a.bottom + 5}px`, n.style.bottom = o ? `${window.innerHeight - a.top + 5}px` : "auto", n.style.maxHeight = `${Math.max(48, (o ? a.top : s) - 13)}px`, this.anchorListeners = new AbortController();
    const c = { signal: this.anchorListeners.signal, passive: !0 }, l = () => this.closeModes();
    window.addEventListener("resize", l, c);
    for (let h = this.parentNode; h; h = h instanceof ShadowRoot ? h.host : h.parentNode)
      h.addEventListener("scroll", l, c);
  }
  closeModes() {
    this.anchorListeners?.abort(), this.anchorListeners = void 0, this.renderRoot?.querySelector("[popover]")?.hidePopover?.();
  }
  render() {
    const e = this.config, { id: t, state: n, available: a, current: s, enabled: o, visible: r, advertised: c, icon: l } = Rt(this.hass, e), h = J(e.name) ?? J(n?.attributes.friendly_name) ?? t ?? "Thermostat", d = xe(this), p = a && e.show_target !== !1 ? Dd(this.hass, n) : void 0, m = a && n?.attributes.hvac_action === "heating", b = e.show_name !== !1, f = e.show_icon === !0, y = b || f || m, w = t ? a ? c.length ? s ? o ? this.error?.message ?? (this.pending ? "En attente…" : "") : "Commande indisponible" : "Mode inconnu" : "Aucun mode disponible" : "Indisponible" : "Choisir un thermostat", x = [h, p, m && "Chauffe en cours", s && _i(s).label, w].filter(Boolean).join(", "), k = r.length > this.slots, z = r.slice(0, k ? this.slots - 1 : this.slots), v = r.slice(z.length), $ = s && v.includes(s) ? _i(s) : void 0, C = $ ? `Autres modes, ${$.label} sélectionné` : "Autres modes", S = (_) => {
      const { icon: T, label: q, accent: D } = _i(_);
      return u`<button type="button" class="mode" data-mode=${_} aria-label=${q} title=${q}
        aria-pressed=${String(_ === s)} style=${`--accent:${D}`}
        ?disabled=${d || !o} aria-disabled=${String(d || !o || !!this.pending || _ === s)}
        @click=${(E) => this.activate(E, t, _)}>
        <ha-icon aria-hidden="true" .icon=${T}></ha-icon>
        <span class="caption">${q}</span>
      </button>`;
    };
    return Le(h, u`
      <div class="tile" ?data-empty=${!r.length} ?data-inline=${!b && !f && !p}>
        <button type="button" class="heading" title=${x} aria-label=${`Fiche de ${x}`}
          ?disabled=${!t || !n || d} @click=${(_) => {
      _.stopPropagation(), _.isTrusted && this.isConnected && !xe(this) && t && t === this.config.entity && Fe(this, t);
    }}>
          ${y ? u`<span class="identity">
            ${f ? u`<ha-icon class="leading" aria-hidden="true" .icon=${l}></ha-icon>` : g}
            ${b ? u`<span class="name" dir="auto">${h}</span>` : g}
            ${m ? u`<ha-icon class="heating" aria-hidden="true" .icon=${"mdi:fire"}></ha-icon>` : g}
          </span>` : g}
          ${!y && !p ? u`<span class="link">Fiche</span>` : g}
          ${p ? u`<span class="target" ?data-range=${p.includes(" – ")} dir="auto">
            <span class="full">${p}</span><span class="compact">${Id(p)}</span>
          </span>` : g}
        </button>
        <div class="modes noctis-panel" role="group" aria-label="Modes du thermostat" aria-busy=${String(!!this.pending)}>
          ${pe(z, (_) => _, S)}
          ${k ? u`<button type="button" popovertarget="extra-modes" class="more" title=${C}
            ?data-active=${!!$} style=${$ ? `--accent:${$.accent}` : g}
            aria-label=${C} ?disabled=${d || !o}>
            <ha-icon aria-hidden="true" .icon=${$?.icon ?? "mdi:dots-horizontal"}></ha-icon>
            ${$ ? u`<span class="chevron" aria-hidden="true"></span>` : g}
          </button>` : g}
        </div>
        <span role="status">${w}</span>
      </div>
      ${k ? u`<div id="extra-modes" popover="auto" role="group" aria-label="Autres modes"
        @beforetoggle=${this.placeModes}>${pe(v, (_) => _, S)}</div>` : g}
    `, e.background_opacity, e.background_blur, e.text_size, e.icon_size);
  }
}
class Ld extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  navigation = new it(this);
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e) {
    if (!this.config) return;
    const t = { ...this.config, ...e };
    for (const n of Object.keys(e)) t[n] === void 0 && delete t[n];
    this.config = t, Re(this, t);
  }
  modeChoices(e) {
    const { id: t, available: n, selected: a, advertised: s } = Rt(this.hass, e);
    if (!t) return u`<small>Choisissez un thermostat pour afficher ses modes.</small>`;
    const o = [...a, ...s.filter((c) => !a.includes(c))], r = async (c, l) => {
      const h = [...a], d = h.indexOf(c);
      h.splice(d, 1), h.splice(d + l, 0, c), this.updateConfig({ modes: h }), await this.updateComplete;
      const p = this.renderRoot.querySelector(`[data-mode="${c}"]`);
      (p?.querySelector(`button[data-step="${l}"]:enabled`) ?? p?.querySelector("input"))?.focus();
    };
    return u`<div role="group" aria-label="Modes visibles">
      <strong>Modes visibles</strong>
      ${n ? s.length ? g : u`<p>Aucun mode annoncé.</p>` : u`<p>Thermostat indisponible. Vos choix restent enregistrés.</p>`}
      ${pe(o, (c) => c, (c, l) => {
      const { label: h, icon: d } = _i(c), p = a.includes(c), m = !s.includes(c);
      return u`<div class="row" data-mode=${c}>
          <label>
            <input type="checkbox" .checked=${p}
              @change=${() => this.updateConfig({ modes: p ? a.filter((b) => b !== c) : [...a, c] })}>
            <ha-icon aria-hidden="true" .icon=${d}></ha-icon>
            <span>${h}${m ? u`<small>Non annoncé</small>` : g}</span>
          </label>
          ${p ? [-1, 1].map((b) => u`<button type="button" data-step=${b}
            aria-label=${`${b < 0 ? "Monter" : "Descendre"} ${h}`}
            ?disabled=${l + b < 0 || l + b >= a.length}
            @click=${() => r(c, b)}>${b < 0 ? "↑" : "↓"}</button>`) : g}
        </div>`;
    })}
      ${e.modes === void 0 ? u`<small>Tous les modes annoncés, dans l’ordre du thermostat.</small>` : u`<small>${a.length ? "Les nouveaux modes restent décochés." : "Aucun bouton de mode."}</small>
          <button type="button" class="reset" @click=${() => this.updateConfig({ modes: void 0 })}>
            Suivre les modes du thermostat</button>`}
    </div>`;
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = (n, a, s) => u`
      <label><input type="checkbox" role="switch" data-field=${n} .checked=${s}
        @change=${(o) => this.updateConfig({ [n]: o.currentTarget.checked })}>
        ${a}</label>`;
    return this.navigation.render({
      essentials: u`
        ${ve(
        this.hass,
        "entity",
        "Thermostat",
        { entity: { filter: [{ domain: "climate" }] } },
        e.entity,
        (n) => {
          const a = n || void 0;
          a !== e.entity && (!a || Se("climate", a)) && this.updateConfig({ entity: a, modes: void 0 });
        }
      )}
        ${t("show_name", "Afficher le titre", e.show_name !== !1)}
        ${e.show_name !== !1 ? je(e.name, (n) => this.updateConfig({ name: n })) : g}
        ${t("show_icon", "Afficher l’icône", e.show_icon === !0)}
        ${e.show_icon === !0 ? ve(
        this.hass,
        "icon",
        "Icône du thermostat",
        { icon: {} },
        Rt(this.hass, e).icon,
        (n) => this.updateConfig({ icon: J(n) })
      ) : g}
        ${t("show_target", "Afficher la consigne", e.show_target !== !1)}
        ${this.modeChoices(e)}`,
      appearance: { summary: "Fond, flou, texte et icônes", fields: tt(e, (n, a) => this.updateConfig({ [n]: a })) }
    });
  }
  static styles = [nt, F`
    .row { display:flex; align-items:center; gap:4px; border-bottom:1px solid var(--editor-border) }
    label { flex:1; min-inline-size:0 }
    ha-icon { flex:none; --mdc-icon-size:20px; --ha-icon-display-size:20px }
    button { font:inherit; background:none; color:inherit; border:0; border-radius:8px }
    .row button { min-width:44px; font-size:20px }
    button:disabled { opacity:.35; cursor:default }
    button:enabled:hover { background:var(--secondary-background-color) }
    .reset { border:1px solid var(--editor-border); padding:6px 12px }
    small { display:block; margin-block:6px }
    @container (max-width:290px) { .row ha-icon { display:none } }
  `];
}
const Xt = "noctis-entity-card", Bn = "noctis-entity-card-editor", Wn = { name: "Nom", state: "État", last_changed: "Temps depuis le dernier changement", none: "Aucun" };
function va(i) {
  return typeof i == "string" && /^\w+\.\w+$/.test(i) ? i : void 0;
}
function pr(i) {
  const e = (o, r) => typeof o == "string" && Object.hasOwn(Wn, o) ? o : r, t = e(i.primary, "name"), n = e(i.secondary, "state"), a = J(i.icon), s = i.icon_mode === "hidden" || i.icon_mode === "native" || i.icon_mode === "custom" ? i.icon_mode : a ? "custom" : "native";
  return {
    first: t,
    second: n,
    mode: s,
    icon: a,
    vertical: i.orientation === "vertical",
    empty: s === "hidden" && t === "none" && n === "none"
  };
}
const Ss = /* @__PURE__ */ new Map();
function Rd(i, e) {
  const t = Ss.get(e);
  if (t?.language === i) return t.format;
  const n = { style: "short", numeric: e };
  let a;
  try {
    a = new Intl.RelativeTimeFormat(i, n);
  } catch {
    a = new Intl.RelativeTimeFormat("fr", n);
  }
  return Ss.set(e, { language: i, format: a }), a;
}
function Fd(i, e, t = "fr") {
  const n = i ? Date.parse(i) : NaN;
  if (!Number.isFinite(n)) return;
  const a = Math.max(0, e - n), [s, o] = a < 6e4 ? ["second", 1e3] : a < 36e5 ? ["minute", 6e4] : a < 864e5 ? ["hour", 36e5] : ["day", 864e5], r = Math.floor(a / o);
  return { text: Rd(t, s === "day" ? "always" : "auto").format(-r, s), next: e + o - a % o };
}
function Ms(i, e, t) {
  const n = pr(e), a = va(e.entity), s = A(i?.states, a), o = J(e.name) ?? (s && J(i?.formatEntityName?.(s))) ?? J(s?.attributes.friendly_name) ?? J(A(i?.entities, a)?.name) ?? a ?? "Choisir une entité", r = J(s?.attributes.unit_of_measurement), c = i?.connected === !1, l = a ? c ? "Déconnecté" : s ? i?.formatEntityState?.(s) || (s.state === "unavailable" ? "Indisponible" : s.state === "unknown" ? "Inconnu" : r ? `${s.state} ${r}` : s.state) : "Entité introuvable" : "", h = !s || c || ["unavailable", "unknown"].includes(s.state), d = !c && (n.first === "last_changed" || n.second === "last_changed") ? Fd(s?.last_changed, t, i?.locale?.language) : void 0, p = { name: o, state: l, last_changed: d?.text ?? (h ? l : "—"), none: "" };
  return {
    ...n,
    id: a,
    entity: s,
    unavailable: h,
    name: o,
    state: l,
    relative: d,
    primary: a ? p[n.first] : "Choisir une entité",
    secondary: a ? p[n.second] : ""
  };
}
const mr = or("more-info");
class Hd extends rr {
  gestures = mr;
  allowUnavailableDetails = !0;
  canControl(e, t) {
    return !!e?.callService && e.connected !== !1 && !!t && t !== "unknown" && t !== "unavailable";
  }
}
class Ud {
  press;
  space;
  actions;
  readOnly;
  id = "";
  constructor(e, t) {
    this.actions = e, this.readOnly = t;
  }
  sync(e, t) {
    (this.id !== e || !t) && this.cancel(), this.id = e, this.actions.controlsAvailable || (this.actions.invalidateControls(), this.press && (this.press.controls = !1), this.space && (this.space.controls = !1));
  }
  cancel = () => {
    this.actions.cancel(), this.press = void 0, this.space = void 0;
  };
  down = (e) => {
    if (!(!e.isTrusted || this.readOnly())) {
      if (!e.isPrimary || e.button !== 0 || this.press || this.space) return this.cancel();
      this.actions.beginNextPress(), this.press = {
        pointer: e.pointerId,
        start: e.timeStamp,
        x: e.clientX,
        y: e.clientY,
        controls: this.actions.controlsAvailable
      }, e.currentTarget.setPointerCapture(e.pointerId);
    }
  };
  move = (e) => {
    const t = this.press;
    if (t?.pointer !== e.pointerId) return;
    const n = e.currentTarget.getBoundingClientRect();
    (Math.hypot(e.clientX - t.x, e.clientY - t.y) > 12 || e.clientX < n.left || e.clientX > n.right || e.clientY < n.top || e.clientY > n.bottom) && this.cancel();
  };
  lost = (e) => {
    this.press?.pointer === e.pointerId && this.cancel();
  };
  up = (e) => {
    this.move(e);
    const t = this.press;
    !e.isTrusted || t?.pointer !== e.pointerId || (this.press = void 0, e.timeStamp - t.start >= 500 ? this.actions.run("hold", this.id, t.controls) : this.actions.tap(this.id, !1, t.controls));
  };
  click = (e) => {
    e.stopPropagation(), e.isTrusted && e.detail === 0 && this.actions.tap(this.id, !0);
  };
  key = (e) => {
    if (!e.isTrusted || this.readOnly()) return;
    if (e.key === " ") {
      e.preventDefault(), e.stopPropagation(), e.repeat || (this.cancel(), this.space = { controls: this.actions.controlsAvailable });
      return;
    }
    e.key === "Escape" && this.cancel(), e.key === "Enter" && (e.repeat || this.space) && e.preventDefault();
    const t = e.shiftKey && e.key === "Enter", n = e.key === "ContextMenu" || e.shiftKey && e.key === "F10";
    !t && !n || (e.preventDefault(), e.stopPropagation(), this.cancel(), e.repeat || this.actions.run(t ? "double_tap" : "hold", this.id));
  };
  release = (e) => {
    if (!e.isTrusted || e.key !== " ") return;
    e.preventDefault(), e.stopPropagation();
    const t = this.space;
    this.space = void 0, t && this.actions.tap(this.id, !0, t.controls);
  };
  blur = () => {
    this.space = void 0;
  };
}
const Bd = F`
  :host { --noctis-intrinsic-height:var(--row-height,var(--ha-section-grid-row-height,56px)) }
  ha-card:has(button[data-orientation=vertical]) {
    --noctis-intrinsic-height:calc(2 * var(--row-height,var(--ha-section-grid-row-height,56px)) + var(--row-gap,8px));
  }
  ha-card { display:block }
  .viewport { container-type:size }
  button {
    all:unset;
    box-sizing:border-box; inline-size:100%; block-size:100%; display:flex;
    align-items:center; gap:min(4cqw,10px); padding:2px min(5cqw,14px);
    border-radius:inherit; font-family:var(--primary-font-family,system-ui,sans-serif);
    --size:min(var(--noctis-icon-size,28px),90cqh,65cqw);
    --limit:44cqh;
  }
  button:enabled { cursor:pointer; touch-action:manipulation; user-select:none; -webkit-touch-callout:none }
  button:focus-visible { outline:2px solid var(--noctis-focus); outline-offset:-3px }
  button:enabled:active > * { opacity:.75 }
  ha-state-icon, ha-icon {
    flex:none; display:grid; place-content:center;
    color:var(--noctis-focus); inline-size:var(--size); block-size:var(--size);
    --mdc-icon-size:var(--size); --ha-icon-display-size:var(--size);
  }
  button[data-unavailable] :is(ha-icon,ha-state-icon) { color:var(--noctis-muted) }
  .fields {
    display:grid; grid-template-columns:minmax(0,1fr); gap:1px;
    min-inline-size:0; max-inline-size:100%; font-variant-numeric:tabular-nums;
    font-size:min(var(--noctis-text-size,14px),var(--limit)); line-height:1.13;
  }
  .fields span { min-inline-size:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
  .fields span:first-child { font-weight:600 }
  .secondary:not(:only-child) { font-size:.88em; color:var(--noctis-muted) }
  button:has(.fields span:only-child) { --limit:78cqh }
  button:not(:has(.fields)) { justify-content:center; --size:min(var(--noctis-icon-size,30px),90cqh,90cqw) }
  button[data-orientation=vertical] {
    flex-direction:column; justify-content:center; text-align:center;
    gap:min(4cqh,6px); padding:2px min(3cqw,6px);
  }
  button[data-orientation=vertical]:has(.fields:not(:only-child)) {
    --size:min(var(--noctis-icon-size,32px),86cqw,100cqh - 34px);
    --limit:calc((96cqh - var(--size) - 6px) / 2.15);
  }
  button[data-orientation=vertical]:has(.fields:not(:only-child) span:only-child) {
    --size:min(var(--noctis-icon-size,32px),86cqw,100cqh - 22px);
    --limit:calc((96cqh - var(--size) - 5px) / 1.15);
  }
  @container (max-width:110px) {
    button[data-orientation=horizontal]:has(.fields) { padding-inline:3px; gap:4px; --size:min(var(--noctis-icon-size,24px),40cqw,88cqh) }
  }
  @container (max-width:64px) {
    button[data-orientation=horizontal]:has(.fields:not(:only-child)) { justify-content:center; padding:0; --size:min(var(--noctis-icon-size,26px),90cqw,88cqh) }
    button[data-orientation=horizontal] .fields:not(:only-child) { display:none }
    button:has(.fields:only-child) { padding-inline:1px; justify-content:center }
  }
`;
class Wd extends X {
  static properties = { hass: { attribute: !1 }, preview: { attribute: !1 }, editMode: { attribute: !1 } };
  static styles = [Be, kt, Bd];
  config = {};
  actions = new Hd(this, () => this.hass, () => xe(this));
  gestures = new Ud(this.actions, () => xe(this));
  clock;
  view = Ms(void 0, {}, Date.now());
  enabled = !1;
  static getConfigElement() {
    return document.createElement(Bn);
  }
  static getStubConfig() {
    return { type: `custom:${Xt}` };
  }
  setConfig(e) {
    if (!N(e) || e.entity !== void 0 && !va(e.entity))
      throw new Error("Choisissez une entité Home Assistant.");
    this.gestures.cancel(), this.config = e, this.actions.setConfig(e), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 6, rows: this.getCardSize(), min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.config.orientation === "vertical" ? 2 : 1;
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate();
  }
  disconnectedCallback() {
    this.gestures.cancel(), this.schedule(void 0), super.disconnectedCallback();
  }
  schedule(e) {
    this.clock?.next !== e && (clearTimeout(this.clock?.timer), this.clock = void 0, e !== void 0 && this.isConnected && (this.clock = { next: e, timer: setTimeout(() => {
      this.clock = void 0, this.requestUpdate();
    }, Math.max(1, e - Date.now())) }));
  }
  willUpdate() {
    this.view = Ms(this.hass, this.config, Date.now()), this.enabled = !this.view.empty && !xe(this) && this.actions.enabled, this.gestures.sync(this.view.id ?? "", this.enabled), this.schedule(this.view.relative?.next);
  }
  icon() {
    const { id: e, entity: t, mode: n, icon: a } = this.view;
    return e && n === "hidden" ? g : t && (n !== "custom" || !a) ? u`<ha-state-icon aria-hidden="true" .hass=${this.hass} .stateObj=${t}></ha-state-icon>` : u`<ha-icon aria-hidden="true" .icon=${n === "custom" && a ? a : e ? "mdi:alert-circle-outline" : "mdi:shape-outline"}></ha-icon>`;
  }
  render() {
    const { name: e, state: t, relative: n, vertical: a, primary: s, secondary: o, unavailable: r, id: c } = this.view, l = [e, t, n?.text].filter(Boolean).join(" · "), h = [this.actions.hasHold && "ContextMenu Shift+F10", this.actions.canDouble && "Shift+Enter"].filter(Boolean), d = this.gestures, p = this.config;
    return Le(e, u`
      <button type="button" aria-label=${l} title=${l} ?disabled=${!this.enabled}
        aria-keyshortcuts=${this.enabled && h.length ? h.join(" ") : g}
        data-orientation=${a ? "vertical" : "horizontal"} ?data-unavailable=${!!c && r}
        @pointerdown=${d.down} @pointermove=${d.move} @pointerup=${d.up}
        @pointercancel=${d.cancel} @lostpointercapture=${d.lost} @keydown=${d.key} @keyup=${d.release} @blur=${d.blur}
        @contextmenu=${(m) => m.preventDefault()} @click=${d.click}>
        ${this.icon()}
        ${s || o ? u`<span class="fields">
          ${s ? u`<span class="primary" dir="auto">${s}</span>` : g}
          ${o ? u`<span class="secondary" dir="auto">${o}</span>` : g}
        </span>` : g}
      </button>`, p.background_opacity, p.background_blur, p.text_size, p.icon_size);
  }
}
class Vd extends X {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [nt, dr, F`
    .pair { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px }
    @container (max-width:340px) { .pair { grid-template-columns:minmax(0,1fr) } }
  `];
  navigation = new it(this);
  setConfig(e) {
    this.config = e;
  }
  updateConfig = (e, t) => {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Re(this, n);
  };
  choice(e, t, n, a) {
    return u`<label>${t}
      <select data-field=${e} @change=${(s) => this.updateConfig(e, s.currentTarget.value)}>
        ${Object.entries(a).map(([s, o]) => u`<option value=${s} ?selected=${n === s}>${o}</option>`)}
      </select>
    </label>`;
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const { vertical: t, first: n, second: a, mode: s, icon: o, empty: r } = pr(e);
    return this.navigation.render({
      essentials: u`
        ${ve(this.hass, "entity", "Entité", { entity: {} }, e.entity, (c) => {
        (!c || va(c)) && this.updateConfig("entity", c || void 0);
      })}
        ${je(e.name, (c) => this.updateConfig("name", c))}
        <div class="pair">
          ${this.choice(
        "orientation",
        "Disposition",
        t ? "vertical" : "horizontal",
        { horizontal: "Horizontale", vertical: "Verticale" }
      )}
          ${this.choice("icon_mode", "Icône", s, { native: "De l’entité", custom: "Personnalisée", hidden: "Masquée" })}
        </div>
        ${s === "custom" ? ve(
        this.hass,
        "icon",
        "Icône personnalisée",
        { icon: {} },
        o,
        (c) => this.updateConfig("icon", J(c))
      ) : g}
        ${this.choice("primary", "Première ligne", n, Wn)}
        ${this.choice("secondary", "Deuxième ligne", a, Wn)}
        ${r ? u`<small role="status">Tout est masqué. Affichez une icône ou un texte pour activer la carte.</small>` : g}`,
      appearance: { summary: "Fond, flou, texte et icône", fields: tt(e, this.updateConfig) },
      actions: { summary: "Appui, appui long et double appui", fields: u`
        <small>Par défaut, un appui ouvre la fiche de l’entité.
          Au clavier, utilisez Entrée, Maj + F10 et Maj + Entrée pour les trois gestes.</small>
        ${mr.map((c) => hr(this.hass, e, c, this.updateConfig))}` }
    });
  }
}
customElements.get(En) || customElements.define(En, Md);
customElements.get(Zt) || customElements.define(Zt, Ad);
customElements.get($n) || customElements.define($n, Dl);
customElements.get(wt) || customElements.define(wt, Ol);
customElements.get(fn) || customElements.define(fn, Jc);
customElements.get(xt) || customElements.define(xt, Kc);
const de = window.customCards ??= [];
de.some(({ type: i }) => i === Zt) || de.push({
  type: Zt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
de.some(({ type: i }) => i === wt) || de.push({
  type: wt,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
de.some(({ type: i }) => i === xt) || de.push({
  type: xt,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
customElements.get(un) || customElements.define(un, fc);
const Ts = { today: uc, rain: pc, week: mc };
for (const i of Object.keys(Ts)) {
  const { tag: e, name: t, description: n } = Te[i];
  customElements.get(e) || customElements.define(e, Ts[i]), de.some(({ type: a }) => a === e) || de.push({ type: e, name: t, description: n, preview: !0 });
}
customElements.get(Fn) || customElements.define(Fn, qd);
customElements.get(Yt) || customElements.define(Yt, Ed);
de.some(({ type: i }) => i === Yt) || de.push({
  type: Yt,
  name: "Noctis Lumière",
  preview: !0,
  description: "Commande d’une lumière avec accès à sa fiche par appui long."
});
customElements.get(Hn) || customElements.define(Hn, Ld);
customElements.get(Jt) || customElements.define(Jt, jd);
de.some(({ type: i }) => i === Jt) || de.push({
  type: Jt,
  name: "Noctis Thermostat",
  preview: !0,
  description: "Consigne, chauffe en cours et sélection des modes d’un thermostat."
});
customElements.get(Bn) || customElements.define(Bn, Vd);
customElements.get(Xt) || customElements.define(Xt, Wd);
de.some(({ type: i }) => i === Xt) || de.push({
  type: Xt,
  name: "Noctis Entité",
  preview: !0,
  description: "Nom, état ou dernier changement d’une entité, avec accès à sa fiche."
});
