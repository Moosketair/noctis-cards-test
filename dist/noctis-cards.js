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
}, Bi = "noctis-weather-card-editor", Un = { field: "weather_entity", label: "Entité météo", domain: "weather", role: "weather" }, Vi = {
  today: [
    Un,
    { field: "outdoor_temperature_entity", label: "Capteur extérieur", domain: "sensor", device_class: "temperature", role: "outdoor" },
    { field: "sun_entity", label: "Source solaire", domain: "sun", role: "sun" },
    { field: "vigilance_entity", label: "Vigilance météo", domain: "sensor", role: "vigilance" }
  ],
  rain: [{ field: "rain_entity", label: "Pluie dans l’heure (Météo-France)", domain: "sensor", device_class: "timestamp", role: "rain" }],
  week: [Un]
};
function or(i) {
  return i === "solid" || i === "none" ? i : "illustrated";
}
function cr(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.max(1, Math.min(7, Math.trunc(i))) : 7;
}
const Gt = globalThis, _n = Gt.ShadowRoot && (Gt.ShadyCSS === void 0 || Gt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, kn = /* @__PURE__ */ Symbol(), Wn = /* @__PURE__ */ new WeakMap();
let Js = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== kn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (_n && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Wn.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Wn.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ne = (i) => new Js(typeof i == "string" ? i : i + "", void 0, kn), ee = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, r) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[r + 1], i[0]);
  return new Js(t, i, kn);
}, lr = (i, e) => {
  if (_n) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = Gt.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, Bn = _n ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return ne(t);
})(i) : i;
const { is: dr, defineProperty: ur, getOwnPropertyDescriptor: hr, getOwnPropertyNames: pr, getOwnPropertySymbols: mr, getPrototypeOf: fr } = Object, gi = globalThis, Vn = gi.trustedTypes, gr = Vn ? Vn.emptyScript : "", br = gi.reactiveElementPolyfillSupport, $t = (i, e) => i, Gi = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? gr : null;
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
} }, Ks = (i, e) => !dr(i, e), Gn = { attribute: !0, type: String, converter: Gi, reflect: !1, useDefault: !1, hasChanged: Ks };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), gi.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Ze = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Gn) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && ur(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: r } = hr(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: s, set(a) {
      const o = s?.call(this);
      r?.call(this, a), this.requestUpdate(e, o, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Gn;
  }
  static _$Ei() {
    if (this.hasOwnProperty($t("elementProperties"))) return;
    const e = fr(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty($t("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty($t("properties"))) {
      const t = this.properties, n = [...pr(t), ...mr(t)];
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
      for (const s of n) t.unshift(Bn(s));
    } else e !== void 0 && t.push(Bn(e));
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
    return lr(e, this.constructor.elementStyles), e;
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
      const r = (n.converter?.toAttribute !== void 0 ? n.converter : Gi).toAttribute(t, n.type);
      this._$Em = e, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const r = n.getPropertyOptions(s), a = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : Gi;
      this._$Em = s;
      const o = a.fromAttribute(t, r.type);
      this[s] = o ?? this._$Ej?.get(s) ?? o, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, r) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (r = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? Ks)(r, t) || n.useDefault && n.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
      this.C(e, t, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: n, reflect: s, wrapped: r }, a) {
    n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), r !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [s, r] of this._$Ep) this[s] = r;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [s, r] of n) {
        const { wrapped: a } = r, o = this[s];
        a !== !0 || this._$AL.has(s) || o === void 0 || this.C(s, void 0, r, o);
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
Ze.elementStyles = [], Ze.shadowRootOptions = { mode: "open" }, Ze[$t("elementProperties")] = /* @__PURE__ */ new Map(), Ze[$t("finalized")] = /* @__PURE__ */ new Map(), br?.({ ReactiveElement: Ze }), (gi.reactiveElementVersions ??= []).push("2.1.2");
const An = globalThis, Zn = (i) => i, Xt = An.trustedTypes, Jn = Xt ? Xt.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ys = "$lit$", Ee = `lit$${Math.random().toFixed(9).slice(2)}$`, Xs = "?" + Ee, yr = `<${Xs}>`, Re = document, Mt = () => Re.createComment(""), St = (i) => i === null || typeof i != "object" && typeof i != "function", Mn = Array.isArray, vr = (i) => Mn(i) || typeof i?.[Symbol.iterator] == "function", Ci = `[ 	
\f\r]`, ht = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Kn = /-->/g, Yn = />/g, qe = RegExp(`>|${Ci}(?:([^\\s"'>=/]+)(${Ci}*=${Ci}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Xn = /'/g, Qn = /"/g, Qs = /^(?:script|style|textarea|title)$/i, ea = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = ea(1), et = ea(2), se = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), es = /* @__PURE__ */ new WeakMap(), De = Re.createTreeWalker(Re, 129);
function ta(i, e) {
  if (!Mn(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Jn !== void 0 ? Jn.createHTML(e) : e;
}
const $r = (i, e) => {
  const t = i.length - 1, n = [];
  let s, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = ht;
  for (let o = 0; o < t; o++) {
    const c = i[o];
    let l, u, d = -1, h = 0;
    for (; h < c.length && (a.lastIndex = h, u = a.exec(c), u !== null); ) h = a.lastIndex, a === ht ? u[1] === "!--" ? a = Kn : u[1] !== void 0 ? a = Yn : u[2] !== void 0 ? (Qs.test(u[2]) && (s = RegExp("</" + u[2], "g")), a = qe) : u[3] !== void 0 && (a = qe) : a === qe ? u[0] === ">" ? (a = s ?? ht, d = -1) : u[1] === void 0 ? d = -2 : (d = a.lastIndex - u[2].length, l = u[1], a = u[3] === void 0 ? qe : u[3] === '"' ? Qn : Xn) : a === Qn || a === Xn ? a = qe : a === Kn || a === Yn ? a = ht : (a = qe, s = void 0);
    const m = a === qe && i[o + 1].startsWith("/>") ? " " : "";
    r += a === ht ? c + yr : d >= 0 ? (n.push(l), c.slice(0, d) + Ys + c.slice(d) + Ee + m) : c + Ee + (d === -2 ? o : m);
  }
  return [ta(i, r + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class zt {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let r = 0, a = 0;
    const o = e.length - 1, c = this.parts, [l, u] = $r(e, t);
    if (this.el = zt.createElement(l, n), De.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = De.nextNode()) !== null && c.length < o; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(Ys)) {
          const h = u[a++], m = s.getAttribute(d).split(Ee), y = /([.?@])?(.*)/.exec(h);
          c.push({ type: 1, index: r, name: y[2], strings: m, ctor: y[1] === "." ? xr : y[1] === "?" ? _r : y[1] === "@" ? kr : bi }), s.removeAttribute(d);
        } else d.startsWith(Ee) && (c.push({ type: 6, index: r }), s.removeAttribute(d));
        if (Qs.test(s.tagName)) {
          const d = s.textContent.split(Ee), h = d.length - 1;
          if (h > 0) {
            s.textContent = Xt ? Xt.emptyScript : "";
            for (let m = 0; m < h; m++) s.append(d[m], Mt()), De.nextNode(), c.push({ type: 2, index: ++r });
            s.append(d[h], Mt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Xs) c.push({ type: 2, index: r });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(Ee, d + 1)) !== -1; ) c.push({ type: 7, index: r }), d += Ee.length - 1;
      }
      r++;
    }
  }
  static createElement(e, t) {
    const n = Re.createElement("template");
    return n.innerHTML = e, n;
  }
}
function at(i, e, t = i, n) {
  if (e === se) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const r = St(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = at(i, s._$AS(i, e.values), s, n)), e;
}
class wr {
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
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? Re).importNode(t, !0);
    De.currentNode = s;
    let r = De.nextNode(), a = 0, o = 0, c = n[0];
    for (; c !== void 0; ) {
      if (a === c.index) {
        let l;
        c.type === 2 ? l = new ct(r, r.nextSibling, this, e) : c.type === 1 ? l = new c.ctor(r, c.name, c.strings, this, e) : c.type === 6 && (l = new Ar(r, this, e)), this._$AV.push(l), c = n[++o];
      }
      a !== c?.index && (r = De.nextNode(), a++);
    }
    return De.currentNode = Re, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class ct {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, n, s) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = at(this, e, t), St(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== se && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : vr(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && St(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Re.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = zt.createElement(ta(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const r = new wr(s, this), a = r.u(this.options);
      r.p(t), this.T(a), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = es.get(e.strings);
    return t === void 0 && es.set(e.strings, t = new zt(e)), t;
  }
  k(e) {
    Mn(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const r of e) s === t.length ? t.push(n = new ct(this.O(Mt()), this.O(Mt()), this, this.options)) : n = t[s], n._$AI(r), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Zn(e).nextSibling;
      Zn(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class bi {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, s, r) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = r, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = g;
  }
  _$AI(e, t = this, n, s) {
    const r = this.strings;
    let a = !1;
    if (r === void 0) e = at(this, e, t, 0), a = !St(e) || e !== this._$AH && e !== se, a && (this._$AH = e);
    else {
      const o = e;
      let c, l;
      for (e = r[0], c = 0; c < r.length - 1; c++) l = at(this, o[n + c], t, c), l === se && (l = this._$AH[c]), a ||= !St(l) || l !== this._$AH[c], l === g ? e = g : e !== g && (e += (l ?? "") + r[c + 1]), this._$AH[c] = l;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class xr extends bi {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class _r extends bi {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class kr extends bi {
  constructor(e, t, n, s, r) {
    super(e, t, n, s, r), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = at(this, e, t, 0) ?? g) === se) return;
    const n = this._$AH, s = e === g && n !== g || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, r = e !== g && (n === g || s);
    s && this.element.removeEventListener(this.name, this, n), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ar {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    at(this, e);
  }
}
const Mr = { I: ct }, Sr = An.litHtmlPolyfillSupport;
Sr?.(zt, ct), (An.litHtmlVersions ??= []).push("3.3.3");
const zr = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const r = t?.renderBefore ?? null;
    n._$litPart$ = s = new ct(e.insertBefore(Mt(), r), r, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const Sn = globalThis;
let ue = class extends Ze {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = zr(t, this.renderRoot, this.renderOptions);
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
ue._$litElement$ = !0, ue.finalized = !0, Sn.litElementHydrateSupport?.({ LitElement: ue });
const Cr = Sn.litElementPolyfillSupport;
Cr?.({ LitElement: ue });
(Sn.litElementVersions ??= []).push("4.2.2");
const Ie = (i) => i ?? g;
const Ce = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, yi = (i) => (...e) => ({ _$litDirective$: i, values: e });
let vi = class {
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
const ia = "important", Er = " !" + ia, H = yi(class extends vi {
  constructor(i) {
    if (super(i), i.type !== Ce.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const r = typeof s == "string" && s.endsWith(Er);
        n.includes("-") || r ? t.setProperty(n, r ? s.slice(0, -11) : s, r ? ia : "") : t[n] = s;
      }
    }
    return se;
  }
});
const { I: Tr } = Mr, ts = (i) => i, Or = (i) => i.strings === void 0, is = () => document.createComment(""), pt = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const r = n.insertBefore(is(), s), a = n.insertBefore(is(), s);
    t = new Tr(r, a, i, i.options);
  } else {
    const r = t._$AB.nextSibling, a = t._$AM, o = a !== i;
    if (o) {
      let c;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (c = i._$AU) !== a._$AU && t._$AP(c);
    }
    if (r !== s || o) {
      let c = t._$AA;
      for (; c !== r; ) {
        const l = ts(c).nextSibling;
        ts(n).insertBefore(c, s), c = l;
      }
    }
  }
  return t;
}, Pe = (i, e, t = i) => (i._$AI(e, t), i), Nr = {}, zn = (i, e = Nr) => i._$AH = e, qr = (i) => i._$AH, Ei = (i) => {
  i._$AR(), i._$AA.remove();
};
const G = yi(class extends vi {
  constructor(i) {
    if (super(i), i.type !== Ce.PROPERTY && i.type !== Ce.ATTRIBUTE && i.type !== Ce.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Or(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === se || e === g) return e;
    const t = i.element, n = i.name;
    if (i.type === Ce.PROPERTY) {
      if (e === t[n]) return se;
    } else if (i.type === Ce.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return se;
    } else if (i.type === Ce.ATTRIBUTE && t.getAttribute(n) === e + "") return se;
    return zn(i), e;
  }
});
function lt(i) {
  if (!(typeof i != "number" || !Number.isFinite(i)))
    return Math.min(100, Math.max(0, i));
}
function Ir(i, e, t = 100) {
  const n = lt(i), s = n ?? t;
  return p`
    <label>Opacité du fond
      <input type="range" min="0" max="100" step="1" aria-label="Opacité du fond"
        aria-valuetext=${`${s} %`} .value=${G(String(s))}
        @input=${(r) => e(r.currentTarget.valueAsNumber)}>
      <output>${s} %</output>
    </label>
    ${n === void 0 ? g : p`
      <button type="button" @click=${() => e(void 0)}>Reprendre l’opacité d’origine</button>
    `}
  `;
}
const na = 20;
function $i(i) {
  return typeof i == "number" && Number.isFinite(i) ? Math.min(na, Math.max(0, i)) : 0;
}
function wi(i, e, t = 100) {
  const n = $i(i.background_blur);
  return p`<div class="noctis-appearance">
    ${Ir(i.background_opacity, (s) => e("background_opacity", s), t)}
    <label>Flou d’arrière-plan
      <input type="range" min="0" max=${na} step="1" aria-label="Flou d’arrière-plan"
        aria-valuetext=${n === 0 ? "Désactivé" : `${n} px`} .value=${G(String(n))}
        @input=${(s) => e("background_blur", s.currentTarget.valueAsNumber)}>
      <output>${n === 0 ? "Désactivé" : `${n} px`}</output>
    </label>
  </div>`;
}
function O(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function C(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function Zt(i, e) {
  const t = C(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function xi(i, e) {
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
function W(i) {
  if (!O(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const sa = {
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
function aa(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}
function ns(i, e) {
  const t = C(i?.entities, e.entity_id), n = t?.area_id ?? C(i?.devices, t?.device_id)?.area_id, s = C(i?.areas, n)?.name;
  return /(?:^|[^a-z])(?:exterieur|outdoor|dehors|outside|jardin|terrasse)(?:$|[^a-z])/.test(
    aa(`${s ?? ""} ${e.entity_id} ${e.attributes.friendly_name ?? ""}`)
  );
}
function Pr(i) {
  const e = i.attributes.options;
  return Array.isArray(e) && ["green", "yellow", "orange", "red"].every((t) => e.includes(t)) || Object.keys(i.attributes).some((t) => /^(?:vent violent|pluie.inondation|vagues.submersion|neige.verglas)$/.test(aa(t)));
}
function Dr(i, e, t) {
  const n = sa[i];
  if (!e.entity_id.startsWith(`${n.domain}.`)) return !1;
  const s = C(t?.entities, e.entity_id);
  return s?.hidden ? !1 : i === "rain" ? Object.hasOwn(e.attributes, "forecast_time_ref") || Object.hasOwn(e.attributes, "1_hour_forecast") || e.entity_id.endsWith("_next_rain") || s?.translation_key === "next_rain" : i === "vigilance" ? Pr(e) || s?.translation_key === "weather_alert" : "device_class" in n && n.device_class !== (e.attributes.device_class ?? s?.device_class) || "device_class" in n && (s?.entity_category || !s && !e.attributes.friendly_name) ? !1 : i === "outdoor" ? ns(t, e) : i === "temperature" || i === "humidity" ? !ns(t, e) : !0;
}
function ra(i, e) {
  return Object.values(i?.states ?? {}).flatMap((t) => t && Dr(e, t, i) ? [t.entity_id] : []);
}
function Zi(i) {
  return typeof i == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(i.trim()) ? i.trim() : void 0;
}
function Cn(i, e, t, n) {
  const s = Zi(e[t]);
  if (s || e.automatic_sources === !1) return s;
  const r = ra(i, n);
  return r.length === 1 ? r[0] : void 0;
}
function Ji(i, e, t, n, s, r, a) {
  const o = sa[n], c = Zi(e[t]), l = Cn(i, e, t, n), u = ra(i, n), d = [o.domain], h = ["outdoor", "temperature", "humidity", "power"].includes(n) ? [...d, "number", "input_number"] : [...d];
  c && h.push(c.split(".")[0]);
  const m = r ? { filter: [{ domain: [...new Set(h)] }] } : i?.states ? { include_entities: [.../* @__PURE__ */ new Set([...u, ...c ? [c] : []])] } : { filter: [o] };
  return p`<ha-selector data-field=${t} .hass=${i} .label=${s} .value=${c}
    .selector=${{ entity: m }} @value-changed=${(y) => {
    y.stopPropagation(), a(Zi(y.detail.value));
  }}></ha-selector>
    ${!c && l ? p`<small data-auto-source=${t}>Détecté automatiquement ·
      ${C(i?.states, l)?.attributes.friendly_name ?? l}</small>` : g}`;
}
function oa(i, e, t, n) {
  return p`<label class="source-option"><input type="checkbox" .checked=${i.automatic_sources !== !1}
      @change=${(s) => t(s.currentTarget.checked)}> Détecter automatiquement les sources</label>
    <label class="source-option"><input type="checkbox" .checked=${e}
      @change=${(s) => n(s.currentTarget.checked)}> Afficher les sources atypiques</label>`;
}
const ss = /* @__PURE__ */ new WeakMap();
function jr(i) {
  return i !== void 0 && typeof i.subscribeMessage == "function";
}
function Rr(i, e, t, n) {
  let s = ss.get(i);
  s || (s = /* @__PURE__ */ new Map(), ss.set(i, s));
  const r = `${t}:${e}`;
  let a = s.get(r);
  if (!a) {
    let o = function(w) {
      u && (v.forecast = w, c.forEach((f) => f(w)));
    };
    const c = /* @__PURE__ */ new Set();
    let l, u = !0, d = !1;
    async function h(w) {
      try {
        await w?.();
      } catch {
      }
    }
    const m = () => o(void 0), y = () => {
      d && x();
    }, v = { listeners: c, close: () => {
      u = !1, c.clear(), i.removeEventListener?.("ready", y), i.removeEventListener?.("disconnected", m), h(l);
    } };
    async function x() {
      d = !1;
      try {
        const w = await i.subscribeMessage((f) => {
          O(f) && f.type === t && o(Array.isArray(f.forecast) ? f.forecast : void 0);
        }, { type: "weather/subscribe_forecast", entity_id: e, forecast_type: t });
        u ? l = w : await h(w);
      } catch {
        d = !0, o(void 0);
      }
    }
    i.addEventListener?.("ready", y), i.addEventListener?.("disconnected", m), s.set(r, v), a = v, x();
  }
  return a.listeners.add(n), n(a.forecast), () => {
    a.listeners.delete(n), !a.listeners.size && s.get(r) === a && (s.delete(r), a.close());
  };
}
const Fr = "M6 17a4 4 0 0 1-.7-8A5.2 5.2 0 0 1 15 8a4.5 4.5 0 1 1 2.5 9Z", as = "M7 17a3 3 0 0 1 0-6 4.5 4.5 0 0 1 8-1 3.6 3.6 0 1 1 1.5 7Z", mt = "M5 14a4 4 0 0 1 .5-8A5 5 0 0 1 15 5a4.5 4.5 0 0 1 3 9", Lr = "M20 15.5A8.6 8.6 0 0 1 8.5 4 8.8 8.8 0 1 0 20 15.5Z", Hr = "M12 13l-4 5h4l-1 4 5-6h-4Z", Ur = "M2 8c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 16c3-4 5 4 8 0s5 4 8 0 4 0 4 0", rs = {
  sunny: "M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8Zm0-6v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.5 1.5m11.2 11.2 1.5 1.5M4.9 19.1l1.5-1.5M17.6 6.4l1.5-1.5",
  partlycloudy: as + "M4 10a3.5 3.5 0 0 1 5.5-4M7 1.5v2M2 4l1.5 1.5M1 8h1.5M11 4l1.5-1.5",
  cloudy: Fr,
  rainy: mt + "M7 16l-2 4M12 16l-2 4M17 16l-2 4",
  lightning: mt + Hr,
  snowy: mt + "M7 17v4m-2-2h4m8-3v4m-2-2h4m-7 2v3m-1.5-1.5h3",
  fog: mt + "M3 16h18M4 19h16M8 22h8",
  "clear-night": Lr,
  "cloudy-night": as + "M8 4C8 6 9 7 11 8M8 4C5 4 3 7 4 10",
  wind: "M2 8h13a2.5 2.5 0 1 0-2.5-2.5M2 12h18a2 2 0 1 1-2 2M2 16h9a2 2 0 1 1-2 2",
  "rain-wind": mt + "M7 16l-2 3M12 16l-2 3M17 16l-2 3M21 19l-2 2",
  flood: "m5 10 7-6 7 6m-2-1v6m-10 0V9m3 6v-4h4v4M3 17q2-2 4 0t4 0 4 0 4 0 3 0m-19 3q2-2 4 0t4 0 4 0 4 0 3 0",
  cold: "M12 2v20M3.3 7l17.4 10M3.3 17l17.4-10M9 4l3 3 3-3m-6 16 3-3 3 3m-11-8 4-1-1-4m13 5-4 1 1 4m-13-5 4 1-1 4m13-5-4-1 1-4",
  waves: Ur,
  "vigilance-clear": "M12 2c3 2 6 3 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5c2 0 5-1 8-3Zm-4 10 3 3 5-6",
  vigilance: "M10.7 4.1a1.5 1.5 0 0 1 2.6 0l8 14a1.5 1.5 0 0 1-1.3 2.2H4a1.5 1.5 0 0 1-1.3-2.2ZM12 9v4m0 3h.01"
};
function ft(i, e) {
  const t = i ? rs[i] ?? rs[i.replace(/-night$/, "")] : void 0;
  return t ? e ? et`<svg viewBox="0 0 24 24" role="img" aria-label=${e}><path d=${t} /></svg>` : et`<svg viewBox="0 0 24 24" aria-hidden="true"><path d=${t} /></svg>` : et`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12h8" /></svg>`;
}
const Qt = {
  green: "Vigilance verte",
  yellow: "Vigilance jaune",
  orange: "Vigilance orange",
  red: "Vigilance rouge"
}, ei = { green: 1, yellow: 2, orange: 3, red: 4 };
function ti(i) {
  return i.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim().replace(/[^a-z0-9]+/g, " ").trim();
}
function Ct(i) {
  if (typeof i != "string" && typeof i != "number") return;
  switch (ti(String(i)).replace(/^(?:niveau(?: de)? )?(?:vigilance |alerte )?/, "")) {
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
const ca = [
  { icon: "wind", label: "Vent violent", names: ["vent violent", "vent"] },
  { icon: "rain-wind", label: "Pluie-inondation", names: ["pluie inondation", "pluie"] },
  { icon: "lightning", label: "Orages", names: ["orages", "orage"] },
  { icon: "flood", label: "Inondation", names: ["inondation", "inondations", "crues"] },
  { icon: "snowy", label: "Neige-verglas", names: ["neige verglas", "neige"] },
  { icon: "cold", label: "Grand-froid", names: ["grand froid"] },
  { icon: "waves", label: "Vagues-submersion", names: ["vagues submersion", "vague submersion", "vagues-submersion marine"] }
];
function Wr(i) {
  const e = new Map(Object.entries(i ?? {}).map(([t, n]) => [ti(t), n]));
  return ca.map(({ names: t }) => t.map((n) => Ct(e.get(ti(n)))).find((n) => n !== void 0));
}
const _i = {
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
function la(i) {
  return typeof i == "string" && Object.hasOwn(_i, i);
}
const Br = ["sunny", "partlycloudy", "cloudy", "rainy", "lightning", "snowy", "fog"];
function Vr(i) {
  return i === "clear-night" ? "sunny" : i.replace(/-night$/, "");
}
function Gr(i, e, t) {
  return t !== void 0 && t >= -90 && t <= 90 ? 0.44 + Math.max(0, Math.min(1, (t + 16) / 30)) * 0.56 : e === "below_horizon" || i?.endsWith("-night") ? 0.48 : e === "above_horizon" ? 1 : 0.88;
}
const os = {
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
}, Zr = {
  sunny: "clear-night",
  partlycloudy: "cloudy-night",
  cloudy: "cloudy-night",
  rainy: "rainy-night",
  lightning: "lightning-night",
  snowy: "snowy-night",
  fog: "fog-night"
};
function cs(i, e = !1) {
  if (typeof i != "string" || !Object.hasOwn(os, i)) return;
  const { scene: t, name: n } = os[i];
  return {
    scene: e && Zr[t] || t,
    family: Vr(t),
    name: e && i === "sunny" ? _i["clear-night"] : n
  };
}
function Ki(i) {
  if (typeof i != "string") return;
  const e = /^(\d{4})-(\d{2})-(\d{2})T(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/i.exec(i);
  if (!e) return;
  const t = Date.parse(i), [, n, s, r] = e, a = Date.parse(`${n}-${s}-${r}T00:00:00Z`);
  if (!(!Number.isFinite(t) || !Number.isFinite(a) || new Date(a).getUTCDate() !== Number(r)))
    return t;
}
function ze(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
const ls = {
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
function Jr(i, e) {
  const t = ze(i);
  if (t === void 0 || typeof e != "string") return;
  const n = e.trim(), s = Object.hasOwn(ls, n) ? t * ls[n] : void 0;
  return Number.isFinite(s) ? s : void 0;
}
function ds(i) {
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
function Kr(i, e, t, n) {
  const s = n.format(t), r = /* @__PURE__ */ new Set();
  return (i ?? []).flatMap((o) => {
    if (!O(o)) return [];
    const c = Ki(o.datetime);
    return c === void 0 ? [] : [{ timestamp: c, item: o }];
  }).sort((o, c) => o.timestamp - c.timestamp).filter(({ timestamp: o }) => {
    const c = e === "daily" ? n.format(o) : o;
    return (e === "daily" ? String(c) < s : o < t) || r.has(c) ? !1 : (r.add(c), !0);
  }).slice(0, e === "daily" ? 7 : 5);
}
const us = 6e4, gt = 60, hs = [0, 5, 10, 15, 20, 25, 35, 45, 55], Ti = { 0: "Temps sec", 1: "Pluie faible", 2: "Pluie modérée", 3: "Pluie forte" };
function Yr(i) {
  if (typeof i == "string")
    switch (ti(i)) {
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
function Xr(i, e, t) {
  const n = (_) => ({ status: _, intervals: [{ start: 0, end: gt }] });
  if (i === void 0 || i === "unavailable") return n("unavailable");
  const s = Ki(i), r = s === void 0 ? -1 : (s - t) / us, a = r >= 0 && r < gt ? { minutes: Math.ceil(r) } : void 0, o = () => a ? { ...n("partial"), next: a } : n("unavailable");
  if (!O(e)) return o();
  const c = Ki(e.forecast_time_ref);
  if (c === void 0) return o();
  const l = (t - c) / us;
  if (l < -10) return o();
  if (l >= gt) return n("expired");
  const u = e["1_hour_forecast"];
  if (!O(u)) return o();
  const d = /* @__PURE__ */ new Map();
  for (const [_, $] of Object.entries(u)) {
    const k = /^(\d{1,2})\s+min$/.exec(_.trim());
    k && Number(k[1]) < gt && d.set(Number(k[1]), Yr($));
  }
  const h = [...d.keys()].sort((_, $) => _ - $), m = h.every((_) => hs.includes(_)) ? hs : [.../* @__PURE__ */ new Set([0, ...h])], y = m.flatMap((_, $) => {
    const k = m[$ + 1] ?? gt, M = d.get(_);
    return M === void 0 || k - _ <= 10 ? [{ start: _, end: k, level: M }] : [{ start: _, end: _ + 10, level: M }, { start: _ + 10, end: k }];
  }), b = y.filter((_) => _.end > l), v = b.some((_) => _.level !== void 0), x = b.some((_) => _.level === void 0), w = b.find((_) => _.level !== void 0 && _.level > 0), f = w?.level ? { level: w.level, minutes: Math.max(0, Math.ceil(w.start - l)) } : x ? a : void 0;
  return {
    status: x ? v || f ? "partial" : "unavailable" : f ? "rain" : "dry",
    intervals: y,
    reference: c,
    elapsed: l,
    next: f
  };
}
const Qr = ee`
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
`, Be = 6e4, eo = [10, 20, 30, 40, 50], to = { daily: 1, hourly: 2 }, Ft = (i) => `${100 * i / 60}%`, io = [...Vi.today, ...Vi.rain];
function ps(i) {
  const e = `noctis-weather-${i}.webp`;
  return new URL(e, import.meta.url).href;
}
function ms(i, e) {
  const t = i?.attributes[e];
  return typeof t == "string" && t.trim() ? t.trim() : void 0;
}
class En extends ue {
  static styles = Qr;
  static getConfigElement() {
    return document.createElement(Bi);
  }
  config = {};
  homeAssistant;
  formats = ds();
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
    t !== this.localeKey && (this.formats = ds(e), this.localeKey = t), this.syncForecast(), this.requestUpdate();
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
    const e = this.kind === "rain" ? this.source("rain_entity")?.attributes.forecast_time_ref : void 0, t = typeof e == "string" ? Date.parse(e) : 0, n = Number.isFinite(t) ? t % Be : 0;
    this.timer = window.setTimeout(this.refresh, Be - (Date.now() - n) % Be);
  };
  get testMode() {
    return this.kind === "today" && this.config.weather_test === !0;
  }
  source(e) {
    const t = io.find((n) => n.field === e)?.role;
    return t ? C(this.homeAssistant?.states, Cn(this.homeAssistant, this.config, e, t)) : void 0;
  }
  clearForecast() {
    this.subscription?.release(), this.subscription = void 0, this.forecast = void 0;
  }
  syncForecast() {
    if (!this.isConnected || this.kind === "rain") return;
    const e = this.kind === "today" ? "hourly" : "daily", t = this.source("weather_entity"), n = this.homeAssistant?.connection, s = ze(t?.attributes.supported_features) ?? 0;
    if (this.testMode || !t || !(s & to[e]) || !jr(n)) {
      this.clearForecast();
      return;
    }
    if (this.subscription?.connection === n && this.subscription.entity === t.entity_id || (this.clearForecast(), this.homeAssistant?.connected === !1)) return;
    const r = Rr(n, t.entity_id, e, (a) => {
      this.forecast = a, this.requestUpdate();
    });
    this.subscription = { entity: t.entity_id, connection: n, release: r };
  }
  action(e, t, n, s, r) {
    return n ? p`<button type="button" class=${t} aria-label=${Ie(s)}
      title=${Ie(s)} data-level=${Ie(r)} @click=${() => Fe(this, n.entity_id)}>${e}</button>` : p`<span class=${t} title=${Ie(s)} data-level=${Ie(r)}>${e}</span>`;
  }
  heading(e, t, n) {
    return p`<h2>${this.action(
      p`${t ? ft(t) : g}
      <span>${e}</span>`,
      "heading",
      n
    )}</h2>`;
  }
  reading(e, t, n, s, r) {
    const a = t === void 0 ? "—" : this.formats.number.format(t), o = t === void 0 ? "Indisponible" : `${a} ${n ?? ""}`.trim(), c = p`<strong class="reading-value"><span>${a}</span>
      ${t !== void 0 && n ? p`<span class="reading-unit">${n}</span>` : g}</strong>`, l = p`<small>${e}</small>`;
    return this.action(
      s === "provider-reading" ? p`${l}${c}` : p`${c}${l}`,
      s,
      r,
      `${e} · ${o}`
    );
  }
  compactTemperature(e, t) {
    const n = ze(e);
    if (n === void 0) return "—";
    const s = !t || t.startsWith("°") ? "°" : t;
    return `${this.formats.number.format(n)}${s}`;
  }
  forecastStrip(e, t, n, s) {
    const r = e === "daily", a = r ? this.formats.weekday : this.formats.hour, o = r ? "Prévisions journalières" : "Prévisions horaires", c = !r || this.config.show_condition !== !1, l = !r || this.config.show_high !== !1, u = r && this.config.show_low !== !1, d = W(t) && this.homeAssistant?.connected !== !1 ? this.forecast : void 0, h = [
      { condition: "rainy", temperature: 12.7 },
      { condition: "rainy", temperature: 12.8 },
      { condition: "cloudy", temperature: 12.5 },
      { condition: "rainy", temperature: 12.1 },
      { condition: "partlycloudy", temperature: 11.6 }
    ].map((y, b) => ({ ...y, datetime: new Date((Math.floor(s / (60 * Be)) + b + 1) * 60 * Be).toISOString() })), m = Kr(this.testMode ? h : d, e, s, this.formats.dateKey).slice(0, r ? cr(this.config.forecast_days) : 5);
    return m.length ? p`<ol class=${r ? "days" : "hours"} aria-label=${o} style=${H({
      "--forecast-count": String(r ? m.length : 5)
    })}>
      ${m.map(({ timestamp: y, item: b }) => {
      const v = cs(b.condition, b.is_daytime === !1), x = a.format(y), w = this.compactTemperature(b.temperature, n), f = this.compactTemperature(b.templow, n), _ = r ? this.formats.date.format(y) : x, $ = ze(b.temperature), k = ze(b.templow), M = [
        _,
        c ? v?.name : void 0,
        l && $ !== void 0 ? `${r ? "Maximum " : ""}${this.formats.number.format($)} ${n ?? ""}`.trim() : void 0,
        u && k !== void 0 ? `Minimum ${this.formats.number.format(k)} ${n ?? ""}`.trim() : void 0
      ].filter(Boolean).join(" · ");
      return p`<li>${this.action(
        p`<time datetime=${String(b.datetime)}>${x}</time>
          ${c ? ft(v?.scene, v?.name) : g}
          ${l ? p`<strong class="forecast-high">${w}</strong>` : g}
          ${u ? p`<small class="forecast-low">${f}</small>` : g}`,
        "forecast-cell",
        this.testMode ? void 0 : t,
        M
      )}</li>`;
    })}
    </ol>` : p`<p class="status">${o} indisponibles</p>`;
  }
  vigilance(e) {
    const t = this.config.test_vigilance, n = this.testMode ? t === "missing" ? void 0 : Ct(t) ?? "orange" : Ct(e?.state), s = ["green", "yellow", n, "green", "yellow", void 0, "green"], r = this.testMode ? s.map((c) => c && n && ei[c] <= ei[n] ? c : n && c ? n : void 0) : Wr(e?.state === "unavailable" ? void 0 : e?.attributes), a = n ? Qt[n] : "Vigilance indisponible", o = (c) => c ? Qt[c].split(" ")[1] : "niveau indisponible";
    return p`<div class="vigilance">
      ${this.action(
      p`${ft(n === "green" ? "vigilance-clear" : "vigilance")}<span>${a}</span>`,
      "vigilance-status",
      e,
      void 0,
      n
    )}
      <ul class="phenomena" aria-label="Phénomènes de vigilance">
        ${ca.map(({ icon: c, label: l }, u) => {
      const d = r[u];
      return p`<li>${this.action(
        p`${ft(c, e ? void 0 : l)}`,
        "phenomenon",
        e,
        `${l} · ${o(d)}`,
        d ?? "missing"
      )}</li>`;
    })}
      </ul>
    </div>`;
  }
  renderToday(e, t, n, s, r) {
    const a = this.testMode ? void 0 : this.source("outdoor_temperature_entity"), o = W(e) ? e?.attributes : void 0, c = this.testMode ? 1027.4 : Jr(o?.pressure, o?.pressure_unit), l = this.testMode && t ? _i[t] : n ?? "Conditions indisponibles";
    return p`
      <header class="today-current">
        <div class="today-group" ?data-missing-condition=${t === void 0}>
          ${this.action(p`${ft(t)}<strong>${l}</strong>`, "condition", e)}
        </div>
        <div class="today-group today-temperatures">
          ${this.reading(
      "Capteur extérieur",
      this.testMode ? 12.4 : ze(W(a)),
      this.testMode ? "°C" : ms(a, "unit_of_measurement"),
      "outdoor-reading",
      a
    )}
          ${this.reading(
      "Météo-France",
      this.testMode ? 12.2 : ze(o?.temperature),
      this.testMode || s === "°C" ? "°" : s,
      "provider-reading",
      e
    )}
        </div>
        <div class="today-group">
          ${this.reading("Pression", c, "hPa", "pressure", e)}
        </div>
      </header>
      ${this.testMode ? p`<span class="test">Mode test</span>` : g}
      ${this.forecastStrip("hourly", e, s ?? (this.testMode ? "°C" : void 0), r)}
      ${this.vigilance(this.testMode ? void 0 : this.source("vigilance_entity"))}
    `;
  }
  renderRain(e, t) {
    const n = this.source("rain_entity"), s = Xr(n?.state, n?.attributes, t), r = s.next, a = {
      dry: "Temps sec",
      rain: "",
      expired: "Prévision périmée",
      partial: "Prévision incomplète",
      unavailable: "Prévision indisponible"
    }[s.status], o = r && `${r.level ? Ti[r.level] : "Pluie prévue"}${r.minutes ? ` dans ${r.minutes} min` : " maintenant"}`, c = s.intervals.map(({ start: h, end: m, level: y }) => `${h}–${m} min : ${y === void 0 ? "données manquantes" : Ti[y]}`).join(", "), l = s.elapsed !== void 0 && s.elapsed >= 0 ? Ft(s.elapsed) : void 0, u = s.reference, d = (h, m, y) => {
      if (y === void 0) return p`<span class=${m} aria-label=${`${h} indisponible`}>—</span>`;
      const b = this.formats.hour.format(y);
      return p`<time class=${m} datetime=${new Date(y).toISOString()} aria-label=${`${h} ${b}`}>${b}</time>`;
    };
    return p`
      <header>${this.heading(e, "rainy", n)}</header>
      <div class="rain-window">
        ${d("Début de la prévision", "rain-start", u)}
        <p class="rain-note" aria-live="polite">${o || a}
          ${o && a ? p`<small> · ${a}</small>` : g}
        </p>
        ${d("Fin de la prévision", "rain-end", u === void 0 ? void 0 : u + 60 * Be)}
      </div>
      <div class="rain-track" role="img" aria-label=${c}>
        ${s.intervals.map(({ start: h, end: m, level: y }) => p`<span class="rain-segment"
          data-start=${h} data-end=${m} data-level=${y ?? "missing"}
          title=${`${h}–${m} min · ${y === void 0 ? "Données manquantes" : Ti[y]}`}
          style=${H({ "--start": Ft(h), "--end": Ft(m) })}></span>`)}
        ${l ? p`<span class="rain-now" title="Maintenant" style=${H({ "--now": l })}></span>` : g}
      </div>
      ${this.config.show_rain_ticks === !1 ? g : p`
        <div class="rain-ticks" aria-hidden="true">${eo.map((h) => p`<time datetime=${`PT${h}M`}
          style=${H({ "--start": Ft(h) })}>${h}</time>`)}</div>`}
    `;
  }
  render() {
    const { title: e } = xe[this.kind], t = Date.now(), n = this.testMode || this.kind === "rain" ? void 0 : this.source("weather_entity"), s = this.testMode || this.kind === "rain" ? void 0 : this.source("sun_entity"), r = W(s), a = r ? ze(s?.attributes.elevation) : void 0, o = cs(W(n), r === "below_horizon"), c = this.testMode ? la(this.config.test_scene) ? this.config.test_scene : "rainy" : o?.scene, l = ms(n, "temperature_unit") ?? this.homeAssistant?.config?.unit_system?.temperature;
    if (this.kind === "today") return p`
      <ha-card class="today" data-scene=${Ie(c)} data-background="none"
        data-light-text=${this.homeAssistant?.themes?.darkMode !== !1}>
        <div class="content" role="group" aria-label=${e}>${this.renderToday(n, c, o?.name, l, t)}</div>
      </ha-card>`;
    const u = this.kind === "rain" ? this.renderRain(e, t) : p`
      ${this.heading(e, void 0, n)}
      ${this.forecastStrip("daily", n, l, t)}
    `, d = lt(this.config.background_opacity) ?? 100, h = $i(this.config.background_blur), m = or(this.config.weather_background), y = m === "illustrated";
    return p`<ha-card class=${this.kind} data-scene=${Ie(c)} data-background=${m}
      data-light-text=${y && d >= 64 || this.homeAssistant?.themes?.darkMode !== !1}
      style=${H({
      "--weather-opacity": String(d / 100),
      "--weather-blur": h ? `${h}px` : void 0,
      "--weather-light": String(this.kind === "rain" ? 1 : Gr(c, r, a))
    })}>
      ${h ? p`<div class="weather-filter" aria-hidden="true"></div>` : g}
      ${m === "none" ? g : p`<div class="weather-backdrop" aria-hidden="true">
        ${y ? p`<div class="weather-art">${this.kind === "rain" ? p`<img alt="" src=${ps("rain-leaves")} data-active>` : Br.map((b) => p`<img alt="" decoding="async" src=${ps(b)} ?data-active=${b === o?.family}>`)}</div>
          <div class="weather-veil"></div>` : g}
      </div>`}
      <div class="content" role="group" aria-label=${e}>${u}</div>
    </ha-card>`;
  }
}
class no extends En {
  kind = "today";
  static getStubConfig() {
    return { type: `custom:${xe.today.tag}` };
  }
}
class so extends En {
  kind = "rain";
  static getStubConfig() {
    return { type: `custom:${xe.rain.tag}` };
  }
}
class ao extends En {
  kind = "week";
  static getStubConfig() {
    return { type: `custom:${xe.week.tag}` };
  }
}
function ki({ sources: i, display: e, appearance: t, advanced: n }) {
  return p`<div class="fields noctis-editor">
    <details class="noctis-section sources" open><summary>Sources</summary><fieldset>${i}</fieldset></details>
    ${e ? p`<details class="noctis-section display"><summary>À afficher</summary><fieldset>${e}</fieldset></details>` : g}
    ${t ? p`<details class="noctis-section appearance"><summary>Apparence</summary><fieldset>${t}</fieldset></details>` : g}
    <details class="noctis-section advanced"><summary>Avancé</summary><fieldset>${n}</fieldset></details>
  </div>`;
}
const Ai = ee`
  .noctis-editor { display: grid; gap: 8px; }
  .noctis-editor > details { border: 1px solid var(--divider-color, #64748b); border-radius: 10px; min-inline-size: 0; }
  .noctis-editor > details > summary { cursor: pointer; font-weight: 600; padding: 12px; }
  .noctis-editor > details > fieldset { display: grid; gap: 8px; padding: 0 12px 12px; border: 0; margin: 0; min-inline-size: 0; }
  .noctis-appearance { display: grid; gap: 6px; }
  .noctis-appearance label { display: grid; grid-template-columns: minmax(0, 1fr) max-content; column-gap: 8px; }
  .noctis-appearance input { grid-column: 1; grid-row: 2; min-inline-size: 0; width: 100%; }
  .noctis-appearance output { grid-column: 2; grid-row: 2; align-self: center; font-variant-numeric: tabular-nums; }
  .noctis-appearance button { justify-self: start; }
`, ro = {
  weather_entity: "weather",
  outdoor_temperature_entity: "outdoor",
  sun_entity: "sun",
  vigilance_entity: "vigilance",
  rain_entity: "rain"
}, oo = { illustrated: "Illustré", solid: "Uni", none: "Sans fond" }, co = { show_condition: "Pictogrammes", show_high: "Températures maximales", show_low: "Températures minimales" };
class lo extends ue {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [Ai, ee`
    label { display: grid; gap: 4px; }
    label.check, label.source-option { display: flex; align-items: baseline; gap: 8px; }
    select { font: inherit; color: var(--primary-text-color); background: var(--card-background-color); padding: 6px; }
  `];
  atypical = !1;
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, xi(this, n);
  }
  checkbox(e, t, n) {
    return p`<label class="check"><input type="checkbox" data-field=${e} .checked=${n}
      @change=${(s) => this.updateConfig(e, s.currentTarget.checked)}>${t}</label>`;
  }
  render() {
    const e = this.config, t = e && Object.keys(xe).find((a) => e.type === `custom:${xe[a].tag}`);
    if (!e || !t) return g;
    const n = typeof e.forecast_days == "number" && e.forecast_days >= 1 && e.forecast_days <= 7 ? Math.trunc(e.forecast_days) : 7, s = la(e.test_scene) ? e.test_scene : "rainy", r = Ct(e.test_vigilance) ?? (e.test_vigilance === "missing" ? "missing" : "orange");
    return ki({
      sources: p`${Vi[t].map(({ field: a, label: o }) => Ji(
        this.hass,
        e,
        a,
        ro[a],
        o,
        this.atypical,
        (c) => this.updateConfig(a, c)
      ))}`,
      display: t === "week" ? p`
        <label>Nombre de jours <select data-field="forecast_days" @change=${(a) => this.updateConfig("forecast_days", Number(a.currentTarget.value))}>
          ${[1, 2, 3, 4, 5, 6, 7].map((a) => p`<option value=${a} ?selected=${a === n}>${a}</option>`)}
        </select></label>
        ${Object.entries(co).map(([a, o]) => this.checkbox(a, o, e[a] !== !1))}
      ` : t === "today" ? void 0 : this.checkbox("show_rain_ticks", "Afficher les repères en minutes", e.show_rain_ticks !== !1),
      appearance: t === "today" ? void 0 : p`
        <label>Fond <select data-field="weather_background" @change=${(a) => this.updateConfig("weather_background", a.currentTarget.value)}>
          ${Object.entries(oo).map(([a, o]) => p`<option value=${a}
            ?selected=${a === (e.weather_background ?? "illustrated")}>${o}</option>`)}
        </select></label>
        ${wi(e, (a, o) => this.updateConfig(a, o))}
      `,
      advanced: p`
        ${oa(
        e,
        this.atypical,
        (a) => this.updateConfig("automatic_sources", a),
        (a) => {
          this.atypical = a, this.requestUpdate();
        }
      )}
        ${t === "today" ? this.checkbox("weather_test", "Mode de test temporaire (données fictives)", e.weather_test === !0) : g}
        ${t === "today" && e.weather_test === !0 ? p`
          <label>Condition météo de test <select data-field="test_scene" @change=${(a) => this.updateConfig("test_scene", a.currentTarget.value)}>
            ${Object.entries(_i).map(([a, o]) => p`<option value=${a} ?selected=${a === s}>${o}</option>`)}
          </select></label>
          <label>Vigilance de test <select data-field="test_vigilance" @change=${(a) => this.updateConfig("test_vigilance", a.currentTarget.value)}>
            ${Object.entries({ ...Qt, missing: "Indisponible" }).map(([a, o]) => p`<option value=${a}
              ?selected=${a === r}>${o}</option>`)}
          </select></label>
        ` : g}
      `
    });
  }
}
const rt = "noctis-header-card", Yi = "noctis-header-card-editor";
function Xi(i) {
  return i === "yellow" ? "yellow" : "orange";
}
function uo(i, e) {
  const t = ii(e, i, "weather_alert_entity", "vigilance"), n = W(C(e?.states, t)), s = Ct(n), r = Xi(i.weather_alert_threshold);
  if (!(!t || !s || ei[s] < ei[r]))
    return { entity: t, level: s, message: Qt[s], icon: "mdi:alert-outline" };
}
const ho = [
  { key: "temperature_entity", label: "Température intérieure", role: "temperature" },
  { key: "humidity_entity", label: "Humidité intérieure", role: "humidity" },
  { key: "power_entity", label: "Puissance électrique", role: "power" },
  { key: "alarm_entity", label: "Alarme Somfy", role: "alarm" }
];
function ii(i, e, t, n) {
  return Cn(i, { ...e, automatic_sources: e.automatic_sources === !0 }, t, n);
}
const po = {
  state: "État égal à",
  state_not: "État différent de",
  above: "Valeur supérieure à",
  below: "Valeur inférieure à"
};
function ni(i) {
  if (typeof i != "number" && (typeof i != "string" || !i.trim())) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Qi(i) {
  return typeof i == "string" && /^[a-z0-9_-]+:[a-z0-9_-]+$/i.test(i) ? i : void 0;
}
function mo(i, e) {
  const t = `${e ?? ""} ${i}`;
  return /courrier|mailbox|(?:^|_)mail(?:_|\s)|lettre/i.test(t) ? "mdi:mailbox-outline" : /lave.linge|s.che.linge|buanderie|washer|dryer|lessive/i.test(t) ? "mdi:washing-machine" : /portail|gate/i.test(t) ? "mdi:gate" : /imprimante|printer/i.test(t) ? "mdi:printer-outline" : "mdi:bell-outline";
}
function Tn(i) {
  const e = O(i) ? i : {}, t = e.entity_id ?? e.entity, n = Array.isArray(t) && t.length === 1 ? t[0] : t, s = typeof n == "string" && n.trim() || void 0;
  if (e.condition === "numeric_state") {
    const o = Object.hasOwn(e, "above") ? "above" : "below", c = e[o];
    return { entity: s, operator: o, value: typeof c == "number" || typeof c == "string" ? String(c) : "" };
  }
  const r = Object.hasOwn(e, "state_not") ? "state_not" : "state", a = e[r];
  return { entity: s, operator: r, value: typeof a == "string" ? a : "" };
}
function fo(i, e) {
  const t = i.condition;
  if (t !== "state" && t !== "numeric_state" || Object.hasOwn(i, "attribute") || (t === "state" ? ["state", "state_not"] : ["above", "below"]).filter((d) => Object.hasOwn(i, d)).length !== 1) return !1;
  const { entity: s, operator: r, value: a } = Tn(i);
  if (!a.trim()) return !1;
  const o = C(e?.states, s);
  if (r === "state") return o?.state === a;
  const c = W(o);
  if (c === void 0) return !1;
  if (r === "state_not") return c !== a;
  const l = ni(c), u = ni(a);
  return l === void 0 || u === void 0 ? !1 : r === "above" ? l > u : l < u;
}
function go(i, e) {
  return Array.isArray(i) ? i.flatMap((t) => {
    if (!O(t) || typeof t.message != "string" || !O(t.condition)) return [];
    const n = t.message.trim();
    return n && fo(t.condition, e) ? [{
      message: n,
      icon: Qi(t.icon) ?? mo(n, Tn(t.condition).entity)
    }] : [];
  }) : [];
}
function On(i, e, t, n) {
  const s = lt(t), r = $i(n);
  return p`
    <ha-card ?data-background-opacity=${s !== void 0} ?data-background-blur=${r > 0} style=${H({
    "--noctis-background-opacity": s === void 0 ? void 0 : `${s}%`,
    "--noctis-background-blur": r > 0 ? `${r}px` : void 0
  })}>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const Nn = ee`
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
`, si = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function Jt(i, e) {
  const t = i.profile ?? "custom", [, n, s] = si[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? s] : [n, s];
}
function Mi(i, e) {
  return i === "temperature" ? e ? ["#365a70", "#40624c", "#8b493b"] : ["#a6c1d5", "#a9c5a7", "#e2a594"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function da(i, e, t) {
  const n = Jt(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function bo(i, e, t, n, s) {
  const r = Number(t), a = da(i, e, n);
  if (!(!t.trim() || !Number.isFinite(r) || !a))
    return Mi(e, s)[r < a[0] - 1e-9 ? 0 : r > a[1] + 1e-9 ? 2 : 1];
}
function yo(i, e, t, n) {
  const s = da(i, e, t.unit);
  if (!s) return;
  const [r, a] = s.map((u, d) => u < t.lo - 1e-9 || !d && u <= t.lo + 1e-9 ? 1 : u > t.hi + 1e-9 || d && u >= t.hi - 1e-9 ? 0 : 0.5 - (u - t.middle) / t.range * 0.68), [o, c, l] = Mi(e, n);
  return [{ offset: a, color: l }, { offset: a, color: c }, { offset: r, color: c }, { offset: r, color: o }];
}
const ua = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, ha = { temperature: "#ffb54d", humidity: "#54baff" }, pa = { card: "Toute la carte", indicators: "Derrière les informations" }, ma = { overlay: "Superposées", split: "Haut et bas" };
function vo(i) {
  if (i !== void 0) {
    if (!O(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(ua, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(si, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(pa, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(ma, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function fa(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function ga(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function $o(i, e, t, n, s) {
  const r = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (u, d, h) => `${(Number(d) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [a, o] = r.slice(r.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: r, x: a, y: o };
  const c = s.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const u of r.match(/M[^M]+/g) ?? []) {
    c.setAttribute("d", u);
    const d = c.getTotalLength(), h = Math.min(120, Math.floor(d / 8));
    if (!h) {
      l.push(u);
      continue;
    }
    for (let m = 0; m < h; m++) {
      const y = c.getPointAtLength((m + 0.5) * d / h);
      l.push(ga(y.x, y.y, 1.35));
    }
  }
  return { trace: l.join(""), x: a, y: o };
}
function wo(i, e, t, n, s, r) {
  const a = n * 36e5, o = t - a, c = [];
  let l = [], u = -1 / 0;
  for (const v of i) {
    if (!O(v) || typeof v.lu != "number" || !Number.isFinite(v.lu)) return "";
    const x = v.lu * 1e3;
    if (x <= u || x > t + 1) return "";
    u = x;
    const w = typeof v.s == "string" && v.s.trim() ? Number(v.s) : NaN;
    if (!Number.isFinite(w) || !O(v.a) || v.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || c.push(l), x <= o && (l.length = 0), l.push([Math.max(o, x), w]);
  }
  l.length && l.at(-1)[1] === s && u < t && l.push([t, s]);
  const d = c.filter((v) => v.length > 1).slice(-48);
  if (!d.length) return "";
  let h = 1 / 0, m = -1 / 0;
  for (const v of d) for (const [, x] of v)
    h = Math.min(h, x), m = Math.max(m, x);
  const y = Math.max(m - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  r?.({ middle: (h + m) / 2, range: y, unit: e, lo: h, hi: m });
  const b = Math.floor(144 / d.length);
  return d.map((v) => {
    const x = Math.min(v.length, b), w = Array.from({ length: x }, ($, k) => {
      const [M, S] = v[Math.round(k * (v.length - 1) / (x - 1))], A = Math.round((M - o) / a * 1e4) / 10, z = Math.round(500 - (S - (h + m) / 2) / y * 680) / 10;
      return { x: A, y: z };
    }), f = ($) => {
      const k = w[$], M = w[$ + 1];
      return k && M && k.x < M.x ? (M.y - k.y) / (M.x - k.x) : 0;
    }, _ = ($) => {
      const k = f($ - 1), M = f($);
      return k * M > 0 ? Math.sign(k) * Math.min(Math.abs(k), Math.abs(M)) : 0;
    };
    return w.map(({ x: $, y: k }, M) => {
      if (!M) return `M${$} ${k}`;
      const S = w[M - 1], A = ($ - S.x) / 3;
      return `C${(S.x + A).toFixed(2)} ${(S.y + A * _(M - 1)).toFixed(2)} ${($ - A).toFixed(2)} ${(k - A * _(M)).toFixed(2)} ${$} ${k}`;
    }).join("");
  }).join("");
}
const Si = 6e4, xo = 120 * Si, ai = 5 * Si, ba = 5 * Si, en = 1440 * Si, fs = /* @__PURE__ */ new WeakMap();
function gs(i, e) {
  let t = fs.get(i);
  t || fs.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function Kt(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return O(e) && e.readyState === 1 ? e : void 0;
}
function bs(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), s = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(s <= i.gap)) {
    i.gap = s, i.reads.clear();
    for (const r of i.listeners) r();
  }
}
function _o(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let r = [];
  const a = Math.ceil(i.length / 2048);
  let o = !1, c = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const u = i[l];
    if (!O(u) || typeof u.lu != "number" || !Number.isFinite(u.lu)) return { points: [], baseline: [] };
    const d = u.lu * 1e3;
    if (d <= c || d > t + 1) return { points: [], baseline: [] };
    if (c = d, d <= n) continue;
    O(u.a) && u.a.unit_of_measurement === e && be(u.s) !== void 0 ? d <= t - ai ? r[0] = u : r.push(u) : (r = [], o = !0), (!l || l % a === 0 || l === i.length - 1) && (s.push(o ? { lu: u.lu } : u), o = !1);
  }
  return { points: s, baseline: r };
}
function ko(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: r } } = i, a = s.get(n), o = a && a.transport === e && a.gap === r && a.expires > Date.now() ? a : void 0, c = o?.end ?? Date.now(), l = i.hours || 2;
  if (o && (!o.started || o.hours >= l))
    return o.hours = Math.max(l, o.hours), o;
  let u = 1 / 0;
  const d = new Promise((m) => setTimeout(m, 0)).then(async () => {
    if (!h.readers || i.sensor.gap !== r || Kt(i.session) !== e)
      return s.get(n) === h && (o && o.expires > Date.now() ? s.set(n, o) : s.delete(n)), { points: [], baseline: [] };
    h.started = !0;
    const m = h.hours * 36e5, y = c - (o?.hours ?? 0) * 36e5, b = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(c - m).toISOString(),
      end_time: new Date(y).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), v = O(b) ? C(b, t) : void 0, x = _o(Array.isArray(v) ? v : [], n, y, r);
    if (!o) return x;
    const w = await o.entries;
    if (!w.points.length) {
      const k = x.points.filter((M) => O(M) && typeof M.lu == "number" && M.lu < y / 1e3);
      return k.length && k.push({ lu: y / 1e3 }), { points: k, baseline: [] };
    }
    const f = w.points[0], _ = O(f) && typeof f.lu == "number" ? f.lu : y / 1e3, $ = x.points.filter((k) => O(k) && typeof k.lu == "number" && k.lu < Math.min(_, y / 1e3));
    return _ * 1e3 > y + 1 && $.push({ lu: y / 1e3 }), { points: $.concat(w.points), baseline: w.baseline };
  }).catch(async () => o ? o.entries : { points: [], baseline: [], failed: !0 }).then((m) => (u = Date.now() + ba, h.started && setTimeout(() => {
    s.get(n) === h && s.delete(n);
  }, Math.max(0, h.expires - Date.now())), m)), h = {
    transport: e,
    gap: r,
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
function be(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Ao(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function ya(i, e, t, n = NaN) {
  const s = Number.isFinite(n) && n <= i && e === t;
  return i + (s ? en : xo);
}
function Mo(i, e, t, n, s) {
  let r, a = -1 / 0;
  for (const l of i) {
    if (!O(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const u = l.lu * 1e3;
    if (u > n || u <= a) return;
    a = u;
    const d = O(l.a) && l.a.unit_of_measurement === e ? be(l.s) : void 0;
    (d === void 0 || u <= n - ai) && (r = n <= ya(u, d, t, s) ? d : void 0);
  }
  if (r === void 0) return;
  const o = t - r, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(o) + 1e-8 < c ? "steady" : o > 0 ? "up" : "down";
}
class ri {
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
    const r = C(e?.states, t), a = r?.attributes.unit_of_measurement, o = this.source, c = e?.callWS, l = e?.connection ?? c, u = l && Kt(l), d = !!c && e?.connected !== !1 && !!u;
    if (o) {
      const h = C(e?.states, o.id), m = h?.attributes.unit_of_measurement, y = (d || h) && be(W(h)) === void 0, b = (d || typeof m == "string") && m !== o.unit;
      (y || b) && bs(o.sensor, y ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else l && t && r && be(W(r)) === void 0 && bs(gs(l, t), r.last_changed ?? r.last_updated);
    if (!t || !e || !l || !u || !d || typeof a != "string" || !a || be(W(r)) === void 0) {
      this.reset(), this.publish(void 0, t ? d ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (o?.id !== t || o.unit !== a || o.session !== l || o.transport !== u || o.hours !== n || o.trend !== s) {
      this.reset();
      const h = gs(l, t), m = { id: t, unit: a, session: l, transport: u, sensor: h, hass: e, hours: n, trend: s, onBreak: () => {
        m.batch = void 0, m.read = void 0, m.extended = !1, m.missed = !1, this.clearResult(!0);
      } };
      this.source = m, h.listeners.add(m.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(m);
    } else {
      const h = o.hass.states?.[t] !== r;
      if (o.hass = e, o.request?.gap !== o.sensor.gap) {
        const m = Date.parse(r?.last_updated ?? r?.last_changed ?? "");
        if (m > o.sensor.gap || !Number.isFinite(m) && h) {
          clearTimeout(this.timer), this.refresh(o);
          return;
        }
      }
      if (o.extended && o.read) {
        const m = Date.parse(r?.last_changed ?? r?.last_updated ?? "");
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
    const t = Kt(e.session);
    if (!t) return;
    const n = ko(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((r) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, r - Date.now())));
    });
    const s = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== Kt(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * ba) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = e.sensor.gap, r = e.hass.states?.[e.id], a = t.points.at(-1), o = Date.parse(r?.last_changed ?? r?.last_updated ?? ""), c = O(a) && typeof a.lu == "number" && o <= a.lu * 1e3 + 1 && be(a.s) === be(W(r));
    e.extended = c;
    const l = `${e.hours}:${c}:${s}:${e.unit}`;
    if (!n.paths.has(l)) {
      const h = s === -1 / 0 ? t.points : t.points.filter((b) => O(b) && typeof b.lu == "number" && b.lu * 1e3 > s);
      let m;
      const y = wo(
        h,
        e.unit,
        n.end,
        e.hours,
        c ? be(W(r)) : void 0,
        (b) => {
          m = b;
        }
      );
      n.paths.set(l, { path: y, scale: m });
    }
    const { path: u, scale: d } = n.paths.get(l);
    (u !== this.path || d !== this.scale) && (this.path = u, this.scale = d, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = C(e.hass.states, e.id), n = be(W(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, r = t?.last_updated ?? t?.last_changed, a = Date.parse(s ?? ""), o = Ao(s, a), c = Date.parse(r ?? ""), l = Date.now(), u = c < l - en, d = a > l || c > l || a > c || s !== void 0 && !Number.isFinite(a) || r !== void 0 && !Number.isFinite(c), h = e.sensor.gap, m = e.batch.baseline;
    let y = 0, b = m.length;
    for (; y < b; ) {
      const S = Math.floor((y + b) / 2), A = m[S];
      O(A) && typeof A.lu == "number" && A.lu * 1e3 <= l - ai ? y = S + 1 : b = S;
    }
    const v = m[y - 1], x = O(v) && typeof v.lu == "number" ? v.lu * 1e3 : -1 / 0, w = n !== void 0 && !u && !d && !(c <= h), f = !w || x <= h ? void 0 : Mo([v], e.unit, n, l, o);
    this.publish(f, f ? "" : u ? "Mesure périmée." : d ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const _ = m[y], $ = O(_) && typeof _.lu == "number" ? _.lu * 1e3 + ai : 1 / 0, k = f && n !== void 0 && O(v) ? Math.floor(ya(x, be(v.s), n, o)) + 1 : 1 / 0, M = Math.min($, k, Number.isFinite(c) ? c + en + 1 : 1 / 0);
    w && M > l && Number.isFinite(M) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(M - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const So = /* @__PURE__ */ new Map([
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
function zo(i, e) {
  const [t, n = "0"] = String(i).split("e");
  return +`${t}e${Number(n) + e}`;
}
function ys(i) {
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
function Co(i, e, t, n, s) {
  const r = C(i?.states, typeof e == "string" ? e : void 0), a = ni(W(r));
  if (a === void 0) return;
  const o = r?.attributes.unit_of_measurement, c = typeof o == "string" && o.trim() ? o.trim() : n, l = s ? So.get(c) : void 0, u = l ? zo(a, l) : a;
  return Number.isFinite(u) ? {
    value: (s ?? t).format(u),
    unit: l === void 0 ? c : "W"
  } : void 0;
}
const Eo = {
  night: { label: "Nuit", icon: "mdi:shield-moon-outline" },
  armed: { label: "Normale", icon: "mdi:shield-check-outline" },
  disarmed: { label: "Désactivée", icon: "mdi:shield-off-outline" },
  triggered: { label: "Déclenchée", icon: "mdi:shield-alert-outline" },
  pending: { label: "Transition", icon: "mdi:shield-sync-outline" },
  unavailable: { label: "Indisponible", icon: "mdi:shield-question-outline" }
};
function To(i, e) {
  const t = W(C(i?.states, typeof e == "string" ? e : void 0));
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
  return { status: n, ...Eo[n] };
}
const tn = "alarm_control_panel", Oo = 350, No = 550, qo = 10, Et = {
  none: { label: "Aucune action" },
  arm_night: { label: "Armer en mode nuit", state: "armed_night", feature: 4 },
  disarm: { label: "Désarmer", state: "disarmed", feature: 0 },
  arm_away: { label: "Armer en mode normal", state: "armed_away", feature: 2 },
  arm_home: { label: "Armer en mode présence", state: "armed_home", feature: 1 },
  arm_vacation: { label: "Armer en mode vacances", state: "armed_vacation", feature: 32 },
  arm_custom_bypass: { label: "Armer en mode personnalisé", state: "armed_custom_bypass", feature: 16 }
}, Tt = {
  tap: { label: "Appui simple", defaultAction: "arm_night" },
  double_tap: { label: "Double appui", defaultAction: "disarm" },
  hold: { label: "Maintien", defaultAction: "arm_away" }
};
function nn(i, e) {
  if (i === void 0 || O(i) && !Object.hasOwn(i, e))
    return Tt[e].defaultAction;
  const t = O(i) ? i[e] : void 0;
  return typeof t == "string" && Object.hasOwn(Et, t) ? t : "none";
}
function va(i) {
  for (let e = i; e; e = e instanceof ShadowRoot ? e.host : e.parentNode)
    if (e instanceof Element && e.matches("hui-card-edit-mode, hui-dialog-edit-card, hui-dialog-create-card, hui-card-preview")) return !0;
  return !1;
}
function Oi(i, e) {
  const t = e.alarm_entity;
  if (typeof t != "string" || !/^alarm_control_panel\.[a-z0-9_]+$/.test(t)) return;
  const n = C(i?.states, t);
  return n?.entity_id === t ? n : void 0;
}
function vs(i, e, t) {
  if (!e || !i?.callService || i.connected === !1) return !1;
  const n = W(e), { feature: s, state: r } = Et[t], a = e.attributes.supported_features, o = i.services?.[tn];
  return !n || n === r || C(o, `alarm_${t}`) == null ? !1 : n === "triggered" || n === "pending" ? t === "disarm" : n !== "disarmed" && !Object.values(Et).some((c) => "state" in c && c.state === n) ? !1 : s === 0 || typeof a == "number" && Number.isInteger(a) && a >= 0 && (a & s) !== 0;
}
function Io(i, e) {
  const { code_format: t, code_arm_required: n } = i.attributes;
  return e === "disarm" ? t != null : n === !0 || t != null && n !== !1;
}
function Ni(i, e) {
  return i.id === e.id && i.state === e.state && i.changed === e.changed && i.connection === e.connection && i.config === e.config && i.services === e.services && i.features === e.features && i.codeFormat === e.codeFormat && i.codeArmRequired === e.codeArmRequired;
}
class Po {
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
    (!t || !Ni(e, t)) && this.cancel();
  }
  cancelPending() {
    clearTimeout(this.pending?.timer), this.pending = void 0;
  }
  blocked(e) {
    return e || !this.host.isConnected || this.host.ownerDocument.hidden || va(this.host);
  }
  ticket(e, t = Oi(e.hass, e.config)) {
    const { hass: n, config: s, readOnly: r } = e, a = n?.services?.[tn];
    if (!(this.blocked(r) || this.sending || !t || !W(t) || !n?.callService || n.connected === !1 || !a))
      return {
        id: t.entity_id,
        state: t.state,
        changed: t.last_changed,
        connection: n.connection,
        config: s,
        services: Object.keys(a).filter((o) => a[o] != null).sort().join(" "),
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
    this.cancelPending(), !(!n || s && (s.input !== e || !Ni(s.ticket, n))) && (this.press = { ticket: n, input: e, started: performance.now(), double: s !== void 0, origin: t });
  }
  finish(e) {
    const t = this.press;
    if (this.press = void 0, !(!t || t.input !== e))
      if (performance.now() - t.started >= No)
        this.run("hold", t.ticket);
      else if (t.double)
        this.run("double_tap", t.ticket);
      else {
        const { ticket: n } = t;
        this.pending = { ticket: n, input: e, timer: setTimeout(() => {
          this.pending = void 0, this.run("tap", n);
        }, Oo) };
      }
  }
  async run(e, t) {
    const n = this.context(), s = Oi(n.hass, n.config), r = this.ticket(n, s), { hass: a, config: o } = n, c = nn(o.alarm_actions, e);
    if (!(!r || !s || !a?.callService || !Ni(r, t) || c === "none" || !vs(a, s, c))) {
      if (Io(s, c)) {
        Fe(this.host, r.id);
        return;
      }
      this.sending = !0;
      try {
        await a.callService(tn, `alarm_${c}`, {}, { entity_id: r.id }, !0);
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
    t && Math.hypot(e.clientX - t.x, e.clientY - t.y) > qo && this.cancel();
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
    const e = this.context(), { hass: t, config: n } = e, s = Oi(t, n), r = To(t, s?.entity_id ?? ii(t, n, "alarm_entity", "alarm")), a = Object.keys(Tt).flatMap((l) => {
      const u = nn(n.alarm_actions, l);
      return u !== "none" && vs(t, s, u) ? [`${Tt[l].label} : ${Et[u].label}`] : [];
    }), o = !this.blocked(e.readOnly) && a.length > 0, c = `Somfy · ${r.label}`;
    return p`
      <div class="alarm" data-status=${r.status}>
        <button type="button" class="alarm-button" aria-label=${o ? [c, ...a].join(". ") : c}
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
const Do = ee`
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

  .temperature-trend[data-trend="up"] { color: #e2a594; }
  .temperature-trend[data-trend="down"] { color: #a6c1d5; }
  .banner[data-light-ink] .temperature-trend[data-trend="up"] { color: #8b493b; }
  .banner[data-light-ink] .temperature-trend[data-trend="down"] { color: #365a70; }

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

  [data-tone="temperature"] { --value-color: #a9c5a7; }
  [data-tone="humidity"] { --value-color: #d7a8f4; }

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

  .banner[data-light-ink] [data-tone="temperature"] { --value-color: #40624c; }
  .banner[data-light-ink] [data-tone="humidity"] { --value-color: #6a3b8c; }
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
`, $s = 6e4, jo = {
  up: { icon: "mdi:arrow-top-right", label: "Tendance en hausse" },
  down: { icon: "mdi:arrow-bottom-right", label: "Tendance en baisse" },
  steady: { icon: "mdi:arrow-right", label: "Tendance stable" }
}, Ro = [
  { key: "temperature_entity", label: "Intérieur", tone: "temperature", unit: "°C" },
  { key: "humidity_entity", label: "Humidité", tone: "humidity", unit: "%" },
  { key: "power_entity", label: "Puissance électrique", tone: "power", unit: "" }
];
function Fo(i, e, t) {
  const n = i.replace(/\p{Decimal_Number}/gu, "").length;
  return (i.length - n) * 0.59 + n * 0.34 + e.length * 0.4 + (e ? 0.14 : 0) + (t ? 0.8 : 0);
}
class Lo extends ue {
  static styles = [Nn, Do];
  static properties = { editMode: { attribute: !1 }, preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(Yi);
  }
  static getStubConfig() {
    return { type: `custom:${rt}`, automatic_sources: !0 };
  }
  config = {};
  homeAssistant;
  formats = ys(void 0);
  localeKey = "";
  clockTimer;
  temperatureTrend = new ri(() => this.requestUpdate());
  headerAlarm = new Po(this, () => ({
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
    this.localeKey !== n && (this.formats = ys(e), this.localeKey = n), this.syncTemperatureTrend(), this.requestUpdate();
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
    return this.editMode === !0 || this.preview === !0 || va(this);
  }
  openMetric(e) {
    !this.inEditor() && C(this.homeAssistant?.states, e) && Fe(this, e);
  }
  syncTemperatureTrend() {
    if (!this.isConnected) return;
    const e = ii(this.homeAssistant, this.config, "temperature_entity", "temperature");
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
    window.clearTimeout(this.clockTimer), this.requestUpdate(), this.clockTimer = window.setTimeout(this.refreshClock, $s - Date.now() % $s);
  };
  render() {
    const e = /* @__PURE__ */ new Date(), t = this.formats.date.format(e), n = this.homeAssistant, s = this.inEditor(), r = go(this.config.notifications, n), a = uo(this.config, n), o = r.length + +!!a, c = this.config.grid_options, l = O(c) && typeof c.columns == "number" && Number.isFinite(c.columns) ? c.columns : void 0, u = O(c) && c.rows === 4, d = lt(this.config.background_opacity), h = $i(this.config.background_blur), m = (d ?? (this.config.show_background === !1 ? 0 : 100)) === 0;
    return On("Noctis En-tête", p`
      <div class="header-layout" ?data-tall=${u} style=${H({ "--header-card-columns": l })}>
      <header class="banner" ?data-transparent=${m} ?data-tall=${u} ?data-blurred=${h > 0}
        style=${H({ "--header-blur": `${h}px` })}
        ?data-light-ink=${n?.themes?.darkMode === !1 && (m || (d ?? 100) <= 55)}>
        <div class="band-content">
          <div class="clock">
            <time datetime=${e.toISOString()}>${this.formats.clock.formatToParts(e).map(
      ({ type: y, value: b }) => y === "dayPeriod" ? p`<span class="period">${b}</span>` : b
    )}</time>
            <span class="date" title=${t}>${t}</span>
          </div>
          <dl class="metrics">
            ${Ro.map(({ key: y, label: b, tone: v, unit: x }) => {
      const w = v === "temperature" ? this.formats.temperature : this.formats.measure, f = ii(n, this.config, y, v), _ = !s && f && C(n?.states, f), $ = Co(
        n,
        f,
        w,
        v === "temperature" ? n?.config?.unit_system?.temperature ?? x : x,
        v === "power" ? this.formats.watts : void 0
      ), k = v === "temperature" && $ ? this.temperatureTrend.direction : void 0, M = k ? jo[k] : void 0, S = $ ? Fo($.value, $.unit, !!M) : 1;
      return p`
                <div class="metric" data-tone=${v}>
                  <dt class="visually-hidden">${b}</dt>
                  <dd style=${H({ "--reading-width": S })}
                    title=${$ ? `${$.value} ${$.unit}`.trim() : "Indisponible"}>
                    ${$ ? p`<span class="value">${$.value}</span>${$.unit ? p`<small>${$.unit}</small>` : g}` : p`<span aria-hidden="true">—</span><span class="visually-hidden">Indisponible</span>`}
                    ${M ? p`<ha-icon class="temperature-trend" data-trend=${k}
                      .icon=${M.icon} title=${M.label} aria-hidden="true"></ha-icon>` : g}
                    ${M ? p`<span class="visually-hidden">${M.label}</span>` : g}
                    ${_ && f ? p`<button type="button" class="metric-hit" aria-label=${`Détails : ${b}`}
                      @click=${() => this.openMetric(f)}></button>` : g}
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
            ${r.map(({ icon: y, message: b }) => p`<li class="notice" title=${b}>
              <ha-icon .icon=${y} aria-hidden="true"></ha-icon><span class="visually-hidden">${b}</span></li>`)}
            ${a ? p`<li class="notice" data-weather-level=${a.level} title=${a.message}>
              ${s ? p`
                <ha-icon .icon=${a.icon} aria-hidden="true"></ha-icon>
                <span class="visually-hidden">${a.message}</span>
              ` : p`<button type="button" class="weather-notice" aria-label=${a.message}
                @click=${() => {
      this.inEditor() || Fe(this, a.entity);
    }}>
                <ha-icon .icon=${a.icon} aria-hidden="true"></ha-icon>
              </button>`}
            </li>` : g}
          </ul>` : g}
      </div>
      </div>
    `, d);
  }
}
function Ho(i, e) {
  return p`
    <details class="alarm-settings">
      <summary>Commandes de l’alarme</summary>
      <div class="fields">
        ${Object.keys(Tt).map((t) => p`
          <label>${Tt[t].label}
            <select data-field=${`alarm-${t}`} @change=${(n) => {
    const s = n.currentTarget.value;
    e({ ...O(i) ? i : {}, [t]: s });
  }}>
              ${Object.entries(Et).map(([n, { label: s }]) => p`
                <option value=${n} ?selected=${n === nn(i, t)}>${s}</option>`)}
            </select>
          </label>`)}
      </div>
      <small>Au clavier, utilisez Entrée ou Espace. Si un code est demandé, la fiche Home Assistant s’ouvre.</small>
    </details>`;
}
class Uo extends ue {
  static properties = { hass: { attribute: !1 }, config: { state: !0 } };
  static styles = [Ai, ee`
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
  atypical = !1;
  constructor() {
    super(), this.config = { type: `custom:${rt}` };
  }
  setConfig(e) {
    this.config = e;
  }
  updateConfig(e, t) {
    const n = { ...this.config };
    t === void 0 ? delete n[e] : n[e] = t, this.config = n, xi(this, n);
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
    const r = n === "above" || n === "below";
    this.updateNotification(e, {
      condition: {
        condition: r ? "numeric_state" : "state",
        ...t ? { entity: t } : {},
        [n]: r ? ni(s) ?? "" : s
      }
    });
  }
  entityPicker(e, t, n, s, r) {
    return p`<ha-selector data-field=${e} .hass=${this.hass} .label=${t}
      .selector=${{ entity: r ? { filter: [{ domain: r }] } : {} }} .value=${n}
      @value-changed=${(a) => {
      a.stopPropagation(), s(typeof a.detail.value == "string" && a.detail.value || void 0);
    }}></ha-selector>`;
  }
  renderNotification(e, t) {
    const { entity: n, operator: s, value: r } = Tn(e.condition);
    return p`
      <div class="notice-config">
        <label>Message
          <input type="text" data-field="message" .value=${typeof e.message == "string" ? e.message : ""}
            @change=${(a) => this.updateNotification(t, { message: a.currentTarget.value })}>
        </label>
        <ha-selector data-field="icon" .hass=${this.hass} .label=${"Icône de notification"}
          .selector=${{ icon: {} }} .value=${Qi(e.icon)}
          @value-changed=${(a) => {
      a.stopPropagation(), this.updateNotification(t, { icon: Qi(a.detail.value) });
    }}></ha-selector>
        ${this.entityPicker("entity", "Entité de la condition", n, (a) => this.setCondition(t, a, s, r))}
        <label>Condition
          <select data-field="operator" .value=${s} @change=${(a) => {
      this.setCondition(t, n, a.currentTarget.value, "");
    }}>
            ${Object.entries(po).map(([a, o]) => p`<option value=${a} ?selected=${a === s}>${o}</option>`)}
          </select>
        </label>
        <label>${s === "above" || s === "below" ? "Seuil" : "État (p. ex. on, off)"}
          <input data-field="state" type=${s === "above" || s === "below" ? "number" : "text"} step="any"
            .value=${r} @change=${(a) => {
      this.setCondition(t, n, s, a.currentTarget.value);
    }}>
        </label>
        <button type="button" @click=${() => this.updateNotification(t, void 0)}>Supprimer cette notification</button>
      </div>
    `;
  }
  render() {
    const e = { ...this.config, automatic_sources: this.config.automatic_sources === !0 };
    return ki({
      sources: p`${ho.map(({ key: t, label: n, role: s }) => Ji(
        this.hass,
        e,
        t,
        s,
        n,
        this.atypical,
        (r) => this.updateConfig(t, r)
      ))}
        ${Ji(
        this.hass,
        e,
        "weather_alert_entity",
        "vigilance",
        "Vigilance météo",
        this.atypical,
        (t) => this.updateConfig("weather_alert_entity", t)
      )}`,
      display: p`<details>
        <summary>Notifications</summary>
        <div class="weather-notice-config">
          <label>Afficher la vigilance à partir du niveau
            <select data-field="weather_alert_threshold" .value=${G(Xi(this.config.weather_alert_threshold))}
              @change=${(t) => this.updateConfig(
        "weather_alert_threshold",
        Xi(t.currentTarget.value)
      )}>
              <option value="orange">Orange</option>
              <option value="yellow">Jaune</option>
            </select>
          </label>
        </div>
        ${this.notifications.map((t, n) => this.renderNotification(t, n))}
        <div class="notice-config">
          <button type="button" @click=${() => this.updateNotification(this.notifications.length, {
        message: "",
        condition: { condition: "state", state: "on" }
      })}>Ajouter une notification</button>
        </div>
      </details>`,
      appearance: wi(
        e,
        (t, n) => this.updateConfig(t, n),
        e.show_background === !1 ? 0 : 100
      ),
      advanced: p`${oa(
        e,
        this.atypical,
        (t) => this.updateConfig("automatic_sources", t),
        (t) => {
          this.atypical = t, this.requestUpdate();
        }
      )}
        ${Ho(e.alarm_actions, (t) => this.updateConfig("alarm_actions", t))}`
    });
  }
}
const ot = "noctis-laundry-card", sn = "noctis-laundry-card-editor", He = ["wash", "rinse", "spin", "dry"], qn = [...He, "running", "paused", "ready", "finished", "unload"], oi = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  paused: "En pause",
  ready: "Au repos",
  finished: "Cycle terminé",
  unload: "À vider"
}, an = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, $a = {
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, wa = {
  night: "Cozy de nuit",
  original: "Cozy d’origine",
  slate: "Ardoise et bois",
  nocturne: "Buanderie nocturne",
  none: "Aucun fond"
}, rn = {
  auto: "Automatique",
  minutes: "Minutes",
  seconds: "Secondes",
  hours: "Heures",
  days: "Jours",
  milliseconds: "Millisecondes",
  microseconds: "Microsecondes",
  clock: "Durée (H:MM:SS)",
  timestamp: "Date de fin (ISO 8601)"
}, xa = { auto: "Automatique", below: "Sous les machines", beside: "À côté des machines" }, _a = { dark: "Neutre foncé", light: "Neutre clair" }, ka = { none: "Aucun suivi", signal: "Signal de vidage", door: "Capteur de porte" };
function _e(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const on = {
  wash: ["wash", "washing", "lavage", "prewash", "pre_wash"],
  rinse: ["rinse", "rinsing", "rinçage"],
  spin: ["spin", "spinning", "essorage"],
  dry: ["dry", "drying", "séchage"],
  running: ["run", "running", "active", "in_progress", "en cours"],
  paused: ["pause", "paused", "en pause"],
  ready: ["idle", "ready", "prête"],
  finished: ["finish", "finished", "complete", "completed", "terminé"],
  unload: []
}, Aa = new Map(qn.flatMap(
  (i) => on[i].map((e) => [e, i])
));
function Wo(i) {
  const e = _e(i);
  return e === void 0 ? void 0 : Aa.get(e);
}
function Ve(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!O(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function Bo(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return Aa;
  if (!O(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, s] of Object.entries(i)) {
    const r = qn.find((a) => a === n);
    if (!r || !Array.isArray(s))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const a of s) {
      const o = _e(a);
      if (!o || t.has(o))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(o, r);
    }
  }
  return t;
}
function ws(i, e) {
  if (!O(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = Ve(i.remaining, `${e}.remaining`), n = Ve(i.unload, `${e}.unload`), s = Ve(i.door, `${e}.door`);
  if (s && (!s.entity.startsWith("binary_sensor.") || s.attribute))
    throw new Error(`${e}.door : choisir un capteur binaire de porte sans attribut.`);
  const r = O(i.remaining) ? i.remaining.format : void 0, a = wt(rn, r, "minutes", `${e}.remaining.format`);
  return {
    device: typeof i.device == "string" && i.device.trim() || void 0,
    status: Ve(i.status, `${e}.status`),
    phase: Ve(i.phase, `${e}.phase`),
    unload: n,
    door: s,
    unloadMode: wt(ka, i.unload_mode, n ? "signal" : s ? "door" : "none", `${e}.unload_mode`),
    remaining: t && { ...t, format: a },
    estimatedEnd: Ve(i.estimated_end, `${e}.estimated_end`),
    states: Bo(i.states, `${e}.states`)
  };
}
function wt(i, e, t, n) {
  if (e === void 0) return t;
  if (typeof e != "string" || !Object.hasOwn(i, e))
    throw new Error(`${n} : choisir une des valeurs ${Object.keys(i).join(", ")}.`);
  return e;
}
function tt(i) {
  if (!O(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of [...Object.keys($a), "show_background"])
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: ws(i.washer ?? {}, "washer"),
    dryer: ws(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    background: wt(wa, i.background, i.show_background === !1 ? "none" : "slate", "background"),
    backgroundOpacity: lt(i.background_opacity),
    backgroundBlur: i.background_blur,
    showAppliances: i.show_appliances !== !1,
    readyLabel: (typeof i.ready_label == "string" ? i.ready_label.trim() : "") || oi.ready,
    infoPosition: wt(xa, i.info_position, "auto", "info_position"),
    finish: wt(_a, i.finish, "dark", "finish")
  };
}
const In = ee`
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
`, Lt = 6e4, Vo = {
  min: "minutes",
  s: "seconds",
  h: "hours",
  d: "days",
  ms: "milliseconds",
  μs: "microseconds",
  µs: "microseconds"
}, Go = {
  minutes: 1,
  seconds: 1 / 60,
  hours: 60,
  days: 1440,
  milliseconds: 1 / 6e4,
  microseconds: 1 / 6e7
};
function ke(i, e) {
  const t = C(i, e?.entity), n = W(t);
  if (!(!n || /^(unknown|unavailable)$/i.test(n)))
    return e?.attribute ? C(t?.attributes, e.attribute) : n;
}
function ci(i) {
  return typeof i == "string" && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?(?:Z|[+-]\d\d:\d\d)$/i.test(i) ? Date.parse(i) : NaN;
}
function It(i, e) {
  const t = C(i?.states, e.entity);
  if (!e.attribute) {
    if ((t?.attributes.device_class ?? C(i?.entities, e.entity)?.device_class) === "timestamp") return "timestamp";
    const r = t?.attributes.unit_of_measurement, a = typeof r == "string" ? C(Vo, r.trim()) : void 0;
    if (a) return a;
  }
  const n = ke(i?.states, e);
  if (Number.isFinite(ci(n))) return "timestamp";
  if (typeof n == "string" && /^\d+:[0-5]\d:[0-5]\d$/.test(n)) return "clock";
}
function Zo(i, e) {
  if (e === "clock") {
    const s = typeof i == "string" && /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!s || s[1] && Number(s[2]) >= 60) return;
    const r = Number(s[1] ?? 0) * 60 + Number(s[2]) + Number(s[3]) / 60;
    return Number.isSafeInteger(Math.ceil(r)) ? r : void 0;
  }
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = t * Go[e];
  return t >= 0 && Number.isSafeInteger(Math.ceil(n)) ? n : void 0;
}
function Jo(i, e, t) {
  const n = ci(ke(i?.states, e));
  return n > t ? n : void 0;
}
function Ko(i, e, t, n) {
  const s = ke(i?.states, e), r = e.format === "auto" ? It(i, e) : e.format;
  if (!r) return {};
  if (r !== "timestamp") {
    const c = Zo(s, r);
    if (c === void 0) return {};
    const l = C(i?.states, e.entity), u = JSON.stringify([e.entity, e.attribute, r]), d = n?.duration?.key === u ? n.duration : void 0, h = ci(e.attribute ? l?.last_updated : l?.last_changed), m = d?.minutes === c;
    let y = h;
    m && (e.attribute || !Number.isFinite(h)) && Number.isFinite(d.measuredAt) && (y = d.measuredAt), !Number.isFinite(y) && d && !m && (y = t), n && (n.duration = { key: u, minutes: c, measuredAt: y });
    const b = y + c * Lt;
    return {
      minutes: Math.ceil(c),
      end: y <= t && b > t && Number.isFinite(new Date(b).getTime()) ? b : void 0
    };
  }
  const a = ci(s);
  if (!Number.isFinite(a)) return { isTimestamp: !0 };
  const o = Math.max(0, a - t);
  return {
    isTimestamp: !0,
    minutes: Math.ceil(o / Lt),
    end: o ? a : void 0,
    refreshIn: o ? o % Lt || Lt : void 0
  };
}
function Yo(i, e) {
  const t = e?.locale?.language || "fr", n = e?.locale?.time_zone === "local" ? void 0 : e?.config?.time_zone, s = e?.locale?.time_format, r = s === "12" || s !== "24" && new Intl.DateTimeFormat(s === "system" ? void 0 : t, { hour: "numeric" }).resolvedOptions().hour12, a = new Intl.DateTimeFormat(t, {
    hour: r ? "numeric" : "2-digit",
    minute: "2-digit",
    hourCycle: r ? "h12" : "h23",
    timeZone: n
  }), o = new Intl.DateTimeFormat(t, { dateStyle: "full", timeZone: n }), c = a.format(i);
  return { time: t.split("-")[0].toLowerCase() === "fr" ? c.replace(/^0?(\d{1,2})\s*[:h]\s*(\d{2})/, "$1h$2") : c, date: o.format(i) };
}
const Xo = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, Qo = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, ec = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, tc = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, qi = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, Ht = /\b(?:phase|progress|progression|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, Ii = /\b(?:cycle|programme?|program|laundry job)\b/, Pi = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, ic = /\b(?:estimated end|expected end|estimated finish|estimated completion|finish time|finish at|finishes at|end time|end at|completion time|expected completion|fin estimee|fin prevue|heure de fin|fin de cycle|fin du cycle)\b/, xs = /\b(?:last|previous|derniere|dernier|debut|start)\b/, Di = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, nc = /\b(?:door|porte|contact)\b/, ji = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, sc = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, ac = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function xt(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function Ut(i, e) {
  return e.some((t) => {
    const n = xt(t);
    return Xo.test(n) || !tc.test(n) && (i === "washer" ? Qo : ec).test(n);
  });
}
function Ma(i, e) {
  const t = C(i?.entities, e), s = C(i?.states, e)?.attributes ?? {}, r = e.split(".", 1)[0], a = [e.slice(r.length + 1), t?.name, t?.translation_key, s.friendly_name];
  return { entry: t, attributes: s, domain: r, name: a };
}
function cn(i, e) {
  const { entry: t, attributes: n, domain: s, name: r } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(s)) return !1;
  const a = r.map(xt).join(" "), o = Object.keys(n).map(xt), c = n.device_class ?? t?.device_class;
  if (i === "door")
    return s === "binary_sensor" && (c === "door" || c === "opening" || c === "window");
  const l = Array.isArray(n.options) && n.options.some((u) => sc.test(xt(u)));
  return i === "estimated_end" ? s === "sensor" && ic.test(a) && !xs.test(a) && !ji.test(a) : i === "remaining" ? o.some((u) => Pi.test(u)) ? !0 : ji.test(a) ? !1 : Pi.test(a) || s === "timer" && Ii.test(a) || (c === "duration" || c === "timestamp" || ac.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(a) && !xs.test(a) : i === "unload" ? o.some((u) => Di.test(u)) || Di.test(a) : ji.test(a) || Pi.test(a) || Di.test(a) ? !1 : i === "phase" ? l || Ht.test(a) || o.some((u) => Ht.test(u)) || Ii.test(a) && qi.test(a) && s === "sensor" : l || qi.test(a) || Ht.test(a) || Ii.test(a) || o.some((u) => Ht.test(u) || qi.test(u));
}
function Pn(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((u) => ({ id: u, ...Ma(i, u) })), s = new Set(n.filter(({ entry: u, name: d }) => u?.device_id && Ut(e, d)).map(({ entry: u }) => u.device_id)), r = Object.entries(i?.devices ?? {}).flatMap(([u, d]) => !d || d.entry_type === "service" ? [] : !s.has(u) && !Ut(e, [d.name_by_user, d.name, d.model, d.model_id]) ? [] : [u]), a = new Set(r), o = ({ entry: u, name: d }) => t ? u?.device_id === t : u?.device_id ? a.has(u.device_id) : Ut(e, d), c = n.filter(o), l = () => {
    const u = C(i?.devices, t)?.area_id;
    return n.filter((d) => {
      if (!cn("door", d)) return !1;
      if (o(d)) return !0;
      const h = C(i?.devices, d.entry?.device_id), m = d.entry?.area_id || h?.area_id;
      return m ? m === u : [...d.name, h?.name_by_user, h?.name].some((y) => nc.test(xt(y)) && Ut(e, [y]));
    }).map(({ id: d }) => d);
  };
  return {
    devices: r,
    entities: (u) => u === "door" ? l() : c.filter((d) => cn(u, d) && (u !== "estimated_end" || It(i, { entity: d.id }) === "timestamp")).map(({ id: d }) => d)
  };
}
function rc(i, e) {
  const t = new Set([e.status, e.phase, e.remaining].flatMap((r) => {
    const a = C(i?.entities, r?.entity)?.device_id;
    return a ? [a] : [];
  })), n = e.device ?? (t.size === 1 ? t.values().next().value : void 0);
  if (!n) return;
  const s = Object.entries(i?.entities ?? {}).flatMap(([r, a]) => a?.device_id === n && cn("estimated_end", Ma(i, r)) && It(i, { entity: r }) === "timestamp" ? [{ entity: r }] : []);
  return s.length === 1 ? s[0] : void 0;
}
function li(i, e) {
  const t = _e(e);
  return t ? i.states.get(t) : void 0;
}
function Je(i, e) {
  const t = C(i, e?.entity);
  return Date.parse((e?.attribute ? t?.last_updated : t?.last_changed) ?? "");
}
function Sa(i, e) {
  return _e(ke(i, e))?.normalize("NFD").replace(/\p{M}/gu, "");
}
function oc(i, e, t) {
  const n = li(i, ke(e, i.status)), s = li(i, ke(e, i.phase)), r = Je(e, i.status), a = [
    n === "finished" || n === "unload" ? i.status : void 0,
    s === "finished" && (n !== "running" || Je(e, i.phase) >= r) ? i.phase : void 0
  ].flatMap((c) => c && !c.attribute ? [Je(e, c)] : []);
  if (i.unloadMode === "signal" && i.unload && !i.unload.attribute && Sa(e, i.unload) === "termine") {
    const c = Je(e, i.unload);
    if (Number.isFinite(c) && c <= t) return c;
  }
  const o = a.filter((c) => Number.isFinite(c) && c <= t);
  return o.length ? Math.min(...o) : void 0;
}
function za(i, e) {
  if (i === void 0 || !Number.isFinite(i) || i > e) return { state: "unload" };
  const t = e - i;
  return { state: "unload", completedAt: i, elapsed: Math.floor(t / 6e4), refreshIn: 6e4 - t % 6e4 };
}
function cc(i, e) {
  const t = li(i, ke(e, i.status));
  if (!t) return "unavailable";
  const n = li(i, ke(e, i.phase)), s = t === "running" && n === "finished" && Je(e, i.phase) >= Je(e, i.status);
  if (t === "running" && !s)
    return He.find((a) => a === n) ?? "running";
  const r = s || t === "ready" && n === "finished" ? "finished" : t;
  if (r !== "ready" && r !== "unload" && r !== "finished") return r;
  if (i.unloadMode === "signal" && i.unload) {
    const a = Sa(e, i.unload);
    return a === "on" || a === "termine" ? "unload" : a === "off" || a === "vide" ? "ready" : a === "en cours" ? r === "finished" ? "finished" : "running" : r === "finished" ? "finished" : "unavailable";
  }
  return r;
}
function lc(i, e, t = Date.now(), n) {
  const s = e?.connected === !1 ? "unavailable" : cc(i, e?.states);
  if (s === "unload" || s === "finished" && i.unloadMode === "door") {
    const u = oc(i, e?.states, t);
    if (s === "unload") return za(u, t);
    if (u !== void 0) return { state: s, completedAt: u };
  }
  if (s !== "running" && !He.some((u) => u === s)) return { state: s };
  const r = i.remaining ? Ko(e, i.remaining, t, n) : {}, a = i.estimatedEnd ?? (r.isTimestamp ? void 0 : rc(e, i)), o = Jo(e, a, t) ?? r.end, c = r.isTimestamp && r.minutes === 0 ? void 0 : r.minutes, l = Math.min(r.refreshIn ?? 1 / 0, o === void 0 ? 1 / 0 : o - t);
  return {
    state: s,
    ...c !== void 0 ? { minutes: c } : {},
    ...o !== void 0 ? { end: o } : {},
    ...Number.isFinite(l) ? { refreshIn: l } : {}
  };
}
function _s(i) {
  return i < 60 ? `${i} min` : `${Math.floor(i / 60)}h${String(i % 60).padStart(2, "0")}`;
}
const dc = ee`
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
`, uc = 2880 * 60, vt = 1e-6;
function hc(i) {
  return ["status", "phase", "door"].flatMap((e) => {
    const t = i[e];
    return t ? [{ signal: e, source: t }] : [];
  });
}
function pc(i) {
  if (typeof i != "string") return;
  const e = Date.parse(i);
  if (!Number.isFinite(e)) return;
  const t = i.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1];
  return t ? Math.floor(e / 1e3) + +`0.${t}` : e / 1e3;
}
function mc(i, e, t, n, s) {
  if (!Array.isArray(i) || i.length === 0 || i.length > 2e4) return;
  const r = [];
  for (const a of i) {
    if (!O(a) || typeof a.s != "string" || typeof a.lu != "number" || !Number.isFinite(a.lu) || a.lu < n - vt || a.lu > s + vt) return;
    const o = O(a.a) ? a.a : void 0;
    if (t.attribute && !o && _e(a.s)) return;
    const c = !t.attribute && typeof a.lc == "number" ? a.lc : a.lu;
    if (!Number.isFinite(c) || c > a.lu + vt) return;
    const l = _e(t.attribute && _e(a.s) ? C(o, t.attribute) : a.s);
    r.push({
      signal: e,
      state: l,
      at: Math.max(c, n),
      recorded: !0,
      boundary: c <= n + vt,
      updatedAt: a.lu
    });
  }
  return r;
}
function fc(i, e, t, n) {
  const s = O(i) ? i : void 0, r = e.map(({ signal: a, source: o }) => mc(C(s, o.entity), a, o, t, n));
  return {
    events: r.flatMap((a) => a ?? []),
    complete: r.every((a, o) => !!a || e[o].signal === "phase")
  };
}
function ln(i) {
  return i === "running" || He.some((e) => e === i);
}
function Ri(i) {
  return ln(i) || i === "paused";
}
function gc(i) {
  const e = (t) => (t.boundary ? 0 : 2) + Number(t.recorded);
  return [...i].sort((t, n) => t.at - n.at || e(n) - e(t));
}
function bc(i, e, t) {
  const n = gc(e), s = {}, r = (d) => d?.state ? i.states.get(d.state) : void 0;
  let a, o, c = -1 / 0, l = !1, u = 0;
  for (; u < n.length; ) {
    const d = n[u].at, h = { ...s }, m = {};
    for (; u < n.length && n[u].at === d; u++) {
      const M = n[u], S = m[M.signal];
      S ? S.recorded === M.recorded && S.boundary === M.boundary && S.state !== M.state && (m[M.signal] = { ...S, state: void 0 }) : m[M.signal] = M;
    }
    Object.assign(s, m);
    const y = r(s.status), b = r(s.phase), v = r(h.status) !== y, x = r(h.phase) !== b;
    (v && Ri(y) && !Ri(r(h.status)) || a && ln(y) && x && ln(b)) && (a = void 0), (m.status && !m.status.state || m.phase && h.phase?.state && !m.phase.state) && (c = d, l = !1), l ||= [m.status, m.phase].some((M) => M?.recorded && Ri(r(M)));
    const w = m.status && v && (y === "finished" || y === "unload") ? m.status : m.phase && x && b === "finished" ? m.phase : void 0, f = !!(w?.recorded && !w.boundary && y && l);
    w && (!a || !a.recorded && f) && (a = { at: d, recorded: f, opened: !1 }, f && (l = !1));
    const _ = m.door, $ = o && (o.updatedAt ?? o.at), k = _?.recorded && o?.state === "off" && $ !== void 0 && $ >= c && $ <= d;
    a && t && a.recorded && y && _ && !_.boundary && d > a.at && _.state === "on" && h.door?.state === "off" && k && (a.opened = !0), _?.recorded && (o = _);
  }
  return a;
}
const ks = [0, 1500, 6e3, 3e4];
class yc {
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
      d !== this.key && (this.suspend(), this.key = d, this.sources = d ? hc(e) : []);
    }
    if (e.unloadMode !== "door") return n;
    if (!this.key) return n === "ready" ? "unavailable" : n === "finished" ? "unload" : n;
    if (!t || t.connected === !1)
      return this.hass && this.suspend(), n;
    t.connection !== this.session && (this.suspend(), this.session = t.connection), this.hass = t, this.state = n, this.changed = s;
    const r = Date.now() / 1e3, a = n === "running" || n === "paused" || He.some((d) => d === n);
    a && (this.pendingSince = void 0, this.openedAt = void 0);
    let o;
    const c = this.sources.map(({ signal: d, source: h }) => {
      const m = C(t.states, h.entity), y = pc(h.attribute ? m?.last_updated : m?.last_changed);
      return {
        signal: d,
        state: _e(ke(t.states, h)),
        stamp: y !== void 0 && y <= r + 5 ? y : void 0
      };
    }), l = JSON.stringify(c);
    if (l !== this.signature) {
      this.signature = l, this.invalidate();
      for (const { signal: h, state: m, stamp: y } of c) {
        const b = this.last.get(h), v = y ?? r;
        if (b && b.state === m && (b.at === v || y === void 0)) continue;
        h === "door" && m === "on" && y !== void 0 && b && b.state !== "on" && (!b.stamped || b.at < y) && (o = y);
        const x = { signal: h, state: m, at: v, recorded: !1, boundary: !1, stamped: y !== void 0 };
        this.live.push(x), this.last.set(h, x);
      }
      this.live = this.live.slice(-256);
      const d = c.some(({ signal: h, state: m, stamp: y }) => h !== "door" && y !== void 0 && !!m && ["finished", "unload"].includes(e.states.get(m) ?? ""));
      n === "unload" || n === "finished" ? this.untimedEnd ||= !d : n !== "ready" && n !== "unavailable" && (this.untimedEnd = !1), this.replay();
    }
    if (a) return n;
    const u = c.reduce((d, { signal: h, state: m, stamp: y }) => h !== "door" && y !== void 0 && m && ["finished", "unload"].includes(e.states.get(m) ?? "") ? Math.max(d, y) : d, this.end?.at ?? -1 / 0);
    return this.openedAt !== void 0 && u > this.openedAt && (this.openedAt = void 0, this.pendingSince = void 0), o !== void 0 && this.pendingSince !== void 0 && o > Math.max(this.pendingSince, u) && (this.openedAt = o), this.schedule(), this.openedAt !== void 0 ? "ready" : this.end?.opened && n !== "unavailable" ? (this.pendingSince = void 0, "ready") : this.end || this.untimedEnd || n === "finished" || n === "unload" ? (this.pendingSince ??= r, "unload") : (this.pendingSince = void 0, n === "ready" && !this.currentCycleMatches ? "unavailable" : n);
  }
  replay() {
    this.config && (this.end = bc(this.config, [...this.history?.events ?? [], ...this.live], this.history?.complete ?? !1), this.recordedCycleMatches = this.matchesCurrentCycle(), this.end?.opened && !this.recordedCycleMatches && (this.end.opened = !1));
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
      return t === "phase" && (!n?.state || !s) ? !0 : !!n && !!s && s.state === n.state && (s.updatedAt ?? s.at) + vt >= n.at;
    });
  }
  invalidate() {
    this.generation++, this.attempts = 0, window.clearTimeout(this.timer), this.timer = void 0;
  }
  schedule() {
    if (this.busy || this.timer !== void 0 || !this.hass?.callWS || this.attempts >= ks.length || this.state === "unavailable" || this.end?.opened || !this.end && !this.untimedEnd && this.state !== "ready" && this.state !== "finished" && this.state !== "unload" || this.attempts && this.currentCycleMatches && !this.end && !this.untimedEnd && this.state !== "finished" && this.state !== "unload") return;
    const e = Math.max(ks[this.attempts], this.lastRequest + 1e3 - performance.now());
    this.timer = window.setTimeout(() => {
      this.timer = void 0, this.load();
    }, e);
  }
  async load() {
    const e = this.hass;
    if (!e?.callWS) return;
    this.busy = !0, this.attempts++, this.lastRequest = performance.now();
    const t = this.generation, n = this.sources, s = Date.now(), r = s - uc * 1e3;
    let a;
    try {
      const o = await Promise.race([
        e.callWS({
          type: "history/history_during_period",
          entity_ids: [...new Set(n.map(({ source: c }) => c.entity))],
          start_time: new Date(r).toISOString(),
          end_time: new Date(s).toISOString(),
          include_start_time_state: !0,
          significant_changes_only: !1,
          minimal_response: !1,
          no_attributes: n.every(({ source: c }) => !c.attribute)
        }),
        new Promise((c, l) => {
          a = window.setTimeout(() => l(new Error("Recorder timeout")), 8e3);
        })
      ]);
      if (t === this.generation) {
        const c = fc(o, n, r / 1e3, s / 1e3);
        (c.complete || !this.history?.complete) && (this.history = c), this.replay();
      }
    } catch {
    } finally {
      window.clearTimeout(a), this.busy = !1, t === this.generation && this.changed?.(), this.schedule();
    }
  }
}
const Ot = ["status", "phase", "remaining", "unload"];
function Ca(i) {
  return i.unload_mode === "signal" || i.unload_mode === void 0 && (i.unload !== void 0 || i.door === void 0);
}
function As(i, e) {
  const t = C(i?.states, e)?.attributes.options;
  return Array.isArray(t) ? t : [];
}
function Fi(i) {
  return He.some((e) => i.includes(e));
}
function dn(i, e, t) {
  const n = {}, s = [];
  if (!t || !C(i?.devices, t)) return { preset: n, ambiguous: s };
  const r = Pn(i, e, t), a = (b) => As(i, b).map(Wo), o = r.entities("status").filter((b) => {
    const v = a(b);
    return v.includes("ready") && v.includes("running") && !Fi(v);
  }), c = r.entities("status").filter((b) => {
    const v = a(b);
    return v.includes("ready") && Fi(v);
  }), l = o.length ? o : c, u = r.entities("phase").filter((b) => !l.includes(b) && Fi(a(b))), d = r.entities("remaining").flatMap((b) => {
    const v = It(i, { entity: b });
    return v ? [{ id: b, format: v }] : [];
  }), h = d.filter(({ format: b }) => b !== "timestamp"), m = (h.length ? h : d).map(({ id: b }) => b), y = Object.entries(i?.entities ?? {}).flatMap(([b, v]) => {
    if (v?.device_id !== t) return [];
    const x = As(i, b).map(_e);
    return ["en cours", "terminé", "vidé"].every((w) => x.includes(w)) ? [b] : [];
  });
  for (const [b, v] of Object.entries({ status: l, phase: u, remaining: m, unload: y }))
    v.length > 1 && s.push(b), v.length === 1 && (n[b] = b === "remaining" ? { entity: v[0], format: "auto" } : v[0]);
  return { preset: n, ambiguous: s };
}
function Ea(i, e, t) {
  const n = { ...i };
  e ? n.device = e : delete n.device;
  const s = new Set(Ot.filter((r) => Array.isArray(i.detected_sources) && i.detected_sources.includes(r)));
  if (e !== i.device) {
    for (const r of s) delete n[r];
    s.clear();
  }
  for (const r of Ot)
    n[r] !== void 0 || t[r] === void 0 || r === "unload" && !Ca(i) || (n[r] = t[r], s.add(r));
  return s.size ? n.detected_sources = [...s] : delete n.detected_sources, n;
}
function Ms(i, e, t) {
  if (typeof t.device == "string" && t.device.trim()) return t.device.trim();
  const n = new Set(Ot.flatMap((r) => {
    const a = t[r], o = typeof a == "string" ? a : O(a) && typeof a.entity == "string" ? a.entity : void 0, c = C(i?.entities, o)?.device_id;
    return c ? [c] : [];
  }));
  if (n.size > 1) return;
  const s = Pn(i, e).devices.filter((r) => !n.size || n.has(r));
  return s.length === 1 ? s[0] : void 0;
}
function Ta(i, e) {
  const t = O(e.washer) ? e.washer : {}, n = O(e.dryer) ? e.dryer : {}, s = Ms(i, "washer", t), r = Ms(i, "dryer", n);
  return !s || s !== r ? { washer: s, dryer: r } : { washer: t.device ? s : void 0, dryer: n.device ? r : void 0 };
}
function Ss(i, e) {
  if (e.automatic_sources !== !0 || !i) return e;
  const t = { ...e }, n = Ta(i, e);
  for (const s of ["washer", "dryer"]) {
    const r = t[s];
    if (r !== void 0 && !O(r)) continue;
    const a = r ?? {}, o = n[s];
    o && (t[s] = Ea(a, o, dn(i, s, o).preset));
  }
  return t;
}
function vc(i, e, t) {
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
function $c(i, e, t) {
  if (e.unloadMode === "door" && t !== void 0) return `recorder:${t}`;
  const n = [e.status, e.phase, e.unloadMode === "signal" ? e.unload : void 0].map((s) => {
    const r = C(i.states, s?.entity);
    if (!r || r.state === "unknown" || r.state === "unavailable") return;
    const a = s?.attribute ? r.last_updated : r.last_changed;
    return a && Number.isFinite(Date.parse(a)) ? a : void 0;
  });
  return n.some(Boolean) ? JSON.stringify(n) : t === void 0 ? void 0 : String(t);
}
class wc {
  key;
  cycle;
  confirmed = !1;
  confirmedAt;
  wasActive = !1;
  update(e, t, n, s, r) {
    const a = vc(e, t, n), o = s === "unload" ? $c(e, n, r) : void 0, c = s === "running" || s === "paused" || He.some((u) => u === s), l = this.key === a && o !== void 0 && o !== this.cycle && !this.cycle?.startsWith("recorder:") && o.startsWith("recorder:") && r !== void 0 && this.confirmedAt !== void 0 && r <= this.confirmedAt;
    if ((this.key !== a || this.cycle !== o && !l || s !== "unload") && (this.confirmed = !1, this.confirmedAt = void 0), c && (!this.wasActive || this.key !== a))
      try {
        window.localStorage.removeItem(a);
      } catch {
      }
    if (this.key = a, this.cycle = o, this.wasActive = c, this.confirmed && l && this.confirm(), s !== "unload") return !1;
    if (this.confirmed) return !0;
    try {
      return o !== void 0 && window.localStorage.getItem(a) === o;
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
const xc = {
  ...oi,
  unavailable: "Indisponible"
}, zs = 400;
function Cs(i) {
  const { device: e, status: t, phase: n, remaining: s, estimatedEnd: r, door: a, unload: o, unloadMode: c } = i;
  return JSON.stringify([e, t, n, s, r, a, o, c]);
}
const ye = (i) => new URL(i, import.meta.url).href, _c = {
  night: ye("cozy-laundry-night.webp"),
  original: ye("cozy-laundry-original.webp"),
  slate: ye("cozy-laundry-nook.webp"),
  nocturne: ye("cozy-laundry-nocturne.webp")
}, ve = [
  { side: "washer", image: ye("cozy-laundry-wash.jpg"), plates: {
    dark: ye("cozy-laundry-washer-dark.webp"),
    light: ye("cozy-laundry-washer-light.webp")
  } },
  { side: "dryer", image: ye("cozy-laundry-dry.jpg"), plates: {
    dark: ye("cozy-laundry-dryer-dark.webp"),
    light: ye("cozy-laundry-dryer-light.webp")
  } }
];
class kc extends ue {
  static styles = [In, Nn, dc];
  static properties = { preview: { attribute: !1 } };
  static getConfigElement() {
    return document.createElement(sn);
  }
  static getStubConfig() {
    return { type: `custom:${ot}`, background: "night", automatic_sources: !0 };
  }
  config = tt({});
  rawConfig = {};
  homeAssistant;
  observations = ve.map(() => ({}));
  doors = ve.map(() => new yc());
  confirmations = ve.map(() => new wc());
  machinePresses = /* @__PURE__ */ new Map();
  readings = ve.map(() => ({ state: "unavailable" }));
  refreshTimer;
  isWide = !1;
  widthObserver = new ResizeObserver(([e]) => {
    const t = e.contentRect.width > 470;
    t !== this.isWide && (this.isWide = t, this.config.infoPosition === "auto" && this.requestUpdate());
  });
  set hass(e) {
    const t = this.homeAssistant, n = ve.map((s, r) => this.machineEntity(r));
    if (this.homeAssistant = e, this.rawConfig.automatic_sources === !0) {
      const s = tt(Ss(e, this.rawConfig));
      ve.some(({ side: r }) => Cs(s[r]) !== Cs(this.config[r])) && this.clearMachinePresses(), this.config = s;
    }
    this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.updateReadings(), (t?.locale?.language !== e?.locale?.language || t?.locale?.time_format !== e?.locale?.time_format || t?.locale?.time_zone !== e?.locale?.time_zone || t?.config?.time_zone !== e?.config?.time_zone || n.some((s, r) => s !== this.machineEntity(r))) && this.requestUpdate();
  }
  setConfig(e) {
    this.rawConfig = O(e) ? e : {}, this.config = tt(O(e) ? Ss(this.homeAssistant, e) : e), this.clearMachinePresses(), this.updateReadings(), this.requestUpdate();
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
    const t = this.config[ve[e].side];
    return [t.status, t.phase, t.remaining, t.estimatedEnd].find((s) => C(this.homeAssistant?.states, s?.entity))?.entity;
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
      this.cancelMachinePress(e), n && Fe(this, n);
      return;
    }
    if (!n && !s) return;
    const r = this.machinePresses.get(e), { clientX: a, clientY: o, timeStamp: c } = t;
    if (this.cancelMachinePress(e), r && c - r.time < zs && Math.hypot(r.x - a, r.y - o) < 24) {
      r.unload && this.confirmUnload(e, t);
      return;
    }
    if (t.detail > 1) return;
    const l = window.setTimeout(() => {
      this.machinePresses.delete(e), n && this.isConnected && !this.inEditor() && n === this.machineEntity(e) && Fe(this, n);
    }, zs);
    this.machinePresses.set(e, { time: c, x: a, y: o, unload: s, timer: l });
  }
  updateReadings() {
    const e = Date.now(), t = ve.map(({ side: r }, a) => {
      const o = this.config[r], c = lc(o, this.homeAssistant, e, this.observations[a]), l = this.doors[a], u = this.isConnected ? l.update(o, this.homeAssistant, c.state, () => this.updateReadings()) : c.state, d = o.unloadMode === "door" ? l.completedAt : c.completedAt;
      return this.homeAssistant && !this.inEditor() && this.confirmations[a].update(this.homeAssistant, r, o, u, d) ? { state: "ready" } : o.unloadMode === "door" && u === "unload" ? za(d, e) : u === c.state ? c : { state: u };
    });
    t.some(({ state: r, minutes: a, end: o, completedAt: c, elapsed: l }, u) => {
      const d = this.readings[u];
      return r !== d.state || a !== d.minutes || o !== d.end || c !== d.completedAt || l !== d.elapsed;
    }) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const s = Math.min(...t.map((r) => r.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(s) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), Math.min(s, 2147483647)));
  }
  render() {
    const e = this.config.infoPosition === "beside" || this.config.infoPosition === "auto" && this.isWide, { background: t } = this.config;
    return On("Buanderie", p`
      <div class="band" data-position=${this.config.infoPosition} data-finish=${this.config.finish}
        ?data-faint-background=${this.config.backgroundOpacity !== void 0 && this.config.backgroundOpacity <= 40}
        ?data-lateral=${e} ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${t !== "none" ? p`
          <div class="backdrop" data-background=${t} aria-hidden="true"><img src=${_c[t]} alt=""></div>
        ` : g}
        ${ve.map(({ side: n, image: s, plates: r }, a) => {
      const { state: o, minutes: c, end: l, elapsed: u } = this.readings[a], d = l === void 0 ? void 0 : Yo(l, this.homeAssistant), h = an[n], m = o === "unload" && !this.inEditor(), y = !this.inEditor() && !!this.machineEntity(a);
      return p`
            <section class=${n} data-state=${o} ?data-inspect=${y} aria-labelledby=${`${n}-name`}
              @click=${(b) => this.pressMachine(a, b)}>
              <h3 class="machine-name" id=${`${n}-name`}>${h}</h3>
              ${y ? p`
                <button class="machine-info" type="button" aria-label=${`Fiche Home Assistant · ${h}`}></button>
              ` : g}
              ${this.config.showAppliances ? p`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${r[this.config.finish]} alt="">
                    <div class="window ${n}" data-state=${o}>
                      <img class="drum" src=${s} alt="">
                    </div>
                  </div>
                </div>
              ` : g}
              <div class="details">
                <div class="info">
                  <p class="reading" title=${o === "ready" ? this.config.readyLabel : g}>
                    <span class="phase" aria-live="polite" role=${m ? "button" : g}
                      tabindex=${m ? "0" : g}
                      aria-label=${m ? `${h} à vider. Confirmer le vidage` : g}
                      @keydown=${(b) => {
        !b.repeat && (b.key === "Enter" || b.key === " ") && this.confirmUnload(a, b);
      }}>${o === "ready" ? this.config.readyLabel : xc[o]}</span>
                  </p>
                </div>
                <p class="timing" ?data-visible=${d !== void 0 || c !== void 0 || u !== void 0}>
                  ${l === void 0 || !d ? g : p`
                    <time class="end-slot estimated-end" datetime=${new Date(l).toISOString()}
                      title=${`Fin prévue le ${d.date} à ${d.time}`}>à <span class="time-value">${d.time}</span></time>
                  `}
                  ${c === void 0 ? g : p`
                    <span class="duration-slot">dans <span class="remaining">${_s(c)}</span></span>
                  `}
                  ${u === void 0 ? g : p`
                    <span class="elapsed">depuis <span class="time-value">${_s(u)}</span></span>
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
const Li = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  estimated_end: "Fin estimée (facultative)",
  unload: "Signal de vidage",
  door: "Capteur de porte"
}, Ac = ["phase", "remaining", "estimated_end", "unload"], bt = (i) => ({
  select: { options: Object.entries(i).map(([e, t]) => ({ value: e, label: t })), mode: "dropdown" }
});
function yt(i) {
  return typeof i == "string" ? i : O(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class Mc extends ue {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${ot}` };
  }
  setConfig(e) {
    tt(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return O(t) ? t : {};
  }
  updateConfig(e) {
    try {
      tt(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, xi(this, e), !0;
  }
  updateMachine(e, t, n) {
    const s = { ...this.machine(e) };
    if (n === void 0 ? delete s[t] : s[t] = n, Ot.some((r) => r === t) && Array.isArray(s.detected_sources)) {
      const r = s.detected_sources.filter((a) => a !== t);
      r.length ? s.detected_sources = r : delete s.detected_sources;
    }
    return this.updateConfig({ ...this.config, [e]: s });
  }
  updateDevice(e, t) {
    const { preset: n } = dn(this.hass, e, t);
    this.updateConfig({ ...this.config, [e]: Ea(this.machine(e), t, n) });
  }
  updateSource(e, t, n, s) {
    const r = this.machine(e)[t], a = typeof s == "string" && s.trim() ? n === "attribute" ? s : s.trim() : void 0;
    if (n === "entity" && (!a || !O(r))) {
      const c = a && t === "remaining" && r === void 0 ? { entity: a, format: "auto" } : a;
      this.updateMachine(e, t, c);
      return;
    }
    const o = O(r) ? { ...r } : { entity: yt(r) };
    a === void 0 ? delete o[n] : Object.assign(o, { [n]: a }), this.updateMachine(e, t, o);
  }
  selector(e, t, n, s, r) {
    return p`
      <ha-selector data-field=${e} .hass=${this.hass} .label=${t} .selector=${n}
        .value=${s} .required=${!1}
        @value-changed=${(a) => {
      a.stopPropagation(), r(a.detail.value);
    }}></ha-selector>
    `;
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
    const r = (n ? [.../* @__PURE__ */ new Set([...t, n])] : t).map((o) => {
      const c = C(this.hass?.devices, o);
      return { value: o, label: c?.name_by_user || c?.name || c?.model || o };
    }), a = this.allDevices.has(e) ? { device: {} } : { select: { options: r, mode: "dropdown" } };
    return this.selector(
      "device",
      "Appareil (facultatif)",
      a,
      n,
      (o) => this.updateDevice(e, typeof o == "string" && o ? o : void 0)
    );
  }
  sourcePicker(e, t, n, s) {
    const r = n[t], a = yt(r), o = t === "door" ? { filter: { domain: "binary_sensor" } } : {}, c = this.allEntities.has(e) ? o : { include_entities: a ? [.../* @__PURE__ */ new Set([...s, a])] : s };
    return this.selector(
      t,
      Li[t],
      { entity: c },
      a,
      (l) => this.updateSource(e, t, "entity", l)
    );
  }
  stateField(e, t, n) {
    const s = n[t], r = Array.isArray(s) ? s.join(`
`) : "";
    return p`
      <label class="mapping">
        <span>${oi[t]}</span>
        <textarea rows="1" data-state=${t} .value=${r} @change=${(a) => {
      const o = a.currentTarget, c = o.value.split(`
`).map((d) => d.trim()).filter(Boolean), l = this.machine(e).states, u = { ...O(l) ? l : on };
      c.length ? u[t] = c : delete u[t], this.updateMachine(e, "states", u) || (o.value = r);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e, t) {
    const n = this.machine(e), s = typeof n.device == "string" ? n.device : void 0, r = Pn(this.hass, e, s), { preset: a, ambiguous: o } = dn(this.hass, e, s), c = (f) => f !== "unload" || Ca(n), l = o.filter((f) => !n[f] && c(f)), u = (f) => this.sourcePicker(e, f, n, r.entities(f)), d = n.remaining, h = yt(d), m = O(d) ? d.format ?? "minutes" : "minutes", y = m === "auto" && h ? It(this.hass, {
      entity: h,
      attribute: O(d) && typeof d.attribute == "string" ? d.attribute.trim() : void 0
    }) : m, b = yt(n.phase), v = C(this.hass?.states, b)?.attributes.friendly_name, x = !s && this.config.automatic_sources === !0 ? Ta(this.hass, this.config)[e] : void 0, w = ["status", ...Ac].filter((f) => (f !== "unload" || t === "signal") && yt(n[f]));
    return p`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${an[e]}</summary>
        <div class="fields">
          ${s || Object.keys(this.hass?.devices ?? {}).length ? p`
            ${this.devicePicker(e, r.devices, s)}
            ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
          ` : g}
          ${x ? p`<p>Appareil détecté automatiquement ·
            ${C(this.hass?.devices, x)?.name_by_user || C(this.hass?.devices, x)?.name || x}
            <button type="button" class="complete" @click=${() => this.updateDevice(e, x)}>Conserver cet appareil</button></p>` : g}
          ${s && Ot.some((f) => a[f] && !n[f] && c(f)) ? p`
            <button type="button" class="complete" @click=${() => this.updateDevice(e, s)}>Compléter les sources</button>
          ` : g}
          ${u("status")}
          ${u("remaining")}
          ${b || h ? p`
            <div class="summary">
              ${b ? p`<p>Phase du cycle · ${typeof v == "string" ? v : b}</p>` : g}
              ${h ? p`<p>${y ? `Format du temps restant · ${rn[y]}` : "Choisir le format du temps restant dans Sources avancées."}</p>` : g}
            </div>
          ` : g}
          ${l.length ? p`<p>Plusieurs sources possibles pour ${l.map((f) => Li[f].toLowerCase()).join(", ")}.</p>` : g}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          <details>
            <summary>Sources avancées</summary>
            <div class="fields">
              ${u("phase")}
              ${this.selector(
      "unload_mode",
      "Mode de suivi du vidage",
      bt(ka),
      t,
      (f) => this.updateMachine(e, "unload_mode", f ?? "none")
    )}
              ${t === "signal" ? u("unload") : g}
              ${t === "door" ? p`
                ${u("door")}
                <p>Le passage de porte fermée à ouverte après la fin du cycle sert de signal de vidage.</p>
              ` : g}
              ${u("estimated_end")}
              ${h ? this.selector(
      "format",
      "Format du temps restant",
      bt(rn),
      m,
      (f) => this.updateSource(e, "remaining", "format", f)
    ) : g}
              ${w.map((f) => {
      const _ = n[f];
      return p`
                  <label class="attribute">
                    <span>Attribut · ${Li[f]}</span>
                    <input type="text" data-field=${`attribute-${f}`}
                      .value=${O(_) ? _.attribute ?? "" : ""}
                      @input=${($) => this.updateSource(e, f, "attribute", $.currentTarget.value)}>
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
    const { washer: e, dryer: t, background: n } = tt(this.config);
    return ki({
      sources: p`
        ${this.error ? p`<p class="error" role="alert">${this.error}</p>` : g}
        ${this.machineFields("washer", e.unloadMode)}
        ${this.machineFields("dryer", t.unloadMode)}`,
      appearance: p`
            ${this.selector("background", "Fond", bt(wa), n, (s) => {
        const r = { ...this.config, background: s ?? "none" };
        delete r.show_background, this.updateConfig(r);
      })}
            ${wi(this.config, (s, r) => {
        const a = { ...this.config };
        r === void 0 ? delete a[s] : a[s] = r, this.updateConfig(a);
      })}
            ${this.selector(
        "info_position",
        "Position des informations",
        bt(xa),
        this.config.info_position ?? "auto",
        (s) => this.updateConfig({ ...this.config, info_position: s ?? "auto" })
      )}
            ${this.selector(
        "finish",
        "Finition des machines",
        bt(_a),
        this.config.finish ?? "dark",
        (s) => this.updateConfig({ ...this.config, finish: s ?? "dark" })
      )}
            ${this.selector(
        "ready_label",
        "Libellé au repos",
        { text: { placeholder: oi.ready } },
        typeof this.config.ready_label == "string" ? this.config.ready_label : void 0,
        (s) => {
          const r = { ...this.config };
          typeof s == "string" && s.trim() ? r.ready_label = s : delete r.ready_label, this.updateConfig(r);
        }
      )}`,
      display: p`
            ${Object.entries($a).map(([s, r]) => p`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[s] !== !1}
                  @change=${(a) => this.updateConfig({ ...this.config, [s]: a.currentTarget.checked })}>
                ${r}
              </label>
            `)}`,
      advanced: p`
        <label class="scope"><input type="checkbox" .checked=${this.config.automatic_sources === !0}
          @change=${(s) => this.updateConfig({
        ...this.config,
        automatic_sources: s.currentTarget.checked
      })}> Détecter automatiquement les sources</label>
        ${["washer", "dryer"].map((s) => {
        const r = this.machine(s).states;
        return p`<details class="states" data-machine-states=${s}>
            <summary>${`Correspondances des états · ${an[s]}`}</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${qn.map((a) => this.stateField(s, a, O(r) ? r : on))}
            </div>
          </details>`;
      })}
      `
    });
  }
  static styles = [Ai, ee`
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
const di = yi(class extends vi {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (zn(i), this.key = e), t;
  }
}), Ke = {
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
function un(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function ui(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function Sc(i, e = []) {
  return Ke[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: ui(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: ui(i, n) }
  }] : []);
}
function hi(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function zc(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!O(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !hi(e.mask, !0) || e.layer !== void 0 && !hi(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Cc(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((a) => Math.round(a * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [a, o] = s, c = 1 - a - o, l = [3.2406 * a - 1.5372 * o - 0.4986 * c, -0.9689 * a + 1.8758 * o + 0.0415 * c, 0.0557 * a - 0.204 * o + 1.057 * c], u = Math.max(...l);
    if (u > 0) return `rgb(${l.map((d) => Math.round(255 * Math.max(0, d / u) ** (1 / 2.2))).join(",")})`;
  }
  const r = i.color_temp_kelvin;
  if (typeof r == "number" && Number.isFinite(r) && r > 0) {
    const a = Math.max(0, Math.min(1, (r - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + a * 119)},${Math.round(52 + a * 203)})`;
  }
  return e;
}
function Wt(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const r = e.attributes, a = Array.isArray(r.supported_color_modes) ? r.supported_color_modes : [r.color_mode], o = a.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), c = r.brightness, l = o && typeof c == "number" && Number.isFinite(c) ? Math.max(0, Math.min(255, c)) / 255 : 1, u = a.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: s * l, color: i.dynamic && u ? Cc(r, t) : t };
}
function Ec(i, e) {
  const t = new Set(i.map((c) => c.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (c) => {
    const l = C(n, c)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((u) => typeof u == "string") : [];
  }, r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function o(c) {
    const l = r.get(c);
    if (l) return l;
    const u = [c], d = new Set(u), h = /* @__PURE__ */ new Set();
    for (; u.length; ) {
      const y = u.pop(), b = s(y);
      b.length || h.add(y);
      for (const v of b)
        d.has(v) || (d.add(v), u.push(v));
    }
    d.delete(c);
    const m = { seen: d, leaves: h };
    return r.set(c, m), m;
  }
  return i.map((c) => {
    const l = C(n, c.entity);
    if (l?.state !== "on" || !s(c.entity).length) return Wt(c, l);
    const { seen: u, leaves: d } = o(c.entity), h = new Set(d);
    for (const y of u)
      if (t.has(y))
        for (const b of o(y).leaves) h.delete(b);
    for (const y of h)
      a.has(y) ? h.delete(y) : a.add(y);
    if (h.size === d.size) return Wt(c, l);
    let m = Wt(c);
    for (const y of h) {
      const b = Wt(c, C(n, y));
      b.power > m.power && (m = b);
    }
    return m;
  });
}
function N(i, e, t, n, s, r = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${r}"/>`;
}
const J = "#101426", ae = "url(#oak)", le = "url(#cloth)", hn = "url(#sky)", pi = (i) => N(i, 312, 10, 82, J), Es = pi(352) + pi(676) + N(335, 299, 369, 17, ae), Ts = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', Os = (i) => N(i, 253, 77, 60, le, 14), Ge = (i) => pi(i + 5) + pi(i + 86) + N(i, 259, 100, 79, le, 22), Tc = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + N(128, 306, 74, 87, ae, 21), Oc = N(385, 0, 3, 104, J) + N(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${J}"/>`, Hi = Array.from({ length: 5 }, (i, e) => N(300 + e * 58, 130, 56, 160, le)).join(""), Bt = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${J}" stroke="#637189" stroke-width="8"/>`, Nc = [0, 1, 2].map((i) => N(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, ae) + N(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, J)).join(""), _t = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", N(302, 228, 400, 149, le, 34) + Os(343) + Os(580) + N(282, 293, 445, 83, J, 24) + N(329, 309, 351, 35, le, 13) + N(449, 363, 83, 55, J) + N(382, 355, 214, 15, ae, 8)],
  cuisine: ["Cuisine", Hi + N(276, 54, 347, 127, ae) + N(280, 181, 339, 4, "#ffcb81") + Ts + N(245, 274, 482, 112, ae) + N(230, 268, 510, 13, "#bdb7b7") + N(325, 293, 126, 87, J) + N(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Ge(305) + Ge(588) + Es + Ge(394) + N(485, 239, 42, 60, ae, 20) + N(496, 224, 19, 25, ae)],
  chambre: ["Chambre", N(264, 188, 358, 183, ae, 34) + N(280, 235, 152, 74, "#e1c4ab", 24) + N(447, 235, 151, 74, "#bcaeae", 24) + N(245, 286, 479, 109, le, 27) + N(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", Es + N(511, 233, 19, 68, J) + N(411, 147, 222, 130, J, 9) + N(417, 153, 210, 115, hn) + Ge(379) + N(368, 227, 122, 98, le, 19)],
  bains: ["Salle de bains", Hi + Ts + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${le}"/>` + N(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Hi + N(349, 203, 117, 139, "#c2cad4", 14) + N(389, 311, 98, 79, le, 10) + N(353, 283, 229, 77, "#a4adbf", 38) + N(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", N(288, 187, 403, 202, le) + N(271, 171, 437, 22, ae) + Bt(391, 300) + Bt(586, 300) + N(299, 201, 380, 22, J) + N(479, 111, 77, 60, le, 14)],
  garage: ["Garage", N(232, 56, 493, 335, J) + Array.from({ length: 6 }, (i, e) => N(240, 65 + e * 50, 478, 47, le)).join("") + Bt(357, 345) + Bt(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + N(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", N(311, 48, 203, 342, ae) + N(470, 211, 31, 8, "#f4c985") + N(536, 306, 159, 82, J) + N(523, 291, 184, 20, ae)],
  couloir: ["Couloir", Nc + N(398, 125, 125, 195, hn) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", N(0, 247, 800, 9, J) + Array.from({ length: 10 }, (i, e) => N(20 + e * 80, 251, 5, 120, J)).join("") + Ge(290) + Ge(579) + N(470, 304, 10, 95, J) + N(409, 299, 134, 11, ae)]
}, Ns = /* @__PURE__ */ new Map();
function pn(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = Ns.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (r, a) => N(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + N(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${N(0, 0, 800, 450, hn)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : N(-117, -240, 635, 611, "url(#wall)") + N(532, 0, 10, 375, J) + N(738, 0, 14, 375, J)}
    ${N(0, 368, 800, 83, J)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${Tc}${_t[i][1]}${Oc}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return Ns.set(i, s), s;
}
function Oa(i, e = !1) {
  if (hi(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function qc(i) {
  if (i === void 0) return;
  if (!O(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(_t, i.scene) || i.url !== void 0) || i.url !== void 0 && !Oa(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(Ke, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${un(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (zc(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function Ic(i, e) {
  const t = i.cozy ? ui(i.cozy) : i.scene ? pn(i.scene) : i.url;
  if (!t) return g;
  const n = i.x ?? 50, s = i.y ?? 50;
  return di(t, p`<div class="scene" aria-hidden="true" style=${H({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${H({
    left: `${n}%`,
    top: `${s}%`,
    transformOrigin: `${n}% ${s}%`,
    transform: `translate(${-n}%,${-s}%) scale(${(i.zoom ?? 100) / 100})`,
    opacity: String((i.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(r) => {
    const a = r.currentTarget, o = a.parentElement;
    a.naturalHeight && o && (o.style.setProperty("--ratio", String(a.naturalWidth / a.naturalHeight)), o.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((r, a) => {
    const o = e[a], c = r.mask ?? r.layer, l = c ? `url("${c}")` : void 0;
    return p`<div class="emitter" data-kind=${r.layer ? "layer" : r.mask ? "mask" : "halo"}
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
const Pc = ee`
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
`, Dc = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, jc = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function U(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function pe(i) {
  return U(i) && i?.mode !== "console";
}
function Na(i, e) {
  if (!O(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Dc, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(jc, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Le = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, qa = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Ia = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, me = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, we = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function it(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function nt(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Rc(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, r, a] of [
    [e, qa, me, "Éclairages"],
    [t, Ia, we, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!O(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (o) => n[o] !== void 0 && typeof n[o] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (n.readings !== void 0) {
        if (!O(n.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [o, c] of Object.entries(n.readings)) {
          if (!Object.hasOwn(r, o)) throw new Error(`Information inconnue : ${o}.`);
          Na(c, o);
        }
      }
    }
  if (O(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !nt("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !nt("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (O(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !nt("climate", t.entity) || t.modes !== void 0 && (!O(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(Le, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const Nt = "noctis-room-card", qs = `custom:${Nt}`, mn = "noctis-room-card-editor", de = [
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
], Pa = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Da = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, ja = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, Ra = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, qt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, Fc = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, Ye = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: qt.garage
};
function Dn(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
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
}, Lc = de.filter((i) => "coverClasses" in i);
function Fa(i) {
  return Lc.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function fn(i) {
  return i === "doors" || i === "windows";
}
const Is = Object.keys(Xe);
function gn(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...Is.slice(0, -2), "lighting", "climate"] : Is;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function kt(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Qe(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const bn = "auto", Hc = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function Pt(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function La(i) {
  if (!O(i) || i.type !== qs)
    throw new Error(`Type de carte attendu : ${qs}.`);
  if (vo(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const t of ["name", "area", "area_icon", "ambient_device"])
    if (i[t] != null && typeof i[t] != "string")
      throw new Error(`Le champ ${t} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(Pa, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const t of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...de.map(({ field: n }) => n)])
    if (i[t] !== void 0 && typeof i[t] != "boolean")
      throw new Error(`Le champ ${t} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!O(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const t of de) {
      const n = i.metrics[t.key];
      if (n === void 0) continue;
      if (!O(n)) throw new Error(`Réglages invalides : ${t.label}.`);
      if (Na(n, t.label), n.opening_icon !== void 0 && (t.key !== "doors" && t.key !== "windows" || typeof n.opening_icon != "string" || !Object.hasOwn(qt, n.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${t.label}.`);
      if (n.opening_visibility !== void 0 && (!("coverClasses" in t) || typeof n.opening_visibility != "string" || !Object.hasOwn(Fc, n.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${t.label}.`);
      if (n.active_only !== void 0 && (t.key !== "presence" || typeof n.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (n.show_trend !== void 0 && (t.key !== "temperature" || typeof n.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${t.label}.`);
      if (Ha(t) && n.precision !== void 0 && (typeof n.precision != "number" || !Number.isInteger(n.precision) || n.precision < 0 || n.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const s = n.entities;
      if (s !== void 0 && (!Array.isArray(s) || t.domain === "sensor" && s.length > 1 || s.some((r) => typeof r != "string" || !Hc.test(r) || !Pt(t, r))))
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
        if (!O(n) || !Dn(n.entity) || t.has(n.entity) || n.type !== void 0 && (typeof n.type != "string" || n.type !== "auto" && n.type !== "custom" && !Object.hasOwn(Ye, n.type)) || n.visibility !== void 0 && n.visibility !== "always" && n.visibility !== "open" || n.legacy_group !== void 0 && n.legacy_group !== "doors" && n.legacy_group !== "windows" || [n.icon, n.open_icon].some((s) => s !== void 0 && typeof s != "string"))
          throw new Error("Ouverture invalide ou en double.");
        t.add(n.entity);
      }
    }
  }
  if (Rc(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((t) => typeof t != "string" || !Object.hasOwn(Xe, t)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(Da, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(ja, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(Ra, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (qc(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
}
function Uc(i) {
  La(i);
  const e = { ...i };
  e.history?.style === "wave" && (e.history = { ...e.history, style: "fine" });
  const t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), i.name == null && delete e.name, i.area == null && delete e.area, i.area_icon == null && delete e.area_icon, e;
}
function Ha(i) {
  return i.key === "temperature";
}
function Wc(i) {
  return de.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return Yt(i, e) && U(t) && t?.opening_visibility !== "hidden";
  });
}
function Ps(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function Yt(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const Ua = /* @__PURE__ */ Symbol.for(""), Bc = (i) => {
  if (i?.r === Ua) return i?._$litStatic$;
}, Ds = (i, ...e) => ({ _$litStatic$: e.reduce((t, n, s) => t + ((r) => {
  if (r._$litStatic$ !== void 0) return r._$litStatic$;
  throw Error(`Value passed to 'literal' function must be a 'literal' result: ${r}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`);
})(n) + i[s + 1], i[0]), r: Ua }), js = /* @__PURE__ */ new Map(), Vc = (i) => (e, ...t) => {
  const n = t.length;
  let s, r;
  const a = [], o = [];
  let c, l = 0, u = !1;
  for (; l < n; ) {
    for (c = e[l]; l < n && (r = t[l], (s = Bc(r)) !== void 0); ) c += s + e[++l], u = !0;
    l !== n && o.push(r), a.push(c), l++;
  }
  if (l === n && a.push(e[n]), u) {
    const d = a.join("$$lit$$");
    (e = js.get(d)) === void 0 && (a.raw = a, js.set(d, e = a)), t = o;
  }
  return i(e, ...t);
}, Gc = Vc(p);
const Rs = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) n.set(i[s], s);
  return n;
}, st = yi(class extends vi {
  constructor(i) {
    if (super(i), i.type !== Ce.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const s = [], r = [];
    let a = 0;
    for (const o of i) s[a] = n ? n(o, a) : a, r[a] = t(o, a), a++;
    return { values: r, keys: s };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const s = qr(i), { values: r, keys: a } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = a, r;
    const o = this.ut ??= [], c = [];
    let l, u, d = 0, h = s.length - 1, m = 0, y = r.length - 1;
    for (; d <= h && m <= y; ) if (s[d] === null) d++;
    else if (s[h] === null) h--;
    else if (o[d] === a[m]) c[m] = Pe(s[d], r[m]), d++, m++;
    else if (o[h] === a[y]) c[y] = Pe(s[h], r[y]), h--, y--;
    else if (o[d] === a[y]) c[y] = Pe(s[d], r[y]), pt(i, c[y + 1], s[d]), d++, y--;
    else if (o[h] === a[m]) c[m] = Pe(s[h], r[m]), pt(i, s[d], s[h]), h--, m++;
    else if (l === void 0 && (l = Rs(a, m, y), u = Rs(o, d, h)), l.has(o[d])) if (l.has(o[h])) {
      const b = u.get(a[m]), v = b !== void 0 ? s[b] : null;
      if (v === null) {
        const x = pt(i, s[d]);
        Pe(x, r[m]), c[m] = x;
      } else c[m] = Pe(v, r[m]), pt(i, s[d], v), s[b] = null;
      m++;
    } else Ei(s[h]), h--;
    else Ei(s[d]), d++;
    for (; m <= y; ) {
      const b = pt(i, c[y + 1]);
      Pe(b, r[m]), c[m++] = b;
    }
    for (; d <= h; ) {
      const b = s[d++];
      b !== null && Ei(b);
    }
    return this.ut = a, zn(i, c), se;
  }
}), [Zc, , Jc] = Mi("temperature", !1), [Kc, , Yc] = Mi("temperature", !0);
function Xc(i) {
  return i >= 225 && i < 410;
}
function jn(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const Wa = 54;
function Qc(i, e, t, n = 56, s = 8) {
  const r = (c) => Math.max(2, Math.round((c + s) / (n + s))) * (n + s) - s, a = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: r(a ? (i - jn(i)) / e : i / e + (t === "overlay" ? 0 : Wa)), side: a };
}
function Fs(i, e, t, n) {
  const { width: s, height: r } = i, a = s >= 148 && r >= 100 && (e === "side" || e === "auto" && r > s * 1.35), o = n && (e === "overlay" || !a && r < 114), c = a ? jn(s) : s, l = Math.max(0, Math.min(5, Math.floor((Math.min(c, r) - 44) / 2))), u = Math.max(0, c - 2 * l), d = 47, h = !a && !n, m = a ? Math.floor((r - 2 * l + 3) / d) : Math.max(1, Math.min(2, Math.floor((r * (n ? 0.4 : 1) - (h ? 0 : 2 * l) + 3) / d))), y = t.reduce((A, z) => A + (z.preferred ?? z.width) + 3, -3), b = !a && !n && m > 1 && Xc(s) && t.length > 1 && y > u, v = /* @__PURE__ */ new Map(), x = () => {
    const A = [[]];
    let z = u;
    for (const { key: T } of t) {
      const I = v.get(T);
      if (I === void 0) continue;
      const P = A.at(-1);
      (z < I || a && P.length || b && P[0] === "title") && (A.push([]), z = u), A.at(-1).push(T), z -= I + 3;
    }
    return A;
  }, w = [...t].sort((A, z) => A.priority - z.priority);
  for (const { key: A, minimum: z } of w)
    A !== "more" && z > u || (v.set(A, Math.min(z, u)), x().length > m && v.delete(A));
  const f = x().length;
  for (const { key: A, width: z, alternatives: T } of w) {
    const I = v.get(A);
    if (I !== void 0) {
      for (const P of T ?? [z])
        if (!(P > u)) {
          if (v.set(A, P), x().length <= f) break;
          v.set(A, I);
        }
    }
  }
  const _ = w.find((A) => A.fallback);
  !v.size && _ && u > 0 && v.set(_.key, u);
  const $ = v.size ? x() : [], k = $.length * d - 3, M = h ? Math.max(0, Math.min(l, Math.floor((r - k) / 2))) : l, S = $.length ? a ? c : Math.min(r, k + M * 2) : 0;
  return { rows: $, widths: v, side: a, overlay: o, padding: l, blockPadding: M, size: S };
}
const el = ee`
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
  .value-with-trend { display:inline-flex; align-items:center; gap:2px; min-inline-size:0 }
  .trend { display:grid; place-items:center; flex:none; color:var(--noctis-muted) }
  .trend svg { display:block; inline-size:14px; block-size:14px }
  [data-emphasis] .trend svg { inline-size:16.8px; block-size:16.8px }
  .trend[data-trend=up] { color:${ne(Jc)} }
  .trend[data-trend=down] { color:${ne(Zc)} }
  :host([noctis-light-theme]) :is(.content,.band:not([data-immersive]),.band[data-faint-background]) .trend[data-trend=up] {
    color:${ne(Yc)};
  }
  :host([noctis-light-theme]) :is(.content,.band:not([data-immersive]),.band[data-faint-background]) .trend[data-trend=down] {
    color:${ne(Kc)};
  }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .console-access { font-size:12px; min-inline-size:0; padding-inline:0; overflow:hidden }
`, Y = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function tl({ width: i, height: e }, t, n, s, r) {
  const { padding: a, gap: o, titleHeight: c, areaHeight: l, metricHeight: u } = Y, d = i - 2 * a, h = e - 2 * a, m = Math.max(0, Math.floor((h + o) / (u + o))), y = n === "vertical" || n === "manual", b = (x) => {
    const w = (d - (x - 1) * o) / x, f = t.flatMap(({ widths: T }, I) => {
      const P = T.findIndex((V) => V <= w);
      return P < 0 ? [] : [{ index: I, variant: P }];
    }).slice(0, x * m), _ = Math.min(x, Math.max(1, f.length)), $ = Math.ceil(f.length / _);
    let k = h - $ * u - Math.max(0, $ - 1) * o;
    const M = c + (f.length ? o : 0), S = s && d >= 28 && k >= M;
    S && (k -= M);
    const A = l + (S || f.length ? o : 0), z = r && d >= 28 && k >= A;
    return {
      columns: _,
      visible: f,
      showTitle: S,
      showArea: z,
      degradation: f.reduce((T, { variant: I }) => T + I, 0)
    };
  };
  let v = b(1);
  for (let x = 2; x <= t.length; x++) {
    const w = b(x), f = w.visible.length - v.visible.length, _ = Number(w.showTitle) - Number(v.showTitle), $ = (w.columns - v.columns) * (y ? -1 : 1), k = v.degradation - w.degradation;
    (f || _ || (n === "auto" ? k || $ : $ || k) || Number(w.showArea) - Number(v.showArea)) > 0 && (v = w);
  }
  return v;
}
function $e(i, e = !1, t = "", n = !1, s) {
  const r = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/), a = i.value ? p`<bdi class="value">${r ? p`${r[1]}<span class="measure-unit">${r[2]}</span>` : i.value}</bdi>` : g;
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
    ${s && i.value ? p`<span class="value-with-trend">${a}${s}</span>` : a}
    ${i.kind === "icon" && !i.value ? s : g}
  `;
}
function mi(i, e, t, n = !1) {
  const s = t?.content ?? "text", r = t?.mode === "console" ? "full" : t?.mode ?? "auto", a = { icon: e.icon, statusIcon: e.statusIcon };
  if (!U(t)) return [];
  if (r === "symbol") return [{ kind: "icon", ...a }];
  if (r === "value")
    return Ui(e, n);
  if (r === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const d = Ui(e, n);
      return [...d.map((h) => ({ ...h, ...a })), ...d];
    }
    return [{ kind: "icon", ...a }];
  }
  const o = [], c = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && r !== "compact" && o.push({ ...c, ...a }), r === "full" && o.push(c), s === "both" && o.push({ ...l, ...a }), r === "auto" && o.push(c), o.push(l);
  const u = Ui(e, n);
  return s === "both" && i.domain === "sensor" && o.push(...u.map((d) => ({ ...d, ...a }))), o.push(...u), s === "both" && i.domain !== "sensor" && o.push({ kind: "icon", ...a }), o;
}
function Ui(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const Ls = /* @__PURE__ */ new WeakMap();
function Dt(i, e) {
  const t = i?.entities;
  if (!t || !e || !C(i.areas, e)) return [];
  let n = Ls.get(t);
  if (!n || n.devices !== i.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const r of Object.keys(t).sort()) {
      const a = t[r];
      if (!a || a.hidden || a.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(r)) continue;
      const o = a.area_id || C(i.devices, a.device_id)?.area_id;
      if (!o) continue;
      const c = s.get(o);
      c ? c.push(r) : s.set(o, [r]);
    }
    n = { devices: i.devices, ids: s }, Ls.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function yn(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of Dt(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = C(i?.states, n), r = s?.attributes.device_class;
    typeof r == "string" && r ? t.set(n, r) : W(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function il(i, e, t) {
  return Pt(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function Ba(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && Pt(i, t));
}
function zi(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!il(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function fi(i, e, t) {
  const n = Dt(i, e).filter((r) => r.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = C(i?.states, n[0]);
  return s && zi(t, n[0], s) ? n : [];
}
function vn(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && Pt(i, t) ? t : void 0;
}
function Wi(i, e, t) {
  const n = new Set(Dt(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, r]) => {
    if (!r || !(typeof e != "string" ? Pt(e, s) : e === "opening" ? Dn(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const a = r.attributes.friendly_name;
    return [{
      id: s,
      label: typeof a == "string" && a !== s ? `${a} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? Va(i, s, r) : zi(e, s, r)
    }];
  }).sort((s, r) => Number(r.local) - Number(s.local) || s.label.localeCompare(r.label));
}
const Hs = /* @__PURE__ */ new WeakMap();
function Va(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (Hs.get(n) ?? /* @__PURE__ */ new Set());
  return t && zi("opening", e, t) ? (s && n && (s.add(e), Hs.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || W(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function Ga(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (Fa(e).length) return [];
  const t = Za(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function Za(i, e) {
  return Dt(i, e).filter((t) => Dn(t) && Va(i, t, C(i?.states, t)));
}
function Ja(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function nl(i, e, t) {
  const n = W(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? Ja(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function Ka(i, e) {
  const t = W(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function sl(i, e) {
  const t = C(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? Ka(e.entity, t) : void 0, r = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", a = t?.attributes.device_class, o = a === "window" ? Ye.window : a === "garage" || a === "garage_door" ? Ye.garage : Ye.door, c = e.type && e.type !== "auto" && e.type !== "custom" ? Ye[e.type] : o, l = r === "unknown" ? "mdi:help-circle-outline" : r === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? c[r] : r === "open" && e.open_icon?.trim() || e.icon?.trim() || o[r], u = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, d = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[r];
  return { status: r, icon: l, label: u, description: d };
}
function Ya(i, e, t, n, s, r) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, o = i?.connected !== !1, c = t?.entities ?? Array.from(s).filter(([f, _]) => {
    if (_ === void 0) return !1;
    const $ = C(i?.states, f);
    return $ && zi(e, f, $);
  }).map(([f]) => f), l = vn(e, n), u = t?.entities ?? (l ? [l] : c.length === 1 ? c : []), d = u.map((f) => C(i?.states, f)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [f, _] of d.entries()) {
      const $ = nl(i, _, Ha(e) ? t?.precision ?? 1 : void 0);
      if ($ !== void 0)
        return r?.push(u[f]), o ? { value: $, compactValue: $, icon: h || e.icon, unavailable: !1 } : a;
    }
    return u.length && r?.push(u[0]), a;
  }
  const m = u.map((f, _) => Ka(f, d[_]));
  r?.push(...u);
  const y = m.includes(!0), b = "coverClasses" in e, v = t?.opening_icon ? qt[t.opening_icon] : void 0, x = !t?.entities && !l && Ba(e, s);
  if (!o || !y && (x || !m.length || m.includes(void 0))) {
    const f = b && !x && o && d.length > 0 && d.every((k) => k && k.state !== "unavailable"), _ = b ? {
      ...a,
      opening: f ? "unknown" : "unavailable",
      ...f ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, $ = v?.closed ?? h;
    return $ ? { ..._, icon: $, statusIcon: _.icon } : _;
  }
  const w = y ? v?.open ?? e.icon : v?.closed ?? e.inactiveIcon;
  return {
    value: y ? e.active : e.inactive,
    compactValue: y ? e.compactActive : e.compactInactive,
    icon: v ? w : h || w,
    statusIcon: !v && h ? w : void 0,
    unavailable: !1,
    active: y,
    opening: b ? y ? "open" : "closed" : void 0
  };
}
function je(i, e, t, n, s = n, r) {
  if (!U(t)) return;
  const a = t?.icon?.trim(), o = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, c = {
    value: n,
    compactValue: s,
    icon: a || r || e.icon,
    statusIcon: a ? r : void 0,
    unavailable: n === "Indisponible"
  };
  c.unavailable && (c.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (a || e === we.mode ? "both" : "text") }, [u] = mi(o, c, l), [d] = !t?.mode || t.mode === "auto" ? mi(o, c, { ...l, mode: "compact" }) : [u], h = e === we.mode ? "mode" : e === we.target_temperature ? "setpoint" : e === we.current_temperature ? "equipment-temperature" : e === me.power ? "power" : e === me.brightness ? "brightness" : e === me.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: pe(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${o.label} : ${n}`,
    normal: u,
    narrow: d,
    powerIcon: e === me.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? r : void 0
  });
}
const al = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Rn = ["hs", "xy", "rgb", "rgbw", "rgbww"], Vt = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, rl = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function Xa(i) {
  return C(rl, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function Q(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function Qa(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function er(i, e, t, n, s, r) {
  const a = Q(n), o = Q(s);
  if (a === void 0 || o === void 0 || o < a) return;
  const c = Q(t);
  return { type: "number", key: i, label: e, value: c !== void 0 && c >= a && c <= o ? c : void 0, min: a, max: o, step: r };
}
function $n(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function Us(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function ol(i, e) {
  const t = String(i.attributes.color_mode), n = $n(e), s = $n(i.attributes.rgb_color);
  if (i.state !== "on" || !Rn.includes(t) || !n || !s) return !1;
  const r = t === "hs" || t === "xy", a = (l) => r ? Math.max(...l) / 255 : 1, o = a(s), c = a(n);
  return o > 0 && c > 0 && s.every(
    (l, u) => Math.abs(l / o - n[u] / c) <= 2
  );
}
function cl(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Le, i) ? Le[i] : i;
}
function Fn(i, e, t) {
  const n = t.global_entity, s = fi(i, e, "light").filter((a) => a !== n), r = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((a) => a !== n && nt("light", a)).map((a) => ({ id: a, global: !1 }));
  return nt("light", n) && r.unshift({ id: n, global: !0 }), r;
}
function tr(i) {
  const e = Qa(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => al.includes(t)),
      show_color: e.some((t) => Rn.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function ir(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? Qa(i.attributes.hvac_modes) : void 0, t = Q(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(Vt.targetTemperature),
    range: n(Vt.targetRange),
    on: n(Vt.turnOn),
    off: n(Vt.turnOff)
  };
}
function ll(i, e, t) {
  const n = e.attributes, s = tr(e), r = e.state === "on", a = r ? "Allumé" : "Éteint", o = i.readings?.power;
  if (U(o) && (t.power = r ? "on" : "off"), t.compactIcon = o?.icon && pe(o) ? o.icon : r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", r && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), je(
    t,
    me.power,
    o,
    a,
    a,
    r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const c = U(o) ? [r ? "off" : "on"] : ["on", "off"];
    for (const l of c)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (u) => u.state === l
      });
  }
  if (s?.show_brightness) {
    const c = Q(n.brightness), l = c === void 0 ? void 0 : Math.max(1, Math.round(c * 100 / 255));
    e.state === "on" && l !== void 0 && (pe(i.readings?.brightness) && (t.compactValue = `${l}%`), je(t, me.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
      confirmed: (u, d) => u.state === "on" && typeof d.brightness_pct == "number" && Math.abs((Q(u.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const c = Rn.includes(String(n.color_mode)) ? $n(n.rgb_color) : void 0;
    e.state === "on" && c && je(t, me.color, i.readings?.color, Us(c)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: c && U(i.readings?.color) ? Us(c) : void 0
      }],
      confirmed: (l, u) => ol(l, u.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const c = n.color_mode === "color_temp" ? Q(n.color_temp_kelvin) : void 0, l = er(
      "color_temp_kelvin",
      "Température de couleur (K)",
      U(i.readings?.color_temperature) ? c : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && c !== void 0 && je(t, me.color_temperature, i.readings?.color_temperature, `${c} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (u, d) => u.state === "on" && u.attributes.color_mode === "color_temp" && u.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function dl(i, e, t, n, s) {
  const r = n.attributes, a = it(e), o = ir(n), c = o.modes ?? [], l = o.range && (!o.single || n.state === "heat_cool" || Q(r.temperature) === void 0 && Q(r.target_temp_low) !== void 0 && Q(r.target_temp_high) !== void 0), u = o.single && n.state !== "heat_cool" && !l, d = typeof r.temperature_unit == "string" ? r.temperature_unit : i?.config?.unit_system?.temperature, h = (b) => {
    const v = Q(r[b]);
    return v === void 0 ? "Indisponible" : Ja(i, v, t, d);
  }, m = e.show_mode !== !1 && U(e.readings?.mode), y = e.show_target_temperature !== !1 && U(e.readings?.target_temperature);
  if (m || e.display || a.explicit) {
    const b = cl(n.state), [v, x] = Xa(n.state), w = n.state !== "off" ? v : c.includes("heat_cool") || c.includes("cool") && c.includes("heat") ? "mdi:sun-snowflake" : c.includes("cool") ? "mdi:snowflake" : c.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: b, color: x }, s.compactIcon = e.readings?.mode?.icon || w, m && (s.mode = s.bandMode, je(s, we.mode, e.readings?.mode, b, b, w));
  }
  if (e.show_current_temperature !== !1 && je(s, we.current_temperature, e.readings?.current_temperature, h("current_temperature")), (y || a.band_targets) && (l || u)) {
    const b = a.explicit || e.display ? a.band_targets : pe(e.readings?.target_temperature);
    b && n.state !== "off" && !l && Q(r.temperature) !== void 0 && (s.compactValue = h("temperature").replace(/\s/g, "")), b && n.state !== "off" && l && Q(r.target_temp_low) !== void 0 && Q(r.target_temp_high) !== void 0 && (s.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), y && je(s, we.target_temperature, e.readings?.target_temperature, l ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!m || n.state === "off") && o.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (b) => b.state !== "off"
  }), e.show_turn_off !== !1 && (o.off || c.includes("off"))) {
    const b = o.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: b ? "turn_off" : "set_hvac_mode",
      data: b ? void 0 : { hvac_mode: "off" },
      pressed: m ? n.state === "off" : void 0,
      confirmed: (v) => v.state === "off"
    });
  }
  for (const [b, v] of Object.entries(Le))
    !c.includes(b) || e.modes?.[b] === !1 || s.commands.push({
      key: `mode_${b}`,
      label: v,
      service: "set_hvac_mode",
      data: { hvac_mode: b },
      pressed: m ? n.state === b : void 0,
      confirmed: (x) => x.state === b
    });
  if (e.show_setpoint !== !1 && (l || u)) {
    const b = Q(r.target_temp_step), x = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: w, label: f }) => er(
      w,
      d ? `${f} (${d})` : f,
      y ? r[w] : void 0,
      r.min_temp,
      r.max_temp,
      b !== void 0 && b > 0 ? b : "any"
    ));
    x.every((w) => w !== void 0) && s.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: x.map((w) => ({ ...w, unit: d })),
      mode: n.state,
      confirmed: (w, f) => w.state === n.state && x.every(({ key: _ }) => Math.abs((Q(w.attributes[_]) ?? 1 / 0) - Number(f[_])) < 1e-6)
    });
  }
}
function wn(i, e, t = !1) {
  const n = [], s = (l, u, d = !1) => {
    const h = C(i?.states, u), m = i?.connected !== !1 && W(h) !== void 0 && (l !== "light" || h?.state === "on" || h?.state === "off"), y = h?.attributes.friendly_name, b = typeof y == "string" && y.trim() ? y : u, v = {
      id: u,
      domain: l,
      label: d ? `Éclairage global : ${b}` : b,
      available: m,
      readings: [],
      commands: []
    };
    m && h && (l === "light" && r && ll(r, h, v), l === "climate" && a && dl(i, a, e.metrics?.temperature?.precision ?? 1, h, v), (l === "light" ? r : a)?.enabled === !1 && (v.commands = [])), (!m || v.readings.length || v.commands.length || t && (d || l === "climate")) && n.push(v);
  }, { lighting: r, climate: a } = e;
  if (r && (r.enabled !== !1 || r.information) && Object.keys(me).some((l) => r[`show_${l}`] !== !1 || U(r.readings?.[l])))
    for (const { id: l, global: u } of Fn(i, e.area, r)) s("light", l, u);
  const o = a?.auto_entity ? fi(i, e.area, "climate") : [], c = a?.entity ?? (o.length === 1 ? o[0] : void 0);
  if (a && (a.enabled !== !1 || a.information) && nt("climate", c)) {
    const l = [
      a.show_mode !== !1 && U(a.readings?.mode),
      a.show_current_temperature !== !1 && U(a.readings?.current_temperature),
      a.show_target_temperature !== !1 && U(a.readings?.target_temperature),
      a.show_setpoint,
      a.show_turn_on,
      a.show_turn_off
    ];
    (it(a).explicit || l.some((u) => u !== !1) || Object.keys(Le).some((u) => a.modes?.[u] !== !1)) && s("climate", c);
  }
  return n;
}
function nr(i, e, t) {
  const n = { ...i.data };
  for (const s of i.fields ?? []) {
    const r = e.get(s.key);
    if (!r?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(r) || r === "#000000") return;
      n[s.key] = [1, 3, 5].map((a) => Number.parseInt(r.slice(a, a + 2), 16));
    } else {
      const a = Number(r), o = s.step === "any" ? 0 : (a - s.min) / s.step, c = s.key === t && a === s.value;
      if (!Number.isFinite(a) || a < s.min || a > s.max || !c && Math.abs(o - Math.round(o)) > 1e-6) return;
      n[s.key] = a;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function Ws(i, e) {
  if (i.key !== "temperature" && i.key !== "range" || i.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let n;
  for (const s of i.fields ?? []) {
    if (s.type !== "number" || s.value === void 0) return;
    let r = s.value;
    if (s.key === e.field) {
      if (r !== e.displayed) return;
      if (s.step === "any") r += e.direction * 0.5;
      else {
        const a = (r - s.min) / s.step, o = Math.round(a), c = Math.abs(a - o) <= 1e-6 ? o + e.direction : e.direction === 1 ? Math.ceil(a) : Math.floor(a);
        r = s.min + c * s.step;
      }
      r = Number(r.toFixed(8));
    } else n = s.key;
    t.set(s.key, String(r));
  }
  if (t.has(e.field)) return nr(i, t, n);
}
function xn(i, e, t, n, s) {
  return p`<select class="room-detail-picker" aria-label=${e} title=${e} ?disabled=${n}
    data-band-focus=${s ?? g}
    @change=${(r) => {
    r.stopPropagation();
    const a = r.currentTarget, o = a.value;
    a.value = "", i.some((c) => c.id === o) && t(o);
  }}>
    <option value="" selected disabled>Choisir une entité</option>
    ${i.map(({ id: r, label: a }) => p`<option value=${r}>${a === r ? a : `${a} · ${r}`}</option>`)}
  </select>`;
}
function At(i, e, t, n, s, r, a = e, o) {
  return i.length > 1 ? p`<span class=${`${s} room-detail-choice`} title=${a}>
    <span aria-hidden="true">${r}</span>${xn(i, e, t, n, o)}
  </span>` : p`<button type="button" class=${s} aria-label=${e} title=${a}
    data-band-focus=${o ?? g}
    ?disabled=${n || !i.length} @click=${(c) => {
    c.stopPropagation(), c.detail <= 1 && i[0] && t(i[0].id);
  }}>${r}</button>`;
}
const ul = ee`
  .room-detail-choice { position:relative; cursor:pointer }
  .room-detail-choice > [aria-hidden=true] { min-width:0; display:contents }
  select.room-detail-picker {
    opacity:0; cursor:pointer; position:absolute; inset:0; width:100%; height:100%; z-index:2;
  }
  .room-detail-choice:has(.room-detail-picker:focus-visible) {
    outline:2px solid var(--noctis-focus); outline-offset:-2px;
  }
`, hl = 12e3, pl = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function Bs(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && C(
    C(i.services, e),
    t
  ));
}
class ml {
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
      const s = C(e.states, t);
      !s || W(s) === void 0 || (n.command.mode !== void 0 && s.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(s, n.data) && this.finish(t, n, "État confirmé."));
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
  async activate(e, t, n, s, r, a, o) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || a || !s || this.pending.has(t)) return;
    const c = r(), l = wn(c, s).find((v) => v.id === t), u = l?.commands.find((v) => v.key === n);
    if (!l || !u || u.pressed || !c?.callService || !Bs(c, l.domain, u.service)) return;
    const d = e.currentTarget.closest(".command");
    if (u.mode !== void 0 && !o && d?.getAttribute("data-mode") !== u.mode) return;
    const h = d?.querySelectorAll("input") ?? [], m = o ? Ws(u, o) : nr(u, new Map(Array.from(h, ({ name: v, value: x }) => [v, x])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const y = C(c.states, t);
    if (y && u.confirmed(y, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const b = {
      command: u,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, b, "État non confirmé dans le délai prévu."), hl)
    };
    this.pending.set(t, b), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(l.domain, u.service, m, { entity_id: t }, !1), this.pending.get(t) !== b) return;
      b.acknowledged = !0, b.uncertain ? this.finish(t, b, b.uncertain) : this.updateStates(r());
    } catch (v) {
      const x = O(v) && ["unauthorized", "forbidden", "permission_denied"].includes(String(v.code));
      this.finish(t, b, x ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, n, s) {
    const { id: r, label: a } = e, o = this.pending.has(r), c = (d) => s(d, r, t.key), l = `${t.label} — ${a}`;
    if (!t.fields) {
      const d = e.domain === "climate" && t.key !== "on" ? Xa(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${d ? `--mode-accent:${d[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${o || t.pressed ? "true" : g}
        ?disabled=${n} @click=${c}>
        <ha-icon aria-hidden="true" .icon=${d?.[0] ?? `mdi:${pl[t.key] ?? "tune"}`}></ha-icon>
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return p`<div class="command swatches">
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${G(u.value ?? "#000000")}
          ?disabled=${n || o} @change=${c}>
      </label>
    </div>`;
    if (t.key === "brightness") {
      const d = `${r}:${t.key}`, h = this.gestures.has(d), m = () => {
        const y = this.gestures.get(d);
        this.gestures.delete(d), y === !1 && this.host.requestUpdate(), y === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      };
      return p`<label class="command slider">
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${h ? se : G(String(u.value ?? u.min - 1))}
          aria-valuetext=${h ? se : u.value === void 0 ? G("À régler") : g}
          @pointerdown=${(y) => {
        y.isTrusted && y.isPrimary && y.button === 0 && this.gestures.set(d, !1);
      }}
          @pointerup=${m} @lostpointercapture=${m}
          @pointercancel=${() => {
        m(), this.host.requestUpdate();
      }}
          @blur=${m}
          @input=${(y) => {
        this.gestures.has(d) && this.gestures.set(d, !0);
        const b = y.currentTarget;
        b.valueAsNumber < u.min && (b.valueAsNumber = u.min), b.removeAttribute("aria-valuetext");
      }}
          @keydown=${(y) => {
        y.repeat && y.preventDefault();
      }}
          ?disabled=${n || o} @change=${(y) => {
        m(), c(y);
      }}>
      </label>`;
    }
    return t.fields.every((d) => d.type === "number" && d.value !== void 0) ? p`<div class="setpoints">${st(t.fields, (d) => `${t.mode}:${d.key}`, (d) => {
      if (d.type !== "number" || d.value === void 0) return g;
      const h = d.value, m = d.key === "target_temp_low" ? "heat" : d.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", y = (b) => {
        const v = { field: d.key, mode: t.mode, displayed: h, direction: b }, x = `${b > 0 ? "Augmenter" : "Diminuer"} la ${d.label.toLowerCase()} — ${a}`, w = o || !Ws(t, v);
        return p`<button type="button" aria-label=${x} title=${x} aria-disabled=${String(n || w)}
            @click=${(f) => {
          !n && !w && s(f, r, t.key, v);
        }}>
            ${b > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${m}>
          <div class="stepper">${y(-1)}<b title=${d.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(h)}°
          </b>${y(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? g}>
      ${t.fields.map((d) => d.type === "number" ? p`
        <label>
          <input type="number" aria-label=${d.label} name=${d.key} .value=${String(d.value ?? "")}
            min=${d.min} max=${d.max} step=${d.step} ?disabled=${n || o}
            @keydown=${(h) => {
      h.key === "Enter" && c(h);
    }}>
        </label>` : g)}
      <button type="button" title=${l} aria-label=${l}
        ?disabled=${n || o} @click=${c}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, r, a, o, c = !0) {
    const l = Math.max(1, Math.floor((s + 4) / 328)), u = Math.max(1, Math.floor((r + 1) / 42)), d = l * u, h = e.slice(0, d);
    d > 1 && e.length > d && e.at(-1)?.domain === "climate" && (h[d - 1] = e[e.length - 1]);
    const m = (s + 4) / Math.max(1, Math.min(l, h.length)) - 4, y = (x) => {
      const { id: w, label: f, commands: _ } = x, $ = t ? "" : this.messages.get(w), k = f.startsWith("Éclairage global : ") ? "Éclairage" : f === a ? x.domain === "light" ? "Lumière" : "Climat" : f, M = x === h.at(-1) && e.length > d ? e : [x];
      let S = m - 130;
      const A = [..._].sort((z, T) => +(T.key === "temperature") - +(z.key === "temperature")).filter(({ key: z }) => {
        if (z === "range" || z === "color_temperature") return !1;
        const T = z === "brightness" ? 90 : z === "temperature" ? 128 : 36;
        return S < T ? !1 : (S -= T, !0);
      });
      return p`<section class="equipment-item" aria-label=${f}
        style=${x.mode ? `--hvac:${x.mode.color}` : g}>
        <div class="caption">
          ${c ? p`<strong title=${f}>${k}</strong>` : At(
        M,
        M.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${f}`,
        this.openDetails,
        t,
        "caption-link",
        k
      )}
          ${x.available ? x.readings.filter((z) => z.inline).slice(0, 1).map(({ narrow: z, description: T, powerIcon: I }) => p`
               <span ?data-power=${!!I} ?data-hvac-reading=${!!x.mode}
                 title=${T} aria-label=${T}>${I ? p`
                <ha-icon aria-hidden="true" .icon=${I} ?data-lit=${I === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${T}</span>` : $e(z)}</span>`) : "Indisponible"}
        </div>
        ${st(A, ({ key: z, mode: T }) => `${z}:${T}`, (z) => this.command(
        x,
        z,
        t || !Bs(n, x.domain, z.service),
        o
      ))}
        <span role="status" class="sr-only">${$ ?? ""}</span>
        ${c ? b(x, M) : g}
      </section>`;
    }, b = (x, w) => At(
      w,
      w.length > 1 ? "Fiche Home Assistant · choisir un équipement" : `Détails — ${x.label}`,
      this.openDetails,
      t,
      c ? "more" : "caption-link",
      c ? w.length > 1 && e.length > d ? p`<b>+${e.length - d}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails",
      t ? "Détails" : this.messages.get(x.id) ?? "Détails"
    ), v = m < 134 || r < 38;
    return p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
        style=${`--tracks:${v ? 1 : Math.min(l, h.length)}`}>
      ${v ? b(h[0], e) : st(h, ({ id: x }) => x, y)}
    </div>`;
  }
}
const fl = ee`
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
`, sr = "#ffd8a4";
function gl({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const r = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (r && Number.isFinite(r)) {
      const a = Math.max(0, Math.min(1, (r - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((r) => Number.isInteger(r) && r >= 0 && r <= 255) && s.some((r) => r > 0) ? `rgb(${s.join(", ")})` : sr;
}
function bl(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  function a(d) {
    const h = C(n, d)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== d) : [];
  }
  function o(d, h) {
    if (!(d === h || r.has(d))) {
      r.add(d);
      for (const m of a(d)) o(m, h);
    }
  }
  function c(d) {
    if (s.has(d)) return;
    s.add(d);
    const h = C(n, d);
    if (!h) return;
    const m = a(d), y = m.filter((b) => ["on", "off"].includes(C(n, b)?.state ?? ""));
    if (y.length && (y.length === m.length || h.state !== "on")) y.forEach(c);
    else if (h.state === "on") {
      t.set(d, h);
      for (const b of m) o(b, d);
    }
  }
  e.forEach(c);
  let l = 0;
  const u = /* @__PURE__ */ new Set();
  for (const [d, h] of t) {
    if (r.has(d)) continue;
    const { brightness: m, color_mode: y, supported_color_modes: b } = h.attributes, x = !(y === "onoff" || Array.isArray(b) && b.length === 1 && b[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    l = Math.max(l, x), x > 0 && u.add(gl(h));
  }
  return { power: l, color: u.size === 1 ? [...u][0] : sr };
}
const yl = ee`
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
`, Vs = 184, vl = { up: -45, down: 45, steady: 0 }, $l = 16;
function Gs(i) {
  return p`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${vl[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class wl extends ue {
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
  panel = new ml(this, this.moreInfo);
  temperatureTrend = new ri(() => this.requestUpdate());
  humidityHistory = new ri(() => this.requestUpdate());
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
    return document.createElement(mn);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: bn, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = Uc(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = wn(void 0, this.config).filter((r) => r.domain === "climate" || r.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = kt(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || it(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((r) => r.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: Sc(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  get faintBackground() {
    const e = lt(this.config?.background_opacity);
    return e !== void 0 && e <= 40;
  }
  useLightHistoryPalette(e) {
    return this.homeAssistant?.themes?.darkMode === !1 && (!this.image || e === "temperature" && this.faintBackground);
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const $ = Ec(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify($) && (this.lights = $, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? wn(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = C(t?.areas, e.area), r = Zt(t?.areas, e.area), a = e.name?.trim(), o = e.show_name === !1 ? void 0 : a || r || "Pièce", c = yn(t, e.area), l = Qe(e), u = kt(e) === "standard" && e.illumination && e.illumination !== "none", d = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || l === "light" || u || d ? Fn(t, e.area, e.lighting ?? {}) : [], m = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter(($) => $.global) : h, y = h[0]?.id, b = C(t?.states, y), v = b?.attributes.icon, x = l === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof v == "string" && v.trim() ? v : C(t?.entities, y)?.icon || void 0 : void 0, w = bl(t, m.map(({ id: $ }) => $)), f = {
      presentation: e.presentation ?? bn,
      title: o,
      area: e.show_area !== !1 && r !== o ? r : void 0,
      icon: x,
      iconEntity: l === "light" && !x ? b : void 0,
      hasLightIconSlot: l === "light" && !!y,
      iconOn: d && w.power > 0,
      iconColor: d && w.power > 0 ? w.color : void 0,
      illumination: u ? w : void 0,
      metrics: Wc(e).flatMap(($) => {
        const k = e.metrics?.[$.key], M = [], S = Ya(t, $, k, s, c, M);
        if (k?.active_only && !S.active) return [];
        if (k?.opening_visibility === "open" && S.opening !== "open") return [];
        const A = this.compact && !k?.content && (!k?.mode || k.mode === "auto"), z = A ? {
          ...k,
          content: "icon",
          mode: $.key === "temperature" ? "value" : "auto"
        } : k;
        A && $.key === "humidity" && !k?.icon && !S.unavailable && (S.icon = "mdi:water-outline");
        const T = S.value, I = C(t?.states, M[0]), P = e.history?.color_values && $.domain === "sensor" && I && !S.unavailable ? bo(
          e.history,
          $.key,
          I.state,
          I.attributes.unit_of_measurement,
          this.useLightHistoryPalette($.key)
        ) : void 0, V = `${$.label} : ${T}`;
        if (this.compact && $.domain === "sensor" && !S.unavailable) {
          S.value = S.compactValue = S.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const fe = $.key === "humidity" && C(t?.states, M[0]);
          fe && fe.attributes.unit_of_measurement === "%" && (S.value = S.compactValue = `${Math.round(Number(fe.state))}%`);
        }
        const re = $.key === "humidity", he = $.key === "temperature" ? k?.precision ?? 1 : 0, Ae = `−88${he ? `,${"8".repeat(he)}` : ""}`;
        let oe = I?.attributes.unit_of_measurement;
        $.key === "temperature" && M[0] && (typeof oe == "string" ? this.lastTemperatureUnit = { id: M[0], unit: oe } : S.unavailable && this.lastTemperatureUnit?.id === M[0] ? oe = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const ie = re ? "100%" : `${Ae}${oe === "K" ? " K" : oe === "°F" ? "°F" : "°"}`, Ue = this.compact ? mi($, {
          ...S,
          icon: $.icon,
          statusIcon: void 0,
          value: $.domain === "sensor" ? ie : "Indisponible",
          compactValue: $.domain === "sensor" ? ie : "Indisp."
        }, z, !0) : void 0;
        return [{
          ids: M,
          field: $.field,
          description: V,
          value: S.unavailable ? void 0 : T,
          comfort: P,
          opening: S.opening,
          console: k?.mode === "console",
          variants: mi($, S, z, this.compact),
          sizing: Ue
        }];
      })
    };
    if (this.compact) {
      const $ = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      f.metrics.sort((k, M) => $.findIndex((S) => S === k.field) - $.findIndex((S) => S === M.field));
    }
    for (const $ of Ga(t, e)) {
      const { status: k, icon: M, label: S, description: A } = sl(t, $);
      $.visibility === "open" && k === "closed" || f.metrics.push({
        field: `opening:${$.entity}`,
        ids: [$.entity],
        description: `${S} : ${A}`,
        opening: k,
        legacyGroup: $.legacy_group,
        variants: [{ kind: "icon", icon: M }]
      });
    }
    if (!this.compact && f.metrics.some(($) => $.legacyGroup)) {
      const $ = (k) => {
        const M = de.findIndex((S) => S.field === k.field || S.key === k.legacyGroup);
        return M === -1 ? de.length : M;
      };
      f.metrics.sort((k, M) => $(k) - $(M));
    }
    const _ = JSON.stringify(f);
    _ !== this.signature && (this.signature = _, this.compact || (this.measuredLayout = void 0), this.room = f);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || Vs) / 50;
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
    }, r = Qc(
      this.viewportSize.width,
      t,
      this.config?.band,
      s("--row-height", s("--ha-section-grid-row-height", 56)) || 56,
      s("--row-gap", s("--ha-section-grid-row-gap", 8))
    );
    (this.recommendation?.side !== r.side || this.recommendation.height !== r.height) && (this.recommendation = r, this.requestUpdate());
    const { height: a } = r;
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
    (e.has("room") || e.has("controls") || e.has("config") || this.measuredWithLegacyTrend !== (!this.compact && !!this.temperatureTrend.direction)) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band :is(.more,.console-access,[data-domain], [data-opening-entity])"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = e?.history;
    for (const n of ["temperature", "humidity"]) {
      const s = n === "temperature" && Ps(e), r = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, a = n === "temperature" ? this.temperatureTrend : this.humidityHistory, o = (s || r) && pe(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((c) => c.field === `show_${n}`)?.ids[0] : void 0;
      a.sync(this.homeAssistant, o, r, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: s, scale: r } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return g;
    const a = n.coloring === "comfort" && r ? yo(n, e, r, this.useLightHistoryPalette(e)) : void 0, o = `comfort-${e}`, c = t?.trace !== void 0, l = a ? `url(#${o})` : "currentColor";
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${c} data-half=${t?.half ?? g}
      style=${H({
      color: n[`${e}_color`] ?? ha[e],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${c ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${a ? et`<defs><linearGradient id=${o} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${c ? t.height : 100}>
        ${a.map((u) => et`<stop offset=${u.offset} stop-color=${u.color}/>`)}
      </linearGradient></defs>` : g}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${c ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!c && a && t && e === "humidity" && n.temperature !== !1 ? "7 3" : g}/>
      ${t?.terminal ? et`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : g}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!fa(n?.style)) return g;
    const { padding: s, rows: r, side: a, size: o, widths: c } = e, l = r.map((w) => {
      const f = w.filter((_) => _ !== "title");
      return f.reduce((_, $) => _ + c.get($), 0) + Math.max(0, f.length - 1) * 3;
    }), u = n?.width === "indicators", d = a ? o : t.width, h = u ? Math.max(...l) : n?.width === "card" ? t.width : d, m = a ? t.height : o;
    if (h <= 0 || m <= 0) return g;
    const y = u ? s : void 0, b = n?.layout === "split", v = (m - (r.length * 47 - 3)) / 2;
    let x;
    return ["temperature", "humidity"].map((w) => {
      const f = { width: h, height: b ? m / 2 : m, inset: y };
      b && (f.half = w === "temperature" ? "top" : "bottom");
      const { path: _ } = w === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[w] !== !1 && _) {
        let $ = this.historySignatures.get(w);
        ($?.path !== _ || $.width !== h || $.height !== f.height) && ($ = { path: _, width: h, height: f.height, drawing: $o(_, h, f.height, w, this.ownerDocument) }, this.historySignatures.set(w, $)), f.trace = $.drawing.trace;
        const k = Math.min($.drawing.x, h - 4), M = $.drawing.y, S = M + (f.half === "bottom" ? f.height : 0), A = h - k + (y ?? 0), z = u ? s + k : d - A, T = (P) => r.some((V, re) => {
          const he = v + re * 47, Ae = V.includes("title") ? d - s : s + l[re];
          return S + 5 > he && S - 5 < he + 44 && P + 5 > s && P - 5 < Ae;
        }), I = x && Math.abs(k - x.x) < 10 && Math.abs(S - x.y) < 10;
        if (k >= 4 && M >= 4 && M <= f.height - 4) {
          const P = !(I && x?.ltr) && !T(A), V = !(I && x?.rtl) && !T(z);
          if (P || V) {
            const re = w === "humidity" ? ga(k, M, 3) : `M${k - 1} ${M + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            f.terminal = { path: re, ltr: P, rtl: V }, x = { x: k, y: S, ltr: P, rtl: V };
          }
        }
      }
      return this.graph(w, f);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((s) => {
      if (this.observer === n) {
        for (const { target: r, contentRect: { width: a, height: o }, borderBoxSize: c, contentBoxSize: l } of s)
          if (r === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), r === e) {
            const u = Math.max(0, (c[0]?.blockSize ?? o) - (l[0]?.blockSize ?? o));
            (a !== this.viewportSize?.width || o !== this.viewportSize.height || u !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: a, height: o }, this.viewportBlockInsets = u, this.sizeImage();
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
    const r = this.renderRoot.querySelectorAll(".measure-strip .metric-body:not([data-emphasis])");
    let a = 0;
    const o = e.map((w) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: w.variants.map((f) => r[a++].offsetWidth + 1 + (this.measuredWithLegacyTrend && this.trendFor(w) && (f.value || f.kind === "icon") ? $l + (f.value ? 0 : 2) : 0))
    }));
    if (this.compact) {
      const w = Object.fromEntries(e.map(({ field: $ }, k) => [$, o[k].widths])), f = Object.fromEntries(["show_temperature", "show_humidity"].map(($) => [
        $,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${$}]`)].map((k) => k.offsetWidth + 1)
      ])), _ = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (_ !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(w) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(f)) && (this.headingWidth = _, this.bandWidths = w, this.emphasisWidths = f, this.requestUpdate());
      return;
    }
    const { width: c, height: l } = this.viewportSize, u = l - 2 * Y.padding, d = this.controls?.length ?? 0, h = (n ? Y.titleHeight + Y.gap : 0) + (e.length ? Y.metricHeight + Y.gap : 0), m = Math.max(1, Math.floor((u - h + 1) / 42)), y = Math.max(1, Math.floor((c - 4) / 328)), b = d && c > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      u,
      c < 142 ? 40 : Math.min(m, Math.ceil(d / y)) * 42 - 1
    ))) : 0, v = l - (b ? b + Y.gap : 0);
    this.equipmentHeight !== b && (this.equipmentHeight = b);
    const x = tl({ width: c, height: v }, o, t, !!n, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(x) && (this.measuredLayout = x);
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
    if (e.field === "show_temperature" && e.value && Ps(this.config))
      return this.temperatureTrend.direction;
  }
  cancelHold() {
    this.hold !== void 0 && clearTimeout(this.hold), this.hold = void 0;
  }
  detailTargets(e) {
    return [...new Set(e)].map((t) => {
      const n = C(this.homeAssistant?.states, t), s = C(this.homeAssistant?.entities, t), r = n?.attributes.friendly_name;
      return { id: t, label: s?.name ?? (typeof r == "string" && r.trim() ? r : t) };
    });
  }
  climateContents(e) {
    const t = this.config?.climate ?? {}, n = it(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((b) => b.kind === "mode" && b.inline && b.automatic) && e.readings.some((b) => b.kind === "setpoint" && b.inline && b.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const r = e.bandMode, a = n.band_icon, o = n.band_name ? r?.key === "heat_cool" ? "Chaud / froid" : r?.label ?? "Indisponible" : "", c = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, u = Math.max(l?.length ?? 0, ...c?.map((b) => b.length) ?? []), d = u ? 8 * u + (c ? 31 : 9) : 0, h = o ? o.length * 8 + 8 : 0, m = Math.max(44, (a ? 25 : 0) + h + d + 6), y = c ? p`<span class="band-dual" aria-hidden="true">${c.map((b, v) => p`
      <span data-tone=${v ? "cool" : "heat"}><ha-icon .icon=${v ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${b}</span>`)}</span>` : l ? p`<span>${l}</span>` : g;
    return { icon: a, name: o, targets: y, width: m, targetWidth: d, nameWidth: h, mode: r };
  }
  shortcut(e, t, n, s = !0, r = !1, a = !1) {
    const { id: o, domain: c, commands: l, label: u, compactIcon: d, indicator: h, compactValue: m, compactRange: y, power: b } = e, v = l.filter((q) => q.key === "on" || q.key === "off"), x = s && c === "light" && v.length > 0 && !this.config?.lighting?.tap_details, w = () => this.moreInfo(o), { pending: f, message: _ } = this.panel.feedback(o), $ = x ? v.length === 1 ? v[0].label : "Marche / arrêt" : "Détails", k = x ? C(this.homeAssistant?.states, o)?.state : void 0, M = `${$}:${k ?? ""}`, S = e.readings.filter((q) => q.inline), A = r ? void 0 : S.find((q) => q.kind === "mode"), z = S.find((q) => q.kind === "setpoint"), T = this.climateContents(e), I = T ? T.mode : A ? e.mode : void 0, P = A?.automatic, V = S.some((q) => q.kind === "power") && b ? b === "on" ? "Allumé" : "Éteint" : void 0, re = m ?? y?.join(" – "), he = [`${$} — ${n?.title ?? u}`, I?.label ?? V, re].filter(Boolean).join(" · "), Ae = e.available ? c === "climate" && !A && !T ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", oe = t && z?.automatic ? y : void 0, ie = A && !P ? t ? A.normal : A.narrow : void 0, Ue = !r && (c === "light" || !ie && (!t || !z || !!A)), fe = (q, te) => {
      const ce = q.getBoundingClientRect();
      return te.clientX >= ce.left && te.clientX < ce.right && te.clientY >= ce.top && te.clientY < ce.bottom;
    }, jt = p`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${o}
      style=${H({ "--lamp": n ? this.room?.iconColor : h, "--hvac": I?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${I?.key ?? g}
      ?data-selected=${!!T}
      ?data-setpoint-slot=${!T && t && c === "climate" && !ie && (A || !e.available) && !(oe && P)}
      data-light-state=${b ?? g}
      title=${_ ?? he}
      aria-label=${he} aria-busy=${String(f)} ?disabled=${this.inEditor()}
      @pointerdown=${(q) => {
      if (this.cancelHold(), this.cancelTap = !q.isPrimary || q.button !== 0, this.pressed = q.isTrusted && !this.cancelTap ? { target: q.currentTarget, action: M } : void 0, this.cancelTap || !q.isTrusted) return;
      const te = q.currentTarget;
      te.setPointerCapture(q.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold();
        const ce = c !== "light" || !this.config?.lighting?.disable_hold;
        te.isConnected && fe(te, q) && ce && w();
      }, 500);
    }}
      @pointermove=${(q) => {
      this.hold && !fe(q.currentTarget, q) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(q) => {
      fe(q.currentTarget, q) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(q) => {
      this.cancelTap && q.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(q) => q.preventDefault()}
      @keydown=${(q) => {
      (q.key === "ArrowDown" || q.key === "ContextMenu") && (q.preventDefault(), w()), q.repeat && q.preventDefault();
    }}
      @click=${(q) => {
      q.stopPropagation();
      const te = this.pressed?.target === q.currentTarget && this.pressed?.action === M;
      if (this.pressed = void 0, !q.isTrusted || q.detail && (this.cancelTap || !te) || this.inEditor()) return;
      if (!x) {
        q.detail <= 1 && w();
        return;
      }
      const ce = C(this.homeAssistant?.states, o)?.state;
      ce !== "on" && ce !== "off" || this.panel.activate(
        q,
        o,
        ce === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${T ? p`
          ${T.icon ? p`<ha-icon aria-hidden="true" .icon=${Ae}></ha-icon>` : g}
          ${T.name && (t || !T.icon && !T.targetWidth) ? p`<span>${T.name}</span>` : g}
          ${t || a || !T.icon ? T.targets : g}` : p`
        ${n ? n.icon : Ue && !(oe && P) ? p`<ha-icon aria-hidden="true"
          .icon=${f ? "mdi:clock-outline" : Ae}></ha-icon>` : g}
        ${ie ? $e(ie, !1, " :") : g}
        ${t && P && I?.key === "off" ? p`<span>${I.label}</span>` : g}
        ${oe ? p`<span class="band-dual" aria-hidden="true">${oe.map((q, te) => p`
          <span data-tone=${te === 0 ? "heat" : "cool"}>
            ${P && I?.key === "heat_cool" ? p`<ha-icon .icon=${te === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : g}${q}
          </span>`)}</span>` : t && z && re ? z.automatic ? p`<span>${re}</span>` : $e(z.normal, !1, " :") : g}
        ${t && c === "climate" ? S.filter((q) => q.kind === "equipment-temperature" && !q.automatic).map((q) => $e(q.normal, !1, " :")) : g}`}
    </button>`;
    return di(o, c === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== g}>
       ${jt}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : g}
    </div>` : jt);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: r } = e, a = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return g;
    if (a) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${r === "on" ? s ?? "Allumé" : r === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => {
      h.detail <= 1 && this.moreInfo(t);
    }}>
      ${a !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : g}
      ${a !== "icon" ? s ?? (r === "on" ? "On" : r === "off" ? "Off" : "—") : g}</button>`;
    const o = e.readings.filter((h) => h.inline), c = o.some((h) => h.kind === "brightness"), l = o.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !c), u = !e.available && (pe(this.config?.lighting?.readings?.power) || pe(this.config?.lighting?.readings?.brightness)), d = r === "on" ? "Allumé" : r === "off" ? "Éteint" : void 0;
    return l.length || u ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, d, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      h.detail <= 1 && this.moreInfo(t);
    }}>${l.map((h) => h.automatic ? h.kind === "brightness" ? s : d : $e(h.normal, !1, " :"))}${u ? "Indisp." : g}</button>` : g;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], r = s.filter((E) => E.domain === "climate" ? t.climate?.information !== !1 : E.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = s.filter((E) => E.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && r.push(a[0]);
    const o = t.show_more === !1 && t.lighting?.information === void 0 && !r.some((E) => E.domain === "light") ? s.find((E) => E.domain === "light") : void 0;
    o && r.unshift(o);
    const c = s, l = r.find((E) => E.domain === "light"), u = this.inEditor(), d = [], h = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Set(), y = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : g, b = !!t.room_icon || Qe(t) === "none", v = !e.icon && !e.iconEntity, x = !e.title && !e.area && l && b && v ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, w = [e.title, e.area].filter(Boolean).join(" · ") || x || (t.room_icon && y !== g ? l?.label || "Pièce" : ""), f = l ? this.lightReadingShortcut(l) : g;
    if (!l && t.lighting?.information && a.length > 1 && pe(t.lighting.readings?.power)) {
      const E = a.filter((Z) => Z.power === "on").length, D = t.lighting.display ?? "both", R = D === "both" ? 68 : 44;
      d.push({ key: "light-reading", minimum: R, width: R, priority: 5, render: () => At(a, "Détails des éclairages", this.moreInfo, u, "brightness-shortcut", p`
          ${D !== "value" ? p`<ha-icon .icon=${E ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : g}
          ${D !== "icon" ? a.every((Z) => Z.available) ? `${E}/${a.length}` : "—" : g}`) });
    }
    const _ = r.find((E) => E.domain === "climate"), $ = t.climate?.hide_icon_when_off === !0 && _?.available === !0 && C(this.homeAssistant?.states, _.id)?.state === "off", k = n.width < 225 ? 58 : y !== g ? 84 : 62, M = y === g ? 16 : 43;
    w && d.push({
      key: "title",
      minimum: k,
      width: k,
      priority: 1,
      preferred: Math.max(k, this.headingWidth + M),
      fallback: !!l,
      render: () => {
        const E = p`<div class="identity" ?data-icon-pending=${x && e.hasLightIconSlot}
        title=${w}>
        ${e.title ? p`<h2>${e.title}</h2>` : g}
        ${e.area ? p`<div class="area">${e.area}</div>` : g}
        ${x ? p`<span>${x}</span>` : g}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: E, icon: y, on: e.iconOn, title: w },
          !o
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${y}
          ${E}
        </div>`;
      }
    });
    for (const E of e.metrics) {
      const { ids: D, description: R, variants: Z, field: F } = E, L = this.bandWidths[F];
      if (E.console || !L || !D.length && !E.value) continue;
      const X = this.trendFor(E), B = Z.map((K, ge) => ({ variant: K, index: ge, width: Math.max(44, L[ge]), trend: void 0 })), dt = X ? [
        ...B.flatMap(({ variant: K, index: ge }) => K.value || K.kind === "icon" ? [{ variant: K, index: ge, width: Math.max(44, L[ge] + 17), trend: X }] : [])
      ] : B, Oe = () => dt.find((K) => K.width <= ce.get(F)), Ne = F === "show_temperature" || F === "show_humidity";
      Ne && h.set(F, () => {
        const K = Oe();
        return (this.emphasisWidths[F]?.[K.index] ?? 1 / 0) + (K.trend ? 18 : 0);
      });
      const We = dt.map((K) => K.width), Rt = X === "up" ? "en hausse" : X === "down" ? "en baisse" : "stable";
      d.push({
        key: F,
        minimum: Math.min(...We),
        width: We[0],
        alternatives: We,
        priority: F === "show_temperature" ? 2 : F === "show_humidity" ? 4 : F === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: K, trend: ge } = Oe(), ar = Ne && !E.value && !!K.value, ut = this.detailTargets(D), Me = ut.length > 1, Hn = Me ? Ds`span` : Ds`button`;
          return Gc`
          <${Hn} type=${Me ? g : "button"} data-metric=${F} data-band-focus=${Me ? g : F}
            class=${Me ? "metric room-detail-choice" : "metric"} data-opening=${E.opening ?? g}
            style=${H({ "--measure-color": E.comfort })}
            data-opening-entity=${F.startsWith("opening:") ? D[0] : g}
           title=${ge ? `${R} · Tendance ${Rt}` : R}
          data-variant=${K.kind}
           aria-label=${Me ? g : ge ? `${R} · Tendance ${Rt}` : R}
           ?disabled=${!Me && (u || !ut.length)}
           @click=${(rr) => {
            !Me && rr.detail <= 1 && ut[0] && this.moreInfo(ut[0].id);
          }}>
           <span class="metric-body" ?data-emphasis=${m.has(F)} aria-hidden="true">
             ${ar ? p`<span class="value ambient-unavailable">Indisp.</span>` : $e(K, !1, "", Ne, ge ? Gs(ge) : void 0)}
           </span>
           ${K.value && F === "show_temperature" ? this.graph("temperature") : K.value && F === "show_humidity" ? this.graph("humidity") : g}
           ${Me ? xn(ut, R, this.moreInfo, u, F) : g}
        </${Hn}>`;
        }
      });
    }
    for (const E of r) {
      if (E === l && w) continue;
      const D = E === _ && $, R = this.climateContents(E);
      if (R) {
        const { icon: B, name: dt, width: Oe, targetWidth: Ne } = R;
        if (D || !B && !dt && !Ne) continue;
        const We = Oe - R.nameWidth;
        d.push({
          key: "climate",
          width: Oe,
          minimum: B ? 44 : Math.max(44, Ne || Oe),
          alternatives: B && dt && Ne ? [Oe, We] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Rt) => this.shortcut(E, Rt, void 0, !1, !1, P.widths.get("climate") === We)
        });
        continue;
      }
      const Z = E.readings.some((B) => B.inline && (B.kind === "setpoint" && (E.compactValue || E.compactRange) || B.kind === "equipment-temperature" && !B.automatic));
      if (D && !Z) continue;
      const F = E.domain === "light" ? f !== g : D ? Z : t.climate?.show_target_temperature !== !1 && pe(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && pe(t.climate.readings.current_temperature), L = E.domain === "climate" && E.readings.some((B) => B.inline && !B.automatic), X = L || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      d.push({
        key: E.domain,
        minimum: D ? X : 44,
        width: F ? E.domain === "climate" ? X : 106 : 44,
        priority: E === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !D,
        render: (B) => this.shortcut(E, B && F || L, void 0, E !== o, D)
      });
    }
    if (w && f !== g) {
      const E = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((D) => pe(D) && (D.content || D.mode && D.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: E,
        width: E,
        priority: 7,
        render: () => f
      });
    }
    const S = e.metrics.some((E) => E.console);
    if (!d.length && !c.length && !S && !this.image) return g;
    const z = l && !u ? this.panel.feedback(l.id).message : void 0, T = this.detailTargets([...c.map((E) => E.id), ...e.metrics.flatMap((E) => E.ids)]);
    T.length && t.show_more !== !1 && d.push({
      key: "more",
      minimum: 44,
      width: 44,
      priority: 0,
      fallback: !0,
      render: () => At(T, "Détails de la pièce et des équipements", this.moreInfo, u, "more", "…", void 0, "more")
    });
    const I = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((D) => D.field.startsWith("opening:"))) {
        const D = ["title", ...gn(t, !w), "more", "console"], R = new Map(
          e.metrics.filter((L) => L.legacyGroup).map((L) => [L.field, L.legacyGroup])
        ), Z = (L) => {
          if (L === "light" || L === "light-reading") return "lighting";
          const X = L.startsWith("opening:") ? R.get(L) ?? "openings" : L.startsWith("show_") ? L.slice(5) : L, B = t.indicator_order;
          return fn(X) && B?.includes("openings") && !B.includes(X) ? "openings" : X;
        }, F = (L) => {
          const X = Z(L), B = R.get(L) ?? L.slice(5);
          return D.indexOf(X) * 3 + (X !== "openings" || B === "doors" ? 0 : B === "windows" ? 1 : 2);
        };
        d.sort((L, X) => F(L.key) - F(X.key));
      }
      const E = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return Fs(n, E, d, !!this.image);
    };
    let P = I();
    if ($ && _ && !it(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !P.widths.has("climate") && t.show_more === !1 && !(l && P.widths.has(w ? "title" : "light"))) {
      const E = d.findIndex((R) => R.key === "climate"), D = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${_.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${u}
          @click=${(R) => {
          R.detail <= 1 && this.moreInfo(_.id);
        }}>Climat</button>`
      };
      E >= 0 ? d.splice(E, 1, D) : d.push(D), P = I();
    }
    const V = l && l !== o && !t.lighting?.tap_details && l.commands.some((E) => E.key === "on" || E.key === "off"), re = l && P.widths.has(w ? "title" : "light") && (!V || !t.lighting?.disable_hold), he = P.widths.has("light-reading"), Ae = a.some((E) => l ? E !== l || !(re || he) : !he), oe = !P.widths.has("climate") && c.some((E) => E.domain === "climate");
    if (t.show_more === !1 && (S || Ae || oe)) {
      const E = this.detailTargets([
        ...e.metrics.filter((D) => D.console).flatMap((D) => D.ids),
        ...c.map((D) => D.id)
      ]);
      E.length && d.push({
        key: "console",
        minimum: 44,
        width: 72,
        priority: S ? -1 : 0,
        fallback: !0,
        render: (D) => At(
          E,
          S ? "Ouvrir la console de la pièce" : "Fiches des équipements",
          this.moreInfo,
          u,
          "console-access",
          D ? "Détails" : "Infos",
          void 0,
          "console"
        )
      }), P = I();
    }
    const { side: ie, overlay: Ue, padding: fe, blockPadding: jt, size: q } = P, te = !this.image && t.band !== "side" && n.width >= 225 && Fs({ width: n.width, height: 104 }, t.band, d, !1).rows.length === 2, ce = new Map(P.widths);
    for (const E of P.rows) {
      let D = (ie ? q : n.width) - 2 * fe - 3 * (E.length - 1) - E.reduce((R, Z) => R + (Z === "title" ? d.find((F) => F.key === Z).preferred : P.widths.get(Z)), 0);
      for (const R of ["show_temperature", "show_humidity"]) {
        if (!E.includes(R)) continue;
        const Z = P.widths.get(R), F = Math.max(0, (h.get(R)?.() ?? 1 / 0) - Z);
        F <= Math.max(0, D) && (m.add(R), P.widths.set(R, Z + F), D -= F);
      }
    }
    const Ln = (E) => {
      const D = d.find((Z) => Z.key === E), R = P.widths.get(E);
      return p`<div class=${E === "title" ? "band-identity" : "cell"} data-band-group=${E}
        style=${H({ width: `${R}px` })}>${D.render(R === D.width)}</div>`;
    };
    return p`
      ${this.image ? p`<div class="art" style=${H({
      bottom: !ie && !Ue ? `${Wa}px` : void 0,
      right: ie ? `${jn(n.width)}px` : void 0
    })}>${Ic(this.image, this.lights)}</div>` : g}
       ${P.rows.length ? p`<div class="band" ?data-side=${ie} ?data-overlay=${Ue} ?data-immersive=${!!this.image}
        ?data-faint-background=${this.faintBackground}
        ?data-two-rows=${te}
        style=${H({
      "--lamp": e.iconColor,
      width: ie ? `${q}px` : void 0,
      height: ie ? void 0 : `${q}px`,
      padding: `${jt}px ${fe}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(P, n)}
        ${P.rows.map((E) => {
      const D = E.filter((R) => R !== "title");
      return p`<div class="band-row">
            ${E.includes("title") ? Ln("title") : g}
            ${D.length ? p`<div class="band-indicators">${st(D, (R) => R, Ln)}</div>` : g}
          </div>`;
    })}
        <span class="sr-only" role="status">${z}</span>
       </div>` : g}
    `;
  }
  render() {
    const e = this.room, t = this.measuredLayout, n = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return On("Noctis Room Card", p`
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
          ${e?.metrics.map(({ field: s, variants: r, sizing: a }) => (a ?? r).map((o) => p`
            <div class="metric-body" data-probe-metric=${s}>${$e(o, !0)}</div>
            ${this.compact && (s === "show_temperature" || s === "show_humidity") ? p`<div class="metric-body" data-emphasis data-probe-metric=${s}>${$e(o, !0, "", !0)}</div>` : g}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" ?data-readonly=${this.inEditor()} style=${H({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Y.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${H({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: r }) => {
      const a = e.metrics[s], o = a.variants[r], c = this.trendFor(a);
      return p`
                   <li class="metric" data-metric=${a.field} data-variant=${o.kind} data-opening=${a.opening ?? g}
                      style=${H({ "--measure-color": a.comfort })}
                      data-opening-entity=${a.field.startsWith("opening:") ? a.ids[0] : g}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">
                       ${$e(
        o,
        !1,
        "",
        a.field === "show_temperature" || a.field === "show_humidity",
        c ? Gs(c) : void 0
      )}
                     </div>
                    <span class="sr-only">${a.description}</span>
                    ${a.ids.length > 1 ? xn(this.detailTargets(a.ids), a.description, this.moreInfo, this.inEditor()) : a.ids.length === 1 ? p`<button class="metric-info" type="button" aria-label=${a.description}
                        ?disabled=${this.inEditor()} @click=${(l) => {
        l.detail <= 1 && this.moreInfo(a.ids[0]);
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
      (this.viewportSize?.width ?? 0) - 2 * Y.padding,
      n,
      e?.title,
      (s, r, a, o) => {
        this.panel.activate(s, r, a, this.config, () => this.homeAssistant, this.inEditor(), o);
      },
      this.config?.show_more
    )}
        </div>
      ` : g}
    `, this.config?.background_opacity, this.config?.background_blur);
  }
  static styles = [In, Nn, Pc, fl, ul, ee`
    ha-card[data-background-blur] .art { filter: blur(var(--noctis-background-blur)); }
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
      --noctis-intrinsic-height: ${ne(Vs)}px;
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
      gap: ${ne(Y.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${ne(Y.padding)}px;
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
      inset-inline: min(${ne(Y.padding)}px, 10cqw);
      inset-block-end: min(${ne(Y.padding)}px, 10cqh);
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
      line-height: ${ne(Y.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${ne(Y.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${ne(Y.gap)}px;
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
      block-size: ${ne(Y.metricHeight)}px;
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
  `, el, yl];
}
function Se(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function j(i) {
  return i.currentTarget.value;
}
class xl extends ue {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    La(e), this.config = e;
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new ri(() => this.requestUpdate());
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
      Ya(
        this.hass,
        de[0],
        t,
        C(this.hass?.areas, e.area),
        yn(this.hass, e.area),
        n
      );
      const s = e.history;
      this.trend.sync(this.hass, n[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, xi(this, e);
  }
  selector(e, t, n, s, r) {
    return this.hass && customElements.get("ha-selector") ? p`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${n} .label=${e} .required=${!1}
        @value-changed=${(a) => {
      a.stopPropagation(), s(a.detail.value);
    }}></ha-selector>
    ` : r();
  }
  changeText(e, t) {
    if (!this.config) return;
    const n = { ...this.config };
    t ? n[e] = t : delete n[e], this.changeConfig(n);
  }
  changeMetric(e, t, n) {
    if (!this.config) return;
    const s = { ...this.config.metrics }, r = { ...s[e] };
    n === void 0 ? Reflect.deleteProperty(r, t) : r[t] = n, Object.keys(r).length ? s[e] = r : delete s[e];
    const a = { ...this.config, metrics: s };
    Object.keys(s).length || delete a.metrics, this.changeConfig(a);
  }
  searches = /* @__PURE__ */ new Map();
  advanced = /* @__PURE__ */ new Set();
  picker(e, t, n, s, r, a = !0, o, c) {
    const l = (k) => typeof o == "string" ? k === o : o?.has(k), u = Wi(this.hass, t, this.config?.area).filter((k) => !l(k.id)), d = u.filter((k) => k.local && k.matching), h = typeof t != "string" && Ba(t, yn(this.hass, this.config?.area)), m = typeof t != "string" && vn(t, C(this.hass?.areas, this.config?.area)), y = t === "light" || t === "climate", b = y ? Dt(this.hass, this.config?.area).filter((k) => k.startsWith(`${t}.`)) : t === "opening" ? Za(this.hass, this.config?.area) : [], v = t === "opening" ? b : d.map((k) => k.id), x = y ? fi(this.hass, this.config?.area, t).filter((k) => !l(k)) : m ? [m] : v.length === 1 ? v : [], w = n ?? (a ? x : []), f = this.searches.get(e) ?? "", _ = this.advanced.has(e), $ = u.filter((k) => !w.includes(k.id) && (_ || k.matching) && k.label.toLowerCase().includes(f.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !m && h ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : g}
      ${n === void 0 && m ? p`<small>Référence définie dans Home Assistant.</small>` : g}
      ${n === void 0 && !m && a && (y ? b.length : v.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : g}
      ${c ? g : w.length ? w.map((k) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${u.find((M) => M.id === k)?.label ?? k}</span>
        <button type="button" aria-label=${`Retirer ${k}`} @click=${() => r(w.filter((M) => M !== k))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${u.length > 10 || f ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${G(f)} @input=${(k) => {
      this.searches.set(e, j(k)), this.requestUpdate();
    }}>` : g}
      <select aria-label=${e} data-value="" @change=${(k) => {
      const M = j(k);
      $.some((S) => S.id === M) && (this.searches.delete(e), r(s ? [...w, M] : [M]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((k) => p`<optgroup label=${k ? "Dans la zone" : "Autres entités"}>
          ${$.filter((M) => M.local === k).slice(0, 100).map((M) => p`<option value=${M.id}>${M.label}</option>`)}
        </optgroup>`)}
      </select>
      ${$.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : g}
      ${a && n !== void 0 ? p`<button type="button" @click=${() => r(void 0)}>Suivre la zone</button>` : g}
      ${u.some((k) => !k.matching) ? this.checkbox("Avancé : inclure les entités atypiques", _, (k) => {
      k ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : g}
      ${c ?? g}
    </div>`;
  }
  category(e, t, n, s) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${G(t)}
          @change=${(r) => n(r.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : g}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = e.openings?.items ?? Ga(this.hass, e), n = Fa(e), s = !n.length, r = e.openings?.enabled ?? (!!e.openings || n.some((h) => Yt(e, h) && U(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), a = (h) => this.changeConfig({ ...e, openings: { ...e.openings ?? { enabled: r }, items: h } }), o = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), c = Wi(this.hass, "opening", e.area), l = new Map(t.map((h) => [h.entity, h])), u = (h) => a(h?.map((m) => l.get(m) ?? { entity: m })), d = p`<strong>Ouvertures configurées</strong>${st(t, ({ entity: h }) => h, (h, m) => {
      const { entity: y } = h, b = c.find((w) => w.id === y)?.label ?? y, v = (w) => a(t.map((f) => f === h ? { ...h, ...w } : f)), x = (w) => {
        const f = [...t], _ = m + w;
        _ < 0 || _ >= f.length || ([f[m], f[_]] = [f[_], f[m]], a(f.map(($) => ({ ...$, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${y}>
        <summary>${b}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(w) => v({ type: j(w) })}>
              ${Se({ auto: "Automatique", ...Object.fromEntries(Object.entries(Ye).map(([w, f]) => [w, f.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([w, f]) => this.selector(
        f,
        { icon: {} },
        h[w],
        (_) => v({ [w]: typeof _ == "string" ? _.trim() : void 0 }),
        () => p`<label>${f}<input .value=${G(h[w] ?? "")} placeholder="mdi:door"
                @change=${(_) => v({ [w]: j(_).trim() })}></label>`
      ))}
          ` : g}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(w) => v({ visibility: j(w) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${b}`} aria-disabled=${String(m === 0)} @click=${() => x(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${b}`} aria-disabled=${String(m === t.length - 1)} @click=${() => x(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${b}`} @click=${() => a(t.filter((w) => w !== h))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return {
      display: this.checkbox(
        "Activer : Ouvertures",
        r,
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
        o,
        t.length ? d : void 0
      )}
      </fieldset></details>`,
      advanced: n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
        const m = e.metrics?.[h.key], y = [...new Set(m?.entities)], v = Yt(e, h) && U(m) && m?.opening_visibility !== "hidden" && m?.mode !== "console" && y.length > 0 && y.every((w) => !l.has(w)), x = () => {
          const w = m?.opening_icon && qt[m.opening_icon], f = y.map((A) => ({
            entity: A,
            type: "custom",
            icon: w && w.closed || m?.icon?.trim() || h.inactiveIcon,
            open_icon: w && w.open || m?.icon?.trim() || h.icon,
            visibility: m?.opening_visibility === "open" ? "open" : "always",
            legacy_group: h.key
          })), _ = { ...e.metrics };
          delete _[h.key];
          const $ = gn(e), k = (A) => {
            const z = A.legacy_group, T = !z || e.indicator_order?.includes("openings") && !e.indicator_order.includes(z);
            return $.indexOf(T ? "openings" : z) * 3 + (z === "doors" ? 0 : z === "windows" ? 1 : 2);
          }, M = [...t, ...f].sort((A, z) => k(A) - k(z)), S = {
            ...e,
            [h.field]: void 0,
            metrics: _,
            openings: { ...e.openings, items: M }
          };
          delete S[h.field], this.changeConfig(S);
        };
        return p`${this.renderMetric(e, h)}
              ${v ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${x}>Séparer : ${h.label}</button>` : g}`;
      })}
      </fieldset></details>` : g
    };
  }
  renderMetric(e, t) {
    const { key: n, label: s, field: r } = t, a = e.metrics?.[n], o = Yt(e, t) && U(a) && a?.opening_visibility !== "hidden", c = a?.mode ?? "icon";
    return this.category(s, o, (l) => {
      const u = { ...a };
      l && (delete u.visible, u.mode === "hidden" && delete u.mode, u.opening_visibility === "hidden" && delete u.opening_visibility), this.changeConfig({ ...e, [r]: l, ...l && a ? { metrics: { ...e.metrics, [n]: u } } : {} });
    }, p`${o ? p`<fieldset aria-label=${s}>
      ${this.picker(s, t, a?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      <label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", j(l) === "open") : this.changeMetric(n, "opening_visibility", j(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${c !== "value" ? p`<details><summary>Pictogramme</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", j(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(qt).map(([l, u]) => p`<option value=${l}>${u.label}</option>`)}
                 </select>
               </label>` : g}
        ${a?.opening_icon ? g : this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${G(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", j(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : g}
    </fieldset>` : g}`);
  }
  precisionSelection(e) {
    return p`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(j(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => p`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return p`
      <label><input type="checkbox" .checked=${G(t)}
          @change=${(s) => n(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [de[0], de[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
    for (const [f, _] of Object.entries(this.hass?.entities ?? {})) {
      if (!f.startsWith("sensor.") || !_?.device_id || _.hidden || _.entity_category) continue;
      const $ = C(this.hass?.states, f);
      (!$ || !$.attributes.device_class && ["unknown", "unavailable"].includes($.state)) && a.add(_.device_id);
    }
    const o = t.map((f) => Wi(this.hass, f, e.area).filter((_) => {
      const $ = C(this.hass?.entities, _.id);
      if (!_.matching || $?.hidden || $?.entity_category) return !1;
      const k = $?.device_id, M = C(this.hass?.devices, k);
      return k && M && r.set(k, M.name_by_user || M.name || k), !0;
    })), c = o.map((f) => f.filter((_) => !s || C(this.hass?.entities, _.id)?.device_id === s)), l = (f) => {
      const _ = { ...e.metrics }, $ = { ...e, metrics: _, ambient_device: f || void 0 };
      if (f) for (const [k, M] of t.entries()) {
        const S = o[k].filter((z) => C(this.hass?.entities, z.id)?.device_id === f).map((z) => z.id), A = _[M.key];
        _[M.key] = { ...A, entities: S.length === 1 && !a.has(f) ? S : [] }, $[M.field] = S.length > 0, S.length && !U(A) && (_[M.key] = { ..._[M.key], visible: !0, mode: "auto" });
      }
      this.changeConfig($);
    }, u = (f) => e[`show_${f}`] !== !1 && U(e.metrics?.[f]), d = e.history ?? {}, h = (f) => this.changeConfig({ ...e, history: { ...d, ...f } }), m = t.filter(({ key: f }) => u(f) && e.metrics?.[f]?.mode !== "console"), y = d.style && d.style !== "off" && m.some(({ key: f }) => d[f] !== !1), b = d.profile ?? "custom", v = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, x = e.background?.cozy && v[e.background.cozy], w = (f, _) => {
      const [$, k] = Jt(d, f);
      return p`${["min", "max"].map((M, S) => p`<label>${_} · ${S ? "maximum" : "minimum"} (${f === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${G(String(S ? k : $))}
          @change=${(A) => {
        const z = A.target, T = z.valueAsNumber;
        if (!Number.isFinite(T) || (S ? T <= $ : T >= k) || f === "humidity" && (T < 0 || T > 100)) {
          z.value = String(S ? k : $), z.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), z.reportValidity(), z.setCustomValidity("");
          return;
        }
        h({ [`${f}_${M}`]: T });
      }}></label>`)}`;
    };
    return {
      sources: p`<details><summary>Sources de température et d’humidité</summary><fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(f) => l(j(f))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !r.has(s) ? p`<option value=${s}>Appareil indisponible</option>` : g}
          ${Array.from(r, ([f, _]) => p`<option value=${f}>${_}</option>`)}
        </select></label>
        ${t.map(({ key: f, label: _ }, $) => {
        const M = e.metrics?.[f]?.entities, S = c[$], A = M?.[0];
        return s && !S.length && !A ? g : p`${s && S.length === 1 && A === S[0].id ? g : p`<label>${_}<select aria-label=${_} data-value=${A ?? (M || s ? "-" : "")}
            @change=${(z) => {
          const T = j(z);
          this.changeMetric(f, "entities", T === "-" ? [] : T ? [T] : void 0);
        }}>
            ${s ? g : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${A && !S.some((z) => z.id === A) ? p`<option value=${A}>${A} · à vérifier</option>` : g}
            ${S.map((z) => p`<option value=${z.id}>${z.local ? "Zone · " : ""}${z.label}</option>`)}
          </select></label>
          ${!A && s && a.has(s) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !A && (s ? S.length > 1 : !M && S.filter((z) => z.local).length > 1 && !vn(t[$], C(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : g}`}`;
      })}
      </fieldset></details>`,
      display: this.category(
        "Ambiance intérieure",
        n,
        (f) => this.changeConfig({ ...e, ambient_enabled: f }),
        p`<fieldset>
        ${t.map(({ key: f, field: _ }, $) => this.checkbox(
          `Afficher ${$ ? "l’humidité" : "la température"}`,
          u(f),
          (k) => {
            const M = { ...e.metrics?.[f] };
            k && (delete M.visible, M.mode === "hidden" && delete M.mode), this.changeConfig({ ...e, [_]: k, ...e.metrics?.[f] ? { metrics: { ...e.metrics, [f]: M } } : {} });
          }
        ))}
        ${m.some((f) => f.key === "temperature") ? p`
          ${this.checkbox(
          "Afficher la tendance thermique",
          (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
          (f) => this.changeMetric("temperature", "show_trend", f)
        )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : g}` : g}
        ${m.length ? p`<label>Historique graphique<select data-value=${d.style === "wave" ? "fine" : d.style ?? "off"}
          @change=${(f) => h({ style: j(f) })}>${Se(ua)}</select></label>
          ${d.style && d.style !== "off" ? m.map(({ key: f, label: _ }) => this.checkbox(`Historique · ${_}`, d[f] !== !1, ($) => h({ [f]: $ }))) : g}
        ` : g}
      </fieldset>`
      ),
      advanced: n && m.length ? p`<details><summary>Courbes et confort</summary><fieldset>
          ${d.style && d.style !== "off" && d.coloring !== "comfort" ? m.filter(({ key: f }) => d[f] !== !1).map(({ key: f, label: _ }) => p`<label>Couleur · ${_}
              <input type="color" aria-label=${`Couleur · ${_}`} .value=${d[`${f}_color`] ?? ha[f]}
                @input=${($) => h({ [`${f}_color`]: j($) })}>
            </label>`) : g}
          ${y && fa(d.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${d.width ?? "card"}
              @change=${(f) => h({ width: j(f) })}>${Se(pa)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${d.layout ?? "overlay"}
              @change=${(f) => h({ layout: j(f) })}>${Se(ma)}</select></label>
            ${this.checkbox("Différencier les courbes", !!d.differentiate, (f) => h({ differentiate: f }))}
          ` : g}
          ${y ? p`<label>Coloration<select data-value=${d.coloring ?? "fixed"}
            @change=${(f) => h({ coloring: j(f) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : g}
          ${this.checkbox("Colorer également les valeurs actuelles", !!d.color_values, (f) => h({ color_values: f }))}
          ${d.color_values || y && d.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${b} @change=${(f) => h({ profile: j(f) })}>
              ${Object.entries(si).map(([f, [_]]) => p`<option value=${f}>${_}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${Jt(d, "temperature").join(" à ")} °C · ${Jt(d, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!d.profile && x ? p`<small>Suggestion d’après l’illustration : ${si[x][0]}.</small>` : g}
            ${b === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${m.filter(({ key: f }) => d.color_values || d[f] !== !1).map(({ key: f, label: _ }) => w(f, _))}
            </fieldset></details>` : g}` : g}
          ${y ? p`
            <label>Période<select data-value=${d.period ?? 6} @change=${(f) => h({ period: Number(j(f)) })}>
              ${[3, 6, 12, 24].map((f) => p`<option value=${f}>${f} h</option>`)}</select></label>
            <label>Opacité · ${d.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(d.opacity ?? 42)}
              @input=${(f) => h({ opacity: Number(j(f)) })}></label>` : g}
      </fieldset></details>` : g
    };
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], r = !!s && s.enabled !== !1, a = s?.information ?? r, o = e.lighting ?? {}, c = e.climate ?? {}, l = it(c), u = (A) => {
      const z = { enabled: r, information: a, ...s, ...A };
      !n && !s && (z.auto_entity = !0);
      for (const T of Object.keys(z)) z[T] === void 0 && delete z[T];
      this.changeConfig({ ...e, [t]: z });
    }, d = fi(this.hass, e.area, "climate"), h = c.entity ?? (c.auto_entity && d.length === 1 ? d[0] : void 0), m = C(this.hass?.states, h), { modes: y, single: b, range: v, on: x, off: w } = ir(m), f = b || v, _ = {
      band_icon: a && l.band_icon,
      band_name: a && l.band_name,
      band_targets: a && l.band_targets
    }, $ = (A) => {
      const z = { ..._, ...A };
      u({ ...z, information: !0 });
    }, k = Fn(this.hass, e.area, o).map(({ id: A }) => tr(C(this.hass?.states, A))), M = n ? p`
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
        <fieldset>${M}</fieldset></details>`,
      display: p`<details><summary>${S}</summary><fieldset>
        ${n ? p`<label>Affichage<select data-value=${a ? o.display ?? "both" : "hidden"}
          @change=${(A) => u({
        information: j(A) !== "hidden",
        display: j(A) === "hidden" ? o.display : j(A)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox(
        "Afficher le chauffage / la climatisation",
        a,
        (A) => u({ information: A, ...A && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} })
      )}
          ${a ? p`
          ${this.checkbox("Afficher l’icône du mode", _.band_icon, (A) => $({ band_icon: A }))}
          ${this.checkbox("Afficher le nom du mode", _.band_name, (A) => $({ band_name: A }))}
          ${f || _.band_targets || !m ? this.checkbox(
        "Afficher les consignes",
        _.band_targets,
        (A) => $({ band_targets: A })
      ) : g}
          ${_.band_icon || _.band_name || _.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!c.hide_icon_when_off,
        (A) => $({ hide_icon_when_off: A })
      ) : g}` : g}`}
        ${this.checkbox("Commandes", r, (A) => u({ enabled: A }))}
      </fieldset></details>`,
      advanced: r || a ? p`<details><summary>${n ? "Options de l’éclairage" : "Options du chauffage"}</summary><fieldset>
        ${r ? n ? p`
          ${Object.entries(qa).map(([A, z]) => {
        const T = A;
        return T !== "show_color_temperature" && (T === "show_power" || k.some((I) => I?.[T])) ? this.checkbox(
          z,
          o[T] !== !1,
          (I) => u({ [T]: I })
        ) : g;
      })}
          ${o.show_power !== !1 && (o.global_entity || a && k.length === 1) ? p`
            <label>Appui<select data-value=${o.tap_details ? "details" : "toggle"}
              @change=${(A) => u({ tap_details: j(A) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir la fiche Home Assistant</option>
            </select></label>
            ${o.tap_details ? g : this.checkbox(
        "Ouvrir la fiche Home Assistant par appui long",
        !o.disable_hold,
        (A) => u({ disable_hold: !A })
      )}` : g}
        ` : h ? p`
          ${Object.entries(Ia).map(([A, z]) => {
        const T = A;
        return T === "show_setpoint" && b || T === "show_turn_on" && x || T === "show_turn_off" && (w || y?.includes("off")) ? this.checkbox(z, c[T] !== !1, (I) => u({ [T]: I })) : g;
      })}
          ${y?.some((A) => Object.hasOwn(Le, A)) ? p`<strong>Modes proposés</strong>` : g}
          ${Object.entries(Le).filter(([A]) => y?.includes(A)).map(([A, z]) => this.checkbox(
        z,
        c.modes?.[A] !== !1,
        (T) => u({ modes: { ...c.modes, [A]: T } })
      ))}
        ` : g : g}
        ${a ? p`
          <fieldset>
            ${Object.entries(n ? me : we).map(([A, { label: z }]) => {
        if (n && A !== "power" && !k.some((V) => V?.[`show_${A}`]) || !n && (A === "target_temperature" && !f || !h || A === "current_temperature" && m?.attributes.current_temperature === void 0)) return g;
        const T = s?.readings ?? {}, I = C(T, A), P = (V) => u({ readings: { ...T, [A]: { ...I, ...V } } });
        return !n && (c.display || l.explicit) && A !== "current_temperature" ? g : p`${this.checkbox(z, U(I), (V) => P({ visible: V, mode: I?.mode === "hidden" ? void 0 : I?.mode }))}
                ${U(I) ? p`<label>Icône · ${z}
                  <input .value=${G(I?.icon ?? "")} placeholder="Par défaut"
                    @change=${(V) => P({ icon: j(V).trim() })}></label>` : g}`;
      })}
          </fieldset>
        ` : g}
      </fieldset></details>` : g
    };
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), r = n[s], a = e.scene ? pn(e.scene) : e.url, o = (l) => t({
      ...e,
      zones: n.map((u, d) => d === s ? { ...u, ...l } : u)
    }), c = (l, u, d) => this.picker(l, "zone", u ? [u] : [], !1, (h) => {
      h?.[0] && d(h[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? di(n.length, c("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : g}
        ${r ? p`
          <label>Zone active<select data-value=${s} @change=${(l) => {
      this.zoneIndex = Number(j(l)), this.requestUpdate();
    }}>${n.map((l, u) => p`<option value=${u}>${u + 1} · ${l.entity}</option>`)}</select></label>
          ${c("Entité de la zone", r.entity, (l) => o({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const u = l.currentTarget.getBoundingClientRect(), d = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      o({ x: d((l.clientX - u.left) / u.width), y: d((l.clientY - u.top) / u.height) });
    }}>
              <img alt="" src=${a ?? ""} referrerpolicy="no-referrer">
              ${n.map((l, u) => p`<b ?data-current=${u === s}
                style=${`left:${l.x}%;top:${l.y}%`}>${u + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([l, u]) => p`<label>${u} · ${r[l] ?? 100} %
              <input type="range" min=${l === "extent" ? 1 : 0} max=${l === "extent" ? 200 : 100} step=".1"
                .value=${String(r[l] ?? 100)}
                @input=${(d) => o({ [l]: d.target.valueAsNumber })}>
            </label>`)}
          ${r.layer ? g : p`
            ${r.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!r.dynamic,
      (l) => o({ dynamic: l })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${r.color ?? "#ffad56"}
              @change=${(l) => o({ color: j(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${G(r[l] ?? "")}
              @change=${(u) => {
      const d = u.target;
      d.setCustomValidity(!d.value || hi(d.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), d.reportValidity() && o({ mask: void 0, layer: void 0, [l]: d.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, u) => u !== s) })}>
            Supprimer cette zone</button>` : g}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (a, o = !1) => {
      const c = { ...e };
      o && (c.mode = a ? "immersive" : "standard");
      const l = { ...t };
      delete l.url, delete l.scene, delete l.cozy, o && t.cozy !== a?.cozy && delete l.sources, a || Object.keys(l).length ? c.background = { ...l, ...a } : delete c.background, this.changeConfig(c);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, r = t.cozy ?? (t.scene || t.url ? void 0 : "salon");
    return {
      basic: p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !r)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(Ke).map((a) => p`
            <button type="button" aria-pressed=${String(r === a)}
              @click=${() => n({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${ui(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : _t[a][0]}
            </button>`) : g}
        </div>
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(_t).map((a) => p`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => n({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${pn(a)}
                  @error=${(o) => {
        o.target.hidden = !0;
      }}>${_t[a][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${G(t.url ?? "")}
            @input=${(a) => {
        const o = a.target;
        o.setCustomValidity(!o.value || Oa(o.value) ? "" : "Chemin local ou URL HTTPS attendu.");
      }}
            @change=${(a) => {
        const o = a.target;
        o.reportValidity() && n(o.value ? { url: o.value } : void 0, !0);
      }}>
        </label>
      </fieldset>
    </details>`,
      advanced: p`<details><summary>Cadrage et éclairage du décor</summary><fieldset>
        ${r ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Ke[r].map((a, o) => {
        if (un(r, o) === "binary_sensor") return g;
        const c = t.sources?.[o] || void 0, l = un(r, o);
        return di(`${r}-${o}`, this.picker(a, l, c ? [c] : [], !1, (u) => {
          const d = Ke[r].map((h, m) => t.sources?.[m] ?? "");
          d[o] = u?.[0] ?? "", n({ ...t, cozy: r, sources: d });
        }, !1));
      })}` : g}
        ${[
        ["x", "Position horizontale", 50],
        ["y", "Position verticale", 50],
        ["zoom", "Zoom", 100],
        ["shade", "Voile de contraste", r === "salon-rustique" ? 0 : 8],
        ["opacity", "Opacité de l’image", 100]
      ].map(([a, o, c]) => p`
          <label>${o} · ${t[a] ?? c} %
            <input type="range" min=${a === "zoom" ? 100 : 0} max=${a === "zoom" ? 300 : 100}
              .value=${String(t[a] ?? c)}
              @input=${(l) => n({ ...t, [a]: l.target.valueAsNumber })}>
          </label>`)}
        ${t.scene || t.url ? p`
          ${this.checkbox(
        "Activer les zones sur cette image",
        t.interactive !== !1,
        (a) => n({ ...t, interactive: a })
      )}
          ${t.interactive === !1 ? g : this.zoneEditor(t, n)}
        ` : g}
      </fieldset>
    </details>`
    };
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && Qe(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Zt(this.hass?.areas, e.area)), n = [...new Set(gn(e, t).map((r) => fn(r) ? "openings" : r))], s = (r, a) => {
      if (a < 0 || a >= n.length || n[a] === r) return;
      const o = n.filter((c) => c !== r);
      o.splice(a, 0, r), this.changeConfig({ ...e, indicator_order: o });
    };
    return p`<ol class="indicator-order">
          ${st(n, (r) => r, (r, a) => p`
            <li @dragover=${(o) => {
      this.draggedGroup && o.preventDefault();
    }}
                @drop=${(o) => {
      this.draggedGroup && (o.preventDefault(), fn(this.draggedGroup) || s(this.draggedGroup, a), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${Xe[r]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(o) => {
      this.draggedGroup = r, o.dataTransfer?.setData("text/plain", Xe[r]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${Xe[r]}`} aria-disabled=${String(a === 0)}
                @click=${() => s(r, a - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${Xe[r]}`} aria-disabled=${String(a === n.length - 1)}
                @click=${() => s(r, a + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((v) => {
      const x = Zt(t, v);
      return x ? [{ id: v, name: x }] : [];
    }).sort((v, x) => v.name.localeCompare(x.name)), s = e.area && !Zt(t, e.area), { manual: r, ...a } = Pa, o = e.background, c = kt(e) === "immersive", l = c ? this.gallery(e) : void 0, u = this.ambient(e), d = this.renderOpenings(e), h = this.equipment(e, "lighting"), m = this.equipment(e, "climate"), y = o?.sources?.[4], b = (v) => {
      const x = Ke["salon-rustique"].map((w, f) => f === 4 ? v : o?.sources?.[f] ?? "");
      this.changeConfig({ ...e, background: { ...o, sources: x } });
    };
    return ki({
      sources: p`
        ${this.selector(
        "Zone",
        { area: {} },
        e.area,
        (v) => this.changeText("area", typeof v == "string" ? v : ""),
        () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(v) => this.changeText("area", j(v))}>
              <option value="">Aucune zone</option>
              ${s ? p`<option value=${e.area}>Zone indisponible</option>` : g}
              ${n.map(({ id: v, name: x }) => p`<option value=${v}>${x}</option>`)}
            </select>
            ${n.length === 0 ? p`<small>Aucune zone disponible.</small>` : g}
          `
      )}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${G(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(v) => this.changeText("name", j(v))}>
        ` : g}
        <small>La zone sert à détecter les entités. Vous pouvez choisir une source manuelle pour chaque fonction.</small>
        ${u.sources}
        ${d.sources}
        ${h.sources}
        ${m.sources}
        `,
      display: p`
          ${u.display}
          ${d.display}
          ${h.display}
          ${m.display}
          ${this.renderMetric(e, de[2])}
        `,
      appearance: p`
          <label>Mode de la carte
            <select data-value=${kt(e)} @change=${(v) => this.changeConfig({
        ...e,
        mode: j(v)
      })}>
              <option value="standard">Standard</option><option value="immersive">Immersif</option>
            </select>
          </label>
          ${l?.basic ?? g}
          ${wi(e, (v, x) => {
        const w = { ...e };
        x === void 0 ? delete w[v] : w[v] = x, this.changeConfig(w);
      })}
        `,
      advanced: p`
          ${l?.advanced ?? g}
          ${u.advanced}
          ${d.advanced}
          ${h.advanced}
          ${m.advanced}
          <details><summary>Titre et disposition</summary><fieldset>
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([v, x]) => this.checkbox(
        x,
        e[v] !== !1,
        (w) => this.changeConfig({ ...e, [v]: w })
      ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Qe(e)} @change=${(v) => this.changeConfig({
        ...e,
        room_icon: j(v)
      })}>${Se(ja)}</select>
        </label>
        ${Qe(e) === "custom" ? this.selector(
        "Icône personnalisée de la pièce",
        { icon: {} },
        e.area_icon,
        (v) => this.changeText("area_icon", typeof v == "string" ? v.trim() : ""),
        () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${G(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(v) => this.changeText("area_icon", j(v).trim())}>
          </label>`
      ) : g}
        ${e.show_name !== !1 ? p`
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${G(String(e.title_size ?? 24))}
              @change=${(v) => {
        const x = v.target;
        x.value && x.reportValidity() && this.changeConfig({ ...e, title_size: x.valueAsNumber });
      }}>
          </label>
        ` : g}

        ${!e.mode && !e.band && kt(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? bn}
          @change=${(v) => this.changeConfig({
        ...e,
        presentation: j(v)
      })}>
          ${Se(a)}
          ${e.presentation === "manual" ? p`<option value="manual">${r}</option>` : g}
        </select>` : g}
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(v) => this.changeConfig({
        ...e,
        band: j(v)
      })}>${Se(Da)}</select>
        </label>
        ${c ? g : p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(v) => this.changeConfig({
        ...e,
        illumination: j(v)
      })}>${Se(Ra)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${G(String(e.illumination_intensity ?? 70))}
              @input=${(v) => this.changeConfig({
        ...e,
        illumination_intensity: v.currentTarget.valueAsNumber
      })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : g}
        `}
        ${Qe(e) !== "none" ? this.checkbox(
        "Colorer l’icône selon l’éclairage",
        e.color_icon ?? e.lighting?.show_indicator ?? !0,
        (v) => this.changeConfig({ ...e, color_icon: v })
      ) : g}
          ${c && o?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!y || this.advanced.has("fire"), (v) => {
        v ? this.advanced.add("fire") : (this.advanced.delete("fire"), b("")), this.requestUpdate();
      }, p`<fieldset>${this.picker(
        "Foyer (capteur passif)",
        "binary_sensor",
        y ? [y] : [],
        !1,
        (v) => b(v?.[0] ?? ""),
        !1
      )}</fieldset>`) : g}
          ${this.checkbox("Menu trois points", e.show_more !== !1, (v) => this.changeConfig({ ...e, show_more: v }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          </fieldset></details>
          ${e.ambient_enabled !== !1 ? [de[0], de[1]].map(({ field: v, key: x, label: w }) => {
        const f = e.metrics?.[x];
        if (e[v] === !1 || !U(f)) return g;
        const _ = f?.mode === "icon" || !f?.mode && x === "humidity";
        return p`<strong>${w}</strong>
              ${x === "temperature" ? this.precisionSelection(f?.precision) : g}
              ${this.checkbox(`Icône · ${w}`, _, ($) => this.changeMetric(x, "mode", $ ? "icon" : "value"))}
              ${_ ? this.selector(
          `Icône personnalisée · ${w}`,
          { icon: {} },
          f?.icon,
          ($) => this.changeMetric(x, "icon", typeof $ == "string" ? $ : void 0),
          () => p`<label>Icône personnalisée · ${w}<input .value=${G(f?.icon ?? "")}
                  @change=${($) => this.changeMetric(x, "icon", j($))}></label>`
        ) : g}`;
      }) : g}
      `
    });
  }
  static styles = [In, Ai, ee`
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
customElements.get(mn) || customElements.define(mn, xl);
customElements.get(Nt) || customElements.define(Nt, wl);
customElements.get(sn) || customElements.define(sn, Mc);
customElements.get(ot) || customElements.define(ot, kc);
customElements.get(Yi) || customElements.define(Yi, Uo);
customElements.get(rt) || customElements.define(rt, Lo);
const Te = window.customCards ??= [];
Te.some(({ type: i }) => i === Nt) || Te.push({
  type: Nt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
Te.some(({ type: i }) => i === ot) || Te.push({
  type: ot,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
Te.some(({ type: i }) => i === rt) || Te.push({
  type: rt,
  name: "Noctis En-tête",
  description: "Heure, mesures, état de l’alarme et notifications du tableau de bord.",
  preview: !0
});
customElements.get(Bi) || customElements.define(Bi, lo);
const Zs = { today: no, rain: so, week: ao };
for (const i of Object.keys(Zs)) {
  const { tag: e, name: t, description: n } = xe[i];
  customElements.get(e) || customElements.define(e, Zs[i]), Te.some(({ type: s }) => s === e) || Te.push({ type: e, name: t, description: n, preview: !0 });
}
