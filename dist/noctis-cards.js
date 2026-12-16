function N(n) {
  return n !== null && typeof n == "object" && !Array.isArray(n);
}
function E(n, e) {
  return e && n && Object.hasOwn(n, e) ? n[e] : void 0;
}
function Ue(n, e) {
  const t = E(n, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function ii(n, e) {
  n.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const Se = globalThis, Ye = Se.ShadowRoot && (Se.ShadyCSS === void 0 || Se.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ke = /* @__PURE__ */ Symbol(), ot = /* @__PURE__ */ new WeakMap();
let zt = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== Ke) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Ye && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = ot.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && ot.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const U = (n) => new zt(typeof n == "string" ? n : n + "", void 0, Ke), Q = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((i, s, o) => i + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + n[o + 1], n[0]);
  return new zt(t, n, Ke);
}, ni = (n, e) => {
  if (Ye) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), s = Se.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = t.cssText, n.appendChild(i);
  }
}, rt = Ye ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return U(t);
})(n) : n;
const { is: si, defineProperty: oi, getOwnPropertyDescriptor: ri, getOwnPropertyNames: ai, getOwnPropertySymbols: ci, getPrototypeOf: li } = Object, Te = globalThis, at = Te.trustedTypes, di = at ? at.emptyScript : "", ui = Te.reactiveElementPolyfillSupport, ue = (n, e) => n, je = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? di : null;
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
} }, Mt = (n, e) => !si(n, e), ct = { attribute: !0, type: String, converter: je, reflect: !1, useDefault: !1, hasChanged: Mt };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Te.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let te = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = ct) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, i, t);
      s !== void 0 && oi(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: s, set: o } = ri(this.prototype, e) ?? { get() {
      return this[t];
    }, set(r) {
      this[t] = r;
    } };
    return { get: s, set(r) {
      const c = s?.call(this);
      o?.call(this, r), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? ct;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ue("elementProperties"))) return;
    const e = li(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ue("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ue("properties"))) {
      const t = this.properties, i = [...ai(t), ...ci(t)];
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
      for (const s of i) t.unshift(rt(s));
    } else e !== void 0 && t.push(rt(e));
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
    return ni(e, this.constructor.elementStyles), e;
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
      const o = (i.converter?.toAttribute !== void 0 ? i.converter : je).toAttribute(t, i.type);
      this._$Em = e, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const o = i.getPropertyOptions(s), r = typeof o.converter == "function" ? { fromAttribute: o.converter } : o.converter?.fromAttribute !== void 0 ? o.converter : je;
      this._$Em = s;
      const c = r.fromAttribute(t, o.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, s = !1, o) {
    if (e !== void 0) {
      const r = this.constructor;
      if (s === !1 && (o = this[e]), i ??= r.getPropertyOptions(e), !((i.hasChanged ?? Mt)(o, t) || i.useDefault && i.reflect && o === this._$Ej?.get(e) && !this.hasAttribute(r._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: s, wrapped: o }, r) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, r ?? t ?? this[e]), o !== !0 || r !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, o] of i) {
        const { wrapped: r } = o, c = this[s];
        r !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, o, c);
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
te.elementStyles = [], te.shadowRootOptions = { mode: "open" }, te[ue("elementProperties")] = /* @__PURE__ */ new Map(), te[ue("finalized")] = /* @__PURE__ */ new Map(), ui?.({ ReactiveElement: te }), (Te.reactiveElementVersions ??= []).push("2.1.2");
const Xe = globalThis, lt = (n) => n, Ce = Xe.trustedTypes, dt = Ce ? Ce.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, Tt = "$lit$", V = `lit$${Math.random().toFixed(9).slice(2)}$`, Ot = "?" + V, hi = `<${Ot}>`, X = document, ge = () => X.createComment(""), be = (n) => n === null || typeof n != "object" && typeof n != "function", Qe = Array.isArray, pi = (n) => Qe(n) || typeof n?.[Symbol.iterator] == "function", Ne = `[ 	
\f\r]`, ce = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ut = /-->/g, ht = />/g, G = RegExp(`>|${Ne}(?:([^\\s"'>=/]+)(${Ne}*=${Ne}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), pt = /'/g, mt = /"/g, qt = /^(?:script|style|textarea|title)$/i, mi = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), f = mi(1), O = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), ft = /* @__PURE__ */ new WeakMap(), Y = X.createTreeWalker(X, 129);
function Rt(n, e) {
  if (!Qe(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return dt !== void 0 ? dt.createHTML(e) : e;
}
const fi = (n, e) => {
  const t = n.length - 1, i = [];
  let s, o = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", r = ce;
  for (let c = 0; c < t; c++) {
    const a = n[c];
    let l, u, d = -1, h = 0;
    for (; h < a.length && (r.lastIndex = h, u = r.exec(a), u !== null); ) h = r.lastIndex, r === ce ? u[1] === "!--" ? r = ut : u[1] !== void 0 ? r = ht : u[2] !== void 0 ? (qt.test(u[2]) && (s = RegExp("</" + u[2], "g")), r = G) : u[3] !== void 0 && (r = G) : r === G ? u[0] === ">" ? (r = s ?? ce, d = -1) : u[1] === void 0 ? d = -2 : (d = r.lastIndex - u[2].length, l = u[1], r = u[3] === void 0 ? G : u[3] === '"' ? mt : pt) : r === mt || r === pt ? r = G : r === ut || r === ht ? r = ce : (r = G, s = void 0);
    const p = r === G && n[c + 1].startsWith("/>") ? " " : "";
    o += r === ce ? a + hi : d >= 0 ? (i.push(l), a.slice(0, d) + Tt + a.slice(d) + V + p) : a + V + (d === -2 ? c : p);
  }
  return [Rt(n, o + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class $e {
  constructor({ strings: e, _$litType$: t }, i) {
    let s;
    this.parts = [];
    let o = 0, r = 0;
    const c = e.length - 1, a = this.parts, [l, u] = fi(e, t);
    if (this.el = $e.createElement(l, i), Y.currentNode = this.el.content, t === 2 || t === 3) {
      const d = this.el.content.firstChild;
      d.replaceWith(...d.childNodes);
    }
    for (; (s = Y.nextNode()) !== null && a.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const d of s.getAttributeNames()) if (d.endsWith(Tt)) {
          const h = u[r++], p = s.getAttribute(d).split(V), b = /([.?@])?(.*)/.exec(h);
          a.push({ type: 1, index: o, name: b[2], strings: p, ctor: b[1] === "." ? bi : b[1] === "?" ? $i : b[1] === "@" ? vi : Oe }), s.removeAttribute(d);
        } else d.startsWith(V) && (a.push({ type: 6, index: o }), s.removeAttribute(d));
        if (qt.test(s.tagName)) {
          const d = s.textContent.split(V), h = d.length - 1;
          if (h > 0) {
            s.textContent = Ce ? Ce.emptyScript : "";
            for (let p = 0; p < h; p++) s.append(d[p], ge()), Y.nextNode(), a.push({ type: 2, index: ++o });
            s.append(d[h], ge());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Ot) a.push({ type: 2, index: o });
      else {
        let d = -1;
        for (; (d = s.data.indexOf(V, d + 1)) !== -1; ) a.push({ type: 7, index: o }), d += V.length - 1;
      }
      o++;
    }
  }
  static createElement(e, t) {
    const i = X.createElement("template");
    return i.innerHTML = e, i;
  }
}
function se(n, e, t = n, i) {
  if (e === O) return e;
  let s = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const o = be(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== o && (s?._$AO?.(!1), o === void 0 ? s = void 0 : (s = new o(n), s._$AT(n, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = s : t._$Cl = s), s !== void 0 && (e = se(n, s._$AS(n, e.values), s, i)), e;
}
class gi {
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
    const { el: { content: t }, parts: i } = this._$AD, s = (e?.creationScope ?? X).importNode(t, !0);
    Y.currentNode = s;
    let o = Y.nextNode(), r = 0, c = 0, a = i[0];
    for (; a !== void 0; ) {
      if (r === a.index) {
        let l;
        a.type === 2 ? l = new re(o, o.nextSibling, this, e) : a.type === 1 ? l = new a.ctor(o, a.name, a.strings, this, e) : a.type === 6 && (l = new yi(o, this, e)), this._$AV.push(l), a = i[++c];
      }
      r !== a?.index && (o = Y.nextNode(), r++);
    }
    return Y.currentNode = X, s;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class re {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, s) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = se(this, e, t), be(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== O && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : pi(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && be(this._$AH) ? this._$AA.nextSibling.data = e : this.T(X.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = $e.createElement(Rt(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const o = new gi(s, this), r = o.u(this.options);
      o.p(t), this.T(r), this._$AH = o;
    }
  }
  _$AC(e) {
    let t = ft.get(e.strings);
    return t === void 0 && ft.set(e.strings, t = new $e(e)), t;
  }
  k(e) {
    Qe(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, s = 0;
    for (const o of e) s === t.length ? t.push(i = new re(this.O(ge()), this.O(ge()), this, this.options)) : i = t[s], i._$AI(o), s++;
    s < t.length && (this._$AR(i && i._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = lt(e).nextSibling;
      lt(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Oe {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, s, o) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = o, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = g;
  }
  _$AI(e, t = this, i, s) {
    const o = this.strings;
    let r = !1;
    if (o === void 0) e = se(this, e, t, 0), r = !be(e) || e !== this._$AH && e !== O, r && (this._$AH = e);
    else {
      const c = e;
      let a, l;
      for (e = o[0], a = 0; a < o.length - 1; a++) l = se(this, c[i + a], t, a), l === O && (l = this._$AH[a]), r ||= !be(l) || l !== this._$AH[a], l === g ? e = g : e !== g && (e += (l ?? "") + o[a + 1]), this._$AH[a] = l;
    }
    r && !s && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class bi extends Oe {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class $i extends Oe {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class vi extends Oe {
  constructor(e, t, i, s, o) {
    super(e, t, i, s, o), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = se(this, e, t, 0) ?? g) === O) return;
    const i = this._$AH, s = e === g && i !== g || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, o = e !== g && (i === g || s);
    s && this.element.removeEventListener(this.name, this, i), o && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class yi {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    se(this, e);
  }
}
const wi = { I: re }, _i = Xe.litHtmlPolyfillSupport;
_i?.($e, re), (Xe.litHtmlVersions ??= []).push("3.3.3");
const xi = (n, e, t) => {
  const i = t?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const o = t?.renderBefore ?? null;
    i._$litPart$ = s = new re(e.insertBefore(ge(), o), o, void 0, t ?? {});
  }
  return s._$AI(n), s;
};
const et = globalThis;
let ie = class extends te {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = xi(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return O;
  }
};
ie._$litElement$ = !0, ie.finalized = !0, et.litElementHydrateSupport?.({ LitElement: ie });
const Ai = et.litElementPolyfillSupport;
Ai?.({ LitElement: ie });
(et.litElementVersions ??= []).push("4.2.2");
const D = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, qe = (n) => (...e) => ({ _$litDirective$: n, values: e });
let Re = class {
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
const Nt = "important", ki = " !" + Nt, H = qe(class extends Re {
  constructor(n) {
    if (super(n), n.type !== D.ATTRIBUTE || n.name !== "style" || n.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const o = typeof s == "string" && s.endsWith(ki);
        i.includes("-") || o ? t.setProperty(i, o ? s.slice(0, -11) : s, o ? Nt : "") : t[i] = s;
      }
    }
    return O;
  }
});
const { I: Si } = wi, gt = (n) => n, Ei = (n) => n.strings === void 0, bt = () => document.createComment(""), le = (n, e, t) => {
  const i = n._$AA.parentNode, s = e === void 0 ? n._$AB : e._$AA;
  if (t === void 0) {
    const o = i.insertBefore(bt(), s), r = i.insertBefore(bt(), s);
    t = new Si(o, r, n, n.options);
  } else {
    const o = t._$AB.nextSibling, r = t._$AM, c = r !== n;
    if (c) {
      let a;
      t._$AQ?.(n), t._$AM = n, t._$AP !== void 0 && (a = n._$AU) !== r._$AU && t._$AP(a);
    }
    if (o !== s || c) {
      let a = t._$AA;
      for (; a !== o; ) {
        const l = gt(a).nextSibling;
        gt(i).insertBefore(a, s), a = l;
      }
    }
  }
  return t;
}, J = (n, e, t = n) => (n._$AI(e, t), n), Ci = {}, tt = (n, e = Ci) => n._$AH = e, zi = (n) => n._$AH, Ie = (n) => {
  n._$AR(), n._$AA.remove();
};
const ne = qe(class extends Re {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(n, e) {
    return this.key = n, e;
  }
  update(n, [e, t]) {
    return e !== this.key && (tt(n), this.key = e), t;
  }
}), he = {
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
  terrasse: ["Lanterne", "Guirlande", "Lampe intérieure"]
};
function it(n, e) {
  const t = `cozy-r4-${n}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const i = document.querySelector("template#noctis-assets")?.content.getElementById(t)?.getAttribute("src");
    if (i?.startsWith("data:image/webp;base64,")) return i;
  }
  return new URL(t, import.meta.url).href;
}
function Mi(n, e = []) {
  return he[n].flatMap((t, i) => e[i] ? [{
    entity: e[i],
    x: 50,
    y: 50,
    extent: 100,
    dynamic: !0,
    color: "#ffac54",
    mask: it(n, i)
  }] : []);
}
function ze(n, e = !1) {
  return typeof n == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(n) && !n.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(n));
}
function Ti(n) {
  if (n !== void 0) {
    if (!Array.isArray(n) || n.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of n) {
      if (!N(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !ze(e.mask, !0) || e.layer !== void 0 && !ze(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const i = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && i === void 0) && (typeof i != "number" || !Number.isFinite(i) || (t === "extent" ? i < 1 || i > 200 : i < 0 || i > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Oi(n, e) {
  const t = n.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((r) => Number.isInteger(r) && r >= 0 && r <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((r) => Math.round(r * 255 / Math.max(...t))).join(",")})`;
  const i = n.hs_color;
  if (Array.isArray(i) && i.length === 2 && i.every(Number.isFinite) && i[1] >= 0 && i[1] <= 100) return `hsl(${i[0]},100%,${100 - i[1] / 2}%)`;
  const s = n.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [r, c] = s, a = 1 - r - c, l = [3.2406 * r - 1.5372 * c - 0.4986 * a, -0.9689 * r + 1.8758 * c + 0.0415 * a, 0.0557 * r - 0.204 * c + 1.057 * a], u = Math.max(...l);
    if (u > 0) return `rgb(${l.map((d) => Math.round(255 * Math.max(0, d / u) ** (1 / 2.2))).join(",")})`;
  }
  const o = n.color_temp_kelvin;
  if (typeof o == "number" && Number.isFinite(o) && o > 0) {
    const r = Math.max(0, Math.min(1, (o - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + r * 119)},${Math.round(52 + r * 203)})`;
  }
  return e;
}
function qi(n, e) {
  const t = n.color ?? "#ffad56", i = { power: 0, color: t };
  if (e?.state !== "on") return i;
  const s = (n.intensity ?? 100) / 100;
  if (n.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const o = e.attributes, r = Array.isArray(o.supported_color_modes) ? o.supported_color_modes : [o.color_mode], c = r.some((d) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d)), a = o.brightness, l = c && typeof a == "number" && Number.isFinite(a) ? Math.max(0, Math.min(255, a)) / 255 : 1, u = r.some((d) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(d));
  return { power: s * l, color: n.dynamic && u ? Oi(o, t) : t };
}
function It(n, e) {
  const t = new Set(n.map((o) => o.entity)), i = e?.connected === !1 ? void 0 : e?.states;
  function s(o) {
    const r = [o], c = new Set(r);
    for (; r.length; ) {
      const a = E(i, r.pop())?.attributes.entity_id;
      if (Array.isArray(a)) {
        for (const l of a)
          if (!(typeof l != "string" || c.has(l))) {
            if (t.has(l)) return !0;
            c.add(l), r.push(l);
          }
      }
    }
    return !1;
  }
  return n.map((o) => qi(o, s(o.entity) ? void 0 : E(i, o.entity)));
}
function v(n, e, t, i, s, o = 3) {
  return `<rect x="${n}" y="${e}" width="${t}" height="${i}" fill="${s}" rx="${o}"/>`;
}
const S = "#101426", q = "url(#oak)", I = "url(#cloth)", Be = "url(#sky)", Me = (n) => v(n, 312, 10, 82, S), $t = Me(352) + Me(676) + v(335, 299, 369, 17, q), vt = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', yt = (n) => v(n, 253, 77, 60, I, 14), ee = (n) => Me(n + 5) + Me(n + 86) + v(n, 259, 100, 79, I, 22), Ri = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + v(128, 306, 74, 87, q, 21), Ni = v(385, 0, 3, 104, S) + v(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${S}"/>`, Pe = Array.from({ length: 5 }, (n, e) => v(300 + e * 58, 130, 56, 160, I)).join(""), xe = (n, e) => `<circle cx="${n}" cy="${e}" r="43" fill="${S}" stroke="#637189" stroke-width="8"/>`, Ii = [0, 1, 2].map((n) => v(280 + n * 47, 22 + n * 41, 360 - n * 94, 376 - n * 74, q) + v(290 + n * 47, 32 + n * 41, 340 - n * 94, 366 - n * 74, S)).join(""), pe = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", v(302, 228, 400, 149, I, 34) + yt(343) + yt(580) + v(282, 293, 445, 83, S, 24) + v(329, 309, 351, 35, I, 13) + v(449, 363, 83, 55, S) + v(382, 355, 214, 15, q, 8)],
  cuisine: ["Cuisine", Pe + v(276, 54, 347, 127, q) + v(280, 181, 339, 4, "#ffcb81") + vt + v(245, 274, 482, 112, q) + v(230, 268, 510, 13, "#bdb7b7") + v(325, 293, 126, 87, S) + v(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", ee(305) + ee(588) + $t + ee(394) + v(485, 239, 42, 60, q, 20) + v(496, 224, 19, 25, q)],
  chambre: ["Chambre", v(264, 188, 358, 183, q, 34) + v(280, 235, 152, 74, "#e1c4ab", 24) + v(447, 235, 151, 74, "#bcaeae", 24) + v(245, 286, 479, 109, I, 27) + v(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", $t + v(511, 233, 19, 68, S) + v(411, 147, 222, 130, S, 9) + v(417, 153, 210, 115, Be) + ee(379) + v(368, 227, 122, 98, I, 19)],
  bains: ["Salle de bains", Pe + vt + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${I}"/>` + v(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Pe + v(349, 203, 117, 139, "#c2cad4", 14) + v(389, 311, 98, 79, I, 10) + v(353, 283, 229, 77, "#a4adbf", 38) + v(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", v(288, 187, 403, 202, I) + v(271, 171, 437, 22, q) + xe(391, 300) + xe(586, 300) + v(299, 201, 380, 22, S) + v(479, 111, 77, 60, I, 14)],
  garage: ["Garage", v(232, 56, 493, 335, S) + Array.from({ length: 6 }, (n, e) => v(240, 65 + e * 50, 478, 47, I)).join("") + xe(357, 345) + xe(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + v(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", v(311, 48, 203, 342, q) + v(470, 211, 31, 8, "#f4c985") + v(536, 306, 159, 82, S) + v(523, 291, 184, 20, q)],
  couloir: ["Couloir", Ii + v(398, 125, 125, 195, Be) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", v(0, 247, 800, 9, S) + Array.from({ length: 10 }, (n, e) => v(20 + e * 80, 251, 5, 120, S)).join("") + ee(290) + ee(579) + v(470, 304, 10, 95, S) + v(409, 299, 134, 11, q)]
}, wt = /* @__PURE__ */ new Map();
function De(n) {
  if (n === "cozy") return "/local/noctis/cozy.webp";
  const e = wt.get(n);
  if (e) return e;
  const t = Array.from({ length: 18 }, (o, r) => v(r * 47, 154 + r * 73 % 107, 49, 225, "#303653") + v(r * 47 + 13, 184 + r * 73 % 107, 5, 10, "#f9c68a")).join(""), i = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${v(0, 0, 800, 450, Be)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${n === "terrasse" ? "" : v(-117, -240, 635, 611, "url(#wall)") + v(532, 0, 10, 375, S) + v(738, 0, 14, 375, S)}
    ${v(0, 368, 800, 83, S)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${Ri}${pe[n][1]}${Ni}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(i)}`;
  return wt.set(n, s), s;
}
function Pt(n, e = !1) {
  if (ze(n, e)) return !0;
  if (typeof n != "string" || !/^\/(?![\\/])|^https:\/\//i.test(n) || /[\s\\]/.test(n)) return !1;
  try {
    const t = new URL(n, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function Pi(n) {
  if (n !== void 0) {
    if (!N(n) || n.scene !== void 0 && (typeof n.scene != "string" || !Object.hasOwn(pe, n.scene) || n.url !== void 0) || n.url !== void 0 && !Pt(n.url, !0)) throw new Error("Image Noctis invalide.");
    if (n.cozy !== void 0 && (typeof n.cozy != "string" || !Object.hasOwn(he, n.cozy) || n.url !== void 0 || n.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
    if (n.sources !== void 0 && (!Array.isArray(n.sources) || n.sources.length > 4 || n.sources.some((e) => typeof e != "string" || e && !/^light\.[a-z0-9_]+$/.test(e))))
      throw new Error("Sources Cozy invalides.");
    if (Ti(n.zones), n.interactive !== void 0 && typeof n.interactive != "boolean")
      throw new Error("Éclairage visuel invalide.");
    for (const e of ["x", "y", "shade", "zoom", "opacity"]) {
      const t = n[e];
      if (t !== void 0 && (typeof t != "number" || !Number.isFinite(t) || (e === "zoom" ? t < 100 || t > 300 : t < 0 || t > 100))) throw new Error(`Image : ${e} invalide.`);
    }
  }
}
function _t(n, e) {
  const t = n.cozy ? it(n.cozy) : n.scene ? De(n.scene) : n.url;
  if (!t) return g;
  const i = n.x ?? 50, s = n.y ?? 50;
  return ne(t, f`<div class="scene" aria-hidden="true" style=${H({
    "--veil": String((n.shade ?? 8) / 100)
  })}>
    <div class="plane" style=${H({
    left: `${i}%`,
    top: `${s}%`,
    transformOrigin: `${i}% ${s}%`,
    transform: `translate(${-i}%,${-s}%) scale(${(n.zoom ?? 100) / 100})`,
    opacity: String((n.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(o) => {
    const r = o.currentTarget, c = r.parentElement;
    r.naturalHeight && c && (c.style.setProperty("--ratio", String(r.naturalWidth / r.naturalHeight)), c.setAttribute("data-ready", ""));
  }}>
      ${n.zones?.map((o, r) => {
    const c = e[r], a = o.mask ?? o.layer, l = a ? `url("${a}")` : void 0;
    return f`<div class="emitter" data-kind=${o.layer ? "layer" : o.mask ? "mask" : "halo"}
          style=${H({
      left: `${o.x}%`,
      top: `${o.y}%`,
      width: `${o.extent}%`,
      height: `${o.extent}%`,
      transform: a ? `translate(-${o.anchor_x ?? 50}%,-${o.anchor_y ?? 50}%)` : void 0,
      color: c.color,
      opacity: String(c.power),
      maskImage: o.mask ? l : void 0,
      backgroundImage: o.layer ? l : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const Li = Q`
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
`, Ee = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône seule",
  hidden: "Masqué"
}, Lt = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function Ht(n, e) {
  if (!N(n)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: i } = n;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Ee, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (i !== void 0 && typeof i != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
}
const oe = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Ut = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, jt = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, W = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, me = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function P(n, e) {
  return typeof e == "string" && e.startsWith(`${n}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Hi(n) {
  const { lighting: e, climate: t } = n;
  for (const [i, s, o, r] of [
    [e, Ut, W, "Éclairages"],
    [t, jt, me, "Chauffage / climatisation"]
  ])
    if (i !== void 0) {
      if (!N(i) || ["enabled", ...Object.keys(s)].some(
        (c) => i[c] !== void 0 && typeof i[c] != "boolean"
      )) throw new Error(`Réglages invalides : ${r}.`);
      if (i.readings !== void 0) {
        if (!N(i.readings)) throw new Error(`Réglages d’affichage invalides : ${r}.`);
        for (const [c, a] of Object.entries(i.readings)) {
          if (!Object.hasOwn(o, c)) throw new Error(`Information inconnue : ${c}.`);
          Ht(a, c);
        }
      }
    }
  if (N(e) && (e.global_entity !== void 0 && !P("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((i) => !P("light", i))))) throw new Error("Sélection d’éclairages invalide.");
  if (N(t) && (t.entity !== void 0 && !P("climate", t.entity) || t.modes !== void 0 && (!N(t.modes) || Object.entries(t.modes).some(
    ([i, s]) => !Object.hasOwn(oe, i) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const ve = "noctis-room-card", xt = `custom:${ve}`, Ve = "noctis-room-card-editor", ye = [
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
], Bt = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Dt = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
};
function We(n) {
  const e = n.background;
  return n.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
const Fe = "auto", Ui = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function we(n, e) {
  return e.startsWith(`${n.domain}.`) || "coverClasses" in n && e.startsWith("cover.");
}
function Vt(n) {
  if (!N(n) || n.type !== xt)
    throw new Error(`Type de carte attendu : ${xt}.`);
  for (const i of ["name", "area"])
    if (n[i] != null && typeof n[i] != "string")
      throw new Error(`Le champ ${i} doit être un texte.`);
  if (n.presentation !== void 0 && (typeof n.presentation != "string" || !Object.hasOwn(Bt, n.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const i of ["show_name", "show_area", ...ye.map(({ field: s }) => s)])
    if (n[i] !== void 0 && typeof n[i] != "boolean")
      throw new Error(`Le champ ${i} doit être un booléen.`);
  if (n.metrics !== void 0) {
    if (!N(n.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const i of ye) {
      const s = n.metrics[i.key];
      if (s === void 0) continue;
      if (!N(s)) throw new Error(`Réglages invalides : ${i.label}.`);
      if (Ht(s, i.label), s.content !== void 0 && (typeof s.content != "string" || !Object.hasOwn(Lt, s.content)))
        throw new Error(`Contenu invalide : ${i.label}.`);
      if (nt(i) && s.precision !== void 0 && (typeof s.precision != "number" || !Number.isInteger(s.precision) || s.precision < 0 || s.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const o = s.entities;
      if (o !== void 0 && (!Array.isArray(o) || i.domain === "sensor" && o.length > 1 || o.some((r) => typeof r != "string" || !Ui.test(r) || !we(i, r))))
        throw new Error(`Sélection d’entités invalide : ${i.label}.`);
    }
  }
  if (Hi(n), n.mode !== void 0 && n.mode !== "standard" && n.mode !== "immersive") throw new Error("Mode inconnu.");
  if (n.band !== void 0 && (typeof n.band != "string" || !Object.hasOwn(Dt, n.band)))
    throw new Error("Bandeau inconnu.");
  if (Pi(n.background), n.title_size !== void 0 && (typeof n.title_size != "number" || !Number.isFinite(n.title_size) || n.title_size < 14 || n.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const e = { ...n }, t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), n.name == null && delete e.name, n.area == null && delete e.area, e;
}
function nt(n) {
  return n.key === "temperature";
}
function ji(n) {
  return ye.filter((e) => Ze(n, e) && n.metrics?.[e.key]?.mode !== "hidden");
}
function Ze(n, { key: e, field: t }) {
  return n[t] ?? (e !== "doors" && e !== "windows");
}
function Bi(n, e) {
  return f`
    <ha-card>
      <div class="viewport" role="group" aria-label=${n}>${e}</div>
    </ha-card>
  `;
}
const Di = Q`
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
`, Wt = Q`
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
function Vi(n, e, t, i) {
  const { width: s, height: o } = n, r = s >= 148 && o >= 100 && (e === "side" || e === "auto" && o > s * 1.35), c = i && (e === "overlay" || !r && o < 114), a = r ? Math.min(132, Math.floor(s * 0.36)) : s, l = Math.max(0, Math.min(5, Math.floor((Math.min(a, o) - 40) / 2))), u = Math.max(0, a - 2 * l), d = r ? Math.floor((o - 2 * l + 3) / 43) : Math.max(1, Math.min(2, Math.floor((o * (i ? 0.4 : 1) - 2 * l + 3) / 43))), h = /* @__PURE__ */ new Map(), p = () => {
    const m = [[]];
    let y = u;
    for (const { key: x } of t) {
      const k = h.get(x);
      k !== void 0 && ((y < k || r && m.at(-1).length) && (m.push([]), y = u), m.at(-1).push(x), y -= k + 3);
    }
    return m;
  }, b = [...t].sort((m, y) => m.priority - y.priority);
  for (const { key: m, minimum: y } of b)
    m !== "more" && y > u || (h.set(m, Math.min(y, u)), p().length > d && h.delete(m));
  const $ = p().length;
  for (const { key: m, width: y, alternatives: x } of b) {
    const k = h.get(m);
    if (k !== void 0) {
      for (const C of x ?? [y])
        if (!(C > u)) {
          if (h.set(m, C), p().length <= $) break;
          h.set(m, k);
        }
    }
  }
  const w = p(), _ = r ? a : Math.min(o, w.length * 43 - 3 + l * 2);
  return { rows: w, widths: h, side: r, overlay: c, padding: l, size: _ };
}
const Wi = Q`
  .art { position:absolute; inset:0 }
  .band {
    position:absolute; inset:auto 0 0; display:grid; gap:3px; align-content:center;
    box-sizing:border-box; background:var(--noctis-surface); font-size:13px;
    line-height:1.2; font-variant-numeric:tabular-nums;
  }
  .band[data-immersive] { background:#10182a; box-shadow:inset 0 1px #ffffff18 }
  .band[data-overlay] { background:rgb(8 15 31 / 82%) }
  .band[data-side] { inset:0 0 0 auto }
  .band:not([data-immersive]) { inset-block:0; margin-block:auto }
  .band-row { display:flex; align-items:center; justify-content:space-evenly; gap:3px; min-width:0 }
  .band-row > * { box-sizing:border-box; min-width:0; overflow:clip }
  .band button { height:min(40px,100cqh); gap:5px; background:transparent; user-select:none; touch-action:manipulation }
  .band button:not(:disabled):hover { background:color-mix(in srgb,currentColor 9%,transparent) }
  .band .shortcut { background:color-mix(in srgb,currentColor 7%,transparent); border-radius:15px }
  .band .shortcut[data-on] { background:color-mix(in srgb,var(--lamp) 16%,var(--noctis-surface)) }
  .band .shortcut[data-on] ha-icon {
    color:var(--lamp); filter:drop-shadow(0 0 1px white) drop-shadow(0 0 2px #090b12);
  }
  .shortcut ha-icon { flex:none }
  .shortcut span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
  .band .cell > button { width:100% }
  .band .identity { padding-inline:6px }
  .band[data-side] .identity { max-width:100%; text-align:center }
  .band h2 { font-size:var(--band-title); line-height:1.15; letter-spacing:-.025em }
  .band .area { font-size:11px; line-height:13px }
  .band .metric-body, .measure-strip[data-band] .metric-body {
    padding:0; font-size:13px; gap:3px; font-variant-numeric:tabular-nums;
  }
  .band .metric-body ha-icon { color:inherit }
  .band[data-immersive] .icon { color:#bcd8f7 }
  .band .metric { background:none }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .more[data-error] { color:var(--noctis-focus); font-size:16px; padding:0 }
  .room-summary { display:grid; margin-top:10px; gap:4px; overflow-wrap:anywhere }
  .room-summary button { width:100%; height:auto; min-height:40px; padding:6px 10px; justify-content:start; text-align:start }
  .room-summary button:disabled { background:none; opacity:1 }
  dialog button,dialog .palette { min-width:38px; min-height:38px }
`, z = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function Fi({ width: n, height: e }, t, i, s, o) {
  const { padding: r, gap: c, titleHeight: a, areaHeight: l, metricHeight: u } = z, d = n - 2 * r, h = e - 2 * r, p = Math.max(0, Math.floor((h + c) / (u + c))), b = i === "vertical" || i === "manual", $ = (_) => {
    const m = (d - (_ - 1) * c) / _, y = t.flatMap(({ widths: A }, M) => {
      const Z = A.findIndex((ti) => ti <= m);
      return Z < 0 ? [] : [{ index: M, variant: Z }];
    }).slice(0, _ * p), x = Math.min(_, Math.max(1, y.length)), k = Math.ceil(y.length / x);
    let C = h - k * u - Math.max(0, k - 1) * c;
    const B = a + (y.length ? c : 0), L = s && d >= 28 && C >= B;
    L && (C -= B);
    const F = l + (L || y.length ? c : 0), ae = o && d >= 28 && C >= F;
    return {
      columns: x,
      visible: y,
      showTitle: L,
      showArea: ae,
      degradation: y.reduce((A, { variant: M }) => A + M, 0)
    };
  };
  let w = $(1);
  for (let _ = 2; _ <= t.length; _++) {
    const m = $(_), y = m.visible.length - w.visible.length, x = Number(m.showTitle) - Number(w.showTitle), k = (m.columns - w.columns) * (b ? -1 : 1), C = w.degradation - m.degradation;
    (y || x || (i === "auto" ? C || k : k || C) || Number(m.showArea) - Number(w.showArea)) > 0 && (w = m);
  }
  return w;
}
function fe(n, e = !1, t = "") {
  return f`
    ${n.icon ? f`
      <span class="icon">
        ${e ? g : f`
          <ha-icon .icon=${n.icon}></ha-icon>
          ${n.statusIcon ? f`<ha-icon class="status" .icon=${n.statusIcon}></ha-icon>` : g}
        `}
      </span>
    ` : g}
    ${n.label ? f`<span class="label">${n.label}${n.value ? t : ""}</span>` : g}
    ${n.value ? f`<bdi class="value">${n.value}</bdi>` : g}
  `;
}
function Ge(n, e, t) {
  const i = t?.content ?? "text", s = t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (s === "value")
    return Ae(e);
  if (s === "icon" || i === "icon")
    return n.domain === "sensor" ? [...Ae(e).map((u) => ({ ...u, ...o })), ...Ae(e)] : [{ kind: "icon", ...o }];
  const r = [], c = { kind: "full", label: n.label, value: e.value }, a = { kind: "compact", label: n.compactLabel, value: e.compactValue };
  i === "both" && s !== "compact" && r.push({ ...c, ...o }), s === "full" && r.push(c), i === "both" && r.push({ ...a, ...o }), s === "auto" && r.push(c), r.push(a);
  const l = Ae(e);
  return i === "both" && n.domain === "sensor" && r.push(...l.map((u) => ({ ...u, ...o }))), r.push(...l), i === "both" && n.domain !== "sensor" && r.push({ kind: "icon", ...o }), r;
}
function Ae(n) {
  const e = [{ kind: "value", value: n.value }];
  return n.compactValue !== n.value && e.push({ kind: "value", value: n.compactValue }), e;
}
function _e(n) {
  if (!N(n) || typeof n.state != "string")
    return;
  const e = n.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const At = /* @__PURE__ */ new WeakMap();
function Ft(n, e) {
  const t = n?.entities;
  if (!t || !e || !E(n.areas, e)) return [];
  let i = At.get(t);
  if (!i || i.devices !== n.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const o of Object.keys(t).sort()) {
      const r = t[o];
      if (!r || r.hidden || r.entity_category || !/^(sensor|binary_sensor|cover|light)\./.test(o)) continue;
      const c = r.area_id || E(n.devices, r.device_id)?.area_id;
      if (!c) continue;
      const a = s.get(c);
      a ? a.push(o) : s.set(c, [o]);
    }
    i = { devices: n.devices, ids: s }, At.set(t, i);
  }
  return i.ids.get(e) ?? [];
}
function Zi(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of Ft(n, e)) {
    if (i.startsWith("light.")) continue;
    const s = E(n?.states, i), o = s?.attributes.device_class;
    typeof o == "string" && o ? t.set(i, o) : _e(s) === void 0 && t.set(i, void 0);
  }
  return t;
}
function Zt(n, e, t) {
  return we(n, e) ? (e.startsWith("cover.") && "coverClasses" in n ? n.coverClasses : n.classes).some((s) => s === t) : !1;
}
function Gi(n, e) {
  return Object.entries(n?.states ?? {}).flatMap(([t, i]) => {
    if (!i || !we(e, t)) return [];
    const s = i.attributes.friendly_name;
    return [{
      id: t,
      label: typeof s == "string" && s !== t ? `${s} (${t})` : t,
      matching: Zt(e, t, i.attributes.device_class)
    }];
  }).sort((t, i) => Number(i.matching) - Number(t.matching) || t.label.localeCompare(i.label));
}
function Gt(n, e, t, i) {
  const s = new Intl.NumberFormat(n?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof i == "string" && i ? `${s} ${i}` : s;
}
function Ji(n, e, t) {
  const i = _e(e);
  if (!e || i === void 0 || !Number.isFinite(Number(i))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? Gt(n, Number(i), t, s) : n?.formatEntityState?.(e) || (typeof s == "string" && s ? `${i} ${s}` : i);
}
function Yi(n, e) {
  const t = _e(e);
  if (n.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Ki(n, e, t, i, s, o) {
  const r = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  };
  if (n?.connected === !1) return r;
  const c = "preferred" in e ? i?.[e.preferred] : void 0, a = t?.entities ?? (c ? [c] : Array.from(s).filter(([b, $]) => $ === void 0 ? e.domain !== "sensor" && we(e, b) : Zt(e, b, $)).map(([b]) => b)), l = a.map((b) => E(n?.states, b)), u = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [b, $] of l.entries()) {
      const w = Ji(n, $, nt(e) ? t?.precision ?? 1 : void 0);
      if (w !== void 0)
        return o?.push(a[b]), { value: w, compactValue: w, icon: u || e.icon, unavailable: !1 };
    }
    return a.length && o?.push(a[0]), r;
  }
  const d = a.map((b, $) => Yi(b, l[$]));
  o?.push(...a);
  const h = d.includes(!0);
  if (!h && (!d.length || d.includes(void 0))) return r;
  const p = h ? e.icon : e.inactiveIcon;
  return {
    value: h ? e.active : e.inactive,
    compactValue: h ? e.compactActive : e.compactInactive,
    icon: u || p,
    statusIcon: u ? p : void 0,
    unavailable: !1
  };
}
const kt = (n, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) i.set(n[s], s);
  return i;
}, Le = qe(class extends Re {
  constructor(n) {
    if (super(n), n.type !== D.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(n, e, t) {
    let i;
    t === void 0 ? t = e : e !== void 0 && (i = e);
    const s = [], o = [];
    let r = 0;
    for (const c of n) s[r] = i ? i(c, r) : r, o[r] = t(c, r), r++;
    return { values: o, keys: s };
  }
  render(n, e, t) {
    return this.dt(n, e, t).values;
  }
  update(n, [e, t, i]) {
    const s = zi(n), { values: o, keys: r } = this.dt(e, t, i);
    if (!Array.isArray(s)) return this.ut = r, o;
    const c = this.ut ??= [], a = [];
    let l, u, d = 0, h = s.length - 1, p = 0, b = o.length - 1;
    for (; d <= h && p <= b; ) if (s[d] === null) d++;
    else if (s[h] === null) h--;
    else if (c[d] === r[p]) a[p] = J(s[d], o[p]), d++, p++;
    else if (c[h] === r[b]) a[b] = J(s[h], o[b]), h--, b--;
    else if (c[d] === r[b]) a[b] = J(s[d], o[b]), le(n, a[b + 1], s[d]), d++, b--;
    else if (c[h] === r[p]) a[p] = J(s[h], o[p]), le(n, s[d], s[h]), h--, p++;
    else if (l === void 0 && (l = kt(r, p, b), u = kt(c, d, h)), l.has(c[d])) if (l.has(c[h])) {
      const $ = u.get(r[p]), w = $ !== void 0 ? s[$] : null;
      if (w === null) {
        const _ = le(n, s[d]);
        J(_, o[p]), a[p] = _;
      } else a[p] = J(w, o[p]), le(n, s[d], w), s[$] = null;
      p++;
    } else Ie(s[h]), h--;
    else Ie(s[d]), d++;
    for (; p <= b; ) {
      const $ = le(n, a[b + 1]);
      J($, o[p]), a[p++] = $;
    }
    for (; d <= h; ) {
      const $ = s[d++];
      $ !== null && Ie($);
    }
    return this.ut = r, tt(n, a), O;
  }
});
const R = qe(class extends Re {
  constructor(n) {
    if (super(n), n.type !== D.PROPERTY && n.type !== D.ATTRIBUTE && n.type !== D.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!Ei(n)) throw Error("`live` bindings can only contain a single expression");
  }
  render(n) {
    return n;
  }
  update(n, [e]) {
    if (e === O || e === g) return e;
    const t = n.element, i = n.name;
    if (n.type === D.PROPERTY) {
      if (e === t[i]) return O;
    } else if (n.type === D.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(i)) return O;
    } else if (n.type === D.ATTRIBUTE && t.getAttribute(i) === e + "") return O;
    return tt(n), e;
  }
});
function K(n, e, t, i, s = i, o) {
  if (t?.mode === "hidden") return;
  const r = t?.icon?.trim(), c = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, a = {
    value: i,
    compactValue: s,
    icon: r || o || e.icon,
    statusIcon: r ? o : void 0,
    unavailable: i === "Indisponible"
  };
  a.unavailable && (a.icon = "mdi:help-circle-outline");
  const l = { ...t, content: r ? "both" : "text" }, [u] = Ge(c, a, l), [d] = !t?.mode || t.mode === "auto" ? Ge(c, a, { ...l, mode: "compact" }) : [u];
  n.readings.push({
    description: `${c.label} : ${i}`,
    normal: u,
    narrow: d,
    powerIcon: e === W.power && !r && (!t?.mode || t.mode === "auto") ? o : void 0
  });
}
const Xi = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], st = ["hs", "xy", "rgb", "rgbw", "rgbww"], ke = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Qi = { cool: "mdi:snowflake", heat: "mdi:fire", off: "mdi:power-off" };
function j(n) {
  return typeof n == "number" && Number.isFinite(n) ? n : void 0;
}
function Jt(n) {
  return Array.isArray(n) ? n.filter((e) => typeof e == "string") : [];
}
function Yt(n, e, t, i, s, o) {
  const r = j(i), c = j(s);
  if (r === void 0 || c === void 0 || c < r) return;
  const a = j(t);
  return { type: "number", key: n, label: e, value: a !== void 0 && a >= r && a <= c ? a : void 0, min: r, max: c, step: o };
}
function Je(n) {
  return Array.isArray(n) && n.length === 3 && n.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? n : void 0;
}
function St(n) {
  return `#${n.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function en(n, e) {
  const t = String(n.attributes.color_mode), i = Je(e), s = Je(n.attributes.rgb_color);
  if (n.state !== "on" || !st.includes(t) || !i || !s) return !1;
  const o = t === "hs" || t === "xy", r = (l) => o ? Math.max(...l) / 255 : 1, c = r(s), a = r(i);
  return c > 0 && a > 0 && s.every(
    (l, u) => Math.abs(l / c - i[u] / a) <= 2
  );
}
function tn(n) {
  return n === "off" ? "Arrêt" : Object.hasOwn(oe, n) ? oe[n] : n;
}
function Kt(n, e, t) {
  const i = t.global_entity, s = [...new Set(t.entities ?? Ft(n, e))].filter((o) => o !== i && P("light", o)).map((o) => ({ id: o, global: !1 }));
  return P("light", i) && s.unshift({ id: i, global: !0 }), s;
}
function Xt(n) {
  const e = Jt(n?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Xi.includes(t)),
      show_color: e.some((t) => st.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function Qt(n) {
  const e = Array.isArray(n?.attributes.hvac_modes) ? Jt(n.attributes.hvac_modes) : void 0, t = j(n?.attributes.supported_features), i = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: i(ke.targetTemperature),
    range: i(ke.targetRange),
    on: i(ke.turnOn),
    off: i(ke.turnOff)
  };
}
function nn(n, e, t) {
  const i = e.attributes, s = Xt(e), o = e.state === "on", r = o ? "Allumé" : "Éteint", c = n.readings?.power;
  if (c?.mode !== "hidden" && (t.compactIcon = c?.icon || (o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"), o)) {
    const a = i.color_mode === "color_temp" ? n.readings?.color_temperature : n.readings?.color, l = { entity: t.id, dynamic: a?.mode !== "hidden", x: 50, y: 50, extent: 100 };
    t.indicator = It([l], { states: { [t.id]: e } })[0].color;
  }
  if (K(
    t,
    W.power,
    c,
    r,
    r,
    o ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), n.show_power !== !1) {
    const a = c?.mode === "hidden" ? ["on", "off"] : [o ? "off" : "on"];
    for (const l of a)
      t.commands.push({
        key: l,
        label: l === "on" ? "Allumer" : "Éteindre",
        service: `turn_${l}`,
        confirmed: (u) => u.state === l
      });
  }
  if (s?.show_brightness) {
    const a = j(i.brightness), l = a === void 0 ? void 0 : Math.max(1, Math.round(a * 100 / 255));
    e.state === "on" && l !== void 0 && (n.readings?.brightness?.mode !== "hidden" && (t.compactValue = `${l}%`), K(t, W.brightness, n.readings?.brightness, `${l} %`)), n.show_brightness !== !1 && t.commands.push({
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
        value: n.readings?.brightness?.mode === "hidden" ? void 0 : l
      }],
      confirmed: (u, d) => u.state === "on" && typeof d.brightness_pct == "number" && Math.abs((j(u.attributes.brightness) ?? -255) - d.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const a = st.includes(String(i.color_mode)) ? Je(i.rgb_color) : void 0;
    e.state === "on" && a && K(t, W.color, n.readings?.color, St(a)), n.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: a && n.readings?.color?.mode !== "hidden" ? St(a) : void 0
      }],
      confirmed: (l, u) => en(l, u.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const a = i.color_mode === "color_temp" ? j(i.color_temp_kelvin) : void 0, l = Yt(
      "color_temp_kelvin",
      "Température de couleur (K)",
      n.readings?.color_temperature?.mode === "hidden" ? void 0 : a,
      i.min_color_temp_kelvin,
      i.max_color_temp_kelvin,
      1
    );
    e.state === "on" && a !== void 0 && K(t, W.color_temperature, n.readings?.color_temperature, `${a} K`), n.show_color_temperature !== !1 && l && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [l],
      confirmed: (u, d) => u.state === "on" && u.attributes.color_mode === "color_temp" && u.attributes.color_temp_kelvin === d.color_temp_kelvin
    });
  }
}
function sn(n, e, t, i, s) {
  const o = i.attributes, r = Qt(i), c = r.modes ?? [], a = r.range && (!r.single || i.state === "heat_cool"), l = typeof o.temperature_unit == "string" ? o.temperature_unit : n?.config?.unit_system?.temperature, u = (p) => {
    const b = j(o[p]);
    return b === void 0 ? "Indisponible" : Gt(n, b, t, l);
  }, d = e.show_mode !== !1 && e.readings?.mode?.mode !== "hidden", h = e.show_target_temperature !== !1 && e.readings?.target_temperature?.mode !== "hidden";
  if (d) {
    const p = tn(i.state), b = E(Qi, i.state);
    s.compactIcon = e.readings?.mode?.icon || b, K(s, me.mode, e.readings?.mode, p, p, b);
  }
  if (e.show_current_temperature !== !1 && K(s, me.current_temperature, e.readings?.current_temperature, u("current_temperature")), h && (a || r.single) && (!a && j(o.temperature) !== void 0 && (s.compactValue = u("temperature").replace(/\s/g, "")), K(s, me.target_temperature, e.readings?.target_temperature, a ? `${u("target_temp_low")} – ${u("target_temp_high")}` : u("temperature"))), e.show_turn_on !== !1 && (!d || i.state === "off") && r.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (p) => p.state !== "off"
  }), e.show_turn_off !== !1 && (!d || i.state !== "off") && (r.off || c.includes("off"))) {
    const p = r.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: p ? "turn_off" : "set_hvac_mode",
      data: p ? void 0 : { hvac_mode: "off" },
      confirmed: (b) => b.state === "off"
    });
  }
  for (const [p, b] of Object.entries(oe))
    !c.includes(p) || e.modes?.[p] === !1 || s.commands.push({
      key: `mode_${p}`,
      label: b,
      service: "set_hvac_mode",
      data: { hvac_mode: p },
      pressed: d ? i.state === p : void 0,
      confirmed: ($) => $.state === p
    });
  if (e.show_setpoint !== !1 && (a || r.single)) {
    const p = j(o.target_temp_step), $ = (a ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: w, label: _ }) => Yt(
      w,
      l ? `${_} (${l})` : _,
      h ? o[w] : void 0,
      o.min_temp,
      o.max_temp,
      p !== void 0 && p > 0 ? p : "any"
    ));
    $.every((w) => w !== void 0) && s.commands.push({
      key: a ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: $,
      confirmed: (w, _) => $.every(({ key: m }) => w.attributes[m] === _[m])
    });
  }
}
function ei(n, e) {
  const t = [], i = (r, c, a = !1) => {
    const l = E(n?.states, c), u = n?.connected !== !1 && _e(l) !== void 0 && (r !== "light" || l?.state === "on" || l?.state === "off"), d = l?.attributes.friendly_name, h = typeof d == "string" && d.trim() ? d : c, p = {
      id: c,
      domain: r,
      label: a ? `Éclairage global : ${h}` : h,
      available: u,
      readings: [],
      commands: []
    };
    u && l && (r === "light" && e.lighting && nn(e.lighting, l, p), r === "climate" && e.climate && sn(n, e.climate, e.metrics?.temperature?.precision ?? 1, l, p)), (!u || p.readings.length || p.commands.length) && t.push(p);
  }, { lighting: s, climate: o } = e;
  if (s && s.enabled !== !1 && Object.keys(W).some((r) => s[`show_${r}`] !== !1 || s.readings?.[r]?.mode !== "hidden"))
    for (const { id: r, global: c } of Kt(n, e.area, s)) i("light", r, c);
  return o && o.enabled !== !1 && P("climate", o.entity) && ([
    o.show_mode,
    o.show_current_temperature,
    o.show_target_temperature,
    o.show_setpoint,
    o.show_turn_on,
    o.show_turn_off
  ].some((c) => c !== !1) || Object.keys(oe).some((c) => o.modes?.[c] !== !1)) && i("climate", o.entity), t;
}
function on(n, e) {
  const t = { ...n.data };
  for (const i of n.fields ?? []) {
    const s = e.get(i.key);
    if (!s?.trim()) return;
    if (i.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(s) || s === "#000000") return;
      t[i.key] = [1, 3, 5].map((o) => Number.parseInt(s.slice(o, o + 2), 16));
    } else {
      const o = Number(s), r = i.step === "any" ? 0 : (o - i.min) / i.step;
      if (!Number.isFinite(o) || o < i.min || o > i.max || Math.abs(r - Math.round(r)) > 1e-6) return;
      t[i.key] = o;
    }
  }
  if (!(typeof t.target_temp_low == "number" && typeof t.target_temp_high == "number" && t.target_temp_low > t.target_temp_high))
    return t;
}
const rn = 12e3, an = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function He(n, e, t) {
  return !!(n?.callService && n.connected !== !1 && E(
    E(n.services, e),
    t
  ));
}
class cn {
  constructor(e) {
    this.host = e, e.addController(this);
  }
  host;
  pending = /* @__PURE__ */ new Map();
  messages = /* @__PURE__ */ new Map();
  selected;
  // Value is true only after a pointer gesture has actually edited the range.
  gestures = /* @__PURE__ */ new Map();
  hostDisconnected() {
    this.gestures.clear(), this.selected = void 0;
    for (const { timer: e } of this.pending.values()) clearTimeout(e);
    this.pending.clear(), this.messages.clear();
  }
  updateStates(e) {
    for (const [t, i] of this.pending) {
      if (!e || e.connected === !1) {
        this.finish(t, i, "Connexion perdue. Résultat non confirmé.");
        continue;
      }
      const s = E(e.states, t);
      i.acknowledged && s && _e(s) !== void 0 && i.command.confirmed(s, i.data) && this.finish(t, i, "État confirmé.");
    }
  }
  finish(e, t, i) {
    this.pending.get(e) === t && (clearTimeout(t.timer), this.pending.delete(e), this.messages.set(e, i), this.host.requestUpdate());
  }
  report(e, t) {
    this.messages.set(e, t), this.host.requestUpdate();
  }
  async activate(e, t, i, s, o, r) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || r || !s || this.pending.has(t)) return;
    const c = o(), a = ei(c, s).find(($) => $.id === t), l = a?.commands.find(($) => $.key === i);
    if (!a || !l || l.pressed || !c?.callService || !He(c, a.domain, l.service)) return;
    const d = e.currentTarget.closest(".command")?.querySelectorAll("input") ?? [], h = on(l, new Map(Array.from(d, ({ name: $, value: w }) => [$, w])));
    if (!h) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const p = E(c.states, t);
    if (p && l.confirmed(p, h)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const b = {
      command: l,
      data: h,
      acknowledged: !1,
      timer: setTimeout(() => this.finish(t, b, "État non confirmé dans le délai prévu."), rn)
    };
    this.pending.set(t, b), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(a.domain, l.service, h, { entity_id: t }, !1), this.pending.get(t) !== b) return;
      b.acknowledged = !0, this.updateStates(o());
    } catch ($) {
      const w = N($) && ["unauthorized", "forbidden", "permission_denied"].includes(String($.code));
      this.finish(t, b, w ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
    }
  }
  details(e) {
    this.selected = e, this.host.requestUpdate(), this.host.updateComplete.then(() => {
      this.host.isConnected && this.host.shadowRoot?.querySelector("dialog")?.showModal();
    });
  }
  feedback(e) {
    return { pending: this.pending.has(e), message: this.messages.get(e) };
  }
  command(e, t, i, s, o) {
    const { id: r, label: c } = e, a = this.pending.has(r), l = (h) => s(h, r, t.key), u = `${t.label} — ${c}`;
    if (!t.fields) return f`
      <button class="command action" type="button" aria-label=${u} title=${u}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${a || t.pressed ? "true" : g}
        ?disabled=${i} @click=${l}>
        <ha-icon aria-hidden="true" .icon=${`mdi:${an[t.key] ?? "tune"}`}></ha-icon>
        ${o ? t.label : g}
      </button>`;
    const d = t.fields[0];
    if (d.type === "color") return f`<div class="command swatches">
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${d.key} .value=${R(d.value ?? "#000000")}
          ?disabled=${i || a} @change=${l}>
      </label>
      ${o ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, p]) => f`<button type="button" aria-label=${p} title=${p}
          style=${`background:${h}`} ?disabled=${i || a} @click=${(b) => {
      const $ = b.currentTarget.closest(".command").querySelector("input");
      $.value = h, l(b);
    }}></button>`) : g}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${r}:${t.key}:${o}`, p = this.gestures.has(h), b = () => {
        const $ = this.gestures.get(h);
        this.gestures.delete(h), $ === !1 && this.host.requestUpdate(), $ === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      };
      return f`<label class="command slider">
        ${o ? d.label : g}
        <input type="range" aria-label=${d.label} name=${d.key}
          min=${d.value === void 0 ? d.min - 1 : d.min} max=${d.max} step=${d.step}
          .value=${p ? O : R(String(d.value ?? d.min - 1))}
          aria-valuetext=${p ? O : d.value === void 0 ? R("À régler") : g}
          @pointerdown=${($) => {
        $.isTrusted && $.isPrimary && $.button === 0 && this.gestures.set(h, !1);
      }}
          @pointerup=${b} @lostpointercapture=${b}
          @pointercancel=${() => {
        b(), this.host.requestUpdate();
      }}
          @blur=${b}
          @input=${($) => {
        this.gestures.has(h) && this.gestures.set(h, !0);
        const w = $.currentTarget;
        w.valueAsNumber < d.min && (w.valueAsNumber = d.min), w.removeAttribute("aria-valuetext");
      }}
          @keydown=${($) => {
        $.repeat && $.preventDefault();
      }}
          ?disabled=${i || a} @change=${($) => {
        b(), l($);
      }}>
      </label>`;
    }
    if (!o && t.key === "temperature" && d.value !== void 0) {
      const h = d.value, p = d.step === "any" ? 0.5 : d.step, b = ($) => {
        const w = Number((h + $ * p).toFixed(8)), _ = `${$ > 0 ? "Augmenter" : "Diminuer"} la consigne — ${c}`;
        return f`<div class="command">
          <input type="hidden" name=${d.key} .value=${String(w)}>
          <button type="button" aria-label=${_} title=${_}
            ?disabled=${i || a || w < d.min || w > d.max}
            @click=${l}>${$ > 0 ? "+" : "−"}</button>
        </div>`;
      };
      return f`<div class="stepper">${b(-1)}<b title=${d.label}>${h}°</b>${b(1)}</div>`;
    }
    return f`<div class="command target">
      ${t.fields.map((h) => h.type === "number" ? f`
        <label>${o ? h.label : g}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${i || a}
            @keydown=${(p) => {
      p.key === "Enter" && l(p);
    }}>
        </label>` : g)}
      <button type="button" title=${u} aria-label=${u}
        ?disabled=${i || a} @click=${l}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, i, s, o, r, c, a) {
    const l = Math.max(1, Math.floor((s + 4) / 328)), u = Math.max(1, Math.floor((o + 1) / 42)), d = l * u, h = e.slice(0, d);
    d > 1 && e.length > d && e.at(-1)?.domain === "climate" && (h[d - 1] = e[e.length - 1]);
    const p = (s + 4) / Math.max(1, Math.min(l, h.length)) - 4, b = e.find(({ id: m }) => m === this.selected) ?? e[0], $ = (m, y) => {
      const { id: x, label: k, commands: C } = m, B = t ? "" : this.messages.get(x), L = k.startsWith("Éclairage global : ") ? "Éclairage" : k === r ? m.domain === "light" ? "Lumière" : "Climat" : k;
      let F = p - 130;
      const ae = y ? C : [...C].sort((A, M) => +(M.key === "temperature") - +(A.key === "temperature")).filter(({ key: A }) => {
        if (A === "range" || A === "color_temperature") return !1;
        const M = A === "brightness" ? 90 : A === "temperature" ? 128 : 36;
        return F < M ? !1 : (F -= M, !0);
      });
      return f`<section class="equipment-item" aria-label=${k}>
        ${y ? g : f`<div class="caption">
          <strong title=${k}>${L}</strong>
          ${m.available ? m.readings.slice(0, 1).map(({ narrow: A, description: M, powerIcon: Z }) => f`
              <span ?data-power=${!!Z} title=${M} aria-label=${M}>${Z ? f`
                <ha-icon aria-hidden="true" .icon=${Z} ?data-lit=${Z === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${M}</span>` : fe(A)}</span>`) : "Indisponible"}
        </div>`}
        ${y ? f`<div class="readings">
          ${m.indicator ? f`<span aria-hidden="true" class="lamp-tint"
            style=${`background-color:${m.indicator}`}></span>` : g}
          ${m.available ? m.readings.map(({ description: A, normal: M }) => f`
            <div class="equipment-reading" title=${A}>
              <span aria-hidden="true">${fe(M, !1, " :")}</span>
              <span class="sr-only">${A}</span>
            </div>`) : "Indisponible"}
        </div>` : g}
        ${Le(ae, ({ key: A }) => A, (A) => this.command(
        m,
        A,
        t || !He(i, m.domain, A.service),
        c,
        y
      ))}
        ${y && a ? C.filter((A) => A.key === "temperature" && A.fields?.[0].value !== void 0).map((A) => this.command(m, A, t || !He(i, m.domain, A.service), c, !1)) : g}
        <span role="status" class=${y ? "" : "sr-only"}>${B ?? ""}</span>
        ${y || !m.available && e.length <= d ? g : w(m)}
      </section>`;
    }, w = (m) => f`
      <button type="button" class="more" aria-label=${`Détails — ${m.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(m.id) ?? "Détails"}
        @click=${() => this.details(m.id)}>${e.length > d && m === h.at(-1) && p >= 134 && (t || !this.messages.has(m.id)) ? f`<b>+${e.length - d}</b>` : f`<ha-icon .icon=${t || !this.messages.has(m.id) ? "mdi:dots-horizontal" : this.pending.has(m.id) ? "mdi:clock-outline" : this.messages.get(m.id) === "État confirmé." ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon>`}</button>`, _ = p < 134 || o < 38;
    return f`
      ${a ? g : f`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${_ ? 1 : Math.min(l, h.length)}`}>
        ${_ ? w(b) : Le(h, ({ id: m }) => m, (m) => $(m, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" @close=${() => {
      this.selected = void 0, this.host.requestUpdate();
    }}>
        ${this.selected ? f`
          <header>
            ${b ? f`<select aria-label="Équipement" .value=${R(b.id)} @change=${(m) => {
      this.selected = m.target.value, this.host.requestUpdate();
    }}>
              ${e.map(({ id: m, label: y }) => f`<option value=${m} ?selected=${b.id === m}>${y}</option>`)}
            </select>` : f`<strong>Informations</strong>`}
            <button type="button" aria-label="Fermer" @click=${(m) => m.target.closest("dialog")?.close()}>×</button>
          </header>
          ${b ? Le([b], ({ id: m }) => m, (m) => $(m, !0)) : g}
          ${a}
        ` : g}
      </dialog>
    `;
  }
}
const ln = Q`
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
  button[aria-pressed=true], button:hover { box-shadow:inset 0 0 0 1px var(--noctis-focus) }
  button[aria-pressed=true] { background:color-mix(in srgb,var(--noctis-focus) 24%,var(--noctis-input-surface)) }
  .caption ha-icon { --mdc-icon-size:15px; --ha-icon-display-size:15px }
  .caption:has([data-power]) { display:flex; align-items:center; gap:5px }
  .caption > [data-power] { flex:none; order:-1 }
  .caption [data-lit], .viewport:has(.scene) button[aria-pressed=true] { color:var(--noctis-focus) }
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
  dialog {
    width:min(390px,88vw); box-sizing:border-box; padding:16px; border:1px solid var(--noctis-border);
    color:var(--noctis-text); background:var(--noctis-surface); border-radius:22px; font-size:14px;
  }
  dialog::backdrop { background:#050918a8 }
  header { display:flex; gap:10px; align-items:center; justify-content:space-between }
  select { flex:1; padding:10px; font-weight:600 }
  dialog .equipment-item { flex-wrap:wrap; padding:0; gap:8px; background:none }
  dialog .action { width:auto; padding-inline:10px; gap:5px; height:38px }
  dialog .slider, dialog [role=status], .readings { flex-basis:100% }
  dialog .slider { grid-template-columns: auto minmax(0,1fr); gap:8px }
  .readings { display:flex; gap:8px 14px; flex-wrap:wrap; margin-block:12px; overflow-wrap:anywhere }
  .lamp-tint { width:16px; height:16px; border-radius:50%; border:1px solid currentColor; align-self:center }
  .equipment-reading > span:first-child { display:flex; align-items:center; flex-wrap:wrap; gap:4px }
`, Et = 184;
class dn extends ie {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new cn(this);
  config;
  image;
  compact = !1;
  hold;
  cancelTap = !1;
  pressed;
  bandWidths = [];
  homeAssistant;
  signature;
  lights = [];
  viewportSize;
  observer;
  static getConfigElement() {
    return document.createElement(Ve);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Fe, show_doors: !0, show_windows: !0 };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom();
  }
  setConfig(e) {
    const t = this.config;
    this.config = Vt(e), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const i = We(this.config) === "immersive";
    this.compact = i || !!this.config.mode || !!this.config.band;
    const s = this.config.background;
    this.image = i ? s?.cozy ? { ...s, zones: Mi(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const d = It(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(d) && (this.lights = d, this.requestUpdate());
    }
    const i = e.lighting || e.climate ? ei(t, e) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(i) && (this.controls = i);
    const s = E(t?.areas, e.area), o = Ue(t?.areas, e.area), r = e.name?.trim(), c = e.show_name === !1 ? void 0 : r || o || "Pièce", a = Zi(t, e.area), l = {
      presentation: e.presentation ?? Fe,
      title: c,
      area: e.show_area !== !1 && o !== c ? o : void 0,
      metrics: ji(e).map((d) => {
        const h = e.metrics?.[d.key], p = [], b = Ki(t, d, h, s, a, p), $ = this.compact && !h?.content && (!h?.mode || h.mode === "auto");
        return {
          ids: p,
          field: d.field,
          description: `${d.label} : ${b.value}`,
          variants: Ge(d, b, $ ? { ...h, content: "icon" } : h)
        };
      })
    }, u = JSON.stringify(l);
    u !== this.signature && (this.signature = u, this.bandWidths = [], this.measuredLayout = void 0, this.room = l);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return Et / 50;
  }
  connectedCallback() {
    super.connectedCallback(), this.observeViewport();
  }
  disconnectedCallback() {
    this.pressed = void 0, this.cancelHold(), this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.measuredLayout = void 0, this.equipmentHeight = void 0, super.disconnectedCallback();
  }
  firstUpdated() {
    this.observeViewport();
  }
  updated(e) {
    (e.has("room") || e.has("controls") || e.has("config")) && this.measureLayout();
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const i = new ResizeObserver((s) => {
      if (this.observer === i) {
        for (const { target: o, contentRect: { width: r, height: c } } of s)
          o === e && ((r !== this.viewportSize?.width || c !== this.viewportSize.height) && this.requestUpdate(), this.viewportSize = { width: r, height: c });
        this.measureLayout();
      }
    });
    this.observer = i, i.observe(e), i.observe(t);
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: i, area: s } = this.room, o = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let r = 0;
    const c = e.map(({ variants: m }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: m.map(() => o[r++].offsetWidth + 1)
    }));
    if (this.compact) {
      const m = c.map((y) => y.widths.map((x) => Math.max(40, x + 10)));
      JSON.stringify(this.bandWidths) !== JSON.stringify(m) && (this.bandWidths = m, this.requestUpdate());
      return;
    }
    const { width: a, height: l } = this.viewportSize, u = l - 2 * z.padding, d = this.controls?.length ?? 0, h = (i ? z.titleHeight + z.gap : 0) + (e.length ? z.metricHeight + z.gap : 0), p = Math.max(1, Math.floor((u - h + 1) / 42)), b = Math.max(1, Math.floor((a - 4) / 328)), $ = d && a > 0 && l > 0 ? Math.min(l, Math.max(1, Math.min(
      u,
      a < 142 ? 40 : Math.min(p, Math.ceil(d / b)) * 42 - 1
    ))) : 0, w = l - ($ ? $ + z.gap : 0);
    this.equipmentHeight !== $ && (this.equipmentHeight = $);
    const _ = Fi({ width: a, height: w }, c, t, !!i, !!s);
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
  moreInfo(e) {
    !e || this.inEditor() || (this.renderRoot.querySelector("dialog")?.close(), this.dispatchEvent(new CustomEvent("hass-more-info", {
      bubbles: !0,
      composed: !0,
      detail: { entityId: e }
    })));
  }
  shortcut(e, t) {
    const { id: i, domain: s, commands: o, label: r, compactIcon: c, indicator: a, compactValue: l } = e, u = o.filter((m) => m.key === "on" || m.key === "off"), d = s === "light" && u.length > 0, h = () => {
      this.inEditor() || this.panel.details(i);
    }, { pending: p, message: b } = this.panel.feedback(i), $ = d ? u.length === 1 ? u[0].label : "Marche / arrêt" : "Détails", w = `${$} — ${r}${l ? ` · ${l}` : ""}`, _ = e.available ? c ?? (s === "climate" ? "mdi:thermostat" : "mdi:lightbulb-outline") : "mdi:help-circle-outline";
    return ne(`${i}:${$}`, f`<button class="shortcut" type="button" data-domain=${s}
      style=${H({ "--lamp": a })} ?data-on=${!!a} title=${b ?? w}
      aria-label=${w} aria-busy=${String(p)} ?disabled=${this.inEditor()}
      @pointerdown=${(m) => {
      if (this.cancelHold(), this.cancelTap = !m.isPrimary || m.button !== 0, this.pressed = m.isTrusted && !this.cancelTap ? m.currentTarget : void 0, this.cancelTap || !m.isTrusted || !d) return;
      const y = m.currentTarget;
      y.setPointerCapture(m.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), y.isConnected && h();
      }, 500);
    }}
      @pointermove=${(m) => {
      if (!this.hold) return;
      const y = m.currentTarget.getBoundingClientRect();
      (m.clientX < y.left || m.clientX > y.right || m.clientY < y.top || m.clientY > y.bottom) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${() => this.cancelHold()} @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(m) => m.preventDefault()}
      @keydown=${(m) => {
      (m.key === "ArrowDown" || m.key === "ContextMenu") && (m.preventDefault(), h()), m.repeat && m.preventDefault();
    }}
      @click=${(m) => {
      m.stopPropagation();
      const y = this.pressed === m.currentTarget;
      if (this.pressed = void 0, !m.isTrusted || m.detail && (this.cancelTap || !y) || this.inEditor()) return;
      if (!d) return h();
      const x = E(this.homeAssistant?.states, i)?.state;
      x !== "on" && x !== "off" || this.panel.activate(
        m,
        i,
        x === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
      <ha-icon aria-hidden="true" .icon=${p ? "mdi:clock-outline" : _}></ha-icon>
      ${t && l ? f`<span>${l}</span>` : g}
    </button>`);
  }
  renderBand(e, t, i) {
    const s = this.controls ?? [], o = s.find((m) => m.id === t.lighting?.global_entity), r = s.find((m) => m.domain === "climate"), c = this.inEditor(), a = [], l = [e.title, e.area].filter(Boolean).join(" · ");
    l && a.push({ key: "title", minimum: 58, width: 118, priority: 2, render: (m) => f`
      <div class="identity" title=${l} style=${H({
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : m ? 21 : 16)}px`
    })}>
        ${e.title ? f`<h2>${e.title}</h2>` : g}
        ${e.area ? f`<div class="area">${e.area}</div>` : g}
      </div>` });
    for (const [m, y] of e.metrics.entries()) {
      const { ids: x, description: k, variants: C, field: B } = y, L = this.bandWidths[m];
      L && a.push({
        key: B,
        minimum: Math.min(...L),
        width: L[0],
        alternatives: L,
        priority: 4 + m,
        render: () => {
          const F = C[L.findIndex((ae) => ae <= h.widths.get(B))];
          return f`
        <button type="button" data-metric=${B} class="metric" title=${k}
          data-variant=${F.kind}
          aria-label=${k} ?disabled=${c || !x.length}
          @click=${() => x.length === 1 ? this.moreInfo(x[0]) : this.panel.details("room")}>
          <span class="metric-body" aria-hidden="true">${fe(F)}</span>
        </button>`;
        }
      });
    }
    for (const m of [o, r])
      m && a.push({
        key: m.domain,
        minimum: 40,
        width: m.compactValue ? 84 : 40,
        priority: m === o ? 1 : 3,
        render: (y) => this.shortcut(m, y)
      });
    if (!a.length && !s.length)
      return this.image ? f`<div class="art">${_t(this.image, this.lights)}</div>` : g;
    const u = o && !c ? this.panel.feedback(o.id).message : void 0, d = u && !/^(État confirmé|En attente|État déjà)/.test(u);
    a.push({ key: "more", minimum: 40, width: 40, priority: 0, render: () => f`
      <button class="more" type="button" aria-label="Détails de la pièce et des équipements"
        title=${u ?? "Détails"} ?disabled=${c} ?data-error=${d}
        @click=${() => this.panel.details(s[0]?.id ?? "room")}>${d ? "!" : "…"}</button>` });
    const h = Vi(i, t.band, a, !!this.image), { side: p, overlay: b, padding: $, size: w } = h, _ = f`<div class="room-summary">
      ${l ? f`<strong>${l}</strong>` : g}
      ${e.metrics.map(({ description: m, ids: y }) => f`
        ${y.length === 1 ? g : f`<span>${m}</span>`}
        ${y.map((x) => ne(x, f`
          <button type="button" ?disabled=${c} @click=${() => this.moreInfo(x)}>
            ${y.length === 1 ? m : x}
          </button>`))}`)}
    </div>`;
    return f`
      ${this.image ? f`<div class="art" style=${H({
      bottom: !p && !b ? `${w}px` : void 0,
      right: p ? `${w}px` : void 0
    })}>${_t(this.image, this.lights)}</div>` : g}
      <div class="band" ?data-side=${p} ?data-overlay=${b} ?data-immersive=${!!this.image}
        style=${H({
      width: p ? `${w}px` : void 0,
      height: p ? void 0 : `${w}px`,
      padding: `${$}px`
    })}>
        ${h.rows.map((m) => f`<div class="band-row">${m.map((y) => {
      const x = a.find((C) => C.key === y), k = h.widths.get(y);
      return ne(y, f`<div class="cell" style=${H({ width: `${k}px`, flexGrow: y === "title" ? "1" : "0" })}>
            ${x.render(k === x.width)}
          </div>`);
    })}</div>`)}
        <span class="sr-only" role="status">${u}</span>
      </div>
      ${this.panel.render(
      s,
      c,
      this.homeAssistant,
      i.width,
      i.height,
      e.title,
      (m, y, x) => {
        this.panel.activate(m, y, x, this.config, () => this.homeAssistant, this.inEditor());
      },
      _
    )}
    `;
  }
  render() {
    const e = this.room, t = this.measuredLayout, i = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return Bi("Noctis Room Card", f`
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${!!this.controls?.length} aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${e?.metrics.map(({ variants: s }) => s.map((o) => f`
            <div class="metric-body">${fe(o, !0)}</div>
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? f`
        <div class="content" style=${H({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": i ? `${i + z.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - i - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? f`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? f`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? f`
            <ul class="metrics" role="list" style=${H({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: o }) => {
      const r = e.metrics[s], c = r.variants[o];
      return f`
                  <li class="metric" data-metric=${r.field} data-variant=${c.kind}
                      title=${r.description}>
                    <div class="metric-body" aria-hidden="true">${fe(c)}</div>
                    <span class="sr-only">${r.description}</span>
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && i && this.controls ? f`
        <div class="equipment-slot" style=${H({ "--equipment-height": `${i}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * z.padding,
      i,
      e?.title,
      (s, o, r) => {
        this.panel.activate(s, o, r, this.config, () => this.homeAssistant, this.inEditor());
      }
    )}
        </div>
      ` : g}
    `);
  }
  static styles = [Wt, Di, Li, ln, Q`
    :host {
      --noctis-intrinsic-height: ${U(Et)}px;
    }

    .content {
      position: relative;
      display: grid;
      align-content: center;
      gap: ${U(z.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${U(z.padding)}px;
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
      inset-inline: min(${U(z.padding)}px, 10cqw);
      inset-block-end: min(${U(z.padding)}px, 10cqh);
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
      line-height: ${U(z.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${U(z.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${U(z.gap)}px;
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
      block-size: ${U(z.metricHeight)}px;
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
  `, Wi];
}
function de(n) {
  return Object.entries(n).map(([e, t]) => f`<option value=${e}>${t}</option>`);
}
function T(n) {
  return n.currentTarget.value;
}
class un extends ie {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  setConfig(e) {
    this.config = Vt(e);
  }
  connectedCallback() {
    super.connectedCallback(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  updated() {
    for (const e of this.renderRoot.querySelectorAll("select[data-value]"))
      e.value = e.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, ii(this, e);
  }
  selector(e, t, i, s, o) {
    return this.hass && customElements.get("ha-selector") ? f`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${i} .label=${e} .required=${!1}
        @value-changed=${(r) => {
      r.stopPropagation(), s(r.detail.value);
    }}></ha-selector>
    ` : o();
  }
  changeText(e, t) {
    if (!this.config) return;
    const i = { ...this.config };
    t ? i[e] = t : delete i[e], this.changeConfig(i);
  }
  changeMetric(e, t, i) {
    if (!this.config) return;
    const s = { ...this.config.metrics }, o = { ...s[e] };
    i === void 0 ? Reflect.deleteProperty(o, t) : o[t] = i, Object.keys(o).length ? s[e] = o : delete s[e];
    const r = { ...this.config, metrics: s };
    Object.keys(s).length || delete r.metrics, this.changeConfig(r);
  }
  renderEntitySelection(e, t) {
    const i = e.domain === "binary_sensor";
    return this.selector(i ? "Entités" : "Entité", {
      entity: { multiple: i, filter: [{ domain: "coverClasses" in e ? ["binary_sensor", "cover"] : [e.domain] }] }
    }, i ? t : t[0], (s) => {
      const o = Array.isArray(s) ? s : [s];
      this.changeMetric(e.key, "entities", o.filter(
        (r) => typeof r == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(r) && we(e, r)
      ).slice(0, i ? o.length : 1));
    }, () => this.fallbackMetricEntities(e, t, i));
  }
  fallbackMetricEntities(e, t, i) {
    const s = Gi(this.hass, e), o = (c) => s.find((a) => a.id === c)?.label ?? `${c} (absente)`, r = s.filter(({ id: c }) => !i || !t.includes(c));
    return f`
      ${i && t.length ? f`
        <ul class="selected">
          ${t.map((c) => f`
            <li>
              <span>${o(c)}</span>
              <button type="button" aria-label=${`Retirer ${c}`}
                @click=${(a) => {
      a.currentTarget.closest("fieldset")?.querySelector(".entity-select")?.focus(), this.changeMetric(e.key, "entities", t.filter((l) => l !== c));
    }}>
                Retirer
              </button>
            </li>
          `)}
        </ul>
      ` : g}
      <label class="control">
        <span>${i ? "Ajouter une entité" : "Entité"}</span>
        <select class="entity-select" data-value=${i ? "" : t[0] ?? ""} @change=${(c) => {
      const a = T(c);
      (!i || a) && this.changeMetric(e.key, "entities", i ? [...t, a] : a ? [a] : []);
    }}>
          <option value="" ?disabled=${i}>${i ? "Choisir une entité" : "Aucune entité"}</option>
          ${!i && t[0] && !s.some(({ id: c }) => c === t[0]) ? f`<option value=${t[0]}>${o(t[0])}</option>` : g}
          ${r.map(({ id: c, label: a }) => f`<option value=${c}>${a}</option>`)}
        </select>
      </label>
    `;
  }
  renderMetric(e, t) {
    const { key: i, label: s, field: o } = t, r = e.metrics?.[i], c = r?.mode ?? "auto", a = r?.entities !== void 0, l = Ze(e, t), u = t.domain === "sensor", d = { ...Lt, icon: u ? "Icône et valeur" : "Icône d’état seule" }, h = { ...Ee, icon: u ? "Icône et valeur" : "Icône d’état seule" };
    return f`
      <details>
      <summary>${s}</summary>
      <fieldset>
        <legend class="sr-only">${s}</legend>
        <label><input type="checkbox" .checked=${R(l)}
          @change=${(p) => this.changeConfig({
      ...e,
      [o]: p.currentTarget.checked
    })}> Afficher ${s.toLocaleLowerCase("fr")}</label>
        ${l ? f`
          <label class="control">
            <span>Mode de rendu</span>
            <select data-value=${c} @change=${(p) => this.changeMetric(i, "mode", T(p))}>
              ${de(h)}
            </select>
          </label>
          ${c !== "hidden" ? f`
            ${this.sourceSelection(a, (p) => this.changeMetric(i, "entities", p ? [] : void 0))}
            ${a ? this.renderEntitySelection(t, r.entities ?? []) : g}
            ${c !== "value" && c !== "icon" ? f`
              <label class="control">
                <span>Libellé et pictogramme</span>
                <select data-value=${r?.content ?? "text"}
                  @change=${(p) => this.changeMetric(i, "content", T(p))}>
                  ${de(d)}
                </select>
              </label>
            ` : g}
            ${c !== "value" && (c === "icon" || r?.content && r.content !== "text") ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      r?.icon,
      (p) => this.changeMetric(i, "icon", typeof p == "string" && p.trim() || void 0),
      () => f`
                  <label class="control">Icône personnalisée
                    <input .value=${R(r?.icon ?? "")} placeholder=${t.icon}
                      @change=${(p) => this.changeMetric(
        i,
        "icon",
        p.currentTarget.value.trim() || void 0
      )}>
                  </label>
                `
    ) : g}
            ${nt(t) ? this.precisionSelection(r?.precision) : g}
          ` : g}
        ` : g}
      </fieldset>
      </details>
    `;
  }
  precisionSelection(e) {
    return f`
      <label class="control">
        Décimales de température
        <select data-value=${String(e ?? 1)} @change=${(t) => {
      this.changeMetric("temperature", "precision", Number(T(t)));
    }}>
          ${[0, 1, 2, 3, 4, 5, 6].map((t) => f`<option value=${t}>${t}</option>`)}
        </select>
      </label>
    `;
  }
  sourceSelection(e, t) {
    return f`
      <label class="control">
        <span>Source des entités</span>
        <select data-value=${e ? "manual" : "auto"}
            @change=${(i) => t(T(i) === "manual")}>
          <option value="auto">Automatique (zone)</option>
          <option value="manual">Sélection manuelle</option>
        </select>
      </label>
    `;
  }
  checkbox(e, t, i) {
    return f`
      <label><input type="checkbox" .checked=${R(t)}
          @change=${(s) => i(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  controlEntity(e, t, i, s) {
    const o = Array.isArray(i);
    return this.selector(e, { entity: { filter: [{ domain: t }], multiple: o } }, i, s, () => {
      const r = this.hass?.states, c = /* @__PURE__ */ new Set([
        ...Array.isArray(i) ? i : i ? [i] : [],
        ...Object.keys(r ?? {}).filter((a) => P(t, a))
      ]);
      return f`
        <label class="control">${e}
          <select ?multiple=${o} data-value=${o ? g : i ?? ""} @change=${(a) => {
        const l = a.currentTarget;
        s(o ? Array.from(l.selectedOptions, (u) => u.value) : l.value);
      }}>
            ${o ? g : f`<option value="">Aucune entité</option>`}
            ${Array.from(c, (a) => f`
              <option value=${a} .selected=${R(o && i.includes(a))}>
                ${E(r, a)?.attributes.friendly_name ?? a}
              </option>
            `)}
          </select>
        </label>
      `;
    });
  }
  renderEquipmentReading(e, t, i, s) {
    const o = i?.mode ?? "auto";
    return f`
      <details>
        <summary>${e}</summary>
        <fieldset>
          <label class="control">
            Mode de rendu
            <select data-value=${o} @change=${(r) => s({
      ...i,
      mode: T(r)
    })}>
              ${de({ ...Ee, icon: t ? "Icône et valeur" : Ee.icon })}
            </select>
          </label>
          ${o !== "hidden" && o !== "value" ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      i?.icon,
      (r) => s({ ...i, icon: typeof r == "string" && r.trim() || void 0 }),
      () => f`
              <label class="control">Icône personnalisée
                <input .value=${R(i?.icon ?? "")}
                  @change=${(r) => s({
        ...i,
        icon: r.currentTarget.value.trim() || void 0
      })}>
              </label>
            `
    ) : g}
        </fieldset>
      </details>
    `;
  }
  renderLighting(e) {
    const t = e.lighting ?? {}, i = !!e.lighting && t.enabled !== !1, s = (a) => this.changeConfig({ ...e, lighting: a }), o = t.entities !== void 0, r = i ? Kt(this.hass, e.area, t).map(({ id: a }) => Xt(E(this.hass?.states, a))) : [], c = (a) => a === "show_power" || !r.length || r.some((l) => l?.[a] !== !1);
    return f`
      <details>
        <summary>Éclairages</summary>
        <fieldset>
          ${this.checkbox("Activer les éclairages", i, (a) => s({ ...t, enabled: a }))}
          ${i ? f`
            ${this.controlEntity("Éclairage global (facultatif)", "light", t.global_entity, (a) => {
      const l = { ...t };
      P("light", a) ? l.global_entity = a : delete l.global_entity, s(l);
    })}
            ${this.sourceSelection(o, (a) => {
      const l = { ...t };
      a ? l.entities = [] : delete l.entities, s(l);
    })}
            ${o ? this.controlEntity("Éclairages individuels", "light", t.entities ?? [], (a) => {
      s({ ...t, entities: (Array.isArray(a) ? a : []).filter((l) => P("light", l)) });
    }) : g}
            ${Object.entries(Ut).map(([a, l]) => {
      const u = a;
      return c(u) ? this.checkbox(
        l,
        t[u] !== !1,
        (d) => s({ ...t, [u]: d })
      ) : g;
    })}
            ${Object.entries(W).map(([a, { label: l, numeric: u }]) => {
      const d = a;
      return c(`show_${d}`) ? this.renderEquipmentReading(
        `Affichage : ${l}`,
        u,
        t.readings?.[d],
        (h) => s({ ...t, readings: { ...t.readings, [d]: h } })
      ) : g;
    })}
          ` : g}
        </fieldset>
      </details>
    `;
  }
  renderClimate(e) {
    const t = e.climate ?? {}, i = !!e.climate && t.enabled !== !1, s = (h) => this.changeConfig({ ...e, climate: h }), o = E(this.hass?.states, t.entity), { modes: r, single: c, range: a, on: l, off: u } = Qt(o), d = c !== !1 || a !== !1;
    return f`
      <details>
        <summary>Chauffage / climatisation</summary>
        <fieldset>
          ${this.checkbox("Activer le chauffage / la climatisation", i, (h) => s({ ...t, enabled: h }))}
          ${i ? this.controlEntity("Entité de chauffage / climatisation", "climate", t.entity, (h) => {
      const p = { ...t };
      P("climate", h) ? p.entity = h : delete p.entity, s(p);
    }) : g}
          ${i && t.entity ? f`
            ${Object.entries(jt).map(([h, p]) => {
      const b = h;
      return (b === "show_target_temperature" || b === "show_setpoint") && !d || b === "show_turn_on" && l === !1 || b === "show_turn_off" && u === !1 && r && !r.includes("off") ? g : this.checkbox(p, t[b] !== !1, ($) => s({ ...t, [b]: $ }));
    })}
            ${Object.entries(oe).filter(([h]) => !r || r.includes(h)).map(([h, p]) => this.checkbox(
      `Bouton : ${p}`,
      t.modes?.[h] !== !1,
      (b) => s({ ...t, modes: { ...t.modes, [h]: b } })
    ))}
            ${Object.entries(me).map(([h, { label: p, numeric: b }]) => {
      const $ = h;
      return t[`show_${$}`] === !1 || $ === "target_temperature" && !d ? g : this.renderEquipmentReading(
        `Affichage : ${p}`,
        b,
        t.readings?.[$],
        (w) => s({ ...t, readings: { ...t.readings, [$]: w } })
      );
    })}
            ${(!Ze(e, ye[0]) || e.metrics?.temperature?.mode === "hidden") && (t.show_current_temperature !== !1 && t.readings?.current_temperature?.mode !== "hidden" || d && t.show_target_temperature !== !1 && t.readings?.target_temperature?.mode !== "hidden") ? this.precisionSelection(e.metrics?.temperature?.precision) : g}
          ` : g}
        </fieldset>
      </details>
    `;
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const i = e.zones ?? [], s = Math.min(this.zoneIndex, i.length - 1), o = i[s], r = e.scene ? De(e.scene) : e.url, c = (u) => t({
      ...e,
      zones: i.map((d, h) => h === s ? { ...d, ...u } : d)
    }), a = Object.keys(this.hass?.states ?? {}).filter((u) => /^(light|binary_sensor)\.[a-z0-9_]+$/.test(u)), l = (u, d, h) => this.selector(u, { entity: { filter: [{ domain: ["light", "binary_sensor"] }] } }, d, (p) => {
      typeof p == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(p) && h(p);
    }, () => f`<label>${u}<select data-value=${d ?? ""} @change=${(p) => {
      const b = T(p);
      b && h(b);
    }}><option value="">Choisir…</option>
        ${Array.from(new Set(d ? [d, ...a] : a), (p) => f`<option value=${p}>${p}</option>`)}
      </select></label>`);
    return f`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${i.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${i.length < 16 ? ne(i.length, l("Nouvelle source", void 0, (u) => {
      this.zoneIndex = i.length, t({ ...e, zones: [...i, { entity: u, x: 50, y: 50, extent: 70, dynamic: u.startsWith("light.") }] });
    })) : g}
        ${o ? f`
          <label>Zone active<select data-value=${s} @change=${(u) => {
      this.zoneIndex = Number(T(u)), this.requestUpdate();
    }}>${i.map((u, d) => f`<option value=${d}>${d + 1} · ${u.entity}</option>`)}</select></label>
          ${l("Entité de la zone", o.entity, (u) => c({ entity: u }))}
          ${this.renderRoot.querySelector(".zones")?.open ? f`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(u) => {
      if (!u.detail) return;
      const d = u.currentTarget.getBoundingClientRect(), h = (p) => Math.min(100, Math.max(0, Math.round(p * 1e3) / 10));
      c({ x: h((u.clientX - d.left) / d.width), y: h((u.clientY - d.top) / d.height) });
    }}>
              <img alt="" src=${r ?? ""} referrerpolicy="no-referrer">
              ${i.map((u, d) => f`<b ?data-current=${d === s}
                style=${`left:${u.x}%;top:${u.y}%`}>${d + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([u, d]) => f`<label>${d} · ${o[u] ?? 100} %
              <input type="range" min=${u === "extent" ? 1 : 0} max=${u === "extent" ? 200 : 100} step=".1"
                .value=${String(o[u] ?? 100)}
                @input=${(h) => c({ [u]: h.target.valueAsNumber })}>
            </label>`)}
          ${o.layer ? g : f`
            ${o.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!o.dynamic,
      (u) => c({ dynamic: u })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${o.color ?? "#ffad56"}
              @change=${(u) => c({ color: T(u) })}></label>`}
          ${["mask", "layer"].map((u) => f`<label>${u === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${R(o[u] ?? "")}
              @change=${(d) => {
      const h = d.target;
      h.setCustomValidity(!h.value || ze(h.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), h.reportValidity() && c({ mask: void 0, layer: void 0, [u]: h.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: i.filter((u, d) => d !== s) })}>
            Supprimer cette zone</button>` : g}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, i = (r, c = !1) => {
      const a = { ...e };
      c && (a.mode = r ? "immersive" : "standard");
      const l = { ...t };
      delete l.url, delete l.scene, delete l.cozy, c && t.cozy !== r?.cozy && delete l.sources, r || l.zones?.length ? a.background = { ...l, ...r } : delete a.background, this.changeConfig(a);
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, o = t.cozy;
    return f`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !o)}
            @click=${() => i(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(he).map((r) => f`
            <button type="button" aria-pressed=${String(o === r)}
              @click=${() => i({ cozy: r }, !0)}>
              <img alt="" loading="lazy" src=${it(r)}>Cozy · ${pe[r][0]}
            </button>`) : g}
        </div>
        ${o ? f`<small>Sources facultatives · sans entité, l’illustration reste statique.</small>
          ${he[o].map((r, c) => {
      const a = t.sources?.[c] || void 0, l = (u) => {
        const d = he[o].map((h, p) => t.sources?.[p] ?? "");
        d[c] = P("light", u) ? u : "", i({ ...t, sources: d });
      };
      return ne(`${o}-${c}`, this.selector(
        r,
        { entity: { domain: "light" } },
        a,
        l,
        () => f`<label>${r}<select data-value=${a ?? ""} @change=${(u) => l(T(u))}>
                <option value="">Aucune</option>
                ${Object.keys(this.hass?.states ?? {}).filter((u) => P("light", u)).map((u) => f`<option value=${u}>${u}</option>`)}</select></label>`
      ));
    })}` : g}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(pe).map((r) => f`
              <button type="button" aria-pressed=${String(t.scene === r)}
                @click=${() => i({ scene: r }, !0)}>
                <img alt="" loading="lazy" src=${De(r)}
                  @error=${(c) => {
      c.target.hidden = !0;
    }}>${pe[r][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? f`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${R(t.url ?? "")}
            @input=${(r) => {
      const c = r.target;
      c.setCustomValidity(!c.value || Pt(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
    }}
            @change=${(r) => {
      const c = r.target;
      c.reportValidity() && i(c.value ? { url: c.value } : void 0, !0);
    }}>
        </label>
        ${o || t.scene || t.url ? [
      ["x", "Position horizontale", 50],
      ["y", "Position verticale", 50],
      ["zoom", "Zoom", 100],
      ["shade", "Voile de contraste", 8],
      ["opacity", "Opacité de l’image", 100]
    ].map(([r, c, a]) => f`
          <label>${c} · ${t[r] ?? a} %
            <input type="range" min=${r === "zoom" ? 100 : 0} max=${r === "zoom" ? 300 : 100}
              .value=${String(t[r] ?? a)}
              @input=${(l) => i({ ...t, [r]: l.target.valueAsNumber })}>
          </label>`) : g}
        ${t.scene || t.url ? f`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (r) => i({ ...t, interactive: r })
    )}
          ${t.interactive === !1 ? g : this.zoneEditor(t, i)}
        ` : g}
      </fieldset>
    </details>`;
  }
  render() {
    const e = this.config;
    if (!e) return g;
    const t = this.hass?.areas, i = Object.keys(t ?? {}).flatMap((c) => {
      const a = Ue(t, c);
      return a ? [{ id: c, name: a }] : [];
    }).sort((c, a) => c.name.localeCompare(a.name)), s = e.area && !Ue(t, e.area), { manual: o, ...r } = Bt;
    return f`
      <div class="fields">
        <details open>
        <summary>Pièce et disposition</summary>
        <fieldset>
        <label>Mode de la carte
          <select data-value=${We(e)} @change=${(c) => {
      const a = T(c), l = e.background;
      this.changeConfig(a === "immersive" && !l?.cozy && !l?.url && !l?.scene ? { ...e, mode: a, background: { ...l, cozy: "salon" } } : { ...e, mode: a });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(c) => this.changeConfig({
      ...e,
      band: T(c)
    })}>${de(Dt)}</select>
        </label>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (c) => this.changeText("area", typeof c == "string" ? c : ""),
      () => f`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(c) => this.changeText("area", T(c))}>
              <option value="">Aucune zone</option>
              ${s ? f`<option value=${e.area}>Zone indisponible</option>` : g}
              ${i.map(({ id: c, name: a }) => f`<option value=${c}>${a}</option>`)}
            </select>
            ${i.length === 0 ? f`<small>Aucune zone disponible.</small>` : g}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([c, a]) => this.checkbox(
      a,
      e[c] !== !1,
      (l) => this.changeConfig({ ...e, [c]: l })
    ))}
        ${e.show_name !== !1 ? f`
          <label for="name">Nom</label>
          <input id="name" .value=${R(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(c) => this.changeText("name", c.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${R(String(e.title_size ?? 24))}
              @change=${(c) => {
      const a = c.target;
      a.value && a.reportValidity() && this.changeConfig({ ...e, title_size: a.valueAsNumber });
    }}>
          </label>
        ` : g}

        ${!e.mode && !e.band && We(e) === "standard" ? f`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Fe}
          aria-describedby="presentation-help" @change=${(c) => this.changeConfig({
      ...e,
      presentation: T(c)
    })}>
          ${de(r)}
          ${e.presentation === "manual" ? f`<option value="manual">${o}</option>` : g}
        </select>` : g}
        <small id="presentation-help">
          Lovelace définit les dimensions. Le rendu s’adapte à la place disponible.
        </small>
        </fieldset>
        </details>
        ${ye.map((c) => this.renderMetric(e, c))}
        ${this.renderLighting(e)}
        ${this.renderClimate(e)}
        ${this.gallery(e)}
      </div>
    `;
  }
  static styles = [Wt, Q`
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
customElements.get(Ve) || customElements.define(Ve, un);
customElements.get(ve) || customElements.define(ve, dn);
const Ct = window.customCards ??= [];
Ct.some(({ type: n }) => n === ve) || Ct.push({
  type: ve,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
