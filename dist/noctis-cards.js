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
    description: "Sept jours de prévisions de l’entité météo Home Assistant."
  }
}, ji = "noctis-weather-card-editor", zn = { field: "weather_entity", label: "Entité météo", domain: "weather" }, Ra = {
  today: [
    zn,
    { field: "outdoor_temperature_entity", label: "Capteur extérieur", domain: "sensor", device_class: "temperature" },
    { field: "sun_entity", label: "Source solaire", domain: "sun" },
    { field: "vigilance_entity", label: "Vigilance météo", domain: "sensor" }
  ],
  rain: [{ field: "rain_entity", label: "Pluie dans l’heure (Météo-France)", domain: "sensor", device_class: "timestamp" }],
  week: [zn]
};
function ja(n, e) {
  return typeof n == "string" && n.startsWith(`${e}.`) && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(n) ? n : void 0;
}
const Vt = globalThis, un = Vt.ShadowRoot && (Vt.ShadyCSS === void 0 || Vt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, hn = /* @__PURE__ */ Symbol(), En = /* @__PURE__ */ new WeakMap();
let Cs = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== hn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (un && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = En.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && En.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const fe = (n) => new Cs(typeof n == "string" ? n : n + "", void 0, hn), ae = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((i, s, a) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + n[a + 1], n[0]);
  return new Cs(t, n, hn);
}, Fa = (n, e) => {
  if (un) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), s = Vt.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = t.cssText, n.appendChild(i);
  }
}, Tn = un ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return fe(t);
})(n) : n;
const { is: La, defineProperty: Ha, getOwnPropertyDescriptor: Ua, getOwnPropertyNames: Wa, getOwnPropertySymbols: Ba, getPrototypeOf: Va } = Object, mi = globalThis, On = mi.trustedTypes, Ga = On ? On.emptyScript : "", Za = mi.reactiveElementPolyfillSupport, yt = (n, e) => n, Fi = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? Ga : null;
      break;
    case Object:
    case Array:
      n = n == null ? n : JSON.stringify(n);
  }
  return n;
}, fromAttribute(n, e) {
  let t = n;
  switch (e) {
    case Boolean:
      t = n !== null;
      break;
    case Number:
      t = n === null ? null : Number(n);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(n);
      } catch {
        t = null;
      }
  }
  return t;
} }, Ss = (n, e) => !La(n, e), Nn = { attribute: !0, type: String, converter: Fi, reflect: !1, useDefault: !1, hasChanged: Ss };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), mi.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Ze = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Nn) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, i, t);
      s !== void 0 && Ha(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: s, set: a } = Ua(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: s, set(o) {
      const r = s?.call(this);
      a?.call(this, o), this.requestUpdate(e, r, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Nn;
  }
  static _$Ei() {
    if (this.hasOwnProperty(yt("elementProperties"))) return;
    const e = Va(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(yt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(yt("properties"))) {
      const t = this.properties, i = [...Wa(t), ...Ba(t)];
      for (const s of i) this.createProperty(s, t[s]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, s] of t) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const s = this._$Eu(t, i);
      s !== void 0 && this._$Eh.set(s, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const s of i) t.unshift(Tn(s));
    } else e !== void 0 && t.push(Tn(e));
    return t;
  }
  static _$Eu(e, t) {
    const i = t.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof e == "string" ? e.toLowerCase() : void 0;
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
    for (const i of t.keys()) this.hasOwnProperty(i) && (e.set(i, this[i]), delete this[i]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Fa(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((e) => e.hostDisconnected?.());
  }
  attributeChangedCallback(e, t, i) {
    this._$AK(e, i);
  }
  _$ET(e, t) {
    const i = this.constructor.elementProperties.get(e), s = this.constructor._$Eu(e, i);
    if (s !== void 0 && i.reflect === !0) {
      const a = (i.converter?.toAttribute !== void 0 ? i.converter : Fi).toAttribute(t, i.type);
      this._$Em = e, a == null ? this.removeAttribute(s) : this.setAttribute(s, a), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const a = i.getPropertyOptions(s), o = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : Fi;
      this._$Em = s;
      const r = o.fromAttribute(t, a.type);
      this[s] = r ?? this._$Ej?.get(s) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, s = !1, a) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (a = this[e]), i ??= o.getPropertyOptions(e), !((i.hasChanged ?? Ss)(a, t) || i.useDefault && i.reflect && a === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: s, wrapped: a }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), a !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, a] of i) {
        const { wrapped: o } = a, r = this[s];
        o !== !0 || this._$AL.has(s) || r === void 0 || this.C(s, void 0, a, r);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(t)) : this._$EM();
    } catch (i) {
      throw e = !1, this._$EM(), i;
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
Ze.elementStyles = [], Ze.shadowRootOptions = { mode: "open" }, Ze[yt("elementProperties")] = /* @__PURE__ */ new Map(), Ze[yt("finalized")] = /* @__PURE__ */ new Map(), Za?.({ ReactiveElement: Ze }), (mi.reactiveElementVersions ??= []).push("2.1.2");
const pn = globalThis, qn = (n) => n, Yt = pn.trustedTypes, In = Yt ? Yt.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, zs = "$lit$", Se = `lit$${Math.random().toFixed(9).slice(2)}$`, Es = "?" + Se, Ka = `<${Es}>`, Re = document, kt = () => Re.createComment(""), At = (n) => n === null || typeof n != "object" && typeof n != "function", mn = Array.isArray, Ja = (n) => mn(n) || typeof n?.[Symbol.iterator] == "function", xi = `[ 	
\f\r]`, dt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Pn = /-->/g, Dn = />/g, Ne = RegExp(`>|${xi}(?:([^\\s"'>=/]+)(${xi}*=${xi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Rn = /'/g, jn = /"/g, Ts = /^(?:script|style|textarea|title)$/i, Os = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), p = Os(1), et = Os(2), se = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), Fn = /* @__PURE__ */ new WeakMap(), Pe = Re.createTreeWalker(Re, 129);
function Ns(n, e) {
  if (!mn(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return In !== void 0 ? In.createHTML(e) : e;
}
const Ya = (n, e) => {
  const t = n.length - 1, i = [];
  let s, a = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = dt;
  for (let r = 0; r < t; r++) {
    const c = n[r];
    let l, u, d = -1, h = 0;
    for (; h < c.length && (o.lastIndex = h, u = o.exec(c), u !== null); ) h = o.lastIndex, o === dt ? u[1] === "!--" ? o = Pn : u[1] !== void 0 ? o = Dn : u[2] !== void 0 ? (Ts.test(u[2]) && (s = RegExp("</" + u[2], "g")), o = Ne) : u[3] !== void 0 && (o = Ne) : o === Ne ? u[0] === ">" ? (o = s ?? dt, d = -1) : u[1] === void 0 ? d = -2 : (d = o.lastIndex - u[2].length, l = u[1], o = u[3] === void 0 ? Ne : u[3] === '"' ? jn : Rn) : o === jn || o === Rn ? o = Ne : o === Pn || o === Dn ? o = dt : (o = Ne, s = void 0);
    const m = o === Ne && n[r + 1].startsWith("/>") ? " " : "";
    a += o === dt ? c + Ka : d >= 0 ? (i.push(l), c.slice(0, d) + zs + c.slice(d) + Se + m) : c + Se + (d === -2 ? r : m);
  }
  return [Ns(n, a + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Mt {
  constructor({ strings: e, _$litType$: t }, i) {
    let s;
    this.parts = [];
    let a = 0, o = 0;
    const r = e.length - 1, c = this.parts, [l, u] = Ya(e, t);
    if (this.el = Mt.createElement(l, i), Pe.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = Pe.nextNode()) !== null && c.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(zs)) {
          const h = u[o++], m = s.getAttribute(d).split(Se), v = /([.?@])?(.*)/.exec(h);
          c.push({ type: 1, index: a, name: v[2], strings: m, ctor: v[1] === "." ? Qa : v[1] === "?" ? eo : v[1] === "@" ? to : fi }), s.removeAttribute(d);
        } else d.startsWith(Se) && (c.push({ type: 6, index: a }), s.removeAttribute(d));
        if (Ts.test(s.tagName)) {
          const d = s.textContent.split(Se), h = d.length - 1;
          if (h > 0) {
            s.textContent = Yt ? Yt.emptyScript : "";
            for (let m = 0; m < h; m++) s.append(d[m], kt()), Pe.nextNode(), c.push({ type: 2, index: ++a });
            s.append(d[h], kt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Es) c.push({ type: 2, index: a });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(Se, d + 1)) !== -1; ) c.push({ type: 7, index: a }), d += Se.length - 1;
      }
      a++;
    }
  }
  static createElement(e, t) {
    const i = Re.createElement("template");
    return i.innerHTML = e, i;
  }
}
function st(n, e, t = n, i) {
  if (e === se) return e;
  let s = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const a = At(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== a && (s?._$AO?.(!1), a === void 0 ? s = void 0 : (s = new a(n), s._$AT(n, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = s : t._$Cl = s), s !== void 0 && (e = st(n, s._$AS(n, e.values), s, i)), e;
}
class Xa {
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
    const { el: { content: t }, parts: i } = this._$AD, s = (e?.creationScope ?? Re).importNode(t, !0);
    Pe.currentNode = s;
    let a = Pe.nextNode(), o = 0, r = 0, c = i[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let l;
        c.type === 2 ? l = new rt(a, a.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(a, c.name, c.strings, this, e) : c.type === 6 && (l = new io(a, this, e)), this._$AV.push(l), c = i[++r];
      }
      o !== c?.index && (a = Pe.nextNode(), o++);
    }
    return Pe.currentNode = Re, s;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class rt {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, s) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = st(this, e, t), At(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== se && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ja(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && At(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Re.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Mt.createElement(Ns(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const a = new Xa(s, this), o = a.u(this.options);
      a.p(t), this.T(o), this._$AH = a;
    }
  }
  _$AC(e) {
    let t = Fn.get(e.strings);
    return t === void 0 && Fn.set(e.strings, t = new Mt(e)), t;
  }
  k(e) {
    mn(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, s = 0;
    for (const a of e) s === t.length ? t.push(i = new rt(this.O(kt()), this.O(kt()), this, this.options)) : i = t[s], i._$AI(a), s++;
    s < t.length && (this._$AR(i && i._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = qn(e).nextSibling;
      qn(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class fi {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, s, a) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = a, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = f;
  }
  _$AI(e, t = this, i, s) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) e = st(this, e, t, 0), o = !At(e) || e !== this._$AH && e !== se, o && (this._$AH = e);
    else {
      const r = e;
      let c, l;
      for (e = a[0], c = 0; c < a.length - 1; c++) l = st(this, r[i + c], t, c), l === se && (l = this._$AH[c]), o ||= !At(l) || l !== this._$AH[c], l === f ? e = f : e !== f && (e += (l ?? "") + a[c + 1]), this._$AH[c] = l;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Qa extends fi {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class eo extends fi {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class to extends fi {
  constructor(e, t, i, s, a) {
    super(e, t, i, s, a), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = st(this, e, t, 0) ?? f) === se) return;
    const i = this._$AH, s = e === f && i !== f || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, a = e !== f && (i === f || s);
    s && this.element.removeEventListener(this.name, this, i), a && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class io {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    st(this, e);
  }
}
const no = { I: rt }, so = pn.litHtmlPolyfillSupport;
so?.(Mt, rt), (pn.litHtmlVersions ??= []).push("3.3.3");
const ao = (n, e, t) => {
  const i = t?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const a = t?.renderBefore ?? null;
    i._$litPart$ = s = new rt(e.insertBefore(kt(), a), a, void 0, t ?? {});
  }
  return s._$AI(n), s;
};
const fn = globalThis;
let le = class extends Ze {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ao(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return se;
  }
};
le._$litElement$ = !0, le.finalized = !0, fn.litElementHydrateSupport?.({ LitElement: le });
const oo = fn.litElementPolyfillSupport;
oo?.({ LitElement: le });
(fn.litElementVersions ??= []).push("4.2.2");
const Be = (n) => n ?? f;
const Ce = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, gi = (n) => (...e) => ({ _$litDirective$: n, values: e });
let bi = class {
  constructor(e) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(e, t, i) {
    this._$Ct = e, this._$AM = t, this._$Ci = i;
  }
  _$AS(e, t) {
    return this.update(e, t);
  }
  update(e, t) {
    return this.render(...t);
  }
};
const qs = "important", ro = " !" + qs, B = gi(class extends bi {
  constructor(n) {
    if (super(n), n.type !== Ce.ATTRIBUTE || n.name !== "style" || n.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(n) {
    return Object.keys(n).reduce((e, t) => {
      const i = n[t];
      return i == null ? e : e + `${t = t.includes("-") ? t : t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${i};`;
    }, "");
  }
  update(n, [e]) {
    const { style: t } = n.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(e)), this.render(e);
    for (const i of this.ft) e[i] == null && (this.ft.delete(i), i.includes("-") ? t.removeProperty(i) : t[i] = null);
    for (const i in e) {
      const s = e[i];
      if (s != null) {
        this.ft.add(i);
        const a = typeof s == "string" && s.endsWith(ro);
        i.includes("-") || a ? t.setProperty(i, a ? s.slice(0, -11) : s, a ? qs : "") : t[i] = s;
      }
    }
    return se;
  }
});
const { I: co } = no, Ln = (n) => n, lo = (n) => n.strings === void 0, Hn = () => document.createComment(""), ut = (n, e, t) => {
  const i = n._$AA.parentNode, s = e === void 0 ? n._$AB : e._$AA;
  if (t === void 0) {
    const a = i.insertBefore(Hn(), s), o = i.insertBefore(Hn(), s);
    t = new co(a, o, n, n.options);
  } else {
    const a = t._$AB.nextSibling, o = t._$AM, r = o !== n;
    if (r) {
      let c;
      t._$AQ?.(n), t._$AM = n, t._$AP !== void 0 && (c = n._$AU) !== o._$AU && t._$AP(c);
    }
    if (a !== s || r) {
      let c = t._$AA;
      for (; c !== a; ) {
        const l = Ln(c).nextSibling;
        Ln(i).insertBefore(c, s), c = l;
      }
    }
  }
  return t;
}, qe = (n, e, t = n) => (n._$AI(e, t), n), uo = {}, gn = (n, e = uo) => n._$AH = e, ho = (n) => n._$AH, _i = (n) => {
  n._$AR(), n._$AA.remove();
};
const K = gi(class extends bi {
  constructor(n) {
    if (super(n), n.type !== Ce.PROPERTY && n.type !== Ce.ATTRIBUTE && n.type !== Ce.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!lo(n)) throw Error("`live` bindings can only contain a single expression");
  }
  render(n) {
    return n;
  }
  update(n, [e]) {
    if (e === se || e === f) return e;
    const t = n.element, i = n.name;
    if (n.type === Ce.PROPERTY) {
      if (e === t[i]) return se;
    } else if (n.type === Ce.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(i)) return se;
    } else if (n.type === Ce.ATTRIBUTE && t.getAttribute(i) === e + "") return se;
    return gn(n), e;
  }
});
function ct(n) {
  if (!(typeof n != "number" || !Number.isFinite(n)))
    return Math.min(100, Math.max(0, n));
}
function Is(n, e) {
  const t = { ...n };
  return e === void 0 ? delete t.background_opacity : t.background_opacity = e, t;
}
function yi(n, e, t = 100) {
  const i = ct(n), s = i ?? t;
  return p`
    <label>Opacité du fond
      <input type="range" min="0" max="100" step="1" aria-label="Opacité du fond"
        aria-valuetext=${`${s} %`} .value=${K(String(s))}
        @input=${(a) => e(a.currentTarget.valueAsNumber)}>
      <output>${s} %</output>
    </label>
    ${i === void 0 ? f : p`
      <button type="button" @click=${() => e(void 0)}>Reprendre l’opacité d’origine</button>
    `}
  `;
}
function O(n) {
  return n !== null && typeof n == "object" && !Array.isArray(n);
}
function E(n, e) {
  return e && n && Object.hasOwn(n, e) ? n[e] : void 0;
}
function Gt(n, e) {
  const t = E(n, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function vi(n, e) {
  n.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
function je(n, e) {
  n.dispatchEvent(new CustomEvent("hass-more-info", {
    detail: { entityId: e },
    bubbles: !0,
    composed: !0
  }));
}
function W(n) {
  if (!O(n) || typeof n.state != "string")
    return;
  const e = n.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Un = /* @__PURE__ */ new WeakMap();
function po(n) {
  return n !== void 0 && typeof n.subscribeMessage == "function";
}
function mo(n, e, t, i) {
  let s = Un.get(n);
  s || (s = /* @__PURE__ */ new Map(), Un.set(n, s));
  const a = `${t}:${e}`;
  let o = s.get(a);
  if (!o) {
    let r = function(_) {
      u && (b.forecast = _, c.forEach((g) => g(_)));
    };
    const c = /* @__PURE__ */ new Set();
    let l, u = !0, d = !1;
    async function h(_) {
      try {
        await _?.();
      } catch {
      }
    }
    const m = () => r(void 0), v = () => {
      d && w();
    }, b = { listeners: c, close: () => {
      u = !1, c.clear(), n.removeEventListener?.("ready", v), n.removeEventListener?.("disconnected", m), h(l);
    } };
    async function w() {
      d = !1;
      try {
        const _ = await n.subscribeMessage((g) => {
          O(g) && g.type === t && r(Array.isArray(g.forecast) ? g.forecast : void 0);
        }, { type: "weather/subscribe_forecast", entity_id: e, forecast_type: t });
        u ? l = _ : await h(_);
      } catch {
        d = !0, r(void 0);
      }
    }
    n.addEventListener?.("ready", v), n.addEventListener?.("disconnected", m), s.set(a, b), o = b, w();
  }
  return o.listeners.add(i), i(o.forecast), () => {
    o.listeners.delete(i), !o.listeners.size && s.get(a) === o && (s.delete(a), o.close());
  };
}
const Ot = {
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
function Ps(n) {
  return typeof n == "string" && Object.hasOwn(Ot, n);
}
const Wn = {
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
}, fo = {
  sunny: "clear-night",
  partlycloudy: "cloudy-night",
  cloudy: "cloudy-night",
  rainy: "rainy-night",
  lightning: "lightning-night",
  snowy: "snowy-night",
  fog: "fog-night"
};
function Bn(n, e = !1) {
  if (typeof n != "string" || !Object.hasOwn(Wn, n)) return;
  const { scene: t, name: i } = Wn[n];
  return { scene: e && fo[t] || t, name: e && n === "sunny" ? Ot["clear-night"] : i };
}
function Li(n) {
  if (typeof n != "string") return;
  const e = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.exec(n);
  if (!e) return;
  const t = Date.parse(n), [, i, s, a] = e, o = Date.parse(`${i}-${s}-${a}T00:00:00Z`);
  if (!(!Number.isFinite(t) || !Number.isFinite(o) || new Date(o).getUTCDate() !== Number(a)))
    return t;
}
function Ie(n) {
  if (typeof n != "number" && (typeof n != "string" || !n.trim())) return;
  const e = Number(n);
  return Number.isFinite(e) ? e : void 0;
}
function Vn(n) {
  const e = n?.locale?.language || "fr", t = n?.locale?.time_zone === "local" ? void 0 : n?.config?.time_zone, i = n?.locale?.time_format;
  return {
    number: new Intl.NumberFormat(e, { maximumFractionDigits: 1 }),
    hour: new Intl.DateTimeFormat(i === "system" ? void 0 : e, {
      timeZone: t,
      hour: "2-digit",
      minute: "2-digit",
      hour12: i === "12" ? !0 : i === "24" ? !1 : void 0
    }),
    weekday: new Intl.DateTimeFormat(e, { timeZone: t, weekday: "short" }),
    date: new Intl.DateTimeFormat(e, { timeZone: t, dateStyle: "long" }),
    dateKey: new Intl.DateTimeFormat("sv-SE", { timeZone: t, year: "numeric", month: "2-digit", day: "2-digit" })
  };
}
function go(n, e, t, i) {
  const s = i.format(t), a = /* @__PURE__ */ new Set();
  return (n ?? []).flatMap((r) => {
    if (!O(r)) return [];
    const c = Li(r.datetime);
    return c === void 0 ? [] : [{ timestamp: c, item: r }];
  }).sort((r, c) => r.timestamp - c.timestamp).filter(({ timestamp: r }) => {
    const c = e === "daily" ? i.format(r) : r;
    return (e === "daily" ? String(c) < s : r < t) || a.has(c) ? !1 : (a.add(c), !0);
  }).slice(0, e === "daily" ? 7 : 5);
}
const bo = "M6 17a4 4 0 0 1-.7-8A5.2 5.2 0 0 1 15 8a4.5 4.5 0 1 1 2.5 9Z", Gn = "M7 17a3 3 0 0 1 0-6 4.5 4.5 0 0 1 8-1 3.6 3.6 0 1 1 1.5 7Z", ht = "M5 14a4 4 0 0 1 .5-8A5 5 0 0 1 15 5a4.5 4.5 0 0 1 3 9", yo = "M20 15.5A8.6 8.6 0 0 1 8.5 4 8.8 8.8 0 1 0 20 15.5Z", vo = "M12 13l-4 5h4l-1 4 5-6h-4Z", $o = "M2 8c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 16c3-4 5 4 8 0s5 4 8 0 4 0 4 0", Zn = {
  sunny: "M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5",
  partlycloudy: Gn + "M4 10a3.5 3.5 0 0 1 5.5-4M7 1.5v2M2 4l1.5 1.5M1 8h1.5M11 4l1.5-1.5",
  cloudy: bo,
  rainy: ht + "M7 16l-2 4M12 16l-2 4M17 16l-2 4",
  lightning: ht + vo,
  snowy: ht + "M7 17v4m-2-2h4m8-3v4m-2-2h4m-7 2v3m-1.5-1.5h3",
  fog: ht + "M3 16h18M4 19h16M8 22h8",
  "clear-night": yo,
  "cloudy-night": Gn + "M8 4C8 6 9 7 11 8M8 4C5 4 3 7 4 10",
  wind: "M2 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h18a2 2 0 1 1-2 2M2 16h9a2 2 0 1 1-2 2",
  "rain-wind": ht + "M7 16l-2 3M12 16l-2 3M17 16l-2 3M21 19l-2 2",
  flood: "m5 10 7-6 7 6m-2-1v6m-10 0V9m3 6v-4h4v4M3 17q2-2 4 0t4 0 4 0 4 0 3 0m-19 3q2-2 4 0t4 0 4 0 4 0 3 0",
  cold: "M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3m-6 16 3-3 3 3m-11-8 4-1-1-4m13 5-4 1 1 4m-13-5 4 1-1 4m13-5-4-1 1-4",
  waves: $o,
  vigilance: "M10.7 4.1a1.5 1.5 0 0 1 2.6 0l8 14a1.5 1.5 0 0 1-1.3 2.2H4a1.5 1.5 0 0 1-1.3-2.2ZM12 9v4m0 3h.01"
}, wo = Object.keys(Ot);
function Dt(n, e) {
  const t = n ? Zn[n] ?? Zn[n.replace(/-night$/, "")] : void 0;
  return t ? e ? et`<svg viewBox="0 0 24 24" role="img" aria-label=${e}><path d=${t} /></svg>` : et`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${t} /></svg>` : et`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12h8" /></svg>`;
}
const Xt = {
  green: "Vigilance verte",
  yellow: "Vigilance jaune",
  orange: "Vigilance orange",
  red: "Vigilance rouge"
}, Qt = { green: 1, yellow: 2, orange: 3, red: 4 };
function ei(n) {
  return n.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();
}
function Ct(n) {
  if (typeof n != "string" && typeof n != "number") return;
  switch (ei(String(n)).replace(/^(?:niveau(?: de)? )?(?:vigilance |alerte )?/, "")) {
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
const Ds = [
  { icon: "wind", label: "Vent violent", names: ["vent violent", "vent"] },
  { icon: "rain-wind", label: "Pluie-inondation", names: ["pluie inondation", "pluie"] },
  { icon: "lightning", label: "Orages", names: ["orages", "orage"] },
  { icon: "flood", label: "Inondation", names: ["inondation", "inondations", "crues"] },
  { icon: "snowy", label: "Neige-verglas", names: ["neige verglas", "neige"] },
  { icon: "cold", label: "Grand-froid", names: ["grand froid"] },
  { icon: "waves", label: "Vagues-submersion", names: ["vagues submersion", "vague submersion", "vagues-submersion marine"] }
];
function xo(n) {
  const e = new Map(Object.entries(n ?? {}).map(([t, i]) => [ei(t), i]));
  return Ds.map(({ names: t }) => t.map((i) => Ct(e.get(ei(i)))).find((i) => i !== void 0));
}
const Kn = 6e4, pt = 60, Jn = [0, 5, 10, 15, 20, 25, 35, 45, 55], ki = { 0: "Temps sec", 1: "Pluie faible", 2: "Pluie modérée", 3: "Pluie forte" };
function _o(n) {
  if (typeof n == "string")
    switch (ei(n)) {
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
function ko(n, e, t) {
  const i = (k) => ({ status: k, intervals: [{ start: 0, end: pt }] });
  if (n === void 0 || n === "unavailable") return i("unavailable");
  const s = Li(n), a = s === void 0 ? -1 : (s - t) / Kn, o = a >= 0 && a < pt ? { minutes: Math.ceil(a) } : void 0, r = () => o ? { ...i("partial"), next: o } : i("unavailable");
  if (!O(e)) return r();
  const c = Li(e.forecast_time_ref);
  if (c === void 0) return r();
  const l = (t - c) / Kn;
  if (l < -10) return r();
  if (l >= pt) return i("expired");
  const u = e["1_hour_forecast"];
  if (!O(u)) return r();
  const d = /* @__PURE__ */ new Map();
  for (const [k, $] of Object.entries(u)) {
    const x = /^(\d{1,2})\s+min$/.exec(k.trim());
    x && Number(x[1]) < pt && d.set(Number(x[1]), _o($));
  }
  const h = [...d.keys()].sort((k, $) => k - $), m = h.every((k) => Jn.includes(k)) ? Jn : [.../* @__PURE__ */ new Set([0, ...h])], v = m.flatMap((k, $) => {
    const x = m[$ + 1] ?? pt, M = d.get(k);
    return M === void 0 || x - k <= 10 ? [{ start: k, end: x, level: M }] : [{ start: k, end: k + 10, level: M }, { start: k + 10, end: x }];
  }), y = v.filter((k) => k.end > l), b = y.some((k) => k.level !== void 0), w = y.some((k) => k.level === void 0), _ = y.find((k) => k.level !== void 0 && k.level > 0), g = _?.level ? { level: _.level, minutes: Math.max(0, Math.ceil(_.start - l)) } : w ? o : void 0;
  return {
    status: w ? b || g ? "partial" : "unavailable" : g ? "rain" : "dry",
    intervals: v,
    reference: c,
    elapsed: l,
    next: g
  };
}
const Ao = ae`
  :host {
    display: block;
    box-sizing: border-box;
    block-size: 100%;
    min-inline-size: 0;
  }
  ha-card {
    --ink: #e7eef4;
    --muted: #b6c4ce;
    --cyan: #a3d8e9;
    --rule: #435765;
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
  ha-card[data-light-text="false"] {
    --ink: var(--primary-text-color, #1d272e);
    --muted: var(--primary-text-color, #1d272e);
    --cyan: var(--primary-text-color, #1d272e);
  }
  .weather-backdrop, .weather-backdrop > *, .weather-art img {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .weather-backdrop {
    z-index: -1;
    overflow: hidden;
    border-radius: inherit;
    opacity: var(--weather-opacity, 1);
    background: #101d28;
    box-shadow: inset 0 0 0 1px #344956;
  }
  .weather-art { overflow: hidden; }
  .weather-art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity .65s ease;
  }
  .weather-art img[data-active] { opacity: 1; }
  .today .weather-art img { object-position: 70% 48%; }
  .rain .weather-art img { object-position: 65% 51%; }
  .weather-veil {
    background: linear-gradient(90deg, #0b1824f2 0%, #0c1925d3 34%, #0e1e2c70 75%, #11233053);
    box-shadow: inset 0 0 0 1px #435563ba;
    border-radius: inherit;
  }
  .rain .weather-veil { background: linear-gradient(90deg, #08131cfa, #0a1a26a8); }
  .week .weather-backdrop { background: linear-gradient(110deg, #101d28, #152533); }
  .weather-motion { display: none; }
  [data-motion] .weather-motion {
    display: block;
    mask-image: radial-gradient(ellipse at 82% 30%, black 2%, transparent 66%);
  }
  .weather-motion[data-effect="rain"] {
    background: repeating-linear-gradient(109deg, transparent 0 29px, #b3e0f132 30px 31px, transparent 32px 55px);
    animation: rain-drift 12s linear infinite;
  }
  .weather-motion[data-effect="snow"] {
    background: radial-gradient(circle, #ebf6ff8c 0 1px, transparent 2px) 7px 3px / 36px 41px,
      radial-gradient(circle, #d2ebff60 0 1px, transparent 2px) 17px 19px / 57px 53px;
    animation: snow-drift 24s linear infinite;
  }
  .weather-motion[data-effect="mist"] {
    background: radial-gradient(ellipse at 72% 45%, #aed1e737, transparent 49%);
    animation: mist-drift 22s ease-in-out infinite alternate;
  }
  @keyframes rain-drift { to { background-position: -55px 155px; } }
  @keyframes snow-drift { to { background-position: 43px 44px, 74px 72px; } }
  @keyframes mist-drift { to { transform: translateX(6%); } }
  @media (prefers-reduced-motion: reduce) {
    .weather-art img { transition: none; }
    [data-motion] .weather-motion { display: none; animation: none; }
  }

  .content {
    display: grid;
    align-content: start;
    gap: 5px;
    box-sizing: border-box;
    block-size: 100%;
    padding: 9px 11px;
    overflow: auto;
  }
  .today .content { gap: 5px; }
  header, .heading, .vigilance-status { display: flex; align-items: center; gap: 6px; min-inline-size: 0; }
  .heading { text-align: start; flex: 1; }
  h2, p, ol, ul { margin: 0; }
  h2 { font-size: 14px; font-weight: 680; line-height: 1.2; text-wrap: pretty; }
  .locality, .pressure, .status, .condition, .test { font-size: 11px; line-height: 1.2; color: var(--muted); }
  .locality {
    display: block;
    margin-top: 2px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .pressure { flex: none; margin-inline-start: auto; }
  .today .condition { color: var(--cyan); display: flex; justify-content: space-between; gap: 4px; }
  .test { font-weight: 700; }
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
  .heading > svg { color: var(--cyan); }
  .today .heading > svg { inline-size: 31px; block-size: 31px; }
  .heading > span { min-inline-size: 0; }
  .readings { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px; }
  .reading {
    display: grid;
    align-content: center;
    gap: 1px;
    min-inline-size: 0;
    padding: 3px 6px;
    background: #0e202bbb;
    border: 1px solid #536a7880;
    border-radius: 7px;
    color: #e7eef4;
  }
  .reading small { font-size: 10px; color: #b6c4ce; line-height: 1.15; }
  .reading strong { overflow-wrap: anywhere; font-size: 20px; font-weight: 680; line-height: 1.1; }
  .reading em { font-size: 11px; font-style: normal; color: #a3d8e9; }
  .hours, .days, .phenomena { display: grid; padding: 0; list-style: none; }
  .hours { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .days, .phenomena { grid-template-columns: repeat(7, minmax(0, 1fr)); }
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
  .hours svg, .days svg { color: var(--cyan); }
  .vigilance { display: grid; gap: 4px; border-top: 1px solid var(--rule); padding-top: 4px; }
  .vigilance-status { inline-size: fit-content; font-size: 11px; font-weight: 650; color: var(--level, var(--muted)); }
  [data-light-text="false"] .vigilance-status[data-level="green"] { --level: #075530; }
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
    color: var(--level, #a5b7c3);
    background: color-mix(in srgb, currentColor 10%, #152632);
    border: 1px solid color-mix(in srgb, currentColor 32%, #2a4352);
    border-radius: 6px;
  }
  .phenomenon svg { inline-size: 16px; block-size: 16px; }
  .rain .heading { inline-size: fit-content; }
  .rain-note { font-size: 12px; min-block-size: 1.2em; }
  .rain-note small { color: var(--muted); font-size: 10px; }
  .rain-track {
    position: relative;
    block-size: 13px;
    border-radius: 4px;
    isolation: isolate;
    background: #243746;
  }
  .rain-segment {
    position: absolute;
    inset-inline-start: var(--start);
    inline-size: calc(var(--end) - var(--start));
    inset-block-end: 0;
    box-sizing: border-box;
    border-inline-end: 1px solid #243746;
    block-size: var(--bar, 100%);
    background: var(--fill);
  }
  .rain-segment[data-level="1"] { --fill: #5cb2ca; --bar: 42%; }
  .rain-segment[data-level="2"] { --fill: #77cde4; --bar: 70%; }
  .rain-segment[data-level="3"] { --fill: #a0e3f2; }
  .rain-segment[data-level="missing"] { --fill: repeating-linear-gradient(135deg, #526470 0 2px, #243746 2px 6px); }
  .rain-now {
    position: absolute; inset-inline-start: var(--now); inset-block: -2px;
    border-inline-start: 1px solid #e5f4ff;
  }
  .rain-ticks { position: relative; min-block-size: 13px; font-size: 10px; color: var(--muted); }
  .rain-ticks time { position: absolute; inset-inline-start: var(--start); transform: translateX(-50%); white-space: nowrap; }
  .rain-ticks time::before {
    position: absolute; inset-inline-start: 50%; inset-block-start: -3px;
    block-size: 2px; border-inline-start: 1px solid currentColor; content: "";
  }
  .rain-ticks time:first-child { transform: none; }
  .rain-ticks time:last-child { transform: translateX(-100%); }
  .rain-ticks time:first-child::before { inset-inline-start: 0; }
  .rain-ticks time:last-child::before { inset-inline-start: auto; inset-inline-end: 0; }
  .rain-reference { font-size: 10px; color: var(--muted); }
  @container (max-width: 245px) {
    .content { padding-inline: 7px; }
    .pressure { display: none; }
    .hours time, .days time, .days small { font-size: 9px; }
    .days strong { font-size: 11px; }
    .days svg, .hours svg { inline-size: 15px; block-size: 15px; }
  }
  @container (max-width: 195px) {
    .today .heading > svg { inline-size: 24px; block-size: 24px; }
    .hours time { font-size: 8px; white-space: normal; overflow-wrap: anywhere; }
    .hours strong, .days strong { font-size: clamp(8px, 6.3cqi, 11px); overflow-wrap: anywhere; }
    .rain-ticks time:nth-child(even) { font-size: 0; }
    .reading { padding-inline: 3px; }
    .reading strong { font-size: 17px; }
  }
`, mt = 6e4, Mo = [0, 10, 20, 30, 40, 50, 60], Co = { daily: 1, hourly: 2 }, Rt = (n) => `${100 * n / 60}%`;
function Yn(n) {
  const e = `noctis-weather-${n}.webp`;
  return new URL(e, import.meta.url).href;
}
function jt(n, e) {
  const t = n?.attributes[e];
  return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
class bn extends le {
  static styles = Ao;
  static getConfigElement() {
    return document.createElement(ji);
  }
  config = {};
  homeAssistant;
  formats = Vn();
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
    t !== this.localeKey && (this.formats = Vn(e), this.localeKey = t), this.syncForecast(), this.requestUpdate();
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
    const e = this.kind === "rain" ? this.source("rain_entity", "sensor")?.attributes.forecast_time_ref : void 0, t = typeof e == "string" ? Date.parse(e) : 0, i = Number.isFinite(t) ? t % mt : 0;
    this.timer = window.setTimeout(this.refresh, mt - (Date.now() - i) % mt);
  };
  get testMode() {
    return this.kind === "today" && this.config.weather_test === !0;
  }
  source(e, t) {
    return E(this.homeAssistant?.states, ja(this.config[e], t));
  }
  clearForecast() {
    this.subscription?.release(), this.subscription = void 0, this.forecast = void 0;
  }
  syncForecast() {
    if (!this.isConnected || this.kind === "rain") return;
    const e = this.kind === "today" ? "hourly" : "daily", t = this.source("weather_entity", "weather"), i = this.homeAssistant?.connection, s = Ie(t?.attributes.supported_features) ?? 0;
    if (this.testMode || !t || !(s & Co[e]) || !po(i)) {
      this.clearForecast();
      return;
    }
    if (this.subscription?.connection === i && this.subscription.entity === t.entity_id || (this.clearForecast(), this.homeAssistant?.connected === !1)) return;
    const a = mo(i, t.entity_id, e, (o) => {
      this.forecast = o, this.requestUpdate();
    });
    this.subscription = { entity: t.entity_id, connection: i, release: a };
  }
  action(e, t, i, s, a) {
    return i ? p`<button type="button" class=${t} aria-label=${Be(s)}
      title=${Be(s)} data-level=${Be(a)} @click=${() => je(this, i.entity_id)}>${e}</button>` : p`<span class=${t} title=${Be(s)} data-level=${Be(a)}>${e}</span>`;
  }
  heading(e, t, i, s) {
    return p`<h2>${this.action(
      p`${t ? Dt(t) : f}
      <span>${e}${s ? p`<small class="locality">${s}</small>` : f}</span>`,
      "heading",
      i
    )}</h2>`;
  }
  reading(e, t, i, s) {
    const a = t === void 0 ? "—" : this.formats.number.format(t), o = t === void 0 ? "Indisponible" : `${a} ${i ?? ""}`.trim();
    return this.action(
      p`<small>${e}</small><strong>${a}
      ${t !== void 0 && i ? p`<em>${i}</em>` : f}</strong>`,
      "reading",
      s,
      `${e} · ${o}`
    );
  }
  compactTemperature(e, t) {
    const i = Ie(e);
    if (i === void 0) return "—";
    const s = !t || t.startsWith("°") ? "°" : t;
    return `${this.formats.number.format(i)}${s}`;
  }
  forecastStrip(e, t, i, s) {
    const a = e === "hourly" ? this.formats.hour : this.formats.weekday, o = e === "hourly" ? "Prévisions horaires" : "Prévisions journalières", r = W(t) && this.homeAssistant?.connected !== !1 ? this.forecast : void 0, c = [
      { condition: "rainy", temperature: 12.7 },
      { condition: "rainy", temperature: 12.8 },
      { condition: "cloudy", temperature: 12.5 },
      { condition: "rainy", temperature: 12.1 },
      { condition: "partlycloudy", temperature: 11.6 }
    ].map((u, d) => ({ ...u, datetime: new Date((Math.floor(s / (60 * mt)) + d + 1) * 60 * mt).toISOString() })), l = go(this.testMode ? c : r, e, s, this.formats.dateKey);
    return l.length ? p`<ol class=${e === "hourly" ? "hours" : "days"} aria-label=${o}>
      ${l.map(({ timestamp: u, item: d }) => {
      const h = Bn(d.condition, d.is_daytime === !1), m = a.format(u), v = this.compactTemperature(d.temperature, i), y = this.compactTemperature(d.templow, i), b = e === "daily" ? this.formats.date.format(u) : m, w = Ie(d.temperature), _ = Ie(d.templow), g = [
        b,
        h?.name,
        w !== void 0 ? `${e === "daily" ? "Maximum " : ""}${this.formats.number.format(w)} ${i ?? ""}`.trim() : void 0,
        e === "daily" && _ !== void 0 ? `Minimum ${this.formats.number.format(_)} ${i ?? ""}`.trim() : void 0
      ].filter(Boolean).join(" · ");
      return p`<li>${this.action(
        p`<time datetime=${String(d.datetime)}>${m}</time>
          ${Dt(h?.scene, h?.name)}
          <strong>${v}</strong>${e === "daily" ? p`<small>${y}</small>` : f}`,
        "forecast-cell",
        this.testMode ? void 0 : t,
        g
      )}</li>`;
    })}
    </ol>` : p`<p class="status">${o} indisponibles</p>`;
  }
  vigilance(e) {
    const t = this.config.test_vigilance, i = this.testMode ? t === "missing" ? void 0 : Ct(t) ?? "orange" : Ct(e?.state), s = ["green", "yellow", i, "green", "yellow", void 0, "green"], a = this.testMode ? s.map((c) => c && i && Qt[c] <= Qt[i] ? c : i && c ? i : void 0) : xo(e?.state === "unavailable" ? void 0 : e?.attributes), o = i ? Xt[i] : "Vigilance indisponible", r = (c) => c ? Xt[c].split(" ")[1] : "niveau indisponible";
    return p`<div class="vigilance">
      ${this.action(p`${Dt("vigilance")}<span>${o}</span>`, "vigilance-status", e, void 0, i)}
      <ul class="phenomena" aria-label="Phénomènes de vigilance">
        ${Ds.map(({ icon: c, label: l }, u) => {
      const d = a[u];
      return p`<li>${this.action(
        p`${Dt(c, e ? void 0 : l)}`,
        "phenomenon",
        e,
        `${l} · ${r(d)}`,
        d ?? "missing"
      )}</li>`;
    })}
      </ul>
    </div>`;
  }
  renderToday(e, t, i, s) {
    const a = this.testMode ? void 0 : this.source("sun_entity", "sun"), o = Bn(W(t), a?.state === "below_horizon"), r = this.testMode ? Ps(this.config.test_scene) ? this.config.test_scene : "rainy" : o?.scene, c = this.config.weather_animations === !0 && r ? /rain|lightning/.test(r) ? "rain" : /snow/.test(r) ? "snow" : /fog|cloud/.test(r) ? "mist" : void 0 : void 0, l = this.testMode ? "Baie fictive" : jt(t, "friendly_name"), u = this.testMode ? void 0 : this.source("outdoor_temperature_entity", "sensor"), d = W(t) ? Ie(t?.attributes.pressure) : void 0, h = jt(t, "pressure_unit"), m = p`
      <header>${this.heading(e, r ?? "cloudy", t, l)}
        ${d !== void 0 && h ? this.action(p`${this.formats.number.format(d)} ${h}`, "pressure", t) : f}
      </header>
      <div class="readings">
        ${this.reading(
      "Capteur extérieur",
      this.testMode ? 12.4 : Ie(W(u)),
      this.testMode ? "°C" : jt(u, "unit_of_measurement"),
      u
    )}
        ${this.reading(
      "Météo-France",
      this.testMode ? 12.2 : W(t) ? Ie(t?.attributes.temperature) : void 0,
      this.testMode ? "°C" : i,
      t
    )}
      </div>
      <div class="condition">${this.action(
      p`${this.testMode && r ? Ot[r] : o?.name ?? "Conditions indisponibles"}`,
      "condition-label",
      W(a) ? a : void 0,
      a ? "Source solaire" : void 0
    )}
        ${this.testMode ? p`<span class="test">Mode test</span>` : f}
      </div>
      ${this.forecastStrip("hourly", t, i ?? (this.testMode ? "°C" : void 0), s)}
      ${this.vigilance(this.testMode ? void 0 : this.source("vigilance_entity", "sensor"))}
    `;
    return { scene: r, animation: c, content: m };
  }
  renderRain(e, t) {
    const i = this.source("rain_entity", "sensor"), s = ko(i?.state, i?.attributes, t), a = s.next, o = {
      dry: "Temps sec sur la période prévue",
      rain: "",
      expired: "Prévision de pluie périmée",
      partial: "Prévision incomplète",
      unavailable: "Prévision de pluie indisponible"
    }[s.status], r = a && `${a.level ? ki[a.level] : "Pluie prévue"}${a.minutes ? ` dans ${a.minutes} min` : " maintenant"}`, c = s.intervals.map(({ start: u, end: d, level: h }) => `${u}–${d} min : ${h === void 0 ? "données manquantes" : ki[h]}`).join(", "), l = s.elapsed !== void 0 && s.elapsed >= 0 ? Rt(s.elapsed) : void 0;
    return p`
      <header>${this.heading(e, "rainy", i)}</header>
      <p class="rain-note" aria-live="polite">${r || o}
        ${r && o ? p`<small> · ${o}</small>` : f}
      </p>
      <div class="rain-track" role="img" aria-label=${c}>
        ${s.intervals.map(({ start: u, end: d, level: h }) => p`<span class="rain-segment"
          data-start=${u} data-end=${d} data-level=${h ?? "missing"}
          title=${`${u}–${d} min · ${h === void 0 ? "Données manquantes" : ki[h]}`}
          style=${B({ "--start": Rt(u), "--end": Rt(d) })}></span>`)}
        ${l ? p`<span class="rain-now" title="Maintenant" style=${B({ "--now": l })}></span>` : f}
      </div>
      <div class="rain-ticks" aria-hidden="true">${Mo.map((u) => p`<time datetime=${`PT${u}M`} style=${B({ "--start": Rt(u) })}>
        ${u === 60 ? "60 min" : u}</time>`)}</div>
      ${s.reference === void 0 ? f : p`<p class="rain-reference">Départ ${this.formats.hour.format(s.reference)}</p>`}
    `;
  }
  render() {
    const { title: e } = we[this.kind], t = Date.now(), i = this.testMode ? void 0 : this.source("weather_entity", "weather"), s = jt(i, "temperature_unit") ?? this.homeAssistant?.config?.unit_system?.temperature, a = this.kind === "today" ? this.renderToday(e, i, s, t) : void 0, o = a?.content ?? (this.kind === "rain" ? this.renderRain(e, t) : p`
      ${this.heading(e, void 0, i)}
      ${this.forecastStrip("daily", i, s, t)}
    `), r = ct(this.config.background_opacity) ?? 100;
    return p`<ha-card class=${this.kind} data-scene=${Be(a?.scene)} ?data-motion=${!!a?.animation}
      data-light-text=${r >= 64 || this.homeAssistant?.themes?.darkMode !== !1}
      style=${B({ "--weather-opacity": String(r / 100) })}>
      <div class="weather-backdrop" aria-hidden="true">
        ${this.kind === "today" ? p`<div class="weather-art">${wo.map((c) => p`<img alt="" decoding="async" src=${Yn(c)} ?data-active=${c === a?.scene}>`)}</div>` : this.kind === "rain" ? p`<div class="weather-art"><img alt="" src=${Yn("rain-leaves")} data-active></div>` : f}
        ${a?.animation ? p`<div class="weather-motion" data-effect=${a.animation}></div>` : f}
        <div class="weather-veil"></div>
      </div>
      <div class="content" role="group" aria-label=${e}>${o}</div>
    </ha-card>`;
  }
}
class So extends bn {
  kind = "today";
  static getStubConfig() {
    return { type: `custom:${we.today.tag}` };
  }
}
class zo extends bn {
  kind = "rain";
  static getStubConfig() {
    return { type: `custom:${we.rain.tag}` };
  }
}
class Eo extends bn {
  kind = "week";
  static getStubConfig() {
    return { type: `custom:${we.week.tag}` };
  }
}
class To extends le {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = ae`
    :host { display: grid; gap: 12px; }
    label { display: grid; gap: 4px; }
    label.check { display: flex; align-items: baseline; gap: 8px; }
    select { font: inherit; color: var(--primary-text-color); background: var(--card-background-color); padding: 6px; }
  `;
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const i = { ...this.config };
    t === void 0 ? delete i[e] : i[e] = t, this.config = i, vi(this, i);
  }
  render() {
    const e = this.config, t = e && Object.keys(we).find((i) => e.type === `custom:${we[i].tag}`);
    return !e || !t ? f : p`
      ${Ra[t].map(({ field: i, label: s, domain: a, ...o }) => p`
        <ha-selector data-field=${i} .hass=${this.hass} .label=${s} .value=${e[i]}
          .selector=${{ entity: { filter: [{ domain: a, ...o }] } }} @value-changed=${(r) => {
      r.stopPropagation(), this.updateConfig(i, r.detail.value || void 0);
    }}></ha-selector>`)}
      ${yi(e.background_opacity, (i) => this.updateConfig("background_opacity", i))}
      ${t === "today" ? p`
        <label class="check"><input type="checkbox" data-field="weather_animations" .checked=${e.weather_animations === !0}
          @change=${(i) => this.updateConfig("weather_animations", i.currentTarget.checked || void 0)}>
          Animations météo</label>
        <label class="check"><input type="checkbox" data-field="weather_test" .checked=${e.weather_test === !0}
          @change=${(i) => this.updateConfig("weather_test", i.currentTarget.checked || void 0)}>
          Mode de test temporaire (données fictives)</label>
        ${e.weather_test === !0 ? p`
          <label>Ambiance de test <select data-field="test_scene" @change=${(i) => this.updateConfig("test_scene", i.currentTarget.value)}>
            ${Object.entries(Ot).map(([i, s]) => p`<option value=${i}
              ?selected=${i === (Ps(e.test_scene) ? e.test_scene : "rainy")}>${s}</option>`)}
          </select></label>
          <label>Vigilance de test <select data-field="test_vigilance" @change=${(i) => this.updateConfig("test_vigilance", i.currentTarget.value)}>
            ${Object.entries({ ...Xt, missing: "Indisponible" }).map(([i, s]) => p`<option value=${i}
              ?selected=${i === (Ct(e.test_vigilance) ?? (e.test_vigilance === "missing" ? "missing" : "orange"))}>${s}</option>`)}
          </select></label>` : f}
      ` : f}
    `;
  }
}
const at = "noctis-header-card", Hi = "noctis-header-card-editor";
function yn(n) {
  const e = typeof n == "string" ? n.trim() : "";
  return /^sensor\.[a-z0-9_]+$/.test(e) ? e : void 0;
}
function Ui(n) {
  return n === "yellow" ? "yellow" : "orange";
}
function Oo(n, e) {
  const t = yn(n.weather_alert_entity), i = W(E(e?.states, t)), s = Ct(i), a = Ui(n.weather_alert_threshold);
  if (!(!t || !s || Qt[s] < Qt[a]))
    return { entity: t, level: s, message: Xt[s], icon: "mdi:alert-outline" };
}
const No = [
  { key: "temperature_entity", label: "Température intérieure", domain: "sensor" },
  { key: "humidity_entity", label: "Humidité intérieure", domain: "sensor" },
  { key: "power_entity", label: "Puissance électrique", domain: "sensor" },
  { key: "alarm_entity", label: "Alarme Somfy", domain: "alarm_control_panel" }
], qo = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function ti(n) {
  if (typeof n != "number" && (typeof n != "string" || !n.trim())) return;
  const e = Number(n);
  return Number.isFinite(e) ? e : void 0;
}
const Rs = 20;
function js(n) {
  return typeof n == "number" && Number.isFinite(n) ? Math.min(Rs, Math.max(0, n)) : 0;
}
function Wi(n) {
  return typeof n == "string" && /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(n) ? n : void 0;
}
function Io(n, e) {
  const t = `${e ?? ""} ${n}`;
  return /courrier|mailbox|(?:^|_)mail(?:_|\s)|lettre/i.test(t) ? "mdi:mailbox-outline" : /lave.linge|s.che.linge|buanderie|washer|dryer|lessive/i.test(t) ? "mdi:washing-machine" : /portail|gate/i.test(t) ? "mdi:gate" : /imprimante|printer/i.test(t) ? "mdi:printer-outline" : "mdi:bell-outline";
}
function vn(n) {
  const e = O(n) ? n : {}, t = e.entity_id ?? e.entity, i = Array.isArray(t) && t.length === 1 ? t[0] : t, s = typeof i == "string" && i.trim() || void 0;
  if (e.condition === "numeric_state") {
    const r = Object.hasOwn(e, "above") ? "above" : "below", c = e[r];
    return { entity: s, operator: r, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const a = Object.hasOwn(e, "state_not") ? "state_not" : "state", o = e[a];
  return { entity: s, operator: a, value: typeof o == "string" ? o : "" };
}
function Po(n, e) {
  const t = n.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(n, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((d) => Object.hasOwn(n, d)).length !== 1) return !1;
  const { entity: s, operator: a, value: o } = vn(n);
  if (!o.trim()) return !1;
  const r = E(e?.states, s);
  if (a === "state") return r?.state === o;
  const c = W(r);
  if (c === void 0) return !1;
  if (a === "state_not") return c !== o;
  const l = ti(c), u = ti(o);
  return l === void 0 || u === void 0 ? !1 : a === "above" ? l > u : l < u;
}
function Do(n, e) {
  return Array.isArray(n) ? n.flatMap((t) => {
    if (!O(t) || typeof t.message != "string" || !O(t.condition)) return [];
    const i = t.message.trim();
    return i && Po(t.condition, e) ? [{
      message: i,
      icon: Wi(t.icon) ?? Io(i, vn(t.condition).entity)
    }] : [];
  }) : [];
}
function $n(n, e, t) {
  const i = ct(t);
  return p`
    <ha-card ?data-background-opacity=${i !== void 0} style=${B({
    "--noctis-background-opacity": i === void 0 ? void 0 : `${i}%`
  })}>
      <div class="viewport" role="group" aria-label=${n}>${e}</div>
    </ha-card>
  `;
}
const wn = ae`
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
`, ii = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function Zt(n, e) {
  const t = n.profile ?? "custom", [, i, s] = ii[t];
  return e === "humidity" ? t === "custom" ? [n.humidity_min ?? 40, n.humidity_max ?? 60] : [40, 60] : t === "custom" ? [n.temperature_min ?? i, n.temperature_max ?? s] : [i, s];
}
function Fs(n, e) {
  return n === "temperature" ? e ? ["#1854ba", "#096934", "#bc2727"] : ["#599aff", "#68df81", "#ff6860"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function Ls(n, e, t) {
  const i = Zt(n, e);
  return e === "humidity" ? t === "%" ? i : void 0 : t === "°F" ? i.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? i.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? i : void 0;
}
function Ro(n, e, t, i, s) {
  const a = Number(t), o = Ls(n, e, i);
  if (!(!t.trim() || !Number.isFinite(a) || !o))
    return Fs(e, s)[a < o[0] - 1e-9 ? 0 : a > o[1] + 1e-9 ? 2 : 1];
}
function jo(n, e, t, i) {
  const s = Ls(n, e, t.unit);
  if (!s) return;
  const [a, o] = s.map((u, d) => u < t.lo - 1e-9 || !d && u <= t.lo + 1e-9 ? 1 : u > t.hi + 1e-9 || d && u >= t.hi - 1e-9 ? 0 : 0.5 - (u - t.middle) / t.range * 0.68), [r, c, l] = Fs(e, i);
  return [{ offset: o, color: l }, { offset: o, color: c }, { offset: a, color: c }, { offset: a, color: r }];
}
const Hs = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Us = { temperature: "#ffb54d", humidity: "#54baff" }, Ws = { card: "Toute la carte", indicators: "Derrière les informations" }, Bs = { overlay: "Superposées", split: "Haut et bas" };
function Fo(n) {
  if (n !== void 0) {
    if (!O(n) || n.style !== void 0 && n.style !== "wave" && (typeof n.style != "string" || !Object.hasOwn(Hs, n.style)) || n.coloring !== void 0 && n.coloring !== "fixed" && n.coloring !== "comfort" || n.color_values !== void 0 && typeof n.color_values != "boolean" || n.profile !== void 0 && (typeof n.profile != "string" || !Object.hasOwn(ii, n.profile)) || n.period !== void 0 && ![3, 6, 12, 24].some((e) => e === n.period) || n.opacity !== void 0 && (typeof n.opacity != "number" || !Number.isFinite(n.opacity) || n.opacity < 0 || n.opacity > 100) || [n.temperature, n.humidity, n.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || n.width !== void 0 && (typeof n.width != "string" || !Object.hasOwn(Ws, n.width)) || n.layout !== void 0 && (typeof n.layout != "string" || !Object.hasOwn(Bs, n.layout)) || [n.temperature_color, n.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = n[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : n[`${e}_min`], i = n[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : n[`${e}_max`];
      if (typeof t != "number" || typeof i != "number" || !Number.isFinite(t) || !Number.isFinite(i) || t >= i || e === "humidity" && (t < 0 || i > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function Vs(n) {
  return n === "fine" || n === "relief" || n === "wave";
}
function Gs(n, e, t) {
  return `M${n} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function Lo(n, e, t, i, s) {
  const a = n.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (u, d, h) => `${(Number(d) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [o, r] = a.slice(a.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (i === "temperature") return { trace: a, x: o, y: r };
  const c = s.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const u of a.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", u);
    const d = c.getTotalLength(), h = Math.min(120, Math.floor(d / 8));
    if (!h) {
      l.push(u);
      continue;
    }
    for (let m = 0; m < h; m++) {
      const v = c.getPointAtLength((m + 0.5) * d / h);
      l.push(Gs(v.x, v.y, 1.35));
    }
  }
  return { trace: l.join(""), x: o, y: r };
}
function Ho(n, e, t, i, s, a) {
  const o = i * 36e5, r = t - o, c = [];
  let l = [], u = -1 / 0;
  for (const b of n) {
    if (!O(b) || typeof b.lu != "number" || !Number.isFinite(b.lu)) return "";
    const w = b.lu * 1e3;
    if (w <= u || w > t + 1) return "";
    u = w;
    const _ = typeof b.s == "string" && b.s.trim() ? Number(b.s) : NaN;
    if (!Number.isFinite(_) || !O(b.a) || b.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || c.push(l), w <= r && (l.length = 0), l.push([Math.max(r, w), _]);
  }
  l.length && l.at(-1)[1] === s && u < t && l.push([t, s]);
  const d = c.filter((b) => b.length > 1).slice(-48);
  if (!d.length) return "";
  let h = 1 / 0, m = -1 / 0;
  for (const b of d) for (const [, w] of b)
    h = Math.min(h, w), m = Math.max(m, w);
  const v = Math.max(m - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  a?.({ middle: (h + m) / 2, range: v, unit: e, lo: h, hi: m });
  const y = Math.floor(144 / d.length);
  return d.map((b) => {
    const w = Math.min(b.length, y), _ = Array.from({ length: w }, ($, x) => {
      const [M, C] = b[Math.round(x * (b.length - 1) / (w - 1))], A = Math.round((M - r) / o * 1e4) / 10, S = Math.round(500 - (C - (h + m) / 2) / v * 680) / 10;
      return { x: A, y: S };
    }), g = ($) => {
      const x = _[$], M = _[$ + 1];
      return x && M && x.x < M.x ? (M.y - x.y) / (M.x - x.x) : 0;
    }, k = ($) => {
      const x = g($ - 1), M = g($);
      return x * M > 0 ? Math.sign(x) * Math.min(Math.abs(x), Math.abs(M)) : 0;
    };
    return _.map(({ x: $, y: x }, M) => {
      if (!M) return `M${$} ${x}`;
      const C = _[M - 1], A = ($ - C.x) / 3;
      return `C${(C.x + A).toFixed(2)} ${(C.y + A * k(M - 1)).toFixed(2)} ${($ - A).toFixed(2)} ${(x - A * k(M)).toFixed(2)} ${$} ${x}`;
    }).join("");
  }).join("");
}
const $i = 6e4, Uo = 120 * $i, ni = 5 * $i, Zs = 5 * $i, Bi = 1440 * $i, Xn = /* @__PURE__ */ new WeakMap();
function Qn(n, e) {
  let t = Xn.get(n);
  t || Xn.set(n, t = /* @__PURE__ */ new Map());
  let i = t.get(e);
  return i || t.set(e, i = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), i;
}
function Kt(n) {
  if (!("socket" in n)) return n;
  const e = n.socket;
  return O(e) && e.readyState === 1 ? e : void 0;
}
function es(n, e) {
  const t = Date.now(), i = Date.parse(e ?? ""), s = Number.isFinite(i) ? Math.min(i, t) : t;
  if (!(s <= n.gap)) {
    n.gap = s, n.reads.clear();
    for (const a of n.listeners) a();
  }
}
function Wo(n, e, t, i) {
  if (n.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let a = [];
  const o = Math.ceil(n.length / 2048);
  let r = !1, c = -1 / 0;
  for (let l = 0; l < n.length; l++) {
    const u = n[l];
    if (!O(u) || typeof u.lu != "number" || !Number.isFinite(u.lu)) return { points: [], baseline: [] };
    const d = u.lu * 1e3;
    if (d <= c || d > t + 1) return { points: [], baseline: [] };
    if (c = d, d <= i) continue;
    O(u.a) && u.a.unit_of_measurement === e && ge(u.s) !== void 0 ? d <= t - ni ? a[0] = u : a.push(u) : (a = [], r = !0), (!l || l % o === 0 || l === n.length - 1) && (s.push(r ? { lu: u.lu } : u), r = !1);
  }
  return { points: s, baseline: a };
}
function Bo(n, e) {
  const { id: t, unit: i, sensor: { reads: s, gap: a } } = n, o = s.get(i), r = o && o.transport === e && o.gap === a && o.expires > Date.now() ? o : void 0, c = r?.end ?? Date.now(), l = n.hours || 2;
  if (r && (!r.started || r.hours >= l))
    return r.hours = Math.max(l, r.hours), r;
  let u = 1 / 0;
  const d = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!h.readers || n.sensor.gap !== a || Kt(n.session) !== e)
      return s.get(i) === h && (r && r.expires > Date.now() ? s.set(i, r) : s.delete(i)), { points: [], baseline: [] };
    h.started = !0;
    const m = h.hours * 36e5, v = c - (r?.hours ?? 0) * 36e5, y = await n.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(c - m).toISOString(),
      end_time: new Date(v).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), b = O(y) ? E(y, t) : void 0, w = Wo(Array.isArray(b) ? b : [], i, v, a);
    if (!r) return w;
    const _ = await r.entries;
    if (!_.points.length) {
      const x = w.points.filter((M) => O(M) && typeof M.lu == "number" && M.lu < v / 1e3);
      return x.length && x.push({ lu: v / 1e3 }), { points: x, baseline: [] };
    }
    const g = _.points[0], k = O(g) && typeof g.lu == "number" ? g.lu : v / 1e3, $ = w.points.filter((x) => O(x) && typeof x.lu == "number" && x.lu < Math.min(k, v / 1e3));
    return k * 1e3 > v + 1 && $.push({ lu: v / 1e3 }), { points: $.concat(_.points), baseline: _.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((m) => (u = Date.now() + Zs, h.started && setTimeout(() => {
    s.get(i) === h && s.delete(i);
  }, Math.max(0, h.expires - Date.now())), m)), h = {
    transport: e,
    gap: a,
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
  return s.set(i, h), h;
}
function ge(n) {
  if (typeof n != "string" || !n.trim()) return;
  const e = Number(n);
  return Number.isFinite(e) ? e : void 0;
}
function Vo(n, e) {
  const t = n?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], i = e / 1e3;
  return (t ? Math.floor(i) + +`0.${t}` : i) * 1e3;
}
function Ks(n, e, t, i = NaN) {
  const s = Number.isFinite(i) && i <= n && e === t;
  return n + (s ? Bi : Uo);
}
function Go(n, e, t, i, s) {
  let a, o = -1 / 0;
  for (const l of n) {
    if (!O(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const u = l.lu * 1e3;
    if (u > i || u <= o) return;
    o = u;
    const d = O(l.a) && l.a.unit_of_measurement === e ? ge(l.s) : void 0;
    (d === void 0 || u <= i - ni) && (a = i <= Ks(u, d, t, s) ? d : void 0);
  }
  if (a === void 0) return;
  const r = t - a, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < c ? "steady" : r > 0 ? "up" : "down";
}
class si {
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
  sync(e, t, i = 0, s = !0) {
    const a = E(e?.states, t), o = a?.attributes.unit_of_measurement, r = this.source, c = e?.callWS, l = e?.connection ?? c, u = l && Kt(l), d = !!c && e?.connected !== !1 && !!u;
    if (r) {
      const h = E(e?.states, r.id), m = h?.attributes.unit_of_measurement, v = (d || h) && ge(W(h)) === void 0, y = (d || typeof m == "string") && m !== r.unit;
      (v || y) && es(r.sensor, v ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else l && t && a && ge(W(a)) === void 0 && es(Qn(l, t), a.last_changed ?? a.last_updated);
    if (!t || !e || !l || !u || !d || typeof o != "string" || !o || ge(W(a)) === void 0) {
      this.reset(), this.publish(void 0, t ? d ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== o || r.session !== l || r.transport !== u || r.hours !== i || r.trend !== s) {
      this.reset();
      const h = Qn(l, t), m = { id: t, unit: o, session: l, transport: u, sensor: h, hass: e, hours: i, trend: s, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, h.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const h = r.hass.states?.[t] !== a;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const m = Date.parse(a?.last_updated ?? a?.last_changed ?? "");
        if (m > r.sensor.gap || !Number.isFinite(m) && h) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const m = Date.parse(a?.last_changed ?? a?.last_updated ?? "");
        (!Number.isFinite(m) || m <= r.read.end) && this.updatePath(r);
      }
      h && s && this.updateDirection(r);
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
    const t = Kt(e.session);
    if (!t) return;
    const i = Bo(e, t);
    e.request && e.request.readers--, e.request = i, i.readers++, i.deadline.then((a) => {
      this.source !== e || e.request !== i || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, a - Date.now())));
    });
    const s = await i.entries;
    if (!(this.source !== e || e.request !== i || i.expires <= Date.now() || i.gap !== e.sensor.gap || i.transport !== Kt(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * Zs) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = i, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: i } = e;
    if (!t || !i) return;
    const s = e.sensor.gap, a = e.hass.states?.[e.id], o = t.points.at(-1), r = Date.parse(a?.last_changed ?? a?.last_updated ?? ""), c = O(o) && typeof o.lu == "number" && r <= o.lu * 1e3 + 1 && ge(o.s) === ge(W(a));
    e.extended = c;
    const l = `${e.hours}:${c}:${s}:${e.unit}`;
    if (!i.paths.has(l)) {
      const h = s === -1 / 0 ? t.points : t.points.filter((y) => O(y) && typeof y.lu == "number" && y.lu * 1e3 > s);
      let m;
      const v = Ho(
        h,
        e.unit,
        i.end,
        e.hours,
        c ? ge(W(a)) : void 0,
        (y) => {
          m = y;
        }
      );
      i.paths.set(l, { path: v, scale: m });
    }
    const { path: u, scale: d } = i.paths.get(l);
    (u !== this.path || d !== this.scale) && (this.path = u, this.scale = d, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = E(e.hass.states, e.id), i = ge(W(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, a = t?.last_updated ?? t?.last_changed, o = Date.parse(s ?? ""), r = Vo(s, o), c = Date.parse(a ?? ""), l = Date.now(), u = c < l - Bi, d = o > l || c > l || o > c || s !== void 0 && !Number.isFinite(o) || a !== void 0 && !Number.isFinite(c), h = e.sensor.gap, m = e.batch.baseline;
    let v = 0, y = m.length;
    for (; v < y; ) {
      const C = Math.floor((v + y) / 2), A = m[C];
      O(A) && typeof A.lu == "number" && A.lu * 1e3 <= l - ni ? v = C + 1 : y = C;
    }
    const b = m[v - 1], w = O(b) && typeof b.lu == "number" ? b.lu * 1e3 : -1 / 0, _ = i !== void 0 && !u && !d && !(c <= h), g = !_ || w <= h ? void 0 : Go([b], e.unit, i, l, r);
    this.publish(g, g ? "" : u ? "Mesure périmée." : d ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const k = m[v], $ = O(k) && typeof k.lu == "number" ? k.lu * 1e3 + ni : 1 / 0, x = g && i !== void 0 && O(b) ? Math.floor(Ks(w, ge(b.s), i, r)) + 1 : 1 / 0, M = Math.min($, x, Number.isFinite(c) ? c + Bi + 1 : 1 / 0);
    _ && M > l && Number.isFinite(M) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(M - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const Zo = /* @__PURE__ */ new Map([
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
function Ko(n, e) {
  const [t, i = "0"] = String(n).split("e");
  return +`${t}e${Number(i) + e}`;
}
function ts(n) {
  const e = n?.locale?.language || "fr", t = n?.locale?.time_format, i = n?.locale?.time_zone === "server" ? n.config?.time_zone : void 0, s = t === "12" || t !== "24" && new Intl.DateTimeFormat(t === "system" ? void 0 : e, { hour: "numeric" }).resolvedOptions().hour12;
  return {
    clock: new Intl.DateTimeFormat(e, {
      hour: s ? "numeric" : "2-digit",
      minute: "2-digit",
      hourCycle: s ? "h12" : "h23",
      timeZone: i
    }),
    date: new Intl.DateTimeFormat(e, { weekday: "short", day: "numeric", month: "short", timeZone: i }),
    temperature: new Intl.NumberFormat(e, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    measure: new Intl.NumberFormat(e, { maximumFractionDigits: 1 }),
    watts: new Intl.NumberFormat(e, { maximumFractionDigits: 0 })
  };
}
function Jo(n, e, t, i, s) {
  const a = E(n?.states, typeof e == "string" ? e : void 0), o = ti(W(a));
  if (o === void 0) return;
  const r = a?.attributes.unit_of_measurement, c = typeof r == "string" && r.trim() ? r.trim() : i, l = s ? Zo.get(c) : void 0, u = l ? Ko(o, l) : o;
  return Number.isFinite(u) ? {
    value: (s ?? t).format(u),
    unit: l === void 0 ? c : "W"
  } : void 0;
}
const Yo = {
  night: { label: "Nuit", icon: "mdi:shield-moon-outline" },
  armed: { label: "Normale", icon: "mdi:shield-check-outline" },
  disarmed: { label: "Désactivée", icon: "mdi:shield-off-outline" },
  triggered: { label: "Déclenchée", icon: "mdi:shield-alert-outline" },
  pending: { label: "Transition", icon: "mdi:shield-sync-outline" },
  unavailable: { label: "Indisponible", icon: "mdi:shield-question-outline" }
};
function Xo(n, e) {
  const t = W(E(n?.states, typeof e == "string" ? e : void 0));
  let i = "unavailable";
  switch (t) {
    case "armed_night":
      i = "night";
      break;
    case "armed_home":
    case "armed_away":
    case "armed_vacation":
    case "armed_custom_bypass":
      i = "armed";
      break;
    case "disarmed":
      i = "disarmed";
      break;
    case "triggered":
      i = "triggered";
      break;
    case "arming":
    case "disarming":
    case "pending":
      i = "pending";
      break;
  }
  return { status: i, ...Yo[i] };
}
const Vi = "alarm_control_panel", Qo = 350, er = 550, tr = 10, St = {
  none: { label: "Aucune action" },
  arm_night: { label: "Armer en mode nuit", state: "armed_night", feature: 4 },
  disarm: { label: "Désarmer", state: "disarmed", feature: 0 },
  arm_away: { label: "Armer en mode normal", state: "armed_away", feature: 2 },
  arm_home: { label: "Armer en mode présence", state: "armed_home", feature: 1 },
  arm_vacation: { label: "Armer en mode vacances", state: "armed_vacation", feature: 32 },
  arm_custom_bypass: { label: "Armer en mode personnalisé", state: "armed_custom_bypass", feature: 16 }
}, zt = {
  tap: { label: "Appui simple", defaultAction: "arm_night" },
  double_tap: { label: "Double appui", defaultAction: "disarm" },
  hold: { label: "Maintien", defaultAction: "arm_away" }
};
function Gi(n, e) {
  if (n === void 0 || O(n) && !Object.hasOwn(n, e))
    return zt[e].defaultAction;
  const t = O(n) ? n[e] : void 0;
  return typeof t == "string" && Object.hasOwn(St, t) ? t : "none";
}
function Js(n) {
  for (let e = n; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function Ai(n, e) {
  const t = e.alarm_entity;
  if (typeof t != "string" || !/^alarm_control_panel\.[a-z0-9_]+$/.test(t)) return;
  const i = E(n?.states, t);
  return i?.entity_id === t ? i : void 0;
}
function is(n, e, t) {
  if (!e || !n?.callService || n.connected === !1) return !1;
  const i = W(e), { feature: s, state: a } = St[t], o = e.attributes.supported_features, r = n.services?.[Vi];
  return !i || i === a || E(r, `alarm_${t}`) == null ? !1 : i === "triggered" || i === "pending" ? t === "disarm" : i !== "disarmed" && !Object.values(St).some((c) => "state" in c && c.state === i) ? !1 : s === 0 || typeof o == "number" && Number.isInteger(o) && o >= 0 && (o & s) !== 0;
}
function ir(n, e) {
  const { code_format: t, code_arm_required: i } = n.attributes;
  return e === "disarm" ? t != null : i === !0 || t != null && i !== !1;
}
function Mi(n, e) {
  return n.id === e.id && n.state === e.state && n.changed === e.changed && n.connection === e.connection && n.config === e.config && n.services === e.services && n.features === e.features && n.codeFormat === e.codeFormat && n.codeArmRequired === e.codeArmRequired;
}
class nr {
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
    (!t || !Mi(e, t)) && this.cancel();
  }
  cancelPending() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  blocked(e) {
    return e || !this.host.isConnected || this.host.ownerDocument.hidden || Js(this.host);
  }
  ticket(e, t = Ai(e.hass, e.config)) {
    const { hass: i, config: s, readOnly: a } = e, o = i?.services?.[Vi];
    if (!(this.blocked(a) || this.sending || !t || !W(t) || !i?.callService || i.connected === !1 || !o))
      return {
        id: t.entity_id,
        state: t.state,
        changed: t.last_changed,
        connection: i.connection,
        config: s,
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
    const i = this.ticket(this.context()), s = this.pending;
    this.cancelPending(), !(!i || s && (s.input !== e || !Mi(s.ticket, i))) && (this.press = { ticket: i, input: e, started: performance.now(), double: s !== void 0, origin: t });
  }
  finish(e) {
    const t = this.press;
    if (this.press = void 0, !(!t || t.input !== e))
      if (performance.now() - t.started >= er)
        this.run("hold", t.ticket);
      else if (t.double)
        this.run("double_tap", t.ticket);
      else {
        const { ticket: i } = t;
        this.pending = { ticket: i, input: e, timer: setTimeout(() => {
          this.pending = void 0, this.run("tap", i);
        }, Qo) };
      }
  }
  async run(e, t) {
    const i = this.context(), s = Ai(i.hass, i.config), a = this.ticket(i, s), { hass: o, config: r } = i, c = Gi(r.alarm_actions, e);
    if (!(!a || !s || !o?.callService || !Mi(a, t) || c === "none" || !is(o, s, c))) {
      if (ir(s, c)) {
        je(this.host, a.id);
        return;
      }
      this.sending = !0;
      try {
        await o.callService(Vi, `alarm_${c}`, {}, { entity_id: a.id }, !0);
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
    t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > tr && this.cancel();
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
    const e = this.context(), { hass: t, config: i } = e, s = Ai(t, i), a = Xo(t, s?.entity_id), o = Object.keys(zt).flatMap((l) => {
      const u = Gi(i.alarm_actions, l);
      return u !== "none" && is(t, s, u) ? [`${zt[l].label} : ${St[u].label}`] : [];
    }), r = !this.blocked(e.readOnly) && o.length > 0, c = `Somfy · ${a.label}`;
    return p`
      <div class="alarm" data-status=${a.status}>
        <button type="button" class="alarm-button" aria-label=${r ? [c, ...o].join(". ") : c}
          aria-disabled=${!r} tabindex=${r ? 0 : -1}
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
const sr = ae`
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

  .banner, .notice-region, .clock, .metrics, .metric, .alarm {
    min-inline-size: 0;
    min-block-size: 0;
  }

  .banner {
    box-sizing: border-box;
    container: banner / size;
    block-size: min(100%, calc(2 * var(--header-row) + var(--header-gap)));
    border: 1px solid #2a3d4c;
    border-radius: var(--header-radius);
    background: linear-gradient(105deg, #121e28, #101a23);
  }

  .banner[data-tall] {
    block-size: min(100%, calc(3 * var(--header-row) + 2 * var(--header-gap)));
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

  .date, dt {
    color: var(--header-label);
    font-size: clamp(11px, 1.55cqi, 15px);
    line-height: 1.2;
  }

  .date {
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
    position: relative;
    display: grid;
    align-content: center;
    justify-items: center;
    min-block-size: 44px;
    text-align: center;
    border-inline-start: 1px solid var(--header-divider);
    padding-inline: 2px;
  }

  dt {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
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

  dt ha-icon, .notice ha-icon {
    --mdc-icon-size: 15px;
    flex: none;
  }

  .temperature-trend { --mdc-icon-size: 16px; }
  .temperature-trend[data-trend="up"] { color: #ffbc92; }
  .temperature-trend[data-trend="down"] { color: #9dc9fc; }
  .banner[data-light-ink] .temperature-trend[data-trend="up"] { color: #854d14; }
  .banner[data-light-ink] .temperature-trend[data-trend="down"] { color: #215489; }

  dd {
    margin: 3px 0 0;
    font-size: clamp(17px, 3.45cqi, 39px);
    line-height: 1.08;
    white-space: nowrap;
  }

  .value {
    color: var(--value-color, var(--header-text));
  }

  small {
    margin-inline-start: .2em;
    color: var(--header-label);
    font-size: .52em;
    letter-spacing: 0;
  }

  [data-tone="temperature"] { --value-color: #76e3a8; }
  [data-tone="humidity"] { --value-color: #d7a8f4; }
  [data-tone="power"] dt ha-icon { color: #eab46f; }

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

  .banner[data-light-ink] [data-tone="temperature"] { --value-color: #185f3f; }
  .banner[data-light-ink] [data-tone="humidity"] { --value-color: #6a3b8c; }
  .banner[data-light-ink] [data-tone="power"] dt ha-icon { color: #854d14; }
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

  .short {
    display: none;
  }

  .visually-hidden {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    clip-path: inset(50%);
    overflow: hidden;
    white-space: nowrap;
  }

  .notice-region {
    --notice-row-height: 18px;
    --notice-row-gap: 2px;
    --notice-vertical-insets: 8px;
  }

  .notice-region[data-weather-source] {
    /* Keep the first regular notice in place when the optional weather notice enters the stack. */
    min-block-size: calc(var(--notice-reserved-rows) * (var(--notice-row-height) + var(--notice-row-gap))
      + var(--notice-vertical-insets) - var(--notice-row-gap));
  }

  .notices {
    display: grid;
    grid-auto-flow: column;
    grid-template-rows: repeat(var(--notice-rows, 3), var(--notice-row-height));
    grid-auto-columns: 19px;
    align-items: center;
    gap: var(--notice-row-gap) 3px;
    box-sizing: border-box;
    inline-size: max-content;
    max-inline-size: 100%;
    margin: 0;
    padding: 3px 4px;
    list-style: none;
    border: 1px solid #496377;
    border-radius: 8px;
    background: #172936;
    overflow: auto hidden;
    scrollbar-width: thin;
    scrollbar-color: #8398aa transparent;
    outline-offset: -2px;
  }

  .notice {
    display: grid;
    place-items: center;
    block-size: var(--notice-row-height);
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
    dd { font-size: clamp(22px, 4.4cqi, 46px); }
  }

  @container banner (max-width: 680px) {
    [data-tone="power"] .label {
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      clip-path: inset(50%);
      overflow: hidden;
      white-space: nowrap;
    }
    [data-tone="power"] .short { display: inline; }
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
    dt ha-icon:not(.temperature-trend) { display: none; }
    dd { font-size: clamp(14px, 7cqi, 17px); }
    small { font-size: .61em; }
  }

  @container banner (max-width: 210px) {
    .band-content { grid-template-columns: minmax(0, 1fr) 32px; }
    .label, [data-tone="power"] .label {
      display: inline;
      position: absolute;
      inline-size: 1px;
      block-size: 1px;
      clip-path: inset(50%);
      overflow: hidden;
      white-space: nowrap;
    }
    dt { inline-size: 100%; }
    .short { display: inline; max-inline-size: 100%; overflow-wrap: anywhere; font-size: 9px; }
    .clock { gap: 2px; }
    .date { font-size: 12px; }
    time { font-size: 22px; }
    .alarm-button { min-inline-size: 32px; }
    .alarm ha-icon { --mdc-icon-size: 31px; }
    dd { max-inline-size: 100%; font-size: clamp(12px, 7cqi, 15px); }
    .value { min-inline-size: 0; white-space: normal; overflow-wrap: anywhere; }
    dd:has(small) { display: grid; }
    small { margin-inline-start: 0; }
  }

  @container banner (max-width: 154px) {
    .clock { grid-area: 1 / 1; }
    .alarm { grid-area: 1 / 2; }
    .metrics { grid-area: 2 / 1 / 3 / -1; }
    .metric { padding-inline: 1px; }
  }
`, ns = 6e4, ar = {
  up: { icon: "mdi:arrow-top-right", label: "Tendance en hausse" },
  down: { icon: "mdi:arrow-bottom-right", label: "Tendance en baisse" },
  steady: { icon: "mdi:arrow-right", label: "Tendance stable" }
}, or = [
  { key: "temperature_entity", label: "Intérieur", short: "Int.", icon: "mdi:thermometer", tone: "temperature", unit: "°C" },
  { key: "humidity_entity", label: "Humidité", short: "HR", icon: "mdi:water-outline", tone: "humidity", unit: "%" },
  { key: "power_entity", label: "Puissance électrique", short: "Puissance", icon: "mdi:lightning-bolt-outline", tone: "power", unit: "" }
];
class rr extends le {
  static styles = [wn, sr];
  static properties = { editMode: { attribute: !1 }, preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(Hi);
  }
  static getStubConfig() {
    return { type: `custom:${at}` };
  }
  config = {};
  homeAssistant;
  formats = ts(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new si(() => this.requestUpdate());
  headerAlarm = new nr(this, () => ({
    hass: this.homeAssistant,
    config: this.config,
    readOnly: this.inEditor()
  }));
  setConfig(e) {
    this.headerAlarm.cancel(), this.config = O(e) ? e : {}, this.syncTemperatureTrend(), this.requestUpdate();
  }
  set hass(e) {
    this.homeAssistant = e, this.headerAlarm.update();
    const t = e?.locale, i = [t?.language, t?.time_format, t?.time_zone, e?.config?.time_zone].join("|");
    this.localeKey !== i && (this.formats = ts(e), this.localeKey = i), this.syncTemperatureTrend(), this.requestUpdate();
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
    return this.editMode === !0 || this.preview === !0 || Js(this);
  }
  openMetric(e) {
    const t = this.config[e];
    !this.inEditor() && typeof t == "string" && E(this.homeAssistant?.states, t) && je(this, t);
  }
  syncTemperatureTrend() {
    if (!this.isConnected) return;
    const e = this.config.temperature_entity;
    this.temperatureTrend.sync(this.homeAssistant, typeof e == "string" ? e : void 0);
  }
  resume = () => {
    if (this.ownerDocument.visibilityState === "hidden") {
      this.headerAlarm.cancel();
      return;
    }
    this.refreshClock(), this.temperatureTrend.resume();
  };
  refreshClock = () => {
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, ns - Date.now() % ns);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), i = this.homeAssistant, s = this.inEditor(), a = Do(this.config.notifications, i), o = Oo(this.config, i), r = a.length + +!!o, c = yn(this.config.weather_alert_entity) ? Math.min(a.length + 1, 3) : void 0, l = this.config.grid_options, u = O(l) && typeof l.columns == "number" && Number.isFinite(l.columns) ? l.columns : void 0, d = O(l) && l.rows === 4, h = ct(this.config.background_opacity), m = js(this.config.background_blur), v = (h ?? (this.config.show_background === !1 ? 0 : 100)) === 0;
    return $n("Noctis En-tête", p`
      <div class="header-layout" style=${B({ "--header-card-columns": u })}>
      <header class="banner" ?data-transparent=${v} ?data-tall=${d} ?data-blurred=${m > 0}
        style=${B({ "--header-blur": `${m}px` })}
        ?data-light-ink=${i?.themes?.darkMode === !1 && (v || (h ?? 100) <= 55)}>
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: y, value: b }) => y === "dayPeriod" ? p`<span class="period">${b}</span>` : b
    )}</time>
            <span class="date" title=${t}>${t}</span>
          </div>
          <dl class="metrics">
            ${or.map(({ key: y, label: b, short: w, tone: _, icon: g, unit: k }) => {
      const $ = _ === "temperature" ? this.formats.temperature : this.formats.measure, x = this.config[y], M = !s && typeof x == "string" && E(i?.states, x), C = Jo(
        i,
        x,
        $,
        _ === "temperature" ? i?.config?.unit_system?.temperature ?? k : k,
        _ === "power" ? this.formats.watts : void 0
      ), A = _ === "temperature" && C ? this.temperatureTrend.direction : void 0, S = A ? ar[A] : void 0;
      return p`
                <div class="metric" data-tone=${_}>
                  <dt><ha-icon .icon=${g} aria-hidden="true"></ha-icon>
                    <span class="label">${b}</span><span class="short" aria-hidden="true">${w}</span>
                    ${S ? p`<ha-icon class="temperature-trend" data-trend=${A}
                      .icon=${S.icon} title=${S.label} aria-hidden="true"></ha-icon>` : f}
                  </dt>
                  <dd title=${C ? `${C.value} ${C.unit}`.trim() : "Indisponible"}>
                    ${C ? p`<span class="value">${C.value}</span>${C.unit ? p`<small>${C.unit}</small>` : f}` : p`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${S ? p`<span class="visually-hidden">${S.label}</span>` : f}
                    ${M ? p`<button type="button" class="metric-hit" aria-label=${`Détails : ${b}`}
                      @click=${() => this.openMetric(y)}></button>` : f}
                  </dd>
                </div>`;
    })}
          </dl>
          ${this.headerAlarm.render()}
        </div>
      </header>
      <div class="notice-region" aria-live="polite" ?data-weather-source=${c !== void 0}
        style=${B({ "--notice-reserved-rows": c })}>
        ${r ? p`
          <ul class="notices" aria-label="Notifications" tabindex="0"
            style=${B({ "--notice-rows": Math.min(r, 3) })}>
            ${a.map(({ icon: y, message: b }) => p`<li class="notice" title=${b}>
              <ha-icon .icon=${y} aria-hidden="true"></ha-icon><span class="visually-hidden">${b}</span></li>`)}
            ${o ? p`<li class="notice" data-weather-level=${o.level} title=${o.message}>
              ${s ? p`
                <ha-icon .icon=${o.icon} aria-hidden="true"></ha-icon>
                <span class="visually-hidden">${o.message}</span>
              ` : p`<button type="button" class="weather-notice" aria-label=${o.message}
                @click=${() => {
      this.inEditor() || je(this, o.entity);
    }}>
                <ha-icon .icon=${o.icon} aria-hidden="true"></ha-icon>
              </button>`}
            </li>` : f}
          </ul>` : f}
      </div>
      </div>
    `, h);
  }
}
function cr(n, e) {
  return p`
    <details class="alarm-settings">
      <summary>Commandes de l’alarme</summary>
      <div class="fields">
        ${Object.keys(zt).map((t) => p`
          <label>${zt[t].label}
            <select data-field=${`alarm-${t}`} @change=${(i) => {
    const s = i.currentTarget.value;
    e({ ...O(n) ? n : {}, [t]: s });
  }}>
              ${Object.entries(St).map(([i, { label: s }]) => p`
                <option value=${i} ?selected=${i === Gi(n, t)}>${s}</option>`)}
            </select>
          </label>`)}
      </div>
      <small>Au clavier, utilisez Entrée ou Espace. Si un code est demandé, la fiche Home Assistant s’ouvre.</small>
    </details>`;
}
class lr extends le {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = ae`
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
  `;
  constructor() {
    super(), this.config = { type: `custom:${at}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const i = { ...this.config };
    t === void 0 ? delete i[e] : i[e] = t, this.config = i, vi(this, i);
  }
  get notifications() {
    const e = this.config.notifications;
    return Array.isArray(e) ? e.filter(O) : [];
  }
  updateNotification(e, t) {
    const i = this.notifications;
    if (t) {
      const s = { ...i[e], ...t };
      s.icon === void 0 && delete s.icon, i[e] = s;
    } else i.splice(e, 1);
    this.updateConfig("notifications", i.length ? i : void 0);
  }
  setCondition(e, t, i, s) {
    const a = i === "above" || i === "below";
    this.updateNotification(e, {
      condition: {
        condition: a ? "numeric_state" : "state",
        ...t ? { entity: t } : {},
        [i]: a ? ti(s) ?? "" : s
      }
    });
  }
  entityPicker(e, t, i, s, a) {
    return p`<ha-selector data-field=${e} .hass=${this.hass} .label=${t}
      .selector=${{ entity: a ? { filter: [{ domain: a }] } : {} }} .value=${i}
      @value-changed=${(o) => {
      o.stopPropagation(), s(typeof o.detail.value == "string" && o.detail.value || void 0);
    }}></ha-selector>`;
  }
  renderNotification(e, t) {
    const { entity: i, operator: s, value: a } = vn(e.condition);
    return p`
      <div class="notice-config">
        <label>Message
          <input type="text" data-field="message" .value=${typeof e.message == "string" ? e.message : ""}
            @change=${(o) => this.updateNotification(t, { message: o.currentTarget.value })}>
        </label>
        <ha-selector data-field="icon" .hass=${this.hass} .label=${"Icône de notification"}
          .selector=${{ icon: {} }} .value=${Wi(e.icon)}
          @value-changed=${(o) => {
      o.stopPropagation(), this.updateNotification(t, { icon: Wi(o.detail.value) });
    }}></ha-selector>
        ${this.entityPicker("entity", "Entité de la condition", i, (o) => this.setCondition(t, o, s, a))}
        <label>Condition
          <select data-field="operator" .value=${s} @change=${(o) => {
      this.setCondition(t, i, o.currentTarget.value, "");
    }}>
            ${Object.entries(qo).map(([o, r]) => p`<option value=${o} ?selected=${o === s}>${r}</option>`)}
          </select>
        </label>
        <label>${s === "above" || s === "below" ? "Seuil" : "État (p. ex. on, off)"}
          <input data-field="state" type=${s === "above" || s === "below" ? "number" : "text"} step="any"
            .value=${a} @change=${(o) => {
      this.setCondition(t, i, s, o.currentTarget.value);
    }}>
        </label>
        <button type="button" @click=${() => this.updateNotification(t, void 0)}>Supprimer cette notification</button>
      </div>
    `;
  }
  render() {
    const e = js(this.config.background_blur);
    return p`
      <div class="fields">
        ${No.map(({ key: t, label: i, domain: s }) => this.entityPicker(t, i, this.config[t], (a) => this.updateConfig(t, a), s))}
      </div>
      ${yi(
      this.config.background_opacity,
      (t) => this.updateConfig("background_opacity", t),
      this.config.show_background === !1 ? 0 : 100
    )}
      <label>Flou d’arrière-plan
        <input type="range" min="0" max=${Rs} step="1" aria-label="Flou d’arrière-plan"
          aria-valuetext=${e === 0 ? "Désactivé" : `${e} px`} .value=${K(String(e))}
          @input=${(t) => this.updateConfig("background_blur", t.currentTarget.valueAsNumber)}>
        <output>${e === 0 ? "Désactivé" : `${e} px`}</output>
      </label>
      ${cr(this.config.alarm_actions, (t) => this.updateConfig("alarm_actions", t))}
      <details>
        <summary>Notifications</summary>
        <div class="weather-notice-config">
          ${this.entityPicker(
      "weather_alert_entity",
      "Vigilance météo",
      yn(this.config.weather_alert_entity),
      (t) => this.updateConfig("weather_alert_entity", t),
      "sensor"
    )}
          <label>Afficher la vigilance à partir du niveau
            <select data-field="weather_alert_threshold" .value=${K(Ui(this.config.weather_alert_threshold))}
              @change=${(t) => this.updateConfig(
      "weather_alert_threshold",
      Ui(t.currentTarget.value)
    )}>
              <option value="orange">Orange</option>
              <option value="yellow">Jaune</option>
            </select>
          </label>
        </div>
        ${this.notifications.map((t, i) => this.renderNotification(t, i))}
        <div class="notice-config">
          <button type="button" @click=${() => this.updateNotification(this.notifications.length, {
      message: "",
      condition: { condition: "state", state: "on" }
    })}>Ajouter une notification</button>
        </div>
      </details>
    `;
  }
}
const ot = "noctis-laundry-card", Zi = "noctis-laundry-card-editor", Le = ["wash", "rinse", "spin", "dry"], xn = [...Le, "running", "paused", "ready", "finished", "unload"], ai = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, Ys = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, Xs = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, Qs = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, Ki = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, ea = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, ta = { dark: "Neutre foncé", light: "Neutre clair" }, ia = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function xe(n) {
  if (typeof n != "string") return;
  const e = n.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Ji = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, na = new Map(xn.flatMap(
  (n) => Ji[n].map((e) => [e, n])
));
function dr(n) {
  const e = xe(n);
  return e === void 0 ? void 0 : na.get(e);
}
function Ve(n, e) {
  if (n === void 0) return;
  const t = typeof n == "string" ? { entity: n } : n;
  if (!O(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function ur(n, e) {
  const t = /* @__PURE__ */ new Map();
  if (n === void 0) return na;
  if (!O(n)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [i, s] of Object.entries(n)) {
    const a = xn.find((o) => o === i);
    if (!a || !Array.isArray(s))
      throw new Error(`${e}.${i} : utiliser une liste pour un état reconnu.`);
    for (const o of s) {
      const r = xe(o);
      if (!r || t.has(r))
        throw new Error(`${e}.${i} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(r, a);
    }
  }
  return t;
}
function ss(n, e) {
  if (!O(n)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = Ve(n.remaining, `${e}.remaining`), i = Ve(n.unload, `${e}.unload`), s = Ve(n.door, `${e}.door`);
  if (s && (!s.entity.startsWith("binary_sensor.") || s.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const a = O(n.remaining) ? n.remaining.format : void 0, o = vt(Ki, a, "minutes", `${e}.remaining.format`);
  return {
    device: typeof n.device == "string" && n.device.trim() || void 0,
    status: Ve(n.status, `${e}.status`),
    phase: Ve(n.phase, `${e}.phase`),
    unload: i,
    door: s,
    unloadMode: vt(ia, n.unload_mode, i ? "signal" : s ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: o },
    estimatedEnd: Ve(n.estimated_end, `${e}.estimated_end`),
    states: ur(n.states, `${e}.states`)
  };
}
function vt(n, e, t, i) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(n, e))
    throw new Error(`${i} : choisir une des valeurs ${Object.keys(n).join(", ")}.`);
  return e;
}
function $t(n) {
  if (!O(n)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(Xs), "show_background"])
    if (n[e] !== void 0 && typeof n[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: ss(n.washer ?? {}, "washer"),
    dryer: ss(n.dryer ?? {}, "dryer"),
    animate: n.animate !== !1,
    background: vt(Qs, n.background, n.show_background === !1 ? "none" : "slate", "background"),
    backgroundOpacity: ct(n.background_opacity),
    showAppliances: n.show_appliances !== !1,
    readyLabel: (typeof n.ready_label == "string" ? n.ready_label.trim() : "") || ai.ready,
    infoPosition: vt(ea, n.info_position, "auto", "info_position"),
    finish: vt(ta, n.finish, "dark", "finish")
  };
}
const _n = ae`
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
`, Ft = 6e4, hr = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, pr = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function _e(n, e) {
  const t = E(n, e?.entity), i = W(t);
  if (!(!i || /^(unknown|unavailable)$/i.test(i)))
    return e?.attribute ? E(t?.attributes, e.attribute) : i;
}
function oi(n) {
  return typeof n == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(n) ? Date.parse(n) : NaN;
}
function Nt(n, e) {
  const t = E(n?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? E(n?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const a = t?.attributes.unit_of_measurement, o = typeof a == "string" ? E(hr, a.trim()) : void 0;
    if (o) return o;
  }
  const i = _e(n?.states, e);
  if (Number.isFinite(oi(i))) return "timestamp";
  if (typeof i == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(i)) return "clock";
}
function mr(n, e) {
  if (e === "clock") {
    const s = typeof n == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(n.trim());
    if (!s || s[1] && Number(s[2]) >= 60) return;
    const a = Number(s[1] ?? 0) * 60 + Number(s[2]) + Number(s[3]) / 60;
    return Number.isSafeInteger(Math.ceil(a)) ? a : void 0;
  }
  const t = typeof n == "number" ? n : typeof n == "string" && /^\d+(?:\.\d+)?$/.test(n.trim()) ? Number(n) : NaN, i = t * pr[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(i)) ? i : void 0;
}
function fr(n, e, t) {
  const i = oi(_e(n?.states, e));
  return i > t ? i : void 0;
}
function gr(n, e, t, i) {
  const s = _e(n?.states, e), a = e.format === "auto" ? Nt(n, e) : e.format;
  if (!a) return {};
  if (a !== "timestamp") {
    const c = mr(s, a);
    if (c === void 0) return {};
    const l = E(n?.states, e.entity), u = JSON.stringify([e.entity, e.attribute, a]), d = i?.duration?.key === u ? i.duration : void 0, h = oi(e.attribute ? l?.last_updated : l?.last_changed), m = d?.minutes === c;
    let v = h;
    m && (e.attribute || !Number.isFinite(h)) && Number.isFinite(d.measuredAt) && (v = d.measuredAt), !Number.isFinite(v) && d && !m && (v = t), i && (i.duration = { key: u, minutes: c, measuredAt: v });
    const y = v + c * Ft;
    return {
      minutes: Math.ceil(c),
      end: v <= t && y > t && Number.isFinite(new Date(y).getTime()) ? y : void 0
    };
  }
  const o = oi(s);
  if (!Number.isFinite(o)) return { isTimestamp: !0 };
  const r = Math.max(0, o - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(r / Ft),
    end: r ? o : void 0,
    refreshIn: r ? r % Ft || Ft : void 0
  };
}
function br(n, e) {
  const t = e?.locale?.language || "fr", i = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, s = e?.locale?.time_format, a = s === "12" || s !== "24" && new Intl.DateTimeFormat(s === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, o = new Intl.DateTimeFormat(t, {
    hour: a ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: a ? "h12" : "h23",
    timeZone: i
  }), r = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: i }), c = o.format(n);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: r.format(n) };
}
const yr = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, vr = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, $r = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, wr = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, Ci = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, Lt = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, Si = /\b(?:cycle|programme?|program|laundry job)\b/, zi = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, xr = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, as = /\b(?:last|previous|derniere|dernier|debut|start)\b/, Ei = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, _r = /\b(?:door|porte|contact)\b/, Ti = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, kr = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, Ar = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function wt(n) {
  return typeof n == "string" ? n.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function Ht(n, e) {
  return e.some((t) => {
    const i = wt(t);
    return yr.test(i) || !wr.test(i) && (n === "washer" ? vr : $r).test(i);
  });
}
function sa(n, e) {
  const t = E(n?.entities, e), s = E(n?.states, e)?.attributes ?? {}, a = e.split(".", 1)[0], o = [e.slice(a.length + 1), t?.name, t?.translation_key, s.friendly_name];
  return { entry: t, attributes: s, domain: a, name: o };
}
function Yi(n, e) {
  const { entry: t, attributes: i, domain: s, name: a } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(s)) return !1;
  const o = a.map(wt).join(" "), r = Object.keys(i).map(wt), c = i.device_class ?? t?.device_class;
  if (n === "door")
    return s === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const l = Array.isArray(i.options) && i.options.some((u) => kr.test(wt(u)));
  return n === "estimated_end" ? s === "sensor" && xr.test(o) && !as.test(o) && !Ti.test(o) : n === "remaining" ? r.some((u) => zi.test(u)) ? !0 : Ti.test(o) ? !1 : zi.test(o) || s === "timer" && Si.test(o) || (c === "duration" || c === "timestamp" || Ar.test(String(i.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(o) && !as.test(o) : n === "unload" ? r.some((u) => Ei.test(u)) || Ei.test(o) : Ti.test(o) || zi.test(o) || Ei.test(o) ? !1 : n === "phase" ? l || Lt.test(o) || r.some((u) => Lt.test(u)) || Si.test(o) && Ci.test(o) && s === "sensor" : l || Ci.test(o) || Lt.test(o) || Si.test(o) || r.some((u) => Lt.test(u) || Ci.test(u));
}
function aa(n, e, t) {
  const i = [.../* @__PURE__ */ new Set([...Object.keys(n?.states ?? {}), ...Object.keys(n?.entities ?? {})])].map((u) => ({ id: u, ...sa(n, u) })), s = new Set(i.filter(({ entry: u, name: d }) => u?.device_id && Ht(e, d)).map(({ entry: u }) => u.device_id)), a = Object.entries(n?.devices ?? {}).flatMap(([u, d]) => !d || d.entry_type === "service" ? [] : !s.has(u) && !Ht(e, [d.name_by_user, d.name, d.model, d.model_id]) ? [] : [u]), o = new Set(a), r = ({ entry: u, name: d }) => t ? u?.device_id === t : u?.device_id ? o.has(u.device_id) : Ht(e, d), c = i.filter(r), l = () => {
    const u = E(n?.devices, t)?.area_id;
    return i.filter((d) => {
      if (!Yi("door", d)) return !1;
      if (r(d)) return !0;
      const h = E(n?.devices, d.entry?.device_id), m = d.entry?.area_id || h?.area_id;
      return m ? m === u : [...d.name, h?.name_by_user, h?.name].some((v) => _r.test(wt(v)) && Ht(e, [v]));
    }).map(({ id: d }) => d);
  };
  return {
    devices: a,
    entities: (u) => u === "door" ? l() : c.filter((d) => Yi(u, d) && (u !== "estimated_end" || Nt(n, { entity: d.id }) === "timestamp")).map(({ id: d }) => d)
  };
}
function Mr(n, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((a) => {
    const o = E(n?.entities, a?.entity)?.device_id;
    return o ? [o] : [];
  })), i = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!i) return;
  const s = Object.entries(n?.entities ?? {}).flatMap(([a, o]) => o?.device_id === i && Yi("estimated_end", sa(n, a)) && Nt(n, { entity: a }) === "timestamp" ? [{ entity: a }] : []);
  return s.length === 1 ? s[0] : void 0;
}
function ri(n, e) {
  const t = xe(e);
  return t ? n.states.get(t) : void 0;
}
function Ke(n, e) {
  const t = E(n, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
function oa(n, e) {
  return xe(_e(n, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function Cr(n, e, t) {
  const i = ri(n, _e(e, n.status)), s = ri(n, _e(e, n.phase)), a = Ke(e, n.status), o = [
    i === "finished" || i === "unload" ? n.status : void 0,
    s === "finished" && (i !== "running" || Ke(e, n.phase) >= a) ? n.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [Ke(e, c)] : []);
  if (n.unloadMode === "signal" && n.unload && !n.unload.attribute && oa(e, n.unload) === "termine") {
    const c = Ke(e, n.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const r = o.filter((c) => Number.isFinite(c) && c <= t);
  return r.length ? Math.min(...r) : void 0;
}
function ra(n, e) {
  if (n === void 0 || !Number.isFinite(n) || n > e) return { state: "unload" };
  const t = e - n;
  return { state: "unload", completedAt: n, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function Sr(n, e) {
  const t = ri(n, _e(e, n.status));
  if (!t) return "unavailable";
  const i = ri(n, _e(e, n.phase)), s = t === "running" && i === "finished" && Ke(e, n.phase) >= Ke(e, n.status);
  if (t === "running" && !s)
    return Le.find((o) => o === i) ?? "running";
  const a = s || t === "ready" && i === "finished" ? "finished" : t;
  if (a !== "ready" && a !== "unload" && a !== "finished") return a;
  if (n.unloadMode === "signal" && n.unload) {
    const o = oa(e, n.unload);
    return o === "on" || o === "termine" ? "unload" : o === "off" || o === "vide" ? "ready" : o === "en cours" ? a === "finished" ? "finished" : "running" : a === "finished" ? "finished" : "unavailable";
  }
  return a;
}
function zr(n, e, t = Date.now(), i) {
  const s = e?.connected === !1 ? "unavailable" : Sr(n, e?.states);
  if (s === "unload" || s === "finished" && n.unloadMode === "door") {
    const u = Cr(n, e?.states, t);
    if (s === "unload") return ra(u, t);
    if (u !== void 0) return { state: s, completedAt: u };
  }
  if (s !== "running" && !Le.some((u) => u === s)) return { state: s };
  const a = n.remaining ? gr(e, n.remaining, t, i) : {}, o = n.estimatedEnd ?? (a.isTimestamp ? void 0 : Mr(e, n)), r = fr(e, o, t) ?? a.end, c = a.isTimestamp && a.minutes === 0 ? void 0 : a.minutes, l = Math.min(a.refreshIn ?? 1 / 0, r === void 0 ? 1 / 0 : r - t);
  return {
    state: s,
    ...c !== void 0 ? { minutes: c } : {},
    ...r !== void 0 ? { end: r } : {},
    ...Number.isFinite(l) ? { refreshIn: l } : {}
  };
}
function os(n) {
  return n < 60 ? `${n} min` : `${Math.floor(n / 60)}h${String(n % 60).padStart(2, "0")}`;
}
const Er = ae`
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
  .band[data-lateral] .details:has(.end-slot, .elapsed)::before {
    height: calc(var(--phase-height) + var(--time-height));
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
  .band[data-lateral] .reading { padding: 0 2px; line-height: 17px; background: none; }
  .band[data-lateral] .timing {
    grid-area: auto;
    width: 100%;
  }
  .band[data-lateral] .timing > :is(.end-slot, .elapsed),
  .band[data-lateral] .timing:has(.end-slot) .duration-slot { background: none; }
  @container (width <= 470px) {
    .band section { --time-height: 18px; padding: 5px; }
    .band[data-lateral] section { --phase-height: 32px; --time-height: 18px; }
    .picture-slot { --picture-limit: 77px; }
    .band[data-lateral] .picture-slot { --picture-limit: 62px; }
    .band[data-lateral] .washer .picture-slot { margin-inline-end: 10px; }
    .band[data-lateral] .dryer .picture-slot { margin-inline-start: 10px; }
    .machine-name { font-size: 15px; line-height: 17.5px; }
    .band[data-lateral][data-pictures] .machine-name { padding-inline: 2px; font-size: 14px; line-height: 16.25px; }
    .reading { font-size: 15px; }
    .band[data-lateral] .reading { font-size: 13.5px; line-height: 16px; }
    .band[data-lateral] [data-state="ready"] .reading {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      white-space: normal;
    }
    .timing { font-size: 12px; }
    .remaining { font-size: 15px; }
  }

  .band[data-static] .window .drum { animation: none; }
  @media (prefers-reduced-motion: reduce) {
    .band .window .drum { animation: none; }
  }
`, Tr = 2880 * 60, bt = 1e-6;
function Or(n) {
  return ["status", "phase", "door"].flatMap((e) => {
    const t = n[e];
    return t ? [{ signal: e, source: t }] : [];
  });
}
function Nr(n) {
  if (typeof n != "string") return;
  const e = Date.parse(n);
  if (!Number.isFinite(e)) return;
  const t = n.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function qr(n, e, t, i, s) {
  if (!Array.isArray(n) || n.length === 0 || n.length > 2e4) return;
  const a = [];
  for (const o of n) {
    if (!O(o) || typeof o.s != "string" || typeof o.lu != "number" || !Number.isFinite(o.lu) || o.lu < i - bt || o.lu > s + bt) return;
    const r = O(o.a) ? o.a : void 0;
    if (t.attribute && !r && xe(o.s)) return;
    const c = !t.attribute && typeof o.lc == "number" ? o.lc : o.lu;
    if (!Number.isFinite(c) || c > o.lu + bt) return;
    const l = xe(t.attribute && xe(o.s) ? E(r, t.attribute) : o.s);
    a.push({
      signal: e,
      state: l,
      at: Math.max(c, i),
      recorded: !0,
      boundary: c <= i + bt,
      updatedAt: o.lu
    });
  }
  return a;
}
function Ir(n, e, t, i) {
  const s = O(n) ? n : void 0, a = e.map(({ signal: o, source: r }) => qr(E(s, r.entity), o, r, t, i));
  return {
    events: a.flatMap((o) => o ?? []),
    complete: a.every((o, r) => !!o || e[r].signal === "phase")
  };
}
function Xi(n) {
  return n === "running" || Le.some((e) => e === n);
}
function Oi(n) {
  return Xi(n) || n === "paused";
}
function Pr(n) {
  const e = (t) => (t.boundary ? 0 : 2) + Number(t.recorded);
  return [...n].sort((t, i) => t.at - i.at || e(i) - e(t));
}
function Dr(n, e, t) {
  const i = Pr(e), s = {}, a = (d) => d?.state ? n.states.get(d.state) : void 0;
  let o, r, c = -1 / 0, l = !1, u = 0;
  for (; u < i.length; ) {
    const d = i[u].at, h = { ...s }, m = {};
    for (; u < i.length && i[u].at === d; u++) {
      const M = i[u], C = m[M.signal];
      C ? C.recorded === M.recorded && C.boundary === M.boundary && C.state !== M.state && (m[M.signal] = { ...C, state: void 0 }) : m[M.signal] = M;
    }
    Object.assign(s, m);
    const v = a(s.status), y = a(s.phase), b = a(h.status) !== v, w = a(h.phase) !== y;
    (b && Oi(v) && !Oi(a(h.status)) || o && Xi(v) && w && Xi(y)) && (o = void 0), (m.status && !m.status.state || m.phase && h.phase?.state && !m.phase.state) && (c = d, l = !1), l ||= [m.status, m.phase].some((M) => M?.recorded && Oi(a(M)));
    const _ = m.status && b && (v === "finished" || v === "unload") ? m.status : m.phase && w && y === "finished" ? m.phase : void 0, g = !!(_?.recorded && !_.boundary && v && l);
    _ && (!o || !o.recorded && g) && (o = { at: d, recorded: g, opened: !1 }, g && (l = !1));
    const k = m.door, $ = r && (r.updatedAt ?? r.at), x = k?.recorded && r?.state === "off" && $ !== void 0 && $ >= c && $ <= d;
    o && t && o.recorded && v && k && !k.boundary && d > o.at && k.state === "on" && h.door?.state === "off" && x && (o.opened = !0), k?.recorded && (r = k);
  }
  return o;
}
const rs = [0, 1500, 6e3, 3e4];
class Rr {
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
  update(e, t, i, s) {
    if (e !== this.config) {
      this.config = e;
      const d = e.unloadMode === "door" && e.door && e.status ? JSON.stringify([e.status, e.phase, e.door, [...e.states]]) : void 0;
      d !== this.key && (this.suspend(), this.key = d, this.sources = d ? Or(e) : []);
    }
    if (e.unloadMode !== "door") return i;
    if (!this.key) return i === "ready" ? "unavailable" : i === "finished" ? "unload" : i;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), i;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t, this.state = i, this.changed = s;
    const a = Date.now() / 1e3, o = i === "running" || i === "paused" || Le.some((d) => d === i);
    o && (this.pendingSince = void 0, this.openedAt = void 0);
    let r;
    const c = this.sources.map(({ signal: d, source: h }) => {
      const m = E(t.states, h.entity), v = Nr(h.attribute ? m?.last_updated : m?.last_changed);
      return {
        signal: d,
        state: xe(_e(t.states, h)),
        stamp: v !== void 0 && v <= a + 5 ? v : void 0
      };
    }), l = JSON.stringify(c);
    if (l !== this.signature) {
      this.signature = l, this.invalidate();
      for (const { signal: h, state: m, stamp: v } of c) {
        const y = this.last.get(h), b = v ?? a;
        if (y && y.state === m && (y.at === b || v === void 0)) continue;
        h === "door" && m === "on" && v !== void 0 && y && y.state !== "on" && (!y.stamped || y.at < v) && (r = v);
        const w = { signal: h, state: m, at: b, recorded: !1, boundary: !1, stamped: v !== void 0 };
        this.live.push(w), this.last.set(h, w);
      }
      this.live = this.live.slice(-256);
      const d = c.some(({ signal: h, state: m, stamp: v }) => h !== "door" && v !== void 0 && !!m && ["finished", "unload"].includes(e.states.get(m) ?? ""));
      i === "unload" || i === "finished" ? this.untimedEnd ||= !d : i !== "ready" && i !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (o) return i;
    const u = c.reduce((d, { signal: h, state: m, stamp: v }) => h !== "door" && v !== void 0 && m && ["finished", "unload"].includes(e.states.get(m) ?? "") ? Math.max(d, v) : d, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && u > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), r !== void 0 && this.pendingSince !== void 0 && r > Math.max(this.pendingSince, u) && (this.openedAt = r), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && i !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || i === "finished" || i === "unload" ? (this.pendingSince ??= a, "unload") : (this.pendingSince = void 0, i === "ready" && !this.currentCycleMatches ? "unavailable" : i);
  }
  replay() {
    this.config && (this.end = Dr(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
  }
  matchesCurrentCycle() {
    const e = /* @__PURE__ */ new Map();
    for (const t of this.history?.events ?? []) {
      const i = e.get(t.signal);
      (!i || (i.updatedAt ?? i.at) <= (t.updatedAt ?? t.at)) && e.set(t.signal, t);
    }
    return this.sources.every(({ signal: t }) => {
      if (t === "door") return !0;
      const i = this.last.get(t), s = e.get(t);
      return t === "phase" && (!i?.state || !s) ? !0 : !!i && !!s && s.state === i.state && (s.updatedAt ?? s.at) + bt >= i.at;
    });
  }
  invalidate() {
    this.generation++, this.attempts = 0, window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= rs.length || this.state === "unavailable" || this.end?.opened || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.attempts && this.currentCycleMatches && !this.end && !this.untimedEnd && this.state !== "finished" && this.state !== "unload") return;
    const e = Math.max(rs[this.attempts], this.lastRequest + 1e3 - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++, this.lastRequest = performance.now();
    const t = this.generation, i = this.sources, s = Date.now(), a = s - Tr * 1e3;
    let o;
    try {
      const r = await Promise.race([
        e.callWS({
          type: "history/history_during_period",
          entity_ids: [...new Set(i.map(({ source: c }) => c.entity))],
          start_time: new Date(a).toISOString(),
          end_time: new Date(s).toISOString(),
          include_start_time_state: !0,
          significant_changes_only: !1,
          minimal_response: !1,
          no_attributes: i.every(({ source: c }) => !c.attribute)
        }),
        new Promise((c, l) => {
          o = window.setTimeout(() => l(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const c = Ir(r, i, a / 1e3, s / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(o), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
function jr(n, e, t) {
  const i = new URL(n.hassUrl?.("") || window.location.origin, window.location.origin);
  return "noctis-laundry-unload:" + JSON.stringify([
    i.origin + i.pathname.replace(/\/+$/, ""),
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
function Fr(n, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const i = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((s) => {
    const a = E(n.states, s?.entity);
    if (!a || a.state === "unknown" || a.state === "unavailable") return;
    const o = s?.attribute ? a.last_updated : a.last_changed;
    return o && Number.isFinite(Date.parse(o)) ? o : void 0;
  });
  return i.some(Boolean) ? JSON.stringify(i) : t === void 0 ? void 0 : String(t);
}
class Lr {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, i, s, a) {
    const o = jr(e, t, i), r = s === "unload" ? Fr(e, i, a) : void 0, c = s === "running" || s === "paused" || Le.some((u) => u === s), l = this.key === o && r !== void 0 && r !== this.cycle && !this.cycle?.startsWith("recorder:") && r.startsWith("recorder:") && a !== void 0 && this.confirmedAt !== void 0 && a <= this.confirmedAt;
    if ((this.key !== o || this.cycle !== r && !l || s !== "unload") && (this.confirmed = !1, this.confirmedAt = void 0), c && (!this.wasActive || this.key !== o))
      try {
        window.localStorage.removeItem(o);
      } catch {
      }
    if (this.key = o, this.cycle = r, this.wasActive = c, this.confirmed && l && this.confirm(), s !== "unload") return !1;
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
const Hr = {
  ...ai,
  unavailable: "Indisponible"
}, cs = 400, ye = (n) => new URL(n, import.meta.url).href, Ur = {
  night: ye("cozy-laundry-night.webp"),
  original: ye("cozy-laundry-original.webp"),
  slate: ye("cozy-laundry-nook.webp"),
  nocturne: ye("cozy-laundry-nocturne.webp")
}, Ae = [
  { side: "washer", image: ye("cozy-laundry-wash.jpg"), plates: {
    dark: ye("cozy-laundry-washer-dark.webp"),
    light: ye("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: ye("cozy-laundry-dry.jpg"), plates: {
    dark: ye("cozy-laundry-dryer-dark.webp"),
    light: ye("cozy-laundry-dryer-light.webp")
  } }
];
class Wr extends le {
  static styles = [_n, wn, Er];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(Zi);
  }
  static getStubConfig() {
    return { type: `custom:${ot}`, background: "night" };
  }
  config = $t({});
  homeAssistant;
  observations = Ae.map(() => ({}));
  doors = Ae.map(() => new Rr());
  confirmations = Ae.map(() => new Lr());
  machinePresses = /* @__PURE__ */ new Map();
  readings = Ae.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470;
    t !== this.isWide && (this.isWide = t, this.config.infoPosition === "auto" && this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant, i = Ae.map((s, a) => this.machineEntity(a));
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone || i.some((s, a) => s !== this.machineEntity(a))) && this.requestUpdate();
  }
  setConfig(e) {
    this.config = $t(e), this.clearMachinePresses(), this.updateReadings(), this.requestUpdate();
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
    const t = this.config[Ae[e].side];
    return [t.status, t.phase, t.remaining, t.estimatedEnd].find((s) => E(this.homeAssistant?.states, s?.entity))?.entity;
  }
  cancelMachinePress(e) {
    window.clearTimeout(this.machinePresses.get(e)?.timer), this.machinePresses.delete(e);
  }
  clearMachinePresses() {
    for (const e of this.machinePresses.keys()) this.cancelMachinePress(e);
  }
  pressMachine(e, t) {
    if (t.button !== 0 || !this.isConnected || this.inEditor() || !this.homeAssistant) return;
    const i = this.machineEntity(e), s = this.readings[e].state === "unload";
    if (t.detail === 0) {
      this.cancelMachinePress(e), i && je(this, i);
      return;
    }
    if (!i && !s) return;
    const a = this.machinePresses.get(e), { clientX: o, clientY: r, timeStamp: c } = t;
    if (this.cancelMachinePress(e), a && c - a.time < cs && Math.hypot(a.x - o, a.y - r) < 24) {
      a.unload && this.confirmUnload(e, t);
      return;
    }
    if (t.detail > 1) return;
    const l = window.setTimeout(() => {
      this.machinePresses.delete(e), i && this.isConnected && !this.inEditor() && i === this.machineEntity(e) && je(this, i);
    }, cs);
    this.machinePresses.set(e, { time: c, x: o, y: r, unload: s, timer: l });
  }
  updateReadings() {
    const e = Date.now(), t = Ae.map(({ side: a }, o) => {
      const r = this.config[a], c = zr(r, this.homeAssistant, e, this.observations[o]), l = this.doors[o], u = this.isConnected ? l.update(r, this.homeAssistant, c.state, () => this.updateReadings()) : c.state, d = r.unloadMode === "door" ? l.completedAt : c.completedAt;
      return this.homeAssistant && !this.inEditor() && this.confirmations[o].update(this.homeAssistant, a, r, u, d) ? { state: "ready" } : r.unloadMode === "door" && u === "unload" ? ra(d, e) : u === c.state ? c : { state: u };
    });
    t.some(({ state: a, minutes: o, end: r, completedAt: c, elapsed: l }, u) => {
      const d = this.readings[u];
      return a !== d.state || o !== d.minutes || r !== d.end || c !== d.completedAt || l !== d.elapsed;
    }) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const s = Math.min(...t.map((a) => a.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(s) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(s, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return $n("Buanderie", p`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-faint-background=${this.config.backgroundOpacity !== void 0 && this.config.backgroundOpacity <= 40}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? p`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${Ur[t]} alt=""></div>
        ` : f}
        ${Ae.map(({ side: i, image: s, plates: a }, o) => {
      const { state: r, minutes: c, end: l, elapsed: u } = this.readings[o], d = l === void 0 ? void 0 : br(l, this.homeAssistant), h = Ys[i], m = r === "unload" && !this.inEditor(), v = !this.inEditor() && !!this.machineEntity(o);
      return p`
            <section class=${i} data-state=${r} ?data-inspect=${v} aria-labelledby=${`${i}-name`}
              @click=${(y) => this.pressMachine(o, y)}>
              <h3 class="machine-name" id=${`${i}-name`}>${h}</h3>
              ${v ? p`
                <button class="machine-info" type="button" aria-label=${`Fiche Home Assistant · ${h}`}></button>
              ` : f}
              ${this.config.showAppliances ? p`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${a[this.config.finish]} alt="">
                    <div class="window ${i}" data-state=${r}>
                      <img class="drum" src=${s} alt="">
                    </div>
                  </div>
                </div>
              ` : f}
              <div class="details">
                <div class="info">
                  <p class="reading" title=${r === "ready" ? this.config.readyLabel : f}>
                    <span class="phase" aria-live="polite" role=${m ? "button" : f}
                      tabindex=${m ? "0" : f}
                      aria-label=${m ? `${h} à vider. Confirmer le vidage` : f}
                      @keydown=${(y) => {
        !y.repeat && (y.key === "Enter" || y.key === " ") && this.confirmUnload(o, y);
      }}>${r === "ready" ? this.config.readyLabel : Hr[r]}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${d !== void 0 || c !== void 0 || u !== void 0}>
                  ${l === void 0 || !d ? f : p`
                    <time class="end-slot estimated-end" datetime=${new Date(l).toISOString()}
                      title=${`Fin prévue le ${d.date} à ${d.time}`}>à <span class="time-value">${d.time}</span></time>
                  `}
                  ${c === void 0 ? f : p`
                    <span class="duration-slot">dans <span class="remaining">${os(c)}</span></span>
                  `}
                  ${u === void 0 ? f : p`
                    <span class="elapsed">depuis <span class="time-value">${os(u)}</span></span>
                  `}
                </p>
              </div>
            </section>
          `;
    })}
      </div>
    `, this.config.backgroundOpacity);
  }
}
const ci = ["status", "phase", "remaining", "unload"];
function ca(n) {
  return n.unload_mode === "signal" || n.unload_mode === void 0 && (n.unload !== void 0 || n.door === void 0);
}
function ls(n, e) {
  const t = E(n?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function Ni(n) {
  return Le.some((e) => n.includes(e));
}
function ds(n, e, t) {
  const i = {}, s = [];
  if (!t || !E(n?.devices, t)) return { preset: i, ambiguous: s };
  const a = aa(n, e, t), o = (y) => ls(n, y).map(dr), r = a.entities("status").filter((y) => {
    const b = o(y);
    return b.includes("ready") && b.includes("running") && !Ni(b);
  }), c = a.entities("status").filter((y) => {
    const b = o(y);
    return b.includes("ready") && Ni(b);
  }), l = r.length ? r : c, u = a.entities("phase").filter((y) => !l.includes(y) && Ni(o(y))), d = a.entities("remaining").flatMap((y) => {
    const b = Nt(n, { entity: y });
    return b ? [{ id: y, format: b }] : [];
  }), h = d.filter(({ format: y }) => y !== "timestamp"), m = (h.length ? h : d).map(({ id: y }) => y), v = Object.entries(n?.entities ?? {}).flatMap(([y, b]) => {
    if (b?.device_id !== t) return [];
    const w = ls(n, y).map(xe);
    return ["en cours", "terminé", "vidé"].every((_) => w.includes(_)) ? [y] : [];
  });
  for (const [y, b] of Object.entries({ status: l, phase: u, remaining: m, unload: v }))
    b.length > 1 && s.push(y), b.length === 1 && (i[y] = y === "remaining" ? { entity: b[0], format: "auto" } : b[0]);
  return { preset: i, ambiguous: s };
}
function Br(n, e, t) {
  const i = { ...n };
  e ? i.device = e : delete i.device;
  const s = new Set(ci.filter((a) => Array.isArray(n.detected_sources) && n.detected_sources.includes(a)));
  if (e !== n.device) {
    for (const a of s) delete i[a];
    s.clear();
  }
  for (const a of ci)
    i[a] !== void 0 || t[a] === void 0 || a === "unload" && !ca(n) || (i[a] = t[a], s.add(a));
  return s.size ? i.detected_sources = [...s] : delete i.detected_sources, i;
}
const qi = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, Vr = ["phase", "remaining", "estimated_end", "unload"], ft = (n) => ({
  select: { options: Object.entries(n).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function gt(n) {
  return typeof n == "string" ? n : O(n) && typeof n.entity == "string" ? n.entity : void 0;
}
class Gr extends le {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${ot}` };
  }
  setConfig(e) {
    $t(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return O(t) ? t : {};
  }
  updateConfig(e) {
    try {
      $t(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, vi(this, e), !0;
  }
  updateMachine(e, t, i) {
    const s = { ...this.machine(e) };
    if (i === void 0 ? delete s[t] : s[t] = i, ci.some((a) => a === t) && Array.isArray(s.detected_sources)) {
      const a = s.detected_sources.filter((o) => o !== t);
      a.length ? s.detected_sources = a : delete s.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: s });
  }
  updateDevice(e, t) {
    const { preset: i } = ds(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: Br(this.machine(e), t, i) });
  }
  updateSource(e, t, i, s) {
    const a = this.machine(e)[t], o = typeof s == "string" && s.trim() ? i === "attribute" ? s : s.trim() : void 0;
    if (i === "entity" && (!o || !O(a))) {
      const c = o && t === "remaining" && a === void 0 ? { entity: o, format: "auto" } : o;
      this.updateMachine(e, t, c);
      return;
    }
    const r = O(a) ? { ...a } : { entity: gt(a) };
    o === void 0 ? delete r[i] : Object.assign(r, { [i]: o }), this.updateMachine(e, t, r);
  }
  selector(e, t, i, s, a) {
    return p`
      <ha-selector data-field=${e} .hass=${this.hass} .label=${t} .selector=${i}
        .value=${s} .required=${!1}
        @value-changed=${(o) => {
      o.stopPropagation(), a(o.detail.value);
    }}></ha-selector>
    `;
  }
  scopeToggle(e, t, i) {
    return p`
      <label class="scope">
        <input type="checkbox" .checked=${t.has(e)} @change=${(s) => {
      s.currentTarget.checked ? t.add(e) : t.delete(e), this.requestUpdate();
    }}>
        ${i}
      </label>
    `;
  }
  devicePicker(e, t, i) {
    const a = (i ? [.../* @__PURE__ */ new Set([...t, i])] : t).map((r) => {
      const c = E(this.hass?.devices, r);
      return { value: r, label: c?.name_by_user || c?.name || c?.model || r };
    }), o = this.allDevices.has(e) ? { device: {} } : { select: { options: a, mode: "dropdown" } };
    return this.selector(
      "device",
      "Appareil (facultatif)",
      o,
      i,
      (r) => this.updateDevice(e, typeof r == "string" && r ? r : void 0)
    );
  }
  sourcePicker(e, t, i, s) {
    const a = i[t], o = gt(a), r = t === "door" ? { filter: { domain: "binary_sensor" } } : {}, c = this.allEntities.has(e) ? r : { include_entities: o ? [.../* @__PURE__ */ new Set([...s, o])] : s };
    return this.selector(
      t,
      qi[t],
      { entity: c },
      o,
      (l) => this.updateSource(e, t, "entity", l)
    );
  }
  stateField(e, t, i) {
    const s = i[t], a = Array.isArray(s) ? s.join(`
`) : "";
    return p`
      <label class="mapping">
        <span>${ai[t]}</span>
        <textarea rows="1" data-state=${t} .value=${a} @change=${(o) => {
      const r = o.currentTarget, c = r.value.split(`
`).map((d) => d.trim()).filter(Boolean), l = this.machine(e).states, u = { ...O(l) ? l : Ji };
      c.length ? u[t] = c : delete u[t], this.updateMachine(e, "states", u) || (r.value = a);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e, t) {
    const i = this.machine(e), s = typeof i.device == "string" ? i.device : void 0, a = aa(this.hass, e, s), { preset: o, ambiguous: r } = ds(this.hass, e, s), c = (g) => g !== "unload" || ca(i), l = r.filter((g) => !i[g] && c(g)), u = (g) => this.sourcePicker(e, g, i, a.entities(g)), d = i.remaining, h = gt(d), m = O(d) ? d.format ?? "minutes" : "minutes", v = m === "auto" && h ? Nt(this.hass, {
      entity: h,
      attribute: O(d) && typeof d.attribute == "string" ? d.attribute.trim() : void 0
    }) : m, y = gt(i.phase), b = E(this.hass?.states, y)?.attributes.friendly_name, w = O(i.states) ? i.states : Ji, _ = ["status", ...Vr].filter((g) => (g !== "unload" || t === "signal") && gt(i[g]));
    return p`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${Ys[e]}</summary>
        <div class="fields">
          ${s || Object.keys(this.hass?.devices ?? {}).length ? p`
            ${this.devicePicker(e, a.devices, s)}
            ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
          ` : f}
          ${s && ci.some((g) => o[g] && !i[g] && c(g)) ? p`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, s)}>Compléter les sources</button>
          ` : f}
          ${u("status")}
          ${u("remaining")}
          ${y || h ? p`
            <div class="summary">
              ${y ? p`<p>Phase du cycle · ${typeof b == "string" ? b : y}</p>` : f}
              ${h ? p`<p>${v ? `Format du temps restant · ${Ki[v]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : f}
            </div>
          ` : f}
          ${l.length ? p`<p>Plusieurs sources possibles pour ${l.map((g) => qi[g].toLowerCase()).join(", ")}.</p>` : f}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${u("phase")}
              ${this.selector(
      "unload_mode",
      "Mode de suivi du vidage",
      ft(ia),
      t,
      (g) => this.updateMachine(e, "unload_mode", g ?? "none")
    )}
              ${t === "signal" ? u("unload") : f}
              ${t === "door" ? p`
                ${u("door")}
                <p>Le passage de porte fermée à ouverte après la fin du cycle sert de signal de vidage.</p>
              ` : f}
              ${u("estimated_end")}
              ${h ? this.selector(
      "format",
      "Format du temps restant",
      ft(Ki),
      m,
      (g) => this.updateSource(e, "remaining", "format", g)
    ) : f}
              ${_.map((g) => {
      const k = i[g];
      return p`
                  <label class="attribute">
                    <span>Attribut · ${qi[g]}</span>
                    <input type="text" data-field=${`attribute-${g}`}
                      .value=${O(k) ? k.attribute ?? "" : ""}
                      @input=${($) => this.updateSource(e, g, "attribute", $.currentTarget.value)}>
                  </label>
                `;
    })}
            </div>
          </details>
          <details class="states">
            <summary>Correspondances des états</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${xn.map((g) => this.stateField(e, g, w))}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    const { washer: e, dryer: t, background: i } = $t(this.config);
    return p`
      <div class="editor">
        ${this.error ? p`<p class="error" role="alert">${this.error}</p>` : f}
        ${this.machineFields("washer", e.unloadMode)}
        ${this.machineFields("dryer", t.unloadMode)}
        <details class="appearance">
          <summary>Apparence</summary>
          <div class="fields">
            ${this.selector("background", "Fond", ft(Qs), i, (s) => {
      const a = { ...this.config, background: s ?? "none" };
      delete a.show_background, this.updateConfig(a);
    })}
            ${yi(
      this.config.background_opacity,
      (s) => this.updateConfig(Is(this.config, s))
    )}
            ${this.selector(
      "info_position",
      "Position des informations",
      ft(ea),
      this.config.info_position ?? "auto",
      (s) => this.updateConfig({ ...this.config, info_position: s ?? "auto" })
    )}
            ${this.selector(
      "finish",
      "Finition des machines",
      ft(ta),
      this.config.finish ?? "dark",
      (s) => this.updateConfig({ ...this.config, finish: s ?? "dark" })
    )}
            ${this.selector(
      "ready_label",
      "Libellé au repos",
      { text: { placeholder: ai.ready } },
      typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
      (s) => {
        const a = { ...this.config };
        typeof s == "string" && s.trim() ? a.ready_label = s : delete a.ready_label, this.updateConfig(a);
      }
    )}
            ${Object.entries(Xs).map(([s, a]) => p`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[s] !== !1}
                  @change=${(o) => this.updateConfig({ ...this.config, [s]: o.currentTarget.checked })}>
                ${a}
              </label>
            `)}
          </div>
        </details>
      </div>
    `;
  }
  static styles = ae`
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
  `;
}
const tt = gi(class extends bi {
  constructor() {
    super(...arguments), this.key = f;
  }
  render(n, e) {
    return this.key = n, e;
  }
  update(n, [e, t]) {
    return e !== this.key && (gn(n), this.key = e), t;
  }
}), Je = {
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
function Qi(n, e) {
  return n === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function li(n, e) {
  const i = `cozy-${n === "salon-rustique" ? "r5" : "r4"}-${n}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(i)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(i, import.meta.url).href;
}
function Zr(n, e = []) {
  return Je[n].flatMap((t, i) => e[i] ? [{
    entity: e[i],
    x: 50,
    y: 50,
    extent: 100,
    ...n === "salon-rustique" && i > 0 ? { layer: li(n, i) } : { dynamic: !0, color: n === "salon-rustique" ? "#ffad56" : "#ffac54", mask: li(n, i) }
  }] : []);
}
function di(n, e = !1) {
  return typeof n == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(n) && !n.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(n));
}
function Kr(n) {
  if (n !== void 0) {
    if (!Array.isArray(n) || n.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of n) {
      if (!O(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !di(e.mask, !0) || e.layer !== void 0 && !di(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const i = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && i === void 0) && (typeof i != "number" || !Number.isFinite(i) || (t === "extent" ? i < 1 || i > 200 : i < 0 || i > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Jr(n, e) {
  const t = n.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((o) => Math.round(o * 255 / Math.max(...t))).join(",")})`;
  const i = n.hs_color;
  if (Array.isArray(i) && i.length === 2 && i.every(Number.isFinite) && i[1] >= 0 && i[1] <= 100) return `hsl(${i[0]},100%,${100 - i[1] / 2}%)`;
  const s = n.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [o, r] = s, c = 1 - o - r, l = [3.2406 * o - 1.5372 * r - 0.4986 * c, -0.9689 * o + 1.8758 * r + 0.0415 * c, 0.0557 * o - 0.204 * r + 1.057 * c], u = Math.max(...l);
    if (u > 0) return `rgb(${l.map((d) => Math.round(255 * Math.max(0, d / u) ** (1 / 2.2))).join(",")})`;
  }
  const a = n.color_temp_kelvin;
  if (typeof a == "number" && Number.isFinite(a) && a > 0) {
    const o = Math.max(0, Math.min(1, (a - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + o * 119)},${Math.round(52 + o * 203)})`;
  }
  return e;
}
function Ut(n, e) {
  const t = n.color ?? "#ffad56", i = { power: 0, color: t };
  if (e?.state !== "on") return i;
  const s = (n.intensity ?? 100) / 100;
  if (n.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const a = e.attributes, o = Array.isArray(a.supported_color_modes) ? a.supported_color_modes : [a.color_mode], r = o.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), c = a.brightness, l = r && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, u = o.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: s * l, color: n.dynamic && u ? Jr(a, t) : t };
}
function Yr(n, e) {
  const t = new Set(n.map((c) => c.entity)), i = e?.connected === !1 ? void 0 : e?.states, s = (c) => {
    const l = E(i, c)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((u) => typeof u == "string") : [];
  }, a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  function r(c) {
    const l = a.get(c);
    if (l) return l;
    const u = [c], d = new Set(u), h = /* @__PURE__ */ new Set();
    for (; u.length; ) {
      const v = u.pop(), y = s(v);
      y.length || h.add(v);
      for (const b of y)
        d.has(b) || (d.add(b), u.push(b));
    }
    d.delete(c);
    const m = { seen: d, leaves: h };
    return a.set(c, m), m;
  }
  return n.map((c) => {
    const l = E(i, c.entity);
    if (l?.state !== "on" || !s(c.entity).length) return Ut(c, l);
    const { seen: u, leaves: d } = r(c.entity), h = new Set(d);
    for (const v of u)
      if (t.has(v))
        for (const y of r(v).leaves) h.delete(y);
    for (const v of h)
      o.has(v) ? h.delete(v) : o.add(v);
    if (h.size === d.size) return Ut(c, l);
    let m = Ut(c);
    for (const v of h) {
      const y = Ut(c, E(i, v));
      y.power > m.power && (m = y);
    }
    return m;
  });
}
function N(n, e, t, i, s, a = 3) {
  return `<rect x="${n}" y="${e}" width="${t}" height="${i}" fill="${s}" rx="${a}"/>`;
}
const J = "#101426", oe = "url(#oak)", re = "url(#cloth)", en = "url(#sky)", ui = (n) => N(n, 312, 10, 82, J), us = ui(352) + ui(676) + N(335, 299, 369, 17, oe), hs = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', ps = (n) => N(n, 253, 77, 60, re, 14), Ge = (n) => ui(n + 5) + ui(n + 86) + N(n, 259, 100, 79, re, 22), Xr = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + N(128, 306, 74, 87, oe, 21), Qr = N(385, 0, 3, 104, J) + N(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${J}"/>`, Ii = Array.from({ length: 5 }, (n, e) => N(300 + e * 58, 130, 56, 160, re)).join(""), Wt = (n, e) => `<circle cx="${n}" cy="${e}" r="43" fill="${J}" stroke="#637189" stroke-width="8"/>`, ec = [0, 1, 2].map((n) => N(280 + n * 47, 22 + n * 41, 360 - n * 94, 376 - n * 74, oe) + N(290 + n * 47, 32 + n * 41, 340 - n * 94, 366 - n * 74, J)).join(""), xt = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", N(302, 228, 400, 149, re, 34) + ps(343) + ps(580) + N(282, 293, 445, 83, J, 24) + N(329, 309, 351, 35, re, 13) + N(449, 363, 83, 55, J) + N(382, 355, 214, 15, oe, 8)],
  cuisine: ["Cuisine", Ii + N(276, 54, 347, 127, oe) + N(280, 181, 339, 4, "#ffcb81") + hs + N(245, 274, 482, 112, oe) + N(230, 268, 510, 13, "#bdb7b7") + N(325, 293, 126, 87, J) + N(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Ge(305) + Ge(588) + us + Ge(394) + N(485, 239, 42, 60, oe, 20) + N(496, 224, 19, 25, oe)],
  chambre: ["Chambre", N(264, 188, 358, 183, oe, 34) + N(280, 235, 152, 74, "#e1c4ab", 24) + N(447, 235, 151, 74, "#bcaeae", 24) + N(245, 286, 479, 109, re, 27) + N(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", us + N(511, 233, 19, 68, J) + N(411, 147, 222, 130, J, 9) + N(417, 153, 210, 115, en) + Ge(379) + N(368, 227, 122, 98, re, 19)],
  bains: ["Salle de bains", Ii + hs + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${re}"/>` + N(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Ii + N(349, 203, 117, 139, "#c2cad4", 14) + N(389, 311, 98, 79, re, 10) + N(353, 283, 229, 77, "#a4adbf", 38) + N(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", N(288, 187, 403, 202, re) + N(271, 171, 437, 22, oe) + Wt(391, 300) + Wt(586, 300) + N(299, 201, 380, 22, J) + N(479, 111, 77, 60, re, 14)],
  garage: ["Garage", N(232, 56, 493, 335, J) + Array.from({ length: 6 }, (n, e) => N(240, 65 + e * 50, 478, 47, re)).join("") + Wt(357, 345) + Wt(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + N(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", N(311, 48, 203, 342, oe) + N(470, 211, 31, 8, "#f4c985") + N(536, 306, 159, 82, J) + N(523, 291, 184, 20, oe)],
  couloir: ["Couloir", ec + N(398, 125, 125, 195, en) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", N(0, 247, 800, 9, J) + Array.from({ length: 10 }, (n, e) => N(20 + e * 80, 251, 5, 120, J)).join("") + Ge(290) + Ge(579) + N(470, 304, 10, 95, J) + N(409, 299, 134, 11, oe)]
}, ms = /* @__PURE__ */ new Map();
function tn(n) {
  if (n === "cozy") return "/local/noctis/cozy.webp";
  const e = ms.get(n);
  if (e) return e;
  const t = Array.from({ length: 18 }, (a, o) => N(o * 47, 154 + o * 73 % 107, 49, 225, "#303653") + N(o * 47 + 13, 184 + o * 73 % 107, 5, 10, "#f9c68a")).join(""), i = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${N(0, 0, 800, 450, en)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${n === "terrasse" ? "" : N(-117, -240, 635, 611, "url(#wall)") + N(532, 0, 10, 375, J) + N(738, 0, 14, 375, J)}
    ${N(0, 368, 800, 83, J)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${Xr}${xt[n][1]}${Qr}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(i)}`;
  return ms.set(n, s), s;
}
function la(n, e = !1) {
  if (di(n, e)) return !0;
  if (typeof n != "string" || !/^\/(?![\\/])|^https:\/\//i.test(n) || /[\s\\]/.test(n)) return !1;
  try {
    const t = new URL(n, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function tc(n) {
  if (n === void 0) return;
  if (!O(n) || n.scene !== void 0 && (typeof n.scene != "string" || !Object.hasOwn(xt, n.scene) || n.url !== void 0) || n.url !== void 0 && !la(n.url, !0)) throw new Error("Image Noctis invalide.");
  if (n.cozy !== void 0 && (typeof n.cozy != "string" || !Object.hasOwn(Je, n.cozy) || n.url !== void 0 || n.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = n.cozy;
  if (n.sources !== void 0 && (!Array.isArray(n.sources) || n.sources.length > (e === "salon-rustique" ? 5 : 4) || n.sources.some((t, i) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${Qi(e, i)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Kr(n.zones), n.interactive !== void 0 && typeof n.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const i = n[t];
    if (i !== void 0 && (typeof i != "number" || !Number.isFinite(i) || (t === "zoom" ? i < 100 || i > 300 : i < 0 || i > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function ic(n, e) {
  const t = n.cozy ? li(n.cozy) : n.scene ? tn(n.scene) : n.url;
  if (!t) return f;
  const i = n.x ?? 50, s = n.y ?? 50;
  return tt(t, p`<div class="scene" aria-hidden="true" style=${B({
    "--veil": String((n.shade ?? (n.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${B({
    left: `${i}%`,
    top: `${s}%`,
    transformOrigin: `${i}% ${s}%`,
    transform: `translate(${-i}%,${-s}%) scale(${(n.zoom ?? 100) / 100})`,
    opacity: String((n.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(a) => {
    const o = a.currentTarget, r = o.parentElement;
    o.naturalHeight && r && (r.style.setProperty("--ratio", String(o.naturalWidth / o.naturalHeight)), r.setAttribute("data-ready", ""));
  }}>
      ${n.zones?.map((a, o) => {
    const r = e[o], c = a.mask ?? a.layer, l = c ? `url("${c}")` : void 0;
    return p`<div class="emitter" data-kind=${a.layer ? "layer" : a.mask ? "mask" : "halo"}
          style=${B({
      left: `${a.x}%`,
      top: `${a.y}%`,
      width: `${a.extent}%`,
      height: `${a.extent}%`,
      transform: c ? `translate(-${a.anchor_x ?? 50}%,-${a.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: a.mask ? l : void 0,
      backgroundImage: a.layer ? l : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const nc = ae`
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
`, sc = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, ac = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function V(n) {
  return n?.visible !== !1 && n?.mode !== "hidden";
}
function ue(n) {
  return V(n) && n?.mode !== "console";
}
function da(n, e) {
  if (!O(n)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: i } = n;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(sc, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (i !== void 0 && typeof i != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (n.visible !== void 0 && typeof n.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (n.content !== void 0 && (typeof n.content != "string" || !Object.hasOwn(ac, n.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Fe = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, ua = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, ha = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, he = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, $e = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function it(n) {
  return {
    explicit: [n.band_icon, n.band_name, n.band_targets].some((t) => t !== void 0),
    band_icon: n.band_icon ?? !0,
    band_name: n.band_name ?? n.display === "mode",
    band_targets: n.band_targets ?? (n.display ? n.display === "target" : n.show_target_temperature !== !1 && n.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(n.readings?.target_temperature?.mode ?? ""))
  };
}
function nt(n, e) {
  return typeof e == "string" && e.startsWith(`${n}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function oc(n) {
  const { lighting: e, climate: t } = n;
  for (const [i, s, a, o] of [
    [e, ua, he, "Éclairages"],
    [t, ha, $e, "Chauffage / climatisation"]
  ])
    if (i !== void 0) {
      if (!O(i) || ["enabled", "information", ...i === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (r) => i[r] !== void 0 && typeof i[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (i.readings !== void 0) {
        if (!O(i.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [r, c] of Object.entries(i.readings)) {
          if (!Object.hasOwn(a, r)) throw new Error(`Information inconnue : ${r}.`);
          da(c, r);
        }
      }
    }
  if (O(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !nt("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((i) => !nt("light", i))))) throw new Error("Sélection d’éclairages invalide.");
  if (O(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((i) => i === t.display) || t.entity !== void 0 && !nt("climate", t.entity) || t.modes !== void 0 && (!O(t.modes) || Object.entries(t.modes).some(
    ([i, s]) => !Object.hasOwn(Fe, i) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const Et = "noctis-room-card", fs = `custom:${Et}`, nn = "noctis-room-card-editor", ce = [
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
], pa = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, ma = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, fa = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, ga = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, Tt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, rc = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, Ye = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Tt.garage
};
function kn(n) {
  return typeof n == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(n);
}
const Xe = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, cc = ce.filter((n) => "coverClasses" in n);
function ba(n) {
  return cc.filter(({ key: e, field: t }) => n[t] !== void 0 || n.metrics?.[e]);
}
function sn(n) {
  return n === "doors" || n === "windows";
}
const gs = Object.keys(Xe);
function an(n, e = !1) {
  const t = n.indicator_order ?? [], i = e ? [...gs.slice(0, -2), "lighting", "climate"] : gs;
  return [...t, ...i.filter((s) => !t.includes(s))];
}
function _t(n) {
  const e = n.background;
  return n.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Qe(n) {
  return n.room_icon ?? (n.show_area_icon === !1 ? "none" : n.area_icon?.trim() ? "custom" : "area");
}
const on = "auto", lc = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function qt(n, e) {
  return e.startsWith(`${n.domain}.`) || "coverClasses" in n && e.startsWith("cover.");
}
function ya(n) {
  if (!O(n) || n.type !== fs)
    throw new Error(`Type de carte attendu : ${fs}.`);
  if (Fo(n.history), n.ambient_enabled !== void 0 && typeof n.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const t of ["name", "area", "area_icon", "ambient_device"])
    if (n[t] != null && typeof n[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (n.presentation !== void 0 && (typeof n.presentation != "string" || !Object.hasOwn(pa, n.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const t of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...ce.map(({ field: i }) => i)])
    if (n[t] !== void 0 && typeof n[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  if (n.metrics !== void 0) {
    if (!O(n.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const t of ce) {
      const i = n.metrics[t.key];
      if (i === void 0) continue;
      if (!O(i)) throw new Error(`Réglages invalides : ${t.label}.`);
      if (da(i, t.label), i.opening_icon !== void 0 && (t.key !== "doors" && t.key !== "windows" || typeof i.opening_icon != "string" || !Object.hasOwn(Tt, i.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${t.label}.`);
      if (i.opening_visibility !== void 0 && (!("coverClasses" in t) || typeof i.opening_visibility != "string" || !Object.hasOwn(rc, i.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${t.label}.`);
      if (i.active_only !== void 0 && (t.key !== "presence" || typeof i.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (i.show_trend !== void 0 && (t.key !== "temperature" || typeof i.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${t.label}.`);
      if (va(t) && i.precision !== void 0 && (typeof i.precision != "number" || !Number.isInteger(i.precision) || i.precision < 0 || i.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const s = i.entities;
      if (s !== void 0 && (!Array.isArray(s) || t.domain === "sensor" && s.length > 1 || s.some((a) => typeof a != "string" || !lc.test(a) || !qt(t, a))))
        throw new Error(`Sélection d’entités invalide : ${t.label}.`);
    }
  }
  const e = n.openings;
  if (e !== void 0) {
    if (!O(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const t = /* @__PURE__ */ new Set();
      for (const i of e.items) {
        if (!O(i) || !kn(i.entity) || t.has(i.entity) || i.type !== void 0 && (typeof i.type != "string" || i.type !== "auto" && i.type !== "custom" && !Object.hasOwn(Ye, i.type)) || i.visibility !== void 0 && i.visibility !== "always" && i.visibility !== "open" || i.legacy_group !== void 0 && i.legacy_group !== "doors" && i.legacy_group !== "windows" || [i.icon, i.open_icon].some((s) => s !== void 0 && typeof s != "string"))
          throw new Error("Ouverture invalide ou en double.");
        t.add(i.entity);
      }
    }
  }
  if (oc(n), n.indicator_order !== void 0 && (!Array.isArray(n.indicator_order) || n.indicator_order.some((t) => typeof t != "string" || !Object.hasOwn(Xe, t)) || new Set(n.indicator_order).size !== n.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (n.mode !== void 0 && n.mode !== "standard" && n.mode !== "immersive") throw new Error("Mode inconnu.");
  if (n.band !== void 0 && (typeof n.band != "string" || !Object.hasOwn(ma, n.band)))
    throw new Error("Bandeau inconnu.");
  if (n.room_icon !== void 0 && (typeof n.room_icon != "string" || !Object.hasOwn(fa, n.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (n.illumination !== void 0 && (typeof n.illumination != "string" || !Object.hasOwn(ga, n.illumination))) throw new Error("Style d’illumination inconnu.");
  if (n.illumination_intensity !== void 0 && (typeof n.illumination_intensity != "number" || !Number.isFinite(n.illumination_intensity) || n.illumination_intensity < 0 || n.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (tc(n.background), n.title_size !== void 0 && (typeof n.title_size != "number" || !Number.isFinite(n.title_size) || n.title_size < 14 || n.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
}
function dc(n) {
  ya(n);
  const e = { ...n };
  e.history?.style === "wave" && (e.history = { ...e.history, style: "fine" });
  const t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), n.name == null && delete e.name, n.area == null && delete e.area, n.area_icon == null && delete e.area_icon, e;
}
function va(n) {
  return n.key === "temperature";
}
function uc(n) {
  return ce.filter((e) => {
    if (e.domain === "sensor" && n.ambient_enabled === !1 || n.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = n.metrics?.[e.key];
    return Jt(n, e) && V(t) && t?.opening_visibility !== "hidden";
  });
}
function bs(n) {
  return (n?.metrics?.temperature?.show_trend ?? n?.show_temperature_trend) !== !1;
}
function Jt(n, { key: e, field: t }) {
  return n[t] ?? (e !== "doors" && e !== "windows");
}
const ys = (n, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) i.set(n[s], s);
  return i;
}, ze = gi(class extends bi {
  constructor(n) {
    if (super(n), n.type !== Ce.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(n, e, t) {
    let i;
    t === void 0 ? t = e : e !== void 0 && (i = e);
    const s = [], a = [];
    let o = 0;
    for (const r of n) s[o] = i ? i(r, o) : o, a[o] = t(r, o), o++;
    return { values: a, keys: s };
  }
  render(n, e, t) {
    return this.dt(n, e, t).values;
  }
  update(n, [e, t, i]) {
    const s = ho(n), { values: a, keys: o } = this.dt(e, t, i);
    if (!Array.isArray(s)) return this.ut = o, a;
    const r = this.ut ??= [], c = [];
    let l, u, d = 0, h = s.length - 1, m = 0, v = a.length - 1;
    for (; d <= h && m <= v; ) if (s[d] === null) d++;
    else if (s[h] === null) h--;
    else if (r[d] === o[m]) c[m] = qe(s[d], a[m]), d++, m++;
    else if (r[h] === o[v]) c[v] = qe(s[h], a[v]), h--, v--;
    else if (r[d] === o[v]) c[v] = qe(s[d], a[v]), ut(n, c[v + 1], s[d]), d++, v--;
    else if (r[h] === o[m]) c[m] = qe(s[h], a[m]), ut(n, s[d], s[h]), h--, m++;
    else if (l === void 0 && (l = ys(o, m, v), u = ys(r, d, h)), l.has(r[d])) if (l.has(r[h])) {
      const y = u.get(o[m]), b = y !== void 0 ? s[y] : null;
      if (b === null) {
        const w = ut(n, s[d]);
        qe(w, a[m]), c[m] = w;
      } else c[m] = qe(b, a[m]), ut(n, s[d], b), s[y] = null;
      m++;
    } else _i(s[h]), h--;
    else _i(s[d]), d++;
    for (; m <= v; ) {
      const y = ut(n, c[v + 1]);
      qe(y, a[m]), c[m++] = y;
    }
    for (; d <= h; ) {
      const y = s[d++];
      y !== null && _i(y);
    }
    return this.ut = o, gn(n, c), se;
  }
});
function hc(n) {
  return n >= 225 && n < 410;
}
function An(n) {
  return Math.min(132, Math.floor(n * 0.36));
}
const $a = 54;
function pc(n, e, t, i = 56, s = 8) {
  const a = (c) => Math.max(2, Math.round((c + s) / (i + s))) * (i + s) - s, o = n >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: a(o ? (n - An(n)) / e : n / e + (t === "overlay" ? 0 : $a)), side: o };
}
function vs(n, e, t, i) {
  const { width: s, height: a } = n, o = s >= 148 && a >= 100 && (e === "side" || e === "auto" && a > s * 1.35), r = i && (e === "overlay" || !o && a < 114), c = o ? An(s) : s, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, a) - 44) / 2))), u = Math.max(0, c - 2 * l), d = 47, h = !o && !i, m = o ? Math.floor((a - 2 * l + 3) / d) : Math.max(1, Math.min(2, Math.floor((a * (i ? 0.4 : 1) - (h ? 0 : 2 * l) + 3) / d))), v = t.reduce((A, S) => A + (S.preferred ?? S.width) + 3, -3), y = !o && !i && m > 1 && hc(s) && t.length > 1 && v > u, b = /* @__PURE__ */ new Map(), w = () => {
    const A = [[]];
    let S = u;
    for (const { key: T } of t) {
      const P = b.get(T);
      if (P === void 0) continue;
      const I = A.at(-1);
      (S < P || o && I.length || y && I[0] === "title") && (A.push([]), S = u), A.at(-1).push(T), S -= P + 3;
    }
    return A;
  }, _ = [...t].sort((A, S) => A.priority - S.priority);
  for (const { key: A, minimum: S } of _)
    A !== "more" && S > u || (b.set(A, Math.min(S, u)), w().length > m && b.delete(A));
  const g = w().length;
  for (const { key: A, width: S, alternatives: T } of _) {
    const P = b.get(A);
    if (P !== void 0) {
      for (const I of T ?? [S])
        if (!(I > u)) {
          if (b.set(A, I), w().length <= g) break;
          b.set(A, P);
        }
    }
  }
  const k = _.find((A) => A.fallback);
  !b.size && k && u > 0 && b.set(k.key, u);
  const $ = b.size ? w() : [], x = $.length * d - 3, M = h ? Math.max(0, Math.min(l, Math.floor((a - x) / 2))) : l, C = $.length ? o ? c : Math.min(a, x + M * 2) : 0;
  return { rows: $, widths: b, side: o, overlay: r, padding: l, blockPadding: M, size: C };
}
const mc = ae`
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
  ha-card[data-background-opacity] .art { opacity:var(--noctis-background-opacity) }
  ha-card[data-background-opacity] .band[data-immersive] {
    background:color-mix(in srgb,#10182a var(--noctis-background-opacity),transparent);
    box-shadow:inset 0 1px color-mix(in srgb,#ffffff18 var(--noctis-background-opacity),transparent);
  }
  ha-card[data-background-opacity] .band[data-immersive][data-overlay] {
    background:color-mix(in srgb,rgb(8 15 31 / 94%) var(--noctis-background-opacity),transparent);
  }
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
  :host([noctis-light-theme]) .band[data-immersive][data-faint-background] {
    --noctis-text:var(--primary-text-color,#202632);
    --noctis-muted:var(--secondary-text-color,#404952);
    color:var(--noctis-text);
  }
  :host([noctis-light-theme]) .band[data-immersive][data-faint-background] .icon { color:var(--noctis-muted) }
  :host([noctis-light-theme]) .band[data-immersive][data-faint-background] .metric { --noctis-humidity:#365d6d }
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
`, Q = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function fc({ width: n, height: e }, t, i, s, a) {
  const { padding: o, gap: r, titleHeight: c, areaHeight: l, metricHeight: u } = Q, d = n - 2 * o, h = e - 2 * o, m = Math.max(0, Math.floor((h + r) / (u + r))), v = i === "vertical" || i === "manual", y = (w) => {
    const _ = (d - (w - 1) * r) / w, g = t.flatMap(({ widths: T }, P) => {
      const I = T.findIndex((j) => j <= _);
      return I < 0 ? [] : [{ index: P, variant: I }];
    }).slice(0, w * m), k = Math.min(w, Math.max(1, g.length)), $ = Math.ceil(g.length / k);
    let x = h - $ * u - Math.max(0, $ - 1) * r;
    const M = c + (g.length ? r : 0), C = s && d >= 28 && x >= M;
    C && (x -= M);
    const A = l + (C || g.length ? r : 0), S = a && d >= 28 && x >= A;
    return {
      columns: k,
      visible: g,
      showTitle: C,
      showArea: S,
      degradation: g.reduce((T, { variant: P }) => T + P, 0)
    };
  };
  let b = y(1);
  for (let w = 2; w <= t.length; w++) {
    const _ = y(w), g = _.visible.length - b.visible.length, k = Number(_.showTitle) - Number(b.showTitle), $ = (_.columns - b.columns) * (v ? -1 : 1), x = b.degradation - _.degradation;
    (g || k || (i === "auto" ? x || $ : $ || x) || Number(_.showArea) - Number(b.showArea)) > 0 && (b = _);
  }
  return b;
}
function be(n, e = !1, t = "", i = !1) {
  const s = i && n.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/);
  return p`
    ${n.icon ? p`
      <span class="icon">
        ${e ? f : p`
          ${n.icon === "noctis:roof-open" || n.icon === "noctis:roof-closed" ? p`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${n.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${n.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : p`<ha-icon .icon=${n.icon}></ha-icon>`}
          ${n.statusIcon ? p`<ha-icon class="status" .icon=${n.statusIcon}></ha-icon>` : f}
        `}
      </span>
    ` : f}
    ${n.label ? p`<span class="label">${n.label}${n.value ? t : ""}</span>` : f}
    ${n.value ? p`<bdi class="value">${s ? p`${s[1]}<span class="measure-unit">${s[2]}</span>` : n.value}</bdi>` : f}
  `;
}
function hi(n, e, t, i = !1) {
  const s = t?.content ?? "text", a = t?.mode === "console" ? "full" : t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (!V(t)) return [];
  if (a === "symbol") return [{ kind: "icon", ...o }];
  if (a === "value")
    return Pi(e, i);
  if (a === "icon" || s === "icon") {
    if (n.domain === "sensor") {
      const d = Pi(e, i);
      return [...d.map((h) => ({ ...h, ...o })), ...d];
    }
    return [{ kind: "icon", ...o }];
  }
  const r = [], c = { kind: "full", label: n.label, value: e.value }, l = { kind: "compact", label: n.compactLabel, value: e.compactValue };
  s === "both" && a !== "compact" && r.push({ ...c, ...o }), a === "full" && r.push(c), s === "both" && r.push({ ...l, ...o }), a === "auto" && r.push(c), r.push(l);
  const u = Pi(e, i);
  return s === "both" && n.domain === "sensor" && r.push(...u.map((d) => ({ ...d, ...o }))), r.push(...u), s === "both" && n.domain !== "sensor" && r.push({ kind: "icon", ...o }), r;
}
function Pi(n, e) {
  const t = [{ kind: "value", value: n.value }];
  return (e || n.compactValue !== n.value) && t.push({ kind: "value", value: n.compactValue }), t;
}
const $s = /* @__PURE__ */ new WeakMap();
function It(n, e) {
  const t = n?.entities;
  if (!t || !e || !E(n.areas, e)) return [];
  let i = $s.get(t);
  if (!i || i.devices !== n.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const a of Object.keys(t).sort()) {
      const o = t[a];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(a)) continue;
      const r = o.area_id || E(n.devices, o.device_id)?.area_id;
      if (!r) continue;
      const c = s.get(r);
      c ? c.push(a) : s.set(r, [a]);
    }
    i = { devices: n.devices, ids: s }, $s.set(t, i);
  }
  return i.ids.get(e) ?? [];
}
function rn(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of It(n, e)) {
    if (/^(light|climate)\./.test(i)) continue;
    const s = E(n?.states, i), a = s?.attributes.device_class;
    typeof a == "string" && a ? t.set(i, a) : W(s) === void 0 && t.set(i, void 0);
  }
  return t;
}
function gc(n, e, t) {
  return qt(n, e) ? (e.startsWith("cover.") && "coverClasses" in n ? n.coverClasses : n.classes).some((s) => s === t) : !1;
}
function wa(n, e) {
  return n.domain !== "sensor" && Array.from(e).some(([t, i]) => i === void 0 && qt(n, t));
}
function wi(n, e, t) {
  const i = t.attributes;
  if (typeof n != "string") {
    if (!gc(n, e, i.device_class)) return !1;
    if (n.domain !== "sensor") return !0;
    const s = i.unit_of_measurement;
    return !s || (n.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return n === "climate" ? Array.isArray(i.hvac_modes) && i.hvac_modes.length > 0 || Number(i.supported_features) > 0 : n === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === i.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function pi(n, e, t) {
  const i = It(n, e).filter((a) => a.startsWith(`${t}.`));
  if (i.length !== 1) return [];
  const s = E(n?.states, i[0]);
  return s && wi(t, i[0], s) ? i : [];
}
function cn(n, e) {
  const t = "preferred" in n ? e?.[n.preferred] : void 0;
  return t && qt(n, t) ? t : void 0;
}
function Di(n, e, t) {
  const i = new Set(It(n, t));
  return Object.entries(n?.states ?? {}).flatMap(([s, a]) => {
    if (!a || !(typeof e != "string" ? qt(e, s) : e === "opening" ? kn(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const o = a.attributes.friendly_name;
    return [{
      id: s,
      label: typeof o == "string" && o !== s ? `${o} (${s})` : s,
      local: i.has(s),
      matching: e === "opening" ? xa(n, s, a) : wi(e, s, a)
    }];
  }).sort((s, a) => Number(a.local) - Number(s.local) || s.label.localeCompare(a.label));
}
const ws = /* @__PURE__ */ new WeakMap();
function xa(n, e, t) {
  const i = n?.connection ?? n?.entities, s = i && (ws.get(i) ?? /* @__PURE__ */ new Set());
  return t && wi("opening", e, t) ? (s && i && (s.add(e), ws.set(i, s)), !0) : typeof t?.attributes.device_class == "string" || W(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function _a(n, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (ba(e).length) return [];
  const t = ka(n, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function ka(n, e) {
  return It(n, e).filter((t) => kn(t) && xa(n, t, E(n?.states, t)));
}
function Aa(n, e, t, i) {
  const s = new Intl.NumberFormat(n?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof i == "string" && i ? `${s} ${i}` : s;
}
function bc(n, e, t) {
  const i = W(e);
  if (!e || i === void 0 || !Number.isFinite(Number(i))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? Aa(n, Number(i), t, s) : n?.formatEntityState?.(e) || (typeof s == "string" && s ? `${i} ${s}` : i);
}
function Ma(n, e) {
  const t = W(e);
  if (n.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function yc(n, e) {
  const t = E(n?.states, e.entity), i = !!t && t.state !== "unavailable" && n?.connected !== !1, s = i ? Ma(e.entity, t) : void 0, a = i ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", o = t?.attributes.device_class, r = o === "window" ? Ye.window : o === "garage" || o === "garage_door" ? Ye.garage : Ye.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? Ye[e.type] : r, l = a === "unknown" ? "mdi:help-circle-outline" : a === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[a] : a === "open" && e.open_icon?.trim() || e.icon?.trim() || r[a], u = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, d = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[a];
  return { status: a, icon: l, label: u, description: d };
}
function Ca(n, e, t, i, s, a) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = n?.connected !== !1, c = t?.entities ?? Array.from(s).filter(([g, k]) => {
    if (k === void 0) return !1;
    const $ = E(n?.states, g);
    return $ && wi(e, g, $);
  }).map(([g]) => g), l = cn(e, i), u = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), d = u.map((g) => E(n?.states, g)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [g, k] of d.entries()) {
      const $ = bc(n, k, va(e) ? t?.precision ?? 1 : void 0);
      if ($ !== void 0)
        return a?.push(u[g]), r ? { value: $, compactValue: $, icon: h || e.icon, unavailable: !1 } : o;
    }
    return u.length && a?.push(u[0]), o;
  }
  const m = u.map((g, k) => Ma(g, d[k]));
  a?.push(...u);
  const v = m.includes(!0), y = "coverClasses" in e, b = t?.opening_icon ? Tt[t.opening_icon] : void 0, w = !t?.entities && !l && wa(e, s);
  if (!r || !v && (w || !m.length || m.includes(void 0))) {
    const g = y && !w && r && d.length > 0 && d.every((x) => x && x.state !== "unavailable"), k = y ? {
      ...o,
      opening: g ? "unknown" : "unavailable",
      ...g ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : o, $ = b?.closed ?? h;
    return $ ? { ...k, icon: $, statusIcon: k.icon } : k;
  }
  const _ = v ? b?.open ?? e.icon : b?.closed ?? e.inactiveIcon;
  return {
    value: v ? e.active : e.inactive,
    compactValue: v ? e.compactActive : e.compactInactive,
    icon: b ? _ : h || _,
    statusIcon: !b && h ? _ : void 0,
    unavailable: !1,
    active: v,
    opening: y ? v ? "open" : "closed" : void 0
  };
}
function De(n, e, t, i, s = i, a) {
  if (!V(t)) return;
  const o = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: i,
    compactValue: s,
    icon: o || a || e.icon,
    statusIcon: o ? a : void 0,
    unavailable: i === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (o || e === $e.mode ? "both" : "text") }, [u] = hi(r, c, l), [d] = !t?.mode || t.mode === "auto" ? hi(r, c, { ...l, mode: "compact" }) : [u], h = e === $e.mode ? "mode" : e === $e.target_temperature ? "setpoint" : e === $e.current_temperature ? "equipment-temperature" : e === he.power ? "power" : e === he.brightness ? "brightness" : e === he.color_temperature ? "color-temperature" : void 0;
  n.readings.push({
    kind: h,
    inline: ue(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${i}`,
    normal: u,
    narrow: d,
    powerIcon: e === he.power && !o && !t?.content && (!t?.mode || t.mode === "auto") ? a : void 0
  });
}
const vc = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Mn = ["hs", "xy", "rgb", "rgbw", "rgbww"], Bt = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, $c = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function Sa(n) {
  return E($c, n) ?? ["mdi:thermostat", "#94a3b8"];
}
function ie(n) {
  return typeof n == "number" && Number.isFinite(n) ? n : void 0;
}
function za(n) {
  return Array.isArray(n) ? n.filter((e) => typeof e == "string") : [];
}
function Ea(n, e, t, i, s, a) {
  const o = ie(i), r = ie(s);
  if (o === void 0 || r === void 0 || r < o) return;
  const c = ie(t);
  return { type: "number", key: n, label: e, value: c !== void 0 && c >= o && c <= r ? c : void 0, min: o, max: r, step: a };
}
function ln(n) {
  return Array.isArray(n) && n.length === 3 && n.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? n : void 0;
}
function xs(n) {
  return `#${n.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function wc(n, e) {
  const t = String(n.attributes.color_mode), i = ln(e), s = ln(n.attributes.rgb_color);
  if (n.state !== "on" || !Mn.includes(t) || !i || !s) return !1;
  const a = t === "hs" || t === "xy", o = (l) => a ? Math.max(...l) / 255 : 1, r = o(s), c = o(i);
  return r > 0 && c > 0 && s.every(
    (l, u) => Math.abs(l / r - i[u] / c) <= 2
  );
}
function xc(n) {
  return n === "off" ? "Arrêt" : Object.hasOwn(Fe, n) ? Fe[n] : n;
}
function Cn(n, e, t) {
  const i = t.global_entity, s = pi(n, e, "light").filter((o) => o !== i), a = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((o) => o !== i && nt("light", o)).map((o) => ({ id: o, global: !1 }));
  return nt("light", i) && a.unshift({ id: i, global: !0 }), a;
}
function Ta(n) {
  const e = za(n?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => vc.includes(t)),
      show_color: e.some((t) => Mn.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function Oa(n) {
  const e = Array.isArray(n?.attributes.hvac_modes) ? za(n.attributes.hvac_modes) : void 0, t = ie(n?.attributes.supported_features), i = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: i(Bt.targetTemperature),
    range: i(Bt.targetRange),
    on: i(Bt.turnOn),
    off: i(Bt.turnOff)
  };
}
function _c(n, e, t) {
  const i = e.attributes, s = Ta(e), a = e.state === "on", o = a ? "Allumé" : "Éteint", r = n.readings?.power;
  if (V(r) && (t.power = a ? "on" : "off"), t.compactIcon = r?.icon && ue(r) ? r.icon : a ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", a && n.show_indicator !== !1 && (t.indicator = "#ffc26e"), De(
    t,
    he.power,
    r,
    o,
    o,
    a ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), n.show_power !== !1) {
    const c = V(r) ? [a ? "off" : "on"] : ["on", "off"];
    for (const l of c)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (u) => u.state === l
      });
  }
  if (s?.show_brightness) {
    const c = ie(i.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (ue(n.readings?.brightness) && (t.compactValue = `${l}%`), De(t, he.brightness, n.readings?.brightness, `${l} %`)), n.show_brightness !== !1 && t.commands.push({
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
        value: V(n.readings?.brightness) ? l : void 0
      }],
      confirmed: (u, d) => u.state === "on" && typeof d.brightness_pct == "number" && Math.abs((ie(u.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const c = Mn.includes(String(i.color_mode)) ? ln(i.rgb_color) : void 0;
    e.state === "on" && c && De(t, he.color, n.readings?.color, xs(c)), n.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && V(n.readings?.color) ? xs(c) : void 0
      }],
      confirmed: (l, u) => wc(l, u.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const c = i.color_mode === "color_temp" ? ie(i.color_temp_kelvin) : void 0, l = Ea(
      "color_temp_kelvin",
      "Température de couleur (K)",
      V(n.readings?.color_temperature) ? c : void 0,
      i.min_color_temp_kelvin,
      i.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && De(t, he.color_temperature, n.readings?.color_temperature, `${c} K`), n.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (u, d) => u.state === "on" && u.attributes.color_mode === "color_temp" && u.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function kc(n, e, t, i, s) {
  const a = i.attributes, o = it(e), r = Oa(i), c = r.modes ?? [], l = r.range && (!r.single || i.state === "heat_cool" || ie(a.temperature) === void 0 && ie(a.target_temp_low) !== void 0 && ie(a.target_temp_high) !== void 0), u = r.single && i.state !== "heat_cool" && !l, d = typeof a.temperature_unit == "string" ? a.temperature_unit : n?.config?.unit_system?.temperature, h = (y) => {
    const b = ie(a[y]);
    return b === void 0 ? "Indisponible" : Aa(n, b, t, d);
  }, m = e.show_mode !== !1 && V(e.readings?.mode), v = e.show_target_temperature !== !1 && V(e.readings?.target_temperature);
  if (m || e.display || o.explicit) {
    const y = xc(i.state), [b, w] = Sa(i.state), _ = i.state !== "off" ? b : c.includes("heat_cool") || c.includes("cool") && c.includes("heat") ? "mdi:sun-snowflake" : c.includes("cool") ? "mdi:snowflake" : c.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: i.state, label: y, color: w }, s.compactIcon = e.readings?.mode?.icon || _, m && (s.mode = s.bandMode, De(s, $e.mode, e.readings?.mode, y, y, _));
  }
  if (e.show_current_temperature !== !1 && De(s, $e.current_temperature, e.readings?.current_temperature, h("current_temperature")), (v || o.band_targets) && (l || u)) {
    const y = o.explicit || e.display ? o.band_targets : ue(e.readings?.target_temperature);
    y && i.state !== "off" && !l && ie(a.temperature) !== void 0 && (s.compactValue = h("temperature").replace(/\s/g, "")), y && i.state !== "off" && l && ie(a.target_temp_low) !== void 0 && ie(a.target_temp_high) !== void 0 && (s.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), v && De(s, $e.target_temperature, e.readings?.target_temperature, l ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || i.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (y) => y.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || c.includes("off"))) {
    const y = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: y ? "turn_off" : "set_hvac_mode",
      data: y ? void 0 : { hvac_mode: "off" },
      pressed: m ? i.state === "off" : void 0,
      confirmed: (b) => b.state === "off"
    });
  }
  for (const [y, b] of Object.entries(Fe))
    !c.includes(y) || e.modes?.[y] === !1 || s.commands.push({
      key: `mode_${y}`,
      label: b,
      service: "set_hvac_mode",
      data: { hvac_mode: y },
      pressed: m ? i.state === y : void 0,
      confirmed: (w) => w.state === y
    });
  if (e.show_setpoint !== !1 && (l || u)) {
    const y = ie(a.target_temp_step), w = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: _, label: g }) => Ea(
      _,
      d ? `${g} (${d})` : g,
      v ? a[_] : void 0,
      a.min_temp,
      a.max_temp,
      y !== void 0 && y > 0 ? y : "any"
    ));
    w.every((_) => _ !== void 0) && s.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: w.map((_) => ({ ..._, unit: d })),
      mode: i.state,
      confirmed: (_, g) => _.state === i.state && w.every(({ key: k }) => Math.abs((ie(_.attributes[k]) ?? 1 / 0) - Number(g[k])) < 1e-6)
    });
  }
}
function dn(n, e, t = !1) {
  const i = [], s = (l, u, d = !1) => {
    const h = E(n?.states, u), m = n?.connected !== !1 && W(h) !== void 0 && (l !== "light" || h?.state === "on" || h?.state === "off"), v = h?.attributes.friendly_name, y = typeof v == "string" && v.trim() ? v : u, b = {
      id: u,
      domain: l,
      label: d ? `Éclairage global : ${y}` : y,
      available: m,
      readings: [],
      commands: []
    };
    m && h && (l === "light" && a && _c(a, h, b), l === "climate" && o && kc(n, o, e.metrics?.temperature?.precision ?? 1, h, b), (l === "light" ? a : o)?.enabled === !1 && (b.commands = [])), (!m || b.readings.length || b.commands.length || t && (d || l === "climate")) && i.push(b);
  }, { lighting: a, climate: o } = e;
  if (a && (a.enabled !== !1 || a.information) && Object.keys(he).some((l) => a[`show_${l}`] !== !1 || V(a.readings?.[l])))
    for (const { id: l, global: u } of Cn(n, e.area, a)) s("light", l, u);
  const r = o?.auto_entity ? pi(n, e.area, "climate") : [], c = o?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (o && (o.enabled !== !1 || o.information) && nt("climate", c)) {
    const l = [
      o.show_mode !== !1 && V(o.readings?.mode),
      o.show_current_temperature !== !1 && V(o.readings?.current_temperature),
      o.show_target_temperature !== !1 && V(o.readings?.target_temperature),
      o.show_setpoint,
      o.show_turn_on,
      o.show_turn_off
    ];
    (it(o).explicit || l.some((u) => u !== !1) || Object.keys(Fe).some((u) => o.modes?.[u] !== !1)) && s("climate", c);
  }
  return i;
}
function Na(n, e, t) {
  const i = { ...n.data };
  for (const s of n.fields ?? []) {
    const a = e.get(s.key);
    if (!a?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(a) || a === "#000000") return;
      i[s.key] = [1, 3, 5].map((o) => Number.parseInt(a.slice(o, o + 2), 16));
    } else {
      const o = Number(a), r = s.step === "any" ? 0 : (o - s.min) / s.step, c = s.key === t && o === s.value;
      if (!Number.isFinite(o) || o < s.min || o > s.max || !c && Math.abs(r - Math.round(r)) > 1e-6) return;
      i[s.key] = o;
    }
  }
  if (!(typeof i.target_temp_low == "number" && typeof i.target_temp_high == "number" && i.target_temp_low > i.target_temp_high))
    return i;
}
function _s(n, e) {
  if (n.key !== "temperature" && n.key !== "range" || n.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let i;
  for (const s of n.fields ?? []) {
    if (s.type !== "number" || s.value === void 0) return;
    let a = s.value;
    if (s.key === e.field) {
      if (a !== e.displayed) return;
      if (s.step === "any") a += e.direction * 0.5;
      else {
        const o = (a - s.min) / s.step, r = Math.round(o), c = Math.abs(o - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(o) : Math.floor(o);
        a = s.min + c * s.step;
      }
      a = Number(a.toFixed(8));
    } else i = s.key;
    t.set(s.key, String(a));
  }
  if (t.has(e.field)) return Na(n, t, i);
}
const Ac = 12e3, Mc = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function Ri(n, e, t) {
  return !!(n?.callService && n.connected !== !1 && E(
    E(n.services, e),
    t
  ));
}
class Cc {
  constructor(e, t) {
    this.host = e, this.openClimate = t, e.addController(this);
  }
  host;
  openClimate;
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
    for (const [t, i] of this.pending) {
      if (i.uncertain) continue;
      if (!e || e.connected === !1) {
        this.invalidate(t, i, "Connexion perdue. Résultat non confirmé.");
        continue;
      }
      const s = E(e.states, t);
      !s || W(s) === void 0 || (i.command.mode !== void 0 && s.state !== i.command.mode ? this.invalidate(t, i, "Mode modifié. Consigne non confirmée.") : i.acknowledged && i.command.confirmed(s, i.data) && this.finish(t, i, "État confirmé."));
    }
  }
  invalidate(e, t, i) {
    if (!(this.pending.get(e) !== t || t.uncertain)) {
      if (t.acknowledged) {
        this.finish(e, t, i);
        return;
      }
      clearTimeout(t.timer), t.uncertain = i, this.report(e, `${i} Réponse du service en attente.`);
    }
  }
  finish(e, t, i) {
    this.pending.get(e) === t && (clearTimeout(t.timer), this.pending.delete(e), this.messages.set(e, i), this.host.requestUpdate());
  }
  report(e, t) {
    this.messages.set(e, t), this.host.requestUpdate();
  }
  async activate(e, t, i, s, a, o, r) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || o || !s || this.pending.has(t)) return;
    const c = a(), l = dn(c, s).find((b) => b.id === t), u = l?.commands.find((b) => b.key === i);
    if (!l || !u || u.pressed || !c?.callService || !Ri(c, l.domain, u.service)) return;
    const d = e.currentTarget.closest(".command");
    if (u.mode !== void 0 && !r && d?.getAttribute("data-mode") !== u.mode) return;
    const h = d?.querySelectorAll("input") ?? [], m = r ? _s(u, r) : Na(u, new Map(Array.from(h, ({ name: b, value: w }) => [b, w])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const v = E(c.states, t);
    if (v && u.confirmed(v, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const y = {
      command: u,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, y, "État non confirmé dans le délai prévu."), Ac)
    };
    this.pending.set(t, y), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, u.service, m, { entity_id: t }, !1), this.pending.get(t) !== y) return;
      y.acknowledged = !0, y.uncertain ? this.finish(t, y, y.uncertain) : this.updateStates(a());
    } catch (b) {
      const w = O(b) && ["unauthorized", "forbidden", "permission_denied"].includes(String(b.code));
      this.finish(t, y, w ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  details(e, t) {
    if (e.startsWith("climate.")) {
      this.openClimate(e);
      return;
    }
    this.host.shadowRoot?.querySelector("dialog[open]") || (this.trigger = t instanceof HTMLElement ? t : void 0, this.selected = e, this.host.requestUpdate(), this.host.updateComplete.then(() => {
      this.host.isConnected && this.host.shadowRoot?.querySelector("dialog")?.showModal();
    }));
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, i, s, a) {
    const { id: o, label: r } = e, c = this.pending.has(o), l = (h) => s(h, o, t.key), u = `${t.label} — ${r}`;
    if (!t.fields) {
      const h = e.domain === "climate" && t.key !== "on" ? Sa(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${u} title=${u}
        style=${h ? `--mode-accent:${h[1]}` : f}
        aria-pressed=${t.pressed === void 0 ? f : String(t.pressed)}
        aria-disabled=${c || t.pressed ? "true" : f}
        ?disabled=${i} @click=${l}>
        <ha-icon aria-hidden="true" .icon=${h?.[0] ?? `mdi:${Mc[t.key] ?? "tune"}`}></ha-icon>
        ${a ? t.label : f}
      </button>`;
    }
    const d = t.fields[0];
    if (d.type === "color") return p`<div class="command swatches">
      ${a ? p`<strong>Couleur</strong>` : f}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${d.key} .value=${K(d.value ?? "#000000")}
          ?disabled=${i || c} @change=${l}>
      </label>
      ${a ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, m]) => p`<button type="button" aria-label=${m} title=${m}
          style=${`background:${h}`} ?disabled=${i || c} @click=${(v) => {
      const y = v.currentTarget.closest(".command").querySelector("input");
      y.value = h, l(v);
    }}></button>`) : f}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${o}:${t.key}:${a}`, m = this.gestures.has(h), v = () => {
        const w = this.gestures.get(h);
        this.gestures.delete(h), w === !1 && this.host.requestUpdate(), w === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, y = t.key === "brightness" ? " %" : " K", b = d.value === void 0 ? "À régler" : `${d.value}${y}`;
      return p`<label class="command slider">
        ${a ? p`<strong>${d.label}</strong><span class="slider-value"
          .textContent=${m ? se : K(b)}></span>` : f}
        <input type="range" aria-label=${d.label} name=${d.key}
          min=${d.value === void 0 ? d.min - 1 : d.min} max=${d.max} step=${d.step}
          .value=${m ? se : K(String(d.value ?? d.min - 1))}
          aria-valuetext=${m ? se : d.value === void 0 ? K("À régler") : f}
          @pointerdown=${(w) => {
        w.isTrusted && w.isPrimary && w.button === 0 && this.gestures.set(h, !1);
      }}
          @pointerup=${v} @lostpointercapture=${v}
          @pointercancel=${() => {
        v(), this.host.requestUpdate();
      }}
          @blur=${v}
          @input=${(w) => {
        this.gestures.has(h) && this.gestures.set(h, !0);
        const _ = w.currentTarget;
        _.valueAsNumber < d.min && (_.valueAsNumber = d.min), _.removeAttribute("aria-valuetext");
        const g = _.closest("label")?.querySelector(".slider-value");
        g && (g.textContent = `${_.value}${y}`);
      }}
          @keydown=${(w) => {
        w.repeat && w.preventDefault();
      }}
          ?disabled=${i || c} @change=${(w) => {
        v(), l(w);
      }}>
      </label>`;
    }
    return t.fields.every((h) => h.type === "number" && h.value !== void 0) ? p`<div class="setpoints">${ze(t.fields, (h) => `${t.mode}:${h.key}`, (h) => {
      if (h.type !== "number" || h.value === void 0) return f;
      const m = h.value, v = h.key === "target_temp_low" ? "heat" : h.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", y = (b) => {
        const w = { field: h.key, mode: t.mode, displayed: m, direction: b }, _ = `${b > 0 ? "Augmenter" : "Diminuer"} la ${h.label.toLowerCase()} — ${r}`, g = c || !_s(t, w);
        return p`<button type="button" aria-label=${_} title=${_} aria-disabled=${String(i || g)}
            @click=${(k) => {
          !i && !g && s(k, o, t.key, w);
        }}>
            ${b > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${v}>
          ${a ? p`<strong>${h.label}</strong>` : f}
          <div class="stepper">${y(-1)}<b title=${h.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(m)}${a && h.unit ? ` ${h.unit}` : "°"}
          </b>${y(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? f}>
      ${t.fields.map((h) => h.type === "number" ? p`
        <label>${a ? h.label : f}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${i || c}
            @keydown=${(m) => {
      m.key === "Enter" && l(m);
    }}>
        </label>` : f)}
      <button type="button" title=${u} aria-label=${u}
        ?disabled=${i || c} @click=${l}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, i, s, a, o, r, c, l, u = !0) {
    const d = Math.max(1, Math.floor((s + 4) / 328)), h = Math.max(1, Math.floor((a + 1) / 42)), m = d * h, v = e.slice(0, m);
    m > 1 && e.length > m && e.at(-1)?.domain === "climate" && (v[m - 1] = e[e.length - 1]);
    const y = (s + 4) / Math.max(1, Math.min(d, v.length)) - 4, b = e.find(({ id: $ }) => $ === this.selected) ?? e[0], w = this.selected === "room" ? void 0 : b, _ = ($, x) => {
      const { id: M, label: C, commands: A } = $, S = t ? "" : this.messages.get(M), T = C.startsWith("Éclairage global : ") ? "Éclairage" : C === o ? $.domain === "light" ? "Lumière" : "Climat" : C;
      let P = y - 130;
      const I = x ? A : [...A].sort((j, G) => +(G.key === "temperature") - +(j.key === "temperature")).filter(({ key: j }) => {
        if (j === "range" || j === "color_temperature") return !1;
        const G = j === "brightness" ? 90 : j === "temperature" ? 128 : 36;
        return P < G ? !1 : (P -= G, !0);
      });
      return p`<section class="equipment-item" aria-label=${C}
        style=${$.mode ? `--hvac:${$.mode.color}` : f}>
        ${x ? f : p`<div class="caption">
          ${u ? p`<strong title=${C}>${T}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${C}`} ?disabled=${t}
              @click=${(j) => this.details(M, j.currentTarget)}>${T}</button>`}
          ${$.available ? $.readings.filter((j) => j.inline).slice(0, 1).map(({ narrow: j, description: G, powerIcon: ne }) => p`
               <span ?data-power=${!!ne} ?data-hvac-reading=${!!$.mode}
                 title=${G} aria-label=${G}>${ne ? p`
                <ha-icon aria-hidden="true" .icon=${ne} ?data-lit=${ne === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${G}</span>` : be(j)}</span>`) : "Indisponible"}
        </div>`}
        ${x ? this.sheet($, I, i, t, r, l) : ze(I, ({ key: j, mode: G }) => `${j}:${G}`, (j) => this.command(
        $,
        j,
        t || !Ri(i, $.domain, j.service),
        r,
        !1
      ))}
        <span role="status" class=${x ? "" : "sr-only"}>${S ?? ""}</span>
        ${x || !u || !$.available && e.length <= m ? f : g($)}
      </section>`;
    }, g = ($) => p`
      <button type="button" class=${u ? "more" : "caption-link"} aria-label=${`Détails — ${$.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get($.id) ?? "Détails"}
         @click=${(x) => this.details($.id, x.currentTarget)}>${u ? e.length > m && $ === v.at(-1) && y >= 134 ? p`<b>+${e.length - m}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, k = y < 134 || a < 38;
    return p`
      ${c ? f : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${k ? 1 : Math.min(d, v.length)}`}>
        ${k ? g(b) : ze(v, ({ id: $ }) => $, ($) => _($, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${i?.themes?.darkMode === !1} @close=${($) => {
      if ($.currentTarget.open) return;
      this.selected = void 0;
      const x = this.trigger;
      this.trigger = void 0;
      const M = this.host.shadowRoot, C = this.host.ownerDocument.activeElement;
      if (x && M && (!x.isConnected || !M.activeElement && (C === this.host || C === this.host.ownerDocument.body))) {
        const A = x.dataset.bandFocus, S = A?.endsWith(":brightness") ? A.slice(0, -11) : A;
        (x.isConnected && !x.matches(":disabled") ? x : (S ? M.querySelector(`[data-band-focus="${CSS.escape(S)}"]:enabled`) : null) ?? M.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${w?.domain === "climate" ? "Chauffage et climatisation" : w?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${($) => $.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !w ? p`<select aria-label="Équipement" .value=${K(w?.id ?? "room")} @change=${($) => {
      const x = $.currentTarget, M = x.value;
      if (M.startsWith("info:")) {
        x.value = w?.id ?? "room", this.openClimate(M.slice(5));
        return;
      }
      this.selected = M, this.host.requestUpdate();
    }}>
              ${c ? p`<option value="room" ?selected=${!w}>Informations de la pièce</option>` : f}
              ${e.map(({ id: $, label: x, domain: M, commands: C }) => M === "climate" ? p`
                <option value=${`info:${$}`}>Fiche · ${x}</option>
                ${C.length ? p`<option value=${$} ?selected=${w?.id === $}>Commandes · ${x}</option>` : f}
              ` : p`<option value=${$} ?selected=${w?.id === $}>${x}</option>`)}
            </select>` : w ? p`<p class="sheet-device">${w.label}</p>` : f}
          ${w ? ze([w], ({ id: $ }) => $, ($) => _($, !0)) : f}
          ${c && w ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${c}</details>` : c}
        ` : f}
      </dialog>
    `;
  }
  sheet(e, t, i, s, a, o) {
    const r = e.domain === "climate", c = (v) => ze(v, (y) => `${y.key}:${y.mode}`, (y) => this.command(e, y, s || !Ri(i, e.domain, y.service), a, !0)), l = ({ description: v, normal: y, kind: b, automatic: w }) => p`
      <div class="equipment-reading" title=${b === "equipment-temperature" ? `Température interne (PAC) : ${y.value ?? ""}` : v}>
        ${b === "equipment-temperature" && w ? p`<span>Température interne (PAC) <b>${y.value}</b></span>` : p`<span>${be(y, !1, " :")}</span>`}
      </div>`, u = e.readings.find(({ kind: v }) => v === "mode"), d = e.readings.find(({ kind: v }) => v === "power"), h = e.readings.filter(({ kind: v, automatic: y, normal: b }) => r ? v === "equipment-temperature" || v === "setpoint" && (!t.some((w) => w.key === "temperature" || w.key === "range") || !y && (b.icon || b.label)) : v !== "power" && v !== "brightness" && !(y && v === "color-temperature" && t.some((w) => w.key === "color_temperature"))), m = e.readings.find(({ kind: v, automatic: y }) => v === "brightness" && (!y || !t.some((b) => b.key === "brightness")));
    return p`
      ${r && (o?.temperature || o?.humidity) ? p`<div class="sheet-ambient">
        ${o.temperature ? p`<span>Température ambiante</span><strong>${o.temperature}</strong>` : f}
        ${o.humidity ? p`<small>Humidité · ${o.humidity}</small>` : f}
      </div>` : f}
      ${e.available ? f : p`<p>Indisponible</p>`}
      ${u && e.mode ? u.automatic ? p`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : l(u) : f}
      ${d && e.power ? d.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : f} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : l(d) : f}
      ${m ? l(m) : f}
      ${t.some((v) => !v.fields) ? p`<div class=${r ? "mode-grid" : "light-actions"}>
        ${c(t.filter((v) => !v.fields))}
      </div>` : f}
      ${c(t.filter((v) => v.fields))}
      ${h.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${h.map(l)}</details>` : f}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : f}
    `;
  }
}
const Sc = ae`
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
`, qa = "#ffd8a4";
function zc({ attributes: n }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: i, rgb_color: s } = n;
  if (e === "color_temp" || e === void 0) {
    const a = typeof t == "number" && t > 0 ? t : typeof i == "number" && i > 0 ? 1e6 / i : void 0;
    if (a && Number.isFinite(a)) {
      const o = Math.max(0, Math.min(1, (a - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * o)}, ${Math.round(169 + 61 * o)}, ${Math.round(96 + 159 * o)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && s.some((a) => a > 0) ? `rgb(${s.join(", ")})` : qa;
}
function Ec(n, e) {
  const t = /* @__PURE__ */ new Map(), i = n?.connected === !1 ? void 0 : n?.states, s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set();
  function o(d) {
    const h = E(i, d)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== d) : [];
  }
  function r(d, h) {
    if (!(d === h || a.has(d))) {
      a.add(d);
      for (const m of o(d)) r(m, h);
    }
  }
  function c(d) {
    if (s.has(d)) return;
    s.add(d);
    const h = E(i, d);
    if (!h) return;
    const m = o(d), v = m.filter((y) => ["on", "off"].includes(E(i, y)?.state ?? ""));
    if (v.length && (v.length === m.length || h.state !== "on")) v.forEach(c);
    else if (h.state === "on") {
      t.set(d, h);
      for (const y of m) r(y, d);
    }
  }
  e.forEach(c);
  let l = 0;
  const u = /* @__PURE__ */ new Set();
  for (const [d, h] of t) {
    if (a.has(d)) continue;
    const { brightness: m, color_mode: v, supported_color_modes: y } = h.attributes, w = !(v === "onoff" || Array.isArray(y) && y.length === 1 && y[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, w), w > 0 && u.add(zc(h));
  }
  return { power: l, color: u.size === 1 ? [...u][0] : qa };
}
const Tc = ae`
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
`, ks = 184, Oc = { up: -45, down: 45, steady: 0 };
function As(n) {
  return p`<span class="trend" data-trend=${n} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${Oc[n]} 12 12)`}/>
    </svg>
  </span>`;
}
class Nc extends le {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Cc(this, (e) => this.moreInfo(e));
  temperatureTrend = new si(() => this.requestUpdate());
  humidityHistory = new si(() => this.requestUpdate());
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
  metricSelection;
  homeAssistant;
  signature;
  lights = [];
  viewportSize;
  recommendation;
  viewportBlockInsets = 0;
  observer;
  static getConfigElement() {
    return document.createElement(nn);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: on, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = dc(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = dn(void 0, this.config).filter((a) => a.domain === "climate" || a.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const i = _t(this.config) === "immersive";
    this.compact = i || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || it(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((a) => a.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !i), this.toggleAttribute("noctis-immersive", i), i || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = i ? s?.cozy ? { ...s, zones: Zr(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const $ = Yr(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify($) && (this.lights = $, this.requestUpdate());
    }
    const i = e.lighting || e.climate ? dn(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(i) && (this.controls = i);
    const s = E(t?.areas, e.area), a = Gt(t?.areas, e.area), o = e.name?.trim(), r = e.show_name === !1 ? void 0 : o || a || "Pièce", c = rn(t, e.area), l = Qe(e), u = _t(e) === "standard" && e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || l === "light" || u || d ? Cn(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter(($) => $.global) : h, v = h[0]?.id, y = E(t?.states, v), b = y?.attributes.icon, w = l === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof b == "string" && b.trim() ? b : E(t?.entities, v)?.icon || void 0 : void 0, _ = Ec(t, m.map(({ id: $ }) => $)), g = {
      presentation: e.presentation ?? on,
      title: r,
      area: e.show_area !== !1 && a !== r ? a : void 0,
      icon: w,
      iconEntity: l === "light" && !w ? y : void 0,
      hasLightIconSlot: l === "light" && !!v,
      iconOn: d && _.power > 0,
      iconColor: d && _.power > 0 ? _.color : void 0,
      illumination: u ? _ : void 0,
      metrics: uc(e).flatMap(($) => {
        const x = e.metrics?.[$.key], M = [], C = Ca(t, $, x, s, c, M);
        if (x?.active_only && !C.active) return [];
        if (x?.opening_visibility === "open" && C.opening !== "open") return [];
        const A = this.compact && !x?.content && (!x?.mode || x.mode === "auto"), S = A ? {
          ...x,
          content: "icon",
          mode: $.key === "temperature" ? "value" : "auto"
        } : x;
        A && $.key === "humidity" && !x?.icon && !C.unavailable && (C.icon = "mdi:water-outline");
        const T = C.value, P = E(t?.states, M[0]), I = e.history?.color_values && $.domain === "sensor" && P && !C.unavailable ? Ro(
          e.history,
          $.key,
          P.state,
          P.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, j = `${$.label} : ${T}`;
        if (this.compact && $.domain === "sensor" && !C.unavailable) {
          C.value = C.compactValue = C.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const ve = $.key === "humidity" && E(t?.states, M[0]);
          ve && ve.attributes.unit_of_measurement === "%" && (C.value = C.compactValue = `${Math.round(Number(ve.state))}%`);
        }
        const G = $.key === "humidity", ne = $.key === "temperature" ? x?.precision ?? 1 : 0, ke = `−88${ne ? `,${"8".repeat(ne)}` : ""}`;
        let X = P?.attributes.unit_of_measurement;
        $.key === "temperature" && M[0] && (typeof X == "string" ? this.lastTemperatureUnit = { id: M[0], unit: X } : C.unavailable && this.lastTemperatureUnit?.id === M[0] ? X = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const pe = G ? "100%" : `${ke}${X === "K" ? " K" : X === "°F" ? "°F" : "°"}`, He = this.compact ? hi($, {
          ...C,
          icon: $.icon,
          statusIcon: void 0,
          value: $.domain === "sensor" ? pe : "Indisponible",
          compactValue: $.domain === "sensor" ? pe : "Indisp."
        }, S, !0) : void 0;
        return [{
          ids: M,
          field: $.field,
          description: j,
          value: C.unavailable ? void 0 : T,
          comfort: I,
          opening: C.opening,
          console: x?.mode === "console",
          variants: hi($, C, S, this.compact),
          sizing: He
        }];
      })
    };
    if (this.compact) {
      const $ = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      g.metrics.sort((x, M) => $.findIndex((C) => C === x.field) - $.findIndex((C) => C === M.field));
    }
    for (const $ of _a(t, e)) {
      const { status: x, icon: M, label: C, description: A } = yc(t, $);
      $.visibility === "open" && x === "closed" || g.metrics.push({
        field: `opening:${$.entity}`,
        ids: [$.entity],
        description: `${C} : ${A}`,
        opening: x,
        legacyGroup: $.legacy_group,
        variants: [{ kind: "icon", icon: M }]
      });
    }
    if (!this.compact && g.metrics.some(($) => $.legacyGroup)) {
      const $ = (x) => {
        const M = ce.findIndex((C) => C.field === x.field || C.key === x.legacyGroup);
        return M === -1 ? ce.length : M;
      };
      g.metrics.sort((x, M) => $(x) - $(M));
    }
    const k = JSON.stringify(g);
    k !== this.signature && (this.signature = k, this.compact || (this.measuredLayout = void 0), this.room = g);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || ks) / 50;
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
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, i = getComputedStyle(this), s = (r, c) => {
      const l = parseFloat(i.getPropertyValue(r));
      return Number.isFinite(l) && l >= 0 ? l : c;
    }, a = pc(
      this.viewportSize.width,
      t,
      this.config?.band,
      s("--row-height", s("--ha-section-grid-row-height", 56)) || 56,
      s("--row-gap", s("--ha-section-grid-row-gap", 8))
    );
    (this.recommendation?.side !== a.side || this.recommendation.height !== a.height) && (this.recommendation = a, this.requestUpdate());
    const { height: o } = a;
    this.style.getPropertyValue("--noctis-intrinsic-height") !== `${o}px` && this.style.setProperty("--noctis-intrinsic-height", `${o}px`);
  }
  willUpdate() {
    this.focusedBandItem = this.shadowRoot?.activeElement?.dataset.bandFocus;
  }
  updated(e) {
    e.has("config") && this.sizeImage(), this.syncTrend();
    const t = this.hasAttribute("noctis-compact") && !!this.renderRoot.querySelector(".band[data-two-rows]");
    if (this.toggleAttribute("noctis-narrow", t), t) {
      const i = `${this.viewportBlockInsets}px`;
      this.style.getPropertyValue("--noctis-band-insets") !== i && this.style.setProperty("--noctis-band-insets", i);
    }
    (e.has("room") || e.has("controls") || e.has("config")) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band :is(.more,.console-access,[data-domain], [data-opening-entity])"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = e?.history;
    for (const i of ["temperature", "humidity"]) {
      const s = i === "temperature" && bs(e), a = t?.style && t.style !== "off" && t[i] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, o = i === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (s || a) && ue(e?.metrics?.[i]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${i}`)?.ids[0] : void 0;
      o.sync(this.homeAssistant, r, a, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const i = this.config?.history, { path: s, scale: a } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !i?.style || i.style === "off" || i[e] === !1 || !!t == (i.style === "mini")) return f;
    const o = i.coloring === "comfort" && a ? jo(i, e, a, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, r = `comfort-${e}`, c = t?.trace !== void 0, l = o ? `url(#${r})` : "currentColor";
    return p`<svg class="history" data-style=${i.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? f}
      style=${B({
      color: i[`${e}_color`] ?? Us[e],
      opacity: String((i.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${o ? et`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${o.map((u) => et`<stop offset=${u.offset} stop-color=${u.color}/>`)}
      </linearGradient></defs>` : f}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : i.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && o && t && e === "humidity" && i.temperature !== !1 ? "7 3" : f}/>
      ${t?.terminal ? et`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : f}</svg>`;
  }
  renderBandHistory(e, t) {
    const i = this.config?.history;
    if (!Vs(i?.style)) return f;
    const { padding: s, rows: a, side: o, size: r, widths: c } = e, l = a.map((_) => {
      const g = _.filter((k) => k !== "title");
      return g.reduce((k, $) => k + c.get($), 0) + Math.max(0, g.length - 1) * 3;
    }), u = i?.width === "indicators", d = o ? r : t.width, h = u ? Math.max(...l) : i?.width === "card" ? t.width : d, m = o ? t.height : r;
    if (h <= 0 || m <= 0) return f;
    const v = u ? s : void 0, y = i?.layout === "split", b = (m - (a.length * 47 - 3)) / 2;
    let w;
    return ["temperature", "humidity"].map((_) => {
      const g = { width: h, height: y ? m / 2 : m, inset: v };
      y && (g.half = _ === "temperature" ? "top" : "bottom");
      const { path: k } = _ === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (i?.differentiate && i[_] !== !1 && k) {
        let $ = this.historySignatures.get(_);
        ($?.path !== k || $.width !== h || $.height !== g.height) && ($ = { path: k, width: h, height: g.height, drawing: Lo(k, h, g.height, _, this.ownerDocument) }, this.historySignatures.set(_, $)), g.trace = $.drawing.trace;
        const x = Math.min($.drawing.x, h - 4), M = $.drawing.y, C = M + (g.half === "bottom" ? g.height : 0), A = h - x + (v ?? 0), S = u ? s + x : d - A, T = (I) => a.some((j, G) => {
          const ne = b + G * 47, ke = j.includes("title") ? d - s : s + l[G];
          return C + 5 > ne && C - 5 < ne + 44 && I + 5 > s && I - 5 < ke;
        }), P = w && Math.abs(x - w.x) < 10 && Math.abs(C - w.y) < 10;
        if (x >= 4 && M >= 4 && M <= g.height - 4) {
          const I = !(P && w?.ltr) && !T(A), j = !(P && w?.rtl) && !T(S);
          if (I || j) {
            const G = _ === "humidity" ? Gs(x, M, 3) : `M${x - 1} ${M + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            g.terminal = { path: G, ltr: I, rtl: j }, w = { x, y: C, ltr: I, rtl: j };
          }
        }
      }
      return this.graph(_, g);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const i = new ResizeObserver((s) => {
      if (this.observer === i) {
        for (const { target: a, contentRect: { width: o, height: r }, borderBoxSize: c, contentBoxSize: l } of s)
          if (a === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), a === e) {
            const u = Math.max(0, (c[0]?.blockSize ?? r) - (l[0]?.blockSize ?? r));
            (o !== this.viewportSize?.width || r !== this.viewportSize.height || u !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: o, height: r }, this.viewportBlockInsets = u, this.sizeImage();
          }
        this.measureLayout();
      }
    });
    this.observer = i, i.observe(e), i.observe(t, { box: "border-box" });
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: i, area: s } = this.room, a = this.renderRoot.querySelectorAll(".measure-strip .metric-body:not([data-emphasis])");
    let o = 0;
    const r = e.map(({ variants: _ }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: _.map(() => a[o++].offsetWidth + 1)
    }));
    if (this.compact) {
      const _ = Object.fromEntries(e.map(({ field: $ }, x) => [$, r[x].widths])), g = Object.fromEntries(["show_temperature", "show_humidity"].map(($) => [
        $,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${$}]`)].map((x) => x.offsetWidth + 1)
      ])), k = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (k !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(_) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(g)) && (this.headingWidth = k, this.bandWidths = _, this.emphasisWidths = g, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, u = l - 2 * Q.padding, d = this.controls?.length ?? 0, h = (i ? Q.titleHeight + Q.gap : 0) + (e.length ? Q.metricHeight + Q.gap : 0), m = Math.max(1, Math.floor((u - h + 1) / 42)), v = Math.max(1, Math.floor((c - 4) / 328)), y = d && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      u,
      c < 142 ? 40 : Math.min(m, Math.ceil(d / v)) * 42 - 1
    ))) : 0, b = l - (y ? y + Q.gap : 0);
    this.equipmentHeight !== y && (this.equipmentHeight = y);
    const w = fc({ width: c, height: b }, r, t, !!i, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(w) && (this.measuredLayout = w);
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
  cancelHold() {
    this.hold !== void 0 && clearTimeout(this.hold), this.hold = void 0;
  }
  moreInfo(e) {
    !e || !this.isConnected || this.inEditor() || (this.renderRoot.querySelector("dialog[open]")?.close(), je(this, e));
  }
  openMetric(e, t) {
    !e.ids.length || this.inEditor() || (e.ids.length === 1 ? this.moreInfo(e.ids[0]) : this.compact ? this.panel.details("room", t) : (this.metricSelection = e.field, this.requestUpdate(), this.updateComplete.then(() => {
      const i = this.renderRoot.querySelector(".metric-entities");
      i && this.isConnected && !i.open && !this.inEditor() && i.showModal();
    })));
  }
  climateContents(e) {
    const t = this.config?.climate ?? {}, i = it(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((y) => y.kind === "mode" && y.inline && y.automatic) && e.readings.some((y) => y.kind === "setpoint" && y.inline && y.automatic);
    if (e.domain !== "climate" || !(i.explicit || t.display || s)) return;
    const a = e.bandMode, o = i.band_icon, r = i.band_name ? a?.key === "heat_cool" ? "Chaud / froid" : a?.label ?? "Indisponible" : "", c = i.band_targets ? e.compactRange : void 0, l = i.band_targets ? e.compactValue : void 0, u = Math.max(l?.length ?? 0, ...c?.map((y) => y.length) ?? []), d = u ? 8 * u + (c ? 31 : 9) : 0, h = r ? r.length * 8 + 8 : 0, m = Math.max(44, (o ? 25 : 0) + h + d + 6), v = c ? p`<span class="band-dual" aria-hidden="true">${c.map((y, b) => p`
      <span data-tone=${b ? "cool" : "heat"}><ha-icon .icon=${b ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${y}</span>`)}</span>` : l ? p`<span>${l}</span>` : f;
    return { icon: o, name: r, targets: v, width: m, targetWidth: d, nameWidth: h, mode: a };
  }
  shortcut(e, t, i, s = !0, a = !1, o = !1) {
    const { id: r, domain: c, commands: l, label: u, compactIcon: d, indicator: h, compactValue: m, compactRange: v, power: y } = e, b = l.filter((q) => q.key === "on" || q.key === "off"), w = s && c === "light" && b.length > 0 && !this.config?.lighting?.tap_details, _ = (q) => {
      this.inEditor() || this.panel.details(r, q);
    }, { pending: g, message: k } = this.panel.feedback(r), $ = w ? b.length === 1 ? b[0].label : "Marche / arrêt" : "Détails", x = w ? E(this.homeAssistant?.states, r)?.state : void 0, M = `${$}:${x ?? ""}`, C = e.readings.filter((q) => q.inline), A = a ? void 0 : C.find((q) => q.kind === "mode"), S = C.find((q) => q.kind === "setpoint"), T = this.climateContents(e), P = T ? T.mode : A ? e.mode : void 0, I = A?.automatic, j = C.some((q) => q.kind === "power") && y ? y === "on" ? "Allumé" : "Éteint" : void 0, G = m ?? v?.join(" – "), ne = [`${$} — ${i?.title ?? u}`, P?.label ?? j, G].filter(Boolean).join(" · "), ke = e.available ? c === "climate" && !A && !T ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", X = t && S?.automatic ? v : void 0, pe = A && !I ? t ? A.normal : A.narrow : void 0, He = !a && (c === "light" || !pe && (!t || !S || !!A)), ve = (q, ee) => {
      const de = q.getBoundingClientRect();
      return ee.clientX >= de.left && ee.clientX < de.right && ee.clientY >= de.top && ee.clientY < de.bottom;
    }, Ue = p`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${r}
      style=${B({ "--lamp": i ? this.room?.iconColor : h, "--hvac": P?.color })}
      ?data-on=${i ? i.on : !!h}
      data-hvac-mode=${P?.key ?? f}
      ?data-selected=${!!T}
      ?data-setpoint-slot=${!T && t && c === "climate" && !pe && (A || !e.available) && !(X && I)}
      data-light-state=${y ?? f}
      title=${k ?? ne}
      aria-label=${ne} aria-busy=${String(g)} ?disabled=${this.inEditor()}
      @pointerdown=${(q) => {
      if (this.cancelHold(), this.cancelTap = !q.isPrimary || q.button !== 0, this.pressed = q.isTrusted && !this.cancelTap ? { target: q.currentTarget, action: M } : void 0, this.cancelTap || !q.isTrusted || !w) return;
      const ee = q.currentTarget;
      ee.setPointerCapture(q.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), ee.isConnected && ve(ee, q) && !this.config?.lighting?.disable_hold && _(ee);
      }, 500);
    }}
      @pointermove=${(q) => {
      this.hold && !ve(q.currentTarget, q) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(q) => {
      ve(q.currentTarget, q) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(q) => {
      this.cancelTap && q.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(q) => q.preventDefault()}
      @keydown=${(q) => {
      (q.key === "ArrowDown" || q.key === "ContextMenu") && (q.preventDefault(), _(q.currentTarget)), q.repeat && q.preventDefault();
    }}
      @click=${(q) => {
      q.stopPropagation();
      const ee = this.pressed?.target === q.currentTarget && this.pressed?.action === M;
      if (this.pressed = void 0, !q.isTrusted || q.detail && (this.cancelTap || !ee) || this.inEditor()) return;
      if (!w) return _(q.currentTarget);
      const de = E(this.homeAssistant?.states, r)?.state;
      de !== "on" && de !== "off" || this.panel.activate(
        q,
        r,
        de === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${T ? p`
          ${T.icon ? p`<ha-icon aria-hidden="true" .icon=${ke}></ha-icon>` : f}
          ${T.name && (t || !T.icon && !T.targetWidth) ? p`<span>${T.name}</span>` : f}
          ${t || o || !T.icon ? T.targets : f}` : p`
        ${i ? i.icon : He && !(X && I) ? p`<ha-icon aria-hidden="true"
          .icon=${g ? "mdi:clock-outline" : ke}></ha-icon>` : f}
        ${pe ? be(pe, !1, " :") : f}
        ${t && I && P?.key === "off" ? p`<span>${P.label}</span>` : f}
        ${X ? p`<span class="band-dual" aria-hidden="true">${X.map((q, ee) => p`
          <span data-tone=${ee === 0 ? "heat" : "cool"}>
            ${I && P?.key === "heat_cool" ? p`<ha-icon .icon=${ee === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : f}${q}
          </span>`)}</span>` : t && S && G ? S.automatic ? p`<span>${G}</span>` : be(S.normal, !1, " :") : f}
        ${t && c === "climate" ? C.filter((q) => q.kind === "equipment-temperature" && !q.automatic).map((q) => be(q.normal, !1, " :")) : f}`}
    </button>`;
    return tt(r, c === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!i}
       ?data-identity-icon=${i && i.icon !== f}>
       ${Ue}
       ${i?.contents}
       ${t && !i ? this.lightReadingShortcut(e) : f}
    </div>` : Ue);
  }
  lightReadingShortcut(e) {
    const { id: t, label: i, compactValue: s, power: a } = e, o = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return f;
    if (o) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${i} · ${a === "on" ? s ?? "Allumé" : a === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => this.panel.details(t, h.currentTarget)}>
      ${o !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : f}
      ${o !== "icon" ? s ?? (a === "on" ? "On" : a === "off" ? "Off" : "—") : f}</button>`;
    const r = e.readings.filter((h) => h.inline), c = r.some((h) => h.kind === "brightness"), l = r.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !c), u = !e.available && (ue(this.config?.lighting?.readings?.power) || ue(this.config?.lighting?.readings?.brightness)), d = a === "on" ? "Allumé" : a === "off" ? "Éteint" : void 0;
    return l.length || u ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + i, d, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      this.inEditor() || this.panel.details(t, h.currentTarget);
    }}>${l.map((h) => h.automatic ? h.kind === "brightness" ? s : d : be(h.normal, !1, " :"))}${u ? "Indisp." : f}</button>` : f;
  }
  renderBand(e, t, i) {
    const s = this.controls ?? [], a = s.filter((z) => z.domain === "climate" ? t.climate?.information !== !1 : z.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), o = s.filter((z) => z.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && o.length === 1 && a.push(o[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !a.some((z) => z.domain === "light") ? s.find((z) => z.domain === "light") : void 0;
    r && a.unshift(r);
    const c = s, l = a.find((z) => z.domain === "light"), u = this.inEditor(), d = [], h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), v = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : f, y = !!t.room_icon || Qe(t) === "none", b = !e.icon && !e.iconEntity, w = !e.title && !e.area && l && y && b ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, _ = [e.title, e.area].filter(Boolean).join(" · ") || w || (t.room_icon && v !== f ? l?.label || "Pièce" : ""), g = l ? this.lightReadingShortcut(l) : f;
    if (!l && t.lighting?.information && o.length > 1 && ue(t.lighting.readings?.power)) {
      const z = o.filter((H) => H.power === "on").length, D = t.lighting.display ?? "both", R = D === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: R, width: R, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${u}
          @click=${(H) => this.panel.details(o[0].id, H.currentTarget)}>
          ${D !== "value" ? p`<ha-icon .icon=${z ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : f}
          ${D !== "icon" ? o.every((H) => H.available) ? `${z}/${o.length}` : "—" : f}
        </button>` });
    }
    const k = a.find((z) => z.domain === "climate"), $ = t.climate?.hide_icon_when_off === !0 && k?.available === !0 && E(this.homeAssistant?.states, k.id)?.state === "off", x = i.width < 225 ? 58 : v !== f ? 84 : 62, M = v === f ? 16 : 43;
    _ && d.push({
      key: "title",
      minimum: x,
      width: x,
      priority: 1,
      preferred: Math.max(x, this.headingWidth + M),
      fallback: !!l,
      render: () => {
        const z = p`<div class="identity" ?data-icon-pending=${w && e.hasLightIconSlot}
        title=${_}>
        ${e.title ? p`<h2>${e.title}</h2>` : f}
        ${e.area ? p`<div class="area">${e.area}</div>` : f}
        ${w ? p`<span>${w}</span>` : f}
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
      const { ids: D, description: R, variants: H, field: L } = z, U = this.bandWidths[L];
      if (z.console || !U || !D.length && !z.value) continue;
      const te = L === "show_temperature" && bs(t) && z.value ? this.temperatureTrend.direction : void 0, Z = H.map((Y, me) => ({ variant: Y, index: me, width: Math.max(44, U[me]), trend: void 0 })), lt = te ? [
        ...Z.flatMap(({ variant: Y, index: me }) => Y.value || Y.kind === "icon" ? [{ variant: Y, index: me, width: Math.max(44, U[me] + 17), trend: te }] : [])
      ] : Z, Te = () => lt.find((Y) => Y.width <= ee.get(L)), Oe = L === "show_temperature" || L === "show_humidity";
      Oe && h.set(L, () => {
        const Y = Te();
        return (this.emphasisWidths[L]?.[Y.index] ?? 1 / 0) + (Y.trend ? 18 : 0);
      });
      const We = lt.map((Y) => Y.width), Pt = te === "up" ? "en hausse" : te === "down" ? "en baisse" : "stable";
      d.push({
        key: L,
        minimum: Math.min(...We),
        width: We[0],
        alternatives: We,
        priority: L === "show_temperature" ? 2 : L === "show_humidity" ? 4 : L === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: Y, trend: me } = Te(), Pa = Oe && !z.value && !!Y.value;
          return p`
          <button type="button" data-metric=${L} data-band-focus=${L} class="metric" data-opening=${z.opening ?? f}
            style=${B({ "--measure-color": z.comfort })}
            data-opening-entity=${L.startsWith("opening:") ? D[0] : f}
           title=${me ? `${R} · Tendance ${Pt}` : R}
          data-variant=${Y.kind}
           aria-label=${me ? `${R} · Tendance ${Pt}` : R} ?disabled=${u || !D.length}
           @click=${(Da) => this.openMetric(z, Da.currentTarget)}>
           <span class="metric-body" ?data-emphasis=${m.has(L)} aria-hidden="true">
             ${Pa ? p`<span class="value ambient-unavailable">Indisp.</span>` : be(Y, !1, "", Oe)}
             ${me ? As(me) : f}
           </span>
           ${Y.value && L === "show_temperature" ? this.graph("temperature") : Y.value && L === "show_humidity" ? this.graph("humidity") : f}
        </button>`;
        }
      });
    }
    for (const z of a) {
      if (z === l && _) continue;
      const D = z === k && $, R = this.climateContents(z);
      if (R) {
        const { icon: Z, name: lt, width: Te, targetWidth: Oe } = R;
        if (D || !Z && !lt && !Oe) continue;
        const We = Te - R.nameWidth;
        d.push({
          key: "climate",
          width: Te,
          minimum: Z ? 44 : Math.max(44, Oe || Te),
          alternatives: Z && lt && Oe ? [Te, We] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Pt) => this.shortcut(z, Pt, void 0, !1, !1, I.widths.get("climate") === We)
        });
        continue;
      }
      const H = z.readings.some((Z) => Z.inline && (Z.kind === "setpoint" && (z.compactValue || z.compactRange) || Z.kind === "equipment-temperature" && !Z.automatic));
      if (D && !H) continue;
      const L = z.domain === "light" ? g !== f : D ? H : t.climate?.show_target_temperature !== !1 && ue(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ue(t.climate.readings.current_temperature), U = z.domain === "climate" && z.readings.some((Z) => Z.inline && !Z.automatic), te = U || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: z.domain,
        minimum: D ? te : 44,
        width: L ? z.domain === "climate" ? te : 106 : 44,
        priority: z === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !D,
        render: (Z) => this.shortcut(z, Z && L || U, void 0, z !== r, D)
      });
    }
    if (_ && g !== f) {
      const z = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((D) => ue(D) && (D.content || D.mode && D.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: z,
        width: z,
        priority: 7,
        render: () => g
      });
    }
    const C = e.metrics.some((z) => z.console), A = c.some((z) => z.domain === "light" ? z.commands.length || z.readings.length || !z.available && t.lighting?.enabled !== !1 : z.commands.length), S = !d.length && !c.length && !C;
    if (S && !this.image) return f;
    const T = l && !u ? this.panel.feedback(l.id).message : void 0;
    !S && t.show_more !== !1 && d.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${u}
         @click=${(z) => this.panel.details(c[0]?.domain === "light" ? c[0].id : "room", z.currentTarget)}>…</button>` });
    const P = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((D) => D.field.startsWith("opening:"))) {
        const D = ["title", ...an(t, !_), "more", "console"], R = new Map(
          e.metrics.filter((U) => U.legacyGroup).map((U) => [U.field, U.legacyGroup])
        ), H = (U) => {
          if (U === "light" || U === "light-reading") return "lighting";
          const te = U.startsWith("opening:") ? R.get(U) ?? "openings" : U.startsWith("show_") ? U.slice(5) : U, Z = t.indicator_order;
          return sn(te) && Z?.includes("openings") && !Z.includes(te) ? "openings" : te;
        }, L = (U) => {
          const te = H(U), Z = R.get(U) ?? U.slice(5);
          return D.indexOf(te) * 3 + (te !== "openings" || Z === "doors" ? 0 : Z === "windows" ? 1 : 2);
        };
        d.sort((U, te) => L(U.key) - L(te.key));
      }
      const z = this.image && t.band === "auto" && this.recommendation && Math.abs(i.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return vs(i, z, d, !!this.image);
    };
    let I = P();
    if ($ && k && !it(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !I.widths.has("climate") && t.show_more === !1 && !(l && I.widths.has(_ ? "title" : "light"))) {
      const z = d.findIndex((R) => R.key === "climate"), D = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${k.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${u}
          @click=${(R) => this.panel.details(k.id, R.currentTarget)}>Climat</button>`
      };
      z >= 0 ? d.splice(z, 1, D) : d.push(D), I = P();
    }
    const j = l && l !== r && !t.lighting?.tap_details && l.commands.some((z) => z.key === "on" || z.key === "off"), G = l && I.widths.has(_ ? "title" : "light") && (!j || !t.lighting?.disable_hold), ne = I.widths.has("light-reading") || G, ke = !I.widths.has("climate") && c.some((z) => z.domain === "climate");
    if (t.show_more === !1 && !ne && (C || A || ke)) {
      const z = c[0], D = C || z?.domain === "climate" && z.commands.length ? "room" : z?.id ?? "room";
      d.push({ key: "console", minimum: 44, width: 72, priority: D === "room" ? -1 : 0, fallback: !0, render: (R) => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${C ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${u}
          @click=${(H) => this.panel.details(D, H.currentTarget)}>
           ${R ? C ? "Détails" : "Réglages" : C ? "Infos" : "Régler"}
        </button>` }), I = P();
    }
    const { side: X, overlay: pe, padding: He, blockPadding: ve, size: Ue } = I, q = !this.image && t.band !== "side" && i.width >= 225 && vs({ width: i.width, height: 104 }, t.band, d, !1).rows.length === 2, ee = new Map(I.widths);
    for (const z of I.rows) {
      let D = (X ? Ue : i.width) - 2 * He - 3 * (z.length - 1) - z.reduce((R, H) => R + (H === "title" ? d.find((L) => L.key === H).preferred : I.widths.get(H)), 0);
      for (const R of ["show_temperature", "show_humidity"]) {
        if (!z.includes(R)) continue;
        const H = I.widths.get(R), L = Math.max(0, (h.get(R)?.() ?? 1 / 0) - H);
        L <= Math.max(0, D) && (m.add(R), I.widths.set(R, H + L), D -= L);
      }
    }
    const de = (z) => {
      const D = d.find((H) => H.key === z), R = I.widths.get(z);
      return p`<div class=${z === "title" ? "band-identity" : "cell"} data-band-group=${z}
        style=${B({ width: `${R}px` })}>${D.render(R === D.width)}</div>`;
    }, Ia = p`<div class="room-summary">
      ${_ ? p`<strong>${_}</strong>` : f}
       ${e.metrics.map(({ description: z, ids: D }) => p`
        ${D.length === 1 ? f : p`<span>${z}</span>`}
        ${D.map((R) => tt(R, p`
           <button type="button" ?disabled=${u} @click=${() => this.moreInfo(R)}>
            ${D.length === 1 ? z : R}
          </button>`))}`)}
    </div>`, Sn = ct(t.background_opacity);
    return p`
      ${this.image ? p`<div class="art" style=${B({
      bottom: !X && !pe ? `${$a}px` : void 0,
      right: X ? `${An(i.width)}px` : void 0
    })}>${ic(this.image, this.lights)}</div>` : f}
       ${I.rows.length ? p`<div class="band" ?data-side=${X} ?data-overlay=${pe} ?data-immersive=${!!this.image}
        ?data-faint-background=${Sn !== void 0 && Sn <= 40}
        ?data-two-rows=${q}
        style=${B({
      "--lamp": e.iconColor,
      width: X ? `${Ue}px` : void 0,
      height: X ? void 0 : `${Ue}px`,
      padding: `${ve}px ${He}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(I, i)}
        ${I.rows.map((z) => {
      const D = z.filter((R) => R !== "title");
      return p`<div class="band-row">
            ${z.includes("title") ? de("title") : f}
            ${D.length ? p`<div class="band-indicators">${ze(D, (R) => R, de)}</div>` : f}
          </div>`;
    })}
        <span class="sr-only" role="status">${T}</span>
       </div>` : f}
      ${this.panel.render(
      c,
      u,
      this.homeAssistant,
      i.width,
      i.height,
      e.title,
      (z, D, R, H) => {
        this.panel.activate(
          z,
          D,
          R,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          H
        );
      },
      Ia,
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
    const e = this.room, t = this.measuredLayout, i = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0, s = this.metricSelection && e?.metrics.find(({ field: a }) => a === this.metricSelection);
    return $n("Noctis Room Card", p`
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
          ${e?.metrics.map(({ field: a, variants: o, sizing: r }) => (r ?? o).map((c) => p`
            <div class="metric-body" data-probe-metric=${a}>${be(c, !0)}</div>
            ${this.compact && (a === "show_temperature" || a === "show_humidity") ? p`<div class="metric-body" data-emphasis data-probe-metric=${a}>${be(c, !0, "", !0)}</div>` : f}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" ?data-readonly=${this.inEditor()} style=${B({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": i ? `${i + Q.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - i - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : f}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : f}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${B({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: a, variant: o }) => {
      const r = e.metrics[a], c = r.variants[o];
      return p`
                   <li class="metric" data-metric=${r.field} data-variant=${c.kind} data-opening=${r.opening ?? f}
                      style=${B({ "--measure-color": r.comfort })}
                      data-opening-entity=${r.field.startsWith("opening:") ? r.ids[0] : f}
                      title=${r.description}>
                     <div class="metric-body" aria-hidden="true">${be(c, !1, "", r.field === "show_temperature" || r.field === "show_humidity")}
                       ${r.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           ${As(this.temperatureTrend.direction)}` : f}
                     </div>
                    <span class="sr-only">${r.description}</span>
                    ${r.ids.length ? p`
                      <button class="metric-info" type="button" aria-label=${r.description}
                        @click=${(l) => this.openMetric(r, l.currentTarget)}></button>
                    ` : f}
                  </li>`;
    })}
            </ul>
          ` : f}
        </div>
      ` : f}
      ${!this.compact && i && this.controls ? p`
        <div class="equipment-slot" style=${B({ "--equipment-height": `${i}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * Q.padding,
      i,
      e?.title,
      (a, o, r, c) => {
        this.panel.activate(a, o, r, this.config, () => this.homeAssistant, this.inEditor(), c);
      },
      void 0,
      this.ambient(),
      this.config?.show_more
    )}
        </div>
      ` : f}
      ${!this.compact && s && s.ids.length > 1 ? p`
        <dialog class="metric-entities" aria-label=${s.description} @close=${(a) => {
      a.currentTarget.open || (this.metricSelection = void 0, this.requestUpdate());
    }}>
          <header><h3>${s.description}</h3>
            <button type="button" aria-label="Fermer" @click=${(a) => a.currentTarget.closest("dialog")?.close()}>×</button>
          </header>
          <div class="room-summary">
            ${s.ids.map((a) => tt(a, p`<button type="button" @click=${() => this.moreInfo(a)}>${a}</button>`))}
          </div>
        </dialog>
      ` : f}
    `, this.config?.background_opacity);
  }
  static styles = [_n, wn, nc, Sc, ae`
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
      --noctis-intrinsic-height: ${fe(ks)}px;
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
      gap: ${fe(Q.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${fe(Q.padding)}px;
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
      inset-inline: min(${fe(Q.padding)}px, 10cqw);
      inset-block-end: min(${fe(Q.padding)}px, 10cqh);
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
      line-height: ${fe(Q.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${fe(Q.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${fe(Q.gap)}px;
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
      block-size: ${fe(Q.metricHeight)}px;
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

    .content[data-readonly] .metric-info,
    .content:not([data-readonly]) .metric:has(.metric-info) > .sr-only { display: none; }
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
  `, mc, Tc];
}
function Me(n) {
  return Object.entries(n).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function F(n) {
  return n.currentTarget.value;
}
class qc extends le {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    ya(e), this.config = e;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new si(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && V(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const i = [];
      Ca(
        this.hass,
        ce[0],
        t,
        E(this.hass?.areas, e.area),
        rn(this.hass, e.area),
        i
      );
      const s = e.history;
      this.trend.sync(this.hass, i[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const i of this.renderRoot.querySelectorAll("select[data-value]"))
      i.value = i.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, vi(this, e);
  }
  selector(e, t, i, s, a) {
    return this.hass && customElements.get("ha-selector") ? p`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${i} .label=${e} .required=${!1}
        @value-changed=${(o) => {
      o.stopPropagation(), s(o.detail.value);
    }}></ha-selector>
    ` : a();
  }
  changeText(e, t) {
    if (!this.config) return;
    const i = { ...this.config };
    t ? i[e] = t : delete i[e], this.changeConfig(i);
  }
  changeMetric(e, t, i) {
    if (!this.config) return;
    const s = { ...this.config.metrics }, a = { ...s[e] };
    i === void 0 ? Reflect.deleteProperty(a, t) : a[t] = i, Object.keys(a).length ? s[e] = a : delete s[e];
    const o = { ...this.config, metrics: s };
    Object.keys(s).length || delete o.metrics, this.changeConfig(o);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, i, s, a, o = !0, r, c) {
    const l = (x) => typeof r == "string" ? x === r : r?.has(x), u = Di(this.hass, t, this.config?.area).filter((x) => !l(x.id)), d = u.filter((x) => x.local && x.matching), h = typeof t != "string" && wa(t, rn(this.hass, this.config?.area)), m = typeof t != "string" && cn(t, E(this.hass?.areas, this.config?.area)), v = t === "light" || t === "climate", y = v ? It(this.hass, this.config?.area).filter((x) => x.startsWith(`${t}.`)) : t === "opening" ? ka(this.hass, this.config?.area) : [], b = t === "opening" ? y : d.map((x) => x.id), w = v ? pi(this.hass, this.config?.area, t).filter((x) => !l(x)) : m ? [m] : b.length === 1 ? b : [], _ = i ?? (o ? w : []), g = this.searches.get(e) ?? "", k = this.advanced.has(e), $ = u.filter((x) => !_.includes(x.id) && (k || x.matching) && x.label.toLowerCase().includes(g.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${i === void 0 && !m && h ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : f}
      ${i === void 0 && m ? p`<small>Référence définie dans Home Assistant.</small>` : f}
      ${i === void 0 && !m && o && (v ? y.length : b.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : f}
      ${c ? f : _.length ? _.map((x) => p`<div class="chosen">
        <span>${i === void 0 ? "Zone · " : ""}${u.find((M) => M.id === x)?.label ?? x}</span>
        <button type="button" aria-label=${`Retirer ${x}`} @click=${() => a(_.filter((M) => M !== x))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${u.length > 10 || g ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${K(g)} @input=${(x) => {
      this.searches.set(e, F(x)), this.requestUpdate();
    }}>` : f}
      <select aria-label=${e} data-value="" @change=${(x) => {
      const M = F(x);
      $.some((C) => C.id === M) && (this.searches.delete(e), a(s ? [..._, M] : [M]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((x) => p`<optgroup label=${x ? "Dans la zone" : "Autres entités"}>
          ${$.filter((M) => M.local === x).slice(0, 100).map((M) => p`<option value=${M.id}>${M.label}</option>`)}
        </optgroup>`)}
      </select>
      ${$.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : f}
      ${o && i !== void 0 ? p`<button type="button" @click=${() => a(void 0)}>Suivre la zone</button>` : f}
      ${u.some((x) => !x.matching) ? this.checkbox("Avancé : inclure les entités atypiques", k, (x) => {
      x ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : f}
      ${c ?? f}
    </div>`;
  }
  category(e, t, i, s) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${K(t)}
          @change=${(a) => i(a.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : f}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = e.openings?.items ?? _a(this.hass, e), i = ba(e), s = !i.length, a = e.openings?.enabled ?? (!!e.openings || i.some((h) => Jt(e, h) && V(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), o = (h) => this.changeConfig({ ...e, openings: { ...e.openings ?? { enabled: a }, items: h } }), r = new Set(i.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), c = Di(this.hass, "opening", e.area), l = new Map(t.map((h) => [h.entity, h])), u = (h) => o(h?.map((m) => l.get(m) ?? { entity: m })), d = p`<strong>Ouvertures configurées</strong>${ze(t, ({ entity: h }) => h, (h, m) => {
      const { entity: v } = h, y = c.find((_) => _.id === v)?.label ?? v, b = (_) => o(t.map((g) => g === h ? { ...h, ..._ } : g)), w = (_) => {
        const g = [...t], k = m + _;
        k < 0 || k >= g.length || ([g[m], g[k]] = [g[k], g[m]], o(g.map(($) => ({ ...$, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${v}>
        <summary>${y}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(_) => b({ type: F(_) })}>
              ${Me({ auto: "Automatique", ...Object.fromEntries(Object.entries(Ye).map(([_, g]) => [_, g.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([_, g]) => this.selector(
        g,
        { icon: {} },
        h[_],
        (k) => b({ [_]: typeof k == "string" ? k.trim() : void 0 }),
        () => p`<label>${g}<input .value=${K(h[_] ?? "")} placeholder="mdi:door"
                @change=${(k) => b({ [_]: F(k).trim() })}></label>`
      ))}
          ` : f}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(_) => b({ visibility: F(_) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${y}`} aria-disabled=${String(m === 0)} @click=${() => w(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${y}`} aria-disabled=${String(m === t.length - 1)} @click=${() => w(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${y}`} @click=${() => o(t.filter((_) => _ !== h))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return {
      display: this.checkbox(
        "Activer : Ouvertures",
        a,
        (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } })
      ),
      sources: p`<details><summary>Sources des ouvertures</summary><fieldset aria-label="Ouvertures">
        ${this.picker(
        "Ajouter une ouverture",
        "opening",
        s ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity),
        !0,
        u,
        s,
        r,
        t.length ? d : void 0
      )}
      </fieldset></details>`,
      advanced: i.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${i.map((h) => {
        const m = e.metrics?.[h.key], v = [...new Set(m?.entities)], b = Jt(e, h) && V(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && v.length > 0 && v.every((_) => !l.has(_)), w = () => {
          const _ = m?.opening_icon && Tt[m.opening_icon], g = v.map((A) => ({
            entity: A,
            type: "custom",
            icon: _ && _.closed || m?.icon?.trim() || h.inactiveIcon,
            open_icon: _ && _.open || m?.icon?.trim() || h.icon,
            visibility: m?.opening_visibility === "open" ? "open" : "always",
            legacy_group: h.key
          })), k = { ...e.metrics };
          delete k[h.key];
          const $ = an(e), x = (A) => {
            const S = A.legacy_group, T = !S || e.indicator_order?.includes("openings") && !e.indicator_order.includes(S);
            return $.indexOf(T ? "openings" : S) * 3 + (S === "doors" ? 0 : S === "windows" ? 1 : 2);
          }, M = [...t, ...g].sort((A, S) => x(A) - x(S)), C = {
            ...e,
            [h.field]: void 0,
            metrics: k,
            openings: { ...e.openings, items: M }
          };
          delete C[h.field], this.changeConfig(C);
        };
        return p`${this.renderMetric(e, h)}
              ${b ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${w}>Séparer : ${h.label}</button>` : f}`;
      })}
      </fieldset></details>` : f
    };
  }
  renderMetric(e, t) {
    const { key: i, label: s, field: a } = t, o = e.metrics?.[i], r = Jt(e, t) && V(o) && o?.opening_visibility !== "hidden", c = o?.mode ?? "icon";
    return this.category(s, r, (l) => {
      const u = { ...o };
      l && (delete u.visible, u.mode === "hidden" && delete u.mode, u.opening_visibility === "hidden" && delete u.opening_visibility), this.changeConfig({ ...e, [a]: l, ...l && o ? { metrics: { ...e.metrics, [i]: u } } : {} });
    }, p`${r ? p`<fieldset aria-label=${s}>
      ${this.picker(s, t, o?.entities, !0, (l) => this.changeMetric(i, "entities", l))}
      <label>Afficher
        <select data-value=${o?.active_only || o?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => i === "presence" ? this.changeMetric(i, "active_only", F(l) === "open") : this.changeMetric(i, "opening_visibility", F(l))}>
          <option value="always">Toujours</option><option value="open">${i === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${c !== "value" ? p`<details><summary>Pictogramme</summary><fieldset>
             ${i === "doors" || i === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(i, "opening_icon", F(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Tt).map(([l, u]) => p`<option value=${l}>${u.label}</option>`)}
                 </select>
               </label>` : f}
        ${o?.opening_icon ? f : this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (l) => this.changeMetric(i, "icon", typeof l == "string" && l.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${K(o?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(i, "icon", F(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : f}
    </fieldset>` : f}`);
  }
  precisionSelection(e) {
    return p`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(F(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => p`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, i) {
    return p`
      <label><input type="checkbox" .checked=${K(t)}
          @change=${(s) => i(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [ce[0], ce[1]], i = e.ambient_enabled !== !1, s = e.ambient_device, a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
    for (const [g, k] of Object.entries(this.hass?.entities ?? {})) {
      if (!g.startsWith("sensor.") || !k?.device_id || k.hidden || k.entity_category) continue;
      const $ = E(this.hass?.states, g);
      (!$ || !$.attributes.device_class && ["unknown", "unavailable"].includes($.state)) && o.add(k.device_id);
    }
    const r = t.map((g) => Di(this.hass, g, e.area).filter((k) => {
      const $ = E(this.hass?.entities, k.id);
      if (!k.matching || $?.hidden || $?.entity_category) return !1;
      const x = $?.device_id, M = E(this.hass?.devices, x);
      return x && M && a.set(x, M.name_by_user || M.name || x), !0;
    })), c = r.map((g) => g.filter((k) => !s || E(this.hass?.entities, k.id)?.device_id === s)), l = (g) => {
      const k = { ...e.metrics }, $ = { ...e, metrics: k, ambient_device: g || void 0 };
      if (g) for (const [x, M] of t.entries()) {
        const C = r[x].filter((S) => E(this.hass?.entities, S.id)?.device_id === g).map((S) => S.id), A = k[M.key];
        k[M.key] = { ...A, entities: C.length === 1 && !o.has(g) ? C : [] }, $[M.field] = C.length > 0, C.length && !V(A) && (k[M.key] = { ...k[M.key], visible: !0, mode: "auto" });
      }
      this.changeConfig($);
    }, u = (g) => e[`show_${g}`] !== !1 && V(e.metrics?.[g]), d = e.history ?? {}, h = (g) => this.changeConfig({ ...e, history: { ...d, ...g } }), m = t.filter(({ key: g }) => u(g) && e.metrics?.[g]?.mode !== "console"), v = d.style && d.style !== "off" && m.some(({ key: g }) => d[g] !== !1), y = d.profile ?? "custom", b = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, w = e.background?.cozy && b[e.background.cozy], _ = (g, k) => {
      const [$, x] = Zt(d, g);
      return p`${["min", "max"].map((M, C) => p`<label>${k} · ${C ? "maximum" : "minimum"} (${g === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${K(String(C ? x : $))}
          @change=${(A) => {
        const S = A.target, T = S.valueAsNumber;
        if (!Number.isFinite(T) || (C ? T <= $ : T >= x) || g === "humidity" && (T < 0 || T > 100)) {
          S.value = String(C ? x : $), S.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), S.reportValidity(), S.setCustomValidity("");
          return;
        }
        h({ [`${g}_${M}`]: T });
      }}></label>`)}`;
    };
    return {
      sources: p`<details><summary>Sources de température et d’humidité</summary><fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(g) => l(F(g))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !a.has(s) ? p`<option value=${s}>Appareil indisponible</option>` : f}
          ${Array.from(a, ([g, k]) => p`<option value=${g}>${k}</option>`)}
        </select></label>
        ${t.map(({ key: g, label: k }, $) => {
        const M = e.metrics?.[g]?.entities, C = c[$], A = M?.[0];
        return s && !C.length && !A ? f : p`${s && C.length === 1 && A === C[0].id ? f : p`<label>${k}<select aria-label=${k} data-value=${A ?? (M || s ? "-" : "")}
            @change=${(S) => {
          const T = F(S);
          this.changeMetric(g, "entities", T === "-" ? [] : T ? [T] : void 0);
        }}>
            ${s ? f : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${A && !C.some((S) => S.id === A) ? p`<option value=${A}>${A} · à vérifier</option>` : f}
            ${C.map((S) => p`<option value=${S.id}>${S.local ? "Zone · " : ""}${S.label}</option>`)}
          </select></label>
          ${!A && s && o.has(s) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !A && (s ? C.length > 1 : !M && C.filter((S) => S.local).length > 1 && !cn(t[$], E(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : f}`}`;
      })}
      </fieldset></details>`,
      display: this.category(
        "Ambiance intérieure",
        i,
        (g) => this.changeConfig({ ...e, ambient_enabled: g }),
        p`<fieldset>
        ${t.map(({ key: g, field: k }, $) => this.checkbox(
          `Afficher ${$ ? "l’humidité" : "la température"}`,
          u(g),
          (x) => {
            const M = { ...e.metrics?.[g] };
            x && (delete M.visible, M.mode === "hidden" && delete M.mode), this.changeConfig({ ...e, [k]: x, ...e.metrics?.[g] ? { metrics: { ...e.metrics, [g]: M } } : {} });
          }
        ))}
        ${m.some((g) => g.key === "temperature") ? p`
          ${this.checkbox(
          "Afficher la tendance thermique",
          (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
          (g) => this.changeMetric("temperature", "show_trend", g)
        )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : f}` : f}
        ${m.length ? p`<label>Historique graphique<select data-value=${d.style === "wave" ? "fine" : d.style ?? "off"}
          @change=${(g) => h({ style: F(g) })}>${Me(Hs)}</select></label>
          ${d.style && d.style !== "off" ? m.map(({ key: g, label: k }) => this.checkbox(`Historique · ${k}`, d[g] !== !1, ($) => h({ [g]: $ }))) : f}
        ` : f}
      </fieldset>`
      ),
      advanced: i && m.length ? p`<details><summary>Courbes et confort</summary><fieldset>
          ${d.style && d.style !== "off" && d.coloring !== "comfort" ? m.filter(({ key: g }) => d[g] !== !1).map(({ key: g, label: k }) => p`<label>Couleur · ${k}
              <input type="color" aria-label=${`Couleur · ${k}`} .value=${d[`${g}_color`] ?? Us[g]}
                @input=${($) => h({ [`${g}_color`]: F($) })}>
            </label>`) : f}
          ${v && Vs(d.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${d.width ?? "card"}
              @change=${(g) => h({ width: F(g) })}>${Me(Ws)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${d.layout ?? "overlay"}
              @change=${(g) => h({ layout: F(g) })}>${Me(Bs)}</select></label>
            ${this.checkbox("Différencier les courbes", !!d.differentiate, (g) => h({ differentiate: g }))}
          ` : f}
          ${v ? p`<label>Coloration<select data-value=${d.coloring ?? "fixed"}
            @change=${(g) => h({ coloring: F(g) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : f}
          ${this.checkbox("Colorer également les valeurs actuelles", !!d.color_values, (g) => h({ color_values: g }))}
          ${d.color_values || v && d.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${y} @change=${(g) => h({ profile: F(g) })}>
              ${Object.entries(ii).map(([g, [k]]) => p`<option value=${g}>${k}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${Zt(d, "temperature").join(" à ")} °C · ${Zt(d, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!d.profile && w ? p`<small>Suggestion d’après l’illustration : ${ii[w][0]}.</small>` : f}
            ${y === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: g }) => d.color_values || d[g] !== !1).map(({ key: g, label: k }) => _(g, k))}
            </fieldset></details>` : f}` : f}
          ${v ? p`
            <label>Période<select data-value=${d.period ?? 6} @change=${(g) => h({ period: Number(F(g)) })}>
              ${[3, 6, 12, 24].map((g) => p`<option value=${g}>${g} h</option>`)}</select></label>
            <label>Opacité · ${d.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(d.opacity ?? 42)}
              @input=${(g) => h({ opacity: Number(F(g)) })}></label>` : f}
      </fieldset></details>` : f
    };
  }
  equipment(e, t) {
    const i = t === "lighting", s = e[t], a = !!s && s.enabled !== !1, o = s?.information ?? a, r = e.lighting ?? {}, c = e.climate ?? {}, l = it(c), u = (A) => {
      const S = { enabled: a, information: o, ...s, ...A };
      !i && !s && (S.auto_entity = !0);
      for (const T of Object.keys(S)) S[T] === void 0 && delete S[T];
      this.changeConfig({ ...e, [t]: S });
    }, d = pi(this.hass, e.area, "climate"), h = c.entity ?? (c.auto_entity && d.length === 1 ? d[0] : void 0), m = E(this.hass?.states, h), { modes: v, single: y, range: b, on: w, off: _ } = Oa(m), g = y || b, k = {
      band_icon: o && l.band_icon,
      band_name: o && l.band_name,
      band_targets: o && l.band_targets
    }, $ = (A) => {
      const S = { ...k, ...A };
      u({ ...S, information: !0 });
    }, x = Cn(this.hass, e.area, r).map(({ id: A }) => Ta(E(this.hass?.states, A))), M = i ? p`
      ${this.picker(
      "Éclairage global",
      "light",
      r.global_entity ? [r.global_entity] : [],
      !1,
      (A) => u({ global_entity: A?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      r.entities,
      !0,
      (A) => u({ entities: A }),
      !0,
      r.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      c.entity ? [c.entity] : c.auto_entity ? void 0 : [],
      !1,
      (A) => u({ entity: A?.[0], auto_entity: A === void 0 })
    ), C = i ? "Éclairage" : "Chauffage et climatisation";
    return {
      sources: p`<details><summary>${i ? "Sources de l’éclairage" : "Source du chauffage"}</summary>
        <fieldset>${M}</fieldset></details>`,
      display: p`<details><summary>${C}</summary><fieldset>
        ${i ? p`<label>Affichage<select data-value=${o ? r.display ?? "both" : "hidden"}
          @change=${(A) => u({
        information: F(A) !== "hidden",
        display: F(A) === "hidden" ? r.display : F(A)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox(
        "Afficher le chauffage / la climatisation",
        o,
        (A) => u({ information: A, ...A && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} })
      )}
          ${o ? p`
          ${this.checkbox("Afficher l’icône du mode", k.band_icon, (A) => $({ band_icon: A }))}
          ${this.checkbox("Afficher le nom du mode", k.band_name, (A) => $({ band_name: A }))}
          ${g || k.band_targets || !m ? this.checkbox(
        "Afficher les consignes",
        k.band_targets,
        (A) => $({ band_targets: A })
      ) : f}
          ${k.band_icon || k.band_name || k.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!c.hide_icon_when_off,
        (A) => $({ hide_icon_when_off: A })
      ) : f}` : f}`}
        ${this.checkbox("Commandes", a, (A) => u({ enabled: A }))}
      </fieldset></details>`,
      advanced: a || o ? p`<details><summary>${i ? "Options de l’éclairage" : "Options du chauffage"}</summary><fieldset>
        ${a ? i ? p`
          ${Object.entries(ua).map(([A, S]) => {
        const T = A;
        return T === "show_power" || x.some((P) => P?.[T]) ? this.checkbox(
          S,
          r[T] !== !1,
          (P) => u({ [T]: P })
        ) : f;
      })}
          ${r.show_power !== !1 && (r.global_entity || o && x.length === 1) ? p`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(A) => u({ tap_details: F(A) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${r.tap_details ? f : this.checkbox(
        "Appui long : ouvrir les réglages",
        !r.disable_hold,
        (A) => u({ disable_hold: !A })
      )}` : f}
        ` : h ? p`
          ${Object.entries(ha).map(([A, S]) => {
        const T = A;
        return T === "show_setpoint" && g || T === "show_turn_on" && w || T === "show_turn_off" && (_ || v?.includes("off")) ? this.checkbox(S, c[T] !== !1, (P) => u({ [T]: P })) : f;
      })}
          ${v?.some((A) => Object.hasOwn(Fe, A)) ? p`<strong>Modes proposés</strong>` : f}
          ${Object.entries(Fe).filter(([A]) => v?.includes(A)).map(([A, S]) => this.checkbox(
        S,
        c.modes?.[A] !== !1,
        (T) => u({ modes: { ...c.modes, [A]: T } })
      ))}
        ` : f : f}
        ${o ? p`
          <fieldset>
            ${Object.entries(i ? he : $e).map(([A, { label: S }]) => {
        if (i && A !== "power" && !x.some((j) => j?.[`show_${A}`]) || !i && (A === "target_temperature" && !g || !h || A === "current_temperature" && m?.attributes.current_temperature === void 0)) return f;
        const T = s?.readings ?? {}, P = E(T, A), I = (j) => u({ readings: { ...T, [A]: { ...P, ...j } } });
        return !i && (c.display || l.explicit) && A !== "current_temperature" ? f : p`${this.checkbox(S, V(P), (j) => I({ visible: j, mode: P?.mode === "hidden" ? void 0 : P?.mode }))}
                ${V(P) ? p`<label>Icône · ${S}
                  <input .value=${K(P?.icon ?? "")} placeholder="Par défaut"
                    @change=${(j) => I({ icon: F(j).trim() })}></label>` : f}`;
      })}
          </fieldset>
        ` : f}
      </fieldset></details>` : f
    };
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const i = e.zones ?? [], s = Math.min(this.zoneIndex, i.length - 1), a = i[s], o = e.scene ? tn(e.scene) : e.url, r = (l) => t({
      ...e,
      zones: i.map((u, d) => d === s ? { ...u, ...l } : u)
    }), c = (l, u, d) => this.picker(l, "zone", u ? [u] : [], !1, (h) => {
      h?.[0] && d(h[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${i.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${i.length < 16 ? tt(i.length, c("Nouvelle source", void 0, (l) => {
      this.zoneIndex = i.length, t({ ...e, zones: [...i, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : f}
        ${a ? p`
          <label>Zone active<select data-value=${s} @change=${(l) => {
      this.zoneIndex = Number(F(l)), this.requestUpdate();
    }}>${i.map((l, u) => p`<option value=${u}>${u + 1} · ${l.entity}</option>`)}</select></label>
          ${c("Entité de la zone", a.entity, (l) => r({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const u = l.currentTarget.getBoundingClientRect(), d = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      r({ x: d((l.clientX - u.left) / u.width), y: d((l.clientY - u.top) / u.height) });
    }}>
              <img alt="" src=${o ?? ""} referrerpolicy="no-referrer">
              ${i.map((l, u) => p`<b ?data-current=${u === s}
                style=${`left:${l.x}%;top:${l.y}%`}>${u + 1}</b>`)}
            </button>` : f}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, u]) => p`<label>${u} · ${a[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(a[l] ?? 100)}
                @input=${(d) => r({ [l]: d.target.valueAsNumber })}>
            </label>`)}
          ${a.layer ? f : p`
            ${a.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!a.dynamic,
      (l) => r({ dynamic: l })
    ) : f}
            <label>Teinte fixe ou de repli <input type="color" .value=${a.color ?? "#ffad56"}
              @change=${(l) => r({ color: F(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${K(a[l] ?? "")}
              @change=${(u) => {
      const d = u.target;
      d.setCustomValidity(!d.value || di(d.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), d.reportValidity() && r({ mask: void 0, layer: void 0, [l]: d.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: i.filter((l, u) => u !== s) })}>
            Supprimer cette zone</button>` : f}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, i = (o, r = !1) => {
      const c = { ...e };
      r && (c.mode = o ? "immersive" : "standard");
      const l = { ...t };
      delete l.url, delete l.scene, delete l.cozy, r && t.cozy !== o?.cozy && delete l.sources, o || Object.keys(l).length ? c.background = { ...l, ...o } : delete c.background, this.changeConfig(c);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, a = t.cozy ?? (t.scene || t.url ? void 0 : "salon");
    return {
      basic: p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !a)}
            @click=${() => i(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(Je).map((o) => p`
            <button type="button" aria-pressed=${String(a === o)}
              @click=${() => i({ cozy: o }, !0)}>
              <img alt="" loading="lazy" src=${li(o)}>Cozy · ${o === "salon-rustique" ? "Salon rustique" : xt[o][0]}
            </button>`) : f}
        </div>
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(xt).map((o) => p`
              <button type="button" aria-pressed=${String(t.scene === o)}
                @click=${() => i({ scene: o }, !0)}>
                <img alt="" loading="lazy" src=${tn(o)}
                  @error=${(r) => {
        r.target.hidden = !0;
      }}>${xt[o][0]}
              </button>`) : f}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : f}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${K(t.url ?? "")}
            @input=${(o) => {
        const r = o.target;
        r.setCustomValidity(!r.value || la(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
      }}
            @change=${(o) => {
        const r = o.target;
        r.reportValidity() && i(r.value ? { url: r.value } : void 0, !0);
      }}>
        </label>
      </fieldset>
    </details>`,
      advanced: p`<details><summary>Cadrage et éclairage du décor</summary><fieldset>
        ${a ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Je[a].map((o, r) => {
        if (Qi(a, r) === "binary_sensor") return f;
        const c = t.sources?.[r] || void 0, l = Qi(a, r);
        return tt(`${a}-${r}`, this.picker(o, l, c ? [c] : [], !1, (u) => {
          const d = Je[a].map((h, m) => t.sources?.[m] ?? "");
          d[r] = u?.[0] ?? "", i({ ...t, cozy: a, sources: d });
        }, !1));
      })}` : f}
        ${[
        ["x", "Position horizontale", 50],
        ["y", "Position verticale", 50],
        ["zoom", "Zoom", 100],
        ["shade", "Voile de contraste", a === "salon-rustique" ? 0 : 8],
        ["opacity", "Opacité de l’image", 100]
      ].map(([o, r, c]) => p`
          <label>${r} · ${t[o] ?? c} %
            <input type="range" min=${o === "zoom" ? 100 : 0} max=${o === "zoom" ? 300 : 100}
              .value=${String(t[o] ?? c)}
              @input=${(l) => i({ ...t, [o]: l.target.valueAsNumber })}>
          </label>`)}
        ${t.scene || t.url ? p`
          ${this.checkbox(
        "Activer les zones sur cette image",
        t.interactive !== !1,
        (o) => i({ ...t, interactive: o })
      )}
          ${t.interactive === !1 ? f : this.zoneEditor(t, i)}
        ` : f}
      </fieldset>
    </details>`
    };
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && Qe(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Gt(this.hass?.areas, e.area)), i = [...new Set(an(e, t).map((a) => sn(a) ? "openings" : a))], s = (a, o) => {
      if (o < 0 || o >= i.length || i[o] === a) return;
      const r = i.filter((c) => c !== a);
      r.splice(o, 0, a), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${ze(i, (a) => a, (a, o) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), sn(this.draggedGroup) || s(this.draggedGroup, o), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${Xe[a]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = a, r.dataTransfer?.setData("text/plain", Xe[a]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${Xe[a]}`} aria-disabled=${String(o === 0)}
                @click=${() => s(a, o - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${Xe[a]}`} aria-disabled=${String(o === i.length - 1)}
                @click=${() => s(a, o + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return f;
    const t = this.hass?.areas, i = Object.keys(t ?? {}).flatMap((b) => {
      const w = Gt(t, b);
      return w ? [{ id: b, name: w }] : [];
    }).sort((b, w) => b.name.localeCompare(w.name)), s = e.area && !Gt(t, e.area), { manual: a, ...o } = pa, r = e.background, c = _t(e) === "immersive", l = c ? this.gallery(e) : void 0, u = this.ambient(e), d = this.renderOpenings(e), h = this.equipment(e, "lighting"), m = this.equipment(e, "climate"), v = r?.sources?.[4], y = (b) => {
      const w = Je["salon-rustique"].map((_, g) => g === 4 ? b : r?.sources?.[g] ?? "");
      this.changeConfig({ ...e, background: { ...r, sources: w } });
    };
    return p`
      <div class="fields">
        <details open>
        <summary>Pièce</summary><fieldset>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (b) => this.changeText("area", typeof b == "string" ? b : ""),
      () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(b) => this.changeText("area", F(b))}>
              <option value="">Aucune zone</option>
              ${s ? p`<option value=${e.area}>Zone indisponible</option>` : f}
              ${i.map(({ id: b, name: w }) => p`<option value=${b}>${w}</option>`)}
            </select>
            ${i.length === 0 ? p`<small>Aucune zone disponible.</small>` : f}
          `
    )}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${K(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(b) => this.changeText("name", F(b))}>
        ` : f}
        <small>La zone sert à détecter les entités. Vous pouvez choisir une source manuelle pour chaque fonction.</small>
        ${u.sources}
        ${d.sources}
        ${h.sources}
        ${m.sources}
        </fieldset></details>
        <details><summary>À afficher</summary><fieldset>
          ${u.display}
          ${d.display}
          ${h.display}
          ${m.display}
          ${this.renderMetric(e, ce[2])}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
          <label>Mode de la carte
            <select data-value=${_t(e)} @change=${(b) => this.changeConfig({
      ...e,
      mode: F(b)
    })}>
              <option value="standard">Standard</option><option value="immersive">Immersif</option>
            </select>
          </label>
          ${l?.basic ?? f}
          ${yi(
      e.background_opacity,
      (b) => this.changeConfig(Is(e, b))
    )}
          <details><summary>Avancé</summary><fieldset>
          ${l?.advanced ?? f}
          ${u.advanced}
          ${d.advanced}
          ${h.advanced}
          ${m.advanced}
          <details><summary>Titre et disposition</summary><fieldset>
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([b, w]) => this.checkbox(
      w,
      e[b] !== !1,
      (_) => this.changeConfig({ ...e, [b]: _ })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Qe(e)} @change=${(b) => this.changeConfig({
      ...e,
      room_icon: F(b)
    })}>${Me(fa)}</select>
        </label>
        ${Qe(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (b) => this.changeText("area_icon", typeof b == "string" ? b.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${K(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(b) => this.changeText("area_icon", F(b).trim())}>
          </label>`
    ) : f}
        ${e.show_name !== !1 ? p`
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${K(String(e.title_size ?? 24))}
              @change=${(b) => {
      const w = b.target;
      w.value && w.reportValidity() && this.changeConfig({ ...e, title_size: w.valueAsNumber });
    }}>
          </label>
        ` : f}

        ${!e.mode && !e.band && _t(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? on}
          @change=${(b) => this.changeConfig({
      ...e,
      presentation: F(b)
    })}>
          ${Me(o)}
          ${e.presentation === "manual" ? p`<option value="manual">${a}</option>` : f}
        </select>` : f}
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(b) => this.changeConfig({
      ...e,
      band: F(b)
    })}>${Me(ma)}</select>
        </label>
        ${c ? f : p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(b) => this.changeConfig({
      ...e,
      illumination: F(b)
    })}>${Me(ga)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${K(String(e.illumination_intensity ?? 70))}
              @input=${(b) => this.changeConfig({
      ...e,
      illumination_intensity: b.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : f}
        `}
        ${Qe(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (b) => this.changeConfig({ ...e, color_icon: b })
    ) : f}
          ${c && r?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!v || this.advanced.has("fire"), (b) => {
      b ? this.advanced.add("fire") : (this.advanced.delete("fire"), y("")), this.requestUpdate();
    }, p`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      v ? [v] : [],
      !1,
      (b) => y(b?.[0] ?? ""),
      !1
    )}</fieldset>`) : f}
          ${this.checkbox("Menu trois points", e.show_more !== !1, (b) => this.changeConfig({ ...e, show_more: b }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          </fieldset></details>
          ${e.ambient_enabled !== !1 ? [ce[0], ce[1]].map(({ field: b, key: w, label: _ }) => {
      const g = e.metrics?.[w];
      if (e[b] === !1 || !V(g)) return f;
      const k = g?.mode === "icon" || !g?.mode && w === "humidity";
      return p`<strong>${_}</strong>
              ${w === "temperature" ? this.precisionSelection(g?.precision) : f}
              ${this.checkbox(`Icône · ${_}`, k, ($) => this.changeMetric(w, "mode", $ ? "icon" : "value"))}
              ${k ? this.selector(
        `Icône personnalisée · ${_}`,
        { icon: {} },
        g?.icon,
        ($) => this.changeMetric(w, "icon", typeof $ == "string" ? $ : void 0),
        () => p`<label>Icône personnalisée · ${_}<input .value=${K(g?.icon ?? "")}
                  @change=${($) => this.changeMetric(w, "icon", F($))}></label>`
      ) : f}`;
    }) : f}
          </fieldset></details>
        </fieldset></details>
      </div>
    `;
  }
  static styles = [_n, ae`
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
customElements.get(nn) || customElements.define(nn, qc);
customElements.get(Et) || customElements.define(Et, Nc);
customElements.get(Zi) || customElements.define(Zi, Gr);
customElements.get(ot) || customElements.define(ot, Wr);
customElements.get(Hi) || customElements.define(Hi, lr);
customElements.get(at) || customElements.define(at, rr);
const Ee = window.customCards ??= [];
Ee.some(({ type: n }) => n === Et) || Ee.push({
  type: Et,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
Ee.some(({ type: n }) => n === ot) || Ee.push({
  type: ot,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
Ee.some(({ type: n }) => n === at) || Ee.push({
  type: at,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
customElements.get(ji) || customElements.define(ji, To);
const Ms = { today: So, rain: zo, week: Eo };
for (const n of Object.keys(Ms)) {
  const { tag: e, name: t, description: i } = we[n];
  customElements.get(e) || customElements.define(e, Ms[n]), Ee.some(({ type: s }) => s === e) || Ee.push({ type: e, name: t, description: i, preview: !0 });
}
