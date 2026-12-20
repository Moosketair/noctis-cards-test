function H(i) {
  return i !== null && typeof i == "object" && !Array.isArray(i);
}
function O(i, e) {
  return e && i && Object.hasOwn(i, e) ? i[e] : void 0;
}
function tt(i, e) {
  const t = O(i, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function un(i, e) {
  i.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const zi = { off: "Désactivé", wave: "Onde diffuse", relief: "Relief lumineux", mini: "Mini-courbes" }, Ei = { temperature: "#ffb54d", humidity: "#54baff" };
function hn(i) {
  if (i !== void 0 && (!H(i) || i.style !== void 0 && (typeof i.style != "string" || !Object.hasOwn(zi, i.style)) || i.period !== void 0 && ![3, 6, 12, 24].some((e) => e === i.period) || i.opacity !== void 0 && (typeof i.opacity != "number" || !Number.isFinite(i.opacity) || i.opacity < 0 || i.opacity > 100) || [i.temperature, i.humidity].some((e) => e !== void 0 && typeof e != "boolean") || [i.temperature_color, i.humidity_color].some((e) => e !== void 0 && (typeof e != "string" || !/^#[a-f\d]{6}$/i.test(e)))))
    throw new Error("Historique graphique invalide.");
}
function pn(i, e, t, n, s) {
  const o = n * 36e5, a = t - o, c = [];
  let d = [], r = -1 / 0;
  for (const b of i) {
    if (!H(b) || typeof b.lu != "number" || !Number.isFinite(b.lu)) return "";
    const v = b.lu * 1e3;
    if (v <= r || v > t + 1) return "";
    r = v;
    const _ = typeof b.s == "string" && b.s.trim() ? Number(b.s) : NaN;
    if (!Number.isFinite(_) || !H(b.a) || b.a.unit_of_measurement !== e) {
      d = [];
      continue;
    }
    d.length || c.push(d), v <= a && (d.length = 0), d.push([Math.max(a, v), _]);
  }
  d.length && d.at(-1)[1] === s && r < t && d.push([t, s]);
  const l = c.filter((b) => b.length > 1).slice(-48);
  if (!l.length) return "";
  let u = 1 / 0, h = -1 / 0;
  for (const b of l) for (const [, v] of b)
    u = Math.min(u, v), h = Math.max(h, v);
  const y = Math.max(h - u, e === "%" ? 10 : e === "°F" ? 3.6 : 2), p = Math.floor(144 / l.length);
  return l.map((b) => {
    const v = Math.min(b.length, p), _ = Array.from({ length: v }, (C, $) => {
      const [f, S] = b[Math.round($ * (b.length - 1) / (v - 1))], A = Math.round((f - a) / o * 1e4) / 10, M = Math.round(500 - (S - (u + h) / 2) / y * 680) / 10;
      return { x: A, y: M };
    }), x = (C) => {
      const $ = _[C], f = _[C + 1];
      return $ && f && $.x < f.x ? (f.y - $.y) / (f.x - $.x) : 0;
    }, k = (C) => {
      const $ = x(C - 1), f = x(C);
      return $ * f > 0 ? Math.sign($) * Math.min(Math.abs($), Math.abs(f)) : 0;
    };
    return _.map(({ x: C, y: $ }, f) => {
      if (!f) return `M${C} ${$}`;
      const S = _[f - 1], A = (C - S.x) / 3;
      return `C${(S.x + A).toFixed(2)} ${(S.y + A * k(f - 1)).toFixed(2)} ${(C - A).toFixed(2)} ${($ - A * k(f)).toFixed(2)} ${C} ${$}`;
    }).join("");
  }).join("");
}
const it = globalThis, jt = it.ShadowRoot && (it.ShadyCSS === void 0 || it.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Lt = /* @__PURE__ */ Symbol(), Xt = /* @__PURE__ */ new WeakMap();
let Ti = class {
  constructor(e, t, n) {
    if (this._$cssResult$ = !0, n !== Lt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (jt && e === void 0) {
      const n = t !== void 0 && t.length === 1;
      n && (e = Xt.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && Xt.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const re = (i) => new Ti(typeof i == "string" ? i : i + "", void 0, Lt), fe = (i, ...e) => {
  const t = i.length === 1 ? i[0] : e.reduce((n, s, o) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + i[o + 1], i[0]);
  return new Ti(t, i, Lt);
}, mn = (i, e) => {
  if (jt) i.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const n = document.createElement("style"), s = it.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = t.cssText, i.appendChild(n);
  }
}, Qt = jt ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const n of e.cssRules) t += n.cssText;
  return re(t);
})(i) : i;
const { is: gn, defineProperty: fn, getOwnPropertyDescriptor: bn, getOwnPropertyNames: yn, getOwnPropertySymbols: vn, getPrototypeOf: $n } = Object, ut = globalThis, ei = ut.trustedTypes, wn = ei ? ei.emptyScript : "", _n = ut.reactiveElementPolyfillSupport, je = (i, e) => i, At = { toAttribute(i, e) {
  switch (e) {
    case Boolean:
      i = i ? wn : null;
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
} }, Oi = (i, e) => !gn(i, e), ti = { attribute: !0, type: String, converter: At, reflect: !1, useDefault: !1, hasChanged: Oi };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), ut.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let Ce = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ti) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, n, t);
      s !== void 0 && fn(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, n) {
    const { get: s, set: o } = bn(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: s, set(a) {
      const c = s?.call(this);
      o?.call(this, a), this.requestUpdate(e, c, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ti;
  }
  static _$Ei() {
    if (this.hasOwnProperty(je("elementProperties"))) return;
    const e = $n(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(je("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(je("properties"))) {
      const t = this.properties, n = [...yn(t), ...vn(t)];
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
      for (const s of n) t.unshift(Qt(s));
    } else e !== void 0 && t.push(Qt(e));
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
    return mn(e, this.constructor.elementStyles), e;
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
      const o = (n.converter?.toAttribute !== void 0 ? n.converter : At).toAttribute(t, n.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const n = this.constructor, s = n._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = n.getPropertyOptions(s), a = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : At;
      this._$Em = s;
      const c = a.fromAttribute(t, o.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, n, s = !1, o) {
    if (e !== void 0) {
      const a = this.constructor;
      if (s === !1 && (o = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? Oi)(o, t) || n.useDefault && n.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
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
        const { wrapped: a } = o, c = this[s];
        a !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, o, c);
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
Ce.elementStyles = [], Ce.shadowRootOptions = { mode: "open" }, Ce[je("elementProperties")] = /* @__PURE__ */ new Map(), Ce[je("finalized")] = /* @__PURE__ */ new Map(), _n?.({ ReactiveElement: Ce }), (ut.reactiveElementVersions ??= []).push("2.1.2");
const Dt = globalThis, ii = (i) => i, st = Dt.trustedTypes, ni = st ? st.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Ii = "$lit$", me = `lit$${Math.random().toFixed(9).slice(2)}$`, qi = "?" + me, xn = `<${qi}>`, _e = document, De = () => _e.createComment(""), Ue = (i) => i === null || typeof i != "object" && typeof i != "function", Ut = Array.isArray, kn = (i) => Ut(i) || typeof i?.[Symbol.iterator] == "function", vt = `[ 	
\f\r]`, Ne = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, si = /-->/g, oi = />/g, be = RegExp(`>|${vt}(?:([^\\s"'>=/]+)(${vt}*=${vt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ai = /'/g, ri = /"/g, Ri = /^(?:script|style|textarea|title)$/i, An = (i) => (e, ...t) => ({ _$litType$: i, strings: e, values: t }), m = An(1), J = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), li = /* @__PURE__ */ new WeakMap(), $e = _e.createTreeWalker(_e, 129);
function Pi(i, e) {
  if (!Ut(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ni !== void 0 ? ni.createHTML(e) : e;
}
const Sn = (i, e) => {
  const t = i.length - 1, n = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Ne;
  for (let c = 0; c < t; c++) {
    const d = i[c];
    let r, l, u = -1, h = 0;
    for (; h < d.length && (a.lastIndex = h, l = a.exec(d), l !== null); ) h = a.lastIndex, a === Ne ? l[1] === "!--" ? a = si : l[1] !== void 0 ? a = oi : l[2] !== void 0 ? (Ri.test(l[2]) && (s = RegExp("</" + l[2], "g")), a = be) : l[3] !== void 0 && (a = be) : a === be ? l[0] === ">" ? (a = s ?? Ne, u = -1) : l[1] === void 0 ? u = -2 : (u = a.lastIndex - l[2].length, r = l[1], a = l[3] === void 0 ? be : l[3] === '"' ? ri : ai) : a === ri || a === ai ? a = be : a === si || a === oi ? a = Ne : (a = be, s = void 0);
    const y = a === be && i[c + 1].startsWith("/>") ? " " : "";
    o += a === Ne ? d + xn : u >= 0 ? (n.push(r), d.slice(0, u) + Ii + d.slice(u) + me + y) : d + me + (u === -2 ? c : y);
  }
  return [Pi(i, o + (i[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Be {
  constructor({ strings: e, _$litType$: t }, n) {
    let s;
    this.parts = [];
    let o = 0, a = 0;
    const c = e.length - 1, d = this.parts, [r, l] = Sn(e, t);
    if (this.el = Be.createElement(r, n), $e.currentNode = this.el.content, t === 2 || t === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = $e.nextNode()) !== null && d.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(Ii)) {
          const h = l[a++], y = s.getAttribute(u).split(me), p = /([.?@])?(.*)/.exec(h);
          d.push({ type: 1, index: o, name: p[2], strings: y, ctor: p[1] === "." ? Mn : p[1] === "?" ? zn : p[1] === "@" ? En : ht }), s.removeAttribute(u);
        } else u.startsWith(me) && (d.push({ type: 6, index: o }), s.removeAttribute(u));
        if (Ri.test(s.tagName)) {
          const u = s.textContent.split(me), h = u.length - 1;
          if (h > 0) {
            s.textContent = st ? st.emptyScript : "";
            for (let y = 0; y < h; y++) s.append(u[y], De()), $e.nextNode(), d.push({ type: 2, index: ++o });
            s.append(u[h], De());
          }
        }
      } else if (s.nodeType === 8) if (s.data === qi) d.push({ type: 2, index: o });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(me, u + 1)) !== -1; ) d.push({ type: 7, index: o }), u += me.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const n = _e.createElement("template");
    return n.innerHTML = e, n;
  }
}
function qe(i, e, t = i, n) {
  if (e === J) return e;
  let s = n !== void 0 ? t._$Co?.[n] : t._$Cl;
  const o = Ue(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(i), s._$AT(i, t, n)), n !== void 0 ? (t._$Co ??= [])[n] = s : t._$Cl = s), s !== void 0 && (e = qe(i, s._$AS(i, e.values), s, n)), e;
}
class Cn {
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
    const { el: { content: t }, parts: n } = this._$AD, s = (e?.creationScope ?? _e).importNode(t, !0);
    $e.currentNode = s;
    let o = $e.nextNode(), a = 0, c = 0, d = n[0];
    for (; d !== void 0; ) {
      if (a === d.index) {
        let r;
        d.type === 2 ? r = new Pe(o, o.nextSibling, this, e) : d.type === 1 ? r = new d.ctor(o, d.name, d.strings, this, e) : d.type === 6 && (r = new Tn(o, this, e)), this._$AV.push(r), d = n[++c];
      }
      a !== d?.index && (o = $e.nextNode(), a++);
    }
    return $e.currentNode = _e, s;
  }
  p(e) {
    let t = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, t), t += n.strings.length - 2) : n._$AI(e[t])), t++;
  }
}
class Pe {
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
    e = qe(this, e, t), Ue(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== J && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : kn(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && Ue(this._$AH) ? this._$AA.nextSibling.data = e : this.T(_e.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Be.createElement(Pi(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const o = new Cn(s, this), a = o.u(this.options);
      o.p(t), this.T(a), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = li.get(e.strings);
    return t === void 0 && li.set(e.strings, t = new Be(e)), t;
  }
  k(e) {
    Ut(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let n, s = 0;
    for (const o of e) s === t.length ? t.push(n = new Pe(this.O(De()), this.O(De()), this, this.options)) : n = t[s], n._$AI(o), s++;
    s < t.length && (this._$AR(n && n._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const n = ii(e).nextSibling;
      ii(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class ht {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, n, s, o) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = o, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = g;
  }
  _$AI(e, t = this, n, s) {
    const o = this.strings;
    let a = !1;
    if (o === void 0) e = qe(this, e, t, 0), a = !Ue(e) || e !== this._$AH && e !== J, a && (this._$AH = e);
    else {
      const c = e;
      let d, r;
      for (e = o[0], d = 0; d < o.length - 1; d++) r = qe(this, c[n + d], t, d), r === J && (r = this._$AH[d]), a ||= !Ue(r) || r !== this._$AH[d], r === g ? e = g : e !== g && (e += (r ?? "") + o[d + 1]), this._$AH[d] = r;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Mn extends ht {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class zn extends ht {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class En extends ht {
  constructor(e, t, n, s, o) {
    super(e, t, n, s, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = qe(this, e, t, 0) ?? g) === J) return;
    const n = this._$AH, s = e === g && n !== g || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, o = e !== g && (n === g || s);
    s && this.element.removeEventListener(this.name, this, n), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Tn {
  constructor(e, t, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    qe(this, e);
  }
}
const On = { I: Pe }, In = Dt.litHtmlPolyfillSupport;
In?.(Be, Pe), (Dt.litHtmlVersions ??= []).push("3.3.3");
const qn = (i, e, t) => {
  const n = t?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const o = t?.renderBefore ?? null;
    n._$litPart$ = s = new Pe(e.insertBefore(De(), o), o, void 0, t ?? {});
  }
  return s._$AI(i), s;
};
const Bt = globalThis;
let Oe = class extends Ce {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = qn(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return J;
  }
};
Oe._$litElement$ = !0, Oe.finalized = !0, Bt.litElementHydrateSupport?.({ LitElement: Oe });
const Rn = Bt.litElementPolyfillSupport;
Rn?.({ LitElement: Oe });
(Bt.litElementVersions ??= []).push("4.2.2");
const he = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, pt = (i) => (...e) => ({ _$litDirective$: i, values: e });
let mt = class {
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
const Ni = "important", Pn = " !" + Ni, Y = pt(class extends mt {
  constructor(i) {
    if (super(i), i.type !== he.ATTRIBUTE || i.name !== "style" || i.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const o = typeof s == "string" && s.endsWith(Pn);
        n.includes("-") || o ? t.setProperty(n, o ? s.slice(0, -11) : s, o ? Ni : "") : t[n] = s;
      }
    }
    return J;
  }
});
const { I: Nn } = On, ci = (i) => i, Hn = (i) => i.strings === void 0, di = () => document.createComment(""), He = (i, e, t) => {
  const n = i._$AA.parentNode, s = e === void 0 ? i._$AB : e._$AA;
  if (t === void 0) {
    const o = n.insertBefore(di(), s), a = n.insertBefore(di(), s);
    t = new Nn(o, a, i, i.options);
  } else {
    const o = t._$AB.nextSibling, a = t._$AM, c = a !== i;
    if (c) {
      let d;
      t._$AQ?.(i), t._$AM = i, t._$AP !== void 0 && (d = i._$AU) !== a._$AU && t._$AP(d);
    }
    if (o !== s || c) {
      let d = t._$AA;
      for (; d !== o; ) {
        const r = ci(d).nextSibling;
        ci(n).insertBefore(d, s), d = r;
      }
    }
  }
  return t;
}, ye = (i, e, t = i) => (i._$AI(e, t), i), jn = {}, Ft = (i, e = jn) => i._$AH = e, Ln = (i) => i._$AH, $t = (i) => {
  i._$AR(), i._$AA.remove();
};
const Fe = pt(class extends mt {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(i, e) {
    return this.key = i, e;
  }
  update(i, [e, t]) {
    return e !== this.key && (Ft(i), this.key = e), t;
  }
}), Me = {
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
function St(i, e) {
  return i === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function ot(i, e) {
  const n = `cozy-${i === "salon-rustique" ? "r5" : "r4"}-${i}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(n)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(n, import.meta.url).href;
}
function Dn(i, e = []) {
  return Me[i].flatMap((t, n) => e[n] ? [{
    entity: e[n],
    x: 50,
    y: 50,
    extent: 100,
    ...i === "salon-rustique" && n > 0 ? { layer: ot(i, n) } : { dynamic: !0, color: i === "salon-rustique" ? "#ffad56" : "#ffac54", mask: ot(i, n) }
  }] : []);
}
function at(i, e = !1) {
  return typeof i == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(i) && !i.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(i));
}
function Un(i) {
  if (i !== void 0) {
    if (!Array.isArray(i) || i.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of i) {
      if (!H(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !at(e.mask, !0) || e.layer !== void 0 && !at(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const n = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && n === void 0) && (typeof n != "number" || !Number.isFinite(n) || (t === "extent" ? n < 1 || n > 200 : n < 0 || n > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Bn(i, e) {
  const t = i.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((a) => Number.isInteger(a) && a >= 0 && a <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((a) => Math.round(a * 255 / Math.max(...t))).join(",")})`;
  const n = i.hs_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[1] >= 0 && n[1] <= 100) return `hsl(${n[0]},100%,${100 - n[1] / 2}%)`;
  const s = i.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [a, c] = s, d = 1 - a - c, r = [3.2406 * a - 1.5372 * c - 0.4986 * d, -0.9689 * a + 1.8758 * c + 0.0415 * d, 0.0557 * a - 0.204 * c + 1.057 * d], l = Math.max(...r);
    if (l > 0) return `rgb(${r.map((u) => Math.round(255 * Math.max(0, u / l) ** (1 / 2.2))).join(",")})`;
  }
  const o = i.color_temp_kelvin;
  if (typeof o == "number" && Number.isFinite(o) && o > 0) {
    const a = Math.max(0, Math.min(1, (o - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + a * 119)},${Math.round(52 + a * 203)})`;
  }
  return e;
}
function Xe(i, e) {
  const t = i.color ?? "#ffad56", n = { power: 0, color: t };
  if (e?.state !== "on") return n;
  const s = (i.intensity ?? 100) / 100;
  if (i.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const o = e.attributes, a = Array.isArray(o.supported_color_modes) ? o.supported_color_modes : [o.color_mode], c = a.some((u) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u)), d = o.brightness, r = c && typeof d == "number" && Number.isFinite(d) ? Math.max(0, Math.min(255, d)) / 255 : 1, l = a.some((u) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(u));
  return { power: s * r, color: i.dynamic && l ? Bn(o, t) : t };
}
function Fn(i, e) {
  const t = new Set(i.map((d) => d.entity)), n = e?.connected === !1 ? void 0 : e?.states, s = (d) => {
    const r = O(n, d)?.attributes.entity_id;
    return Array.isArray(r) ? r.filter((l) => typeof l == "string") : [];
  }, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  function c(d) {
    const r = o.get(d);
    if (r) return r;
    const l = [d], u = new Set(l), h = /* @__PURE__ */ new Set();
    for (; l.length; ) {
      const p = l.pop(), b = s(p);
      b.length || h.add(p);
      for (const v of b)
        u.has(v) || (u.add(v), l.push(v));
    }
    u.delete(d);
    const y = { seen: u, leaves: h };
    return o.set(d, y), y;
  }
  return i.map((d) => {
    const r = O(n, d.entity);
    if (r?.state !== "on" || !s(d.entity).length) return Xe(d, r);
    const { seen: l, leaves: u } = c(d.entity), h = new Set(u);
    for (const p of l)
      if (t.has(p))
        for (const b of c(p).leaves) h.delete(b);
    for (const p of h)
      a.has(p) ? h.delete(p) : a.add(p);
    if (h.size === u.size) return Xe(d, r);
    let y = Xe(d);
    for (const p of h) {
      const b = Xe(d, O(n, p));
      b.power > y.power && (y = b);
    }
    return y;
  });
}
function z(i, e, t, n, s, o = 3) {
  return `<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" rx="${o}"/>`;
}
const F = "#101426", X = "url(#oak)", ee = "url(#cloth)", Ct = "url(#sky)", rt = (i) => z(i, 312, 10, 82, F), ui = rt(352) + rt(676) + z(335, 299, 369, 17, X), hi = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', pi = (i) => z(i, 253, 77, 60, ee, 14), Ae = (i) => rt(i + 5) + rt(i + 86) + z(i, 259, 100, 79, ee, 22), Wn = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + z(128, 306, 74, 87, X, 21), Vn = z(385, 0, 3, 104, F) + z(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${F}"/>`, wt = Array.from({ length: 5 }, (i, e) => z(300 + e * 58, 130, 56, 160, ee)).join(""), Qe = (i, e) => `<circle cx="${i}" cy="${e}" r="43" fill="${F}" stroke="#637189" stroke-width="8"/>`, Gn = [0, 1, 2].map((i) => z(280 + i * 47, 22 + i * 41, 360 - i * 94, 376 - i * 74, X) + z(290 + i * 47, 32 + i * 41, 340 - i * 94, 366 - i * 74, F)).join(""), Le = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", z(302, 228, 400, 149, ee, 34) + pi(343) + pi(580) + z(282, 293, 445, 83, F, 24) + z(329, 309, 351, 35, ee, 13) + z(449, 363, 83, 55, F) + z(382, 355, 214, 15, X, 8)],
  cuisine: ["Cuisine", wt + z(276, 54, 347, 127, X) + z(280, 181, 339, 4, "#ffcb81") + hi + z(245, 274, 482, 112, X) + z(230, 268, 510, 13, "#bdb7b7") + z(325, 293, 126, 87, F) + z(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", Ae(305) + Ae(588) + ui + Ae(394) + z(485, 239, 42, 60, X, 20) + z(496, 224, 19, 25, X)],
  chambre: ["Chambre", z(264, 188, 358, 183, X, 34) + z(280, 235, 152, 74, "#e1c4ab", 24) + z(447, 235, 151, 74, "#bcaeae", 24) + z(245, 286, 479, 109, ee, 27) + z(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", ui + z(511, 233, 19, 68, F) + z(411, 147, 222, 130, F, 9) + z(417, 153, 210, 115, Ct) + Ae(379) + z(368, 227, 122, 98, ee, 19)],
  bains: ["Salle de bains", wt + hi + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${ee}"/>` + z(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", wt + z(349, 203, 117, 139, "#c2cad4", 14) + z(389, 311, 98, 79, ee, 10) + z(353, 283, 229, 77, "#a4adbf", 38) + z(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", z(288, 187, 403, 202, ee) + z(271, 171, 437, 22, X) + Qe(391, 300) + Qe(586, 300) + z(299, 201, 380, 22, F) + z(479, 111, 77, 60, ee, 14)],
  garage: ["Garage", z(232, 56, 493, 335, F) + Array.from({ length: 6 }, (i, e) => z(240, 65 + e * 50, 478, 47, ee)).join("") + Qe(357, 345) + Qe(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + z(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", z(311, 48, 203, 342, X) + z(470, 211, 31, 8, "#f4c985") + z(536, 306, 159, 82, F) + z(523, 291, 184, 20, X)],
  couloir: ["Couloir", Gn + z(398, 125, 125, 195, Ct) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", z(0, 247, 800, 9, F) + Array.from({ length: 10 }, (i, e) => z(20 + e * 80, 251, 5, 120, F)).join("") + Ae(290) + Ae(579) + z(470, 304, 10, 95, F) + z(409, 299, 134, 11, X)]
}, mi = /* @__PURE__ */ new Map();
function Mt(i) {
  if (i === "cozy") return "/local/noctis/cozy.webp";
  const e = mi.get(i);
  if (e) return e;
  const t = Array.from({ length: 18 }, (o, a) => z(a * 47, 154 + a * 73 % 107, 49, 225, "#303653") + z(a * 47 + 13, 184 + a * 73 % 107, 5, 10, "#f9c68a")).join(""), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${z(0, 0, 800, 450, Ct)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${i === "terrasse" ? "" : z(-117, -240, 635, 611, "url(#wall)") + z(532, 0, 10, 375, F) + z(738, 0, 14, 375, F)}
    ${z(0, 368, 800, 83, F)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${Wn}${Le[i][1]}${Vn}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(n)}`;
  return mi.set(i, s), s;
}
function Hi(i, e = !1) {
  if (at(i, e)) return !0;
  if (typeof i != "string" || !/^\/(?![\\/])|^https:\/\//i.test(i) || /[\s\\]/.test(i)) return !1;
  try {
    const t = new URL(i, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function Zn(i) {
  if (i === void 0) return;
  if (!H(i) || i.scene !== void 0 && (typeof i.scene != "string" || !Object.hasOwn(Le, i.scene) || i.url !== void 0) || i.url !== void 0 && !Hi(i.url, !0)) throw new Error("Image Noctis invalide.");
  if (i.cozy !== void 0 && (typeof i.cozy != "string" || !Object.hasOwn(Me, i.cozy) || i.url !== void 0 || i.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = i.cozy;
  if (i.sources !== void 0 && (!Array.isArray(i.sources) || i.sources.length > (e === "salon-rustique" ? 5 : 4) || i.sources.some((t, n) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${St(e, n)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Un(i.zones), i.interactive !== void 0 && typeof i.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const n = i[t];
    if (n !== void 0 && (typeof n != "number" || !Number.isFinite(n) || (t === "zoom" ? n < 100 || n > 300 : n < 0 || n > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function gi(i, e) {
  const t = i.cozy ? ot(i.cozy) : i.scene ? Mt(i.scene) : i.url;
  if (!t) return g;
  const n = i.x ?? 50, s = i.y ?? 50;
  return Fe(t, m`<div class="scene" aria-hidden="true" style=${Y({
    "--veil": String((i.shade ?? (i.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${Y({
    left: `${n}%`,
    top: `${s}%`,
    transformOrigin: `${n}% ${s}%`,
    transform: `translate(${-n}%,${-s}%) scale(${(i.zoom ?? 100) / 100})`,
    opacity: String((i.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(o) => {
    const a = o.currentTarget, c = a.parentElement;
    a.naturalHeight && c && (c.style.setProperty("--ratio", String(a.naturalWidth / a.naturalHeight)), c.setAttribute("data-ready", ""));
  }}>
      ${i.zones?.map((o, a) => {
    const c = e[a], d = o.mask ?? o.layer, r = d ? `url("${d}")` : void 0;
    return m`<div class="emitter" data-kind=${o.layer ? "layer" : o.mask ? "mask" : "halo"}
          style=${Y({
      left: `${o.x}%`,
      top: `${o.y}%`,
      width: `${o.extent}%`,
      height: `${o.extent}%`,
      transform: d ? `translate(-${o.anchor_x ?? 50}%,-${o.anchor_y ?? 50}%)` : void 0,
      color: c.color,
      opacity: String(c.power),
      maskImage: o.mask ? r : void 0,
      backgroundImage: o.layer ? r : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const Jn = fe`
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
`, Kn = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, Yn = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function j(i) {
  return i?.visible !== !1 && i?.mode !== "hidden";
}
function ie(i) {
  return j(i) && i?.mode !== "console";
}
function ji(i, e) {
  if (!H(i)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: n } = i;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Kn, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (n !== void 0 && typeof n != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (i.visible !== void 0 && typeof i.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (i.content !== void 0 && (typeof i.content != "string" || !Object.hasOwn(Yn, i.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const xe = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Li = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Di = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, se = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, ue = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function Ie(i, e) {
  return typeof e == "string" && e.startsWith(`${i}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Xn(i) {
  const { lighting: e, climate: t } = i;
  for (const [n, s, o, a] of [
    [e, Li, se, "Éclairages"],
    [t, Di, ue, "Chauffage / climatisation"]
  ])
    if (n !== void 0) {
      if (!H(n) || ["enabled", "information", ...n === e ? ["show_indicator", "tap_details", "disable_hold"] : ["hide_icon_when_off", "auto_entity"], ...Object.keys(s)].some(
        (c) => n[c] !== void 0 && typeof n[c] != "boolean"
      )) throw new Error(`Réglages invalides : ${a}.`);
      if (n.readings !== void 0) {
        if (!H(n.readings)) throw new Error(`Réglages d’affichage invalides : ${a}.`);
        for (const [c, d] of Object.entries(n.readings)) {
          if (!Object.hasOwn(o, c)) throw new Error(`Information inconnue : ${c}.`);
          ji(d, c);
        }
      }
    }
  if (H(e) && (e.display !== void 0 && (typeof e.display != "string" || !["icon", "value", "both"].includes(e.display)) || e.global_entity !== void 0 && !Ie("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((n) => !Ie("light", n))))) throw new Error("Sélection d’éclairages invalide.");
  if (H(t) && (t.display !== void 0 && !["icon", "target", "mode"].some((n) => n === t.display) || t.entity !== void 0 && !Ie("climate", t.entity) || t.modes !== void 0 && (!H(t.modes) || Object.entries(t.modes).some(
    ([n, s]) => !Object.hasOwn(xe, n) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const We = "noctis-room-card", fi = `custom:${We}`, zt = "noctis-room-card-editor", te = [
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
], Ui = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Bi = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, Fi = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, Wi = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, Ve = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, Qn = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, ze = {
  window: { label: "Fenêtre classique", open: "mdi:window-open", closed: "mdi:window-closed" },
  roof: { label: "Fenêtre de toit (Velux)", open: "noctis:roof-open", closed: "noctis:roof-closed" },
  door: { label: "Porte", open: "mdi:door-open", closed: "mdi:door-closed" },
  patio: { label: "Porte-fenêtre", open: "mdi:window-shutter-open", closed: "mdi:window-shutter" },
  sliding: { label: "Baie coulissante", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: Ve.garage
};
function Wt(i) {
  return typeof i == "string" && /^(binary_sensor|cover)\.[a-z0-9_]+$/.test(i);
}
const Ee = {
  doors: "Portes",
  windows: "Fenêtres",
  openings: "Ouvertures",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, es = te.filter((i) => "coverClasses" in i);
function Vi(i) {
  return es.filter(({ key: e, field: t }) => i[t] !== void 0 || i.metrics?.[e]);
}
function Et(i) {
  return i === "doors" || i === "windows";
}
const bi = Object.keys(Ee);
function Tt(i, e = !1) {
  const t = i.indicator_order ?? [], n = e ? [...bi.slice(0, -2), "lighting", "climate"] : bi;
  return [...t, ...n.filter((s) => !t.includes(s))];
}
function ve(i) {
  const e = i.background;
  return i.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Te(i) {
  return i.room_icon ?? (i.show_area_icon === !1 ? "none" : i.area_icon?.trim() ? "custom" : "area");
}
const Ot = "auto", ts = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function Ze(i, e) {
  return e.startsWith(`${i.domain}.`) || "coverClasses" in i && e.startsWith("cover.");
}
function Gi(i) {
  if (!H(i) || i.type !== fi)
    throw new Error(`Type de carte attendu : ${fi}.`);
  if (hn(i.history), i.ambient_enabled !== void 0 && typeof i.ambient_enabled != "boolean") throw new Error("Ambiance invalide.");
  for (const s of ["name", "area", "area_icon", "ambient_device"])
    if (i[s] != null && typeof i[s] != "string")
      throw new Error(`Le champ ${s} doit être un texte.`);
  if (i.presentation !== void 0 && (typeof i.presentation != "string" || !Object.hasOwn(Ui, i.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const s of ["color_icon", "show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...te.map(({ field: o }) => o)])
    if (i[s] !== void 0 && typeof i[s] != "boolean")
      throw new Error(`Le champ ${s} doit être un booléen.`);
  if (i.metrics !== void 0) {
    if (!H(i.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const s of te) {
      const o = i.metrics[s.key];
      if (o === void 0) continue;
      if (!H(o)) throw new Error(`Réglages invalides : ${s.label}.`);
      if (ji(o, s.label), o.opening_icon !== void 0 && (s.key !== "doors" && s.key !== "windows" || typeof o.opening_icon != "string" || !Object.hasOwn(Ve, o.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${s.label}.`);
      if (o.opening_visibility !== void 0 && (!("coverClasses" in s) || typeof o.opening_visibility != "string" || !Object.hasOwn(Qn, o.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${s.label}.`);
      if (o.active_only !== void 0 && (s.key !== "presence" || typeof o.active_only != "boolean"))
        throw new Error("Visibilité de présence invalide.");
      if (o.show_trend !== void 0 && (s.key !== "temperature" || typeof o.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${s.label}.`);
      if (Zi(s) && o.precision !== void 0 && (typeof o.precision != "number" || !Number.isInteger(o.precision) || o.precision < 0 || o.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const a = o.entities;
      if (a !== void 0 && (!Array.isArray(a) || s.domain === "sensor" && a.length > 1 || a.some((c) => typeof c != "string" || !ts.test(c) || !Ze(s, c))))
        throw new Error(`Sélection d’entités invalide : ${s.label}.`);
    }
  }
  const e = i.openings;
  if (e !== void 0) {
    if (!H(e) || e.enabled !== void 0 && typeof e.enabled != "boolean")
      throw new Error("Réglages invalides : Ouvertures.");
    if (e.items !== void 0) {
      if (!Array.isArray(e.items)) throw new Error("Sources invalides : Ouvertures.");
      const s = /* @__PURE__ */ new Set();
      for (const o of e.items) {
        if (!H(o) || !Wt(o.entity) || s.has(o.entity) || o.type !== void 0 && (typeof o.type != "string" || o.type !== "auto" && o.type !== "custom" && !Object.hasOwn(ze, o.type)) || o.visibility !== void 0 && o.visibility !== "always" && o.visibility !== "open" || o.legacy_group !== void 0 && o.legacy_group !== "doors" && o.legacy_group !== "windows" || [o.icon, o.open_icon].some((a) => a !== void 0 && typeof a != "string"))
          throw new Error("Ouverture invalide ou en double.");
        s.add(o.entity);
      }
    }
  }
  if (Xn(i), i.indicator_order !== void 0 && (!Array.isArray(i.indicator_order) || i.indicator_order.some((s) => typeof s != "string" || !Object.hasOwn(Ee, s)) || new Set(i.indicator_order).size !== i.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (i.mode !== void 0 && i.mode !== "standard" && i.mode !== "immersive") throw new Error("Mode inconnu.");
  if (i.band !== void 0 && (typeof i.band != "string" || !Object.hasOwn(Bi, i.band)))
    throw new Error("Bandeau inconnu.");
  if (i.room_icon !== void 0 && (typeof i.room_icon != "string" || !Object.hasOwn(Fi, i.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (i.illumination !== void 0 && (typeof i.illumination != "string" || !Object.hasOwn(Wi, i.illumination))) throw new Error("Style d’illumination inconnu.");
  if (i.illumination_intensity !== void 0 && (typeof i.illumination_intensity != "number" || !Number.isFinite(i.illumination_intensity) || i.illumination_intensity < 0 || i.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (Zn(i.background), i.title_size !== void 0 && (typeof i.title_size != "number" || !Number.isFinite(i.title_size) || i.title_size < 14 || i.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const t = { ...i }, n = t.background;
  return t.mode === "immersive" && !n?.cozy && !n?.scene && !n?.url && (t.background = { ...n, cozy: "salon" }), i.name == null && delete t.name, i.area == null && delete t.area, i.area_icon == null && delete t.area_icon, t;
}
function Zi(i) {
  return i.key === "temperature";
}
function is(i) {
  return te.filter((e) => {
    if (e.domain === "sensor" && i.ambient_enabled === !1 || i.openings?.enabled === !1 && "coverClasses" in e) return !1;
    const t = i.metrics?.[e.key];
    return nt(i, e) && j(t) && t?.opening_visibility !== "hidden";
  });
}
function yi(i) {
  return (i?.metrics?.temperature?.show_trend ?? i?.show_temperature_trend) !== !1;
}
function nt(i, { key: e, field: t }) {
  return i[t] ?? (e !== "doors" && e !== "windows");
}
const vi = (i, e, t) => {
  const n = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) n.set(i[s], s);
  return n;
}, ge = pt(class extends mt {
  constructor(i) {
    if (super(i), i.type !== he.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(i, e, t) {
    let n;
    t === void 0 ? t = e : e !== void 0 && (n = e);
    const s = [], o = [];
    let a = 0;
    for (const c of i) s[a] = n ? n(c, a) : a, o[a] = t(c, a), a++;
    return { values: o, keys: s };
  }
  render(i, e, t) {
    return this.dt(i, e, t).values;
  }
  update(i, [e, t, n]) {
    const s = Ln(i), { values: o, keys: a } = this.dt(e, t, n);
    if (!Array.isArray(s)) return this.ut = a, o;
    const c = this.ut ??= [], d = [];
    let r, l, u = 0, h = s.length - 1, y = 0, p = o.length - 1;
    for (; u <= h && y <= p; ) if (s[u] === null) u++;
    else if (s[h] === null) h--;
    else if (c[u] === a[y]) d[y] = ye(s[u], o[y]), u++, y++;
    else if (c[h] === a[p]) d[p] = ye(s[h], o[p]), h--, p--;
    else if (c[u] === a[p]) d[p] = ye(s[u], o[p]), He(i, d[p + 1], s[u]), u++, p--;
    else if (c[h] === a[y]) d[y] = ye(s[h], o[y]), He(i, s[u], s[h]), h--, y++;
    else if (r === void 0 && (r = vi(a, y, p), l = vi(c, u, h)), r.has(c[u])) if (r.has(c[h])) {
      const b = l.get(a[y]), v = b !== void 0 ? s[b] : null;
      if (v === null) {
        const _ = He(i, s[u]);
        ye(_, o[y]), d[y] = _;
      } else d[y] = ye(v, o[y]), He(i, s[u], v), s[b] = null;
      y++;
    } else $t(s[h]), h--;
    else $t(s[u]), u++;
    for (; y <= p; ) {
      const b = He(i, d[p + 1]);
      ye(b, o[y]), d[y++] = b;
    }
    for (; u <= h; ) {
      const b = s[u++];
      b !== null && $t(b);
    }
    return this.ut = a, Ft(i, d), J;
  }
});
function ns(i, e) {
  return m`
    <ha-card>
      <div class="viewport" role="group" aria-label=${i}>${e}</div>
    </ha-card>
  `;
}
const ss = fe`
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
    transition: none;
  }

  .viewport {
    position: absolute;
    inset: 0;
    /* A thick theme border belongs inside the clipped surface, outside the measured content. */
    border: var(--ha-card-border-width, 1px) solid var(--noctis-border);
    border-radius: inherit;
    overflow: clip;
  }
`, Ji = fe`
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
function os(i) {
  return i >= 225 && i < 410;
}
function $i(i, e, t, n) {
  const { width: s, height: o } = i, a = s >= 148 && o >= 100 && (e === "side" || e === "auto" && o > s * 1.35), c = n && (e === "overlay" || !a && o < 114), d = a ? Math.min(132, Math.floor(s * 0.36)) : s, r = Math.max(0, Math.min(5, Math.floor((Math.min(d, o) - 44) / 2))), l = Math.max(0, d - 2 * r), u = 47, h = !a && !n, y = a ? Math.floor((o - 2 * r + 3) / u) : Math.max(1, Math.min(2, Math.floor((o * (n ? 0.4 : 1) - (h ? 0 : 2 * r) + 3) / u))), p = t.reduce((M, T) => M + (T.preferred ?? T.width) + 3, -3), b = !a && !n && y > 1 && os(s) && t.length > 1 && p > l, v = /* @__PURE__ */ new Map(), _ = () => {
    const M = [[]];
    let T = l;
    for (const { key: I } of t) {
      const L = v.get(I);
      if (L === void 0) continue;
      const W = M.at(-1);
      (T < L || a && W.length || b && W[0] === "title") && (M.push([]), T = l), M.at(-1).push(I), T -= L + 3;
    }
    return M;
  }, x = [...t].sort((M, T) => M.priority - T.priority);
  for (const { key: M, minimum: T } of x)
    M !== "more" && T > l || (v.set(M, Math.min(T, l)), _().length > y && v.delete(M));
  const k = _().length;
  for (const { key: M, width: T, alternatives: I } of x) {
    const L = v.get(M);
    if (L !== void 0) {
      for (const W of I ?? [T])
        if (!(W > l)) {
          if (v.set(M, W), _().length <= k) break;
          v.set(M, L);
        }
    }
  }
  const C = x.find((M) => M.fallback);
  !v.size && C && l > 0 && v.set(C.key, l);
  const $ = v.size ? _() : [], f = $.length * u - 3, S = h ? Math.max(0, Math.min(r, Math.floor((o - f) / 2))) : r, A = $.length ? a ? d : Math.min(o, f + S * 2) : 0;
  return { rows: $, widths: v, side: a, overlay: c, padding: r, blockPadding: S, size: A };
}
const as = fe`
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
`, G = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function rs({ width: i, height: e }, t, n, s, o) {
  const { padding: a, gap: c, titleHeight: d, areaHeight: r, metricHeight: l } = G, u = i - 2 * a, h = e - 2 * a, y = Math.max(0, Math.floor((h + c) / (l + c))), p = n === "vertical" || n === "manual", b = (_) => {
    const x = (u - (_ - 1) * c) / _, k = t.flatMap(({ widths: I }, L) => {
      const W = I.findIndex((R) => R <= x);
      return W < 0 ? [] : [{ index: L, variant: W }];
    }).slice(0, _ * y), C = Math.min(_, Math.max(1, k.length)), $ = Math.ceil(k.length / C);
    let f = h - $ * l - Math.max(0, $ - 1) * c;
    const S = d + (k.length ? c : 0), A = s && u >= 28 && f >= S;
    A && (f -= S);
    const M = r + (A || k.length ? c : 0), T = o && u >= 28 && f >= M;
    return {
      columns: C,
      visible: k,
      showTitle: A,
      showArea: T,
      degradation: k.reduce((I, { variant: L }) => I + L, 0)
    };
  };
  let v = b(1);
  for (let _ = 2; _ <= t.length; _++) {
    const x = b(_), k = x.visible.length - v.visible.length, C = Number(x.showTitle) - Number(v.showTitle), $ = (x.columns - v.columns) * (p ? -1 : 1), f = v.degradation - x.degradation;
    (k || C || (n === "auto" ? f || $ : $ || f) || Number(x.showArea) - Number(v.showArea)) > 0 && (v = x);
  }
  return v;
}
function de(i, e = !1, t = "") {
  return m`
    ${i.icon ? m`
      <span class="icon">
        ${e ? g : m`
          ${i.icon === "noctis:roof-open" || i.icon === "noctis:roof-closed" ? m`
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" data-roof=${i.icon}>
              <path d="M2 21 9 3h13l-7 18H2Z"/>
              <path d=${i.icon === "noctis:roof-open" ? "M9 3 1 9h13l8-6M14 9l2 9M1 9l2 9" : "M10.8 6h7L13 18H6Zm.2 7 3-3"}/>
            </svg>` : m`<ha-icon .icon=${i.icon}></ha-icon>`}
          ${i.statusIcon ? m`<ha-icon class="status" .icon=${i.statusIcon}></ha-icon>` : g}
        `}
      </span>
    ` : g}
    ${i.label ? m`<span class="label">${i.label}${i.value ? t : ""}</span>` : g}
    ${i.value ? m`<bdi class="value">${i.value}</bdi>` : g}
  `;
}
function lt(i, e, t, n = !1) {
  const s = t?.content ?? "text", o = t?.mode === "console" ? "full" : t?.mode ?? "auto", a = { icon: e.icon, statusIcon: e.statusIcon };
  if (!j(t)) return [];
  if (o === "symbol") return [{ kind: "icon", ...a }];
  if (o === "value")
    return _t(e, n);
  if (o === "icon" || s === "icon") {
    if (i.domain === "sensor") {
      const u = _t(e, n);
      return [...u.map((h) => ({ ...h, ...a })), ...u];
    }
    return [{ kind: "icon", ...a }];
  }
  const c = [], d = { kind: "full", label: i.label, value: e.value }, r = { kind: "compact", label: i.compactLabel, value: e.compactValue };
  s === "both" && o !== "compact" && c.push({ ...d, ...a }), o === "full" && c.push(d), s === "both" && c.push({ ...r, ...a }), o === "auto" && c.push(d), c.push(r);
  const l = _t(e, n);
  return s === "both" && i.domain === "sensor" && c.push(...l.map((u) => ({ ...u, ...a }))), c.push(...l), s === "both" && i.domain !== "sensor" && c.push({ kind: "icon", ...a }), c;
}
function _t(i, e) {
  const t = [{ kind: "value", value: i.value }];
  return (e || i.compactValue !== i.value) && t.push({ kind: "value", value: i.compactValue }), t;
}
function ne(i) {
  if (!H(i) || typeof i.state != "string")
    return;
  const e = i.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const wi = /* @__PURE__ */ new WeakMap();
function Je(i, e) {
  const t = i?.entities;
  if (!t || !e || !O(i.areas, e)) return [];
  let n = wi.get(t);
  if (!n || n.devices !== i.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const o of Object.keys(t).sort()) {
      const a = t[o];
      if (!a || a.hidden || a.entity_category || !/^(sensor|binary_sensor|cover|light|climate)\./.test(o)) continue;
      const c = a.area_id || O(i.devices, a.device_id)?.area_id;
      if (!c) continue;
      const d = s.get(c);
      d ? d.push(o) : s.set(c, [o]);
    }
    n = { devices: i.devices, ids: s }, wi.set(t, n);
  }
  return n.ids.get(e) ?? [];
}
function It(i, e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of Je(i, e)) {
    if (/^(light|climate)\./.test(n)) continue;
    const s = O(i?.states, n), o = s?.attributes.device_class;
    typeof o == "string" && o ? t.set(n, o) : ne(s) === void 0 && t.set(n, void 0);
  }
  return t;
}
function ls(i, e, t) {
  return Ze(i, e) ? (e.startsWith("cover.") && "coverClasses" in i ? i.coverClasses : i.classes).some((s) => s === t) : !1;
}
function Ki(i, e) {
  return i.domain !== "sensor" && Array.from(e).some(([t, n]) => n === void 0 && Ze(i, t));
}
function gt(i, e, t) {
  const n = t.attributes;
  if (typeof i != "string") {
    if (!ls(i, e, n.device_class)) return !1;
    if (i.domain !== "sensor") return !0;
    const s = n.unit_of_measurement;
    return !s || (i.key === "humidity" ? s === "%" : ["°C", "°F", "K"].includes(String(s)));
  }
  return i === "climate" ? Array.isArray(n.hvac_modes) && n.hvac_modes.length > 0 || Number(n.supported_features) > 0 : i === "opening" ? (e.startsWith("cover.") ? ["door", "garage", "window"] : ["door", "garage_door", "window", "opening"]).some((s) => s === n.device_class) : ["on", "off", "unknown", "unavailable"].includes(t.state);
}
function ct(i, e, t) {
  const n = Je(i, e).filter((o) => o.startsWith(`${t}.`));
  if (n.length !== 1) return [];
  const s = O(i?.states, n[0]);
  return s && gt(t, n[0], s) ? n : [];
}
function qt(i, e) {
  const t = "preferred" in i ? e?.[i.preferred] : void 0;
  return t && Ze(i, t) ? t : void 0;
}
function xt(i, e, t) {
  const n = new Set(Je(i, t));
  return Object.entries(i?.states ?? {}).flatMap(([s, o]) => {
    if (!o || !(typeof e != "string" ? Ze(e, s) : e === "opening" ? Wt(s) : e === "zone" ? /^(light|binary_sensor)\./.test(s) : s.startsWith(`${e}.`))) return [];
    const a = o.attributes.friendly_name;
    return [{
      id: s,
      label: typeof a == "string" && a !== s ? `${a} (${s})` : s,
      local: n.has(s),
      matching: e === "opening" ? Yi(i, s, o) : gt(e, s, o)
    }];
  }).sort((s, o) => Number(o.local) - Number(s.local) || s.label.localeCompare(o.label));
}
const _i = /* @__PURE__ */ new WeakMap();
function Yi(i, e, t) {
  const n = i?.connection ?? i?.entities, s = n && (_i.get(n) ?? /* @__PURE__ */ new Set());
  return t && gt("opening", e, t) ? (s && n && (s.add(e), _i.set(n, s)), !0) : typeof t?.attributes.device_class == "string" || ne(t) !== void 0 ? (s?.delete(e), !1) : s?.has(e) ?? !1;
}
function Xi(i, e) {
  if (!e.openings || e.openings.enabled === !1) return [];
  if (e.openings.items) return e.openings.items;
  if (Vi(e).length) return [];
  const t = Qi(i, e.area);
  return t.length === 1 ? [{ entity: t[0] }] : [];
}
function Qi(i, e) {
  return Je(i, e).filter((t) => Wt(t) && Yi(i, t, O(i?.states, t)));
}
function en(i, e, t, n) {
  const s = new Intl.NumberFormat(i?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof n == "string" && n ? `${s} ${n}` : s;
}
function cs(i, e, t) {
  const n = ne(e);
  if (!e || n === void 0 || !Number.isFinite(Number(n))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? en(i, Number(n), t, s) : i?.formatEntityState?.(e) || (typeof s == "string" && s ? `${n} ${s}` : n);
}
function tn(i, e) {
  const t = ne(e);
  if (i.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function ds(i, e) {
  const t = O(i?.states, e.entity), n = !!t && t.state !== "unavailable" && i?.connected !== !1, s = n ? tn(e.entity, t) : void 0, o = n ? s === !0 ? "open" : s === !1 ? "closed" : "unknown" : "unavailable", a = t?.attributes.device_class, c = a === "window" ? ze.window : a === "garage" || a === "garage_door" ? ze.garage : ze.door, d = e.type && e.type !== "auto" && e.type !== "custom" ? ze[e.type] : c, r = o === "unknown" ? "mdi:help-circle-outline" : o === "unavailable" ? "mdi:link-off" : e.type !== "custom" ? d[o] : o === "open" && e.open_icon?.trim() || e.icon?.trim() || c[o], l = typeof t?.attributes.friendly_name == "string" && t.attributes.friendly_name.trim() ? t.attributes.friendly_name : e.entity, u = { open: "Ouverte", closed: "Fermée", unknown: "État inconnu", unavailable: "Indisponible" }[o];
  return { status: o, icon: r, label: l, description: u };
}
function nn(i, e, t, n, s, o) {
  const a = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, c = i?.connected !== !1, d = t?.entities ?? Array.from(s).filter(([k, C]) => {
    if (C === void 0) return !1;
    const $ = O(i?.states, k);
    return $ && gt(e, k, $);
  }).map(([k]) => k), r = qt(e, n), l = t?.entities ?? (r ? [r] : d.length === 1 ? d : []), u = l.map((k) => O(i?.states, k)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [k, C] of u.entries()) {
      const $ = cs(i, C, Zi(e) ? t?.precision ?? 1 : void 0);
      if ($ !== void 0)
        return o?.push(l[k]), c ? { value: $, compactValue: $, icon: h || e.icon, unavailable: !1 } : a;
    }
    return l.length && o?.push(l[0]), a;
  }
  const y = l.map((k, C) => tn(k, u[C]));
  o?.push(...l);
  const p = y.includes(!0), b = "coverClasses" in e, v = t?.opening_icon ? Ve[t.opening_icon] : void 0, _ = !t?.entities && !r && Ki(e, s);
  if (!c || !p && (_ || !y.length || y.includes(void 0))) {
    const k = b && !_ && c && u.length > 0 && u.every((f) => f && f.state !== "unavailable"), C = b ? {
      ...a,
      opening: k ? "unknown" : "unavailable",
      ...k ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : a, $ = v?.closed ?? h;
    return $ ? { ...C, icon: $, statusIcon: C.icon } : C;
  }
  const x = p ? v?.open ?? e.icon : v?.closed ?? e.inactiveIcon;
  return {
    value: p ? e.active : e.inactive,
    compactValue: p ? e.compactActive : e.compactInactive,
    icon: v ? x : h || x,
    statusIcon: !v && h ? x : void 0,
    unavailable: !1,
    active: p,
    opening: b ? p ? "open" : "closed" : void 0
  };
}
const V = pt(class extends mt {
  constructor(i) {
    if (super(i), i.type !== he.PROPERTY && i.type !== he.ATTRIBUTE && i.type !== he.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Hn(i)) throw Error("`live` bindings can only contain a single expression");
  }
  render(i) {
    return i;
  }
  update(i, [e]) {
    if (e === J || e === g) return e;
    const t = i.element, n = i.name;
    if (i.type === he.PROPERTY) {
      if (e === t[n]) return J;
    } else if (i.type === he.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(n)) return J;
    } else if (i.type === he.ATTRIBUTE && t.getAttribute(n) === e + "") return J;
    return Ft(i), e;
  }
});
function we(i, e, t, n, s = n, o) {
  if (!j(t)) return;
  const a = t?.icon?.trim(), c = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, d = {
    value: n,
    compactValue: s,
    icon: a || o || e.icon,
    statusIcon: a ? o : void 0,
    unavailable: n === "Indisponible"
  };
  d.unavailable && (d.icon = "mdi:help-circle-outline");
  const r = { ...t, content: t?.content ?? (a || e === ue.mode ? "both" : "text") }, [l] = lt(c, d, r), [u] = !t?.mode || t.mode === "auto" ? lt(c, d, { ...r, mode: "compact" }) : [l], h = e === ue.mode ? "mode" : e === ue.target_temperature ? "setpoint" : e === ue.current_temperature ? "equipment-temperature" : e === se.power ? "power" : e === se.brightness ? "brightness" : e === se.color_temperature ? "color-temperature" : void 0;
  i.readings.push({
    kind: h,
    inline: ie(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${c.label} : ${n}`,
    normal: l,
    narrow: u,
    powerIcon: e === se.power && !a && !t?.content && (!t?.mode || t.mode === "auto") ? o : void 0
  });
}
const us = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Vt = ["hs", "xy", "rgb", "rgbw", "rgbww"], et = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, hs = {
  off: ["mdi:fire", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#a68aef"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water", "#459ded"]
};
function sn(i) {
  return O(hs, i) ?? ["mdi:thermostat", "#94a3b8"];
}
function Z(i) {
  return typeof i == "number" && Number.isFinite(i) ? i : void 0;
}
function on(i) {
  return Array.isArray(i) ? i.filter((e) => typeof e == "string") : [];
}
function an(i, e, t, n, s, o) {
  const a = Z(n), c = Z(s);
  if (a === void 0 || c === void 0 || c < a) return;
  const d = Z(t);
  return { type: "number", key: i, label: e, value: d !== void 0 && d >= a && d <= c ? d : void 0, min: a, max: c, step: o };
}
function Rt(i) {
  return Array.isArray(i) && i.length === 3 && i.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? i : void 0;
}
function xi(i) {
  return `#${i.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function ps(i, e) {
  const t = String(i.attributes.color_mode), n = Rt(e), s = Rt(i.attributes.rgb_color);
  if (i.state !== "on" || !Vt.includes(t) || !n || !s) return !1;
  const o = t === "hs" || t === "xy", a = (r) => o ? Math.max(...r) / 255 : 1, c = a(s), d = a(n);
  return c > 0 && d > 0 && s.every(
    (r, l) => Math.abs(r / c - n[l] / d) <= 2
  );
}
function ms(i) {
  return i === "off" ? "Arrêt" : Object.hasOwn(xe, i) ? xe[i] : i;
}
function Gt(i, e, t) {
  const n = t.global_entity, s = ct(i, e, "light").filter((a) => a !== n), o = [...new Set(t.entities ?? (s.length === 1 ? s : []))].filter((a) => a !== n && Ie("light", a)).map((a) => ({ id: a, global: !1 }));
  return Ie("light", n) && o.unshift({ id: n, global: !0 }), o;
}
function rn(i) {
  const e = on(i?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => us.includes(t)),
      show_color: e.some((t) => Vt.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function ln(i) {
  const e = Array.isArray(i?.attributes.hvac_modes) ? on(i.attributes.hvac_modes) : void 0, t = Z(i?.attributes.supported_features), n = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: n(et.targetTemperature),
    range: n(et.targetRange),
    on: n(et.turnOn),
    off: n(et.turnOff)
  };
}
function gs(i, e, t) {
  const n = e.attributes, s = rn(e), o = e.state === "on", a = o ? "Allumé" : "Éteint", c = i.readings?.power;
  if (j(c) && (t.power = o ? "on" : "off"), t.compactIcon = c?.icon && ie(c) ? c.icon : o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", o && i.show_indicator !== !1 && (t.indicator = "#ffc26e"), we(
    t,
    se.power,
    c,
    a,
    a,
    o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), i.show_power !== !1) {
    const d = j(c) ? [o ? "off" : "on"] : ["on", "off"];
    for (const r of d)
      t.commands.push({
        key: r,
        label: r === "on" ? "Allumer" : "Éteindre",
        service: `turn_${r}`,
        confirmed: (l) => l.state === r
      });
  }
  if (s?.show_brightness) {
    const d = Z(n.brightness), r = d === void 0 ? void 0 : Math.max(1, Math.round(d * 100 / 255));
    e.state === "on" && r !== void 0 && (ie(i.readings?.brightness) && (t.compactValue = `${r}%`), we(t, se.brightness, i.readings?.brightness, `${r} %`)), i.show_brightness !== !1 && t.commands.push({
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
        value: j(i.readings?.brightness) ? r : void 0
      }],
      confirmed: (l, u) => l.state === "on" && typeof u.brightness_pct == "number" && Math.abs((Z(l.attributes.brightness) ?? -255) - u.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const d = Vt.includes(String(n.color_mode)) ? Rt(n.rgb_color) : void 0;
    e.state === "on" && d && we(t, se.color, i.readings?.color, xi(d)), i.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: d && j(i.readings?.color) ? xi(d) : void 0
      }],
      confirmed: (r, l) => ps(r, l.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const d = n.color_mode === "color_temp" ? Z(n.color_temp_kelvin) : void 0, r = an(
      "color_temp_kelvin",
      "Température de couleur (K)",
      j(i.readings?.color_temperature) ? d : void 0,
      n.min_color_temp_kelvin,
      n.max_color_temp_kelvin,
      1
    );
    e.state === "on" && d !== void 0 && we(t, se.color_temperature, i.readings?.color_temperature, `${d} K`), i.show_color_temperature !== !1 && r && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [r],
      confirmed: (l, u) => l.state === "on" && l.attributes.color_mode === "color_temp" && l.attributes.color_temp_kelvin === u.color_temp_kelvin
    });
  }
}
function fs(i, e, t, n, s) {
  const o = n.attributes, a = ln(n), c = a.modes ?? [], d = a.range && (!a.single || n.state === "heat_cool" || Z(o.temperature) === void 0 && Z(o.target_temp_low) !== void 0 && Z(o.target_temp_high) !== void 0), r = a.single && n.state !== "heat_cool" && !d, l = typeof o.temperature_unit == "string" ? o.temperature_unit : i?.config?.unit_system?.temperature, u = (p) => {
    const b = Z(o[p]);
    return b === void 0 ? "Indisponible" : en(i, b, t, l);
  }, h = e.show_mode !== !1 && j(e.readings?.mode), y = e.show_target_temperature !== !1 && j(e.readings?.target_temperature);
  if (h || e.display) {
    const p = ms(n.state), [b, v] = sn(n.state), _ = n.state !== "off" ? b : c.includes("heat_cool") || c.includes("cool") && c.includes("heat") ? "mdi:sun-snowflake" : c.includes("cool") ? "mdi:snowflake" : c.includes("heat") ? "mdi:fire" : "mdi:thermostat";
    s.bandMode = { key: n.state, label: p, color: v }, s.compactIcon = e.readings?.mode?.icon || _, h && (s.mode = s.bandMode, we(s, ue.mode, e.readings?.mode, p, p, _));
  }
  if (e.show_current_temperature !== !1 && we(s, ue.current_temperature, e.readings?.current_temperature, u("current_temperature")), (y || e.display === "target") && (d || r)) {
    const p = e.display ? e.display === "target" : ie(e.readings?.target_temperature);
    p && n.state !== "off" && !d && Z(o.temperature) !== void 0 && (s.compactValue = u("temperature").replace(/\s/g, "")), p && n.state !== "off" && d && Z(o.target_temp_low) !== void 0 && Z(o.target_temp_high) !== void 0 && (s.compactRange = [u("target_temp_low").replace(/\s/g, ""), u("target_temp_high").replace(/\s/g, "")]), y && we(s, ue.target_temperature, e.readings?.target_temperature, d ? `${u("target_temp_low")} – ${u("target_temp_high")}` : u("temperature"));
  }
  if (e.show_turn_on !== !1 && (!h || n.state === "off") && a.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (p) => p.state !== "off"
  }), e.show_turn_off !== !1 && (a.off || c.includes("off"))) {
    const p = a.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: p ? "turn_off" : "set_hvac_mode",
      data: p ? void 0 : { hvac_mode: "off" },
      pressed: h ? n.state === "off" : void 0,
      confirmed: (b) => b.state === "off"
    });
  }
  for (const [p, b] of Object.entries(xe))
    !c.includes(p) || e.modes?.[p] === !1 || s.commands.push({
      key: `mode_${p}`,
      label: b,
      service: "set_hvac_mode",
      data: { hvac_mode: p },
      pressed: h ? n.state === p : void 0,
      confirmed: (v) => v.state === p
    });
  if (e.show_setpoint !== !1 && (d || r)) {
    const p = Z(o.target_temp_step), v = (d ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: _, label: x }) => an(
      _,
      l ? `${x} (${l})` : x,
      y ? o[_] : void 0,
      o.min_temp,
      o.max_temp,
      p !== void 0 && p > 0 ? p : "any"
    ));
    v.every((_) => _ !== void 0) && s.commands.push({
      key: d ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: v.map((_) => ({ ..._, unit: l })),
      mode: n.state,
      confirmed: (_, x) => _.state === n.state && v.every(({ key: k }) => Math.abs((Z(_.attributes[k]) ?? 1 / 0) - Number(x[k])) < 1e-6)
    });
  }
}
function Pt(i, e, t = !1) {
  const n = [], s = (r, l, u = !1) => {
    const h = O(i?.states, l), y = i?.connected !== !1 && ne(h) !== void 0 && (r !== "light" || h?.state === "on" || h?.state === "off"), p = h?.attributes.friendly_name, b = typeof p == "string" && p.trim() ? p : l, v = {
      id: l,
      domain: r,
      label: u ? `Éclairage global : ${b}` : b,
      available: y,
      readings: [],
      commands: []
    };
    y && h && (r === "light" && o && gs(o, h, v), r === "climate" && a && fs(i, a, e.metrics?.temperature?.precision ?? 1, h, v), (r === "light" ? o : a)?.enabled === !1 && (v.commands = [])), (!y || v.readings.length || v.commands.length || t && (u || r === "climate")) && n.push(v);
  }, { lighting: o, climate: a } = e;
  if (o && (o.enabled !== !1 || o.information) && Object.keys(se).some((r) => o[`show_${r}`] !== !1 || j(o.readings?.[r])))
    for (const { id: r, global: l } of Gt(i, e.area, o)) s("light", r, l);
  const c = a?.auto_entity ? ct(i, e.area, "climate") : [], d = a?.entity ?? (c.length === 1 ? c[0] : void 0);
  return a && (a.enabled !== !1 || a.information) && Ie("climate", d) && ([
    a.show_mode !== !1 && j(a.readings?.mode),
    a.show_current_temperature !== !1 && j(a.readings?.current_temperature),
    a.show_target_temperature !== !1 && j(a.readings?.target_temperature),
    a.show_setpoint,
    a.show_turn_on,
    a.show_turn_off
  ].some((l) => l !== !1) || Object.keys(xe).some((l) => a.modes?.[l] !== !1)) && s("climate", d), n;
}
function cn(i, e, t) {
  const n = { ...i.data };
  for (const s of i.fields ?? []) {
    const o = e.get(s.key);
    if (!o?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(o) || o === "#000000") return;
      n[s.key] = [1, 3, 5].map((a) => Number.parseInt(o.slice(a, a + 2), 16));
    } else {
      const a = Number(o), c = s.step === "any" ? 0 : (a - s.min) / s.step, d = s.key === t && a === s.value;
      if (!Number.isFinite(a) || a < s.min || a > s.max || !d && Math.abs(c - Math.round(c)) > 1e-6) return;
      n[s.key] = a;
    }
  }
  if (!(typeof n.target_temp_low == "number" && typeof n.target_temp_high == "number" && n.target_temp_low > n.target_temp_high))
    return n;
}
function ki(i, e) {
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
        const a = (o - s.min) / s.step, c = Math.round(a), d = Math.abs(a - c) <= 1e-6 ? c + e.direction : e.direction === 1 ? Math.ceil(a) : Math.floor(a);
        o = s.min + d * s.step;
      }
      o = Number(o.toFixed(8));
    } else n = s.key;
    t.set(s.key, String(o));
  }
  if (t.has(e.field)) return cn(i, t, n);
}
const bs = 12e3, ys = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function kt(i, e, t) {
  return !!(i?.callService && i.connected !== !1 && O(
    O(i.services, e),
    t
  ));
}
class vs {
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
      const s = O(e.states, t);
      !s || ne(s) === void 0 || (n.command.mode !== void 0 && s.state !== n.command.mode ? this.invalidate(t, n, "Mode modifié. Consigne non confirmée.") : n.acknowledged && n.command.confirmed(s, n.data) && this.finish(t, n, "État confirmé."));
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
  async activate(e, t, n, s, o, a, c) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || a || !s || this.pending.has(t)) return;
    const d = o(), r = Pt(d, s).find((v) => v.id === t), l = r?.commands.find((v) => v.key === n);
    if (!r || !l || l.pressed || !d?.callService || !kt(d, r.domain, l.service)) return;
    const u = e.currentTarget.closest(".command");
    if (l.mode !== void 0 && !c && u?.getAttribute("data-mode") !== l.mode) return;
    const h = u?.querySelectorAll("input") ?? [], y = c ? ki(l, c) : cn(l, new Map(Array.from(h, ({ name: v, value: _ }) => [v, _])));
    if (!y) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const p = O(d.states, t);
    if (p && l.confirmed(p, y)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const b = {
      command: l,
      data: y,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, b, "État non confirmé dans le délai prévu."), bs)
    };
    this.pending.set(t, b), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await d.callService(r.domain, l.service, y, { entity_id: t }, !1), this.pending.get(t) !== b) return;
      b.acknowledged = !0, b.uncertain ? this.finish(t, b, b.uncertain) : this.updateStates(o());
    } catch (v) {
      const _ = H(v) && ["unauthorized", "forbidden", "permission_denied"].includes(String(v.code));
      this.finish(t, b, _ ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
    const { id: a, label: c } = e, d = this.pending.has(a), r = (h) => s(h, a, t.key), l = `${t.label} — ${c}`;
    if (!t.fields) {
      const h = e.domain === "climate" && t.key !== "on" ? sn(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return m`
      <button class="command action" type="button" aria-label=${l} title=${l}
        style=${h ? `--mode-accent:${h[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${d || t.pressed ? "true" : g}
        ?disabled=${n} @click=${r}>
        <ha-icon aria-hidden="true" .icon=${h?.[0] ?? `mdi:${ys[t.key] ?? "tune"}`}></ha-icon>
        ${o ? t.label : g}
      </button>`;
    }
    const u = t.fields[0];
    if (u.type === "color") return m`<div class="command swatches">
      ${o ? m`<strong>Couleur</strong>` : g}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${u.key} .value=${V(u.value ?? "#000000")}
          ?disabled=${n || d} @change=${r}>
      </label>
      ${o ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, y]) => m`<button type="button" aria-label=${y} title=${y}
          style=${`background:${h}`} ?disabled=${n || d} @click=${(p) => {
      const b = p.currentTarget.closest(".command").querySelector("input");
      b.value = h, r(p);
    }}></button>`) : g}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${a}:${t.key}:${o}`, y = this.gestures.has(h), p = () => {
        const _ = this.gestures.get(h);
        this.gestures.delete(h), _ === !1 && this.host.requestUpdate(), _ === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, b = t.key === "brightness" ? " %" : " K", v = u.value === void 0 ? "À régler" : `${u.value}${b}`;
      return m`<label class="command slider">
        ${o ? m`<strong>${u.label}</strong><span class="slider-value"
          .textContent=${y ? J : V(v)}></span>` : g}
        <input type="range" aria-label=${u.label} name=${u.key}
          min=${u.value === void 0 ? u.min - 1 : u.min} max=${u.max} step=${u.step}
          .value=${y ? J : V(String(u.value ?? u.min - 1))}
          aria-valuetext=${y ? J : u.value === void 0 ? V("À régler") : g}
          @pointerdown=${(_) => {
        _.isTrusted && _.isPrimary && _.button === 0 && this.gestures.set(h, !1);
      }}
          @pointerup=${p} @lostpointercapture=${p}
          @pointercancel=${() => {
        p(), this.host.requestUpdate();
      }}
          @blur=${p}
          @input=${(_) => {
        this.gestures.has(h) && this.gestures.set(h, !0);
        const x = _.currentTarget;
        x.valueAsNumber < u.min && (x.valueAsNumber = u.min), x.removeAttribute("aria-valuetext");
        const k = x.closest("label")?.querySelector(".slider-value");
        k && (k.textContent = `${x.value}${b}`);
      }}
          @keydown=${(_) => {
        _.repeat && _.preventDefault();
      }}
          ?disabled=${n || d} @change=${(_) => {
        p(), r(_);
      }}>
      </label>`;
    }
    return t.fields.every((h) => h.type === "number" && h.value !== void 0) ? m`<div class="setpoints">${ge(t.fields, (h) => `${t.mode}:${h.key}`, (h) => {
      if (h.type !== "number" || h.value === void 0) return g;
      const y = h.value, p = h.key === "target_temp_low" ? "heat" : h.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = (v) => {
        const _ = { field: h.key, mode: t.mode, displayed: y, direction: v }, x = `${v > 0 ? "Augmenter" : "Diminuer"} la ${h.label.toLowerCase()} — ${c}`, k = d || !ki(t, _);
        return m`<button type="button" aria-label=${x} title=${x} aria-disabled=${String(n || k)}
            @click=${(C) => {
          !n && !k && s(C, a, t.key, _);
        }}>
            ${v > 0 ? "+" : "−"}</button>`;
      };
      return m`<div class="setpoint" data-tone=${p}>
          ${o ? m`<strong>${h.label}</strong>` : g}
          <div class="stepper">${b(-1)}<b title=${h.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(y)}${o && h.unit ? ` ${h.unit}` : "°"}
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : m`<div class="command target" data-mode=${t.mode ?? g}>
      ${t.fields.map((h) => h.type === "number" ? m`
        <label>${o ? h.label : g}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${n || d}
            @keydown=${(y) => {
      y.key === "Enter" && r(y);
    }}>
        </label>` : g)}
      <button type="button" title=${l} aria-label=${l}
        ?disabled=${n || d} @click=${r}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, n, s, o, a, c, d, r, l = !0) {
    const u = Math.max(1, Math.floor((s + 4) / 328)), h = Math.max(1, Math.floor((o + 1) / 42)), y = u * h, p = e.slice(0, y);
    y > 1 && e.length > y && e.at(-1)?.domain === "climate" && (p[y - 1] = e[e.length - 1]);
    const b = (s + 4) / Math.max(1, Math.min(u, p.length)) - 4, v = e.find(({ id: $ }) => $ === this.selected) ?? e[0], _ = this.selected === "room" ? void 0 : v, x = ($, f) => {
      const { id: S, label: A, commands: M } = $, T = t ? "" : this.messages.get(S), I = A.startsWith("Éclairage global : ") ? "Éclairage" : A === a ? $.domain === "light" ? "Lumière" : "Climat" : A;
      let L = b - 130;
      const W = f ? M : [...M].sort((R, U) => +(U.key === "temperature") - +(R.key === "temperature")).filter(({ key: R }) => {
        if (R === "range" || R === "color_temperature") return !1;
        const U = R === "brightness" ? 90 : R === "temperature" ? 128 : 36;
        return L < U ? !1 : (L -= U, !0);
      });
      return m`<section class="equipment-item" aria-label=${A}
        style=${$.mode ? `--hvac:${$.mode.color}` : g}>
        ${f ? g : m`<div class="caption">
          ${l ? m`<strong title=${A}>${I}</strong>` : m`<button class="caption-link" type="button" aria-label=${`Détails — ${A}`} ?disabled=${t}
              @click=${(R) => this.details(S, R.currentTarget)}>${I}</button>`}
          ${$.available ? $.readings.filter((R) => R.inline).slice(0, 1).map(({ narrow: R, description: U, powerIcon: oe }) => m`
               <span ?data-power=${!!oe} ?data-hvac-reading=${!!$.mode}
                 title=${U} aria-label=${U}>${oe ? m`
                <ha-icon aria-hidden="true" .icon=${oe} ?data-lit=${oe === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${U}</span>` : de(R)}</span>`) : "Indisponible"}
        </div>`}
        ${f ? this.sheet($, W, n, t, c, r) : ge(W, ({ key: R, mode: U }) => `${R}:${U}`, (R) => this.command(
        $,
        R,
        t || !kt(n, $.domain, R.service),
        c,
        !1
      ))}
        <span role="status" class=${f ? "" : "sr-only"}>${T ?? ""}</span>
        ${f || !l || !$.available && e.length <= y ? g : k($)}
      </section>`;
    }, k = ($) => m`
      <button type="button" class=${l ? "more" : "caption-link"} aria-label=${`Détails — ${$.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get($.id) ?? "Détails"}
         @click=${(f) => this.details($.id, f.currentTarget)}>${l ? e.length > y && $ === p.at(-1) && b >= 134 ? m`<b>+${e.length - y}</b>` : m`<ha-icon .icon=${"mdi:dots-horizontal"}></ha-icon>` : "Détails"}</button>`, C = b < 134 || o < 38;
    return m`
      ${d ? g : m`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${C ? 1 : Math.min(u, p.length)}`}>
        ${C ? k(v) : ge(p, ({ id: $ }) => $, ($) => x($, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${n?.themes?.darkMode === !1} @close=${($) => {
      if ($.currentTarget.open) return;
      this.selected = void 0;
      const f = this.trigger;
      this.trigger = void 0;
      const S = this.host.shadowRoot, A = this.host.ownerDocument.activeElement;
      if (f && S && (!f.isConnected || !S.activeElement && (A === this.host || A === this.host.ownerDocument.body))) {
        const M = f.dataset.bandFocus, T = M?.endsWith(":brightness") ? M.slice(0, -11) : M;
        (f.isConnected && !f.matches(":disabled") ? f : (T ? S.querySelector(`[data-band-focus="${CSS.escape(T)}"]:enabled`) : null) ?? S.querySelector(".band :is(.more,.shortcut,.console-access):enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? m`
          <header>
            <h3 tabindex="-1">${_?.domain === "climate" ? "Chauffage et climatisation" : _?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${($) => $.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !_ ? m`<select aria-label="Équipement" .value=${V(_?.id ?? "room")} @change=${($) => {
      this.selected = $.target.value, this.host.requestUpdate();
    }}>
              ${d ? m`<option value="room">Informations de la pièce</option>` : g}
              ${e.map(({ id: $, label: f }) => m`<option value=${$} ?selected=${_?.id === $}>${f}</option>`)}
            </select>` : _ ? m`<p class="sheet-device">${_.label}</p>` : g}
          ${_ ? ge([_], ({ id: $ }) => $, ($) => x($, !0)) : g}
          ${d && _ ? m`<details class="sheet-details"><summary>Informations de la pièce</summary>${d}</details>` : d}
        ` : g}
      </dialog>
    `;
  }
  sheet(e, t, n, s, o, a) {
    const c = e.domain === "climate", d = (p) => ge(p, (b) => `${b.key}:${b.mode}`, (b) => this.command(e, b, s || !kt(n, e.domain, b.service), o, !0)), r = ({ description: p, normal: b, kind: v, automatic: _ }) => m`
      <div class="equipment-reading" title=${v === "equipment-temperature" ? `Température interne (PAC) : ${b.value ?? ""}` : p}>
        ${v === "equipment-temperature" && _ ? m`<span>Température interne (PAC) <b>${b.value}</b></span>` : m`<span>${de(b, !1, " :")}</span>`}
      </div>`, l = e.readings.find(({ kind: p }) => p === "mode"), u = e.readings.find(({ kind: p }) => p === "power"), h = e.readings.filter(({ kind: p, automatic: b, normal: v }) => c ? p === "equipment-temperature" || p === "setpoint" && (!t.some((_) => _.key === "temperature" || _.key === "range") || !b && (v.icon || v.label)) : p !== "power" && p !== "brightness" && !(b && p === "color-temperature" && t.some((_) => _.key === "color_temperature"))), y = e.readings.find(({ kind: p, automatic: b }) => p === "brightness" && (!b || !t.some((v) => v.key === "brightness")));
    return m`
      ${c && (a?.temperature || a?.humidity) ? m`<div class="sheet-ambient">
        ${a.temperature ? m`<span>Température ambiante</span><strong>${a.temperature}</strong>` : g}
        ${a.humidity ? m`<small>Humidité · ${a.humidity}</small>` : g}
      </div>` : g}
      ${e.available ? g : m`<p>Indisponible</p>`}
      ${l && e.mode ? l.automatic ? m`<p class="sheet-state"><span>Mode sélectionné</span> <b>${e.mode.label}</b></p>` : r(l) : g}
      ${u && e.power ? u.automatic ? m`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : g} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : r(u) : g}
      ${y ? r(y) : g}
      ${t.some((p) => !p.fields) ? m`<div class=${c ? "mode-grid" : "light-actions"}>
        ${d(t.filter((p) => !p.fields))}
      </div>` : g}
      ${d(t.filter((p) => p.fields))}
      ${h.length ? m`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${h.map(r)}</details>` : g}
      ${e.available && !e.readings.length && !t.length ? m`<p>Aucune lecture ni commande affichée.</p>` : g}
    `;
  }
}
const $s = fe`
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
`, Re = 6e4, Ai = 120 * Re, Zt = 5 * Re, dt = 5 * Re, Nt = /* @__PURE__ */ new WeakMap(), Ge = /* @__PURE__ */ new WeakMap();
function ws(i) {
  const { session: e, id: t } = i, n = Ge.get(e) ?? /* @__PURE__ */ new Map();
  n.set(t, Date.now()), Ge.set(e, n), Nt.get(e)?.delete(t);
}
function _s(i, e, t, n, s) {
  if (i.length > 1e5) return { points: [], baseline: [] };
  const o = [];
  let a = [];
  const c = Math.ceil(i.length / 2048);
  let d = !1, r = -1 / 0;
  for (let l = 0; l < i.length; l++) {
    const u = i[l];
    if (!H(u) || typeof u.lu != "number" || !Number.isFinite(u.lu)) return { points: [], baseline: [] };
    const h = u.lu * 1e3;
    if (h <= r || h > n + 1) return { points: [], baseline: [] };
    if (r = h, h <= s) continue;
    H(u.a) && u.a.unit_of_measurement === e && pe(u.s) !== void 0 ? h <= n - Zt ? a[0] = Math.abs(h - t) < 1e3 ? { ...u, boundary: !0 } : u : a.push(u) : (a = [], d = !0), (!l || l % c === 0 || l === i.length - 1) && (o.push(d ? { lu: u.lu } : u), d = !1);
  }
  return { points: o, baseline: a };
}
function xs(i) {
  let e = Nt.get(i.session);
  e || (e = /* @__PURE__ */ new Map(), Nt.set(i.session, e));
  const t = e.get(i.id), n = t && t.end + dt > Date.now() ? t : void 0, s = n?.end ?? Date.now(), o = i.hours || 2;
  if (n && (!n.started || n.hours >= o))
    return n.hours = Math.max(o, n.hours), n;
  const a = Promise.resolve().then(async () => {
    c.started = !0;
    const r = c.hours * 36e5, l = s - (n?.hours ?? 0) * 36e5, u = await i.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [i.id],
      start_time: new Date(s - r).toISOString(),
      end_time: new Date(l).toISOString(),
      include_start_time_state: !0,
      minimal_response: !1,
      significant_changes_only: !1
    }), h = H(u) ? O(u, i.id) : void 0, y = Ge.get(i.session)?.get(i.id) ?? -1 / 0, p = _s(Array.isArray(h) ? h : [], i.unit, s - r, l, y);
    if (!n) return p;
    const b = await n.entries;
    if (!b.points.length) {
      const k = p.points.filter((C) => H(C) && typeof C.lu == "number" && C.lu < l / 1e3);
      return k.length && k.push({ lu: l / 1e3 }), { points: k, baseline: [] };
    }
    const v = b.points[0], _ = H(v) && typeof v.lu == "number" ? v.lu : l / 1e3, x = p.points.filter((k) => H(k) && typeof k.lu == "number" && k.lu < Math.min(_, l / 1e3));
    return _ * 1e3 > l + 1 && x.push({ lu: l / 1e3 }), { points: x.concat(b.points), baseline: b.baseline };
  }).catch(async () => n ? n.entries : { points: [], baseline: [] }), c = { end: s, hours: o, started: !1, entries: a, paths: /* @__PURE__ */ new Map() };
  e.set(i.id, c);
  const d = e;
  return setTimeout(() => {
    d.get(i.id) === c && d.delete(i.id);
  }, dt), c;
}
function pe(i) {
  if (typeof i != "string" || !i.trim()) return;
  const e = Number(i);
  return Number.isFinite(e) ? e : void 0;
}
function ks(i, e, t, n, s) {
  let o, a = -1 / 0;
  for (const r of i) {
    if (!H(r) || typeof r.lu != "number" || !Number.isFinite(r.lu)) return;
    const l = r.lu * 1e3;
    if (l > n || l <= a) return;
    a = l;
    const u = H(r.a) && r.a.unit_of_measurement === e ? pe(r.s) : void 0;
    if (u === void 0 || l <= n - Zt) {
      const h = s !== void 0 && s <= l + 1 && u === t;
      o = l >= n - Ai || r.boundary && l >= n - Ai - dt || h && l >= n - 1440 * Re ? u : void 0;
    }
  }
  if (o === void 0) return;
  const c = t - o, d = e === "°F" ? 0.18 : 0.1;
  return Math.abs(c) + 1e-8 < d ? "steady" : c > 0 ? "up" : "down";
}
class Ht {
  source;
  timer;
  redraw;
  direction;
  path = "";
  reason = "";
  constructor(e) {
    this.redraw = e;
  }
  sync(e, t, n = 0, s = !0) {
    const o = O(e?.states, t), a = o?.attributes.unit_of_measurement, c = this.source;
    if (c) {
      const r = O(e?.states, c.id);
      (e?.connected === !1 || pe(ne(r)) === void 0 || r?.attributes.unit_of_measurement !== c.unit) && ws(c);
    }
    if (!t || !e?.callWS || e.connected === !1 || typeof a != "string" || !a || pe(ne(o)) === void 0) {
      this.reset(), this.publish(void 0, t ? !e?.callWS || e.connected === !1 ? "Historique indisponible." : "Mesure ou unité indisponible." : "Choisissez un capteur.");
      return;
    }
    const d = e.connection ?? e.callWS;
    if (this.source?.id !== t || this.source.unit !== a || this.source.session !== d || this.source.hours !== n || this.source.trend !== s)
      this.reset(), this.source = { id: t, unit: a, session: d, hass: e, hours: n, trend: s }, this.publish(void 0, "Lecture de l’historique…"), this.refresh(this.source);
    else {
      const r = this.source.hass.states?.[t] !== o;
      if (this.source.hass = e, this.source.extended && this.source.read) {
        const l = Date.parse(o?.last_changed ?? o?.last_updated ?? "");
        (!Number.isFinite(l) || l <= this.source.read.end) && this.updatePath(this.source);
      }
      r && s && this.updateDirection(this.source);
    }
  }
  reset() {
    (this.path || this.direction) && this.redraw(), this.path = "", this.source = void 0, clearTimeout(this.timer), this.direction = void 0;
  }
  async refresh(e) {
    const t = xs(e), n = await t.entries;
    this.source === e && (e.batch = n, e.read = t, this.timer = setTimeout(() => {
      this.refresh(e);
    }, dt), e.hours && this.updatePath(e), e.trend && this.updateDirection(e));
  }
  updatePath(e) {
    const { batch: t, read: n } = e;
    if (!t || !n) return;
    const s = Ge.get(e.session)?.get(e.id) ?? -1 / 0, o = e.hass.states?.[e.id], a = t.points.at(-1), c = Date.parse(o?.last_changed ?? o?.last_updated ?? ""), d = H(a) && typeof a.lu == "number" && c <= a.lu * 1e3 + 1 && pe(a.s) === pe(ne(o));
    e.extended = d;
    const r = `${e.hours}:${d}:${s}:${e.unit}`;
    if (!n.paths.has(r)) {
      const u = s === -1 / 0 ? t.points : t.points.filter((h) => H(h) && typeof h.lu == "number" && h.lu * 1e3 > s);
      n.paths.set(r, pn(u, e.unit, n.end, e.hours, d ? pe(ne(o)) : void 0));
    }
    const l = n.paths.get(r);
    l !== this.path && (this.path = l, this.redraw());
  }
  updateDirection(e) {
    const t = O(e.hass.states, e.id), n = pe(ne(t));
    if (!e.batch) return;
    const s = Date.parse(t?.last_changed ?? t?.last_updated ?? ""), o = Date.now(), a = Number.isFinite(s) && (s > o || s < o - 1440 * Re && Date.parse(t?.last_updated ?? t?.last_changed ?? "") < o - 1440 * Re), c = Ge.get(e.session)?.get(e.id), d = e.batch.baseline;
    let r = 0, l = d.length;
    for (; r < l; ) {
      const p = Math.floor((r + l) / 2), b = d[p];
      H(b) && typeof b.lu == "number" && b.lu * 1e3 <= o - Zt ? r = p + 1 : l = p;
    }
    const u = d[r - 1], h = H(u) && typeof u.lu == "number" && u.lu * 1e3 > (c ?? -1 / 0) ? [u] : [], y = n === void 0 || a ? void 0 : ks(h, e.unit, n, o, s);
    this.publish(y, y ? "" : a ? "Mesure périmée." : e.batch.points.length ? "Pas de référence continue depuis au moins 5 min dans la même unité." : "Historique Recorder vide ou inaccessible.");
  }
  publish(e, t = "") {
    e === this.direction && this.reason === t || (this.direction = e, this.reason = t, this.redraw());
  }
}
const dn = "#ffd8a4";
function As({ attributes: i }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: n, rgb_color: s } = i;
  if (e === "color_temp" || e === void 0) {
    const o = typeof t == "number" && t > 0 ? t : typeof n == "number" && n > 0 ? 1e6 / n : void 0;
    if (o && Number.isFinite(o)) {
      const a = Math.max(0, Math.min(1, (o - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * a)}, ${Math.round(169 + 61 * a)}, ${Math.round(96 + 159 * a)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && s.some((o) => o > 0) ? `rgb(${s.join(", ")})` : dn;
}
function Ss(i, e) {
  const t = /* @__PURE__ */ new Map(), n = i?.connected === !1 ? void 0 : i?.states, s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  function a(u) {
    const h = O(n, u)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((y) => typeof y == "string" && y.startsWith("light.") && y !== u) : [];
  }
  function c(u, h) {
    if (!(u === h || o.has(u))) {
      o.add(u);
      for (const y of a(u)) c(y, h);
    }
  }
  function d(u) {
    if (s.has(u)) return;
    s.add(u);
    const h = O(n, u);
    if (!h) return;
    const y = a(u), p = y.filter((b) => ["on", "off"].includes(O(n, b)?.state ?? ""));
    if (p.length && (p.length === y.length || h.state !== "on")) p.forEach(d);
    else if (h.state === "on") {
      t.set(u, h);
      for (const b of y) c(b, u);
    }
  }
  e.forEach(d);
  let r = 0;
  const l = /* @__PURE__ */ new Set();
  for (const [u, h] of t) {
    if (o.has(u)) continue;
    const { brightness: y, color_mode: p, supported_color_modes: b } = h.attributes, _ = !(p === "onoff" || Array.isArray(b) && b.length === 1 && b[0] === "onoff") && typeof y == "number" && Number.isFinite(y) ? Math.max(0, Math.min(255, y)) / 255 : 0.75;
    r = Math.max(r, _), _ > 0 && l.add(As(h));
  }
  return { power: r, color: l.size === 1 ? [...l][0] : dn };
}
const Cs = fe`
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
`, Si = 184, Ci = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", steady: "mdi:arrow-right" };
class Ms extends Oe {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new vs(this);
  temperatureTrend = new Ht(() => this.requestUpdate());
  humidityHistory = new Ht(() => this.requestUpdate());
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
  viewportBlockInsets = 0;
  observer;
  static getConfigElement() {
    return document.createElement(zt);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Ot, openings: {} };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = Gi(e), this.bandWidths = {}, this.shortcuts = Pt(void 0, this.config).filter((o) => o.domain === "climate" || o.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const n = ve(this.config) === "immersive";
    this.compact = n || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.climate?.display || !!this.config.history?.style && this.config.history.style !== "off" || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((o) => o.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !n);
    const s = this.config.background;
    this.image = n ? s?.cozy ? { ...s, zones: Dn(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const $ = Fn(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify($) && (this.lights = $, this.requestUpdate());
    }
    const n = e.lighting || e.climate ? Pt(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(n) && (this.controls = n);
    const s = O(t?.areas, e.area), o = tt(t?.areas, e.area), a = e.name?.trim(), c = e.show_name === !1 ? void 0 : a || o || "Pièce", d = It(t, e.area), r = Te(e), l = ve(e) === "standard" && e.illumination && e.illumination !== "none", u = e.color_icon ?? e.lighting?.show_indicator ?? !0, h = e.lighting || r === "light" || l || u ? Gt(t, e.area, e.lighting ?? {}) : [], y = e.lighting?.global_entity && e.lighting.entities === void 0 ? h.filter(($) => $.global) : h, p = h[0]?.id, b = O(t?.states, p), v = b?.attributes.icon, _ = r === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : r === "custom" ? e.area_icon?.trim() : r === "light" ? typeof v == "string" && v.trim() ? v : O(t?.entities, p)?.icon || void 0 : void 0, x = Ss(t, y.map(({ id: $ }) => $)), k = {
      presentation: e.presentation ?? Ot,
      title: c,
      area: e.show_area !== !1 && o !== c ? o : void 0,
      icon: _,
      iconEntity: r === "light" && !_ ? b : void 0,
      hasLightIconSlot: r === "light" && !!p,
      iconOn: u && x.power > 0,
      iconColor: u && x.power > 0 ? x.color : void 0,
      illumination: l ? x : void 0,
      metrics: is(e).flatMap(($) => {
        const f = e.metrics?.[$.key], S = [], A = nn(t, $, f, s, d, S);
        if (f?.active_only && !A.active) return [];
        if (f?.opening_visibility === "open" && A.opening !== "open") return [];
        const M = this.compact && !f?.content && (!f?.mode || f.mode === "auto"), T = M ? {
          ...f,
          content: "icon",
          mode: $.key === "temperature" ? "value" : "auto"
        } : f;
        M && $.key === "humidity" && !f?.icon && !A.unavailable && (A.icon = "mdi:water-outline");
        const I = A.value, L = `${$.label} : ${I}`;
        if (this.compact && $.domain === "sensor" && !A.unavailable) {
          A.value = A.compactValue = A.value.replace(/\s+(?=[°%])/g, "").replace(/°C$/, "°");
          const ae = $.key === "humidity" && O(t?.states, S[0]);
          ae && ae.attributes.unit_of_measurement === "%" && (A.value = A.compactValue = `${Math.round(Number(ae.state))}%`);
        }
        const W = $.key === "humidity", R = $.key === "temperature" ? f?.precision ?? 1 : 0, U = `−88${R ? `,${"8".repeat(R)}` : ""}`, oe = this.compact ? lt($, {
          ...A,
          icon: $.icon,
          statusIcon: void 0,
          value: $.domain === "sensor" ? W ? "100%" : `${U}°${A.value.endsWith("°F") ? "F" : ""}` : "Indisponible",
          compactValue: $.domain === "sensor" ? W ? "100%" : `${U}°${A.value.endsWith("°F") ? "F" : ""}` : "Indisp."
        }, T, !0) : void 0;
        return [{
          ids: S,
          field: $.field,
          description: L,
          value: A.unavailable ? void 0 : I,
          opening: A.opening,
          console: f?.mode === "console",
          history: $.domain === "sensor" ? "history" : void 0,
          variants: lt($, A, T, this.compact),
          sizing: oe
        }];
      })
    };
    if (this.compact) {
      const $ = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      k.metrics.sort((f, S) => $.findIndex((A) => A === f.field) - $.findIndex((A) => A === S.field));
    }
    for (const $ of Xi(t, e)) {
      const { status: f, icon: S, label: A, description: M } = ds(t, $);
      $.visibility === "open" && f === "closed" || k.metrics.push({
        field: `opening:${$.entity}`,
        ids: [$.entity],
        description: `${A} : ${M}`,
        opening: f,
        legacyGroup: $.legacy_group,
        variants: [{ kind: "icon", icon: S }]
      });
    }
    if (!this.compact && k.metrics.some(($) => $.legacyGroup)) {
      const $ = (f) => {
        const S = te.findIndex((A) => A.field === f.field || A.key === f.legacyGroup);
        return S === -1 ? te.length : S;
      };
      k.metrics.sort((f, S) => $(f) - $(S));
    }
    const C = JSON.stringify(k);
    C !== this.signature && (this.signature = C, this.compact || (this.measuredLayout = void 0), this.room = k);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : Si / 50;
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
    this.observeViewport();
  }
  willUpdate() {
    this.focusedBandItem = this.shadowRoot?.activeElement?.dataset.bandFocus;
  }
  updated(e) {
    this.syncTrend();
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
      const s = n === "temperature" && yi(e), o = t?.style && t.style !== "off" && t[n] !== !1 && t.opacity !== 0 ? t.period ?? 6 : 0, a = n === "temperature" ? this.temperatureTrend : this.humidityHistory, c = (s || o) && ie(e?.metrics?.[n]) && this.isConnected ? this.room?.metrics.find((d) => d.field === `show_${n}`)?.ids[0] : void 0;
      a.sync(this.homeAssistant, c, o, s);
    }
  }
  graph(e, t = !1) {
    const n = this.config?.history, s = e === "temperature" ? this.temperatureTrend.path : this.humidityHistory.path;
    return !s || !n?.style || n.style === "off" || n[e] === !1 || t !== (n.style === "mini") ? g : m`<svg class="history" data-style=${n.style} data-measure=${e} aria-hidden="true"
      style=${Y({ color: n[`${e}_color`] ?? Ei[e], opacity: String((n.opacity ?? 42) / 100) })}
      viewBox="0 0 1000 100" preserveAspectRatio="none" fill="none">
      <path d=${s} vector-effect="non-scaling-stroke" stroke="currentColor" stroke-linecap="round"
        stroke-width=${n.style === "wave" ? 11 : 1.35}/></svg>`;
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const n = new ResizeObserver((s) => {
      if (this.observer === n) {
        for (const { target: o, contentRect: { width: a, height: c }, borderBoxSize: d, contentBoxSize: r } of s)
          if (o === e) {
            const l = Math.max(0, (d[0]?.blockSize ?? c) - (r[0]?.blockSize ?? c));
            (a !== this.viewportSize?.width || c !== this.viewportSize.height || l !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: a, height: c }, this.viewportBlockInsets = l;
          }
        this.measureLayout();
      }
    });
    this.observer = n, n.observe(e), n.observe(t);
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: n, area: s } = this.room, o = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let a = 0;
    const c = e.map(({ variants: x }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: x.map(() => o[a++].offsetWidth + 1)
    }));
    if (this.compact) {
      const x = Object.fromEntries(e.map(({ field: C }, $) => [C, c[$].widths])), k = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (k !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(x)) && (this.headingWidth = k, this.bandWidths = x, this.requestUpdate());
      return;
    }
    const { width: d, height: r } = this.viewportSize, l = r - 2 * G.padding, u = this.controls?.length ?? 0, h = (n ? G.titleHeight + G.gap : 0) + (e.length ? G.metricHeight + G.gap : 0), y = Math.max(1, Math.floor((l - h + 1) / 42)), p = Math.max(1, Math.floor((d - 4) / 328)), b = u && d > 0 && r > 0 ? Math.min(r, Math.max(1, Math.min(
      l,
      d < 142 ? 40 : Math.min(y, Math.ceil(u / p)) * 42 - 1
    ))) : 0, v = r - (b ? b + G.gap : 0);
    this.equipmentHeight !== b && (this.equipmentHeight = b);
    const _ = rs({ width: d, height: v }, c, t, !!n, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(_) && (this.measuredLayout = _);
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
  shortcut(e, t, n, s = !0, o = !1) {
    const { id: a, domain: c, commands: d, label: r, compactIcon: l, indicator: u, compactValue: h, compactRange: y, power: p } = e, b = d.filter((w) => w.key === "on" || w.key === "off"), v = s && c === "light" && b.length > 0 && !this.config?.lighting?.tap_details, _ = (w) => {
      this.inEditor() || this.panel.details(a, w);
    }, { pending: x, message: k } = this.panel.feedback(a), C = v ? b.length === 1 ? b[0].label : "Marche / arrêt" : "Détails", $ = v ? O(this.homeAssistant?.states, a)?.state : void 0, f = `${C}:${$ ?? ""}`, S = e.readings.filter((w) => w.inline), A = o ? void 0 : S.find((w) => w.kind === "mode"), M = this.config?.climate?.display && this.config.climate.display !== "target" ? void 0 : S.find((w) => w.kind === "setpoint"), T = c === "climate" && this.config?.climate?.display, I = T ? e.bandMode : A ? e.mode : void 0, L = T || A?.automatic, W = S.some((w) => w.kind === "power") && p ? p === "on" ? "Allumé" : "Éteint" : void 0, R = h ?? y?.join(" – "), U = [`${C} — ${n?.title ?? r}`, I?.label ?? W, R].filter(Boolean).join(" · "), oe = e.available ? c === "climate" && !A && !T ? "mdi:thermostat" : l ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", ae = t && (T === "target" || M?.automatic) ? y : void 0, le = A && !L ? t ? A.normal : A.narrow : void 0, ft = !o && (c === "light" || T || !le && (!t || !M || !!A)), ke = (w, E) => {
      const q = w.getBoundingClientRect();
      return E.clientX >= q.left && E.clientX < q.right && E.clientY >= q.top && E.clientY < q.bottom;
    }, Ke = m`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${a}
      style=${Y({ "--lamp": n ? this.room?.iconColor : u, "--hvac": I?.color })}
      ?data-on=${n ? n.on : !!u}
      data-hvac-mode=${I?.key ?? g}
      ?data-setpoint-slot=${t && c === "climate" && !le && (T || A || !e.available) && !(ae && L)}
      data-light-state=${p ?? g}
      title=${k ?? U}
      aria-label=${U} aria-busy=${String(x)} ?disabled=${this.inEditor()}
      @pointerdown=${(w) => {
      if (this.cancelHold(), this.cancelTap = !w.isPrimary || w.button !== 0, this.pressed = w.isTrusted && !this.cancelTap ? { target: w.currentTarget, action: f } : void 0, this.cancelTap || !w.isTrusted || !v) return;
      const E = w.currentTarget;
      E.setPointerCapture(w.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), E.isConnected && ke(E, w) && !this.config?.lighting?.disable_hold && _(E);
      }, 500);
    }}
      @pointermove=${(w) => {
      this.hold && !ke(w.currentTarget, w) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(w) => {
      ke(w.currentTarget, w) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(w) => {
      this.cancelTap && w.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(w) => w.preventDefault()}
      @keydown=${(w) => {
      (w.key === "ArrowDown" || w.key === "ContextMenu") && (w.preventDefault(), _(w.currentTarget)), w.repeat && w.preventDefault();
    }}
      @click=${(w) => {
      w.stopPropagation();
      const E = this.pressed?.target === w.currentTarget && this.pressed?.action === f;
      if (this.pressed = void 0, !w.isTrusted || w.detail && (this.cancelTap || !E) || this.inEditor()) return;
      if (!v) return _(w.currentTarget);
      const q = O(this.homeAssistant?.states, a)?.state;
      q !== "on" && q !== "off" || this.panel.activate(
        w,
        a,
        q === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${n ? n.icon : ft && !(ae && L) ? m`<ha-icon aria-hidden="true"
          .icon=${x ? "mdi:clock-outline" : oe}></ha-icon>` : g}
        ${le ? de(le, !1, " :") : g}
        ${t && L && I && (this.config?.climate?.display === "mode" || !this.config?.climate?.display && I.key === "off") ? m`<span>${I.key === "heat_cool" ? "Chaud / froid" : I.label}</span>` : g}
        ${ae ? m`<span class="band-dual" aria-hidden="true">${ae.map((w, E) => m`
          <span data-tone=${E === 0 ? "heat" : "cool"}>
            ${L && (I?.key === "heat_cool" || this.config?.climate?.display === "target") ? m`<ha-icon .icon=${E === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : g}${w}
          </span>`)}</span>` : t && R && T === "target" ? m`<span>${R}</span>` : t && M && R ? M.automatic ? m`<span>${R}</span>` : de(M.normal, !1, " :") : g}
        ${t && c === "climate" && !this.config?.climate?.display ? S.filter((w) => w.kind === "equipment-temperature" && !w.automatic).map((w) => de(w.normal, !1, " :")) : g}
    </button>`;
    return Fe(a, c === "light" ? m`<div class="light-shortcuts" ?data-room-identity=${!!n}
       ?data-identity-icon=${n && n.icon !== g}>
       ${Ke}
       ${n?.contents}
       ${t && !n ? this.lightReadingShortcut(e) : g}
    </div>` : Ke);
  }
  lightReadingShortcut(e) {
    const { id: t, label: n, compactValue: s, power: o } = e, a = this.config?.lighting?.display;
    if (this.config?.lighting?.information === !1) return g;
    if (a) return m`<button type="button" class="brightness-shortcut" aria-haspopup="dialog"
      aria-label=${`Éclairage : ${n} · ${o === "on" ? s ?? "Allumé" : o === "off" ? "Éteint" : "Indisponible"}`}
      data-band-focus=${`${t}:brightness`} ?disabled=${this.inEditor()}
      @click=${(h) => this.panel.details(t, h.currentTarget)}>
      ${a !== "value" ? m`<ha-icon .icon=${e.compactIcon ?? "mdi:help-circle-outline"}></ha-icon>` : g}
      ${a !== "icon" ? s ?? (o === "on" ? "On" : o === "off" ? "Off" : "—") : g}</button>`;
    const c = e.readings.filter((h) => h.inline), d = c.some((h) => h.kind === "brightness"), r = c.filter((h) => h.kind === "brightness" || !h.automatic || h.kind === "power" && !d), l = !e.available && (ie(this.config?.lighting?.readings?.power) || ie(this.config?.lighting?.readings?.brightness)), u = o === "on" ? "Allumé" : o === "off" ? "Éteint" : void 0;
    return r.length || l ? m`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + n, u, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(h) => {
      this.inEditor() || this.panel.details(t, h.currentTarget);
    }}>${r.map((h) => h.automatic ? h.kind === "brightness" ? s : u : de(h.normal, !1, " :"))}${l ? "Indisp." : g}</button>` : g;
  }
  renderBand(e, t, n) {
    const s = this.controls ?? [], o = s.filter((w) => w.domain === "climate" ? t.climate?.information !== !1 : w.id === t.lighting?.global_entity && (t.lighting.information !== !1 || !!e.title || !!e.area || !!t.room_icon)), a = s.filter((w) => w.domain === "light");
    t.lighting?.information && !t.lighting.global_entity && a.length === 1 && o.push(a[0]);
    const c = t.show_more === !1 && t.lighting?.information === void 0 && !o.some((w) => w.domain === "light") ? s.find((w) => w.domain === "light") : void 0;
    c && o.unshift(c);
    const d = s, r = o.find((w) => w.domain === "light"), l = this.inEditor(), u = [], h = e.icon ? m`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? m`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? m`<span class="area-icon" aria-hidden="true"></span>` : g, y = !!t.room_icon || Te(t) === "none", p = !e.icon && !e.iconEntity, b = !e.title && !e.area && r && y && p ? e.hasLightIconSlot ? "Éclairage" : r.label : void 0, v = [e.title, e.area].filter(Boolean).join(" · ") || b || (t.room_icon && h !== g ? r?.label || "Pièce" : ""), _ = r ? this.lightReadingShortcut(r) : g;
    if (!r && t.lighting?.information && a.length > 1 && ie(t.lighting.readings?.power)) {
      const w = a.filter((D) => D.power === "on").length, E = t.lighting.display ?? "both", q = E === "both" ? 68 : 44;
      u.push({ key: "light-reading", minimum: q, width: q, priority: 5, render: () => m`
        <button class="brightness-shortcut" type="button" aria-label="Détails des éclairages" ?disabled=${l}
          @click=${(D) => this.panel.details(a[0].id, D.currentTarget)}>
          ${E !== "value" ? m`<ha-icon .icon=${w ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"}></ha-icon>` : g}
          ${E !== "icon" ? a.every((D) => D.available) ? `${w}/${a.length}` : "—" : g}
        </button>` });
    }
    const x = o.find((w) => w.domain === "climate"), k = t.climate?.hide_icon_when_off === !0 && x?.available === !0 && O(this.homeAssistant?.states, x.id)?.state === "off", C = n.width < 225 ? 58 : h !== g ? 84 : 62, $ = h === g ? 16 : 43;
    v && u.push({
      key: "title",
      minimum: C,
      width: C,
      priority: 1,
      preferred: Math.max(C, this.headingWidth + $),
      fallback: !!r,
      render: () => {
        const w = m`<div class="identity" ?data-icon-pending=${b && e.hasLightIconSlot}
        title=${v}>
        ${e.title ? m`<h2>${e.title}</h2>` : g}
        ${e.area ? m`<div class="area">${e.area}</div>` : g}
        ${b ? m`<span>${b}</span>` : g}
      </div>`;
        return r ? this.shortcut(
          r,
          !1,
          { contents: w, icon: h, on: e.iconOn, title: v },
          !c
        ) : m`<div class="static-identity" ?data-on=${e.iconOn}>
          ${h}
          ${w}
        </div>`;
      }
    });
    for (const w of e.metrics) {
      const { ids: E, description: q, variants: D, field: P, history: K } = w, B = this.bandWidths[P];
      if (w.console || !B || !E.length && !w.value) continue;
      const Ye = P === "show_temperature" && yi(t) && w.value ? this.temperatureTrend.direction : void 0, Jt = D.map((Q, ce) => ({ variant: Q, width: Math.max(44, B[ce]), trend: void 0 })), Kt = Ye ? [
        ...Jt.flatMap(({ variant: Q }, ce) => Q.value || Q.kind === "icon" ? [{ variant: Q, width: Math.max(44, B[ce] + 17), trend: Ye }] : [])
      ] : Jt, bt = Kt.map((Q) => Q.width), Yt = Ye === "up" ? "en hausse" : Ye === "down" ? "en baisse" : "stable";
      u.push({
        key: P,
        minimum: Math.min(...bt),
        width: bt[0],
        alternatives: bt,
        priority: P === "show_temperature" ? 2 : P === "show_humidity" ? 4 : P === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: Q, trend: ce } = Kt.find((yt) => yt.width <= T.widths.get(P));
          return m`
          <button type="button" data-metric=${P} data-band-focus=${P} class="metric" data-opening=${w.opening ?? g}
            data-opening-entity=${P.startsWith("opening:") ? E[0] : g}
           title=${ce ? `${q} · Tendance ${Yt}` : q}
          data-variant=${Q.kind}
           aria-label=${ce ? `${q} · Tendance ${Yt}` : q} ?disabled=${l || !E.length}
           @click=${(yt) => E.length === 1 ? this.moreInfo(E[0], K) : this.panel.details("room", yt.currentTarget)}>
           <span class="metric-body" aria-hidden="true">${de(Q)}
             ${ce ? m`<span class="trend" data-trend=${ce}>
               <ha-icon .icon=${Ci[ce]}></ha-icon>
             </span>` : g}
           </span>
           ${Q.value && P === "show_temperature" ? this.graph("temperature", !0) : Q.value && P === "show_humidity" ? this.graph("humidity", !0) : g}
        </button>`;
        }
      });
    }
    for (const w of o) {
      if (w === r && v) continue;
      const E = w === x && k;
      if (E && t.climate?.display) continue;
      const q = w.readings.some((B) => B.inline && (B.kind === "setpoint" && (w.compactValue || w.compactRange) || B.kind === "equipment-temperature" && !B.automatic));
      if (E && !q) continue;
      const D = w.domain === "light" ? _ !== g : t.climate?.display ? t.climate.display === "mode" ? !!w.bandMode : t.climate.display === "target" && !!(w.compactRange || w.compactValue) : E ? q : t.climate?.show_target_temperature !== !1 && ie(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ie(t.climate.readings.current_temperature), P = w.domain === "climate" && !t.climate?.display && w.readings.some((B) => B.inline && !B.automatic), K = t.climate?.display === "mode" ? 144 : P || (t.metrics?.temperature?.precision ?? 1) > 1 ? 106 : 84;
      u.push({
        key: w.domain,
        minimum: E ? K : 44,
        width: D ? w.domain === "climate" ? K : 106 : 44,
        priority: w === r ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !E,
        render: (B) => this.shortcut(w, B && D || P, void 0, w !== c, E)
      });
    }
    if (v && _ !== g) {
      const w = t.lighting?.display ? t.lighting.display === "both" ? 72 : 48 : Object.values(t.lighting?.readings ?? {}).some((E) => ie(E) && (E.content || E.mode && E.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: w,
        width: w,
        priority: 7,
        render: () => _
      });
    }
    const f = e.metrics.some((w) => w.console), S = d.some((w) => w.commands.length || w.readings.length || !w.available && (w.domain === "light" ? t.lighting?.enabled !== !1 : t.climate?.enabled !== !1));
    if (!u.length && !d.length && !f)
      return this.image ? m`<div class="art">${gi(this.image, this.lights)}</div>` : g;
    const A = r && !l ? this.panel.feedback(r.id).message : void 0;
    t.show_more !== !1 && u.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => m`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
         title="Détails" ?disabled=${l}
         @click=${(w) => this.panel.details(d[0]?.id ?? "room", w.currentTarget)}>…</button>` });
    const M = () => {
      if (t.indicator_order?.length || t.openings?.items?.length || e.metrics.some((w) => w.field.startsWith("opening:"))) {
        const w = ["title", ...Tt(t, !v), "more", "console"], E = new Map(
          e.metrics.filter((P) => P.legacyGroup).map((P) => [P.field, P.legacyGroup])
        ), q = (P) => {
          if (P === "light" || P === "light-reading") return "lighting";
          const K = P.startsWith("opening:") ? E.get(P) ?? "openings" : P.startsWith("show_") ? P.slice(5) : P, B = t.indicator_order;
          return Et(K) && B?.includes("openings") && !B.includes(K) ? "openings" : K;
        }, D = (P) => {
          const K = q(P), B = E.get(P) ?? P.slice(5);
          return w.indexOf(K) * 3 + (K !== "openings" || B === "doors" ? 0 : B === "windows" ? 1 : 2);
        };
        u.sort((P, K) => D(P.key) - D(K.key));
      }
      return $i(n, t.band, u, !!this.image);
    };
    let T = M();
    if (k && x && t.climate?.enabled !== !1 && !T.widths.has("climate") && t.show_more === !1 && !(r && T.widths.has(v ? "title" : "light"))) {
      const w = u.findIndex((q) => q.key === "climate"), E = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => m`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${x.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${l}
          @click=${(q) => this.panel.details(x.id, q.currentTarget)}>Climat</button>`
      };
      w >= 0 ? u.splice(w, 1, E) : u.push(E), T = M();
    }
    const I = r && r !== c && !t.lighting?.tap_details && r.commands.some((w) => w.key === "on" || w.key === "off"), L = r && T.widths.has(v ? "title" : "light") && (!I || !t.lighting?.disable_hold), W = T.widths.has("climate") || T.widths.has("light-reading") || L;
    t.show_more === !1 && !W && (f || S) && (u.push({ key: "console", minimum: 44, width: 72, priority: 0, fallback: !0, render: (w) => m`
        <button type="button" class="console-access" data-band-focus="console" aria-label=${f ? "Ouvrir la console de la pièce" : "Commandes de la pièce"}
          aria-haspopup="dialog" ?disabled=${l}
          @click=${(E) => this.panel.details(f ? "room" : d[0]?.id ?? "room", E.currentTarget)}>
           ${w ? f ? "Détails" : "Réglages" : f ? "Infos" : "Régler"}
        </button>` }), T = M());
    const { side: R, overlay: U, padding: oe, blockPadding: ae, size: le } = T, ft = !this.image && t.band !== "side" && n.width >= 225 && $i({ width: n.width, height: 104 }, t.band, u, !1).rows.length === 2, ke = (w) => {
      const E = u.find((D) => D.key === w), q = T.widths.get(w);
      return m`<div class=${w === "title" ? "band-identity" : "cell"} data-band-group=${w}
        style=${Y({ width: `${q}px` })}>${E.render(q === E.width)}</div>`;
    }, Ke = m`<div class="room-summary">
      ${v ? m`<strong>${v}</strong>` : g}
       ${e.metrics.map(({ description: w, ids: E, history: q }) => m`
        ${E.length === 1 ? g : m`<span>${w}</span>`}
        ${E.map((D) => Fe(D, m`
           <button type="button" ?disabled=${l} @click=${() => this.moreInfo(D, q)}>
            ${E.length === 1 ? w : D}
          </button>`))}`)}
    </div>`;
    return m`
      ${this.image ? m`<div class="art" style=${Y({
      bottom: !R && !U ? `${le}px` : void 0,
      right: R ? `${le}px` : void 0
    })}>${gi(this.image, this.lights)}</div>` : g}
       ${T.rows.length ? m`<div class="band" ?data-side=${R} ?data-overlay=${U} ?data-immersive=${!!this.image}
        ?data-two-rows=${ft}
        style=${Y({
      "--lamp": e.iconColor,
      width: R ? `${le}px` : void 0,
      height: R ? void 0 : `${le}px`,
      padding: `${ae}px ${oe}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${this.graph("temperature")}${this.graph("humidity")}
        ${T.rows.map((w) => {
      const E = w.filter((q) => q !== "title");
      return m`<div class="band-row">
            ${w.includes("title") ? ke("title") : g}
            ${E.length ? m`<div class="band-indicators">${ge(E, (q) => q, ke)}</div>` : g}
          </div>`;
    })}
        <span class="sr-only" role="status">${A}</span>
       </div>` : g}
      ${this.panel.render(
      d,
      l,
      this.homeAssistant,
      n.width,
      n.height,
      e.title,
      (w, E, q, D) => {
        this.panel.activate(
          w,
          E,
          q,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          D
        );
      },
      Ke,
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
    return ns("Noctis Room Card", m`
      ${e?.illumination && this.config ? m`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${Y({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : g}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? m`<div class="heading-probe" style=${Y({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? m`<b>${e.title}</b>` : g}${e.area ? m`<small>${e.area}</small>` : g}
          </div>` : g}
          ${e?.metrics.map(({ field: s, variants: o, sizing: a }) => (a ?? o).map((c) => m`
            <div class="metric-body" data-probe-metric=${s}>${de(c, !0)}</div>
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? m`
        <div class="content" style=${Y({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": n ? `${n + G.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - n - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? m`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? m`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? m`
            <ul class="metrics" role="list" style=${Y({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: o }) => {
      const a = e.metrics[s], c = a.variants[o];
      return m`
                   <li class="metric" data-metric=${a.field} data-variant=${c.kind} data-opening=${a.opening ?? g}
                      data-opening-entity=${a.field.startsWith("opening:") ? a.ids[0] : g}
                      title=${a.description}>
                     <div class="metric-body" aria-hidden="true">${de(c)}
                       ${a.field === "show_temperature" && this.temperatureTrend.direction ? m`
                           <ha-icon aria-hidden="true" .icon=${Ci[this.temperatureTrend.direction]}
                             class="trend" data-trend=${this.temperatureTrend.direction}></ha-icon>` : g}
                     </div>
                    <span class="sr-only">${a.description}</span>
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && n && this.controls ? m`
        <div class="equipment-slot" style=${Y({ "--equipment-height": `${n}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * G.padding,
      n,
      e?.title,
      (s, o, a, c) => {
        this.panel.activate(s, o, a, this.config, () => this.homeAssistant, this.inEditor(), c);
      },
      void 0,
      this.ambient(),
      this.config?.show_more
    )}
        </div>
      ` : g}
    `);
  }
  static styles = [Ji, ss, Jn, $s, fe`
    .history { pointer-events:none; position:absolute; inset:0; width:100%; height:100% }
    .history[data-style=wave] { filter:blur(7px) }
    .history[data-style=relief] { filter:drop-shadow(0 0 2px currentColor) }
    .band-row { position:relative }
    .band:has(> .history) .band-row { text-shadow:0 1px 3px var(--noctis-surface),0 0 5px var(--noctis-surface) }
    .band button.metric:has(.history) { flex-direction:column; align-items:flex-end; justify-content:center; gap:1px }
    .history[data-style=mini] { position:static; width:min(100%,52px); height:13px; flex:none }
    :host {
      --noctis-intrinsic-height: ${re(Si)}px;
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
      gap: ${re(G.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${re(G.padding)}px;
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
      --noctis-border:#75809a;
      --noctis-panel:#091224cc;
    }
    ha-card, .viewport { container-type:size }
    .viewport:has([data-controls]) {
      border-width:min(var(--ha-card-border-width,1px),30cqmin);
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
      inset-inline: min(${re(G.padding)}px, 10cqw);
      inset-block-end: min(${re(G.padding)}px, 10cqh);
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
      line-height: ${re(G.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${re(G.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${re(G.gap)}px;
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
      block-size: ${re(G.metricHeight)}px;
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
    }

    .measure-strip .metric-body {
      flex: none;
    }

    .sr-only {
      inline-size: 1px;
      block-size: 1px;
      clip-path: inset(50%);
    }
  `, as, Cs];
}
function Se(i) {
  return Object.entries(i).map(([e, t]) => m`<option value=${e}>${t}</option>`);
}
function N(i) {
  return i.currentTarget.value;
}
class zs extends Oe {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = Gi(e);
  }
  connectedCallback() {
    super.connectedCallback(), this.requestUpdate(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  trend = new Ht(() => this.requestUpdate());
  disconnectedCallback() {
    super.disconnectedCallback(), this.trend.reset();
  }
  updated() {
    const e = this.config, t = e?.metrics?.temperature;
    if (this.isConnected && e && e.ambient_enabled !== !1 && e.show_temperature !== !1 && j(t) && t?.mode !== "console" && (t?.show_trend ?? e.show_temperature_trend) !== !1) {
      const n = [];
      nn(
        this.hass,
        te[0],
        t,
        O(this.hass?.areas, e.area),
        It(this.hass, e.area),
        n
      );
      const s = e.history;
      this.trend.sync(this.hass, n[0], s?.style && s.style !== "off" && s.temperature !== !1 && s.opacity !== 0 ? s.period ?? 6 : 0);
    } else this.trend.reset();
    for (const n of this.renderRoot.querySelectorAll("select[data-value]"))
      n.value = n.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, un(this, e);
  }
  selector(e, t, n, s, o) {
    return this.hass && customElements.get("ha-selector") ? m`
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
  picker(e, t, n, s, o, a = !0, c, d) {
    const r = (f) => typeof c == "string" ? f === c : c?.has(f), l = xt(this.hass, t, this.config?.area).filter((f) => !r(f.id)), u = l.filter((f) => f.local && f.matching), h = typeof t != "string" && Ki(t, It(this.hass, this.config?.area)), y = typeof t != "string" && qt(t, O(this.hass?.areas, this.config?.area)), p = t === "light" || t === "climate", b = p ? Je(this.hass, this.config?.area).filter((f) => f.startsWith(`${t}.`)) : t === "opening" ? Qi(this.hass, this.config?.area) : [], v = t === "opening" ? b : u.map((f) => f.id), _ = p ? ct(this.hass, this.config?.area, t).filter((f) => !r(f)) : y ? [y] : v.length === 1 ? v : [], x = n ?? (a ? _ : []), k = this.searches.get(e) ?? "", C = this.advanced.has(e), $ = l.filter((f) => !x.includes(f.id) && (C || f.matching) && f.label.toLowerCase().includes(k.toLowerCase()));
    return m`<div class="picker">
      <strong>${e}</strong>
      ${n === void 0 && !y && h ? m`<small>Contact non identifié dans la zone. Vérifiez la sélection.</small>` : g}
      ${n === void 0 && y ? m`<small>Référence définie dans Home Assistant.</small>` : g}
      ${n === void 0 && !y && a && (p ? b.length : v.length) > 1 ? m`<small role="status">Plusieurs entités dans la zone. Vérifiez l’ancien choix automatique et sélectionnez une source.</small>` : g}
      ${d ? g : x.length ? x.map((f) => m`<div class="chosen">
        <span>${n === void 0 ? "Zone · " : ""}${l.find((S) => S.id === f)?.label ?? f}</span>
        <button type="button" aria-label=${`Retirer ${f}`} @click=${() => o(x.filter((S) => S !== f))}>×</button>
      </div>`) : m`<small>Aucune sélection</small>`}
      ${l.length > 10 || k ? m`<input type="search" aria-label=${`Rechercher : ${e}`} placeholder="Rechercher dans toutes les zones"
        .value=${V(k)} @input=${(f) => {
      this.searches.set(e, N(f)), this.requestUpdate();
    }}>` : g}
      <select aria-label=${e} data-value="" @change=${(f) => {
      const S = N(f);
      $.some((A) => A.id === S) && (this.searches.delete(e), o(s ? [...x, S] : [S]));
    }}><option value="">${s ? "Ajouter…" : "Choisir…"}</option>
        ${[!0, !1].map((f) => m`<optgroup label=${f ? "Dans la zone" : "Autres entités"}>
          ${$.filter((S) => S.local === f).slice(0, 100).map((S) => m`<option value=${S.id}>${S.label}</option>`)}
        </optgroup>`)}
      </select>
      ${$.length > 100 ? m`<small>100 premiers résultats par groupe. Précisez la recherche.</small>` : g}
      ${a && n !== void 0 ? m`<button type="button" @click=${() => o(void 0)}>Suivre la zone</button>` : g}
      ${l.some((f) => !f.matching) ? this.checkbox("Avancé : inclure les entités atypiques", C, (f) => {
      f ? this.advanced.add(e) : this.advanced.delete(e), this.requestUpdate();
    }) : g}
      ${d ?? g}
    </div>`;
  }
  category(e, t, n, s) {
    return m`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${V(t)}
          @change=${(o) => n(o.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${t ? s : g}</details>
      </div>`;
  }
  renderOpenings(e) {
    const t = Xi(this.hass, e), n = Vi(e), s = !n.length && !!e.openings, o = e.openings?.enabled ?? (!!e.openings || n.some((h) => nt(e, h) && j(e.metrics?.[h.key]) && e.metrics?.[h.key]?.opening_visibility !== "hidden")), a = (h) => this.changeConfig({ ...e, openings: { ...e.openings, items: h } }), c = new Set(n.flatMap(({ key: h }) => e.metrics?.[h]?.entities ?? [])), d = xt(this.hass, "opening", e.area), r = new Map(t.map((h) => [h.entity, h])), l = (h) => a(h?.map((y) => r.get(y) ?? { entity: y })), u = m`<strong>Ouvertures configurées</strong>${ge(t, ({ entity: h }) => h, (h, y) => {
      const { entity: p } = h, b = d.find((x) => x.id === p)?.label ?? p, v = (x) => a(t.map((k) => k === h ? { ...h, ...x } : k)), _ = (x) => {
        const k = [...t], C = y + x;
        C < 0 || C >= k.length || ([k[y], k[C]] = [k[C], k[y]], a(k.map(($) => ({ ...$, legacy_group: void 0 }))));
      };
      return m`<details class="opening-entry" data-entity=${p}>
        <summary>${b}</summary>
        <fieldset>
          <label>Type
            <select data-value=${h.type ?? "auto"}
              @change=${(x) => v({ type: N(x) })}>
              ${Se({ auto: "Automatique", ...Object.fromEntries(Object.entries(ze).map(([x, k]) => [x, k.label])), custom: "Icône personnalisée" })}
            </select>
          </label>
          ${h.type === "custom" ? m`
            ${[["icon", "Icône fermée"], ["open_icon", "Icône ouverte (facultative)"]].map(([x, k]) => this.selector(
        k,
        { icon: {} },
        h[x],
        (C) => v({ [x]: typeof C == "string" ? C.trim() : void 0 }),
        () => m`<label>${k}<input .value=${V(h[x] ?? "")} placeholder="mdi:door"
                @change=${(C) => v({ [x]: N(C).trim() })}></label>`
      ))}
          ` : g}
          <label>Affichage
            <select data-value=${h.visibility ?? "always"}
              @change=${(x) => v({ visibility: N(x) })}>
              <option value="always">Toujours afficher</option><option value="open">Uniquement si ouverte</option>
            </select>
          </label>
          <div class="opening-actions">
            <button type="button" aria-label=${`Monter ${b}`} aria-disabled=${String(y === 0)} @click=${() => _(-1)}>↑</button>
            <button type="button" aria-label=${`Descendre ${b}`} aria-disabled=${String(y === t.length - 1)} @click=${() => _(1)}>↓</button>
            <button type="button" aria-label=${`Retirer ${b}`} @click=${() => a(t.filter((x) => x !== h))}>Retirer</button>
          </div>
        </fieldset>
      </details>`;
    })}`;
    return this.category("Ouvertures", o, (h) => this.changeConfig({ ...e, openings: { ...e.openings, enabled: h } }), m`
      ${o ? m`<fieldset aria-label="Ouvertures">
        ${this.picker(
      "Ajouter une ouverture",
      "opening",
      s ? e.openings?.items?.map((h) => h.entity) : t.map((h) => h.entity),
      !0,
      l,
      s,
      c,
      t.length ? u : void 0
    )}
        ${n.length ? m`<details><summary>Groupes hérités</summary><fieldset>
          <small>Les réglages des groupes existants restent actifs. Vous pouvez les conserver ou séparer leurs entités.</small>
          ${n.map((h) => {
      const y = e.metrics?.[h.key], p = [...new Set(y?.entities)], v = nt(e, h) && j(y) && y?.opening_visibility !== "hidden" && y?.mode !== "console" && p.length > 0 && p.every((x) => !r.has(x)), _ = () => {
        const x = y?.opening_icon && Ve[y.opening_icon], k = p.map((M) => ({
          entity: M,
          type: "custom",
          icon: x && x.closed || y?.icon?.trim() || h.inactiveIcon,
          open_icon: x && x.open || y?.icon?.trim() || h.icon,
          visibility: y?.opening_visibility === "open" ? "open" : "always",
          legacy_group: h.key
        })), C = { ...e.metrics };
        delete C[h.key];
        const $ = Tt(e), f = (M) => {
          const T = M.legacy_group, I = !T || e.indicator_order?.includes("openings") && !e.indicator_order.includes(T);
          return $.indexOf(I ? "openings" : T) * 3 + (T === "doors" ? 0 : T === "windows" ? 1 : 2);
        }, S = [...t, ...k].sort((M, T) => f(M) - f(T)), A = {
          ...e,
          [h.field]: void 0,
          metrics: C,
          openings: { ...e.openings, items: S }
        };
        delete A[h.field], this.changeConfig(A);
      };
      return m`${this.renderMetric(e, h)}
              ${v ? m`<button type="button" title="Remplacer le groupe par une icône par entité"
                @click=${_}>Séparer : ${h.label}</button>` : g}`;
    })}
        </fieldset></details>` : g}
      </fieldset>` : g}
    `);
  }
  renderMetric(e, t) {
    const { key: n, label: s, field: o } = t, a = e.metrics?.[n], c = nt(e, t) && j(a) && a?.opening_visibility !== "hidden", d = a?.mode ?? "icon";
    return this.category(s, c, (r) => {
      const l = { ...a };
      r && (delete l.visible, l.mode === "hidden" && delete l.mode, l.opening_visibility === "hidden" && delete l.opening_visibility), this.changeConfig({ ...e, [o]: r, ...r && a ? { metrics: { ...e.metrics, [n]: l } } : {} });
    }, m`${c ? m`<fieldset aria-label=${s}>
      ${this.picker(s, t, a?.entities, !0, (r) => this.changeMetric(n, "entities", r))}
      <label>Afficher
        <select data-value=${a?.active_only || a?.opening_visibility === "open" ? "open" : "always"}
          @change=${(r) => n === "presence" ? this.changeMetric(n, "active_only", N(r) === "open") : this.changeMetric(n, "opening_visibility", N(r))}>
          <option value="always">Toujours</option><option value="open">${n === "presence" ? "Si présence" : "Si ouvertes"}</option>
        </select></label>
      ${d !== "value" ? m`<details><summary>Avancé</summary><fieldset>
             ${n === "doors" || n === "windows" ? m`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${a?.opening_icon ?? ""} @change=${(r) => {
      this.changeMetric(n, "opening_icon", N(r) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Ve).map(([r, l]) => m`<option value=${r}>${l.label}</option>`)}
                 </select>
               </label>` : g}
        ${a?.opening_icon ? g : this.selector(
      "Icône personnalisée",
      { icon: {} },
      a?.icon,
      (r) => this.changeMetric(n, "icon", typeof r == "string" && r.trim() || void 0),
      () => m`<label>Icône personnalisée<input .value=${V(a?.icon ?? "")} placeholder=${t.icon}
            @change=${(r) => this.changeMetric(n, "icon", N(r).trim() || void 0)}></label>`
    )}
      </fieldset></details>` : g}
    </fieldset>` : g}`);
  }
  precisionSelection(e) {
    return m`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(N(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => m`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  checkbox(e, t, n) {
    return m`
      <label><input type="checkbox" .checked=${V(t)}
          @change=${(s) => n(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  ambient(e) {
    const t = [te[0], te[1]], n = e.ambient_enabled !== !1, s = e.ambient_device, o = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
    for (const [p, b] of Object.entries(this.hass?.entities ?? {})) {
      if (!p.startsWith("sensor.") || !b?.device_id || b.hidden || b.entity_category) continue;
      const v = O(this.hass?.states, p);
      (!v || !v.attributes.device_class && ["unknown", "unavailable"].includes(v.state)) && a.add(b.device_id);
    }
    const c = t.map((p) => xt(this.hass, p, e.area).filter((b) => {
      const v = O(this.hass?.entities, b.id);
      if (!b.matching || v?.hidden || v?.entity_category) return !1;
      const _ = v?.device_id, x = O(this.hass?.devices, _);
      return _ && x && o.set(_, x.name_by_user || x.name || _), !0;
    })), d = c.map((p) => p.filter((b) => !s || O(this.hass?.entities, b.id)?.device_id === s)), r = (p) => {
      const b = { ...e.metrics }, v = { ...e, metrics: b, ambient_device: p || void 0 };
      if (p) for (const [_, x] of t.entries()) {
        const k = c[_].filter(($) => O(this.hass?.entities, $.id)?.device_id === p).map(($) => $.id), C = b[x.key];
        b[x.key] = { ...C, entities: k.length === 1 && !a.has(p) ? k : [] }, v[x.field] = k.length > 0, k.length && !j(C) && (b[x.key] = { ...b[x.key], visible: !0, mode: "auto" });
      }
      this.changeConfig(v);
    }, l = (p) => e[`show_${p}`] !== !1 && j(e.metrics?.[p]), u = e.history ?? {}, h = (p) => this.changeConfig({ ...e, history: { ...u, ...p } }), y = t.filter(({ key: p }) => l(p) && e.metrics?.[p]?.mode !== "console");
    return this.category("Ambiance intérieure", n, (p) => this.changeConfig({ ...e, ambient_enabled: p }), m`
      <fieldset>
        <label>Appareil de mesure<select data-value=${s ?? ""} @change=${(p) => r(N(p))}>
          <option value="">Zone ou sélection manuelle</option>
          ${s && !o.has(s) ? m`<option value=${s}>Appareil indisponible</option>` : g}
          ${Array.from(o, ([p, b]) => m`<option value=${p}>${b}</option>`)}
        </select></label>
        ${t.map(({ key: p, field: b, label: v }, _) => {
      const x = e.metrics?.[p], k = x?.entities, C = d[_], $ = k?.[0];
      return s && !C.length && !$ ? g : m`${this.checkbox(`Afficher ${_ ? "l’humidité" : "la température"}`, l(p), (f) => {
        const S = { ...x };
        f && (delete S.visible, S.mode === "hidden" && delete S.mode), this.changeConfig({ ...e, [b]: f, ...x ? { metrics: { ...e.metrics, [p]: S } } : {} });
      })}
          ${l(p) && !(s && C.length === 1 && $ === C[0].id) ? m`<label>${v}<select aria-label=${v} data-value=${$ ?? (k || s ? "-" : "")}
            @change=${(f) => {
        const S = N(f);
        this.changeMetric(p, "entities", S === "-" ? [] : S ? [S] : void 0);
      }}>
            ${s ? g : m`<option value="">Suivre la zone</option>`}
            <option value="-">Choisir un capteur…</option>
            ${$ && !C.some((f) => f.id === $) ? m`<option value=${$}>${$} · à vérifier</option>` : g}
            ${C.map((f) => m`<option value=${f.id}>${f.local ? "Zone · " : ""}${f.label}</option>`)}
          </select></label>
          ${!$ && s && a.has(s) ? m`<small role="status">Capteur indisponible sur cet appareil. Confirmez la source.</small>` : !$ && (s ? C.length > 1 : !k && C.filter((f) => f.local).length > 1 && !qt(t[_], O(this.hass?.areas, e.area))) ? m`<small role="status">Plusieurs capteurs : choisissez la source.</small>` : g}` : g}`;
    })}
        ${y.some((p) => p.key === "temperature") ? m`
          ${this.checkbox(
      "Afficher la tendance thermique",
      (e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1,
      (p) => this.changeMetric("temperature", "show_trend", p)
    )}
          ${(e.metrics?.temperature?.show_trend ?? e.show_temperature_trend) !== !1 && this.trend.reason ? m`<small role="status">${this.trend.reason}</small>` : g}` : g}
        ${y.length ? m`<label>Historique graphique<select data-value=${u.style ?? "off"}
          @change=${(p) => h({ style: N(p) })}>${Se(zi)}</select></label>
          ${u.style && u.style !== "off" ? m`
            ${y.map(({ key: p, label: b }) => m`<div class="history-option">
              ${this.checkbox(`Historique · ${b}`, u[p] !== !1, (v) => h({ [p]: v }))}
              ${u[p] !== !1 ? m`<input type="color" aria-label=${`Couleur · ${b}`} .value=${u[`${p}_color`] ?? Ei[p]}
                @input=${(v) => h({ [`${p}_color`]: N(v) })}>` : g}</div>`)}
            <label>Période<select data-value=${u.period ?? 6} @change=${(p) => h({ period: Number(N(p)) })}>
              ${[3, 6, 12, 24].map((p) => m`<option value=${p}>${p} h</option>`)}</select></label>
            <label>Opacité · ${u.opacity ?? 42} %<input type="range" min="0" max="100" .value=${String(u.opacity ?? 42)}
              @input=${(p) => h({ opacity: Number(N(p)) })}></label>` : g}` : g}
      </fieldset>`);
  }
  equipment(e, t) {
    const n = t === "lighting", s = e[t], o = !!s && s.enabled !== !1, a = s?.information ?? o, c = e.lighting ?? {}, d = e.climate ?? {}, r = (f) => {
      const S = { enabled: o, information: a, ...s, ...f };
      !n && !s && (S.auto_entity = !0);
      for (const A of Object.keys(S)) S[A] === void 0 && delete S[A];
      this.changeConfig({ ...e, [t]: S });
    }, l = ct(this.hass, e.area, "climate"), u = d.entity ?? (d.auto_entity && l.length === 1 ? l[0] : void 0), h = O(this.hass?.states, u), { modes: y, single: p, range: b, on: v, off: _ } = ln(h), x = p || b, k = Gt(this.hass, e.area, c).map(({ id: f }) => rn(O(this.hass?.states, f))), C = n ? m`
      ${this.picker(
      "Éclairage global",
      "light",
      c.global_entity ? [c.global_entity] : [],
      !1,
      (f) => r({ global_entity: f?.[0] }),
      !1
    )}
      ${this.picker(
      "Éclairages individuels",
      "light",
      c.entities,
      !0,
      (f) => r({ entities: f }),
      !0,
      c.global_entity
    )}` : this.picker(
      "Équipement climatique",
      "climate",
      d.entity ? [d.entity] : d.auto_entity ? void 0 : [],
      !1,
      (f) => r({ entity: f?.[0], auto_entity: f === void 0 })
    ), $ = o || a;
    return this.category(
      n ? "Éclairage" : "Chauffage et climatisation",
      $,
      (f) => r({ information: f, enabled: !1 }),
      m`
      <fieldset>
        ${C}
        ${n ? m`<label>Affichage<select data-value=${a ? c.display ?? "both" : "hidden"}
          @change=${(f) => r({
        information: N(f) !== "hidden",
        display: N(f) === "hidden" ? c.display : N(f)
      })}>
          <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
          <option value="value">Valeur</option><option value="both">Icône et valeur</option>
        </select></label>` : m`
          <label>Affichage<select aria-label="Affichage HVAC" data-value=${a ? d.display ?? (d.show_target_temperature === !1 || !j(d.readings?.target_temperature) || !x ? "icon" : "target") : "hidden"}
            @change=${(f) => {
        const S = N(f);
        r(S === "hidden" ? { information: !1 } : { information: !0, display: S });
      }}>
            <option value="hidden">Masqué</option><option value="icon">Icône seule</option>
            ${x || d.display === "target" ? m`<option value="target">Icône et consigne</option>` : g}
            <option value="mode">Icône et mode</option>
          </select></label>
          ${a ? this.checkbox(
        "Masquer à l’arrêt",
        !!d.hide_icon_when_off,
        (f) => r({ hide_icon_when_off: f, display: d.display ?? (x && d.show_target_temperature !== !1 ? "target" : "icon") })
      ) : g}`}
        ${this.checkbox("Commandes", o, (f) => r({ enabled: f }))}
        ${o ? n ? m`
          ${Object.entries(Li).map(([f, S]) => {
        const A = f;
        return A === "show_power" || k.some((M) => M?.[A]) ? this.checkbox(
          S,
          c[A] !== !1,
          (M) => r({ [A]: M })
        ) : g;
      })}
          ${c.show_power !== !1 && (c.global_entity || a && k.length === 1) ? m`
            <label>Appui<select data-value=${c.tap_details ? "details" : "toggle"}
              @change=${(f) => r({ tap_details: N(f) === "details" })}>
              <option value="toggle">Allumer / éteindre</option><option value="details">Ouvrir les réglages</option>
            </select></label>
            ${c.tap_details ? g : this.checkbox(
        "Appui long : ouvrir les réglages",
        !c.disable_hold,
        (f) => r({ disable_hold: !f })
      )}` : g}
        ` : u ? m`
          ${Object.entries(Di).map(([f, S]) => {
        const A = f;
        return A === "show_setpoint" && x || A === "show_turn_on" && v || A === "show_turn_off" && (_ || y?.includes("off")) ? this.checkbox(S, d[A] !== !1, (M) => r({ [A]: M })) : g;
      })}
          ${y?.some((f) => Object.hasOwn(xe, f)) ? m`<strong>Modes proposés</strong>` : g}
          ${Object.entries(xe).filter(([f]) => y?.includes(f)).map(([f, S]) => this.checkbox(
        S,
        d.modes?.[f] !== !1,
        (A) => r({ modes: { ...d.modes, [f]: A } })
      ))}
        ` : g : g}
        ${a ? m`
          <details><summary>Avancé · détails</summary><fieldset>
            ${Object.entries(n ? se : ue).map(([f, { label: S }]) => {
        if (n && f !== "power" && !k.some((I) => I?.[`show_${f}`]) || !n && (f === "target_temperature" && !x || !u || f === "current_temperature" && h?.attributes.current_temperature === void 0)) return g;
        const A = s?.readings ?? {}, M = O(A, f), T = (I) => r({ readings: { ...A, [f]: { ...M, ...I } } });
        return !n && d.display && f !== "current_temperature" ? g : m`${this.checkbox(S, j(M), (I) => T({ visible: I, mode: M?.mode === "hidden" ? void 0 : M?.mode }))}
                ${j(M) ? m`<label>Icône · ${S}
                  <input .value=${V(M?.icon ?? "")} placeholder="Par défaut"
                    @change=${(I) => T({ icon: N(I).trim() })}></label>` : g}`;
      })}
          </fieldset></details>
        ` : g}
      </fieldset>`
    );
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const n = e.zones ?? [], s = Math.min(this.zoneIndex, n.length - 1), o = n[s], a = e.scene ? Mt(e.scene) : e.url, c = (r) => t({
      ...e,
      zones: n.map((l, u) => u === s ? { ...l, ...r } : l)
    }), d = (r, l, u) => this.picker(r, "zone", l ? [l] : [], !1, (h) => {
      h?.[0] && u(h[0]);
    }, !1);
    return m`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${n.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${n.length < 16 ? Fe(n.length, d("Nouvelle source", void 0, (r) => {
      this.zoneIndex = n.length, t({ ...e, zones: [...n, { entity: r, x: 50, y: 50, extent: 70, dynamic: r.startsWith("light.") }] });
    })) : g}
        ${o ? m`
          <label>Zone active<select data-value=${s} @change=${(r) => {
      this.zoneIndex = Number(N(r)), this.requestUpdate();
    }}>${n.map((r, l) => m`<option value=${l}>${l + 1} · ${r.entity}</option>`)}</select></label>
          ${d("Entité de la zone", o.entity, (r) => c({ entity: r }))}
          ${this.renderRoot.querySelector(".zones")?.open ? m`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(r) => {
      if (!r.detail) return;
      const l = r.currentTarget.getBoundingClientRect(), u = (h) => Math.min(100, Math.max(0, Math.round(h * 1e3) / 10));
      c({ x: u((r.clientX - l.left) / l.width), y: u((r.clientY - l.top) / l.height) });
    }}>
              <img alt="" src=${a ?? ""} referrerpolicy="no-referrer">
              ${n.map((r, l) => m`<b ?data-current=${l === s}
                style=${`left:${r.x}%;top:${r.y}%`}>${l + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([r, l]) => m`<label>${l} · ${o[r] ?? 100} %
              <input type="range" min=${r === "extent" ? 1 : 0} max=${r === "extent" ? 200 : 100} step=".1"
                .value=${String(o[r] ?? 100)}
                @input=${(u) => c({ [r]: u.target.valueAsNumber })}>
            </label>`)}
          ${o.layer ? g : m`
            ${o.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!o.dynamic,
      (r) => c({ dynamic: r })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${o.color ?? "#ffad56"}
              @change=${(r) => c({ color: N(r) })}></label>`}
          ${["mask", "layer"].map((r) => m`<label>${r === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${V(o[r] ?? "")}
              @change=${(l) => {
      const u = l.target;
      u.setCustomValidity(!u.value || at(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && c({ mask: void 0, layer: void 0, [r]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: n.filter((r, l) => l !== s) })}>
            Supprimer cette zone</button>` : g}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, n = (a, c = !1) => {
      const d = { ...e };
      c && (d.mode = a ? "immersive" : "standard");
      const r = { ...t };
      delete r.url, delete r.scene, delete r.cozy, c && t.cozy !== a?.cozy && delete r.sources, a || r.zones?.length ? d.background = { ...r, ...a } : delete d.background, this.changeConfig(d);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, o = t.cozy;
    return m`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !o)}
            @click=${() => n(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(Me).map((a) => m`
            <button type="button" aria-pressed=${String(o === a)}
              @click=${() => n({ cozy: a }, !0)}>
              <img alt="" loading="lazy" src=${ot(a)}>Cozy · ${a === "salon-rustique" ? "Salon rustique" : Le[a][0]}
            </button>`) : g}
        </div>
        ${o ? m`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Me[o].map((a, c) => {
      if (St(o, c) === "binary_sensor") return g;
      const d = t.sources?.[c] || void 0, r = St(o, c), l = (h) => typeof h == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(h) && h.startsWith(`${r}.`), u = (h) => {
        const y = Me[o].map((p, b) => t.sources?.[b] ?? "");
        y[c] = l(h) ? h : "", n({ ...t, sources: y });
      };
      return Fe(`${o}-${c}`, this.picker(
        a,
        r,
        d ? [d] : [],
        !1,
        (h) => u(h?.[0]),
        !1
      ));
    })}` : g}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(Le).map((a) => m`
              <button type="button" aria-pressed=${String(t.scene === a)}
                @click=${() => n({ scene: a }, !0)}>
                <img alt="" loading="lazy" src=${Mt(a)}
                  @error=${(c) => {
      c.target.hidden = !0;
    }}>${Le[a][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? m`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${V(t.url ?? "")}
            @input=${(a) => {
      const c = a.target;
      c.setCustomValidity(!c.value || Hi(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
    }}
            @change=${(a) => {
      const c = a.target;
      c.reportValidity() && n(c.value ? { url: c.value } : void 0, !0);
    }}>
        </label>
        ${o || t.scene || t.url ? [
      ["x", "Position horizontale", 50],
      ["y", "Position verticale", 50],
      ["zoom", "Zoom", 100],
      ["shade", "Voile de contraste", o === "salon-rustique" ? 0 : 8],
      ["opacity", "Opacité de l’image", 100]
    ].map(([a, c, d]) => m`
          <label>${c} · ${t[a] ?? d} %
            <input type="range" min=${a === "zoom" ? 100 : 0} max=${a === "zoom" ? 300 : 100}
              .value=${String(t[a] ?? d)}
              @input=${(r) => n({ ...t, [a]: r.target.valueAsNumber })}>
          </label>`) : g}
        ${t.scene || t.url ? m`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (a) => n({ ...t, interactive: a })
    )}
          ${t.interactive === !1 ? g : this.zoneEditor(t, n)}
        ` : g}
      </fieldset>
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && Te(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !tt(this.hass?.areas, e.area)), n = [...new Set(Tt(e, t).map((o) => Et(o) ? "openings" : o))], s = (o, a) => {
      if (a < 0 || a >= n.length || n[a] === o) return;
      const c = n.filter((d) => d !== o);
      c.splice(a, 0, o), this.changeConfig({ ...e, indicator_order: c });
    };
    return m`<ol class="indicator-order">
          ${ge(n, (o) => o, (o, a) => m`
            <li @dragover=${(c) => {
      this.draggedGroup && c.preventDefault();
    }}
                @drop=${(c) => {
      this.draggedGroup && (c.preventDefault(), Et(this.draggedGroup) || s(this.draggedGroup, a), this.draggedGroup = void 0);
    }}>
              <div class="order-name">${Ee[o]}</div>
              <span aria-label="Déplacer" draggable="true" @dragstart=${(c) => {
      this.draggedGroup = o, c.dataTransfer?.setData("text/plain", Ee[o]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>⠿</span>
              <button type="button" aria-label=${`Monter : ${Ee[o]}`} aria-disabled=${String(a === 0)}
                @click=${() => s(o, a - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${Ee[o]}`} aria-disabled=${String(a === n.length - 1)}
                @click=${() => s(o, a + 1)}>↓</button>
            </li>`)}
        </ol>`;
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = this.hass?.areas, n = Object.keys(t ?? {}).flatMap((l) => {
      const u = tt(t, l);
      return u ? [{ id: l, name: u }] : [];
    }).sort((l, u) => l.name.localeCompare(u.name)), s = e.area && !tt(t, e.area), { manual: o, ...a } = Ui, c = e.background, d = c?.sources?.[4], r = (l) => {
      const u = Me["salon-rustique"].map((h, y) => y === 4 ? l : c?.sources?.[y] ?? "");
      this.changeConfig({ ...e, background: { ...c, sources: u } });
    };
    return m`
      <div class="fields">
        <details open>
        <summary>Général</summary><fieldset>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (l) => this.changeText("area", typeof l == "string" ? l : ""),
      () => m`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(l) => this.changeText("area", N(l))}>
              <option value="">Aucune zone</option>
              ${s ? m`<option value=${e.area}>Zone indisponible</option>` : g}
              ${n.map(({ id: l, name: u }) => m`<option value=${l}>${u}</option>`)}
            </select>
            ${n.length === 0 ? m`<small>Aucune zone disponible.</small>` : g}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([l, u]) => this.checkbox(
      u,
      e[l] !== !1,
      (h) => this.changeConfig({ ...e, [l]: h })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Te(e)} @change=${(l) => this.changeConfig({
      ...e,
      room_icon: N(l)
    })}>${Se(Fi)}</select>
        </label>
        ${Te(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (l) => this.changeText("area_icon", typeof l == "string" ? l.trim() : ""),
      () => m`<label class="control">Icône personnalisée de la pièce
            <input .value=${V(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(l) => this.changeText("area_icon", N(l).trim())}>
          </label>`
    ) : g}
        ${e.show_name !== !1 ? m`
          <label for="name">Nom</label>
          <input id="name" .value=${V(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(l) => this.changeText("name", l.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${V(String(e.title_size ?? 24))}
              @change=${(l) => {
      const u = l.target;
      u.value && u.reportValidity() && this.changeConfig({ ...e, title_size: u.valueAsNumber });
    }}>
          </label>
        ` : g}

        ${!e.mode && !e.band && ve(e) === "standard" ? m`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Ot}
          @change=${(l) => this.changeConfig({
      ...e,
      presentation: N(l)
    })}>
          ${Se(a)}
          ${e.presentation === "manual" ? m`<option value="manual">${o}</option>` : g}
        </select>` : g}
        </fieldset></details>
        <details><summary>Apparence</summary><fieldset>
        <label>Mode de la carte
          <select data-value=${ve(e)} @change=${(l) => {
      const u = N(l), h = e.background;
      this.changeConfig(u === "immersive" && !h?.cozy && !h?.url && !h?.scene ? { ...e, mode: u, background: { ...h, cozy: "salon" } } : { ...e, mode: u });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(l) => this.changeConfig({
      ...e,
      band: N(l)
    })}>${Se(Bi)}</select>
        </label>
        ${ve(e) === "standard" ? m`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(l) => this.changeConfig({
      ...e,
      illumination: N(l)
    })}>${Se(Wi)}</select>
          </label>
          ${e.illumination && e.illumination !== "none" ? m`<label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${V(String(e.illumination_intensity ?? 70))}
              @input=${(l) => this.changeConfig({
      ...e,
      illumination_intensity: l.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          ` : g}
        ` : g}
        ${Te(e) !== "none" ? this.checkbox(
      "Colorer l’icône selon l’éclairage",
      e.color_icon ?? e.lighting?.show_indicator ?? !0,
      (l) => this.changeConfig({ ...e, color_icon: l })
    ) : g}
        ${ve(e) === "immersive" ? this.gallery(e) : g}
        </fieldset></details>
        <details><summary>Équipements et informations</summary><fieldset>
          ${this.equipment(e, "lighting")}
          ${this.ambient(e)}
          ${this.renderOpenings(e)}
          ${this.equipment(e, "climate")}
          ${this.renderMetric(e, te[2])}
          ${ve(e) === "immersive" && c?.cozy === "salon-rustique" ? this.category("Poêle et cheminée", !!d || this.advanced.has("fire"), (l) => {
      l ? this.advanced.add("fire") : (this.advanced.delete("fire"), r("")), this.requestUpdate();
    }, m`<fieldset>${this.picker(
      "Foyer (capteur passif)",
      "binary_sensor",
      d ? [d] : [],
      !1,
      (l) => r(l?.[0] ?? ""),
      !1
    )}</fieldset>`) : g}
        </fieldset></details>
        <details><summary>Réglages avancés</summary><fieldset>
          ${this.checkbox("Menu trois points", e.show_more !== !1, (l) => this.changeConfig({ ...e, show_more: l }))}
          <strong>Ordre des indicateurs</strong>${this.renderIndicatorOrder(e)}
          ${e.ambient_enabled !== !1 ? [te[0], te[1]].map(({ field: l, key: u, label: h }) => {
      const y = e.metrics?.[u];
      if (e[l] === !1 || !j(y)) return g;
      const p = y?.mode === "icon" || !y?.mode && u === "humidity";
      return m`<strong>${h}</strong>
              ${u === "temperature" ? this.precisionSelection(y?.precision) : g}
              ${this.checkbox(`Icône · ${h}`, p, (b) => this.changeMetric(u, "mode", b ? "icon" : "value"))}
              ${p ? this.selector(
        `Icône personnalisée · ${h}`,
        { icon: {} },
        y?.icon,
        (b) => this.changeMetric(u, "icon", typeof b == "string" ? b : void 0),
        () => m`<label>Icône personnalisée · ${h}<input .value=${V(y?.icon ?? "")}
                  @change=${(b) => this.changeMetric(u, "icon", N(b))}></label>`
      ) : g}`;
    }) : g}
        </fieldset></details>
      </div>
    `;
  }
  static styles = [Ji, fe`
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
customElements.get(zt) || customElements.define(zt, zs);
customElements.get(We) || customElements.define(We, Ms);
const Mi = window.customCards ??= [];
Mi.some(({ type: i }) => i === We) || Mi.push({
  type: We,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
