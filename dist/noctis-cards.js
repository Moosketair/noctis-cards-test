function U(n) {
  return n !== null && typeof n == "object" && !Array.isArray(n);
}
function O(n, e) {
  return e && n && Object.hasOwn(n, e) ? n[e] : void 0;
}
function nt(n, e) {
  const t = O(n, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Oi(n, e) {
  n.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const He = globalThis, ft = He.ShadowRoot && (He.ShadyCSS === void 0 || He.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, gt = /* @__PURE__ */ Symbol(), Ct = /* @__PURE__ */ new WeakMap();
let ti = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== gt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (ft && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = Ct.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && Ct.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ee = (n) => new ti(typeof n == "string" ? n : n + "", void 0, gt), ae = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((i, s, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + n[r + 1], n[0]);
  return new ti(t, n, gt);
}, qi = (n, e) => {
  if (ft) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), s = He.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = t.cssText, n.appendChild(i);
  }
}, Et = ft ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return ee(t);
})(n) : n;
const { is: Ii, defineProperty: Ri, getOwnPropertyDescriptor: Ni, getOwnPropertyNames: Pi, getOwnPropertySymbols: Li, getPrototypeOf: Hi } = Object, Ze = globalThis, zt = Ze.trustedTypes, ji = zt ? zt.emptyScript : "", Ui = Ze.reactiveElementPolyfillSupport, xe = (n, e) => n, st = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? ji : null;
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
} }, ii = (n, e) => !Ii(n, e), Mt = { attribute: !0, type: String, converter: st, reflect: !1, useDefault: !1, hasChanged: ii };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Ze.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let fe = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = Mt) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), s = this.getPropertyDescriptor(e, i, t);
      s !== void 0 && Ri(this.prototype, e, s);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: s, set: r } = Ni(this.prototype, e) ?? { get() {
      return this[t];
    }, set(o) {
      this[t] = o;
    } };
    return { get: s, set(o) {
      const c = s?.call(this);
      r?.call(this, o), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? Mt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(xe("elementProperties"))) return;
    const e = Hi(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(xe("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(xe("properties"))) {
      const t = this.properties, i = [...Pi(t), ...Li(t)];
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
      for (const s of i) t.unshift(Et(s));
    } else e !== void 0 && t.push(Et(e));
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
    return qi(e, this.constructor.elementStyles), e;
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
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : st).toAttribute(t, i.type);
      this._$Em = e, r == null ? this.removeAttribute(s) : this.setAttribute(s, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, s = i._$Eh.get(e);
    if (s !== void 0 && this._$Em !== s) {
      const r = i.getPropertyOptions(s), o = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : st;
      this._$Em = s;
      const c = o.fromAttribute(t, r.type);
      this[s] = c ?? this._$Ej?.get(s) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, s = !1, r) {
    if (e !== void 0) {
      const o = this.constructor;
      if (s === !1 && (r = this[e]), i ??= o.getPropertyOptions(e), !((i.hasChanged ?? ii)(r, t) || i.useDefault && i.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(o._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: s, wrapped: r }, o) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, o ?? t ?? this[e]), r !== !0 || o !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), s === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [s, r] of i) {
        const { wrapped: o } = r, c = this[s];
        o !== !0 || this._$AL.has(s) || c === void 0 || this.C(s, void 0, r, c);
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
fe.elementStyles = [], fe.shadowRootOptions = { mode: "open" }, fe[xe("elementProperties")] = /* @__PURE__ */ new Map(), fe[xe("finalized")] = /* @__PURE__ */ new Map(), Ui?.({ ReactiveElement: fe }), (Ze.reactiveElementVersions ??= []).push("2.1.2");
const bt = globalThis, Tt = (n) => n, Ue = bt.trustedTypes, Ot = Ue ? Ue.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, ni = "$lit$", re = `lit$${Math.random().toFixed(9).slice(2)}$`, si = "?" + re, Di = `<${si}>`, he = document, Ce = () => he.createComment(""), Ee = (n) => n === null || typeof n != "object" && typeof n != "function", $t = Array.isArray, Bi = (n) => $t(n) || typeof n?.[Symbol.iterator] == "function", Xe = `[ 	
\f\r]`, we = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, qt = /-->/g, It = />/g, ce = RegExp(`>|${Xe}(?:([^\\s"'>=/]+)(${Xe}*=${Xe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Rt = /'/g, Nt = /"/g, oi = /^(?:script|style|textarea|title)$/i, Vi = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), m = Vi(1), B = /* @__PURE__ */ Symbol.for("lit-noChange"), g = /* @__PURE__ */ Symbol.for("lit-nothing"), Pt = /* @__PURE__ */ new WeakMap(), de = he.createTreeWalker(he, 129);
function ri(n, e) {
  if (!$t(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ot !== void 0 ? Ot.createHTML(e) : e;
}
const Fi = (n, e) => {
  const t = n.length - 1, i = [];
  let s, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", o = we;
  for (let c = 0; c < t; c++) {
    const a = n[c];
    let d, u, l = -1, h = 0;
    for (; h < a.length && (o.lastIndex = h, u = o.exec(a), u !== null); ) h = o.lastIndex, o === we ? u[1] === "!--" ? o = qt : u[1] !== void 0 ? o = It : u[2] !== void 0 ? (oi.test(u[2]) && (s = RegExp("</" + u[2], "g")), o = ce) : u[3] !== void 0 && (o = ce) : o === ce ? u[0] === ">" ? (o = s ?? we, l = -1) : u[1] === void 0 ? l = -2 : (l = o.lastIndex - u[2].length, d = u[1], o = u[3] === void 0 ? ce : u[3] === '"' ? Nt : Rt) : o === Nt || o === Rt ? o = ce : o === qt || o === It ? o = we : (o = ce, s = void 0);
    const f = o === ce && n[c + 1].startsWith("/>") ? " " : "";
    r += o === we ? a + Di : l >= 0 ? (i.push(d), a.slice(0, l) + ni + a.slice(l) + re + f) : a + re + (l === -2 ? c : f);
  }
  return [ri(n, r + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class ze {
  constructor({ strings: e, _$litType$: t }, i) {
    let s;
    this.parts = [];
    let r = 0, o = 0;
    const c = e.length - 1, a = this.parts, [d, u] = Fi(e, t);
    if (this.el = ze.createElement(d, i), de.currentNode = this.el.content, t === 2 || t === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (s = de.nextNode()) !== null && a.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const l of s.getAttributeNames()) if (l.endsWith(ni)) {
          const h = u[o++], f = s.getAttribute(l).split(re), p = /([.?@])?(.*)/.exec(h);
          a.push({ type: 1, index: r, name: p[2], strings: f, ctor: p[1] === "." ? Zi : p[1] === "?" ? Gi : p[1] === "@" ? Ji : Ge }), s.removeAttribute(l);
        } else l.startsWith(re) && (a.push({ type: 6, index: r }), s.removeAttribute(l));
        if (oi.test(s.tagName)) {
          const l = s.textContent.split(re), h = l.length - 1;
          if (h > 0) {
            s.textContent = Ue ? Ue.emptyScript : "";
            for (let f = 0; f < h; f++) s.append(l[f], Ce()), de.nextNode(), a.push({ type: 2, index: ++r });
            s.append(l[h], Ce());
          }
        }
      } else if (s.nodeType === 8) if (s.data === si) a.push({ type: 2, index: r });
      else {
        let l = -1;
        for (; (l = s.data.indexOf(re, l + 1)) !== -1; ) a.push({ type: 7, index: r }), l += re.length - 1;
      }
      r++;
    }
  }
  static createElement(e, t) {
    const i = he.createElement("template");
    return i.innerHTML = e, i;
  }
}
function $e(n, e, t = n, i) {
  if (e === B) return e;
  let s = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const r = Ee(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(n), s._$AT(n, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = s : t._$Cl = s), s !== void 0 && (e = $e(n, s._$AS(n, e.values), s, i)), e;
}
class Wi {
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
    const { el: { content: t }, parts: i } = this._$AD, s = (e?.creationScope ?? he).importNode(t, !0);
    de.currentNode = s;
    let r = de.nextNode(), o = 0, c = 0, a = i[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let d;
        a.type === 2 ? d = new ye(r, r.nextSibling, this, e) : a.type === 1 ? d = new a.ctor(r, a.name, a.strings, this, e) : a.type === 6 && (d = new Yi(r, this, e)), this._$AV.push(d), a = i[++c];
      }
      o !== a?.index && (r = de.nextNode(), o++);
    }
    return de.currentNode = he, s;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class ye {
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
    e = $e(this, e, t), Ee(e) ? e === g || e == null || e === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : e !== this._$AH && e !== B && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Bi(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== g && Ee(this._$AH) ? this._$AA.nextSibling.data = e : this.T(he.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = ze.createElement(ri(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(t);
    else {
      const r = new Wi(s, this), o = r.u(this.options);
      r.p(t), this.T(o), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = Pt.get(e.strings);
    return t === void 0 && Pt.set(e.strings, t = new ze(e)), t;
  }
  k(e) {
    $t(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, s = 0;
    for (const r of e) s === t.length ? t.push(i = new ye(this.O(Ce()), this.O(Ce()), this, this.options)) : i = t[s], i._$AI(r), s++;
    s < t.length && (this._$AR(i && i._$AB.nextSibling, s), t.length = s);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = Tt(e).nextSibling;
      Tt(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Ge {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, s, r) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = e, this.name = t, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = g;
  }
  _$AI(e, t = this, i, s) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) e = $e(this, e, t, 0), o = !Ee(e) || e !== this._$AH && e !== B, o && (this._$AH = e);
    else {
      const c = e;
      let a, d;
      for (e = r[0], a = 0; a < r.length - 1; a++) d = $e(this, c[i + a], t, a), d === B && (d = this._$AH[a]), o ||= !Ee(d) || d !== this._$AH[a], d === g ? e = g : e !== g && (e += (d ?? "") + r[a + 1]), this._$AH[a] = d;
    }
    o && !s && this.j(e);
  }
  j(e) {
    e === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Zi extends Ge {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === g ? void 0 : e;
  }
}
class Gi extends Ge {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== g);
  }
}
class Ji extends Ge {
  constructor(e, t, i, s, r) {
    super(e, t, i, s, r), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = $e(this, e, t, 0) ?? g) === B) return;
    const i = this._$AH, s = e === g && i !== g || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== g && (i === g || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Yi {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    $e(this, e);
  }
}
const Ki = { I: ye }, Xi = bt.litHtmlPolyfillSupport;
Xi?.(ze, ye), (bt.litHtmlVersions ??= []).push("3.3.3");
const Qi = (n, e, t) => {
  const i = t?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const r = t?.renderBefore ?? null;
    i._$litPart$ = s = new ye(e.insertBefore(Ce(), r), r, void 0, t ?? {});
  }
  return s._$AI(n), s;
};
const vt = globalThis;
let be = class extends fe {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Qi(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return B;
  }
};
be._$litElement$ = !0, be.finalized = !0, vt.litElementHydrateSupport?.({ LitElement: be });
const en = vt.litElementPolyfillSupport;
en?.({ LitElement: be });
(vt.litElementVersions ??= []).push("4.2.2");
const oe = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, Je = (n) => (...e) => ({ _$litDirective$: n, values: e });
let Ye = class {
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
const ai = "important", tn = " !" + ai, Y = Je(class extends Ye {
  constructor(n) {
    if (super(n), n.type !== oe.ATTRIBUTE || n.name !== "style" || n.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const r = typeof s == "string" && s.endsWith(tn);
        i.includes("-") || r ? t.setProperty(i, r ? s.slice(0, -11) : s, r ? ai : "") : t[i] = s;
      }
    }
    return B;
  }
});
const { I: nn } = Ki, Lt = (n) => n, sn = (n) => n.strings === void 0, Ht = () => document.createComment(""), _e = (n, e, t) => {
  const i = n._$AA.parentNode, s = e === void 0 ? n._$AB : e._$AA;
  if (t === void 0) {
    const r = i.insertBefore(Ht(), s), o = i.insertBefore(Ht(), s);
    t = new nn(r, o, n, n.options);
  } else {
    const r = t._$AB.nextSibling, o = t._$AM, c = o !== n;
    if (c) {
      let a;
      t._$AQ?.(n), t._$AM = n, t._$AP !== void 0 && (a = n._$AU) !== o._$AU && t._$AP(a);
    }
    if (r !== s || c) {
      let a = t._$AA;
      for (; a !== r; ) {
        const d = Lt(a).nextSibling;
        Lt(i).insertBefore(a, s), a = d;
      }
    }
  }
  return t;
}, le = (n, e, t = n) => (n._$AI(e, t), n), on = {}, yt = (n, e = on) => n._$AH = e, rn = (n) => n._$AH, Qe = (n) => {
  n._$AR(), n._$AA.remove();
};
const Me = Je(class extends Ye {
  constructor() {
    super(...arguments), this.key = g;
  }
  render(n, e) {
    return this.key = n, e;
  }
  update(n, [e, t]) {
    return e !== this.key && (yt(n), this.key = e), t;
  }
}), ke = {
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
function ci(n, e) {
  return n === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function De(n, e) {
  const i = `cozy-${n === "salon-rustique" ? "r5" : "r4"}-${n}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const s = document.querySelector("template#noctis-assets")?.content.getElementById(i)?.getAttribute("src");
    if (s?.startsWith("data:image/webp;base64,")) return s;
  }
  return new URL(i, import.meta.url).href;
}
function an(n, e = []) {
  return ke[n].flatMap((t, i) => e[i] ? [{
    entity: e[i],
    x: 50,
    y: 50,
    extent: 100,
    ...n === "salon-rustique" && i > 0 ? { layer: De(n, i) } : { dynamic: !0, color: n === "salon-rustique" ? "#ffad56" : "#ffac54", mask: De(n, i) }
  }] : []);
}
function Be(n, e = !1) {
  return typeof n == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(n) && !n.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(n));
}
function cn(n) {
  if (n !== void 0) {
    if (!Array.isArray(n) || n.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of n) {
      if (!U(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !Be(e.mask, !0) || e.layer !== void 0 && !Be(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const i = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && i === void 0) && (typeof i != "number" || !Number.isFinite(i) || (t === "extent" ? i < 1 || i > 200 : i < 0 || i > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function ln(n, e) {
  const t = n.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((o) => Number.isInteger(o) && o >= 0 && o <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((o) => Math.round(o * 255 / Math.max(...t))).join(",")})`;
  const i = n.hs_color;
  if (Array.isArray(i) && i.length === 2 && i.every(Number.isFinite) && i[1] >= 0 && i[1] <= 100) return `hsl(${i[0]},100%,${100 - i[1] / 2}%)`;
  const s = n.xy_color;
  if (Array.isArray(s) && s.length === 2 && s.every(Number.isFinite) && s[0] >= 0 && s[1] > 0 && s[0] + s[1] <= 1) {
    const [o, c] = s, a = 1 - o - c, d = [3.2406 * o - 1.5372 * c - 0.4986 * a, -0.9689 * o + 1.8758 * c + 0.0415 * a, 0.0557 * o - 0.204 * c + 1.057 * a], u = Math.max(...d);
    if (u > 0) return `rgb(${d.map((l) => Math.round(255 * Math.max(0, l / u) ** (1 / 2.2))).join(",")})`;
  }
  const r = n.color_temp_kelvin;
  if (typeof r == "number" && Number.isFinite(r) && r > 0) {
    const o = Math.max(0, Math.min(1, (r - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + o * 119)},${Math.round(52 + o * 203)})`;
  }
  return e;
}
function Ne(n, e) {
  const t = n.color ?? "#ffad56", i = { power: 0, color: t };
  if (e?.state !== "on") return i;
  const s = (n.intensity ?? 100) / 100;
  if (n.entity.startsWith("binary_sensor.")) return { power: s, color: t };
  const r = e.attributes, o = Array.isArray(r.supported_color_modes) ? r.supported_color_modes : [r.color_mode], c = o.some((l) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(l)), a = r.brightness, d = c && typeof a == "number" && Number.isFinite(a) ? Math.max(0, Math.min(255, a)) / 255 : 1, u = o.some((l) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(l));
  return { power: s * d, color: n.dynamic && u ? ln(r, t) : t };
}
function dn(n, e) {
  const t = new Set(n.map((a) => a.entity)), i = e?.connected === !1 ? void 0 : e?.states, s = (a) => {
    const d = O(i, a)?.attributes.entity_id;
    return Array.isArray(d) ? d.filter((u) => typeof u == "string") : [];
  }, r = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  function c(a) {
    const d = r.get(a);
    if (d) return d;
    const u = [a], l = new Set(u), h = /* @__PURE__ */ new Set();
    for (; u.length; ) {
      const p = u.pop(), b = s(p);
      b.length || h.add(p);
      for (const v of b)
        l.has(v) || (l.add(v), u.push(v));
    }
    l.delete(a);
    const f = { seen: l, leaves: h };
    return r.set(a, f), f;
  }
  return n.map((a) => {
    const d = O(i, a.entity);
    if (d?.state !== "on" || !s(a.entity).length) return Ne(a, d);
    const { seen: u, leaves: l } = c(a.entity), h = new Set(l);
    for (const p of u)
      if (t.has(p))
        for (const b of c(p).leaves) h.delete(b);
    for (const p of h)
      o.has(p) ? h.delete(p) : o.add(p);
    if (h.size === l.size) return Ne(a, d);
    let f = Ne(a);
    for (const p of h) {
      const b = Ne(a, O(i, p));
      b.power > f.power && (f = b);
    }
    return f;
  });
}
function _(n, e, t, i, s, r = 3) {
  return `<rect x="${n}" y="${e}" width="${t}" height="${i}" fill="${s}" rx="${r}"/>`;
}
const P = "#101426", Z = "url(#oak)", K = "url(#cloth)", ot = "url(#sky)", Ve = (n) => _(n, 312, 10, 82, P), jt = Ve(352) + Ve(676) + _(335, 299, 369, 17, Z), Ut = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', Dt = (n) => _(n, 253, 77, 60, K, 14), me = (n) => Ve(n + 5) + Ve(n + 86) + _(n, 259, 100, 79, K, 22), un = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + _(128, 306, 74, 87, Z, 21), hn = _(385, 0, 3, 104, P) + _(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${P}"/>`, et = Array.from({ length: 5 }, (n, e) => _(300 + e * 58, 130, 56, 160, K)).join(""), Pe = (n, e) => `<circle cx="${n}" cy="${e}" r="43" fill="${P}" stroke="#637189" stroke-width="8"/>`, pn = [0, 1, 2].map((n) => _(280 + n * 47, 22 + n * 41, 360 - n * 94, 376 - n * 74, Z) + _(290 + n * 47, 32 + n * 41, 340 - n * 94, 366 - n * 74, P)).join(""), Ae = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", _(302, 228, 400, 149, K, 34) + Dt(343) + Dt(580) + _(282, 293, 445, 83, P, 24) + _(329, 309, 351, 35, K, 13) + _(449, 363, 83, 55, P) + _(382, 355, 214, 15, Z, 8)],
  cuisine: ["Cuisine", et + _(276, 54, 347, 127, Z) + _(280, 181, 339, 4, "#ffcb81") + Ut + _(245, 274, 482, 112, Z) + _(230, 268, 510, 13, "#bdb7b7") + _(325, 293, 126, 87, P) + _(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", me(305) + me(588) + jt + me(394) + _(485, 239, 42, 60, Z, 20) + _(496, 224, 19, 25, Z)],
  chambre: ["Chambre", _(264, 188, 358, 183, Z, 34) + _(280, 235, 152, 74, "#e1c4ab", 24) + _(447, 235, 151, 74, "#bcaeae", 24) + _(245, 286, 479, 109, K, 27) + _(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", jt + _(511, 233, 19, 68, P) + _(411, 147, 222, 130, P, 9) + _(417, 153, 210, 115, ot) + me(379) + _(368, 227, 122, 98, K, 19)],
  bains: ["Salle de bains", et + Ut + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${K}"/>` + _(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", et + _(349, 203, 117, 139, "#c2cad4", 14) + _(389, 311, 98, 79, K, 10) + _(353, 283, 229, 77, "#a4adbf", 38) + _(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", _(288, 187, 403, 202, K) + _(271, 171, 437, 22, Z) + Pe(391, 300) + Pe(586, 300) + _(299, 201, 380, 22, P) + _(479, 111, 77, 60, K, 14)],
  garage: ["Garage", _(232, 56, 493, 335, P) + Array.from({ length: 6 }, (n, e) => _(240, 65 + e * 50, 478, 47, K)).join("") + Pe(357, 345) + Pe(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + _(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", _(311, 48, 203, 342, Z) + _(470, 211, 31, 8, "#f4c985") + _(536, 306, 159, 82, P) + _(523, 291, 184, 20, Z)],
  couloir: ["Couloir", pn + _(398, 125, 125, 195, ot) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", _(0, 247, 800, 9, P) + Array.from({ length: 10 }, (n, e) => _(20 + e * 80, 251, 5, 120, P)).join("") + me(290) + me(579) + _(470, 304, 10, 95, P) + _(409, 299, 134, 11, Z)]
}, Bt = /* @__PURE__ */ new Map();
function rt(n) {
  if (n === "cozy") return "/local/noctis/cozy.webp";
  const e = Bt.get(n);
  if (e) return e;
  const t = Array.from({ length: 18 }, (r, o) => _(o * 47, 154 + o * 73 % 107, 49, 225, "#303653") + _(o * 47 + 13, 184 + o * 73 % 107, 5, 10, "#f9c68a")).join(""), i = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${_(0, 0, 800, 450, ot)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${n === "terrasse" ? "" : _(-117, -240, 635, 611, "url(#wall)") + _(532, 0, 10, 375, P) + _(738, 0, 14, 375, P)}
    ${_(0, 368, 800, 83, P)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${un}${Ae[n][1]}${hn}</svg>`, s = `data:image/svg+xml,${encodeURIComponent(i)}`;
  return Bt.set(n, s), s;
}
function li(n, e = !1) {
  if (Be(n, e)) return !0;
  if (typeof n != "string" || !/^\/(?![\\/])|^https:\/\//i.test(n) || /[\s\\]/.test(n)) return !1;
  try {
    const t = new URL(n, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function mn(n) {
  if (n === void 0) return;
  if (!U(n) || n.scene !== void 0 && (typeof n.scene != "string" || !Object.hasOwn(Ae, n.scene) || n.url !== void 0) || n.url !== void 0 && !li(n.url, !0)) throw new Error("Image Noctis invalide.");
  if (n.cozy !== void 0 && (typeof n.cozy != "string" || !Object.hasOwn(ke, n.cozy) || n.url !== void 0 || n.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = n.cozy;
  if (n.sources !== void 0 && (!Array.isArray(n.sources) || n.sources.length > (e === "salon-rustique" ? 5 : 4) || n.sources.some((t, i) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${ci(e, i)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if (cn(n.zones), n.interactive !== void 0 && typeof n.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const i = n[t];
    if (i !== void 0 && (typeof i != "number" || !Number.isFinite(i) || (t === "zoom" ? i < 100 || i > 300 : i < 0 || i > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function Vt(n, e) {
  const t = n.cozy ? De(n.cozy) : n.scene ? rt(n.scene) : n.url;
  if (!t) return g;
  const i = n.x ?? 50, s = n.y ?? 50;
  return Me(t, m`<div class="scene" aria-hidden="true" style=${Y({
    "--veil": String((n.shade ?? (n.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${Y({
    left: `${i}%`,
    top: `${s}%`,
    transformOrigin: `${i}% ${s}%`,
    transform: `translate(${-i}%,${-s}%) scale(${(n.zoom ?? 100) / 100})`,
    opacity: String((n.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(r) => {
    const o = r.currentTarget, c = o.parentElement;
    o.naturalHeight && c && (c.style.setProperty("--ratio", String(o.naturalWidth / o.naturalHeight)), c.setAttribute("data-ready", ""));
  }}>
      ${n.zones?.map((r, o) => {
    const c = e[o], a = r.mask ?? r.layer, d = a ? `url("${a}")` : void 0;
    return m`<div class="emitter" data-kind=${r.layer ? "layer" : r.mask ? "mask" : "halo"}
          style=${Y({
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
const fn = ae`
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
`, je = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, at = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function D(n) {
  return n?.visible !== !1 && n?.mode !== "hidden";
}
function V(n) {
  return D(n) && n?.mode !== "console";
}
function di(n, e) {
  if (!U(n)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: i } = n;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(je, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (i !== void 0 && typeof i != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (n.visible !== void 0 && typeof n.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (n.content !== void 0 && (typeof n.content != "string" || !Object.hasOwn(at, n.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const ve = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, ui = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, hi = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, X = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, ne = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function te(n, e) {
  return typeof e == "string" && e.startsWith(`${n}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function gn(n) {
  const { lighting: e, climate: t } = n;
  for (const [i, s, r, o] of [
    [e, ui, X, "Éclairages"],
    [t, hi, ne, "Chauffage / climatisation"]
  ])
    if (i !== void 0) {
      if (!U(i) || ["enabled", ...i === e ? ["show_indicator"] : [], ...Object.keys(s)].some(
        (c) => i[c] !== void 0 && typeof i[c] != "boolean"
      )) throw new Error(`Réglages invalides : ${o}.`);
      if (i.readings !== void 0) {
        if (!U(i.readings)) throw new Error(`Réglages d’affichage invalides : ${o}.`);
        for (const [c, a] of Object.entries(i.readings)) {
          if (!Object.hasOwn(r, c)) throw new Error(`Information inconnue : ${c}.`);
          di(a, c);
        }
      }
    }
  if (U(e) && (e.global_entity !== void 0 && !te("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((i) => !te("light", i))))) throw new Error("Sélection d’éclairages invalide.");
  if (U(t) && (t.entity !== void 0 && !te("climate", t.entity) || t.modes !== void 0 && (!U(t.modes) || Object.entries(t.modes).some(
    ([i, s]) => !Object.hasOwn(ve, i) || typeof s != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const Te = "noctis-room-card", Ft = `custom:${Te}`, ct = "noctis-room-card-editor", Oe = [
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
], pi = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, mi = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, fi = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, gi = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, wt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
};
function Se(n) {
  const e = n.background;
  return n.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Fe(n) {
  return n.room_icon ?? (n.show_area_icon === !1 ? "none" : n.area_icon?.trim() ? "custom" : "area");
}
const lt = "auto", bn = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function qe(n, e) {
  return e.startsWith(`${n.domain}.`) || "coverClasses" in n && e.startsWith("cover.");
}
function bi(n) {
  if (!U(n) || n.type !== Ft)
    throw new Error(`Type de carte attendu : ${Ft}.`);
  for (const i of ["name", "area", "area_icon"])
    if (n[i] != null && typeof n[i] != "string")
      throw new Error(`Le champ ${i} doit être un texte.`);
  if (n.presentation !== void 0 && (typeof n.presentation != "string" || !Object.hasOwn(pi, n.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const i of ["show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...Oe.map(({ field: s }) => s)])
    if (n[i] !== void 0 && typeof n[i] != "boolean")
      throw new Error(`Le champ ${i} doit être un booléen.`);
  if (n.metrics !== void 0) {
    if (!U(n.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const i of Oe) {
      const s = n.metrics[i.key];
      if (s === void 0) continue;
      if (!U(s)) throw new Error(`Réglages invalides : ${i.label}.`);
      if (di(s, i.label), s.opening_icon !== void 0 && (i.key !== "doors" && i.key !== "windows" || typeof s.opening_icon != "string" || !Object.hasOwn(wt, s.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${i.label}.`);
      if (s.show_trend !== void 0 && (i.key !== "temperature" || typeof s.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${i.label}.`);
      if (_t(i) && s.precision !== void 0 && (typeof s.precision != "number" || !Number.isInteger(s.precision) || s.precision < 0 || s.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const r = s.entities;
      if (r !== void 0 && (!Array.isArray(r) || i.domain === "sensor" && r.length > 1 || r.some((o) => typeof o != "string" || !bn.test(o) || !qe(i, o))))
        throw new Error(`Sélection d’entités invalide : ${i.label}.`);
    }
  }
  if (gn(n), n.mode !== void 0 && n.mode !== "standard" && n.mode !== "immersive") throw new Error("Mode inconnu.");
  if (n.band !== void 0 && (typeof n.band != "string" || !Object.hasOwn(mi, n.band)))
    throw new Error("Bandeau inconnu.");
  if (n.room_icon !== void 0 && (typeof n.room_icon != "string" || !Object.hasOwn(fi, n.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (n.illumination !== void 0 && (typeof n.illumination != "string" || !Object.hasOwn(gi, n.illumination))) throw new Error("Style d’illumination inconnu.");
  if (n.illumination_intensity !== void 0 && (typeof n.illumination_intensity != "number" || !Number.isFinite(n.illumination_intensity) || n.illumination_intensity < 0 || n.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (mn(n.background), n.title_size !== void 0 && (typeof n.title_size != "number" || !Number.isFinite(n.title_size) || n.title_size < 14 || n.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const e = { ...n }, t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), n.name == null && delete e.name, n.area == null && delete e.area, n.area_icon == null && delete e.area_icon, e;
}
function _t(n) {
  return n.key === "temperature";
}
function $n(n) {
  return Oe.filter((e) => dt(n, e) && D(n.metrics?.[e.key]));
}
function Wt(n) {
  return (n?.metrics?.temperature?.show_trend ?? n?.show_temperature_trend) !== !1;
}
function dt(n, { key: e, field: t }) {
  return n[t] ?? (e !== "doors" && e !== "windows");
}
const Zt = (n, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (let s = e; s <= t; s++) i.set(n[s], s);
  return i;
}, ge = Je(class extends Ye {
  constructor(n) {
    if (super(n), n.type !== oe.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(n, e, t) {
    let i;
    t === void 0 ? t = e : e !== void 0 && (i = e);
    const s = [], r = [];
    let o = 0;
    for (const c of n) s[o] = i ? i(c, o) : o, r[o] = t(c, o), o++;
    return { values: r, keys: s };
  }
  render(n, e, t) {
    return this.dt(n, e, t).values;
  }
  update(n, [e, t, i]) {
    const s = rn(n), { values: r, keys: o } = this.dt(e, t, i);
    if (!Array.isArray(s)) return this.ut = o, r;
    const c = this.ut ??= [], a = [];
    let d, u, l = 0, h = s.length - 1, f = 0, p = r.length - 1;
    for (; l <= h && f <= p; ) if (s[l] === null) l++;
    else if (s[h] === null) h--;
    else if (c[l] === o[f]) a[f] = le(s[l], r[f]), l++, f++;
    else if (c[h] === o[p]) a[p] = le(s[h], r[p]), h--, p--;
    else if (c[l] === o[p]) a[p] = le(s[l], r[p]), _e(n, a[p + 1], s[l]), l++, p--;
    else if (c[h] === o[f]) a[f] = le(s[h], r[f]), _e(n, s[l], s[h]), h--, f++;
    else if (d === void 0 && (d = Zt(o, f, p), u = Zt(c, l, h)), d.has(c[l])) if (d.has(c[h])) {
      const b = u.get(o[f]), v = b !== void 0 ? s[b] : null;
      if (v === null) {
        const $ = _e(n, s[l]);
        le($, r[f]), a[f] = $;
      } else a[f] = le(v, r[f]), _e(n, s[l], v), s[b] = null;
      f++;
    } else Qe(s[h]), h--;
    else Qe(s[l]), l++;
    for (; f <= p; ) {
      const b = _e(n, a[p + 1]);
      le(b, r[f]), a[f++] = b;
    }
    for (; l <= h; ) {
      const b = s[l++];
      b !== null && Qe(b);
    }
    return this.ut = o, yt(n, a), B;
  }
});
function vn(n, e) {
  return m`
    <ha-card>
      <div class="viewport" role="group" aria-label=${n}>${e}</div>
    </ha-card>
  `;
}
const yn = ae`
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
`, $i = ae`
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
function vi(n) {
  return n >= 225 && n < 410;
}
function Gt(n, e, t, i) {
  const { width: s, height: r } = n, o = s >= 148 && r >= 100 && (e === "side" || e === "auto" && r > s * 1.35), c = i && (e === "overlay" || !o && r < 114), a = o ? Math.min(132, Math.floor(s * 0.36)) : s, d = Math.max(0, Math.min(5, Math.floor((Math.min(a, r) - 44) / 2))), u = Math.max(0, a - 2 * d), l = 47, h = o ? Math.floor((r - 2 * d + 3) / l) : Math.max(1, Math.min(2, Math.floor((r * (i ? 0.4 : 1) - 2 * d + 3) / l))), f = !o && !i && h > 1 && vi(s) && t.length >= 4, p = /* @__PURE__ */ new Map(), b = () => {
    const y = [[]];
    let A = u;
    for (const { key: C } of t) {
      const M = p.get(C);
      if (M === void 0) continue;
      const I = y.at(-1);
      (A < M || o && I.length || f && I[0] === "title") && (y.push([]), A = u), y.at(-1).push(C), A -= M + 3;
    }
    return y;
  }, v = [...t].sort((y, A) => y.priority - A.priority);
  for (const { key: y, minimum: A } of v)
    y !== "more" && A > u || (p.set(y, Math.min(A, u)), b().length > h && p.delete(y));
  const $ = b().length;
  for (const { key: y, width: A, alternatives: C } of v) {
    const M = p.get(y);
    if (M !== void 0) {
      for (const I of C ?? [A])
        if (!(I > u)) {
          if (p.set(y, I), b().length <= $) break;
          p.set(y, M);
        }
    }
  }
  const w = v.find((y) => y.fallback);
  !p.size && w && u > 0 && p.set(w.key, u);
  const S = p.size ? b() : [];
  if (!S.length) return { rows: S, widths: p, side: o, overlay: c, padding: d, size: 0 };
  const q = o ? a : Math.min(r, S.length * l - 3 + d * 2);
  return { rows: S, widths: p, side: o, overlay: c, padding: d, size: q };
}
const wn = ae`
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
  .band-row > * { box-sizing:border-box; min-width:0; overflow:clip; flex-shrink:0 }
  .band:not([data-immersive]) { background:transparent }
  .band button { height:min(44px,100cqh); gap:5px; background:transparent; user-select:none; touch-action:manipulation }
  .band button:not(:disabled):hover { background:color-mix(in srgb,currentColor 9%,transparent) }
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
    display:grid; grid-template-columns:24px minmax(0,1fr); justify-items:center; padding-inline:5px;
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
  .band .area { font-size:11px; line-height:13px }
  .band .metric-body, .measure-strip[data-band] .metric-body {
    padding:0 3px; font-size:14px; gap:3px; font-variant-numeric:tabular-nums;
  }
  .band .metric-body ha-icon { color:inherit }
  .band .metric-body { min-width:0; width:100% }
  .band button.metric { gap:0; padding-inline:0 }
  .band [data-variant="icon"] .metric-body { justify-content:center }
  .band .metric-body :is(.label,.value) { overflow:hidden; text-overflow:ellipsis }
  .band[data-immersive] .icon { color:#bcd8f7 }
  .band .metric { background:none }
  .band [data-metric=show_temperature] .value,
  .measure-strip[data-band] [data-probe-metric=show_temperature] .value { font-size:16px }
  .metric[data-metric=show_humidity] :is(.icon,.value) { color:var(--noctis-humidity,#9abecd) }
  :host([noctis-light-theme]) .metric { --noctis-humidity:#365d6d }
  .band[data-immersive] .metric { --noctis-humidity:#9abecd }
  .metric[data-opening=closed] ha-icon { color:var(--noctis-muted) }
  .metric[data-opening=open] ha-icon {
    color:color-mix(in srgb,#e8586e 68%,var(--noctis-text));
  }
  .metric[data-opening=unknown] ha-icon { color:color-mix(in srgb,#d9a966 68%,var(--noctis-text)) }
  .trend { display:grid; place-items:center; flex:0 0 14px; color:var(--noctis-muted) }
  .trend[data-trend=up] { color:color-mix(in srgb,#ee8241 72%,var(--noctis-text)) }
  .trend[data-trend=down] { color:color-mix(in srgb,#5394df 72%,var(--noctis-text)) }
  .band .trend ha-icon { --mdc-icon-size:14px; --ha-icon-display-size:14px }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .more[data-error] { color:var(--noctis-focus); font-size:16px; padding:0 }
  .room-summary { display:grid; margin-top:10px; gap:4px; overflow-wrap:anywhere }
  .room-summary button { width:100%; height:auto; min-height:44px; padding:6px 10px; justify-content:start; text-align:start }
  .room-summary button:disabled { background:none; opacity:1 }
`, H = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function _n({ width: n, height: e }, t, i, s, r) {
  const { padding: o, gap: c, titleHeight: a, areaHeight: d, metricHeight: u } = H, l = n - 2 * o, h = e - 2 * o, f = Math.max(0, Math.floor((h + c) / (u + c))), p = i === "vertical" || i === "manual", b = ($) => {
    const w = (l - ($ - 1) * c) / $, S = t.flatMap(({ widths: W }, x) => {
      const z = W.findIndex((E) => E <= w);
      return z < 0 ? [] : [{ index: x, variant: z }];
    }).slice(0, $ * f), q = Math.min($, Math.max(1, S.length)), y = Math.ceil(S.length / q);
    let A = h - y * u - Math.max(0, y - 1) * c;
    const C = a + (S.length ? c : 0), M = s && l >= 28 && A >= C;
    M && (A -= C);
    const I = d + (M || S.length ? c : 0), F = r && l >= 28 && A >= I;
    return {
      columns: q,
      visible: S,
      showTitle: M,
      showArea: F,
      degradation: S.reduce((W, { variant: x }) => W + x, 0)
    };
  };
  let v = b(1);
  for (let $ = 2; $ <= t.length; $++) {
    const w = b($), S = w.visible.length - v.visible.length, q = Number(w.showTitle) - Number(v.showTitle), y = (w.columns - v.columns) * (p ? -1 : 1), A = v.degradation - w.degradation;
    (S || q || (i === "auto" ? A || y : y || A) || Number(w.showArea) - Number(v.showArea)) > 0 && (v = w);
  }
  return v;
}
function ie(n, e = !1, t = "") {
  return m`
    ${n.icon ? m`
      <span class="icon">
        ${e ? g : m`
          <ha-icon .icon=${n.icon}></ha-icon>
          ${n.statusIcon ? m`<ha-icon class="status" .icon=${n.statusIcon}></ha-icon>` : g}
        `}
      </span>
    ` : g}
    ${n.label ? m`<span class="label">${n.label}${n.value ? t : ""}</span>` : g}
    ${n.value ? m`<bdi class="value">${n.value}</bdi>` : g}
  `;
}
function We(n, e, t, i = !1) {
  const s = t?.content ?? "text", r = t?.mode === "console" ? "full" : t?.mode ?? "auto", o = { icon: e.icon, statusIcon: e.statusIcon };
  if (!D(t)) return [];
  if (r === "symbol") return [{ kind: "icon", ...o }];
  if (r === "value")
    return tt(e, i);
  if (r === "icon" || s === "icon") {
    if (n.domain === "sensor") {
      const l = tt(e, i);
      return [...l.map((h) => ({ ...h, ...o })), ...l];
    }
    return [{ kind: "icon", ...o }];
  }
  const c = [], a = { kind: "full", label: n.label, value: e.value }, d = { kind: "compact", label: n.compactLabel, value: e.compactValue };
  s === "both" && r !== "compact" && c.push({ ...a, ...o }), r === "full" && c.push(a), s === "both" && c.push({ ...d, ...o }), r === "auto" && c.push(a), c.push(d);
  const u = tt(e, i);
  return s === "both" && n.domain === "sensor" && c.push(...u.map((l) => ({ ...l, ...o }))), c.push(...u), s === "both" && n.domain !== "sensor" && c.push({ kind: "icon", ...o }), c;
}
function tt(n, e) {
  const t = [{ kind: "value", value: n.value }];
  return (e || n.compactValue !== n.value) && t.push({ kind: "value", value: n.compactValue }), t;
}
function pe(n) {
  if (!U(n) || typeof n.state != "string")
    return;
  const e = n.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const Jt = /* @__PURE__ */ new WeakMap();
function yi(n, e) {
  const t = n?.entities;
  if (!t || !e || !O(n.areas, e)) return [];
  let i = Jt.get(t);
  if (!i || i.devices !== n.devices) {
    const s = /* @__PURE__ */ new Map();
    for (const r of Object.keys(t).sort()) {
      const o = t[r];
      if (!o || o.hidden || o.entity_category || !/^(sensor|binary_sensor|cover|light)\./.test(r)) continue;
      const c = o.area_id || O(n.devices, o.device_id)?.area_id;
      if (!c) continue;
      const a = s.get(c);
      a ? a.push(r) : s.set(c, [r]);
    }
    i = { devices: n.devices, ids: s }, Jt.set(t, i);
  }
  return i.ids.get(e) ?? [];
}
function xn(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of yi(n, e)) {
    if (i.startsWith("light.")) continue;
    const s = O(n?.states, i), r = s?.attributes.device_class;
    typeof r == "string" && r ? t.set(i, r) : pe(s) === void 0 && t.set(i, void 0);
  }
  return t;
}
function wi(n, e, t) {
  return qe(n, e) ? (e.startsWith("cover.") && "coverClasses" in n ? n.coverClasses : n.classes).some((s) => s === t) : !1;
}
function kn(n, e) {
  return Object.entries(n?.states ?? {}).flatMap(([t, i]) => {
    if (!i || !qe(e, t)) return [];
    const s = i.attributes.friendly_name;
    return [{
      id: t,
      label: typeof s == "string" && s !== t ? `${s} (${t})` : t,
      matching: wi(e, t, i.attributes.device_class)
    }];
  }).sort((t, i) => Number(i.matching) - Number(t.matching) || t.label.localeCompare(i.label));
}
function _i(n, e, t, i) {
  const s = new Intl.NumberFormat(n?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof i == "string" && i ? `${s} ${i}` : s;
}
function An(n, e, t) {
  const i = pe(e);
  if (!e || i === void 0 || !Number.isFinite(Number(i))) return;
  const s = e.attributes.unit_of_measurement;
  return t !== void 0 ? _i(n, Number(i), t, s) : n?.formatEntityState?.(e) || (typeof s == "string" && s ? `${i} ${s}` : i);
}
function Sn(n, e) {
  const t = pe(e);
  if (n.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function Cn(n, e, t, i, s, r) {
  const o = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, c = n?.connected !== !1, a = "preferred" in e ? i?.[e.preferred] : void 0, d = t?.entities ?? (a ? [a] : Array.from(s).filter(([v, $]) => $ === void 0 ? e.domain !== "sensor" && qe(e, v) : wi(e, v, $)).map(([v]) => v)), u = d.map((v) => O(n?.states, v)), l = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [v, $] of u.entries()) {
      const w = An(n, $, _t(e) ? t?.precision ?? 1 : void 0);
      if (w !== void 0)
        return r?.push(d[v]), c ? { value: w, compactValue: w, icon: l || e.icon, unavailable: !1 } : o;
    }
    return d.length && r?.push(d[0]), o;
  }
  const h = d.map((v, $) => Sn(v, u[$]));
  r?.push(...d);
  const f = h.includes(!0), p = t?.opening_icon ? wt[t.opening_icon] : void 0;
  if (!c || !f && (!h.length || h.includes(void 0))) {
    const v = p?.closed ?? l;
    return v ? { ...o, icon: v, statusIcon: o.icon } : o;
  }
  const b = f ? p?.open ?? e.icon : p?.closed ?? e.inactiveIcon;
  return {
    value: f ? e.active : e.inactive,
    compactValue: f ? e.compactActive : e.compactInactive,
    icon: p ? b : l || b,
    statusIcon: !p && l ? b : void 0,
    unavailable: !1,
    active: f
  };
}
const j = Je(class extends Ye {
  constructor(n) {
    if (super(n), n.type !== oe.PROPERTY && n.type !== oe.ATTRIBUTE && n.type !== oe.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!sn(n)) throw Error("`live` bindings can only contain a single expression");
  }
  render(n) {
    return n;
  }
  update(n, [e]) {
    if (e === B || e === g) return e;
    const t = n.element, i = n.name;
    if (n.type === oe.PROPERTY) {
      if (e === t[i]) return B;
    } else if (n.type === oe.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(i)) return B;
    } else if (n.type === oe.ATTRIBUTE && t.getAttribute(i) === e + "") return B;
    return yt(n), e;
  }
});
function ue(n, e, t, i, s = i, r) {
  if (!D(t)) return;
  const o = t?.icon?.trim(), c = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, a = {
    value: i,
    compactValue: s,
    icon: o || r || e.icon,
    statusIcon: o ? r : void 0,
    unavailable: i === "Indisponible"
  };
  a.unavailable && (a.icon = "mdi:help-circle-outline");
  const d = { ...t, content: t?.content ?? (o || e === ne.mode ? "both" : "text") }, [u] = We(c, a, d), [l] = !t?.mode || t.mode === "auto" ? We(c, a, { ...d, mode: "compact" }) : [u], h = e === ne.mode ? "mode" : e === ne.target_temperature ? "setpoint" : e === ne.current_temperature ? "equipment-temperature" : e === X.power ? "power" : e === X.brightness ? "brightness" : e === X.color_temperature ? "color-temperature" : void 0;
  n.readings.push({
    kind: h,
    inline: V(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${c.label} : ${i}`,
    normal: u,
    narrow: l,
    powerIcon: e === X.power && !o && !t?.content && (!t?.mode || t.mode === "auto") ? r : void 0
  });
}
const En = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], xt = ["hs", "xy", "rgb", "rgbw", "rgbww"], Le = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, zn = {
  off: ["mdi:power", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#38b98b"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water-percent", "#cc81bb"]
};
function xi(n) {
  return O(zn, n) ?? ["mdi:thermostat", "#94a3b8"];
}
function G(n) {
  return typeof n == "number" && Number.isFinite(n) ? n : void 0;
}
function ki(n) {
  return Array.isArray(n) ? n.filter((e) => typeof e == "string") : [];
}
function Ai(n, e, t, i, s, r) {
  const o = G(i), c = G(s);
  if (o === void 0 || c === void 0 || c < o) return;
  const a = G(t);
  return { type: "number", key: n, label: e, value: a !== void 0 && a >= o && a <= c ? a : void 0, min: o, max: c, step: r };
}
function ut(n) {
  return Array.isArray(n) && n.length === 3 && n.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? n : void 0;
}
function Yt(n) {
  return `#${n.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function Mn(n, e) {
  const t = String(n.attributes.color_mode), i = ut(e), s = ut(n.attributes.rgb_color);
  if (n.state !== "on" || !xt.includes(t) || !i || !s) return !1;
  const r = t === "hs" || t === "xy", o = (d) => r ? Math.max(...d) / 255 : 1, c = o(s), a = o(i);
  return c > 0 && a > 0 && s.every(
    (d, u) => Math.abs(d / c - i[u] / a) <= 2
  );
}
function Tn(n) {
  return n === "off" ? "Arrêt" : Object.hasOwn(ve, n) ? ve[n] : n;
}
function kt(n, e, t) {
  const i = t.global_entity, s = [...new Set(t.entities ?? yi(n, e))].filter((r) => r !== i && te("light", r)).map((r) => ({ id: r, global: !1 }));
  return te("light", i) && s.unshift({ id: i, global: !0 }), s;
}
function Si(n) {
  const e = ki(n?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => En.includes(t)),
      show_color: e.some((t) => xt.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function Ci(n) {
  const e = Array.isArray(n?.attributes.hvac_modes) ? ki(n.attributes.hvac_modes) : void 0, t = G(n?.attributes.supported_features), i = (s) => t === void 0 ? void 0 : !!(t & s);
  return {
    modes: e,
    single: i(Le.targetTemperature),
    range: i(Le.targetRange),
    on: i(Le.turnOn),
    off: i(Le.turnOff)
  };
}
function On(n, e, t) {
  const i = e.attributes, s = Si(e), r = e.state === "on", o = r ? "Allumé" : "Éteint", c = n.readings?.power;
  if (D(c) && (t.power = r ? "on" : "off"), t.compactIcon = c?.icon && V(c) ? c.icon : r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", r && n.show_indicator !== !1 && (t.indicator = "#ffc26e"), ue(
    t,
    X.power,
    c,
    o,
    o,
    r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), n.show_power !== !1) {
    const a = D(c) ? [r ? "off" : "on"] : ["on", "off"];
    for (const d of a)
      t.commands.push({
        key: d,
        label: d === "on" ? "Allumer" : "Éteindre",
        service: `turn_${d}`,
        confirmed: (u) => u.state === d
      });
  }
  if (s?.show_brightness) {
    const a = G(i.brightness), d = a === void 0 ? void 0 : Math.max(1, Math.round(a * 100 / 255));
    e.state === "on" && d !== void 0 && (V(n.readings?.brightness) && (t.compactValue = `${d}%`), ue(t, X.brightness, n.readings?.brightness, `${d} %`)), n.show_brightness !== !1 && t.commands.push({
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
        value: D(n.readings?.brightness) ? d : void 0
      }],
      confirmed: (u, l) => u.state === "on" && typeof l.brightness_pct == "number" && Math.abs((G(u.attributes.brightness) ?? -255) - l.brightness_pct * 255 / 100) <= 1
    });
  }
  if (s?.show_color) {
    const a = xt.includes(String(i.color_mode)) ? ut(i.rgb_color) : void 0;
    e.state === "on" && a && ue(t, X.color, n.readings?.color, Yt(a)), n.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: a && D(n.readings?.color) ? Yt(a) : void 0
      }],
      confirmed: (d, u) => Mn(d, u.rgb_color)
    });
  }
  if (s?.show_color_temperature) {
    const a = i.color_mode === "color_temp" ? G(i.color_temp_kelvin) : void 0, d = Ai(
      "color_temp_kelvin",
      "Température de couleur (K)",
      D(n.readings?.color_temperature) ? a : void 0,
      i.min_color_temp_kelvin,
      i.max_color_temp_kelvin,
      1
    );
    e.state === "on" && a !== void 0 && ue(t, X.color_temperature, n.readings?.color_temperature, `${a} K`), n.show_color_temperature !== !1 && d && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [d],
      confirmed: (u, l) => u.state === "on" && u.attributes.color_mode === "color_temp" && u.attributes.color_temp_kelvin === l.color_temp_kelvin
    });
  }
}
function qn(n, e, t, i, s) {
  const r = i.attributes, o = Ci(i), c = o.modes ?? [], a = o.range && (!o.single || i.state === "heat_cool"), d = o.single && i.state !== "heat_cool" && !a, u = typeof r.temperature_unit == "string" ? r.temperature_unit : n?.config?.unit_system?.temperature, l = (p) => {
    const b = G(r[p]);
    return b === void 0 ? "Indisponible" : _i(n, b, t, u);
  }, h = e.show_mode !== !1 && D(e.readings?.mode), f = e.show_target_temperature !== !1 && D(e.readings?.target_temperature);
  if (h) {
    const p = Tn(i.state), [b, v] = xi(i.state);
    s.mode = { key: i.state, label: p, color: v }, s.compactIcon = e.readings?.mode?.icon || b, ue(s, ne.mode, e.readings?.mode, p, p, b);
  }
  if (e.show_current_temperature !== !1 && ue(s, ne.current_temperature, e.readings?.current_temperature, l("current_temperature")), f && (a || d) && (V(e.readings?.target_temperature) && i.state !== "off" && !a && G(r.temperature) !== void 0 && (s.compactValue = l("temperature").replace(/\s/g, "")), V(e.readings?.target_temperature) && i.state !== "off" && a && G(r.target_temp_low) !== void 0 && G(r.target_temp_high) !== void 0 && (s.compactRange = [l("target_temp_low").replace(/\s/g, ""), l("target_temp_high").replace(/\s/g, "")]), ue(s, ne.target_temperature, e.readings?.target_temperature, a ? `${l("target_temp_low")} – ${l("target_temp_high")}` : l("temperature"))), e.show_turn_on !== !1 && (!h || i.state === "off") && o.on && s.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (p) => p.state !== "off"
  }), e.show_turn_off !== !1 && (o.off || c.includes("off"))) {
    const p = o.off;
    s.commands.push({
      key: "off",
      label: "Arrêt",
      service: p ? "turn_off" : "set_hvac_mode",
      data: p ? void 0 : { hvac_mode: "off" },
      pressed: h ? i.state === "off" : void 0,
      confirmed: (b) => b.state === "off"
    });
  }
  for (const [p, b] of Object.entries(ve))
    !c.includes(p) || e.modes?.[p] === !1 || s.commands.push({
      key: `mode_${p}`,
      label: b,
      service: "set_hvac_mode",
      data: { hvac_mode: p },
      pressed: h ? i.state === p : void 0,
      confirmed: (v) => v.state === p
    });
  if (e.show_setpoint !== !1 && (a || d)) {
    const p = G(r.target_temp_step), v = (a ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: $, label: w }) => Ai(
      $,
      u ? `${w} (${u})` : w,
      f ? r[$] : void 0,
      r.min_temp,
      r.max_temp,
      p !== void 0 && p > 0 ? p : "any"
    ));
    v.every(($) => $ !== void 0) && s.commands.push({
      key: a ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: v.map(($) => ({ ...$, unit: u })),
      mode: i.state,
      confirmed: ($, w) => $.state === i.state && v.every(({ key: S }) => Math.abs((G($.attributes[S]) ?? 1 / 0) - Number(w[S])) < 1e-6)
    });
  }
}
function ht(n, e, t = !1) {
  const i = [], s = (c, a, d = !1) => {
    const u = O(n?.states, a), l = n?.connected !== !1 && pe(u) !== void 0 && (c !== "light" || u?.state === "on" || u?.state === "off"), h = u?.attributes.friendly_name, f = typeof h == "string" && h.trim() ? h : a, p = {
      id: a,
      domain: c,
      label: d ? `Éclairage global : ${f}` : f,
      available: l,
      readings: [],
      commands: []
    };
    l && u && (c === "light" && e.lighting && On(e.lighting, u, p), c === "climate" && e.climate && qn(n, e.climate, e.metrics?.temperature?.precision ?? 1, u, p)), (!l || p.readings.length || p.commands.length || t && (d || c === "climate")) && i.push(p);
  }, { lighting: r, climate: o } = e;
  if (r && r.enabled !== !1 && Object.keys(X).some((c) => r[`show_${c}`] !== !1 || D(r.readings?.[c])))
    for (const { id: c, global: a } of kt(n, e.area, r)) s("light", c, a);
  return o && o.enabled !== !1 && te("climate", o.entity) && ([
    o.show_mode !== !1 && D(o.readings?.mode),
    o.show_current_temperature !== !1 && D(o.readings?.current_temperature),
    o.show_target_temperature !== !1 && D(o.readings?.target_temperature),
    o.show_setpoint,
    o.show_turn_on,
    o.show_turn_off
  ].some((a) => a !== !1) || Object.keys(ve).some((a) => o.modes?.[a] !== !1)) && s("climate", o.entity), i;
}
function Ei(n, e, t) {
  const i = { ...n.data };
  for (const s of n.fields ?? []) {
    const r = e.get(s.key);
    if (!r?.trim()) return;
    if (s.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(r) || r === "#000000") return;
      i[s.key] = [1, 3, 5].map((o) => Number.parseInt(r.slice(o, o + 2), 16));
    } else {
      const o = Number(r), c = s.step === "any" ? 0 : (o - s.min) / s.step, a = s.key === t && o === s.value;
      if (!Number.isFinite(o) || o < s.min || o > s.max || !a && Math.abs(c - Math.round(c)) > 1e-6) return;
      i[s.key] = o;
    }
  }
  if (!(typeof i.target_temp_low == "number" && typeof i.target_temp_high == "number" && i.target_temp_low > i.target_temp_high))
    return i;
}
function Kt(n, e) {
  if (n.key !== "temperature" && n.key !== "range" || n.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let i;
  for (const s of n.fields ?? []) {
    if (s.type !== "number" || s.value === void 0) return;
    let r = s.value;
    if (s.key === e.field) {
      if (r !== e.displayed) return;
      if (s.step === "any") r += e.direction * 0.5;
      else {
        const o = (r - s.min) / s.step, c = Math.round(o), a = Math.abs(o - c) <= 1e-6 ? c + e.direction : e.direction === 1 ? Math.ceil(o) : Math.floor(o);
        r = s.min + a * s.step;
      }
      r = Number(r.toFixed(8));
    } else i = s.key;
    t.set(s.key, String(r));
  }
  if (t.has(e.field)) return Ei(n, t, i);
}
const In = 12e3, Rn = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function it(n, e, t) {
  return !!(n?.callService && n.connected !== !1 && O(
    O(n.services, e),
    t
  ));
}
class Nn {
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
    for (const [t, i] of this.pending) {
      if (i.uncertain) continue;
      if (!e || e.connected === !1) {
        this.invalidate(t, i, "Connexion perdue. Résultat non confirmé.");
        continue;
      }
      const s = O(e.states, t);
      !s || pe(s) === void 0 || (i.command.mode !== void 0 && s.state !== i.command.mode ? this.invalidate(t, i, "Mode modifié. Consigne non confirmée.") : i.acknowledged && i.command.confirmed(s, i.data) && this.finish(t, i, "État confirmé."));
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
  async activate(e, t, i, s, r, o, c) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || o || !s || this.pending.has(t)) return;
    const a = r(), d = ht(a, s).find((v) => v.id === t), u = d?.commands.find((v) => v.key === i);
    if (!d || !u || u.pressed || !a?.callService || !it(a, d.domain, u.service)) return;
    const h = e.currentTarget.closest(".command")?.querySelectorAll("input") ?? [], f = c ? Kt(u, c) : Ei(u, new Map(Array.from(h, ({ name: v, value: $ }) => [v, $])));
    if (!f) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const p = O(a.states, t);
    if (p && u.confirmed(p, f)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const b = {
      command: u,
      data: f,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, b, "État non confirmé dans le délai prévu."), In)
    };
    this.pending.set(t, b), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await a.callService(d.domain, u.service, f, { entity_id: t }, !1), this.pending.get(t) !== b) return;
      b.acknowledged = !0, b.uncertain ? this.finish(t, b, b.uncertain) : this.updateStates(r());
    } catch (v) {
      const $ = U(v) && ["unauthorized", "forbidden", "permission_denied"].includes(String(v.code));
      this.finish(t, b, $ ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
  command(e, t, i, s, r) {
    const { id: o, label: c } = e, a = this.pending.has(o), d = (h) => s(h, o, t.key), u = `${t.label} — ${c}`;
    if (!t.fields) {
      const h = e.domain === "climate" && t.key !== "on" ? xi(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return m`
      <button class="command action" type="button" aria-label=${u} title=${u}
        style=${h ? `--mode-accent:${h[1]}` : g}
        aria-pressed=${t.pressed === void 0 ? g : String(t.pressed)}
        aria-disabled=${a || t.pressed ? "true" : g}
        ?disabled=${i} @click=${d}>
        <ha-icon aria-hidden="true" .icon=${h?.[0] ?? `mdi:${Rn[t.key] ?? "tune"}`}></ha-icon>
        ${r ? t.label : g}
      </button>`;
    }
    const l = t.fields[0];
    if (l.type === "color") return m`<div class="command swatches">
      ${r ? m`<strong>Couleur</strong>` : g}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${l.key} .value=${j(l.value ?? "#000000")}
          ?disabled=${i || a} @change=${d}>
      </label>
      ${r ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([h, f]) => m`<button type="button" aria-label=${f} title=${f}
          style=${`background:${h}`} ?disabled=${i || a} @click=${(p) => {
      const b = p.currentTarget.closest(".command").querySelector("input");
      b.value = h, d(p);
    }}></button>`) : g}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const h = `${o}:${t.key}:${r}`, f = this.gestures.has(h), p = () => {
        const $ = this.gestures.get(h);
        this.gestures.delete(h), $ === !1 && this.host.requestUpdate(), $ === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, b = t.key === "brightness" ? " %" : " K", v = l.value === void 0 ? "À régler" : `${l.value}${b}`;
      return m`<label class="command slider">
        ${r ? m`<strong>${l.label}</strong><span class="slider-value"
          .textContent=${f ? B : j(v)}></span>` : g}
        <input type="range" aria-label=${l.label} name=${l.key}
          min=${l.value === void 0 ? l.min - 1 : l.min} max=${l.max} step=${l.step}
          .value=${f ? B : j(String(l.value ?? l.min - 1))}
          aria-valuetext=${f ? B : l.value === void 0 ? j("À régler") : g}
          @pointerdown=${($) => {
        $.isTrusted && $.isPrimary && $.button === 0 && this.gestures.set(h, !1);
      }}
          @pointerup=${p} @lostpointercapture=${p}
          @pointercancel=${() => {
        p(), this.host.requestUpdate();
      }}
          @blur=${p}
          @input=${($) => {
        this.gestures.has(h) && this.gestures.set(h, !0);
        const w = $.currentTarget;
        w.valueAsNumber < l.min && (w.valueAsNumber = l.min), w.removeAttribute("aria-valuetext");
        const S = w.closest("label")?.querySelector(".slider-value");
        S && (S.textContent = `${w.value}${b}`);
      }}
          @keydown=${($) => {
        $.repeat && $.preventDefault();
      }}
          ?disabled=${i || a} @change=${($) => {
        p(), d($);
      }}>
      </label>`;
    }
    return t.fields.every((h) => h.type === "number" && h.value !== void 0) ? m`<div class="setpoints">${ge(t.fields, (h) => `${t.mode}:${h.key}`, (h) => {
      if (h.type !== "number" || h.value === void 0) return g;
      const f = h.value, p = h.key === "target_temp_low" ? "heat" : h.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = (v) => {
        const $ = { field: h.key, mode: t.mode, displayed: f, direction: v }, w = `${v > 0 ? "Augmenter" : "Diminuer"} la ${h.label.toLowerCase()} — ${c}`, S = a || !Kt(t, $);
        return m`<button type="button" aria-label=${w} title=${w} aria-disabled=${String(i || S)}
            @click=${(q) => {
          !i && !S && s(q, o, t.key, $);
        }}>
            ${v > 0 ? "+" : "−"}</button>`;
      };
      return m`<div class="setpoint" data-tone=${p}>
          ${r ? m`<strong>${h.label}</strong>` : g}
          <div class="stepper">${b(-1)}<b title=${h.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(f)}${r && h.unit ? ` ${h.unit}` : "°"}
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : m`<div class="command target">
      ${t.fields.map((h) => h.type === "number" ? m`
        <label>${r ? h.label : g}
          <input type="number" aria-label=${h.label} name=${h.key} .value=${String(h.value ?? "")}
            min=${h.min} max=${h.max} step=${h.step} ?disabled=${i || a}
            @keydown=${(f) => {
      f.key === "Enter" && d(f);
    }}>
        </label>` : g)}
      <button type="button" title=${u} aria-label=${u}
        ?disabled=${i || a} @click=${d}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, i, s, r, o, c, a, d, u = !0) {
    const l = Math.max(1, Math.floor((s + 4) / 328)), h = Math.max(1, Math.floor((r + 1) / 42)), f = l * h, p = e.slice(0, f);
    f > 1 && e.length > f && e.at(-1)?.domain === "climate" && (p[f - 1] = e[e.length - 1]);
    const b = (s + 4) / Math.max(1, Math.min(l, p.length)) - 4, v = e.find(({ id: y }) => y === this.selected) ?? e[0], $ = this.selected === "room" ? void 0 : v, w = (y, A) => {
      const { id: C, label: M, commands: I } = y, F = t ? "" : this.messages.get(C), W = M.startsWith("Éclairage global : ") ? "Éclairage" : M === o ? y.domain === "light" ? "Lumière" : "Climat" : M;
      let x = b - 130;
      const z = A ? I : [...I].sort((E, T) => +(T.key === "temperature") - +(E.key === "temperature")).filter(({ key: E }) => {
        if (E === "range" || E === "color_temperature") return !1;
        const T = E === "brightness" ? 90 : E === "temperature" ? 128 : 36;
        return x < T ? !1 : (x -= T, !0);
      });
      return m`<section class="equipment-item" aria-label=${M}
        style=${y.mode ? `--hvac:${y.mode.color}` : g}>
        ${A ? g : m`<div class="caption">
          ${u ? m`<strong title=${M}>${W}</strong>` : m`<button class="caption-link" type="button" aria-label=${`Détails — ${M}`} ?disabled=${t}
              @click=${(E) => this.details(C, E.currentTarget)}>${W}</button>`}
          ${y.available ? y.readings.filter((E) => E.inline).slice(0, 1).map(({ narrow: E, description: T, powerIcon: Q }) => m`
               <span ?data-power=${!!Q} ?data-hvac-reading=${!!y.mode}
                 title=${T} aria-label=${T}>${Q ? m`
                <ha-icon aria-hidden="true" .icon=${Q} ?data-lit=${Q === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${T}</span>` : ie(E)}</span>`) : "Indisponible"}
        </div>`}
        ${A ? this.sheet(y, z, i, t, c, d) : ge(z, ({ key: E }) => E, (E) => this.command(
        y,
        E,
        t || !it(i, y.domain, E.service),
        c,
        !1
      ))}
        <span role="status" class=${A ? "" : "sr-only"}>${F ?? ""}</span>
        ${A || !u || !y.available && e.length <= f ? g : S(y)}
      </section>`;
    }, S = (y) => m`
      <button type="button" class=${u ? "more" : "caption-link"} aria-label=${`Détails — ${y.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(y.id) ?? "Détails"}
         @click=${(A) => this.details(y.id, A.currentTarget)}>${e.length > f && y === p.at(-1) && b >= 134 && (t || !this.messages.has(y.id)) ? m`<b>+${e.length - f}</b>` : m`<ha-icon .icon=${t || !this.messages.has(y.id) ? u ? "mdi:dots-horizontal" : "mdi:tune" : this.pending.has(y.id) ? "mdi:clock-outline" : this.messages.get(y.id) === "État confirmé." ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon>`}</button>`, q = b < 134 || r < 38;
    return m`
      ${a ? g : m`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${q ? 1 : Math.min(l, p.length)}`}>
        ${q ? S(v) : ge(p, ({ id: y }) => y, (y) => w(y, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${i?.themes?.darkMode === !1} @close=${(y) => {
      if (y.currentTarget.open) return;
      this.selected = void 0;
      const A = this.trigger;
      this.trigger = void 0;
      const C = this.host.shadowRoot, M = this.host.ownerDocument.activeElement;
      if (A && C && (!A.isConnected || !C.activeElement && (M === this.host || M === this.host.ownerDocument.body))) {
        const I = A.dataset.bandFocus, F = I?.endsWith(":brightness") ? I.slice(0, -11) : I;
        (A.isConnected && !A.matches(":disabled") ? A : (F ? C.querySelector(`[data-band-focus="${CSS.escape(F)}"]:enabled`) : null) ?? C.querySelector(".band .more:enabled, .band .shortcut:enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? m`
          <header>
            <h3 tabindex="-1">${$?.domain === "climate" ? "Chauffage et climatisation" : $?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(y) => y.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !$ ? m`<select aria-label="Équipement" .value=${j($?.id ?? "room")} @change=${(y) => {
      this.selected = y.target.value, this.host.requestUpdate();
    }}>
              ${a ? m`<option value="room">Informations de la pièce</option>` : g}
              ${e.map(({ id: y, label: A }) => m`<option value=${y} ?selected=${$?.id === y}>${A}</option>`)}
            </select>` : $ ? m`<p class="sheet-device">${$.label}</p>` : g}
          ${$ ? ge([$], ({ id: y }) => y, (y) => w(y, !0)) : g}
          ${a && $ ? m`<details class="sheet-details"><summary>Informations de la pièce</summary>${a}</details>` : a}
        ` : g}
      </dialog>
    `;
  }
  sheet(e, t, i, s, r, o) {
    const c = e.domain === "climate", a = (p) => ge(p, (b) => b.key, (b) => this.command(e, b, s || !it(i, e.domain, b.service), r, !0)), d = ({ description: p, normal: b, kind: v, automatic: $ }) => m`
      <div class="equipment-reading" title=${v === "equipment-temperature" ? `Température interne (PAC) : ${b.value ?? ""}` : p}>
        ${v === "equipment-temperature" && $ ? m`<span>Température interne (PAC) <b>${b.value}</b></span>` : m`<span>${ie(b, !1, " :")}</span>`}
      </div>`, u = e.readings.find(({ kind: p }) => p === "mode"), l = e.readings.find(({ kind: p }) => p === "power"), h = e.readings.filter(({ kind: p, automatic: b, normal: v }) => c ? p === "equipment-temperature" || p === "setpoint" && (!t.some(($) => $.key === "temperature" || $.key === "range") || !b && (v.icon || v.label)) : p !== "power" && p !== "brightness" && !(b && p === "color-temperature" && t.some(($) => $.key === "color_temperature"))), f = e.readings.find(({ kind: p, automatic: b }) => p === "brightness" && (!b || !t.some((v) => v.key === "brightness")));
    return m`
      ${c && (o?.temperature || o?.humidity) ? m`<div class="sheet-ambient">
        ${o.temperature ? m`<span>Température ambiante</span><strong>${o.temperature}</strong>` : g}
        ${o.humidity ? m`<small>Humidité · ${o.humidity}</small>` : g}
      </div>` : g}
      ${e.available ? g : m`<p>Indisponible</p>`}
      ${u && e.mode ? u.automatic ? m`<p class="sheet-state"><span>Mode confirmé</span> <b>${e.mode.label}</b></p>` : d(u) : g}
      ${l && e.power ? l.automatic ? m`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : g} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : d(l) : g}
      ${f ? d(f) : g}
      ${t.some((p) => !p.fields) ? m`<div class=${c ? "mode-grid" : "light-actions"}>
        ${a(t.filter((p) => !p.fields))}
      </div>` : g}
      ${a(t.filter((p) => p.fields))}
      ${h.length ? m`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${h.map(d)}</details>` : g}
      ${e.available && !e.readings.length && !t.length ? m`<p>Aucune lecture ni commande affichée.</p>` : g}
    `;
  }
}
const Pn = ae`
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
`, At = 6e4, zi = 120 * At, Ln = 5 * At, pt = 5 * At, Xt = /* @__PURE__ */ new WeakMap();
function Hn(n) {
  let e = Xt.get(n.session);
  e || (e = /* @__PURE__ */ new Map(), Xt.set(n.session, e));
  const t = Date.now(), i = e.get(n.id);
  if (i && i.expires > t) return i.entries;
  const s = Promise.resolve().then(async () => {
    const c = await n.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [n.id],
      start_time: new Date(t - zi).toISOString(),
      end_time: new Date(t).toISOString(),
      include_start_time_state: !1,
      minimal_response: !1,
      significant_changes_only: !1
    }), a = U(c) ? O(c, n.id) : void 0;
    return Array.isArray(a) ? a : [];
  }).catch(() => []), r = { expires: t + pt, entries: s };
  e.set(n.id, r);
  const o = e;
  return setTimeout(() => {
    o.get(n.id) === r && o.delete(n.id);
  }, pt), s;
}
function mt(n) {
  if (typeof n != "string" || !n.trim()) return;
  const e = Number(n);
  return Number.isFinite(e) ? e : void 0;
}
function jn(n, e, t, i) {
  let s, r = -1 / 0;
  for (const a of n) {
    if (!U(a) || typeof a.lu != "number" || !Number.isFinite(a.lu)) continue;
    const d = a.lu * 1e3;
    if (d < i - zi || d > i || d <= r) continue;
    const u = U(a.a) && a.a.unit_of_measurement === e ? mt(a.s) : void 0;
    (u === void 0 || d <= i - Ln) && (r = d, s = u);
  }
  if (s === void 0) return;
  const o = t - s, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(o) + 1e-8 < c ? "steady" : o > 0 ? "up" : "down";
}
class Un {
  source;
  timer;
  redraw;
  direction;
  constructor(e) {
    this.redraw = e;
  }
  sync(e, t) {
    const i = O(e?.states, t), s = i?.attributes.unit_of_measurement;
    if (!t || !e?.callWS || e.connected === !1 || typeof s != "string" || mt(pe(i)) === void 0) {
      this.reset();
      return;
    }
    const r = e.connection ?? e.callWS;
    if (this.source?.id !== t || this.source.unit !== s || this.source.session !== r)
      this.reset(), this.source = { id: t, unit: s, session: r, hass: e, history: [] }, this.refresh(this.source);
    else {
      const o = O(this.source.hass.states, t);
      this.source.hass = e, i !== o && this.updateDirection(this.source);
    }
  }
  reset() {
    this.source = void 0, clearTimeout(this.timer), this.publish(void 0);
  }
  async refresh(e) {
    e.history = await Hn(e), this.source === e && (this.timer = setTimeout(() => {
      this.refresh(e);
    }, pt), this.updateDirection(e));
  }
  updateDirection(e) {
    const t = O(e.hass.states, e.id), i = mt(pe(t));
    this.publish(i === void 0 ? void 0 : jn(e.history, e.unit, i, Date.now()));
  }
  publish(e) {
    e !== this.direction && (this.direction = e, this.redraw());
  }
}
const Mi = "#ffd8a4";
function Dn({ attributes: n }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: i, rgb_color: s } = n;
  if (e === "color_temp" || e === void 0) {
    const r = typeof t == "number" && t > 0 ? t : typeof i == "number" && i > 0 ? 1e6 / i : void 0;
    if (r && Number.isFinite(r)) {
      const o = Math.max(0, Math.min(1, (r - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * o)}, ${Math.round(169 + 61 * o)}, ${Math.round(96 + 159 * o)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(s) && s.length === 3 && s.every((r) => Number.isInteger(r) && r >= 0 && r <= 255) && s.some((r) => r > 0) ? `rgb(${s.join(", ")})` : Mi;
}
function Bn(n, e) {
  const t = /* @__PURE__ */ new Map(), i = n?.connected === !1 ? void 0 : n?.states, s = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  function o(l) {
    const h = O(i, l)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((f) => typeof f == "string" && f.startsWith("light.") && f !== l) : [];
  }
  function c(l, h) {
    if (!(l === h || r.has(l))) {
      r.add(l);
      for (const f of o(l)) c(f, h);
    }
  }
  function a(l) {
    if (s.has(l)) return;
    s.add(l);
    const h = O(i, l);
    if (!h) return;
    const f = o(l), p = f.filter((b) => ["on", "off"].includes(O(i, b)?.state ?? ""));
    if (p.length && (p.length === f.length || h.state !== "on")) p.forEach(a);
    else if (h.state === "on") {
      t.set(l, h);
      for (const b of f) c(b, l);
    }
  }
  e.forEach(a);
  let d = 0;
  const u = /* @__PURE__ */ new Set();
  for (const [l, h] of t) {
    if (r.has(l)) continue;
    const { brightness: f, color_mode: p, supported_color_modes: b } = h.attributes, $ = !(p === "onoff" || Array.isArray(b) && b.length === 1 && b[0] === "onoff") && typeof f == "number" && Number.isFinite(f) ? Math.max(0, Math.min(255, f)) / 255 : 0.75;
    d = Math.max(d, $), $ > 0 && u.add(Dn(h));
  }
  return { power: d, color: u.size === 1 ? [...u][0] : Mi };
}
const Vn = ae`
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
`, Qt = 184;
class Fn extends be {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Nn(this);
  temperatureTrend = new Un(() => this.requestUpdate());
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
    return document.createElement(ct);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: lt, show_doors: !0, show_windows: !0 };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.compact && this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = bi(e), this.bandWidths = [], this.shortcuts = ht(void 0, this.config).filter((r) => r.domain === "climate" || r.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const i = Se(this.config) === "immersive";
    this.compact = i || !!this.config.mode || !!this.config.band || !!this.config.room_icon || Object.values(this.config.metrics ?? {}).some((r) => r.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !i);
    const s = this.config.background;
    this.image = i ? s?.cozy ? { ...s, zones: an(s.cozy, s.sources) } : s?.interactive === !1 ? { ...s, zones: [] } : s : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const w = dn(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(w) && (this.lights = w, this.requestUpdate());
    }
    const i = e.lighting || e.climate ? ht(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(i) && (this.controls = i);
    const s = O(t?.areas, e.area), r = nt(t?.areas, e.area), o = e.name?.trim(), c = e.show_name === !1 ? void 0 : o || r || "Pièce", a = xn(t, e.area), d = Fe(e), u = Se(e) === "standard" && e.illumination && e.illumination !== "none", l = e.lighting || d === "light" || u ? kt(t, e.area, e.lighting ?? {}) : [], h = l[0]?.id, f = O(t?.states, h), p = f?.attributes.icon, b = d === "area" ? s?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : d === "custom" ? e.area_icon?.trim() : d === "light" ? typeof p == "string" && p.trim() ? p : O(t?.entities, h)?.icon || void 0 : void 0, v = {
      presentation: e.presentation ?? lt,
      title: c,
      area: e.show_area !== !1 && r !== c ? r : void 0,
      icon: b,
      iconEntity: d === "light" && !b ? f : void 0,
      hasLightIconSlot: d === "light" && !!h,
      iconOn: t?.connected !== !1 && e.lighting?.show_indicator !== !1 && (h && (l[0].global || d === "light") ? f?.state === "on" : l.some(({ id: w }) => O(t?.states, w)?.state === "on")),
      illumination: u ? Bn(t, l.map(({ id: w }) => w)) : void 0,
      metrics: $n(e).map((w) => {
        const S = e.metrics?.[w.key], q = [], y = Cn(t, w, S, s, a, q), A = this.compact && !S?.content && (!S?.mode || S.mode === "auto"), C = A ? {
          ...S,
          content: "icon",
          mode: w.key === "temperature" ? "value" : "auto"
        } : S;
        A && w.key === "humidity" && !S?.icon && !y.unavailable && (y.icon = "mdi:water-outline"), this.compact && w.key === "temperature" && (y.compactValue = y.value.replace(/\s+°/g, "°"));
        const M = w.key === "humidity", I = this.compact ? We(w, {
          ...y,
          icon: w.icon,
          statusIcon: void 0,
          value: w.domain === "sensor" ? M ? "100 %" : "−100,00 °C" : "Indisponible",
          compactValue: w.domain === "sensor" ? M ? "100%" : "99,9°C" : "Indisp."
        }, C, !0) : void 0;
        return {
          ids: q,
          field: w.field,
          description: `${w.label} : ${y.value}`,
          value: y.unavailable ? void 0 : y.value,
          opening: "coverClasses" in w ? y.unavailable ? "unknown" : y.active ? "open" : "closed" : void 0,
          console: S?.mode === "console",
          history: w.domain === "sensor" ? "history" : void 0,
          variants: We(w, y, C, this.compact),
          sizing: I
        };
      })
    };
    if (this.compact) {
      const w = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      v.metrics.sort((S, q) => w.indexOf(S.field) - w.indexOf(q.field));
    }
    const $ = JSON.stringify(v);
    $ !== this.signature && (this.signature = $, this.compact || (this.measuredLayout = void 0), this.room = v);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : Qt / 50;
  }
  connectedCallback() {
    super.connectedCallback(), this.observeViewport();
  }
  disconnectedCallback() {
    this.pressed = void 0, this.cancelHold(), this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.measuredLayout = void 0, this.equipmentHeight = void 0, this.temperatureTrend.reset(), super.disconnectedCallback();
  }
  firstUpdated() {
    this.observeViewport();
  }
  willUpdate() {
    this.focusedBandItem = this.shadowRoot?.activeElement?.dataset.bandFocus;
  }
  updated(e) {
    this.syncTrend(), this.toggleAttribute("noctis-narrow", this.hasAttribute("noctis-compact") && vi(this.viewportSize?.width ?? 0) && !!this.room?.metrics.some((t) => t.ids.length) && this.config?.band !== "side"), (e.has("room") || e.has("controls") || e.has("config")) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band .more"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = Wt(e) && V(e?.metrics?.temperature) && this.isConnected && !this.inEditor() ? this.room?.metrics.find((i) => i.field === "show_temperature")?.ids[0] : void 0;
    this.temperatureTrend.sync(this.homeAssistant, t);
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const i = new ResizeObserver((s) => {
      if (this.observer === i) {
        for (const { target: r, contentRect: { width: o, height: c } } of s)
          r === e && ((o !== this.viewportSize?.width || c !== this.viewportSize.height) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: o, height: c });
        this.measureLayout();
      }
    });
    this.observer = i, i.observe(e), i.observe(t);
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: i, area: s } = this.room, r = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let o = 0;
    const c = e.map(({ variants: w }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: w.map(() => r[o++].offsetWidth + 1)
    }));
    if (this.compact) {
      const w = c.map((S) => S.widths.map((q) => Math.max(44, q)));
      JSON.stringify(this.bandWidths) !== JSON.stringify(w) && (this.bandWidths = w, this.requestUpdate());
      return;
    }
    const { width: a, height: d } = this.viewportSize, u = d - 2 * H.padding, l = this.controls?.length ?? 0, h = (i ? H.titleHeight + H.gap : 0) + (e.length ? H.metricHeight + H.gap : 0), f = Math.max(1, Math.floor((u - h + 1) / 42)), p = Math.max(1, Math.floor((a - 4) / 328)), b = l && a > 0 && d > 0 ? Math.min(d, Math.max(1, Math.min(
      u,
      a < 142 ? 40 : Math.min(f, Math.ceil(l / p)) * 42 - 1
    ))) : 0, v = d - (b ? b + H.gap : 0);
    this.equipmentHeight !== b && (this.equipmentHeight = b);
    const $ = _n({ width: a, height: v }, c, t, !!i, !!s);
    JSON.stringify(this.measuredLayout) !== JSON.stringify($) && (this.measuredLayout = $);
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
  shortcut(e, t, i, s = !0) {
    const { id: r, domain: o, commands: c, label: a, compactIcon: d, indicator: u, compactValue: l, compactRange: h, power: f } = e, p = c.filter((k) => k.key === "on" || k.key === "off"), b = s && o === "light" && p.length > 0, v = (k) => {
      this.inEditor() || this.panel.details(r, k);
    }, { pending: $, message: w } = this.panel.feedback(r), S = b ? p.length === 1 ? p[0].label : "Marche / arrêt" : "Détails", q = b ? O(this.homeAssistant?.states, r)?.state : void 0, y = `${S}:${q ?? ""}`, A = e.readings.filter((k) => k.inline), C = A.find((k) => k.kind === "mode"), M = A.find((k) => k.kind === "setpoint"), I = C ? e.mode : void 0, F = A.some((k) => k.kind === "power") && f ? f === "on" ? "Allumé" : "Éteint" : void 0, W = l ?? h?.join(" – "), x = [`${S} — ${i?.title ?? a}`, I?.label ?? F, W].filter(Boolean).join(" · "), z = e.available ? o === "climate" && !C ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", E = t && M?.automatic ? h : void 0, T = C && !C.automatic ? t ? C.normal : C.narrow : void 0, Q = o === "light" || !T && (!t || !M || !!C), J = (k, R) => {
      const L = k.getBoundingClientRect();
      return R.clientX >= L.left && R.clientX < L.right && R.clientY >= L.top && R.clientY < L.bottom;
    }, Ie = m`<button class="shortcut" type="button" data-domain=${o} data-band-focus=${r}
      style=${Y({ "--lamp": i ? "var(--noctis-room-lit, #ffc26e)" : u, "--hvac": I?.color })}
      ?data-on=${i ? i.on : !!u}
      data-hvac-mode=${I?.key ?? g}
      ?data-setpoint-slot=${t && o === "climate" && !T && (C || !e.available) && !(E && C?.automatic)}
      data-light-state=${f ?? g}
      title=${w ?? x}
      aria-label=${x} aria-busy=${String($)} ?disabled=${this.inEditor()}
      @pointerdown=${(k) => {
      if (this.cancelHold(), this.cancelTap = !k.isPrimary || k.button !== 0, this.pressed = k.isTrusted && !this.cancelTap ? { target: k.currentTarget, action: y } : void 0, this.cancelTap || !k.isTrusted || !b) return;
      const R = k.currentTarget;
      R.setPointerCapture(k.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), R.isConnected && J(R, k) && v(R);
      }, 500);
    }}
      @pointermove=${(k) => {
      this.hold && !J(k.currentTarget, k) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${(k) => {
      J(k.currentTarget, k) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${(k) => {
      this.cancelTap && k.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${(k) => k.preventDefault()}
      @keydown=${(k) => {
      (k.key === "ArrowDown" || k.key === "ContextMenu") && (k.preventDefault(), v(k.currentTarget)), k.repeat && k.preventDefault();
    }}
      @click=${(k) => {
      k.stopPropagation();
      const R = this.pressed?.target === k.currentTarget && this.pressed?.action === y;
      if (this.pressed = void 0, !k.isTrusted || k.detail && (this.cancelTap || !R) || this.inEditor()) return;
      if (!b) return v(k.currentTarget);
      const L = O(this.homeAssistant?.states, r)?.state;
      L !== "on" && L !== "off" || this.panel.activate(
        k,
        r,
        L === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${i ? i.icon : Q && !(E && C?.automatic) ? m`<ha-icon aria-hidden="true"
          .icon=${$ ? "mdi:clock-outline" : z}></ha-icon>` : g}
        ${T ? ie(T, !1, " :") : g}
        ${t && C?.automatic && I?.key === "off" ? m`<span>${I.label}</span>` : g}
        ${E ? m`<span class="band-dual" aria-hidden="true">${E.map((k, R) => m`
          <span data-tone=${R === 0 ? "heat" : "cool"}>
            ${C?.automatic && I?.key === "heat_cool" ? m`<ha-icon .icon=${R === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : g}${k}
          </span>`)}</span>` : t && M && W ? M.automatic ? m`<span>${W}</span>` : ie(M.normal, !1, " :") : g}
        ${t && o === "climate" ? A.filter((k) => k.kind === "equipment-temperature" && !k.automatic).map((k) => ie(k.normal, !1, " :")) : g}
    </button>`;
    return Me(r, o === "light" ? m`<div class="light-shortcuts" ?data-room-identity=${!!i}
       ?data-identity-icon=${i && i.icon !== g}>
       ${Ie}
       ${i?.contents}
       ${t && !i ? this.lightReadingShortcut(e) : g}
    </div>` : Ie);
  }
  lightReadingShortcut(e) {
    const { id: t, label: i, compactValue: s, power: r } = e, o = e.readings.filter((l) => l.inline), c = o.some((l) => l.kind === "brightness"), a = o.filter((l) => l.kind === "brightness" || !l.automatic || l.kind === "power" && !c), d = !e.available && (V(this.config?.lighting?.readings?.power) || V(this.config?.lighting?.readings?.brightness)), u = r === "on" ? "Allumé" : r === "off" ? "Éteint" : void 0;
    return a.length || d ? m`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + i, u, s].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(l) => {
      this.inEditor() || this.panel.details(t, l.currentTarget);
    }}>${a.map((l) => l.automatic ? l.kind === "brightness" ? s : u : ie(l.normal, !1, " :"))}${d ? "Indisp." : g}</button>` : g;
  }
  renderBand(e, t, i) {
    const s = this.controls ?? [], r = this.shortcuts.map((x) => s.find((z) => z.id === x.id) ?? x), o = t.show_more === !1 && !r.some((x) => x.domain === "light") ? s.find((x) => x.domain === "light") : void 0;
    o && r.unshift(o);
    const c = [...s, ...r.filter((x) => !s.includes(x))], a = r.find((x) => x.domain === "light"), d = this.inEditor(), u = [], l = e.icon ? m`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? m`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? m`<span class="area-icon" aria-hidden="true"></span>` : g, h = !!t.room_icon || Fe(t) === "none", f = !e.icon && !e.iconEntity, p = !e.title && !e.area && a && h && f ? e.hasLightIconSlot ? "Éclairage" : a.label : void 0, b = [e.title, e.area].filter(Boolean).join(" · ") || p || (t.room_icon && l !== g ? a?.label || "Pièce" : ""), v = V(t.lighting?.readings?.power), $ = V(t.lighting?.readings?.brightness) || v || Object.values(t.lighting?.readings ?? {}).some((x) => V(x) && (x.content || x.mode && x.mode !== "auto")), w = i.width < 225 ? 58 : l !== g ? 84 : 62;
    b && u.push({
      key: "title",
      minimum: w,
      width: w,
      priority: 1,
      fallback: !!a,
      render: () => {
        const x = m`<div class="identity" ?data-icon-pending=${p && e.hasLightIconSlot}
        title=${b} style=${Y({
          "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
        })}>
        ${e.title ? m`<h2>${e.title}</h2>` : g}
        ${e.area ? m`<div class="area">${e.area}</div>` : g}
        ${p ? m`<span>${p}</span>` : g}
      </div>`;
        return a ? this.shortcut(
          a,
          !1,
          { contents: x, icon: l, on: e.iconOn, title: b },
          !o
        ) : m`<div class="static-identity" ?data-on=${e.iconOn}>
          ${l}
          ${x}
        </div>`;
      }
    });
    for (const [x, z] of e.metrics.entries()) {
      const { ids: E, description: T, variants: Q, field: J, history: Ie } = z;
      if (z.console || !this.bandWidths[x] || !E.length && !z.value) continue;
      const k = J === "show_temperature" && Wt(t) && i.width >= 225, R = this.bandWidths[x].map((Re) => Re + (k ? 14 : 0)), L = k ? this.temperatureTrend.direction : void 0, Ti = L === "up" ? "arrow-up" : L === "down" ? "arrow-down" : "arrow-right", St = L === "up" ? "en hausse" : L === "down" ? "en baisse" : "stable";
      u.push({
        key: J,
        minimum: Math.min(...R),
        width: R[0],
        alternatives: R,
        priority: J === "show_temperature" ? 2 : J === "show_humidity" ? 4 : J === "show_presence" ? 6 : 5,
        render: () => {
          const Re = Q[R.findIndex((Ke) => Ke <= A.widths.get(J))];
          return m`
         <button type="button" data-metric=${J} data-band-focus=${J} class="metric" data-opening=${z.opening ?? g}
           title=${L ? `${T} · Tendance ${St}` : T}
          data-variant=${Re.kind}
           aria-label=${L ? `${T} · Tendance ${St}` : T} ?disabled=${d || !E.length}
           @click=${(Ke) => E.length === 1 ? this.moreInfo(E[0], Ie) : this.panel.details("room", Ke.currentTarget)}>
           <span class="metric-body" aria-hidden="true">${ie(Re)}</span>
           ${k ? m`<span class="trend" data-trend=${L ?? g} aria-hidden="true">
             ${L ? m`<ha-icon .icon=${`mdi:${Ti}`}></ha-icon>` : g}
           </span>` : g}
        </button>`;
        }
      });
    }
    for (const x of r) {
      if (x === a && b) continue;
      const z = x.domain === "light" ? $ : t.climate?.show_target_temperature !== !1 && V(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && V(t.climate.readings.current_temperature), E = x.domain === "climate" && x.readings.some((T) => T.inline && !T.automatic);
      u.push({
        key: x.domain,
        minimum: 44,
        width: z ? 106 : 44,
        priority: x === a ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !0,
        render: (T) => this.shortcut(x, T && z || E, void 0, x !== o)
      });
    }
    if (b && a && $) {
      const x = Object.values(t.lighting?.readings ?? {}).some((z) => V(z) && (z.content || z.mode && z.mode !== "auto")) ? 106 : 62;
      u.push({
        key: "light-reading",
        minimum: x,
        width: x,
        priority: 7,
        render: () => m`${this.lightReadingShortcut(a)}`
      });
    }
    const S = e.metrics.some((x) => x.console);
    if (!u.length && !c.length && !S)
      return this.image ? m`<div class="art">${Vt(this.image, this.lights)}</div>` : g;
    const q = a && !d ? this.panel.feedback(a.id).message : void 0, y = q && !/^(État confirmé|En attente|État déjà)/.test(q);
    t.show_more !== !1 && u.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => m`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
        title=${q ?? "Détails"} ?disabled=${d} ?data-error=${y}
         @click=${(x) => this.panel.details(c[0]?.id ?? "room", x.currentTarget)}>${y ? "!" : "…"}</button>` });
    let A = Gt(i, t.band, u, !!this.image);
    t.show_more === !1 && S && !r.some((x) => A.widths.has(x === a && b ? "title" : x.domain)) && (u.push({ key: "console", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => m`
        <button type="button" class="console-access" data-band-focus="console" aria-label="Ouvrir la console de la pièce"
          aria-haspopup="dialog" ?disabled=${d}
          @click=${(x) => this.panel.details("room", x.currentTarget)}>
          <ha-icon aria-hidden="true" .icon=${"mdi:information-outline"}></ha-icon>
        </button>` }), A = Gt(i, t.band, u, !!this.image));
    const { side: C, overlay: M, padding: I, size: F } = A, W = m`<div class="room-summary">
      ${b ? m`<strong>${b}</strong>` : g}
       ${e.metrics.map(({ description: x, ids: z, history: E }) => m`
        ${z.length === 1 ? g : m`<span>${x}</span>`}
        ${z.map((T) => Me(T, m`
           <button type="button" ?disabled=${d} @click=${() => this.moreInfo(T, E)}>
            ${z.length === 1 ? x : T}
          </button>`))}`)}
    </div>`;
    return m`
      ${this.image ? m`<div class="art" style=${Y({
      bottom: !C && !M ? `${F}px` : void 0,
      right: C ? `${F}px` : void 0
    })}>${Vt(this.image, this.lights)}</div>` : g}
       ${A.rows.length ? m`<div class="band" ?data-side=${C} ?data-overlay=${M} ?data-immersive=${!!this.image}
        style=${Y({
      width: C ? `${F}px` : void 0,
      height: C ? void 0 : `${F}px`,
      padding: `${I}px`
    })}>
        ${A.rows.map((x) => m`<div class="band-row">${ge(x, (z) => z, (z) => {
      const E = u.find((Q) => Q.key === z), T = A.widths.get(z);
      return m`<div class="cell" style=${Y({ width: `${T}px`, flexGrow: z === "title" ? "1" : "0" })}>
            ${E.render(T === E.width)}
          </div>`;
    })}</div>`)}
        <span class="sr-only" role="status">${q}</span>
       </div>` : g}
      ${this.panel.render(
      c,
      d,
      this.homeAssistant,
      i.width,
      i.height,
      e.title,
      (x, z, E, T) => {
        this.panel.activate(
          x,
          z,
          E,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          T
        );
      },
      W,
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
    const e = this.room, t = this.measuredLayout, i = this.equipmentHeight && this.controls?.length ? this.equipmentHeight : 0;
    return vn("Noctis Room Card", m`
      ${e?.illumination && this.config ? m`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${Y({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : g}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : g}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${e?.metrics.map(({ field: s, variants: r, sizing: o }) => (o ?? r).map((c) => m`
            <div class="metric-body" data-probe-metric=${s}>${ie(c, !0)}</div>
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? m`
        <div class="content" style=${Y({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": i ? `${i + H.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - i - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? m`<h2 title=${e.title ?? ""}>${e.title}</h2>` : g}
          ${t.showArea ? m`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : g}
          ${t.visible.length ? m`
            <ul class="metrics" role="list" style=${Y({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: s, variant: r }) => {
      const o = e.metrics[s], c = o.variants[r];
      return m`
                   <li class="metric" data-metric=${o.field} data-variant=${c.kind} data-opening=${o.opening ?? g}
                      title=${o.description}>
                     <div class="metric-body" aria-hidden="true">${ie(c)}
                       ${o.field === "show_temperature" && this.temperatureTrend.direction ? m`
                           <ha-icon aria-hidden="true" .icon=${this.temperatureTrend.direction === "up" ? "mdi:arrow-up" : this.temperatureTrend.direction === "down" ? "mdi:arrow-down" : "mdi:arrow-right"}
                             class="trend" data-trend=${this.temperatureTrend.direction}></ha-icon>` : g}
                     </div>
                    <span class="sr-only">${o.description}</span>
                  </li>`;
    })}
            </ul>
          ` : g}
        </div>
      ` : g}
      ${!this.compact && i && this.controls ? m`
        <div class="equipment-slot" style=${Y({ "--equipment-height": `${i}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * H.padding,
      i,
      e?.title,
      (s, r, o, c) => {
        this.panel.activate(s, r, o, this.config, () => this.homeAssistant, this.inEditor(), c);
      },
      void 0,
      this.ambient(),
      this.config?.show_more
    )}
        </div>
      ` : g}
    `);
  }
  static styles = [$i, yn, fn, Pn, ae`
    :host {
      --noctis-intrinsic-height: ${ee(Qt)}px;
    }
    :host([noctis-compact]) { --noctis-intrinsic-height:64px }
    :host([noctis-narrow]) { --noctis-intrinsic-height:104px }

    .content {
      position: relative;
      display: grid;
      align-content: center;
      gap: ${ee(H.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${ee(H.padding)}px;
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
      inset-inline: min(${ee(H.padding)}px, 10cqw);
      inset-block-end: min(${ee(H.padding)}px, 10cqh);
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
      line-height: ${ee(H.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${ee(H.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${ee(H.gap)}px;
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
      block-size: ${ee(H.metricHeight)}px;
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
  `, wn, Vn];
}
function se(n) {
  return Object.entries(n).map(([e, t]) => m`<option value=${e}>${t}</option>`);
}
function N(n) {
  return n.currentTarget.value;
}
class Wn extends be {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  setConfig(e) {
    this.config = bi(e);
  }
  connectedCallback() {
    super.connectedCallback(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  updated() {
    for (const e of this.renderRoot.querySelectorAll("select[data-value]"))
      e.value = e.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Oi(this, e);
  }
  selector(e, t, i, s, r) {
    return this.hass && customElements.get("ha-selector") ? m`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${i} .label=${e} .required=${!1}
        @value-changed=${(o) => {
      o.stopPropagation(), s(o.detail.value);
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
    const s = { ...this.config.metrics }, r = { ...s[e] };
    i === void 0 ? Reflect.deleteProperty(r, t) : r[t] = i, Object.keys(r).length ? s[e] = r : delete s[e];
    const o = { ...this.config, metrics: s };
    Object.keys(s).length || delete o.metrics, this.changeConfig(o);
  }
  renderEntitySelection(e, t) {
    const i = e.domain === "binary_sensor";
    return this.selector(i ? "Entités" : "Entité", {
      entity: { multiple: i, filter: [{ domain: "coverClasses" in e ? ["binary_sensor", "cover"] : [e.domain] }] }
    }, i ? t : t[0], (s) => {
      const r = Array.isArray(s) ? s : [s];
      this.changeMetric(e.key, "entities", r.filter(
        (o) => typeof o == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(o) && qe(e, o)
      ).slice(0, i ? r.length : 1));
    }, () => this.fallbackMetricEntities(e, t, i));
  }
  fallbackMetricEntities(e, t, i) {
    const s = kn(this.hass, e), r = (c) => s.find((a) => a.id === c)?.label ?? `${c} (absente)`, o = s.filter(({ id: c }) => !i || !t.includes(c));
    return m`
      ${i && t.length ? m`
        <ul class="selected">
          ${t.map((c) => m`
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
      const a = N(c);
      (!i || a) && this.changeMetric(e.key, "entities", i ? [...t, a] : a ? [a] : []);
    }}>
          <option value="" ?disabled=${i}>${i ? "Choisir une entité" : "Aucune entité"}</option>
          ${!i && t[0] && !s.some(({ id: c }) => c === t[0]) ? m`<option value=${t[0]}>${r(t[0])}</option>` : g}
          ${o.map(({ id: c, label: a }) => m`<option value=${c}>${a}</option>`)}
        </select>
      </label>
    `;
  }
  category(e, t, i, s) {
    return m`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${j(t)}
          @change=${(r) => i(r.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${s}</details>
      </div>`;
  }
  renderMetric(e, t) {
    const { key: i, label: s, field: r } = t, o = e.metrics?.[i], c = o?.mode ?? "auto", a = o?.entities !== void 0, d = dt(e, t), u = t.domain === "sensor", l = { ...at, icon: u ? "Icône et valeur" : "Icône d’état seule" }, h = { ...je, icon: u ? "Icône et valeur" : "Icône d’état (historique)" };
    return this.category(s, d, (f) => this.changeConfig({ ...e, [r]: f }), m`
      <fieldset>
        <legend class="sr-only">${s}</legend>
        ${d ? m`
          ${this.checkbox(
      "Afficher cette information",
      o?.visible !== !1,
      (f) => this.changeMetric(i, "visible", f)
    )}
          ${i === "temperature" ? this.checkbox(
      "Afficher la flèche de tendance",
      (o?.show_trend ?? e.show_temperature_trend) !== !1,
      (f) => this.changeMetric(i, "show_trend", f)
    ) : g}
          <label class="control">
            <span>Mode de rendu</span>
            <select data-value=${c} @change=${(f) => this.changeMetric(i, "mode", N(f))}>
              ${se(h)}
            </select>
          </label>
          ${c !== "hidden" ? m`
            ${this.sourceSelection(a, (f) => this.changeMetric(i, "entities", f ? [] : void 0))}
             ${a ? this.renderEntitySelection(t, o.entities ?? []) : g}
             ${(i === "doors" || i === "windows") && c !== "value" ? m`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${o?.opening_icon ?? ""} @change=${(f) => {
      this.changeMetric(i, "opening_icon", N(f) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(wt).map(([f, p]) => m`<option value=${f}>${p.label}</option>`)}
                 </select>
               </label>` : g}
             ${c !== "value" && c !== "icon" && c !== "symbol" ? m`
              <label class="control">
                <span>Libellé et pictogramme</span>
                <select data-value=${o?.content ?? "text"}
                  @change=${(f) => this.changeMetric(i, "content", N(f))}>
                  ${se(l)}
                </select>
              </label>
            ` : g}
              ${!o?.opening_icon && c !== "value" && (c === "icon" || c === "symbol" || o?.content && o.content !== "text") ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      o?.icon,
      (f) => this.changeMetric(i, "icon", typeof f == "string" && f.trim() || void 0),
      () => m`
                  <label class="control">Icône personnalisée
                    <input .value=${j(o?.icon ?? "")} placeholder=${t.icon}
                      @change=${(f) => this.changeMetric(
        i,
        "icon",
        f.currentTarget.value.trim() || void 0
      )}>
                  </label>
                `
    ) : g}
            ${_t(t) ? this.precisionSelection(o?.precision) : g}
          ` : g}
        ` : g}
      </fieldset>`);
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
  sourceSelection(e, t) {
    return m`
      <label class="control">
        <span>Source des entités</span>
        <select data-value=${e ? "manual" : "auto"}
            @change=${(i) => t(N(i) === "manual")}>
          <option value="auto">Automatique (zone)</option>
          <option value="manual">Sélection manuelle</option>
        </select>
      </label>
    `;
  }
  checkbox(e, t, i) {
    return m`
      <label><input type="checkbox" .checked=${j(t)}
          @change=${(s) => i(s.currentTarget.checked)}> ${e}</label>
    `;
  }
  controlEntity(e, t, i, s) {
    const r = Array.isArray(i);
    return this.selector(e, { entity: { filter: [{ domain: t }], multiple: r } }, i, s, () => {
      const o = this.hass?.states, c = /* @__PURE__ */ new Set([
        ...Array.isArray(i) ? i : i ? [i] : [],
        ...Object.keys(o ?? {}).filter((a) => te(t, a))
      ]);
      return m`
        <label class="control">${e}
          <select ?multiple=${r} data-value=${r ? g : i ?? ""} @change=${(a) => {
        const d = a.currentTarget;
        s(r ? Array.from(d.selectedOptions, (u) => u.value) : d.value);
      }}>
            ${r ? g : m`<option value="">Aucune entité</option>`}
            ${Array.from(c, (a) => m`
              <option value=${a} .selected=${j(r && i.includes(a))}>
                ${O(o, a)?.attributes.friendly_name ?? a}
              </option>
            `)}
          </select>
        </label>
      `;
    });
  }
  renderEquipmentReading(e, t, i, s) {
    const r = i?.mode ?? "auto";
    return m`
      <details>
        <summary>${e}</summary>
        <fieldset>
          <label class="control">
            Mode de rendu
            <select data-value=${r} @change=${(o) => s({
      ...i,
      mode: N(o)
    })}>
              ${se({ ...je, icon: t ? "Icône et valeur" : je.icon })}
            </select>
          </label>
          ${this.checkbox(
      "Afficher cette information",
      i?.visible !== !1,
      (o) => s({ ...i, visible: o })
    )}
          ${["auto", "compact", "full", "console"].includes(r) ? m`<label class="control">Libellé et pictogramme
            <select data-value=${i?.content ?? ""} @change=${(o) => {
      const c = N(o);
      s({ ...i, content: c || void 0 });
    }}>
              <option value="">Par défaut</option>${se(at)}
            </select>
          </label>` : g}
          ${r !== "hidden" && r !== "value" ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      i?.icon,
      (o) => s({ ...i, icon: typeof o == "string" && o.trim() || void 0 }),
      () => m`
              <label class="control">Icône personnalisée
                <input .value=${j(i?.icon ?? "")}
                  @change=${(o) => s({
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
    const t = e.lighting ?? {}, i = !!e.lighting && t.enabled !== !1, s = (a) => this.changeConfig({ ...e, lighting: a }), r = t.entities !== void 0, o = i ? kt(this.hass, e.area, t).map(({ id: a }) => Si(O(this.hass?.states, a))) : [], c = (a) => a === "show_power" || !o.length || o.some((d) => d?.[a] !== !1);
    return this.category("Éclairages", i, (a) => s({ ...t, enabled: a }), m`
        <fieldset>
          ${i ? m`
            ${this.checkbox(
      "Colorer l’icône du raccourci selon l’éclairage",
      t.show_indicator !== !1,
      (a) => s({ ...t, show_indicator: a })
    )}
            ${this.controlEntity("Éclairage global (facultatif)", "light", t.global_entity, (a) => {
      const d = { ...t };
      te("light", a) ? d.global_entity = a : delete d.global_entity, s(d);
    })}
            ${this.sourceSelection(r, (a) => {
      const d = { ...t };
      a ? d.entities = [] : delete d.entities, s(d);
    })}
            ${r ? this.controlEntity("Éclairages individuels", "light", t.entities ?? [], (a) => {
      s({ ...t, entities: (Array.isArray(a) ? a : []).filter((d) => te("light", d)) });
    }) : g}
            ${Object.entries(ui).map(([a, d]) => {
      const u = a;
      return c(u) ? this.checkbox(
        d,
        t[u] !== !1,
        (l) => s({ ...t, [u]: l })
      ) : g;
    })}
            ${Object.entries(X).map(([a, { label: d, numeric: u }]) => {
      const l = a;
      return c(`show_${l}`) ? this.renderEquipmentReading(
        `Affichage : ${d}`,
        u,
        t.readings?.[l],
        (h) => s({ ...t, readings: { ...t.readings, [l]: h } })
      ) : g;
    })}
          ` : g}
        </fieldset>`);
  }
  renderClimate(e) {
    const t = e.climate ?? {}, i = !!e.climate && t.enabled !== !1, s = (h) => this.changeConfig({ ...e, climate: h }), r = O(this.hass?.states, t.entity), { modes: o, single: c, range: a, on: d, off: u } = Ci(r), l = c !== !1 || a !== !1;
    return this.category("Chauffage / climatisation", i, (h) => s({ ...t, enabled: h }), m`
        <fieldset>
          ${i ? this.controlEntity("Entité de chauffage / climatisation", "climate", t.entity, (h) => {
      const f = { ...t };
      te("climate", h) ? f.entity = h : delete f.entity, s(f);
    }) : g}
          ${i && t.entity ? m`
            ${Object.entries(hi).map(([h, f]) => {
      const p = h;
      return p === "show_mode" || p === "show_current_temperature" || p === "show_target_temperature" || p === "show_setpoint" && !l || p === "show_turn_on" && d === !1 || p === "show_turn_off" && u === !1 && o && !o.includes("off") ? g : this.checkbox(f, t[p] !== !1, (b) => s({ ...t, [p]: b }));
    })}
            ${Object.entries(ve).filter(([h]) => !o || o.includes(h)).map(([h, f]) => this.checkbox(
      `Bouton : ${f}`,
      t.modes?.[h] !== !1,
      (p) => s({ ...t, modes: { ...t.modes, [h]: p } })
    ))}
            ${Object.entries(ne).map(([h, { label: f, numeric: p }]) => {
      const b = h;
      if (b === "target_temperature" && !l) return g;
      const v = `show_${b}`, $ = t[v] === !1 ? { ...t.readings?.[b], visible: !1 } : t.readings?.[b];
      return this.renderEquipmentReading(`Affichage : ${f}`, p, $, (w) => {
        const S = { ...t, readings: { ...t.readings, [b]: w } };
        delete S[v], s(S);
      });
    })}
            ${(!dt(e, Oe[0]) || e.metrics?.temperature?.mode === "hidden") && (t.show_current_temperature !== !1 && t.readings?.current_temperature?.mode !== "hidden" || l && t.show_target_temperature !== !1 && t.readings?.target_temperature?.mode !== "hidden") ? this.precisionSelection(e.metrics?.temperature?.precision) : g}
          ` : g}
        </fieldset>`);
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const i = e.zones ?? [], s = Math.min(this.zoneIndex, i.length - 1), r = i[s], o = e.scene ? rt(e.scene) : e.url, c = (u) => t({
      ...e,
      zones: i.map((l, h) => h === s ? { ...l, ...u } : l)
    }), a = Object.keys(this.hass?.states ?? {}).filter((u) => /^(light|binary_sensor)\.[a-z0-9_]+$/.test(u)), d = (u, l, h) => this.selector(u, { entity: { filter: [{ domain: ["light", "binary_sensor"] }] } }, l, (f) => {
      typeof f == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(f) && h(f);
    }, () => m`<label>${u}<select data-value=${l ?? ""} @change=${(f) => {
      const p = N(f);
      p && h(p);
    }}><option value="">Choisir…</option>
        ${Array.from(new Set(l ? [l, ...a] : a), (f) => m`<option value=${f}>${f}</option>`)}
      </select></label>`);
    return m`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${i.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${i.length < 16 ? Me(i.length, d("Nouvelle source", void 0, (u) => {
      this.zoneIndex = i.length, t({ ...e, zones: [...i, { entity: u, x: 50, y: 50, extent: 70, dynamic: u.startsWith("light.") }] });
    })) : g}
        ${r ? m`
          <label>Zone active<select data-value=${s} @change=${(u) => {
      this.zoneIndex = Number(N(u)), this.requestUpdate();
    }}>${i.map((u, l) => m`<option value=${l}>${l + 1} · ${u.entity}</option>`)}</select></label>
          ${d("Entité de la zone", r.entity, (u) => c({ entity: u }))}
          ${this.renderRoot.querySelector(".zones")?.open ? m`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(u) => {
      if (!u.detail) return;
      const l = u.currentTarget.getBoundingClientRect(), h = (f) => Math.min(100, Math.max(0, Math.round(f * 1e3) / 10));
      c({ x: h((u.clientX - l.left) / l.width), y: h((u.clientY - l.top) / l.height) });
    }}>
              <img alt="" src=${o ?? ""} referrerpolicy="no-referrer">
              ${i.map((u, l) => m`<b ?data-current=${l === s}
                style=${`left:${u.x}%;top:${u.y}%`}>${l + 1}</b>`)}
            </button>` : g}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([u, l]) => m`<label>${l} · ${r[u] ?? 100} %
              <input type="range" min=${u === "extent" ? 1 : 0} max=${u === "extent" ? 200 : 100} step=".1"
                .value=${String(r[u] ?? 100)}
                @input=${(h) => c({ [u]: h.target.valueAsNumber })}>
            </label>`)}
          ${r.layer ? g : m`
            ${r.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!r.dynamic,
      (u) => c({ dynamic: u })
    ) : g}
            <label>Teinte fixe ou de repli <input type="color" .value=${r.color ?? "#ffad56"}
              @change=${(u) => c({ color: N(u) })}></label>`}
          ${["mask", "layer"].map((u) => m`<label>${u === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${j(r[u] ?? "")}
              @change=${(l) => {
      const h = l.target;
      h.setCustomValidity(!h.value || Be(h.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), h.reportValidity() && c({ mask: void 0, layer: void 0, [u]: h.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: i.filter((u, l) => l !== s) })}>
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
    }, s = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, r = t.cozy;
    return m`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !r)}
            @click=${() => i(void 0, !0)}>Aucune</button>
          ${s ? Object.keys(ke).map((o) => m`
            <button type="button" aria-pressed=${String(r === o)}
              @click=${() => i({ cozy: o }, !0)}>
              <img alt="" loading="lazy" src=${De(o)}>Cozy · ${o === "salon-rustique" ? "Salon rustique" : Ae[o][0]}
            </button>`) : g}
        </div>
        ${r ? m`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${ke[r].map((o, c) => {
      const a = t.sources?.[c] || void 0, d = ci(r, c), u = (h) => typeof h == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(h) && h.startsWith(`${d}.`), l = (h) => {
        const f = ke[r].map((p, b) => t.sources?.[b] ?? "");
        f[c] = u(h) ? h : "", i({ ...t, sources: f });
      };
      return Me(`${r}-${c}`, this.selector(
        o,
        { entity: { filter: [{ domain: d }] } },
        a,
        l,
        () => m`<label>${o}<select data-value=${a ?? ""} @change=${(h) => l(N(h))}>
                <option value="">Aucune</option>
                ${Object.keys(this.hass?.states ?? {}).filter(u).map((h) => m`<option value=${h}>${h}</option>`)}</select></label>`
      ));
    })}` : g}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${s ? Object.keys(Ae).map((o) => m`
              <button type="button" aria-pressed=${String(t.scene === o)}
                @click=${() => i({ scene: o }, !0)}>
                <img alt="" loading="lazy" src=${rt(o)}
                  @error=${(c) => {
      c.target.hidden = !0;
    }}>${Ae[o][0]}
              </button>`) : g}
        </div></details>
        ${t.scene === "cozy" ? m`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : g}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${j(t.url ?? "")}
            @input=${(o) => {
      const c = o.target;
      c.setCustomValidity(!c.value || li(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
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
    ].map(([o, c, a]) => m`
          <label>${c} · ${t[o] ?? a} %
            <input type="range" min=${o === "zoom" ? 100 : 0} max=${o === "zoom" ? 300 : 100}
              .value=${String(t[o] ?? a)}
              @input=${(d) => i({ ...t, [o]: d.target.valueAsNumber })}>
          </label>`) : g}
        ${t.scene || t.url ? m`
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
      const a = nt(t, c);
      return a ? [{ id: c, name: a }] : [];
    }).sort((c, a) => c.name.localeCompare(a.name)), s = e.area && !nt(t, e.area), { manual: r, ...o } = pi;
    return m`
      <div class="fields">
        <details open>
        <summary>Pièce et disposition</summary>
        <fieldset>
        <label>Mode de la carte
          <select data-value=${Se(e)} @change=${(c) => {
      const a = N(c), d = e.background;
      this.changeConfig(a === "immersive" && !d?.cozy && !d?.url && !d?.scene ? { ...e, mode: a, background: { ...d, cozy: "salon" } } : { ...e, mode: a });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(c) => this.changeConfig({
      ...e,
      band: N(c)
    })}>${se(mi)}</select>
        </label>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (c) => this.changeText("area", typeof c == "string" ? c : ""),
      () => m`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(c) => this.changeText("area", N(c))}>
              <option value="">Aucune zone</option>
              ${s ? m`<option value=${e.area}>Zone indisponible</option>` : g}
              ${i.map(({ id: c, name: a }) => m`<option value=${c}>${a}</option>`)}
            </select>
            ${i.length === 0 ? m`<small>Aucune zone disponible.</small>` : g}
          `
    )}
        ${[
      ["show_name", "Afficher le titre"],
      ["show_area", "Afficher la zone sous le titre"],
      ["show_more", "Afficher le bouton trois points"]
    ].map(([c, a]) => this.checkbox(
      a,
      e[c] !== !1,
      (d) => this.changeConfig({ ...e, [c]: d })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Fe(e)} @change=${(c) => this.changeConfig({
      ...e,
      room_icon: N(c)
    })}>${se(fi)}</select>
        </label>
        ${Fe(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (c) => this.changeText("area_icon", typeof c == "string" ? c.trim() : ""),
      () => m`<label class="control">Icône personnalisée de la pièce
            <input .value=${j(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(c) => this.changeText("area_icon", N(c).trim())}>
          </label>`
    ) : g}
        ${Se(e) === "standard" ? m`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(c) => this.changeConfig({
      ...e,
      illumination: N(c)
    })}>${se(gi)}</select>
          </label>
          <label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${j(String(e.illumination_intensity ?? 70))}
              @input=${(c) => this.changeConfig({
      ...e,
      illumination_intensity: c.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          <small>Ce réglage change uniquement le rendu de la carte.</small>
        ` : g}
        ${e.show_name !== !1 ? m`
          <label for="name">Nom</label>
          <input id="name" .value=${j(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(c) => this.changeText("name", c.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${j(String(e.title_size ?? 24))}
              @change=${(c) => {
      const a = c.target;
      a.value && a.reportValidity() && this.changeConfig({ ...e, title_size: a.valueAsNumber });
    }}>
          </label>
        ` : g}

        ${!e.mode && !e.band && Se(e) === "standard" ? m`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? lt}
          aria-describedby="presentation-help" @change=${(c) => this.changeConfig({
      ...e,
      presentation: N(c)
    })}>
          ${se(o)}
          ${e.presentation === "manual" ? m`<option value="manual">${r}</option>` : g}
        </select>` : g}
        <small id="presentation-help">
          Lovelace définit les dimensions. Le rendu s’adapte à la place disponible.
        </small>
        </fieldset>
        </details>
        ${Oe.map((c) => this.renderMetric(e, c))}
        ${this.renderLighting(e)}
        ${this.renderClimate(e)}
        ${this.gallery(e)}
      </div>
    `;
  }
  static styles = [$i, ae`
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
customElements.get(ct) || customElements.define(ct, Wn);
customElements.get(Te) || customElements.define(Te, Fn);
const ei = window.customCards ??= [];
ei.some(({ type: n }) => n === Te) || ei.push({
  type: Te,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
