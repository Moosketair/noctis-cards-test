function V(n) {
  return n !== null && typeof n == "object" && !Array.isArray(n);
}
function O(n, e) {
  return e && n && Object.hasOwn(n, e) ? n[e] : void 0;
}
function Ve(n, e) {
  const t = O(n, e)?.name;
  return typeof t == "string" && t.trim() || void 0;
}
function Bi(n, e) {
  n.dispatchEvent(new CustomEvent("config-changed", {
    detail: { config: e },
    bubbles: !0,
    composed: !0
  }));
}
const Fe = globalThis, xt = Fe.ShadowRoot && (Fe.ShadyCSS === void 0 || Fe.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, kt = /* @__PURE__ */ Symbol(), Pt = /* @__PURE__ */ new WeakMap();
let ui = class {
  constructor(e, t, i) {
    if (this._$cssResult$ = !0, i !== kt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (xt && e === void 0) {
      const i = t !== void 0 && t.length === 1;
      i && (e = Pt.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), i && Pt.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const ie = (n) => new ui(typeof n == "string" ? n : n + "", void 0, kt), he = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((i, o, r) => i + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + n[r + 1], n[0]);
  return new ui(t, n, kt);
}, Vi = (n, e) => {
  if (xt) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const i = document.createElement("style"), o = Fe.litNonce;
    o !== void 0 && i.setAttribute("nonce", o), i.textContent = t.cssText, n.appendChild(i);
  }
}, Nt = xt ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const i of e.cssRules) t += i.cssText;
  return ie(t);
})(n) : n;
const { is: Fi, defineProperty: Wi, getOwnPropertyDescriptor: Gi, getOwnPropertyNames: Zi, getOwnPropertySymbols: Ji, getPrototypeOf: Yi } = Object, Xe = globalThis, Lt = Xe.trustedTypes, Ki = Lt ? Lt.emptyScript : "", Xi = Xe.reactiveElementPolyfillSupport, Ee = (n, e) => n, ut = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? Ki : null;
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
} }, pi = (n, e) => !Fi(n, e), jt = { attribute: !0, type: String, converter: ut, reflect: !1, useDefault: !1, hasChanged: pi };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), Xe.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let ye = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ??= []).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = jt) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), o = this.getPropertyDescriptor(e, i, t);
      o !== void 0 && Wi(this.prototype, e, o);
    }
  }
  static getPropertyDescriptor(e, t, i) {
    const { get: o, set: r } = Gi(this.prototype, e) ?? { get() {
      return this[t];
    }, set(s) {
      this[t] = s;
    } };
    return { get: o, set(s) {
      const c = o?.call(this);
      r?.call(this, s), this.requestUpdate(e, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? jt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ee("elementProperties"))) return;
    const e = Yi(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ee("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ee("properties"))) {
      const t = this.properties, i = [...Zi(t), ...Ji(t)];
      for (const o of i) this.createProperty(o, t[o]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [i, o] of t) this.elementProperties.set(i, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, i] of this.elementProperties) {
      const o = this._$Eu(t, i);
      o !== void 0 && this._$Eh.set(o, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const i = new Set(e.flat(1 / 0).reverse());
      for (const o of i) t.unshift(Nt(o));
    } else e !== void 0 && t.push(Nt(e));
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
    return Vi(e, this.constructor.elementStyles), e;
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
    const i = this.constructor.elementProperties.get(e), o = this.constructor._$Eu(e, i);
    if (o !== void 0 && i.reflect === !0) {
      const r = (i.converter?.toAttribute !== void 0 ? i.converter : ut).toAttribute(t, i.type);
      this._$Em = e, r == null ? this.removeAttribute(o) : this.setAttribute(o, r), this._$Em = null;
    }
  }
  _$AK(e, t) {
    const i = this.constructor, o = i._$Eh.get(e);
    if (o !== void 0 && this._$Em !== o) {
      const r = i.getPropertyOptions(o), s = typeof r.converter == "function" ? { fromAttribute: r.converter } : r.converter?.fromAttribute !== void 0 ? r.converter : ut;
      this._$Em = o;
      const c = s.fromAttribute(t, r.type);
      this[o] = c ?? this._$Ej?.get(o) ?? c, this._$Em = null;
    }
  }
  requestUpdate(e, t, i, o = !1, r) {
    if (e !== void 0) {
      const s = this.constructor;
      if (o === !1 && (r = this[e]), i ??= s.getPropertyOptions(e), !((i.hasChanged ?? pi)(r, t) || i.useDefault && i.reflect && r === this._$Ej?.get(e) && !this.hasAttribute(s._$Eu(e, i)))) return;
      this.C(e, t, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: i, reflect: o, wrapped: r }, s) {
    i && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, s ?? t ?? this[e]), r !== !0 || s !== void 0) || (this._$AL.has(e) || (this.hasUpdated || i || (t = void 0), this._$AL.set(e, t)), o === !0 && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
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
        for (const [o, r] of this._$Ep) this[o] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [o, r] of i) {
        const { wrapped: s } = r, c = this[o];
        s !== !0 || this._$AL.has(o) || c === void 0 || this.C(o, void 0, r, c);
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
ye.elementStyles = [], ye.shadowRootOptions = { mode: "open" }, ye[Ee("elementProperties")] = /* @__PURE__ */ new Map(), ye[Ee("finalized")] = /* @__PURE__ */ new Map(), Xi?.({ ReactiveElement: ye }), (Xe.reactiveElementVersions ??= []).push("2.1.2");
const At = globalThis, Ht = (n) => n, Ge = At.trustedTypes, Ut = Ge ? Ge.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, mi = "$lit$", de = `lit$${Math.random().toFixed(9).slice(2)}$`, gi = "?" + de, Qi = `<${gi}>`, be = document, Ie = () => be.createComment(""), qe = (n) => n === null || typeof n != "object" && typeof n != "function", St = Array.isArray, en = (n) => St(n) || typeof n?.[Symbol.iterator] == "function", at = `[ 	
\f\r]`, Se = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Dt = /-->/g, Bt = />/g, ue = RegExp(`>|${at}(?:([^\\s"'>=/]+)(${at}*=${at}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Vt = /'/g, Ft = /"/g, fi = /^(?:script|style|textarea|title)$/i, tn = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), p = tn(1), G = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), Wt = /* @__PURE__ */ new WeakMap(), ge = be.createTreeWalker(be, 129);
function bi(n, e) {
  if (!St(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ut !== void 0 ? Ut.createHTML(e) : e;
}
const nn = (n, e) => {
  const t = n.length - 1, i = [];
  let o, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", s = Se;
  for (let c = 0; c < t; c++) {
    const a = n[c];
    let h, d, l = -1, u = 0;
    for (; u < a.length && (s.lastIndex = u, d = s.exec(a), d !== null); ) u = s.lastIndex, s === Se ? d[1] === "!--" ? s = Dt : d[1] !== void 0 ? s = Bt : d[2] !== void 0 ? (fi.test(d[2]) && (o = RegExp("</" + d[2], "g")), s = ue) : d[3] !== void 0 && (s = ue) : s === ue ? d[0] === ">" ? (s = o ?? Se, l = -1) : d[1] === void 0 ? l = -2 : (l = s.lastIndex - d[2].length, h = d[1], s = d[3] === void 0 ? ue : d[3] === '"' ? Ft : Vt) : s === Ft || s === Vt ? s = ue : s === Dt || s === Bt ? s = Se : (s = ue, o = void 0);
    const m = s === ue && n[c + 1].startsWith("/>") ? " " : "";
    r += s === Se ? a + Qi : l >= 0 ? (i.push(h), a.slice(0, l) + mi + a.slice(l) + de + m) : a + de + (l === -2 ? c : m);
  }
  return [bi(n, r + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Re {
  constructor({ strings: e, _$litType$: t }, i) {
    let o;
    this.parts = [];
    let r = 0, s = 0;
    const c = e.length - 1, a = this.parts, [h, d] = nn(e, t);
    if (this.el = Re.createElement(h, i), ge.currentNode = this.el.content, t === 2 || t === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (o = ge.nextNode()) !== null && a.length < c; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const l of o.getAttributeNames()) if (l.endsWith(mi)) {
          const u = d[s++], m = o.getAttribute(l).split(de), g = /([.?@])?(.*)/.exec(u);
          a.push({ type: 1, index: r, name: g[2], strings: m, ctor: g[1] === "." ? sn : g[1] === "?" ? rn : g[1] === "@" ? an : Qe }), o.removeAttribute(l);
        } else l.startsWith(de) && (a.push({ type: 6, index: r }), o.removeAttribute(l));
        if (fi.test(o.tagName)) {
          const l = o.textContent.split(de), u = l.length - 1;
          if (u > 0) {
            o.textContent = Ge ? Ge.emptyScript : "";
            for (let m = 0; m < u; m++) o.append(l[m], Ie()), ge.nextNode(), a.push({ type: 2, index: ++r });
            o.append(l[u], Ie());
          }
        }
      } else if (o.nodeType === 8) if (o.data === gi) a.push({ type: 2, index: r });
      else {
        let l = -1;
        for (; (l = o.data.indexOf(de, l + 1)) !== -1; ) a.push({ type: 7, index: r }), l += de.length - 1;
      }
      r++;
    }
  }
  static createElement(e, t) {
    const i = be.createElement("template");
    return i.innerHTML = e, i;
  }
}
function xe(n, e, t = n, i) {
  if (e === G) return e;
  let o = i !== void 0 ? t._$Co?.[i] : t._$Cl;
  const r = qe(e) ? void 0 : e._$litDirective$;
  return o?.constructor !== r && (o?._$AO?.(!1), r === void 0 ? o = void 0 : (o = new r(n), o._$AT(n, t, i)), i !== void 0 ? (t._$Co ??= [])[i] = o : t._$Cl = o), o !== void 0 && (e = xe(n, o._$AS(n, e.values), o, i)), e;
}
class on {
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
    const { el: { content: t }, parts: i } = this._$AD, o = (e?.creationScope ?? be).importNode(t, !0);
    ge.currentNode = o;
    let r = ge.nextNode(), s = 0, c = 0, a = i[0];
    for (; a !== void 0; ) {
      if (s === a.index) {
        let h;
        a.type === 2 ? h = new Ae(r, r.nextSibling, this, e) : a.type === 1 ? h = new a.ctor(r, a.name, a.strings, this, e) : a.type === 6 && (h = new cn(r, this, e)), this._$AV.push(h), a = i[++c];
      }
      s !== a?.index && (r = ge.nextNode(), s++);
    }
    return ge.currentNode = be, o;
  }
  p(e) {
    let t = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, t), t += i.strings.length - 2) : i._$AI(e[t])), t++;
  }
}
class Ae {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, t, i, o) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = i, this.options = o, this._$Cv = o?.isConnected ?? !0;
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
    e = xe(this, e, t), qe(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== G && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : en(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && qe(this._$AH) ? this._$AA.nextSibling.data = e : this.T(be.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: t, _$litType$: i } = e, o = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Re.createElement(bi(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === o) this._$AH.p(t);
    else {
      const r = new on(o, this), s = r.u(this.options);
      r.p(t), this.T(s), this._$AH = r;
    }
  }
  _$AC(e) {
    let t = Wt.get(e.strings);
    return t === void 0 && Wt.set(e.strings, t = new Re(e)), t;
  }
  k(e) {
    St(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let i, o = 0;
    for (const r of e) o === t.length ? t.push(i = new Ae(this.O(Ie()), this.O(Ie()), this, this.options)) : i = t[o], i._$AI(r), o++;
    o < t.length && (this._$AR(i && i._$AB.nextSibling, o), t.length = o);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    for (this._$AP?.(!1, !0, t); e !== this._$AB; ) {
      const i = Ht(e).nextSibling;
      Ht(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class Qe {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, i, o, r) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = t, this._$AM = o, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = f;
  }
  _$AI(e, t = this, i, o) {
    const r = this.strings;
    let s = !1;
    if (r === void 0) e = xe(this, e, t, 0), s = !qe(e) || e !== this._$AH && e !== G, s && (this._$AH = e);
    else {
      const c = e;
      let a, h;
      for (e = r[0], a = 0; a < r.length - 1; a++) h = xe(this, c[i + a], t, a), h === G && (h = this._$AH[a]), s ||= !qe(h) || h !== this._$AH[a], h === f ? e = f : e !== f && (e += (h ?? "") + r[a + 1]), this._$AH[a] = h;
    }
    s && !o && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class sn extends Qe {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class rn extends Qe {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class an extends Qe {
  constructor(e, t, i, o, r) {
    super(e, t, i, o, r), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = xe(this, e, t, 0) ?? f) === G) return;
    const i = this._$AH, o = e === f && i !== f || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== f && (i === f || o);
    o && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class cn {
  constructor(e, t, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    xe(this, e);
  }
}
const ln = { I: Ae }, dn = At.litHtmlPolyfillSupport;
dn?.(Re, Ae), (At.litHtmlVersions ??= []).push("3.3.3");
const hn = (n, e, t) => {
  const i = t?.renderBefore ?? e;
  let o = i._$litPart$;
  if (o === void 0) {
    const r = t?.renderBefore ?? null;
    i._$litPart$ = o = new Ae(e.insertBefore(Ie(), r), r, void 0, t ?? {});
  }
  return o._$AI(n), o;
};
const Ct = globalThis;
let _e = class extends ye {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const e = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= e.firstChild, e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = hn(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return G;
  }
};
_e._$litElement$ = !0, _e.finalized = !0, Ct.litElementHydrateSupport?.({ LitElement: _e });
const un = Ct.litElementPolyfillSupport;
un?.({ LitElement: _e });
(Ct.litElementVersions ??= []).push("4.2.2");
const le = { ATTRIBUTE: 1, CHILD: 2, PROPERTY: 3, BOOLEAN_ATTRIBUTE: 4 }, et = (n) => (...e) => ({ _$litDirective$: n, values: e });
let tt = class {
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
const vi = "important", pn = " !" + vi, K = et(class extends tt {
  constructor(n) {
    if (super(n), n.type !== le.ATTRIBUTE || n.name !== "style" || n.strings?.length > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
      const o = e[i];
      if (o != null) {
        this.ft.add(i);
        const r = typeof o == "string" && o.endsWith(pn);
        i.includes("-") || r ? t.setProperty(i, r ? o.slice(0, -11) : o, r ? vi : "") : t[i] = o;
      }
    }
    return G;
  }
});
const { I: mn } = ln, Gt = (n) => n, gn = (n) => n.strings === void 0, Zt = () => document.createComment(""), Ce = (n, e, t) => {
  const i = n._$AA.parentNode, o = e === void 0 ? n._$AB : e._$AA;
  if (t === void 0) {
    const r = i.insertBefore(Zt(), o), s = i.insertBefore(Zt(), o);
    t = new mn(r, s, n, n.options);
  } else {
    const r = t._$AB.nextSibling, s = t._$AM, c = s !== n;
    if (c) {
      let a;
      t._$AQ?.(n), t._$AM = n, t._$AP !== void 0 && (a = n._$AU) !== s._$AU && t._$AP(a);
    }
    if (r !== o || c) {
      let a = t._$AA;
      for (; a !== r; ) {
        const h = Gt(a).nextSibling;
        Gt(i).insertBefore(a, o), a = h;
      }
    }
  }
  return t;
}, pe = (n, e, t = n) => (n._$AI(e, t), n), fn = {}, Et = (n, e = fn) => n._$AH = e, bn = (n) => n._$AH, ct = (n) => {
  n._$AR(), n._$AA.remove();
};
const Pe = et(class extends tt {
  constructor() {
    super(...arguments), this.key = f;
  }
  render(n, e) {
    return this.key = n, e;
  }
  update(n, [e, t]) {
    return e !== this.key && (Et(n), this.key = e), t;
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
function $i(n, e) {
  return n === "salon-rustique" && e === 4 ? "binary_sensor" : "light";
}
function Ze(n, e) {
  const i = `cozy-${n === "salon-rustique" ? "r5" : "r4"}-${n}${e === void 0 ? "" : `-${e}`}.webp`;
  if (import.meta.url.startsWith("file:") && typeof document < "u") {
    const o = document.querySelector("template#noctis-assets")?.content.getElementById(i)?.getAttribute("src");
    if (o?.startsWith("data:image/webp;base64,")) return o;
  }
  return new URL(i, import.meta.url).href;
}
function vn(n, e = []) {
  return Me[n].flatMap((t, i) => e[i] ? [{
    entity: e[i],
    x: 50,
    y: 50,
    extent: 100,
    ...n === "salon-rustique" && i > 0 ? { layer: Ze(n, i) } : { dynamic: !0, color: n === "salon-rustique" ? "#ffad56" : "#ffac54", mask: Ze(n, i) }
  }] : []);
}
function Je(n, e = !1) {
  return typeof n == "string" && (/^\/local\/[a-zA-Z0-9_./-]+\.(webp|png)$/i.test(n) && !n.includes("..") || e && /^data:image\/webp;base64,[a-zA-Z0-9+/]+=*$/.test(n));
}
function $n(n) {
  if (n !== void 0) {
    if (!Array.isArray(n) || n.length > 16) throw new Error("Maximum : 16 zones lumineuses.");
    for (const e of n) {
      if (!V(e) || typeof e.entity != "string" || !/^(light|binary_sensor)\.[a-z0-9_]+$/.test(e.entity) || e.dynamic !== void 0 && typeof e.dynamic != "boolean" || e.color !== void 0 && (typeof e.color != "string" || !/^#[a-f0-9]{6}$/i.test(e.color)) || e.mask !== void 0 && !Je(e.mask, !0) || e.layer !== void 0 && !Je(e.layer, !0) || e.mask && e.layer) throw new Error("Zone lumineuse invalide.");
      for (const t of ["x", "y", "extent", "intensity", "anchor_x", "anchor_y"]) {
        const i = e[t];
        if (!(["intensity", "anchor_x", "anchor_y"].includes(t) && i === void 0) && (typeof i != "number" || !Number.isFinite(i) || (t === "extent" ? i < 1 || i > 200 : i < 0 || i > 100)))
          throw new Error(`Zone : ${t} invalide.`);
      }
    }
  }
}
function yn(n, e) {
  const t = n.rgb_color;
  if (Array.isArray(t) && t.length === 3 && t.every((s) => Number.isInteger(s) && s >= 0 && s <= 255) && Math.max(...t) > 0)
    return `rgb(${t.map((s) => Math.round(s * 255 / Math.max(...t))).join(",")})`;
  const i = n.hs_color;
  if (Array.isArray(i) && i.length === 2 && i.every(Number.isFinite) && i[1] >= 0 && i[1] <= 100) return `hsl(${i[0]},100%,${100 - i[1] / 2}%)`;
  const o = n.xy_color;
  if (Array.isArray(o) && o.length === 2 && o.every(Number.isFinite) && o[0] >= 0 && o[1] > 0 && o[0] + o[1] <= 1) {
    const [s, c] = o, a = 1 - s - c, h = [3.2406 * s - 1.5372 * c - 0.4986 * a, -0.9689 * s + 1.8758 * c + 0.0415 * a, 0.0557 * s - 0.204 * c + 1.057 * a], d = Math.max(...h);
    if (d > 0) return `rgb(${h.map((l) => Math.round(255 * Math.max(0, l / d) ** (1 / 2.2))).join(",")})`;
  }
  const r = n.color_temp_kelvin;
  if (typeof r == "number" && Number.isFinite(r) && r > 0) {
    const s = Math.max(0, Math.min(1, (r - 2e3) / 4500));
    return `rgb(255,${Math.round(134 + s * 119)},${Math.round(52 + s * 203)})`;
  }
  return e;
}
function Ue(n, e) {
  const t = n.color ?? "#ffad56", i = { power: 0, color: t };
  if (e?.state !== "on") return i;
  const o = (n.intensity ?? 100) / 100;
  if (n.entity.startsWith("binary_sensor.")) return { power: o, color: t };
  const r = e.attributes, s = Array.isArray(r.supported_color_modes) ? r.supported_color_modes : [r.color_mode], c = s.some((l) => ["brightness", "white", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(l)), a = r.brightness, h = c && typeof a == "number" && Number.isFinite(a) ? Math.max(0, Math.min(255, a)) / 255 : 1, d = s.some((l) => ["color_temp", "hs", "xy", "rgb", "rgbw", "rgbww"].includes(l));
  return { power: o * h, color: n.dynamic && d ? yn(r, t) : t };
}
function wn(n, e) {
  const t = new Set(n.map((a) => a.entity)), i = e?.connected === !1 ? void 0 : e?.states, o = (a) => {
    const h = O(i, a)?.attributes.entity_id;
    return Array.isArray(h) ? h.filter((d) => typeof d == "string") : [];
  }, r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  function c(a) {
    const h = r.get(a);
    if (h) return h;
    const d = [a], l = new Set(d), u = /* @__PURE__ */ new Set();
    for (; d.length; ) {
      const g = d.pop(), b = o(g);
      b.length || u.add(g);
      for (const y of b)
        l.has(y) || (l.add(y), d.push(y));
    }
    l.delete(a);
    const m = { seen: l, leaves: u };
    return r.set(a, m), m;
  }
  return n.map((a) => {
    const h = O(i, a.entity);
    if (h?.state !== "on" || !o(a.entity).length) return Ue(a, h);
    const { seen: d, leaves: l } = c(a.entity), u = new Set(l);
    for (const g of d)
      if (t.has(g))
        for (const b of c(g).leaves) u.delete(b);
    for (const g of u)
      s.has(g) ? u.delete(g) : s.add(g);
    if (u.size === l.size) return Ue(a, h);
    let m = Ue(a);
    for (const g of u) {
      const b = Ue(a, O(i, g));
      b.power > m.power && (m = b);
    }
    return m;
  });
}
function k(n, e, t, i, o, r = 3) {
  return `<rect x="${n}" y="${e}" width="${t}" height="${i}" fill="${o}" rx="${r}"/>`;
}
const H = "#101426", Z = "url(#oak)", X = "url(#cloth)", pt = "url(#sky)", Ye = (n) => k(n, 312, 10, 82, H), Jt = Ye(352) + Ye(676) + k(335, 299, 369, 17, Z), Yt = '<path d="M513 286v-39q0-26 20-26t20 24" fill="none" stroke="#bab1a8" stroke-width="7"/>', Kt = (n) => k(n, 253, 77, 60, X, 14), $e = (n) => Ye(n + 5) + Ye(n + 86) + k(n, 259, 100, 79, X, 22), _n = '<path fill="#183444" d="M160 334Q36 225 66 197q50 7 87 108Q80 136 120 117q45 45 42 167 20-142 68-140 10 54-57 157 55-88 99-74-17 63-112 107"/>' + k(128, 306, 74, 87, Z, 21), xn = k(385, 0, 3, 104, H) + k(361, 97, 51, 40, "#ffc989", 20) + `<path d="M327 124q59-98 119 0" fill="${H}"/>`, lt = Array.from({ length: 5 }, (n, e) => k(300 + e * 58, 130, 56, 160, X)).join(""), De = (n, e) => `<circle cx="${n}" cy="${e}" r="43" fill="${H}" stroke="#637189" stroke-width="8"/>`, kn = [0, 1, 2].map((n) => k(280 + n * 47, 22 + n * 41, 360 - n * 94, 376 - n * 74, Z) + k(290 + n * 47, 32 + n * 41, 340 - n * 94, 366 - n * 74, H)).join(""), ze = {
  cozy: ["Salon Cozy · local", ""],
  salon: ["Salon", k(302, 228, 400, 149, X, 34) + Kt(343) + Kt(580) + k(282, 293, 445, 83, H, 24) + k(329, 309, 351, 35, X, 13) + k(449, 363, 83, 55, H) + k(382, 355, 214, 15, Z, 8)],
  cuisine: ["Cuisine", lt + k(276, 54, 347, 127, Z) + k(280, 181, 339, 4, "#ffcb81") + Yt + k(245, 274, 482, 112, Z) + k(230, 268, 510, 13, "#bdb7b7") + k(325, 293, 126, 87, H) + k(334, 309, 108, 6, "#787382")],
  repas: ["Salle à manger", $e(305) + $e(588) + Jt + $e(394) + k(485, 239, 42, 60, Z, 20) + k(496, 224, 19, 25, Z)],
  chambre: ["Chambre", k(264, 188, 358, 183, Z, 34) + k(280, 235, 152, 74, "#e1c4ab", 24) + k(447, 235, 151, 74, "#bcaeae", 24) + k(245, 286, 479, 109, X, 27) + k(530, 284, 132, 112, "#71475b", 13)],
  bureau: ["Bureau", Jt + k(511, 233, 19, 68, H) + k(411, 147, 222, 130, H, 9) + k(417, 153, 210, 115, pt) + $e(379) + k(368, 227, 122, 98, X, 19)],
  bains: ["Salle de bains", lt + Yt + `<path d="M285 277h456l-35 77q-12 31-63 31H369q-54 0-64-41Z" fill="${X}"/>` + k(277, 266, 473, 20, "#dce1df", 10)],
  wc: ["WC", lt + k(349, 203, 117, 139, "#c2cad4", 14) + k(389, 311, 98, 79, X, 10) + k(353, 283, 229, 77, "#a4adbf", 38) + k(345, 277, 245, 14, "#eae4df", 7)],
  buanderie: ["Buanderie", k(288, 187, 403, 202, X) + k(271, 171, 437, 22, Z) + De(391, 300) + De(586, 300) + k(299, 201, 380, 22, H) + k(479, 111, 77, 60, X, 14)],
  garage: ["Garage", k(232, 56, 493, 335, H) + Array.from({ length: 6 }, (n, e) => k(240, 65 + e * 50, 478, 47, X)).join("") + De(357, 345) + De(631, 345) + '<path d="M269 344v-66l77-17 76-76h147l76 79 75 20v60Z" fill="#19243a"/>' + k(665, 284, 58, 10, "#ffd795")],
  entree: ["Entrée", k(311, 48, 203, 342, Z) + k(470, 211, 31, 8, "#f4c985") + k(536, 306, 159, 82, H) + k(523, 291, 184, 20, Z)],
  couloir: ["Couloir", kn + k(398, 125, 125, 195, pt) + '<path d="M410 320h100l130 150H276Z" fill="#675267"/>'],
  terrasse: ["Terrasse", k(0, 247, 800, 9, H) + Array.from({ length: 10 }, (n, e) => k(20 + e * 80, 251, 5, 120, H)).join("") + $e(290) + $e(579) + k(470, 304, 10, 95, H) + k(409, 299, 134, 11, Z)]
}, Xt = /* @__PURE__ */ new Map();
function mt(n) {
  if (n === "cozy") return "/local/noctis/cozy.webp";
  const e = Xt.get(n);
  if (e) return e;
  const t = Array.from({ length: 18 }, (r, s) => k(s * 47, 154 + s * 73 % 107, 49, 225, "#303653") + k(s * 47 + 13, 184 + s * 73 % 107, 5, 10, "#f9c68a")).join(""), i = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#172451"/><stop offset=".45" stop-color="#a67f9c"/><stop offset=".62" stop-color="#ffbb85"/><stop offset="1" stop-color="#392b50"/></linearGradient>
      <linearGradient id="oak" x2="1" y2=".3"><stop stop-color="#442e36"/><stop offset="1" stop-color="#bc8056"/></linearGradient>
      <linearGradient id="cloth" x2=".2" y2="1"><stop stop-color="#7795a7"/><stop offset="1" stop-color="#283650"/></linearGradient>
      <radialGradient id="wall"><stop stop-color="#956350"/><stop offset="1" stop-color="#17192e"/></radialGradient>
    </defs>${k(0, 0, 800, 450, pt)}<circle cx="663" cy="104" r="36" fill="#ffe5c7"/>${t}
    ${n === "terrasse" ? "" : k(-117, -240, 635, 611, "url(#wall)") + k(532, 0, 10, 375, H) + k(738, 0, 14, 375, H)}
    ${k(0, 368, 800, 83, H)}<ellipse cx="485" cy="392" rx="298" ry="35" fill="#282437"/>
    ${_n}${ze[n][1]}${xn}</svg>`, o = `data:image/svg+xml,${encodeURIComponent(i)}`;
  return Xt.set(n, o), o;
}
function yi(n, e = !1) {
  if (Je(n, e)) return !0;
  if (typeof n != "string" || !/^\/(?![\\/])|^https:\/\//i.test(n) || /[\s\\]/.test(n)) return !1;
  try {
    const t = new URL(n, "https://home.invalid");
    return !t.username && !t.password;
  } catch {
    return !1;
  }
}
function An(n) {
  if (n === void 0) return;
  if (!V(n) || n.scene !== void 0 && (typeof n.scene != "string" || !Object.hasOwn(ze, n.scene) || n.url !== void 0) || n.url !== void 0 && !yi(n.url, !0)) throw new Error("Image Noctis invalide.");
  if (n.cozy !== void 0 && (typeof n.cozy != "string" || !Object.hasOwn(Me, n.cozy) || n.url !== void 0 || n.scene !== void 0)) throw new Error("Illustration Cozy inconnue.");
  const e = n.cozy;
  if (n.sources !== void 0 && (!Array.isArray(n.sources) || n.sources.length > (e === "salon-rustique" ? 5 : 4) || n.sources.some((t, i) => typeof t != "string" || t && (!/^(light|binary_sensor)\.[a-z0-9_]+$/.test(t) || !t.startsWith(`${$i(e, i)}.`)))))
    throw new Error("Sources Cozy invalides.");
  if ($n(n.zones), n.interactive !== void 0 && typeof n.interactive != "boolean")
    throw new Error("Éclairage visuel invalide.");
  for (const t of ["x", "y", "shade", "zoom", "opacity"]) {
    const i = n[t];
    if (i !== void 0 && (typeof i != "number" || !Number.isFinite(i) || (t === "zoom" ? i < 100 || i > 300 : i < 0 || i > 100))) throw new Error(`Image : ${t} invalide.`);
  }
}
function Qt(n, e) {
  const t = n.cozy ? Ze(n.cozy) : n.scene ? mt(n.scene) : n.url;
  if (!t) return f;
  const i = n.x ?? 50, o = n.y ?? 50;
  return Pe(t, p`<div class="scene" aria-hidden="true" style=${K({
    "--veil": String((n.shade ?? (n.cozy === "salon-rustique" ? 0 : 8)) / 100)
  })}>
    <div class="plane" style=${K({
    left: `${i}%`,
    top: `${o}%`,
    transformOrigin: `${i}% ${o}%`,
    transform: `translate(${-i}%,${-o}%) scale(${(n.zoom ?? 100) / 100})`,
    opacity: String((n.opacity ?? 100) / 100)
  })}>
      <img alt="" src=${t} decoding="async" loading="lazy" referrerpolicy="no-referrer"
        @load=${(r) => {
    const s = r.currentTarget, c = s.parentElement;
    s.naturalHeight && c && (c.style.setProperty("--ratio", String(s.naturalWidth / s.naturalHeight)), c.setAttribute("data-ready", ""));
  }}>
      ${n.zones?.map((r, s) => {
    const c = e[s], a = r.mask ?? r.layer, h = a ? `url("${a}")` : void 0;
    return p`<div class="emitter" data-kind=${r.layer ? "layer" : r.mask ? "mask" : "halo"}
          style=${K({
      left: `${r.x}%`,
      top: `${r.y}%`,
      width: `${r.extent}%`,
      height: `${r.extent}%`,
      transform: a ? `translate(-${r.anchor_x ?? 50}%,-${r.anchor_y ?? 50}%)` : void 0,
      color: c.color,
      opacity: String(c.power),
      maskImage: r.mask ? h : void 0,
      backgroundImage: r.layer ? h : void 0
    })}></div>`;
  })}
    </div>
  </div>`);
}
const Sn = he`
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
`, We = {
  auto: "Automatique",
  full: "Complet",
  compact: "Compact",
  value: "Valeur seule",
  icon: "Icône (et valeur numérique)",
  symbol: "Icône seule",
  console: "Console (détails seulement)",
  hidden: "Masqué"
}, gt = { text: "Libellé et valeur", icon: "Icône seule", both: "Libellé, icône et valeur" };
function W(n) {
  return n?.visible !== !1 && n?.mode !== "hidden";
}
function ee(n) {
  return W(n) && n?.mode !== "console";
}
function wi(n, e) {
  if (!V(n)) throw new Error(`Réglages invalides : ${e}.`);
  const { mode: t, icon: i } = n;
  if (t !== void 0 && (typeof t != "string" || !Object.hasOwn(We, t)))
    throw new Error(`Mode de rendu invalide : ${e}.`);
  if (i !== void 0 && typeof i != "string") throw new Error(`Le champ icon doit être un texte : ${e}.`);
  if (n.visible !== void 0 && typeof n.visible != "boolean")
    throw new Error(`Visibilité invalide : ${e}.`);
  if (n.content !== void 0 && (typeof n.content != "string" || !Object.hasOwn(gt, n.content)))
    throw new Error(`Contenu invalide : ${e}.`);
}
const ke = {
  heat: "Chauffage",
  cool: "Climatisation",
  heat_cool: "Chauffage et climatisation",
  auto: "Automatique",
  dry: "Déshumidification",
  fan_only: "Ventilation"
}, _i = {
  show_power: "Commande : marche / arrêt",
  show_brightness: "Commande : régler la luminosité",
  show_color: "Commande : régler la couleur",
  show_color_temperature: "Commande : régler la température de couleur"
}, xi = {
  show_mode: "Mode actuel",
  show_current_temperature: "Température mesurée",
  show_target_temperature: "Consigne actuelle",
  show_setpoint: "Régler la consigne",
  show_turn_on: "Bouton Marche",
  show_turn_off: "Bouton Arrêt"
}, te = {
  power: { label: "État de la lumière", compactLabel: "État", icon: "mdi:lightbulb-outline", numeric: !1 },
  brightness: { label: "Luminosité", compactLabel: "Lum.", icon: "mdi:brightness-6", numeric: !0 },
  color: { label: "Couleur", compactLabel: "Couleur", icon: "mdi:palette", numeric: !1 },
  color_temperature: { label: "Température de couleur", compactLabel: "Temp. coul.", icon: "mdi:thermometer", numeric: !0 }
}, ce = {
  mode: { label: "Mode", compactLabel: "Mode", icon: "mdi:thermostat", numeric: !1 },
  current_temperature: { label: "Température mesurée", compactLabel: "Temp.", icon: "mdi:thermometer", numeric: !0 },
  target_temperature: { label: "Consigne", compactLabel: "Consigne", icon: "mdi:thermometer-check", numeric: !0 }
};
function ne(n, e) {
  return typeof e == "string" && e.startsWith(`${n}.`) && /^[a-z]+\.[a-z0-9_]+$/.test(e);
}
function Cn(n) {
  const { lighting: e, climate: t } = n;
  for (const [i, o, r, s] of [
    [e, _i, te, "Éclairages"],
    [t, xi, ce, "Chauffage / climatisation"]
  ])
    if (i !== void 0) {
      if (!V(i) || ["enabled", i === e ? "show_indicator" : "hide_icon_when_off", ...Object.keys(o)].some(
        (c) => i[c] !== void 0 && typeof i[c] != "boolean"
      )) throw new Error(`Réglages invalides : ${s}.`);
      if (i.readings !== void 0) {
        if (!V(i.readings)) throw new Error(`Réglages d’affichage invalides : ${s}.`);
        for (const [c, a] of Object.entries(i.readings)) {
          if (!Object.hasOwn(r, c)) throw new Error(`Information inconnue : ${c}.`);
          wi(a, c);
        }
      }
    }
  if (V(e) && (e.global_entity !== void 0 && !ne("light", e.global_entity) || e.entities !== void 0 && (!Array.isArray(e.entities) || e.entities.some((i) => !ne("light", i))))) throw new Error("Sélection d’éclairages invalide.");
  if (V(t) && (t.entity !== void 0 && !ne("climate", t.entity) || t.modes !== void 0 && (!V(t.modes) || Object.entries(t.modes).some(
    ([i, o]) => !Object.hasOwn(ke, i) || typeof o != "boolean"
  )))) throw new Error("Sélection de chauffage ou climatisation invalide.");
}
const Ne = "noctis-room-card", ei = `custom:${Ne}`, ft = "noctis-room-card-editor", Le = [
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
], ki = {
  auto: "Automatique",
  horizontal: "Horizontale",
  vertical: "Verticale",
  manual: "Verticale (réglage historique)"
}, Ai = {
  bottom: "Bandeau inférieur",
  overlay: "Bandeau inférieur superposé",
  side: "Latérale",
  auto: "Automatique"
}, Si = {
  area: "Icône de la zone Home Assistant",
  light: "Icône de l’entité éclairage",
  custom: "Icône personnalisée",
  none: "Aucune icône"
}, Ci = {
  none: "Aucun",
  uniform: "Uniforme",
  horizontal: "Dégradé horizontal",
  halo: "Halo",
  outline: "Contour"
}, Mt = {
  roof: { label: "Velux", open: "mdi:window-open-variant", closed: "mdi:window-closed-variant" },
  patio: { label: "Porte-fenêtre", open: "mdi:door-sliding-open", closed: "mdi:door-sliding" },
  garage: { label: "Porte de garage", open: "mdi:garage-open", closed: "mdi:garage" }
}, Ei = {
  always: "Toujours afficher",
  open: "Uniquement si ouverte",
  hidden: "Masquer"
}, we = {
  doors: "Portes",
  windows: "Fenêtres",
  presence: "Présence",
  temperature: "Température",
  humidity: "Humidité",
  climate: "Chauffage / climatisation",
  lighting: "Éclairage"
}, ti = Object.keys(we);
function Mi(n, e = !1) {
  const t = n.indicator_order ?? [], i = e ? [...ti.slice(0, -2), "lighting", "climate"] : ti;
  return [...t, ...i.filter((o) => !t.includes(o))];
}
function Te(n) {
  const e = n.background;
  return n.mode ?? (e?.cozy || e?.scene || e?.url ? "immersive" : "standard");
}
function Oe(n) {
  return n.room_icon ?? (n.show_area_icon === !1 ? "none" : n.area_icon?.trim() ? "custom" : "area");
}
const bt = "auto", En = /^[a-z0-9_]+\.[a-z0-9_]+$/;
function je(n, e) {
  return e.startsWith(`${n.domain}.`) || "coverClasses" in n && e.startsWith("cover.");
}
function zi(n) {
  if (!V(n) || n.type !== ei)
    throw new Error(`Type de carte attendu : ${ei}.`);
  for (const i of ["name", "area", "area_icon"])
    if (n[i] != null && typeof n[i] != "string")
      throw new Error(`Le champ ${i} doit être un texte.`);
  if (n.presentation !== void 0 && (typeof n.presentation != "string" || !Object.hasOwn(ki, n.presentation)))
    throw new Error("Présentation Noctis inconnue.");
  for (const i of ["show_name", "show_area", "show_area_icon", "show_temperature_trend", "show_more", ...Le.map(({ field: o }) => o)])
    if (n[i] !== void 0 && typeof n[i] != "boolean")
      throw new Error(`Le champ ${i} doit être un booléen.`);
  if (n.metrics !== void 0) {
    if (!V(n.metrics)) throw new Error("Le champ metrics doit être un objet.");
    for (const i of Le) {
      const o = n.metrics[i.key];
      if (o === void 0) continue;
      if (!V(o)) throw new Error(`Réglages invalides : ${i.label}.`);
      if (wi(o, i.label), o.opening_icon !== void 0 && (i.key !== "doors" && i.key !== "windows" || typeof o.opening_icon != "string" || !Object.hasOwn(Mt, o.opening_icon)))
        throw new Error(`Pictogramme d’ouverture invalide : ${i.label}.`);
      if (o.opening_visibility !== void 0 && (!("coverClasses" in i) || typeof o.opening_visibility != "string" || !Object.hasOwn(Ei, o.opening_visibility)))
        throw new Error(`Visibilité d’ouverture invalide : ${i.label}.`);
      if (o.show_trend !== void 0 && (i.key !== "temperature" || typeof o.show_trend != "boolean"))
        throw new Error(`Tendance invalide : ${i.label}.`);
      if (zt(i) && o.precision !== void 0 && (typeof o.precision != "number" || !Number.isInteger(o.precision) || o.precision < 0 || o.precision > 6)) throw new Error("La précision de température doit être comprise entre 0 et 6.");
      const r = o.entities;
      if (r !== void 0 && (!Array.isArray(r) || i.domain === "sensor" && r.length > 1 || r.some((s) => typeof s != "string" || !En.test(s) || !je(i, s))))
        throw new Error(`Sélection d’entités invalide : ${i.label}.`);
    }
  }
  if (Cn(n), n.indicator_order !== void 0 && (!Array.isArray(n.indicator_order) || n.indicator_order.some((i) => typeof i != "string" || !Object.hasOwn(we, i)) || new Set(n.indicator_order).size !== n.indicator_order.length)) throw new Error("Ordre des indicateurs invalide.");
  if (n.mode !== void 0 && n.mode !== "standard" && n.mode !== "immersive") throw new Error("Mode inconnu.");
  if (n.band !== void 0 && (typeof n.band != "string" || !Object.hasOwn(Ai, n.band)))
    throw new Error("Bandeau inconnu.");
  if (n.room_icon !== void 0 && (typeof n.room_icon != "string" || !Object.hasOwn(Si, n.room_icon)))
    throw new Error("Source de l’icône principale inconnue.");
  if (n.illumination !== void 0 && (typeof n.illumination != "string" || !Object.hasOwn(Ci, n.illumination))) throw new Error("Style d’illumination inconnu.");
  if (n.illumination_intensity !== void 0 && (typeof n.illumination_intensity != "number" || !Number.isFinite(n.illumination_intensity) || n.illumination_intensity < 0 || n.illumination_intensity > 100)) throw new Error("Intensité de l’illumination : de 0 à 100 %.");
  if (An(n.background), n.title_size !== void 0 && (typeof n.title_size != "number" || !Number.isFinite(n.title_size) || n.title_size < 14 || n.title_size > 36)) throw new Error("Taille du titre : de 14 à 36 px.");
  const e = { ...n }, t = e.background;
  return e.mode === "immersive" && !t?.cozy && !t?.scene && !t?.url && (e.background = { ...t, cozy: "salon" }), n.name == null && delete e.name, n.area == null && delete e.area, n.area_icon == null && delete e.area_icon, e;
}
function zt(n) {
  return n.key === "temperature";
}
function Mn(n) {
  return Le.filter((e) => {
    const t = n.metrics?.[e.key];
    return vt(n, e) && W(t) && t?.opening_visibility !== "hidden";
  });
}
function ii(n) {
  return (n?.metrics?.temperature?.show_trend ?? n?.show_temperature_trend) !== !1;
}
function vt(n, { key: e, field: t }) {
  return n[t] ?? (e !== "doors" && e !== "windows");
}
const ni = (n, e, t) => {
  const i = /* @__PURE__ */ new Map();
  for (let o = e; o <= t; o++) i.set(n[o], o);
  return i;
}, me = et(class extends tt {
  constructor(n) {
    if (super(n), n.type !== le.CHILD) throw Error("repeat() can only be used in text expressions");
  }
  dt(n, e, t) {
    let i;
    t === void 0 ? t = e : e !== void 0 && (i = e);
    const o = [], r = [];
    let s = 0;
    for (const c of n) o[s] = i ? i(c, s) : s, r[s] = t(c, s), s++;
    return { values: r, keys: o };
  }
  render(n, e, t) {
    return this.dt(n, e, t).values;
  }
  update(n, [e, t, i]) {
    const o = bn(n), { values: r, keys: s } = this.dt(e, t, i);
    if (!Array.isArray(o)) return this.ut = s, r;
    const c = this.ut ??= [], a = [];
    let h, d, l = 0, u = o.length - 1, m = 0, g = r.length - 1;
    for (; l <= u && m <= g; ) if (o[l] === null) l++;
    else if (o[u] === null) u--;
    else if (c[l] === s[m]) a[m] = pe(o[l], r[m]), l++, m++;
    else if (c[u] === s[g]) a[g] = pe(o[u], r[g]), u--, g--;
    else if (c[l] === s[g]) a[g] = pe(o[l], r[g]), Ce(n, a[g + 1], o[l]), l++, g--;
    else if (c[u] === s[m]) a[m] = pe(o[u], r[m]), Ce(n, o[l], o[u]), u--, m++;
    else if (h === void 0 && (h = ni(s, m, g), d = ni(c, l, u)), h.has(c[l])) if (h.has(c[u])) {
      const b = d.get(s[m]), y = b !== void 0 ? o[b] : null;
      if (y === null) {
        const v = Ce(n, o[l]);
        pe(v, r[m]), a[m] = v;
      } else a[m] = pe(y, r[m]), Ce(n, o[l], y), o[b] = null;
      m++;
    } else ct(o[u]), u--;
    else ct(o[l]), l++;
    for (; m <= g; ) {
      const b = Ce(n, a[g + 1]);
      pe(b, r[m]), a[m++] = b;
    }
    for (; l <= u; ) {
      const b = o[l++];
      b !== null && ct(b);
    }
    return this.ut = s, Et(n, a), G;
  }
});
function zn(n, e) {
  return p`
    <ha-card>
      <div class="viewport" role="group" aria-label=${n}>${e}</div>
    </ha-card>
  `;
}
const Tn = he`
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
`, Ti = he`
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
function On(n) {
  return n >= 225 && n < 410;
}
function oi(n, e, t, i) {
  const { width: o, height: r } = n, s = o >= 148 && r >= 100 && (e === "side" || e === "auto" && r > o * 1.35), c = i && (e === "overlay" || !s && r < 114), a = s ? Math.min(132, Math.floor(o * 0.36)) : o, h = Math.max(0, Math.min(5, Math.floor((Math.min(a, r) - 44) / 2))), d = Math.max(0, a - 2 * h), l = 47, u = !s && !i, m = s ? Math.floor((r - 2 * h + 3) / l) : Math.max(1, Math.min(2, Math.floor((r * (i ? 0.4 : 1) - (u ? 0 : 2 * h) + 3) / l))), g = t.reduce((S, M) => S + (M.preferred ?? M.width) + 3, -3), b = !s && !i && m > 1 && On(o) && t.length > 1 && g > d, y = /* @__PURE__ */ new Map(), v = () => {
    const S = [[]];
    let M = d;
    for (const { key: N } of t) {
      const P = y.get(N);
      if (P === void 0) continue;
      const D = S.at(-1);
      (M < P || s && D.length || b && D[0] === "title") && (S.push([]), M = d), S.at(-1).push(N), M -= P + 3;
    }
    return S;
  }, A = [...t].sort((S, M) => S.priority - M.priority);
  for (const { key: S, minimum: M } of A)
    S !== "more" && M > d || (y.set(S, Math.min(M, d)), v().length > m && y.delete(S));
  const w = v().length;
  for (const { key: S, width: M, alternatives: N } of A) {
    const P = y.get(S);
    if (P !== void 0) {
      for (const D of N ?? [M])
        if (!(D > d)) {
          if (y.set(S, D), v().length <= w) break;
          y.set(S, P);
        }
    }
  }
  const z = A.find((S) => S.fallback);
  !y.size && z && d > 0 && y.set(z.key, d);
  const x = y.size ? v() : [], C = x.length * l - 3, R = u ? Math.max(0, Math.min(h, Math.floor((r - C) / 2))) : h, T = x.length ? s ? a : Math.min(r, C + R * 2) : 0;
  return { rows: x, widths: y, side: s, overlay: c, padding: h, blockPadding: R, size: T };
}
const In = he`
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
    padding:0 3px; font-size:14px; gap:3px; font-variant-numeric:tabular-nums;
  }
  .band .metric-body ha-icon { color:inherit }
  .band .metric-body { min-width:0; justify-content:center }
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
  .metric[data-opening=unavailable] ha-icon { color:color-mix(in srgb,#9a8fd4 70%,var(--noctis-text)) }
  .trend { display:grid; place-items:center; flex:0 0 14px; color:var(--noctis-muted) }
  .trend[data-trend=up] { color:color-mix(in srgb,#ee8241 72%,var(--noctis-text)) }
  .trend[data-trend=down] { color:color-mix(in srgb,#5394df 72%,var(--noctis-text)) }
  .band .trend ha-icon { --mdc-icon-size:14px; --ha-icon-display-size:14px }
  .band .more { font-size:min(21px,75cqmin); padding-bottom:min(6px,10cqmin); font-weight:700 }
  .band .more[data-error] { color:var(--noctis-focus); font-size:16px; padding:0 }
  .room-summary { display:grid; margin-top:10px; gap:4px; overflow-wrap:anywhere }
  .room-summary button { width:100%; height:auto; min-height:44px; padding:6px 10px; justify-content:start; text-align:start }
  .room-summary button:disabled { background:none; opacity:1 }
`, U = {
  padding: 4,
  gap: 3,
  titleHeight: 20,
  areaHeight: 16,
  metricHeight: 24
};
function qn({ width: n, height: e }, t, i, o, r) {
  const { padding: s, gap: c, titleHeight: a, areaHeight: h, metricHeight: d } = U, l = n - 2 * s, u = e - 2 * s, m = Math.max(0, Math.floor((u + c) / (d + c))), g = i === "vertical" || i === "manual", b = (v) => {
    const A = (l - (v - 1) * c) / v, w = t.flatMap(({ widths: N }, P) => {
      const D = N.findIndex((q) => q <= A);
      return D < 0 ? [] : [{ index: P, variant: D }];
    }).slice(0, v * m), z = Math.min(v, Math.max(1, w.length)), x = Math.ceil(w.length / z);
    let C = u - x * d - Math.max(0, x - 1) * c;
    const R = a + (w.length ? c : 0), T = o && l >= 28 && C >= R;
    T && (C -= R);
    const S = h + (T || w.length ? c : 0), M = r && l >= 28 && C >= S;
    return {
      columns: z,
      visible: w,
      showTitle: T,
      showArea: M,
      degradation: w.reduce((N, { variant: P }) => N + P, 0)
    };
  };
  let y = b(1);
  for (let v = 2; v <= t.length; v++) {
    const A = b(v), w = A.visible.length - y.visible.length, z = Number(A.showTitle) - Number(y.showTitle), x = (A.columns - y.columns) * (g ? -1 : 1), C = y.degradation - A.degradation;
    (w || z || (i === "auto" ? C || x : x || C) || Number(A.showArea) - Number(y.showArea)) > 0 && (y = A);
  }
  return y;
}
function ae(n, e = !1, t = "") {
  return p`
    ${n.icon ? p`
      <span class="icon">
        ${e ? f : p`
          <ha-icon .icon=${n.icon}></ha-icon>
          ${n.statusIcon ? p`<ha-icon class="status" .icon=${n.statusIcon}></ha-icon>` : f}
        `}
      </span>
    ` : f}
    ${n.label ? p`<span class="label">${n.label}${n.value ? t : ""}</span>` : f}
    ${n.value ? p`<bdi class="value">${n.value}</bdi>` : f}
  `;
}
function Ke(n, e, t, i = !1) {
  const o = t?.content ?? "text", r = t?.mode === "console" ? "full" : t?.mode ?? "auto", s = { icon: e.icon, statusIcon: e.statusIcon };
  if (!W(t)) return [];
  if (r === "symbol") return [{ kind: "icon", ...s }];
  if (r === "value")
    return dt(e, i);
  if (r === "icon" || o === "icon") {
    if (n.domain === "sensor") {
      const l = dt(e, i);
      return [...l.map((u) => ({ ...u, ...s })), ...l];
    }
    return [{ kind: "icon", ...s }];
  }
  const c = [], a = { kind: "full", label: n.label, value: e.value }, h = { kind: "compact", label: n.compactLabel, value: e.compactValue };
  o === "both" && r !== "compact" && c.push({ ...a, ...s }), r === "full" && c.push(a), o === "both" && c.push({ ...h, ...s }), r === "auto" && c.push(a), c.push(h);
  const d = dt(e, i);
  return o === "both" && n.domain === "sensor" && c.push(...d.map((l) => ({ ...l, ...s }))), c.push(...d), o === "both" && n.domain !== "sensor" && c.push({ kind: "icon", ...s }), c;
}
function dt(n, e) {
  const t = [{ kind: "value", value: n.value }];
  return (e || n.compactValue !== n.value) && t.push({ kind: "value", value: n.compactValue }), t;
}
function ve(n) {
  if (!V(n) || typeof n.state != "string")
    return;
  const e = n.state.trim();
  return e && e !== "unknown" && e !== "unavailable" ? e : void 0;
}
const si = /* @__PURE__ */ new WeakMap();
function Oi(n, e) {
  const t = n?.entities;
  if (!t || !e || !O(n.areas, e)) return [];
  let i = si.get(t);
  if (!i || i.devices !== n.devices) {
    const o = /* @__PURE__ */ new Map();
    for (const r of Object.keys(t).sort()) {
      const s = t[r];
      if (!s || s.hidden || s.entity_category || !/^(sensor|binary_sensor|cover|light)\./.test(r)) continue;
      const c = s.area_id || O(n.devices, s.device_id)?.area_id;
      if (!c) continue;
      const a = o.get(c);
      a ? a.push(r) : o.set(c, [r]);
    }
    i = { devices: n.devices, ids: o }, si.set(t, i);
  }
  return i.ids.get(e) ?? [];
}
function Rn(n, e) {
  const t = /* @__PURE__ */ new Map();
  for (const i of Oi(n, e)) {
    if (i.startsWith("light.")) continue;
    const o = O(n?.states, i), r = o?.attributes.device_class;
    typeof r == "string" && r ? t.set(i, r) : ve(o) === void 0 && t.set(i, void 0);
  }
  return t;
}
function Ii(n, e, t) {
  return je(n, e) ? (e.startsWith("cover.") && "coverClasses" in n ? n.coverClasses : n.classes).some((o) => o === t) : !1;
}
function Pn(n, e) {
  return Object.entries(n?.states ?? {}).flatMap(([t, i]) => {
    if (!i || !je(e, t)) return [];
    const o = i.attributes.friendly_name;
    return [{
      id: t,
      label: typeof o == "string" && o !== t ? `${o} (${t})` : t,
      matching: Ii(e, t, i.attributes.device_class)
    }];
  }).sort((t, i) => Number(i.matching) - Number(t.matching) || t.label.localeCompare(i.label));
}
function qi(n, e, t, i) {
  const o = new Intl.NumberFormat(n?.locale?.language || "fr", {
    minimumFractionDigits: t,
    maximumFractionDigits: t
  }).format(e);
  return typeof i == "string" && i ? `${o} ${i}` : o;
}
function Nn(n, e, t) {
  const i = ve(e);
  if (!e || i === void 0 || !Number.isFinite(Number(i))) return;
  const o = e.attributes.unit_of_measurement;
  return t !== void 0 ? qi(n, Number(i), t, o) : n?.formatEntityState?.(e) || (typeof o == "string" && o ? `${i} ${o}` : i);
}
function Ln(n, e) {
  const t = ve(e);
  if (n.startsWith("cover.")) {
    if (t === "closed") return !1;
    if (t === "open" || t === "opening" || t === "closing") return !0;
  } else {
    if (t === "on") return !0;
    if (t === "off") return !1;
  }
}
function jn(n, e, t, i, o, r) {
  const s = {
    value: "Indisponible",
    compactValue: "Indisp.",
    icon: "mdi:help-circle-outline",
    unavailable: !0
  }, c = n?.connected !== !1, a = "preferred" in e ? i?.[e.preferred] : void 0, h = t?.entities ?? (a ? [a] : Array.from(o).filter(([v, A]) => A === void 0 ? e.domain !== "sensor" && je(e, v) : Ii(e, v, A)).map(([v]) => v)), d = h.map((v) => O(n?.states, v)), l = t?.icon?.trim();
  if (e.domain === "sensor") {
    for (const [v, A] of d.entries()) {
      const w = Nn(n, A, zt(e) ? t?.precision ?? 1 : void 0);
      if (w !== void 0)
        return r?.push(h[v]), c ? { value: w, compactValue: w, icon: l || e.icon, unavailable: !1 } : s;
    }
    return h.length && r?.push(h[0]), s;
  }
  const u = h.map((v, A) => Ln(v, d[A]));
  r?.push(...h);
  const m = u.includes(!0), g = "coverClasses" in e, b = t?.opening_icon ? Mt[t.opening_icon] : void 0;
  if (!c || !m && (!u.length || u.includes(void 0))) {
    const v = g && c && d.length > 0 && d.every((z) => z && z.state !== "unavailable"), A = g ? {
      ...s,
      opening: v ? "unknown" : "unavailable",
      ...v ? { value: "Inconnu", compactValue: "Inconnu" } : { icon: "mdi:alert-circle-outline" }
    } : s, w = b?.closed ?? l;
    return w ? { ...A, icon: w, statusIcon: A.icon } : A;
  }
  const y = m ? b?.open ?? e.icon : b?.closed ?? e.inactiveIcon;
  return {
    value: m ? e.active : e.inactive,
    compactValue: m ? e.compactActive : e.compactInactive,
    icon: b ? y : l || y,
    statusIcon: !b && l ? y : void 0,
    unavailable: !1,
    active: m,
    opening: g ? m ? "open" : "closed" : void 0
  };
}
const B = et(class extends tt {
  constructor(n) {
    if (super(n), n.type !== le.PROPERTY && n.type !== le.ATTRIBUTE && n.type !== le.BOOLEAN_ATTRIBUTE) throw Error("The `live` directive is not allowed on child or event bindings");
    if (!gn(n)) throw Error("`live` bindings can only contain a single expression");
  }
  render(n) {
    return n;
  }
  update(n, [e]) {
    if (e === G || e === f) return e;
    const t = n.element, i = n.name;
    if (n.type === le.PROPERTY) {
      if (e === t[i]) return G;
    } else if (n.type === le.BOOLEAN_ATTRIBUTE) {
      if (!!e === t.hasAttribute(i)) return G;
    } else if (n.type === le.ATTRIBUTE && t.getAttribute(i) === e + "") return G;
    return Et(n), e;
  }
});
function fe(n, e, t, i, o = i, r) {
  if (!W(t)) return;
  const s = t?.icon?.trim(), c = { ...e, domain: e.numeric ? "sensor" : "binary_sensor" }, a = {
    value: i,
    compactValue: o,
    icon: s || r || e.icon,
    statusIcon: s ? r : void 0,
    unavailable: i === "Indisponible"
  };
  a.unavailable && (a.icon = "mdi:help-circle-outline");
  const h = { ...t, content: t?.content ?? (s || e === ce.mode ? "both" : "text") }, [d] = Ke(c, a, h), [l] = !t?.mode || t.mode === "auto" ? Ke(c, a, { ...h, mode: "compact" }) : [d], u = e === ce.mode ? "mode" : e === ce.target_temperature ? "setpoint" : e === ce.current_temperature ? "equipment-temperature" : e === te.power ? "power" : e === te.brightness ? "brightness" : e === te.color_temperature ? "color-temperature" : void 0;
  n.readings.push({
    kind: u,
    inline: ee(t),
    automatic: !t?.content && (!t?.mode || t.mode === "auto"),
    description: `${c.label} : ${i}`,
    normal: d,
    narrow: l,
    powerIcon: e === te.power && !s && !t?.content && (!t?.mode || t.mode === "auto") ? r : void 0
  });
}
const Hn = ["brightness", "color_temp", "hs", "xy", "rgb", "rgbw", "rgbww", "white"], Tt = ["hs", "xy", "rgb", "rgbw", "rgbww"], Be = { targetTemperature: 1, targetRange: 2, turnOff: 128, turnOn: 256 }, Un = {
  off: ["mdi:power", "#8a98ab"],
  heat: ["mdi:fire", "#ec783a"],
  cool: ["mdi:snowflake", "#459ded"],
  auto: ["mdi:thermostat-auto", "#38b98b"],
  heat_cool: ["mdi:sun-snowflake", "#a68aef"],
  fan_only: ["mdi:fan", "#30adbc"],
  dry: ["mdi:water-percent", "#cc81bb"]
};
function Ri(n) {
  return O(Un, n) ?? ["mdi:thermostat", "#94a3b8"];
}
function J(n) {
  return typeof n == "number" && Number.isFinite(n) ? n : void 0;
}
function Pi(n) {
  return Array.isArray(n) ? n.filter((e) => typeof e == "string") : [];
}
function Ni(n, e, t, i, o, r) {
  const s = J(i), c = J(o);
  if (s === void 0 || c === void 0 || c < s) return;
  const a = J(t);
  return { type: "number", key: n, label: e, value: a !== void 0 && a >= s && a <= c ? a : void 0, min: s, max: c, step: r };
}
function $t(n) {
  return Array.isArray(n) && n.length === 3 && n.every(
    (e) => typeof e == "number" && Number.isInteger(e) && e >= 0 && e <= 255
  ) ? n : void 0;
}
function ri(n) {
  return `#${n.map((e) => e.toString(16).padStart(2, "0")).join("")}`;
}
function Dn(n, e) {
  const t = String(n.attributes.color_mode), i = $t(e), o = $t(n.attributes.rgb_color);
  if (n.state !== "on" || !Tt.includes(t) || !i || !o) return !1;
  const r = t === "hs" || t === "xy", s = (h) => r ? Math.max(...h) / 255 : 1, c = s(o), a = s(i);
  return c > 0 && a > 0 && o.every(
    (h, d) => Math.abs(h / c - i[d] / a) <= 2
  );
}
function Bn(n) {
  return n === "off" ? "Arrêt" : Object.hasOwn(ke, n) ? ke[n] : n;
}
function Ot(n, e, t) {
  const i = t.global_entity, o = [...new Set(t.entities ?? Oi(n, e))].filter((r) => r !== i && ne("light", r)).map((r) => ({ id: r, global: !1 }));
  return ne("light", i) && o.unshift({ id: i, global: !0 }), o;
}
function Li(n) {
  const e = Pi(n?.attributes.supported_color_modes);
  if (e.length)
    return {
      show_brightness: e.some((t) => Hn.includes(t)),
      show_color: e.some((t) => Tt.includes(t)),
      show_color_temperature: e.includes("color_temp")
    };
}
function ji(n) {
  const e = Array.isArray(n?.attributes.hvac_modes) ? Pi(n.attributes.hvac_modes) : void 0, t = J(n?.attributes.supported_features), i = (o) => t === void 0 ? void 0 : !!(t & o);
  return {
    modes: e,
    single: i(Be.targetTemperature),
    range: i(Be.targetRange),
    on: i(Be.turnOn),
    off: i(Be.turnOff)
  };
}
function Vn(n, e, t) {
  const i = e.attributes, o = Li(e), r = e.state === "on", s = r ? "Allumé" : "Éteint", c = n.readings?.power;
  if (W(c) && (t.power = r ? "on" : "off"), t.compactIcon = c?.icon && ee(c) ? c.icon : r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline", r && n.show_indicator !== !1 && (t.indicator = "#ffc26e"), fe(
    t,
    te.power,
    c,
    s,
    s,
    r ? "mdi:lightbulb-on" : "mdi:lightbulb-off-outline"
  ), n.show_power !== !1) {
    const a = W(c) ? [r ? "off" : "on"] : ["on", "off"];
    for (const h of a)
      t.commands.push({
        key: h,
        label: h === "on" ? "Allumer" : "Éteindre",
        service: `turn_${h}`,
        confirmed: (d) => d.state === h
      });
  }
  if (o?.show_brightness) {
    const a = J(i.brightness), h = a === void 0 ? void 0 : Math.max(1, Math.round(a * 100 / 255));
    e.state === "on" && h !== void 0 && (ee(n.readings?.brightness) && (t.compactValue = `${h}%`), fe(t, te.brightness, n.readings?.brightness, `${h} %`)), n.show_brightness !== !1 && t.commands.push({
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
        value: W(n.readings?.brightness) ? h : void 0
      }],
      confirmed: (d, l) => d.state === "on" && typeof l.brightness_pct == "number" && Math.abs((J(d.attributes.brightness) ?? -255) - l.brightness_pct * 255 / 100) <= 1
    });
  }
  if (o?.show_color) {
    const a = Tt.includes(String(i.color_mode)) ? $t(i.rgb_color) : void 0;
    e.state === "on" && a && fe(t, te.color, n.readings?.color, ri(a)), n.show_color !== !1 && t.commands.push({
      key: "color",
      label: "Appliquer la couleur",
      service: "turn_on",
      fields: [{
        type: "color",
        key: "rgb_color",
        label: "Couleur",
        value: a && W(n.readings?.color) ? ri(a) : void 0
      }],
      confirmed: (h, d) => Dn(h, d.rgb_color)
    });
  }
  if (o?.show_color_temperature) {
    const a = i.color_mode === "color_temp" ? J(i.color_temp_kelvin) : void 0, h = Ni(
      "color_temp_kelvin",
      "Température de couleur (K)",
      W(n.readings?.color_temperature) ? a : void 0,
      i.min_color_temp_kelvin,
      i.max_color_temp_kelvin,
      1
    );
    e.state === "on" && a !== void 0 && fe(t, te.color_temperature, n.readings?.color_temperature, `${a} K`), n.show_color_temperature !== !1 && h && t.commands.push({
      key: "color_temperature",
      label: "Appliquer la température de couleur",
      service: "turn_on",
      fields: [h],
      confirmed: (d, l) => d.state === "on" && d.attributes.color_mode === "color_temp" && d.attributes.color_temp_kelvin === l.color_temp_kelvin
    });
  }
}
function Fn(n, e, t, i, o) {
  const r = i.attributes, s = ji(i), c = s.modes ?? [], a = s.range && (!s.single || i.state === "heat_cool"), h = s.single && i.state !== "heat_cool" && !a, d = typeof r.temperature_unit == "string" ? r.temperature_unit : n?.config?.unit_system?.temperature, l = (g) => {
    const b = J(r[g]);
    return b === void 0 ? "Indisponible" : qi(n, b, t, d);
  }, u = e.show_mode !== !1 && W(e.readings?.mode), m = e.show_target_temperature !== !1 && W(e.readings?.target_temperature);
  if (u) {
    const g = Bn(i.state), [b, y] = Ri(i.state);
    o.mode = { key: i.state, label: g, color: y }, o.compactIcon = e.readings?.mode?.icon || b, fe(o, ce.mode, e.readings?.mode, g, g, b);
  }
  if (e.show_current_temperature !== !1 && fe(o, ce.current_temperature, e.readings?.current_temperature, l("current_temperature")), m && (a || h) && (ee(e.readings?.target_temperature) && i.state !== "off" && !a && J(r.temperature) !== void 0 && (o.compactValue = l("temperature").replace(/\s/g, "")), ee(e.readings?.target_temperature) && i.state !== "off" && a && J(r.target_temp_low) !== void 0 && J(r.target_temp_high) !== void 0 && (o.compactRange = [l("target_temp_low").replace(/\s/g, ""), l("target_temp_high").replace(/\s/g, "")]), fe(o, ce.target_temperature, e.readings?.target_temperature, a ? `${l("target_temp_low")} – ${l("target_temp_high")}` : l("temperature"))), e.show_turn_on !== !1 && (!u || i.state === "off") && s.on && o.commands.push({
    key: "on",
    label: "Marche",
    service: "turn_on",
    confirmed: (g) => g.state !== "off"
  }), e.show_turn_off !== !1 && (s.off || c.includes("off"))) {
    const g = s.off;
    o.commands.push({
      key: "off",
      label: "Arrêt",
      service: g ? "turn_off" : "set_hvac_mode",
      data: g ? void 0 : { hvac_mode: "off" },
      pressed: u ? i.state === "off" : void 0,
      confirmed: (b) => b.state === "off"
    });
  }
  for (const [g, b] of Object.entries(ke))
    !c.includes(g) || e.modes?.[g] === !1 || o.commands.push({
      key: `mode_${g}`,
      label: b,
      service: "set_hvac_mode",
      data: { hvac_mode: g },
      pressed: u ? i.state === g : void 0,
      confirmed: (y) => y.state === g
    });
  if (e.show_setpoint !== !1 && (a || h)) {
    const g = J(r.target_temp_step), y = (a ? [
      { key: "target_temp_low", label: "Consigne basse" },
      { key: "target_temp_high", label: "Consigne haute" }
    ] : [{ key: "temperature", label: "Consigne" }]).map(({ key: v, label: A }) => Ni(
      v,
      d ? `${A} (${d})` : A,
      m ? r[v] : void 0,
      r.min_temp,
      r.max_temp,
      g !== void 0 && g > 0 ? g : "any"
    ));
    y.every((v) => v !== void 0) && o.commands.push({
      key: a ? "range" : "temperature",
      label: "Appliquer la consigne",
      service: "set_temperature",
      fields: y.map((v) => ({ ...v, unit: d })),
      mode: i.state,
      confirmed: (v, A) => v.state === i.state && y.every(({ key: w }) => Math.abs((J(v.attributes[w]) ?? 1 / 0) - Number(A[w])) < 1e-6)
    });
  }
}
function yt(n, e, t = !1) {
  const i = [], o = (c, a, h = !1) => {
    const d = O(n?.states, a), l = n?.connected !== !1 && ve(d) !== void 0 && (c !== "light" || d?.state === "on" || d?.state === "off"), u = d?.attributes.friendly_name, m = typeof u == "string" && u.trim() ? u : a, g = {
      id: a,
      domain: c,
      label: h ? `Éclairage global : ${m}` : m,
      available: l,
      readings: [],
      commands: []
    };
    l && d && (c === "light" && e.lighting && Vn(e.lighting, d, g), c === "climate" && e.climate && Fn(n, e.climate, e.metrics?.temperature?.precision ?? 1, d, g)), (!l || g.readings.length || g.commands.length || t && (h || c === "climate")) && i.push(g);
  }, { lighting: r, climate: s } = e;
  if (r && r.enabled !== !1 && Object.keys(te).some((c) => r[`show_${c}`] !== !1 || W(r.readings?.[c])))
    for (const { id: c, global: a } of Ot(n, e.area, r)) o("light", c, a);
  return s && s.enabled !== !1 && ne("climate", s.entity) && ([
    s.show_mode !== !1 && W(s.readings?.mode),
    s.show_current_temperature !== !1 && W(s.readings?.current_temperature),
    s.show_target_temperature !== !1 && W(s.readings?.target_temperature),
    s.show_setpoint,
    s.show_turn_on,
    s.show_turn_off
  ].some((a) => a !== !1) || Object.keys(ke).some((a) => s.modes?.[a] !== !1)) && o("climate", s.entity), i;
}
function Hi(n, e, t) {
  const i = { ...n.data };
  for (const o of n.fields ?? []) {
    const r = e.get(o.key);
    if (!r?.trim()) return;
    if (o.type === "color") {
      if (!/^#[a-f0-9]{6}$/i.test(r) || r === "#000000") return;
      i[o.key] = [1, 3, 5].map((s) => Number.parseInt(r.slice(s, s + 2), 16));
    } else {
      const s = Number(r), c = o.step === "any" ? 0 : (s - o.min) / o.step, a = o.key === t && s === o.value;
      if (!Number.isFinite(s) || s < o.min || s > o.max || !a && Math.abs(c - Math.round(c)) > 1e-6) return;
      i[o.key] = s;
    }
  }
  if (!(typeof i.target_temp_low == "number" && typeof i.target_temp_high == "number" && i.target_temp_low > i.target_temp_high))
    return i;
}
function ai(n, e) {
  if (n.key !== "temperature" && n.key !== "range" || n.mode !== e.mode) return;
  const t = /* @__PURE__ */ new Map();
  let i;
  for (const o of n.fields ?? []) {
    if (o.type !== "number" || o.value === void 0) return;
    let r = o.value;
    if (o.key === e.field) {
      if (r !== e.displayed) return;
      if (o.step === "any") r += e.direction * 0.5;
      else {
        const s = (r - o.min) / o.step, c = Math.round(s), a = Math.abs(s - c) <= 1e-6 ? c + e.direction : e.direction === 1 ? Math.ceil(s) : Math.floor(s);
        r = o.min + a * o.step;
      }
      r = Number(r.toFixed(8));
    } else i = o.key;
    t.set(o.key, String(r));
  }
  if (t.has(e.field)) return Hi(n, t, i);
}
const Wn = 12e3, Gn = {
  on: "power",
  off: "power-standby",
  mode_heat: "fire",
  mode_cool: "snowflake",
  mode_heat_cool: "sun-snowflake",
  mode_auto: "autorenew",
  mode_dry: "water-minus",
  mode_fan_only: "fan"
};
function ht(n, e, t) {
  return !!(n?.callService && n.connected !== !1 && O(
    O(n.services, e),
    t
  ));
}
class Zn {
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
      const o = O(e.states, t);
      !o || ve(o) === void 0 || (i.command.mode !== void 0 && o.state !== i.command.mode ? this.invalidate(t, i, "Mode modifié. Consigne non confirmée.") : i.acknowledged && i.command.confirmed(o, i.data) && this.finish(t, i, "État confirmé."));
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
  async activate(e, t, i, o, r, s, c) {
    if (e.stopPropagation(), !e.isTrusted || !this.host.isConnected || s || !o || this.pending.has(t)) return;
    const a = r(), h = yt(a, o).find((y) => y.id === t), d = h?.commands.find((y) => y.key === i);
    if (!h || !d || d.pressed || !a?.callService || !ht(a, h.domain, d.service)) return;
    const u = e.currentTarget.closest(".command")?.querySelectorAll("input") ?? [], m = c ? ai(d, c) : Hi(d, new Map(Array.from(u, ({ name: y, value: v }) => [y, v])));
    if (!m) {
      this.report(t, "Valeur invalide. Vérifiez les limites de l’appareil.");
      return;
    }
    const g = O(a.states, t);
    if (g && d.confirmed(g, m)) {
      this.report(t, "État déjà atteint.");
      return;
    }
    const b = {
      command: d,
      data: m,
      acknowledged: !1,
      timer: setTimeout(() => this.invalidate(t, b, "État non confirmé dans le délai prévu."), Wn)
    };
    this.pending.set(t, b), this.report(t, "En attente de l’état Home Assistant…");
    try {
      if (await a.callService(h.domain, d.service, m, { entity_id: t }, !1), this.pending.get(t) !== b) return;
      b.acknowledged = !0, b.uncertain ? this.finish(t, b, b.uncertain) : this.updateStates(r());
    } catch (y) {
      const v = V(y) && ["unauthorized", "forbidden", "permission_denied"].includes(String(y.code));
      this.finish(t, b, v ? "Commande refusée : droits insuffisants." : "Échec de la commande Home Assistant.");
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
  command(e, t, i, o, r) {
    const { id: s, label: c } = e, a = this.pending.has(s), h = (u) => o(u, s, t.key), d = `${t.label} — ${c}`;
    if (!t.fields) {
      const u = e.domain === "climate" && t.key !== "on" ? Ri(t.key === "off" ? "off" : t.key.slice(5)) : void 0;
      return p`
      <button class="command action" type="button" aria-label=${d} title=${d}
        style=${u ? `--mode-accent:${u[1]}` : f}
        aria-pressed=${t.pressed === void 0 ? f : String(t.pressed)}
        aria-disabled=${a || t.pressed ? "true" : f}
        ?disabled=${i} @click=${h}>
        <ha-icon aria-hidden="true" .icon=${u?.[0] ?? `mdi:${Gn[t.key] ?? "tune"}`}></ha-icon>
        ${r ? t.label : f}
      </button>`;
    }
    const l = t.fields[0];
    if (l.type === "color") return p`<div class="command swatches">
      ${r ? p`<strong>Couleur</strong>` : f}
      <label class="palette" title="Couleur">
        <ha-icon aria-hidden="true" .icon=${"mdi:palette"}></ha-icon>
        <input aria-label="Couleur" type="color" name=${l.key} .value=${B(l.value ?? "#000000")}
          ?disabled=${i || a} @change=${h}>
      </label>
      ${r ? [["#804020", "Cuivre"], ["#fcb459", "Ambre"], ["#54d6df", "Lagon"], ["#a783ff", "Iris"]].map(([u, m]) => p`<button type="button" aria-label=${m} title=${m}
          style=${`background:${u}`} ?disabled=${i || a} @click=${(g) => {
      const b = g.currentTarget.closest(".command").querySelector("input");
      b.value = u, h(g);
    }}></button>`) : f}
    </div>`;
    if (t.key === "brightness" || t.key === "color_temperature") {
      const u = `${s}:${t.key}:${r}`, m = this.gestures.has(u), g = () => {
        const v = this.gestures.get(u);
        this.gestures.delete(u), v === !1 && this.host.requestUpdate(), v === !0 && requestAnimationFrame(() => {
          this.host.isConnected && this.host.requestUpdate();
        });
      }, b = t.key === "brightness" ? " %" : " K", y = l.value === void 0 ? "À régler" : `${l.value}${b}`;
      return p`<label class="command slider">
        ${r ? p`<strong>${l.label}</strong><span class="slider-value"
          .textContent=${m ? G : B(y)}></span>` : f}
        <input type="range" aria-label=${l.label} name=${l.key}
          min=${l.value === void 0 ? l.min - 1 : l.min} max=${l.max} step=${l.step}
          .value=${m ? G : B(String(l.value ?? l.min - 1))}
          aria-valuetext=${m ? G : l.value === void 0 ? B("À régler") : f}
          @pointerdown=${(v) => {
        v.isTrusted && v.isPrimary && v.button === 0 && this.gestures.set(u, !1);
      }}
          @pointerup=${g} @lostpointercapture=${g}
          @pointercancel=${() => {
        g(), this.host.requestUpdate();
      }}
          @blur=${g}
          @input=${(v) => {
        this.gestures.has(u) && this.gestures.set(u, !0);
        const A = v.currentTarget;
        A.valueAsNumber < l.min && (A.valueAsNumber = l.min), A.removeAttribute("aria-valuetext");
        const w = A.closest("label")?.querySelector(".slider-value");
        w && (w.textContent = `${A.value}${b}`);
      }}
          @keydown=${(v) => {
        v.repeat && v.preventDefault();
      }}
          ?disabled=${i || a} @change=${(v) => {
        g(), h(v);
      }}>
      </label>`;
    }
    return t.fields.every((u) => u.type === "number" && u.value !== void 0) ? p`<div class="setpoints">${me(t.fields, (u) => `${t.mode}:${u.key}`, (u) => {
      if (u.type !== "number" || u.value === void 0) return f;
      const m = u.value, g = u.key === "target_temp_low" ? "heat" : u.key === "target_temp_high" ? "cool" : e.mode?.key === "heat" || e.mode?.key === "cool" ? e.mode.key : "", b = (y) => {
        const v = { field: u.key, mode: t.mode, displayed: m, direction: y }, A = `${y > 0 ? "Augmenter" : "Diminuer"} la ${u.label.toLowerCase()} — ${c}`, w = a || !ai(t, v);
        return p`<button type="button" aria-label=${A} title=${A} aria-disabled=${String(i || w)}
            @click=${(z) => {
          !i && !w && o(z, s, t.key, v);
        }}>
            ${y > 0 ? "+" : "−"}</button>`;
      };
      return p`<div class="setpoint" data-tone=${g}>
          ${r ? p`<strong>${u.label}</strong>` : f}
          <div class="stepper">${b(-1)}<b title=${u.label}>
            ${new Intl.NumberFormat("fr", { maximumFractionDigits: 8 }).format(m)}${r && u.unit ? ` ${u.unit}` : "°"}
          </b>${b(1)}</div>
        </div>`;
    })}</div>` : p`<div class="command target">
      ${t.fields.map((u) => u.type === "number" ? p`
        <label>${r ? u.label : f}
          <input type="number" aria-label=${u.label} name=${u.key} .value=${String(u.value ?? "")}
            min=${u.min} max=${u.max} step=${u.step} ?disabled=${i || a}
            @keydown=${(m) => {
      m.key === "Enter" && h(m);
    }}>
        </label>` : f)}
      <button type="button" title=${d} aria-label=${d}
        ?disabled=${i || a} @click=${h}><ha-icon .icon=${"mdi:check"}></ha-icon></button>
    </div>`;
  }
  render(e, t, i, o, r, s, c, a, h, d = !0) {
    const l = Math.max(1, Math.floor((o + 4) / 328)), u = Math.max(1, Math.floor((r + 1) / 42)), m = l * u, g = e.slice(0, m);
    m > 1 && e.length > m && e.at(-1)?.domain === "climate" && (g[m - 1] = e[e.length - 1]);
    const b = (o + 4) / Math.max(1, Math.min(l, g.length)) - 4, y = e.find(({ id: x }) => x === this.selected) ?? e[0], v = this.selected === "room" ? void 0 : y, A = (x, C) => {
      const { id: R, label: T, commands: S } = x, M = t ? "" : this.messages.get(R), N = T.startsWith("Éclairage global : ") ? "Éclairage" : T === s ? x.domain === "light" ? "Lumière" : "Climat" : T;
      let P = b - 130;
      const D = C ? S : [...S].sort((q, F) => +(F.key === "temperature") - +(q.key === "temperature")).filter(({ key: q }) => {
        if (q === "range" || q === "color_temperature") return !1;
        const F = q === "brightness" ? 90 : q === "temperature" ? 128 : 36;
        return P < F ? !1 : (P -= F, !0);
      });
      return p`<section class="equipment-item" aria-label=${T}
        style=${x.mode ? `--hvac:${x.mode.color}` : f}>
        ${C ? f : p`<div class="caption">
          ${d ? p`<strong title=${T}>${N}</strong>` : p`<button class="caption-link" type="button" aria-label=${`Détails — ${T}`} ?disabled=${t}
              @click=${(q) => this.details(R, q.currentTarget)}>${N}</button>`}
          ${x.available ? x.readings.filter((q) => q.inline).slice(0, 1).map(({ narrow: q, description: F, powerIcon: Y }) => p`
               <span ?data-power=${!!Y} ?data-hvac-reading=${!!x.mode}
                 title=${F} aria-label=${F}>${Y ? p`
                <ha-icon aria-hidden="true" .icon=${Y} ?data-lit=${Y === "mdi:lightbulb-on"}></ha-icon>
                <span class="sr-only">${F}</span>` : ae(q)}</span>`) : "Indisponible"}
        </div>`}
        ${C ? this.sheet(x, D, i, t, c, h) : me(D, ({ key: q }) => q, (q) => this.command(
        x,
        q,
        t || !ht(i, x.domain, q.service),
        c,
        !1
      ))}
        <span role="status" class=${C ? "" : "sr-only"}>${M ?? ""}</span>
        ${C || !d || !x.available && e.length <= m ? f : w(x)}
      </section>`;
    }, w = (x) => p`
      <button type="button" class=${d ? "more" : "caption-link"} aria-label=${`Détails — ${x.label}`} ?disabled=${t}
        title=${t ? "Détails" : this.messages.get(x.id) ?? "Détails"}
         @click=${(C) => this.details(x.id, C.currentTarget)}>${e.length > m && x === g.at(-1) && b >= 134 && (t || !this.messages.has(x.id)) ? p`<b>+${e.length - m}</b>` : p`<ha-icon .icon=${t || !this.messages.has(x.id) ? d ? "mdi:dots-horizontal" : "mdi:tune" : this.pending.has(x.id) ? "mdi:clock-outline" : this.messages.get(x.id) === "État confirmé." ? "mdi:check" : "mdi:alert-circle-outline"}></ha-icon>`}</button>`, z = b < 134 || r < 38;
    return p`
      ${a ? f : p`<div class="equipment" role="region" aria-label="Éclairages et chauffage"
          style=${`--tracks:${z ? 1 : Math.min(l, g.length)}`}>
        ${z ? w(y) : me(g, ({ id: x }) => x, (x) => A(x, !1))}
      </div>`}
      <dialog aria-label="Détails de la pièce" ?data-light-theme=${i?.themes?.darkMode === !1} @close=${(x) => {
      if (x.currentTarget.open) return;
      this.selected = void 0;
      const C = this.trigger;
      this.trigger = void 0;
      const R = this.host.shadowRoot, T = this.host.ownerDocument.activeElement;
      if (C && R && (!C.isConnected || !R.activeElement && (T === this.host || T === this.host.ownerDocument.body))) {
        const S = C.dataset.bandFocus, M = S?.endsWith(":brightness") ? S.slice(0, -11) : S;
        (C.isConnected && !C.matches(":disabled") ? C : (M ? R.querySelector(`[data-band-focus="${CSS.escape(M)}"]:enabled`) : null) ?? R.querySelector(".band .more:enabled, .band .shortcut:enabled, .equipment :is(.more,.caption-link):enabled"))?.focus({ preventScroll: !0 });
      }
      this.host.requestUpdate();
    }}>
        ${this.selected ? p`
          <header>
            <h3 tabindex="-1">${v?.domain === "climate" ? "Chauffage et climatisation" : v?.domain === "light" ? "Éclairage" : "Informations"}</h3>
            <button type="button" aria-label="Fermer" @click=${(x) => x.target.closest("dialog")?.close()}>×</button>
          </header>
          ${e.length > 1 || e.length && !v ? p`<select aria-label="Équipement" .value=${B(v?.id ?? "room")} @change=${(x) => {
      this.selected = x.target.value, this.host.requestUpdate();
    }}>
              ${a ? p`<option value="room">Informations de la pièce</option>` : f}
              ${e.map(({ id: x, label: C }) => p`<option value=${x} ?selected=${v?.id === x}>${C}</option>`)}
            </select>` : v ? p`<p class="sheet-device">${v.label}</p>` : f}
          ${v ? me([v], ({ id: x }) => x, (x) => A(x, !0)) : f}
          ${a && v ? p`<details class="sheet-details"><summary>Informations de la pièce</summary>${a}</details>` : a}
        ` : f}
      </dialog>
    `;
  }
  sheet(e, t, i, o, r, s) {
    const c = e.domain === "climate", a = (g) => me(g, (b) => b.key, (b) => this.command(e, b, o || !ht(i, e.domain, b.service), r, !0)), h = ({ description: g, normal: b, kind: y, automatic: v }) => p`
      <div class="equipment-reading" title=${y === "equipment-temperature" ? `Température interne (PAC) : ${b.value ?? ""}` : g}>
        ${y === "equipment-temperature" && v ? p`<span>Température interne (PAC) <b>${b.value}</b></span>` : p`<span>${ae(b, !1, " :")}</span>`}
      </div>`, d = e.readings.find(({ kind: g }) => g === "mode"), l = e.readings.find(({ kind: g }) => g === "power"), u = e.readings.filter(({ kind: g, automatic: b, normal: y }) => c ? g === "equipment-temperature" || g === "setpoint" && (!t.some((v) => v.key === "temperature" || v.key === "range") || !b && (y.icon || y.label)) : g !== "power" && g !== "brightness" && !(b && g === "color-temperature" && t.some((v) => v.key === "color_temperature"))), m = e.readings.find(({ kind: g, automatic: b }) => g === "brightness" && (!b || !t.some((y) => y.key === "brightness")));
    return p`
      ${c && (s?.temperature || s?.humidity) ? p`<div class="sheet-ambient">
        ${s.temperature ? p`<span>Température ambiante</span><strong>${s.temperature}</strong>` : f}
        ${s.humidity ? p`<small>Humidité · ${s.humidity}</small>` : f}
      </div>` : f}
      ${e.available ? f : p`<p>Indisponible</p>`}
      ${d && e.mode ? d.automatic ? p`<p class="sheet-state"><span>Mode confirmé</span> <b>${e.mode.label}</b></p>` : h(d) : f}
      ${l && e.power ? l.automatic ? p`<p class="sheet-state"><ha-icon aria-hidden="true" style=${e.indicator ? `color:${e.indicator}` : f} .icon=${e.compactIcon ?? "mdi:lightbulb-outline"}></ha-icon>
        <b>${e.power === "on" ? "Allumé" : "Éteint"}</b></p>` : h(l) : f}
      ${m ? h(m) : f}
      ${t.some((g) => !g.fields) ? p`<div class=${c ? "mode-grid" : "light-actions"}>
        ${a(t.filter((g) => !g.fields))}
      </div>` : f}
      ${a(t.filter((g) => g.fields))}
      ${u.length ? p`<details class="sheet-details"><summary>Détails de l’équipement</summary>
        ${u.map(h)}</details>` : f}
      ${e.available && !e.readings.length && !t.length ? p`<p>Aucune lecture ni commande affichée.</p>` : f}
    `;
  }
}
const Jn = he`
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
`, It = 6e4, Ui = 120 * It, Yn = 5 * It, wt = 5 * It, ci = /* @__PURE__ */ new WeakMap();
function Kn(n) {
  let e = ci.get(n.session);
  e || (e = /* @__PURE__ */ new Map(), ci.set(n.session, e));
  const t = Date.now(), i = e.get(n.id);
  if (i && i.expires > t) return i.entries;
  const o = Promise.resolve().then(async () => {
    const c = await n.hass.callWS?.({
      type: "history/history_during_period",
      entity_ids: [n.id],
      start_time: new Date(t - Ui).toISOString(),
      end_time: new Date(t).toISOString(),
      include_start_time_state: !1,
      minimal_response: !1,
      significant_changes_only: !1
    }), a = V(c) ? O(c, n.id) : void 0;
    return Array.isArray(a) ? a : [];
  }).catch(() => []), r = { expires: t + wt, entries: o };
  e.set(n.id, r);
  const s = e;
  return setTimeout(() => {
    s.get(n.id) === r && s.delete(n.id);
  }, wt), o;
}
function _t(n) {
  if (typeof n != "string" || !n.trim()) return;
  const e = Number(n);
  return Number.isFinite(e) ? e : void 0;
}
function Xn(n, e, t, i) {
  let o, r = -1 / 0;
  for (const a of n) {
    if (!V(a) || typeof a.lu != "number" || !Number.isFinite(a.lu)) continue;
    const h = a.lu * 1e3;
    if (h < i - Ui || h > i || h <= r) continue;
    const d = V(a.a) && a.a.unit_of_measurement === e ? _t(a.s) : void 0;
    (d === void 0 || h <= i - Yn) && (r = h, o = d);
  }
  if (o === void 0) return;
  const s = t - o, c = e === "°F" ? 0.18 : 0.1;
  return Math.abs(s) + 1e-8 < c ? "steady" : s > 0 ? "up" : "down";
}
class Qn {
  source;
  timer;
  redraw;
  direction;
  constructor(e) {
    this.redraw = e;
  }
  sync(e, t) {
    const i = O(e?.states, t), o = i?.attributes.unit_of_measurement;
    if (!t || !e?.callWS || e.connected === !1 || typeof o != "string" || _t(ve(i)) === void 0) {
      this.reset();
      return;
    }
    const r = e.connection ?? e.callWS;
    if (this.source?.id !== t || this.source.unit !== o || this.source.session !== r)
      this.reset(), this.source = { id: t, unit: o, session: r, hass: e, history: [] }, this.refresh(this.source);
    else {
      const s = O(this.source.hass.states, t);
      this.source.hass = e, i !== s && this.updateDirection(this.source);
    }
  }
  reset() {
    this.source = void 0, clearTimeout(this.timer), this.publish(void 0);
  }
  async refresh(e) {
    e.history = await Kn(e), this.source === e && (this.timer = setTimeout(() => {
      this.refresh(e);
    }, wt), this.updateDirection(e));
  }
  updateDirection(e) {
    const t = O(e.hass.states, e.id), i = _t(ve(t));
    this.publish(i === void 0 ? void 0 : Xn(e.history, e.unit, i, Date.now()));
  }
  publish(e) {
    e !== this.direction && (this.direction = e, this.redraw());
  }
}
const Di = "#ffd8a4";
function eo({ attributes: n }) {
  const { color_mode: e, color_temp_kelvin: t, color_temp: i, rgb_color: o } = n;
  if (e === "color_temp" || e === void 0) {
    const r = typeof t == "number" && t > 0 ? t : typeof i == "number" && i > 0 ? 1e6 / i : void 0;
    if (r && Number.isFinite(r)) {
      const s = Math.max(0, Math.min(1, (r - 2200) / 4300));
      return `rgb(${Math.round(255 - 43 * s)}, ${Math.round(169 + 61 * s)}, ${Math.round(96 + 159 * s)})`;
    }
  }
  return e !== "onoff" && e !== "brightness" && Array.isArray(o) && o.length === 3 && o.every((r) => Number.isInteger(r) && r >= 0 && r <= 255) && o.some((r) => r > 0) ? `rgb(${o.join(", ")})` : Di;
}
function to(n, e) {
  const t = /* @__PURE__ */ new Map(), i = n?.connected === !1 ? void 0 : n?.states, o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
  function s(l) {
    const u = O(i, l)?.attributes.entity_id;
    return Array.isArray(u) ? u.filter((m) => typeof m == "string" && m.startsWith("light.") && m !== l) : [];
  }
  function c(l, u) {
    if (!(l === u || r.has(l))) {
      r.add(l);
      for (const m of s(l)) c(m, u);
    }
  }
  function a(l) {
    if (o.has(l)) return;
    o.add(l);
    const u = O(i, l);
    if (!u) return;
    const m = s(l), g = m.filter((b) => ["on", "off"].includes(O(i, b)?.state ?? ""));
    if (g.length && (g.length === m.length || u.state !== "on")) g.forEach(a);
    else if (u.state === "on") {
      t.set(l, u);
      for (const b of m) c(b, l);
    }
  }
  e.forEach(a);
  let h = 0;
  const d = /* @__PURE__ */ new Set();
  for (const [l, u] of t) {
    if (r.has(l)) continue;
    const { brightness: m, color_mode: g, supported_color_modes: b } = u.attributes, v = !(g === "onoff" || Array.isArray(b) && b.length === 1 && b[0] === "onoff") && typeof m == "number" && Number.isFinite(m) ? Math.max(0, Math.min(255, m)) / 255 : 0.75;
    h = Math.max(h, v), v > 0 && d.add(eo(u));
  }
  return { power: h, color: d.size === 1 ? [...d][0] : Di };
}
const io = he`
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
`, li = 184, di = { up: "mdi:arrow-top-right", down: "mdi:arrow-bottom-right", steady: "mdi:arrow-right" };
class no extends _e {
  static properties = {
    room: { state: !0 },
    measuredLayout: { state: !0 },
    controls: { state: !0 },
    equipmentHeight: { state: !0 },
    preview: { attribute: !1 }
  };
  panel = new Zn(this);
  temperatureTrend = new Qn(() => this.requestUpdate());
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
    return document.createElement(ft);
  }
  static getStubConfig() {
    return { mode: "standard", presentation: bt, show_doors: !0, show_windows: !0 };
  }
  set hass(e) {
    const t = this.homeAssistant;
    this.homeAssistant = e, this.toggleAttribute("noctis-light-theme", e?.themes?.darkMode === !1), this.panel.updateStates(e), (t?.services !== e?.services || t?.connected !== e?.connected || t?.themes?.darkMode !== e?.themes?.darkMode || !!t?.callService != !!e?.callService) && this.requestUpdate(), this.refreshRoom(), this.compact && this.updateComplete.then(() => this.syncTrend());
  }
  setConfig(e) {
    const t = this.config;
    this.config = zi(e), this.bandWidths = {}, this.shortcuts = yt(void 0, this.config).filter((r) => r.domain === "climate" || r.id === this.config?.lighting?.global_entity), this.pressed = void 0, this.hold !== void 0 && (this.cancelTap = !0), this.cancelHold();
    const i = Te(this.config) === "immersive";
    this.compact = i || !!this.config.mode || !!this.config.band || !!this.config.room_icon || !!this.config.indicator_order?.length || this.config.climate?.hide_icon_when_off === !0 || Object.values(this.config.metrics ?? {}).some((r) => r.mode === "console"), this.toggleAttribute("noctis-compact", this.compact && !i);
    const o = this.config.background;
    this.image = i ? o?.cozy ? { ...o, zones: vn(o.cozy, o.sources) } : o?.interactive === !1 ? { ...o, zones: [] } : o : void 0, this.requestUpdate("config", t), this.refreshRoom();
  }
  refreshRoom() {
    const e = this.config;
    if (!e) return;
    const t = this.homeAssistant;
    if (this.image?.zones?.length) {
      const w = wn(this.image.zones, t);
      JSON.stringify(this.lights) !== JSON.stringify(w) && (this.lights = w, this.requestUpdate());
    }
    const i = e.lighting || e.climate ? yt(t, e, this.compact) : void 0;
    JSON.stringify(this.controls) !== JSON.stringify(i) && (this.controls = i);
    const o = O(t?.areas, e.area), r = Ve(t?.areas, e.area), s = e.name?.trim(), c = e.show_name === !1 ? void 0 : s || r || "Pièce", a = Rn(t, e.area), h = Oe(e), d = Te(e) === "standard" && e.illumination && e.illumination !== "none", l = e.lighting || h === "light" || d ? Ot(t, e.area, e.lighting ?? {}) : [], u = e.lighting?.global_entity && e.lighting.entities === void 0 ? l.filter((w) => w.global) : l, m = l[0]?.id, g = O(t?.states, m), b = g?.attributes.icon, y = h === "area" ? o?.icon || (e.room_icon ? void 0 : "mdi:home-outline") : h === "custom" ? e.area_icon?.trim() : h === "light" ? typeof b == "string" && b.trim() ? b : O(t?.entities, m)?.icon || void 0 : void 0, v = {
      presentation: e.presentation ?? bt,
      title: c,
      area: e.show_area !== !1 && r !== c ? r : void 0,
      icon: y,
      iconEntity: h === "light" && !y ? g : void 0,
      hasLightIconSlot: h === "light" && !!m,
      iconOn: t?.connected !== !1 && e.lighting?.show_indicator !== !1 && (m && (l[0].global || h === "light") ? g?.state === "on" : l.some(({ id: w }) => O(t?.states, w)?.state === "on")),
      illumination: d ? to(t, u.map(({ id: w }) => w)) : void 0,
      metrics: Mn(e).flatMap((w) => {
        const z = e.metrics?.[w.key], x = [], C = jn(t, w, z, o, a, x);
        if (z?.opening_visibility === "open" && C.opening !== "open") return [];
        const R = this.compact && !z?.content && (!z?.mode || z.mode === "auto"), T = R ? {
          ...z,
          content: "icon",
          mode: w.key === "temperature" ? "value" : "auto"
        } : z;
        R && w.key === "humidity" && !z?.icon && !C.unavailable && (C.icon = "mdi:water-outline"), this.compact && w.key === "temperature" && (C.compactValue = C.value.replace(/\s+°/g, "°"));
        const S = w.key === "humidity", M = w.key === "temperature" ? z?.precision ?? 1 : 0, N = `−88${M ? `,${"8".repeat(M)}` : ""}`, P = this.compact ? Ke(w, {
          ...C,
          icon: w.icon,
          statusIcon: void 0,
          value: w.domain === "sensor" ? S ? "100 %" : `${N} °C` : "Indisponible",
          compactValue: w.domain === "sensor" ? S ? "100%" : `${N}°C` : "Indisp."
        }, T, !0) : void 0;
        return [{
          ids: x,
          field: w.field,
          description: `${w.label} : ${C.value}`,
          value: C.unavailable ? void 0 : C.value,
          opening: C.opening,
          console: z?.mode === "console",
          history: w.domain === "sensor" ? "history" : void 0,
          variants: Ke(w, C, T, this.compact),
          sizing: P
        }];
      })
    };
    if (this.compact) {
      const w = ["show_doors", "show_windows", "show_presence", "show_temperature", "show_humidity"];
      v.metrics.sort((z, x) => w.indexOf(z.field) - w.indexOf(x.field));
    }
    const A = JSON.stringify(v);
    A !== this.signature && (this.signature = A, this.compact || (this.measuredLayout = void 0), this.room = v);
  }
  getGridOptions() {
    return { columns: "full", rows: "auto", min_columns: 1, min_rows: 1 };
  }
  getCardSize() {
    return this.hasAttribute("noctis-compact") ? 1 : li / 50;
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
    super.connectedCallback(), this.addEventListener("pointerdown", this.trackPointer, { capture: !0, passive: !0 }), this.observeViewport();
  }
  disconnectedCallback() {
    this.removeEventListener("pointerdown", this.trackPointer, !0), this.clearTouchFeedback(), this.pressed = void 0, this.cancelHold(), this.observer?.disconnect(), this.observer = void 0, this.viewportSize = void 0, this.measuredLayout = void 0, this.equipmentHeight = void 0, this.temperatureTrend.reset(), super.disconnectedCallback();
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
      const i = `${this.viewportBlockInsets}px`;
      this.style.getPropertyValue("--noctis-band-insets") !== i && this.style.setProperty("--noctis-band-insets", i);
    }
    (e.has("room") || e.has("controls") || e.has("config")) && this.measureLayout(), this.focusedBandItem && !this.shadowRoot?.activeElement && (this.renderRoot.querySelector(`[data-band-focus="${CSS.escape(this.focusedBandItem)}"]`) ?? this.renderRoot.querySelector(".band :is(.more,.console-access,[data-domain=light])"))?.focus({ preventScroll: !0 });
  }
  syncTrend() {
    const e = this.config, t = ii(e) && ee(e?.metrics?.temperature) && this.isConnected ? this.room?.metrics.find((i) => i.field === "show_temperature")?.ids[0] : void 0;
    this.temperatureTrend.sync(this.homeAssistant, t);
  }
  observeViewport() {
    const e = this.renderRoot.querySelector(".viewport"), t = this.renderRoot.querySelector(".measure-strip");
    if (!e || !t || !this.isConnected || this.observer) return;
    const i = new ResizeObserver((o) => {
      if (this.observer === i) {
        for (const { target: r, contentRect: { width: s, height: c }, borderBoxSize: a, contentBoxSize: h } of o)
          if (r === e) {
            const d = Math.max(0, (a[0]?.blockSize ?? c) - (h[0]?.blockSize ?? c));
            (s !== this.viewportSize?.width || c !== this.viewportSize.height || d !== this.viewportBlockInsets) && (this.pressed && (this.cancelTap = !0, this.cancelHold()), this.requestUpdate()), this.viewportSize = { width: s, height: c }, this.viewportBlockInsets = d;
          }
        this.measureLayout();
      }
    });
    this.observer = i, i.observe(e), i.observe(t);
  }
  measureLayout() {
    if (!this.room || !this.viewportSize) return;
    const { metrics: e, presentation: t, title: i, area: o } = this.room, r = this.renderRoot.querySelectorAll(".measure-strip .metric-body");
    let s = 0;
    const c = e.map(({ variants: A }) => ({
      // Round up conservatively; the probe uses the visible metric's font, gaps and padding.
      widths: A.map(() => r[s++].offsetWidth + 1)
    }));
    if (this.compact) {
      const A = Object.fromEntries(e.map(({ field: z }, x) => [z, c[x].widths])), w = this.renderRoot.querySelector(".heading-probe")?.offsetWidth ?? 0;
      (w !== this.headingWidth || JSON.stringify(this.bandWidths) !== JSON.stringify(A)) && (this.headingWidth = w, this.bandWidths = A, this.requestUpdate());
      return;
    }
    const { width: a, height: h } = this.viewportSize, d = h - 2 * U.padding, l = this.controls?.length ?? 0, u = (i ? U.titleHeight + U.gap : 0) + (e.length ? U.metricHeight + U.gap : 0), m = Math.max(1, Math.floor((d - u + 1) / 42)), g = Math.max(1, Math.floor((a - 4) / 328)), b = l && a > 0 && h > 0 ? Math.min(h, Math.max(1, Math.min(
      d,
      a < 142 ? 40 : Math.min(m, Math.ceil(l / g)) * 42 - 1
    ))) : 0, y = h - (b ? b + U.gap : 0);
    this.equipmentHeight !== b && (this.equipmentHeight = b);
    const v = qn({ width: a, height: y }, c, t, !!i, !!o);
    JSON.stringify(this.measuredLayout) !== JSON.stringify(v) && (this.measuredLayout = v);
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
  shortcut(e, t, i, o = !0, r = !1) {
    const { id: s, domain: c, commands: a, label: h, compactIcon: d, indicator: l, compactValue: u, compactRange: m, power: g } = e, b = a.filter(($) => $.key === "on" || $.key === "off"), y = o && c === "light" && b.length > 0, v = ($) => {
      this.inEditor() || this.panel.details(s, $);
    }, { pending: A, message: w } = this.panel.feedback(s), z = y ? b.length === 1 ? b[0].label : "Marche / arrêt" : "Détails", x = y ? O(this.homeAssistant?.states, s)?.state : void 0, C = `${z}:${x ?? ""}`, R = e.readings.filter(($) => $.inline), T = r ? void 0 : R.find(($) => $.kind === "mode"), S = R.find(($) => $.kind === "setpoint"), M = T ? e.mode : void 0, N = R.some(($) => $.kind === "power") && g ? g === "on" ? "Allumé" : "Éteint" : void 0, P = u ?? m?.join(" – "), D = [`${z} — ${i?.title ?? h}`, M?.label ?? N, P].filter(Boolean).join(" · "), q = e.available ? c === "climate" && !T ? "mdi:thermostat" : d ?? "mdi:lightbulb-outline" : "mdi:help-circle-outline", F = t && S?.automatic ? m : void 0, Y = T && !T.automatic ? t ? T.normal : T.narrow : void 0, it = !r && (c === "light" || !Y && (!t || !S || !!T)), _ = ($, I) => {
      const L = $.getBoundingClientRect();
      return I.clientX >= L.left && I.clientX < L.right && I.clientY >= L.top && I.clientY < L.bottom;
    }, E = p`<button class="shortcut" type="button" data-domain=${c} data-band-focus=${s}
      style=${K({ "--lamp": i ? "var(--noctis-room-lit, #ffc26e)" : l, "--hvac": M?.color })}
      ?data-on=${i ? i.on : !!l}
      data-hvac-mode=${M?.key ?? f}
      ?data-setpoint-slot=${t && c === "climate" && !Y && (T || !e.available) && !(F && T?.automatic)}
      data-light-state=${g ?? f}
      title=${w ?? D}
      aria-label=${D} aria-busy=${String(A)} ?disabled=${this.inEditor()}
      @pointerdown=${($) => {
      if (this.cancelHold(), this.cancelTap = !$.isPrimary || $.button !== 0, this.pressed = $.isTrusted && !this.cancelTap ? { target: $.currentTarget, action: C } : void 0, this.cancelTap || !$.isTrusted || !y) return;
      const I = $.currentTarget;
      I.setPointerCapture($.pointerId), this.hold = setTimeout(() => {
        this.cancelTap = !0, this.cancelHold(), I.isConnected && _(I, $) && v(I);
      }, 500);
    }}
      @pointermove=${($) => {
      this.hold && !_($.currentTarget, $) && (this.cancelTap = !0, this.cancelHold());
    }}
      @pointerup=${($) => {
      _($.currentTarget, $) || (this.cancelTap = !0), this.cancelHold();
    }}
      @touchend=${($) => {
      this.cancelTap && $.preventDefault();
    }}
      @pointercancel=${() => {
      this.cancelTap = !0, this.cancelHold();
    }}
      @contextmenu=${($) => $.preventDefault()}
      @keydown=${($) => {
      ($.key === "ArrowDown" || $.key === "ContextMenu") && ($.preventDefault(), v($.currentTarget)), $.repeat && $.preventDefault();
    }}
      @click=${($) => {
      $.stopPropagation();
      const I = this.pressed?.target === $.currentTarget && this.pressed?.action === C;
      if (this.pressed = void 0, !$.isTrusted || $.detail && (this.cancelTap || !I) || this.inEditor()) return;
      if (!y) return v($.currentTarget);
      const L = O(this.homeAssistant?.states, s)?.state;
      L !== "on" && L !== "off" || this.panel.activate(
        $,
        s,
        L === "on" ? "off" : "on",
        this.config,
        () => this.homeAssistant,
        this.inEditor()
      );
    }}>
        ${i ? i.icon : it && !(F && T?.automatic) ? p`<ha-icon aria-hidden="true"
          .icon=${A ? "mdi:clock-outline" : q}></ha-icon>` : f}
        ${Y ? ae(Y, !1, " :") : f}
        ${t && T?.automatic && M?.key === "off" ? p`<span>${M.label}</span>` : f}
        ${F ? p`<span class="band-dual" aria-hidden="true">${F.map(($, I) => p`
          <span data-tone=${I === 0 ? "heat" : "cool"}>
            ${T?.automatic && M?.key === "heat_cool" ? p`<ha-icon .icon=${I === 0 ? "mdi:fire" : "mdi:snowflake"}></ha-icon>` : f}${$}
          </span>`)}</span>` : t && S && P ? S.automatic ? p`<span>${P}</span>` : ae(S.normal, !1, " :") : f}
        ${t && c === "climate" ? R.filter(($) => $.kind === "equipment-temperature" && !$.automatic).map(($) => ae($.normal, !1, " :")) : f}
    </button>`;
    return Pe(s, c === "light" ? p`<div class="light-shortcuts" ?data-room-identity=${!!i}
       ?data-identity-icon=${i && i.icon !== f}>
       ${E}
       ${i?.contents}
       ${t && !i ? this.lightReadingShortcut(e) : f}
    </div>` : E);
  }
  lightReadingShortcut(e) {
    const { id: t, label: i, compactValue: o, power: r } = e, s = e.readings.filter((l) => l.inline), c = s.some((l) => l.kind === "brightness"), a = s.filter((l) => l.kind === "brightness" || !l.automatic || l.kind === "power" && !c), h = !e.available && (ee(this.config?.lighting?.readings?.power) || ee(this.config?.lighting?.readings?.brightness)), d = r === "on" ? "Allumé" : r === "off" ? "Éteint" : void 0;
    return a.length || h ? p`<button type="button" class="brightness-shortcut"
        aria-haspopup="dialog" data-band-focus=${`${t}:brightness`}
        aria-label=${["Réglages de luminosité — " + i, d, o].filter(Boolean).join(" · ")}
        title="Réglages de luminosité" ?disabled=${this.inEditor()}
          @click=${(l) => {
      this.inEditor() || this.panel.details(t, l.currentTarget);
    }}>${a.map((l) => l.automatic ? l.kind === "brightness" ? o : d : ae(l.normal, !1, " :"))}${h ? "Indisp." : f}</button>` : f;
  }
  renderBand(e, t, i) {
    const o = this.controls ?? [], r = this.shortcuts.map((_) => o.find((E) => E.id === _.id) ?? _), s = t.show_more === !1 && !r.some((_) => _.domain === "light") ? o.find((_) => _.domain === "light") : void 0;
    s && r.unshift(s);
    const c = [...o, ...r.filter((_) => !o.includes(_))], a = r.find((_) => _.domain === "light"), h = this.inEditor(), d = [], l = e.icon ? p`<ha-icon class="area-icon" aria-hidden="true" .icon=${e.icon}></ha-icon>` : e.iconEntity ? p`<ha-state-icon class="area-icon" aria-hidden="true" .hass=${this.homeAssistant}
          .stateObj=${e.iconEntity}></ha-state-icon>` : e.hasLightIconSlot ? p`<span class="area-icon" aria-hidden="true"></span>` : f, u = !!t.room_icon || Oe(t) === "none", m = !e.icon && !e.iconEntity, g = !e.title && !e.area && a && u && m ? e.hasLightIconSlot ? "Éclairage" : a.label : void 0, b = [e.title, e.area].filter(Boolean).join(" · ") || g || (t.room_icon && l !== f ? a?.label || "Pièce" : ""), y = a ? this.lightReadingShortcut(a) : f, v = r.find((_) => _.domain === "climate"), A = t.climate?.hide_icon_when_off === !0 && v?.available === !0 && O(this.homeAssistant?.states, v.id)?.state === "off", w = i.width < 225 ? 58 : l !== f ? 84 : 62, z = l === f ? 16 : 43;
    b && d.push({
      key: "title",
      minimum: w,
      width: w,
      priority: 1,
      preferred: Math.max(w, this.headingWidth + z),
      fallback: !!a,
      render: () => {
        const _ = p`<div class="identity" ?data-icon-pending=${g && e.hasLightIconSlot}
        title=${b}>
        ${e.title ? p`<h2>${e.title}</h2>` : f}
        ${e.area ? p`<div class="area">${e.area}</div>` : f}
        ${g ? p`<span>${g}</span>` : f}
      </div>`;
        return a ? this.shortcut(
          a,
          !1,
          { contents: _, icon: l, on: e.iconOn, title: b },
          !s
        ) : p`<div class="static-identity" ?data-on=${e.iconOn}>
          ${l}
          ${_}
        </div>`;
      }
    });
    for (const _ of e.metrics) {
      const { ids: E, description: $, variants: I, field: L, history: Q } = _, nt = this.bandWidths[L];
      if (_.console || !nt || !E.length && !_.value) continue;
      const He = L === "show_temperature" && ii(t) && _.value ? this.temperatureTrend.direction : void 0, ot = I.map((oe, se) => ({ variant: oe, width: Math.max(44, nt[se]), trend: void 0 })), qt = He ? [
        ...ot.flatMap(({ variant: oe }, se) => oe.value ? [{ variant: oe, width: Math.max(44, nt[se] + 17), trend: He }] : []),
        ...ot
      ] : ot, st = qt.map((oe) => oe.width), Rt = He === "up" ? "en hausse" : He === "down" ? "en baisse" : "stable";
      d.push({
        key: L,
        minimum: Math.min(...st),
        width: st[0],
        alternatives: st,
        priority: L === "show_temperature" ? 2 : L === "show_humidity" ? 4 : L === "show_presence" ? 6 : 5,
        render: () => {
          const { variant: oe, trend: se } = qt.find((rt) => rt.width <= S.widths.get(L));
          return p`
         <button type="button" data-metric=${L} data-band-focus=${L} class="metric" data-opening=${_.opening ?? f}
           title=${se ? `${$} · Tendance ${Rt}` : $}
          data-variant=${oe.kind}
           aria-label=${se ? `${$} · Tendance ${Rt}` : $} ?disabled=${h || !E.length}
           @click=${(rt) => E.length === 1 ? this.moreInfo(E[0], Q) : this.panel.details("room", rt.currentTarget)}>
           <span class="metric-body" aria-hidden="true">${ae(oe)}
             ${se ? p`<span class="trend" data-trend=${se}>
               <ha-icon .icon=${di[se]}></ha-icon>
             </span>` : f}
           </span>
        </button>`;
        }
      });
    }
    for (const _ of r) {
      if (_ === a && b) continue;
      const E = _ === v && A, $ = _.readings.some((Q) => Q.inline && (Q.kind === "setpoint" && (_.compactValue || _.compactRange) || Q.kind === "equipment-temperature" && !Q.automatic));
      if (E && !$) continue;
      const I = _.domain === "light" ? y !== f : E ? $ : t.climate?.show_target_temperature !== !1 && ee(t.climate?.readings?.target_temperature) || t.climate?.readings?.mode?.mode === "full" || t.climate?.readings?.current_temperature && ee(t.climate.readings.current_temperature), L = _.domain === "climate" && _.readings.some((Q) => Q.inline && !Q.automatic);
      d.push({
        key: _.domain,
        minimum: E ? 106 : 44,
        width: I ? 106 : 44,
        priority: _ === a ? 1 : t.show_more === !1 ? 0 : 3,
        fallback: !E,
        render: (Q) => this.shortcut(_, Q && I || L, void 0, _ !== s, E)
      });
    }
    if (b && y !== f) {
      const _ = Object.values(t.lighting?.readings ?? {}).some((E) => ee(E) && (E.content || E.mode && E.mode !== "auto")) ? 106 : 62;
      d.push({
        key: "light-reading",
        minimum: _,
        width: _,
        priority: 7,
        render: () => y
      });
    }
    const x = e.metrics.some((_) => _.console);
    if (!d.length && !c.length && !x)
      return this.image ? p`<div class="art">${Qt(this.image, this.lights)}</div>` : f;
    const C = a && !h ? this.panel.feedback(a.id).message : void 0, R = C && !/^(État confirmé|En attente|État déjà)/.test(C);
    t.show_more !== !1 && d.push({ key: "more", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
      <button class="more" type="button" data-band-focus="more" aria-label="Détails de la pièce et des équipements"
        title=${C ?? "Détails"} ?disabled=${h} ?data-error=${R}
         @click=${(_) => this.panel.details(c[0]?.id ?? "room", _.currentTarget)}>${R ? "!" : "…"}</button>` });
    const T = () => {
      if (t.indicator_order?.length) {
        const _ = ["title", ...Mi(t, !b), "more", "console"], E = ($) => $.startsWith("show_") ? $.slice(5) : $ === "light" || $ === "light-reading" ? "lighting" : $;
        d.sort(($, I) => _.indexOf(E($.key)) - _.indexOf(E(I.key)));
      }
      return oi(i, t.band, d, !!this.image);
    };
    let S = T();
    if (A && v && !S.widths.has("climate") && t.show_more === !1 && !(a && S.widths.has(b ? "title" : "light"))) {
      const _ = d.findIndex(($) => $.key === "climate"), E = {
        key: "climate",
        minimum: 44,
        width: 50,
        priority: 0,
        fallback: !0,
        render: () => p`<button class="shortcut climate-access" type="button" data-domain="climate" data-band-focus=${v.id}
          aria-label="Réglages du chauffage / de la climatisation" aria-haspopup="dialog" ?disabled=${h}
          @click=${($) => this.panel.details(v.id, $.currentTarget)}>Climat</button>`
      };
      _ >= 0 ? d.splice(_, 1, E) : d.push(E), S = T();
    }
    t.show_more === !1 && x && !r.some((_) => S.widths.has(_ === a && b ? "title" : _.domain)) && (d.push({ key: "console", minimum: 44, width: 44, priority: 0, fallback: !0, render: () => p`
        <button type="button" class="console-access" data-band-focus="console" aria-label="Ouvrir la console de la pièce"
          aria-haspopup="dialog" ?disabled=${h}
          @click=${(_) => this.panel.details("room", _.currentTarget)}>
          <ha-icon aria-hidden="true" .icon=${"mdi:information-outline"}></ha-icon>
        </button>` }), S = T());
    const { side: M, overlay: N, padding: P, blockPadding: D, size: q } = S, F = !this.image && t.band !== "side" && i.width >= 225 && oi({ width: i.width, height: 104 }, t.band, d, !1).rows.length === 2, Y = (_) => {
      const E = d.find((I) => I.key === _), $ = S.widths.get(_);
      return p`<div class=${_ === "title" ? "band-identity" : "cell"} data-band-group=${_}
        style=${K({ width: `${$}px` })}>${E.render($ === E.width)}</div>`;
    }, it = p`<div class="room-summary">
      ${b ? p`<strong>${b}</strong>` : f}
       ${e.metrics.map(({ description: _, ids: E, history: $ }) => p`
        ${E.length === 1 ? f : p`<span>${_}</span>`}
        ${E.map((I) => Pe(I, p`
           <button type="button" ?disabled=${h} @click=${() => this.moreInfo(I, $)}>
            ${E.length === 1 ? _ : I}
          </button>`))}`)}
    </div>`;
    return p`
      ${this.image ? p`<div class="art" style=${K({
      bottom: !M && !N ? `${q}px` : void 0,
      right: M ? `${q}px` : void 0
    })}>${Qt(this.image, this.lights)}</div>` : f}
       ${S.rows.length ? p`<div class="band" ?data-side=${M} ?data-overlay=${N} ?data-immersive=${!!this.image}
        ?data-two-rows=${F}
        style=${K({
      width: M ? `${q}px` : void 0,
      height: M ? void 0 : `${q}px`,
      padding: `${D}px ${P}px`,
      "--band-title": `${Math.min(t.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
        ${S.rows.map((_) => {
      const E = _.filter(($) => $ !== "title");
      return p`<div class="band-row">
            ${_.includes("title") ? Y("title") : f}
            ${E.length ? p`<div class="band-indicators">${me(E, ($) => $, Y)}</div>` : f}
          </div>`;
    })}
        <span class="sr-only" role="status">${C}</span>
       </div>` : f}
      ${this.panel.render(
      c,
      h,
      this.homeAssistant,
      i.width,
      i.height,
      e.title,
      (_, E, $, I) => {
        this.panel.activate(
          _,
          E,
          $,
          this.config,
          () => this.homeAssistant,
          this.inEditor(),
          I
        );
      },
      it,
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
    return zn("Noctis Room Card", p`
      ${e?.illumination && this.config ? p`<div class="standard-light" aria-hidden="true"
        data-style=${this.config.illumination} style=${K({
      "--room-light-color": e.illumination.color,
      "--room-light-power": String(e.illumination.power * (this.config.illumination_intensity ?? 70) / 100)
    })}></div>` : f}
      ${this.compact && e && this.config && this.viewportSize ? this.renderBand(e, this.config, this.viewportSize) : f}
      <div class="measurements" ?data-controls=${this.compact ? this.shortcuts.length > 0 : !!this.controls?.length}
        aria-hidden="true">
        <div class="measure-strip" ?data-band=${this.compact}>
          ${this.compact && e && (e.title || e.area) ? p`<div class="heading-probe" style=${K({
      "--band-title": `${Math.min(this.config?.title_size ?? 24, e.area ? 18 : 20)}px`
    })}>
            ${e.title ? p`<b>${e.title}</b>` : f}${e.area ? p`<small>${e.area}</small>` : f}
          </div>` : f}
          ${e?.metrics.map(({ field: o, variants: r, sizing: s }) => (s ?? r).map((c) => p`
            <div class="metric-body" data-probe-metric=${o}>${ae(c, !0)}</div>
          `))}
        </div>
      </div>
      ${!this.compact && e && t && (t.showTitle || t.showArea || t.visible.length) ? p`
        <div class="content" style=${K({
      "--title-limit": `${this.config?.title_size ?? 24}px`,
      "--equipment-reserve": i ? `${i + U.gap}px` : void 0,
      "--breathing": `${Math.max(0, (this.viewportSize?.height ?? 0) - i - 14 - (t.showTitle ? 23 : 0) - (t.showArea ? 19 : 0) - Math.ceil(t.visible.length / t.columns) * 27)}px`
    })}>
          ${t.showTitle ? p`<h2 title=${e.title ?? ""}>${e.title}</h2>` : f}
          ${t.showArea ? p`<div class="area" title=${e.area ?? ""}>${e.area}</div>` : f}
          ${t.visible.length ? p`
            <ul class="metrics" role="list" style=${K({ "--columns": String(t.columns) })}>
              ${t.visible.map(({ index: o, variant: r }) => {
      const s = e.metrics[o], c = s.variants[r];
      return p`
                   <li class="metric" data-metric=${s.field} data-variant=${c.kind} data-opening=${s.opening ?? f}
                      title=${s.description}>
                     <div class="metric-body" aria-hidden="true">${ae(c)}
                       ${s.field === "show_temperature" && this.temperatureTrend.direction ? p`
                           <ha-icon aria-hidden="true" .icon=${di[this.temperatureTrend.direction]}
                             class="trend" data-trend=${this.temperatureTrend.direction}></ha-icon>` : f}
                     </div>
                    <span class="sr-only">${s.description}</span>
                  </li>`;
    })}
            </ul>
          ` : f}
        </div>
      ` : f}
      ${!this.compact && i && this.controls ? p`
        <div class="equipment-slot" style=${K({ "--equipment-height": `${i}px` })}>
          ${this.panel.render(
      this.controls,
      this.inEditor(),
      this.homeAssistant,
      (this.viewportSize?.width ?? 0) - 2 * U.padding,
      i,
      e?.title,
      (o, r, s, c) => {
        this.panel.activate(o, r, s, this.config, () => this.homeAssistant, this.inEditor(), c);
      },
      void 0,
      this.ambient(),
      this.config?.show_more
    )}
        </div>
      ` : f}
    `);
  }
  static styles = [Ti, Tn, Sn, Jn, he`
    :host {
      --noctis-intrinsic-height: ${ie(li)}px;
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
      gap: ${ie(U.gap)}px;
      box-sizing: border-box;
      block-size: calc(100% - var(--equipment-reserve, 0px));
      padding: ${ie(U.padding)}px;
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
      inset-inline: min(${ie(U.padding)}px, 10cqw);
      inset-block-end: min(${ie(U.padding)}px, 10cqh);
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
      line-height: ${ie(U.titleHeight)}px;
      font-weight: 650;
    }

    .area {
      font-size: 12px;
      line-height: ${ie(U.areaHeight)}px;
      color: var(--noctis-muted);
    }

    .metrics {
      display: grid;
      grid-template-columns: repeat(var(--columns), minmax(0, 1fr));
      gap: ${ie(U.gap)}px;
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
      block-size: ${ie(U.metricHeight)}px;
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
  `, In, io];
}
function re(n) {
  return Object.entries(n).map(([e, t]) => p`<option value=${e}>${t}</option>`);
}
function j(n) {
  return n.currentTarget.value;
}
class oo extends _e {
  static properties = {
    hass: { attribute: !1 },
    config: { state: !0 }
  };
  draggedGroup;
  setConfig(e) {
    this.config = zi(e);
  }
  connectedCallback() {
    super.connectedCallback(), customElements.get("ha-selector") || customElements.whenDefined("ha-selector").then(() => this.requestUpdate());
  }
  updated() {
    for (const e of this.renderRoot.querySelectorAll("select[data-value]"))
      e.value = e.dataset.value ?? "";
  }
  changeConfig(e) {
    this.config = e, Bi(this, e);
  }
  selector(e, t, i, o, r) {
    return this.hass && customElements.get("ha-selector") ? p`
      <ha-selector .hass=${this.hass} .selector=${t} .value=${i} .label=${e} .required=${!1}
        @value-changed=${(s) => {
      s.stopPropagation(), o(s.detail.value);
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
    const o = { ...this.config.metrics }, r = { ...o[e] };
    i === void 0 ? Reflect.deleteProperty(r, t) : r[t] = i, Object.keys(r).length ? o[e] = r : delete o[e];
    const s = { ...this.config, metrics: o };
    Object.keys(o).length || delete s.metrics, this.changeConfig(s);
  }
  renderEntitySelection(e, t) {
    const i = e.domain === "binary_sensor";
    return this.selector(i ? "Entités" : "Entité", {
      entity: { multiple: i, filter: [{ domain: "coverClasses" in e ? ["binary_sensor", "cover"] : [e.domain] }] }
    }, i ? t : t[0], (o) => {
      const r = Array.isArray(o) ? o : [o];
      this.changeMetric(e.key, "entities", r.filter(
        (s) => typeof s == "string" && /^[a-z0-9_]+\.[a-z0-9_]+$/.test(s) && je(e, s)
      ).slice(0, i ? r.length : 1));
    }, () => this.fallbackMetricEntities(e, t, i));
  }
  fallbackMetricEntities(e, t, i) {
    const o = Pn(this.hass, e), r = (c) => o.find((a) => a.id === c)?.label ?? `${c} (absente)`, s = o.filter(({ id: c }) => !i || !t.includes(c));
    return p`
      ${i && t.length ? p`
        <ul class="selected">
          ${t.map((c) => p`
            <li>
              <span>${r(c)}</span>
              <button type="button" aria-label=${`Retirer ${c}`}
                @click=${(a) => {
      a.currentTarget.closest("fieldset")?.querySelector(".entity-select")?.focus(), this.changeMetric(e.key, "entities", t.filter((h) => h !== c));
    }}>
                Retirer
              </button>
            </li>
          `)}
        </ul>
      ` : f}
      <label class="control">
        <span>${i ? "Ajouter une entité" : "Entité"}</span>
        <select class="entity-select" data-value=${i ? "" : t[0] ?? ""} @change=${(c) => {
      const a = j(c);
      (!i || a) && this.changeMetric(e.key, "entities", i ? [...t, a] : a ? [a] : []);
    }}>
          <option value="" ?disabled=${i}>${i ? "Choisir une entité" : "Aucune entité"}</option>
          ${!i && t[0] && !o.some(({ id: c }) => c === t[0]) ? p`<option value=${t[0]}>${r(t[0])}</option>` : f}
          ${s.map(({ id: c, label: a }) => p`<option value=${c}>${a}</option>`)}
        </select>
      </label>
    `;
  }
  category(e, t, i, o) {
    return p`
      <div class="category">
        <label class="category-toggle"><input type="checkbox" aria-label=${`Activer : ${e}`} .checked=${B(t)}
          @change=${(r) => i(r.currentTarget.checked)}></label>
        <details><summary>${e}</summary>${o}</details>
      </div>`;
  }
  renderMetric(e, t) {
    const { key: i, label: o, field: r } = t, s = e.metrics?.[i], c = s?.mode ?? "auto", a = s?.entities !== void 0, h = vt(e, t), d = t.domain === "sensor", l = { ...gt, icon: d ? "Icône et valeur" : "Icône d’état seule" }, u = { ...We, icon: d ? "Icône et valeur" : "Icône d’état (historique)" };
    return this.category(o, h, (m) => this.changeConfig({ ...e, [r]: m }), p`
      <fieldset>
        <legend class="sr-only">${o}</legend>
        ${h ? p`
          ${this.checkbox(
      "Afficher cette information",
      s?.visible !== !1,
      (m) => this.changeMetric(i, "visible", m)
    )}
          ${i === "temperature" ? this.checkbox(
      "Afficher la flèche de tendance",
      (s?.show_trend ?? e.show_temperature_trend) !== !1,
      (m) => this.changeMetric(i, "show_trend", m)
    ) : f}
          ${"coverClasses" in t ? p`<label class="control">
            Visibilité des ouvertures
            <select aria-label="Visibilité des ouvertures" data-value=${s?.opening_visibility ?? "always"}
              @change=${(m) => this.changeMetric(
      i,
      "opening_visibility",
      j(m)
    )}>
              ${re(Ei)}
            </select>
          </label>` : f}
          <label class="control">
            <span>Mode de rendu</span>
            <select data-value=${c} @change=${(m) => this.changeMetric(i, "mode", j(m))}>
              ${re(u)}
            </select>
          </label>
          ${c !== "hidden" ? p`
            ${this.sourceSelection(a, (m) => this.changeMetric(i, "entities", m ? [] : void 0))}
             ${a ? this.renderEntitySelection(t, s.entities ?? []) : f}
             ${(i === "doors" || i === "windows") && c !== "value" ? p`
               <label class="control">
                 Pictogramme d’ouverture
                 <select aria-label="Pictogramme d’ouverture" data-value=${s?.opening_icon ?? ""} @change=${(m) => {
      this.changeMetric(i, "opening_icon", j(m) || void 0);
    }}>
                   <option value="">Par défaut / personnalisé</option>
                   ${Object.entries(Mt).map(([m, g]) => p`<option value=${m}>${g.label}</option>`)}
                 </select>
               </label>` : f}
             ${c !== "value" && c !== "icon" && c !== "symbol" ? p`
              <label class="control">
                <span>Libellé et pictogramme</span>
                <select data-value=${s?.content ?? "text"}
                  @change=${(m) => this.changeMetric(i, "content", j(m))}>
                  ${re(l)}
                </select>
              </label>
            ` : f}
              ${!s?.opening_icon && c !== "value" && (c === "icon" || c === "symbol" || s?.content && s.content !== "text") ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      s?.icon,
      (m) => this.changeMetric(i, "icon", typeof m == "string" && m.trim() || void 0),
      () => p`
                  <label class="control">Icône personnalisée
                    <input .value=${B(s?.icon ?? "")} placeholder=${t.icon}
                      @change=${(m) => this.changeMetric(
        i,
        "icon",
        m.currentTarget.value.trim() || void 0
      )}>
                  </label>
                `
    ) : f}
            ${zt(t) ? this.precisionSelection(s?.precision) : f}
          ` : f}
        ` : f}
      </fieldset>`);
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
  sourceSelection(e, t) {
    return p`
      <label class="control">
        <span>Source des entités</span>
        <select data-value=${e ? "manual" : "auto"}
            @change=${(i) => t(j(i) === "manual")}>
          <option value="auto">Automatique (zone)</option>
          <option value="manual">Sélection manuelle</option>
        </select>
      </label>
    `;
  }
  checkbox(e, t, i) {
    return p`
      <label><input type="checkbox" .checked=${B(t)}
          @change=${(o) => i(o.currentTarget.checked)}> ${e}</label>
    `;
  }
  controlEntity(e, t, i, o) {
    const r = Array.isArray(i);
    return this.selector(e, { entity: { filter: [{ domain: t }], multiple: r } }, i, o, () => {
      const s = this.hass?.states, c = /* @__PURE__ */ new Set([
        ...Array.isArray(i) ? i : i ? [i] : [],
        ...Object.keys(s ?? {}).filter((a) => ne(t, a))
      ]);
      return p`
        <label class="control">${e}
          <select ?multiple=${r} data-value=${r ? f : i ?? ""} @change=${(a) => {
        const h = a.currentTarget;
        o(r ? Array.from(h.selectedOptions, (d) => d.value) : h.value);
      }}>
            ${r ? f : p`<option value="">Aucune entité</option>`}
            ${Array.from(c, (a) => p`
              <option value=${a} .selected=${B(r && i.includes(a))}>
                ${O(s, a)?.attributes.friendly_name ?? a}
              </option>
            `)}
          </select>
        </label>
      `;
    });
  }
  renderEquipmentReading(e, t, i, o) {
    const r = i?.mode ?? "auto";
    return p`
      <details>
        <summary>${e}</summary>
        <fieldset>
          <label class="control">
            Mode de rendu
            <select data-value=${r} @change=${(s) => o({
      ...i,
      mode: j(s)
    })}>
              ${re({ ...We, icon: t ? "Icône et valeur" : We.icon })}
            </select>
          </label>
          ${this.checkbox(
      "Afficher cette information",
      i?.visible !== !1,
      (s) => o({ ...i, visible: s })
    )}
          ${["auto", "compact", "full", "console"].includes(r) ? p`<label class="control">Libellé et pictogramme
            <select data-value=${i?.content ?? ""} @change=${(s) => {
      const c = j(s);
      o({ ...i, content: c || void 0 });
    }}>
              <option value="">Par défaut</option>${re(gt)}
            </select>
          </label>` : f}
          ${r !== "hidden" && r !== "value" ? this.selector(
      "Icône personnalisée",
      { icon: {} },
      i?.icon,
      (s) => o({ ...i, icon: typeof s == "string" && s.trim() || void 0 }),
      () => p`
              <label class="control">Icône personnalisée
                <input .value=${B(i?.icon ?? "")}
                  @change=${(s) => o({
        ...i,
        icon: s.currentTarget.value.trim() || void 0
      })}>
              </label>
            `
    ) : f}
        </fieldset>
      </details>
    `;
  }
  renderLighting(e) {
    const t = e.lighting ?? {}, i = !!e.lighting && t.enabled !== !1, o = (a) => this.changeConfig({ ...e, lighting: a }), r = t.entities !== void 0, s = i ? Ot(this.hass, e.area, t).map(({ id: a }) => Li(O(this.hass?.states, a))) : [], c = (a) => a === "show_power" || !s.length || s.some((h) => h?.[a] !== !1);
    return this.category("Éclairages", i, (a) => o({ ...t, enabled: a }), p`
        <fieldset>
          ${i ? p`
            ${this.checkbox(
      "Colorer l’icône du raccourci selon l’éclairage",
      t.show_indicator !== !1,
      (a) => o({ ...t, show_indicator: a })
    )}
            ${this.controlEntity("Éclairage global (facultatif)", "light", t.global_entity, (a) => {
      const h = { ...t };
      ne("light", a) ? h.global_entity = a : delete h.global_entity, o(h);
    })}
            ${this.sourceSelection(r, (a) => {
      const h = { ...t };
      a ? h.entities = [] : delete h.entities, o(h);
    })}
            ${r ? this.controlEntity("Éclairages individuels", "light", t.entities ?? [], (a) => {
      o({ ...t, entities: (Array.isArray(a) ? a : []).filter((h) => ne("light", h)) });
    }) : f}
            ${Object.entries(_i).map(([a, h]) => {
      const d = a;
      return c(d) ? this.checkbox(
        h,
        t[d] !== !1,
        (l) => o({ ...t, [d]: l })
      ) : f;
    })}
            ${Object.entries(te).map(([a, { label: h, numeric: d }]) => {
      const l = a;
      return c(`show_${l}`) ? this.renderEquipmentReading(
        `Affichage : ${h}`,
        d,
        t.readings?.[l],
        (u) => o({ ...t, readings: { ...t.readings, [l]: u } })
      ) : f;
    })}
          ` : f}
        </fieldset>`);
  }
  renderClimate(e) {
    const t = e.climate ?? {}, i = !!e.climate && t.enabled !== !1, o = (u) => this.changeConfig({ ...e, climate: u }), r = O(this.hass?.states, t.entity), { modes: s, single: c, range: a, on: h, off: d } = ji(r), l = c !== !1 || a !== !1;
    return this.category("Chauffage / climatisation", i, (u) => o({ ...t, enabled: u }), p`
        <fieldset>
          ${i ? this.controlEntity("Entité de chauffage / climatisation", "climate", t.entity, (u) => {
      const m = { ...t };
      ne("climate", u) ? m.entity = u : delete m.entity, o(m);
    }) : f}
          ${i && t.entity ? p`
            ${this.checkbox(
      "Masquer le pictogramme à l’arrêt",
      t.hide_icon_when_off === !0,
      (u) => o({ ...t, hide_icon_when_off: u })
    )}
            ${Object.entries(xi).map(([u, m]) => {
      const g = u;
      return g === "show_mode" || g === "show_current_temperature" || g === "show_target_temperature" || g === "show_setpoint" && !l || g === "show_turn_on" && h === !1 || g === "show_turn_off" && d === !1 && s && !s.includes("off") ? f : this.checkbox(m, t[g] !== !1, (b) => o({ ...t, [g]: b }));
    })}
            ${Object.entries(ke).filter(([u]) => !s || s.includes(u)).map(([u, m]) => this.checkbox(
      `Bouton : ${m}`,
      t.modes?.[u] !== !1,
      (g) => o({ ...t, modes: { ...t.modes, [u]: g } })
    ))}
            ${Object.entries(ce).map(([u, { label: m, numeric: g }]) => {
      const b = u;
      if (b === "target_temperature" && !l) return f;
      const y = `show_${b}`, v = t[y] === !1 ? { ...t.readings?.[b], visible: !1 } : t.readings?.[b];
      return this.renderEquipmentReading(`Affichage : ${m}`, g, v, (A) => {
        const w = { ...t, readings: { ...t.readings, [b]: A } };
        delete w[y], o(w);
      });
    })}
            ${(!vt(e, Le[0]) || e.metrics?.temperature?.mode === "hidden") && (t.show_current_temperature !== !1 && t.readings?.current_temperature?.mode !== "hidden" || l && t.show_target_temperature !== !1 && t.readings?.target_temperature?.mode !== "hidden") ? this.precisionSelection(e.metrics?.temperature?.precision) : f}
          ` : f}
        </fieldset>`);
  }
  zoneIndex = 0;
  zoneEditor(e, t) {
    const i = e.zones ?? [], o = Math.min(this.zoneIndex, i.length - 1), r = i[o], s = e.scene ? mt(e.scene) : e.url, c = (d) => t({
      ...e,
      zones: i.map((l, u) => u === o ? { ...l, ...d } : l)
    }), a = Object.keys(this.hass?.states ?? {}).filter((d) => /^(light|binary_sensor)\.[a-z0-9_]+$/.test(d)), h = (d, l, u) => this.selector(d, { entity: { filter: [{ domain: ["light", "binary_sensor"] }] } }, l, (m) => {
      typeof m == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(m) && u(m);
    }, () => p`<label>${d}<select data-value=${l ?? ""} @change=${(m) => {
      const g = j(m);
      g && u(g);
    }}><option value="">Choisir…</option>
        ${Array.from(new Set(l ? [l, ...a] : a), (m) => p`<option value=${m}>${m}</option>`)}
      </select></label>`);
    return p`<details class="zones" @toggle=${() => this.requestUpdate()}>
      <summary>Zones lumineuses (${i.length})</summary>
      <fieldset>
        <small>Lecture seule. Touchez l’image entière pour placer la source. Une zone ne crée pas de commande.</small>
        ${i.length < 16 ? Pe(i.length, h("Nouvelle source", void 0, (d) => {
      this.zoneIndex = i.length, t({ ...e, zones: [...i, { entity: d, x: 50, y: 50, extent: 70, dynamic: d.startsWith("light.") }] });
    })) : f}
        ${r ? p`
          <label>Zone active<select data-value=${o} @change=${(d) => {
      this.zoneIndex = Number(j(d)), this.requestUpdate();
    }}>${i.map((d, l) => p`<option value=${l}>${l + 1} · ${d.entity}</option>`)}</select></label>
          ${h("Entité de la zone", r.entity, (d) => c({ entity: d }))}
          ${this.renderRoot.querySelector(".zones")?.open ? p`
            <button type="button" class="placement" aria-label="Placer la zone sur l’image"
              @click=${(d) => {
      if (!d.detail) return;
      const l = d.currentTarget.getBoundingClientRect(), u = (m) => Math.min(100, Math.max(0, Math.round(m * 1e3) / 10));
      c({ x: u((d.clientX - l.left) / l.width), y: u((d.clientY - l.top) / l.height) });
    }}>
              <img alt="" src=${s ?? ""} referrerpolicy="no-referrer">
              ${i.map((d, l) => p`<b ?data-current=${l === o}
                style=${`left:${d.x}%;top:${d.y}%`}>${l + 1}</b>`)}
            </button>` : f}
          ${[["x", "X"], ["y", "Y"], ["extent", "Étendue"], ["intensity", "Intensité"]].map(([d, l]) => p`<label>${l} · ${r[d] ?? 100} %
              <input type="range" min=${d === "extent" ? 1 : 0} max=${d === "extent" ? 200 : 100} step=".1"
                .value=${String(r[d] ?? 100)}
                @input=${(u) => c({ [d]: u.target.valueAsNumber })}>
            </label>`)}
          ${r.layer ? f : p`
            ${r.entity.startsWith("light.") ? this.checkbox(
      "Couleur de la lumière",
      !!r.dynamic,
      (d) => c({ dynamic: d })
    ) : f}
            <label>Teinte fixe ou de repli <input type="color" .value=${r.color ?? "#ffad56"}
              @change=${(d) => c({ color: j(d) })}></label>`}
          ${["mask", "layer"].map((d) => p`<label>${d === "mask" ? "Masque alpha" : "Calque en couleurs"}
            <input placeholder="/local/… .webp ou .png" .value=${B(r[d] ?? "")}
              @change=${(l) => {
      const u = l.target;
      u.setCustomValidity(!u.value || Je(u.value) ? "" : "Chemin /local/ PNG ou WebP attendu. Les données intégrées ne sont pas acceptées ici."), u.reportValidity() && c({ mask: void 0, layer: void 0, [d]: u.value || void 0 });
    }}></label>`)}
          <button type="button" @click=${() => t({ ...e, zones: i.filter((d, l) => l !== o) })}>
            Supprimer cette zone</button>` : f}
      </fieldset>
    </details>`;
  }
  gallery(e) {
    const t = e.background ?? {}, i = (s, c = !1) => {
      const a = { ...e };
      c && (a.mode = s ? "immersive" : "standard");
      const h = { ...t };
      delete h.url, delete h.scene, delete h.cozy, c && t.cozy !== s?.cozy && delete h.sources, s || h.zones?.length ? a.background = { ...h, ...s } : delete a.background, this.changeConfig(a);
    }, o = this.renderRoot.querySelector(".gallery")?.closest("details")?.open, r = t.cozy;
    return p`<details @toggle=${() => this.requestUpdate()}>
      <summary>Image de fond</summary>
      <fieldset>
        <strong>Noctis Cozy</strong>
        <div class="gallery">
          <button type="button" aria-pressed=${String(!t.url && !t.scene && !r)}
            @click=${() => i(void 0, !0)}>Aucune</button>
          ${o ? Object.keys(Me).map((s) => p`
            <button type="button" aria-pressed=${String(r === s)}
              @click=${() => i({ cozy: s }, !0)}>
              <img alt="" loading="lazy" src=${Ze(s)}>Cozy · ${s === "salon-rustique" ? "Salon rustique" : ze[s][0]}
            </button>`) : f}
        </div>
        ${r ? p`<small>Associer une lumière ou un groupe à chaque source à animer.
          La commande globale ne renseigne pas ces associations. Sans association, l’illustration reste statique.</small>
          ${Me[r].map((s, c) => {
      const a = t.sources?.[c] || void 0, h = $i(r, c), d = (u) => typeof u == "string" && /^(light|binary_sensor)\.[a-z0-9_]+$/.test(u) && u.startsWith(`${h}.`), l = (u) => {
        const m = Me[r].map((g, b) => t.sources?.[b] ?? "");
        m[c] = d(u) ? u : "", i({ ...t, sources: m });
      };
      return Pe(`${r}-${c}`, this.selector(
        s,
        { entity: { filter: [{ domain: h }] } },
        a,
        l,
        () => p`<label>${s}<select data-value=${a ?? ""} @change=${(u) => l(j(u))}>
                <option value="">Aucune</option>
                ${Object.keys(this.hass?.states ?? {}).filter(d).map((u) => p`<option value=${u}>${u}</option>`)}</select></label>`
      ));
    })}` : f}
        <details ?open=${!!t.scene}><summary>Décors historiques</summary>
        <div class="gallery">
          ${o ? Object.keys(ze).map((s) => p`
              <button type="button" aria-pressed=${String(t.scene === s)}
                @click=${() => i({ scene: s }, !0)}>
                <img alt="" loading="lazy" src=${mt(s)}
                  @error=${(c) => {
      c.target.hidden = !0;
    }}>${ze[s][0]}
              </button>`) : f}
        </div></details>
        ${t.scene === "cozy" ? p`<small>Fichier local requis : /local/noctis/cozy.webp</small>` : f}
        <label>Image personnelle
          <input placeholder="/local/salon.webp ou https://…" .value=${B(t.url ?? "")}
            @input=${(s) => {
      const c = s.target;
      c.setCustomValidity(!c.value || yi(c.value) ? "" : "Chemin local ou URL HTTPS attendu.");
    }}
            @change=${(s) => {
      const c = s.target;
      c.reportValidity() && i(c.value ? { url: c.value } : void 0, !0);
    }}>
        </label>
        ${r || t.scene || t.url ? [
      ["x", "Position horizontale", 50],
      ["y", "Position verticale", 50],
      ["zoom", "Zoom", 100],
      ["shade", "Voile de contraste", r === "salon-rustique" ? 0 : 8],
      ["opacity", "Opacité de l’image", 100]
    ].map(([s, c, a]) => p`
          <label>${c} · ${t[s] ?? a} %
            <input type="range" min=${s === "zoom" ? 100 : 0} max=${s === "zoom" ? 300 : 100}
              .value=${String(t[s] ?? a)}
              @input=${(h) => i({ ...t, [s]: h.target.valueAsNumber })}>
          </label>`) : f}
        ${t.scene || t.url ? p`
          ${this.checkbox(
      "Activer les zones sur cette image",
      t.interactive !== !1,
      (s) => i({ ...t, interactive: s })
    )}
          ${t.interactive === !1 ? f : this.zoneEditor(t, i)}
        ` : f}
      </fieldset>
    </details>`;
  }
  renderIndicatorOrder(e) {
    const t = !e.room_icon && Oe(e) !== "none" && e.show_name === !1 && (e.show_area === !1 || !Ve(this.hass?.areas, e.area)), i = Mi(e, t), o = (r, s) => {
      if (s < 0 || s >= i.length || i[s] === r) return;
      const c = i.filter((a) => a !== r);
      c.splice(s, 0, r), this.changeConfig({ ...e, indicator_order: c });
    };
    return p`<details>
      <summary>Ordre des indicateurs</summary>
      <fieldset>
        <small>Glissez un groupe, ou utilisez les boutons Monter et Descendre. Cet ordre s’applique au bandeau.</small>
        <ol class="indicator-order">
          ${me(i, (r) => r, (r, s) => p`
            <li @dragover=${(c) => {
      this.draggedGroup && c.preventDefault();
    }}
                @drop=${(c) => {
      this.draggedGroup && (c.preventDefault(), o(this.draggedGroup, s), this.draggedGroup = void 0);
    }}>
              <span draggable="true" @dragstart=${(c) => {
      this.draggedGroup = r, c.dataTransfer?.setData("text/plain", we[r]);
    }} @dragend=${() => {
      this.draggedGroup = void 0;
    }}>${we[r]}</span>
              <button type="button" aria-label=${`Monter : ${we[r]}`} aria-disabled=${String(s === 0)}
                @click=${() => o(r, s - 1)}>↑</button>
              <button type="button" aria-label=${`Descendre : ${we[r]}`} aria-disabled=${String(s === i.length - 1)}
                @click=${() => o(r, s + 1)}>↓</button>
            </li>`)}
        </ol>
      </fieldset>
    </details>`;
  }
  render() {
    const e = this.config;
    if (!e) return f;
    const t = this.hass?.areas, i = Object.keys(t ?? {}).flatMap((c) => {
      const a = Ve(t, c);
      return a ? [{ id: c, name: a }] : [];
    }).sort((c, a) => c.name.localeCompare(a.name)), o = e.area && !Ve(t, e.area), { manual: r, ...s } = ki;
    return p`
      <div class="fields">
        <details open>
        <summary>Pièce et disposition</summary>
        <fieldset>
        <label>Mode de la carte
          <select data-value=${Te(e)} @change=${(c) => {
      const a = j(c), h = e.background;
      this.changeConfig(a === "immersive" && !h?.cozy && !h?.url && !h?.scene ? { ...e, mode: a, background: { ...h, cozy: "salon" } } : { ...e, mode: a });
    }}>
            <option value="standard">Standard</option><option value="immersive">Immersif</option>
          </select>
        </label>
        <label>Disposition du bandeau
          <select data-value=${e.band ?? "bottom"} @change=${(c) => this.changeConfig({
      ...e,
      band: j(c)
    })}>${re(Ai)}</select>
        </label>
        ${this.selector(
      "Zone",
      { area: {} },
      e.area,
      (c) => this.changeText("area", typeof c == "string" ? c : ""),
      () => p`
            <label for="area">Zone</label>
            <select id="area" data-value=${e.area ?? ""}
                @change=${(c) => this.changeText("area", j(c))}>
              <option value="">Aucune zone</option>
              ${o ? p`<option value=${e.area}>Zone indisponible</option>` : f}
              ${i.map(({ id: c, name: a }) => p`<option value=${c}>${a}</option>`)}
            </select>
            ${i.length === 0 ? p`<small>Aucune zone disponible.</small>` : f}
          `
    )}
        ${[
      ["show_name", "Afficher le titre"],
      ["show_area", "Afficher la zone sous le titre"],
      ["show_more", "Afficher le bouton trois points"]
    ].map(([c, a]) => this.checkbox(
      a,
      e[c] !== !1,
      (h) => this.changeConfig({ ...e, [c]: h })
    ))}
        <label>Icône principale
          <select aria-label="Icône principale" data-value=${Oe(e)} @change=${(c) => this.changeConfig({
      ...e,
      room_icon: j(c)
    })}>${re(Si)}</select>
        </label>
        ${Oe(e) === "custom" ? this.selector(
      "Icône personnalisée de la pièce",
      { icon: {} },
      e.area_icon,
      (c) => this.changeText("area_icon", typeof c == "string" ? c.trim() : ""),
      () => p`<label class="control">Icône personnalisée de la pièce
            <input .value=${B(e.area_icon ?? "")}
              placeholder="mdi:sofa-outline"
              @change=${(c) => this.changeText("area_icon", j(c).trim())}>
          </label>`
    ) : f}
        ${Te(e) === "standard" ? p`
          <label>Style d’illumination
            <select aria-label="Style d’illumination" data-value=${e.illumination ?? "none"} @change=${(c) => this.changeConfig({
      ...e,
      illumination: j(c)
    })}>${re(Ci)}</select>
          </label>
          <label>Intensité de l’effet lumineux
            <input aria-label="Intensité de l’effet lumineux" type="range" min="0" max="100" step="1"
              .value=${B(String(e.illumination_intensity ?? 70))}
              @input=${(c) => this.changeConfig({
      ...e,
      illumination_intensity: c.currentTarget.valueAsNumber
    })}>
            <output>${e.illumination_intensity ?? 70} %</output>
          </label>
          <small>Ce réglage change uniquement le rendu de la carte.</small>
        ` : f}
        ${e.show_name !== !1 ? p`
          <label for="name">Nom</label>
          <input id="name" .value=${B(e.name ?? "")} placeholder="Nom de la zone ou nom par défaut"
            @input=${(c) => this.changeText("name", c.currentTarget.value)}>
          <label>Taille maximale du titre (px)
            <input type="number" min="14" max="36" .value=${B(String(e.title_size ?? 24))}
              @change=${(c) => {
      const a = c.target;
      a.value && a.reportValidity() && this.changeConfig({ ...e, title_size: a.valueAsNumber });
    }}>
          </label>
        ` : f}

        ${!e.mode && !e.band && Te(e) === "standard" ? p`<label for="presentation">Présentation</label>
        <select id="presentation" data-value=${e.presentation ?? bt}
          aria-describedby="presentation-help" @change=${(c) => this.changeConfig({
      ...e,
      presentation: j(c)
    })}>
          ${re(s)}
          ${e.presentation === "manual" ? p`<option value="manual">${r}</option>` : f}
        </select>` : f}
        <small id="presentation-help">
          Lovelace définit les dimensions. Le rendu s’adapte à la place disponible.
        </small>
        </fieldset>
        </details>
        ${this.renderIndicatorOrder(e)}
        ${Le.map((c) => this.renderMetric(e, c))}
        ${this.renderLighting(e)}
        ${this.renderClimate(e)}
        ${this.gallery(e)}
      </div>
    `;
  }
  static styles = [Ti, he`
    .indicator-order { padding-inline-start:24px; margin:0 }
    .indicator-order li { margin-block:3px }
    .indicator-order li > span { display:inline-block; min-width:min(165px,100%); cursor:grab }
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
customElements.get(ft) || customElements.define(ft, oo);
customElements.get(Ne) || customElements.define(Ne, no);
const hi = window.customCards ??= [];
hi.some(({ type: n }) => n === Ne) || hi.push({
  type: Ne,
  name: "Noctis Room Card",
  description: "État d’une pièce Home Assistant et commandes facultatives des éclairages et du chauffage.",
  preview: !0
});
