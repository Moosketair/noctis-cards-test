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
}, tn = "noctis-weather-card-editor", Qn = { field: "weather_entity", label: "Entité météo", domain: "weather", role: "weather" }, kt = {
  today: [
    Qn,
    { field: "outdoor_temperature_entity", label: "Capteur extérieur", domain: "sensor", device_class: "temperature", role: "outdoor" },
    { field: "sun_entity", label: "Source solaire", domain: "sun", role: "sun" },
    { field: "vigilance_entity", label: "Vigilance météo", domain: "sensor", role: "vigilance" }
  ],
  rain: [{ field: "rain_entity", label: "Pluie dans l’heure (Météo-France)", domain: "sensor", device_class: "timestamp", role: "rain" }],
  week: [Qn]
};
function nn(i) {
  return i === "solid" || i === "none" ? i : "illustrated";
}
function cs(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.max(1, Math.min(7, Math.trunc(i))) : 7;
}
const ti = globalThis, Nn = ti.ShadowRoot && (ti.ShadyCSS === void 0 || ti.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, In = /* @__PURE__ */ Symbol(), ea = /* @__PURE__ */ new WeakMap();
let ls = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== In) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Nn && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = ea.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ea.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const se = (i) => new ls(typeof i == "string" ? i : i + "", void 0, In), X = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, a, r) => n + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + i[r + 1], i[0]);
  return new ls(t, i, In);
}, Tr = (i, e) => {
  if (Nn) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), a = ti.litNonce;
    a !== void 0 && n.setAttribute("nonce", a), n.textContent = t.cssText, i.appendChild(n);
  }
}, ta = Nn ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return se(t);
})(i) : i;
const { is: Er, defineProperty: Or, getOwnPropertyDescriptor: Nr, getOwnPropertyNames: Ir, getOwnPropertySymbols: qr, getPrototypeOf: Dr } = Object, zi = globalThis, ia = zi.trustedTypes, Pr = ia ? ia.emptyScript : "", jr = zi.reactiveElementPolyfillSupport, At = (i, e) => i, an = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? Pr : null;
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
} }, ds = (i, e) => !Er(i, e), na = { attribute: !0, type: String, converter: an, reflect: !1, useDefault: !1, hasChanged: ds };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), zi.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Qe = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = na) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), a = this.getPropertyDescriptor(e, n, t);
      a !== void 0 && Or(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: a, set: r } = Nr(this.prototype, e) ?? { get() {
      return this[t];
    }, set(s) {
      this[t] = s;
    } };
    return { get: a, set(s) {
      const o = a?.call(this);
      r?.call(this, s), this.requestUpdate(e, o, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? na;
  }
  static _$Ei() {
    if (this.hasOwnProperty(At("elementProperties"))) return;
    const e = Dr(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(At("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(At("properties"))) {
      const t = this.properties, n = [...Ir(t), ...qr(t)];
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
      for (const a of n) t.unshift(ta(a));
    } else e !== void 0 && t.push(ta(e));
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
    return Tr(e, this.constructor.elementStyles), e;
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
      const r = (n.converter?.toAttribute !== void 0 ? n.converter : an).toAttribute(t, n.type);
      this._$Em = e, r == null ? this.removeAttribute(a) : this.setAttribute(a, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, a = n._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const r = n.getPropertyOptions(a), s = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : an;
      this._$Em = a;
      const o = s.fromAttribute(t, r.type);
      this[a] = o ?? this._$Ej?.get(a) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, a = !1, r) {
    if (e !== void 0) {
      const s = this.constructor;
      if (a === !1 && (r = this[e]), n ??= s.getPropertyOptions(e), !((n.hasChanged ?? ds)(r, t) || n.useDefault && n.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(s._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: a, wrapped: r }, s) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, s ?? t ?? this[e]), r !== !0 || s !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), a === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [a, r] of this._$Ep) this[a] = r;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [a, r] of n) {
        const { wrapped: s } = r, o = this[a];
        s !== !0 || this._$AL.has(a) || o === void 0 || this.C(a, void 0, r, o);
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
Qe.elementStyles = [], Qe.shadowRootOptions = { mode: "open" }, Qe[At("elementProperties")] = /* @__PURE__ */ new Map(), Qe[At("finalized")] = /* @__PURE__ */ new Map(), jr?.({ ReactiveElement: Qe }), (zi.reactiveElementVersions ??= []).push("2.1.2");
const qn = globalThis, aa = (i) => i, ri = qn.trustedTypes, sa = ri ? ri.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, us = "$lit$", Ne = `lit$${Math.random().toFixed(9).slice(2)}$`, hs = "?" + Ne, Rr = `<${hs}>`, Ue = document, Ot = () => Ue.createComment(""), Nt = (i) => i === null || typeof i != "object" && typeof i != "function", Dn = Array.isArray, Fr = (i) => Dn(i) || typeof i?.[Symbol.iterator] == "function", ji = `[ 	
\f\r]`, vt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ra = /-->/g, oa = />/g, De = RegExp(`>|${ji}(?:([^\\s"'>=/]+)(${ji}*=${ji}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ca = /'/g, la = /"/g, ps = /^(?:script|style|textarea|title)$/i, ms = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), h = ms(1), st = ms(2), re = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), da = /* @__PURE__ */ new WeakMap(), Fe = Ue.createTreeWalker(Ue, 129);
function gs(i, e) {
  if (!Dn(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return sa !== void 0 ? sa.createHTML(e) : e;
}
const Lr = (i, e) => {
  const t = i.length - 1, n = [];
  let a, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", s = vt;
  for (let o = 0; o < t; o++) {
    const c = i[o];
    let l, d, u = -1, p = 0;
    for (; p < c.length && (s.lastIndex = p, d = s.exec(c), d !== null); ) p = s.lastIndex, s === vt ? d[1] === "!--" ? s = ra : d[1] !== void 0 ? s = oa : d[2] !== void 0 ? (ps.test(d[2]) && (a = RegExp("</" + d[2], "g")), s = De) : d[3] !== void 0 && (s = De) : s === De ? d[0] === ">" ? (s = a ?? vt, u = -1) : d[1] === void 0 ? u = -2 : (u = s.lastIndex - d[2].length, l = d[1], s = d[3] === void 0 ? De : d[3] === '"' ? la : ca) : s === la || s === ca ? s = De : s === ra || s === oa ? s = vt : (s = De, a = void 0);
    const m = s === De && i[o + 1].startsWith("/>") ? " " : "";
    r += s === vt ? c + Rr : u >= 0 ? (n.push(l), c.slice(0, u) + us + c.slice(u) + Ne + m) : c + Ne + (u === -2 ? o : m);
  }
  return [gs(i, r + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class It {
  constructor({ strings: e, _$litType$: t }, n) {
    let a;
    this.parts = [];
    let r = 0, s = 0;
    const o = e.length - 1, c = this.parts, [l, d] = Lr(e, t);
    if (this.el = It.createElement(l, n), Fe.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (a = Fe.nextNode()) !== null && c.length < o; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const u of a.getAttributeNames()) if (u.endsWith(us)) {
          const p = d[s++], m = a.getAttribute(u).split(Ne), v = /([.?@])?(.*)/.exec(p);
          c.push({ type: 1, index: r, name: v[2], strings: m, ctor: v[1] === "." ? Ur : v[1] === "?" ? Br : v[1] === "@" ? Wr : Mi }), a.removeAttribute(u);
        } else u.startsWith(Ne) && (c.push({ type: 6, index: r }), a.removeAttribute(u));
        if (ps.test(a.tagName)) {
          const u = a.textContent.split(Ne), p = u.length - 1;
          if (p > 0) {
            a.textContent = ri ? ri.emptyScript : "";
            for (let m = 0; m < p; m++) a.append(u[m], Ot()), Fe.nextNode(), c.push({ type: 2, index: ++r });
            a.append(u[p], Ot());
          }
        }
      } else if (a.nodeType === 8) if (a.data === hs) c.push({ type: 2, index: r });
      else {
        let u = -1;
        for (; (u = a.data.indexOf(Ne, u + 1)) !== -1; ) c.push({ type: 7, index: r }), u += Ne.length - 1;
      }
      r++;
    }
  }
  static createElement(e, t) {
    const n = Ue.createElement("template");
    return n.innerHTML = e, n;
  }
}
function dt(i, e, t = i, n) {
  if (e === re) return e;
  let a = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const r = Nt(e) ? void 0 : e._$litDirective$;
  return a?.constructor !== r && (a?._$AO?.(!1), r === void 0 ? a = void 0 : (a = new r(i), a._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = a : t._$Cl = a), a !== void 0 && (e = dt(i, a._$AS(i, e.values), a, n)), e;
}
class Hr {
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
    const { el: { content: t }, parts: n } = this._$AD, a = (e?.creationScope ?? Ue).importNode(t, !0);
    Fe.currentNode = a;
    let r = Fe.nextNode(), s = 0, o = 0, c = n[0];
    for (; c !== void 0; ) {
      if (s === c.index) {
        let l;
        c.type === 2 ? l = new mt(r, r.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(r, c.name, c.strings, this, e) : c.type === 6 && (l = new Vr(r, this, e)), this._$AV.push(l), c = n[++o];
      }
      s !== c?.index && (r = Fe.nextNode(), s++);
    }
    return Fe.currentNode = Ue, a;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class mt {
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
    e = dt(this, e, t), Nt(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== re && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Fr(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && Nt(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Ue.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, a = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = It.createElement(gs(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === a) this._$AH.p(t);
    else {
      const r = new Hr(a, this), s = r.u(this.options);
      r.p(t), this.T(s), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = da.get(e.strings);
    return t === void 0 && da.set(e.strings, t = new It(e)), t;
  }
  k(e) {
    Dn(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, a = 0;
    for (const r of e) a === t.length ? t.push(n = new mt(this.O(Ot()), this.O(Ot()), this, this.options)) : n = t[a], n._$AI(r), a++;
    a < t.length && (this._$AR(n && n._$AB.nextSibling, a), t.length = a);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = aa(e).nextSibling;
      aa(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Mi {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, a, r) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = a, this.options = r, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = g;
  }
  _$AI(e, t = this, n, a) {
    const r = this.strings;
    let s = !1;
    if (r === void 0) e = dt(this, e, t, 0), s = !Nt(e) || e !== this._$AH && e !== re, s && (this._$AH = e);
    else {
      const o = e;
      let c, l;
      for (e = r[0], c = 0; c < r.length - 1; c++) l = dt(this, o[n + c], t, c), l === re && (l = this._$AH[c]), s ||= !Nt(l) || l !== this._$AH[c], l === g ? e = g : e !== g && (e += (l ?? "") + r[c + 1]), this._$AH[c] = l;
    }
    s && !a && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ur extends Mi {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class Br extends Mi {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class Wr extends Mi {
  constructor(e, t, n, a, r) {
    super(e, t, n, a, r), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = dt(this, e, t, 0) ?? g) === re) return;
    const n = this._$AH, a = e === g && n !== g || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, r = e !== g && (n === g || a);
    a && this.element.removeEventListener(this.name, this, n), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Vr {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    dt(this, e);
  }
}
const Gr = { I: mt }, Zr = qn.litHtmlPolyfillSupport;
Zr?.(It, mt), (qn.litHtmlVersions ??= []).push("3.3.3");
const Jr = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let a = n._$litPart$;
  if (a === void 0) {
    const r = t?.renderBefore ?? null;
    n._$litPart$ = a = new mt(e.insertBefore(Ot(), r), r, void 0, t ?? {});
  }
  return a._$AI(i), a;
};
const Pn = globalThis;
let pe = class extends Qe {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Jr(t, this.renderRoot, this.renderOptions);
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
pe._$litElement$ = !0, pe.finalized = !0, Pn.litElementHydrateSupport?.({ LitElement: pe });
const Kr = Pn.litElementPolyfillSupport;
Kr?.({ LitElement: pe });
(Pn.litElementVersions ??= []).push("4.2.2");
const Pe = (i) => i ?? g;
const Ee = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Si = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Ci = class {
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
const fs = "important", Yr = " !" + fs, H = Si(class extends Ci {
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
      const a = e[n];
      if (a != null) {
        this.ft.add(n);
        const r = typeof a == "string" && a.endsWith(Yr);
        n.includes("-") || r ? t.setProperty(n, r ? a.slice(0, -11) : a, r ? fs : "") : t[n] = a;
      }
    }
    return re;
  }
});
const { I: Xr } = Gr, ua = (i) => i, Qr = (i) => i.strings === void 0, ha = () => document.createComment(""), yt = (i, e, t) => {
  const n = i._$AA.parentNode, a = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const r = n.insertBefore(ha(), a), s = n.insertBefore(ha(), a);
    t = new Xr(r, s, i, i.options);
  } else {
    const r = t._$AB.nextSibling, s = t._$AM, o = s !== i;
    if (o) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== s._$AU && t._$AP(c);
    }
    if (r !== a || o) {
      let c = t._$AA;
      for (; c !== r; ) {
        const l = ua(c).nextSibling;
        ua(n).insertBefore(c, a), c = l;
      }
    }
  }
  return t;
}, je = (i, e, t = i) => (i._$AI(e, t), i), eo = {}, jn = (i, e = eo) => i._$AH = e, to = (i) => i._$AH, Ri = (i) => {
  i._$AR(), i._$AA.remove();
};
const J = Si(class extends Ci {
  constructor(i) {
    if (super(i), i.type !== Ee.PROPERTY && i.type !== Ee.ATTRIBUTE && i.type !== Ee.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Qr(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === re || e === g) return e;
    const t = i.element, n = i.name;
    if (i.type === Ee.PROPERTY) {
      if (e === t[n]) return re;
    } else if (i.type === Ee.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return re;
    } else if (i.type === Ee.ATTRIBUTE && t.getAttribute(n) === e + "") return re;
    return jn(i), e;
  }
});
function Ve(i) {
  if (!(typeof i != "number" || !Number.isFinite(i)))
    return Math.min(100, Math.max(0, i));
}
function io(i, e, t = 100) {
  const n = Ve(i), a = n ?? t;
  return h`
    <label>Opacité du fond
      <input type="range" min="0" max="100" step="1" aria-label="Opacité du fond"
        aria-valuetext=${`${a} %`} .value=${J(String(a))}
        @input=${(r) => e(r.currentTarget.valueAsNumber)}>
      <output>${a} %</output>
    </label>
    ${n === void 0 ? g : h`
      <button type="button" @click=${() => e(void 0)}>Reprendre l’opacité d’origine</button>
    `}
  `;
}
const bs = 20;
function Ti(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.min(bs, Math.max(0, i)) : 0;
}
function Ei(i, e, t = 100) {
  const n = Ti(i.background_blur);
  return h`<div class="noctis-appearance">
    ${t === null ? g : io(i.background_opacity, (a) => e("background_opacity", a), t)}
    <label>Flou d’arrière-plan
      <input type="range" min="0" max=${bs} step="1" aria-label="Flou d’arrière-plan"
        aria-valuetext=${n === 0 ? "Désactivé" : `${n} px`} .value=${J(String(n))}
        @input=${(a) => e("background_blur", a.currentTarget.valueAsNumber)}>
      <output>${n === 0 ? "Désactivé" : `${n} px`}</output>
    </label>
  </div>`;
}
function O(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function T(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function zt(i, e) {
  const t = T(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Oi(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
function Be(i, e) {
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
function Lt(i, e, t, n, a, r) {
  return h`<ha-selector data-field=${e} .hass=${i} .label=${t} .selector=${n} .value=${a}
    .required=${!1} @value-changed=${(s) => {
    s.stopPropagation(), r(s.detail.value);
  }}></ha-selector>`;
}
const vs = {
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
function ys(i) {
  return !i || i.state === "unavailable" || i.state === "unknown";
}
function $s(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
function pa(i, e) {
  const t = T(i?.entities, e.entity_id), n = t?.area_id ?? T(i?.devices, t?.device_id)?.area_id, a = T(i?.areas, n)?.name;
  return /(?:^|[^a-z])(?:exterieur|outdoor|dehors|outside|jardin|terrasse)(?:$|[^a-z])/.test(
    $s(`${a ?? ""} ${e.entity_id} ${e.attributes.friendly_name ?? ""}`)
  );
}
function no(i) {
  const e = i.attributes.options;
  return Array.isArray(e) && ["green", "yellow", "orange", "red"].every((t) => e.includes(t)) || Object.keys(i.attributes).some((t) => /^(?:vent violent|pluie.inondation|vagues.submersion|neige.verglas)$/.test($s(t)));
}
function ao(i, e, t) {
  const n = vs[i];
  if (!e.entity_id.startsWith(`${n.domain}.`)) return !1;
  const a = T(t?.entities, e.entity_id);
  return a?.hidden ? !1 : i === "rain" ? Object.hasOwn(e.attributes, "forecast_time_ref") || Object.hasOwn(e.attributes, "1_hour_forecast") || e.entity_id.endsWith("_next_rain") || a?.translation_key === "next_rain" : i === "vigilance" ? no(e) || a?.translation_key === "weather_alert" : "device_class" in n && n.device_class !== (e.attributes.device_class ?? a?.device_class) || "device_class" in n && (a?.entity_category || !a && !e.attributes.friendly_name) ? !1 : i === "outdoor" ? pa(t, e) : i === "temperature" || i === "humidity" ? !pa(t, e) : !0;
}
function ws(i, e) {
  return Object.values(i?.states ?? {}).flatMap((t) => t && ao(e, t, i) ? [t.entity_id] : []);
}
function oi(i) {
  return typeof i == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(i.trim()) ? i.trim() : void 0;
}
function Rn(i, e, t, n) {
  const a = oi(e[t]);
  if (a || e.automatic_sources === !1) return a;
  const r = ws(i, n);
  return r.length === 1 ? r[0] : void 0;
}
function xs(i, e, t, n = ys) {
  const a = t.flatMap(({ field: r, role: s, label: o }) => {
    if (oi(e[r])) return [];
    const c = Rn(i, e, r, s);
    if (!c) return [];
    const l = T(i?.states, c);
    return [{ label: o, name: l?.attributes.friendly_name ?? c, unavailable: n(l) }];
  });
  return a.length ? h`<div class="noctis-source">
    <strong>Détections de la configuration essentielle</strong>
    ${a.map(({ label: r, name: s, unavailable: o }) => h`<small>${r} · ${s}${o ? " · indisponible" : ""}</small>`)}
  </div>` : g;
}
function sn(i, e, t, n, a, r, s, o = ys) {
  const c = vs[n], l = oi(e[t]), d = ws(i, n), u = l ?? (e.automatic_sources !== !1 && d.length === 1 ? d[0] : void 0), p = [c.domain], m = ["outdoor", "temperature", "humidity", "power"].includes(n) ? [...p, "number", "input_number"] : [...p];
  l && m.push(l.split(".")[0]);
  const v = r ? { filter: [{ domain: [...new Set(m)] }] } : i?.states ? { include_entities: [.../* @__PURE__ */ new Set([...d, ...l ? [l] : []])] } : { filter: [c] }, f = T(i?.states, u), y = u && i?.states && o(f);
  return h`<div class="noctis-source">
    ${Lt(i, t, a, { entity: v }, l, (z) => s(oi(z)))}
    ${!l && u ? h`<small data-auto-source=${t}>Détecté automatiquement ·
      ${f?.attributes.friendly_name ?? u}</small>` : g}
    ${y ? h`<small>Source indisponible · ${u}</small>` : g}
    ${!l && e.automatic_sources !== !1 && d.length > 1 ? h`<small>Plusieurs sources possibles. Choisissez une entité.</small>` : g}
  </div>`;
}
function _s(i, e, t, n) {
  return h`<label class="source-option"><input type="checkbox" .checked=${i.automatic_sources !== !1}
      @change=${(a) => t(a.currentTarget.checked)}> Détecter automatiquement les sources</label>
    <label class="source-option"><input type="checkbox" .checked=${e}
      @change=${(a) => n(a.currentTarget.checked)}> Afficher les sources atypiques</label>`;
}
const ma = /* @__PURE__ */ new WeakMap();
function so(i) {
  return i !== void 0 && typeof i.subscribeMessage == "function";
}
function ro(i, e, t, n) {
  let a = ma.get(i);
  a || (a = /* @__PURE__ */ new Map(), ma.set(i, a));
  const r = `${t}:${e}`;
  let s = a.get(r);
  if (!s) {
    let o = function(k) {
      d && (y.forecast = k, c.forEach((x) => x(k)));
    };
    const c = /* @__PURE__ */ new Set();
    let l, d = !0, u = !1;
    async function p(k) {
      try {
        await k?.();
      } catch {
      }
    }
    const m = () => o(void 0), v = () => {
      u && z();
    }, y = { listeners: c, close: () => {
      d = !1, c.clear(), i.removeEventListener?.("ready", v), i.removeEventListener?.("disconnected", m), p(l);
    } };
    async function z() {
      u = !1;
      try {
        const k = await i.subscribeMessage((x) => {
          O(x) && x.type === t && o(Array.isArray(x.forecast) ? x.forecast : void 0);
        }, { type: "weather/subscribe_forecast", entity_id: e, forecast_type: t });
        d ? l = k : await p(k);
      } catch {
        u = !0, o(void 0);
      }
    }
    i.addEventListener?.("ready", v), i.addEventListener?.("disconnected", m), a.set(r, y), s = y, z();
  }
  return s.listeners.add(n), n(s.forecast), () => {
    s.listeners.delete(n), !s.listeners.size && a.get(r) === s && (a.delete(r), s.close());
  };
}
const oo = "M6 17a4 4 0 0 1-.7-8A5.2 5.2 0 0 1 15 8a4.5 4.5 0 1 1 2.5 9Z", ga = "M7 17a3 3 0 0 1 0-6 4.5 4.5 0 0 1 8-1 3.6 3.6 0 1 1 1.5 7Z", $t = "M5 14a4 4 0 0 1 .5-8A5 5 0 0 1 15 5a4.5 4.5 0 0 1 3 9", co = "M20 15.5A8.6 8.6 0 0 1 8.5 4 8.8 8.8 0 1 0 20 15.5Z", lo = "M12 13l-4 5h4l-1 4 5-6h-4Z", uo = "M2 8c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 16c3-4 5 4 8 0s5 4 8 0 4 0 4 0", fa = {
  sunny: "M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5",
  partlycloudy: ga + "M4 10a3.5 3.5 0 0 1 5.5-4M7 1.5v2M2 4l1.5 1.5M1 8h1.5M11 4l1.5-1.5",
  cloudy: oo,
  rainy: $t + "M7 16l-2 4M12 16l-2 4M17 16l-2 4",
  lightning: $t + lo,
  snowy: $t + "M7 17v4m-2-2h4m8-3v4m-2-2h4m-7 2v3m-1.5-1.5h3",
  fog: $t + "M3 16h18M4 19h16M8 22h8",
  "clear-night": co,
  "cloudy-night": ga + "M8 4C8 6 9 7 11 8M8 4C5 4 3 7 4 10",
  wind: "M2 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h18a2 2 0 1 1-2 2M2 16h9a2 2 0 1 1-2 2",
  "rain-wind": $t + "M7 16l-2 3M12 16l-2 3M17 16l-2 3M21 19l-2 2",
  flood: "m5 10 7-6 7 6m-2-1v6m-10 0V9m3 6v-4h4v4M3 17q2-2 4 0t4 0 4 0 4 0 3 0m-19 3q2-2 4 0t4 0 4 0 4 0 3 0",
  cold: "M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3m-6 16 3-3 3 3m-11-8 4-1-1-4m13 5-4 1 1 4m-13-5 4 1-1 4m13-5-4-1 1-4",
  waves: uo,
  "vigilance-clear": "M12 2c3 2 6 3 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5c2 0 5-1 8-3Zm-4 10 3 3 5-6",
  vigilance: "M10.7 4.1a1.5 1.5 0 0 1 2.6 0l8 14a1.5 1.5 0 0 1-1.3 2.2H4a1.5 1.5 0 0 1-1.3-2.2ZM12 9v4m0 3h.01"
};
function wt(i, e) {
  const t = i ? fa[i] ?? fa[i.replace(/-night$/, "")] : void 0;
  return t ? e ? st`<svg viewBox="0 0 24 24" role="img" aria-label=${e}><path d=${t} /></svg>` : st`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${t} /></svg>` : st`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12h8" /></svg>`;
}
const ci = {
  green: "Vigilance verte",
  yellow: "Vigilance jaune",
  orange: "Vigilance orange",
  red: "Vigilance rouge"
}, li = { green: 1, yellow: 2, orange: 3, red: 4 };
function di(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();
}
function qt(i) {
  if (typeof i != "string" && typeof i != "number") return;
  switch (di(String(i)).replace(/^(?:niveau(?: de)? )?(?:vigilance |alerte )?/, "")) {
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
const ks = [
  { icon: "wind", label: "Vent violent", names: ["vent violent", "vent"] },
  { icon: "rain-wind", label: "Pluie-inondation", names: ["pluie inondation", "pluie"] },
  { icon: "lightning", label: "Orages", names: ["orages", "orage"] },
  { icon: "flood", label: "Inondation", names: ["inondation", "inondations", "crues"] },
  { icon: "snowy", label: "Neige-verglas", names: ["neige verglas", "neige"] },
  { icon: "cold", label: "Grand-froid", names: ["grand froid"] },
  { icon: "waves", label: "Vagues-submersion", names: ["vagues submersion", "vague submersion", "vagues-submersion marine"] }
];
function ho(i) {
  const e = new Map(Object.entries(i ?? {}).map(([t, n]) => [di(t), n]));
  return ks.map(({ names: t }) => t.map((n) => qt(e.get(di(n)))).find((n) => n !== void 0));
}
const Ni = {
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
function As(i) {
  return typeof i == "string" && Object.hasOwn(Ni, i);
}
const po = ["sunny", "partlycloudy", "cloudy", "rainy", "lightning", "snowy", "fog"];
function mo(i) {
  return i === "clear-night" ? "sunny" : i.replace(/-night$/, "");
}
function go(i, e, t) {
  return t !== void 0 && t >= -90 && t <= 90 ? 0.44 + Math.max(0, Math.min(1, (t + 16) / 30)) * 0.56 : e === "below_horizon" || i?.endsWith("-night") ? 0.48 : e === "above_horizon" ? 1 : 0.88;
}
const ba = {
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
function va(i, e = !1) {
  if (typeof i != "string" || !Object.hasOwn(ba, i)) return;
  const { scene: t, name: n } = ba[i];
  return {
    scene: e && fo[t] || t,
    family: mo(t),
    name: e && i === "sunny" ? Ni["clear-night"] : n
  };
}
function rn(i) {
  if (typeof i != "string") return;
  const e = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.exec(i);
  if (!e) return;
  const t = Date.parse(i), [, n, a, r] = e, s = Date.parse(`${n}-${a}-${r}T00:00:00Z`);
  if (!(!Number.isFinite(t) || !Number.isFinite(s) || new Date(s).getUTCDate() !== Number(r)))
    return t;
}
function Te(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
const ya = {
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
function bo(i, e) {
  const t = Te(i);
  if (t === void 0 || typeof e != "string") return;
  const n = e.trim(), a = Object.hasOwn(ya, n) ? t * ya[n] : void 0;
  return Number.isFinite(a) ? a : void 0;
}
function $a(i) {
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
function vo(i, e, t, n) {
  const a = n.format(t), r = /* @__PURE__ */ new Set();
  return (i ?? []).flatMap((o) => {
    if (!O(o)) return [];
    const c = rn(o.datetime);
    return c === void 0 ? [] : [{ timestamp: c, item: o }];
  }).sort((o, c) => o.timestamp - c.timestamp).filter(({ timestamp: o }) => {
    const c = e === "daily" ? n.format(o) : o;
    return (e === "daily" ? String(c) < a : o < t) || r.has(c) ? !1 : (r.add(c), !0);
  }).slice(0, e === "daily" ? 7 : 5);
}
const wa = 6e4, xt = 60, xa = [0, 5, 10, 15, 20, 25, 35, 45, 55], Fi = { 0: "Temps sec", 1: "Pluie faible", 2: "Pluie modérée", 3: "Pluie forte" };
function yo(i) {
  if (typeof i == "string")
    switch (di(i)) {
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
function zs(i, e, t) {
  const n = (w) => ({ status: w, intervals: [{ start: 0, end: xt }] });
  if (i === void 0 || i === "unavailable") return n("unavailable");
  const a = rn(i), r = a === void 0 ? -1 : (a - t) / wa, s = r >= 0 && r < xt ? { minutes: Math.ceil(r) } : void 0, o = () => s ? { ...n("partial"), next: s } : n("unavailable");
  if (!O(e)) return o();
  const c = rn(e.forecast_time_ref);
  if (c === void 0) return o();
  const l = (t - c) / wa;
  if (l < -10) return o();
  if (l >= xt) return n("expired");
  const d = e["1_hour_forecast"];
  if (!O(d)) return o();
  const u = /* @__PURE__ */ new Map();
  for (const [w, b] of Object.entries(d)) {
    const A = /^(\d{1,2})\s+min$/.exec(w.trim());
    A && Number(A[1]) < xt && u.set(Number(A[1]), yo(b));
  }
  const p = [...u.keys()].sort((w, b) => w - b), m = p.every((w) => xa.includes(w)) ? xa : [.../* @__PURE__ */ new Set([0, ...p])], v = m.flatMap((w, b) => {
    const A = m[b + 1] ?? xt, $ = u.get(w);
    return $ === void 0 || A - w <= 10 ? [{ start: w, end: A, level: $ }] : [{ start: w, end: w + 10, level: $ }, { start: w + 10, end: A }];
  }), f = v.filter((w) => w.end > l), y = f.some((w) => w.level !== void 0), z = f.some((w) => w.level === void 0), k = f.find((w) => w.level !== void 0 && w.level > 0), x = k?.level ? { level: k.level, minutes: Math.max(0, Math.ceil(k.start - l)) } : z ? s : void 0;
  return {
    status: z ? y || x ? "partial" : "unavailable" : x ? "rain" : "dry",
    intervals: v,
    reference: c,
    elapsed: l,
    next: x
  };
}
const $o = X`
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
`, Ke = 6e4, wo = [10, 20, 30, 40, 50], xo = { daily: 1, hourly: 2 }, Vt = (i) => `${100 * i / 60}%`, _o = [...kt.today, ...kt.rain];
function _a(i) {
  const e = `noctis-weather-${i}.webp`;
  return new URL(e, import.meta.url).href;
}
function ka(i, e) {
  const t = i?.attributes[e];
  return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
class Fn extends pe {
  static styles = $o;
  static getConfigElement() {
    return document.createElement(tn);
  }
  config = {};
  homeAssistant;
  formats = $a();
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
    t !== this.localeKey && (this.formats = $a(e), this.localeKey = t), this.syncForecast(), this.requestUpdate();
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
    const e = this.kind === "rain" ? this.source("rain_entity")?.attributes.forecast_time_ref : void 0, t = typeof e == "string" ? Date.parse(e) : 0, n = Number.isFinite(t) ? t % Ke : 0;
    this.timer = window.setTimeout(this.refresh, Ke - (Date.now() - n) % Ke);
  };
  get testMode() {
    return this.kind === "today" && this.config.weather_test === !0;
  }
  source(e) {
    const t = _o.find((n) => n.field === e)?.role;
    return t ? T(this.homeAssistant?.states, Rn(this.homeAssistant, this.config, e, t)) : void 0;
  }
  clearForecast() {
    this.subscription?.release(), this.subscription = void 0, this.forecast = void 0;
  }
  syncForecast() {
    if (!this.isConnected || this.kind === "rain") return;
    const e = this.kind === "today" ? "hourly" : "daily", t = this.source("weather_entity"), n = this.homeAssistant?.connection, a = Te(t?.attributes.supported_features) ?? 0;
    if (this.testMode || !t || !(a & xo[e]) || !so(n)) {
      this.clearForecast();
      return;
    }
    if (this.subscription?.connection === n && this.subscription.entity === t.entity_id || (this.clearForecast(), this.homeAssistant?.connected === !1)) return;
    const r = ro(n, t.entity_id, e, (s) => {
      this.forecast = s, this.requestUpdate();
    });
    this.subscription = { entity: t.entity_id, connection: n, release: r };
  }
  action(e, t, n, a, r) {
    return n ? h`<button type="button" class=${t} aria-label=${Pe(a)}
      title=${Pe(a)} data-level=${Pe(r)} @click=${() => Be(this, n.entity_id)}>${e}</button>` : h`<span class=${t} title=${Pe(a)} data-level=${Pe(r)}>${e}</span>`;
  }
  heading(e, t, n) {
    return h`<h2>${this.action(
      h`${t ? wt(t) : g}
      <span>${e}</span>`,
      "heading",
      n
    )}</h2>`;
  }
  reading(e, t, n, a, r) {
    const s = t === void 0 ? "—" : this.formats.number.format(t), o = t === void 0 ? "Indisponible" : `${s} ${n ?? ""}`.trim(), c = h`<strong class="reading-value"><span>${s}</span>
      ${t !== void 0 && n ? h`<span class="reading-unit">${n}</span>` : g}</strong>`, l = h`<small>${e}</small>`;
    return this.action(
      a === "provider-reading" ? h`${l}${c}` : h`${c}${l}`,
      a,
      r,
      `${e} · ${o}`
    );
  }
  compactTemperature(e, t) {
    const n = Te(e);
    if (n === void 0) return "—";
    const a = !t || t.startsWith("°") ? "°" : t;
    return `${this.formats.number.format(n)}${a}`;
  }
  forecastStrip(e, t, n, a) {
    const r = e === "daily", s = r ? this.formats.weekday : this.formats.hour, o = r ? "Prévisions journalières" : "Prévisions horaires", c = !r || this.config.show_condition !== !1, l = !r || this.config.show_high !== !1, d = r && this.config.show_low !== !1, u = G(t) && this.homeAssistant?.connected !== !1 ? this.forecast : void 0, p = [
      { condition: "rainy", temperature: 12.7 },
      { condition: "rainy", temperature: 12.8 },
      { condition: "cloudy", temperature: 12.5 },
      { condition: "rainy", temperature: 12.1 },
      { condition: "partlycloudy", temperature: 11.6 }
    ].map((v, f) => ({ ...v, datetime: new Date((Math.floor(a / (60 * Ke)) + f + 1) * 60 * Ke).toISOString() })), m = vo(this.testMode ? p : u, e, a, this.formats.dateKey).slice(0, r ? cs(this.config.forecast_days) : 5);
    return m.length ? h`<ol class=${r ? "days" : "hours"} aria-label=${o} style=${H({
      "--forecast-count": String(r ? m.length : 5)
    })}>
      ${m.map(({ timestamp: v, item: f }) => {
      const y = va(f.condition, f.is_daytime === !1), z = s.format(v), k = this.compactTemperature(f.temperature, n), x = this.compactTemperature(f.templow, n), w = r ? this.formats.date.format(v) : z, b = Te(f.temperature), A = Te(f.templow), $ = [
        w,
        c ? y?.name : void 0,
        l && b !== void 0 ? `${r ? "Maximum " : ""}${this.formats.number.format(b)} ${n ?? ""}`.trim() : void 0,
        d && A !== void 0 ? `Minimum ${this.formats.number.format(A)} ${n ?? ""}`.trim() : void 0
      ].filter(Boolean).join(" · ");
      return h`<li>${this.action(
        h`<time datetime=${String(f.datetime)}>${z}</time>
          ${c ? wt(y?.scene, y?.name) : g}
          ${l ? h`<strong class="forecast-high">${k}</strong>` : g}
          ${d ? h`<small class="forecast-low">${x}</small>` : g}`,
        "forecast-cell",
        this.testMode ? void 0 : t,
        $
      )}</li>`;
    })}
    </ol>` : h`<p class="status">${o} indisponibles</p>`;
  }
  vigilance(e) {
    const t = this.config.test_vigilance, n = this.testMode ? t === "missing" ? void 0 : qt(t) ?? "orange" : qt(e?.state), a = ["green", "yellow", n, "green", "yellow", void 0, "green"], r = this.testMode ? a.map((c) => c && n && li[c] <= li[n] ? c : n && c ? n : void 0) : ho(e?.state === "unavailable" ? void 0 : e?.attributes), s = n ? ci[n] : "Vigilance indisponible", o = (c) => c ? ci[c].split(" ")[1] : "niveau indisponible";
    return h`<div class="vigilance">
      ${this.action(
      h`${wt(n === "green" ? "vigilance-clear" : "vigilance")}<span>${s}</span>`,
      "vigilance-status",
      e,
      void 0,
      n
    )}
      <ul class="phenomena" aria-label="Phénomènes de vigilance">
        ${ks.map(({ icon: c, label: l }, d) => {
      const u = r[d];
      return h`<li>${this.action(
        h`${wt(c, e ? void 0 : l)}`,
        "phenomenon",
        e,
        `${l} · ${o(u)}`,
        u ?? "missing"
      )}</li>`;
    })}
      </ul>
    </div>`;
  }
  renderToday(e, t, n, a, r) {
    const s = this.testMode ? void 0 : this.source("outdoor_temperature_entity"), o = G(e) ? e?.attributes : void 0, c = this.testMode ? 1027.4 : bo(o?.pressure, o?.pressure_unit), l = this.testMode && t ? Ni[t] : n ?? "Conditions indisponibles";
    return h`
      <header class="today-current">
        <div class="today-group" ?data-missing-condition=${t === void 0}>
          ${this.action(h`${wt(t)}<strong>${l}</strong>`, "condition", e)}
        </div>
        <div class="today-group today-temperatures">
          ${this.reading(
      "Capteur extérieur",
      this.testMode ? 12.4 : Te(G(s)),
      this.testMode ? "°C" : ka(s, "unit_of_measurement"),
      "outdoor-reading",
      s
    )}
          ${this.reading(
      "Météo-France",
      this.testMode ? 12.2 : Te(o?.temperature),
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
      ${this.forecastStrip("hourly", e, a ?? (this.testMode ? "°C" : void 0), r)}
      ${this.vigilance(this.testMode ? void 0 : this.source("vigilance_entity"))}
    `;
  }
  renderRain(e, t) {
    const n = this.source("rain_entity"), a = zs(n?.state, n?.attributes, t), r = a.next, s = {
      dry: "Temps sec",
      rain: "",
      expired: "Prévision périmée",
      partial: "Prévision incomplète",
      unavailable: "Prévision indisponible"
    }[a.status], o = r && `${r.level ? Fi[r.level] : "Pluie prévue"}${r.minutes ? ` dans ${r.minutes} min` : " maintenant"}`, c = a.intervals.map(({ start: p, end: m, level: v }) => `${p}–${m} min : ${v === void 0 ? "données manquantes" : Fi[v]}`).join(", "), l = a.elapsed !== void 0 && a.elapsed >= 0 ? Vt(a.elapsed) : void 0, d = a.reference, u = (p, m, v) => {
      if (v === void 0) return h`<span class=${m} aria-label=${`${p} indisponible`}>—</span>`;
      const f = this.formats.hour.format(v);
      return h`<time class=${m} datetime=${new Date(v).toISOString()} aria-label=${`${p} ${f}`}>${f}</time>`;
    };
    return h`
      <header>${this.heading(e, "rainy", n)}</header>
      <div class="rain-window">
        ${u("Début de la prévision", "rain-start", d)}
        <p class="rain-note" aria-live="polite">${o || s}
          ${o && s ? h`<small> · ${s}</small>` : g}
        </p>
        ${u("Fin de la prévision", "rain-end", d === void 0 ? void 0 : d + 60 * Ke)}
      </div>
      <div class="rain-track" role="img" aria-label=${c}>
        ${a.intervals.map(({ start: p, end: m, level: v }) => h`<span class="rain-segment"
          data-start=${p} data-end=${m} data-level=${v ?? "missing"}
          title=${`${p}–${m} min · ${v === void 0 ? "Données manquantes" : Fi[v]}`}
          style=${H({ "--start": Vt(p), "--end": Vt(m) })}></span>`)}
        ${l ? h`<span class="rain-now" title="Maintenant" style=${H({ "--now": l })}></span>` : g}
      </div>
      ${this.config.show_rain_ticks === !1 ? g : h`
        <div class="rain-ticks" aria-hidden="true">${wo.map((p) => h`<time datetime=${`PT${p}M`}
          style=${H({ "--start": Vt(p) })}>${p}</time>`)}</div>`}
    `;
  }
  render() {
    const { title: e } = _e[this.kind], t = Date.now(), n = this.testMode || this.kind === "rain" ? void 0 : this.source("weather_entity"), a = this.testMode || this.kind === "rain" ? void 0 : this.source("sun_entity"), r = G(a), s = r ? Te(a?.attributes.elevation) : void 0, o = va(G(n), r === "below_horizon"), c = this.testMode ? As(this.config.test_scene) ? this.config.test_scene : "rainy" : o?.scene, l = ka(n, "temperature_unit") ?? this.homeAssistant?.config?.unit_system?.temperature;
    if (this.kind === "today") return h`
      <ha-card class="today" data-scene=${Pe(c)} data-background="none"
        data-light-text=${this.homeAssistant?.themes?.darkMode !== !1}>
        <div class="content" role="group" aria-label=${e}>${this.renderToday(n, c, o?.name, l, t)}</div>
      </ha-card>`;
    const d = this.kind === "rain" ? this.renderRain(e, t) : h`
      ${this.heading(e, void 0, n)}
      ${this.forecastStrip("daily", n, l, t)}
    `, u = Ve(this.config.background_opacity) ?? 100, p = Ti(this.config.background_blur), m = nn(this.config.weather_background), v = m === "illustrated";
    return h`<ha-card class=${this.kind} data-scene=${Pe(c)} data-background=${m}
      data-light-text=${v && u >= 64 || this.homeAssistant?.themes?.darkMode !== !1}
      style=${H({
      "--weather-opacity": String(u / 100),
      "--weather-blur": p ? `${p}px` : void 0,
      "--weather-light": String(this.kind === "rain" ? 1 : go(c, r, s))
    })}>
      ${p ? h`<div class="weather-filter" aria-hidden="true"></div>` : g}
      ${m === "none" ? g : h`<div class="weather-backdrop" aria-hidden="true">
        ${v ? h`<div class="weather-art">${this.kind === "rain" ? h`<img alt="" src=${_a("rain-leaves")} data-active>` : po.map((f) => h`<img alt="" decoding="async" src=${_a(f)} ?data-active=${f === o?.family}>`)}</div>
          <div class="weather-veil"></div>` : g}
      </div>`}
      <div class="content" role="group" aria-label=${e}>${d}</div>
    </ha-card>`;
  }
}
class ko extends Fn {
  kind = "today";
  static getStubConfig() {
    return { type: `custom:${_e.today.tag}` };
  }
}
class Ao extends Fn {
  kind = "rain";
  static getStubConfig() {
    return { type: `custom:${_e.rain.tag}` };
  }
}
class zo extends Fn {
  kind = "week";
  static getStubConfig() {
    return { type: `custom:${_e.week.tag}` };
  }
}
const ut = Si(class extends Ci {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (jn(i), this.key = e), t;
  }
}), Li = {
  sources: ["Appareils et capteurs", "Détection, choix manuels et sources alternatives"],
  display: ["À afficher", "Informations, libellés et ordre d’affichage"],
  appearance: ["Apparence", "Fond, décor et couleurs"],
  actions: ["Actions", "Commandes et gestes"],
  advanced: ["Avancé", "Réglages fins et options de test"],
  openings: ["Ouvertures", "Capteurs, ordre et pictogrammes"],
  equipment: ["Éclairage et chauffage", "Appareils, affichage et commandes"]
};
class Ii {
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
  render({ essentials: e, ...t }, n = Object.keys(Li)) {
    const a = this.page, r = a === "home" ? void 0 : t[a];
    return h`<div class="noctis-editor">
      ${a !== "home" && r ? ut(a, h`
        <section class="noctis-editor-page" data-editor-page=${a} aria-labelledby="noctis-page-title">
          <button type="button" class="noctis-editor-back" @click=${() => this.go("home")}>← Accueil</button>
          <h3 id="noctis-page-title">${"fields" in r && r.title ? r.title : Li[a][0]}</h3>
          <div class="noctis-editor-fields">${"fields" in r ? r.fields : r}</div>
        </section>`) : h`
        <section class="noctis-editor-page" data-editor-page="home" aria-labelledby="noctis-page-title">
          <h3 id="noctis-page-title">Configuration essentielle</h3>
          <div class="noctis-editor-fields">${e}</div>
          <h3 id="noctis-editor-detail-title">Réglages détaillés</h3>
          <nav aria-labelledby="noctis-editor-detail-title">
            ${n.map((s) => {
      const o = t[s];
      if (!o) return g;
      const [c, l] = Li[s];
      return h`<button type="button" data-editor-target=${s} aria-labelledby=${`noctis-link-${s}`}
                aria-describedby=${`noctis-summary-${s}`} @click=${() => this.go(s)}>
                <span><strong id=${`noctis-link-${s}`}>${"fields" in o && o.title ? o.title : c}</strong>
                  <small id=${`noctis-summary-${s}`}>${"summary" in o ? o.summary : l}</small></span>
                <span aria-hidden="true">›</span>
              </button>`;
    })}
          </nav>
        </section>`}
    </div>`;
  }
}
const qi = X`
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
`, Mo = { illustrated: "Illustré", solid: "Uni", none: "Sans fond" }, So = { show_condition: "Pictogrammes", show_high: "Températures maximales", show_low: "Températures minimales" };
function Co(i) {
  return zs(i?.state, i?.attributes, Date.now()).status === "unavailable";
}
class To extends pe {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [qi, X`
    label { display: grid; gap: 4px; }
    label.check, label.source-option { display: flex; align-items: baseline; gap: 8px; }
    select { font: inherit; color: var(--primary-text-color); background: var(--card-background-color); padding: 6px; }
  `];
  navigation = new Ii(this);
  atypical = !1;
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Oi(this, n);
  }
  checkbox(e, t, n) {
    return h`<label class="check"><input type="checkbox" data-field=${e} .checked=${n}
      @change=${(a) => this.updateConfig(e, a.currentTarget.checked)}>${t}</label>`;
  }
  render() {
    const e = this.config, t = e && Object.keys(_e).find((d) => e.type === `custom:${_e[d].tag}`);
    if (!e || !t) return g;
    const n = cs(e.forecast_days), a = As(e.test_scene) ? e.test_scene : "rainy", r = qt(e.test_vigilance) ?? (e.test_vigilance === "missing" ? "missing" : "orange"), [s, o] = t === "today" ? [kt.today.slice(0, 2), kt.today.slice(2)] : [kt[t], []], c = t === "rain" ? Co : void 0, l = ({ field: d, label: u, role: p }) => sn(this.hass, e, d, p, u, this.atypical, (m) => this.updateConfig(d, m), c);
    return this.navigation.render({
      essentials: h`${s.map(l)}
        ${t === "week" ? h`
        <label>Nombre de jours <select data-field="forecast_days" @change=${(d) => this.updateConfig("forecast_days", Number(d.currentTarget.value))}>
          ${[1, 2, 3, 4, 5, 6, 7].map((d) => h`<option value=${d} ?selected=${d === n}>${d}</option>`)}
        </select></label>` : g}`,
      sources: { summary: t === "today" ? "Vigilance, soleil et détection" : "Détection et choix atypiques", fields: h`
        ${o.map(l)}
        ${_s(
        e,
        this.atypical,
        (d) => this.updateConfig("automatic_sources", d),
        (d) => {
          this.atypical = d, this.requestUpdate();
        }
      )}
        ${xs(this.hass, e, s, c)}
      ` },
      display: t === "week" ? { summary: "Pictogrammes et températures min./max.", fields: h`
        ${Object.entries(So).map(([d, u]) => this.checkbox(d, u, e[d] !== !1))}
      ` } : t === "rain" ? {
        summary: "Repères de la frise",
        fields: this.checkbox("show_rain_ticks", "Afficher les repères en minutes", e.show_rain_ticks !== !1)
      } : void 0,
      appearance: t === "today" ? void 0 : { summary: "Fond, opacité et flou", fields: h`
        <label>Fond <select data-field="weather_background" @change=${(d) => this.updateConfig("weather_background", d.currentTarget.value)}>
          ${Object.entries(Mo).map(([d, u]) => h`<option value=${d}
            ?selected=${d === nn(e.weather_background)}>${u}</option>`)}
        </select></label>
        ${Ei(e, (d, u) => this.updateConfig(d, u), nn(e.weather_background) === "none" ? null : 100)}
      ` },
      advanced: t === "today" ? { summary: "Simulation des conditions et de la vigilance", fields: h`
        ${this.checkbox("weather_test", "Mode de test temporaire (données fictives)", e.weather_test === !0)}
        ${e.weather_test === !0 ? h`
          <label>Condition météo de test <select data-field="test_scene" @change=${(d) => this.updateConfig("test_scene", d.currentTarget.value)}>
            ${Object.entries(Ni).map(([d, u]) => h`<option value=${d} ?selected=${d === a}>${u}</option>`)}
          </select></label>
          <label>Vigilance de test <select data-field="test_vigilance" @change=${(d) => this.updateConfig("test_vigilance", d.currentTarget.value)}>
            ${Object.entries({ ...ci, missing: "Indisponible" }).map(([d, u]) => h`<option value=${d}
              ?selected=${d === r}>${u}</option>`)}
          </select></label>
        ` : g}
      ` } : void 0
    });
  }
}
const ht = "noctis-header-card", on = "noctis-header-card-editor";
function cn(i) {
  return i === "yellow" ? "yellow" : "orange";
}
function Eo(i, e) {
  const t = ui(e, i, "weather_alert_entity", "vigilance"), n = G(T(e?.states, t)), a = qt(n), r = cn(i.weather_alert_threshold);
  if (!(!t || !a || li[a] < li[r]))
    return { entity: t, level: a, message: ci[a], icon: "mdi:alert-outline" };
}
const Aa = [
  { key: "temperature_entity", label: "Température intérieure", role: "temperature" },
  { key: "humidity_entity", label: "Humidité intérieure", role: "humidity" },
  { key: "power_entity", label: "Puissance électrique", role: "power" },
  { key: "alarm_entity", label: "Alarme Somfy", role: "alarm" }
];
function ui(i, e, t, n) {
  return Rn(i, { ...e, automatic_sources: e.automatic_sources === !0 }, t, n);
}
const Oo = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function hi(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function ln(i) {
  return typeof i == "string" && /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(i) ? i : void 0;
}
function No(i, e) {
  const t = `${e ?? ""} ${i}`;
  return /courrier|mailbox|(?:^|_)mail(?:_|\s)|lettre/i.test(t) ? "mdi:mailbox-outline" : /lave.linge|s.che.linge|buanderie|washer|dryer|lessive/i.test(t) ? "mdi:washing-machine" : /portail|gate/i.test(t) ? "mdi:gate" : /imprimante|printer/i.test(t) ? "mdi:printer-outline" : "mdi:bell-outline";
}
function Ln(i) {
  const e = O(i) ? i : {}, t = e.entity_id ?? e.entity, n = Array.isArray(t) && t.length === 1 ? t[0] : t, a = typeof n == "string" && n.trim() || void 0;
  if (e.condition === "numeric_state") {
    const o = Object.hasOwn(e, "above") ? "above" : "below", c = e[o];
    return { entity: a, operator: o, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const r = Object.hasOwn(e, "state_not") ? "state_not" : "state", s = e[r];
  return { entity: a, operator: r, value: typeof s == "string" ? s : "" };
}
function Io(i, e) {
  const t = i.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(i, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((u) => Object.hasOwn(i, u)).length !== 1) return !1;
  const { entity: a, operator: r, value: s } = Ln(i);
  if (!s.trim()) return !1;
  const o = T(e?.states, a);
  if (r === "state") return o?.state === s;
  const c = G(o);
  if (c === void 0) return !1;
  if (r === "state_not") return c !== s;
  const l = hi(c), d = hi(s);
  return l === void 0 || d === void 0 ? !1 : r === "above" ? l > d : l < d;
}
function qo(i, e) {
  return Array.isArray(i) ? i.flatMap((t) => {
    if (!O(t) || typeof t.message != "string" || !O(t.condition)) return [];
    const n = t.message.trim();
    return n && Io(t.condition, e) ? [{
      message: n,
      icon: ln(t.icon) ?? No(n, Ln(t.condition).entity)
    }] : [];
  }) : [];
}
function pi(i, e, t, n) {
  const a = Ve(t), r = Ti(n);
  return h`
    <ha-card ?data-background-opacity=${a !== void 0} ?data-background-blur=${r > 0} style=${H({
    "--noctis-background-opacity": a === void 0 ? void 0 : `${a}%`,
    "--noctis-background-blur": r > 0 ? `${r}px` : void 0
  })}>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Hn = X`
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
`, Do = {
  temperature: ["#365a70", "#40624c", "#8b493b"],
  humidity: ["#79552f", "#39695f", "#704986"],
  humidityAccent: "#684977"
}, Po = {
  temperature: ["#a6c1d5", "#a9c5a7", "#e2a594"],
  humidity: ["#d4b68a", "#91c7bc", "#c5a5db"],
  humidityAccent: "#c9acd7"
};
function Un(i) {
  return i ? Do : Po;
}
const mi = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function ii(i, e) {
  const t = i.profile ?? "custom", [, n, a] = mi[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? a] : [n, a];
}
function Ms(i, e) {
  return Un(e)[i];
}
function Ss(i, e, t) {
  const n = ii(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((a) => Number((a * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((a) => Number((a + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function jo(i, e, t, n, a) {
  const r = Number(t), s = Ss(i, e, n);
  if (!(!t.trim() || !Number.isFinite(r) || !s))
    return Ms(e, a)[r < s[0] - 1e-9 ? 0 : r > s[1] + 1e-9 ? 2 : 1];
}
function Ro(i, e, t, n) {
  const a = Ss(i, e, t.unit);
  if (!a) return;
  const [r, s] = a.map((d, u) => d < t.lo - 1e-9 || !u && d <= t.lo + 1e-9 ? 1 : d > t.hi + 1e-9 || u && d >= t.hi - 1e-9 ? 0 : 0.5 - (d - t.middle) / t.range * 0.68), [o, c, l] = Ms(e, n);
  return [{ offset: s, color: l }, { offset: s, color: c }, { offset: r, color: c }, { offset: r, color: o }];
}
const Cs = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Ts = { card: "Toute la carte", indicators: "Derrière les informations" }, Es = { overlay: "Superposées", split: "Haut et bas" }, Os = 40;
function Ns(i, e, t) {
  return i === !1 && (!e || (Ve(t) ?? 100) <= Os);
}
function Fo(i) {
  const { temperature: e, humidityAccent: t } = Un(i);
  return { temperature: e[1], humidity: t };
}
function Lo(i) {
  if (i !== void 0) {
    if (!O(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(Cs, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(mi, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(Ts, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(Es, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function Is(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function qs(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function Ho(i, e, t, n, a) {
  const r = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (d, u, p) => `${(Number(u) * e / 1e3).toFixed(2)} ${(Number(p) * t / 100).toFixed(2)}`), [s, o] = r.slice(r.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: r, x: s, y: o };
  const c = a.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const d of r.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", d);
    const u = c.getTotalLength(), p = Math.min(120, Math.floor(u / 8));
    if (!p) {
      l.push(d);
      continue;
    }
    for (let m = 0; m < p; m++) {
      const v = c.getPointAtLength((m + 0.5) * u / p);
      l.push(qs(v.x, v.y, 1.35));
    }
  }
  return { trace: l.join(""), x: s, y: o };
}
function Uo(i, e, t, n, a, r) {
  const s = n * 36e5, o = t - s, c = [];
  let l = [], d = -1 / 0;
  for (const y of i) {
    if (!O(y) || typeof y.lu != "number" || !Number.isFinite(y.lu)) return "";
    const z = y.lu * 1e3;
    if (z <= d || z > t + 1) return "";
    d = z;
    const k = typeof y.s == "string" && y.s.trim() ? Number(y.s) : NaN;
    if (!Number.isFinite(k) || !O(y.a) || y.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || c.push(l), z <= o && (l.length = 0), l.push([Math.max(o, z), k]);
  }
  l.length && l.at(-1)[1] === a && d < t && l.push([t, a]);
  const u = c.filter((y) => y.length > 1).slice(-48);
  if (!u.length) return "";
  let p = 1 / 0, m = -1 / 0;
  for (const y of u) for (const [, z] of y)
    p = Math.min(p, z), m = Math.max(m, z);
  const v = Math.max(m - p, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  r?.({ middle: (p + m) / 2, range: v, unit: e, lo: p, hi: m });
  const f = Math.floor(144 / u.length);
  return u.map((y) => {
    const z = Math.min(y.length, f), k = Array.from({ length: z }, (b, A) => {
      const [$, M] = y[Math.round(A * (y.length - 1) / (z - 1))], _ = Math.round(($ - o) / s * 1e4) / 10, C = Math.round(500 - (M - (p + m) / 2) / v * 680) / 10;
      return { x: _, y: C };
    }), x = (b) => {
      const A = k[b], $ = k[b + 1];
      return A && $ && A.x < $.x ? ($.y - A.y) / ($.x - A.x) : 0;
    }, w = (b) => {
      const A = x(b - 1), $ = x(b);
      return A * $ > 0 ? Math.sign(A) * Math.min(Math.abs(A), Math.abs($)) : 0;
    };
    return k.map(({ x: b, y: A }, $) => {
      if (!$) return `M${b} ${A}`;
      const M = k[$ - 1], _ = (b - M.x) / 3;
      return `C${(M.x + _).toFixed(2)} ${(M.y + _ * w($ - 1)).toFixed(2)} ${(b - _).toFixed(2)} ${(A - _ * w($)).toFixed(2)} ${b} ${A}`;
    }).join("");
  }).join("");
}
const Di = 6e4, Bo = 120 * Di, gi = 5 * Di, Ds = 5 * Di, dn = 1440 * Di, za = /* @__PURE__ */ new WeakMap();
function Ma(i, e) {
  let t = za.get(i);
  t || za.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function ni(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return O(e) && e.readyState === 1 ? e : void 0;
}
function Sa(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), a = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(a <= i.gap)) {
    i.gap = a, i.reads.clear();
    for (const r of i.listeners) r();
  }
}
function Wo(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const a = [];
  let r = [];
  const s = Math.ceil(i.length / 2048);
  let o = !1, c = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const d = i[l];
    if (!O(d) || typeof d.lu != "number" || !Number.isFinite(d.lu)) return { points: [], baseline: [] };
    const u = d.lu * 1e3;
    if (u <= c || u > t + 1) return { points: [], baseline: [] };
    if (c = u, u <= n) continue;
    O(d.a) && d.a.unit_of_measurement === e && ye(d.s) !== void 0 ? u <= t - gi ? r[0] = d : r.push(d) : (r = [], o = !0), (!l || l % s === 0 || l === i.length - 1) && (a.push(o ? { lu: d.lu } : d), o = !1);
  }
  return { points: a, baseline: r };
}
function Vo(i, e) {
  const { id: t, unit: n, sensor: { reads: a, gap: r } } = i, s = a.get(n), o = s && s.transport === e && s.gap === r && s.expires > Date.now() ? s : void 0, c = o?.end ?? Date.now(), l = i.hours || 2;
  if (o && (!o.started || o.hours >= l))
    return o.hours = Math.max(l, o.hours), o;
  let d = 1 / 0;
  const u = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!p.readers || i.sensor.gap !== r || ni(i.session) !== e)
      return a.get(n) === p && (o && o.expires > Date.now() ? a.set(n, o) : a.delete(n)), { points: [], baseline: [] };
    p.started = !0;
    const m = p.hours * 36e5, v = c - (o?.hours ?? 0) * 36e5, f = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(c - m).toISOString(),
      end_time: new Date(v).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), y = O(f) ? T(f, t) : void 0, z = Wo(Array.isArray(y) ? y : [], n, v, r);
    if (!o) return z;
    const k = await o.entries;
    if (!k.points.length) {
      const A = z.points.filter(($) => O($) && typeof $.lu == "number" && $.lu < v / 1e3);
      return A.length && A.push({ lu: v / 1e3 }), { points: A, baseline: [] };
    }
    const x = k.points[0], w = O(x) && typeof x.lu == "number" ? x.lu : v / 1e3, b = z.points.filter((A) => O(A) && typeof A.lu == "number" && A.lu < Math.min(w, v / 1e3));
    return w * 1e3 > v + 1 && b.push({ lu: v / 1e3 }), { points: b.concat(k.points), baseline: k.baseline };
  }).catch(async () => o ? o.entries : { points: [], baseline: [], failed: !0 }).then((m) => (d = Date.now() + Ds, p.started && setTimeout(() => {
    a.get(n) === p && a.delete(n);
  }, Math.max(0, p.expires - Date.now())), m)), p = {
    transport: e,
    gap: r,
    end: c,
    hours: l,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return o?.expires ?? d;
    },
    entries: u,
    deadline: o?.deadline ?? u.then(() => d),
    paths: /* @__PURE__ */ new Map()
  };
  return a.set(n, p), p;
}
function ye(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Go(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function Ps(i, e, t, n = NaN) {
  const a = Number.isFinite(n) && n <= i && e === t;
  return i + (a ? dn : Bo);
}
function Zo(i, e, t, n, a) {
  let r, s = -1 / 0;
  for (const l of i) {
    if (!O(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const d = l.lu * 1e3;
    if (d > n || d <= s) return;
    s = d;
    const u = O(l.a) && l.a.unit_of_measurement === e ? ye(l.s) : void 0;
    (u === void 0 || d <= n - gi) && (r = n <= Ps(d, u, t, a) ? u : void 0);
  }
  if (r === void 0) return;
  const o = t - r, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(o) + 1e-8 < c ? "steady" : o > 0 ? "up" : "down";
}
class fi {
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
    const r = T(e?.states, t), s = r?.attributes.unit_of_measurement, o = this.source, c = e?.callWS, l = e?.connection ?? c, d = l && ni(l), u = !!c && e?.connected !== !1 && !!d;
    if (o) {
      const p = T(e?.states, o.id), m = p?.attributes.unit_of_measurement, v = (u || p) && ye(G(p)) === void 0, f = (u || typeof m == "string") && m !== o.unit;
      (v || f) && Sa(o.sensor, v ? p?.last_changed ?? p?.last_updated : p?.last_updated);
    } else l && t && r && ye(G(r)) === void 0 && Sa(Ma(l, t), r.last_changed ?? r.last_updated);
    if (!t || !e || !l || !d || !u || typeof s != "string" || !s || ye(G(r)) === void 0) {
      this.reset(), this.publish(void 0, t ? u ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (o?.id !== t || o.unit !== s || o.session !== l || o.transport !== d || o.hours !== n || o.trend !== a) {
      this.reset();
      const p = Ma(l, t), m = { id: t, unit: s, session: l, transport: d, sensor: p, hass: e, hours: n, trend: a, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, p.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const p = o.hass.states?.[t] !== r;
      if (o.hass = e, o.request?.gap !== o.sensor.gap) {
        const m = Date.parse(r?.last_updated ?? r?.last_changed ?? "");
        if (m > o.sensor.gap || !Number.isFinite(m) && p) {
          clearTimeout(this.timer), this.refresh(o);
          return;
        }
      }
      if (o.extended && o.read) {
        const m = Date.parse(r?.last_changed ?? r?.last_updated ?? "");
        (!Number.isFinite(m) || m <= o.read.end) && this.updatePath(o);
      }
      p && a && this.updateDirection(o);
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
    const t = ni(e.session);
    if (!t) return;
    const n = Vo(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((r) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, r - Date.now())));
    });
    const a = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== ni(e.session))) {
      if (a.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * Ds) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = a, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const a = e.sensor.gap, r = e.hass.states?.[e.id], s = t.points.at(-1), o = Date.parse(r?.last_changed ?? r?.last_updated ?? ""), c = O(s) && typeof s.lu == "number" && o <= s.lu * 1e3 + 1 && ye(s.s) === ye(G(r));
    e.extended = c;
    const l = `${e.hours}:${c}:${a}:${e.unit}`;
    if (!n.paths.has(l)) {
      const p = a === -1 / 0 ? t.points : t.points.filter((f) => O(f) && typeof f.lu == "number" && f.lu * 1e3 > a);
      let m;
      const v = Uo(
        p,
        e.unit,
        n.end,
        e.hours,
        c ? ye(G(r)) : void 0,
        (f) => {
          m = f;
        }
      );
      n.paths.set(l, { path: v, scale: m });
    }
    const { path: d, scale: u } = n.paths.get(l);
    (d !== this.path || u !== this.scale) && (this.path = d, this.scale = u, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = T(e.hass.states, e.id), n = ye(G(t));
    if (!e.batch) return;
    const a = t?.last_changed ?? t?.last_updated, r = t?.last_updated ?? t?.last_changed, s = Date.parse(a ?? ""), o = Go(a, s), c = Date.parse(r ?? ""), l = Date.now(), d = c < l - dn, u = s > l || c > l || s > c || a !== void 0 && !Number.isFinite(s) || r !== void 0 && !Number.isFinite(c), p = e.sensor.gap, m = e.batch.baseline;
    let v = 0, f = m.length;
    for (; v < f; ) {
      const M = Math.floor((v + f) / 2), _ = m[M];
      O(_) && typeof _.lu == "number" && _.lu * 1e3 <= l - gi ? v = M + 1 : f = M;
    }
    const y = m[v - 1], z = O(y) && typeof y.lu == "number" ? y.lu * 1e3 : -1 / 0, k = n !== void 0 && !d && !u && !(c <= p), x = !k || z <= p ? void 0 : Zo([y], e.unit, n, l, o);
    this.publish(x, x ? "" : d ? "Mesure périmée." : u ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const w = m[v], b = O(w) && typeof w.lu == "number" ? w.lu * 1e3 + gi : 1 / 0, A = x && n !== void 0 && O(y) ? Math.floor(Ps(z, ye(y.s), n, o)) + 1 : 1 / 0, $ = Math.min(b, A, Number.isFinite(c) ? c + dn + 1 : 1 / 0);
    k && $ > l && Number.isFinite($) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil($ - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const Jo = /* @__PURE__ */ new Map([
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
function Ko(i, e) {
  const [t, n = "0"] = String(i).split("e");
  return +`${t}e${Number(n) + e}`;
}
function Ca(i) {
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
function Yo(i, e, t, n, a) {
  const r = T(i?.states, typeof e == "string" ? e : void 0), s = hi(G(r));
  if (s === void 0) return;
  const o = r?.attributes.unit_of_measurement, c = typeof o == "string" && o.trim() ? o.trim() : n, l = a ? Jo.get(c) : void 0, d = l ? Ko(s, l) : s;
  return Number.isFinite(d) ? {
    value: (a ?? t).format(d),
    unit: l === void 0 ? c : "W"
  } : void 0;
}
const Xo = {
  night: { label: "Nuit", icon: "mdi:shield-moon-outline" },
  armed: { label: "Normale", icon: "mdi:shield-check-outline" },
  disarmed: { label: "Désactivée", icon: "mdi:shield-off-outline" },
  triggered: { label: "Déclenchée", icon: "mdi:shield-alert-outline" },
  pending: { label: "Transition", icon: "mdi:shield-sync-outline" },
  unavailable: { label: "Indisponible", icon: "mdi:shield-question-outline" }
};
function Qo(i, e) {
  const t = G(T(i?.states, typeof e == "string" ? e : void 0));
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
  return { status: n, ...Xo[n] };
}
const un = "alarm_control_panel", ec = 350, tc = 550, ic = 10, Dt = {
  none: { label: "Aucune action" },
  arm_night: { label: "Armer en mode nuit", state: "armed_night", feature: 4 },
  disarm: { label: "Désarmer", state: "disarmed", feature: 0 },
  arm_away: { label: "Armer en mode normal", state: "armed_away", feature: 2 },
  arm_home: { label: "Armer en mode présence", state: "armed_home", feature: 1 },
  arm_vacation: { label: "Armer en mode vacances", state: "armed_vacation", feature: 32 },
  arm_custom_bypass: { label: "Armer en mode personnalisé", state: "armed_custom_bypass", feature: 16 }
}, Pt = {
  tap: { label: "Appui simple", defaultAction: "arm_night" },
  double_tap: { label: "Double appui", defaultAction: "disarm" },
  hold: { label: "Maintien", defaultAction: "arm_away" }
};
function hn(i, e) {
  if (i === void 0 || O(i) && !Object.hasOwn(i, e))
    return Pt[e].defaultAction;
  const t = O(i) ? i[e] : void 0;
  return typeof t == "string" && Object.hasOwn(Dt, t) ? t : "none";
}
function js(i) {
  for (let e = i; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function Hi(i, e) {
  const t = e.alarm_entity;
  if (typeof t != "string" || !/^alarm_control_panel\.[a-z0-9_]+$/.test(t)) return;
  const n = T(i?.states, t);
  return n?.entity_id === t ? n : void 0;
}
function Ta(i, e, t) {
  if (!e || !i?.callService || i.connected === !1) return !1;
  const n = G(e), { feature: a, state: r } = Dt[t], s = e.attributes.supported_features, o = i.services?.[un];
  return !n || n === r || T(o, `alarm_${t}`) == null ? !1 : n === "triggered" || n === "pending" ? t === "disarm" : n !== "disarmed" && !Object.values(Dt).some((c) => "state" in c && c.state === n) ? !1 : a === 0 || typeof s == "number" && Number.isInteger(s) && s >= 0 && (s & a) !== 0;
}
function nc(i, e) {
  const { code_format: t, code_arm_required: n } = i.attributes;
  return e === "disarm" ? t != null : n === !0 || t != null && n !== !1;
}
function Ui(i, e) {
  return i.id === e.id && i.state === e.state && i.changed === e.changed && i.connection === e.connection && i.config === e.config && i.services === e.services && i.features === e.features && i.codeFormat === e.codeFormat && i.codeArmRequired === e.codeArmRequired;
}
class ac {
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
    (!t || !Ui(e, t)) && this.cancel();
  }
  cancelPending() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  blocked(e) {
    return e || !this.host.isConnected || this.host.ownerDocument.hidden || js(this.host);
  }
  ticket(e, t = Hi(e.hass, e.config)) {
    const { hass: n, config: a, readOnly: r } = e, s = n?.services?.[un];
    if (!(this.blocked(r) || this.sending || !t || !G(t) || !n?.callService || n.connected === !1 || !s))
      return {
        id: t.entity_id,
        state: t.state,
        changed: t.last_changed,
        connection: n.connection,
        config: a,
        services: Object.keys(s).filter((o) => s[o] != null).sort().join(" "),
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
    this.cancelPending(), !(!n || a && (a.input !== e || !Ui(a.ticket, n))) && (this.press = { ticket: n, input: e, started: performance.now(), double: a !== void 0, origin: t });
  }
  finish(e) {
    const t = this.press;
    if (this.press = void 0, !(!t || t.input !== e))
      if (performance.now() - t.started >= tc)
        this.run("hold", t.ticket);
      else if (t.double)
        this.run("double_tap", t.ticket);
      else {
        const { ticket: n } = t;
        this.pending = { ticket: n, input: e, timer: setTimeout(() => {
          this.pending = void 0, this.run("tap", n);
        }, ec) };
      }
  }
  async run(e, t) {
    const n = this.context(), a = Hi(n.hass, n.config), r = this.ticket(n, a), { hass: s, config: o } = n, c = hn(o.alarm_actions, e);
    if (!(!r || !a || !s?.callService || !Ui(r, t) || c === "none" || !Ta(s, a, c))) {
      if (nc(a, c)) {
        Be(this.host, r.id);
        return;
      }
      this.sending = !0;
      try {
        await s.callService(un, `alarm_${c}`, {}, { entity_id: r.id }, !0);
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
    t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > ic && this.cancel();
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
    const e = this.context(), { hass: t, config: n } = e, a = Hi(t, n), r = Qo(t, a?.entity_id ?? ui(t, n, "alarm_entity", "alarm")), s = Object.keys(Pt).flatMap((l) => {
      const d = hn(n.alarm_actions, l);
      return d !== "none" && Ta(t, a, d) ? [`${Pt[l].label} : ${Dt[d].label}`] : [];
    }), o = !this.blocked(e.readOnly) && s.length > 0, c = `Somfy · ${r.label}`;
    return h`
      <div class="alarm" data-status=${r.status}>
        <button type="button" class="alarm-button" aria-label=${o ? [c, ...s].join(". ") : c}
          aria-disabled=${!o} tabindex=${o ? 0 : -1}
          @pointerdown=${this.pointerDown} @pointermove=${this.pointerMove} @pointerup=${this.pointerUp}
          @pointercancel=${() => this.cancel()} @lostpointercapture=${() => {
      this.press = void 0;
    }}
          @keydown=${this.keyboardDown} @keyup=${this.keyboardUp} @blur=${() => this.cancel()}
          @click=${this.click} @contextmenu=${(l) => l.preventDefault()}>
          <ha-icon .icon=${r.icon} aria-hidden="true"></ha-icon>
        </button>
      </div>`;
  }
}
function Rs(i) {
  const { temperature: [e, t, n], humidityAccent: a } = Un(i);
  return X`
    --noctis-temperature-cold: ${se(e)};
    --noctis-temperature: ${se(t)};
    --noctis-temperature-warm: ${se(n)};
    --noctis-humidity: ${se(a)};
  `;
}
const Fs = Rs(!1), Ls = Rs(!0), Bn = X`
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
`, sc = X`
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
    ${Fs}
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

  .banner[data-light-ink] { ${Ls} }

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
`, Ea = 6e4, rc = {
  up: { icon: "mdi:arrow-top-right", label: "Tendance en hausse" },
  down: { icon: "mdi:arrow-bottom-right", label: "Tendance en baisse" },
  steady: { icon: "mdi:arrow-right", label: "Tendance stable" }
}, oc = [
  { key: "temperature_entity", label: "Intérieur", tone: "temperature", unit: "°C" },
  { key: "humidity_entity", label: "Humidité", tone: "humidity", unit: "%" },
  { key: "power_entity", label: "Puissance électrique", tone: "power", unit: "" }
];
function cc(i, e, t) {
  const n = i.replace(/\p{Decimal_Number}/gu, "").length;
  return (i.length - n) * 0.59 + n * 0.34 + e.length * 0.4 + (e ? 0.14 : 0) + (t ? 0.8 : 0);
}
class lc extends pe {
  static styles = [Hn, sc];
  static properties = { editMode: { attribute: !1 }, preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(on);
  }
  static getStubConfig() {
    return { type: `custom:${ht}`, automatic_sources: !0 };
  }
  config = {};
  homeAssistant;
  formats = Ca(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new fi(() => this.requestUpdate());
  headerAlarm = new ac(this, () => ({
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
    this.localeKey !== n && (this.formats = Ca(e), this.localeKey = n), this.syncTemperatureTrend(), this.requestUpdate();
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
    return this.editMode === !0 || this.preview === !0 || js(this);
  }
  openMetric(e) {
    !this.inEditor() && T(this.homeAssistant?.states, e) && Be(this, e);
  }
  syncTemperatureTrend() {
    if (!this.isConnected) return;
    const e = ui(this.homeAssistant, this.config, "temperature_entity", "temperature");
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
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, Ea - Date.now() % Ea);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), n = this.homeAssistant, a = this.inEditor(), r = qo(this.config.notifications, n), s = Eo(this.config, n), o = r.length + +!!s, c = this.config.grid_options, l = O(c) && typeof c.columns == "number" && Number.isFinite(c.columns) ? c.columns : void 0, d = O(c) && c.rows === 4, u = Ve(this.config.background_opacity), p = Ti(this.config.background_blur), m = (u ?? (this.config.show_background === !1 ? 0 : 100)) === 0;
    return pi("Noctis En-tête", h`
      <div class="header-layout" ?data-tall=${d} style=${H({ "--header-card-columns": l })}>
      <header class="banner" ?data-transparent=${m} ?data-tall=${d} ?data-blurred=${p > 0}
        style=${H({ "--header-blur": `${p}px` })}
        ?data-light-ink=${n?.themes?.darkMode === !1 && (m || (u ?? 100) <= 55)}>
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: v, value: f }) => v === "dayPeriod" ? h`<span class="period">${f}</span>` : f
    )}</time>
            <span class="date" title=${t}>${t}</span>
          </div>
          <dl class="metrics">
            ${oc.map(({ key: v, label: f, tone: y, unit: z }) => {
      const k = y === "temperature" ? this.formats.temperature : this.formats.measure, x = ui(n, this.config, v, y), w = !a && x && T(n?.states, x), b = Yo(
        n,
        x,
        k,
        y === "temperature" ? n?.config?.unit_system?.temperature ?? z : z,
        y === "power" ? this.formats.watts : void 0
      ), A = y === "temperature" && b ? this.temperatureTrend.direction : void 0, $ = A ? rc[A] : void 0, M = b ? cc(b.value, b.unit, !!$) : 1;
      return h`
                <div class="metric" data-tone=${y}>
                  <dt class="visually-hidden">${f}</dt>
                  <dd style=${H({ "--reading-width": M })}
                    title=${b ? `${b.value} ${b.unit}`.trim() : "Indisponible"}>
                    ${b ? h`<span class="value">${b.value}</span>${b.unit ? h`<small>${b.unit}</small>` : g}` : h`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${$ ? h`<ha-icon class="temperature-trend" data-trend=${A}
                      .icon=${$.icon} title=${$.label} aria-hidden="true"></ha-icon>` : g}
                    ${$ ? h`<span class="visually-hidden">${$.label}</span>` : g}
                    ${w && x ? h`<button type="button" class="metric-hit" aria-label=${`Détails : ${f}`}
                      @click=${() => this.openMetric(x)}></button>` : g}
                  </dd>
                </div>`;
    })}
          </dl>
          ${this.headerAlarm.render()}
        </div>
      </header>
      <div class="notice-region" aria-live="polite">
        ${o ? h`
          <ul class="notices" aria-label="Notifications" tabindex="0">
            ${r.map(({ icon: v, message: f }) => h`<li class="notice" title=${f}>
              <ha-icon .icon=${v} aria-hidden="true"></ha-icon><span class="visually-hidden">${f}</span></li>`)}
            ${s ? h`<li class="notice" data-weather-level=${s.level} title=${s.message}>
              ${a ? h`
                <ha-icon .icon=${s.icon} aria-hidden="true"></ha-icon>
                <span class="visually-hidden">${s.message}</span>
              ` : h`<button type="button" class="weather-notice" aria-label=${s.message}
                @click=${() => {
      this.inEditor() || Be(this, s.entity);
    }}>
                <ha-icon .icon=${s.icon} aria-hidden="true"></ha-icon>
              </button>`}
            </li>` : g}
          </ul>` : g}
      </div>
      </div>
    `, u);
  }
}
function dc(i, e) {
  return h`
    <details class="alarm-settings">
      <summary>Commandes de l’alarme</summary>
      <div class="fields">
        ${Object.keys(Pt).map((t) => h`
          <label>${Pt[t].label}
            <select data-field=${`alarm-${t}`} @change=${(n) => {
    const a = n.currentTarget.value;
    e({ ...O(i) ? i : {}, [t]: a });
  }}>
              ${Object.entries(Dt).map(([n, { label: a }]) => h`
                <option value=${n} ?selected=${n === hn(i, t)}>${a}</option>`)}
            </select>
          </label>`)}
      </div>
      <small>Au clavier, utilisez Entrée ou Espace. Si un code est demandé, la fiche Home Assistant s’ouvre.</small>
    </details>`;
}
class uc extends pe {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [qi, X`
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
  navigation = new Ii(this);
  atypical = !1;
  constructor() {
    super(), this.config = { type: `custom:${ht}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Oi(this, n);
  }
  get notifications() {
    const e = this.config.notifications;
    return Array.isArray(e) ? e.filter(O) : [];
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
    const r = n === "above" || n === "below";
    this.updateNotification(e, {
      condition: {
        condition: r ? "numeric_state" : "state",
        ...t ? { entity: t } : {},
        [n]: r ? hi(a) ?? "" : a
      }
    });
  }
  entityPicker(e, t, n, a, r) {
    return Lt(
      this.hass,
      e,
      t,
      { entity: r ? { filter: [{ domain: r }] } : {} },
      n,
      (s) => a(typeof s == "string" && s || void 0)
    );
  }
  renderNotification(e, t) {
    const { entity: n, operator: a, value: r } = Ln(e.condition);
    return h`
      <div class="notice-config">
        <label>Message
          <input type="text" data-field="message" .value=${typeof e.message == "string" ? e.message : ""}
            @change=${(s) => this.updateNotification(t, { message: s.currentTarget.value })}>
        </label>
        <ha-selector data-field="icon" .hass=${this.hass} .label=${"Icône de notification"}
          .selector=${{ icon: {} }} .value=${ln(e.icon)}
          @value-changed=${(s) => {
      s.stopPropagation(), this.updateNotification(t, { icon: ln(s.detail.value) });
    }}></ha-selector>
        ${this.entityPicker("entity", "Entité de la condition", n, (s) => this.setCondition(t, s, a, r))}
        <label>Condition
          <select data-field="operator" .value=${a} @change=${(s) => {
      this.setCondition(t, n, s.currentTarget.value, "");
    }}>
            ${Object.entries(Oo).map(([s, o]) => h`<option value=${s} ?selected=${s === a}>${o}</option>`)}
          </select>
        </label>
        <label>${a === "above" || a === "below" ? "Seuil" : "État (p. ex. on, off)"}
          <input data-field="state" type=${a === "above" || a === "below" ? "number" : "text"} step="any"
            .value=${r} @change=${(s) => {
      this.setCondition(t, n, a, s.currentTarget.value);
    }}>
        </label>
        <button type="button" @click=${() => this.updateNotification(t, void 0)}>Supprimer cette notification</button>
      </div>
    `;
  }
  render() {
    const e = { ...this.config, automatic_sources: this.config.automatic_sources === !0 };
    return this.navigation.render({
      essentials: h`${Aa.map(({ key: t, label: n, role: a }) => sn(
        this.hass,
        e,
        t,
        a,
        n,
        this.atypical,
        (r) => this.updateConfig(t, r)
      ))}`,
      sources: { summary: "Détection, choix atypiques et source de vigilance", fields: h`
        ${sn(
        this.hass,
        e,
        "weather_alert_entity",
        "vigilance",
        "Vigilance météo",
        this.atypical,
        (t) => this.updateConfig("weather_alert_entity", t)
      )}
        ${_s(
        e,
        this.atypical,
        (t) => this.updateConfig("automatic_sources", t),
        (t) => {
          this.atypical = t, this.requestUpdate();
        }
      )}
        ${xs(this.hass, e, Aa.map(({ key: t, label: n, role: a }) => ({ field: t, label: n, role: a })))}
      ` },
      display: { summary: "Messages conditionnels", fields: h`<details>
        <summary>Notifications</summary>
        ${this.notifications.map((t, n) => this.renderNotification(t, n))}
        <div class="notice-config">
          <button type="button" @click=${() => this.updateNotification(this.notifications.length, {
        message: "",
        condition: { condition: "state", state: "on" }
      })}>Ajouter une notification</button>
        </div>
      </details>` },
      appearance: Ei(
        e,
        (t, n) => this.updateConfig(t, n),
        e.show_background === !1 ? 0 : 100
      ),
      actions: {
        summary: "Commandes et gestes de l’alarme",
        fields: dc(e.alarm_actions, (t) => this.updateConfig("alarm_actions", t))
      },
      advanced: { summary: "Seuil d’affichage de la vigilance", fields: h`
        <label>Afficher la vigilance à partir du niveau
          <select data-field="weather_alert_threshold" .value=${J(cn(this.config.weather_alert_threshold))}
            @change=${(t) => this.updateConfig(
        "weather_alert_threshold",
        cn(t.currentTarget.value)
      )}>
            <option value="orange">Orange</option>
            <option value="yellow">Jaune</option>
          </select>
        </label>` }
    });
  }
}
const pt = "noctis-laundry-card", pn = "noctis-laundry-card-editor", Ge = ["wash", "rinse", "spin", "dry"], Wn = [...Ge, "running", "paused", "ready", "finished", "unload"], bi = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, mn = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, Hs = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, Us = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, gn = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, Bs = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, Ws = { dark: "Neutre foncé", light: "Neutre clair" }, Vs = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function ke(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const fn = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, Gs = new Map(Wn.flatMap(
  (i) => fn[i].map((e) => [e, i])
));
function hc(i) {
  const e = ke(i);
  return e === void 0 ? void 0 : Gs.get(e);
}
function Ye(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!O(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function pc(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return Gs;
  if (!O(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, a] of Object.entries(i)) {
    const r = Wn.find((s) => s === n);
    if (!r || !Array.isArray(a))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const s of a) {
      const o = ke(s);
      if (!o || t.has(o))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(o, r);
    }
  }
  return t;
}
function Oa(i, e) {
  if (!O(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = Ye(i.remaining, `${e}.remaining`), n = Ye(i.unload, `${e}.unload`), a = Ye(i.door, `${e}.door`);
  if (a && (!a.entity.startsWith("binary_sensor.") || a.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const r = O(i.remaining) ? i.remaining.format : void 0, s = Mt(gn, r, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: Ye(i.status, `${e}.status`),
    phase: Ye(i.phase, `${e}.phase`),
    unload: n,
    door: a,
    unloadMode: Mt(Vs, i.unload_mode, n ? "signal" : a ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: s },
    estimatedEnd: Ye(i.estimated_end, `${e}.estimated_end`),
    states: pc(i.states, `${e}.states`)
  };
}
function Mt(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function rt(i) {
  if (!O(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(Hs), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: Oa(i.washer ?? {}, "washer"),
    dryer: Oa(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: Mt(Us, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    backgroundOpacity: Ve(i.background_opacity),
    backgroundBlur: i.background_blur,
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || bi.ready,
    infoPosition: Mt(Bs, i.info_position, "auto", "info_position"),
    finish: Mt(Ws, i.finish, "dark", "finish")
  };
}
const Gt = 6e4, mc = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, gc = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function ze(i, e) {
  const t = T(i, e?.entity), n = G(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? T(t?.attributes, e.attribute) : n;
}
function vi(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function Ht(i, e) {
  const t = T(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? T(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const r = t?.attributes.unit_of_measurement, s = typeof r == "string" ? T(mc, r.trim()) : void 0;
    if (s) return s;
  }
  const n = ze(i?.states, e);
  if (Number.isFinite(vi(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function fc(i, e) {
  if (e === "clock") {
    const a = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!a || a[1] && Number(a[2]) >= 60) return;
    const r = Number(a[1] ?? 0) * 60 + Number(a[2]) + Number(a[3]) / 60;
    return Number.isSafeInteger(Math.ceil(r)) ? r : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * gc[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function bc(i, e, t) {
  const n = vi(ze(i?.states, e));
  return n > t ? n : void 0;
}
function vc(i, e, t, n) {
  const a = ze(i?.states, e), r = e.format === "auto" ? Ht(i, e) : e.format;
  if (!r) return {};
  if (r !== "timestamp") {
    const c = fc(a, r);
    if (c === void 0) return {};
    const l = T(i?.states, e.entity), d = JSON.stringify([e.entity, e.attribute, r]), u = n?.duration?.key === d ? n.duration : void 0, p = vi(e.attribute ? l?.last_updated : l?.last_changed), m = u?.minutes === c;
    let v = p;
    m && (e.attribute || !Number.isFinite(p)) && Number.isFinite(u.measuredAt) && (v = u.measuredAt), !Number.isFinite(v) && u && !m && (v = t), n && (n.duration = { key: d, minutes: c, measuredAt: v });
    const f = v + c * Gt;
    return {
      minutes: Math.ceil(c),
      end: v <= t && f > t && Number.isFinite(new Date(f).getTime()) ? f : void 0
    };
  }
  const s = vi(a);
  if (!Number.isFinite(s)) return { isTimestamp: !0 };
  const o = Math.max(0, s - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(o / Gt),
    end: o ? s : void 0,
    refreshIn: o ? o % Gt || Gt : void 0
  };
}
function yc(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, a = e?.locale?.time_format, r = a === "12" || a !== "24" && new Intl.DateTimeFormat(a === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, s = new Intl.DateTimeFormat(t, {
    hour: r ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: r ? "h12" : "h23",
    timeZone: n
  }), o = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), c = s.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: o.format(i) };
}
const $c = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, wc = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, xc = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, _c = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, Bi = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, Zt = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, Wi = /\b(?:cycle|programme?|program|laundry job)\b/, Vi = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, kc = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, Na = /\b(?:last|previous|derniere|dernier|debut|start)\b/, Gi = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, Ac = /\b(?:door|porte|contact)\b/, Zi = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, zc = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, Mc = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function St(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function Jt(i, e) {
  return e.some((t) => {
    const n = St(t);
    return $c.test(n) || !_c.test(n) && (i === "washer" ? wc : xc).test(n);
  });
}
function Zs(i, e) {
  const t = T(i?.entities, e), a = T(i?.states, e)?.attributes ?? {}, r = e.split(".", 1)[0], s = [e.slice(r.length + 1), t?.name, t?.translation_key, a.friendly_name];
  return { entry: t, attributes: a, domain: r, name: s };
}
function bn(i, e) {
  const { entry: t, attributes: n, domain: a, name: r } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(a)) return !1;
  const s = r.map(St).join(" "), o = Object.keys(n).map(St), c = n.device_class ?? t?.device_class;
  if (i === "door")
    return a === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const l = Array.isArray(n.options) && n.options.some((d) => zc.test(St(d)));
  return i === "estimated_end" ? a === "sensor" && kc.test(s) && !Na.test(s) && !Zi.test(s) : i === "remaining" ? o.some((d) => Vi.test(d)) ? !0 : Zi.test(s) ? !1 : Vi.test(s) || a === "timer" && Wi.test(s) || (c === "duration" || c === "timestamp" || Mc.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(s) && !Na.test(s) : i === "unload" ? o.some((d) => Gi.test(d)) || Gi.test(s) : Zi.test(s) || Vi.test(s) || Gi.test(s) ? !1 : i === "phase" ? l || Zt.test(s) || o.some((d) => Zt.test(d)) || Wi.test(s) && Bi.test(s) && a === "sensor" : l || Bi.test(s) || Zt.test(s) || Wi.test(s) || o.some((d) => Zt.test(d) || Bi.test(d));
}
function yi(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((d) => ({ id: d, ...Zs(i, d) })), a = new Set(n.filter(({ entry: d, name: u }) => d?.device_id && Jt(e, u)).map(({ entry: d }) => d.device_id)), r = Object.entries(i?.devices ?? {}).flatMap(([d, u]) => !u || u.entry_type === "service" ? [] : !a.has(d) && !Jt(e, [u.name_by_user, u.name, u.model, u.model_id]) ? [] : [d]), s = new Set(r), o = ({ entry: d, name: u }) => t ? d?.device_id === t : d?.device_id ? s.has(d.device_id) : Jt(e, u), c = n.filter(o), l = () => {
    const d = T(i?.devices, t)?.area_id;
    return n.filter((u) => {
      if (!bn("door", u)) return !1;
      if (o(u)) return !0;
      const p = T(i?.devices, u.entry?.device_id), m = u.entry?.area_id || p?.area_id;
      return m ? m === d : [...u.name, p?.name_by_user, p?.name].some((v) => Ac.test(St(v)) && Jt(e, [v]));
    }).map(({ id: u }) => u);
  };
  return {
    devices: r,
    entities: (d) => d === "door" ? l() : c.filter((u) => bn(d, u) && (d !== "estimated_end" || Ht(i, { entity: u.id }) === "timestamp")).map(({ id: u }) => u)
  };
}
function Sc(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((r) => {
    const s = T(i?.entities, r?.entity)?.device_id;
    return s ? [s] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const a = Object.entries(i?.entities ?? {}).flatMap(([r, s]) => s?.device_id === n && bn("estimated_end", Zs(i, r)) && Ht(i, { entity: r }) === "timestamp" ? [{ entity: r }] : []);
  return a.length === 1 ? a[0] : void 0;
}
function Ct(i) {
  return i === "running" || i === "paused" || Ge.some((e) => e === i);
}
function $i(i, e) {
  const t = ke(e);
  return t ? i.states.get(t) : void 0;
}
function Le(i, e) {
  const t = T(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
class Cc {
  scope;
  connection;
  activeSince;
  localEnd;
  previous;
  reset() {
    this.previous = void 0, this.activeSince = void 0, this.localEnd = void 0;
  }
  update(e, t, n, a, r, s, o) {
    const c = JSON.stringify([
      e.device,
      e.status,
      e.phase,
      e.unloadMode,
      e.unload,
      e.door,
      [...e.states]
    ]);
    if ((this.scope !== c || this.connection !== t?.connection || !t || t.connected === !1) && this.reset(), this.scope = c, this.connection = t?.connection, Ct(n)) {
      if (!Ct(this.previous)) {
        const l = e.status?.attribute ? NaN : Le(t?.states, e.status);
        this.activeSince = Number.isFinite(l) && l <= r ? l : r;
      }
      this.localEnd = void 0;
    } else n === "ready" && this.localEnd !== void 0 ? this.reset() : a === "unavailable" || n === "unavailable" ? this.activeSince = void 0 : n === "unload" && this.previous !== "unload" && this.activeSince !== void 0 && (this.localEnd = s !== void 0 && s >= this.activeSince && s <= r ? s : r, this.activeSince = void 0);
    if (this.previous = n, n === "unload")
      return this.localEnd ??= o, this.localEnd;
  }
}
function Js(i, e) {
  return ke(ze(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function Tc(i, e, t) {
  const n = $i(i, ze(e, i.status)), a = $i(i, ze(e, i.phase)), r = Le(e, i.status), s = [
    n === "finished" || n === "unload" ? i.status : void 0,
    a === "finished" && (n !== "running" || Le(e, i.phase) >= r) ? i.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [Le(e, c)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && Js(e, i.unload) === "termine") {
    const c = Le(e, i.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const o = s.filter((c) => Number.isFinite(c) && c <= t);
  return o.length ? Math.min(...o) : void 0;
}
function Ks(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function Ec(i, e) {
  const t = $i(i, ze(e, i.status));
  if (!t) return "unavailable";
  const n = $i(i, ze(e, i.phase)), a = t === "running" && n === "finished" && Le(e, i.phase) >= Le(e, i.status);
  if (t === "running" && !a)
    return Ge.find((s) => s === n) ?? "running";
  const r = a || t === "ready" && n === "finished" ? "finished" : t;
  if (r !== "ready" && r !== "unload" && r !== "finished") return r;
  if (i.unloadMode === "signal" && i.unload) {
    const s = Js(e, i.unload);
    return s === "on" || s === "termine" ? "unload" : s === "off" || s === "vide" ? "ready" : s === "en cours" ? r === "finished" ? "finished" : "running" : r === "finished" ? "finished" : "unavailable";
  }
  return r;
}
function Oc(i, e, t = Date.now(), n) {
  const a = e?.connected === !1 ? "unavailable" : Ec(i, e?.states);
  if (a === "unload" || a === "finished" && i.unloadMode === "door") {
    const d = Tc(i, e?.states, t);
    if (a === "unload") return Ks(d, t);
    if (d !== void 0) return { state: a, completedAt: d };
  }
  if (a !== "running" && !Ge.some((d) => d === a)) return { state: a };
  const r = i.remaining ? vc(e, i.remaining, t, n) : {}, s = i.estimatedEnd ?? (r.isTimestamp ? void 0 : Sc(e, i)), o = bc(e, s, t) ?? r.end, c = r.isTimestamp && r.minutes === 0 ? void 0 : r.minutes, l = Math.min(r.refreshIn ?? 1 / 0, o === void 0 ? 1 / 0 : o - t);
  return {
    state: a,
    ...c !== void 0 ? { minutes: c } : {},
    ...o !== void 0 ? { end: o } : {},
    ...Number.isFinite(l) ? { refreshIn: l } : {}
  };
}
function Ia(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const Nc = X`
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
`, Ic = 2880 * 60, et = 1e-6;
function qc(i) {
  return ["status", "phase", i.unloadMode === "signal" ? "unload" : "door"].flatMap((t) => {
    const n = i[t];
    return n ? [{ signal: t, source: n }] : [];
  });
}
function Dc(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function Pc(i, e, t, n, a) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const r = [];
  for (const s of i) {
    if (!O(s) || typeof s.s != "string" || typeof s.lu != "number" || !Number.isFinite(s.lu) || s.lu < n - et || s.lu > a + et) return;
    const o = O(s.a) ? s.a : void 0;
    if (t.attribute && !o && ke(s.s)) return;
    const c = !t.attribute && typeof s.lc == "number" ? s.lc : s.lu;
    if (!Number.isFinite(c) || c > s.lu + et) return;
    const l = ke(t.attribute && ke(s.s) ? T(o, t.attribute) : s.s);
    r.push({
      signal: e,
      state: l,
      at: Math.max(c, n),
      recorded: !0,
      boundary: c <= n + et,
      updatedAt: s.lu
    });
  }
  return r;
}
function jc(i, e, t, n) {
  const a = O(i) ? i : void 0, r = e.map(({ signal: s, source: o }) => Pc(T(a, o.entity), s, o, t, n));
  return {
    events: r.flatMap((s) => s ?? []),
    complete: r.every((s, o) => !!s || e[o].signal === "phase")
  };
}
function vn(i) {
  return i === "running" || Ge.some((e) => e === i);
}
function Kt(i) {
  return vn(i) || i === "paused";
}
function Rc(i) {
  const e = (a) => (a.boundary ? 0 : 2) + Number(a.recorded), t = (a, r) => JSON.stringify([a.signal, a.state, r]), n = new Set(i.filter((a) => a.recorded && !a.boundary).map((a) => t(a, Math.floor(a.at * 1e3))));
  return i.filter((a) => {
    const r = a.at * 1e3, s = Math.round(r);
    return a.recorded || a.at !== s / 1e3 || !n.has(t(a, s));
  }).sort((a, r) => a.at - r.at || e(r) - e(a));
}
function Fc(i, e, t) {
  const n = Rc(e), a = {}, r = (u) => u?.state ? i.states.get(u.state) : void 0;
  let s, o, c = -1 / 0, l = !1, d = 0;
  for (; d < n.length; ) {
    const u = n[d].at, p = { ...a }, m = {};
    for (; d < n.length && n[d].at === u; d++) {
      const M = n[d], _ = m[M.signal];
      _ ? _.recorded === M.recorded && _.boundary === M.boundary && _.state !== M.state && (m[M.signal] = { ..._, state: void 0 }) : m[M.signal] = M;
    }
    Object.assign(a, m);
    const v = r(a.status), f = r(a.phase), y = r(p.status) !== v, z = r(p.phase) !== f;
    (y && Kt(v) && !Kt(r(p.status)) || s && vn(v) && z && vn(f)) && (s = void 0), (m.status && !m.status.state || m.phase && p.phase?.state && !m.phase.state) && (c = u, l = !1), l ||= [m.status, m.phase].some((M) => M?.recorded && Kt(r(M)));
    const k = (M) => M?.state?.normalize("NFD").replace(/\p{M}/gu, "") === "termine", x = m.status && y && (v === "finished" || v === "unload") ? m.status : m.phase && z && f === "finished" ? m.phase : v && !Kt(v) && k(m.unload) && !k(p.unload) ? m.unload : void 0, w = !!(x?.recorded && !x.boundary && v && l);
    x && (!s || !s.recorded && w) && (s = { at: u, recorded: w, opened: !1 }, w && (l = !1));
    const b = m.door, A = o && (o.updatedAt ?? o.at), $ = b?.recorded && o?.state === "off" && A !== void 0 && A >= c && A <= u;
    s && t && s.recorded && v && b && !b.boundary && u > s.at && b.state === "on" && p.door?.state === "off" && $ && (s.opened = !0), b?.recorded && (o = b);
  }
  return s;
}
const Ji = [0, 5e3, 3e4];
class Lc {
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
  update(e, t, n, a, r = !1) {
    if (e !== this.config) {
      this.config = e;
      const m = e.unloadMode === "door" ? e.door : e.unloadMode === "signal" ? e.unload : void 0, v = m && e.status ? JSON.stringify([e.unloadMode, e.device, e.status, e.phase, m, [...e.states]]) : void 0;
      v !== this.key && (this.suspend(), this.key = v, this.sources = v ? qc(e) : []);
    }
    const s = e.unloadMode === "door";
    if (!this.key) return s ? n === "ready" ? "unavailable" : n === "finished" ? "unload" : n : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t;
    const o = Ct(n);
    o && !Ct(this.state) && this.invalidate(), this.state = n, this.signalNeedsHistory = r, this.changed = a;
    const c = Date.now() / 1e3;
    o && (this.pendingSince = void 0, this.openedAt = void 0);
    let l;
    const d = this.sources.map(({ signal: m, source: v }) => {
      const f = T(t.states, v.entity), y = Dc(v.attribute ? f?.last_updated : f?.last_changed);
      return {
        signal: m,
        state: ke(ze(t.states, v)),
        stamp: y !== void 0 && y <= c + 5 ? y : void 0
      };
    }), u = JSON.stringify(d);
    if (u !== this.signature) {
      this.signature = u;
      for (const [v, { signal: f, state: y, stamp: z }] of d.entries()) {
        const k = this.last.get(f), x = z ?? c;
        if (k && k.state === y && (k.at === x || z === void 0 || this.sources[v].source.attribute)) continue;
        f === "door" && y === "on" && z !== void 0 && k && k.state !== "on" && (!k.stamped || k.at < z) && (l = z);
        const w = { signal: f, state: y, at: x, recorded: !1, boundary: !1, stamped: z !== void 0 };
        this.live.push(w), this.last.set(f, w);
      }
      this.live = this.live.slice(-256);
      const m = d.some(({ signal: v, state: f, stamp: y }) => v !== "door" && y !== void 0 && !!f && ["finished", "unload"].includes(e.states.get(f) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !m : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (!s)
      return (n !== "unload" || !r) && this.clearTimer(), this.schedule(), n;
    if (o) return n;
    const p = d.reduce((m, { signal: v, state: f, stamp: y }) => v !== "door" && y !== void 0 && f && ["finished", "unload"].includes(e.states.get(f) ?? "") ? Math.max(m, y) : m, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && p > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), l !== void 0 && this.pendingSince !== void 0 && l > Math.max(this.pendingSince, p) && (this.openedAt = l), (this.openedAt !== void 0 || this.end?.opened || n === "unavailable") && this.clearTimer(), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= c, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
  }
  replay() {
    this.config && (this.end = Fc(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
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
      return t === "phase" && (!n?.state || !a) ? !0 : !!n && !!a && a.state === n.state && (a.updatedAt ?? a.at) + et >= n.at;
    });
  }
  contactMatches() {
    const e = this.last.get("door"), t = this.history?.events.filter((n) => n.signal === "door").at(-1);
    return !!e && !!t && t.state === e.state && (t.updatedAt ?? t.at) + et >= e.at;
  }
  invalidate() {
    this.generation++, this.attempts = 0, this.lookupStartedAt = void 0, this.clearTimer();
  }
  stopLookup() {
    this.attempts = Ji.length, this.clearTimer();
  }
  clearTimer() {
    window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= Ji.length || this.state === "unavailable" || Ct(this.state)) return;
    if (this.config?.unloadMode === "door") {
      if (this.end?.opened || this.openedAt !== void 0 || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.currentCycleMatches && (this.completedAt !== void 0 && this.contactMatches() || !this.end && !this.untimedEnd && this.state === "ready")) return;
    } else if (this.state !== "unload" || !this.signalNeedsHistory || this.completedAt !== void 0) return;
    this.lookupStartedAt ??= performance.now();
    const e = Math.max(0, this.lookupStartedAt + Ji[this.attempts] - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++;
    const t = this.generation, n = this.sources, a = Date.now(), r = a - Ic * 1e3;
    let s;
    try {
      const o = await Promise.race([
        e.callWS({
          type: "history/history_during_period",
          entity_ids: [...new Set(n.map(({ source: c }) => c.entity))],
          start_time: new Date(r).toISOString(),
          end_time: new Date(a).toISOString(),
          include_start_time_state: !0,
          significant_changes_only: !1,
          minimal_response: !1,
          no_attributes: n.every(({ source: c }) => !c.attribute)
        }),
        new Promise((c, l) => {
          s = window.setTimeout(() => l(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const c = jc(o, n, r / 1e3, a / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(s), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
const jt = ["status", "phase", "remaining", "unload"];
function Ys(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function qa(i, e) {
  const t = T(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function Ki(i) {
  return Ge.some((e) => i.includes(e));
}
function yn(i, e, t) {
  const n = {}, a = [];
  if (!t || !T(i?.devices, t)) return { preset: n, ambiguous: a };
  const r = yi(i, e, t), s = (f) => qa(i, f).map(hc), o = r.entities("status").filter((f) => {
    const y = s(f);
    return y.includes("ready") && y.includes("running") && !Ki(y);
  }), c = r.entities("status").filter((f) => {
    const y = s(f);
    return y.includes("ready") && Ki(y);
  }), l = o.length ? o : c, d = r.entities("phase").filter((f) => !l.includes(f) && Ki(s(f))), u = r.entities("remaining").flatMap((f) => {
    const y = Ht(i, { entity: f });
    return y ? [{ id: f, format: y }] : [];
  }), p = u.filter(({ format: f }) => f !== "timestamp"), m = (p.length ? p : u).map(({ id: f }) => f), v = Object.entries(i?.entities ?? {}).flatMap(([f, y]) => {
    if (y?.device_id !== t) return [];
    const z = qa(i, f).map(ke);
    return ["en cours", "terminé", "vidé"].every((k) => z.includes(k)) ? [f] : [];
  });
  for (const [f, y] of Object.entries({ status: l, phase: d, remaining: m, unload: v }))
    y.length > 1 && a.push(f), y.length === 1 && (n[f] = f === "remaining" ? { entity: y[0], format: "auto" } : y[0]);
  return { preset: n, ambiguous: a };
}
function Xs(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const a = new Set(jt.filter((r) => Array.isArray(i.detected_sources) && i.detected_sources.includes(r)));
  if (e !== i.device) {
    for (const r of a) delete n[r];
    a.clear();
  }
  for (const r of jt)
    n[r] !== void 0 || t[r] === void 0 || r === "unload" && !Ys(i) || (n[r] = t[r], a.add(r));
  return a.size ? n.detected_sources = [...a] : delete n.detected_sources, n;
}
function Da(i, e, t) {
  if (typeof t.device == "string" && t.device.trim()) return t.device.trim();
  const n = new Set(jt.flatMap((r) => {
    const s = t[r], o = typeof s == "string" ? s : O(s) && typeof s.entity == "string" ? s.entity : void 0, c = T(i?.entities, o)?.device_id;
    return c ? [c] : [];
  }));
  if (n.size > 1) return;
  const a = yi(i, e).devices.filter((r) => !n.size || n.has(r));
  return a.length === 1 ? a[0] : void 0;
}
function Qs(i, e) {
  const t = O(e.washer) ? e.washer : {}, n = O(e.dryer) ? e.dryer : {}, a = Da(i, "washer", t), r = Da(i, "dryer", n);
  return !a || a !== r ? { washer: a, dryer: r } : { washer: t.device ? a : void 0, dryer: n.device ? r : void 0 };
}
function Pa(i, e) {
  if (e.automatic_sources !== !0 || !i) return e;
  const t = { ...e }, n = Qs(i, e);
  for (const a of ["washer", "dryer"]) {
    const r = t[a];
    if (r !== void 0 && !O(r)) continue;
    const s = r ?? {}, o = n[a];
    o && (t[a] = Xs(s, o, yn(i, a, o).preset));
  }
  return t;
}
function Hc(i, e, t) {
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
function Uc(i, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const n = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((a) => {
    const r = T(i.states, a?.entity);
    if (!r || r.state === "unknown" || r.state === "unavailable") return;
    const s = a?.attribute ? r.last_updated : r.last_changed;
    return s && Number.isFinite(Date.parse(s)) ? s : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class Bc {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, a, r) {
    const s = Hc(e, t, n), o = a === "unload" ? Uc(e, n, r) : void 0, c = a === "running" || a === "paused" || Ge.some((d) => d === a), l = this.key === s && o !== void 0 && o !== this.cycle && !this.cycle?.startsWith("recorder:") && o.startsWith("recorder:") && r !== void 0 && this.confirmedAt !== void 0 && r <= this.confirmedAt;
    if ((this.key !== s || this.cycle !== o && !l || a !== "unload") && (this.confirmed = !1, this.confirmedAt = void 0), c && (!this.wasActive || this.key !== s))
      try {
        window.localStorage.removeItem(s);
      } catch {
      }
    if (this.key = s, this.cycle = o, this.wasActive = c, this.confirmed && l && this.confirm(), a !== "unload") return !1;
    if (this.confirmed) return !0;
    try {
      return o !== void 0 && window.localStorage.getItem(s) === o;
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
const Wc = {
  ...bi,
  unavailable: "Indisponible"
}, ja = 400;
function Ra(i) {
  const { device: e, status: t, phase: n, remaining: a, estimatedEnd: r, door: s, unload: o, unloadMode: c } = i;
  return JSON.stringify([e, t, n, a, r, s, o, c]);
}
const $e = (i) => new URL(i, import.meta.url).href, Vc = {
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
class Gc extends pe {
  static styles = [Bn, Hn, Nc];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(pn);
  }
  static getStubConfig() {
    return { type: `custom:${pt}`, background: "night", automatic_sources: !0 };
  }
  config = rt({});
  rawConfig = {};
  homeAssistant;
  observations = ve.map(() => ({}));
  doors = ve.map(() => new Lc());
  completions = ve.map(() => new Cc());
  confirmations = ve.map(() => new Bc());
  machinePresses = /* @__PURE__ */ new Map();
  readings = ve.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470;
    t !== this.isWide && (this.isWide = t, this.config.infoPosition === "auto" && this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant, n = ve.map((a, r) => this.machineEntity(r));
    if (this.homeAssistant = e, this.rawConfig.automatic_sources === !0) {
      const a = rt(Pa(e, this.rawConfig));
      ve.some(({ side: r }) => Ra(a[r]) !== Ra(this.config[r])) && this.clearMachinePresses(), this.config = a;
    }
    this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone || n.some((a, r) => a !== this.machineEntity(r))) && this.requestUpdate();
  }
  setConfig(e) {
    this.rawConfig = O(e) ? e : {}, this.config = rt(O(e) ? Pa(this.homeAssistant, e) : e), this.clearMachinePresses(), this.updateReadings(), this.requestUpdate();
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
      this.cancelMachinePress(e), n && Be(this, n);
      return;
    }
    if (!n && !a) return;
    const r = this.machinePresses.get(e), { clientX: s, clientY: o, timeStamp: c } = t;
    if (this.cancelMachinePress(e), r && c - r.time < ja && Math.hypot(r.x - s, r.y - o) < 24) {
      r.unload && this.confirmUnload(e, t);
      return;
    }
    if (t.detail > 1) return;
    const l = window.setTimeout(() => {
      this.machinePresses.delete(e), n && this.isConnected && !this.inEditor() && n === this.machineEntity(e) && Be(this, n);
    }, ja);
    this.machinePresses.set(e, { time: c, x: s, y: o, unload: a, timer: l });
  }
  updateReadings() {
    const e = Date.now(), t = ve.map(({ side: r }, s) => {
      const o = this.config[r], c = Oc(o, this.homeAssistant, e, this.observations[s]), l = this.doors[s], d = this.completions[s], u = o.unloadMode === "door", p = u ? void 0 : d.update(
        o,
        this.homeAssistant,
        c.state,
        c.state,
        e,
        c.completedAt,
        c.completedAt
      ), m = this.isConnected ? l.update(o, this.homeAssistant, c.state, () => this.updateReadings(), p === void 0) : c.state, v = u ? l.completedAt : c.completedAt;
      if (this.homeAssistant && !this.inEditor() && this.confirmations[s].update(this.homeAssistant, r, o, m, v))
        return l.stopLookup(), { state: "ready" };
      const f = u ? d.update(
        o,
        this.homeAssistant,
        m,
        c.state,
        e,
        v ?? c.completedAt,
        v
      ) : p ?? (l.completedAt === void 0 ? void 0 : d.update(
        o,
        this.homeAssistant,
        m,
        c.state,
        e,
        void 0,
        l.completedAt
      ));
      return m === "unload" ? Ks(f, e) : m === c.state ? c : { state: m };
    });
    t.some(({ state: r, minutes: s, end: o, completedAt: c, elapsed: l }, d) => {
      const u = this.readings[d];
      return r !== u.state || s !== u.minutes || o !== u.end || c !== u.completedAt || l !== u.elapsed;
    }) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const a = Math.min(...t.map((r) => r.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(a) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(a, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return pi("Buanderie", h`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-faint-background=${this.config.backgroundOpacity !== void 0 && this.config.backgroundOpacity <= 40}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? h`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${Vc[t]} alt=""></div>
        ` : g}
        ${ve.map(({ side: n, image: a, plates: r }, s) => {
      const { state: o, minutes: c, end: l, elapsed: d } = this.readings[s], u = o === "ready" ? this.config.readyLabel : Wc[o], p = l === void 0 ? void 0 : yc(l, this.homeAssistant), m = l === void 0 || !p ? g : h`
            <time class="end-slot estimated-end" datetime=${new Date(l).toISOString()}
              title=${`Fin prévue le ${p.date} à ${p.time}`}>${e ? "(à " : "à "}<span class="time-value">${p.time}</span>${e ? ")" : g}</time>
          `, v = c === void 0 ? g : h`
            <span class="duration-slot">${e ? g : "dans "}<span class="remaining">${Ia(c)}</span></span>
          `, f = mn[n], y = o === "unload" && !this.inEditor(), z = !this.inEditor() && !!this.machineEntity(s);
      return h`
            <section class=${n} data-state=${o} ?data-inspect=${z} aria-labelledby=${`${n}-name`}
              @click=${(k) => this.pressMachine(s, k)}>
              <h3 class="machine-name" id=${`${n}-name`}>${f}</h3>
              ${z ? h`
                <button class="machine-info" type="button" aria-label=${`Fiche Home Assistant · ${f}`}></button>
              ` : g}
              ${this.config.showAppliances ? h`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${r[this.config.finish]} alt="">
                    <div class="window ${n}" data-state=${o}>
                      <img class="drum" src=${a} alt="">
                    </div>
                  </div>
                </div>
              ` : g}
              <div class="details" ?data-long-phase=${u.length >= 10}>
                <div class="info">
                  <p class="reading" title=${o === "ready" ? this.config.readyLabel : g}>
                    <span class="phase" aria-live="polite" role=${y ? "button" : g}
                      tabindex=${y ? "0" : g}
                      aria-label=${y ? `${f} à vider. Confirmer le vidage` : g}
                      @keydown=${(k) => {
        !k.repeat && (k.key === "Enter" || k.key === " ") && this.confirmUnload(s, k);
      }}>${u}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${p !== void 0 || c !== void 0 || d !== void 0}>
                  ${e ? [v, m] : [m, v]}
                  ${d === void 0 ? g : h`
                    <span class="elapsed">depuis <span class="time-value">${Ia(d)}</span></span>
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
const Fa = { washer: "Lave-linge", dryer: "Sèche-linge" }, Yi = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, Zc = ["phase", "remaining", "estimated_end", "unload"], _t = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function Re(i) {
  return typeof i == "string" ? i : O(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class Jc extends pe {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  navigation = new Ii(this);
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${pt}` };
  }
  setConfig(e) {
    rt(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return O(t) ? t : {};
  }
  updateConfig(e) {
    try {
      rt(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, Oi(this, e), !0;
  }
  updateMachine(e, t, n) {
    const a = { ...this.machine(e) };
    if (n === void 0 ? delete a[t] : a[t] = n, jt.some((r) => r === t) && Array.isArray(a.detected_sources)) {
      const r = a.detected_sources.filter((s) => s !== t);
      r.length ? a.detected_sources = r : delete a.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: a });
  }
  updateDevice(e, t) {
    const { preset: n } = yn(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: Xs(this.machine(e), t, n) });
  }
  updateSource(e, t, n, a) {
    const r = this.machine(e)[t], s = typeof a == "string" && a.trim() ? n === "attribute" ? a : a.trim() : void 0;
    if (n === "entity" && (!s || !O(r))) {
      const c = s && t === "remaining" && r === void 0 ? { entity: s, format: "auto" } : s;
      this.updateMachine(e, t, c);
      return;
    }
    const o = O(r) ? { ...r } : { entity: Re(r) };
    s === void 0 ? delete o[n] : Object.assign(o, { [n]: s }), this.updateMachine(e, t, o);
  }
  selector(e, t, n, a, r) {
    return Lt(this.hass, e, t, n, a, r);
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
    const r = (n ? [.../* @__PURE__ */ new Set([...t, n])] : t).map((o) => {
      const c = T(this.hass?.devices, o);
      return { value: o, label: c?.name_by_user || c?.name || c?.model || o };
    }), s = this.allDevices.has(e) ? { device: {} } : { select: { options: r, mode: "dropdown" } };
    return this.selector(
      "device",
      Fa[e],
      s,
      n,
      (o) => this.updateDevice(e, typeof o == "string" && o ? o : void 0)
    );
  }
  sourcePicker(e, t, n, a) {
    const r = n[t], s = Re(r), o = t === "door" ? { filter: [{ domain: [.../* @__PURE__ */ new Set(["binary_sensor", ...s ? [s.split(".")[0]] : []])] }] } : {}, c = this.allEntities.has(e) ? o : { include_entities: s ? [.../* @__PURE__ */ new Set([...a, s])] : a }, l = T(this.hass?.states, s);
    return h`${this.selector(
      t,
      Yi[t],
      { entity: c },
      s,
      (d) => this.updateSource(e, t, "entity", d)
    )}
      ${s && this.hass?.states && (!l || ["unavailable", "unknown"].includes(l.state)) ? h`<small>Source indisponible · ${s}</small>` : g}`;
  }
  machineDevice(e, t) {
    const n = this.machine(e), a = typeof n.device == "string" ? n.device : void 0, r = yi(this.hass, e, a);
    return h`<div class="noctis-source" data-machine-device=${e}>
      ${this.devicePicker(e, r.devices, a)}
      ${!a && t ? h`<small data-auto-device=${e}>Détecté automatiquement ·
        ${T(this.hass?.devices, t)?.name_by_user || T(this.hass?.devices, t)?.name || t}
      </small>` : g}
      ${a && this.hass?.devices && !T(this.hass.devices, a) ? h`<small>Appareil indisponible · ${a}</small>` : g}
    </div>`;
  }
  stateField(e, t, n) {
    const a = n[t], r = Array.isArray(a) ? a.join(`
`) : "";
    return h`
      <label class="mapping">
        <span>${bi[t]}</span>
        <textarea rows="1" data-state=${t} .value=${r} @change=${(s) => {
      const o = s.currentTarget, c = o.value.split(`
`).map((u) => u.trim()).filter(Boolean), l = this.machine(e).states, d = { ...O(l) ? l : fn };
      c.length ? d[t] = c : delete d[t], this.updateMachine(e, "states", d) || (o.value = r);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e, t, n) {
    const a = this.machine(e), r = typeof a.device == "string" ? a.device : void 0, s = yi(this.hass, e, r ?? n), { preset: o, ambiguous: c } = yn(this.hass, e, r ?? n), l = (x) => x !== "unload" || Ys(a), d = c.filter((x) => !a[x] && l(x)), u = (x) => {
      const w = n && !a[x] && l(x) || Array.isArray(a.detected_sources) && a.detected_sources.includes(x) ? Re(a[x]) ?? Re(o[x]) : void 0;
      return h`<div class="noctis-source">
        ${this.sourcePicker(e, x, a, s.entities(x))}
        ${w ? h`<small data-auto-source=${x}>Détecté automatiquement ·
          ${T(this.hass?.states, w)?.attributes.friendly_name ?? w}</small>` : g}
      </div>`;
    }, p = a.remaining, m = Re(p), v = O(p) ? p.format ?? "minutes" : "minutes", f = v === "auto" && m ? Ht(this.hass, {
      entity: m,
      attribute: O(p) && typeof p.attribute == "string" ? p.attribute.trim() : void 0
    }) : v, y = Re(a.phase), z = T(this.hass?.states, y)?.attributes.friendly_name, k = ["status", ...Zc].filter((x) => (x !== "unload" || t === "signal") && Re(a[x]));
    return h`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${mn[e]}</summary>
        <div class="fields">
          ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils dans l’accueil")}
          ${!r && n ? h`<button type="button" class="complete" @click=${() => this.updateDevice(e, n)}>
            Conserver l’appareil détecté</button>` : g}
          ${!r && !n && this.config.automatic_sources === !0 && s.devices.length ? h`<small>Aucun appareil affecté automatiquement. Choisissez l’appareil dans l’accueil.</small>` : g}
          ${r && jt.some((x) => o[x] && !a[x] && l(x)) ? h`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, r)}>Compléter les sources</button>
          ` : g}
          ${u("status")}
          ${u("remaining")}
          ${y || m ? h`
            <div class="summary">
              ${y ? h`<p>Phase du cycle · ${typeof z == "string" ? z : y}</p>` : g}
              ${m ? h`<p>${f ? `Format du temps restant · ${gn[f]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : g}
            </div>
          ` : g}
          ${d.length ? h`<p>Plusieurs sources possibles pour ${d.map((x) => Yi[x].toLowerCase()).join(", ")}.</p>` : g}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${u("phase")}
              ${t === "signal" ? u("unload") : g}
              ${t === "door" ? h`
                ${u("door")}
                <p>Le passage de porte fermée à ouverte après la fin du cycle sert de signal de vidage.</p>
              ` : g}
              ${u("estimated_end")}
              ${m ? this.selector(
      "format",
      "Format du temps restant",
      _t(gn),
      v,
      (x) => this.updateSource(e, "remaining", "format", x)
    ) : g}
              ${k.map((x) => {
      const w = a[x];
      return h`
                  <label class="attribute">
                    <span>Attribut · ${Yi[x]}</span>
                    <input type="text" data-field=${`attribute-${x}`}
                      .value=${O(w) ? w.attribute ?? "" : ""}
                      @input=${(b) => this.updateSource(e, x, "attribute", b.currentTarget.value)}>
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
    const { washer: e, dryer: t, background: n } = rt(this.config), a = this.config.automatic_sources === !0 ? Qs(this.hass, this.config) : { washer: void 0, dryer: void 0 }, r = ["washer", "dryer"];
    return h`${this.error ? h`<p class="error" role="alert">${this.error}</p>` : g}
    ${this.navigation.render({
      essentials: h`${r.map((s) => this.machineDevice(s, a[s]))}`,
      sources: { summary: "Détection, cycles et contacts de porte", fields: h`
        <label class="source-option"><input type="checkbox" .checked=${this.config.automatic_sources === !0}
          @change=${(s) => this.updateConfig({
        ...this.config,
        automatic_sources: s.currentTarget.checked
      })}> Détecter automatiquement les sources</label>
        ${this.machineFields("washer", e.unloadMode, a.washer)}
        ${this.machineFields("dryer", t.unloadMode, a.dryer)}` },
      appearance: h`
            ${this.selector("background", "Fond", _t(Us), n, (s) => {
        const o = { ...this.config, background: s ?? "none" };
        delete o.show_background, this.updateConfig(o);
      })}
            ${Ei(this.config, (s, o) => {
        const c = { ...this.config };
        o === void 0 ? delete c[s] : c[s] = o, this.updateConfig(c);
      })}
            ${this.selector(
        "finish",
        "Finition des machines",
        _t(Ws),
        this.config.finish ?? "dark",
        (s) => this.updateConfig({ ...this.config, finish: s ?? "dark" })
      )}`,
      display: h`
            ${this.selector(
        "info_position",
        "Position des informations",
        _t(Bs),
        this.config.info_position ?? "auto",
        (s) => this.updateConfig({ ...this.config, info_position: s ?? "auto" })
      )}
            ${this.selector(
        "ready_label",
        "Libellé au repos",
        { text: { placeholder: bi.ready } },
        typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
        (s) => {
          const o = { ...this.config };
          typeof s == "string" && s.trim() ? o.ready_label = s : delete o.ready_label, this.updateConfig(o);
        }
      )}
            ${Object.entries(Hs).map(([s, o]) => h`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[s] !== !1}
                  @change=${(c) => this.updateConfig({ ...this.config, [s]: c.currentTarget.checked })}>
                ${o}
              </label>
            `)}`,
      actions: { summary: "Suivi de vidage après le cycle", fields: h`
        ${r.map((s) => h`<div data-machine-action=${s}>${this.selector(
        "unload_mode",
        `Suivi du vidage · ${Fa[s]}`,
        _t(Vs),
        s === "washer" ? e.unloadMode : t.unloadMode,
        (o) => this.updateMachine(s, "unload_mode", o ?? "none")
      )}</div>`)}` },
      advanced: { summary: "Correspondances avec les états bruts", fields: h`
        ${r.map((s) => {
        const o = this.machine(s).states;
        return h`<details class="states" data-machine-states=${s}>
            <summary>${`Correspondances des états · ${mn[s]}`}</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${Wn.map((c) => this.stateField(s, c, O(o) ? o : fn))}
            </div>
          </details>`;
      })}
      ` }
    })}`;
  }
  static styles = [qi, X`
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
const tt = {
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
function $n(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function wi(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const a = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (a?.startsWith("data:image/webp;base64,")) return a;
  }
  return new URL(n, import.meta.url).href;
}
function Kc(i, e = []) {
  return tt[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: wi(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: wi(i, n) }
  }] : []);
}
function xi(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function Yc(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!O(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !xi(e.mask, !0) || e.layer !== void 0 && !xi(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Xc(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((s) => Number.isInteger(s) && s >= 0 && s <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((s) => Math.round(s * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const a = i.xy_color;
  if (Array.isArray(a) && a.length === 2 && a.every(Number.isFinite) && a[0] >= 0 && a[1] > 0 && a[0] + a[1] <= 1) {
    const [s, o] = a, c = 1 - s - o, l = [3.2406 * s - 1.5372 * o - 0.4986 * c, -0.9689 * s + 1.8758 * o + 0.0415 * c, 0.0557 * s - 0.204 * o + 1.057 * c], d = Math.max(...l);
    if (d > 0) return `rgb(${l.map((u) => Math.round(255 * Math.max(0, u / d) ** (1 / 2.2))).join(",")})`;
  }
  const r = i.color_temp_kelvin;
  if (typeof r == "number" && Number.isFinite(r) && r > 0) {
    const s = Math.max(0, Math.min(1, (r - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + s * 119)},${Math.round(52 + s * 203)})`;
  }
  return e;
}
function Yt(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const a = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: a, color: t };
  const r = e.attributes, s = Array.isArray(r.supported_color_modes) ? r.supported_color_modes : [r.color_mode], o = s.some((u) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u)), c = r.brightness, l = o && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, d = s.some((u) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u));
  return { power: a * l, color: i.dynamic && d ? Xc(r, t) : t };
}
function Qc(i, e) {
  const t = new Set(i.map((c) => c.entity)), n = e?.connected === !1 ? void 0 : e?.states, a = (c) => {
    const l = T(n, c)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((d) => typeof d == "string") : [];
  }, r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  function o(c) {
    const l = r.get(c);
    if (l) return l;
    const d = [c], u = new Set(d), p = /* @__PURE__ */ new Set();
    for (; d.length; ) {
      const v = d.pop(), f = a(v);
      f.length || p.add(v);
      for (const y of f)
        u.has(y) || (u.add(y), d.push(y));
    }
    u.delete(c);
    const m = { seen: u, leaves: p };
    return r.set(c, m), m;
  }
  return i.map((c) => {
    const l = T(n, c.entity);
    if (l?.state !== "on" || !a(c.entity).length) return Yt(c, l);
    const { seen: d, leaves: u } = o(c.entity), p = new Set(u);
    for (const v of d)
      if (t.has(v))
        for (const f of o(v).leaves) p.delete(f);
    for (const v of p)
      s.has(v) ? p.delete(v) : s.add(v);
    if (p.size === u.size) return Yt(c, l);
    let m = Yt(c);
    for (const v of p) {
      const f = Yt(c, T(n, v));
      f.power > m.power && (m = f);
    }
    return m;
  });
}
function I(i, e, t, n, a, r = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${a}" rx="${r}"/>`;
}
const Y = "#101426", oe = "url(#oak)", ue = "url(#cloth)", wn = "url(#sky)", _i = (i) => I(i, 312, 10, 82, Y), La = _i(352) + _i(676) + I(335, 299, 369, 17, oe), Ha = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', Ua = (i) => I(i, 253, 77, 60, ue, 14), Xe = (i) => _i(i + 5) + _i(i + 86) + I(i, 259, 100, 79, ue, 22), el = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + I(128, 306, 74, 87, oe, 21), tl = I(385, 0, 3, 104, Y) + I(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Y}"/>`, Xi = Array.from({ length: 5 }, (i, e) => I(300 + e * 58, 130, 56, 160, ue)).join(""), Xt = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Y}" stroke="#637189" stroke-width="8"/>`, il = [0, 1, 2].map((i) => I(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, oe) + I(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Y)).join(""), Tt = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", I(302, 228, 400, 149, ue, 34) + Ua(343) + Ua(580) + I(282, 293, 445, 83, Y, 24) + I(329, 309, 351, 35, ue, 13) + I(449, 363, 83, 55, Y) + I(382, 355, 214, 15, oe, 8)],
  cuisine: ["Cuisine", Xi + I(276, 54, 347, 127, oe) + I(280, 181, 339, 4, "#ffcb81") + Ha + I(245, 274, 482, 112, oe) + I(230, 268, 510, 13, "#bdb7b7") + I(325, 293, 126, 87, Y) + I(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Xe(305) + Xe(588) + La + Xe(394) + I(485, 239, 42, 60, oe, 20) + I(496, 224, 19, 25, oe)],
  chambre: ["Chambre", I(264, 188, 358, 183, oe, 34) + I(280, 235, 152, 74, "#e1c4ab", 24) + I(447, 235, 151, 74, "#bcaeae", 24) + I(245, 286, 479, 109, ue, 27) + I(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", La + I(511, 233, 19, 68, Y) + I(411, 147, 222, 130, Y, 9) + I(417, 153, 210, 115, wn) + Xe(379) + I(368, 227, 122, 98, ue, 19)],
  bains: ["Salle de bains", Xi + Ha + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${ue}"/>` + I(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Xi + I(349, 203, 117, 139, "#c2cad4", 14) + I(389, 311, 98, 79, ue, 10) + I(353, 283, 229, 77, "#a4adbf", 38) + I(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", I(288, 187, 403, 202, ue) + I(271, 171, 437, 22, oe) + Xt(391, 300) + Xt(586, 300) + I(299, 201, 380, 22, Y) + I(479, 111, 77, 60, ue, 14)],
  garage: ["Garage", I(232, 56, 493, 335, Y) + Array.from({ length: 6 }, (i, e) => I(240, 65 + e * 50, 478, 47, ue)).join("") + Xt(357, 345) + Xt(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + I(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", I(311, 48, 203, 342, oe) + I(470, 211, 31, 8, "#f4c985") + I(536, 306, 159, 82, Y) + I(523, 291, 184, 20, oe)],
  couloir: ["Couloir", il + I(398, 125, 125, 195, wn) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", I(0, 247, 800, 9, Y) + Array.from({ length: 10 }, (i, e) => I(20 + e * 80, 251, 5, 120, Y)).join("") + Xe(290) + Xe(579) + I(470, 304, 10, 95, Y) + I(409, 299, 134, 11, oe)]
}, Ba = /* @__PURE__ */ new Map();
function xn(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = Ba.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (r, s) => I(s * 47, 154 + s * 73 % 107, 49, 225, "#303653") + I(s * 47 + 13, 184 + s * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${I(0, 0, 800, 450, wn)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : I(-117, -240, 635, 611, "url(#wall)") + I(532, 0, 10, 375, Y) + I(738, 0, 14, 375, Y)}
    ${I(0, 368, 800, 83, Y)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${el}${Tt[i][1]}${tl}</svg>`, a = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return Ba.set(i, a), a;
}
function er(i, e = !1) {
  if (xi(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function nl(i) {
  if (i === void 0) return;
  if (!O(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Tt, i.scene) || i.url !== void 0) || i.url !== void 0 && !er(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(tt, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${$n(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Yc(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function tr(i, e) {
  const t = i.cozy ? wi(i.cozy) : i.scene ? xn(i.scene) : i.url;
  if (!t) return g;
  const n = i.x ?? 50, a = i.y ?? 50;
  return ut(t, h`<div class="scene" aria-hidden="true" style=${H({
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
        @load=${(r) => {
    const s = r.currentTarget, o = s.parentElement;
    s.naturalHeight && o && (o.style.setProperty("--ratio", String(s.naturalWidth / s.naturalHeight)), o.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((r, s) => {
    const o = e[s], c = r.mask ?? r.layer, l = c ? `url("${c}")` : void 0;
    return h`<div class="emitter" data-kind=${r.layer ? "layer" : r.mask ? "mask" : "halo"}
          style=${H({
      left: `${r.x}%`,
      top: `${r.y}%`,
      width: `${r.extent}%`,
      height: `${r.extent}%`,
      transform: c ? `translate(-${r.anchor_x ?? 50}%,-${r.anchor_y ?? 50}%)` : void 0,
      color: o.color,
      opacity: String(o.power),
      maskImage: r.mask ? l : void 0,
      backgroundImage: r.layer ? l : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const al = X`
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
`, sl = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, rl = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function V(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function me(i) {
  return V(i) && i?.mode !== "console";
}
function ir(i, e) {
  if (!O(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(sl, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(rl, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const We = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, nr = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, ar = {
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
}, xe = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function ot(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function ct(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function ol(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, a, r, s] of [
    [e, nr, ge, "Éclairages"],
    [t, ar, xe, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!O(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(a)].some(
        (o) => n[o] !== void 0 && typeof n[o] != "boolean"
      )) throw new Error(`Réglages invalides : ${s}.`);
      if (n.readings !== void 0) {
        if (!O(n.readings)) throw new Error(`Réglages d’affichage invalides : ${s}.`);
        for (const [o, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(r, o)) throw new Error(`Information inconnue : ${o}.`);
          ir(c, o);
        }
      }
    }
  if (O(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !ct("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !ct("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (O(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !ct("climate", t.entity) || t.modes !== void 0 && (!O(t.modes) || Object.entries(t.modes).some(
    ([n, a]) => !Object.hasOwn(We, n) || typeof a != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
function lt(i) {
  return typeof i == "string" && /^light\.[a-z0-9_]+$/.test(i);
}
function sr(i, e) {
  const t = T(i?.entities, e), n = T(i?.states, e)?.attributes.entity_id;
  return t?.platform === "group" || Array.isArray(n) && n.some((a) => lt(a) && a !== e);
}
function cl(i) {
  if (i !== void 0 && (!O(i) || i.primary !== void 0 && !lt(i.primary) || i.secondary !== void 0 && (!Array.isArray(i.secondary) || !i.secondary.every(lt)) || i.layout !== void 0 && i.layout !== "horizontal" && i.layout !== "vertical" || i.arrangement !== void 0 && i.arrangement !== "line" && i.arrangement !== "stack" || i.global_glow !== void 0 && typeof i.global_glow != "boolean" || i.legacy_standard !== void 0 && typeof i.legacy_standard != "boolean"))
    throw new Error("Réglages invalides : mode Éclairage.");
}
function Vn(i) {
  const e = i.lighting_mode?.primary, t = [...new Set(i.lighting_mode?.secondary)].filter((n) => n !== e);
  return { primary: e, secondary: t };
}
const Rt = "noctis-room-card", Wa = `custom:${Rt}`, _n = "noctis-room-card-editor", he = [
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
], rr = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, or = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, cr = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, kn = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, Ft = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, ll = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, it = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Ft.garage
};
function Gn(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const nt = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, dl = he.filter((i) => "coverClasses" in i);
function lr(i) {
  return dl.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function An(i) {
  return i === "doors" || i === "windows";
}
const Va = Object.keys(nt);
function zn(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...Va.slice(0, -2), "lighting", "climate"] : Va;
  return [...t, ...n.filter((a) => !t.includes(a))];
}
function Oe(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function at(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Mn = "auto", ul = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function Ut(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function dr(i) {
  if (!O(i) || i.type !== Wa)
    throw new Error(`Type de carte attendu : ${Wa}.`);
  if (Lo(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const t of ["name", "area", "area_icon", "ambient_device"])
    if (i[t] != null && typeof i[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(rr, i.presentation)))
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
      if (ir(n, t.label), n.opening_icon !== void 0 && (t.key !== "doors" && t.key !== "windows" || typeof n.opening_icon != "string" || !Object.hasOwn(Ft, n.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${t.label}.`);
      if (n.opening_visibility !== void 0 && (!("coverClasses" in t) || typeof n.opening_visibility != "string" || !Object.hasOwn(ll, n.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${t.label}.`);
      if (n.active_only !== void 0 && (t.key !== "presence" || typeof n.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (n.show_trend !== void 0 && (t.key !== "temperature" || typeof n.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${t.label}.`);
      if (ur(t) && n.precision !== void 0 && (typeof n.precision != "number" || !Number.isInteger(n.precision) || n.precision < 0 || n.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = n.entities;
      if (a !== void 0 && (!Array.isArray(a) || t.domain === "sensor" && a.length > 1 || a.some((r) => typeof r != "string" || !ul.test(r) || !Ut(t, r))))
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
        if (!O(n) || !Gn(n.entity) || t.has(n.entity) || n.type !== void 0 && (typeof n.type != "string" || n.type !== "auto" && n.type !== "custom" && !Object.hasOwn(it, n.type)) || n.visibility !== void 0 && n.visibility !== "always" && n.visibility !== "open" || n.legacy_group !== void 0 && n.legacy_group !== "doors" && n.legacy_group !== "windows" || [n.icon, n.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        t.add(n.entity);
      }
    }
  }
  if (ol(i), cl(i.lighting_mode), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((t) => typeof t != "string" || !Object.hasOwn(nt, t)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive" && i.mode !== "lighting")
    throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(or, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(cr, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(kn, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (nl(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
}
function hl(i) {
  dr(i);
  const e = { ...i };
  e.history?.style === "wave" && (e.history = { ...e.history, style: "fine" });
  const t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), i.name == null && delete e.name, i.area == null && delete e.area, i.area_icon == null && delete e.area_icon, e;
}
function ur(i) {
  return i.key === "temperature";
}
function pl(i) {
  return he.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return ai(i, e) && V(t) && t?.opening_visibility !== "hidden";
  });
}
function Ga(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function ai(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const hr = /* @__PURE__ */ Symbol.for(""), ml = (i) => {
  if (i?.r === hr) return i?._$litStatic$;
}, Za = (i, ...e) => ({ _$litStatic$: e.reduce((t, n, a) => t + ((r) => {
  if (r._$litStatic$ !== void 0) return r._$litStatic$;
  throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`);
})(n) + i[a + 1], i[0]), r: hr }), Ja = /* @__PURE__ */ new Map(), gl = (i) => (e, ...t) => {
  const n = t.length;
  let a, r;
  const s = [], o = [];
  let c, l = 0, d = !1;
  for (; l < n; ) {
    for (c = e[l]; l < n && (r = t[l], (a = ml(r)) !== void 0); ) c += a + e[++l], d = !0;
    l !== n && o.push(r), s.push(c), l++;
  }
  if (l === n && s.push(e[n]), d) {
    const u = s.join("$$lit$$");
    (e = Ja.get(u)) === void 0 && (s.raw = s, Ja.set(u, e = s)), t = o;
  }
  return i(e, ...t);
}, fl = gl(h);
const Ka = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let a = e; a <= t; a++) n.set(i[a], a);
  return n;
}, Ae = Si(class extends Ci {
  constructor(i) {
    if (super(i), i.type !== Ee.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const a = [], r = [];
    let s = 0;
    for (const o of i) a[s] = n ? n(o, s) : s, r[s] = t(o, s), s++;
    return { values: r, keys: a };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const a = to(i), { values: r, keys: s } = this.dt(e, t, n);
    if (!Array.isArray(a)) return this.ut = s, r;
    const o = this.ut ??= [], c = [];
    let l, d, u = 0, p = a.length - 1, m = 0, v = r.length - 1;
    for (; u <= p && m <= v; ) if (a[u] === null) u++;
    else if (a[p] === null) p--;
    else if (o[u] === s[m]) c[m] = je(a[u], r[m]), u++, m++;
    else if (o[p] === s[v]) c[v] = je(a[p], r[v]), p--, v--;
    else if (o[u] === s[v]) c[v] = je(a[u], r[v]), yt(i, c[v + 1], a[u]), u++, v--;
    else if (o[p] === s[m]) c[m] = je(a[p], r[m]), yt(i, a[u], a[p]), p--, m++;
    else if (l === void 0 && (l = Ka(s, m, v), d = Ka(o, u, p)), l.has(o[u])) if (l.has(o[p])) {
      const f = d.get(s[m]), y = f !== void 0 ? a[f] : null;
      if (y === null) {
        const z = yt(i, a[u]);
        je(z, r[m]), c[m] = z;
      } else c[m] = je(y, r[m]), yt(i, a[u], y), a[f] = null;
      m++;
    } else Ri(a[p]), p--;
    else Ri(a[u]), u++;
    for (; m <= v; ) {
      const f = yt(i, c[v + 1]);
      je(f, r[m]), c[m++] = f;
    }
    for (; u <= p; ) {
      const f = a[u++];
      f !== null && Ri(f);
    }
    return this.ut = s, jn(i, c), re;
  }
});
function bl(i) {
  return i >= 225 && i < 410;
}
function Zn(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const pr = 54;
function vl(i, e, t, n = 56, a = 8) {
  const r = (c) => Math.max(2, Math.round((c + a) / (n + a))) * (n + a) - a, s = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: r(s ? (i - Zn(i)) / e : i / e + (t === "overlay" ? 0 : pr)), side: s };
}
function Ya(i, e, t, n) {
  const { width: a, height: r } = i, s = a >= 148 && r >= 100 && (e === "side" || e === "auto" && r > a * 1.35), o = n && (e === "overlay" || !s && r < 114), c = s ? Zn(a) : a, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, r) - 44) / 2))), d = Math.max(0, c - 2 * l), u = 47, p = !s && !n, m = s ? Math.floor((r - 2 * l + 3) / u) : Math.max(1, Math.min(2, Math.floor((r * (n ? 0.4 : 1) - (p ? 0 : 2 * l) + 3) / u))), v = t.reduce((_, C) => _ + (C.preferred ?? C.width) + 3, -3), f = !s && !n && m > 1 && bl(a) && t.length > 1 && v > d, y = /* @__PURE__ */ new Map(), z = () => {
    const _ = [[]];
    let C = d;
    for (const { key: S } of t) {
      const N = y.get(S);
      if (N === void 0) continue;
      const q = _.at(-1);
      (C < N || s && q.length || f && q[0] === "title") && (_.push([]), C = d), _.at(-1).push(S), C -= N + 3;
    }
    return _;
  }, k = [...t].sort((_, C) => _.priority - C.priority);
  for (const { key: _, minimum: C } of k)
    _ !== "more" && C > d || (y.set(_, Math.min(C, d)), z().length > m && y.delete(_));
  const x = z().length;
  for (const { key: _, width: C, alternatives: S } of k) {
    const N = y.get(_);
    if (N !== void 0) {
      for (const q of S ?? [C])
        if (!(q > d)) {
          if (y.set(_, q), z().length <= x) break;
          y.set(_, N);
        }
    }
  }
  const w = k.find((_) => _.fallback);
  !y.size && w && d > 0 && y.set(w.key, d);
  const b = y.size ? z() : [], A = b.length * u - 3, $ = p ? Math.max(0, Math.min(l, Math.floor((r - A) / 2))) : l, M = b.length ? s ? c : Math.min(r, A + $ * 2) : 0;
  return { rows: b, widths: y, side: s, overlay: o, padding: l, blockPadding: $, size: M };
}
const yl = X`
  .art { position:absolute; inset:0 }
  :is(.content,.band) { ${Fs} }
  :host([noctis-light-theme]) :is(.content,.band:not([data-immersive]),.band[data-faint-background]) {
    ${Ls}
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
`, ee = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function $l({ width: i, height: e }, t, n, a, r) {
  const { padding: s, gap: o, titleHeight: c, areaHeight: l, metricHeight: d } = ee, u = i - 2 * s, p = e - 2 * s, m = Math.max(0, Math.floor((p + o) / (d + o))), v = n === "vertical" || n === "manual", f = (z) => {
    const k = (u - (z - 1) * o) / z, x = t.flatMap(({ widths: S }, N) => {
      const q = S.findIndex((j) => j <= k);
      return q < 0 ? [] : [{ index: N, variant: q }];
    }).slice(0, z * m), w = Math.min(z, Math.max(1, x.length)), b = Math.ceil(x.length / w);
    let A = p - b * d - Math.max(0, b - 1) * o;
    const $ = c + (x.length ? o : 0), M = a && u >= 28 && A >= $;
    M && (A -= $);
    const _ = l + (M || x.length ? o : 0), C = r && u >= 28 && A >= _;
    return {
      columns: w,
      visible: x,
      showTitle: M,
      showArea: C,
      degradation: x.reduce((S, { variant: N }) => S + N, 0)
    };
  };
  let y = f(1);
  for (let z = 2; z <= t.length; z++) {
    const k = f(z), x = k.visible.length - y.visible.length, w = Number(k.showTitle) - Number(y.showTitle), b = (k.columns - y.columns) * (v ? -1 : 1), A = y.degradation - k.degradation;
    (x || w || (n === "auto" ? A || b : b || A) || Number(k.showArea) - Number(y.showArea)) > 0 && (y = k);
  }
  return y;
}
function we(i, e = !1, t = "", n = !1, a) {
  const r = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/), s = i.value ? h`<bdi class="value">${r ? h`${r[1]}<span class="measure-unit">${r[2]}</span>` : i.value}</bdi>` : g;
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
    ${a && i.value ? h`<span class="value-with-trend">${s}${a}</span>` : s}
    ${i.kind === "icon" && !i.value ? a : g}
  `;
}
function ki(i, e, t, n = !1) {
  const a = t?.content ?? "text", r = t?.mode === "console" ? "full" : t?.mode ?? "auto", s = { icon: e.icon, statusIcon: e.statusIcon };
  if (!V(t)) return [];
  if (r === "symbol") return [{ kind: "icon", ...s }];
  if (r === "value")
    return Qi(e, n);
  if (r === "icon" || a === "icon") {
    if (i.domain === "sensor") {
      const u = Qi(e, n);
      return [...u.map((p) => ({ ...p, ...s })), ...u];
    }
    return [{ kind: "icon", ...s }];
  }
  const o = [], c = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  a === "both" && r !== "compact" && o.push({ ...c, ...s }), r === "full" && o.push(c), a === "both" && o.push({ ...l, ...s }), r === "auto" && o.push(c), o.push(l);
  const d = Qi(e, n);
  return a === "both" && i.domain === "sensor" && o.push(...d.map((u) => ({ ...u, ...s }))), o.push(...d), a === "both" && i.domain !== "sensor" && o.push({ kind: "icon", ...s }), o;
}
function Qi(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const Xa = /* @__PURE__ */ new WeakMap();
function gt(i, e) {
  const t = i?.entities;
  if (!t || !e || !T(i.areas, e)) return [];
  let n = Xa.get(t);
  if (!n || n.devices !== i.devices) {
    const a = /* @__PURE__ */ new Map();
    for (const r of Object.keys(t).sort()) {
      const s = t[r];
      if (!s || s.hidden || s.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(r)) continue;
      const o = s.area_id || T(i.devices, s.device_id)?.area_id;
      if (!o) continue;
      const c = a.get(o);
      c ? c.push(r) : a.set(o, [r]);
    }
    n = { devices: i.devices, ids: a }, Xa.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function si(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of gt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const a = T(i?.states, n), r = a?.attributes.device_class;
    typeof r == "string" && r ? t.set(n, r) : G(a) === void 0 && t.set(n, void 0);
  }
  return t;
}
function wl(i, e, t) {
  return Ut(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((a) => a === t) : !1;
}
function mr(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && Ut(i, t));
}
function Pi(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!wl(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const a = n.unit_of_measurement;
    return !a || (i.key === "humidity" ? a === "%" : ["°C", "°F", "K"].includes(String(a)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((a) => a === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function Ai(i, e, t) {
  const n = gt(i, e).filter((r) => r.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const a = T(i?.states, n[0]);
  return a && Pi(t, n[0], a) ? n : [];
}
function Sn(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && Ut(i, t) ? t : void 0;
}
function Qt(i, e, t) {
  const n = new Set(gt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([a, r]) => {
    if (!r || !(typeof e != "string" ? Ut(e, a) : e === "opening" ? Gn(a) : e === "zone" ? /^(light|binary_sensor)\./.test(a) : a.startsWith(`${e}.`))) return [];
    const s = r.attributes.friendly_name;
    return [{
      id: a,
      label: typeof s == "string" && s !== a ? `${s} (${a})` : a,
      local: n.has(a),
      matching: e === "opening" ? gr(i, a, r) : Pi(e, a, r)
    }];
  }).sort((a, r) => Number(r.local) - Number(a.local) || a.label.localeCompare(r.label));
}
const Qa = /* @__PURE__ */ new WeakMap();
function gr(i, e, t) {
  const n = i?.connection ?? i?.entities, a = n && (Qa.get(n) ?? /* @__PURE__ */ new Set());
  return t && Pi("opening", e, t) ? (a && n && (a.add(e), Qa.set(n, a)), !0) : typeof t?.attributes.device_class == "string" || G(t) !== void 0 ? (a?.delete(e), !1) : a?.has(e) ?? !1;
}
function fr(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (lr(e).length) return [];
  const t = br(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function br(i, e) {
  return gt(i, e).filter((t) => Gn(t) && gr(i, t, T(i?.states, t)));
}
function vr(i, e, t, n) {
  const a = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${a} ${n}` : a;
}
function xl(i, e, t) {
  const n = G(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const a = e.attributes.unit_of_measurement;
  return t !== void 0 ? vr(i, Number(n), t, a) : i?.formatEntityState?.(e) || (typeof a == "string" && a ? `${n} ${a}` : n);
}
function yr(i, e) {
  const t = G(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function _l(i, e) {
  const t = T(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, a = n ? yr(e.entity, t) : void 0, r = n ? a === !0 ? "open" : a === !1 ? "closed" : "unknown" : "unavailable", s = t?.attributes.device_class, o = s === "window" ? it.window : s === "garage" || s === "garage_door" ? it.garage : it.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? it[e.type] : o, l = r === "unknown" ? "mdi:help-circle-outline" : r === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[r] : r === "open" && e.open_icon?.trim() || e.icon?.trim() || o[r], d = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, u = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[r];
  return { status: r, icon: l, label: d, description: u };
}
function Cn(i, e, t, n, a, r) {
  const s = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, o = i?.connected !== !1, c = t?.entities ?? Array.from(a).filter(([x, w]) => {
    if (w === void 0) return !1;
    const b = T(i?.states, x);
    return b && Pi(e, x, b);
  }).map(([x]) => x), l = Sn(e, n), d = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), u = d.map((x) => T(i?.states, x)), p = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [x, w] of u.entries()) {
      const b = xl(i, w, ur(e) ? t?.precision ?? 1 : void 0);
      if (b !== void 0)
        return r?.push(d[x]), o ? { value: b, compactValue: b, icon: p || e.icon, unavailable: !1 } : s;
    }
    return d.length && r?.push(d[0]), s;
  }
  const m = d.map((x, w) => yr(x, u[w]));
  r?.push(...d);
  const v = m.includes(!0), f = "coverClasses" in e, y = t?.opening_icon ? Ft[t.opening_icon] : void 0, z = !t?.entities && !l && mr(e, a);
  if (!o || !v && (z || !m.length || m.includes(void 0))) {
    const x = f && !z && o && u.length > 0 && u.every((A) => A && A.state !== "unavailable"), w = f ? {
      ...s,
      opening: x ? "unknown" : "unavailable",
      ...x ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : s, b = y?.closed ?? p;
    return b ? { ...w, icon: b, statusIcon: w.icon } : w;
  }
  const k = v ? y?.open ?? e.icon : y?.closed ?? e.inactiveIcon;
  return {
    value: v ? e.active : e.inactive,
    compactValue: v ? e.compactActive : e.compactInactive,
    icon: y ? k : p || k,
    statusIcon: !y && p ? k : void 0,
    unavailable: !1,
    active: v,
    opening: f ? v ? "open" : "closed" : void 0
  };
}
function He(i, e, t, n, a = n, r) {
  if (!V(t)) return;
  const s = t?.icon?.trim(), o = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: a,
    icon: s || r || e.icon,
    statusIcon: s ? r : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (s || e === xe.mode ? "both" : "text") }, [d] = ki(o, c, l), [u] = !t?.mode || t.mode === "auto" ? ki(o, c, { ...l, mode: "compact" }) : [d], p = e === xe.mode ? "mode" : e === xe.target_temperature ? "setpoint" : e === xe.current_temperature ? "equipment-temperature" : e === ge.power ? "power" : e === ge.brightness ? "brightness" : e === ge.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: p,
    inline: me(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${o.label} : ${n}`,
    normal: d,
    narrow: u,
    powerIcon: e === ge.power && !s && !t?.content && (!t?.mode || t.mode === "auto") ? r : void 0
  });
}
const kl = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Jn = ["hs", "xy", "rgb", "rgbw", "rgbww"], ei = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Al = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function $r(i) {
  return T(Al, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function ie(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function wr(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function xr(i, e, t, n, a, r) {
  const s = ie(n), o = ie(a);
  if (s === void 0 || o === void 0 || o < s) return;
  const c = ie(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= s && c <= o ? c : void 0, min: s, max: o, step: r };
}
function Tn(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function es(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function zl(i, e) {
  const t = String(i.attributes.color_mode), n = Tn(e), a = Tn(i.attributes.rgb_color);
  if (i.state !== "on" || !Jn.includes(t) || !n || !a) return !1;
  const r = t === "hs" || t === "xy", s = (l) => r ? Math.max(...l) / 255 : 1, o = s(a), c = s(n);
  return o > 0 && c > 0 && a.every(
    (l, d) => Math.abs(l / o - n[d] / c) <= 2
  );
}
function Ml(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(We, i) ? We[i] : i;
}
function Kn(i, e, t) {
  const n = t.global_entity, a = Ai(i, e, "light").filter((s) => s !== n), r = [...new Set(t.entities ?? (a.length === 1 ? a : []))].filter((s) => s !== n && ct("light", s)).map((s) => ({ id: s, global: !1 }));
  return ct("light", n) && r.unshift({ id: n, global: !0 }), r;
}
function _r(i) {
  const e = wr(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => kl.includes(t)),
      show_color: e.some((t) => Jn.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function kr(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? wr(i.attributes.hvac_modes) : void 0, t = ie(i?.attributes.supported_features), n = (a) => t === void 0 ? void 0 : !!(t & a);
  return {
    modes: e,
    single: n(ei.targetTemperature),
    range: n(ei.targetRange),
    on: n(ei.turnOn),
    off: n(ei.turnOff)
  };
}
function Sl(i, e, t) {
  const n = e.attributes, a = _r(e), r = e.state === "on", s = r ? "Allumé" : "Éteint", o = i.readings?.power;
  if (V(o) && (t.power = r ? "on" : "off"), t.compactIcon = o?.icon && me(o) ? o.icon : r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", r && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), He(
    t,
    ge.power,
    o,
    s,
    s,
    r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const c = V(o) ? [r ? "off" : "on"] : ["on", "off"];
    for (const l of c)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (d) => d.state === l
      });
  }
  if (a?.show_brightness) {
    const c = ie(n.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (me(i.readings?.brightness) && (t.compactValue = `${l}%`), He(t, ge.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
      confirmed: (d, u) => d.state === "on" && typeof u.brightness_pct == "number" && Math.abs((ie(d.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (a?.show_color) {
    const c = Jn.includes(String(n.color_mode)) ? Tn(n.rgb_color) : void 0;
    e.state === "on" && c && He(t, ge.color, i.readings?.color, es(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && V(i.readings?.color) ? es(c) : void 0
      }],
      confirmed: (l, d) => zl(l, d.rgb_color)
    });
  }
  if (a?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? ie(n.color_temp_kelvin) : void 0, l = xr(
      "color_temp_kelvin",
      "Température de couleur (K)",
      V(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && He(t, ge.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (d, u) => d.state === "on" && d.attributes.color_mode === "color_temp" && d.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function Cl(i, e, t, n, a) {
  const r = n.attributes, s = ot(e), o = kr(n), c = o.modes ?? [], l = o.range && (!o.single || n.state === "heat_cool" || ie(r.temperature) === void 0 && ie(r.target_temp_low) !== void 0 && ie(r.target_temp_high) !== void 0), d = o.single && n.state !== "heat_cool" && !l, u = typeof r.temperature_unit == "string" ? r.temperature_unit : i?.config?.unit_system?.temperature, p = (f) => {
    const y = ie(r[f]);
    return y === void 0 ? "Indisponible" : vr(i, y, t, u);
  }, m = e.show_mode !== !1 && V(e.readings?.mode), v = e.show_target_temperature !== !1 && V(e.readings?.target_temperature);
  if (m || e.display || s.explicit) {
    const f = Ml(n.state), [y, z] = $r(n.state), k = n.state !== "off" ? y : c.includes("heat_cool") || c.includes("cool") && c.includes("heat") ? "mdi:sun-snowflake" : c.includes("cool") ? "mdi:snowflake" : c.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    a.bandMode = { key: n.state, label: f, color: z }, a.compactIcon = e.readings?.mode?.icon || k, m && (a.mode = a.bandMode, He(a, xe.mode, e.readings?.mode, f, f, k));
  }
  if (e.show_current_temperature !== !1 && He(a, xe.current_temperature, e.readings?.current_temperature, p("current_temperature")), (v || s.band_targets) && (l || d)) {
    const f = s.explicit || e.display ? s.band_targets : me(e.readings?.target_temperature);
    f && n.state !== "off" && !l && ie(r.temperature) !== void 0 && (a.compactValue = p("temperature").replace(/\s/g, "")), f && n.state !== "off" && l && ie(r.target_temp_low) !== void 0 && ie(r.target_temp_high) !== void 0 && (a.compactRange = [p("target_temp_low").replace(/\s/g, ""), p("target_temp_high").replace(/\s/g, "")]), v && He(a, xe.target_temperature, e.readings?.target_temperature, l ? `${p("target_temp_low")} – ${p("target_temp_high")}` : p("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || n.state === "off") && o.on && a.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (f) => f.state !== "off"
  }), e.show_turn_off !== !1 && (o.off || c.includes("off"))) {
    const f = o.off;
    a.commands.push({
      key: "off",
      label: "Arrêt",
      service: f ? "turn_off" : "set_hvac_mode",
      data: f ? void 0 : { hvac_mode: "off" },
      pressed: m ? n.state === "off" : void 0,
      confirmed: (y) => y.state === "off"
    });
  }
  for (const [f, y] of Object.entries(We))
    !c.includes(f) || e.modes?.[f] === !1 || a.commands.push({
      key: `mode_${f}`,
      label: y,
      service: "set_hvac_mode",
      data: { hvac_mode: f },
      pressed: m ? n.state === f : void 0,
      confirmed: (z) => z.state === f
    });
  if (e.show_setpoint !== !1 && (l || d)) {
    const f = ie(r.target_temp_step), z = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: k, label: x }) => xr(
      k,
      u ? `${x} (${u})` : x,
      v ? r[k] : void 0,
      r.min_temp,
      r.max_temp,
      f !== void 0 && f > 0 ? f : "any"
    ));
    z.every((k) => k !== void 0) && a.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: z.map((k) => ({ ...k, unit: u })),
      mode: n.state,
      confirmed: (k, x) => k.state === n.state && z.every(({ key: w }) => Math.abs((ie(k.attributes[w]) ?? 1 / 0) - Number(x[w])) < 1e-6)
    });
  }
}
function En(i, e, t = !1) {
  const n = [], a = (l, d, u = !1) => {
    const p = T(i?.states, d), m = i?.connected !== !1 && G(p) !== void 0 && (l !== "light" || p?.state === "on" || p?.state === "off"), v = p?.attributes.friendly_name, f = typeof v == "string" && v.trim() ? v : d, y = {
      id: d,
      domain: l,
      label: u ? `Éclairage global : ${f}` : f,
      available: m,
      readings: [],
      commands: []
    };
    m && p && (l === "light" && r && Sl(r, p, y), l === "climate" && s && Cl(i, s, e.metrics?.temperature?.precision ?? 1, p, y), (l === "light" ? r : s)?.enabled === !1 && (y.commands = [])), (!m || y.readings.length || y.commands.length || t && (u || l === "climate")) && n.push(y);
  }, { lighting: r, climate: s } = e;
  if (r && (r.enabled !== !1 || r.information) && Object.keys(ge).some((l) => r[`show_${l}`] !== !1 || V(r.readings?.[l])))
    for (const { id: l, global: d } of Kn(i, e.area, r)) a("light", l, d);
  const o = s?.auto_entity ? Ai(i, e.area, "climate") : [], c = s?.entity ?? (o.length === 1 ? o[0] : void 0);
  if (s && (s.enabled !== !1 || s.information) && ct("climate", c)) {
    const l = [
      s.show_mode !== !1 && V(s.readings?.mode),
      s.show_current_temperature !== !1 && V(s.readings?.current_temperature),
      s.show_target_temperature !== !1 && V(s.readings?.target_temperature),
      s.show_setpoint,
      s.show_turn_on,
      s.show_turn_off
    ];
    (ot(s).explicit || l.some((d) => d !== !1) || Object.keys(We).some((d) => s.modes?.[d] !== !1)) && a("climate", c);
  }
  return n;
}
function Ar(i, e, t) {
  const n = { ...i.data };
  for (const a of i.fields ?? []) {
    const r = e.get(a.key);
    if (!r?.trim()) return;
    if (a.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(r) || r === "#000000") return;
      n[a.key] = [1, 3, 5].map((s) => Number.parseInt(r.slice(s, s + 2), 16));
    } else {
      const s = Number(r), o = a.step === "any" ? 0 : (s - a.min) / a.step, c = a.key === t && s === a.value;
      if (!Number.isFinite(s) || s < a.min || s > a.max || !c && Math.abs(o - Math.round(o)) > 1e-6) return;
      n[a.key] = s;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function ts(i, e) {
  if (i.key !== "temperature" && i.key !== "range" || i.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const a of i.fields ?? []) {
    if (a.type !== "number" || a.value === void 0) return;
    let r = a.value;
    if (a.key === e.field) {
      if (r !== e.displayed) return;
      if (a.step === "any") r += e.direction * 0.5;
      else {
        const s = (r - a.min) / a.step, o = Math.round(s), c = Math.abs(s - o) <= 1e-6 ? o + e.direction : e.direction === 1 ? Math.ceil(s) : Math.floor(s);
        r = a.min + c * a.step;
      }
      r = Number(r.toFixed(8));
    } else n = a.key;
    t.set(a.key, String(r));
  }
  if (t.has(e.field)) return Ar(i, t, n);
}
function On(i, e, t, n, a) {
  return h`<select class="room-detail-picker" aria-label=${e} title=${e} ?disabled=${n}
    data-band-focus=${a ?? g}
    @change=${(r) => {
    r.stopPropagation();
    const s = r.currentTarget, o = s.value;
    s.value = "", i.some((c) => c.id === o) && t(o);
  }}>
    <option value="" selected disabled>Choisir une entité</option>
    ${i.map(({ id: r, label: s }) => h`<option value=${r}>${s === r ? s : `${s} · ${r}`}</option>`)}
  </select>`;
}
function Et(i, e, t, n, a, r, s = e, o) {
  return i.length > 1 ? h`<span class=${`${a} room-detail-choice`} title=${s}>
    <span aria-hidden="true">${r}</span>${On(i, e, t, n, o)}
  </span>` : h`<button type="button" class=${a} aria-label=${e} title=${s}
    data-band-focus=${o ?? g}
    ?disabled=${n || !i.length} @click=${(c) => {
    c.stopPropagation(), c.detail <= 1 && i[0] && t(i[0].id);
  }}>${r}</button>`;
}
const Tl = X`
  .room-detail-choice { position:relative; cursor:pointer }
  .room-detail-choice > [aria-hidden=true] { min-width:0; display:contents }
  select.room-detail-picker {
    opacity:0; cursor:pointer; position:absolute; inset:0; width:100%; height:100%; z-index:2;
  }
  .room-detail-choice:has(.room-detail-picker:focus-visible) {
    outline:2px solid var(--noctis-focus); outline-offset:-2px;
  }
`, El = 12e3, Ol = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function is(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && T(
    T(i.services, e),
    t
  ));
}
class Nl {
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
      !a || G(a) === void 0 || (n.command.mode !== void 0 && a.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(a, n.data) && this.finish(t, n, "État confirmé."));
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
  async activate(e, t, n, a, r, s, o) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || s || !a || this.pending.has(t)) return;
    const c = r(), l = En(c, a).find((y) => y.id === t), d = l?.commands.find((y) => y.key === n);
    if (!l || !d || d.pressed || !c?.callService || !is(c, l.domain, d.service)) return;
    const u = e.currentTarget.closest(".command");
    if (d.mode !== void 0 && !o && u?.getAttribute("data-mode") !== d.mode) return;
    const p = u?.querySelectorAll("input") ?? [], m = o ? ts(d, o) : Ar(d, new Map(Array.from(p, ({ name: y, value: z }) => [y, z])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const v = T(c.states, t);
    if (v && d.confirmed(v, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const f = {
      command: d,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, f, "État non confirmé dans le délai prévu."), El)
    };
    this.pending.set(t, f), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, d.service, m, { entity_id: t }, !1), this.pending.get(t) !== f) return;
      f.acknowledged = !0, f.uncertain ? this.finish(t, f, f.uncertain) : this.updateStates(r());
    } catch (y) {
      const z = O(y) && ["unauthorized", "forbidden", "permission_denied"].includes(String(y.code));
      this.finish(t, f, z ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, n, a) {
    const { id: r, label: s } = e, o = this.pending.has(r), c = (u) => a(u, r, t.key), l = `${t.label} — ${s}`;
    if (!t.fields) {
      const u = e.domain === "climate" && t.key !== "on" ? $r(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return h`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${u ? `--mode-accent:${u[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${o || t.pressed ? "true" : g}
        ?disabled=${n} @click=${c}>
        <ha-icon aria-hidden="true" .icon=${u?.[0] ?? `mdi:${Ol[t.key] ?? "tune"}`}></ha-icon>
      </button>`;
    }
    const d = t.fields[0];
    if (d.type === "color") return h`<div class="command swatches">
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${d.key} .value=${J(d.value ?? "#000000")}
          ?disabled=${n || o} @change=${c}>
      </label>
    </div>`;
    if (t.key === "brightness") {
      const u = `${r}:${t.key}`, p = this.gestures.has(u), m = () => {
        const v = this.gestures.get(u);
        this.gestures.delete(u), v === !1 && this.host.requestUpdate(), v === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      };
      return h`<label class="command slider">
        <input type="range" aria-label=${d.label} name=${d.key}
          min=${d.value === void 0 ? d.min - 1 : d.min} max=${d.max} step=${d.step}
          .value=${p ? re : J(String(d.value ?? d.min - 1))}
          aria-valuetext=${p ? re : d.value === void 0 ? J("À régler") : g}
          @pointerdown=${(v) => {
        v.isTrusted && v.isPrimary && v.button === 0 && this.gestures.set(u, !1);
      }}
          @pointerup=${m} @lostpointercapture=${m}
          @pointercancel=${() => {
        m(), this.host.requestUpdate();
      }}
          @blur=${m}
          @input=${(v) => {
        this.gestures.has(u) && this.gestures.set(u, !0);
        const f = v.currentTarget;
        f.valueAsNumber < d.min && (f.valueAsNumber = d.min), f.removeAttribute("aria-valuetext");
      }}
          @keydown=${(v) => {
        v.repeat && v.preventDefault();
      }}
          ?disabled=${n || o} @change=${(v) => {
        m(), c(v);
      }}>
      </label>`;
    }
    return t.fields.every((u) => u.type === "number" && u.value !== void 0) ? h`<div class="setpoints">${Ae(t.fields, (u) => `${t.mode}:${u.key}`, (u) => {
      if (u.type !== "number" || u.value === void 0) return g;
      const p = u.value, m = u.key === "target_temp_low" ? "heat" : u.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", v = (f) => {
        const y = { field: u.key, mode: t.mode, displayed: p, direction: f }, z = `${f > 0 ? "Augmenter" : "Diminuer"} la ${u.label.toLowerCase()} — ${s}`, k = o || !ts(t, y);
        return h`<button type="button" aria-label=${z} title=${z} aria-disabled=${String(n || k)}
            @click=${(x) => {
          !n && !k && a(x, r, t.key, y);
        }}>
            ${f > 0 ? "+" : "−"}</button>`;
      };
      return h`<div class="setpoint" data-tone=${m}>
          <div class="stepper">${v(-1)}<b title=${u.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(p)}°
          </b>${v(1)}</div>
        </div>`;
    })}</div>` : h`<div class="command target" data-mode=${t.mode ?? g}>
      ${t.fields.map((u) => u.type === "number" ? h`
        <label>
          <input type="number" aria-label=${u.label} name=${u.key} .value=${String(u.value ?? "")}
            min=${u.min} max=${u.max} step=${u.step} ?disabled=${n || o}
            @keydown=${(p) => {
      p.key === "Enter" && c(p);
    }}>
        </label>` : g)}
      <button type="button" title=${l} aria-label=${l}
        ?disabled=${n || o} @click=${c}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, a, r, s, o, c = !0) {
    const l = Math.max(1, Math.floor((a + 4) / 328)), d = Math.max(1, Math.floor((r + 1) / 42)), u = l * d, p = e.slice(0, u);
    u > 1 && e.length > u && e.at(-1)?.domain === "climate" && (p[u - 1] = e[e.length - 1]);
    const m = (a + 4) / Math.max(1, Math.min(l, p.length)) - 4, v = (z) => {
      const { id: k, label: x, commands: w } = z, b = t ? "" : this.messages.get(k), A = x.startsWith("Éclairage global : ") ? "Éclairage" : x === s ? z.domain === "light" ? "Lumière" : "Climat" : x, $ = z === p.at(-1) && e.length > u ? e : [z];
      let M = m - 130;
      const _ = [...w].sort((C, S) => +(S.key === "temperature") - +(C.key === "temperature")).filter(({ key: C }) => {
        if (C === "range" || C === "color_temperature") return !1;
        const S = C === "brightness" ? 90 : C === "temperature" ? 128 : 36;
        return M < S ? !1 : (M -= S, !0);
      });
      return h`<section class="equipment-item" aria-label=${x}
        style=${z.mode ? `--hvac:${z.mode.color}` : g}>
        <div class="caption">
          ${c ? h`<strong title=${x}>${A}</strong>` : Et(
        $,
        $.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${x}`,
        this.openDetails,
        t,
        "caption-link",
        A
      )}
          ${z.available ? z.readings.filter((C) => C.inline).slice(0, 1).map(({ narrow: C, description: S, powerIcon: N }) => h`
               <span ?data-power=${!!N} ?data-hvac-reading=${!!z.mode}
                 title=${S} aria-label=${S}>${N ? h`
                <ha-icon aria-hidden="true" .icon=${N} ?data-lit=${N === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${S}</span>` : we(C)}</span>`) : "Indisponible"}
        </div>
        ${Ae(_, ({ key: C, mode: S }) => `${C}:${S}`, (C) => this.command(
        z,
        C,
        t || !is(n, z.domain, C.service),
        o
      ))}
        <span role="status" class="sr-only">${b ?? ""}</span>
        ${c ? f(z, $) : g}
      </section>`;
    }, f = (z, k) => Et(
      k,
      k.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${z.label}`,
      this.openDetails,
      t,
      c ? "more" : "caption-link",
      c ? k.length > 1 && e.length > u ? h`<b>+${e.length - u}</b>` : h`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails",
      t ? "Détails" : this.messages.get(z.id) ?? "Détails"
    ), y = m < 134 || r < 38;
    return h`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
        style=${`--tracks:${y ? 1 : Math.min(l, p.length)}`}>
      ${y ? f(p[0], e) : Ae(p, ({ id: z }) => z, v)}
    </div>`;
  }
}
const Il = X`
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
`, zr = "#ffd8a4";
function Mr({ attributes: i }, e = zr) {
  const { color_mode: t, color_temp_kelvin: n, color_temp: a, rgb_color: r } = i;
  if (t === "color_temp" || t === void 0) {
    const s = typeof n == "number" && n > 0 ? n : typeof a == "number" && a > 0 ? 1e6 / a : void 0;
    if (s && Number.isFinite(s)) {
      const o = Math.max(0, Math.min(1, (s - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * o)}, ${Math.round(169 + 61 * o)}, ${Math.round(96 + 159 * o)})`;
    }
  }
  return t !== "onoff" && t !== "brightness" && Array.isArray(r) && r.length === 3 && r.every((s) => Number.isInteger(s) && s >= 0 && s <= 255) && r.some((s) => s > 0) ? `rgb(${r.join(", ")})` : e;
}
function ql(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  function s(u) {
    const p = T(n, u)?.attributes.entity_id;
    return Array.isArray(p) ? p.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== u) : [];
  }
  function o(u, p) {
    if (!(u === p || r.has(u))) {
      r.add(u);
      for (const m of s(u)) o(m, p);
    }
  }
  function c(u) {
    if (a.has(u)) return;
    a.add(u);
    const p = T(n, u);
    if (!p) return;
    const m = s(u), v = m.filter((f) => ["on", "off"].includes(T(n, f)?.state ?? ""));
    if (v.length && (v.length === m.length || p.state !== "on")) v.forEach(c);
    else if (p.state === "on") {
      t.set(u, p);
      for (const f of m) o(f, u);
    }
  }
  e.forEach(c);
  let l = 0;
  const d = /* @__PURE__ */ new Set();
  for (const [u, p] of t) {
    if (r.has(u)) continue;
    const { brightness: m, color_mode: v, supported_color_modes: f } = p.attributes, z = !(v === "onoff" || Array.isArray(f) && f.length === 1 && f[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, z), z > 0 && d.add(Mr(p));
  }
  return { power: l, color: d.size === 1 ? [...d][0] : zr };
}
const Dl = X`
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
`, ns = "var(--noctis-focus)", Pl = 500;
function en(i, e) {
  const t = T(i?.entities, e), n = T(i?.states, e), a = sr(i, e), r = i?.connected === !1 ? void 0 : n?.state, s = n?.attributes.friendly_name, o = n?.attributes.icon, c = r === "on", l = c ? "turn_off" : "turn_on", d = (c || r === "off") && !!(i?.callService && (!i.services || T(i.services.light, l))), u = c && n ? Mr(n, ns) : ns;
  return {
    id: e,
    on: c,
    actionable: d,
    color: u,
    service: l,
    label: t?.name?.trim() || typeof s == "string" && s.trim() || e,
    icon: t?.icon || typeof o == "string" && o || (a ? "mdi:lightbulb-group-outline" : c ? "mdi:lightbulb-on-outline" : "mdi:lightbulb-outline"),
    status: c ? "Allumée" : r === "off" ? "Éteinte" : "Indisponible"
  };
}
class jl {
  constructor(e, t, n, a) {
    this.host = e, this.hass = t, this.isReadOnly = n, this.openDetails = a, e.addController(this);
  }
  host;
  hass;
  isReadOnly;
  openDetails;
  press;
  pending = /* @__PURE__ */ new Set();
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
        this.stopPress(!0), n.isConnected && !n.disabled && !this.isReadOnly() && this.openDetails(t);
      }, Pl)
    };
    n.setPointerCapture(a.pointer);
  }
  endPress(e, t) {
    const n = this.press;
    n?.pointer === e.pointerId && (n.finished = !0, this.stopPress(t || this.moved(e, n)));
  }
  async activate(e, t) {
    e.stopPropagation();
    const n = this.press;
    if (this.stopPress(!1), this.press = void 0, !e.isTrusted || this.isReadOnly() || !this.host.isConnected || this.pending.has(t) || e.detail > 0 && (n?.id !== t || n.target !== e.currentTarget || n.blocked)) return;
    const a = this.hass(), { actionable: r, service: s } = en(a, t);
    if (!(!a?.callService || !r)) {
      this.pending.add(t), this.host.requestUpdate();
      try {
        await a.callService("light", s, {}, { entity_id: t }, !0);
      } catch {
      } finally {
        this.pending.delete(t), this.host.requestUpdate();
      }
    }
  }
  renderLamp(e, t) {
    const { id: n, label: a, icon: r, status: s, on: o, color: c, actionable: l } = e;
    return h`<button type="button" class=${t ? "lighting-lamp lighting-primary" : "lighting-lamp"}
      data-entity=${n} ?data-on=${o} style=${H({ "--lamp-color": c })}
      aria-label=${t ? `${a}, lumière principale` : a} aria-describedby=${`lighting-state-${n}`}
      aria-pressed=${String(o)} aria-busy=${String(this.pending.has(n))}
      aria-haspopup="dialog" aria-keyshortcuts="ArrowDown ContextMenu Shift+F10"
      ?disabled=${this.isReadOnly() || !l}
      @pointerdown=${(d) => this.startPress(d, n)}
      @pointermove=${(d) => {
      const u = this.press;
      u?.pointer === d.pointerId && this.moved(d, u) && this.stopPress(!0);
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
      !this.isReadOnly() && (d.key === "ArrowDown" || d.key === "ContextMenu" || d.shiftKey && d.key === "F10") && (d.preventDefault(), d.stopPropagation(), this.cancel(), this.openDetails(n));
    }}
      @click=${(d) => {
      this.activate(d, n);
    }}>
      <span class="lighting-icon"><ha-icon aria-hidden="true" .icon=${r}></ha-icon></span>
      <span class="lighting-name">${a}</span>
      <span class="lighting-state" id=${`lighting-state-${n}`}>${s}</span>
    </button>`;
  }
  render(e) {
    const t = this.hass(), n = e.lighting_mode, { primary: a, secondary: r } = Vn(e), s = a ? en(t, a) : void 0, o = r.map((y) => en(t, y)), c = (s ? [s, ...o] : o).filter((y) => y.on), l = c.length, d = zt(t?.areas, e.area), u = e.show_name === !1 ? void 0 : e.name?.trim() || d || "Pièce", p = e.show_area !== !1 && d !== u ? d : void 0, m = e.illumination ?? "horizontal", v = m === "none" ? 0 : (e.illumination_intensity ?? 70) / 100, f = e.background;
    return h`
      ${f && (f.cozy || f.scene || f.url) ? h`<div class="lighting-art">${tr({ ...f, zones: [] }, [])}</div>` : g}
      <div class="room-lighting" data-layout=${n?.layout ?? "horizontal"}
        data-arrangement=${n?.arrangement ?? "line"} data-effect=${m}
        style=${H({ "--lighting-intensity": String(v), "--lighting-title": `${e.title_size ?? 18}px` })}>
        ${n?.global_glow && l && v > 0 ? h`<div class="lighting-halo" aria-hidden="true"
          style=${H({ "--halo-share": String(1 / Math.sqrt(l)) })}>
          ${Ae(c, (y) => y.id, (y, z) => h`<span style=${H({
      "--lamp-color": y.color,
      "--halo-position": `${(z + 0.5) / l * 100}%`
    })}></span>`)}</div>` : g}
        ${u || p ? h`<header class="lighting-heading">
          ${u ? h`<h2>${u}</h2>` : g}
          ${p ? h`<span class="lighting-area">${p}</span>` : g}
        </header>` : g}
        <div class="lighting-controls">
          ${s ? this.renderLamp(s, !0) : h`<div class="lighting-primary lighting-placeholder">
            Choisir une lumière principale</div>`}
          ${o.length ? h`<div class="lighting-secondary" role="group" aria-label="Lumières secondaires">
            ${Ae(o, (y) => y.id, (y) => this.renderLamp(y, !1))}</div>` : g}
        </div>
      </div>`;
  }
}
const Rl = X`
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
    font-size:var(--lighting-title); line-height:1.15;
  }
  .lighting-area { color:var(--noctis-muted); font-size:12px; line-height:1.24; overflow-wrap:anywhere }
  .lighting-art + .room-lighting .lighting-heading {
    border-radius:6px; background:color-mix(in srgb,var(--noctis-surface) 86%,transparent);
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
  .lighting-lamp, .lighting-placeholder {
    position:relative; isolation:isolate; box-sizing:border-box; min-inline-size:0; min-block-size:44px;
    margin:0;
    display:grid; justify-items:center; align-content:center; gap:2px;
    padding:3px 2px; border:1px solid transparent; border-radius:10px;
    background:color-mix(in srgb,var(--noctis-input-surface) 82%,var(--noctis-surface));
    color:var(--noctis-text); font:inherit; line-height:1.15; text-align:center; overflow-wrap:anywhere;
  }
  .lighting-primary {
    border-color:var(--noctis-border);
    background:color-mix(in srgb,var(--noctis-input-surface) 16%,transparent);
    padding-inline:5px;
  }
  .lighting-placeholder { color:var(--noctis-muted); font-size:12px }
  .lighting-lamp:not(:disabled) { cursor:pointer; touch-action:manipulation; user-select:none }
  .lighting-lamp:disabled { cursor:default }
  .lighting-lamp:hover:not(:disabled) { border-color:var(--noctis-muted) }
  .lighting-lamp:focus-visible { outline:2px solid var(--noctis-focus); outline-offset:-3px }
  .lighting-icon { color:var(--noctis-muted); display:grid; place-items:center; min-inline-size:0 }
  .lighting-icon ha-icon { --mdc-icon-size:18px; --ha-icon-display-size:18px }
  .lighting-primary .lighting-icon ha-icon { --mdc-icon-size:27px; --ha-icon-display-size:27px }
  .lighting-name { font-size:12px; font-weight:650; min-inline-size:0 }
  .lighting-primary .lighting-name { font-size:15px }
  .lighting-state { color:var(--noctis-muted); font-size:11px; min-inline-size:0 }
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
`, as = 184, Fl = { up: -45, down: 45, steady: 0 }, Ll = 16;
function ss(i) {
  return h`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${Fl[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class Hl extends pe {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  moreInfo = (e) => {
    e && this.isConnected && !this.inEditor() && Be(this, e);
  };
  panel = new Nl(this, this.moreInfo);
  roomLighting = new jl(this, () => this.homeAssistant, () => this.inEditor(), this.moreInfo);
  temperatureTrend = new fi(() => this.requestUpdate());
  humidityHistory = new fi(() => this.requestUpdate());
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
    return document.createElement(_n);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Mn, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    if (this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.config?.mode === "lighting") {
      const { primary: n, secondary: a } = Vn(this.config);
      (t?.areas !== e?.areas || t?.entities !== e?.entities || t?.connected !== e?.connected || t?.services !== e?.services || !!t?.callService != !!e?.callService || [n, ...a].some((r) => T(t?.states, r) !== T(e?.states, r))) && this.requestUpdate();
      return;
    }
    this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = hl(e);
    const n = this.config.mode === "lighting";
    this.toggleAttribute("noctis-lighting", n), this.roomLighting.cancel(), n !== (t?.mode === "lighting") && (this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.viewportBlockInsets = 0, this.measuredLayout = void 0, this.signature = void 0), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = n ? [] : En(void 0, this.config).filter((o) => o.domain === "climate" || o.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const a = Oe(this.config) === "immersive", r = this.config.mode === "standard" && !this.config.lighting_mode?.legacy_standard;
    this.compact = a || r || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || ot(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((o) => o.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !a && !n), this.toggleAttribute("noctis-immersive", a), a || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = a ? s?.cozy ? { ...s, zones: Kc(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), n ? (this.room = void 0, this.controls = void 0) : this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  get faintBackground() {
    const e = Ve(this.config?.background_opacity);
    return e !== void 0 && e <= Os;
  }
  get lightMeasureColors() {
    return Ns(this.homeAssistant?.themes?.darkMode, !!this.image, this.config?.background_opacity);
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const b = Qc(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(b) && (this.lights = b, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? En(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const a = T(t?.areas, e.area), r = zt(t?.areas, e.area), s = e.name?.trim(), o = e.show_name === !1 ? void 0 : s || r || "Pièce", c = si(t, e.area), l = at(e), d = Oe(e) === "standard" && e.illumination && e.illumination !== "none", u = e.color_icon ?? e.lighting?.show_indicator ?? !0, p = e.lighting || l === "light" || d || u ? Kn(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? p.filter((b) => b.global) : p, v = p[0]?.id, f = T(t?.states, v), y = f?.attributes.icon, z = l === "area" ? a?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof y == "string" && y.trim() ? y : T(t?.entities, v)?.icon || void 0 : void 0, k = ql(t, m.map(({ id: b }) => b)), x = {
      presentation: e.presentation ?? Mn,
      title: o,
      area: e.show_area !== !1 && r !== o ? r : void 0,
      icon: z,
      iconEntity: l === "light" && !z ? f : void 0,
      hasLightIconSlot: l === "light" && !!v,
      iconOn: u && k.power > 0,
      iconColor: u && k.power > 0 ? k.color : void 0,
      illumination: d ? k : void 0,
      metrics: pl(e).flatMap((b) => {
        const A = e.metrics?.[b.key], $ = [], M = Cn(t, b, A, a, c, $);
        if (A?.active_only && !M.active) return [];
        if (A?.opening_visibility === "open" && M.opening !== "open") return [];
        const _ = this.compact && !A?.content && (!A?.mode || A.mode === "auto"), C = _ ? {
          ...A,
          content: "icon",
          mode: b.key === "temperature" ? "value" : "auto"
        } : A;
        _ && b.key === "humidity" && !A?.icon && !M.unavailable && (M.icon = "mdi:water-outline");
        const S = M.value, N = T(t?.states, $[0]), q = e.history?.color_values && b.domain === "sensor" && N && !M.unavailable ? jo(
          e.history,
          b.key,
          N.state,
          N.attributes.unit_of_measurement,
          this.lightMeasureColors
        ) : void 0, j = `${b.label} : ${S}`;
        if (this.compact && b.domain === "sensor" && !M.unavailable) {
          M.value = M.compactValue = M.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const fe = b.key === "humidity" && T(t?.states, $[0]);
          fe && fe.attributes.unit_of_measurement === "%" && (M.value = M.compactValue = `${Math.round(Number(fe.state))}%`);
        }
        const B = b.key === "humidity", U = b.key === "temperature" ? A?.precision ?? 1 : 0, ce = `−88${U ? `,${"8".repeat(U)}` : ""}`;
        let le = N?.attributes.unit_of_measurement;
        b.key === "temperature" && $[0] && (typeof le == "string" ? this.lastTemperatureUnit = { id: $[0], unit: le } : M.unavailable && this.lastTemperatureUnit?.id === $[0] ? le = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const ae = B ? "100%" : `${ce}${le === "K" ? " K" : le === "°F" ? "°F" : "°"}`, Ze = this.compact ? ki(b, {
          ...M,
          icon: b.icon,
          statusIcon: void 0,
          value: b.domain === "sensor" ? ae : "Indisponible",
          compactValue: b.domain === "sensor" ? ae : "Indisp."
        }, C, !0) : void 0;
        return [{
          ids: $,
          field: b.field,
          description: j,
          value: M.unavailable ? void 0 : S,
          comfort: q,
          opening: M.opening,
          console: A?.mode === "console",
          variants: ki(b, M, C, this.compact),
          sizing: Ze
        }];
      })
    };
    if (this.compact) {
      const b = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      x.metrics.sort((A, $) => b.findIndex((M) => M === A.field) - b.findIndex((M) => M === $.field));
    }
    for (const b of fr(t, e)) {
      const { status: A, icon: $, label: M, description: _ } = _l(t, b);
      b.visibility === "open" && A === "closed" || x.metrics.push({
        field: `opening:${b.entity}`,
        ids: [b.entity],
        description: `${M} : ${_}`,
        opening: A,
        legacyGroup: b.legacy_group,
        variants: [{ kind: "icon", icon: $ }]
      });
    }
    if (!this.compact && x.metrics.some((b) => b.legacyGroup)) {
      const b = (A) => {
        const $ = he.findIndex((M) => M.field === A.field || M.key === A.legacyGroup);
        return $ === -1 ? he.length : $;
      };
      x.metrics.sort((A, $) => b(A) - b($));
    }
    const w = JSON.stringify(x);
    w !== this.signature && (this.signature = w, this.compact || (this.measuredLayout = void 0), this.room = x);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    if (this.config?.mode === "lighting") {
      const e = this.config.lighting_mode;
      return e?.layout === "vertical" || e?.arrangement === "stack" ? 184 / 50 : 120 / 50;
    }
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || as) / 50;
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
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, n = getComputedStyle(this), a = (o, c) => {
      const l = parseFloat(n.getPropertyValue(o));
      return Number.isFinite(l) && l >= 0 ? l : c;
    }, r = vl(
      this.viewportSize.width,
      t,
      this.config?.band,
      a("--row-height", a("--ha-section-grid-row-height", 56)) || 56,
      a("--row-gap", a("--ha-section-grid-row-gap", 8))
    );
    (this.recommendation?.side !== r.side || this.recommendation.height !== r.height) && (this.recommendation = r, this.requestUpdate());
    const { height: s } = r;
    this.style.getPropertyValue("--noctis-intrinsic-height") !== `${s}px` && this.style.setProperty("--noctis-intrinsic-height", `${s}px`);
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
      const a = n === "temperature" && Ga(e), r = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, s = n === "temperature" ? this.temperatureTrend : this.humidityHistory, o = (a || r) && me(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${n}`)?.ids[0] : void 0;
      s.sync(this.homeAssistant, o, r, a);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: a, scale: r } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!a || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return g;
    const s = n.coloring === "comfort" && r ? Ro(n, e, r, this.lightMeasureColors) : void 0, o = `comfort-${e}`, c = t?.trace !== void 0, l = s ? `url(#${o})` : "currentColor";
    return h`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? g}
      style=${H({
      color: n[`${e}_color`],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${s ? st`<defs><linearGradient id=${o} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${s.map((d) => st`<stop offset=${d.offset} stop-color=${d.color}/>`)}
      </linearGradient></defs>` : g}
      <path d=${t?.trace ?? a} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && s && t && e === "humidity" && n.temperature !== !1 ? "7 3" : g}/>
      ${t?.terminal ? st`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : g}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!Is(n?.style)) return g;
    const { padding: a, rows: r, side: s, size: o, widths: c } = e, l = r.map((k) => {
      const x = k.filter((w) => w !== "title");
      return x.reduce((w, b) => w + c.get(b), 0) + Math.max(0, x.length - 1) * 3;
    }), d = n?.width === "indicators", u = s ? o : t.width, p = d ? Math.max(...l) : n?.width === "card" ? t.width : u, m = s ? t.height : o;
    if (p <= 0 || m <= 0) return g;
    const v = d ? a : void 0, f = n?.layout === "split", y = (m - (r.length * 47 - 3)) / 2;
    let z;
    return ["temperature", "humidity"].map((k) => {
      const x = { width: p, height: f ? m / 2 : m, inset: v };
      f && (x.half = k === "temperature" ? "top" : "bottom");
      const { path: w } = k === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[k] !== !1 && w) {
        let b = this.historySignatures.get(k);
        (b?.path !== w || b.width !== p || b.height !== x.height) && (b = { path: w, width: p, height: x.height, drawing: Ho(w, p, x.height, k, this.ownerDocument) }, this.historySignatures.set(k, b)), x.trace = b.drawing.trace;
        const A = Math.min(b.drawing.x, p - 4), $ = b.drawing.y, M = $ + (x.half === "bottom" ? x.height : 0), _ = p - A + (v ?? 0), C = d ? a + A : u - _, S = (q) => r.some((j, B) => {
          const U = y + B * 47, ce = j.includes("title") ? u - a : a + l[B];
          return M + 5 > U && M - 5 < U + 44 && q + 5 > a && q - 5 < ce;
        }), N = z && Math.abs(A - z.x) < 10 && Math.abs(M - z.y) < 10;
        if (A >= 4 && $ >= 4 && $ <= x.height - 4) {
          const q = !(N && z?.ltr) && !S(_), j = !(N && z?.rtl) && !S(C);
          if (q || j) {
            const B = k === "humidity" ? qs(A, $, 3) : `M${A - 1} ${$ + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            x.terminal = { path: B, ltr: q, rtl: j }, z = { x: A, y: M, ltr: q, rtl: j };
          }
        }
      }
      return this.graph(k, x);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((a) => {
      if (this.observer === n) {
        for (const { target: r, contentRect: { width: s, height: o }, borderBoxSize: c, contentBoxSize: l } of a)
          if (r === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), r === e) {
            const d = Math.max(0, (c[0]?.blockSize ?? o) - (l[0]?.blockSize ?? o));
            (s !== this.viewportSize?.width || o !== this.viewportSize.height || d !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: s, height: o }, this.viewportBlockInsets = d, this.sizeImage();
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
    const r = this.renderRoot.querySelectorAll(".measure-strip .metric-body:not([data-emphasis])");
    let s = 0;
    const o = e.map((k) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: k.variants.map((x) => r[s++].offsetWidth + 1 + (this.measuredWithLegacyTrend && this.trendFor(k) && (x.value || x.kind === "icon") ? Ll + (x.value ? 0 : 2) : 0))
    }));
    if (this.compact) {
      const k = Object.fromEntries(e.map(({ field: b }, A) => [b, o[A].widths])), x = Object.fromEntries(["show_temperature", "show_humidity"].map((b) => [
        b,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${b}]`)].map((A) => A.offsetWidth + 1)
      ])), w = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (w !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(k) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(x)) && (this.headingWidth = w, this.bandWidths = k, this.emphasisWidths = x, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, d = l - 2 * ee.padding, u = this.controls?.length ?? 0, p = (n ? ee.titleHeight + ee.gap : 0) + (e.length ? ee.metricHeight + ee.gap : 0), m = Math.max(1, Math.floor((d - p + 1) / 42)), v = Math.max(1, Math.floor((c - 4) / 328)), f = u && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      d,
      c < 142 ? 40 : Math.min(m, Math.ceil(u / v)) * 42 - 1
    ))) : 0, y = l - (f ? f + ee.gap : 0);
    this.equipmentHeight !== f && (this.equipmentHeight = f);
    const z = $l({ width: c, height: y }, o, t, !!n, !!a);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(z) && (this.measuredLayout = z);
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
    if (e.field === "show_temperature" && e.value && Ga(this.config))
      return this.temperatureTrend.direction;
  }
  cancelHold() {
    this.hold !== void 0 && clearTimeout(this.hold), this.hold = void 0;
  }
  detailTargets(e) {
    return [...new Set(e)].map((t) => {
      const n = T(this.homeAssistant?.states, t), a = T(this.homeAssistant?.entities, t), r = n?.attributes.friendly_name;
      return { id: t, label: a?.name ?? (typeof r == "string" && r.trim() ? r : t) };
    });
  }
  climateContents(e) {
    const t = this.config?.climate ?? {}, n = ot(t), a = e.mode?.key === "auto" && e.compactRange && e.readings.some((f) => f.kind === "mode" && f.inline && f.automatic) && e.readings.some((f) => f.kind === "setpoint" && f.inline && f.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || a)) return;
    const r = e.bandMode, s = n.band_icon, o = n.band_name ? r?.key === "heat_cool" ? "Chaud / froid" : r?.label ?? "Indisponible" : "", c = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, d = Math.max(l?.length ?? 0, ...c?.map((f) => f.length) ?? []), u = d ? 8 * d + (c ? 31 : 9) : 0, p = o ? o.length * 8 + 8 : 0, m = Math.max(44, (s ? 25 : 0) + p + u + 6), v = c ? h`<span class="band-dual" aria-hidden="true">${c.map((f, y) => h`
      <span data-tone=${y ? "cool" : "heat"}><ha-icon .icon=${y ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${f}</span>`)}</span>` : l ? h`<span>${l}</span>` : g;
    return { icon: s, name: o, targets: v, width: m, targetWidth: u, nameWidth: p, mode: r };
  }
  shortcut(e, t, n, a = !0, r = !1, s = !1) {
    const { id: o, domain: c, commands: l, label: d, compactIcon: u, indicator: p, compactValue: m, compactRange: v, power: f } = e, y = l.filter((D) => D.key === "on" || D.key === "off"), z = a && c === "light" && y.length > 0 && !this.config?.lighting?.tap_details, k = () => this.moreInfo(o), { pending: x, message: w } = this.panel.feedback(o), b = z ? y.length === 1 ? y[0].label : "Marche / arrêt" : "Détails", A = z ? T(this.homeAssistant?.states, o)?.state : void 0, $ = `${b}:${A ?? ""}`, M = e.readings.filter((D) => D.inline), _ = r ? void 0 : M.find((D) => D.kind === "mode"), C = M.find((D) => D.kind === "setpoint"), S = this.climateContents(e), N = S ? S.mode : _ ? e.mode : void 0, q = _?.automatic, j = M.some((D) => D.kind === "power") && f ? f === "on" ? "Allumé" : "Éteint" : void 0, B = m ?? v?.join(" – "), U = [`${b} — ${n?.title ?? d}`, N?.label ?? j, B].filter(Boolean).join(" · "), ce = e.available ? c === "climate" && !_ && !S ? "mdi:thermostat" : u ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", le = t && C?.automatic ? v : void 0, ae = _ && !q ? t ? _.normal : _.narrow : void 0, Ze = !r && (c === "light" || !ae && (!t || !C || !!_)), fe = (D, ne) => {
      const de = D.getBoundingClientRect();
      return ne.clientX >= de.left && ne.clientX < de.right && ne.clientY >= de.top && ne.clientY < de.bottom;
    }, Bt = h`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${o}
      style=${H({ "--lamp": n ? this.room?.iconColor : p, "--hvac": N?.color })}
      ?data-on=${n ? n.on : !!p}
      data-hvac-mode=${N?.key ?? g}
      ?data-selected=${!!S}
      ?data-setpoint-slot=${!S && t && c === "climate" && !ae && (_ || !e.available) && !(le && q)}
      data-light-state=${f ?? g}
      title=${w ?? U}
      aria-label=${U} aria-busy=${String(x)} ?disabled=${this.inEditor()}
      @pointerdown=${(D) => {
      if (this.cancelHold(), this.cancelTap = !D.isPrimary || D.button !== 0, this.pressed = D.isTrusted && !this.cancelTap ? { target: D.currentTarget, action: $ } : void 0, this.cancelTap || !D.isTrusted) return;
      const ne = D.currentTarget;
      ne.setPointerCapture(D.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold();
        const de = c !== "light" || !this.config?.lighting?.disable_hold;
        ne.isConnected && fe(ne, D) && de && k();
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
      const ne = this.pressed?.target === D.currentTarget && this.pressed?.action === $;
      if (this.pressed = void 0, !D.isTrusted || D.detail && (this.cancelTap || !ne) || this.inEditor()) return;
      if (!z) {
        D.detail <= 1 && k();
        return;
      }
      const de = T(this.homeAssistant?.states, o)?.state;
      de !== "on" && de !== "off" || this.panel.activate(
        D,
        o,
        de === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${S ? h`
          ${S.icon ? h`<ha-icon aria-hidden="true" .icon=${ce}></ha-icon>` : g}
          ${S.name && (t || !S.icon && !S.targetWidth) ? h`<span>${S.name}</span>` : g}
          ${t || s || !S.icon ? S.targets : g}` : h`
        ${n ? n.icon : Ze && !(le && q) ? h`<ha-icon aria-hidden="true"
          .icon=${x ? "mdi:clock-outline" : ce}></ha-icon>` : g}
        ${ae ? we(ae, !1, " :") : g}
        ${t && q && N?.key === "off" ? h`<span>${N.label}</span>` : g}
        ${le ? h`<span class="band-dual" aria-hidden="true">${le.map((D, ne) => h`
          <span data-tone=${ne === 0 ? "heat" : "cool"}>
            ${q && N?.key === "heat_cool" ? h`<ha-icon .icon=${ne === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : g}${D}
          </span>`)}</span>` : t && C && B ? C.automatic ? h`<span>${B}</span>` : we(C.normal, !1, " :") : g}
        ${t && c === "climate" ? M.filter((D) => D.kind === "equipment-temperature" && !D.automatic).map((D) => we(D.normal, !1, " :")) : g}`}
    </button>`;
    return ut(o, c === "light" ? h`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== g}>
       ${Bt}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : g}
    </div>` : Bt);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: a, power: r } = e, s = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return g;
    if (s) return h`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${r === "on" ? a ?? "Allumé" : r === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(p) => {
      p.detail <= 1 && this.moreInfo(t);
    }}>
      ${s !== "value" ? h`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : g}
      ${s !== "icon" ? a ?? (r === "on" ? "On" : r === "off" ? "Off" : "—") : g}</button>`;
    const o = e.readings.filter((p) => p.inline), c = o.some((p) => p.kind === "brightness"), l = o.filter((p) => p.kind === "brightness" || !p.automatic || p.kind === "power" && !c), d = !e.available && (me(this.config?.lighting?.readings?.power) || me(this.config?.lighting?.readings?.brightness)), u = r === "on" ? "Allumé" : r === "off" ? "Éteint" : void 0;
    return l.length || d ? h`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, u, a].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(p) => {
      p.detail <= 1 && this.moreInfo(t);
    }}>${l.map((p) => p.automatic ? p.kind === "brightness" ? a : u : we(p.normal, !1, " :"))}${d ? "Indisp." : g}</button>` : g;
  }
  renderBand(e, t, n) {
    const a = this.controls ?? [], r = a.filter((E) => E.domain === "climate" ? t.climate?.information !== !1 : E.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), s = a.filter((E) => E.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && s.length === 1 && r.push(s[0]);
    const o = t.show_more === !1 && t.lighting?.information === void 0 && !r.some((E) => E.domain === "light") ? a.find((E) => E.domain === "light") : void 0;
    o && r.unshift(o);
    const c = a, l = r.find((E) => E.domain === "light"), d = this.inEditor(), u = [], p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), v = e.icon ? h`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? h`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? h`<span class="area-icon" aria-hidden="true"></span>` : g, f = !!t.room_icon || at(t) === "none", y = !e.icon && !e.iconEntity, z = !e.title && !e.area && l && f && y ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, k = [e.title, e.area].filter(Boolean).join(" · ") || z || (t.room_icon && v !== g ? l?.label || "Pièce" : ""), x = l ? this.lightReadingShortcut(l) : g;
    if (!l && t.lighting?.information && s.length > 1 && me(t.lighting.readings?.power)) {
      const E = s.filter((K) => K.power === "on").length, P = t.lighting.display ?? "both", F = P === "both" ? 68 : 44;
      u.push({ key: "light-reading", minimum: F, width: F, priority: 5, render: () => Et(s, "Détails des éclairages", this.moreInfo, d, "brightness-shortcut", h`
          ${P !== "value" ? h`<ha-icon .icon=${E ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : g}
          ${P !== "icon" ? s.every((K) => K.available) ? `${E}/${s.length}` : "—" : g}`) });
    }
    const w = r.find((E) => E.domain === "climate"), b = t.climate?.hide_icon_when_off === !0 && w?.available === !0 && T(this.homeAssistant?.states, w.id)?.state === "off", A = n.width < 225 ? 58 : v !== g ? 84 : 62, $ = v === g ? 16 : 43;
    k && u.push({
      key: "title",
      minimum: A,
      width: A,
      priority: 1,
      preferred: Math.max(A, this.headingWidth + $),
      fallback: !!l,
      render: () => {
        const E = h`<div class="identity" ?data-icon-pending=${z && e.hasLightIconSlot}
        title=${k}>
        ${e.title ? h`<h2>${e.title}</h2>` : g}
        ${e.area ? h`<div class="area">${e.area}</div>` : g}
        ${z ? h`<span>${z}</span>` : g}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: E, icon: v, on: e.iconOn, title: k },
          !o
        ) : h`<div class="static-identity" ?data-on=${e.iconOn}>
          ${v}
          ${E}
        </div>`;
      }
    });
    for (const E of e.metrics) {
      const { ids: P, description: F, variants: K, field: L } = E, W = this.bandWidths[L];
      if (E.console || !W || !P.length && !E.value) continue;
      const te = this.trendFor(E), Z = K.map((Q, be) => ({ variant: Q, index: be, width: Math.max(44, W[be]), trend: void 0 })), ft = te ? [
        ...Z.flatMap(({ variant: Q, index: be }) => Q.value || Q.kind === "icon" ? [{ variant: Q, index: be, width: Math.max(44, W[be] + 17), trend: te }] : [])
      ] : Z, qe = () => ft.find((Q) => Q.width <= de.get(L)), Me = L === "show_temperature" || L === "show_humidity";
      Me && p.set(L, () => {
        const Q = qe();
        return (this.emphasisWidths[L]?.[Q.index] ?? 1 / 0) + (Q.trend ? 18 : 0);
      });
      const Je = ft.map((Q) => Q.width), Wt = te === "up" ? "en hausse" : te === "down" ? "en baisse" : "stable";
      u.push({
        key: L,
        minimum: Math.min(...Je),
        width: Je[0],
        alternatives: Je,
        priority: L === "show_temperature" ? 2 : L === "show_humidity" ? 4 : L === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: Q, trend: be } = qe(), Sr = Me && !E.value && !!Q.value, bt = this.detailTargets(P), Se = bt.length > 1, Xn = Se ? Za`span` : Za`button`;
          return fl`
          <${Xn} type=${Se ? g : "button"} data-metric=${L} data-band-focus=${Se ? g : L}
            class=${Se ? "metric room-detail-choice" : "metric"} data-opening=${E.opening ?? g}
            ?data-ambient-unavailable=${Me && !E.value}
            style=${H({ "--measure-color": E.comfort })}
            data-opening-entity=${L.startsWith("opening:") ? P[0] : g}
           title=${be ? `${F} · Tendance ${Wt}` : F}
          data-variant=${Q.kind}
           aria-label=${Se ? g : be ? `${F} · Tendance ${Wt}` : F}
           ?disabled=${!Se && (d || !bt.length)}
           @click=${(Cr) => {
            !Se && Cr.detail <= 1 && bt[0] && this.moreInfo(bt[0].id);
          }}>
           <span class="metric-body" ?data-emphasis=${m.has(L)} aria-hidden="true">
             ${Sr ? h`<span class="value ambient-unavailable">Indisp.</span>` : we(Q, !1, "", Me, be ? ss(be) : void 0)}
           </span>
           ${Q.value && L === "show_temperature" ? this.graph("temperature") : Q.value && L === "show_humidity" ? this.graph("humidity") : g}
           ${Se ? On(bt, F, this.moreInfo, d, L) : g}
        </${Xn}>`;
        }
      });
    }
    for (const E of r) {
      if (E === l && k) continue;
      const P = E === w && b, F = this.climateContents(E);
      if (F) {
        const { icon: Z, name: ft, width: qe, targetWidth: Me } = F;
        if (P || !Z && !ft && !Me) continue;
        const Je = qe - F.nameWidth;
        u.push({
          key: "climate",
          width: qe,
          minimum: Z ? 44 : Math.max(44, Me || qe),
          alternatives: Z && ft && Me ? [qe, Je] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Wt) => this.shortcut(E, Wt, void 0, !1, !1, q.widths.get("climate") === Je)
        });
        continue;
      }
      const K = E.readings.some((Z) => Z.inline && (Z.kind === "setpoint" && (E.compactValue || E.compactRange) || Z.kind === "equipment-temperature" && !Z.automatic));
      if (P && !K) continue;
      const L = E.domain === "light" ? x !== g : P ? K : t.climate?.show_target_temperature !== !1 && me(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && me(t.climate.readings.current_temperature), W = E.domain === "climate" && E.readings.some((Z) => Z.inline && !Z.automatic), te = W || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      u.push({
        key: E.domain,
        minimum: P ? te : 44,
        width: L ? E.domain === "climate" ? te : 106 : 44,
        priority: E === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !P,
        render: (Z) => this.shortcut(E, Z && L || W, void 0, E !== o, P)
      });
    }
    if (k && x !== g) {
      const E = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((P) => me(P) && (P.content || P.mode && P.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: E,
        width: E,
        priority: 7,
        render: () => x
      });
    }
    const M = e.metrics.some((E) => E.console);
    if (!u.length && !c.length && !M && !this.image) return g;
    const C = l && !d ? this.panel.feedback(l.id).message : void 0, S = this.detailTargets([...c.map((E) => E.id), ...e.metrics.flatMap((E) => E.ids)]);
    S.length && t.show_more !== !1 && u.push({
      key: "more",
      minimum: 44,
      width: 44,
      priority: 0,
      fallback: !0,
      render: () => Et(S, "Détails de la pièce et des équipements", this.moreInfo, d, "more", "…", void 0, "more")
    });
    const N = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((P) => P.field.startsWith("opening:"))) {
        const P = ["title", ...zn(t, !k), "more", "console"], F = new Map(
          e.metrics.filter((W) => W.legacyGroup).map((W) => [W.field, W.legacyGroup])
        ), K = (W) => {
          if (W === "light" || W === "light-reading") return "lighting";
          const te = W.startsWith("opening:") ? F.get(W) ?? "openings" : W.startsWith("show_") ? W.slice(5) : W, Z = t.indicator_order;
          return An(te) && Z?.includes("openings") && !Z.includes(te) ? "openings" : te;
        }, L = (W) => {
          const te = K(W), Z = F.get(W) ?? W.slice(5);
          return P.indexOf(te) * 3 + (te !== "openings" || Z === "doors" ? 0 : Z === "windows" ? 1 : 2);
        };
        u.sort((W, te) => L(W.key) - L(te.key));
      }
      const E = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return Ya(n, E, u, !!this.image);
    };
    let q = N();
    if (b && w && !ot(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !q.widths.has("climate") && t.show_more === !1 && !(l && q.widths.has(k ? "title" : "light"))) {
      const E = u.findIndex((F) => F.key === "climate"), P = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => h`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${w.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${d}
          @click=${(F) => {
          F.detail <= 1 && this.moreInfo(w.id);
        }}>Climat</button>`
      };
      E >= 0 ? u.splice(E, 1, P) : u.push(P), q = N();
    }
    const j = l && l !== o && !t.lighting?.tap_details && l.commands.some((E) => E.key === "on" || E.key === "off"), B = l && q.widths.has(k ? "title" : "light") && (!j || !t.lighting?.disable_hold), U = q.widths.has("light-reading"), ce = s.some((E) => l ? E !== l || !(B || U) : !U), le = !q.widths.has("climate") && c.some((E) => E.domain === "climate");
    if (t.show_more === !1 && (M || ce || le)) {
      const E = this.detailTargets([
        ...e.metrics.filter((P) => P.console).flatMap((P) => P.ids),
        ...c.map((P) => P.id)
      ]);
      E.length && u.push({
        key: "console",
        minimum: 44,
        width: 72,
        priority: M ? -1 : 0,
        fallback: !0,
        render: (P) => Et(
          E,
          M ? "Ouvrir la console de la pièce" : "Fiches des équipements",
          this.moreInfo,
          d,
          "console-access",
          P ? "Détails" : "Infos",
          void 0,
          "console"
        )
      }), q = N();
    }
    const { side: ae, overlay: Ze, padding: fe, blockPadding: Bt, size: D } = q, ne = !this.image && t.band !== "side" && n.width >= 225 && Ya({ width: n.width, height: 104 }, t.band, u, !1).rows.length === 2, de = new Map(q.widths);
    for (const E of q.rows) {
      let P = (ae ? D : n.width) - 2 * fe - 3 * (E.length - 1) - E.reduce((F, K) => F + (K === "title" ? u.find((L) => L.key === K).preferred : q.widths.get(K)), 0);
      for (const F of ["show_temperature", "show_humidity"]) {
        if (!E.includes(F)) continue;
        const K = q.widths.get(F), L = Math.max(0, (p.get(F)?.() ?? 1 / 0) - K);
        L <= Math.max(0, P) && (m.add(F), q.widths.set(F, K + L), P -= L);
      }
    }
    const Yn = (E) => {
      const P = u.find((K) => K.key === E), F = q.widths.get(E);
      return h`<div class=${E === "title" ? "band-identity" : "cell"} data-band-group=${E}
        style=${H({ width: `${F}px` })}>${P.render(F === P.width)}</div>`;
    };
    return h`
      ${this.image ? h`<div class="art" style=${H({
      bottom: !ae && !Ze ? `${pr}px` : void 0,
      right: ae ? `${Zn(n.width)}px` : void 0
    })}>${tr(this.image, this.lights)}</div>` : g}
       ${q.rows.length ? h`<div class="band" ?data-side=${ae} ?data-overlay=${Ze} ?data-immersive=${!!this.image}
        ?data-faint-background=${this.faintBackground}
        ?data-two-rows=${ne}
        style=${H({
      "--lamp": e.iconColor,
      width: ae ? `${D}px` : void 0,
      height: ae ? void 0 : `${D}px`,
      padding: `${Bt}px ${fe}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(q, n)}
        ${q.rows.map((E) => {
      const P = E.filter((F) => F !== "title");
      return h`<div class="band-row">
            ${E.includes("title") ? Yn("title") : g}
            ${P.length ? h`<div class="band-indicators">${Ae(P, (F) => F, Yn)}</div>` : g}
          </div>`;
    })}
        <span class="sr-only" role="status">${C}</span>
       </div>` : g}
    `;
  }
  render() {
    if (this.config?.mode === "lighting")
      return pi(
        "Éclairage de la pièce",
        this.roomLighting.render(this.config),
        this.config.background_opacity,
        this.config.background_blur
      );
    const e = this.room, t = this.measuredLayout, n = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return pi("Noctis Room Card", h`
      ${e?.illumination && this.config ? h`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${H({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : g}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? h`<div class="heading-probe" style=${H({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? h`<b>${e.title}</b>` : g}${e.area ? h`<small>${e.area}</small>` : g}
          </div>` : g}
          ${e?.metrics.map(({ field: a, variants: r, sizing: s }) => (s ?? r).map((o) => h`
            <div class="metric-body" data-probe-metric=${a}>${we(o, !0)}</div>
            ${this.compact && (a === "show_temperature" || a === "show_humidity") ? h`<div class="metric-body" data-emphasis data-probe-metric=${a}>${we(o, !0, "", !0)}</div>` : g}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? h`
        <div class="content" ?data-readonly=${this.inEditor()} style=${H({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + ee.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? h`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? h`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? h`
            <ul class="metrics" role="list" style=${H({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: a, variant: r }) => {
      const s = e.metrics[a], o = s.variants[r], c = this.trendFor(s), l = s.field === "show_temperature" || s.field === "show_humidity";
      return h`
                   <li class="metric" data-metric=${s.field} data-variant=${o.kind} data-opening=${s.opening ?? g}
                      ?data-ambient-unavailable=${l && !s.value}
                      style=${H({ "--measure-color": s.comfort })}
                      data-opening-entity=${s.field.startsWith("opening:") ? s.ids[0] : g}
                      title=${s.description}>
                     <div class="metric-body" aria-hidden="true">
                       ${we(o, !1, "", l, c ? ss(c) : void 0)}
                     </div>
                    <span class="sr-only">${s.description}</span>
                    ${s.ids.length > 1 ? On(this.detailTargets(s.ids), s.description, this.moreInfo, this.inEditor()) : s.ids.length === 1 ? h`<button class="metric-info" type="button" aria-label=${s.description}
                        ?disabled=${this.inEditor()} @click=${(d) => {
        d.detail <= 1 && this.moreInfo(s.ids[0]);
      }}></button>` : g}
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && n && this.controls ? h`
        <div class="equipment-slot" style=${H({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * ee.padding,
      n,
      e?.title,
      (a, r, s, o) => {
        this.panel.activate(a, r, s, this.config, () => this.homeAssistant, this.inEditor(), o);
      },
      this.config?.show_more
    )}
        </div>
      ` : g}
    `, this.config?.background_opacity, this.config?.background_blur);
  }
  static styles = [Bn, Hn, al, Il, Tl, X`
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
      --noctis-intrinsic-height: ${se(as)}px;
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
  `, yl, Dl, Rl];
}
const rs = { primary: "Lampe principale", secondary: "Ajouter une lumière" };
function Ul(i, e, t, n, a) {
  const { primary: r, secondary: s } = Vn(e), o = gt(i, e.area), l = (t ? [.../* @__PURE__ */ new Set([...o, ...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])] : o).filter(lt), d = i && customElements.get("ha-selector"), u = (b) => {
    const A = T(i?.states, b)?.attributes.friendly_name;
    return T(i?.entities, b)?.name?.trim() || typeof A == "string" && A.trim() || b;
  }, p = (b) => {
    const A = T(i?.states, b)?.state;
    return [sr(i, b) ? "Groupe" : "", i?.states && A !== "on" && A !== "off" ? "Indisponible" : ""].filter(Boolean).join(" · ");
  }, m = (b) => {
    if (r === b) return;
    const A = b === void 0 ? -1 : s.indexOf(b);
    if (A < 0) {
      a({ primary: b });
      return;
    }
    const $ = [...s];
    $.splice(A, 1, ...r ? [r] : []), a({ primary: b, secondary: $ });
  }, v = (b) => {
    b !== r && !s.includes(b) && a({ secondary: [...s, b] });
  }, f = (b, A, $) => {
    const M = A + $;
    if (M < 0 || M >= s.length) return;
    const _ = [...s];
    [_[A], _[M]] = [_[M], _[A]];
    const C = b.getRootNode(), S = C instanceof ShadowRoot && C.activeElement === b;
    a({ secondary: _ }), S && requestAnimationFrame(() => {
      b.isConnected && (!C.activeElement || C.activeElement === b) && b.focus();
    });
  }, y = (b) => {
    const A = b === "primary", $ = A ? r : void 0, M = A ? [.../* @__PURE__ */ new Set([...l, ...s])] : l.filter((S) => S !== r && !s.includes(S)), _ = $ ? [.../* @__PURE__ */ new Set([...M, $])] : M, C = (S) => {
      lt(S) && M.includes(S) ? A ? m(S) : v(S) : A && (S == null || S === "") && m(void 0);
    };
    if (d) {
      const S = Lt(i, `lighting_${b}`, rs[b], {
        entity: { filter: [{ domain: "light" }], include_entities: _ }
      }, $, C);
      return A ? S : ut([...s].sort().join(","), S);
    }
    return h`<label>${rs[b]}<select data-value=${$ ?? ""} @change=${(S) => C(S.currentTarget.value)}>
      <option value="">${A ? "Choisir…" : "Ajouter…"}</option>
      ${_.map((S) => h`<option value=${S}>${u(S)}</option>`)}
    </select></label>`;
  }, z = (b) => {
    const A = b === "primary", $ = `lighting-manual-${b}`, M = (_) => {
      const C = _.value.trim(), S = lt(C) ? !A && (r === C || s.includes(C)) ? "Cette lampe est déjà sélectionnée." : "" : "Saisissez un identifiant au format light.nom.";
      _.setCustomValidity(S), _.reportValidity() && (_.value = "", A ? m(C) : v(C));
    };
    return h`<div class="lighting-manual">
      <label for=${$}>${A ? "Identifiant de la lumière principale" : "Identifiant d’une lumière secondaire"}</label>
      <input id=${$} placeholder="light.nom" autocapitalize="off" spellcheck="false"
        @input=${(_) => _.currentTarget.setCustomValidity("")}
        @keydown=${(_) => {
      _.key === "Enter" && (_.preventDefault(), _.stopPropagation(), M(_.currentTarget));
    }}>
      <button type="button" @click=${(_) => {
      const C = _.currentTarget.previousElementSibling;
      C instanceof HTMLInputElement && M(C);
    }}>${A ? "Choisir comme principale" : "Ajouter aux secondaires"}</button>
    </div>`;
  }, k = r && p(r), x = s.map(u), w = /* @__PURE__ */ new Map();
  for (const b of x) w.set(b, (w.get(b) ?? 0) + 1);
  return h`<section class="lighting-sources" aria-label="Lampes de la carte">
    ${!e.area && !t ? h`<small>Choisissez une zone pour afficher ses lampes.</small>` : e.area && !t && !l.length ? h`<small>Aucune lumière trouvée dans cette zone.</small>` : g}
    ${y("primary")}
    ${k ? h`<small data-selected-light=${r}>${u(r)} · ${k}</small>` : g}
    <div class="lighting-secondary-editor">
      <strong>Lumières secondaires</strong>
      ${s.length ? h`<ol role="list" aria-label="Lumières secondaires" class="lighting-order">
        ${Ae(s, (b) => b, (b, A) => {
    const $ = x[A], M = w.get($) === 1 ? $ : `${$} (${b})`, _ = `lighting-order-position-${b}`, C = p(b);
    return h`<li data-selected-light=${b}>
            <div class="lighting-order-name">${$}${C ? h`<small>${C}</small>` : g}</div>
            <span class="sr-only" id=${_}>Position ${A + 1} sur ${s.length}</span>
            <div class="lighting-order-actions">
              <button type="button" aria-label=${`Monter ${M}`} title="Monter"
                aria-describedby=${_} aria-disabled=${String(A === 0)}
                @click=${(S) => f(S.currentTarget, A, -1)}>↑</button>
              <button type="button" aria-label=${`Descendre ${M}`} title="Descendre"
                aria-describedby=${_} aria-disabled=${String(A === s.length - 1)}
                @click=${(S) => f(S.currentTarget, A, 1)}>↓</button>
              <button type="button" aria-label=${`Retirer ${M}`} title="Retirer"
                @click=${() => a({ secondary: s.filter((S) => S !== b) })}>×</button>
            </div>
          </li>`;
  })}
      </ol>` : g}
      ${y("secondary")}
    </div>
    <details><summary>Autres zones et identifiants</summary><fieldset>
      <label class="source-option">
        <input type="checkbox" .checked=${t}
          @change=${(b) => n(b.currentTarget.checked)}>
        Afficher les lumières des autres zones
      </label>
      ${z("primary")}
      ${z("secondary")}
    </fieldset></details>
  </section>`;
}
const Bl = X`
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
function Ce(i) {
  return Object.entries(i).map(([e, t]) => h`<option value=${e}>${t}</option>`);
}
function R(i) {
  return i.currentTarget.value;
}
class Wl extends pe {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  allLightingZones = !1;
  navigation = new Ii(this);
  setConfig(e) {
    dr(e), this.config = e;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new fi(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && Oe(e) !== "lighting" && e.ambient_enabled !== !1 && e.show_temperature !== !1 && V(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      Cn(
        this.hass,
        he[0],
        t,
        T(this.hass?.areas, e.area),
        si(this.hass, e.area),
        n
      );
      const a = e.history;
      this.trend.sync(this.hass, n[0], a?.style && a.style !== "off" && a.temperature !== !1 && a.opacity !== 0 ? a.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Oi(this, e);
  }
  selector(e, t, n, a, r) {
    return this.hass && customElements.get("ha-selector") ? Lt(this.hass, Object.keys(t)[0], e, t, n, a) : r();
  }
  changeText(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t ? n[e] = t : delete n[e], this.changeConfig(n);
  }
  changeMetric(e, t, n) {
    if (!this.config) return;
    const a = { ...this.config.metrics }, r = { ...a[e] };
    n === void 0 ? Reflect.deleteProperty(r, t) : r[t] = n, Object.keys(r).length ? a[e] = r : delete a[e];
    const s = { ...this.config, metrics: a };
    Object.keys(a).length || delete s.metrics, this.changeConfig(s);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, a, r, s = !0, o) {
    const c = (b) => typeof o == "string" ? b === o : o?.has(b), l = Qt(this.hass, t, this.config?.area).filter((b) => !c(b.id)), d = l.filter((b) => b.local && b.matching), u = typeof t != "string" && mr(t, si(this.hass, this.config?.area)), p = typeof t != "string" && Sn(t, T(this.hass?.areas, this.config?.area)), m = t === "light" || t === "climate", v = m ? gt(this.hass, this.config?.area).filter((b) => b.startsWith(`${t}.`)) : t === "opening" ? br(this.hass, this.config?.area) : [], f = t === "opening" ? v : d.map((b) => b.id), y = m ? Ai(this.hass, this.config?.area, t).filter((b) => !c(b)) : p ? [p] : f.length === 1 ? f : [], z = n ?? (s ? y : []), k = this.searches.get(e) ?? "", x = this.advanced.has(e), w = l.filter((b) => !z.includes(b.id) && (x || b.matching) && b.label.toLowerCase().includes(k.toLowerCase()));
    return h`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !p && u ? h`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : g}
      ${n === void 0 && p ? h`<small>Référence définie dans Home Assistant.</small>` : g}
      ${n === void 0 && !p && s && (m ? v.length : f.length) > 1 ? h`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : g}
      ${z.length ? z.map((b) => h`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${l.find((A) => A.id === b)?.label ?? b}
          ${this.sourceUnavailable(b) ? " · indisponible" : ""}</span>
        <button type="button" aria-label=${`Retirer ${b}`} @click=${() => r(z.filter((A) => A !== b))}>×</button>
      </div>`) : h`<small>Aucune sélection</small>`}
      ${l.length > 10 || k ? h`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${J(k)} @input=${(b) => {
      this.searches.set(e, R(b)), this.requestUpdate();
    }}>` : g}
      <select aria-label=${e} data-value="" @change=${(b) => {
      const A = R(b);
      w.some(($) => $.id === A) && (this.searches.delete(e), r(a ? [...z, A] : [A]));
    }}><option value="">${a ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((b) => h`<optgroup label=${b ? "Dans la zone" : "Autres entités"}>
          ${w.filter((A) => A.local === b).slice(0, 100).map((A) => h`<option value=${A.id}>${A.label}</option>`)}
        </optgroup>`)}
      </select>
      ${w.length > 100 ? h`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : g}
      ${s && n !== void 0 ? h`<button type="button" @click=${() => r(void 0)}>Suivre la zone</button>` : g}
      ${l.some((b) => !b.matching) ? this.checkbox("Avancé : inclure les entités atypiques", x, (b) => {
      b ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : g}
    </div>`;
  }
  sourceUnavailable(e) {
    const t = T(this.hass?.states, e);
    return this.hass?.states && (!t || ["unavailable", "unknown"].includes(t.state));
  }
  category(e, t, n, a, r = t) {
    return h`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${J(t)}
          @change=${(s) => n(s.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${r ? a : g}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = e.openings?.items ?? fr(this.hass, e), n = lr(e), a = !n.length, r = e.openings?.enabled ?? (!!e.openings || n.some((p) => ai(e, p) && V(e.metrics?.[p.key]) && e.metrics?.[p.key]?.opening_visibility !== "hidden")), s = (p) => this.changeConfig({ ...e, openings: { ...e.openings ?? { enabled: r }, items: p } }), o = new Set(n.flatMap(({ key: p }) => e.metrics?.[p]?.entities ?? [])), c = Qt(this.hass, "opening", e.area), l = new Map(t.map((p) => [p.entity, p])), d = (p) => s(p?.map((m) => l.get(m) ?? { entity: m })), u = Ae(t, ({ entity: p }) => p, (p, m) => {
      const { entity: v } = p, f = c.find((k) => k.id === v)?.label ?? v, y = (k) => s(t.map((x) => x === p ? { ...p, ...k } : x)), z = (k) => {
        const x = [...t], w = m + k;
        w < 0 || w >= x.length || ([x[m], x[w]] = [x[w], x[m]], s(x.map((b) => ({ ...b, legacy_group: void 0 }))));
      };
      return h`<details class="opening-entry" data-entity=${v}>
        <summary>${f}</summary>
        <fieldset>
          <label>Type
            <select data-value=${p.type ?? "auto"}
              @change=${(k) => y({ type: R(k) })}>
              ${Ce({ auto: "Automatique", ...Object.fromEntries(Object.entries(it).map(([k, x]) => [k, x.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${p.type === "custom" ? h`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([k, x]) => this.selector(
        x,
        { icon: {} },
        p[k],
        (w) => y({ [k]: typeof w == "string" ? w.trim() : void 0 }),
        () => h`<label>${x}<input .value=${J(p[k] ?? "")} placeholder="mdi:door"
                @change=${(w) => y({ [k]: R(w).trim() })}></label>`
      ))}
          ` : g}
          <label>Affichage
            <select data-value=${p.visibility ?? "always"}
              @change=${(k) => y({ visibility: R(k) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${f}`} aria-disabled=${String(m === 0)} @click=${() => z(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${f}`} aria-disabled=${String(m === t.length - 1)} @click=${() => z(1)}>↓</button>
          </div>
        </fieldset>
      </details>`;
    });
    return {
      display: h`<fieldset class="room-settings-group">
        <legend>Dans le bandeau</legend>
        ${this.checkbox(
        "Activer : Ouvertures",
        r,
        (p) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: p } })
      )}
        ${r ? u : g}
      </fieldset>`,
      sources: h`<fieldset class="room-settings-group" aria-label="Ouvertures">
        ${this.picker("Ajouter une ouverture", "opening", a ? e.openings?.items?.map((p) => p.entity) : t.map((p) => p.entity), !0, d, a, o)}
      </fieldset>`,
      legacy: n.length ? h`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((p) => {
        const m = e.metrics?.[p.key], v = [...new Set(m?.entities)], y = ai(e, p) && V(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && v.length > 0 && v.every((k) => !l.has(k)), z = () => {
          const k = m?.opening_icon && Ft[m.opening_icon], x = v.map((_) => ({
            entity: _,
            type: "custom",
            icon: k && k.closed || m?.icon?.trim() || p.inactiveIcon,
            open_icon: k && k.open || m?.icon?.trim() || p.icon,
            visibility: m?.opening_visibility === "open" ? "open" : "always",
            legacy_group: p.key
          })), w = { ...e.metrics };
          delete w[p.key];
          const b = zn(e), A = (_) => {
            const C = _.legacy_group, S = !C || e.indicator_order?.includes("openings") && !e.indicator_order.includes(C);
            return b.indexOf(S ? "openings" : C) * 3 + (C === "doors" ? 0 : C === "windows" ? 1 : 2);
          }, $ = [...t, ...x].sort((_, C) => A(_) - A(C)), M = {
            ...e,
            [p.field]: void 0,
            metrics: w,
            openings: { ...e.openings, items: $ }
          };
          delete M[p.field], this.changeConfig(M);
        };
        return h`${this.renderMetric(e, p)}
              ${y ? h`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${z}>Séparer : ${p.label}</button>` : g}`;
      })}
      </fieldset></details>` : g
    };
  }
  renderMetric(e, t) {
    const { key: n, label: a, field: r } = t, s = e.metrics?.[n], o = ai(e, t) && V(s) && s?.opening_visibility !== "hidden", c = s?.mode ?? "icon";
    return this.category(a, o, (l) => {
      const d = { ...s };
      l && (delete d.visible, d.mode === "hidden" && delete d.mode, d.opening_visibility === "hidden" && delete d.opening_visibility), this.changeConfig({ ...e, [r]: l, ...l && s ? { metrics: { ...e.metrics, [n]: d } } : {} });
    }, h`<fieldset aria-label=${a}>
      ${this.picker(a, t, s?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      ${o ? h`<label>Afficher
        <select data-value=${s?.active_only || s?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", R(l) === "open") : this.changeMetric(n, "opening_visibility", R(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${c !== "value" ? h`<details><summary>Pictogramme</summary><fieldset>
             ${n === "doors" || n === "windows" ? h`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${s?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", R(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Ft).map(([l, d]) => h`<option value=${l}>${d.label}</option>`)}
                 </select>
               </label>` : g}
        ${s?.opening_icon ? g : this.selector(
      "Icône personnalisée",
      { icon: {} },
      s?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => h`<label>Icône personnalisée<input .value=${J(s?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", R(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : g}` : g}
    </fieldset>`, o || n === "presence");
  }
  precisionSelection(e) {
    return h`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(R(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => h`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return h`
      <label><input type="checkbox" .checked=${J(t)}
          @change=${(a) => n(a.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [he[0], he[1]], n = e.ambient_enabled !== !1, a = e.ambient_device, r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
    for (const [$, M] of Object.entries(this.hass?.entities ?? {})) {
      if (!$.startsWith("sensor.") || !M?.device_id || M.hidden || M.entity_category) continue;
      const _ = T(this.hass?.states, $);
      (!_ || !_.attributes.device_class && ["unknown", "unavailable"].includes(_.state)) && s.add(M.device_id);
    }
    const o = t.map(($) => Qt(this.hass, $, e.area).filter((M) => {
      const _ = T(this.hass?.entities, M.id);
      if (!M.matching || _?.hidden || _?.entity_category) return !1;
      const C = _?.device_id, S = T(this.hass?.devices, C);
      return C && S && r.set(C, S.name_by_user || S.name || C), !0;
    })), c = o.map(($) => $.filter((M) => !a || T(this.hass?.entities, M.id)?.device_id === a)), l = ($) => {
      const M = { ...e.metrics }, _ = { ...e, metrics: M, ambient_device: $ || void 0 };
      if ($) for (const [C, S] of t.entries()) {
        const N = o[C].filter((j) => T(this.hass?.entities, j.id)?.device_id === $).map((j) => j.id), q = M[S.key];
        M[S.key] = { ...q, entities: N.length === 1 && !s.has($) ? N : [] }, _[S.field] = N.length > 0, N.length && !V(q) && (M[S.key] = { ...M[S.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(_);
    }, d = ($) => e[`show_${$}`] !== !1 && V(e.metrics?.[$]), u = e.history ?? {}, p = ($) => this.changeConfig({ ...e, history: { ...u, ...$ } }), m = t.filter(({ key: $ }) => d($) && e.metrics?.[$]?.mode !== "console"), v = u.style && u.style !== "off" && m.some(({ key: $ }) => u[$] !== !1), f = u.profile ?? "custom", y = Fo(Ns(
      this.hass?.themes?.darkMode,
      Oe(e) === "immersive",
      e.background_opacity
    )), z = si(this.hass, e.area), k = T(this.hass?.areas, e.area), x = this.advanced.has("ambient"), w = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, b = e.background?.cozy && w[e.background.cozy], A = ($, M) => {
      const [_, C] = ii(u, $);
      return h`${["min", "max"].map((S, N) => h`<label>${M} · ${N ? "maximum" : "minimum"} (${$ === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${J(String(N ? C : _))}
          @change=${(q) => {
        const j = q.target, B = j.valueAsNumber;
        if (!Number.isFinite(B) || (N ? B <= _ : B >= C) || $ === "humidity" && (B < 0 || B > 100)) {
          j.value = String(N ? C : _), j.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), j.reportValidity(), j.setCustomValidity("");
          return;
        }
        p({ [`${$}_${S}`]: B });
      }}></label>`)}`;
    };
    return {
      sources: h`<details><summary>Sources de température et d’humidité</summary><fieldset>
        <label>Appareil de mesure<select data-value=${a ?? ""} @change=${($) => l(R($))}>
          <option value="">Zone ou sélection manuelle</option>
          ${a && !r.has(a) ? h`<option value=${a}>Appareil indisponible</option>` : g}
          ${Array.from(r, ([$, M]) => h`<option value=${$}>${M}</option>`)}
        </select></label>
        ${t.map(($, M) => {
        const { key: _, label: C } = $, S = e.metrics?.[_], N = S?.entities, q = x ? Qt(this.hass, $, e.area) : c[M], j = N?.[0], B = [];
        return N || Cn(this.hass, $, S, k, z, B), a && !q.length && !j ? g : h`${a && q.length === 1 && j === q[0].id ? g : h`<label>${C}<select aria-label=${C} data-value=${j ?? (N || a ? "-" : "")}
            @change=${(U) => {
          const ce = R(U);
          this.changeMetric(_, "entities", ce === "-" ? [] : ce ? [ce] : void 0);
        }}>
            ${a ? g : h`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${j && !q.some((U) => U.id === j) ? h`<option value=${j}>${j} · à vérifier</option>` : g}
            ${q.map((U) => h`<option value=${U.id}>${U.local ? "Zone · " : ""}${U.label}</option>`)}
          </select></label>
          ${B[0] ? h`<small data-auto-source=${_}>Détecté dans la zone ·
            ${q.find((U) => U.id === B[0])?.label ?? B[0]}</small>` : g}
          ${(N ?? B).filter((U) => this.sourceUnavailable(U)).map((U) => h`<small>Source indisponible · ${U}</small>`)}
          ${N && N.length > 1 ? h`<small>Sources configurées : ${N.join(", ")}.</small>` : g}
          ${!j && a && s.has(a) ? h`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !j && (a ? q.length > 1 : !N && q.filter((U) => U.local).length > 1 && !Sn(t[M], T(this.hass?.areas, e.area))) ? h`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : g}`}`;
      })}
        ${this.checkbox("Inclure les capteurs atypiques", x, ($) => {
        $ ? this.advanced.add("ambient") : this.advanced.delete("ambient"), this.requestUpdate();
      })}
      </fieldset></details>`,
      display: h`<fieldset class="room-settings-group">
        <legend>Température et humidité</legend>
        ${this.checkbox(
        "Activer : Ambiance intérieure",
        n,
        ($) => this.changeConfig({ ...e, ambient_enabled: $ })
      )}
        ${n ? t.map(({ key: $, field: M }, _) => this.checkbox(
        `Afficher ${_ ? "l’humidité" : "la température"}`,
        d($),
        (C) => {
          const S = { ...e.metrics?.[$] };
          C && (delete S.visible, S.mode === "hidden" && delete S.mode), this.changeConfig({ ...e, [M]: C, ...e.metrics?.[$] ? { metrics: { ...e.metrics, [$]: S } } : {} });
        }
      )) : g}
        ${n && m.some(($) => $.key === "temperature") ? h`
          ${this.checkbox(
        "Afficher la tendance thermique",
        (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
        ($) => this.changeMetric("temperature", "show_trend", $)
      )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? h`<small role="status">${this.trend.reason}</small>` : g}` : g}
      </fieldset>`,
      curves: n && m.length ? h`<details><summary>Courbes et confort</summary><fieldset>
        <label>Historique graphique<select data-value=${u.style === "wave" ? "fine" : u.style ?? "off"}
          @change=${($) => p({ style: R($) })}>${Ce(Cs)}</select></label>
          ${u.style && u.style !== "off" ? m.map(({ key: $, label: M }) => this.checkbox(`Historique · ${M}`, u[$] !== !1, (_) => p({ [$]: _ }))) : g}
          ${v ? h`
          ${u.coloring !== "comfort" ? m.filter(({ key: $ }) => u[$] !== !1).map(({ key: $, label: M }) => h`<label>Couleur · ${M}
              <input type="color" aria-label=${`Couleur · ${M}`} .value=${u[`${$}_color`] ?? y[$]}
                @input=${(_) => p({ [`${$}_color`]: R(_) })}>
            </label>`) : g}
          ${Is(u.style) ? h`
            <label>Largeur<select aria-label="Largeur" data-value=${u.width ?? "card"}
              @change=${($) => p({ width: R($) })}>${Ce(Ts)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${u.layout ?? "overlay"}
              @change=${($) => p({ layout: R($) })}>${Ce(Es)}</select></label>
            ${this.checkbox("Différencier les courbes", !!u.differentiate, ($) => p({ differentiate: $ }))}
          ` : g}
          <label>Coloration<select data-value=${u.coloring ?? "fixed"}
            @change=${($) => p({ coloring: R($) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>
          <label>Opacité des courbes · ${u.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(u.opacity ?? 42)}
            @input=${($) => p({ opacity: Number(R($)) })}></label>
          <label>Période<select data-value=${u.period ?? 6} @change=${($) => p({ period: Number(R($)) })}>
            ${[3, 6, 12, 24].map(($) => h`<option value=${$}>${$} h</option>`)}</select></label>
          ` : g}
          ${this.checkbox("Colorer également les valeurs actuelles", !!u.color_values, ($) => p({ color_values: $ }))}
          ${u.color_values || v && u.coloring === "comfort" ? h`
            <label>Profil de confort<select data-value=${f} @change=${($) => p({ profile: R($) })}>
              ${Object.entries(mi).map(([$, [M]]) => h`<option value=${$}>${M}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${ii(u, "temperature").join(" à ")} °C · ${ii(u, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!u.profile && b ? h`<small>Suggestion d’après l’illustration : ${mi[b][0]}.</small>` : g}
            ${f === "custom" ? h`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: $ }) => u.color_values || u[$] !== !1).map(({ key: $, label: M }) => A($, M))}
            </fieldset></details>` : g}` : g}
      </fieldset></details>` : g
    };
  }
  equipment(e, t) {
    const n = t === "lighting", a = e[t], r = !!a && a.enabled !== !1, s = a?.information ?? r, o = e.lighting ?? {}, c = e.climate ?? {}, l = ot(c), d = (_) => {
      const C = { enabled: r, information: s, ...a, ..._ };
      !n && !a && (C.auto_entity = !0);
      for (const S of Object.keys(C)) C[S] === void 0 && delete C[S];
      this.changeConfig({ ...e, [t]: C });
    }, u = Ai(this.hass, e.area, "climate"), p = c.entity ?? (c.auto_entity && u.length === 1 ? u[0] : void 0), m = T(this.hass?.states, p), { modes: v, single: f, range: y, on: z, off: k } = kr(m), x = f || y, w = {
      band_icon: s && l.band_icon,
      band_name: s && l.band_name,
      band_targets: s && l.band_targets
    }, b = (_) => {
      const C = { ...w, ..._ };
      d({ ...C, information: !0 });
    }, A = Kn(this.hass, e.area, o).map(({ id: _ }) => _r(T(this.hass?.states, _))), $ = n ? h`
      ${this.picker(
      "Éclairage global",
      "light",
      o.global_entity ? [o.global_entity] : [],
      !1,
      (_) => d({ global_entity: _?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      o.entities,
      !0,
      (_) => d({ entities: _ }),
      !0,
      o.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      c.entity ? [c.entity] : c.auto_entity ? void 0 : [],
      !1,
      (_) => d({ entity: _?.[0], auto_entity: _ === void 0 })
    );
    return h`<details><summary>${n ? "Éclairage" : "Chauffage et climatisation"}</summary>
      <fieldset class="room-settings-group"><legend>Appareils</legend>${$}</fieldset>
      <fieldset class="room-settings-group"><legend>Dans le bandeau</legend>
        ${n ? h`<label>Affichage<select data-value=${s ? o.display ?? "both" : "hidden"}
          @change=${(_) => d({
      information: R(_) !== "hidden",
      display: R(_) === "hidden" ? o.display : R(_)
    })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : h`
          ${this.checkbox(
      "Afficher le chauffage / la climatisation",
      s,
      (_) => d({ information: _, ..._ && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} })
    )}
          ${s ? h`
          ${this.checkbox("Afficher l’icône du mode", w.band_icon, (_) => b({ band_icon: _ }))}
          ${this.checkbox("Afficher le nom du mode", w.band_name, (_) => b({ band_name: _ }))}
          ${x || w.band_targets || !m ? this.checkbox(
      "Afficher les consignes",
      w.band_targets,
      (_) => b({ band_targets: _ })
    ) : g}
          ${w.band_icon || w.band_name || w.band_targets ? this.checkbox(
      "Masquer lorsque l’équipement est arrêté",
      !!c.hide_icon_when_off,
      (_) => b({ hide_icon_when_off: _ })
    ) : g}` : g}`}
        ${s ? h`
          <fieldset>
            ${Object.entries(n ? ge : xe).map(([_, { label: C }]) => {
      const S = a?.readings ?? {}, N = T(S, _);
      if (!N && n && _ !== "power" && !A.some((j) => j?.[`show_${_}`]) || !N && !n && (_ === "target_temperature" && !x || !p || _ === "current_temperature" && m?.attributes.current_temperature === void 0) || !n && (c.display || l.explicit) && _ !== "current_temperature") return g;
      const q = (j) => d({ readings: { ...S, [_]: { ...N, ...j } } });
      return h`${this.checkbox(C, V(N), (j) => q({ visible: j, mode: N?.mode === "hidden" ? void 0 : N?.mode }))}
                ${V(N) ? h`<label>Icône · ${C}
                  <input .value=${J(N?.icon ?? "")} placeholder="Par défaut"
                    @change=${(j) => q({ icon: R(j).trim() })}></label>` : g}`;
    })}
          </fieldset>
        ` : g}
      </fieldset>
      <fieldset class="room-settings-group">
        ${this.checkbox("Commandes", r, (_) => d({ enabled: _ }))}
        ${r ? n ? h`
          ${Object.entries(nr).map(([_, C]) => {
      const S = _;
      return S !== "show_color_temperature" && (S === "show_power" || o[S] !== void 0 || A.some((N) => N?.[S])) ? this.checkbox(
        C,
        o[S] !== !1,
        (N) => d({ [S]: N })
      ) : g;
    })}
          ${o.show_power !== !1 && (o.global_entity || s && A.length === 1) ? h`
            <label>Appui<select data-value=${o.tap_details ? "details" : "toggle"}
              @change=${(_) => d({ tap_details: R(_) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir la fiche Home Assistant</option>
            </select></label>
            ${o.tap_details ? g : this.checkbox(
      "Ouvrir la fiche Home Assistant par appui long",
      !o.disable_hold,
      (_) => d({ disable_hold: !_ })
    )}` : g}
        ` : p ? h`
          ${Object.entries(ar).map(([_, C]) => {
      const S = _;
      return S === "show_setpoint" && (f || c.show_setpoint !== void 0) || S === "show_turn_on" && (z || c.show_turn_on !== void 0) || S === "show_turn_off" && (k || v?.includes("off") || c.show_turn_off !== void 0) ? this.checkbox(C, c[S] !== !1, (N) => d({ [S]: N })) : g;
    })}
          ${v?.some((_) => Object.hasOwn(We, _)) || Object.keys(c.modes ?? {}).length ? h`<strong>Modes proposés</strong>` : g}
          ${Object.entries(We).filter(([_]) => v?.includes(_) || c.modes?.[_] !== void 0).map(([_, C]) => this.checkbox(
      C,
      c.modes?.[_] !== !1,
      (S) => d({ modes: { ...c.modes, [_]: S } })
    ))}
        ` : g : g}
      </fieldset>
    </details>`;
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], a = Math.min(this.zoneIndex, n.length - 1), r = n[a], s = e.scene ? xn(e.scene) : e.url, o = (l) => t({
      ...e,
      zones: n.map((d, u) => u === a ? { ...d, ...l } : d)
    }), c = (l, d, u) => this.picker(l, "zone", d ? [d] : [], !1, (p) => {
      p?.[0] && u(p[0]);
    }, !1);
    return h`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? ut(n.length, c("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : g}
        ${r ? h`
          <label>Zone active<select data-value=${a} @change=${(l) => {
      this.zoneIndex = Number(R(l)), this.requestUpdate();
    }}>${n.map((l, d) => h`<option value=${d}>${d + 1} · ${l.entity}</option>`)}</select></label>
          ${c("Entité de la zone", r.entity, (l) => o({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? h`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const d = l.currentTarget.getBoundingClientRect(), u = (p) => Math.min(100, Math.max(0, Math.round(p * 1e3) / 10));
      o({ x: u((l.clientX - d.left) / d.width), y: u((l.clientY - d.top) / d.height) });
    }}>
              <img alt="" src=${s ?? ""} referrerpolicy="no-referrer">
              ${n.map((l, d) => h`<b ?data-current=${d === a}
                style=${`left:${l.x}%;top:${l.y}%`}>${d + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, d]) => h`<label>${d} · ${r[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(r[l] ?? 100)}
                @input=${(u) => o({ [l]: u.target.valueAsNumber })}>
            </label>`)}
          ${r.layer ? g : h`
            ${r.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!r.dynamic,
      (l) => o({ dynamic: l })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${r.color ?? "#ffad56"}
              @change=${(l) => o({ color: R(l) })}></label>`}
          ${["mask", "layer"].map((l) => h`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${J(r[l] ?? "")}
              @change=${(d) => {
      const u = d.target;
      u.setCustomValidity(!u.value || xi(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && o({ mask: void 0, layer: void 0, [l]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, d) => d !== a) })}>
            Supprimer cette zone</button>` : g}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = Oe(e) === "lighting", a = (o, c = !1) => {
      const l = { ...e };
      c && !n && (l.mode = o ? "immersive" : "standard");
      const d = { ...t };
      delete d.url, delete d.scene, delete d.cozy, c && t.cozy !== o?.cozy && delete d.sources, o || Object.keys(d).length ? l.background = { ...d, ...o } : delete l.background, this.changeConfig(l);
    }, r = this.renderRoot.querySelector(".decor-gallery")?.open, s = t.cozy ?? (n || t.scene || t.url ? void 0 : "salon");
    return {
      basic: h`<details class="decor-gallery" @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !s)}
            @click=${() => a(void 0, !0)}>Aucune</button>
          ${r ? Object.keys(tt).map((o) => h`
            <button type="button" aria-pressed=${String(s === o)}
              @click=${() => a({ cozy: o }, !0)}>
              <img alt="" loading="lazy" src=${wi(o)}>Cozy · ${o === "salon-rustique" ? "Salon rustique" : Tt[o][0]}
            </button>`) : g}
        </div>
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${r ? Object.keys(Tt).map((o) => h`
              <button type="button" aria-pressed=${String(t.scene === o)}
                @click=${() => a({ scene: o }, !0)}>
                <img alt="" loading="lazy" src=${xn(o)}
                  @error=${(c) => {
        c.target.hidden = !0;
      }}>${Tt[o][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? h`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${J(t.url ?? "")}
            @input=${(o) => {
        const c = o.target;
        c.setCustomValidity(!c.value || er(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
      }}
            @change=${(o) => {
        const c = o.target;
        c.reportValidity() && a(c.value ? { url: c.value } : void 0, !0);
      }}>
        </label>
      </fieldset>
    </details>`,
      sources: s ? h`<details><summary>Sources lumineuses du décor</summary><fieldset>
        <small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${tt[s].map((o, c) => {
        if ($n(s, c) === "binary_sensor") return g;
        const l = t.sources?.[c] || void 0, d = $n(s, c);
        return ut(`${s}-${c}`, this.picker(o, d, l ? [l] : [], !1, (u) => {
          const p = tt[s].map((m, v) => t.sources?.[v] ?? "");
          p[c] = u?.[0] ?? "", a({ ...t, cozy: s, sources: p });
        }, !1));
      })}
      </fieldset></details>` : g,
      framing: !n || s || t.scene || t.url ? h`<details><summary>Cadrage du décor</summary><fieldset>
        ${[
        ["x", "Position horizontale", 50],
        ["y", "Position verticale", 50],
        ["zoom", "Zoom", 100],
        ["shade", "Voile de contraste", s === "salon-rustique" ? 0 : 8],
        ["opacity", "Opacité de l’image", 100]
      ].map(([o, c, l]) => h`
          <label>${c} · ${t[o] ?? l} %
            <input type="range" min=${o === "zoom" ? 100 : 0} max=${o === "zoom" ? 300 : 100}
              .value=${String(t[o] ?? l)}
              @input=${(d) => a({ ...t, [o]: d.target.valueAsNumber })}>
          </label>`)}
      </fieldset></details>` : g,
      zones: t.scene || t.url ? h`<details><summary>Éclairage de l’image</summary><fieldset>
          ${this.checkbox(
        "Activer les zones sur cette image",
        t.interactive !== !1,
        (o) => a({ ...t, interactive: o })
      )}
          ${t.interactive === !1 ? g : this.zoneEditor(t, a)}
      </fieldset></details>` : g
    };
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && at(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !zt(this.hass?.areas, e.area)), n = [...new Set(zn(e, t).map((r) => An(r) ? "openings" : r))], a = (r, s) => {
      if (s < 0 || s >= n.length || n[s] === r) return;
      const o = n.filter((c) => c !== r);
      o.splice(s, 0, r), this.changeConfig({ ...e, indicator_order: o });
    };
    return h`<ol class="indicator-order">
          ${Ae(n, (r) => r, (r, s) => h`
            <li @dragover=${(o) => {
      this.draggedGroup && o.preventDefault();
    }}
                @drop=${(o) => {
      this.draggedGroup && (o.preventDefault(), An(this.draggedGroup) || a(this.draggedGroup, s), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${nt[r]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(o) => {
      this.draggedGroup = r, o.dataTransfer?.setData("text/plain", nt[r]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${nt[r]}`} aria-disabled=${String(s === 0)}
                @click=${() => a(r, s - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${nt[r]}`} aria-disabled=${String(s === n.length - 1)}
                @click=${() => a(r, s + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  renderTitle(e) {
    const t = Oe(e) === "lighting" ? 18 : 24;
    return h`
      ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([n, a]) => this.checkbox(
      a,
      e[n] !== !1,
      (r) => this.changeConfig({ ...e, [n]: r })
    ))}
      ${e.show_name !== !1 ? h`
        <label for="name">Nom</label>
        <input id="name" .value=${J(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
          @input=${(n) => this.changeText("name", R(n))}>
        <label>Taille maximale du titre (px)
          <input type="number" min="14" max="36" .value=${J(String(e.title_size ?? t))}
            @change=${(n) => {
      const a = n.target;
      a.value && a.reportValidity() && this.changeConfig({ ...e, title_size: a.valueAsNumber });
    }}>
        </label>
      ` : g}
    `;
  }
  renderBackgroundSettings(e) {
    return Ei(e, (t, n) => {
      const a = { ...e };
      n === void 0 ? delete a[t] : a[t] = n, this.changeConfig(a);
    });
  }
  renderIllumination(e, t = !1) {
    const n = e.illumination ?? (t ? "horizontal" : "none"), a = t ? { ...kn, horizontal: "Dégradé" } : kn;
    return h`
      <label>Style d’illumination
        <select aria-label="Style d’illumination" data-value=${n} @change=${(r) => this.changeConfig({
      ...e,
      illumination: R(r)
    })}>${Ce(a)}</select>
      </label>
      ${n !== "none" ? h`<label>Intensité de l’effet lumineux
        <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
          .value=${J(String(e.illumination_intensity ?? 70))}
          @input=${(r) => this.changeConfig({
      ...e,
      illumination_intensity: r.currentTarget.valueAsNumber
    })}>
        <output>${e.illumination_intensity ?? 70} %</output>
      </label>` : g}
    `;
  }
  renderLighting(e, t) {
    const n = e.lighting_mode, a = this.gallery(e), r = (s) => {
      const o = this.config;
      if (!o) return;
      const c = { ...o.lighting_mode, ...s };
      c.primary === void 0 && delete c.primary, this.changeConfig({ ...o, lighting_mode: c });
    };
    return this.navigation.render({
      essentials: h`
        ${t}
        <label class="control">Disposition des lampes
          <select data-value=${n?.layout === "vertical" ? "vertical" : n?.arrangement ?? "line"}
            @change=${(s) => {
        const o = R(s);
        r(o === "vertical" ? { layout: "vertical" } : { layout: "horizontal", arrangement: o === "stack" ? "stack" : "line" });
      }}>
            <option value="line">En ligne</option><option value="stack">En pile</option><option value="vertical">Verticale</option>
          </select>
        </label>
        ${Ul(
        this.hass,
        e,
        this.allLightingZones,
        (s) => {
          this.allLightingZones = s, this.requestUpdate();
        },
        r
      )}
        <small>Toucher ou Entrée pour basculer une lampe. Appui long ou Maj + F10 pour ouvrir sa fiche.</small>
      `,
      appearance: { title: "Aspect de la carte", summary: "Fond, effets lumineux et titre", fields: h`
        ${this.renderBackgroundSettings(e)}
        ${a.basic}
        ${a.framing}
        <fieldset aria-label="Illumination">
          ${this.renderIllumination(e, !0)}
          ${e.illumination !== "none" ? this.checkbox(
        "Halo de fond global",
        n?.global_glow === !0,
        (s) => r({ global_glow: s })
      ) : g}
        </fieldset>
        <details><summary>Titre</summary><fieldset>${this.renderTitle(e)}</fieldset></details>
      ` }
    });
  }
  changeMode(e, t) {
    const n = { ...e, mode: t };
    t === "lighting" && !e.mode && Oe(e) === "standard" && (n.lighting_mode = { ...e.lighting_mode, legacy_standard: !0 });
    const a = n.background;
    t === "standard" && n.lighting_mode?.legacy_standard && !a?.cozy && !a?.scene && !a?.url && delete n.mode, this.changeConfig(n);
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((w) => {
      const b = zt(t, w);
      return b ? [{ id: w, name: b }] : [];
    }).sort((w, b) => w.name.localeCompare(b.name)), a = e.area && !zt(t, e.area), r = Oe(e), s = h`
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (w) => this.changeText("area", typeof w == "string" ? w : ""),
      () => h`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(w) => this.changeText("area", R(w))}>
              <option value="">Aucune zone</option>
              ${a ? h`<option value=${e.area}>Zone indisponible</option>` : g}
              ${n.map(({ id: w, name: b }) => h`<option value=${w}>${b}</option>`)}
            </select>
            ${n.length === 0 ? h`<small>Aucune zone disponible.</small>` : g}
          `
    )}
          <label>Mode de la carte
            <select data-value=${r} @change=${(w) => this.changeMode(e, R(w))}>
              <option value="standard">Standard</option><option value="immersive">Immersif</option><option value="lighting">Éclairage</option>
            </select>
          </label>
    `;
    if (r === "lighting") return this.renderLighting(e, s);
    const { manual: o, ...c } = rr, l = e.background, d = r === "immersive", u = d ? this.gallery(e) : void 0, p = this.ambient(e), m = this.renderOpenings(e), v = this.equipment(e, "lighting"), f = this.equipment(e, "climate"), y = l?.sources?.[4], z = (w) => {
      const b = tt["salon-rustique"].map((A, $) => $ === 4 ? w : l?.sources?.[$] ?? "");
      this.changeConfig({ ...e, background: { ...l, sources: b } });
    }, k = he[2], x = [he[0], he[1]].filter(({ field: w, key: b }) => e[w] !== !1 && V(e.metrics?.[b]));
    return this.navigation.render({
      essentials: s,
      sources: { title: "Mesures et présence", summary: "Capteurs, valeurs et courbes", fields: h`
        ${p.display}
        ${p.sources}
        ${e.ambient_enabled !== !1 && x.length ? h`<details><summary>Valeurs et pictogrammes</summary><fieldset>
          ${x.map(({ key: w, label: b }) => {
        const A = e.metrics?.[w], $ = A?.mode === "icon" || !A?.mode && w === "humidity";
        return h`<strong>${b}</strong>
              ${w === "temperature" ? this.precisionSelection(A?.precision) : g}
              ${this.checkbox(`Icône · ${b}`, $, (M) => this.changeMetric(w, "mode", M ? "icon" : "value"))}
              ${$ ? this.selector(
          `Icône personnalisée · ${b}`,
          { icon: {} },
          A?.icon,
          (M) => this.changeMetric(w, "icon", typeof M == "string" ? M : void 0),
          () => h`<label>Icône personnalisée · ${b}<input .value=${J(A?.icon ?? "")}
                  @change=${(M) => this.changeMetric(w, "icon", R(M))}></label>`
        ) : g}`;
      })}
        </fieldset></details>` : g}
        ${p.curves}
        ${this.renderMetric(e, k)}
      ` },
      openings: h`${m.sources}${m.display}${m.legacy}`,
      equipment: h`${v}${f}`,
      display: { title: "Titre et bandeau", summary: "Nom, disposition et ordre des indicateurs", fields: h`
        <fieldset class="room-settings-group"><legend>Titre</legend>${this.renderTitle(e)}</fieldset>
        <fieldset class="room-settings-group"><legend>Bandeau</legend>
          ${r === "standard" && !e.band && (!e.mode || e.lighting_mode?.legacy_standard) ? h`
            <label for="presentation">Présentation</label>
            <select id="presentation" data-value=${e.presentation ?? Mn}
              @change=${(w) => this.changeConfig({
        ...e,
        presentation: R(w)
      })}>
              ${Ce(c)}
              ${e.presentation === "manual" ? h`<option value="manual">${o}</option>` : g}
            </select>` : g}
          <label>Disposition du bandeau
            <select data-value=${e.band ?? "bottom"} @change=${(w) => this.changeConfig({
        ...e,
        band: R(w)
      })}>${Ce(or)}</select>
          </label>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (w) => this.changeConfig({ ...e, show_more: w }))}
        </fieldset>
        <details><summary>Ordre des indicateurs</summary>${this.renderIndicatorOrder(e)}</details>
        <details><summary>Icône de la pièce</summary><fieldset>
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${at(e)} @change=${(w) => this.changeConfig({
        ...e,
        room_icon: R(w)
      })}>${Ce(cr)}</select>
        </label>
        ${at(e) === "custom" ? this.selector(
        "Icône personnalisée de la pièce",
        { icon: {} },
        e.area_icon,
        (w) => this.changeText("area_icon", typeof w == "string" ? w.trim() : ""),
        () => h`<label class="control">Icône personnalisée de la pièce
            <input .value=${J(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(w) => this.changeText("area_icon", R(w).trim())}>
          </label>`
      ) : g}
        ${at(e) !== "none" ? this.checkbox(
        "Colorer l’icône selon l’éclairage",
        e.color_icon ?? e.lighting?.show_indicator ?? !0,
        (w) => this.changeConfig({ ...e, color_icon: w })
      ) : g}
        </fieldset></details>
      ` },
      appearance: { title: "Aspect de la carte", summary: d ? "Fond, décor et éclairage du décor" : "Fond et illumination", fields: h`
        <fieldset class="room-settings-group"><legend>Fond de la carte</legend>${this.renderBackgroundSettings(e)}</fieldset>
        ${u?.basic}
        ${u?.framing}
        ${u?.sources}
        ${u?.zones}
        ${d && l?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!y || this.advanced.has("fire"), (w) => {
        w ? this.advanced.add("fire") : (this.advanced.delete("fire"), z("")), this.requestUpdate();
      }, h`<fieldset>${this.picker(
        "Foyer (capteur passif)",
        "binary_sensor",
        y ? [y] : [],
        !1,
        (w) => z(w?.[0] ?? ""),
        !1
      )}</fieldset>`) : g}
        ${d ? g : h`<fieldset class="room-settings-group"><legend>Illumination du fond</legend>
          ${this.renderIllumination(e)}
        </fieldset>`}
      ` }
    }, ["display", "sources", "openings", "equipment", "appearance"]);
  }
  static styles = [Bn, qi, Bl, X`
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
customElements.get(_n) || customElements.define(_n, Wl);
customElements.get(Rt) || customElements.define(Rt, Hl);
customElements.get(pn) || customElements.define(pn, Jc);
customElements.get(pt) || customElements.define(pt, Gc);
customElements.get(on) || customElements.define(on, uc);
customElements.get(ht) || customElements.define(ht, lc);
const Ie = window.customCards ??= [];
Ie.some(({ type: i }) => i === Rt) || Ie.push({
  type: Rt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
Ie.some(({ type: i }) => i === pt) || Ie.push({
  type: pt,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
Ie.some(({ type: i }) => i === ht) || Ie.push({
  type: ht,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
customElements.get(tn) || customElements.define(tn, To);
const os = { today: ko, rain: Ao, week: zo };
for (const i of Object.keys(os)) {
  const { tag: e, name: t, description: n } = _e[i];
  customElements.get(e) || customElements.define(e, os[i]), Ie.some(({ type: a }) => a === e) || Ie.push({ type: e, name: t, description: n, preview: !0 });
}
