const xe = {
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
}, sn = "noctis-weather-card-editor", sa = { field: "weather_entity", label: "Entité météo", domain: "weather", role: "weather" }, Ct = {
  today: [
    sa,
    { field: "outdoor_temperature_entity", label: "Capteur extérieur", domain: "sensor", device_class: "temperature", role: "outdoor" },
    { field: "sun_entity", label: "Source solaire", domain: "sun", role: "sun" },
    { field: "vigilance_entity", label: "Vigilance météo", domain: "sensor", role: "vigilance" }
  ],
  rain: [{ field: "rain_entity", label: "Pluie dans l’heure (Météo-France)", domain: "sensor", device_class: "timestamp", role: "rain" }],
  week: [sa]
};
function Wo(i) {
  return i === "solid" || i === "none" ? i : "illustrated";
}
function ps(i, e) {
  if (i !== "today") return { ...e, weather_background: Wo(e.weather_background) };
  const t = e.today_appearance === !0, n = t && e.weather_background === "solid";
  return {
    ...e,
    weather_background: n ? "solid" : "none",
    background_opacity: n ? e.background_opacity : void 0,
    background_blur: t ? e.background_blur : void 0
  };
}
function ms(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.max(1, Math.min(7, Math.trunc(i))) : 7;
}
const ui = globalThis, jn = ui.ShadowRoot && (ui.ShadyCSS === void 0 || ui.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ln = /* @__PURE__ */ Symbol(), oa = /* @__PURE__ */ new WeakMap();
let gs = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Ln) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (jn && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = oa.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && oa.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ce = (i) => new gs(typeof i == "string" ? i : i + "", void 0, Ln), J = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, a, s) => n + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + i[s + 1], i[0]);
  return new gs(t, i, Ln);
}, Vo = (i, e) => {
  if (jn) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), a = ui.litNonce;
    a !== void 0 && n.setAttribute("nonce", a), n.textContent = t.cssText, i.appendChild(n);
  }
}, ra = jn ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return ce(t);
})(i) : i;
const { is: Go, defineProperty: Zo, getOwnPropertyDescriptor: Ko, getOwnPropertyNames: Jo, getOwnPropertySymbols: Yo, getPrototypeOf: Xo } = Object, Oi = globalThis, ca = Oi.trustedTypes, Qo = ca ? ca.emptyScript : "", er = Oi.reactiveElementPolyfillSupport, Tt = (i, e) => i, on = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Qo : null;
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
} }, fs = (i, e) => !Go(i, e), la = { attribute: !0, type: String, converter: on, reflect: !1, useDefault: !1, hasChanged: fs };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Oi.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let tt = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = la) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), a = this.getPropertyDescriptor(e, n, t);
      a !== void 0 && Zo(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: a, set: s } = Ko(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? la;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Tt("elementProperties"))) return;
    const e = Xo(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Tt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Tt("properties"))) {
      const t = this.properties, n = [...Jo(t), ...Yo(t)];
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
      for (const a of n) t.unshift(ra(a));
    } else e !== void 0 && t.push(ra(e));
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
    return Vo(e, this.constructor.elementStyles), e;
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
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : on).toAttribute(t, n.type);
      this._$Em = e, s == null ? this.removeAttribute(a) : this.setAttribute(a, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, a = n._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const s = n.getPropertyOptions(a), o = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : on;
      this._$Em = a;
      const r = o.fromAttribute(t, s.type);
      this[a] = r ?? this._$Ej?.get(a) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, a = !1, s) {
    if (e !== void 0) {
      const o = this.constructor;
      if (a === !1 && (s = this[e]), n ??= o.getPropertyOptions(e), !((n.hasChanged ?? fs)(s, t) || n.useDefault && n.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, n)))) return;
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
tt.elementStyles = [], tt.shadowRootOptions = { mode: "open" }, tt[Tt("elementProperties")] = /* @__PURE__ */ new Map(), tt[Tt("finalized")] = /* @__PURE__ */ new Map(), er?.({ ReactiveElement: tt }), (Oi.reactiveElementVersions ??= []).push("2.1.2");
const Rn = globalThis, da = (i) => i, bi = Rn.trustedTypes, ua = bi ? bi.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, bs = "$lit$", De = `lit$${Math.random().toFixed(9).slice(2)}$`, vs = "?" + De, tr = `<${vs}>`, Ve = document, Pt = () => Ve.createComment(""), jt = (i) => i === null || typeof i != "object" && typeof i != "function", Fn = Array.isArray, ir = (i) => Fn(i) || typeof i?.[Symbol.iterator] == "function", Hi = `[ 	
\f\r]`, xt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ha = /-->/g, pa = />/g, Le = RegExp(`>|${Hi}(?:([^\\s"'>=/]+)(${Hi}*=${Hi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ma = /'/g, ga = /"/g, ys = /^(?:script|style|textarea|title)$/i, $s = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), h = $s(1), rt = $s(2), le = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), fa = /* @__PURE__ */ new WeakMap(), He = Ve.createTreeWalker(Ve, 129);
function ws(i, e) {
  if (!Fn(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ua !== void 0 ? ua.createHTML(e) : e;
}
const nr = (i, e) => {
  const t = i.length - 1, n = [];
  let a, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = xt;
  for (let r = 0; r < t; r++) {
    const c = i[r];
    let l, u, d = -1, p = 0;
    for (; p < c.length && (o.lastIndex = p, u = o.exec(c), u !== null); ) p = o.lastIndex, o === xt ? u[1] === "!--" ? o = ha : u[1] !== void 0 ? o = pa : u[2] !== void 0 ? (ys.test(u[2]) && (a = RegExp("</" + u[2], "g")), o = Le) : u[3] !== void 0 && (o = Le) : o === Le ? u[0] === ">" ? (o = a ?? xt, d = -1) : u[1] === void 0 ? d = -2 : (d = o.lastIndex - u[2].length, l = u[1], o = u[3] === void 0 ? Le : u[3] === '"' ? ga : ma) : o === ga || o === ma ? o = Le : o === ha || o === pa ? o = xt : (o = Le, a = void 0);
    const m = o === Le && i[r + 1].startsWith("/>") ? " " : "";
    s += o === xt ? c + tr : d >= 0 ? (n.push(l), c.slice(0, d) + bs + c.slice(d) + De + m) : c + De + (d === -2 ? r : m);
  }
  return [ws(i, s + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Lt {
  constructor({ strings: e, _$litType$: t }, n) {
    let a;
    this.parts = [];
    let s = 0, o = 0;
    const r = e.length - 1, c = this.parts, [l, u] = nr(e, t);
    if (this.el = Lt.createElement(l, n), He.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (a = He.nextNode()) !== null && c.length < r; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const d of a.getAttributeNames()) if (d.endsWith(bs)) {
          const p = u[o++], m = a.getAttribute(d).split(De), b = /([.?@])?(.*)/.exec(p);
          c.push({ type: 1, index: s, name: b[2], strings: m, ctor: b[1] === "." ? sr : b[1] === "?" ? or : b[1] === "@" ? rr : qi }), a.removeAttribute(d);
        } else d.startsWith(De) && (c.push({ type: 6, index: s }), a.removeAttribute(d));
        if (ys.test(a.tagName)) {
          const d = a.textContent.split(De), p = d.length - 1;
          if (p > 0) {
            a.textContent = bi ? bi.emptyScript : "";
            for (let m = 0; m < p; m++) a.append(d[m], Pt()), He.nextNode(), c.push({ type: 2, index: ++s });
            a.append(d[p], Pt());
          }
        }
      } else if (a.nodeType === 8) if (a.data === vs) c.push({ type: 2, index: s });
      else {
        let d = -1;
        for (; (d = a.data.indexOf(De, d + 1)) !== -1; ) c.push({ type: 7, index: s }), d += De.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const n = Ve.createElement("template");
    return n.innerHTML = e, n;
  }
}
function ut(i, e, t = i, n) {
  if (e === le) return e;
  let a = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const s = jt(e) ? void 0 : e._$litDirective$;
  return a?.constructor !== s && (a?._$AO?.(!1), s === void 0 ? a = void 0 : (a = new s(i), a._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = a : t._$Cl = a), a !== void 0 && (e = ut(i, a._$AS(i, e.values), a, n)), e;
}
class ar {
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
    const { el: { content: t }, parts: n } = this._$AD, a = (e?.creationScope ?? Ve).importNode(t, !0);
    He.currentNode = a;
    let s = He.nextNode(), o = 0, r = 0, c = n[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let l;
        c.type === 2 ? l = new bt(s, s.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(s, c.name, c.strings, this, e) : c.type === 6 && (l = new cr(s, this, e)), this._$AV.push(l), c = n[++r];
      }
      o !== c?.index && (s = He.nextNode(), o++);
    }
    return He.currentNode = Ve, a;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class bt {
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
    e = ut(this, e, t), jt(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== le && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ir(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && jt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Ve.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, a = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Lt.createElement(ws(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === a) this._$AH.p(t);
    else {
      const s = new ar(a, this), o = s.u(this.options);
      s.p(t), this.T(o), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = fa.get(e.strings);
    return t === void 0 && fa.set(e.strings, t = new Lt(e)), t;
  }
  k(e) {
    Fn(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, a = 0;
    for (const s of e) a === t.length ? t.push(n = new bt(this.O(Pt()), this.O(Pt()), this, this.options)) : n = t[a], n._$AI(s), a++;
    a < t.length && (this._$AR(n && n._$AB.nextSibling, a), t.length = a);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = da(e).nextSibling;
      da(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class qi {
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
    if (s === void 0) e = ut(this, e, t, 0), o = !jt(e) || e !== this._$AH && e !== le, o && (this._$AH = e);
    else {
      const r = e;
      let c, l;
      for (e = s[0], c = 0; c < s.length - 1; c++) l = ut(this, r[n + c], t, c), l === le && (l = this._$AH[c]), o ||= !jt(l) || l !== this._$AH[c], l === g ? e = g : e !== g && (e += (l ?? "") + s[c + 1]), this._$AH[c] = l;
    }
    o && !a && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class sr extends qi {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class or extends qi {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class rr extends qi {
  constructor(e, t, n, a, s) {
    super(e, t, n, a, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = ut(this, e, t, 0) ?? g) === le) return;
    const n = this._$AH, a = e === g && n !== g || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, s = e !== g && (n === g || a);
    a && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class cr {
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
const lr = { I: bt }, dr = Rn.litHtmlPolyfillSupport;
dr?.(Lt, bt), (Rn.litHtmlVersions ??= []).push("3.3.3");
const ur = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let a = n._$litPart$;
  if (a === void 0) {
    const s = t?.renderBefore ?? null;
    n._$litPart$ = a = new bt(e.insertBefore(Pt(), s), s, void 0, t ?? {});
  }
  return a._$AI(i), a;
};
const Hn = globalThis;
let de = class extends tt {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ur(t, this.renderRoot, this.renderOptions);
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
de._$litElement$ = !0, de.finalized = !0, Hn.litElementHydrateSupport?.({ LitElement: de });
const hr = Hn.litElementPolyfillSupport;
hr?.({ LitElement: de });
(Hn.litElementVersions ??= []).push("4.2.2");
const Ye = (i) => i ?? g;
const Ie = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Ni = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Ii = class {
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
const xs = "important", pr = " !" + xs, B = Ni(class extends Ii {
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
        const s = typeof a == "string" && a.endsWith(pr);
        n.includes("-") || s ? t.setProperty(n, s ? a.slice(0, -11) : a, s ? xs : "") : t[n] = a;
      }
    }
    return le;
  }
});
const { I: mr } = lr, ba = (i) => i, gr = (i) => i.strings === void 0, va = () => document.createComment(""), _t = (i, e, t) => {
  const n = i._$AA.parentNode, a = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const s = n.insertBefore(va(), a), o = n.insertBefore(va(), a);
    t = new mr(s, o, i, i.options);
  } else {
    const s = t._$AB.nextSibling, o = t._$AM, r = o !== i;
    if (r) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== o._$AU && t._$AP(c);
    }
    if (s !== a || r) {
      let c = t._$AA;
      for (; c !== s; ) {
        const l = ba(c).nextSibling;
        ba(n).insertBefore(c, a), c = l;
      }
    }
  }
  return t;
}, Re = (i, e, t = i) => (i._$AI(e, t), i), fr = {}, Un = (i, e = fr) => i._$AH = e, br = (i) => i._$AH, Ui = (i) => {
  i._$AR(), i._$AA.remove();
};
const Y = Ni(class extends Ii {
  constructor(i) {
    if (super(i), i.type !== Ie.PROPERTY && i.type !== Ie.ATTRIBUTE && i.type !== Ie.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!gr(i)) throw Error("`live` bindings can only contain a single expression");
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
    return Un(i), e;
  }
});
function Ze(i) {
  if (!(typeof i != "number" || !Number.isFinite(i)))
    return Math.min(100, Math.max(0, i));
}
function vr(i, e, t = 100) {
  const n = Ze(i), a = n ?? t;
  return h`
    <label>Opacité du fond
      <input type="range" min="0" max="100" step="1" aria-label="Opacité du fond"
        aria-valuetext=${`${a} %`} .value=${Y(String(a))}
        @input=${(s) => e(s.currentTarget.valueAsNumber)}>
      <output>${a} %</output>
    </label>
    ${n === void 0 ? g : h`
      <button type="button" @click=${() => e(void 0)}>Reprendre l’opacité d’origine</button>
    `}
  `;
}
const _s = 20;
function Di(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.min(_s, Math.max(0, i)) : 0;
}
function ct(i) {
  return typeof i == "number" && Number.isFinite(i) && i >= 8 && i <= 32 ? i : void 0;
}
function Zt(i, e, t = 100) {
  const n = Di(i.background_blur);
  return h`<div class="noctis-appearance">
    ${t === null ? g : vr(i.background_opacity, (a) => e("background_opacity", a), t)}
    <label>Flou d’arrière-plan
      <input type="range" min="0" max=${_s} step="1" aria-label="Flou d’arrière-plan"
        aria-valuetext=${n === 0 ? "Désactivé" : `${n} px`} .value=${Y(String(n))}
        @input=${(a) => e("background_blur", a.currentTarget.valueAsNumber)}>
      <output>${n === 0 ? "Désactivé" : `${n} px`}</output>
    </label>
    <label>Taille du texte (px)
      <input type="number" min="8" max="32" step="any" placeholder="Par défaut" data-field="text_size"
        .value=${String(ct(i.text_size) ?? "")}
        @input=${(a) => {
    const s = a.currentTarget;
    s.validity.valid && e("text_size", ct(s.valueAsNumber));
  }}
        @change=${(a) => {
    const s = a.currentTarget;
    s.reportValidity() || (s.value = String(ct(i.text_size) ?? ""));
  }}>
    </label>
  </div>`;
}
function I(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function M(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function Ue(i, e) {
  const t = M(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function ht(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
function Pe(i, e) {
  i.dispatchEvent(new CustomEvent("hass-more-info", {
    detail: { entityId: e },
    bubbles: !0,
    composed: !0
  }));
}
function V(i) {
  if (!I(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
function vt(i, e, t, n, a, s) {
  return h`<ha-selector data-field=${e} .hass=${i} .label=${t} .selector=${n} .value=${a}
    .required=${!1} @value-changed=${(o) => {
    o.stopPropagation(), s(o.detail.value);
  }}></ha-selector>`;
}
const ks = {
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
function zs(i) {
  return !i || i.state === "unavailable" || i.state === "unknown";
}
function As(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
function ya(i, e) {
  const t = M(i?.entities, e.entity_id), n = t?.area_id ?? M(i?.devices, t?.device_id)?.area_id, a = M(i?.areas, n)?.name;
  return /(?:^|[^a-z])(?:exterieur|outdoor|dehors|outside|jardin|terrasse)(?:$|[^a-z])/.test(
    As(`${a ?? ""} ${e.entity_id} ${e.attributes.friendly_name ?? ""}`)
  );
}
function yr(i) {
  const e = i.attributes.options;
  return Array.isArray(e) && ["green", "yellow", "orange", "red"].every((t) => e.includes(t)) || Object.keys(i.attributes).some((t) => /^(?:vent violent|pluie.inondation|vagues.submersion|neige.verglas)$/.test(As(t)));
}
function $r(i, e, t) {
  const n = ks[i];
  if (!e.entity_id.startsWith(`${n.domain}.`)) return !1;
  const a = M(t?.entities, e.entity_id);
  return a?.hidden ? !1 : i === "battery" ? (e.attributes.device_class ?? a?.device_class) === "battery" && e.attributes.unit_of_measurement === "%" : i === "rain" ? Object.hasOwn(e.attributes, "forecast_time_ref") || Object.hasOwn(e.attributes, "1_hour_forecast") || e.entity_id.endsWith("_next_rain") || a?.translation_key === "next_rain" : i === "vigilance" ? yr(e) || a?.translation_key === "weather_alert" : "device_class" in n && n.device_class !== (e.attributes.device_class ?? a?.device_class) || "device_class" in n && (a?.entity_category || !a && !e.attributes.friendly_name) ? !1 : i === "outdoor" ? ya(t, e) : i === "temperature" || i === "humidity" ? !ya(t, e) : !0;
}
function Ss(i, e) {
  return Object.values(i?.states ?? {}).flatMap((t) => t && $r(e, t, i) ? [t.entity_id] : []);
}
function vi(i) {
  return typeof i == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(i.trim()) ? i.trim() : void 0;
}
function Bn(i, e, t, n) {
  const a = vi(e[t]);
  if (a || e.automatic_sources === !1) return a;
  const s = Ss(i, n);
  return s.length === 1 ? s[0] : void 0;
}
function Ms(i, e, t, n = zs) {
  const a = t.flatMap(({ field: s, role: o, label: r }) => {
    if (vi(e[s])) return [];
    const c = Bn(i, e, s, o);
    if (!c) return [];
    const l = M(i?.states, c);
    return [{ label: r, name: l?.attributes.friendly_name ?? c, unavailable: n(l) }];
  });
  return a.length ? h`<div class="noctis-source">
    <strong>Détections de la configuration essentielle</strong>
    ${a.map(({ label: s, name: o, unavailable: r }) => h`<small>${s} · ${o}${r ? " · indisponible" : ""}</small>`)}
  </div>` : g;
}
function Mt(i, e, t, n, a, s, o, r = zs) {
  const c = ks[n], l = vi(e[t]), u = Ss(i, n), d = l ?? (e.automatic_sources !== !1 && u.length === 1 ? u[0] : void 0), p = [c.domain], m = ["outdoor", "temperature", "humidity", "power", "battery"].includes(n) ? [...p, "number", "input_number"] : [...p];
  l && m.push(l.split(".")[0]);
  const b = s ? { filter: [{ domain: [...new Set(m)] }] } : i?.states ? { include_entities: [.../* @__PURE__ */ new Set([...u, ...l ? [l] : []])] } : { filter: [c] }, f = M(i?.states, d), y = d && i?.states && r(f);
  return h`<div class="noctis-source">
    ${vt(i, t, a, { entity: b }, l, (x) => o(vi(x)))}
    ${!l && d ? h`<small data-auto-source=${t}>Détecté automatiquement ·
      ${f?.attributes.friendly_name ?? d}</small>` : g}
    ${y ? h`<small>Source indisponible · ${d}</small>` : g}
    ${!l && e.automatic_sources !== !1 && u.length > 1 ? h`<small>Plusieurs sources possibles. Choisissez une entité.</small>` : g}
  </div>`;
}
function Cs(i, e, t, n) {
  return h`<label class="source-option"><input type="checkbox" .checked=${i.automatic_sources !== !1}
      @change=${(a) => t(a.currentTarget.checked)}> Détecter automatiquement les sources</label>
    <label class="source-option"><input type="checkbox" .checked=${e}
      @change=${(a) => n(a.currentTarget.checked)}> Afficher les sources atypiques</label>`;
}
const $a = /* @__PURE__ */ new WeakMap();
function wr(i) {
  return i !== void 0 && typeof i.subscribeMessage == "function";
}
function xr(i, e, t, n) {
  let a = $a.get(i);
  a || (a = /* @__PURE__ */ new Map(), $a.set(i, a));
  const s = `${t}:${e}`;
  let o = a.get(s);
  if (!o) {
    let r = function($) {
      u && (y.forecast = $, c.forEach((z) => z($)));
    };
    const c = /* @__PURE__ */ new Set();
    let l, u = !0, d = !1;
    async function p($) {
      try {
        await $?.();
      } catch {
      }
    }
    const m = () => r(void 0), b = () => {
      d && x();
    }, y = { listeners: c, close: () => {
      u = !1, c.clear(), i.removeEventListener?.("ready", b), i.removeEventListener?.("disconnected", m), p(l);
    } };
    async function x() {
      d = !1;
      try {
        const $ = await i.subscribeMessage((z) => {
          I(z) && z.type === t && r(Array.isArray(z.forecast) ? z.forecast : void 0);
        }, { type: "weather/subscribe_forecast", entity_id: e, forecast_type: t });
        u ? l = $ : await p($);
      } catch {
        d = !0, r(void 0);
      }
    }
    i.addEventListener?.("ready", b), i.addEventListener?.("disconnected", m), a.set(s, y), o = y, x();
  }
  return o.listeners.add(n), n(o.forecast), () => {
    o.listeners.delete(n), !o.listeners.size && a.get(s) === o && (a.delete(s), o.close());
  };
}
const _r = "M6 17a4 4 0 0 1-.7-8A5.2 5.2 0 0 1 15 8a4.5 4.5 0 1 1 2.5 9Z", wa = "M7 17a3 3 0 0 1 0-6 4.5 4.5 0 0 1 8-1 3.6 3.6 0 1 1 1.5 7Z", kt = "M5 14a4 4 0 0 1 .5-8A5 5 0 0 1 15 5a4.5 4.5 0 0 1 3 9", kr = "M20 15.5A8.6 8.6 0 0 1 8.5 4 8.8 8.8 0 1 0 20 15.5Z", zr = "M12 13l-4 5h4l-1 4 5-6h-4Z", Ar = "M2 8c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 16c3-4 5 4 8 0s5 4 8 0 4 0 4 0", xa = {
  sunny: "M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5",
  partlycloudy: wa + "M4 10a3.5 3.5 0 0 1 5.5-4M7 1.5v2M2 4l1.5 1.5M1 8h1.5M11 4l1.5-1.5",
  cloudy: _r,
  rainy: kt + "M7 16l-2 4M12 16l-2 4M17 16l-2 4",
  lightning: kt + zr,
  snowy: kt + "M7 17v4m-2-2h4m8-3v4m-2-2h4m-7 2v3m-1.5-1.5h3",
  fog: kt + "M3 16h18M4 19h16M8 22h8",
  "clear-night": kr,
  "cloudy-night": wa + "M8 4C8 6 9 7 11 8M8 4C5 4 3 7 4 10",
  wind: "M2 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h18a2 2 0 1 1-2 2M2 16h9a2 2 0 1 1-2 2",
  "rain-wind": kt + "M7 16l-2 3M12 16l-2 3M17 16l-2 3M21 19l-2 2",
  flood: "m5 10 7-6 7 6m-2-1v6m-10 0V9m3 6v-4h4v4M3 17q2-2 4 0t4 0 4 0 4 0 3 0m-19 3q2-2 4 0t4 0 4 0 4 0 3 0",
  cold: "M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3m-6 16 3-3 3 3m-11-8 4-1-1-4m13 5-4 1 1 4m-13-5 4 1-1 4m13-5-4-1 1-4",
  waves: Ar,
  "vigilance-clear": "M12 2c3 2 6 3 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5c2 0 5-1 8-3Zm-4 10 3 3 5-6",
  vigilance: "M10.7 4.1a1.5 1.5 0 0 1 2.6 0l8 14a1.5 1.5 0 0 1-1.3 2.2H4a1.5 1.5 0 0 1-1.3-2.2ZM12 9v4m0 3h.01"
};
function zt(i, e) {
  const t = i ? xa[i] ?? xa[i.replace(/-night$/, "")] : void 0;
  return t ? e ? rt`<svg viewBox="0 0 24 24" role="img" aria-label=${e}><path d=${t} /></svg>` : rt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${t} /></svg>` : rt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12h8" /></svg>`;
}
const rn = {
  green: "Vigilance verte",
  yellow: "Vigilance jaune",
  orange: "Vigilance orange",
  red: "Vigilance rouge"
}, _a = { green: 1, yellow: 2, orange: 3, red: 4 };
function yi(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();
}
function Wn(i) {
  if (typeof i != "string" && typeof i != "number") return;
  switch (yi(String(i)).replace(/^(?:niveau(?: de)? )?(?:vigilance |alerte )?/, "")) {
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
const Ts = [
  { icon: "wind", label: "Vent violent", names: ["vent violent", "vent"] },
  { icon: "rain-wind", label: "Pluie-inondation", names: ["pluie inondation", "pluie"] },
  { icon: "lightning", label: "Orages", names: ["orages", "orage"] },
  { icon: "flood", label: "Inondation", names: ["inondation", "inondations", "crues"] },
  { icon: "snowy", label: "Neige-verglas", names: ["neige verglas", "neige"] },
  { icon: "cold", label: "Grand-froid", names: ["grand froid"] },
  { icon: "waves", label: "Vagues-submersion", names: ["vagues submersion", "vague submersion", "vagues-submersion marine"] }
];
function Sr(i) {
  const e = new Map(Object.entries(i ?? {}).map(([t, n]) => [yi(t), n]));
  return Ts.map(({ names: t }) => t.map((n) => Wn(e.get(yi(n)))).find((n) => n !== void 0));
}
const Pi = {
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
function Es(i) {
  return typeof i == "string" && Object.hasOwn(Pi, i);
}
const Mr = ["sunny", "partlycloudy", "cloudy", "rainy", "lightning", "snowy", "fog"];
function Cr(i) {
  return i === "clear-night" ? "sunny" : i.replace(/-night$/, "");
}
function Tr(i, e, t) {
  return t !== void 0 && t >= -90 && t <= 90 ? 0.44 + Math.max(0, Math.min(1, (t + 16) / 30)) * 0.56 : e === "below_horizon" || i?.endsWith("-night") ? 0.48 : e === "above_horizon" ? 1 : 0.88;
}
const ka = {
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
}, Er = {
  sunny: "clear-night",
  partlycloudy: "cloudy-night",
  cloudy: "cloudy-night",
  rainy: "rainy-night",
  lightning: "lightning-night",
  snowy: "snowy-night",
  fog: "fog-night"
};
function za(i, e = !1) {
  if (typeof i != "string" || !Object.hasOwn(ka, i)) return;
  const { scene: t, name: n } = ka[i];
  return {
    scene: e && Er[t] || t,
    family: Cr(t),
    name: e && i === "sunny" ? Pi["clear-night"] : n
  };
}
function cn(i) {
  if (typeof i != "string") return;
  const e = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.exec(i);
  if (!e) return;
  const t = Date.parse(i), [, n, a, s] = e, o = Date.parse(`${n}-${a}-${s}T00:00:00Z`);
  if (!(!Number.isFinite(t) || !Number.isFinite(o) || new Date(o).getUTCDate() !== Number(s)))
    return t;
}
function Ne(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
const Aa = {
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
function Or(i, e) {
  const t = Ne(i);
  if (t === void 0 || typeof e != "string") return;
  const n = e.trim(), a = Object.hasOwn(Aa, n) ? t * Aa[n] : void 0;
  return Number.isFinite(a) ? a : void 0;
}
function Sa(i) {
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
function qr(i, e, t, n) {
  const a = n.format(t), s = /* @__PURE__ */ new Set();
  return (i ?? []).flatMap((r) => {
    if (!I(r)) return [];
    const c = cn(r.datetime);
    return c === void 0 ? [] : [{ timestamp: c, item: r }];
  }).sort((r, c) => r.timestamp - c.timestamp).filter(({ timestamp: r }) => {
    const c = e === "daily" ? n.format(r) : r;
    return (e === "daily" ? String(c) < a : r < t) || s.has(c) ? !1 : (s.add(c), !0);
  }).slice(0, e === "daily" ? 7 : 5);
}
const Ma = 6e4, At = 60, Ca = [0, 5, 10, 15, 20, 25, 35, 45, 55], Bi = { 0: "Temps sec", 1: "Pluie faible", 2: "Pluie modérée", 3: "Pluie forte" };
function Nr(i) {
  if (typeof i == "string")
    switch (yi(i)) {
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
function Os(i, e, t) {
  const n = (_) => ({ status: _, intervals: [{ start: 0, end: At }] });
  if (i === void 0 || i === "unavailable") return n("unavailable");
  const a = cn(i), s = a === void 0 ? -1 : (a - t) / Ma, o = s >= 0 && s < At ? { minutes: Math.ceil(s) } : void 0, r = () => o ? { ...n("partial"), next: o } : n("unavailable");
  if (!I(e)) return r();
  const c = cn(e.forecast_time_ref);
  if (c === void 0) return r();
  const l = (t - c) / Ma;
  if (l < -10) return r();
  if (l >= At) return n("expired");
  const u = e["1_hour_forecast"];
  if (!I(u)) return r();
  const d = /* @__PURE__ */ new Map();
  for (const [_, w] of Object.entries(u)) {
    const A = /^(\d{1,2})\s+min$/.exec(_.trim());
    A && Number(A[1]) < At && d.set(Number(A[1]), Nr(w));
  }
  const p = [...d.keys()].sort((_, w) => _ - w), m = p.every((_) => Ca.includes(_)) ? Ca : [.../* @__PURE__ */ new Set([0, ...p])], b = m.flatMap((_, w) => {
    const A = m[w + 1] ?? At, v = d.get(_);
    return v === void 0 || A - _ <= 10 ? [{ start: _, end: A, level: v }] : [{ start: _, end: _ + 10, level: v }, { start: _ + 10, end: A }];
  }), f = b.filter((_) => _.end > l), y = f.some((_) => _.level !== void 0), x = f.some((_) => _.level === void 0), $ = f.find((_) => _.level !== void 0 && _.level > 0), z = $?.level ? { level: $.level, minutes: Math.max(0, Math.ceil($.start - l)) } : x ? o : void 0;
  return {
    status: x ? y || z ? "partial" : "unavailable" : z ? "rain" : "dry",
    intervals: b,
    reference: c,
    elapsed: l,
    next: z
  };
}
const Ir = {
  temperature: ["#365a70", "#40624c", "#8b493b"],
  humidity: ["#79552f", "#39695f", "#704986"],
  humidityAccent: "#684977"
}, Dr = {
  temperature: ["#a6c1d5", "#a9c5a7", "#e2a594"],
  humidity: ["#d4b68a", "#91c7bc", "#c5a5db"],
  humidityAccent: "#c9acd7"
};
function Vn(i) {
  return i ? Ir : Dr;
}
function qs(i) {
  const { temperature: [e, t, n], humidityAccent: a } = Vn(i);
  return J`
    --noctis-temperature-cold: ${ce(e)};
    --noctis-temperature: ${ce(t)};
    --noctis-temperature-warm: ${ce(n)};
    --noctis-humidity: ${ce(a)};
  `;
}
const Ns = qs(!1), Is = qs(!0), Ds = J`
  :host {
    --noctis-surface: var(--ha-card-background, var(--card-background-color, #161b23));
    --noctis-border: var(--ha-card-border-color, var(--divider-color, #394554));
    --noctis-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
  }
`, ji = J`
  ${Ds}
  :host {
    --noctis-text: var(--primary-text-color, #f1f5f9);
    --noctis-muted: var(--secondary-text-color, #b9c5d3);
    --noctis-input-surface: var(--secondary-background-color, #222b38);
    --noctis-focus: var(--primary-color, #9ecbff);
    color: var(--noctis-text);
  }
`, Pr = J`
  ${Ds}
  :host {
    display: block;
    box-sizing: border-box;
    inline-size: 100%;
    block-size: 100%;
    min-block-size: 0;
    min-inline-size: 0;
  }
  ha-card {
    --ink: #f1efeb;
    --muted: #c9c7c3;
    --rule: #5a5a58;
    container-type: inline-size;
    position: relative;
    isolation: isolate;
    box-sizing: border-box;
    inline-size: 100%;
    block-size: 100%;
    min-block-size: 0;
    min-inline-size: 0;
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
  ha-card[data-background="solid"] { border-radius: var(--noctis-radius); }
  [data-background="solid"] .weather-backdrop {
    /* The slotted layer inherits the radius of HA's slot, not the shell. */
    background: var(--noctis-surface);
    border-radius: var(--noctis-radius);
    border: var(--ha-card-border-width, 1px) solid var(--noctis-border);
    box-shadow: none;
  }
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
`, Xe = 6e4, jr = [10, 20, 30, 40, 50], Lr = { daily: 1, hourly: 2 }, ti = (i) => `${100 * i / 60}%`, Rr = [...Ct.today, ...Ct.rain];
function Ta(i) {
  const e = `noctis-weather-${i}.webp`;
  return new URL(e, import.meta.url).href;
}
function Ea(i, e) {
  const t = i?.attributes[e];
  return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
class Gn extends de {
  static styles = Pr;
  static getConfigElement() {
    return document.createElement(sn);
  }
  config = {};
  homeAssistant;
  formats = Sa();
  localeKey = "";
  forecast;
  subscription;
  timer;
  setConfig(e) {
    this.config = I(e) ? e : {}, this.syncForecast(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e;
    const t = [e?.locale?.language, e?.locale?.time_format, e?.locale?.time_zone, e?.config?.time_zone].join("|");
    t !== this.localeKey && (this.formats = Sa(e), this.localeKey = t), this.syncForecast(), this.requestUpdate();
  }
  getGridOptions() {
    const { rows: e, columns: t } = xe[this.kind];
    return { columns: t, rows: e, min_columns: 6, min_rows: e };
  }
  getCardSize() {
    return xe[this.kind].rows;
  }
  connectedCallback() {
    super.connectedCallback(), this.syncForecast(), this.refresh(), this.ownerDocument.addEventListener("visibilitychange", this.refresh);
  }
  disconnectedCallback() {
    this.clearForecast(), this.ownerDocument.removeEventListener("visibilitychange", this.refresh), window.clearTimeout(this.timer), super.disconnectedCallback();
  }
  refresh = () => {
    window.clearTimeout(this.timer), this.requestUpdate();
    const e = this.kind === "rain" ? this.source("rain_entity")?.attributes.forecast_time_ref : void 0, t = typeof e == "string" ? Date.parse(e) : 0, n = Number.isFinite(t) ? t % Xe : 0;
    this.timer = window.setTimeout(this.refresh, Xe - (Date.now() - n) % Xe);
  };
  get testMode() {
    return this.kind === "today" && this.config.weather_test === !0;
  }
  source(e) {
    const t = Rr.find((n) => n.field === e)?.role;
    return t ? M(this.homeAssistant?.states, Bn(this.homeAssistant, this.config, e, t)) : void 0;
  }
  clearForecast() {
    this.subscription?.release(), this.subscription = void 0, this.forecast = void 0;
  }
  syncForecast() {
    if (!this.isConnected || this.kind === "rain") return;
    const e = this.kind === "today" ? "hourly" : "daily", t = this.source("weather_entity"), n = this.homeAssistant?.connection, a = Ne(t?.attributes.supported_features) ?? 0;
    if (this.testMode || !t || !(a & Lr[e]) || !wr(n)) {
      this.clearForecast();
      return;
    }
    if (this.subscription?.connection === n && this.subscription.entity === t.entity_id || (this.clearForecast(), this.homeAssistant?.connected === !1)) return;
    const s = xr(n, t.entity_id, e, (o) => {
      this.forecast = o, this.requestUpdate();
    });
    this.subscription = { entity: t.entity_id, connection: n, release: s };
  }
  action(e, t, n, a, s) {
    return n ? h`<button type="button" class=${t} aria-label=${Ye(a)}
      title=${Ye(a)} data-level=${Ye(s)} @click=${() => Pe(this, n.entity_id)}>${e}</button>` : h`<span class=${t} title=${Ye(a)} data-level=${Ye(s)}>${e}</span>`;
  }
  heading(e, t, n) {
    return h`<h2>${this.action(
      h`${t ? zt(t) : g}
      <span>${e}</span>`,
      "heading",
      n
    )}</h2>`;
  }
  reading(e, t, n, a, s) {
    const o = t === void 0 ? "—" : this.formats.number.format(t), r = t === void 0 ? "Indisponible" : `${o} ${n ?? ""}`.trim(), c = h`<strong class="reading-value"><span>${o}</span>
      ${t !== void 0 && n ? h`<span class="reading-unit">${n}</span>` : g}</strong>`, l = h`<small>${e}</small>`;
    return this.action(
      a === "provider-reading" ? h`${l}${c}` : h`${c}${l}`,
      a,
      s,
      `${e} · ${r}`
    );
  }
  compactTemperature(e, t) {
    const n = Ne(e);
    if (n === void 0) return "—";
    const a = !t || t.startsWith("°") ? "°" : t;
    return `${this.formats.number.format(n)}${a}`;
  }
  forecastStrip(e, t, n, a) {
    const s = e === "daily", o = s ? this.formats.weekday : this.formats.hour, r = s ? "Prévisions journalières" : "Prévisions horaires", c = !s || this.config.show_condition !== !1, l = !s || this.config.show_high !== !1, u = s && this.config.show_low !== !1, d = V(t) && this.homeAssistant?.connected !== !1 ? this.forecast : void 0, p = [
      { condition: "rainy", temperature: 12.7 },
      { condition: "rainy", temperature: 12.8 },
      { condition: "cloudy", temperature: 12.5 },
      { condition: "rainy", temperature: 12.1 },
      { condition: "partlycloudy", temperature: 11.6 }
    ].map((b, f) => ({ ...b, datetime: new Date((Math.floor(a / (60 * Xe)) + f + 1) * 60 * Xe).toISOString() })), m = qr(this.testMode ? p : d, e, a, this.formats.dateKey).slice(0, s ? ms(this.config.forecast_days) : 5);
    return m.length ? h`<ol class=${s ? "days" : "hours"} aria-label=${r} style=${B({
      "--forecast-count": String(s ? m.length : 5)
    })}>
      ${m.map(({ timestamp: b, item: f }) => {
      const y = za(f.condition, f.is_daytime === !1), x = o.format(b), $ = this.compactTemperature(f.temperature, n), z = this.compactTemperature(f.templow, n), _ = s ? this.formats.date.format(b) : x, w = Ne(f.temperature), A = Ne(f.templow), v = [
        _,
        c ? y?.name : void 0,
        l && w !== void 0 ? `${s ? "Maximum " : ""}${this.formats.number.format(w)} ${n ?? ""}`.trim() : void 0,
        u && A !== void 0 ? `Minimum ${this.formats.number.format(A)} ${n ?? ""}`.trim() : void 0
      ].filter(Boolean).join(" · ");
      return h`<li>${this.action(
        h`<time datetime=${String(f.datetime)}>${x}</time>
          ${c ? zt(y?.scene, y?.name) : g}
          ${l ? h`<strong class="forecast-high">${$}</strong>` : g}
          ${u ? h`<small class="forecast-low">${z}</small>` : g}`,
        "forecast-cell",
        this.testMode ? void 0 : t,
        v
      )}</li>`;
    })}
    </ol>` : h`<p class="status">${r} indisponibles</p>`;
  }
  vigilance(e) {
    const t = this.homeAssistant?.connected === !1 ? void 0 : V(e), n = Wn(t), a = Sr(t ? e?.attributes : void 0), s = n ? rn[n] : "Vigilance indisponible", o = (r) => r ? rn[r].split(" ")[1] : "niveau indisponible";
    return h`<div class="vigilance">
      ${this.action(
      h`${zt(n === "green" ? "vigilance-clear" : "vigilance")}<span>${s}</span>`,
      "vigilance-status",
      e,
      void 0,
      n
    )}
      <ul class="phenomena" aria-label="Phénomènes de vigilance">
        ${Ts.map(({ icon: r, label: c }, l) => {
      const u = a[l];
      return h`<li>${this.action(
        h`${zt(r, e ? void 0 : c)}`,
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
    const o = this.testMode ? void 0 : this.source("outdoor_temperature_entity"), r = V(e) ? e?.attributes : void 0, c = this.testMode ? 1027.4 : Or(r?.pressure, r?.pressure_unit), l = this.testMode && t ? Pi[t] : n ?? "Conditions indisponibles";
    return h`
      <header class="today-current">
        <div class="today-group" ?data-missing-condition=${t === void 0}>
          ${this.action(h`${zt(t)}<strong>${l}</strong>`, "condition", e)}
        </div>
        <div class="today-group today-temperatures">
          ${this.reading(
      "Capteur extérieur",
      this.testMode ? 12.4 : Ne(V(o)),
      this.testMode ? "°C" : Ea(o, "unit_of_measurement"),
      "outdoor-reading",
      o
    )}
          ${this.reading(
      "Météo-France",
      this.testMode ? 12.2 : Ne(r?.temperature),
      this.testMode || a === "°C" ? "°" : a,
      "provider-reading",
      e
    )}
        </div>
        <div class="today-group">
          ${this.reading("Pression", c, "hPa", "pressure", e)}
        </div>
      </header>
      ${this.testMode ? h`<span class="test">Mode test</span>` : g}
      ${this.forecastStrip("hourly", e, a ?? (this.testMode ? "°C" : void 0), s)}
      ${this.vigilance(this.source("vigilance_entity"))}
    `;
  }
  renderRain(e, t) {
    const n = this.source("rain_entity"), a = Os(n?.state, n?.attributes, t), s = a.next, o = {
      dry: "Temps sec",
      rain: "",
      expired: "Prévision périmée",
      partial: "Prévision incomplète",
      unavailable: "Prévision indisponible"
    }[a.status], r = s && `${s.level ? Bi[s.level] : "Pluie prévue"}${s.minutes ? ` dans ${s.minutes} min` : " maintenant"}`, c = a.intervals.map(({ start: p, end: m, level: b }) => `${p}–${m} min : ${b === void 0 ? "données manquantes" : Bi[b]}`).join(", "), l = a.elapsed !== void 0 && a.elapsed >= 0 ? ti(a.elapsed) : void 0, u = a.reference, d = (p, m, b) => {
      if (b === void 0) return h`<span class=${m} aria-label=${`${p} indisponible`}>—</span>`;
      const f = this.formats.hour.format(b);
      return h`<time class=${m} datetime=${new Date(b).toISOString()} aria-label=${`${p} ${f}`}>${f}</time>`;
    };
    return h`
      <header>${this.heading(e, "rainy", n)}</header>
      <div class="rain-window">
        ${d("Début de la prévision", "rain-start", u)}
        <p class="rain-note" aria-live="polite">${r || o}
          ${r && o ? h`<small> · ${o}</small>` : g}
        </p>
        ${d("Fin de la prévision", "rain-end", u === void 0 ? void 0 : u + 60 * Xe)}
      </div>
      <div class="rain-track" role="img" aria-label=${c}>
        ${a.intervals.map(({ start: p, end: m, level: b }) => h`<span class="rain-segment"
          data-start=${p} data-end=${m} data-level=${b ?? "missing"}
          title=${`${p}–${m} min · ${b === void 0 ? "Données manquantes" : Bi[b]}`}
          style=${B({ "--start": ti(p), "--end": ti(m) })}></span>`)}
        ${l ? h`<span class="rain-now" title="Maintenant" style=${B({ "--now": l })}></span>` : g}
      </div>
      ${this.config.show_rain_ticks === !1 ? g : h`
        <div class="rain-ticks" aria-hidden="true">${jr.map((p) => h`<time datetime=${`PT${p}M`}
          style=${B({ "--start": ti(p) })}>${p}</time>`)}</div>`}
    `;
  }
  render() {
    const { title: e } = xe[this.kind], t = Date.now(), n = this.testMode || this.kind === "rain" ? void 0 : this.source("weather_entity"), a = this.testMode || this.kind === "rain" ? void 0 : this.source("sun_entity"), s = V(a), o = s ? Ne(a?.attributes.elevation) : void 0, r = za(V(n), s === "below_horizon"), c = this.testMode ? Es(this.config.test_scene) ? this.config.test_scene : "rainy" : r?.scene, l = Ea(n, "temperature_unit") ?? this.homeAssistant?.config?.unit_system?.temperature, u = this.kind === "today" ? this.renderToday(n, c, r?.name, l, t) : this.kind === "rain" ? this.renderRain(e, t) : h`
      ${this.heading(e, void 0, n)}
      ${this.forecastStrip("daily", n, l, t)}
    `, d = ps(this.kind, this.config), p = d.weather_background, m = p === "none" ? 0 : Ze(d.background_opacity) ?? 100, b = Di(d.background_blur), f = ct(this.config.text_size), y = p === "illustrated";
    return h`<ha-card class=${this.kind} data-scene=${Ye(c)} data-background=${p}
      data-light-text=${y && m >= 64 || this.homeAssistant?.themes?.darkMode !== !1}
      ?data-custom-text=${f !== void 0}
      style=${B({
      "--weather-opacity": String(m / 100),
      "--noctis-text-size": f === void 0 ? void 0 : `${f}px`,
      "--weather-blur": b ? `${b}px` : void 0,
      "--weather-light": String(this.kind === "rain" ? 1 : Tr(c, s, o))
    })}>
      ${b ? h`<div class="weather-filter" aria-hidden="true"></div>` : g}
      ${p === "none" ? g : h`<div class="weather-backdrop" aria-hidden="true">
        ${y ? h`<div class="weather-art">${this.kind === "rain" ? h`<img alt="" src=${Ta("rain-leaves")} data-active>` : Mr.map((x) => h`<img alt="" decoding="async" src=${Ta(x)} ?data-active=${x === r?.family}>`)}</div>
          <div class="weather-veil"></div>` : g}
      </div>`}
      <div class="content" role="group" aria-label=${e}>${u}</div>
    </ha-card>`;
  }
}
class Fr extends Gn {
  kind = "today";
  static getStubConfig() {
    return { type: `custom:${xe.today.tag}` };
  }
}
class Hr extends Gn {
  kind = "rain";
  static getStubConfig() {
    return { type: `custom:${xe.rain.tag}` };
  }
}
class Ur extends Gn {
  kind = "week";
  static getStubConfig() {
    return { type: `custom:${xe.week.tag}` };
  }
}
const pt = Ni(class extends Ii {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Un(i), this.key = e), t;
  }
}), Wi = {
  sources: ["Appareils et capteurs", "Détection, choix manuels et sources alternatives"],
  display: ["À afficher", "Informations, libellés et ordre d’affichage"],
  appearance: ["Apparence", "Fond, flou et taille du texte"],
  actions: ["Actions", "Commandes et gestes"],
  advanced: ["Avancé", "Réglages fins et options de test"],
  openings: ["Ouvertures", "Capteurs, ordre et pictogrammes"],
  equipment: ["Éclairage et chauffage", "Appareils, affichage et commandes"]
};
class Kt {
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
  render({ essentials: e, ...t }, n = Object.keys(Wi)) {
    this.page !== "home" && !t[this.page] && (this.page = "home");
    const a = this.page, s = a === "home" ? void 0 : t[a];
    return h`<div class="noctis-editor">
      ${a !== "home" && s ? pt(a, h`
        <section class="noctis-editor-page" data-editor-page=${a} aria-labelledby="noctis-page-title">
          <button type="button" class="noctis-editor-back" @click=${() => this.go("home")}>← Accueil</button>
          <h3 id="noctis-page-title">${"fields" in s && s.title ? s.title : Wi[a][0]}</h3>
          <div class="noctis-editor-fields">${"fields" in s ? s.fields : s}</div>
        </section>`) : h`
        <section class="noctis-editor-page" data-editor-page="home" aria-labelledby="noctis-page-title">
          <h3 id="noctis-page-title">Configuration essentielle</h3>
          <div class="noctis-editor-fields">${e}</div>
          <h3 id="noctis-editor-detail-title">Réglages détaillés</h3>
          <nav aria-labelledby="noctis-editor-detail-title">
            ${n.map((o) => {
      const r = t[o];
      if (!r) return g;
      const [c, l] = Wi[o];
      return h`<button type="button" data-editor-target=${o} aria-labelledby=${`noctis-link-${o}`}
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
const Jt = J`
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
`, Br = { illustrated: "Illustré", solid: "Uni", none: "Sans fond" }, Wr = { show_condition: "Pictogrammes", show_high: "Températures maximales", show_low: "Températures minimales" };
function Vr(i) {
  return Os(i?.state, i?.attributes, Date.now()).status === "unavailable";
}
class Gr extends de {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = Jt;
  navigation = new Kt(this);
  atypical = !1;
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    n.type === `custom:${xe.today.tag}` && ["weather_background", "background_opacity", "background_blur"].includes(e) && n.today_appearance !== !0 && (n.today_appearance = !0, n.weather_background = "none", delete n.background_opacity, delete n.background_blur), t === void 0 ? delete n[e] : n[e] = t, this.config = n, ht(this, n);
  }
  checkbox(e, t, n) {
    return h`<label class="check"><input type="checkbox" data-field=${e} .checked=${n}
      @change=${(a) => this.updateConfig(e, a.currentTarget.checked)}>${t}</label>`;
  }
  render() {
    const e = this.config, t = e && Object.keys(xe).find((p) => e.type === `custom:${xe[p].tag}`);
    if (!e || !t) return g;
    const n = ms(e.forecast_days), a = Es(e.test_scene) ? e.test_scene : "rainy", s = ps(t, e), o = t === "today" ? { none: "Sans fond", solid: "Uni" } : Br, r = s.weather_background === "none" ? null : 100, [c, l] = t === "today" ? [Ct.today.slice(0, 2), Ct.today.slice(2)] : [Ct[t], []], u = t === "rain" ? Vr : void 0, d = ({ field: p, label: m, role: b }) => Mt(this.hass, e, p, b, m, this.atypical, (f) => this.updateConfig(p, f), u);
    return this.navigation.render({
      essentials: h`${c.map(d)}
        ${t === "week" ? h`
        <label>Nombre de jours <select data-field="forecast_days" @change=${(p) => this.updateConfig("forecast_days", Number(p.currentTarget.value))}>
          ${[1, 2, 3, 4, 5, 6, 7].map((p) => h`<option value=${p} ?selected=${p === n}>${p}</option>`)}
        </select></label>
        ${Object.entries(Wr).map(([p, m]) => this.checkbox(p, m, e[p] !== !1))}
        ` : t === "rain" ? this.checkbox("show_rain_ticks", "Afficher les repères en minutes", e.show_rain_ticks !== !1) : e.weather_test === !0 ? h`<small role="status">Simulation active. Ouvrez Simulation météo pour revenir aux données réelles.</small>` : g}`,
      sources: {
        title: t === "today" ? "Soleil et vigilance" : "Détection et filtres",
        summary: t === "today" ? "Capteurs, détection et filtres" : "Sources automatiques ou atypiques",
        fields: h`
        ${l.map(d)}
        ${Cs(
          e,
          this.atypical,
          (p) => this.updateConfig("automatic_sources", p),
          (p) => {
            this.atypical = p, this.requestUpdate();
          }
        )}
        ${Ms(this.hass, e, c, u)}
      `
      },
      appearance: { summary: "Fond, opacité, flou et taille du texte", fields: h`
        <label>Fond <select data-field="weather_background" @change=${(p) => this.updateConfig("weather_background", p.currentTarget.value)}>
          ${Object.entries(o).map(([p, m]) => h`<option value=${p}
            ?selected=${p === s.weather_background}>${m}</option>`)}
        </select></label>
        ${Zt(s, (p, m) => this.updateConfig(p, m), r)}
      ` },
      advanced: t === "today" ? { title: "Simulation météo", summary: "Essayer une condition fictive", fields: h`
        ${this.checkbox("weather_test", "Simuler les conditions météo", e.weather_test === !0)}
        ${e.weather_test === !0 ? h`
          <label>Condition météo de test <select data-field="test_scene" @change=${(p) => this.updateConfig("test_scene", p.currentTarget.value)}>
            ${Object.entries(Pi).map(([p, m]) => h`<option value=${p} ?selected=${p === a}>${m}</option>`)}
          </select></label>
          <small>La simulation reste active après enregistrement. La vigilance reste celle du capteur Home Assistant.</small>
        ` : g}
      ` } : void 0
    });
  }
}
const mt = "noctis-header-card", ln = "noctis-header-card-editor";
function dn(i) {
  return i === "yellow" ? "yellow" : "orange";
}
function Zr(i, e) {
  const t = Rt(e, i, "weather_alert_entity", "vigilance"), n = V(M(e?.states, t)), a = Wn(n), s = dn(i.weather_alert_threshold);
  if (!(!t || !a || _a[a] < _a[s]))
    return { entity: t, level: a, message: rn[a], icon: "mdi:alert-outline" };
}
const Oa = [
  { key: "temperature_entity", label: "Température intérieure", role: "temperature" },
  { key: "humidity_entity", label: "Humidité intérieure", role: "humidity" },
  { key: "power_entity", label: "Puissance électrique", role: "power" },
  { key: "alarm_entity", label: "Alarme", role: "alarm" }
];
function Rt(i, e, t, n) {
  return Bn(i, { ...e, automatic_sources: e.automatic_sources === !0 }, t, n);
}
const Kr = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function $i(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function un(i) {
  return typeof i == "string" && /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(i) ? i : void 0;
}
function Jr(i, e) {
  const t = `${e ?? ""} ${i}`;
  return /courrier|mailbox|(?:^|_)mail(?:_|\s)|lettre/i.test(t) ? "mdi:mailbox-outline" : /lave.linge|s.che.linge|buanderie|washer|dryer|lessive/i.test(t) ? "mdi:washing-machine" : /portail|gate/i.test(t) ? "mdi:gate" : /imprimante|printer/i.test(t) ? "mdi:printer-outline" : "mdi:bell-outline";
}
function Zn(i) {
  const e = I(i) ? i : {}, t = e.entity_id ?? e.entity, n = Array.isArray(t) && t.length === 1 ? t[0] : t, a = typeof n == "string" && n.trim() || void 0;
  if (e.condition === "numeric_state") {
    const r = Object.hasOwn(e, "above") ? "above" : "below", c = e[r];
    return { entity: a, operator: r, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const s = Object.hasOwn(e, "state_not") ? "state_not" : "state", o = e[s];
  return { entity: a, operator: s, value: typeof o == "string" ? o : "" };
}
function Yr(i, e) {
  const t = i.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(i, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((d) => Object.hasOwn(i, d)).length !== 1) return !1;
  const { entity: a, operator: s, value: o } = Zn(i);
  if (!o.trim()) return !1;
  const r = M(e?.states, a);
  if (s === "state") return r?.state === o;
  const c = V(r);
  if (c === void 0) return !1;
  if (s === "state_not") return c !== o;
  const l = $i(c), u = $i(o);
  return l === void 0 || u === void 0 ? !1 : s === "above" ? l > u : l < u;
}
function Xr(i, e) {
  return Array.isArray(i) ? i.flatMap((t) => {
    if (!I(t) || typeof t.message != "string" || !I(t.condition)) return [];
    const n = t.message.trim();
    return n && Yr(t.condition, e) ? [{
      message: n,
      icon: un(t.icon) ?? Jr(n, Zn(t.condition).entity)
    }] : [];
  }) : [];
}
function Ft(i, e, t, n, a) {
  const s = ct(a), o = Ze(t), r = Di(n);
  return h`
    <ha-card ?data-text-size=${s !== void 0} ?data-background-opacity=${o !== void 0} ?data-background-blur=${r > 0} style=${B({
    "--noctis-text-size": s === void 0 ? void 0 : `${s}px`,
    "--noctis-background-opacity": o === void 0 ? void 0 : `${o}%`,
    "--noctis-background-blur": r > 0 ? `${r}px` : void 0
  })}>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Li = J`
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
`, wi = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function hi(i, e) {
  const t = i.profile ?? "custom", [, n, a] = wi[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? a] : [n, a];
}
function Ps(i, e) {
  return Vn(e)[i];
}
function js(i, e, t) {
  const n = hi(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((a) => Number((a * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((a) => Number((a + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function Qr(i, e, t, n, a) {
  const s = Number(t), o = js(i, e, n);
  if (!(!t.trim() || !Number.isFinite(s) || !o))
    return Ps(e, a)[s < o[0] - 1e-9 ? 0 : s > o[1] + 1e-9 ? 2 : 1];
}
function ec(i, e, t, n) {
  const a = js(i, e, t.unit);
  if (!a) return;
  const [s, o] = a.map((u, d) => u < t.lo - 1e-9 || !d && u <= t.lo + 1e-9 ? 1 : u > t.hi + 1e-9 || d && u >= t.hi - 1e-9 ? 0 : 0.5 - (u - t.middle) / t.range * 0.68), [r, c, l] = Ps(e, n);
  return [{ offset: o, color: l }, { offset: o, color: c }, { offset: s, color: c }, { offset: s, color: r }];
}
const Ls = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Rs = { card: "Toute la carte", indicators: "Derrière les informations" }, Fs = { overlay: "Superposées", split: "Haut et bas" }, Hs = 40;
function Us(i, e, t) {
  return i === !1 && (!e || (Ze(t) ?? 100) <= Hs);
}
function tc(i) {
  const { temperature: e, humidityAccent: t } = Vn(i);
  return { temperature: e[1], humidity: t };
}
function ic(i) {
  if (i !== void 0) {
    if (!I(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(Ls, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(wi, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(Rs, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(Fs, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function Bs(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function Ws(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function nc(i, e, t, n, a) {
  const s = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (u, d, p) => `${(Number(d) * e / 1e3).toFixed(2)} ${(Number(p) * t / 100).toFixed(2)}`), [o, r] = s.slice(s.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: s, x: o, y: r };
  const c = a.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const u of s.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", u);
    const d = c.getTotalLength(), p = Math.min(120, Math.floor(d / 8));
    if (!p) {
      l.push(u);
      continue;
    }
    for (let m = 0; m < p; m++) {
      const b = c.getPointAtLength((m + 0.5) * d / p);
      l.push(Ws(b.x, b.y, 1.35));
    }
  }
  return { trace: l.join(""), x: o, y: r };
}
function ac(i, e, t, n, a, s) {
  const o = n * 36e5, r = t - o, c = [];
  let l = [], u = -1 / 0;
  for (const y of i) {
    if (!I(y) || typeof y.lu != "number" || !Number.isFinite(y.lu)) return "";
    const x = y.lu * 1e3;
    if (x <= u || x > t + 1) return "";
    u = x;
    const $ = typeof y.s == "string" && y.s.trim() ? Number(y.s) : NaN;
    if (!Number.isFinite($) || !I(y.a) || y.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || c.push(l), x <= r && (l.length = 0), l.push([Math.max(r, x), $]);
  }
  l.length && l.at(-1)[1] === a && u < t && l.push([t, a]);
  const d = c.filter((y) => y.length > 1).slice(-48);
  if (!d.length) return "";
  let p = 1 / 0, m = -1 / 0;
  for (const y of d) for (const [, x] of y)
    p = Math.min(p, x), m = Math.max(m, x);
  const b = Math.max(m - p, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  s?.({ middle: (p + m) / 2, range: b, unit: e, lo: p, hi: m });
  const f = Math.floor(144 / d.length);
  return d.map((y) => {
    const x = Math.min(y.length, f), $ = Array.from({ length: x }, (w, A) => {
      const [v, k] = y[Math.round(A * (y.length - 1) / (x - 1))], S = Math.round((v - r) / o * 1e4) / 10, E = Math.round(500 - (k - (p + m) / 2) / b * 680) / 10;
      return { x: S, y: E };
    }), z = (w) => {
      const A = $[w], v = $[w + 1];
      return A && v && A.x < v.x ? (v.y - A.y) / (v.x - A.x) : 0;
    }, _ = (w) => {
      const A = z(w - 1), v = z(w);
      return A * v > 0 ? Math.sign(A) * Math.min(Math.abs(A), Math.abs(v)) : 0;
    };
    return $.map(({ x: w, y: A }, v) => {
      if (!v) return `M${w} ${A}`;
      const k = $[v - 1], S = (w - k.x) / 3;
      return `C${(k.x + S).toFixed(2)} ${(k.y + S * _(v - 1)).toFixed(2)} ${(w - S).toFixed(2)} ${(A - S * _(v)).toFixed(2)} ${w} ${A}`;
    }).join("");
  }).join("");
}
const Ri = 6e4, sc = 120 * Ri, xi = 5 * Ri, Vs = 5 * Ri, hn = 1440 * Ri, qa = /* @__PURE__ */ new WeakMap();
function Na(i, e) {
  let t = qa.get(i);
  t || qa.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function pi(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return I(e) && e.readyState === 1 ? e : void 0;
}
function Ia(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), a = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(a <= i.gap)) {
    i.gap = a, i.reads.clear();
    for (const s of i.listeners) s();
  }
}
function oc(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const a = [];
  let s = [];
  const o = Math.ceil(i.length / 2048);
  let r = !1, c = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const u = i[l];
    if (!I(u) || typeof u.lu != "number" || !Number.isFinite(u.lu)) return { points: [], baseline: [] };
    const d = u.lu * 1e3;
    if (d <= c || d > t + 1) return { points: [], baseline: [] };
    if (c = d, d <= n) continue;
    I(u.a) && u.a.unit_of_measurement === e && $e(u.s) !== void 0 ? d <= t - xi ? s[0] = u : s.push(u) : (s = [], r = !0), (!l || l % o === 0 || l === i.length - 1) && (a.push(r ? { lu: u.lu } : u), r = !1);
  }
  return { points: a, baseline: s };
}
function rc(i, e) {
  const { id: t, unit: n, sensor: { reads: a, gap: s } } = i, o = a.get(n), r = o && o.transport === e && o.gap === s && o.expires > Date.now() ? o : void 0, c = r?.end ?? Date.now(), l = i.hours || 2;
  if (r && (!r.started || r.hours >= l))
    return r.hours = Math.max(l, r.hours), r;
  let u = 1 / 0;
  const d = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!p.readers || i.sensor.gap !== s || pi(i.session) !== e)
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
    }), y = I(f) ? M(f, t) : void 0, x = oc(Array.isArray(y) ? y : [], n, b, s);
    if (!r) return x;
    const $ = await r.entries;
    if (!$.points.length) {
      const A = x.points.filter((v) => I(v) && typeof v.lu == "number" && v.lu < b / 1e3);
      return A.length && A.push({ lu: b / 1e3 }), { points: A, baseline: [] };
    }
    const z = $.points[0], _ = I(z) && typeof z.lu == "number" ? z.lu : b / 1e3, w = x.points.filter((A) => I(A) && typeof A.lu == "number" && A.lu < Math.min(_, b / 1e3));
    return _ * 1e3 > b + 1 && w.push({ lu: b / 1e3 }), { points: w.concat($.points), baseline: $.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((m) => (u = Date.now() + Vs, p.started && setTimeout(() => {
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
      return r?.expires ?? u;
    },
    entries: d,
    deadline: r?.deadline ?? d.then(() => u),
    paths: /* @__PURE__ */ new Map()
  };
  return a.set(n, p), p;
}
function $e(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function cc(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function Gs(i, e, t, n = NaN) {
  const a = Number.isFinite(n) && n <= i && e === t;
  return i + (a ? hn : sc);
}
function lc(i, e, t, n, a) {
  let s, o = -1 / 0;
  for (const l of i) {
    if (!I(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const u = l.lu * 1e3;
    if (u > n || u <= o) return;
    o = u;
    const d = I(l.a) && l.a.unit_of_measurement === e ? $e(l.s) : void 0;
    (d === void 0 || u <= n - xi) && (s = n <= Gs(u, d, t, a) ? d : void 0);
  }
  if (s === void 0) return;
  const r = t - s, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < c ? "steady" : r > 0 ? "up" : "down";
}
class _i {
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
    const s = M(e?.states, t), o = s?.attributes.unit_of_measurement, r = this.source, c = e?.callWS, l = e?.connection ?? c, u = l && pi(l), d = !!c && e?.connected !== !1 && !!u;
    if (r) {
      const p = M(e?.states, r.id), m = p?.attributes.unit_of_measurement, b = (d || p) && $e(V(p)) === void 0, f = (d || typeof m == "string") && m !== r.unit;
      (b || f) && Ia(r.sensor, b ? p?.last_changed ?? p?.last_updated : p?.last_updated);
    } else l && t && s && $e(V(s)) === void 0 && Ia(Na(l, t), s.last_changed ?? s.last_updated);
    if (!t || !e || !l || !u || !d || typeof o != "string" || !o || $e(V(s)) === void 0) {
      this.reset(), this.publish(void 0, t ? d ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== o || r.session !== l || r.transport !== u || r.hours !== n || r.trend !== a) {
      this.reset();
      const p = Na(l, t), m = { id: t, unit: o, session: l, transport: u, sensor: p, hass: e, hours: n, trend: a, onBreak: () => {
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
    const t = pi(e.session);
    if (!t) return;
    const n = rc(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((s) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, s - Date.now())));
    });
    const a = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== pi(e.session))) {
      if (a.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * Vs) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = a, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const a = e.sensor.gap, s = e.hass.states?.[e.id], o = t.points.at(-1), r = Date.parse(s?.last_changed ?? s?.last_updated ?? ""), c = I(o) && typeof o.lu == "number" && r <= o.lu * 1e3 + 1 && $e(o.s) === $e(V(s));
    e.extended = c;
    const l = `${e.hours}:${c}:${a}:${e.unit}`;
    if (!n.paths.has(l)) {
      const p = a === -1 / 0 ? t.points : t.points.filter((f) => I(f) && typeof f.lu == "number" && f.lu * 1e3 > a);
      let m;
      const b = ac(
        p,
        e.unit,
        n.end,
        e.hours,
        c ? $e(V(s)) : void 0,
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
    const t = M(e.hass.states, e.id), n = $e(V(t));
    if (!e.batch) return;
    const a = t?.last_changed ?? t?.last_updated, s = t?.last_updated ?? t?.last_changed, o = Date.parse(a ?? ""), r = cc(a, o), c = Date.parse(s ?? ""), l = Date.now(), u = c < l - hn, d = o > l || c > l || o > c || a !== void 0 && !Number.isFinite(o) || s !== void 0 && !Number.isFinite(c), p = e.sensor.gap, m = e.batch.baseline;
    let b = 0, f = m.length;
    for (; b < f; ) {
      const k = Math.floor((b + f) / 2), S = m[k];
      I(S) && typeof S.lu == "number" && S.lu * 1e3 <= l - xi ? b = k + 1 : f = k;
    }
    const y = m[b - 1], x = I(y) && typeof y.lu == "number" ? y.lu * 1e3 : -1 / 0, $ = n !== void 0 && !u && !d && !(c <= p), z = !$ || x <= p ? void 0 : lc([y], e.unit, n, l, r);
    this.publish(z, z ? "" : u ? "Mesure périmée." : d ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const _ = m[b], w = I(_) && typeof _.lu == "number" ? _.lu * 1e3 + xi : 1 / 0, A = z && n !== void 0 && I(y) ? Math.floor(Gs(x, $e(y.s), n, r)) + 1 : 1 / 0, v = Math.min(w, A, Number.isFinite(c) ? c + hn + 1 : 1 / 0);
    $ && v > l && Number.isFinite(v) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(v - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const dc = /* @__PURE__ */ new Map([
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
function uc(i, e) {
  const [t, n = "0"] = String(i).split("e");
  return +`${t}e${Number(n) + e}`;
}
function Da(i) {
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
function hc(i, e) {
  if (typeof e != "string" || i?.connected === !1) return;
  const t = M(i?.states, e), n = V(t);
  if (t?.attributes.unit_of_measurement !== "%" || !n || !/^\d+(?:\.\d+)?$/.test(n.trim())) return;
  const a = Number(n);
  return a <= 100 ? a : void 0;
}
function pc(i, e, t, n, a) {
  const s = M(i?.states, typeof e == "string" ? e : void 0), o = $i(V(s));
  if (o === void 0) return;
  const r = s?.attributes.unit_of_measurement, c = typeof r == "string" && r.trim() ? r.trim() : n, l = a ? dc.get(c) : void 0, u = l ? uc(o, l) : o;
  return Number.isFinite(u) ? {
    value: (a ?? t).format(u),
    unit: l === void 0 ? c : "W"
  } : void 0;
}
const mc = {
  night: { label: "Nuit", icon: "mdi:shield-moon-outline" },
  armed: { label: "Normale", icon: "mdi:shield-check-outline" },
  disarmed: { label: "Désactivée", icon: "mdi:shield-off-outline" },
  triggered: { label: "Déclenchée", icon: "mdi:shield-alert-outline" },
  pending: { label: "Transition", icon: "mdi:shield-sync-outline" },
  unavailable: { label: "Indisponible", icon: "mdi:shield-question-outline" }
};
function gc(i, e) {
  const t = V(M(i?.states, typeof e == "string" ? e : void 0));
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
  return { status: n, ...mc[n] };
}
const pn = "alarm_control_panel", fc = 350, bc = 550, vc = 10, Ht = {
  none: { label: "Aucune action" },
  arm_night: { label: "Armer en mode nuit", state: "armed_night", feature: 4 },
  disarm: { label: "Désarmer", state: "disarmed", feature: 0 },
  arm_away: { label: "Armer en mode normal", state: "armed_away", feature: 2 },
  arm_home: { label: "Armer en mode présence", state: "armed_home", feature: 1 },
  arm_vacation: { label: "Armer en mode vacances", state: "armed_vacation", feature: 32 },
  arm_custom_bypass: { label: "Armer en mode personnalisé", state: "armed_custom_bypass", feature: 16 }
}, Ut = {
  tap: { label: "Appui simple", defaultAction: "arm_night" },
  double_tap: { label: "Double appui", defaultAction: "disarm" },
  hold: { label: "Maintien", defaultAction: "arm_away" }
};
function mn(i, e) {
  if (i === void 0 || I(i) && !Object.hasOwn(i, e))
    return Ut[e].defaultAction;
  const t = I(i) ? i[e] : void 0;
  return typeof t == "string" && Object.hasOwn(Ht, t) ? t : "none";
}
function Zs(i) {
  for (let e = i; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function Vi(i, e) {
  const t = e.alarm_entity;
  if (typeof t != "string" || !/^alarm_control_panel\.[a-z0-9_]+$/.test(t)) return;
  const n = M(i?.states, t);
  return n?.entity_id === t ? n : void 0;
}
function Pa(i, e, t) {
  if (!e || !i?.callService || i.connected === !1) return !1;
  const n = V(e), { feature: a, state: s } = Ht[t], o = e.attributes.supported_features, r = i.services?.[pn];
  return !n || n === s || M(r, `alarm_${t}`) == null ? !1 : n === "triggered" || n === "pending" ? t === "disarm" : n !== "disarmed" && !Object.values(Ht).some((c) => "state" in c && c.state === n) ? !1 : a === 0 || typeof o == "number" && Number.isInteger(o) && o >= 0 && (o & a) !== 0;
}
function yc(i, e) {
  const { code_format: t, code_arm_required: n } = i.attributes;
  return e === "disarm" ? t != null : n === !0 || t != null && n !== !1;
}
function Gi(i, e) {
  return i.id === e.id && i.state === e.state && i.changed === e.changed && i.connection === e.connection && i.config === e.config && i.services === e.services && i.features === e.features && i.codeFormat === e.codeFormat && i.codeArmRequired === e.codeArmRequired;
}
class $c {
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
    (!t || !Gi(e, t)) && this.cancel();
  }
  cancelPending() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  blocked(e) {
    return e || !this.host.isConnected || this.host.ownerDocument.hidden || Zs(this.host);
  }
  ticket(e, t = Vi(e.hass, e.config)) {
    const { hass: n, config: a, readOnly: s } = e, o = n?.services?.[pn];
    if (!(this.blocked(s) || this.sending || !t || !V(t) || !n?.callService || n.connected === !1 || !o))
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
    this.cancelPending(), !(!n || a && (a.input !== e || !Gi(a.ticket, n))) && (this.press = { ticket: n, input: e, started: performance.now(), double: a !== void 0, origin: t });
  }
  finish(e) {
    const t = this.press;
    if (this.press = void 0, !(!t || t.input !== e))
      if (performance.now() - t.started >= bc)
        this.run("hold", t.ticket);
      else if (t.double)
        this.run("double_tap", t.ticket);
      else {
        const { ticket: n } = t;
        this.pending = { ticket: n, input: e, timer: setTimeout(() => {
          this.pending = void 0, this.run("tap", n);
        }, fc) };
      }
  }
  async run(e, t) {
    const n = this.context(), a = Vi(n.hass, n.config), s = this.ticket(n, a), { hass: o, config: r } = n, c = mn(r.alarm_actions, e);
    if (!(!s || !a || !o?.callService || !Gi(s, t) || c === "none" || !Pa(o, a, c))) {
      if (yc(a, c)) {
        Pe(this.host, s.id);
        return;
      }
      this.sending = !0;
      try {
        await o.callService(pn, `alarm_${c}`, {}, { entity_id: s.id }, !0);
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
    t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > vc && this.cancel();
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
    const e = this.context(), { hass: t, config: n } = e, a = Vi(t, n), s = gc(t, a?.entity_id ?? Rt(t, n, "alarm_entity", "alarm")), o = Object.keys(Ut).flatMap((l) => {
      const u = mn(n.alarm_actions, l);
      return u !== "none" && Pa(t, a, u) ? [`${Ut[l].label} : ${Ht[u].label}`] : [];
    }), r = !this.blocked(e.readOnly) && o.length > 0, c = `Somfy · ${s.label}`;
    return h`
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
const wc = J`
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
    ${Ns}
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

  .banner[data-light-ink] { ${Is} }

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
`, ja = 6e4, xc = {
  up: { icon: "mdi:arrow-top-right", label: "Tendance en hausse" },
  down: { icon: "mdi:arrow-bottom-right", label: "Tendance en baisse" },
  steady: { icon: "mdi:arrow-right", label: "Tendance stable" }
}, _c = [
  { key: "temperature_entity", label: "Intérieur", tone: "temperature", unit: "°C" },
  { key: "humidity_entity", label: "Humidité", tone: "humidity", unit: "%" },
  { key: "power_entity", label: "Puissance électrique", tone: "power", unit: "" }
];
function kc(i, e, t) {
  const n = i.replace(/\p{Decimal_Number}/gu, "").length;
  return (i.length - n) * 0.59 + n * 0.34 + e.length * 0.4 + (e ? 0.14 : 0) + (t ? 0.8 : 0);
}
class zc extends de {
  static styles = [Li, wc];
  static properties = { editMode: { attribute: !1 }, preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(ln);
  }
  static getStubConfig() {
    return { type: `custom:${mt}`, automatic_sources: !0 };
  }
  config = {};
  homeAssistant;
  formats = Da(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new _i(() => this.requestUpdate());
  headerAlarm = new $c(this, () => ({
    hass: this.homeAssistant,
    config: this.config,
    readOnly: this.inEditor()
  }));
  setConfig(e) {
    this.headerAlarm.cancel(), this.config = I(e) ? e : {}, this.syncTemperatureTrend(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e, this.headerAlarm.update();
    const t = e?.locale, n = [t?.language, t?.time_format, t?.time_zone, e?.config?.time_zone].join("|");
    this.localeKey !== n && (this.formats = Da(e), this.localeKey = n), this.syncTemperatureTrend(), this.requestUpdate();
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
    return this.editMode === !0 || this.preview === !0 || Zs(this);
  }
  openMetric(e) {
    !this.inEditor() && M(this.homeAssistant?.states, e) && Pe(this, e);
  }
  syncTemperatureTrend() {
    if (!this.isConnected) return;
    const e = Rt(this.homeAssistant, this.config, "temperature_entity", "temperature");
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
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, ja - Date.now() % ja);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), n = this.homeAssistant, a = this.inEditor(), s = hc(n, this.config.battery_entity), o = Xr(this.config.notifications, n), r = Zr(this.config, n), c = o.length + +!!r, l = this.config.grid_options, u = I(l) && typeof l.columns == "number" && Number.isFinite(l.columns) ? l.columns : void 0, d = I(l) && l.rows === 4, p = Ze(this.config.background_opacity), m = Di(this.config.background_blur), b = (p ?? (this.config.show_background === !1 ? 0 : 100)) === 0;
    return Ft("Noctis En-tête", h`
      <div class="header-layout" ?data-tall=${d} style=${B({ "--header-card-columns": u })}>
      <header class="banner" ?data-transparent=${b} ?data-tall=${d} ?data-blurred=${m > 0}
        style=${B({ "--header-blur": `${m}px` })}
        ?data-light-ink=${n?.themes?.darkMode === !1 && (b || (p ?? 100) <= 55)}>
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: f, value: y }) => f === "dayPeriod" ? h`<span class="period">${y}</span>` : y
    )}</time>
            <span class="date" title=${t}>${t}</span>
            ${s === void 0 ? g : h`
              <span class="battery" ?data-low=${s < 20}>
                <span class="visually-hidden">Batterie </span>${this.formats.measure.format(s)} %
              </span>`}
          </div>
          <dl class="metrics">
            ${_c.map(({ key: f, label: y, tone: x, unit: $ }) => {
      const z = x === "temperature" ? this.formats.temperature : this.formats.measure, _ = Rt(n, this.config, f, x), w = !a && _ && M(n?.states, _), A = pc(
        n,
        _,
        z,
        x === "temperature" ? n?.config?.unit_system?.temperature ?? $ : $,
        x === "power" ? this.formats.watts : void 0
      ), v = x === "temperature" && A ? this.temperatureTrend.direction : void 0, k = v ? xc[v] : void 0, S = A ? kc(A.value, A.unit, !!k) : 1;
      return h`
                <div class="metric" data-tone=${x}>
                  <dt class="visually-hidden">${y}</dt>
                  <dd style=${B({ "--reading-width": S })}
                    title=${A ? `${A.value} ${A.unit}`.trim() : "Indisponible"}>
                    ${A ? h`<span class="value">${A.value}</span>${A.unit ? h`<small>${A.unit}</small>` : g}` : h`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${k ? h`<ha-icon class="temperature-trend" data-trend=${v}
                      .icon=${k.icon} title=${k.label} aria-hidden="true"></ha-icon>` : g}
                    ${k ? h`<span class="visually-hidden">${k.label}</span>` : g}
                    ${w && _ ? h`<button type="button" class="metric-hit" aria-label=${`Détails : ${y}`}
                      @click=${() => this.openMetric(_)}></button>` : g}
                  </dd>
                </div>`;
    })}
          </dl>
          ${this.headerAlarm.render()}
        </div>
      </header>
      <div class="notice-region" aria-live="polite">
        ${c ? h`
          <ul class="notices" aria-label="Notifications" tabindex="0">
            ${o.map(({ icon: f, message: y }) => h`<li class="notice" title=${y}>
              <ha-icon .icon=${f} aria-hidden="true"></ha-icon><span class="visually-hidden">${y}</span></li>`)}
            ${r ? h`<li class="notice" data-weather-level=${r.level} title=${r.message}>
              ${a ? h`
                <ha-icon .icon=${r.icon} aria-hidden="true"></ha-icon>
                <span class="visually-hidden">${r.message}</span>
              ` : h`<button type="button" class="weather-notice" aria-label=${r.message}
                @click=${() => {
      this.inEditor() || Pe(this, r.entity);
    }}>
                <ha-icon .icon=${r.icon} aria-hidden="true"></ha-icon>
              </button>`}
            </li>` : g}
          </ul>` : g}
      </div>
      </div>
    `, p, void 0, this.config.text_size);
  }
}
function Ac(i, e) {
  return h`
    <section class="alarm-settings" aria-label="Commandes de l’alarme">
      <div class="fields">
        ${Object.keys(Ut).map((t) => h`
          <label>${Ut[t].label}
            <select data-field=${`alarm-${t}`} @change=${(n) => {
    const a = n.currentTarget.value;
    e({ ...I(i) ? i : {}, [t]: a });
  }}>
              ${Object.entries(Ht).map(([n, { label: a }]) => h`
                <option value=${n} ?selected=${n === mn(i, t)}>${a}</option>`)}
            </select>
          </label>`)}
      </div>
      <small>Au clavier, utilisez Entrée ou Espace. Si un code est demandé, la fiche Home Assistant s’ouvre.</small>
    </section>`;
}
class Sc extends de {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [Jt, J`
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
  navigation = new Kt(this);
  atypical = !1;
  constructor() {
    super(), this.config = { type: `custom:${mt}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, ht(this, n);
  }
  get notifications() {
    const e = this.config.notifications;
    return Array.isArray(e) ? e.filter(I) : [];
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
        [n]: s ? $i(a) ?? "" : a
      }
    });
  }
  entityPicker(e, t, n, a, s) {
    return vt(
      this.hass,
      e,
      t,
      { entity: s ? { filter: [{ domain: s }] } : {} },
      n,
      (o) => a(typeof o == "string" && o || void 0)
    );
  }
  renderNotification(e, t) {
    const { entity: n, operator: a, value: s } = Zn(e.condition);
    return h`
      <div class="notice-config">
        <label>Message
          <input type="text" data-field="message" .value=${typeof e.message == "string" ? e.message : ""}
            @change=${(o) => this.updateNotification(t, { message: o.currentTarget.value })}>
        </label>
        <ha-selector data-field="icon" .hass=${this.hass} .label=${"Icône de notification"}
          .selector=${{ icon: {} }} .value=${un(e.icon)}
          @value-changed=${(o) => {
      o.stopPropagation(), this.updateNotification(t, { icon: un(o.detail.value) });
    }}></ha-selector>
        ${this.entityPicker("entity", "Entité de la condition", n, (o) => this.setCondition(t, o, a, s))}
        <label>Condition
          <select data-field="operator" .value=${a} @change=${(o) => {
      this.setCondition(t, n, o.currentTarget.value, "");
    }}>
            ${Object.entries(Kr).map(([o, r]) => h`<option value=${o} ?selected=${o === a}>${r}</option>`)}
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
      essentials: h`${Oa.filter(({ role: t }) => t !== "alarm").map(({ key: t, label: n, role: a }) => Mt(this.hass, e, t, a, n, this.atypical, (s) => this.updateConfig(t, s)))}
        ${Mt(
        this.hass,
        { ...e, automatic_sources: !1 },
        "battery_entity",
        "battery",
        "Batterie de la tablette (%)",
        this.atypical,
        (t) => this.updateConfig("battery_entity", t)
      )}`,
      sources: { title: "Vigilance et détection", summary: "Capteur météo, seuil et filtres", fields: h`
        ${Mt(
        this.hass,
        e,
        "weather_alert_entity",
        "vigilance",
        "Vigilance météo",
        this.atypical,
        (t) => this.updateConfig("weather_alert_entity", t)
      )}
        ${Rt(this.hass, e, "weather_alert_entity", "vigilance") ? h`
          <label>Afficher la vigilance à partir du niveau
            <select data-field="weather_alert_threshold" .value=${Y(dn(e.weather_alert_threshold))}
              @change=${(t) => this.updateConfig(
        "weather_alert_threshold",
        dn(t.currentTarget.value)
      )}>
              <option value="orange">Orange</option>
              <option value="yellow">Jaune</option>
            </select>
          </label>` : g}
        ${Cs(
        e,
        this.atypical,
        (t) => this.updateConfig("automatic_sources", t),
        (t) => {
          this.atypical = t, this.requestUpdate();
        }
      )}
        ${Ms(this.hass, e, Oa.filter(({ role: t }) => t !== "alarm").map(({ key: t, label: n, role: a }) => ({ field: t, label: n, role: a })))}
      ` },
      display: { title: "Notifications", summary: "Messages, icônes et conditions", fields: h`
        ${this.notifications.map((t, n) => this.renderNotification(t, n))}
        <div class="notice-config">
          <button type="button" @click=${() => this.updateNotification(this.notifications.length, {
        message: "",
        condition: { condition: "state", state: "on" }
      })}>Ajouter une notification</button>
        </div>
      ` },
      appearance: Zt(
        e,
        (t, n) => this.updateConfig(t, n),
        e.show_background === !1 ? 0 : 100
      ),
      actions: { title: "Alarme", summary: "Entité et gestes de commande", fields: h`
        ${Mt(
        this.hass,
        e,
        "alarm_entity",
        "alarm",
        "Alarme",
        this.atypical,
        (t) => this.updateConfig("alarm_entity", t)
      )}
        ${typeof e.alarm_entity == "string" && /^alarm_control_panel\.[a-z0-9_]+$/.test(e.alarm_entity) ? Ac(e.alarm_actions, (t) => this.updateConfig("alarm_actions", t)) : h`<small>Choisissez une alarme pour configurer ses commandes. La détection automatique permet seulement de lire son état.</small>`}
      ` }
    }, ["actions", "display", "sources", "appearance"]);
  }
}
const gt = "noctis-laundry-card", gn = "noctis-laundry-card-editor", Ke = ["wash", "rinse", "spin", "dry"], Kn = [...Ke, "running", "paused", "ready", "finished", "unload"], ki = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, fn = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, Ks = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, Js = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, bn = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, Ys = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, Xs = { dark: "Neutre foncé", light: "Neutre clair" }, Qs = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function Me(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const vn = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, eo = new Map(Kn.flatMap(
  (i) => vn[i].map((e) => [e, i])
));
function Mc(i) {
  const e = Me(i);
  return e === void 0 ? void 0 : eo.get(e);
}
function Qe(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!I(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function Cc(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return eo;
  if (!I(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, a] of Object.entries(i)) {
    const s = Kn.find((o) => o === n);
    if (!s || !Array.isArray(a))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const o of a) {
      const r = Me(o);
      if (!r || t.has(r))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(r, s);
    }
  }
  return t;
}
function La(i, e) {
  if (!I(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = Qe(i.remaining, `${e}.remaining`), n = Qe(i.unload, `${e}.unload`), a = Qe(i.door, `${e}.door`);
  if (a && (!a.entity.startsWith("binary_sensor.") || a.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const s = I(i.remaining) ? i.remaining.format : void 0, o = Et(bn, s, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: Qe(i.status, `${e}.status`),
    phase: Qe(i.phase, `${e}.phase`),
    unload: n,
    door: a,
    unloadMode: Et(Qs, i.unload_mode, n ? "signal" : a ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: o },
    estimatedEnd: Qe(i.estimated_end, `${e}.estimated_end`),
    states: Cc(i.states, `${e}.states`)
  };
}
function Et(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function lt(i) {
  if (!I(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(Ks), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: La(i.washer ?? {}, "washer"),
    dryer: La(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: Et(Js, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    backgroundOpacity: Ze(i.background_opacity),
    backgroundBlur: i.background_blur,
    textSize: i.text_size,
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || ki.ready,
    infoPosition: Et(Ys, i.info_position, "auto", "info_position"),
    finish: Et(Xs, i.finish, "dark", "finish")
  };
}
const ii = 6e4, Tc = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, Ec = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function Te(i, e) {
  const t = M(i, e?.entity), n = V(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? M(t?.attributes, e.attribute) : n;
}
function zi(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function Yt(i, e) {
  const t = M(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? M(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const s = t?.attributes.unit_of_measurement, o = typeof s == "string" ? M(Tc, s.trim()) : void 0;
    if (o) return o;
  }
  const n = Te(i?.states, e);
  if (Number.isFinite(zi(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function Oc(i, e) {
  if (e === "clock") {
    const a = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!a || a[1] && Number(a[2]) >= 60) return;
    const s = Number(a[1] ?? 0) * 60 + Number(a[2]) + Number(a[3]) / 60;
    return Number.isSafeInteger(Math.ceil(s)) ? s : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * Ec[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function qc(i, e, t) {
  const n = zi(Te(i?.states, e));
  return n > t ? n : void 0;
}
function Nc(i, e, t, n) {
  const a = Te(i?.states, e), s = e.format === "auto" ? Yt(i, e) : e.format;
  if (!s) return {};
  if (s !== "timestamp") {
    const c = Oc(a, s);
    if (c === void 0) return {};
    const l = M(i?.states, e.entity), u = JSON.stringify([e.entity, e.attribute, s]), d = n?.duration?.key === u ? n.duration : void 0, p = zi(e.attribute ? l?.last_updated : l?.last_changed), m = d?.minutes === c;
    let b = p;
    m && (e.attribute || !Number.isFinite(p)) && Number.isFinite(d.measuredAt) && (b = d.measuredAt), !Number.isFinite(b) && d && !m && (b = t), n && (n.duration = { key: u, minutes: c, measuredAt: b });
    const f = b + c * ii;
    return {
      minutes: Math.ceil(c),
      end: b <= t && f > t && Number.isFinite(new Date(f).getTime()) ? f : void 0
    };
  }
  const o = zi(a);
  if (!Number.isFinite(o)) return { isTimestamp: !0 };
  const r = Math.max(0, o - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(r / ii),
    end: r ? o : void 0,
    refreshIn: r ? r % ii || ii : void 0
  };
}
function Ic(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, a = e?.locale?.time_format, s = a === "12" || a !== "24" && new Intl.DateTimeFormat(a === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, o = new Intl.DateTimeFormat(t, {
    hour: s ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: s ? "h12" : "h23",
    timeZone: n
  }), r = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), c = o.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: r.format(i) };
}
const Dc = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, Pc = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, jc = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, Lc = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, Zi = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, ni = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, Ki = /\b(?:cycle|programme?|program|laundry job)\b/, Ji = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, Rc = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, Ra = /\b(?:last|previous|derniere|dernier|debut|start)\b/, Yi = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, Fc = /\b(?:door|porte|contact)\b/, Xi = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, Hc = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, Uc = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function Ot(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function ai(i, e) {
  return e.some((t) => {
    const n = Ot(t);
    return Dc.test(n) || !Lc.test(n) && (i === "washer" ? Pc : jc).test(n);
  });
}
function to(i, e) {
  const t = M(i?.entities, e), a = M(i?.states, e)?.attributes ?? {}, s = e.split(".", 1)[0], o = [e.slice(s.length + 1), t?.name, t?.translation_key, a.friendly_name];
  return { entry: t, attributes: a, domain: s, name: o };
}
function yn(i, e) {
  const { entry: t, attributes: n, domain: a, name: s } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(a)) return !1;
  const o = s.map(Ot).join(" "), r = Object.keys(n).map(Ot), c = n.device_class ?? t?.device_class;
  if (i === "door")
    return a === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const l = Array.isArray(n.options) && n.options.some((u) => Hc.test(Ot(u)));
  return i === "estimated_end" ? a === "sensor" && Rc.test(o) && !Ra.test(o) && !Xi.test(o) : i === "remaining" ? r.some((u) => Ji.test(u)) ? !0 : Xi.test(o) ? !1 : Ji.test(o) || a === "timer" && Ki.test(o) || (c === "duration" || c === "timestamp" || Uc.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(o) && !Ra.test(o) : i === "unload" ? r.some((u) => Yi.test(u)) || Yi.test(o) : Xi.test(o) || Ji.test(o) || Yi.test(o) ? !1 : i === "phase" ? l || ni.test(o) || r.some((u) => ni.test(u)) || Ki.test(o) && Zi.test(o) && a === "sensor" : l || Zi.test(o) || ni.test(o) || Ki.test(o) || r.some((u) => ni.test(u) || Zi.test(u));
}
function qt(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((u) => ({ id: u, ...to(i, u) })), a = new Set(n.filter(({ entry: u, name: d }) => u?.device_id && ai(e, d)).map(({ entry: u }) => u.device_id)), s = Object.entries(i?.devices ?? {}).flatMap(([u, d]) => !d || d.entry_type === "service" ? [] : !a.has(u) && !ai(e, [d.name_by_user, d.name, d.model, d.model_id]) ? [] : [u]), o = new Set(s), r = ({ entry: u, name: d }) => t ? u?.device_id === t : u?.device_id ? o.has(u.device_id) : ai(e, d), c = n.filter(r), l = () => {
    const u = M(i?.devices, t)?.area_id;
    return n.filter((d) => {
      if (!yn("door", d)) return !1;
      if (r(d)) return !0;
      const p = M(i?.devices, d.entry?.device_id), m = d.entry?.area_id || p?.area_id;
      return m ? m === u : [...d.name, p?.name_by_user, p?.name].some((b) => Fc.test(Ot(b)) && ai(e, [b]));
    }).map(({ id: d }) => d);
  };
  return {
    devices: s,
    entities: (u) => u === "door" ? l() : c.filter((d) => yn(u, d) && (u !== "estimated_end" || Yt(i, { entity: d.id }) === "timestamp")).map(({ id: d }) => d)
  };
}
function Bc(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((s) => {
    const o = M(i?.entities, s?.entity)?.device_id;
    return o ? [o] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const a = Object.entries(i?.entities ?? {}).flatMap(([s, o]) => o?.device_id === n && yn("estimated_end", to(i, s)) && Yt(i, { entity: s }) === "timestamp" ? [{ entity: s }] : []);
  return a.length === 1 ? a[0] : void 0;
}
function Nt(i) {
  return i === "running" || i === "paused" || Ke.some((e) => e === i);
}
function Ai(i, e) {
  const t = Me(e);
  return t ? i.states.get(t) : void 0;
}
function Be(i, e) {
  const t = M(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
class Wc {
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
    if ((this.scope !== c || this.connection !== t?.connection || !t || t.connected === !1) && this.reset(), this.scope = c, this.connection = t?.connection, Nt(n)) {
      if (!Nt(this.previous)) {
        const l = e.status?.attribute ? NaN : Be(t?.states, e.status);
        this.activeSince = Number.isFinite(l) && l <= s ? l : s;
      }
      this.localEnd = void 0;
    } else n === "ready" && this.localEnd !== void 0 ? this.reset() : a === "unavailable" || n === "unavailable" ? this.activeSince = void 0 : n === "unload" && this.previous !== "unload" && this.activeSince !== void 0 && (this.localEnd = o !== void 0 && o >= this.activeSince && o <= s ? o : s, this.activeSince = void 0);
    if (this.previous = n, n === "unload")
      return this.localEnd ??= r, this.localEnd;
  }
}
function io(i, e) {
  return Me(Te(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function Vc(i, e, t) {
  const n = Ai(i, Te(e, i.status)), a = Ai(i, Te(e, i.phase)), s = Be(e, i.status), o = [
    n === "finished" || n === "unload" ? i.status : void 0,
    a === "finished" && (n !== "running" || Be(e, i.phase) >= s) ? i.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [Be(e, c)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && io(e, i.unload) === "termine") {
    const c = Be(e, i.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const r = o.filter((c) => Number.isFinite(c) && c <= t);
  return r.length ? Math.min(...r) : void 0;
}
function no(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function Gc(i, e) {
  const t = Ai(i, Te(e, i.status));
  if (!t) return "unavailable";
  const n = Ai(i, Te(e, i.phase)), a = t === "running" && n === "finished" && Be(e, i.phase) >= Be(e, i.status);
  if (t === "running" && !a)
    return Ke.find((o) => o === n) ?? "running";
  const s = a || t === "ready" && n === "finished" ? "finished" : t;
  if (s !== "ready" && s !== "unload" && s !== "finished") return s;
  if (i.unloadMode === "signal" && i.unload) {
    const o = io(e, i.unload);
    return o === "on" || o === "termine" ? "unload" : o === "off" || o === "vide" ? "ready" : o === "en cours" ? s === "finished" ? "finished" : "running" : s === "finished" ? "finished" : "unavailable";
  }
  return s;
}
function Zc(i, e, t = Date.now(), n) {
  const a = e?.connected === !1 ? "unavailable" : Gc(i, e?.states);
  if (a === "unload" || a === "finished" && i.unloadMode === "door") {
    const u = Vc(i, e?.states, t);
    if (a === "unload") return no(u, t);
    if (u !== void 0) return { state: a, completedAt: u };
  }
  if (a !== "running" && !Ke.some((u) => u === a)) return { state: a };
  const s = i.remaining ? Nc(e, i.remaining, t, n) : {}, o = i.estimatedEnd ?? (s.isTimestamp ? void 0 : Bc(e, i)), r = qc(e, o, t) ?? s.end, c = s.isTimestamp && s.minutes === 0 ? void 0 : s.minutes, l = Math.min(s.refreshIn ?? 1 / 0, r === void 0 ? 1 / 0 : r - t);
  return {
    state: a,
    ...c !== void 0 ? { minutes: c } : {},
    ...r !== void 0 ? { end: r } : {},
    ...Number.isFinite(l) ? { refreshIn: l } : {}
  };
}
function Fa(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const Kc = J`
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

  .band[data-static] .window .drum { animation: none; }
  @media (prefers-reduced-motion: reduce) {
    .band .window .drum { animation: none; }
  }
`, Jc = 2880 * 60, it = 1e-6;
function Yc(i) {
  return ["status", "phase", i.unloadMode === "signal" ? "unload" : "door"].flatMap((t) => {
    const n = i[t];
    return n ? [{ signal: t, source: n }] : [];
  });
}
function Xc(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function Qc(i, e, t, n, a) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const s = [];
  for (const o of i) {
    if (!I(o) || typeof o.s != "string" || typeof o.lu != "number" || !Number.isFinite(o.lu) || o.lu < n - it || o.lu > a + it) return;
    const r = I(o.a) ? o.a : void 0;
    if (t.attribute && !r && Me(o.s)) return;
    const c = !t.attribute && typeof o.lc == "number" ? o.lc : o.lu;
    if (!Number.isFinite(c) || c > o.lu + it) return;
    const l = Me(t.attribute && Me(o.s) ? M(r, t.attribute) : o.s);
    s.push({
      signal: e,
      state: l,
      at: Math.max(c, n),
      recorded: !0,
      boundary: c <= n + it,
      updatedAt: o.lu
    });
  }
  return s;
}
function el(i, e, t, n) {
  const a = I(i) ? i : void 0, s = e.map(({ signal: o, source: r }) => Qc(M(a, r.entity), o, r, t, n));
  return {
    events: s.flatMap((o) => o ?? []),
    complete: s.every((o, r) => !!o || e[r].signal === "phase")
  };
}
function $n(i) {
  return i === "running" || Ke.some((e) => e === i);
}
function si(i) {
  return $n(i) || i === "paused";
}
function tl(i) {
  const e = (a) => (a.boundary ? 0 : 2) + Number(a.recorded), t = (a, s) => JSON.stringify([a.signal, a.state, s]), n = new Set(i.filter((a) => a.recorded && !a.boundary).map((a) => t(a, Math.floor(a.at * 1e3))));
  return i.filter((a) => {
    const s = a.at * 1e3, o = Math.round(s);
    return a.recorded || a.at !== o / 1e3 || !n.has(t(a, o));
  }).sort((a, s) => a.at - s.at || e(s) - e(a));
}
function il(i, e, t) {
  const n = tl(e), a = {}, s = (d) => d?.state ? i.states.get(d.state) : void 0;
  let o, r, c = -1 / 0, l = !1, u = 0;
  for (; u < n.length; ) {
    const d = n[u].at, p = { ...a }, m = {};
    for (; u < n.length && n[u].at === d; u++) {
      const k = n[u], S = m[k.signal];
      S ? S.recorded === k.recorded && S.boundary === k.boundary && S.state !== k.state && (m[k.signal] = { ...S, state: void 0 }) : m[k.signal] = k;
    }
    Object.assign(a, m);
    const b = s(a.status), f = s(a.phase), y = s(p.status) !== b, x = s(p.phase) !== f;
    (y && si(b) && !si(s(p.status)) || o && $n(b) && x && $n(f)) && (o = void 0), (m.status && !m.status.state || m.phase && p.phase?.state && !m.phase.state) && (c = d, l = !1), l ||= [m.status, m.phase].some((k) => k?.recorded && si(s(k)));
    const $ = (k) => k?.state?.normalize("NFD").replace(/\p{M}/gu, "") === "termine", z = m.status && y && (b === "finished" || b === "unload") ? m.status : m.phase && x && f === "finished" ? m.phase : b && !si(b) && $(m.unload) && !$(p.unload) ? m.unload : void 0, _ = !!(z?.recorded && !z.boundary && b && l);
    z && (!o || !o.recorded && _) && (o = { at: d, recorded: _, opened: !1 }, _ && (l = !1));
    const w = m.door, A = r && (r.updatedAt ?? r.at), v = w?.recorded && r?.state === "off" && A !== void 0 && A >= c && A <= d;
    o && t && o.recorded && b && w && !w.boundary && d > o.at && w.state === "on" && p.door?.state === "off" && v && (o.opened = !0), w?.recorded && (r = w);
  }
  return o;
}
const Qi = [0, 5e3, 3e4];
class nl {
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
      b !== this.key && (this.suspend(), this.key = b, this.sources = b ? Yc(e) : []);
    }
    const o = e.unloadMode === "door";
    if (!this.key) return o ? n === "ready" ? "unavailable" : n === "finished" ? "unload" : n : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t;
    const r = Nt(n);
    r && !Nt(this.state) && this.invalidate(), this.state = n, this.signalNeedsHistory = s, this.changed = a;
    const c = Date.now() / 1e3;
    r && (this.pendingSince = void 0, this.openedAt = void 0);
    let l;
    const u = this.sources.map(({ signal: m, source: b }) => {
      const f = M(t.states, b.entity), y = Xc(b.attribute ? f?.last_updated : f?.last_changed);
      return {
        signal: m,
        state: Me(Te(t.states, b)),
        stamp: y !== void 0 && y <= c + 5 ? y : void 0
      };
    }), d = JSON.stringify(u);
    if (d !== this.signature) {
      this.signature = d;
      for (const [b, { signal: f, state: y, stamp: x }] of u.entries()) {
        const $ = this.last.get(f), z = x ?? c;
        if ($ && $.state === y && ($.at === z || x === void 0 || this.sources[b].source.attribute)) continue;
        f === "door" && y === "on" && x !== void 0 && $ && $.state !== "on" && (!$.stamped || $.at < x) && (l = x);
        const _ = { signal: f, state: y, at: z, recorded: !1, boundary: !1, stamped: x !== void 0 };
        this.live.push(_), this.last.set(f, _);
      }
      this.live = this.live.slice(-256);
      const m = u.some(({ signal: b, state: f, stamp: y }) => b !== "door" && y !== void 0 && !!f && ["finished", "unload"].includes(e.states.get(f) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !m : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (!o)
      return (n !== "unload" || !s) && this.clearTimer(), this.schedule(), n;
    if (r) return n;
    const p = u.reduce((m, { signal: b, state: f, stamp: y }) => b !== "door" && y !== void 0 && f && ["finished", "unload"].includes(e.states.get(f) ?? "") ? Math.max(m, y) : m, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && p > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), l !== void 0 && this.pendingSince !== void 0 && l > Math.max(this.pendingSince, p) && (this.openedAt = l), (this.openedAt !== void 0 || this.end?.opened || n === "unavailable") && this.clearTimer(), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= c, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
  }
  replay() {
    this.config && (this.end = il(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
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
      return t === "phase" && (!n?.state || !a) ? !0 : !!n && !!a && a.state === n.state && (a.updatedAt ?? a.at) + it >= n.at;
    });
  }
  contactMatches() {
    const e = this.last.get("door"), t = this.history?.events.filter((n) => n.signal === "door").at(-1);
    return !!e && !!t && t.state === e.state && (t.updatedAt ?? t.at) + it >= e.at;
  }
  invalidate() {
    this.generation++, this.attempts = 0, this.lookupStartedAt = void 0, this.clearTimer();
  }
  stopLookup() {
    this.attempts = Qi.length, this.clearTimer();
  }
  clearTimer() {
    window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= Qi.length || this.state === "unavailable" || Nt(this.state)) return;
    if (this.config?.unloadMode === "door") {
      if (this.end?.opened || this.openedAt !== void 0 || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.currentCycleMatches && (this.completedAt !== void 0 && this.contactMatches() || !this.end && !this.untimedEnd && this.state === "ready")) return;
    } else if (this.state !== "unload" || !this.signalNeedsHistory || this.completedAt !== void 0) return;
    this.lookupStartedAt ??= performance.now();
    const e = Math.max(0, this.lookupStartedAt + Qi[this.attempts] - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++;
    const t = this.generation, n = this.sources, a = Date.now(), s = a - Jc * 1e3;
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
        const c = el(r, n, s / 1e3, a / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(o), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
const Bt = ["status", "phase", "remaining", "unload"];
function ao(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function Ha(i, e) {
  const t = M(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function en(i) {
  return Ke.some((e) => i.includes(e));
}
function wn(i, e, t) {
  const n = {}, a = [];
  if (!t || !M(i?.devices, t)) return { preset: n, ambiguous: a };
  const s = qt(i, e, t), o = (f) => Ha(i, f).map(Mc), r = s.entities("status").filter((f) => {
    const y = o(f);
    return y.includes("ready") && y.includes("running") && !en(y);
  }), c = s.entities("status").filter((f) => {
    const y = o(f);
    return y.includes("ready") && en(y);
  }), l = r.length ? r : c, u = s.entities("phase").filter((f) => !l.includes(f) && en(o(f))), d = s.entities("remaining").flatMap((f) => {
    const y = Yt(i, { entity: f });
    return y ? [{ id: f, format: y }] : [];
  }), p = d.filter(({ format: f }) => f !== "timestamp"), m = (p.length ? p : d).map(({ id: f }) => f), b = Object.entries(i?.entities ?? {}).flatMap(([f, y]) => {
    if (y?.device_id !== t) return [];
    const x = Ha(i, f).map(Me);
    return ["en cours", "terminé", "vidé"].every(($) => x.includes($)) ? [f] : [];
  });
  for (const [f, y] of Object.entries({ status: l, phase: u, remaining: m, unload: b }))
    y.length > 1 && a.push(f), y.length === 1 && (n[f] = f === "remaining" ? { entity: y[0], format: "auto" } : y[0]);
  return { preset: n, ambiguous: a };
}
function so(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const a = new Set(Bt.filter((s) => Array.isArray(i.detected_sources) && i.detected_sources.includes(s)));
  if (e !== i.device) {
    for (const s of a) delete n[s];
    a.clear();
  }
  for (const s of Bt)
    n[s] !== void 0 || t[s] === void 0 || s === "unload" && !ao(i) || (n[s] = t[s], a.add(s));
  return a.size ? n.detected_sources = [...a] : delete n.detected_sources, n;
}
function Ua(i, e, t) {
  if (typeof t.device == "string" && t.device.trim()) return t.device.trim();
  const n = new Set(Bt.flatMap((s) => {
    const o = t[s], r = typeof o == "string" ? o : I(o) && typeof o.entity == "string" ? o.entity : void 0, c = M(i?.entities, r)?.device_id;
    return c ? [c] : [];
  }));
  if (n.size > 1) return;
  const a = qt(i, e).devices.filter((s) => !n.size || n.has(s));
  return a.length === 1 ? a[0] : void 0;
}
function oo(i, e) {
  const t = I(e.washer) ? e.washer : {}, n = I(e.dryer) ? e.dryer : {}, a = Ua(i, "washer", t), s = Ua(i, "dryer", n);
  return !a || a !== s ? { washer: a, dryer: s } : { washer: t.device ? a : void 0, dryer: n.device ? s : void 0 };
}
function xn(i, e) {
  if (e.automatic_sources !== !0 || !i) return e;
  const t = { ...e }, n = oo(i, e);
  for (const a of ["washer", "dryer"]) {
    const s = t[a];
    if (s !== void 0 && !I(s)) continue;
    const o = s ?? {}, r = n[a];
    r && (t[a] = so(o, r, wn(i, a, r).preset));
  }
  return t;
}
function al(i, e, t) {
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
function sl(i, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const n = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((a) => {
    const s = M(i.states, a?.entity);
    if (!s || s.state === "unknown" || s.state === "unavailable") return;
    const o = a?.attribute ? s.last_updated : s.last_changed;
    return o && Number.isFinite(Date.parse(o)) ? o : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class ol {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, a, s) {
    const o = al(e, t, n), r = a === "unload" ? sl(e, n, s) : void 0, c = a === "running" || a === "paused" || Ke.some((u) => u === a), l = this.key === o && r !== void 0 && r !== this.cycle && !this.cycle?.startsWith("recorder:") && r.startsWith("recorder:") && s !== void 0 && this.confirmedAt !== void 0 && s <= this.confirmedAt;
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
const rl = {
  ...ki,
  unavailable: "Indisponible"
}, Ba = 400;
function Wa(i) {
  const { device: e, status: t, phase: n, remaining: a, estimatedEnd: s, door: o, unload: r, unloadMode: c } = i;
  return JSON.stringify([e, t, n, a, s, o, r, c]);
}
const we = (i) => new URL(i, import.meta.url).href, cl = {
  night: we("cozy-laundry-night.webp"),
  original: we("cozy-laundry-original.webp"),
  slate: we("cozy-laundry-nook.webp"),
  nocturne: we("cozy-laundry-nocturne.webp")
}, ye = [
  { side: "washer", image: we("cozy-laundry-wash.jpg"), plates: {
    dark: we("cozy-laundry-washer-dark.webp"),
    light: we("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: we("cozy-laundry-dry.jpg"), plates: {
    dark: we("cozy-laundry-dryer-dark.webp"),
    light: we("cozy-laundry-dryer-light.webp")
  } }
];
class ll extends de {
  static styles = [ji, Li, Kc];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(gn);
  }
  static getStubConfig() {
    return { type: `custom:${gt}`, background: "night", automatic_sources: !0 };
  }
  config = lt({});
  rawConfig = {};
  homeAssistant;
  observations = ye.map(() => ({}));
  doors = ye.map(() => new nl());
  completions = ye.map(() => new Wc());
  confirmations = ye.map(() => new ol());
  machinePresses = /* @__PURE__ */ new Map();
  readings = ye.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  isNarrow = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470, n = e.contentRect.width < 300;
    (t !== this.isWide || n !== this.isNarrow) && (this.isWide = t, this.isNarrow = n, this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant, n = ye.map((a, s) => this.machineEntity(s));
    if (this.homeAssistant = e, this.rawConfig.automatic_sources === !0) {
      const a = lt(xn(e, this.rawConfig));
      ye.some(({ side: s }) => Wa(a[s]) !== Wa(this.config[s])) && this.clearMachinePresses(), this.config = a;
    }
    this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone || n.some((a, s) => a !== this.machineEntity(s))) && this.requestUpdate();
  }
  setConfig(e) {
    this.rawConfig = I(e) ? e : {}, this.config = lt(I(e) ? xn(this.homeAssistant, e) : e), this.clearMachinePresses(), this.updateReadings(), this.requestUpdate();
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
    const t = this.config[ye[e].side];
    return [t.status, t.phase, t.remaining, t.estimatedEnd].find((a) => M(this.homeAssistant?.states, a?.entity))?.entity;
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
      this.cancelMachinePress(e), n && Pe(this, n);
      return;
    }
    if (!n && !a) return;
    const s = this.machinePresses.get(e), { clientX: o, clientY: r, timeStamp: c } = t;
    if (this.cancelMachinePress(e), s && c - s.time < Ba && Math.hypot(s.x - o, s.y - r) < 24) {
      s.unload && this.confirmUnload(e, t);
      return;
    }
    if (t.detail > 1) return;
    const l = window.setTimeout(() => {
      this.machinePresses.delete(e), n && this.isConnected && !this.inEditor() && n === this.machineEntity(e) && Pe(this, n);
    }, Ba);
    this.machinePresses.set(e, { time: c, x: o, y: r, unload: a, timer: l });
  }
  updateReadings() {
    const e = Date.now(), t = ye.map(({ side: s }, o) => {
      const r = this.config[s], c = Zc(r, this.homeAssistant, e, this.observations[o]), l = this.doors[o], u = this.completions[o], d = r.unloadMode === "door", p = d ? void 0 : u.update(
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
      const f = d ? u.update(
        r,
        this.homeAssistant,
        m,
        c.state,
        e,
        b ?? c.completedAt,
        b
      ) : p ?? (l.completedAt === void 0 ? void 0 : u.update(
        r,
        this.homeAssistant,
        m,
        c.state,
        e,
        void 0,
        l.completedAt
      ));
      return m === "unload" ? no(f, e) : m === c.state ? c : { state: m };
    });
    t.some(({ state: s, minutes: o, end: r, completedAt: c, elapsed: l }, u) => {
      const d = this.readings[u];
      return s !== d.state || o !== d.minutes || r !== d.end || c !== d.completedAt || l !== d.elapsed;
    }) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const a = Math.min(...t.map((s) => s.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(a) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(a, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" ? !this.isNarrow : this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return Ft("Buanderie", h`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-faint-background=${this.config.backgroundOpacity !== void 0 && this.config.backgroundOpacity <= 40}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? h`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${cl[t]} alt=""></div>
        ` : g}
        ${ye.map(({ side: n, image: a, plates: s }, o) => {
      const { state: r, minutes: c, end: l, elapsed: u } = this.readings[o], d = r === "ready" ? this.config.readyLabel : rl[r], p = l === void 0 ? void 0 : Ic(l, this.homeAssistant), m = l === void 0 || !p ? g : h`
            <time class="end-slot estimated-end" datetime=${new Date(l).toISOString()}
              title=${`Fin prévue le ${p.date} à ${p.time}`}>${e ? "(à " : "à "}<span class="time-value">${p.time}</span>${e ? ")" : g}</time>
          `, b = c === void 0 ? g : h`
            <span class="duration-slot">${e || this.isNarrow ? g : "dans "}<span class="remaining">${Fa(c)}</span></span>
          `, f = fn[n], y = r === "unload" && !this.inEditor(), x = !this.inEditor() && !!this.machineEntity(o);
      return h`
            <section class=${n} data-state=${r} ?data-inspect=${x} aria-labelledby=${`${n}-name`}
              @click=${($) => this.pressMachine(o, $)}>
              <h3 class="machine-name" id=${`${n}-name`}>${f}</h3>
              ${x ? h`
                <button class="machine-info" type="button" aria-label=${`Fiche Home Assistant · ${f}`}></button>
              ` : g}
              ${this.config.showAppliances ? h`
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
                      @keydown=${($) => {
        !$.repeat && ($.key === "Enter" || $.key === " ") && this.confirmUnload(o, $);
      }}>${d}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${p !== void 0 || c !== void 0 || u !== void 0}>
                  ${e ? [b, m] : [m, b]}
                  ${u === void 0 ? g : h`
                    <span class="elapsed">depuis <span class="time-value">${Fa(u)}</span></span>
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
const Va = { washer: "Lave-linge", dryer: "Sèche-linge" }, tn = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, dl = ["phase", "remaining", "estimated_end"], St = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function qe(i) {
  return typeof i == "string" ? i : I(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class ul extends de {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  navigation = new Kt(this);
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${gt}` };
  }
  setConfig(e) {
    lt(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return I(t) ? t : {};
  }
  updateConfig(e) {
    try {
      lt(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, ht(this, e), !0;
  }
  updateMachine(e, t, n) {
    const a = { ...this.machine(e) };
    if (n === void 0 ? delete a[t] : a[t] = n, Bt.some((s) => s === t) && Array.isArray(a.detected_sources)) {
      const s = a.detected_sources.filter((o) => o !== t);
      s.length ? a.detected_sources = s : delete a.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: a });
  }
  updateDevice(e, t) {
    const { preset: n } = wn(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: so(this.machine(e), t, n) });
  }
  updateSource(e, t, n, a) {
    const s = this.machine(e)[t], o = typeof a == "string" && a.trim() ? n === "attribute" ? a : a.trim() : void 0;
    if (n === "entity" && (!o || !I(s))) {
      const c = o && t === "remaining" && s === void 0 ? { entity: o, format: "auto" } : o;
      this.updateMachine(e, t, c);
      return;
    }
    const r = I(s) ? { ...s } : { entity: qe(s) };
    o === void 0 ? delete r[n] : Object.assign(r, { [n]: o }), this.updateMachine(e, t, r);
  }
  selector(e, t, n, a, s) {
    return vt(this.hass, e, t, n, a, s);
  }
  scopeToggle(e, t, n) {
    return h`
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
      const c = M(this.hass?.devices, r);
      return { value: r, label: c?.name_by_user || c?.name || c?.model || r };
    }), o = this.allDevices.has(e) ? { device: {} } : { select: { options: s, mode: "dropdown" } };
    return this.selector(
      "device",
      Va[e],
      o,
      n,
      (r) => this.updateDevice(e, typeof r == "string" && r ? r : void 0)
    );
  }
  sourcePicker(e, t, n, a) {
    const s = n[t], o = qe(s), r = t === "door" ? { filter: [{ domain: [.../* @__PURE__ */ new Set(["binary_sensor", ...o ? [o.split(".")[0]] : []])] }] } : {}, c = this.allEntities.has(e) ? r : { include_entities: o ? [.../* @__PURE__ */ new Set([...a, o])] : a }, l = M(this.hass?.states, o);
    return h`${this.selector(
      t,
      tn[t],
      { entity: c },
      o,
      (u) => this.updateSource(e, t, "entity", u)
    )}
      ${o && this.hass?.states && (!l || ["unavailable", "unknown"].includes(l.state)) ? h`<small>Source indisponible · ${o}</small>` : g}`;
  }
  machineDevice(e, t) {
    const n = this.machine(e), a = typeof n.device == "string" ? n.device : void 0, s = qt(this.hass, e, a);
    return h`<div class="noctis-source" data-machine-device=${e}>
      ${this.devicePicker(e, s.devices, a)}
      ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
      ${!a && t ? h`<small data-auto-device=${e}>Détecté automatiquement ·
        ${M(this.hass?.devices, t)?.name_by_user || M(this.hass?.devices, t)?.name || t}
      </small>` : g}
      ${a && this.hass?.devices && !M(this.hass.devices, a) ? h`<small>Appareil indisponible · ${a}</small>` : g}
    </div>`;
  }
  stateField(e, t, n) {
    const a = n[t], s = Array.isArray(a) ? a.join(`
`) : "";
    return h`
      <label class="mapping">
        <span>${ki[t]}</span>
        <textarea rows="1" data-state=${t} .value=${s} @change=${(o) => {
      const r = o.currentTarget, c = r.value.split(`
`).map((d) => d.trim()).filter(Boolean), l = this.machine(e).states, u = { ...I(l) ? l : vn };
      c.length ? u[t] = c : delete u[t], this.updateMachine(e, "states", u) || (r.value = s);
    }}></textarea>
      </label>
    `;
  }
  attribute(e, t) {
    const n = this.machine(e)[t];
    return h`<label class="attribute">
      <span>Attribut · ${tn[t]}</span>
      <input type="text" data-field=${`attribute-${t}`}
        .value=${I(n) ? n.attribute ?? "" : ""}
        @input=${(a) => this.updateSource(e, t, "attribute", a.currentTarget.value)}>
    </label>`;
  }
  unloadFields(e, t, n) {
    const a = t.unloadMode, s = this.machine(e), o = typeof s.device == "string" ? s.device : n, r = a === "door" ? "door" : "unload", c = qt(this.hass, e, o);
    return h`<fieldset class="fields" data-machine-action=${e}>
      <legend>${Va[e]}</legend>
      ${this.selector(
      "unload_mode",
      "Suivi du vidage",
      St(Qs),
      a,
      (l) => this.updateMachine(e, "unload_mode", l ?? "none")
    )}
      ${a === "none" ? g : h`
        ${this.sourcePicker(e, r, s, c.entities(r))}
        ${a === "signal" && t.unload && (!s.unload || Array.isArray(s.detected_sources) && s.detected_sources.includes("unload")) ? h`<small data-auto-source="unload">Détecté automatiquement ·
          ${M(this.hass?.states, t.unload.entity)?.attributes.friendly_name ?? t.unload.entity}</small>` : g}
        ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
        ${a === "door" ? h`<small>La première ouverture après la fin du cycle confirme le vidage.</small>` : qe(s.unload) ? this.attribute(e, "unload") : g}`}
    </fieldset>`;
  }
  machineFields(e, t) {
    const n = this.machine(e), a = typeof n.device == "string" ? n.device : void 0, s = qt(this.hass, e, a ?? t), { preset: o, ambiguous: r } = wn(this.hass, e, a ?? t), c = ($) => $ !== "unload" || ao(n), l = r.filter(($) => $ !== "door" && $ !== "unload" && !n[$]), u = ($) => {
      const z = t && !n[$] && c($) || Array.isArray(n.detected_sources) && n.detected_sources.includes($) ? qe(n[$]) ?? qe(o[$]) : void 0;
      return h`<div class="noctis-source">
        ${this.sourcePicker(e, $, n, s.entities($))}
        ${z ? h`<small data-auto-source=${$}>Détecté automatiquement ·
          ${M(this.hass?.states, z)?.attributes.friendly_name ?? z}</small>` : g}
      </div>`;
    }, d = n.remaining, p = qe(d), m = I(d) ? d.format ?? "minutes" : "minutes", b = m === "auto" && p ? Yt(this.hass, {
      entity: p,
      attribute: I(d) && typeof d.attribute == "string" ? d.attribute.trim() : void 0
    }) : m, f = qe(n.phase), y = M(this.hass?.states, f)?.attributes.friendly_name, x = ["status", ...dl].filter(($) => qe(n[$]));
    return h`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${fn[e]}</summary>
        <div class="fields">
          ${!a && t ? h`<button type="button" class="complete" @click=${() => this.updateDevice(e, t)}>
            Conserver l’appareil détecté</button>` : g}
          ${!a && !t && this.config.automatic_sources === !0 && s.devices.length ? h`<small>Aucun appareil affecté automatiquement. Choisissez l’appareil dans l’accueil.</small>` : g}
          ${a && Bt.some(($) => o[$] && !n[$] && c($)) ? h`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, a)}>Compléter les sources</button>
          ` : g}
          ${u("status")}
          ${u("remaining")}
          ${f || p ? h`
            <div class="summary">
              ${f ? h`<p>Phase du cycle · ${typeof y == "string" ? y : f}</p>` : g}
              ${p ? h`<p>${b ? `Format du temps restant · ${bn[b]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : g}
            </div>
          ` : g}
          ${l.length ? h`<p>Plusieurs sources possibles pour ${l.map(($) => tn[$].toLowerCase()).join(", ")}.</p>` : g}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${u("phase")}
              ${u("estimated_end")}
              ${p ? this.selector(
      "format",
      "Format du temps restant",
      St(bn),
      m,
      ($) => this.updateSource(e, "remaining", "format", $)
    ) : g}
              ${x.map(($) => this.attribute(e, $))}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    const { washer: e, dryer: t, background: n } = lt(xn(this.hass, this.config)), a = this.config.automatic_sources === !0 ? oo(this.hass, this.config) : { washer: void 0, dryer: void 0 }, s = ["washer", "dryer"];
    return h`${this.error ? h`<p class="error" role="alert">${this.error}</p>` : g}
    ${this.navigation.render({
      essentials: h`${s.map((o) => this.machineDevice(o, a[o]))}`,
      sources: { title: "Cycles et capteurs", summary: "Détection, phases et durées", fields: h`
        <label class="source-option"><input type="checkbox" .checked=${this.config.automatic_sources === !0}
          @change=${(o) => this.updateConfig({
        ...this.config,
        automatic_sources: o.currentTarget.checked
      })}> Détecter automatiquement les sources</label>
        ${s.map((o) => this.machineFields(o, a[o]))}` },
      appearance: h`
            ${this.selector("background", "Fond", St(Js), n, (o) => {
        const r = { ...this.config, background: o ?? "none" };
        delete r.show_background, this.updateConfig(r);
      })}
            ${Zt(this.config, (o, r) => {
        const c = { ...this.config };
        r === void 0 ? delete c[o] : c[o] = r, this.updateConfig(c);
      })}
            ${this.config.show_appliances === !1 ? g : this.selector(
        "finish",
        "Finition des machines",
        St(Xs),
        this.config.finish ?? "dark",
        (o) => this.updateConfig({ ...this.config, finish: o ?? "dark" })
      )}`,
      display: { title: "Affichage", summary: "Position, libellé et illustrations", fields: h`
            ${this.selector(
        "info_position",
        "Position des informations",
        St(Ys),
        this.config.info_position ?? "auto",
        (o) => this.updateConfig({ ...this.config, info_position: o ?? "auto" })
      )}
            ${this.selector(
        "ready_label",
        "Libellé au repos",
        { text: { placeholder: ki.ready } },
        typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
        (o) => {
          const r = { ...this.config };
          typeof o == "string" && o.trim() ? r.ready_label = o : delete r.ready_label, this.updateConfig(r);
        }
      )}
            ${Object.entries(Ks).map(([o, r]) => o === "animate" && this.config.show_appliances === !1 ? g : h`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[o] !== !1}
                  @change=${(c) => this.updateConfig({ ...this.config, [o]: c.currentTarget.checked })}>
                ${r}
              </label>
            `)}` },
      actions: { title: "Vidage", summary: "Portes et signaux de fin de cycle", fields: h`
        ${s.map((o) => this.unloadFields(o, o === "washer" ? e : t, a[o]))}` },
      advanced: { title: "États des machines", summary: "Traduction des valeurs brutes", fields: h`
        ${s.map((o) => {
        const r = this.machine(o).states;
        return h`<details class="states" data-machine-states=${o}>
            <summary>${`Correspondances des états · ${fn[o]}`}</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${Kn.map((c) => this.stateField(o, c, I(r) ? r : vn))}
            </div>
          </details>`;
      })}
      ` }
    }, ["sources", "actions", "display", "appearance", "advanced"])}`;
  }
  static styles = [Jt, J`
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
const Jn = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé",
  halo: "Halo",
  outline: "Contour"
}, ro = {
  auto: "Automatique",
  horizontal: "Horizontal",
  vertical: "Vertical",
  center: "Depuis le centre"
};
function Yn(i, e = !1) {
  const t = i.illumination, n = i.illumination_direction, a = i.illumination_intensity, s = typeof t == "string" && Object.hasOwn(Jn, t) ? t : e ? "none" : "horizontal", o = typeof n == "string" && Object.hasOwn(ro, n) && n !== "auto" ? n : e ? "horizontal" : "auto", r = typeof a == "number" && Number.isFinite(a) ? Math.min(100, Math.max(0, a)) : 70;
  return { effect: s, axis: o, percent: r, strength: s === "none" ? 0 : r / 100 };
}
const nt = {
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
function _n(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function Si(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const a = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (a?.startsWith("data:image/webp;base64,")) return a;
  }
  return new URL(n, import.meta.url).href;
}
function hl(i, e = []) {
  return nt[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: Si(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: Si(i, n) }
  }] : []);
}
function Mi(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function pl(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!I(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !Mi(e.mask, !0) || e.layer !== void 0 && !Mi(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function ml(i, e) {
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
function oi(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const a = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: a, color: t };
  const s = e.attributes, o = Array.isArray(s.supported_color_modes) ? s.supported_color_modes : [s.color_mode], r = o.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), c = s.brightness, l = r && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, u = o.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: a * l, color: i.dynamic && u ? ml(s, t) : t };
}
function gl(i, e) {
  const t = new Set(i.map((c) => c.entity)), n = e?.connected === !1 ? void 0 : e?.states, a = (c) => {
    const l = M(n, c)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((u) => typeof u == "string") : [];
  }, s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  function r(c) {
    const l = s.get(c);
    if (l) return l;
    const u = [c], d = new Set(u), p = /* @__PURE__ */ new Set();
    for (; u.length; ) {
      const b = u.pop(), f = a(b);
      f.length || p.add(b);
      for (const y of f)
        d.has(y) || (d.add(y), u.push(y));
    }
    d.delete(c);
    const m = { seen: d, leaves: p };
    return s.set(c, m), m;
  }
  return i.map((c) => {
    const l = M(n, c.entity);
    if (l?.state !== "on" || !a(c.entity).length) return oi(c, l);
    const { seen: u, leaves: d } = r(c.entity), p = new Set(d);
    for (const b of u)
      if (t.has(b))
        for (const f of r(b).leaves) p.delete(f);
    for (const b of p)
      o.has(b) ? p.delete(b) : o.add(b);
    if (p.size === d.size) return oi(c, l);
    let m = oi(c);
    for (const b of p) {
      const f = oi(c, M(n, b));
      f.power > m.power && (m = f);
    }
    return m;
  });
}
function D(i, e, t, n, a, s = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${a}" rx="${s}"/>`;
}
const Q = "#101426", ue = "url(#oak)", pe = "url(#cloth)", kn = "url(#sky)", Ci = (i) => D(i, 312, 10, 82, Q), Ga = Ci(352) + Ci(676) + D(335, 299, 369, 17, ue), Za = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', Ka = (i) => D(i, 253, 77, 60, pe, 14), et = (i) => Ci(i + 5) + Ci(i + 86) + D(i, 259, 100, 79, pe, 22), fl = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + D(128, 306, 74, 87, ue, 21), bl = D(385, 0, 3, 104, Q) + D(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Q}"/>`, nn = Array.from({ length: 5 }, (i, e) => D(300 + e * 58, 130, 56, 160, pe)).join(""), ri = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Q}" stroke="#637189" stroke-width="8"/>`, vl = [0, 1, 2].map((i) => D(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, ue) + D(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Q)).join(""), It = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", D(302, 228, 400, 149, pe, 34) + Ka(343) + Ka(580) + D(282, 293, 445, 83, Q, 24) + D(329, 309, 351, 35, pe, 13) + D(449, 363, 83, 55, Q) + D(382, 355, 214, 15, ue, 8)],
  cuisine: ["Cuisine", nn + D(276, 54, 347, 127, ue) + D(280, 181, 339, 4, "#ffcb81") + Za + D(245, 274, 482, 112, ue) + D(230, 268, 510, 13, "#bdb7b7") + D(325, 293, 126, 87, Q) + D(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", et(305) + et(588) + Ga + et(394) + D(485, 239, 42, 60, ue, 20) + D(496, 224, 19, 25, ue)],
  chambre: ["Chambre", D(264, 188, 358, 183, ue, 34) + D(280, 235, 152, 74, "#e1c4ab", 24) + D(447, 235, 151, 74, "#bcaeae", 24) + D(245, 286, 479, 109, pe, 27) + D(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", Ga + D(511, 233, 19, 68, Q) + D(411, 147, 222, 130, Q, 9) + D(417, 153, 210, 115, kn) + et(379) + D(368, 227, 122, 98, pe, 19)],
  bains: ["Salle de bains", nn + Za + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${pe}"/>` + D(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", nn + D(349, 203, 117, 139, "#c2cad4", 14) + D(389, 311, 98, 79, pe, 10) + D(353, 283, 229, 77, "#a4adbf", 38) + D(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", D(288, 187, 403, 202, pe) + D(271, 171, 437, 22, ue) + ri(391, 300) + ri(586, 300) + D(299, 201, 380, 22, Q) + D(479, 111, 77, 60, pe, 14)],
  garage: ["Garage", D(232, 56, 493, 335, Q) + Array.from({ length: 6 }, (i, e) => D(240, 65 + e * 50, 478, 47, pe)).join("") + ri(357, 345) + ri(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + D(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", D(311, 48, 203, 342, ue) + D(470, 211, 31, 8, "#f4c985") + D(536, 306, 159, 82, Q) + D(523, 291, 184, 20, ue)],
  couloir: ["Couloir", vl + D(398, 125, 125, 195, kn) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", D(0, 247, 800, 9, Q) + Array.from({ length: 10 }, (i, e) => D(20 + e * 80, 251, 5, 120, Q)).join("") + et(290) + et(579) + D(470, 304, 10, 95, Q) + D(409, 299, 134, 11, ue)]
}, Ja = /* @__PURE__ */ new Map();
function zn(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = Ja.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (s, o) => D(o * 47, 154 + o * 73 % 107, 49, 225, "#303653") + D(o * 47 + 13, 184 + o * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${D(0, 0, 800, 450, kn)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : D(-117, -240, 635, 611, "url(#wall)") + D(532, 0, 10, 375, Q) + D(738, 0, 14, 375, Q)}
    ${D(0, 368, 800, 83, Q)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${fl}${It[i][1]}${bl}</svg>`, a = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return Ja.set(i, a), a;
}
function co(i, e = !1) {
  if (Mi(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function yl(i) {
  if (i === void 0) return;
  if (!I(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(It, i.scene) || i.url !== void 0) || i.url !== void 0 && !co(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(nt, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${_n(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (pl(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function lo(i, e) {
  const t = i.cozy ? Si(i.cozy) : i.scene ? zn(i.scene) : i.url;
  if (!t) return g;
  const n = i.x ?? 50, a = i.y ?? 50;
  return pt(t, h`<div class="scene" aria-hidden="true" style=${B({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${B({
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
    return h`<div class="emitter" data-kind=${s.layer ? "layer" : s.mask ? "mask" : "halo"}
          style=${B({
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
const $l = J`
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
`, wl = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, xl = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function Z(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function ge(i) {
  return Z(i) && i?.mode !== "console";
}
function uo(i, e) {
  if (!I(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(wl, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(xl, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Ge = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, ho = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, po = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, fe = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, Se = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function ft(i) {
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
function _l(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, a, s, o] of [
    [e, ho, fe, "Éclairages"],
    [t, po, Se, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!I(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(a)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (n.readings !== void 0) {
        if (!I(n.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [r, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(s, r)) throw new Error(`Information inconnue : ${r}.`);
          uo(c, r);
        }
      }
    }
  if (I(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !dt("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !dt("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (I(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !dt("climate", t.entity) || t.modes !== void 0 && (!I(t.modes) || Object.entries(t.modes).some(
    ([n, a]) => !Object.hasOwn(Ge, n) || typeof a != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
function _e(i) {
  return typeof i == "string" && /^light\.[a-z0-9_]+$/.test(i);
}
function mo(i, e) {
  const t = M(i?.entities, e), n = M(i?.states, e)?.attributes.entity_id;
  return t?.platform === "group" || Array.isArray(n) && n.some((a) => _e(a) && a !== e);
}
function kl(i) {
  if (i !== void 0 && (!I(i) || i.primary !== void 0 && !_e(i.primary) || i.collective !== void 0 && typeof i.collective != "boolean" || i.secondary !== void 0 && (!Array.isArray(i.secondary) || !i.secondary.every(_e)) || i.layout !== void 0 && i.layout !== "horizontal" && i.layout !== "vertical" || i.arrangement !== void 0 && i.arrangement !== "line" && i.arrangement !== "stack" || i.global_glow !== void 0 && typeof i.global_glow != "boolean" || i.legacy_standard !== void 0 && typeof i.legacy_standard != "boolean"))
    throw new Error("Réglages invalides : mode Éclairage.");
}
function Xn(i) {
  const e = i.lighting_mode?.primary, t = [...new Set(i.lighting_mode?.secondary)].filter((n) => n !== e);
  return { primary: e, secondary: t };
}
function go(i, e) {
  const t = i?.connected === !1 ? void 0 : i?.states, n = /* @__PURE__ */ new Set();
  let a = !1;
  for (const r of e) {
    const c = M(t, r)?.state;
    c !== "on" && c !== "off" || (n.add(r), a ||= c === "on");
  }
  for (const r of n) {
    const c = /* @__PURE__ */ new Set([r]), l = [r];
    for (; l.length; ) {
      const u = M(t, l.pop())?.attributes.entity_id;
      if (Array.isArray(u))
        for (const d of u)
          !_e(d) || c.has(d) || (c.add(d), n.delete(d), l.push(d));
    }
  }
  const s = a ? "turn_off" : "turn_on", o = n.size > 0 && !!(i?.callService && (!i.services || M(i.services.light, s)));
  return { on: a, service: s, actionable: o, targets: [...n] };
}
const Wt = "noctis-room-card", Ya = `custom:${Wt}`, An = "noctis-room-card-editor", me = [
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
], fo = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, bo = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, vo = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, Vt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, zl = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, at = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Vt.garage
};
function Qn(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const st = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, Al = me.filter((i) => "coverClasses" in i);
function yo(i) {
  return Al.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function Sn(i) {
  return i === "doors" || i === "windows";
}
const Xa = Object.keys(st);
function Mn(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...Xa.slice(0, -2), "lighting", "climate"] : Xa;
  return [...t, ...n.filter((a) => !t.includes(a))];
}
function Ae(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function mi(i) {
  return Ae(i) === "immersive" || i.mode === "standard" && !i.lighting_mode?.legacy_standard || !!i.band || !!i.room_icon || !!i.climate?.display || ft(i.climate ?? {}).explicit || !!i.history?.style && i.history.style !== "off" || !!i.indicator_order?.length || i.climate?.hide_icon_when_off === !0 || Object.values(i.metrics ?? {}).some((e) => e.mode === "console");
}
function ot(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Cn = "auto", Sl = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function Xt(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function $o(i) {
  if (!I(i) || i.type !== Ya)
    throw new Error(`Type de carte attendu : ${Ya}.`);
  if (ic(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const t of ["name", "area", "area_icon", "ambient_device"])
    if (i[t] != null && typeof i[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(fo, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const t of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...me.map(({ field: n }) => n)])
    if (i[t] !== void 0 && typeof i[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!I(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const t of me) {
      const n = i.metrics[t.key];
      if (n === void 0) continue;
      if (!I(n)) throw new Error(`Réglages invalides : ${t.label}.`);
      if (uo(n, t.label), n.opening_icon !== void 0 && (t.key !== "doors" && t.key !== "windows" || typeof n.opening_icon != "string" || !Object.hasOwn(Vt, n.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${t.label}.`);
      if (n.opening_visibility !== void 0 && (!("coverClasses" in t) || typeof n.opening_visibility != "string" || !Object.hasOwn(zl, n.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${t.label}.`);
      if (n.active_only !== void 0 && (t.key !== "presence" || typeof n.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (n.show_trend !== void 0 && (t.key !== "temperature" || typeof n.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${t.label}.`);
      if (wo(t) && n.precision !== void 0 && (typeof n.precision != "number" || !Number.isInteger(n.precision) || n.precision < 0 || n.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = n.entities;
      if (a !== void 0 && (!Array.isArray(a) || t.domain === "sensor" && a.length > 1 || a.some((s) => typeof s != "string" || !Sl.test(s) || !Xt(t, s))))
        throw new Error(`Sélection d’entités invalide : ${t.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!I(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const t = /* @__PURE__ */ new Set();
      for (const n of e.items) {
        if (!I(n) || !Qn(n.entity) || t.has(n.entity) || n.type !== void 0 && (typeof n.type != "string" || n.type !== "auto" && n.type !== "custom" && !Object.hasOwn(at, n.type)) || n.visibility !== void 0 && n.visibility !== "always" && n.visibility !== "open" || n.legacy_group !== void 0 && n.legacy_group !== "doors" && n.legacy_group !== "windows" || [n.icon, n.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        t.add(n.entity);
      }
    }
  }
  if (_l(i), kl(i.lighting_mode), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((t) => typeof t != "string" || !Object.hasOwn(st, t)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive" && i.mode !== "lighting")
    throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(bo, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(vo, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(Jn, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (yl(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
}
function Ml(i) {
  $o(i);
  const e = { ...i };
  e.history?.style === "wave" && (e.history = { ...e.history, style: "fine" });
  const t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), i.name == null && delete e.name, i.area == null && delete e.area, i.area_icon == null && delete e.area_icon, e;
}
function wo(i) {
  return i.key === "temperature";
}
function Cl(i) {
  return me.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return gi(i, e) && Z(t) && t?.opening_visibility !== "hidden";
  });
}
function Qa(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function gi(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const xo = /* @__PURE__ */ Symbol.for(""), Tl = (i) => {
  if (i?.r === xo) return i?._$litStatic$;
}, es = (i, ...e) => ({ _$litStatic$: e.reduce((t, n, a) => t + ((s) => {
  if (s._$litStatic$ !== void 0) return s._$litStatic$;
  throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`);
})(n) + i[a + 1], i[0]), r: xo }), ts = /* @__PURE__ */ new Map(), El = (i) => (e, ...t) => {
  const n = t.length;
  let a, s;
  const o = [], r = [];
  let c, l = 0, u = !1;
  for (; l < n; ) {
    for (c = e[l]; l < n && (s = t[l], (a = Tl(s)) !== void 0); ) c += a + e[++l], u = !0;
    l !== n && r.push(s), o.push(c), l++;
  }
  if (l === n && o.push(e[n]), u) {
    const d = o.join("$$lit$$");
    (e = ts.get(d)) === void 0 && (o.raw = o, ts.set(d, e = o)), t = r;
  }
  return i(e, ...t);
}, Ol = El(h);
const is = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let a = e; a <= t; a++) n.set(i[a], a);
  return n;
}, Ce = Ni(class extends Ii {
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
    const a = br(i), { values: s, keys: o } = this.dt(e, t, n);
    if (!Array.isArray(a)) return this.ut = o, s;
    const r = this.ut ??= [], c = [];
    let l, u, d = 0, p = a.length - 1, m = 0, b = s.length - 1;
    for (; d <= p && m <= b; ) if (a[d] === null) d++;
    else if (a[p] === null) p--;
    else if (r[d] === o[m]) c[m] = Re(a[d], s[m]), d++, m++;
    else if (r[p] === o[b]) c[b] = Re(a[p], s[b]), p--, b--;
    else if (r[d] === o[b]) c[b] = Re(a[d], s[b]), _t(i, c[b + 1], a[d]), d++, b--;
    else if (r[p] === o[m]) c[m] = Re(a[p], s[m]), _t(i, a[d], a[p]), p--, m++;
    else if (l === void 0 && (l = is(o, m, b), u = is(r, d, p)), l.has(r[d])) if (l.has(r[p])) {
      const f = u.get(o[m]), y = f !== void 0 ? a[f] : null;
      if (y === null) {
        const x = _t(i, a[d]);
        Re(x, s[m]), c[m] = x;
      } else c[m] = Re(y, s[m]), _t(i, a[d], y), a[f] = null;
      m++;
    } else Ui(a[p]), p--;
    else Ui(a[d]), d++;
    for (; m <= b; ) {
      const f = _t(i, c[b + 1]);
      Re(f, s[m]), c[m++] = f;
    }
    for (; d <= p; ) {
      const f = a[d++];
      f !== null && Ui(f);
    }
    return this.ut = o, Un(i, c), le;
  }
});
function ql(i) {
  return i >= 225 && i < 410;
}
function ea(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const _o = 54;
function Nl(i, e, t, n = 56, a = 8) {
  const s = (c) => Math.max(2, Math.round((c + a) / (n + a))) * (n + a) - a, o = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: s(o ? (i - ea(i)) / e : i / e + (t === "overlay" ? 0 : _o)), side: o };
}
function ns(i, e, t, n) {
  const { width: a, height: s } = i, o = a >= 148 && s >= 100 && (e === "side" || e === "auto" && s > a * 1.35), r = n && (e === "overlay" || !o && s < 114), c = o ? ea(a) : a, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, s) - 44) / 2))), u = Math.max(0, c - 2 * l), d = 47, p = !o && !n, m = o ? Math.floor((s - 2 * l + 3) / d) : Math.max(1, Math.min(2, Math.floor((s * (n ? 0.4 : 1) - (p ? 0 : 2 * l) + 3) / d))), b = t.reduce((S, E) => S + (E.preferred ?? E.width) + 3, -3), f = !o && !n && m > 1 && ql(a) && t.length > 1 && b > u, y = /* @__PURE__ */ new Map(), x = () => {
    const S = [[]];
    let E = u;
    for (const { key: C } of t) {
      const N = y.get(C);
      if (N === void 0) continue;
      const O = S.at(-1);
      (E < N || o && O.length || f && O[0] === "title") && (S.push([]), E = u), S.at(-1).push(C), E -= N + 3;
    }
    return S;
  }, $ = [...t].sort((S, E) => S.priority - E.priority);
  for (const { key: S, minimum: E } of $)
    S !== "more" && E > u || (y.set(S, Math.min(E, u)), x().length > m && y.delete(S));
  const z = x().length;
  for (const { key: S, width: E, alternatives: C } of $) {
    const N = y.get(S);
    if (N !== void 0) {
      for (const O of C ?? [E])
        if (!(O > u)) {
          if (y.set(S, O), x().length <= z) break;
          y.set(S, N);
        }
    }
  }
  const _ = $.find((S) => S.fallback);
  !y.size && _ && u > 0 && y.set(_.key, u);
  const w = y.size ? x() : [], A = w.length * d - 3, v = p ? Math.max(0, Math.min(l, Math.floor((s - A) / 2))) : l, k = w.length ? o ? c : Math.min(s, A + v * 2) : 0;
  return { rows: w, widths: y, side: o, overlay: r, padding: l, blockPadding: v, size: k };
}
const Il = J`
  .art { position:absolute; inset:0 }
  :is(.content,.band) { ${Ns} }
  :host([noctis-light-theme]) :is(.content,.band:not([data-immersive]),.band[data-faint-background]) {
    ${Is}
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
`, ie = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function Dl({ width: i, height: e }, t, n, a, s) {
  const { padding: o, gap: r, titleHeight: c, areaHeight: l, metricHeight: u } = ie, d = i - 2 * o, p = e - 2 * o, m = Math.max(0, Math.floor((p + r) / (u + r))), b = n === "vertical" || n === "manual", f = (x) => {
    const $ = (d - (x - 1) * r) / x, z = t.flatMap(({ widths: C }, N) => {
      const O = C.findIndex((T) => T <= $);
      return O < 0 ? [] : [{ index: N, variant: O }];
    }).slice(0, x * m), _ = Math.min(x, Math.max(1, z.length)), w = Math.ceil(z.length / _);
    let A = p - w * u - Math.max(0, w - 1) * r;
    const v = c + (z.length ? r : 0), k = a && d >= 28 && A >= v;
    k && (A -= v);
    const S = l + (k || z.length ? r : 0), E = s && d >= 28 && A >= S;
    return {
      columns: _,
      visible: z,
      showTitle: k,
      showArea: E,
      degradation: z.reduce((C, { variant: N }) => C + N, 0)
    };
  };
  let y = f(1);
  for (let x = 2; x <= t.length; x++) {
    const $ = f(x), z = $.visible.length - y.visible.length, _ = Number($.showTitle) - Number(y.showTitle), w = ($.columns - y.columns) * (b ? -1 : 1), A = y.degradation - $.degradation;
    (z || _ || (n === "auto" ? A || w : w || A) || Number($.showArea) - Number(y.showArea)) > 0 && (y = $);
  }
  return y;
}
function ze(i, e = !1, t = "", n = !1, a) {
  const s = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/), o = i.value ? h`<bdi class="value">${s ? h`${s[1]}<span class="measure-unit">${s[2]}</span>` : i.value}</bdi>` : g;
  return h`
    ${i.icon ? h`
      <span class="icon">
        ${e ? g : h`
          ${i.icon === "noctis:roof-open" || i.icon === "noctis:roof-closed" ? h`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${i.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${i.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : h`<ha-icon .icon=${i.icon}></ha-icon>`}
          ${i.statusIcon ? h`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : g}
        `}
      </span>
    ` : g}
    ${i.label ? h`<span class="label">${i.label}${i.value ? t : ""}</span>` : g}
    ${a && i.value ? h`<span class="value-with-trend">${o}${a}</span>` : o}
    ${i.kind === "icon" && !i.value ? a : g}
  `;
}
function Ti(i, e, t, n = !1) {
  const a = t?.content ?? "text", s = t?.mode === "console" ? "full" : t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (!Z(t)) return [];
  if (s === "symbol") return [{ kind: "icon", ...o }];
  if (s === "value")
    return an(e, n);
  if (s === "icon" || a === "icon") {
    if (i.domain === "sensor") {
      const d = an(e, n);
      return [...d.map((p) => ({ ...p, ...o })), ...d];
    }
    return [{ kind: "icon", ...o }];
  }
  const r = [], c = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  a === "both" && s !== "compact" && r.push({ ...c, ...o }), s === "full" && r.push(c), a === "both" && r.push({ ...l, ...o }), s === "auto" && r.push(c), r.push(l);
  const u = an(e, n);
  return a === "both" && i.domain === "sensor" && r.push(...u.map((d) => ({ ...d, ...o }))), r.push(...u), a === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...o }), r;
}
function an(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const as = /* @__PURE__ */ new WeakMap();
function yt(i, e) {
  const t = i?.entities;
  if (!t || !e || !M(i.areas, e)) return [];
  let n = as.get(t);
  if (!n || n.devices !== i.devices) {
    const a = /* @__PURE__ */ new Map();
    for (const s of Object.keys(t).sort()) {
      const o = t[s];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(s)) continue;
      const r = o.area_id || M(i.devices, o.device_id)?.area_id;
      if (!r) continue;
      const c = a.get(r);
      c ? c.push(s) : a.set(r, [s]);
    }
    n = { devices: i.devices, ids: a }, as.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function fi(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of yt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const a = M(i?.states, n), s = a?.attributes.device_class;
    typeof s == "string" && s ? t.set(n, s) : V(a) === void 0 && t.set(n, void 0);
  }
  return t;
}
function Pl(i, e, t) {
  return Xt(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((a) => a === t) : !1;
}
function ko(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && Xt(i, t));
}
function Fi(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!Pl(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const a = n.unit_of_measurement;
    return !a || (i.key === "humidity" ? a === "%" : ["°C", "°F", "K"].includes(String(a)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((a) => a === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function Ei(i, e, t) {
  const n = yt(i, e).filter((s) => s.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const a = M(i?.states, n[0]);
  return a && Fi(t, n[0], a) ? n : [];
}
function Tn(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && Xt(i, t) ? t : void 0;
}
function ci(i, e, t) {
  const n = new Set(yt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([a, s]) => {
    if (!s || !(typeof e != "string" ? Xt(e, a) : e === "opening" ? Qn(a) : e === "zone" ? /^(light|binary_sensor)\./.test(a) : a.startsWith(`${e}.`))) return [];
    const o = s.attributes.friendly_name;
    return [{
      id: a,
      label: typeof o == "string" && o !== a ? `${o} (${a})` : a,
      local: n.has(a),
      matching: e === "opening" ? zo(i, a, s) : Fi(e, a, s)
    }];
  }).sort((a, s) => Number(s.local) - Number(a.local) || a.label.localeCompare(s.label));
}
const ss = /* @__PURE__ */ new WeakMap();
function zo(i, e, t) {
  const n = i?.connection ?? i?.entities, a = n && (ss.get(n) ?? /* @__PURE__ */ new Set());
  return t && Fi("opening", e, t) ? (a && n && (a.add(e), ss.set(n, a)), !0) : typeof t?.attributes.device_class == "string" || V(t) !== void 0 ? (a?.delete(e), !1) : a?.has(e) ?? !1;
}
function Ao(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (yo(e).length) return [];
  const t = So(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function So(i, e) {
  return yt(i, e).filter((t) => Qn(t) && zo(i, t, M(i?.states, t)));
}
function Mo(i, e, t, n) {
  const a = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${a} ${n}` : a;
}
function jl(i, e, t) {
  const n = V(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const a = e.attributes.unit_of_measurement;
  return t !== void 0 ? Mo(i, Number(n), t, a) : i?.formatEntityState?.(e) || (typeof a == "string" && a ? `${n} ${a}` : n);
}
function Co(i, e) {
  const t = V(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Ll(i, e) {
  const t = M(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, a = n ? Co(e.entity, t) : void 0, s = n ? a === !0 ? "open" : a === !1 ? "closed" : "unknown" : "unavailable", o = t?.attributes.device_class, r = o === "window" ? at.window : o === "garage" || o === "garage_door" ? at.garage : at.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? at[e.type] : r, l = s === "unknown" ? "mdi:help-circle-outline" : s === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[s] : s === "open" && e.open_icon?.trim() || e.icon?.trim() || r[s], u = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, d = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[s];
  return { status: s, icon: l, label: u, description: d };
}
function En(i, e, t, n, a, s) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, c = t?.entities ?? Array.from(a).filter(([z, _]) => {
    if (_ === void 0) return !1;
    const w = M(i?.states, z);
    return w && Fi(e, z, w);
  }).map(([z]) => z), l = Tn(e, n), u = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), d = u.map((z) => M(i?.states, z)), p = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [z, _] of d.entries()) {
      const w = jl(i, _, wo(e) ? t?.precision ?? 1 : void 0);
      if (w !== void 0)
        return s?.push(u[z]), r ? { value: w, compactValue: w, icon: p || e.icon, unavailable: !1 } : o;
    }
    return u.length && s?.push(u[0]), o;
  }
  const m = u.map((z, _) => Co(z, d[_]));
  s?.push(...u);
  const b = m.includes(!0), f = "coverClasses" in e, y = t?.opening_icon ? Vt[t.opening_icon] : void 0, x = !t?.entities && !l && ko(e, a);
  if (!r || !b && (x || !m.length || m.includes(void 0))) {
    const z = f && !x && r && d.length > 0 && d.every((A) => A && A.state !== "unavailable"), _ = f ? {
      ...o,
      opening: z ? "unknown" : "unavailable",
      ...z ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : o, w = y?.closed ?? p;
    return w ? { ..._, icon: w, statusIcon: _.icon } : _;
  }
  const $ = b ? y?.open ?? e.icon : y?.closed ?? e.inactiveIcon;
  return {
    value: b ? e.active : e.inactive,
    compactValue: b ? e.compactActive : e.compactInactive,
    icon: y ? $ : p || $,
    statusIcon: !y && p ? $ : void 0,
    unavailable: !1,
    active: b,
    opening: f ? b ? "open" : "closed" : void 0
  };
}
function We(i, e, t, n, a = n, s) {
  if (!Z(t)) return;
  const o = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: a,
    icon: o || s || e.icon,
    statusIcon: o ? s : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (o || e === Se.mode ? "both" : "text") }, [u] = Ti(r, c, l), [d] = !t?.mode || t.mode === "auto" ? Ti(r, c, { ...l, mode: "compact" }) : [u], p = e === Se.mode ? "mode" : e === Se.target_temperature ? "setpoint" : e === Se.current_temperature ? "equipment-temperature" : e === fe.power ? "power" : e === fe.brightness ? "brightness" : e === fe.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: p,
    inline: ge(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: u,
    narrow: d,
    powerIcon: e === fe.power && !o && !t?.content && (!t?.mode || t.mode === "auto") ? s : void 0
  });
}
const Rl = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], ta = ["hs", "xy", "rgb", "rgbw", "rgbww"], li = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Fl = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function To(i) {
  return M(Fl, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function ae(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function Eo(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function Oo(i, e, t, n, a, s) {
  const o = ae(n), r = ae(a);
  if (o === void 0 || r === void 0 || r < o) return;
  const c = ae(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= o && c <= r ? c : void 0, min: o, max: r, step: s };
}
function On(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function os(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function Hl(i, e) {
  const t = String(i.attributes.color_mode), n = On(e), a = On(i.attributes.rgb_color);
  if (i.state !== "on" || !ta.includes(t) || !n || !a) return !1;
  const s = t === "hs" || t === "xy", o = (l) => s ? Math.max(...l) / 255 : 1, r = o(a), c = o(n);
  return r > 0 && c > 0 && a.every(
    (l, u) => Math.abs(l / r - n[u] / c) <= 2
  );
}
function Ul(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Ge, i) ? Ge[i] : i;
}
function ia(i, e, t) {
  const n = t.global_entity, a = Ei(i, e, "light").filter((o) => o !== n), s = [...new Set(t.entities ?? (a.length === 1 ? a : []))].filter((o) => o !== n && dt("light", o)).map((o) => ({ id: o, global: !1 }));
  return dt("light", n) && s.unshift({ id: n, global: !0 }), s;
}
function qo(i) {
  const e = Eo(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Rl.includes(t)),
      show_color: e.some((t) => ta.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function No(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? Eo(i.attributes.hvac_modes) : void 0, t = ae(i?.attributes.supported_features), n = (a) => t === void 0 ? void 0 : !!(t & a);
  return {
    modes: e,
    single: n(li.targetTemperature),
    range: n(li.targetRange),
    on: n(li.turnOn),
    off: n(li.turnOff)
  };
}
function Bl(i, e, t) {
  const n = e.attributes, a = qo(e), s = e.state === "on", o = s ? "Allumé" : "Éteint", r = i.readings?.power;
  if (Z(r) && (t.power = s ? "on" : "off"), t.compactIcon = r?.icon && ge(r) ? r.icon : s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", s && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), We(
    t,
    fe.power,
    r,
    o,
    o,
    s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const c = Z(r) ? [s ? "off" : "on"] : ["on", "off"];
    for (const l of c)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (u) => u.state === l
      });
  }
  if (a?.show_brightness) {
    const c = ae(n.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (ge(i.readings?.brightness) && (t.compactValue = `${l}%`), We(t, fe.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: Z(i.readings?.brightness) ? l : void 0
      }],
      confirmed: (u, d) => u.state === "on" && typeof d.brightness_pct == "number" && Math.abs((ae(u.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (a?.show_color) {
    const c = ta.includes(String(n.color_mode)) ? On(n.rgb_color) : void 0;
    e.state === "on" && c && We(t, fe.color, i.readings?.color, os(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && Z(i.readings?.color) ? os(c) : void 0
      }],
      confirmed: (l, u) => Hl(l, u.rgb_color)
    });
  }
  if (a?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? ae(n.color_temp_kelvin) : void 0, l = Oo(
      "color_temp_kelvin",
      "Température de couleur (K)",
      Z(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && We(t, fe.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (u, d) => u.state === "on" && u.attributes.color_mode === "color_temp" && u.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function Wl(i, e, t, n, a) {
  const s = n.attributes, o = ft(e), r = No(n), c = r.modes ?? [], l = r.range && (!r.single || n.state === "heat_cool" || ae(s.temperature) === void 0 && ae(s.target_temp_low) !== void 0 && ae(s.target_temp_high) !== void 0), u = r.single && n.state !== "heat_cool" && !l, d = typeof s.temperature_unit == "string" ? s.temperature_unit : i?.config?.unit_system?.temperature, p = (f) => {
    const y = ae(s[f]);
    return y === void 0 ? "Indisponible" : Mo(i, y, t, d);
  }, m = e.show_mode !== !1 && Z(e.readings?.mode), b = e.show_target_temperature !== !1 && Z(e.readings?.target_temperature);
  if (m || e.display || o.explicit) {
    const f = Ul(n.state), [y, x] = To(n.state), $ = n.state !== "off" ? y : c.includes("heat_cool") || c.includes("cool") && c.includes("heat") ? "mdi:sun-snowflake" : c.includes("cool") ? "mdi:snowflake" : c.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    a.bandMode = { key: n.state, label: f, color: x }, a.compactIcon = e.readings?.mode?.icon || $, m && (a.mode = a.bandMode, We(a, Se.mode, e.readings?.mode, f, f, $));
  }
  if (e.show_current_temperature !== !1 && We(a, Se.current_temperature, e.readings?.current_temperature, p("current_temperature")), (b || o.band_targets) && (l || u)) {
    const f = o.explicit || e.display ? o.band_targets : ge(e.readings?.target_temperature);
    f && n.state !== "off" && !l && ae(s.temperature) !== void 0 && (a.compactValue = p("temperature").replace(/\s/g, "")), f && n.state !== "off" && l && ae(s.target_temp_low) !== void 0 && ae(s.target_temp_high) !== void 0 && (a.compactRange = [p("target_temp_low").replace(/\s/g, ""), p("target_temp_high").replace(/\s/g, "")]), b && We(a, Se.target_temperature, e.readings?.target_temperature, l ? `${p("target_temp_low")} – ${p("target_temp_high")}` : p("temperature"));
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
  for (const [f, y] of Object.entries(Ge))
    !c.includes(f) || e.modes?.[f] === !1 || a.commands.push({
      key: `mode_${f}`,
      label: y,
      service: "set_hvac_mode",
      data: { hvac_mode: f },
      pressed: m ? n.state === f : void 0,
      confirmed: (x) => x.state === f
    });
  if (e.show_setpoint !== !1 && (l || u)) {
    const f = ae(s.target_temp_step), x = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: $, label: z }) => Oo(
      $,
      d ? `${z} (${d})` : z,
      b ? s[$] : void 0,
      s.min_temp,
      s.max_temp,
      f !== void 0 && f > 0 ? f : "any"
    ));
    x.every(($) => $ !== void 0) && a.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: x.map(($) => ({ ...$, unit: d })),
      mode: n.state,
      confirmed: ($, z) => $.state === n.state && x.every(({ key: _ }) => Math.abs((ae($.attributes[_]) ?? 1 / 0) - Number(z[_])) < 1e-6)
    });
  }
}
function qn(i, e, t = !1) {
  const n = [], a = (l, u, d = !1) => {
    const p = M(i?.states, u), m = i?.connected !== !1 && V(p) !== void 0 && (l !== "light" || p?.state === "on" || p?.state === "off"), b = p?.attributes.friendly_name, f = typeof b == "string" && b.trim() ? b : u, y = {
      id: u,
      domain: l,
      label: d ? `Éclairage global : ${f}` : f,
      available: m,
      readings: [],
      commands: []
    };
    m && p && (l === "light" && s && Bl(s, p, y), l === "climate" && o && Wl(i, o, e.metrics?.temperature?.precision ?? 1, p, y), (l === "light" ? s : o)?.enabled === !1 && (y.commands = [])), (!m || y.readings.length || y.commands.length || t && (d || l === "climate")) && n.push(y);
  }, { lighting: s, climate: o } = e;
  if (s && (s.enabled !== !1 || s.information) && Object.keys(fe).some((l) => s[`show_${l}`] !== !1 || Z(s.readings?.[l])))
    for (const { id: l, global: u } of ia(i, e.area, s)) a("light", l, u);
  const r = o?.auto_entity ? Ei(i, e.area, "climate") : [], c = o?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (o && (o.enabled !== !1 || o.information) && dt("climate", c)) {
    const l = [
      o.show_mode !== !1 && Z(o.readings?.mode),
      o.show_current_temperature !== !1 && Z(o.readings?.current_temperature),
      o.show_target_temperature !== !1 && Z(o.readings?.target_temperature),
      o.show_setpoint,
      o.show_turn_on,
      o.show_turn_off
    ];
    (ft(o).explicit || l.some((u) => u !== !1) || Object.keys(Ge).some((u) => o.modes?.[u] !== !1)) && a("climate", c);
  }
  return n;
}
function Io(i, e, t) {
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
function rs(i, e) {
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
  if (t.has(e.field)) return Io(i, t, n);
}
function Nn(i, e, t, n, a) {
  return h`<select class="room-detail-picker" aria-label=${e} title=${e} ?disabled=${n}
    data-band-focus=${a ?? g}
    @change=${(s) => {
    s.stopPropagation();
    const o = s.currentTarget, r = o.value;
    o.value = "", i.some((c) => c.id === r) && t(r);
  }}>
    <option value="" selected disabled>Choisir une entité</option>
    ${i.map(({ id: s, label: o }) => h`<option value=${s}>${o === s ? o : `${o} · ${s}`}</option>`)}
  </select>`;
}
function Dt(i, e, t, n, a, s, o = e, r) {
  return i.length > 1 ? h`<span class=${`${a} room-detail-choice`} title=${o}>
    <span aria-hidden="true">${s}</span>${Nn(i, e, t, n, r)}
  </span>` : h`<button type="button" class=${a} aria-label=${e} title=${o}
    data-band-focus=${r ?? g}
    ?disabled=${n || !i.length} @click=${(c) => {
    c.stopPropagation(), c.detail <= 1 && i[0] && t(i[0].id);
  }}>${s}</button>`;
}
const Vl = J`
  .room-detail-choice { position:relative; cursor:pointer }
  .room-detail-choice > [aria-hidden=true] { min-width:0; display:contents }
  select.room-detail-picker {
    opacity:0; cursor:pointer; position:absolute; inset:0; width:100%; height:100%; z-index:2;
  }
  .room-detail-choice:has(.room-detail-picker:focus-visible) {
    outline:2px solid var(--noctis-focus); outline-offset:-2px;
  }
`, Gl = 12e3, Zl = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function cs(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && M(
    M(i.services, e),
    t
  ));
}
class Kl {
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
      const a = M(e.states, t);
      !a || V(a) === void 0 || (n.command.mode !== void 0 && a.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(a, n.data) && this.finish(t, n, "État confirmé."));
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
    const c = s(), l = qn(c, a).find((y) => y.id === t), u = l?.commands.find((y) => y.key === n);
    if (!l || !u || u.pressed || !c?.callService || !cs(c, l.domain, u.service)) return;
    const d = e.currentTarget.closest(".command");
    if (u.mode !== void 0 && !r && d?.getAttribute("data-mode") !== u.mode) return;
    const p = d?.querySelectorAll("input") ?? [], m = r ? rs(u, r) : Io(u, new Map(Array.from(p, ({ name: y, value: x }) => [y, x])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const b = M(c.states, t);
    if (b && u.confirmed(b, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const f = {
      command: u,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, f, "État non confirmé dans le délai prévu."), Gl)
    };
    this.pending.set(t, f), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, u.service, m, { entity_id: t }, !1), this.pending.get(t) !== f) return;
      f.acknowledged = !0, f.uncertain ? this.finish(t, f, f.uncertain) : this.updateStates(s());
    } catch (y) {
      const x = I(y) && ["unauthorized", "forbidden", "permission_denied"].includes(String(y.code));
      this.finish(t, f, x ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, n, a) {
    const { id: s, label: o } = e, r = this.pending.has(s), c = (d) => a(d, s, t.key), l = `${t.label} — ${o}`;
    if (!t.fields) {
      const d = e.domain === "climate" && t.key !== "on" ? To(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return h`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${d ? `--mode-accent:${d[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${r || t.pressed ? "true" : g}
        ?disabled=${n} @click=${c}>
        <ha-icon aria-hidden="true" .icon=${d?.[0] ?? `mdi:${Zl[t.key] ?? "tune"}`}></ha-icon>
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return h`<div class="command swatches">
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${Y(u.value ?? "#000000")}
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
      return h`<label class="command slider">
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${p ? le : Y(String(u.value ?? u.min - 1))}
          aria-valuetext=${p ? le : u.value === void 0 ? Y("À régler") : g}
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
    return t.fields.every((d) => d.type === "number" && d.value !== void 0) ? h`<div class="setpoints">${Ce(t.fields, (d) => `${t.mode}:${d.key}`, (d) => {
      if (d.type !== "number" || d.value === void 0) return g;
      const p = d.value, m = d.key === "target_temp_low" ? "heat" : d.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = (f) => {
        const y = { field: d.key, mode: t.mode, displayed: p, direction: f }, x = `${f > 0 ? "Augmenter" : "Diminuer"} la ${d.label.toLowerCase()} — ${o}`, $ = r || !rs(t, y);
        return h`<button type="button" aria-label=${x} title=${x} aria-disabled=${String(n || $)}
            @click=${(z) => {
          !n && !$ && a(z, s, t.key, y);
        }}>
            ${f > 0 ? "+" : "−"}</button>`;
      };
      return h`<div class="setpoint" data-tone=${m}>
          <div class="stepper">${b(-1)}<b title=${d.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(p)}°
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : h`<div class="command target" data-mode=${t.mode ?? g}>
      ${t.fields.map((d) => d.type === "number" ? h`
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
    const l = Math.max(1, Math.floor((a + 4) / 328)), u = Math.max(1, Math.floor((s + 1) / 42)), d = l * u, p = e.slice(0, d);
    d > 1 && e.length > d && e.at(-1)?.domain === "climate" && (p[d - 1] = e[e.length - 1]);
    const m = (a + 4) / Math.max(1, Math.min(l, p.length)) - 4, b = (x) => {
      const { id: $, label: z, commands: _ } = x, w = t ? "" : this.messages.get($), A = z.startsWith("Éclairage global : ") ? "Éclairage" : z === o ? x.domain === "light" ? "Lumière" : "Climat" : z, v = x === p.at(-1) && e.length > d ? e : [x];
      let k = m - 130;
      const S = [..._].sort((E, C) => +(C.key === "temperature") - +(E.key === "temperature")).filter(({ key: E }) => {
        if (E === "range" || E === "color_temperature") return !1;
        const C = E === "brightness" ? 90 : E === "temperature" ? 128 : 36;
        return k < C ? !1 : (k -= C, !0);
      });
      return h`<section class="equipment-item" aria-label=${z}
        style=${x.mode ? `--hvac:${x.mode.color}` : g}>
        <div class="caption">
          ${c ? h`<strong title=${z}>${A}</strong>` : Dt(
        v,
        v.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${z}`,
        this.openDetails,
        t,
        "caption-link",
        A
      )}
          ${x.available ? x.readings.filter((E) => E.inline).slice(0, 1).map(({ narrow: E, description: C, powerIcon: N }) => h`
               <span ?data-power=${!!N} ?data-hvac-reading=${!!x.mode}
                 title=${C} aria-label=${C}>${N ? h`
                <ha-icon aria-hidden="true" .icon=${N} ?data-lit=${N === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${C}</span>` : ze(E)}</span>`) : "Indisponible"}
        </div>
        ${Ce(S, ({ key: E, mode: C }) => `${E}:${C}`, (E) => this.command(
        x,
        E,
        t || !cs(n, x.domain, E.service),
        r
      ))}
        <span role="status" class="sr-only">${w ?? ""}</span>
        ${c ? f(x, v) : g}
      </section>`;
    }, f = (x, $) => Dt(
      $,
      $.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${x.label}`,
      this.openDetails,
      t,
      c ? "more" : "caption-link",
      c ? $.length > 1 && e.length > d ? h`<b>+${e.length - d}</b>` : h`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails",
      t ? "Détails" : this.messages.get(x.id) ?? "Détails"
    ), y = m < 134 || s < 38;
    return h`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
        style=${`--tracks:${y ? 1 : Math.min(l, p.length)}`}>
      ${y ? f(p[0], e) : Ce(p, ({ id: x }) => x, b)}
    </div>`;
  }
}
const Jl = J`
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
`, Do = "#ffd8a4";
function Po({ attributes: i }, e = Do) {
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
function Yl(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  function o(d) {
    const p = M(n, d)?.attributes.entity_id;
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
    const p = M(n, d);
    if (!p) return;
    const m = o(d), b = m.filter((f) => ["on", "off"].includes(M(n, f)?.state ?? ""));
    if (b.length && (b.length === m.length || p.state !== "on")) b.forEach(c);
    else if (p.state === "on") {
      t.set(d, p);
      for (const f of m) r(f, d);
    }
  }
  e.forEach(c);
  let l = 0;
  const u = /* @__PURE__ */ new Set();
  for (const [d, p] of t) {
    if (s.has(d)) continue;
    const { brightness: m, color_mode: b, supported_color_modes: f } = p.attributes, x = !(b === "onoff" || Array.isArray(f) && f.length === 1 && f[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, x), x > 0 && u.add(Po(p));
  }
  return { power: l, color: u.size === 1 ? [...u][0] : Do };
}
const Xl = J`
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
    background:radial-gradient(ellipse closest-side at center,color-mix(in srgb,currentColor 27%,transparent),transparent);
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
`, In = "var(--noctis-focus)", Ql = 500, Dn = "collective";
function jo(i) {
  if (i.preview || i.editMode) return !0;
  for (let e = i.parentNode; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function di(i, e) {
  const t = M(i?.entities, e), n = M(i?.states, e), a = mo(i, e), s = i?.connected === !1 ? void 0 : n?.state, o = n?.attributes.friendly_name, r = n?.attributes.icon, c = s === "on", l = c ? "turn_off" : "turn_on", u = (c || s === "off") && !!(i?.callService && (!i.services || M(i.services.light, l))), d = c && n ? Po(n, In) : In;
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
function ed(i, e, t) {
  const { on: n, actionable: a, targets: s } = go(i, t);
  return {
    id: Dn,
    on: n,
    actionable: a,
    color: In,
    unavailable: !s.length,
    label: Ue(i?.areas, e) || (e ? "Zone sans nom" : "Lumières sélectionnées"),
    icon: M(i?.areas, e)?.icon?.trim() || "mdi:lightbulb-group-outline",
    status: t.length ? s.length ? n ? "Allumé" : "Éteint" : "Indisponible" : "Aucune lumière"
  };
}
class Lo {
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
        this.stopPress(!0), t !== Dn && n.isConnected && !n.disabled && !this.isReadOnly() && this.openDetails(t);
      }, Ql)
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
    const s = this.hass(), o = n ? go(s, n) : di(s, t);
    if (!(!s?.callService || !o.actionable || this.pending.has(Dn))) {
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
    return this.renderLamp(di(this.hass(), e), !1);
  }
  renderLamp(e, t, n) {
    const { id: a, label: s, icon: o, status: r, on: c, color: l, actionable: u } = e;
    return h`<button type="button" class=${t ? "lighting-lamp lighting-primary" : "lighting-lamp"}
      data-entity=${a} ?data-on=${c} ?data-unavailable=${e.unavailable} style=${B({ "--lamp-color": l })}
      title=${`${s} · ${r}`}
      aria-label=${n ? `${s}, commande collective` : t ? `${s}, lumière principale` : s}
      aria-describedby=${`lighting-state-${a}`}
      aria-pressed=${String(c)} aria-busy=${String(this.pending.has(a))}
      aria-haspopup=${n ? g : "dialog"} aria-keyshortcuts=${n ? g : "ArrowDown ContextMenu Shift+F10"}
      ?disabled=${this.isReadOnly() || !u}
      @pointerdown=${(d) => this.startPress(d, a)}
      @pointermove=${(d) => {
      const p = this.press;
      p?.pointer === d.pointerId && this.moved(d, p) && this.stopPress(!0);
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
    const t = this.hass(), n = e.lighting_mode, { primary: a, secondary: s } = Xn(e), o = n?.collective ? ed(t, e.area, s) : a ? di(t, a) : void 0, r = s.map((x) => di(t, x)), c = (o && !n?.collective ? [o, ...r] : r).filter((x) => x.on), l = c.length, u = Ue(t?.areas, e.area), d = e.show_name === !1 ? void 0 : e.name?.trim() || u || "Pièce", p = e.show_area !== !1 && u !== d ? u : void 0, { effect: m, axis: b, strength: f } = Yn(e), y = e.background;
    return h`
      ${y && (y.cozy || y.scene || y.url) ? h`<div class="lighting-art">${lo({ ...y, zones: [] }, [])}</div>` : g}
      <div class="room-lighting" data-layout=${n?.layout ?? "horizontal"}
        data-arrangement=${n?.arrangement ?? "line"} data-effect=${m} data-direction=${b}
        style=${B({
      "--lighting-intensity": String(f),
      "--lighting-title": e.title_size ? `${e.title_size}px` : void 0
    })}>
        ${n?.global_glow && l && f > 0 ? h`<div class="lighting-halo" aria-hidden="true"
          style=${B({ "--halo-share": String(1 / Math.sqrt(l)) })}>
          ${Ce(c, (x) => x.id, (x, $) => h`<span style=${B({
      "--lamp-color": x.color,
      "--halo-position": `${($ + 0.5) / l * 100}%`
    })}></span>`)}</div>` : g}
        ${d || p ? h`<header class="lighting-heading">
          ${d ? h`<h2>${d}</h2>` : g}
          ${p ? h`<span class="lighting-area">${p}</span>` : g}
        </header>` : g}
        <div class="lighting-controls">
          ${o ? this.renderLamp(o, !0, n?.collective ? s : void 0) : h`<div class="lighting-primary lighting-placeholder">
            Choisir une lumière principale</div>`}
          ${r.length ? h`<div class="lighting-secondary" role="group" aria-label="Lumières secondaires">
            ${Ce(r, (x) => x.id, (x) => this.renderLamp(x, !1))}</div>` : g}
        </div>
      </div>`;
  }
}
const Ro = J`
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
  [data-effect=horizontal][data-direction=horizontal] .lighting-lamp { --lighting-angle:90deg }
  [data-effect=horizontal][data-direction=vertical] .lighting-lamp { --lighting-angle:180deg }
  [data-effect=horizontal][data-direction=center] .lighting-lamp[data-on]::before {
    background-image:radial-gradient(ellipse closest-side at center,var(--lamp-highlight),var(--lamp-fade) 73%,transparent);
  }
  [data-effect=uniform] .lighting-lamp[data-on]::before { --lamp-fade:var(--lamp-highlight) }
  [data-effect=halo] .lighting-lamp[data-on]::before {
    background-image:linear-gradient(var(--lighting-angle),var(--lamp-highlight),transparent 90%),
      radial-gradient(ellipse at center,var(--lamp-fade),transparent 70%);
  }
  [data-effect=outline] .lighting-lamp[data-on]::before { box-shadow:inset 0 0 0 2px var(--lamp-highlight) }
  [data-effect=none] .lighting-lamp[data-on]::before { content:none }
`, td = J`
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
  :host([noctis-lighting-fixed]) .viewport {
    container: lighting / size;
    contain-intrinsic-block-size: var(--lighting-two-rows);
  }
  :host([noctis-lighting-fixed]) .room-lighting { min-block-size:0 }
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
    block-size:100%;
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
  ${Ro}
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
    .room-lighting .lighting-primary .lighting-icon ha-icon { --mdc-icon-size:20px; --ha-icon-display-size:20px }
  }
  @container lighting (width < 190px) and (height < 165px) {
    .room-lighting .lighting-state { display:none }
  }
`, ls = 184, id = { up: -45, down: 45, steady: 0 }, nd = 16;
function ds(i) {
  return h`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${id[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class ad extends de {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  moreInfo = (e) => {
    e && this.isConnected && !this.inEditor() && Pe(this, e);
  };
  panel = new Kl(this, this.moreInfo);
  roomLighting = new Lo(this, () => this.homeAssistant, () => this.inEditor(), this.moreInfo);
  temperatureTrend = new _i(() => this.requestUpdate());
  humidityHistory = new _i(() => this.requestUpdate());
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
    return document.createElement(An);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Cn, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    if (this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.config?.mode === "lighting") {
      const { primary: n, secondary: a } = Xn(this.config);
      (t?.areas !== e?.areas || t?.entities !== e?.entities || t?.connected !== e?.connected || t?.services !== e?.services || !!t?.callService != !!e?.callService || [n, ...a].some((s) => M(t?.states, s) !== M(e?.states, s))) && this.requestUpdate();
      return;
    }
    this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = Ml(e);
    const n = this.config.mode === "lighting";
    this.toggleAttribute("noctis-lighting", n);
    const a = this.config.grid_options;
    this.toggleAttribute("noctis-lighting-fixed", n && I(a) && typeof a.rows == "number"), this.roomLighting.cancel(), n !== (t?.mode === "lighting") && (this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.viewportBlockInsets = 0, this.measuredLayout = void 0, this.signature = void 0), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = n ? [] : qn(void 0, this.config).filter((r) => r.domain === "climate" || r.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const s = Ae(this.config) === "immersive";
    this.compact = mi(this.config), this.toggleAttribute("noctis-compact", this.compact && !s && !n), this.toggleAttribute("noctis-immersive", s), s || this.style.removeProperty("--noctis-intrinsic-height");
    const o = this.config.background;
    this.image = s ? o?.cozy ? { ...o, zones: hl(o.cozy, o.sources) } : o?.interactive === !1 ? { ...o, zones: [] } : o : void 0, this.requestUpdate("config", t), n ? (this.room = void 0, this.controls = void 0) : this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  get faintBackground() {
    const e = Ze(this.config?.background_opacity);
    return e !== void 0 && e <= Hs;
  }
  get lightMeasureColors() {
    return Us(this.homeAssistant?.themes?.darkMode, !!this.image, this.config?.background_opacity);
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const w = gl(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(w) && (this.lights = w, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? qn(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const a = M(t?.areas, e.area), s = Ue(t?.areas, e.area), o = e.name?.trim(), r = e.show_name === !1 ? void 0 : o || s || "Pièce", c = fi(t, e.area), l = ot(e), u = Ae(e) === "standard" && e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, p = e.lighting || l === "light" || u || d ? ia(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? p.filter((w) => w.global) : p, b = p[0]?.id, f = M(t?.states, b), y = f?.attributes.icon, x = l === "area" ? a?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof y == "string" && y.trim() ? y : M(t?.entities, b)?.icon || void 0 : void 0, $ = Yl(t, m.map(({ id: w }) => w)), z = {
      presentation: e.presentation ?? Cn,
      title: r,
      area: e.show_area !== !1 && s !== r ? s : void 0,
      icon: x,
      iconEntity: l === "light" && !x ? f : void 0,
      hasLightIconSlot: l === "light" && !!b,
      iconOn: d && $.power > 0,
      iconColor: d && $.power > 0 ? $.color : void 0,
      illumination: u ? $ : void 0,
      metrics: Cl(e).flatMap((w) => {
        const A = e.metrics?.[w.key], v = [], k = En(t, w, A, a, c, v);
        if (A?.active_only && !k.active) return [];
        if (A?.opening_visibility === "open" && k.opening !== "open") return [];
        const S = this.compact && !A?.content && (!A?.mode || A.mode === "auto"), E = S ? {
          ...A,
          content: "icon",
          mode: w.key === "temperature" ? "value" : "auto"
        } : A;
        S && w.key === "humidity" && !A?.icon && !k.unavailable && (k.icon = "mdi:water-outline");
        const C = k.value, N = M(t?.states, v[0]), O = e.history?.color_values && w.domain === "sensor" && N && !k.unavailable ? Qr(
          e.history,
          w.key,
          N.state,
          N.attributes.unit_of_measurement,
          this.lightMeasureColors
        ) : void 0, T = `${w.label} : ${C}`;
        if (this.compact && w.domain === "sensor" && !k.unavailable) {
          k.value = k.compactValue = k.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const be = w.key === "humidity" && M(t?.states, v[0]);
          be && be.attributes.unit_of_measurement === "%" && (k.value = k.compactValue = `${Math.round(Number(be.state))}%`);
        }
        const R = w.key === "humidity", j = w.key === "temperature" ? A?.precision ?? 1 : 0, W = `−88${j ? `,${"8".repeat(j)}` : ""}`;
        let oe = N?.attributes.unit_of_measurement;
        w.key === "temperature" && v[0] && (typeof oe == "string" ? this.lastTemperatureUnit = { id: v[0], unit: oe } : k.unavailable && this.lastTemperatureUnit?.id === v[0] ? oe = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const te = R ? "100%" : `${W}${oe === "K" ? " K" : oe === "°F" ? "°F" : "°"}`, re = this.compact ? Ti(w, {
          ...k,
          icon: w.icon,
          statusIcon: void 0,
          value: w.domain === "sensor" ? te : "Indisponible",
          compactValue: w.domain === "sensor" ? te : "Indisp."
        }, E, !0) : void 0;
        return [{
          ids: v,
          field: w.field,
          description: T,
          value: k.unavailable ? void 0 : C,
          comfort: O,
          opening: k.opening,
          console: A?.mode === "console",
          variants: Ti(w, k, E, this.compact),
          sizing: re
        }];
      })
    };
    if (this.compact) {
      const w = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      z.metrics.sort((A, v) => w.findIndex((k) => k === A.field) - w.findIndex((k) => k === v.field));
    }
    for (const w of Ao(t, e)) {
      const { status: A, icon: v, label: k, description: S } = Ll(t, w);
      w.visibility === "open" && A === "closed" || z.metrics.push({
        field: `opening:${w.entity}`,
        ids: [w.entity],
        description: `${k} : ${S}`,
        opening: A,
        legacyGroup: w.legacy_group,
        variants: [{ kind: "icon", icon: v }]
      });
    }
    if (!this.compact && z.metrics.some((w) => w.legacyGroup)) {
      const w = (A) => {
        const v = me.findIndex((k) => k.field === A.field || k.key === A.legacyGroup);
        return v === -1 ? me.length : v;
      };
      z.metrics.sort((A, v) => w(A) - w(v));
    }
    const _ = JSON.stringify(z);
    _ !== this.signature && (this.signature = _, this.compact || (this.measuredLayout = void 0), this.room = z);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    if (this.config?.mode === "lighting") {
      const e = this.config.lighting_mode;
      return e?.layout === "vertical" || e?.arrangement === "stack" ? 184 / 50 : 120 / 50;
    }
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || ls) / 50;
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
    }, s = Nl(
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
      const a = n === "temperature" && Qa(e), s = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, o = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (a || s) && ge(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${n}`)?.ids[0] : void 0;
      o.sync(this.homeAssistant, r, s, a);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: a, scale: s } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!a || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return g;
    const o = n.coloring === "comfort" && s ? ec(n, e, s, this.lightMeasureColors) : void 0, r = `comfort-${e}`, c = t?.trace !== void 0, l = o ? `url(#${r})` : "currentColor";
    return h`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? g}
      style=${B({
      color: n[`${e}_color`],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${o ? rt`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${o.map((u) => rt`<stop offset=${u.offset} stop-color=${u.color}/>`)}
      </linearGradient></defs>` : g}
      <path d=${t?.trace ?? a} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && o && t && e === "humidity" && n.temperature !== !1 ? "7 3" : g}/>
      ${t?.terminal ? rt`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : g}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!Bs(n?.style)) return g;
    const { padding: a, rows: s, side: o, size: r, widths: c } = e, l = s.map(($) => {
      const z = $.filter((_) => _ !== "title");
      return z.reduce((_, w) => _ + c.get(w), 0) + Math.max(0, z.length - 1) * 3;
    }), u = n?.width === "indicators", d = o ? r : t.width, p = u ? Math.max(...l) : n?.width === "card" ? t.width : d, m = o ? t.height : r;
    if (p <= 0 || m <= 0) return g;
    const b = u ? a : void 0, f = n?.layout === "split", y = (m - (s.length * 47 - 3)) / 2;
    let x;
    return ["temperature", "humidity"].map(($) => {
      const z = { width: p, height: f ? m / 2 : m, inset: b };
      f && (z.half = $ === "temperature" ? "top" : "bottom");
      const { path: _ } = $ === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[$] !== !1 && _) {
        let w = this.historySignatures.get($);
        (w?.path !== _ || w.width !== p || w.height !== z.height) && (w = { path: _, width: p, height: z.height, drawing: nc(_, p, z.height, $, this.ownerDocument) }, this.historySignatures.set($, w)), z.trace = w.drawing.trace;
        const A = Math.min(w.drawing.x, p - 4), v = w.drawing.y, k = v + (z.half === "bottom" ? z.height : 0), S = p - A + (b ?? 0), E = u ? a + A : d - S, C = (O) => s.some((T, R) => {
          const j = y + R * 47, W = T.includes("title") ? d - a : a + l[R];
          return k + 5 > j && k - 5 < j + 44 && O + 5 > a && O - 5 < W;
        }), N = x && Math.abs(A - x.x) < 10 && Math.abs(k - x.y) < 10;
        if (A >= 4 && v >= 4 && v <= z.height - 4) {
          const O = !(N && x?.ltr) && !C(S), T = !(N && x?.rtl) && !C(E);
          if (O || T) {
            const R = $ === "humidity" ? Ws(A, v, 3) : `M${A - 1} ${v + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            z.terminal = { path: R, ltr: O, rtl: T }, x = { x: A, y: k, ltr: O, rtl: T };
          }
        }
      }
      return this.graph($, z);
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
    const r = e.map(($) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: $.variants.map((z) => s[o++].offsetWidth + 1 + (this.measuredWithLegacyTrend && this.trendFor($) && (z.value || z.kind === "icon") ? nd + (z.value ? 0 : 2) : 0))
    }));
    if (this.compact) {
      const $ = Object.fromEntries(e.map(({ field: w }, A) => [w, r[A].widths])), z = Object.fromEntries(["show_temperature", "show_humidity"].map((w) => [
        w,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${w}]`)].map((A) => A.offsetWidth + 1)
      ])), _ = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (_ !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify($) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(z)) && (this.headingWidth = _, this.bandWidths = $, this.emphasisWidths = z, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, u = l - 2 * ie.padding, d = this.controls?.length ?? 0, p = (n ? ie.titleHeight + ie.gap : 0) + (e.length ? ie.metricHeight + ie.gap : 0), m = Math.max(1, Math.floor((u - p + 1) / 42)), b = Math.max(1, Math.floor((c - 4) / 328)), f = d && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      u,
      c < 142 ? 40 : Math.min(m, Math.ceil(d / b)) * 42 - 1
    ))) : 0, y = l - (f ? f + ie.gap : 0);
    this.equipmentHeight !== f && (this.equipmentHeight = f);
    const x = Dl({ width: c, height: y }, r, t, !!n, !!a);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(x) && (this.measuredLayout = x);
  }
  inEditor() {
    return jo(this);
  }
  trendFor(e) {
    if (e.field === "show_temperature" && e.value && Qa(this.config))
      return this.temperatureTrend.direction;
  }
  cancelHold() {
    this.hold !== void 0 && clearTimeout(this.hold), this.hold = void 0;
  }
  detailTargets(e) {
    return [...new Set(e)].map((t) => {
      const n = M(this.homeAssistant?.states, t), a = M(this.homeAssistant?.entities, t), s = n?.attributes.friendly_name;
      return { id: t, label: a?.name ?? (typeof s == "string" && s.trim() ? s : t) };
    });
  }
  climateContents(e) {
    const t = this.config?.climate ?? {}, n = ft(t), a = e.mode?.key === "auto" && e.compactRange && e.readings.some((f) => f.kind === "mode" && f.inline && f.automatic) && e.readings.some((f) => f.kind === "setpoint" && f.inline && f.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || a)) return;
    const s = e.bandMode, o = n.band_icon, r = n.band_name ? s?.key === "heat_cool" ? "Chaud / froid" : s?.label ?? "Indisponible" : "", c = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, u = Math.max(l?.length ?? 0, ...c?.map((f) => f.length) ?? []), d = u ? 8 * u + (c ? 31 : 9) : 0, p = r ? r.length * 8 + 8 : 0, m = Math.max(44, (o ? 25 : 0) + p + d + 6), b = c ? h`<span class="band-dual" aria-hidden="true">${c.map((f, y) => h`
      <span data-tone=${y ? "cool" : "heat"}><ha-icon .icon=${y ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${f}</span>`)}</span>` : l ? h`<span>${l}</span>` : g;
    return { icon: o, name: r, targets: b, width: m, targetWidth: d, nameWidth: p, mode: s };
  }
  shortcut(e, t, n, a = !0, s = !1, o = !1) {
    const { id: r, domain: c, commands: l, label: u, compactIcon: d, indicator: p, compactValue: m, compactRange: b, power: f } = e, y = l.filter((P) => P.key === "on" || P.key === "off"), x = a && c === "light" && y.length > 0 && !this.config?.lighting?.tap_details, $ = () => this.moreInfo(r), { pending: z, message: _ } = this.panel.feedback(r), w = x ? y.length === 1 ? y[0].label : "Marche / arrêt" : "Détails", A = x ? M(this.homeAssistant?.states, r)?.state : void 0, v = `${w}:${A ?? ""}`, k = e.readings.filter((P) => P.inline), S = s ? void 0 : k.find((P) => P.kind === "mode"), E = k.find((P) => P.kind === "setpoint"), C = this.climateContents(e), N = C ? C.mode : S ? e.mode : void 0, O = S?.automatic, T = k.some((P) => P.kind === "power") && f ? f === "on" ? "Allumé" : "Éteint" : void 0, R = m ?? b?.join(" – "), j = [`${w} — ${n?.title ?? u}`, N?.label ?? T, R].filter(Boolean).join(" · "), W = e.available ? c === "climate" && !S && !C ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", oe = t && E?.automatic ? b : void 0, te = S && !O ? t ? S.normal : S.narrow : void 0, re = !s && (c === "light" || !te && (!t || !E || !!S)), be = (P, se) => {
      const he = P.getBoundingClientRect();
      return se.clientX >= he.left && se.clientX < he.right && se.clientY >= he.top && se.clientY < he.bottom;
    }, Qt = h`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${r}
      style=${B({ "--lamp": n ? this.room?.iconColor : p, "--hvac": N?.color })}
      ?data-on=${n ? n.on : !!p}
      data-hvac-mode=${N?.key ?? g}
      ?data-selected=${!!C}
      ?data-setpoint-slot=${!C && t && c === "climate" && !te && (S || !e.available) && !(oe && O)}
      data-light-state=${f ?? g}
      title=${_ ?? j}
      aria-label=${j} aria-busy=${String(z)} ?disabled=${this.inEditor()}
      @pointerdown=${(P) => {
      if (this.cancelHold(), this.cancelTap = !P.isPrimary || P.button !== 0, this.pressed = P.isTrusted && !this.cancelTap ? { target: P.currentTarget, action: v } : void 0, this.cancelTap || !P.isTrusted) return;
      const se = P.currentTarget;
      se.setPointerCapture(P.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold();
        const he = c !== "light" || !this.config?.lighting?.disable_hold;
        se.isConnected && be(se, P) && he && $();
      }, 500);
    }}
      @pointermove=${(P) => {
      this.hold && !be(P.currentTarget, P) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(P) => {
      be(P.currentTarget, P) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(P) => {
      this.cancelTap && P.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(P) => P.preventDefault()}
      @keydown=${(P) => {
      (P.key === "ArrowDown" || P.key === "ContextMenu") && (P.preventDefault(), $()), P.repeat && P.preventDefault();
    }}
      @click=${(P) => {
      P.stopPropagation();
      const se = this.pressed?.target === P.currentTarget && this.pressed?.action === v;
      if (this.pressed = void 0, !P.isTrusted || P.detail && (this.cancelTap || !se) || this.inEditor()) return;
      if (!x) {
        P.detail <= 1 && $();
        return;
      }
      const he = M(this.homeAssistant?.states, r)?.state;
      he !== "on" && he !== "off" || this.panel.activate(
        P,
        r,
        he === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${C ? h`
          ${C.icon ? h`<ha-icon aria-hidden="true" .icon=${W}></ha-icon>` : g}
          ${C.name && (t || !C.icon && !C.targetWidth) ? h`<span>${C.name}</span>` : g}
          ${t || o || !C.icon ? C.targets : g}` : h`
        ${n ? n.icon : re && !(oe && O) ? h`<ha-icon aria-hidden="true"
          .icon=${z ? "mdi:clock-outline" : W}></ha-icon>` : g}
        ${te ? ze(te, !1, " :") : g}
        ${t && O && N?.key === "off" ? h`<span>${N.label}</span>` : g}
        ${oe ? h`<span class="band-dual" aria-hidden="true">${oe.map((P, se) => h`
          <span data-tone=${se === 0 ? "heat" : "cool"}>
            ${O && N?.key === "heat_cool" ? h`<ha-icon .icon=${se === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : g}${P}
          </span>`)}</span>` : t && E && R ? E.automatic ? h`<span>${R}</span>` : ze(E.normal, !1, " :") : g}
        ${t && c === "climate" ? k.filter((P) => P.kind === "equipment-temperature" && !P.automatic).map((P) => ze(P.normal, !1, " :")) : g}`}
    </button>`;
    return pt(r, c === "light" ? h`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== g}>
       ${Qt}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : g}
    </div>` : Qt);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: a, power: s } = e, o = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return g;
    if (o) return h`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${s === "on" ? a ?? "Allumé" : s === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(p) => {
      p.detail <= 1 && this.moreInfo(t);
    }}>
      ${o !== "value" ? h`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : g}
      ${o !== "icon" ? a ?? (s === "on" ? "On" : s === "off" ? "Off" : "—") : g}</button>`;
    const r = e.readings.filter((p) => p.inline), c = r.some((p) => p.kind === "brightness"), l = r.filter((p) => p.kind === "brightness" || !p.automatic || p.kind === "power" && !c), u = !e.available && (ge(this.config?.lighting?.readings?.power) || ge(this.config?.lighting?.readings?.brightness)), d = s === "on" ? "Allumé" : s === "off" ? "Éteint" : void 0;
    return l.length || u ? h`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, d, a].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(p) => {
      p.detail <= 1 && this.moreInfo(t);
    }}>${l.map((p) => p.automatic ? p.kind === "brightness" ? a : d : ze(p.normal, !1, " :"))}${u ? "Indisp." : g}</button>` : g;
  }
  renderBand(e, t, n) {
    const a = this.controls ?? [], s = a.filter((q) => q.domain === "climate" ? t.climate?.information !== !1 : q.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), o = a.filter((q) => q.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && o.length === 1 && s.push(o[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !s.some((q) => q.domain === "light") ? a.find((q) => q.domain === "light") : void 0;
    r && s.unshift(r);
    const c = a, l = s.find((q) => q.domain === "light"), u = this.inEditor(), d = [], p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), b = e.icon ? h`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? h`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? h`<span class="area-icon" aria-hidden="true"></span>` : g, f = !!t.room_icon || ot(t) === "none", y = !e.icon && !e.iconEntity, x = !e.title && !e.area && l && f && y ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, $ = [e.title, e.area].filter(Boolean).join(" · ") || x || (t.room_icon && b !== g ? l?.label || "Pièce" : ""), z = l ? this.lightReadingShortcut(l) : g;
    if (!l && t.lighting?.information && o.length > 1 && ge(t.lighting.readings?.power)) {
      const q = o.filter((X) => X.power === "on").length, L = t.lighting.display ?? "both", H = L === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: H, width: H, priority: 5, render: () => Dt(o, "Détails des éclairages", this.moreInfo, u, "brightness-shortcut", h`
          ${L !== "value" ? h`<ha-icon .icon=${q ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : g}
          ${L !== "icon" ? o.every((X) => X.available) ? `${q}/${o.length}` : "—" : g}`) });
    }
    const _ = s.find((q) => q.domain === "climate"), w = t.climate?.hide_icon_when_off === !0 && _?.available === !0 && M(this.homeAssistant?.states, _.id)?.state === "off", A = n.width < 225 ? 58 : b !== g ? 84 : 62, v = b === g ? 16 : 43;
    $ && d.push({
      key: "title",
      minimum: A,
      width: A,
      priority: 1,
      preferred: Math.max(A, this.headingWidth + v),
      fallback: !!l,
      render: () => {
        const q = h`<div class="identity" ?data-icon-pending=${x && e.hasLightIconSlot}
        title=${$}>
        ${e.title ? h`<h2>${e.title}</h2>` : g}
        ${e.area ? h`<div class="area">${e.area}</div>` : g}
        ${x ? h`<span>${x}</span>` : g}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: q, icon: b, on: e.iconOn, title: $ },
          !r
        ) : h`<div class="static-identity" ?data-on=${e.iconOn}>
          ${b}
          ${q}
        </div>`;
      }
    });
    for (const q of e.metrics) {
      const { ids: L, description: H, variants: X, field: U } = q, G = this.bandWidths[U];
      if (q.console || !G || !L.length && !q.value) continue;
      const ne = this.trendFor(q), K = X.map((ee, ve) => ({ variant: ee, index: ve, width: Math.max(44, G[ve]), trend: void 0 })), $t = ne ? [
        ...K.flatMap(({ variant: ee, index: ve }) => ee.value || ee.kind === "icon" ? [{ variant: ee, index: ve, width: Math.max(44, G[ve] + 17), trend: ne }] : [])
      ] : K, je = () => $t.find((ee) => ee.width <= he.get(U)), Ee = U === "show_temperature" || U === "show_humidity";
      Ee && p.set(U, () => {
        const ee = je();
        return (this.emphasisWidths[U]?.[ee.index] ?? 1 / 0) + (ee.trend ? 18 : 0);
      });
      const Je = $t.map((ee) => ee.width), ei = ne === "up" ? "en hausse" : ne === "down" ? "en baisse" : "stable";
      d.push({
        key: U,
        minimum: Math.min(...Je),
        width: Je[0],
        alternatives: Je,
        priority: U === "show_temperature" ? 2 : U === "show_humidity" ? 4 : U === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: ee, trend: ve } = je(), Uo = Ee && !q.value && !!ee.value, wt = this.detailTargets(L), Oe = wt.length > 1, aa = Oe ? es`span` : es`button`;
          return Ol`
          <${aa} type=${Oe ? g : "button"} data-metric=${U} data-band-focus=${Oe ? g : U}
            class=${Oe ? "metric room-detail-choice" : "metric"} data-opening=${q.opening ?? g}
            ?data-ambient-unavailable=${Ee && !q.value}
            style=${B({ "--measure-color": q.comfort })}
            data-opening-entity=${U.startsWith("opening:") ? L[0] : g}
           title=${ve ? `${H} · Tendance ${ei}` : H}
          data-variant=${ee.kind}
           aria-label=${Oe ? g : ve ? `${H} · Tendance ${ei}` : H}
           ?disabled=${!Oe && (u || !wt.length)}
           @click=${(Bo) => {
            !Oe && Bo.detail <= 1 && wt[0] && this.moreInfo(wt[0].id);
          }}>
           <span class="metric-body" ?data-emphasis=${m.has(U)} aria-hidden="true">
             ${Uo ? h`<span class="value ambient-unavailable">Indisp.</span>` : ze(ee, !1, "", Ee, ve ? ds(ve) : void 0)}
           </span>
           ${ee.value && U === "show_temperature" ? this.graph("temperature") : ee.value && U === "show_humidity" ? this.graph("humidity") : g}
           ${Oe ? Nn(wt, H, this.moreInfo, u, U) : g}
        </${aa}>`;
        }
      });
    }
    for (const q of s) {
      if (q === l && $) continue;
      const L = q === _ && w, H = this.climateContents(q);
      if (H) {
        const { icon: K, name: $t, width: je, targetWidth: Ee } = H;
        if (L || !K && !$t && !Ee) continue;
        const Je = je - H.nameWidth;
        d.push({
          key: "climate",
          width: je,
          minimum: K ? 44 : Math.max(44, Ee || je),
          alternatives: K && $t && Ee ? [je, Je] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (ei) => this.shortcut(q, ei, void 0, !1, !1, O.widths.get("climate") === Je)
        });
        continue;
      }
      const X = q.readings.some((K) => K.inline && (K.kind === "setpoint" && (q.compactValue || q.compactRange) || K.kind === "equipment-temperature" && !K.automatic));
      if (L && !X) continue;
      const U = q.domain === "light" ? z !== g : L ? X : t.climate?.show_target_temperature !== !1 && ge(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ge(t.climate.readings.current_temperature), G = q.domain === "climate" && q.readings.some((K) => K.inline && !K.automatic), ne = G || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: q.domain,
        minimum: L ? ne : 44,
        width: U ? q.domain === "climate" ? ne : 106 : 44,
        priority: q === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !L,
        render: (K) => this.shortcut(q, K && U || G, void 0, q !== r, L)
      });
    }
    if ($ && z !== g) {
      const q = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((L) => ge(L) && (L.content || L.mode && L.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: q,
        width: q,
        priority: 7,
        render: () => z
      });
    }
    const k = e.metrics.some((q) => q.console);
    if (!d.length && !c.length && !k && !this.image) return g;
    const E = l && !u ? this.panel.feedback(l.id).message : void 0, C = this.detailTargets([...c.map((q) => q.id), ...e.metrics.flatMap((q) => q.ids)]);
    C.length && t.show_more !== !1 && d.push({
      key: "more",
      minimum: 44,
      width: 44,
      priority: 0,
      fallback: !0,
      render: () => Dt(C, "Détails de la pièce et des équipements", this.moreInfo, u, "more", "…", void 0, "more")
    });
    const N = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((L) => L.field.startsWith("opening:"))) {
        const L = ["title", ...Mn(t, !$), "more", "console"], H = new Map(
          e.metrics.filter((G) => G.legacyGroup).map((G) => [G.field, G.legacyGroup])
        ), X = (G) => {
          if (G === "light" || G === "light-reading") return "lighting";
          const ne = G.startsWith("opening:") ? H.get(G) ?? "openings" : G.startsWith("show_") ? G.slice(5) : G, K = t.indicator_order;
          return Sn(ne) && K?.includes("openings") && !K.includes(ne) ? "openings" : ne;
        }, U = (G) => {
          const ne = X(G), K = H.get(G) ?? G.slice(5);
          return L.indexOf(ne) * 3 + (ne !== "openings" || K === "doors" ? 0 : K === "windows" ? 1 : 2);
        };
        d.sort((G, ne) => U(G.key) - U(ne.key));
      }
      const q = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return ns(n, q, d, !!this.image);
    };
    let O = N();
    if (w && _ && !ft(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !O.widths.has("climate") && t.show_more === !1 && !(l && O.widths.has($ ? "title" : "light"))) {
      const q = d.findIndex((H) => H.key === "climate"), L = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => h`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${_.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${u}
          @click=${(H) => {
          H.detail <= 1 && this.moreInfo(_.id);
        }}>Climat</button>`
      };
      q >= 0 ? d.splice(q, 1, L) : d.push(L), O = N();
    }
    const T = l && l !== r && !t.lighting?.tap_details && l.commands.some((q) => q.key === "on" || q.key === "off"), R = l && O.widths.has($ ? "title" : "light") && (!T || !t.lighting?.disable_hold), j = O.widths.has("light-reading"), W = o.some((q) => l ? q !== l || !(R || j) : !j), oe = !O.widths.has("climate") && c.some((q) => q.domain === "climate");
    if (t.show_more === !1 && (k || W || oe)) {
      const q = this.detailTargets([
        ...e.metrics.filter((L) => L.console).flatMap((L) => L.ids),
        ...c.map((L) => L.id)
      ]);
      q.length && d.push({
        key: "console",
        minimum: 44,
        width: 72,
        priority: k ? -1 : 0,
        fallback: !0,
        render: (L) => Dt(
          q,
          k ? "Ouvrir la console de la pièce" : "Fiches des équipements",
          this.moreInfo,
          u,
          "console-access",
          L ? "Détails" : "Infos",
          void 0,
          "console"
        )
      }), O = N();
    }
    const { side: te, overlay: re, padding: be, blockPadding: Qt, size: P } = O, se = !this.image && t.band !== "side" && n.width >= 225 && ns({ width: n.width, height: 104 }, t.band, d, !1).rows.length === 2, he = new Map(O.widths);
    for (const q of O.rows) {
      let L = (te ? P : n.width) - 2 * be - 3 * (q.length - 1) - q.reduce((H, X) => H + (X === "title" ? d.find((U) => U.key === X).preferred : O.widths.get(X)), 0);
      for (const H of ["show_temperature", "show_humidity"]) {
        if (!q.includes(H)) continue;
        const X = O.widths.get(H), U = Math.max(0, (p.get(H)?.() ?? 1 / 0) - X);
        U <= Math.max(0, L) && (m.add(H), O.widths.set(H, X + U), L -= U);
      }
    }
    const na = (q) => {
      const L = d.find((X) => X.key === q), H = O.widths.get(q);
      return h`<div class=${q === "title" ? "band-identity" : "cell"} data-band-group=${q}
        style=${B({ width: `${H}px` })}>${L.render(H === L.width)}</div>`;
    };
    return h`
      ${this.image ? h`<div class="art" style=${B({
      bottom: !te && !re ? `${_o}px` : void 0,
      right: te ? `${ea(n.width)}px` : void 0
    })}>${lo(this.image, this.lights)}</div>` : g}
       ${O.rows.length ? h`<div class="band" ?data-side=${te} ?data-overlay=${re} ?data-immersive=${!!this.image}
        ?data-faint-background=${this.faintBackground}
        ?data-two-rows=${se}
        style=${B({
      "--lamp": e.iconColor,
      width: te ? `${P}px` : void 0,
      height: te ? void 0 : `${P}px`,
      padding: `${Qt}px ${be}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(O, n)}
        ${O.rows.map((q) => {
      const L = q.filter((H) => H !== "title");
      return h`<div class="band-row">
            ${q.includes("title") ? na("title") : g}
            ${L.length ? h`<div class="band-indicators">${Ce(L, (H) => H, na)}</div>` : g}
          </div>`;
    })}
        <span class="sr-only" role="status">${E}</span>
       </div>` : g}
    `;
  }
  render() {
    if (this.config?.mode === "lighting")
      return Ft(
        "Éclairage de la pièce",
        this.roomLighting.render(this.config),
        this.config.background_opacity,
        this.config.background_blur,
        this.config.text_size
      );
    const e = this.room, t = this.measuredLayout, n = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return Ft("Noctis Room Card", h`
      ${e?.illumination && this.config ? h`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} data-direction=${this.config.illumination_direction ?? "horizontal"} style=${B({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : g}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? h`<div class="heading-probe" style=${B({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? h`<b>${e.title}</b>` : g}${e.area ? h`<small>${e.area}</small>` : g}
          </div>` : g}
          ${e?.metrics.map(({ field: a, variants: s, sizing: o }) => (o ?? s).map((r) => h`
            <div class="metric-body" data-probe-metric=${a}>${ze(r, !0)}</div>
            ${this.compact && (a === "show_temperature" || a === "show_humidity") ? h`<div class="metric-body" data-emphasis data-probe-metric=${a}>${ze(r, !0, "", !0)}</div>` : g}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? h`
        <div class="content" ?data-readonly=${this.inEditor()} style=${B({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + ie.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? h`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? h`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? h`
            <ul class="metrics" role="list" style=${B({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: a, variant: s }) => {
      const o = e.metrics[a], r = o.variants[s], c = this.trendFor(o), l = o.field === "show_temperature" || o.field === "show_humidity";
      return h`
                   <li class="metric" data-metric=${o.field} data-variant=${r.kind} data-opening=${o.opening ?? g}
                      ?data-ambient-unavailable=${l && !o.value}
                      style=${B({ "--measure-color": o.comfort })}
                      data-opening-entity=${o.field.startsWith("opening:") ? o.ids[0] : g}
                      title=${o.description}>
                     <div class="metric-body" aria-hidden="true">
                       ${ze(r, !1, "", l, c ? ds(c) : void 0)}
                     </div>
                    <span class="sr-only">${o.description}</span>
                    ${o.ids.length > 1 ? Nn(this.detailTargets(o.ids), o.description, this.moreInfo, this.inEditor()) : o.ids.length === 1 ? h`<button class="metric-info" type="button" aria-label=${o.description}
                        ?disabled=${this.inEditor()} @click=${(u) => {
        u.detail <= 1 && this.moreInfo(o.ids[0]);
      }}></button>` : g}
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && n && this.controls ? h`
        <div class="equipment-slot" style=${B({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * ie.padding,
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
  static styles = [ji, Li, $l, Jl, Vl, J`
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
      --noctis-intrinsic-height: ${ce(ls)}px;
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
      gap: ${ce(ie.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${ce(ie.padding)}px;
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
      inset-inline: min(${ce(ie.padding)}px, 10cqw);
      inset-block-end: min(${ce(ie.padding)}px, 10cqh);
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
      line-height: ${ce(ie.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${ce(ie.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${ce(ie.gap)}px;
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
      block-size: ${ce(ie.metricHeight)}px;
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
  `, Il, Xl, td];
}
function Fo(i, e, t = !1) {
  const { effect: n, axis: a, percent: s } = Yn(i, t);
  return h`
    <label>Style d’illumination
      <select aria-label="Style d’illumination" data-field="illumination" @change=${(o) => e({ illumination: o.currentTarget.value })}>
        ${Object.entries(Jn).map(([o, r]) => h`<option value=${o} ?selected=${o === n}>${r}</option>`)}
      </select>
    </label>
    ${n === "horizontal" ? h`<label>Sens du dégradé
      <select aria-label="Sens du dégradé" data-field="illumination_direction" @change=${(o) => e({ illumination_direction: o.currentTarget.value })}>
        ${Object.entries(ro).map(([o, r]) => t && o === "auto" ? g : h`<option value=${o} ?selected=${o === a}>${r}</option>`)}
      </select>
    </label>` : g}
    ${n === "none" ? g : h`<div class="noctis-appearance">
      <label>Intensité de l’effet lumineux
        <input aria-label="Intensité de l’effet lumineux" data-field="illumination_intensity" type="range"
          min="0" max="100" step="1" aria-valuetext=${`${s} %`} .value=${Y(String(s))}
          @input=${(o) => e({ illumination_intensity: o.currentTarget.valueAsNumber })}>
        <output>${s} %</output>
      </label>
    </div>`}`;
}
const us = { primary: "Lampe principale", secondary: "Ajouter une lumière" };
function sd(i, e, t, n, a) {
  const { primary: s, secondary: o } = Xn(e), r = e.lighting_mode?.collective === !0, c = yt(i, e.area), u = (t || !e.area ? [.../* @__PURE__ */ new Set([...c, ...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])] : c).filter(_e), d = i && customElements.get("ha-selector"), p = (v) => {
    const k = M(i?.states, v)?.attributes.friendly_name;
    return M(i?.entities, v)?.name?.trim() || typeof k == "string" && k.trim() || v;
  }, m = (v) => {
    const k = M(i?.states, v)?.state;
    return [mo(i, v) ? "Groupe" : "", i?.states && k !== "on" && k !== "off" ? "Indisponible" : ""].filter(Boolean).join(" · ");
  }, b = (v) => {
    if (s === v) return;
    const k = v === void 0 ? -1 : o.indexOf(v);
    if (k < 0) {
      a({ primary: v });
      return;
    }
    const S = [...o];
    S.splice(k, 1, ...s ? [s] : []), a({ primary: v, secondary: S });
  }, f = (v) => {
    v !== s && !o.includes(v) && a({ secondary: [...o, v] });
  }, y = (v, k, S) => {
    const E = k + S;
    if (E < 0 || E >= o.length) return;
    const C = [...o];
    [C[k], C[E]] = [C[E], C[k]];
    const N = v.getRootNode(), O = N instanceof ShadowRoot && N.activeElement === v;
    a({ secondary: C }), O && requestAnimationFrame(() => {
      v.isConnected && (!N.activeElement || N.activeElement === v) && v.focus();
    });
  }, x = (v) => {
    const k = v === "primary", S = k ? s : void 0, E = k ? [.../* @__PURE__ */ new Set([...u, ...o])] : u.filter((O) => O !== s && !o.includes(O)), C = S ? [.../* @__PURE__ */ new Set([...E, S])] : E, N = (O) => {
      _e(O) && E.includes(O) ? k ? b(O) : f(O) : k && (O == null || O === "") && b(void 0);
    };
    if (d) {
      const O = vt(i, `lighting_${v}`, us[v], {
        entity: { filter: [{ domain: "light" }], include_entities: C }
      }, S, N);
      return k ? O : pt([...o].sort().join(","), O);
    }
    return h`<label>${us[v]}<select data-value=${S ?? ""} @change=${(O) => N(O.currentTarget.value)}>
      <option value="">${k ? "Choisir…" : "Ajouter…"}</option>
      ${C.map((O) => h`<option value=${O}>${p(O)}</option>`)}
    </select></label>`;
  }, $ = (v) => {
    const k = v === "primary", S = `lighting-manual-${v}`, E = (C) => {
      const N = C.value.trim(), O = _e(N) ? !k && (s === N || o.includes(N)) ? "Cette lampe est déjà sélectionnée." : "" : "Saisissez un identifiant au format light.nom.";
      C.setCustomValidity(O), C.reportValidity() && (C.value = "", k ? b(N) : f(N));
    };
    return h`<div class="lighting-manual">
      <label for=${S}>${k ? "Identifiant de la lumière principale" : "Identifiant d’une lumière secondaire"}</label>
      <input id=${S} placeholder="light.nom" autocapitalize="off" spellcheck="false"
        @input=${(C) => C.currentTarget.setCustomValidity("")}
        @keydown=${(C) => {
      C.key === "Enter" && (C.preventDefault(), C.stopPropagation(), E(C.currentTarget));
    }}>
      <button type="button" @click=${(C) => {
      const N = C.currentTarget.previousElementSibling;
      N instanceof HTMLInputElement && E(N);
    }}>${k ? "Choisir comme principale" : "Ajouter aux secondaires"}</button>
    </div>`;
  }, z = h`
    ${e.area && !t && !u.length ? h`<small>Aucune lumière trouvée dans cette zone.</small>` : g}
    ${e.area ? h`<label class="source-option">
      <input type="checkbox" .checked=${t}
        @change=${(v) => n(v.currentTarget.checked)}>
      Afficher les lumières des autres zones
    </label>` : g}`, _ = s && m(s), w = o.map(p), A = /* @__PURE__ */ new Map();
  for (const v of w) A.set(v, (A.get(v) ?? 0) + 1);
  return {
    count: o.length,
    main: h`<section class="lighting-sources" aria-label="Lampes de la carte">
    <label class="source-option">
      <input type="checkbox" data-field="lighting_collective" .checked=${r}
        @change=${(v) => a({ collective: v.currentTarget.checked })}>
      Remplacer la lampe principale par un bouton collectif
    </label>
    ${r ? h`<small>Le bouton commande uniquement les lumières secondaires affichées.
      ${s ? `Lampe principale mémorisée : ${p(s)}.` : g}</small>` : h`${x("primary")}${z}
        ${_ ? h`<small data-selected-light=${s}>${p(s)} · ${_}</small>` : g}
        <details><summary>Saisir l’identifiant</summary><fieldset>${$("primary")}</fieldset></details>`}
    </section>`,
    others: h`<div class="lighting-secondary-editor">
      ${x("secondary")}${z}
      ${o.length ? h`<ol role="list" aria-label="Lumières secondaires" class="lighting-order">
        ${Ce(o, (v) => v, (v, k) => {
      const S = w[k], E = A.get(S) === 1 ? S : `${S} (${v})`, C = `lighting-order-position-${v}`, N = m(v);
      return h`<li data-selected-light=${v}>
            <div class="lighting-order-name">${S}${N ? h`<small>${N}</small>` : g}</div>
            <span class="sr-only" id=${C}>Position ${k + 1} sur ${o.length}</span>
            <div class="lighting-order-actions">
              <button type="button" aria-label=${`Monter ${E}`} title="Monter"
                aria-describedby=${C} aria-disabled=${String(k === 0)}
                @click=${(O) => y(O.currentTarget, k, -1)}>↑</button>
              <button type="button" aria-label=${`Descendre ${E}`} title="Descendre"
                aria-describedby=${C} aria-disabled=${String(k === o.length - 1)}
                @click=${(O) => y(O.currentTarget, k, 1)}>↓</button>
              <button type="button" aria-label=${`Retirer ${E}`} title="Retirer"
                @click=${() => a({ secondary: o.filter((O) => O !== v) })}>×</button>
            </div>
          </li>`;
    })}
      </ol>` : g}
      <details><summary>Saisir l’identifiant</summary><fieldset>
        ${$("secondary")}
      </fieldset></details>
    </div>`
  };
}
const od = J`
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
function Fe(i) {
  return Object.entries(i).map(([e, t]) => h`<option value=${e}>${t}</option>`);
}
function F(i) {
  return i.currentTarget.value;
}
class rd extends de {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  allLightingZones = !1;
  navigation = new Kt(this);
  setConfig(e) {
    $o(e), this.config = e;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new _i(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && Ae(e) !== "lighting" && e.ambient_enabled !== !1 && e.show_temperature !== !1 && Z(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      En(
        this.hass,
        me[0],
        t,
        M(this.hass?.areas, e.area),
        fi(this.hass, e.area),
        n
      );
      const a = e.history;
      this.trend.sync(this.hass, n[0], a?.style && a.style !== "off" && a.temperature !== !1 && a.opacity !== 0 ? a.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, ht(this, e);
  }
  selector(e, t, n, a, s) {
    return this.hass && customElements.get("ha-selector") ? vt(this.hass, Object.keys(t)[0], e, t, n, a) : s();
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
    const c = (w) => typeof r == "string" ? w === r : r?.has(w), l = ci(this.hass, t, this.config?.area).filter((w) => !c(w.id)), u = l.filter((w) => w.local && w.matching), d = typeof t != "string" && ko(t, fi(this.hass, this.config?.area)), p = typeof t != "string" && Tn(t, M(this.hass?.areas, this.config?.area)), m = t === "light" || t === "climate", b = m ? yt(this.hass, this.config?.area).filter((w) => w.startsWith(`${t}.`)) : t === "opening" ? So(this.hass, this.config?.area) : [], f = t === "opening" ? b : u.map((w) => w.id), y = m ? Ei(this.hass, this.config?.area, t).filter((w) => !c(w)) : p ? [p] : f.length === 1 ? f : [], x = n ?? (o ? y : []), $ = this.searches.get(e) ?? "", z = this.advanced.has(e), _ = l.filter((w) => !x.includes(w.id) && (z || w.matching) && w.label.toLowerCase().includes($.toLowerCase()));
    return h`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !p && d ? h`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : g}
      ${n === void 0 && p ? h`<small>Référence définie dans Home Assistant.</small>` : g}
      ${n === void 0 && !p && o && (m ? b.length : f.length) > 1 ? h`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : g}
      ${x.length ? x.map((w) => h`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${l.find((A) => A.id === w)?.label ?? w}
          ${this.sourceUnavailable(w) ? " · indisponible" : ""}</span>
        <button type="button" aria-label=${`Retirer ${w}`} @click=${() => s(x.filter((A) => A !== w))}>×</button>
      </div>`) : h`<small>Aucune sélection</small>`}
      ${l.length > 10 || $ ? h`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${Y($)} @input=${(w) => {
      this.searches.set(e, F(w)), this.requestUpdate();
    }}>` : g}
      <select aria-label=${e} data-value="" @change=${(w) => {
      const A = F(w);
      _.some((v) => v.id === A) && (this.searches.delete(e), s(a ? [...x, A] : [A]));
    }}><option value="">${a ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((w) => h`<optgroup label=${w ? "Dans la zone" : "Autres entités"}>
          ${_.filter((A) => A.local === w).slice(0, 100).map((A) => h`<option value=${A.id}>${A.label}</option>`)}
        </optgroup>`)}
      </select>
      ${_.length > 100 ? h`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : g}
      ${o && n !== void 0 ? h`<button type="button" @click=${() => s(void 0)}>Suivre la zone</button>` : g}
      ${l.some((w) => !w.matching) ? this.checkbox("Afficher les sources atypiques", z, (w) => {
      w ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : g}
    </div>`;
  }
  sourceUnavailable(e) {
    const t = M(this.hass?.states, e);
    return this.hass?.states && (!t || ["unavailable", "unknown"].includes(t.state));
  }
  category(e, t, n, a, s = t) {
    return h`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${Y(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${s ? a : h`<small>Activez ce réglage pour choisir ses sources.</small>`}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = e.openings?.items ?? Ao(this.hass, e), n = yo(e), a = !n.length, s = e.openings?.enabled ?? (!!e.openings || n.some((p) => gi(e, p) && Z(e.metrics?.[p.key]) && e.metrics?.[p.key]?.opening_visibility !== "hidden")), o = (p) => this.changeConfig({ ...e, openings: { ...e.openings ?? { enabled: s }, items: p } }), r = new Set(n.flatMap(({ key: p }) => e.metrics?.[p]?.entities ?? [])), c = ci(this.hass, "opening", e.area), l = new Map(t.map((p) => [p.entity, p])), u = (p) => o(p?.map((m) => l.get(m) ?? { entity: m })), d = Ce(t, ({ entity: p }) => p, (p, m) => {
      const { entity: b } = p, f = c.find(($) => $.id === b)?.label ?? b, y = ($) => o(t.map((z) => z === p ? { ...p, ...$ } : z)), x = ($) => {
        const z = [...t], _ = m + $;
        _ < 0 || _ >= z.length || ([z[m], z[_]] = [z[_], z[m]], o(z.map((w) => ({ ...w, legacy_group: void 0 }))));
      };
      return h`<details class="opening-entry" data-entity=${b}>
        <summary>${f}</summary>
        <fieldset>
          <label>Type
            <select data-value=${p.type ?? "auto"}
              @change=${($) => y({ type: F($) })}>
              ${Fe({ auto: "Automatique", ...Object.fromEntries(Object.entries(at).map(([$, z]) => [$, z.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${p.type === "custom" ? h`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([$, z]) => this.selector(
        z,
        { icon: {} },
        p[$],
        (_) => y({ [$]: typeof _ == "string" ? _.trim() : void 0 }),
        () => h`<label>${z}<input .value=${Y(p[$] ?? "")} placeholder="mdi:door"
                @change=${(_) => y({ [$]: F(_).trim() })}></label>`
      ))}
          ` : g}
          <label>Affichage
            <select data-value=${p.visibility ?? "always"}
              @change=${($) => y({ visibility: F($) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${f}`} aria-disabled=${String(m === 0)} @click=${() => x(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${f}`} aria-disabled=${String(m === t.length - 1)} @click=${() => x(1)}>↓</button>
          </div>
        </fieldset>
      </details>`;
    });
    return {
      display: h`<fieldset class="room-settings-group">
        <legend>Dans le bandeau</legend>
        ${this.checkbox(
        "Activer : Ouvertures",
        s,
        (p) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: p } })
      )}
        ${s ? d : g}
      </fieldset>`,
      sources: h`<fieldset class="room-settings-group" aria-label="Ouvertures">
        ${this.picker("Ajouter une ouverture", "opening", a ? e.openings?.items?.map((p) => p.entity) : t.map((p) => p.entity), !0, u, a, r)}
      </fieldset>`,
      legacy: n.length ? h`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((p) => {
        const m = e.metrics?.[p.key], b = [...new Set(m?.entities)], y = gi(e, p) && Z(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && b.length > 0 && b.every(($) => !l.has($)), x = () => {
          const $ = m?.opening_icon && Vt[m.opening_icon], z = b.map((S) => ({
            entity: S,
            type: "custom",
            icon: $ && $.closed || m?.icon?.trim() || p.inactiveIcon,
            open_icon: $ && $.open || m?.icon?.trim() || p.icon,
            visibility: m?.opening_visibility === "open" ? "open" : "always",
            legacy_group: p.key
          })), _ = { ...e.metrics };
          delete _[p.key];
          const w = Mn(e), A = (S) => {
            const E = S.legacy_group, C = !E || e.indicator_order?.includes("openings") && !e.indicator_order.includes(E);
            return w.indexOf(C ? "openings" : E) * 3 + (E === "doors" ? 0 : E === "windows" ? 1 : 2);
          }, v = [...t, ...z].sort((S, E) => A(S) - A(E)), k = {
            ...e,
            [p.field]: void 0,
            metrics: _,
            openings: { ...e.openings, items: v }
          };
          delete k[p.field], this.changeConfig(k);
        };
        return h`${this.renderMetric(e, p)}
              ${y ? h`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${x}>Séparer : ${p.label}</button>` : g}`;
      })}
      </fieldset></details>` : g
    };
  }
  renderMetric(e, t) {
    const { key: n, label: a, field: s } = t, o = e.metrics?.[n], r = gi(e, t) && Z(o) && o?.opening_visibility !== "hidden", c = o?.mode ?? "icon";
    return this.category(a, r, (l) => {
      const u = { ...o };
      l && (delete u.visible, u.mode === "hidden" && delete u.mode, u.opening_visibility === "hidden" && delete u.opening_visibility), this.changeConfig({ ...e, [s]: l, ...l && o ? { metrics: { ...e.metrics, [n]: u } } : {} });
    }, h`<fieldset aria-label=${a}>
      ${this.picker(a, t, o?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      ${r ? h`<label>Afficher
        <select data-value=${o?.active_only || o?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", F(l) === "open") : this.changeMetric(n, "opening_visibility", F(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${c !== "value" ? h`<details><summary>Pictogramme</summary><fieldset>
             ${n === "doors" || n === "windows" ? h`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", F(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Vt).map(([l, u]) => h`<option value=${l}>${u.label}</option>`)}
                 </select>
               </label>` : g}
        ${o?.opening_icon ? g : this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => h`<label>Icône personnalisée<input .value=${Y(o?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", F(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : g}` : g}
    </fieldset>`, r || n === "presence");
  }
  precisionSelection(e) {
    return h`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(F(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => h`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return h`
      <label><input type="checkbox" .checked=${Y(t)}
          @change=${(a) => n(a.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [me[0], me[1]], n = e.ambient_enabled !== !1, a = e.ambient_device, s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
    for (const [v, k] of Object.entries(this.hass?.entities ?? {})) {
      if (!v.startsWith("sensor.") || !k?.device_id || k.hidden || k.entity_category) continue;
      const S = M(this.hass?.states, v);
      (!S || !S.attributes.device_class && ["unknown", "unavailable"].includes(S.state)) && o.add(k.device_id);
    }
    const r = t.map((v) => ci(this.hass, v, e.area).filter((k) => {
      const S = M(this.hass?.entities, k.id);
      if (!k.matching || S?.hidden || S?.entity_category) return !1;
      const E = S?.device_id, C = M(this.hass?.devices, E);
      return E && C && s.set(E, C.name_by_user || C.name || E), !0;
    })), c = r.map((v) => v.filter((k) => !a || M(this.hass?.entities, k.id)?.device_id === a)), l = (v) => {
      const k = { ...e.metrics }, S = { ...e, metrics: k, ambient_device: v || void 0 };
      if (v) for (const [E, C] of t.entries()) {
        const N = r[E].filter((T) => M(this.hass?.entities, T.id)?.device_id === v).map((T) => T.id), O = k[C.key];
        k[C.key] = { ...O, entities: N.length === 1 && !o.has(v) ? N : [] }, S[C.field] = N.length > 0, N.length && !Z(O) && (k[C.key] = { ...k[C.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(S);
    }, u = (v) => e[`show_${v}`] !== !1 && Z(e.metrics?.[v]), d = e.history ?? {}, p = (v) => this.changeConfig({ ...e, history: { ...d, ...v } }), m = t.filter(({ key: v }) => u(v) && e.metrics?.[v]?.mode !== "console"), b = d.style && d.style !== "off" && m.some(({ key: v }) => d[v] !== !1), f = d.profile ?? "custom", y = tc(Us(
      this.hass?.themes?.darkMode,
      Ae(e) === "immersive",
      e.background_opacity
    )), x = fi(this.hass, e.area), $ = M(this.hass?.areas, e.area), z = this.advanced.has("ambient"), _ = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, w = e.background?.cozy && _[e.background.cozy], A = (v, k) => {
      const [S, E] = hi(d, v);
      return h`${["min", "max"].map((C, N) => h`<label>${k} · ${N ? "maximum" : "minimum"} (${v === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${Y(String(N ? E : S))}
          @change=${(O) => {
        const T = O.target, R = T.valueAsNumber;
        if (!Number.isFinite(R) || (N ? R <= S : R >= E) || v === "humidity" && (R < 0 || R > 100)) {
          T.value = String(N ? E : S), T.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), T.reportValidity(), T.setCustomValidity("");
          return;
        }
        p({ [`${v}_${C}`]: R });
      }}></label>`)}`;
    };
    return {
      sources: h`<details><summary>Sources de température et d’humidité</summary><fieldset>
        <label>Appareil de mesure<select data-value=${a ?? ""} @change=${(v) => l(F(v))}>
          <option value="">Zone ou sélection manuelle</option>
          ${a && !s.has(a) ? h`<option value=${a}>Appareil indisponible</option>` : g}
          ${Array.from(s, ([v, k]) => h`<option value=${v}>${k}</option>`)}
        </select></label>
        ${t.map((v, k) => {
        const { key: S, label: E } = v, C = e.metrics?.[S], N = C?.entities, O = z ? ci(this.hass, v, e.area) : c[k], T = N?.[0], R = [];
        return N || En(this.hass, v, C, $, x, R), a && !O.length && !T ? g : h`${a && O.length === 1 && T === O[0].id ? g : h`<label>${E}<select aria-label=${E} data-value=${T ?? (N || a ? "-" : "")}
            @change=${(j) => {
          const W = F(j);
          this.changeMetric(S, "entities", W === "-" ? [] : W ? [W] : void 0);
        }}>
            ${a ? g : h`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${T && !O.some((j) => j.id === T) ? h`<option value=${T}>${T} · à vérifier</option>` : g}
            ${O.map((j) => h`<option value=${j.id}>${j.local ? "Zone · " : ""}${j.label}</option>`)}
          </select></label>
          ${R[0] ? h`<small data-auto-source=${S}>Détecté dans la zone ·
            ${O.find((j) => j.id === R[0])?.label ?? R[0]}</small>` : g}
          ${(N ?? R).filter((j) => this.sourceUnavailable(j)).map((j) => h`<small>Source indisponible · ${j}</small>`)}
          ${N && N.length > 1 ? h`<small>Sources configurées : ${N.join(", ")}.</small>` : g}
          ${!T && a && o.has(a) ? h`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !T && (a ? O.length > 1 : !N && O.filter((j) => j.local).length > 1 && !Tn(t[k], M(this.hass?.areas, e.area))) ? h`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : g}`}`;
      })}
        ${this.checkbox("Afficher les sources atypiques", z, (v) => {
        v ? this.advanced.add("ambient") : this.advanced.delete("ambient"), this.requestUpdate();
      })}
      </fieldset></details>`,
      display: h`<fieldset class="room-settings-group">
        <legend>Température et humidité</legend>
        ${this.checkbox(
        "Activer : Ambiance intérieure",
        n,
        (v) => this.changeConfig({ ...e, ambient_enabled: v })
      )}
        ${n ? t.map(({ key: v, field: k }, S) => this.checkbox(
        `Afficher ${S ? "l’humidité" : "la température"}`,
        u(v),
        (E) => {
          const C = { ...e.metrics?.[v] };
          E && (delete C.visible, C.mode === "hidden" && delete C.mode), this.changeConfig({ ...e, [k]: E, ...e.metrics?.[v] ? { metrics: { ...e.metrics, [v]: C } } : {} });
        }
      )) : g}
        ${n && m.some((v) => v.key === "temperature") ? h`
          ${this.checkbox(
        "Afficher la tendance thermique",
        (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
        (v) => this.changeMetric("temperature", "show_trend", v)
      )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? h`<small role="status">${this.trend.reason}</small>` : g}` : g}
      </fieldset>`,
      curves: n && m.length ? h`<details><summary>Courbes et confort</summary><fieldset>
        <label>Historique graphique<select data-value=${d.style === "wave" ? "fine" : d.style ?? "off"}
          @change=${(v) => p({ style: F(v) })}>${Fe(Ls)}</select></label>
          ${d.style && d.style !== "off" ? m.map(({ key: v, label: k }) => this.checkbox(`Historique · ${k}`, d[v] !== !1, (S) => p({ [v]: S }))) : g}
          ${b ? h`
          ${d.coloring !== "comfort" ? m.filter(({ key: v }) => d[v] !== !1).map(({ key: v, label: k }) => h`<label>Couleur · ${k}
              <input type="color" aria-label=${`Couleur · ${k}`} .value=${d[`${v}_color`] ?? y[v]}
                @input=${(S) => p({ [`${v}_color`]: F(S) })}>
            </label>`) : g}
          ${Bs(d.style) ? h`
            <label>Largeur<select aria-label="Largeur" data-value=${d.width ?? "card"}
              @change=${(v) => p({ width: F(v) })}>${Fe(Rs)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${d.layout ?? "overlay"}
              @change=${(v) => p({ layout: F(v) })}>${Fe(Fs)}</select></label>
            ${this.checkbox("Différencier les courbes", !!d.differentiate, (v) => p({ differentiate: v }))}
          ` : g}
          <label>Coloration<select data-value=${d.coloring ?? "fixed"}
            @change=${(v) => p({ coloring: F(v) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>
          <label>Opacité des courbes · ${d.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(d.opacity ?? 42)}
            @input=${(v) => p({ opacity: Number(F(v)) })}></label>
          <label>Période<select data-value=${d.period ?? 6} @change=${(v) => p({ period: Number(F(v)) })}>
            ${[3, 6, 12, 24].map((v) => h`<option value=${v}>${v} h</option>`)}</select></label>
          ` : g}
          ${this.checkbox("Colorer également les valeurs actuelles", !!d.color_values, (v) => p({ color_values: v }))}
          ${d.color_values || b && d.coloring === "comfort" ? h`
            <label>Profil de confort<select data-value=${f} @change=${(v) => p({ profile: F(v) })}>
              ${Object.entries(wi).map(([v, [k]]) => h`<option value=${v}>${k}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${hi(d, "temperature").join(" à ")} °C · ${hi(d, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!d.profile && w ? h`<small>Suggestion d’après l’illustration : ${wi[w][0]}.</small>` : g}
            ${f === "custom" ? h`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: v }) => d.color_values || d[v] !== !1).map(({ key: v, label: k }) => A(v, k))}
            </fieldset></details>` : g}` : g}
      </fieldset></details>` : g
    };
  }
  equipment(e, t) {
    const n = t === "lighting", a = e[t], s = !!a && a.enabled !== !1, o = a?.information ?? s, r = e.lighting ?? {}, c = e.climate ?? {}, l = ft(c), u = mi(e), d = (T) => {
      const R = { enabled: s, information: o, ...a, ...T };
      !n && !a && (R.auto_entity = !0);
      for (const j of Object.keys(R)) R[j] === void 0 && delete R[j];
      this.changeConfig({ ...e, [t]: R });
    }, p = Ei(this.hass, e.area, "climate"), m = c.entity ?? (c.auto_entity && p.length === 1 ? p[0] : void 0), b = M(this.hass?.states, m), { modes: f, single: y, range: x, on: $, off: z } = No(b), _ = y || x, w = {
      band_icon: o && l.band_icon,
      band_name: o && l.band_name,
      band_targets: o && l.band_targets
    }, A = (T) => {
      const R = { ...w, ...T };
      d({ ...R, information: !0 });
    }, v = ia(this.hass, e.area, r).map(({ id: T }) => qo(M(this.hass?.states, T))), k = !r.global_entity && v.length > 1, S = !!r.global_entity || o && v.length === 1, E = s && r.show_power !== !1 && !r.tap_details, C = a ? {} : { information: !0 }, N = n ? h`
      ${this.picker(
      "Éclairage global",
      "light",
      r.global_entity ? [r.global_entity] : [],
      !1,
      (T) => d({ ...C, global_entity: T?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      r.entities,
      !0,
      (T) => d({ ...C, entities: T }),
      !0,
      r.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      c.entity ? [c.entity] : c.auto_entity ? void 0 : [],
      !1,
      (T) => d({ ...C, entity: T?.[0], auto_entity: T === void 0 })
    );
    return h`<details><summary>${n ? "Éclairage" : "Chauffage et climatisation"}</summary>
      <fieldset class="room-settings-group"><legend>Appareils</legend>${N}</fieldset>
      <fieldset class="room-settings-group"><legend>${u ? "Dans le bandeau" : "Informations"}</legend>
        ${u ? n ? h`<label>Affichage<select data-value=${o ? r.display ?? "auto" : "hidden"}
          @change=${(T) => d({
      information: F(T) !== "hidden",
      display: F(T) === "hidden" ? r.display : F(T) === "auto" ? void 0 : F(T)
    })}>
          <option value="hidden">Masqué</option><option value="auto">Automatique</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : h`
          ${this.checkbox(
      "Afficher le chauffage / la climatisation",
      o,
      (T) => d({ information: T, ...T && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} })
    )}
          ${o ? h`
          ${this.checkbox("Afficher l’icône du mode", w.band_icon, (T) => A({ band_icon: T }))}
          ${this.checkbox("Afficher le nom du mode", w.band_name, (T) => A({ band_name: T }))}
          ${_ || w.band_targets || !b ? this.checkbox(
      "Afficher les consignes",
      w.band_targets,
      (T) => A({ band_targets: T })
    ) : g}
          ${w.band_icon || w.band_name || w.band_targets ? this.checkbox(
      "Masquer lorsque l’équipement est arrêté",
      !!c.hide_icon_when_off,
      (T) => A({ hide_icon_when_off: T })
    ) : g}` : g}` : h`
          ${s ? g : this.checkbox(
      "Afficher les informations sans commandes",
      o,
      (T) => d({ information: T })
    )}
          ${s || o ? h`<small>La présentation héritée affiche la première information disponible par appareil.</small>` : g}
        `}
        ${(o || !u && s) && (n || !l.explicit && !c.display) ? h`
          <fieldset>
            ${Object.entries(n ? fe : Se).map(([T, { label: R }]) => {
      const j = a?.readings ?? {}, W = M(j, T);
      if (n && u && (r.display && (T === "color" || T === "color_temperature") || (k || r.display === "icon") && T !== "power")) return g;
      const oe = !n || !u || !k && (!r.display || T === "power" && r.display !== "value");
      if (!W && n && T !== "power" && !v.some((re) => re?.[`show_${T}`]) || !W && !n && (T === "target_temperature" && !_ || !m || T === "current_temperature" && b?.attributes.current_temperature === void 0)) return g;
      const te = (re) => d({ readings: { ...j, [T]: { ...W, ...re } } });
      return h`${this.checkbox(R, Z(W), (re) => te({ visible: re, mode: W?.mode === "hidden" ? void 0 : W?.mode }))}
                ${Z(W) && oe ? h`<label>Icône · ${R}
                  <input .value=${Y(W?.icon ?? "")} placeholder="Par défaut"
                    @change=${(re) => te({ icon: F(re).trim() })}></label>` : g}`;
    })}
          </fieldset>
        ` : g}
      </fieldset>
      ${u ? h`
        ${o ? g : this.checkbox("Garder l’accès aux fiches quand les informations sont masquées", s, (T) => d({ enabled: T }))}
        ${n && S && (s || o) ? h`<fieldset class="room-settings-group"><legend>Geste sur la lumière</legend>
          <label>Appui<select data-value=${E ? "toggle" : "details"}
            @change=${(T) => d(F(T) === "details" ? { enabled: !0, tap_details: !0 } : { enabled: !0, show_power: !0, tap_details: !1 })}>
            <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir la fiche Home Assistant</option>
          </select></label>
          ${E ? this.checkbox(
      "Ouvrir la fiche Home Assistant par appui long",
      !r.disable_hold,
      (T) => d({ disable_hold: !T })
    ) : g}
        </fieldset>` : o && (n ? v.length : m) ? h`<small>Un appui ouvre la fiche Home Assistant de l’équipement.</small>` : g}
      ` : h`<fieldset class="room-settings-group">
        ${this.checkbox("Commandes", s, (T) => d({ enabled: T }))}
        ${s ? n ? h`
          ${Object.entries(ho).map(([T, R]) => {
      const j = T;
      return j === "show_power" || j !== "show_color_temperature" && (r[j] !== void 0 || v.some((W) => W?.[j])) ? this.checkbox(
        R,
        r[j] !== !1,
        (W) => d({ [j]: W })
      ) : g;
    })}
        ` : m ? h`
          ${Object.entries(po).map(([T, R]) => {
      const j = T;
      return j === "show_setpoint" && (y || c.show_setpoint !== void 0) || j === "show_turn_on" && ($ || c.show_turn_on !== void 0) || j === "show_turn_off" && (z || f?.includes("off") || c.show_turn_off !== void 0) ? this.checkbox(R, c[j] !== !1, (W) => d({ [j]: W })) : g;
    })}
          ${f?.some((T) => Object.hasOwn(Ge, T)) || Object.keys(c.modes ?? {}).length ? h`<strong>Modes proposés</strong>` : g}
          ${Object.entries(Ge).filter(([T]) => f?.includes(T) || c.modes?.[T] !== void 0).map(([T, R]) => this.checkbox(
      R,
      c.modes?.[T] !== !1,
      (j) => d({ modes: { ...c.modes, [T]: j } })
    ))}
        ` : g : g}
      </fieldset>`}
    </details>`;
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], a = Math.min(this.zoneIndex, n.length - 1), s = n[a], o = e.scene ? zn(e.scene) : e.url, r = (l) => t({
      ...e,
      zones: n.map((u, d) => d === a ? { ...u, ...l } : u)
    }), c = (l, u, d) => this.picker(l, "zone", u ? [u] : [], !1, (p) => {
      p?.[0] && d(p[0]);
    }, !1);
    return h`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? pt(n.length, c("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : g}
        ${s ? h`
          <label>Zone active<select data-value=${a} @change=${(l) => {
      this.zoneIndex = Number(F(l)), this.requestUpdate();
    }}>${n.map((l, u) => h`<option value=${u}>${u + 1} · ${l.entity}</option>`)}</select></label>
          ${c("Entité de la zone", s.entity, (l) => r({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? h`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const u = l.currentTarget.getBoundingClientRect(), d = (p) => Math.min(100, Math.max(0, Math.round(p * 1e3) / 10));
      r({ x: d((l.clientX - u.left) / u.width), y: d((l.clientY - u.top) / u.height) });
    }}>
              <img alt="" src=${o ?? ""} referrerpolicy="no-referrer">
              ${n.map((l, u) => h`<b ?data-current=${u === a}
                style=${`left:${l.x}%;top:${l.y}%`}>${u + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, u]) => h`<label>${u} · ${s[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(s[l] ?? 100)}
                @input=${(d) => r({ [l]: d.target.valueAsNumber })}>
            </label>`)}
          ${s.layer ? g : h`
            ${s.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!s.dynamic,
      (l) => r({ dynamic: l })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${s.color ?? "#ffad56"}
              @change=${(l) => r({ color: F(l) })}></label>`}
          ${["mask", "layer"].map((l) => h`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${Y(s[l] ?? "")}
              @change=${(u) => {
      const d = u.target;
      d.setCustomValidity(!d.value || Mi(d.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), d.reportValidity() && r({ mask: void 0, layer: void 0, [l]: d.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, u) => u !== a) })}>
            Supprimer cette zone</button>` : g}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = Ae(e) === "lighting", a = (r, c = !1) => {
      const l = { ...e };
      c && !n && (l.mode = r ? "immersive" : "standard");
      const u = { ...t };
      delete u.url, delete u.scene, delete u.cozy, c && t.cozy !== r?.cozy && delete u.sources, r || Object.keys(u).length ? l.background = { ...u, ...r } : delete l.background, this.changeConfig(l);
    }, s = this.renderRoot.querySelector(".decor-gallery")?.open, o = t.cozy ?? (n || t.scene || t.url ? void 0 : "salon");
    return {
      basic: h`<details class="decor-gallery" @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !o)}
            @click=${() => a(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(nt).map((r) => h`
            <button type="button" aria-pressed=${String(o === r)}
              @click=${() => a({ cozy: r }, !0)}>
              <img alt="" loading="lazy" src=${Si(r)}>Cozy · ${r === "salon-rustique" ? "Salon rustique" : It[r][0]}
            </button>`) : g}
        </div>
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(It).map((r) => h`
              <button type="button" aria-pressed=${String(t.scene === r)}
                @click=${() => a({ scene: r }, !0)}>
                <img alt="" loading="lazy" src=${zn(r)}
                  @error=${(c) => {
        c.target.hidden = !0;
      }}>${It[r][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? h`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${Y(t.url ?? "")}
            @input=${(r) => {
        const c = r.target;
        c.setCustomValidity(!c.value || co(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
      }}
            @change=${(r) => {
        const c = r.target;
        c.reportValidity() && a(c.value ? { url: c.value } : void 0, !0);
      }}>
        </label>
      </fieldset>
    </details>`,
      sources: o ? h`<details><summary>Sources lumineuses du décor</summary><fieldset>
        <small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${nt[o].map((r, c) => {
        if (_n(o, c) === "binary_sensor") return g;
        const l = t.sources?.[c] || void 0, u = _n(o, c);
        return pt(`${o}-${c}`, this.picker(r, u, l ? [l] : [], !1, (d) => {
          const p = nt[o].map((m, b) => t.sources?.[b] ?? "");
          p[c] = d?.[0] ?? "", a({ ...t, cozy: o, sources: p });
        }, !1));
      })}
      </fieldset></details>` : g,
      framing: !n || o || t.scene || t.url ? h`<details><summary>Cadrage du décor</summary><fieldset>
        ${[
        ["x", "Position horizontale", 50],
        ["y", "Position verticale", 50],
        ["zoom", "Zoom", 100],
        ["shade", "Voile de contraste", o === "salon-rustique" ? 0 : 8],
        ["opacity", "Opacité de l’image", 100]
      ].map(([r, c, l]) => h`
          <label>${c} · ${t[r] ?? l} %
            <input type="range" min=${r === "zoom" ? 100 : 0} max=${r === "zoom" ? 300 : 100}
              .value=${String(t[r] ?? l)}
              @input=${(u) => a({ ...t, [r]: u.target.valueAsNumber })}>
          </label>`)}
      </fieldset></details>` : g,
      zones: t.scene || t.url ? h`<details><summary>Éclairage de l’image</summary><fieldset>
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
    const t = !e.room_icon && ot(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Ue(this.hass?.areas, e.area)), n = [...new Set(Mn(e, t).map((s) => Sn(s) ? "openings" : s))], a = (s, o) => {
      if (o < 0 || o >= n.length || n[o] === s) return;
      const r = n.filter((c) => c !== s);
      r.splice(o, 0, s), this.changeConfig({ ...e, indicator_order: r });
    };
    return h`<ol class="indicator-order">
          ${Ce(n, (s) => s, (s, o) => h`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), Sn(this.draggedGroup) || a(this.draggedGroup, o), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${st[s]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = s, r.dataTransfer?.setData("text/plain", st[s]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${st[s]}`} aria-disabled=${String(o === 0)}
                @click=${() => a(s, o - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${st[s]}`} aria-disabled=${String(o === n.length - 1)}
                @click=${() => a(s, o + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  renderTitle(e) {
    const t = Ae(e) === "lighting", n = !t && mi(e), a = n && ct(e.text_size) !== void 0, s = Ue(this.hass?.areas, e.area), o = !!s && (e.show_name === !1 || !!e.name?.trim() && e.name.trim() !== s), r = o && e.show_area !== !1 ? 18 : 20, c = t ? 18 : n ? r : 24;
    return h`
      ${this.checkbox("Afficher le titre", e.show_name !== !1, (l) => this.changeConfig({ ...e, show_name: l }))}
      ${o ? this.checkbox(
      e.show_name === !1 ? "Afficher la zone" : "Afficher la zone sous le titre",
      e.show_area !== !1,
      (l) => this.changeConfig({ ...e, show_area: l })
    ) : g}
      ${e.show_name !== !1 && a ? h`<small>Le titre suit la taille du texte réglée dans Apparence.</small>` : g}
      ${e.show_name !== !1 && !a ? h`
        <label>Taille maximale du titre (px)
          <input type="number" min="14" max=${n ? r : 36} .value=${String(n ? Math.min(e.title_size ?? r, r) : e.title_size ?? c)}
            @input=${(l) => {
      const u = l.currentTarget;
      u.value && u.validity.valid && this.changeConfig({ ...e, title_size: u.valueAsNumber });
    }} @change=${(l) => {
      const u = l.currentTarget;
      (!u.value || !u.reportValidity()) && (u.value = String(Math.min(e.title_size ?? c, Number(u.max))));
    }}>
        </label>
        ${n ? h`<small>Le bandeau limite le titre à 20 px, ou 18 px avec un sous-titre.</small>` : g}
      ` : g}
    `;
  }
  renderBackgroundSettings(e) {
    return Zt(e, (t, n) => {
      const a = { ...e };
      n === void 0 ? delete a[t] : a[t] = n, this.changeConfig(a);
    });
  }
  renderIllumination(e, t = !1) {
    return Fo(e, (n) => this.changeConfig({ ...e, ...n }), !t);
  }
  renderLighting(e, t) {
    const n = e.lighting_mode, a = this.gallery(e), s = (r) => {
      const c = this.config;
      if (!c) return;
      const l = { ...c.lighting_mode, ...r };
      l.primary === void 0 && delete l.primary, this.changeConfig({ ...c, lighting_mode: l });
    }, o = sd(
      this.hass,
      e,
      this.allLightingZones,
      (r) => {
        this.allLightingZones = r, this.requestUpdate();
      },
      s
    );
    return this.navigation.render({
      essentials: h`${t}${o.main}`,
      sources: {
        title: "Lumières secondaires",
        summary: `${o.count} sélectionnée${o.count === 1 ? "" : "s"} · Ajout et ordre`,
        fields: o.others
      },
      display: { title: "Titre et disposition", summary: "Titre et organisation des lampes", fields: h`
        ${this.renderTitle(e)}
        <label class="control">Disposition des lampes
          <select data-value=${n?.layout === "vertical" ? "vertical" : n?.arrangement ?? "line"}
            @change=${(r) => {
        const c = F(r);
        s(c === "vertical" ? { layout: "vertical" } : { layout: "horizontal", arrangement: c === "stack" ? "stack" : "line" });
      }}>
            <option value="line">En ligne</option><option value="stack">En pile</option><option value="vertical">Verticale</option>
          </select>
        </label>
      ` },
      appearance: { summary: "Fond, texte et illumination", fields: h`
        ${this.renderBackgroundSettings(e)}
        ${a.basic}
        ${a.framing}
        <fieldset aria-label="Illumination">
          ${this.renderIllumination(e, !0)}
          ${e.illumination !== "none" ? this.checkbox(
        "Halo de fond global",
        n?.global_glow === !0,
        (r) => s({ global_glow: r })
      ) : g}
        </fieldset>
      ` }
    });
  }
  changeMode(e, t) {
    const n = { ...e, mode: t };
    t === "lighting" && !e.mode && Ae(e) === "standard" && (n.lighting_mode = { ...e.lighting_mode, legacy_standard: !0 });
    const a = n.background;
    t === "standard" && n.lighting_mode?.legacy_standard && !a?.cozy && !a?.scene && !a?.url && delete n.mode, this.changeConfig(n);
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((_) => {
      const w = Ue(t, _);
      return w ? [{ id: _, name: w }] : [];
    }).sort((_, w) => _.name.localeCompare(w.name)), a = e.area && !Ue(t, e.area), s = Ae(e), o = h`
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (_) => this.changeText("area", typeof _ == "string" ? _ : ""),
      () => h`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(_) => this.changeText("area", F(_))}>
              <option value="">Aucune zone</option>
              ${a ? h`<option value=${e.area}>Zone indisponible</option>` : g}
              ${n.map(({ id: _, name: w }) => h`<option value=${_}>${w}</option>`)}
            </select>
            ${n.length === 0 ? h`<small>Aucune zone disponible.</small>` : g}
          `
    )}
          <label>Mode de la carte
            <select data-value=${s} @change=${(_) => this.changeMode(e, F(_))}>
              <option value="standard">Standard</option><option value="immersive">Immersif</option><option value="lighting">Éclairage</option>
            </select>
          </label>
          ${e.show_name !== !1 ? h`<label class="control">Nom
            <input id="name" .value=${Y(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
              @input=${(_) => this.changeText("name", F(_))}>
          </label>` : g}
    `;
    if (s === "lighting") return this.renderLighting(e, o);
    const { manual: r, ...c } = fo, l = e.background, u = s === "immersive", d = u ? this.gallery(e) : void 0, p = this.ambient(e), m = this.renderOpenings(e), b = this.equipment(e, "lighting"), f = this.equipment(e, "climate"), y = l?.sources?.[4], x = (_) => {
      const w = nt["salon-rustique"].map((A, v) => v === 4 ? _ : l?.sources?.[v] ?? "");
      this.changeConfig({ ...e, background: { ...l, sources: w } });
    }, $ = me[2], z = [me[0], me[1]].filter(({ field: _, key: w }) => e[_] !== !1 && Z(e.metrics?.[w]));
    return this.navigation.render({
      essentials: o,
      sources: { title: "Mesures et présence", summary: "Capteurs, valeurs et courbes", fields: h`
        ${p.display}
        ${e.ambient_enabled !== !1 ? p.sources : g}
        ${e.ambient_enabled !== !1 && z.length ? h`<details><summary>Valeurs et pictogrammes</summary><fieldset>
          ${z.map(({ key: _, label: w }) => {
        const A = e.metrics?.[_], v = A?.mode === "icon" || !A?.mode && _ === "humidity";
        return h`<strong>${w}</strong>
              ${_ === "temperature" ? this.precisionSelection(A?.precision) : g}
              ${this.checkbox(`Icône · ${w}`, v, (k) => this.changeMetric(_, "mode", k ? "icon" : "value"))}
              ${v ? this.selector(
          `Icône personnalisée · ${w}`,
          { icon: {} },
          A?.icon,
          (k) => this.changeMetric(_, "icon", typeof k == "string" ? k : void 0),
          () => h`<label>Icône personnalisée · ${w}<input .value=${Y(A?.icon ?? "")}
                  @change=${(k) => this.changeMetric(_, "icon", F(k))}></label>`
        ) : g}`;
      })}
        </fieldset></details>` : g}
        ${p.curves}
        ${this.renderMetric(e, $)}
      ` },
      openings: h`${m.sources}${m.display}${m.legacy}`,
      equipment: h`${b}${f}`,
      display: { title: "Titre et bandeau", summary: "Titre, icône et ordre des indicateurs", fields: h`
        <fieldset class="room-settings-group"><legend>Titre</legend>${this.renderTitle(e)}</fieldset>
        <fieldset class="room-settings-group"><legend>Bandeau</legend>
          ${mi(e) ? g : h`
            <label for="presentation">Présentation</label>
            <select id="presentation" data-value=${e.presentation ?? Cn}
              @change=${(_) => this.changeConfig({
        ...e,
        presentation: F(_)
      })}>
              ${Fe(c)}
              ${e.presentation === "manual" ? h`<option value="manual">${r}</option>` : g}
            </select>`}
          <label>Disposition du bandeau
            <select data-value=${e.band ?? "bottom"} @change=${(_) => this.changeConfig({
        ...e,
        band: F(_)
      })}>${Fe(bo)}</select>
          </label>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (_) => this.changeConfig({ ...e, show_more: _ }))}
        </fieldset>
        <details><summary>Ordre des indicateurs</summary>${this.renderIndicatorOrder(e)}</details>
        <details><summary>Icône de la pièce</summary><fieldset>
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${ot(e)} @change=${(_) => this.changeConfig({
        ...e,
        room_icon: F(_)
      })}>${Fe(vo)}</select>
        </label>
        ${ot(e) === "custom" ? this.selector(
        "Icône personnalisée de la pièce",
        { icon: {} },
        e.area_icon,
        (_) => this.changeText("area_icon", typeof _ == "string" ? _.trim() : ""),
        () => h`<label class="control">Icône personnalisée de la pièce
            <input .value=${Y(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(_) => this.changeText("area_icon", F(_).trim())}>
          </label>`
      ) : g}
        ${ot(e) !== "none" ? this.checkbox(
        "Colorer l’icône selon l’éclairage",
        e.color_icon ?? e.lighting?.show_indicator ?? !0,
        (_) => this.changeConfig({ ...e, color_icon: _ })
      ) : g}
        </fieldset></details>
      ` },
      appearance: { summary: u ? "Fond, décor et éclairage du décor" : "Fond et illumination", fields: h`
        <fieldset class="room-settings-group"><legend>Fond de la carte</legend>${this.renderBackgroundSettings(e)}</fieldset>
        ${d?.basic}
        ${d?.framing}
        ${d?.sources}
        ${d?.zones}
        ${u && l?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!y || this.advanced.has("fire"), (_) => {
        _ ? this.advanced.add("fire") : (this.advanced.delete("fire"), x("")), this.requestUpdate();
      }, h`<fieldset>${this.picker(
        "Foyer (capteur passif)",
        "binary_sensor",
        y ? [y] : [],
        !1,
        (_) => x(_?.[0] ?? ""),
        !1
      )}</fieldset>`) : g}
        ${u ? g : h`<fieldset class="room-settings-group"><legend>Illumination du fond</legend>
          ${this.renderIllumination(e)}
        </fieldset>`}
      ` }
    }, ["display", "sources", "openings", "equipment", "appearance"]);
  }
  static styles = [ji, Jt, od, J`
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
const Gt = "noctis-light-card", Pn = "noctis-light-card-editor";
function Ho(i) {
  return i === "horizontal" || i === "vertical" ? i : "auto";
}
class cd extends de {
  static properties = { hass: { attribute: !1 }, preview: { attribute: !1 }, editMode: { attribute: !1 } };
  config = {};
  lighting = new Lo(
    this,
    () => this.hass,
    () => jo(this),
    (e) => Pe(this, e)
  );
  static getConfigElement() {
    return document.createElement(Pn);
  }
  static getStubConfig() {
    return { type: `custom:${Gt}` };
  }
  setConfig(e) {
    if (!I(e) || e.entity !== void 0 && !_e(e.entity))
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
    const e = this.config, { effect: t, axis: n, strength: a } = Yn(e);
    return Ft("Noctis Lumière", h`
      <div class="tile" data-orientation=${Ho(e.orientation)}
        data-effect=${t} data-direction=${n} ?data-hide-state=${e.show_state === !1}
        style=${B({ "--lighting-intensity": String(a) })}>
        ${_e(e.entity) ? this.lighting.renderSingle(e.entity) : h`<div class="lighting-placeholder" title="Choisir une lumière">
              <ha-icon .icon=${"mdi:lightbulb-outline"}></ha-icon><span class="lighting-name">Choisir une lumière</span>
            </div>`}
      </div>`, e.background_opacity, e.background_blur, e.text_size);
  }
  static styles = [ji, Li, Ro, J`
    :host { --noctis-intrinsic-height: var(--row-height,var(--ha-section-grid-row-height,56px)) }
    /* A definite slot wins over the single-row intrinsic fallback, including in preview. */
    ha-card { display:block; container-type:size }
    .viewport, .tile { display:grid; grid-template:minmax(0,1fr) / minmax(0,1fr); min-inline-size:0; min-block-size:0 }
    .viewport { container-type:size; border-width:1px }
    .tile {
      --lighting-angle:90deg;
      --tile-icon:min(clamp(28px,26cqmin,48px),85cqw,65cqh);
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
    .tile[data-orientation=vertical] { --lighting-angle:180deg; --tile-limit:calc((100cqh - var(--tile-icon) - 14px) / 2.2) }
    .tile[data-orientation=vertical] :is(.lighting-lamp,.lighting-placeholder) {
      grid-template-columns:minmax(0,1fr); justify-items:center; text-align:center;
      padding:2px; row-gap:3px;
    }
    @container (min-height:78px) and (max-aspect-ratio: 6 / 5) {
      .tile[data-orientation=auto] { --lighting-angle:180deg; --tile-limit:calc((100cqh - var(--tile-icon) - 14px) / 2.2) }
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
  `];
}
class ld extends de {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = Jt;
  navigation = new Kt(this);
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, ht(this, n);
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = (a) => {
      (!a || _e(a)) && this.updateConfig("entity", a || void 0);
    }, n = Ho(e.orientation);
    return this.navigation.render({
      essentials: h`
        ${this.hass && customElements.get("ha-selector") ? vt(
        this.hass,
        "entity",
        "Lumière",
        { entity: { filter: [{ domain: "light" }] } },
        e.entity,
        t
      ) : h`<label>Lumière<input data-field="entity" placeholder="light.nom" pattern="light[.][a-z0-9_]+"
              .value=${Y(String(e.entity ?? ""))} @change=${(a) => {
        const s = a.currentTarget;
        s.reportValidity() && t(s.value);
      }}></label>`}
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
        <small>Toucher ou Entrée pour basculer la lumière. Appui long ou Maj + F10 pour ouvrir sa fiche.</small>`,
      appearance: { summary: "Fond, texte et illumination", fields: h`
        ${Zt(e, (a, s) => this.updateConfig(a, s))}
        ${Fo(e, (a) => {
        this.config = { ...e, ...a }, ht(this, this.config);
      })}` }
    });
  }
}
customElements.get(An) || customElements.define(An, rd);
customElements.get(Wt) || customElements.define(Wt, ad);
customElements.get(gn) || customElements.define(gn, ul);
customElements.get(gt) || customElements.define(gt, ll);
customElements.get(ln) || customElements.define(ln, Sc);
customElements.get(mt) || customElements.define(mt, zc);
const ke = window.customCards ??= [];
ke.some(({ type: i }) => i === Wt) || ke.push({
  type: Wt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
ke.some(({ type: i }) => i === gt) || ke.push({
  type: gt,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
ke.some(({ type: i }) => i === mt) || ke.push({
  type: mt,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
customElements.get(sn) || customElements.define(sn, Gr);
const hs = { today: Fr, rain: Hr, week: Ur };
for (const i of Object.keys(hs)) {
  const { tag: e, name: t, description: n } = xe[i];
  customElements.get(e) || customElements.define(e, hs[i]), ke.some(({ type: a }) => a === e) || ke.push({ type: e, name: t, description: n, preview: !0 });
}
customElements.get(Pn) || customElements.define(Pn, ld);
customElements.get(Gt) || customElements.define(Gt, cd);
ke.some(({ type: i }) => i === Gt) || ke.push({
  type: Gt,
  name: "Noctis Lumière",
  preview: !0,
  description: "Commande d’une lumière avec accès à sa fiche par appui long."
});
