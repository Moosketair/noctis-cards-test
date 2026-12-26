function N(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function I(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function mt(i, e) {
  const t = I(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function ln(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const Fe = "noctis-laundry-card", Qt = "noctis-laundry-card-editor", cn = ["wash", "rinse", "spin", "dry"], dn = [...cn, "running", "ready", "unload"], un = {
  wash: "Lavage",
  rinse: "Rinçage",
  spin: "Essorage",
  dry: "Séchage",
  running: "En cours",
  ready: "Prête",
  unload: "À vider"
}, hn = { washer: "Lave-culotte", dryer: "Sèche-culotte" }, pn = {
  show_background: "Fond Cozy",
  show_appliances: "Illustrations des machines",
  animate: "Animer les hublots"
}, ls = ["minutes", "seconds", "clock", "timestamp"];
function Ot(i) {
  if (typeof i != "string") return;
  const e = i.trim().toLowerCase();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
function lt(i, e) {
  if (i === void 0) return;
  const t = typeof i == "string" ? { entity: i } : i;
  if (!N(t) || typeof t.entity != "string" || !/^\w+\.\w+$/.test(t.entity.trim()))
    throw new Error(`${e} : indiquer une entité Home Assistant.`);
  if (t.attribute !== void 0 && (typeof t.attribute != "string" || !t.attribute.trim()))
    throw new Error(`${e}.attribute : indiquer un nom d’attribut.`);
  return { entity: t.entity.trim(), attribute: t.attribute?.trim() };
}
function cs(i, e) {
  const t = /* @__PURE__ */ new Map();
  if (i === void 0) return t;
  if (!N(i)) throw new Error(`${e} : indiquer les correspondances d’états.`);
  for (const [n, s] of Object.entries(i)) {
    const o = dn.find((a) => a === n);
    if (!o || !Array.isArray(s))
      throw new Error(`${e}.${n} : utiliser une liste pour un état reconnu.`);
    for (const a of s) {
      const r = Ot(a);
      if (!r || t.has(r))
        throw new Error(`${e}.${n} : chaque valeur doit être disponible et associée une seule fois.`);
      t.set(r, o);
    }
  }
  return t;
}
function Si(i, e) {
  if (!N(i)) throw new Error(`${e} : indiquer la configuration de la machine.`);
  const t = lt(i.remaining, `${e}.remaining`), n = N(i.remaining) ? i.remaining.format : void 0, s = ls.find((o) => o === (n ?? "minutes"));
  if (!s) throw new Error(`${e}.remaining.format : utiliser minutes, seconds, clock ou timestamp.`);
  return {
    status: lt(i.status, `${e}.status`),
    phase: lt(i.phase, `${e}.phase`),
    unload: lt(i.unload, `${e}.unload`),
    remaining: t && { ...t, format: s },
    states: cs(i.states, `${e}.states`)
  };
}
function wt(i) {
  if (!N(i)) throw new Error("Indiquer la configuration de la carte Buanderie.");
  for (const e of Object.keys(pn))
    if (i[e] !== void 0 && typeof i[e] != "boolean")
      throw new Error(`${e} : utiliser true ou false.`);
  return {
    washer: Si(i.washer ?? {}, "washer"),
    dryer: Si(i.dryer ?? {}, "dryer"),
    animate: i.animate !== !1,
    showBackground: i.show_background !== !1,
    showAppliances: i.show_appliances !== !1
  };
}
const ft = globalThis, mi = ft.ShadowRoot && (ft.ShadyCSS === void 0 || ft.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, fi = /* @__PURE__ */ Symbol(), Mi = /* @__PURE__ */ new WeakMap();
let mn = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== fi) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (mi && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Mi.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Mi.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const fe = (i) => new mn(typeof i == "string" ? i : i + "", void 0, fi), ye = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, o) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[o + 1], i[0]);
  return new mn(t, i, fi);
}, ds = (i, e) => {
  if (mi) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = ft.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, Ci = mi ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return fe(t);
})(i) : i;
const { is: us, defineProperty: hs, getOwnPropertyDescriptor: ps, getOwnPropertyNames: ms, getOwnPropertySymbols: fs, getPrototypeOf: gs } = Object, qt = globalThis, zi = qt.trustedTypes, bs = zi ? zi.emptyScript : "", ys = qt.reactiveElementPolyfillSupport, Ye = (i, e) => i, ei = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? bs : null;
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
} }, fn = (i, e) => !us(i, e), Ei = { attribute: !0, type: String, converter: ei, reflect: !1, useDefault: !1, hasChanged: fn };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), qt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Ne = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Ei) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && hs(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: o } = ps(this.prototype, e) ?? { get() {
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
    return this.elementProperties.get(e) ?? Ei;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ye("elementProperties"))) return;
    const e = gs(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ye("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ye("properties"))) {
      const t = this.properties, n = [...ms(t), ...fs(t)];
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
      for (const s of n) t.unshift(Ci(s));
    } else e !== void 0 && t.push(Ci(e));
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
    return ds(e, this.constructor.elementStyles), e;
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
      const o = (n.converter?.toAttribute !== void 0 ? n.converter : ei).toAttribute(t, n.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = n.getPropertyOptions(s), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : ei;
      this._$Em = s;
      const r = a.fromAttribute(t, o.type);
      this[s] = r ?? this._$Ej?.get(s) ?? r, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, o) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (o = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? fn)(o, t) || n.useDefault && n.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
Ne.elementStyles = [], Ne.shadowRootOptions = { mode: "open" }, Ne[Ye("elementProperties")] = /* @__PURE__ */ new Map(), Ne[Ye("finalized")] = /* @__PURE__ */ new Map(), ys?.({ ReactiveElement: Ne }), (qt.reactiveElementVersions ??= []).push("2.1.2");
const gi = globalThis, Ti = (i) => i, _t = gi.trustedTypes, Oi = _t ? _t.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, gn = "$lit$", _e = `lit$${Math.random().toFixed(9).slice(2)}$`, bn = "?" + _e, vs = `<${bn}>`, Te = document, Qe = () => Te.createComment(""), et = (i) => i === null || typeof i != "object" && typeof i != "function", bi = Array.isArray, $s = (i) => bi(i) || typeof i?.[Symbol.iterator] == "function", jt = `[ 	
\f\r]`, Je = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, qi = /-->/g, Ii = />/g, Se = RegExp(`>|${jt}(?:([^\\s"'>=/]+)(${jt}*=${jt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ri = /'/g, Ni = /"/g, yn = /^(?:script|style|textarea|title)$/i, vn = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), p = vn(1), Lt = vn(2), ie = /* @__PURE__ */ Symbol.for("lit-noChange"), m = /* @__PURE__ */ Symbol.for("lit-nothing"), Pi = /* @__PURE__ */ new WeakMap(), ze = Te.createTreeWalker(Te, 129);
function $n(i, e) {
  if (!bi(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Oi !== void 0 ? Oi.createHTML(e) : e;
}
const ws = (i, e) => {
  const t = i.length - 1, n = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Je;
  for (let r = 0; r < t; r++) {
    const d = i[r];
    let l, c, u = -1, h = 0;
    for (; h < d.length && (a.lastIndex = h, c = a.exec(d), c !== null); ) h = a.lastIndex, a === Je ? c[1] === "!--" ? a = qi : c[1] !== void 0 ? a = Ii : c[2] !== void 0 ? (yn.test(c[2]) && (s = RegExp("</" + c[2], "g")), a = Se) : c[3] !== void 0 && (a = Se) : a === Se ? c[0] === ">" ? (a = s ?? Je, u = -1) : c[1] === void 0 ? u = -2 : (u = a.lastIndex - c[2].length, l = c[1], a = c[3] === void 0 ? Se : c[3] === '"' ? Ni : Ri) : a === Ni || a === Ri ? a = Se : a === qi || a === Ii ? a = Je : (a = Se, s = void 0);
    const f = a === Se && i[r + 1].startsWith("/>") ? " " : "";
    o += a === Je ? d + vs : u >= 0 ? (n.push(l), d.slice(0, u) + gn + d.slice(u) + _e + f) : d + _e + (u === -2 ? r : f);
  }
  return [$n(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class tt {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let o = 0, a = 0;
    const r = e.length - 1, d = this.parts, [l, c] = ws(e, t);
    if (this.el = tt.createElement(l, n), ze.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = ze.nextNode()) !== null && d.length < r; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(gn)) {
          const h = c[a++], f = s.getAttribute(u).split(_e), y = /([.?@])?(.*)/.exec(h);
          d.push({ type: 1, index: o, name: y[2], strings: f, ctor: y[1] === "." ? xs : y[1] === "?" ? ks : y[1] === "@" ? As : It }), s.removeAttribute(u);
        } else u.startsWith(_e) && (d.push({ type: 6, index: o }), s.removeAttribute(u));
        if (yn.test(s.tagName)) {
          const u = s.textContent.split(_e), h = u.length - 1;
          if (h > 0) {
            s.textContent = _t ? _t.emptyScript : "";
            for (let f = 0; f < h; f++) s.append(u[f], Qe()), ze.nextNode(), d.push({ type: 2, index: ++o });
            s.append(u[h], Qe());
          }
        }
      } else if (s.nodeType === 8) if (s.data === bn) d.push({ type: 2, index: o });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(_e, u + 1)) !== -1; ) d.push({ type: 7, index: o }), u += _e.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const n = Te.createElement("template");
    return n.innerHTML = e, n;
  }
}
function Be(i, e, t = i, n) {
  if (e === ie) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const o = et(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = Be(i, s._$AS(i, e.values), s, n)), e;
}
class _s {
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
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? Te).importNode(t, !0);
    ze.currentNode = s;
    let o = ze.nextNode(), a = 0, r = 0, d = n[0];
    for (; d !== void 0; ) {
      if (a === d.index) {
        let l;
        d.type === 2 ? l = new We(o, o.nextSibling, this, e) : d.type === 1 ? l = new d.ctor(o, d.name, d.strings, this, e) : d.type === 6 && (l = new Ss(o, this, e)), this._$AV.push(l), d = n[++r];
      }
      a !== d?.index && (o = ze.nextNode(), a++);
    }
    return ze.currentNode = Te, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class We {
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
    e = Be(this, e, t), et(e) ? e === m || e == null || e === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : e !== this._$AH && e !== ie && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : $s(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== m && et(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Te.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = tt.createElement($n(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const o = new _s(s, this), a = o.u(this.options);
      o.p(t), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = Pi.get(e.strings);
    return t === void 0 && Pi.set(e.strings, t = new tt(e)), t;
  }
  k(e) {
    bi(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const o of e) s === t.length ? t.push(n = new We(this.O(Qe()), this.O(Qe()), this, this.options)) : n = t[s], n._$AI(o), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = Ti(e).nextSibling;
      Ti(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class It {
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
    if (o === void 0) e = Be(this, e, t, 0), a = !et(e) || e !== this._$AH && e !== ie, a && (this._$AH = e);
    else {
      const r = e;
      let d, l;
      for (e = o[0], d = 0; d < o.length - 1; d++) l = Be(this, r[n + d], t, d), l === ie && (l = this._$AH[d]), a ||= !et(l) || l !== this._$AH[d], l === m ? e = m : e !== m && (e += (l ?? "") + o[d + 1]), this._$AH[d] = l;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class xs extends It {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === m ? void 0 : e;
  }
}
class ks extends It {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== m);
  }
}
class As extends It {
  constructor(e, t, n, s, o) {
    super(e, t, n, s, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = Be(this, e, t, 0) ?? m) === ie) return;
    const n = this._$AH, s = e === m && n !== m || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, o = e !== m && (n === m || s);
    s && this.element.removeEventListener(this.name, this, n), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ss {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Be(this, e);
  }
}
const Ms = { I: We }, Cs = gi.litHtmlPolyfillSupport;
Cs?.(tt, We), (gi.litHtmlVersions ??= []).push("3.3.3");
const zs = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const o = t?.renderBefore ?? null;
    n._$litPart$ = s = new We(e.insertBefore(Qe(), o), o, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const yi = globalThis;
let ke = class extends Ne {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = zs(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return ie;
  }
};
ke._$litElement$ = !0, ke.finalized = !0, yi.litElementHydrateSupport?.({ LitElement: ke });
const Es = yi.litElementPolyfillSupport;
Es?.({ LitElement: ke });
(yi.litElementVersions ??= []).push("4.2.2");
function wn(i, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const _n = ye`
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
`, vi = ye`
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
function ae(i) {
  if (!N(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Ht = 6e4;
function gt(i, e) {
  const t = I(i, e?.entity), n = ae(t);
  if (!(!n || !Ot(n)))
    return e?.attribute ? I(t?.attributes, e.attribute) : n;
}
function Di(i, e) {
  const t = Ot(e);
  return t ? i.states.get(t) : void 0;
}
function Ts(i, e) {
  const t = Di(i, gt(e, i.status));
  if (!t) return "unavailable";
  if (t === "running") {
    const n = Di(i, gt(e, i.phase));
    return cn.find((s) => s === n) ?? "running";
  }
  if ((t === "ready" || t === "unload") && i.unload) {
    const n = Ot(gt(e, i.unload));
    return n === "on" ? "unload" : n === "off" ? "ready" : "unavailable";
  }
  return t;
}
function Os(i, e) {
  if (e === "clock" && typeof i == "string") {
    const s = /^(?:(\d+):)?(\d{1,2}):([0-5]\d)$/.exec(i.trim());
    if (!s || s[1] && Number(s[2]) >= 60) return;
    const o = Math.ceil(Number(s[1] ?? 0) * 60 + Number(s[2]) + Number(s[3]) / 60);
    return Number.isSafeInteger(o) ? o : void 0;
  }
  if (e === "clock") return;
  const t = typeof i == "number" ? i : typeof i == "string" && /^\d+(?:\.\d+)?$/.test(i.trim()) ? Number(i) : NaN, n = Math.ceil(e === "seconds" ? t / 60 : t);
  return t >= 0 && Number.isSafeInteger(n) ? n : void 0;
}
function qs(i, e, t = Date.now()) {
  const n = e?.connected === !1 ? "unavailable" : Ts(i, e?.states), s = i.remaining;
  if (n === "ready" || n === "unload" || n === "unavailable" || !s) return { state: n };
  const o = gt(e?.states, s);
  if (s.format !== "timestamp") return { state: n, minutes: Os(o, s.format) };
  if (typeof o != "string" || !/^\d{4}-\d\d-\d\dT.*(?:Z|[+-]\d\d:\d\d)$/i.test(o)) return { state: n };
  const a = Date.parse(o);
  if (!Number.isFinite(a)) return { state: n };
  const r = Math.max(0, a - t);
  return { state: n, minutes: Math.ceil(r / Ht), refreshIn: r ? r % Ht || Ht : void 0 };
}
function Is(i) {
  if (i < 60) return `${i} min`;
  const e = Math.floor(i / 60);
  return i % 60 === 0 ? `${e} h` : `${e} h ${String(i % 60).padStart(2, "0")}`;
}
const Rs = ye`
  :host {
    --noctis-intrinsic-height: 184px;
    --noctis-laundry-wash: var(--info-color, var(--noctis-focus));
    --noctis-laundry-dry: var(--state-active-color, var(--success-color, var(--noctis-focus)));
    --noctis-laundry-unload: var(--warning-color, var(--noctis-focus));
    font: 14px/1.35 Roboto, system-ui, sans-serif;
  }

  .viewport {
    container-type: size;
  }

  .backdrop {
    position: absolute;
    inset: 0;
    z-index: -1;
    overflow: hidden;
  }

  .backdrop img {
    position: absolute;
    top: 50%;
    left: 0;
    /* Show at most the left 49% of the plate. The background appliances start at 64%. */
    width: max(205%, calc(100cqh * 1254 / 622));
    transform: translateY(-50%);
  }

  .backdrop::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(0deg, #0d1e2b60, #0d1e2b14);
  }

  .picture-slot {
    position: relative;
    container-type: size;
    place-self: stretch;
    min-width: 0;
    min-height: 0;
  }

  .picture {
    position: absolute;
    top: 50%;
    left: 50%;
    width: min(100%, var(--picture-limit, 122px), calc(100cqh * 324 / 406));
    aspect-ratio: 324 / 406;
    transform: translate(-50%, -50%);
    overflow: hidden;
    border-radius: 7% 7% 5% 5% / 6% 6% 4% 4%;
    box-shadow: 0 3px 8px #130d0950;
  }

  /* Preserve a margin around each cabinet on the 854 × 423 plate. */
  .plate { position: absolute; left: -29.321%; top: -3.448%; width: 263.58%; height: 104.187%; max-width: none; }
  .dryer .plate { left: -135.185%; }

  /* Project the original drum coordinates into the portrait crops above. */
  .window {
    position: absolute;
    top: 51.146%;
    width: 62.47%;
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
    overflow: hidden;
    isolation: isolate;
    border-radius: 50%;
    background: #151718;
  }

  .window.washer { left: 49.226%; }
  .window.dryer { left: 49.321%; }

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

  .window[data-state="ready"] {
    background: radial-gradient(ellipse at 42% 72%, #384348, #1d272d 42%, #101416 73%);
  }
  .window[data-state="ready"] .drum { visibility: hidden; }
  .window[data-state="wash"] .drum { animation: laundry-wash 2.8s ease-in-out infinite alternate; }
  .window[data-state="rinse"] .drum { animation: laundry-rinse 1.65s ease-in-out infinite alternate; filter: brightness(1.13) saturate(.62); }
  .window[data-state="rinse"]::after { background: linear-gradient(168deg, #d6f1fc50, transparent 45%, #68b7d44f 90%); }
  .window[data-state="spin"] .drum { animation: laundry-spin .72s linear infinite; }
  .window[data-state="dry"] .drum { animation: laundry-tumble 2.8s ease-in-out infinite; }
  .window[data-state="running"] .drum { animation: laundry-spin 7s linear infinite; }
  .window[data-state="unload"] .drum { transform: rotate(12deg); filter: brightness(.84) saturate(.52); }
  .window[data-state="unavailable"] .drum { filter: brightness(.61) saturate(.36); }

  @keyframes laundry-wash { from { transform: rotate(-37deg); } to { transform: rotate(43deg); } }
  @keyframes laundry-rinse {
    0%, 18% { transform: rotate(14deg) scale(1.05); }
    34% { transform: rotate(-14deg) scale(1.08); }
    50%, 70% { transform: rotate(5deg) scale(1.09); }
    100% { transform: rotate(-23deg) scale(1.11); }
  }
  @keyframes laundry-spin { from { transform: scale(1.14) rotate(0); } to { transform: scale(1.14) rotate(360deg); } }
  @keyframes laundry-tumble {
    0% { transform: rotate(0); }
    44% { transform: rotate(145deg); }
    62%, 75% { transform: rotate(216deg); }
    100% { transform: rotate(360deg); }
  }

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

  .band section {
    display: grid;
    place-items: center;
    min-width: 0;
    min-height: 0;
    padding: 10px 9px;
  }
  .band[data-pictures] section {
    grid-template: minmax(0, 1fr) / minmax(0, 1fr) minmax(0, 1.05fr);
    gap: 9px;
  }
  .info {
    width: min(100%, 160px);
    min-width: 0;
    padding: 7px 8px;
    box-sizing: border-box;
    border-radius: 9px;
    background: var(--noctis-surface);
    text-align: center;
  }
  .band[data-pictures] .info { text-align: start; }
  .machine-name { margin: 0 0 3px; font-size: 15px; font-weight: 650; }
  .reading { margin: 0; font-size: 13px; font-variant-numeric: tabular-nums; }
  .remaining {
    margin: 2px 0 0;
    font-size: 21px;
    font-weight: 700;
    line-height: 1.15;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .band :is([data-state="wash"], [data-state="rinse"], [data-state="spin"], .washer[data-state="running"]) .phase {
    color: var(--noctis-laundry-wash);
  }
  .band :is([data-state="dry"], .dryer[data-state="running"]) .phase { color: var(--noctis-laundry-dry); }
  .band [data-state="unload"] .phase { color: var(--noctis-laundry-unload); }
  .band [data-state="unavailable"] .phase { color: var(--noctis-muted); }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  @container (max-width: 470px) {
    .band section { padding: 5px; }
    .band[data-pictures] section { grid-template: minmax(0, 1fr) 66px / minmax(0, 1fr); gap: 4px; }
    .picture-slot { --picture-limit: 77px; }
    .band[data-pictures] .info { padding: 4px 3px; text-align: center; }
    .machine-name { font-size: 14px; }
    .reading { font-size: 12px; }
    .remaining { font-size: 17px; }
  }

  .band[data-static] .window .drum { animation: none; }
  @media (prefers-reduced-motion: reduce) {
    .band .window .drum { animation: none; }
  }
`, Ns = {
  ...un,
  unavailable: "Indisponible"
}, xt = (i) => new URL(i, import.meta.url).href, Ps = xt("cozy-laundry-scene.jpg"), Ds = xt("cozy-laundry-room.webp"), Ut = [
  { side: "washer", image: xt("cozy-laundry-wash.jpg") },
  { side: "dryer", image: xt("cozy-laundry-dry.jpg") }
];
class js extends ke {
  static styles = [vi, _n, Rs];
  static getConfigElement() {
    return document.createElement(Qt);
  }
  static getStubConfig() {
    return { type: `custom:${Fe}` };
  }
  config = wt({});
  homeAssistant;
  readings = Ut.map(() => ({ state: "unavailable" }));
  refreshTimer;
  set hass(e) {
    this.homeAssistant = e, this.updateReadings();
  }
  setConfig(e) {
    this.config = wt(e), this.updateReadings(), this.requestUpdate();
  }
  getGridOptions() {
    return { columns: 12, min_columns: 12, max_columns: 12, rows: 3, min_rows: 2 };
  }
  getCardSize() {
    return 4;
  }
  connectedCallback() {
    super.connectedCallback(), this.updateReadings();
  }
  disconnectedCallback() {
    this.clearRefresh(), super.disconnectedCallback();
  }
  clearRefresh() {
    window.clearTimeout(this.refreshTimer), this.refreshTimer = void 0;
  }
  updateReadings() {
    const e = Date.now(), t = Ut.map(({ side: o }) => qs(this.config[o], this.homeAssistant, e));
    t.some(({ state: o, minutes: a }, r) => o !== this.readings[r].state || a !== this.readings[r].minutes) && (this.readings = t, this.requestUpdate()), this.clearRefresh();
    const s = Math.min(...t.map((o) => o.refreshIn ?? 1 / 0));
    this.isConnected && Number.isFinite(s) && (this.refreshTimer = window.setTimeout(() => this.updateReadings(), s));
  }
  render() {
    return wn("Buanderie", p`
      <div class="band" ?data-pictures=${this.config.showAppliances} ?data-static=${!this.config.animate}>
        ${this.config.showBackground ? p`
          <div class="backdrop" aria-hidden="true"><img src=${Ds} alt=""></div>
        ` : m}
        ${Ut.map(({ side: e, image: t }, n) => {
      const { state: s, minutes: o } = this.readings[n], a = hn[e];
      return p`
            <section class=${e} data-state=${s} aria-label=${a}>
              ${this.config.showAppliances ? p`
                <div class="picture-slot" aria-hidden="true">
                  <div class="picture">
                    <img class="plate" src=${Ps} alt="">
                    <div class="window ${e}" data-state=${s}>
                      <img class="drum" src=${t} alt="">
                    </div>
                  </div>
                </div>
              ` : m}
              <div class="info">
                <p class="machine-name">${a}</p>
                <p class="reading"><span class="phase" aria-live="polite">${Ns[s]}</span></p>
                ${o === void 0 ? m : p`
                  <p class="remaining"><span class="sr-only">Temps restant </span>${Is(o)}</p>
                `}
              </div>
            </section>
          `;
    })}
      </div>
    `);
  }
}
const Ls = /\b(?:washerdryer|washer dryer|laundry combo|lave linge sechant|lavante sechante|lavasecadora|lavasciuga|waschtrockner)\b/, Hs = /\b(?:washer|washing machine|machine a laver|lave linge|lave culotte|lavadora|lavatrice|waschmaschine)\b/, Us = /\b(?:dryer|tumble dryer|seche linge|seche culotte|secadora|asciugatrice|waschetrockner)\b/, Fs = /\b(?:dish ?washer|pressure washer|power washer|hand dryer|hair dryer|food dryer)\b/, Ft = /\b(?:status|state|etat|running|operation|operating|in progress|on cycle)\b/, ct = /\b(?:phase|step|stage|etape|job state|rinse|rincage|spin|essorage|wash cycle|dry cycle)\b/, Bt = /\b(?:cycle|programme?|program|laundry job)\b/, Wt = /\b(?:remaining|restant|restante|time left|time to end|end time|end at|finish time|finish at|finishes at|finish in|completion time|expected completion|fin de cycle|fin du cycle|fin programme|fin du programme|temps avant la fin)\b/, Vt = /\b(?:unload|unloading|to empty|needs emptying|laundry pending|a vider|vidage|linge a retirer|linge a sortir)\b/, ji = /\b(?:power|energie|energy|voltage|current|temperature|humidity|humidite|rssi|signal strength|wifi|battery|batterie|connectivity|connection|firmware|filter|filtre|noise|vibration|brightness|door|porte|alarm|alarme|error|erreur)\b/, Bs = /\b(?:washing|wash|lavage|rinse|rincage|spin|spinning|essorage|dry|drying|sechage)\b/, Ws = /^(?:s|sec|second|seconds|min|minute|minutes|h|hr|hour|hours)$/i;
function bt(i) {
  return typeof i == "string" ? i.replace(/([a-z0-9])([A-Z])/g, "$1 $2").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() : "";
}
function Gt(i, e) {
  return e.some((t) => {
    const n = bt(t);
    return Ls.test(n) || !Fs.test(n) && (i === "washer" ? Hs : Us).test(n);
  });
}
function Vs(i, e) {
  const t = I(i?.entities, e), s = I(i?.states, e)?.attributes ?? {}, o = e.split(".", 1)[0], a = [e.slice(o.length + 1), t?.name, t?.translation_key, s.friendly_name];
  return { entry: t, attributes: s, domain: o, name: a };
}
function Gs(i, e) {
  const { entry: t, attributes: n, domain: s, name: o } = e;
  if (t?.hidden || t?.entity_category || !["sensor", "binary_sensor", "input_boolean", "input_select", "select", "input_text", "input_number", "timer"].includes(s)) return !1;
  const a = o.map(bt).join(" "), r = Object.keys(n).map(bt), d = n.device_class ?? t?.device_class, l = Array.isArray(n.options) && n.options.some((c) => Bs.test(bt(c)));
  return i === "remaining" ? r.some((c) => Wt.test(c)) ? !0 : ji.test(a) ? !1 : Wt.test(a) || s === "timer" && Bt.test(a) || (d === "duration" || d === "timestamp" || Ws.test(String(n.unit_of_measurement ?? ""))) && /\b(?:fin|end|completion)\b/.test(a) && !/\b(?:last|previous|derniere|dernier|debut|start)\b/.test(a) : i === "unload" ? r.some((c) => Vt.test(c)) || Vt.test(a) : ji.test(a) || Wt.test(a) || Vt.test(a) ? !1 : i === "phase" ? l || ct.test(a) || r.some((c) => ct.test(c)) || Bt.test(a) && Ft.test(a) && s === "sensor" : l || Ft.test(a) || ct.test(a) || Bt.test(a) || r.some((c) => ct.test(c) || Ft.test(c));
}
function Zs(i, e, t) {
  const n = [.../* @__PURE__ */ new Set([...Object.keys(i?.states ?? {}), ...Object.keys(i?.entities ?? {})])].map((d) => ({ id: d, ...Vs(i, d) })), s = new Set(n.filter(({ entry: d, name: l }) => d?.device_id && Gt(e, l)).map(({ entry: d }) => d.device_id)), o = Object.entries(i?.devices ?? {}).flatMap(([d, l]) => !l || l.entry_type === "service" ? [] : !s.has(d) && !Gt(e, [l.name_by_user, l.name, l.model, l.model_id]) ? [] : [d]), a = new Set(o), r = n.filter(({ entry: d, name: l }) => t ? d?.device_id === t : d?.device_id ? a.has(d.device_id) : Gt(e, l));
  return {
    devices: o,
    entities: (d) => r.filter((l) => Gs(d, l)).map(({ id: l }) => l)
  };
}
const Li = {
  status: "État du cycle",
  phase: "Phase du cycle",
  remaining: "Temps restant",
  unload: "Signal de vidage"
}, Js = ["phase", "remaining", "unload"], Ks = [
  { value: "minutes", label: "Minutes" },
  { value: "seconds", label: "Secondes" },
  { value: "clock", label: "Durée (H:MM:SS)" },
  { value: "timestamp", label: "Date de fin (ISO 8601)" }
];
function dt(i) {
  return typeof i == "string" ? i : N(i) && typeof i.entity == "string" ? i.entity : void 0;
}
class Ys extends ke {
  static properties = { hass: { attribute: !1 }, config: { state: !0 }, error: { state: !0 } };
  allDevices = /* @__PURE__ */ new Set();
  allEntities = /* @__PURE__ */ new Set();
  constructor() {
    super(), this.config = { type: `custom:${Fe}` };
  }
  setConfig(e) {
    wt(e), this.config = e;
  }
  machine(e) {
    const t = this.config[e];
    return N(t) ? t : {};
  }
  updateConfig(e) {
    try {
      wt(e);
    } catch (t) {
      return this.error = t instanceof Error ? t.message : String(t), !1;
    }
    return this.error = void 0, this.config = e, ln(this, e), !0;
  }
  updateMachine(e, t, n) {
    const s = { ...this.machine(e) };
    return n === void 0 ? delete s[t] : s[t] = n, this.updateConfig({ ...this.config, [e]: s });
  }
  updateSource(e, t, n, s) {
    const o = this.machine(e)[t], a = typeof s == "string" && s.trim() ? n === "attribute" ? s : s.trim() : void 0;
    if (n === "entity" && (!a || !N(o))) {
      this.updateMachine(e, t, a);
      return;
    }
    const r = N(o) ? { ...o } : { entity: dt(o) };
    a === void 0 ? delete r[n] : Object.assign(r, { [n]: a }), this.updateMachine(e, t, r);
  }
  selector(e, t, n, s, o) {
    return p`
      <ha-selector data-field=${e} .hass=${this.hass} .label=${t} .selector=${n}
        .value=${s} .required=${!1}
        @value-changed=${(a) => {
      a.stopPropagation(), o(a.detail.value);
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
    const o = (n ? [.../* @__PURE__ */ new Set([...t, n])] : t).map((r) => {
      const d = I(this.hass?.devices, r);
      return { value: r, label: d?.name_by_user || d?.name || d?.model || r };
    }), a = this.allDevices.has(e) ? { device: {} } : { select: { options: o, mode: "dropdown" } };
    return this.selector(
      "device",
      "Appareil (facultatif)",
      a,
      n,
      (r) => this.updateMachine(e, "device", typeof r == "string" && r ? r : void 0)
    );
  }
  sourcePicker(e, t, n, s) {
    const o = n[t], a = dt(o), r = this.allEntities.has(e) ? {} : { include_entities: a ? [.../* @__PURE__ */ new Set([...s, a])] : s };
    return this.selector(
      t,
      Li[t],
      { entity: r },
      a,
      (d) => this.updateSource(e, t, "entity", d)
    );
  }
  stateField(e, t, n) {
    const s = n[t], o = Array.isArray(s) ? s.join(`
`) : "";
    return p`
      <label class="mapping">
        <span>${un[t]}</span>
        <textarea rows="1" data-state=${t} .value=${o} @change=${(a) => {
      const r = a.currentTarget, d = r.value.split(`
`).map((u) => u.trim()).filter(Boolean), l = this.machine(e).states, c = { ...N(l) ? l : {} };
      d.length ? c[t] = d : delete c[t], this.updateMachine(e, "states", c) || (r.value = o);
    }}></textarea>
      </label>
    `;
  }
  machineFields(e) {
    const t = this.machine(e), n = typeof t.device == "string" ? t.device : void 0, s = Zs(this.hass, e, n), o = (l) => this.sourcePicker(e, l, t, s.entities(l)), a = t.remaining, r = N(t.states) ? t.states : {}, d = ["status", ...Js].filter((l) => dt(t[l]));
    return p`
      <details data-machine=${e} ?open=${e === "washer"}>
        <summary>${hn[e]}</summary>
        <div class="fields">
          ${n || Object.keys(this.hass?.devices ?? {}).length ? p`
            ${this.devicePicker(e, s.devices, n)}
            ${this.scopeToggle(e, this.allDevices, "Afficher tous les appareils")}
          ` : m}
          ${this.scopeToggle(e, this.allEntities, "Afficher toutes les entités")}
          ${o("status")}
          ${o("remaining")}
          ${dt(a) ? this.selector(
      "format",
      "Format du temps restant",
      { select: { options: Ks, mode: "dropdown" } },
      N(a) ? a.format ?? "minutes" : "minutes",
      (l) => this.updateSource(e, "remaining", "format", l)
    ) : m}
          <details>
            <summary>Phase, vidage et attributs</summary>
            <div class="fields">
              ${o("phase")}
              ${o("unload")}
              ${d.map((l) => {
      const c = t[l];
      return p`
                  <label class="attribute">
                    <span>Attribut · ${Li[l]}</span>
                    <input type="text" data-field=${`attribute-${l}`}
                      .value=${N(c) ? c.attribute ?? "" : ""}
                      @input=${(u) => this.updateSource(e, l, "attribute", u.currentTarget.value)}>
                  </label>
                `;
    })}
            </div>
          </details>
          <details class="states">
            <summary>Correspondances des états</summary>
            <div class="fields">
              <p>Indiquez les valeurs brutes publiées par vos entités, une par ligne.</p>
              ${dn.map((l) => this.stateField(e, l, r))}
            </div>
          </details>
        </div>
      </details>
    `;
  }
  render() {
    return p`
      <div class="editor">
        ${this.error ? p`<p class="error" role="alert">${this.error}</p>` : m}
        ${this.machineFields("washer")}
        ${this.machineFields("dryer")}
        <details class="appearance">
          <summary>Apparence</summary>
          <div class="fields">
            ${Object.entries(pn).map(([e, t]) => p`
              <label class="scope">
                <input type="checkbox" .checked=${this.config[e] !== !1}
                  @change=${(n) => this.updateConfig({ ...this.config, [e]: n.currentTarget.checked })}>
                ${t}
              </label>
            `)}
          </div>
        </details>
      </div>
    `;
  }
  static styles = ye`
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
  `;
}
const kt = {
  bedroom: ["Chambre", 17, 19],
  living: ["Salon", 19, 21],
  office: ["Bureau", 19, 22],
  dining: ["Salle à manger", 19, 21],
  kitchen: ["Cuisine", 18, 21],
  bathroom: ["Salle de bains", 20, 22],
  custom: ["Personnalisé", 18, 22]
};
function yt(i, e) {
  const t = i.profile ?? "custom", [, n, s] = kt[t];
  return e === "humidity" ? t === "custom" ? [i.humidity_min ?? 40, i.humidity_max ?? 60] : [40, 60] : t === "custom" ? [i.temperature_min ?? n, i.temperature_max ?? s] : [n, s];
}
function xn(i, e) {
  return i === "temperature" ? e ? ["#1854ba", "#096934", "#bc2727"] : ["#599aff", "#68df81", "#ff6860"] : e ? ["#994c00", "#007268", "#8133ac"] : ["#ffc053", "#39dfc9", "#ce91ff"];
}
function kn(i, e, t) {
  const n = yt(i, e);
  return e === "humidity" ? t === "%" ? n : void 0 : t === "°F" ? n.map((s) => Number((s * 1.8 + 32).toFixed(10))) : t === "K" ? n.map((s) => Number((s + 273.15).toFixed(10))) : t === "°C" ? n : void 0;
}
function Xs(i, e, t, n, s) {
  const o = Number(t), a = kn(i, e, n);
  if (!(!t.trim() || !Number.isFinite(o) || !a))
    return xn(e, s)[o < a[0] - 1e-9 ? 0 : o > a[1] + 1e-9 ? 2 : 1];
}
function Qs(i, e, t, n) {
  const s = kn(i, e, t.unit);
  if (!s) return;
  const [o, a] = s.map((c, u) => c < t.lo - 1e-9 || !u && c <= t.lo + 1e-9 ? 1 : c > t.hi + 1e-9 || u && c >= t.hi - 1e-9 ? 0 : 0.5 - (c - t.middle) / t.range * 0.68), [r, d, l] = xn(e, n);
  return [{ offset: a, color: l }, { offset: a, color: d }, { offset: o, color: d }, { offset: o, color: r }];
}
const An = { off: "Désactivé", fine: "Courbes fines", relief: "Relief lumineux", mini: "Mini-courbes" }, Sn = { temperature: "#ffb54d", humidity: "#54baff" }, Mn = { card: "Toute la carte", indicators: "Derrière les informations" }, Cn = { overlay: "Superposées", split: "Haut et bas" };
function eo(i) {
  if (i !== void 0) {
    if (!N(i) || i.style !== void 0 && i.style !== "wave" && (typeof i.style != "string" || !Object.hasOwn(An, i.style)) || i.coloring !== void 0 && i.coloring !== "fixed" && i.coloring !== "comfort" || i.color_values !== void 0 && typeof i.color_values != "boolean" || i.profile !== void 0 && (typeof i.profile != "string" || !Object.hasOwn(kt, i.profile)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity, i.differentiate].some((e) => e !== void 0 && typeof e != "boolean") || i.width !== void 0 && (typeof i.width != "string" || !Object.hasOwn(Mn, i.width)) || i.layout !== void 0 && (typeof i.layout != "string" || !Object.hasOwn(Cn, i.layout)) || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e))))
      throw new Error("Historique graphique invalide.");
    for (const e of ["temperature", "humidity"]) {
      const t = i[`${e}_min`] === void 0 ? e === "humidity" ? 40 : 18 : i[`${e}_min`], n = i[`${e}_max`] === void 0 ? e === "humidity" ? 60 : 22 : i[`${e}_max`];
      if (typeof t != "number" || typeof n != "number" || !Number.isFinite(t) || !Number.isFinite(n) || t >= n || e === "humidity" && (t < 0 || n > 100)) throw new Error("Seuils de confort invalides.");
    }
  }
}
function zn(i) {
  return i === "fine" || i === "relief" || i === "wave";
}
function En(i, e, t) {
  return `M${i} ${e - t} c${t * 0.2} ${t * 0.45} ${t * 0.72} ${t * 0.86} ${t * 0.72} ${t * 1.22}
    a${t * 0.72} ${t * 0.72} 0 0 1 ${-t * 1.44} 0 c0 ${-t * 0.36} ${t * 0.52} ${-t * 0.77} ${t * 0.72} ${-t * 1.22}Z`;
}
function to(i, e, t, n, s) {
  const o = i.replace(/(\d+(?:\.\d+)?) (\d+(?:\.\d+)?)/g, (c, u, h) => `${(Number(u) * e / 1e3).toFixed(2)} ${(Number(h) * t / 100).toFixed(2)}`), [a, r] = o.slice(o.lastIndexOf("C") + 1).split(" ").slice(-2).map(Number);
  if (n === "temperature") return { trace: o, x: a, y: r };
  const d = s.createElementNS("http://www.w3.org/2000/svg", "path"), l = [];
  for (const c of o.match(/M[^M]+/g) ?? []) {
    d.setAttribute("d", c);
    const u = d.getTotalLength(), h = Math.min(120, Math.floor(u / 8));
    if (!h) {
      l.push(c);
      continue;
    }
    for (let f = 0; f < h; f++) {
      const y = d.getPointAtLength((f + 0.5) * u / h);
      l.push(En(y.x, y.y, 1.35));
    }
  }
  return { trace: l.join(""), x: a, y: r };
}
function io(i, e, t, n, s, o) {
  const a = n * 36e5, r = t - a, d = [];
  let l = [], c = -1 / 0;
  for (const w of i) {
    if (!N(w) || typeof w.lu != "number" || !Number.isFinite(w.lu)) return "";
    const k = w.lu * 1e3;
    if (k <= c || k > t + 1) return "";
    c = k;
    const _ = typeof w.s == "string" && w.s.trim() ? Number(w.s) : NaN;
    if (!Number.isFinite(_) || !N(w.a) || w.a.unit_of_measurement !== e) {
      l = [];
      continue;
    }
    l.length || d.push(l), k <= r && (l.length = 0), l.push([Math.max(r, k), _]);
  }
  l.length && l.at(-1)[1] === s && c < t && l.push([t, s]);
  const u = d.filter((w) => w.length > 1).slice(-48);
  if (!u.length) return "";
  let h = 1 / 0, f = -1 / 0;
  for (const w of u) for (const [, k] of w)
    h = Math.min(h, k), f = Math.max(f, k);
  const y = Math.max(f - h, e === "%" ? 10 : e === "°F" ? 3.6 : 2);
  o?.({ middle: (h + f) / 2, range: y, unit: e, lo: h, hi: f });
  const v = Math.floor(144 / u.length);
  return u.map((w) => {
    const k = Math.min(w.length, v), _ = Array.from({ length: k }, (b, $) => {
      const [S, M] = w[Math.round($ * (w.length - 1) / (k - 1))], x = Math.round((S - r) / a * 1e4) / 10, C = Math.round(500 - (M - (h + f) / 2) / y * 680) / 10;
      return { x, y: C };
    }), g = (b) => {
      const $ = _[b], S = _[b + 1];
      return $ && S && $.x < S.x ? (S.y - $.y) / (S.x - $.x) : 0;
    }, A = (b) => {
      const $ = g(b - 1), S = g(b);
      return $ * S > 0 ? Math.sign($) * Math.min(Math.abs($), Math.abs(S)) : 0;
    };
    return _.map(({ x: b, y: $ }, S) => {
      if (!S) return `M${b} ${$}`;
      const M = _[S - 1], x = (b - M.x) / 3;
      return `C${(M.x + x).toFixed(2)} ${(M.y + x * A(S - 1)).toFixed(2)} ${(b - x).toFixed(2)} ${($ - x * A(S)).toFixed(2)} ${b} ${$}`;
    }).join("");
  }).join("");
}
const we = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Rt = (i) => (...e) => ({ _$litDirective$: i, values: e });
let Nt = class {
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
const Tn = "important", no = " !" + Tn, te = Rt(class extends Nt {
  constructor(i) {
    if (super(i), i.type !== we.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const o = typeof s == "string" && s.endsWith(no);
        n.includes("-") || o ? t.setProperty(n, o ? s.slice(0, -11) : s, o ? Tn : "") : t[n] = s;
      }
    }
    return ie;
  }
});
const { I: so } = Ms, Hi = (i) => i, oo = (i) => i.strings === void 0, Ui = () => document.createComment(""), Ke = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const o = n.insertBefore(Ui(), s), a = n.insertBefore(Ui(), s);
    t = new so(o, a, i, i.options);
  } else {
    const o = t._$AB.nextSibling, a = t._$AM, r = a !== i;
    if (r) {
      let d;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (d = i._$AU) !== a._$AU && t._$AP(d);
    }
    if (o !== s || r) {
      let d = t._$AA;
      for (; d !== o; ) {
        const l = Hi(d).nextSibling;
        Hi(n).insertBefore(d, s), d = l;
      }
    }
  }
  return t;
}, Me = (i, e, t = i) => (i._$AI(e, t), i), ao = {}, $i = (i, e = ao) => i._$AH = e, ro = (i) => i._$AH, Zt = (i) => {
  i._$AR(), i._$AA.remove();
};
const it = Rt(class extends Nt {
  constructor() {
    super(...arguments), this.key = m;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && ($i(i), this.key = e), t;
  }
}), Pe = {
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
function ti(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function At(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function lo(i, e = []) {
  return Pe[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: At(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: At(i, n) }
  }] : []);
}
function St(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function co(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!N(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !St(e.mask, !0) || e.layer !== void 0 && !St(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function uo(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((a) => Math.round(a * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [a, r] = s, d = 1 - a - r, l = [3.2406 * a - 1.5372 * r - 0.4986 * d, -0.9689 * a + 1.8758 * r + 0.0415 * d, 0.0557 * a - 0.204 * r + 1.057 * d], c = Math.max(...l);
    if (c > 0) return `rgb(${l.map((u) => Math.round(255 * Math.max(0, u / c) ** (1 / 2.2))).join(",")})`;
  }
  const o = i.color_temp_kelvin;
  if (typeof o == "number" && Number.isFinite(o) && o > 0) {
    const a = Math.max(0, Math.min(1, (o - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + a * 119)},${Math.round(52 + a * 203)})`;
  }
  return e;
}
function ut(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const o = e.attributes, a = Array.isArray(o.supported_color_modes) ? o.supported_color_modes : [o.color_mode], r = a.some((u) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u)), d = o.brightness, l = r && typeof d == "number" && Number.isFinite(d) ? Math.max(0, Math.min(255, d)) / 255 : 1, c = a.some((u) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u));
  return { power: s * l, color: i.dynamic && c ? uo(o, t) : t };
}
function ho(i, e) {
  const t = new Set(i.map((d) => d.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (d) => {
    const l = I(n, d)?.attributes.entity_id;
    return Array.isArray(l) ? l.filter((c) => typeof c == "string") : [];
  }, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function r(d) {
    const l = o.get(d);
    if (l) return l;
    const c = [d], u = new Set(c), h = /* @__PURE__ */ new Set();
    for (; c.length; ) {
      const y = c.pop(), v = s(y);
      v.length || h.add(y);
      for (const w of v)
        u.has(w) || (u.add(w), c.push(w));
    }
    u.delete(d);
    const f = { seen: u, leaves: h };
    return o.set(d, f), f;
  }
  return i.map((d) => {
    const l = I(n, d.entity);
    if (l?.state !== "on" || !s(d.entity).length) return ut(d, l);
    const { seen: c, leaves: u } = r(d.entity), h = new Set(u);
    for (const y of c)
      if (t.has(y))
        for (const v of r(y).leaves) h.delete(v);
    for (const y of h)
      a.has(y) ? h.delete(y) : a.add(y);
    if (h.size === u.size) return ut(d, l);
    let f = ut(d);
    for (const y of h) {
      const v = ut(d, I(n, y));
      v.power > f.power && (f = v);
    }
    return f;
  });
}
function T(i, e, t, n, s, o = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${o}"/>`;
}
const Z = "#101426", oe = "url(#oak)", re = "url(#cloth)", ii = "url(#sky)", Mt = (i) => T(i, 312, 10, 82, Z), Fi = Mt(352) + Mt(676) + T(335, 299, 369, 17, oe), Bi = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', Wi = (i) => T(i, 253, 77, 60, re, 14), Re = (i) => Mt(i + 5) + Mt(i + 86) + T(i, 259, 100, 79, re, 22), po = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + T(128, 306, 74, 87, oe, 21), mo = T(385, 0, 3, 104, Z) + T(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${Z}"/>`, Jt = Array.from({ length: 5 }, (i, e) => T(300 + e * 58, 130, 56, 160, re)).join(""), ht = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${Z}" stroke="#637189" stroke-width="8"/>`, fo = [0, 1, 2].map((i) => T(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, oe) + T(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, Z)).join(""), Xe = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", T(302, 228, 400, 149, re, 34) + Wi(343) + Wi(580) + T(282, 293, 445, 83, Z, 24) + T(329, 309, 351, 35, re, 13) + T(449, 363, 83, 55, Z) + T(382, 355, 214, 15, oe, 8)],
  cuisine: ["Cuisine", Jt + T(276, 54, 347, 127, oe) + T(280, 181, 339, 4, "#ffcb81") + Bi + T(245, 274, 482, 112, oe) + T(230, 268, 510, 13, "#bdb7b7") + T(325, 293, 126, 87, Z) + T(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Re(305) + Re(588) + Fi + Re(394) + T(485, 239, 42, 60, oe, 20) + T(496, 224, 19, 25, oe)],
  chambre: ["Chambre", T(264, 188, 358, 183, oe, 34) + T(280, 235, 152, 74, "#e1c4ab", 24) + T(447, 235, 151, 74, "#bcaeae", 24) + T(245, 286, 479, 109, re, 27) + T(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", Fi + T(511, 233, 19, 68, Z) + T(411, 147, 222, 130, Z, 9) + T(417, 153, 210, 115, ii) + Re(379) + T(368, 227, 122, 98, re, 19)],
  bains: ["Salle de bains", Jt + Bi + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${re}"/>` + T(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Jt + T(349, 203, 117, 139, "#c2cad4", 14) + T(389, 311, 98, 79, re, 10) + T(353, 283, 229, 77, "#a4adbf", 38) + T(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", T(288, 187, 403, 202, re) + T(271, 171, 437, 22, oe) + ht(391, 300) + ht(586, 300) + T(299, 201, 380, 22, Z) + T(479, 111, 77, 60, re, 14)],
  garage: ["Garage", T(232, 56, 493, 335, Z) + Array.from({ length: 6 }, (i, e) => T(240, 65 + e * 50, 478, 47, re)).join("") + ht(357, 345) + ht(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + T(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", T(311, 48, 203, 342, oe) + T(470, 211, 31, 8, "#f4c985") + T(536, 306, 159, 82, Z) + T(523, 291, 184, 20, oe)],
  couloir: ["Couloir", fo + T(398, 125, 125, 195, ii) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", T(0, 247, 800, 9, Z) + Array.from({ length: 10 }, (i, e) => T(20 + e * 80, 251, 5, 120, Z)).join("") + Re(290) + Re(579) + T(470, 304, 10, 95, Z) + T(409, 299, 134, 11, oe)]
}, Vi = /* @__PURE__ */ new Map();
function ni(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = Vi.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (o, a) => T(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + T(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${T(0, 0, 800, 450, ii)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : T(-117, -240, 635, 611, "url(#wall)") + T(532, 0, 10, 375, Z) + T(738, 0, 14, 375, Z)}
    ${T(0, 368, 800, 83, Z)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${po}${Xe[i][1]}${mo}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return Vi.set(i, s), s;
}
function On(i, e = !1) {
  if (St(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function go(i) {
  if (i === void 0) return;
  if (!N(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Xe, i.scene) || i.url !== void 0) || i.url !== void 0 && !On(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(Pe, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${ti(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (co(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function bo(i, e) {
  const t = i.cozy ? At(i.cozy) : i.scene ? ni(i.scene) : i.url;
  if (!t) return m;
  const n = i.x ?? 50, s = i.y ?? 50;
  return it(t, p`<div class="scene" aria-hidden="true" style=${te({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${te({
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
    const r = e[a], d = o.mask ?? o.layer, l = d ? `url("${d}")` : void 0;
    return p`<div class="emitter" data-kind=${o.layer ? "layer" : o.mask ? "mask" : "halo"}
          style=${te({
      left: `${o.x}%`,
      top: `${o.y}%`,
      width: `${o.extent}%`,
      height: `${o.extent}%`,
      transform: d ? `translate(-${o.anchor_x ?? 50}%,-${o.anchor_y ?? 50}%)` : void 0,
      color: r.color,
      opacity: String(r.power),
      maskImage: o.mask ? l : void 0,
      backgroundImage: o.layer ? l : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const yo = ye`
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
`, vo = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, $o = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function B(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function de(i) {
  return B(i) && i?.mode !== "console";
}
function qn(i, e) {
  if (!N(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(vo, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn($o, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const Oe = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, In = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Rn = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, ue = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, ve = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function He(i) {
  return {
    explicit: [i.band_icon, i.band_name, i.band_targets].some((t) => t !== void 0),
    band_icon: i.band_icon ?? !0,
    band_name: i.band_name ?? i.display === "mode",
    band_targets: i.band_targets ?? (i.display ? i.display === "target" : i.show_target_temperature !== !1 && i.readings?.target_temperature?.visible !== !1 && !["hidden", "console"].includes(i.readings?.target_temperature?.mode ?? ""))
  };
}
function Ue(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function wo(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, o, a] of [
    [e, In, ue, "Éclairages"],
    [t, Rn, ve, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!N(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity", "band_icon", "band_name", "band_targets"], ...Object.keys(s)].some(
        (r) => n[r] !== void 0 && typeof n[r] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (n.readings !== void 0) {
        if (!N(n.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [r, d] of Object.entries(n.readings)) {
          if (!Object.hasOwn(o, r)) throw new Error(`Information inconnue : ${r}.`);
          qn(d, r);
        }
      }
    }
  if (N(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Ue("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Ue("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (N(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !Ue("climate", t.entity) || t.modes !== void 0 && (!N(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(Oe, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const nt = "noctis-room-card", Gi = `custom:${nt}`, si = "noctis-room-card-editor", le = [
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
], Nn = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Pn = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, Dn = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, jn = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, st = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, _o = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, De = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: st.garage
};
function wi(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const je = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, xo = le.filter((i) => "coverClasses" in i);
function Ln(i) {
  return xo.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function oi(i) {
  return i === "doors" || i === "windows";
}
const Zi = Object.keys(je);
function ai(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...Zi.slice(0, -2), "lighting", "climate"] : Zi;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function Ce(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Le(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const ri = "auto", ko = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function ot(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function Hn(i) {
  if (!N(i) || i.type !== Gi)
    throw new Error(`Type de carte attendu : ${Gi}.`);
  if (eo(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const s of ["name", "area", "area_icon", "ambient_device"])
    if (i[s] != null && typeof i[s] != "string")
      throw new Error(`Le champ ${s} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(Nn, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const s of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...le.map(({ field: o }) => o)])
    if (i[s] !== void 0 && typeof i[s] != "boolean")
      throw new Error(`Le champ ${s} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!N(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const s of le) {
      const o = i.metrics[s.key];
      if (o === void 0) continue;
      if (!N(o)) throw new Error(`Réglages invalides : ${s.label}.`);
      if (qn(o, s.label), o.opening_icon !== void 0 && (s.key !== "doors" && s.key !== "windows" || typeof o.opening_icon != "string" || !Object.hasOwn(st, o.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${s.label}.`);
      if (o.opening_visibility !== void 0 && (!("coverClasses" in s) || typeof o.opening_visibility != "string" || !Object.hasOwn(_o, o.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${s.label}.`);
      if (o.active_only !== void 0 && (s.key !== "presence" || typeof o.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (o.show_trend !== void 0 && (s.key !== "temperature" || typeof o.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${s.label}.`);
      if (Un(s) && o.precision !== void 0 && (typeof o.precision != "number" || !Number.isInteger(o.precision) || o.precision < 0 || o.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = o.entities;
      if (a !== void 0 && (!Array.isArray(a) || s.domain === "sensor" && a.length > 1 || a.some((r) => typeof r != "string" || !ko.test(r) || !ot(s, r))))
        throw new Error(`Sélection d’entités invalide : ${s.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!N(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const s = /* @__PURE__ */ new Set();
      for (const o of e.items) {
        if (!N(o) || !wi(o.entity) || s.has(o.entity) || o.type !== void 0 && (typeof o.type != "string" || o.type !== "auto" && o.type !== "custom" && !Object.hasOwn(De, o.type)) || o.visibility !== void 0 && o.visibility !== "always" && o.visibility !== "open" || o.legacy_group !== void 0 && o.legacy_group !== "doors" && o.legacy_group !== "windows" || [o.icon, o.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        s.add(o.entity);
      }
    }
  }
  if (wo(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((s) => typeof s != "string" || !Object.hasOwn(je, s)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(Pn, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(Dn, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(jn, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (go(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i };
  t.history?.style === "wave" && (t.history = { ...t.history, style: "fine" });
  const n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function Un(i) {
  return i.key === "temperature";
}
function Ao(i) {
  return le.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return vt(i, e) && B(t) && t?.opening_visibility !== "hidden";
  });
}
function Ji(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function vt(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const Ki = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) n.set(i[s], s);
  return n;
}, xe = Rt(class extends Nt {
  constructor(i) {
    if (super(i), i.type !== we.CHILD) throw Error("repeat() can only be used in text expressions");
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
    const s = ro(i), { values: o, keys: a } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = a, o;
    const r = this.ut ??= [], d = [];
    let l, c, u = 0, h = s.length - 1, f = 0, y = o.length - 1;
    for (; u <= h && f <= y; ) if (s[u] === null) u++;
    else if (s[h] === null) h--;
    else if (r[u] === a[f]) d[f] = Me(s[u], o[f]), u++, f++;
    else if (r[h] === a[y]) d[y] = Me(s[h], o[y]), h--, y--;
    else if (r[u] === a[y]) d[y] = Me(s[u], o[y]), Ke(i, d[y + 1], s[u]), u++, y--;
    else if (r[h] === a[f]) d[f] = Me(s[h], o[f]), Ke(i, s[u], s[h]), h--, f++;
    else if (l === void 0 && (l = Ki(a, f, y), c = Ki(r, u, h)), l.has(r[u])) if (l.has(r[h])) {
      const v = c.get(a[f]), w = v !== void 0 ? s[v] : null;
      if (w === null) {
        const k = Ke(i, s[u]);
        Me(k, o[f]), d[f] = k;
      } else d[f] = Me(w, o[f]), Ke(i, s[u], w), s[v] = null;
      f++;
    } else Zt(s[h]), h--;
    else Zt(s[u]), u++;
    for (; f <= y; ) {
      const v = Ke(i, d[y + 1]);
      Me(v, o[f]), d[f++] = v;
    }
    for (; u <= h; ) {
      const v = s[u++];
      v !== null && Zt(v);
    }
    return this.ut = a, $i(i, d), ie;
  }
});
function So(i) {
  return i >= 225 && i < 410;
}
function _i(i) {
  return Math.min(132, Math.floor(i * 0.36));
}
const Fn = 54;
function Mo(i, e, t, n = 56, s = 8) {
  const o = (d) => Math.max(2, Math.round((d + s) / (n + s))) * (n + s) - s, a = i >= 148 && (t === "side" || t === "auto" && 1 / e > 1.35);
  return { height: o(a ? (i - _i(i)) / e : i / e + (t === "overlay" ? 0 : Fn)), side: a };
}
function Yi(i, e, t, n) {
  const { width: s, height: o } = i, a = s >= 148 && o >= 100 && (e === "side" || e === "auto" && o > s * 1.35), r = n && (e === "overlay" || !a && o < 114), d = a ? _i(s) : s, l = Math.max(0, Math.min(5, Math.floor((Math.min(d, o) - 44) / 2))), c = Math.max(0, d - 2 * l), u = 47, h = !a && !n, f = a ? Math.floor((o - 2 * l + 3) / u) : Math.max(1, Math.min(2, Math.floor((o * (n ? 0.4 : 1) - (h ? 0 : 2 * l) + 3) / u))), y = t.reduce((x, C) => x + (C.preferred ?? C.width) + 3, -3), v = !a && !n && f > 1 && So(s) && t.length > 1 && y > c, w = /* @__PURE__ */ new Map(), k = () => {
    const x = [[]];
    let C = c;
    for (const { key: E } of t) {
      const q = w.get(E);
      if (q === void 0) continue;
      const R = x.at(-1);
      (C < q || a && R.length || v && R[0] === "title") && (x.push([]), C = c), x.at(-1).push(E), C -= q + 3;
    }
    return x;
  }, _ = [...t].sort((x, C) => x.priority - C.priority);
  for (const { key: x, minimum: C } of _)
    x !== "more" && C > c || (w.set(x, Math.min(C, c)), k().length > f && w.delete(x));
  const g = k().length;
  for (const { key: x, width: C, alternatives: E } of _) {
    const q = w.get(x);
    if (q !== void 0) {
      for (const R of E ?? [C])
        if (!(R > c)) {
          if (w.set(x, R), k().length <= g) break;
          w.set(x, q);
        }
    }
  }
  const A = _.find((x) => x.fallback);
  !w.size && A && c > 0 && w.set(A.key, c);
  const b = w.size ? k() : [], $ = b.length * u - 3, S = h ? Math.max(0, Math.min(l, Math.floor((o - $) / 2))) : l, M = b.length ? a ? d : Math.min(o, $ + S * 2) : 0;
  return { rows: b, widths: w, side: a, overlay: r, padding: l, blockPadding: S, size: M };
}
const Co = ye`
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
  .band [data-metric=show_temperature] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_temperature][data-emphasis] .value { font-size:18.4px; font-weight:650 }
  .band [data-metric=show_humidity] [data-emphasis] .value:has(.measure-unit),
  .measure-strip[data-band] [data-probe-metric=show_humidity][data-emphasis] .value { font-size:15.12px }
  .band .metric-body .value.ambient-unavailable { font-size:12px }
  .metric[data-metric=show_humidity] :is(.icon,.value) { color:var(--noctis-humidity,#9abecd) }
  :host([noctis-light-theme]) .metric { --noctis-humidity:#365d6d }
  .band[data-immersive] .metric { --noctis-humidity:#9abecd }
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
`, Y = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function zo({ width: i, height: e }, t, n, s, o) {
  const { padding: a, gap: r, titleHeight: d, areaHeight: l, metricHeight: c } = Y, u = i - 2 * a, h = e - 2 * a, f = Math.max(0, Math.floor((h + r) / (c + r))), y = n === "vertical" || n === "manual", v = (k) => {
    const _ = (u - (k - 1) * r) / k, g = t.flatMap(({ widths: E }, q) => {
      const R = E.findIndex((D) => D <= _);
      return R < 0 ? [] : [{ index: q, variant: R }];
    }).slice(0, k * f), A = Math.min(k, Math.max(1, g.length)), b = Math.ceil(g.length / A);
    let $ = h - b * c - Math.max(0, b - 1) * r;
    const S = d + (g.length ? r : 0), M = s && u >= 28 && $ >= S;
    M && ($ -= S);
    const x = l + (M || g.length ? r : 0), C = o && u >= 28 && $ >= x;
    return {
      columns: A,
      visible: g,
      showTitle: M,
      showArea: C,
      degradation: g.reduce((E, { variant: q }) => E + q, 0)
    };
  };
  let w = v(1);
  for (let k = 2; k <= t.length; k++) {
    const _ = v(k), g = _.visible.length - w.visible.length, A = Number(_.showTitle) - Number(w.showTitle), b = (_.columns - w.columns) * (y ? -1 : 1), $ = w.degradation - _.degradation;
    (g || A || (n === "auto" ? $ || b : b || $) || Number(_.showArea) - Number(w.showArea)) > 0 && (w = _);
  }
  return w;
}
function ge(i, e = !1, t = "", n = !1) {
  const s = n && i.value?.match(/^(.+?)(\s?(?:°[CF]?|%|K))$/);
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
    ${i.value ? p`<bdi class="value">${s ? p`${s[1]}<span class="measure-unit">${s[2]}</span>` : i.value}</bdi>` : m}
  `;
}
function Ct(i, e, t, n = !1) {
  const s = t?.content ?? "text", o = t?.mode === "console" ? "full" : t?.mode ?? "auto", a = { icon: e.icon, statusIcon: e.statusIcon };
  if (!B(t)) return [];
  if (o === "symbol") return [{ kind: "icon", ...a }];
  if (o === "value")
    return Kt(e, n);
  if (o === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const u = Kt(e, n);
      return [...u.map((h) => ({ ...h, ...a })), ...u];
    }
    return [{ kind: "icon", ...a }];
  }
  const r = [], d = { kind: "full", label: i.label, value: e.value }, l = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && o !== "compact" && r.push({ ...d, ...a }), o === "full" && r.push(d), s === "both" && r.push({ ...l, ...a }), o === "auto" && r.push(d), r.push(l);
  const c = Kt(e, n);
  return s === "both" && i.domain === "sensor" && r.push(...c.map((u) => ({ ...u, ...a }))), r.push(...c), s === "both" && i.domain !== "sensor" && r.push({ kind: "icon", ...a }), r;
}
function Kt(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
const Xi = /* @__PURE__ */ new WeakMap();
function at(i, e) {
  const t = i?.entities;
  if (!t || !e || !I(i.areas, e)) return [];
  let n = Xi.get(t);
  if (!n || n.devices !== i.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const o of Object.keys(t).sort()) {
      const a = t[o];
      if (!a || a.hidden || a.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(o)) continue;
      const r = a.area_id || I(i.devices, a.device_id)?.area_id;
      if (!r) continue;
      const d = s.get(r);
      d ? d.push(o) : s.set(r, [o]);
    }
    n = { devices: i.devices, ids: s }, Xi.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function li(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of at(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = I(i?.states, n), o = s?.attributes.device_class;
    typeof o == "string" && o ? t.set(n, o) : ae(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function Eo(i, e, t) {
  return ot(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function Bn(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && ot(i, t));
}
function Pt(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!Eo(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function zt(i, e, t) {
  const n = at(i, e).filter((o) => o.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = I(i?.states, n[0]);
  return s && Pt(t, n[0], s) ? n : [];
}
function ci(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && ot(i, t) ? t : void 0;
}
function Yt(i, e, t) {
  const n = new Set(at(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, o]) => {
    if (!o || !(typeof e != "string" ? ot(e, s) : e === "opening" ? wi(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const a = o.attributes.friendly_name;
    return [{
      id: s,
      label: typeof a == "string" && a !== s ? `${a} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? Wn(i, s, o) : Pt(e, s, o)
    }];
  }).sort((s, o) => Number(o.local) - Number(s.local) || s.label.localeCompare(o.label));
}
const Qi = /* @__PURE__ */ new WeakMap();
function Wn(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (Qi.get(n) ?? /* @__PURE__ */ new Set());
  return t && Pt("opening", e, t) ? (s && n && (s.add(e), Qi.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || ae(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function Vn(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (Ln(e).length) return [];
  const t = Gn(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function Gn(i, e) {
  return at(i, e).filter((t) => wi(t) && Wn(i, t, I(i?.states, t)));
}
function Zn(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function To(i, e, t) {
  const n = ae(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? Zn(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function Jn(i, e) {
  const t = ae(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Oo(i, e) {
  const t = I(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? Jn(e.entity, t) : void 0, o = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", a = t?.attributes.device_class, r = a === "window" ? De.window : a === "garage" || a === "garage_door" ? De.garage : De.door, d = e.type && e.type !== "auto" && e.type !== "custom" ? De[e.type] : r, l = o === "unknown" ? "mdi:help-circle-outline" : o === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? d[o] : o === "open" && e.open_icon?.trim() || e.icon?.trim() || r[o], c = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, u = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[o];
  return { status: o, icon: l, label: c, description: u };
}
function Kn(i, e, t, n, s, o) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, r = i?.connected !== !1, d = t?.entities ?? Array.from(s).filter(([g, A]) => {
    if (A === void 0) return !1;
    const b = I(i?.states, g);
    return b && Pt(e, g, b);
  }).map(([g]) => g), l = ci(e, n), c = t?.entities ?? (l ? [l] : d.length === 1 ? d : []), u = c.map((g) => I(i?.states, g)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [g, A] of u.entries()) {
      const b = To(i, A, Un(e) ? t?.precision ?? 1 : void 0);
      if (b !== void 0)
        return o?.push(c[g]), r ? { value: b, compactValue: b, icon: h || e.icon, unavailable: !1 } : a;
    }
    return c.length && o?.push(c[0]), a;
  }
  const f = c.map((g, A) => Jn(g, u[A]));
  o?.push(...c);
  const y = f.includes(!0), v = "coverClasses" in e, w = t?.opening_icon ? st[t.opening_icon] : void 0, k = !t?.entities && !l && Bn(e, s);
  if (!r || !y && (k || !f.length || f.includes(void 0))) {
    const g = v && !k && r && u.length > 0 && u.every(($) => $ && $.state !== "unavailable"), A = v ? {
      ...a,
      opening: g ? "unknown" : "unavailable",
      ...g ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, b = w?.closed ?? h;
    return b ? { ...A, icon: b, statusIcon: A.icon } : A;
  }
  const _ = y ? w?.open ?? e.icon : w?.closed ?? e.inactiveIcon;
  return {
    value: y ? e.active : e.inactive,
    compactValue: y ? e.compactActive : e.compactInactive,
    icon: w ? _ : h || _,
    statusIcon: !w && h ? _ : void 0,
    unavailable: !1,
    active: y,
    opening: v ? y ? "open" : "closed" : void 0
  };
}
const G = Rt(class extends Nt {
  constructor(i) {
    if (super(i), i.type !== we.PROPERTY && i.type !== we.ATTRIBUTE && i.type !== we.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!oo(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === ie || e === m) return e;
    const t = i.element, n = i.name;
    if (i.type === we.PROPERTY) {
      if (e === t[n]) return ie;
    } else if (i.type === we.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return ie;
    } else if (i.type === we.ATTRIBUTE && t.getAttribute(n) === e + "") return ie;
    return $i(i), e;
  }
});
function Ee(i, e, t, n, s = n, o) {
  if (!B(t)) return;
  const a = t?.icon?.trim(), r = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, d = {
    value: n,
    compactValue: s,
    icon: a || o || e.icon,
    statusIcon: a ? o : void 0,
    unavailable: n === "Indisponible"
  };
  d.unavailable && (d.icon = "mdi:help-circle-outline");
  const l = { ...t, content: t?.content ?? (a || e === ve.mode ? "both" : "text") }, [c] = Ct(r, d, l), [u] = !t?.mode || t.mode === "auto" ? Ct(r, d, { ...l, mode: "compact" }) : [c], h = e === ve.mode ? "mode" : e === ve.target_temperature ? "setpoint" : e === ve.current_temperature ? "equipment-temperature" : e === ue.power ? "power" : e === ue.brightness ? "brightness" : e === ue.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: de(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${r.label} : ${n}`,
    normal: c,
    narrow: u,
    powerIcon: e === ue.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? o : void 0
  });
}
const qo = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], xi = ["hs", "xy", "rgb", "rgbw", "rgbww"], pt = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Io = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function Yn(i) {
  return I(Io, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function X(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function Xn(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function Qn(i, e, t, n, s, o) {
  const a = X(n), r = X(s);
  if (a === void 0 || r === void 0 || r < a) return;
  const d = X(t);
  return { type: "number", key: i, label: e, value: d !== void 0 && d >= a && d <= r ? d : void 0, min: a, max: r, step: o };
}
function di(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function en(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function Ro(i, e) {
  const t = String(i.attributes.color_mode), n = di(e), s = di(i.attributes.rgb_color);
  if (i.state !== "on" || !xi.includes(t) || !n || !s) return !1;
  const o = t === "hs" || t === "xy", a = (l) => o ? Math.max(...l) / 255 : 1, r = a(s), d = a(n);
  return r > 0 && d > 0 && s.every(
    (l, c) => Math.abs(l / r - n[c] / d) <= 2
  );
}
function No(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(Oe, i) ? Oe[i] : i;
}
function ki(i, e, t) {
  const n = t.global_entity, s = zt(i, e, "light").filter((a) => a !== n), o = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((a) => a !== n && Ue("light", a)).map((a) => ({ id: a, global: !1 }));
  return Ue("light", n) && o.unshift({ id: n, global: !0 }), o;
}
function es(i) {
  const e = Xn(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => qo.includes(t)),
      show_color: e.some((t) => xi.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function ts(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? Xn(i.attributes.hvac_modes) : void 0, t = X(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(pt.targetTemperature),
    range: n(pt.targetRange),
    on: n(pt.turnOn),
    off: n(pt.turnOff)
  };
}
function Po(i, e, t) {
  const n = e.attributes, s = es(e), o = e.state === "on", a = o ? "Allumé" : "Éteint", r = i.readings?.power;
  if (B(r) && (t.power = o ? "on" : "off"), t.compactIcon = r?.icon && de(r) ? r.icon : o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", o && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), Ee(
    t,
    ue.power,
    r,
    a,
    a,
    o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const d = B(r) ? [o ? "off" : "on"] : ["on", "off"];
    for (const l of d)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (c) => c.state === l
      });
  }
  if (s?.show_brightness) {
    const d = X(n.brightness), l = d === void 0 ? void 0 : Math.max(1, Math.round(d * 100 / 255));
    e.state === "on" && l !== void 0 && (de(i.readings?.brightness) && (t.compactValue = `${l}%`), Ee(t, ue.brightness, i.readings?.brightness, `${l} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: B(i.readings?.brightness) ? l : void 0
      }],
      confirmed: (c, u) => c.state === "on" && typeof u.brightness_pct == "number" && Math.abs((X(c.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const d = xi.includes(String(n.color_mode)) ? di(n.rgb_color) : void 0;
    e.state === "on" && d && Ee(t, ue.color, i.readings?.color, en(d)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: d && B(i.readings?.color) ? en(d) : void 0
      }],
      confirmed: (l, c) => Ro(l, c.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const d = n.color_mode === "color_temp" ? X(n.color_temp_kelvin) : void 0, l = Qn(
      "color_temp_kelvin",
      "Température de couleur (K)",
      B(i.readings?.color_temperature) ? d : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && d !== void 0 && Ee(t, ue.color_temperature, i.readings?.color_temperature, `${d} K`), i.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (c, u) => c.state === "on" && c.attributes.color_mode === "color_temp" && c.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function Do(i, e, t, n, s) {
  const o = n.attributes, a = He(e), r = ts(n), d = r.modes ?? [], l = r.range && (!r.single || n.state === "heat_cool" || X(o.temperature) === void 0 && X(o.target_temp_low) !== void 0 && X(o.target_temp_high) !== void 0), c = r.single && n.state !== "heat_cool" && !l, u = typeof o.temperature_unit == "string" ? o.temperature_unit : i?.config?.unit_system?.temperature, h = (v) => {
    const w = X(o[v]);
    return w === void 0 ? "Indisponible" : Zn(i, w, t, u);
  }, f = e.show_mode !== !1 && B(e.readings?.mode), y = e.show_target_temperature !== !1 && B(e.readings?.target_temperature);
  if (f || e.display || a.explicit) {
    const v = No(n.state), [w, k] = Yn(n.state), _ = n.state !== "off" ? w : d.includes("heat_cool") || d.includes("cool") && d.includes("heat") ? "mdi:sun-snowflake" : d.includes("cool") ? "mdi:snowflake" : d.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: v, color: k }, s.compactIcon = e.readings?.mode?.icon || _, f && (s.mode = s.bandMode, Ee(s, ve.mode, e.readings?.mode, v, v, _));
  }
  if (e.show_current_temperature !== !1 && Ee(s, ve.current_temperature, e.readings?.current_temperature, h("current_temperature")), (y || a.band_targets) && (l || c)) {
    const v = a.explicit || e.display ? a.band_targets : de(e.readings?.target_temperature);
    v && n.state !== "off" && !l && X(o.temperature) !== void 0 && (s.compactValue = h("temperature").replace(/\s/g, "")), v && n.state !== "off" && l && X(o.target_temp_low) !== void 0 && X(o.target_temp_high) !== void 0 && (s.compactRange = [h("target_temp_low").replace(/\s/g, ""), h("target_temp_high").replace(/\s/g, "")]), y && Ee(s, ve.target_temperature, e.readings?.target_temperature, l ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"));
  }
  if (e.show_turn_on !== !1 && (!f || n.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (v) => v.state !== "off"
  }), e.show_turn_off !== !1 && (r.off || d.includes("off"))) {
    const v = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: v ? "turn_off" : "set_hvac_mode",
      data: v ? void 0 : { hvac_mode: "off" },
      pressed: f ? n.state === "off" : void 0,
      confirmed: (w) => w.state === "off"
    });
  }
  for (const [v, w] of Object.entries(Oe))
    !d.includes(v) || e.modes?.[v] === !1 || s.commands.push({
      key: `mode_${v}`,
      label: w,
      service: "set_hvac_mode",
      data: { hvac_mode: v },
      pressed: f ? n.state === v : void 0,
      confirmed: (k) => k.state === v
    });
  if (e.show_setpoint !== !1 && (l || c)) {
    const v = X(o.target_temp_step), k = (l ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: _, label: g }) => Qn(
      _,
      u ? `${g} (${u})` : g,
      y ? o[_] : void 0,
      o.min_temp,
      o.max_temp,
      v !== void 0 && v > 0 ? v : "any"
    ));
    k.every((_) => _ !== void 0) && s.commands.push({
      key: l ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: k.map((_) => ({ ..._, unit: u })),
      mode: n.state,
      confirmed: (_, g) => _.state === n.state && k.every(({ key: A }) => Math.abs((X(_.attributes[A]) ?? 1 / 0) - Number(g[A])) < 1e-6)
    });
  }
}
function ui(i, e, t = !1) {
  const n = [], s = (l, c, u = !1) => {
    const h = I(i?.states, c), f = i?.connected !== !1 && ae(h) !== void 0 && (l !== "light" || h?.state === "on" || h?.state === "off"), y = h?.attributes.friendly_name, v = typeof y == "string" && y.trim() ? y : c, w = {
      id: c,
      domain: l,
      label: u ? `Éclairage global : ${v}` : v,
      available: f,
      readings: [],
      commands: []
    };
    f && h && (l === "light" && o && Po(o, h, w), l === "climate" && a && Do(i, a, e.metrics?.temperature?.precision ?? 1, h, w), (l === "light" ? o : a)?.enabled === !1 && (w.commands = [])), (!f || w.readings.length || w.commands.length || t && (u || l === "climate")) && n.push(w);
  }, { lighting: o, climate: a } = e;
  if (o && (o.enabled !== !1 || o.information) && Object.keys(ue).some((l) => o[`show_${l}`] !== !1 || B(o.readings?.[l])))
    for (const { id: l, global: c } of ki(i, e.area, o)) s("light", l, c);
  const r = a?.auto_entity ? zt(i, e.area, "climate") : [], d = a?.entity ?? (r.length === 1 ? r[0] : void 0);
  if (a && (a.enabled !== !1 || a.information) && Ue("climate", d)) {
    const l = [
      a.show_mode !== !1 && B(a.readings?.mode),
      a.show_current_temperature !== !1 && B(a.readings?.current_temperature),
      a.show_target_temperature !== !1 && B(a.readings?.target_temperature),
      a.show_setpoint,
      a.show_turn_on,
      a.show_turn_off
    ];
    (He(a).explicit || l.some((c) => c !== !1) || Object.keys(Oe).some((c) => a.modes?.[c] !== !1)) && s("climate", d);
  }
  return n;
}
function is(i, e, t) {
  const n = { ...i.data };
  for (const s of i.fields ?? []) {
    const o = e.get(s.key);
    if (!o?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(o) || o === "#000000") return;
      n[s.key] = [1, 3, 5].map((a) => Number.parseInt(o.slice(a, a + 2), 16));
    } else {
      const a = Number(o), r = s.step === "any" ? 0 : (a - s.min) / s.step, d = s.key === t && a === s.value;
      if (!Number.isFinite(a) || a < s.min || a > s.max || !d && Math.abs(r - Math.round(r)) > 1e-6) return;
      n[s.key] = a;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function tn(i, e) {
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
        const a = (o - s.min) / s.step, r = Math.round(a), d = Math.abs(a - r) <= 1e-6 ? r + e.direction : e.direction === 1 ? Math.ceil(a) : Math.floor(a);
        o = s.min + d * s.step;
      }
      o = Number(o.toFixed(8));
    } else n = s.key;
    t.set(s.key, String(o));
  }
  if (t.has(e.field)) return is(i, t, n);
}
const jo = 12e3, Lo = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function Xt(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && I(
    I(i.services, e),
    t
  ));
}
class Ho {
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
      !s || ae(s) === void 0 || (n.command.mode !== void 0 && s.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(s, n.data) && this.finish(t, n, "État confirmé."));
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
    const d = o(), l = ui(d, s).find((w) => w.id === t), c = l?.commands.find((w) => w.key === n);
    if (!l || !c || c.pressed || !d?.callService || !Xt(d, l.domain, c.service)) return;
    const u = e.currentTarget.closest(".command");
    if (c.mode !== void 0 && !r && u?.getAttribute("data-mode") !== c.mode) return;
    const h = u?.querySelectorAll("input") ?? [], f = r ? tn(c, r) : is(c, new Map(Array.from(h, ({ name: w, value: k }) => [w, k])));
    if (!f) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const y = I(d.states, t);
    if (y && c.confirmed(y, f)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const v = {
      command: c,
      data: f,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, v, "État non confirmé dans le délai prévu."), jo)
    };
    this.pending.set(t, v), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await d.callService(l.domain, c.service, f, { entity_id: t }, !1), this.pending.get(t) !== v) return;
      v.acknowledged = !0, v.uncertain ? this.finish(t, v, v.uncertain) : this.updateStates(o());
    } catch (w) {
      const k = N(w) && ["unauthorized", "forbidden", "permission_denied"].includes(String(w.code));
      this.finish(t, v, k ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
    const { id: a, label: r } = e, d = this.pending.has(a), l = (h) => s(h, a, t.key), c = `${t.label} — ${r}`;
    if (!t.fields) {
      const h = e.domain === "climate" && t.key !== "on" ? Yn(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${c} title=${c}
        style=${h ? `--mode-accent:${h[1]}` : m}
        aria-pressed=${t.pressed === void 0 ? m : String(t.pressed)}
        aria-disabled=${d || t.pressed ? "true" : m}
        ?disabled=${n} @click=${l}>
        <ha-icon aria-hidden="true" .icon=${h?.[0] ?? `mdi:${Lo[t.key] ?? "tune"}`}></ha-icon>
        ${o ? t.label : m}
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return p`<div class="command swatches">
      ${o ? p`<strong>Couleur</strong>` : m}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${G(u.value ?? "#000000")}
          ?disabled=${n || d} @change=${l}>
      </label>
      ${o ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, f]) => p`<button type="button" aria-label=${f} title=${f}
          style=${`background:${h}`} ?disabled=${n || d} @click=${(y) => {
      const v = y.currentTarget.closest(".command").querySelector("input");
      v.value = h, l(y);
    }}></button>`) : m}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${a}:${t.key}:${o}`, f = this.gestures.has(h), y = () => {
        const k = this.gestures.get(h);
        this.gestures.delete(h), k === !1 && this.host.requestUpdate(), k === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, v = t.key === "brightness" ? " %" : " K", w = u.value === void 0 ? "À régler" : `${u.value}${v}`;
      return p`<label class="command slider">
        ${o ? p`<strong>${u.label}</strong><span class="slider-value"
          .textContent=${f ? ie : G(w)}></span>` : m}
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${f ? ie : G(String(u.value ?? u.min - 1))}
          aria-valuetext=${f ? ie : u.value === void 0 ? G("À régler") : m}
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
        const _ = k.currentTarget;
        _.valueAsNumber < u.min && (_.valueAsNumber = u.min), _.removeAttribute("aria-valuetext");
        const g = _.closest("label")?.querySelector(".slider-value");
        g && (g.textContent = `${_.value}${v}`);
      }}
          @keydown=${(k) => {
        k.repeat && k.preventDefault();
      }}
          ?disabled=${n || d} @change=${(k) => {
        y(), l(k);
      }}>
      </label>`;
    }
    return t.fields.every((h) => h.type === "number" && h.value !== void 0) ? p`<div class="setpoints">${xe(t.fields, (h) => `${t.mode}:${h.key}`, (h) => {
      if (h.type !== "number" || h.value === void 0) return m;
      const f = h.value, y = h.key === "target_temp_low" ? "heat" : h.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", v = (w) => {
        const k = { field: h.key, mode: t.mode, displayed: f, direction: w }, _ = `${w > 0 ? "Augmenter" : "Diminuer"} la ${h.label.toLowerCase()} — ${r}`, g = d || !tn(t, k);
        return p`<button type="button" aria-label=${_} title=${_} aria-disabled=${String(n || g)}
            @click=${(A) => {
          !n && !g && s(A, a, t.key, k);
        }}>
            ${w > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${y}>
          ${o ? p`<strong>${h.label}</strong>` : m}
          <div class="stepper">${v(-1)}<b title=${h.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(f)}${o && h.unit ? ` ${h.unit}` : "°"}
          </b>${v(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target" data-mode=${t.mode ?? m}>
      ${t.fields.map((h) => h.type === "number" ? p`
        <label>${o ? h.label : m}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${n || d}
            @keydown=${(f) => {
      f.key === "Enter" && l(f);
    }}>
        </label>` : m)}
      <button type="button" title=${c} aria-label=${c}
        ?disabled=${n || d} @click=${l}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, o, a, r, d, l, c = !0) {
    const u = Math.max(1, Math.floor((s + 4) / 328)), h = Math.max(1, Math.floor((o + 1) / 42)), f = u * h, y = e.slice(0, f);
    f > 1 && e.length > f && e.at(-1)?.domain === "climate" && (y[f - 1] = e[e.length - 1]);
    const v = (s + 4) / Math.max(1, Math.min(u, y.length)) - 4, w = e.find(({ id: b }) => b === this.selected) ?? e[0], k = this.selected === "room" ? void 0 : w, _ = (b, $) => {
      const { id: S, label: M, commands: x } = b, C = t ? "" : this.messages.get(S), E = M.startsWith("Éclairage global : ") ? "Éclairage" : M === a ? b.domain === "light" ? "Lumière" : "Climat" : M;
      let q = v - 130;
      const R = $ ? x : [...x].sort((D, W) => +(W.key === "temperature") - +(D.key === "temperature")).filter(({ key: D }) => {
        if (D === "range" || D === "color_temperature") return !1;
        const W = D === "brightness" ? 90 : D === "temperature" ? 128 : 36;
        return q < W ? !1 : (q -= W, !0);
      });
      return p`<section class="equipment-item" aria-label=${M}
        style=${b.mode ? `--hvac:${b.mode.color}` : m}>
        ${$ ? m : p`<div class="caption">
          ${c ? p`<strong title=${M}>${E}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${M}`} ?disabled=${t}
              @click=${(D) => this.details(S, D.currentTarget)}>${E}</button>`}
          ${b.available ? b.readings.filter((D) => D.inline).slice(0, 1).map(({ narrow: D, description: W, powerIcon: Q }) => p`
               <span ?data-power=${!!Q} ?data-hvac-reading=${!!b.mode}
                 title=${W} aria-label=${W}>${Q ? p`
                <ha-icon aria-hidden="true" .icon=${Q} ?data-lit=${Q === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${W}</span>` : ge(D)}</span>`) : "Indisponible"}
        </div>`}
        ${$ ? this.sheet(b, R, n, t, r, l) : xe(R, ({ key: D, mode: W }) => `${D}:${W}`, (D) => this.command(
        b,
        D,
        t || !Xt(n, b.domain, D.service),
        r,
        !1
      ))}
        <span role="status" class=${$ ? "" : "sr-only"}>${C ?? ""}</span>
        ${$ || !c || !b.available && e.length <= f ? m : g(b)}
      </section>`;
    }, g = (b) => p`
      <button type="button" class=${c ? "more" : "caption-link"} aria-label=${`Détails — ${b.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(b.id) ?? "Détails"}
         @click=${($) => this.details(b.id, $.currentTarget)}>${c ? e.length > f && b === y.at(-1) && v >= 134 ? p`<b>+${e.length - f}</b>` : p`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, A = v < 134 || o < 38;
    return p`
      ${d ? m : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${A ? 1 : Math.min(u, y.length)}`}>
        ${A ? g(w) : xe(y, ({ id: b }) => b, (b) => _(b, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${n?.themes?.darkMode === !1} @close=${(b) => {
      if (b.currentTarget.open) return;
      this.selected = void 0;
      const $ = this.trigger;
      this.trigger = void 0;
      const S = this.host.shadowRoot, M = this.host.ownerDocument.activeElement;
      if ($ && S && (!$.isConnected || !S.activeElement && (M === this.host || M === this.host.ownerDocument.body))) {
        const x = $.dataset.bandFocus, C = x?.endsWith(":brightness") ? x.slice(0, -11) : x;
        ($.isConnected && !$.matches(":disabled") ? $ : (C ? S.querySelector(`[data-band-focus="${CSS.escape(C)}"]:enabled`) : null) ?? S.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${k?.domain === "climate" ? "Chauffage et climatisation" : k?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(b) => b.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !k ? p`<select aria-label="Équipement" .value=${G(k?.id ?? "room")} @change=${(b) => {
      this.selected = b.target.value, this.host.requestUpdate();
    }}>
              ${d ? p`<option value="room">Informations de la pièce</option>` : m}
              ${e.map(({ id: b, label: $ }) => p`<option value=${b} ?selected=${k?.id === b}>${$}</option>`)}
            </select>` : k ? p`<p class="sheet-device">${k.label}</p>` : m}
          ${k ? xe([k], ({ id: b }) => b, (b) => _(b, !0)) : m}
          ${d && k ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${d}</details>` : d}
        ` : m}
      </dialog>
    `;
  }
  sheet(e, t, n, s, o, a) {
    const r = e.domain === "climate", d = (y) => xe(y, (v) => `${v.key}:${v.mode}`, (v) => this.command(e, v, s || !Xt(n, e.domain, v.service), o, !0)), l = ({ description: y, normal: v, kind: w, automatic: k }) => p`
      <div class="equipment-reading" title=${w === "equipment-temperature" ? `Température interne (PAC) : ${v.value ?? ""}` : y}>
        ${w === "equipment-temperature" && k ? p`<span>Température interne (PAC) <b>${v.value}</b></span>` : p`<span>${ge(v, !1, " :")}</span>`}
      </div>`, c = e.readings.find(({ kind: y }) => y === "mode"), u = e.readings.find(({ kind: y }) => y === "power"), h = e.readings.filter(({ kind: y, automatic: v, normal: w }) => r ? y === "equipment-temperature" || y === "setpoint" && (!t.some((k) => k.key === "temperature" || k.key === "range") || !v && (w.icon || w.label)) : y !== "power" && y !== "brightness" && !(v && y === "color-temperature" && t.some((k) => k.key === "color_temperature"))), f = e.readings.find(({ kind: y, automatic: v }) => y === "brightness" && (!v || !t.some((w) => w.key === "brightness")));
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
      ${t.some((y) => !y.fields) ? p`<div class=${r ? "mode-grid" : "light-actions"}>
        ${d(t.filter((y) => !y.fields))}
      </div>` : m}
      ${d(t.filter((y) => y.fields))}
      ${h.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${h.map(l)}</details>` : m}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : m}
    `;
  }
}
const Uo = ye`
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
`, Dt = 6e4, Fo = 120 * Dt, Et = 5 * Dt, ns = 5 * Dt, hi = 1440 * Dt, nn = /* @__PURE__ */ new WeakMap();
function sn(i, e) {
  let t = nn.get(i);
  t || nn.set(i, t = /* @__PURE__ */ new Map());
  let n = t.get(e);
  return n || t.set(e, n = { gap: -1 / 0, reads: /* @__PURE__ */ new Map(), listeners: /* @__PURE__ */ new Set() }), n;
}
function $t(i) {
  if (!("socket" in i)) return i;
  const e = i.socket;
  return N(e) && e.readyState === 1 ? e : void 0;
}
function on(i, e) {
  const t = Date.now(), n = Date.parse(e ?? ""), s = Number.isFinite(n) ? Math.min(n, t) : t;
  if (!(s <= i.gap)) {
    i.gap = s, i.reads.clear();
    for (const o of i.listeners) o();
  }
}
function Bo(i, e, t, n) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const s = [];
  let o = [];
  const a = Math.ceil(i.length / 2048);
  let r = !1, d = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const c = i[l];
    if (!N(c) || typeof c.lu != "number" || !Number.isFinite(c.lu)) return { points: [], baseline: [] };
    const u = c.lu * 1e3;
    if (u <= d || u > t + 1) return { points: [], baseline: [] };
    if (d = u, u <= n) continue;
    N(c.a) && c.a.unit_of_measurement === e && be(c.s) !== void 0 ? u <= t - Et ? o[0] = c : o.push(c) : (o = [], r = !0), (!l || l % a === 0 || l === i.length - 1) && (s.push(r ? { lu: c.lu } : c), r = !1);
  }
  return { points: s, baseline: o };
}
function Wo(i, e) {
  const { id: t, unit: n, sensor: { reads: s, gap: o } } = i, a = s.get(n), r = a && a.transport === e && a.gap === o && a.expires > Date.now() ? a : void 0, d = r?.end ?? Date.now(), l = i.hours || 2;
  if (r && (!r.started || r.hours >= l))
    return r.hours = Math.max(l, r.hours), r;
  let c = 1 / 0;
  const u = new Promise((f) => setTimeout(f, 0)).then(async () => {
    if (!h.readers || i.sensor.gap !== o || $t(i.session) !== e)
      return s.get(n) === h && (r && r.expires > Date.now() ? s.set(n, r) : s.delete(n)), { points: [], baseline: [] };
    h.started = !0;
    const f = h.hours * 36e5, y = d - (r?.hours ?? 0) * 36e5, v = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [t],
      start_time: new Date(d - f).toISOString(),
      end_time: new Date(y).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), w = N(v) ? I(v, t) : void 0, k = Bo(Array.isArray(w) ? w : [], n, y, o);
    if (!r) return k;
    const _ = await r.entries;
    if (!_.points.length) {
      const $ = k.points.filter((S) => N(S) && typeof S.lu == "number" && S.lu < y / 1e3);
      return $.length && $.push({ lu: y / 1e3 }), { points: $, baseline: [] };
    }
    const g = _.points[0], A = N(g) && typeof g.lu == "number" ? g.lu : y / 1e3, b = k.points.filter(($) => N($) && typeof $.lu == "number" && $.lu < Math.min(A, y / 1e3));
    return A * 1e3 > y + 1 && b.push({ lu: y / 1e3 }), { points: b.concat(_.points), baseline: _.baseline };
  }).catch(async () => r ? r.entries : { points: [], baseline: [], failed: !0 }).then((f) => (c = Date.now() + ns, h.started && setTimeout(() => {
    s.get(n) === h && s.delete(n);
  }, Math.max(0, h.expires - Date.now())), f)), h = {
    transport: e,
    gap: o,
    end: d,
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
  return s.set(n, h), h;
}
function be(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function Vo(i, e) {
  const t = i?.match(/\.(\d{4,})(?:Z|[+-]\d{2}:?\d{2})$/i)?.[1], n = e / 1e3;
  return (t ? Math.floor(n) + +`0.${t}` : n) * 1e3;
}
function ss(i, e, t, n = NaN) {
  const s = Number.isFinite(n) && n <= i && e === t;
  return i + (s ? hi : Fo);
}
function Go(i, e, t, n, s) {
  let o, a = -1 / 0;
  for (const l of i) {
    if (!N(l) || typeof l.lu != "number" || !Number.isFinite(l.lu)) return;
    const c = l.lu * 1e3;
    if (c > n || c <= a) return;
    a = c;
    const u = N(l.a) && l.a.unit_of_measurement === e ? be(l.s) : void 0;
    (u === void 0 || c <= n - Et) && (o = n <= ss(c, u, t, s) ? u : void 0);
  }
  if (o === void 0) return;
  const r = t - o, d = e === "°F" ? 0.18 : 0.1;
  return Math.abs(r) + 1e-8 < d ? "steady" : r > 0 ? "up" : "down";
}
class pi {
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
    const o = I(e?.states, t), a = o?.attributes.unit_of_measurement, r = this.source, d = e?.callWS, l = e?.connection ?? d, c = l && $t(l), u = !!d && e?.connected !== !1 && !!c;
    if (r) {
      const h = I(e?.states, r.id), f = h?.attributes.unit_of_measurement, y = (u || h) && be(ae(h)) === void 0, v = (u || typeof f == "string") && f !== r.unit;
      (y || v) && on(r.sensor, y ? h?.last_changed ?? h?.last_updated : h?.last_updated);
    } else l && t && o && be(ae(o)) === void 0 && on(sn(l, t), o.last_changed ?? o.last_updated);
    if (!t || !e || !l || !c || !u || typeof a != "string" || !a || be(ae(o)) === void 0) {
      this.reset(), this.publish(void 0, t ? u ? "Mesure ou unité indisponible." : "Historique indisponible." : "Choisissez un capteur.");
      return;
    }
    if (r?.id !== t || r.unit !== a || r.session !== l || r.transport !== c || r.hours !== n || r.trend !== s) {
      this.reset();
      const h = sn(l, t), f = { id: t, unit: a, session: l, transport: c, sensor: h, hass: e, hours: n, trend: s, onBreak: () => {
        f.batch = void 0, f.read = void 0, f.extended = !1, f.missed = !1, this.clearResult(!0);
      } };
      this.source = f, h.listeners.add(f.onBreak), this.publish(void 0, "Lecture de l’historique…"), this.refresh(f);
    } else {
      const h = r.hass.states?.[t] !== o;
      if (r.hass = e, r.request?.gap !== r.sensor.gap) {
        const f = Date.parse(o?.last_updated ?? o?.last_changed ?? "");
        if (f > r.sensor.gap || !Number.isFinite(f) && h) {
          clearTimeout(this.timer), this.refresh(r);
          return;
        }
      }
      if (r.extended && r.read) {
        const f = Date.parse(o?.last_changed ?? o?.last_updated ?? "");
        (!Number.isFinite(f) || f <= r.read.end) && this.updatePath(r);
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
    const t = $t(e.session);
    if (!t) return;
    const n = Wo(e, t);
    e.request && e.request.readers--, e.request = n, n.readers++, n.deadline.then((o) => {
      this.source !== e || e.request !== n || (this.timer = setTimeout(() => {
        this.refresh(e);
      }, Math.max(0, o - Date.now())));
    });
    const s = await n.entries;
    if (!(this.source !== e || e.request !== n || n.expires <= Date.now() || n.gap !== e.sensor.gap || n.transport !== $t(e.session))) {
      if (s.failed && e.read && !e.missed && Date.now() - e.read.end <= 2 * ns) {
        e.missed = !0, e.trend && this.updateDirection(e);
        return;
      }
      e.missed = !1, e.batch = s, e.read = n, e.hours && this.updatePath(e), e.trend && this.updateDirection(e);
    }
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = e.sensor.gap, o = e.hass.states?.[e.id], a = t.points.at(-1), r = Date.parse(o?.last_changed ?? o?.last_updated ?? ""), d = N(a) && typeof a.lu == "number" && r <= a.lu * 1e3 + 1 && be(a.s) === be(ae(o));
    e.extended = d;
    const l = `${e.hours}:${d}:${s}:${e.unit}`;
    if (!n.paths.has(l)) {
      const h = s === -1 / 0 ? t.points : t.points.filter((v) => N(v) && typeof v.lu == "number" && v.lu * 1e3 > s);
      let f;
      const y = io(
        h,
        e.unit,
        n.end,
        e.hours,
        d ? be(ae(o)) : void 0,
        (v) => {
          f = v;
        }
      );
      n.paths.set(l, { path: y, scale: f });
    }
    const { path: c, scale: u } = n.paths.get(l);
    (c !== this.path || u !== this.scale) && (this.path = c, this.scale = u, this.redraw());
  }
  updateDirection(e) {
    clearTimeout(this.trendTimer);
    const t = I(e.hass.states, e.id), n = be(ae(t));
    if (!e.batch) return;
    const s = t?.last_changed ?? t?.last_updated, o = t?.last_updated ?? t?.last_changed, a = Date.parse(s ?? ""), r = Vo(s, a), d = Date.parse(o ?? ""), l = Date.now(), c = d < l - hi, u = a > l || d > l || a > d || s !== void 0 && !Number.isFinite(a) || o !== void 0 && !Number.isFinite(d), h = e.sensor.gap, f = e.batch.baseline;
    let y = 0, v = f.length;
    for (; y < v; ) {
      const M = Math.floor((y + v) / 2), x = f[M];
      N(x) && typeof x.lu == "number" && x.lu * 1e3 <= l - Et ? y = M + 1 : v = M;
    }
    const w = f[y - 1], k = N(w) && typeof w.lu == "number" ? w.lu * 1e3 : -1 / 0, _ = n !== void 0 && !c && !u && !(d <= h), g = !_ || k <= h ? void 0 : Go([w], e.unit, n, l, r);
    this.publish(g, g ? "" : c ? "Mesure périmée." : u ? "Horodatage de la mesure invalide." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
    const A = f[y], b = N(A) && typeof A.lu == "number" ? A.lu * 1e3 + Et : 1 / 0, $ = g && n !== void 0 && N(w) ? Math.floor(ss(k, be(w.s), n, r)) + 1 : 1 / 0, S = Math.min(b, $, Number.isFinite(d) ? d + hi + 1 : 1 / 0);
    _ && S > l && Number.isFinite(S) && (this.trendTimer = setTimeout(() => this.updateDirection(e), Math.ceil(S - l)));
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const os = "#ffd8a4";
function Zo({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const o = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (o && Number.isFinite(o)) {
      const a = Math.max(0, Math.min(1, (o - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && s.some((o) => o > 0) ? `rgb(${s.join(", ")})` : os;
}
function Jo(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function a(u) {
    const h = I(n, u)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((f) => typeof f == "string" && f.startsWith("light.") && f !== u) : [];
  }
  function r(u, h) {
    if (!(u === h || o.has(u))) {
      o.add(u);
      for (const f of a(u)) r(f, h);
    }
  }
  function d(u) {
    if (s.has(u)) return;
    s.add(u);
    const h = I(n, u);
    if (!h) return;
    const f = a(u), y = f.filter((v) => ["on", "off"].includes(I(n, v)?.state ?? ""));
    if (y.length && (y.length === f.length || h.state !== "on")) y.forEach(d);
    else if (h.state === "on") {
      t.set(u, h);
      for (const v of f) r(v, u);
    }
  }
  e.forEach(d);
  let l = 0;
  const c = /* @__PURE__ */ new Set();
  for (const [u, h] of t) {
    if (o.has(u)) continue;
    const { brightness: f, color_mode: y, supported_color_modes: v } = h.attributes, k = !(y === "onoff" || Array.isArray(v) && v.length === 1 && v[0] === "onoff") && typeof f == "number" && Number.isFinite(f) ? Math.max(0, Math.min(255, f)) / 255 : 0.75;
    l = Math.max(l, k), k > 0 && c.add(Zo(h));
  }
  return { power: l, color: c.size === 1 ? [...c][0] : os };
}
const Ko = ye`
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
`, an = 184, Yo = { up: -45, down: 45, steady: 0 };
function rn(i) {
  return p`<span class="trend" data-trend=${i} aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" transform=${`rotate(${Yo[i]} 12 12)`}/>
    </svg>
  </span>`;
}
class Xo extends ke {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Ho(this);
  temperatureTrend = new pi(() => this.requestUpdate());
  humidityHistory = new pi(() => this.requestUpdate());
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
    return document.createElement(si);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: ri, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = Hn(e), this.bandWidths = {}, this.emphasisWidths = {}, this.shortcuts = ui(void 0, this.config).filter((o) => o.domain === "climate" || o.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = Ce(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || He(this.config.climate ?? {}).explicit || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((o) => o.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n), this.toggleAttribute("noctis-immersive", n), n || this.style.removeProperty("--noctis-intrinsic-height");
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: lo(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  emphasisWidths = {};
  lastTemperatureUnit;
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const b = ho(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(b) && (this.lights = b, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? ui(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = I(t?.areas, e.area), o = mt(t?.areas, e.area), a = e.name?.trim(), r = e.show_name === !1 ? void 0 : a || o || "Pièce", d = li(t, e.area), l = Le(e), c = Ce(e) === "standard" && e.illumination && e.illumination !== "none", u = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || l === "light" || c || u ? ki(t, e.area, e.lighting ?? {}) : [], f = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter((b) => b.global) : h, y = h[0]?.id, v = I(t?.states, y), w = v?.attributes.icon, k = l === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : l === "custom" ? e.area_icon?.trim() : l === "light" ? typeof w == "string" && w.trim() ? w : I(t?.entities, y)?.icon || void 0 : void 0, _ = Jo(t, f.map(({ id: b }) => b)), g = {
      presentation: e.presentation ?? ri,
      title: r,
      area: e.show_area !== !1 && o !== r ? o : void 0,
      icon: k,
      iconEntity: l === "light" && !k ? v : void 0,
      hasLightIconSlot: l === "light" && !!y,
      iconOn: u && _.power > 0,
      iconColor: u && _.power > 0 ? _.color : void 0,
      illumination: c ? _ : void 0,
      metrics: Ao(e).flatMap((b) => {
        const $ = e.metrics?.[b.key], S = [], M = Kn(t, b, $, s, d, S);
        if ($?.active_only && !M.active) return [];
        if ($?.opening_visibility === "open" && M.opening !== "open") return [];
        const x = this.compact && !$?.content && (!$?.mode || $.mode === "auto"), C = x ? {
          ...$,
          content: "icon",
          mode: b.key === "temperature" ? "value" : "auto"
        } : $;
        x && b.key === "humidity" && !$?.icon && !M.unavailable && (M.icon = "mdi:water-outline");
        const E = M.value, q = I(t?.states, S[0]), R = e.history?.color_values && b.domain === "sensor" && q && !M.unavailable ? Xs(
          e.history,
          b.key,
          q.state,
          q.attributes.unit_of_measurement,
          !this.image && t?.themes?.darkMode === !1
        ) : void 0, D = `${b.label} : ${E}`;
        if (this.compact && b.domain === "sensor" && !M.unavailable) {
          M.value = M.compactValue = M.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const ce = b.key === "humidity" && I(t?.states, S[0]);
          ce && ce.attributes.unit_of_measurement === "%" && (M.value = M.compactValue = `${Math.round(Number(ce.state))}%`);
        }
        const W = b.key === "humidity", Q = b.key === "temperature" ? $?.precision ?? 1 : 0, ne = `−88${Q ? `,${"8".repeat(Q)}` : ""}`;
        let se = q?.attributes.unit_of_measurement;
        b.key === "temperature" && S[0] && (typeof se == "string" ? this.lastTemperatureUnit = { id: S[0], unit: se } : M.unavailable && this.lastTemperatureUnit?.id === S[0] ? se = this.lastTemperatureUnit.unit : this.lastTemperatureUnit = void 0);
        const he = W ? "100%" : `${ne}${se === "K" ? " K" : se === "°F" ? "°F" : "°"}`, Ve = this.compact ? Ct(b, {
          ...M,
          icon: b.icon,
          statusIcon: void 0,
          value: b.domain === "sensor" ? he : "Indisponible",
          compactValue: b.domain === "sensor" ? he : "Indisp."
        }, C, !0) : void 0;
        return [{
          ids: S,
          field: b.field,
          description: D,
          value: M.unavailable ? void 0 : E,
          comfort: R,
          opening: M.opening,
          console: $?.mode === "console",
          history: b.domain === "sensor" ? "history" : void 0,
          variants: Ct(b, M, C, this.compact),
          sizing: Ve
        }];
      })
    };
    if (this.compact) {
      const b = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      g.metrics.sort(($, S) => b.findIndex((M) => M === $.field) - b.findIndex((M) => M === S.field));
    }
    for (const b of Vn(t, e)) {
      const { status: $, icon: S, label: M, description: x } = Oo(t, b);
      b.visibility === "open" && $ === "closed" || g.metrics.push({
        field: `opening:${b.entity}`,
        ids: [b.entity],
        description: `${M} : ${x}`,
        opening: $,
        legacyGroup: b.legacy_group,
        variants: [{ kind: "icon", icon: S }]
      });
    }
    if (!this.compact && g.metrics.some((b) => b.legacyGroup)) {
      const b = ($) => {
        const S = le.findIndex((M) => M.field === $.field || M.key === $.legacyGroup);
        return S === -1 ? le.length : S;
      };
      g.metrics.sort(($, S) => b($) - b(S));
    }
    const A = JSON.stringify(g);
    A !== this.signature && (this.signature = A, this.compact || (this.measuredLayout = void 0), this.room = g);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : (parseFloat(this.style.getPropertyValue("--noctis-intrinsic-height")) || an) / 50;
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
    const e = this.renderRoot.querySelector(".plane img"), t = e?.naturalHeight ? e.naturalWidth / e.naturalHeight : 16 / 9, n = getComputedStyle(this), s = (r, d) => {
      const l = parseFloat(n.getPropertyValue(r));
      return Number.isFinite(l) && l >= 0 ? l : d;
    }, o = Mo(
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
      const s = n === "temperature" && Ji(e), o = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, a = n === "temperature" ? this.temperatureTrend : this.humidityHistory, r = (s || o) && de(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((d) => d.field === `show_${n}`)?.ids[0] : void 0;
      a.sync(this.homeAssistant, r, o, s);
    }
  }
  historySignatures = /* @__PURE__ */ new Map();
  graph(e, t) {
    const n = this.config?.history, { path: s, scale: o } = e === "temperature" ? this.temperatureTrend : this.humidityHistory;
    if (!s || !n?.style || n.style === "off" || n[e] === !1 || !!t == (n.style === "mini")) return m;
    const a = n.coloring === "comfort" && o ? Qs(n, e, o, !this.image && this.homeAssistant?.themes?.darkMode === !1) : void 0, r = `comfort-${e}`, d = t?.trace !== void 0, l = a ? `url(#${r})` : "currentColor";
    return p`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true" focusable="false"
      ?data-band=${!!t} ?data-behind=${t?.inset !== void 0} ?data-signature=${d} data-half=${t?.half ?? m}
      style=${te({
      color: n[`${e}_color`] ?? Sn[e],
      opacity: String((n.opacity ?? 42) / 100),
      width: t ? `${t.width}px` : void 0,
      "--history-inset": t?.inset === void 0 ? void 0 : `${t.inset}px`
    })}
      viewBox=${d ? `0 0 ${t.width} ${t.height}` : "0 0 1000 100"} preserveAspectRatio="none" fill="none">
      ${a ? Lt`<defs><linearGradient id=${r} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2=${d ? t.height : 100}>
        ${a.map((c) => Lt`<stop offset=${c.offset} stop-color=${c.color}/>`)}
      </linearGradient></defs>` : m}
      <path d=${t?.trace ?? s} vector-effect="non-scaling-stroke" stroke=${l} stroke-linecap="round"
        stroke-width=${d ? e === "temperature" ? 1 : 0.8 : n.style === "fine" ? 1.15 : 1.35}
        stroke-dasharray=${!d && a && t && e === "humidity" && n.temperature !== !1 ? "7 3" : m}/>
      ${t?.terminal ? Lt`<path class="history-terminal" d=${t.terminal.path} stroke=${l} stroke-width="1"
        stroke-linecap="round" ?data-hide-ltr=${!t.terminal.ltr} ?data-hide-rtl=${!t.terminal.rtl}/>` : m}</svg>`;
  }
  renderBandHistory(e, t) {
    const n = this.config?.history;
    if (!zn(n?.style)) return m;
    const { padding: s, rows: o, side: a, size: r, widths: d } = e, l = o.map((_) => {
      const g = _.filter((A) => A !== "title");
      return g.reduce((A, b) => A + d.get(b), 0) + Math.max(0, g.length - 1) * 3;
    }), c = n?.width === "indicators", u = a ? r : t.width, h = c ? Math.max(...l) : n?.width === "card" ? t.width : u, f = a ? t.height : r;
    if (h <= 0 || f <= 0) return m;
    const y = c ? s : void 0, v = n?.layout === "split", w = (f - (o.length * 47 - 3)) / 2;
    let k;
    return ["temperature", "humidity"].map((_) => {
      const g = { width: h, height: v ? f / 2 : f, inset: y };
      v && (g.half = _ === "temperature" ? "top" : "bottom");
      const { path: A } = _ === "temperature" ? this.temperatureTrend : this.humidityHistory;
      if (n?.differentiate && n[_] !== !1 && A) {
        let b = this.historySignatures.get(_);
        (b?.path !== A || b.width !== h || b.height !== g.height) && (b = { path: A, width: h, height: g.height, drawing: to(A, h, g.height, _, this.ownerDocument) }, this.historySignatures.set(_, b)), g.trace = b.drawing.trace;
        const $ = Math.min(b.drawing.x, h - 4), S = b.drawing.y, M = S + (g.half === "bottom" ? g.height : 0), x = h - $ + (y ?? 0), C = c ? s + $ : u - x, E = (R) => o.some((D, W) => {
          const Q = w + W * 47, ne = D.includes("title") ? u - s : s + l[W];
          return M + 5 > Q && M - 5 < Q + 44 && R + 5 > s && R - 5 < ne;
        }), q = k && Math.abs($ - k.x) < 10 && Math.abs(M - k.y) < 10;
        if ($ >= 4 && S >= 4 && S <= g.height - 4) {
          const R = !(q && k?.ltr) && !E(x), D = !(q && k?.rtl) && !E(C);
          if (R || D) {
            const W = _ === "humidity" ? En($, S, 3) : `M${$ - 1} ${S + 0.1} v-2.2 a1 1 0 0 1 2 0 v2.2 a1.8 1.8 0 1 1 -2 0Z`;
            g.terminal = { path: W, ltr: R, rtl: D }, k = { x: $, y: M, ltr: R, rtl: D };
          }
        }
      }
      return this.graph(_, g);
    });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((s) => {
      if (this.observer === n) {
        for (const { target: o, contentRect: { width: a, height: r }, borderBoxSize: d, contentBoxSize: l } of s)
          if (o === t && e.style.setProperty("--noctis-theme-border-width", getComputedStyle(t).borderBlockStartWidth), o === e) {
            const c = Math.max(0, (d[0]?.blockSize ?? r) - (l[0]?.blockSize ?? r));
            (a !== this.viewportSize?.width || r !== this.viewportSize.height || c !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: a, height: r }, this.viewportBlockInsets = c, this.sizeImage();
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t, { box: "border-box" });
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: s } = this.room, o = this.renderRoot.querySelectorAll(".measure-strip .metric-body:not([data-emphasis])");
    let a = 0;
    const r = e.map(({ variants: _ }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: _.map(() => o[a++].offsetWidth + 1)
    }));
    if (this.compact) {
      const _ = Object.fromEntries(e.map(({ field: b }, $) => [b, r[$].widths])), g = Object.fromEntries(["show_temperature", "show_humidity"].map((b) => [
        b,
        [...this.renderRoot.querySelectorAll(`.measure-strip [data-emphasis][data-probe-metric=${b}]`)].map(($) => $.offsetWidth + 1)
      ])), A = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (A !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(_) || JSON.stringify(this.emphasisWidths) !== JSON.stringify(g)) && (this.headingWidth = A, this.bandWidths = _, this.emphasisWidths = g, this.requestUpdate());
      return;
    }
    const { width: d, height: l } = this.viewportSize, c = l - 2 * Y.padding, u = this.controls?.length ?? 0, h = (n ? Y.titleHeight + Y.gap : 0) + (e.length ? Y.metricHeight + Y.gap : 0), f = Math.max(1, Math.floor((c - h + 1) / 42)), y = Math.max(1, Math.floor((d - 4) / 328)), v = u && d > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      c,
      d < 142 ? 40 : Math.min(f, Math.ceil(u / y)) * 42 - 1
    ))) : 0, w = l - (v ? v + Y.gap : 0);
    this.equipmentHeight !== v && (this.equipmentHeight = v);
    const k = zo({ width: d, height: w }, r, t, !!n, !!s);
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
    const t = this.config?.climate ?? {}, n = He(t), s = e.mode?.key === "auto" && e.compactRange && e.readings.some((v) => v.kind === "mode" && v.inline && v.automatic) && e.readings.some((v) => v.kind === "setpoint" && v.inline && v.automatic);
    if (e.domain !== "climate" || !(n.explicit || t.display || s)) return;
    const o = e.bandMode, a = n.band_icon, r = n.band_name ? o?.key === "heat_cool" ? "Chaud / froid" : o?.label ?? "Indisponible" : "", d = n.band_targets ? e.compactRange : void 0, l = n.band_targets ? e.compactValue : void 0, c = Math.max(l?.length ?? 0, ...d?.map((v) => v.length) ?? []), u = c ? 8 * c + (d ? 31 : 9) : 0, h = r ? r.length * 8 + 8 : 0, f = Math.max(44, (a ? 25 : 0) + h + u + 6), y = d ? p`<span class="band-dual" aria-hidden="true">${d.map((v, w) => p`
      <span data-tone=${w ? "cool" : "heat"}><ha-icon .icon=${w ? "mdi:snowflake" : "mdi:fire"}></ha-icon>${v}</span>`)}</span>` : l ? p`<span>${l}</span>` : m;
    return { icon: a, name: r, targets: y, width: f, targetWidth: u, nameWidth: h, mode: o };
  }
  shortcut(e, t, n, s = !0, o = !1, a = !1) {
    const { id: r, domain: d, commands: l, label: c, compactIcon: u, indicator: h, compactValue: f, compactRange: y, power: v } = e, w = l.filter((O) => O.key === "on" || O.key === "off"), k = s && d === "light" && w.length > 0 && !this.config?.lighting?.tap_details, _ = (O) => {
      this.inEditor() || this.panel.details(r, O);
    }, { pending: g, message: A } = this.panel.feedback(r), b = k ? w.length === 1 ? w[0].label : "Marche / arrêt" : "Détails", $ = k ? I(this.homeAssistant?.states, r)?.state : void 0, S = `${b}:${$ ?? ""}`, M = e.readings.filter((O) => O.inline), x = o ? void 0 : M.find((O) => O.kind === "mode"), C = M.find((O) => O.kind === "setpoint"), E = this.climateContents(e), q = E ? E.mode : x ? e.mode : void 0, R = x?.automatic, D = M.some((O) => O.kind === "power") && v ? v === "on" ? "Allumé" : "Éteint" : void 0, W = f ?? y?.join(" – "), Q = [`${b} — ${n?.title ?? c}`, q?.label ?? D, W].filter(Boolean).join(" · "), ne = e.available ? d === "climate" && !x && !E ? "mdi:thermostat" : u ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", se = t && C?.automatic ? y : void 0, he = x && !R ? t ? x.normal : x.narrow : void 0, Ve = !o && (d === "light" || !he && (!t || !C || !!x)), ce = (O, K) => {
      const pe = O.getBoundingClientRect();
      return K.clientX >= pe.left && K.clientX < pe.right && K.clientY >= pe.top && K.clientY < pe.bottom;
    }, rt = p`<button class="shortcut" type="button" data-domain=${d} data-band-focus=${r}
      style=${te({ "--lamp": n ? this.room?.iconColor : h, "--hvac": q?.color })}
      ?data-on=${n ? n.on : !!h}
      data-hvac-mode=${q?.key ?? m}
      ?data-selected=${!!E}
      ?data-setpoint-slot=${!E && t && d === "climate" && !he && (x || !e.available) && !(se && R)}
      data-light-state=${v ?? m}
      title=${A ?? Q}
      aria-label=${Q} aria-busy=${String(g)} ?disabled=${this.inEditor()}
      @pointerdown=${(O) => {
      if (this.cancelHold(), this.cancelTap = !O.isPrimary || O.button !== 0, this.pressed = O.isTrusted && !this.cancelTap ? { target: O.currentTarget, action: S } : void 0, this.cancelTap || !O.isTrusted || !k) return;
      const K = O.currentTarget;
      K.setPointerCapture(O.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), K.isConnected && ce(K, O) && !this.config?.lighting?.disable_hold && _(K);
      }, 500);
    }}
      @pointermove=${(O) => {
      this.hold && !ce(O.currentTarget, O) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(O) => {
      ce(O.currentTarget, O) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(O) => {
      this.cancelTap && O.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(O) => O.preventDefault()}
      @keydown=${(O) => {
      (O.key === "ArrowDown" || O.key === "ContextMenu") && (O.preventDefault(), _(O.currentTarget)), O.repeat && O.preventDefault();
    }}
      @click=${(O) => {
      O.stopPropagation();
      const K = this.pressed?.target === O.currentTarget && this.pressed?.action === S;
      if (this.pressed = void 0, !O.isTrusted || O.detail && (this.cancelTap || !K) || this.inEditor()) return;
      if (!k) return _(O.currentTarget);
      const pe = I(this.homeAssistant?.states, r)?.state;
      pe !== "on" && pe !== "off" || this.panel.activate(
        O,
        r,
        pe === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${E ? p`
          ${E.icon ? p`<ha-icon aria-hidden="true" .icon=${ne}></ha-icon>` : m}
          ${E.name && (t || !E.icon && !E.targetWidth) ? p`<span>${E.name}</span>` : m}
          ${t || a || !E.icon ? E.targets : m}` : p`
        ${n ? n.icon : Ve && !(se && R) ? p`<ha-icon aria-hidden="true"
          .icon=${g ? "mdi:clock-outline" : ne}></ha-icon>` : m}
        ${he ? ge(he, !1, " :") : m}
        ${t && R && q?.key === "off" ? p`<span>${q.label}</span>` : m}
        ${se ? p`<span class="band-dual" aria-hidden="true">${se.map((O, K) => p`
          <span data-tone=${K === 0 ? "heat" : "cool"}>
            ${R && q?.key === "heat_cool" ? p`<ha-icon .icon=${K === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : m}${O}
          </span>`)}</span>` : t && C && W ? C.automatic ? p`<span>${W}</span>` : ge(C.normal, !1, " :") : m}
        ${t && d === "climate" ? M.filter((O) => O.kind === "equipment-temperature" && !O.automatic).map((O) => ge(O.normal, !1, " :")) : m}`}
    </button>`;
    return it(r, d === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== m}>
       ${rt}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : m}
    </div>` : rt);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: o } = e, a = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return m;
    if (a) return p`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${o === "on" ? s ?? "Allumé" : o === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => this.panel.details(t, h.currentTarget)}>
      ${a !== "value" ? p`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : m}
      ${a !== "icon" ? s ?? (o === "on" ? "On" : o === "off" ? "Off" : "—") : m}</button>`;
    const r = e.readings.filter((h) => h.inline), d = r.some((h) => h.kind === "brightness"), l = r.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !d), c = !e.available && (de(this.config?.lighting?.readings?.power) || de(this.config?.lighting?.readings?.brightness)), u = o === "on" ? "Allumé" : o === "off" ? "Éteint" : void 0;
    return l.length || c ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, u, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      this.inEditor() || this.panel.details(t, h.currentTarget);
    }}>${l.map((h) => h.automatic ? h.kind === "brightness" ? s : u : ge(h.normal, !1, " :"))}${c ? "Indisp." : m}</button>` : m;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], o = s.filter((z) => z.domain === "climate" ? t.climate?.information !== !1 : z.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = s.filter((z) => z.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && o.push(a[0]);
    const r = t.show_more === !1 && t.lighting?.information === void 0 && !o.some((z) => z.domain === "light") ? s.find((z) => z.domain === "light") : void 0;
    r && o.unshift(r);
    const d = s, l = o.find((z) => z.domain === "light"), c = this.inEditor(), u = [], h = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set(), y = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : m, v = !!t.room_icon || Le(t) === "none", w = !e.icon && !e.iconEntity, k = !e.title && !e.area && l && v && w ? e.hasLightIconSlot ? "Éclairage" : l.label : void 0, _ = [e.title, e.area].filter(Boolean).join(" · ") || k || (t.room_icon && y !== m ? l?.label || "Pièce" : ""), g = l ? this.lightReadingShortcut(l) : m;
    if (!l && t.lighting?.information && a.length > 1 && de(t.lighting.readings?.power)) {
      const z = a.filter((U) => U.power === "on").length, P = t.lighting.display ?? "both", j = P === "both" ? 68 : 44;
      u.push({ key: "light-reading", minimum: j, width: j, priority: 5, render: () => p`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${c}
          @click=${(U) => this.panel.details(a[0].id, U.currentTarget)}>
          ${P !== "value" ? p`<ha-icon .icon=${z ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : m}
          ${P !== "icon" ? a.every((U) => U.available) ? `${z}/${a.length}` : "—" : m}
        </button>` });
    }
    const A = o.find((z) => z.domain === "climate"), b = t.climate?.hide_icon_when_off === !0 && A?.available === !0 && I(this.homeAssistant?.states, A.id)?.state === "off", $ = n.width < 225 ? 58 : y !== m ? 84 : 62, S = y === m ? 16 : 43;
    _ && u.push({
      key: "title",
      minimum: $,
      width: $,
      priority: 1,
      preferred: Math.max($, this.headingWidth + S),
      fallback: !!l,
      render: () => {
        const z = p`<div class="identity" ?data-icon-pending=${k && e.hasLightIconSlot}
        title=${_}>
        ${e.title ? p`<h2>${e.title}</h2>` : m}
        ${e.area ? p`<div class="area">${e.area}</div>` : m}
        ${k ? p`<span>${k}</span>` : m}
      </div>`;
        return l ? this.shortcut(
          l,
          !1,
          { contents: z, icon: y, on: e.iconOn, title: _ },
          !r
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${y}
          ${z}
        </div>`;
      }
    });
    for (const z of e.metrics) {
      const { ids: P, description: j, variants: U, field: H, history: V } = z, ee = this.bandWidths[H];
      if (z.console || !ee || !P.length && !z.value) continue;
      const F = H === "show_temperature" && Ji(t) && z.value ? this.temperatureTrend.direction : void 0, Ge = U.map((J, me) => ({ variant: J, index: me, width: Math.max(44, ee[me]), trend: void 0 })), Ae = F ? [
        ...Ge.flatMap(({ variant: J, index: me }) => J.value || J.kind === "icon" ? [{ variant: J, index: me, width: Math.max(44, ee[me] + 17), trend: F }] : [])
      ] : Ge, qe = () => Ae.find((J) => J.width <= O.get(H)), Ie = H === "show_temperature" || H === "show_humidity";
      Ie && h.set(H, () => {
        const J = qe();
        return (this.emphasisWidths[H]?.[J.index] ?? 1 / 0) + (J.trend ? 18 : 0);
      });
      const Ze = Ae.map((J) => J.width), Ai = F === "up" ? "en hausse" : F === "down" ? "en baisse" : "stable";
      u.push({
        key: H,
        minimum: Math.min(...Ze),
        width: Ze[0],
        alternatives: Ze,
        priority: H === "show_temperature" ? 2 : H === "show_humidity" ? 4 : H === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: J, trend: me } = qe(), as = Ie && !z.value && !!J.value;
          return p`
          <button type="button" data-metric=${H} data-band-focus=${H} class="metric" data-opening=${z.opening ?? m}
            style=${te({ "--measure-color": z.comfort })}
            data-opening-entity=${H.startsWith("opening:") ? P[0] : m}
           title=${me ? `${j} · Tendance ${Ai}` : j}
          data-variant=${J.kind}
           aria-label=${me ? `${j} · Tendance ${Ai}` : j} ?disabled=${c || !P.length}
           @click=${(rs) => P.length === 1 ? this.moreInfo(P[0], V) : this.panel.details("room", rs.currentTarget)}>
           <span class="metric-body" ?data-emphasis=${f.has(H)} aria-hidden="true">
             ${as ? p`<span class="value ambient-unavailable">Indisp.</span>` : ge(J, !1, "", Ie)}
             ${me ? rn(me) : m}
           </span>
           ${J.value && H === "show_temperature" ? this.graph("temperature") : J.value && H === "show_humidity" ? this.graph("humidity") : m}
        </button>`;
        }
      });
    }
    for (const z of o) {
      if (z === l && _) continue;
      const P = z === A && b, j = this.climateContents(z);
      if (j) {
        const { icon: F, name: Ge, width: Ae, targetWidth: qe } = j;
        if (P || !F && !Ge && !qe) continue;
        const Ie = Ae - j.nameWidth;
        u.push({
          key: "climate",
          width: Ae,
          minimum: F ? 44 : Math.max(44, qe || Ae),
          alternatives: F && Ge && qe ? [Ae, Ie] : void 0,
          priority: t.show_more === !1 ? 0 : 3,
          fallback: !0,
          render: (Ze) => this.shortcut(z, Ze, void 0, !1, !1, R.widths.get("climate") === Ie)
        });
        continue;
      }
      const U = z.readings.some((F) => F.inline && (F.kind === "setpoint" && (z.compactValue || z.compactRange) || F.kind === "equipment-temperature" && !F.automatic));
      if (P && !U) continue;
      const H = z.domain === "light" ? g !== m : P ? U : t.climate?.show_target_temperature !== !1 && de(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && de(t.climate.readings.current_temperature), V = z.domain === "climate" && z.readings.some((F) => F.inline && !F.automatic), ee = V || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      u.push({
        key: z.domain,
        minimum: P ? ee : 44,
        width: H ? z.domain === "climate" ? ee : 106 : 44,
        priority: z === l ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !P,
        render: (F) => this.shortcut(z, F && H || V, void 0, z !== r, P)
      });
    }
    if (_ && g !== m) {
      const z = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((P) => de(P) && (P.content || P.mode && P.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: z,
        width: z,
        priority: 7,
        render: () => g
      });
    }
    const M = e.metrics.some((z) => z.console), x = d.some((z) => z.commands.length || z.readings.length || !z.available && (z.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1)), C = !u.length && !d.length && !M;
    if (C && !this.image) return m;
    const E = l && !c ? this.panel.feedback(l.id).message : void 0;
    !C && t.show_more !== !1 && u.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${c}
         @click=${(z) => this.panel.details(d[0]?.id ?? "room", z.currentTarget)}>…</button>` });
    const q = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((P) => P.field.startsWith("opening:"))) {
        const P = ["title", ...ai(t, !_), "more", "console"], j = new Map(
          e.metrics.filter((V) => V.legacyGroup).map((V) => [V.field, V.legacyGroup])
        ), U = (V) => {
          if (V === "light" || V === "light-reading") return "lighting";
          const ee = V.startsWith("opening:") ? j.get(V) ?? "openings" : V.startsWith("show_") ? V.slice(5) : V, F = t.indicator_order;
          return oi(ee) && F?.includes("openings") && !F.includes(ee) ? "openings" : ee;
        }, H = (V) => {
          const ee = U(V), F = j.get(V) ?? V.slice(5);
          return P.indexOf(ee) * 3 + (ee !== "openings" || F === "doors" ? 0 : F === "windows" ? 1 : 2);
        };
        u.sort((V, ee) => H(V.key) - H(ee.key));
      }
      const z = this.image && t.band === "auto" && this.recommendation && Math.abs(n.height - this.recommendation.height) < 1 ? this.recommendation.side ? "side" : "bottom" : t.band;
      return Yi(n, z, u, !!this.image);
    };
    let R = q();
    if (b && A && !He(t.climate ?? {}).explicit && t.climate?.enabled !== !1 && !R.widths.has("climate") && t.show_more === !1 && !(l && R.widths.has(_ ? "title" : "light"))) {
      const z = u.findIndex((j) => j.key === "climate"), P = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${A.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${c}
          @click=${(j) => this.panel.details(A.id, j.currentTarget)}>Climat</button>`
      };
      z >= 0 ? u.splice(z, 1, P) : u.push(P), R = q();
    }
    const D = l && l !== r && !t.lighting?.tap_details && l.commands.some((z) => z.key === "on" || z.key === "off"), W = l && R.widths.has(_ ? "title" : "light") && (!D || !t.lighting?.disable_hold), Q = R.widths.has("climate") || R.widths.has("light-reading") || W;
    t.show_more === !1 && !Q && (M || x) && (u.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (z) => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${M ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${c}
          @click=${(P) => this.panel.details(M ? "room" : d[0]?.id ?? "room", P.currentTarget)}>
           ${z ? M ? "Détails" : "Réglages" : M ? "Infos" : "Régler"}
        </button>` }), R = q());
    const { side: ne, overlay: se, padding: he, blockPadding: Ve, size: ce } = R, rt = !this.image && t.band !== "side" && n.width >= 225 && Yi({ width: n.width, height: 104 }, t.band, u, !1).rows.length === 2, O = new Map(R.widths);
    for (const z of R.rows) {
      let P = (ne ? ce : n.width) - 2 * he - 3 * (z.length - 1) - z.reduce((j, U) => j + (U === "title" ? u.find((H) => H.key === U).preferred : R.widths.get(U)), 0);
      for (const j of ["show_temperature", "show_humidity"]) {
        if (!z.includes(j)) continue;
        const U = R.widths.get(j), H = Math.max(0, (h.get(j)?.() ?? 1 / 0) - U);
        H <= Math.max(0, P) && (f.add(j), R.widths.set(j, U + H), P -= H);
      }
    }
    const K = (z) => {
      const P = u.find((U) => U.key === z), j = R.widths.get(z);
      return p`<div class=${z === "title" ? "band-identity" : "cell"} data-band-group=${z}
        style=${te({ width: `${j}px` })}>${P.render(j === P.width)}</div>`;
    }, pe = p`<div class="room-summary">
      ${_ ? p`<strong>${_}</strong>` : m}
       ${e.metrics.map(({ description: z, ids: P, history: j }) => p`
        ${P.length === 1 ? m : p`<span>${z}</span>`}
        ${P.map((U) => it(U, p`
           <button type="button" ?disabled=${c} @click=${() => this.moreInfo(U, j)}>
            ${P.length === 1 ? z : U}
          </button>`))}`)}
    </div>`;
    return p`
      ${this.image ? p`<div class="art" style=${te({
      bottom: !ne && !se ? `${Fn}px` : void 0,
      right: ne ? `${_i(n.width)}px` : void 0
    })}>${bo(this.image, this.lights)}</div>` : m}
       ${R.rows.length ? p`<div class="band" ?data-side=${ne} ?data-overlay=${se} ?data-immersive=${!!this.image}
        ?data-two-rows=${rt}
        style=${te({
      "--lamp": e.iconColor,
      width: ne ? `${ce}px` : void 0,
      height: ne ? void 0 : `${ce}px`,
      padding: `${Ve}px ${he}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.renderBandHistory(R, n)}
        ${R.rows.map((z) => {
      const P = z.filter((j) => j !== "title");
      return p`<div class="band-row">
            ${z.includes("title") ? K("title") : m}
            ${P.length ? p`<div class="band-indicators">${xe(P, (j) => j, K)}</div>` : m}
          </div>`;
    })}
        <span class="sr-only" role="status">${E}</span>
       </div>` : m}
      ${this.panel.render(
      d,
      c,
      this.homeAssistant,
      n.width,
      n.height,
      e.title,
      (z, P, j, U) => {
        this.panel.activate(
          z,
          P,
          j,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          U
        );
      },
      pe,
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
    return wn("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${te({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : m}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : m}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${te({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : m}${e.area ? p`<small>${e.area}</small>` : m}
          </div>` : m}
          ${e?.metrics.map(({ field: s, variants: o, sizing: a }) => (a ?? o).map((r) => p`
            <div class="metric-body" data-probe-metric=${s}>${ge(r, !0)}</div>
            ${this.compact && (s === "show_temperature" || s === "show_humidity") ? p`<div class="metric-body" data-emphasis data-probe-metric=${s}>${ge(r, !0, "", !0)}</div>` : m}
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" style=${te({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + Y.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : m}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : m}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${te({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: o }) => {
      const a = e.metrics[s], r = a.variants[o];
      return p`
                   <li class="metric" data-metric=${a.field} data-variant=${r.kind} data-opening=${a.opening ?? m}
                      style=${te({ "--measure-color": a.comfort })}
                      data-opening-entity=${a.field.startsWith("opening:") ? a.ids[0] : m}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">${ge(r, !1, "", a.field === "show_temperature" || a.field === "show_humidity")}
                       ${a.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           ${rn(this.temperatureTrend.direction)}` : m}
                     </div>
                    <span class="sr-only">${a.description}</span>
                  </li>`;
    })}
            </ul>
          ` : m}
        </div>
      ` : m}
      ${!this.compact && n && this.controls ? p`
        <div class="equipment-slot" style=${te({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * Y.padding,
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
  static styles = [vi, _n, yo, Uo, ye`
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
      --noctis-intrinsic-height: ${fe(an)}px;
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
      gap: ${fe(Y.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${fe(Y.padding)}px;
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
      inset-inline: min(${fe(Y.padding)}px, 10cqw);
      inset-block-end: min(${fe(Y.padding)}px, 10cqh);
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
      line-height: ${fe(Y.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${fe(Y.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${fe(Y.gap)}px;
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
      block-size: ${fe(Y.metricHeight)}px;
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
  `, Co, Ko];
}
function $e(i) {
  return Object.entries(i).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function L(i) {
  return i.currentTarget.value;
}
class Qo extends ke {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = Hn(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.ownerDocument.addEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.addEventListener("pageshow", this.resumeTrend), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new pi(() => this.requestUpdate());
  resumeTrend = () => {
    this.ownerDocument.visibilityState !== "hidden" && this.trend.resume();
  };
  disconnectedCallback() {
    super.disconnectedCallback(), this.ownerDocument.removeEventListener("visibilitychange", this.resumeTrend), this.ownerDocument.defaultView?.removeEventListener("pageshow", this.resumeTrend), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && B(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      Kn(
        this.hass,
        le[0],
        t,
        I(this.hass?.areas, e.area),
        li(this.hass, e.area),
        n
      );
      const s = e.history;
      this.trend.sync(this.hass, n[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, ln(this, e);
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
  picker(e, t, n, s, o, a = !0, r, d) {
    const l = ($) => typeof r == "string" ? $ === r : r?.has($), c = Yt(this.hass, t, this.config?.area).filter(($) => !l($.id)), u = c.filter(($) => $.local && $.matching), h = typeof t != "string" && Bn(t, li(this.hass, this.config?.area)), f = typeof t != "string" && ci(t, I(this.hass?.areas, this.config?.area)), y = t === "light" || t === "climate", v = y ? at(this.hass, this.config?.area).filter(($) => $.startsWith(`${t}.`)) : t === "opening" ? Gn(this.hass, this.config?.area) : [], w = t === "opening" ? v : u.map(($) => $.id), k = y ? zt(this.hass, this.config?.area, t).filter(($) => !l($)) : f ? [f] : w.length === 1 ? w : [], _ = n ?? (a ? k : []), g = this.searches.get(e) ?? "", A = this.advanced.has(e), b = c.filter(($) => !_.includes($.id) && (A || $.matching) && $.label.toLowerCase().includes(g.toLowerCase()));
    return p`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !f && h ? p`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : m}
      ${n === void 0 && f ? p`<small>Référence définie dans Home Assistant.</small>` : m}
      ${n === void 0 && !f && a && (y ? v.length : w.length) > 1 ? p`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : m}
      ${d ? m : _.length ? _.map(($) => p`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${c.find((S) => S.id === $)?.label ?? $}</span>
        <button type="button" aria-label=${`Retirer ${$}`} @click=${() => o(_.filter((S) => S !== $))}>×</button>
      </div>`) : p`<small>Aucune sélection</small>`}
      ${c.length > 10 || g ? p`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${G(g)} @input=${($) => {
      this.searches.set(e, L($)), this.requestUpdate();
    }}>` : m}
      <select aria-label=${e} data-value="" @change=${($) => {
      const S = L($);
      b.some((M) => M.id === S) && (this.searches.delete(e), o(s ? [..._, S] : [S]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map(($) => p`<optgroup label=${$ ? "Dans la zone" : "Autres entités"}>
          ${b.filter((S) => S.local === $).slice(0, 100).map((S) => p`<option value=${S.id}>${S.label}</option>`)}
        </optgroup>`)}
      </select>
      ${b.length > 100 ? p`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : m}
      ${a && n !== void 0 ? p`<button type="button" @click=${() => o(void 0)}>Suivre la zone</button>` : m}
      ${c.some(($) => !$.matching) ? this.checkbox("Avancé : inclure les entités atypiques", A, ($) => {
      $ ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : m}
      ${d ?? m}
    </div>`;
  }
  category(e, t, n, s) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${G(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : m}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = Vn(this.hass, e), n = Ln(e), s = !n.length && !!e.openings, o = e.openings?.enabled ?? (!!e.openings || n.some((h) => vt(e, h) && B(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), a = (h) => this.changeConfig({ ...e, openings: { ...e.openings, items: h } }), r = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), d = Yt(this.hass, "opening", e.area), l = new Map(t.map((h) => [h.entity, h])), c = (h) => a(h?.map((f) => l.get(f) ?? { entity: f })), u = p`<strong>Ouvertures configurées</strong>${xe(t, ({ entity: h }) => h, (h, f) => {
      const { entity: y } = h, v = d.find((_) => _.id === y)?.label ?? y, w = (_) => a(t.map((g) => g === h ? { ...h, ..._ } : g)), k = (_) => {
        const g = [...t], A = f + _;
        A < 0 || A >= g.length || ([g[f], g[A]] = [g[A], g[f]], a(g.map((b) => ({ ...b, legacy_group: void 0 }))));
      };
      return p`<details class="opening-entry" data-entity=${y}>
        <summary>${v}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(_) => w({ type: L(_) })}>
              ${$e({ auto: "Automatique", ...Object.fromEntries(Object.entries(De).map(([_, g]) => [_, g.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? p`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([_, g]) => this.selector(
        g,
        { icon: {} },
        h[_],
        (A) => w({ [_]: typeof A == "string" ? A.trim() : void 0 }),
        () => p`<label>${g}<input .value=${G(h[_] ?? "")} placeholder="mdi:door"
                @change=${(A) => w({ [_]: L(A).trim() })}></label>`
      ))}
          ` : m}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(_) => w({ visibility: L(_) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${v}`} aria-disabled=${String(f === 0)} @click=${() => k(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${v}`} aria-disabled=${String(f === t.length - 1)} @click=${() => k(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${v}`} @click=${() => a(t.filter((_) => _ !== h))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return this.category("Ouvertures", o, (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } }), p`
      ${o ? p`<fieldset aria-label="Ouvertures">
        ${this.picker(
      "Ajouter une ouverture",
      "opening",
      s ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity),
      !0,
      c,
      s,
      r,
      t.length ? u : void 0
    )}
        ${n.length ? p`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
      const f = e.metrics?.[h.key], y = [...new Set(f?.entities)], w = vt(e, h) && B(f) && f?.opening_visibility !== "hidden" && f?.mode !== "console" && y.length > 0 && y.every((_) => !l.has(_)), k = () => {
        const _ = f?.opening_icon && st[f.opening_icon], g = y.map((x) => ({
          entity: x,
          type: "custom",
          icon: _ && _.closed || f?.icon?.trim() || h.inactiveIcon,
          open_icon: _ && _.open || f?.icon?.trim() || h.icon,
          visibility: f?.opening_visibility === "open" ? "open" : "always",
          legacy_group: h.key
        })), A = { ...e.metrics };
        delete A[h.key];
        const b = ai(e), $ = (x) => {
          const C = x.legacy_group, E = !C || e.indicator_order?.includes("openings") && !e.indicator_order.includes(C);
          return b.indexOf(E ? "openings" : C) * 3 + (C === "doors" ? 0 : C === "windows" ? 1 : 2);
        }, S = [...t, ...g].sort((x, C) => $(x) - $(C)), M = {
          ...e,
          [h.field]: void 0,
          metrics: A,
          openings: { ...e.openings, items: S }
        };
        delete M[h.field], this.changeConfig(M);
      };
      return p`${this.renderMetric(e, h)}
              ${w ? p`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${k}>Séparer : ${h.label}</button>` : m}`;
    })}
        </fieldset></details>` : m}
      </fieldset>` : m}
    `);
  }
  renderMetric(e, t) {
    const { key: n, label: s, field: o } = t, a = e.metrics?.[n], r = vt(e, t) && B(a) && a?.opening_visibility !== "hidden", d = a?.mode ?? "icon";
    return this.category(s, r, (l) => {
      const c = { ...a };
      l && (delete c.visible, c.mode === "hidden" && delete c.mode, c.opening_visibility === "hidden" && delete c.opening_visibility), this.changeConfig({ ...e, [o]: l, ...l && a ? { metrics: { ...e.metrics, [n]: c } } : {} });
    }, p`${r ? p`<fieldset aria-label=${s}>
      ${this.picker(s, t, a?.entities, !0, (l) => this.changeMetric(n, "entities", l))}
      <label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(l) => n === "presence" ? this.changeMetric(n, "active_only", L(l) === "open") : this.changeMetric(n, "opening_visibility", L(l))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${d !== "value" ? p`<details><summary>Avancé</summary><fieldset>
             ${n === "doors" || n === "windows" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(l) => {
      this.changeMetric(n, "opening_icon", L(l) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(st).map(([l, c]) => p`<option value=${l}>${c.label}</option>`)}
                 </select>
               </label>` : m}
        ${a?.opening_icon ? m : this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (l) => this.changeMetric(n, "icon", typeof l == "string" && l.trim() || void 0),
      () => p`<label>Icône personnalisée<input .value=${G(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(l) => this.changeMetric(n, "icon", L(l).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : m}
    </fieldset>` : m}`);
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
      <label><input type="checkbox" .checked=${G(t)}
          @change=${(s) => n(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [le[0], le[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
    for (const [g, A] of Object.entries(this.hass?.entities ?? {})) {
      if (!g.startsWith("sensor.") || !A?.device_id || A.hidden || A.entity_category) continue;
      const b = I(this.hass?.states, g);
      (!b || !b.attributes.device_class && ["unknown", "unavailable"].includes(b.state)) && a.add(A.device_id);
    }
    const r = t.map((g) => Yt(this.hass, g, e.area).filter((A) => {
      const b = I(this.hass?.entities, A.id);
      if (!A.matching || b?.hidden || b?.entity_category) return !1;
      const $ = b?.device_id, S = I(this.hass?.devices, $);
      return $ && S && o.set($, S.name_by_user || S.name || $), !0;
    })), d = r.map((g) => g.filter((A) => !s || I(this.hass?.entities, A.id)?.device_id === s)), l = (g) => {
      const A = { ...e.metrics }, b = { ...e, metrics: A, ambient_device: g || void 0 };
      if (g) for (const [$, S] of t.entries()) {
        const M = r[$].filter((C) => I(this.hass?.entities, C.id)?.device_id === g).map((C) => C.id), x = A[S.key];
        A[S.key] = { ...x, entities: M.length === 1 && !a.has(g) ? M : [] }, b[S.field] = M.length > 0, M.length && !B(x) && (A[S.key] = { ...A[S.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(b);
    }, c = (g) => e[`show_${g}`] !== !1 && B(e.metrics?.[g]), u = e.history ?? {}, h = (g) => this.changeConfig({ ...e, history: { ...u, ...g } }), f = t.filter(({ key: g }) => c(g) && e.metrics?.[g]?.mode !== "console"), y = u.style && u.style !== "off" && f.some(({ key: g }) => u[g] !== !1), v = u.profile ?? "custom", w = {
      chambre: "bedroom",
      salon: "living",
      "salon-rustique": "living",
      bureau: "office",
      repas: "dining",
      cuisine: "kitchen",
      bains: "bathroom"
    }, k = e.background?.cozy && w[e.background.cozy], _ = (g, A) => {
      const [b, $] = yt(u, g);
      return p`${["min", "max"].map((S, M) => p`<label>${A} · ${M ? "maximum" : "minimum"} (${g === "temperature" ? "°C" : "%"})
        <input type="number" step="any" .value=${G(String(M ? $ : b))}
          @change=${(x) => {
        const C = x.target, E = C.valueAsNumber;
        if (!Number.isFinite(E) || (M ? E <= b : E >= $) || g === "humidity" && (E < 0 || E > 100)) {
          C.value = String(M ? $ : b), C.setCustomValidity("Le minimum doit être inférieur au maximum. Humidité : 0 à 100 %."), C.reportValidity(), C.setCustomValidity("");
          return;
        }
        h({ [`${g}_${S}`]: E });
      }}></label>`)}`;
    };
    return this.category("Ambiance intérieure", n, (g) => this.changeConfig({ ...e, ambient_enabled: g }), p`
      <fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(g) => l(L(g))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !o.has(s) ? p`<option value=${s}>Appareil indisponible</option>` : m}
          ${Array.from(o, ([g, A]) => p`<option value=${g}>${A}</option>`)}
        </select></label>
        ${t.map(({ key: g, field: A, label: b }, $) => {
      const S = e.metrics?.[g], M = S?.entities, x = d[$], C = M?.[0];
      return s && !x.length && !C ? m : p`${this.checkbox(`Afficher ${$ ? "l’humidité" : "la température"}`, c(g), (E) => {
        const q = { ...S };
        E && (delete q.visible, q.mode === "hidden" && delete q.mode), this.changeConfig({ ...e, [A]: E, ...S ? { metrics: { ...e.metrics, [g]: q } } : {} });
      })}
          ${c(g) && !(s && x.length === 1 && C === x[0].id) ? p`<label>${b}<select aria-label=${b} data-value=${C ?? (M || s ? "-" : "")}
            @change=${(E) => {
        const q = L(E);
        this.changeMetric(g, "entities", q === "-" ? [] : q ? [q] : void 0);
      }}>
            ${s ? m : p`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${C && !x.some((E) => E.id === C) ? p`<option value=${C}>${C} · à vérifier</option>` : m}
            ${x.map((E) => p`<option value=${E.id}>${E.local ? "Zone · " : ""}${E.label}</option>`)}
          </select></label>
          ${!C && s && a.has(s) ? p`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !C && (s ? x.length > 1 : !M && x.filter((E) => E.local).length > 1 && !ci(t[$], I(this.hass?.areas, e.area))) ? p`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : m}` : m}`;
    })}
        ${f.some((g) => g.key === "temperature") ? p`
          ${this.checkbox(
      "Afficher la tendance thermique",
      (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
      (g) => this.changeMetric("temperature", "show_trend", g)
    )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? p`<small role="status">${this.trend.reason}</small>` : m}` : m}
        ${f.length ? p`<label>Historique graphique<select data-value=${u.style ?? "off"}
          @change=${(g) => h({ style: L(g) })}>${$e(An)}</select></label>
          ${u.style && u.style !== "off" ? p`
            ${f.map(({ key: g, label: A }) => p`<div class="history-option">
              ${this.checkbox(`Historique · ${A}`, u[g] !== !1, (b) => h({ [g]: b }))}
              ${u[g] !== !1 && u.coloring !== "comfort" ? p`<input type="color" aria-label=${`Couleur · ${A}`} .value=${u[`${g}_color`] ?? Sn[g]}
                @input=${(b) => h({ [`${g}_color`]: L(b) })}>` : m}</div>`)}
          ` : m}
          ${y && zn(u.style) ? p`
            <label>Largeur<select aria-label="Largeur" data-value=${u.width ?? "card"}
              @change=${(g) => h({ width: L(g) })}>${$e(Mn)}</select></label>
            <label>Disposition<select aria-label="Disposition" data-value=${u.layout ?? "overlay"}
              @change=${(g) => h({ layout: L(g) })}>${$e(Cn)}</select></label>
            ${this.checkbox("Différencier les courbes", !!u.differentiate, (g) => h({ differentiate: g }))}
          ` : m}
          ${y ? p`<label>Coloration<select data-value=${u.coloring ?? "fixed"}
            @change=${(g) => h({ coloring: L(g) })}>
            <option value="fixed">Couleurs personnalisées fixes</option><option value="comfort">Selon le confort de la pièce</option>
          </select></label>` : m}
          ${this.checkbox("Colorer également les valeurs actuelles", !!u.color_values, (g) => h({ color_values: g }))}
          ${u.color_values || y && u.coloring === "comfort" ? p`
            <label>Profil de confort<select data-value=${v} @change=${(g) => h({ profile: L(g) })}>
              ${Object.entries(kt).map(([g, [A]]) => p`<option value=${g}>${A}</option>`)}
            </select></label>
            <small>Repères indicatifs : ${yt(u, "temperature").join(" à ")} °C · ${yt(u, "humidity").join(" à ")} %. Sans effet sur les consignes.</small>
            ${!u.profile && k ? p`<small>Suggestion d’après l’illustration : ${kt[k][0]}.</small>` : m}
            ${v === "custom" ? p`<details><summary>Personnaliser les seuils</summary><fieldset>
              ${f.filter(({ key: g }) => u.color_values || u[g] !== !1).map(({ key: g, label: A }) => _(g, A))}
            </fieldset></details>` : m}` : m}
          ${y ? p`
            <label>Période<select data-value=${u.period ?? 6} @change=${(g) => h({ period: Number(L(g)) })}>
              ${[3, 6, 12, 24].map((g) => p`<option value=${g}>${g} h</option>`)}</select></label>
            <label>Opacité · ${u.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(u.opacity ?? 42)}
              @input=${(g) => h({ opacity: Number(L(g)) })}></label>` : m}` : m}
      </fieldset>`);
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], o = !!s && s.enabled !== !1, a = s?.information ?? o, r = e.lighting ?? {}, d = e.climate ?? {}, l = He(d), c = (x) => {
      const C = { enabled: o, information: a, ...s, ...x };
      !n && !s && (C.auto_entity = !0);
      for (const E of Object.keys(C)) C[E] === void 0 && delete C[E];
      this.changeConfig({ ...e, [t]: C });
    }, u = zt(this.hass, e.area, "climate"), h = d.entity ?? (d.auto_entity && u.length === 1 ? u[0] : void 0), f = I(this.hass?.states, h), { modes: y, single: v, range: w, on: k, off: _ } = ts(f), g = v || w, A = {
      band_icon: a && l.band_icon,
      band_name: a && l.band_name,
      band_targets: a && l.band_targets
    }, b = (x) => {
      const C = { ...A, ...x };
      c({ ...C, display: void 0, information: !0 });
    }, $ = ki(this.hass, e.area, r).map(({ id: x }) => es(I(this.hass?.states, x))), S = n ? p`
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
      d.entity ? [d.entity] : d.auto_entity ? void 0 : [],
      !1,
      (x) => c({ entity: x?.[0], auto_entity: x === void 0 })
    ), M = o || a;
    return this.category(
      n ? "Éclairage" : "Chauffage et climatisation",
      M,
      (x) => c({ information: x, enabled: !1, ...!n && x && l.explicit && !l.band_icon && !l.band_name && !l.band_targets ? { band_icon: !0 } : {} }),
      p`
      <fieldset>
        ${S}
        ${n ? p`<label>Affichage<select data-value=${a ? r.display ?? "both" : "hidden"}
          @change=${(x) => c({
        information: L(x) !== "hidden",
        display: L(x) === "hidden" ? r.display : L(x)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : p`
          ${this.checkbox("Afficher l’icône du mode", A.band_icon, (x) => b({ band_icon: x }))}
          ${this.checkbox("Afficher le nom du mode", A.band_name, (x) => b({ band_name: x }))}
          ${g || A.band_targets || !f ? this.checkbox(
        "Afficher les consignes",
        A.band_targets,
        (x) => b({ band_targets: x })
      ) : m}
          ${A.band_icon || A.band_name || A.band_targets ? this.checkbox(
        "Masquer lorsque l’équipement est arrêté",
        !!d.hide_icon_when_off,
        (x) => b({ hide_icon_when_off: x })
      ) : m}`}
        ${this.checkbox("Commandes", o, (x) => c({ enabled: x }))}
        ${o ? n ? p`
          ${Object.entries(In).map(([x, C]) => {
        const E = x;
        return E === "show_power" || $.some((q) => q?.[E]) ? this.checkbox(
          C,
          r[E] !== !1,
          (q) => c({ [E]: q })
        ) : m;
      })}
          ${r.show_power !== !1 && (r.global_entity || a && $.length === 1) ? p`
            <label>Appui<select data-value=${r.tap_details ? "details" : "toggle"}
              @change=${(x) => c({ tap_details: L(x) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${r.tap_details ? m : this.checkbox(
        "Appui long : ouvrir les réglages",
        !r.disable_hold,
        (x) => c({ disable_hold: !x })
      )}` : m}
        ` : h ? p`
          ${Object.entries(Rn).map(([x, C]) => {
        const E = x;
        return E === "show_setpoint" && g || E === "show_turn_on" && k || E === "show_turn_off" && (_ || y?.includes("off")) ? this.checkbox(C, d[E] !== !1, (q) => c({ [E]: q })) : m;
      })}
          ${y?.some((x) => Object.hasOwn(Oe, x)) ? p`<strong>Modes proposés</strong>` : m}
          ${Object.entries(Oe).filter(([x]) => y?.includes(x)).map(([x, C]) => this.checkbox(
        C,
        d.modes?.[x] !== !1,
        (E) => c({ modes: { ...d.modes, [x]: E } })
      ))}
        ` : m : m}
        ${a ? p`
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(n ? ue : ve).map(([x, { label: C }]) => {
        if (n && x !== "power" && !$.some((D) => D?.[`show_${x}`]) || !n && (x === "target_temperature" && !g || !h || x === "current_temperature" && f?.attributes.current_temperature === void 0)) return m;
        const E = s?.readings ?? {}, q = I(E, x), R = (D) => c({ readings: { ...E, [x]: { ...q, ...D } } });
        return !n && (d.display || l.explicit) && x !== "current_temperature" ? m : p`${this.checkbox(C, B(q), (D) => R({ visible: D, mode: q?.mode === "hidden" ? void 0 : q?.mode }))}
                ${B(q) ? p`<label>Icône · ${C}
                  <input .value=${G(q?.icon ?? "")} placeholder="Par défaut"
                    @change=${(D) => R({ icon: L(D).trim() })}></label>` : m}`;
      })}
          </fieldset></details>
        ` : m}
      </fieldset>`
    );
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), o = n[s], a = e.scene ? ni(e.scene) : e.url, r = (l) => t({
      ...e,
      zones: n.map((c, u) => u === s ? { ...c, ...l } : c)
    }), d = (l, c, u) => this.picker(l, "zone", c ? [c] : [], !1, (h) => {
      h?.[0] && u(h[0]);
    }, !1);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? it(n.length, d("Nouvelle source", void 0, (l) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: l, x: 50, y: 50, extent: 70, dynamic: l.startsWith("light.") }] });
    })) : m}
        ${o ? p`
          <label>Zone active<select data-value=${s} @change=${(l) => {
      this.zoneIndex = Number(L(l)), this.requestUpdate();
    }}>${n.map((l, c) => p`<option value=${c}>${c + 1} · ${l.entity}</option>`)}</select></label>
          ${d("Entité de la zone", o.entity, (l) => r({ entity: l }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(l) => {
      if (!l.detail) return;
      const c = l.currentTarget.getBoundingClientRect(), u = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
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
              @change=${(l) => r({ color: L(l) })}></label>`}
          ${["mask", "layer"].map((l) => p`<label>${l === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${G(o[l] ?? "")}
              @change=${(c) => {
      const u = c.target;
      u.setCustomValidity(!u.value || St(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && r({ mask: void 0, layer: void 0, [l]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((l, c) => c !== s) })}>
            Supprimer cette zone</button>` : m}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (a, r = !1) => {
      const d = { ...e };
      r && (d.mode = a ? "immersive" : "standard");
      const l = { ...t };
      delete l.url, delete l.scene, delete l.cozy, r && t.cozy !== a?.cozy && delete l.sources, a || l.zones?.length ? d.background = { ...l, ...a } : delete d.background, this.changeConfig(d);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, o = t.cozy;
    return p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !o)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(Pe).map((a) => p`
            <button type="button" aria-pressed=${String(o === a)}
              @click=${() => n({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${At(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : Xe[a][0]}
            </button>`) : m}
        </div>
        ${o ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Pe[o].map((a, r) => {
      if (ti(o, r) === "binary_sensor") return m;
      const d = t.sources?.[r] || void 0, l = ti(o, r), c = (h) => typeof h == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(h) && h.startsWith(`${l}.`), u = (h) => {
        const f = Pe[o].map((y, v) => t.sources?.[v] ?? "");
        f[r] = c(h) ? h : "", n({ ...t, sources: f });
      };
      return it(`${o}-${r}`, this.picker(
        a,
        l,
        d ? [d] : [],
        !1,
        (h) => u(h?.[0]),
        !1
      ));
    })}` : m}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(Xe).map((a) => p`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => n({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${ni(a)}
                  @error=${(r) => {
      r.target.hidden = !0;
    }}>${Xe[a][0]}
              </button>`) : m}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : m}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${G(t.url ?? "")}
            @input=${(a) => {
      const r = a.target;
      r.setCustomValidity(!r.value || On(r.value) ? "" : "Chemin local ou URL HTTPS attendu.");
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
    ].map(([a, r, d]) => p`
          <label>${r} · ${t[a] ?? d} %
            <input type="range" min=${a === "zoom" ? 100 : 0} max=${a === "zoom" ? 300 : 100}
              .value=${String(t[a] ?? d)}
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
    const t = !e.room_icon && Le(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !mt(this.hass?.areas, e.area)), n = [...new Set(ai(e, t).map((o) => oi(o) ? "openings" : o))], s = (o, a) => {
      if (a < 0 || a >= n.length || n[a] === o) return;
      const r = n.filter((d) => d !== o);
      r.splice(a, 0, o), this.changeConfig({ ...e, indicator_order: r });
    };
    return p`<ol class="indicator-order">
          ${xe(n, (o) => o, (o, a) => p`
            <li @dragover=${(r) => {
      this.draggedGroup && r.preventDefault();
    }}
                @drop=${(r) => {
      this.draggedGroup && (r.preventDefault(), oi(this.draggedGroup) || s(this.draggedGroup, a), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${je[o]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(r) => {
      this.draggedGroup = o, r.dataTransfer?.setData("text/plain", je[o]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${je[o]}`} aria-disabled=${String(a === 0)}
                @click=${() => s(o, a - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${je[o]}`} aria-disabled=${String(a === n.length - 1)}
                @click=${() => s(o, a + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return m;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((c) => {
      const u = mt(t, c);
      return u ? [{ id: c, name: u }] : [];
    }).sort((c, u) => c.name.localeCompare(u.name)), s = e.area && !mt(t, e.area), { manual: o, ...a } = Nn, r = e.background, d = r?.sources?.[4], l = (c) => {
      const u = Pe["salon-rustique"].map((h, f) => f === 4 ? c : r?.sources?.[f] ?? "");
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
                @change=${(c) => this.changeText("area", L(c))}>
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
      (h) => this.changeConfig({ ...e, [c]: h })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Le(e)} @change=${(c) => this.changeConfig({
      ...e,
      room_icon: L(c)
    })}>${$e(Dn)}</select>
        </label>
        ${Le(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (c) => this.changeText("area_icon", typeof c == "string" ? c.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${G(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(c) => this.changeText("area_icon", L(c).trim())}>
          </label>`
    ) : m}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${G(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(c) => this.changeText("name", c.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${G(String(e.title_size ?? 24))}
              @change=${(c) => {
      const u = c.target;
      u.value && u.reportValidity() && this.changeConfig({ ...e, title_size: u.valueAsNumber });
    }}>
          </label>
        ` : m}

        ${!e.mode && !e.band && Ce(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? ri}
          @change=${(c) => this.changeConfig({
      ...e,
      presentation: L(c)
    })}>
          ${$e(a)}
          ${e.presentation === "manual" ? p`<option value="manual">${o}</option>` : m}
        </select>` : m}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${Ce(e)} @change=${(c) => {
      const u = L(c), h = e.background;
      this.changeConfig(u === "immersive" && !h?.cozy && !h?.url && !h?.scene ? { ...e, mode: u, background: { ...h, cozy: "salon" } } : { ...e, mode: u });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(c) => this.changeConfig({
      ...e,
      band: L(c)
    })}>${$e(Pn)}</select>
        </label>
        ${Ce(e) === "standard" ? p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(c) => this.changeConfig({
      ...e,
      illumination: L(c)
    })}>${$e(jn)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? p`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${G(String(e.illumination_intensity ?? 70))}
              @input=${(c) => this.changeConfig({
      ...e,
      illumination_intensity: c.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : m}
        ` : m}
        ${Le(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (c) => this.changeConfig({ ...e, color_icon: c })
    ) : m}
        ${Ce(e) === "immersive" ? this.gallery(e) : m}
        </fieldset></details>
        <details><summary>Équipements et informations</summary><fieldset>
          ${this.equipment(e, "lighting")}
          ${this.ambient(e)}
          ${this.renderOpenings(e)}
          ${this.equipment(e, "climate")}
          ${this.renderMetric(e, le[2])}
          ${Ce(e) === "immersive" && r?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!d || this.advanced.has("fire"), (c) => {
      c ? this.advanced.add("fire") : (this.advanced.delete("fire"), l("")), this.requestUpdate();
    }, p`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      d ? [d] : [],
      !1,
      (c) => l(c?.[0] ?? ""),
      !1
    )}</fieldset>`) : m}
        </fieldset></details>
        <details><summary>Réglages avancés</summary><fieldset>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (c) => this.changeConfig({ ...e, show_more: c }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          ${e.ambient_enabled !== !1 ? [le[0], le[1]].map(({ field: c, key: u, label: h }) => {
      const f = e.metrics?.[u];
      if (e[c] === !1 || !B(f)) return m;
      const y = f?.mode === "icon" || !f?.mode && u === "humidity";
      return p`<strong>${h}</strong>
              ${u === "temperature" ? this.precisionSelection(f?.precision) : m}
              ${this.checkbox(`Icône · ${h}`, y, (v) => this.changeMetric(u, "mode", v ? "icon" : "value"))}
              ${y ? this.selector(
        `Icône personnalisée · ${h}`,
        { icon: {} },
        f?.icon,
        (v) => this.changeMetric(u, "icon", typeof v == "string" ? v : void 0),
        () => p`<label>Icône personnalisée · ${h}<input .value=${G(f?.icon ?? "")}
                  @change=${(v) => this.changeMetric(u, "icon", L(v))}></label>`
      ) : m}`;
    }) : m}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [vi, ye`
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
customElements.get(si) || customElements.define(si, Qo);
customElements.get(nt) || customElements.define(nt, Xo);
customElements.get(Qt) || customElements.define(Qt, Ys);
customElements.get(Fe) || customElements.define(Fe, js);
const Tt = window.customCards ??= [];
Tt.some(({ type: i }) => i === nt) || Tt.push({
  type: nt,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
Tt.some(({ type: i }) => i === Fe) || Tt.push({
  type: Fe,
  name: "Noctis Buanderie",
  description: "État et temps restant du lave-linge et du sèche-linge.",
  preview: !0
});
