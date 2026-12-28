const _e = {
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
}, Ki = "noctis-weather-card-editor", Gn = { field: "weather_entity", label: "Entité météo", domain: "weather", role: "weather" }, wt = {
  today: [
    Gn,
    { field: "outdoor_temperature_entity", label: "Capteur extérieur", domain: "sensor", device_class: "temperature", role: "outdoor" },
    { field: "sun_entity", label: "Source solaire", domain: "sun", role: "sun" },
    { field: "vigilance_entity", label: "Vigilance météo", domain: "sensor", role: "vigilance" }
  ],
  rain: [{ field: "rain_entity", label: "Pluie dans l’heure (Météo-France)", domain: "sensor", device_class: "timestamp", role: "rain" }],
  week: [Gn]
};
function Yi(i) {
  return i === "solid" || i === "none" ? i : "illustrated";
}
function ta(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.max(1, Math.min(7, Math.trunc(i))) : 7;
}
const Kt = globalThis, Sn = Kt.ShadowRoot && (Kt.ShadyCSS === void 0 || Kt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, zn = /* @__PURE__ */ Symbol(), Zn = /* @__PURE__ */ new WeakMap();
let ia = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== zn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Sn && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Zn.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Zn.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ae = (i) => new ia(typeof i == "string" ? i : i + "", void 0, zn), ee = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, a) => n + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[a + 1], i[0]);
  return new ia(t, i, zn);
}, wr = (i, e) => {
  if (Sn) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = Kt.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, Jn = Sn ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return ae(t);
})(i) : i;
const { is: xr, defineProperty: _r, getOwnPropertyDescriptor: kr, getOwnPropertyNames: Ar, getOwnPropertySymbols: Mr, getPrototypeOf: Sr } = Object, wi = globalThis, Kn = wi.trustedTypes, zr = Kn ? Kn.emptyScript : "", Cr = wi.reactiveElementPolyfillSupport, xt = (i, e) => i, Xi = { toAttribute(i, e) {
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
} }, na = (i, e) => !xr(i, e), Yn = { attribute: !0, type: String, converter: Xi, reflect: !1, useDefault: !1, hasChanged: na };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), wi.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Ke = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Yn) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && _r(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: a } = kr(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: s, set(r) {
      const o = s?.call(this);
      a?.call(this, r), this.requestUpdate(e, o, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Yn;
  }
  static _$Ei() {
    if (this.hasOwnProperty(xt("elementProperties"))) return;
    const e = Sr(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(xt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(xt("properties"))) {
      const t = this.properties, n = [...Ar(t), ...Mr(t)];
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
      for (const s of n) t.unshift(Jn(s));
    } else e !== void 0 && t.push(Jn(e));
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
    return wr(e, this.constructor.elementStyles), e;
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
      const a = (n.converter?.toAttribute !== void 0 ? n.converter : Xi).toAttribute(t, n.type);
      this._$Em = e, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const a = n.getPropertyOptions(s), r = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : Xi;
      this._$Em = s;
      const o = r.fromAttribute(t, a.type);
      this[s] = o ?? this._$Ej?.get(s) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, a) {
    if (e !== void 0) {
      const r = this.constructor;
      if (s === !1 && (a = this[e]), n ??= r.getPropertyOptions(e), !((n.hasChanged ?? na)(a, t) || n.useDefault && n.reflect && a === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: s, wrapped: a }, r) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? t ?? this[e]), a !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [s, a] of this._$Ep) this[s] = a;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, a] of n) {
        const { wrapped: r } = a, o = this[s];
        r !== !0 || this._$AL.has(s) || o === void 0 || this.C(s, void 0, a, o);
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
Ke.elementStyles = [], Ke.shadowRootOptions = { mode: "open" }, Ke[xt("elementProperties")] = /* @__PURE__ */ new Map(), Ke[xt("finalized")] = /* @__PURE__ */ new Map(), Cr?.({ ReactiveElement: Ke }), (wi.reactiveElementVersions ??= []).push("2.1.2");
const Cn = globalThis, Xn = (i) => i, ii = Cn.trustedTypes, Qn = ii ? ii.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, sa = "$lit$", Te = `lit$${Math.random().toFixed(9).slice(2)}$`, aa = "?" + Te, Er = `<${aa}>`, Fe = document, St = () => Fe.createComment(""), zt = (i) => i === null || typeof i != "object" && typeof i != "function", En = Array.isArray, Tr = (i) => En(i) || typeof i?.[Symbol.iterator] == "function", qi = `[ 	
\f\r]`, mt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, es = /-->/g, ts = />/g, qe = RegExp(`>|${qi}(?:([^\\s"'>=/]+)(${qi}*=${qi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), is = /'/g, ns = /"/g, ra = /^(?:script|style|textarea|title)$/i, oa = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = oa(1), nt = oa(2), re = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), ss = /* @__PURE__ */ new WeakMap(), je = Fe.createTreeWalker(Fe, 129);
function ca(i, e) {
  if (!En(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Qn !== void 0 ? Qn.createHTML(e) : e;
}
const Or = (i, e) => {
  const t = i.length - 1, n = [];
  let s, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = mt;
  for (let o = 0; o < t; o++) {
    const c = i[o];
    let l, u, d = -1, h = 0;
    for (; h < c.length && (r.lastIndex = h, u = r.exec(c), u !== null); ) h = r.lastIndex, r === mt ? u[1] === "!--" ? r = es : u[1] !== void 0 ? r = ts : u[2] !== void 0 ? (ra.test(u[2]) && (s = RegExp("</" + u[2], "g")), r = qe) : u[3] !== void 0 && (r = qe) : r === qe ? u[0] === ">" ? (r = s ?? mt, d = -1) : u[1] === void 0 ? d = -2 : (d = r.lastIndex - u[2].length, l = u[1], r = u[3] === void 0 ? qe : u[3] === '"' ? ns : is) : r === ns || r === is ? r = qe : r === es || r === ts ? r = mt : (r = qe, s = void 0);
    const m = r === qe && i[o + 1].startsWith("/>") ? " " : "";
    a += r === mt ? c + Er : d >= 0 ? (n.push(l), c.slice(0, d) + sa + c.slice(d) + Te + m) : c + Te + (d === -2 ? o : m);
  }
  return [ca(i, a + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Ct {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let a = 0, r = 0;
    const o = e.length - 1, c = this.parts, [l, u] = Or(e, t);
    if (this.el = Ct.createElement(l, n), je.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = je.nextNode()) !== null && c.length < o; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(sa)) {
          const h = u[r++], m = s.getAttribute(d).split(Te), b = /([.?@])?(.*)/.exec(h);
          c.push({ type: 1, index: a, name: b[2], strings: m, ctor: b[1] === "." ? qr : b[1] === "?" ? Ir : b[1] === "@" ? Dr : xi }), s.removeAttribute(d);
        } else d.startsWith(Te) && (c.push({ type: 6, index: a }), s.removeAttribute(d));
        if (ra.test(s.tagName)) {
          const d = s.textContent.split(Te), h = d.length - 1;
          if (h > 0) {
            s.textContent = ii ? ii.emptyScript : "";
            for (let m = 0; m < h; m++) s.append(d[m], St()), je.nextNode(), c.push({ type: 2, index: ++a });
            s.append(d[h], St());
          }
        }
      } else if (s.nodeType === 8) if (s.data === aa) c.push({ type: 2, index: a });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(Te, d + 1)) !== -1; ) c.push({ type: 7, index: a }), d += Te.length - 1;
      }
      a++;
    }
  }
  static createElement(e, t) {
    const n = Fe.createElement("template");
    return n.innerHTML = e, n;
  }
}
function ct(i, e, t = i, n) {
  if (e === re) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const a = zt(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = ct(i, s._$AS(i, e.values), s, n)), e;
}
class Nr {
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
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? Fe).importNode(t, !0);
    je.currentNode = s;
    let a = je.nextNode(), r = 0, o = 0, c = n[0];
    for (; c !== void 0; ) {
      if (r === c.index) {
        let l;
        c.type === 2 ? l = new ut(a, a.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(a, c.name, c.strings, this, e) : c.type === 6 && (l = new Pr(a, this, e)), this._$AV.push(l), c = n[++o];
      }
      r !== c?.index && (a = je.nextNode(), r++);
    }
    return je.currentNode = Fe, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class ut {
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
    e = ct(this, e, t), zt(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== re && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Tr(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && zt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Fe.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Ct.createElement(ca(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const a = new Nr(s, this), r = a.u(this.options);
      a.p(t), this.T(r), this._$AH = a;
    }
  }
  _$AC(e) {
    let t = ss.get(e.strings);
    return t === void 0 && ss.set(e.strings, t = new Ct(e)), t;
  }
  k(e) {
    En(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const a of e) s === t.length ? t.push(n = new ut(this.O(St()), this.O(St()), this, this.options)) : n = t[s], n._$AI(a), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Xn(e).nextSibling;
      Xn(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class xi {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, s, a) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = a, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = f;
  }
  _$AI(e, t = this, n, s) {
    const a = this.strings;
    let r = !1;
    if (a === void 0) e = ct(this, e, t, 0), r = !zt(e) || e !== this._$AH && e !== re, r && (this._$AH = e);
    else {
      const o = e;
      let c, l;
      for (e = a[0], c = 0; c < a.length - 1; c++) l = ct(this, o[n + c], t, c), l === re && (l = this._$AH[c]), r ||= !zt(l) || l !== this._$AH[c], l === f ? e = f : e !== f && (e += (l ?? "") + a[c + 1]), this._$AH[c] = l;
    }
    r && !s && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class qr extends xi {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class Ir extends xi {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class Dr extends xi {
  constructor(e, t, n, s, a) {
    super(e, t, n, s, a), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = ct(this, e, t, 0) ?? f) === re) return;
    const n = this._$AH, s = e === f && n !== f || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, a = e !== f && (n === f || s);
    s && this.element.removeEventListener(this.name, this, n), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Pr {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    ct(this, e);
  }
}
const jr = { I: ut }, Rr = Cn.litHtmlPolyfillSupport;
Rr?.(Ct, ut), (Cn.litHtmlVersions ??= []).push("3.3.3");
const Fr = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const a = t?.renderBefore ?? null;
    n._$litPart$ = s = new ut(e.insertBefore(St(), a), a, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const Tn = globalThis;
let pe = class extends Ke {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Fr(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return re;
  }
};
pe._$litElement$ = !0, pe.finalized = !0, Tn.litElementHydrateSupport?.({ LitElement: pe });
const Lr = Tn.litElementPolyfillSupport;
Lr?.({ LitElement: pe });
(Tn.litElementVersions ??= []).push("4.2.2");
const Ie = (i) => i ?? f;
const Ee = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, _i = (i) => (...e) => ({ _$litDirective$: i, values: e });
let ki = class {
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
const la = "important", Hr = " !" + la, B = _i(class extends ki {
  constructor(i) {
    if (super(i), i.type !== Ee.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const a = typeof s == "string" && s.endsWith(Hr);
        n.includes("-") || a ? t.setProperty(n, a ? s.slice(0, -11) : s, a ? la : "") : t[n] = s;
      }
    }
    return re;
  }
});
const { I: Ur } = jr, as = (i) => i, Wr = (i) => i.strings === void 0, rs = () => document.createComment(""), ft = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const a = n.insertBefore(rs(), s), r = n.insertBefore(rs(), s);
    t = new Ur(a, r, i, i.options);
  } else {
    const a = t._$AB.nextSibling, r = t._$AM, o = r !== i;
    if (o) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== r._$AU && t._$AP(c);
    }
    if (a !== s || o) {
      let c = t._$AA;
      for (; c !== a; ) {
        const l = as(c).nextSibling;
        as(n).insertBefore(c, s), c = l;
      }
    }
  }
  return t;
}, De = (i, e, t = i) => (i._$AI(e, t), i), Br = {}, On = (i, e = Br) => i._$AH = e, Vr = (i) => i._$AH, Ii = (i) => {
  i._$AR(), i._$AA.remove();
};
const J = _i(class extends ki {
  constructor(i) {
    if (super(i), i.type !== Ee.PROPERTY && i.type !== Ee.ATTRIBUTE && i.type !== Ee.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Wr(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === re || e === f) return e;
    const t = i.element, n = i.name;
    if (i.type === Ee.PROPERTY) {
      if (e === t[n]) return re;
    } else if (i.type === Ee.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return re;
    } else if (i.type === Ee.ATTRIBUTE && t.getAttribute(n) === e + "") return re;
    return On(i), e;
  }
});
function Ue(i) {
  if (!(typeof i != "number" || !Number.isFinite(i)))
    return Math.min(100, Math.max(0, i));
}
function Gr(i, e, t = 100) {
  const n = Ue(i), s = n ?? t;
  return p`
    <label>Opacité du fond
      <input type="range" min="0" max="100" step="1" aria-label="Opacité du fond"
        aria-valuetext=${`${s} %`} .value=${J(String(s))}
        @input=${(a) => e(a.currentTarget.valueAsNumber)}>
      <output>${s} %</output>
    </label>
    ${n === void 0 ? f : p`
      <button type="button" @click=${() => e(void 0)}>Reprendre l’opacité d’origine</button>
    `}
  `;
}
const da = 20;
function Ai(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.min(da, Math.max(0, i)) : 0;
}
function Mi(i, e, t = 100) {
  const n = Ai(i.background_blur);
  return p`<div class="noctis-appearance">
    ${t === null ? f : Gr(i.background_opacity, (s) => e("background_opacity", s), t)}
    <label>Flou d’arrière-plan
      <input type="range" min="0" max=${da} step="1" aria-label="Flou d’arrière-plan"
        aria-valuetext=${n === 0 ? "Désactivé" : `${n} px`} .value=${J(String(n))}
        @input=${(s) => e("background_blur", s.currentTarget.valueAsNumber)}>
      <output>${n === 0 ? "Désactivé" : `${n} px`}</output>
    </label>
  </div>`;
}
function O(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function z(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function Yt(i, e) {
  const t = z(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Si(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
function Le(i, e) {
  i.dispatchEvent(new CustomEvent("hass-more-info", {
    detail: { entityId: e },
    bubbles: !0,
    composed: !0
  }));
}
function G(i) {
  if (!O(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
function zi(i, e, t, n, s, a) {
  return p`<ha-selector data-field=${e} .hass=${i} .label=${t} .selector=${n} .value=${s}
    .required=${!1} @value-changed=${(r) => {
    r.stopPropagation(), a(r.detail.value);
  }}></ha-selector>`;
}
const ua = {
  weather: { domain: "weather" },
  sun: { domain: "sun" },
  outdoor: { domain: "sensor", device_class: "temperature" },
  temperature: { domain: "sensor", device_class: "temperature" },
  humidity: { domain: "sensor", device_class: "humidity" },
  power: { domain: "sensor", device_class: "power" },
  rain: { domain: "sensor", device_class: "timestamp" },
  vigilance: { domain: "sensor" },
  alarm: { domain: "alarm_control_panel" }
};
function ha(i) {
  return !i || i.state === "unavailable" || i.state === "unknown";
}
function pa(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
function os(i, e) {
  const t = z(i?.entities, e.entity_id), n = t?.area_id ?? z(i?.devices, t?.device_id)?.area_id, s = z(i?.areas, n)?.name;
  return /(?:^|[^a-z])(?:exterieur|outdoor|dehors|outside|jardin|terrasse)(?:$|[^a-z])/.test(
    pa(`${s ?? ""} ${e.entity_id} ${e.attributes.friendly_name ?? ""}`)
  );
}
function Zr(i) {
  const e = i.attributes.options;
  return Array.isArray(e) && ["green", "yellow", "orange", "red"].every((t) => e.includes(t)) || Object.keys(i.attributes).some((t) => /^(?:vent violent|pluie.inondation|vagues.submersion|neige.verglas)$/.test(pa(t)));
}
function Jr(i, e, t) {
  const n = ua[i];
  if (!e.entity_id.startsWith(`${n.domain}.`)) return !1;
  const s = z(t?.entities, e.entity_id);
  return s?.hidden ? !1 : i === "rain" ? Object.hasOwn(e.attributes, "forecast_time_ref") || Object.hasOwn(e.attributes, "1_hour_forecast") || e.entity_id.endsWith("_next_rain") || s?.translation_key === "next_rain" : i === "vigilance" ? Zr(e) || s?.translation_key === "weather_alert" : "device_class" in n && n.device_class !== (e.attributes.device_class ?? s?.device_class) || "device_class" in n && (s?.entity_category || !s && !e.attributes.friendly_name) ? !1 : i === "outdoor" ? os(t, e) : i === "temperature" || i === "humidity" ? !os(t, e) : !0;
}
function ma(i, e) {
  return Object.values(i?.states ?? {}).flatMap((t) => t && Jr(e, t, i) ? [t.entity_id] : []);
}
function ni(i) {
  return typeof i == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(i.trim()) ? i.trim() : void 0;
}
function Nn(i, e, t, n) {
  const s = ni(e[t]);
  if (s || e.automatic_sources === !1) return s;
  const a = ma(i, n);
  return a.length === 1 ? a[0] : void 0;
}
function fa(i, e, t, n = ha) {
  const s = t.flatMap(({ field: a, role: r, label: o }) => {
    if (ni(e[a])) return [];
    const c = Nn(i, e, a, r);
    if (!c) return [];
    const l = z(i?.states, c);
    return [{ label: o, name: l?.attributes.friendly_name ?? c, unavailable: n(l) }];
  });
  return s.length ? p`<div class="noctis-source">
    <strong>Détections de la configuration essentielle</strong>
    ${s.map(({ label: a, name: r, unavailable: o }) => p`<small>${a} · ${r}${o ? " · indisponible" : ""}</small>`)}
  </div>` : f;
}
function Qi(i, e, t, n, s, a, r, o = ha) {
  const c = ua[n], l = ni(e[t]), u = ma(i, n), d = l ?? (e.automatic_sources !== !1 && u.length === 1 ? u[0] : void 0), h = [c.domain], m = ["outdoor", "temperature", "humidity", "power"].includes(n) ? [...h, "number", "input_number"] : [...h];
  l && m.push(l.split(".")[0]);
  const b = a ? { filter: [{ domain: [...new Set(m)] }] } : i?.states ? { include_entities: [.../* @__PURE__ */ new Set([...u, ...l ? [l] : []])] } : { filter: [c] }, g = z(i?.states, d), y = d && i?.states && o(g);
  return p`<div class="noctis-source">
    ${zi(i, t, s, { entity: b }, l, (v) => r(ni(v)))}
    ${!l && d ? p`<small data-auto-source=${t}>Détecté automatiquement ·
      ${g?.attributes.friendly_name ?? d}</small>` : f}
    ${y ? p`<small>Source indisponible · ${d}</small>` : f}
    ${!l && e.automatic_sources !== !1 && u.length > 1 ? p`<small>Plusieurs sources possibles. Choisissez une entité.</small>` : f}
  </div>`;
}
function ga(i, e, t, n) {
  return p`<label class="source-option"><input type="checkbox" .checked=${i.automatic_sources !== !1}
      @change=${(s) => t(s.currentTarget.checked)}> Détecter automatiquement les sources</label>
    <label class="source-option"><input type="checkbox" .checked=${e}
      @change=${(s) => n(s.currentTarget.checked)}> Afficher les sources atypiques</label>`;
}
const cs = /* @__PURE__ */ new WeakMap();
function Kr(i) {
  return i !== void 0 && typeof i.subscribeMessage == "function";
}
function Yr(i, e, t, n) {
  let s = cs.get(i);
  s || (s = /* @__PURE__ */ new Map(), cs.set(i, s));
  const a = `${t}:${e}`;
  let r = s.get(a);
  if (!r) {
    let o = function($) {
      u && (y.forecast = $, c.forEach((x) => x($)));
    };
    const c = /* @__PURE__ */ new Set();
    let l, u = !0, d = !1;
    async function h($) {
      try {
        await $?.();
      } catch {
      }
    }
    const m = () => o(void 0), b = () => {
      d && v();
    }, y = { listeners: c, close: () => {
      u = !1, c.clear(), i.removeEventListener?.("ready", b), i.removeEventListener?.("disconnected", m), h(l);
    } };
    async function v() {
      d = !1;
      try {
        const $ = await i.subscribeMessage((x) => {
          O(x) && x.type === t && o(Array.isArray(x.forecast) ? x.forecast : void 0);
        }, { type: "weather/subscribe_forecast", entity_id: e, forecast_type: t });
        u ? l = $ : await h($);
      } catch {
        d = !0, o(void 0);
      }
    }
    i.addEventListener?.("ready", b), i.addEventListener?.("disconnected", m), s.set(a, y), r = y, v();
  }
  return r.listeners.add(n), n(r.forecast), () => {
    r.listeners.delete(n), !r.listeners.size && s.get(a) === r && (s.delete(a), r.close());
  };
}
const Xr = "M6 17a4 4 0 0 1-.7-8A5.2 5.2 0 0 1 15 8a4.5 4.5 0 1 1 2.5 9Z", ls = "M7 17a3 3 0 0 1 0-6 4.5 4.5 0 0 1 8-1 3.6 3.6 0 1 1 1.5 7Z", gt = "M5 14a4 4 0 0 1 .5-8A5 5 0 0 1 15 5a4.5 4.5 0 0 1 3 9", Qr = "M20 15.5A8.6 8.6 0 0 1 8.5 4 8.8 8.8 0 1 0 20 15.5Z", eo = "M12 13l-4 5h4l-1 4 5-6h-4Z", to = "M2 8c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 16c3-4 5 4 8 0s5 4 8 0 4 0 4 0", ds = {
  sunny: "M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5",
  partlycloudy: ls + "M4 10a3.5 3.5 0 0 1 5.5-4M7 1.5v2M2 4l1.5 1.5M1 8h1.5M11 4l1.5-1.5",
  cloudy: Xr,
  rainy: gt + "M7 16l-2 4M12 16l-2 4M17 16l-2 4",
  lightning: gt + eo,
  snowy: gt + "M7 17v4m-2-2h4m8-3v4m-2-2h4m-7 2v3m-1.5-1.5h3",
  fog: gt + "M3 16h18M4 19h16M8 22h8",
  "clear-night": Qr,
  "cloudy-night": ls + "M8 4C8 6 9 7 11 8M8 4C5 4 3 7 4 10",
  wind: "M2 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h18a2 2 0 1 1-2 2M2 16h9a2 2 0 1 1-2 2",
  "rain-wind": gt + "M7 16l-2 3M12 16l-2 3M17 16l-2 3M21 19l-2 2",
  flood: "m5 10 7-6 7 6m-2-1v6m-10 0V9m3 6v-4h4v4M3 17q2-2 4 0t4 0 4 0 4 0 3 0m-19 3q2-2 4 0t4 0 4 0 4 0 3 0",
  cold: "M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3m-6 16 3-3 3 3m-11-8 4-1-1-4m13 5-4 1 1 4m-13-5 4 1-1 4m13-5-4-1 1-4",
  waves: to,
  "vigilance-clear": "M12 2c3 2 6 3 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5c2 0 5-1 8-3Zm-4 10 3 3 5-6",
  vigilance: "M10.7 4.1a1.5 1.5 0 0 1 2.6 0l8 14a1.5 1.5 0 0 1-1.3 2.2H4a1.5 1.5 0 0 1-1.3-2.2ZM12 9v4m0 3h.01"
};
function bt(i, e) {
  const t = i ? ds[i] ?? ds[i.replace(/-night$/, "")] : void 0;
  return t ? e ? nt`<svg viewBox="0 0 24 24" role="img" aria-label=${e}><path d=${t} /></svg>` : nt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${t} /></svg>` : nt`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12h8" /></svg>`;
}
const si = {
  green: "Vigilance verte",
  yellow: "Vigilance jaune",
  orange: "Vigilance orange",
  red: "Vigilance rouge"
}, ai = { green: 1, yellow: 2, orange: 3, red: 4 };
function ri(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();
}
function Et(i) {
  if (typeof i != "string" && typeof i != "number") return;
  switch (ri(String(i)).replace(/^(?:niveau(?: de)? )?(?:vigilance |alerte )?/, "")) {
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
const ba = [
  { icon: "wind", label: "Vent violent", names: ["vent violent", "vent"] },
  { icon: "rain-wind", label: "Pluie-inondation", names: ["pluie inondation", "pluie"] },
  { icon: "lightning", label: "Orages", names: ["orages", "orage"] },
  { icon: "flood", label: "Inondation", names: ["inondation", "inondations", "crues"] },
  { icon: "snowy", label: "Neige-verglas", names: ["neige verglas", "neige"] },
  { icon: "cold", label: "Grand-froid", names: ["grand froid"] },
  { icon: "waves", label: "Vagues-submersion", names: ["vagues submersion", "vague submersion", "vagues-submersion marine"] }
];
function io(i) {
  const e = new Map(Object.entries(i ?? {}).map(([t, n]) => [ri(t), n]));
  return ba.map(({ names: t }) => t.map((n) => Et(e.get(ri(n)))).find((n) => n !== void 0));
}
const Ci = {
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
function va(i) {
  return typeof i == "string" && Object.hasOwn(Ci, i);
}
const no = ["sunny", "partlycloudy", "cloudy", "rainy", "lightning", "snowy", "fog"];
function so(i) {
  return i === "clear-night" ? "sunny" : i.replace(/-night$/, "");
}
function ao(i, e, t) {
  return t !== void 0 && t >= -90 && t <= 90 ? 0.44 + Math.max(0, Math.min(1, (t + 16) / 30)) * 0.56 : e === "below_horizon" || i?.endsWith("-night") ? 0.48 : e === "above_horizon" ? 1 : 0.88;
}
const us = {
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
}, ro = {
  sunny: "clear-night",
  partlycloudy: "cloudy-night",
  cloudy: "cloudy-night",
  rainy: "rainy-night",
  lightning: "lightning-night",
  snowy: "snowy-night",
  fog: "fog-night"
};
function hs(i, e = !1) {
  if (typeof i != "string" || !Object.hasOwn(us, i)) return;
  const { scene: t, name: n } = us[i];
  return {
    scene: e && ro[t] || t,
    family: so(t),
    name: e && i === "sunny" ? Ci["clear-night"] : n
  };
}
function en(i) {
  if (typeof i != "string") return;
  const e = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.exec(i);
  if (!e) return;
  const t = Date.parse(i), [, n, s, a] = e, r = Date.parse(`${n}-${s}-${a}T00:00:00Z`);
  if (!(!Number.isFinite(t) || !Number.isFinite(r) || new Date(r).getUTCDate() !== Number(a)))
    return t;
}
function Ce(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
const ps = {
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
function oo(i, e) {
  const t = Ce(i);
  if (t === void 0 || typeof e != "string") return;
  const n = e.trim(), s = Object.hasOwn(ps, n) ? t * ps[n] : void 0;
  return Number.isFinite(s) ? s : void 0;
}
function ms(i) {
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
function co(i, e, t, n) {
  const s = n.format(t), a = /* @__PURE__ */ new Set();
  return (i ?? []).flatMap((o) => {
    if (!O(o)) return [];
    const c = en(o.datetime);
    return c === void 0 ? [] : [{ timestamp: c, item: o }];
  }).sort((o, c) => o.timestamp - c.timestamp).filter(({ timestamp: o }) => {
    const c = e === "daily" ? n.format(o) : o;
    return (e === "daily" ? String(c) < s : o < t) || a.has(c) ? !1 : (a.add(c), !0);
  }).slice(0, e === "daily" ? 7 : 5);
}
const fs = 6e4, vt = 60, gs = [0, 5, 10, 15, 20, 25, 35, 45, 55], Di = { 0: "Temps sec", 1: "Pluie faible", 2: "Pluie modérée", 3: "Pluie forte" };
function lo(i) {
  if (typeof i == "string")
    switch (ri(i)) {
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
function ya(i, e, t) {
  const n = (k) => ({ status: k, intervals: [{ start: 0, end: vt }] });
  if (i === void 0 || i === "unavailable") return n("unavailable");
  const s = en(i), a = s === void 0 ? -1 : (s - t) / fs, r = a >= 0 && a < vt ? { minutes: Math.ceil(a) } : void 0, o = () => r ? { ...n("partial"), next: r } : n("unavailable");
  if (!O(e)) return o();
  const c = en(e.forecast_time_ref);
  if (c === void 0) return o();
  const l = (t - c) / fs;
  if (l < -10) return o();
  if (l >= vt) return n("expired");
  const u = e["1_hour_forecast"];
  if (!O(u)) return o();
  const d = /* @__PURE__ */ new Map();
  for (const [k, w] of Object.entries(u)) {
    const M = /^(\d{1,2})\s+min$/.exec(k.trim());
    M && Number(M[1]) < vt && d.set(Number(M[1]), lo(w));
  }
  const h = [...d.keys()].sort((k, w) => k - w), m = h.every((k) => gs.includes(k)) ? gs : [.../* @__PURE__ */ new Set([0, ...h])], b = m.flatMap((k, w) => {
    const M = m[w + 1] ?? vt, _ = d.get(k);
    return _ === void 0 || M - k <= 10 ? [{ start: k, end: M, level: _ }] : [{ start: k, end: k + 10, level: _ }, { start: k + 10, end: M }];
  }), g = b.filter((k) => k.end > l), y = g.some((k) => k.level !== void 0), v = g.some((k) => k.level === void 0), $ = g.find((k) => k.level !== void 0 && k.level > 0), x = $?.level ? { level: $.level, minutes: Math.max(0, Math.ceil($.start - l)) } : v ? r : void 0;
  return {
    status: v ? y || x ? "partial" : "unavailable" : x ? "rain" : "dry",
    intervals: b,
    reference: c,
    elapsed: l,
    next: x
  };
}
const uo = ee`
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
    background: color-mix(in srgb, currentColor 10%, #242629);
    border: 1px solid color-mix(in srgb, currentColor 32%, #393b3d);
    border-radius: 6px;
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
    background: color-mix(in srgb, var(--ink) 17%, transparent);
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
`, Ge = 6e4, ho = [10, 20, 30, 40, 50], po = { daily: 1, hourly: 2 }, Ht = (i) => `${100 * i / 60}%`, mo = [...wt.today, ...wt.rain];
function bs(i) {
  const e = `noctis-weather-${i}.webp`;
  return new URL(e, import.meta.url).href;
}
function vs(i, e) {
  const t = i?.attributes[e];
  return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
class qn extends pe {
  static styles = uo;
  static getConfigElement() {
    return document.createElement(Ki);
  }
  config = {};
  homeAssistant;
  formats = ms();
  localeKey = "";
  forecast;
  subscription;
  timer;
  setConfig(e) {
    this.config = O(e) ? e : {}, this.syncForecast(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e;
    const t = [e?.locale?.language, e?.locale?.time_format, e?.locale?.time_zone, e?.config?.time_zone].join("|");
    t !== this.localeKey && (this.formats = ms(e), this.localeKey = t), this.syncForecast(), this.requestUpdate();
  }
  getGridOptions() {
    const { rows: e, columns: t } = _e[this.kind];
    return { columns: t, rows: e, min_columns: 6, min_rows: e };
  }
  getCardSize() {
    return _e[this.kind].rows;
  }
  connectedCallback() {
    super.connectedCallback(), this.syncForecast(), this.refresh(), this.ownerDocument.addEventListener("visibilitychange", this.refresh);
  }
  disconnectedCallback() {
    this.clearForecast(), this.ownerDocument.removeEventListener("visibilitychange", this.refresh), window.clearTimeout(this.timer), super.disconnectedCallback();
  }
  refresh = () => {
    window.clearTimeout(this.timer), this.requestUpdate();
    const e = this.kind === "rain" ? this.source("rain_entity")?.attributes.forecast_time_ref : void 0, t = typeof e == "string" ? Date.parse(e) : 0, n = Number.isFinite(t) ? t % Ge : 0;
    this.timer = window.setTimeout(this.refresh, Ge - (Date.now() - n) % Ge);
  };
  get testMode() {
    return this.kind === "today" && this.config.weather_test === !0;
  }
  source(e) {
    const t = mo.find((n) => n.field === e)?.role;
    return t ? z(this.homeAssistant?.states, Nn(this.homeAssistant, this.config, e, t)) : void 0;
  }
  clearForecast() {
    this.subscription?.release(), this.subscription = void 0, this.forecast = void 0;
  }
  syncForecast() {
    if (!this.isConnected || this.kind === "rain") return;
    const e = this.kind === "today" ? "hourly" : "daily", t = this.source("weather_entity"), n = this.homeAssistant?.connection, s = Ce(t?.attributes.supported_features) ?? 0;
    if (this.testMode || !t || !(s & po[e]) || !Kr(n)) {
      this.clearForecast();
      return;
    }
    if (this.subscription?.connection === n && this.subscription.entity === t.entity_id || (this.clearForecast(), this.homeAssistant?.connected === !1)) return;
    const a = Yr(n, t.entity_id, e, (r) => {
      this.forecast = r, this.requestUpdate();
    });
    this.subscription = { entity: t.entity_id, connection: n, release: a };
  }
  action(e, t, n, s, a) {
    return n ? p`<button type="button" class=${t} aria-label=${Ie(s)}
      title=${Ie(s)} data-level=${Ie(a)} @click=${() => Le(this, n.entity_id)}>${e}</button>` : p`<span class=${t} title=${Ie(s)} data-level=${Ie(a)}>${e}</span>`;
  }
  heading(e, t, n) {
    return p`<h2>${this.action(
      p`${t ? bt(t) : f}
      <span>${e}</span>`,
      "heading",
      n
    )}</h2>`;
  }
  reading(e, t, n, s, a) {
    const r = t === void 0 ? "—" : this.formats.number.format(t), o = t === void 0 ? "Indisponible" : `${r} ${n ?? ""}`.trim(), c = p`<strong class="reading-value"><span>${r}</span>
      ${t !== void 0 && n ? p`<span class="reading-unit">${n}</span>` : f}</strong>`, l = p`<small>${e}</small>`;
    return this.action(
      s === "provider-reading" ? p`${l}${c}` : p`${c}${l}`,
      s,
      a,
      `${e} · ${o}`
    );
  }
  compactTemperature(e, t) {
    const n = Ce(e);
    if (n === void 0) return "—";
    const s = !t || t.startsWith("°") ? "°" : t;
    return `${this.formats.number.format(n)}${s}`;
  }
  forecastStrip(e, t, n, s) {
    const a = e === "daily", r = a ? this.formats.weekday : this.formats.hour, o = a ? "Prévisions journalières" : "Prévisions horaires", c = !a || this.config.show_condition !== !1, l = !a || this.config.show_high !== !1, u = a && this.config.show_low !== !1, d = G(t) && this.homeAssistant?.connected !== !1 ? this.forecast : void 0, h = [
      { condition: "rainy", temperature: 12.7 },
      { condition: "rainy", temperature: 12.8 },
      { condition: "cloudy", temperature: 12.5 },
      { condition: "rainy", temperature: 12.1 },
      { condition: "partlycloudy", temperature: 11.6 }
    ].map((b, g) => ({ ...b, datetime: new Date((Math.floor(s / (60 * Ge)) + g + 1) * 60 * Ge).toISOString() })), m = co(this.testMode ? h : d, e, s, this.formats.dateKey).slice(0, a ? ta(this.config.forecast_days) : 5);
    return m.length ? p`<ol class=${a ? "days" : "hours"} aria-label=${o} style=${B({
      "--forecast-count": String(a ? m.length : 5)
    })}>
      ${m.map(({ timestamp: b, item: g }) => {
      const y = hs(g.condition, g.is_daytime === !1), v = r.format(b), $ = this.compactTemperature(g.temperature, n), x = this.compactTemperature(g.templow, n), k = a ? this.formats.date.format(b) : v, w = Ce(g.temperature), M = Ce(g.templow), _ = [
        k,
        c ? y?.name : void 0,
        l && w !== void 0 ? `${a ? "Maximum " : ""}${this.formats.number.format(w)} ${n ?? ""}`.trim() : void 0,
        u && M !== void 0 ? `Minimum ${this.formats.number.format(M)} ${n ?? ""}`.trim() : void 0
      ].filter(Boolean).join(" · ");
      return p`<li>${this.action(
        p`<time datetime=${String(g.datetime)}>${v}</time>
          ${c ? bt(y?.scene, y?.name) : f}
          ${l ? p`<strong class="forecast-high">${$}</strong>` : f}
          ${u ? p`<small class="forecast-low">${x}</small>` : f}`,
        "forecast-cell",
        this.testMode ? void 0 : t,
        _
      )}</li>`;
    })}
    </ol>` : p`<p class="status">${o} indisponibles</p>`;
  }
  vigilance(e) {
    const t = this.config.test_vigilance, n = this.testMode ? t === "missing" ? void 0 : Et(t) ?? "orange" : Et(e?.state), s = ["green", "yellow", n, "green", "yellow", void 0, "green"], a = this.testMode ? s.map((c) => c && n && ai[c] <= ai[n] ? c : n && c ? n : void 0) : io(e?.state === "unavailable" ? void 0 : e?.attributes), r = n ? si[n] : "Vigilance indisponible", o = (c) => c ? si[c].split(" ")[1] : "niveau indisponible";
    return p`<div class="vigilance">
      ${this.action(
      p`${bt(n === "green" ? "vigilance-clear" : "vigilance")}<span>${r}</span>`,
      "vigilance-status",
      e,
      void 0,
      n
    )}
      <ul class="phenomena" aria-label="Phénomènes de vigilance">
        ${ba.map(({ icon: c, label: l }, u) => {
      const d = a[u];
      return p`<li>${this.action(
        p`${bt(c, e ? void 0 : l)}`,
        "phenomenon",
        e,
        `${l} · ${o(d)}`,
        d ?? "missing"
      )}</li>`;
    })}
      </ul>
    </div>`;
  }
  renderToday(e, t, n, s, a) {
    const r = this.testMode ? void 0 : this.source("outdoor_temperature_entity"), o = G(e) ? e?.attributes : void 0, c = this.testMode ? 1027.4 : oo(o?.pressure, o?.pressure_unit), l = this.testMode && t ? Ci[t] : n ?? "Conditions indisponibles";
    return p`
      <header class="today-current">
        <div class="today-group" ?data-missing-condition=${t === void 0}>
          ${this.action(p`${bt(t)}<strong>${l}</strong>`, "condition", e)}
        </div>
        <div class="today-group today-temperatures">
          ${this.reading(
      "Capteur extérieur",
      this.testMode ? 12.4 : Ce(G(r)),
      this.testMode ? "°C" : vs(r, "unit_of_measurement"),
      "outdoor-reading",
      r
    )}
          ${this.reading(
      "Météo-France",
      this.testMode ? 12.2 : Ce(o?.temperature),
      this.testMode || s === "°C" ? "°" : s,
      "provider-reading",
      e
    )}
        </div>
        <div class="today-group">
          ${this.reading("Pression", c, "hPa", "pressure", e)}
        </div>
      </header>
      ${this.testMode ? p`<span class="test">Mode test</span>` : f}
      ${this.forecastStrip("hourly", e, s ?? (this.testMode ? "°C" : void 0), a)}
      ${this.vigilance(this.testMode ? void 0 : this.source("vigilance_entity"))}
    `;
  }
  renderRain(e, t) {
    const n = this.source("rain_entity"), s = ya(n?.state, n?.attributes, t), a = s.next, r = {
      dry: "Temps sec",
      rain: "",
      expired: "Prévision périmée",
      partial: "Prévision incomplète",
      unavailable: "Prévision indisponible"
    }[s.status], o = a && `${a.level ? Di[a.level] : "Pluie prévue"}${a.minutes ? ` dans ${a.minutes} min` : " maintenant"}`, c = s.intervals.map(({ start: h, end: m, level: b }) => `${h}–${m} min : ${b === void 0 ? "données manquantes" : Di[b]}`).join(", "), l = s.elapsed !== void 0 && s.elapsed >= 0 ? Ht(s.elapsed) : void 0, u = s.reference, d = (h, m, b) => {
      if (b === void 0) return p`<span class=${m} aria-label=${`${h} indisponible`}>—</span>`;
      const g = this.formats.hour.format(b);
      return p`<time class=${m} datetime=${new Date(b).toISOString()} aria-label=${`${h} ${g}`}>${g}</time>`;
    };
    return p`
      <header>${this.heading(e, "rainy", n)}</header>
      <div class="rain-window">
        ${d("Début de la prévision", "rain-start", u)}
        <p class="rain-note" aria-live="polite">${o || r}
          ${o && r ? p`<small> · ${r}</small>` : f}
        </p>
        ${d("Fin de la prévision", "rain-end", u === void 0 ? void 0 : u + 60 * Ge)}
      </div>
      <div class="rain-track" role="img" aria-label=${c}>
        ${s.intervals.map(({ start: h, end: m, level: b }) => p`<span class="rain-segment"
          data-start=${h} data-end=${m} data-level=${b ?? "missing"}
          title=${`${h}–${m} min · ${b === void 0 ? "Données manquantes" : Di[b]}`}
          style=${B({ "--start": Ht(h), "--end": Ht(m) })}></span>`)}
        ${l ? p`<span class="rain-now" title="Maintenant" style=${B({ "--now": l })}></span>` : f}
      </div>
      ${this.config.show_rain_ticks === !1 ? f : p`
        <div class="rain-ticks" aria-hidden="true">${ho.map((h) => p`<time datetime=${`PT${h}M`}
          style=${B({ "--start": Ht(h) })}>${h}</time>`)}</div>`}
    `;
  }
  render() {
    const { title: e } = _e[this.kind], t = Date.now(), n = this.testMode || this.kind === "rain" ? void 0 : this.source("weather_entity"), s = this.testMode || this.kind === "rain" ? void 0 : this.source("sun_entity"), a = G(s), r = a ? Ce(s?.attributes.elevation) : void 0, o = hs(G(n), a === "below_horizon"), c = this.testMode ? va(this.config.test_scene) ? this.config.test_scene : "rainy" : o?.scene, l = vs(n, "temperature_unit") ?? this.homeAssistant?.config?.unit_system?.temperature;
    if (this.kind === "today") return p`
      <ha-card class="today" data-scene=${Ie(c)} data-background="none"
        data-light-text=${this.homeAssistant?.themes?.darkMode !== !1}>
        <div class="content" role="group" aria-label=${e}>${this.renderToday(n, c, o?.name, l, t)}</div>
      </ha-card>`;
    const u = this.kind === "rain" ? this.renderRain(e, t) : p`
      ${this.heading(e, void 0, n)}
      ${this.forecastStrip("daily", n, l, t)}
    `, d = Ue(this.config.background_opacity) ?? 100, h = Ai(this.config.background_blur), m = Yi(this.config.weather_background), b = m === "illustrated";
    return p`<ha-card class=${this.kind} data-scene=${Ie(c)} data-background=${m}
      data-light-text=${b && d >= 64 || this.homeAssistant?.themes?.darkMode !== !1}
      style=${B({
      "--weather-opacity": String(d / 100),
      "--weather-blur": h ? `${h}px` : void 0,
      "--weather-light": String(this.kind === "rain" ? 1 : ao(c, a, r))
    })}>
      ${h ? p`<div class="weather-filter" aria-hidden="true"></div>` : f}
      ${m === "none" ? f : p`<div class="weather-backdrop" aria-hidden="true">
        ${b ? p`<div class="weather-art">${this.kind === "rain" ? p`<img alt="" src=${bs("rain-leaves")} data-active>` : no.map((g) => p`<img alt="" decoding="async" src=${bs(g)} ?data-active=${g === o?.family}>`)}</div>
          <div class="weather-veil"></div>` : f}
      </div>`}
      <div class="content" role="group" aria-label=${e}>${u}</div>
    </ha-card>`;
  }
}
class fo extends qn {
  kind = "today";
  static getStubConfig() {
    return { type: `custom:${_e.today.tag}` };
  }
}
class go extends qn {
  kind = "rain";
  static getStubConfig() {
    return { type: `custom:${_e.rain.tag}` };
  }
}
class bo extends qn {
  kind = "week";
  static getStubConfig() {
    return { type: `custom:${_e.week.tag}` };
  }
}
const Tt = _i(class extends ki {
  constructor() {
    super(...arguments), this.key = f;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (On(i), this.key = e), t;
  }
}), Pi = {
  sources: ["Appareils et capteurs", "Détection, choix manuels et sources alternatives"],
  display: ["À afficher", "Informations, libellés et ordre d’affichage"],
  appearance: ["Apparence", "Fond, décor et couleurs"],
  actions: ["Actions", "Commandes et gestes"],
  advanced: ["Avancé", "Réglages fins et options de test"]
};
class Ei {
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
  render({ essentials: e, ...t }) {
    const n = this.page, s = n === "home" ? void 0 : t[n];
    return p`<div class="noctis-editor">
      ${n !== "home" && s ? Tt(n, p`
        <section class="noctis-editor-page" data-editor-page=${n} aria-labelledby="noctis-page-title">
          <button type="button" class="noctis-editor-back" @click=${() => this.go("home")}>← Accueil</button>
          <h3 id="noctis-page-title">${Pi[n][0]}</h3>
          <div class="noctis-editor-fields">${"fields" in s ? s.fields : s}</div>
        </section>`) : p`
        <section class="noctis-editor-page" data-editor-page="home" aria-labelledby="noctis-page-title">
          <h3 id="noctis-page-title">Configuration essentielle</h3>
          <div class="noctis-editor-fields">${e}</div>
          <h3 id="noctis-editor-detail-title">Réglages détaillés</h3>
          <nav aria-labelledby="noctis-editor-detail-title">
            ${Object.keys(Pi).map((a) => {
      const r = t[a];
      if (!r) return f;
      const [o, c] = Pi[a];
      return p`<button type="button" data-editor-target=${a} aria-labelledby=${`noctis-link-${a}`}
                aria-describedby=${`noctis-summary-${a}`} @click=${() => this.go(a)}>
                <span><strong id=${`noctis-link-${a}`}>${o}</strong>
                  <small id=${`noctis-summary-${a}`}>${"summary" in r ? r.summary : c}</small></span>
                <span aria-hidden="true">›</span>
              </button>`;
    })}
          </nav>
        </section>`}
    </div>`;
  }
}
const Ti = ee`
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
  .noctis-appearance output { grid-column: 2; grid-row: 2; align-self: center; font-variant-numeric: tabular-nums; }
  .noctis-appearance button { justify-self: start; }
`, vo = { illustrated: "Illustré", solid: "Uni", none: "Sans fond" }, yo = { show_condition: "Pictogrammes", show_high: "Températures maximales", show_low: "Températures minimales" };
function $o(i) {
  return ya(i?.state, i?.attributes, Date.now()).status === "unavailable";
}
class wo extends pe {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [Ti, ee`
    label { display: grid; gap: 4px; }
    label.check, label.source-option { display: flex; align-items: baseline; gap: 8px; }
    select { font: inherit; color: var(--primary-text-color); background: var(--card-background-color); padding: 6px; }
  `];
  navigation = new Ei(this);
  atypical = !1;
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Si(this, n);
  }
  checkbox(e, t, n) {
    return p`<label class="check"><input type="checkbox" data-field=${e} .checked=${n}
      @change=${(s) => this.updateConfig(e, s.currentTarget.checked)}>${t}</label>`;
  }
  render() {
    const e = this.config, t = e && Object.keys(_e).find((u) => e.type === `custom:${_e[u].tag}`);
    if (!e || !t) return f;
    const n = ta(e.forecast_days), s = va(e.test_scene) ? e.test_scene : "rainy", a = Et(e.test_vigilance) ?? (e.test_vigilance === "missing" ? "missing" : "orange"), [r, o] = t === "today" ? [wt.today.slice(0, 2), wt.today.slice(2)] : [wt[t], []], c = t === "rain" ? $o : void 0, l = ({ field: u, label: d, role: h }) => Qi(this.hass, e, u, h, d, this.atypical, (m) => this.updateConfig(u, m), c);
    return this.navigation.render({
      essentials: p`${r.map(l)}
        ${t === "week" ? p`
        <label>Nombre de jours <select data-field="forecast_days" @change=${(u) => this.updateConfig("forecast_days", Number(u.currentTarget.value))}>
          ${[1, 2, 3, 4, 5, 6, 7].map((u) => p`<option value=${u} ?selected=${u === n}>${u}</option>`)}
        </select></label>` : f}`,
      sources: { summary: t === "today" ? "Vigilance, soleil et détection" : "Détection et choix atypiques", fields: p`
        ${o.map(l)}
        ${ga(
        e,
        this.atypical,
        (u) => this.updateConfig("automatic_sources", u),
        (u) => {
          this.atypical = u, this.requestUpdate();
        }
      )}
        ${fa(this.hass, e, r, c)}
      ` },
      display: t === "week" ? { summary: "Pictogrammes et températures min./max.", fields: p`
        ${Object.entries(yo).map(([u, d]) => this.checkbox(u, d, e[u] !== !1))}
      ` } : t === "rain" ? {
        summary: "Repères de la frise",
        fields: this.checkbox("show_rain_ticks", "Afficher les repères en minutes", e.show_rain_ticks !== !1)
      } : void 0,
      appearance: t === "today" ? void 0 : { summary: "Fond, opacité et flou", fields: p`
        <label>Fond <select data-field="weather_background" @change=${(u) => this.updateConfig("weather_background", u.currentTarget.value)}>
          ${Object.entries(vo).map(([u, d]) => p`<option value=${u}
            ?selected=${u === Yi(e.weather_background)}>${d}</option>`)}
        </select></label>
        ${Mi(e, (u, d) => this.updateConfig(u, d), Yi(e.weather_background) === "none" ? null : 100)}
      ` },
      advanced: t === "today" ? { summary: "Simulation des conditions et de la vigilance", fields: p`
        ${this.checkbox("weather_test", "Mode de test temporaire (données fictives)", e.weather_test === !0)}
        ${e.weather_test === !0 ? p`
          <label>Condition météo de test <select data-field="test_scene" @change=${(u) => this.updateConfig("test_scene", u.currentTarget.value)}>
            ${Object.entries(Ci).map(([u, d]) => p`<option value=${u} ?selected=${u === s}>${d}</option>`)}
          </select></label>
          <label>Vigilance de test <select data-field="test_vigilance" @change=${(u) => this.updateConfig("test_vigilance", u.currentTarget.value)}>
            ${Object.entries({ ...si, missing: "Indisponible" }).map(([u, d]) => p`<option value=${u}
              ?selected=${u === a}>${d}</option>`)}
          </select></label>
        ` : f}
      ` } : void 0
    });
  }
}
const lt = "noctis-header-card", tn = "noctis-header-card-editor";
function nn(i) {
  return i === "yellow" ? "yellow" : "orange";
}
function xo(i, e) {
  const t = oi(e, i, "weather_alert_entity", "vigilance"), n = G(z(e?.states, t)), s = Et(n), a = nn(i.weather_alert_threshold);
  if (!(!t || !s || ai[s] < ai[a]))
    return { entity: t, level: s, message: si[s], icon: "mdi:alert-outline" };
}
const ys = [
  { key: "temperature_entity", label: "Température intérieure", role: "temperature" },
  { key: "humidity_entity", label: "Humidité intérieure", role: "humidity" },
  { key: "power_entity", label: "Puissance électrique", role: "power" },
  { key: "alarm_entity", label: "Alarme Somfy", role: "alarm" }
];
function oi(i, e, t, n) {
  return Nn(i, { ...e, automatic_sources: e.automatic_sources === !0 }, t, n);
}
const _o = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function ci(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function sn(i) {
  return typeof i == "string" && /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(i) ? i : void 0;
}
function ko(i, e) {
  const t = `${e ?? ""} ${i}`;
  return /courrier|mailbox|(?:^|_)mail(?:_|\s)|lettre/i.test(t) ? "mdi:mailbox-outline" : /lave.linge|s.che.linge|buanderie|washer|dryer|lessive/i.test(t) ? "mdi:washing-machine" : /portail|gate/i.test(t) ? "mdi:gate" : /imprimante|printer/i.test(t) ? "mdi:printer-outline" : "mdi:bell-outline";
}
function In(i) {
  const e = O(i) ? i : {}, t = e.entity_id ?? e.entity, n = Array.isArray(t) && t.length === 1 ? t[0] : t, s = typeof n == "string" && n.trim() || void 0;
  if (e.condition === "numeric_state") {
    const o = Object.hasOwn(e, "above") ? "above" : "below", c = e[o];
    return { entity: s, operator: o, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const a = Object.hasOwn(e, "state_not") ? "state_not" : "state", r = e[a];
  return { entity: s, operator: a, value: typeof r == "string" ? r : "" };
}
function Ao(i, e) {
  const t = i.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(i, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((d) => Object.hasOwn(i, d)).length !== 1) return !1;
  const { entity: s, operator: a, value: r } = In(i);
  if (!r.trim()) return !1;
  const o = z(e?.states, s);
  if (a === "state") return o?.state === r;
  const c = G(o);
  if (c === void 0) return !1;
  if (a === "state_not") return c !== r;
  const l = ci(c), u = ci(r);
  return l === void 0 || u === void 0 ? !1 : a === "above" ? l > u : l < u;
}
function Mo(i, e) {
  return Array.isArray(i) ? i.flatMap((t) => {
    if (!O(t) || typeof t.message != "string" || !O(t.condition)) return [];
    const n = t.message.trim();
    return n && Ao(t.condition, e) ? [{
      message: n,
      icon: sn(t.icon) ?? ko(n, In(t.condition).entity)
    }] : [];
  }) : [];
}
function Dn(i, e, t, n) {
  const s = Ue(t), a = Ai(n);
  return p`
    <ha-card ?data-background-opacity=${s !== void 0} ?data-background-blur=${a > 0} style=${B({
    "--noctis-background-opacity": s === void 0 ? void 0 : `${s}%`,
    "--noctis-background-blur": a > 0 ? `${a}px` : void 0
  })}>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Pn = ee`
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
`, So = {
  temperature: ["#365a70", "#40624c", "#8b493b"],
  humidity: ["#79552f", "#39695f", "#704986"],
  humidityAccent: "#684977"
}, zo = {
  temperature: ["#a6c1d5", "#a9c5a7", "#e2a594"],
  humidity: ["#d4b68a", "#91c7bc", "#c5a5db"],
  humidityAccent: "#c9acd7"
};
function jn(i) {
  return i ? So : zo;
}
const li = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function Xt(i, e) {
  const t = i.profile ?? "custom", [, n, s] = li[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? s] : [n, s];
}
function $a(i, e) {
  return jn(e)[i];
}
function wa(i, e, t) {
  const n = Xt(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function Co(i, e, t, n, s) {
  const a = Number(t), r = wa(i, e, n);
  if (!(!t.trim() || !Number.isFinite(a) || !r))
    return $a(e, s)[a < r[0] - 1e-9 ? 0 : a > r[1] + 1e-9 ? 2 : 1];
}
function Eo(i, e, t, n) {
  const s = wa(i, e, t.unit);
  if (!s) return;
  const [a, r] = s.map((u, d) => u < t.lo - 1e-9 || !d && u <= t.lo + 1e-9 ? 1 : u > t.hi + 1e-9 || d && u >= t.hi - 1e-9 ? 0 : 0.5 - (u - t.middle) / t.range * 0.68), [o, c, l] = $a(e, n);
  return [{ offset: r, color: l }, { offset: r, color: c }, { offset: a, color: c }, { offset: a, color: o }];
}
const xa = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, _a = { card: "Toute la carte", indicators: "Derrière les informations" }, ka = { overlay: "Superposées", split: "Haut et bas" }, Aa = 40;
function Ma(i, e, t) {
  return i === !1 && (!e || (Ue(t) ?? 100) <= Aa);
}
function To(i) {
  const { temperature: e, humidityAccent: t } = jn(i);
  return { temperature: e[1], humidity: t };
}
function Oo(i) {
  if (i !== void 0) {
    if (!O(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(xa, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(li, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(_a, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(ka, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function Sa(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function za(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function No(i, e, t, n, s) {
  const a = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (u, d, h) => `${(Number(d) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [r, o] = a.slice(a.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: a, x: r, y: o };
  const c = s.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const u of a.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", u);
    const d = c.getTotalLength(), h = Math.min(120, Math.floor(d / 8));
    if (!h) {
      l.push(u);
      continue;
    }
    for (let m = 0; m < h; m++) {
      const b = c.getPointAtLength((m + 0.5) * d / h);
      l.push(za(b.x, b.y, 1.35));
    }
  }
  return { trace: l.join(""), x: r, y: o };
}
function qo(i, e, t, n, s, a) {
  const r = n * 36e5, o = t - r, c = [];
  let l = [], u = -1 / 0;
  for (const y of i) {
    if (!O(y) || typeof y.lu != "number" || !Number.isFinite(y.lu)) return "";
    const v = y.lu * 1e3;
    if (v <= u || v > t + 1) return "";
    u = v;
    const $ = typeof y.s == "string" && y.s.trim() ? Number(y.s) : NaN;
    if (!Number.isFinite($) || !O(y.a) || y.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || c.push(l), v <= o && (l.length = 0), l.push([Math.max(o, v), $]);
  }
  l.length && l.at(-1)[1] === s && u < t && l.push([t, s]);
  const d = c.filter((y) => y.length > 1).slice(-48);
  if (!d.length) return "";
  let h = 1 / 0, m = -1 / 0;
  for (const y of d) for (const [, v] of y)
    h = Math.min(h, v), m = Math.max(m, v);
  const b = Math.max(m - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  a?.({ middle: (h + m) / 2, range: b, unit: e, lo: h, hi: m });
  const g = Math.floor(144 / d.length);
  return d.map((y) => {
    const v = Math.min(y.length, g), $ = Array.from({ length: v }, (w, M) => {
      const [_, S] = y[Math.round(M * (y.length - 1) / (v - 1))], A = Math.round((_ - o) / r * 1e4) / 10, C = Math.round(500 - (S - (h + m) / 2) / b * 680) / 10;
      return { x: A, y: C };
    }), x = (w) => {
      const M = $[w], _ = $[w + 1];
      return M && _ && M.x < _.x ? (_.y - M.y) / (_.x - M.x) : 0;
    }, k = (w) => {
      const M = x(w - 1), _ = x(w);
      return M * _ > 0 ? Math.sign(M) * Math.min(Math.abs(M), Math.abs(_)) : 0;
    };
    return $.map(({ x: w, y: M }, _) => {
      if (!_) return `M${w} ${M}`;
      const S = $[_ - 1], A = (w - S.x) / 3;
      return `C${(S.x + A).toFixed(2)} ${(S.y + A * k(_ - 1)).toFixed(2)} ${(w - A).toFixed(2)} ${(M - A * k(_)).toFixed(2)} ${w} ${M}`;
    }).join("");
  }).join("");
}
const Oi = 6e4, Io = 120 * Oi, di = 5 * Oi, Ca = 5 * Oi, an = 1440 * Oi, $s = /* @__PURE__ */ new WeakMap();
function ws(i, e) {
  let t = $s.get(i);
  t || $s.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function Qt(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return O(e) && e.readyState === 1 ? e : void 0;
}
function xs(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), s = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(s <= i.gap)) {
    i.gap = s, i.reads.clear();
    for (const a of i.listeners) a();
  }
}
function Do(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let a = [];
  const r = Math.ceil(i.length / 2048);
  let o = !1, c = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const u = i[l];
    if (!O(u) || typeof u.lu != "number" || !Number.isFinite(u.lu)) return { points: [], baseline: [] };
    const d = u.lu * 1e3;
    if (d <= c || d > t + 1) return { points: [], baseline: [] };
    if (c = d, d <= n) continue;
    O(u.a) && u.a.unit_of_measurement === e && ve(u.s) !== void 0 ? d <= t - di ? a[0] = u : a.push(u) : (a = [], o = !0), (!l || l % r === 0 || l === i.length - 1) && (s.push(o ? { lu: u.lu } : u), o = !1);
  }
  return { points: s, baseline: a };
}
function Po(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: a } } = i, r = s.get(n), o = r && r.transport === e && r.gap === a && r.expires > Date.now() ? r : void 0, c = o?.end ?? Date.now(), l = i.hours || 2;
  if (o && (!o.started || o.hours >= l))
    return o.hours = Math.max(l, o.hours), o;
  let u = 1 / 0;
  const d = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!h.readers || i.sensor.gap !== a || Qt(i.session) !== e)
      return s.get(n) === h && (o && o.expires > Date.now() ? s.set(n, o) : s.delete(n)), { points: [], baseline: [] };
    h.started = !0;
    const m = h.hours * 36e5, b = c - (o?.hours ?? 0) * 36e5, g = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(c - m).toISOString(),
      end_time: new Date(b).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), y = O(g) ? z(g, t) : void 0, v = Do(Array.isArray(y) ? y : [], n, b, a);
    if (!o) return v;
    const $ = await o.entries;
    if (!$.points.length) {
      const M = v.points.filter((_) => O(_) && typeof _.lu == "number" && _.lu < b / 1e3);
      return M.length && M.push({ lu: b / 1e3 }), { points: M, baseline: [] };
    }
    const x = $.points[0], k = O(x) && typeof x.lu == "number" ? x.lu : b / 1e3, w = v.points.filter((M) => O(M) && typeof M.lu == "number" && M.lu < Math.min(k, b / 1e3));
    return k * 1e3 > b + 1 && w.push({ lu: b / 1e3 }), { points: w.concat($.points), baseline: $.baseline };
  }).catch(async () => o ? o.entries : { points: [], baseline: [], failed: !0 }).then((m) => (u = Date.now() + Ca, h.started && setTimeout(() => {
    s.get(n) === h && s.delete(n);
  }, Math.max(0, h.expires - Date.now())), m)), h = {
    transport: e,
    gap: a,
    end: c,
    hours: l,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return o?.expires ?? u;
    },
    entries: d,
    deadline: o?.deadline ?? d.then(() => u),
    paths: /* @__PURE__ */ new Map()
  };
  return s.set(n, h), h;
}
function ve(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function jo(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function Ea(i, e, t, n = NaN) {
  const s = Number.isFinite(n) && n <= i && e === t;
  return i + (s ? an : Io);
}
function Ro(i, e, t, n, s) {
  let a, r = -1 / 0;
  for (const l of i) {
    if (!O(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const u = l.lu * 1e3;
    if (u > n || u <= r) return;
    r = u;
    const d = O(l.a) && l.a.unit_of_measurement === e ? ve(l.s) : void 0;
    (d === void 0 || u <= n - di) && (a = n <= Ea(u, d, t, s) ? d : void 0);
  }
  if (a === void 0) return;
  const o = t - a, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(o) + 1e-8 < c ? "steady" : o > 0 ? "up" : "down";
}
class ui {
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
    const a = z(e?.states, t), r = a?.attributes.unit_of_measurement, o = this.source, c = e?.callWS, l = e?.connection ?? c, u = l && Qt(l), d = !!c && e?.connected !== !1 && !!u;
    if (o) {
      const h = z(e?.states, o.id), m = h?.attributes.unit_of_measurement, b = (d || h) && ve(G(h)) === void 0, g = (d || typeof m == "string") && m !== o.unit;
      (b || g) && xs(o.sensor, b ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else l && t && a && ve(G(a)) === void 0 && xs(ws(l, t), a.last_changed ?? a.last_updated);
    if (!t || !e || !l || !u || !d || typeof r != "string" || !r || ve(G(a)) === void 0) {
      this.reset(), this.publish(void 0, t ? d ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (o?.id !== t || o.unit !== r || o.session !== l || o.transport !== u || o.hours !== n || o.trend !== s) {
      this.reset();
      const h = ws(l, t), m = { id: t, unit: r, session: l, transport: u, sensor: h, hass: e, hours: n, trend: s, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, h.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const h = o.hass.states?.[t] !== a;
      if (o.hass = e, o.request?.gap !== o.sensor.gap) {
        const m = Date.parse(a?.last_updated ?? a?.last_changed ?? "");
        if (m > o.sensor.gap || !Number.isFinite(m) && h) {
          clearTimeout(this.timer), this.refresh(o);
          return;
        }
      }
      if (o.extended && o.read) {
        const m = Date.parse(a?.last_changed ?? a?.last_updated ?? "");
        (!Number.isFinite(m) || m <= o.read.end) && this.updatePath(o);
      }
      h && s && this.updateDirection(o);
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
    const t = Qt(e.session);
    if (!t) return;
    const n = Po(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((a) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, a - Date.now())));
    });
    const s = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== Qt(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * Ca) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = e.sensor.gap, a = e.hass.states?.[e.id], r = t.points.at(-1), o = Date.parse(a?.last_changed ?? a?.last_updated ?? ""), c = O(r) && typeof r.lu == "number" && o <= r.lu * 1e3 + 1 && ve(r.s) === ve(G(a));
    e.extended = c;
    const l = `${e.hours}:${c}:${s}:${e.unit}`;
    if (!n.paths.has(l)) {
      const h = s === -1 / 0 ? t.points : t.points.filter((g) => O(g) && typeof g.lu == "number" && g.lu * 1e3 > s);
      let m;
      const b = qo(
        h,
        e.unit,
        n.end,
        e.hours,
        c ? ve(G(a)) : void 0,
        (g) => {
          m = g;
        }
      );
      n.paths.set(l, { path: b, scale: m });
    }
    const { path: u, scale: d } = n.paths.get(l);
    (u !== this.path || d !== this.scale) && (this.path = u, this.scale = d, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = z(e.hass.states, e.id), n = ve(G(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, a = t?.last_updated ?? t?.last_changed, r = Date.parse(s ?? ""), o = jo(s, r), c = Date.parse(a ?? ""), l = Date.now(), u = c < l - an, d = r > l || c > l || r > c || s !== void 0 && !Number.isFinite(r) || a !== void 0 && !Number.isFinite(c), h = e.sensor.gap, m = e.batch.baseline;
    let b = 0, g = m.length;
    for (; b < g; ) {
      const S = Math.floor((b + g) / 2), A = m[S];
      O(A) && typeof A.lu == "number" && A.lu * 1e3 <= l - di ? b = S + 1 : g = S;
    }
    const y = m[b - 1], v = O(y) && typeof y.lu == "number" ? y.lu * 1e3 : -1 / 0, $ = n !== void 0 && !u && !d && !(c <= h), x = !$ || v <= h ? void 0 : Ro([y], e.unit, n, l, o);
    this.publish(x, x ? "" : u ? "Mesure périmée." : d ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const k = m[b], w = O(k) && typeof k.lu == "number" ? k.lu * 1e3 + di : 1 / 0, M = x && n !== void 0 && O(y) ? Math.floor(Ea(v, ve(y.s), n, o)) + 1 : 1 / 0, _ = Math.min(w, M, Number.isFinite(c) ? c + an + 1 : 1 / 0);
    $ && _ > l && Number.isFinite(_) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(_ - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const Fo = /* @__PURE__ */ new Map([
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
function Lo(i, e) {
  const [t, n = "0"] = String(i).split("e");
  return +`${t}e${Number(n) + e}`;
}
function _s(i) {
  const e = i?.locale?.language || "fr", t = i?.locale?.time_format, n = i?.locale?.time_zone === "server" ? i.config?.time_zone : void 0, s = t === "12" || t !== "24" && new Intl.DateTimeFormat(t === "system" ? void 0 : e, { hour: "numeric" }).resolvedOptions().hour12;
  return {
    clock: new Intl.DateTimeFormat(e, {
      hour: s ? "numeric" : "2-digit",
      minute: "2-digit",
      hourCycle: s ? "h12" : "h23",
      timeZone: n
    }),
    date: new Intl.DateTimeFormat(e, { weekday: "short", day: "numeric", month: "short", timeZone: n }),
    temperature: new Intl.NumberFormat(e, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    measure: new Intl.NumberFormat(e, { maximumFractionDigits: 1 }),
    watts: new Intl.NumberFormat(e, { maximumFractionDigits: 0 })
  };
}
function Ho(i, e, t, n, s) {
  const a = z(i?.states, typeof e == "string" ? e : void 0), r = ci(G(a));
  if (r === void 0) return;
  const o = a?.attributes.unit_of_measurement, c = typeof o == "string" && o.trim() ? o.trim() : n, l = s ? Fo.get(c) : void 0, u = l ? Lo(r, l) : r;
  return Number.isFinite(u) ? {
    value: (s ?? t).format(u),
    unit: l === void 0 ? c : "W"
  } : void 0;
}
const Uo = {
  night: { label: "Nuit", icon: "mdi:shield-moon-outline" },
  armed: { label: "Normale", icon: "mdi:shield-check-outline" },
  disarmed: { label: "Désactivée", icon: "mdi:shield-off-outline" },
  triggered: { label: "Déclenchée", icon: "mdi:shield-alert-outline" },
  pending: { label: "Transition", icon: "mdi:shield-sync-outline" },
  unavailable: { label: "Indisponible", icon: "mdi:shield-question-outline" }
};
function Wo(i, e) {
  const t = G(z(i?.states, typeof e == "string" ? e : void 0));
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
  return { status: n, ...Uo[n] };
}
const rn = "alarm_control_panel", Bo = 350, Vo = 550, Go = 10, Ot = {
  none: { label: "Aucune action" },
  arm_night: { label: "Armer en mode nuit", state: "armed_night", feature: 4 },
  disarm: { label: "Désarmer", state: "disarmed", feature: 0 },
  arm_away: { label: "Armer en mode normal", state: "armed_away", feature: 2 },
  arm_home: { label: "Armer en mode présence", state: "armed_home", feature: 1 },
  arm_vacation: { label: "Armer en mode vacances", state: "armed_vacation", feature: 32 },
  arm_custom_bypass: { label: "Armer en mode personnalisé", state: "armed_custom_bypass", feature: 16 }
}, Nt = {
  tap: { label: "Appui simple", defaultAction: "arm_night" },
  double_tap: { label: "Double appui", defaultAction: "disarm" },
  hold: { label: "Maintien", defaultAction: "arm_away" }
};
function on(i, e) {
  if (i === void 0 || O(i) && !Object.hasOwn(i, e))
    return Nt[e].defaultAction;
  const t = O(i) ? i[e] : void 0;
  return typeof t == "string" && Object.hasOwn(Ot, t) ? t : "none";
}
function Ta(i) {
  for (let e = i; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function ji(i, e) {
  const t = e.alarm_entity;
  if (typeof t != "string" || !/^alarm_control_panel\.[a-z0-9_]+$/.test(t)) return;
  const n = z(i?.states, t);
  return n?.entity_id === t ? n : void 0;
}
function ks(i, e, t) {
  if (!e || !i?.callService || i.connected === !1) return !1;
  const n = G(e), { feature: s, state: a } = Ot[t], r = e.attributes.supported_features, o = i.services?.[rn];
  return !n || n === a || z(o, `alarm_${t}`) == null ? !1 : n === "triggered" || n === "pending" ? t === "disarm" : n !== "disarmed" && !Object.values(Ot).some((c) => "state" in c && c.state === n) ? !1 : s === 0 || typeof r == "number" && Number.isInteger(r) && r >= 0 && (r & s) !== 0;
}
function Zo(i, e) {
  const { code_format: t, code_arm_required: n } = i.attributes;
  return e === "disarm" ? t != null : n === !0 || t != null && n !== !1;
}
function Ri(i, e) {
  return i.id === e.id && i.state === e.state && i.changed === e.changed && i.connection === e.connection && i.config === e.config && i.services === e.services && i.features === e.features && i.codeFormat === e.codeFormat && i.codeArmRequired === e.codeArmRequired;
}
class Jo {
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
    (!t || !Ri(e, t)) && this.cancel();
  }
  cancelPending() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  blocked(e) {
    return e || !this.host.isConnected || this.host.ownerDocument.hidden || Ta(this.host);
  }
  ticket(e, t = ji(e.hass, e.config)) {
    const { hass: n, config: s, readOnly: a } = e, r = n?.services?.[rn];
    if (!(this.blocked(a) || this.sending || !t || !G(t) || !n?.callService || n.connected === !1 || !r))
      return {
        id: t.entity_id,
        state: t.state,
        changed: t.last_changed,
        connection: n.connection,
        config: s,
        services: Object.keys(r).filter((o) => r[o] != null).sort().join(" "),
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
    const n = this.ticket(this.context()), s = this.pending;
    this.cancelPending(), !(!n || s && (s.input !== e || !Ri(s.ticket, n))) && (this.press = { ticket: n, input: e, started: performance.now(), double: s !== void 0, origin: t });
  }
  finish(e) {
    const t = this.press;
    if (this.press = void 0, !(!t || t.input !== e))
      if (performance.now() - t.started >= Vo)
        this.run("hold", t.ticket);
      else if (t.double)
        this.run("double_tap", t.ticket);
      else {
        const { ticket: n } = t;
        this.pending = { ticket: n, input: e, timer: setTimeout(() => {
          this.pending = void 0, this.run("tap", n);
        }, Bo) };
      }
  }
  async run(e, t) {
    const n = this.context(), s = ji(n.hass, n.config), a = this.ticket(n, s), { hass: r, config: o } = n, c = on(o.alarm_actions, e);
    if (!(!a || !s || !r?.callService || !Ri(a, t) || c === "none" || !ks(r, s, c))) {
      if (Zo(s, c)) {
        Le(this.host, a.id);
        return;
      }
      this.sending = !0;
      try {
        await r.callService(rn, `alarm_${c}`, {}, { entity_id: a.id }, !0);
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
    t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > Go && this.cancel();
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
    const e = this.context(), { hass: t, config: n } = e, s = ji(t, n), a = Wo(t, s?.entity_id ?? oi(t, n, "alarm_entity", "alarm")), r = Object.keys(Nt).flatMap((l) => {
      const u = on(n.alarm_actions, l);
      return u !== "none" && ks(t, s, u) ? [`${Nt[l].label} : ${Ot[u].label}`] : [];
    }), o = !this.blocked(e.readOnly) && r.length > 0, c = `Somfy · ${a.label}`;
    return p`
      <div class="alarm" data-status=${a.status}>
        <button type="button" class="alarm-button" aria-label=${o ? [c, ...r].join(". ") : c}
          aria-disabled=${!o} tabindex=${o ? 0 : -1}
          @pointerdown=${this.pointerDown} @pointermove=${this.pointerMove} @pointerup=${this.pointerUp}
          @pointercancel=${() => this.cancel()} @lostpointercapture=${() => {
      this.press = void 0;
    }}
          @keydown=${this.keyboardDown} @keyup=${this.keyboardUp} @blur=${() => this.cancel()}
          @click=${this.click} @contextmenu=${(l) => l.preventDefault()}>
          <ha-icon .icon=${a.icon} aria-hidden="true"></ha-icon>
        </button>
      </div>`;
  }
}
function Oa(i) {
  const { temperature: [e, t, n], humidityAccent: s } = jn(i);
  return ee`
    --noctis-temperature-cold: ${ae(e)};
    --noctis-temperature: ${ae(t)};
    --noctis-temperature-warm: ${ae(n)};
    --noctis-humidity: ${ae(s)};
  `;
}
const Na = Oa(!1), qa = Oa(!0), Rn = ee`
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
`, Ko = ee`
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
    ${Na}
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

  .banner[data-light-ink] { ${qa} }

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
    display: grid;
    align-content: center;
    justify-items: center;
    text-align: center;
    gap: 4px;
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

  .alarm[data-status="night"] { --status-color: #c8b3fb; }
  .alarm[data-status="armed"] { --status-color: #76e3a8; }
  .alarm[data-status="pending"] { --status-color: #ffd18f; }
  .alarm[data-status="triggered"] { --status-color: #ff9a9d; }
  .alarm[data-status="unavailable"] { --status-color: #899aab; }

  .banner[data-light-ink] .alarm { --status-color: #445664; }
  .banner[data-light-ink] .alarm[data-status="night"] { --status-color: #594186; }
  .banner[data-light-ink] .alarm[data-status="armed"] { --status-color: #185f3f; }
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

  @container banner (max-width: 154px) {
    .clock { grid-area: 1 / 1; }
    .alarm { grid-area: 1 / 2; }
    .metrics { grid-area: 2 / 1 / 3 / -1; }
    .metric { padding-inline: 1px; }
  }
`, As = 6e4, Yo = {
  up: { icon: "mdi:arrow-top-right", label: "Tendance en hausse" },
  down: { icon: "mdi:arrow-bottom-right", label: "Tendance en baisse" },
  steady: { icon: "mdi:arrow-right", label: "Tendance stable" }
}, Xo = [
  { key: "temperature_entity", label: "Intérieur", tone: "temperature", unit: "°C" },
  { key: "humidity_entity", label: "Humidité", tone: "humidity", unit: "%" },
  { key: "power_entity", label: "Puissance électrique", tone: "power", unit: "" }
];
function Qo(i, e, t) {
  const n = i.replace(/\p{Decimal_Number}/gu, "").length;
  return (i.length - n) * 0.59 + n * 0.34 + e.length * 0.4 + (e ? 0.14 : 0) + (t ? 0.8 : 0);
}
class ec extends pe {
  static styles = [Pn, Ko];
  static properties = { editMode: { attribute: !1 }, preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(tn);
  }
  static getStubConfig() {
    return { type: `custom:${lt}`, automatic_sources: !0 };
  }
  config = {};
  homeAssistant;
  formats = _s(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new ui(() => this.requestUpdate());
  headerAlarm = new Jo(this, () => ({
    hass: this.homeAssistant,
    config: this.config,
    readOnly: this.inEditor()
  }));
  setConfig(e) {
    this.headerAlarm.cancel(), this.config = O(e) ? e : {}, this.syncTemperatureTrend(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e, this.headerAlarm.update();
    const t = e?.locale, n = [t?.language, t?.time_format, t?.time_zone, e?.config?.time_zone].join("|");
    this.localeKey !== n && (this.formats = _s(e), this.localeKey = n), this.syncTemperatureTrend(), this.requestUpdate();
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
    return this.editMode === !0 || this.preview === !0 || Ta(this);
  }
  openMetric(e) {
    !this.inEditor() && z(this.homeAssistant?.states, e) && Le(this, e);
  }
  syncTemperatureTrend() {
    if (!this.isConnected) return;
    const e = oi(this.homeAssistant, this.config, "temperature_entity", "temperature");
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
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, As - Date.now() % As);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), n = this.homeAssistant, s = this.inEditor(), a = Mo(this.config.notifications, n), r = xo(this.config, n), o = a.length + +!!r, c = this.config.grid_options, l = O(c) && typeof c.columns == "number" && Number.isFinite(c.columns) ? c.columns : void 0, u = O(c) && c.rows === 4, d = Ue(this.config.background_opacity), h = Ai(this.config.background_blur), m = (d ?? (this.config.show_background === !1 ? 0 : 100)) === 0;
    return Dn("Noctis En-tête", p`
      <div class="header-layout" ?data-tall=${u} style=${B({ "--header-card-columns": l })}>
      <header class="banner" ?data-transparent=${m} ?data-tall=${u} ?data-blurred=${h > 0}
        style=${B({ "--header-blur": `${h}px` })}
        ?data-light-ink=${n?.themes?.darkMode === !1 && (m || (d ?? 100) <= 55)}>
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: b, value: g }) => b === "dayPeriod" ? p`<span class="period">${g}</span>` : g
    )}</time>
            <span class="date" title=${t}>${t}</span>
          </div>
          <dl class="metrics">
            ${Xo.map(({ key: b, label: g, tone: y, unit: v }) => {
      const $ = y === "temperature" ? this.formats.temperature : this.formats.measure, x = oi(n, this.config, b, y), k = !s && x && z(n?.states, x), w = Ho(
        n,
        x,
        $,
        y === "temperature" ? n?.config?.unit_system?.temperature ?? v : v,
        y === "power" ? this.formats.watts : void 0
      ), M = y === "temperature" && w ? this.temperatureTrend.direction : void 0, _ = M ? Yo[M] : void 0, S = w ? Qo(w.value, w.unit, !!_) : 1;
      return p`
                <div class="metric" data-tone=${y}>
                  <dt class="visually-hidden">${g}</dt>
                  <dd style=${B({ "--reading-width": S })}
                    title=${w ? `${w.value} ${w.unit}`.trim() : "Indisponible"}>
                    ${w ? p`<span class="value">${w.value}</span>${w.unit ? p`<small>${w.unit}</small>` : f}` : p`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${_ ? p`<ha-icon class="temperature-trend" data-trend=${M}
                      .icon=${_.icon} title=${_.label} aria-hidden="true"></ha-icon>` : f}
                    ${_ ? p`<span class="visually-hidden">${_.label}</span>` : f}
                    ${k && x ? p`<button type="button" class="metric-hit" aria-label=${`Détails : ${g}`}
                      @click=${() => this.openMetric(x)}></button>` : f}
                  </dd>
                </div>`;
    })}
          </dl>
          ${this.headerAlarm.render()}
        </div>
      </header>
      <div class="notice-region" aria-live="polite">
        ${o ? p`
          <ul class="notices" aria-label="Notifications" tabindex="0">
            ${a.map(({ icon: b, message: g }) => p`<li class="notice" title=${g}>
              <ha-icon .icon=${b} aria-hidden="true"></ha-icon><span class="visually-hidden">${g}</span></li>`)}
            ${r ? p`<li class="notice" data-weather-level=${r.level} title=${r.message}>
              ${s ? p`
                <ha-icon .icon=${r.icon} aria-hidden="true"></ha-icon>
                <span class="visually-hidden">${r.message}</span>
              ` : p`<button type="button" class="weather-notice" aria-label=${r.message}
                @click=${() => {
      this.inEditor() || Le(this, r.entity);
    }}>
                <ha-icon .icon=${r.icon} aria-hidden="true"></ha-icon>
              </button>`}
            </li>` : f}
          </ul>` : f}
      </div>
      </div>
    `, d);
  }
}
function tc(i, e) {
  return p`
    <details class="alarm-settings">
      <summary>Commandes de l’alarme</summary>
      <div class="fields">
        ${Object.keys(Nt).map((t) => p`
          <label>${Nt[t].label}
            <select data-field=${`alarm-${t}`} @change=${(n) => {
    const s = n.currentTarget.value;
    e({ ...O(i) ? i : {}, [t]: s });
  }}>
              ${Object.entries(Ot).map(([n, { label: s }]) => p`
                <option value=${n} ?selected=${n === on(i, t)}>${s}</option>`)}
            </select>
          </label>`)}
      </div>
      <small>Au clavier, utilisez Entrée ou Espace. Si un code est demandé, la fiche Home Assistant s’ouvre.</small>
    </details>`;
}
class ic extends pe {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [Ti, ee`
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
  navigation = new Ei(this);
  atypical = !1;
  constructor() {
    super(), this.config = { type: `custom:${lt}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Si(this, n);
  }
  get notifications() {
    const e = this.config.notifications;
    return Array.isArray(e) ? e.filter(O) : [];
  }
  updateNotification(e, t) {
    const n = this.notifications;
    if (t) {
      const s = { ...n[e], ...t };
      s.icon === void 0 && delete s.icon, n[e] = s;
    } else n.splice(e, 1);
    this.updateConfig("notifications", n.length ? n : void 0);
  }
  setCondition(e, t, n, s) {
    const a = n === "above" || n === "below";
    this.updateNotification(e, {
      condition: {
        condition: a ? "numeric_state" : "state",
        ...t ? { entity: t } : {},
        [n]: a ? ci(s) ?? "" : s
      }
    });
  }
  entityPicker(e, t, n, s, a) {
    return zi(
      this.hass,
      e,
      t,
      { entity: a ? { filter: [{ domain: a }] } : {} },
      n,
      (r) => s(typeof r == "string" && r || void 0)
    );
  }
  renderNotification(e, t) {
    const { entity: n, operator: s, value: a } = In(e.condition);
    return p`
      <div class="notice-config">
        <label>Message
          <input type="text" data-field="message" .value=${typeof e.message == "string" ? e.message : ""}
            @change=${(r) => this.updateNotification(t, { message: r.currentTarget.value })}>
        </label>
        <ha-selector data-field="icon" .hass=${this.hass} .label=${"Icône de notification"}
          .selector=${{ icon: {} }} .value=${sn(e.icon)}
          @value-changed=${(r) => {
      r.stopPropagation(), this.updateNotification(t, { icon: sn(r.detail.value) });
    }}></ha-selector>
        ${this.entityPicker("entity", "Entité de la condition", n, (r) => this.setCondition(t, r, s, a))}
        <label>Condition
          <select data-field="operator" .value=${s} @change=${(r) => {
      this.setCondition(t, n, r.currentTarget.value, "");
    }}>
            ${Object.entries(_o).map(([r, o]) => p`<option value=${r} ?selected=${r === s}>${o}</option>`)}
          </select>
        </label>
        <label>${s === "above" || s === "below" ? "Seuil" : "État (p. ex. on, off)"}
          <input data-field="state" type=${s === "above" || s === "below" ? "number" : "text"} step="any"
            .value=${a} @change=${(r) => {
      this.setCondition(t, n, s, r.currentTarget.value);
    }}>
        </label>
        <button type="button" @click=${() => this.updateNotification(t, void 0)}>Supprimer cette notification</button>
      </div>
    `;
  }
  render() {
    const e = { ...this.config, automatic_sources: this.config.automatic_sources === !0 };
    return this.navigation.render({
      essentials: p`${ys.map(({ key: t, label: n, role: s }) => Qi(
        this.hass,
        e,
        t,
        s,
        n,
        this.atypical,
        (a) => this.updateConfig(t, a)
      ))}`,
      sources: { summary: "Détection, choix atypiques et source de vigilance", fields: p`
        ${Qi(
        this.hass,
        e,
        "weather_alert_entity",
        "vigilance",
        "Vigilance météo",
        this.atypical,
        (t) => this.updateConfig("weather_alert_entity", t)
      )}
        ${ga(
        e,
        this.atypical,
        (t) => this.updateConfig("automatic_sources", t),
        (t) => {
          this.atypical = t, this.requestUpdate();
        }
      )}
        ${fa(this.hass, e, ys.map(({ key: t, label: n, role: s }) => ({ field: t, label: n, role: s })))}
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
      appearance: Mi(
        e,
        (t, n) => this.updateConfig(t, n),
        e.show_background === !1 ? 0 : 100
      ),
      actions: {
        summary: "Commandes et gestes de l’alarme",
        fields: tc(e.alarm_actions, (t) => this.updateConfig("alarm_actions", t))
      },
      advanced: { summary: "Seuil d’affichage de la vigilance", fields: p`
        <label>Afficher la vigilance à partir du niveau
          <select data-field="weather_alert_threshold" .value=${J(nn(this.config.weather_alert_threshold))}
            @change=${(t) => this.updateConfig(
        "weather_alert_threshold",
        nn(t.currentTarget.value)
      )}>
            <option value="orange">Orange</option>
            <option value="yellow">Jaune</option>
          </select>
        </label>` }
    });
  }
}
const dt = "noctis-laundry-card", cn = "noctis-laundry-card-editor", We = ["wash", "rinse", "spin", "dry"], Fn = [...We, "running", "paused", "ready", "finished", "unload"], hi = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, ln = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, Ia = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, Da = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, dn = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, Pa = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, ja = { dark: "Neutre foncé", light: "Neutre clair" }, Ra = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function ke(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const un = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, Fa = new Map(Fn.flatMap(
  (i) => un[i].map((e) => [e, i])
));
function nc(i) {
  const e = ke(i);
  return e === void 0 ? void 0 : Fa.get(e);
}
function Ze(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!O(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function sc(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return Fa;
  if (!O(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, s] of Object.entries(i)) {
    const a = Fn.find((r) => r === n);
    if (!a || !Array.isArray(s))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const r of s) {
      const o = ke(r);
      if (!o || t.has(o))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(o, a);
    }
  }
  return t;
}
function Ms(i, e) {
  if (!O(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = Ze(i.remaining, `${e}.remaining`), n = Ze(i.unload, `${e}.unload`), s = Ze(i.door, `${e}.door`);
  if (s && (!s.entity.startsWith("binary_sensor.") || s.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const a = O(i.remaining) ? i.remaining.format : void 0, r = _t(dn, a, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: Ze(i.status, `${e}.status`),
    phase: Ze(i.phase, `${e}.phase`),
    unload: n,
    door: s,
    unloadMode: _t(Ra, i.unload_mode, n ? "signal" : s ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: r },
    estimatedEnd: Ze(i.estimated_end, `${e}.estimated_end`),
    states: sc(i.states, `${e}.states`)
  };
}
function _t(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function st(i) {
  if (!O(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(Ia), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: Ms(i.washer ?? {}, "washer"),
    dryer: Ms(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: _t(Da, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    backgroundOpacity: Ue(i.background_opacity),
    backgroundBlur: i.background_blur,
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || hi.ready,
    infoPosition: _t(Pa, i.info_position, "auto", "info_position"),
    finish: _t(ja, i.finish, "dark", "finish")
  };
}
const Ut = 6e4, ac = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, rc = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function Ae(i, e) {
  const t = z(i, e?.entity), n = G(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? z(t?.attributes, e.attribute) : n;
}
function pi(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function Pt(i, e) {
  const t = z(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? z(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const a = t?.attributes.unit_of_measurement, r = typeof a == "string" ? z(ac, a.trim()) : void 0;
    if (r) return r;
  }
  const n = Ae(i?.states, e);
  if (Number.isFinite(pi(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function oc(i, e) {
  if (e === "clock") {
    const s = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!s || s[1] && Number(s[2]) >= 60) return;
    const a = Number(s[1] ?? 0) * 60 + Number(s[2]) + Number(s[3]) / 60;
    return Number.isSafeInteger(Math.ceil(a)) ? a : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * rc[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function cc(i, e, t) {
  const n = pi(Ae(i?.states, e));
  return n > t ? n : void 0;
}
function lc(i, e, t, n) {
  const s = Ae(i?.states, e), a = e.format === "auto" ? Pt(i, e) : e.format;
  if (!a) return {};
  if (a !== "timestamp") {
    const c = oc(s, a);
    if (c === void 0) return {};
    const l = z(i?.states, e.entity), u = JSON.stringify([e.entity, e.attribute, a]), d = n?.duration?.key === u ? n.duration : void 0, h = pi(e.attribute ? l?.last_updated : l?.last_changed), m = d?.minutes === c;
    let b = h;
    m && (e.attribute || !Number.isFinite(h)) && Number.isFinite(d.measuredAt) && (b = d.measuredAt), !Number.isFinite(b) && d && !m && (b = t), n && (n.duration = { key: u, minutes: c, measuredAt: b });
    const g = b + c * Ut;
    return {
      minutes: Math.ceil(c),
      end: b <= t && g > t && Number.isFinite(new Date(g).getTime()) ? g : void 0
    };
  }
  const r = pi(s);
  if (!Number.isFinite(r)) return { isTimestamp: !0 };
  const o = Math.max(0, r - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(o / Ut),
    end: o ? r : void 0,
    refreshIn: o ? o % Ut || Ut : void 0
  };
}
function dc(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, s = e?.locale?.time_format, a = s === "12" || s !== "24" && new Intl.DateTimeFormat(s === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, r = new Intl.DateTimeFormat(t, {
    hour: a ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: a ? "h12" : "h23",
    timeZone: n
  }), o = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), c = r.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: o.format(i) };
}
const uc = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, hc = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, pc = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, mc = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, Fi = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, Wt = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, Li = /\b(?:cycle|programme?|program|laundry job)\b/, Hi = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, fc = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, Ss = /\b(?:last|previous|derniere|dernier|debut|start)\b/, Ui = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, gc = /\b(?:door|porte|contact)\b/, Wi = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, bc = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, vc = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function kt(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function Bt(i, e) {
  return e.some((t) => {
    const n = kt(t);
    return uc.test(n) || !mc.test(n) && (i === "washer" ? hc : pc).test(n);
  });
}
function La(i, e) {
  const t = z(i?.entities, e), s = z(i?.states, e)?.attributes ?? {}, a = e.split(".", 1)[0], r = [e.slice(a.length + 1), t?.name, t?.translation_key, s.friendly_name];
  return { entry: t, attributes: s, domain: a, name: r };
}
function hn(i, e) {
  const { entry: t, attributes: n, domain: s, name: a } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(s)) return !1;
  const r = a.map(kt).join(" "), o = Object.keys(n).map(kt), c = n.device_class ?? t?.device_class;
  if (i === "door")
    return s === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const l = Array.isArray(n.options) && n.options.some((u) => bc.test(kt(u)));
  return i === "estimated_end" ? s === "sensor" && fc.test(r) && !Ss.test(r) && !Wi.test(r) : i === "remaining" ? o.some((u) => Hi.test(u)) ? !0 : Wi.test(r) ? !1 : Hi.test(r) || s === "timer" && Li.test(r) || (c === "duration" || c === "timestamp" || vc.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(r) && !Ss.test(r) : i === "unload" ? o.some((u) => Ui.test(u)) || Ui.test(r) : Wi.test(r) || Hi.test(r) || Ui.test(r) ? !1 : i === "phase" ? l || Wt.test(r) || o.some((u) => Wt.test(u)) || Li.test(r) && Fi.test(r) && s === "sensor" : l || Fi.test(r) || Wt.test(r) || Li.test(r) || o.some((u) => Wt.test(u) || Fi.test(u));
}
function mi(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((u) => ({ id: u, ...La(i, u) })), s = new Set(n.filter(({ entry: u, name: d }) => u?.device_id && Bt(e, d)).map(({ entry: u }) => u.device_id)), a = Object.entries(i?.devices ?? {}).flatMap(([u, d]) => !d || d.entry_type === "service" ? [] : !s.has(u) && !Bt(e, [d.name_by_user, d.name, d.model, d.model_id]) ? [] : [u]), r = new Set(a), o = ({ entry: u, name: d }) => t ? u?.device_id === t : u?.device_id ? r.has(u.device_id) : Bt(e, d), c = n.filter(o), l = () => {
    const u = z(i?.devices, t)?.area_id;
    return n.filter((d) => {
      if (!hn("door", d)) return !1;
      if (o(d)) return !0;
      const h = z(i?.devices, d.entry?.device_id), m = d.entry?.area_id || h?.area_id;
      return m ? m === u : [...d.name, h?.name_by_user, h?.name].some((b) => gc.test(kt(b)) && Bt(e, [b]));
    }).map(({ id: d }) => d);
  };
  return {
    devices: a,
    entities: (u) => u === "door" ? l() : c.filter((d) => hn(u, d) && (u !== "estimated_end" || Pt(i, { entity: d.id }) === "timestamp")).map(({ id: d }) => d)
  };
}
function yc(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((a) => {
    const r = z(i?.entities, a?.entity)?.device_id;
    return r ? [r] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const s = Object.entries(i?.entities ?? {}).flatMap(([a, r]) => r?.device_id === n && hn("estimated_end", La(i, a)) && Pt(i, { entity: a }) === "timestamp" ? [{ entity: a }] : []);
  return s.length === 1 ? s[0] : void 0;
}
function fi(i, e) {
  const t = ke(e);
  return t ? i.states.get(t) : void 0;
}
function Ye(i, e) {
  const t = z(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
function Ha(i, e) {
  return ke(Ae(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function $c(i, e, t) {
  const n = fi(i, Ae(e, i.status)), s = fi(i, Ae(e, i.phase)), a = Ye(e, i.status), r = [
    n === "finished" || n === "unload" ? i.status : void 0,
    s === "finished" && (n !== "running" || Ye(e, i.phase) >= a) ? i.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [Ye(e, c)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && Ha(e, i.unload) === "termine") {
    const c = Ye(e, i.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const o = r.filter((c) => Number.isFinite(c) && c <= t);
  return o.length ? Math.min(...o) : void 0;
}
function Ua(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function wc(i, e) {
  const t = fi(i, Ae(e, i.status));
  if (!t) return "unavailable";
  const n = fi(i, Ae(e, i.phase)), s = t === "running" && n === "finished" && Ye(e, i.phase) >= Ye(e, i.status);
  if (t === "running" && !s)
    return We.find((r) => r === n) ?? "running";
  const a = s || t === "ready" && n === "finished" ? "finished" : t;
  if (a !== "ready" && a !== "unload" && a !== "finished") return a;
  if (i.unloadMode === "signal" && i.unload) {
    const r = Ha(e, i.unload);
    return r === "on" || r === "termine" ? "unload" : r === "off" || r === "vide" ? "ready" : r === "en cours" ? a === "finished" ? "finished" : "running" : a === "finished" ? "finished" : "unavailable";
  }
  return a;
}
function xc(i, e, t = Date.now(), n) {
  const s = e?.connected === !1 ? "unavailable" : wc(i, e?.states);
  if (s === "unload" || s === "finished" && i.unloadMode === "door") {
    const u = $c(i, e?.states, t);
    if (s === "unload") return Ua(u, t);
    if (u !== void 0) return { state: s, completedAt: u };
  }
  if (s !== "running" && !We.some((u) => u === s)) return { state: s };
  const a = i.remaining ? lc(e, i.remaining, t, n) : {}, r = i.estimatedEnd ?? (a.isTimestamp ? void 0 : yc(e, i)), o = cc(e, r, t) ?? a.end, c = a.isTimestamp && a.minutes === 0 ? void 0 : a.minutes, l = Math.min(a.refreshIn ?? 1 / 0, o === void 0 ? 1 / 0 : o - t);
  return {
    state: s,
    ...c !== void 0 ? { minutes: c } : {},
    ...o !== void 0 ? { end: o } : {},
    ...Number.isFinite(l) ? { refreshIn: l } : {}
  };
}
function zs(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const _c = ee`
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
    background: var(--noctis-surface);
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
    background: var(--noctis-surface);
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
    background: var(--noctis-surface);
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

  .band[data-static] .window .drum { animation: none; }
  @media (prefers-reduced-motion: reduce) {
    .band .window .drum { animation: none; }
  }
`, kc = 2880 * 60, $t = 1e-6;
function Ac(i) {
  return ["status", "phase", "door"].flatMap((e) => {
    const t = i[e];
    return t ? [{ signal: e, source: t }] : [];
  });
}
function Mc(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function Sc(i, e, t, n, s) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const a = [];
  for (const r of i) {
    if (!O(r) || typeof r.s != "string" || typeof r.lu != "number" || !Number.isFinite(r.lu) || r.lu < n - $t || r.lu > s + $t) return;
    const o = O(r.a) ? r.a : void 0;
    if (t.attribute && !o && ke(r.s)) return;
    const c = !t.attribute && typeof r.lc == "number" ? r.lc : r.lu;
    if (!Number.isFinite(c) || c > r.lu + $t) return;
    const l = ke(t.attribute && ke(r.s) ? z(o, t.attribute) : r.s);
    a.push({
      signal: e,
      state: l,
      at: Math.max(c, n),
      recorded: !0,
      boundary: c <= n + $t,
      updatedAt: r.lu
    });
  }
  return a;
}
function zc(i, e, t, n) {
  const s = O(i) ? i : void 0, a = e.map(({ signal: r, source: o }) => Sc(z(s, o.entity), r, o, t, n));
  return {
    events: a.flatMap((r) => r ?? []),
    complete: a.every((r, o) => !!r || e[o].signal === "phase")
  };
}
function pn(i) {
  return i === "running" || We.some((e) => e === i);
}
function Bi(i) {
  return pn(i) || i === "paused";
}
function Cc(i) {
  const e = (t) => (t.boundary ? 0 : 2) + Number(t.recorded);
  return [...i].sort((t, n) => t.at - n.at || e(n) - e(t));
}
function Ec(i, e, t) {
  const n = Cc(e), s = {}, a = (d) => d?.state ? i.states.get(d.state) : void 0;
  let r, o, c = -1 / 0, l = !1, u = 0;
  for (; u < n.length; ) {
    const d = n[u].at, h = { ...s }, m = {};
    for (; u < n.length && n[u].at === d; u++) {
      const _ = n[u], S = m[_.signal];
      S ? S.recorded === _.recorded && S.boundary === _.boundary && S.state !== _.state && (m[_.signal] = { ...S, state: void 0 }) : m[_.signal] = _;
    }
    Object.assign(s, m);
    const b = a(s.status), g = a(s.phase), y = a(h.status) !== b, v = a(h.phase) !== g;
    (y && Bi(b) && !Bi(a(h.status)) || r && pn(b) && v && pn(g)) && (r = void 0), (m.status && !m.status.state || m.phase && h.phase?.state && !m.phase.state) && (c = d, l = !1), l ||= [m.status, m.phase].some((_) => _?.recorded && Bi(a(_)));
    const $ = m.status && y && (b === "finished" || b === "unload") ? m.status : m.phase && v && g === "finished" ? m.phase : void 0, x = !!($?.recorded && !$.boundary && b && l);
    $ && (!r || !r.recorded && x) && (r = { at: d, recorded: x, opened: !1 }, x && (l = !1));
    const k = m.door, w = o && (o.updatedAt ?? o.at), M = k?.recorded && o?.state === "off" && w !== void 0 && w >= c && w <= d;
    r && t && r.recorded && b && k && !k.boundary && d > r.at && k.state === "on" && h.door?.state === "off" && M && (r.opened = !0), k?.recorded && (o = k);
  }
  return r;
}
const Cs = [0, 1500, 6e3, 3e4];
class Tc {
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
  lastRequest = -1 / 0;
  get completedAt() {
    return this.end?.recorded && this.recordedCycleMatches ? this.end.at * 1e3 : void 0;
  }
  get currentCycleMatches() {
    return this.history?.complete === !0 && this.recordedCycleMatches;
  }
  suspend() {
    this.invalidate(), this.hass = void 0, this.history = void 0, this.end = void 0, this.recordedCycleMatches = !1, this.signature = void 0, this.live = [], this.last.clear(), this.untimedEnd = !1, this.pendingSince = void 0, this.openedAt = void 0;
  }
  update(e, t, n, s) {
    if (e !== this.config) {
      this.config = e;
      const d = e.unloadMode === "door" && e.door && e.status ? JSON.stringify([e.status, e.phase, e.door, [...e.states]]) : void 0;
      d !== this.key && (this.suspend(), this.key = d, this.sources = d ? Ac(e) : []);
    }
    if (e.unloadMode !== "door") return n;
    if (!this.key) return n === "ready" ? "unavailable" : n === "finished" ? "unload" : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t, this.state = n, this.changed = s;
    const a = Date.now() / 1e3, r = n === "running" || n === "paused" || We.some((d) => d === n);
    r && (this.pendingSince = void 0, this.openedAt = void 0);
    let o;
    const c = this.sources.map(({ signal: d, source: h }) => {
      const m = z(t.states, h.entity), b = Mc(h.attribute ? m?.last_updated : m?.last_changed);
      return {
        signal: d,
        state: ke(Ae(t.states, h)),
        stamp: b !== void 0 && b <= a + 5 ? b : void 0
      };
    }), l = JSON.stringify(c);
    if (l !== this.signature) {
      this.signature = l, this.invalidate();
      for (const { signal: h, state: m, stamp: b } of c) {
        const g = this.last.get(h), y = b ?? a;
        if (g && g.state === m && (g.at === y || b === void 0)) continue;
        h === "door" && m === "on" && b !== void 0 && g && g.state !== "on" && (!g.stamped || g.at < b) && (o = b);
        const v = { signal: h, state: m, at: y, recorded: !1, boundary: !1, stamped: b !== void 0 };
        this.live.push(v), this.last.set(h, v);
      }
      this.live = this.live.slice(-256);
      const d = c.some(({ signal: h, state: m, stamp: b }) => h !== "door" && b !== void 0 && !!m && ["finished", "unload"].includes(e.states.get(m) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !d : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (r) return n;
    const u = c.reduce((d, { signal: h, state: m, stamp: b }) => h !== "door" && b !== void 0 && m && ["finished", "unload"].includes(e.states.get(m) ?? "") ? Math.max(d, b) : d, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && u > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), o !== void 0 && this.pendingSince !== void 0 && o > Math.max(this.pendingSince, u) && (this.openedAt = o), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= a, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
  }
  replay() {
    this.config && (this.end = Ec(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
  }
  matchesCurrentCycle() {
    const e = /* @__PURE__ */ new Map();
    for (const t of this.history?.events ?? []) {
      const n = e.get(t.signal);
      (!n || (n.updatedAt ?? n.at) <= (t.updatedAt ?? t.at)) && e.set(t.signal, t);
    }
    return this.sources.every(({ signal: t }) => {
      if (t === "door") return !0;
      const n = this.last.get(t), s = e.get(t);
      return t === "phase" && (!n?.state || !s) ? !0 : !!n && !!s && s.state === n.state && (s.updatedAt ?? s.at) + $t >= n.at;
    });
  }
  invalidate() {
    this.generation++, this.attempts = 0, window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= Cs.length || this.state === "unavailable" || this.end?.opened || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.attempts && this.currentCycleMatches && !this.end && !this.untimedEnd && this.state !== "finished" && this.state !== "unload") return;
    const e = Math.max(Cs[this.attempts], this.lastRequest + 1e3 - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++, this.lastRequest = performance.now();
    const t = this.generation, n = this.sources, s = Date.now(), a = s - kc * 1e3;
    let r;
    try {
      const o = await Promise.race([
        e.callWS({
          type: "history/history_during_period",
          entity_ids: [...new Set(n.map(({ source: c }) => c.entity))],
          start_time: new Date(a).toISOString(),
          end_time: new Date(s).toISOString(),
          include_start_time_state: !0,
          significant_changes_only: !1,
          minimal_response: !1,
          no_attributes: n.every(({ source: c }) => !c.attribute)
        }),
        new Promise((c, l) => {
          r = window.setTimeout(() => l(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const c = zc(o, n, a / 1e3, s / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(r), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
const qt = ["status", "phase", "remaining", "unload"];
function Wa(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function Es(i, e) {
  const t = z(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function Vi(i) {
  return We.some((e) => i.includes(e));
}
function mn(i, e, t) {
  const n = {}, s = [];
  if (!t || !z(i?.devices, t)) return { preset: n, ambiguous: s };
  const a = mi(i, e, t), r = (g) => Es(i, g).map(nc), o = a.entities("status").filter((g) => {
    const y = r(g);
    return y.includes("ready") && y.includes("running") && !Vi(y);
  }), c = a.entities("status").filter((g) => {
    const y = r(g);
    return y.includes("ready") && Vi(y);
  }), l = o.length ? o : c, u = a.entities("phase").filter((g) => !l.includes(g) && Vi(r(g))), d = a.entities("remaining").flatMap((g) => {
    const y = Pt(i, { entity: g });
    return y ? [{ id: g, format: y }] : [];
  }), h = d.filter(({ format: g }) => g !== "timestamp"), m = (h.length ? h : d).map(({ id: g }) => g), b = Object.entries(i?.entities ?? {}).flatMap(([g, y]) => {
    if (y?.device_id !== t) return [];
    const v = Es(i, g).map(ke);
    return ["en cours", "terminé", "vidé"].every(($) => v.includes($)) ? [g] : [];
  });
  for (const [g, y] of Object.entries({ status: l, phase: u, remaining: m, unload: b }))
    y.length > 1 && s.push(g), y.length === 1 && (n[g] = g === "remaining" ? { entity: y[0], format: "auto" } : y[0]);
  return { preset: n, ambiguous: s };
}
function Ba(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const s = new Set(qt.filter((a) => Array.isArray(i.detected_sources) && i.detected_sources.includes(a)));
  if (e !== i.device) {
    for (const a of s) delete n[a];
    s.clear();
  }
  for (const a of qt)
    n[a] !== void 0 || t[a] === void 0 || a === "unload" && !Wa(i) || (n[a] = t[a], s.add(a));
  return s.size ? n.detected_sources = [...s] : delete n.detected_sources, n;
}
function Ts(i, e, t) {
  if (typeof t.device == "string" && t.device.trim()) return t.device.trim();
  const n = new Set(qt.flatMap((a) => {
    const r = t[a], o = typeof r == "string" ? r : O(r) && typeof r.entity == "string" ? r.entity : void 0, c = z(i?.entities, o)?.device_id;
    return c ? [c] : [];
  }));
  if (n.size > 1) return;
  const s = mi(i, e).devices.filter((a) => !n.size || n.has(a));
  return s.length === 1 ? s[0] : void 0;
}
function Va(i, e) {
  const t = O(e.washer) ? e.washer : {}, n = O(e.dryer) ? e.dryer : {}, s = Ts(i, "washer", t), a = Ts(i, "dryer", n);
  return !s || s !== a ? { washer: s, dryer: a } : { washer: t.device ? s : void 0, dryer: n.device ? a : void 0 };
}
function Os(i, e) {
  if (e.automatic_sources !== !0 || !i) return e;
  const t = { ...e }, n = Va(i, e);
  for (const s of ["washer", "dryer"]) {
    const a = t[s];
    if (a !== void 0 && !O(a)) continue;
    const r = a ?? {}, o = n[s];
    o && (t[s] = Ba(r, o, mn(i, s, o).preset));
  }
  return t;
}
function Oc(i, e, t) {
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
function Nc(i, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const n = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((s) => {
    const a = z(i.states, s?.entity);
    if (!a || a.state === "unknown" || a.state === "unavailable") return;
    const r = s?.attribute ? a.last_updated : a.last_changed;
    return r && Number.isFinite(Date.parse(r)) ? r : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class qc {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, s, a) {
    const r = Oc(e, t, n), o = s === "unload" ? Nc(e, n, a) : void 0, c = s === "running" || s === "paused" || We.some((u) => u === s), l = this.key === r && o !== void 0 && o !== this.cycle && !this.cycle?.startsWith("recorder:") && o.startsWith("recorder:") && a !== void 0 && this.confirmedAt !== void 0 && a <= this.confirmedAt;
    if ((this.key !== r || this.cycle !== o && !l || s !== "unload") && (this.confirmed = !1, this.confirmedAt = void 0), c && (!this.wasActive || this.key !== r))
      try {
        window.localStorage.removeItem(r);
      } catch {
      }
    if (this.key = r, this.cycle = o, this.wasActive = c, this.confirmed && l && this.confirm(), s !== "unload") return !1;
    if (this.confirmed) return !0;
    try {
      return o !== void 0 && window.localStorage.getItem(r) === o;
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
const Ic = {
  ...hi,
  unavailable: "Indisponible"
}, Ns = 400;
function qs(i) {
  const { device: e, status: t, phase: n, remaining: s, estimatedEnd: a, door: r, unload: o, unloadMode: c } = i;
  return JSON.stringify([e, t, n, s, a, r, o, c]);
}
const ye = (i) => new URL(i, import.meta.url).href, Dc = {
  night: ye("cozy-laundry-night.webp"),
  original: ye("cozy-laundry-original.webp"),
  slate: ye("cozy-laundry-nook.webp"),
  nocturne: ye("cozy-laundry-nocturne.webp")
}, $e = [
  { side: "washer", image: ye("cozy-laundry-wash.jpg"), plates: {
    dark: ye("cozy-laundry-washer-dark.webp"),
    light: ye("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: ye("cozy-laundry-dry.jpg"), plates: {
    dark: ye("cozy-laundry-dryer-dark.webp"),
    light: ye("cozy-laundry-dryer-light.webp")
  } }
];
class Pc extends pe {
  static styles = [Rn, Pn, _c];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(cn);
  }
  static getStubConfig() {
    return { type: `custom:${dt}`, background: "night", automatic_sources: !0 };
  }
  config = st({});
  rawConfig = {};
  homeAssistant;
  observations = $e.map(() => ({}));
  doors = $e.map(() => new Tc());
  confirmations = $e.map(() => new qc());
  machinePresses = /* @__PURE__ */ new Map();
  readings = $e.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470;
    t !== this.isWide && (this.isWide = t, this.config.infoPosition === "auto" && this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant, n = $e.map((s, a) => this.machineEntity(a));
    if (this.homeAssistant = e, this.rawConfig.automatic_sources === !0) {
      const s = st(Os(e, this.rawConfig));
      $e.some(({ side: a }) => qs(s[a]) !== qs(this.config[a])) && this.clearMachinePresses(), this.config = s;
    }
    this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone || n.some((s, a) => s !== this.machineEntity(a))) && this.requestUpdate();
  }
  setConfig(e) {
    this.rawConfig = O(e) ? e : {}, this.config = st(O(e) ? Os(this.homeAssistant, e) : e), this.clearMachinePresses(), this.updateReadings(), this.requestUpdate();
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
    const t = this.config[$e[e].side];
    return [t.status, t.phase, t.remaining, t.estimatedEnd].find((s) => z(this.homeAssistant?.states, s?.entity))?.entity;
  }
  cancelMachinePress(e) {
    window.clearTimeout(this.machinePresses.get(e)?.timer), this.machinePresses.delete(e);
  }
  clearMachinePresses() {
    for (const e of this.machinePresses.keys()) this.cancelMachinePress(e);
  }
  pressMachine(e, t) {
    if (t.button !== 0 || !this.isConnected || this.inEditor() || !this.homeAssistant) return;
    const n = this.machineEntity(e), s = this.readings[e].state === "unload";
    if (t.detail === 0) {
      this.cancelMachinePress(e), n && Le(this, n);
      return;
    }
    if (!n && !s) return;
    const a = this.machinePresses.get(e), { clientX: r, clientY: o, timeStamp: c } = t;
    if (this.cancelMachinePress(e), a && c - a.time < Ns && Math.hypot(a.x - r, a.y - o) < 24) {
      a.unload && this.confirmUnload(e, t);
      return;
    }
    if (t.detail > 1) return;
    const l = window.setTimeout(() => {
      this.machinePresses.delete(e), n && this.isConnected && !this.inEditor() && n === this.machineEntity(e) && Le(this, n);
    }, Ns);
    this.machinePresses.set(e, { time: c, x: r, y: o, unload: s, timer: l });
  }
  updateReadings() {
    const e = Date.now(), t = $e.map(({ side: a }, r) => {
      const o = this.config[a], c = xc(o, this.homeAssistant, e, this.observations[r]), l = this.doors[r], u = this.isConnected ? l.update(o, this.homeAssistant, c.state, () => this.updateReadings()) : c.state, d = o.unloadMode === "door" ? l.completedAt : c.completedAt;
      return this.homeAssistant && !this.inEditor() && this.confirmations[r].update(this.homeAssistant, a, o, u, d) ? { state: "ready" } : o.unloadMode === "door" && u === "unload" ? Ua(d, e) : u === c.state ? c : { state: u };
    });
    t.some(({ state: a, minutes: r, end: o, completedAt: c, elapsed: l }, u) => {
      const d = this.readings[u];
      return a !== d.state || r !== d.minutes || o !== d.end || c !== d.completedAt || l !== d.elapsed;
    }) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const s = Math.min(...t.map((a) => a.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(s) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(s, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return Dn("Buanderie", p`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-faint-background=${this.config.backgroundOpacity !== void 0 && this.config.backgroundOpacity <= 40}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? p`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${Dc[t]} alt=""></div>
        ` : f}
        ${$e.map(({ side: n, image: s, plates: a }, r) => {
      const { state: o, minutes: c, end: l, elapsed: u } = this.readings[r], d = o === "ready" ? this.config.readyLabel : Ic[o], h = l === void 0 ? void 0 : dc(l, this.homeAssistant), m = l === void 0 || !h ? f : p`
            <time class="end-slot estimated-end" datetime=${new Date(l).toISOString()}
              title=${`Fin prévue le ${h.date} à ${h.time}`}>${e ? "(à " : "à "}<span class="time-value">${h.time}</span>${e ? ")" : f}</time>
          `, b = c === void 0 ? f : p`
            <span class="duration-slot">${e ? f : "dans "}<span class="remaining">${zs(c)}</span></span>
          `, g = ln[n], y = o === "unload" && !this.inEditor(), v = !this.inEditor() && !!this.machineEntity(r);
      return p`
            <section class=${n} data-state=${o} ?data-inspect=${v} aria-labelledby=${`${n}-name`}
              @click=${($) => this.pressMachine(r, $)}>
              <h3 class="machine-name" id=${`${n}-name`}>${g}</h3>
              ${v ? p`
                <button class="machine-info" type="button" aria-label=${`Fiche Home Assistant · ${g}`}></button>
              ` : f}
              ${this.config.showAppliances ? p`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${a[this.config.finish]} alt="">
                    <div class="window ${n}" data-state=${o}>
                      <img class="drum" src=${s} alt="">
                    </div>
                  </div>
                </div>
              ` : f}
              <div class="details" ?data-long-phase=${d.length >= 10}>
                <div class="info">
                  <p class="reading" title=${o === "ready" ? this.config.readyLabel : f}>
                    <span class="phase" aria-live="polite" role=${y ? "button" : f}
                      tabindex=${y ? "0" : f}
                      aria-label=${y ? `${g} à vider. Confirmer le vidage` : f}
                      @keydown=${($) => {
        !$.repeat && ($.key === "Enter" || $.key === " ") && this.confirmUnload(r, $);
      }}>${d}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${h !== void 0 || c !== void 0 || u !== void 0}>
                  ${e ? [b, m] : [m, b]}
                  ${u === void 0 ? f : p`
                    <span class="elapsed">depuis <span class="time-value">${zs(u)}</span></span>
                  `}
                </p>
              </div>
            </section>
          `;
    })}
      </div>
    `, this.config.backgroundOpacity, this.config.backgroundBlur);
  }
}
const Is = { washer: "Lave-linge", dryer: "Sèche-linge" }, Gi = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, jc = ["phase", "remaining", "estimated_end", "unload"], yt = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function Pe(i) {
  return typeof i == "string" ? i : O(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class Rc extends pe {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  navigation = new Ei(this);
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${dt}` };
  }
  setConfig(e) {
    st(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return O(t) ? t : {};
  }
  updateConfig(e) {
    try {
      st(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, Si(this, e), !0;
  }
  updateMachine(e, t, n) {
    const s = { ...this.machine(e) };
    if (n === void 0 ? delete s[t] : s[t] = n, qt.some((a) => a === t) && Array.isArray(s.detected_sources)) {
      const a = s.detected_sources.filter((r) => r !== t);
      a.length ? s.detected_sources = a : delete s.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: s });
  }
  updateDevice(e, t) {
    const { preset: n } = mn(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: Ba(this.machine(e), t, n) });
  }
  updateSource(e, t, n, s) {
    const a = this.machine(e)[t], r = typeof s == "string" && s.trim() ? n === "attribute" ? s : s.trim() : void 0;
    if (n === "entity" && (!r || !O(a))) {
      const c = r && t === "remaining" && a === void 0 ? { entity: r, format: "auto" } : r;
      this.updateMachine(e, t, c);
      return;
    }
    const o = O(a) ? { ...a } : { entity: Pe(a) };
    r === void 0 ? delete o[n] : Object.assign(o, { [n]: r }), this.updateMachine(e, t, o);
  }
  selector(e, t, n, s, a) {
    return zi(this.hass, e, t, n, s, a);
  }
  scopeToggle(e, t, n) {
    return p`
      <label class="scope">
        <input type="checkbox" .checked=${t.has(e)} @change=${(s) => {
      s.currentTarget.checked ? t.add(e) : t.delete(e), this.requestUpdate();
    }}>
        ${n}
      </label>
    `;
  }
  devicePicker(e, t, n) {
    const a = (n ? [.../* @__PURE__ */ new Set([...t, n])] : t).map((o) => {
      const c = z(this.hass?.devices, o);
      return { value: o, label: c?.name_by_user || c?.name || c?.model || o };
    }), r = this.allDevices.has(e) ? { device: {} } : { select: { options: a, mode: "dropdown" } };
    return this.selector(
      "device",
      Is[e],
      r,
      n,
      (o) => this.updateDevice(e, typeof o == "string" && o ? o : void 0)
    );
  }
  sourcePicker(e, t, n, s) {
    const a = n[t], r = Pe(a), o = t === "door" ? { filter: [{ domain: [.../* @__PURE__ */ new Set(["binary_sensor", ...r ? [r.split(".")[0]] : []])] }] } : {}, c = this.allEntities.has(e) ? o : { include_entities: r ? [.../* @__PURE__ */ new Set([...s, r])] : s }, l = z(this.hass?.states, r);
    return p`${this.selector(
      t,
      Gi[t],
      { entity: c },
      r,
      (u) => this.updateSource(e, t, "entity", u)
    )}
      ${r && this.hass?.states && (!l || ["unavailable", "unknown"].includes(l.state)) ? p`<small>Source indisponible · ${r}</small>` : f}`;
  }
  machineDevice(e, t) {
    const n = this.machine(e), s = typeof n.device == "string" ? n.device : void 0, a = mi(this.hass, e, s);
    return p`<div class="noctis-source" data-machine-device=${e}>
      ${this.devicePicker(e, a.devices, s)}
      ${!s && t ? p`<small data-auto-device=${e}>Détecté automatiquement ·
        ${z(this.hass?.devices, t)?.name_by_user || z(this.hass?.devices, t)?.name || t}
      </small>` : f}
      ${s && this.hass?.devices && !z(this.hass.devices, s) ? p`<small>Appareil indisponible · ${s}</small>` : f}
    </div>`;
  }
  stateField(e, t, n) {
    const s = n[t], a = Array.isArray(s) ? s.join(`
`) : "";
    return p`
      <label class="mapping">
        <span>${hi[t]}</span>
        <textarea rows="1" data-state=${t} .value=${a} @change=${(r) => {
      const o = r.currentTarget, c = o.value.split(`
`).map((d) => d.trim()).filter(Boolean), l = this.machine(e).states, u = { ...O(l) ? l : un };
      c.length ? u[t] = c : delete u[t], this.updateMachine(e, "states", u) || (o.value = a);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e, t, n) {
    const s = this.machine(e), a = typeof s.device == "string" ? s.device : void 0, r = mi(this.hass, e, a ?? n), { preset: o, ambiguous: c } = mn(this.hass, e, a ?? n), l = (x) => x !== "unload" || Wa(s), u = c.filter((x) => !s[x] && l(x)), d = (x) => {
      const k = n && !s[x] && l(x) || Array.isArray(s.detected_sources) && s.detected_sources.includes(x) ? Pe(s[x]) ?? Pe(o[x]) : void 0;
      return p`<div class="noctis-source">
        ${this.sourcePicker(e, x, s, r.entities(x))}
        ${k ? p`<small data-auto-source=${x}>Détecté automatiquement ·
          ${z(this.hass?.states, k)?.attributes.friendly_name ?? k}</small>` : f}
      </div>`;
    }, h = s.remaining, m = Pe(h), b = O(h) ? h.format ?? "minutes" : "minutes", g = b === "auto" && m ? Pt(this.hass, {
      entity: m,
      attribute: O(h) && typeof h.attribute == "string" ? h.attribute.trim() : void 0
    }) : b, y = Pe(s.phase), v = z(this.hass?.states, y)?.attributes.friendly_name, $ = ["status", ...jc].filter((x) => (x !== "unload" || t === "signal") && Pe(s[x]));
    return p`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${ln[e]}</summary>
        <div class="fields">
          ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils dans l’accueil")}
          ${!a && n ? p`<button type="button" class="complete" @click=${() => this.updateDevice(e, n)}>
            Conserver l’appareil détecté</button>` : f}
          ${!a && !n && this.config.automatic_sources === !0 && r.devices.length ? p`<small>Aucun appareil affecté automatiquement. Choisissez l’appareil dans l’accueil.</small>` : f}
          ${a && qt.some((x) => o[x] && !s[x] && l(x)) ? p`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, a)}>Compléter les sources</button>
          ` : f}
          ${d("status")}
          ${d("remaining")}
          ${y || m ? p`
            <div class="summary">
              ${y ? p`<p>Phase du cycle · ${typeof v == "string" ? v : y}</p>` : f}
              ${m ? p`<p>${g ? `Format du temps restant · ${dn[g]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : f}
            </div>
          ` : f}
          ${u.length ? p`<p>Plusieurs sources possibles pour ${u.map((x) => Gi[x].toLowerCase()).join(", ")}.</p>` : f}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${d("phase")}
              ${t === "signal" ? d("unload") : f}
              ${t === "door" ? p`
                ${d("door")}
                <p>Le passage de porte fermée à ouverte après la fin du cycle sert de signal de vidage.</p>
              ` : f}
              ${d("estimated_end")}
              ${m ? this.selector(
      "format",
      "Format du temps restant",
      yt(dn),
      b,
      (x) => this.updateSource(e, "remaining", "format", x)
    ) : f}
              ${$.map((x) => {
      const k = s[x];
      return p`
                  <label class="attribute">
                    <span>Attribut · ${Gi[x]}</span>
                    <input type="text" data-field=${`attribute-${x}`}
                      .value=${O(k) ? k.attribute ?? "" : ""}
                      @input=${(w) => this.updateSource(e, x, "attribute", w.currentTarget.value)}>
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
    const { washer: e, dryer: t, background: n } = st(this.config), s = this.config.automatic_sources === !0 ? Va(this.hass, this.config) : { washer: void 0, dryer: void 0 }, a = ["washer", "dryer"];
    return p`${this.error ? p`<p class="error" role="alert">${this.error}</p>` : f}
    ${this.navigation.render({
      essentials: p`${a.map((r) => this.machineDevice(r, s[r]))}`,
      sources: { summary: "Détection, cycles et contacts de porte", fields: p`
        <label class="source-option"><input type="checkbox" .checked=${this.config.automatic_sources === !0}
          @change=${(r) => this.updateConfig({
        ...this.config,
        automatic_sources: r.currentTarget.checked
      })}> Détecter automatiquement les sources</label>
        ${this.machineFields("washer", e.unloadMode, s.washer)}
        ${this.machineFields("dryer", t.unloadMode, s.dryer)}` },
      appearance: p`
            ${this.selector("background", "Fond", yt(Da), n, (r) => {
        const o = { ...this.config, background: r ?? "none" };
        delete o.show_background, this.updateConfig(o);
      })}
            ${Mi(this.config, (r, o) => {
        const c = { ...this.config };
        o === void 0 ? delete c[r] : c[r] = o, this.updateConfig(c);
      })}
            ${this.selector(
        "finish",
        "Finition des machines",
        yt(ja),
        this.config.finish ?? "dark",
        (r) => this.updateConfig({ ...this.config, finish: r ?? "dark" })
      )}`,
      display: p`
            ${this.selector(
        "info_position",
        "Position des informations",
        yt(Pa),
        this.config.info_position ?? "auto",
        (r) => this.updateConfig({ ...this.config, info_position: r ?? "auto" })
      )}
            ${this.selector(
        "ready_label",
        "Libellé au repos",
        { text: { placeholder: hi.ready } },
        typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
        (r) => {
          const o = { ...this.config };
          typeof r == "string" && r.trim() ? o.ready_label = r : delete o.ready_label, this.updateConfig(o);
        }
      )}
            ${Object.entries(Ia).map(([r, o]) => p`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[r] !== !1}
                  @change=${(c) => this.updateConfig({ ...this.config, [r]: c.currentTarget.checked })}>
                ${o}
              </label>
            `)}`,
      actions: { summary: "Suivi de vidage après le cycle", fields: p`
        ${a.map((r) => p`<div data-machine-action=${r}>${this.selector(
        "unload_mode",
        `Suivi du vidage · ${Is[r]}`,
        yt(Ra),
        r === "washer" ? e.unloadMode : t.unloadMode,
        (o) => this.updateMachine(r, "unload_mode", o ?? "none")
      )}</div>`)}` },
      advanced: { summary: "Correspondances avec les états bruts", fields: p`
        ${a.map((r) => {
        const o = this.machine(r).states;
        return p`<details class="states" data-machine-states=${r}>
            <summary>${`Correspondances des états · ${ln[r]}`}</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${Fn.map((c) => this.stateField(r, c, O(o) ? o : un))}
            </div>
          </details>`;
      })}
      ` }
    })}`;
  }
  static styles = [Ti, ee`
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
const Xe = {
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
function fn(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function gi(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function Fc(i, e = []) {
  return Xe[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: gi(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: gi(i, n) }
  }] : []);
}
function bi(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function Lc(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!O(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !bi(e.mask, !0) || e.layer !== void 0 && !bi(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Hc(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((r) => Number.isInteger(r) && r >= 0 && r <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((r) => Math.round(r * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [r, o] = s, c = 1 - r - o, l = [3.2406 * r - 1.5372 * o - 0.4986 * c, -0.9689 * r + 1.8758 * o + 0.0415 * c, 0.0557 * r - 0.204 * o + 1.057 * c], u = Math.max(...l);
    if (u > 0) return `rgb(${l.map((d) => Math.round(255 * Math.max(0, d / u) ** (1 / 2.2))).join(",")})`;
  }
  const a = i.color_temp_kelvin;
  if (typeof a == "number" && Number.isFinite(a) && a > 0) {
    const r = Math.max(0, Math.min(1, (a - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + r * 119)},${Math.round(52 + r * 203)})`;
  }
  return e;
}
function Vt(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const a = e.attributes, r = Array.isArray(a.supported_color_modes) ? a.supported_color_modes : [a.color_mode], o = r.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), c = a.brightness, l = o && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, u = r.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: s * l, color: i.dynamic && u ? Hc(a, t) : t };
}
function Uc(i, e) {
  const t = new Set(i.map((c) => c.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (c) => {
    const l = z(n, c)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((u) => typeof u == "string") : [];
  }, a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
  function o(c) {
    const l = a.get(c);
    if (l) return l;
    const u = [c], d = new Set(u), h = /* @__PURE__ */ new Set();
    for (; u.length; ) {
      const b = u.pop(), g = s(b);
      g.length || h.add(b);
      for (const y of g)
        d.has(y) || (d.add(y), u.push(y));
    }
    d.delete(c);
    const m = { seen: d, leaves: h };
    return a.set(c, m), m;
  }
  return i.map((c) => {
    const l = z(n, c.entity);
    if (l?.state !== "on" || !s(c.entity).length) return Vt(c, l);
    const { seen: u, leaves: d } = o(c.entity), h = new Set(d);
    for (const b of u)
      if (t.has(b))
        for (const g of o(b).leaves) h.delete(g);
    for (const b of h)
      r.has(b) ? h.delete(b) : r.add(b);
    if (h.size === d.size) return Vt(c, l);
    let m = Vt(c);
    for (const b of h) {
      const g = Vt(c, z(n, b));
      g.power > m.power && (m = g);
    }
    return m;
  });
}
function q(i, e, t, n, s, a = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${a}"/>`;
}
const Y = "#101426", oe = "url(#oak)", ue = "url(#cloth)", gn = "url(#sky)", vi = (i) => q(i, 312, 10, 82, Y), Ds = vi(352) + vi(676) + q(335, 299, 369, 17, oe), Ps = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', js = (i) => q(i, 253, 77, 60, ue, 14), Je = (i) => vi(i + 5) + vi(i + 86) + q(i, 259, 100, 79, ue, 22), Wc = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + q(128, 306, 74, 87, oe, 21), Bc = q(385, 0, 3, 104, Y) + q(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Y}"/>`, Zi = Array.from({ length: 5 }, (i, e) => q(300 + e * 58, 130, 56, 160, ue)).join(""), Gt = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Y}" stroke="#637189" stroke-width="8"/>`, Vc = [0, 1, 2].map((i) => q(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, oe) + q(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Y)).join(""), At = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", q(302, 228, 400, 149, ue, 34) + js(343) + js(580) + q(282, 293, 445, 83, Y, 24) + q(329, 309, 351, 35, ue, 13) + q(449, 363, 83, 55, Y) + q(382, 355, 214, 15, oe, 8)],
  cuisine: ["Cuisine", Zi + q(276, 54, 347, 127, oe) + q(280, 181, 339, 4, "#ffcb81") + Ps + q(245, 274, 482, 112, oe) + q(230, 268, 510, 13, "#bdb7b7") + q(325, 293, 126, 87, Y) + q(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Je(305) + Je(588) + Ds + Je(394) + q(485, 239, 42, 60, oe, 20) + q(496, 224, 19, 25, oe)],
  chambre: ["Chambre", q(264, 188, 358, 183, oe, 34) + q(280, 235, 152, 74, "#e1c4ab", 24) + q(447, 235, 151, 74, "#bcaeae", 24) + q(245, 286, 479, 109, ue, 27) + q(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", Ds + q(511, 233, 19, 68, Y) + q(411, 147, 222, 130, Y, 9) + q(417, 153, 210, 115, gn) + Je(379) + q(368, 227, 122, 98, ue, 19)],
  bains: ["Salle de bains", Zi + Ps + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${ue}"/>` + q(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Zi + q(349, 203, 117, 139, "#c2cad4", 14) + q(389, 311, 98, 79, ue, 10) + q(353, 283, 229, 77, "#a4adbf", 38) + q(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", q(288, 187, 403, 202, ue) + q(271, 171, 437, 22, oe) + Gt(391, 300) + Gt(586, 300) + q(299, 201, 380, 22, Y) + q(479, 111, 77, 60, ue, 14)],
  garage: ["Garage", q(232, 56, 493, 335, Y) + Array.from({ length: 6 }, (i, e) => q(240, 65 + e * 50, 478, 47, ue)).join("") + Gt(357, 345) + Gt(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + q(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", q(311, 48, 203, 342, oe) + q(470, 211, 31, 8, "#f4c985") + q(536, 306, 159, 82, Y) + q(523, 291, 184, 20, oe)],
  couloir: ["Couloir", Vc + q(398, 125, 125, 195, gn) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", q(0, 247, 800, 9, Y) + Array.from({ length: 10 }, (i, e) => q(20 + e * 80, 251, 5, 120, Y)).join("") + Je(290) + Je(579) + q(470, 304, 10, 95, Y) + q(409, 299, 134, 11, oe)]
}, Rs = /* @__PURE__ */ new Map();
function bn(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = Rs.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (a, r) => q(r * 47, 154 + r * 73 % 107, 49, 225, "#303653") + q(r * 47 + 13, 184 + r * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${q(0, 0, 800, 450, gn)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : q(-117, -240, 635, 611, "url(#wall)") + q(532, 0, 10, 375, Y) + q(738, 0, 14, 375, Y)}
    ${q(0, 368, 800, 83, Y)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${Wc}${At[i][1]}${Bc}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return Rs.set(i, s), s;
}
function Ga(i, e = !1) {
  if (bi(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function Gc(i) {
  if (i === void 0) return;
  if (!O(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(At, i.scene) || i.url !== void 0) || i.url !== void 0 && !Ga(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(Xe, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${fn(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Lc(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function Zc(i, e) {
  const t = i.cozy ? gi(i.cozy) : i.scene ? bn(i.scene) : i.url;
  if (!t) return f;
  const n = i.x ?? 50, s = i.y ?? 50;
  return Tt(t, p`<div class="scene" aria-hidden="true" style=${B({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${B({
    left: `${n}%`,
    top: `${s}%`,
    transformOrigin: `${n}% ${s}%`,
    transform: `translate(${-n}%,${-s}%) scale(${(i.zoom ?? 100) / 100})`,
    opacity: String((i.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(a) => {
    const r = a.currentTarget, o = r.parentElement;
    r.naturalHeight && o && (o.style.setProperty("--ratio", String(r.naturalWidth / r.naturalHeight)), o.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((a, r) => {
    const o = e[r], c = a.mask ?? a.layer, l = c ? `url("${c}")` : void 0;
    return p`<div class="emitter" data-kind=${a.layer ? "layer" : a.mask ? "mask" : "halo"}
          style=${B({
      left: `${a.x}%`,
      top: `${a.y}%`,
      width: `${a.extent}%`,
      height: `${a.extent}%`,
      transform: c ? `translate(-${a.anchor_x ?? 50}%,-${a.anchor_y ?? 50}%)` : void 0,
      color: o.color,
      opacity: String(o.power),
      maskImage: a.mask ? l : void 0,
      backgroundImage: a.layer ? l : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const Jc = ee`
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
`, Kc = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, Yc = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function V(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function me(i) {
  return V(i) && i?.mode !== "console";
}
function Za(i, e) {
  if (!O(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Kc, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(Yc, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const He = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Ja = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Ka = {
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
}, xe = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function at(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function rt(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Xc(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, a, r] of [
    [e, Ja, fe, "Éclairages"],
    [t, Ka, xe, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!O(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (o) => n[o] !== void 0 && typeof n[o] != "boolean"
      )) throw new Error(`Réglages invalides : ${r}.`);
      if (n.readings !== void 0) {
        if (!O(n.readings)) throw new Error(`Réglages d’affichage invalides : ${r}.`);
        for (const [o, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(a, o)) throw new Error(`Information inconnue : ${o}.`);
          Za(c, o);
        }
      }
    }
  if (O(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !rt("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !rt("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (O(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !rt("climate", t.entity) || t.modes !== void 0 && (!O(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(He, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const It = "noctis-room-card", Fs = `custom:${It}`, vn = "noctis-room-card-editor", he = [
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
], Ya = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Xa = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, Qa = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, er = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, Dt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, Qc = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, Qe = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Dt.garage
};
function Ln(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const et = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, el = he.filter((i) => "coverClasses" in i);
function tr(i) {
  return el.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function yn(i) {
  return i === "doors" || i === "windows";
}
const Ls = Object.keys(et);
function $n(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...Ls.slice(0, -2), "lighting", "climate"] : Ls;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function tt(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function it(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const wn = "auto", tl = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function jt(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function ir(i) {
  if (!O(i) || i.type !== Fs)
    throw new Error(`Type de carte attendu : ${Fs}.`);
  if (Oo(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const t of ["name", "area", "area_icon", "ambient_device"])
    if (i[t] != null && typeof i[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(Ya, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const t of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...he.map(({ field: n }) => n)])
    if (i[t] !== void 0 && typeof i[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!O(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const t of he) {
      const n = i.metrics[t.key];
      if (n === void 0) continue;
      if (!O(n)) throw new Error(`Réglages invalides : ${t.label}.`);
      if (Za(n, t.label), n.opening_icon !== void 0 && (t.key !== "doors" && t.key !== "windows" || typeof n.opening_icon != "string" || !Object.hasOwn(Dt, n.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${t.label}.`);
      if (n.opening_visibility !== void 0 && (!("coverClasses" in t) || typeof n.opening_visibility != "string" || !Object.hasOwn(Qc, n.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${t.label}.`);
      if (n.active_only !== void 0 && (t.key !== "presence" || typeof n.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (n.show_trend !== void 0 && (t.key !== "temperature" || typeof n.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${t.label}.`);
      if (nr(t) && n.precision !== void 0 && (typeof n.precision != "number" || !Number.isInteger(n.precision) || n.precision < 0 || n.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const s = n.entities;
      if (s !== void 0 && (!Array.isArray(s) || t.domain === "sensor" && s.length > 1 || s.some((a) => typeof a != "string" || !tl.test(a) || !jt(t, a))))
        throw new Error(`Sélection d’entités invalide : ${t.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!O(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const t = /* @__PURE__ */ new Set();
      for (const n of e.items) {
        if (!O(n) || !Ln(n.entity) || t.has(n.entity) || n.type !== void 0 && (typeof n.type != "string" || n.type !== "auto" && n.type !== "custom" && !Object.hasOwn(Qe, n.type)) || n.visibility !== void 0 && n.visibility !== "always" && n.visibility !== "open" || n.legacy_group !== void 0 && n.legacy_group !== "doors" && n.legacy_group !== "windows" || [n.icon, n.open_icon].some((s) => s !== void 0 && typeof s != "string"))
          throw new Error("Ouverture invalide ou en double.");
        t.add(n.entity);
      }
    }
  }
  if (Xc(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((t) => typeof t != "string" || !Object.hasOwn(et, t)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(Xa, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(Qa, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(er, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (Gc(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
}
function il(i) {
  ir(i);
  const e = { ...i };
  e.history?.style === "wave" && (e.history = { ...e.history, style: "fine" });
  const t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), i.name == null && delete e.name, i.area == null && delete e.area, i.area_icon == null && delete e.area_icon, e;
}
function nr(i) {
  return i.key === "temperature";
}
function nl(i) {
  return he.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return ei(i, e) && V(t) && t?.opening_visibility !== "hidden";
  });
}
function Hs(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function ei(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const sr = /* @__PURE__ */ Symbol.for(""), sl = (i) => {
  if (i?.r === sr) return i?._$litStatic$;
}, Us = (i, ...e) => ({ _$litStatic$: e.reduce((t, n, s) => t + ((a) => {
  if (a._$litStatic$ !== void 0) return a._$litStatic$;
  throw Error(`Value passed to 'literal' function must be a 'literal' result: ${a}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`);
})(n) + i[s + 1], i[0]), r: sr }), Ws = /* @__PURE__ */ new Map(), al = (i) => (e, ...t) => {
  const n = t.length;
  let s, a;
  const r = [], o = [];
  let c, l = 0, u = !1;
  for (; l < n; ) {
    for (c = e[l]; l < n && (a = t[l], (s = sl(a)) !== void 0); ) c += s + e[++l], u = !0;
    l !== n && o.push(a), r.push(c), l++;
  }
  if (l === n && r.push(e[n]), u) {
    const d = r.join("$$lit$$");
    (e = Ws.get(d)) === void 0 && (r.raw = r, Ws.set(d, e = r)), t = o;
  }
  return i(e, ...t);
}, rl = al(p);
const Bs = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) n.set(i[s], s);
  return n;
}, ot = _i(class extends ki {
  constructor(i) {
    if (super(i), i.type !== Ee.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const s = [], a = [];
    let r = 0;
    for (const o of i) s[r] = n ? n(o, r) : r, a[r] = t(o, r), r++;
    return { values: a, keys: s };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const s = Vr(i), { values: a, keys: r } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = r, a;
    const o = this.ut ??= [], c = [];
    let l, u, d = 0, h = s.length - 1, m = 0, b = a.length - 1;
    for (; d <= h && m <= b; ) if (s[d] === null) d++;
    else if (s[h] === null) h--;
    else if (o[d] === r[m]) c[m] = De(s[d], a[m]), d++, m++;
    else if (o[h] === r[b]) c[b] = De(s[h], a[b]), h--, b--;
    else if (o[d] === r[b]) c[b] = De(s[d], a[b]), ft(i, c[b + 1], s[d]), d++, b--;
    else if (o[h] === r[m]) c[m] = De(s[h], a[m]), ft(i, s[d], s[h]), h--, m++;
    else if (l === void 0 && (l = Bs(r, m, b), u = Bs(o, d, h)), l.has(o[d])) if (l.has(o[h])) {
      const g = u.get(r[m]), y = g !== void 0 ? s[g] : null;
      if (y === null) {
        const v = ft(i, s[d]);
        De(v, a[m]), c[m] = v;
      } else c[m] = De(y, a[m]), ft(i, s[d], y), s[g] = null;
      m++;
    } else Ii(s[h]), h--;
    else Ii(s[d]), d++;
    for (; m <= b; ) {
      const g = ft(i, c[b + 1]);
      De(g, a[m]), c[m++] = g;
    }
    for (; d <= h; ) {
      const g = s[d++];
      g !== null && Ii(g);
    }
    return this.ut = r, On(i, c), re;
  }
});
function ol(i) {
  return i >= 225 && i < 410;
}
function Hn(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const ar = 54;
function cl(i, e, t, n = 56, s = 8) {
  const a = (c) => Math.max(2, Math.round((c + s) / (n + s))) * (n + s) - s, r = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: a(r ? (i - Hn(i)) / e : i / e + (t === "overlay" ? 0 : ar)), side: r };
}
function Vs(i, e, t, n) {
  const { width: s, height: a } = i, r = s >= 148 && a >= 100 && (e === "side" || e === "auto" && a > s * 1.35), o = n && (e === "overlay" || !r && a < 114), c = r ? Hn(s) : s, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, a) - 44) / 2))), u = Math.max(0, c - 2 * l), d = 47, h = !r && !n, m = r ? Math.floor((a - 2 * l + 3) / d) : Math.max(1, Math.min(2, Math.floor((a * (n ? 0.4 : 1) - (h ? 0 : 2 * l) + 3) / d))), b = t.reduce((A, C) => A + (C.preferred ?? C.width) + 3, -3), g = !r && !n && m > 1 && ol(s) && t.length > 1 && b > u, y = /* @__PURE__ */ new Map(), v = () => {
    const A = [[]];
    let C = u;
    for (const { key: E } of t) {
      const N = y.get(E);
      if (N === void 0) continue;
      const I = A.at(-1);
      (C < N || r && I.length || g && I[0] === "title") && (A.push([]), C = u), A.at(-1).push(E), C -= N + 3;
    }
    return A;
  }, $ = [...t].sort((A, C) => A.priority - C.priority);
  for (const { key: A, minimum: C } of $)
    A !== "more" && C > u || (y.set(A, Math.min(C, u)), v().length > m && y.delete(A));
  const x = v().length;
  for (const { key: A, width: C, alternatives: E } of $) {
    const N = y.get(A);
    if (N !== void 0) {
      for (const I of E ?? [C])
        if (!(I > u)) {
          if (y.set(A, I), v().length <= x) break;
          y.set(A, N);
        }
    }
  }
  const k = $.find((A) => A.fallback);
  !y.size && k && u > 0 && y.set(k.key, u);
  const w = y.size ? v() : [], M = w.length * d - 3, _ = h ? Math.max(0, Math.min(l, Math.floor((a - M) / 2))) : l, S = w.length ? r ? c : Math.min(a, M + _ * 2) : 0;
  return { rows: w, widths: y, side: r, overlay: o, padding: l, blockPadding: _, size: S };
}
const ll = ee`
  .art { position:absolute; inset:0 }
  :is(.content,.band) { ${Na} }
  :host([noctis-light-theme]) :is(.content,.band:not([data-immersive]),.band[data-faint-background]) {
    ${qa}
  }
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
  .measure-strip[data-band] [data-probe-metric=show_temperature] .value { font-size:16px }
  .band [data-metric=show_temperature] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_temperature][data-emphasis] .value { font-size:18.4px; font-weight:650 }
  .band [data-metric=show_humidity] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_humidity][data-emphasis] .value { font-size:15.12px }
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
`, Q = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function dl({ width: i, height: e }, t, n, s, a) {
  const { padding: r, gap: o, titleHeight: c, areaHeight: l, metricHeight: u } = Q, d = i - 2 * r, h = e - 2 * r, m = Math.max(0, Math.floor((h + o) / (u + o))), b = n === "vertical" || n === "manual", g = (v) => {
    const $ = (d - (v - 1) * o) / v, x = t.flatMap(({ widths: E }, N) => {
      const I = E.findIndex((j) => j <= $);
      return I < 0 ? [] : [{ index: N, variant: I }];
    }).slice(0, v * m), k = Math.min(v, Math.max(1, x.length)), w = Math.ceil(x.length / k);
    let M = h - w * u - Math.max(0, w - 1) * o;
    const _ = c + (x.length ? o : 0), S = s && d >= 28 && M >= _;
    S && (M -= _);
    const A = l + (S || x.length ? o : 0), C = a && d >= 28 && M >= A;
    return {
      columns: k,
      visible: x,
      showTitle: S,
      showArea: C,
      degradation: x.reduce((E, { variant: N }) => E + N, 0)
    };
  };
  let y = g(1);
  for (let v = 2; v <= t.length; v++) {
    const $ = g(v), x = $.visible.length - y.visible.length, k = Number($.showTitle) - Number(y.showTitle), w = ($.columns - y.columns) * (b ? -1 : 1), M = y.degradation - $.degradation;
    (x || k || (n === "auto" ? M || w : w || M) || Number($.showArea) - Number(y.showArea)) > 0 && (y = $);
  }
  return y;
}
function we(i, e = !1, t = "", n = !1, s) {
  const a = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/), r = i.value ? p`<bdi class="value">${a ? p`${a[1]}<span class="measure-unit">${a[2]}</span>` : i.value}</bdi>` : f;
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
    ${s && i.value ? p`<span class="value-with-trend">${r}${s}</span>` : r}
    ${i.kind === "icon" && !i.value ? s : f}
  `;
}
function yi(i, e, t, n = !1) {
  const s = t?.content ?? "text", a = t?.mode === "console" ? "full" : t?.mode ?? "auto", r = { icon: e.icon, statusIcon: e.statusIcon };
  if (!V(t)) return [];
  if (a === "symbol") return [{ kind: "icon", ...r }];
  if (a === "value")
    return Ji(e, n);
  if (a === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const d = Ji(e, n);
      return [...d.map((h) => ({ ...h, ...r })), ...d];
    }
    return [{ kind: "icon", ...r }];
  }
  const o = [], c = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && a !== "compact" && o.push({ ...c, ...r }), a === "full" && o.push(c), s === "both" && o.push({ ...l, ...r }), a === "auto" && o.push(c), o.push(l);
  const u = Ji(e, n);
  return s === "both" && i.domain === "sensor" && o.push(...u.map((d) => ({ ...d, ...r }))), o.push(...u), s === "both" && i.domain !== "sensor" && o.push({ kind: "icon", ...r }), o;
}
function Ji(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const Gs = /* @__PURE__ */ new WeakMap();
function Rt(i, e) {
  const t = i?.entities;
  if (!t || !e || !z(i.areas, e)) return [];
  let n = Gs.get(t);
  if (!n || n.devices !== i.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const a of Object.keys(t).sort()) {
      const r = t[a];
      if (!r || r.hidden || r.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(a)) continue;
      const o = r.area_id || z(i.devices, r.device_id)?.area_id;
      if (!o) continue;
      const c = s.get(o);
      c ? c.push(a) : s.set(o, [a]);
    }
    n = { devices: i.devices, ids: s }, Gs.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function ti(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of Rt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = z(i?.states, n), a = s?.attributes.device_class;
    typeof a == "string" && a ? t.set(n, a) : G(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function ul(i, e, t) {
  return jt(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function rr(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && jt(i, t));
}
function Ni(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!ul(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function $i(i, e, t) {
  const n = Rt(i, e).filter((a) => a.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = z(i?.states, n[0]);
  return s && Ni(t, n[0], s) ? n : [];
}
function xn(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && jt(i, t) ? t : void 0;
}
function Zt(i, e, t) {
  const n = new Set(Rt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, a]) => {
    if (!a || !(typeof e != "string" ? jt(e, s) : e === "opening" ? Ln(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const r = a.attributes.friendly_name;
    return [{
      id: s,
      label: typeof r == "string" && r !== s ? `${r} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? or(i, s, a) : Ni(e, s, a)
    }];
  }).sort((s, a) => Number(a.local) - Number(s.local) || s.label.localeCompare(a.label));
}
const Zs = /* @__PURE__ */ new WeakMap();
function or(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (Zs.get(n) ?? /* @__PURE__ */ new Set());
  return t && Ni("opening", e, t) ? (s && n && (s.add(e), Zs.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || G(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function cr(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (tr(e).length) return [];
  const t = lr(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function lr(i, e) {
  return Rt(i, e).filter((t) => Ln(t) && or(i, t, z(i?.states, t)));
}
function dr(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function hl(i, e, t) {
  const n = G(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? dr(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function ur(i, e) {
  const t = G(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function pl(i, e) {
  const t = z(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? ur(e.entity, t) : void 0, a = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", r = t?.attributes.device_class, o = r === "window" ? Qe.window : r === "garage" || r === "garage_door" ? Qe.garage : Qe.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? Qe[e.type] : o, l = a === "unknown" ? "mdi:help-circle-outline" : a === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[a] : a === "open" && e.open_icon?.trim() || e.icon?.trim() || o[a], u = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, d = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[a];
  return { status: a, icon: l, label: u, description: d };
}
function _n(i, e, t, n, s, a) {
  const r = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, o = i?.connected !== !1, c = t?.entities ?? Array.from(s).filter(([x, k]) => {
    if (k === void 0) return !1;
    const w = z(i?.states, x);
    return w && Ni(e, x, w);
  }).map(([x]) => x), l = xn(e, n), u = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), d = u.map((x) => z(i?.states, x)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [x, k] of d.entries()) {
      const w = hl(i, k, nr(e) ? t?.precision ?? 1 : void 0);
      if (w !== void 0)
        return a?.push(u[x]), o ? { value: w, compactValue: w, icon: h || e.icon, unavailable: !1 } : r;
    }
    return u.length && a?.push(u[0]), r;
  }
  const m = u.map((x, k) => ur(x, d[k]));
  a?.push(...u);
  const b = m.includes(!0), g = "coverClasses" in e, y = t?.opening_icon ? Dt[t.opening_icon] : void 0, v = !t?.entities && !l && rr(e, s);
  if (!o || !b && (v || !m.length || m.includes(void 0))) {
    const x = g && !v && o && d.length > 0 && d.every((M) => M && M.state !== "unavailable"), k = g ? {
      ...r,
      opening: x ? "unknown" : "unavailable",
      ...x ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : r, w = y?.closed ?? h;
    return w ? { ...k, icon: w, statusIcon: k.icon } : k;
  }
  const $ = b ? y?.open ?? e.icon : y?.closed ?? e.inactiveIcon;
  return {
    value: b ? e.active : e.inactive,
    compactValue: b ? e.compactActive : e.compactInactive,
    icon: y ? $ : h || $,
    statusIcon: !y && h ? $ : void 0,
    unavailable: !1,
    active: b,
    opening: g ? b ? "open" : "closed" : void 0
  };
}
function Re(i, e, t, n, s = n, a) {
  if (!V(t)) return;
  const r = t?.icon?.trim(), o = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: s,
    icon: r || a || e.icon,
    statusIcon: r ? a : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (r || e === xe.mode ? "both" : "text") }, [u] = yi(o, c, l), [d] = !t?.mode || t.mode === "auto" ? yi(o, c, { ...l, mode: "compact" }) : [u], h = e === xe.mode ? "mode" : e === xe.target_temperature ? "setpoint" : e === xe.current_temperature ? "equipment-temperature" : e === fe.power ? "power" : e === fe.brightness ? "brightness" : e === fe.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: me(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${o.label} : ${n}`,
    normal: u,
    narrow: d,
    powerIcon: e === fe.power && !r && !t?.content && (!t?.mode || t.mode === "auto") ? a : void 0
  });
}
const ml = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Un = ["hs", "xy", "rgb", "rgbw", "rgbww"], Jt = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, fl = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function hr(i) {
  return z(fl, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function ie(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function pr(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function mr(i, e, t, n, s, a) {
  const r = ie(n), o = ie(s);
  if (r === void 0 || o === void 0 || o < r) return;
  const c = ie(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= r && c <= o ? c : void 0, min: r, max: o, step: a };
}
function kn(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function Js(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function gl(i, e) {
  const t = String(i.attributes.color_mode), n = kn(e), s = kn(i.attributes.rgb_color);
  if (i.state !== "on" || !Un.includes(t) || !n || !s) return !1;
  const a = t === "hs" || t === "xy", r = (l) => a ? Math.max(...l) / 255 : 1, o = r(s), c = r(n);
  return o > 0 && c > 0 && s.every(
    (l, u) => Math.abs(l / o - n[u] / c) <= 2
  );
}
function bl(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(He, i) ? He[i] : i;
}
function Wn(i, e, t) {
  const n = t.global_entity, s = $i(i, e, "light").filter((r) => r !== n), a = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((r) => r !== n && rt("light", r)).map((r) => ({ id: r, global: !1 }));
  return rt("light", n) && a.unshift({ id: n, global: !0 }), a;
}
function fr(i) {
  const e = pr(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => ml.includes(t)),
      show_color: e.some((t) => Un.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function gr(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? pr(i.attributes.hvac_modes) : void 0, t = ie(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(Jt.targetTemperature),
    range: n(Jt.targetRange),
    on: n(Jt.turnOn),
    off: n(Jt.turnOff)
  };
}
function vl(i, e, t) {
  const n = e.attributes, s = fr(e), a = e.state === "on", r = a ? "Allumé" : "Éteint", o = i.readings?.power;
  if (V(o) && (t.power = a ? "on" : "off"), t.compactIcon = o?.icon && me(o) ? o.icon : a ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", a && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), Re(
    t,
    fe.power,
    o,
    r,
    r,
    a ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const c = V(o) ? [a ? "off" : "on"] : ["on", "off"];
    for (const l of c)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (u) => u.state === l
      });
  }
  if (s?.show_brightness) {
    const c = ie(n.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (me(i.readings?.brightness) && (t.compactValue = `${l}%`), Re(t, fe.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: V(i.readings?.brightness) ? l : void 0
      }],
      confirmed: (u, d) => u.state === "on" && typeof d.brightness_pct == "number" && Math.abs((ie(u.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const c = Un.includes(String(n.color_mode)) ? kn(n.rgb_color) : void 0;
    e.state === "on" && c && Re(t, fe.color, i.readings?.color, Js(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && V(i.readings?.color) ? Js(c) : void 0
      }],
      confirmed: (l, u) => gl(l, u.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? ie(n.color_temp_kelvin) : void 0, l = mr(
      "color_temp_kelvin",
      "Température de couleur (K)",
      V(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && Re(t, fe.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (u, d) => u.state === "on" && u.attributes.color_mode === "color_temp" && u.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function yl(i, e, t, n, s) {
  const a = n.attributes, r = at(e), o = gr(n), c = o.modes ?? [], l = o.range && (!o.single || n.state === "heat_cool" || ie(a.temperature) === void 0 && ie(a.target_temp_low) !== void 0 && ie(a.target_temp_high) !== void 0), u = o.single && n.state !== "heat_cool" && !l, d = typeof a.temperature_unit == "string" ? a.temperature_unit : i?.config?.unit_system?.temperature, h = (g) => {
    const y = ie(a[g]);
    return y === void 0 ? "Indisponible" : dr(i, y, t, d);
  }, m = e.show_mode !== !1 && V(e.readings?.mode), b = e.show_target_temperature !== !1 && V(e.readings?.target_temperature);
  if (m || e.display || r.explicit) {
    const g = bl(n.state), [y, v] = hr(n.state), $ = n.state !== "off" ? y : c.includes("heat_cool") || c.includes("cool") && c.includes("heat") ? "mdi:sun-snowflake" : c.includes("cool") ? "mdi:snowflake" : c.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: g, color: v }, s.compactIcon = e.readings?.mode?.icon || $, m && (s.mode = s.bandMode, Re(s, xe.mode, e.readings?.mode, g, g, $));
  }
  if (e.show_current_temperature !== !1 && Re(s, xe.current_temperature, e.readings?.current_temperature, h("current_temperature")), (b || r.band_targets) && (l || u)) {
    const g = r.explicit || e.display ? r.band_targets : me(e.readings?.target_temperature);
    g && n.state !== "off" && !l && ie(a.temperature) !== void 0 && (s.compactValue = h("temperature").replace(/\s/g, "")), g && n.state !== "off" && l && ie(a.target_temp_low) !== void 0 && ie(a.target_temp_high) !== void 0 && (s.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), b && Re(s, xe.target_temperature, e.readings?.target_temperature, l ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || n.state === "off") && o.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (g) => g.state !== "off"
  }), e.show_turn_off !== !1 && (o.off || c.includes("off"))) {
    const g = o.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: g ? "turn_off" : "set_hvac_mode",
      data: g ? void 0 : { hvac_mode: "off" },
      pressed: m ? n.state === "off" : void 0,
      confirmed: (y) => y.state === "off"
    });
  }
  for (const [g, y] of Object.entries(He))
    !c.includes(g) || e.modes?.[g] === !1 || s.commands.push({
      key: `mode_${g}`,
      label: y,
      service: "set_hvac_mode",
      data: { hvac_mode: g },
      pressed: m ? n.state === g : void 0,
      confirmed: (v) => v.state === g
    });
  if (e.show_setpoint !== !1 && (l || u)) {
    const g = ie(a.target_temp_step), v = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: $, label: x }) => mr(
      $,
      d ? `${x} (${d})` : x,
      b ? a[$] : void 0,
      a.min_temp,
      a.max_temp,
      g !== void 0 && g > 0 ? g : "any"
    ));
    v.every(($) => $ !== void 0) && s.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: v.map(($) => ({ ...$, unit: d })),
      mode: n.state,
      confirmed: ($, x) => $.state === n.state && v.every(({ key: k }) => Math.abs((ie($.attributes[k]) ?? 1 / 0) - Number(x[k])) < 1e-6)
    });
  }
}
function An(i, e, t = !1) {
  const n = [], s = (l, u, d = !1) => {
    const h = z(i?.states, u), m = i?.connected !== !1 && G(h) !== void 0 && (l !== "light" || h?.state === "on" || h?.state === "off"), b = h?.attributes.friendly_name, g = typeof b == "string" && b.trim() ? b : u, y = {
      id: u,
      domain: l,
      label: d ? `Éclairage global : ${g}` : g,
      available: m,
      readings: [],
      commands: []
    };
    m && h && (l === "light" && a && vl(a, h, y), l === "climate" && r && yl(i, r, e.metrics?.temperature?.precision ?? 1, h, y), (l === "light" ? a : r)?.enabled === !1 && (y.commands = [])), (!m || y.readings.length || y.commands.length || t && (d || l === "climate")) && n.push(y);
  }, { lighting: a, climate: r } = e;
  if (a && (a.enabled !== !1 || a.information) && Object.keys(fe).some((l) => a[`show_${l}`] !== !1 || V(a.readings?.[l])))
    for (const { id: l, global: u } of Wn(i, e.area, a)) s("light", l, u);
  const o = r?.auto_entity ? $i(i, e.area, "climate") : [], c = r?.entity ?? (o.length === 1 ? o[0] : void 0);
  if (r && (r.enabled !== !1 || r.information) && rt("climate", c)) {
    const l = [
      r.show_mode !== !1 && V(r.readings?.mode),
      r.show_current_temperature !== !1 && V(r.readings?.current_temperature),
      r.show_target_temperature !== !1 && V(r.readings?.target_temperature),
      r.show_setpoint,
      r.show_turn_on,
      r.show_turn_off
    ];
    (at(r).explicit || l.some((u) => u !== !1) || Object.keys(He).some((u) => r.modes?.[u] !== !1)) && s("climate", c);
  }
  return n;
}
function br(i, e, t) {
  const n = { ...i.data };
  for (const s of i.fields ?? []) {
    const a = e.get(s.key);
    if (!a?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(a) || a === "#000000") return;
      n[s.key] = [1, 3, 5].map((r) => Number.parseInt(a.slice(r, r + 2), 16));
    } else {
      const r = Number(a), o = s.step === "any" ? 0 : (r - s.min) / s.step, c = s.key === t && r === s.value;
      if (!Number.isFinite(r) || r < s.min || r > s.max || !c && Math.abs(o - Math.round(o)) > 1e-6) return;
      n[s.key] = r;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function Ks(i, e) {
  if (i.key !== "temperature" && i.key !== "range" || i.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const s of i.fields ?? []) {
    if (s.type !== "number" || s.value === void 0) return;
    let a = s.value;
    if (s.key === e.field) {
      if (a !== e.displayed) return;
      if (s.step === "any") a += e.direction * 0.5;
      else {
        const r = (a - s.min) / s.step, o = Math.round(r), c = Math.abs(r - o) <= 1e-6 ? o + e.direction : e.direction === 1 ? Math.ceil(r) : Math.floor(r);
        a = s.min + c * s.step;
      }
      a = Number(a.toFixed(8));
    } else n = s.key;
    t.set(s.key, String(a));
  }
  if (t.has(e.field)) return br(i, t, n);
}
function Mn(i, e, t, n, s) {
  return p`<select class="room-detail-picker" aria-label=${e} title=${e} ?disabled=${n}
    data-band-focus=${s ?? f}
    @change=${(a) => {
    a.stopPropagation();
    const r = a.currentTarget, o = r.value;
    r.value = "", i.some((c) => c.id === o) && t(o);
  }}>
    <option value="" selected disabled>Choisir une entité</option>
    ${i.map(({ id: a, label: r }) => p`<option value=${a}>${r === a ? r : `${r} · ${a}`}</option>`)}
  </select>`;
}
function Mt(i, e, t, n, s, a, r = e, o) {
  return i.length > 1 ? p`<span class=${`${s} room-detail-choice`} title=${r}>
    <span aria-hidden="true">${a}</span>${Mn(i, e, t, n, o)}
  </span>` : p`<button type="button" class=${s} aria-label=${e} title=${r}
    data-band-focus=${o ?? f}
    ?disabled=${n || !i.length} @click=${(c) => {
    c.stopPropagation(), c.detail <= 1 && i[0] && t(i[0].id);
  }}>${a}</button>`;
}
const $l = ee`
  .room-detail-choice { position:relative; cursor:pointer }
  .room-detail-choice > [aria-hidden=true] { min-width:0; display:contents }
  select.room-detail-picker {
    opacity:0; cursor:pointer; position:absolute; inset:0; width:100%; height:100%; z-index:2;
  }
  .room-detail-choice:has(.room-detail-picker:focus-visible) {
    outline:2px solid var(--noctis-focus); outline-offset:-2px;
  }
`, wl = 12e3, xl = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function Ys(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && z(
    z(i.services, e),
    t
  ));
}
class _l {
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
      const s = z(e.states, t);
      !s || G(s) === void 0 || (n.command.mode !== void 0 && s.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(s, n.data) && this.finish(t, n, "État confirmé."));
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
  async activate(e, t, n, s, a, r, o) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || r || !s || this.pending.has(t)) return;
    const c = a(), l = An(c, s).find((y) => y.id === t), u = l?.commands.find((y) => y.key === n);
    if (!l || !u || u.pressed || !c?.callService || !Ys(c, l.domain, u.service)) return;
    const d = e.currentTarget.closest(".command");
    if (u.mode !== void 0 && !o && d?.getAttribute("data-mode") !== u.mode) return;
    const h = d?.querySelectorAll("input") ?? [], m = o ? Ks(u, o) : br(u, new Map(Array.from(h, ({ name: y, value: v }) => [y, v])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const b = z(c.states, t);
    if (b && u.confirmed(b, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const g = {
      command: u,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, g, "État non confirmé dans le délai prévu."), wl)
    };
    this.pending.set(t, g), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, u.service, m, { entity_id: t }, !1), this.pending.get(t) !== g) return;
      g.acknowledged = !0, g.uncertain ? this.finish(t, g, g.uncertain) : this.updateStates(a());
    } catch (y) {
      const v = O(y) && ["unauthorized", "forbidden", "permission_denied"].includes(String(y.code));
      this.finish(t, g, v ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, n, s) {
    const { id: a, label: r } = e, o = this.pending.has(a), c = (d) => s(d, a, t.key), l = `${t.label} — ${r}`;
    if (!t.fields) {
      const d = e.domain === "climate" && t.key !== "on" ? hr(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${d ? `--mode-accent:${d[1]}` : f}
        aria-pressed=${t.pressed === void 0 ? f : String(t.pressed)}
        aria-disabled=${o || t.pressed ? "true" : f}
        ?disabled=${n} @click=${c}>
        <ha-icon aria-hidden="true" .icon=${d?.[0] ?? `mdi:${xl[t.key] ?? "tune"}`}></ha-icon>
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return p`<div class="command swatches">
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${J(u.value ?? "#000000")}
          ?disabled=${n || o} @change=${c}>
      </label>
    </div>`;
    if (t.key === "brightness") {
      const d = `${a}:${t.key}`, h = this.gestures.has(d), m = () => {
        const b = this.gestures.get(d);
        this.gestures.delete(d), b === !1 && this.host.requestUpdate(), b === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      };
      return p`<label class="command slider">
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${h ? re : J(String(u.value ?? u.min - 1))}
          aria-valuetext=${h ? re : u.value === void 0 ? J("À régler") : f}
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
        const g = b.currentTarget;
        g.valueAsNumber < u.min && (g.valueAsNumber = u.min), g.removeAttribute("aria-valuetext");
      }}
          @keydown=${(b) => {
        b.repeat && b.preventDefault();
      }}
          ?disabled=${n || o} @change=${(b) => {
        m(), c(b);
      }}>
      </label>`;
    }
    return t.fields.every((d) => d.type === "number" && d.value !== void 0) ? p`<div class="setpoints">${ot(t.fields, (d) => `${t.mode}:${d.key}`, (d) => {
      if (d.type !== "number" || d.value === void 0) return f;
      const h = d.value, m = d.key === "target_temp_low" ? "heat" : d.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = (g) => {
        const y = { field: d.key, mode: t.mode, displayed: h, direction: g }, v = `${g > 0 ? "Augmenter" : "Diminuer"} la ${d.label.toLowerCase()} — ${r}`, $ = o || !Ks(t, y);
        return p`<button type="button" aria-label=${v} title=${v} aria-disabled=${String(n || $)}
            @click=${(x) => {
          !n && !$ && s(x, a, t.key, y);
        }}>
            ${g > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${m}>
          <div class="stepper">${b(-1)}<b title=${d.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(h)}°
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? f}>
      ${t.fields.map((d) => d.type === "number" ? p`
        <label>
          <input type="number" aria-label=${d.label} name=${d.key} .value=${String(d.value ?? "")}
            min=${d.min} max=${d.max} step=${d.step} ?disabled=${n || o}
            @keydown=${(h) => {
      h.key === "Enter" && c(h);
    }}>
        </label>` : f)}
      <button type="button" title=${l} aria-label=${l}
        ?disabled=${n || o} @click=${c}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, a, r, o, c = !0) {
    const l = Math.max(1, Math.floor((s + 4) / 328)), u = Math.max(1, Math.floor((a + 1) / 42)), d = l * u, h = e.slice(0, d);
    d > 1 && e.length > d && e.at(-1)?.domain === "climate" && (h[d - 1] = e[e.length - 1]);
    const m = (s + 4) / Math.max(1, Math.min(l, h.length)) - 4, b = (v) => {
      const { id: $, label: x, commands: k } = v, w = t ? "" : this.messages.get($), M = x.startsWith("Éclairage global : ") ? "Éclairage" : x === r ? v.domain === "light" ? "Lumière" : "Climat" : x, _ = v === h.at(-1) && e.length > d ? e : [v];
      let S = m - 130;
      const A = [...k].sort((C, E) => +(E.key === "temperature") - +(C.key === "temperature")).filter(({ key: C }) => {
        if (C === "range" || C === "color_temperature") return !1;
        const E = C === "brightness" ? 90 : C === "temperature" ? 128 : 36;
        return S < E ? !1 : (S -= E, !0);
      });
      return p`<section class="equipment-item" aria-label=${x}
        style=${v.mode ? `--hvac:${v.mode.color}` : f}>
        <div class="caption">
          ${c ? p`<strong title=${x}>${M}</strong>` : Mt(
        _,
        _.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${x}`,
        this.openDetails,
        t,
        "caption-link",
        M
      )}
          ${v.available ? v.readings.filter((C) => C.inline).slice(0, 1).map(({ narrow: C, description: E, powerIcon: N }) => p`
               <span ?data-power=${!!N} ?data-hvac-reading=${!!v.mode}
                 title=${E} aria-label=${E}>${N ? p`
                <ha-icon aria-hidden="true" .icon=${N} ?data-lit=${N === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${E}</span>` : we(C)}</span>`) : "Indisponible"}
        </div>
        ${ot(A, ({ key: C, mode: E }) => `${C}:${E}`, (C) => this.command(
        v,
        C,
        t || !Ys(n, v.domain, C.service),
        o
      ))}
        <span role="status" class="sr-only">${w ?? ""}</span>
        ${c ? g(v, _) : f}
      </section>`;
    }, g = (v, $) => Mt(
      $,
      $.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${v.label}`,
      this.openDetails,
      t,
      c ? "more" : "caption-link",
      c ? $.length > 1 && e.length > d ? p`<b>+${e.length - d}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails",
      t ? "Détails" : this.messages.get(v.id) ?? "Détails"
    ), y = m < 134 || a < 38;
    return p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
        style=${`--tracks:${y ? 1 : Math.min(l, h.length)}`}>
      ${y ? g(h[0], e) : ot(h, ({ id: v }) => v, b)}
    </div>`;
  }
}
const kl = ee`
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
  .equipment .room-detail-choice {
    width:32px; height:32px; flex:none; display:grid; place-items:center;
  }
  .equipment > .room-detail-choice { width:100%; height:100% }
`, vr = "#ffd8a4";
function Al({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const a = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (a && Number.isFinite(a)) {
      const r = Math.max(0, Math.min(1, (a - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * r)}, ${Math.round(169 + 61 * r)}, ${Math.round(96 + 159 * r)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && s.some((a) => a > 0) ? `rgb(${s.join(", ")})` : vr;
}
function Ml(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  function r(d) {
    const h = z(n, d)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== d) : [];
  }
  function o(d, h) {
    if (!(d === h || a.has(d))) {
      a.add(d);
      for (const m of r(d)) o(m, h);
    }
  }
  function c(d) {
    if (s.has(d)) return;
    s.add(d);
    const h = z(n, d);
    if (!h) return;
    const m = r(d), b = m.filter((g) => ["on", "off"].includes(z(n, g)?.state ?? ""));
    if (b.length && (b.length === m.length || h.state !== "on")) b.forEach(c);
    else if (h.state === "on") {
      t.set(d, h);
      for (const g of m) o(g, d);
    }
  }
  e.forEach(c);
  let l = 0;
  const u = /* @__PURE__ */ new Set();
  for (const [d, h] of t) {
    if (a.has(d)) continue;
    const { brightness: m, color_mode: b, supported_color_modes: g } = h.attributes, v = !(b === "onoff" || Array.isArray(g) && g.length === 1 && g[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, v), v > 0 && u.add(Al(h));
  }
  return { power: l, color: u.size === 1 ? [...u][0] : vr };
}
const Sl = ee`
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
`, Xs = 184, zl = { up: -45, down: 45, steady: 0 }, Cl = 16;
function Qs(i) {
  return p`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${zl[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class El extends pe {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  moreInfo = (e) => {
    e && this.isConnected && !this.inEditor() && Le(this, e);
  };
  panel = new _l(this, this.moreInfo);
  temperatureTrend = new ui(() => this.requestUpdate());
  humidityHistory = new ui(() => this.requestUpdate());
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
    return document.createElement(vn);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: wn, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = il(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = An(void 0, this.config).filter((a) => a.domain === "climate" || a.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = tt(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || at(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((a) => a.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: Fc(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  get faintBackground() {
    const e = Ue(this.config?.background_opacity);
    return e !== void 0 && e <= Aa;
  }
  get lightMeasureColors() {
    return Ma(this.homeAssistant?.themes?.darkMode, !!this.image, this.config?.background_opacity);
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const w = Uc(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(w) && (this.lights = w, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? An(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = z(t?.areas, e.area), a = Yt(t?.areas, e.area), r = e.name?.trim(), o = e.show_name === !1 ? void 0 : r || a || "Pièce", c = ti(t, e.area), l = it(e), u = tt(e) === "standard" && e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || l === "light" || u || d ? Wn(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter((w) => w.global) : h, b = h[0]?.id, g = z(t?.states, b), y = g?.attributes.icon, v = l === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof y == "string" && y.trim() ? y : z(t?.entities, b)?.icon || void 0 : void 0, $ = Ml(t, m.map(({ id: w }) => w)), x = {
      presentation: e.presentation ?? wn,
      title: o,
      area: e.show_area !== !1 && a !== o ? a : void 0,
      icon: v,
      iconEntity: l === "light" && !v ? g : void 0,
      hasLightIconSlot: l === "light" && !!b,
      iconOn: d && $.power > 0,
      iconColor: d && $.power > 0 ? $.color : void 0,
      illumination: u ? $ : void 0,
      metrics: nl(e).flatMap((w) => {
        const M = e.metrics?.[w.key], _ = [], S = _n(t, w, M, s, c, _);
        if (M?.active_only && !S.active) return [];
        if (M?.opening_visibility === "open" && S.opening !== "open") return [];
        const A = this.compact && !M?.content && (!M?.mode || M.mode === "auto"), C = A ? {
          ...M,
          content: "icon",
          mode: w.key === "temperature" ? "value" : "auto"
        } : M;
        A && w.key === "humidity" && !M?.icon && !S.unavailable && (S.icon = "mdi:water-outline");
        const E = S.value, N = z(t?.states, _[0]), I = e.history?.color_values && w.domain === "sensor" && N && !S.unavailable ? Co(
          e.history,
          w.key,
          N.state,
          N.attributes.unit_of_measurement,
          this.lightMeasureColors
        ) : void 0, j = `${w.label} : ${E}`;
        if (this.compact && w.domain === "sensor" && !S.unavailable) {
          S.value = S.compactValue = S.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const ge = w.key === "humidity" && z(t?.states, _[0]);
          ge && ge.attributes.unit_of_measurement === "%" && (S.value = S.compactValue = `${Math.round(Number(ge.state))}%`);
        }
        const U = w.key === "humidity", H = w.key === "temperature" ? M?.precision ?? 1 : 0, ce = `−88${H ? `,${"8".repeat(H)}` : ""}`;
        let le = N?.attributes.unit_of_measurement;
        w.key === "temperature" && _[0] && (typeof le == "string" ? this.lastTemperatureUnit = { id: _[0], unit: le } : S.unavailable && this.lastTemperatureUnit?.id === _[0] ? le = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const se = U ? "100%" : `${ce}${le === "K" ? " K" : le === "°F" ? "°F" : "°"}`, Be = this.compact ? yi(w, {
          ...S,
          icon: w.icon,
          statusIcon: void 0,
          value: w.domain === "sensor" ? se : "Indisponible",
          compactValue: w.domain === "sensor" ? se : "Indisp."
        }, C, !0) : void 0;
        return [{
          ids: _,
          field: w.field,
          description: j,
          value: S.unavailable ? void 0 : E,
          comfort: I,
          opening: S.opening,
          console: M?.mode === "console",
          variants: yi(w, S, C, this.compact),
          sizing: Be
        }];
      })
    };
    if (this.compact) {
      const w = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      x.metrics.sort((M, _) => w.findIndex((S) => S === M.field) - w.findIndex((S) => S === _.field));
    }
    for (const w of cr(t, e)) {
      const { status: M, icon: _, label: S, description: A } = pl(t, w);
      w.visibility === "open" && M === "closed" || x.metrics.push({
        field: `opening:${w.entity}`,
        ids: [w.entity],
        description: `${S} : ${A}`,
        opening: M,
        legacyGroup: w.legacy_group,
        variants: [{ kind: "icon", icon: _ }]
      });
    }
    if (!this.compact && x.metrics.some((w) => w.legacyGroup)) {
      const w = (M) => {
        const _ = he.findIndex((S) => S.field === M.field || S.key === M.legacyGroup);
        return _ === -1 ? he.length : _;
      };
      x.metrics.sort((M, _) => w(M) - w(_));
    }
    const k = JSON.stringify(x);
    k !== this.signature && (this.signature = k, this.compact || (this.measuredLayout = void 0), this.room = x);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || Xs) / 50;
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
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, n = getComputedStyle(this), s = (o, c) => {
      const l = parseFloat(n.getPropertyValue(o));
      return Number.isFinite(l) && l >= 0 ? l : c;
    }, a = cl(
      this.viewportSize.width,
      t,
      this.config?.band,
      s("--row-height", s("--ha-section-grid-row-height", 56)) || 56,
      s("--row-gap", s("--ha-section-grid-row-gap", 8))
    );
    (this.recommendation?.side !== a.side || this.recommendation.height !== a.height) && (this.recommendation = a, this.requestUpdate());
    const { height: r } = a;
    this.style.getPropertyValue("--noctis-intrinsic-height") !== `${r}px` && this.style.setProperty("--noctis-intrinsic-height", `${r}px`);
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
    (e.has("room") || e.has("controls") || e.has("config") || this.measuredWithLegacyTrend !== (!this.compact && !!this.temperatureTrend.direction)) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band :is(.more,.console-access,[data-domain], [data-opening-entity])"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = e?.history;
    for (const n of ["temperature", "humidity"]) {
      const s = n === "temperature" && Hs(e), a = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, r = n === "temperature" ? this.temperatureTrend : this.humidityHistory, o = (s || a) && me(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${n}`)?.ids[0] : void 0;
      r.sync(this.homeAssistant, o, a, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: s, scale: a } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return f;
    const r = n.coloring === "comfort" && a ? Eo(n, e, a, this.lightMeasureColors) : void 0, o = `comfort-${e}`, c = t?.trace !== void 0, l = r ? `url(#${o})` : "currentColor";
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? f}
      style=${B({
      color: n[`${e}_color`],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${r ? nt`<defs><linearGradient id=${o} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${r.map((u) => nt`<stop offset=${u.offset} stop-color=${u.color}/>`)}
      </linearGradient></defs>` : f}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && r && t && e === "humidity" && n.temperature !== !1 ? "7 3" : f}/>
      ${t?.terminal ? nt`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : f}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!Sa(n?.style)) return f;
    const { padding: s, rows: a, side: r, size: o, widths: c } = e, l = a.map(($) => {
      const x = $.filter((k) => k !== "title");
      return x.reduce((k, w) => k + c.get(w), 0) + Math.max(0, x.length - 1) * 3;
    }), u = n?.width === "indicators", d = r ? o : t.width, h = u ? Math.max(...l) : n?.width === "card" ? t.width : d, m = r ? t.height : o;
    if (h <= 0 || m <= 0) return f;
    const b = u ? s : void 0, g = n?.layout === "split", y = (m - (a.length * 47 - 3)) / 2;
    let v;
    return ["temperature", "humidity"].map(($) => {
      const x = { width: h, height: g ? m / 2 : m, inset: b };
      g && (x.half = $ === "temperature" ? "top" : "bottom");
      const { path: k } = $ === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[$] !== !1 && k) {
        let w = this.historySignatures.get($);
        (w?.path !== k || w.width !== h || w.height !== x.height) && (w = { path: k, width: h, height: x.height, drawing: No(k, h, x.height, $, this.ownerDocument) }, this.historySignatures.set($, w)), x.trace = w.drawing.trace;
        const M = Math.min(w.drawing.x, h - 4), _ = w.drawing.y, S = _ + (x.half === "bottom" ? x.height : 0), A = h - M + (b ?? 0), C = u ? s + M : d - A, E = (I) => a.some((j, U) => {
          const H = y + U * 47, ce = j.includes("title") ? d - s : s + l[U];
          return S + 5 > H && S - 5 < H + 44 && I + 5 > s && I - 5 < ce;
        }), N = v && Math.abs(M - v.x) < 10 && Math.abs(S - v.y) < 10;
        if (M >= 4 && _ >= 4 && _ <= x.height - 4) {
          const I = !(N && v?.ltr) && !E(A), j = !(N && v?.rtl) && !E(C);
          if (I || j) {
            const U = $ === "humidity" ? za(M, _, 3) : `M${M - 1} ${_ + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            x.terminal = { path: U, ltr: I, rtl: j }, v = { x: M, y: S, ltr: I, rtl: j };
          }
        }
      }
      return this.graph($, x);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((s) => {
      if (this.observer === n) {
        for (const { target: a, contentRect: { width: r, height: o }, borderBoxSize: c, contentBoxSize: l } of s)
          if (a === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), a === e) {
            const u = Math.max(0, (c[0]?.blockSize ?? o) - (l[0]?.blockSize ?? o));
            (r !== this.viewportSize?.width || o !== this.viewportSize.height || u !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: r, height: o }, this.viewportBlockInsets = u, this.sizeImage();
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t, { box: "border-box" });
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: s } = this.room;
    this.measuredWithLegacyTrend = !this.compact && !!this.temperatureTrend.direction;
    const a = this.renderRoot.querySelectorAll(".measure-strip .metric-body:not([data-emphasis])");
    let r = 0;
    const o = e.map(($) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: $.variants.map((x) => a[r++].offsetWidth + 1 + (this.measuredWithLegacyTrend && this.trendFor($) && (x.value || x.kind === "icon") ? Cl + (x.value ? 0 : 2) : 0))
    }));
    if (this.compact) {
      const $ = Object.fromEntries(e.map(({ field: w }, M) => [w, o[M].widths])), x = Object.fromEntries(["show_temperature", "show_humidity"].map((w) => [
        w,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${w}]`)].map((M) => M.offsetWidth + 1)
      ])), k = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (k !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify($) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(x)) && (this.headingWidth = k, this.bandWidths = $, this.emphasisWidths = x, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, u = l - 2 * Q.padding, d = this.controls?.length ?? 0, h = (n ? Q.titleHeight + Q.gap : 0) + (e.length ? Q.metricHeight + Q.gap : 0), m = Math.max(1, Math.floor((u - h + 1) / 42)), b = Math.max(1, Math.floor((c - 4) / 328)), g = d && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      u,
      c < 142 ? 40 : Math.min(m, Math.ceil(d / b)) * 42 - 1
    ))) : 0, y = l - (g ? g + Q.gap : 0);
    this.equipmentHeight !== g && (this.equipmentHeight = g);
    const v = dl({ width: c, height: y }, o, t, !!n, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(v) && (this.measuredLayout = v);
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
  trendFor(e) {
    if (e.field === "show_temperature" && e.value && Hs(this.config))
      return this.temperatureTrend.direction;
  }
  cancelHold() {
    this.hold !== void 0 && clearTimeout(this.hold), this.hold = void 0;
  }
  detailTargets(e) {
    return [...new Set(e)].map((t) => {
      const n = z(this.homeAssistant?.states, t), s = z(this.homeAssistant?.entities, t), a = n?.attributes.friendly_name;
      return { id: t, label: s?.name ?? (typeof a == "string" && a.trim() ? a : t) };
    });
  }
  climateContents(e) {
    const t = this.config?.climate ?? {}, n = at(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((g) => g.kind === "mode" && g.inline && g.automatic) && e.readings.some((g) => g.kind === "setpoint" && g.inline && g.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const a = e.bandMode, r = n.band_icon, o = n.band_name ? a?.key === "heat_cool" ? "Chaud / froid" : a?.label ?? "Indisponible" : "", c = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, u = Math.max(l?.length ?? 0, ...c?.map((g) => g.length) ?? []), d = u ? 8 * u + (c ? 31 : 9) : 0, h = o ? o.length * 8 + 8 : 0, m = Math.max(44, (r ? 25 : 0) + h + d + 6), b = c ? p`<span class="band-dual" aria-hidden="true">${c.map((g, y) => p`
      <span data-tone=${y ? "cool" : "heat"}><ha-icon .icon=${y ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${g}</span>`)}</span>` : l ? p`<span>${l}</span>` : f;
    return { icon: r, name: o, targets: b, width: m, targetWidth: d, nameWidth: h, mode: a };
  }
  shortcut(e, t, n, s = !0, a = !1, r = !1) {
    const { id: o, domain: c, commands: l, label: u, compactIcon: d, indicator: h, compactValue: m, compactRange: b, power: g } = e, y = l.filter((D) => D.key === "on" || D.key === "off"), v = s && c === "light" && y.length > 0 && !this.config?.lighting?.tap_details, $ = () => this.moreInfo(o), { pending: x, message: k } = this.panel.feedback(o), w = v ? y.length === 1 ? y[0].label : "Marche / arrêt" : "Détails", M = v ? z(this.homeAssistant?.states, o)?.state : void 0, _ = `${w}:${M ?? ""}`, S = e.readings.filter((D) => D.inline), A = a ? void 0 : S.find((D) => D.kind === "mode"), C = S.find((D) => D.kind === "setpoint"), E = this.climateContents(e), N = E ? E.mode : A ? e.mode : void 0, I = A?.automatic, j = S.some((D) => D.kind === "power") && g ? g === "on" ? "Allumé" : "Éteint" : void 0, U = m ?? b?.join(" – "), H = [`${w} — ${n?.title ?? u}`, N?.label ?? j, U].filter(Boolean).join(" · "), ce = e.available ? c === "climate" && !A && !E ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", le = t && C?.automatic ? b : void 0, se = A && !I ? t ? A.normal : A.narrow : void 0, Be = !a && (c === "light" || !se && (!t || !C || !!A)), ge = (D, ne) => {
      const de = D.getBoundingClientRect();
      return ne.clientX >= de.left && ne.clientX < de.right && ne.clientY >= de.top && ne.clientY < de.bottom;
    }, Ft = p`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${o}
      style=${B({ "--lamp": n ? this.room?.iconColor : h, "--hvac": N?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${N?.key ?? f}
      ?data-selected=${!!E}
      ?data-setpoint-slot=${!E && t && c === "climate" && !se && (A || !e.available) && !(le && I)}
      data-light-state=${g ?? f}
      title=${k ?? H}
      aria-label=${H} aria-busy=${String(x)} ?disabled=${this.inEditor()}
      @pointerdown=${(D) => {
      if (this.cancelHold(), this.cancelTap = !D.isPrimary || D.button !== 0, this.pressed = D.isTrusted && !this.cancelTap ? { target: D.currentTarget, action: _ } : void 0, this.cancelTap || !D.isTrusted) return;
      const ne = D.currentTarget;
      ne.setPointerCapture(D.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold();
        const de = c !== "light" || !this.config?.lighting?.disable_hold;
        ne.isConnected && ge(ne, D) && de && $();
      }, 500);
    }}
      @pointermove=${(D) => {
      this.hold && !ge(D.currentTarget, D) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(D) => {
      ge(D.currentTarget, D) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(D) => {
      this.cancelTap && D.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(D) => D.preventDefault()}
      @keydown=${(D) => {
      (D.key === "ArrowDown" || D.key === "ContextMenu") && (D.preventDefault(), $()), D.repeat && D.preventDefault();
    }}
      @click=${(D) => {
      D.stopPropagation();
      const ne = this.pressed?.target === D.currentTarget && this.pressed?.action === _;
      if (this.pressed = void 0, !D.isTrusted || D.detail && (this.cancelTap || !ne) || this.inEditor()) return;
      if (!v) {
        D.detail <= 1 && $();
        return;
      }
      const de = z(this.homeAssistant?.states, o)?.state;
      de !== "on" && de !== "off" || this.panel.activate(
        D,
        o,
        de === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${E ? p`
          ${E.icon ? p`<ha-icon aria-hidden="true" .icon=${ce}></ha-icon>` : f}
          ${E.name && (t || !E.icon && !E.targetWidth) ? p`<span>${E.name}</span>` : f}
          ${t || r || !E.icon ? E.targets : f}` : p`
        ${n ? n.icon : Be && !(le && I) ? p`<ha-icon aria-hidden="true"
          .icon=${x ? "mdi:clock-outline" : ce}></ha-icon>` : f}
        ${se ? we(se, !1, " :") : f}
        ${t && I && N?.key === "off" ? p`<span>${N.label}</span>` : f}
        ${le ? p`<span class="band-dual" aria-hidden="true">${le.map((D, ne) => p`
          <span data-tone=${ne === 0 ? "heat" : "cool"}>
            ${I && N?.key === "heat_cool" ? p`<ha-icon .icon=${ne === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : f}${D}
          </span>`)}</span>` : t && C && U ? C.automatic ? p`<span>${U}</span>` : we(C.normal, !1, " :") : f}
        ${t && c === "climate" ? S.filter((D) => D.kind === "equipment-temperature" && !D.automatic).map((D) => we(D.normal, !1, " :")) : f}`}
    </button>`;
    return Tt(o, c === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== f}>
       ${Ft}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : f}
    </div>` : Ft);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: a } = e, r = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return f;
    if (r) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${a === "on" ? s ?? "Allumé" : a === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => {
      h.detail <= 1 && this.moreInfo(t);
    }}>
      ${r !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : f}
      ${r !== "icon" ? s ?? (a === "on" ? "On" : a === "off" ? "Off" : "—") : f}</button>`;
    const o = e.readings.filter((h) => h.inline), c = o.some((h) => h.kind === "brightness"), l = o.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !c), u = !e.available && (me(this.config?.lighting?.readings?.power) || me(this.config?.lighting?.readings?.brightness)), d = a === "on" ? "Allumé" : a === "off" ? "Éteint" : void 0;
    return l.length || u ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, d, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      h.detail <= 1 && this.moreInfo(t);
    }}>${l.map((h) => h.automatic ? h.kind === "brightness" ? s : d : we(h.normal, !1, " :"))}${u ? "Indisp." : f}</button>` : f;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], a = s.filter((T) => T.domain === "climate" ? t.climate?.information !== !1 : T.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), r = s.filter((T) => T.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && r.length === 1 && a.push(r[0]);
    const o = t.show_more === !1 && t.lighting?.information === void 0 && !a.some((T) => T.domain === "light") ? s.find((T) => T.domain === "light") : void 0;
    o && a.unshift(o);
    const c = s, l = a.find((T) => T.domain === "light"), u = this.inEditor(), d = [], h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), b = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : f, g = !!t.room_icon || it(t) === "none", y = !e.icon && !e.iconEntity, v = !e.title && !e.area && l && g && y ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, $ = [e.title, e.area].filter(Boolean).join(" · ") || v || (t.room_icon && b !== f ? l?.label || "Pièce" : ""), x = l ? this.lightReadingShortcut(l) : f;
    if (!l && t.lighting?.information && r.length > 1 && me(t.lighting.readings?.power)) {
      const T = r.filter((K) => K.power === "on").length, P = t.lighting.display ?? "both", F = P === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: F, width: F, priority: 5, render: () => Mt(r, "Détails des éclairages", this.moreInfo, u, "brightness-shortcut", p`
          ${P !== "value" ? p`<ha-icon .icon=${T ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : f}
          ${P !== "icon" ? r.every((K) => K.available) ? `${T}/${r.length}` : "—" : f}`) });
    }
    const k = a.find((T) => T.domain === "climate"), w = t.climate?.hide_icon_when_off === !0 && k?.available === !0 && z(this.homeAssistant?.states, k.id)?.state === "off", M = n.width < 225 ? 58 : b !== f ? 84 : 62, _ = b === f ? 16 : 43;
    $ && d.push({
      key: "title",
      minimum: M,
      width: M,
      priority: 1,
      preferred: Math.max(M, this.headingWidth + _),
      fallback: !!l,
      render: () => {
        const T = p`<div class="identity" ?data-icon-pending=${v && e.hasLightIconSlot}
        title=${$}>
        ${e.title ? p`<h2>${e.title}</h2>` : f}
        ${e.area ? p`<div class="area">${e.area}</div>` : f}
        ${v ? p`<span>${v}</span>` : f}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: T, icon: b, on: e.iconOn, title: $ },
          !o
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${b}
          ${T}
        </div>`;
      }
    });
    for (const T of e.metrics) {
      const { ids: P, description: F, variants: K, field: L } = T, W = this.bandWidths[L];
      if (T.console || !W || !P.length && !T.value) continue;
      const te = this.trendFor(T), Z = K.map((X, be) => ({ variant: X, index: be, width: Math.max(44, W[be]), trend: void 0 })), ht = te ? [
        ...Z.flatMap(({ variant: X, index: be }) => X.value || X.kind === "icon" ? [{ variant: X, index: be, width: Math.max(44, W[be] + 17), trend: te }] : [])
      ] : Z, Ne = () => ht.find((X) => X.width <= de.get(L)), Me = L === "show_temperature" || L === "show_humidity";
      Me && h.set(L, () => {
        const X = Ne();
        return (this.emphasisWidths[L]?.[X.index] ?? 1 / 0) + (X.trend ? 18 : 0);
      });
      const Ve = ht.map((X) => X.width), Lt = te === "up" ? "en hausse" : te === "down" ? "en baisse" : "stable";
      d.push({
        key: L,
        minimum: Math.min(...Ve),
        width: Ve[0],
        alternatives: Ve,
        priority: L === "show_temperature" ? 2 : L === "show_humidity" ? 4 : L === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: X, trend: be } = Ne(), yr = Me && !T.value && !!X.value, pt = this.detailTargets(P), Se = pt.length > 1, Vn = Se ? Us`span` : Us`button`;
          return rl`
          <${Vn} type=${Se ? f : "button"} data-metric=${L} data-band-focus=${Se ? f : L}
            class=${Se ? "metric room-detail-choice" : "metric"} data-opening=${T.opening ?? f}
            ?data-ambient-unavailable=${Me && !T.value}
            style=${B({ "--measure-color": T.comfort })}
            data-opening-entity=${L.startsWith("opening:") ? P[0] : f}
           title=${be ? `${F} · Tendance ${Lt}` : F}
          data-variant=${X.kind}
           aria-label=${Se ? f : be ? `${F} · Tendance ${Lt}` : F}
           ?disabled=${!Se && (u || !pt.length)}
           @click=${($r) => {
            !Se && $r.detail <= 1 && pt[0] && this.moreInfo(pt[0].id);
          }}>
           <span class="metric-body" ?data-emphasis=${m.has(L)} aria-hidden="true">
             ${yr ? p`<span class="value ambient-unavailable">Indisp.</span>` : we(X, !1, "", Me, be ? Qs(be) : void 0)}
           </span>
           ${X.value && L === "show_temperature" ? this.graph("temperature") : X.value && L === "show_humidity" ? this.graph("humidity") : f}
           ${Se ? Mn(pt, F, this.moreInfo, u, L) : f}
        </${Vn}>`;
        }
      });
    }
    for (const T of a) {
      if (T === l && $) continue;
      const P = T === k && w, F = this.climateContents(T);
      if (F) {
        const { icon: Z, name: ht, width: Ne, targetWidth: Me } = F;
        if (P || !Z && !ht && !Me) continue;
        const Ve = Ne - F.nameWidth;
        d.push({
          key: "climate",
          width: Ne,
          minimum: Z ? 44 : Math.max(44, Me || Ne),
          alternatives: Z && ht && Me ? [Ne, Ve] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Lt) => this.shortcut(T, Lt, void 0, !1, !1, I.widths.get("climate") === Ve)
        });
        continue;
      }
      const K = T.readings.some((Z) => Z.inline && (Z.kind === "setpoint" && (T.compactValue || T.compactRange) || Z.kind === "equipment-temperature" && !Z.automatic));
      if (P && !K) continue;
      const L = T.domain === "light" ? x !== f : P ? K : t.climate?.show_target_temperature !== !1 && me(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && me(t.climate.readings.current_temperature), W = T.domain === "climate" && T.readings.some((Z) => Z.inline && !Z.automatic), te = W || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: T.domain,
        minimum: P ? te : 44,
        width: L ? T.domain === "climate" ? te : 106 : 44,
        priority: T === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !P,
        render: (Z) => this.shortcut(T, Z && L || W, void 0, T !== o, P)
      });
    }
    if ($ && x !== f) {
      const T = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((P) => me(P) && (P.content || P.mode && P.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: T,
        width: T,
        priority: 7,
        render: () => x
      });
    }
    const S = e.metrics.some((T) => T.console);
    if (!d.length && !c.length && !S && !this.image) return f;
    const C = l && !u ? this.panel.feedback(l.id).message : void 0, E = this.detailTargets([...c.map((T) => T.id), ...e.metrics.flatMap((T) => T.ids)]);
    E.length && t.show_more !== !1 && d.push({
      key: "more",
      minimum: 44,
      width: 44,
      priority: 0,
      fallback: !0,
      render: () => Mt(E, "Détails de la pièce et des équipements", this.moreInfo, u, "more", "…", void 0, "more")
    });
    const N = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((P) => P.field.startsWith("opening:"))) {
        const P = ["title", ...$n(t, !$), "more", "console"], F = new Map(
          e.metrics.filter((W) => W.legacyGroup).map((W) => [W.field, W.legacyGroup])
        ), K = (W) => {
          if (W === "light" || W === "light-reading") return "lighting";
          const te = W.startsWith("opening:") ? F.get(W) ?? "openings" : W.startsWith("show_") ? W.slice(5) : W, Z = t.indicator_order;
          return yn(te) && Z?.includes("openings") && !Z.includes(te) ? "openings" : te;
        }, L = (W) => {
          const te = K(W), Z = F.get(W) ?? W.slice(5);
          return P.indexOf(te) * 3 + (te !== "openings" || Z === "doors" ? 0 : Z === "windows" ? 1 : 2);
        };
        d.sort((W, te) => L(W.key) - L(te.key));
      }
      const T = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return Vs(n, T, d, !!this.image);
    };
    let I = N();
    if (w && k && !at(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !I.widths.has("climate") && t.show_more === !1 && !(l && I.widths.has($ ? "title" : "light"))) {
      const T = d.findIndex((F) => F.key === "climate"), P = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${k.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${u}
          @click=${(F) => {
          F.detail <= 1 && this.moreInfo(k.id);
        }}>Climat</button>`
      };
      T >= 0 ? d.splice(T, 1, P) : d.push(P), I = N();
    }
    const j = l && l !== o && !t.lighting?.tap_details && l.commands.some((T) => T.key === "on" || T.key === "off"), U = l && I.widths.has($ ? "title" : "light") && (!j || !t.lighting?.disable_hold), H = I.widths.has("light-reading"), ce = r.some((T) => l ? T !== l || !(U || H) : !H), le = !I.widths.has("climate") && c.some((T) => T.domain === "climate");
    if (t.show_more === !1 && (S || ce || le)) {
      const T = this.detailTargets([
        ...e.metrics.filter((P) => P.console).flatMap((P) => P.ids),
        ...c.map((P) => P.id)
      ]);
      T.length && d.push({
        key: "console",
        minimum: 44,
        width: 72,
        priority: S ? -1 : 0,
        fallback: !0,
        render: (P) => Mt(
          T,
          S ? "Ouvrir la console de la pièce" : "Fiches des équipements",
          this.moreInfo,
          u,
          "console-access",
          P ? "Détails" : "Infos",
          void 0,
          "console"
        )
      }), I = N();
    }
    const { side: se, overlay: Be, padding: ge, blockPadding: Ft, size: D } = I, ne = !this.image && t.band !== "side" && n.width >= 225 && Vs({ width: n.width, height: 104 }, t.band, d, !1).rows.length === 2, de = new Map(I.widths);
    for (const T of I.rows) {
      let P = (se ? D : n.width) - 2 * ge - 3 * (T.length - 1) - T.reduce((F, K) => F + (K === "title" ? d.find((L) => L.key === K).preferred : I.widths.get(K)), 0);
      for (const F of ["show_temperature", "show_humidity"]) {
        if (!T.includes(F)) continue;
        const K = I.widths.get(F), L = Math.max(0, (h.get(F)?.() ?? 1 / 0) - K);
        L <= Math.max(0, P) && (m.add(F), I.widths.set(F, K + L), P -= L);
      }
    }
    const Bn = (T) => {
      const P = d.find((K) => K.key === T), F = I.widths.get(T);
      return p`<div class=${T === "title" ? "band-identity" : "cell"} data-band-group=${T}
        style=${B({ width: `${F}px` })}>${P.render(F === P.width)}</div>`;
    };
    return p`
      ${this.image ? p`<div class="art" style=${B({
      bottom: !se && !Be ? `${ar}px` : void 0,
      right: se ? `${Hn(n.width)}px` : void 0
    })}>${Zc(this.image, this.lights)}</div>` : f}
       ${I.rows.length ? p`<div class="band" ?data-side=${se} ?data-overlay=${Be} ?data-immersive=${!!this.image}
        ?data-faint-background=${this.faintBackground}
        ?data-two-rows=${ne}
        style=${B({
      "--lamp": e.iconColor,
      width: se ? `${D}px` : void 0,
      height: se ? void 0 : `${D}px`,
      padding: `${Ft}px ${ge}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(I, n)}
        ${I.rows.map((T) => {
      const P = T.filter((F) => F !== "title");
      return p`<div class="band-row">
            ${T.includes("title") ? Bn("title") : f}
            ${P.length ? p`<div class="band-indicators">${ot(P, (F) => F, Bn)}</div>` : f}
          </div>`;
    })}
        <span class="sr-only" role="status">${C}</span>
       </div>` : f}
    `;
  }
  render() {
    const e = this.room, t = this.measuredLayout, n = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return Dn("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${B({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : f}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : f}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${B({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : f}${e.area ? p`<small>${e.area}</small>` : f}
          </div>` : f}
          ${e?.metrics.map(({ field: s, variants: a, sizing: r }) => (r ?? a).map((o) => p`
            <div class="metric-body" data-probe-metric=${s}>${we(o, !0)}</div>
            ${this.compact && (s === "show_temperature" || s === "show_humidity") ? p`<div class="metric-body" data-emphasis data-probe-metric=${s}>${we(o, !0, "", !0)}</div>` : f}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" ?data-readonly=${this.inEditor()} style=${B({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Q.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : f}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : f}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${B({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: a }) => {
      const r = e.metrics[s], o = r.variants[a], c = this.trendFor(r), l = r.field === "show_temperature" || r.field === "show_humidity";
      return p`
                   <li class="metric" data-metric=${r.field} data-variant=${o.kind} data-opening=${r.opening ?? f}
                      ?data-ambient-unavailable=${l && !r.value}
                      style=${B({ "--measure-color": r.comfort })}
                      data-opening-entity=${r.field.startsWith("opening:") ? r.ids[0] : f}
                      title=${r.description}>
                     <div class="metric-body" aria-hidden="true">
                       ${we(o, !1, "", l, c ? Qs(c) : void 0)}
                     </div>
                    <span class="sr-only">${r.description}</span>
                    ${r.ids.length > 1 ? Mn(this.detailTargets(r.ids), r.description, this.moreInfo, this.inEditor()) : r.ids.length === 1 ? p`<button class="metric-info" type="button" aria-label=${r.description}
                        ?disabled=${this.inEditor()} @click=${(u) => {
        u.detail <= 1 && this.moreInfo(r.ids[0]);
      }}></button>` : f}
                  </li>`;
    })}
            </ul>
          ` : f}
        </div>
      ` : f}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${B({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * Q.padding,
      n,
      e?.title,
      (s, a, r, o) => {
        this.panel.activate(s, a, r, this.config, () => this.homeAssistant, this.inEditor(), o);
      },
      this.config?.show_more
    )}
        </div>
      ` : f}
    `, this.config?.background_opacity, this.config?.background_blur);
  }
  static styles = [Rn, Pn, Jc, kl, $l, ee`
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
      --noctis-intrinsic-height: ${ae(Xs)}px;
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
      gap: ${ae(Q.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${ae(Q.padding)}px;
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
      inset-inline: min(${ae(Q.padding)}px, 10cqw);
      inset-block-end: min(${ae(Q.padding)}px, 10cqh);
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
      line-height: ${ae(Q.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${ae(Q.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${ae(Q.gap)}px;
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
      block-size: ${ae(Q.metricHeight)}px;
      padding-inline: 5px;
      font-size: 12px;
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
  `, ll, Sl];
}
function ze(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function R(i) {
  return i.currentTarget.value;
}
class Tl extends pe {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  navigation = new Ei(this);
  setConfig(e) {
    ir(e), this.config = e;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new ui(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && V(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      _n(
        this.hass,
        he[0],
        t,
        z(this.hass?.areas, e.area),
        ti(this.hass, e.area),
        n
      );
      const s = e.history;
      this.trend.sync(this.hass, n[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Si(this, e);
  }
  selector(e, t, n, s, a) {
    return this.hass && customElements.get("ha-selector") ? zi(this.hass, Object.keys(t)[0], e, t, n, s) : a();
  }
  changeText(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t ? n[e] = t : delete n[e], this.changeConfig(n);
  }
  changeMetric(e, t, n) {
    if (!this.config) return;
    const s = { ...this.config.metrics }, a = { ...s[e] };
    n === void 0 ? Reflect.deleteProperty(a, t) : a[t] = n, Object.keys(a).length ? s[e] = a : delete s[e];
    const r = { ...this.config, metrics: s };
    Object.keys(s).length || delete r.metrics, this.changeConfig(r);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, s, a, r = !0, o) {
    const c = (w) => typeof o == "string" ? w === o : o?.has(w), l = Zt(this.hass, t, this.config?.area).filter((w) => !c(w.id)), u = l.filter((w) => w.local && w.matching), d = typeof t != "string" && rr(t, ti(this.hass, this.config?.area)), h = typeof t != "string" && xn(t, z(this.hass?.areas, this.config?.area)), m = t === "light" || t === "climate", b = m ? Rt(this.hass, this.config?.area).filter((w) => w.startsWith(`${t}.`)) : t === "opening" ? lr(this.hass, this.config?.area) : [], g = t === "opening" ? b : u.map((w) => w.id), y = m ? $i(this.hass, this.config?.area, t).filter((w) => !c(w)) : h ? [h] : g.length === 1 ? g : [], v = n ?? (r ? y : []), $ = this.searches.get(e) ?? "", x = this.advanced.has(e), k = l.filter((w) => !v.includes(w.id) && (x || w.matching) && w.label.toLowerCase().includes($.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !h && d ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : f}
      ${n === void 0 && h ? p`<small>Référence définie dans Home Assistant.</small>` : f}
      ${n === void 0 && !h && r && (m ? b.length : g.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : f}
      ${v.length ? v.map((w) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${l.find((M) => M.id === w)?.label ?? w}
          ${this.sourceUnavailable(w) ? " · indisponible" : ""}</span>
        <button type="button" aria-label=${`Retirer ${w}`} @click=${() => a(v.filter((M) => M !== w))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${l.length > 10 || $ ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${J($)} @input=${(w) => {
      this.searches.set(e, R(w)), this.requestUpdate();
    }}>` : f}
      <select aria-label=${e} data-value="" @change=${(w) => {
      const M = R(w);
      k.some((_) => _.id === M) && (this.searches.delete(e), a(s ? [...v, M] : [M]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((w) => p`<optgroup label=${w ? "Dans la zone" : "Autres entités"}>
          ${k.filter((M) => M.local === w).slice(0, 100).map((M) => p`<option value=${M.id}>${M.label}</option>`)}
        </optgroup>`)}
      </select>
      ${k.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : f}
      ${r && n !== void 0 ? p`<button type="button" @click=${() => a(void 0)}>Suivre la zone</button>` : f}
      ${l.some((w) => !w.matching) ? this.checkbox("Avancé : inclure les entités atypiques", x, (w) => {
      w ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : f}
    </div>`;
  }
  sourceUnavailable(e) {
    const t = z(this.hass?.states, e);
    return this.hass?.states && (!t || ["unavailable", "unknown"].includes(t.state));
  }
  category(e, t, n, s) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${J(t)}
          @change=${(a) => n(a.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : f}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = e.openings?.items ?? cr(this.hass, e), n = tr(e), s = !n.length, a = e.openings?.enabled ?? (!!e.openings || n.some((h) => ei(e, h) && V(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), r = (h) => this.changeConfig({ ...e, openings: { ...e.openings ?? { enabled: a }, items: h } }), o = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), c = Zt(this.hass, "opening", e.area), l = new Map(t.map((h) => [h.entity, h])), u = (h) => r(h?.map((m) => l.get(m) ?? { entity: m })), d = ot(t, ({ entity: h }) => h, (h, m) => {
      const { entity: b } = h, g = c.find(($) => $.id === b)?.label ?? b, y = ($) => r(t.map((x) => x === h ? { ...h, ...$ } : x)), v = ($) => {
        const x = [...t], k = m + $;
        k < 0 || k >= x.length || ([x[m], x[k]] = [x[k], x[m]], r(x.map((w) => ({ ...w, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${b}>
        <summary>${g}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${($) => y({ type: R($) })}>
              ${ze({ auto: "Automatique", ...Object.fromEntries(Object.entries(Qe).map(([$, x]) => [$, x.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([$, x]) => this.selector(
        x,
        { icon: {} },
        h[$],
        (k) => y({ [$]: typeof k == "string" ? k.trim() : void 0 }),
        () => p`<label>${x}<input .value=${J(h[$] ?? "")} placeholder="mdi:door"
                @change=${(k) => y({ [$]: R(k).trim() })}></label>`
      ))}
          ` : f}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${($) => y({ visibility: R($) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${g}`} aria-disabled=${String(m === 0)} @click=${() => v(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${g}`} aria-disabled=${String(m === t.length - 1)} @click=${() => v(1)}>↓</button>
          </div>
        </fieldset>
      </details>`;
    });
    return {
      display: p`<details><summary>Ouvertures</summary><fieldset>
        ${this.checkbox(
        "Activer : Ouvertures",
        a,
        (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } })
      )}
        ${a ? d : f}
      </fieldset></details>`,
      sources: p`<details><summary>Sources des ouvertures</summary><fieldset aria-label="Ouvertures">
        ${this.picker("Ajouter une ouverture", "opening", s ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity), !0, u, s, o)}
      </fieldset></details>`,
      legacy: n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
        const m = e.metrics?.[h.key], b = [...new Set(m?.entities)], y = ei(e, h) && V(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && b.length > 0 && b.every(($) => !l.has($)), v = () => {
          const $ = m?.opening_icon && Dt[m.opening_icon], x = b.map((A) => ({
            entity: A,
            type: "custom",
            icon: $ && $.closed || m?.icon?.trim() || h.inactiveIcon,
            open_icon: $ && $.open || m?.icon?.trim() || h.icon,
            visibility: m?.opening_visibility === "open" ? "open" : "always",
            legacy_group: h.key
          })), k = { ...e.metrics };
          delete k[h.key];
          const w = $n(e), M = (A) => {
            const C = A.legacy_group, E = !C || e.indicator_order?.includes("openings") && !e.indicator_order.includes(C);
            return w.indexOf(E ? "openings" : C) * 3 + (C === "doors" ? 0 : C === "windows" ? 1 : 2);
          }, _ = [...t, ...x].sort((A, C) => M(A) - M(C)), S = {
            ...e,
            [h.field]: void 0,
            metrics: k,
            openings: { ...e.openings, items: _ }
          };
          delete S[h.field], this.changeConfig(S);
        };
        return p`${this.renderMetric(e, h)}
              ${y ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${v}>Séparer : ${h.label}</button>` : f}`;
      })}
      </fieldset></details>` : f
    };
  }
  renderMetric(e, t, n = !0) {
    const { key: s, label: a, field: r } = t, o = e.metrics?.[s], c = ei(e, t) && V(o) && o?.opening_visibility !== "hidden", l = o?.mode ?? "icon";
    return this.category(a, c, (u) => {
      const d = { ...o };
      u && (delete d.visible, d.mode === "hidden" && delete d.mode, d.opening_visibility === "hidden" && delete d.opening_visibility), this.changeConfig({ ...e, [r]: u, ...u && o ? { metrics: { ...e.metrics, [s]: d } } : {} });
    }, p`${c ? p`<fieldset aria-label=${a}>
      ${n ? this.picker(a, t, o?.entities, !0, (u) => this.changeMetric(s, "entities", u)) : f}
      <label>Afficher
        <select data-value=${o?.active_only || o?.opening_visibility === "open" ? "open" : "always"}
          @change=${(u) => s === "presence" ? this.changeMetric(s, "active_only", R(u) === "open") : this.changeMetric(s, "opening_visibility", R(u))}>
          <option value="always">Toujours</option><option value="open">${s === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${l !== "value" ? p`<details><summary>Pictogramme</summary><fieldset>
             ${s === "doors" || s === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(u) => {
      this.changeMetric(s, "opening_icon", R(u) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Dt).map(([u, d]) => p`<option value=${u}>${d.label}</option>`)}
                 </select>
               </label>` : f}
        ${o?.opening_icon ? f : this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (u) => this.changeMetric(s, "icon", typeof u == "string" && u.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${J(o?.icon ?? "")} placeholder=${t.icon}
            @change=${(u) => this.changeMetric(s, "icon", R(u).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : f}
    </fieldset>` : f}`);
  }
  precisionSelection(e) {
    return p`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(R(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => p`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return p`
      <label><input type="checkbox" .checked=${J(t)}
          @change=${(s) => n(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [he[0], he[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
    for (const [_, S] of Object.entries(this.hass?.entities ?? {})) {
      if (!_.startsWith("sensor.") || !S?.device_id || S.hidden || S.entity_category) continue;
      const A = z(this.hass?.states, _);
      (!A || !A.attributes.device_class && ["unknown", "unavailable"].includes(A.state)) && r.add(S.device_id);
    }
    const o = t.map((_) => Zt(this.hass, _, e.area).filter((S) => {
      const A = z(this.hass?.entities, S.id);
      if (!S.matching || A?.hidden || A?.entity_category) return !1;
      const C = A?.device_id, E = z(this.hass?.devices, C);
      return C && E && a.set(C, E.name_by_user || E.name || C), !0;
    })), c = o.map((_) => _.filter((S) => !s || z(this.hass?.entities, S.id)?.device_id === s)), l = (_) => {
      const S = { ...e.metrics }, A = { ...e, metrics: S, ambient_device: _ || void 0 };
      if (_) for (const [C, E] of t.entries()) {
        const N = o[C].filter((j) => z(this.hass?.entities, j.id)?.device_id === _).map((j) => j.id), I = S[E.key];
        S[E.key] = { ...I, entities: N.length === 1 && !r.has(_) ? N : [] }, A[E.field] = N.length > 0, N.length && !V(I) && (S[E.key] = { ...S[E.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(A);
    }, u = (_) => e[`show_${_}`] !== !1 && V(e.metrics?.[_]), d = e.history ?? {}, h = (_) => this.changeConfig({ ...e, history: { ...d, ..._ } }), m = t.filter(({ key: _ }) => u(_) && e.metrics?.[_]?.mode !== "console"), b = d.style && d.style !== "off" && m.some(({ key: _ }) => d[_] !== !1), g = d.profile ?? "custom", y = To(Ma(
      this.hass?.themes?.darkMode,
      tt(e) === "immersive",
      e.background_opacity
    )), v = ti(this.hass, e.area), $ = z(this.hass?.areas, e.area), x = this.advanced.has("ambient"), k = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, w = e.background?.cozy && k[e.background.cozy], M = (_, S) => {
      const [A, C] = Xt(d, _);
      return p`${["min", "max"].map((E, N) => p`<label>${S} · ${N ? "maximum" : "minimum"} (${_ === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${J(String(N ? C : A))}
          @change=${(I) => {
        const j = I.target, U = j.valueAsNumber;
        if (!Number.isFinite(U) || (N ? U <= A : U >= C) || _ === "humidity" && (U < 0 || U > 100)) {
          j.value = String(N ? C : A), j.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), j.reportValidity(), j.setCustomValidity("");
          return;
        }
        h({ [`${_}_${E}`]: U });
      }}></label>`)}`;
    };
    return {
      sources: p`<details><summary>Sources de température et d’humidité</summary><fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(_) => l(R(_))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !a.has(s) ? p`<option value=${s}>Appareil indisponible</option>` : f}
          ${Array.from(a, ([_, S]) => p`<option value=${_}>${S}</option>`)}
        </select></label>
        ${t.map((_, S) => {
        const { key: A, label: C } = _, E = e.metrics?.[A], N = E?.entities, I = x ? Zt(this.hass, _, e.area) : c[S], j = N?.[0], U = [];
        return N || _n(this.hass, _, E, $, v, U), s && !I.length && !j ? f : p`${s && I.length === 1 && j === I[0].id ? f : p`<label>${C}<select aria-label=${C} data-value=${j ?? (N || s ? "-" : "")}
            @change=${(H) => {
          const ce = R(H);
          this.changeMetric(A, "entities", ce === "-" ? [] : ce ? [ce] : void 0);
        }}>
            ${s ? f : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${j && !I.some((H) => H.id === j) ? p`<option value=${j}>${j} · à vérifier</option>` : f}
            ${I.map((H) => p`<option value=${H.id}>${H.local ? "Zone · " : ""}${H.label}</option>`)}
          </select></label>
          ${U[0] ? p`<small data-auto-source=${A}>Détecté dans la zone ·
            ${I.find((H) => H.id === U[0])?.label ?? U[0]}</small>` : f}
          ${(N ?? U).filter((H) => this.sourceUnavailable(H)).map((H) => p`<small>Source indisponible · ${H}</small>`)}
          ${N && N.length > 1 ? p`<small>Sources configurées : ${N.join(", ")}.</small>` : f}
          ${!j && s && r.has(s) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !j && (s ? I.length > 1 : !N && I.filter((H) => H.local).length > 1 && !xn(t[S], z(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : f}`}`;
      })}
        ${this.checkbox("Inclure les capteurs atypiques", x, (_) => {
        _ ? this.advanced.add("ambient") : this.advanced.delete("ambient"), this.requestUpdate();
      })}
      </fieldset></details>`,
      display: this.category(
        "Ambiance intérieure",
        n,
        (_) => this.changeConfig({ ...e, ambient_enabled: _ }),
        p`<fieldset>
        ${t.map(({ key: _, field: S }, A) => this.checkbox(
          `Afficher ${A ? "l’humidité" : "la température"}`,
          u(_),
          (C) => {
            const E = { ...e.metrics?.[_] };
            C && (delete E.visible, E.mode === "hidden" && delete E.mode), this.changeConfig({ ...e, [S]: C, ...e.metrics?.[_] ? { metrics: { ...e.metrics, [_]: E } } : {} });
          }
        ))}
        ${m.some((_) => _.key === "temperature") ? p`
          ${this.checkbox(
          "Afficher la tendance thermique",
          (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
          (_) => this.changeMetric("temperature", "show_trend", _)
        )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : f}` : f}
        ${m.length ? p`<label>Historique graphique<select data-value=${d.style === "wave" ? "fine" : d.style ?? "off"}
          @change=${(_) => h({ style: R(_) })}>${ze(xa)}</select></label>
          ${d.style && d.style !== "off" ? m.map(({ key: _, label: S }) => this.checkbox(`Historique · ${S}`, d[_] !== !1, (A) => h({ [_]: A }))) : f}
        ` : f}
      </fieldset>`
      ),
      appearance: n && b ? p`<details><summary>Apparence des courbes</summary><fieldset>
          ${d.coloring !== "comfort" ? m.filter(({ key: _ }) => d[_] !== !1).map(({ key: _, label: S }) => p`<label>Couleur · ${S}
              <input type="color" aria-label=${`Couleur · ${S}`} .value=${d[`${_}_color`] ?? y[_]}
                @input=${(A) => h({ [`${_}_color`]: R(A) })}>
            </label>`) : f}
          ${b && Sa(d.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${d.width ?? "card"}
              @change=${(_) => h({ width: R(_) })}>${ze(_a)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${d.layout ?? "overlay"}
              @change=${(_) => h({ layout: R(_) })}>${ze(ka)}</select></label>
            ${this.checkbox("Différencier les courbes", !!d.differentiate, (_) => h({ differentiate: _ }))}
          ` : f}
          ${b ? p`<label>Coloration<select data-value=${d.coloring ?? "fixed"}
            @change=${(_) => h({ coloring: R(_) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : f}
          <label>Opacité des courbes · ${d.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(d.opacity ?? 42)}
            @input=${(_) => h({ opacity: Number(R(_)) })}></label>
      </fieldset></details>` : f,
      advanced: n && m.length ? p`<details><summary>Courbes et confort</summary><fieldset>
          ${this.checkbox("Colorer également les valeurs actuelles", !!d.color_values, (_) => h({ color_values: _ }))}
          ${d.color_values || b && d.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${g} @change=${(_) => h({ profile: R(_) })}>
              ${Object.entries(li).map(([_, [S]]) => p`<option value=${_}>${S}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${Xt(d, "temperature").join(" à ")} °C · ${Xt(d, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!d.profile && w ? p`<small>Suggestion d’après l’illustration : ${li[w][0]}.</small>` : f}
            ${g === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: _ }) => d.color_values || d[_] !== !1).map(({ key: _, label: S }) => M(_, S))}
            </fieldset></details>` : f}` : f}
          ${b ? p`
            <label>Période<select data-value=${d.period ?? 6} @change=${(_) => h({ period: Number(R(_)) })}>
              ${[3, 6, 12, 24].map((_) => p`<option value=${_}>${_} h</option>`)}</select></label>` : f}
      </fieldset></details>` : void 0
    };
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], a = !!s && s.enabled !== !1, r = s?.information ?? a, o = e.lighting ?? {}, c = e.climate ?? {}, l = at(c), u = (A) => {
      const C = { enabled: a, information: r, ...s, ...A };
      !n && !s && (C.auto_entity = !0);
      for (const E of Object.keys(C)) C[E] === void 0 && delete C[E];
      this.changeConfig({ ...e, [t]: C });
    }, d = $i(this.hass, e.area, "climate"), h = c.entity ?? (c.auto_entity && d.length === 1 ? d[0] : void 0), m = z(this.hass?.states, h), { modes: b, single: g, range: y, on: v, off: $ } = gr(m), x = g || y, k = {
      band_icon: r && l.band_icon,
      band_name: r && l.band_name,
      band_targets: r && l.band_targets
    }, w = (A) => {
      const C = { ...k, ...A };
      u({ ...C, information: !0 });
    }, M = Wn(this.hass, e.area, o).map(({ id: A }) => fr(z(this.hass?.states, A))), _ = n ? p`
      ${this.picker(
      "Éclairage global",
      "light",
      o.global_entity ? [o.global_entity] : [],
      !1,
      (A) => u({ global_entity: A?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      o.entities,
      !0,
      (A) => u({ entities: A }),
      !0,
      o.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      c.entity ? [c.entity] : c.auto_entity ? void 0 : [],
      !1,
      (A) => u({ entity: A?.[0], auto_entity: A === void 0 })
    ), S = n ? "Éclairage" : "Chauffage et climatisation";
    return {
      sources: p`<details><summary>${n ? "Sources de l’éclairage" : "Source du chauffage"}</summary>
        <fieldset>${_}</fieldset></details>`,
      display: p`<details><summary>${S}</summary><fieldset>
        ${n ? p`<label>Affichage<select data-value=${r ? o.display ?? "both" : "hidden"}
          @change=${(A) => u({
        information: R(A) !== "hidden",
        display: R(A) === "hidden" ? o.display : R(A)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox(
        "Afficher le chauffage / la climatisation",
        r,
        (A) => u({ information: A, ...A && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} })
      )}
          ${r ? p`
          ${this.checkbox("Afficher l’icône du mode", k.band_icon, (A) => w({ band_icon: A }))}
          ${this.checkbox("Afficher le nom du mode", k.band_name, (A) => w({ band_name: A }))}
          ${x || k.band_targets || !m ? this.checkbox(
        "Afficher les consignes",
        k.band_targets,
        (A) => w({ band_targets: A })
      ) : f}
          ${k.band_icon || k.band_name || k.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!c.hide_icon_when_off,
        (A) => w({ hide_icon_when_off: A })
      ) : f}` : f}`}
        ${r ? p`
          <fieldset>
            ${Object.entries(n ? fe : xe).map(([A, { label: C }]) => {
        if (n && A !== "power" && !M.some((j) => j?.[`show_${A}`]) || !n && (A === "target_temperature" && !x || !h || A === "current_temperature" && m?.attributes.current_temperature === void 0)) return f;
        const E = s?.readings ?? {}, N = z(E, A), I = (j) => u({ readings: { ...E, [A]: { ...N, ...j } } });
        return !n && (c.display || l.explicit) && A !== "current_temperature" ? f : p`${this.checkbox(C, V(N), (j) => I({ visible: j, mode: N?.mode === "hidden" ? void 0 : N?.mode }))}
                ${V(N) ? p`<label>Icône · ${C}
                  <input .value=${J(N?.icon ?? "")} placeholder="Par défaut"
                    @change=${(j) => I({ icon: R(j).trim() })}></label>` : f}`;
      })}
          </fieldset>
        ` : f}
      </fieldset></details>`,
      actions: p`<details><summary>${S}</summary><fieldset>
        ${this.checkbox("Commandes", a, (A) => u({ enabled: A }))}
        ${a ? n ? p`
          ${Object.entries(Ja).map(([A, C]) => {
        const E = A;
        return E !== "show_color_temperature" && (E === "show_power" || M.some((N) => N?.[E])) ? this.checkbox(
          C,
          o[E] !== !1,
          (N) => u({ [E]: N })
        ) : f;
      })}
          ${o.show_power !== !1 && (o.global_entity || r && M.length === 1) ? p`
            <label>Appui<select data-value=${o.tap_details ? "details" : "toggle"}
              @change=${(A) => u({ tap_details: R(A) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir la fiche Home Assistant</option>
            </select></label>
            ${o.tap_details ? f : this.checkbox(
        "Ouvrir la fiche Home Assistant par appui long",
        !o.disable_hold,
        (A) => u({ disable_hold: !A })
      )}` : f}
        ` : h ? p`
          ${Object.entries(Ka).map(([A, C]) => {
        const E = A;
        return E === "show_setpoint" && g || E === "show_turn_on" && v || E === "show_turn_off" && ($ || b?.includes("off")) ? this.checkbox(C, c[E] !== !1, (N) => u({ [E]: N })) : f;
      })}
          ${b?.some((A) => Object.hasOwn(He, A)) ? p`<strong>Modes proposés</strong>` : f}
          ${Object.entries(He).filter(([A]) => b?.includes(A)).map(([A, C]) => this.checkbox(
        C,
        c.modes?.[A] !== !1,
        (E) => u({ modes: { ...c.modes, [A]: E } })
      ))}
        ` : f : f}
      </fieldset></details>`
    };
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), a = n[s], r = e.scene ? bn(e.scene) : e.url, o = (l) => t({
      ...e,
      zones: n.map((u, d) => d === s ? { ...u, ...l } : u)
    }), c = (l, u, d) => this.picker(l, "zone", u ? [u] : [], !1, (h) => {
      h?.[0] && d(h[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? Tt(n.length, c("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : f}
        ${a ? p`
          <label>Zone active<select data-value=${s} @change=${(l) => {
      this.zoneIndex = Number(R(l)), this.requestUpdate();
    }}>${n.map((l, u) => p`<option value=${u}>${u + 1} · ${l.entity}</option>`)}</select></label>
          ${c("Entité de la zone", a.entity, (l) => o({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const u = l.currentTarget.getBoundingClientRect(), d = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      o({ x: d((l.clientX - u.left) / u.width), y: d((l.clientY - u.top) / u.height) });
    }}>
              <img alt="" src=${r ?? ""} referrerpolicy="no-referrer">
              ${n.map((l, u) => p`<b ?data-current=${u === s}
                style=${`left:${l.x}%;top:${l.y}%`}>${u + 1}</b>`)}
            </button>` : f}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, u]) => p`<label>${u} · ${a[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(a[l] ?? 100)}
                @input=${(d) => o({ [l]: d.target.valueAsNumber })}>
            </label>`)}
          ${a.layer ? f : p`
            ${a.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!a.dynamic,
      (l) => o({ dynamic: l })
    ) : f}
            <label>Teinte fixe ou de repli <input type="color" .value=${a.color ?? "#ffad56"}
              @change=${(l) => o({ color: R(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${J(a[l] ?? "")}
              @change=${(u) => {
      const d = u.target;
      d.setCustomValidity(!d.value || bi(d.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), d.reportValidity() && o({ mask: void 0, layer: void 0, [l]: d.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, u) => u !== s) })}>
            Supprimer cette zone</button>` : f}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (r, o = !1) => {
      const c = { ...e };
      o && (c.mode = r ? "immersive" : "standard");
      const l = { ...t };
      delete l.url, delete l.scene, delete l.cozy, o && t.cozy !== r?.cozy && delete l.sources, r || Object.keys(l).length ? c.background = { ...l, ...r } : delete c.background, this.changeConfig(c);
    }, s = this.renderRoot.querySelector(".decor-gallery")?.open, a = t.cozy ?? (t.scene || t.url ? void 0 : "salon");
    return {
      basic: p`<details class="decor-gallery" @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !a)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(Xe).map((r) => p`
            <button type="button" aria-pressed=${String(a === r)}
              @click=${() => n({ cozy: r }, !0)}>
              <img alt="" loading="lazy" src=${gi(r)}>Cozy · ${r === "salon-rustique" ? "Salon rustique" : At[r][0]}
            </button>`) : f}
        </div>
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(At).map((r) => p`
              <button type="button" aria-pressed=${String(t.scene === r)}
                @click=${() => n({ scene: r }, !0)}>
                <img alt="" loading="lazy" src=${bn(r)}
                  @error=${(o) => {
        o.target.hidden = !0;
      }}>${At[r][0]}
              </button>`) : f}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : f}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${J(t.url ?? "")}
            @input=${(r) => {
        const o = r.target;
        o.setCustomValidity(!o.value || Ga(o.value) ? "" : "Chemin local ou URL HTTPS attendu.");
      }}
            @change=${(r) => {
        const o = r.target;
        o.reportValidity() && n(o.value ? { url: o.value } : void 0, !0);
      }}>
        </label>
      </fieldset>
    </details>`,
      sources: a ? p`<details><summary>Sources lumineuses du décor</summary><fieldset>
        <small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Xe[a].map((r, o) => {
        if (fn(a, o) === "binary_sensor") return f;
        const c = t.sources?.[o] || void 0, l = fn(a, o);
        return Tt(`${a}-${o}`, this.picker(r, l, c ? [c] : [], !1, (u) => {
          const d = Xe[a].map((h, m) => t.sources?.[m] ?? "");
          d[o] = u?.[0] ?? "", n({ ...t, cozy: a, sources: d });
        }, !1));
      })}
      </fieldset></details>` : f,
      framing: p`<details><summary>Cadrage du décor</summary><fieldset>
        ${[
        ["x", "Position horizontale", 50],
        ["y", "Position verticale", 50],
        ["zoom", "Zoom", 100],
        ["shade", "Voile de contraste", a === "salon-rustique" ? 0 : 8],
        ["opacity", "Opacité de l’image", 100]
      ].map(([r, o, c]) => p`
          <label>${o} · ${t[r] ?? c} %
            <input type="range" min=${r === "zoom" ? 100 : 0} max=${r === "zoom" ? 300 : 100}
              .value=${String(t[r] ?? c)}
              @input=${(l) => n({ ...t, [r]: l.target.valueAsNumber })}>
          </label>`)}
      </fieldset></details>`,
      zones: t.scene || t.url ? p`<details><summary>Éclairage de l’image</summary><fieldset>
          ${this.checkbox(
        "Activer les zones sur cette image",
        t.interactive !== !1,
        (r) => n({ ...t, interactive: r })
      )}
          ${t.interactive === !1 ? f : this.zoneEditor(t, n)}
      </fieldset></details>` : f
    };
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && it(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Yt(this.hass?.areas, e.area)), n = [...new Set($n(e, t).map((a) => yn(a) ? "openings" : a))], s = (a, r) => {
      if (r < 0 || r >= n.length || n[r] === a) return;
      const o = n.filter((c) => c !== a);
      o.splice(r, 0, a), this.changeConfig({ ...e, indicator_order: o });
    };
    return p`<ol class="indicator-order">
          ${ot(n, (a) => a, (a, r) => p`
            <li @dragover=${(o) => {
      this.draggedGroup && o.preventDefault();
    }}
                @drop=${(o) => {
      this.draggedGroup && (o.preventDefault(), yn(this.draggedGroup) || s(this.draggedGroup, r), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${et[a]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(o) => {
      this.draggedGroup = a, o.dataTransfer?.setData("text/plain", et[a]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${et[a]}`} aria-disabled=${String(r === 0)}
                @click=${() => s(a, r - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${et[a]}`} aria-disabled=${String(r === n.length - 1)}
                @click=${() => s(a, r + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return f;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((v) => {
      const $ = Yt(t, v);
      return $ ? [{ id: v, name: $ }] : [];
    }).sort((v, $) => v.name.localeCompare($.name)), s = e.area && !Yt(t, e.area), { manual: a, ...r } = Ya, o = e.background, c = tt(e) === "immersive", l = c ? this.gallery(e) : void 0, u = this.ambient(e), d = this.renderOpenings(e), h = this.equipment(e, "lighting"), m = this.equipment(e, "climate"), b = o?.sources?.[4], g = (v) => {
      const $ = Xe["salon-rustique"].map((x, k) => k === 4 ? v : o?.sources?.[k] ?? "");
      this.changeConfig({ ...e, background: { ...o, sources: $ } });
    }, y = he[2];
    return this.navigation.render({
      essentials: p`
        ${this.selector(
        "Zone",
        { area: {} },
        e.area,
        (v) => this.changeText("area", typeof v == "string" ? v : ""),
        () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(v) => this.changeText("area", R(v))}>
              <option value="">Aucune zone</option>
              ${s ? p`<option value=${e.area}>Zone indisponible</option>` : f}
              ${n.map(({ id: v, name: $ }) => p`<option value=${v}>${$}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : f}
          `
      )}
          <label>Mode de la carte
            <select data-value=${tt(e)} @change=${(v) => this.changeConfig({
        ...e,
        mode: R(v)
      })}>
              <option value="standard">Standard</option><option value="immersive">Immersif</option>
            </select>
          </label>
      `,
      sources: { summary: "Capteurs, ouvertures et rattachements du décor", fields: p`
        ${u.sources}
        ${d.sources}
        ${d.legacy}
        <details><summary>Source de présence</summary><fieldset>
          ${this.picker(y.label, y, e.metrics?.presence?.entities, !0, (v) => this.changeMetric("presence", "entities", v))}
        </fieldset></details>
        ${h.sources}
        ${m.sources}
        ${l?.sources}
          ${c && o?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!b || this.advanced.has("fire"), (v) => {
        v ? this.advanced.add("fire") : (this.advanced.delete("fire"), g("")), this.requestUpdate();
      }, p`<fieldset>${this.picker(
        "Foyer (capteur passif)",
        "binary_sensor",
        b ? [b] : [],
        !1,
        (v) => g(v?.[0] ?? ""),
        !1
      )}</fieldset>`) : f}
      ` },
      display: p`
        <details><summary>Titre et disposition</summary><fieldset>
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([v, $]) => this.checkbox(
        $,
        e[v] !== !1,
        (x) => this.changeConfig({ ...e, [v]: x })
      ))}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${J(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(v) => this.changeText("name", R(v))}>
        ` : f}
        ${e.show_name !== !1 ? p`
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${J(String(e.title_size ?? 24))}
              @change=${(v) => {
        const $ = v.target;
        $.value && $.reportValidity() && this.changeConfig({ ...e, title_size: $.valueAsNumber });
      }}>
          </label>
        ` : f}

        ${!e.mode && !e.band && tt(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? wn}
          @change=${(v) => this.changeConfig({
        ...e,
        presentation: R(v)
      })}>
          ${ze(r)}
          ${e.presentation === "manual" ? p`<option value="manual">${a}</option>` : f}
        </select>` : f}
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(v) => this.changeConfig({
        ...e,
        band: R(v)
      })}>${ze(Xa)}</select>
        </label>
        </fieldset></details>
        ${u.display}
        <details><summary>Valeurs et pictogrammes</summary><fieldset>
          ${e.ambient_enabled !== !1 ? [he[0], he[1]].map(({ field: v, key: $, label: x }) => {
        const k = e.metrics?.[$];
        if (e[v] === !1 || !V(k)) return f;
        const w = k?.mode === "icon" || !k?.mode && $ === "humidity";
        return p`<strong>${x}</strong>
              ${$ === "temperature" ? this.precisionSelection(k?.precision) : f}
              ${this.checkbox(`Icône · ${x}`, w, (M) => this.changeMetric($, "mode", M ? "icon" : "value"))}
              ${w ? this.selector(
          `Icône personnalisée · ${x}`,
          { icon: {} },
          k?.icon,
          (M) => this.changeMetric($, "icon", typeof M == "string" ? M : void 0),
          () => p`<label>Icône personnalisée · ${x}<input .value=${J(k?.icon ?? "")}
                  @change=${(M) => this.changeMetric($, "icon", R(M))}></label>`
        ) : f}`;
      }) : f}
        </fieldset></details>
        ${d.display}
        ${this.renderMetric(e, y, !1)}
        ${h.display}
        ${m.display}
        <details><summary>Ordre des indicateurs</summary>${this.renderIndicatorOrder(e)}</details>
      `,
      appearance: p`
          ${Mi(e, (v, $) => {
        const x = { ...e };
        $ === void 0 ? delete x[v] : x[v] = $, this.changeConfig(x);
      })}
        ${l?.basic}
        ${l?.framing}
        ${l?.zones}
        <details><summary>Icône et illumination</summary><fieldset>
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${it(e)} @change=${(v) => this.changeConfig({
        ...e,
        room_icon: R(v)
      })}>${ze(Qa)}</select>
        </label>
        ${it(e) === "custom" ? this.selector(
        "Icône personnalisée de la pièce",
        { icon: {} },
        e.area_icon,
        (v) => this.changeText("area_icon", typeof v == "string" ? v.trim() : ""),
        () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${J(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(v) => this.changeText("area_icon", R(v).trim())}>
          </label>`
      ) : f}
        ${c ? f : p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(v) => this.changeConfig({
        ...e,
        illumination: R(v)
      })}>${ze(er)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${J(String(e.illumination_intensity ?? 70))}
              @input=${(v) => this.changeConfig({
        ...e,
        illumination_intensity: v.currentTarget.valueAsNumber
      })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : f}
        `}
        ${it(e) !== "none" ? this.checkbox(
        "Colorer l’icône selon l’éclairage",
        e.color_icon ?? e.lighting?.show_indicator ?? !0,
        (v) => this.changeConfig({ ...e, color_icon: v })
      ) : f}
        </fieldset></details>
        ${u.appearance}
      `,
      actions: p`
        ${h.actions}
        ${m.actions}
          ${this.checkbox("Menu trois points", e.show_more !== !1, (v) => this.changeConfig({ ...e, show_more: v }))}
      `,
      advanced: u.advanced ? { summary: "Période et profils de confort", fields: u.advanced } : void 0
    });
  }
  static styles = [Rn, Ti, ee`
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
customElements.get(vn) || customElements.define(vn, Tl);
customElements.get(It) || customElements.define(It, El);
customElements.get(cn) || customElements.define(cn, Rc);
customElements.get(dt) || customElements.define(dt, Pc);
customElements.get(tn) || customElements.define(tn, ic);
customElements.get(lt) || customElements.define(lt, ec);
const Oe = window.customCards ??= [];
Oe.some(({ type: i }) => i === It) || Oe.push({
  type: It,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
Oe.some(({ type: i }) => i === dt) || Oe.push({
  type: dt,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
Oe.some(({ type: i }) => i === lt) || Oe.push({
  type: lt,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
customElements.get(Ki) || customElements.define(Ki, wo);
const ea = { today: fo, rain: go, week: bo };
for (const i of Object.keys(ea)) {
  const { tag: e, name: t, description: n } = _e[i];
  customElements.get(e) || customElements.define(e, ea[i]), Oe.some(({ type: s }) => s === e) || Oe.push({ type: e, name: t, description: n, preview: !0 });
}
