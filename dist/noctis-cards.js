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
}, nn = "noctis-weather-card-editor", ea = { field: "weather_entity", label: "Entité météo", domain: "weather", role: "weather" }, xt = {
  today: [
    ea,
    { field: "outdoor_temperature_entity", label: "Capteur extérieur", domain: "sensor", device_class: "temperature", role: "outdoor" },
    { field: "sun_entity", label: "Source solaire", domain: "sun", role: "sun" },
    { field: "vigilance_entity", label: "Vigilance météo", domain: "sensor", role: "vigilance" }
  ],
  rain: [{ field: "rain_entity", label: "Pluie dans l’heure (Météo-France)", domain: "sensor", device_class: "timestamp", role: "rain" }],
  week: [ea]
};
function an(i) {
  return i === "solid" || i === "none" ? i : "illustrated";
}
function ls(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.max(1, Math.min(7, Math.trunc(i))) : 7;
}
const ti = globalThis, In = ti.ShadowRoot && (ti.ShadyCSS === void 0 || ti.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, qn = /* @__PURE__ */ Symbol(), ta = /* @__PURE__ */ new WeakMap();
let ds = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== qn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (In && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = ta.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && ta.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const se = (i) => new ds(typeof i == "string" ? i : i + "", void 0, qn), Q = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, a, s) => n + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(a) + i[s + 1], i[0]);
  return new ds(t, i, qn);
}, Tr = (i, e) => {
  if (In) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), a = ti.litNonce;
    a !== void 0 && n.setAttribute("nonce", a), n.textContent = t.cssText, i.appendChild(n);
  }
}, ia = In ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return se(t);
})(i) : i;
const { is: Er, defineProperty: Or, getOwnPropertyDescriptor: Nr, getOwnPropertyNames: Ir, getOwnPropertySymbols: qr, getPrototypeOf: Dr } = Object, Mi = globalThis, na = Mi.trustedTypes, Pr = na ? na.emptyScript : "", jr = Mi.reactiveElementPolyfillSupport, _t = (i, e) => i, sn = { toAttribute(i, e) {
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
} }, us = (i, e) => !Er(i, e), aa = { attribute: !0, type: String, converter: sn, reflect: !1, useDefault: !1, hasChanged: us };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Mi.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Qe = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = aa) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), a = this.getPropertyDescriptor(e, n, t);
      a !== void 0 && Or(this.prototype, e, a);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: a, set: s } = Nr(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: a, set(r) {
      const o = a?.call(this);
      s?.call(this, r), this.requestUpdate(e, o, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? aa;
  }
  static _$Ei() {
    if (this.hasOwnProperty(_t("elementProperties"))) return;
    const e = Dr(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(_t("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(_t("properties"))) {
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
      for (const a of n) t.unshift(ia(a));
    } else e !== void 0 && t.push(ia(e));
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
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : sn).toAttribute(t, n.type);
      this._$Em = e, s == null ? this.removeAttribute(a) : this.setAttribute(a, s), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, a = n._$Eh.get(e);
    if (a !== void 0 && this._$Em !== a) {
      const s = n.getPropertyOptions(a), r = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : sn;
      this._$Em = a;
      const o = r.fromAttribute(t, s.type);
      this[a] = o ?? this._$Ej?.get(a) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, a = !1, s) {
    if (e !== void 0) {
      const r = this.constructor;
      if (a === !1 && (s = this[e]), n ??= r.getPropertyOptions(e), !((n.hasChanged ?? us)(s, t) || n.useDefault && n.reflect && s === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: a, wrapped: s }, r) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? t ?? this[e]), s !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), a === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        const { wrapped: r } = s, o = this[a];
        r !== !0 || this._$AL.has(a) || o === void 0 || this.C(a, void 0, s, o);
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
Qe.elementStyles = [], Qe.shadowRootOptions = { mode: "open" }, Qe[_t("elementProperties")] = /* @__PURE__ */ new Map(), Qe[_t("finalized")] = /* @__PURE__ */ new Map(), jr?.({ ReactiveElement: Qe }), (Mi.reactiveElementVersions ??= []).push("2.1.2");
const Dn = globalThis, sa = (i) => i, oi = Dn.trustedTypes, ra = oi ? oi.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, hs = "$lit$", Ee = `lit$${Math.random().toFixed(9).slice(2)}$`, ps = "?" + Ee, Rr = `<${ps}>`, Ue = document, Tt = () => Ue.createComment(""), Et = (i) => i === null || typeof i != "object" && typeof i != "function", Pn = Array.isArray, Fr = (i) => Pn(i) || typeof i?.[Symbol.iterator] == "function", Ri = `[ 	
\f\r]`, ft = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, oa = /-->/g, ca = />/g, qe = RegExp(`>|${Ri}(?:([^\\s"'>=/]+)(${Ri}*=${Ri}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), la = /'/g, da = /"/g, ms = /^(?:script|style|textarea|title)$/i, gs = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), h = gs(1), st = gs(2), re = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), ua = /* @__PURE__ */ new WeakMap(), Fe = Ue.createTreeWalker(Ue, 129);
function fs(i, e) {
  if (!Pn(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ra !== void 0 ? ra.createHTML(e) : e;
}
const Lr = (i, e) => {
  const t = i.length - 1, n = [];
  let a, s = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = ft;
  for (let o = 0; o < t; o++) {
    const c = i[o];
    let d, l, u = -1, p = 0;
    for (; p < c.length && (r.lastIndex = p, l = r.exec(c), l !== null); ) p = r.lastIndex, r === ft ? l[1] === "!--" ? r = oa : l[1] !== void 0 ? r = ca : l[2] !== void 0 ? (ms.test(l[2]) && (a = RegExp("</" + l[2], "g")), r = qe) : l[3] !== void 0 && (r = qe) : r === qe ? l[0] === ">" ? (r = a ?? ft, u = -1) : l[1] === void 0 ? u = -2 : (u = r.lastIndex - l[2].length, d = l[1], r = l[3] === void 0 ? qe : l[3] === '"' ? da : la) : r === da || r === la ? r = qe : r === oa || r === ca ? r = ft : (r = qe, a = void 0);
    const m = r === qe && i[o + 1].startsWith("/>") ? " " : "";
    s += r === ft ? c + Rr : u >= 0 ? (n.push(d), c.slice(0, u) + hs + c.slice(u) + Ee + m) : c + Ee + (u === -2 ? o : m);
  }
  return [fs(i, s + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Ot {
  constructor({ strings: e, _$litType$: t }, n) {
    let a;
    this.parts = [];
    let s = 0, r = 0;
    const o = e.length - 1, c = this.parts, [d, l] = Lr(e, t);
    if (this.el = Ot.createElement(d, n), Fe.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (a = Fe.nextNode()) !== null && c.length < o; ) {
      if (a.nodeType === 1) {
        if (a.hasAttributes()) for (const u of a.getAttributeNames()) if (u.endsWith(hs)) {
          const p = l[r++], m = a.getAttribute(u).split(Ee), b = /([.?@])?(.*)/.exec(p);
          c.push({ type: 1, index: s, name: b[2], strings: m, ctor: b[1] === "." ? Ur : b[1] === "?" ? Wr : b[1] === "@" ? Br : Si }), a.removeAttribute(u);
        } else u.startsWith(Ee) && (c.push({ type: 6, index: s }), a.removeAttribute(u));
        if (ms.test(a.tagName)) {
          const u = a.textContent.split(Ee), p = u.length - 1;
          if (p > 0) {
            a.textContent = oi ? oi.emptyScript : "";
            for (let m = 0; m < p; m++) a.append(u[m], Tt()), Fe.nextNode(), c.push({ type: 2, index: ++s });
            a.append(u[p], Tt());
          }
        }
      } else if (a.nodeType === 8) if (a.data === ps) c.push({ type: 2, index: s });
      else {
        let u = -1;
        for (; (u = a.data.indexOf(Ee, u + 1)) !== -1; ) c.push({ type: 7, index: s }), u += Ee.length - 1;
      }
      s++;
    }
  }
  static createElement(e, t) {
    const n = Ue.createElement("template");
    return n.innerHTML = e, n;
  }
}
function lt(i, e, t = i, n) {
  if (e === re) return e;
  let a = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const s = Et(e) ? void 0 : e._$litDirective$;
  return a?.constructor !== s && (a?._$AO?.(!1), s === void 0 ? a = void 0 : (a = new s(i), a._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = a : t._$Cl = a), a !== void 0 && (e = lt(i, a._$AS(i, e.values), a, n)), e;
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
    let s = Fe.nextNode(), r = 0, o = 0, c = n[0];
    for (; c !== void 0; ) {
      if (r === c.index) {
        let d;
        c.type === 2 ? d = new ht(s, s.nextSibling, this, e) : c.type === 1 ? d = new c.ctor(s, c.name, c.strings, this, e) : c.type === 6 && (d = new Vr(s, this, e)), this._$AV.push(d), c = n[++o];
      }
      r !== c?.index && (s = Fe.nextNode(), r++);
    }
    return Fe.currentNode = Ue, a;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class ht {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, a) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = a, this._$Cv = a?.isConnected ?? !0;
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
    e = lt(this, e, t), Et(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== re && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Fr(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && Et(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Ue.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, a = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Ot.createElement(fs(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === a) this._$AH.p(t);
    else {
      const s = new Hr(a, this), r = s.u(this.options);
      s.p(t), this.T(r), this._$AH = s;
    }
  }
  _$AC(e) {
    let t = ua.get(e.strings);
    return t === void 0 && ua.set(e.strings, t = new Ot(e)), t;
  }
  k(e) {
    Pn(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, a = 0;
    for (const s of e) a === t.length ? t.push(n = new ht(this.O(Tt()), this.O(Tt()), this, this.options)) : n = t[a], n._$AI(s), a++;
    a < t.length && (this._$AR(n && n._$AB.nextSibling, a), t.length = a);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = sa(e).nextSibling;
      sa(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Si {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, a, s) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = t, this._$AM = a, this.options = s, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = f;
  }
  _$AI(e, t = this, n, a) {
    const s = this.strings;
    let r = !1;
    if (s === void 0) e = lt(this, e, t, 0), r = !Et(e) || e !== this._$AH && e !== re, r && (this._$AH = e);
    else {
      const o = e;
      let c, d;
      for (e = s[0], c = 0; c < s.length - 1; c++) d = lt(this, o[n + c], t, c), d === re && (d = this._$AH[c]), r ||= !Et(d) || d !== this._$AH[c], d === f ? e = f : e !== f && (e += (d ?? "") + s[c + 1]), this._$AH[c] = d;
    }
    r && !a && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ur extends Si {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class Wr extends Si {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class Br extends Si {
  constructor(e, t, n, a, s) {
    super(e, t, n, a, s), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = lt(this, e, t, 0) ?? f) === re) return;
    const n = this._$AH, a = e === f && n !== f || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, s = e !== f && (n === f || a);
    a && this.element.removeEventListener(this.name, this, n), s && this.element.addEventListener(this.name, this, e), this._$AH = e;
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
    lt(this, e);
  }
}
const Gr = { I: ht }, Zr = Dn.litHtmlPolyfillSupport;
Zr?.(Ot, ht), (Dn.litHtmlVersions ??= []).push("3.3.3");
const Jr = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let a = n._$litPart$;
  if (a === void 0) {
    const s = t?.renderBefore ?? null;
    n._$litPart$ = a = new ht(e.insertBefore(Tt(), s), s, void 0, t ?? {});
  }
  return a._$AI(i), a;
};
const jn = globalThis;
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
pe._$litElement$ = !0, pe.finalized = !0, jn.litElementHydrateSupport?.({ LitElement: pe });
const Kr = jn.litElementPolyfillSupport;
Kr?.({ LitElement: pe });
(jn.litElementVersions ??= []).push("4.2.2");
const De = (i) => i ?? f;
const Te = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Ci = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Ti = class {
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
const bs = "important", Yr = " !" + bs, H = Ci(class extends Ti {
  constructor(i) {
    if (super(i), i.type !== Te.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const s = typeof a == "string" && a.endsWith(Yr);
        n.includes("-") || s ? t.setProperty(n, s ? a.slice(0, -11) : a, s ? bs : "") : t[n] = a;
      }
    }
    return re;
  }
});
const { I: Xr } = Gr, ha = (i) => i, Qr = (i) => i.strings === void 0, pa = () => document.createComment(""), bt = (i, e, t) => {
  const n = i._$AA.parentNode, a = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const s = n.insertBefore(pa(), a), r = n.insertBefore(pa(), a);
    t = new Xr(s, r, i, i.options);
  } else {
    const s = t._$AB.nextSibling, r = t._$AM, o = r !== i;
    if (o) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== r._$AU && t._$AP(c);
    }
    if (s !== a || o) {
      let c = t._$AA;
      for (; c !== s; ) {
        const d = ha(c).nextSibling;
        ha(n).insertBefore(c, a), c = d;
      }
    }
  }
  return t;
}, Pe = (i, e, t = i) => (i._$AI(e, t), i), eo = {}, Rn = (i, e = eo) => i._$AH = e, to = (i) => i._$AH, Fi = (i) => {
  i._$AR(), i._$AA.remove();
};
const J = Ci(class extends Ti {
  constructor(i) {
    if (super(i), i.type !== Te.PROPERTY && i.type !== Te.ATTRIBUTE && i.type !== Te.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Qr(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === re || e === f) return e;
    const t = i.element, n = i.name;
    if (i.type === Te.PROPERTY) {
      if (e === t[n]) return re;
    } else if (i.type === Te.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return re;
    } else if (i.type === Te.ATTRIBUTE && t.getAttribute(n) === e + "") return re;
    return Rn(i), e;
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
        @input=${(s) => e(s.currentTarget.valueAsNumber)}>
      <output>${a} %</output>
    </label>
    ${n === void 0 ? f : h`
      <button type="button" @click=${() => e(void 0)}>Reprendre l’opacité d’origine</button>
    `}
  `;
}
const ys = 20;
function Ei(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.min(ys, Math.max(0, i)) : 0;
}
function Oi(i, e, t = 100) {
  const n = Ei(i.background_blur);
  return h`<div class="noctis-appearance">
    ${t === null ? f : io(i.background_opacity, (a) => e("background_opacity", a), t)}
    <label>Flou d’arrière-plan
      <input type="range" min="0" max=${ys} step="1" aria-label="Flou d’arrière-plan"
        aria-valuetext=${n === 0 ? "Désactivé" : `${n} px`} .value=${J(String(n))}
        @input=${(a) => e("background_blur", a.currentTarget.valueAsNumber)}>
      <output>${n === 0 ? "Désactivé" : `${n} px`}</output>
    </label>
  </div>`;
}
function O(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function S(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function kt(i, e) {
  const t = S(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Ni(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
function We(i, e) {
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
function Lt(i, e, t, n, a, s) {
  return h`<ha-selector data-field=${e} .hass=${i} .label=${t} .selector=${n} .value=${a}
    .required=${!1} @value-changed=${(r) => {
    r.stopPropagation(), s(r.detail.value);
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
function $s(i) {
  return !i || i.state === "unavailable" || i.state === "unknown";
}
function ws(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
function ma(i, e) {
  const t = S(i?.entities, e.entity_id), n = t?.area_id ?? S(i?.devices, t?.device_id)?.area_id, a = S(i?.areas, n)?.name;
  return /(?:^|[^a-z])(?:exterieur|outdoor|dehors|outside|jardin|terrasse)(?:$|[^a-z])/.test(
    ws(`${a ?? ""} ${e.entity_id} ${e.attributes.friendly_name ?? ""}`)
  );
}
function no(i) {
  const e = i.attributes.options;
  return Array.isArray(e) && ["green", "yellow", "orange", "red"].every((t) => e.includes(t)) || Object.keys(i.attributes).some((t) => /^(?:vent violent|pluie.inondation|vagues.submersion|neige.verglas)$/.test(ws(t)));
}
function ao(i, e, t) {
  const n = vs[i];
  if (!e.entity_id.startsWith(`${n.domain}.`)) return !1;
  const a = S(t?.entities, e.entity_id);
  return a?.hidden ? !1 : i === "rain" ? Object.hasOwn(e.attributes, "forecast_time_ref") || Object.hasOwn(e.attributes, "1_hour_forecast") || e.entity_id.endsWith("_next_rain") || a?.translation_key === "next_rain" : i === "vigilance" ? no(e) || a?.translation_key === "weather_alert" : "device_class" in n && n.device_class !== (e.attributes.device_class ?? a?.device_class) || "device_class" in n && (a?.entity_category || !a && !e.attributes.friendly_name) ? !1 : i === "outdoor" ? ma(t, e) : i === "temperature" || i === "humidity" ? !ma(t, e) : !0;
}
function xs(i, e) {
  return Object.values(i?.states ?? {}).flatMap((t) => t && ao(e, t, i) ? [t.entity_id] : []);
}
function ci(i) {
  return typeof i == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(i.trim()) ? i.trim() : void 0;
}
function Fn(i, e, t, n) {
  const a = ci(e[t]);
  if (a || e.automatic_sources === !1) return a;
  const s = xs(i, n);
  return s.length === 1 ? s[0] : void 0;
}
function _s(i, e, t, n = $s) {
  const a = t.flatMap(({ field: s, role: r, label: o }) => {
    if (ci(e[s])) return [];
    const c = Fn(i, e, s, r);
    if (!c) return [];
    const d = S(i?.states, c);
    return [{ label: o, name: d?.attributes.friendly_name ?? c, unavailable: n(d) }];
  });
  return a.length ? h`<div class="noctis-source">
    <strong>Détections de la configuration essentielle</strong>
    ${a.map(({ label: s, name: r, unavailable: o }) => h`<small>${s} · ${r}${o ? " · indisponible" : ""}</small>`)}
  </div>` : f;
}
function rn(i, e, t, n, a, s, r, o = $s) {
  const c = vs[n], d = ci(e[t]), l = xs(i, n), u = d ?? (e.automatic_sources !== !1 && l.length === 1 ? l[0] : void 0), p = [c.domain], m = ["outdoor", "temperature", "humidity", "power"].includes(n) ? [...p, "number", "input_number"] : [...p];
  d && m.push(d.split(".")[0]);
  const b = s ? { filter: [{ domain: [...new Set(m)] }] } : i?.states ? { include_entities: [.../* @__PURE__ */ new Set([...l, ...d ? [d] : []])] } : { filter: [c] }, g = S(i?.states, u), v = u && i?.states && o(g);
  return h`<div class="noctis-source">
    ${Lt(i, t, a, { entity: b }, d, (_) => r(ci(_)))}
    ${!d && u ? h`<small data-auto-source=${t}>Détecté automatiquement ·
      ${g?.attributes.friendly_name ?? u}</small>` : f}
    ${v ? h`<small>Source indisponible · ${u}</small>` : f}
    ${!d && e.automatic_sources !== !1 && l.length > 1 ? h`<small>Plusieurs sources possibles. Choisissez une entité.</small>` : f}
  </div>`;
}
function ks(i, e, t, n) {
  return h`<label class="source-option"><input type="checkbox" .checked=${i.automatic_sources !== !1}
      @change=${(a) => t(a.currentTarget.checked)}> Détecter automatiquement les sources</label>
    <label class="source-option"><input type="checkbox" .checked=${e}
      @change=${(a) => n(a.currentTarget.checked)}> Afficher les sources atypiques</label>`;
}
const ga = /* @__PURE__ */ new WeakMap();
function so(i) {
  return i !== void 0 && typeof i.subscribeMessage == "function";
}
function ro(i, e, t, n) {
  let a = ga.get(i);
  a || (a = /* @__PURE__ */ new Map(), ga.set(i, a));
  const s = `${t}:${e}`;
  let r = a.get(s);
  if (!r) {
    let o = function(x) {
      l && (v.forecast = x, c.forEach((y) => y(x)));
    };
    const c = /* @__PURE__ */ new Set();
    let d, l = !0, u = !1;
    async function p(x) {
      try {
        await x?.();
      } catch {
      }
    }
    const m = () => o(void 0), b = () => {
      u && _();
    }, v = { listeners: c, close: () => {
      l = !1, c.clear(), i.removeEventListener?.("ready", b), i.removeEventListener?.("disconnected", m), p(d);
    } };
    async function _() {
      u = !1;
      try {
        const x = await i.subscribeMessage((y) => {
          O(y) && y.type === t && o(Array.isArray(y.forecast) ? y.forecast : void 0);
        }, { type: "weather/subscribe_forecast", entity_id: e, forecast_type: t });
        l ? d = x : await p(x);
      } catch {
        u = !0, o(void 0);
      }
    }
    i.addEventListener?.("ready", b), i.addEventListener?.("disconnected", m), a.set(s, v), r = v, _();
  }
  return r.listeners.add(n), n(r.forecast), () => {
    r.listeners.delete(n), !r.listeners.size && a.get(s) === r && (a.delete(s), r.close());
  };
}
const oo = "M6 17a4 4 0 0 1-.7-8A5.2 5.2 0 0 1 15 8a4.5 4.5 0 1 1 2.5 9Z", fa = "M7 17a3 3 0 0 1 0-6 4.5 4.5 0 0 1 8-1 3.6 3.6 0 1 1 1.5 7Z", yt = "M5 14a4 4 0 0 1 .5-8A5 5 0 0 1 15 5a4.5 4.5 0 0 1 3 9", co = "M20 15.5A8.6 8.6 0 0 1 8.5 4 8.8 8.8 0 1 0 20 15.5Z", lo = "M12 13l-4 5h4l-1 4 5-6h-4Z", uo = "M2 8c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 16c3-4 5 4 8 0s5 4 8 0 4 0 4 0", ba = {
  sunny: "M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5",
  partlycloudy: fa + "M4 10a3.5 3.5 0 0 1 5.5-4M7 1.5v2M2 4l1.5 1.5M1 8h1.5M11 4l1.5-1.5",
  cloudy: oo,
  rainy: yt + "M7 16l-2 4M12 16l-2 4M17 16l-2 4",
  lightning: yt + lo,
  snowy: yt + "M7 17v4m-2-2h4m8-3v4m-2-2h4m-7 2v3m-1.5-1.5h3",
  fog: yt + "M3 16h18M4 19h16M8 22h8",
  "clear-night": co,
  "cloudy-night": fa + "M8 4C8 6 9 7 11 8M8 4C5 4 3 7 4 10",
  wind: "M2 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h18a2 2 0 1 1-2 2M2 16h9a2 2 0 1 1-2 2",
  "rain-wind": yt + "M7 16l-2 3M12 16l-2 3M17 16l-2 3M21 19l-2 2",
  flood: "m5 10 7-6 7 6m-2-1v6m-10 0V9m3 6v-4h4v4M3 17q2-2 4 0t4 0 4 0 4 0 3 0m-19 3q2-2 4 0t4 0 4 0 4 0 3 0",
  cold: "M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3m-6 16 3-3 3 3m-11-8 4-1-1-4m13 5-4 1 1 4m-13-5 4 1-1 4m13-5-4-1 1-4",
  waves: uo,
  "vigilance-clear": "M12 2c3 2 6 3 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5c2 0 5-1 8-3Zm-4 10 3 3 5-6",
  vigilance: "M10.7 4.1a1.5 1.5 0 0 1 2.6 0l8 14a1.5 1.5 0 0 1-1.3 2.2H4a1.5 1.5 0 0 1-1.3-2.2ZM12 9v4m0 3h.01"
};
function vt(i, e) {
  const t = i ? ba[i] ?? ba[i.replace(/-night$/, "")] : void 0;
  return t ? e ? st`<svg viewBox="0 0 24 24" role="img" aria-label=${e}><path d=${t} /></svg>` : st`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${t} /></svg>` : st`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12h8" /></svg>`;
}
const li = {
  green: "Vigilance verte",
  yellow: "Vigilance jaune",
  orange: "Vigilance orange",
  red: "Vigilance rouge"
}, di = { green: 1, yellow: 2, orange: 3, red: 4 };
function ui(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();
}
function Nt(i) {
  if (typeof i != "string" && typeof i != "number") return;
  switch (ui(String(i)).replace(/^(?:niveau(?: de)? )?(?:vigilance |alerte )?/, "")) {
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
const As = [
  { icon: "wind", label: "Vent violent", names: ["vent violent", "vent"] },
  { icon: "rain-wind", label: "Pluie-inondation", names: ["pluie inondation", "pluie"] },
  { icon: "lightning", label: "Orages", names: ["orages", "orage"] },
  { icon: "flood", label: "Inondation", names: ["inondation", "inondations", "crues"] },
  { icon: "snowy", label: "Neige-verglas", names: ["neige verglas", "neige"] },
  { icon: "cold", label: "Grand-froid", names: ["grand froid"] },
  { icon: "waves", label: "Vagues-submersion", names: ["vagues submersion", "vague submersion", "vagues-submersion marine"] }
];
function ho(i) {
  const e = new Map(Object.entries(i ?? {}).map(([t, n]) => [ui(t), n]));
  return As.map(({ names: t }) => t.map((n) => Nt(e.get(ui(n)))).find((n) => n !== void 0));
}
const Ii = {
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
function zs(i) {
  return typeof i == "string" && Object.hasOwn(Ii, i);
}
const po = ["sunny", "partlycloudy", "cloudy", "rainy", "lightning", "snowy", "fog"];
function mo(i) {
  return i === "clear-night" ? "sunny" : i.replace(/-night$/, "");
}
function go(i, e, t) {
  return t !== void 0 && t >= -90 && t <= 90 ? 0.44 + Math.max(0, Math.min(1, (t + 16) / 30)) * 0.56 : e === "below_horizon" || i?.endsWith("-night") ? 0.48 : e === "above_horizon" ? 1 : 0.88;
}
const ya = {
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
  if (typeof i != "string" || !Object.hasOwn(ya, i)) return;
  const { scene: t, name: n } = ya[i];
  return {
    scene: e && fo[t] || t,
    family: mo(t),
    name: e && i === "sunny" ? Ii["clear-night"] : n
  };
}
function on(i) {
  if (typeof i != "string") return;
  const e = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.exec(i);
  if (!e) return;
  const t = Date.parse(i), [, n, a, s] = e, r = Date.parse(`${n}-${a}-${s}T00:00:00Z`);
  if (!(!Number.isFinite(t) || !Number.isFinite(r) || new Date(r).getUTCDate() !== Number(s)))
    return t;
}
function Ce(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
const $a = {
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
  const t = Ce(i);
  if (t === void 0 || typeof e != "string") return;
  const n = e.trim(), a = Object.hasOwn($a, n) ? t * $a[n] : void 0;
  return Number.isFinite(a) ? a : void 0;
}
function wa(i) {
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
function yo(i, e, t, n) {
  const a = n.format(t), s = /* @__PURE__ */ new Set();
  return (i ?? []).flatMap((o) => {
    if (!O(o)) return [];
    const c = on(o.datetime);
    return c === void 0 ? [] : [{ timestamp: c, item: o }];
  }).sort((o, c) => o.timestamp - c.timestamp).filter(({ timestamp: o }) => {
    const c = e === "daily" ? n.format(o) : o;
    return (e === "daily" ? String(c) < a : o < t) || s.has(c) ? !1 : (s.add(c), !0);
  }).slice(0, e === "daily" ? 7 : 5);
}
const xa = 6e4, $t = 60, _a = [0, 5, 10, 15, 20, 25, 35, 45, 55], Li = { 0: "Temps sec", 1: "Pluie faible", 2: "Pluie modérée", 3: "Pluie forte" };
function vo(i) {
  if (typeof i == "string")
    switch (ui(i)) {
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
function Ms(i, e, t) {
  const n = (A) => ({ status: A, intervals: [{ start: 0, end: $t }] });
  if (i === void 0 || i === "unavailable") return n("unavailable");
  const a = on(i), s = a === void 0 ? -1 : (a - t) / xa, r = s >= 0 && s < $t ? { minutes: Math.ceil(s) } : void 0, o = () => r ? { ...n("partial"), next: r } : n("unavailable");
  if (!O(e)) return o();
  const c = on(e.forecast_time_ref);
  if (c === void 0) return o();
  const d = (t - c) / xa;
  if (d < -10) return o();
  if (d >= $t) return n("expired");
  const l = e["1_hour_forecast"];
  if (!O(l)) return o();
  const u = /* @__PURE__ */ new Map();
  for (const [A, w] of Object.entries(l)) {
    const M = /^(\d{1,2})\s+min$/.exec(A.trim());
    M && Number(M[1]) < $t && u.set(Number(M[1]), vo(w));
  }
  const p = [...u.keys()].sort((A, w) => A - w), m = p.every((A) => _a.includes(A)) ? _a : [.../* @__PURE__ */ new Set([0, ...p])], b = m.flatMap((A, w) => {
    const M = m[w + 1] ?? $t, $ = u.get(A);
    return $ === void 0 || M - A <= 10 ? [{ start: A, end: M, level: $ }] : [{ start: A, end: A + 10, level: $ }, { start: A + 10, end: M }];
  }), g = b.filter((A) => A.end > d), v = g.some((A) => A.level !== void 0), _ = g.some((A) => A.level === void 0), x = g.find((A) => A.level !== void 0 && A.level > 0), y = x?.level ? { level: x.level, minutes: Math.max(0, Math.ceil(x.start - d)) } : _ ? r : void 0;
  return {
    status: _ ? v || y ? "partial" : "unavailable" : y ? "rain" : "dry",
    intervals: b,
    reference: c,
    elapsed: d,
    next: y
  };
}
const $o = Q`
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
`, Ke = 6e4, wo = [10, 20, 30, 40, 50], xo = { daily: 1, hourly: 2 }, Vt = (i) => `${100 * i / 60}%`, _o = [...xt.today, ...xt.rain];
function ka(i) {
  const e = `noctis-weather-${i}.webp`;
  return new URL(e, import.meta.url).href;
}
function Aa(i, e) {
  const t = i?.attributes[e];
  return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
class Ln extends pe {
  static styles = $o;
  static getConfigElement() {
    return document.createElement(nn);
  }
  config = {};
  homeAssistant;
  formats = wa();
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
    t !== this.localeKey && (this.formats = wa(e), this.localeKey = t), this.syncForecast(), this.requestUpdate();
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
    return t ? S(this.homeAssistant?.states, Fn(this.homeAssistant, this.config, e, t)) : void 0;
  }
  clearForecast() {
    this.subscription?.release(), this.subscription = void 0, this.forecast = void 0;
  }
  syncForecast() {
    if (!this.isConnected || this.kind === "rain") return;
    const e = this.kind === "today" ? "hourly" : "daily", t = this.source("weather_entity"), n = this.homeAssistant?.connection, a = Ce(t?.attributes.supported_features) ?? 0;
    if (this.testMode || !t || !(a & xo[e]) || !so(n)) {
      this.clearForecast();
      return;
    }
    if (this.subscription?.connection === n && this.subscription.entity === t.entity_id || (this.clearForecast(), this.homeAssistant?.connected === !1)) return;
    const s = ro(n, t.entity_id, e, (r) => {
      this.forecast = r, this.requestUpdate();
    });
    this.subscription = { entity: t.entity_id, connection: n, release: s };
  }
  action(e, t, n, a, s) {
    return n ? h`<button type="button" class=${t} aria-label=${De(a)}
      title=${De(a)} data-level=${De(s)} @click=${() => We(this, n.entity_id)}>${e}</button>` : h`<span class=${t} title=${De(a)} data-level=${De(s)}>${e}</span>`;
  }
  heading(e, t, n) {
    return h`<h2>${this.action(
      h`${t ? vt(t) : f}
      <span>${e}</span>`,
      "heading",
      n
    )}</h2>`;
  }
  reading(e, t, n, a, s) {
    const r = t === void 0 ? "—" : this.formats.number.format(t), o = t === void 0 ? "Indisponible" : `${r} ${n ?? ""}`.trim(), c = h`<strong class="reading-value"><span>${r}</span>
      ${t !== void 0 && n ? h`<span class="reading-unit">${n}</span>` : f}</strong>`, d = h`<small>${e}</small>`;
    return this.action(
      a === "provider-reading" ? h`${d}${c}` : h`${c}${d}`,
      a,
      s,
      `${e} · ${o}`
    );
  }
  compactTemperature(e, t) {
    const n = Ce(e);
    if (n === void 0) return "—";
    const a = !t || t.startsWith("°") ? "°" : t;
    return `${this.formats.number.format(n)}${a}`;
  }
  forecastStrip(e, t, n, a) {
    const s = e === "daily", r = s ? this.formats.weekday : this.formats.hour, o = s ? "Prévisions journalières" : "Prévisions horaires", c = !s || this.config.show_condition !== !1, d = !s || this.config.show_high !== !1, l = s && this.config.show_low !== !1, u = G(t) && this.homeAssistant?.connected !== !1 ? this.forecast : void 0, p = [
      { condition: "rainy", temperature: 12.7 },
      { condition: "rainy", temperature: 12.8 },
      { condition: "cloudy", temperature: 12.5 },
      { condition: "rainy", temperature: 12.1 },
      { condition: "partlycloudy", temperature: 11.6 }
    ].map((b, g) => ({ ...b, datetime: new Date((Math.floor(a / (60 * Ke)) + g + 1) * 60 * Ke).toISOString() })), m = yo(this.testMode ? p : u, e, a, this.formats.dateKey).slice(0, s ? ls(this.config.forecast_days) : 5);
    return m.length ? h`<ol class=${s ? "days" : "hours"} aria-label=${o} style=${H({
      "--forecast-count": String(s ? m.length : 5)
    })}>
      ${m.map(({ timestamp: b, item: g }) => {
      const v = va(g.condition, g.is_daytime === !1), _ = r.format(b), x = this.compactTemperature(g.temperature, n), y = this.compactTemperature(g.templow, n), A = s ? this.formats.date.format(b) : _, w = Ce(g.temperature), M = Ce(g.templow), $ = [
        A,
        c ? v?.name : void 0,
        d && w !== void 0 ? `${s ? "Maximum " : ""}${this.formats.number.format(w)} ${n ?? ""}`.trim() : void 0,
        l && M !== void 0 ? `Minimum ${this.formats.number.format(M)} ${n ?? ""}`.trim() : void 0
      ].filter(Boolean).join(" · ");
      return h`<li>${this.action(
        h`<time datetime=${String(g.datetime)}>${_}</time>
          ${c ? vt(v?.scene, v?.name) : f}
          ${d ? h`<strong class="forecast-high">${x}</strong>` : f}
          ${l ? h`<small class="forecast-low">${y}</small>` : f}`,
        "forecast-cell",
        this.testMode ? void 0 : t,
        $
      )}</li>`;
    })}
    </ol>` : h`<p class="status">${o} indisponibles</p>`;
  }
  vigilance(e) {
    const t = this.config.test_vigilance, n = this.testMode ? t === "missing" ? void 0 : Nt(t) ?? "orange" : Nt(e?.state), a = ["green", "yellow", n, "green", "yellow", void 0, "green"], s = this.testMode ? a.map((c) => c && n && di[c] <= di[n] ? c : n && c ? n : void 0) : ho(e?.state === "unavailable" ? void 0 : e?.attributes), r = n ? li[n] : "Vigilance indisponible", o = (c) => c ? li[c].split(" ")[1] : "niveau indisponible";
    return h`<div class="vigilance">
      ${this.action(
      h`${vt(n === "green" ? "vigilance-clear" : "vigilance")}<span>${r}</span>`,
      "vigilance-status",
      e,
      void 0,
      n
    )}
      <ul class="phenomena" aria-label="Phénomènes de vigilance">
        ${As.map(({ icon: c, label: d }, l) => {
      const u = s[l];
      return h`<li>${this.action(
        h`${vt(c, e ? void 0 : d)}`,
        "phenomenon",
        e,
        `${d} · ${o(u)}`,
        u ?? "missing"
      )}</li>`;
    })}
      </ul>
    </div>`;
  }
  renderToday(e, t, n, a, s) {
    const r = this.testMode ? void 0 : this.source("outdoor_temperature_entity"), o = G(e) ? e?.attributes : void 0, c = this.testMode ? 1027.4 : bo(o?.pressure, o?.pressure_unit), d = this.testMode && t ? Ii[t] : n ?? "Conditions indisponibles";
    return h`
      <header class="today-current">
        <div class="today-group" ?data-missing-condition=${t === void 0}>
          ${this.action(h`${vt(t)}<strong>${d}</strong>`, "condition", e)}
        </div>
        <div class="today-group today-temperatures">
          ${this.reading(
      "Capteur extérieur",
      this.testMode ? 12.4 : Ce(G(r)),
      this.testMode ? "°C" : Aa(r, "unit_of_measurement"),
      "outdoor-reading",
      r
    )}
          ${this.reading(
      "Météo-France",
      this.testMode ? 12.2 : Ce(o?.temperature),
      this.testMode || a === "°C" ? "°" : a,
      "provider-reading",
      e
    )}
        </div>
        <div class="today-group">
          ${this.reading("Pression", c, "hPa", "pressure", e)}
        </div>
      </header>
      ${this.testMode ? h`<span class="test">Mode test</span>` : f}
      ${this.forecastStrip("hourly", e, a ?? (this.testMode ? "°C" : void 0), s)}
      ${this.vigilance(this.testMode ? void 0 : this.source("vigilance_entity"))}
    `;
  }
  renderRain(e, t) {
    const n = this.source("rain_entity"), a = Ms(n?.state, n?.attributes, t), s = a.next, r = {
      dry: "Temps sec",
      rain: "",
      expired: "Prévision périmée",
      partial: "Prévision incomplète",
      unavailable: "Prévision indisponible"
    }[a.status], o = s && `${s.level ? Li[s.level] : "Pluie prévue"}${s.minutes ? ` dans ${s.minutes} min` : " maintenant"}`, c = a.intervals.map(({ start: p, end: m, level: b }) => `${p}–${m} min : ${b === void 0 ? "données manquantes" : Li[b]}`).join(", "), d = a.elapsed !== void 0 && a.elapsed >= 0 ? Vt(a.elapsed) : void 0, l = a.reference, u = (p, m, b) => {
      if (b === void 0) return h`<span class=${m} aria-label=${`${p} indisponible`}>—</span>`;
      const g = this.formats.hour.format(b);
      return h`<time class=${m} datetime=${new Date(b).toISOString()} aria-label=${`${p} ${g}`}>${g}</time>`;
    };
    return h`
      <header>${this.heading(e, "rainy", n)}</header>
      <div class="rain-window">
        ${u("Début de la prévision", "rain-start", l)}
        <p class="rain-note" aria-live="polite">${o || r}
          ${o && r ? h`<small> · ${r}</small>` : f}
        </p>
        ${u("Fin de la prévision", "rain-end", l === void 0 ? void 0 : l + 60 * Ke)}
      </div>
      <div class="rain-track" role="img" aria-label=${c}>
        ${a.intervals.map(({ start: p, end: m, level: b }) => h`<span class="rain-segment"
          data-start=${p} data-end=${m} data-level=${b ?? "missing"}
          title=${`${p}–${m} min · ${b === void 0 ? "Données manquantes" : Li[b]}`}
          style=${H({ "--start": Vt(p), "--end": Vt(m) })}></span>`)}
        ${d ? h`<span class="rain-now" title="Maintenant" style=${H({ "--now": d })}></span>` : f}
      </div>
      ${this.config.show_rain_ticks === !1 ? f : h`
        <div class="rain-ticks" aria-hidden="true">${wo.map((p) => h`<time datetime=${`PT${p}M`}
          style=${H({ "--start": Vt(p) })}>${p}</time>`)}</div>`}
    `;
  }
  render() {
    const { title: e } = _e[this.kind], t = Date.now(), n = this.testMode || this.kind === "rain" ? void 0 : this.source("weather_entity"), a = this.testMode || this.kind === "rain" ? void 0 : this.source("sun_entity"), s = G(a), r = s ? Ce(a?.attributes.elevation) : void 0, o = va(G(n), s === "below_horizon"), c = this.testMode ? zs(this.config.test_scene) ? this.config.test_scene : "rainy" : o?.scene, d = Aa(n, "temperature_unit") ?? this.homeAssistant?.config?.unit_system?.temperature;
    if (this.kind === "today") return h`
      <ha-card class="today" data-scene=${De(c)} data-background="none"
        data-light-text=${this.homeAssistant?.themes?.darkMode !== !1}>
        <div class="content" role="group" aria-label=${e}>${this.renderToday(n, c, o?.name, d, t)}</div>
      </ha-card>`;
    const l = this.kind === "rain" ? this.renderRain(e, t) : h`
      ${this.heading(e, void 0, n)}
      ${this.forecastStrip("daily", n, d, t)}
    `, u = Ve(this.config.background_opacity) ?? 100, p = Ei(this.config.background_blur), m = an(this.config.weather_background), b = m === "illustrated";
    return h`<ha-card class=${this.kind} data-scene=${De(c)} data-background=${m}
      data-light-text=${b && u >= 64 || this.homeAssistant?.themes?.darkMode !== !1}
      style=${H({
      "--weather-opacity": String(u / 100),
      "--weather-blur": p ? `${p}px` : void 0,
      "--weather-light": String(this.kind === "rain" ? 1 : go(c, s, r))
    })}>
      ${p ? h`<div class="weather-filter" aria-hidden="true"></div>` : f}
      ${m === "none" ? f : h`<div class="weather-backdrop" aria-hidden="true">
        ${b ? h`<div class="weather-art">${this.kind === "rain" ? h`<img alt="" src=${ka("rain-leaves")} data-active>` : po.map((g) => h`<img alt="" decoding="async" src=${ka(g)} ?data-active=${g === o?.family}>`)}</div>
          <div class="weather-veil"></div>` : f}
      </div>`}
      <div class="content" role="group" aria-label=${e}>${l}</div>
    </ha-card>`;
  }
}
class ko extends Ln {
  kind = "today";
  static getStubConfig() {
    return { type: `custom:${_e.today.tag}` };
  }
}
class Ao extends Ln {
  kind = "rain";
  static getStubConfig() {
    return { type: `custom:${_e.rain.tag}` };
  }
}
class zo extends Ln {
  kind = "week";
  static getStubConfig() {
    return { type: `custom:${_e.week.tag}` };
  }
}
const It = Ci(class extends Ti {
  constructor() {
    super(...arguments), this.key = f;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Rn(i), this.key = e), t;
  }
}), Hi = {
  sources: ["Appareils et capteurs", "Détection, choix manuels et sources alternatives"],
  display: ["À afficher", "Informations, libellés et ordre d’affichage"],
  appearance: ["Apparence", "Fond, décor et couleurs"],
  actions: ["Actions", "Commandes et gestes"],
  advanced: ["Avancé", "Réglages fins et options de test"]
};
class qi {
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
    const n = this.page, a = n === "home" ? void 0 : t[n];
    return h`<div class="noctis-editor">
      ${n !== "home" && a ? It(n, h`
        <section class="noctis-editor-page" data-editor-page=${n} aria-labelledby="noctis-page-title">
          <button type="button" class="noctis-editor-back" @click=${() => this.go("home")}>← Accueil</button>
          <h3 id="noctis-page-title">${Hi[n][0]}</h3>
          <div class="noctis-editor-fields">${"fields" in a ? a.fields : a}</div>
        </section>`) : h`
        <section class="noctis-editor-page" data-editor-page="home" aria-labelledby="noctis-page-title">
          <h3 id="noctis-page-title">Configuration essentielle</h3>
          <div class="noctis-editor-fields">${e}</div>
          <h3 id="noctis-editor-detail-title">Réglages détaillés</h3>
          <nav aria-labelledby="noctis-editor-detail-title">
            ${Object.keys(Hi).map((s) => {
      const r = t[s];
      if (!r) return f;
      const [o, c] = Hi[s];
      return h`<button type="button" data-editor-target=${s} aria-labelledby=${`noctis-link-${s}`}
                aria-describedby=${`noctis-summary-${s}`} @click=${() => this.go(s)}>
                <span><strong id=${`noctis-link-${s}`}>${o}</strong>
                  <small id=${`noctis-summary-${s}`}>${"summary" in r ? r.summary : c}</small></span>
                <span aria-hidden="true">›</span>
              </button>`;
    })}
          </nav>
        </section>`}
    </div>`;
  }
}
const Di = Q`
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
  return Ms(i?.state, i?.attributes, Date.now()).status === "unavailable";
}
class To extends pe {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [Di, Q`
    label { display: grid; gap: 4px; }
    label.check, label.source-option { display: flex; align-items: baseline; gap: 8px; }
    select { font: inherit; color: var(--primary-text-color); background: var(--card-background-color); padding: 6px; }
  `];
  navigation = new qi(this);
  atypical = !1;
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Ni(this, n);
  }
  checkbox(e, t, n) {
    return h`<label class="check"><input type="checkbox" data-field=${e} .checked=${n}
      @change=${(a) => this.updateConfig(e, a.currentTarget.checked)}>${t}</label>`;
  }
  render() {
    const e = this.config, t = e && Object.keys(_e).find((l) => e.type === `custom:${_e[l].tag}`);
    if (!e || !t) return f;
    const n = ls(e.forecast_days), a = zs(e.test_scene) ? e.test_scene : "rainy", s = Nt(e.test_vigilance) ?? (e.test_vigilance === "missing" ? "missing" : "orange"), [r, o] = t === "today" ? [xt.today.slice(0, 2), xt.today.slice(2)] : [xt[t], []], c = t === "rain" ? Co : void 0, d = ({ field: l, label: u, role: p }) => rn(this.hass, e, l, p, u, this.atypical, (m) => this.updateConfig(l, m), c);
    return this.navigation.render({
      essentials: h`${r.map(d)}
        ${t === "week" ? h`
        <label>Nombre de jours <select data-field="forecast_days" @change=${(l) => this.updateConfig("forecast_days", Number(l.currentTarget.value))}>
          ${[1, 2, 3, 4, 5, 6, 7].map((l) => h`<option value=${l} ?selected=${l === n}>${l}</option>`)}
        </select></label>` : f}`,
      sources: { summary: t === "today" ? "Vigilance, soleil et détection" : "Détection et choix atypiques", fields: h`
        ${o.map(d)}
        ${ks(
        e,
        this.atypical,
        (l) => this.updateConfig("automatic_sources", l),
        (l) => {
          this.atypical = l, this.requestUpdate();
        }
      )}
        ${_s(this.hass, e, r, c)}
      ` },
      display: t === "week" ? { summary: "Pictogrammes et températures min./max.", fields: h`
        ${Object.entries(So).map(([l, u]) => this.checkbox(l, u, e[l] !== !1))}
      ` } : t === "rain" ? {
        summary: "Repères de la frise",
        fields: this.checkbox("show_rain_ticks", "Afficher les repères en minutes", e.show_rain_ticks !== !1)
      } : void 0,
      appearance: t === "today" ? void 0 : { summary: "Fond, opacité et flou", fields: h`
        <label>Fond <select data-field="weather_background" @change=${(l) => this.updateConfig("weather_background", l.currentTarget.value)}>
          ${Object.entries(Mo).map(([l, u]) => h`<option value=${l}
            ?selected=${l === an(e.weather_background)}>${u}</option>`)}
        </select></label>
        ${Oi(e, (l, u) => this.updateConfig(l, u), an(e.weather_background) === "none" ? null : 100)}
      ` },
      advanced: t === "today" ? { summary: "Simulation des conditions et de la vigilance", fields: h`
        ${this.checkbox("weather_test", "Mode de test temporaire (données fictives)", e.weather_test === !0)}
        ${e.weather_test === !0 ? h`
          <label>Condition météo de test <select data-field="test_scene" @change=${(l) => this.updateConfig("test_scene", l.currentTarget.value)}>
            ${Object.entries(Ii).map(([l, u]) => h`<option value=${l} ?selected=${l === a}>${u}</option>`)}
          </select></label>
          <label>Vigilance de test <select data-field="test_vigilance" @change=${(l) => this.updateConfig("test_vigilance", l.currentTarget.value)}>
            ${Object.entries({ ...li, missing: "Indisponible" }).map(([l, u]) => h`<option value=${l}
              ?selected=${l === s}>${u}</option>`)}
          </select></label>
        ` : f}
      ` } : void 0
    });
  }
}
const dt = "noctis-header-card", cn = "noctis-header-card-editor";
function ln(i) {
  return i === "yellow" ? "yellow" : "orange";
}
function Eo(i, e) {
  const t = hi(e, i, "weather_alert_entity", "vigilance"), n = G(S(e?.states, t)), a = Nt(n), s = ln(i.weather_alert_threshold);
  if (!(!t || !a || di[a] < di[s]))
    return { entity: t, level: a, message: li[a], icon: "mdi:alert-outline" };
}
const za = [
  { key: "temperature_entity", label: "Température intérieure", role: "temperature" },
  { key: "humidity_entity", label: "Humidité intérieure", role: "humidity" },
  { key: "power_entity", label: "Puissance électrique", role: "power" },
  { key: "alarm_entity", label: "Alarme Somfy", role: "alarm" }
];
function hi(i, e, t, n) {
  return Fn(i, { ...e, automatic_sources: e.automatic_sources === !0 }, t, n);
}
const Oo = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function pi(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function dn(i) {
  return typeof i == "string" && /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(i) ? i : void 0;
}
function No(i, e) {
  const t = `${e ?? ""} ${i}`;
  return /courrier|mailbox|(?:^|_)mail(?:_|\s)|lettre/i.test(t) ? "mdi:mailbox-outline" : /lave.linge|s.che.linge|buanderie|washer|dryer|lessive/i.test(t) ? "mdi:washing-machine" : /portail|gate/i.test(t) ? "mdi:gate" : /imprimante|printer/i.test(t) ? "mdi:printer-outline" : "mdi:bell-outline";
}
function Hn(i) {
  const e = O(i) ? i : {}, t = e.entity_id ?? e.entity, n = Array.isArray(t) && t.length === 1 ? t[0] : t, a = typeof n == "string" && n.trim() || void 0;
  if (e.condition === "numeric_state") {
    const o = Object.hasOwn(e, "above") ? "above" : "below", c = e[o];
    return { entity: a, operator: o, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const s = Object.hasOwn(e, "state_not") ? "state_not" : "state", r = e[s];
  return { entity: a, operator: s, value: typeof r == "string" ? r : "" };
}
function Io(i, e) {
  const t = i.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(i, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((u) => Object.hasOwn(i, u)).length !== 1) return !1;
  const { entity: a, operator: s, value: r } = Hn(i);
  if (!r.trim()) return !1;
  const o = S(e?.states, a);
  if (s === "state") return o?.state === r;
  const c = G(o);
  if (c === void 0) return !1;
  if (s === "state_not") return c !== r;
  const d = pi(c), l = pi(r);
  return d === void 0 || l === void 0 ? !1 : s === "above" ? d > l : d < l;
}
function qo(i, e) {
  return Array.isArray(i) ? i.flatMap((t) => {
    if (!O(t) || typeof t.message != "string" || !O(t.condition)) return [];
    const n = t.message.trim();
    return n && Io(t.condition, e) ? [{
      message: n,
      icon: dn(t.icon) ?? No(n, Hn(t.condition).entity)
    }] : [];
  }) : [];
}
function mi(i, e, t, n) {
  const a = Ve(t), s = Ei(n);
  return h`
    <ha-card ?data-background-opacity=${a !== void 0} ?data-background-blur=${s > 0} style=${H({
    "--noctis-background-opacity": a === void 0 ? void 0 : `${a}%`,
    "--noctis-background-blur": s > 0 ? `${s}px` : void 0
  })}>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Un = Q`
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
function Wn(i) {
  return i ? Do : Po;
}
const gi = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function ii(i, e) {
  const t = i.profile ?? "custom", [, n, a] = gi[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? a] : [n, a];
}
function Ss(i, e) {
  return Wn(e)[i];
}
function Cs(i, e, t) {
  const n = ii(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((a) => Number((a * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((a) => Number((a + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function jo(i, e, t, n, a) {
  const s = Number(t), r = Cs(i, e, n);
  if (!(!t.trim() || !Number.isFinite(s) || !r))
    return Ss(e, a)[s < r[0] - 1e-9 ? 0 : s > r[1] + 1e-9 ? 2 : 1];
}
function Ro(i, e, t, n) {
  const a = Cs(i, e, t.unit);
  if (!a) return;
  const [s, r] = a.map((l, u) => l < t.lo - 1e-9 || !u && l <= t.lo + 1e-9 ? 1 : l > t.hi + 1e-9 || u && l >= t.hi - 1e-9 ? 0 : 0.5 - (l - t.middle) / t.range * 0.68), [o, c, d] = Ss(e, n);
  return [{ offset: r, color: d }, { offset: r, color: c }, { offset: s, color: c }, { offset: s, color: o }];
}
const Ts = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Es = { card: "Toute la carte", indicators: "Derrière les informations" }, Os = { overlay: "Superposées", split: "Haut et bas" }, Ns = 40;
function Is(i, e, t) {
  return i === !1 && (!e || (Ve(t) ?? 100) <= Ns);
}
function Fo(i) {
  const { temperature: e, humidityAccent: t } = Wn(i);
  return { temperature: e[1], humidity: t };
}
function Lo(i) {
  if (i !== void 0) {
    if (!O(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(Ts, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(gi, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(Es, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(Os, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function qs(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function Ds(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function Ho(i, e, t, n, a) {
  const s = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (l, u, p) => `${(Number(u) * e / 1e3).toFixed(2)} ${(Number(p) * t / 100).toFixed(2)}`), [r, o] = s.slice(s.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: s, x: r, y: o };
  const c = a.createElementNS("http://www.w3.org/2000/svg", "path"), d = [];
  for (const l of s.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", l);
    const u = c.getTotalLength(), p = Math.min(120, Math.floor(u / 8));
    if (!p) {
      d.push(l);
      continue;
    }
    for (let m = 0; m < p; m++) {
      const b = c.getPointAtLength((m + 0.5) * u / p);
      d.push(Ds(b.x, b.y, 1.35));
    }
  }
  return { trace: d.join(""), x: r, y: o };
}
function Uo(i, e, t, n, a, s) {
  const r = n * 36e5, o = t - r, c = [];
  let d = [], l = -1 / 0;
  for (const v of i) {
    if (!O(v) || typeof v.lu != "number" || !Number.isFinite(v.lu)) return "";
    const _ = v.lu * 1e3;
    if (_ <= l || _ > t + 1) return "";
    l = _;
    const x = typeof v.s == "string" && v.s.trim() ? Number(v.s) : NaN;
    if (!Number.isFinite(x) || !O(v.a) || v.a.unit_of_measurement !== e) {
      d = [];
      continue;
    }
    d.length || c.push(d), _ <= o && (d.length = 0), d.push([Math.max(o, _), x]);
  }
  d.length && d.at(-1)[1] === a && l < t && d.push([t, a]);
  const u = c.filter((v) => v.length > 1).slice(-48);
  if (!u.length) return "";
  let p = 1 / 0, m = -1 / 0;
  for (const v of u) for (const [, _] of v)
    p = Math.min(p, _), m = Math.max(m, _);
  const b = Math.max(m - p, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  s?.({ middle: (p + m) / 2, range: b, unit: e, lo: p, hi: m });
  const g = Math.floor(144 / u.length);
  return u.map((v) => {
    const _ = Math.min(v.length, g), x = Array.from({ length: _ }, (w, M) => {
      const [$, z] = v[Math.round(M * (v.length - 1) / (_ - 1))], k = Math.round(($ - o) / r * 1e4) / 10, C = Math.round(500 - (z - (p + m) / 2) / b * 680) / 10;
      return { x: k, y: C };
    }), y = (w) => {
      const M = x[w], $ = x[w + 1];
      return M && $ && M.x < $.x ? ($.y - M.y) / ($.x - M.x) : 0;
    }, A = (w) => {
      const M = y(w - 1), $ = y(w);
      return M * $ > 0 ? Math.sign(M) * Math.min(Math.abs(M), Math.abs($)) : 0;
    };
    return x.map(({ x: w, y: M }, $) => {
      if (!$) return `M${w} ${M}`;
      const z = x[$ - 1], k = (w - z.x) / 3;
      return `C${(z.x + k).toFixed(2)} ${(z.y + k * A($ - 1)).toFixed(2)} ${(w - k).toFixed(2)} ${(M - k * A($)).toFixed(2)} ${w} ${M}`;
    }).join("");
  }).join("");
}
const Pi = 6e4, Wo = 120 * Pi, fi = 5 * Pi, Ps = 5 * Pi, un = 1440 * Pi, Ma = /* @__PURE__ */ new WeakMap();
function Sa(i, e) {
  let t = Ma.get(i);
  t || Ma.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function ni(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return O(e) && e.readyState === 1 ? e : void 0;
}
function Ca(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), a = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(a <= i.gap)) {
    i.gap = a, i.reads.clear();
    for (const s of i.listeners) s();
  }
}
function Bo(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const a = [];
  let s = [];
  const r = Math.ceil(i.length / 2048);
  let o = !1, c = -1 / 0;
  for (let d = 0; d < i.length; d++) {
    const l = i[d];
    if (!O(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return { points: [], baseline: [] };
    const u = l.lu * 1e3;
    if (u <= c || u > t + 1) return { points: [], baseline: [] };
    if (c = u, u <= n) continue;
    O(l.a) && l.a.unit_of_measurement === e && ve(l.s) !== void 0 ? u <= t - fi ? s[0] = l : s.push(l) : (s = [], o = !0), (!d || d % r === 0 || d === i.length - 1) && (a.push(o ? { lu: l.lu } : l), o = !1);
  }
  return { points: a, baseline: s };
}
function Vo(i, e) {
  const { id: t, unit: n, sensor: { reads: a, gap: s } } = i, r = a.get(n), o = r && r.transport === e && r.gap === s && r.expires > Date.now() ? r : void 0, c = o?.end ?? Date.now(), d = i.hours || 2;
  if (o && (!o.started || o.hours >= d))
    return o.hours = Math.max(d, o.hours), o;
  let l = 1 / 0;
  const u = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!p.readers || i.sensor.gap !== s || ni(i.session) !== e)
      return a.get(n) === p && (o && o.expires > Date.now() ? a.set(n, o) : a.delete(n)), { points: [], baseline: [] };
    p.started = !0;
    const m = p.hours * 36e5, b = c - (o?.hours ?? 0) * 36e5, g = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(c - m).toISOString(),
      end_time: new Date(b).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), v = O(g) ? S(g, t) : void 0, _ = Bo(Array.isArray(v) ? v : [], n, b, s);
    if (!o) return _;
    const x = await o.entries;
    if (!x.points.length) {
      const M = _.points.filter(($) => O($) && typeof $.lu == "number" && $.lu < b / 1e3);
      return M.length && M.push({ lu: b / 1e3 }), { points: M, baseline: [] };
    }
    const y = x.points[0], A = O(y) && typeof y.lu == "number" ? y.lu : b / 1e3, w = _.points.filter((M) => O(M) && typeof M.lu == "number" && M.lu < Math.min(A, b / 1e3));
    return A * 1e3 > b + 1 && w.push({ lu: b / 1e3 }), { points: w.concat(x.points), baseline: x.baseline };
  }).catch(async () => o ? o.entries : { points: [], baseline: [], failed: !0 }).then((m) => (l = Date.now() + Ps, p.started && setTimeout(() => {
    a.get(n) === p && a.delete(n);
  }, Math.max(0, p.expires - Date.now())), m)), p = {
    transport: e,
    gap: s,
    end: c,
    hours: d,
    started: !1,
    readers: 0,
    // Completing older history doesn't refresh the already read recent interval.
    get expires() {
      return o?.expires ?? l;
    },
    entries: u,
    deadline: o?.deadline ?? u.then(() => l),
    paths: /* @__PURE__ */ new Map()
  };
  return a.set(n, p), p;
}
function ve(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Go(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function js(i, e, t, n = NaN) {
  const a = Number.isFinite(n) && n <= i && e === t;
  return i + (a ? un : Wo);
}
function Zo(i, e, t, n, a) {
  let s, r = -1 / 0;
  for (const d of i) {
    if (!O(d) || typeof d.lu != "number" || !Number.isFinite(d.lu)) return;
    const l = d.lu * 1e3;
    if (l > n || l <= r) return;
    r = l;
    const u = O(d.a) && d.a.unit_of_measurement === e ? ve(d.s) : void 0;
    (u === void 0 || l <= n - fi) && (s = n <= js(l, u, t, a) ? u : void 0);
  }
  if (s === void 0) return;
  const o = t - s, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(o) + 1e-8 < c ? "steady" : o > 0 ? "up" : "down";
}
class bi {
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
    const s = S(e?.states, t), r = s?.attributes.unit_of_measurement, o = this.source, c = e?.callWS, d = e?.connection ?? c, l = d && ni(d), u = !!c && e?.connected !== !1 && !!l;
    if (o) {
      const p = S(e?.states, o.id), m = p?.attributes.unit_of_measurement, b = (u || p) && ve(G(p)) === void 0, g = (u || typeof m == "string") && m !== o.unit;
      (b || g) && Ca(o.sensor, b ? p?.last_changed ?? p?.last_updated : p?.last_updated);
    } else d && t && s && ve(G(s)) === void 0 && Ca(Sa(d, t), s.last_changed ?? s.last_updated);
    if (!t || !e || !d || !l || !u || typeof r != "string" || !r || ve(G(s)) === void 0) {
      this.reset(), this.publish(void 0, t ? u ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (o?.id !== t || o.unit !== r || o.session !== d || o.transport !== l || o.hours !== n || o.trend !== a) {
      this.reset();
      const p = Sa(d, t), m = { id: t, unit: r, session: d, transport: l, sensor: p, hass: e, hours: n, trend: a, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, p.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const p = o.hass.states?.[t] !== s;
      if (o.hass = e, o.request?.gap !== o.sensor.gap) {
        const m = Date.parse(s?.last_updated ?? s?.last_changed ?? "");
        if (m > o.sensor.gap || !Number.isFinite(m) && p) {
          clearTimeout(this.timer), this.refresh(o);
          return;
        }
      }
      if (o.extended && o.read) {
        const m = Date.parse(s?.last_changed ?? s?.last_updated ?? "");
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
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((s) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, s - Date.now())));
    });
    const a = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== ni(e.session))) {
      if (a.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * Ps) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = a, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const a = e.sensor.gap, s = e.hass.states?.[e.id], r = t.points.at(-1), o = Date.parse(s?.last_changed ?? s?.last_updated ?? ""), c = O(r) && typeof r.lu == "number" && o <= r.lu * 1e3 + 1 && ve(r.s) === ve(G(s));
    e.extended = c;
    const d = `${e.hours}:${c}:${a}:${e.unit}`;
    if (!n.paths.has(d)) {
      const p = a === -1 / 0 ? t.points : t.points.filter((g) => O(g) && typeof g.lu == "number" && g.lu * 1e3 > a);
      let m;
      const b = Uo(
        p,
        e.unit,
        n.end,
        e.hours,
        c ? ve(G(s)) : void 0,
        (g) => {
          m = g;
        }
      );
      n.paths.set(d, { path: b, scale: m });
    }
    const { path: l, scale: u } = n.paths.get(d);
    (l !== this.path || u !== this.scale) && (this.path = l, this.scale = u, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = S(e.hass.states, e.id), n = ve(G(t));
    if (!e.batch) return;
    const a = t?.last_changed ?? t?.last_updated, s = t?.last_updated ?? t?.last_changed, r = Date.parse(a ?? ""), o = Go(a, r), c = Date.parse(s ?? ""), d = Date.now(), l = c < d - un, u = r > d || c > d || r > c || a !== void 0 && !Number.isFinite(r) || s !== void 0 && !Number.isFinite(c), p = e.sensor.gap, m = e.batch.baseline;
    let b = 0, g = m.length;
    for (; b < g; ) {
      const z = Math.floor((b + g) / 2), k = m[z];
      O(k) && typeof k.lu == "number" && k.lu * 1e3 <= d - fi ? b = z + 1 : g = z;
    }
    const v = m[b - 1], _ = O(v) && typeof v.lu == "number" ? v.lu * 1e3 : -1 / 0, x = n !== void 0 && !l && !u && !(c <= p), y = !x || _ <= p ? void 0 : Zo([v], e.unit, n, d, o);
    this.publish(y, y ? "" : l ? "Mesure périmée." : u ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const A = m[b], w = O(A) && typeof A.lu == "number" ? A.lu * 1e3 + fi : 1 / 0, M = y && n !== void 0 && O(v) ? Math.floor(js(_, ve(v.s), n, o)) + 1 : 1 / 0, $ = Math.min(w, M, Number.isFinite(c) ? c + un + 1 : 1 / 0);
    x && $ > d && Number.isFinite($) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil($ - d)));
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
function Ta(i) {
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
  const s = S(i?.states, typeof e == "string" ? e : void 0), r = pi(G(s));
  if (r === void 0) return;
  const o = s?.attributes.unit_of_measurement, c = typeof o == "string" && o.trim() ? o.trim() : n, d = a ? Jo.get(c) : void 0, l = d ? Ko(r, d) : r;
  return Number.isFinite(l) ? {
    value: (a ?? t).format(l),
    unit: d === void 0 ? c : "W"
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
  const t = G(S(i?.states, typeof e == "string" ? e : void 0));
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
const hn = "alarm_control_panel", ec = 350, tc = 550, ic = 10, qt = {
  none: { label: "Aucune action" },
  arm_night: { label: "Armer en mode nuit", state: "armed_night", feature: 4 },
  disarm: { label: "Désarmer", state: "disarmed", feature: 0 },
  arm_away: { label: "Armer en mode normal", state: "armed_away", feature: 2 },
  arm_home: { label: "Armer en mode présence", state: "armed_home", feature: 1 },
  arm_vacation: { label: "Armer en mode vacances", state: "armed_vacation", feature: 32 },
  arm_custom_bypass: { label: "Armer en mode personnalisé", state: "armed_custom_bypass", feature: 16 }
}, Dt = {
  tap: { label: "Appui simple", defaultAction: "arm_night" },
  double_tap: { label: "Double appui", defaultAction: "disarm" },
  hold: { label: "Maintien", defaultAction: "arm_away" }
};
function pn(i, e) {
  if (i === void 0 || O(i) && !Object.hasOwn(i, e))
    return Dt[e].defaultAction;
  const t = O(i) ? i[e] : void 0;
  return typeof t == "string" && Object.hasOwn(qt, t) ? t : "none";
}
function Rs(i) {
  for (let e = i; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function Ui(i, e) {
  const t = e.alarm_entity;
  if (typeof t != "string" || !/^alarm_control_panel\.[a-z0-9_]+$/.test(t)) return;
  const n = S(i?.states, t);
  return n?.entity_id === t ? n : void 0;
}
function Ea(i, e, t) {
  if (!e || !i?.callService || i.connected === !1) return !1;
  const n = G(e), { feature: a, state: s } = qt[t], r = e.attributes.supported_features, o = i.services?.[hn];
  return !n || n === s || S(o, `alarm_${t}`) == null ? !1 : n === "triggered" || n === "pending" ? t === "disarm" : n !== "disarmed" && !Object.values(qt).some((c) => "state" in c && c.state === n) ? !1 : a === 0 || typeof r == "number" && Number.isInteger(r) && r >= 0 && (r & a) !== 0;
}
function nc(i, e) {
  const { code_format: t, code_arm_required: n } = i.attributes;
  return e === "disarm" ? t != null : n === !0 || t != null && n !== !1;
}
function Wi(i, e) {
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
    (!t || !Wi(e, t)) && this.cancel();
  }
  cancelPending() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  blocked(e) {
    return e || !this.host.isConnected || this.host.ownerDocument.hidden || Rs(this.host);
  }
  ticket(e, t = Ui(e.hass, e.config)) {
    const { hass: n, config: a, readOnly: s } = e, r = n?.services?.[hn];
    if (!(this.blocked(s) || this.sending || !t || !G(t) || !n?.callService || n.connected === !1 || !r))
      return {
        id: t.entity_id,
        state: t.state,
        changed: t.last_changed,
        connection: n.connection,
        config: a,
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
    const n = this.ticket(this.context()), a = this.pending;
    this.cancelPending(), !(!n || a && (a.input !== e || !Wi(a.ticket, n))) && (this.press = { ticket: n, input: e, started: performance.now(), double: a !== void 0, origin: t });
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
    const n = this.context(), a = Ui(n.hass, n.config), s = this.ticket(n, a), { hass: r, config: o } = n, c = pn(o.alarm_actions, e);
    if (!(!s || !a || !r?.callService || !Wi(s, t) || c === "none" || !Ea(r, a, c))) {
      if (nc(a, c)) {
        We(this.host, s.id);
        return;
      }
      this.sending = !0;
      try {
        await r.callService(hn, `alarm_${c}`, {}, { entity_id: s.id }, !0);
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
    const e = this.context(), { hass: t, config: n } = e, a = Ui(t, n), s = Qo(t, a?.entity_id ?? hi(t, n, "alarm_entity", "alarm")), r = Object.keys(Dt).flatMap((d) => {
      const l = pn(n.alarm_actions, d);
      return l !== "none" && Ea(t, a, l) ? [`${Dt[d].label} : ${qt[l].label}`] : [];
    }), o = !this.blocked(e.readOnly) && r.length > 0, c = `Somfy · ${s.label}`;
    return h`
      <div class="alarm" data-status=${s.status}>
        <button type="button" class="alarm-button" aria-label=${o ? [c, ...r].join(". ") : c}
          aria-disabled=${!o} tabindex=${o ? 0 : -1}
          @pointerdown=${this.pointerDown} @pointermove=${this.pointerMove} @pointerup=${this.pointerUp}
          @pointercancel=${() => this.cancel()} @lostpointercapture=${() => {
      this.press = void 0;
    }}
          @keydown=${this.keyboardDown} @keyup=${this.keyboardUp} @blur=${() => this.cancel()}
          @click=${this.click} @contextmenu=${(d) => d.preventDefault()}>
          <ha-icon .icon=${s.icon} aria-hidden="true"></ha-icon>
        </button>
      </div>`;
  }
}
function Fs(i) {
  const { temperature: [e, t, n], humidityAccent: a } = Wn(i);
  return Q`
    --noctis-temperature-cold: ${se(e)};
    --noctis-temperature: ${se(t)};
    --noctis-temperature-warm: ${se(n)};
    --noctis-humidity: ${se(a)};
  `;
}
const Ls = Fs(!1), Hs = Fs(!0), Bn = Q`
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
`, sc = Q`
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
    ${Ls}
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

  .banner[data-light-ink] { ${Hs} }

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
`, Oa = 6e4, rc = {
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
  static styles = [Un, sc];
  static properties = { editMode: { attribute: !1 }, preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(cn);
  }
  static getStubConfig() {
    return { type: `custom:${dt}`, automatic_sources: !0 };
  }
  config = {};
  homeAssistant;
  formats = Ta(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new bi(() => this.requestUpdate());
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
    this.localeKey !== n && (this.formats = Ta(e), this.localeKey = n), this.syncTemperatureTrend(), this.requestUpdate();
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
    return this.editMode === !0 || this.preview === !0 || Rs(this);
  }
  openMetric(e) {
    !this.inEditor() && S(this.homeAssistant?.states, e) && We(this, e);
  }
  syncTemperatureTrend() {
    if (!this.isConnected) return;
    const e = hi(this.homeAssistant, this.config, "temperature_entity", "temperature");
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
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, Oa - Date.now() % Oa);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), n = this.homeAssistant, a = this.inEditor(), s = qo(this.config.notifications, n), r = Eo(this.config, n), o = s.length + +!!r, c = this.config.grid_options, d = O(c) && typeof c.columns == "number" && Number.isFinite(c.columns) ? c.columns : void 0, l = O(c) && c.rows === 4, u = Ve(this.config.background_opacity), p = Ei(this.config.background_blur), m = (u ?? (this.config.show_background === !1 ? 0 : 100)) === 0;
    return mi("Noctis En-tête", h`
      <div class="header-layout" ?data-tall=${l} style=${H({ "--header-card-columns": d })}>
      <header class="banner" ?data-transparent=${m} ?data-tall=${l} ?data-blurred=${p > 0}
        style=${H({ "--header-blur": `${p}px` })}
        ?data-light-ink=${n?.themes?.darkMode === !1 && (m || (u ?? 100) <= 55)}>
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: b, value: g }) => b === "dayPeriod" ? h`<span class="period">${g}</span>` : g
    )}</time>
            <span class="date" title=${t}>${t}</span>
          </div>
          <dl class="metrics">
            ${oc.map(({ key: b, label: g, tone: v, unit: _ }) => {
      const x = v === "temperature" ? this.formats.temperature : this.formats.measure, y = hi(n, this.config, b, v), A = !a && y && S(n?.states, y), w = Yo(
        n,
        y,
        x,
        v === "temperature" ? n?.config?.unit_system?.temperature ?? _ : _,
        v === "power" ? this.formats.watts : void 0
      ), M = v === "temperature" && w ? this.temperatureTrend.direction : void 0, $ = M ? rc[M] : void 0, z = w ? cc(w.value, w.unit, !!$) : 1;
      return h`
                <div class="metric" data-tone=${v}>
                  <dt class="visually-hidden">${g}</dt>
                  <dd style=${H({ "--reading-width": z })}
                    title=${w ? `${w.value} ${w.unit}`.trim() : "Indisponible"}>
                    ${w ? h`<span class="value">${w.value}</span>${w.unit ? h`<small>${w.unit}</small>` : f}` : h`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${$ ? h`<ha-icon class="temperature-trend" data-trend=${M}
                      .icon=${$.icon} title=${$.label} aria-hidden="true"></ha-icon>` : f}
                    ${$ ? h`<span class="visually-hidden">${$.label}</span>` : f}
                    ${A && y ? h`<button type="button" class="metric-hit" aria-label=${`Détails : ${g}`}
                      @click=${() => this.openMetric(y)}></button>` : f}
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
            ${s.map(({ icon: b, message: g }) => h`<li class="notice" title=${g}>
              <ha-icon .icon=${b} aria-hidden="true"></ha-icon><span class="visually-hidden">${g}</span></li>`)}
            ${r ? h`<li class="notice" data-weather-level=${r.level} title=${r.message}>
              ${a ? h`
                <ha-icon .icon=${r.icon} aria-hidden="true"></ha-icon>
                <span class="visually-hidden">${r.message}</span>
              ` : h`<button type="button" class="weather-notice" aria-label=${r.message}
                @click=${() => {
      this.inEditor() || We(this, r.entity);
    }}>
                <ha-icon .icon=${r.icon} aria-hidden="true"></ha-icon>
              </button>`}
            </li>` : f}
          </ul>` : f}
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
        ${Object.keys(Dt).map((t) => h`
          <label>${Dt[t].label}
            <select data-field=${`alarm-${t}`} @change=${(n) => {
    const a = n.currentTarget.value;
    e({ ...O(i) ? i : {}, [t]: a });
  }}>
              ${Object.entries(qt).map(([n, { label: a }]) => h`
                <option value=${n} ?selected=${n === pn(i, t)}>${a}</option>`)}
            </select>
          </label>`)}
      </div>
      <small>Au clavier, utilisez Entrée ou Espace. Si un code est demandé, la fiche Home Assistant s’ouvre.</small>
    </details>`;
}
class uc extends pe {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [Di, Q`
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
  navigation = new qi(this);
  atypical = !1;
  constructor() {
    super(), this.config = { type: `custom:${dt}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, Ni(this, n);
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
    const s = n === "above" || n === "below";
    this.updateNotification(e, {
      condition: {
        condition: s ? "numeric_state" : "state",
        ...t ? { entity: t } : {},
        [n]: s ? pi(a) ?? "" : a
      }
    });
  }
  entityPicker(e, t, n, a, s) {
    return Lt(
      this.hass,
      e,
      t,
      { entity: s ? { filter: [{ domain: s }] } : {} },
      n,
      (r) => a(typeof r == "string" && r || void 0)
    );
  }
  renderNotification(e, t) {
    const { entity: n, operator: a, value: s } = Hn(e.condition);
    return h`
      <div class="notice-config">
        <label>Message
          <input type="text" data-field="message" .value=${typeof e.message == "string" ? e.message : ""}
            @change=${(r) => this.updateNotification(t, { message: r.currentTarget.value })}>
        </label>
        <ha-selector data-field="icon" .hass=${this.hass} .label=${"Icône de notification"}
          .selector=${{ icon: {} }} .value=${dn(e.icon)}
          @value-changed=${(r) => {
      r.stopPropagation(), this.updateNotification(t, { icon: dn(r.detail.value) });
    }}></ha-selector>
        ${this.entityPicker("entity", "Entité de la condition", n, (r) => this.setCondition(t, r, a, s))}
        <label>Condition
          <select data-field="operator" .value=${a} @change=${(r) => {
      this.setCondition(t, n, r.currentTarget.value, "");
    }}>
            ${Object.entries(Oo).map(([r, o]) => h`<option value=${r} ?selected=${r === a}>${o}</option>`)}
          </select>
        </label>
        <label>${a === "above" || a === "below" ? "Seuil" : "État (p. ex. on, off)"}
          <input data-field="state" type=${a === "above" || a === "below" ? "number" : "text"} step="any"
            .value=${s} @change=${(r) => {
      this.setCondition(t, n, a, r.currentTarget.value);
    }}>
        </label>
        <button type="button" @click=${() => this.updateNotification(t, void 0)}>Supprimer cette notification</button>
      </div>
    `;
  }
  render() {
    const e = { ...this.config, automatic_sources: this.config.automatic_sources === !0 };
    return this.navigation.render({
      essentials: h`${za.map(({ key: t, label: n, role: a }) => rn(
        this.hass,
        e,
        t,
        a,
        n,
        this.atypical,
        (s) => this.updateConfig(t, s)
      ))}`,
      sources: { summary: "Détection, choix atypiques et source de vigilance", fields: h`
        ${rn(
        this.hass,
        e,
        "weather_alert_entity",
        "vigilance",
        "Vigilance météo",
        this.atypical,
        (t) => this.updateConfig("weather_alert_entity", t)
      )}
        ${ks(
        e,
        this.atypical,
        (t) => this.updateConfig("automatic_sources", t),
        (t) => {
          this.atypical = t, this.requestUpdate();
        }
      )}
        ${_s(this.hass, e, za.map(({ key: t, label: n, role: a }) => ({ field: t, label: n, role: a })))}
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
      appearance: Oi(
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
          <select data-field="weather_alert_threshold" .value=${J(ln(this.config.weather_alert_threshold))}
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
const ut = "noctis-laundry-card", mn = "noctis-laundry-card-editor", Ge = ["wash", "rinse", "spin", "dry"], Vn = [...Ge, "running", "paused", "ready", "finished", "unload"], yi = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, gn = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, Us = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, Ws = {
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
}, Bs = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, Vs = { dark: "Neutre foncé", light: "Neutre clair" }, Gs = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function ke(i) {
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
}, Zs = new Map(Vn.flatMap(
  (i) => bn[i].map((e) => [e, i])
));
function hc(i) {
  const e = ke(i);
  return e === void 0 ? void 0 : Zs.get(e);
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
  if (i === void 0) return Zs;
  if (!O(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, a] of Object.entries(i)) {
    const s = Vn.find((r) => r === n);
    if (!s || !Array.isArray(a))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const r of a) {
      const o = ke(r);
      if (!o || t.has(o))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(o, s);
    }
  }
  return t;
}
function Na(i, e) {
  if (!O(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = Ye(i.remaining, `${e}.remaining`), n = Ye(i.unload, `${e}.unload`), a = Ye(i.door, `${e}.door`);
  if (a && (!a.entity.startsWith("binary_sensor.") || a.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const s = O(i.remaining) ? i.remaining.format : void 0, r = At(fn, s, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: Ye(i.status, `${e}.status`),
    phase: Ye(i.phase, `${e}.phase`),
    unload: n,
    door: a,
    unloadMode: At(Gs, i.unload_mode, n ? "signal" : a ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: r },
    estimatedEnd: Ye(i.estimated_end, `${e}.estimated_end`),
    states: pc(i.states, `${e}.states`)
  };
}
function At(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function rt(i) {
  if (!O(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys(Us), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: Na(i.washer ?? {}, "washer"),
    dryer: Na(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: At(Ws, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    backgroundOpacity: Ve(i.background_opacity),
    backgroundBlur: i.background_blur,
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || yi.ready,
    infoPosition: At(Bs, i.info_position, "auto", "info_position"),
    finish: At(Vs, i.finish, "dark", "finish")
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
function Ae(i, e) {
  const t = S(i, e?.entity), n = G(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? S(t?.attributes, e.attribute) : n;
}
function vi(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function Ht(i, e) {
  const t = S(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? S(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const s = t?.attributes.unit_of_measurement, r = typeof s == "string" ? S(mc, s.trim()) : void 0;
    if (r) return r;
  }
  const n = Ae(i?.states, e);
  if (Number.isFinite(vi(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function fc(i, e) {
  if (e === "clock") {
    const a = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!a || a[1] && Number(a[2]) >= 60) return;
    const s = Number(a[1] ?? 0) * 60 + Number(a[2]) + Number(a[3]) / 60;
    return Number.isSafeInteger(Math.ceil(s)) ? s : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * gc[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function bc(i, e, t) {
  const n = vi(Ae(i?.states, e));
  return n > t ? n : void 0;
}
function yc(i, e, t, n) {
  const a = Ae(i?.states, e), s = e.format === "auto" ? Ht(i, e) : e.format;
  if (!s) return {};
  if (s !== "timestamp") {
    const c = fc(a, s);
    if (c === void 0) return {};
    const d = S(i?.states, e.entity), l = JSON.stringify([e.entity, e.attribute, s]), u = n?.duration?.key === l ? n.duration : void 0, p = vi(e.attribute ? d?.last_updated : d?.last_changed), m = u?.minutes === c;
    let b = p;
    m && (e.attribute || !Number.isFinite(p)) && Number.isFinite(u.measuredAt) && (b = u.measuredAt), !Number.isFinite(b) && u && !m && (b = t), n && (n.duration = { key: l, minutes: c, measuredAt: b });
    const g = b + c * Gt;
    return {
      minutes: Math.ceil(c),
      end: b <= t && g > t && Number.isFinite(new Date(g).getTime()) ? g : void 0
    };
  }
  const r = vi(a);
  if (!Number.isFinite(r)) return { isTimestamp: !0 };
  const o = Math.max(0, r - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(o / Gt),
    end: o ? r : void 0,
    refreshIn: o ? o % Gt || Gt : void 0
  };
}
function vc(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, a = e?.locale?.time_format, s = a === "12" || a !== "24" && new Intl.DateTimeFormat(a === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, r = new Intl.DateTimeFormat(t, {
    hour: s ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: s ? "h12" : "h23",
    timeZone: n
  }), o = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), c = r.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: o.format(i) };
}
const $c = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, wc = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, xc = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, _c = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, Bi = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, Zt = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, Vi = /\b(?:cycle|programme?|program|laundry job)\b/, Gi = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, kc = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, Ia = /\b(?:last|previous|derniere|dernier|debut|start)\b/, Zi = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, Ac = /\b(?:door|porte|contact)\b/, Ji = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, zc = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, Mc = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function zt(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function Jt(i, e) {
  return e.some((t) => {
    const n = zt(t);
    return $c.test(n) || !_c.test(n) && (i === "washer" ? wc : xc).test(n);
  });
}
function Js(i, e) {
  const t = S(i?.entities, e), a = S(i?.states, e)?.attributes ?? {}, s = e.split(".", 1)[0], r = [e.slice(s.length + 1), t?.name, t?.translation_key, a.friendly_name];
  return { entry: t, attributes: a, domain: s, name: r };
}
function yn(i, e) {
  const { entry: t, attributes: n, domain: a, name: s } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(a)) return !1;
  const r = s.map(zt).join(" "), o = Object.keys(n).map(zt), c = n.device_class ?? t?.device_class;
  if (i === "door")
    return a === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const d = Array.isArray(n.options) && n.options.some((l) => zc.test(zt(l)));
  return i === "estimated_end" ? a === "sensor" && kc.test(r) && !Ia.test(r) && !Ji.test(r) : i === "remaining" ? o.some((l) => Gi.test(l)) ? !0 : Ji.test(r) ? !1 : Gi.test(r) || a === "timer" && Vi.test(r) || (c === "duration" || c === "timestamp" || Mc.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(r) && !Ia.test(r) : i === "unload" ? o.some((l) => Zi.test(l)) || Zi.test(r) : Ji.test(r) || Gi.test(r) || Zi.test(r) ? !1 : i === "phase" ? d || Zt.test(r) || o.some((l) => Zt.test(l)) || Vi.test(r) && Bi.test(r) && a === "sensor" : d || Bi.test(r) || Zt.test(r) || Vi.test(r) || o.some((l) => Zt.test(l) || Bi.test(l));
}
function $i(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((l) => ({ id: l, ...Js(i, l) })), a = new Set(n.filter(({ entry: l, name: u }) => l?.device_id && Jt(e, u)).map(({ entry: l }) => l.device_id)), s = Object.entries(i?.devices ?? {}).flatMap(([l, u]) => !u || u.entry_type === "service" ? [] : !a.has(l) && !Jt(e, [u.name_by_user, u.name, u.model, u.model_id]) ? [] : [l]), r = new Set(s), o = ({ entry: l, name: u }) => t ? l?.device_id === t : l?.device_id ? r.has(l.device_id) : Jt(e, u), c = n.filter(o), d = () => {
    const l = S(i?.devices, t)?.area_id;
    return n.filter((u) => {
      if (!yn("door", u)) return !1;
      if (o(u)) return !0;
      const p = S(i?.devices, u.entry?.device_id), m = u.entry?.area_id || p?.area_id;
      return m ? m === l : [...u.name, p?.name_by_user, p?.name].some((b) => Ac.test(zt(b)) && Jt(e, [b]));
    }).map(({ id: u }) => u);
  };
  return {
    devices: s,
    entities: (l) => l === "door" ? d() : c.filter((u) => yn(l, u) && (l !== "estimated_end" || Ht(i, { entity: u.id }) === "timestamp")).map(({ id: u }) => u)
  };
}
function Sc(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((s) => {
    const r = S(i?.entities, s?.entity)?.device_id;
    return r ? [r] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const a = Object.entries(i?.entities ?? {}).flatMap(([s, r]) => r?.device_id === n && yn("estimated_end", Js(i, s)) && Ht(i, { entity: s }) === "timestamp" ? [{ entity: s }] : []);
  return a.length === 1 ? a[0] : void 0;
}
function Mt(i) {
  return i === "running" || i === "paused" || Ge.some((e) => e === i);
}
function wi(i, e) {
  const t = ke(e);
  return t ? i.states.get(t) : void 0;
}
function Le(i, e) {
  const t = S(i, e?.entity);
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
  update(e, t, n, a, s, r, o) {
    const c = JSON.stringify([
      e.device,
      e.status,
      e.phase,
      e.unloadMode,
      e.unload,
      e.door,
      [...e.states]
    ]);
    if ((this.scope !== c || this.connection !== t?.connection || !t || t.connected === !1) && this.reset(), this.scope = c, this.connection = t?.connection, Mt(n)) {
      if (!Mt(this.previous)) {
        const d = e.status?.attribute ? NaN : Le(t?.states, e.status);
        this.activeSince = Number.isFinite(d) && d <= s ? d : s;
      }
      this.localEnd = void 0;
    } else n === "ready" && this.localEnd !== void 0 ? this.reset() : a === "unavailable" || n === "unavailable" ? this.activeSince = void 0 : n === "unload" && this.previous !== "unload" && this.activeSince !== void 0 && (this.localEnd = r !== void 0 && r >= this.activeSince && r <= s ? r : s, this.activeSince = void 0);
    if (this.previous = n, n === "unload")
      return this.localEnd ??= o, this.localEnd;
  }
}
function Ks(i, e) {
  return ke(Ae(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function Tc(i, e, t) {
  const n = wi(i, Ae(e, i.status)), a = wi(i, Ae(e, i.phase)), s = Le(e, i.status), r = [
    n === "finished" || n === "unload" ? i.status : void 0,
    a === "finished" && (n !== "running" || Le(e, i.phase) >= s) ? i.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [Le(e, c)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && Ks(e, i.unload) === "termine") {
    const c = Le(e, i.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const o = r.filter((c) => Number.isFinite(c) && c <= t);
  return o.length ? Math.min(...o) : void 0;
}
function Ys(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function Ec(i, e) {
  const t = wi(i, Ae(e, i.status));
  if (!t) return "unavailable";
  const n = wi(i, Ae(e, i.phase)), a = t === "running" && n === "finished" && Le(e, i.phase) >= Le(e, i.status);
  if (t === "running" && !a)
    return Ge.find((r) => r === n) ?? "running";
  const s = a || t === "ready" && n === "finished" ? "finished" : t;
  if (s !== "ready" && s !== "unload" && s !== "finished") return s;
  if (i.unloadMode === "signal" && i.unload) {
    const r = Ks(e, i.unload);
    return r === "on" || r === "termine" ? "unload" : r === "off" || r === "vide" ? "ready" : r === "en cours" ? s === "finished" ? "finished" : "running" : s === "finished" ? "finished" : "unavailable";
  }
  return s;
}
function Oc(i, e, t = Date.now(), n) {
  const a = e?.connected === !1 ? "unavailable" : Ec(i, e?.states);
  if (a === "unload" || a === "finished" && i.unloadMode === "door") {
    const l = Tc(i, e?.states, t);
    if (a === "unload") return Ys(l, t);
    if (l !== void 0) return { state: a, completedAt: l };
  }
  if (a !== "running" && !Ge.some((l) => l === a)) return { state: a };
  const s = i.remaining ? yc(e, i.remaining, t, n) : {}, r = i.estimatedEnd ?? (s.isTimestamp ? void 0 : Sc(e, i)), o = bc(e, r, t) ?? s.end, c = s.isTimestamp && s.minutes === 0 ? void 0 : s.minutes, d = Math.min(s.refreshIn ?? 1 / 0, o === void 0 ? 1 / 0 : o - t);
  return {
    state: a,
    ...c !== void 0 ? { minutes: c } : {},
    ...o !== void 0 ? { end: o } : {},
    ...Number.isFinite(d) ? { refreshIn: d } : {}
  };
}
function qa(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const Nc = Q`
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
  const s = [];
  for (const r of i) {
    if (!O(r) || typeof r.s != "string" || typeof r.lu != "number" || !Number.isFinite(r.lu) || r.lu < n - et || r.lu > a + et) return;
    const o = O(r.a) ? r.a : void 0;
    if (t.attribute && !o && ke(r.s)) return;
    const c = !t.attribute && typeof r.lc == "number" ? r.lc : r.lu;
    if (!Number.isFinite(c) || c > r.lu + et) return;
    const d = ke(t.attribute && ke(r.s) ? S(o, t.attribute) : r.s);
    s.push({
      signal: e,
      state: d,
      at: Math.max(c, n),
      recorded: !0,
      boundary: c <= n + et,
      updatedAt: r.lu
    });
  }
  return s;
}
function jc(i, e, t, n) {
  const a = O(i) ? i : void 0, s = e.map(({ signal: r, source: o }) => Pc(S(a, o.entity), r, o, t, n));
  return {
    events: s.flatMap((r) => r ?? []),
    complete: s.every((r, o) => !!r || e[o].signal === "phase")
  };
}
function vn(i) {
  return i === "running" || Ge.some((e) => e === i);
}
function Kt(i) {
  return vn(i) || i === "paused";
}
function Rc(i) {
  const e = (a) => (a.boundary ? 0 : 2) + Number(a.recorded), t = (a, s) => JSON.stringify([a.signal, a.state, s]), n = new Set(i.filter((a) => a.recorded && !a.boundary).map((a) => t(a, Math.floor(a.at * 1e3))));
  return i.filter((a) => {
    const s = a.at * 1e3, r = Math.round(s);
    return a.recorded || a.at !== r / 1e3 || !n.has(t(a, r));
  }).sort((a, s) => a.at - s.at || e(s) - e(a));
}
function Fc(i, e, t) {
  const n = Rc(e), a = {}, s = (u) => u?.state ? i.states.get(u.state) : void 0;
  let r, o, c = -1 / 0, d = !1, l = 0;
  for (; l < n.length; ) {
    const u = n[l].at, p = { ...a }, m = {};
    for (; l < n.length && n[l].at === u; l++) {
      const z = n[l], k = m[z.signal];
      k ? k.recorded === z.recorded && k.boundary === z.boundary && k.state !== z.state && (m[z.signal] = { ...k, state: void 0 }) : m[z.signal] = z;
    }
    Object.assign(a, m);
    const b = s(a.status), g = s(a.phase), v = s(p.status) !== b, _ = s(p.phase) !== g;
    (v && Kt(b) && !Kt(s(p.status)) || r && vn(b) && _ && vn(g)) && (r = void 0), (m.status && !m.status.state || m.phase && p.phase?.state && !m.phase.state) && (c = u, d = !1), d ||= [m.status, m.phase].some((z) => z?.recorded && Kt(s(z)));
    const x = (z) => z?.state?.normalize("NFD").replace(/\p{M}/gu, "") === "termine", y = m.status && v && (b === "finished" || b === "unload") ? m.status : m.phase && _ && g === "finished" ? m.phase : b && !Kt(b) && x(m.unload) && !x(p.unload) ? m.unload : void 0, A = !!(y?.recorded && !y.boundary && b && d);
    y && (!r || !r.recorded && A) && (r = { at: u, recorded: A, opened: !1 }, A && (d = !1));
    const w = m.door, M = o && (o.updatedAt ?? o.at), $ = w?.recorded && o?.state === "off" && M !== void 0 && M >= c && M <= u;
    r && t && r.recorded && b && w && !w.boundary && u > r.at && w.state === "on" && p.door?.state === "off" && $ && (r.opened = !0), w?.recorded && (o = w);
  }
  return r;
}
const Ki = [0, 5e3, 3e4];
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
  update(e, t, n, a, s = !1) {
    if (e !== this.config) {
      this.config = e;
      const m = e.unloadMode === "door" ? e.door : e.unloadMode === "signal" ? e.unload : void 0, b = m && e.status ? JSON.stringify([e.unloadMode, e.device, e.status, e.phase, m, [...e.states]]) : void 0;
      b !== this.key && (this.suspend(), this.key = b, this.sources = b ? qc(e) : []);
    }
    const r = e.unloadMode === "door";
    if (!this.key) return r ? n === "ready" ? "unavailable" : n === "finished" ? "unload" : n : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t;
    const o = Mt(n);
    o && !Mt(this.state) && this.invalidate(), this.state = n, this.signalNeedsHistory = s, this.changed = a;
    const c = Date.now() / 1e3;
    o && (this.pendingSince = void 0, this.openedAt = void 0);
    let d;
    const l = this.sources.map(({ signal: m, source: b }) => {
      const g = S(t.states, b.entity), v = Dc(b.attribute ? g?.last_updated : g?.last_changed);
      return {
        signal: m,
        state: ke(Ae(t.states, b)),
        stamp: v !== void 0 && v <= c + 5 ? v : void 0
      };
    }), u = JSON.stringify(l);
    if (u !== this.signature) {
      this.signature = u;
      for (const [b, { signal: g, state: v, stamp: _ }] of l.entries()) {
        const x = this.last.get(g), y = _ ?? c;
        if (x && x.state === v && (x.at === y || _ === void 0 || this.sources[b].source.attribute)) continue;
        g === "door" && v === "on" && _ !== void 0 && x && x.state !== "on" && (!x.stamped || x.at < _) && (d = _);
        const A = { signal: g, state: v, at: y, recorded: !1, boundary: !1, stamped: _ !== void 0 };
        this.live.push(A), this.last.set(g, A);
      }
      this.live = this.live.slice(-256);
      const m = l.some(({ signal: b, state: g, stamp: v }) => b !== "door" && v !== void 0 && !!g && ["finished", "unload"].includes(e.states.get(g) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !m : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (!r)
      return (n !== "unload" || !s) && this.clearTimer(), this.schedule(), n;
    if (o) return n;
    const p = l.reduce((m, { signal: b, state: g, stamp: v }) => b !== "door" && v !== void 0 && g && ["finished", "unload"].includes(e.states.get(g) ?? "") ? Math.max(m, v) : m, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && p > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), d !== void 0 && this.pendingSince !== void 0 && d > Math.max(this.pendingSince, p) && (this.openedAt = d), (this.openedAt !== void 0 || this.end?.opened || n === "unavailable") && this.clearTimer(), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= c, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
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
    this.attempts = Ki.length, this.clearTimer();
  }
  clearTimer() {
    window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= Ki.length || this.state === "unavailable" || Mt(this.state)) return;
    if (this.config?.unloadMode === "door") {
      if (this.end?.opened || this.openedAt !== void 0 || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.currentCycleMatches && (this.completedAt !== void 0 && this.contactMatches() || !this.end && !this.untimedEnd && this.state === "ready")) return;
    } else if (this.state !== "unload" || !this.signalNeedsHistory || this.completedAt !== void 0) return;
    this.lookupStartedAt ??= performance.now();
    const e = Math.max(0, this.lookupStartedAt + Ki[this.attempts] - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++;
    const t = this.generation, n = this.sources, a = Date.now(), s = a - Ic * 1e3;
    let r;
    try {
      const o = await Promise.race([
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
        new Promise((c, d) => {
          r = window.setTimeout(() => d(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const c = jc(o, n, s / 1e3, a / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(r), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
const Pt = ["status", "phase", "remaining", "unload"];
function Xs(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function Da(i, e) {
  const t = S(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function Yi(i) {
  return Ge.some((e) => i.includes(e));
}
function $n(i, e, t) {
  const n = {}, a = [];
  if (!t || !S(i?.devices, t)) return { preset: n, ambiguous: a };
  const s = $i(i, e, t), r = (g) => Da(i, g).map(hc), o = s.entities("status").filter((g) => {
    const v = r(g);
    return v.includes("ready") && v.includes("running") && !Yi(v);
  }), c = s.entities("status").filter((g) => {
    const v = r(g);
    return v.includes("ready") && Yi(v);
  }), d = o.length ? o : c, l = s.entities("phase").filter((g) => !d.includes(g) && Yi(r(g))), u = s.entities("remaining").flatMap((g) => {
    const v = Ht(i, { entity: g });
    return v ? [{ id: g, format: v }] : [];
  }), p = u.filter(({ format: g }) => g !== "timestamp"), m = (p.length ? p : u).map(({ id: g }) => g), b = Object.entries(i?.entities ?? {}).flatMap(([g, v]) => {
    if (v?.device_id !== t) return [];
    const _ = Da(i, g).map(ke);
    return ["en cours", "terminé", "vidé"].every((x) => _.includes(x)) ? [g] : [];
  });
  for (const [g, v] of Object.entries({ status: d, phase: l, remaining: m, unload: b }))
    v.length > 1 && a.push(g), v.length === 1 && (n[g] = g === "remaining" ? { entity: v[0], format: "auto" } : v[0]);
  return { preset: n, ambiguous: a };
}
function Qs(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const a = new Set(Pt.filter((s) => Array.isArray(i.detected_sources) && i.detected_sources.includes(s)));
  if (e !== i.device) {
    for (const s of a) delete n[s];
    a.clear();
  }
  for (const s of Pt)
    n[s] !== void 0 || t[s] === void 0 || s === "unload" && !Xs(i) || (n[s] = t[s], a.add(s));
  return a.size ? n.detected_sources = [...a] : delete n.detected_sources, n;
}
function Pa(i, e, t) {
  if (typeof t.device == "string" && t.device.trim()) return t.device.trim();
  const n = new Set(Pt.flatMap((s) => {
    const r = t[s], o = typeof r == "string" ? r : O(r) && typeof r.entity == "string" ? r.entity : void 0, c = S(i?.entities, o)?.device_id;
    return c ? [c] : [];
  }));
  if (n.size > 1) return;
  const a = $i(i, e).devices.filter((s) => !n.size || n.has(s));
  return a.length === 1 ? a[0] : void 0;
}
function er(i, e) {
  const t = O(e.washer) ? e.washer : {}, n = O(e.dryer) ? e.dryer : {}, a = Pa(i, "washer", t), s = Pa(i, "dryer", n);
  return !a || a !== s ? { washer: a, dryer: s } : { washer: t.device ? a : void 0, dryer: n.device ? s : void 0 };
}
function ja(i, e) {
  if (e.automatic_sources !== !0 || !i) return e;
  const t = { ...e }, n = er(i, e);
  for (const a of ["washer", "dryer"]) {
    const s = t[a];
    if (s !== void 0 && !O(s)) continue;
    const r = s ?? {}, o = n[a];
    o && (t[a] = Qs(r, o, $n(i, a, o).preset));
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
    const s = S(i.states, a?.entity);
    if (!s || s.state === "unknown" || s.state === "unavailable") return;
    const r = a?.attribute ? s.last_updated : s.last_changed;
    return r && Number.isFinite(Date.parse(r)) ? r : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class Wc {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, a, s) {
    const r = Hc(e, t, n), o = a === "unload" ? Uc(e, n, s) : void 0, c = a === "running" || a === "paused" || Ge.some((l) => l === a), d = this.key === r && o !== void 0 && o !== this.cycle && !this.cycle?.startsWith("recorder:") && o.startsWith("recorder:") && s !== void 0 && this.confirmedAt !== void 0 && s <= this.confirmedAt;
    if ((this.key !== r || this.cycle !== o && !d || a !== "unload") && (this.confirmed = !1, this.confirmedAt = void 0), c && (!this.wasActive || this.key !== r))
      try {
        window.localStorage.removeItem(r);
      } catch {
      }
    if (this.key = r, this.cycle = o, this.wasActive = c, this.confirmed && d && this.confirm(), a !== "unload") return !1;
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
const Bc = {
  ...yi,
  unavailable: "Indisponible"
}, Ra = 400;
function Fa(i) {
  const { device: e, status: t, phase: n, remaining: a, estimatedEnd: s, door: r, unload: o, unloadMode: c } = i;
  return JSON.stringify([e, t, n, a, s, r, o, c]);
}
const $e = (i) => new URL(i, import.meta.url).href, Vc = {
  night: $e("cozy-laundry-night.webp"),
  original: $e("cozy-laundry-original.webp"),
  slate: $e("cozy-laundry-nook.webp"),
  nocturne: $e("cozy-laundry-nocturne.webp")
}, ye = [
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
  static styles = [Bn, Un, Nc];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(mn);
  }
  static getStubConfig() {
    return { type: `custom:${ut}`, background: "night", automatic_sources: !0 };
  }
  config = rt({});
  rawConfig = {};
  homeAssistant;
  observations = ye.map(() => ({}));
  doors = ye.map(() => new Lc());
  completions = ye.map(() => new Cc());
  confirmations = ye.map(() => new Wc());
  machinePresses = /* @__PURE__ */ new Map();
  readings = ye.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470;
    t !== this.isWide && (this.isWide = t, this.config.infoPosition === "auto" && this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant, n = ye.map((a, s) => this.machineEntity(s));
    if (this.homeAssistant = e, this.rawConfig.automatic_sources === !0) {
      const a = rt(ja(e, this.rawConfig));
      ye.some(({ side: s }) => Fa(a[s]) !== Fa(this.config[s])) && this.clearMachinePresses(), this.config = a;
    }
    this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone || n.some((a, s) => a !== this.machineEntity(s))) && this.requestUpdate();
  }
  setConfig(e) {
    this.rawConfig = O(e) ? e : {}, this.config = rt(O(e) ? ja(this.homeAssistant, e) : e), this.clearMachinePresses(), this.updateReadings(), this.requestUpdate();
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
    const t = this.config[ye[e].side];
    return [t.status, t.phase, t.remaining, t.estimatedEnd].find((a) => S(this.homeAssistant?.states, a?.entity))?.entity;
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
      this.cancelMachinePress(e), n && We(this, n);
      return;
    }
    if (!n && !a) return;
    const s = this.machinePresses.get(e), { clientX: r, clientY: o, timeStamp: c } = t;
    if (this.cancelMachinePress(e), s && c - s.time < Ra && Math.hypot(s.x - r, s.y - o) < 24) {
      s.unload && this.confirmUnload(e, t);
      return;
    }
    if (t.detail > 1) return;
    const d = window.setTimeout(() => {
      this.machinePresses.delete(e), n && this.isConnected && !this.inEditor() && n === this.machineEntity(e) && We(this, n);
    }, Ra);
    this.machinePresses.set(e, { time: c, x: r, y: o, unload: a, timer: d });
  }
  updateReadings() {
    const e = Date.now(), t = ye.map(({ side: s }, r) => {
      const o = this.config[s], c = Oc(o, this.homeAssistant, e, this.observations[r]), d = this.doors[r], l = this.completions[r], u = o.unloadMode === "door", p = u ? void 0 : l.update(
        o,
        this.homeAssistant,
        c.state,
        c.state,
        e,
        c.completedAt,
        c.completedAt
      ), m = this.isConnected ? d.update(o, this.homeAssistant, c.state, () => this.updateReadings(), p === void 0) : c.state, b = u ? d.completedAt : c.completedAt;
      if (this.homeAssistant && !this.inEditor() && this.confirmations[r].update(this.homeAssistant, s, o, m, b))
        return d.stopLookup(), { state: "ready" };
      const g = u ? l.update(
        o,
        this.homeAssistant,
        m,
        c.state,
        e,
        b ?? c.completedAt,
        b
      ) : p ?? (d.completedAt === void 0 ? void 0 : l.update(
        o,
        this.homeAssistant,
        m,
        c.state,
        e,
        void 0,
        d.completedAt
      ));
      return m === "unload" ? Ys(g, e) : m === c.state ? c : { state: m };
    });
    t.some(({ state: s, minutes: r, end: o, completedAt: c, elapsed: d }, l) => {
      const u = this.readings[l];
      return s !== u.state || r !== u.minutes || o !== u.end || c !== u.completedAt || d !== u.elapsed;
    }) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const a = Math.min(...t.map((s) => s.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(a) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(a, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return mi("Buanderie", h`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-faint-background=${this.config.backgroundOpacity !== void 0 && this.config.backgroundOpacity <= 40}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? h`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${Vc[t]} alt=""></div>
        ` : f}
        ${ye.map(({ side: n, image: a, plates: s }, r) => {
      const { state: o, minutes: c, end: d, elapsed: l } = this.readings[r], u = o === "ready" ? this.config.readyLabel : Bc[o], p = d === void 0 ? void 0 : vc(d, this.homeAssistant), m = d === void 0 || !p ? f : h`
            <time class="end-slot estimated-end" datetime=${new Date(d).toISOString()}
              title=${`Fin prévue le ${p.date} à ${p.time}`}>${e ? "(à " : "à "}<span class="time-value">${p.time}</span>${e ? ")" : f}</time>
          `, b = c === void 0 ? f : h`
            <span class="duration-slot">${e ? f : "dans "}<span class="remaining">${qa(c)}</span></span>
          `, g = gn[n], v = o === "unload" && !this.inEditor(), _ = !this.inEditor() && !!this.machineEntity(r);
      return h`
            <section class=${n} data-state=${o} ?data-inspect=${_} aria-labelledby=${`${n}-name`}
              @click=${(x) => this.pressMachine(r, x)}>
              <h3 class="machine-name" id=${`${n}-name`}>${g}</h3>
              ${_ ? h`
                <button class="machine-info" type="button" aria-label=${`Fiche Home Assistant · ${g}`}></button>
              ` : f}
              ${this.config.showAppliances ? h`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${s[this.config.finish]} alt="">
                    <div class="window ${n}" data-state=${o}>
                      <img class="drum" src=${a} alt="">
                    </div>
                  </div>
                </div>
              ` : f}
              <div class="details" ?data-long-phase=${u.length >= 10}>
                <div class="info">
                  <p class="reading" title=${o === "ready" ? this.config.readyLabel : f}>
                    <span class="phase" aria-live="polite" role=${v ? "button" : f}
                      tabindex=${v ? "0" : f}
                      aria-label=${v ? `${g} à vider. Confirmer le vidage` : f}
                      @keydown=${(x) => {
        !x.repeat && (x.key === "Enter" || x.key === " ") && this.confirmUnload(r, x);
      }}>${u}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${p !== void 0 || c !== void 0 || l !== void 0}>
                  ${e ? [b, m] : [m, b]}
                  ${l === void 0 ? f : h`
                    <span class="elapsed">depuis <span class="time-value">${qa(l)}</span></span>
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
const La = { washer: "Lave-linge", dryer: "Sèche-linge" }, Xi = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, Zc = ["phase", "remaining", "estimated_end", "unload"], wt = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function je(i) {
  return typeof i == "string" ? i : O(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class Jc extends pe {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  navigation = new qi(this);
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${ut}` };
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
    return this.error = void 0, this.config = e, Ni(this, e), !0;
  }
  updateMachine(e, t, n) {
    const a = { ...this.machine(e) };
    if (n === void 0 ? delete a[t] : a[t] = n, Pt.some((s) => s === t) && Array.isArray(a.detected_sources)) {
      const s = a.detected_sources.filter((r) => r !== t);
      s.length ? a.detected_sources = s : delete a.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: a });
  }
  updateDevice(e, t) {
    const { preset: n } = $n(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: Qs(this.machine(e), t, n) });
  }
  updateSource(e, t, n, a) {
    const s = this.machine(e)[t], r = typeof a == "string" && a.trim() ? n === "attribute" ? a : a.trim() : void 0;
    if (n === "entity" && (!r || !O(s))) {
      const c = r && t === "remaining" && s === void 0 ? { entity: r, format: "auto" } : r;
      this.updateMachine(e, t, c);
      return;
    }
    const o = O(s) ? { ...s } : { entity: je(s) };
    r === void 0 ? delete o[n] : Object.assign(o, { [n]: r }), this.updateMachine(e, t, o);
  }
  selector(e, t, n, a, s) {
    return Lt(this.hass, e, t, n, a, s);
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
    const s = (n ? [.../* @__PURE__ */ new Set([...t, n])] : t).map((o) => {
      const c = S(this.hass?.devices, o);
      return { value: o, label: c?.name_by_user || c?.name || c?.model || o };
    }), r = this.allDevices.has(e) ? { device: {} } : { select: { options: s, mode: "dropdown" } };
    return this.selector(
      "device",
      La[e],
      r,
      n,
      (o) => this.updateDevice(e, typeof o == "string" && o ? o : void 0)
    );
  }
  sourcePicker(e, t, n, a) {
    const s = n[t], r = je(s), o = t === "door" ? { filter: [{ domain: [.../* @__PURE__ */ new Set(["binary_sensor", ...r ? [r.split(".")[0]] : []])] }] } : {}, c = this.allEntities.has(e) ? o : { include_entities: r ? [.../* @__PURE__ */ new Set([...a, r])] : a }, d = S(this.hass?.states, r);
    return h`${this.selector(
      t,
      Xi[t],
      { entity: c },
      r,
      (l) => this.updateSource(e, t, "entity", l)
    )}
      ${r && this.hass?.states && (!d || ["unavailable", "unknown"].includes(d.state)) ? h`<small>Source indisponible · ${r}</small>` : f}`;
  }
  machineDevice(e, t) {
    const n = this.machine(e), a = typeof n.device == "string" ? n.device : void 0, s = $i(this.hass, e, a);
    return h`<div class="noctis-source" data-machine-device=${e}>
      ${this.devicePicker(e, s.devices, a)}
      ${!a && t ? h`<small data-auto-device=${e}>Détecté automatiquement ·
        ${S(this.hass?.devices, t)?.name_by_user || S(this.hass?.devices, t)?.name || t}
      </small>` : f}
      ${a && this.hass?.devices && !S(this.hass.devices, a) ? h`<small>Appareil indisponible · ${a}</small>` : f}
    </div>`;
  }
  stateField(e, t, n) {
    const a = n[t], s = Array.isArray(a) ? a.join(`
`) : "";
    return h`
      <label class="mapping">
        <span>${yi[t]}</span>
        <textarea rows="1" data-state=${t} .value=${s} @change=${(r) => {
      const o = r.currentTarget, c = o.value.split(`
`).map((u) => u.trim()).filter(Boolean), d = this.machine(e).states, l = { ...O(d) ? d : bn };
      c.length ? l[t] = c : delete l[t], this.updateMachine(e, "states", l) || (o.value = s);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e, t, n) {
    const a = this.machine(e), s = typeof a.device == "string" ? a.device : void 0, r = $i(this.hass, e, s ?? n), { preset: o, ambiguous: c } = $n(this.hass, e, s ?? n), d = (y) => y !== "unload" || Xs(a), l = c.filter((y) => !a[y] && d(y)), u = (y) => {
      const A = n && !a[y] && d(y) || Array.isArray(a.detected_sources) && a.detected_sources.includes(y) ? je(a[y]) ?? je(o[y]) : void 0;
      return h`<div class="noctis-source">
        ${this.sourcePicker(e, y, a, r.entities(y))}
        ${A ? h`<small data-auto-source=${y}>Détecté automatiquement ·
          ${S(this.hass?.states, A)?.attributes.friendly_name ?? A}</small>` : f}
      </div>`;
    }, p = a.remaining, m = je(p), b = O(p) ? p.format ?? "minutes" : "minutes", g = b === "auto" && m ? Ht(this.hass, {
      entity: m,
      attribute: O(p) && typeof p.attribute == "string" ? p.attribute.trim() : void 0
    }) : b, v = je(a.phase), _ = S(this.hass?.states, v)?.attributes.friendly_name, x = ["status", ...Zc].filter((y) => (y !== "unload" || t === "signal") && je(a[y]));
    return h`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${gn[e]}</summary>
        <div class="fields">
          ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils dans l’accueil")}
          ${!s && n ? h`<button type="button" class="complete" @click=${() => this.updateDevice(e, n)}>
            Conserver l’appareil détecté</button>` : f}
          ${!s && !n && this.config.automatic_sources === !0 && r.devices.length ? h`<small>Aucun appareil affecté automatiquement. Choisissez l’appareil dans l’accueil.</small>` : f}
          ${s && Pt.some((y) => o[y] && !a[y] && d(y)) ? h`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, s)}>Compléter les sources</button>
          ` : f}
          ${u("status")}
          ${u("remaining")}
          ${v || m ? h`
            <div class="summary">
              ${v ? h`<p>Phase du cycle · ${typeof _ == "string" ? _ : v}</p>` : f}
              ${m ? h`<p>${g ? `Format du temps restant · ${fn[g]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : f}
            </div>
          ` : f}
          ${l.length ? h`<p>Plusieurs sources possibles pour ${l.map((y) => Xi[y].toLowerCase()).join(", ")}.</p>` : f}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${u("phase")}
              ${t === "signal" ? u("unload") : f}
              ${t === "door" ? h`
                ${u("door")}
                <p>Le passage de porte fermée à ouverte après la fin du cycle sert de signal de vidage.</p>
              ` : f}
              ${u("estimated_end")}
              ${m ? this.selector(
      "format",
      "Format du temps restant",
      wt(fn),
      b,
      (y) => this.updateSource(e, "remaining", "format", y)
    ) : f}
              ${x.map((y) => {
      const A = a[y];
      return h`
                  <label class="attribute">
                    <span>Attribut · ${Xi[y]}</span>
                    <input type="text" data-field=${`attribute-${y}`}
                      .value=${O(A) ? A.attribute ?? "" : ""}
                      @input=${(w) => this.updateSource(e, y, "attribute", w.currentTarget.value)}>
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
    const { washer: e, dryer: t, background: n } = rt(this.config), a = this.config.automatic_sources === !0 ? er(this.hass, this.config) : { washer: void 0, dryer: void 0 }, s = ["washer", "dryer"];
    return h`${this.error ? h`<p class="error" role="alert">${this.error}</p>` : f}
    ${this.navigation.render({
      essentials: h`${s.map((r) => this.machineDevice(r, a[r]))}`,
      sources: { summary: "Détection, cycles et contacts de porte", fields: h`
        <label class="source-option"><input type="checkbox" .checked=${this.config.automatic_sources === !0}
          @change=${(r) => this.updateConfig({
        ...this.config,
        automatic_sources: r.currentTarget.checked
      })}> Détecter automatiquement les sources</label>
        ${this.machineFields("washer", e.unloadMode, a.washer)}
        ${this.machineFields("dryer", t.unloadMode, a.dryer)}` },
      appearance: h`
            ${this.selector("background", "Fond", wt(Ws), n, (r) => {
        const o = { ...this.config, background: r ?? "none" };
        delete o.show_background, this.updateConfig(o);
      })}
            ${Oi(this.config, (r, o) => {
        const c = { ...this.config };
        o === void 0 ? delete c[r] : c[r] = o, this.updateConfig(c);
      })}
            ${this.selector(
        "finish",
        "Finition des machines",
        wt(Vs),
        this.config.finish ?? "dark",
        (r) => this.updateConfig({ ...this.config, finish: r ?? "dark" })
      )}`,
      display: h`
            ${this.selector(
        "info_position",
        "Position des informations",
        wt(Bs),
        this.config.info_position ?? "auto",
        (r) => this.updateConfig({ ...this.config, info_position: r ?? "auto" })
      )}
            ${this.selector(
        "ready_label",
        "Libellé au repos",
        { text: { placeholder: yi.ready } },
        typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
        (r) => {
          const o = { ...this.config };
          typeof r == "string" && r.trim() ? o.ready_label = r : delete o.ready_label, this.updateConfig(o);
        }
      )}
            ${Object.entries(Us).map(([r, o]) => h`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[r] !== !1}
                  @change=${(c) => this.updateConfig({ ...this.config, [r]: c.currentTarget.checked })}>
                ${o}
              </label>
            `)}`,
      actions: { summary: "Suivi de vidage après le cycle", fields: h`
        ${s.map((r) => h`<div data-machine-action=${r}>${this.selector(
        "unload_mode",
        `Suivi du vidage · ${La[r]}`,
        wt(Gs),
        r === "washer" ? e.unloadMode : t.unloadMode,
        (o) => this.updateMachine(r, "unload_mode", o ?? "none")
      )}</div>`)}` },
      advanced: { summary: "Correspondances avec les états bruts", fields: h`
        ${s.map((r) => {
        const o = this.machine(r).states;
        return h`<details class="states" data-machine-states=${r}>
            <summary>${`Correspondances des états · ${gn[r]}`}</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${Vn.map((c) => this.stateField(r, c, O(o) ? o : bn))}
            </div>
          </details>`;
      })}
      ` }
    })}`;
  }
  static styles = [Di, Q`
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
function wn(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function xi(i, e) {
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
    ...i === "salon-rustique" && n > 0 ? { layer: xi(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: xi(i, n) }
  }] : []);
}
function _i(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function Yc(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!O(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !_i(e.mask, !0) || e.layer !== void 0 && !_i(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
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
  if (Array.isArray(t) && t.length === 3 && t.every((r) => Number.isInteger(r) && r >= 0 && r <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((r) => Math.round(r * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const a = i.xy_color;
  if (Array.isArray(a) && a.length === 2 && a.every(Number.isFinite) && a[0] >= 0 && a[1] > 0 && a[0] + a[1] <= 1) {
    const [r, o] = a, c = 1 - r - o, d = [3.2406 * r - 1.5372 * o - 0.4986 * c, -0.9689 * r + 1.8758 * o + 0.0415 * c, 0.0557 * r - 0.204 * o + 1.057 * c], l = Math.max(...d);
    if (l > 0) return `rgb(${d.map((u) => Math.round(255 * Math.max(0, u / l) ** (1 / 2.2))).join(",")})`;
  }
  const s = i.color_temp_kelvin;
  if (typeof s == "number" && Number.isFinite(s) && s > 0) {
    const r = Math.max(0, Math.min(1, (s - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + r * 119)},${Math.round(52 + r * 203)})`;
  }
  return e;
}
function Yt(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const a = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: a, color: t };
  const s = e.attributes, r = Array.isArray(s.supported_color_modes) ? s.supported_color_modes : [s.color_mode], o = r.some((u) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u)), c = s.brightness, d = o && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, l = r.some((u) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u));
  return { power: a * d, color: i.dynamic && l ? Xc(s, t) : t };
}
function Qc(i, e) {
  const t = new Set(i.map((c) => c.entity)), n = e?.connected === !1 ? void 0 : e?.states, a = (c) => {
    const d = S(n, c)?.attributes.entity_id;
    return Array.isArray(d) ? d.filter((l) => typeof l == "string") : [];
  }, s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
  function o(c) {
    const d = s.get(c);
    if (d) return d;
    const l = [c], u = new Set(l), p = /* @__PURE__ */ new Set();
    for (; l.length; ) {
      const b = l.pop(), g = a(b);
      g.length || p.add(b);
      for (const v of g)
        u.has(v) || (u.add(v), l.push(v));
    }
    u.delete(c);
    const m = { seen: u, leaves: p };
    return s.set(c, m), m;
  }
  return i.map((c) => {
    const d = S(n, c.entity);
    if (d?.state !== "on" || !a(c.entity).length) return Yt(c, d);
    const { seen: l, leaves: u } = o(c.entity), p = new Set(u);
    for (const b of l)
      if (t.has(b))
        for (const g of o(b).leaves) p.delete(g);
    for (const b of p)
      r.has(b) ? p.delete(b) : r.add(b);
    if (p.size === u.size) return Yt(c, d);
    let m = Yt(c);
    for (const b of p) {
      const g = Yt(c, S(n, b));
      g.power > m.power && (m = g);
    }
    return m;
  });
}
function I(i, e, t, n, a, s = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${a}" rx="${s}"/>`;
}
const Y = "#101426", oe = "url(#oak)", ue = "url(#cloth)", xn = "url(#sky)", ki = (i) => I(i, 312, 10, 82, Y), Ha = ki(352) + ki(676) + I(335, 299, 369, 17, oe), Ua = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', Wa = (i) => I(i, 253, 77, 60, ue, 14), Xe = (i) => ki(i + 5) + ki(i + 86) + I(i, 259, 100, 79, ue, 22), el = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + I(128, 306, 74, 87, oe, 21), tl = I(385, 0, 3, 104, Y) + I(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Y}"/>`, Qi = Array.from({ length: 5 }, (i, e) => I(300 + e * 58, 130, 56, 160, ue)).join(""), Xt = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Y}" stroke="#637189" stroke-width="8"/>`, il = [0, 1, 2].map((i) => I(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, oe) + I(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Y)).join(""), St = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", I(302, 228, 400, 149, ue, 34) + Wa(343) + Wa(580) + I(282, 293, 445, 83, Y, 24) + I(329, 309, 351, 35, ue, 13) + I(449, 363, 83, 55, Y) + I(382, 355, 214, 15, oe, 8)],
  cuisine: ["Cuisine", Qi + I(276, 54, 347, 127, oe) + I(280, 181, 339, 4, "#ffcb81") + Ua + I(245, 274, 482, 112, oe) + I(230, 268, 510, 13, "#bdb7b7") + I(325, 293, 126, 87, Y) + I(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Xe(305) + Xe(588) + Ha + Xe(394) + I(485, 239, 42, 60, oe, 20) + I(496, 224, 19, 25, oe)],
  chambre: ["Chambre", I(264, 188, 358, 183, oe, 34) + I(280, 235, 152, 74, "#e1c4ab", 24) + I(447, 235, 151, 74, "#bcaeae", 24) + I(245, 286, 479, 109, ue, 27) + I(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", Ha + I(511, 233, 19, 68, Y) + I(411, 147, 222, 130, Y, 9) + I(417, 153, 210, 115, xn) + Xe(379) + I(368, 227, 122, 98, ue, 19)],
  bains: ["Salle de bains", Qi + Ua + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${ue}"/>` + I(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Qi + I(349, 203, 117, 139, "#c2cad4", 14) + I(389, 311, 98, 79, ue, 10) + I(353, 283, 229, 77, "#a4adbf", 38) + I(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", I(288, 187, 403, 202, ue) + I(271, 171, 437, 22, oe) + Xt(391, 300) + Xt(586, 300) + I(299, 201, 380, 22, Y) + I(479, 111, 77, 60, ue, 14)],
  garage: ["Garage", I(232, 56, 493, 335, Y) + Array.from({ length: 6 }, (i, e) => I(240, 65 + e * 50, 478, 47, ue)).join("") + Xt(357, 345) + Xt(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + I(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", I(311, 48, 203, 342, oe) + I(470, 211, 31, 8, "#f4c985") + I(536, 306, 159, 82, Y) + I(523, 291, 184, 20, oe)],
  couloir: ["Couloir", il + I(398, 125, 125, 195, xn) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", I(0, 247, 800, 9, Y) + Array.from({ length: 10 }, (i, e) => I(20 + e * 80, 251, 5, 120, Y)).join("") + Xe(290) + Xe(579) + I(470, 304, 10, 95, Y) + I(409, 299, 134, 11, oe)]
}, Ba = /* @__PURE__ */ new Map();
function _n(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = Ba.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (s, r) => I(r * 47, 154 + r * 73 % 107, 49, 225, "#303653") + I(r * 47 + 13, 184 + r * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${I(0, 0, 800, 450, xn)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : I(-117, -240, 635, 611, "url(#wall)") + I(532, 0, 10, 375, Y) + I(738, 0, 14, 375, Y)}
    ${I(0, 368, 800, 83, Y)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${el}${St[i][1]}${tl}</svg>`, a = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return Ba.set(i, a), a;
}
function tr(i, e = !1) {
  if (_i(i, e)) return !0;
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
  if (!O(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(St, i.scene) || i.url !== void 0) || i.url !== void 0 && !tr(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(tt, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${wn(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Yc(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function ir(i, e) {
  const t = i.cozy ? xi(i.cozy) : i.scene ? _n(i.scene) : i.url;
  if (!t) return f;
  const n = i.x ?? 50, a = i.y ?? 50;
  return It(t, h`<div class="scene" aria-hidden="true" style=${H({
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
    const r = s.currentTarget, o = r.parentElement;
    r.naturalHeight && o && (o.style.setProperty("--ratio", String(r.naturalWidth / r.naturalHeight)), o.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((s, r) => {
    const o = e[r], c = s.mask ?? s.layer, d = c ? `url("${c}")` : void 0;
    return h`<div class="emitter" data-kind=${s.layer ? "layer" : s.mask ? "mask" : "halo"}
          style=${H({
      left: `${s.x}%`,
      top: `${s.y}%`,
      width: `${s.extent}%`,
      height: `${s.extent}%`,
      transform: c ? `translate(-${s.anchor_x ?? 50}%,-${s.anchor_y ?? 50}%)` : void 0,
      color: o.color,
      opacity: String(o.power),
      maskImage: s.mask ? d : void 0,
      backgroundImage: s.layer ? d : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const al = Q`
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
function nr(i, e) {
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
const Be = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, ar = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, sr = {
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
  for (const [n, a, s, r] of [
    [e, ar, ge, "Éclairages"],
    [t, sr, xe, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!O(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(a)].some(
        (o) => n[o] !== void 0 && typeof n[o] != "boolean"
      )) throw new Error(`Réglages invalides : ${r}.`);
      if (n.readings !== void 0) {
        if (!O(n.readings)) throw new Error(`Réglages d’affichage invalides : ${r}.`);
        for (const [o, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(s, o)) throw new Error(`Information inconnue : ${o}.`);
          nr(c, o);
        }
      }
    }
  if (O(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !ct("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !ct("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (O(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !ct("climate", t.entity) || t.modes !== void 0 && (!O(t.modes) || Object.entries(t.modes).some(
    ([n, a]) => !Object.hasOwn(Be, n) || typeof a != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
function jt(i) {
  return typeof i == "string" && /^light\.[a-z0-9_]+$/.test(i);
}
function ai(i, e) {
  const t = S(i?.entities, e), n = S(i?.states, e)?.attributes.entity_id;
  return t?.platform === "group" || Array.isArray(n) && n.some((a) => jt(a) && a !== e);
}
function cl(i) {
  if (i !== void 0 && (!O(i) || i.primary !== void 0 && !jt(i.primary) || i.secondary !== void 0 && (!Array.isArray(i.secondary) || !i.secondary.every(jt)) || i.layout !== void 0 && i.layout !== "horizontal" && i.layout !== "vertical" || i.arrangement !== void 0 && i.arrangement !== "line" && i.arrangement !== "stack" || i.global_glow !== void 0 && typeof i.global_glow != "boolean" || i.legacy_standard !== void 0 && typeof i.legacy_standard != "boolean"))
    throw new Error("Réglages invalides : mode Éclairage.");
}
function Gn(i) {
  const e = i.lighting_mode?.primary, t = [...new Set(i.lighting_mode?.secondary)].filter((n) => n !== e);
  return { primary: e, secondary: t };
}
const Rt = "noctis-room-card", Va = `custom:${Rt}`, kn = "noctis-room-card-editor", he = [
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
}, An = {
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
function Zn(i) {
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
function zn(i) {
  return i === "doors" || i === "windows";
}
const Ga = Object.keys(nt);
function Mn(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...Ga.slice(0, -2), "lighting", "climate"] : Ga;
  return [...t, ...n.filter((a) => !t.includes(a))];
}
function Re(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function at(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Sn = "auto", ul = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function Ut(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function dr(i) {
  if (!O(i) || i.type !== Va)
    throw new Error(`Type de carte attendu : ${Va}.`);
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
      if (nr(n, t.label), n.opening_icon !== void 0 && (t.key !== "doors" && t.key !== "windows" || typeof n.opening_icon != "string" || !Object.hasOwn(Ft, n.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${t.label}.`);
      if (n.opening_visibility !== void 0 && (!("coverClasses" in t) || typeof n.opening_visibility != "string" || !Object.hasOwn(ll, n.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${t.label}.`);
      if (n.active_only !== void 0 && (t.key !== "presence" || typeof n.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (n.show_trend !== void 0 && (t.key !== "temperature" || typeof n.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${t.label}.`);
      if (ur(t) && n.precision !== void 0 && (typeof n.precision != "number" || !Number.isInteger(n.precision) || n.precision < 0 || n.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = n.entities;
      if (a !== void 0 && (!Array.isArray(a) || t.domain === "sensor" && a.length > 1 || a.some((s) => typeof s != "string" || !ul.test(s) || !Ut(t, s))))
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
        if (!O(n) || !Zn(n.entity) || t.has(n.entity) || n.type !== void 0 && (typeof n.type != "string" || n.type !== "auto" && n.type !== "custom" && !Object.hasOwn(it, n.type)) || n.visibility !== void 0 && n.visibility !== "always" && n.visibility !== "open" || n.legacy_group !== void 0 && n.legacy_group !== "doors" && n.legacy_group !== "windows" || [n.icon, n.open_icon].some((a) => a !== void 0 && typeof a != "string"))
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
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(An, i.illumination))) throw new Error("Style d’illumination inconnu.");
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
    return si(i, e) && V(t) && t?.opening_visibility !== "hidden";
  });
}
function Za(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function si(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const hr = /* @__PURE__ */ Symbol.for(""), ml = (i) => {
  if (i?.r === hr) return i?._$litStatic$;
}, Ja = (i, ...e) => ({ _$litStatic$: e.reduce((t, n, a) => t + ((s) => {
  if (s._$litStatic$ !== void 0) return s._$litStatic$;
  throw Error(`Value passed to 'literal' function must be a 'literal' result: ${s}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`);
})(n) + i[a + 1], i[0]), r: hr }), Ka = /* @__PURE__ */ new Map(), gl = (i) => (e, ...t) => {
  const n = t.length;
  let a, s;
  const r = [], o = [];
  let c, d = 0, l = !1;
  for (; d < n; ) {
    for (c = e[d]; d < n && (s = t[d], (a = ml(s)) !== void 0); ) c += a + e[++d], l = !0;
    d !== n && o.push(s), r.push(c), d++;
  }
  if (d === n && r.push(e[n]), l) {
    const u = r.join("$$lit$$");
    (e = Ka.get(u)) === void 0 && (r.raw = r, Ka.set(u, e = r)), t = o;
  }
  return i(e, ...t);
}, fl = gl(h);
const Ya = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let a = e; a <= t; a++) n.set(i[a], a);
  return n;
}, Oe = Ci(class extends Ti {
  constructor(i) {
    if (super(i), i.type !== Te.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const a = [], s = [];
    let r = 0;
    for (const o of i) a[r] = n ? n(o, r) : r, s[r] = t(o, r), r++;
    return { values: s, keys: a };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const a = to(i), { values: s, keys: r } = this.dt(e, t, n);
    if (!Array.isArray(a)) return this.ut = r, s;
    const o = this.ut ??= [], c = [];
    let d, l, u = 0, p = a.length - 1, m = 0, b = s.length - 1;
    for (; u <= p && m <= b; ) if (a[u] === null) u++;
    else if (a[p] === null) p--;
    else if (o[u] === r[m]) c[m] = Pe(a[u], s[m]), u++, m++;
    else if (o[p] === r[b]) c[b] = Pe(a[p], s[b]), p--, b--;
    else if (o[u] === r[b]) c[b] = Pe(a[u], s[b]), bt(i, c[b + 1], a[u]), u++, b--;
    else if (o[p] === r[m]) c[m] = Pe(a[p], s[m]), bt(i, a[u], a[p]), p--, m++;
    else if (d === void 0 && (d = Ya(r, m, b), l = Ya(o, u, p)), d.has(o[u])) if (d.has(o[p])) {
      const g = l.get(r[m]), v = g !== void 0 ? a[g] : null;
      if (v === null) {
        const _ = bt(i, a[u]);
        Pe(_, s[m]), c[m] = _;
      } else c[m] = Pe(v, s[m]), bt(i, a[u], v), a[g] = null;
      m++;
    } else Fi(a[p]), p--;
    else Fi(a[u]), u++;
    for (; m <= b; ) {
      const g = bt(i, c[b + 1]);
      Pe(g, s[m]), c[m++] = g;
    }
    for (; u <= p; ) {
      const g = a[u++];
      g !== null && Fi(g);
    }
    return this.ut = r, Rn(i, c), re;
  }
});
function bl(i) {
  return i >= 225 && i < 410;
}
function Jn(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const pr = 54;
function yl(i, e, t, n = 56, a = 8) {
  const s = (c) => Math.max(2, Math.round((c + a) / (n + a))) * (n + a) - a, r = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: s(r ? (i - Jn(i)) / e : i / e + (t === "overlay" ? 0 : pr)), side: r };
}
function Xa(i, e, t, n) {
  const { width: a, height: s } = i, r = a >= 148 && s >= 100 && (e === "side" || e === "auto" && s > a * 1.35), o = n && (e === "overlay" || !r && s < 114), c = r ? Jn(a) : a, d = Math.max(0, Math.min(5, Math.floor((Math.min(c, s) - 44) / 2))), l = Math.max(0, c - 2 * d), u = 47, p = !r && !n, m = r ? Math.floor((s - 2 * d + 3) / u) : Math.max(1, Math.min(2, Math.floor((s * (n ? 0.4 : 1) - (p ? 0 : 2 * d) + 3) / u))), b = t.reduce((k, C) => k + (C.preferred ?? C.width) + 3, -3), g = !r && !n && m > 1 && bl(a) && t.length > 1 && b > l, v = /* @__PURE__ */ new Map(), _ = () => {
    const k = [[]];
    let C = l;
    for (const { key: T } of t) {
      const N = v.get(T);
      if (N === void 0) continue;
      const q = k.at(-1);
      (C < N || r && q.length || g && q[0] === "title") && (k.push([]), C = l), k.at(-1).push(T), C -= N + 3;
    }
    return k;
  }, x = [...t].sort((k, C) => k.priority - C.priority);
  for (const { key: k, minimum: C } of x)
    k !== "more" && C > l || (v.set(k, Math.min(C, l)), _().length > m && v.delete(k));
  const y = _().length;
  for (const { key: k, width: C, alternatives: T } of x) {
    const N = v.get(k);
    if (N !== void 0) {
      for (const q of T ?? [C])
        if (!(q > l)) {
          if (v.set(k, q), _().length <= y) break;
          v.set(k, N);
        }
    }
  }
  const A = x.find((k) => k.fallback);
  !v.size && A && l > 0 && v.set(A.key, l);
  const w = v.size ? _() : [], M = w.length * u - 3, $ = p ? Math.max(0, Math.min(d, Math.floor((s - M) / 2))) : d, z = w.length ? r ? c : Math.min(s, M + $ * 2) : 0;
  return { rows: w, widths: v, side: r, overlay: o, padding: d, blockPadding: $, size: z };
}
const vl = Q`
  .art { position:absolute; inset:0 }
  :is(.content,.band) { ${Ls} }
  :host([noctis-light-theme]) :is(.content,.band:not([data-immersive]),.band[data-faint-background]) {
    ${Hs}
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
function $l({ width: i, height: e }, t, n, a, s) {
  const { padding: r, gap: o, titleHeight: c, areaHeight: d, metricHeight: l } = ee, u = i - 2 * r, p = e - 2 * r, m = Math.max(0, Math.floor((p + o) / (l + o))), b = n === "vertical" || n === "manual", g = (_) => {
    const x = (u - (_ - 1) * o) / _, y = t.flatMap(({ widths: T }, N) => {
      const q = T.findIndex((j) => j <= x);
      return q < 0 ? [] : [{ index: N, variant: q }];
    }).slice(0, _ * m), A = Math.min(_, Math.max(1, y.length)), w = Math.ceil(y.length / A);
    let M = p - w * l - Math.max(0, w - 1) * o;
    const $ = c + (y.length ? o : 0), z = a && u >= 28 && M >= $;
    z && (M -= $);
    const k = d + (z || y.length ? o : 0), C = s && u >= 28 && M >= k;
    return {
      columns: A,
      visible: y,
      showTitle: z,
      showArea: C,
      degradation: y.reduce((T, { variant: N }) => T + N, 0)
    };
  };
  let v = g(1);
  for (let _ = 2; _ <= t.length; _++) {
    const x = g(_), y = x.visible.length - v.visible.length, A = Number(x.showTitle) - Number(v.showTitle), w = (x.columns - v.columns) * (b ? -1 : 1), M = v.degradation - x.degradation;
    (y || A || (n === "auto" ? M || w : w || M) || Number(x.showArea) - Number(v.showArea)) > 0 && (v = x);
  }
  return v;
}
function we(i, e = !1, t = "", n = !1, a) {
  const s = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/), r = i.value ? h`<bdi class="value">${s ? h`${s[1]}<span class="measure-unit">${s[2]}</span>` : i.value}</bdi>` : f;
  return h`
    ${i.icon ? h`
      <span class="icon">
        ${e ? f : h`
          ${i.icon === "noctis:roof-open" || i.icon === "noctis:roof-closed" ? h`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${i.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${i.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : h`<ha-icon .icon=${i.icon}></ha-icon>`}
          ${i.statusIcon ? h`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : f}
        `}
      </span>
    ` : f}
    ${i.label ? h`<span class="label">${i.label}${i.value ? t : ""}</span>` : f}
    ${a && i.value ? h`<span class="value-with-trend">${r}${a}</span>` : r}
    ${i.kind === "icon" && !i.value ? a : f}
  `;
}
function Ai(i, e, t, n = !1) {
  const a = t?.content ?? "text", s = t?.mode === "console" ? "full" : t?.mode ?? "auto", r = { icon: e.icon, statusIcon: e.statusIcon };
  if (!V(t)) return [];
  if (s === "symbol") return [{ kind: "icon", ...r }];
  if (s === "value")
    return en(e, n);
  if (s === "icon" || a === "icon") {
    if (i.domain === "sensor") {
      const u = en(e, n);
      return [...u.map((p) => ({ ...p, ...r })), ...u];
    }
    return [{ kind: "icon", ...r }];
  }
  const o = [], c = { kind: "full", label: i.label, value: e.value }, d = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  a === "both" && s !== "compact" && o.push({ ...c, ...r }), s === "full" && o.push(c), a === "both" && o.push({ ...d, ...r }), s === "auto" && o.push(c), o.push(d);
  const l = en(e, n);
  return a === "both" && i.domain === "sensor" && o.push(...l.map((u) => ({ ...u, ...r }))), o.push(...l), a === "both" && i.domain !== "sensor" && o.push({ kind: "icon", ...r }), o;
}
function en(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const Qa = /* @__PURE__ */ new WeakMap();
function pt(i, e) {
  const t = i?.entities;
  if (!t || !e || !S(i.areas, e)) return [];
  let n = Qa.get(t);
  if (!n || n.devices !== i.devices) {
    const a = /* @__PURE__ */ new Map();
    for (const s of Object.keys(t).sort()) {
      const r = t[s];
      if (!r || r.hidden || r.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(s)) continue;
      const o = r.area_id || S(i.devices, r.device_id)?.area_id;
      if (!o) continue;
      const c = a.get(o);
      c ? c.push(s) : a.set(o, [s]);
    }
    n = { devices: i.devices, ids: a }, Qa.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function ri(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of pt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const a = S(i?.states, n), s = a?.attributes.device_class;
    typeof s == "string" && s ? t.set(n, s) : G(a) === void 0 && t.set(n, void 0);
  }
  return t;
}
function wl(i, e, t) {
  return Ut(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((a) => a === t) : !1;
}
function mr(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && Ut(i, t));
}
function ji(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!wl(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const a = n.unit_of_measurement;
    return !a || (i.key === "humidity" ? a === "%" : ["°C", "°F", "K"].includes(String(a)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((a) => a === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function zi(i, e, t) {
  const n = pt(i, e).filter((s) => s.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const a = S(i?.states, n[0]);
  return a && ji(t, n[0], a) ? n : [];
}
function Cn(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && Ut(i, t) ? t : void 0;
}
function Qt(i, e, t) {
  const n = new Set(pt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([a, s]) => {
    if (!s || !(typeof e != "string" ? Ut(e, a) : e === "opening" ? Zn(a) : e === "zone" ? /^(light|binary_sensor)\./.test(a) : a.startsWith(`${e}.`))) return [];
    const r = s.attributes.friendly_name;
    return [{
      id: a,
      label: typeof r == "string" && r !== a ? `${r} (${a})` : a,
      local: n.has(a),
      matching: e === "opening" ? gr(i, a, s) : ji(e, a, s)
    }];
  }).sort((a, s) => Number(s.local) - Number(a.local) || a.label.localeCompare(s.label));
}
const es = /* @__PURE__ */ new WeakMap();
function gr(i, e, t) {
  const n = i?.connection ?? i?.entities, a = n && (es.get(n) ?? /* @__PURE__ */ new Set());
  return t && ji("opening", e, t) ? (a && n && (a.add(e), es.set(n, a)), !0) : typeof t?.attributes.device_class == "string" || G(t) !== void 0 ? (a?.delete(e), !1) : a?.has(e) ?? !1;
}
function fr(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (lr(e).length) return [];
  const t = br(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function br(i, e) {
  return pt(i, e).filter((t) => Zn(t) && gr(i, t, S(i?.states, t)));
}
function yr(i, e, t, n) {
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
  return t !== void 0 ? yr(i, Number(n), t, a) : i?.formatEntityState?.(e) || (typeof a == "string" && a ? `${n} ${a}` : n);
}
function vr(i, e) {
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
  const t = S(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, a = n ? vr(e.entity, t) : void 0, s = n ? a === !0 ? "open" : a === !1 ? "closed" : "unknown" : "unavailable", r = t?.attributes.device_class, o = r === "window" ? it.window : r === "garage" || r === "garage_door" ? it.garage : it.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? it[e.type] : o, d = s === "unknown" ? "mdi:help-circle-outline" : s === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[s] : s === "open" && e.open_icon?.trim() || e.icon?.trim() || o[s], l = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, u = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[s];
  return { status: s, icon: d, label: l, description: u };
}
function Tn(i, e, t, n, a, s) {
  const r = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, o = i?.connected !== !1, c = t?.entities ?? Array.from(a).filter(([y, A]) => {
    if (A === void 0) return !1;
    const w = S(i?.states, y);
    return w && ji(e, y, w);
  }).map(([y]) => y), d = Cn(e, n), l = t?.entities ?? (d ? [d] : c.length === 1 ? c : []), u = l.map((y) => S(i?.states, y)), p = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [y, A] of u.entries()) {
      const w = xl(i, A, ur(e) ? t?.precision ?? 1 : void 0);
      if (w !== void 0)
        return s?.push(l[y]), o ? { value: w, compactValue: w, icon: p || e.icon, unavailable: !1 } : r;
    }
    return l.length && s?.push(l[0]), r;
  }
  const m = l.map((y, A) => vr(y, u[A]));
  s?.push(...l);
  const b = m.includes(!0), g = "coverClasses" in e, v = t?.opening_icon ? Ft[t.opening_icon] : void 0, _ = !t?.entities && !d && mr(e, a);
  if (!o || !b && (_ || !m.length || m.includes(void 0))) {
    const y = g && !_ && o && u.length > 0 && u.every((M) => M && M.state !== "unavailable"), A = g ? {
      ...r,
      opening: y ? "unknown" : "unavailable",
      ...y ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : r, w = v?.closed ?? p;
    return w ? { ...A, icon: w, statusIcon: A.icon } : A;
  }
  const x = b ? v?.open ?? e.icon : v?.closed ?? e.inactiveIcon;
  return {
    value: b ? e.active : e.inactive,
    compactValue: b ? e.compactActive : e.compactInactive,
    icon: v ? x : p || x,
    statusIcon: !v && p ? x : void 0,
    unavailable: !1,
    active: b,
    opening: g ? b ? "open" : "closed" : void 0
  };
}
function He(i, e, t, n, a = n, s) {
  if (!V(t)) return;
  const r = t?.icon?.trim(), o = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: a,
    icon: r || s || e.icon,
    statusIcon: r ? s : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const d = { ...t, content: t?.content ?? (r || e === xe.mode ? "both" : "text") }, [l] = Ai(o, c, d), [u] = !t?.mode || t.mode === "auto" ? Ai(o, c, { ...d, mode: "compact" }) : [l], p = e === xe.mode ? "mode" : e === xe.target_temperature ? "setpoint" : e === xe.current_temperature ? "equipment-temperature" : e === ge.power ? "power" : e === ge.brightness ? "brightness" : e === ge.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: p,
    inline: me(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${o.label} : ${n}`,
    normal: l,
    narrow: u,
    powerIcon: e === ge.power && !r && !t?.content && (!t?.mode || t.mode === "auto") ? s : void 0
  });
}
const kl = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Kn = ["hs", "xy", "rgb", "rgbw", "rgbww"], ei = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Al = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function $r(i) {
  return S(Al, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function ie(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function wr(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function xr(i, e, t, n, a, s) {
  const r = ie(n), o = ie(a);
  if (r === void 0 || o === void 0 || o < r) return;
  const c = ie(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= r && c <= o ? c : void 0, min: r, max: o, step: s };
}
function En(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function ts(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function zl(i, e) {
  const t = String(i.attributes.color_mode), n = En(e), a = En(i.attributes.rgb_color);
  if (i.state !== "on" || !Kn.includes(t) || !n || !a) return !1;
  const s = t === "hs" || t === "xy", r = (d) => s ? Math.max(...d) / 255 : 1, o = r(a), c = r(n);
  return o > 0 && c > 0 && a.every(
    (d, l) => Math.abs(d / o - n[l] / c) <= 2
  );
}
function Ml(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Be, i) ? Be[i] : i;
}
function Yn(i, e, t) {
  const n = t.global_entity, a = zi(i, e, "light").filter((r) => r !== n), s = [...new Set(t.entities ?? (a.length === 1 ? a : []))].filter((r) => r !== n && ct("light", r)).map((r) => ({ id: r, global: !1 }));
  return ct("light", n) && s.unshift({ id: n, global: !0 }), s;
}
function _r(i) {
  const e = wr(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => kl.includes(t)),
      show_color: e.some((t) => Kn.includes(t)),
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
  const n = e.attributes, a = _r(e), s = e.state === "on", r = s ? "Allumé" : "Éteint", o = i.readings?.power;
  if (V(o) && (t.power = s ? "on" : "off"), t.compactIcon = o?.icon && me(o) ? o.icon : s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", s && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), He(
    t,
    ge.power,
    o,
    r,
    r,
    s ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const c = V(o) ? [s ? "off" : "on"] : ["on", "off"];
    for (const d of c)
      t.commands.push({
        key: d,
        label: d === "on" ? "Allumer" : "Éteindre",
        service: `turn_${d}`,
        confirmed: (l) => l.state === d
      });
  }
  if (a?.show_brightness) {
    const c = ie(n.brightness), d = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && d !== void 0 && (me(i.readings?.brightness) && (t.compactValue = `${d}%`), He(t, ge.brightness, i.readings?.brightness, `${d} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: V(i.readings?.brightness) ? d : void 0
      }],
      confirmed: (l, u) => l.state === "on" && typeof u.brightness_pct == "number" && Math.abs((ie(l.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (a?.show_color) {
    const c = Kn.includes(String(n.color_mode)) ? En(n.rgb_color) : void 0;
    e.state === "on" && c && He(t, ge.color, i.readings?.color, ts(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && V(i.readings?.color) ? ts(c) : void 0
      }],
      confirmed: (d, l) => zl(d, l.rgb_color)
    });
  }
  if (a?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? ie(n.color_temp_kelvin) : void 0, d = xr(
      "color_temp_kelvin",
      "Température de couleur (K)",
      V(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && He(t, ge.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && d && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [d],
      confirmed: (l, u) => l.state === "on" && l.attributes.color_mode === "color_temp" && l.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function Cl(i, e, t, n, a) {
  const s = n.attributes, r = ot(e), o = kr(n), c = o.modes ?? [], d = o.range && (!o.single || n.state === "heat_cool" || ie(s.temperature) === void 0 && ie(s.target_temp_low) !== void 0 && ie(s.target_temp_high) !== void 0), l = o.single && n.state !== "heat_cool" && !d, u = typeof s.temperature_unit == "string" ? s.temperature_unit : i?.config?.unit_system?.temperature, p = (g) => {
    const v = ie(s[g]);
    return v === void 0 ? "Indisponible" : yr(i, v, t, u);
  }, m = e.show_mode !== !1 && V(e.readings?.mode), b = e.show_target_temperature !== !1 && V(e.readings?.target_temperature);
  if (m || e.display || r.explicit) {
    const g = Ml(n.state), [v, _] = $r(n.state), x = n.state !== "off" ? v : c.includes("heat_cool") || c.includes("cool") && c.includes("heat") ? "mdi:sun-snowflake" : c.includes("cool") ? "mdi:snowflake" : c.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    a.bandMode = { key: n.state, label: g, color: _ }, a.compactIcon = e.readings?.mode?.icon || x, m && (a.mode = a.bandMode, He(a, xe.mode, e.readings?.mode, g, g, x));
  }
  if (e.show_current_temperature !== !1 && He(a, xe.current_temperature, e.readings?.current_temperature, p("current_temperature")), (b || r.band_targets) && (d || l)) {
    const g = r.explicit || e.display ? r.band_targets : me(e.readings?.target_temperature);
    g && n.state !== "off" && !d && ie(s.temperature) !== void 0 && (a.compactValue = p("temperature").replace(/\s/g, "")), g && n.state !== "off" && d && ie(s.target_temp_low) !== void 0 && ie(s.target_temp_high) !== void 0 && (a.compactRange = [p("target_temp_low").replace(/\s/g, ""), p("target_temp_high").replace(/\s/g, "")]), b && He(a, xe.target_temperature, e.readings?.target_temperature, d ? `${p("target_temp_low")} – ${p("target_temp_high")}` : p("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || n.state === "off") && o.on && a.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (g) => g.state !== "off"
  }), e.show_turn_off !== !1 && (o.off || c.includes("off"))) {
    const g = o.off;
    a.commands.push({
      key: "off",
      label: "Arrêt",
      service: g ? "turn_off" : "set_hvac_mode",
      data: g ? void 0 : { hvac_mode: "off" },
      pressed: m ? n.state === "off" : void 0,
      confirmed: (v) => v.state === "off"
    });
  }
  for (const [g, v] of Object.entries(Be))
    !c.includes(g) || e.modes?.[g] === !1 || a.commands.push({
      key: `mode_${g}`,
      label: v,
      service: "set_hvac_mode",
      data: { hvac_mode: g },
      pressed: m ? n.state === g : void 0,
      confirmed: (_) => _.state === g
    });
  if (e.show_setpoint !== !1 && (d || l)) {
    const g = ie(s.target_temp_step), _ = (d ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: x, label: y }) => xr(
      x,
      u ? `${y} (${u})` : y,
      b ? s[x] : void 0,
      s.min_temp,
      s.max_temp,
      g !== void 0 && g > 0 ? g : "any"
    ));
    _.every((x) => x !== void 0) && a.commands.push({
      key: d ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: _.map((x) => ({ ...x, unit: u })),
      mode: n.state,
      confirmed: (x, y) => x.state === n.state && _.every(({ key: A }) => Math.abs((ie(x.attributes[A]) ?? 1 / 0) - Number(y[A])) < 1e-6)
    });
  }
}
function On(i, e, t = !1) {
  const n = [], a = (d, l, u = !1) => {
    const p = S(i?.states, l), m = i?.connected !== !1 && G(p) !== void 0 && (d !== "light" || p?.state === "on" || p?.state === "off"), b = p?.attributes.friendly_name, g = typeof b == "string" && b.trim() ? b : l, v = {
      id: l,
      domain: d,
      label: u ? `Éclairage global : ${g}` : g,
      available: m,
      readings: [],
      commands: []
    };
    m && p && (d === "light" && s && Sl(s, p, v), d === "climate" && r && Cl(i, r, e.metrics?.temperature?.precision ?? 1, p, v), (d === "light" ? s : r)?.enabled === !1 && (v.commands = [])), (!m || v.readings.length || v.commands.length || t && (u || d === "climate")) && n.push(v);
  }, { lighting: s, climate: r } = e;
  if (s && (s.enabled !== !1 || s.information) && Object.keys(ge).some((d) => s[`show_${d}`] !== !1 || V(s.readings?.[d])))
    for (const { id: d, global: l } of Yn(i, e.area, s)) a("light", d, l);
  const o = r?.auto_entity ? zi(i, e.area, "climate") : [], c = r?.entity ?? (o.length === 1 ? o[0] : void 0);
  if (r && (r.enabled !== !1 || r.information) && ct("climate", c)) {
    const d = [
      r.show_mode !== !1 && V(r.readings?.mode),
      r.show_current_temperature !== !1 && V(r.readings?.current_temperature),
      r.show_target_temperature !== !1 && V(r.readings?.target_temperature),
      r.show_setpoint,
      r.show_turn_on,
      r.show_turn_off
    ];
    (ot(r).explicit || d.some((l) => l !== !1) || Object.keys(Be).some((l) => r.modes?.[l] !== !1)) && a("climate", c);
  }
  return n;
}
function Ar(i, e, t) {
  const n = { ...i.data };
  for (const a of i.fields ?? []) {
    const s = e.get(a.key);
    if (!s?.trim()) return;
    if (a.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(s) || s === "#000000") return;
      n[a.key] = [1, 3, 5].map((r) => Number.parseInt(s.slice(r, r + 2), 16));
    } else {
      const r = Number(s), o = a.step === "any" ? 0 : (r - a.min) / a.step, c = a.key === t && r === a.value;
      if (!Number.isFinite(r) || r < a.min || r > a.max || !c && Math.abs(o - Math.round(o)) > 1e-6) return;
      n[a.key] = r;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function is(i, e) {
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
        const r = (s - a.min) / a.step, o = Math.round(r), c = Math.abs(r - o) <= 1e-6 ? o + e.direction : e.direction === 1 ? Math.ceil(r) : Math.floor(r);
        s = a.min + c * a.step;
      }
      s = Number(s.toFixed(8));
    } else n = a.key;
    t.set(a.key, String(s));
  }
  if (t.has(e.field)) return Ar(i, t, n);
}
function Nn(i, e, t, n, a) {
  return h`<select class="room-detail-picker" aria-label=${e} title=${e} ?disabled=${n}
    data-band-focus=${a ?? f}
    @change=${(s) => {
    s.stopPropagation();
    const r = s.currentTarget, o = r.value;
    r.value = "", i.some((c) => c.id === o) && t(o);
  }}>
    <option value="" selected disabled>Choisir une entité</option>
    ${i.map(({ id: s, label: r }) => h`<option value=${s}>${r === s ? r : `${r} · ${s}`}</option>`)}
  </select>`;
}
function Ct(i, e, t, n, a, s, r = e, o) {
  return i.length > 1 ? h`<span class=${`${a} room-detail-choice`} title=${r}>
    <span aria-hidden="true">${s}</span>${Nn(i, e, t, n, o)}
  </span>` : h`<button type="button" class=${a} aria-label=${e} title=${r}
    data-band-focus=${o ?? f}
    ?disabled=${n || !i.length} @click=${(c) => {
    c.stopPropagation(), c.detail <= 1 && i[0] && t(i[0].id);
  }}>${s}</button>`;
}
const Tl = Q`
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
function ns(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && S(
    S(i.services, e),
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
      const a = S(e.states, t);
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
  async activate(e, t, n, a, s, r, o) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || r || !a || this.pending.has(t)) return;
    const c = s(), d = On(c, a).find((v) => v.id === t), l = d?.commands.find((v) => v.key === n);
    if (!d || !l || l.pressed || !c?.callService || !ns(c, d.domain, l.service)) return;
    const u = e.currentTarget.closest(".command");
    if (l.mode !== void 0 && !o && u?.getAttribute("data-mode") !== l.mode) return;
    const p = u?.querySelectorAll("input") ?? [], m = o ? is(l, o) : Ar(l, new Map(Array.from(p, ({ name: v, value: _ }) => [v, _])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const b = S(c.states, t);
    if (b && l.confirmed(b, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const g = {
      command: l,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, g, "État non confirmé dans le délai prévu."), El)
    };
    this.pending.set(t, g), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(d.domain, l.service, m, { entity_id: t }, !1), this.pending.get(t) !== g) return;
      g.acknowledged = !0, g.uncertain ? this.finish(t, g, g.uncertain) : this.updateStates(s());
    } catch (v) {
      const _ = O(v) && ["unauthorized", "forbidden", "permission_denied"].includes(String(v.code));
      this.finish(t, g, _ ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, n, a) {
    const { id: s, label: r } = e, o = this.pending.has(s), c = (u) => a(u, s, t.key), d = `${t.label} — ${r}`;
    if (!t.fields) {
      const u = e.domain === "climate" && t.key !== "on" ? $r(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return h`
      <button class="command action" type="button" aria-label=${d} title=${d}
        style=${u ? `--mode-accent:${u[1]}` : f}
        aria-pressed=${t.pressed === void 0 ? f : String(t.pressed)}
        aria-disabled=${o || t.pressed ? "true" : f}
        ?disabled=${n} @click=${c}>
        <ha-icon aria-hidden="true" .icon=${u?.[0] ?? `mdi:${Ol[t.key] ?? "tune"}`}></ha-icon>
      </button>`;
    }
    const l = t.fields[0];
    if (l.type === "color") return h`<div class="command swatches">
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${l.key} .value=${J(l.value ?? "#000000")}
          ?disabled=${n || o} @change=${c}>
      </label>
    </div>`;
    if (t.key === "brightness") {
      const u = `${s}:${t.key}`, p = this.gestures.has(u), m = () => {
        const b = this.gestures.get(u);
        this.gestures.delete(u), b === !1 && this.host.requestUpdate(), b === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      };
      return h`<label class="command slider">
        <input type="range" aria-label=${l.label} name=${l.key}
          min=${l.value === void 0 ? l.min - 1 : l.min} max=${l.max} step=${l.step}
          .value=${p ? re : J(String(l.value ?? l.min - 1))}
          aria-valuetext=${p ? re : l.value === void 0 ? J("À régler") : f}
          @pointerdown=${(b) => {
        b.isTrusted && b.isPrimary && b.button === 0 && this.gestures.set(u, !1);
      }}
          @pointerup=${m} @lostpointercapture=${m}
          @pointercancel=${() => {
        m(), this.host.requestUpdate();
      }}
          @blur=${m}
          @input=${(b) => {
        this.gestures.has(u) && this.gestures.set(u, !0);
        const g = b.currentTarget;
        g.valueAsNumber < l.min && (g.valueAsNumber = l.min), g.removeAttribute("aria-valuetext");
      }}
          @keydown=${(b) => {
        b.repeat && b.preventDefault();
      }}
          ?disabled=${n || o} @change=${(b) => {
        m(), c(b);
      }}>
      </label>`;
    }
    return t.fields.every((u) => u.type === "number" && u.value !== void 0) ? h`<div class="setpoints">${Oe(t.fields, (u) => `${t.mode}:${u.key}`, (u) => {
      if (u.type !== "number" || u.value === void 0) return f;
      const p = u.value, m = u.key === "target_temp_low" ? "heat" : u.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = (g) => {
        const v = { field: u.key, mode: t.mode, displayed: p, direction: g }, _ = `${g > 0 ? "Augmenter" : "Diminuer"} la ${u.label.toLowerCase()} — ${r}`, x = o || !is(t, v);
        return h`<button type="button" aria-label=${_} title=${_} aria-disabled=${String(n || x)}
            @click=${(y) => {
          !n && !x && a(y, s, t.key, v);
        }}>
            ${g > 0 ? "+" : "−"}</button>`;
      };
      return h`<div class="setpoint" data-tone=${m}>
          <div class="stepper">${b(-1)}<b title=${u.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(p)}°
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : h`<div class="command target" data-mode=${t.mode ?? f}>
      ${t.fields.map((u) => u.type === "number" ? h`
        <label>
          <input type="number" aria-label=${u.label} name=${u.key} .value=${String(u.value ?? "")}
            min=${u.min} max=${u.max} step=${u.step} ?disabled=${n || o}
            @keydown=${(p) => {
      p.key === "Enter" && c(p);
    }}>
        </label>` : f)}
      <button type="button" title=${d} aria-label=${d}
        ?disabled=${n || o} @click=${c}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, a, s, r, o, c = !0) {
    const d = Math.max(1, Math.floor((a + 4) / 328)), l = Math.max(1, Math.floor((s + 1) / 42)), u = d * l, p = e.slice(0, u);
    u > 1 && e.length > u && e.at(-1)?.domain === "climate" && (p[u - 1] = e[e.length - 1]);
    const m = (a + 4) / Math.max(1, Math.min(d, p.length)) - 4, b = (_) => {
      const { id: x, label: y, commands: A } = _, w = t ? "" : this.messages.get(x), M = y.startsWith("Éclairage global : ") ? "Éclairage" : y === r ? _.domain === "light" ? "Lumière" : "Climat" : y, $ = _ === p.at(-1) && e.length > u ? e : [_];
      let z = m - 130;
      const k = [...A].sort((C, T) => +(T.key === "temperature") - +(C.key === "temperature")).filter(({ key: C }) => {
        if (C === "range" || C === "color_temperature") return !1;
        const T = C === "brightness" ? 90 : C === "temperature" ? 128 : 36;
        return z < T ? !1 : (z -= T, !0);
      });
      return h`<section class="equipment-item" aria-label=${y}
        style=${_.mode ? `--hvac:${_.mode.color}` : f}>
        <div class="caption">
          ${c ? h`<strong title=${y}>${M}</strong>` : Ct(
        $,
        $.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${y}`,
        this.openDetails,
        t,
        "caption-link",
        M
      )}
          ${_.available ? _.readings.filter((C) => C.inline).slice(0, 1).map(({ narrow: C, description: T, powerIcon: N }) => h`
               <span ?data-power=${!!N} ?data-hvac-reading=${!!_.mode}
                 title=${T} aria-label=${T}>${N ? h`
                <ha-icon aria-hidden="true" .icon=${N} ?data-lit=${N === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${T}</span>` : we(C)}</span>`) : "Indisponible"}
        </div>
        ${Oe(k, ({ key: C, mode: T }) => `${C}:${T}`, (C) => this.command(
        _,
        C,
        t || !ns(n, _.domain, C.service),
        o
      ))}
        <span role="status" class="sr-only">${w ?? ""}</span>
        ${c ? g(_, $) : f}
      </section>`;
    }, g = (_, x) => Ct(
      x,
      x.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${_.label}`,
      this.openDetails,
      t,
      c ? "more" : "caption-link",
      c ? x.length > 1 && e.length > u ? h`<b>+${e.length - u}</b>` : h`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails",
      t ? "Détails" : this.messages.get(_.id) ?? "Détails"
    ), v = m < 134 || s < 38;
    return h`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
        style=${`--tracks:${v ? 1 : Math.min(d, p.length)}`}>
      ${v ? g(p[0], e) : Oe(p, ({ id: _ }) => _, b)}
    </div>`;
  }
}
const Il = Q`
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
  const { color_mode: t, color_temp_kelvin: n, color_temp: a, rgb_color: s } = i;
  if (t === "color_temp" || t === void 0) {
    const r = typeof n == "number" && n > 0 ? n : typeof a == "number" && a > 0 ? 1e6 / a : void 0;
    if (r && Number.isFinite(r)) {
      const o = Math.max(0, Math.min(1, (r - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * o)}, ${Math.round(169 + 61 * o)}, ${Math.round(96 + 159 * o)})`;
    }
  }
  return t !== "onoff" && t !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((r) => Number.isInteger(r) && r >= 0 && r <= 255) && s.some((r) => r > 0) ? `rgb(${s.join(", ")})` : e;
}
function ql(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set();
  function r(u) {
    const p = S(n, u)?.attributes.entity_id;
    return Array.isArray(p) ? p.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== u) : [];
  }
  function o(u, p) {
    if (!(u === p || s.has(u))) {
      s.add(u);
      for (const m of r(u)) o(m, p);
    }
  }
  function c(u) {
    if (a.has(u)) return;
    a.add(u);
    const p = S(n, u);
    if (!p) return;
    const m = r(u), b = m.filter((g) => ["on", "off"].includes(S(n, g)?.state ?? ""));
    if (b.length && (b.length === m.length || p.state !== "on")) b.forEach(c);
    else if (p.state === "on") {
      t.set(u, p);
      for (const g of m) o(g, u);
    }
  }
  e.forEach(c);
  let d = 0;
  const l = /* @__PURE__ */ new Set();
  for (const [u, p] of t) {
    if (s.has(u)) continue;
    const { brightness: m, color_mode: b, supported_color_modes: g } = p.attributes, _ = !(b === "onoff" || Array.isArray(g) && g.length === 1 && g[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    d = Math.max(d, _), _ > 0 && l.add(Mr(p));
  }
  return { power: d, color: l.size === 1 ? [...l][0] : zr };
}
const Dl = Q`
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
`, as = "var(--noctis-focus)", Pl = 500;
function tn(i, e) {
  const t = S(i?.entities, e), n = S(i?.states, e), a = ai(i, e), s = i?.connected === !1 || a ? void 0 : n?.state, r = n?.attributes.friendly_name, o = n?.attributes.icon, c = s === "on", d = c ? "turn_off" : "turn_on", l = (c || s === "off") && !!(i?.callService && (!i.services || S(i.services.light, d))), u = c && n ? Mr(n, as) : as;
  return {
    id: e,
    on: c,
    actionable: l,
    color: u,
    service: d,
    label: t?.name?.trim() || typeof r == "string" && r.trim() || e,
    icon: t?.icon || typeof o == "string" && o || (c ? "mdi:lightbulb-on-outline" : "mdi:lightbulb-outline"),
    status: a ? "Groupe de lumières" : c ? "Allumée" : s === "off" ? "Éteinte" : "Indisponible"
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
    const a = this.hass(), { actionable: s, service: r } = tn(a, t);
    if (!(!a?.callService || !s)) {
      this.pending.add(t), this.host.requestUpdate();
      try {
        await a.callService("light", r, {}, { entity_id: t }, !0);
      } catch {
      } finally {
        this.pending.delete(t), this.host.requestUpdate();
      }
    }
  }
  renderLamp(e, t) {
    const { id: n, label: a, icon: s, status: r, on: o, color: c, actionable: d } = e;
    return h`<button type="button" class=${t ? "lighting-lamp lighting-primary" : "lighting-lamp"}
      data-entity=${n} ?data-on=${o} style=${H({ "--lamp-color": c })}
      aria-label=${t ? `${a}, lumière principale` : a} aria-describedby=${`lighting-state-${n}`}
      aria-pressed=${String(o)} aria-busy=${String(this.pending.has(n))}
      aria-haspopup="dialog" aria-keyshortcuts="ArrowDown ContextMenu Shift+F10"
      ?disabled=${this.isReadOnly() || !d}
      @pointerdown=${(l) => this.startPress(l, n)}
      @pointermove=${(l) => {
      const u = this.press;
      u?.pointer === l.pointerId && this.moved(l, u) && this.stopPress(!0);
    }}
      @pointerup=${(l) => this.endPress(l, !1)}
      @pointercancel=${(l) => this.endPress(l, !0)}
      @lostpointercapture=${(l) => {
      this.press?.pointer === l.pointerId && !this.press.finished && this.stopPress(!0);
    }}
      @touchend=${(l) => {
      this.press?.target === l.currentTarget && this.press.blocked && l.preventDefault();
    }}
      @contextmenu=${(l) => l.preventDefault()}
      @keydown=${(l) => {
      if (l.repeat) {
        l.preventDefault();
        return;
      }
      !this.isReadOnly() && (l.key === "ArrowDown" || l.key === "ContextMenu" || l.shiftKey && l.key === "F10") && (l.preventDefault(), l.stopPropagation(), this.cancel(), this.openDetails(n));
    }}
      @click=${(l) => {
      this.activate(l, n);
    }}>
      <span class="lighting-icon"><ha-icon aria-hidden="true" .icon=${s}></ha-icon></span>
      <span class="lighting-name">${a}</span>
      <span class="lighting-state" id=${`lighting-state-${n}`}>${r}</span>
    </button>`;
  }
  render(e) {
    const t = this.hass(), n = e.lighting_mode, { primary: a, secondary: s } = Gn(e), r = a ? tn(t, a) : void 0, o = s.map((v) => tn(t, v)), c = (r ? [r, ...o] : o).filter((v) => v.on), d = c.length, l = kt(t?.areas, e.area), u = e.show_name === !1 ? void 0 : e.name?.trim() || l || "Pièce", p = e.show_area !== !1 && l !== u ? l : void 0, m = e.illumination ?? "horizontal", b = m === "none" ? 0 : (e.illumination_intensity ?? 70) / 100, g = e.background;
    return h`
      ${g && (g.cozy || g.scene || g.url) ? h`<div class="lighting-art">${ir({ ...g, zones: [] }, [])}</div>` : f}
      <div class="room-lighting" data-layout=${n?.layout ?? "horizontal"}
        data-arrangement=${n?.arrangement ?? "line"} data-effect=${m}
        style=${H({ "--lighting-intensity": String(b), "--lighting-title": `${e.title_size ?? 18}px` })}>
        ${n?.global_glow && d && b > 0 ? h`<div class="lighting-halo" aria-hidden="true"
          style=${H({ "--halo-share": String(1 / Math.sqrt(d)) })}>
          ${Oe(c, (v) => v.id, (v, _) => h`<span style=${H({
      "--lamp-color": v.color,
      "--halo-position": `${(_ + 0.5) / d * 100}%`
    })}></span>`)}</div>` : f}
        <header class="lighting-heading">
          ${u || p ? h`<div>${u ? h`<h2>${u}</h2>` : f}
            ${p ? h`<span class="lighting-area">${p}</span>` : f}</div>` : f}
          <span class="lighting-count" role="status">${d === 0 ? "Aucune lumière allumée" : `${d} lumière${d === 1 ? " allumée" : "s allumées"}`}</span>
        </header>
        <div class="lighting-controls">
          ${r ? this.renderLamp(r, !0) : h`<div class="lighting-primary lighting-placeholder">
            Choisir une lumière principale</div>`}
          ${o.length ? h`<div class="lighting-secondary" role="group" aria-label="Lumières secondaires">
            ${Oe(o, (v) => v.id, (v) => this.renderLamp(v, !1))}</div>` : f}
        </div>
      </div>`;
  }
}
const Rl = Q`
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
  .lighting-heading {
    display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between;
    column-gap:6px; min-block-size:20px; padding-inline:3px;
  }
  .lighting-heading h2 {
    white-space:normal; overflow:visible; overflow-wrap:anywhere; text-overflow:clip;
    font-size:var(--lighting-title); line-height:1.15;
  }
  .lighting-heading > div { min-inline-size:0 }
  .lighting-area, .lighting-count { color:var(--noctis-muted); font-size:12px; line-height:1.24; overflow-wrap:anywhere }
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
    background:color-mix(in srgb,var(--noctis-input-surface) 86%,var(--noctis-text));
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
`, ss = 184, Fl = { up: -45, down: 45, steady: 0 }, Ll = 16;
function rs(i) {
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
    e && this.isConnected && !this.inEditor() && We(this, e);
  };
  panel = new Nl(this, this.moreInfo);
  roomLighting = new jl(this, () => this.homeAssistant, () => this.inEditor(), this.moreInfo);
  temperatureTrend = new bi(() => this.requestUpdate());
  humidityHistory = new bi(() => this.requestUpdate());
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
    return { mode: "standard", presentation: Sn, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    if (this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.config?.mode === "lighting") {
      const { primary: n, secondary: a } = Gn(this.config);
      (t?.areas !== e?.areas || t?.entities !== e?.entities || t?.connected !== e?.connected || t?.services !== e?.services || !!t?.callService != !!e?.callService || [n, ...a].some((s) => S(t?.states, s) !== S(e?.states, s))) && this.requestUpdate();
      return;
    }
    this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = hl(e);
    const n = this.config.mode === "lighting";
    this.toggleAttribute("noctis-lighting", n), this.roomLighting.cancel(), n !== (t?.mode === "lighting") && (this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.viewportBlockInsets = 0, this.measuredLayout = void 0, this.signature = void 0), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = n ? [] : On(void 0, this.config).filter((o) => o.domain === "climate" || o.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const a = Re(this.config) === "immersive", s = this.config.mode === "standard" && !this.config.lighting_mode?.legacy_standard;
    this.compact = a || s || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || ot(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((o) => o.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !a && !n), this.toggleAttribute("noctis-immersive", a), a || this.style.removeProperty("--noctis-intrinsic-height");
    const r = this.config.background;
    this.image = a ? r?.cozy ? { ...r, zones: Kc(r.cozy, r.sources) } : r?.interactive === !1 ? { ...r, zones: [] } : r : void 0, this.requestUpdate("config", t), n ? (this.room = void 0, this.controls = void 0) : this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  get faintBackground() {
    const e = Ve(this.config?.background_opacity);
    return e !== void 0 && e <= Ns;
  }
  get lightMeasureColors() {
    return Is(this.homeAssistant?.themes?.darkMode, !!this.image, this.config?.background_opacity);
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const w = Qc(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(w) && (this.lights = w, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? On(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const a = S(t?.areas, e.area), s = kt(t?.areas, e.area), r = e.name?.trim(), o = e.show_name === !1 ? void 0 : r || s || "Pièce", c = ri(t, e.area), d = at(e), l = Re(e) === "standard" && e.illumination && e.illumination !== "none", u = e.color_icon ?? e.lighting?.show_indicator ?? !0, p = e.lighting || d === "light" || l || u ? Yn(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? p.filter((w) => w.global) : p, b = p[0]?.id, g = S(t?.states, b), v = g?.attributes.icon, _ = d === "area" ? a?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : d === "custom" ? e.area_icon?.trim() : d === "light" ? typeof v == "string" && v.trim() ? v : S(t?.entities, b)?.icon || void 0 : void 0, x = ql(t, m.map(({ id: w }) => w)), y = {
      presentation: e.presentation ?? Sn,
      title: o,
      area: e.show_area !== !1 && s !== o ? s : void 0,
      icon: _,
      iconEntity: d === "light" && !_ ? g : void 0,
      hasLightIconSlot: d === "light" && !!b,
      iconOn: u && x.power > 0,
      iconColor: u && x.power > 0 ? x.color : void 0,
      illumination: l ? x : void 0,
      metrics: pl(e).flatMap((w) => {
        const M = e.metrics?.[w.key], $ = [], z = Tn(t, w, M, a, c, $);
        if (M?.active_only && !z.active) return [];
        if (M?.opening_visibility === "open" && z.opening !== "open") return [];
        const k = this.compact && !M?.content && (!M?.mode || M.mode === "auto"), C = k ? {
          ...M,
          content: "icon",
          mode: w.key === "temperature" ? "value" : "auto"
        } : M;
        k && w.key === "humidity" && !M?.icon && !z.unavailable && (z.icon = "mdi:water-outline");
        const T = z.value, N = S(t?.states, $[0]), q = e.history?.color_values && w.domain === "sensor" && N && !z.unavailable ? jo(
          e.history,
          w.key,
          N.state,
          N.attributes.unit_of_measurement,
          this.lightMeasureColors
        ) : void 0, j = `${w.label} : ${T}`;
        if (this.compact && w.domain === "sensor" && !z.unavailable) {
          z.value = z.compactValue = z.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const fe = w.key === "humidity" && S(t?.states, $[0]);
          fe && fe.attributes.unit_of_measurement === "%" && (z.value = z.compactValue = `${Math.round(Number(fe.state))}%`);
        }
        const W = w.key === "humidity", U = w.key === "temperature" ? M?.precision ?? 1 : 0, ce = `−88${U ? `,${"8".repeat(U)}` : ""}`;
        let le = N?.attributes.unit_of_measurement;
        w.key === "temperature" && $[0] && (typeof le == "string" ? this.lastTemperatureUnit = { id: $[0], unit: le } : z.unavailable && this.lastTemperatureUnit?.id === $[0] ? le = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const ae = W ? "100%" : `${ce}${le === "K" ? " K" : le === "°F" ? "°F" : "°"}`, Ze = this.compact ? Ai(w, {
          ...z,
          icon: w.icon,
          statusIcon: void 0,
          value: w.domain === "sensor" ? ae : "Indisponible",
          compactValue: w.domain === "sensor" ? ae : "Indisp."
        }, C, !0) : void 0;
        return [{
          ids: $,
          field: w.field,
          description: j,
          value: z.unavailable ? void 0 : T,
          comfort: q,
          opening: z.opening,
          console: M?.mode === "console",
          variants: Ai(w, z, C, this.compact),
          sizing: Ze
        }];
      })
    };
    if (this.compact) {
      const w = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      y.metrics.sort((M, $) => w.findIndex((z) => z === M.field) - w.findIndex((z) => z === $.field));
    }
    for (const w of fr(t, e)) {
      const { status: M, icon: $, label: z, description: k } = _l(t, w);
      w.visibility === "open" && M === "closed" || y.metrics.push({
        field: `opening:${w.entity}`,
        ids: [w.entity],
        description: `${z} : ${k}`,
        opening: M,
        legacyGroup: w.legacy_group,
        variants: [{ kind: "icon", icon: $ }]
      });
    }
    if (!this.compact && y.metrics.some((w) => w.legacyGroup)) {
      const w = (M) => {
        const $ = he.findIndex((z) => z.field === M.field || z.key === M.legacyGroup);
        return $ === -1 ? he.length : $;
      };
      y.metrics.sort((M, $) => w(M) - w($));
    }
    const A = JSON.stringify(y);
    A !== this.signature && (this.signature = A, this.compact || (this.measuredLayout = void 0), this.room = y);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    if (this.config?.mode === "lighting") {
      const e = this.config.lighting_mode;
      return e?.layout === "vertical" || e?.arrangement === "stack" ? 184 / 50 : 120 / 50;
    }
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || ss) / 50;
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
      const d = parseFloat(n.getPropertyValue(o));
      return Number.isFinite(d) && d >= 0 ? d : c;
    }, s = yl(
      this.viewportSize.width,
      t,
      this.config?.band,
      a("--row-height", a("--ha-section-grid-row-height", 56)) || 56,
      a("--row-gap", a("--ha-section-grid-row-gap", 8))
    );
    (this.recommendation?.side !== s.side || this.recommendation.height !== s.height) && (this.recommendation = s, this.requestUpdate());
    const { height: r } = s;
    this.style.getPropertyValue("--noctis-intrinsic-height") !== `${r}px` && this.style.setProperty("--noctis-intrinsic-height", `${r}px`);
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
      const a = n === "temperature" && Za(e), s = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, r = n === "temperature" ? this.temperatureTrend : this.humidityHistory, o = (a || s) && me(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${n}`)?.ids[0] : void 0;
      r.sync(this.homeAssistant, o, s, a);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: a, scale: s } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!a || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return f;
    const r = n.coloring === "comfort" && s ? Ro(n, e, s, this.lightMeasureColors) : void 0, o = `comfort-${e}`, c = t?.trace !== void 0, d = r ? `url(#${o})` : "currentColor";
    return h`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? f}
      style=${H({
      color: n[`${e}_color`],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${r ? st`<defs><linearGradient id=${o} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${r.map((l) => st`<stop offset=${l.offset} stop-color=${l.color}/>`)}
      </linearGradient></defs>` : f}
      <path d=${t?.trace ?? a} vector-effect="non-scaling-stroke" stroke=${d} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && r && t && e === "humidity" && n.temperature !== !1 ? "7 3" : f}/>
      ${t?.terminal ? st`<path class="history-terminal" d=${t.terminal.path} stroke=${d} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : f}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!qs(n?.style)) return f;
    const { padding: a, rows: s, side: r, size: o, widths: c } = e, d = s.map((x) => {
      const y = x.filter((A) => A !== "title");
      return y.reduce((A, w) => A + c.get(w), 0) + Math.max(0, y.length - 1) * 3;
    }), l = n?.width === "indicators", u = r ? o : t.width, p = l ? Math.max(...d) : n?.width === "card" ? t.width : u, m = r ? t.height : o;
    if (p <= 0 || m <= 0) return f;
    const b = l ? a : void 0, g = n?.layout === "split", v = (m - (s.length * 47 - 3)) / 2;
    let _;
    return ["temperature", "humidity"].map((x) => {
      const y = { width: p, height: g ? m / 2 : m, inset: b };
      g && (y.half = x === "temperature" ? "top" : "bottom");
      const { path: A } = x === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[x] !== !1 && A) {
        let w = this.historySignatures.get(x);
        (w?.path !== A || w.width !== p || w.height !== y.height) && (w = { path: A, width: p, height: y.height, drawing: Ho(A, p, y.height, x, this.ownerDocument) }, this.historySignatures.set(x, w)), y.trace = w.drawing.trace;
        const M = Math.min(w.drawing.x, p - 4), $ = w.drawing.y, z = $ + (y.half === "bottom" ? y.height : 0), k = p - M + (b ?? 0), C = l ? a + M : u - k, T = (q) => s.some((j, W) => {
          const U = v + W * 47, ce = j.includes("title") ? u - a : a + d[W];
          return z + 5 > U && z - 5 < U + 44 && q + 5 > a && q - 5 < ce;
        }), N = _ && Math.abs(M - _.x) < 10 && Math.abs(z - _.y) < 10;
        if (M >= 4 && $ >= 4 && $ <= y.height - 4) {
          const q = !(N && _?.ltr) && !T(k), j = !(N && _?.rtl) && !T(C);
          if (q || j) {
            const W = x === "humidity" ? Ds(M, $, 3) : `M${M - 1} ${$ + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            y.terminal = { path: W, ltr: q, rtl: j }, _ = { x: M, y: z, ltr: q, rtl: j };
          }
        }
      }
      return this.graph(x, y);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((a) => {
      if (this.observer === n) {
        for (const { target: s, contentRect: { width: r, height: o }, borderBoxSize: c, contentBoxSize: d } of a)
          if (s === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), s === e) {
            const l = Math.max(0, (c[0]?.blockSize ?? o) - (d[0]?.blockSize ?? o));
            (r !== this.viewportSize?.width || o !== this.viewportSize.height || l !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: r, height: o }, this.viewportBlockInsets = l, this.sizeImage();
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
    let r = 0;
    const o = e.map((x) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: x.variants.map((y) => s[r++].offsetWidth + 1 + (this.measuredWithLegacyTrend && this.trendFor(x) && (y.value || y.kind === "icon") ? Ll + (y.value ? 0 : 2) : 0))
    }));
    if (this.compact) {
      const x = Object.fromEntries(e.map(({ field: w }, M) => [w, o[M].widths])), y = Object.fromEntries(["show_temperature", "show_humidity"].map((w) => [
        w,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${w}]`)].map((M) => M.offsetWidth + 1)
      ])), A = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (A !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(x) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(y)) && (this.headingWidth = A, this.bandWidths = x, this.emphasisWidths = y, this.requestUpdate());
      return;
    }
    const { width: c, height: d } = this.viewportSize, l = d - 2 * ee.padding, u = this.controls?.length ?? 0, p = (n ? ee.titleHeight + ee.gap : 0) + (e.length ? ee.metricHeight + ee.gap : 0), m = Math.max(1, Math.floor((l - p + 1) / 42)), b = Math.max(1, Math.floor((c - 4) / 328)), g = u && c > 0 && d > 0 ? Math.min(d, Math.max(1, Math.min(
      l,
      c < 142 ? 40 : Math.min(m, Math.ceil(u / b)) * 42 - 1
    ))) : 0, v = d - (g ? g + ee.gap : 0);
    this.equipmentHeight !== g && (this.equipmentHeight = g);
    const _ = $l({ width: c, height: v }, o, t, !!n, !!a);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(_) && (this.measuredLayout = _);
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
    if (e.field === "show_temperature" && e.value && Za(this.config))
      return this.temperatureTrend.direction;
  }
  cancelHold() {
    this.hold !== void 0 && clearTimeout(this.hold), this.hold = void 0;
  }
  detailTargets(e) {
    return [...new Set(e)].map((t) => {
      const n = S(this.homeAssistant?.states, t), a = S(this.homeAssistant?.entities, t), s = n?.attributes.friendly_name;
      return { id: t, label: a?.name ?? (typeof s == "string" && s.trim() ? s : t) };
    });
  }
  climateContents(e) {
    const t = this.config?.climate ?? {}, n = ot(t), a = e.mode?.key === "auto" && e.compactRange && e.readings.some((g) => g.kind === "mode" && g.inline && g.automatic) && e.readings.some((g) => g.kind === "setpoint" && g.inline && g.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || a)) return;
    const s = e.bandMode, r = n.band_icon, o = n.band_name ? s?.key === "heat_cool" ? "Chaud / froid" : s?.label ?? "Indisponible" : "", c = n.band_targets ? e.compactRange : void 0, d = n.band_targets ? e.compactValue : void 0, l = Math.max(d?.length ?? 0, ...c?.map((g) => g.length) ?? []), u = l ? 8 * l + (c ? 31 : 9) : 0, p = o ? o.length * 8 + 8 : 0, m = Math.max(44, (r ? 25 : 0) + p + u + 6), b = c ? h`<span class="band-dual" aria-hidden="true">${c.map((g, v) => h`
      <span data-tone=${v ? "cool" : "heat"}><ha-icon .icon=${v ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${g}</span>`)}</span>` : d ? h`<span>${d}</span>` : f;
    return { icon: r, name: o, targets: b, width: m, targetWidth: u, nameWidth: p, mode: s };
  }
  shortcut(e, t, n, a = !0, s = !1, r = !1) {
    const { id: o, domain: c, commands: d, label: l, compactIcon: u, indicator: p, compactValue: m, compactRange: b, power: g } = e, v = d.filter((D) => D.key === "on" || D.key === "off"), _ = a && c === "light" && v.length > 0 && !this.config?.lighting?.tap_details, x = () => this.moreInfo(o), { pending: y, message: A } = this.panel.feedback(o), w = _ ? v.length === 1 ? v[0].label : "Marche / arrêt" : "Détails", M = _ ? S(this.homeAssistant?.states, o)?.state : void 0, $ = `${w}:${M ?? ""}`, z = e.readings.filter((D) => D.inline), k = s ? void 0 : z.find((D) => D.kind === "mode"), C = z.find((D) => D.kind === "setpoint"), T = this.climateContents(e), N = T ? T.mode : k ? e.mode : void 0, q = k?.automatic, j = z.some((D) => D.kind === "power") && g ? g === "on" ? "Allumé" : "Éteint" : void 0, W = m ?? b?.join(" – "), U = [`${w} — ${n?.title ?? l}`, N?.label ?? j, W].filter(Boolean).join(" · "), ce = e.available ? c === "climate" && !k && !T ? "mdi:thermostat" : u ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", le = t && C?.automatic ? b : void 0, ae = k && !q ? t ? k.normal : k.narrow : void 0, Ze = !s && (c === "light" || !ae && (!t || !C || !!k)), fe = (D, ne) => {
      const de = D.getBoundingClientRect();
      return ne.clientX >= de.left && ne.clientX < de.right && ne.clientY >= de.top && ne.clientY < de.bottom;
    }, Wt = h`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${o}
      style=${H({ "--lamp": n ? this.room?.iconColor : p, "--hvac": N?.color })}
      ?data-on=${n ? n.on : !!p}
      data-hvac-mode=${N?.key ?? f}
      ?data-selected=${!!T}
      ?data-setpoint-slot=${!T && t && c === "climate" && !ae && (k || !e.available) && !(le && q)}
      data-light-state=${g ?? f}
      title=${A ?? U}
      aria-label=${U} aria-busy=${String(y)} ?disabled=${this.inEditor()}
      @pointerdown=${(D) => {
      if (this.cancelHold(), this.cancelTap = !D.isPrimary || D.button !== 0, this.pressed = D.isTrusted && !this.cancelTap ? { target: D.currentTarget, action: $ } : void 0, this.cancelTap || !D.isTrusted) return;
      const ne = D.currentTarget;
      ne.setPointerCapture(D.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold();
        const de = c !== "light" || !this.config?.lighting?.disable_hold;
        ne.isConnected && fe(ne, D) && de && x();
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
      (D.key === "ArrowDown" || D.key === "ContextMenu") && (D.preventDefault(), x()), D.repeat && D.preventDefault();
    }}
      @click=${(D) => {
      D.stopPropagation();
      const ne = this.pressed?.target === D.currentTarget && this.pressed?.action === $;
      if (this.pressed = void 0, !D.isTrusted || D.detail && (this.cancelTap || !ne) || this.inEditor()) return;
      if (!_) {
        D.detail <= 1 && x();
        return;
      }
      const de = S(this.homeAssistant?.states, o)?.state;
      de !== "on" && de !== "off" || this.panel.activate(
        D,
        o,
        de === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${T ? h`
          ${T.icon ? h`<ha-icon aria-hidden="true" .icon=${ce}></ha-icon>` : f}
          ${T.name && (t || !T.icon && !T.targetWidth) ? h`<span>${T.name}</span>` : f}
          ${t || r || !T.icon ? T.targets : f}` : h`
        ${n ? n.icon : Ze && !(le && q) ? h`<ha-icon aria-hidden="true"
          .icon=${y ? "mdi:clock-outline" : ce}></ha-icon>` : f}
        ${ae ? we(ae, !1, " :") : f}
        ${t && q && N?.key === "off" ? h`<span>${N.label}</span>` : f}
        ${le ? h`<span class="band-dual" aria-hidden="true">${le.map((D, ne) => h`
          <span data-tone=${ne === 0 ? "heat" : "cool"}>
            ${q && N?.key === "heat_cool" ? h`<ha-icon .icon=${ne === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : f}${D}
          </span>`)}</span>` : t && C && W ? C.automatic ? h`<span>${W}</span>` : we(C.normal, !1, " :") : f}
        ${t && c === "climate" ? z.filter((D) => D.kind === "equipment-temperature" && !D.automatic).map((D) => we(D.normal, !1, " :")) : f}`}
    </button>`;
    return It(o, c === "light" ? h`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== f}>
       ${Wt}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : f}
    </div>` : Wt);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: a, power: s } = e, r = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return f;
    if (r) return h`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${s === "on" ? a ?? "Allumé" : s === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(p) => {
      p.detail <= 1 && this.moreInfo(t);
    }}>
      ${r !== "value" ? h`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : f}
      ${r !== "icon" ? a ?? (s === "on" ? "On" : s === "off" ? "Off" : "—") : f}</button>`;
    const o = e.readings.filter((p) => p.inline), c = o.some((p) => p.kind === "brightness"), d = o.filter((p) => p.kind === "brightness" || !p.automatic || p.kind === "power" && !c), l = !e.available && (me(this.config?.lighting?.readings?.power) || me(this.config?.lighting?.readings?.brightness)), u = s === "on" ? "Allumé" : s === "off" ? "Éteint" : void 0;
    return d.length || l ? h`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, u, a].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(p) => {
      p.detail <= 1 && this.moreInfo(t);
    }}>${d.map((p) => p.automatic ? p.kind === "brightness" ? a : u : we(p.normal, !1, " :"))}${l ? "Indisp." : f}</button>` : f;
  }
  renderBand(e, t, n) {
    const a = this.controls ?? [], s = a.filter((E) => E.domain === "climate" ? t.climate?.information !== !1 : E.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), r = a.filter((E) => E.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && r.length === 1 && s.push(r[0]);
    const o = t.show_more === !1 && t.lighting?.information === void 0 && !s.some((E) => E.domain === "light") ? a.find((E) => E.domain === "light") : void 0;
    o && s.unshift(o);
    const c = a, d = s.find((E) => E.domain === "light"), l = this.inEditor(), u = [], p = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), b = e.icon ? h`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? h`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? h`<span class="area-icon" aria-hidden="true"></span>` : f, g = !!t.room_icon || at(t) === "none", v = !e.icon && !e.iconEntity, _ = !e.title && !e.area && d && g && v ? e.hasLightIconSlot ? "Éclairage" : d.label : void 0, x = [e.title, e.area].filter(Boolean).join(" · ") || _ || (t.room_icon && b !== f ? d?.label || "Pièce" : ""), y = d ? this.lightReadingShortcut(d) : f;
    if (!d && t.lighting?.information && r.length > 1 && me(t.lighting.readings?.power)) {
      const E = r.filter((K) => K.power === "on").length, P = t.lighting.display ?? "both", F = P === "both" ? 68 : 44;
      u.push({ key: "light-reading", minimum: F, width: F, priority: 5, render: () => Ct(r, "Détails des éclairages", this.moreInfo, l, "brightness-shortcut", h`
          ${P !== "value" ? h`<ha-icon .icon=${E ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : f}
          ${P !== "icon" ? r.every((K) => K.available) ? `${E}/${r.length}` : "—" : f}`) });
    }
    const A = s.find((E) => E.domain === "climate"), w = t.climate?.hide_icon_when_off === !0 && A?.available === !0 && S(this.homeAssistant?.states, A.id)?.state === "off", M = n.width < 225 ? 58 : b !== f ? 84 : 62, $ = b === f ? 16 : 43;
    x && u.push({
      key: "title",
      minimum: M,
      width: M,
      priority: 1,
      preferred: Math.max(M, this.headingWidth + $),
      fallback: !!d,
      render: () => {
        const E = h`<div class="identity" ?data-icon-pending=${_ && e.hasLightIconSlot}
        title=${x}>
        ${e.title ? h`<h2>${e.title}</h2>` : f}
        ${e.area ? h`<div class="area">${e.area}</div>` : f}
        ${_ ? h`<span>${_}</span>` : f}
      </div>`;
        return d ? this.shortcut(
          d,
          !1,
          { contents: E, icon: b, on: e.iconOn, title: x },
          !o
        ) : h`<div class="static-identity" ?data-on=${e.iconOn}>
          ${b}
          ${E}
        </div>`;
      }
    });
    for (const E of e.metrics) {
      const { ids: P, description: F, variants: K, field: L } = E, B = this.bandWidths[L];
      if (E.console || !B || !P.length && !E.value) continue;
      const te = this.trendFor(E), Z = K.map((X, be) => ({ variant: X, index: be, width: Math.max(44, B[be]), trend: void 0 })), mt = te ? [
        ...Z.flatMap(({ variant: X, index: be }) => X.value || X.kind === "icon" ? [{ variant: X, index: be, width: Math.max(44, B[be] + 17), trend: te }] : [])
      ] : Z, Ie = () => mt.find((X) => X.width <= de.get(L)), ze = L === "show_temperature" || L === "show_humidity";
      ze && p.set(L, () => {
        const X = Ie();
        return (this.emphasisWidths[L]?.[X.index] ?? 1 / 0) + (X.trend ? 18 : 0);
      });
      const Je = mt.map((X) => X.width), Bt = te === "up" ? "en hausse" : te === "down" ? "en baisse" : "stable";
      u.push({
        key: L,
        minimum: Math.min(...Je),
        width: Je[0],
        alternatives: Je,
        priority: L === "show_temperature" ? 2 : L === "show_humidity" ? 4 : L === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: X, trend: be } = Ie(), Sr = ze && !E.value && !!X.value, gt = this.detailTargets(P), Me = gt.length > 1, Qn = Me ? Ja`span` : Ja`button`;
          return fl`
          <${Qn} type=${Me ? f : "button"} data-metric=${L} data-band-focus=${Me ? f : L}
            class=${Me ? "metric room-detail-choice" : "metric"} data-opening=${E.opening ?? f}
            ?data-ambient-unavailable=${ze && !E.value}
            style=${H({ "--measure-color": E.comfort })}
            data-opening-entity=${L.startsWith("opening:") ? P[0] : f}
           title=${be ? `${F} · Tendance ${Bt}` : F}
          data-variant=${X.kind}
           aria-label=${Me ? f : be ? `${F} · Tendance ${Bt}` : F}
           ?disabled=${!Me && (l || !gt.length)}
           @click=${(Cr) => {
            !Me && Cr.detail <= 1 && gt[0] && this.moreInfo(gt[0].id);
          }}>
           <span class="metric-body" ?data-emphasis=${m.has(L)} aria-hidden="true">
             ${Sr ? h`<span class="value ambient-unavailable">Indisp.</span>` : we(X, !1, "", ze, be ? rs(be) : void 0)}
           </span>
           ${X.value && L === "show_temperature" ? this.graph("temperature") : X.value && L === "show_humidity" ? this.graph("humidity") : f}
           ${Me ? Nn(gt, F, this.moreInfo, l, L) : f}
        </${Qn}>`;
        }
      });
    }
    for (const E of s) {
      if (E === d && x) continue;
      const P = E === A && w, F = this.climateContents(E);
      if (F) {
        const { icon: Z, name: mt, width: Ie, targetWidth: ze } = F;
        if (P || !Z && !mt && !ze) continue;
        const Je = Ie - F.nameWidth;
        u.push({
          key: "climate",
          width: Ie,
          minimum: Z ? 44 : Math.max(44, ze || Ie),
          alternatives: Z && mt && ze ? [Ie, Je] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Bt) => this.shortcut(E, Bt, void 0, !1, !1, q.widths.get("climate") === Je)
        });
        continue;
      }
      const K = E.readings.some((Z) => Z.inline && (Z.kind === "setpoint" && (E.compactValue || E.compactRange) || Z.kind === "equipment-temperature" && !Z.automatic));
      if (P && !K) continue;
      const L = E.domain === "light" ? y !== f : P ? K : t.climate?.show_target_temperature !== !1 && me(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && me(t.climate.readings.current_temperature), B = E.domain === "climate" && E.readings.some((Z) => Z.inline && !Z.automatic), te = B || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      u.push({
        key: E.domain,
        minimum: P ? te : 44,
        width: L ? E.domain === "climate" ? te : 106 : 44,
        priority: E === d ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !P,
        render: (Z) => this.shortcut(E, Z && L || B, void 0, E !== o, P)
      });
    }
    if (x && y !== f) {
      const E = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((P) => me(P) && (P.content || P.mode && P.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: E,
        width: E,
        priority: 7,
        render: () => y
      });
    }
    const z = e.metrics.some((E) => E.console);
    if (!u.length && !c.length && !z && !this.image) return f;
    const C = d && !l ? this.panel.feedback(d.id).message : void 0, T = this.detailTargets([...c.map((E) => E.id), ...e.metrics.flatMap((E) => E.ids)]);
    T.length && t.show_more !== !1 && u.push({
      key: "more",
      minimum: 44,
      width: 44,
      priority: 0,
      fallback: !0,
      render: () => Ct(T, "Détails de la pièce et des équipements", this.moreInfo, l, "more", "…", void 0, "more")
    });
    const N = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((P) => P.field.startsWith("opening:"))) {
        const P = ["title", ...Mn(t, !x), "more", "console"], F = new Map(
          e.metrics.filter((B) => B.legacyGroup).map((B) => [B.field, B.legacyGroup])
        ), K = (B) => {
          if (B === "light" || B === "light-reading") return "lighting";
          const te = B.startsWith("opening:") ? F.get(B) ?? "openings" : B.startsWith("show_") ? B.slice(5) : B, Z = t.indicator_order;
          return zn(te) && Z?.includes("openings") && !Z.includes(te) ? "openings" : te;
        }, L = (B) => {
          const te = K(B), Z = F.get(B) ?? B.slice(5);
          return P.indexOf(te) * 3 + (te !== "openings" || Z === "doors" ? 0 : Z === "windows" ? 1 : 2);
        };
        u.sort((B, te) => L(B.key) - L(te.key));
      }
      const E = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return Xa(n, E, u, !!this.image);
    };
    let q = N();
    if (w && A && !ot(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !q.widths.has("climate") && t.show_more === !1 && !(d && q.widths.has(x ? "title" : "light"))) {
      const E = u.findIndex((F) => F.key === "climate"), P = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => h`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${A.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${l}
          @click=${(F) => {
          F.detail <= 1 && this.moreInfo(A.id);
        }}>Climat</button>`
      };
      E >= 0 ? u.splice(E, 1, P) : u.push(P), q = N();
    }
    const j = d && d !== o && !t.lighting?.tap_details && d.commands.some((E) => E.key === "on" || E.key === "off"), W = d && q.widths.has(x ? "title" : "light") && (!j || !t.lighting?.disable_hold), U = q.widths.has("light-reading"), ce = r.some((E) => d ? E !== d || !(W || U) : !U), le = !q.widths.has("climate") && c.some((E) => E.domain === "climate");
    if (t.show_more === !1 && (z || ce || le)) {
      const E = this.detailTargets([
        ...e.metrics.filter((P) => P.console).flatMap((P) => P.ids),
        ...c.map((P) => P.id)
      ]);
      E.length && u.push({
        key: "console",
        minimum: 44,
        width: 72,
        priority: z ? -1 : 0,
        fallback: !0,
        render: (P) => Ct(
          E,
          z ? "Ouvrir la console de la pièce" : "Fiches des équipements",
          this.moreInfo,
          l,
          "console-access",
          P ? "Détails" : "Infos",
          void 0,
          "console"
        )
      }), q = N();
    }
    const { side: ae, overlay: Ze, padding: fe, blockPadding: Wt, size: D } = q, ne = !this.image && t.band !== "side" && n.width >= 225 && Xa({ width: n.width, height: 104 }, t.band, u, !1).rows.length === 2, de = new Map(q.widths);
    for (const E of q.rows) {
      let P = (ae ? D : n.width) - 2 * fe - 3 * (E.length - 1) - E.reduce((F, K) => F + (K === "title" ? u.find((L) => L.key === K).preferred : q.widths.get(K)), 0);
      for (const F of ["show_temperature", "show_humidity"]) {
        if (!E.includes(F)) continue;
        const K = q.widths.get(F), L = Math.max(0, (p.get(F)?.() ?? 1 / 0) - K);
        L <= Math.max(0, P) && (m.add(F), q.widths.set(F, K + L), P -= L);
      }
    }
    const Xn = (E) => {
      const P = u.find((K) => K.key === E), F = q.widths.get(E);
      return h`<div class=${E === "title" ? "band-identity" : "cell"} data-band-group=${E}
        style=${H({ width: `${F}px` })}>${P.render(F === P.width)}</div>`;
    };
    return h`
      ${this.image ? h`<div class="art" style=${H({
      bottom: !ae && !Ze ? `${pr}px` : void 0,
      right: ae ? `${Jn(n.width)}px` : void 0
    })}>${ir(this.image, this.lights)}</div>` : f}
       ${q.rows.length ? h`<div class="band" ?data-side=${ae} ?data-overlay=${Ze} ?data-immersive=${!!this.image}
        ?data-faint-background=${this.faintBackground}
        ?data-two-rows=${ne}
        style=${H({
      "--lamp": e.iconColor,
      width: ae ? `${D}px` : void 0,
      height: ae ? void 0 : `${D}px`,
      padding: `${Wt}px ${fe}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(q, n)}
        ${q.rows.map((E) => {
      const P = E.filter((F) => F !== "title");
      return h`<div class="band-row">
            ${E.includes("title") ? Xn("title") : f}
            ${P.length ? h`<div class="band-indicators">${Oe(P, (F) => F, Xn)}</div>` : f}
          </div>`;
    })}
        <span class="sr-only" role="status">${C}</span>
       </div>` : f}
    `;
  }
  render() {
    if (this.config?.mode === "lighting")
      return mi(
        "Éclairage de la pièce",
        this.roomLighting.render(this.config),
        this.config.background_opacity,
        this.config.background_blur
      );
    const e = this.room, t = this.measuredLayout, n = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return mi("Noctis Room Card", h`
      ${e?.illumination && this.config ? h`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${H({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : f}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : f}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? h`<div class="heading-probe" style=${H({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? h`<b>${e.title}</b>` : f}${e.area ? h`<small>${e.area}</small>` : f}
          </div>` : f}
          ${e?.metrics.map(({ field: a, variants: s, sizing: r }) => (r ?? s).map((o) => h`
            <div class="metric-body" data-probe-metric=${a}>${we(o, !0)}</div>
            ${this.compact && (a === "show_temperature" || a === "show_humidity") ? h`<div class="metric-body" data-emphasis data-probe-metric=${a}>${we(o, !0, "", !0)}</div>` : f}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? h`
        <div class="content" ?data-readonly=${this.inEditor()} style=${H({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + ee.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? h`<h2 title=${e.title ?? ""}>${e.title}</h2>` : f}
          ${t.showArea ? h`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : f}
          ${t.visible.length ? h`
            <ul class="metrics" role="list" style=${H({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: a, variant: s }) => {
      const r = e.metrics[a], o = r.variants[s], c = this.trendFor(r), d = r.field === "show_temperature" || r.field === "show_humidity";
      return h`
                   <li class="metric" data-metric=${r.field} data-variant=${o.kind} data-opening=${r.opening ?? f}
                      ?data-ambient-unavailable=${d && !r.value}
                      style=${H({ "--measure-color": r.comfort })}
                      data-opening-entity=${r.field.startsWith("opening:") ? r.ids[0] : f}
                      title=${r.description}>
                     <div class="metric-body" aria-hidden="true">
                       ${we(o, !1, "", d, c ? rs(c) : void 0)}
                     </div>
                    <span class="sr-only">${r.description}</span>
                    ${r.ids.length > 1 ? Nn(this.detailTargets(r.ids), r.description, this.moreInfo, this.inEditor()) : r.ids.length === 1 ? h`<button class="metric-info" type="button" aria-label=${r.description}
                        ?disabled=${this.inEditor()} @click=${(l) => {
        l.detail <= 1 && this.moreInfo(r.ids[0]);
      }}></button>` : f}
                  </li>`;
    })}
            </ul>
          ` : f}
        </div>
      ` : f}
      ${!this.compact && n && this.controls ? h`
        <div class="equipment-slot" style=${H({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * ee.padding,
      n,
      e?.title,
      (a, s, r, o) => {
        this.panel.activate(a, s, r, this.config, () => this.homeAssistant, this.inEditor(), o);
      },
      this.config?.show_more
    )}
        </div>
      ` : f}
    `, this.config?.background_opacity, this.config?.background_blur);
  }
  static styles = [Bn, Un, al, Il, Tl, Q`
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
      --noctis-intrinsic-height: ${se(ss)}px;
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
  `, vl, Dl, Rl];
}
const os = { primary: "Lumière principale", secondary: "Lumières secondaires" };
function Ul(i, e, t, n, a) {
  const { primary: s, secondary: r } = Gn(e), o = pt(i, e.area), d = (t ? [.../* @__PURE__ */ new Set([...o, ...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])] : o).filter((g) => jt(g) && !ai(i, g)), l = i && customElements.get("ha-selector"), u = (g) => {
    const v = S(i?.states, g)?.attributes.friendly_name;
    return typeof v == "string" && v !== g ? `${v} (${g})` : g;
  }, p = (g, v) => g === "primary" ? r.includes(v) : v === s, m = (g) => {
    const v = `lighting-manual-${g}`, _ = (x) => {
      const y = x.value.trim();
      x.setCustomValidity(jt(y) ? ai(i, y) ? "Choisissez une lampe individuelle." : s === y || r.includes(y) ? "Cette lampe est déjà sélectionnée." : "" : "Saisissez un identifiant au format light.nom."), x.reportValidity() && (x.value = "", a(g === "primary" ? { primary: y } : { secondary: [...r, y] }));
    };
    return h`<div class="lighting-manual">
      <label for=${v}>${g === "primary" ? "Identifiant de la lumière principale" : "Identifiant d’une lumière secondaire"}</label>
      <input id=${v} placeholder="light.nom" autocapitalize="off" spellcheck="false"
        @input=${(x) => x.currentTarget.setCustomValidity("")}
        @keydown=${(x) => {
      x.key === "Enter" && (x.preventDefault(), x.stopPropagation(), _(x.currentTarget));
    }}>
      <button type="button" @click=${(x) => {
      const y = x.currentTarget.previousElementSibling;
      y instanceof HTMLInputElement && _(y);
    }}>${g === "primary" ? "Choisir comme principale" : "Ajouter aux secondaires"}</button>
    </div>`;
  }, b = (g) => {
    const v = g === "secondary", _ = v ? r : s ? [s] : [], x = d.filter(($) => !p(g, $)), y = [.../* @__PURE__ */ new Set([...x, ..._])], A = ($) => {
      const z = Array.isArray($) ? $ : $ == null || $ === "" ? [] : [$];
      if (z.some((C) => typeof C != "string" || !y.includes(C))) return;
      const k = [...new Set(z)];
      a(v ? { secondary: k } : { primary: k[0] });
    }, w = ($) => A(_.filter((z) => z !== $)), M = _.map(($) => {
      const z = ai(i, $), k = S(i?.states, $)?.state, C = i?.states && k !== "on" && k !== "off";
      return l && !z && !C ? f : h`<div class="chosen" data-selected-light=${$}>
        <span>${u($)}${z ? " · groupe" : ""}${C ? " · indisponible" : ""}</span>
        <button type="button" aria-label=${`Retirer ${u($)}`} @click=${() => w($)}>×</button>
      </div>`;
    });
    return h`<div class="noctis-source">
      ${l ? Lt(i, `lighting_${g}`, os[g], {
      entity: { filter: [{ domain: "light" }], include_entities: y, multiple: v }
    }, v ? _ : _[0], A) : h`<label>${os[g]}<select data-value="" @change=${($) => {
      const z = $.currentTarget.value;
      z && A(v ? [..._, z] : z);
    }}>
          <option value="">${v ? "Ajouter…" : "Choisir…"}</option>
          ${x.filter(($) => !_.includes($)).map(($) => h`<option value=${$}>${u($)}</option>`)}
        </select></label>`}
      ${M}
    </div>`;
  };
  return h`
    ${!e.area && !t ? h`<small>Choisissez une zone dans la configuration essentielle pour retrouver ses lumières.</small>` : f}
    ${e.area && !t && !d.length ? h`<small>Aucune lampe individuelle trouvée dans cette zone.</small>` : f}
    <label class="source-option">
      <input type="checkbox" .checked=${t}
        @change=${(g) => n(g.currentTarget.checked)}>
      Afficher les lumières des autres zones
    </label>
    ${b("primary")}
    ${b("secondary")}
    <details><summary>Saisir les identifiants</summary><fieldset>
      ${m("primary")}
      ${m("secondary")}
    </fieldset></details>
  `;
}
function Se(i) {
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
  navigation = new qi(this);
  setConfig(e) {
    dr(e), this.config = e;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new bi(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && Re(e) !== "lighting" && e.ambient_enabled !== !1 && e.show_temperature !== !1 && V(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      Tn(
        this.hass,
        he[0],
        t,
        S(this.hass?.areas, e.area),
        ri(this.hass, e.area),
        n
      );
      const a = e.history;
      this.trend.sync(this.hass, n[0], a?.style && a.style !== "off" && a.temperature !== !1 && a.opacity !== 0 ? a.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Ni(this, e);
  }
  selector(e, t, n, a, s) {
    return this.hass && customElements.get("ha-selector") ? Lt(this.hass, Object.keys(t)[0], e, t, n, a) : s();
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
    const r = { ...this.config, metrics: a };
    Object.keys(a).length || delete r.metrics, this.changeConfig(r);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, a, s, r = !0, o) {
    const c = (w) => typeof o == "string" ? w === o : o?.has(w), d = Qt(this.hass, t, this.config?.area).filter((w) => !c(w.id)), l = d.filter((w) => w.local && w.matching), u = typeof t != "string" && mr(t, ri(this.hass, this.config?.area)), p = typeof t != "string" && Cn(t, S(this.hass?.areas, this.config?.area)), m = t === "light" || t === "climate", b = m ? pt(this.hass, this.config?.area).filter((w) => w.startsWith(`${t}.`)) : t === "opening" ? br(this.hass, this.config?.area) : [], g = t === "opening" ? b : l.map((w) => w.id), v = m ? zi(this.hass, this.config?.area, t).filter((w) => !c(w)) : p ? [p] : g.length === 1 ? g : [], _ = n ?? (r ? v : []), x = this.searches.get(e) ?? "", y = this.advanced.has(e), A = d.filter((w) => !_.includes(w.id) && (y || w.matching) && w.label.toLowerCase().includes(x.toLowerCase()));
    return h`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !p && u ? h`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : f}
      ${n === void 0 && p ? h`<small>Référence définie dans Home Assistant.</small>` : f}
      ${n === void 0 && !p && r && (m ? b.length : g.length) > 1 ? h`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : f}
      ${_.length ? _.map((w) => h`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${d.find((M) => M.id === w)?.label ?? w}
          ${this.sourceUnavailable(w) ? " · indisponible" : ""}</span>
        <button type="button" aria-label=${`Retirer ${w}`} @click=${() => s(_.filter((M) => M !== w))}>×</button>
      </div>`) : h`<small>Aucune sélection</small>`}
      ${d.length > 10 || x ? h`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${J(x)} @input=${(w) => {
      this.searches.set(e, R(w)), this.requestUpdate();
    }}>` : f}
      <select aria-label=${e} data-value="" @change=${(w) => {
      const M = R(w);
      A.some(($) => $.id === M) && (this.searches.delete(e), s(a ? [..._, M] : [M]));
    }}><option value="">${a ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((w) => h`<optgroup label=${w ? "Dans la zone" : "Autres entités"}>
          ${A.filter((M) => M.local === w).slice(0, 100).map((M) => h`<option value=${M.id}>${M.label}</option>`)}
        </optgroup>`)}
      </select>
      ${A.length > 100 ? h`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : f}
      ${r && n !== void 0 ? h`<button type="button" @click=${() => s(void 0)}>Suivre la zone</button>` : f}
      ${d.some((w) => !w.matching) ? this.checkbox("Avancé : inclure les entités atypiques", y, (w) => {
      w ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : f}
    </div>`;
  }
  sourceUnavailable(e) {
    const t = S(this.hass?.states, e);
    return this.hass?.states && (!t || ["unavailable", "unknown"].includes(t.state));
  }
  category(e, t, n, a) {
    return h`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${J(t)}
          @change=${(s) => n(s.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? a : f}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = e.openings?.items ?? fr(this.hass, e), n = lr(e), a = !n.length, s = e.openings?.enabled ?? (!!e.openings || n.some((p) => si(e, p) && V(e.metrics?.[p.key]) && e.metrics?.[p.key]?.opening_visibility !== "hidden")), r = (p) => this.changeConfig({ ...e, openings: { ...e.openings ?? { enabled: s }, items: p } }), o = new Set(n.flatMap(({ key: p }) => e.metrics?.[p]?.entities ?? [])), c = Qt(this.hass, "opening", e.area), d = new Map(t.map((p) => [p.entity, p])), l = (p) => r(p?.map((m) => d.get(m) ?? { entity: m })), u = Oe(t, ({ entity: p }) => p, (p, m) => {
      const { entity: b } = p, g = c.find((x) => x.id === b)?.label ?? b, v = (x) => r(t.map((y) => y === p ? { ...p, ...x } : y)), _ = (x) => {
        const y = [...t], A = m + x;
        A < 0 || A >= y.length || ([y[m], y[A]] = [y[A], y[m]], r(y.map((w) => ({ ...w, legacy_group: void 0 }))));
      };
      return h`<details class="opening-entry" data-entity=${b}>
        <summary>${g}</summary>
        <fieldset>
          <label>Type
            <select data-value=${p.type ?? "auto"}
              @change=${(x) => v({ type: R(x) })}>
              ${Se({ auto: "Automatique", ...Object.fromEntries(Object.entries(it).map(([x, y]) => [x, y.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${p.type === "custom" ? h`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([x, y]) => this.selector(
        y,
        { icon: {} },
        p[x],
        (A) => v({ [x]: typeof A == "string" ? A.trim() : void 0 }),
        () => h`<label>${y}<input .value=${J(p[x] ?? "")} placeholder="mdi:door"
                @change=${(A) => v({ [x]: R(A).trim() })}></label>`
      ))}
          ` : f}
          <label>Affichage
            <select data-value=${p.visibility ?? "always"}
              @change=${(x) => v({ visibility: R(x) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${g}`} aria-disabled=${String(m === 0)} @click=${() => _(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${g}`} aria-disabled=${String(m === t.length - 1)} @click=${() => _(1)}>↓</button>
          </div>
        </fieldset>
      </details>`;
    });
    return {
      display: h`<details><summary>Ouvertures</summary><fieldset>
        ${this.checkbox(
        "Activer : Ouvertures",
        s,
        (p) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: p } })
      )}
        ${s ? u : f}
      </fieldset></details>`,
      sources: h`<details><summary>Sources des ouvertures</summary><fieldset aria-label="Ouvertures">
        ${this.picker("Ajouter une ouverture", "opening", a ? e.openings?.items?.map((p) => p.entity) : t.map((p) => p.entity), !0, l, a, o)}
      </fieldset></details>`,
      legacy: n.length ? h`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((p) => {
        const m = e.metrics?.[p.key], b = [...new Set(m?.entities)], v = si(e, p) && V(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && b.length > 0 && b.every((x) => !d.has(x)), _ = () => {
          const x = m?.opening_icon && Ft[m.opening_icon], y = b.map((k) => ({
            entity: k,
            type: "custom",
            icon: x && x.closed || m?.icon?.trim() || p.inactiveIcon,
            open_icon: x && x.open || m?.icon?.trim() || p.icon,
            visibility: m?.opening_visibility === "open" ? "open" : "always",
            legacy_group: p.key
          })), A = { ...e.metrics };
          delete A[p.key];
          const w = Mn(e), M = (k) => {
            const C = k.legacy_group, T = !C || e.indicator_order?.includes("openings") && !e.indicator_order.includes(C);
            return w.indexOf(T ? "openings" : C) * 3 + (C === "doors" ? 0 : C === "windows" ? 1 : 2);
          }, $ = [...t, ...y].sort((k, C) => M(k) - M(C)), z = {
            ...e,
            [p.field]: void 0,
            metrics: A,
            openings: { ...e.openings, items: $ }
          };
          delete z[p.field], this.changeConfig(z);
        };
        return h`${this.renderMetric(e, p)}
              ${v ? h`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${_}>Séparer : ${p.label}</button>` : f}`;
      })}
      </fieldset></details>` : f
    };
  }
  renderMetric(e, t, n = !0) {
    const { key: a, label: s, field: r } = t, o = e.metrics?.[a], c = si(e, t) && V(o) && o?.opening_visibility !== "hidden", d = o?.mode ?? "icon";
    return this.category(s, c, (l) => {
      const u = { ...o };
      l && (delete u.visible, u.mode === "hidden" && delete u.mode, u.opening_visibility === "hidden" && delete u.opening_visibility), this.changeConfig({ ...e, [r]: l, ...l && o ? { metrics: { ...e.metrics, [a]: u } } : {} });
    }, h`${c ? h`<fieldset aria-label=${s}>
      ${n ? this.picker(s, t, o?.entities, !0, (l) => this.changeMetric(a, "entities", l)) : f}
      <label>Afficher
        <select data-value=${o?.active_only || o?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => a === "presence" ? this.changeMetric(a, "active_only", R(l) === "open") : this.changeMetric(a, "opening_visibility", R(l))}>
          <option value="always">Toujours</option><option value="open">${a === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${d !== "value" ? h`<details><summary>Pictogramme</summary><fieldset>
             ${a === "doors" || a === "windows" ? h`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(a, "opening_icon", R(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Ft).map(([l, u]) => h`<option value=${l}>${u.label}</option>`)}
                 </select>
               </label>` : f}
        ${o?.opening_icon ? f : this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (l) => this.changeMetric(a, "icon", typeof l == "string" && l.trim() || void 0),
      () => h`<label>Icône personnalisée<input .value=${J(o?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(a, "icon", R(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : f}
    </fieldset>` : f}`);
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
    const t = [he[0], he[1]], n = e.ambient_enabled !== !1, a = e.ambient_device, s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set();
    for (const [$, z] of Object.entries(this.hass?.entities ?? {})) {
      if (!$.startsWith("sensor.") || !z?.device_id || z.hidden || z.entity_category) continue;
      const k = S(this.hass?.states, $);
      (!k || !k.attributes.device_class && ["unknown", "unavailable"].includes(k.state)) && r.add(z.device_id);
    }
    const o = t.map(($) => Qt(this.hass, $, e.area).filter((z) => {
      const k = S(this.hass?.entities, z.id);
      if (!z.matching || k?.hidden || k?.entity_category) return !1;
      const C = k?.device_id, T = S(this.hass?.devices, C);
      return C && T && s.set(C, T.name_by_user || T.name || C), !0;
    })), c = o.map(($) => $.filter((z) => !a || S(this.hass?.entities, z.id)?.device_id === a)), d = ($) => {
      const z = { ...e.metrics }, k = { ...e, metrics: z, ambient_device: $ || void 0 };
      if ($) for (const [C, T] of t.entries()) {
        const N = o[C].filter((j) => S(this.hass?.entities, j.id)?.device_id === $).map((j) => j.id), q = z[T.key];
        z[T.key] = { ...q, entities: N.length === 1 && !r.has($) ? N : [] }, k[T.field] = N.length > 0, N.length && !V(q) && (z[T.key] = { ...z[T.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(k);
    }, l = ($) => e[`show_${$}`] !== !1 && V(e.metrics?.[$]), u = e.history ?? {}, p = ($) => this.changeConfig({ ...e, history: { ...u, ...$ } }), m = t.filter(({ key: $ }) => l($) && e.metrics?.[$]?.mode !== "console"), b = u.style && u.style !== "off" && m.some(({ key: $ }) => u[$] !== !1), g = u.profile ?? "custom", v = Fo(Is(
      this.hass?.themes?.darkMode,
      Re(e) === "immersive",
      e.background_opacity
    )), _ = ri(this.hass, e.area), x = S(this.hass?.areas, e.area), y = this.advanced.has("ambient"), A = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, w = e.background?.cozy && A[e.background.cozy], M = ($, z) => {
      const [k, C] = ii(u, $);
      return h`${["min", "max"].map((T, N) => h`<label>${z} · ${N ? "maximum" : "minimum"} (${$ === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${J(String(N ? C : k))}
          @change=${(q) => {
        const j = q.target, W = j.valueAsNumber;
        if (!Number.isFinite(W) || (N ? W <= k : W >= C) || $ === "humidity" && (W < 0 || W > 100)) {
          j.value = String(N ? C : k), j.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), j.reportValidity(), j.setCustomValidity("");
          return;
        }
        p({ [`${$}_${T}`]: W });
      }}></label>`)}`;
    };
    return {
      sources: h`<details><summary>Sources de température et d’humidité</summary><fieldset>
        <label>Appareil de mesure<select data-value=${a ?? ""} @change=${($) => d(R($))}>
          <option value="">Zone ou sélection manuelle</option>
          ${a && !s.has(a) ? h`<option value=${a}>Appareil indisponible</option>` : f}
          ${Array.from(s, ([$, z]) => h`<option value=${$}>${z}</option>`)}
        </select></label>
        ${t.map(($, z) => {
        const { key: k, label: C } = $, T = e.metrics?.[k], N = T?.entities, q = y ? Qt(this.hass, $, e.area) : c[z], j = N?.[0], W = [];
        return N || Tn(this.hass, $, T, x, _, W), a && !q.length && !j ? f : h`${a && q.length === 1 && j === q[0].id ? f : h`<label>${C}<select aria-label=${C} data-value=${j ?? (N || a ? "-" : "")}
            @change=${(U) => {
          const ce = R(U);
          this.changeMetric(k, "entities", ce === "-" ? [] : ce ? [ce] : void 0);
        }}>
            ${a ? f : h`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${j && !q.some((U) => U.id === j) ? h`<option value=${j}>${j} · à vérifier</option>` : f}
            ${q.map((U) => h`<option value=${U.id}>${U.local ? "Zone · " : ""}${U.label}</option>`)}
          </select></label>
          ${W[0] ? h`<small data-auto-source=${k}>Détecté dans la zone ·
            ${q.find((U) => U.id === W[0])?.label ?? W[0]}</small>` : f}
          ${(N ?? W).filter((U) => this.sourceUnavailable(U)).map((U) => h`<small>Source indisponible · ${U}</small>`)}
          ${N && N.length > 1 ? h`<small>Sources configurées : ${N.join(", ")}.</small>` : f}
          ${!j && a && r.has(a) ? h`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !j && (a ? q.length > 1 : !N && q.filter((U) => U.local).length > 1 && !Cn(t[z], S(this.hass?.areas, e.area))) ? h`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : f}`}`;
      })}
        ${this.checkbox("Inclure les capteurs atypiques", y, ($) => {
        $ ? this.advanced.add("ambient") : this.advanced.delete("ambient"), this.requestUpdate();
      })}
      </fieldset></details>`,
      display: this.category(
        "Ambiance intérieure",
        n,
        ($) => this.changeConfig({ ...e, ambient_enabled: $ }),
        h`<fieldset>
        ${t.map(({ key: $, field: z }, k) => this.checkbox(
          `Afficher ${k ? "l’humidité" : "la température"}`,
          l($),
          (C) => {
            const T = { ...e.metrics?.[$] };
            C && (delete T.visible, T.mode === "hidden" && delete T.mode), this.changeConfig({ ...e, [z]: C, ...e.metrics?.[$] ? { metrics: { ...e.metrics, [$]: T } } : {} });
          }
        ))}
        ${m.some(($) => $.key === "temperature") ? h`
          ${this.checkbox(
          "Afficher la tendance thermique",
          (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
          ($) => this.changeMetric("temperature", "show_trend", $)
        )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? h`<small role="status">${this.trend.reason}</small>` : f}` : f}
        ${m.length ? h`<label>Historique graphique<select data-value=${u.style === "wave" ? "fine" : u.style ?? "off"}
          @change=${($) => p({ style: R($) })}>${Se(Ts)}</select></label>
          ${u.style && u.style !== "off" ? m.map(({ key: $, label: z }) => this.checkbox(`Historique · ${z}`, u[$] !== !1, (k) => p({ [$]: k }))) : f}
        ` : f}
      </fieldset>`
      ),
      appearance: n && b ? h`<details><summary>Apparence des courbes</summary><fieldset>
          ${u.coloring !== "comfort" ? m.filter(({ key: $ }) => u[$] !== !1).map(({ key: $, label: z }) => h`<label>Couleur · ${z}
              <input type="color" aria-label=${`Couleur · ${z}`} .value=${u[`${$}_color`] ?? v[$]}
                @input=${(k) => p({ [`${$}_color`]: R(k) })}>
            </label>`) : f}
          ${b && qs(u.style) ? h`
            <label>Largeur<select aria-label="Largeur" data-value=${u.width ?? "card"}
              @change=${($) => p({ width: R($) })}>${Se(Es)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${u.layout ?? "overlay"}
              @change=${($) => p({ layout: R($) })}>${Se(Os)}</select></label>
            ${this.checkbox("Différencier les courbes", !!u.differentiate, ($) => p({ differentiate: $ }))}
          ` : f}
          ${b ? h`<label>Coloration<select data-value=${u.coloring ?? "fixed"}
            @change=${($) => p({ coloring: R($) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : f}
          <label>Opacité des courbes · ${u.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(u.opacity ?? 42)}
            @input=${($) => p({ opacity: Number(R($)) })}></label>
      </fieldset></details>` : f,
      advanced: n && m.length ? h`<details><summary>Courbes et confort</summary><fieldset>
          ${this.checkbox("Colorer également les valeurs actuelles", !!u.color_values, ($) => p({ color_values: $ }))}
          ${u.color_values || b && u.coloring === "comfort" ? h`
            <label>Profil de confort<select data-value=${g} @change=${($) => p({ profile: R($) })}>
              ${Object.entries(gi).map(([$, [z]]) => h`<option value=${$}>${z}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${ii(u, "temperature").join(" à ")} °C · ${ii(u, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!u.profile && w ? h`<small>Suggestion d’après l’illustration : ${gi[w][0]}.</small>` : f}
            ${g === "custom" ? h`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: $ }) => u.color_values || u[$] !== !1).map(({ key: $, label: z }) => M($, z))}
            </fieldset></details>` : f}` : f}
          ${b ? h`
            <label>Période<select data-value=${u.period ?? 6} @change=${($) => p({ period: Number(R($)) })}>
              ${[3, 6, 12, 24].map(($) => h`<option value=${$}>${$} h</option>`)}</select></label>` : f}
      </fieldset></details>` : void 0
    };
  }
  equipment(e, t) {
    const n = t === "lighting", a = e[t], s = !!a && a.enabled !== !1, r = a?.information ?? s, o = e.lighting ?? {}, c = e.climate ?? {}, d = ot(c), l = (k) => {
      const C = { enabled: s, information: r, ...a, ...k };
      !n && !a && (C.auto_entity = !0);
      for (const T of Object.keys(C)) C[T] === void 0 && delete C[T];
      this.changeConfig({ ...e, [t]: C });
    }, u = zi(this.hass, e.area, "climate"), p = c.entity ?? (c.auto_entity && u.length === 1 ? u[0] : void 0), m = S(this.hass?.states, p), { modes: b, single: g, range: v, on: _, off: x } = kr(m), y = g || v, A = {
      band_icon: r && d.band_icon,
      band_name: r && d.band_name,
      band_targets: r && d.band_targets
    }, w = (k) => {
      const C = { ...A, ...k };
      l({ ...C, information: !0 });
    }, M = Yn(this.hass, e.area, o).map(({ id: k }) => _r(S(this.hass?.states, k))), $ = n ? h`
      ${this.picker(
      "Éclairage global",
      "light",
      o.global_entity ? [o.global_entity] : [],
      !1,
      (k) => l({ global_entity: k?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      o.entities,
      !0,
      (k) => l({ entities: k }),
      !0,
      o.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      c.entity ? [c.entity] : c.auto_entity ? void 0 : [],
      !1,
      (k) => l({ entity: k?.[0], auto_entity: k === void 0 })
    ), z = n ? "Éclairage" : "Chauffage et climatisation";
    return {
      sources: h`<details><summary>${n ? "Sources de l’éclairage" : "Source du chauffage"}</summary>
        <fieldset>${$}</fieldset></details>`,
      display: h`<details><summary>${z}</summary><fieldset>
        ${n ? h`<label>Affichage<select data-value=${r ? o.display ?? "both" : "hidden"}
          @change=${(k) => l({
        information: R(k) !== "hidden",
        display: R(k) === "hidden" ? o.display : R(k)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : h`
          ${this.checkbox(
        "Afficher le chauffage / la climatisation",
        r,
        (k) => l({ information: k, ...k && d.explicit && !d.band_icon && !d.band_name && !d.band_targets ? { band_icon: !0 } : {} })
      )}
          ${r ? h`
          ${this.checkbox("Afficher l’icône du mode", A.band_icon, (k) => w({ band_icon: k }))}
          ${this.checkbox("Afficher le nom du mode", A.band_name, (k) => w({ band_name: k }))}
          ${y || A.band_targets || !m ? this.checkbox(
        "Afficher les consignes",
        A.band_targets,
        (k) => w({ band_targets: k })
      ) : f}
          ${A.band_icon || A.band_name || A.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!c.hide_icon_when_off,
        (k) => w({ hide_icon_when_off: k })
      ) : f}` : f}`}
        ${r ? h`
          <fieldset>
            ${Object.entries(n ? ge : xe).map(([k, { label: C }]) => {
        if (n && k !== "power" && !M.some((j) => j?.[`show_${k}`]) || !n && (k === "target_temperature" && !y || !p || k === "current_temperature" && m?.attributes.current_temperature === void 0)) return f;
        const T = a?.readings ?? {}, N = S(T, k), q = (j) => l({ readings: { ...T, [k]: { ...N, ...j } } });
        return !n && (c.display || d.explicit) && k !== "current_temperature" ? f : h`${this.checkbox(C, V(N), (j) => q({ visible: j, mode: N?.mode === "hidden" ? void 0 : N?.mode }))}
                ${V(N) ? h`<label>Icône · ${C}
                  <input .value=${J(N?.icon ?? "")} placeholder="Par défaut"
                    @change=${(j) => q({ icon: R(j).trim() })}></label>` : f}`;
      })}
          </fieldset>
        ` : f}
      </fieldset></details>`,
      actions: h`<details><summary>${z}</summary><fieldset>
        ${this.checkbox("Commandes", s, (k) => l({ enabled: k }))}
        ${s ? n ? h`
          ${Object.entries(ar).map(([k, C]) => {
        const T = k;
        return T !== "show_color_temperature" && (T === "show_power" || M.some((N) => N?.[T])) ? this.checkbox(
          C,
          o[T] !== !1,
          (N) => l({ [T]: N })
        ) : f;
      })}
          ${o.show_power !== !1 && (o.global_entity || r && M.length === 1) ? h`
            <label>Appui<select data-value=${o.tap_details ? "details" : "toggle"}
              @change=${(k) => l({ tap_details: R(k) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir la fiche Home Assistant</option>
            </select></label>
            ${o.tap_details ? f : this.checkbox(
        "Ouvrir la fiche Home Assistant par appui long",
        !o.disable_hold,
        (k) => l({ disable_hold: !k })
      )}` : f}
        ` : p ? h`
          ${Object.entries(sr).map(([k, C]) => {
        const T = k;
        return T === "show_setpoint" && g || T === "show_turn_on" && _ || T === "show_turn_off" && (x || b?.includes("off")) ? this.checkbox(C, c[T] !== !1, (N) => l({ [T]: N })) : f;
      })}
          ${b?.some((k) => Object.hasOwn(Be, k)) ? h`<strong>Modes proposés</strong>` : f}
          ${Object.entries(Be).filter(([k]) => b?.includes(k)).map(([k, C]) => this.checkbox(
        C,
        c.modes?.[k] !== !1,
        (T) => l({ modes: { ...c.modes, [k]: T } })
      ))}
        ` : f : f}
      </fieldset></details>`
    };
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], a = Math.min(this.zoneIndex, n.length - 1), s = n[a], r = e.scene ? _n(e.scene) : e.url, o = (d) => t({
      ...e,
      zones: n.map((l, u) => u === a ? { ...l, ...d } : l)
    }), c = (d, l, u) => this.picker(d, "zone", l ? [l] : [], !1, (p) => {
      p?.[0] && u(p[0]);
    }, !1);
    return h`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? It(n.length, c("Nouvelle source", void 0, (d) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: d, x: 50, y: 50, extent: 70, dynamic: d.startsWith("light.") }] });
    })) : f}
        ${s ? h`
          <label>Zone active<select data-value=${a} @change=${(d) => {
      this.zoneIndex = Number(R(d)), this.requestUpdate();
    }}>${n.map((d, l) => h`<option value=${l}>${l + 1} · ${d.entity}</option>`)}</select></label>
          ${c("Entité de la zone", s.entity, (d) => o({ entity: d }))}
          ${this.renderRoot.querySelector(".zones")?.open ? h`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(d) => {
      if (!d.detail) return;
      const l = d.currentTarget.getBoundingClientRect(), u = (p) => Math.min(100, Math.max(0, Math.round(p * 1e3) / 10));
      o({ x: u((d.clientX - l.left) / l.width), y: u((d.clientY - l.top) / l.height) });
    }}>
              <img alt="" src=${r ?? ""} referrerpolicy="no-referrer">
              ${n.map((d, l) => h`<b ?data-current=${l === a}
                style=${`left:${d.x}%;top:${d.y}%`}>${l + 1}</b>`)}
            </button>` : f}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([d, l]) => h`<label>${l} · ${s[d] ?? 100} %
              <input type="range" min=${d === "extent" ? 1 : 0} max=${d === "extent" ? 200 : 100} step=".1"
                .value=${String(s[d] ?? 100)}
                @input=${(u) => o({ [d]: u.target.valueAsNumber })}>
            </label>`)}
          ${s.layer ? f : h`
            ${s.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!s.dynamic,
      (d) => o({ dynamic: d })
    ) : f}
            <label>Teinte fixe ou de repli <input type="color" .value=${s.color ?? "#ffad56"}
              @change=${(d) => o({ color: R(d) })}></label>`}
          ${["mask", "layer"].map((d) => h`<label>${d === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${J(s[d] ?? "")}
              @change=${(l) => {
      const u = l.target;
      u.setCustomValidity(!u.value || _i(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && o({ mask: void 0, layer: void 0, [d]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((d, l) => l !== a) })}>
            Supprimer cette zone</button>` : f}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = Re(e) === "lighting", a = (o, c = !1) => {
      const d = { ...e };
      c && !n && (d.mode = o ? "immersive" : "standard");
      const l = { ...t };
      delete l.url, delete l.scene, delete l.cozy, c && t.cozy !== o?.cozy && delete l.sources, o || Object.keys(l).length ? d.background = { ...l, ...o } : delete d.background, this.changeConfig(d);
    }, s = this.renderRoot.querySelector(".decor-gallery")?.open, r = t.cozy ?? (n || t.scene || t.url ? void 0 : "salon");
    return {
      basic: h`<details class="decor-gallery" @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !r)}
            @click=${() => a(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(tt).map((o) => h`
            <button type="button" aria-pressed=${String(r === o)}
              @click=${() => a({ cozy: o }, !0)}>
              <img alt="" loading="lazy" src=${xi(o)}>Cozy · ${o === "salon-rustique" ? "Salon rustique" : St[o][0]}
            </button>`) : f}
        </div>
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(St).map((o) => h`
              <button type="button" aria-pressed=${String(t.scene === o)}
                @click=${() => a({ scene: o }, !0)}>
                <img alt="" loading="lazy" src=${_n(o)}
                  @error=${(c) => {
        c.target.hidden = !0;
      }}>${St[o][0]}
              </button>`) : f}
        </div></details>
        ${t.scene === "cozy" ? h`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : f}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${J(t.url ?? "")}
            @input=${(o) => {
        const c = o.target;
        c.setCustomValidity(!c.value || tr(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
      }}
            @change=${(o) => {
        const c = o.target;
        c.reportValidity() && a(c.value ? { url: c.value } : void 0, !0);
      }}>
        </label>
      </fieldset>
    </details>`,
      sources: r ? h`<details><summary>Sources lumineuses du décor</summary><fieldset>
        <small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${tt[r].map((o, c) => {
        if (wn(r, c) === "binary_sensor") return f;
        const d = t.sources?.[c] || void 0, l = wn(r, c);
        return It(`${r}-${c}`, this.picker(o, l, d ? [d] : [], !1, (u) => {
          const p = tt[r].map((m, b) => t.sources?.[b] ?? "");
          p[c] = u?.[0] ?? "", a({ ...t, cozy: r, sources: p });
        }, !1));
      })}
      </fieldset></details>` : f,
      framing: !n || r || t.scene || t.url ? h`<details><summary>Cadrage du décor</summary><fieldset>
        ${[
        ["x", "Position horizontale", 50],
        ["y", "Position verticale", 50],
        ["zoom", "Zoom", 100],
        ["shade", "Voile de contraste", r === "salon-rustique" ? 0 : 8],
        ["opacity", "Opacité de l’image", 100]
      ].map(([o, c, d]) => h`
          <label>${c} · ${t[o] ?? d} %
            <input type="range" min=${o === "zoom" ? 100 : 0} max=${o === "zoom" ? 300 : 100}
              .value=${String(t[o] ?? d)}
              @input=${(l) => a({ ...t, [o]: l.target.valueAsNumber })}>
          </label>`)}
      </fieldset></details>` : f,
      zones: t.scene || t.url ? h`<details><summary>Éclairage de l’image</summary><fieldset>
          ${this.checkbox(
        "Activer les zones sur cette image",
        t.interactive !== !1,
        (o) => a({ ...t, interactive: o })
      )}
          ${t.interactive === !1 ? f : this.zoneEditor(t, a)}
      </fieldset></details>` : f
    };
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && at(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !kt(this.hass?.areas, e.area)), n = [...new Set(Mn(e, t).map((s) => zn(s) ? "openings" : s))], a = (s, r) => {
      if (r < 0 || r >= n.length || n[r] === s) return;
      const o = n.filter((c) => c !== s);
      o.splice(r, 0, s), this.changeConfig({ ...e, indicator_order: o });
    };
    return h`<ol class="indicator-order">
          ${Oe(n, (s) => s, (s, r) => h`
            <li @dragover=${(o) => {
      this.draggedGroup && o.preventDefault();
    }}
                @drop=${(o) => {
      this.draggedGroup && (o.preventDefault(), zn(this.draggedGroup) || a(this.draggedGroup, r), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${nt[s]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(o) => {
      this.draggedGroup = s, o.dataTransfer?.setData("text/plain", nt[s]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${nt[s]}`} aria-disabled=${String(r === 0)}
                @click=${() => a(s, r - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${nt[s]}`} aria-disabled=${String(r === n.length - 1)}
                @click=${() => a(s, r + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  renderTitle(e) {
    return h`
      ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([t, n]) => this.checkbox(
      n,
      e[t] !== !1,
      (a) => this.changeConfig({ ...e, [t]: a })
    ))}
      ${e.show_name !== !1 ? h`
        <label for="name">Nom</label>
        <input id="name" .value=${J(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
          @input=${(t) => this.changeText("name", R(t))}>
        <label>Taille maximale du titre (px)
          <input type="number" min="14" max="36" .value=${J(String(e.title_size ?? 24))}
            @change=${(t) => {
      const n = t.target;
      n.value && n.reportValidity() && this.changeConfig({ ...e, title_size: n.valueAsNumber });
    }}>
        </label>
      ` : f}
    `;
  }
  renderBackgroundSettings(e) {
    return Oi(e, (t, n) => {
      const a = { ...e };
      n === void 0 ? delete a[t] : a[t] = n, this.changeConfig(a);
    });
  }
  renderIllumination(e, t = !1) {
    const n = e.illumination ?? (t ? "horizontal" : "none"), a = t ? { ...An, horizontal: "Dégradé" } : An;
    return h`
      <label>Style d’illumination
        <select aria-label="Style d’illumination" data-value=${n} @change=${(s) => this.changeConfig({
      ...e,
      illumination: R(s)
    })}>${Se(a)}</select>
      </label>
      ${n !== "none" ? h`<label>Intensité de l’effet lumineux
        <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
          .value=${J(String(e.illumination_intensity ?? 70))}
          @input=${(s) => this.changeConfig({
      ...e,
      illumination_intensity: s.currentTarget.valueAsNumber
    })}>
        <output>${e.illumination_intensity ?? 70} %</output>
      </label>` : f}
    `;
  }
  renderLighting(e, t) {
    const n = e.lighting_mode, a = this.gallery(e), s = (r) => {
      const o = this.config;
      if (!o) return;
      const c = { ...o.lighting_mode, ...r };
      c.primary === void 0 && delete c.primary, this.changeConfig({ ...o, lighting_mode: c });
    };
    return this.navigation.render({
      essentials: t,
      sources: { summary: "Lumière principale et lumières secondaires", fields: Ul(
        this.hass,
        e,
        this.allLightingZones,
        (r) => {
          this.allLightingZones = r, this.requestUpdate();
        },
        s
      ) },
      display: h`
        <label class="control">Orientation de l’éclairage
          <select data-value=${n?.layout ?? "horizontal"} @change=${(r) => s({ layout: R(r) === "vertical" ? "vertical" : "horizontal" })}>
            <option value="horizontal">Horizontale</option><option value="vertical">Verticale</option>
          </select>
        </label>
        ${n?.layout !== "vertical" ? h`<label class="control">Disposition des lumières secondaires
          <select data-value=${n?.arrangement ?? "line"} @change=${(r) => s({ arrangement: R(r) === "stack" ? "stack" : "line" })}>
            <option value="line">En ligne</option><option value="stack">En pile</option>
          </select>
        </label>` : f}
        <details><summary>Titre</summary><fieldset>${this.renderTitle(e)}</fieldset></details>
      `,
      appearance: h`
        ${this.renderBackgroundSettings(e)}
        ${a.basic}
        ${a.framing}
        <fieldset aria-label="Illumination">
          ${this.renderIllumination(e, !0)}
          ${e.illumination !== "none" ? this.checkbox(
        "Halo de fond global",
        n?.global_glow === !0,
        (r) => s({ global_glow: r })
      ) : f}
        </fieldset>
      `,
      actions: { summary: "Marche, arrêt et fiche Home Assistant", fields: h`
        <p>Un toucher, un clic, Entrée ou Espace bascule la lampe sélectionnée.</p>
        <p>Un appui long ou Maj + F10 ouvre sa fiche Home Assistant.</p>
      ` }
    });
  }
  changeMode(e, t) {
    const n = { ...e, mode: t };
    t === "lighting" && !e.mode && Re(e) === "standard" && (n.lighting_mode = { ...e.lighting_mode, legacy_standard: !0 });
    const a = n.background;
    t === "standard" && n.lighting_mode?.legacy_standard && !a?.cozy && !a?.scene && !a?.url && delete n.mode, this.changeConfig(n);
  }
  render() {
    const e = this.config;
    if (!e) return f;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((y) => {
      const A = kt(t, y);
      return A ? [{ id: y, name: A }] : [];
    }).sort((y, A) => y.name.localeCompare(A.name)), a = e.area && !kt(t, e.area), s = Re(e), r = h`
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (y) => this.changeText("area", typeof y == "string" ? y : ""),
      () => h`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(y) => this.changeText("area", R(y))}>
              <option value="">Aucune zone</option>
              ${a ? h`<option value=${e.area}>Zone indisponible</option>` : f}
              ${n.map(({ id: y, name: A }) => h`<option value=${y}>${A}</option>`)}
            </select>
            ${n.length === 0 ? h`<small>Aucune zone disponible.</small>` : f}
          `
    )}
          <label>Mode de la carte
            <select data-value=${s} @change=${(y) => this.changeMode(e, R(y))}>
              <option value="standard">Standard</option><option value="immersive">Immersif</option><option value="lighting">Éclairage</option>
            </select>
          </label>
    `;
    if (s === "lighting") return this.renderLighting(e, r);
    const { manual: o, ...c } = rr, d = e.background, l = s === "immersive", u = l ? this.gallery(e) : void 0, p = this.ambient(e), m = this.renderOpenings(e), b = this.equipment(e, "lighting"), g = this.equipment(e, "climate"), v = d?.sources?.[4], _ = (y) => {
      const A = tt["salon-rustique"].map((w, M) => M === 4 ? y : d?.sources?.[M] ?? "");
      this.changeConfig({ ...e, background: { ...d, sources: A } });
    }, x = he[2];
    return this.navigation.render({
      essentials: r,
      sources: { summary: "Capteurs, ouvertures et rattachements du décor", fields: h`
        ${p.sources}
        ${m.sources}
        ${m.legacy}
        <details><summary>Source de présence</summary><fieldset>
          ${this.picker(x.label, x, e.metrics?.presence?.entities, !0, (y) => this.changeMetric("presence", "entities", y))}
        </fieldset></details>
        ${b.sources}
        ${g.sources}
        ${u?.sources}
          ${l && d?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!v || this.advanced.has("fire"), (y) => {
        y ? this.advanced.add("fire") : (this.advanced.delete("fire"), _("")), this.requestUpdate();
      }, h`<fieldset>${this.picker(
        "Foyer (capteur passif)",
        "binary_sensor",
        v ? [v] : [],
        !1,
        (y) => _(y?.[0] ?? ""),
        !1
      )}</fieldset>`) : f}
      ` },
      display: h`
        <details><summary>Titre et disposition</summary><fieldset>
        ${this.renderTitle(e)}
        ${s === "standard" && !e.band && (!e.mode || e.lighting_mode?.legacy_standard) ? h`
        <label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Sn}
          @change=${(y) => this.changeConfig({
        ...e,
        presentation: R(y)
      })}>
          ${Se(c)}
          ${e.presentation === "manual" ? h`<option value="manual">${o}</option>` : f}
        </select>` : f}
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(y) => this.changeConfig({
        ...e,
        band: R(y)
      })}>${Se(or)}</select>
        </label>
        </fieldset></details>
        ${p.display}
        <details><summary>Valeurs et pictogrammes</summary><fieldset>
          ${e.ambient_enabled !== !1 ? [he[0], he[1]].map(({ field: y, key: A, label: w }) => {
        const M = e.metrics?.[A];
        if (e[y] === !1 || !V(M)) return f;
        const $ = M?.mode === "icon" || !M?.mode && A === "humidity";
        return h`<strong>${w}</strong>
              ${A === "temperature" ? this.precisionSelection(M?.precision) : f}
              ${this.checkbox(`Icône · ${w}`, $, (z) => this.changeMetric(A, "mode", z ? "icon" : "value"))}
              ${$ ? this.selector(
          `Icône personnalisée · ${w}`,
          { icon: {} },
          M?.icon,
          (z) => this.changeMetric(A, "icon", typeof z == "string" ? z : void 0),
          () => h`<label>Icône personnalisée · ${w}<input .value=${J(M?.icon ?? "")}
                  @change=${(z) => this.changeMetric(A, "icon", R(z))}></label>`
        ) : f}`;
      }) : f}
        </fieldset></details>
        ${m.display}
        ${this.renderMetric(e, x, !1)}
        ${b.display}
        ${g.display}
        <details><summary>Ordre des indicateurs</summary>${this.renderIndicatorOrder(e)}</details>
      `,
      appearance: h`
        ${this.renderBackgroundSettings(e)}
        ${u?.basic}
        ${u?.framing}
        ${u?.zones}
        <details><summary>Icône et illumination</summary><fieldset>
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${at(e)} @change=${(y) => this.changeConfig({
        ...e,
        room_icon: R(y)
      })}>${Se(cr)}</select>
        </label>
        ${at(e) === "custom" ? this.selector(
        "Icône personnalisée de la pièce",
        { icon: {} },
        e.area_icon,
        (y) => this.changeText("area_icon", typeof y == "string" ? y.trim() : ""),
        () => h`<label class="control">Icône personnalisée de la pièce
            <input .value=${J(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(y) => this.changeText("area_icon", R(y).trim())}>
          </label>`
      ) : f}
        ${l ? f : this.renderIllumination(e)}
        ${at(e) !== "none" ? this.checkbox(
        "Colorer l’icône selon l’éclairage",
        e.color_icon ?? e.lighting?.show_indicator ?? !0,
        (y) => this.changeConfig({ ...e, color_icon: y })
      ) : f}
        </fieldset></details>
        ${p.appearance}
      `,
      actions: h`
        ${b.actions}
        ${g.actions}
          ${this.checkbox("Menu trois points", e.show_more !== !1, (y) => this.changeConfig({ ...e, show_more: y }))}
      `,
      advanced: p.advanced ? { summary: "Période et profils de confort", fields: p.advanced } : void 0
    });
  }
  static styles = [Bn, Di, Q`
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
    .lighting-manual { display:grid; gap:6px; min-inline-size:0 }
    .lighting-manual button { justify-self:start }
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
customElements.get(kn) || customElements.define(kn, Wl);
customElements.get(Rt) || customElements.define(Rt, Hl);
customElements.get(mn) || customElements.define(mn, Jc);
customElements.get(ut) || customElements.define(ut, Gc);
customElements.get(cn) || customElements.define(cn, uc);
customElements.get(dt) || customElements.define(dt, lc);
const Ne = window.customCards ??= [];
Ne.some(({ type: i }) => i === Rt) || Ne.push({
  type: Rt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
Ne.some(({ type: i }) => i === ut) || Ne.push({
  type: ut,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
Ne.some(({ type: i }) => i === dt) || Ne.push({
  type: dt,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
customElements.get(nn) || customElements.define(nn, To);
const cs = { today: ko, rain: Ao, week: zo };
for (const i of Object.keys(cs)) {
  const { tag: e, name: t, description: n } = _e[i];
  customElements.get(e) || customElements.define(e, cs[i]), Ne.some(({ type: a }) => a === e) || Ne.push({ type: e, name: t, description: n, preview: !0 });
}
