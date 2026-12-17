function L(s) {
  return s !== null && typeof s == "object" && !Array.isArray(s);
}
function z(s, e) {
  return e && s && Object.hasOwn(s, e) ? s[e] : void 0;
}
function De(s, e) {
  const t = z(s, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function ni(s, e) {
  s.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const Se = globalThis, Qe = Se.ShadowRoot && (Se.ShadyCSS === void 0 || Se.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, et = /* @__PURE__ */ Symbol(), at = /* @__PURE__ */ new WeakMap();
let Tt = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== et) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (Qe && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = at.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && at.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const j = (s) => new Tt(typeof s == "string" ? s : s + "", void 0, et), Q = (s, ...e) => {
  const t = s.length === 1 ? s[0] : e.reduce((i, n, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(n) + s[r + 1], s[0]);
  return new Tt(t, s, et);
}, oi = (s, e) => {
  if (Qe) s.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), n = Se.litNonce;
    n !== void 0 && i.setAttribute("nonce", n), i.textContent = t.cssText, s.appendChild(i);
  }
}, ct = Qe ? (s) => s : (s) => s instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return j(t);
})(s) : s;
const { is: ri, defineProperty: ai, getOwnPropertyDescriptor: ci, getOwnPropertyNames: li, getOwnPropertySymbols: di, getPrototypeOf: ui } = Object, Re = globalThis, lt = Re.trustedTypes, hi = lt ? lt.emptyScript : "", pi = Re.reactiveElementPolyfillSupport, ue = (s, e) => s, Ve = { toAttribute(s, e) {
  switch (e) {
    case Boolean:
      s = s ? hi : null;
      break;
    case Object:
    case Array:
      s = s == null ? s : JSON.stringify(s);
  }
  return s;
}, fromAttribute(s, e) {
  let t = s;
  switch (e) {
    case Boolean:
      t = s !== null;
      break;
    case Number:
      t = s === null ? null : Number(s);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(s);
      } catch {
        t = null;
      }
  }
  return t;
} }, qt = (s, e) => !ri(s, e), dt = { attribute: !0, type: String, converter: Ve, reflect: !1, useDefault: !1, hasChanged: qt };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Re.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let ie = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = dt) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(e, i, t);
      n !== void 0 && ai(this.prototype, e, n);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: n, set: r } = ci(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: n, set(o) {
      const c = n?.call(this);
      r?.call(this, o), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? dt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(ue("elementProperties"))) return;
    const e = ui(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(ue("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(ue("properties"))) {
      const t = this.properties, i = [...li(t), ...di(t)];
      for (const n of i) this.createProperty(n, t[n]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, n] of t) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const n = this._$Eu(t, i);
      n !== void 0 && this._$Eh.set(n, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const n of i) t.unshift(ct(n));
    } else e !== void 0 && t.push(ct(e));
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
    return oi(e, this.constructor.elementStyles), e;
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
    const i = this.constructor.elementProperties.get(e), n = this.constructor._$Eu(e, i);
    if (n !== void 0 && i.reflect === !0) {
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : Ve).toAttribute(t, i.type);
      this._$Em = e, r == null ? this.removeAttribute(n) : this.setAttribute(n, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, n = i._$Eh.get(e);
    if (n !== void 0 && this._$Em !== n) {
      const r = i.getPropertyOptions(n), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : Ve;
      this._$Em = n;
      const c = o.fromAttribute(t, r.type);
      this[n] = c ?? this._$Ej?.get(n) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, n = !1, r) {
    if (e !== void 0) {
      const o = this.constructor;
      if (n === !1 && (r = this[e]), i ??= o.getPropertyOptions(e), !((i.hasChanged ?? qt)(r, t) || i.useDefault && i.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: n, wrapped: r }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), r !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), n === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [n, r] of this._$Ep) this[n] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [n, r] of i) {
        const { wrapped: o } = r, c = this[n];
        o !== !0 || this._$AL.has(n) || c === void 0 || this.C(n, void 0, r, c);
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
ie.elementStyles = [], ie.shadowRootOptions = { mode: "open" }, ie[ue("elementProperties")] = /* @__PURE__ */ new Map(), ie[ue("finalized")] = /* @__PURE__ */ new Map(), pi?.({ ReactiveElement: ie }), (Re.reactiveElementVersions ??= []).push("2.1.2");
const tt = globalThis, ut = (s) => s, ze = tt.trustedTypes, ht = ze ? ze.createPolicy("lit-html", { createHTML: (s) => s }) : void 0, Ot = "$lit$", F = `lit$${Math.random().toFixed(9).slice(2)}$`, Rt = "?" + F, mi = `<${Rt}>`, X = document, fe = () => X.createComment(""), ge = (s) => s === null || typeof s != "object" && typeof s != "function", it = Array.isArray, fi = (s) => it(s) || typeof s?.[Symbol.iterator] == "function", Le = `[ 	
\f\r]`, ce = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, pt = /-->/g, mt = />/g, G = RegExp(`>|${Le}(?:([^\\s"'>=/]+)(${Le}*=${Le}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ft = /'/g, gt = /"/g, Nt = /^(?:script|style|textarea|title)$/i, gi = (s) => (e, ...t) => ({ _$litType$: s, strings: e, values: t }), f = gi(1), N = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), bt = /* @__PURE__ */ new WeakMap(), Y = X.createTreeWalker(X, 129);
function It(s, e) {
  if (!it(s) || !s.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ht !== void 0 ? ht.createHTML(e) : e;
}
const bi = (s, e) => {
  const t = s.length - 1, i = [];
  let n, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = ce;
  for (let c = 0; c < t; c++) {
    const a = s[c];
    let d, h, l = -1, u = 0;
    for (; u < a.length && (o.lastIndex = u, h = o.exec(a), h !== null); ) u = o.lastIndex, o === ce ? h[1] === "!--" ? o = pt : h[1] !== void 0 ? o = mt : h[2] !== void 0 ? (Nt.test(h[2]) && (n = RegExp("</" + h[2], "g")), o = G) : h[3] !== void 0 && (o = G) : o === G ? h[0] === ">" ? (o = n ?? ce, l = -1) : h[1] === void 0 ? l = -2 : (l = o.lastIndex - h[2].length, d = h[1], o = h[3] === void 0 ? G : h[3] === '"' ? gt : ft) : o === gt || o === ft ? o = G : o === pt || o === mt ? o = ce : (o = G, n = void 0);
    const p = o === G && s[c + 1].startsWith("/>") ? " " : "";
    r += o === ce ? a + mi : l >= 0 ? (i.push(d), a.slice(0, l) + Ot + a.slice(l) + F + p) : a + F + (l === -2 ? c : p);
  }
  return [It(s, r + (s[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class be {
  constructor({ strings: e, _$litType$: t }, i) {
    let n;
    this.parts = [];
    let r = 0, o = 0;
    const c = e.length - 1, a = this.parts, [d, h] = bi(e, t);
    if (this.el = be.createElement(d, i), Y.currentNode = this.el.content, t === 2 || t === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (n = Y.nextNode()) !== null && a.length < c; ) {
      if (n.nodeType === 1) {
        if (n.hasAttributes()) for (const l of n.getAttributeNames()) if (l.endsWith(Ot)) {
          const u = h[o++], p = n.getAttribute(l).split(F), m = /([.?@])?(.*)/.exec(u);
          a.push({ type: 1, index: r, name: m[2], strings: p, ctor: m[1] === "." ? vi : m[1] === "?" ? yi : m[1] === "@" ? wi : Ne }), n.removeAttribute(l);
        } else l.startsWith(F) && (a.push({ type: 6, index: r }), n.removeAttribute(l));
        if (Nt.test(n.tagName)) {
          const l = n.textContent.split(F), u = l.length - 1;
          if (u > 0) {
            n.textContent = ze ? ze.emptyScript : "";
            for (let p = 0; p < u; p++) n.append(l[p], fe()), Y.nextNode(), a.push({ type: 2, index: ++r });
            n.append(l[u], fe());
          }
        }
      } else if (n.nodeType === 8) if (n.data === Rt) a.push({ type: 2, index: r });
      else {
        let l = -1;
        for (; (l = n.data.indexOf(F, l + 1)) !== -1; ) a.push({ type: 7, index: r }), l += F.length - 1;
      }
      r++;
    }
  }
  static createElement(e, t) {
    const i = X.createElement("template");
    return i.innerHTML = e, i;
  }
}
function oe(s, e, t = s, i) {
  if (e === N) return e;
  let n = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const r = ge(e) ? void 0 : e._$litDirective$;
  return n?.constructor !== r && (n?._$AO?.(!1), r === void 0 ? n = void 0 : (n = new r(s), n._$AT(s, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = n : t._$Cl = n), n !== void 0 && (e = oe(s, n._$AS(s, e.values), n, i)), e;
}
class $i {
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
    const { el: { content: t }, parts: i } = this._$AD, n = (e?.creationScope ?? X).importNode(t, !0);
    Y.currentNode = n;
    let r = Y.nextNode(), o = 0, c = 0, a = i[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let d;
        a.type === 2 ? d = new ae(r, r.nextSibling, this, e) : a.type === 1 ? d = new a.ctor(r, a.name, a.strings, this, e) : a.type === 6 && (d = new _i(r, this, e)), this._$AV.push(d), a = i[++c];
      }
      o !== a?.index && (r = Y.nextNode(), o++);
    }
    return Y.currentNode = X, n;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class ae {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, n) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = n, this._$Cv = n?.isConnected ?? !0;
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
    e = oe(this, e, t), ge(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== N && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : fi(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && ge(this._$AH) ? this._$AA.nextSibling.data = e : this.T(X.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, n = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = be.createElement(It(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === n) this._$AH.p(t);
    else {
      const r = new $i(n, this), o = r.u(this.options);
      r.p(t), this.T(o), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = bt.get(e.strings);
    return t === void 0 && bt.set(e.strings, t = new be(e)), t;
  }
  k(e) {
    it(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, n = 0;
    for (const r of e) n === t.length ? t.push(i = new ae(this.O(fe()), this.O(fe()), this, this.options)) : i = t[n], i._$AI(r), n++;
    n < t.length && (this._$AR(i && i._$AB.nextSibling, n), t.length = n);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = ut(e).nextSibling;
      ut(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Ne {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, n, r) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = n, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = g;
  }
  _$AI(e, t = this, i, n) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) e = oe(this, e, t, 0), o = !ge(e) || e !== this._$AH && e !== N, o && (this._$AH = e);
    else {
      const c = e;
      let a, d;
      for (e = r[0], a = 0; a < r.length - 1; a++) d = oe(this, c[i + a], t, a), d === N && (d = this._$AH[a]), o ||= !ge(d) || d !== this._$AH[a], d === g ? e = g : e !== g && (e += (d ?? "") + r[a + 1]), this._$AH[a] = d;
    }
    o && !n && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class vi extends Ne {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class yi extends Ne {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class wi extends Ne {
  constructor(e, t, i, n, r) {
    super(e, t, i, n, r), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = oe(this, e, t, 0) ?? g) === N) return;
    const i = this._$AH, n = e === g && i !== g || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== g && (i === g || n);
    n && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class _i {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    oe(this, e);
  }
}
const xi = { I: ae }, Ai = tt.litHtmlPolyfillSupport;
Ai?.(be, ae), (tt.litHtmlVersions ??= []).push("3.3.3");
const ki = (s, e, t) => {
  const i = t?.renderBefore ?? e;
  let n = i._$litPart$;
  if (n === void 0) {
    const r = t?.renderBefore ?? null;
    i._$litPart$ = n = new ae(e.insertBefore(fe(), r), r, void 0, t ?? {});
  }
  return n._$AI(s), n;
};
const st = globalThis;
let se = class extends ie {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ki(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return N;
  }
};
se._$litElement$ = !0, se.finalized = !0, st.litElementHydrateSupport?.({ LitElement: se });
const Si = st.litElementPolyfillSupport;
Si?.({ LitElement: se });
(st.litElementVersions ??= []).push("4.2.2");
const W = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Ie = (s) => (...e) => ({ _$litDirective$: s, values: e });
let Pe = class {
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
const Pt = "important", Ci = " !" + Pt, U = Ie(class extends Pe {
  constructor(s) {
    if (super(s), s.type !== W.ATTRIBUTE || s.name !== "style" || s.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(s) {
    return Object.keys(s).reduce((e, t) => {
      const i = s[t];
      return i == null ? e : e + `${t = t.includes("-") ? t : t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${i};`;
    }, "");
  }
  update(s, [e]) {
    const { style: t } = s.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(e)), this.render(e);
    for (const i of this.ft) e[i] == null && (this.ft.delete(i), i.includes("-") ? t.removeProperty(i) : t[i] = null);
    for (const i in e) {
      const n = e[i];
      if (n != null) {
        this.ft.add(i);
        const r = typeof n == "string" && n.endsWith(Ci);
        i.includes("-") || r ? t.setProperty(i, r ? n.slice(0, -11) : n, r ? Pt : "") : t[i] = n;
      }
    }
    return N;
  }
});
const { I: Ei } = xi, $t = (s) => s, zi = (s) => s.strings === void 0, vt = () => document.createComment(""), le = (s, e, t) => {
  const i = s._$AA.parentNode, n = e === void 0 ? s._$AB : e._$AA;
  if (t === void 0) {
    const r = i.insertBefore(vt(), n), o = i.insertBefore(vt(), n);
    t = new Ei(r, o, s, s.options);
  } else {
    const r = t._$AB.nextSibling, o = t._$AM, c = o !== s;
    if (c) {
      let a;
      t._$AQ?.(s), t._$AM = s, t._$AP !== void 0 && (a = s._$AU) !== o._$AU && t._$AP(a);
    }
    if (r !== n || c) {
      let a = t._$AA;
      for (; a !== r; ) {
        const d = $t(a).nextSibling;
        $t(i).insertBefore(a, n), a = d;
      }
    }
  }
  return t;
}, J = (s, e, t = s) => (s._$AI(e, t), s), Mi = {}, nt = (s, e = Mi) => s._$AH = e, Ti = (s) => s._$AH, He = (s) => {
  s._$AR(), s._$AA.remove();
};
const $e = Ie(class extends Pe {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(s, e) {
    return this.key = s, e;
  }
  update(s, [e, t]) {
    return e !== this.key && (nt(s), this.key = e), t;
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
  terrasse: ["Lanterne", "Guirlande", "Lampe intérieure"],
  "salon-rustique": ["Spot plafond", "Tableau", "Applique", "Guirlande", "Foyer (capteur passif)"]
};
function Lt(s, e) {
  return s === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function Me(s, e) {
  const i = `cozy-${s === "salon-rustique" ? "r5" : "r4"}-${s}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const n = document.querySelector("template#noctis-assets")?.content.getElementById(i)?.getAttribute("src");
    if (n?.startsWith("data:image/webp;base64,")) return n;
  }
  return new URL(i, import.meta.url).href;
}
function qi(s, e = []) {
  return he[s].flatMap((t, i) => e[i] ? [{
    entity: e[i],
    x: 50,
    y: 50,
    extent: 100,
    ...s === "salon-rustique" && i > 0 ? { layer: Me(s, i) } : { dynamic: !0, color: s === "salon-rustique" ? "#ffad56" : "#ffac54", mask: Me(s, i) }
  }] : []);
}
function Te(s, e = !1) {
  return typeof s == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(s) && !s.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(s));
}
function Oi(s) {
  if (s !== void 0) {
    if (!Array.isArray(s) || s.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of s) {
      if (!L(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !Te(e.mask, !0) || e.layer !== void 0 && !Te(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const i = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && i === void 0) && (typeof i != "number" || !Number.isFinite(i) || (t === "extent" ? i < 1 || i > 200 : i < 0 || i > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function Ri(s, e) {
  const t = s.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((o) => Math.round(o * 255 / Math.max(...t))).join(",")})`;
  const i = s.hs_color;
  if (Array.isArray(i) && i.length === 2 && i.every(Number.isFinite) && i[1] >= 0 && i[1] <= 100) return `hsl(${i[0]},100%,${100 - i[1] / 2}%)`;
  const n = s.xy_color;
  if (Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && n[0] >= 0 && n[1] > 0 && n[0] + n[1] <= 1) {
    const [o, c] = n, a = 1 - o - c, d = [3.2406 * o - 1.5372 * c - 0.4986 * a, -0.9689 * o + 1.8758 * c + 0.0415 * a, 0.0557 * o - 0.204 * c + 1.057 * a], h = Math.max(...d);
    if (h > 0) return `rgb(${d.map((l) => Math.round(255 * Math.max(0, l / h) ** (1 / 2.2))).join(",")})`;
  }
  const r = s.color_temp_kelvin;
  if (typeof r == "number" && Number.isFinite(r) && r > 0) {
    const o = Math.max(0, Math.min(1, (r - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + o * 119)},${Math.round(52 + o * 203)})`;
  }
  return e;
}
function xe(s, e) {
  const t = s.color ?? "#ffad56", i = { power: 0, color: t };
  if (e?.state !== "on") return i;
  const n = (s.intensity ?? 100) / 100;
  if (s.entity.startsWith("binary_sensor.")) return { power: n, color: t };
  const r = e.attributes, o = Array.isArray(r.supported_color_modes) ? r.supported_color_modes : [r.color_mode], c = o.some((l) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(l)), a = r.brightness, d = c && typeof a == "number" && Number.isFinite(a) ? Math.max(0, Math.min(255, a)) / 255 : 1, h = o.some((l) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(l));
  return { power: n * d, color: s.dynamic && h ? Ri(r, t) : t };
}
function Ht(s, e) {
  const t = new Set(s.map((a) => a.entity)), i = e?.connected === !1 ? void 0 : e?.states, n = (a) => {
    const d = z(i, a)?.attributes.entity_id;
    return Array.isArray(d) ? d.filter((h) => typeof h == "string") : [];
  }, r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  function c(a) {
    const d = r.get(a);
    if (d) return d;
    const h = [a], l = new Set(h), u = /* @__PURE__ */ new Set();
    for (; h.length; ) {
      const m = h.pop(), b = n(m);
      b.length || u.add(m);
      for (const w of b)
        l.has(w) || (l.add(w), h.push(w));
    }
    l.delete(a);
    const p = { seen: l, leaves: u };
    return r.set(a, p), p;
  }
  return s.map((a) => {
    const d = z(i, a.entity);
    if (d?.state !== "on" || !n(a.entity).length) return xe(a, d);
    const { seen: h, leaves: l } = c(a.entity), u = new Set(l);
    for (const m of h)
      if (t.has(m))
        for (const b of c(m).leaves) u.delete(b);
    for (const m of u)
      o.has(m) ? u.delete(m) : o.add(m);
    if (u.size === l.size) return xe(a, d);
    let p = xe(a);
    for (const m of u) {
      const b = xe(a, z(i, m));
      b.power > p.power && (p = b);
    }
    return p;
  });
}
function v(s, e, t, i, n, r = 3) {
  return `<rect x="${s}" y="${e}" width="${t}" height="${i}" fill="${n}" rx="${r}"/>`;
}
const T = "#101426", I = "url(#oak)", H = "url(#cloth)", We = "url(#sky)", qe = (s) => v(s, 312, 10, 82, T), yt = qe(352) + qe(676) + v(335, 299, 369, 17, I), wt = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', _t = (s) => v(s, 253, 77, 60, H, 14), te = (s) => qe(s + 5) + qe(s + 86) + v(s, 259, 100, 79, H, 22), Ni = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + v(128, 306, 74, 87, I, 21), Ii = v(385, 0, 3, 104, T) + v(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${T}"/>`, Ue = Array.from({ length: 5 }, (s, e) => v(300 + e * 58, 130, 56, 160, H)).join(""), Ae = (s, e) => `<circle cx="${s}" cy="${e}" r="43" fill="${T}" stroke="#637189" stroke-width="8"/>`, Pi = [0, 1, 2].map((s) => v(280 + s * 47, 22 + s * 41, 360 - s * 94, 376 - s * 74, I) + v(290 + s * 47, 32 + s * 41, 340 - s * 94, 366 - s * 74, T)).join(""), pe = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", v(302, 228, 400, 149, H, 34) + _t(343) + _t(580) + v(282, 293, 445, 83, T, 24) + v(329, 309, 351, 35, H, 13) + v(449, 363, 83, 55, T) + v(382, 355, 214, 15, I, 8)],
  cuisine: ["Cuisine", Ue + v(276, 54, 347, 127, I) + v(280, 181, 339, 4, "#ffcb81") + wt + v(245, 274, 482, 112, I) + v(230, 268, 510, 13, "#bdb7b7") + v(325, 293, 126, 87, T) + v(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", te(305) + te(588) + yt + te(394) + v(485, 239, 42, 60, I, 20) + v(496, 224, 19, 25, I)],
  chambre: ["Chambre", v(264, 188, 358, 183, I, 34) + v(280, 235, 152, 74, "#e1c4ab", 24) + v(447, 235, 151, 74, "#bcaeae", 24) + v(245, 286, 479, 109, H, 27) + v(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", yt + v(511, 233, 19, 68, T) + v(411, 147, 222, 130, T, 9) + v(417, 153, 210, 115, We) + te(379) + v(368, 227, 122, 98, H, 19)],
  bains: ["Salle de bains", Ue + wt + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${H}"/>` + v(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", Ue + v(349, 203, 117, 139, "#c2cad4", 14) + v(389, 311, 98, 79, H, 10) + v(353, 283, 229, 77, "#a4adbf", 38) + v(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", v(288, 187, 403, 202, H) + v(271, 171, 437, 22, I) + Ae(391, 300) + Ae(586, 300) + v(299, 201, 380, 22, T) + v(479, 111, 77, 60, H, 14)],
  garage: ["Garage", v(232, 56, 493, 335, T) + Array.from({ length: 6 }, (s, e) => v(240, 65 + e * 50, 478, 47, H)).join("") + Ae(357, 345) + Ae(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + v(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", v(311, 48, 203, 342, I) + v(470, 211, 31, 8, "#f4c985") + v(536, 306, 159, 82, T) + v(523, 291, 184, 20, I)],
  couloir: ["Couloir", Pi + v(398, 125, 125, 195, We) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", v(0, 247, 800, 9, T) + Array.from({ length: 10 }, (s, e) => v(20 + e * 80, 251, 5, 120, T)).join("") + te(290) + te(579) + v(470, 304, 10, 95, T) + v(409, 299, 134, 11, I)]
}, xt = /* @__PURE__ */ new Map();
function Fe(s) {
  if (s === "cozy") return "/local/noctis/cozy.webp";
  const e = xt.get(s);
  if (e) return e;
  const t = Array.from({ length: 18 }, (r, o) => v(o * 47, 154 + o * 73 % 107, 49, 225, "#303653") + v(o * 47 + 13, 184 + o * 73 % 107, 5, 10, "#f9c68a")).join(""), i = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${v(0, 0, 800, 450, We)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${s === "terrasse" ? "" : v(-117, -240, 635, 611, "url(#wall)") + v(532, 0, 10, 375, T) + v(738, 0, 14, 375, T)}
    ${v(0, 368, 800, 83, T)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${Ni}${pe[s][1]}${Ii}</svg>`, n = `data:image/svg+xml,${encodeURIComponent(i)}`;
  return xt.set(s, n), n;
}
function Ut(s, e = !1) {
  if (Te(s, e)) return !0;
  if (typeof s != "string" || !/^\/(?![\\/])|^https:\/\//i.test(s) || /[\s\\]/.test(s)) return !1;
  try {
    const t = new URL(s, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function Li(s) {
  if (s === void 0) return;
  if (!L(s) || s.scene !== void 0 && (typeof s.scene != "string" || !Object.hasOwn(pe, s.scene) || s.url !== void 0) || s.url !== void 0 && !Ut(s.url, !0)) throw new Error("Image Noctis invalide.");
  if (s.cozy !== void 0 && (typeof s.cozy != "string" || !Object.hasOwn(he, s.cozy) || s.url !== void 0 || s.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = s.cozy;
  if (s.sources !== void 0 && (!Array.isArray(s.sources) || s.sources.length > (e === "salon-rustique" ? 5 : 4) || s.sources.some((t, i) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${Lt(e, i)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (Oi(s.zones), s.interactive !== void 0 && typeof s.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const i = s[t];
    if (i !== void 0 && (typeof i != "number" || !Number.isFinite(i) || (t === "zoom" ? i < 100 || i > 300 : i < 0 || i > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function At(s, e) {
  const t = s.cozy ? Me(s.cozy) : s.scene ? Fe(s.scene) : s.url;
  if (!t) return g;
  const i = s.x ?? 50, n = s.y ?? 50;
  return $e(t, f`<div class="scene" aria-hidden="true" style=${U({
    "--veil": String((s.shade ?? (s.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${U({
    left: `${i}%`,
    top: `${n}%`,
    transformOrigin: `${i}% ${n}%`,
    transform: `translate(${-i}%,${-n}%) scale(${(s.zoom ?? 100) / 100})`,
    opacity: String((s.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(r) => {
    const o = r.currentTarget, c = o.parentElement;
    o.naturalHeight && c && (c.style.setProperty("--ratio", String(o.naturalWidth / o.naturalHeight)), c.setAttribute("data-ready", ""));
  }}>
      ${s.zones?.map((r, o) => {
    const c = e[o], a = r.mask ?? r.layer, d = a ? `url("${a}")` : void 0;
    return f`<div class="emitter" data-kind=${r.layer ? "layer" : r.mask ? "mask" : "halo"}
          style=${U({
      left: `${r.x}%`,
      top: `${r.y}%`,
      width: `${r.extent}%`,
      height: `${r.extent}%`,
      transform: a ? `translate(-${r.anchor_x ?? 50}%,-${r.anchor_y ?? 50}%)` : void 0,
      color: c.color,
      opacity: String(c.power),
      maskImage: r.mask ? d : void 0,
      backgroundImage: r.layer ? d : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const Hi = Q`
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
`, Ce = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône seule",
  hidden: "Masqué"
}, jt = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function Bt(s, e) {
  if (!L(s)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: i } = s;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(Ce, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (i !== void 0 && typeof i != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
}
const re = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, Dt = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, Vt = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, Z = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, ne = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function B(s, e) {
  return typeof e == "string" && e.startsWith(`${s}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Ui(s) {
  const { lighting: e, climate: t } = s;
  for (const [i, n, r, o] of [
    [e, Dt, Z, "Éclairages"],
    [t, Vt, ne, "Chauffage / climatisation"]
  ])
    if (i !== void 0) {
      if (!L(i) || ["enabled", ...Object.keys(n)].some(
        (c) => i[c] !== void 0 && typeof i[c] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (i.readings !== void 0) {
        if (!L(i.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [c, a] of Object.entries(i.readings)) {
          if (!Object.hasOwn(r, c)) throw new Error(`Information inconnue : ${c}.`);
          Bt(a, c);
        }
      }
    }
  if (L(e) && (e.global_entity !== void 0 && !B("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((i) => !B("light", i))))) throw new Error("Sélection d’éclairages invalide.");
  if (L(t) && (t.entity !== void 0 && !B("climate", t.entity) || t.modes !== void 0 && (!L(t.modes) || Object.entries(t.modes).some(
    ([i, n]) => !Object.hasOwn(re, i) || typeof n != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const ve = "noctis-room-card", kt = `custom:${ve}`, Ze = "noctis-room-card-editor", ye = [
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
], Wt = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Ft = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
};
function Ge(s) {
  const e = s.background;
  return s.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
const Je = "auto", ji = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function we(s, e) {
  return e.startsWith(`${s.domain}.`) || "coverClasses" in s && e.startsWith("cover.");
}
function Zt(s) {
  if (!L(s) || s.type !== kt)
    throw new Error(`Type de carte attendu : ${kt}.`);
  for (const i of ["name", "area"])
    if (s[i] != null && typeof s[i] != "string")
      throw new Error(`Le champ ${i} doit être un texte.`);
  if (s.presentation !== void 0 && (typeof s.presentation != "string" || !Object.hasOwn(Wt, s.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const i of ["show_name", "show_area", ...ye.map(({ field: n }) => n)])
    if (s[i] !== void 0 && typeof s[i] != "boolean")
      throw new Error(`Le champ ${i} doit être un booléen.`);
  if (s.metrics !== void 0) {
    if (!L(s.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const i of ye) {
      const n = s.metrics[i.key];
      if (n === void 0) continue;
      if (!L(n)) throw new Error(`Réglages invalides : ${i.label}.`);
      if (Bt(n, i.label), n.content !== void 0 && (typeof n.content != "string" || !Object.hasOwn(jt, n.content)))
        throw new Error(`Contenu invalide : ${i.label}.`);
      if (ot(i) && n.precision !== void 0 && (typeof n.precision != "number" || !Number.isInteger(n.precision) || n.precision < 0 || n.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const r = n.entities;
      if (r !== void 0 && (!Array.isArray(r) || i.domain === "sensor" && r.length > 1 || r.some((o) => typeof o != "string" || !ji.test(o) || !we(i, o))))
        throw new Error(`Sélection d’entités invalide : ${i.label}.`);
    }
  }
  if (Ui(s), s.mode !== void 0 && s.mode !== "standard" && s.mode !== "immersive") throw new Error("Mode inconnu.");
  if (s.band !== void 0 && (typeof s.band != "string" || !Object.hasOwn(Ft, s.band)))
    throw new Error("Bandeau inconnu.");
  if (Li(s.background), s.title_size !== void 0 && (typeof s.title_size != "number" || !Number.isFinite(s.title_size) || s.title_size < 14 || s.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const e = { ...s }, t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), s.name == null && delete e.name, s.area == null && delete e.area, e;
}
function ot(s) {
  return s.key === "temperature";
}
function Bi(s) {
  return ye.filter((e) => Ye(s, e) && s.metrics?.[e.key]?.mode !== "hidden");
}
function Ye(s, { key: e, field: t }) {
  return s[t] ?? (e !== "doors" && e !== "windows");
}
const St = (s, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (let n = e; n <= t; n++) i.set(s[n], n);
  return i;
}, Ee = Ie(class extends Pe {
  constructor(s) {
    if (super(s), s.type !== W.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(s, e, t) {
    let i;
    t === void 0 ? t = e : e !== void 0 && (i = e);
    const n = [], r = [];
    let o = 0;
    for (const c of s) n[o] = i ? i(c, o) : o, r[o] = t(c, o), o++;
    return { values: r, keys: n };
  }
  render(s, e, t) {
    return this.dt(s, e, t).values;
  }
  update(s, [e, t, i]) {
    const n = Ti(s), { values: r, keys: o } = this.dt(e, t, i);
    if (!Array.isArray(n)) return this.ut = o, r;
    const c = this.ut ??= [], a = [];
    let d, h, l = 0, u = n.length - 1, p = 0, m = r.length - 1;
    for (; l <= u && p <= m; ) if (n[l] === null) l++;
    else if (n[u] === null) u--;
    else if (c[l] === o[p]) a[p] = J(n[l], r[p]), l++, p++;
    else if (c[u] === o[m]) a[m] = J(n[u], r[m]), u--, m--;
    else if (c[l] === o[m]) a[m] = J(n[l], r[m]), le(s, a[m + 1], n[l]), l++, m--;
    else if (c[u] === o[p]) a[p] = J(n[u], r[p]), le(s, n[l], n[u]), u--, p++;
    else if (d === void 0 && (d = St(o, p, m), h = St(c, l, u)), d.has(c[l])) if (d.has(c[u])) {
      const b = h.get(o[p]), w = b !== void 0 ? n[b] : null;
      if (w === null) {
        const A = le(s, n[l]);
        J(A, r[p]), a[p] = A;
      } else a[p] = J(w, r[p]), le(s, n[l], w), n[b] = null;
      p++;
    } else He(n[u]), u--;
    else He(n[l]), l++;
    for (; p <= m; ) {
      const b = le(s, a[m + 1]);
      J(b, r[p]), a[p++] = b;
    }
    for (; l <= u; ) {
      const b = n[l++];
      b !== null && He(b);
    }
    return this.ut = o, nt(s, a), N;
  }
});
function Di(s, e) {
  return f`
    <ha-card>
      <div class="viewport" role="group" aria-label=${s}>${e}</div>
    </ha-card>
  `;
}
const Vi = Q`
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
`, Gt = Q`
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
function Wi(s, e, t, i) {
  const { width: n, height: r } = s, o = n >= 148 && r >= 100 && (e === "side" || e === "auto" && r > n * 1.35), c = i && (e === "overlay" || !o && r < 114), a = o ? Math.min(132, Math.floor(n * 0.36)) : n, d = Math.max(0, Math.min(5, Math.floor((Math.min(a, r) - 40) / 2))), h = Math.max(0, a - 2 * d), l = o ? Math.floor((r - 2 * d + 3) / 43) : Math.max(1, Math.min(2, Math.floor((r * (i ? 0.4 : 1) - 2 * d + 3) / 43))), u = /* @__PURE__ */ new Map(), p = () => {
    const $ = [[]];
    let y = h;
    for (const { key: k } of t) {
      const x = u.get(k);
      x !== void 0 && ((y < x || o && $.at(-1).length) && ($.push([]), y = h), $.at(-1).push(k), y -= x + 3);
    }
    return $;
  }, m = [...t].sort(($, y) => $.priority - y.priority);
  for (const { key: $, minimum: y } of m)
    $ !== "more" && y > h || (u.set($, Math.min(y, h)), p().length > l && u.delete($));
  const b = p().length;
  for (const { key: $, width: y, alternatives: k } of m) {
    const x = u.get($);
    if (x !== void 0) {
      for (const C of k ?? [y])
        if (!(C > h)) {
          if (u.set($, C), p().length <= b) break;
          u.set($, x);
        }
    }
  }
  const w = p(), A = o ? a : Math.min(r, w.length * 43 - 3 + d * 2);
  return { rows: w, widths: u, side: o, overlay: c, padding: d, size: A };
}
const Fi = Q`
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
  .shortcut[data-hvac-mode] ha-icon {
    color:color-mix(in srgb,var(--hvac) 78%,var(--noctis-text));
  }
  .band .shortcut[data-setpoint-slot] {
    display:grid; grid-template-columns:24px minmax(0,1fr); justify-items:center; padding-inline:5px;
  }
  .light-shortcuts { display:grid; grid-template-columns:40px }
  .light-shortcuts:has(.brightness-shortcut) { grid-template-columns:40px 44px }
  .light-shortcuts > button { width:100% }
  .light-shortcuts > .brightness-shortcut { white-space:nowrap }
  .band .cell > button { width:100% }
  .band .identity { padding-inline:6px }
  .band[data-side] .identity { max-width:100%; text-align:center }
  .band h2 { font-size:var(--band-title); line-height:1.15; letter-spacing:-.025em }
  .band .area { font-size:11px; line-height:13px }
  .band .metric-body, .measure-strip[data-band] .metric-body {
    padding:0; font-size:13px; gap:3px; font-variant-numeric:tabular-nums;
  }
  .band .metric-body ha-icon { color:inherit }
  .band .metric-body { min-width:0; width:100%; padding-inline:5px }
  .band [data-variant="icon"] .metric-body { justify-content:center }
  .band .metric-body :is(.label,.value) { overflow:hidden; text-overflow:ellipsis }
  .band[data-immersive] .icon { color:#bcd8f7 }
  .band .metric { background:none }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .more[data-error] { color:var(--noctis-focus); font-size:16px; padding:0 }
  .room-summary { display:grid; margin-top:10px; gap:4px; overflow-wrap:anywhere }
  .room-summary button { width:100%; height:auto; min-height:40px; padding:6px 10px; justify-content:start; text-align:start }
  .room-summary button:disabled { background:none; opacity:1 }
  dialog button,dialog .palette { min-width:38px; min-height:38px }
`, q = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function Zi({ width: s, height: e }, t, i, n, r) {
  const { padding: o, gap: c, titleHeight: a, areaHeight: d, metricHeight: h } = q, l = s - 2 * o, u = e - 2 * o, p = Math.max(0, Math.floor((u + c) / (h + c))), m = i === "vertical" || i === "manual", b = (A) => {
    const $ = (l - (A - 1) * c) / A, y = t.flatMap(({ widths: S }, O) => {
      const V = S.findIndex((si) => si <= $);
      return V < 0 ? [] : [{ index: O, variant: V }];
    }).slice(0, A * p), k = Math.min(A, Math.max(1, y.length)), x = Math.ceil(y.length / k);
    let C = u - x * h - Math.max(0, x - 1) * c;
    const _ = a + (y.length ? c : 0), E = n && l >= 28 && C >= _;
    E && (C -= _);
    const M = d + (E || y.length ? c : 0), ee = r && l >= 28 && C >= M;
    return {
      columns: k,
      visible: y,
      showTitle: E,
      showArea: ee,
      degradation: y.reduce((S, { variant: O }) => S + O, 0)
    };
  };
  let w = b(1);
  for (let A = 2; A <= t.length; A++) {
    const $ = b(A), y = $.visible.length - w.visible.length, k = Number($.showTitle) - Number(w.showTitle), x = ($.columns - w.columns) * (m ? -1 : 1), C = w.degradation - $.degradation;
    (y || k || (i === "auto" ? C || x : x || C) || Number($.showArea) - Number(w.showArea)) > 0 && (w = $);
  }
  return w;
}
function me(s, e = !1, t = "") {
  return f`
    ${s.icon ? f`
      <span class="icon">
        ${e ? g : f`
          <ha-icon .icon=${s.icon}></ha-icon>
          ${s.statusIcon ? f`<ha-icon class="status" .icon=${s.statusIcon}></ha-icon>` : g}
        `}
      </span>
    ` : g}
    ${s.label ? f`<span class="label">${s.label}${s.value ? t : ""}</span>` : g}
    ${s.value ? f`<bdi class="value">${s.value}</bdi>` : g}
  `;
}
function Oe(s, e, t, i = !1) {
  const n = t?.content ?? "text", r = t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (r === "value")
    return je(e, i);
  if (r === "icon" || n === "icon") {
    if (s.domain === "sensor") {
      const l = je(e, i);
      return [...l.map((u) => ({ ...u, ...o })), ...l];
    }
    return [{ kind: "icon", ...o }];
  }
  const c = [], a = { kind: "full", label: s.label, value: e.value }, d = { kind: "compact", label: s.compactLabel, value: e.compactValue };
  n === "both" && r !== "compact" && c.push({ ...a, ...o }), r === "full" && c.push(a), n === "both" && c.push({ ...d, ...o }), r === "auto" && c.push(a), c.push(d);
  const h = je(e, i);
  return n === "both" && s.domain === "sensor" && c.push(...h.map((l) => ({ ...l, ...o }))), c.push(...h), n === "both" && s.domain !== "sensor" && c.push({ kind: "icon", ...o }), c;
}
function je(s, e) {
  const t = [{ kind: "value", value: s.value }];
  return (e || s.compactValue !== s.value) && t.push({ kind: "value", value: s.compactValue }), t;
}
function _e(s) {
  if (!L(s) || typeof s.state != "string")
    return;
  const e = s.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Ct = /* @__PURE__ */ new WeakMap();
function Jt(s, e) {
  const t = s?.entities;
  if (!t || !e || !z(s.areas, e)) return [];
  let i = Ct.get(t);
  if (!i || i.devices !== s.devices) {
    const n = /* @__PURE__ */ new Map();
    for (const r of Object.keys(t).sort()) {
      const o = t[r];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light)\./.test(r)) continue;
      const c = o.area_id || z(s.devices, o.device_id)?.area_id;
      if (!c) continue;
      const a = n.get(c);
      a ? a.push(r) : n.set(c, [r]);
    }
    i = { devices: s.devices, ids: n }, Ct.set(t, i);
  }
  return i.ids.get(e) ?? [];
}
function Gi(s, e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of Jt(s, e)) {
    if (i.startsWith("light.")) continue;
    const n = z(s?.states, i), r = n?.attributes.device_class;
    typeof r == "string" && r ? t.set(i, r) : _e(n) === void 0 && t.set(i, void 0);
  }
  return t;
}
function Yt(s, e, t) {
  return we(s, e) ? (e.startsWith("cover.") && "coverClasses" in s ? s.coverClasses : s.classes).some((n) => n === t) : !1;
}
function Ji(s, e) {
  return Object.entries(s?.states ?? {}).flatMap(([t, i]) => {
    if (!i || !we(e, t)) return [];
    const n = i.attributes.friendly_name;
    return [{
      id: t,
      label: typeof n == "string" && n !== t ? `${n} (${t})` : t,
      matching: Yt(e, t, i.attributes.device_class)
    }];
  }).sort((t, i) => Number(i.matching) - Number(t.matching) || t.label.localeCompare(i.label));
}
function Kt(s, e, t, i) {
  const n = new Intl.NumberFormat(s?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof i == "string" && i ? `${n} ${i}` : n;
}
function Yi(s, e, t) {
  const i = _e(e);
  if (!e || i === void 0 || !Number.isFinite(Number(i))) return;
  const n = e.attributes.unit_of_measurement;
  return t !== void 0 ? Kt(s, Number(i), t, n) : s?.formatEntityState?.(e) || (typeof n == "string" && n ? `${i} ${n}` : i);
}
function Ki(s, e) {
  const t = _e(e);
  if (s.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Xi(s, e, t, i, n, r) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  };
  if (s?.connected === !1) return o;
  const c = "preferred" in e ? i?.[e.preferred] : void 0, a = t?.entities ?? (c ? [c] : Array.from(n).filter(([m, b]) => b === void 0 ? e.domain !== "sensor" && we(e, m) : Yt(e, m, b)).map(([m]) => m)), d = a.map((m) => z(s?.states, m)), h = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [m, b] of d.entries()) {
      const w = Yi(s, b, ot(e) ? t?.precision ?? 1 : void 0);
      if (w !== void 0)
        return r?.push(a[m]), { value: w, compactValue: w, icon: h || e.icon, unavailable: !1 };
    }
    return a.length && r?.push(a[0]), o;
  }
  const l = a.map((m, b) => Ki(m, d[b]));
  r?.push(...a);
  const u = l.includes(!0);
  if (!u && (!l.length || l.includes(void 0))) return o;
  const p = u ? e.icon : e.inactiveIcon;
  return {
    value: u ? e.active : e.inactive,
    compactValue: u ? e.compactActive : e.compactInactive,
    icon: h || p,
    statusIcon: h ? p : void 0,
    unavailable: !1
  };
}
const P = Ie(class extends Pe {
  constructor(s) {
    if (super(s), s.type !== W.PROPERTY && s.type !== W.ATTRIBUTE && s.type !== W.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!zi(s)) throw Error("`live` bindings can only contain a single expression");
  }
  render(s) {
    return s;
  }
  update(s, [e]) {
    if (e === N || e === g) return e;
    const t = s.element, i = s.name;
    if (s.type === W.PROPERTY) {
      if (e === t[i]) return N;
    } else if (s.type === W.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(i)) return N;
    } else if (s.type === W.ATTRIBUTE && t.getAttribute(i) === e + "") return N;
    return nt(s), e;
  }
});
function K(s, e, t, i, n = i, r) {
  if (t?.mode === "hidden") return;
  const o = t?.icon?.trim(), c = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, a = {
    value: i,
    compactValue: n,
    icon: o || r || e.icon,
    statusIcon: o ? r : void 0,
    unavailable: i === "Indisponible"
  };
  a.unavailable && (a.icon = "mdi:help-circle-outline");
  const d = { ...t, content: o || e === ne.mode ? "both" : "text" }, [h] = Oe(c, a, d), [l] = !t?.mode || t.mode === "auto" ? Oe(c, a, { ...d, mode: "compact" }) : [h];
  s.readings.push({
    description: `${c.label} : ${i}`,
    normal: h,
    narrow: l,
    powerIcon: e === Z.power && !o && (!t?.mode || t.mode === "auto") ? r : void 0
  });
}
const Qi = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], rt = ["hs", "xy", "rgb", "rgbw", "rgbww"], ke = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, es = {
  off: ["mdi:power-off", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#38b98b"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water-percent", "#cc81bb"]
};
function D(s) {
  return typeof s == "number" && Number.isFinite(s) ? s : void 0;
}
function Xt(s) {
  return Array.isArray(s) ? s.filter((e) => typeof e == "string") : [];
}
function Qt(s, e, t, i, n, r) {
  const o = D(i), c = D(n);
  if (o === void 0 || c === void 0 || c < o) return;
  const a = D(t);
  return { type: "number", key: s, label: e, value: a !== void 0 && a >= o && a <= c ? a : void 0, min: o, max: c, step: r };
}
function Ke(s) {
  return Array.isArray(s) && s.length === 3 && s.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? s : void 0;
}
function Et(s) {
  return `#${s.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function ts(s, e) {
  const t = String(s.attributes.color_mode), i = Ke(e), n = Ke(s.attributes.rgb_color);
  if (s.state !== "on" || !rt.includes(t) || !i || !n) return !1;
  const r = t === "hs" || t === "xy", o = (d) => r ? Math.max(...d) / 255 : 1, c = o(n), a = o(i);
  return c > 0 && a > 0 && n.every(
    (d, h) => Math.abs(d / c - i[h] / a) <= 2
  );
}
function is(s) {
  return s === "off" ? "Arrêt" : Object.hasOwn(re, s) ? re[s] : s;
}
function ei(s, e, t) {
  const i = t.global_entity, n = [...new Set(t.entities ?? Jt(s, e))].filter((r) => r !== i && B("light", r)).map((r) => ({ id: r, global: !1 }));
  return B("light", i) && n.unshift({ id: i, global: !0 }), n;
}
function ti(s) {
  const e = Xt(s?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Qi.includes(t)),
      show_color: e.some((t) => rt.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function ii(s) {
  const e = Array.isArray(s?.attributes.hvac_modes) ? Xt(s.attributes.hvac_modes) : void 0, t = D(s?.attributes.supported_features), i = (n) => t === void 0 ? void 0 : !!(t & n);
  return {
    modes: e,
    single: i(ke.targetTemperature),
    range: i(ke.targetRange),
    on: i(ke.turnOn),
    off: i(ke.turnOff)
  };
}
function ss(s, e, t) {
  const i = e.attributes, n = ti(e), r = e.state === "on", o = r ? "Allumé" : "Éteint", c = s.readings?.power;
  if (c?.mode !== "hidden" && (t.compactIcon = c?.icon || (r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"), r)) {
    const a = i.color_mode === "color_temp" ? s.readings?.color_temperature : s.readings?.color, d = { entity: t.id, dynamic: a?.mode !== "hidden", x: 50, y: 50, extent: 100 };
    t.indicator = Ht([d], { states: { [t.id]: e } })[0].color;
  }
  if (K(
    t,
    Z.power,
    c,
    o,
    o,
    r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), s.show_power !== !1) {
    const a = c?.mode === "hidden" ? ["on", "off"] : [r ? "off" : "on"];
    for (const d of a)
      t.commands.push({
        key: d,
        label: d === "on" ? "Allumer" : "Éteindre",
        service: `turn_${d}`,
        confirmed: (h) => h.state === d
      });
  }
  if (n?.show_brightness) {
    const a = D(i.brightness), d = a === void 0 ? void 0 : Math.max(1, Math.round(a * 100 / 255));
    e.state === "on" && d !== void 0 && (s.readings?.brightness?.mode !== "hidden" && (t.compactValue = `${d}%`), K(t, Z.brightness, s.readings?.brightness, `${d} %`)), s.show_brightness !== !1 && t.commands.push({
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
        value: s.readings?.brightness?.mode === "hidden" ? void 0 : d
      }],
      confirmed: (h, l) => h.state === "on" && typeof l.brightness_pct == "number" && Math.abs((D(h.attributes.brightness) ?? -255) - l.brightness_pct * 255 / 100) <= 1
    });
  }
  if (n?.show_color) {
    const a = rt.includes(String(i.color_mode)) ? Ke(i.rgb_color) : void 0;
    e.state === "on" && a && K(t, Z.color, s.readings?.color, Et(a)), s.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: a && s.readings?.color?.mode !== "hidden" ? Et(a) : void 0
      }],
      confirmed: (d, h) => ts(d, h.rgb_color)
    });
  }
  if (n?.show_color_temperature) {
    const a = i.color_mode === "color_temp" ? D(i.color_temp_kelvin) : void 0, d = Qt(
      "color_temp_kelvin",
      "Température de couleur (K)",
      s.readings?.color_temperature?.mode === "hidden" ? void 0 : a,
      i.min_color_temp_kelvin,
      i.max_color_temp_kelvin,
      1
    );
    e.state === "on" && a !== void 0 && K(t, Z.color_temperature, s.readings?.color_temperature, `${a} K`), s.show_color_temperature !== !1 && d && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [d],
      confirmed: (h, l) => h.state === "on" && h.attributes.color_mode === "color_temp" && h.attributes.color_temp_kelvin === l.color_temp_kelvin
    });
  }
}
function ns(s, e, t, i, n) {
  const r = i.attributes, o = ii(i), c = o.modes ?? [], a = o.range && (!o.single || i.state === "heat_cool"), d = typeof r.temperature_unit == "string" ? r.temperature_unit : s?.config?.unit_system?.temperature, h = (p) => {
    const m = D(r[p]);
    return m === void 0 ? "Indisponible" : Kt(s, m, t, d);
  }, l = e.show_mode !== !1 && e.readings?.mode?.mode !== "hidden", u = e.show_target_temperature !== !1 && e.readings?.target_temperature?.mode !== "hidden";
  if (l) {
    const p = is(i.state), [m, b] = z(es, i.state) ?? ["mdi:thermostat", "#94a3b8"];
    n.mode = { key: i.state, label: p, color: b }, n.compactIcon = e.readings?.mode?.icon || m, K(n, ne.mode, e.readings?.mode, p, p, m);
  }
  if (e.show_current_temperature !== !1 && K(n, ne.current_temperature, e.readings?.current_temperature, h("current_temperature")), u && (a || o.single) && (!a && D(r.temperature) !== void 0 && (n.compactValue = h("temperature").replace(/\s/g, "")), K(n, ne.target_temperature, e.readings?.target_temperature, a ? `${h("target_temp_low")} – ${h("target_temp_high")}` : h("temperature"))), e.show_turn_on !== !1 && (!l || i.state === "off") && o.on && n.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (p) => p.state !== "off"
  }), e.show_turn_off !== !1 && (!l || i.state !== "off") && (o.off || c.includes("off"))) {
    const p = o.off;
    n.commands.push({
      key: "off",
      label: "Arrêt",
      service: p ? "turn_off" : "set_hvac_mode",
      data: p ? void 0 : { hvac_mode: "off" },
      confirmed: (m) => m.state === "off"
    });
  }
  for (const [p, m] of Object.entries(re))
    !c.includes(p) || e.modes?.[p] === !1 || n.commands.push({
      key: `mode_${p}`,
      label: m,
      service: "set_hvac_mode",
      data: { hvac_mode: p },
      pressed: l ? i.state === p : void 0,
      confirmed: (b) => b.state === p
    });
  if (e.show_setpoint !== !1 && (a || o.single)) {
    const p = D(r.target_temp_step), b = (a ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: w, label: A }) => Qt(
      w,
      d ? `${A} (${d})` : A,
      u ? r[w] : void 0,
      r.min_temp,
      r.max_temp,
      p !== void 0 && p > 0 ? p : "any"
    ));
    b.every((w) => w !== void 0) && n.commands.push({
      key: a ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: b,
      confirmed: (w, A) => b.every(({ key: $ }) => w.attributes[$] === A[$])
    });
  }
}
function Xe(s, e, t = !1) {
  const i = [], n = (c, a, d = !1) => {
    const h = z(s?.states, a), l = s?.connected !== !1 && _e(h) !== void 0 && (c !== "light" || h?.state === "on" || h?.state === "off"), u = h?.attributes.friendly_name, p = typeof u == "string" && u.trim() ? u : a, m = {
      id: a,
      domain: c,
      label: d ? `Éclairage global : ${p}` : p,
      available: l,
      readings: [],
      commands: []
    };
    l && h && (c === "light" && e.lighting && ss(e.lighting, h, m), c === "climate" && e.climate && ns(s, e.climate, e.metrics?.temperature?.precision ?? 1, h, m)), (!l || m.readings.length || m.commands.length || t && (d || c === "climate")) && i.push(m);
  }, { lighting: r, climate: o } = e;
  if (r && r.enabled !== !1 && Object.keys(Z).some((c) => r[`show_${c}`] !== !1 || r.readings?.[c]?.mode !== "hidden"))
    for (const { id: c, global: a } of ei(s, e.area, r)) n("light", c, a);
  return o && o.enabled !== !1 && B("climate", o.entity) && ([
    o.show_mode,
    o.show_current_temperature,
    o.show_target_temperature,
    o.show_setpoint,
    o.show_turn_on,
    o.show_turn_off
  ].some((a) => a !== !1) || Object.keys(re).some((a) => o.modes?.[a] !== !1)) && n("climate", o.entity), i;
}
function os(s, e) {
  const t = { ...s.data };
  for (const i of s.fields ?? []) {
    const n = e.get(i.key);
    if (!n?.trim()) return;
    if (i.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(n) || n === "#000000") return;
      t[i.key] = [1, 3, 5].map((r) => Number.parseInt(n.slice(r, r + 2), 16));
    } else {
      const r = Number(n), o = i.step === "any" ? 0 : (r - i.min) / i.step;
      if (!Number.isFinite(r) || r < i.min || r > i.max || Math.abs(o - Math.round(o)) > 1e-6) return;
      t[i.key] = r;
    }
  }
  if (!(typeof t.target_temp_low == "number" && typeof t.target_temp_high == "number" && t.target_temp_low > t.target_temp_high))
    return t;
}
const rs = 12e3, as = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function Be(s, e, t) {
  return !!(s?.callService && s.connected !== !1 && z(
    z(s.services, e),
    t
  ));
}
class cs {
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
      const n = z(e.states, t);
      i.acknowledged && n && _e(n) !== void 0 && i.command.confirmed(n, i.data) && this.finish(t, i, "État confirmé.");
    }
  }
  finish(e, t, i) {
    this.pending.get(e) === t && (clearTimeout(t.timer), this.pending.delete(e), this.messages.set(e, i), this.host.requestUpdate());
  }
  report(e, t) {
    this.messages.set(e, t), this.host.requestUpdate();
  }
  async activate(e, t, i, n, r, o) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || o || !n || this.pending.has(t)) return;
    const c = r(), a = Xe(c, n).find((b) => b.id === t), d = a?.commands.find((b) => b.key === i);
    if (!a || !d || d.pressed || !c?.callService || !Be(c, a.domain, d.service)) return;
    const l = e.currentTarget.closest(".command")?.querySelectorAll("input") ?? [], u = os(d, new Map(Array.from(l, ({ name: b, value: w }) => [b, w])));
    if (!u) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const p = z(c.states, t);
    if (p && d.confirmed(p, u)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const m = {
      command: d,
      data: u,
      acknowledged: !1,
      timer: setTimeout(() => this.finish(t, m, "État non confirmé dans le délai prévu."), rs)
    };
    this.pending.set(t, m), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await c.callService(a.domain, d.service, u, { entity_id: t }, !1), this.pending.get(t) !== m) return;
      m.acknowledged = !0, this.updateStates(r());
    } catch (b) {
      const w = L(b) && ["unauthorized", "forbidden", "permission_denied"].includes(String(b.code));
      this.finish(t, m, w ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
  command(e, t, i, n, r) {
    const { id: o, label: c } = e, a = this.pending.has(o), d = (u) => n(u, o, t.key), h = `${t.label} — ${c}`;
    if (!t.fields) return f`
      <button class="command action" type="button" aria-label=${h} title=${h}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${a || t.pressed ? "true" : g}
        ?disabled=${i} @click=${d}>
        <ha-icon aria-hidden="true" .icon=${`mdi:${as[t.key] ?? "tune"}`}></ha-icon>
        ${r ? t.label : g}
      </button>`;
    const l = t.fields[0];
    if (l.type === "color") return f`<div class="command swatches">
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${l.key} .value=${P(l.value ?? "#000000")}
          ?disabled=${i || a} @change=${d}>
      </label>
      ${r ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([u, p]) => f`<button type="button" aria-label=${p} title=${p}
          style=${`background:${u}`} ?disabled=${i || a} @click=${(m) => {
      const b = m.currentTarget.closest(".command").querySelector("input");
      b.value = u, d(m);
    }}></button>`) : g}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const u = `${o}:${t.key}:${r}`, p = this.gestures.has(u), m = () => {
        const b = this.gestures.get(u);
        this.gestures.delete(u), b === !1 && this.host.requestUpdate(), b === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      };
      return f`<label class="command slider">
        ${r ? l.label : g}
        <input type="range" aria-label=${l.label} name=${l.key}
          min=${l.value === void 0 ? l.min - 1 : l.min} max=${l.max} step=${l.step}
          .value=${p ? N : P(String(l.value ?? l.min - 1))}
          aria-valuetext=${p ? N : l.value === void 0 ? P("À régler") : g}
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
        const w = b.currentTarget;
        w.valueAsNumber < l.min && (w.valueAsNumber = l.min), w.removeAttribute("aria-valuetext");
      }}
          @keydown=${(b) => {
        b.repeat && b.preventDefault();
      }}
          ?disabled=${i || a} @change=${(b) => {
        m(), d(b);
      }}>
      </label>`;
    }
    if (!r && t.key === "temperature" && l.value !== void 0) {
      const u = l.value, p = l.step === "any" ? 0.5 : l.step, m = (b) => {
        const w = Number((u + b * p).toFixed(8)), A = `${b > 0 ? "Augmenter" : "Diminuer"} la consigne — ${c}`;
        return f`<div class="command">
          <input type="hidden" name=${l.key} .value=${String(w)}>
          <button type="button" aria-label=${A} title=${A}
            ?disabled=${i || a || w < l.min || w > l.max}
            @click=${d}>${b > 0 ? "+" : "−"}</button>
        </div>`;
      };
      return f`<div class="stepper">${m(-1)}<b title=${l.label}>${u}°</b>${m(1)}</div>`;
    }
    return f`<div class="command target">
      ${t.fields.map((u) => u.type === "number" ? f`
        <label>${r ? u.label : g}
          <input type="number" aria-label=${u.label} name=${u.key} .value=${String(u.value ?? "")}
            min=${u.min} max=${u.max} step=${u.step} ?disabled=${i || a}
            @keydown=${(p) => {
      p.key === "Enter" && d(p);
    }}>
        </label>` : g)}
      <button type="button" title=${h} aria-label=${h}
        ?disabled=${i || a} @click=${d}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, i, n, r, o, c, a) {
    const d = Math.max(1, Math.floor((n + 4) / 328)), h = Math.max(1, Math.floor((r + 1) / 42)), l = d * h, u = e.slice(0, l);
    l > 1 && e.length > l && e.at(-1)?.domain === "climate" && (u[l - 1] = e[e.length - 1]);
    const p = (n + 4) / Math.max(1, Math.min(d, u.length)) - 4, m = e.find(({ id: $ }) => $ === this.selected) ?? e[0], b = ($, y) => {
      const { id: k, label: x, commands: C } = $, _ = t ? "" : this.messages.get(k), E = x.startsWith("Éclairage global : ") ? "Éclairage" : x === o ? $.domain === "light" ? "Lumière" : "Climat" : x;
      let M = p - 130;
      const ee = y ? C : [...C].sort((S, O) => +(O.key === "temperature") - +(S.key === "temperature")).filter(({ key: S }) => {
        if (S === "range" || S === "color_temperature") return !1;
        const O = S === "brightness" ? 90 : S === "temperature" ? 128 : 36;
        return M < O ? !1 : (M -= O, !0);
      });
      return f`<section class="equipment-item" aria-label=${x}
        style=${$.mode ? `--hvac:${$.mode.color}` : g}>
        ${y ? g : f`<div class="caption">
          <strong title=${x}>${E}</strong>
          ${$.available ? $.readings.slice(0, 1).map(({ narrow: S, description: O, powerIcon: V }) => f`
               <span ?data-power=${!!V} ?data-hvac-reading=${!!$.mode}
                 title=${O} aria-label=${O}>${V ? f`
                <ha-icon aria-hidden="true" .icon=${V} ?data-lit=${V === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${O}</span>` : me(S)}</span>`) : "Indisponible"}
        </div>`}
        ${y ? f`<div class="readings">
          ${$.indicator ? f`<span aria-hidden="true" class="lamp-tint"
            style=${`background-color:${$.indicator}`}></span>` : g}
          ${$.available ? $.readings.map(({ description: S, normal: O }, V) => f`
            <div class="equipment-reading" title=${S} ?data-hvac-reading=${!!$.mode && V === 0}>
              <span aria-hidden="true">${me(O, !1, " :")}</span>
              <span class="sr-only">${S}</span>
            </div>`) : "Indisponible"}
          ${$.available && !$.readings.length && !C.length ? "Aucune lecture ni commande affichée." : g}
        </div>` : g}
        ${Ee(ee, ({ key: S }) => S, (S) => this.command(
        $,
        S,
        t || !Be(i, $.domain, S.service),
        c,
        y
      ))}
        ${y && a ? C.filter((S) => S.key === "temperature" && S.fields?.[0].value !== void 0).map((S) => this.command($, S, t || !Be(i, $.domain, S.service), c, !1)) : g}
        <span role="status" class=${y ? "" : "sr-only"}>${_ ?? ""}</span>
        ${y || !$.available && e.length <= l ? g : w($)}
      </section>`;
    }, w = ($) => f`
      <button type="button" class="more" aria-label=${`Détails — ${$.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get($.id) ?? "Détails"}
        @click=${() => this.details($.id)}>${e.length > l && $ === u.at(-1) && p >= 134 && (t || !this.messages.has($.id)) ? f`<b>+${e.length - l}</b>` : f`<ha-icon .icon=${t || !this.messages.has($.id) ? "mdi:dots-horizontal" : this.pending.has($.id) ? "mdi:clock-outline" : this.messages.get($.id) === "État confirmé." ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon>`}</button>`, A = p < 134 || r < 38;
    return f`
      ${a ? g : f`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${A ? 1 : Math.min(d, u.length)}`}>
        ${A ? w(m) : Ee(u, ({ id: $ }) => $, ($) => b($, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" @close=${($) => {
      $.currentTarget.open || (this.selected = void 0, this.host.requestUpdate());
    }}>
        ${this.selected ? f`
          <header>
            ${m ? f`<select aria-label="Équipement" .value=${P(m.id)} @change=${($) => {
      this.selected = $.target.value, this.host.requestUpdate();
    }}>
              ${e.map(({ id: $, label: y }) => f`<option value=${$} ?selected=${m.id === $}>${y}</option>`)}
            </select>` : f`<strong>Informations</strong>`}
            <button type="button" aria-label="Fermer" @click=${($) => $.target.closest("dialog")?.close()}>×</button>
          </header>
          ${m ? Ee([m], ({ id: $ }) => $, ($) => b($, !0)) : g}
          ${a}
        ` : g}
      </dialog>
    `;
  }
}
const ls = Q`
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
`, zt = 184;
class ds extends se {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new cs(this);
  config;
  image;
  compact = !1;
  hold;
  cancelTap = !1;
  pressed;
  shortcuts = [];
  bandWidths = [];
  focusedBandItem;
  homeAssistant;
  signature;
  lights = [];
  viewportSize;
  observer;
  static getConfigElement() {
    return document.createElement(Ze);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: Je, show_doors: !0, show_windows: !0 };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom();
  }
  setConfig(e) {
    const t = this.config;
    this.config = Zt(e), this.bandWidths = [], this.shortcuts = Xe(void 0, this.config).filter((r) => r.domain === "climate" || r.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const i = Ge(this.config) === "immersive";
    this.compact = i || !!this.config.mode || !!this.config.band;
    const n = this.config.background;
    this.image = i ? n?.cozy ? { ...n, zones: qi(n.cozy, n.sources) } : n?.interactive === !1 ? { ...n, zones: [] } : n : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const l = Ht(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(l) && (this.lights = l, this.requestUpdate());
    }
    const i = e.lighting || e.climate ? Xe(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(i) && (this.controls = i);
    const n = z(t?.areas, e.area), r = De(t?.areas, e.area), o = e.name?.trim(), c = e.show_name === !1 ? void 0 : o || r || "Pièce", a = Gi(t, e.area), d = {
      presentation: e.presentation ?? Je,
      title: c,
      area: e.show_area !== !1 && r !== c ? r : void 0,
      metrics: Bi(e).map((l) => {
        const u = e.metrics?.[l.key], p = [], m = Xi(t, l, u, n, a, p), w = this.compact && !u?.content && (!u?.mode || u.mode === "auto") ? { ...u, content: "icon" } : u, A = this.compact ? Oe(l, {
          ...m,
          icon: l.icon,
          statusIcon: void 0,
          value: l.domain === "sensor" ? "−100,00 °C" : "Indisponible",
          compactValue: l.domain === "sensor" ? "99,9 °C" : "Indisp."
        }, w, !0) : void 0;
        return {
          ids: p,
          field: l.field,
          description: `${l.label} : ${m.value}`,
          variants: Oe(l, m, w, this.compact),
          sizing: A
        };
      })
    }, h = JSON.stringify(d);
    h !== this.signature && (this.signature = h, this.compact || (this.measuredLayout = void 0), this.room = d);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return zt / 50;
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
  willUpdate() {
    this.focusedBandItem = this.shadowRoot?.activeElement?.dataset.bandFocus;
  }
  updated(e) {
    (e.has("room") || e.has("controls") || e.has("config")) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band .more"))?.focus({ preventScroll: !0 });
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const i = new ResizeObserver((n) => {
      if (this.observer === i) {
        for (const { target: r, contentRect: { width: o, height: c } } of n)
          r === e && ((o !== this.viewportSize?.width || c !== this.viewportSize.height) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: o, height: c });
        this.measureLayout();
      }
    });
    this.observer = i, i.observe(e), i.observe(t);
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: i, area: n } = this.room, r = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let o = 0;
    const c = e.map(({ variants: $ }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: $.map(() => r[o++].offsetWidth + 1)
    }));
    if (this.compact) {
      const $ = c.map((y) => y.widths.map((k) => Math.max(40, k + 10)));
      JSON.stringify(this.bandWidths) !== JSON.stringify($) && (this.bandWidths = $, this.requestUpdate());
      return;
    }
    const { width: a, height: d } = this.viewportSize, h = d - 2 * q.padding, l = this.controls?.length ?? 0, u = (i ? q.titleHeight + q.gap : 0) + (e.length ? q.metricHeight + q.gap : 0), p = Math.max(1, Math.floor((h - u + 1) / 42)), m = Math.max(1, Math.floor((a - 4) / 328)), b = l && a > 0 && d > 0 ? Math.min(d, Math.max(1, Math.min(
      h,
      a < 142 ? 40 : Math.min(p, Math.ceil(l / m)) * 42 - 1
    ))) : 0, w = d - (b ? b + q.gap : 0);
    this.equipmentHeight !== b && (this.equipmentHeight = b);
    const A = Zi({ width: a, height: w }, c, t, !!i, !!n);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(A) && (this.measuredLayout = A);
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
    const { id: i, domain: n, commands: r, label: o, compactIcon: c, indicator: a, compactValue: d, mode: h } = e, l = r.filter((_) => _.key === "on" || _.key === "off"), u = n === "light" && l.length > 0, p = () => {
      this.inEditor() || this.panel.details(i);
    }, { pending: m, message: b } = this.panel.feedback(i), w = u ? l.length === 1 ? l[0].label : "Marche / arrêt" : "Détails", A = u ? z(this.homeAssistant?.states, i)?.state : void 0, $ = `${w}:${A ?? ""}`, y = `${w} — ${o}${h ? ` · ${h.label}` : ""}${d ? ` · ${d}` : ""}`, k = e.available ? c ?? (n === "climate" ? "mdi:thermostat" : "mdi:lightbulb-outline") : "mdi:help-circle-outline", x = (_, E) => {
      const M = _.getBoundingClientRect();
      return E.clientX >= M.left && E.clientX < M.right && E.clientY >= M.top && E.clientY < M.bottom;
    }, C = f`<button class="shortcut" type="button" data-domain=${n} data-band-focus=${i}
      style=${U({ "--lamp": a, "--hvac": h?.color })} ?data-on=${!!a}
      data-hvac-mode=${h?.key ?? g} ?data-setpoint-slot=${t && n === "climate"}
      title=${b ?? y}
      aria-label=${y} aria-busy=${String(m)} ?disabled=${this.inEditor()}
      @pointerdown=${(_) => {
      if (this.cancelHold(), this.cancelTap = !_.isPrimary || _.button !== 0, this.pressed = _.isTrusted && !this.cancelTap ? { target: _.currentTarget, action: $ } : void 0, this.cancelTap || !_.isTrusted || !u) return;
      const E = _.currentTarget;
      E.setPointerCapture(_.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), E.isConnected && x(E, _) && p();
      }, 500);
    }}
      @pointermove=${(_) => {
      this.hold && !x(_.currentTarget, _) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(_) => {
      x(_.currentTarget, _) || (this.cancelTap = !0), this.cancelHold();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(_) => _.preventDefault()}
      @keydown=${(_) => {
      (_.key === "ArrowDown" || _.key === "ContextMenu") && (_.preventDefault(), p()), _.repeat && _.preventDefault();
    }}
      @click=${(_) => {
      _.stopPropagation();
      const E = this.pressed?.target === _.currentTarget && this.pressed?.action === $;
      if (this.pressed = void 0, !_.isTrusted || _.detail && (this.cancelTap || !E) || this.inEditor()) return;
      if (!u) return p();
      const M = z(this.homeAssistant?.states, i)?.state;
      M !== "on" && M !== "off" || this.panel.activate(
        _,
        i,
        M === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
      <ha-icon aria-hidden="true" .icon=${m ? "mdi:clock-outline" : k}></ha-icon>
      ${t && n === "climate" ? f`<span>${d}</span>` : g}
    </button>`;
    return $e(i, n === "light" ? f`<div class="light-shortcuts">
      ${C}
      ${t ? f`<button type="button" class="brightness-shortcut" aria-haspopup="dialog" data-band-focus=${`${i}:brightness`}
        aria-label=${`Réglages de luminosité — ${o}${d ? ` · ${d}` : ""}`}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
        @click=${p}>${d ?? "—"}</button>` : g}
    </div>` : C);
  }
  renderBand(e, t, i) {
    const n = this.controls ?? [], r = this.shortcuts.map((y) => n.find((k) => k.id === y.id) ?? y), o = [...n, ...r.filter((y) => !n.includes(y))], c = r.find((y) => y.domain === "light"), a = this.inEditor(), d = [], h = [e.title, e.area].filter(Boolean).join(" · ");
    h && d.push({ key: "title", minimum: 58, width: 118, priority: 2, render: (y) => f`
      <div class="identity" title=${h} style=${U({
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : y ? 21 : 16)}px`
    })}>
        ${e.title ? f`<h2>${e.title}</h2>` : g}
        ${e.area ? f`<div class="area">${e.area}</div>` : g}
      </div>` });
    for (const [y, k] of e.metrics.entries()) {
      const { ids: x, description: C, variants: _, field: E } = k, M = this.bandWidths[y];
      M && d.push({
        key: E,
        minimum: Math.min(...M),
        width: M[0],
        alternatives: M,
        priority: 4 + y,
        render: () => {
          const ee = _[M.findIndex((S) => S <= p.widths.get(E))];
          return f`
        <button type="button" data-metric=${E} data-band-focus=${E} class="metric" title=${C}
          data-variant=${ee.kind}
          aria-label=${C} ?disabled=${a || !x.length}
          @click=${() => x.length === 1 ? this.moreInfo(x[0]) : this.panel.details("room")}>
          <span class="metric-body" aria-hidden="true">${me(ee)}</span>
        </button>`;
        }
      });
    }
    for (const y of r) {
      const k = y.domain === "light" ? t.lighting?.readings?.brightness?.mode !== "hidden" : t.climate?.show_target_temperature !== !1 && t.climate?.readings?.target_temperature?.mode !== "hidden";
      d.push({
        key: y.domain,
        minimum: 40,
        width: k ? 84 : 40,
        priority: y === c ? 1 : 3,
        render: (x) => this.shortcut(y, x && k)
      });
    }
    if (!d.length && !o.length)
      return this.image ? f`<div class="art">${At(this.image, this.lights)}</div>` : g;
    const l = c && !a ? this.panel.feedback(c.id).message : void 0, u = l && !/^(État confirmé|En attente|État déjà)/.test(l);
    d.push({ key: "more", minimum: 40, width: 40, priority: 0, render: () => f`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
        title=${l ?? "Détails"} ?disabled=${a} ?data-error=${u}
        @click=${() => this.panel.details(o[0]?.id ?? "room")}>${u ? "!" : "…"}</button>` });
    const p = Wi(i, t.band, d, !!this.image), { side: m, overlay: b, padding: w, size: A } = p, $ = f`<div class="room-summary">
      ${h ? f`<strong>${h}</strong>` : g}
      ${e.metrics.map(({ description: y, ids: k }) => f`
        ${k.length === 1 ? g : f`<span>${y}</span>`}
        ${k.map((x) => $e(x, f`
          <button type="button" ?disabled=${a} @click=${() => this.moreInfo(x)}>
            ${k.length === 1 ? y : x}
          </button>`))}`)}
    </div>`;
    return f`
      ${this.image ? f`<div class="art" style=${U({
      bottom: !m && !b ? `${A}px` : void 0,
      right: m ? `${A}px` : void 0
    })}>${At(this.image, this.lights)}</div>` : g}
      <div class="band" ?data-side=${m} ?data-overlay=${b} ?data-immersive=${!!this.image}
        style=${U({
      width: m ? `${A}px` : void 0,
      height: m ? void 0 : `${A}px`,
      padding: `${w}px`
    })}>
        ${p.rows.map((y) => f`<div class="band-row">${Ee(y, (k) => k, (k) => {
      const x = d.find((_) => _.key === k), C = p.widths.get(k);
      return f`<div class="cell" style=${U({ width: `${C}px`, flexGrow: k === "title" ? "1" : "0" })}>
            ${x.render(C === x.width)}
          </div>`;
    })}</div>`)}
        <span class="sr-only" role="status">${l}</span>
      </div>
      ${this.panel.render(
      o,
      a,
      this.homeAssistant,
      i.width,
      i.height,
      e.title,
      (y, k, x) => {
        this.panel.activate(y, k, x, this.config, () => this.homeAssistant, this.inEditor());
      },
      $
    )}
    `;
  }
  render() {
    const e = this.room, t = this.measuredLayout, i = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return Di("Noctis Room Card", f`
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${e?.metrics.map(({ variants: n, sizing: r }) => (r ?? n).map((o) => f`
            <div class="metric-body">${me(o, !0)}</div>
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? f`
        <div class="content" style=${U({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": i ? `${i + q.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - i - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? f`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? f`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? f`
            <ul class="metrics" role="list" style=${U({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: n, variant: r }) => {
      const o = e.metrics[n], c = o.variants[r];
      return f`
                  <li class="metric" data-metric=${o.field} data-variant=${c.kind}
                      title=${o.description}>
                    <div class="metric-body" aria-hidden="true">${me(c)}</div>
                    <span class="sr-only">${o.description}</span>
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && i && this.controls ? f`
        <div class="equipment-slot" style=${U({ "--equipment-height": `${i}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * q.padding,
      i,
      e?.title,
      (n, r, o) => {
        this.panel.activate(n, r, o, this.config, () => this.homeAssistant, this.inEditor());
      }
    )}
        </div>
      ` : g}
    `);
  }
  static styles = [Gt, Vi, Hi, ls, Q`
    :host {
      --noctis-intrinsic-height: ${j(zt)}px;
    }

    .content {
      position: relative;
      display: grid;
      align-content: center;
      gap: ${j(q.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${j(q.padding)}px;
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
      inset-inline: min(${j(q.padding)}px, 10cqw);
      inset-block-end: min(${j(q.padding)}px, 10cqh);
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
      line-height: ${j(q.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${j(q.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${j(q.gap)}px;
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
      block-size: ${j(q.metricHeight)}px;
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
  `, Fi];
}
function de(s) {
  return Object.entries(s).map(([e, t]) => f`<option value=${e}>${t}</option>`);
}
function R(s) {
  return s.currentTarget.value;
}
class us extends se {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  setConfig(e) {
    this.config = Zt(e);
  }
  connectedCallback() {
    super.connectedCallback(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  updated() {
    for (const e of this.renderRoot.querySelectorAll("select[data-value]"))
      e.value = e.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, ni(this, e);
  }
  selector(e, t, i, n, r) {
    return this.hass && customElements.get("ha-selector") ? f`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${i} .label=${e} .required=${!1}
        @value-changed=${(o) => {
      o.stopPropagation(), n(o.detail.value);
    }}></ha-selector>
    ` : r();
  }
  changeText(e, t) {
    if (!this.config) return;
    const i = { ...this.config };
    t ? i[e] = t : delete i[e], this.changeConfig(i);
  }
  changeMetric(e, t, i) {
    if (!this.config) return;
    const n = { ...this.config.metrics }, r = { ...n[e] };
    i === void 0 ? Reflect.deleteProperty(r, t) : r[t] = i, Object.keys(r).length ? n[e] = r : delete n[e];
    const o = { ...this.config, metrics: n };
    Object.keys(n).length || delete o.metrics, this.changeConfig(o);
  }
  renderEntitySelection(e, t) {
    const i = e.domain === "binary_sensor";
    return this.selector(i ? "Entités" : "Entité", {
      entity: { multiple: i, filter: [{ domain: "coverClasses" in e ? ["binary_sensor", "cover"] : [e.domain] }] }
    }, i ? t : t[0], (n) => {
      const r = Array.isArray(n) ? n : [n];
      this.changeMetric(e.key, "entities", r.filter(
        (o) => typeof o == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(o) && we(e, o)
      ).slice(0, i ? r.length : 1));
    }, () => this.fallbackMetricEntities(e, t, i));
  }
  fallbackMetricEntities(e, t, i) {
    const n = Ji(this.hass, e), r = (c) => n.find((a) => a.id === c)?.label ?? `${c} (absente)`, o = n.filter(({ id: c }) => !i || !t.includes(c));
    return f`
      ${i && t.length ? f`
        <ul class="selected">
          ${t.map((c) => f`
            <li>
              <span>${r(c)}</span>
              <button type="button" aria-label=${`Retirer ${c}`}
                @click=${(a) => {
      a.currentTarget.closest("fieldset")?.querySelector(".entity-select")?.focus(), this.changeMetric(e.key, "entities", t.filter((d) => d !== c));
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
      const a = R(c);
      (!i || a) && this.changeMetric(e.key, "entities", i ? [...t, a] : a ? [a] : []);
    }}>
          <option value="" ?disabled=${i}>${i ? "Choisir une entité" : "Aucune entité"}</option>
          ${!i && t[0] && !n.some(({ id: c }) => c === t[0]) ? f`<option value=${t[0]}>${r(t[0])}</option>` : g}
          ${o.map(({ id: c, label: a }) => f`<option value=${c}>${a}</option>`)}
        </select>
      </label>
    `;
  }
  renderMetric(e, t) {
    const { key: i, label: n, field: r } = t, o = e.metrics?.[i], c = o?.mode ?? "auto", a = o?.entities !== void 0, d = Ye(e, t), h = t.domain === "sensor", l = { ...jt, icon: h ? "Icône et valeur" : "Icône d’état seule" }, u = { ...Ce, icon: h ? "Icône et valeur" : "Icône d’état seule" };
    return f`
      <details>
      <summary>${n}</summary>
      <fieldset>
        <legend class="sr-only">${n}</legend>
        <label><input type="checkbox" .checked=${P(d)}
          @change=${(p) => this.changeConfig({
      ...e,
      [r]: p.currentTarget.checked
    })}> Afficher ${n.toLocaleLowerCase("fr")}</label>
        ${d ? f`
          <label class="control">
            <span>Mode de rendu</span>
            <select data-value=${c} @change=${(p) => this.changeMetric(i, "mode", R(p))}>
              ${de(u)}
            </select>
          </label>
          ${c !== "hidden" ? f`
            ${this.sourceSelection(a, (p) => this.changeMetric(i, "entities", p ? [] : void 0))}
            ${a ? this.renderEntitySelection(t, o.entities ?? []) : g}
            ${c !== "value" && c !== "icon" ? f`
              <label class="control">
                <span>Libellé et pictogramme</span>
                <select data-value=${o?.content ?? "text"}
                  @change=${(p) => this.changeMetric(i, "content", R(p))}>
                  ${de(l)}
                </select>
              </label>
            ` : g}
            ${c !== "value" && (c === "icon" || o?.content && o.content !== "text") ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (p) => this.changeMetric(i, "icon", typeof p == "string" && p.trim() || void 0),
      () => f`
                  <label class="control">Icône personnalisée
                    <input .value=${P(o?.icon ?? "")} placeholder=${t.icon}
                      @change=${(p) => this.changeMetric(
        i,
        "icon",
        p.currentTarget.value.trim() || void 0
      )}>
                  </label>
                `
    ) : g}
            ${ot(t) ? this.precisionSelection(o?.precision) : g}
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
      this.changeMetric("temperature", "precision", Number(R(t)));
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
            @change=${(i) => t(R(i) === "manual")}>
          <option value="auto">Automatique (zone)</option>
          <option value="manual">Sélection manuelle</option>
        </select>
      </label>
    `;
  }
  checkbox(e, t, i) {
    return f`
      <label><input type="checkbox" .checked=${P(t)}
          @change=${(n) => i(n.currentTarget.checked)}> ${e}</label>
    `;
  }
  controlEntity(e, t, i, n) {
    const r = Array.isArray(i);
    return this.selector(e, { entity: { filter: [{ domain: t }], multiple: r } }, i, n, () => {
      const o = this.hass?.states, c = /* @__PURE__ */ new Set([
        ...Array.isArray(i) ? i : i ? [i] : [],
        ...Object.keys(o ?? {}).filter((a) => B(t, a))
      ]);
      return f`
        <label class="control">${e}
          <select ?multiple=${r} data-value=${r ? g : i ?? ""} @change=${(a) => {
        const d = a.currentTarget;
        n(r ? Array.from(d.selectedOptions, (h) => h.value) : d.value);
      }}>
            ${r ? g : f`<option value="">Aucune entité</option>`}
            ${Array.from(c, (a) => f`
              <option value=${a} .selected=${P(r && i.includes(a))}>
                ${z(o, a)?.attributes.friendly_name ?? a}
              </option>
            `)}
          </select>
        </label>
      `;
    });
  }
  renderEquipmentReading(e, t, i, n) {
    const r = i?.mode ?? "auto";
    return f`
      <details>
        <summary>${e}</summary>
        <fieldset>
          <label class="control">
            Mode de rendu
            <select data-value=${r} @change=${(o) => n({
      ...i,
      mode: R(o)
    })}>
              ${de({ ...Ce, icon: t ? "Icône et valeur" : Ce.icon })}
            </select>
          </label>
          ${r !== "hidden" && r !== "value" ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      i?.icon,
      (o) => n({ ...i, icon: typeof o == "string" && o.trim() || void 0 }),
      () => f`
              <label class="control">Icône personnalisée
                <input .value=${P(i?.icon ?? "")}
                  @change=${(o) => n({
        ...i,
        icon: o.currentTarget.value.trim() || void 0
      })}>
              </label>
            `
    ) : g}
        </fieldset>
      </details>
    `;
  }
  renderLighting(e) {
    const t = e.lighting ?? {}, i = !!e.lighting && t.enabled !== !1, n = (a) => this.changeConfig({ ...e, lighting: a }), r = t.entities !== void 0, o = i ? ei(this.hass, e.area, t).map(({ id: a }) => ti(z(this.hass?.states, a))) : [], c = (a) => a === "show_power" || !o.length || o.some((d) => d?.[a] !== !1);
    return f`
      <details>
        <summary>Éclairages</summary>
        <fieldset>
          ${this.checkbox("Activer les éclairages", i, (a) => n({ ...t, enabled: a }))}
          ${i ? f`
            ${this.controlEntity("Éclairage global (facultatif)", "light", t.global_entity, (a) => {
      const d = { ...t };
      B("light", a) ? d.global_entity = a : delete d.global_entity, n(d);
    })}
            ${this.sourceSelection(r, (a) => {
      const d = { ...t };
      a ? d.entities = [] : delete d.entities, n(d);
    })}
            ${r ? this.controlEntity("Éclairages individuels", "light", t.entities ?? [], (a) => {
      n({ ...t, entities: (Array.isArray(a) ? a : []).filter((d) => B("light", d)) });
    }) : g}
            ${Object.entries(Dt).map(([a, d]) => {
      const h = a;
      return c(h) ? this.checkbox(
        d,
        t[h] !== !1,
        (l) => n({ ...t, [h]: l })
      ) : g;
    })}
            ${Object.entries(Z).map(([a, { label: d, numeric: h }]) => {
      const l = a;
      return c(`show_${l}`) ? this.renderEquipmentReading(
        `Affichage : ${d}`,
        h,
        t.readings?.[l],
        (u) => n({ ...t, readings: { ...t.readings, [l]: u } })
      ) : g;
    })}
          ` : g}
        </fieldset>
      </details>
    `;
  }
  renderClimate(e) {
    const t = e.climate ?? {}, i = !!e.climate && t.enabled !== !1, n = (u) => this.changeConfig({ ...e, climate: u }), r = z(this.hass?.states, t.entity), { modes: o, single: c, range: a, on: d, off: h } = ii(r), l = c !== !1 || a !== !1;
    return f`
      <details>
        <summary>Chauffage / climatisation</summary>
        <fieldset>
          ${this.checkbox("Activer le chauffage / la climatisation", i, (u) => n({ ...t, enabled: u }))}
          ${i ? this.controlEntity("Entité de chauffage / climatisation", "climate", t.entity, (u) => {
      const p = { ...t };
      B("climate", u) ? p.entity = u : delete p.entity, n(p);
    }) : g}
          ${i && t.entity ? f`
            ${Object.entries(Vt).map(([u, p]) => {
      const m = u;
      return (m === "show_target_temperature" || m === "show_setpoint") && !l || m === "show_turn_on" && d === !1 || m === "show_turn_off" && h === !1 && o && !o.includes("off") ? g : this.checkbox(p, t[m] !== !1, (b) => n({ ...t, [m]: b }));
    })}
            ${Object.entries(re).filter(([u]) => !o || o.includes(u)).map(([u, p]) => this.checkbox(
      `Bouton : ${p}`,
      t.modes?.[u] !== !1,
      (m) => n({ ...t, modes: { ...t.modes, [u]: m } })
    ))}
            ${Object.entries(ne).map(([u, { label: p, numeric: m }]) => {
      const b = u;
      return t[`show_${b}`] === !1 || b === "target_temperature" && !l ? g : this.renderEquipmentReading(
        `Affichage : ${p}`,
        m,
        t.readings?.[b],
        (w) => n({ ...t, readings: { ...t.readings, [b]: w } })
      );
    })}
            ${(!Ye(e, ye[0]) || e.metrics?.temperature?.mode === "hidden") && (t.show_current_temperature !== !1 && t.readings?.current_temperature?.mode !== "hidden" || l && t.show_target_temperature !== !1 && t.readings?.target_temperature?.mode !== "hidden") ? this.precisionSelection(e.metrics?.temperature?.precision) : g}
          ` : g}
        </fieldset>
      </details>
    `;
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const i = e.zones ?? [], n = Math.min(this.zoneIndex, i.length - 1), r = i[n], o = e.scene ? Fe(e.scene) : e.url, c = (h) => t({
      ...e,
      zones: i.map((l, u) => u === n ? { ...l, ...h } : l)
    }), a = Object.keys(this.hass?.states ?? {}).filter((h) => /^(light|binary_sensor)\.[a-z0-9_]+$/.test(h)), d = (h, l, u) => this.selector(h, { entity: { filter: [{ domain: ["light", "binary_sensor"] }] } }, l, (p) => {
      typeof p == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(p) && u(p);
    }, () => f`<label>${h}<select data-value=${l ?? ""} @change=${(p) => {
      const m = R(p);
      m && u(m);
    }}><option value="">Choisir…</option>
        ${Array.from(new Set(l ? [l, ...a] : a), (p) => f`<option value=${p}>${p}</option>`)}
      </select></label>`);
    return f`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${i.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${i.length < 16 ? $e(i.length, d("Nouvelle source", void 0, (h) => {
      this.zoneIndex = i.length, t({ ...e, zones: [...i, { entity: h, x: 50, y: 50, extent: 70, dynamic: h.startsWith("light.") }] });
    })) : g}
        ${r ? f`
          <label>Zone active<select data-value=${n} @change=${(h) => {
      this.zoneIndex = Number(R(h)), this.requestUpdate();
    }}>${i.map((h, l) => f`<option value=${l}>${l + 1} · ${h.entity}</option>`)}</select></label>
          ${d("Entité de la zone", r.entity, (h) => c({ entity: h }))}
          ${this.renderRoot.querySelector(".zones")?.open ? f`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(h) => {
      if (!h.detail) return;
      const l = h.currentTarget.getBoundingClientRect(), u = (p) => Math.min(100, Math.max(0, Math.round(p * 1e3) / 10));
      c({ x: u((h.clientX - l.left) / l.width), y: u((h.clientY - l.top) / l.height) });
    }}>
              <img alt="" src=${o ?? ""} referrerpolicy="no-referrer">
              ${i.map((h, l) => f`<b ?data-current=${l === n}
                style=${`left:${h.x}%;top:${h.y}%`}>${l + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([h, l]) => f`<label>${l} · ${r[h] ?? 100} %
              <input type="range" min=${h === "extent" ? 1 : 0} max=${h === "extent" ? 200 : 100} step=".1"
                .value=${String(r[h] ?? 100)}
                @input=${(u) => c({ [h]: u.target.valueAsNumber })}>
            </label>`)}
          ${r.layer ? g : f`
            ${r.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!r.dynamic,
      (h) => c({ dynamic: h })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${r.color ?? "#ffad56"}
              @change=${(h) => c({ color: R(h) })}></label>`}
          ${["mask", "layer"].map((h) => f`<label>${h === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${P(r[h] ?? "")}
              @change=${(l) => {
      const u = l.target;
      u.setCustomValidity(!u.value || Te(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && c({ mask: void 0, layer: void 0, [h]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: i.filter((h, l) => l !== n) })}>
            Supprimer cette zone</button>` : g}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, i = (o, c = !1) => {
      const a = { ...e };
      c && (a.mode = o ? "immersive" : "standard");
      const d = { ...t };
      delete d.url, delete d.scene, delete d.cozy, c && t.cozy !== o?.cozy && delete d.sources, o || d.zones?.length ? a.background = { ...d, ...o } : delete a.background, this.changeConfig(a);
    }, n = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, r = t.cozy;
    return f`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !r)}
            @click=${() => i(void 0, !0)}>Aucune</button>
          ${n ? Object.keys(he).map((o) => f`
            <button type="button" aria-pressed=${String(r === o)}
              @click=${() => i({ cozy: o }, !0)}>
              <img alt="" loading="lazy" src=${Me(o)}>Cozy · ${o === "salon-rustique" ? "Salon rustique" : pe[o][0]}
            </button>`) : g}
        </div>
        ${r ? f`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${he[r].map((o, c) => {
      const a = t.sources?.[c] || void 0, d = Lt(r, c), h = (u) => typeof u == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(u) && u.startsWith(`${d}.`), l = (u) => {
        const p = he[r].map((m, b) => t.sources?.[b] ?? "");
        p[c] = h(u) ? u : "", i({ ...t, sources: p });
      };
      return $e(`${r}-${c}`, this.selector(
        o,
        { entity: { filter: [{ domain: d }] } },
        a,
        l,
        () => f`<label>${o}<select data-value=${a ?? ""} @change=${(u) => l(R(u))}>
                <option value="">Aucune</option>
                ${Object.keys(this.hass?.states ?? {}).filter(h).map((u) => f`<option value=${u}>${u}</option>`)}</select></label>`
      ));
    })}` : g}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${n ? Object.keys(pe).map((o) => f`
              <button type="button" aria-pressed=${String(t.scene === o)}
                @click=${() => i({ scene: o }, !0)}>
                <img alt="" loading="lazy" src=${Fe(o)}
                  @error=${(c) => {
      c.target.hidden = !0;
    }}>${pe[o][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? f`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${P(t.url ?? "")}
            @input=${(o) => {
      const c = o.target;
      c.setCustomValidity(!c.value || Ut(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
    }}
            @change=${(o) => {
      const c = o.target;
      c.reportValidity() && i(c.value ? { url: c.value } : void 0, !0);
    }}>
        </label>
        ${r || t.scene || t.url ? [
      ["x", "Position horizontale", 50],
      ["y", "Position verticale", 50],
      ["zoom", "Zoom", 100],
      ["shade", "Voile de contraste", r === "salon-rustique" ? 0 : 8],
      ["opacity", "Opacité de l’image", 100]
    ].map(([o, c, a]) => f`
          <label>${c} · ${t[o] ?? a} %
            <input type="range" min=${o === "zoom" ? 100 : 0} max=${o === "zoom" ? 300 : 100}
              .value=${String(t[o] ?? a)}
              @input=${(d) => i({ ...t, [o]: d.target.valueAsNumber })}>
          </label>`) : g}
        ${t.scene || t.url ? f`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (o) => i({ ...t, interactive: o })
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
      const a = De(t, c);
      return a ? [{ id: c, name: a }] : [];
    }).sort((c, a) => c.name.localeCompare(a.name)), n = e.area && !De(t, e.area), { manual: r, ...o } = Wt;
    return f`
      <div class="fields">
        <details open>
        <summary>Pièce et disposition</summary>
        <fieldset>
        <label>Mode de la carte
          <select data-value=${Ge(e)} @change=${(c) => {
      const a = R(c), d = e.background;
      this.changeConfig(a === "immersive" && !d?.cozy && !d?.url && !d?.scene ? { ...e, mode: a, background: { ...d, cozy: "salon" } } : { ...e, mode: a });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(c) => this.changeConfig({
      ...e,
      band: R(c)
    })}>${de(Ft)}</select>
        </label>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (c) => this.changeText("area", typeof c == "string" ? c : ""),
      () => f`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(c) => this.changeText("area", R(c))}>
              <option value="">Aucune zone</option>
              ${n ? f`<option value=${e.area}>Zone indisponible</option>` : g}
              ${i.map(({ id: c, name: a }) => f`<option value=${c}>${a}</option>`)}
            </select>
            ${i.length === 0 ? f`<small>Aucune zone disponible.</small>` : g}
          `
    )}
        ${[["show_name", "Afficher le titre"], ["show_area", "Afficher la zone sous le titre"]].map(([c, a]) => this.checkbox(
      a,
      e[c] !== !1,
      (d) => this.changeConfig({ ...e, [c]: d })
    ))}
        ${e.show_name !== !1 ? f`
          <label for="name">Nom</label>
          <input id="name" .value=${P(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(c) => this.changeText("name", c.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${P(String(e.title_size ?? 24))}
              @change=${(c) => {
      const a = c.target;
      a.value && a.reportValidity() && this.changeConfig({ ...e, title_size: a.valueAsNumber });
    }}>
          </label>
        ` : g}

        ${!e.mode && !e.band && Ge(e) === "standard" ? f`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? Je}
          aria-describedby="presentation-help" @change=${(c) => this.changeConfig({
      ...e,
      presentation: R(c)
    })}>
          ${de(o)}
          ${e.presentation === "manual" ? f`<option value="manual">${r}</option>` : g}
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
  static styles = [Gt, Q`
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
customElements.get(Ze) || customElements.define(Ze, us);
customElements.get(ve) || customElements.define(ve, ds);
const Mt = window.customCards ??= [];
Mt.some(({ type: s }) => s === ve) || Mt.push({
  type: ve,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
